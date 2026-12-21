// Test fixture for scripts/summer_schedule.test.mjs (plan schedulebuilder), and
// since plan buildershape also the source of the dev-only harness
// (src/dev/SummerBuilderHarness.tsx) and of check:summerbuilder's fixture module
// (scripts/fixtures/summer_builder_check/). The age school below is INVENTED:
// its camps, prices and season belong to no school.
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

/** The prototype's rates(): before 120, after 120, both 220, registration 50. */
export const RATES = { beforeCare: 120, afterCare: 120, completeCare: 220, registration: 50 }

/** The prototype's lunch: $75, included for a full day or a morning + an afternoon camp. */
export const LUNCH = { included: 'fullDayOrHalves', options: [{ id: 'lunch', price: 75 }] }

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

/* ------------------------------------------------------------------------- */
/* An invented AGE school with two alternative lunch options (plan buildershape).
   Shaped like Cannon: campers matched by age, two camps listed by grade, a
   per-camper registration fee, and one camp whose price includes lunch. */

const H = { careOpen: 7, campStart: 9, lunchStart: 12, lunchEnd: 13, campEnd: 16, careClose: 18 }
const clock = (h, suffix = true) => `${h > 12 ? h - 12 : h}${suffix ? (h >= 12 ? 'pm' : 'am') : ''}`
const span = (a, b) => `${clock(a, (a >= 12) !== (b >= 12))}–${clock(b)}`
const SHORT = new Set(SEASON.sessions.filter((x) => x.dates.length < 5).map((x) => x.n))

/** One display + builder row. `who` is { ageMin, ageMax } or { label } for a grade-listed camp. */
function ageRow(name, category, categoryLabel, desc, who, amount, sessions, [start, end], extra = {}) {
  const lens = new Set(sessions.map((n) => (SHORT.has(n) ? 4 : 5)))
  const label = who.label ?? (who.ageMin === who.ageMax ? `${who.ageMin}` : `${who.ageMin}-${who.ageMax}`)
  return {
    name,
    desc,
    category,
    categoryLabel,
    grades: [],
    gradeLabel: label,
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    dayLabel: lens.size > 1 ? '4 or 5 days' : lens.has(4) ? '4 days' : 'Mon–Fri',
    price: '$' + amount.toLocaleString('en-US'),
    hours: span(start, end),
    weeks: sessions.map((n) => `S${n}`).join(', '),
    amount,
    ...(who.label ? {} : { ageMin: who.ageMin, ageMax: who.ageMax }),
    offerings: sessions.map((session) => ({ session, start, end })),
    ...extra,
  }
}
const FULL = [9, 16]
const AM = [9, 12]
const PM = [13, 16]

/** Index = camp id. */
export const AGE_CAMPS = [
  /* 0 */ ageRow('Discovery Day Camp', 'day', 'Day camp', 'A traditional full day of games, swimming and crafts.', { ageMin: 4, ageMax: 8 }, 425, [1, 2, 3, 6], FULL),
  /* 1 */ ageRow('Paintbrush Explorers', 'arts', 'The Arts', 'Painting, printmaking and clay, a new medium each day.', { ageMin: 5, ageMax: 8 }, 280, [2, 4], PM),
  /* 2 */ ageRow('Junior Robotics Lab', 'stem', 'STEM', 'Build and code a small robot, then race it on Friday.', { ageMin: 9, ageMax: 12 }, 300, [2, 7], AM),
  /* 3 */ ageRow('Ready for Kindergarten', 'ready', 'Readiness', 'Classroom routines, letters and numbers before kindergarten starts.', { label: 'Rising K' }, 260, [2], AM),
  /* 4 */ ageRow('Counselor in Training', 'day', 'Day camp', 'Older students help run the day camp and learn to lead a group.', { label: 'Rising 12th' }, 200, [2, 8], FULL),
  /* 5 */ ageRow('Swim and Splash Camp', 'sports', 'Sports', 'Swim lessons every morning and pool games after lunch. Lunch is included.', { ageMin: 6, ageMax: 10 }, 450, [5, 9], FULL, { lunchIncluded: true }),
  /* 6 */ ageRow('Mini Chefs Kitchen', 'arts', 'The Arts', 'Simple no-bake recipes and kitchen safety for young cooks.', { ageMin: 4, ageMax: 6 }, 240, [2], AM),
  /* 7 */ ageRow('Teen Leadership Lab', 'stem', 'STEM', 'Team challenges and a service project planned by the campers.', { ageMin: 13, ageMax: 17 }, 290, [2, 6], PM),
  /* 8 */ ageRow('Soccer Skills Week', 'sports', 'Sports', 'Footwork, passing and small-sided games.', { ageMin: 7, ageMax: 11 }, 275, [1, 3, 4], AM),
  /* 9 */ ageRow('Story Builders', 'arts', 'The Arts', 'Write, illustrate and bind a short picture book.', { ageMin: 6, ageMax: 9 }, 250, [1, 3, 4], PM),
]

export const AGE_CATALOG = { camps: AGE_CAMPS }
/** The season reuses the prototype's dates (S3 and S5 miss their Friday). */
export const AGE_SEASON = SEASON
export const AGE_LUNCH = {
  included: 'never',
  options: [
    { id: 'lunchcare', price: 25 },
    { id: 'lunchservice', price: 35 },
  ],
}
export const AGE_AS_OF = '2026-08-01'
export const AGE_RATES = { beforeCare: 120, afterCare: 120, completeCare: 220, registration: 50 }

/** The age school as a whole SummerProgram: catalog, Cost Planner and builder. */
export const AGE_PROGRAM = {
  catalog: {
    headline: 'Every camp in the fixture summer.',
    categoryFilters: [
      { token: 'All', label: 'All' },
      { token: 'day', label: 'Day camp' },
      { token: 'stem', label: 'STEM' },
      { token: 'arts', label: 'The Arts' },
      { token: 'sports', label: 'Sports' },
      { token: 'ready', label: 'Readiness' },
    ],
    dayFilters: [],
    gradeFilters: [],
    agesNotGrades: true,
    camps: AGE_CAMPS,
    flags: [],
    sources: [],
  },
  costPlanner: {
    headline: 'What a fixture summer costs.',
    maxWeeks: 9,
    defaultWeeks: 3,
    tiers: [{ id: 'half', label: 'Half day', panelLabel: 'Half day', price: 280 }],
    defaultTier: 'half',
    addons: [
      { id: 'before', label: 'Before Care 7–9am', price: 120 },
      { id: 'after', label: 'After Care 4–6pm', price: 120 },
      { id: 'lunchcare', label: 'Lunch Care (bring your own)', price: 25 },
      { id: 'lunchservice', label: 'Lunch Service (hot meal)', price: 35 },
    ],
    fees: [
      { label: 'Membership fee (per camper, non-refundable)', value: '$50', amount: 50 },
      { label: 'Before and After Care together cost $220 a week.', note: true },
      { label: 'Lunch Care and Lunch Service are alternatives: choose one a week.', note: true },
    ],
  },
  scheduleBuilder: {
    headline: 'Pick real camps week by week. This card lays out the calendar, adds up tuition and care, and flags anything that clashes.',
    subhead: 'Nine sessions run June 1 to July 31, 2026; two are four-day weeks. Set your camper’s age first and the list only shows camps they can join.',
    season: AGE_SEASON,
    basis: 'age',
    ageAsOf: AGE_AS_OF,
    rates: AGE_RATES,
    lunch: AGE_LUNCH,
    registrationPer: 'camper',
    hours: H,
    fees: [
      { label: '**Lunch** is one of two options a week: Lunch Care ($25, bring your own) or Lunch Service ($35, a hot meal). Choosing one replaces the other.', note: true },
      { label: '**Membership fee** of $50 is charged once per camper.', note: true },
    ],
    flags: [],
    sources: [],
  },
}

/* The prototype's grade school as a whole SummerProgram, for the harness's
   ?fixture=pd view (one lunch option, the fullDayOrHalves rule). */
const gname = (g) => (g === -1 ? 'TK' : g === 0 ? 'K' : String(g))
export const PD_PROGRAM = {
  catalog: {
    headline: 'The design prototype’s camps.',
    categoryFilters: [{ token: 'All', label: 'All' }],
    dayFilters: [],
    gradeFilters: [],
    camps: CAMPS.map((c) => ({
      ...c,
      gradeLabel: c.gradeMin === c.gradeMax ? gname(c.gradeMin) : `${gname(c.gradeMin)}-${gname(c.gradeMax)}`,
      grades: [],
      days: [],
      dayLabel: 'Mon–Fri',
      price: '$' + c.amount.toLocaleString('en-US'),
      hours: '',
    })),
    flags: [],
    sources: [],
  },
  costPlanner: {
    headline: 'The prototype’s rates.',
    maxWeeks: 9,
    defaultWeeks: 3,
    tiers: [{ id: 'full', label: 'Full day', panelLabel: 'Full day', price: 540 }],
    defaultTier: 'full',
    addons: [
      { id: 'before', label: 'Before Care', price: 120 },
      { id: 'after', label: 'After Care', price: 120 },
      { id: 'lunch', label: 'Lunch 12–1pm (half-day campers)', price: 75 },
    ],
    fees: [{ label: 'Registration fee', value: '$50', amount: 50 }],
  },
  scheduleBuilder: {
    headline: 'Pick real camps week by week. This card lays out the calendar, adds up tuition and care, and flags anything that clashes.',
    subhead: 'The design prototype’s 2026 camps and rates.',
    season: SEASON,
    rates: RATES,
    lunch: LUNCH,
    hours: HOURS,
    compactPrefixes: ['IDEAS - ', "CK's "],
    fees: [],
    flags: [],
    sources: [],
  },
}

/* ------------------------------------------------------------------------- */
/* An invented JK school with bridge care (plan charlottechristianschedulebuilder).
   Shaped like Charlotte Christian, but its camps and prices belong to no school:
   grade -1 is "JK", every camp is a half day, single-sex camps are marked in the
   grade label, no combined care rate is published, no lunch is sold (a morning +
   an afternoon camp gets the noon hour free), and the per-camper registration
   fee rises after May 18. */

const JK_SEASON = {
  year: 2027,
  sessions: [
    { n: 1, dates: ['2027-06-07', '2027-06-08', '2027-06-09', '2027-06-10', '2027-06-11'] },
    { n: 2, dates: ['2027-06-14', '2027-06-15', '2027-06-16', '2027-06-17', '2027-06-18'] },
    { n: 3, dates: ['2027-06-21', '2027-06-22', '2027-06-23', '2027-06-24', '2027-06-25'] },
  ],
}
export const JK_HOURS = { careOpen: 8, campStart: 9, lunchStart: 12, lunchEnd: 13, campEnd: 16, careClose: 17 }
export const JK_RATES = { beforeCare: 50, afterCare: 50, registration: 35 }
export const JK_LUNCH = { included: 'bridgeCare', options: [] }

/** One display + builder row of the JK school. */
function jkRow(name, gradeLabel, gradeMin, gradeMax, amount, sessions, [start, end], extra = {}) {
  return {
    name,
    desc: 'An invented half-day camp.',
    category: 'test',
    categoryLabel: 'Test',
    grades: [],
    gradeLabel,
    days: [],
    dayLabel: 'Mon–Fri',
    price: '$' + amount.toLocaleString('en-US'),
    hours: span(start, end),
    weeks: sessions.map((n) => `S${n}`).join(', '),
    amount,
    gradeMin,
    gradeMax,
    offerings: sessions.map((session) => ({ session, start, end })),
    ...extra,
  }
}

/** Index = camp id. */
export const JK_CAMPS = [
  /* 0 */ jkRow('Slime Lab', 'JK-6', -1, 6, 200, [1, 2], AM),
  /* 1 */ jkRow('Story Time', 'JK-2', -1, 2, 200, [1], PM),
  /* 2 */ jkRow('Flag Football', 'K-6 boys', 0, 6, 200, [3], AM, { boysOnly: true }),
  /* 3 */ jkRow('Spa Day', '1-5 Girls', 1, 5, 190, [2], PM, { girlsOnly: true }),
  /* 4 */ jkRow('Reading Lab: Second Grade', '2', 2, 2, 325, [3], PM),
]

export const JK_PROGRAM = {
  catalog: {
    headline: 'Every camp in the invented JK summer.',
    categoryFilters: [{ token: 'All', label: 'All' }],
    dayFilters: [],
    gradeFilters: [],
    camps: JK_CAMPS,
    flags: [],
    sources: [],
  },
  costPlanner: {
    headline: 'What an invented JK summer costs.',
    maxWeeks: 3,
    defaultWeeks: 2,
    tiers: [{ id: 'standard', label: 'Half day', panelLabel: 'Half day', price: 200 }],
    defaultTier: 'standard',
    addons: [
      { id: 'before', label: 'Early Care 8-9 a.m.', price: 50 },
      { id: 'after', label: 'After Care 4-5 p.m.', price: 50 },
    ],
    fees: [
      { label: 'Registration fee (per camper, before May 18)', value: '$35', amount: 35 },
      { label: 'The registration fee rises to $45 per camper after May 18.', note: true },
    ],
  },
  scheduleBuilder: {
    headline: 'Pick real camps week by week. This card lays out the calendar, adds up tuition and care, and flags anything that clashes.',
    subhead: 'Three invented sessions, June 7 to June 25, 2027. Every camp is a half day.',
    season: JK_SEASON,
    preKLabel: 'JK',
    rates: JK_RATES,
    lunch: JK_LUNCH,
    registrationPer: 'camper',
    registrationRise: { afterDate: '2027-05-18', amount: 45 },
    hours: JK_HOURS,
    fees: [
      { label: '**Lunch/Bridge Care** (noon to 1 p.m.) is free with a morning and an afternoon camp. Lunch is not provided.', note: true },
    ],
    flags: [],
    sources: [],
  },
}

/* ------------------------------------------------------------------------- */
/* An invented tiered school (plan charlottelatinschedulebuilder). Shaped like
   Charlotte Latin, but its camps and prices belong to no school: campers by age
   with a half-year Pre-K band, After Care in two tiers (to 4:30 and to 5:30),
   a combined rate the school names "Super Care" that covers Before + the longer
   tier only, lunch sold only to a camper on campus at noon (a full day, or a
   morning + an afternoon), a full-day camp whose price includes lunch, and a
   camp priced by its outside vendor that is listed but never added. */

export const TIER_HOURS = { careOpen: 7.5, campStart: 8.5, lunchStart: 11.5, lunchEnd: 12.5, campEnd: 15.5, careClose: 17.5 }
export const TIER_RATES = {
  beforeCare: 75,
  afterCare: 160,
  afterTiers: [
    { id: 'after1', price: 95, end: 16.5 },
    { id: 'after2', price: 160, end: 17.5 },
  ],
  completeCare: 210,
  completeCareWith: 'after2',
  registration: 50,
}
export const TIER_LUNCH = { included: 'onCampus', options: [{ id: 'lunch', price: 70 }] }
const TIER_SEASON = {
  year: 2027,
  sessions: [
    { n: 1, dates: ['2027-06-07', '2027-06-08', '2027-06-09', '2027-06-10', '2027-06-11'] },
    { n: 2, dates: ['2027-06-14', '2027-06-15', '2027-06-16', '2027-06-17', '2027-06-18'] },
  ],
}
/** 8.5 → "8:30am"; the check's own English form. */
const hclock = (h, suffix = true) => {
  const whole = Math.floor(h)
  const m = Math.round((h - whole) * 60)
  const h12 = whole > 12 ? whole - 12 : whole
  return `${m ? `${h12}:${String(m).padStart(2, '0')}` : h12}${suffix ? (h >= 12 ? 'pm' : 'am') : ''}`
}
const hspan = (a, b) => `${hclock(a, (a >= 12) !== (b >= 12))}–${hclock(b)}`
const T_AM = [8.5, 11.5]
const T_PM = [12.5, 15.5]
const T_FULL = [8.5, 15.5]

/** One display + builder row of the tiered school; `amount` null = priced by its vendor. */
function tierRow(name, ages, [ageMin, ageMax], amount, sessions, [start, end], extra = {}) {
  return {
    name,
    desc: 'An invented camp.',
    category: 'test',
    categoryLabel: 'Test',
    grades: [],
    gradeLabel: ages,
    days: [],
    dayLabel: 'Mon–Fri',
    price: amount == null ? 'See Website' : '$' + amount.toLocaleString('en-US'),
    hours: hspan(start, end),
    weeks: sessions.map((n) => `S${n}`).join(', '),
    ...(amount == null ? { priceAtVendor: true } : { amount }),
    ageMin,
    ageMax,
    offerings: sessions.map((session) => ({ session, start, end })),
    ...extra,
  }
}

/** Index = camp id. */
export const TIER_CAMPS = [
  /* 0 */ tierRow('Little Explorers', '3.5–4.5y', [3.5, 4.5], 250, [1, 2], T_AM),
  /* 1 */ tierRow('Day Camp', '5–7y', [5, 7], 500, [1, 2], T_FULL, { lunchIncluded: true }),
  /* 2 */ tierRow('Art Studio', '5–10y', [5, 10], 285, [1, 2], T_AM),
  /* 3 */ tierRow('Chess Club', '5–10y', [5, 10], 285, [1, 2], T_PM),
  /* 4 */ tierRow('Tennis Co.', '7–16y', [7, 16], null, [1, 2], [8.5, 15]),
  /* 5 */ tierRow('Robot Build', '8–12y', [8, 12], 550, [2], T_FULL),
]

export const TIER_PROGRAM = {
  catalog: {
    headline: 'Every camp in the invented tiered summer.',
    agesNotGrades: true,
    categoryFilters: [{ token: 'All', label: 'All' }],
    dayFilters: [],
    gradeFilters: [],
    camps: TIER_CAMPS,
    flags: [],
    sources: [],
  },
  costPlanner: {
    headline: 'What an invented tiered summer costs.',
    maxWeeks: 2,
    defaultWeeks: 2,
    tiers: [{ id: 'standard', label: 'Half day', panelLabel: 'Half day', price: 285 }],
    defaultTier: 'standard',
    addons: [
      { id: 'before', label: 'Before Care 7:30–8:30am', price: 75 },
      { id: 'after1', label: 'After Care to 4:30pm', price: 95 },
      { id: 'after2', label: 'After Care to 5:30pm', price: 160 },
      { id: 'lunch', label: 'Lunch (5 days)', price: 70 },
    ],
    fees: [
      { label: 'Registration fee (per family, per season)', value: '$50.00', amount: 50 },
      { label: 'Super Care (Before Care and After Care to 5:30pm) is $210 a week.', note: true },
    ],
  },
  scheduleBuilder: {
    headline: 'Pick real camps week by week.',
    subhead: 'Two invented sessions, June 7 to June 18, 2027.',
    season: TIER_SEASON,
    basis: 'age',
    ageAsOf: '2027-08-01',
    rates: TIER_RATES,
    careBundleName: 'Super Care',
    lunch: TIER_LUNCH,
    registrationPer: 'family',
    hours: TIER_HOURS,
    fees: [],
    flags: [],
    sources: [],
  },
}
