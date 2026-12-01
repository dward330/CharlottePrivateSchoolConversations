#!/usr/bin/env node
/**
 * check:ncsuper — the two ranking labels on the ncAdmissions card must sit on
 * the university that actually earns them, for that school.
 *
 * WHY THIS EXISTS. The card shipped with six per-university `note` strings
 * hardcoded IDENTICALLY on every school. Four are institutional facts
 * ('Flagship STEM · Raleigh', 'Hometown campus') and are fine shared. Two make
 * a RANKING claim — 'the most selective of the six' and 'largest admit rates of
 * the six' — and a rate here is a joint property of school × university, so the
 * campus that earns either label differs per school. Pinned to UNC-Chapel Hill
 * and East Carolina respectively, the first was false on 5 of 11 schools and
 * the second on 6; only 2 schools were right on both.
 *
 * The labels are worth keeping — they tell a parent which campus is the hard
 * one — so the fix moves them rather than deleting them. This check asserts
 * the placement.
 *
 * ANCHOR: the LATEST-TERM rate (Fall 2025 when this was written) — the ADMIT
 * RATE column a reader actually scans. The term is read from the cards' one
 * shared `latestTerm` (plan ncrefresh, 2026-12-01), so a yearly refresh needs
 * no edit here; the labels below are built from it. Chosen 2026-08-20 after a user review of Cannon, where the
 * two columns disagreed: UNC Greensboro won the pooled 5-yr at 100% off 24
 * applicants, while UNC Charlotte showed 100% off 25 in Fall 2025 and the label
 * on the thinner row read as wrong. Ranking on the column the label sits beside
 * is what makes it legible.
 *
 * The cost is accepted knowingly: single-year cells are small, so some labels
 * now rest on very few applicants (Charlotte Christian's UNC Greensboro is
 * 3 of 3). Ties break on the larger denominator — 25 of 25 outranks 8 of 8 —
 * which limits but does not remove it. The subhead and third stat tile quote
 * the same term, so the whole card now speaks in one column.
 *
 * DATED FORMS ONLY, since 2026-11-23 (plan consistency6, finding X1). Undated
 * labels read as facts about the university, and the five-year column can
 * disagree with them (Latin's ECU led Fall 2025 but trailed UNC Greensboro over
 * five years). So the labels are exactly LOW_LABEL and HIGH_LABEL below, and the
 * old undated forms fail. A label whose campus shares its latest-term rate with
 * another must add ", tied with <name>" (", tied with <a> and <b>" for two),
 * naming exactly the tied campuses: an unnamed tie fails, and so does a name that
 * is not tied. The tie-break on `applied` still picks which row carries it.
 */
import fs from 'node:fs'
import path from 'node:path'

const DIR = 'src/data/collegeSupportPrograms'
const num = (s) => Number(String(s).replace(/,/g, ''))

// The term every label names: the cards' one shared latestTerm (check:ncrows
// requires one). Imported, as check_nc_compare_rows.mjs does.
const terms = new Set()
for (const file of fs.readdirSync(DIR).sort()) {
  if (!file.endsWith('.ts')) continue
  const mod = await import(path.resolve(DIR, file))
  const nc = Object.values(mod).find((v) => v && typeof v === 'object' && v.ncAdmissions)?.ncAdmissions
  if (nc) terms.add(nc.latestTerm)
}
if (terms.size !== 1) {
  console.error(`check:ncsuper FAILED\n\n  ✗ the ncAdmissions cards do not share one latestTerm: ${[...terms].join(', ') || 'none found'}`)
  process.exit(1)
}
const TERM = `Fall ${[...terms][0]}`

// "of the six" while every campus has a latest-term rate. With a
// publication-gap row (no rate, plan ncrefresh) the label counts the campuses
// actually ranked: "the lowest of the five with a Fall 2026 rate".
const NUM = { 2: 'two', 3: 'three', 4: 'four', 5: 'five' }
const labelsFor = (n) =>
  n === 6
    ? [`the lowest of the six in ${TERM}`, `the highest of the six in ${TERM}`]
    : [`the lowest of the ${NUM[n]} with a ${TERM} rate`, `the highest of the ${NUM[n]} with a ${TERM} rate`]
// Retired 2026-11-23: an undated label is itself a finding.
const UNDATED = ['the most selective of the six', 'largest admit rates of the six']

const findings = []

for (const file of fs.readdirSync(DIR).sort()) {
  if (!file.endsWith('.ts')) continue
  const src = fs.readFileSync(path.join(DIR, file), 'utf8')
  const start = src.indexOf('ncAdmissions:')
  if (start < 0) continue
  const end = src.indexOf('methodNote:', start)
  const seg = src.slice(start, end < 0 ? undefined : end)
  const school = file.replace(/\.ts$/, '')

  // One match per university object. The gap between name and note may not
  // cross into the next object, and `rate` is optional: a campus with no
  // latest-term rate (the publication-gap row) carries `—` counts and no rate,
  // and takes no ranking label (plan ncrefresh).
  const all = [...seg.matchAll(
    /key: '([^']+)',\s*\n\s*name: '([^']+)',(?:(?!key: ')[\s\S])*?note: '([^']*)',\s*\n\s*applied: '([\d,]+|—)',\s*\n\s*accepted: '([\d,]+|—)',(?:\s*\n\s*rate: '([^']*)')?/g,
  )].map((m) => ({
    key: m[1], name: m[2], note: m[3],
    applied: num(m[4]), accepted: num(m[5]), rate: m[6] == null ? null : parseFloat(m[6]),
  }))
  for (const r of all) {
    if (r.rate == null && / · the (?:lowest|highest) of the /.test(r.note)) {
      findings.push(`${school}: ${r.name} has no ${TERM} rate but carries a ranking label`)
    }
  }
  const rows = all.filter((r) => r.rate != null)
  const [LOW_LABEL, HIGH_LABEL] = labelsFor(rows.length)

  if (rows.length === 0) {
    findings.push(`${school}: ncAdmissions present but no university rows parsed`)
    continue
  }

  // Rank on the latest-term rate; a tie goes to the larger applicant pool.
  const pick = (better) => rows.reduce((a, c) =>
    better(c.rate, a.rate) ? c : c.rate === a.rate && c.applied > a.applied ? c : a)
  const lowest = pick((x, y) => x < y)
  const highest = pick((x, y) => x > y)

  for (const r of rows) {
    for (const u of UNDATED) {
      if (r.note.includes(u)) findings.push(`${school}: ${r.name} carries the undated label "${u}" — use the dated form.`)
    }
  }

  for (const [label, winner, which] of [
    [LOW_LABEL, lowest, 'lowest'],
    [HIGH_LABEL, highest, 'highest'],
  ]) {
    const carriers = rows.filter((r) => r.note.includes(label))
    if (carriers.length === 1 && carriers[0].key === winner.key) {
      // The tie clause: exactly the other campuses at the winner's rate, by row name.
      const rest = carriers[0].note.slice(carriers[0].note.indexOf(label) + label.length)
      const tied = rows.filter((r) => r.key !== winner.key && r.rate === winner.rate).map((r) => r.name)
      let named = []
      if (rest !== '') {
        const m = rest.match(/^, tied with (.+)$/)
        if (!m) findings.push(`${school}: unexpected text after "${label}" on ${winner.name}: ${JSON.stringify(rest)}`)
        else named = m[1].split(/, | and /)
      }
      const missing = tied.filter((n) => !named.includes(n))
      const extra = named.filter((n) => !tied.includes(n))
      if (missing.length) findings.push(`${school}: "${label}" on ${winner.name} does not name the tie with ${missing.join(', ')} (also ${winner.rate}% in ${TERM}).`)
      if (extra.length) findings.push(`${school}: "${label}" on ${winner.name} says tied with ${extra.join(', ')}, which is not at ${winner.rate}% in ${TERM}.`)
    }
    if (carriers.length === 0) {
      findings.push(`${school}: no row carries "${label}" (should be ${winner.name}, ${winner.rate}%)`)
    } else if (carriers.length > 1) {
      findings.push(`${school}: "${label}" appears on ${carriers.length} rows — ${carriers.map((c) => c.name).join(', ')}`)
    } else if (carriers[0].key !== winner.key) {
      findings.push(
        `${school}: "${label}" sits on ${carriers[0].name} (${carriers[0].rate}%, ` +
        `${carriers[0].accepted} of ${carriers[0].applied}), but ${winner.name} has the ${which} ` +
        `at ${winner.rate}% (${winner.accepted} of ${winner.applied}).`,
      )
    }
  }

  // The subhead and third stat tile name the hard campus in prose. Same anchor.
  const sub = seg.match(/subhead:\s*\n\s*'([^']*)'/)
  if (sub && /is the hard one/.test(sub[1])) {
    const named = rows.find((r) => sub[1].startsWith(r.name))
    if (!named) findings.push(`${school}: subhead names no known campus first`)
    else if (named.key !== lowest.key) {
      findings.push(`${school}: subhead calls ${named.name} the hard one (${named.rate}%), but ${lowest.name} is lower at ${lowest.rate}%.`)
    }
  }

  // The tile names its term since plan consistency5 (LAT-U13): "23 of 69 in Fall <term>, the
  // lowest of the six that year". A shape this regex misses would skip the rule silently,
  // so a superlative tile that does not parse is itself a finding.
  const tile = seg.match(/\{ value: '([\d.]+%)', label: 'at ([^—]+) — ([\d,]+) of ([\d,]+)(?: in Fall \d{4})?, ([^']*)' \}/)
  if (!tile && /label: 'at [^']*(?:toughest|lowest|most selective)/.test(seg)) {
    findings.push(`${school}: the stat tile makes a ranking claim in a shape this check cannot read.`)
  }
  if (tile && /toughest|lowest|most selective/.test(tile[5])) {
    const name = tile[2].trim()
    const named = rows.find((r) => r.name === name)
    if (!named) findings.push(`${school}: stat tile names unknown campus ${JSON.stringify(name)}`)
    else {
      if (named.key !== lowest.key) {
        findings.push(`${school}: stat tile calls ${name} the toughest (${named.rate}%), but ${lowest.name} is lower at ${lowest.rate}%.`)
      }
      if (parseFloat(tile[1]) !== named.rate) {
        findings.push(`${school}: stat tile shows ${tile[1]} for ${name}, whose row says ${named.rate}%.`)
      }
    }
  }
}

if (findings.length) {
  console.error('check:ncsuper FAILED\n')
  for (const f of findings) console.error('  ✗ ' + f)
  console.error(`\n${findings.length} finding(s).`)
  process.exit(1)
}
console.log(`check:ncsuper OK — both dated ranking labels sit on the university that earns them (${TERM} rate), with every tie named, on every school.`)
