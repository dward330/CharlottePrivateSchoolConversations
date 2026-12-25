#!/usr/bin/env node
/**
 * check:transportation — each school's Transportation & Carpool data must agree
 * with itself, and with the research folder behind it.
 *
 * WHY THIS EXISTS. The area (plan `transportccd`, 2026-12-23) prints the same
 * facts more than once: a stat tile restates a card, and the four Compare values
 * wait in the data file UNRENDERED, so nobody would see one go stale. A bus
 * timetable is also 41 hand-typed times. And Ask the School is composed from the
 * NOT STATED cells, so a lost question disappears without a trace.
 *
 * Asserts, for every src/data/transportation/<slug>.ts:
 *   1. TILES — a stat tile's value appears char-for-char on one of the school's
 *      cards (a count of routes instead equals the number of timed route rows);
 *   2. COMPARE — every fare amount, late-bus time and deadline date in `compare`
 *      appears char-for-char on a card, each fare's school year too, and
 *      `busService.routes` equals the number of timed route rows. A school that
 *      publishes places but no times (`areas`, plan `transportcannon`) has no rows
 *      to count, so its routes card must print the count: "14 bus routes";
 *   3. TIMES — a route's stop times parse (`7:20 am`) and rise in order, and
 *      every time agrees with its group's direction (`am` / `pm`). A stop with
 *      no published time is skipped, and the times around it must still rise;
 *   4. FARES — a cost cell with a `$` value names its school year (`2026–27`);
 *   5. QUESTIONS — every NOT STATED cell or row, and every route with an untimed
 *      stop, has a question; a route with no gap has none; and no question
 *      appears twice in askQuestions(). A school with a gap has an `ask` card;
 *   6. NO ALL-GAP CARD — a grid card holds at least one published fact, and no
 *      card is empty: a routes card has a timed row or a row naming a place, no
 *      place row is empty, and no place is listed twice in one row;
 *   7. FOLDERS — the data files and the source-material/transportation/<slug>/
 *      folders name the same schools (folders starting with `_` hold raw files
 *      or Compare-only records, and render nothing), and each data file is
 *      registered in PROGRAMS;
 *   8. STOPS — a card with timed routes lists each place once in `routes.stops`,
 *      every route stop points to one by id and spells it as listed (or as one of
 *      its `alsoWritten`), nothing listed goes unused, a route has two or more
 *      stops and passes none twice (a loop is a design change), and a morning
 *      route ends at a campus while an afternoon route starts at one, as the
 *      card's legend says (plan `routelines`);
 *   9. COLUMNS — a group's `columns` holds the stops it serves, once each, in an
 *      order every route follows; `null` only when no such order exists.
 *
 * Run: npm run check:transportation  (chained into `npm run build`).
 * TRANSPORT_DIR=<dir> points it at a copy of the data files and
 * TRANSPORT_SOURCE_DIR=<dir> at another research folder, for negative tests.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { askQuestions } from '../src/data/transportationAsk.ts'
import { MAX_COLUMNS, gridMinWidth, orderFor } from '../src/data/transportationRoutes.ts'

const DIR = process.env.TRANSPORT_DIR || 'src/data/transportation'
const SOURCE_DIR = process.env.TRANSPORT_SOURCE_DIR || 'source-material/transportation'
const REGISTRY = 'src/data/transportation.ts'
const SCHOOL_YEAR = /\b20\d\d–\d\d\b/

const errors = []

/** '7:20 am' → minutes after midnight, or null when it is not a clock time. */
function minutes(time) {
  const m = /^(\d{1,2}):(\d{2}) (am|pm)$/.exec(time)
  if (!m) return null
  const [h, min] = [Number(m[1]), Number(m[2])]
  if (h < 1 || h > 12 || min > 59) return null
  return ((h % 12) + (m[3] === 'pm' ? 12 : 0)) * 60 + min
}

/** Every string a card prints: not its sources, and not the dev-only notes. */
function printed(card) {
  const out = []
  const walk = (v, key) => {
    if (key === 'sources' || key === 'verify') return
    if (typeof v === 'string') out.push(v)
    else if (Array.isArray(v)) v.forEach((x) => walk(x))
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k)
  }
  walk(card)
  return out
}

/**
 * Does `needle` appear whole in one of the strings? A digit, or a separator
 * leading into one, on either side means it is part of a longer figure: `$1,67`
 * must not pass on `$1,670`, nor `5:15 pm` on `15:15 pm`.
 */
function appears(needle, strings) {
  const esc = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`(?<![\\d$]|\\d[.,:])${esc}(?![A-Za-z\\d]|[.,:]\\d)`)
  return strings.some((s) => re.test(s))
}

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.ts')).sort()
const slugs = files.map((f) => f.replace(/\.ts$/, ''))
if (!slugs.length) {
  console.error(`check:transportation: no data files in ${DIR} — nothing to check, which is itself wrong.`)
  process.exit(2)
}

/* ---------------------------------------------------------- 7. folders -- */

const folders = fs
  .readdirSync(SOURCE_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('_'))
  .map((d) => d.name)
for (const s of folders)
  if (!slugs.includes(s))
    errors.push(`${s}: has a research folder in ${SOURCE_DIR}/ but no data file, so its section would render as prose. A Compare-only record belongs in _compare/`)
for (const s of slugs)
  if (!folders.includes(s))
    errors.push(`${s}: has a data file but no research folder in ${SOURCE_DIR}/, so its section never renders`)
const registry = fs.readFileSync(REGISTRY, 'utf8')
for (const s of slugs)
  if (!registry.includes(`'./transportation/${s}.ts'`))
    errors.push(`${s}: its data file is not imported in ${REGISTRY}`)

/* ------------------------------------------------------- per-school data -- */

const CARD_KEYS = ['routes', 'cost', 'late', 'signup', 'carpool', 'ask']
let routeCount = 0
let stopCount = 0
let placeCount = 0
let questionCount = 0
const layouts = []

for (const slug of slugs) {
  const mod = await import(pathToFileURL(path.resolve(DIR, `${slug}.ts`)).href)
  const p = Object.values(mod).find((v) => v && typeof v === 'object' && v.stats && v.compare)
  if (!p) {
    errors.push(`${slug}: exports no TransportationProgram`)
    continue
  }
  const bad = (msg) => errors.push(`${slug}: ${msg}`)
  const rows = (p.routes?.groups ?? []).flatMap((g) => g.rows)
  const areaRows = (p.routes?.areas ?? []).flatMap((g) => g.rows)
  const cards = CARD_KEYS.filter((k) => p[k])
  // Ask the School restates figures inside questions, so it backs nothing.
  const text = cards.filter((k) => k !== 'ask').flatMap((k) => printed(p[k]))

  /** Is `n` this school's route count? Timed rows are counted; with none, the
   *  routes card must print it. Returns what is wrong, or null. */
  const routeCountProblem = (n) => {
    if (rows.length) return n === rows.length ? null : `the routes card holds ${rows.length} route rows`
    const says = new RegExp(`(?<![\\d.,])${n} (?:bus )?routes\\b`)
    return p.routes && printed(p.routes).some((s) => says.test(s))
      ? null
      : `the routes card has no timed rows and does not print "${n} bus routes"`
  }

  /* 1. tiles */
  for (const s of p.stats) {
    if (/^\d+$/.test(s.value) && /\broutes?\b/i.test(s.label)) {
      const wrong = routeCountProblem(Number(s.value))
      if (wrong) bad(`stat tile "${s.value}" (${s.label}): ${wrong}`)
    } else if (!appears(s.value, text)) {
      bad(`stat tile "${s.value}" (${s.label}) is not printed char-for-char on any card`)
    }
  }

  /* 2. compare */
  const { busService, roundTripFare: fare, lateBus, deadline } = p.compare
  if (busService.status === 'yes') {
    const wrong = routeCountProblem(busService.routes)
    if (wrong) bad(`compare.busService.routes is ${busService.routes}, but ${wrong}`)
  }
  if (fare.status === 'year') {
    for (const [name, f] of [['low', fare.low], ['high', fare.high]])
      if (f && !appears(f.amount, text)) bad(`compare.roundTripFare.${name} "${f.amount}" is not printed on any card`)
    if (!appears(fare.schoolYear, text)) bad(`compare.roundTripFare.schoolYear "${fare.schoolYear}" is not printed on any card`)
  }
  if (lateBus.status === 'time' && !appears(lateBus.time, text))
    bad(`compare.lateBus.time "${lateBus.time}" is not printed on any card`)
  if (deadline.status === 'date' && !appears(deadline.date, text))
    bad(`compare.deadline.date "${deadline.date}" is not printed on any card`)

  /* 3. times */
  for (const g of p.routes?.groups ?? []) {
    for (const r of g.rows) {
      let last = -1
      for (const s of r.stops) {
        if (s.status === 'notStated') continue
        const at = minutes(s.time)
        if (at === null) {
          bad(`${r.name}, ${s.stop}: "${s.time}" is not a clock time like "7:20 am"`)
          continue
        }
        if (!s.time.endsWith(g.direction)) bad(`${r.name}, ${s.stop}: "${s.time}" sits in the ${g.direction} group "${g.name}"`)
        if (at <= last) bad(`${r.name}, ${s.stop}: "${s.time}" is not later than the stop before it`)
        last = at
        stopCount++
      }
    }
  }
  routeCount += rows.length

  /* 8. stops */
  const groups = p.routes?.groups ?? []
  const places = p.routes?.stops ?? []
  if (groups.length && !places.length) bad('the routes card has timed routes but no `stops` list')
  if (!groups.length && places.length) bad('the routes card lists `stops` but has no timed route to use them')
  const byId = new Map(places.map((s) => [s.id, s]))
  if (byId.size !== places.length) bad('two places in routes.stops share an id')
  const spellings = places.flatMap((s) => [s.name, ...(s.alsoWritten ?? [])])
  for (const n of new Set(spellings.filter((x, i) => spellings.indexOf(x) !== i)))
    bad(`routes.stops lists the name "${n}" twice, so the picker would too`)
  for (const s of places)
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.id)) bad(`stop id "${s.id}" is not lowercase words joined by hyphens`)
  const usedIds = new Set()
  const usedAlso = new Set()
  for (const g of groups) {
    for (const r of g.rows) {
      if (r.stops.length < 2) bad(`${r.name} has ${r.stops.length} stop(s): a route needs at least two`)
      const seen = new Set()
      for (const s of r.stops) {
        usedIds.add(s.id)
        if (seen.has(s.id)) bad(`${r.name} stops at "${s.id}" twice: a loop route is a design change`)
        seen.add(s.id)
        const place = byId.get(s.id)
        if (!place) bad(`${r.name}: stop id "${s.id}" is not in routes.stops`)
        else if (place.alsoWritten?.includes(s.stop)) usedAlso.add(s.stop)
        else if (s.stop !== place.name) bad(`${r.name}: "${s.stop}" is not how routes.stops spells "${s.id}" ("${place.name}")`)
      }
      const end = g.direction === 'am' ? r.stops[r.stops.length - 1] : r.stops[0]
      if (end && byId.has(end.id) && !byId.get(end.id).campus)
        bad(`${r.name} ${g.direction === 'am' ? 'ends' : 'starts'} at "${end.stop}", which is not a campus, but the legend says "${g.direction === 'am' ? 'morning route, to campus' : 'afternoon route, from campus'}"`)
    }
  }
  if (groups.length)
    for (const s of places) {
      if (!usedIds.has(s.id)) bad(`routes.stops lists "${s.name}", which no route stops at`)
      for (const a of s.alsoWritten ?? []) if (!usedAlso.has(a)) bad(`routes.stops says "${s.name}" is also written "${a}", but no route writes it so`)
    }

  /* 9. columns */
  for (const g of groups) {
    const served = new Set(g.rows.flatMap((r) => r.stops.map((s) => s.id)))
    if (!g.columns) {
      const order = orderFor(g.rows)
      if (order) bad(`"${g.name}" says no column order works (columns: null), but this one does: ${order.join(', ')}`)
      continue
    }
    const cols = new Set(g.columns)
    if (cols.size !== g.columns.length) bad(`"${g.name}": a stop appears twice in columns`)
    for (const id of served) if (!cols.has(id)) bad(`"${g.name}": columns leaves out "${id}", which a route serves`)
    for (const id of cols) if (!served.has(id)) bad(`"${g.name}": columns holds "${id}", which no route in the group serves`)
    for (const r of g.rows) {
      const at = r.stops.map((s) => g.columns.indexOf(s.id)).filter((i) => i >= 0)
      if (at.some((x, i) => i > 0 && x < at[i - 1]))
        bad(`"${g.name}": ${r.name} doubles back in columns, so its line would run right to left`)
    }
  }
  if (groups.length) {
    const min = gridMinWidth(groups)
    const why = groups.some((g) => !g.columns) ? 'no single column order' : `more than ${MAX_COLUMNS} columns`
    layouts.push(`${slug}: ${min ? `stop grid from ${min}px` : `route lines only (${why})`}`)
  }

  /* 4. fares */
  for (const c of p.cost?.cells ?? [])
    if (c.value?.includes('$') && !SCHOOL_YEAR.test(c.text)) bad(`cost cell "${c.title}" (${c.value}) names no school year`)

  /* 5. questions */
  const gaps = [...areaRows, ...[p.cost, p.carpool].flatMap((c) => c?.cells ?? [])].filter((c) => c.status === 'notStated')
  for (const c of gaps) if (!c.question?.trim()) bad(`NOT STATED "${c.title ?? c.name}" has no question for Ask the School`)
  const untimed = rows.filter((r) => r.stops.some((s) => s.status === 'notStated'))
  for (const r of untimed) if (!r.question?.trim()) bad(`${r.name} has a stop with no time but no question for Ask the School`)
  for (const r of rows) if (r.question !== undefined && !untimed.includes(r)) bad(`${r.name} has a question but no NOT STATED stop to ask about`)
  if ((gaps.length || untimed.length) && !p.ask) bad('has a NOT STATED cell or row but no Ask the School card to carry its question')
  const qs = askQuestions(p)
  for (const q of new Set(qs.filter((x, i) => qs.indexOf(x) !== i))) bad(`Ask the School shows a question twice: "${q}"`)
  questionCount += qs.length

  /* 6. no empty or all-gap card */
  for (const k of ['cost', 'carpool'])
    if (p[k] && !p[k].cells.some((c) => c.status !== 'notStated')) bad(`the ${k} card holds no published fact: omit the card`)
  for (const k of ['late', 'signup']) if (p[k] && !p[k].entries.length) bad(`the ${k} card has no entries: omit the card`)
  if (p.routes && !rows.length && !areaRows.some((r) => r.places?.length))
    bad('the routes card has no timed route and names no place: omit the card')
  for (const r of areaRows) {
    if (r.status !== 'notStated' && !r.places?.length) bad(`routes row "${r.name}" lists no place`)
    for (const x of new Set((r.places ?? []).filter((x, i, a) => a.indexOf(x) !== i))) bad(`routes row "${r.name}" lists "${x}" twice`)
    placeCount += r.places?.length ?? 0
  }
  if (p.ask && !qs.length) bad('the ask card has no questions: omit the card')
}

if (errors.length) {
  console.error(`check:transportation: ${errors.length} problem(s)\n`)
  for (const e of errors) console.error(`  ✗ ${e}`)
  console.error('\nThe school page is the source: fix the data against the research record in source-material/transportation/.')
  process.exit(1)
}
console.log(
  `✓ check:transportation: ${slugs.length} school(s), ${routeCount} routes, ${stopCount} timed stops, ${placeCount} places without times, ${questionCount} questions; tiles, Compare values and gaps all agree with the cards`,
)
for (const l of layouts) console.log(`  ${l}`)
