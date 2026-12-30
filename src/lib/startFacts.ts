// The Start Here wizard's school facts: one typed record per school plus the
// roster's smallest and largest values (plan `startherewizard`).
//
// PURE. `buildFacts()` takes plain sources and returns facts; it imports no data
// and no registry, so `npm run check:wizard` can run it under Node on the real
// roster and on an invented school. src/lib/startSources.ts gathers the sources.
//
// COMPARE CELLS ARE DISPLAY TEXT ("≥21", "~45–50", "14 AP + 13 AT"). parseQuantity()
// and its siblings read them, and THROW on text they do not know. A misread cell
// must stop the build, never become a silent 0.

import type { GradeFrom, SchoolArea } from '../data/brands.ts'
import type { Care, StartDetails } from '../data/startDetails.ts'
import type { StemProgram } from '../data/stemPrograms.ts'

/** A number as the school states it: exact, a minimum, or an estimate (maybe a range). */
export type Quantity = { how: 'exact' | 'atLeast' | 'about'; n: number; to?: number }

/** A counted group inside the advanced-course cell: 14 AP, 13 AT. */
export type CourseCount = { n: number; type: string }

/** How wide a school's course list is in one division. */
export type CourseRange = {
  courses: number
  subjects: number
  /** Upper School: departments, as Compare counts them. Middle School: subject areas. */
  departments: number
}

export type NcUniversityCount = { name: string; applied: number; accepted: number }

export type SchoolSource = {
  slug: string
  name: string
  city: string
  area: SchoolArea
  gradeSpan: { from: GradeFrom; to: 8 | 12 }
  hasTk: boolean
  hasLowerGrades: boolean
  hasHighSchool: boolean
  /** Raw English Compare cells, by row key. */
  cells: Record<string, string | null>
  /** The published tuition bands. Only the marked ones matter here. */
  bands: readonly { amount: number; serves?: 'tk' | 'k' | 'tk-k' | 'grade5'; onlyFor?: 'catholic-parish'; halfDay?: true }[]
  numbers: {
    students: number
    perTeacher: number | null
    perTeacherRange?: { from: number; to: number }
    perTeacherMiddle?: number
    ratioOf?: 'faculty' | 'instructor'
  }
  /** Different sports, each counted once; null when the school has no sports list. */
  sports: number | null
  /** Art forms with a claim in artsMatrix.ts; null when they are not counted yet. */
  arts: number | null
  /** Different subjects taught, by division (src/data/courseSubjects.ts); null when there is
   *  no such division or no subject list. The Upper School course and department counts are
   *  Compare cells. */
  subjects: { lower: number | null; middle: CourseRange | null; upper: number | null }
  /** The state's admit counts, over the five fall terms that end with `term`. */
  ncPublic: { term: number; universities: NcUniversityCount[] } | null
  /** Clubs in the catalog. Used only when the school has no Compare club count. */
  catalogClubs: number | null
  /** Support services that read "Included"; null when the area is not researched. */
  support: number | null
  bus: boolean
  stem: StemProgram | undefined
  details: StartDetails | undefined
}

/** After-school care for one age group: minutes after midnight, and the grades it covers.
 *  `friday` is set when Friday ends earlier. */
export type CareHours = { until: number; through: number | null; then: number | null; friday: number | null } | 'none' | null

export type SchoolFacts = {
  slug: string
  name: string
  city: string
  area: SchoolArea
  gradeSpan: { from: GradeFrom; to: 8 | 12 }
  hasTk: boolean
  hasLowerGrades: boolean
  hasHighSchool: boolean
  faithBased: boolean
  /** Listed yearly tuition. `lower` is the last Lower School grade, `k` kindergarten. */
  price: { tk: number | null; k: number | null; lower: number | null; middle: number | null; upper: number | null }
  /** The listed prices include the school's required fees. */
  priceWithFees: boolean
  /** The cheapest half-day program before kindergarten. Never called the school's price. */
  halfDay: number | null
  /** Grade 5, when Lower School ends at grade 4 and grade 5 costs something else. */
  grade5: number | null
  /** A lower price that only some families pay. */
  restricted: { who: 'catholic-parish'; amount: number } | null
  students: number
  perTeacher: number | null
  perTeacherRange: { from: number; to: number } | null
  perTeacherMiddle: number | null
  /** Who the ratio counts. */
  ratioOf: 'teacher' | 'faculty' | 'instructor'
  /** What the five college counts below are drawn from. */
  collegeList: 'accepted' | 'enrolled'
  ivy: Share | null
  ivyPlus: Share | null
  top75: Share | null
  lac75: Share | null
  /** Colleges in the Power 4 conferences. (`p4` below counts committed athletes.) */
  power4: Share | null
  courseRange: { lower: Pick<CourseRange, 'subjects'> | null; middle: CourseRange | null; upper: CourseRange | null }
  ncPublic: {
    universities: NcUniversityCount[]
    applied: number
    accepted: number
    /** The rate that orders the list: see adjustedAdmitRates(). */
    adjusted: number
  } | null
  advanced: { total: number; parts: CourseCount[] } | null
  d1: number | null
  p4: number | null
  sports: number | null
  arts: number | null
  clubs: Quantity | null
  /** The club count covers the Upper School only (every high school's does). */
  clubsUpperOnly: boolean
  countries: Quantity | null
  care: { tk: CareHours; lower: CareHours; middle: CareHours; upper: CareHours }
  camps: Quantity | null
  aid: Quantity | null
  aidOf: 'students' | 'families'
  /** No financial aid for the years before kindergarten. */
  aidFromK: boolean
  support: number | null
  bus: boolean
  /** A bus on the school's fee list, when its routes are not researched. */
  busFrom: string | null
  stem: StemProgram
}

export type Range = { min: number; max: number }
/** A count out of a fixed list, such as 43 of the top 75. */
export type Share = { n: number; of: number }

export type WizardFacts = {
  schools: SchoolFacts[]
  /** The adjusted admit rate a school gets when its own rates are all average, and the fall
   *  terms the counts cover. Null when no school has the state's counts. */
  ncPublic: { typical: number; from: number; to: number } | null
  /** Each scale's smallest and largest value on the roster today. Never typed. */
  ranges: {
    perTeacher: Range
    advanced: Range
    d1: Range
    p4: Range
    sports: Range
    arts: Range
    clubs: Range
    countries: Range
    camps: Range
    aid: Range
    support: Range
    stemClubs: Range
    stemCourses: Range
    lowerCourses: Pick<Record<keyof CourseRange, Range>, 'subjects'>
    middleCourses: Record<keyof CourseRange, Range>
    upperCourses: Record<keyof CourseRange, Range>
  }
}

/* ----------------------------------------------------------- cell parsers -- */

const NUM = String.raw`(\d{1,3}(?:,\d{3})+|\d+)`
const num = (s: string) => Number(s.replace(/,/g, ''))

/** "61", "≥21", "~5", "~45–50", and with `percent` "24%", "~21%". */
export function parseQuantity(text: string, percent = false): Quantity {
  const m = new RegExp(`^(≥|~)?${NUM}(?:–${NUM})?(%)?$`).exec(text.trim())
  if (!m || (m[4] !== undefined) !== percent || (m[1] === '≥' && m[3] !== undefined)) {
    throw new Error(`cannot read "${text}" as a ${percent ? 'percentage' : 'count'}`)
  }
  const n = num(m[2])
  const to = m[3] === undefined ? undefined : num(m[3])
  if (to !== undefined && to <= n) throw new Error(`cannot read "${text}": the range does not rise`)
  const how = m[1] === '≥' ? 'atLeast' : m[1] === '~' || to !== undefined ? 'about' : 'exact'
  return to === undefined ? { how, n } : { how, n, to }
}

/** "43 / 75" */
export function parseShare(text: string): Share {
  const m = /^(\d+) \/ (\d+)$/.exec(text.trim())
  if (!m || Number(m[2]) === 0 || Number(m[1]) > Number(m[2])) throw new Error(`cannot read "${text}" as "n / total"`)
  return { n: Number(m[1]), of: Number(m[2]) }
}

/** The kinds of course the advanced-course cell may name. Each has a `wizard.courseType.*` key. */
export const COURSE_TYPES = ['AP', 'AT', 'IB'] as const

/** "14 AP + 13 AT", "24 AP subjects", "26 AP" */
export function parseCourses(text: string): { total: number; parts: CourseCount[] } {
  const parts = text.split('+').map((p) => {
    const m = /^\s*(\d+) ([A-Z]+)(?: subjects)?\s*$/.exec(p)
    if (!m || !(COURSE_TYPES as readonly string[]).includes(m[2])) {
      throw new Error(`cannot read "${text}" as advanced courses`)
    }
    return { n: Number(m[1]), type: m[2] }
  })
  return { total: parts.reduce((sum, p) => sum + p.n, 0), parts }
}

/** "6:00 PM" → 1080 */
export function parseClock(text: string): number {
  const m = /^(1[0-2]|[1-9]):([0-5]\d) (AM|PM)$/.exec(text.trim())
  if (!m) throw new Error(`cannot read "${text}" as a time`)
  return (Number(m[1]) % 12) * 60 + Number(m[2]) + (m[3] === 'PM' ? 720 : 0)
}

/** "$26,080" */
export function parsePrice(text: string): number {
  const m = new RegExp(String.raw`^\$${NUM}$`).exec(text.trim())
  if (!m) throw new Error(`cannot read "${text}" as a price`)
  return num(m[1])
}

/** One age group's care, with its hours read as minutes. */
export function readCare(care: Care, fridayClose?: string): CareHours {
  if (care === null || care === 'none') return care
  const friday = fridayClose ? parseClock(fridayClose) : null
  if (typeof care === 'string') return { until: parseClock(care), through: null, then: null, friday }
  return { until: parseClock(care.until), through: care.through, then: care.then ? parseClock(care.then) : null, friday }
}

/* ------------------------------------------------- NC admit rates, made fair -- */

/**
 * The strength of the pull toward the average, in applicants. It is as if each school also
 * had 50 applicants to each university, admitted at the average rate.
 *
 * MEASURED, NOT PICKED: 50 is the best fit of a beta-binomial model to the 72 pairs of school
 * and university in the Fall 2022 to 2026 counts (2026-12-30). 30 to 80 fit almost as well,
 * and `npm run check:wizard` prints the best fit for today's counts beside it.
 */
export const NC_PRIOR = 50

/**
 * Admit rates that can be compared between schools (plan `wizardtuning`). The plain pooled
 * rate cannot, for two reasons, and each gets a standard step:
 *
 *   SMALL NUMBERS. Two of two is 100% and proves little. Each rate moves toward the average
 *   for that university, and moves less the more applicants there were (empirical Bayes
 *   shrinkage).
 *
 *   A DIFFERENT MIX. UNC-Chapel Hill admits about a third of these schools' applicants and
 *   East Carolina nearly all. A plain total rewards a school whose students applied to the
 *   easier ones. So the six rates are combined with one set of weights for every school: each
 *   university's share of all our schools' applications (direct standardization).
 *
 * `counts` holds one list per school, with the universities in the same order in each.
 */
export function adjustedAdmitRates(counts: readonly (readonly NcUniversityCount[])[], prior = NC_PRIOR) {
  const names = counts[0]?.map((u) => u.name) ?? []
  for (const list of counts) {
    if (list.map((u) => u.name).join() !== names.join()) throw new Error('the schools do not list the same NC universities in the same order')
  }
  const sum = (get: (u: NcUniversityCount) => number, i: number) => counts.reduce((total, list) => total + get(list[i]), 0)
  const applied = names.map((_, i) => sum((u) => u.applied, i))
  const all = applied.reduce((a, b) => a + b, 0)
  const averages = names.map((_, i) => (applied[i] ? sum((u) => u.accepted, i) / applied[i] : 0))
  const weights = applied.map((n) => (all ? n / all : 0))
  const rate = (list: readonly NcUniversityCount[]) =>
    list.reduce((total, u, i) => total + (weights[i] * (u.accepted + prior * averages[i])) / (u.applied + prior), 0)
  return { averages, weights, rate, typical: weights.reduce((total, w, i) => total + w * averages[i], 0) }
}

/* ----------------------------------------------------------------- facts -- */

function schoolFacts(s: SchoolSource, ncRate: (list: readonly NcUniversityCount[]) => number): SchoolFacts {
  /** Read one cell, naming the school and the row when the text is new. */
  const read = <T>(key: string, parse: (text: string) => T): T | null => {
    const text = s.cells[key]
    if (text == null) return null
    try {
      return parse(text)
    } catch (e) {
      throw new Error(`${s.slug}, Compare row "${key}": ${(e as Error).message}`, { cause: e })
    }
  }
  const count = (key: string) => read(key, (text) => parseQuantity(text))
  const exact = (key: string) =>
    read(key, (text) => {
      const q = parseQuantity(text)
      if (q.how !== 'exact') throw new Error(`"${text}" is not an exact count`)
      return q.n
    })
  const band = (year: 'tk' | 'k') => {
    const found = s.bands.filter((b) => b.serves === year || b.serves === 'tk-k')
    if (found.length > 1) throw new Error(`${s.slug}: ${found.length} tuition bands are marked for ${year}`)
    return found[0]?.amount ?? null
  }
  const special = s.bands.find((b) => b.onlyFor)
  if (!s.stem) throw new Error(`${s.slug}: no STEM row in src/data/stemPrograms.ts`)
  if (!s.details) throw new Error(`${s.slug}: no row in src/data/startDetails.ts`)
  const { care, friday, aidFrom, aidOf, colleges, oldCamps, feesIn, busFrom } = s.details
  const hours = (age: keyof typeof care) => readCare(care[age], friday)
  const halfDays = s.bands.filter((b) => b.halfDay).map((b) => b.amount)
  const upperClubs = count('us-organizations')
  const upperCourses = exact('us-courses')
  const departments = exact('us-departments')
  const nc = s.ncPublic
  const ncSum = (key: 'applied' | 'accepted') => nc!.universities.reduce((total, u) => total + u[key], 0)

  return {
    slug: s.slug,
    name: s.name,
    city: s.city,
    area: s.area,
    gradeSpan: s.gradeSpan,
    hasTk: s.hasTk,
    hasLowerGrades: s.hasLowerGrades,
    hasHighSchool: s.hasHighSchool,
    faithBased: s.cells['faith-tradition'] != null,
    price: {
      tk: band('tk'),
      k: band('k'),
      lower: read('tuition-lower', parsePrice),
      middle: read('tuition-middle', parsePrice),
      upper: read('tuition-upper', parsePrice),
    },
    halfDay: halfDays.length ? Math.min(...halfDays) : null,
    grade5: s.bands.find((b) => b.serves === 'grade5')?.amount ?? null,
    restricted: special?.onlyFor ? { who: special.onlyFor, amount: special.amount } : null,
    students: s.numbers.students,
    perTeacher: s.numbers.perTeacher,
    perTeacherRange: s.numbers.perTeacherRange ?? null,
    perTeacherMiddle: s.numbers.perTeacherMiddle ?? null,
    ratioOf: s.numbers.ratioOf ?? 'teacher',
    collegeList: colleges ?? 'accepted',
    ivy: read('bucket-ivy', parseShare),
    ivyPlus: read('bucket-ivyplus', parseShare),
    top75: read('bucket-nu75', parseShare),
    lac75: read('bucket-lac75', parseShare),
    power4: read('bucket-p4', parseShare),
    courseRange: {
      lower: s.subjects.lower === null ? null : { subjects: s.subjects.lower },
      middle: s.subjects.middle,
      upper:
        s.subjects.upper === null || upperCourses === null || departments === null
          ? null
          : { courses: upperCourses, subjects: s.subjects.upper, departments },
    },
    // A school with no applicant at all has no rate of its own to show.
    ncPublic:
      nc && ncSum('applied') > 0
        ? { universities: nc.universities, applied: ncSum('applied'), accepted: ncSum('accepted'), adjusted: ncRate(nc.universities) }
        : null,
    advanced: read('advanced-courses', parseCourses),
    d1: exact('d1-commits-2426'),
    p4: exact('p4-commits-2426'),
    sports: s.sports,
    arts: s.arts,
    clubsUpperOnly: upperClubs != null,
    clubs: upperClubs ?? (s.catalogClubs ? { how: 'exact', n: s.catalogClubs } : null),
    countries: count('travel-countries'),
    care: { tk: hours('tk'), lower: hours('lower'), middle: hours('middle'), upper: hours('upper') },
    camps: oldCamps ? null : count('summer-camps'),
    aid: read('pct-aid', (text) => parseQuantity(text, true)),
    aidOf: aidOf ?? 'students',
    priceWithFees: feesIn === true,
    aidFromK: aidFrom === 'k',
    support: s.support,
    bus: s.bus,
    busFrom: busFrom ?? null,
    stem: s.stem,
  }
}

function rangeOf(values: (number | null | undefined)[]): Range {
  const known = values.filter((v): v is number => v != null)
  return known.length ? { min: Math.min(...known), max: Math.max(...known) } : { min: 0, max: 0 }
}

export function buildFacts(sources: readonly SchoolSource[]): WizardFacts {
  const nc = sources.flatMap((s) => (s.ncPublic ? [s.ncPublic] : []))
  const terms = [...new Set(nc.map((x) => x.term))]
  if (terms.length > 1) throw new Error(`the schools' NC admit counts end in different fall terms: ${terms.join(', ')}`)
  const { rate, typical } = adjustedAdmitRates(nc.map((x) => x.universities))
  const schools = sources.map((s) => schoolFacts(s, rate))
  const over = (get: (s: SchoolFacts) => number | null | undefined) => rangeOf(schools.map(get))
  const courses = (level: 'middle' | 'upper') => ({
    courses: over((s) => s.courseRange[level]?.courses),
    subjects: over((s) => s.courseRange[level]?.subjects),
    departments: over((s) => s.courseRange[level]?.departments),
  })
  return {
    schools,
    ncPublic: terms.length ? { typical, from: terms[0] - 4, to: terms[0] } : null,
    ranges: {
      perTeacher: rangeOf(schools.flatMap((s) => [s.perTeacher, s.perTeacherMiddle])),
      advanced: over((s) => s.advanced?.total),
      d1: over((s) => s.d1),
      p4: over((s) => s.p4),
      sports: over((s) => s.sports),
      arts: over((s) => s.arts),
      clubs: over((s) => s.clubs?.n),
      countries: over((s) => s.countries?.n),
      camps: over((s) => s.camps?.n),
      aid: over((s) => s.aid?.n),
      support: over((s) => s.support),
      stemClubs: over((s) => s.stem.clubs),
      stemCourses: over((s) => s.stem.courses),
      lowerCourses: { subjects: over((s) => s.courseRange.lower?.subjects) },
      middleCourses: courses('middle'),
      upperCourses: courses('upper'),
    },
  }
}
