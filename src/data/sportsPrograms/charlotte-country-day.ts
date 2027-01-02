// Charlotte Country Day School — Sports research area.
//
// Every figure is traceable to
// source-material/sports/charlotte-country-day/Charlotte Country Day - Sports - Redesign Research 2026.md.
// The Cup point sources (1b) and the corrections to 1c come from
// source-material/sports/charlotte-country-day/Charlotte Country Day - Sports - Wells Fargo Cup Standings 2020-2026.md.
//
// SEVEN of eight cards render. `national` (1h) is deliberately omitted. Country
// Day does hold one national marker — MaxPreps ranked its field hockey #22
// nationally in 2025–26 — but that figure conflicts with the sport's own
// authority (MAX Field Hockey's final national top 25 contains no NC team at
// all), no other program has a national ranking, the schedule is almost
// entirely in-state, and no named athlete NIL deal exists. One contested data
// point cannot carry a card; the field hockey ranking is noted on 1c instead.

import type { SportsProgram } from '../sportsProgram.ts'

const ATHLETICS = 'https://www.charlottecountryday.org/cd-experience/athletics'
const AWARDS = 'https://www.charlottecountryday.org/cd-experience/athletics/awards-and-honors'
const CHAMPS_26 =
  'https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/'
const CUP_BASE = 'https://www.ncisaa.org/recognition/wells-fargo-cup/'
const PROFILE_2627 =
  'https://resources.finalsite.net/images/v1790254021/charlottecds/qo26oegmsg1nwpis3l9b/CCDSCollegeProfile2026-FNA.pdf'

export const charlotteCountryDay: SportsProgram = {
  /* ---------------------------------------------------------- 1a offered -- */
  offered: {
    headline:
      '72 teams across 26 sports, with about 85% of students in grades 7–12 playing — and 155 state championships all-time.',
    subhead:
      'A 130-person athletics staff supports the program.',
    stats: [
      { value: '26', label: 'sports offered' },
      { value: '72', label: 'teams across V · JV · MS' },
      { value: '~85%', label: 'of grades 7–12 participate' },
      { value: '155', label: 'state titles all-time' },
    ],
    seasons: [
      {
        name: 'Fall',
        note: '8 varsity',
        sports: [
          { name: 'Football', levels: ['V', 'JV', 'MS'] },
          { name: 'Field Hockey', levels: ['V', 'JV', 'MS'] },
          { name: 'Soccer (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Volleyball (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Tennis (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Cross Country (B & G)', levels: ['V', 'MS'] },
          { name: 'Golf (Girls)', levels: ['V', 'MS'] },
          { name: 'Cheerleading', levels: ['V', 'MS'] },
        ],
      },
      {
        name: 'Winter',
        note: '6 varsity',
        sports: [
          { name: 'Basketball (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Basketball (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Swimming (B & G)', levels: ['V', 'MS'] },
          { name: 'Wrestling', levels: ['V', 'MS'] },
          { name: 'Indoor Track', levels: ['V'] },
          { name: 'Cheerleading (Winter)', levels: ['V', 'MS'] },
        ],
      },
      {
        name: 'Spring',
        note: '8 varsity',
        sports: [
          { name: 'Lacrosse (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Lacrosse (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Baseball', levels: ['V', 'JV', 'MS'] },
          { name: 'Soccer (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Tennis (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Track & Field (B & G)', levels: ['V', 'MS'] },
          { name: 'Softball', levels: ['V', 'MS'] },
          { name: 'Golf (Boys)', levels: ['V', 'MS'] },
        ],
      },
    ],
    footnote:
      'Middle School splits several sports into Green and White squads. The school’s figure of 72 teams in 26 sports counts boys’ and girls’ programs separately. Its team directory shows roughly 65, because the two count teams in different ways. Country Day’s teams are based on two campuses: Cannon (Upper/Lower School and main athletics) and Bissell (Middle School).',
    sources: [
      { label: 'charlottecountryday.org — Athletics', url: ATHLETICS },
      {
        label: 'Team directory',
        url: 'https://www.charlottecountryday.org/cd-experience/athletics/teams/athletics-team',
      },
    ],
  },

  /* -------------------------------------------------------------- 1b cup -- */
  cup: {
    pointSources: [
      { sport: 'tennis', gender: 'girls', season: 'fall', titleYears: [2022, 2023, 2024, 2025], runnerUpYears: [2021] },
      { sport: 'trackField', gender: 'girls', season: 'spring', titleYears: [2023, 2024, 2025], runnerUpYears: [2021, 2022] },
      { sport: 'fieldHockey', gender: 'girls', season: 'fall', titleYears: [2021, 2023, 2025], runnerUpYears: [2020, 2024] },
      { sport: 'swimming', gender: 'girls', season: 'winter', titleYears: [2024, 2025], runnerUpYears: [2021, 2023, 2026] },
      { sport: 'crossCountry', gender: 'girls', season: 'fall', titleYears: [2021, 2024], runnerUpYears: [2020, 2022, 2023] },
      { sport: 'tennis', gender: 'boys', season: 'spring', titleYears: [2021], runnerUpYears: [2022] },
      { sport: 'golf', gender: 'boys', season: 'spring', titleYears: [2022] },
      { sport: 'lacrosse', gender: 'girls', season: 'spring', titleYears: [], runnerUpYears: [2021, 2022, 2024, 2025] },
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
      { label: 'Charlotte Country Day state championships', url: AWARDS },
      { label: 'MileSplit — 2022 girls cross country results', url: 'https://nc.milesplit.com/meets/503458-ncisaa-state-xc-championships-2022/results/861203/raw' },
      { label: 'High School OT — 2026 girls swimming', url: 'https://www.highschoolot.com/story/ncisaa-d1-girls-swimming-and-diving-2026-championship/22319386/' },
      { label: 'Charlotte Latin — 2022 boys golf team scores', url: 'https://www.charlottelatin.org/about/school-news/news-details/~board/news/post/sayman-dannemann-earn-individual-honors-golf-team-second-at-championships' },
    ],
  },

  /* ----------------------------------------------------------- 1c record -- */
  record: {
    headline:
      'Girls tennis won four straight NCISAA titles, 2022–25. Field hockey took its 16th in 2025 and won again in fall 2026 — but the girls swimming dynasty ended in 2026.',
    subhead:
      'Country Day won four state titles in each of 2023–24 and 2024–25, then two in 2025–26 with two more runner-up finishes. In fall 2026 the girls tennis streak ended, and volleyball and boys soccer were runners-up.',
    seasonLabels: ["'23–24", "'24–25", "'25–26"],
    rows: [
      {
        program: 'Girls Tennis',
        cells: [
          { result: 'STATE', record: '20–0' },
          { result: 'STATE', record: '19–0' },
          { result: 'STATE' },
        ],
        note: 'Four-peat, 2022–25, beating Durham Academy in the 2025 final',
      },
      {
        program: 'Field Hockey',
        cells: [
          { result: 'STATE' },
          { result: 'RUNNER-UP', record: '15–4' },
          { result: 'STATE', record: '20–1' },
        ],
        note: '16th title in 2025, beating Charlotte Latin 1–0 to avenge its only loss; won again in fall 2026',
      },
      {
        program: 'Girls Swimming',
        cells: [
          { result: 'STATE' },
          { result: 'STATE' },
          { result: 'RUNNER-UP', record: '328 pts' },
        ],
        note: 'Two-year reign ended by Providence Day, 420–328',
      },
      {
        program: 'Girls Track & Field',
        cells: [
          { result: 'STATE' },
          { result: 'STATE' },
          { result: 'NONE', record: '3rd at state' },
        ],
        note: 'Durham Academy took the 2026 title',
      },
      {
        program: 'Girls Cross Country',
        cells: [
          { result: 'RUNNER-UP' },
          { result: 'STATE' },
          { result: 'NONE', record: '3rd at state' },
        ],
        note: 'CISAA conference champions in 2025',
      },
      {
        program: 'Boys Lacrosse',
        cells: [
          { result: 'NONE' },
          { result: 'NONE' },
          { result: 'RUNNER-UP', record: '19–3' },
        ],
        note: 'Lost 6–5 in overtime to Durham Academy; outright CISAA champions',
      },
      // Appended 2026-12-06 (plan consistency7, X1 · CCD-W1) from the NCISAA archive
      // (sport=19, 2023-2024 and 2024-2025): Country Day lost both Division I finals.
      // A bracket prints the record going into each round, so no record is typed.
      {
        program: 'Girls Lacrosse',
        cells: [{ result: 'RUNNER-UP' }, { result: 'RUNNER-UP' }, { result: 'NONE' }],
        note: 'Lost the 2024 final to Charlotte Latin and the 2025 final to Providence Day',
      },
    ],
    didNotWin:
      'In 2025–26: girls swimming and boys lacrosse, both lost as runner-up (Providence Day and Durham Academy) · girls cross country, girls track, boys tennis and boys lacrosse (Durham Academy) · volleyball (North Raleigh Christian) · girls lacrosse, girls soccer and football (Providence Day) · both golf titles and wrestling (Charlotte Latin) · baseball (Charlotte Christian) · girls basketball (Cannon) · boys basketball (Forsyth Country Day).',
    // Last three complete seasons, 2023–24 to 2025–26, for every sport (user, 2026-12-06,
    // plan consistency7); ties count half. The school's own published figure wins where
    // it has one; otherwise MaxPreps. Sources per bar below; records in source-material.
    bars: [
      // 16-5 + 15-4 + 20-1 (MaxPreps).
      { program: 'Field Hockey', record: '51–10', pct: 0.836, period: { from: '2023–24', to: '2025–26' } },
      // 15-8 + 19-7 + 19-3 (MaxPreps).
      { program: 'Boys Lacrosse', record: '53–18', pct: 0.746, period: { from: '2023–24', to: '2025–26' } },
      // 14-8 + 18-7 + 18-4 (MaxPreps).
      { program: 'Girls Lacrosse', record: '50–19', pct: 0.725, period: { from: '2023–24', to: '2025–26' } },
      // 13-8-1 + 17-4-1 + 12-7 (MaxPreps).
      { program: 'Boys Soccer', record: '42–19–2', pct: 0.683, period: { from: '2023–24', to: '2025–26' } },
      // 13-11 + 20-3 + 13-9 (MaxPreps).
      { program: 'Volleyball', record: '46–23', pct: 0.667, period: { from: '2023–24', to: '2025–26' } },
      // 4-7 + 4-7 + 6-4 (MaxPreps).
      { program: 'Football', record: '14–18', pct: 0.438, period: { from: '2023–24', to: '2025–26' } },
    ],
    seasonDetail: [
      {
        program: 'Field Hockey',
        text: '2025–26: 20–1 with an 88–6 goal differential and a perfect 12–0 at home. The sole loss was 0–1 to Charlotte Latin on October 7, avenged 1–0 in the state final on October 25. MaxPreps ranked the team #22 nationally and #2 in NC. Rankings differ by source: MAX Field Hockey’s final national top 25 has no North Carolina team. In fall 2026 the team won again, 4–2 over Cary Christian.',
      },
      {
        program: 'Girls Swimming',
        text: 'The two-year reign ended in 2026: Providence Day scored 420 to Country Day’s 328 at the D1 meet. Taylor Klein set an NCISAA record in the 100 fly at 53.16 and has committed to Stanford.',
      },
      {
        program: 'Boys Lacrosse',
        text: '2026: 19–3, outright CISAA champions and MaxPreps’ No. 1 team in NCISAA Division I, but lost the state final 6–5 in overtime to Durham Academy. Goalkeeper Owen Timperman finished with more than 960 career saves, a program record.',
      },
    ],
    sources: [
      { label: 'HighSchoolOT — 2025–26 NCISAA champions', url: CHAMPS_26 },
      { label: 'charlottecountryday.org — Awards & Honors', url: AWARDS },
      {
        label: 'HighSchoolOT — Durham Academy wins boys lacrosse in OT',
        url: 'https://www.highschoolot.com/story/durham-academy-shocks-charlotte-country-day-in-ot-to-win-ncisaa-d1-boys-lacrosse-title/22358718/',
      },
      { label: 'NCISAA — 2026 field hockey bracket', url: 'https://archives.ncisaa.org/index.php?sport=9&currentyear=1' },
      { label: 'NCISAA — 2026 girls tennis bracket', url: 'https://archives.ncisaa.org/index.php?sport=11&currentyear=1' },
      { label: 'NCISAA — 2026 volleyball bracket', url: 'https://archives.ncisaa.org/index.php?sport=12&currentyear=1' },
      { label: 'NCISAA — 2026 boys soccer bracket', url: 'https://archives.ncisaa.org/index.php?sport=8&currentyear=1' },
      {
        label: 'MaxPreps — field hockey 2025–26',
        url: 'https://www.maxpreps.com/nc/charlotte/charlotte-country-day-school-buccaneers/field-hockey/25-26/',
      },
      { label: 'MaxPreps — Country Day boys lacrosse history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-country-day-school-buccaneers/lacrosse/history/' },
      { label: 'MaxPreps — Country Day girls lacrosse history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-country-day-school-buccaneers/lacrosse/girls/history/' },
      { label: 'MaxPreps — Country Day boys soccer history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-country-day-school-buccaneers/soccer/history/' },
      { label: 'MaxPreps — Country Day football history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-country-day-school-buccaneers/football/history/' },
      { label: 'MaxPreps — Country Day volleyball history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-country-day-school-buccaneers/volleyball/history/' },
    ],
  },

  /* --------------------------------------------------------- 1d pipeline -- */
  pipeline: {
    headline:
      '48 college commitments across 2024–26, 28 of them Division I and 9 Power 4 — with track and cross country supplying the most Division I commits and swimming the most Power 4.',
    subhead:
      'The school reports roughly 15 seniors committing per year over the last five years — 13 in the Class of 2026 and 60 across the last four classes, per the 2026–27 profile.',
    funnel: [
      {
        label: 'Committed to college athletics',
        hint: '(all divisions)',
        derive: 'all',
        width: 1,
        shade: 'pale',
      },
      { label: 'NCAA Division I', hint: '(any conference)', derive: 'd1', width: 0.58, shade: 'mid' },
      {
        label: 'Power 4',
        hint: '(SEC · Big Ten · ACC · Big 12)',
        derive: 'p4',
        width: 0.19,
        shade: 'full',
      },
    ],
    funnelNote:
      'Swimming supplies five of the nine Power 4 commits, including all three from the class of 2026 (to Stanford, Florida and Purdue). Track and cross country supply the most Division I commits: nine. Five of the 2024–26 commitments went to Ivy League programs, consistent with Country Day’s academic profile. The school’s count of 48 includes one signee in college cheer, which sits outside the NCAA divisions shown here.',
    sportBars: [
      { sport: 'Track / XC', match: ['Track / XC'] },
      { sport: 'Swimming', match: ['Swimming'] },
      { sport: 'Tennis', match: ['Tennis'] },
      { sport: 'Soccer', match: ['Girls Soccer', 'Boys Soccer'] },
      { sport: 'Basketball', match: ['Boys Basketball', 'Girls Basketball'] },
      { sport: 'Equestrian', match: ['Equestrian'] },
      { sport: 'Field Hockey', match: ['Field Hockey'] },
      { sport: 'Other', match: 'other' },
    ],
    realityCheck:
      'Swimming is clearly the biggest source of Power 4 commits: five of nine P4 commits, and every 2026 P4 signee. Football and basketball, the sports that dominate national recruiting coverage, produced one D1 commit each across three classes. For most Country Day families, the pipeline runs through Olympic sports like swimming and track, and racquet sports like tennis. It leads into academically selective programs. For most families, the pipeline does not run through football and basketball.',
    rankedRecruits:
      'No Country Day athlete appears in a national top-100 composite for football or basketball in the classes on this card. That is consistent with a school whose best athletes compete in swimming, tennis and distance running, which those databases do not rank. But the school holds 7 of the 22 NCISAA Division I state swimming records. The school also produced 13 USA Swimming All-American nominations from eight swimmers in a single state meet.',
    roster: [
      { cls: "'26", name: 'Taylor Klein', sport: 'Swimming', college: 'Stanford', conf: 'ACC', level: 'P4' },
      { cls: "'26", name: 'Santiago Alzate-Celin', sport: 'Swimming', college: 'Florida', conf: 'SEC', level: 'P4' },
      { cls: "'26", name: 'Caroline Mallard', sport: 'Swimming', college: 'Purdue', conf: 'Big Ten', level: 'P4' },
      { cls: "'26", name: 'Joseph Youakim', sport: 'Boys Basketball', college: 'Bucknell', conf: 'Patriot', level: 'D1' },
      { cls: "'26", name: 'Kaylee Daniell', sport: 'Swimming', college: 'Tulane', conf: 'American', level: 'D1' },
      { cls: "'26", name: 'Logan Crane', sport: 'Baseball', college: 'Queens (Charlotte)', conf: 'ASUN', level: 'D1' },
      { cls: "'26", name: 'Crandall Wilkins', sport: 'Football & Lacrosse', college: 'Middlebury', conf: 'NESCAC', level: 'D3' },
      { cls: "'26", name: 'Olive Bigham', sport: 'Girls Basketball', college: 'Washington & Lee', conf: 'ODAC', level: 'D3' },
      { cls: "'26", name: 'Molly Brown', sport: 'Girls Soccer', college: 'Washington & Lee', conf: 'ODAC', level: 'D3' },
      { cls: "'26", name: 'Alex Stiefel', sport: 'Baseball', college: 'Bates', conf: 'NESCAC', level: 'D3' },
      { cls: "'26", name: "L.W. O'Neil", sport: 'Baseball', college: 'Sewanee', conf: 'SAA', level: 'D3' },
      { cls: "'26", name: 'Olivia Roark', sport: 'Volleyball', college: 'Randolph-Macon', conf: 'ODAC', level: 'D3' },
      { cls: "'26", name: 'Dante Graham', sport: 'Wrestling', college: 'SW Minnesota State', conf: 'NSIC', level: 'D2' },
      { cls: "'25", name: 'Elle Scott', sport: 'Swimming', college: 'UC Berkeley', conf: 'ACC', level: 'P4' },
      { cls: "'25", name: 'Sydney Pifer', sport: 'Equestrian', college: 'Oklahoma State', conf: 'Big 12', level: 'P4' },
      { cls: "'25", name: 'Kobey Riley', sport: 'Track / XC', college: 'Princeton', conf: 'Ivy', level: 'D1' },
      { cls: "'25", name: 'Avery Johnson', sport: 'Girls Soccer', college: 'Yale', conf: 'Ivy', level: 'D1' },
      { cls: "'25", name: 'Connor Wickerham', sport: 'Swimming', college: 'Brown', conf: 'Ivy', level: 'D1' },
      { cls: "'25", name: 'Abby Kerrins', sport: 'Track / XC', college: 'Dartmouth', conf: 'Ivy', level: 'D1' },
      { cls: "'25", name: 'Lindsey Kerrins', sport: 'Track / XC', college: 'Dartmouth', conf: 'Ivy', level: 'D1' },
      { cls: "'25", name: 'Khalel Wright', sport: 'Football', college: 'Ball State', conf: 'MAC', level: 'D1',
        rank247: { state: 56, url: 'https://247sports.com/player/khalel-wright-46139520/' } },
      { cls: "'25", name: 'Grayson Anne McCurdy', sport: 'Girls Lacrosse', college: 'James Madison', conf: 'Sun Belt', level: 'D1' },
      { cls: "'25", name: 'Gabbie Baskett', sport: 'Tennis', college: 'Delaware State', conf: 'MEAC', level: 'D1' },
      { cls: "'25", name: 'Jada Erwin', sport: 'Track / XC', college: 'Western Carolina', conf: 'Southern', level: 'D1' },
      { cls: "'25", name: 'Brooke McCall', sport: 'Volleyball', college: 'Florida Atlantic', conf: 'American', level: 'D1' },
      { cls: "'25", name: 'Esme Van Orden', sport: 'Swimming', college: 'Williams', conf: 'NESCAC', level: 'D3' },
      { cls: "'25", name: 'Zachary Lu', sport: 'Squash', college: 'Wesleyan', conf: 'NESCAC', level: 'D3' },
      { cls: "'25", name: 'Alyssa Hankerson', sport: 'Girls Basketball', college: 'Columbus State', conf: 'PBC', level: 'D2' },
      { cls: "'25", name: 'Alana Hankerson', sport: 'Girls Basketball', college: 'Columbus State', conf: 'PBC', level: 'D2' },
      { cls: "'25", name: 'Carlin Parker', sport: 'Boys Basketball', college: 'Tampa', conf: 'SSC', level: 'D2' },
      { cls: "'25", name: 'Jerome Lowery', sport: 'Boys Basketball', college: 'Marymount', conf: 'Atlantic East', level: 'D3' },
      { cls: "'24", name: 'Freddy Klein', sport: 'Swimming', college: 'UC Berkeley', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Emma Hayden Lewis', sport: 'Track / XC', college: 'Miami (FL)', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Kate Stajos', sport: 'Track / XC', college: 'Michigan State', conf: 'Big Ten', level: 'P4' },
      { cls: "'24", name: 'Noah McDonald', sport: 'Tennis', college: 'Southern Methodist', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Josh Porter', sport: 'Track / XC', college: 'Lehigh', conf: 'Patriot', level: 'D1' },
      { cls: "'24", name: 'Margaret Scheurer', sport: 'Field Hockey', college: 'Richmond', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'24", name: 'Dylan Swinehart', sport: 'Boys Soccer', college: 'Liberty', conf: 'CUSA', level: 'D1' },
      { cls: "'24", name: "Charlie O'Shea", sport: 'Golf', college: 'Appalachian State', conf: 'Sun Belt', level: 'D1' },
      { cls: "'24", name: 'Kasey Cone', sport: 'Track / XC', college: 'Richmond', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'24", name: 'David Harner', sport: 'Track / XC', college: 'Presbyterian', conf: 'Big South', level: 'D1' },
      { cls: "'24", name: 'Ellie Wilkins', sport: 'Field Hockey', college: 'Tufts', conf: 'NESCAC', level: 'D3' },
      { cls: "'24", name: 'Liza Bray', sport: 'Girls Soccer', college: 'Kenyon', conf: 'NCAC', level: 'D3' },
      { cls: "'24", name: 'Marshall Pifer', sport: 'Swimming', college: 'Denison', conf: 'NCAC', level: 'D3' },
      { cls: "'24", name: 'Owen Miller', sport: 'Baseball', college: 'Denison', conf: 'NCAC', level: 'D3' },
      { cls: "'24", name: 'Campbell Baumgartner', sport: 'Swimming', college: 'Connecticut College', conf: 'NESCAC', level: 'D3' },
      { cls: "'24", name: 'Amare Bethel', sport: 'Boys Basketball', college: 'Metropolitan State', conf: 'RMAC', level: 'D2' },
      { cls: "'24", name: 'Kendall Blount', sport: 'Cheer', college: 'Louisville', conf: '—', level: 'Other' },
      // Class of 2027 — public commitments, verbal or signed; not in the funnel or the window Compare rows
      { cls: "'27", name: 'Holland Wilkins', sport: 'Field Hockey', college: 'Harvard', conf: 'Ivy', level: 'D1' },
      { cls: "'27", name: 'Katy Blythe', sport: 'Girls Lacrosse', college: 'Furman', conf: 'Big South', level: 'D1' },
      { cls: "'27", name: 'Harris Hatcher', sport: 'Boys Lacrosse', college: 'Saint Joseph’s', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'27", name: 'Ella Biber', sport: 'Swimming', college: 'Denison', conf: 'NCAC', level: 'D3' },
    ],
    rosterNote:
      'This site added the level labels and conferences. These labels are not on the school’s published roster. P4 = SEC · Big Ten · ACC · Big 12. Other marks a college cheer signee. Cheer is not an NCAA sport, so she counts in the funnel total but not in the Division I or Power 4 counts. The Class of 2027 rows are current seniors with a public commitment, verbal or signed. These rows are not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the class graduates. They are counted in Current seniors committed.',
    sources: [
      {
        label: 'charlottecountryday.org — Collegiate Athletics',
        url: 'https://www.charlottecountryday.org/cd-experience/athletics/collegiate-athletics',
      },
      { label: 'charlottecountryday.org — Awards & Honors', url: AWARDS },
      { label: '2026–27 School Profile (college athletes, Class of 2026 and last four classes)', url: PROFILE_2627 },
      {
        label: '247Sports Composite — 2025 North Carolina football rankings',
        url: 'https://247sports.com/season/2025-football/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC',
      },
      {
        label: 'charlottecountryday.org — Class of 2024 college athletes (17)',
        url: 'https://www.charlottecountryday.org/news-events/news-details-page/~board/school-news/post/class-of-2024-celebrates-impressive-college-admissions-success-and-scholarship-awards',
      },
      {
        label: 'charlottecountryday.org — Class of 2026 college athletes (13)',
        url: 'https://www.charlottecountryday.org/bucsnet/post-details/~board/school-news/post/class-of-2026-college-admissions-outcomes',
      },
      {
        label: 'University of Tampa — 2025–26 men’s basketball incoming class (Carlin Parker)',
        url: 'https://tampaspartans.com/sports/mbkb/2025-26/releases/20250826kc8vro',
      },
      { label: 'Charlotte Observer via Yahoo — All-Observer field hockey team, 2026 (Wilkins)', url: 'https://sports.yahoo.com/high-school-sports/articles/top-field-hockey-players-region-100000863.html' },
      { label: 'MAX Field Hockey — North Carolina commitments, 2027 (Wilkins)', url: 'https://maxfh.longstreth.com/college-commitments/?view=grid&class=2027&state=NC' },
      { label: 'LaxNumbers — Charlotte Country Day girls lacrosse recruits, 2027 (Blythe)', url: 'https://www.laxnumbers.com/team_info.php?y=2027&t=22579&s=2' },
      { label: 'Ultimate Lacrosse Charlotte — commitments (Blythe)', url: 'https://ultimategoallacrosse.com/charlotte' },
      { label: 'LaxNumbers — Charlotte Country Day boys lacrosse recruits, 2027 (Hatcher)', url: 'https://www.laxnumbers.com/team_info.php?y=2027&t=12769&s=2' },
      { label: 'Team Carolina Lacrosse — commitments (Hatcher)', url: 'https://www.laxteamcarolina.com/commitments.html' },
      { label: 'Charlotte Observer via Yahoo — 2026–27 Charlotte-area swimming preview', url: 'https://sports.yahoo.com/articles/best-high-school-swimmers-charlotte-100000360.html' },
      { label: 'SwimSwam — Denison’s 2027 swimming class (Biber)', url: 'https://swimswam.com/denison-adds-futures-finalist-harper-rushton-to-2027-recruiting-class/' },
    ],
  },

  /* ----------------------------------------------------------- 1e honors -- */
  honors: {
    headline:
      'A two-time Super Bowl champion, an ATP world No. 29, an NFL running back and a USL Goalkeeper of the Year.',
    subhead:
      'The Athletics Hall of Honor was revived in October 2024 after roughly two decades dormant.',
    pros: [
      {
        kicker: "NFL · Class of '82",
        name: 'Mike Cofer',
        detail:
          'Placekicker and two-time Super Bowl champion with the San Francisco 49ers, winning Super Bowls XXIII and XXIV across an NFL career from 1987 to 1995.',
        path: 'Country Day → NC State → San Francisco 49ers',
      },
      {
        kicker: "ATP Tour · Class of '95",
        name: 'Tripp Phillips',
        detail:
          'Reached a career-high world No. 29 in doubles with two ATP titles and a 2006 US Open doubles semifinal. Now associate head coach of UNC men’s tennis.',
        path: 'Country Day → UNC → ATP Tour',
      },
      {
        kicker: "NFL · Class of '01",
        name: 'Alvin Pearman',
        detail:
          'Fourth-round pick in the 2005 NFL Draft, playing for the Jaguars, Seahawks and Titans. He now teaches at Country Day and coaches its track & field program.',
        path: 'Country Day → Virginia → NFL → back to CD',
      },
      {
        kicker: 'USL · pro soccer',
        name: 'Brandon Miller',
        detail:
          '2015 USL Goalkeeper of the Year, setting league records for shutouts (13) and goals-against average (0.54). Founder of the Black Players Alliance of the USL.',
        path: 'Country Day → UNC Wilmington → USL',
      },
    ],
    honors: [
      {
        label: 'Wells Fargo Cup',
        text: 'Won ten times for statewide athletics excellence — 1982–83 through 2000–01, and most recently 2021–22.',
        tag: 'Statewide',
      },
      {
        label: 'Swimming records & All-Americans',
        text: 'Country Day holds 7 of the 22 NCISAA Division I state swimming records. The school also produced 13 USA Swimming All-American nominations from eight swimmers in a single state meet.',
        tag: 'National',
      },
      {
        label: 'USA Lacrosse All-Americans',
        text: 'Five in 2026: Katy Blythe, Piper Brawley and Evelyn Turner (girls); Crandall Wilkins and Owen Timperman (boys). Timperman finished with a program-record 960+ career saves.',
        tag: 'National',
      },
      {
        label: 'Gatorade Player of the Year',
        text: 'Kearns Kelly won NC Boys Soccer Player of the Year in 1985–86. No more recent Country Day winner is listed.',
        tag: 'Statewide, 1 per sport',
      },
      {
        label: 'In-house awards',
        text: 'The Victora Ludorum (senior girl, since 1968) and Athlete’s Cup (senior boy, since 1964) are the school’s highest athletic honors — 2026 went to Molly Brown and Crandall Wilkins.',
        tag: 'School culture signal',
        tagStyle: 'outline',
      },
    ],
    sources: [
      { label: 'charlottecountryday.org — Awards & Honors', url: AWARDS },
      { label: 'charlottecountryday.org — Hall of Honor', url: 'https://www.charlottecountryday.org/alumni/hall-of-honor' },
      { label: 'Wikipedia — Mike Cofer', url: 'https://en.wikipedia.org/wiki/Mike_Cofer_(kicker)' },
      { label: 'Wikipedia — Tripp Phillips', url: 'https://en.wikipedia.org/wiki/Tripp_Phillips' },
    ],
  },

  /* --------------------------------------------------------- 1f coaching -- */
  coaching: {
    headline:
      'The winningest lacrosse coach in North Carolina history, whose retirement the school has announced, and a Hall-of-Fame tennis coach with 38 state championships.',
    subhead:
      'Athletic Director: Masanori Toguchi Jr., in the role since July 2021 after eleven years as founding AD at Hough High School.',
    featured: [
      {
        kicker: 'The pedigree hire · Girls Tennis, since 1990',
        name: 'Calvin Davis Jr.',
        stats: [
          { value: '38', label: 'combined state championships' },
          { value: '36 yrs', label: 'at Charlotte Country Day' },
          { value: '5×', label: 'PTR national Coach of the Year' },
        ],
        detail:
          'He was inducted into the North Carolina Tennis Hall of Fame in 2024 and is a USTA-NC Mary Milam Award winner. The Charlotte Observer named him to its all-time top-10 Mecklenburg County coaches across all sports. He has coached four professionals, including a US Open doubles semifinalist. The Rankin Courts scoreboard was dedicated in his name in 2022. His son C.C. Davis ’99 now coaches boys tennis alongside him.',
      },
      {
        kicker: 'The continuity anchor · Boys Lacrosse, since 1987',
        name: 'Brad Touma',
        stats: [
          { value: '540+', label: 'career wins — most in NC history' },
          { value: '39 yrs', label: 'coaching his alma mater, Class of ’83' },
          { value: '19', label: 'conference titles, 9 state titles' },
        ],
        detail:
          'A 1983 Country Day graduate, he helped organize North Carolina’s first high school lacrosse league in 1988. That league started with five teams and now has roughly 150. He founded the Charlotte Lacrosse Jamboree for brain-tumor research in 1996. He was inducted into the NILCA Hall of Fame in 2023, and he has produced 200+ college players and 20+ USA All-Americans. The school has announced Brad Touma’s retirement after the 2026 season. For now, its athletics directory shows him as program head.',
      },
    ],
    tenure: [
      // VERIFY (plan consistency5, CCD-U3): the retirement was announced for after the 2026 season, and
      // the athletics directory still listed Touma as program head on 2026-11-22. That directory
      // also lists two boys basketball heads, so it may lag. Pick neither until the school settles it.
      { name: 'Brad Touma', role: 'Boys Lacrosse — retirement announced for after 2026', width: 1, since: 'since 1987', toVerify: true },
      { name: 'Calvin Davis Jr.', role: 'Girls Tennis', width: 0.92, since: 'since 1990' },
      { name: 'Kayleigh Ferlan', role: 'Field Hockey — 4 titles, 2017–25', width: 0.23, since: 'since 2017' },
      { name: 'Masanori Toguchi Jr.', role: 'Director of Athletics', width: 0.13, since: 'since 2021' },
      { name: 'Kenny Hairston', role: 'Boys Basketball', width: 0.03, since: 'since 2026' },
      { name: 'C.C. Davis', role: "Boys Tennis — Calvin Davis Jr.'s son", width: 0.03, since: 'since 2026' },
      { name: 'Logan Smith', role: 'Baseball', width: 0.03, since: 'since 2026' },
      // The directory gives no start year (plan consistency5, CCD-U2).
      { name: 'Sierra Simpson', role: 'Girls Basketball Program Head', width: 0, since: '—' },
    ],
    worthKnowing:
      'Four Country Day head-coaching jobs turned over in the 2025–26 cycle: boys basketball, girls basketball, boys tennis and baseball. That is a lot of change for a department known for coaches who stay for decades, so it is worth asking about on a tour. Track coach Alvin Pearman is a former NFL running back who returned to teach at his old school.',
    sources: [
      {
        label: 'Country Day — Touma NILCA Hall of Fame',
        url: 'https://www.charlottecountryday.org/cd-experience/athletics/news-details/~board/athletics-news/post/coach-brad-touma-national-interscholastic-lacrosse-coaches-association-hall-of-fame-honoree',
      },
      {
        label: 'Country Day — Calvin Davis Jr., NC Tennis Hall of Fame',
        url: 'https://www.charlottecountryday.org/cd-experience/athletics/news-details/~board/athletics-news/post/coach-calvin-davis-jr-north-carolina-tennis-association-hall-of-fame',
      },
      { label: 'Country Day — athletics directory', url: 'https://www.charlottecountryday.org/cd-experience/athletics/athletics-directory' },
      {
        label: 'Country Day — athletic director announcement',
        url: 'https://www.charlottecountryday.org/news-events/news-details-page/~board/school-news/post/athletic-director-announcement',
      },
    ],
  },

  /* ------------------------------------------------------- 1g facilities -- */
  facilities: {
    headline:
      'A $30.5M athletics build opened in 2022 — a 700-seat natatorium and a 1,200-seat performance gym — anchored by an OrthoCarolina sports-medicine partnership.',
    subhead:
      'Five named certified athletic trainers across two campuses.',
    photos: [
      {
        src: '/facilities/charlotte-country-day-belk-stadium.jpg',
        name: 'Belk Stadium & John Cook Field',
        meta: '2,500 seats',
        caption:
          'Natural grass with an eight-lane all-weather track, lights and a two-level press box',
        credit: 'Photo: Charlotte Country Day School',
      },
      {
        src: '/facilities/charlotte-country-day-klein-aquatic-center.jpg',
        name: 'Klein Aquatic Center',
        meta: '~30,000 sq ft, 2022',
        caption: 'Eight-lane competition pool plus a five-lane warm-up pool, seating 700+',
        credit: 'Photo: Charlotte Country Day School',
      },
      {
        src: '/facilities/charlotte-country-day-harris-performance-gym.jpg',
        name: 'Harris Performance Gym',
        meta: '~47,000 sq ft, 2022',
        caption: 'Seats 1,200+; houses the strength center, wrestling room and Hall of Honor',
        credit: 'Photo: Charlotte Country Day School',
      },
    ],
    venues: [
      { name: 'Bruton Smith Athletic Center', detail: 'three courts, elevated indoor track' },
      { name: "O'Leary Sports Medicine Center", detail: 'inside Bruton Smith' },
      { name: 'Rankin Tennis Courts', detail: 'eight courts, four lit' },
      { name: 'Dowd Field', detail: 'field hockey and lacrosse' },
      { name: 'Ed Walton Field', detail: 'varsity baseball' },
      { name: 'Crawford Field', detail: 'soccer training, Cannon Campus' },
      { name: 'Bissell (MS) complex', detail: '4 fields, 6 tennis courts, 4-lane track' },
    ],
    broadcast:
      'Home events stream free on Hudl Focus with no account required, via bucs.link/bucssportslive; the Klein Aquatic Center streams separately on the Bucs Sports YouTube channel. Country Day no longer carries the NFHS Network for home events. Schedules publish with RSS and iCal feeds. The school does not name a Sports Information Director on its site.',
    care: [
      {
        label: 'Athletic trainers',
        text: '5 named — Monica Erb (Director of Sports Medicine), Stephanie Miller (head), Mike Hervis, plus Jason Farmer and Jessica Raynor at the Middle School',
      },
      {
        label: 'Team physician',
        text: 'Dr. James E. Fleischli, MD, of OrthoCarolina — Country Day is one of OrthoCarolina’s sports-medicine affiliates',
      },
      {
        label: 'Concussions',
        text: 'A formal concussion-management and return-to-play protocol, with evaluations documented and individualized treatment plans',
      },
      {
        label: 'Facilities',
        text: "Two on-campus sports-medicine facilities, anchored by the O'Leary Sports Medicine Center, which the school compares to top college centers",
      },
      {
        label: 'Sports performance',
        text: 'A Director of Sports Performance, with dedicated centers in both Harris Performance Gym and Bruton Smith. The school counts 6 performance and sports-medicine specialists in all.',
      },
    ],
    careNote:
      'The OrthoCarolina partnership, which supplies the team doctor, is the thing to ask about on a tour. The combined Klein and Harris project totaled 77,737 sq ft and roughly $30.5M. The project was funded by a $10M lead gift from the Klein family, the Dowd Foundation and two anonymous donors.',
    sources: [
      {
        label: 'charlottecountryday.org — Sports Medicine',
        url: 'https://www.charlottecountryday.org/cd-experience/athletics/sports-medicine',
      },
      {
        label: 'charlottecountryday.org — Sports Performance',
        url: 'https://www.charlottecountryday.org/cd-experience/athletics/sports-performance',
      },
      { label: 'charlottecountryday.org — Athletics', url: ATHLETICS },
      { label: 'Little — Country Day athletics project', url: 'https://www.littleonline.com/work/project/charlotte-country-day-school/' },
      { label: 'OrthoCarolina — sports affiliates', url: 'https://www.orthocarolina.com/listings/sports-affiliates' },
      {
        label: 'charlottecountryday.org — live stream',
        url: 'https://www.charlottecountryday.org/cd-experience/athletics/live-stream',
      },
    ],
  },

  /* 1g National Stage & NIL — intentionally omitted. The one national marker
     (MaxPreps #22 field hockey, 2025–26) is contested by the sport's own
     authority, no other program is nationally ranked, the schedule is almost
     entirely in-state, and no named athlete NIL deal exists. The field hockey
     ranking is carried on card 1b instead. */
}
