// Charlotte Christian School — Sports research area.
//
// Every figure is traceable to
// source-material/sports/charlotte-christian/Charlotte Christian - Sports - Redesign Research 2026.md.
// The Wells Fargo Cup card and the boys track and boys basketball corrections in
// the Winning Record card trace to
// source-material/sports/charlotte-christian/Charlotte Christian - Sports - Wells Fargo Cup Standings 2020-2026.md.
//
// SEVEN of eight cards render. `national` (1h) is deliberately omitted: no
// MaxPreps/ESPN/SBLive NATIONAL team ranking was found for any Charlotte
// Christian program in 2024–2026 (the school's best documented placement is
// #19 in NORTH CAROLINA), and no named athlete NIL deal is publicly disclosed.
// The school's national profile rests on its alumni — Stephen Curry above all —
// which the Honors card carries. A National Stage card would imply a current
// national team standing the evidence does not support.

import type { SportsProgram } from '../sportsProgram.ts'

const ACCOLADES = 'https://www.charlottechristian.com/athletics/knights-accolades'
const CHAMPS_26 =
  'https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/'
const CUP_BASE = 'https://www.ncisaa.org/recognition/wells-fargo-cup/'
const ARCHIVE = 'https://archives.ncisaa.org/index.php?sport='

export const charlotteChristian: SportsProgram = {
  /* ---------------------------------------------------------- 1a offered -- */
  offered: {
    headline:
      '22 sports and more than 50 teams, with over 80% of students in grades 7–12 playing.',
    subhead:
      'Forty-six state championships across seven different sports on the school’s own list — a record concentrated heavily in baseball and football.',
    stats: [
      { value: '22', label: 'sports for boys and girls' },
      { value: '50+', label: 'teams across V · JV · MS' },
      { value: '80%+', label: 'of grades 7–12 participate' },
      // 46 = the Knights Accolades list, year by year (baseball 18, football 9,
      // basketball 7, track 4, softball 3, cross country 3, dance 2). The same
      // page's sentence says 42 and Mission & History says 44; neither matches
      // the itemized list, which is the only one a parent can check title by
      // title (re-read 2026-12-16, plan addschoolglancecc).
      { value: '46', label: 'state titles in 7 sports' },
    ],
    seasons: [
      {
        name: 'Fall',
        note: '6 varsity',
        sports: [
          { name: 'Football', levels: ['V', 'JV', 'MS'] },
          { name: 'Volleyball (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Tennis (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Soccer (Boys)', levels: ['V', 'MS'] },
          { name: 'Cross Country (B & G)', levels: ['V', 'MS'] },
          { name: 'Cheerleading', levels: ['V', 'MS'] },
        ],
      },
      {
        name: 'Winter',
        note: '6 varsity',
        sports: [
          { name: 'Basketball (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Basketball (Girls)', levels: ['V', 'MS'] },
          { name: 'Wrestling', levels: ['V', 'MS'] },
          { name: 'Swimming (B & G)', levels: ['V', 'MS'] },
          { name: 'Indoor Track & Field', levels: ['V'] },
          { name: 'Dance', levels: ['V'] },
        ],
      },
      {
        name: 'Spring',
        note: '8 varsity',
        sports: [
          { name: 'Baseball', levels: ['V', 'JV', 'MS'] },
          { name: 'Tennis (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Softball', levels: ['V', 'MS'] },
          { name: 'Lacrosse (Boys)', levels: ['V', 'MS'] },
          { name: 'Lacrosse (Girls)', levels: ['V', 'MS'] },
          { name: 'Soccer (Girls)', levels: ['V', 'MS'] },
          { name: 'Golf (Boys)', levels: ['V', 'MS'] },
          { name: 'Track & Field (B & G)', levels: ['V', 'MS'] },
        ],
      },
    ],
    footnote:
      'The 50+ teams figure is the school’s; the chips below list the 44 it names. The school’s published figure of 22 sports counts the boys’ and girls’ versions of a sport separately. The figure includes girls’ golf, which the school’s teams page does not list right now. Charlotte Christian competes in NCISAA 4A and the CISAA. Its Head of School, Barry Giller, is president of the NCISAA Board of Directors.',
    sources: [
      { label: 'charlottechristian.com — Knights Accolades', url: ACCOLADES },
      { label: 'charlottechristian.com — Teams & Schedules', url: 'https://www.charlottechristian.com/athletics/teams' },
    ],
  },

  /* -------------------------------------------------------------- 1b cup -- */
  cup: {
    pointSources: [
      { sport: 'baseball', gender: 'boys', season: 'spring', titleYears: [2021, 2022, 2026] },
      { sport: 'softball', gender: 'girls', season: 'spring', titleYears: [2021, 2022, 2025], runnerUpYears: [2023] },
      { sport: 'football11', gender: 'boys', season: 'fall', titleYears: [2020], runnerUpYears: [2022, 2025] },
      { sport: 'trackField', gender: 'boys', season: 'spring', titleYears: [2025], runnerUpYears: [2026] },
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
      { label: 'NCISAA baseball bracket, 2025–26', url: `${ARCHIVE}1&years=2025-2026` },
      { label: 'NCISAA softball bracket, 2024–25', url: `${ARCHIVE}21&years=2024-2025` },
      { label: 'NCISAA football bracket, 2025–26', url: `${ARCHIVE}31&years=2025-2026` },
      { label: 'NCISAA boys basketball bracket, 2025–26', url: `${ARCHIVE}13&years=2025-2026` },
      { label: 'NCISAA 2025 track Division I results', url: 'https://admin.ncisaa.org/uploads/Docs/NCISAA%20D1%20Final%20Results.pdf' },
      { label: 'NCISAA 2026 track Division I results', url: 'http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Division_1_Track_and_Field_Championships/' },
      { label: 'Charlotte Observer — 2020 football final', url: 'https://www.yahoo.com/news/dynasty-charlotte-christian-wins-4th-021432542.html' },
      { label: 'charlottechristian.com — Knights Accolades', url: ACCOLADES },
    ],
  },

  /* ----------------------------------------------------------- 1c record -- */
  record: {
    headline:
      'Eighteen baseball state championships, capped by a 28–7 title run in 2026.',
    subhead:
      'Football supplies the second pillar with nine titles, though Providence Day ended the Knights’ season in 2023, 2024 and 2025.',
    seasonLabels: ["'23–24", "'24–25", "'25–26"],
    rows: [
      {
        program: 'Baseball',
        cells: [
          { result: 'NONE' },
          { result: 'NONE' },
          { result: 'STATE', record: '28–7' },
        ],
        note: '18th baseball title; beat Metrolina Christian in the series',
      },
      {
        program: 'Football',
        cells: [
          { result: 'NONE', record: '8–4' },
          { result: 'NONE', record: '7–4' },
          { result: 'RUNNER-UP', record: '7–6' },
        ],
        note: 'Lost the final 6–42 to Providence Day; beat Rabun Gap in the semi',
      },
      {
        program: 'Softball',
        cells: [
          { result: 'NONE' },
          { result: 'STATE', record: '16–6' },
          { result: 'NONE', record: '9–9' },
        ],
        note: 'Swept Charlotte Latin for the 2025 D1 title',
      },
      {
        program: 'Boys Track & Field',
        cells: [
          { result: 'NONE' },
          { result: 'STATE', record: '121 pts' },
          { result: 'RUNNER-UP', record: '87 pts' },
        ],
        note: 'Tied Cary Academy for second behind Christ School in 2026',
      },
      {
        program: 'Wrestling',
        cells: [
          { result: 'NONE' },
          { result: 'NONE' },
          { result: 'RUNNER-UP', record: '199.5 pts' },
        ],
        note: 'Best finish in program history; Max McNeer won at 175 lbs',
      },
      {
        program: 'Boys Basketball',
        cells: [
          { result: 'NONE' },
          { result: 'NONE', record: '7–20' },
          { result: 'NONE', record: '17–14' },
        ],
        note: 'First-round exit in 2026 after a 10-win improvement',
      },
    ],
    didNotWin:
      'In 2025–26: football, girls soccer, girls lacrosse and girls swimming (Providence Day) · boys basketball (Forsyth Country Day) · girls basketball (Cannon) · softball (Covenant Day) · wrestling and both golf titles (Charlotte Latin) · girls tennis and field hockey (Charlotte Country Day) · volleyball (North Raleigh Christian) · boys soccer and both boys distance titles (Christ School) · boys lacrosse, boys tennis and girls track (Durham Academy).',
    // Last three complete seasons, 2023–24 to 2025–26, for every sport (user, 2026-12-06,
    // plan consistency7); ties count half. The school's own published figure wins where
    // it has one; otherwise MaxPreps. Sources per bar below; records in source-material.
    bars: [
      // 22-8 + 26-6 + 28-7 (MaxPreps).
      { program: 'Baseball', record: '76–21', pct: 0.784, period: { from: '2023–24', to: '2025–26' } },
      // 8-4 + 7-4 + 7-6 (card cells).
      { program: 'Football', record: '22–14', pct: 0.611, period: { from: '2023–24', to: '2025–26' } },
      // 9-8 + 16-6 + 9-9 (MaxPreps = card cells).
      { program: 'Softball', record: '34–23', pct: 0.596, period: { from: '2023–24', to: '2025–26' } },
      // 5-23 + 7-20 + 17-14 (MaxPreps = card cells).
      { program: 'Boys Basketball', record: '29–57', pct: 0.337, period: { from: '2023–24', to: '2025–26' } },
    ],
    seasonDetail: [
      {
        program: 'Baseball',
        text: 'The 2026 NCISAA 4A championship over Metrolina Christian was the program’s 18th state title, and the school lists 46 team state titles in all. Head coach Reid Fronk is a 2004 Charlotte Christian graduate who played in the Tampa Bay Rays organization.',
      },
      {
        program: 'Football',
        text: 'Providence Day ended the Knights’ season three years running, 2023–25: playoff losses in 2023 and 2024, then the 2025 state final, 42–6. The run to that final included a 55–48 win over Rabun Gap-Nacoochee, the Georgia program that had beaten Providence Day for the 2024 title.',
      },
      {
        program: 'Wrestling',
        text: '2026 produced the best team finish in program history — runner-up with 199.5 points — with Max McNeer winning the 175 lb state title and three more Knights placing.',
      },
    ],
    sources: [
      { label: 'HighSchoolOT — 2025–26 NCISAA champions', url: CHAMPS_26 },
      {
        label: '2026 baseball championship',
        url: 'https://www.highschoolot.com/story/charlotte-christian-rallies-to-take-ncisaa-4a-baseball-championship-over-metrolina-christian/22358717/',
      },
      {
        label: '2025 football final',
        url: 'https://www.highschoolot.com/story/back-on-top-providence-day-reclaims-division-i-state-title-with-win-over-rival-charlotte-christian/22257301/',
      },
      {
        label: '2025 softball championship',
        url: 'https://www.highschoolot.com/story/charlotte-christian-sweeps-charlotte-latin-in-ncisaa-d1-softball-championship-series/22010718/',
      },
      { label: 'MaxPreps — Charlotte Christian baseball history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-christian-knights/baseball/history/' },
      { label: 'MaxPreps — Charlotte Christian softball history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-christian-knights/softball/history/' },
      { label: 'MaxPreps — Charlotte Christian boys basketball history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-christian-knights/basketball/history/' },
    ],
  },

  /* --------------------------------------------------------- 1d pipeline -- */
  pipeline: {
    headline:
      '48 college commitments across the classes of 2024, 2025 and 2026, 36 of them Division I and 11 Power 4.',
    subhead:
      'More than 100 Division I signees across the 2014–2025 classes.',
    funnel: [
      {
        label: 'Committed to college athletics',
        hint: '(all divisions, 2024–26)',
        derive: 'all',
        width: 1,
        shade: 'pale',
      },
      { label: 'NCAA Division I', hint: '(any conference)', derive: 'd1', width: 0.75, shade: 'mid' },
      {
        label: 'Power 4',
        hint: '(SEC · Big Ten · ACC · Big 12, plus Notre Dame)',
        derive: 'p4',
        width: 0.23,
        shade: 'full',
      },
    ],
    funnelNote:
      'The classes of 2024 and 2025 come from the school’s published "Knights in College" roster. That list does not yet include the Class of 2026, which is confirmed on the colleges’ own rosters and in the school’s announcements. At 75%, the Division I share of commitments is unusually high.',
    sportBars: [
      { sport: 'Football', match: ['Football'] },
      { sport: 'Baseball', match: ['Baseball'] },
      { sport: 'Track & Field', match: ['Track & Field'] },
      { sport: 'Softball', match: ['Softball'] },
      { sport: 'Wrestling', match: ['Wrestling'] },
      { sport: 'Lacrosse', match: ['Lacrosse'] },
      { sport: 'Other', match: 'other' },
    ],
    realityCheck:
      'Football is the biggest source of college commits, with sixteen Division I commits in the Classes of 2024–26. Among them are Jamal Rule to Nebraska and two service-academy signees: Henry Hulbert to Army and Vincent Rosen to Air Force. Football also has six of the eleven Power 4 signees. The other five come from five sports: baseball, wrestling, softball, lacrosse and track. Charlotte Christian sends athletes to college from many sports, not mostly from one.',
    rankedRecruits:
      'Bryce Young (’24, Notre Dame) was the No. 73 national recruit in the 247Sports Composite. Jamal Rule (’26, Nebraska) was the No. 31 prospect in North Carolina. The opposite case is the most useful one. Stephen Curry left in 2006 with no major-conference scholarship offer and 31 point guards ranked ahead of him. Virginia Tech, the college his father attended, offered him only a walk-on spot.',
    roster: [
      // Class of 2026
      { cls: "'26", name: 'Jamal Rule', sport: 'Football', college: 'Nebraska', conf: 'Big Ten', level: 'P4',
        rank247: { national: 835, state: 31, url: 'https://247sports.com/player/jamal-rule-46147357/high-school-309039/' } },
      { cls: "'26", name: 'Henry Hulbert', sport: 'Football', college: 'Army', conf: 'American', level: 'D1' },
      { cls: "'26", name: 'Vincent Rosen', sport: 'Football', college: 'Air Force', conf: 'Mountain West', level: 'D1' },
      { cls: "'26", name: 'Daniel Phillips', sport: 'Football', college: 'Charlotte', conf: 'American', level: 'D1' },
      { cls: "'26", name: 'Cohen Kilgannon', sport: 'Football', college: 'Elon', conf: 'CAA', level: 'D1' },
      { cls: "'26", name: 'Ryder Kilgannon', sport: 'Football', college: 'Elon', conf: 'CAA', level: 'D1' },
      { cls: "'26", name: 'Russ Berger', sport: 'Baseball', college: 'Columbia', conf: 'Ivy', level: 'D1' },
      { cls: "'26", name: 'Jack Beard', sport: 'Baseball', college: 'Gardner-Webb', conf: 'Big South', level: 'D1' },
      { cls: "'26", name: 'Morgan Banks', sport: 'Softball', college: 'Queens (Charlotte)', conf: 'ASUN', level: 'D1' },
      { cls: "'26", name: 'Tate Estep', sport: 'Football', college: 'Barton', conf: 'Conference Carolinas', level: 'D2' },
      { cls: "'25", name: 'Evan Boykin', sport: 'Track & Field', college: 'Kentucky', conf: 'SEC', level: 'P4' },
      { cls: "'25", name: 'Anna Hinde', sport: 'Softball', college: 'Florida State', conf: 'ACC', level: 'P4' },
      { cls: "'25", name: 'Grant Nicholson', sport: 'Baseball', college: 'Wake Forest', conf: 'ACC', level: 'P4' },
      { cls: "'25", name: 'Beckett Vance', sport: 'Lacrosse', college: 'Penn State', conf: 'Big Ten', level: 'P4' },
      { cls: "'25", name: 'Cohen Bettencourt', sport: 'Baseball', college: 'High Point', conf: 'Big South', level: 'D1' },
      { cls: "'25", name: 'Aron Boykin', sport: 'Track & Field', college: 'Alabama A&M', conf: 'SWAC', level: 'D1' },
      { cls: "'25", name: 'Nina Dominique', sport: 'Track & Field', college: 'James Madison', conf: 'Sun Belt', level: 'D1' },
      { cls: "'25", name: 'Owen Farrell', sport: 'Football', college: 'Charleston Southern', conf: 'Big South', level: 'D1' },
      { cls: "'25", name: 'Corban Hall', sport: 'Football', college: 'Dartmouth', conf: 'Ivy', level: 'D1' },
      { cls: "'25", name: 'Sophia Harris', sport: 'Tennis', college: 'Fairfield', conf: 'MAAC', level: 'D1' },
      { cls: "'25", name: 'Brandon Hettwer', sport: 'Football', college: 'Marshall', conf: 'Sun Belt', level: 'D1' },
      { cls: "'25", name: 'Kelsey Mayers', sport: 'Swimming', college: 'New Hampshire', conf: 'America East', level: 'D1' },
      { cls: "'25", name: 'MadisonRae Noble', sport: 'Track & Field', college: 'North Carolina A&T', conf: 'CAA', level: 'D1' },
      { cls: "'25", name: 'Caroline Noonan', sport: 'Volleyball', college: 'College of Charleston', conf: 'CAA', level: 'D1' },
      { cls: "'25", name: 'Alexander Paschall', sport: 'Golf', college: 'Davidson', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'25", name: 'Alesia Sylverain', sport: 'Track & Field', college: 'Johnson C. Smith', conf: 'CIAA', level: 'D2' },
      { cls: "'25", name: 'Wade Thompson', sport: 'Baseball', college: 'Wingate', conf: 'SAC', level: 'D2' },
      { cls: "'25", name: 'Stokes Greene', sport: 'Golf', college: 'Queens (Charlotte)', conf: 'ASUN', level: 'D1' },
      { cls: "'25", name: 'Andrew Boythe', sport: 'Boys Soccer', college: 'Cedarville', conf: 'G-MAC', level: 'D2' },
      { cls: "'25", name: 'Nick Dunkley', sport: 'Soccer & Track', college: 'Christopher Newport', conf: 'C2C', level: 'D3' },
      { cls: "'25", name: 'Griffin Fox', sport: 'Lacrosse', college: 'Grove City', conf: 'PAC', level: 'D3' },
      { cls: "'24", name: 'Ryan Henley', sport: 'Football', college: 'Wake Forest', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Zach Zinger', sport: 'Football', college: 'Wake Forest', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Tre Wilfong', sport: 'Wrestling', college: 'NC State', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Tripp Woody', sport: 'Football', college: 'Iowa', conf: 'Big Ten', level: 'P4',
        rank247: { state: 67, url: 'https://247sports.com/player/tripp-woody-46146089/' } },
      { cls: "'24", name: 'Micah Gilbert', sport: 'Football', college: 'Notre Dame', conf: 'FBS Ind.', level: 'P4',
        rank247: { national: 245, state: 8, url: 'https://247sports.com/player/micah-gilbert-46128048/' } },
      { cls: "'24", name: 'Bryce Young', sport: 'Football', college: 'Notre Dame', conf: 'FBS Ind.', level: 'P4',
        rank247: { national: 73, state: 2, url: 'https://247sports.com/player/bryce-young-46130942/' } },
      { cls: "'24", name: 'Drew Beard', sport: 'Baseball', college: 'James Madison', conf: 'Sun Belt', level: 'D1' },
      { cls: "'24", name: 'Nic Harris', sport: 'Baseball', college: 'Elon', conf: 'CAA', level: 'D1' },
      { cls: "'24", name: 'Gavin Major', sport: 'Football', college: 'Wofford', conf: 'Southern', level: 'D1' },
      { cls: "'24", name: 'Christian Vann', sport: 'Football', college: 'Gardner-Webb', conf: 'Big South', level: 'D1' },
      { cls: "'24", name: 'Olivia Dawson', sport: 'Track & Field', college: 'UNC-Greensboro', conf: 'Southern', level: 'D1' },
      { cls: "'24", name: 'Cross Killen', sport: 'Football', college: 'Limestone', conf: 'SAC', level: 'D2' },
      { cls: "'24", name: 'Sophia Fair', sport: 'Lacrosse', college: 'Anderson (SC)', conf: 'SAC', level: 'D2' },
      { cls: "'24", name: 'Kayla Lee', sport: 'Girls Basketball', college: 'Roanoke', conf: 'ODAC', level: 'D3' },
      { cls: "'24", name: 'Thomas McNally', sport: 'Golf', college: 'Guilford', conf: 'ODAC', level: 'D3' },
      { cls: "'24", name: 'Connor Natwick', sport: 'Golf', college: 'Sewanee', conf: 'SAA', level: 'D3' },
      { cls: "'24", name: 'Oliver Tobin', sport: 'Golf', college: 'Hampden-Sydney', conf: 'ODAC', level: 'D3' },
      // Class of 2027 — public commitments, verbal or signed; not in the funnel or the window Compare rows
      { cls: "'27", name: 'Will Parrish', sport: 'Baseball', college: 'NC State', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'Matty Carroll', sport: 'Baseball', college: 'Maryland', conf: 'Big Ten', level: 'P4' },
      { cls: "'27", name: 'Clete Saylor', sport: 'Track & Field', college: 'Boston College', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'Jake Ciampi', sport: 'Baseball', college: 'UNC Asheville', conf: 'Big South', level: 'D1' },
      { cls: "'27", name: 'Austin Bradway', sport: 'Boys Basketball', college: 'Queens (Charlotte)', conf: 'ASUN', level: 'D1' },
      { cls: "'27", name: 'Anthony Barrino', sport: 'Football', college: 'Wofford', conf: 'Southern', level: 'D1' },
      { cls: "'27", name: 'Corbin Corum', sport: 'Lacrosse', college: 'Pace', conf: 'NE10', level: 'D2' },
      { cls: "'27", name: 'Sydney Fox', sport: 'Lacrosse', college: 'Palm Beach Atlantic', conf: 'SSC', level: 'D2' },
      { cls: "'27", name: 'Silas Jackson', sport: 'Boys Basketball', college: 'Grove City', conf: 'PAC', level: 'D3' },
      { cls: "'27", name: 'Landry Struble', sport: 'Lacrosse', college: 'Washington & Lee', conf: 'ODAC', level: 'D3' },
      { cls: "'27", name: 'Chase Covey', sport: 'Lacrosse', college: 'Grove City', conf: 'PAC', level: 'D3' },
    ],
    rosterNote:
      'The school’s published commitment list runs through the Class of 2025. The Class of 2026 rows are confirmed on the colleges’ own rosters and in the school’s announcements. This site added the level labels and conferences from each college’s NCAA status. The Class of 2027 rows are current seniors with a public commitment, verbal or signed. These rows are not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the class graduates. They are counted in Current seniors committed.',
    sources: [
      { label: 'charlottechristian.com — Knights in College', url: ACCOLADES },
      {
        label: '247Sports Composite — 2026 North Carolina football rankings',
        url: 'https://247sports.com/season/2026-football/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC',
      },
      {
        label: '247Sports Composite — 2024 North Carolina football rankings',
        url: 'https://247sports.com/season/2024-football/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC',
      },
      { label: 'Prep Baseball Report — North Carolina Class of 2027 rankings (Parrish)', url: 'https://www.prepbaseballreport.com/rankings/NC/North-Carolina-class-of-2027' },
      { label: 'NCSA — Will Parrish ’27 recruiting profile', url: 'https://www.ncsasports.org/baseball-recruiting/north-carolina/charlotte/charlotte-christian-school/will-parrish4' },
      { label: 'charlottechristian.com — West Point and Air Force Academy bound, Class of 2026', url: 'https://www.charlottechristian.com/post-details/~board/knights-headlines/post/west-point-and-air-force-academy-bound-graduates-from-the-class-of-2026' },
      { label: 'HighSchoolOT — North Carolina recruiting trackers', url: 'https://www.highschoolot.com/story/recruiting-tracker-see-where-nc-s-high-school-athletes-are-committed-to-play/21296096/' },
      { label: 'Prep Baseball Report — 2026 HS Preview, Region 6', url: 'https://www.prepbaseball.com/news/NC/2026-hs-preview--region-6' },
      { label: 'Gardner-Webb — baseball adds nine (Jack Beard)', url: 'https://gwusports.com/news/2025/11/14/gardner-webb-baseball-announces-the-addition-of-nine-athletes' },
      { label: 'Nebraska — football roster (Jamal Rule)', url: 'https://huskers.com/sports/football/roster' },
      { label: 'Elon — 2026 football roster (Cohen and Ryder Kilgannon)', url: 'https://elonphoenix.com/sports/football/roster/2026' },
      { label: 'Charlotte Christian on Instagram — Will Parrish signs with NC State', url: 'https://www.instagram.com/p/DfsERHutp0e/' },
      { label: 'Charlotte Christian on Instagram — Matty Carroll signs with Maryland', url: 'https://www.instagram.com/p/DfsDiZGMdXP/' },
      { label: 'Charlotte Christian on Instagram — Jake Ciampi signs with UNC Asheville', url: 'https://www.instagram.com/p/DfsEHnCBBzy/' },
      { label: 'Charlotte Christian on Instagram — Austin Bradway signs with Queens', url: 'https://www.instagram.com/p/DfsEbTRBRSk/' },
      { label: 'Charlotte Christian on Instagram — Silas Jackson signs with Grove City', url: 'https://www.instagram.com/p/DfsEo5sORYR/' },
      { label: 'Charlotte Christian on Instagram — Corbin Corum signs with Pace', url: 'https://www.instagram.com/p/DfsE45GvUNH/' },
      { label: 'Charlotte Christian on Instagram — Clete Saylor signs with Boston College', url: 'https://www.instagram.com/p/DfsFFQQhwiB/' },
      { label: 'Charlotte Christian football on Instagram — Anthony Barrino signs with Wofford', url: 'https://www.instagram.com/p/DgdJFBNubwu/' },
      { label: 'Team 91 Charlotte — Class of 2027 commitments (Struble, Covey)', url: 'https://charlotte.team91lacrosse.com/commitments/' },
      { label: 'LaxNumbers — Charlotte Christian boys lacrosse recruits, 2027 (Corum, Struble, Covey)', url: 'https://www.laxnumbers.com/team_info.php?y=2027&t=12770&s=2' },
      { label: 'Charlotte Style — Class of 2027 commitments (Fox)', url: 'https://www.stylelacrosse.com/commitments' },
      { label: 'LaxNumbers — women’s recruits, 2027 (Fox)', url: 'https://www.laxnumbers.com/recruits.php' },
    ],
  },

  /* ----------------------------------------------------------- 1e honors -- */
  honors: {
    headline:
      'Stephen Curry — four-time NBA champion, two-time MVP and the league’s all-time three-point leader — leads a ledger of 35 professional alumni.',
    subhead:
      'Charlotte Christian retired his No. 20 in the same small gym where he played, on January 24, 2017.',
    pros: [
      {
        kicker: "NBA · Class of '06",
        name: 'Stephen Curry',
        detail:
          'A 4× NBA champion, 2× MVP (the first unanimous winner) and 12× All-Star. He is the NBA’s all-time three-point leader and a 2024 Olympic gold medalist. He left Charlotte Christian as its all-time leading scorer with no major-conference offer.',
        path: 'CCS → Davidson → Golden State Warriors',
      },
      {
        kicker: "NFL · Class of '14",
        name: 'Garrett Bradbury',
        detail:
          'First-round pick, 18th overall in 2019, and a long-time starting NFL center after an All-American career at NC State.',
        path: 'CCS → NC State → Minnesota Vikings',
      },
      {
        kicker: "MLB · Class of '03",
        name: 'Daniel Bard',
        detail:
          'Major League reliever for the Red Sox and Rockies, and the 2003 NC Gatorade Player of the Year in baseball. His brother Luke ’09 also reached the majors.',
        path: 'CCS → North Carolina → Red Sox / Rockies',
      },
      {
        kicker: "NBA · Class of '08",
        name: 'Seth Curry',
        detail:
          'A decade-plus NBA guard and one of the league’s most accurate three-point shooters, now with the Charlotte Hornets.',
        path: 'CCS → Duke → NBA',
      },
    ],
    honors: [
      {
        label: 'Gatorade Players of the Year',
        text: 'Two confirmed — Daniel Bard (baseball, 2003) and Clint Irwin (boys soccer, 2006). Irwin went on to a long MLS goalkeeping career.',
        tag: 'Statewide, 1 per sport',
      },
      {
        label: 'Retired jersey',
        text: 'Stephen Curry’s No. 20 was retired on January 24, 2017 in the Lamb/Johnson Gymnasium during a game against Covenant Day; Davidson renamed its student section for him the same day.',
        tag: 'National top-tier',
      },
      {
        label: 'Strength of America Award',
        text: 'The Athletic Performance program is a four-time NSCA Strength of America Award recipient and has produced more than ten Strength & Conditioning All-Americans since 2022.',
        tag: 'National',
      },
      {
        label: '2026 all-state selections',
        text: 'Ten Knights earned NCISAA all-state honors across baseball (four), boys and girls lacrosse, girls soccer, softball and boys tennis. Max McNeer won the 175 lb state wrestling title.',
        tag: 'Statewide',
      },
      {
        label: 'Coaching honors',
        text: 'Jason Estep won NCSAA Coach of the Year twice and multiple Carolina Panthers Coach of the Week awards across a 138–42 run; the stadium field now bears his name.',
        tag: 'League level',
        tagStyle: 'outline',
      },
    ],
    sources: [
      { label: 'charlottechristian.com — Knights in Pros', url: ACCOLADES },
      { label: 'Wikipedia — Stephen Curry', url: 'https://en.wikipedia.org/wiki/Stephen_Curry' },
      {
        label: 'MaxPreps — Curry jersey retirement',
        url: 'https://www.maxpreps.com/news/Jm-4cT2SiE6sJqN-Lnk7Bw/stephen-curry-has-jersey-retired-at-charlotte-christian-high-school.htm',
      },
      {
        label: 'HighSchoolOT — every NC Gatorade POY',
        url: 'https://www.highschoolot.com/story/every-nc-gatorade-player-of-the-year-all-sports/22063756/',
      },
    ],
  },

  /* --------------------------------------------------------- 1f coaching -- */
  coaching: {
    headline:
      'Two of the best-known coaching jobs changed hands within twelve months: a 25-year basketball tenure ended, and a former NFL receiver took over football.',
    subhead:
      'Athletic Director: Andrew Ross. Head of School Barry Giller is president of the NCISAA Board of Directors.',
    featured: [
      {
        kicker: 'The pedigree hire · Football, since April 2026',
        name: 'Jammie Deese',
        stats: [
          { value: '49–21', label: 'as head coach at Forest Hills, 2020–26' },
          { value: '2,348', label: 'receiving yards at Wake Forest' },
          { value: 'D-II', label: 'national champion as a coordinator' },
        ],
        detail:
          'A Wake Forest star receiver with 184 career catches. He played professionally for the Washington Redskins and in the Arena and indoor leagues. He was offensive coordinator at West Florida for its NCAA Division II national title. Then he went 49–21 at Forest Hills, with two fourth-round playoff runs and Forest Hills’ first winning season since 2015. He was also 2025 Union County Coach of the Year. The most credentialed outside hire in the department’s recent history.',
      },
      {
        kicker: 'The tenure that just ended · Boys Basketball, 2000–2025',
        name: 'Shonn Brown',
        stats: [
          { value: '486', label: 'wins across 25 seasons' },
          { value: '10', label: 'CISAA conference championships' },
          { value: '33', label: 'players sent to college basketball' },
        ],
        detail:
          'The defining tenure in school athletic history — and it closed in April 2025. Brown coached Stephen Curry, Seth Curry and Anthony Gill, sending ten players to the professional ranks, while serving as Upper School Principal from 2017. He stepped down at 51 citing the strain of the dual role, and is now an Associate Head of School; Dr. Phil Masters is Upper School Principal. Luke Boythe, a 1998 graduate and former player who twice served as Brown’s assistant, succeeded him.',
      },
    ],
    tenure: [
      { name: 'Shonn Brown', role: 'Boys Basketball — now Associate Head of School', width: 1, since: '2000–2025' },
      { name: 'Jason Estep', role: 'Football — Estep Field is named for him', width: 0.64, since: '2007–2022' },
      { name: 'Reid Fronk', role: "Baseball — won the '26 state title", width: 0.12, since: 'since 2023' },
      { name: 'Kyle Jacksic', role: 'Director of Athletic Performance', width: 0.08, since: 'since 2024' },
      { name: 'Luke Boythe', role: 'Boys Basketball — CCS ’98 alum', width: 0.04, since: 'since 2025' },
      { name: 'Jammie Deese', role: 'Football · Director of Football Ops', width: 0.02, since: 'since 2026' },
      { name: 'Hank Suhr', role: "Softball — won the '25 state title", width: 0.12, since: 'tenure', toVerify: true },
    ],
    worthKnowing:
      'the school does not publish coach names for roughly fifteen of its sports, so this list covers only the programs with named coaches. Baseball’s Reid Fronk is a 2004 graduate who pitched in the Tampa Bay Rays organization. He then returned to win the 2026 state title. The baseball field is named for the late Greg Simmons, who built the 17-title baseball dynasty and died in 2023.',
    sources: [
      {
        label: 'HighSchoolOT — Deese hired',
        url: 'https://www.highschoolot.com/story/charlotte-christians-next-football-coach-is-former-forest-hills-leader-jammie-deese/22352416/',
      },
      {
        label: 'Charlotte Observer — Brown steps down after 25 seasons',
        url: 'https://sports.yahoo.com/article/25-seasons-nearly-500-wins-131731017.html',
      },
      {
        label: 'Charlotte Weekly — Estep Field naming',
        url: 'https://www.thecharlotteweekly.com/southcltweekly/charlotte-christian-to-name-football-field-after-former-coach/article_bdab2408-a6c3-11ef-b59a-67b14218a3fb.html',
      },
      {
        label: 'charlottechristian.com — Leadership (Associate Head of School, Upper School Principal)',
        url: 'https://www.charlottechristian.com/about/leadership',
      },
    ],
  },

  /* ------------------------------------------------------- 1g facilities -- */
  facilities: {
    headline:
      'A 53,000 sq ft athletic center broke ground in November 2025, joining a 5,400 sq ft weight room and the small gym where Stephen Curry played.',
    subhead:
      'Care is a hybrid model: two in-house athletic trainers plus a third embedded through a partnership with Atrium Health.',
    photos: [
      {
        src: '/facilities/charlotte-christian-estep-field.jpg',
        name: 'Estep Field',
        meta: 'renamed 2025',
        caption:
          'The stadium field, named for Jason Estep after his 138–42 run; resurfaced with synthetic turf and a new track',
        credit: 'Photo: Charlotte Christian School',
      },
      {
        src: '/facilities/charlotte-christian-lamb-johnson-gym.jpg',
        name: 'Lamb/Johnson Gymnasium',
        caption:
          'The gym where Stephen Curry played — cinder-block walls, limited bleachers, and his retired No. 20 on the north wall',
        credit: 'Photo: Charlotte Christian School',
      },
      {
        src: '/facilities/charlotte-christian-weight-room.jpg',
        name: 'Weight Room',
        meta: '5,400 sq ft',
        caption: 'Eight powerlift racks and Olympic platforms, periodized by season',
        credit: 'Photo: Charlotte Christian School',
      },
    ],
    venues: [
      { name: 'Saleh Athletic Center', detail: '53,000+ sq ft — broke ground Nov 2025' },
      { name: 'Guy Gymnasium', detail: '2012 expansion, double-court space' },
      { name: 'Warner Field House', detail: '7,800 sq ft — offices, locker rooms' },
      { name: 'Harvick Field House & Tennis', detail: 'opened Nov 2022; eight courts' },
      { name: 'Guy Field', detail: 'artificial turf, opened Nov 2022' },
      { name: 'Greg Simmons Baseball Field', detail: 'named for the 17-title coach' },
      { name: 'CCS Swim Center', detail: 'on-campus pool' },
      { name: 'Hitting & Pitching Facility', detail: 'indoor cages' },
    ],
    broadcast:
      'Events stream on the school’s YouTube channel, and NCISAA events also stream on the NFHS Network. Tickets are sold through HomeTown Fan. Notably, the school charges admission only for varsity football, varsity basketball and NCISAA playoff events. Every other event is free. Football uses Division I-grade wireless sideline communications.',
    care: [
      {
        label: 'Athletic trainers',
        text: '3 — Dr. Kaitlynn Seymour (head, DPT Emory, formerly head football AT at Coastal Carolina), Madison Sitton, and Victor Jurkiewicz',
      },
      {
        label: 'Hospital partnership',
        text: 'Atrium Health embeds an athletic trainer on campus during the school day and at after-school events; required forms include an Atrium request for treatment',
      },
      {
        label: 'Team physician',
        text: 'The school partners with Atrium but does not name the individual physician publicly.',
      },
      {
        label: 'Concussions',
        text: 'Evidence-based assessment, individualized rehabilitation, functional testing and physician clearance before return to play',
      },
      {
        label: 'S&C staff',
        text: '3 — Kyle Jacksic (director, previously Clemson, Davidson and Buffalo), Cami Roy and Morgan Carter, a registered nurse',
      },
      {
        label: 'Recognition',
        text: '4× NSCA Strength of America Award; 10+ Strength & Conditioning All-Americans since 2022; 80+ collegiate athletes in five years',
      },
    ],
    careNote:
      'The hybrid model is the thing to ask about on a tour: two trainers employed by the school, plus an Atrium-provided third. The school gives a seating figure for one venue only: the Saleh Athletic Center’s gym will seat over 1,100.',
    sources: [
      {
        label: 'charlottechristian.com — Athletic Facilities',
        url: 'https://www.charlottechristian.com/athletics/athletic-facilities',
      },
      {
        label: 'charlottechristian.com — Athletic Performance',
        url: 'https://www.charlottechristian.com/athletics/athletic-performance',
      },
      {
        label: 'charlottechristian.com — Capital Giving (the Saleh gym’s seating)',
        url: 'https://www.charlottechristian.com/support-christian/capital-giving',
      },
      {
        label: 'WCNC — Saleh Athletic Center groundbreaking',
        url: 'https://www.wcnc.com/article/news/education/charlotte-christian-new-athletic-center-in-november/275-6a07c866-093e-450d-9470-8e09ff33da03',
      },
    ],
  },

  /* 1h National Stage & NIL — intentionally omitted. No national team ranking
     was found for any Charlotte Christian program in 2024–2026 (best documented:
     #19 in North Carolina), and no named athlete NIL deal is publicly disclosed.
     The school's national profile is alumni-driven and lives on card 1e. */
}
