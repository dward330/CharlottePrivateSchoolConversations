// Charlotte Latin School — Sports research area.
//
// Every figure is traceable to
// source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md.
//
// SEVEN of eight cards render. `national` (1h) is deliberately omitted: no
// MaxPreps/ESPN/SBLive NATIONAL team ranking was found for any Latin program in
// any sport or year, no out-of-state non-conference schedule is published, and
// no named Latin NIL deal exists in public sources. Latin's genuine national
// signal is individual — National Prep wrestling seeds — which belongs on the
// pipeline and honors cards, not a National Stage card the evidence can't carry.
//
// The Cup card's results come from the shared ledger (data/wellsFargoCup.ts);
// only its point sources and citations live here, traceable to
// source-material/sports/charlotte-latin/Charlotte Latin - Sports - Wells Fargo Cup Standings 2020-2026.md,
// which also carries the evidence for the corrections to girls lacrosse, field
// hockey, the girls golf date and the Cup count.

import type { SportsProgram } from '../sportsProgram.ts'

const TEAMS = 'https://www.charlottelatin.org/athletics/athletic-teams'
const STAFF = 'https://www.charlottelatin.org/athletics/meet-the-staff'
const CHAMPS_26 =
  'https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/'
const CUP_BASE = 'https://www.ncisaa.org/recognition/wells-fargo-cup/'

export const charlotteLatin: SportsProgram = {
  /* ---------------------------------------------------------- 1a offered -- */
  offered: {
    headline:
      '66 teams across 17 sports on a 128-acre campus, with about 90% of students in grades 7–12 playing something.',
    subhead:
      '200 NCISAA state titles through spring 2026 (the school’s athletics site).',
    stats: [
      { value: '17', label: 'sports offered' },
      { value: '66', label: 'teams, grades 7–12' },
      { value: '~90%', label: 'of students play a sport' },
      { value: '200', label: 'NCISAA state titles, through 2025–26' },
    ],
    seasons: [
      {
        name: 'Fall',
        note: '9 varsity',
        sports: [
          { name: 'Football', levels: ['V', 'JV', 'MS'] },
          { name: 'Volleyball (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Soccer (Boys)', levels: ['V', 'JV'] },
          { name: 'Field Hockey', levels: ['V'] },
          { name: 'Cross Country (B & G)', levels: ['V'] },
          { name: 'Tennis (Girls)', levels: ['V'] },
          { name: 'Golf (Girls)', levels: ['V'] },
          { name: 'Cheerleading', levels: ['V'] },
        ],
      },
      {
        name: 'Winter',
        note: '6 varsity',
        sports: [
          { name: 'Basketball (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Basketball (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Wrestling', levels: ['V', 'MS'] },
          { name: 'Swimming (B & G)', levels: ['V'] },
          { name: 'Dance Team', levels: ['V'] },
        ],
      },
      {
        name: 'Spring',
        note: '9 varsity',
        sports: [
          { name: 'Baseball', levels: ['V', 'JV', 'MS'] },
          { name: 'Lacrosse (Boys)', levels: ['V', 'JV'] },
          { name: 'Lacrosse (Girls)', levels: ['V'] },
          { name: 'Soccer (Girls)', levels: ['V'] },
          { name: 'Softball', levels: ['V'] },
          { name: 'Tennis (Boys)', levels: ['V'] },
          { name: 'Golf (Boys)', levels: ['V'] },
          { name: 'Track & Field (B & G)', levels: ['V'] },
        ],
      },
    ],
    // LAT-R2 (plan `consistency2`, B): the school's "17 sports" against the 16 its
    // own directory names. Both are the school's; the tile keeps 17. Recorded in the
    // Sports Redesign Research record, re-verification 2026-11-20.
    footnote:
      'The school counts 17 sports and 66 teams. Its athletics directory lists 16 sports, as 24 boys’ and girls’ varsity programs, and the school does not say what the 17th sport is. The school shows JV and Middle School levels only for the eight sports with their own team pages. Latin does not publish a level-by-level breakdown of all 66 teams. Latin competes in NCISAA 4A and the CISAA, with football in the new "Big South" conference.',
    sources: [
      { label: 'charlottelatin.org — Athletic Teams', url: TEAMS },
      { label: 'clshawks.com — About Athletics', url: 'https://clshawks.com/sports/2024/10/16/about.aspx' },
      { label: 'clshawks.com — Team championships (200 NCISAA state titles)', url: 'https://clshawks.com/sports/2026/3/31/cls-team-championships.aspx' },
      { label: 'Wikipedia — Charlotte Latin School', url: 'https://en.wikipedia.org/wiki/Charlotte_Latin_School' },
    ],
  },

  /* -------------------------------------------------------------- 1b cup -- */
  cup: {
    pointSources: [
      { sport: 'golf', gender: 'boys', season: 'spring', titleYears: [2023, 2024, 2025, 2026], runnerUpYears: [2022] },
      { sport: 'wrestling', gender: 'boys', season: 'winter', titleYears: [2021, 2023, 2024, 2026], runnerUpYears: [2022, 2025] },
      { sport: 'lacrosse', gender: 'girls', season: 'spring', titleYears: [2021, 2022, 2023, 2024], runnerUpYears: [2026] },
      { sport: 'swimming', gender: 'boys', season: 'winter', titleYears: [2021, 2022, 2023, 2024], runnerUpYears: [2025] },
      { sport: 'soccer', gender: 'girls', season: 'spring', titleYears: [2023], runnerUpYears: [2021, 2022, 2024, 2025] },
      { sport: 'tennis', gender: 'girls', season: 'fall', titleYears: [2020, 2021], runnerUpYears: [2022] },
      { sport: 'crossCountry', gender: 'girls', season: 'fall', titleYears: [2020, 2022], runnerUpYears: [2024] },
      { sport: 'golf', gender: 'girls', season: 'fall', titleYears: [2025] },
      { sport: 'tennis', gender: 'boys', season: 'spring', titleYears: [], runnerUpYears: [2025, 2026] },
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
      { label: 'NCISAA — 2022 wrestling team results', url: 'https://archives.ncisaa.org/index.php?sport=14&years=2021-2022' },
      { label: 'Charlotte Latin team championships', url: 'https://clshawks.com/sports/2026/3/31/cls-team-championships.aspx' },
      { label: 'High School OT — 2026 boys golf title', url: 'https://www.highschoolot.com/story/the-2026-ncisaa-4a-boys-golf-championships-scores-and-top-ten-results/22357812/' },
    ],
  },

  /* ----------------------------------------------------------- 1c record -- */
  record: {
    headline:
      'Eight NCISAA state championships in three seasons, led by four straight boys golf titles and a 26th wrestling crown.',
    subhead:
      'Latin’s strength is concentrated in the individual-scored sports — wrestling, golf and swimming — rather than the marquee team sports. In fall 2026 girls tennis also won a state title.',
    seasonLabels: ["'23–24", "'24–25", "'25–26"],
    rows: [
      {
        program: 'Boys Golf',
        cells: [
          { result: 'STATE', record: 'stroke play' },
          { result: 'STATE', record: 'stroke play' },
          { result: 'STATE', record: '561 (−15)' },
        ],
        note: 'Four straight NCISAA titles through 2026',
      },
      {
        program: 'Wrestling',
        cells: [
          { result: 'STATE', record: '250 pts' },
          { result: 'RUNNER-UP', record: '264.5 pts' },
          { result: 'STATE', record: '30–4 duals' },
        ],
        note: 'Lost the 2025 title by a single point; 26th title in 2026',
      },
      {
        program: 'Girls Lacrosse',
        cells: [
          { result: 'STATE', record: '15–3' },
          { result: 'SEMIFINAL', record: '12–8' },
          { result: 'RUNNER-UP', record: '10–13' },
        ],
        note: 'Four straight titles through 2024, then back in the final in 2026',
      },
      {
        program: 'Boys Swimming',
        cells: [
          { result: 'STATE', record: '462 pts' },
          // NCISAA 2025 D1 men: 1 Ravenscroft 339 · 2 Charlotte Latin 336
          // (https://admin.ncisaa.org/uploads/SWIMMING/2025/division%201%20scores.pdf)
          { result: 'RUNNER-UP', record: '336 pts' },
          // The NCISAA 2025–26 archive posts no result yet (re-checked 2026-11-20).
          { result: 'NONE', toVerify: true },
        ],
        note: 'Set four records winning the 2024 D1 meet',
      },
      {
        program: 'Girls Golf',
        cells: [
          { result: 'NONE' },
          { result: 'NONE' },
          { result: 'STATE', record: 'playoff hole' },
        ],
        note: 'First title of the window, won in a playoff',
      },
      {
        program: 'Volleyball',
        // Season records from the school's own schedule pages (clshawks.com
        // womens-volleyball/schedule/<season>, read 2026-12-06), which win over
        // MaxPreps by the user's standing rule (plan consistency7, LAT-W1).
        // MaxPreps had 13-11 and 18-6 for the first two seasons.
        cells: [
          { result: 'NONE', record: '12–9' },
          { result: 'NONE', record: '17–6' },
          { result: 'RUNNER-UP', record: '29–2' },
        ],
        note: 'From rank 128 to rank 17 in three years — the best arc in the program',
      },
      {
        program: 'Field Hockey',
        // The school's own schedule pages (clshawks.com field-hockey/schedule/<season>,
        // read 2026-12-06): "Overall 14-6", "15-9", "19-5-1". The '25–26 page prints
        // the final season record, so the runner-up cell carries it (plan consistency7,
        // LAT-W1). MaxPreps had 11-8 and 16-5; the old 17–5 was a pre-final bracket cell.
        cells: [
          { result: 'NONE', record: '14–6' },
          { result: 'NONE', record: '15–9' },
          { result: 'RUNNER-UP', record: '19–5–1' },
        ],
        note: 'Lost the final 1–0 to top-seed Charlotte Country Day',
      },
      // Three runner-up rows from the NCISAA archive brackets (sport=17, 16; cross
      // country via Mitchell Timing), re-read 2026-11-23. A bracket prints only the
      // record going into each round, so a runner-up cell carries no record.
      {
        program: 'Girls Soccer',
        cells: [{ result: 'RUNNER-UP' }, { result: 'RUNNER-UP' }, { result: 'NONE' }],
        note: 'Lost the 2024 and 2025 finals to Providence Day',
      },
      {
        program: 'Girls Cross Country',
        cells: [
          { result: 'NONE' },
          { result: 'RUNNER-UP' },
          // The NCISAA archive links no fall 2025 results, and no official timing page was found.
          { result: 'NONE', toVerify: true },
        ],
        note: 'Second in 2024, 86 points to Country Day’s 79',
      },
      {
        program: 'Boys Tennis',
        cells: [{ result: 'NONE' }, { result: 'RUNNER-UP' }, { result: 'RUNNER-UP' }],
        note: 'Back-to-back finals, lost to Carmel Christian in 2025 and Durham Academy in 2026',
      },
      {
        program: 'Softball',
        // NCISAA Division I brackets, read 2026-12-07 (plan consistency8): 2023-24 and 2025-26 won
        // a first-round game and lost the quarterfinal; 2024-25 lost the final series to Charlotte
        // Christian (2–3, 1–3). Bracket rows carry no season record.
        cells: [{ result: 'NONE' }, { result: 'RUNNER-UP' }, { result: 'NONE' }],
        note: 'Lost the 2025 final series to Charlotte Christian',
      },
    ],
    didNotWin:
      'In 2025–26: volleyball (North Raleigh Christian) · field hockey and girls tennis (Charlotte Country Day) · girls lacrosse, girls soccer, football and girls swimming (Providence Day) · boys basketball (Forsyth Country Day) · girls basketball (Cannon) · boys lacrosse, boys tennis, girls cross country and girls track (Durham Academy) · boys soccer, boys cross country and boys track (Christ School) · boys swimming (Cary Academy) · baseball (Charlotte Christian) · softball (Covenant Day).',
    // Three-season records ('23–24 to '25–26) summed from each sport's own schedule
    // page on clshawks.com ("Season Record Overall"), read 2026-12-06. The school's
    // figures win over MaxPreps by the user's standing rule (plan consistency7,
    // LAT-W1). Ties count half, as on the school's own pages
    // (19-5-1 is .780 there) and at every other school. Highest first.
    bars: [
      // womens-volleyball 12-9 · 17-6 · 29-2 (MaxPreps 60–19 replaced)
      { program: 'Volleyball', record: '58–17', pct: 0.773, period: { from: '2023–24', to: '2025–26' } },
      // field-hockey 14-6 · 15-9 · 19-5-1 (MaxPreps 41–19 replaced; the card had 42–19)
      { program: 'Field Hockey', record: '48–20–1', pct: 0.703, period: { from: '2023–24', to: '2025–26' } },
      // womens-basketball 13-12 · 17-9 · 22-7 (matches MaxPreps)
      { program: 'Girls Basketball', record: '52–28', pct: 0.65, period: { from: '2023–24', to: '2025–26' } },
      // baseball 12-13 · 18-6 · 14-12 (MaxPreps 44–31–1 replaced: the school prints no tie)
      { program: 'Baseball', record: '44–31', pct: 0.587, period: { from: '2023–24', to: '2025–26' } },
      // football 2-7 · 8-3 · 7-4 (MaxPreps 17–15 replaced). VERIFY: the 2023 page lists
      // the Oct 27 game at Providence Day with no score, so it counts 9 games, not 10.
      { program: 'Football', record: '17–14', pct: 0.548, period: { from: '2023–24', to: '2025–26' } },
      // mens-basketball 14-14 · 12-14 · 19-10 (matches MaxPreps)
      { program: 'Boys Basketball', record: '45–38', pct: 0.542, period: { from: '2023–24', to: '2025–26' } },
    ],
    seasonDetail: [
      {
        program: 'Volleyball',
        text: 'The clearest rise at the school: 12–9 and ranked 128th in NC, then 17–6 and 35th, then 29–2 and 17th with a state-final appearance. Under Caitlin Peters, the 2025 team won 22 straight before its first loss.',
      },
      {
        program: 'Wrestling',
        text: '2024 champions with 250 points · 2025 runner-up by one point, 265.5 to 264.5, to Metrolina Christian · 2026 champions with 321 points, a 30–4 dual record and four individual titles.',
      },
      {
        program: 'Golf',
        text: 'Boys golf has won four straight NCISAA titles through 2026, and girls golf added a first title on a playoff hole in October 2025. Golf is stroke-play scored, so no win–loss record exists for the school’s most successful current program.',
      },
    ],
    sources: [
      { label: 'HighSchoolOT — 2025–26 NCISAA champions', url: CHAMPS_26 },
      { label: 'NCISAA — 2026 girls tennis bracket', url: 'https://archives.ncisaa.org/index.php?sport=11&currentyear=1' },
      { label: 'NCISAA — 2024 girls soccer bracket', url: 'https://archives.ncisaa.org/index.php?sport=17&years=2023-2024' },
      { label: 'NCISAA — 2025 girls soccer bracket', url: 'https://archives.ncisaa.org/index.php?sport=17&years=2024-2025' },
      { label: 'NCISAA — 2025 boys tennis bracket', url: 'https://archives.ncisaa.org/index.php?sport=16&years=2024-2025' },
      { label: 'NCISAA — 2026 boys tennis bracket', url: 'https://archives.ncisaa.org/index.php?sport=16&years=2025-2026' },
      { label: 'NCISAA — 2025 softball bracket', url: 'https://archives.ncisaa.org/index.php?sport=21&years=2024-2025' },
      { label: '2024 cross country team results (official timing)', url: 'http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2024/' },
      {
        label: '2024 boys swimming title',
        url: 'https://www.highschoolot.com/story/charlotte-latin-wins-ncisaa-d1-boys-swimming-championship-sets-four-records/21295043/',
      },
      {
        label: '2025 wrestling — lost by one point',
        url: 'https://www.highschoolot.com/story/metrolina-christian-takes-ncisaa-wrestling-championship-by-one-point/21863211/',
      },
      {
        label: '2026 wrestling title & Coach of the Year',
        url: 'https://clshawks.com/news/2026/2/16/wrestling-mat-hawks-dominant-performance-wins-ncisaa-team-title-4-individual-titles-and-coach-of-the-year.aspx',
      },
    ],
  },

  /* --------------------------------------------------------- 1d pipeline -- */
  pipeline: {
    headline:
      '63 college commitments across 2024–26, 22 of them Division I and 8 Power 4 — a pipeline led by swimming and girls’ lacrosse.',
    subhead:
      'In the Classes of 2024–26, swimming alone produced eight Division I commits and four Power 4, to North Carolina, Tennessee, Northwestern and Cal. Football produced two Division I commits in those classes, Neil Salvage to South Carolina and Matthew Barber to Georgetown.',
    funnel: [
      {
        label: 'Committed to college athletics',
        hint: '(all divisions)',
        derive: 'all',
        width: 1,
        shade: 'pale',
      },
      { label: 'NCAA Division I', hint: '(any conference)', derive: 'd1', width: 0.35, shade: 'mid' },
      {
        label: 'Power 4',
        hint: '(SEC · Big Ten · ACC · Big 12)',
        derive: 'p4',
        width: 0.13,
        shade: 'full',
      },
    ],
    funnelNote:
      'Thirty-four of the 63 commitments, roughly 54%, are to NCAA Division III programs. They are concentrated in academically selective conferences (NESCAC, UAA, ODAC, NCAC). Latin celebrates its signees at three events each year and publishes every name. The Class of 2026’s 25 commitments are the most of any Latin class since at least 2008. The count includes three signees to college dance and cheer teams, which sit outside the NCAA divisions shown here.',
    sportBars: [
      { sport: 'Swimming', match: ['Swimming'] },
      { sport: 'Lacrosse', match: ['Girls Lacrosse', 'Boys Lacrosse'] },
      { sport: 'Golf', match: ['Golf'] },
      { sport: 'Football', match: ['Football'] },
      { sport: 'Baseball', match: ['Baseball'] },
      { sport: 'Tennis', match: ['Tennis'] },
      { sport: 'Wrestling', match: ['Wrestling'] },
      { sport: 'Track / XC', match: ['Track / XC', 'Track & Field'] },
      { sport: 'Basketball', match: ['Boys Basketball', 'Girls Basketball'] },
    ],
    realityCheck:
      'Latin’s Division I pipeline runs through the pool and the girls’ lacrosse field. In the Classes of 2024–26, swimming produced eight D1 commits and girls’ lacrosse four. Between them, swimming and girls’ lacrosse account for six of the eight Power 4 signees. Football produced two Division I commits in those classes, despite the program’s twelve state titles. For most Latin families, the realistic outcome is still a Division III place at an academically strong college. These colleges recur on the signing lists: Washington & Lee · Emory · Case Western · Denison · Hampden-Sydney.',
    rankedRecruits:
      'Wrestling is where Latin stands out nationally. Spear Gorelick ’26 was a 2025 National Prep All-American. He was seeded No. 6 nationally at 150 lbs before the 2026 National Prep Championships, and he reached 100 career wins before signing with Davidson. Freshman Jack Gilson also reached the national bracket at 138 lbs. In golf, Griffin Cheatwood was NCISAA medalist and Charlotte Observer Golfer of the Year. Aston Lee was CISAA Golfer of the Year. No Latin athlete currently appears in a 247Sports/On3/Rivals national top-100 for football or basketball.',
    roster: [
      { cls: "'26", name: 'Aston Lee', sport: 'Golf', college: 'NC State', conf: 'ACC', level: 'P4' },
      { cls: "'26", name: 'Harrison Short', sport: 'Swimming', college: 'Villanova', conf: 'Big East', level: 'D1' },
      { cls: "'26", name: 'Karlin Smith', sport: 'Swimming', college: 'Bucknell', conf: 'Patriot', level: 'D1' },
      { cls: "'26", name: 'Henry Holland', sport: 'Golf', college: 'James Madison', conf: 'Sun Belt', level: 'D1' },
      { cls: "'26", name: 'Spear Gorelick', sport: 'Wrestling', college: 'Davidson', conf: 'SoCon', level: 'D1' },
      { cls: "'26", name: 'Griffin Cheatwood', sport: 'Golf', college: 'Davidson', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'26", name: 'Matthew Barber', sport: 'Football', college: 'Georgetown', conf: 'Patriot', level: 'D1' },
      { cls: "'26", name: 'Lanie Edwards', sport: 'Girls Basketball', college: 'Rollins', conf: 'SSC', level: 'D2' },
      { cls: "'26", name: 'Liam McConaughy', sport: 'Wrestling', college: 'Case Western Reserve', conf: 'UAA', level: 'D3' },
      { cls: "'26", name: 'Banks Cutter', sport: 'Football & Lacrosse', college: 'Middlebury', conf: 'NESCAC', level: 'D3' },
      { cls: "'26", name: 'Mollie Snyder', sport: 'Girls Basketball', college: 'Grove City', conf: 'PAC', level: 'D3' },
      { cls: "'26", name: 'Knox Hutcheson', sport: 'Boys Lacrosse', college: 'Sewanee', conf: 'SAA', level: 'D3' },
      { cls: "'26", name: 'Louis Markin', sport: 'Boys Soccer', college: 'Case Western Reserve', conf: 'UAA', level: 'D3' },
      { cls: "'26", name: 'Sunny Jin', sport: 'Girls Soccer', college: 'Case Western Reserve', conf: 'UAA', level: 'D3' },
      { cls: "'26", name: 'Claire Zhang', sport: 'Girls Soccer', college: 'MIT', conf: 'NEWMAC', level: 'D3' },
      { cls: "'26", name: 'Kelsey Sciacca', sport: 'Golf', college: 'Washington & Lee', conf: 'ODAC', level: 'D3' },
      { cls: "'26", name: 'Charlotte Tune', sport: 'Girls Basketball', college: 'Washington & Lee', conf: 'ODAC', level: 'D3' },
      { cls: "'26", name: 'Emily Cao', sport: 'Volleyball', college: 'Williams', conf: 'NESCAC', level: 'D3' },
      { cls: "'26", name: 'Jaden Hawa', sport: 'Baseball', college: 'William Peace', conf: 'USA South', level: 'D3' },
      { cls: "'26", name: 'Matthew Flynn', sport: 'Football', college: 'Hampden-Sydney', conf: 'ODAC', level: 'D3' },
      { cls: "'26", name: 'Griffin Donnelly', sport: 'Baseball', college: 'Lawrence', conf: 'Midwest', level: 'D3' },
      { cls: "'26", name: 'Avery Simmons', sport: 'Track & Field', college: 'Denison', conf: 'NCAC', level: 'D3' },
      { cls: "'26", name: 'Ben Spiegler', sport: 'Swimming', college: 'RIT', conf: 'Liberty', level: 'D3' },
      { cls: "'26", name: 'Til Wagner', sport: 'Golf', college: 'Hampden-Sydney', conf: 'ODAC', level: 'D3' },
      { cls: "'26", name: 'Ethan Worrell', sport: 'Boys Soccer', college: 'Denison', conf: 'NCAC', level: 'D3' },
      { cls: "'25", name: 'Norvy Clontz', sport: 'Swimming', college: 'UC Berkeley', conf: 'ACC', level: 'P4' },
      { cls: "'25", name: 'Avery Booker', sport: 'Baseball', college: 'Queens (Charlotte)', conf: 'ASUN', level: 'D1' },
      { cls: "'25", name: 'Lila Connor', sport: 'Swimming', college: 'Georgetown', conf: 'Big East', level: 'D1' },
      { cls: "'25", name: 'Riley Milligan', sport: 'Girls Lacrosse', college: 'St. Bonaventure', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'25", name: 'Reese Morgan', sport: 'Girls Lacrosse', college: 'Temple', conf: 'American', level: 'D1' },
      { cls: "'25", name: 'Brayden Hampton', sport: 'Baseball', college: 'Fairmont State', conf: 'MEC', level: 'D2' },
      { cls: "'25", name: 'Titus Ivory', sport: 'Football', college: 'Wingate', conf: 'SAC', level: 'D2' },
      { cls: "'25", name: 'Talia Hawa', sport: 'Softball', college: 'Roanoke', conf: 'ODAC', level: 'D3' },
      { cls: "'25", name: 'Maggie Hyder', sport: 'Girls Soccer', college: 'Trinity (Conn.)', conf: 'NESCAC', level: 'D3' },
      { cls: "'25", name: 'Lillian Jarmosevich', sport: 'Girls Soccer', college: 'Swarthmore', conf: 'Centennial', level: 'D3' },
      { cls: "'25", name: 'Ethan Khouri', sport: 'Track / XC', college: 'Washington & Lee', conf: 'ODAC', level: 'D3' },
      { cls: "'25", name: 'Parker Rubinacci', sport: 'Boys Soccer', college: 'Emory', conf: 'UAA', level: 'D3' },
      { cls: "'25", name: 'Hudson Shoup', sport: 'Football', college: 'Calvin', conf: 'MIAA', level: 'D3' },
      { cls: "'25", name: 'Ainsley Sullivan', sport: 'Softball', college: 'Macalester', conf: 'MIAC', level: 'D3' },
      { cls: "'25", name: 'Sydney Thune', sport: 'Softball', college: 'Emory', conf: 'UAA', level: 'D3' },
      { cls: "'25", name: 'Bridget Yu', sport: 'Track / XC', college: 'Tufts', conf: 'NESCAC', level: 'D3' },
      { cls: "'25", name: 'James Jones', sport: 'Boys Basketball', college: 'DePauw', conf: 'NCAC', level: 'D3' },
      { cls: "'25", name: 'Bryce Spangler', sport: 'Swimming', college: 'Denison', conf: 'NCAC', level: 'D3' },
      { cls: "'25", name: 'Logan Yee', sport: 'Swimming', college: 'MIT', conf: 'NEWMAC', level: 'D3' },
      { cls: "'25", name: 'Maya Belton', sport: 'Dance', college: 'College of Charleston', conf: '—', level: 'Other' },
      { cls: "'25", name: 'Cordelia Kim', sport: 'Dance', college: 'Rutgers', conf: '—', level: 'Other' },
      { cls: "'25", name: 'Zoe Bradley', sport: 'Cheer', college: 'Tulane', conf: '—', level: 'Other' },
      { cls: "'24", name: 'Neil Salvage', sport: 'Football', college: 'South Carolina', conf: 'SEC', level: 'P4' },
      { cls: "'24", name: 'Ivy Monk', sport: 'Swimming', college: 'North Carolina', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Aidan Hill', sport: 'Swimming', college: 'Tennessee', conf: 'SEC', level: 'P4' },
      { cls: "'24", name: 'Wiley Spinner', sport: 'Swimming', college: 'Northwestern', conf: 'Big Ten', level: 'P4' },
      { cls: "'24", name: 'Ardyn Henry', sport: 'Girls Lacrosse', college: 'UC Berkeley', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Evie McMahan', sport: 'Girls Lacrosse', college: 'Virginia', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Luke Coppage', sport: 'Tennis', college: 'Queens (Charlotte)', conf: 'ASUN', level: 'D1' },
      { cls: "'24", name: 'Charley Floyd', sport: 'Swimming', college: 'Tulane', conf: 'American', level: 'D1' },
      { cls: "'24", name: 'Jackson DiRoma', sport: 'Track / XC', college: 'Bucknell', conf: 'Patriot', level: 'D1' },
      { cls: "'24", name: 'Sean Rose', sport: 'Boys Basketball', college: 'Navy', conf: 'Patriot', level: 'D1' },
      { cls: "'24", name: 'Ellé Collier', sport: 'Girls Lacrosse', college: 'Rollins', conf: 'SSC', level: 'D2' },
      { cls: "'24", name: 'George Glassner', sport: 'Swimming', college: 'Washington & Lee', conf: 'ODAC', level: 'D3' },
      { cls: "'24", name: 'Zachary Spicer', sport: 'Swimming', college: 'Emory', conf: 'UAA', level: 'D3' },
      { cls: "'24", name: 'Jordan Pence', sport: 'Football', college: 'Hampden-Sydney', conf: 'ODAC', level: 'D3' },
      { cls: "'24", name: 'James Peters', sport: 'Baseball', college: 'Wooster', conf: 'NCAC', level: 'D3' },
      { cls: "'24", name: 'Nic Levy', sport: 'Boys Basketball', college: 'Johnson & Wales', conf: 'GNAC', level: 'D3' },
      // Class of 2027 — public commitments, verbal or signed; not in the funnel or the window Compare rows
      { cls: "'27", name: 'Thomas Greathouse', sport: 'Swimming', college: 'George Washington', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'27", name: 'Maria Champion', sport: 'Swimming', college: 'Texas A&M', conf: 'SEC', level: 'P4' },
      { cls: "'27", name: 'Cooper Holland', sport: 'Baseball', college: 'NC State', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'Graham Wagner', sport: 'Golf', college: 'Virginia Tech', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'DJ Douglas', sport: 'Football', college: 'Army', conf: 'American', level: 'D1' },
      { cls: "'27", name: 'Peyton Booker', sport: 'Baseball', college: 'Queens (Charlotte)', conf: 'ASUN', level: 'D1' },
      { cls: "'27", name: 'Tyler Dugan', sport: 'Swimming', college: 'Colgate', conf: 'Patriot', level: 'D1' },
      { cls: "'27", name: 'Margaret Piasecki', sport: 'Field Hockey', college: 'Georgetown', conf: 'Big East', level: 'D1' },
      { cls: "'27", name: 'Troy Logan', sport: 'Football', college: 'Denison', conf: 'NCAC', level: 'D3' },
    ],
    rosterNote:
      'P4 = SEC · Big Ten · ACC · Big 12. Other marks the three Class of 2025 signees to college dance and cheer teams. Neither is an NCAA sport, so they count in the funnel total but not in the Division I or Power 4 counts. The Class of 2027 rows are current seniors with a public commitment, verbal or signed. These rows are not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the class graduates. They are counted in Current seniors committed.',
    sources: [
      {
        label: 'clshawks.com — 2026 signing day',
        url: 'https://clshawks.com/news/2026/2/4/general-seven-hawks-celebrated-on-signing-day-2026.aspx',
      },
      {
        label: 'clshawks.com — Nov 2025 signing day',
        url: 'https://clshawks.com/news/2025/11/12/football-12-hawks-celebrated-on-signing-day.aspx',
      },
      { label: 'clshawks.com — April 2026 signing day (Class of 2026 reaches 25)', url: 'https://clshawks.com/news/2026/4/23/general-six-signees-celebrated-in-april-mark-a-record-year-for-collegiate-commits.aspx' },
      { label: 'clshawks.com — April 2025 signing day (Class of 2025 reaches 22)', url: 'https://clshawks.com/news/2025/4/24/cheerleading-winter-seven-hawks-added-to-an-impressive-class-of-22-collegiate-signees.aspx' },
      { label: 'clshawks.com — April 2024 signing day (Class of 2024 reaches 16)', url: 'https://clshawks.com/news/2024/4/24/diroma-and-levy-celebrated-for-collegiate-commitments.aspx' },
      { label: 'clshawks.com — Nov 2023 signing day', url: 'https://clshawks.com/news/2023/11/8/general-eight-student-athletes-celebrated-for-collegiate-commitments.aspx' },
      { label: 'Navy Athletics — 2024–25 men’s basketball roster (Sean Rose)', url: 'https://navysports.com/sports/mens-basketball/roster/2024-25' },
      {
        label: 'FloWrestling — 2026 National Prep pre-seeds',
        url: 'https://www.flowrestling.org/articles/15454487-2026-national-prep-wrestling-championship-pre-seeds',
      },
      { label: 'SwimSwam — Thomas Greathouse verbals to George Washington for fall 2027', url: 'https://swimswam.com/north-carolina-hs-state-champion-thomas-greathouse-verbals-to-george-washington-for-fall-2027/' },
      { label: 'Charlotte Observer via Yahoo — 2026–27 Charlotte-area swimming preview', url: 'https://sports.yahoo.com/articles/best-high-school-swimmers-charlotte-100000360.html' },
      { label: 'clshawks.com — November 2026 signing day', url: 'https://clshawks.com/news/2026/11/12/baseball-seven-hawks-celebrated-with-signing-day.aspx' },
      { label: 'clshawks.com — DJ Douglas, football', url: 'https://clshawks.com/sports/football/roster/dj-douglas/6487' },
      { label: 'clshawks.com — Troy Logan, football', url: 'https://clshawks.com/sports/football/roster/troy-logan/6495' },
      { label: 'Charlotte Observer via Yahoo — football signing list, December 2026', url: 'https://sports.yahoo.com/college-football/articles/where-charlotte-area-football-players-100000248.html' },
    ],
  },

  /* ----------------------------------------------------------- 1e honors -- */
  honors: {
    headline:
      'An NFL starting quarterback, an NBA three-point record-holder, and an LPGA golfer — with an NC Mr. Basketball among them.',
    subhead:
      'Latin’s Athletic Hall of Fame, established in 2014, now carries five induction classes.',
    pros: [
      {
        kicker: "NFL · Class of '15",
        name: 'Daniel Jones',
        detail:
          'Sixth overall pick in the 2019 NFL Draft and Duke’s career passing-yardage record holder. Re-signed with the Indianapolis Colts in March 2026 as their starting quarterback.',
        path: 'Latin → Duke → Giants / Vikings / Colts',
      },
      {
        kicker: "NBA · Class of '04",
        name: 'Anthony Morrow',
        detail:
          'Undrafted in 2008, then scored 37 points in his first NBA start — a record for an undrafted rookie — and became the only rookie ever to win the NBA three-point percentage title. NC Mr. Basketball as a Latin senior.',
        path: 'Latin → Georgia Tech → Warriors and others',
      },
      {
        kicker: "NFL · Class of '00",
        name: 'Chris Canty',
        detail:
          'Two-time second-team All-ACC defensive lineman at Virginia. As a Latin senior he recorded 89 tackles and 7 sacks leading the Hawks to the 1999 NCISAA title.',
        path: 'Latin → Virginia → NFL',
      },
      {
        kicker: 'LPGA Tour',
        name: 'Kathy Baker Guadagnino',
        detail:
          'Professional golfer on the LPGA Tour and a 2018 inductee into the Charlotte Latin Athletic Hall of Fame.',
        path: 'Latin → LPGA Tour',
      },
    ],
    honors: [
      {
        label: 'NC Mr. Basketball',
        text: 'Anthony Morrow won it as a senior in 2004, along with three All-State selections, leading Latin to back-to-back state titles while averaging 22.4 points, 9.8 rebounds and 3.1 assists.',
        tag: 'Statewide',
      },
      {
        label: 'National Prep All-American',
        text: 'Spear Gorelick earned wrestling All-American honors at the 2025 National Prep Tournament. Three Hawks — Davis Jones, Liam McConaughy and Banks Cutter — each won three consecutive individual NCISAA state titles, from 2024 to 2026.',
        tag: 'National',
      },
      {
        label: 'Coach of the Year honors',
        text: 'David Paige was named 2026 NCISAA Wrestling Coach of the Year, the first from the association. Chris Berger has won Charlotte Observer Boys’ Golf Coach of the Year four consecutive years through 2026.',
        tag: 'Statewide + national',
      },
      {
        label: 'Wells Fargo Cups',
        text: 'Eighteen NCISAA Wells Fargo Cups for overall program excellence, most recently in 2019.',
        tag: 'Program-wide',
      },
      {
        label: 'Athletic Hall of Fame',
        text: 'Established 2014. Inductees include Daniel Jones and Claudia Dickey (2024), Chris Canty (2022), coaches Larry McNulty and Suzie Pignetti (2020), and Anthony Morrow in the inaugural class.',
        tag: 'School culture signal',
        tagStyle: 'outline',
      },
    ],
    sources: [
      { label: 'clshawks.com — Hall of Fame', url: 'https://clshawks.com/honors/hall-of-fame' },
      { label: 'clshawks.com — Anthony Morrow', url: 'https://clshawks.com/honors/hall-of-fame/anthony-morrow/23' },
      {
        label: 'Wikipedia — Daniel Jones',
        url: 'https://en.wikipedia.org/wiki/Daniel_Jones_(American_football)',
      },
    ],
  },

  /* --------------------------------------------------------- 1f coaching -- */
  coaching: {
    headline:
      'A ten-year NFL fullback on the football staff and a 32-year Latin lifer running two varsity programs.',
    subhead:
      'Athletic Director: David Gatoux, in the role since 2012 and current president of the CISAA.',
    featured: [
      {
        kicker: 'The pedigree hire · Associate Head Football Coach, since 2023',
        name: 'Brad Hoover',
        stats: [
          { value: '10 yrs', label: 'NFL fullback, Carolina Panthers' },
          { value: '2000–10', label: 'his full professional playing career' },
          { value: '2015–20', label: 'head of program at Cannon School' },
        ],
        detail:
          'One of the most recognizable former professional athletes coaching in Charlotte-area high school sports. Hoover played a full decade in the NFL for the Panthers. He then led Cannon School’s program for six years before joining Latin in 2023. He also serves as Middle School baseball head coach and a PE teacher. That puts a former pro in the daily life of the school, not just a name on the staff list.',
      },
      {
        kicker: 'The continuity anchor · Basketball & Golf, since 1994',
        name: 'Chris Berger',
        stats: [
          { value: '32 yrs', label: 'at Charlotte Latin — and a Latin alum' },
          { value: '4', label: 'straight NCISAA boys golf titles, 2023–26' },
          { value: '4×', label: 'Observer Boys’ Golf Coach of the Year' },
        ],
        detail:
          'A Latin graduate who was All-Conference and All-State as a student and played at Queens University. In 1994 he returned to Latin as Jerry Faulkner’s varsity assistant. He ran JV for a decade before taking over boys basketball in 2009 and golf in 2014. He now heads two varsity programs and serves as Assistant AD for Equipment and Grounds. That makes an unbroken coaching line from Faulkner’s 515–157 era to today.',
      },
    ],
    tenure: [
      { name: 'Eric Smith', role: 'Middle School AD — girls basketball 1995–2005', width: 1, since: 'since 1993' },
      { name: 'Chris Berger', role: 'Boys Basketball · Boys Golf', width: 0.97, since: 'since 1994' },
      { name: 'Tim Kelly', role: 'Girls Golf · Asst. AD Sports Medicine', width: 0.58, since: 'since 2007' },
      { name: 'David Gatoux', role: 'Director of Athletics', width: 0.42, since: 'since 2012' },
      { name: 'David Paige', role: 'Wrestling · Director of S&C', width: 0.3, since: 'head coach 2016' },
      { name: 'Angel Trimble', role: 'Swimming · Asst. AD Sports Information', width: 0.3, since: 'since 2016' },
      { name: 'Caitlin Peters', role: 'Volleyball — 29–2 in 2025–26', width: 0.24, since: 'since 2018' },
      { name: 'Drew Dayton', role: 'Football', width: 0.09, since: 'head coach 2023' },
      { name: 'Giavonni Mack', role: 'Girls Basketball', width: 0.06, since: 'head coach 2024' },
    ],
    worthKnowing:
      'Latin’s strength & conditioning department is four people deep, and every one of them also runs a varsity program: Paige (wrestling) · Mack (girls basketball) · Peters (volleyball) · Dayton (football). So the same coaches who run the teams also deliver the strength training. Volleyball coach Caitlin Peters played twelve years professionally and finished her final season left-handed after shoulder injuries. Girls basketball coach Giavonni Mack played professionally in Istanbul.',
    sources: [
      { label: 'charlottelatin.org — Meet the Staff', url: STAFF },
      { label: 'clshawks.com — About Athletics', url: 'https://clshawks.com/sports/2024/10/16/about.aspx' },
      { label: 'clshawks.com — Brad Hoover', url: 'https://clshawks.com/staff-directory/brad-hoover/162' },
      { label: 'clshawks.com — Larry McNulty (HOF)', url: 'https://clshawks.com/honors/hall-of-fame/coach-larry-mcnulty/13' },
    ],
  },

  /* ------------------------------------------------------- 1g facilities -- */
  facilities: {
    headline:
      'A 128-acre campus with three gymnasiums, nine tennis courts and seven playing fields.',
    subhead:
      'Three certified athletic trainers and two treatment centers, run in-house rather than through a hospital system.',
    photos: [
      {
        src: '/facilities/charlotte-latin-patten-stadium.jpg',
        name: 'Patten Stadium',
        meta: '1,450 seats, 1974',
        caption:
          'Football and soccer field with an all-weather outdoor track, named for longtime coach and Dean of Students Bob Patten',
        credit: 'Photo: Charlotte Latin School',
      },
      {
        src: '/facilities/charlotte-latin-beck-sac.jpg',
        name: 'Beck Student Activities Center',
        meta: '50,000 sq ft, 2001',
        caption: 'Arena, indoor track, wrestling room, coaches’ offices and training facilities',
        credit: 'Photo: Charlotte Latin School',
      },
      {
        src: '/facilities/charlotte-latin-strength-center.jpg',
        name: 'Strength Center',
        caption: 'Dedicated weight-training facility, staffed by four coaches who each also run a varsity program',
        credit: 'Photo: Charlotte Latin School',
      },
    ],
    venues: [
      { name: 'Belk Gymnasium', detail: 'the original 1973 gym; three gyms on campus' },
      { name: 'Olympic Pool (SwimMAC)', detail: '50m × 25yd — owned by SwimMAC, not the school' },
      { name: 'Tennis Center', detail: 'nine courts' },
      { name: 'Playing fields', detail: 'seven fields, three of them turf' },
      { name: 'Fitness Center', detail: 'cardio, strength and rehabilitation' },
      { name: 'Cross Country Trail', detail: 'on-campus course, South Campus' },
      { name: 'Baseball & Softball Fields', detail: 'dedicated, with a coaches’ pavilion' },
    ],
    broadcast:
      'Events stream on BoxCast and the NFHS Network, both home and away, with student broadcasters providing live commentary alongside media-production staff. Ticketing runs through GoFan. Angel Trimble serves as Assistant AD for Sports Information — and as head swimming coach.',
    care: [
      {
        label: 'Athletic trainers',
        text: '3 certified — Andy Russo (head, joined 2024, from College of Charleston), Kristin Edwards, and Cheri Pratt, at Latin since 2001',
      },
      {
        label: 'Treatment centers',
        text: 'Two sports-medicine treatment centers on campus, plus an athletic training room in the Beck SAC',
      },
      {
        label: 'Team physician',
        text: 'The school does not publish a hospital partner, such as Atrium or Novant. Care appears to be run in-house, though the school does not say so',
      },
      {
        label: 'S&C staff',
        text: '4 coaches led by David Paige, a certified S&C coach who also heads wrestling',
      },
      {
        label: 'Concussion protocol',
        text: 'The school does not publish a policy document, so it is worth asking about',
      },
    ],
    careNote:
      'Worth asking about on a tour: Latin publishes no team doctor, hospital partner or concussion protocol. The pool is also owned and run by SwimMAC Carolina, a third-party club, not the school.',
    sources: [
      {
        label: 'charlottelatin.org — Athletics Facilities',
        url: 'https://www.charlottelatin.org/athletics/athletics-facilities',
      },
      { label: 'charlottelatin.org — Meet the Staff', url: STAFF },
      { label: 'clshawks.com — Game streaming', url: 'https://clshawks.com/sports/2022/11/3/game-streaming.aspx' },
    ],
  },

  /* 1h National Stage & NIL — intentionally omitted. No national team ranking
     exists for any Latin program in any sport or year, no out-of-state
     non-conference schedule is published, and no named Latin athlete NIL deal
     appears in public sources. Latin's genuine national credential is
     individual (National Prep wrestling), carried on 1d and 1e instead. */
}
