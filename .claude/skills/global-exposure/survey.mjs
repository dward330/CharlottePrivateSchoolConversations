#!/usr/bin/env node
/**
 * survey.mjs — a read-only report on every school's Global Exposure data, for
 * /global-exposure Step 1, its go / no-go bar and both --all modes.
 *
 *   node .claude/skills/global-exposure/survey.mjs
 *   node .claude/skills/global-exposure/survey.mjs --school <slug>
 *   node .claude/skills/global-exposure/survey.mjs --bar
 *   node .claude/skills/global-exposure/survey.mjs --urls [--school <slug>]
 *
 * Per school it prints the MODE (BUILD: no data file; REFRESH: has one, with the cards it
 * does not have), each ledger year with its trips by division and host-family stays, any year
 * missing in between, whether the newest ledger year is behind the Compare year (TRAVEL_YEAR in
 * scripts/check_travel_compare_rows.mjs), which sign-up dates have passed, the counts on each
 * card, the six Compare cells, and the research records.
 *
 * `--bar` prints every shipped section's counts, thinnest first: what a new school is
 * compared with. `--urls` prints every cited address once with the cards that cite it, and
 * marks archive copies and third-party pages.
 *
 * src/data/internationalTravel.ts cannot load under plain Node (import.meta.glob at module
 * scope), so the per-school files are imported directly and the card registry is read from
 * its source, as check:travelrows and gen_data_schema.mjs do. It writes nothing and always
 * exits 0: it is a report, never a gate.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const at = (...p) => join(ROOT, ...p)
const read = (rel) => readFileSync(at(rel), 'utf8')
const imp = (rel) => import(pathToFileURL(at(rel)).href)

const args = process.argv.slice(2)
const only = args.includes('--school') ? args[args.indexOf('--school') + 1] : null

const { VALUE_METRICS } = await imp('src/data/metricValues.ts')
const { BRANDS } = await imp('src/data/brands.ts')
const schools = JSON.parse(read('src/data/schools.json')).schools
const DIR = 'src/data/internationalTravel'

// The registry, in render order, from `INTERNATIONAL_TRAVEL_CARDS`.
const registry = read('src/data/internationalTravel.ts').split('export const INTERNATIONAL_TRAVEL_CARDS')[1].split('] as const')[0]
const CARDS = [...registry.matchAll(/\{ key: '(\w+)', title: (?:'([^']*)'|"([^"]*)") \}/g)].map((m) => ({ key: m[1], title: m[2] ?? m[3] }))
const TRAVEL_YEAR = read('scripts/check_travel_compare_rows.mjs').match(/TRAVEL_YEAR = '([^']+)'/)[1]
const ROWS = VALUE_METRICS.filter((m) => m.topic === 'international-travel')

const programs = {}
for (const f of readdirSync(at(DIR)).filter((f) => /^[a-z-]+\.ts$/.test(f)).sort()) {
  programs[f.replace(/\.ts$/, '')] = Object.values(await imp(`${DIR}/${f}`))[0]
}

const startOf = (y) => Number(y.slice(0, 4))
const today = new Date()
/** The last date in a sign-up row's `when`, or null when it has none we can read. */
const whenDate = (when) => {
  const m = [...when.matchAll(/([A-Z][a-z]+) (?:\d+–)?(\d+), (20\d\d)/g)].pop()
  return m ? new Date(`${m[1]} ${m[2]}, ${m[3]} 23:59`) : null
}
const count = (p) => {
  const years = p.trips?.years ?? []
  return {
    cards: CARDS.filter((c) => p[c.key]).length,
    trips: years.reduce((n, y) => n + y.trips.length, 0),
    years: years.length,
    homestays: years.flatMap((y) => y.trips).filter((t) => t.homestay).length,
    partners: p.exchanges?.partners.length ?? 0,
    community: p.community?.cells.length ?? 0,
    milestones: p.milestones?.events.length ?? 0,
    ask: p.verdict?.ask.length ?? 0,
  }
}
/** Every cited address -> the cards that cite it. */
const urlsOf = (p) => {
  const out = new Map()
  for (const c of CARDS) {
    JSON.stringify(p[c.key] ?? null, (k, v) => {
      if (typeof v === 'string' && /^https?:/.test(v)) out.set(v, (out.get(v) ?? new Set()).add(c.key))
      return v
    })
  }
  return out
}

const list = schools.filter((s) => !only || s.slug === only)
if (only && !list.length) {
  console.log(`No school with the slug "${only}" in src/data/schools.json.`)
  process.exit(0)
}

if (args.includes('--urls')) {
  for (const s of list.filter((s) => programs[s.slug])) {
    const home = new URL(BRANDS[s.slug]?.homepageUrl ?? 'https://x.invalid').hostname.replace(/^www\./, '')
    for (const [u, cards] of urlsOf(programs[s.slug])) {
      const host = new URL(u).hostname
      const kind = host === 'web.archive.org' ? 'ARCHIVE' : u.includes(home) || host === 'resources.finalsite.net' ? 'school' : 'THIRD PARTY'
      console.log(`${s.slug}\t${kind}\t${[...cards].join(',')}\t${u}`)
    }
  }
  process.exit(0)
}

if (args.includes('--bar')) {
  console.log('Shipped Global Exposure sections, fewest cards first, then fewest trips.\n')
  const rows = Object.entries(programs).map(([slug, p]) => ({ slug, ...count(p) }))
  rows.sort((a, b) => a.cards - b.cards || a.trips - b.trips)
  for (const r of rows) {
    console.log(`  ${r.slug.padEnd(22)} ${r.cards}/${CARDS.length} cards · ${r.trips} trips over ${r.years} school years · ${r.homestays} host-family stays · ${r.partners} partners · ${r.community} community cells · ${r.milestones} milestones`)
  }
  const min = (k) => Math.min(...rows.map((r) => r[k]))
  console.log(`\n  thinnest shipped: ${rows[0].slug}. Fewest anywhere: ${min('cards')} cards, ${min('trips')} trips, ${min('years')} school years.`)
  process.exit(0)
}

console.log(`Compare year (TRAVEL_YEAR): ${TRAVEL_YEAR}`)
for (const s of list) {
  const p = programs[s.slug]
  const k8 = BRANDS[s.slug]?.hasHighSchool === false
  console.log(`\n=== ${s.name} (${s.slug})${k8 ? ' — ends at grade 8' : ''}`)
  if (!p) {
    console.log(`  MODE: BUILD — no file in ${DIR}/`)
  } else {
    const missing = CARDS.filter((c) => !p[c.key]).map((c) => c.key)
    console.log(`  MODE: REFRESH${missing.length ? ` — cards it does not have: ${missing.join(', ')}` : ' — has every card'}`)
    const years = p.trips?.years ?? []
    for (const y of years) {
      const by = ['LS', 'MS', 'US'].map((d) => [d, y.trips.filter((t) => t.div === d).length]).filter(([, n]) => n).map(([d, n]) => `${n} ${d}`).join(', ')
      const hs = y.trips.filter((t) => t.homestay).length
      console.log(`  ${y.year}: ${y.trips.length} trips (${by})${hs ? ` · ${hs} host-family stays` : ''} · ${y.trips.map((t) => t.dest).join('; ')}`)
    }
    const newest = years.map((y) => y.year).sort((a, b) => startOf(b) - startOf(a))[0]
    const have = new Set(years.map((y) => startOf(y.year)))
    const gaps = []
    for (let y = Math.min(...have); y < Math.max(...have); y++) if (!have.has(y)) gaps.push(`${y}–${String(y + 1).slice(-2)}`)
    if (gaps.length) console.log(`  GAP: no trips on record for ${gaps.join(', ')}`)
    if (newest && startOf(newest) < startOf(TRAVEL_YEAR)) console.log(`  BEHIND: newest ledger year is ${newest}, the Compare year is ${TRAVEL_YEAR}`)
    const events = p.signup?.groups.flatMap((g) => g.events) ?? []
    if (events.length) {
      const past = events.filter((e) => { const d = whenDate(e.when); return d && d < today }).length
      console.log(`  sign-up dates: ${events.length}, ${past} already past${past === events.length ? ' — the whole card is a closed cycle' : ''}`)
    }
    const c = count(p)
    console.log(`  tiles: ${p.stats.map((t) => `${t.value} ${t.label}`).join(' | ')}`)
    console.log(`  partners ${c.partners} · community cells ${c.community} · milestones ${c.milestones} · questions ${c.ask}`)
    const u = [...urlsOf(p).keys()]
    console.log(`  cited addresses: ${u.length}, ${u.filter((x) => x.includes('web.archive.org')).length} of them archive copies`)
  }
  for (const r of ROWS) {
    const sub = r.subs?.[s.slug]
    console.log(`  Compare ${r.key}: ${s.slug in r.values ? r.values[s.slug] ?? '(null)' : '(no key)'}${sub ? ` — ${sub}` : ''}`)
  }
  const dir = at('source-material', 'international-travel', s.slug)
  for (const f of existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).sort() : []) {
    const dates = [...readFileSync(join(dir, f), 'utf8').matchAll(/20\d\d-\d\d-\d\d/g)].map((m) => m[0]).sort()
    console.log(`  record: ${f}${dates.length ? ` · newest date in it ${dates.pop()}` : ''}`)
  }
}
console.log('')
