#!/usr/bin/env node
/**
 * check:lsrows — the Learning Support & Student Services Compare rows (plan
 * `lscompare`, 2026-12-07) agree with the school-page cards they restate.
 *
 * Every cell is typed in src/data/metricValues.ts, restating a card in
 * src/data/learningSupport/<slug>.ts. A card edit that flips a service's code,
 * adds a named staff member or a counselor tile, or a seventh school, would
 * leave the Compare cells silently stale. This check ties the two together on
 * every build.
 *
 * Asserts:
 *   - the learning-support rows are exactly KEYS, in order, and contiguous, and
 *     only Admissions rows (plan `admissionscompare`, placed by check:admrows)
 *     follow them in VALUE_METRICS (appended, so no overlay `[N]` path shifts);
 *   - every row is `compareOnly` and none is `noLead`. Rows 3–16 are
 *     `textValues` with `compareAs: 'included'` (the "no extra cost" tint);
 *     rows 1–2 have neither, so they tint the highest count;
 *   - every row's `values` keys equal the set of data files, so a new school
 *     fails until its sixteen cells exist;
 *   - no cell is null, and every cell has a `quals` tooltip;
 *   - `group`: none for rows 1–3, then GROUPS in order, each contiguous;
 *   - ADM (plan `lsentrance`) is on every school's Entrance testing row and on no
 *     other row, therapy item or testing entry;
 *   - CODE LINK: for rows 4–16, the cell equals the vocabulary word (VOCAB) for
 *     the code of the `services` row it restates (SERVICE, with Hickory Grove's
 *     own service names). A missing linked row is a finding;
 *   - row 1 equals `staff.people.length`; row 2 equals the value of the stats
 *     tile whose label matches /counselors?/i (one counselor or several), or
 *     `Not stated` if there is none;
 *     row 3 is `Yes` iff any service row, therapy item or testing entry is
 *     coded IH_FEE, otherwise `None listed`;
 *   - NO AMOUNT, anywhere in these rows (user, 2026-12-07): no label, note,
 *     value, sub-line or tooltip holds a `$`, `US$` or a price phrase such as
 *     "3 a year" or "2 per session". Amounts stay on each school's own page.
 *
 * Run: npm run check:lsrows  (chained into `npm run build`).
 * LS_DIR=<dir> points it at a copy of the data files, for negative tests.
 */
import fs from 'node:fs'
import path from 'node:path'

const DIR = process.env.LS_DIR || 'src/data/learningSupport'
const TOPIC = 'learning-support'
const KEYS = [
  'ls-named-staff',
  'ls-counselors',
  'ls-extra-fee',
  'ls-specialized-teachers',
  'ls-one-on-one',
  'ls-ef-coaching',
  'ls-accommodations-plan',
  'ls-support-class',
  'ls-entrance-testing',
  'ls-testing-accommodations',
  'ls-psychoed',
  'ls-documents',
  'ls-speech',
  'ls-counseling',
  'ls-crisis',
  'ls-nurse',
]
// The rows with no group (Key stats), then each group's rows in order.
const UNGROUPED = ['ls-named-staff', 'ls-counselors', 'ls-extra-fee']
const GROUPS = [
  ['academicSupport', ['ls-specialized-teachers', 'ls-one-on-one', 'ls-ef-coaching', 'ls-accommodations-plan', 'ls-support-class']],
  ['testingEvaluation', ['ls-entrance-testing', 'ls-testing-accommodations', 'ls-psychoed', 'ls-documents']],
  ['therapy', ['ls-speech']],
  ['wellnessHealth', ['ls-counseling', 'ls-crisis', 'ls-nurse']],
]
const COUNT_ROWS = new Set(['ls-named-staff', 'ls-counselors'])
const NOT_STATED = 'Not stated'

// Card code → the Compare cell word. Matches the school-page legend
// (learning.legend.* in en.json).
const VOCAB = {
  IH: 'Included',
  IH_FEE: 'Extra fee',
  RF: 'Referred out',
  REQUIRED: 'Family provides',
  NS: NOT_STATED,
  EXCLUDED: 'Not offered',
  ADM: 'Part of admissions',
}

// Row → the `services` row name it restates. A school listed in OWN_NAMES
// names that service its own way.
const SERVICE = {
  'ls-specialized-teachers': 'Specialized teachers',
  'ls-one-on-one': '1:1 / small-group instruction',
  'ls-ef-coaching': 'Executive-function coaching',
  'ls-accommodations-plan': 'Accommodations & learning plan',
  'ls-support-class': 'Learning-support class',
  'ls-entrance-testing': 'Entrance testing',
  'ls-testing-accommodations': 'Testing accommodations',
  'ls-psychoed': 'Psychoeducational evaluation',
  'ls-documents': 'Eligibility documentation',
  'ls-speech': 'Speech-language therapy',
  'ls-counseling': 'Counseling & emotional support',
  'ls-crisis': 'Crisis resources',
  'ls-nurse': 'School nurse',
}
const OWN_NAMES = {
  'hickory-grove-christian': {
    'ls-one-on-one': '1:1 / small-group instruction (K–8)',
    'ls-accommodations-plan': 'Accommodations & case management',
    'ls-support-class': 'HS Instructional Support Class',
  },
}

// No dollar sign, and no price phrase after a number.
const AMOUNT = /\$|US\$|\d+\s*(a year|per session|\/year|a semester)/i

const { VALUE_METRICS } = await import(path.resolve('src/data/metricValues.ts'))

const findings = []
const programs = {}
for (const file of fs.readdirSync(DIR).sort()) {
  if (!/^[a-z-]+\.ts$/.test(file)) continue
  const mod = await import(path.resolve(DIR, file))
  const prog = Object.values(mod).find((v) => v && typeof v === 'object' && 'services' in v && 'staff' in v)
  if (!prog) findings.push(`${file}: exports no LearningSupportProgram`)
  else programs[file.replace(/\.ts$/, '')] = prog
}
const slugs = Object.keys(programs).sort()
if (slugs.length === 0) {
  console.error(`check:lsrows — no programs found in ${DIR}; the import is broken`)
  process.exit(1)
}

// Placement.
const idx = VALUE_METRICS.map((r, i) => (r.topic === TOPIC ? i : -1)).filter((i) => i >= 0)
const got = idx.map((i) => VALUE_METRICS[i].key)
if (got.join(', ') !== KEYS.join(', ')) findings.push(`learning-support row keys/order: ${got.join(', ') || 'none'} ≠ ${KEYS.join(', ')}`)
if (idx.some((v, i) => v !== idx[0] + i)) findings.push(`learning-support rows are not contiguous (indices ${idx.join(', ')})`)
// Only Admissions rows (plan `admissionscompare`) may follow them.
const afterLs = idx.length
  ? VALUE_METRICS.slice(idx[idx.length - 1] + 1).filter((r) => r.topic !== 'admissions').map((r) => r.key)
  : []
if (afterLs.length) {
  findings.push(`only admissions rows may follow the learning-support rows in VALUE_METRICS (found: ${afterLs.join(', ')}) — an insert before them shifts their overlay paths`)
}

const expectedGroup = {}
for (const k of UNGROUPED) expectedGroup[k] = undefined
for (const [g, keys] of GROUPS) for (const k of keys) expectedGroup[k] = g

const serviceRows = (p) => (p.services?.groups ?? []).flatMap((g) => g.rows)

// ADM ("a step in applying") belongs to the Entrance testing row alone (plan
// `lsentrance`): no other service, therapy item or testing entry may carry it,
// and every school's Entrance testing row carries it.
for (const [s, p] of Object.entries(programs)) {
  for (const r of serviceRows(p)) {
    if (r.code === 'ADM' && r.service !== 'Entrance testing') findings.push(`${s}: services row "${r.service}" is coded ADM — ADM is for the Entrance testing row only`)
    if (r.service === 'Entrance testing' && r.code !== 'ADM') findings.push(`${s}: the Entrance testing row is coded ${r.code} — it must be ADM (a step in applying)`)
  }
  for (const i of p.therapy?.items ?? []) if (i.code === 'ADM') findings.push(`${s}: therapy item "${i.name ?? i.title ?? '?'}" is coded ADM — ADM is for the Entrance testing row only`)
  for (const e of p.testing?.entries ?? []) if (e.code === 'ADM') findings.push(`${s}: testing entry "${e.title ?? e.name ?? '?'}" is coded ADM — ADM is for the Entrance testing row only`)
}
const anyFee = (p) =>
  serviceRows(p).some((r) => r.code === 'IH_FEE') ||
  (p.therapy?.items ?? []).some((i) => i.code === 'IH_FEE') ||
  (p.testing?.entries ?? []).some((e) => e.code === 'IH_FEE')

for (const rowIdx of idx) {
  const row = VALUE_METRICS[rowIdx]
  const tag = `[${rowIdx}] ${row.key}`
  if (row.compareOnly !== true) findings.push(`${tag}: missing compareOnly: true`)
  if (row.noLead) findings.push(`${tag}: noLead is set — this topic's rows carry the leader tint`)
  if (COUNT_ROWS.has(row.key)) {
    if (row.textValues) findings.push(`${tag}: a count row must not be textValues`)
    if (row.compareAs) findings.push(`${tag}: a count row must not set compareAs (it ranks the plain number)`)
  } else {
    if (row.textValues !== true) findings.push(`${tag}: missing textValues: true`)
    if (row.compareAs !== 'included') findings.push(`${tag}: compareAs must be 'included' (found ${row.compareAs ?? 'none'})`)
  }
  if (row.group !== expectedGroup[row.key]) {
    findings.push(`${tag}: group ${row.group ?? 'none'} ≠ ${expectedGroup[row.key] ?? 'none'}`)
  }

  const valueSlugs = Object.keys(row.values).sort()
  if (valueSlugs.join(',') !== slugs.join(',')) {
    findings.push(`${tag}: values list ${valueSlugs.join(', ')} ≠ the schools with a Learning Support file (${slugs.join(', ')})`)
  }

  const texts = [row.label, row.note ?? '']
  for (const s of slugs) {
    const v = row.values[s]
    const p = programs[s]
    if (v == null) {
      findings.push(`${tag} ${s}: cell is null`)
      continue
    }
    const q = row.quals?.[s]
    if (!q || !q.text) findings.push(`${tag} ${s}: no quals tooltip`)
    texts.push(v, row.subs?.[s] ?? '', q?.text ?? '')

    if (row.key === 'ls-named-staff') {
      const n = String(p.staff?.people?.length ?? 0)
      if (v !== n) findings.push(`${tag} ${s}: "${v}" ≠ ${n} people on the Who You'll Work With card`)
    } else if (row.key === 'ls-counselors') {
      const tile = (p.stats ?? []).find((t) => /counselors?/i.test(t.label))
      const want = tile ? tile.value : NOT_STATED
      if (v !== want) findings.push(`${tag} ${s}: "${v}" ≠ ${tile ? `the stats tile "${tile.value} ${tile.label}"` : 'Not stated (no counselors tile)'}`)
    } else if (row.key === 'ls-extra-fee') {
      const want = anyFee(p) ? 'Yes' : 'None listed'
      if (v !== want) findings.push(`${tag} ${s}: "${v}" ≠ "${want}" (a service coded IH_FEE ${anyFee(p) ? 'exists' : 'does not exist'})`)
    } else {
      const name = OWN_NAMES[s]?.[row.key] ?? SERVICE[row.key]
      const svc = serviceRows(p).find((r) => r.service === name)
      if (!svc) {
        findings.push(`${tag} ${s}: no services row "${name}" on the card`)
        continue
      }
      const want = VOCAB[svc.code]
      if (!want) findings.push(`${tag} ${s}: services row "${name}" has an unknown code ${svc.code}`)
      else if (v !== want) findings.push(`${tag} ${s}: "${v}" ≠ "${want}" (the card codes "${name}" ${svc.code})`)
    }
  }
  for (const t of texts) {
    if (AMOUNT.test(t)) findings.push(`${tag}: "${t.slice(0, 70)}" matches ${AMOUNT} — no fee amount on Compare, ever`)
  }
}

if (findings.length) {
  console.error(`check:lsrows — ${findings.length} finding(s):`)
  for (const f of findings) console.error(`  ✗ ${f}`)
  process.exit(1)
}
console.log(`check:lsrows — ${idx.length} rows × ${slugs.length} schools match their Learning Support cards`)
