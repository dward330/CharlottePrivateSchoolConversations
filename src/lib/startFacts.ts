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
  /** What the two college counts below are drawn from. */
  collegeList: 'accepted' | 'enrolled'
  top75: { n: number; of: number } | null
  ivyPlus: { n: number; of: number } | null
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

export type WizardFacts = {
  schools: SchoolFacts[]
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
export function parseShare(text: string): { n: number; of: number } {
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

/* ----------------------------------------------------------------- facts -- */

function schoolFacts(s: SchoolSource): SchoolFacts {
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
  const { care, friday, aidFrom, aidOf, colleges, oldCamps, busFrom } = s.details
  const hours = (age: keyof typeof care) => readCare(care[age], friday)
  const halfDays = s.bands.filter((b) => b.halfDay).map((b) => b.amount)
  const upperClubs = count('us-organizations')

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
    top75: read('bucket-nu75', parseShare),
    ivyPlus: read('bucket-ivyplus', parseShare),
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
  const schools = sources.map(schoolFacts)
  const over = (get: (s: SchoolFacts) => number | null | undefined) => rangeOf(schools.map(get))
  return {
    schools,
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
    },
  }
}
