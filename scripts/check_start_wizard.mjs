#!/usr/bin/env node
/**
 * check:wizard — the Start Here wizard (plan `startherewizard`) must be able to
 * recommend every school, from facts that match the school pages. Chained into
 * `npm run build`.
 *
 * It runs the app's own matching code (src/lib/startMatch.ts) on the app's own data,
 * gathered by the same src/lib/startSources.ts the page uses. Only the three
 * registries that call import.meta.glob are read file by file here.
 *
 * Fails (exit 1) unless:
 *   - Quick asks 10 questions and Thorough 20, both ending with the ordering step;
 *   - every Compare cell the wizard reads can be parsed (a new spelling throws, and
 *     the message names the school and the row);
 *   - every school is on at least one list, in each length, for some set of answers;
 *   - no list has more than 5 schools and no result more than 6 lists;
 *   - every score is from 0 to 1, and no school is both listed and left out;
 *   - every school has a STEM row whose counts equal its record in
 *     source-material/student-clubs/_stem/;
 *   - `numbers` agrees with its School at a Glance cells, `ratioOf` included, `gradeSpan`
 *     with the has* flags, and each `serves` / `onlyFor` / `halfDay` marker with its band label;
 *   - every row of src/data/startDetails.ts agrees with the card or Compare note it restates:
 *     care by age with the After School card, whose share the aid figure is, whether a
 *     college list is of acceptances, a camp list from a past summer, and a bus on a fee list;
 *   - no list has a school at which nothing was found, and no row lacks its headline;
 *   - the five fill colors clear 4.5:1 against white, read from src/index.css;
 *   - answers survive being written to a link and read back, and a broken link
 *     opens the intro;
 *   - an invented extra school, passed in as facts only, reaches a list.
 *
 * Prints, without failing: how many sports each school offers, and each school whose
 * price crosses a tuition limit inside one grade band.
 *
 * The random answer sets are seeded, so a run always tests the same ones.
 * Exit codes: 0 clean, 1 problems, 2 setup error.
 */
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const at = (p) => join(ROOT, p)
const imp = (p) => import(new URL(`../${p}`, import.meta.url).href)

const problems = []
const fail = (msg) => problems.push(msg)

/* ------------------------------------------------------------ the roster -- */

const manifest = JSON.parse(readFileSync(at('src/data/schools.json'), 'utf8'))
const SW = await imp('src/data/startWizard.ts')
const { buildFacts, parseQuantity, parseShare, parseCourses, parseClock, parsePrice } = await imp('src/lib/startFacts.ts')
const { sourceFor } = await imp('src/lib/startSources.ts')
const M = await imp('src/lib/startMatch.ts')
const U = await imp('src/lib/startUrl.ts')
const { BRANDS } = await imp('src/data/brands.ts')
const { STEM_PROGRAMS } = await imp('src/data/stemPrograms.ts')
const { START_DETAILS } = await imp('src/data/startDetails.ts')
const { VALUE_METRICS } = await imp('src/data/metricValues.ts')
const { financialAidReport } = await imp('src/data/financialAidReports.ts')

/** One school's module from a registry folder, or undefined when it has no file. */
async function moduleOf(dir, slug, field) {
  const file = `src/data/${dir}/${slug}.ts`
  if (!existsSync(at(file))) return undefined
  const mod = await imp(file)
  return Object.values(mod).find((v) => v && typeof v === 'object' && field in v)
}

const glance = {}
const sports = {}
const transport = {}
for (const { slug } of manifest.schools) {
  glance[slug] = await moduleOf('schoolGlance', slug, 'numbers')
  sports[slug] = await moduleOf('sportsPrograms', slug, 'offered')
  transport[slug] = await moduleOf('transportation', slug, 'compare')
}
const readers = {
  glance: (s) => glance[s],
  offered: (s) => sports[s]?.offered,
  transportation: (s) => transport[s],
}

const sources = []
for (const school of manifest.schools) {
  try {
    sources.push(sourceFor(school, readers))
  } catch (e) {
    fail(e.message)
  }
}
let facts
try {
  facts = buildFacts(sources)
} catch (e) {
  fail(e.message)
}

/* --------------------------------------------------------- question list -- */

for (const [mode, want] of [['quick', 10], ['thorough', 20]]) {
  const asked = SW.questionsFor(mode)
  if (asked.length !== want) fail(`${mode} asks ${asked.length} questions, and the page promises ${want}`)
  if (asked.at(-1)?.kind !== 'rank') fail(`${mode} does not end with the ordering step`)
  const ids = new Set(asked.map((q) => q.id))
  if (ids.size !== asked.length) fail(`${mode} asks one question twice`)
}

/* -------------------------------------------------------- parser self-test -- */

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
for (const [name, got, want] of [
  ['"≥21"', parseQuantity('≥21'), { how: 'atLeast', n: 21 }],
  ['"~45–50"', parseQuantity('~45–50'), { how: 'about', n: 45, to: 50 }],
  ['"1,057"', parseQuantity('1,057'), { how: 'exact', n: 1057 }],
  ['"~20%"', parseQuantity('~20%', true), { how: 'about', n: 20 }],
  ['"14 AP + 13 AT"', parseCourses('14 AP + 13 AT').total, 27],
  ['"24 AP subjects"', parseCourses('24 AP subjects').total, 24],
  ['"43 / 75"', parseShare('43 / 75'), { n: 43, of: 75 }],
  ['"6:00 PM"', parseClock('6:00 PM'), 1080],
  ['"12:15 AM"', parseClock('12:15 AM'), 15],
  ['"$26,080"', parsePrice('$26,080'), 26080],
]) {
  if (!same(got, want)) fail(`self-test: ${name} read as ${JSON.stringify(got)}`)
}
for (const [name, run] of [
  ['"many"', () => parseQuantity('many')],
  ['"20%" as a count', () => parseQuantity('20%')],
  ['"20" as a percent', () => parseQuantity('20', true)],
  ['""', () => parseQuantity('')],
  ['"3 honors"', () => parseCourses('3 honors')],
  ['"80 / 75"', () => parseShare('80 / 75')],
  ['"18:00"', () => parseClock('18:00')],
  ['"26080"', () => parsePrice('26080')],
]) {
  let threw = false
  try {
    run()
  } catch {
    threw = true
  }
  if (!threw) fail(`self-test: the reader accepted ${name}; it must throw, never guess`)
}

/* ---------------------------------------------- typed facts against cards -- */

const cellText = (program, re) => program.size?.cells.find((c) => re.test(c.title))

for (const { slug } of manifest.schools) {
  const brand = BRANDS[slug]
  const program = glance[slug]
  if (!brand || !program) continue
  const { numbers } = program

  // The enrollment cell, whatever the school calls it.
  const total = cellText(program, /^(students enrolled|students|enrollment|total enrollment|students in all)/i)
  const written = total?.value?.replace(/[^\d]/g, '')
  if (!total) fail(`${slug}: no enrollment cell found in School at a Glance to check numbers.students against`)
  else if (Number(written) !== numbers.students) {
    fail(`${slug}: numbers.students is ${numbers.students}, but School at a Glance says "${total.value}"`)
  }

  const ratios = (program.size?.cells ?? []).filter((c) => /per (teacher|instructor|faculty)|student.*ratio|ratio.*(teacher|faculty)/i.test(c.title))
  const ratioText = ratios.map((c) => `${c.value ?? ''} ${c.text}`).join(' ')
  const printed = [...ratioText.matchAll(/(\d+(?:\.\d+)?):(\d+)/g)].map((m) => Number(m[1]) / Number(m[2]))
  if (numbers.perTeacher === null) {
    if (printed.length) fail(`${slug}: numbers.perTeacher is null, but School at a Glance prints a ratio (${ratioText.trim()})`)
  } else {
    const claims = [
      ...(numbers.perTeacherRange ? [numbers.perTeacherRange.from, numbers.perTeacherRange.to] : [numbers.perTeacher]),
      ...(numbers.perTeacherMiddle ? [numbers.perTeacherMiddle] : []),
    ]
    for (const n of claims) {
      if (!printed.includes(n)) fail(`${slug}: ${n} students per teacher is not a ratio on School at a Glance (${ratioText.trim() || 'no ratio cell'})`)
    }
    // Whose ratio it is: read from the cell's title, or from "N:1 students per …" in its text.
    const lead = ratios.find((c) => c.value?.startsWith(`${numbers.perTeacherRange?.from ?? numbers.perTeacher}:1`) || /lower school/i.test(c.title))
    const per = (lead?.title ?? new RegExp(`${numbers.perTeacher}:1 students per (\\w+)`).exec(ratioText)?.[0] ?? '').toLowerCase()
    const noun = /faculty/.test(per) ? 'faculty' : /instructor/.test(per) ? 'instructor' : /teacher/.test(per) ? 'teacher' : null
    if (noun !== (numbers.ratioOf ?? 'teacher')) fail(`${slug}: the wizard counts students per ${numbers.ratioOf ?? 'teacher'}, but School at a Glance says "${per}"`)
    const r = numbers.perTeacherRange
    if (r && !(r.from <= numbers.perTeacher && numbers.perTeacher <= r.to)) {
      fail(`${slug}: numbers.perTeacher ${numbers.perTeacher} is outside its own range`)
    }
  }

  const { from, to } = brand.gradeSpan
  if ((to === 12) !== (brand.hasHighSchool !== false)) fail(`${slug}: gradeSpan ends at ${to}, which disagrees with hasHighSchool`)
  if ((from !== '9') !== (brand.hasLowerGrades !== false)) fail(`${slug}: gradeSpan starts at ${from}, which disagrees with hasLowerGrades`)
  if (from !== '9' && (from !== 'k') !== (brand.hasTk !== false)) fail(`${slug}: gradeSpan starts at ${from}, which disagrees with hasTk`)

  const bands = financialAidReport(slug)?.sections.find((s) => s.id === 'fa-tuition')?.bands ?? []
  for (const b of bands) {
    const tk = /\b(jk|tk|pre-?k|preschool|junior k|transitional k|early childhood)/i.test(b.label)
    const k = /(^|\W)k(\b|–)|(?<!junior )(?<!transitional )\bkindergarten/i.test(b.label.replace(/junior k(indergarten)?|transitional k(indergarten)?|pre-?k/gi, ''))
    if (b.serves === 'tk' && !tk) fail(`${slug}: tuition band "${b.label}" is marked for the year before kindergarten`)
    if (b.serves === 'k' && !k) fail(`${slug}: tuition band "${b.label}" is marked for kindergarten`)
    if (b.serves === 'tk-k' && !tk) fail(`${slug}: tuition band "${b.label}" is marked for TK and kindergarten`)
    if ((b.halfDay === true) !== /half-day|8:30–12:00/i.test(b.label)) fail(`${slug}: tuition band "${b.label}" ${b.halfDay ? 'is' : 'is not'} marked as a half day`)
    if ((b.serves === 'grade5') !== /(^|[\s(])5(th)?–/.test(b.label)) fail(`${slug}: tuition band "${b.label}" ${b.serves === 'grade5' ? 'is' : 'is not'} marked as the price for grade 5`)
    if (b.onlyFor === 'catholic-parish' && !/participating catholic/i.test(b.label)) {
      fail(`${slug}: tuition band "${b.label}" is marked for Catholic parish families`)
    }
  }
  const marked = (year) => bands.filter((b) => b.serves === year || b.serves === 'tk-k').length
  const teachesTk = brand.hasLowerGrades !== false && brand.hasTk !== false
  if (teachesTk && marked('tk') !== 1) fail(`${slug}: ${marked('tk')} tuition bands are marked as the price for the year before kindergarten, expected 1`)
  if (!teachesTk && marked('tk') !== 0) fail(`${slug}: a tuition band is marked for the year before kindergarten, which it does not teach`)
  if (marked('k') > 1) fail(`${slug}: ${marked('k')} tuition bands are marked for kindergarten`)
}

/* ----------------------------------------- what a Compare cell says in its note -- */

const noteOf = (key, slug) => VALUE_METRICS.find((m) => m.key === key)?.quals?.[slug]?.text ?? ''
const cellOf = (key, slug) => VALUE_METRICS.find((m) => m.key === key)?.values[slug] ?? null

for (const { slug } of manifest.schools) {
  const d = START_DETAILS[slug]
  if (!d) {
    fail(`${slug}: no row in src/data/startDetails.ts`)
    continue
  }
  const { care } = d
  const ages = Object.entries(care)
  const until = (c) => (typeof c === 'string' ? c : c?.until ?? null)

  const pickup = cellOf('latest-pickup', slug)
  if (until(care.lower) && until(care.lower) !== pickup) {
    fail(`${slug}: care for ages 5 to 10 ends at ${until(care.lower)} in startDetails.ts and at ${pickup} on Compare`)
  }
  if (pickup && !until(care.lower) && !/archived/i.test(noteOf('latest-pickup', slug))) {
    fail(`${slug}: Compare has a ${pickup} pickup, and startDetails.ts has no hour for ages 5 to 10`)
  }

  const file = `src/data/afterSchoolPrograms/${slug}.ts`
  const known = ages.filter(([, c]) => c !== null)
  if (!existsSync(at(file))) {
    if (known.length) fail(`${slug}: startDetails.ts gives after-school care, and the school has no After School section`)
  } else if (known.length) {
    const { coverage } = Object.values(await imp(file)).find((v) => v && typeof v === 'object' && 'coverage' in v)
    const rows = coverage.rows ?? coverage.divisions
    const uncovered = rows.filter((r) => r.uncovered).map((r) => r.division)
    const endsAt8 = /through grade 8/i.test(JSON.stringify(coverage))
    const out = { middle: uncovered.some((x) => /middle/i.test(x)), upper: uncovered.some((x) => /upper|high school|9–12|7–12/i.test(x)) }
    for (const [age, none] of Object.entries(out)) {
      if (none && care[age] !== 'none') fail(`${slug}: the After School card has no care in ${age} school, and startDetails.ts says ${JSON.stringify(care[age])}`)
      if (!none && care[age] === 'none' && !(age === 'upper' && endsAt8)) fail(`${slug}: startDetails.ts says no care in ${age} school, and the After School card does not`)
    }
    const text = JSON.stringify(coverage) + noteOf('latest-pickup', slug)
    for (const [age, c] of ages) {
      for (const time of [until(c), c?.then].filter((x) => x && x !== 'none')) {
        if (!text.includes(time.replace(' PM', ''))) fail(`${slug}: care until ${time} for the ${age} age group is not on its After School card`)
      }
    }
  }

  const states = [
    ['aidOf', d.aidOf === 'families', 'pct-aid', /share of families/i, 'the share on aid is of families'],
    ['colleges', d.colleges === 'enrolled', 'bucket-nu75', /matriculation list/i, 'the college list is where graduates enrolled'],
    ['oldCamps', d.oldCamps === true, 'summer-camps', /summer 20(1\d|2[0-4])\b/i, 'the camp list is from a past summer'],
  ]
  for (const [field, set, key, re, means] of states) {
    if (set !== re.test(noteOf(key, slug))) fail(`${slug}: ${field} in startDetails.ts and the Compare note on ${key} disagree on whether ${means}`)
  }
  if (d.busFrom && !JSON.stringify(financialAidReport(slug)).includes(`bus transportation from the ${d.busFrom} campus`)) {
    fail(`${slug}: no bus from ${d.busFrom} on its Financial Aid & Tuition card`)
  }
  if (d.busFrom && transport[slug]) fail(`${slug}: it has Transportation research now, so take busFrom out of startDetails.ts`)
}
for (const slug of Object.keys(START_DETAILS)) {
  if (!manifest.schools.some((s) => s.slug === slug)) fail(`startDetails.ts has a row for "${slug}", which is not a school in the app`)
}

/* ------------------------------------------------------------ STEM record -- */

for (const { slug } of manifest.schools) {
  const row = STEM_PROGRAMS[slug]
  const file = `source-material/student-clubs/_stem/${slug}.md`
  if (!row) {
    fail(`${slug}: no STEM row in src/data/stemPrograms.ts`)
    continue
  }
  if (!existsSync(at(file))) {
    fail(`${slug}: no STEM record at ${file}`)
    continue
  }
  const text = readFileSync(at(file), 'utf8')
  const line = (label) => new RegExp(`^- ${label}: (.+)$`, 'm').exec(text)?.[1].trim()
  const listed = (heading) => {
    const body = text.split(`\n## ${heading}\n`)[1]?.split('\n## ')[0] ?? ''
    return (body.match(/^\d+\. /gm) ?? []).length
  }
  const courses = line('STEM courses counted')
  const record = {
    robotics: line('Robotics team or club') === 'yes',
    clubs: Number(line('STEM clubs counted')),
    courses: courses?.startsWith('not applicable') ? null : Number.parseInt(courses, 10),
    asOf: line('Read date'),
  }
  for (const key of ['robotics', 'clubs', 'courses', 'asOf']) {
    if (row[key] !== record[key]) fail(`${slug}: STEM ${key} is ${row[key]} in stemPrograms.ts and ${record[key]} in ${file}`)
  }
  if (listed('STEM clubs counted') !== record.clubs) fail(`${file} says ${record.clubs} STEM clubs and lists ${listed('STEM clubs counted')}`)
  if (record.courses !== null && listed('STEM courses counted') !== record.courses) {
    fail(`${file} says ${record.courses} STEM courses and lists ${listed('STEM courses counted')}`)
  }
  if ((row.courses === null) !== (BRANDS[slug]?.hasHighSchool === false)) {
    fail(`${slug}: STEM courses must be null for a school that ends at grade 8, and only then`)
  }
}
for (const slug of Object.keys(STEM_PROGRAMS)) {
  if (!manifest.schools.some((s) => s.slug === slug)) fail(`stemPrograms.ts has a row for "${slug}", which is not a school in the app`)
}

/* ----------------------------------------------------------------- colors -- */

const css = readFileSync(at('src/index.css'), 'utf8')
const channel = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(Number.parseInt(hex.slice(i, i + 2), 16) / 255))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
for (const cat of SW.CATEGORIES) {
  const values = [...css.matchAll(new RegExp(`--wz-${cat}:\\s*(#[0-9a-f]{6})`, 'gi'))].map((m) => m[1])
  if (!values.length) fail(`src/index.css has no --wz-${cat} fill color`)
  for (const hex of values) {
    const ratio = 1.05 / (luminance(hex) + 0.05)
    if (ratio < 4.5) fail(`--wz-${cat} ${hex} is ${ratio.toFixed(2)}:1 against white text, and needs 4.5:1`)
  }
}

/* ---------------------------------------------------------------- results -- */

/** Small seeded generator (mulberry32), so every run tests the same answers. */
function seeded(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const pick = (rnd, list) => list[Math.floor(rnd() * list.length)]

/** One random run through a mode: about one question in five is skipped. */
function randomInput(rnd, mode) {
  const answers = {}
  for (const q of SW.questionsFor(mode)) if (rnd() > 0.2) answers[q.id] = pick(rnd, SW.valuesOf(q))
  const order = M.ratedTopics({ mode, answers, order: [] }).map((t) => t.id)
  if (answers.rank) order.sort(() => rnd() - 0.5)
  return { mode, answers, order: answers.rank ? order : [] }
}

/** Answers built to suit one school: its own grades, faith, price and area. */
function targetedInput(s, mode, topic) {
  const band = s.hasHighSchool ? 'upper' : 'middle'
  const price = M.priceFor(s, band)?.amount ?? 0
  const limit = SW.QUESTIONS.find((q) => q.id === 'budget').values.find((v) => v !== 'any' && Number(v) >= price)
  return {
    mode,
    answers: {
      grade: band,
      faith: s.faithBased ? 'faith' : 'secular',
      budget: limit ?? 'any',
      area: s.area,
      ...(topic ? { [topic]: 'very' } : {}),
    },
    order: [],
  }
}

function checkResult(world, input, label) {
  const r = M.matchSchools(world, input)
  const say = (msg) => fail(`${msg} — ${label}: ${JSON.stringify(input.answers)}`)
  const seen = new Set()
  const out = new Set(r.leftOut.map((x) => x.school.slug))
  if (r.lists.length > SW.MAX_LISTS || r.lists.length > 6) say(`a result has ${r.lists.length} lists, and the most is 6`)
  if (new Set(r.lists.map((l) => l.id)).size !== r.lists.length) say('a result has the same list twice')
  for (const list of r.lists) {
    if (list.rows.length > 5) say(`the "${list.id}" list has ${list.rows.length} schools, and the most is 5`)
    if (!list.rows.length) say(`the "${list.id}" list is empty`)
    for (const row of list.rows) {
      seen.add(row.school.slug)
      if (row.facts.some((f) => !f)) say(`${row.school.slug} has an empty fact on the "${list.id}" list`)
      if (SW.TOPICS.includes(list.id) && !row.headline) say(`${row.school.slug} is on the "${list.id}" list with nothing found`)
      const care = [row.headline, ...row.facts].find((f) => f?.code === 'pickup')
      const age = input.answers.grade
      if (care && age && row.school.care[age] === 'none') say(`${row.school.slug} shows after-school hours for an age it has no care for`)
      if (out.has(row.school.slug)) say(`${row.school.slug} is on the "${list.id}" list and also left out`)
      if (row.fit && !(row.fit.score >= 0 && row.fit.score <= 1)) say(`${row.school.slug} has a fit of ${row.fit.score}`)
    }
  }
  if (r.fits.length + r.leftOut.length !== world.schools.length) say('a school is neither in nor out')
  if (r.fits.length > 0 && !r.lists.length) say('schools fit, but there is no list')
  return seen
}

let runs = 0
if (facts) {
  for (const s of facts.schools) {
    for (const topic of SW.TOPICS) {
      for (const band of [null, 'tk', 'lower', 'middle', 'upper']) {
        const { score } = M.scoreTopic(topic, s, facts, band)
        if (score !== null && !(score >= 0 && score <= 1)) fail(`${s.slug} scores ${score} on ${topic}`)
      }
    }
  }

  for (const mode of ['quick', 'thorough']) {
    const reached = new Set()
    const rnd = seeded(mode === 'quick' ? 20261229 : 20261230)
    for (let i = 0; i < 2000; i++) {
      const input = randomInput(rnd, mode)
      for (const slug of checkResult(facts, input, `${mode} run ${i}`)) reached.add(slug)

      // The same answers, written to a link and read back.
      const state = { at: 'results', question: null, skipped: [], list: null, ...input }
      const back = U.decodeStart(U.encodeStart(state))
      if (!same(back.answers, input.answers) || !same(back.order, input.order) || back.mode !== mode) {
        fail(`answers changed when written to a link: ${U.encodeStart(state)}`)
      }
      runs++
    }
    for (const s of facts.schools) {
      for (const slug of checkResult(facts, targetedInput(s, mode), `${mode}, answers for ${s.slug}`)) reached.add(slug)
    }
    const never = facts.schools.filter((s) => !reached.has(s.slug))
    if (never.length) fail(`${mode} never lists: ${never.map((s) => s.slug).join(', ')}`)
  }

  // Each school, given answers that suit it, must be on a list itself.
  for (const s of facts.schools) {
    const r = M.matchSchools(facts, targetedInput(s, 'quick', 'clubs'))
    if (!r.fits.some((x) => x.slug === s.slug)) {
      fail(`${s.slug} is left out by answers built to suit it (${JSON.stringify(r.leftOut.find((x) => x.school.slug === s.slug)?.reason)})`)
    }
  }

  // A new school needs no change to the wizard: facts alone must put it on a list.
  const invented = {
    ...sources[0],
    slug: 'invented-school', name: 'Invented School', city: 'Charlotte', area: 'west',
    cells: { ...sources[0].cells, 'faith-tradition': null, 'us-organizations': '200', 'tuition-upper': '$9,000', 'd1-commits-2426': '90' },
    stem: { robotics: true, clubs: 40, courses: 40, asOf: '2026-12-29' },
  }
  const world = buildFacts([...sources, invented])
  const reached = new Set()
  const rnd = seeded(15)
  for (let i = 0; i < 300; i++) for (const slug of checkResult(world, randomInput(rnd, 'thorough'), 'with an invented school')) reached.add(slug)
  if (!reached.has('invented-school')) fail('an invented fifteenth school never reaches a list')
}

/* ----------------------------------------------------------- broken links -- */

for (const hash of [
  '', '#', '#/', '#/school/cannon', '#sports', '#v=1', '#v=2&mode=quick&at=grade', '#v=1&mode=fast&at=grade',
  '#v=1&mode=quick&at=nowhere', '#v=1&mode=quick&at=size', '#%E0%A4%A', '#v=1&mode=quick&at=%00',
]) {
  if (U.decodeStart(hash).at !== 'intro') fail(`the broken link "${hash}" does not open the intro`)
}
{
  const s = U.decodeStart('#v=1&mode=quick&at=results&grade=upper&faith=maybe&size=small&college=very&order=college.nope.clubs&skip=grade.area&list=evil')
  const want = { at: 'results', mode: 'quick', question: null, answers: { grade: 'upper', college: 'very' }, skipped: ['area'], order: ['college'], list: null }
  if (!same(s, want)) fail(`unknown values in a link were not dropped: ${JSON.stringify(s)}`)
}
if (U.encodeStart(U.startRun('quick')).startsWith('#/')) fail('a wizard link starts with "#/", which the old router would read as a page')

/* ----------------------------------------------------------------- report -- */

if (facts) {
  console.log(`check:wizard — ${facts.schools.length} schools, ${runs} sets of answers`)
  console.log('\nDifferent sports offered, each counted once:')
  console.log('  ' + [...facts.schools].sort((a, b) => (b.sports ?? 0) - (a.sports ?? 0)).map((s) => `${s.slug} ${s.sports ?? 'none'}`).join(', '))

  const limits = SW.QUESTIONS.find((q) => q.id === 'budget').values.filter((v) => v !== 'any').map(Number)
  const crossings = []
  for (const s of facts.schools) {
    if (s.price.k == null || s.price.lower == null) continue
    for (const l of limits) {
      if (s.price.k <= l && s.price.lower > l) {
        crossings.push(`  ${s.slug}: kindergarten $${s.price.k.toLocaleString('en-US')} is under $${l.toLocaleString('en-US')} and Lower School $${s.price.lower.toLocaleString('en-US')} is over (kept in, with a note)`)
      }
    }
  }
  if (crossings.length) console.log(`\nPrices that cross a limit inside one grade band:\n${crossings.join('\n')}`)
}

if (problems.length) {
  // A broken rule can fail hundreds of runs the same way; show the first of each kind.
  const kinds = new Map()
  for (const p of problems) {
    const kind = p.split(' — ')[0]
    kinds.set(kind, [...(kinds.get(kind) ?? []), p])
  }
  console.error(`\ncheck:wizard: ${problems.length} problem(s)`)
  for (const all of kinds.values()) console.error(`  ✗ ${all[0]}${all.length > 1 ? `\n      (and ${all.length - 1} more like it)` : ''}`)
  process.exit(1)
}
console.log('\nOK')
