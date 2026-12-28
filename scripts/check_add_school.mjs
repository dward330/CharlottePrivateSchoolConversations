#!/usr/bin/env node
/**
 * check:addschool — /add-school and DATA-SCHEMA.md must keep up with the app.
 *
 * WHY. /add-school is hand-written prose about a moving target. By 2026-12-27 it had
 * missed two research areas that count toward the area floor, three cards with their
 * own skills, and the news feeds, and every check was green. DATA-SCHEMA.md is generated,
 * so `check:schema` proves it matches its generator, but not that the generator reads
 * every data module: Latest News and collegeUrls.ts were simply never listed.
 *
 * Fails (exit 1) when:
 *   A. a research area that counts toward the area floor has no row in the skill's sweep
 *      table (step 3); one that does not count has no row there or in the follow-up table
 *      (step 5c) and is not in AREAS_NOT_ASSESSED; or the sweep table has a row for an
 *      area that does not exist;
 *   B. a skill or command is not named in /add-school and is not in SKILLS_NOT_RELEVANT, or
 *      is exempt there although its own file says it has a build mode or an add mode;
 *   C. a data module is not named in DATA-SCHEMA.md and is not in MODULES_NOT_IN_SCHEMA;
 *   D. the bar the skill quotes (school, rows, percent, areas) differs from coverage:floor;
 *   E. a file, npm script or linked page the skill points to does not exist, or a research
 *      record DATA-SCHEMA.md points to does not;
 *   F. an exemption below is stale: it names something gone, or something now covered.
 *
 * WHAT IT CANNOT SEE: whether the advice beside a name is still right. /implement
 * step 5 has a reread for that.
 *
 * TO FIX a failure, update .claude/skills/add-school/SKILL.md or gen_data_schema.mjs.
 * Add an exemption only when the thing truly does not concern a new school, with the reason.
 *
 * Exit codes: 0 = in step, 1 = drift, 2 = setup error (a section or table was not found).
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const at = (p) => join(ROOT, p)
const read = (p) => readFileSync(at(p), 'utf8')
const SKILL = '.claude/skills/add-school/SKILL.md'
const SCHEMA = '.claude/docs/DATA-SCHEMA.md'

/* --------------------------------------------------------------- exemptions -- */

/** Research areas a candidate is never assessed on. slug -> why. */
const AREAS_NOT_ASSESSED = {
  'read-reviews': 'every school gets it; the brief carries its links (step 6)',
}

/** Skills and commands that have nothing to do with bringing a new school in. */
const SKILLS_NOT_RELEVANT = {
  'admissions-episode': 'podcast',
  'learning-support-episode': 'podcast',
  'cup-episode': 'podcast',
  'episode-ideas': 'podcast',
  'summer-refresh': 'refreshes a school already in the app',
  'nc-admissions-refresh': 'refreshes schools already in the app',
  'site-recheck': 'checks a school already in the app',
  'consistency-self-scan': 'checks schools already in the app',
  'research-area-ideas': 'suggests areas, not schools',
}

/** Data modules DATA-SCHEMA.md deliberately leaves out. path -> why. */
const MODULES_NOT_IN_SCHEMA = {}

/* ------------------------------------------------------------------ inputs -- */

const setup = (msg) => {
  console.error(`check:addschool — setup error: ${msg}`)
  process.exit(2)
}

const skill = read(SKILL)
const schema = read(SCHEMA)
const topics = JSON.parse(read('src/data/schools.json')).topics ?? []
const npmScripts = JSON.parse(read('package.json')).scripts ?? {}
if (!topics.length) setup('schools.json lists no research areas')

const { floor, areaSlugs } = JSON.parse(
  execFileSync(process.execPath, [...process.execArgv, at('scripts/coverage_floor.mjs'), '--json'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }),
)
const countsTowardFloor = new Set(areaSlugs)

const problems = []
const lineOf = (i) => skill.slice(0, i).split('\n').length

/** The text from one `###` heading to the next, by the heading's step number. */
function step(n) {
  const m = new RegExp(`^### ${n}\\. .*$`, 'm').exec(skill)
  if (!m) setup(`no "### ${n}." heading in ${SKILL}`)
  const from = m.index + m[0].length
  const next = /^### /m.exec(skill.slice(from))
  return skill.slice(from, next ? from + next.index : undefined)
}

/** First cells of the table whose header row starts with `header`, without the
 *  bold marks or a trailing "*(K–8 only)*" note. */
function firstCells(text, header) {
  const lines = text.split('\n')
  const h = lines.findIndex((l) => l.startsWith(`| ${header} |`))
  if (h === -1) setup(`no table headed "${header}" where one was expected in ${SKILL}`)
  const out = []
  for (let i = h + 2; lines[i]?.startsWith('|'); i++) {
    out.push(lines[i].split('|')[1].replace(/\*\*/g, '').replace(/\*\(.*$/, '').trim())
  }
  if (!out.length) setup(`the "${header}" table in ${SKILL} has no rows`)
  return out
}

/* ------------------------------------------------------- A. research areas -- */

const sweep = firstCells(step('3'), 'Research area')
const followUp = firstCells(step('5c'), 'Section or card')
const areaNames = new Set(topics.map((t) => t.name))
for (const t of topics) {
  const covered = sweep.includes(t.name) || followUp.includes(t.name)
  const exempt = t.slug in AREAS_NOT_ASSESSED
  // A follow-up row alone is not enough for a counted area: unswept, it marks every
  // candidate one area short (Learning Support and Global Exposure, until 2026-12-27).
  if (countsTowardFloor.has(t.slug) && !sweep.includes(t.name)) {
    problems.push(`research area "${t.name}" (${t.slug}) counts toward the area floor but has no row in the sweep table (step 3) of ${SKILL}`)
  } else if (!covered && !exempt) {
    problems.push(`research area "${t.name}" (${t.slug}) is in neither the sweep table (step 3) nor the follow-up table (step 5c) of ${SKILL}`)
  }
  if (covered && exempt) problems.push(`stale exemption: AREAS_NOT_ASSESSED has "${t.slug}", which /add-school now covers`)
}
for (const name of sweep) {
  if (!areaNames.has(name)) problems.push(`the sweep table (step 3) has a row for "${name}", which is not a research area in schools.json`)
}
for (const slug of Object.keys(AREAS_NOT_ASSESSED)) {
  if (!topics.some((t) => t.slug === slug)) problems.push(`stale exemption: AREAS_NOT_ASSESSED has "${slug}", which is not a research area`)
}

/* --------------------------------------------------- B. skills and commands -- */

const skills = readdirSync(at('.claude/skills'), { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(at(`.claude/skills/${d.name}/SKILL.md`)))
  .map((d) => d.name)
const commands = existsSync(at('.claude/commands'))
  ? readdirSync(at('.claude/commands')).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3))
  : []
const everySkill = new Set([...skills, ...commands].filter((s) => s !== 'add-school'))
// Named as `/plan`, `plan` in backticks, or a link to its folder. A bare word does not
// count: "the plan" is not a mention of /plan.
const namesSkill = (s) => new RegExp('[/`]' + s + '(?![\\w-])').test(skill)
for (const s of everySkill) {
  const exempt = s in SKILLS_NOT_RELEVANT
  if (!namesSkill(s) && !exempt) {
    problems.push(`skill "${s}" is not named in ${SKILL}. If a new school needs what it builds, add it to step 5c; if not, add it to SKILLS_NOT_RELEVANT with the reason`)
  }
  // "It only refreshes" was the reason given for admissions-refresh, which also builds the
  // section from nothing. So /add-school never used it (until 2026-12-27).
  const file = [`.claude/skills/${s}/SKILL.md`, `.claude/commands/${s}.md`].find((p) => existsSync(at(p)))
  if (exempt && /\b(?:build|add)[ -]mode\b/i.test(read(file))) {
    problems.push(`skill "${s}" is in SKILLS_NOT_RELEVANT, but ${file} has a build or add mode, so a new school can use it. Give it a row in step 5c of ${SKILL}`)
  }
  if (namesSkill(s) && exempt) problems.push(`stale exemption: SKILLS_NOT_RELEVANT has "${s}", which /add-school now names`)
}
for (const s of Object.keys(SKILLS_NOT_RELEVANT)) {
  if (!everySkill.has(s)) problems.push(`stale exemption: SKILLS_NOT_RELEVANT has "${s}", which is not a skill or command`)
}

/* -------------------------------------------------------- C. data modules -- */

const modules = [
  ...readdirSync(at('src/data')).filter((f) => /\.(ts|json)$/.test(f)).map((f) => `src/data/${f}`),
  'src/lib/news/sources.ts',
]
for (const p of modules) {
  if (!existsSync(at(p))) setup(`${p} is gone; update the module list in this script`)
  const file = p.split('/').pop().replace(/\./g, '\\.')
  const listed = new RegExp(`(?<![\\w-])${file}(?!\\w)`).test(schema)
  const exempt = p in MODULES_NOT_IN_SCHEMA
  if (!listed && !exempt) {
    problems.push(`data module ${p} is not in ${SCHEMA}. Add it to scripts/gen_data_schema.mjs and run npm run schema`)
  }
  if (listed && exempt) problems.push(`stale exemption: MODULES_NOT_IN_SCHEMA has "${p}", which the schema now lists`)
}
for (const p of Object.keys(MODULES_NOT_IN_SCHEMA)) {
  if (!modules.includes(p)) problems.push(`stale exemption: MODULES_NOT_IN_SCHEMA has "${p}", which does not exist`)
}

/* --------------------------------------------------------- D. the quoted bar -- */

const { value, rows, fill, areas, topics: areaTotal } = floor
const below = Math.floor(((value - 1) / rows) * 100)
// Every way the skill states the bar -> the live figures its captures must equal.
// Worked examples ("0/2 Compare rows") are left alone: each pattern needs a phrase only
// the bar uses, or a total of two digits.
const QUOTES = [
  [/that is ([A-Z][\w ]+?), at (\d+)\/(\d+) Compare rows \((\d+)%\) and (\d+) of the\s+(\d+)\s+areas/g, [floor.name, value, rows, fill, areas, areaTotal]],
  [/≥(\d+)(?:\/| of )(\d+)/g, [value, rows]],
  [/exactly (\d+)\/(\d+) passes, (\d+)\/(\d+) \((\d+)%\)/g, [value, rows, value - 1, rows, below]],
  [/at least (\d+) of (\d+)\b/g, [value, rows]],
  [/Compare rows: (\d+)\/(\d{2,})/g, [value, rows]],
  [/(\d+)% is a rate over (\d+) Compare rows/g, [fill, rows]],
  [/school-wide (\d+)%/g, [fill]],
  [/confuse this (\d+)% with/g, [fill]],
  [/denominator of (\d+); an area/g, [rows]],
]
const sameSchool = (quoted, live) => live === quoted || live.startsWith(`${quoted} `)
let quoted = 0
for (const [re, want] of QUOTES) {
  for (const m of skill.matchAll(re)) {
    quoted++
    const got = m.slice(1)
    const ok = want.every((w, i) => (typeof w === 'string' ? sameSchool(got[i], w) : Number(got[i]) === w))
    if (!ok) {
      problems.push(`${SKILL}:${lineOf(m.index)} quotes "${m[0].replace(/\s+/g, ' ')}", but coverage:floor says ${floor.name}, ${value}/${rows} rows (${fill}%), ${areas}/${areaTotal} areas (one row fewer is ${below}%)`)
    }
  }
}
if (!quoted) setup(`found no quoted bar in ${SKILL}; its wording changed, so update QUOTES`)

/* ---------------------------------------------------------- E. references -- */

let refs = 0
const missing = (i, what) => problems.push(`${SKILL}:${lineOf(i)} points to ${what}, which does not exist`)
for (const m of skill.matchAll(/`((?:src|scripts|workers|\.claude|source-material)\/[^`\s]*)`/g)) {
  // A <slug> path is a pattern: check the folder above the first placeholder.
  const p = m[1].includes('<') ? m[1].slice(0, m[1].indexOf('<')).replace(/[^/]*$/, '') : m[1]
  refs++
  if (!existsSync(at(p))) missing(m.index, m[1])
}
// Research records have spaces in their names, and a long one wraps over two lines, so the
// pattern above never saw them. Both documents named a rankings file that was gone.
for (const [doc, text] of [[SKILL, skill], [SCHEMA, schema]]) {
  for (const m of text.matchAll(/`(source-material\/[^`<*…{]*?\s[^`<*…{]*?\.md)`/g)) {
    refs++
    const p = m[1].replace(/\s+/g, ' ')
    if (!existsSync(at(p))) {
      problems.push(`${doc}:${text.slice(0, m.index).split('\n').length} points to ${p}, which does not exist`)
    }
  }
}
for (const m of skill.matchAll(/\]\((\.\.?\/[^)#\s]+)/g)) {
  refs++
  if (!existsSync(join(ROOT, '.claude/skills/add-school', m[1]))) missing(m.index, m[1])
}
for (const m of skill.matchAll(/npm run ([a-z][\w:-]*)/g)) {
  refs++
  if (!(m[1] in npmScripts)) missing(m.index, `npm run ${m[1]}`)
}
// `check:seo` and friends, named without "npm run".
for (const m of skill.matchAll(/`(check:[\w-]+)`/g)) {
  refs++
  if (!(m[1] in npmScripts)) missing(m.index, `the npm script ${m[1]}`)
}

/* ------------------------------------------------------------------ report -- */

if (problems.length) {
  console.error(`check:addschool — ${problems.length} problem(s):`)
  for (const p of problems) console.error(`  ✗ ${p}`)
  console.error('\n/add-school is what a new school is judged by, so it moves in the same PR as the change.')
  process.exit(1)
}
console.log(
  `✓ check:addschool — ${topics.length} areas, ${everySkill.size} skills, ${modules.length} data modules, ${quoted} quoted figures and ${refs} references in step`,
)
