#!/usr/bin/env node
/**
 * survey.mjs — a read-only report on every school's Course Offerings data, for
 * /course-offerings Step 1, its go / no-go bar and both --all modes.
 *
 *   node .claude/skills/course-offerings/survey.mjs
 *   node .claude/skills/course-offerings/survey.mjs --school <slug>
 *   node .claude/skills/course-offerings/survey.mjs --bar
 *   node .claude/skills/course-offerings/survey.mjs --urls
 *
 * Per school it prints:
 *   - the MODE the skill would pick: BUILD (no course data), ADD LEVEL (a level the school
 *     teaches has no division card) or REFRESH;
 *   - the levels the school teaches, from `gradeSpan` in src/data/brands.ts;
 *   - `guideYear`, then one line per division in ARRAY ORDER (the order is load-bearing:
 *     locale overlays key on the index): its level, grade band, departments, rows, rows
 *     marked AP, whether it carries a `notPublished` note, and its source label and link;
 *   - the Upper School teaser's leading count and AP count beside the three Compare cells
 *     (`us-courses`, `advanced-courses`, `us-departments`), the pair check:consistency
 *     R4 / R4b holds together;
 *   - how many subjects src/data/courseSubjects.ts claims per division (the Start Here
 *     wizard), and whether the school's STEM record exists;
 *   - every research record in source-material/course-offerings/<slug>/, with its line
 *     count, the school years in its name and whether it says it is superseded.
 *
 * `--bar` prints, per level, every shipped division's row count, smallest first. The
 * smallest is the thinnest card the app already ships at that level, which is what a new
 * division is compared with.
 *
 * `--urls` prints each division's source link alone, one per line, for the page census.
 *
 * Every module it imports loads under plain Node (Node 24 strips the types):
 * courseOfferings.ts keeps its `import.meta.glob` inside a function, and brands.ts,
 * metricValues.ts and courseSubjects.ts load as they are. It writes nothing and always
 * exits 0: it is a report, never a gate.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const at = (...p) => join(ROOT, ...p)
const imp = (rel) => import(pathToFileURL(at(rel)).href)

const args = process.argv.slice(2)
const only = args.includes('--school') ? args[args.indexOf('--school') + 1] : null
const BAR = args.includes('--bar')
const URLS = args.includes('--urls')

const { courseOfferings } = await imp('src/data/courseOfferings.ts')
const { BRANDS } = await imp('src/data/brands.ts')
const { VALUE_METRICS } = await imp('src/data/metricValues.ts')
const { COURSE_SUBJECTS } = await imp('src/data/courseSubjects.ts')
const schools = JSON.parse(readFileSync(at('src/data/schools.json'), 'utf8')).schools

const LEVELS = ['lower', 'middle', 'upper']
/** Which level a division card is, from its title. "early" is a card below Lower School. */
const levelOf = (title) =>
  /upper|high/i.test(title) ? 'upper'
  : /middle/i.test(title) ? 'middle'
  : /lower|elementary/i.test(title) ? 'lower'
  : /early|montessori|preschool/i.test(title) ? 'early'
  : 'other'
/** The levels a school teaches. A 9–12 school has one; a school that ends at grade 8 has two. */
const taught = (slug) => {
  const span = BRANDS[slug]?.gradeSpan
  if (!span) return LEVELS
  if (span.from === '9') return ['upper']
  return span.to === 8 ? ['lower', 'middle'] : LEVELS
}
const cell = (key, slug) => VALUE_METRICS.find((m) => m.key === key)?.values?.[slug] ?? null
const rowsOf = (div) => div.departments.reduce((n, d) => n + d.courses.length, 0)
const isAp = (c) => /\bAP\b|Advanced Placement/.test(`${c.tag ?? ''} ${c.title}`)
const apOf = (div) => div.departments.reduce((n, d) => n + d.courses.filter(isAp).length, 0)
const YEARS = /20\d\d\s?[-–]\s?(?:20)?\d\d/g

const records = (slug) => {
  const dir = at('source-material', 'course-offerings', slug)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => {
      const text = readFileSync(join(dir, f), 'utf8')
      return {
        file: f,
        lines: text.split('\n').length,
        years: [...new Set(f.match(YEARS) ?? [])],
        superseded: /superseded/i.test(text.split('\n').slice(0, 40).join('\n')),
      }
    })
}

const list = schools.filter((s) => !only || s.slug === only)
if (only && !list.length) {
  console.log(`No school with the slug "${only}" in src/data/schools.json.`)
  process.exit(0)
}

/* ------------------------------------------------------------------ --urls -- */
if (URLS) {
  for (const s of list) {
    const co = courseOfferings(s.slug)
    for (const d of co?.divisions ?? []) console.log(`${s.slug}\t${d.title}\t${d.sourceUrl ?? '(no link)'}`)
  }
  process.exit(0)
}

/* ------------------------------------------------------------------- --bar -- */
if (BAR) {
  console.log('Shipped division cards by level, smallest first (rows = course or subject rows).\n')
  for (const level of [...LEVELS, 'early']) {
    const rows = []
    for (const s of schools) {
      for (const d of courseOfferings(s.slug)?.divisions ?? []) {
        if (levelOf(d.title) !== level) continue
        rows.push({ slug: s.slug, n: rowsOf(d), depts: d.departments.length, areas: Boolean(d.notPublished) })
      }
    }
    rows.sort((a, b) => a.n - b.n)
    console.log(`${level.toUpperCase()} — ${rows.length} cards`)
    for (const r of rows) {
      console.log(`  ${String(r.n).padStart(4)} rows · ${String(r.depts).padStart(2)} departments · ${r.slug}${r.areas ? ' · subject areas (notPublished note)' : ''}`)
    }
    if (rows.length) console.log(`  thinnest shipped: ${rows[0].slug}, ${rows[0].n} rows\n`)
    else console.log('')
  }
  const missing = schools.flatMap((s) => {
    const have = new Set((courseOfferings(s.slug)?.divisions ?? []).map((d) => levelOf(d.title)))
    return taught(s.slug).filter((l) => !have.has(l)).map((l) => `${s.slug} (${l})`)
  })
  console.log(`Levels a school teaches with no card: ${missing.length ? missing.join(', ') : 'none'}`)
  process.exit(0)
}

/* ------------------------------------------------------------------ report -- */
for (const s of list) {
  const co = courseOfferings(s.slug)
  const teaches = taught(s.slug)
  const span = BRANDS[s.slug]?.gradeSpan
  console.log(`\n=== ${s.name} (${s.slug})`)
  console.log(`  teaches: ${teaches.join(', ')}${span ? ` (gradeSpan ${span.from}–${span.to})` : ' (no gradeSpan in brands.ts)'}`)
  const recs = records(s.slug)

  if (!co) {
    console.log('  MODE: BUILD — no entry in src/data/courseOfferings.ts')
  } else {
    const have = new Set(co.divisions.map((d) => levelOf(d.title)))
    const missing = teaches.filter((l) => !have.has(l))
    console.log(`  MODE: ${missing.length ? `ADD LEVEL possible (${missing.join(', ')} has no card) — or REFRESH` : 'REFRESH'}`)
    console.log(`  guideYear: ${co.guideYear}`)
    co.divisions.forEach((d, i) => {
      const ap = apOf(d)
      console.log(
        `  divisions[${i}] ${levelOf(d.title).padEnd(6)} "${d.title}" · ${d.grades} · ${d.departments.length} departments · ${rowsOf(d)} rows` +
          `${ap ? ` · ${ap} AP rows` : ''}${d.notPublished ? ' · notPublished note' : ''}`,
      )
      console.log(`      source: ${d.source}`)
      console.log(`      link:   ${d.sourceUrl ?? '(none)'}`)
    })
    const upper = co.divisions.find((d) => levelOf(d.title) === 'upper')
    if (upper) {
      const lead = upper.teaser.match(/^~?([\d,]+)/)?.[1] ?? '(no leading count)'
      const ap = upper.teaser.match(/(\d+) (?:AP|Advanced Placement)\b/)?.[1] ?? '—'
      const shown = upper.teaser.match(/shown here as ([\d,]+) entries/i)?.[1]
      console.log(`  Upper teaser: ${lead} courses, ${ap} AP${shown ? `, "shown here as ${shown} entries"` : ''} · rendered rows ${rowsOf(upper)}`)
    }
  }

  const compare = ['us-courses', 'advanced-courses', 'us-departments'].map((k) => `${k} ${cell(k, s.slug) ?? '—'}`)
  console.log(`  Compare: ${compare.join(' · ')}`)

  const subj = COURSE_SUBJECTS[s.slug]
  if (subj) {
    const parts = Object.entries(subj).map(([k, v]) => `${k} ${v == null ? 'null' : Object.keys(v).length}`)
    console.log(`  courseSubjects.ts: ${parts.join(' · ')}`)
  } else {
    console.log('  courseSubjects.ts: NO ROW (check:wizard needs one)')
  }
  console.log(`  STEM record: ${existsSync(at('source-material', 'student-clubs', '_stem', `${s.slug}.md`)) ? 'yes' : 'NO'}`)

  if (!recs.length) console.log('  records: none in source-material/course-offerings/')
  for (const r of recs) {
    console.log(`  record: ${r.file} · ${r.lines} lines${r.years.length ? ` · ${r.years.join(', ')}` : ' · no year in the name'}${r.superseded ? ' · mentions "superseded"' : ''}`)
  }
}
console.log('')
