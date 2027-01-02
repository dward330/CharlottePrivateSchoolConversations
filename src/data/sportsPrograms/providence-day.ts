// Providence Day School — Sports research area.
//
// Every figure is traceable to
// source-material/sports/providence-day/Providence Day - Sports - Redesign Research 2026.md,
// which carries the provenance header, source URLs and gap notes. Figures the
// research could not confirm carry `toVerify` and render a TO VERIFY tag rather
// than being guessed at.
//
// All eight cards render for PD — it is the only school in the set with a
// documented NIL story tied to a named athlete.
//
// The Cup card's results come from the shared ledger (data/wellsFargoCup.ts);
// only its point sources and citations live here, traceable to
// source-material/sports/providence-day/Providence Day - Sports - Wells Fargo Cup Standings 2020-2026.md.

import type { SportsProgram } from '../sportsProgram.ts'

const PDS = 'https://www.pdschargers.com/more/about-pds-athletics/'
const CHAMPS =
  'https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/'
const NEXT_LEVEL = 'https://www.pdschargers.com/more/honors-hall-of-fame-wells-fargo-cup/'
const CUP_BASE = 'https://www.ncisaa.org/recognition/wells-fargo-cup/'
const PROFILE_2627 =
  'https://resources.finalsite.net/images/v1787160331/provday/uoyzvocbz4fm51bh8lqd/Collegeguidancecollegeprofile26-27updated.pdf'

export const providenceDay: SportsProgram = {
  /* ---------------------------------------------------------- 1a offered -- */
  offered: {
    headline:
      '27 varsity programs, 66 teams total.',
    subhead:
      'Sports are open to grades 7–12, and historically over 80% of students play. Most varsity sports carry a JV and Middle School ladder beneath them.',
    stats: [
      { value: '27', label: 'varsity sports / programs' },
      { value: '66', label: 'teams across V · JV · MS' },
      { value: '7–12', label: 'grades eligible to compete' },
      { value: 'NCISAA', label: '4A state · CISAA conference' },
    ],
    seasons: [
      {
        name: 'Fall',
        note: '9 varsity',
        sports: [
          { name: 'Football', levels: ['V', 'JV', 'MS'] },
          { name: 'Cross Country (B & G)', levels: ['V', 'MS'] },
          { name: 'Field Hockey', levels: ['V', 'JV', 'MS'] },
          { name: 'Soccer (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Tennis (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Volleyball (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Golf (Girls)', levels: ['V', 'MS'] },
          { name: 'Cheerleading', levels: ['V', 'MS'] },
        ],
      },
      {
        name: 'Winter',
        note: '9 varsity',
        sports: [
          { name: 'Basketball (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Basketball (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Swimming (B & G)', levels: ['V', 'MS'] },
          { name: 'Wrestling', levels: ['V', 'MS'] },
          { name: 'Indoor Track (B & G)', levels: ['V'] },
          { name: 'Dance', levels: ['V'] },
          { name: 'Cheerleading (Winter)', levels: ['V', 'MS'] },
        ],
      },
      {
        name: 'Spring',
        note: '9 varsity',
        sports: [
          { name: 'Baseball', levels: ['V', 'JV', 'MS'] },
          { name: 'Lacrosse (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Lacrosse (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Soccer (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Tennis (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Track & Field (B & G)', levels: ['V', 'MS'] },
          { name: 'Softball', levels: ['V', 'MS'] },
          { name: 'Golf (Boys)', levels: ['V', 'MS'] },
        ],
      },
    ],
    footnote:
      'Counting boys’ and girls’ teams separately, PD has 27 varsity programs. The other ~39 of its 66 teams are JV and Middle School squads. Middle School splits larger sports into "Blue" and "Red" squads so more students can play. As of 2025–26, football plays in the new NCISAA "Big South" conference with Charlotte Latin, Charlotte Christian and Charlotte Country Day. PD went 3–0 and finished first.',
    sources: [
      { label: 'pdschargers.com Athletics Directory', url: PDS },
      {
        label: 'MaxPreps team index',
        url: 'https://www.maxpreps.com/nc/charlotte/providence-day-chargers/',
      },
      {
        label: 'SBLive — 2025 football schedule',
        url: 'https://www.si.com/high-school/north-carolina/a-closer-look-at-providence-day-s-2025-football-schedule-01jprqcq455s',
      },
    ],
  },

  /* -------------------------------------------------------------- 1b cup -- */
  cup: {
    // Every NCISAA sport, every season from 2020–21 to 2025–26, read 2027-01-02: a
    // sport is here with one title, or with two or more second places. The evidence
    // per finish is in the Cup Standings record named above (plan consistency11).
    pointSources: [
      { sport: 'soccer', gender: 'girls', season: 'spring', titleYears: [2021, 2022, 2024, 2025, 2026], runnerUpYears: [2023] },
      { sport: 'football11', gender: 'boys', season: 'fall', titleYears: [2021, 2022, 2023, 2025], runnerUpYears: [2024] },
      { sport: 'trackField', gender: 'boys', season: 'spring', titleYears: [2021, 2022, 2023], runnerUpYears: [2024] },
      { sport: 'trackField', gender: 'girls', season: 'spring', titleYears: [2021, 2022], runnerUpYears: [2023, 2024, 2025] },
      { sport: 'lacrosse', gender: 'girls', season: 'spring', titleYears: [2025, 2026], runnerUpYears: [2023] },
      { sport: 'fieldHockey', gender: 'girls', season: 'fall', titleYears: [2020, 2022], runnerUpYears: [2021] },
      { sport: 'crossCountry', gender: 'boys', season: 'fall', titleYears: [2020, 2023] },
      { sport: 'lacrosse', gender: 'boys', season: 'spring', titleYears: [2021], runnerUpYears: [2023, 2024] },
      { sport: 'wrestling', gender: 'boys', season: 'winter', titleYears: [2022], runnerUpYears: [2021, 2023] },
      { sport: 'swimming', gender: 'girls', season: 'winter', titleYears: [2026], runnerUpYears: [2025] },
      { sport: 'crossCountry', gender: 'girls', season: 'fall', titleYears: [2023], runnerUpYears: [2021] },
      { sport: 'tennis', gender: 'girls', season: 'fall', titleYears: [], runnerUpYears: [2020, 2023, 2024] },
      { sport: 'tennis', gender: 'boys', season: 'spring', titleYears: [], runnerUpYears: [2023, 2024] },
      { sport: 'golf', gender: 'girls', season: 'fall', titleYears: [], runnerUpYears: [2024, 2025] },
      { sport: 'basketball', gender: 'boys', season: 'winter', titleYears: [], runnerUpYears: [2024, 2026] },
      { sport: 'basketball', gender: 'girls', season: 'winter', titleYears: [], runnerUpYears: [2024, 2026] },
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
      { label: 'High School OT — 2025–26 NCISAA champions in every sport', url: CHAMPS },
      { label: 'WBTV — 2025 football state final', url: 'https://www.wbtv.com/2025/11/22/providence-day-tops-christian-42-6-ncisaa-division-i-state-championship/' },
      { label: 'NCISAA playoff results archive', url: 'https://archives.ncisaa.org/' },
      { label: 'NCISAA — 2021 wrestling team results', url: 'https://archives.ncisaa.org/index.php?sport=14&years=2020-2021' },
      { label: 'NCISAA — 2022 wrestling team results', url: 'https://archives.ncisaa.org/index.php?sport=14&years=2021-2022' },
      { label: 'NCISAA — 2023 wrestling team results', url: 'https://admin.ncisaa.org/uploads/Docs/Wrestling%20Team%20scores-2023.pdf' },
      { label: 'NCISAA — 2025 swimming team scores', url: 'https://admin.ncisaa.org/uploads/SWIMMING/2025/division%201%20scores.pdf' },
      { label: 'NCISAA — 2021 track results', url: 'https://admin.ncisaa.org/uploads/NCISAA%20D1%20Results.pdf' },
      { label: 'Christ School — 2022 track team scores', url: 'https://www.christschool.org/article/track-claims-five-gold-medals-places-2nd-state-track-meet' },
      { label: 'Yahoo News — 2022 track finals, boys and girls', url: 'https://news.yahoo.com/ncisaa-saturday-rewind-weather-delays-210719781.html' },
      { label: 'MileSplit — 2023 track results', url: 'https://nc.milesplit.com/meets/555797-ncisaa-division-i-state-championships-2023/results/938443/raw' },
      { label: 'Yahoo Sports — 2024 track finals, boys and girls', url: 'https://sports.yahoo.com/super-saturday-seven-charlotte-area-011100010.html' },
      { label: 'NCISAA — 2025 track results', url: 'https://admin.ncisaa.org/uploads/Docs/NCISAA%20D1%20Final%20Results.pdf' },
      { label: 'Mitchell Timing — 2020 cross country results', url: 'http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2020/' },
      { label: 'Mitchell Timing — 2021 cross country results', url: 'http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2021/' },
      { label: 'Mitchell Timing — 2023 cross country results', url: 'http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Cross_Country_Championships_2023/' },
      { label: 'HighSchoolOT — 2024 girls golf team scores', url: 'https://www.highschoolot.com/story/sophomore-jenna-kim-3-peats-ncisaa-di-girls-golf-title-as-does-durham-academy/21683327/' },
      { label: 'NCISAA — 2025 girls golf team results', url: 'https://admin.ncisaa.org/uploads/25-26%20Championship%20Logos/NCISAA%20Division%20I%20Girls%20Golf%20Team%20Results.pdf' },
    ],
  },

  /* ----------------------------------------------------------- 1c record -- */
  record: {
    headline:
      'Four NCISAA 4A state titles in 2025–26 — tied for the most of any 4A school in North Carolina that year.',
    subhead:
      'In fall 2026 PD won football again and was the girls tennis runner-up. "State" = NCISAA (the private-school association); PD does not compete in the public-school NCHSAA.',
    seasonLabels: ["'23–24", "'24–25", "'25–26"],
    rows: [
      {
        program: 'Football',
        cells: [
          { result: 'STATE', record: '12–1' },
          { result: 'RUNNER-UP', record: '9–3' },
          { result: 'STATE', record: '13–0' },
        ],
        note: '5 titles in 6 seasons, 2021–26; 2025 was the first undefeated season in program history',
      },
      {
        program: 'Girls Soccer',
        cells: [
          { result: 'STATE', record: '24–1–1' },
          // MaxPreps 2024-25 schedule: "Overall 22-2-1", through the May 17 final.
          { result: 'STATE', record: '22–2–1' },
          { result: 'STATE', record: '18–4–1' },
        ],
        note: 'Three-peat — strongest single program',
      },
      {
        program: 'Girls Lacrosse',
        cells: [
          { result: 'NONE' },
          { result: 'STATE', record: '20–1' },
          { result: 'STATE', record: '13–8' },
        ],
        note: "First-ever title in '25, then repeated",
      },
      {
        program: 'Girls Swimming',
        cells: [
          { result: 'NONE' },
          // 2025 Division I: Charlotte Country Day 385, Providence Day 314, Cary Academy 313.
          { result: 'RUNNER-UP', record: 'meet-scored' },
          { result: 'STATE', record: 'meet-scored' },
        ],
        // 420–328 is 92. HighSchoolOT's text says "88 points clear" above its own 420 and 328,
        // so no margin is printed (plan consistency11, review pass 2).
        note: 'Won the 2026 D1 meet on depth',
      },
      {
        program: 'Boys Basketball',
        cells: [
          { result: 'RUNNER-UP', record: '25–9' },
          // MaxPreps 24-25 schedule: "Overall 27-5" (read 2026-12-06). The 24–7 the card used to
          // carry is from the Win-Loss Records PDF, citing HighSchoolOT's 2025 bracket. The two
          // sources disagree; by the user's ruling of 2026-12-06 (plan consistency8, PD-X1),
          // MaxPreps wins.
          { result: 'SEMIFINAL', record: '27–5' },
          { result: 'RUNNER-UP', record: '23–7' },
        ],
        note: 'Elite but title-less in this window',
      },
      {
        program: 'Girls Basketball',
        cells: [
          // No record: the bracket prints 21–9 going INTO the final PD lost, and the matrix holds
          // season-ending records. Do not type a computed one (plan consistency5, PD-U2, review 1).
          { result: 'RUNNER-UP', toVerify: true },
          { result: 'NONE' },
          { result: 'RUNNER-UP', toVerify: true },
        ],
        note: "Lost the '24 and '26 finals to Cannon",
      },
      // The eight rows below finish what the Cup card lists inside these three seasons
      // (plan consistency11). Appended, never inserted: the overlays key on the index. A
      // lost final carries no record, for the reason given on Girls Basketball above.
      {
        program: 'Boys Track & Field',
        cells: [{ result: 'RUNNER-UP', record: 'meet-scored' }, { result: 'NONE' }, { result: 'NONE' }],
        note: 'Won in 2021, 2022 and 2023, then second to Christ School in 2024',
      },
      {
        program: 'Girls Track & Field',
        cells: [
          { result: 'RUNNER-UP', record: 'meet-scored' },
          { result: 'RUNNER-UP', record: 'meet-scored' },
          { result: 'NONE' },
        ],
        // 2024: 138 to 125. 2025: 107.5 to 107.
        note: 'Second to Charlotte Country Day in 2024 and 2025, the second time by half a point',
      },
      {
        program: 'Boys Cross Country',
        // Fall 2023: 87 to 90. Fall 2024: 5th. Fall 2025: 11th.
        cells: [{ result: 'STATE', record: 'meet-scored' }, { result: 'NONE' }, { result: 'NONE' }],
        note: 'Won the 2023 meet by three points over Charlotte Country Day',
      },
      {
        program: 'Girls Cross Country',
        // Fall 2024: 8th. Fall 2025: 5th.
        cells: [{ result: 'STATE', record: 'meet-scored' }, { result: 'NONE' }, { result: 'NONE' }],
        note: 'Won the 2023 meet, 41 points to Charlotte Country Day’s 83 (the lower score wins)',
      },
      {
        program: 'Girls Tennis',
        cells: [
          { result: 'RUNNER-UP', toVerify: true },
          { result: 'RUNNER-UP', toVerify: true },
          { result: 'NONE' },
        ],
        note: 'Lost the 2023 and 2024 finals to Charlotte Country Day',
      },
      {
        program: 'Boys Tennis',
        cells: [{ result: 'RUNNER-UP', toVerify: true }, { result: 'NONE' }, { result: 'NONE' }],
        note: 'Lost the 2024 final 5–4 to Cary Academy',
      },
      {
        program: 'Boys Lacrosse',
        cells: [{ result: 'RUNNER-UP', toVerify: true }, { result: 'NONE' }, { result: 'NONE' }],
        note: 'Lost the 2024 final 8–7 to Cannon',
      },
      {
        program: 'Girls Golf',
        cells: [
          { result: 'NONE' },
          { result: 'RUNNER-UP', record: 'meet-scored' },
          { result: 'RUNNER-UP', record: 'meet-scored' },
        ],
        note: 'Tied Charlotte Latin at 476 strokes in 2025 and lost the tiebreak',
      },
    ],
    didNotWin:
      'In 2025–26: boys basketball (Forsyth Country Day) · girls basketball (Cannon) · boys cross country, boys soccer & boys track (Christ School) · girls cross country, girls track, boys lacrosse & boys tennis (Durham Academy) · wrestling and both golf titles (Charlotte Latin) · field hockey & girls tennis (Charlotte Country Day) · boys swimming (Cary Academy) · baseball (Charlotte Christian) · volleyball (North Raleigh Christian).',
    bars: [
      { program: 'Football', record: '34–4', pct: 0.895, period: { from: '2023–24', to: '2025–26' } },
      // 24–1–1 (2023–24) + 22–2–1 (2024–25, MaxPreps, read in Chrome 2026-12-06) + 18–4–1
      // (2025–26). Ties count half, as before: (64 + 1.5) ÷ 74.
      { program: 'Girls Soccer', record: '64–7–3', pct: 0.885, period: { from: '2023–24', to: '2025–26' } },
      // 25–9 + 27–5 (2024–25, MaxPreps) + 23–7 (card cells): 75 ÷ 96 = .78125.
      { program: 'Boys Basketball', record: '75–21', pct: 0.781, period: { from: '2023–24', to: '2025–26' } },
      // 14-6 (2023–24, MaxPreps girls lacrosse history) + 20–1 + 13–8 (card cells).
      { program: 'Girls Lacrosse', record: '47–15', pct: 0.758, period: { from: '2023–24', to: '2025–26' } },
    ],
    seasonDetail: [
      {
        program: 'Football',
        text: '2023 12–1 (state champion) · 2024 9–3 (runner-up, lost 42–39 to Rabun Gap-Nacoochee, GA) · 2025 13–0 (champion; beat Charlotte Christian 42–6 behind three Zaid Lott touchdown passes — the first undefeated season in program history) · 2026 champion again on November 20, beating Rabun Gap-Nacoochee 34–18 for a second straight title.',
      },
      {
        program: 'Boys Basketball',
        text: "'23–24 25–9 (lost the final to Christ School) · '24–25 27–5 (semifinal) · '25–26 23–7 (lost the final 69–59 to Forsyth Country Day).",
      },
      {
        program: 'Girls Soccer',
        text: '2026: beat Carmel Christian 2–0 for a third straight title, finishing 18–4–1, with Grayson Dudley scoring both goals. In 2024–25 the team went 22–2–1 and won the final 1–0 in overtime over Charlotte Latin.',
      },
      {
        program: 'Girls Swimming',
        text: '2026 NCISAA D1 meet: 420 points to Charlotte Country Day’s 328 — PD won just 2 of 11 events but took the meet on depth, ending Country Day’s two-year run.',
      },
    ],
    sources: [
      { label: 'HighSchoolOT — 2025–26 NCISAA champions in every sport', url: CHAMPS },
      { label: 'MaxPreps — Providence Day girls soccer, 2024–25 schedule', url: 'https://www.maxpreps.com/nc/charlotte/providence-day-chargers/soccer/girls/spring/24-25/schedule/' },
      {
        label: 'WBTV — 2026 football final',
        url: 'https://www.wbtv.com/2026/11/21/providence-day-tops-rabun-gap-34-18-capture-ncisaa-division-i-state-title/',
      },
      { label: 'NCISAA — 2026 girls tennis bracket', url: 'https://archives.ncisaa.org/index.php?sport=11&currentyear=1' },
      { label: 'NCISAA — 2023–24 girls basketball bracket', url: 'https://archives.ncisaa.org/index.php?sport=23&years=2023-2024' },
      { label: 'NCISAA playoff results archive', url: 'https://archives.ncisaa.org/' },
      { label: 'Mitchell Timing — 2023 cross country results', url: 'http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Cross_Country_Championships_2023/' },
      { label: 'Yahoo Sports — 2024 track finals, boys and girls', url: 'https://sports.yahoo.com/super-saturday-seven-charlotte-area-011100010.html' },
      { label: 'NCISAA — 2025 track results', url: 'https://admin.ncisaa.org/uploads/Docs/NCISAA%20D1%20Final%20Results.pdf' },
      { label: 'NCISAA — 2025 swimming team scores', url: 'https://admin.ncisaa.org/uploads/SWIMMING/2025/division%201%20scores.pdf' },
      { label: 'HighSchoolOT — 2024 girls golf team scores', url: 'https://www.highschoolot.com/story/sophomore-jenna-kim-3-peats-ncisaa-di-girls-golf-title-as-does-durham-academy/21683327/' },
      { label: 'NCISAA — 2025 girls golf team results', url: 'https://admin.ncisaa.org/uploads/25-26%20Championship%20Logos/NCISAA%20Division%20I%20Girls%20Golf%20Team%20Results.pdf' },
      { label: 'Mitchell Timing — 2026 NCISAA Division 1 track championships', url: 'http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Division_1_Track_and_Field_Championships/' },
      {
        label: '2025 football final',
        url: 'https://www.highschoolot.com/story/back-on-top-providence-day-reclaims-division-i-state-title-with-win-over-rival-charlotte-christian/22257301/',
      },
      {
        label: '2026 girls soccer final',
        url: 'https://www.highschoolot.com/story/providence-day-shuts-out-carmel-christian-for-third-straight-ncisaa-4a-girls-soccer-championship/22359052/',
      },
      {
        label: '2026 girls swimming meet',
        url: 'https://www.highschoolot.com/story/ncisaa-d1-girls-swimming-and-diving-2026-championship/22319386/',
      },
      { label: 'MaxPreps — Providence Day girls lacrosse history', url: 'https://www.maxpreps.com/nc/charlotte/providence-day-chargers/lacrosse/girls/history/' },
      { label: 'MaxPreps — Providence Day boys basketball history', url: 'https://www.maxpreps.com/nc/charlotte/providence-day-chargers/basketball/history/' },
    ],
  },

  /* --------------------------------------------------------- 1d pipeline -- */
  pipeline: {
    headline:
      '39 Division I commits across the classes of 2024–26, 16 of them Power 4 — and a map of which sports feed which level.',
    subhead:
      'The 2024–26 rows come from the school’s official "Alumni at the Next Level" list. This site added the division and conference labels from each college’s NCAA status.',
    funnel: [
      {
        label: 'Committed to college athletics',
        hint: '(all divisions)',
        derive: 'all',
        width: 1,
        shade: 'pale',
      },
      { label: 'NCAA Division I', hint: '(any conference)', derive: 'd1', width: 0.45, shade: 'mid' },
      {
        label: 'Power 4',
        hint: '(SEC · Big Ten · ACC · Big 12, plus Notre Dame)',
        derive: 'p4',
        width: 0.19,
        shade: 'full',
      },
    ],
    funnelNote:
      'The full D1 count may well be higher than this one. For a single senior class, the school’s own graphic shows 31 future NCAA student-athletes across 15 sports and 24 colleges. The 2026–27 profile puts the Class of 2026 at 31 college athletes, 13 of them at Division I. An offer is also not a commitment. One top recruit can hold 7–8 Power 4 offers but makes one commitment. Of the 16 P4 commits, the ACC has 9, the Big Ten 4 and the SEC 3. The Big 12 has none in this window.',
    sportBars: [
      { sport: 'Football', match: ['Football'] },
      { sport: 'Swimming', match: ['Swimming'] },
      { sport: 'Girls Soccer', match: ['Girls Soccer'] },
      { sport: 'Track / XC', match: ['Track & Field', 'Girls Cross Country'] },
      { sport: 'Basketball', match: ['Girls Basketball', 'Boys Basketball'] },
      { sport: 'Boys Lacrosse', match: ['Boys Lacrosse'] },
      { sport: 'Field Hockey', match: ['Field Hockey'] },
      { sport: 'Other', match: 'other' },
    ],
    realityCheck:
      'Baseball, lacrosse, golf, tennis, softball and boys and girls basketball send most of their commits to NCAA Division III: 19 of 31 in 2024–26. These colleges recur heavily: Denison · Hampden-Sydney · Tufts · Emory · Kenyon · Hamilton · Washington & Lee. That pattern fits PD’s identity as an academically selective school. For many families, a D3 offer from a top academic college is the win.',
    rankedRecruits:
      'Seven PD players made NC Football News’ 53-man consensus list for the class of 2027, which blends 247Sports, Rivals and ESPN. Safety Robert Geathers III leads them. Recent top-rated recruits: David Sanders ’25 (five-star, the No. 1 offensive tackle and ESPN’s No. 4 recruit nationally, to Tennessee) and Jadyn Davis ’24 (NC Mr. Football, to Michigan).',
    roster: [
      { cls: "'26", name: 'Gordon Sellars', sport: 'Football', college: 'Clemson', conf: 'ACC', level: 'P4',
        rank247: { national: 177, state: 10, url: 'https://247sports.com/player/gordon-sellars-iii-46142814/' } },
      { cls: "'26", name: 'Zaid Lott', sport: 'Football', college: 'Syracuse', conf: 'ACC', level: 'P4',
        rank247: { state: 49, url: 'https://247sports.com/player/zaid-lott-46142511/' } },
      { cls: "'26", name: 'Leo Delaney', sport: 'Football', college: 'Clemson', conf: 'ACC', level: 'P4',
        rank247: { national: 332, state: 16, url: 'https://247sports.com/player/leo-delaney-46140628/' } },
      { cls: "'26", name: 'Jacob Baggett', sport: 'Football', college: 'Michigan', conf: 'Big Ten', level: 'P4',
        rank247: { state: 89, url: 'https://247sports.com/player/jacob-baggett-46165091/' } },
      { cls: "'26", name: 'Abby Goldean', sport: 'Girls Soccer', college: 'Southern Methodist', conf: 'ACC', level: 'P4' },
      { cls: "'26", name: 'Zetta Grace Bartee', sport: 'Swimming', college: 'Auburn', conf: 'SEC', level: 'P4' },
      { cls: "'26", name: 'Quintin McCray', sport: 'Football', college: 'Richmond', conf: 'CAA', level: 'D1' },
      { cls: "'26", name: 'Brendan Ravin', sport: 'Football', college: 'Davidson', conf: 'Pioneer', level: 'D1' },
      { cls: "'26", name: 'Jaida McClure', sport: 'Girls Basketball', college: 'Appalachian State', conf: 'Sun Belt', level: 'D1' },
      { cls: "'26", name: 'Tina Garofoli', sport: 'Field Hockey', college: 'Miami (Ohio)', conf: 'MAC', level: 'D1' },
      { cls: "'26", name: 'Devin McElroy', sport: 'Girls Soccer', college: 'Miami (Ohio)', conf: 'MAC', level: 'D1' },
      { cls: "'26", name: 'Chloe Scofield', sport: 'Golf', college: 'Presbyterian', conf: 'Big South', level: 'D1' },
      { cls: "'26", name: 'Carter Martin', sport: 'Boys Lacrosse', college: 'Jacksonville', conf: 'ASUN', level: 'D1' },
      { cls: "'26", name: 'Matthew Hankins', sport: 'Football', college: 'Wingate', conf: 'SAC', level: 'D2' },
      { cls: "'26", name: 'DC Carr', sport: 'Football', college: 'Wingate', conf: 'SAC', level: 'D2' },
      { cls: "'26", name: 'Osvaldo "Deuce" Haynes', sport: 'Boys Basketball', college: 'Morehouse', conf: 'SIAC', level: 'D2' },
      { cls: "'26", name: 'Austen Graziano', sport: 'Volleyball', college: 'Belmont Abbey', conf: 'Conf. Carolinas', level: 'D2' },
      { cls: "'26", name: 'Thomas Daly', sport: 'Baseball', college: 'Denison', conf: 'NCAC', level: 'D3' },
      { cls: "'26", name: 'Aidan Scruitsky', sport: 'Boys Basketball', college: 'Hampden-Sydney', conf: 'ODAC', level: 'D3' },
      { cls: "'26", name: 'Katelyn Ramsden', sport: 'Girls Basketball', college: 'Chicago', conf: 'UAA', level: 'D3' },
      { cls: "'26", name: "Julia O'Malley", sport: 'Girls Basketball', college: 'Johns Hopkins', conf: 'Centennial', level: 'D3' },
      { cls: "'26", name: 'Mark Franco', sport: 'Football', college: 'Denison', conf: 'NCAC', level: 'D3' },
      { cls: "'26", name: 'Will Wagner', sport: 'Football', college: 'Denison', conf: 'NCAC', level: 'D3' },
      { cls: "'26", name: 'Aidan Gallos', sport: 'Football', college: 'Tufts', conf: 'NESCAC', level: 'D3' },
      { cls: "'26", name: 'William McDermott', sport: 'Boys Lacrosse', college: 'Stevenson', conf: 'MAC Commonwealth', level: 'D3' },
      { cls: "'26", name: 'Bridget Brewster', sport: 'Girls Lacrosse', college: 'Hamilton', conf: 'NESCAC', level: 'D3' },
      { cls: "'26", name: 'Ethan He', sport: 'Boys Soccer', college: 'MIT', conf: 'NEWMAC', level: 'D3' },
      { cls: "'26", name: 'Mikaela Arey', sport: 'Girls Soccer', college: 'Emory', conf: 'UAA', level: 'D3' },
      { cls: "'26", name: 'Rachel Lyons', sport: 'Softball', college: 'Kenyon', conf: 'NCAC', level: 'D3' },
      { cls: "'26", name: 'Evelyn Hee', sport: 'Track & Field', college: 'Emory', conf: 'UAA', level: 'D3' },
      { cls: "'26", name: 'Raj Das', sport: 'Track & Field', college: 'Emory', conf: 'UAA', level: 'D3' },
      { cls: "'25", name: 'David Sanders Jr.', sport: 'Football', college: 'Tennessee', conf: 'SEC', level: 'P4',
        rank247: { national: 6, state: 1, url: 'https://247sports.com/player/david-sanders-jr-46118364/' } },
      { cls: "'25", name: 'Cairo Skanes', sport: 'Football', college: 'Wisconsin', conf: 'Big Ten', level: 'P4',
        rank247: { state: 54, url: 'https://247sports.com/player/cairo-skanes-46130820/' } },
      { cls: "'25", name: 'Braxton Winston', sport: 'Football', college: 'Wake Forest', conf: 'ACC', level: 'P4',
        rank247: { state: 35, url: 'https://247sports.com/player/braxton-winston-iii-46129251/' } },
      { cls: "'25", name: 'Granger Bartee', sport: 'Swimming', college: 'North Carolina', conf: 'ACC', level: 'P4' },
      { cls: "'25", name: 'Clarke Neace', sport: 'Swimming', college: 'Georgia', conf: 'SEC', level: 'P4' },
      { cls: "'25", name: 'Ian Cline', sport: 'Football', college: 'Army – West Point', conf: 'AAC', level: 'D1' },
      { cls: "'25", name: 'Trajan Thompson', sport: 'Boys Basketball', college: 'Denver', conf: 'Summit', level: 'D1' },
      { cls: "'25", name: 'Julian Johnson', sport: 'Boys Basketball', college: 'Howard', conf: 'MEAC', level: 'D1',
        rank247: { national: 459, state: 28, url: 'https://247sports.com/player/julian-johnson-46151587/' } },
      { cls: "'25", name: 'Ellie Fyans', sport: 'Girls Basketball', college: 'Western Carolina', conf: 'Southern', level: 'D1' },
      { cls: "'25", name: 'Blane McElroy', sport: 'Girls Soccer', college: 'Princeton', conf: 'Ivy', level: 'D1' },
      { cls: "'25", name: 'Aiden Ray', sport: 'Track & Field', college: 'Northeastern', conf: 'CAA', level: 'D1' },
      { cls: "'25", name: 'Mikayla Moore', sport: 'Volleyball', college: 'Tennessee State', conf: 'OVC', level: 'D1' },
      { cls: "'25", name: 'Jaylen Himes', sport: 'Football', college: 'Wingate', conf: 'SAC', level: 'D2' },
      { cls: "'25", name: 'Jonah Lawrence', sport: 'Boys Basketball', college: 'USC – Aiken', conf: 'Peach Belt', level: 'D2' },
      { cls: "'25", name: 'Austin Nelson', sport: 'Baseball', college: 'Rhodes', conf: 'SAA', level: 'D3' },
      { cls: "'25", name: 'Davis Dudley', sport: 'Football', college: 'Hampden-Sydney', conf: 'ODAC', level: 'D3' },
      { cls: "'25", name: 'Jack Langston', sport: 'Football', college: 'Kenyon', conf: 'NCAC', level: 'D3' },
      { cls: "'25", name: 'Jason Zawtocki', sport: 'Golf', college: 'Tufts', conf: 'NESCAC', level: 'D3' },
      { cls: "'25", name: 'Scott Thompson', sport: 'Boys Lacrosse', college: 'Hampden-Sydney', conf: 'ODAC', level: 'D3' },
      { cls: "'25", name: "Harry O'Neil", sport: 'Boys Lacrosse', college: 'Ithaca', conf: 'Liberty', level: 'D3' },
      { cls: "'25", name: 'Marlo Stuart', sport: 'Girls Lacrosse', college: 'Tufts', conf: 'NESCAC', level: 'D3' },
      { cls: "'25", name: 'Lucy Dyer', sport: 'Girls Lacrosse', college: 'Colby', conf: 'NESCAC', level: 'D3' },
      { cls: "'25", name: 'Owen Yu', sport: 'Boys Soccer', college: 'New York University', conf: 'UAA', level: 'D3' },
      { cls: "'25", name: 'Ethan Andrews', sport: 'Boys Soccer', college: 'Vassar', conf: 'Liberty', level: 'D3' },
      { cls: "'25", name: 'Will Chase', sport: 'Boys Soccer', college: 'Dean College', conf: '—', level: 'D3' },
      { cls: "'25", name: 'Emma Grace Sachar', sport: 'Swimming', college: 'Hamilton', conf: 'NESCAC', level: 'D3' },
      { cls: "'25", name: 'Tejus Ranadive', sport: 'Boys Tennis', college: 'Hobart & William Smith', conf: 'Liberty', level: 'D3' },
      { cls: "'25", name: 'Renat Kramin', sport: 'Boys Tennis', college: 'Stevens Inst. of Tech.', conf: 'MAC Freedom', level: 'D3' },
      { cls: "'25", name: 'Austin Skeete', sport: 'Track & Field', college: 'Rochester', conf: 'Liberty', level: 'D3' },
      { cls: "'24", name: 'Brody Barnhardt', sport: 'Football', college: 'NC State', conf: 'ACC', level: 'P4',
        rank247: { national: 854, state: 28, url: 'https://247sports.com/player/brody-barnhardt-46111879/' } },
      { cls: "'24", name: 'Jordan Shipp', sport: 'Football', college: 'North Carolina', conf: 'ACC', level: 'P4',
        rank247: { national: 118, state: 5, url: 'https://247sports.com/player/jordan-shipp-46117435/' } },
      { cls: "'24", name: 'Channing Goodwin', sport: 'Football', college: 'Michigan', conf: 'Big Ten', level: 'P4',
        rank247: { national: 581, state: 18, url: 'https://247sports.com/player/channing-goodwin-46111872/' } },
      { cls: "'24", name: 'Jadyn Davis', sport: 'Football', college: 'Michigan', conf: 'Big Ten', level: 'P4',
        rank247: { national: 112, state: 4, url: 'https://247sports.com/player/jadyn-davis-46085247/' } },
      { cls: "'24", name: 'Nia Poole', sport: 'Track & Field', college: 'NC State', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Zach Makemson', sport: 'Track & Field', college: 'Appalachian State', conf: 'Sun Belt', level: 'D1' },
      { cls: "'24", name: 'Chase Jackson', sport: 'Baseball', college: 'Gardner-Webb', conf: 'Big South', level: 'D1' },
      { cls: "'24", name: 'Morgan Boonshaft', sport: 'Girls Cross Country', college: 'Brown', conf: 'Ivy', level: 'D1' },
      { cls: "'24", name: 'Elle Louise Kocmond', sport: 'Field Hockey', college: 'UC Davis', conf: 'Big West', level: 'D1' },
      { cls: "'24", name: 'Kyle Van Dam', sport: 'Boys Lacrosse', college: 'Colgate', conf: 'Patriot', level: 'D1' },
      { cls: "'24", name: 'Alex Jessey', sport: 'Boys Lacrosse', college: 'Dartmouth', conf: 'Ivy', level: 'D1' },
      { cls: "'24", name: 'KK Hart', sport: 'Girls Soccer', college: 'Tulsa', conf: 'American', level: 'D1' },
      { cls: "'24", name: 'Davis Dunham', sport: 'Swimming', college: 'Georgetown', conf: 'Big East', level: 'D1' },
      { cls: "'24", name: 'Shaurya Bharadwaj', sport: 'Boys Tennis', college: 'Pennsylvania', conf: 'Ivy', level: 'D1' },
      { cls: "'24", name: 'Kashe Smith', sport: 'Track & Field', college: 'Wingate', conf: 'SAC', level: 'D2' },
      { cls: "'24", name: 'Jordan Appling', sport: 'Boys Basketball', college: 'Johnson & Wales', conf: 'GNAC', level: 'D3' },
      { cls: "'24", name: 'Sophie Levine', sport: 'Girls Basketball', college: 'Franklin & Marshall', conf: 'Centennial', level: 'D3' },
      { cls: "'24", name: 'Sophie Powell', sport: 'Girls Cross Country', college: 'Emory', conf: 'UAA', level: 'D3' },
      { cls: "'24", name: 'Reese Ziegler', sport: 'Field Hockey', college: 'Connecticut College', conf: 'NESCAC', level: 'D3' },
      { cls: "'24", name: 'Gracie Kaspar', sport: 'Field Hockey', college: 'Washington & Lee', conf: 'ODAC', level: 'D3' },
      { cls: "'24", name: 'Kenna White', sport: 'Field Hockey', college: 'Hamilton', conf: 'NESCAC', level: 'D3' },
      { cls: "'24", name: 'Lukas "Thor" Santwier', sport: 'Football', college: 'Hampden-Sydney', conf: 'ODAC', level: 'D3' },
      { cls: "'24", name: 'George Hinton', sport: 'Golf', college: 'Bates', conf: 'NESCAC', level: 'D3' },
      { cls: "'24", name: 'Liam Hedinger', sport: 'Boys Soccer', college: 'Gettysburg', conf: 'Centennial', level: 'D3' },
      { cls: "'24", name: 'Joe Henry Teates', sport: 'Track & Field', college: 'Denison', conf: 'NCAC', level: 'D3' },
      { cls: "'24", name: 'Elizabeth Ackermann', sport: 'Girls Tennis', college: 'Kenyon', conf: 'NCAC', level: 'D3' },
      // Class of 2027 — public commitments, verbal or signed; not in the funnel or the window Compare rows
      { cls: "'27", name: 'Robert Geathers III', sport: 'Football', college: 'Florida', conf: 'SEC', level: 'P4' },
      { cls: "'27", name: 'Griff Galloway', sport: 'Football', college: 'Kentucky', conf: 'SEC', level: 'P4' },
      { cls: "'27", name: 'Brennan Drummond', sport: 'Football', college: 'North Carolina', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'Caleb Cooper', sport: 'Football', college: 'Penn State', conf: 'Big Ten', level: 'P4' },
      { cls: "'27", name: 'Moses Poku-Kankam', sport: 'Football', college: 'Rutgers', conf: 'Big Ten', level: 'P4' },
      { cls: "'27", name: 'Steele Fletcher', sport: 'Football', college: 'Wake Forest', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'Maddy Boland', sport: 'Swimming', college: 'North Carolina', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'Ethan Dempsey', sport: 'Football', college: 'Charlotte', conf: 'American', level: 'D1' },
      { cls: "'27", name: 'Cooper Hodson', sport: 'Football', college: 'Delaware', conf: 'CUSA', level: 'D1' },
      { cls: "'27", name: 'Justin Abanquah', sport: 'Football', college: 'Elon', conf: 'CAA', level: 'D1' },
      { cls: "'27", name: 'Maddie McDermott', sport: 'Softball', college: 'Notre Dame', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'Max Cassell', sport: 'Football', college: 'Western Carolina', conf: 'Southern', level: 'D1' },
      { cls: "'27", name: 'Zeke Battier', sport: 'Boys Basketball', college: 'Harvard', conf: 'Ivy', level: 'D1' },
      { cls: "'27", name: 'Gabe Hardy', sport: 'Swimming', college: 'Howard', conf: 'NEC', level: 'D1' },
      { cls: "'27", name: 'Dean Hamid', sport: 'Swimming', college: 'Davidson', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'27", name: 'Georgia Howard', sport: 'Swimming', college: 'Dartmouth', conf: 'Ivy', level: 'D1' },
      { cls: "'27", name: 'Owen Shirey', sport: 'Baseball', college: 'George Washington', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'27", name: 'Matthew Emery', sport: 'Baseball', college: 'Tusculum', conf: 'SAC', level: 'D2' },
      { cls: "'27", name: 'Charlie Thompson', sport: 'Girls Lacrosse', college: 'Christopher Newport', conf: 'C2C', level: 'D3' },
      { cls: "'27", name: 'Taylor Schiffern', sport: 'Swimming', college: 'Sewanee', conf: 'SAA', level: 'D3' },
    ],
    rosterNote:
      'This site added the level labels (P4 / D1 / D2 / D3) and conferences from each college’s NCAA status. These labels are not on the school’s list. P4 = SEC · Big Ten · ACC · Big 12, plus Notre Dame. The Class of 2027 rows are current seniors with a public commitment, verbal or signed. These rows are not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the class graduates. They are counted in Current seniors committed.',
    sources: [
      { label: 'pdschargers.com — Alumni at the Next Level', url: NEXT_LEVEL },
      { label: 'providenceday.org — 2026–27 profile (Class of 2026: 31 college athletes, 13 at Division I)', url: PROFILE_2627 },
      {
        label: 'NC Football News — 2027 consensus rankings',
        url: 'https://ncfootballnews.com/north-carolina-2027-football-recruiting-consensus-rankings-may-2026-update/',
      },
      { label: '247Sports — David Sanders', url: 'https://247sports.com/player/david-sanders-46118364/' },
      {
        label: '247Sports Composite — 2025 North Carolina football rankings',
        url: 'https://247sports.com/season/2025-football/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC',
      },
      { label: 'NC Football News — 2027 North Carolina commitment tracker', url: 'https://ncfootballnews.com/2027-north-carolina-high-school-football-college-commits/' },
      { label: '247Sports — 2027 North Carolina football rankings', url: 'https://247sports.com/season/2027-football/recruitrankings/?InstitutionGroup=HighSchool&State=NC' },
      { label: 'Prism News — Elon adds Charlotte-area standouts to 2027 class (Abanquah)', url: 'https://www.prismnews.com/sports/fcs-football/elon-adds-charlotte-area-standouts-to-2027-recruiting-class' },
      { label: 'SwimSwam — UNC adds Maddy Boland for 2027', url: 'https://swimswam.com/unc-adds-summer-juniors-qualifier-and-nag-record-holder-maddy-boland-for-2027/' },
      { label: 'Charlotte Observer via Yahoo — 2026–27 Charlotte-area swimming preview', url: 'https://sports.yahoo.com/articles/best-high-school-swimmers-charlotte-100000360.html' },
      { label: 'Kenyon — women’s tennis roster 2024–25 (Elizabeth Ackermann)', url: 'https://athletics.kenyon.edu/sports/womens-tennis/roster/2024-25' },
      { label: 'Georgia — Clarke Neace, swimming & diving roster', url: 'https://georgiadogs.com/sports/swimming-and-diving/roster/clarke-neace/9992' },
      { label: 'Pennsylvania — men’s tennis roster (Shaurya Bharadwaj, Class of 2024)', url: 'https://pennathletics.com/sports/mens-tennis/roster' },
      { label: 'Appalachian State — Zach Makemson, men’s track & field roster', url: 'https://appstatesports.com/sports/mens-track-and-field/roster/zach-makemson/10553' },
      { label: 'pdschargers.com — ten football signees, December 2026', url: 'https://www.pdschargers.com/championship-pedigree-providence-day-celebrates-football-signees-in-the-mac/' },
      { label: 'pdschargers.com — four swimmers sign, November 2026', url: 'https://www.pdschargers.com/four-chargers-make-history-in-all-swimming-college-signing-ceremony/' },
      { label: 'Notre Dame — softball adds six on signing day (McDermott)', url: 'https://fightingirish.com/news/2026/11/11/softball-adds-six-on-national-signing-day' },
      { label: 'Providence Day boys basketball on Instagram — Zeke Battier to Harvard', url: 'https://www.instagram.com/p/DglLk9KhxsT/' },
      { label: 'ESPN — Harvard basketball recruiting (Battier)', url: 'https://www.espn.com/college-sports/basketball/recruiting/school/_/id/108/harvard-harvard' },
      { label: 'SwimSwam — Georgia Howard verbals to Dartmouth for fall 2027', url: 'https://swimswam.com/north-carolina-hs-state-champion-georgia-howard-verbals-to-dartmouth-college-for-fall-2027/' },
      { label: 'SwimSwam — Gabe Hardy commits to Howard for fall 2027', url: 'https://swimswam.com/amir-tasker-and-gabe-hardy-send-commitments-to-howard-university-for-fall-2027/' },
      { label: 'Perfect Game — college commitments by state, 2027 (Shirey)', url: 'https://www.perfectgame.org/College/CollegeCommitments.aspx' },
      { label: 'Prep Baseball Report — George Washington commitments (Shirey)', url: 'https://www.prepbaseballreport.com/schools/george-washington' },
      { label: 'Providence Day baseball on Instagram — Matthew Emery to Tusculum', url: 'https://www.instagram.com/p/DhoJV6wtgUg/' },
      { label: 'Charlotte Style — Class of 2027 commitments (Thompson)', url: 'https://www.stylelacrosse.com/commitments' },
      { label: 'LaxNumbers — Providence Day girls lacrosse recruits, 2027 (Thompson)', url: 'https://www.laxnumbers.com/team_info.php?y=2027&t=22584&s=2' },
      { label: 'Delaware — Conference USA football schedule, 2026 (Hodson)', url: 'https://bluehens.com/news/2026/3/13/conference-usa-announces-2026-football-schedule' },
    ],
  },

  /* ----------------------------------------------------------- 1e honors -- */
  honors: {
    headline:
      'Four pros — an NFL top-10 pick, two NBA players and a Team USA Olympian — atop an NC-record run of Gatorade Players of the Year.',
    subhead:
      'PD does not keep one single list of its pro alumni.',
    pros: [
      {
        kicker: "NFL · Class of '19",
        name: 'Ikem Ekwonu',
        detail:
          '#6 overall pick in the 2022 NFL Draft. Unanimous All-American and ACC Jacobs Blocking Trophy winner at NC State; the Panthers exercised his fifth-year option in 2025.',
        path: 'PD → NC State → Carolina Panthers',
      },
      {
        kicker: "NBA · Class of '16",
        name: 'Grant Williams',
        detail:
          '2019 first-round pick; reached the 2022 NBA Finals with Boston and was elected First Vice President of the NBA Players Association.',
        path: 'PD → Tennessee → Celtics / Mavericks / Hornets',
      },
      {
        kicker: "NBA + intl · Class of '18",
        name: 'Devon Dotson',
        detail:
          "PD's all-time leading scorer with 2,607 points; led the Big 12 in scoring at Kansas and was a 2018 McDonald's All-American.",
        path: 'PD → Kansas → Bulls / Wizards → Europe',
      },
      {
        kicker: "Olympics · Class of '16",
        name: 'Anna Cockrell',
        detail:
          '400m hurdler for Team USA, competing at the Paris Games after an All-American career at USC.',
        path: 'PD → USC → Team USA',
      },
    ],
    honors: [
      {
        label: 'Gatorade Players of the Year',
        text: 'Girls basketball holds an NC-record seven, four of them in five years (2012–2016). Recent winners: Jadyn Davis (football, 2022), David Sanders (football, 2023) and Blane McElroy (girls soccer).',
        tag: 'Statewide, 1 per sport',
      },
      {
        label: "McDonald's All-Americans",
        text: "Three — Jatarie White '14 and Janelle Bailey '17 (girls basketball), Devon Dotson '18 (boys). Only about 24 boys and 24 girls are selected nationally each year.",
        tag: 'National top-tier',
      },
      {
        label: 'NC Mr. Football + All-Americans',
        text: 'Jadyn Davis — 2022 NC Mr. Football and MaxPreps NC Player of the Year. David Sanders — MaxPreps All-American and a Mr. Football finalist who did not allow a sack as a senior.',
        tag: 'Statewide + national',
      },
      {
        label: 'Conference & all-state',
        text: 'CISAA Players of the Year 2026: Abby Goldean and Trevor Yancey. NCISAA All-State selections across fall, winter and spring 2025–26.',
        tag: 'League level',
        tagStyle: 'outline',
      },
      {
        label: 'PD ESPYs (in-house)',
        text: 'Annual internal awards for Athletes, Coaches, Academic Athletes and Impact Athletes of the Year. 2026: Jane Updyke & Aidan Gallos (Athletes), Kristina Bond & Chad Grier (Coaches) — both athletes having delivered in their title games.',
        tag: 'School culture signal',
        tagStyle: 'outline',
      },
    ],
    sources: [
      { label: 'pdschargers.com — Honors & Hall of Fame', url: NEXT_LEVEL },
      { label: 'Wikipedia — Ikem Ekwonu', url: 'https://en.wikipedia.org/wiki/Ikem_Ekwonu' },
      {
        label: 'Panthers.com — fifth-year option',
        url: 'https://www.panthers.com/news/panthers-to-pick-up-fifth-year-option-on-ikem-ekwonu',
      },
      { label: 'Wikipedia — Devon Dotson', url: 'https://en.wikipedia.org/wiki/Devon_Dotson' },
    ],
  },

  /* --------------------------------------------------------- 1f coaching -- */
  coaching: {
    headline:
      'A marquee external hire (Grier), a homegrown Hall-of-Famer (Hovis), and an NBA champion volunteering on the bench (Battier).',
    subhead: 'Athletic Director: Nancy Beatty. A deliberate mix of prestige and stability.',
    featured: [
      {
        kicker: 'The pedigree hire · Football, since 2020',
        name: 'Chad Grier',
        // "through 2025" is OUR inference (plan consistency5, PD-U13, settled S12): no source
        // gives an as-of season, and Grier's stops in the research add to 15 at the 2025 season
        // (Davidson Day 6, Oceanside 3, Providence Day 2020–25 is 6). Do not add the 2026
        // season to either figure without a published number.
        stats: [
          { value: '147–26', label: 'career record, 15 seasons, through 2025' },
          { value: '8', label: 'state titles through 2025 — 3rd-most in NC history' },
          { value: '#1', label: 'win % in NC, coaches with 100+ games' },
        ],
        detail:
          'QB-developer reputation: coached his son Will Grier (NFL), Sam Hartman (most TD passes in ACC history) and Jadyn Davis (Mr. Football). Every starting QB across 12+ years has gone on to play college football. Built Davidson Day from scratch (64–9, four titles in six years), then turned around Oceanside Collegiate in South Carolina. He has said he stayed to raise his youngest son near family.',
      },
      {
        kicker: 'The continuity anchor · XC / Track, since 2002',
        name: 'Ben Hovis',
        stats: [
          { value: '24 yrs', label: "leading the program — PD alum, Class of '96" },
          { value: 'HOF', label: 'NC Track & Field / XC Hall of Fame' },
          { value: '20', label: 'consecutive boys’ CISAA XC titles for the program, 2000–20 (he took over in 2002)' },
        ],
        detail:
          'A former PD runner who took over from the founding coach and built a perennial power. He was the 2023 Charlotte Observer Boys Track Coach of the Year, after winning a fourth straight state title (nine of the prior ten).',
      },
    ],
    tenure: [
      { name: 'Ben Hovis', role: 'Cross Country / Track', width: 1, since: 'since 2002' },
      { name: 'C.D. Cater', role: 'Football QBs · Game Day Coordinator', width: 0.62, since: 'since 2011' },
      { name: 'Chad Grier', role: 'Football · Asst. AD Facilities', width: 0.25, since: 'since 2020' },
      { name: 'Evan Gates', role: 'Strength & Conditioning (lead)', width: 0.17, since: 'since 2022' },
      { name: 'Jonathan McIntyre', role: 'Boys Basketball — 19 yrs as assistant', width: 0.08, since: 'head coach 2026' },
      { name: 'Josh Springer', role: 'Girls Basketball', width: 0.5, since: 'long-tenured', toVerify: true },
      { name: 'Kristina Bond', role: "Swimming — '26 girls state title", width: 0.17, since: 'tenure', toVerify: true },
      { name: 'Dan Dudley', role: 'Girls Soccer — 3 straight state titles', width: 0.17, since: 'tenure', toVerify: true },
    ],
    worthKnowing:
      'boys basketball’s staff includes Shane Battier as an assistant coach. Battier is a Duke national champion, a 13-year NBA veteran and a two-time NBA champion. His son Zeke plays for the Chargers. Also on staff is Brian Field, the former PD head coach who led the 2016 state title team to the national tournament in New York.',
    sources: [
      { label: 'pdschargers.com Athletics Directory', url: PDS },
      { label: 'G7 Football — Chad Grier bio', url: 'https://www.g7football.com/copy-of-mission-statement' },
      {
        label: 'WBTV — Grier hire',
        url: 'https://www.wbtv.com/2020/03/21/chad-grier-comes-home-become-head-football-coach-providence-day/',
      },
      {
        label: 'pdschargers.com — McIntyre appointment & staff',
        url: 'https://www.pdschargers.com/coach-jonathan-mcintyre-named-interim-head-coach-of-varsity-boys-basketball/',
      },
    ],
  },

  /* ------------------------------------------------------- 1g facilities -- */
  facilities: {
    headline:
      'Two weight rooms the program counts among the very best in the nation, a 2012 stadium, and an in-house medical staff of three certified trainers plus a team physician.',
    subhead: 'Facilities build the athlete; the care model keeps them on the field.',
    photos: [
      {
        src: '/facilities/providence-day-overcash-stadium.jpg',
        name: 'Overcash Stadium',
        meta: 'built 2012–13',
        caption:
          'Mosack Field (football / soccer / lacrosse) plus the Compton Track; the Field House holds the Sports Weight Room',
        credit: 'Photo: Providence Day School athletics',
      },
      {
        src: '/facilities/providence-day-mosack-athletic-center.jpg',
        name: 'Mosack Athletic Center',
        meta: '53,000 sq ft, 2001',
        caption: 'Main basketball venue; houses the Wellness Center, dance studio and golf simulator',
        credit: 'Photo: Providence Day School athletics',
      },
      {
        src: '/facilities/providence-day-wellness-center.jpg',
        name: 'MAC Wellness Center',
        meta: 'remodeled Spring 2026',
        caption: '10 custom power racks, 6 digital rowers, dumbbells to 100 lb',
        credit: 'Photo: Providence Day School athletics',
      },
    ],
    venues: [
      { name: 'Murdock Baseball Field', detail: 'natural grass, covered batting cage' },
      { name: 'Softball Facility', detail: 'natural grass, cage + bullpens' },
      { name: 'Tennis Complex', detail: 'eight championship hard courts' },
      { name: 'PD Upper Field', detail: 'MS, lacrosse, field hockey, soccer' },
      { name: 'PD Wrestling Room', detail: 'dedicated space' },
      { name: 'Sports Weight Room', detail: 'Overcash Field House — 2nd S&C space' },
    ],
    broadcast:
      'Hudl TV live streams · the PD Sports Network on YouTube · a Bahakel Sports partnership (PD–Charlotte Christian has been its Game of the Week) · GoFan ticketing · a dedicated Sports Information Director.',
    care: [
      {
        label: 'Athletic trainers',
        text: '3 licensed & nationally certified — Carlie Murray (head), Jacqui Frithsen, David Montes',
      },
      {
        label: 'Team physician',
        text: 'Dr. Shadley Schiffern — no hospital-system partnership; care is delivered in-house',
      },
      {
        label: 'Concussions',
        text: 'SCAT + King-Devick baselines for grades 7–12; Gfeller-Waller Act return-to-play protocol',
      },
      {
        label: 'S&C staff',
        text: '2 full-time CSCS coaches (Evan Gates, Tim Mansfield) — year-round, all sports',
      },
      {
        label: 'Recognition',
        text: '2020 National Safe Sports School 1st Team; 5-year Strength of America Award; a training room the school describes as comparable to most college facilities',
      },
    ],
    careNote:
      'PD runs sports medicine fully in-house, which is worth asking about on a tour. PD does not publish seating capacities for its venues.',
    sources: [
      {
        label: 'pdschargers.com — Athletic Facilities',
        url: 'https://www.pdschargers.com/athletic-facilities/',
      },
      // The athletics site removed this page in late 2026 and the Wayback Machine
      // holds no capture of it (checked 2026-12-03). The MAC Wellness Center facts
      // are on the Athletic Facilities page above; the "two weight rooms" quote and
      // the Field House room come only from the removed page.
      { label: 'pdschargers.com — Wellness Center & Sports Weight Room (page removed in late 2026)' },
      {
        label: 'Athletic Training & Magnus Health',
        url: 'https://www.pdschargers.com/more/athletic-training-magnus-health/',
      },
    ],
  },

  /* -------------------------------------------------------- 1h national -- */
  national: {
    headline:
      'MaxPreps ranked PD #1 in North Carolina across all classifications in the 2024 preseason — and for a full year its athletes could sign NIL deals while public-school rivals legally could not.',
    subhead: 'Grier says his goal is to be the epicenter of high school football and beyond.',
    stats: [
      { value: '#1 in NC', label: "MaxPreps '24 preseason, all classifications" },
      { value: '#65', label: 'MaxPreps national rank, 2025–26' },
      { value: '13–0', label: 'first undefeated season, 2025' },
      { value: '6 straight', label: 'NCISAA D-I state finals, 2021–26' },
    ],
    scheduleTitle: 'The deliberately national schedule — 2025',
    schedule: [
      { opponent: 'Roman Catholic (PA)', detail: 'Pennsylvania powerhouse; PIAA 5A finalist' },
      { opponent: 'Rabun Gap (GA)', detail: "National-power boarding school; beat PD twice in '24" },
      { opponent: 'Rolesville (NC 4A)', detail: '14–2 public-school state finalist the prior year' },
      {
        opponent: 'Butler · Charlotte Catholic',
        detail: 'Charlotte-area public powers, sought out rather than avoided',
      },
    ],
    scheduleNote:
      'Scheduling up (playing stronger opponents) shows a program is chasing national recognition. It also means a harder week-to-week schedule for your athlete. PD went 13–0 and won state in 2025. MaxPreps still ranked it #3 in NC, because the algorithm weights strength of schedule against large public programs.',
    nil: [
      {
        date: 'May 2023',
        text: 'NCHSAA approves public-school NIL; the legislature intervenes and blocks it.',
      },
      { date: 'June 2024', text: 'The State Board of Education bans public-school NIL outright.' },
      {
        date: '2024–25',
        text: "NCISAA's NIL policy takes effect. For roughly a full year, private-school athletes can sign NIL deals while public-school rivals cannot. On3 named PD's David Sanders as the direct beneficiary. He signed with WME Sports and released his own merchandise line.",
        highlight: true,
        tag: "PD'S WINDOW",
      },
      {
        date: 'July 1, 2025',
        text: 'Public-school NIL becomes legal and the field levels. NCISAA deals still require state-office approval and must stay separate from school branding.',
      },
    ],
    sources: [
      {
        label: 'MaxPreps — 2024 preseason North Carolina rankings (PD No. 1)',
        url: 'https://www.maxpreps.com/news/zV4CX-6SUUy9GSmSTHOLEw/north-carolina-high-school-football-rankings-providence-day-no-1-in-2024-preseason-maxpreps-top-25.htm',
      },
      {
        label: 'MaxPreps — PD football rankings',
        url: 'https://www.maxpreps.com/nc/charlotte/providence-day-chargers/football/rankings/',
      },
      {
        label: 'HighSchoolOT — NCISAA adopts NIL',
        url: 'https://www.highschoolot.com/story/private-schools-in-ncisaa-adopt-nil-policy-for-next-school-year/21265297/',
      },
      {
        label: 'HighSchoolOT — State Board bans public-school NIL',
        url: 'https://www.highschoolot.com/story/state-board-of-education-bans-athletes-at-public-nc-high-schools-from-profiting-off-nil/21478959/',
      },
      {
        label: 'SBLive — 2025 schedule analysis',
        url: 'https://www.si.com/high-school/north-carolina/a-closer-look-at-providence-day-s-2025-football-schedule-01jprqcq455s',
      },
    ],
  },
}
