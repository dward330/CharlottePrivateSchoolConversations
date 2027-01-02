#!/usr/bin/env node
/**
 * coverage_floor.mjs — what does the thinnest school we already ship look like?
 *
 * The /add-school skill judges a candidate school against the roster rather than against
 * an invented percentage: the bar is "at least as good as our thinnest shipped school".
 * That floor moves whenever a Compare row is added or a school is backfilled, so it is
 * computed here rather than transcribed into the skill, where it would quietly go stale.
 *
 *   npm run coverage:floor            # the table plus the derived bar
 *   npm run coverage:floor -- --json  # machine-readable
 *
 * Reports, per school: Compare rows carrying a value, rows explicitly null ("we looked,
 * it is not published"), and rows missing entirely (an oversight — check:metrics tells
 * these apart and so does this). Research-area coverage comes from the same manifest the
 * app renders from, so a school with no source-material for a topic shows as absent here
 * exactly as it is absent from the page.
 *
 * Read-only. Parses rather than imports metricValues.ts: it is a .ts module, and the
 * shape needed here is a literal, so a parse avoids requiring a TS loader for a stat.
 */
import { readFileSync } from 'node:fs'
import { BRANDS } from '../src/data/brands.ts'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const asJson = process.argv.includes('--json')

/** Slugs are bare when identifier-safe (`cannon`) and quoted when hyphenated
 *  (`'charlotte-latin'`). A regex that assumes quotes silently reports Cannon at 0%. */
const KEY = (slug) => `(?:'${slug}'|"${slug}"|(?<![\\w-])${slug})`

function readManifest() {
  const m = JSON.parse(readFileSync(join(ROOT, 'src/data/schools.json'), 'utf8'))
  const schools = m.schools.map((s) => ({ slug: s.slug, name: s.name }))
  const topics = m.topics.map((t) => t.slug).filter((t) => !FLOOR_EXCLUDED_AREAS.has(t))
  // Documents key on `school_slug`/`topic_slug`; `school`/`topic` are display names.
  const docs = new Map()
  for (const d of m.documents) {
    const k = `${d.school_slug}::${d.topic_slug}`
    docs.set(k, (docs.get(k) ?? 0) + 1)
  }
  return { schools, topics, docs }
}

/**
 * Compare-row topics left out of the floor. The user decided 2026-10-26 (plan
 * `globalcompare`) that the Global Exposure rows (six now) do not count toward the
 * /add-school bar: the area is built by its own /global-exposure skill, and
 * counting it would make Hickory Grove 27/41 the floor and gate every candidate
 * on Global Exposure research.
 *
 * Faith & Spiritual Life joined 2026-11-30 (plan `faithcompare`): only a
 * faith-based school can hold its eleven rows, so a non-religious candidate
 * must not be marked down for lacking them — the same reason the area is in
 * FLOOR_EXCLUDED_AREAS.
 *
 * Learning Support & Student Services joined 2026-12-07 (plan `lscompare`):
 * only 7 of 14 schools hold the area, so its sixteen rows are not counted.
 * The AREA still counts toward the area floor (it is not in
 * FLOOR_EXCLUDED_AREAS).
 *
 * Admissions joined 2026-12-08 (plan `admissionscompare`): one of 14 schools
 * holds no Admissions area (five until Carmel Christian's guide, plan
 * `cmadmissions`, four until Cannon's, plan `cannonadmissions`, three until
 * Gaston Day's, plan `gastondayadmissions`, two until Charlotte Catholic's, plan
 * `cchsadmissions`); its nineteen cells come from a short live-page record.
 * Davidson Day, the floor school, has Not stated deadlines. The AREA still
 * counts toward the area floor.
 */
const FLOOR_EXCLUDED_TOPICS = new Set(['international-travel', 'faith-spiritual-life', 'learning-support', 'admissions'])

/**
 * Individual Compare rows left out of the floor. The user decided 2026-11-01
 * (plan `cupcompare`) that the Wells Fargo Cup rows do not count: only
 * members of these NC associations can score them, so an out-of-state candidate
 * would get 0 of them (`cup-best` joined 2026-11-07). Sports is a counted topic, so this works by key.
 */
const FLOOR_EXCLUDED_KEYS = new Set(['cup-finish', 'cup-titles', 'cup-best'])

/**
 * Research areas left out of the AREA count and its total. Read Reviews
 * (2026-11-25, plan `readreviews`) is links out to review sites that every
 * school gets for free, so counting it would loosen the /add-school area gate
 * by one. FLOOR_EXCLUDED_TOPICS above filters Compare rows only; this filters
 * areas.
 *
 * Faith & Spiritual Life (2026-11-26, plan `faithlife`) is left out for the
 * opposite reason: only a faith-based school can hold it, so a non-religious
 * candidate must not be marked down for lacking it.
 *
 * School at a Glance (2026-12-14, plan `addschoolglanceccd`) is deliberately
 * NOT here: it is counted in the area floor (user, 2026-12-14, "Count it now").
 * Every school can publish its basic facts, and every new school gets the
 * section through /add-school.
 *
 * Transportation & Carpool (2026-12-23, plan `transportccd`) is left out: a
 * school may publish nothing on getting to school, and the area is added later
 * by its own skill, so a candidate is never marked down for lacking it.
 */
const FLOOR_EXCLUDED_AREAS = new Set(['read-reviews', 'faith-spiritual-life', 'transportation'])
const isFloorExcluded = (r) => FLOOR_EXCLUDED_TOPICS.has(r.topic) || FLOOR_EXCLUDED_KEYS.has(r.key)

/** Pull each VALUE_METRICS row's `values:{…}` block by brace-matching. Every row
 *  writes `topic: '…'` immediately before `key: '…'`. */
function readMetricRows() {
  const src = readFileSync(join(ROOT, 'src/data/metricValues.ts'), 'utf8')
  const rows = []
  for (const m of src.matchAll(/topic:\s*'([^']+)',\s*key:\s*'([^']+)'/g)) {
    const after = src.slice(m.index)
    const vm = /values:\s*\{/.exec(after)
    if (!vm) continue
    const start = m.index + vm.index + vm[0].length - 1
    let depth = 0
    for (let i = start; i < src.length; i++) {
      if (src[i] === '{') depth++
      else if (src[i] === '}') {
        if (--depth === 0) { rows.push({ topic: m[1], key: m[2], body: src.slice(start, i + 1) }); break }
      }
    }
  }
  return rows
}

const { schools, topics, docs } = readManifest()
const allRows = readMetricRows()
const floorExcluded = allRows.filter(isFloorExcluded)
const rows = allRows.filter((r) => !isFloorExcluded(r))
if (!rows.length) { console.error('coverage_floor: parsed 0 Compare rows — metricValues.ts shape changed?'); process.exit(1) }

const report = schools.map(({ slug, name }) => {
  let value = 0, nulled = 0, missing = 0
  for (const { body } of rows) {
    const m = new RegExp(`${KEY(slug)}\\s*:\\s*(null|'(?:[^'\\\\]|\\\\.)*')`).exec(body)
    if (!m) missing++
    else if (m[1] === 'null') nulled++
    else value++
  }
  const areas = topics.filter((t) => (docs.get(`${slug}::${t}`) ?? 0) > 0).length
  // Floor, not round: 23/36 is 63.89%, and the agreed bar is stated as 63%. Rounding up
  // would advertise a floor fractionally above the school it is calibrated to.
  return { slug, name, value, nulled, missing, rows: rows.length, areas, topics: topics.length,
           comparable: BRANDS[slug]?.hasHighSchool !== false,
           fill: Math.floor((value / rows.length) * 100) }
})

// THE FLOOR IS DERIVED FROM COMPARABLE SCHOOLS ONLY.
//
// A PreK-8 school is excluded from the Compare page (see `comparableSchools`
// in src/lib/manifest.ts) on every topic but COMPARE_K8_TOPICS, so it can
// never fill most floor-counted rows and scored 0/30 here before plan
// `k8compare`. (Its Faith & Spiritual Life cells, plan `faithcompare`, are in
// FLOOR_EXCLUDED_TOPICS; its Summer, After School and Financial Aid cells, plan
// `k8compare`, are real cells but it stays out of this reduction.) Letting it into this
// reduction makes it "the thinnest shipped school" and derives a 0/30 bar —
// which is not a low bar, it is NO bar, and /add-school reads this number to
// decide whether a candidate is worth researching. Verified 2026-09-16 against a
// PreK-8 school carried on a branch: with it in the reduction the floor printed
// 0/30, and with it excluded the floor is Davidson Day at 17/30 as documented
// (rows have since grown to 36; the same exclusion now yields 23/36).
//
// Its research-area count is still meaningful and is still reported, because
// area coverage is exactly what the gate falls back to for a Compare-excluded
// school — that is the documented consequence of the exclusion.
const comparable = report.filter((r) => r.comparable)
const floor = comparable.reduce((a, b) => (b.value < a.value ? b : a))
const excluded = report.filter((r) => !r.comparable)

if (asJson) {
  console.log(JSON.stringify({ rows: rows.length, topics: topics.length, areaSlugs: topics, schools: report, floor }, null, 2))
} else {
  const w = Math.max(...report.map((r) => r.name.length))
  console.log(`\n${rows.length} Compare rows · ${topics.length} research areas · ${schools.length} schools\n`)
  console.log('school'.padEnd(w), ' value  null  miss   fill   areas')
  for (const r of [...report].sort((a, b) => b.value - a.value)) {
    console.log(r.name.padEnd(w),
      String(r.value).padStart(6), String(r.nulled).padStart(5), String(r.missing).padStart(5),
      `${String(r.fill).padStart(5)}%`, `${String(r.areas).padStart(6)}/${r.topics}`)
  }
  console.log(`\nThinnest shipped school: ${floor.name} — ${floor.value}/${floor.rows} rows (${floor.fill}%), ${floor.areas}/${floor.topics} areas.`)
  console.log(`\nThe /add-school bar (inclusive): a candidate needs >= ${floor.value}/${floor.rows} Compare rows`)
  console.log(`and >= ${floor.areas}/${floor.topics} research areas to match our thinnest shipped school.`)
  console.log(`\nCount in ROWS, not percentages — each row moves the figure ~${(100 / rows.length).toFixed(1)} points.`)
  if (floorExcluded.length) {
    console.log(`\nNot counted (FLOOR_EXCLUDED_TOPICS, FLOOR_EXCLUDED_KEYS): ${floorExcluded.length} rows — ${floorExcluded.map((r) => r.key).join(', ')}.`)
  }
  if (excluded.length) {
    console.log(`\nExcluded from the floor: ${excluded.map((r) => `${r.name} (${r.areas}/${r.topics} areas)`).join(', ')}`)
    console.log(`— no grades 9-12. Their Compare cells (Faith & Spiritual Life, Summer Programs, After School,`)
    console.log(`Financial Aid & Tuition, Admissions; COMPARE_K8_TOPICS) exist but never count toward the floor. For these`)
    console.log(`schools the gate is research-area coverage alone, and their row count is not a floor.`)
  }
  const missingComparable = comparable.filter((r) => r.missing)
  if (missingComparable.length) {
    console.log(`\nNote: ${missingComparable.map((r) => `${r.name} (${r.missing})`).join(', ')} have missing`)
    console.log(`Compare keys — an oversight rather than a deliberate null. See npm run check:metrics.`)
  }
  console.log()
}
