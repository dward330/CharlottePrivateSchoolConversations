#!/usr/bin/env node
/**
 * Runs the REAL src/lib/format.ts — not a mirror of it — over every money figure
 * the app renders, and asserts that rendering never mutates what the school wrote
 * beyond the locale's separators and currency placement.
 *
 * WHY THIS EXISTS. Two defects shipped for months in every locale, English
 * included, past every money check in this repo:
 *
 *   1. The comma AFTER a figure vanished. The regex `\$(\d[\d,]*…)` captured the
 *      comma in "$250, non-refundable" as part of the number, and money() rebuilt
 *      the figure without it: "$250 non-refundable". 360 instances.
 *   2. Cents lost their trailing zero. money() substituted number(n), whose Intl
 *      default drops trailing zeros: "$11.50/hr" → "$11.5/hr", "$3.0M" → "$3M".
 *
 * check:bidi and check:currency MIRROR format.ts's logic; check:money audits call
 * sites. None ran the real function over real data, which is the only test that
 * can see either bug. A third mirror would drift the way the first two did.
 *
 * HOW. format.ts imports only ./i18n.ts (which uses Vite's import.meta.glob and
 * cannot load under Node) and ./figureLocale.ts (plain). We copy format.ts and
 * figureLocale.ts into a temp dir beside a stub i18n.ts and import it under plain
 * Node, whose native type stripping runs the .ts directly — no bundler, no new
 * dependency. isRtl() reads `document`, absent here, so this runs LTR; RTL
 * isolates are check:bidi's job.
 *
 * Four invariants, checked for every string in the corpus:
 *
 *   comma  count of /,(?!\d)/ is unchanged by rendering. A rendered figure never
 *          ends in a comma, and every grouping/decimal comma Intl emits is
 *          followed by a digit — so any drop is punctuation the renderer ate.
 *   cents  every "$N.NN" token's fraction digits appear in the output right
 *          after "." or ",".
 *   period rendering never creates a double period: es, fr and it abbreviate
 *          "/wk" and "/sem" with a period, which doubled the one ending the
 *          sentence (plan consistency5, 7d). Unit strings are checked with or
 *          without money, and the English is rendered in all three locales too.
 *
 *   magnitude  where the locale writes the symbol LAST, it never lands before the
 *          word "million": "$55 millones" once rendered "55 US$ millones" on every
 *          es, bn, fr, it and ar page (plan moneywords, 2026-12-26). MAGNITUDE_WORDS
 *          below is this check's OWN list, wider than format.ts's on purpose: a
 *          form the formatter does not know must fail here, not pass because both
 *          files share a blind spot. Never import the formatter's table. A
 *          trailing-symbol locale with no row here is itself a finding.
 *
 * Corpus: every work-file `text` (rendered as en) and `t` (as its own locale),
 * plus every line of every .ts file under src/data holding "$<digit>" (as en) — the latter
 * catches figure fields the prose extractor skips.
 *
 * Usage:
 *   node scripts/check_money_text.mjs
 *   node scripts/check_money_text.mjs --format /tmp/format.ts   # negative test
 *
 * Exit 0 clean · 1 findings · 2 the real module could not be loaded.
 */
import { readFileSync, readdirSync, writeFileSync, copyFileSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const fi = args.indexOf('--format')
const FORMAT = fi === -1 ? join(ROOT, 'src/lib/format.ts') : args[fi + 1]

// TRANSLATED is parsed from source, never hardcoded — it grows.
const i18nSrc = readFileSync(join(ROOT, 'src/lib/i18n.ts'), 'utf8')
const tm = i18nSrc.match(/export const TRANSLATED[^=]*=\s*\[([^\]]*)\]/)
if (!tm) { console.error('✗ could not parse TRANSLATED from src/lib/i18n.ts'); process.exit(2) }
const LOCALES = [...tm[1].matchAll(/'([^']+)'/g)].map((m) => m[1])

const tmp = mkdtempSync(join(tmpdir(), 'check-money-text-'))
let fmt, stub
try {
  copyFileSync(FORMAT, join(tmp, 'format.ts'))
  copyFileSync(join(ROOT, 'src/lib/figureLocale.ts'), join(tmp, 'figureLocale.ts'))
  writeFileSync(join(tmp, 'i18n.ts'),
    "const i18n: { resolvedLanguage: string; language: string } = { resolvedLanguage: 'en', language: 'en' }\nexport default i18n\n")
  stub = (await import(pathToFileURL(join(tmp, 'i18n.ts')).href)).default
  fmt = await import(pathToFileURL(join(tmp, 'format.ts')).href)
} catch (e) {
  console.error(`✗ could not load the real format.ts under Node: ${e.message.split('\n')[0]}`)
  console.error('  (did format.ts gain an import other than ./i18n.ts and ./figureLocale.ts?)')
  rmSync(tmp, { recursive: true, force: true })
  process.exit(2)
}
rmSync(tmp, { recursive: true, force: true })
if (typeof fmt.localizeMoneyText !== 'function') {
  console.error('✗ format.ts no longer exports localizeMoneyText'); process.exit(2)
}

const render = (lang, s) => { stub.resolvedLanguage = lang; stub.language = lang; return fmt.localizeMoneyText(s) }
const COMMA = /,(?!\d)/g
const CENTS = /\$\d+(?:,\d{3})*\.(\d+)/g
const DOUBLE = /(?<!\.)\.\.(?!\.)/g
const UNIT = /\/(?:yr|mo|sem|wk|class|hr)\b/
const ABBREVIATING = ['es', 'fr', 'it']

// Magnitude words per trailing-symbol locale, as regex source. Latin words end at a
// letter boundary; Bangla and Arabic take endings ("মিলিয়নের", "مليونًا"), so theirs do
// not. Bangla য় is matched both ways it is encoded, and লক্ষ্য ("goal") is not লক্ষ ("lakh").
const EN_WORDS = '(?:million|billion|thousand)s?(?!\\p{L})'
const MAGNITUDE_WORDS = {
  es: '(?:mil|mill[oó]n(?:es)?|bill[oó]n(?:es)?|millardos?)(?!\\p{L})',
  fr: '(?:mille|millions?|milliards?|billions?)(?!\\p{L})',
  it: '(?:mille|mila|milion[ei]|miliard[oi]|bilion[ei])(?!\\p{L})',
  bn: '(?:[মব]িলি(?:\\u09DF|\\u09AF\\u09BC)ন|হাজার|লাখ|লক্ষ(?!\\u09CD)|কোটি)',
  ar: '(?:ال)?(?:مليون|ملايين|مليار|بليون|بلايين|ألف|آلاف)',
}

/** The locale's symbol when Intl writes it after the number, else undefined. */
function trailingSymbol(lang) {
  const parts = new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD' }).formatToParts(1)
  const cur = parts.findIndex((p) => p.type === 'currency')
  return cur > parts.findIndex((p) => p.type === 'integer') ? parts[cur].value : undefined
}

// "dollars" straight after the symbol says the currency twice ("55 millones de US$ de dólares").
const DOLLARS = '(?:d[oó]lar(?:es)?|dollars?|dollar[oi]|ডলার|دولار)'

/**
 * Is a symbol misplaced in this rendered text? Three shapes: symbol then magnitude word;
 * symbol then "dollars"; and a figure with its symbol, a one-word joiner, a figure and the
 * word. Bold marks (**) between the parts do not hide any of them.
 */
function misplacedTest(lang) {
  const symbol = trailingSymbol(lang)
  if (!symbol || !MAGNITUDE_WORDS[lang]) return undefined
  const sym = symbol.replace(/\$/g, '\\$')
  const gap = '[\\s*\\u200E\\u200F\\u2066-\\u2069]*'
  const word = `(?:${MAGNITUDE_WORDS[lang]}|${EN_WORDS})`
  // The two-figure shape needs a small first figure right before the symbol, so
  // "250.000 US$ o 1 millón" and "5 millones de US$ y 6 millones" are left alone. A
  // first figure 10 times the second or more is plain dollars: "500 US$ o 1 millón".
  const small = '(?<![\\d.,\\u00A0\\u202F])(\\d{1,3}(?:[.,]\\d{1,2})?)'
  const one = new RegExp(`${sym}\\+?${gap}(?:-?${gap}${word}|(?:d[ei]\\s)?${gap}${DOLLARS})`, 'iu')
  const two = new RegExp(`${small}${gap}${sym}${gap}(?:[\\p{L}\\p{M}]{1,8}|[–-])${gap}(\\d+(?:[.,]\\d+)?)${gap}${word}`, 'giu')
  const value = (s) => Number(s.replace(',', '.'))
  return (out) => one.test(out) || [...out.matchAll(two)].some((m) => value(m[1]) < 10 * value(m[2]))
}
const MISPLACED = Object.fromEntries(LOCALES.map((l) => [l, misplacedTest(l)]))

const BN = '\u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09A8' // মিলিয়ন, decomposed য় as the corpus stores it

// The rule itself, tried on shapes the data does not hold. [locale, rendered text, flagged?]
for (const [lang, text, want] of [
  ['es', '55 US$ millones', true], ['es', '**14,7 US$** o **14,8 US$** millones', true],
  ['es', '14,7 US$ o 14,8 millones de US$', true], ['es', '55 millones de US$ de dólares', true],
  ['es', '15 US$ a 12 millones de US$', true], ['bn', `14.7 US$ অথবা 14.8 ${BN} US$`, true],
  ['ar', '55 مليون US$ دولار', true], ['fr', '2 $US milliards', true],
  ['es', '500 US$ o 1 millón de US$', false], ['es', '5 millones de US$ y 6 millones de US$', false],
  ['bn', '275,000 US$ লক্ষ্যের', false], ['it', '27,8 milioni di USD+', false],
]) {
  if (MISPLACED[lang]?.(text) === want) continue
  console.error(`✗ the magnitude rule ${want ? 'misses' : 'wrongly flags'} ${lang} ${JSON.stringify(text)}. Fix this check.`)
  process.exit(1)
}

function findings(lang, input) {
  if (!/\$\d/.test(input) && !UNIT.test(input)) return []
  const out = render(lang, input)
  const f = []
  if ((input.match(COMMA) || []).length !== (out.match(COMMA) || []).length) f.push(['comma', input, out])
  for (const m of input.matchAll(CENTS)) {
    if (!out.includes(`.${m[1]}`) && !out.includes(`,${m[1]}`)) { f.push(['cents', input, out]); break }
  }
  if ((out.match(DOUBLE) || []).length > (input.match(DOUBLE) || []).length) f.push(['period', input, out])
  if (MISPLACED[lang]?.(out)) f.push(['magnitude', input, out])
  return f
}

// Fixed cases, every locale: shapes proven to break, plus shapes that must not change.
const FIXED = [
  'fees $2,175, as the school', 'a fee of $250, non-refundable', '($850, $1,500, $9,000)',
  '$250,000, then', '$1,018–$3,290, or', '$11.50/hr', '$1.00', '$11,647.50', '$3.0M',
  '$3.25M, and', '$220K, then', '≈$378/mo, or', '$36,500', '$3,683,971.',
  'care is $100/wk.', 'it costs $950/sem. The rest', 'billed /wk.', 'and $60/wk...',
]

// Exact outputs for each trailing-symbol locale (plan moneywords): plain, "+", two
// figures, an estimate, a full figure beside one, and an untranslated English "million".
// "_" stands for the no-break space before the symbol. This runs LTR, so the Arabic
// carries no isolates here; check:bidi asserts those.
const EXPECTED = {
  es: [
    ['$55 millones', '55 millones de_US$'], ['$27.8 millones+', '27,8 millones de_US$+'],
    ['$14.7 o $14.8 millones en becas', '14,7 o 14,8 millones de_US$ en becas'],
    ['≈$1 millón.', '≈1 millón de_US$.'], ['$55 million', '55 million_US$'],
    ['$250,000 o $1 millón', '250.000_US$ o 1 millón de_US$'],
    ['$15 a $12 millones', '15 a 12 millones de_US$'], ['$500 o $1 millón', '500_US$ o 1 millón de_US$'],
  ],
  fr: [
    ['$55 millions', '55 millions de_$US'], ['$27.8 millions+', '27,8 millions de_$US+'],
    ['$14.7 ou $14.8 millions de bourses', '14,7 ou 14,8 millions de_$US de bourses'],
    ['$1.5 million', '1,5 million de_$US'], // the French singular, not stray English
  ],
  it: [
    ['$55 milioni', '55 milioni di_USD'], ['$27.8 milioni+', '27,8 milioni di_USD+'],
    ['$14.7 o $14.8 milioni', '14,7 o 14,8 milioni di_USD'], ['$55 million', '55 million_USD'],
  ],
  bn: [
    [`$55 ${BN}`, `55 ${BN}_US$`], [`$27.8 ${BN}+`, `27.8 ${BN}_US$+`],
    [`$14.7 বা $14.8 ${BN}`, `14.7 বা 14.8 ${BN}_US$`],
    [`$27.8 ${BN}\u09C7\u09B0 বেশি`, `27.8 ${BN}_US$-এর বেশি`],
    [`$14.8 ${BN}-এর`, `14.8 ${BN}_US$-এর`],
    ['$55 \u09AE\u09BF\u09B2\u09BF\u09DF\u09A8', '55 \u09AE\u09BF\u09B2\u09BF\u09DF\u09A8_US$'],
    ['$55 million', '55 million_US$'],
  ],
  ar: [
    ['$55 مليون', '55 مليون_US$'], ['$27.8 مليون+', '27.8 مليون_US$+'],
    ['$14.7 أو $14.8 مليون', '14.7 أو 14.8 مليون_US$'], ['$55 million', '55 million_US$'],
  ],
}

const byLocale = {}
const add = (lang, kind, input, out) => {
  const b = (byLocale[lang] ??= { comma: 0, cents: 0, period: 0, magnitude: 0, examples: [] })
  b[kind]++
  if (b.examples.length < 5) b.examples.push(`${kind}: ${JSON.stringify(input.slice(0, 140))}\n        → ${JSON.stringify(out.slice(0, 140))}`)
}
// Each English `text` appears once per locale's work file; render every distinct
// (locale, string) once so the counts are real rather than ×9.
const seen = new Set()
let checked = 0
const run = (lang, s) => {
  if (!/\$\d/.test(s) && !UNIT.test(s)) return
  const key = `${lang}\u0000${s}`
  if (seen.has(key)) return
  seen.add(key)
  checked++
  for (const [k, i, o] of findings(lang, s)) add(lang, k, i, o)
}

for (const lang of LOCALES) for (const c of FIXED) run(lang, c)
for (const lang of LOCALES) {
  if (!trailingSymbol(lang)) continue
  // A new language must not skip the rule: it needs words here and expected outputs.
  if (!MAGNITUDE_WORDS[lang] || !EXPECTED[lang]) {
    add(lang, 'magnitude', `${lang} writes the symbol last`, 'no MAGNITUDE_WORDS / EXPECTED row in this check')
    continue
  }
  for (const [input, want] of EXPECTED[lang]) {
    checked++
    const out = render(lang, input)
    if (out !== want.replaceAll('_', '\u00A0')) add(lang, 'magnitude', input, `${out}   (want ${want})`)
  }
}

const WORK = join(ROOT, 'src/data/overlays/work')
for (const f of readdirSync(WORK).filter((n) => n.endsWith('.json'))) {
  const lang = f.split('.').slice(-2)[0]
  if (!LOCALES.includes(lang)) continue
  const w = JSON.parse(readFileSync(join(WORK, f), 'utf8'))
  for (const e of w.strings ?? []) {
    if (typeof e.text === 'string') {
      run('en', e.text)
      if (UNIT.test(e.text)) for (const l of ABBREVIATING) run(l, e.text)
    }
    if (typeof e.t === 'string' && e.t) run(lang, e.t)
  }
}

const walk = (d) => readdirSync(d).flatMap((n) => {
  const p = join(d, n)
  return statSync(p).isDirectory() ? (n === 'overlays' ? [] : walk(p)) : p.endsWith('.ts') ? [p] : []
})
for (const p of walk(join(ROOT, 'src/data'))) {
  for (const line of readFileSync(p, 'utf8').split('\n')) {
    if (/\$\d/.test(line)) run('en', line)
    if (UNIT.test(line) && !/https?:|^\s*(?:\/\/|\*)/.test(line)) for (const l of ABBREVIATING) run(l, line)
  }
}

const bad = Object.entries(byLocale)
if (!bad.length) {
  console.log(`✓ ${checked} money-bearing strings rendered through the real format.ts in ${LOCALES.length} locales — no punctuation eaten or doubled, no cents dropped, no symbol before “million”`)
  process.exit(0)
}
for (const [lang, b] of bad) {
  console.log(`✗ ${lang}: ${b.comma} comma finding(s), ${b.cents} cents finding(s), ${b.period} period finding(s), ${b.magnitude} magnitude finding(s)`)
  for (const ex of b.examples) console.log(`    ${ex}`)
}
console.log(`\n${bad.reduce((n, [, b]) => n + b.comma + b.cents + b.period + b.magnitude, 0)} finding(s). Fix src/lib/format.ts — never the data: the source figures are what the school published.`)
process.exit(1)
