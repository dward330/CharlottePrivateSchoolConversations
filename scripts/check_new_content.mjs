#!/usr/bin/env node
/**
 * check:newcontent — the NEW-flag registry (src/data/newContent.ts, plan
 * `newflags`) must name real things with real dates. Chained into the build.
 *
 * Fails (exit 1) on:
 *   - a malformed or impossible `addedOn` ('2026-02-30'), or one more than two
 *     days in the future;
 *   - a school that is not in src/data/schools.json;
 *   - an `area` or `card` entry whose area the school does not hold (matrix
 *     doc_count > 0);
 *   - a `compare` entry whose area is not a Compare cell (in
 *     COMPARE_DEFERRED_TOPICS, or held by no school with a high school);
 *   - a `card` key that is not one of that area's cards (the §2 prose keys and
 *     §3 structured keys of .claude/docs/DATA-SCHEMA.md; for course-offerings,
 *     linkName() of the school's division titles). NOT CHECKED: whether the
 *     named school renders that card. A key the area has but the school does
 *     not passes and simply shows nothing; `npm run audit:newcontent` fails it
 *     ("registry card … is not on the page") when that school is a target;
 *   - a duplicate entry;
 *   - an isNewAt() boundary self-test, or the dev fixture leaking outside the
 *     dev server.
 *
 * Reports, exit 0:
 *   - expired entries (safe to delete: they never render again);
 *   - SUGGESTIONS: schools, school × area pairs and Compare cells present at HEAD
 *     but absent at the last commit before today − NEW_FLAG_DAYS, with no entry,
 *     each as a paste-able line dated from the first-parent commit that added it.
 *     Missing entries are reported, never failed: forgetting one costs a badge.
 *
 * `--today YYYY-MM-DD` pins "today" (UTC) for testing.
 *
 * Exit codes: 0 = clean, 1 = violations found, 2 = setup error.
 */

import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const DAY_MS = 86_400_000

let NEW_CONTENT, newContentFixture, nc, linkName, courseOfferings, BRANDS
try {
  ;({ NEW_CONTENT, newContentFixture } = await import('../src/data/newContent.ts'))
  nc = await import('../src/lib/newContent.ts')
  ;({ linkName } = await import('../src/lib/cardLink.ts'))
  ;({ courseOfferings } = await import('../src/data/courseOfferings.ts'))
  ;({ BRANDS } = await import('../src/data/brands.ts'))
} catch (e) {
  console.error(`check:newcontent — cannot import a module: ${e.message}`)
  process.exit(2)
}
const { NEW_FLAG_DAYS, isNewAt, utcDayStart, newContentEntries } = nc

const todayArg = process.argv.indexOf('--today')
const now =
  todayArg > -1 ? utcDayStart(process.argv[todayArg + 1]) ?? NaN : Date.now()
if (Number.isNaN(now)) {
  console.error('check:newcontent — --today needs a YYYY-MM-DD date')
  process.exit(2)
}
const todayIso = new Date(now).toISOString().slice(0, 10)

/* ---------------------------------------------------------------- the world */

const manifest = JSON.parse(readFileSync(join(ROOT, 'src/data/schools.json'), 'utf8'))
const hasHighSchool = (slug) => BRANDS[slug]?.hasHighSchool !== false

/** COMPARE_DEFERRED_TOPICS, parsed from manifest.ts source (it does not import under Node). */
function deferredFrom(src) {
  const m = src.match(/COMPARE_DEFERRED_TOPICS[^=]*=\s*new Set\(\[([\s\S]*?)\]\)/)
  if (!m) return null
  return new Set([...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]))
}

/** Schools, held school|area pairs and Compare cells of one manifest + deferred set. */
function stateOf(man, deferred) {
  const schools = new Set(man.schools.map((s) => s.slug))
  const pairs = new Set(
    man.matrix.filter((r) => r.doc_count > 0).map((r) => `${r.school_slug}|${r.topic_slug}`),
  )
  const compare = new Set(
    man.topics
      .map((t) => t.slug)
      .filter(
        (t) =>
          !deferred.has(t) &&
          man.schools.some((s) => hasHighSchool(s.slug) && pairs.has(`${s.slug}|${t}`)),
      ),
  )
  return { schools, pairs, compare }
}

const deferredNow = deferredFrom(readFileSync(join(ROOT, 'src/lib/manifest.ts'), 'utf8'))
if (!deferredNow) {
  console.error('check:newcontent — cannot parse COMPARE_DEFERRED_TOPICS from src/lib/manifest.ts')
  process.exit(2)
}
const NOW = stateOf(manifest, deferredNow)

/** Card keys per area: DATA-SCHEMA.md §2 (prose) and §3 (structured). */
function cardKeysFromSchema() {
  const doc = readFileSync(join(ROOT, '.claude/docs/DATA-SCHEMA.md'), 'utf8')
  const keys = new Map()
  let section = 0
  let area = null
  for (const line of doc.split('\n')) {
    const h2 = line.match(/^## (\d+)\./)
    if (h2) {
      section = Number(h2[1])
      area = null
      continue
    }
    if (section !== 2 && section !== 3) continue
    const h3 = line.match(/^### .*`([a-z0-9-]+)`\s*$/)
    if (h3) {
      area = h3[1]
      if (!keys.has(area)) keys.set(area, new Set())
      continue
    }
    const row = line.match(/^\| `([a-zA-Z0-9-]+)` \|/)
    if (row && area) keys.get(area).add(row[1])
  }
  return keys
}
const CARD_KEYS = cardKeysFromSchema()
if (CARD_KEYS.size === 0) {
  console.error('check:newcontent — parsed no card keys from .claude/docs/DATA-SCHEMA.md §2/§3')
  process.exit(2)
}

/* ------------------------------------------------------------- validation */

const problems = []
const where = (e, i, label) => `${label}[${i}] ${JSON.stringify(e)}`

/** Pages the home page links to with a flag of its own (StartBanner.tsx). */
const PAGES = new Set(['start'])

function validate(e, i, label, { strictDates }) {
  const at = where(e, i, label)
  const start = utcDayStart(e.addedOn)
  if (start === null) {
    problems.push(`${at}: addedOn ${JSON.stringify(e.addedOn)} is not a real YYYY-MM-DD date`)
  } else if (strictDates && start > now + 2 * DAY_MS) {
    problems.push(`${at}: addedOn ${e.addedOn} is more than 2 days in the future (today ${todayIso})`)
  }
  if (!['school', 'area', 'card', 'compare', 'page'].includes(e.kind)) {
    problems.push(`${at}: unknown kind ${JSON.stringify(e.kind)}`)
    return
  }
  if (e.show !== undefined && e.show !== false) problems.push(`${at}: show may only be false`)
  if (e.kind === 'page') {
    if (!PAGES.has(e.page)) problems.push(`${at}: "${e.page}" is not a page with a NEW flag (${[...PAGES].join(', ')})`)
    return
  }
  if (e.kind !== 'compare' && !NOW.schools.has(e.school)) {
    problems.push(`${at}: school "${e.school}" is not in src/data/schools.json`)
    return
  }
  if ((e.kind === 'area' || e.kind === 'card') && !NOW.pairs.has(`${e.school}|${e.area}`)) {
    problems.push(`${at}: ${e.school} does not hold the area "${e.area}"`)
    return
  }
  if (e.kind === 'compare' && !NOW.compare.has(e.area)) {
    problems.push(
      `${at}: "${e.area}" is not a Compare cell (deferred, or held by no school with a high school)`,
    )
  }
  if (e.kind === 'card') {
    let valid
    if (e.area === 'course-offerings') {
      const divs = courseOfferings(e.school, 'en')?.divisions ?? []
      valid = new Set(divs.map((d) => linkName(d.title)))
    } else {
      valid = CARD_KEYS.get(e.area) ?? new Set()
    }
    if (!valid.has(e.card)) {
      problems.push(
        `${at}: "${e.card}" is not a card of ${e.area} (expected one of: ${[...valid].join(', ') || 'none'})`,
      )
    }
  }
}

const idOf = (e) => [e.kind, e.school ?? '', e.area ?? '', e.card ?? '', e.page ?? ''].join('|')

NEW_CONTENT.forEach((e, i) => validate(e, i, 'NEW_CONTENT', { strictDates: true }))
const seen = new Map()
NEW_CONTENT.forEach((e, i) => {
  const id = idOf(e)
  if (seen.has(id)) problems.push(`${where(e, i, 'NEW_CONTENT')}: duplicates NEW_CONTENT[${seen.get(id)}]`)
  else seen.set(id, i)
})
// The dev fixture must keep pointing at real things, or VITE_NEW_FLAGS_FIXTURE=1 shows nothing.
newContentFixture(todayIso).forEach((e, i) => validate(e, i, 'newContentFixture', { strictDates: false }))

/* ------------------------------------------------------------- self-tests */

const T0 = Date.UTC(2026, 0, 10)
const tests = [
  ['start of day 1', isNewAt('2026-01-10', T0), true],
  ['last ms of day 30', isNewAt('2026-01-10', T0 + NEW_FLAG_DAYS * DAY_MS - 1), true],
  ['start of day 31', isNewAt('2026-01-10', T0 + NEW_FLAG_DAYS * DAY_MS), false],
  ['1 ms before day 1', isNewAt('2026-01-10', T0 - 1), false],
  ['undefined', isNewAt(undefined, T0), false],
  ['month 13', isNewAt('2026-13-01', T0), false],
  ['Feb 30', isNewAt('2026-02-30', Date.UTC(2026, 2, 2)), false],
  ['not padded', isNewAt('2026-1-10', T0), false],
]
for (const [name, got, want] of tests) {
  if (got !== want) problems.push(`self-test: isNewAt ${name} returned ${got}, expected ${want}`)
}
if (NEW_FLAG_DAYS !== 30) problems.push(`self-test: NEW_FLAG_DAYS is ${NEW_FLAG_DAYS}, the plan says 30`)
if (newContentEntries() !== NEW_CONTENT) {
  problems.push('self-test: newContentEntries() returned the dev fixture outside the dev server')
}

/* ---------------------------------------------------------------- reports */

const live = NEW_CONTENT.filter((e) => e.show !== false && isNewAt(e.addedOn, now))
const expired = NEW_CONTENT.filter((e) => {
  const s = utcDayStart(e.addedOn)
  return s !== null && now >= s + NEW_FLAG_DAYS * DAY_MS
})

function git(args) {
  return execFileSync('git', args, {
    cwd: ROOT,
    encoding: 'utf8',
    env: { ...process.env, TZ: 'UTC' },
    maxBuffer: 256 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore'],
  })
}

function suggestions() {
  const cutoff = new Date(now - NEW_FLAG_DAYS * DAY_MS).toISOString()
  let base
  try {
    base = git(['rev-list', '-1', '--first-parent', `--before=${cutoff}`, 'HEAD']).trim()
  } catch {
    return { skipped: 'git history is unavailable' }
  }
  if (!base) return { skipped: `no commit before ${cutoff.slice(0, 10)} in this checkout` }

  const stateAt = (rev) => {
    const man = JSON.parse(git(['show', `${rev}:src/data/schools.json`]))
    const deferred = deferredFrom(git(['show', `${rev}:src/lib/manifest.ts`])) ?? new Set()
    return stateOf(man, deferred)
  }
  const before = stateAt(base)
  const has = new Set(NEW_CONTENT.map(idOf))
  const missing = []
  for (const s of NOW.schools) {
    if (!before.schools.has(s) && !has.has(idOf({ kind: 'school', school: s }))) {
      missing.push({ kind: 'school', school: s, test: (st) => st.schools.has(s) })
    }
  }
  for (const p of NOW.pairs) {
    const [school, area] = p.split('|')
    // A pair that arrived with its school is covered by the school's own flag.
    if (!before.pairs.has(p) && before.schools.has(school) && !has.has(idOf({ kind: 'area', school, area }))) {
      missing.push({ kind: 'area', school, area, test: (st) => st.pairs.has(p) })
    }
  }
  for (const c of NOW.compare) {
    if (!before.compare.has(c) && !has.has(idOf({ kind: 'compare', area: c }))) {
      missing.push({ kind: 'compare', area: c, test: (st) => st.compare.has(c) })
    }
  }
  if (missing.length === 0) return { base, lines: [] }

  // Date each from the first first-parent commit at which it appears.
  const commits = git([
    'log', '--first-parent', '--reverse', '--date=format-local:%Y-%m-%d', '--format=%H %h %cd',
    `${base}..HEAD`, '--', 'src/data/schools.json', 'src/lib/manifest.ts',
  ])
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((l) => l.split(' '))
  const lines = []
  let open = missing
  for (const [full, short, date] of commits) {
    if (open.length === 0) break
    const st = stateAt(full)
    open = open.filter((m) => {
      if (!m.test(st)) return true
      const fields = Object.entries(m)
        .filter(([k]) => k !== 'test')
        .map(([k, v]) => `${k}: '${v}'`)
        .join(', ')
      if (isNewAt(date, now)) lines.push(`  { ${fields}, addedOn: '${date}' }, // ${short}`)
      return false
    })
  }
  return { base, lines }
}

/* ----------------------------------------------------------------- output */

console.log(`check:newcontent — ${NEW_CONTENT.length} entries, ${live.length} showing on ${todayIso} (UTC)`)
if (expired.length) {
  console.log(`\n${expired.length} expired (safe to delete; they never render again):`)
  for (const e of expired) console.log(`  ${JSON.stringify(e)}`)
}
const sug = suggestions()
if (sug.skipped) {
  console.log(`\nSuggestions skipped: ${sug.skipped}.`)
} else if (sug.lines.length) {
  console.log(
    `\nSuggested entries (added since ${sug.base.slice(0, 8)}, still inside the ${NEW_FLAG_DAYS}-day window, no entry yet):`,
  )
  for (const l of sug.lines) console.log(l)
  console.log('Add each to NEW_CONTENT with the merge date, or `show: false` if it should not be flagged.')
} else {
  console.log('\nNo missing entries: every school, area and Compare cell added in the window has one.')
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`)
  for (const p of problems) console.error(`  ✗ ${p}`)
  process.exit(1)
}
console.log('\nOK')
