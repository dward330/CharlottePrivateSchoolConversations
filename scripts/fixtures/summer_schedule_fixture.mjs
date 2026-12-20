// Test fixture for scripts/summer_schedule.test.mjs (plan schedulebuilder).
//
// TEST DATA, NOT RESEARCH. It copies the approved design prototype's own rows,
// season and rates (`Summer Schedule Builder Card.dc.html`, its camps(),
// sessions() and rates(), which used Providence Day's 2026 figures), so the
// design's worked example — $4,425 with 2 conflicts, then $3,855 with 0 — can be
// asserted. The live app runs on the school's 2027 data in src/data, which does
// not reproduce that example; nothing here is read by the app.

const F = (session) => ({ session, start: 9, end: 16 })
const A = (session) => ({ session, start: 9, end: 12 })
const P = (session) => ({ session, start: 13, end: 16 })

const row = (name, amount, gradeMin, gradeMax, offerings, extra = {}) => ({
  name,
  desc: '',
  category: 'test',
  categoryLabel: 'Test',
  gradeLabel: `${gradeMin}-${gradeMax}`,
  amount,
  gradeMin,
  gradeMax,
  offerings,
  ...extra,
})

/** Index = camp id, as in the app (a camp's id is its index in catalog.camps). */
export const CAMPS = [
  /* 0 */ row('Charger Chill Day Camp (9am-4pm)', 540, -1, 5, [1, 2, 6, 8, 9].map(F)),
  /* 1 */ row('Charged Up Tennis', 315, 0, 6, [1, 2].map(A)),
  /* 2 */ row('Tiny Uke Tunes', 315, 0, 3, [P(2)]),
  /* 3 */ row('IDEAS - LEGO Masters: Space Builders Club', 360, 1, 3, [A(3)]),
  /* 4 */ row('Junior Masters Chess Camp', 255, 0, 5, [3, 5].map(P)),
  /* 5 */ row('Junior Masters Chess Camp', 315, 0, 5, [4, 6, 7, 8, 9].map(P)),
  /* 6 */ row('IDEAS - Rockets and Design', 450, 2, 3, [A(4)]),
  /* 7 */ row('All Star Baseball Academy (B)', 315, 1, 8, [2, 4].map(A), { boysOnly: true }),
  /* 8 */ row('IDEAS - Wizarding Minecraft Build Camp', 450, 3, 5, [P(4)]),
  /* 9 */ row('CAMMP: Mathematics, Robotics, & Coding', 540, 1, 6, [F(6)]),
  /* 10 */ row('Snickerdoodles', 375, 2, 7, [2, 7].map(A)),
  /* 11 */ row("CK's Madagascar Jr. Production Camp", 1275, 2, 11, [2, 3, 4].map(F), { run: [2, 3, 4], audition: true }),
  /* 12 */ row('Camp Spirit', 450, -1, 5, [3, 5].map(F)),
  /* 13 */ row('Camp Spirit', 550, -1, 5, [4, 7].map(F)),
  /* 14 */ row('Stones, Bones, and Dirt', 315, 4, 8, [A(4), P(4)]),
  /* 15 */ row('Charger Chill Day Camp (8am-5pm)', 590, -1, 5, [1, 2, 6, 8, 9].map((s) => ({ session: s, start: 8, end: 17 }))),
  /* 16 */ row('PD Girls Basketball Camp of Champions (G)', 345, 4, 9, [{ session: 1, start: 8, end: 12 }], { girlsOnly: true }),
]

export const CATALOG = { camps: CAMPS }

/** The prototype's 2026 season, as explicit camp days. S3 and S5 miss their Friday. */
export const SEASON = {
  year: 2026,
  sessions: [
    { n: 1, dates: ['2026-06-01', '2026-06-02', '2026-06-03', '2026-06-04', '2026-06-05'] },
    { n: 2, dates: ['2026-06-08', '2026-06-09', '2026-06-10', '2026-06-11', '2026-06-12'] },
    { n: 3, dates: ['2026-06-15', '2026-06-16', '2026-06-17', '2026-06-18'] },
    { n: 4, dates: ['2026-06-22', '2026-06-23', '2026-06-24', '2026-06-25', '2026-06-26'] },
    { n: 5, dates: ['2026-06-29', '2026-06-30', '2026-07-01', '2026-07-02'] },
    { n: 6, dates: ['2026-07-06', '2026-07-07', '2026-07-08', '2026-07-09', '2026-07-10'] },
    { n: 7, dates: ['2026-07-13', '2026-07-14', '2026-07-15', '2026-07-16', '2026-07-17'] },
    { n: 8, dates: ['2026-07-20', '2026-07-21', '2026-07-22', '2026-07-23', '2026-07-24'] },
    { n: 9, dates: ['2026-07-27', '2026-07-28', '2026-07-29', '2026-07-30', '2026-07-31'] },
  ],
}

/** The prototype's rates(): before 120, after 120, both 220, lunch 75, registration 50. */
export const RATES = { beforeCare: 120, afterCare: 120, completeCare: 220, lunch: 75, registration: 50 }

export const HOURS = { careOpen: 7, campStart: 9, lunchStart: 12, lunchEnd: 13, campEnd: 16, careClose: 18 }

/** The prototype's exampleState(). */
export function examplePlan() {
  return {
    grade: 3,
    picks: {
      1: [{ id: 0, start: 9 }],
      2: [{ id: 1, start: 9 }, { id: 2, start: 13 }],
      3: [{ id: 3, start: 9 }, { id: 4, start: 13 }],
      4: [{ id: 6, start: 9 }, { id: 7, start: 9 }, { id: 8, start: 13 }],
      6: [{ id: 9, start: 9 }],
      7: [{ id: 10, start: 9 }],
    },
    care: { 1: { after: true }, 6: { before: true, after: true }, 7: { after: true } },
  }
}
