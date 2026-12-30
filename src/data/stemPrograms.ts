// STEM counts per school (plan `startherewizard`, 2026-12-29). Only the Start Here
// wizard reads this file: no school page or Compare row shows it.
//
// Counts only. The club names, course titles, sources and rules behind every
// number are in source-material/student-clubs/_stem/<slug>.md, one record per
// school, and `npm run check:wizard` fails when a row here differs from its record
// or a roster school has no row. To change a number, change the record first.
//
//   robotics  the school's own pages name a robotics team or club
//   clubs     clubs, teams and honor societies mainly about science, technology,
//             engineering, math, computing or health science
//   courses   AP, IB and other college-level science, math and computer science
//             courses, one per title; null for a school that ends at grade 8
//
// `false` and 0 mean "not found on the pages we read", never "does not offer".

export type StemProgram = {
  robotics: boolean
  clubs: number
  courses: number | null
  /** The day the school's pages were read. */
  asOf: string
}

export const STEM_PROGRAMS: Record<string, StemProgram> = {
  cannon: { robotics: true, clubs: 6, courses: 12, asOf: '2026-12-29' },
  'carmel-christian': { robotics: false, clubs: 0, courses: 5, asOf: '2026-12-29' },
  'charlotte-catholic': { robotics: true, clubs: 5, courses: 11, asOf: '2026-12-29' },
  'charlotte-christian': { robotics: true, clubs: 1, courses: 10, asOf: '2026-12-29' },
  'charlotte-country-day': { robotics: false, clubs: 2, courses: 19, asOf: '2026-12-29' },
  'charlotte-latin': { robotics: true, clubs: 2, courses: 11, asOf: '2026-12-29' },
  'charlotte-prep': { robotics: false, clubs: 0, courses: null, asOf: '2026-12-29' },
  'covenant-day': { robotics: true, clubs: 1, courses: 7, asOf: '2026-12-29' },
  'davidson-day': { robotics: false, clubs: 0, courses: 12, asOf: '2026-12-29' },
  'gaston-day': { robotics: true, clubs: 2, courses: 6, asOf: '2026-12-29' },
  'hickory-grove-christian': { robotics: false, clubs: 0, courses: 7, asOf: '2026-12-29' },
  'providence-day': { robotics: true, clubs: 15, courses: 14, asOf: '2026-12-29' },
  'southlake-christian': { robotics: true, clubs: 3, courses: 6, asOf: '2026-12-29' },
  'trinity-episcopal': { robotics: false, clubs: 1, courses: null, asOf: '2026-12-29' },
}
