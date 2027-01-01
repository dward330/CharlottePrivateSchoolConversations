#!/usr/bin/env node
/**
 * check:wizard — the Start Here wizard (plan `startherewizard`) must be able to
 * recommend every school, from facts that match the school pages. Chained into
 * `npm run build`.
 *
 * It runs the app's own matching code (src/lib/startMatch.ts) on the app's own data,
 * gathered by the same src/lib/startSources.ts the page uses. Only the four
 * registries that call import.meta.glob are read file by file here.
 *
 * Fails (exit 1) unless:
 *   - Quick asks 11 questions and Thorough 22, both ending with the ordering step;
 *   - every Compare cell the wizard reads can be parsed (a new spelling throws, and
 *     the message names the school and the row);
 *   - every school is among the first TOP_ROWS of at least one list, in each length, for
 *     some set of answers (a school shown only after "Show more" does not count);
 *   - no result has more than 7 lists;
 *   - every school that fits is on each list or named under it with a gap, never both. Close
 *     to home is the exception: it holds only the schools in the chosen area;
 *   - each of the topics that count the most, and NC public universities whenever it is rated,
 *     has a list, or is named as having none, with every school that fits and its gap;
 *   - every subject in src/data/courseSubjects.ts cites a course row that exists in that
 *     division and is offered this year, and quotes its description exactly; every school
 *     has a row there;
 *   - more courses, subjects or departments never lower a school's range-of-courses score;
 *   - the college groups are weighted in the user's order, their sizes match the text that
 *     explains the list, and no college tag says zero unless it is the only one;
 *   - the adjusted NC admit rate is fair: a school with 2 of 2 admitted at UNC-Chapel Hill
 *     and nothing else is not near the top, and one whose rates are all average gets the
 *     typical figure, wherever its students applied;
 *   - a topic about high school results leaves the fit of a school that ends at grade 8
 *     unchanged, and such a school has no fit, and is last, when nothing else was rated;
 *   - the Lowest tuition list is there exactly when a parent did not say "No limit", or when
 *     it would be the only list;
 *   - "Medium or larger" treats medium and large schools the same;
 *   - a learning support answer in a link from before 2026-12-30 still reads;
 *   - a kindergartner and a child in grades 1 to 5 are each matched on their own price: no
 *     school over the limit fits, except through the half-day or parish note, and a kindergarten
 *     match says when grade 1 costs more than the limit;
 *   - "grade=lower", in links from before 2027-01-01, still reads, keeps its old rule (a school
 *     whose kindergarten price fits stays in, with a note), and is never offered as an answer;
 *   - Next keeps every answer, Clear takes back one answer and moves nowhere, and a cleared
 *     question is not a skipped one;
 *   - a club count that covers only Upper School is marked as later for every younger child, and a
 *     sports count is for a child below Middle School;
 *   - after-school care that reaches the last grade of an age group counts as full coverage;
 *   - every score is from 0 to 1, and no school is both listed and left out;
 *   - every school has a STEM row whose counts equal its record in
 *     source-material/student-clubs/_stem/;
 *   - `numbers` agrees with its School at a Glance cells, `ratioOf` included, `gradeSpan`
 *     with the has* flags, and each `serves` / `onlyFor` / `halfDay` marker with its band label;
 *     a school with a price for kindergarten alone has one marked `k` or `tk-k`;
 *   - every row of src/data/startDetails.ts agrees with the card or Compare note it restates:
 *     each age group's closing hour and last grade with the After School card's coverage rows,
 *     an earlier Friday close, whether aid starts only at kindergarten, whose share the aid
 *     figure is, whether a college list is of acceptances, a camp list from a past summer,
 *     and a bus on a fee list;
 *   - no list has a school at which nothing was found, and no row lacks its headline;
 *   - the five fill colors clear 4.5:1 against white, read from src/index.css;
 *   - answers survive being written to a link and read back, and a broken link
 *     opens the intro;
 *   - an invented extra school, passed in as facts only, reaches the top of a list.
 *
 * Prints, without failing: how many sports each school offers, each school's course, subject
 * and department counts, the Middle School rows no subject cites, the best-fitting constant
 * for the NC admit rates, and each school whose price crosses a tuition limit inside one
 * grade band.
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
const { buildFacts, adjustedAdmitRates, NC_PRIOR, parseQuantity, parseShare, parseCourses, parseClock, parsePrice } = await imp('src/lib/startFacts.ts')
const { sourceFor, courseRows } = await imp('src/lib/startSources.ts')
const M = await imp('src/lib/startMatch.ts')
const U = await imp('src/lib/startUrl.ts')
const { BRANDS } = await imp('src/data/brands.ts')
const { STEM_PROGRAMS } = await imp('src/data/stemPrograms.ts')
const CS = await imp('src/data/courseSubjects.ts')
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
const college = {}
for (const { slug } of manifest.schools) {
  glance[slug] = await moduleOf('schoolGlance', slug, 'numbers')
  sports[slug] = await moduleOf('sportsPrograms', slug, 'offered')
  transport[slug] = await moduleOf('transportation', slug, 'compare')
  college[slug] = await moduleOf('collegeSupportPrograms', slug, 'ncAdmissions')
}
const readers = {
  glance: (s) => glance[s],
  offered: (s) => sports[s]?.offered,
  transportation: (s) => transport[s],
  college: (s) => college[s],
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

for (const [mode, want] of [['quick', 11], ['thorough', 22]]) {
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
  const namesK = (b) => /(^|\W)k(\b|–)|\bkindergarten/i.test(b.label.replace(/junior k(indergarten)?|transitional k(indergarten)?|pre-?k/gi, ''))
  for (const b of bands) {
    const tk = /\b(jk|tk|pre-?k|preschool|junior k|transitional k|early childhood)/i.test(b.label)
    const k = namesK(b)
    if (b.serves === 'tk' && !tk) fail(`${slug}: tuition band "${b.label}" is marked for the year before kindergarten`)
    if (b.serves === 'k' && !k) fail(`${slug}: tuition band "${b.label}" is marked for kindergarten`)
    if (b.serves === 'tk-k' && !tk) fail(`${slug}: tuition band "${b.label}" is marked for TK and kindergarten`)
    if ((b.halfDay === true) !== /half-day|8:30–12:00/i.test(b.label)) fail(`${slug}: tuition band "${b.label}" ${b.halfDay ? 'is' : 'is not'} marked as a half day`)
    if ((b.serves === 'grade5') !== /(^|[\s(])5(th)?–/.test(b.label)) fail(`${slug}: tuition band "${b.label}" ${b.serves === 'grade5' ? 'is' : 'is not'} marked as the price for grade 5`)
    if (b.onlyFor === 'catholic-parish' && !/participating catholic/i.test(b.label)) {
      fail(`${slug}: tuition band "${b.label}" is marked for Catholic parish families`)
    }
  }
  // A price for kindergarten alone: its label names no numbered grade, once any clock times are out.
  const kindergartenOnly = bands.filter((b) => namesK(b) && !/\d/.test(b.label.replace(/\(?\d{1,2}:\d\d.*/, '')))
  const marked = (year) => bands.filter((b) => b.serves === year || b.serves === 'tk-k').length
  const teachesTk = brand.hasLowerGrades !== false && brand.hasTk !== false
  if (teachesTk && marked('tk') !== 1) fail(`${slug}: ${marked('tk')} tuition bands are marked as the price for the year before kindergarten, expected 1`)
  if (!teachesTk && marked('tk') !== 0) fail(`${slug}: a tuition band is marked for the year before kindergarten, which it does not teach`)
  if (kindergartenOnly.length && marked('k') === 0) {
    const labels = kindergartenOnly.map((b) => `"${b.label}"`).join(', ')
    fail(`${slug}: no tuition band is marked serves: 'k' or 'tk-k', but these are for kindergarten alone: ${labels}`)
  }
  if (marked('k') > 1) fail(`${slug}: ${marked('k')} tuition bands are marked for kindergarten`)
}

/* ----------------------------------------- what a Compare cell says in its note -- */

const noteOf = (key, slug) => VALUE_METRICS.find((m) => m.key === key)?.quals?.[slug]?.text ?? ''
const cellOf = (key, slug) => VALUE_METRICS.find((m) => m.key === key)?.values[slug] ?? null

/** The grades in each age group of the wizard's first question; -1 is any year before kindergarten. */
const CARE_GRADES = { tk: [-1], lower: [0, 1, 2, 3, 4, 5], middle: [6, 7, 8], upper: [9, 10, 11, 12] }

/** Every grade a label names: "TK & Kindergarten", "Grades 1–4", "PS–4th". */
function gradesNamed(text) {
  const grade = (x) => (/^(jrk|jk|tk|ps)$/i.test(x) ? -1 : /^k$/i.test(x) ? 0 : Number(x))
  const one = String.raw`(JrK|JK|TK|PS|K|\d{1,2})`
  const found = new Set()
  const rest = text
    .replace(/\d{1,2}:\d\d/g, '')
    .replace(/junior kindergarten|early preschool|pre-primary|\bprimary\b|preschool/gi, 'JK')
    .replace(/kindergarten/gi, 'K')
    .replace(/\b(grades?|gr)\s+/gi, '')
    .replace(/(\d)(st|nd|rd|th)\b/g, '$1')
    .replace(new RegExp(String.raw`\b${one}\s*–\s*${one}\b`, 'gi'), (_, a, b) => {
      for (let g = grade(a); g <= grade(b); g++) found.add(g)
      return ''
    })
  for (const m of rest.matchAll(new RegExp(String.raw`\b${one}\b`, 'gi'))) found.add(grade(m[1]))
  return [...found]
}

/** The hour care ends for each grade, read from the After School card's coverage rows. A row
 *  that prints no closing hour of its own ends at the hour Compare gives. */
function careByGrade(slug, rows, pickup) {
  const bands = financialAidReport(slug)?.sections.find((s) => s.id === 'fa-tuition')?.bands ?? []
  const middleFrom = bands.some((b) => b.serves === 'grade5') ? 5 : 6
  const byGrade = new Map()
  for (const row of rows) {
    if (row.uncovered || /^(mornings|half days|early-dismissal)/i.test(row.division)) continue
    let grades = gradesNamed(row.division)
    if (!grades.length) grades = gradesNamed(row.dismissal ?? '')
    if (!grades.length && /^middle school$/i.test(row.division)) grades = [5, 6, 7, 8].filter((g) => g >= middleFrom)
    if (!grades.length) fail(`${slug}: cannot tell which grades the After School row "${row.division}" covers`)
    const closes =
      row.tiers?.at(-1)?.until ??
      /(?:–|\bto )(\d{1,2}:\d\d)/.exec(row.flatLabel ?? '')?.[1] ??
      /\bby (\d{1,2}:\d\d)/.exec(row.dismissal ?? '')?.[1]
    const minutes = parseClock(closes ? `${closes} PM` : pickup)
    for (const g of grades) byGrade.set(g, Math.max(minutes, byGrade.get(g) ?? 0))
  }
  return byGrade
}

/** One age group's hours in the shape startDetails.ts uses. */
function careFor(byGrade, grades) {
  const clock = (m) => `${Math.floor(m / 60) - 12}:${String(m % 60).padStart(2, '0')} PM`
  const hours = grades.map((g) => byGrade.get(g) ?? null)
  const change = hours.findIndex((h) => h !== hours[0])
  if (change === -1) return hours[0] === null ? 'none' : clock(hours[0])
  const later = hours[change]
  if (hours[0] === null || hours.slice(change).some((h) => h !== later)) return `hours the wizard cannot say (${hours.join(', ')})`
  return { until: clock(hours[0]), through: grades[change - 1], ...(later === null ? {} : { then: clock(later) }) }
}

for (const { slug } of manifest.schools) {
  const d = START_DETAILS[slug]
  if (!d) {
    fail(`${slug}: no row in src/data/startDetails.ts`)
    continue
  }
  const { care } = d
  const pickup = cellOf('latest-pickup', slug)
  const pickupNote = noteOf('latest-pickup', slug)
  const file = `src/data/afterSchoolPrograms/${slug}.ts`
  if (!existsSync(at(file))) {
    if (Object.values(care).some((c) => c !== null)) fail(`${slug}: startDetails.ts gives after-school care, and the school has no After School section`)
  } else {
    const { coverage } = Object.values(await imp(file)).find((v) => v && typeof v === 'object' && 'coverage' in v)
    const brand = BRANDS[slug]
    const young = brand.hasLowerGrades !== false
    const taught = { tk: young && brand.hasTk !== false, lower: young, middle: young, upper: brand.hasHighSchool !== false }
    const byGrade = careByGrade(slug, coverage.rows ?? coverage.divisions, pickup)
    for (const age of Object.keys(CARE_GRADES)) {
      let want = taught[age] ? careFor(byGrade, CARE_GRADES[age]) : null
      // An hour from an old page is not used. An age the care leaves out still is.
      if (/archived/i.test(pickupNote) && want !== 'none') want = null
      if (!same(care[age], want)) {
        fail(`${slug}: the After School card gives ${JSON.stringify(want)} for the ${age} age group, and startDetails.ts says ${JSON.stringify(care[age])}`)
      }
    }
    const friday = /(\d{1,2}:\d\d) p\.m\. on Fridays?\b/i.exec(pickupNote)?.[1]
    if ((d.friday ?? null) !== (friday ? `${friday} PM` : null)) {
      fail(`${slug}: the Friday close is ${d.friday ?? 'not set'} in startDetails.ts and ${friday ?? 'not given'} in the Compare note on latest-pickup`)
    }
  }

  // Any sentence on the aid or admissions cards that rules out aid before kindergarten.
  const admissions = `src/data/admissionsPrograms/${slug}.ts`
  const said = JSON.stringify([financialAidReport(slug) ?? null, existsSync(at(admissions)) ? Object.values(await imp(admissions)) : null])
  const noEarlyAid = said.replace(/\*\*/g, '').split(/[.;?]\s|"/).some((s) =>
    /\b(tk|pre-?k|preschool|pre-primary)\b/i.test(s) && /\bnot (offered|eligible|available|for)\b/i.test(s) && /\b(aid|eligible|offered)\b/i.test(s))
  if ((d.aidFrom === 'k') !== noEarlyAid) fail(`${slug}: aidFrom in startDetails.ts and the school's aid text disagree on whether aid starts only at kindergarten`)

  const states = [
    ['aidOf', d.aidOf === 'families', 'pct-aid', /share of families/i, 'the share on aid is of families'],
    ['colleges', d.colleges === 'enrolled', 'bucket-nu75', /matriculation list/i, 'the college list is where graduates enrolled'],
    ['oldCamps', d.oldCamps === true, 'summer-camps', /summer 20(1\d|2[0-4])\b/i, 'the camp list is from a past summer'],
  ]
  // A high school with no Lower School has no tuition-lower note, so read its upper one too.
  states.push(['feesIn', d.feesIn === true, noteOf('tuition-lower', slug) ? 'tuition-lower' : 'tuition-upper', /all-in|plus fees/i, 'its listed price includes fees'])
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

/* -------------------------------------------------------- course subjects -- */

const uncited = []
for (const { slug } of manifest.schools) {
  const claims = CS.COURSE_SUBJECTS[slug]
  if (!claims) {
    fail(`${slug}: no row in src/data/courseSubjects.ts`)
    continue
  }
  const teaches = { lower: BRANDS[slug].hasLowerGrades !== false, middle: BRANDS[slug].hasLowerGrades !== false, upper: BRANDS[slug].hasHighSchool !== false }
  const known = { lower: CS.LOWER_MIDDLE_SUBJECTS, middle: CS.LOWER_MIDDLE_SUBJECTS, upper: CS.UPPER_SUBJECTS }
  for (const level of ['lower', 'middle', 'upper']) {
    const rows = courseRows(slug, level)
    if (claims[level] === null) {
      if (teaches[level]) uncited.push(`  ${slug}: no ${level} subjects (the course card there has ${rows.length} rows)`)
      continue
    }
    if (!teaches[level]) fail(`${slug}: courseSubjects.ts lists ${level} subjects, and the school has no such grades`)
    for (const [subject, { course, quote }] of Object.entries(claims[level])) {
      if (!known[level].includes(subject)) fail(`${slug}: "${subject}" is not one of the ${level} subjects`)
      const titled = rows.filter((r) => r.title === course)
      if ((CS.NOT_COURSES[slug] ?? []).includes(course) && level === 'middle') fail(`${slug}: ${level} subject "${subject}" cites "${course}", which NOT_COURSES says is not a course`)
      if (titled.length && titled.every((r) => /not offered this year/i.test(r.description ?? ''))) {
        fail(`${slug}: ${level} subject "${subject}" cites "${course}", which is marked as not offered this year`)
      }
      if (!titled.length) fail(`${slug}: ${level} subject "${subject}" cites "${course}", which is not a course row there`)
      else if (quote && !titled.some((r) => r.description?.includes(quote))) {
        fail(`${slug}: ${level} subject "${subject}" quotes "${quote}", which is not in the description of "${course}"`)
      }
    }
  }
  const skip = CS.NOT_COURSES[slug] ?? []
  const middle = courseRows(slug, 'middle')
  for (const title of skip) if (!middle.some((r) => r.title === title)) fail(`${slug}: NOT_COURSES names "${title}", which is not a Middle School row`)
  if (claims.middle) {
    const cited = new Set(Object.values(claims.middle).map((x) => x.course))
    const loose = middle.filter((r) => !cited.has(r.title) && !skip.includes(r.title)).map((r) => r.title)
    if (loose.length) uncited.push(`  ${slug}, Middle School: ${loose.join('; ')}`)
  }
}
for (const slug of [...Object.keys(CS.COURSE_SUBJECTS), ...Object.keys(CS.NOT_COURSES)]) {
  if (!manifest.schools.some((s) => s.slug === slug)) fail(`courseSubjects.ts names "${slug}", which is not a school in the app`)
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

/** Checks one result, and returns the schools it recommends: those a list shows before
 *  "Show more". Counting every row would count every school that fits, and then the "every
 *  school is recommended" tests below could never fail. */
function checkResult(world, input, label) {
  const r = M.matchSchools(world, input)
  const say = (msg) => fail(`${msg} — ${label}: ${JSON.stringify(input.answers)}`)
  const seen = new Set()
  const out = new Set(r.leftOut.map((x) => x.school.slug))
  if (r.lists.length > SW.MAX_LISTS || r.lists.length > 7) say(`a result has ${r.lists.length} lists, and the most is 7`)
  if (new Set(r.lists.map((l) => l.id)).size !== r.lists.length) say('a result has the same list twice')
  for (const list of r.lists) {
    if (!list.rows.length) say(`the "${list.id}" list is empty`)
    for (const row of list.rows.slice(0, SW.TOP_ROWS)) seen.add(row.school.slug)
    const on = list.rows.map((x) => x.school.slug)
    const off = list.missing.map((x) => x.school.slug)
    if (new Set([...on, ...off]).size !== on.length + off.length) say(`the "${list.id}" list has one school twice, or both on it and missing from it`)
    if (list.id === 'near') {
      const here = r.fits.filter((s) => s.area === input.answers.area).map((s) => s.slug)
      if (!same([...on].sort(), here.sort())) say('the "near" list is not the schools that fit in the chosen area')
    } else if (!same([...on, ...off].sort(), r.fits.map((s) => s.slug).sort())) {
      say(`the "${list.id}" list and its missing schools are not the schools that fit`)
    }
    if (off.length && !SW.TOPICS.includes(list.id)) say(`the "${list.id}" list leaves out ${off.join(', ')}`)
    for (const { school, gap } of list.missing) {
      if (gap?.topic !== list.id || !gap.why) say(`${school.slug} is missing from the "${list.id}" list with no reason`)
    }
    for (const row of list.rows) {
      if (row.facts.some((f) => !f)) say(`${row.school.slug} has an empty fact on the "${list.id}" list`)
      if (SW.TOPICS.includes(list.id) && !row.headline) say(`${row.school.slug} is on the "${list.id}" list with nothing found`)
      const care = [row.headline, ...row.facts].find((f) => f?.code === 'pickup')
      const age = input.answers.grade && M.divisionOf(input.answers.grade)
      if (care && age && row.school.care[age] === 'none') say(`${row.school.slug} shows after-school hours for an age it has no care for`)
      if (age === 'tk' && row.school.aidFromK && [row.headline, ...row.facts].some((f) => f?.code === 'aid')) {
        say(`${row.school.slug} shows a share on aid for an age it gives no aid`)
      }
      if (!age && [row.headline, ...row.facts].some((f) => f?.code === 'aid' && f.fromK !== row.school.aidFromK)) {
        say(`${row.school.slug} shows its share on aid without saying whether it starts at kindergarten`)
      }
      if (out.has(row.school.slug)) say(`${row.school.slug} is on the "${list.id}" list and also left out`)
      const colleges = row.facts.filter((f) => f?.code in M.COLLEGE_WEIGHTS)
      if (list.id === 'college' && colleges.length && [row.headline, ...colleges].some((f) => f.n === 0)) say(`${row.school.slug} shows a college tag that says zero`)
      if (row.fit && !(row.fit.score >= 0 && row.fit.score <= 1)) say(`${row.school.slug} has a fit of ${row.fit.score}`)
    }
  }
  if (r.fits.length) {
    const ids = r.lists.map((l) => l.id)
    const wantTuition = input.answers.budget !== 'any' || !ids.some((id) => id !== 'tuition')
    if (ids.includes('tuition') !== wantTuition) say(`the Lowest tuition list is ${wantTuition ? 'missing' : 'there, and the parent has no limit'}`)
    const top = M.ratedTopics(input).filter((t, i) => i < SW.MAX_TOPIC_LISTS || t.id === 'ncPublic').map((t) => t.id)
    const told = [...r.lists.map((l) => l.id).filter((id) => SW.TOPICS.includes(id)), ...r.noList.map((x) => x.topic)]
    if (!same([...top].sort(), [...told].sort())) say('a topic has neither a list nor a line saying why, or has both')
    for (const { topic, missing } of r.noList) {
      if (!same(missing.map((x) => x.school.slug).sort(), r.fits.map((s) => s.slug).sort())) say(`"${topic}" has no list, and does not name every school that fits`)
      if (missing.some((x) => x.gap?.topic !== topic || !x.gap.why)) say(`"${topic}" has no list, and a school with no reason`)
    }
  } else if (r.noList.length) say('no school fits, but a topic is named as having no list')
  if (r.fits.length + r.leftOut.length !== world.schools.length) say('a school is neither in nor out')
  if (r.fits.length > 0 && !r.lists.length) say('schools fit, but there is no list')
  return seen
}

/** Every age answer the matching knows: the ones on offer, and the one only old links hold. */
const GRADE = SW.QUESTIONS.find((q) => q.id === 'grade')
const BANDS = [...SW.valuesOf(GRADE), 'lower'].filter((b, i, all) => all.indexOf(b) === i)

const report = []
let runs = 0
if (facts) {
  for (const s of facts.schools) {
    for (const topic of SW.TOPICS) {
      for (const band of [null, ...BANDS]) {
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
      const state = { at: 'results', question: null, skipped: [], list: null, more: i % 2 === 1, ...input }
      const back = U.decodeStart(U.encodeStart(state))
      if (!same(back.answers, input.answers) || !same(back.order, input.order) || back.mode !== mode) {
        fail(`answers changed when written to a link: ${U.encodeStart(state)}`)
      }
      if (back.more !== state.more) fail(`the open list changed when written to a link: ${U.encodeStart(state)}`)
      runs++
    }
    for (const s of facts.schools) {
      for (const slug of checkResult(facts, targetedInput(s, mode), `${mode}, answers for ${s.slug}`)) reached.add(slug)
    }
    // The age answer that only old links hold goes through the same tests.
    for (let i = 0; i < 300; i++) {
      const input = randomInput(rnd, mode)
      checkResult(facts, { ...input, answers: { ...input.answers, grade: 'lower' } }, `${mode} old-link run ${i}`)
    }
    const never = facts.schools.filter((s) => !reached.has(s.slug))
    if (never.length) fail(`${mode} never lists in a top ${SW.TOP_ROWS}: ${never.map((s) => s.slug).join(', ')}`)
  }

  // Each school, given answers that suit it, must be on a list itself.
  for (const s of facts.schools) {
    const r = M.matchSchools(facts, targetedInput(s, 'quick', 'clubs'))
    if (!r.fits.some((x) => x.slug === s.slug)) {
      fail(`${s.slug} is left out by answers built to suit it (${JSON.stringify(r.leftOut.find((x) => x.school.slug === s.slug)?.reason)})`)
    }
  }

  newRules()
  ageRules()
  keptAnswers()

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
  if (!reached.has('invented-school')) fail('an invented fifteenth school never reaches the top of a list')
}

/* ------------------------------------------------- the rules of `wizardtuning` -- */

/** ln of the gamma function (Lanczos), for the beta-binomial fit below. */
function lnGamma(x) {
  const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179, -0.000005395239384953]
  const t = x + 5.5 - (x + 0.5) * Math.log(x + 5.5)
  return -t + Math.log((2.5066282746310005 * g.reduce((sum, c, i) => sum + c / (x + 1 + i), 1.000000000190015)) / x)
}
function lnBeta(a, b) {
  return lnGamma(a) + lnGamma(b) - lnGamma(a + b)
}

/** The pull toward the average that best fits the counts: how much rates really differ between
 *  schools, beyond what small numbers alone would do. */
function bestPrior(counts, averages) {
  let best = { k: 0, fit: -Infinity }
  for (let k = 5; k <= 400; k++) {
    let fit = 0
    for (const list of counts) {
      list.forEach(({ applied: n, accepted: x }, i) => {
        const a = averages[i] * k
        const b = (1 - averages[i]) * k
        fit += lnBeta(x + a, n - x + b) - lnBeta(a, b)
      })
    }
    if (fit > best.fit) best = { k, fit }
  }
  return best.k
}

function newRules() {
  const near = (a, b) => Math.abs(a - b) < 1e-9
  const total = (o) => Object.values(o).reduce((a, b) => a + b, 0)
  const on = (answers, extra = {}) => ({ mode: 'thorough', answers, order: [], ...extra })

  // Range of courses.
  if (!near(total(M.COURSE_WEIGHTS), 1)) fail('COURSE_WEIGHTS does not add to 1')
  for (const s of facts.schools) {
    for (const level of ['middle', 'upper']) {
      const have = s.courseRange[level]
      if (!have) continue
      const before = M.scoreTopic('courses', s, facts, level).score
      for (const key of Object.keys(M.COURSE_WEIGHTS)) {
        const more = { ...s, courseRange: { ...s.courseRange, [level]: { ...have, [key]: have[key] + 1 } } }
        const after = M.scoreTopic('courses', more, facts, level).score
        const atTop = have[key] >= facts.ranges[`${level}Courses`][key].max
        if (atTop ? after < before : after <= before) fail(`one more of its ${key} does not raise ${s.slug}'s range-of-courses score in ${level} school`)
      }
    }
  }

  // Colleges: the groups, their sizes and their order.
  const weights = Object.values(M.COLLEGE_WEIGHTS)
  if (!near(total(M.COLLEGE_WEIGHTS), 1)) fail('COLLEGE_WEIGHTS does not add to 1')
  if (!same(Object.keys(M.COLLEGE_WEIGHTS), ['ivy', 'ivyPlus', 'top75', 'lac75', 'power4'])) fail('COLLEGE_WEIGHTS is not in the order the user set')
  if (weights.some((w, i) => i > 0 && w >= weights[i - 1])) fail('COLLEGE_WEIGHTS does not fall from the first group to the last')
  const how = JSON.parse(readFileSync(at('src/locales/en.json'), 'utf8')).wizard.topic.college.how
  for (const [code, of, words] of [
    ['ivy', 8, 'eight Ivy League'], ['ivyPlus', 17, '17 “Ivy Plus”'], ['top75', 75, 'top 75 national universities'],
    ['lac75', 75, 'top 75 liberal arts colleges'], ['power4', 68, '68 Power 4'],
  ]) {
    if (!how.includes(words)) fail(`the text above the college list no longer says "${words}"`)
    for (const s of facts.schools) if (s[code] && s[code].of !== of) fail(`${s.slug}: its ${code} cell is out of ${s[code].of}, and the text above the college list says ${of}`)
  }

  // Trips abroad: the text above the list says how many school years the records cover.
  const tripYears = VALUE_METRICS.find((m) => m.key === 'travel-countries')
  const years = Object.values(tripYears.subs).map((t) => parseInt(t, 10))
  const word = (n) => ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n]
  const span = `${word(Math.min(...years))} to ${word(Math.max(...years))} school years`
  const travelHow = JSON.parse(readFileSync(at('src/locales/en.json'), 'utf8')).wizard.topic.travel.how
  if (!travelHow.includes(span)) fail(`the trip records cover ${span}, and the text above the trips list does not say so`)

  // NC public universities.
  const counts = facts.schools.flatMap((s) => (s.ncPublic ? [s.ncPublic.universities] : []))
  const nc = adjustedAdmitRates(counts)
  if (!near(nc.weights.reduce((a, b) => a + b, 0), 1)) fail('the weights of the NC universities do not add to 1')
  if (!near(nc.typical, facts.ncPublic.typical)) fail('the typical NC admit rate is not the one the lists use')
  const names = counts[0].map((u) => u.name)
  for (const applied of [[100, 0, 0, 0, 0, 0], [0, 0, 0, 500, 0, 0], [3, 1, 4, 1, 5, 9], [0, 0, 0, 0, 0, 0]]) {
    const list = names.map((name, i) => ({ name, applied: applied[i], accepted: applied[i] * nc.averages[i] }))
    if (!near(nc.rate(list), nc.typical)) fail(`a school with average rates and applicants ${applied.join('/')} is adjusted to ${nc.rate(list)}, not the typical ${nc.typical}`)
  }
  const tiny = {
    ...sources.find((s) => s.ncPublic),
    slug: 'two-of-two', name: 'Two of Two',
    ncPublic: { term: facts.ncPublic.to, universities: names.map((name) => ({ name, applied: name === 'UNC-Chapel Hill' ? 2 : 0, accepted: name === 'UNC-Chapel Hill' ? 2 : 0 })) },
  }
  const ncList = M.matchSchools(buildFacts([...sources, tiny]), on({ grade: 'upper', ncPublic: 'some' })).lists.find((l) => l.id === 'ncPublic')
  const place = ncList.rows.findIndex((r) => r.school.slug === 'two-of-two')
  if (place === -1) fail('a school with 2 of 2 admitted is not on the NC list')
  else if (place < 5) fail(`a school with 2 of 2 admitted at UNC-Chapel Hill and nothing else is number ${place + 1} on the NC list`)

  // A school that ends at grade 8 is not judged on high school results.
  const HIGH_SCHOOL = ['college', 'ncPublic', 'advanced', 'pipeline', 'courses']
  const k8 = facts.schools.filter((s) => !s.hasHighSchool)
  if (!k8.length) fail('no school ends at grade 8, so the rules for one were not tested')
  const overall = (answers) => M.matchSchools(facts, on(answers)).lists.find((l) => l.id === 'overall')?.rows ?? []
  for (const s of k8) {
    const fitOf = (answers) => overall(answers).find((r) => r.school.slug === s.slug)?.fit?.score
    for (const base of [{ classes: 'very' }, { grade: 'lower', arts: 'some', area: s.area }, { grade: 'middle', clubs: 'very', size: 'small', area: 'south' }]) {
      for (const topic of HIGH_SCHOOL) {
        if (topic === 'courses' && base.grade) continue
        if (fitOf({ ...base, [topic]: 'very' }) !== fitOf(base)) fail(`rating ${topic} changes the fit of ${s.slug}, which ends at grade 8`)
      }
    }
    for (const level of ['lower', 'middle']) {
      if (s.courseRange[level] && M.scoreTopic('courses', s, facts, level).notCounted) fail(`${s.slug}: its ${level} courses are not counted, and it teaches those grades`)
    }
  }
  for (const topic of HIGH_SCHOOL) {
    for (const area of [undefined, ...k8.map((s) => s.area)]) {
      const rows = overall({ [topic]: 'very', ...(area ? { area } : {}) })
      const tail = rows.slice(-k8.length)
      if (tail.some((r) => r.school.hasHighSchool || r.fit !== null)) {
        fail(`with only ${topic} rated${area ? ' and an area chosen' : ''}, a school that ends at grade 8 has a fit or is not last`)
      }
      if (rows.slice(0, -k8.length).some((r) => r.fit === null)) fail(`with only ${topic} rated, a high school has no fit`)
    }
  }

  // Size.
  const [small, medium, large] = [300, 900, 1500].map((students) => M.sizeScore({ students }, 'mediumUp'))
  if (!(medium === large && small < medium)) fail(`"Medium or larger" scores a small, medium and large school ${small}, ${medium} and ${large}`)

  // Links shared before the learning support question changed.
  for (const [old, now] of [['yes', 'very'], ['maybe', 'some'], ['no', 'not']]) {
    const read = U.decodeStart(`#v=1&mode=thorough&at=results&support=${old}`).answers.support
    if (read !== now) fail(`"support=${old}" in an old link reads as ${read}, not ${now}`)
  }

  report.push(`\nCourses / subjects / departments (Middle School: subject areas):`)
  const three = (r) => (r ? `${r.courses} / ${r.subjects} / ${r.departments}` : 'none')
  for (const s of facts.schools) {
    report.push(`  ${s.slug}: Lower ${s.courseRange.lower ? `${s.courseRange.lower.subjects} subjects` : 'none'}, Middle ${three(s.courseRange.middle)}, Upper ${three(s.courseRange.upper)}`)
  }
  report.push(`\nThe NC admit rates are pulled toward the average by ${NC_PRIOR} applicants; the best fit to today's counts is ${bestPrior(counts, nc.averages)}.`)
}

/* ------------------------------------------------- the rules of `wizardreview` -- */

/** Kindergarten and grades 1 to 5 are two answers, each with its own price, care and wording. */
function ageRules() {
  const limits = SW.QUESTIONS.find((q) => q.id === 'budget').values.filter((v) => v !== 'any')
  const on = (answers) => M.matchSchools(facts, { mode: 'quick', answers: { college: 'very', ...answers }, order: [] })
  const noteIn = (r, slug) => r.lists.find((l) => l.id === 'overall')?.rows.find((x) => x.school.slug === slug)?.note ?? null

  for (const budget of limits) {
    const limit = Number(budget)
    for (const grade of ['k', 'g1to5']) {
      const r = on({ grade, budget })
      for (const s of r.fits) {
        const price = grade === 'k' ? (s.price.k ?? s.price.lower) : s.price.lower
        const note = noteIn(r, s.slug)
        if (price > limit && !['halfDayFits', 'parishPrice'].includes(note?.code)) {
          fail(`${s.slug} fits a $${budget} limit for ${grade}, and its price there is $${price}`)
        }
        const warns = note?.code === 'grade1Over'
        const shouldWarn = grade === 'k' && s.price.k != null && s.price.k <= limit && s.price.lower > limit
        if (warns !== shouldWarn) fail(`${s.slug}: a ${grade} match at $${budget} ${warns ? 'warns' : 'does not warn'} that grade 1 costs more than the limit`)
      }
    }
  }

  // Links shared before kindergarten was its own answer.
  if (SW.valuesOf(GRADE).includes('lower')) fail('the old "lower" age answer is offered as a tile')
  const old = U.decodeStart('#v=1&mode=quick&at=results&grade=lower&budget=25000&college=very')
  if (old.answers?.grade !== 'lower') fail('"grade=lower" in an old link is dropped')
  // The schools whose kindergarten price fits $25,000 and whose Lower School price does not.
  const between = facts.schools.filter((s) => s.price.k != null && s.price.k <= 25000 && s.price.lower > 25000)
  if (!between.length) fail('no kindergarten price crosses $25,000 now, so the old-link rule is untested: pick another limit')
  const was = on({ grade: 'lower', budget: '25000' })
  for (const s of between) {
    if (noteIn(was, s.slug)?.code !== 'kindergartenFits') fail(`${s.slug} no longer stays in, with its kindergarten note, on an old "grade=lower" link at $25,000`)
  }

  // Counts that only matter later say so.
  for (const s of facts.schools) {
    for (const band of [null, ...BANDS]) {
      const age = band ?? 'no age'
      const [clubs] = M.scoreTopic('clubs', s, facts, band).facts
      if (clubs && clubs.later !== (s.clubsUpperOnly && band !== null && band !== 'upper')) fail(`${s.slug}: its club count is ${clubs.later ? '' : 'not '}marked as later for ${age}`)
      const [sports] = M.scoreTopic('sportsChoice', s, facts, band).facts
      if (sports && sports.later !== ['tk', 'k', 'g1to5', 'lower'].includes(band)) fail(`${s.slug}: its sports count is ${sports.later ? '' : 'not '}marked as later for ${age}`)
    }
  }

  // Care: never more than full coverage, and no limit named that the age group never meets.
  const lastGrade = { tk: -1, k: 0, g1to5: 5, lower: 5, middle: 8, upper: 12 }
  for (const s of facts.schools) {
    for (const band of BANDS) {
      const division = M.divisionOf(band)
      const care = s.care[division]
      if (care === null || care === 'none') continue
      const { score, facts: [fact] } = M.scoreTopic('aftercare', s, facts, band)
      if (fact.through !== null && fact.through >= lastGrade[band]) fail(`${s.slug}: after-school care for ${band} is limited to grade ${fact.through}, and that is the whole age group`)
      const whole = { ...s, care: { ...s.care, [division]: { ...care, through: null, then: null } } }
      const full = M.scoreTopic('aftercare', whole, facts, band).score
      if (score > full) fail(`${s.slug}: after-school care scores ${score} for ${band}, more than full coverage (${full})`)
      if (care.through !== null && care.through >= lastGrade[band] && score !== full) fail(`${s.slug}: after-school care covers all of ${band} and scores ${score}, not ${full}`)
    }
  }
}

/** Going back to an answered question and on again must not lose the answer. */
function keptAnswers() {
  for (const mode of ['quick', 'thorough']) {
    const asked = SW.questionsFor(mode)
    let state = U.startRun(mode)
    for (const q of asked) state = U.answerQuestion(state, q.id, SW.valuesOf(q)[0])
    const order = M.ratedTopics(state).map((t) => t.id)
    state = { ...state, order }
    asked.forEach((q, i) => {
      const here = U.goTo(state, i)
      const next = U.decodeStart(U.encodeStart(U.goTo(here, U.stepIndex(here) + 1)))
      if (!same(next.answers, state.answers) || !same(next.order, order) || next.skipped.length) fail(`${mode}: Next on "${q.id}" loses an answer`)
      if (q.kind === 'rank') return
      const cleared = U.clearAnswer(here, q.id)
      const { [q.id]: gone, ...rest } = state.answers
      if (!gone || !same(cleared.answers, rest)) fail(`${mode}: Clear on "${q.id}" does not take back exactly that answer`)
      if (cleared.at !== 'question' || cleared.question !== q.id) fail(`${mode}: Clear on "${q.id}" moves to another step`)
      if (cleared.skipped.length) fail(`${mode}: Clear on "${q.id}" marks a question as skipped`)
      if (!same(cleared.order, order.filter((t) => t !== q.id))) fail(`${mode}: Clear on "${q.id}" leaves the wrong order`)
    })
  }
}

/* ----------------------------------------------------------- broken links -- */

for (const hash of [
  '', '#', '#/', '#/school/cannon', '#sports', '#v=1', '#v=2&mode=quick&at=grade', '#v=1&mode=fast&at=grade',
  '#v=1&mode=quick&at=nowhere', '#v=1&mode=quick&at=size', '#%E0%A4%A', '#v=1&mode=quick&at=%00',
]) {
  if (U.decodeStart(hash).at !== 'intro') fail(`the broken link "${hash}" does not open the intro`)
}
{
  const s = U.decodeStart('#v=1&mode=quick&at=results&grade=upper&faith=maybe&size=small&college=very&order=college.nope.clubs&skip=grade.area&list=evil&more=yes')
  const want = { at: 'results', mode: 'quick', question: null, answers: { grade: 'upper', college: 'very' }, skipped: ['area'], order: ['college'], list: null, more: false }
  if (!same(s, want)) fail(`unknown values in a link were not dropped: ${JSON.stringify(s)}`)
}
{
  // The open list belongs to the results. A question never carries it, in a link or on the way there.
  const open = U.decodeStart('#v=1&mode=quick&at=results&grade=upper&more=1')
  if (open.more !== true) fail('"more=1" is dropped from a results link')
  if (U.decodeStart('#v=1&mode=quick&at=faith&grade=upper&more=1').more !== false) fail('"more=1" is kept on a question')
  if (U.encodeStart({ ...open, at: 'question', question: 'faith' }).includes('more')) fail('a question link is written with "more"')
  for (const i of [0, 99]) if (U.goTo(open, i).more !== false) fail(`moving to step ${i} keeps the list open`)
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
        crossings.push(`  ${s.slug}: kindergarten $${s.price.k.toLocaleString('en-US')} is under $${l.toLocaleString('en-US')} and Lower School $${s.price.lower.toLocaleString('en-US')} is over (in for kindergarten, with a note; left out for grades 1 to 5)`)
      }
    }
  }
  for (const s of facts.schools) {
    for (const l of limits) {
      if (s.grade5 != null && s.price.lower <= l && s.grade5 > l) {
        crossings.push(`  ${s.slug}: Lower School $${s.price.lower.toLocaleString('en-US')} is under $${l.toLocaleString('en-US')} and grade 5 $${s.grade5.toLocaleString('en-US')} is over (kept in, with a note)`)
      }
    }
  }
  console.log(report.join('\n'))
  if (uncited.length) console.log(`\nCourse rows and divisions behind no subject, for review:\n${uncited.join('\n')}`)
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
