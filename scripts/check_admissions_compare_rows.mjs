#!/usr/bin/env node
/**
 * check:admrows — the Admissions Compare rows (plan `admissionscompare`,
 * 2026-12-08) keep their shape and agree with the sources they restate.
 *
 * Every cell is typed in src/data/metricValues.ts. For the twelve schools with an
 * Admissions guide it restates src/data/admissionsPrograms/<slug>.ts; for the
 * one with no Admissions area it restates the live-page record in
 * source-material/admissions/_compare/<School> - Admissions - Compare Row
 * Research.md. That folder's `_` prefix keeps the ingest pipeline out of it, so
 * that one never grows an Admissions section. A refreshed guide, a new entry
 * cycle or a fourteenth school would leave the cells silently stale; this check
 * fails the build until Compare follows.
 *
 * Asserts:
 *   - ORDER AND SHAPE: the admissions rows are exactly KEYS, in order,
 *     contiguous and LAST in VALUE_METRICS (appended, so no overlay `[N]` path
 *     shifts); each is `compareOnly`, `textValues` and `noLead`, with its GROUP
 *     (contiguous runs, in order) and its NEEDS list;
 *   - COLUMNS: `values` keys equal the schools Compare can show on Admissions
 *     (mirroring `compareSchoolsFor` in src/lib/manifest.ts: every school with a
 *     high school, plus a K-8 school that holds the Admissions area in
 *     src/data/schools.json), so a new school fails until its nineteen cells
 *     exist, and a K-8 school with no Admissions area owes none (it is never a
 *     column); a cell is null iff the
 *     mirrored `missingDivisions` is non-empty for it; a null cell has no sub
 *     and no qual; every other cell has a `quals` entry with kind `school`;
 *   - TOOLTIP STYLE: at most two sentences, each 30 words or fewer (split on
 *     ". " outside a.m. / p.m.), and no word about our own research;
 *   - SOURCE TIE: every date token in value + sub + tooltip, and every money
 *     token (`$1,234`, `10% of tuition`), occurs in that school's source text
 *     as a WHOLE token: no digit may sit right before or after it, and an amount
 *     may not be followed by ",<digit>" or ".<digit>", so "Jan 1" never passes
 *     against "Jan 15", nor "$10" against "$100" or "$10,000", nor "$5" against
 *     "$5.50".
 *     Months are NORMALIZED on both sides to their three-letter form ("March 1"
 *     and "Mar 1" both read "Mar 1"), ordinals lose their suffix ("15th" →
 *     "15"), a numeric date reads as a named one ("3/2/2027" → "Mar 2, 2027"),
 *     and a no-break space reads as a space, so a spelling difference is
 *     never a finding while a changed day, year or amount always is;
 *   - CYCLE: no dated token's year is past the second year of
 *     ADMISSIONS_COMPARE_CYCLE + 1, which catches a stale-cycle typo.
 *
 * Run: npm run check:admrows  (chained into `npm run build`).
 */
import fs from 'node:fs'
import path from 'node:path'

const TOPIC = 'admissions'
const GUIDE_DIR = 'src/data/admissionsPrograms'
const COMPARE_DIR = 'source-material/admissions/_compare'
// The one school with Compare cells but no Admissions area: slug → the
// school name its _compare/ record is filed under. Carmel Christian left this
// list when its guide shipped (plan `cmadmissions`), Cannon left it when its
// guide shipped (plan `cannonadmissions`), Gaston Day left it when its guide
// shipped (plan `gastondayadmissions`), and Charlotte Catholic left it when its
// guide shipped (plan `cchsadmissions`); their _compare/ records stay in the
// repo as history.
const COMPARE_ONLY = {
  'davidson-day': 'Davidson Day',
}

const GROUPS = [
  ['keyDates', ['adm-deadline-tk', 'adm-decision-tk', 'adm-deadline-k', 'adm-decision-k', 'adm-deadline-6', 'adm-decision-6', 'adm-deadline-9', 'adm-decision-9']],
  ['applyCosts', ['adm-app-fee', 'adm-testing-fee', 'adm-deposit']],
  ['admTesting', ['adm-test-tk', 'adm-test-k', 'adm-test-6', 'adm-test-9']],
  ['visitReferences', ['adm-visit-9', 'adm-interview-9', 'adm-recs-9']],
  ['priority', ['adm-priority']],
]
const KEYS = GROUPS.flatMap(([, keys]) => keys)
const NEEDS = (key) => {
  if (key.endsWith('-tk')) return ['lower', 'tk']
  if (key.endsWith('-k')) return ['lower']
  if (key.endsWith('-6')) return ['middle']
  if (key.endsWith('-9')) return ['upper']
  return null
}

const { VALUE_METRICS, ADMISSIONS_COMPARE_CYCLE } = await import(path.resolve('src/data/metricValues.ts'))
const { BRANDS } = await import(path.resolve('src/data/brands.ts'))
const manifest = JSON.parse(fs.readFileSync('src/data/schools.json', 'utf8'))
/* Mirrors `compareSchoolsFor('admissions')` (lib/manifest.ts cannot load under
   plain Node): a school with a high school, or a K-8 school holding the area. */
const holdsAdmissions = (slug) =>
  manifest.matrix.some((m) => m.topic_slug === TOPIC && m.school_slug === slug && m.doc_count > 0)
const roster = manifest.schools
  .map((s) => s.slug)
  .filter((slug) => BRANDS[slug]?.hasHighSchool !== false || holdsAdmissions(slug))
  .sort()

/* Mirrors `missingDivisions` in src/lib/manifest.ts, which cannot load under
   plain Node (it imports schools.json). Keep it identical to that one and to
   the copy in check_tuition_rows.mjs. */
const missingDivisions = (slug, needs = []) =>
  needs.filter((d) => {
    if (d === 'upper') return BRANDS[slug]?.hasHighSchool === false
    if (d === 'tk') return BRANDS[slug]?.hasLowerGrades === false || BRANDS[slug]?.hasTk === false
    return BRANDS[slug]?.hasLowerGrades === false
  })

const findings = []

// ---- sources -------------------------------------------------------------
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTH_RE = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b/g
/** Same text, months shortened to three letters and ordinals dropped. */
const normalize = (s) =>
  s
    .replace(/[  ]/g, ' ')
    .replace(MONTH_RE, (_, m, d) => `${m} ${d}`)
    .replace(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, (all, m, d, y) =>
      MONTHS[Number(m) - 1] ? `${MONTHS[Number(m) - 1]} ${Number(d)}, ${y}` : all,
    )
    .replace(/\*\*/g, '')
const DATE_TOKEN = new RegExp(`\\b(?:${MONTHS.join('|')}) \\d{1,2}(?:, \\d{4})?(?!\\d)`, 'g')
const MONEY_TOKEN = /\$[\d,]*\d|\d+% of tuition/g
const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** Is `tok` in `text` as a whole token (no digit on either side)? An amount
    also may not run on past a comma or decimal point ("$10" vs "$10,000"). */
const hasToken = (text, tok) =>
  new RegExp(`(?<!\\d)${escapeRe(tok)}(?!\\d)${tok.startsWith('$') ? '(?![.,]\\d)' : ''}`).test(text)

const sourceFor = {}
for (const slug of roster) {
  const guide = path.join(GUIDE_DIR, `${slug}.ts`)
  if (fs.existsSync(guide)) {
    sourceFor[slug] = { file: guide, text: normalize(fs.readFileSync(guide, 'utf8')) }
  } else if (COMPARE_ONLY[slug]) {
    const rec = path.join(COMPARE_DIR, `${COMPARE_ONLY[slug]} - Admissions - Compare Row Research.md`)
    if (!fs.existsSync(rec)) findings.push(`${slug}: no Compare record at ${rec}`)
    else sourceFor[slug] = { file: rec, text: normalize(fs.readFileSync(rec, 'utf8')) }
  } else {
    findings.push(`${slug}: no Admissions guide in ${GUIDE_DIR} and no entry in COMPARE_ONLY — its admissions cells have no source to restate`)
  }
}

// ---- placement -------------------------------------------------------------
const idx = VALUE_METRICS.map((r, i) => (r.topic === TOPIC ? i : -1)).filter((i) => i >= 0)
const got = idx.map((i) => VALUE_METRICS[i].key)
if (got.join(', ') !== KEYS.join(', ')) findings.push(`admissions row keys/order: ${got.join(', ') || 'none'} ≠ ${KEYS.join(', ')}`)
if (idx.some((v, i) => v !== idx[0] + i)) findings.push(`admissions rows are not contiguous (indices ${idx.join(', ')})`)
if (idx.length && idx[idx.length - 1] !== VALUE_METRICS.length - 1) {
  findings.push('admissions rows are not last in VALUE_METRICS — an insert before them shifts their overlay paths')
}
const expectedGroup = {}
for (const [g, keys] of GROUPS) for (const k of keys) expectedGroup[k] = g

// ---- tooltip style ---------------------------------------------------------
const RESEARCH_WORDS = /\b(our research|we could|could not find|unclear)\b/i
const sentencesOf = (text) =>
  text
    .replace(/\b([ap])\.m\./g, '$1m')
    .split(/(?<=[.!?][”"’]?)\s+(?=[A-Z“"0-9$])/)
    .filter((s) => s.trim())
const wordCount = (s) => s.trim().split(/\s+/).length

// ---- cycle ----------------------------------------------------------------
const cycleMatch = /^(\d{4})–(\d{2})$/.exec(ADMISSIONS_COMPARE_CYCLE ?? '')
if (!cycleMatch) findings.push(`ADMISSIONS_COMPARE_CYCLE "${ADMISSIONS_COMPARE_CYCLE}" is not a "YYYY–YY" entry year`)
const maxYear = cycleMatch ? Number(cycleMatch[1]) + 1 + 1 : Infinity

// ---- per row ---------------------------------------------------------------
let cells = 0
for (const i of idx) {
  const row = VALUE_METRICS[i]
  const tag = row.key
  if (row.compareOnly !== true) findings.push(`${tag}: must be compareOnly (Admissions has its own stat band)`)
  if (row.textValues !== true) findings.push(`${tag}: must be textValues`)
  if (row.noLead !== true) findings.push(`${tag}: must be noLead (no "best" deadline or test)`)
  if (row.group !== expectedGroup[tag]) findings.push(`${tag}: group ${JSON.stringify(row.group)} ≠ ${JSON.stringify(expectedGroup[tag])}`)
  const want = NEEDS(tag)
  if (JSON.stringify(row.needsDivisions ?? null) !== JSON.stringify(want)) {
    findings.push(`${tag}: needsDivisions must be ${JSON.stringify(want)} (found ${JSON.stringify(row.needsDivisions ?? null)})`)
  }
  const cols = Object.keys(row.values).sort()
  if (cols.join(',') !== roster.join(',')) {
    const missing = roster.filter((s) => !cols.includes(s))
    const extra = cols.filter((s) => !roster.includes(s))
    findings.push(`${tag}: values must cover every school Compare shows on Admissions (missing: ${missing.join(', ') || 'none'}; unknown: ${extra.join(', ') || 'none'})`)
  }
  for (const k of Object.keys(row.subs ?? {})) if (!roster.includes(k)) findings.push(`${tag}: sub for unknown school ${k}`)
  for (const k of Object.keys(row.quals ?? {})) if (!roster.includes(k)) findings.push(`${tag}: qual for unknown school ${k}`)

  for (const s of roster) {
    const v = row.values[s]
    const sub = row.subs?.[s]
    const qual = row.quals?.[s]
    const structural = missingDivisions(s, row.needsDivisions ?? []).length > 0
    if (structural) {
      if (v !== null) findings.push(`${tag} ${s}: the school lacks ${missingDivisions(s, row.needsDivisions).join('/')}, so the cell must be null ("${v}" found)`)
      if (sub != null) findings.push(`${tag} ${s}: a structural cell takes no sub-line`)
      if (qual) findings.push(`${tag} ${s}: a structural cell takes no qual`)
      continue
    }
    if (v == null || v === '') {
      findings.push(`${tag} ${s}: null or empty, but the school has every division the row needs — type its value or 'Not stated'`)
      continue
    }
    cells++
    if (!qual) findings.push(`${tag} ${s}: no tooltip (every non-structural Admissions cell carries one)`)
    else {
      if (qual.kind !== 'school') findings.push(`${tag} ${s}: qual kind "${qual.kind}" ≠ "school"`)
      const sents = sentencesOf(qual.text)
      if (sents.length > 2) findings.push(`${tag} ${s}: tooltip has ${sents.length} sentences (max 2)`)
      for (const sent of sents) {
        if (wordCount(sent) > 30) findings.push(`${tag} ${s}: tooltip sentence of ${wordCount(sent)} words (max 30): "${sent.slice(0, 60)}…"`)
      }
      if (RESEARCH_WORDS.test(qual.text)) findings.push(`${tag} ${s}: tooltip talks about our research (${qual.text.match(RESEARCH_WORDS)[0]})`)
    }
    const src = sourceFor[s]
    if (!src) continue
    for (const text of [v, sub ?? '', qual?.text ?? '']) {
      const norm = normalize(text)
      for (const tok of norm.match(DATE_TOKEN) ?? []) {
        if (!hasToken(src.text, tok)) findings.push(`${tag} ${s}: date "${tok}" is not in ${src.file}`)
        const yr = /, (\d{4})$/.exec(tok)
        if (yr && Number(yr[1]) > maxYear) findings.push(`${tag} ${s}: "${tok}" is past the ${ADMISSIONS_COMPARE_CYCLE} cycle`)
      }
      for (const tok of norm.match(MONEY_TOKEN) ?? []) {
        if (!hasToken(src.text, tok)) findings.push(`${tag} ${s}: amount "${tok}" is not in ${src.file}`)
      }
    }
  }
}

if (findings.length) {
  console.error(`check:admrows — ${findings.length} finding(s):`)
  for (const f of findings) console.error(`  ✗ ${f}`)
  process.exit(1)
}
console.log(
  `check:admrows — ${idx.length} rows × ${roster.length} schools; ${cells} cells match their guide or _compare/ record, every structural cell is null`,
)
