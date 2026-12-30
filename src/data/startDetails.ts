// What the Start Here wizard must know that a Compare cell says only in its note
// (plan `startherewizard`). Only the wizard reads this file. Every value restates a
// school page, and `npm run check:wizard` compares each one with the card or note it
// comes from, so change the card first.
//
//   care      how late after-school care runs for the child's age
//               '6:00 PM'  every grade in that age group
//               { until, through, then }  the grades it covers, and a later grade's hour
//               'none'     the school's care does not cover that age
//               null       not taught, not researched, or known only from an old page
//   aidOf     'families' when the published share is of families, not of students
//   colleges  'enrolled' when the school lists where graduates enrolled, not where
//             they were accepted
//   oldCamps  the only camp list found is from a past summer, so it is not counted
//   busFrom   a bus on the fee list of a school with no Transportation research yet
//
// Ages follow the first question: `lower` is kindergarten to grade 5, `middle` is
// grades 6 to 8, `upper` is grades 9 to 12.

export type Care = string | { until: string; through: number; then?: string } | 'none' | null

export type StartDetails = {
  care: { tk: Care; lower: Care; middle: Care; upper: Care }
  aidOf?: 'families'
  colleges?: 'enrolled'
  oldCamps?: true
  busFrom?: string
}

const NOT_KNOWN = { tk: null, lower: null, middle: null, upper: null } as const

export const START_DETAILS: Record<string, StartDetails> = {
  cannon: { care: { tk: '6:00 PM', lower: '6:00 PM', middle: '6:00 PM', upper: 'none' } },
  'carmel-christian': { care: { tk: null, lower: '6:00 PM', middle: '6:00 PM', upper: 'none' } },
  'charlotte-catholic': { care: NOT_KNOWN, colleges: 'enrolled' },
  // Middle School starts at grade 5 here, and its care ends an hour earlier.
  'charlotte-christian': {
    care: { tk: '6:00 PM', lower: { until: '6:00 PM', through: 4, then: '5:00 PM' }, middle: '5:00 PM', upper: 'none' },
  },
  'charlotte-country-day': { care: { tk: '6:00 PM', lower: '6:00 PM', middle: '6:00 PM', upper: 'none' } },
  'charlotte-latin': { care: { tk: '6:00 PM', lower: '6:00 PM', middle: 'none', upper: 'none' } },
  'charlotte-prep': { care: { tk: '5:30 PM', lower: '5:30 PM', middle: '5:30 PM', upper: null }, aidOf: 'families' },
  'covenant-day': { care: { tk: '6:00 PM', lower: '6:00 PM', middle: '6:00 PM', upper: 'none' } },
  // Its hours come from a page saved in 2020, which the After School section marks stale.
  'davidson-day': { care: NOT_KNOWN },
  'gaston-day': { care: { tk: '5:30 PM', lower: '5:30 PM', middle: '5:30 PM', upper: 'none' } },
  'hickory-grove-christian': {
    care: { tk: '5:30 PM', lower: '5:30 PM', middle: '5:30 PM', upper: { until: '5:30 PM', through: 11 } },
    oldCamps: true,
    busFrom: 'Mallard Creek',
  },
  'providence-day': { care: { tk: '6:00 PM', lower: '6:00 PM', middle: '6:00 PM', upper: 'none' }, aidOf: 'families' },
  'southlake-christian': {
    care: { tk: '6:00 PM', lower: '6:00 PM', middle: { until: '6:00 PM', through: 6 }, upper: 'none' },
  },
  'trinity-episcopal': { care: { tk: null, lower: '6:00 PM', middle: '6:00 PM', upper: null } },
}
