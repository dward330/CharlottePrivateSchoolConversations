// Locale-aware number formatting.
//
// IMPORTANT: these figures are US-dollar amounts from the source research. Only the
// *presentation* is localized (digit grouping, decimal separator) — the currency and
// the amount never change. A Spanish reader sees "$28.500", not a converted figure.

import i18n from './i18n.ts'
import { numberLocale } from './figureLocale.ts'

/** Active language, falling back to English. */
function lang(): string {
  return i18n.resolvedLanguage ?? i18n.language ?? 'en'
}

/** U+2066 LRI … U+2069 PDI — a bidi ISOLATE around a left-to-right run. */
const LRI = '⁦'
const PDI = '⁩'

/**
 * Is the page's *content* direction right-to-left?
 *
 * Read off the live <html dir>, which syncHtml() maintains, rather than from a
 * list of locale codes — the same "ask, don't hardcode" rule currencyLeads()
 * follows. During SSR/tests there is no document, so LTR is the safe default.
 * Exported for the one glyph a component draws itself: the arrow between a bus
 * route's stops (Transportation.tsx).
 */
export function isRtl(): boolean {
  return typeof document !== 'undefined'
    && document.documentElement.getAttribute('dir') === 'rtl'
}

/**
 * Wrap a money run in a bidi isolate, but only when the surrounding text is RTL.
 *
 * WHY THIS IS NEEDED, and why the mark Intl already emits is not enough:
 *
 * "$" is bidi class ET (European Terminator). Beside European digits it joins
 * the number to form one run — but that run is then POSITIONED by the
 * paragraph's direction. In an RTL paragraph the cluster is laid out right-to-
 * left as a unit, so "$3,683,971" renders with the symbol on the RIGHT of its
 * digits: a parent reads "3,683,971$".
 *
 * Measured in Chromium against real corpus sentences, 2026-07-30: this hit
 * 100% of money-in-prose (15/15 tokens in the Phase 0 spike). Latin identifiers
 * — "Upper School", "AP Calculus BC" — were unaffected: 27/27 stayed intact,
 * because strong-L letters carry their own direction. Money is the whole
 * problem precisely because "$" is directionally NEUTRAL.
 *
 * Intl.NumberFormat('fa') does prepend U+200E, and it is preserved through
 * money() below. **It is not sufficient.** An LRM is a zero-width character
 * that influences the surrounding run's resolved level; it does not ISOLATE.
 * Tested side by side in Chromium: the LRM form still rendered the symbol on
 * the wrong side, while LRI…PDI and <bdi> both rendered correctly. So the
 * isolate is the fix and the LRM is left in place only because it is harmless.
 *
 * Characters, not markup, deliberately: these strings pass through
 * `localizeMoneyText()` into contexts that render them as plain text — table
 * cells, stat tiles, chips, and RichText segments — several of which would
 * escape or strip an element. LRI/PDI survive as text anywhere a string does.
 *
 * No-op in LTR locales, so English, Spanish, French, Kreyòl, Telugu and Bangla
 * render byte-identically to before.
 */
function bidiIsolate(s: string): string {
  return isRtl() ? `${LRI}${s}${PDI}` : s
}

/**
 * Drop an isolate `money()` already applied, so a caller that needs to prepend
 * something INSIDE the isolate (the leading ≈ on an estimated figure) can
 * re-wrap the whole run once instead of nesting one isolate inside another.
 * No-op in LTR, where bidiIsolate() added nothing in the first place.
 */
function stripIsolate(s: string): string {
  return s.startsWith(LRI) && s.endsWith(PDI) ? s.slice(LRI.length, -PDI.length) : s
}

/**
 * Figures that money handling never touches, and which REORDER in RTL prose.
 *
 * `localizeMoneyText()` only rewrites "$"-prefixed runs. Everything else in the
 * corpus rides through verbatim — and two shapes are silently corrupted by the
 * bidi algorithm when the paragraph is RTL. Measured in Chromium, 2026-07-30,
 * by sorting each token's characters by their rendered x-position:
 *
 *     logical "2025–26"  ->  visual "26–2025"     <-- a WRONG year range
 *     logical "82%"      ->  visual "%82"
 *     logical "58 / 75"  ->  visual "75 / 58"     <-- a WRONG fraction
 *
 * The year range is the serious one: it is not a cosmetic glitch but a
 * different claim, and it is unreadable as the thing it is. 133 corpus strings
 * carry a year range and 59 carry a percentage. The fraction shape joined the
 * list with the selectivity-bucket Compare rows ("58 / 75" acceptance-list
 * counts): the numerator and denominator swap, so "58 / 75" reads "75 / 58" —
 * a different count. Confirmed in Chromium 2026-08-02 by the same x-position
 * measurement; a symmetric fraction like "8 / 8" masks it.
 *
 * All fail for the same reason as money: "–", "%" and "/" are bidi-NEUTRAL, so a
 * digit-neutral-digit sandwich gets laid out by paragraph direction rather than
 * as one left-to-right run. Tokens made only of strong-L characters are fine,
 * which is why "AP Calculus BC" and plain "20,642" measured clean (27/27 Latin
 * identifiers intact in the spike) and need no treatment.
 *
 * A trailing "+" ("250+", "1,000+") joined the list 2026-10-13. The digits are
 * not themselves reordered, but after an Arabic-script letter bidi rule W2
 * makes them ARABIC numbers, and W5 attaches a "+" only to EUROPEAN numbers. So
 * the "+" stays neutral, resolves RTL and lands on the far side: "250+" read
 * "+250" in fa/ar prose, beside a stat tile showing "500+" correctly (the tile has
 * no Arabic letter in front of it). Measured by glyph x-position in Chrome.
 *
 * Short ranges joined the list 2026-10-25. The comment above names only year
 * ranges, but "10–12" fails the same way ("12–10" left to right). A whole-page
 * glyph scan found about half of every fa/ar school page's ranges reversed:
 * grade bands, scales and clock times. Before this, it was patched by rewording
 * strings ("1 تا 2").
 *
 * Percent ranges joined 2026-12-01 (plan pctrange). The range branch stopped
 * before a trailing "%", so "74–100%" became LRI 74–100 PDI "%". The "%" was
 * left outside as a neutral and drew on the far side: "%74–100", while a single
 * "32.7%" in the same sentence kept its sign on the right. Measured by glyph
 * x-position in Chrome on fa and ar College Support cards. The branch now takes
 * an optional "%" touching the last digit.
 *
 * Deliberately narrow. It matches only the shapes proven to break, so it
 * cannot disturb prose it was not aimed at, and it is a no-op outside RTL.
 */
export function isolateFigures(text: string): string {
  if (!isRtl()) return text
  return keepLatinPunctuation(text.replace(
    // Any numeric range joined by en-dash/hyphen, spaced or not: years
    // ("2025–26"), grade bands ("10–12", "3 - 5"), scales ("93–100"), clock
    // times ("9:30–11:00"), chained dates and percent ranges ("74–100%",
    // the "%" kept inside so it draws beside the high figure). A range glued to a preceding
    // letter or digit-group ("K5–8", "JK–2") is skipped: it already sits in a
    // strong-L run. Then a percentage, a slash-joined fraction ("58 / 75",
    // "8 / 8") or slash date ("8/6/26", whole: matching only "8/6" left "/26"
    // outside and it read "26/8/6"), or a count with a trailing plus ("250+",
    // "1,000+"). All anchored on digits so bare punctuation never matches.
    /(?<![A-Za-z\d.,:/_$≈⁦\-–])\d+(?:[.,:]\d+)*(?:\s?[–-]\s?\d+(?:[.,:]\d+)*)+%?|\d+(?:\.\d+)?%|\d+(?:\s*\/\s*\d+)+|\d+(?:,\d{3})*(?:\.\d+)?\+/g,
    (m) => `${LRI}${m}${PDI}`,
  ))
}

/** U+200E LEFT-TO-RIGHT MARK: an invisible strong-L character. */
const LRM = '\u200E'

/* The regexes keepLatinPunctuation() uses. scripts/check_rtl_bidi.mjs copies each
   one character for character, and its Section 0 fails if a copy differs. */

/** An Arabic-script letter (Arabic, Farsi). Its presence marks RTL text. */
const ARABIC_SCRIPT =
  /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/

/** Shape C: a straight-, curly- or guillemet-quoted span. */
const QUOTED_SPAN =
  /"[^"]*"|“[^”]*”|«[^»]*»/g

/** A guillemet span is isolated only when a neutral sits at its inner edge. */
const GUILLEMET_EDGE =
  /^«["'“‘(]|[.,;:!?"'”’…]»$/

/** Shape A: the final period of an English abbreviation, not yet followed by an LRM. */
const ABBREVIATION_PERIOD =
  /(?<![A-Za-z0-9.@/_-])(?:Jr|Sr|St|Dr|Mr|Mrs|Ms|Blvd|Ave|Rd|Inc|Co|Ltd|Mt|Assoc|Prof|Rev|vs|etc|wk|lbs?|(?:[A-Za-z]{1,2}\.)+[A-Za-z]{1,2})\.(?!\u200E)/g

/** Shape B: the neutral run that ends, or the mark that opens, a whole-English string. */
const TRAILING_NEUTRALS =
  /[.,;:!?"'”’»…]+$/
const LEADING_NEUTRAL =
  /^["'“‘«(]/

/** Shape D: a "#" that opens a Latin word (#OnePrepStrong), not yet after an LRM. */
const HASHTAG =
  /(?<![^\s"'“‘«(\u2066])#(?=[A-Za-z])/g

/** Shape E: the number that opens a digit-hyphen-letter label (8-A, 2-D), not yet after an LRM. */
const DIGIT_LABEL =
  /(?<![A-Za-z\d.,:/_$≈\u2066\u200E\-–])\d+(?=-[A-Z](?![A-Za-z\d]))/g

/** A web address or an email. An autolink takes everything up to whitespace
    (`\S+`), so a mark touching one would end up inside its href. */
const ADDRESS =
  /:\/\/|www\.|@/

/** Every bidi mark the render layer adds (LRM, RLM, LRI, RLI, FSI, PDI). */
const BIDI_MARKS =
  /[\u200E\u200F\u2066-\u2069]/g

/**
 * `text` without its render-time bidi marks, for matching rather than display.
 * In fa and ar the leaf transform puts marks inside data strings ("St.<LRM> Louis"
 * after keepLatinPunctuation()), so a search box or a name-keyed lookup must compare
 * the text, not the marks. collegeRankings.ts's normName() strips the same set
 * itself, because that module must stay loadable under plain Node.
 */
export function stripBidiMarks(text: string): string {
  return text.replace(BIDI_MARKS, '')
}

/**
 * Where `query` occurs in `text`, case-insensitively, as [start, end) offsets.
 * Every search highlighter uses this rather than indexOf: in fa and ar a match can
 * span a render-time bidi mark ("St.<LRM> Olaf" for the query "st. o"), so any of
 * them may sit between the query's characters (plan rtlpunct). The offsets are into
 * `text` itself, marks included, so a highlight slices the rendered string.
 */
export function findMatches(text: string, query: string): [number, number][] {
  if (!query) return []
  const pattern = [...query]
    .map((ch) => ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join(`${BIDI_MARKS.source}*`)
  return [...text.matchAll(new RegExp(pattern, 'gi'))].map((m) => [m.index, m.index + m[0].length])
}

/** The whitespace-delimited token that holds position `at` in `text`. */
function tokenAt(text: string, at: number): string {
  const start = text.slice(0, at).search(/\S*$/)
  const end = at + (text.slice(at).search(/\s|$/))
  return text.slice(start, end)
}

/**
 * Keep an English text's own punctuation beside it in an RTL paragraph.
 *
 * WHY THIS EXISTS. ".", ",", '"', "“" and "”" are bidi-NEUTRAL, like the "–" and "%"
 * above. A neutral between an English letter and RTL text (or the end of an RTL
 * paragraph) takes the paragraph's direction, so it draws on the far (left) side of
 * the whole English run. Found on Charlotte Latin's School at a Glance cards (plan
 * addschoolglancelatin, 2026-12-15). Measured by glyph x-position in Chrome,
 * 2026-12-16 (plan rtlpunct), with Latin characters printed left to right:
 *
 *     "Frank R. Thies, Jr."          ->  ".FrankR.ThiesJr"
 *     "… 4:00 p.m." in Farsi         ->  ".p.m"
 *     "تقول “Lake Normal High School”" ->  the curly quotes face the wrong way
 *
 * Five shapes are fixed, each closed and narrow:
 *   A. An abbreviation's final period (a closed word list, or dotted segments of
 *      1–2 letters: "p.m.", "D.C.", "Ph.D.") gets an LRM after it.
 *   B. A string with a Latin letter and no Arabic-script letter gets an LRM after a
 *      trailing neutral run and before a leading quote or bracket. On an RTL page,
 *      every mark in such a string belongs to the English. Guillemets count
 *      here: «Registration for 2026-2027 is now full.» on its own drew its "."
 *      on the far side (audit:rtlpunct).
 *   C. A quoted span with Latin content, inside Arabic-script text, is isolated
 *      (LRI…PDI) with its quote marks. An isolate, because curly quotes need the
 *      whole span laid out left to right to face the right way. A guillemet span
 *      is isolated only when punctuation sits at its inner edge («SOLD OUT!»):
 *      guillemets mirror correctly in RTL, so «Blue» already draws right, but the
 *      "!" drew on the far side of "SOLD OUT" (found by audit:rtlpunct, 11 spans
 *      in fa). Isolated, it draws «SOLD OUT!», as «Blue» does.
 *   D. A "#" that opens a Latin word ("#OnePrepStrong", a campaign name) gets an LRM
 *      before it. "#" is neutral too: at the start of a title, or after an Arabic
 *      letter, it took the paragraph's direction and drew after the word,
 *      "ONEPREPSTRONG#" (Charlotte Prep's School at a Glance in fa and ar, plan
 *      addschoolglanceprep, 2026-12-23). With the strong-L LRM before it and a Latin
 *      letter after it, it resolves left to right (rule N1). Only a "#" at the start
 *      of a token, so a URL fragment ("/page#top") and "#3" are left alone.
 *   E. A number joined by a hyphen to one capital letter ("8-A", "2-D Art") gets an LRM
 *      before it. The hyphen is neutral, and after an Arabic letter the digit is an
 *      Arabic number, so the label drew turned round: Charlotte Catholic's Bus 8-A
 *      read "A-8", a different bus, and "2-D" read "D-2" (plan transportcatholic,
 *      2026-12-27). An LRM rather than an isolate, so the English words that follow
 *      ("2-D Art") stay in the same left-to-right run. "4A" and "A-15" draw correctly
 *      without it, and a number range is isolateFigures()'s job.
 *
 * WHY AN LRM WORKS HERE when the money comment above says it is "not sufficient".
 * Money is a "$"-digit cluster positioned as a unit; an LRM beside it does not move
 * the unit. Here a single neutral sits after an English letter. With a strong-L
 * character on both sides it resolves left-to-right (bidi rule N1), whatever comes
 * before. An isolate around "Jr." alone measured WORSE: the isolate is itself a
 * neutral, and it jumped in front of the name ("Jr.MasanoriToguchi").
 *
 * WHAT IT LEAVES ALONE. The period after a full English word ("… Middle School. …")
 * is the Farsi or Arabic sentence's own full stop, and the left side is correct. Most
 * periods in the corpus are that shape, which is why shape A is a closed list and
 * not "every period after a Latin letter". A plain guillemet span («Blue») is not
 * touched. No mark is ever put touching a URL or an email.
 *
 * Idempotent: it can run twice on one string (the leaf transform, then
 * localizeMoneyText() in a component), and never adds a mark beside one already
 * there. Called at the end of isolateFigures(), so every RTL render path gets it.
 * No-op outside RTL. Overlays store no bidi characters: the marks exist only here.
 */
export function keepLatinPunctuation(text: string): string {
  if (!isRtl()) return text
  let out = text
  const hasArabic = ARABIC_SCRIPT.test(out)
  // C, then A, then D, then E, then B.
  if (hasArabic) {
    out = out.replace(QUOTED_SPAN, (span, at: number, whole: string) =>
      whole[at - 1] === LRI || !/[A-Za-z]/.test(span) || ARABIC_SCRIPT.test(span) || ADDRESS.test(span)
        || (span[0] === '«' && !GUILLEMET_EDGE.test(span))
        ? span
        : `${LRI}${span}${PDI}`)
  }
  out = out.replace(ABBREVIATION_PERIOD, (m, at: number, whole: string) =>
    ADDRESS.test(tokenAt(whole, at)) ? m : `${m}${LRM}`)
  out = out.replace(HASHTAG, (m, at: number, whole: string) =>
    ADDRESS.test(tokenAt(whole, at)) ? m : `${LRM}${m}`)
  out = out.replace(DIGIT_LABEL, (m, at: number, whole: string) =>
    ADDRESS.test(tokenAt(whole, at)) ? m : `${LRM}${m}`)
  if (!hasArabic && /[A-Za-z]/.test(out)) {
    const lastToken = out.slice(out.search(/\S*$/))
    if (TRAILING_NEUTRALS.test(out) && !ADDRESS.test(lastToken)) out = `${out}${LRM}`
    if (LEADING_NEUTRAL.test(out)) out = `${LRM}${out}`
  }
  return out
}

/** A word joiner after each season's dash, so `2025–26` never wraps at the dash.
    Render only: the stored figure is untouched. Runs after isolateFigures(),
    whose range pattern does not match across a joiner. */
export const keepSeasonsWhole = (label: string) => label.replace(/(\d)–(\d)/g, '$1–\u2060$2')

/**
 * The locale to format NUMBERS in — as opposed to the active UI language.
 * See figureLocale.ts for why a few locales differ.
 */
function figureLocale(): string {
  return numberLocale(lang())
}

/**
 * USD figure in the active locale's convention — "$28,500" in English,
 * "28.500 US$" in Spanish.
 *
 * `useGrouping: 'always'` is deliberate. Several locales (Spanish among them)
 * drop the group separator on 4-digit numbers by default, which would render a
 * single price list as "1725 US$" next to "11.000 US$". Forcing the separator
 * keeps a column of tuition figures internally consistent.
 *
 * `fractionDigits` pins the decimals to what the source figure wrote. Without it
 * the substituted number() drops trailing zeros, so a published "$11.50/hr"
 * rendered "$11.5/hr" and "$1.00" rendered "$1". Omitted, the output is exactly
 * what it was before — the component callers pass computed whole-dollar prices.
 */
export function money(n: number, fractionDigits?: number): string {
  const parts = new Intl.NumberFormat(lang(), {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
    useGrouping: 'always',
  }).formatToParts(n)

  // Keep the locale's own currency PLACEMENT — "$28,500" leads in English,
  // "28.500 US$" trails in Spanish and Bangla, and that is each locale's real
  // convention — while substituting a figure-safe number for the digits. Only
  // the numeric run is replaced, so the symbol, spacing and order are untouched.
  const digits = number(n, fractionDigits)
  let replaced = false
  const out = parts
    .map((p) => {
      if (p.type !== 'integer' && p.type !== 'group' && p.type !== 'decimal'
        && p.type !== 'fraction') return p.value
      if (replaced) return ''
      replaced = true
      return digits
    })
    .join('')
  // RTL only: keep "$" on the left of its digits. See bidiIsolate().
  return bidiIsolate(out)
}

/**
 * Plain number with locale-appropriate grouping (see `money` on grouping, and
 * `numberLocale` on why a few locales borrow en-US's grouping entirely).
 */
export function number(n: number, fractionDigits?: number): string {
  return new Intl.NumberFormat(figureLocale(), fractionDigits === undefined
    ? { useGrouping: 'always' }
    : { useGrouping: 'always', minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits },
  ).format(n)
}

/**
 * Win percentage. English drops the leading zero (".857") per US sports convention;
 * other locales get the full, unambiguous form ("0,857").
 */
export function winPct(n: number): string {
  const s = new Intl.NumberFormat(figureLocale(), {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(n)
  return lang().startsWith('en') ? s.replace(/^0/, '') : s
}

/**
 * Does this locale write the currency symbol BEFORE the amount?
 *
 * Asked of Intl rather than hardcoded, because "not English" is not the same as
 * "trails". English and Haitian Creole both lead ("$3.25M"); Spanish and Bangla
 * both trail ("3,25 M US$"). An earlier version tested `lang() === 'en'` and so
 * gave every non-English locale the Spanish shape — which put "3.25 M US$" on
 * the same Kreyòl page as "$36,500", since money() below already derives
 * placement correctly. Deriving it in both places keeps them consistent.
 */
function currencyLeads(): boolean {
  const parts = new Intl.NumberFormat(lang(), { style: 'currency', currency: 'USD' })
    .formatToParts(1)
  // Compare POSITIONS, not slot 0. RTL locales open the run with an invisible
  // bidi mark — Intl.NumberFormat('fa') emits a literal U+200E LRM as part[0] —
  // so testing `parts[0].type === 'currency'` reported "trails" for Farsi and
  // sent it down the Spanish branch: "3.25 M $" beside "$3,683,971" on one page.
  // That is the PR #61 defect exactly, resurrected by a character you cannot
  // see. Asking which part comes FIRST is immune to any number of such marks.
  const cur = parts.findIndex((p) => p.type === 'currency')
  const num = parts.findIndex((p) => p.type === 'integer')
  return cur !== -1 && num !== -1 && cur < num
}

/**
 * The locale's own USD symbol — "$" in English, Kreyòl and Telugu, "US$" in
 * Spanish, "$US" in French.
 *
 * Asked of Intl for the same reason placement is (see currencyLeads above).
 * The abbreviated-magnitude branch of localizeMoneyText used to hardcode "US$",
 * which is correct for exactly one locale — Spanish, the one it was written
 * against. French renders "$US", so an abbreviated figure came out "3,25 M US$"
 * while the full figure beside it came out "3 250 000 $US": the same currency,
 * the same page, two different symbols.
 *
 * This is the same shape as the bug PR #61 fixed — one locale's convention
 * generalised to every other — surviving in the symbol after being fixed in the
 * placement. Caught by the French print-out.
 */
function currencySymbol(): string {
  return (
    new Intl.NumberFormat(lang(), { style: 'currency', currency: 'USD' })
      .formatToParts(1)
      .find((p) => p.type === 'currency')?.value ?? '$'
  )
}

/** Per-unit suffixes riding along with the baked prices. English is the source. */
const UNIT_SUFFIX: Record<string, Record<string, string>> = {
  es: { yr: 'año', mo: 'mes', sem: 'sem.', wk: 'sem.', class: 'clase', hr: 'hora' },
  fr: { yr: 'an', mo: 'mois', sem: 'sem.', wk: 'sem.', class: 'cours', hr: 'h' },
  it: { yr: 'anno', mo: 'mese', sem: 'sett.', wk: 'sett.', class: 'lezione', hr: 'ora' },
}

function localizeUnits(text: string): string {
  const map = UNIT_SUFFIX[lang().slice(0, 2)]
  if (!map) return text
  // "/wk." would render "/sem.." where the localized unit carries its own period, so one
  // following period is swallowed there. An ellipsis is left alone (plan consistency5, 7d).
  return text.replace(/\/(yr|mo|sem|wk|class|hr)\b(\.(?!\.))?/g, (whole, unit: string, stop?: string) => {
    const out = map[unit]
    if (!out) return whole
    return out.endsWith('.') ? `/${out}` : `/${out}${stop ?? ''}`
  })
}

/**
 * The word "million" in each locale that writes the currency symbol LAST, as regex
 * source: the forms the translations use, what joins the word to the symbol
 * ("millones de US$", "milioni di USD"), and the words that may join two figures
 * sharing one magnitude word ("$14.7 o $14.8 millones").
 *
 * A new form of the word goes here. A new trailing-symbol locale needs a row here plus
 * MAGNITUDE_WORDS and EXPECTED rows in scripts/check_money_text.mjs. Only the forms in
 * the corpus are listed; `npm run check:moneytext` fails on another form of the word
 * rather than letting it be guessed. Bangla য় is matched in both encodings.
 */
const MAGNITUDE: Record<string, { word: string; join: string; pair: string }> = {
  es: { word: 'mill[oó]n(?:es)?', join: ' de', pair: '[aoy]' },
  fr: { word: 'millions?', join: ' de', pair: 'ou|à|et' },
  it: { word: 'milion[ei]', join: ' di', pair: '[aoe]' },
  bn: { word: 'মিলি(?:\\u09DF|\\u09AF\\u09BC)ন', join: '', pair: 'বা|থেকে|ও' },
  ar: { word: 'مليون', join: '', pair: 'أو|إلى' },
}

/** One compiled pattern per locale: this runs on every rendered string. */
const magnitudePatterns = new Map<string, RegExp>()

function magnitudePattern(code: string): RegExp | undefined {
  const m = MAGNITUDE[code]
  if (!m) return undefined
  let re = magnitudePatterns.get(code)
  if (!re) {
    const fig = '\\d+(?:,\\d{3})*(?:\\.\\d+)?'
    // The first of two figures must be small, so "$250,000 o $1 millón" keeps both symbols.
    // \u09C7\u09B0 is the Bangla genitive ending, which moves onto the symbol.
    re = new RegExp(
      `(≈)?(?:\\$(\\d{1,3}(?:\\.\\d+)?)( (?:${m.pair}) ))?\\$(${fig})([ \\u00A0])(${m.word}|million)(\\u09C7\\u09B0)?(?![\\p{L}\\p{M}])(\\+)?`,
      'gu')
    magnitudePatterns.set(code, re)
  }
  return re
}

/**
 * "$55 millones" -> "55 millones de US$", where the locale writes the symbol last.
 *
 * Left to the plain figure pass, the symbol lands between the number and its word
 * ("55 US$ millones"). No-op where the symbol leads: "$55 million" is already right.
 *
 * In Arabic the figure and the symbol are isolated SEPARATELY and the word stays
 * outside both. One isolate around the whole run would lay it out left to right and
 * reverse it for an Arabic reader. The "+" goes inside the symbol's isolate, or RTL
 * draws it on the far side. An English "million" (a string not yet translated) gets
 * no joining word, except in French, where it is also the French singular ("1,5
 * million de $US": French counts below 2 as singular).
 *
 * Two figures sharing one word print one symbol ("$14.7 o $14.8 millones"), a falling
 * range included. When the first is 10 times the second or more, it is plain dollars
 * ("$500 o $1 millón") and keeps its own.
 */
function localizeMagnitudes(text: string): string {
  const code = lang().split('-')[0]
  const re = magnitudePattern(code)
  if (!re || currencyLeads()) return text
  const fig = (d: string) =>
    number(Number(d.replace(/,/g, '')), d.includes('.') ? d.split('.')[1].length : undefined)
  return text.replace(re, (_whole, approx: string | undefined, d1: string | undefined, pair: string | undefined,
    d2: string, gap: string, word: string, genitive: string | undefined, plus: string | undefined) => {
    const near = approx ?? ''
    const shared = !!d1 && Number(d1) < 10 * Number(d2.replace(/,/g, ''))
    const first = d1 ? `${bidiIsolate(`${near}${fig(d1)}${shared ? '' : `\u00A0${currencySymbol()}`}`)}${pair}` : ''
    const second = bidiIsolate(`${d1 ? '' : near}${fig(d2)}`)
    const join = word === 'million' && code !== 'fr' ? '' : MAGNITUDE[code].join
    const symbol = bidiIsolate(`${currencySymbol()}${plus ?? ''}`)
    return `${first}${second}${gap}${word}${join}\u00A0${symbol}${genitive ? '-এর' : ''}`
  })
}

/**
 * Re-formats US-style currency that is baked into the research data as display
 * strings ("$28,500", "$220K", "$3.0M") into the active locale's convention.
 *
 * The source data is authored US-style and stays that way — this only changes
 * presentation at render time, so no tuition figure is ever re-typed and the
 * amount cannot drift. Non-currency values ("10%", "1×") pass through untouched.
 *
 * Abbreviated magnitudes keep their K/M suffix (localized amounts are still
 * clearer than spelling out 220000), so "$220K" reads "220 K US$" in Spanish
 * but stays "$220K" in Haitian Creole, whose convention leads like English.
 * Placement comes from Intl via currencyLeads(), never from a language check.
 * Per-unit suffixes ("/class", "/mo") are localized in the same pass.
 *
 * A figure written with the word ("$55 millones") goes through localizeMagnitudes()
 * first, which puts a trailing symbol after the word. For a new locale
 * that writes its symbol last, see the comment above MAGNITUDE.
 *
 * In an RTL locale it ALSO isolates the figures it does not otherwise rewrite —
 * see isolateFigures(). That is why the "no $ sign" fast path below
 * still has to run: a sentence containing only "2025–26" needs the isolate even
 * though it contains no money at all.
 */
export function localizeMoneyText(text: string): string {
  if (!text.includes('$')) return isolateFigures(localizeUnits(text))
  // The optional leading ≈ is captured so it travels INSIDE the bidi isolate.
  // Left outside, it is a neutral character that RTL reorders to the far edge —
  // "≈$378/mo" rendered "$378/ماه≈" in Farsi, reading as a trailing symbol
  // rather than "about". Same class as the $ and en-dash cases above it.
  //
  // A grouping comma must be followed by exactly three digits. The old
  // `\d[\d,]*` also swallowed the comma that ENDS a figure, so "$250, non"
  // rendered "$250 non" in every locale, English included.
  //
  // A trailing "+" ("$13M+", "$154,000+") is captured for the same reason as the
  // ≈: outside the isolate, RTL draws it before the figure ("+$13M"). It is
  // re-emitted at the end of the run, so LTR output is byte-identical.
  const withMoney = localizeMagnitudes(text).replace(/(≈)?\$(\d+(?:,\d{3})*(?:\.\d+)?)([KM])?(\+)?/g, (whole, approx: string | undefined, digits: string, suffix?: string, plus?: string) => {
    const n = Number(digits.replace(/,/g, ''))
    if (!Number.isFinite(n)) return whole
    // Keep the source's decimals ("$3.0M", "$11.50"), never Intl's default.
    const fd = digits.includes('.') ? digits.split('.')[1].length : undefined
    const near = approx ?? ''
    const more = plus ?? ''
    if (suffix) {
      // Keep the magnitude letter; localize only the number in front of it.
      // Both the placement AND the symbol come from Intl — see currencySymbol().
      const sym = currencySymbol()
      return bidiIsolate(
        currencyLeads()
          ? `${near}${sym}${number(n, fd)}${suffix}${more}`
          : `${near}${number(n, fd)} ${suffix} ${sym}${more}`,
      )
    }
    return near || more ? bidiIsolate(`${near}${stripIsolate(money(n, fd))}${more}`) : money(n, fd)
  })
  return isolateFigures(localizeUnits(withMoney))
}

/* ------------------------------------------------ times and dates (summer) -- */
// The Summer Schedule Builder's clock times and session dates (plan
// schedulebuilder). CLAUDE.md: dates translate, their DIGITS do not — so every
// formatter pins `-u-nu-latn` (Western digits) and lets the locale own the words,
// order and punctuation. Dates are ISO strings parsed as UTC noon and formatted
// in UTC, so no visitor's timezone can shift a day.

const FSI = '\u2068'

/** In RTL, isolate a localized date or time on its own first-strong direction. */
function textIsolate(s: string): string {
  return isRtl() ? `${FSI}${s}${PDI}` : s
}

function dateTimeLocale(): string {
  return `${lang()}-u-nu-latn`
}

function isEnglish(): boolean {
  return lang().split('-')[0] === 'en'
}

/* Haitian Creole has no CLDR date or time data, so Intl resolves `ht` to en-US and
   every formatter below would print English ("Jun 1 – 4", "Monday, May 31"). Kreyòl
   dates are built from a table instead, in the house form NOTES.md records
   ("1ye–8 jen", "28 jen–16 jiyè": day before month, `1ye` for the first). Times keep
   the design's "9am–12pm" form, which the Kreyòl prose keeps too. */
function isKreyol(): boolean {
  return lang().split('-')[0] === 'ht'
}
const HT_MONTHS = ['janvye', 'fevriye', 'mas', 'avril', 'me', 'jen', 'jiyè', 'out', 'septanm', 'oktòb', 'novanm', 'desanm']
const HT_WEEKDAYS = ['dimanch', 'lendi', 'madi', 'mèkredi', 'jedi', 'vandredi', 'samdi']
const HT_WEEKDAYS_SHORT = ['dim', 'len', 'mad', 'mèk', 'jed', 'van', 'sam']
const htDay = (d: number): string => (d === 1 ? '1ye' : String(d))
const capFirst = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1)

/** A clock hour (24-hour number, 8.5 = 8:30) as a UTC instant on a fixed day. */
function clockInstant(h: number): Date {
  const whole = Math.floor(h)
  return new Date(Date.UTC(2027, 0, 4, whole, Math.round((h - whole) * 60)))
}

/** English, the design's form: 9 → "9am", 12 → "12pm", 13.5 → "1:30pm". */
function enClock(h: number, suffix: boolean): string {
  const whole = Math.floor(h)
  const mins = Math.round((h - whole) * 60)
  const h12 = whole > 12 ? whole - 12 : whole === 0 ? 12 : whole
  const t = mins ? `${h12}:${String(mins).padStart(2, '0')}` : `${h12}`
  return suffix ? `${t}${h >= 12 ? 'pm' : 'am'}` : t
}

function clockFormat(start: number, end = start): Intl.DateTimeFormat {
  return new Intl.DateTimeFormat(dateTimeLocale(), {
    hour: 'numeric',
    minute: start % 1 || end % 1 ? '2-digit' : undefined,
    timeZone: 'UTC',
  })
}

/** One clock time: "9am" in English, the locale's own form elsewhere. */
export function hourLabel(h: number): string {
  if (isEnglish() || isKreyol()) return enClock(h, true)
  return textIsolate(clockFormat(h).format(clockInstant(h)))
}

/** A time range: "9am–12pm", "1–4pm" in English, the locale's own range elsewhere. */
export function hourRange(start: number, end: number): string {
  if (isEnglish() || isKreyol()) {
    const same = (start >= 12) === (end >= 12)
    return `${enClock(start, !same)}–${enClock(end, true)}`
  }
  return textIsolate(clockFormat(start, end).formatRange(clockInstant(start), clockInstant(end)))
}

function isoNoonDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d, 12))
}

/** A session's dates as a short range: "Jun 1–4", "Jun 28–Jul 2" in English. */
export function sessionDates(dates: readonly string[]): string {
  if (!dates.length) return ''
  if (isKreyol()) {
    const [, m1, d1] = dates[0].split('-').map(Number)
    const [, m2, d2] = dates[dates.length - 1].split('-').map(Number)
    if (dates.length === 1) return `${htDay(d1)} ${HT_MONTHS[m1 - 1]}`
    return m1 === m2
      ? `${htDay(d1)}–${d2} ${HT_MONTHS[m2 - 1]}`
      : `${htDay(d1)} ${HT_MONTHS[m1 - 1]}–${htDay(d2)} ${HT_MONTHS[m2 - 1]}`
  }
  const f = new Intl.DateTimeFormat(dateTimeLocale(), { month: 'short', day: 'numeric', timeZone: 'UTC' })
  const a = isoNoonDate(dates[0])
  const b = isoNoonDate(dates[dates.length - 1])
  const out = dates.length === 1 ? f.format(a) : f.formatRange(a, b)
  // en-US puts thin spaces around the dash ("Jun 1 – 4"); the design prints "Jun 1–4".
  return isEnglish() ? out.replace(/\s*[–-]\s*/g, '–') : textIsolate(out)
}

/** A full weekday and date for a no-camp day: "Monday, May 31". */
export function dayDateLabel(iso: string): string {
  if (isKreyol()) {
    const d = isoNoonDate(iso)
    return `${HT_WEEKDAYS[d.getUTCDay()]} ${htDay(d.getUTCDate())} ${HT_MONTHS[d.getUTCMonth()]}`
  }
  const f = new Intl.DateTimeFormat(dateTimeLocale(), { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' })
  return textIsolate(f.format(isoNoonDate(iso)))
}

/** A month and day with no weekday or year: "May 18" (plan charlottechristianschedulebuilder). */
export function monthDayLabel(iso: string): string {
  const d = isoNoonDate(iso)
  if (isKreyol()) return `${htDay(d.getUTCDate())} ${HT_MONTHS[d.getUTCMonth()]}`
  const f = new Intl.DateTimeFormat(dateTimeLocale(), { month: 'long', day: 'numeric', timeZone: 'UTC' })
  let out = f.format(d)
  // The first of the month is an ordinal in French and Italian, as in longDate().
  if (d.getUTCDate() === 1) {
    const base = lang().split('-')[0]
    if (base === 'fr') out = out.replace(/^1(?=\s)/, '1er')
    else if (base === 'it') out = out.replace(/^1(?=\s)/, '1º')
  }
  return textIsolate(out)
}

/** A calendar caption: "June 2027". `month` is 1–12. */
export function monthLabel(year: number, month: number): string {
  if (isKreyol()) return `${capFirst(HT_MONTHS[month - 1])} ${year}`
  const f = new Intl.DateTimeFormat(dateTimeLocale(), { month: 'long', year: 'numeric', timeZone: 'UTC' })
  return textIsolate(f.format(new Date(Date.UTC(year, month - 1, 15, 12))))
}

/** Short weekday names for Monday (0) through Friday (4): "Mon" … "Fri". */
export function weekdayShort(i: number): string {
  // 2027-05-31 is a Monday.
  if (isKreyol()) return capFirst(HT_WEEKDAYS_SHORT[i + 1])
  const f = new Intl.DateTimeFormat(dateTimeLocale(), { weekday: 'short', timeZone: 'UTC' })
  return f.format(new Date(Date.UTC(2027, 4, 31 + i, 12)))
}

/** A calendar day number with Western digits: "31". */
export function dayOfMonth(iso: string): string {
  return String(Number(iso.slice(8, 10)))
}

/** A full date in the reader's own calendar day: "December 19, 2026". */
export function longDate(d: Date): string {
  if (isKreyol()) return `${htDay(d.getDate())} ${HT_MONTHS[d.getMonth()]} ${d.getFullYear()}`
  const f = new Intl.DateTimeFormat(dateTimeLocale(), { year: 'numeric', month: 'long', day: 'numeric' })
  let out = f.format(d)
  // The first of the month is an ordinal in French and Italian ("1er août", "1º agosto"),
  // the house form in src/data/overlays/NOTES.md; Intl prints a bare "1".
  if (d.getDate() === 1) {
    const base = lang().split('-')[0]
    if (base === 'fr') out = out.replace(/^1(?=\s)/, '1er')
    else if (base === 'it') out = out.replace(/^1(?=\s)/, '1º')
  }
  return textIsolate(out)
}

/** "a, b, and c" in the page's language. Intl has no Kreyòl, and would write the English "and". */
export function listText(items: string[]): string {
  if (isKreyol()) return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ak ${items[items.length - 1]}`
  return new Intl.ListFormat(lang(), { style: 'long', type: 'conjunction' }).format(items)
}
