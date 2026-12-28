#!/usr/bin/env node
/**
 * check:faithrows — the eleven Faith & Spiritual Life Compare rows must agree
 * with the faith cards they restate.
 *
 * WHY THIS EXISTS. Compare → Faith & Spiritual Life carries eleven Key-stats
 * rows (`faith-*`, plan `faithcompare`, user-approved 2026-11-30). Every cell
 * restates a fact on one school's src/data/faithLife/<slug>.ts cards, typed
 * into metricValues.ts. VALUE_METRICS is hand-maintained, so a card edit that
 * flips a requirement from NOT STATED to published, or a seventh faith school,
 * would leave the Compare cells silently stale. This check ties the two
 * together on every build.
 *
 * Asserts:
 *   - the faith rows are exactly KEYS, in order, contiguous, and followed
 *     only by Learning Support rows (plan `lscompare`) and Admissions rows
 *     (plan `admissionscompare`), appended after them (check:lsrows and
 *     check:admrows own their placement), so no overlay `[N]` path shifts;
 *     `faith-worship-required` sits directly before `faith-worship`;
 *   - every row is `compareOnly`, `noLead` and `textValues`;
 *   - every row's `values` keys equal the set of data files in
 *     src/data/faithLife/, so a new faith school fails until its cells exist;
 *   - no cell is null, and every cell has a `quals` tooltip;
 *   - STATUS LINK: for the four requirement rows, LINKS maps each school to
 *     the What It Asks of Families row its cell restates. That row must exist,
 *     and the cell is `Not stated` IF AND ONLY IF the row's status is
 *     `notStated`. NOTE_LINKS covers a school whose staff rule is the
 *     families card's note rather than a row;
 *   - `faith-retreats` is `None published` iff the program has no `retreats` card;
 *   - `faith-tradition`: where the program has a `church` card, the sub-line
 *     names `church.church`;
 *   - `faith-classes`: the sub-line's leading number equals the stats tile
 *     labelled "… (credits|units) to graduate", and a school with no such tile
 *     (a K-8 school) has no sub-line;
 *   - `faith-service-hours`: the value's leading number equals the stats tile
 *     labelled "service hours a year" or "service hours to graduate", and a
 *     school with such a tile has a number in its cell;
 *   - NO COUNT OF STATEMENT-OF-FAITH ARTICLES, anywhere in these rows: no
 *     label, note, value, sub-line or tooltip matches "article(s)"/"tenet(s)"
 *     or a number followed by "points". Two schools' statements are printed
 *     with passages left out under the E-for-everyone rule, and the area says
 *     nothing about what was left out; a count would.
 *
 * Run: npm run check:faithrows  (chained into `npm run build`).
 * FAITH_DIR=<dir> points it at a copy of the data files, for negative tests.
 */
import fs from 'node:fs'
import path from 'node:path'

const DIR = process.env.FAITH_DIR || 'src/data/faithLife'
const TOPIC = 'faith-spiritual-life'
const KEYS = [
  'faith-tradition',
  'faith-family-faith',
  'faith-pastor-reference',
  'faith-staff-faith',
  'faith-worship-required',
  'faith-worship',
  'faith-classes',
  'faith-retreats',
  'faith-service-hours',
  'faith-mission-trips',
  'faith-church-members',
]
const NOT_STATED = 'Not stated'
const NONE_PUBLISHED = 'None published'

// Requirement row → school → the What It Asks of Families row label it restates.
// A school absent from a row here is listed in SKIPPED with the reason.
const LINKS = {
  'faith-family-faith': {
    'carmel-christian': 'Christ-following families',
    'charlotte-catholic': 'A family’s faith',
    'charlotte-christian': 'A parent’s own faith',
    'covenant-day': 'A Christian parent',
    'hickory-grove-christian': 'A parent’s own faith',
    'southlake-christian': 'Students of all faiths',
    'trinity-episcopal': 'Families of any faith',
  },
  'faith-pastor-reference': {
    'carmel-christian': 'Pastor’s recommendation',
    'charlotte-catholic': 'Pastor’s letter or parish proof',
    'charlotte-christian': 'Pastor reference',
    'covenant-day': 'Pastor’s recommendation',
    'hickory-grove-christian': 'Pastor reference',
    'southlake-christian': 'Pastor reference',
  },
  'faith-staff-faith': {
    'carmel-christian': 'Teachers and staff',
    'charlotte-catholic': 'Teachers and staff',
    'covenant-day': 'Staff',
    'southlake-christian': 'Teachers and staff',
    'trinity-episcopal': 'Staff faith',
  },
  'faith-worship-required': {
    'carmel-christian': 'Chapel attendance',
    'charlotte-catholic': 'Mass',
    'charlotte-christian': 'Chapel attendance',
    'covenant-day': 'Chapel attendance',
    'hickory-grove-christian': 'Chapel attendance',
    'southlake-christian': 'Chapel attendance',
    'trinity-episcopal': 'Opting out',
  },
}
// Schools whose staff rule is the families card's NOTE, not a row: the note's
// bold opener must say teachers share the faith, and the cell must not be
// "Not stated".
const NOTE_LINKS = {
  'faith-staff-faith': ['charlotte-christian', 'hickory-grove-christian'],
}
// Hand-checked, with the reason. Trinity's published application steps
// ("The application steps", a published row) list no faith step, which is the
// cell's "Not stated"; there is no pastor row to link, and the row's status
// (published) is about the steps, not a pastor's letter.
const SKIPPED = {
  'faith-pastor-reference': ['trinity-episcopal'],
}

const { VALUE_METRICS } = await import(path.resolve('src/data/metricValues.ts'))

const findings = []
const programs = {}
for (const file of fs.readdirSync(DIR).sort()) {
  if (!/^[a-z-]+\.ts$/.test(file)) continue
  const mod = await import(path.resolve(DIR, file))
  const prog = Object.values(mod).find((v) => v && typeof v === 'object' && 'lead' in v)
  if (!prog) findings.push(`${file}: exports no FaithLifeProgram`)
  else programs[file.replace(/\.ts$/, '')] = prog
}
const slugs = Object.keys(programs).sort()
if (slugs.length === 0) {
  console.error(`check:faithrows — no programs found in ${DIR}; the import is broken`)
  process.exit(1)
}

// Placement.
const idx = VALUE_METRICS.map((r, i) => (r.topic === TOPIC ? i : -1)).filter((i) => i >= 0)
const got = idx.map((i) => VALUE_METRICS[i].key)
if (got.join(', ') !== KEYS.join(', ')) findings.push(`faith row keys/order: ${got.join(', ') || 'none'} ≠ ${KEYS.join(', ')}`)
if (idx.some((v, i) => v !== idx[0] + i)) findings.push(`faith rows are not contiguous (indices ${idx.join(', ')})`)
// Only Learning Support rows (plan `lscompare`) and Admissions rows (plan
// `admissionscompare`) may follow the faith rows.
const afterFaith = idx.length
  ? VALUE_METRICS.slice(idx[idx.length - 1] + 1)
      .filter((r) => r.topic !== 'learning-support' && r.topic !== 'admissions')
      .map((r) => r.key)
  : []
if (afterFaith.length) {
  findings.push(`only learning-support and admissions rows may follow the faith rows in VALUE_METRICS (found: ${afterFaith.join(', ')}) — an insert before them shifts their paths`)
}
const wr = got.indexOf('faith-worship-required')
if (wr < 0 || got[wr + 1] !== 'faith-worship') findings.push('faith-worship-required must sit directly before faith-worship')

const leadingNumber = (s) => (s ?? '').match(/^\$?([\d.,]+)/)?.[1] ?? null
const familyRows = (p) => (p.families?.groups ?? []).flatMap((g) => g.rows)
const NO_COUNT = [/\b(articles?|tenets?)\b/i, /\d\s*points\b/i]

for (const rowIdx of idx) {
  const row = VALUE_METRICS[rowIdx]
  const tag = `[${rowIdx}] ${row.key}`
  if (row.compareOnly !== true) findings.push(`${tag}: missing compareOnly: true`)
  if (row.noLead !== true) findings.push(`${tag}: missing noLead: true`)
  if (row.textValues !== true) findings.push(`${tag}: missing textValues: true`)

  const keys = Object.keys(row.values).sort()
  if (keys.join(',') !== slugs.join(',')) {
    findings.push(`${tag}: values list ${keys.join(', ')}; the faith schools are ${slugs.join(', ')}`)
  }
  for (const k of Object.keys(row.subs ?? {})) if (!slugs.includes(k)) findings.push(`${tag}: sub for non-faith school ${k}`)

  const texts = [row.label, row.note ?? '']
  for (const s of slugs) {
    const v = row.values[s]
    const sub = row.subs?.[s]
    const q = row.quals?.[s]
    if (v == null) {
      findings.push(`${tag} ${s}: null cell — a faith school's cell is a value, "${NOT_STATED}" or "${NONE_PUBLISHED}", never N/A`)
      continue
    }
    if (!q?.text) findings.push(`${tag} ${s}: no quals tooltip`)
    texts.push(v, sub ?? '', q?.text ?? '')
    const p = programs[s]
    if (!p) continue

    // Status link.
    const label = LINKS[row.key]?.[s]
    if (label) {
      const fr = familyRows(p).find((r) => r.label === label)
      if (!fr) findings.push(`${tag} ${s}: What It Asks of Families has no row "${label}"`)
      else if ((v === NOT_STATED) !== (fr.status === 'notStated')) {
        findings.push(`${tag} ${s}: cell "${v}" but the families row "${label}" is ${fr.status}`)
      }
    } else if (NOTE_LINKS[row.key]?.includes(s)) {
      if (!/must share the faith/i.test(p.families?.note?.strong ?? '')) {
        findings.push(`${tag} ${s}: the families note no longer says teachers must share the faith`)
      }
      if (v === NOT_STATED) findings.push(`${tag} ${s}: cell "${v}" but the families note states the rule`)
    } else if (LINKS[row.key] && !SKIPPED[row.key]?.includes(s)) {
      findings.push(`${tag} ${s}: no LINKS entry — map the cell to its families row, or add it to SKIPPED with a reason`)
    }

    if (row.key === 'faith-retreats' && (v === NONE_PUBLISHED) !== !p.retreats) {
      findings.push(`${tag} ${s}: cell "${v}" but the program ${p.retreats ? 'has' : 'has no'} Retreats card`)
    }
    if (row.key === 'faith-tradition' && p.church && !(sub ?? '').includes(p.church.church)) {
      findings.push(`${tag} ${s}: sub "${sub}" does not name the Sponsoring Church card's "${p.church.church}"`)
    }
    if (row.key === 'faith-classes') {
      const tile = (p.stats ?? []).find((t) => /(credits|units) to graduate/.test(t.label))
      if (tile && leadingNumber(sub) !== tile.value) {
        findings.push(`${tag} ${s}: sub "${sub}" ≠ the stats tile "${tile.value} ${tile.label}"`)
      }
      if (!tile && sub) findings.push(`${tag} ${s}: sub "${sub}" but no "to graduate" stats tile`)
    }
    if (row.key === 'faith-service-hours') {
      const tile = (p.stats ?? []).find((t) => /^service hours (a year|to graduate)$/.test(t.label))
      if (tile && leadingNumber(v) !== tile.value) {
        findings.push(`${tag} ${s}: value "${v}" ≠ the stats tile "${tile.value} ${tile.label}"`)
      }
      if (!tile && leadingNumber(v)) findings.push(`${tag} ${s}: value "${v}" gives a number with no service-hours stats tile`)
    }
  }
  for (const t of texts) {
    for (const re of NO_COUNT) {
      if (re.test(t)) findings.push(`${tag}: "${t.slice(0, 60)}…" matches ${re} — no count of statement-of-faith articles, ever`)
    }
  }
}

if (findings.length) {
  console.error(`check:faithrows — ${findings.length} finding(s):`)
  for (const f of findings) console.error(`  ✗ ${f}`)
  process.exit(1)
}
console.log(`check:faithrows — ${idx.length} rows × ${slugs.length} faith schools match their cards`)
