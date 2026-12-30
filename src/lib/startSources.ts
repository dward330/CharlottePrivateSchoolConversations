// Gathers what the Start Here wizard needs to know about one school, from the same
// data the school pages and Compare read (plan `startherewizard`). Nothing is
// typed here: a figure that changes on a card changes in the wizard.
//
// Three registries (School at a Glance, Sports, Transportation) call
// `import.meta.glob`, which plain Node cannot load, so the caller passes readers
// for them: src/lib/startFactsApp.ts in the app, scripts/check_start_wizard.mjs in
// the build check. Everything else is imported here, once, for both.

import { BRANDS } from '../data/brands.ts'
import { ARTS_MATRIX } from '../data/artsMatrix.ts'
import { clubCatalog } from '../data/clubCatalog.ts'
import { financialAidReport } from '../data/financialAidReports.ts'
import { englishValueOf, VALUE_METRICS } from '../data/metricValues.ts'
import { START_DETAILS } from '../data/startDetails.ts'
import { STEM_PROGRAMS } from '../data/stemPrograms.ts'
import type { SchoolGlanceProgram } from '../data/schoolGlance.ts'
import type { SportsOffered } from '../data/sportsProgram.ts'
import type { TransportationProgram } from '../data/transportation.ts'
import { distinctSports } from './sportsMatrix.ts'
import type { SchoolSource } from './startFacts.ts'

/** The Compare rows the wizard reads. */
export const WIZARD_CELLS = [
  'faith-tradition', 'tuition-lower', 'tuition-middle', 'tuition-upper', 'bucket-nu75', 'bucket-ivyplus',
  'advanced-courses', 'd1-commits-2426', 'p4-commits-2426', 'us-organizations', 'travel-countries',
  'summer-camps', 'pct-aid',
] as const

const SUPPORT_ROWS = VALUE_METRICS.filter((m) => m.topic === 'learning-support').map((m) => m.key)

export type RegistryReaders = {
  glance: (slug: string) => Pick<SchoolGlanceProgram, 'numbers'> | undefined
  offered: (slug: string) => SportsOffered | undefined
  transportation: (slug: string) => Pick<TransportationProgram, 'compare'> | undefined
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
    catalogClubs: clubCatalog(slug)?.clubs.length ?? null,
    support: support.length ? support.filter((v) => v === 'Included').length : null,
    bus: read.transportation(slug)?.compare.busService.status === 'yes',
    stem: STEM_PROGRAMS[slug],
    details: START_DETAILS[slug],
  }
}
