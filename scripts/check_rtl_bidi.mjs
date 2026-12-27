#!/usr/bin/env node
/**
 * Do figures survive an RTL paragraph with their characters in the right order?
 *
 * WHY THIS EXISTS
 * ---------------
 * `fa` is the first locale whose research prose renders right-to-left. Adding it
 * to PROSE_TRANSLATED retires this rule in src/index.css:
 *
 *     :root[dir='rtl'][data-prose='en'] main { direction: ltr; unicode-bidi: isolate; }
 *
 * Until then every RTL page was LTR-pinned, so nobody had seen the real thing.
 * On the other side of that pin, the Unicode Bidi Algorithm reorders any run of
 * DIRECTIONALLY NEUTRAL characters sitting between RTL text. Measured in
 * Chromium against real corpus sentences (2026-07-30):
 *
 *     "$3,683,971"  rendered with the "$" on the RIGHT   -> "3,683,971$"
 *     "2025–26"     rendered as                             "26–2025"   <-- WRONG YEARS
 *     "82%"         rendered as                             "%82"
 *
 * All three because "$", "–" and "%" are bidi-neutral. Latin identifiers
 * ("Upper School", "AP Calculus BC") were FINE — 27/27 intact — because strong-L
 * letters carry their own direction. Neutrality is the whole problem.
 *
 * The fix is bidi ISOLATES (U+2066 LRI … U+2069 PDI) emitted by format.ts. Note
 * an LRM alone is NOT sufficient — tested side by side in Chromium, the LRM form
 * still rendered the symbol on the wrong side. Intl emits an LRM for `fa` and it
 * is harmless, but it is not the fix.
 *
 * WHAT THIS CHECKS
 * ----------------
 * The logic in format.ts, not a browser: given an RTL context, every figure
 * shape that reorders must come out wrapped in an isolate, and LTR locales must
 * be left byte-identical. That last assertion is the important one — this fix
 * touches the shared money path that all six shipped locales use.
 *
 * A browser print-out is still required; this only proves the strings leave
 * format.ts correctly, not that they land on screen correctly.
 *
 *   node scripts/check_rtl_bidi.mjs
 */

import { readFileSync } from 'node:fs'

const LRI = '⁦'
const PDI = '⁩'

// Mirrors src/lib/format.ts. Kept in sync deliberately: figureLocale.ts is
// importable under plain Node but format.ts is not (it pulls in i18n.ts, which
// carries Vite-only import.meta.glob).
//
// `ar` is deliberately ABSENT here — it is the second RTL locale, but unlike fa
// its Intl digits are already Western 3-3-3, so it is NOT in FIGURE_SAFE_NUMBERS
// (see figureLocale.ts and the ar rollout doc §0a). It still needs the bidi
// ISOLATES, exactly like fa, because "$"/"–"/"%" are bidi-neutral regardless of
// which digits sit around them — so ar is tested for isolation below, but it
// must NOT be added to this list.
const FIGURE_SAFE = ['bn', 'fa']
const numberLocale = (l) => (FIGURE_SAFE.includes(l.slice(0, 2)) ? 'en-US' : l)

// Copied character for character from isolateFigures() in src/lib/format.ts.
// Section 0 below fails the run if the two ever differ: until plan pctrange
// (2026-12-01) this copy still held the old year-only range branch, so short
// ranges ("10–12") and percent ranges went untested here.
const ISOLATE_FIGURES =
  /(?<![A-Za-z\d.,:/_$≈⁦\-–])\d+(?:[.,:]\d+)*(?:\s?[–-]\s?\d+(?:[.,:]\d+)*)+%?|\d+(?:\.\d+)?%|\d+(?:\s*\/\s*\d+)+|\d+(?:,\d{3})*(?:\.\d+)?\+/g

// keepLatinPunctuation() (plan rtlpunct, 2026-12-16): an English text's own
// punctuation ("Jr.", "p.m.", a whole-English string, an English quote) kept beside
// it in fa/ar. Each regex is copied character for character from src/lib/format.ts
// and Section 0 fails if a copy differs. The FUNCTION BODY is not copied: Section 0
// reads it out of format.ts, strips its type annotations and runs it with these
// regexes, so the logic tested here is the live logic.
const LRM = '\u200E'
const LATIN_PUNCT_REGEXES = {
  ARABIC_SCRIPT:
  /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/,
  QUOTED_SPAN:
  /"[^"]*"|“[^”]*”|«[^»]*»/g,
  GUILLEMET_EDGE:
  /^«["'“‘(]|[.,;:!?"'”’…]»$/,
  ABBREVIATION_PERIOD:
  /(?<![A-Za-z0-9.@/_-])(?:Jr|Sr|St|Dr|Mr|Mrs|Ms|Blvd|Ave|Rd|Inc|Co|Ltd|Mt|Assoc|Prof|Rev|vs|etc|wk|lbs?|(?:[A-Za-z]{1,2}\.)+[A-Za-z]{1,2})\.(?!\u200E)/g,
  TRAILING_NEUTRALS:
  /[.,;:!?"'”’»…]+$/,
  LEADING_NEUTRAL:
  /^["'“‘«(]/,
  HASHTAG:
  /(?<![^\s"'“‘«(\u2066])#(?=[A-Za-z])/g,
  DIGIT_LABEL:
  /(?<![A-Za-z\d.,:/_$≈\u2066\u200E\-–])\d+(?=-[A-Z](?![A-Za-z\d]))/g,
  ADDRESS:
  /:\/\/|www\.|@/,
}

const FORMAT_SRC = readFileSync(new URL('../src/lib/format.ts', import.meta.url), 'utf8')

/** The source of `function <name>(` in format.ts, through its closing brace at column 0. */
function liveFunction(name) {
  const at = FORMAT_SRC.search(new RegExp(`\\n(?:export )?function ${name}\\(`))
  if (at === -1) return undefined
  const end = FORMAT_SRC.indexOf('\n}\n', at)
  return FORMAT_SRC.slice(at + 1, end + 2)
}

/** format.ts code as plain JavaScript: drops the simple type annotations it uses. */
const stripTypes = (fn) =>
  fn.replace(/^export /, '').replace(/: (?:string|number|boolean|RegExp)(?: \| undefined)?(?=[,)=\s])/g, '')

/**
 * The live localizeMagnitudes() (plan moneywords): "$55 مليون" -> "55 مليون US$". Read
 * out of format.ts, table included, so there is no second copy to drift.
 */
function makeMagnitudes(lang, deps) {
  const table = FORMAT_SRC.match(/\nconst MAGNITUDE: [^\n]*? = (\{\n[\s\S]*?\n\})\n/)?.[1]
  const body = `const MAGNITUDE = ${table}\nconst magnitudePatterns = new Map()\n`
    + `${stripTypes(liveFunction('magnitudePattern'))}\n${stripTypes(liveFunction('localizeMagnitudes'))}\nreturn localizeMagnitudes`
  // eslint-disable-next-line no-new-func
  return new Function('lang', ...Object.keys(deps), body)(() => lang, ...Object.values(deps))
}

/** The live keepLatinPunctuation(), run with the mirrored regexes and a fixed direction. */
function makeKeepLatin(rtl) {
  const body = `${stripTypes(liveFunction('tokenAt'))}\n${stripTypes(liveFunction('keepLatinPunctuation'))}\nreturn keepLatinPunctuation`
  const names = Object.keys(LATIN_PUNCT_REGEXES)
  // eslint-disable-next-line no-new-func
  return new Function('LRI', 'PDI', 'LRM', 'isRtl', ...names, body)(
    LRI, PDI, LRM, () => rtl, ...names.map((n) => LATIN_PUNCT_REGEXES[n]),
  )
}

function makeFormatter(lang, rtl) {
  const number = (n, fd) =>
    new Intl.NumberFormat(numberLocale(lang), fd === undefined
      ? { useGrouping: 'always' }
      : { useGrouping: 'always', minimumFractionDigits: fd, maximumFractionDigits: fd },
    ).format(n)
  const isolate = (s) => (rtl ? `${LRI}${s}${PDI}` : s)

  const leads = () => {
    const parts = new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD' })
      .formatToParts(1)
    const cur = parts.findIndex((p) => p.type === 'currency')
    const num = parts.findIndex((p) => p.type === 'integer')
    return cur !== -1 && num !== -1 && cur < num
  }
  const symbol = () =>
    new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD' })
      .formatToParts(1)
      .find((p) => p.type === 'currency')?.value ?? '$'

  const money = (n, fd) => {
    const parts = new Intl.NumberFormat(lang, {
      style: 'currency', currency: 'USD', maximumFractionDigits: 0, useGrouping: 'always',
    }).formatToParts(n)
    let done = false
    const out = parts
      .map((p) => {
        if (!['integer', 'group', 'decimal', 'fraction'].includes(p.type)) return p.value
        if (done) return ''
        done = true
        return number(n, fd)
      })
      .join('')
    return isolate(out)
  }

  const keepLatin = makeKeepLatin(rtl)
  const isolateNeutral = (t) => (rtl ? keepLatin(t.replace(ISOLATE_FIGURES, (m) => `${LRI}${m}${PDI}`)) : t)

  const localizeMagnitudes = makeMagnitudes(lang, {
    number, currencyLeads: leads, currencySymbol: symbol, bidiIsolate: isolate,
  })

  const localizeMoneyText = (text) => {
    if (!text.includes('$')) return isolateNeutral(text)
    const withMoney = localizeMagnitudes(text).replace(
      /\$(\d+(?:,\d{3})*(?:\.\d+)?)([KM])?(\+)?/g,
      (whole, digits, suffix, plus) => {
        const n = Number(digits.replace(/,/g, ''))
        if (!Number.isFinite(n)) return whole
        const fd = digits.includes('.') ? digits.split('.')[1].length : undefined
        const more = plus ?? ''
        if (suffix) {
          const sym = symbol()
          return isolate(leads() ? `${sym}${number(n, fd)}${suffix}${more}` : `${number(n, fd)} ${suffix} ${sym}${more}`)
        }
        if (!more) return money(n, fd)
        const m = money(n, fd)
        return isolate(`${rtl ? m.slice(LRI.length, -PDI.length) : m}${more}`)
      },
    )
    return isolateNeutral(withMoney)
  }

  return { localizeMoneyText }
}

// Shapes proven to reorder in an RTL paragraph. Each must be isolated.
const NEUTRAL_CASES = [
  ['$3,683,971', 'full money figure'],
  ['$36,325', 'tuition tile figure'],
  ['$3.25M', 'abbreviated magnitude'],
  ['2025–26', 'year range (en-dash)'],
  ['2024-25', 'year range (hyphen)'],
  ['10–12', 'grade band (short range)'],
  ['82%', 'percentage'],
  ['4.5%', 'decimal percentage'],
  ['74–100%', 'percent range'],
  ['5.5–8.5%', 'decimal percent range'],
  ['58 / 75', 'fraction'],
  ['8/6/26', 'slash date'],
  ['250+', 'count with trailing plus'],
  ['1,000+', 'grouped count with plus'],
  ['3.8+', 'decimal with trailing plus'],
  ['$154,000+', 'money with trailing plus'],
  ['$13M+', 'magnitude with trailing plus'],
]

// These are not reformatted, so each must sit in ONE isolate, whole. Presence of
// an isolate is not enough: "8/6/26" once isolated only "8/6", and "/26" drew on
// the far side ("26/8/6") while the check above passed.
const WHOLE_CASES = NEUTRAL_CASES.filter(([input]) => !input.includes('$'))

// The "+" must sit INSIDE the isolate, or RTL draws it before the figure
// ("250+" -> "+250"). Mere presence of an isolate does not prove that.
const PLUS_CASES = NEUTRAL_CASES.filter(([input]) => input.endsWith('+'))

// Shapes that are strong-L and must NOT be touched — isolating these would be
// harmless but noisy, and a rule broad enough to catch them is a rule that will
// eventually mangle prose.
const SAFE_CASES = [
  ['Upper School', 'division name'],
  ['AP Calculus BC', 'course code'],
  ['NCISAA 4A', 'association + division'],
  ['Charlotte Latin', 'school name'],
]

// A money figure is reformatted (symbol, separators), so only the presence of an
// isolate can be asserted for it. Every other figure passes through verbatim, so
// it must sit WHOLE inside one isolate: a mere presence test passed "74–100%"
// while it came out as LRI 74–100 PDI "%" (plan pctrange review, 2026-12-01).
const isolated = (out, input) =>
  input.includes('$') ? out.includes(LRI) && out.includes(PDI) : out.includes(`${LRI}${input}${PDI}`)

let bad = 0

// ── 0. The mirror above must be the live regex ───────────────────────────────
{
  const src = FORMAT_SRC
  const fn = src.slice(src.indexOf('export function isolateFigures('))
  const live = fn.match(/\n\s*\/(\(\?<!.*)\/g,\n/)?.[1]
  const ok = live === ISOLATE_FIGURES.source
  if (!ok) bad++
  console.log(`${ok ? 'ok ' : 'BAD'}  mirror matches isolateFigures() in src/lib/format.ts`)
  if (!ok) console.log(`       live   ${live}\n       mirror ${ISOLATE_FIGURES.source}`)
}
{
  // isolateFigures() must hand its result to keepLatinPunctuation(), or no RTL
  // render path gets the fix and every row below still passes.
  const ok = /\n {2}return keepLatinPunctuation\(text\.replace\(/.test(liveFunction('isolateFigures') ?? '')
  if (!ok) bad++
  console.log(`${ok ? 'ok ' : 'BAD'}  isolateFigures() ends in keepLatinPunctuation()`)
}
{
  // localizeMoneyText() must put the magnitude pass first, as this file's copy does.
  const ok = liveFunction('localizeMoneyText')?.includes('const withMoney = localizeMagnitudes(text).replace(')
  if (!ok) bad++
  console.log(`${ok ? 'ok ' : 'BAD'}  localizeMoneyText() starts with localizeMagnitudes()`)
}
for (const [name, mirror] of Object.entries(LATIN_PUNCT_REGEXES)) {
  const m = FORMAT_SRC.match(new RegExp(`\\nconst ${name} =\\n\\s*\\/(.*)\\/([a-z]*)\\n`))
  const ok = !!m && m[1] === mirror.source && m[2] === mirror.flags
  if (!ok) bad++
  console.log(`${ok ? 'ok ' : 'BAD'}  mirror matches ${name} in src/lib/format.ts`)
  if (!ok) console.log(`       live   ${m ? `/${m[1]}/${m[2]}` : '(not found)'}\n       mirror ${mirror}`)
}


// ── 1. RTL: every neutral figure comes out isolated ──────────────────────────
const fa = makeFormatter('fa', true)
console.log('RTL (fa) — neutral figures must be isolated')
for (const [input, what] of NEUTRAL_CASES) {
  const out = fa.localizeMoneyText(`متن ${input} متن`)
  const ok = isolated(out, input)
  if (!ok) bad++
  console.log(`  ${ok ? 'ok ' : 'BAD'}  ${what.padEnd(24)} ${JSON.stringify(out)}`)
}

for (const f of [['fa', fa, 'متن'], ['ar', makeFormatter('ar', true), 'نص']]) {
  for (const [input, what] of PLUS_CASES) {
    const out = f[1].localizeMoneyText(`${f[2]} ${input} ${f[2]}`)
    const ok = out.includes(`+${PDI}`)
    if (!ok) bad++
    console.log(`  ${ok ? 'ok ' : 'BAD'}  ${(f[0] + ' + inside').padEnd(24)} ${JSON.stringify(out)}`)
  }
}

for (const f of [['fa', fa, 'متن'], ['ar', makeFormatter('ar', true), 'نص']]) {
  for (const [input, what] of WHOLE_CASES) {
    const out = f[1].localizeMoneyText(`${f[2]} ${input} ${f[2]}`)
    const ok = out.includes(`${LRI}${input}${PDI}`)
    if (!ok) bad++
    console.log(`  ${ok ? 'ok ' : 'BAD'}  ${(f[0] + ' whole: ' + what).padEnd(24)} ${JSON.stringify(out)}`)
  }
}

// ── 2. RTL: strong-L identifiers are left alone ──────────────────────────────
console.log('\nRTL (fa) — strong-L identifiers must be left alone')
for (const [input, what] of SAFE_CASES) {
  const out = fa.localizeMoneyText(`متن ${input} متن`)
  const ok = !out.includes(LRI)
  if (!ok) bad++
  console.log(`  ${ok ? 'ok ' : 'BAD'}  ${what.padEnd(24)} ${JSON.stringify(out)}`)
}

// ── 2b. RTL (ar): same isolation rules as fa, but Western digits ─────────────
// ar is the second RTL locale. It TRAILS its currency symbol (US$) where fa
// leads, and it is NOT in FIGURE_SAFE — so this exercises a combination fa never
// did. The isolate requirement is identical: every neutral figure isolated,
// every strong-L identifier left alone.
const ar = makeFormatter('ar', true)
console.log('\nRTL (ar) — neutral figures must be isolated (Western digits, trailing US$)')
for (const [input, what] of NEUTRAL_CASES) {
  const out = ar.localizeMoneyText(`نص ${input} نص`)
  const ok = isolated(out, input)
  if (!ok) bad++
  console.log(`  ${ok ? 'ok ' : 'BAD'}  ${what.padEnd(24)} ${JSON.stringify(out)}`)
}
console.log('\nRTL (ar) — strong-L identifiers must be left alone')
for (const [input, what] of SAFE_CASES) {
  const out = ar.localizeMoneyText(`نص ${input} نص`)
  const ok = !out.includes(LRI)
  if (!ok) bad++
  console.log(`  ${ok ? 'ok ' : 'BAD'}  ${what.padEnd(24)} ${JSON.stringify(out)}`)
}
// ar keeps WESTERN digits — assert no Eastern-Arabic numeral leaked into a
// figure (that would mean ar got mistakenly added to FIGURE_SAFE, or numberLocale
// diverged from format.ts).
const arDigitCheck = ar.localizeMoneyText('نص $3,683,971 نص')
if (/[٠-٩۰-۹]/.test(arDigitCheck)) {
  console.error(`\n✗ ar figure carries Eastern-Arabic digits: ${JSON.stringify(arDigitCheck)}`)
  console.error('  ar must render Western 3-3-3 digits — it is NOT in FIGURE_SAFE_NUMBERS.')
  bad++
}

// ── 2c. RTL: the word "million" (plan moneywords) ────────────────────────────
// Arabic writes the symbol last, so it goes after the word. The figure and the symbol
// are isolated separately and مليون sits outside both: one isolate around the whole run
// would lay it out left to right. Farsi leads with "$", so its output does not change.
console.log('\nRTL — a figure written with the word "million"')
for (const [name, f, input, want] of [
  ['ar plain', ar, 'نص $55 مليون نص', 'نص {LRI}55{PDI} مليون\u00A0{LRI}US${PDI} نص'],
  ['ar +', ar, '$27.8 مليون+', '{LRI}27.8{PDI} مليون\u00A0{LRI}US$+{PDI}'],
  ['ar two figures', ar, '$14.7 أو $14.8 مليون', '{LRI}14.7{PDI} أو {LRI}14.8{PDI} مليون\u00A0{LRI}US${PDI}'],
  ['ar smaller word figure', ar, '$500 أو $1 مليون', '{LRI}500\u00A0US${PDI} أو {LRI}1{PDI} مليون\u00A0{LRI}US${PDI}'],
  ['ar estimate', ar, '≈$5 مليون', '{LRI}≈5{PDI} مليون\u00A0{LRI}US${PDI}'],
  ['fa unchanged', fa, 'متن $55 میلیون متن', 'متن {LRI}\u200E$55{PDI} میلیون متن'],
]) {
  const out = f.localizeMoneyText(input)
  const ok = out === want.replaceAll('{LRI}', LRI).replaceAll('{PDI}', PDI)
  if (!ok) bad++
  console.log(`  ${ok ? 'ok ' : 'BAD'}  ${name.padEnd(24)} ${JSON.stringify(out)}`)
  if (!ok) console.log(`       want ${JSON.stringify(want)}`)
}

// ── 3b. English punctuation stays beside its English (plan rtlpunct) ─────────
// Each row: input, the exact RTL output, what it is. LTR must return the input
// byte for byte. Marks are spelled out so a failure prints readably.
const M = (s) => s.replaceAll('{LRM}', LRM).replaceAll('{LRI}', LRI).replaceAll('{PDI}', PDI)
const PUNCT_CASES = [
  ['مدیر: Masanori Toguchi Jr.، از', 'مدیر: Masanori Toguchi Jr.{LRM}، از', 'abbreviation: Jr. in Farsi'],
  ['Frank R. Thies, Jr.', 'Frank R. Thies, Jr.{LRM}', 'abbreviation: whole-English name'],
  ['4:00 p.m.', '4:00 p.m.{LRM}', 'abbreviation: p.m. at the end'],
  ['8:00 a.m.–12:00 p.m. متن', '8:00 a.m.{LRM}–12:00 p.m.{LRM} متن', 'abbreviation: a.m. and p.m.'],
  ['سفر Washington D.C. یعنی', 'سفر Washington D.C.{LRM} یعنی', 'abbreviation: D.C.'],
  ['در Middle School. بر اساس', 'در Middle School. بر اساس', 'Farsi full stop untouched'],
  ['Lower School.', 'Lower School.{LRM}', 'whole-English: trailing period'],
  ['"Inward. Outward. Forward."', '{LRM}"Inward. Outward. Forward."{LRM}', 'whole-English: quoted motto'],
  ['تقول “Lake Normal High School” في', 'تقول {LRI}“Lake Normal High School”{PDI} في', 'quote: curly'],
  ['و "Ensembles may perform." هر دو', 'و {LRI}"Ensembles may perform."{PDI} هر دو', 'quote: straight'],
  ['تقول "مدرسة" و "Blue"', 'تقول "مدرسة" و {LRI}"Blue"{PDI}', 'quote: Arabic span skipped, pairing kept'],
  ['«Blue» متن', '«Blue» متن', 'guillemets: plain span untouched'],
  ['«Registration for 2026-2027 is now full.»', '{LRM}«Registration for 2026-2027 is now full.»{LRM}', 'whole-English: guillemet span'],
  ['(26–28 مارس، «SOLD OUT!»)، تولیدی', '(26–28 مارس، {LRI}«SOLD OUT!»{PDI})، تولیدی', 'guillemets: inner "!" isolated'],
  ['نوشته: «Registration is now full.»', 'نوشته: {LRI}«Registration is now full.»{PDI}', 'guillemets: inner "." isolated'],
  ['finance@hgchristian.org.', 'finance@hgchristian.org.', 'email: no mark'],
  ['ببینید https://example.org/a.b.', 'ببینید https://example.org/a.b.', 'URL: no mark'],
  ['ببینید https://x.org/?n=Jr. متن', 'ببینید https://x.org/?n=Jr. متن', 'URL query: no mark'],
  ['see https://example.org/page.', 'see https://example.org/page.', 'whole-English URL: no mark'],
  ['example.co.uk. متن', 'example.co.uk. متن', 'domain: no mark'],
  ['Upper School', 'Upper School', 'plain English: untouched'],
  ['#OnePrepStrong', '{LRM}#OnePrepStrong', 'hashtag: whole-English title'],
  ['کارزار #OnePrepStrong در', 'کارزار {LRM}#OnePrepStrong در', 'hashtag: after a Farsi word'],
  ['حملة “#OnePrepStrong” في', 'حملة {LRI}“{LRM}#OnePrepStrong”{PDI} في', 'hashtag: inside an isolated quote (LRM harmless)'],
  ['ببینید https://x.org/page#top متن', 'ببینید https://x.org/page#top متن', 'URL fragment: no mark'],
  ['کلاس #3 متن', 'کلاس #3 متن', 'hashtag on a digit: untouched'],
  ['a@b.org #tag', 'a@b.org {LRM}#tag', 'hashtag beside an email: email untouched'],
  ['اتوبوس 8-A', 'اتوبوس {LRM}8-A', 'digit label: a bus name after a Farsi word'],
  ['مقرر 2-D Art في', 'مقرر {LRM}2-D Art في', 'digit label: English words follow'],
  ['8-A', '{LRM}8-A', 'digit label: on its own'],
  ['الحافلة A-15 و4A', 'الحافلة A-15 و4A', 'letter first, or no hyphen: untouched'],
  ['ببینید https://x.org/8-A متن', 'ببینید https://x.org/8-A متن', 'digit label in a URL: no mark'],
]
const rtlKeep = makeKeepLatin(true)
const ltrKeep = makeKeepLatin(false)
console.log('\nRTL — English punctuation stays beside its English')
for (const [input, want, what] of PUNCT_CASES) {
  const out = rtlKeep(input)
  const twice = rtlKeep(out)
  const ok = out === M(want)
  const idem = twice === out
  const ltr = ltrKeep(input) === input
  if (!ok) bad++
  if (!idem) bad++
  if (!ltr) bad++
  console.log(`  ${ok ? 'ok ' : 'BAD'}  ${what.padEnd(40)} ${JSON.stringify(out)}`)
  if (!ok) console.log(`       want ${JSON.stringify(M(want))}`)
  if (!idem) console.log(`  BAD  ${what}: a second run changed it to ${JSON.stringify(twice)}`)
  if (!ltr) console.log(`  BAD  ${what}: LTR did not return the input unchanged`)
}
// Through the whole RTL figure path (isolate first, then keepLatinPunctuation),
// twice, as a leaf transform followed by localizeMoneyText() does it.
{
  const once = fa.localizeMoneyText('TK/K Fly By Open House — 9:30–11:00 a.m.')
  const twice = fa.localizeMoneyText(once)
  const want = `TK/K Fly By Open House — ${LRI}9:30–11:00${PDI} a.m.${LRM}`
  const ok = once === want && twice === once
  if (!ok) bad++
  console.log(`  ${ok ? 'ok ' : 'BAD'}  ${'full path, run twice'.padEnd(40)} ${JSON.stringify(twice)}`)
  if (!ok) console.log(`       want ${JSON.stringify(want)}`)
}

// ── 3. LTR locales must be BYTE-IDENTICAL to no-isolate output ───────────────
// This is the regression that matters: the fix lives in the shared money path,
// and six locales already ship through it.
console.log('\nLTR locales — must be byte-identical (no isolate characters)')
for (const lang of ['en', 'es', 'fr', 'ht', 'te', 'bn']) {
  const f = makeFormatter(lang, false)
  let dirty = 0
  for (const [input] of [...NEUTRAL_CASES, ...SAFE_CASES]) {
    const out = f.localizeMoneyText(`text ${input} text`)
    if (out.includes(LRI) || out.includes(PDI) || out.includes(LRM)) dirty++
  }
  for (const [input] of PUNCT_CASES) {
    const out = f.localizeMoneyText(input)
    if (out !== input) dirty++
  }
  if (dirty) bad++
  console.log(`  ${dirty ? 'BAD' : 'ok '}  ${lang.padEnd(4)} ${dirty} isolate(s) leaked`)
}

// ── 4. English output is exactly what it was ─────────────────────────────────
const en = makeFormatter('en', false)
const enSample = en.localizeMoneyText('Round-trip $1,990 in 2025–26 · 82% of students · 250+ at $13M+')
const EXPECTED = 'Round-trip $1,990 in 2025–26 · 82% of students · 250+ at $13M+'
if (enSample !== EXPECTED) {
  console.error(`\n✗ English drifted:\n  got      ${JSON.stringify(enSample)}\n  expected ${JSON.stringify(EXPECTED)}`)
  bad++
}

if (bad) {
  console.error(
    `\n✗ ${bad} RTL bidi failure(s).\n` +
    'A neutral-character figure ("$", "–", "%") in RTL prose reorders on screen:\n' +
    '"2025–26" renders "26–2025". Isolate it in src/lib/format.ts.',
  )
  process.exit(1)
}

console.log('\n✓ figures isolate correctly in RTL, and LTR locales are untouched')
