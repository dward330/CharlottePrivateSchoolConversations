// Carmel Christian School — Sports research area.
//
// Every figure is traceable to
// source-material/sports/carmel-christian/Carmel Christian - Sports - Redesign Research 2026.md,
// which carries the provenance header, source URLs and gap notes. Figures the
// research could not confirm carry `toVerify` and render a TO VERIFY tag rather
// than being guessed at. The Cup card and the Winning Record corrections come from
// source-material/sports/carmel-christian/Carmel Christian - Sports - Wells Fargo Cup Standings 2020-2026.md.
//
// Carmel renders seven of eight cards. Coaching is intentionally thin (head-coach
// names are not published) and Facilities is omitted-by-absence for a named
// venue ledger — see the gap notes. There is no 1e pro-alumni card: no
// professional athlete who attended Carmel is confirmed (Cade Tyson is a draft
// prospect, not yet pro), so 1e renders only its honors ledger.

import type { SportsProgram } from '../sportsProgram.ts'

const INSIDE = 'https://www.carmelchristianathletics.org/inside-athletics/'
const NEXT_STEPS = 'https://www.carmelchristianathletics.org/inside-athletics/next-steps/'
const CUP_BASE = 'https://www.ncisaa.org/recognition/wells-fargo-cup/'
const ARCHIVE = 'https://archives.ncisaa.org/index.php?sport='

export const carmelChristian: SportsProgram = {
  /* ---------------------------------------------------------- 1a offered -- */
  offered: {
    headline:
      '9 varsity sports across 29 teams — a focused Cougars program in NCISAA 4A, the top private-school classification.',
    subhead:
      'Boys’ basketball, boys’ and girls’ soccer, girls’ volleyball and baseball carry a JV and Middle School ladder. There is no football, lacrosse or track on the current offered list.',
    stats: [
      { value: '9', label: 'distinct varsity sports' },
      // 29 = the level entries in `seasons` below (co-ed cross country and swimming count once per level).
      // The 2026-27 High School Profile says "30 MS, JV, and Varsity athletic teams"; its basis is not
      // stated, and the live team list could not be re-read on 2026-12-19 (plan carmelrefresh), so 29 stays.
      { value: '29', label: 'teams across V · JV · MS' },
      { value: '4A', label: 'NCISAA (was 2A in 2018 and 3A in 2019)' },
      { value: 'Cougars', label: 'Matthews, NC' },
    ],
    seasons: [
      {
        name: 'Fall',
        sports: [
          { name: 'Cross Country (B & G)', levels: ['V', 'MS'] },
          { name: 'Golf (Girls)', levels: ['V'] },
          { name: 'Soccer (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Tennis (Girls)', levels: ['V'] },
          { name: 'Volleyball (Girls)', levels: ['V', 'JV', 'MS'] },
        ],
      },
      {
        name: 'Winter',
        sports: [
          { name: 'Basketball (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Basketball (Girls)', levels: ['V', 'MS'] },
          { name: 'Cheerleading', levels: ['V', 'MS'] },
          { name: 'Swimming (B & G)', levels: ['V', 'MS'] },
        ],
      },
      {
        name: 'Spring',
        sports: [
          { name: 'Baseball', levels: ['V', 'JV', 'MS'] },
          { name: 'Golf (Boys)', levels: ['V'] },
          { name: 'Golf (Co-ed)', levels: ['MS'] },
          { name: 'Soccer (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Tennis (Boys)', levels: ['V', 'MS'] },
        ],
      },
    ],
    footnote:
      'Middle School boys basketball splits into "Blue & Gold" squads to widen participation, and golf runs a co-ed Middle School team in spring. Carmel moved up to NCISAA 4A in 2020–21.',
    sources: [
      { label: 'carmelchristianathletics.org — Inside Athletics', url: INSIDE },
      { label: 'carmelchristian.org — Athletics 101', url: 'https://carmelchristian.org/athletics101' },
    ],
  },

  /* -------------------------------------------------------------- 1b cup -- */
  cup: {
    pointSources: [
      { sport: 'basketball', gender: 'boys', season: 'winter', titleYears: [2022], runnerUpYears: [2021, 2023, 2025] },
      { sport: 'soccer', gender: 'boys', season: 'fall', titleYears: [2020], runnerUpYears: [2021, 2022] },
      { sport: 'tennis', gender: 'boys', season: 'spring', titleYears: [2025] },
    ],
    sources: [
      { label: 'NCISAA Wells Fargo Cup standings, 2025–26', url: `${CUP_BASE}past-champions-2025-2026/` },
      { label: 'NCISAA Wells Fargo Cup standings, 2024–25', url: `${CUP_BASE}past-champions-2024-2025/` },
      { label: 'NCISAA Wells Fargo Cup standings, 2023–24', url: `${CUP_BASE}pastchampions2023-2024/` },
      { label: 'NCISAA Wells Fargo Cup standings, 2022–23', url: `${CUP_BASE}past-champions/past-champions-2022-2023/` },
      { label: 'NCISAA Wells Fargo Cup standings, 2021–22', url: `${CUP_BASE}past-champions/past-champions-2021-2022/` },
      { label: 'NCISAA Wells Fargo Cup standings, 2020–21', url: `${CUP_BASE}past-champions/past-champions-2020-2021/` },
      { label: 'NCISAA Wells Fargo Cup scoring and history', url: `${CUP_BASE}history/` },
      { label: 'NCISAA sport list', url: 'https://www.ncisaa.org/sports/' },
      { label: 'NCISAA playoff results archive', url: 'https://archives.ncisaa.org/' },
      { label: 'NCISAA boys basketball bracket, 2020–21', url: `${ARCHIVE}13&years=2020-2021` },
      { label: 'NCISAA boys basketball bracket, 2021–22', url: `${ARCHIVE}13&years=2021-2022` },
      { label: 'NCISAA boys basketball bracket, 2022–23', url: `${ARCHIVE}13&years=2022-2023` },
      { label: 'NCISAA boys basketball bracket, 2024–25', url: `${ARCHIVE}13&years=2024-2025` },
      { label: 'NCISAA boys soccer bracket, 2020–21', url: `${ARCHIVE}8&years=2020-2021` },
      { label: 'NCISAA boys soccer bracket, 2021–22', url: `${ARCHIVE}8&years=2021-2022` },
      { label: 'NCISAA boys soccer bracket, 2022–23', url: `${ARCHIVE}8&years=2022-2023` },
      { label: 'NCISAA boys tennis bracket, 2024–25', url: `${ARCHIVE}16&years=2024-2025` },
    ],
  },

  /* ----------------------------------------------------------- 1c record -- */
  record: {
    headline:
      'Five recent NCISAA titles — two in boys basketball (2019 3A, 2022 4A), one in boys soccer (2020 4A) and two in boys tennis (2019 Division II, 2025 4A) — behind a string of deep finals runs.',
    subhead:
      '"State" = NCISAA (the private-school association); Carmel does not compete in the public-school NCHSAA.',
    matrixTitle: 'State-title matrix, 2019–26',
    // Columns group finals by the calendar year they were played (Feb 2019 basketball and Nov
    // 2020 soccer; Feb 2022 basketball and the fall 2021 and 2022 soccer finals), so they are headed
    // by calendar year, not by season (plan consistency7 review).
    seasonLabels: ['2019 & 2020 finals', '2021 & 2022 finals', '2023 to 2026 finals'],
    rows: [
      {
        program: 'Boys Basketball',
        cells: [
          { result: 'STATE' },
          { result: 'STATE', record: '26–3' },
          { result: 'RUNNER-UP', record: '28–4' },
        ],
        note: '2A champion 2018 and 3A champion 2019; 4A champion 2022; runner-up 2021, 2023 & 2025',
      },
      {
        program: 'Boys Soccer',
        cells: [
          { result: 'STATE', record: '14–1' },
          { result: 'RUNNER-UP', record: '' },
          { result: 'NONE' },
        ],
        note: 'Four straight finals 2019–2022, winning 4A in 2020',
      },
      {
        program: 'Girls Soccer',
        cells: [
          { result: 'NONE' },
          { result: 'NONE' },
          { result: 'RUNNER-UP', record: '14–5' },
        ],
        note: "Lost the '26 4A final 0–2 to Providence Day",
      },
      {
        program: 'Boys Tennis',
        cells: [
          { result: 'STATE', record: '17–2' },
          { result: 'NONE' },
          { result: 'STATE', record: '17–0' },
        ],
        note: 'Division II champion 2019, beating Cape Fear Academy 5–1 (the middle of three divisions that year); 4A champion 2025, beating Charlotte Latin 5–1 in the final',
      },
    ],
    didNotWin:
      "Christ School took the boys basketball 4A titles Carmel lost in 2023 (48–53) and 2025 (50–73, as Christ School took three straight titles). Cannon took the 2021 boys basketball final (85–94). Rabun Gap-Nacoochee beat Carmel in the 2021 (1–0) and 2022 (1–0) boys soccer 4A finals, and Coastal Christian beat Carmel in the 2019 3A final. Providence Day shut Carmel out for the 2026 girls soccer 4A title (0–2).",
    // Last three complete seasons, 2023–24 to 2025–26, for every sport (user, 2026-12-06,
    // plan consistency7); ties count half. The school's own published figure wins where
    // it has one; otherwise MaxPreps. Sources per bar below; records in source-material.
    bars: [
      // 10-8-1 + 13-5 + 14-5 (MaxPreps season pages (Chrome); 2025–26 = card).
      { program: 'Girls Soccer', record: '37–18–1', pct: 0.67, period: { from: '2023–24', to: '2025–26' } },
      // 18-11 + 18-9 + 14-12 (MaxPreps season pages (Chrome)).
      { program: 'Boys Basketball', record: '50–32', pct: 0.61, period: { from: '2023–24', to: '2025–26' } },
      // 7-9 + 10-6 + 9-7-1 (MaxPreps season pages (Chrome)).
      { program: 'Boys Soccer', record: '26–22–1', pct: 0.541, period: { from: '2023–24', to: '2025–26' } },
      // Highlight bars: one past season or era each, beside the 3-season record.
      { program: 'Boys Basketball', record: '26–3', pct: 0.897, period: { from: '2021–22' }, tag: 'STATE' },
      { program: 'Boys Soccer', record: '14–1', pct: 0.933, period: { from: '2020–21' }, tag: 'STATE' },
    ],
    seasonDetail: [
      {
        program: 'Boys Basketball',
        text: '2021: lost the 4A final 85–94 to Cannon (Feb 27, 2021). 2022: NCISAA 4A champion — beat Greensboro Day 71–66 on Feb 26, 2022 at Wingate, Cade Tyson scoring 31. 2023: 28–4, lost the 4A final 48–53 to Christ School (Feb 25, 2023) behind a Jaeden Mustaf-led team. 2025: reached the 4A final again and lost 50–73 to Christ School (Feb 22, 2025), which three-peated. Season records, state finals included (MaxPreps): 2021–22 26–3, 2022–23 28–4. MaxPreps season records for earlier years: 2016–17 21–6, 2015–16 22–8.',
      },
      {
        program: 'Boys Soccer',
        text: '2020: NCISAA 4A champion — beat Rabun Gap-Nacoochee 2–0, finishing 14–1. This was the middle of four straight finals: lost the 2019 3A final to Coastal Christian, won 2020, then lost the 2021 (1–0) and 2022 (1–0) 4A finals to Rabun Gap.',
      },
      {
        program: 'Girls Soccer',
        text: '2026: reached the NCISAA 4A final and lost 0–2 to Providence Day (May 16, 2026), finishing 14–5. The school’s athletics site celebrates a 2025-26 state champions run. The NCISAA bracket and the Cup totals have Carmel as the runner-up.',
      },
      {
        program: 'Boys Tennis',
        text: '2025: NCISAA 4A champion — beat Charlotte Latin 5–1 in the May 17 final at Providence Day, finishing 17–0.',
      },
    ],
    sources: [
      { label: 'NCISAA boys basketball bracket, 2021–22', url: `${ARCHIVE}13&years=2021-2022` },
      {
        label: 'HighSchoolOT — 2023 boys basketball 4A final (Christ School 53–48)',
        url: 'https://www.highschoolot.com/story/christ-school-edges-carmel-christian-for-ncisaa-4a-boys-basketball-title/20736737/',
      },
      {
        label: 'HighSchoolOT — 2020 boys soccer 4A title (2–0 over Rabun Gap)',
        url: 'https://www.highschoolot.com/story/carmel-christian-beats-rabun-gap-to-win-4a-soccer-title/19375567/',
      },
      {
        label: 'HighSchoolOT — 2026 girls soccer 4A final (0–2 to Providence Day)',
        url: 'https://www.highschoolot.com/story/providence-day-shuts-out-carmel-christian-for-third-straight-ncisaa-4a-girls-soccer-championship/22359052/',
      },
      { label: 'NCISAA boys basketball bracket, 2017–18 (2A)', url: `${ARCHIVE}13&years=2017-2018` },
      { label: 'NCISAA boys basketball bracket, 2018–19', url: `${ARCHIVE}13&years=2018-2019` },
      { label: 'NCISAA boys basketball bracket, 2020–21', url: `${ARCHIVE}13&years=2020-2021` },
      { label: 'NCISAA boys basketball bracket, 2024–25', url: `${ARCHIVE}13&years=2024-2025` },
      { label: 'NCISAA boys tennis bracket, 2018–19 (Division II)', url: `${ARCHIVE}16&years=2018-2019` },
      { label: 'NCISAA boys tennis bracket, 2024–25', url: `${ARCHIVE}16&years=2024-2025` },
      { label: 'NCISAA girls soccer bracket, 2025–26', url: `${ARCHIVE}17&years=2025-2026` },
      { label: 'MaxPreps — Carmel Christian boys basketball, 2025–26', url: 'https://www.maxpreps.com/nc/matthews/carmel-christian-cougars/basketball/25-26/schedule/' },
      { label: 'MaxPreps — Carmel Christian boys soccer, 2025–26', url: 'https://www.maxpreps.com/nc/matthews/carmel-christian-cougars/soccer/25-26/schedule/' },
      { label: 'MaxPreps — Carmel Christian girls soccer, 2025–26', url: 'https://www.maxpreps.com/nc/matthews/carmel-christian-cougars/soccer/girls/spring/25-26/schedule/' },
      { label: 'MaxPreps — Carmel Christian boys basketball history', url: 'https://www.maxpreps.com/nc/matthews/carmel-christian-cougars/basketball/history/' },
    ],
  },

  /* --------------------------------------------------------- 1d pipeline -- */
  pipeline: {
    headline:
      '20 college commitments across the classes of 2024–26 — six Division I and one Power 4, a South Carolina tennis signee.',
    subhead:
      'Built from the school’s own "Next Steps" list of college signees and its signing-day posts. This site added the division and conference labels from each college’s NCAA or NAIA status.',
    funnel: [
      {
        label: 'Committed to college athletics',
        hint: '(all divisions, 2024–26)',
        derive: 'all',
        width: 1,
        shade: 'pale',
      },
      { label: 'NCAA Division I', hint: '(basketball and tennis)', derive: 'd1', width: 0.3, shade: 'mid' },
      {
        label: 'Power 4',
        hint: '(SEC · Big Ten · ACC · Big 12)',
        derive: 'p4',
        width: 0.05,
        shade: 'full',
      },
    ],
    funnelNote:
      'Four of the six Division I commits are basketball players. They signed with mid-major programs (Division I programs outside the biggest conferences) in the Big South, Sun Belt and Southern conferences. The other two are tennis players. One of them is Carmel’s Power 4 signee, Gabe Avram (’24), at South Carolina in the SEC. Kam Taylor counts at UNC Asheville, his commitment out of Carmel, not in the ACC.',
    sportBars: [
      { sport: 'Basketball', match: ['Basketball'] },
      { sport: 'Tennis', match: ['Tennis'] },
    ],
    realityCheck:
      'Most Carmel signees land in NCAA Division II and III. Baseball: Lander, USC Aiken, Bluefield State and Ferrum. Basketball: Fayetteville State and Johnson & Wales, and WVU Tech in the NAIA. Golf: North Greenville and Randolph-Macon. Volleyball: Winston-Salem State. Tennis is the program’s second pipeline, with six signees in the classes of 2024 and 2025, from the SEC to Johns Hopkins. The school’s list also includes a college dance-team signee. Carmel has no varsity dance team, so that signing is not counted or listed here.',
    rankedRecruits:
      'Cade Tyson (’22) was 2022 NC Mr. Basketball and left as the program’s recruiting headliner. He signed with Belmont and was a 2026 NBA G League Draft Combine and Portsmouth invitee. Jaeden Mustaf, all-state at Carmel and son of ex-NBA Jerrod Mustaf, led the 2022–23 team to 28–4 and the state final before signing with Georgia Tech. Cody Peck (6\'10", four-star, top-100 → Dayton) is often linked to Carmel but played only two seasons there and graduated elsewhere. He is not a Carmel commit.',
    roster: [
      { cls: "'26", name: 'Logan Johnson', sport: 'Basketball', college: 'UNC Asheville', conf: 'Big South', level: 'D1' },
      { cls: "'26", name: 'Caden Tarr', sport: 'Baseball', college: 'Lander', conf: 'Peach Belt', level: 'D2' },
      { cls: "'26", name: 'James Wood', sport: 'Basketball', college: 'WVU Tech', conf: 'NAIA', level: 'NAIA' },
      { cls: "'25", name: 'Bryce Slay', sport: 'Basketball', college: 'Marshall', conf: 'Sun Belt', level: 'D1' },
      { cls: "'25", name: 'Braylen Bowman', sport: 'Basketball', college: 'UNC Greensboro', conf: 'Southern', level: 'D1' },
      { cls: "'25", name: 'Mark Agafonov', sport: 'Tennis', college: 'Queens (Charlotte)', conf: 'ASUN', level: 'D1' },
      { cls: "'25", name: 'Landon Boyd', sport: 'Baseball', college: 'USC Aiken', conf: 'Peach Belt', level: 'D2' },
      { cls: "'25", name: 'Chandler Kennedy', sport: 'Basketball', college: 'Fayetteville State', conf: 'CIAA', level: 'D2' },
      { cls: "'25", name: 'David Rodriguez', sport: 'Baseball', college: 'Bluefield State', conf: 'CIAA', level: 'D2' },
      { cls: "'25", name: 'Sienna Jauch', sport: 'Golf', college: 'North Greenville', conf: 'Conference Carolinas', level: 'D2' },
      { cls: "'25", name: 'Noah Daniels', sport: 'Tennis', college: 'Anderson (SC)', conf: 'SAC', level: 'D2' },
      { cls: "'25", name: 'Christopher Grace', sport: 'Tennis', college: 'Anderson (SC)', conf: 'SAC', level: 'D2' },
      { cls: "'25", name: 'Anderson Rider', sport: 'Baseball', college: 'Ferrum', conf: 'ODAC', level: 'D3' },
      { cls: "'25", name: 'Miles Leaks', sport: 'Basketball', college: 'Johnson & Wales (Charlotte)', conf: 'C2C', level: 'D3' },
      { cls: "'25", name: 'Ben Price', sport: 'Tennis', college: 'Hampden-Sydney', conf: 'ODAC', level: 'D3' },
      { cls: "'24", name: 'Gabe Avram', sport: 'Tennis', college: 'South Carolina', conf: 'SEC', level: 'P4' },
      { cls: "'24", name: 'Kam Taylor', sport: 'Basketball', college: 'UNC Asheville', conf: 'Big South', level: 'D1' },
      { cls: "'24", name: 'Jazmyne Slay', sport: 'Volleyball', college: 'Winston-Salem State', conf: 'CIAA', level: 'D2' },
      { cls: "'24", name: 'Owen Akers', sport: 'Tennis', college: 'Johns Hopkins', conf: 'Centennial', level: 'D3' },
      { cls: "'24", name: 'Cole Bryant', sport: 'Golf', college: 'Randolph-Macon', conf: 'ODAC', level: 'D3' },
      // Class of 2027 — public commitments, verbal or signed; not in the funnel or the window Compare rows
      { cls: "'27", name: 'Mason Frey', sport: 'Boys Soccer', college: 'Navy', conf: 'Patriot', level: 'D1' },
      { cls: "'27", name: 'Sophie Lorraine', sport: 'Swimming', college: 'Carson-Newman', conf: 'SAC', level: 'D2' },
      { cls: "'27", name: 'Cailyn Houghton', sport: 'Acrobatics & Tumbling', college: 'Gannon', conf: 'PSAC', level: 'D2' },
    ],
    rosterNote:
      'Every row is from the school’s own "Next Steps" signee list or its signing-day and news posts. This site added the level labels (P4 / D1 / D2 / D3 / NAIA) and conferences from each college’s status. P4 = SEC · Big Ten · ACC · Big 12. The Class of 2026 rows are the signees the school has announced so far. The school’s list for that class is not yet published. The Class of 2027 rows are current seniors with a public commitment, verbal or signed. These rows are not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the class graduates. They are counted in Current seniors committed.',
    sources: [
      { label: 'carmelchristianathletics.org — Next Steps (college commits)', url: NEXT_STEPS },
      {
        label: 'carmelchristianathletics.org — National Signing Day (Johnson, Tarr)',
        url: 'https://www.carmelchristianathletics.org/cougar-athletics-celebrate-national-signing-day/',
      },
      { label: 'carmelchristian.org — James Wood commits to WVU Tech', url: 'https://www.carmelchristian.org/apps/news/show_news.jsp?REC_ID=1030111&id=0' },
      { label: 'South Carolina — men’s tennis roster (Gabe Avram)', url: 'https://gamecocksonline.com/sports/mten/roster/' },
      { label: 'HighSchoolOT — NC boys tennis recruiting tracker', url: 'https://www.highschoolot.com/story/north-carolina-high-school-boys-tennis-recruiting-tracker/21296827/' },
      { label: 'Carmel Christian on Instagram — signing day, November 10, 2026', url: 'https://www.instagram.com/p/Dfk0oP1DEkx/' },
      { label: 'Charlotte Soccer Academy — Class of 2027 commitments (Frey)', url: 'https://charlottesocceracademy.com/commitments-and-alumni/' },
      { label: 'Gannon — acrobatics & tumbling is an NCAA championship sport', url: 'https://gannonsports.com/news/2026/1/16/general-gannon-celebrates-ncaa-championship-status-for-acrobatics-tumbling.aspx' },
    ],
  },

  /* ----------------------------------------------------------- 1e honors -- */
  honors: {
    headline:
      'An NC Mr. Basketball and a high-major recruiting pipeline out of the basketball program.',
    subhead:
      'Carmel does not publish a list of alumni who turned pro. The names below earned recruiting and player-of-the-year honors.',
    pros: [],
    honors: [
      {
        label: 'NC Mr. Basketball',
        text: 'Cade Tyson (’22) — 2022 North Carolina Mr. Basketball. He averaged 24.0 points per game as a senior and scored 31 in the state-title win over Greensboro Day. Belmont → UNC → Minnesota; a 2026 NBA G League Draft Combine and Portsmouth invitee (a draft prospect, not yet a pro).',
        tag: 'Statewide, 1 per year',
        tagStyle: 'accent',
      },
      {
        label: 'High-major recruiting',
        text: 'Jaeden Mustaf — all-state at Carmel, led the 2022–23 team to 28–4 and the state final, and the son of ex-NBA player Jerrod Mustaf. Georgia Tech → Indiana (April 2026). He transferred in from DeMatha. It is not yet public whether he graduated from Carmel.',
        tag: 'National recruit',
        tagStyle: 'accent',
      },
      {
        label: 'All-conference',
        text: 'Kam Taylor (’24) — first-team All-Big South (18.9 ppg as a sophomore) at UNC Asheville before transferring to Florida State.',
        tag: 'League level',
        tagStyle: 'outline',
      },
    ],
    sources: [
      { label: 'carmelchristianathletics.org — Next Steps (college commits)', url: NEXT_STEPS },
      { label: 'MaxPreps — Carmel Christian boys basketball history', url: 'https://www.maxpreps.com/nc/matthews/carmel-christian-cougars/basketball/history/' },
    ],
  },

  /* --------------------------------------------------------- 1f coaching -- */
  coaching: {
    headline:
      'Athletic Director Grant Coffey leads the Cougars program; individual head-coach names, tenures and records are not published.',
    subhead: 'Athletic Director: Grant Coffey, BEd, CAA.',
    featured: [],
    tenure: [],
    worthKnowing:
      'Carmel does not publish its head coaches’ names, tenures or career records, so ask the athletics office.',
    sources: [
      { label: 'carmelchristianathletics.org — Inside Athletics (AD contact)', url: INSIDE },
    ],
  },

  /* -------------------------------------------------------- 1h national -- */
  national: {
    headline:
      'A first-wave NIL deal for a Carmel basketball alumnus — Bryce Slay signed with a national brand in August 2025.',
    subhead:
      'Carmel competes in NCISAA 4A, the top private-school classification; no team national-poll ranking is published.',
    stats: [
      { value: '4A', label: 'NCISAA top classification' },
      { value: 'Aug 12 2025', label: 'Bryce Slay NIL deal announced' },
      { value: '4', label: 'D1 basketball signees, 2024–26' },
    ],
    schedule: [],
    nil: [
      {
        date: 'August 12, 2025',
        text: 'Class of 2025 basketball alumnus Bryce Slay signed his first NIL deal, with College HUNKS (College Hunks Hauling Junk & Moving). He was described as among the first Charlotte high-school graduates to secure such an agreement. No dollar figure was disclosed. His parents, Tamar (ex-Charlotte Bobcats) and Celeste Slay, initiated the deal. Slay had committed to Marshall.',
        highlight: true,
        tag: "CARMEL'S FIRST",
      },
    ],
    sources: [
      {
        label: 'WCCB Charlotte — Bryce Slay NIL deal',
        url: 'https://www.wccbcharlotte.com/2025/08/12/local-high-school-star-athlete-signs-nil-deal-with-national-brand/',
      },
      {
        label: 'carmelchristian.org — Bryce Slay NIL alumnus feature',
        url: 'https://carmelchristian.org/apps/news/show_news.jsp?REC_ID=980022&id=0',
      },
    ],
  },
}
