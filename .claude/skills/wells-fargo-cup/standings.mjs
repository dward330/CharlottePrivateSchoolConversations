#!/usr/bin/env node
/**
 * standings.mjs — compare the Wells Fargo Cup ledger with the NCISAA's own
 * published tables, for /wells-fargo-cup (plan `cuprefresh`, 2027-01-01).
 * Read-only: it writes nothing.
 *
 *   node --experimental-strip-types .claude/skills/wells-fargo-cup/standings.mjs
 *   node --experimental-strip-types .claude/skills/wells-fargo-cup/standings.mjs --rows 2026-27
 *   node --experimental-strip-types .claude/skills/wells-fargo-cup/standings.mjs --from <dir>
 *
 * It reads the URLs from every school's own `cup.sources`, plus current-champions/,
 * and prints:
 *   - LINKS: a cited page that prints a different season from the one in its label.
 *     That is how a moved link shows up: on 2027-01-01 the "2025–26" link on 11
 *     school pages opened the 2026–27 table, still HTTP 200. Also a season two schools
 *     cite at two URLs, and a card with no link for a season it has a row in;
 *   - ROWS: every NCISAA row in CUP_RECORDS against its page (class, place, tie,
 *     splits, total), a placed school missing from a class the app shows, a school we
 *     hold that is missing from another class (its "In 1A" cell), and
 *     CUP_DIVISION_LEADERS and CUP_FIELD_SIZES;
 *   - NEWEST SEASON: what current-champions/ shows, which terms are posted, and where
 *     the schools in the app stand.
 *
 * `--rows <season>` prints ledger-ready lines for 2A, 3A and 4A, and for the 1A schools
 * the ledger already names, for a season roll.
 * `--from <dir>` reads saved HTML instead of fetching. Each file is named after the
 * last part of its URL: past-champions-2024-2025.html, current-champions.html.
 *
 * Exit 0 = the report is complete, findings or not. Exit 2 = a page could not be
 * fetched, or did not read as four class tables of one season. A page it could not
 * read must never look clean.
 *
 * NCISAA only. The NCHSAA publishes a news post with a few names, in a different
 * form each year, so the skill reads that one by hand. Not in the build: an outage
 * on the association's site must not fail ours.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const at = (...p) => join(ROOT, ...p)
const imp = (rel) => import(pathToFileURL(at(rel)).href)

const CURRENT = 'https://www.ncisaa.org/recognition/wells-fargo-cup/current-champions/'
const LABEL = /^NCISAA Wells Fargo Cup standings, (\d{4}–\d{2})$/
const CLASSES = ['1A', '2A', '3A', '4A']
const TERMS = ['fall', 'winter', 'spring']
/** Published rows whose splits do not add up, already recorded in the research files. */
const KNOWN_BAD_SUMS = ['2021–22 1A Victory Christian Center', '2021–22 2A Westminster Catawba Christian']

/** A page this script cannot vouch for: reported, then exit 2. */
const fail = (msg) => {
  console.error(`\n✗ ${msg}\n  The report is NOT complete. Nothing above or below it can be read as clean.`)
  process.exit(2)
}

const args = process.argv.slice(2)
const opt = { rows: null, from: null }
for (let i = 0; i < args.length; i++) {
  const key = args[i].replace(/^--/, '')
  if (!args[i].startsWith('--') || !(key in opt) || !args[i + 1]) fail(`Unknown or incomplete option "${args[i]}". Use --rows <season> or --from <dir>.`)
  opt[key] = args[++i]
}
const rowsSeason = opt.rows?.replace(/^(\d{4})[-–](?:\d{2})?(\d{2})$/, '$1–$2')
if (opt.rows && !/^\d{4}–\d{2}$/.test(rowsSeason)) fail(`--rows wants a season such as 2026-27, not "${opt.rows}".`)

/* ------------------------------------------------------------ reading a page -- */

const dec = (s) => s.replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&rsquo;/g, '’').replace(/\s+/g, ' ').trim()

/** Matches a published name to CUP_SHORT_NAMES, then to CUP_HIGH_SCHOOLS. */
const norm = (s) => s.toLowerCase().replace(/[’'.]/g, '')
  .replace(/\b(the|school|academy|high|hs|catholic|of|and)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim()

/**
 * One page → its season and rows. The line above each table prints the class and the
 * season ("4A Wells Fargo Cup Totals For 2025-2026"); header cells inside the tables
 * are unreliable, so a header row is skipped by its school cell.
 */
function parse(html, url) {
  const chunks = html.split('<table')
  const rows = []
  const seasons = new Set()
  const classes = []
  for (let i = 1; i < chunks.length; i++) {
    const above = dec('<' + chunks[i - 1].split('</table>').at(-1).slice(-4000).replace(/></g, '> <'))
    const head = [...above.matchAll(/(\dA) Wells Fargo Cup Totals (?:for )?(\d{4})-(?:\d{2})?(\d{2})\b/gi)].at(-1)
    if (!head) continue
    const cls = head[1].toUpperCase()
    classes.push(cls)
    seasons.add(`${head[2]}–${head[3]}`)
    const before = rows.length
    for (const tr of chunks[i].split('</table>')[0].split('<tr').slice(1)) {
      const c = tr.split(/<t[dh]\b/).slice(1).map((x) => dec('<td' + x))
      if (!c.some(Boolean) || /^school$/i.test(c[1] ?? '')) continue
      const pl = /^(T?)(\d+)$/i.exec(c[0]) // no match = published with a blank place
      const v = c.slice(2, 6).map((x) => (x === '' ? null : Number(x.replace(/,/g, ''))))
      if (c.length < 6 || !c[1] || (c[0] && !pl) || v.some(Number.isNaN)) fail(`${url}\n  has a ${cls} row this script cannot read: ${JSON.stringify(c)}`)
      rows.push({ cls, place: pl ? +pl[2] : null, tied: !!pl?.[1], name: c[1], fall: v[0], winter: v[1], spring: v[2], total: v[3] })
    }
    if (!rows.slice(before).some((r) => r.place === 1)) fail(`${url}\n  has a ${cls} table with no 1st place.`)
  }
  if (!seasons.size) fail(`${url}\n  prints no season above any table.`)
  if (classes.join() !== CLASSES.join()) fail(`${url}\n  gave ${classes.length ? classes.join(', ') : 'no'} class tables, not 1A, 2A, 3A and 4A.`)
  if (seasons.size > 1) fail(`${url}\n  prints more than one season: ${[...seasons].join(', ')}.`)
  return { url, season: [...seasons][0], rows, html }
}

let fetched = 0
async function load(url) {
  if (opt.from) {
    const file = join(opt.from, `${url.split('/').filter(Boolean).at(-1)}.html`)
    try { return readFileSync(file, 'utf8') } catch { fail(`No saved page at ${file}`) }
  }
  if (fetched++) await new Promise((r) => setTimeout(r, 1000))
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20_000) })
    if (!res.ok) fail(`${url}\n  answered HTTP ${res.status}.`)
    return await res.text()
  } catch (e) { fail(`${url}\n  could not be fetched: ${e.message}`) }
}

/* ------------------------------------------------------------------ the app -- */

const { CUP_SEASONS, CUP_RECORDS, CUP_DIVISION_LEADERS, CUP_FIELD_SIZES, CUP_SHORT_NAMES, CUP_HIGH_SCHOOLS } = await imp('src/data/wellsFargoCup.ts')
const { BRANDS } = await imp('src/data/brands.ts')
const manifest = JSON.parse(readFileSync(at('src/data/schools.json'), 'utf8')).schools
const roster = new Set(manifest.map((s) => s.slug))

const slugByName = new Map()
for (const [slug, name] of Object.entries(CUP_SHORT_NAMES)) {
  const n = norm(name)
  if (slugByName.has(n)) fail(`CUP_SHORT_NAMES: "${slug}" and "${slugByName.get(n)}" read as the same school.`)
  slugByName.set(n, slug)
}
for (const [slug, name] of Object.entries(CUP_HIGH_SCHOOLS)) if (!slugByName.has(norm(name))) slugByName.set(norm(name), slug)
const slugOf = (name) => slugByName.get(norm(name))

/** season → url → the schools citing it there. */
const cited = new Map()
/** A school with a card → the seasons it links. */
const citedBy = new Map()
const noCard = []
for (const s of manifest) {
  let program
  if (readdirSync(at('src/data/sportsPrograms')).includes(`${s.slug}.ts`)) {
    const mod = await imp(`src/data/sportsPrograms/${s.slug}.ts`)
    program = Object.values(mod).find((v) => v && typeof v === 'object' && 'offered' in v)
  }
  if (!program?.cup) { if (BRANDS[s.slug]?.hasHighSchool !== false) noCard.push(s.name); continue }
  citedBy.set(s.slug, new Set(program.cup.sources.map(({ label }) => LABEL.exec(label)?.[1])))
  for (const { label, url } of program.cup.sources) {
    const season = LABEL.exec(label)?.[1]
    if (!season) continue
    if (!cited.has(season)) cited.set(season, new Map())
    const urls = cited.get(season)
    urls.set(url, [...(urls.get(url) ?? []), s.slug])
  }
}

/* ------------------------------------------------------------- read the pages -- */

const pages = new Map()
for (const url of new Set([...[...cited.values()].flatMap((m) => [...m.keys()]), CURRENT])) pages.set(url, parse(await load(url), url))
const pageFor = (season) => [...pages.values()].find((p) => p.season === season)

let findings = 0
const finding = (msg) => { findings++; console.log(`  ✗ ${msg}`) }
const shown = (v) => (v === null || v === undefined ? 'blank' : v)
const placeOf = (r) => (r.place === null ? 'no place' : `${r.tied ? 'T' : ''}${r.place}`)

console.log(`Wells Fargo Cup, NCISAA: ${pages.size} pages read${opt.from ? ` from ${opt.from}` : ''}\n`)
console.log('LINKS')
for (const season of CUP_SEASONS) {
  const urls = cited.get(season)
  if (!urls) { finding(`${season}: no school cites a standings page for it`); continue }
  const right = [...urls].filter(([url]) => pages.get(url).season === season)
  for (const [url, slugs] of urls) {
    const got = pages.get(url).season
    if (got === season) continue
    const [a, b] = season.split('–')
    const menu = [...pages.values()].flatMap((p) => p.html.match(/href="[^"]*wells-fargo-cup[^"]*"/g) ?? [])
      .map((h) => h.slice(6, -1)).find((h) => h.includes(`${a}-${a.slice(0, 2)}${b}`) && !h.includes(url))
    finding(`${season}: the link opens the ${got} table on ${slugs.length} school page${slugs.length === 1 ? '' : 's'} (${slugs.join(', ')})\n      cited: ${url}${menu ? `\n      the association's menu has ${season} at ${menu}` : ''}`)
  }
  if (right.length > 1) finding(`${season}: schools cite ${right.length} different URLs: ${right.map(([u, s]) => `${u} (${s.join(', ')})`).join(' · ')}`)
}
for (const [slug, seasons] of citedBy) {
  const missing = CUP_SEASONS.filter((s) => cited.has(s) && !seasons.has(s) && CUP_RECORDS.some((r) => r.school === slug && r.season === s && r.association === 'NCISAA'))
  if (missing.length) finding(`${slug}: its card has no standings link for ${missing.join(', ')}`)
}
for (const season of cited.keys()) if (!CUP_SEASONS.includes(season)) finding(`${season}: cited by a school, but not in CUP_SEASONS`)
if (!findings) console.log(`  ✓ all ${CUP_SEASONS.length} seasons: every link opens the season its label names`)

/* --------------------------------------------------------------- compare rows -- */

console.log('\nROWS')
const ledger = CUP_RECORDS.filter((r) => r.association === 'NCISAA')
const latest = CUP_SEASONS.at(-1)
const notes = []
let matched = 0
for (const r of ledger) if (!CUP_SEASONS.includes(r.season)) finding(`${r.season} ${r.classification} ${CUP_SHORT_NAMES[r.school] ?? r.school}: a ledger row for a season not in CUP_SEASONS`)
// Both associations: the season list is shared, and check:cup does not look at a leader's season.
for (const l of CUP_DIVISION_LEADERS) if (!CUP_SEASONS.includes(l.season)) finding(`${l.season} ${l.association} ${l.classification} ${l.school}: a leader for a season not in CUP_SEASONS`)
for (const season of CUP_SEASONS) {
  const mine = ledger.filter((r) => r.season === season)
  const page = pageFor(season)
  if (!page) { finding(`${season}: NOT COMPARED, ${mine.length} ledger rows. No page read prints this season`); continue }

  for (const r of page.rows) {
    if (TERMS.reduce((n, t) => n + (r[t] ?? 0), 0) === (r.total ?? 0)) continue
    const id = `${season} ${r.cls} ${r.name}`
    if (KNOWN_BAD_SUMS.some((k) => id.startsWith(k))) notes.push(`${id}: the published splits do not add up (known)`)
    else finding(`${id}: the published splits do not add up to ${shown(r.total)}`)
  }

  // A class the app shows: some school in the app played in it that season.
  const covered = new Set(mine.filter((r) => roster.has(r.school)).map((r) => r.classification))
  const bySlug = new Map()
  for (const r of page.rows) {
    const slug = slugOf(r.name)
    if (!slug) continue
    if (bySlug.has(slug)) finding(`${season}: "${r.name}" and "${bySlug.get(slug).name}" both read as ${slug}`)
    bySlug.set(slug, r)
  }

  for (const row of mine) {
    const p = bySlug.get(row.school)
    const who = `${season} ${row.classification} ${CUP_SHORT_NAMES[row.school] ?? row.school}`
    if (!p) { finding(`${who}: in the ledger, not on the page`); continue }
    const diffs = []
    const cmp = (what, a, b) => { if (a !== b) diffs.push(`${what} ledger ${a}, page ${b}`) }
    cmp('class', row.classification, p.cls)
    cmp('place', placeOf({ place: row.place, tied: !!row.tied }), placeOf(p))
    cmp('total', row.points, p.total ?? 0)
    // A row that does not sum as published keeps its total and drops its splits.
    if (TERMS.some((t) => row[t] !== undefined)) for (const t of TERMS) cmp(t, row[t], p[t] ?? 0)
    if (diffs.length) finding(`${who}: ${diffs.join('; ')}`)
    else matched++
  }
  const have = new Set(mine.map((r) => r.school))
  for (const r of page.rows) {
    const slug = slugOf(r.name)
    // A school we hold needs its row in any class, or its cell reads as a dash, not "In 1A".
    if (r.place === null || have.has(slug) || !(covered.has(r.cls) || slug)) continue
    finding(`${season} ${r.cls} ${r.name}: placed ${placeOf(r)} on the page, not in the ledger`)
  }

  const leaders = CUP_DIVISION_LEADERS.filter((l) => l.association === 'NCISAA' && l.season === season)
  const key = (cls, name) => `${cls} ${slugOf(name) ?? norm(name)}`
  const published = new Map(page.rows.filter((r) => r.place && r.place <= 2 && covered.has(r.cls)).map((r) => [key(r.cls, r.name), r]))
  for (const l of leaders) {
    const k = key(l.classification, l.school)
    const p = published.get(k)
    published.delete(k)
    const same = p && p.place === l.place && p.tied === !!l.tied && (p.total ?? 0) === l.points && TERMS.every((t) => l[t] === undefined || (p[t] ?? 0) === l[t])
    if (!same) finding(`${season} ${l.classification} leader ${l.school}: CUP_DIVISION_LEADERS does not match the page`)
  }
  for (const r of published.values()) finding(`${season} ${r.cls} ${r.name}: placed ${placeOf(r)}, missing from CUP_DIVISION_LEADERS`)

  if (season === latest) {
    for (const cls of covered) {
      const n = page.rows.filter((r) => r.cls === cls).length
      if (CUP_FIELD_SIZES[`NCISAA|${cls}`] !== n) finding(`${season} ${cls}: CUP_FIELD_SIZES says ${CUP_FIELD_SIZES[`NCISAA|${cls}`]}, the page lists ${n}`)
    }
  }
}
console.log(`  ${matched === ledger.length ? '✓' : '✗'} ${matched} of ${ledger.length} NCISAA ledger rows match their page`)
for (const n of notes) console.log(`  · ${n}`)

/* -------------------------------------------------------------- newest season -- */

/** A term is posted when some school in every class has points in it. */
const postedTerms = (page) => TERMS.filter((t) => CLASSES.every((c) => page.rows.some((r) => r.cls === c && r[t] > 0)))
const current = pages.get(CURRENT)
const posted = postedTerms(current)
const all = posted.length === TERMS.length
console.log('\nNEWEST SEASON')
if (CUP_SEASONS.includes(current.season)) console.log(`  ${current.season}: already in the ledger, so no newer season is posted`)
else {
  console.log(`  ${current.season}: ${all ? 'ALL THREE TERMS POSTED. That alone does not make it final: see "When a season is final" in the skill' : `IN PROGRESS. Posted: ${posted.join(', ') || 'nothing yet'}`}`)
  if (Number(current.season.slice(0, 4)) !== Number(latest.slice(0, 4)) + 1) finding(`the ledger ends at ${latest} and the page is at ${current.season}: a season between them needs its own page`)
  for (const cls of CLASSES) {
    const mine = current.rows.filter((r) => r.cls === cls && roster.has(slugOf(r.name)))
    if (mine.length) console.log(`  ${cls}: ${mine.map((r) => `${CUP_SHORT_NAMES[slugOf(r.name)]} ${placeOf(r)} (${shown(r.total)})`).join(' · ')}`)
  }
}

/* --------------------------------------------------------------------- --rows -- */

if (rowsSeason) {
  const page = pageFor(rowsSeason)
  if (!page) fail(`--rows ${rowsSeason}: no page read prints that season.`)
  const q = (s) => `'${s.replace(/'/g, "\\'")}'`
  const terms = postedTerms(page)
  const unnamed = []
  const tail = (r) => {
    const sums = TERMS.reduce((n, t) => n + (r[t] ?? 0), 0) === (r.total ?? 0)
    return sums ? terms.map((t) => `, ${t}: ${r[t] ?? 0}`).join('') : ''
  }
  // 1A only for a school the ledger already names: no school in the app plays there.
  const wanted = page.rows.filter((r) => r.cls !== '1A' || slugOf(r.name))
  const line = (r, lead) => `association: 'NCISAA', classification: '${r.cls}', season: '${page.season}', place: ${r.place}, ${r.tied ? 'tied: true, ' : ''}points: ${r.total ?? 0}${lead ? '' : ', isEstimate: false'}${tail(r)} },`
  console.log(`\nROWS FOR ${page.season}${terms.length < 3 ? '  (UNFINISHED: never add these to the ledger)' : ''}\n\n  // CUP_RECORDS`)
  for (const cls of CLASSES) for (const r of wanted.filter((x) => x.cls === cls)) {
    const slug = slugOf(r.name)
    if (!slug) unnamed.push(r)
    if (r.place !== null) console.log(`  { school: ${q(slug ?? `NEW: ${r.name}`)}, ${line(r)}`)
  }
  console.log('\n  // CUP_DIVISION_LEADERS')
  for (const cls of CLASSES.slice(1)) for (const r of page.rows.filter((x) => x.cls === cls && x.place && x.place <= 2)) {
    const slug = slugOf(r.name)
    console.log(`  { school: ${q(r.name)}, ${roster.has(slug) ? `slug: '${slug}', ` : ''}${line(r, true)}`)
  }
  console.log('\n  // CUP_FIELD_SIZES')
  for (const cls of CLASSES.slice(1)) console.log(`  'NCISAA|${cls}': ${page.rows.filter((r) => r.cls === cls).length},`)
  const blank = wanted.filter((r) => r.place === null)
  console.log(`\n  No place, so no row: ${blank.map((r) => `${r.name} (${r.cls})`).join(', ') || 'none'}`)
  console.log(`  No CUP_SHORT_NAMES entry: ${unnamed.map((r) => `${r.name} (${r.cls}${r.place === null ? ', no place' : ''})`).join(', ') || 'none'}`)
  const inOneA = (rows) => rows.filter((r) => r.cls === '1A').length
  console.log(`  1A: ${inOneA(page.rows)} schools, ${inOneA(wanted)} of them already in the ledger's name list and printed above`)
}

if (noCard.length) console.log(`\nHigh schools in the app with no Cup card: ${noCard.join(', ')}`)
console.log(`\n${findings ? `${findings} finding${findings === 1 ? '' : 's'}` : 'CLEAN: no findings'}`)
