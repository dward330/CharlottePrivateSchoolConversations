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
 *      cards (a count of routes instead equals the number of route rows);
 *   2. COMPARE — every fare amount, late-bus time and deadline date in `compare`
 *      appears char-for-char on a card, each fare's school year too, and
 *      `busService.routes` equals the number of route rows. A school that
 *      publishes place names alone (`places`, plan `servicemap`) has no rows
 *      to count, so its routes card must print the count: "14 bus routes";
 *   3. TIMES — a route's stop times parse (`7:20 am`) and rise in order, and
 *      every time agrees with its group's direction (`am` / `pm`). A stop with
 *      no published time is skipped, and the times around it must still rise;
 *   4. FARES — a cost cell with a `$` value names its school year (`2026–27`);
 *   5. QUESTIONS — every NOT STATED cell or row, and every route with an untimed
 *      stop, has a question; a route with no gap has none; and no question
 *      appears twice in askQuestions(). A school with a gap has an `ask` card;
 *   6. NO ALL-GAP CARD — a grid card holds at least one published fact, and no
 *      card is empty: a routes card has a route row, a pickup point, a stop on a board or a place;
 *   7. FOLDERS — the data files and the source-material/transportation/<slug>/
 *      folders name the same schools (folders starting with `_` hold raw files
 *      or Compare-only records, and render nothing), and each data file is
 *      registered in PROGRAMS;
 *   8. STOPS — a card with route rows lists each place once in `routes.stops`,
 *      every route stop points to one by id and spells it as listed (or as one of
 *      its `alsoWritten`), nothing listed goes unused, a route has two or more
 *      stops and passes none twice (a loop is a design change), and a morning
 *      route ends at a campus while an afternoon route starts at one, as the
 *      card's legend says (plan `routelines`);
 *   9. COLUMNS — a group's `columns` holds the stops it serves, once each, in an
 *      order every route follows; `null` only when no such order exists;
 *  10. DAY CHART — a card with `pickups` (pickup points with times and no order, plan
 *      `daychart`) has no `groups` and no `places`. Every time parses and sits in its
 *      half of the day. Rows run earliest pickup first, ties in alphabetical order,
 *      and no area and stop pair repeats. Two drop-offs on a row run in order, with
 *      room for both labels. No row is silent about a half of the day the school
 *      publishes: it has a time, or an `afternoon` status with a note. An `askSchool`
 *      area is named in an Ask the School question about the afternoon, and any time its
 *      note gives is in that question too. Both zones give a minute the same width, and each has room
 *      for its name;
 *  11. SERVICE-AREA MAP — a card with `places` (plan `servicemap`) has no `groups`. Each
 *      place appears once, in alphabetical order ignoring "The", and is on at least one of
 *      the school's lists. Every point has a source URL and a date, and its latitude and
 *      longitude are in the school's research record beside that name; a place with no
 *      point says why. The map can be drawn at every width a card can give it: at least
 *      three places, every marker back at its own latitude and longitude to half a pixel
 *      when worked back from its drawn position, no name over another name, a marker, the
 *      campus or the north arrow, none outside the frame, and two ring labels showing. The
 *      text alternative names the farthest place and its direction, and the direction that
 *      holds the most places;
 *  12. DEPARTURE BOARD — a card with `departures` (when buses leave a stop and leave
 *      school, plan `transportlatin`) has no other shape. Every time parses and sits in
 *      its half of the day. The columns of buses leaving school run in clock order within
 *      dismissal, then activity; each has a stop that uses it, and a stop names them in
 *      that order. No stop repeats, is without a bus, or has nowhere under its name. Two
 *      morning times on a stop rise, and both give their grades. Grades and picker riders
 *      come together, and every rider in the picker has a bus. Stops run earliest bus
 *      first, then by name; a shared group runs by route number and its stops have the
 *      same buses. A starred column has its note. Neither half holds more than six
 *      times. The route count is the number of distinct routes on the board, and the card
 *      prints it. The arrivals are NOT STATED, with a question.
 *
 * Run: npm run check:transportation  (chained into `npm run build`).
 * TRANSPORT_DIR=<dir> points it at a copy of the data files and
 * TRANSPORT_SOURCE_DIR=<dir> at another research folder, for negative tests.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { askQuestions } from '../src/data/transportationAsk.ts'
import { MIN_LABEL_GAP, areaCount, dayScale, minutesOf } from '../src/data/transportationPickups.ts'
import { MAX_COLUMNS, gridMinWidth, orderFor, scrollsInPlace } from '../src/data/transportationRoutes.ts'
import { MAX_HALF, boardColumns, boardMinWidth, routeNumbers } from '../src/data/transportationDepartures.ts'
import { MAX_MAP, MIN_MAP, MIN_PLACES, distanceAndBearing, mapLayout, placeOrder, placedRows } from '../src/data/transportationMap.ts'

const DIR = process.env.TRANSPORT_DIR || 'src/data/transportation'
const SOURCE_DIR = process.env.TRANSPORT_SOURCE_DIR || 'source-material/transportation'
const REGISTRY = 'src/data/transportation.ts'
/** The narrowest Day chart zone, in percent: under this its name breaks mid-word on a phone. */
const MIN_ZONE = 20
const SCHOOL_YEAR = /\b20\d\d–\d\d\b/

const errors = []

const COMPASS = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest']
const compass = (bearing) => COMPASS[Math.round(bearing / 45) % 8]

/** The point `miles` from `from` on `bearing`: the reverse of distanceAndBearing(), written
 *  apart from it so one wrong formula cannot prove itself. */
function destination(from, miles, bearing) {
  const [d, b, lat, lon] = [miles / 3958.7613, ...[bearing, from.lat, from.lon].map((x) => (x * Math.PI) / 180)]
  const toLat = Math.asin(Math.sin(lat) * Math.cos(d) + Math.cos(lat) * Math.sin(d) * Math.cos(b))
  const toLon = lon + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(lat), Math.cos(d) - Math.sin(lat) * Math.sin(toLat))
  return { lat: (toLat * 180) / Math.PI, lon: (toLon * 180) / Math.PI }
}

/** Every `| name | lat | lon |` row in a school's research record, as `name|lat|lon`. */
function recordedPoints(slug) {
  const dir = path.join(SOURCE_DIR, slug)
  if (!fs.existsSync(dir)) return new Set()
  const text = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n')
  return new Set([...text.matchAll(/^\| *([^|]+?) *\| *(-?\d+\.\d+) *\| *(-?\d+\.\d+) *\|/gm)].map((m) => `${m[1]}|${Number(m[2])}|${Number(m[3])}`))
}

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
let pickupTimeCount = 0
let departureCount = 0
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
  const map = p.routes?.places
  const board = p.routes?.departures
  const boardRows = (board?.groups ?? []).flatMap((g) => g.rows)
  const cards = CARD_KEYS.filter((k) => p[k])
  // Ask the School restates figures inside questions, so it backs nothing.
  const text = cards.filter((k) => k !== 'ask').flatMap((k) => printed(p[k]))

  /** Is `n` this school's route count? Route rows are counted, and so are the distinct
   *  routes on a departure board; with no route rows, the routes card must also print it.
   *  Returns what is wrong, or null. */
  const routeCountProblem = (n) => {
    if (board && routeNumbers(board).length !== n) return `the departure board holds ${routeNumbers(board).length} distinct routes`
    if (rows.length) return n === rows.length ? null : `the routes card holds ${rows.length} route rows`
    const says = new RegExp(`(?<![\\d.,])${n} (?:bus )?routes\\b`)
    return p.routes && printed(p.routes).some((s) => says.test(s))
      ? null
      : `the routes card has no route rows and does not print "${n} bus routes"`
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
  if (groups.length && !places.length) bad('the routes card has route rows but no `stops` list')
  if (!groups.length && places.length) bad('the routes card lists `stops` but has no route row to use them')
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
    const scrolls = !min && scrollsInPlace('across', groups.reduce((n, g) => n + g.rows.length, 0))
    layouts.push(`${slug}: ${min ? `stop grid from ${min}px` : `route lines only (${why})`}${scrolls ? ', scrolling in place in a wide card' : ''}`)
  }

  /* 10. day chart */
  const chart = p.routes?.pickups
  const points = chart?.rows ?? []
  if (chart) {
    if (groups.length || map) bad('the routes card has `pickups` together with `groups` or `places`: the school\'s pages pick one shape')
    const hasAm = points.some((r) => r.pickup)
    const hasPm = points.some((r) => r.dropoffs?.length)
    const seen = new Set()
    let before = null
    for (const r of points) {
      const who = `Day chart, ${r.area} (${r.stop})`
      const key = `${r.area}|${r.stop}`
      if (seen.has(key)) bad(`${who} appears twice`)
      seen.add(key)
      const timed = [...(r.pickup ? [[r.pickup, 'am']] : []), ...(r.dropoffs ?? []).map((d) => [d, 'pm'])]
      pickupTimeCount += timed.length
      if (!timed.length) bad(`${who} has no time at all: an area with no time is a design change`)
      for (const [time, half] of timed) {
        if (minutes(time) === null) bad(`${who}: "${time}" is not a clock time like "7:20 am"`)
        else if (!time.endsWith(half)) bad(`${who}: "${time}" is ${half === 'am' ? 'a morning pickup' : 'an afternoon drop-off'}, so it must be ${half}`)
      }
      if (hasAm && timed.length && !r.pickup) bad(`${who} has no morning pickup, but the school publishes them for other areas: a silent morning is a design change`)
      if (hasPm && r.dropoffs?.length && r.afternoon) bad(`${who} has both a drop-off time and afternoon: '${r.afternoon}'`)
      if (hasPm && !r.dropoffs?.length && !r.afternoon) bad(`${who} says nothing about the afternoon: give a drop-off time, or an \`afternoon\` status with a note`)
      if (!hasPm && r.afternoon) bad(`${who} has afternoon: '${r.afternoon}', but the school publishes no drop-off time, so there is no afternoon zone to print it in`)
      if (r.afternoon && !r.note?.trim()) bad(`${who} has afternoon: '${r.afternoon}' with no note to explain it`)
      if (r.afternoon === 'askSchool') {
        const asked = (p.ask?.questions ?? []).filter((q) => q.includes(r.area) && /afternoon/i.test(q))
        if (!asked.length)
          bad(`${who} says ASK THE SCHOOL, but no question in ask.questions names ${r.area} and asks about the afternoon`)
        for (const t of (r.note ?? '').match(/\d{1,2}:\d\d [ap]m/g) ?? [])
          if (!asked.some((q) => q.includes(t))) bad(`${who}: the note gives ${t}, a time the school's own pages disagree about, but the Ask the School question about ${r.area} does not quote it`)
      }
      const order = [minutesOf((hasAm ? r.pickup : r.dropoffs?.[0]) ?? '', hasAm ? 'am' : 'pm'), r.area, r.stop]
      if (before && order[0] !== null && before[0] !== null) {
        const byName = before[1].localeCompare(r.area, 'en') || before[2].localeCompare(r.stop, 'en')
        if (order[0] < before[0]) bad(`${who} is out of order: rows run earliest ${hasAm ? 'pickup' : 'drop-off'} first`)
        else if (order[0] === before[0] && byName > 0) bad(`${who} is out of order: two rows with the same time run in alphabetical order`)
      }
      before = order
    }
    const scale = dayScale(points)
    for (const r of points) {
      const at = (r.dropoffs ?? []).map((d) => minutesOf(d, 'pm'))
      at.forEach((m, i) => {
        if (i === 0 || m === null || at[i - 1] === null) return
        const gap = m - at[i - 1]
        if (gap <= 0) bad(`Day chart, ${r.area} (${r.stop}): "${r.dropoffs[i]}" is not later than the drop-off before it`)
        else if (gap < 10 || gap * scale.perMinute < MIN_LABEL_GAP - 0.01)
          bad(`Day chart, ${r.area} (${r.stop}): "${r.dropoffs[i - 1]}" and "${r.dropoffs[i]}" are too close for both labels to fit: a design change`)
      })
    }
    for (const z of scale.zones) {
      if (Math.abs(z.width / (z.to - z.from) - scale.perMinute) > 0.001) bad(`Day chart: a minute in the ${z.half} zone is not as wide as in the other zone`)
      if (z.width < MIN_ZONE) bad(`Day chart: the ${z.half} zone is ${z.width.toFixed(0)}% of the line, too narrow for its name (at least ${MIN_ZONE}%): a design change`)
    }
    if (chart.schoolTimes?.status !== 'notStated' || !chart.schoolTimes.question?.trim())
      bad('Day chart: schoolTimes must be notStated, with a question for Ask the School')
    if (!p.ask) bad('has a Day chart but no Ask the School card to carry its question about times at school')
    layouts.push(`${slug}: Day chart, ${areaCount(points)} areas`)
  }

  /* 11. service-area map */
  if (map) {
    if (groups.length) bad('the routes card has `places` together with `groups`: the school\'s pages pick one shape')
    placeCount += map.rows.length
    const recorded = recordedPoints(slug)
    const names = map.rows.map((r) => r.name)
    for (const n of new Set(names.filter((x, i) => names.indexOf(x) !== i))) bad(`service-area map: "${n}" is listed twice`)
    map.rows.forEach((r, i) => {
      if (i && placeOrder(map.rows[i - 1], r) > 0) bad(`service-area map: "${r.name}" is out of alphabetical order (a leading "The" does not count)`)
      if (!r.onRoutes && !r.hasStop) bad(`service-area map: "${r.name}" is on neither of the school's lists`)
      if (!r.at && !r.unplaced) bad(`service-area map: "${r.name}" has no position and does not say why (\`unplaced\`)`)
    })
    for (const { name, at } of [map.campus, ...placedRows(map)]) {
      if (!/^https:\/\//.test(at.source?.url ?? '')) bad(`service-area map: the position of "${name}" has no source URL`)
      if (!/^20\d\d-\d\d-\d\d$/.test(at.lookedUp ?? '')) bad(`service-area map: the position of "${name}" has no date looked up`)
      if (!recorded.has(`${name}|${at.lat}|${at.lon}`)) bad(`service-area map: ${at.lat}, ${at.lon} is not in the research record beside "${name}"`)
    }
    if (!map.gap?.question?.trim() || map.gap.status !== 'notStated') bad('service-area map: the gap must be notStated, with a question for Ask the School')
    if (!p.ask) bad('has a service-area map but no Ask the School card to carry its question')
    const points = placedRows(map).map((r) => ({ ...r, ...distanceAndBearing(map.campus.at, r.at) }))
    if (points.length < MIN_PLACES) {
      bad(`service-area map: only ${points.length} place(s) on the map, and it needs ${MIN_PLACES}: a design change`)
    } else {
      const far = points.reduce((a, b) => (b.miles > a.miles ? b : a))
      const says = (word) => new RegExp(`(?<![\\p{L}])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'u').test(map.alt ?? '')
      if (!says(far.name)) bad(`service-area map: \`alt\` does not name the farthest place, ${far.name}`)
      if (!says(compass(far.bearing))) bad(`service-area map: \`alt\` does not say ${far.name} is ${compass(far.bearing)}`)
      const tally = COMPASS.map((c) => points.filter((x) => compass(x.bearing) === c).length)
      if (!COMPASS.some((c, i) => tally[i] === Math.max(...tally) && says(c)))
        bad(`service-area map: \`alt\` does not name the direction with the most places, ${COMPASS[tally.indexOf(Math.max(...tally))]}`)
      const wrong = new Map()
      const at = (what, width) => wrong.set(what, [...(wrong.get(what) ?? []), width])
      for (let width = MIN_MAP; width <= MAX_MAP; width++) {
        const m = mapLayout(map, width)
        if (!m) {
          at('no scale shows every name clearly, so the card would draw the list alone: a design change', width)
          continue
        }
        for (const mark of m.marks) {
          const [dx, dy] = [mark.x - m.campus.x, mark.y - m.campus.y]
          const back = destination(map.campus.at, Math.hypot(dx, dy) / m.scale, (Math.atan2(dx, -dy) * 180) / Math.PI)
          const off = distanceAndBearing(back, points.find((x) => x.name === mark.name).at).miles * m.scale
          if (off > 0.5) at(`the marker for "${mark.name}" is not at its own latitude and longitude`, width)
        }
        const reach = { route: 5.5, stop: 6, both: 9 }
        const solid = [
          ['the campus', { x0: m.campus.x - 7, y0: m.campus.y - 7, x1: m.campus.x + 7, y1: m.campus.y + 7 }],
          ['the north arrow', { x0: m.north.x, y0: m.north.y, x1: m.north.x + 24, y1: m.north.y + 40 }],
          ...m.marks.map((k) => [`the marker for "${k.name}"`, { x0: k.x - reach[k.kind], y0: k.y - reach[k.kind], x1: k.x + reach[k.kind], y1: k.y + reach[k.kind] }]),
        ]
        const texts = [[map.campus.name, m.campus.label.box], ...m.marks.map((k) => [k.name, k.label.box])]
        const all = [...solid, ...texts.map(([n, b]) => [`the name "${n}"`, b])]
        all.forEach(([n, b], i) => {
          if (b.x0 < 0 || b.y0 < 0 || b.x1 > m.width || b.y1 > m.height) at(`${n} leaves the frame`, width)
          for (const [o, c] of all.slice(0, i)) if (b.x0 < c.x1 && c.x0 < b.x1 && b.y0 < c.y1 && c.y0 < b.y1) at(`${n} overlaps ${o}`, width)
        })
        if (m.rings.filter((r) => r.label).length < 2) at('fewer than two ring labels show', width)
      }
      for (const [what, widths] of wrong) bad(`service-area map: ${what} (at ${widths.length} of ${MAX_MAP - MIN_MAP + 1} widths, first ${widths[0]}px)`)
    }
    layouts.push(`${slug}: service-area map, ${points.length} of ${map.rows.length} places on it`)
  }

  /* 12. departure board */
  if (board) {
    if (groups.length || chart || map) bad('the routes card has `departures` together with another shape: the school\'s pages pick one')
    const columns = board.leavesSchool
    const { mornings, dismissals, activities } = boardColumns(board)
    const riderIds = (board.riders ?? []).map((r) => r.id)
    const used = new Set(boardRows.flatMap((r) => r.afternoons))
    const timed = (who, time, half) => {
      if (minutes(time) === null) bad(`${who}: "${time}" is not a clock time like "7:20 am"`)
      else if (!time.endsWith(half)) bad(`${who}: "${time}" is a ${half === 'am' ? 'morning bus' : 'bus leaving school'}, so it must be ${half}`)
    }
    /** Grades and riders come together, and each rider is one the picker offers. */
    const graded = (who, x) => {
      if (Boolean(x.grades) !== Boolean(x.riders?.length)) bad(`${who} has ${x.grades ? 'grades but no riders' : 'riders but no grades'}: the picker would not match what it prints`)
      for (const id of x.riders ?? []) if (!riderIds.includes(id)) bad(`${who}: rider "${id}" is not in the picker`)
    }
    if (new Set(columns.map((c) => c.id)).size !== columns.length) bad('departure board: two columns in leavesSchool share an id')
    if (new Set(riderIds).size !== riderIds.length) bad('departure board: two riders share an id')
    columns.forEach((c, i) => {
      const who = `departure board, the ${c.time} column`
      timed(who, c.time, 'pm')
      graded(who, c)
      if (!used.has(c.id)) bad(`${who} is used by no stop`)
      const before = columns[i - 1]
      if (before?.kind === 'activity' && c.kind === 'dismissal') bad(`${who} is a dismissal bus after an activity bus: dismissal columns come first`)
      if (before?.kind === c.kind && minutes(before.time) >= minutes(c.time)) bad(`${who} is not later than the ${before.time} column before it`)
      if (c.starred && !board.starNote?.trim()) bad(`${who} is starred, but there is no starNote`)
    })
    if (board.starNote && !columns.some((c) => c.starred)) bad('departure board: there is a starNote, but no column is starred')
    if (board.starNote && !board.starNote.startsWith('* ')) bad('departure board: starNote does not start with "* ", so nothing ties it to its column')
    for (const id of riderIds)
      if (![...columns, ...boardRows.flatMap((r) => r.mornings)].some((x) => x.riders?.includes(id))) bad(`departure board: the picker offers "${id}", but no time is for that rider`)
    const seen = new Set()
    for (const g of board.groups) {
      let before = null
      for (const r of g.rows) {
        const who = `departure board, Route ${r.route} ${r.stop}`
        const key = `${r.route}|${r.stop}|${r.address ?? ''}`
        if (seen.has(key)) bad(`${who} appears twice`)
        seen.add(key)
        departureCount += r.mornings.length + r.afternoons.length
        if (!r.address && !r.detail) bad(`${who} has neither an address nor a detail`)
        if (!r.mornings.length && !r.afternoons.length) bad(`${who} has no bus at all`)
        r.mornings.forEach((m, i) => {
          timed(who, m.time, 'am')
          graded(`${who}, ${m.time}`, m)
          if (i && minutes(r.mornings[i - 1].time) >= minutes(m.time)) bad(`${who}: "${m.time}" is not later than the morning bus before it`)
        })
        if (r.mornings.length > 1 && r.mornings.some((m) => !m.grades)) bad(`${who} has ${r.mornings.length} morning times but does not give the grades for each`)
        const at = r.afternoons.map((id) => columns.findIndex((c) => c.id === id))
        r.afternoons.forEach((id, i) => {
          if (at[i] < 0) bad(`${who}: "${id}" is not a column in leavesSchool`)
          else if (i && at[i] === at[i - 1]) bad(`${who} names the column "${id}" twice`)
          else if (i && at[i - 1] >= 0 && at[i] < at[i - 1]) bad(`${who}: "${id}" is out of column order`)
        })
        const first = r.mornings.length ? minutes(r.mornings[0].time) : minutes(columns[at[0]]?.time ?? '')
        if (before) {
          if (g.shared) {
            if (Number(before.r.route) >= Number(r.route)) bad(`${who} is out of order: a shared group runs by route number`)
            const buses = (x) => JSON.stringify([x.mornings, x.afternoons])
            if (buses(before.r) !== buses(r)) bad(`${who} does not have the same buses as the rest of "${g.name}", which draws one line for them all`)
          } else if (first !== null && before.first !== null) {
            if (first < before.first) bad(`${who} is out of order: stops run earliest bus first`)
            else if (first === before.first && before.r.stop.localeCompare(r.stop, 'en') > 0) bad(`${who} is out of order: two stops with the same first bus run in alphabetical order`)
          }
        }
        before = { r, first }
      }
      if (g.shared && g.rows.length < 2) bad(`departure board: "${g.name}" is shared but has ${g.rows.length} stop(s)`)
      if (!g.rows.length) bad(`departure board: "${g.name}" has no stops`)
    }
    for (const [half, n] of [['morning', mornings.length], ['afternoon', dismissals.length + activities.length]])
      if (n > MAX_HALF) bad(`departure board: ${n} ${half} columns, and a phone can show ${MAX_HALF}: a design change`)
    if (board.arrivals?.status !== 'notStated' || !board.arrivals.question?.trim()) bad('departure board: arrivals must be notStated, with a question for Ask the School')
    if (!p.ask) bad('has a departure board but no Ask the School card to carry its question about arrival times')
    layouts.push(`${slug}: departure board from ${boardMinWidth(board)}px, ${boardRows.length} stops`)
  }

  /* 4. fares */
  for (const c of p.cost?.cells ?? [])
    if (c.value?.includes('$') && !SCHOOL_YEAR.test(c.text)) bad(`cost cell "${c.title}" (${c.value}) names no school year`)

  /* 5. questions */
  const gaps = [p.cost, p.carpool].flatMap((c) => c?.cells ?? []).filter((c) => c.status === 'notStated')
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
  if (p.routes && !rows.length && !points.length && !map?.rows.length && !boardRows.length)
    bad('the routes card has no route row, no pickup point, no stop on a board and names no place: omit the card')
  if (p.ask && !qs.length) bad('the ask card has no questions: omit the card')
}

if (errors.length) {
  console.error(`check:transportation: ${errors.length} problem(s)\n`)
  for (const e of errors) console.error(`  ✗ ${e}`)
  console.error('\nThe school page is the source: fix the data against the research record in source-material/transportation/.')
  process.exit(1)
}
console.log(
  `✓ check:transportation: ${slugs.length} school(s), ${routeCount} routes, ${stopCount} timed stops, ${pickupTimeCount} pickup and drop-off times, ${departureCount} departures on a board, ${placeCount} places on or beside a map, ${questionCount} questions; tiles, Compare values and gaps all agree with the cards`,
)
for (const l of layouts) console.log(`  ${l}`)
