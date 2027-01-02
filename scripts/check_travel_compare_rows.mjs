#!/usr/bin/env node
/**
 * check:travelrows — the six Global Exposure Compare rows must agree with the
 * trip ledgers they summarise.
 *
 * WHY THIS EXISTS. Compare → Global Exposure carries six Key-stats rows
 * (`travel-*`, plan `globalcompare`, 2026-10-26; `travel-continents` added by
 * plan `comparerows`, 2026-11-07), every cell a count or a
 * reading over one school's trip ledger in
 * src/data/internationalTravel/<slug>.ts. VALUE_METRICS is hand-maintained, so
 * the moment a trip, homestay or credential is added to a ledger the Compare
 * cells go stale — silently, because nothing else reads both. This check
 * re-derives every cell from the ledger on every build. The counting helpers
 * live ONLY here: the rows' figures are typed into metricValues.ts and this is
 * what keeps them honest.
 *
 * COUNTING RULES (identical to the rows' notes). A `dest` splits on `,` and
 * `&` into pieces; England, Scotland and the United Kingdom fold into ONE
 * country; a DOMESTIC destination (Latin's 2025–26 New Mexico) is not a trip
 * abroad and is excluded from rows 2, 3, 5 and 6. Any piece in neither KNOWN nor
 * DOMESTIC fails — that is the guard that would have caught New Mexico being
 * counted as a country.
 *
 * CONTINENTS. `travel-continents` counts the distinct continents over the same
 * trips abroad, on the seven-continent model, with Central America and the
 * Caribbean under North America. Every KNOWN country must be in CONTINENT, so a
 * new destination is placed before it can be counted.
 *
 * Asserts:
 *   - exactly six `international-travel` rows, keys in plan order, contiguous
 *     and followed by nothing but TAIL_KEYS, the rows appended after them, and
 *     the faith, Learning Support and Admissions rows their own gates place (an
 *     insert elsewhere shifts every overlay `[N]` path after it), all
 *     `compareOnly: true`;
 *   - every row lists the same school keys, including every high school with a
 *     program, and a school with no program is null in all six rows;
 *   - a school that ends at grade 8 (`hasHighSchool: false` in brands.ts) has no
 *     key at all: it is not a Compare column on this topic (COMPARE_K8_TOPICS in
 *     src/lib/manifest.ts), so a cell for it could never show. Its ledger still
 *     has to classify every destination (plan `globalrefresh`, 2027-01-02);
 *   - travel-trips: the label contains TRAVEL_YEAR; value = that year's trip
 *     count and sub = "<u> Upper School · <m> Middle School" (a zero side
 *     omitted), or null with no sub when the ledger has no such year;
 *   - travel-youngest-division: the youngest division over trips abroad (the
 *     grade sub-line is hand-written from the school's wording, not derived);
 *   - travel-homestays: the count of trips abroad with a homestay (no
 *     denominator, user decision 2026-10-26), and the window sub-line;
 *   - travel-credential: non-null iff the program has a `credential`;
 *   - travel-countries: the distinct-country count, and the window sub-line;
 *   - travel-continents: the distinct-continent count, and the window sub-line;
 *   - every non-null cell carries a `quals` tooltip.
 *
 * ROLLOVER. TRAVEL_YEAR and the travel-trips label move together; this check
 * fails until both do. Moving them is the user's call, asked by
 * `/global-exposure --all` once at least half the schools with the area have
 * posted the new year, because it empties the cell of every school that has not.
 *
 * Run: npm run check:travelrows  (chained into `npm run build`).
 * TRAVEL_DIR=<dir> points it at a copy of the ledgers, for negative tests.
 */
import fs from 'node:fs'
import path from 'node:path'

const DIR = process.env.TRAVEL_DIR || 'src/data/internationalTravel'
const TRAVEL_YEAR = '2026–27'
const KEYS = [
  'travel-trips',
  'travel-youngest-division',
  'travel-homestays',
  'travel-credential',
  'travel-countries',
  'travel-continents',
]
// The only non-faith rows allowed after the travel rows, in order (plan
// `cupcompare`). check:cup asserts their own placement. Faith & Spiritual Life
// rows (plan `faithcompare`) and Learning Support rows (plan `lscompare`) are
// appended after them and are skipped here; check:faithrows and check:lsrows
// own their placement.
const TAIL_KEYS = ['cup-finish', 'cup-titles', 'cup-best']
const DOMESTIC = new Set(['New Mexico'])
const UK = new Set(['England', 'Scotland', 'United Kingdom'])
// Every destination piece on today's ledgers. A new one must be classified
// here (or in DOMESTIC) before it can be counted.
const KNOWN = new Set([
  'Argentina', 'Austria', 'Belgium', 'Belize', 'Brazil', 'Canada', 'China',
  'Colombia', 'Costa Rica', 'Cuba', 'Denmark', 'Dominican Republic', 'Ecuador',
  'England', 'France', 'Germany', 'Greece', 'Iceland', 'Ireland', 'Italy',
  'Japan', 'Kenya', 'Mexico', 'Morocco', 'New Zealand', 'Oman', 'Panama',
  'Peru', 'Poland', 'Portugal', 'Rwanda', 'Scotland', 'South Africa',
  'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Thailand',
  'the Netherlands', 'United Arab Emirates', 'United Kingdom',
])
// Seven-continent model; Central America and the Caribbean sit under North
// America. The UK fold happens before this lookup.
const CONTINENT = {
  Argentina: 'South America', Austria: 'Europe', Belgium: 'Europe', Belize: 'North America',
  Brazil: 'South America', Canada: 'North America', China: 'Asia', Colombia: 'South America',
  'Costa Rica': 'North America', Cuba: 'North America', Denmark: 'Europe',
  'Dominican Republic': 'North America', Ecuador: 'South America', France: 'Europe',
  Germany: 'Europe', Greece: 'Europe', Iceland: 'Europe', Ireland: 'Europe', Italy: 'Europe',
  Japan: 'Asia', Kenya: 'Africa', Mexico: 'North America', Morocco: 'Africa',
  'New Zealand': 'Oceania', Oman: 'Asia', Panama: 'North America', Peru: 'South America',
  Poland: 'Europe', Portugal: 'Europe', Rwanda: 'Africa', 'South Africa': 'Africa',
  'South Korea': 'Asia', Spain: 'Europe', Sweden: 'Europe', Switzerland: 'Europe',
  Thailand: 'Asia', 'the Netherlands': 'Europe', 'United Arab Emirates': 'Asia',
  'United Kingdom': 'Europe',
}
const DIV_ORDER = ['LS', 'MS', 'US']
const DIV_NAME = { LS: 'Lower School', MS: 'Middle School', US: 'Upper School' }

const { VALUE_METRICS } = await import(path.resolve('src/data/metricValues.ts'))
const { BRANDS } = await import(path.resolve('src/data/brands.ts'))
const endsAtGrade8 = (slug) => BRANDS[slug]?.hasHighSchool === false

const findings = []
const programs = {}
for (const file of fs.readdirSync(DIR).sort()) {
  if (!/^[a-z-]+\.ts$/.test(file)) continue
  const mod = await import(path.resolve(DIR, file))
  programs[file.replace(/\.ts$/, '')] = Object.values(mod)[0]
}
const slugs = Object.keys(programs)
if (slugs.length === 0) {
  console.error(`check:travelrows — no programs found in ${DIR}; the import is broken`)
  process.exit(1)
}

for (const c of KNOWN) {
  if (!UK.has(c) && !CONTINENT[c]) findings.push(`KNOWN country "${c}" has no CONTINENT entry`)
}

const pieces = (dest) => dest.split(/,\s*|\s*&\s*/).map((p) => p.trim()).filter(Boolean)
const isDomestic = (trip) => pieces(trip.dest).every((p) => DOMESTIC.has(p))

for (const s of slugs) {
  for (const y of programs[s].trips?.years ?? []) {
    for (const t of y.trips) {
      for (const p of pieces(t.dest)) {
        if (!KNOWN.has(p) && !DOMESTIC.has(p)) {
          findings.push(`${s} ${y.year}: classify "${p}" as a country (KNOWN) or domestic (DOMESTIC)`)
        }
      }
    }
  }
}

/** The derived cells for one program. */
function derive(p) {
  const years = p.trips?.years ?? []
  const abroad = years.flatMap((y) => y.trips).filter((t) => !isDomestic(t))

  // "2022–23" → start 2022; "2026–27" → end "27".
  const starts = years.map((y) => Number(y.year.slice(0, 4)))
  const first = Math.min(...starts)
  const newest = years.find((y) => Number(y.year.slice(0, 4)) === Math.max(...starts))
  const n = years.length
  const window = n ? `${n} school year${n === 1 ? '' : 's'}, ${first}–${newest.year.slice(-2)}` : null

  const cur = years.find((y) => y.year === TRAVEL_YEAR)
  let trips = null
  let tripsSub
  if (cur) {
    trips = String(cur.trips.length)
    tripsSub = [...DIV_ORDER].reverse()
      .map((d) => [d, cur.trips.filter((t) => t.div === d).length])
      .filter(([, c]) => c > 0)
      .map(([d, c]) => `${c} ${DIV_NAME[d]}`)
      .join(' · ')
  }

  const youngest = DIV_ORDER.find((d) => abroad.some((t) => t.div === d))
  const homestays = abroad.filter((t) => t.homestay).length
  const countries = new Set(
    abroad.flatMap((t) => pieces(t.dest)).filter((x) => !DOMESTIC.has(x)).map((x) => (UK.has(x) ? 'United Kingdom' : x)),
  )
  const continents = new Set([...countries].map((c) => CONTINENT[c]).filter(Boolean))
  return {
    'travel-trips': { value: trips, sub: tripsSub },
    'travel-youngest-division': { value: youngest ? DIV_NAME[youngest] : null },
    'travel-homestays': { value: abroad.length ? String(homestays) : null, sub: window },
    'travel-credential': { present: Boolean(p.credential) },
    'travel-countries': { value: countries.size ? String(countries.size) : null, sub: window },
    'travel-continents': { value: continents.size ? String(continents.size) : null, sub: window },
  }
}

// Placement: six contiguous rows, in plan order, followed only by TAIL_KEYS
// (and the faith, Learning Support and Admissions rows, which check:faithrows,
// check:lsrows and check:admrows place).
const idx = VALUE_METRICS.map((r, i) => (r.topic === 'international-travel' ? i : -1)).filter((i) => i >= 0)
if (idx.length !== KEYS.length) {
  findings.push(`expected ${KEYS.length} international-travel rows, found ${idx.length}`)
} else {
  if (idx.some((v, i) => v !== idx[0] + i)) findings.push(`travel rows are not contiguous (indices ${idx.join(', ')})`)
  const tail = VALUE_METRICS.slice(idx[idx.length - 1] + 1)
    .filter((r) => r.topic !== 'faith-spiritual-life' && r.topic !== 'learning-support' && r.topic !== 'admissions')
    .map((r) => r.key)
  if (tail.join(', ') !== TAIL_KEYS.join(', ')) {
    findings.push(`only ${TAIL_KEYS.join(', ')} may follow the travel rows in VALUE_METRICS (found: ${tail.join(', ') || 'nothing'}) — an insert elsewhere shifts overlay paths`)
  }
  const got = idx.map((i) => VALUE_METRICS[i].key).join(', ')
  if (got !== KEYS.join(', ')) findings.push(`travel row keys/order: ${got} ≠ ${KEYS.join(', ')}`)
}

const derived = Object.fromEntries(slugs.map((s) => [s, derive(programs[s])]))
const schoolKeys = idx.length ? Object.keys(VALUE_METRICS[idx[0]].values).sort().join(',') : ''

for (const rowIdx of idx) {
  const row = VALUE_METRICS[rowIdx]
  const tag = `[${rowIdx}] ${row.key}`
  if (row.compareOnly !== true) findings.push(`${tag}: missing compareOnly: true`)
  if (Object.keys(row.values).sort().join(',') !== schoolKeys) findings.push(`${tag}: school keys differ from ${VALUE_METRICS[idx[0]].key}`)
  if (row.key === 'travel-trips' && !row.label.includes(TRAVEL_YEAR)) {
    findings.push(`${tag}: label "${row.label}" must contain TRAVEL_YEAR ${TRAVEL_YEAR}`)
  }

  for (const s of slugs) {
    if (!endsAtGrade8(s) && !(s in row.values)) findings.push(`${tag} ${s}: school has a program but no key in values`)
  }
  for (const [s, v] of Object.entries(row.values)) {
    if (endsAtGrade8(s)) {
      findings.push(`${tag} ${s}: the school ends at grade 8, so Compare never shows this cell — remove its key`)
      continue
    }
    const d = derived[s]?.[row.key]
    const sub = row.subs?.[s]
    if (v != null && !row.quals?.[s]) findings.push(`${tag} ${s}: non-null cell "${v}" has no quals tooltip`)
    if (!d) {
      if (v != null) findings.push(`${tag} ${s}: has a value "${v}" but no Global Exposure program`)
      if (sub != null) findings.push(`${tag} ${s}: has a sub "${sub}" but no Global Exposure program`)
      continue
    }
    if (row.key === 'travel-credential') {
      if (d.present !== (v != null)) {
        findings.push(`${tag} ${s}: value "${v}" but the program ${d.present ? 'has' : 'has no'} credential`)
      }
      continue
    }
    if (v !== d.value) findings.push(`${tag} ${s}: value "${v}" ≠ derived "${d.value}"`)
    if ('sub' in d && (sub ?? null) !== (d.sub ?? null)) {
      findings.push(`${tag} ${s}: sub "${sub}" ≠ derived "${d.sub}"`)
    }
  }
}

if (findings.length) {
  console.error(`check:travelrows — ${findings.length} finding(s):`)
  for (const f of findings) console.error(`  ✗ ${f}`)
  process.exit(1)
}
console.log(
  `check:travelrows — ${idx.length} rows × ${slugs.filter((s) => !endsAtGrade8(s)).length} schools match the trip ledgers (${TRAVEL_YEAR})`,
)
