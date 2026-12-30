// Gathers what the Start Here wizard needs to know about one school, from the same
// data the school pages and Compare read (plan `startherewizard`). Nothing is
// typed here: a figure that changes on a card changes in the wizard.
//
// Four registries (School at a Glance, Sports, Transportation, College Support) call
// `import.meta.glob`, which plain Node cannot load, so the caller passes readers
// for them: src/lib/startFactsApp.ts in the app, scripts/check_start_wizard.mjs in
// the build check. Everything else is imported here, once, for both.

import { BRANDS } from '../data/brands.ts'
import { ARTS_MATRIX } from '../data/artsMatrix.ts'
import { clubCatalog } from '../data/clubCatalog.ts'
import { courseOfferings } from '../data/courseOfferings.ts'
import { COURSE_SUBJECTS, NOT_COURSES, SUBJECT_AREAS, type LowerMiddleSubject } from '../data/courseSubjects.ts'
import { financialAidReport } from '../data/financialAidReports.ts'
import { englishValueOf, VALUE_METRICS } from '../data/metricValues.ts'
import { START_DETAILS } from '../data/startDetails.ts'
import { STEM_PROGRAMS } from '../data/stemPrograms.ts'
import type { CollegeSupportProgram } from '../data/collegeSupport.ts'
import type { SchoolGlanceProgram } from '../data/schoolGlance.ts'
import type { SportsOffered } from '../data/sportsProgram.ts'
import type { TransportationProgram } from '../data/transportation.ts'
import { distinctSports } from './sportsMatrix.ts'
import type { SchoolSource } from './startFacts.ts'

/** The Compare rows the wizard reads. */
export const WIZARD_CELLS = [
  'faith-tradition', 'tuition-lower', 'tuition-middle', 'tuition-upper', 'bucket-ivy', 'bucket-ivyplus',
  'bucket-nu75', 'bucket-lac75', 'bucket-p4', 'us-courses', 'us-departments', 'advanced-courses', 'd1-commits-2426', 'p4-commits-2426', 'us-organizations', 'travel-countries',
  'summer-camps', 'pct-aid',
] as const

const SUPPORT_ROWS = VALUE_METRICS.filter((m) => m.topic === 'learning-support').map((m) => m.key)

export type RegistryReaders = {
  glance: (slug: string) => Pick<SchoolGlanceProgram, 'numbers'> | undefined
  offered: (slug: string) => SportsOffered | undefined
  transportation: (slug: string) => Pick<TransportationProgram, 'compare'> | undefined
  college: (slug: string) => Pick<CollegeSupportProgram, 'ncAdmissions'> | undefined
}

/** One division's card title on the Course Offerings area, however the school names it. */
export const DIVISION_TITLES = { lower: /^Lower School/, middle: /^Middle School/, upper: /^(Upper|High) School/ } as const

/** Every course row in one division, or none when the school has no card for it. */
export function courseRows(slug: string, level: keyof typeof DIVISION_TITLES) {
  const division = courseOfferings(slug)?.divisions.find((d) => DIVISION_TITLES[level].test(d.title))
  return division?.departments.flatMap((d) => d.courses) ?? []
}

/** What a school teaches in each division, counted from courseSubjects.ts and its course rows. */
function subjectCounts(slug: string): SchoolSource['subjects'] {
  const row = COURSE_SUBJECTS[slug]
  if (!row) throw new Error(`${slug}: no row in src/data/courseSubjects.ts`)
  const { lower, middle, upper } = row
  const skip = NOT_COURSES[slug] ?? []
  const taught = Object.keys(middle ?? {}) as LowerMiddleSubject[]
  return {
    lower: lower && Object.keys(lower).length,
    middle: middle && {
      courses: courseRows(slug, 'middle').filter((r) => !skip.includes(r.title)).length,
      subjects: taught.length,
      departments: new Set(taught.map((id) => SUBJECT_AREAS[id])).size,
    },
    upper: upper && Object.keys(upper).length,
  }
}

/** The state's five-year counts for this school's applicants. "—" is an empty cell: none. */
function ncCounts(slug: string, nc: CollegeSupportProgram['ncAdmissions']): SchoolSource['ncPublic'] {
  if (!nc) return null
  const count = (text: string | undefined, what: string) => {
    if (text === '—') return 0
    if (!text || !/^\d{1,3}(,\d{3})*$/.test(text)) throw new Error(`${slug}: cannot read "${text}" as the five-year count of ${what}`)
    return Number(text.replace(/,/g, ''))
  }
  const term = Number(nc.latestTerm)
  if (!Number.isInteger(term)) throw new Error(`${slug}: ncAdmissions has no latestTerm`)
  return {
    term,
    universities: nc.universities.map((u) => ({
      name: u.name,
      applied: count(u.fiveYearApplied, `applicants to ${u.name}`),
      accepted: count(u.fiveYearAccepted, `students admitted to ${u.name}`),
    })),
  }
}

export function sourceFor(school: { slug: string; name: string }, read: RegistryReaders): SchoolSource {
  const { slug, name } = school
  const brand = BRANDS[slug]
  if (!brand) throw new Error(`${slug}: no entry in src/data/brands.ts`)
  const numbers = read.glance(slug)?.numbers
  if (!numbers) throw new Error(`${slug}: no School at a Glance numbers`)

  const support = SUPPORT_ROWS.map((key) => englishValueOf(key, slug)).filter((v) => v != null)
  const tuition = financialAidReport(slug)?.sections.find((s) => s.id === 'fa-tuition')
  const offered = read.offered(slug)
  const arts = ARTS_MATRIX[slug]

  return {
    slug,
    name,
    city: brand.city,
    area: brand.area,
    gradeSpan: brand.gradeSpan,
    hasTk: brand.hasLowerGrades !== false && brand.hasTk !== false,
    hasLowerGrades: brand.hasLowerGrades !== false,
    hasHighSchool: brand.hasHighSchool !== false,
    cells: Object.fromEntries(WIZARD_CELLS.map((key) => [key, englishValueOf(key, slug)])),
    bands: tuition?.bands ?? [],
    numbers,
    sports: offered ? distinctSports(offered).length : null,
    arts: arts ? Object.keys(arts).length : null,
    subjects: subjectCounts(slug),
    ncPublic: ncCounts(slug, read.college(slug)?.ncAdmissions),
    catalogClubs: clubCatalog(slug)?.clubs.length ?? null,
    support: support.length ? support.filter((v) => v === 'Included').length : null,
    bus: read.transportation(slug)?.compare.busService.status === 'yes',
    stem: STEM_PROGRAMS[slug],
    details: START_DETAILS[slug],
  }
}
