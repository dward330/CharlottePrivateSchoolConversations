// SouthLake Christian Academy — Sports research area.
//
// Every figure is traceable to source-material/sports/southlake-christian/:
//  - "… - Sports - Program and Championship Ledger 2026.md" (sport list, NCISAA
//    results bracket by bracket, MaxPreps season records, honors, coaches, venues);
//  - "… - Sports - College Commitments 2024-2026.md" and "… Class of 2027.md"
//    (the College Pipeline roster and the four Compare commit rows);
//  - "… - Sports - Varsity Roster Cross-Reference 2026.md" (what was read and
//    what was found empty).
//
// SEVEN of eight cards render. One is left out:
//  - 1h National Stage & NIL — no national schedule, national ranking or NIL
//    story exists for this regional NCISAA 3A program. Nothing to render.
//
// The Wells Fargo Cup card's `pointSources` is empty on purpose (plan southlakecup).
// The one confirmed final is baseball, runner-up 2022, worth 45 of the school's
// 717.5 points; boys lacrosse's six semifinals earned 225. The card lists
// its sports as "Where SouthLake's points come from", which would be wrong here. The
// runner-up is on the Winning Record card.
//
// State results come from the NCISAA's own archive, never from a school list.
// A 2017 boys soccer title noted at planning time is NOT in the NCISAA brackets
// and is not printed. A bracket's record is the one going INTO a game, so the
// matrix cells carry MaxPreps season-ending records instead.
//
// The varsity baseball team includes Davidson Day students: the school's own
// roster page marks them, and the NCISAA lists the team as "SouthLake /
// Davidson Day". Nothing is said about football, because the school's football
// page carries no such mark.

import type { SportsProgram } from '../sportsProgram.ts'

const SITE = 'https://www.southlakechristian.org'
const ATHLETICS = `${SITE}/athletics`
const TEAMS = `${SITE}/athletics/our-teams`
const FACILITIES = `${SITE}/athletics/athletic-facilities`
const FORMS = `${SITE}/athletics/athletic-forms`
const QUICK_FACTS = `${SITE}/fs/resource-manager/view/8bf0f52a-c6b9-4a7d-854c-47503468bd19`
const FAMILY_GUIDE = `${SITE}/admissions/new-family-guide`
const EAGLE_CLUB = `${SITE}/athletics/eagle-club`
const HANDBOOK = `${SITE}/fs/resource-manager/view/ac75ea1c-d758-47e3-9a32-6a57b09c2e58`
const ARCHIVE = 'https://archives.ncisaa.org/index.php?sport='
const CUP_BASE = 'https://www.ncisaa.org/recognition/wells-fargo-cup/'
const MAXPREPS = 'https://www.maxpreps.com/nc/huntersville/southlake-christian-academy-eagles/'
const MONROE_2011 =
  'https://obsprepspot.blogspot.com/2011/05/former-nc-state-star-rodney-monroe-new.html'
const WATSON_BIO = 'https://godeacs.com/sports/mens-basketball/roster/maddox-watson/9805'
const HANDLOGTEN_BIO =
  'https://floridagators.com/sports/mens-basketball/roster/handlogten-micah/17743'
const TRACKER_BASEBALL =
  'https://www.highschoolot.com/story/north-carolina-high-school-baseball-recruiting-tracker/21296816/'

export const southlakeChristian: SportsProgram = {
  /* ---------------------------------------------------------- 1a offered -- */
  offered: {
    headline:
      '22 varsity teams in 14 sports, with JV and Middle School teams beneath them: 40 teams in all.',
    subhead:
      'The Eagles play in the NCISAA, the state’s private-school association, and in the Metrolina Athletic Conference. Students in grades 7–12 may play, and sixth graders may join some teams.',
    stats: [
      { value: '22', label: 'varsity teams' },
      { value: '40', label: 'teams across varsity, JV and Middle School' },
      { value: '7–12', label: 'grades that may play, with 6th graders in some sports' },
      { value: 'NCISAA 3A', label: 'Metrolina Athletic Conference' },
    ],
    seasons: [
      {
        name: 'Fall',
        note: '8 varsity',
        sports: [
          { name: 'Cheerleading', levels: ['V', 'MS'] },
          { name: 'Cross Country (B & G)', levels: ['V', 'MS'] },
          { name: 'Football', levels: ['V', 'JV', 'MS'] },
          { name: 'Golf (Girls)', levels: ['V'] },
          { name: 'Soccer (Boys)', levels: ['V', 'MS'] },
          { name: 'Tennis (Girls)', levels: ['V'] },
          { name: 'Volleyball (Girls)', levels: ['V', 'JV', 'MS'] },
        ],
      },
      {
        name: 'Winter',
        note: '5 varsity',
        sports: [
          { name: 'Basketball (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Basketball (Girls)', levels: ['V', 'MS'] },
          { name: 'Swimming (B & G)', levels: ['V', 'MS'] },
          { name: 'Wrestling (Boys)', levels: ['V', 'MS'] },
        ],
      },
      {
        name: 'Spring',
        note: '9 varsity',
        sports: [
          { name: 'Baseball (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Golf (Boys)', levels: ['V'] },
          { name: 'Lacrosse (Boys)', levels: ['V', 'MS'] },
          { name: 'Lacrosse (Girls)', levels: ['V'] },
          { name: 'Soccer (Girls)', levels: ['V', 'MS'] },
          { name: 'Softball (Girls)', levels: ['V'] },
          { name: 'Tennis (Boys)', levels: ['V'] },
          { name: 'Track & Field (B & G)', levels: ['V'] },
        ],
      },
    ],
    footnote:
      'The teams and levels come from the 2026–27 Athletic Handbook. The handbook adds that each team depends on enough students signing up. A row marked B & G is two teams at each level shown, one for boys and one for girls. The cheer team is listed once here, and the school’s site shows it in both fall and winter. The Middle School fields two boys basketball teams, Blue and Gold. The varsity baseball roster includes players from Davidson Day School, and that team plays in the NCISAA 4A bracket. Football and lacrosse play in Division II.',
    sources: [
      { label: 'southlakechristian.org — 2026–2027 Athletic Handbook (teams by level, eligibility, affiliation)', url: HANDBOOK },
      { label: 'southlakechristian.org — Teams by season', url: TEAMS },
      { label: 'southlakechristian.org — Athletics', url: ATHLETICS },
      { label: 'southlakechristian.org — Varsity Baseball (roster)', url: `${TEAMS}/varsity-baseball` },
      { label: 'NCISAA baseball bracket, 2025–26', url: `${ARCHIVE}1&years=2025-2026` },
    ],
  },

  /* -------------------------------------------------------------- 1b cup -- */
  cup: {
    pointSources: [],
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
    ],
  },

  /* ----------------------------------------------------------- 1c record -- */
  record: {
    headline:
      'NCISAA state champions in football in 2017 and in boys lacrosse in 2018 and 2019.',
    subhead:
      'These come from the NCISAA’s online results, which start in 2015–16. The school also counts a 2010 volleyball title as its first. Since 2019 the Eagles have finished second three times: football in 2019, girls swimming in 2020 and baseball in 2022. Boys lacrosse has reached the state semifinals six seasons in a row. “State” means the NCISAA, the private-school association.',
    seasonLabels: ["'23–24", "'24–25", "'25–26"],
    rows: [
      {
        program: 'Boys Lacrosse',
        cells: [
          { result: 'SEMIFINAL', record: '8–9' },
          { result: 'SEMIFINAL', record: '12–6' },
          { result: 'SEMIFINAL', record: '8–7' },
        ],
        note: 'Division II semifinals in all six seasons played from 2021 to 2026; state champions in 2018 and 2019',
      },
      {
        program: 'Girls Soccer',
        cells: [
          { result: 'NONE', record: '14–4' },
          { result: 'NONE', record: '15–2' },
          { result: 'NONE', record: '15–1' },
        ],
        note: 'Unbeaten in conference play all three seasons; lost in the 3A quarterfinals each year',
      },
      {
        program: 'Boys Basketball',
        cells: [
          { result: 'NONE', record: '18–16' },
          { result: 'NONE', record: '13–16' },
          { result: 'NONE', record: '17–15' },
        ],
        note: 'Won a 3A playoff game in 2024 and in 2025',
      },
      {
        program: 'Baseball',
        cells: [
          { result: 'NONE', record: '5–18' },
          { result: 'NONE', record: '9–10' },
          { result: 'NONE', record: '14–11' },
        ],
        note: '3A runner-up in 2022; now plays in the 4A bracket as a combined team with Davidson Day',
      },
      {
        program: 'Football',
        cells: [
          { result: 'NONE', record: '0–9' },
          { result: 'NONE', record: '4–6' },
          { result: 'NONE', record: '3–8' },
        ],
        note: 'Division II quarterfinals in 2024 and 2025, then a semifinal in fall 2026; Division III champions in 2017',
      },
    ],
    didNotWin:
      'a state title in any of these three school years. In boys lacrosse the semifinal losses were to Cape Fear Academy in 2024 (18–10), Greensboro Day in 2025 (10–9) and Forsyth Country Day in 2026 (12–9). Girls soccer lost its quarterfinals to Cape Fear Academy (4–1), Gaston Christian (2–0) and Grace Christian of Raleigh (1–0 in overtime).',
    // The three school years 2023–24 to 2025–26, the window every school's bars
    // use; ties count half. The school publishes no season records, so every
    // figure is MaxPreps (read in Chrome 2026-12-27). Each bar is the sum of its
    // matrix cells (check:consistency R16). No girls lacrosse or volleyball bar:
    // MaxPreps and the NCISAA bracket disagree on those records (see the ledger).
    bars: [
      // 14–4 + 15–2 + 15–1.
      { program: 'Girls Soccer', record: '44–7', pct: 0.863, period: { from: '2023–24', to: '2025–26' } },
      // 8–9 + 12–6 + 8–7.
      { program: 'Boys Lacrosse', record: '28–22', pct: 0.56, period: { from: '2023–24', to: '2025–26' } },
      // 18–16 + 13–16 + 17–15.
      { program: 'Boys Basketball', record: '48–47', pct: 0.505, period: { from: '2023–24', to: '2025–26' } },
      // 5–18 + 9–10 + 14–11.
      { program: 'Baseball', record: '28–39', pct: 0.418, period: { from: '2023–24', to: '2025–26' } },
      // 0–9 + 4–6 + 3–8.
      { program: 'Football', record: '7–23', pct: 0.233, period: { from: '2023–24', to: '2025–26' } },
    ],
    seasonDetail: [
      {
        program: 'Boys Lacrosse',
        text: 'NCISAA Division II champions in 2018 and 2019, beating Cape Fear Academy in both finals, 17–14 and 15–12. The Eagles were the top seed each year. They have reached the Division II semifinals in every season played since: 2021, 2022, 2023, 2024, 2025 and 2026. The last three ended 8–9, 12–6 and 8–7.',
      },
      {
        program: 'Football',
        text: 'NCISAA Division III champions in 2017 as the third seed. The Eagles beat Rabun Gap 30–17, Concord Academy 16–9 in overtime and Village Christian Academy 20–16 in the final. They reached the Division III final again in 2019 and lost to Trinity Christian. In fall 2026 the team went 6–6, won a Division II playoff game at Harrells Christian 42–29 and lost the semifinal to Asheville School.',
      },
      {
        program: 'Baseball',
        text: 'The 2022 team was the top seed in 3A and reached the best-of-three final against High Point Christian. It won the first game 12–1, then lost 2–1 and 8–4. The 2026 team went 14–11 and lost its first 4A playoff game to Rabun Gap, 11–7.',
      },
      {
        program: 'Girls Soccer',
        text: 'The strongest record in the school over the last three years: 14–4, 15–2 and 15–1. The 2026 team was 15–0 and seeded third when it lost its 3A quarterfinal to Grace Christian of Raleigh, 1–0 in overtime.',
      },
      {
        program: 'Boys Basketball',
        text: 'Records of 18–16, 13–16 and 17–15 over the last three seasons. The Eagles won a first-round 3A game in 2024 (97–48 over Thales Academy of Apex) and in 2025 (75–58 over Carolina Day). They lost their 2026 first-round game to Asheville School by one point, 53–52.',
      },
      {
        program: 'Girls Swimming',
        text: 'Runners-up at the 2020 NCISAA Division II meet, behind Forsyth Country Day.',
      },
      {
        program: 'Boys Soccer',
        text: 'The fall 2026 team went 9–8, won two 3A playoff games and lost its quarterfinal 2–1 to the top seed, Concord Academy.',
      },
      {
        program: 'Volleyball',
        text: 'The fall 2026 team went 11–7 and lost a five-set first-round match at home to Concord Academy.',
      },
    ],
    sources: [
      { label: 'NCISAA playoff results archive', url: 'https://archives.ncisaa.org/' },
      { label: 'southlakechristian.org — 2026–27 New Family Guide (2010 volleyball title)', url: FAMILY_GUIDE },
      { label: 'NCISAA football brackets, 2017–18 (11-man Division III)', url: `${ARCHIVE}10&years=2017-2018` },
      { label: 'NCISAA football bracket, 2019–20', url: `${ARCHIVE}31&years=2019-2020` },
      { label: 'NCISAA football bracket, 2024–25', url: `${ARCHIVE}31&years=2024-2025` },
      { label: 'NCISAA football bracket, 2025–26', url: `${ARCHIVE}31&years=2025-2026` },
      { label: 'NCISAA football bracket, 2026–27', url: `${ARCHIVE}31&currentyear=1` },
      { label: 'NCISAA boys lacrosse bracket, 2017–18', url: `${ARCHIVE}18&years=2017-2018` },
      { label: 'NCISAA boys lacrosse bracket, 2018–19', url: `${ARCHIVE}18&years=2018-2019` },
      { label: 'NCISAA boys lacrosse bracket, 2020–21', url: `${ARCHIVE}18&years=2020-2021` },
      { label: 'NCISAA boys lacrosse bracket, 2021–22', url: `${ARCHIVE}18&years=2021-2022` },
      { label: 'NCISAA boys lacrosse bracket, 2022–23', url: `${ARCHIVE}18&years=2022-2023` },
      { label: 'NCISAA boys lacrosse bracket, 2023–24', url: `${ARCHIVE}18&years=2023-2024` },
      { label: 'NCISAA boys lacrosse bracket, 2024–25', url: `${ARCHIVE}18&years=2024-2025` },
      { label: 'NCISAA boys lacrosse bracket, 2025–26', url: `${ARCHIVE}18&years=2025-2026` },
      { label: 'NCISAA baseball bracket, 2021–22', url: `${ARCHIVE}1&years=2021-2022` },
      { label: 'NCISAA baseball bracket, 2025–26', url: `${ARCHIVE}1&years=2025-2026` },
      { label: 'NCISAA swimming results, 2019–20', url: `${ARCHIVE}15&years=2019-2020` },
      { label: 'NCISAA girls soccer bracket, 2023–24', url: `${ARCHIVE}17&years=2023-2024` },
      { label: 'NCISAA girls soccer bracket, 2024–25', url: `${ARCHIVE}17&years=2024-2025` },
      { label: 'NCISAA girls soccer bracket, 2025–26', url: `${ARCHIVE}17&years=2025-2026` },
      { label: 'NCISAA boys basketball bracket, 2023–24', url: `${ARCHIVE}13&years=2023-2024` },
      { label: 'NCISAA boys basketball bracket, 2024–25', url: `${ARCHIVE}13&years=2024-2025` },
      { label: 'NCISAA boys basketball bracket, 2025–26', url: `${ARCHIVE}13&years=2025-2026` },
      { label: 'NCISAA boys soccer bracket, 2026–27', url: `${ARCHIVE}8&currentyear=1` },
      { label: 'NCISAA volleyball bracket, 2026–27', url: `${ARCHIVE}12&currentyear=1` },
      { label: 'MaxPreps — SouthLake Christian girls soccer, 2025–26', url: `${MAXPREPS}soccer/girls/spring/25-26/schedule/` },
      { label: 'MaxPreps — SouthLake Christian boys lacrosse, 2025–26', url: `${MAXPREPS}lacrosse/25-26/schedule/` },
      { label: 'MaxPreps — SouthLake Christian boys basketball, 2025–26', url: `${MAXPREPS}basketball/25-26/schedule/` },
      { label: 'MaxPreps — SouthLake Christian baseball, 2025–26', url: `${MAXPREPS}baseball/25-26/schedule/` },
      { label: 'MaxPreps — SouthLake Christian football, 2025–26', url: `${MAXPREPS}football/25-26/schedule/` },
      { label: 'MaxPreps — SouthLake Christian Eagles (every team and season)', url: MAXPREPS },
    ],
  },

  /* --------------------------------------------------------- 1d pipeline -- */
  pipeline: {
    headline:
      'Five known college commitments across the classes of 2024–26 — two of them Division I, in baseball and boys lacrosse, and none Power 4.',
    subhead:
      'The 2024–26 names come from SouthLake’s varsity rosters and each college’s own roster. The school publishes no full list of its college signees.',
    funnel: [
      { label: 'Committed to college athletics', hint: '(all divisions, 2024–26)', derive: 'all', width: 1, shade: 'pale' },
      { label: 'NCAA Division I', hint: '(any conference)', derive: 'd1', width: 0.4, shade: 'mid' },
      { label: 'Power 4', hint: '(SEC · Big Ten · ACC · Big 12)', derive: 'p4', width: 0.04, shade: 'full' },
    ],
    funnelNote:
      'The two Division I commits are Nick Coggins (’24), a baseball outfielder at UNC Wilmington in the CAA, and Alex Ordoqui (’25), a lacrosse faceoff specialist at VMI in the Northeast Conference. There are no Power 4 commits in this window.',
    sportBars: [
      { sport: 'Baseball', match: ['Baseball'] },
      { sport: 'Boys Lacrosse', match: ['Boys Lacrosse'] },
    ],
    realityCheck:
      'The other three went to Division II programs. Seth Moon (’24) went to Belmont Abbey for baseball, Andrija Brzovic (’24) to Southeastern Oklahoma State for basketball, and Hunter Tedder (’26) to Catawba for football. Wake Forest also lists Maddox Watson (’24) on its 2026–27 basketball roster, as a junior. He first appears on that roster two seasons after graduating, so he is not counted here. The school posts about its signing days but publishes no full list, so the real count may be higher.',
    roster: [
      { cls: "'26", name: 'Hunter Tedder', sport: 'Football', college: 'Catawba', conf: 'SAC', level: 'D2' },
      { cls: "'25", name: 'Alex Ordoqui', sport: 'Boys Lacrosse', college: 'VMI', conf: 'NEC', level: 'D1' },
      { cls: "'24", name: 'Nick Coggins', sport: 'Baseball', college: 'UNC Wilmington', conf: 'CAA', level: 'D1' },
      { cls: "'24", name: 'Seth Moon', sport: 'Baseball', college: 'Belmont Abbey', conf: 'Conference Carolinas', level: 'D2' },
      { cls: "'24", name: 'Andrija Brzovic', sport: 'Boys Basketball', college: 'Southeastern Oklahoma State', conf: 'GAC', level: 'D2' },
      // Class of 2027 — public commitments, verbal or signed; not in the funnel or the window Compare rows
      { cls: "'27", name: 'Dillon Mason', sport: 'Boys Basketball', college: 'Green Bay', conf: 'Horizon', level: 'D1' },
      { cls: "'27", name: 'Braxton Hill', sport: 'Golf', college: 'Anderson (SC)', conf: 'SAC', level: 'D2' },
      { cls: "'27", name: 'Connor Williams', sport: 'Boys Lacrosse', college: 'Palm Beach Atlantic', conf: 'SSC', level: 'D2' },
      { cls: "'27", name: 'Ava Sherard', sport: 'Softball', college: 'Truett McConnell', conf: 'NAIA', level: 'NAIA' },
      { cls: "'27", name: 'Isaac Shires', sport: 'Baseball', college: 'Caldwell CC', conf: 'NJCAA', level: 'JUCO' },
    ],
    rosterNote:
      'Each 2024–26 row is the college the athlete went to out of SouthLake, as listed on that college’s own roster. P4 = SEC · Big Ten · ACC · Big 12. The Class of 2027 rows are current seniors with a public commitment, verbal or signed. These rows are not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the class graduates. They are counted in Current seniors committed. JUCO = junior college, a two-year college. NAIA = a separate college sports association.',
    sources: [
      { label: 'HighSchoolOT — NC baseball recruiting tracker (Coggins, Moon)', url: TRACKER_BASEBALL },
      { label: 'HighSchoolOT — Building the Fence: Class of 2026 in-state football commits (Tedder)', url: 'https://www.highschoolot.com/story/building-the-fence-class-of-2026-in-state-football-commits/21497032/' },
      { label: 'NC Football News — 2026 college commitment tracker (Tedder)', url: 'https://ncfootballnews.com/2026-north-carolina-high-school-football-college-commits/' },
      { label: 'UNC Wilmington — baseball roster, 2025 (Nick Coggins)', url: 'https://uncwsports.com/sports/baseball/roster/2025' },
      { label: 'Belmont Abbey — baseball roster, 2026 (Seth Moon)', url: 'https://abbeyathletics.com/sports/baseball/roster/2026' },
      { label: 'Southeastern Oklahoma State — men’s basketball roster (Andrija Brzovic)', url: 'https://gosoutheastern.com/sports/mens-basketball/roster/andrija-brzovic/5828' },
      { label: 'VMI — lacrosse roster (Alex Ordoqui)', url: 'https://vmikeydets.com/sports/lacrosse/roster/alex-ordoqui/10282' },
      { label: 'Catawba — football roster (Hunter Tedder)', url: 'https://catawbaathletics.com/sports/football/roster' },
      { label: 'Wake Forest — men’s basketball roster, 2026–27 (Maddox Watson)', url: 'https://godeacs.com/sports/mens-basketball/roster/2026-27' },
      { label: 'MaxPreps — SouthLake Christian varsity rosters', url: MAXPREPS },
      { label: 'SouthLake Christian on Instagram — fall signing day, November 2026', url: 'https://www.instagram.com/p/Df3a4iNGWiG/' },
      { label: 'Charlotte Observer via Yahoo — fall signing list, November 2026', url: 'https://sports.yahoo.com/articles/where-charlotte-area-high-school-103000087.html' },
      { label: 'Team 91 Charlotte — Class of 2027 commitments (Williams)', url: 'https://charlotte.team91lacrosse.com/commitments/' },
    ],
  },

  /* ----------------------------------------------------------- 1e honors -- */
  honors: {
    headline:
      'Seven Eagles made the NCISAA All-State teams in 2025–26, and the school’s Athletic Hall of Fame added six members in 2026.',
    subhead:
      'The school does not publish a list of alumni who went on to play professionally. Its honors are All-State picks, state champions and its own Hall of Fame.',
    pros: [],
    honors: [
      {
        label: 'NCISAA All-State, 2025–26',
        text: 'Evan Hogg in baseball, Kaeden Eddie in football, Anthony Alexanian and River Lewis in boys lacrosse, and Georgia Anderson in girls soccer. In track and field, Peyton Morrison made the team in the 300-meter hurdles (40.40) and Nolan Boovy in the high jump (6-02).',
        tag: 'Statewide',
        tagStyle: 'accent',
      },
      {
        label: 'NCISAA All-State, fall 2026',
        text: 'Carter Eberhart, Riley Falk and Preston Pruitt in football, Josias Stein in boys soccer and Belle Whalen in girls tennis.',
        tag: 'Statewide',
        tagStyle: 'accent',
      },
      {
        label: 'NCISAA All-State, 2023–24 and 2024–25',
        text: 'Boys lacrosse had six picks over the two years: Alex Ordoqui and Anthony Alexanian in 2024, then Ordoqui, Christian McConnell, Jacob Hondros and Quentin Pugh in 2025. Hunter Tedder and Power Mba made the 2024 football team. Girls soccer had Myla Roberts in 2024 and Bella Stone in 2025. The other picks were Braxton Hill in golf, Kaden Simpson in wrestling, Nolan Boovy in the high jump and Lucy Brown in swimming.',
        tag: 'Statewide',
        tagStyle: 'accent',
      },
      {
        label: 'Individual state champions in wrestling',
        text: 'Hamilton Hewitt (’15) won four state titles in a row from 2012 to 2015, the first SouthLake wrestler to do so. The NCISAA’s results also show Harrison Helms and Hunter Allen as champions in 2016, and Tristan Black, Gideon Nelson and Roman Rubrecht in 2017.',
        tag: 'NCISAA, individual',
      },
      {
        label: 'Athletic Hall of Fame, Class of 2026',
        text: 'Six inductees. Hamilton Hewitt (’15) is the four-time wrestling champion. Josh Haney (’18) is the school’s all-time leader in base hits and played baseball at UNC Charlotte and Liberty. Kennedy (Smith) Dorta (’19) had more than 1,600 kills in volleyball and played at Wofford. Madison Monroe is the boys basketball program’s all-time leading scorer. John Baker (’14) ran cross country, swam and signed with Gardner-Webb. Rich Davis coached the first Middle School basketball team in 2001 and kept the scorebook from 2006 to 2020.',
        tag: 'School honor',
        tagStyle: 'outline',
      },
      {
        label: 'Alumni in college basketball',
        text: 'Micah Handlogten (’22), a 7-foot-1 center, played at Marshall and then Florida. Florida’s player page says he gave up a redshirt year in 2025 to help the team on its run to the national title.',
        tag: 'Class of 2022',
        tagStyle: 'outline',
      },
      {
        label: 'Team titles and finals',
        text: 'State champions in football (2017) and boys lacrosse (2018, 2019). State runners-up in football (2019), girls swimming (2020) and baseball (2022). The school dates its first state title, in volleyball, to 2010.',
        tag: 'NCISAA, team',
      },
    ],
    sources: [
      { label: 'southlakechristian.org — 2026–27 New Family Guide (2010 volleyball title)', url: FAMILY_GUIDE },
      { label: 'NCISAA All-State teams, 2025–26 (football)', url: `${ARCHIVE}31&years=2025-2026&all_state=1` },
      { label: 'NCISAA All-State teams, 2025–26 (boys lacrosse)', url: `${ARCHIVE}18&years=2025-2026&all_state=1` },
      { label: 'NCISAA All-State teams, 2025–26 (baseball)', url: `${ARCHIVE}1&years=2025-2026&all_state=1` },
      { label: 'NCISAA All-State teams, 2025–26 (girls soccer)', url: `${ARCHIVE}17&years=2025-2026&all_state=1` },
      { label: 'NCISAA All-State teams, 2025–26 (track and field)', url: `${ARCHIVE}22&years=2025-2026&all_state=1` },
      { label: 'NCISAA All-State teams, 2026–27 (football)', url: `${ARCHIVE}31&currentyear=1&all_state=1` },
      { label: 'NCISAA All-State teams, 2026–27 (boys soccer)', url: `${ARCHIVE}8&currentyear=1&all_state=1` },
      { label: 'NCISAA All-State teams, 2026–27 (girls tennis)', url: `${ARCHIVE}11&currentyear=1&all_state=1` },
      { label: 'NCISAA All-State teams, 2024–25 (boys lacrosse)', url: `${ARCHIVE}18&years=2024-2025&all_state=1` },
      { label: 'NCISAA All-State teams, 2024–25 (football)', url: `${ARCHIVE}31&years=2024-2025&all_state=1` },
      { label: 'NCISAA All-State teams, 2024–25 (boys golf)', url: `${ARCHIVE}7&years=2024-2025&all_state=1` },
      { label: 'NCISAA All-State teams, 2024–25 (girls soccer)', url: `${ARCHIVE}17&years=2024-2025&all_state=1` },
      { label: 'NCISAA All-State teams, 2024–25 (swimming)', url: `${ARCHIVE}15&years=2024-2025&all_state=1` },
      { label: 'NCISAA All-State teams, 2024–25 (track and field)', url: `${ARCHIVE}22&years=2024-2025&all_state=1` },
      { label: 'NCISAA All-State teams, 2023–24 (boys lacrosse)', url: `${ARCHIVE}18&years=2023-2024&all_state=1` },
      { label: 'NCISAA All-State teams, 2023–24 (girls soccer)', url: `${ARCHIVE}17&years=2023-2024&all_state=1` },
      { label: 'NCISAA All-State teams, 2023–24 (swimming)', url: `${ARCHIVE}15&years=2023-2024&all_state=1` },
      { label: 'NCISAA All-State teams, 2023–24 (wrestling)', url: `${ARCHIVE}14&years=2023-2024&all_state=1` },
      { label: 'NCISAA wrestling results, 2015–16', url: `${ARCHIVE}14&years=2015-2016` },
      { label: 'NCISAA wrestling results, 2016–17', url: `${ARCHIVE}14&years=2016-2017` },
      { label: 'southlakechristian.org — Athletics news (2026 Hall of Fame inductees)', url: ATHLETICS },
      { label: 'Florida — men’s basketball roster (Micah Handlogten)', url: HANDLOGTEN_BIO },
      { label: 'NCISAA playoff results archive', url: 'https://archives.ncisaa.org/' },
    ],
  },

  /* --------------------------------------------------------- 1f coaching -- */
  coaching: {
    headline:
      'Rodney Monroe, the 1991 ACC Player of the Year at NC State, was hired to coach boys basketball in 2011 and is the head coach today.',
    subhead:
      'Athletic Director: Joe Haney. Associate Athletic Director: Nathaniel McBride. Assistant Athletic Director: Lisa Stegall. The school names a head coach for nearly every team.',
    featured: [
      {
        kicker: 'The pedigree hire · Boys Basketball, hired 2011',
        name: 'Rodney Monroe',
        stats: [
          { value: '1991', label: 'ACC Player of the Year at NC State' },
          { value: '2,551', label: 'career points at NC State' },
          { value: '48–47', label: 'SouthLake’s record, 2023–24 to 2025–26' },
        ],
        detail:
          'Monroe averaged 27 points a game as a senior at NC State and broke David Thompson’s school scoring record. The Charlotte Observer reported his hiring here in May 2011, and the school lists him as varsity head coach today. Wake Forest’s and Florida’s player pages for two SouthLake graduates both name him as their high school coach.',
      },
    ],
    tenure: [
      { name: 'Rodney Monroe', role: 'Boys Basketball', width: 1, since: 'hired 2011' },
      { name: 'Michael Causey', role: 'Baseball', width: 1, since: 'head coach', toVerify: true },
      { name: 'Brian McCarthy', role: 'Boys Lacrosse · Girls Lacrosse', width: 1, since: 'head coach', toVerify: true },
      { name: 'Caleb Hughes', role: 'Football', width: 1, since: 'head coach', toVerify: true },
      { name: 'Brandi Anderson', role: 'Girls Soccer', width: 1, since: 'head coach', toVerify: true },
      { name: 'Jeff Foltz', role: 'Boys Soccer', width: 1, since: 'head coach', toVerify: true },
      { name: 'Mitchell Browning', role: 'Girls Basketball', width: 1, since: 'head coach', toVerify: true },
      { name: 'Robert Stout', role: 'Volleyball', width: 1, since: 'head coach', toVerify: true },
      { name: 'Jeff Metzler', role: 'Cross Country · Track & Field', width: 1, since: 'head coach', toVerify: true },
      { name: 'John Gary', role: 'Boys Golf · Girls Golf', width: 1, since: 'head coach', toVerify: true },
      { name: 'Ian Johnson', role: 'Swimming', width: 1, since: 'head coach', toVerify: true },
      { name: 'Ben Bivens', role: 'Boys Tennis', width: 1, since: 'head coach', toVerify: true },
      { name: 'Emily Munao', role: 'Girls Tennis', width: 1, since: 'head coach', toVerify: true },
      { name: 'Marc Surphlis', role: 'Wrestling', width: 1, since: 'head coach', toVerify: true },
      { name: 'Jessica Freeman', role: 'Cheerleading', width: 1, since: 'head coach', toVerify: true },
    ],
    worthKnowing:
      'Three coaches lead two varsity teams each: Brian McCarthy in boys and girls lacrosse, Jeff Metzler in cross country and track, and John Gary in boys and girls golf. Michael Causey, now the baseball coach, also coached Middle School wrestling in the years of four-time state champion Hamilton Hewitt (’15). The school’s softball page names no head coach. The school does not publish coach bios, career records or years of service, so ask the athletic office about a coach’s background.',
    sources: [
      { label: 'southlakechristian.org — Teams (each team page names its head coach)', url: TEAMS },
      { label: 'southlakechristian.org — Athletics (athletic staff)', url: ATHLETICS },
      { label: 'Charlotte Observer prep blog — Rodney Monroe new coach at SouthLake Christian (May 3, 2011)', url: MONROE_2011 },
      { label: 'Wake Forest — Maddox Watson player page (names Monroe as his high school coach)', url: WATSON_BIO },
      { label: 'Florida — Micah Handlogten player page', url: HANDLOGTEN_BIO },
      { label: 'MaxPreps — SouthLake Christian boys basketball, 2025–26', url: `${MAXPREPS}basketball/25-26/schedule/` },
    ],
  },

  /* ------------------------------------------------------- 1g facilities -- */
  facilities: {
    headline:
      'Most teams play on campus, at Wilcox Gym, Eagles Stadium and Eagle Park. Golf, swimming, tennis and softball use venues nearby.',
    subhead:
      'The campus also has a field house with a weight room and training rooms, a turf field and a cross-country course. The school does not give sizes, seating or build dates.',
    venues: [
      {
        name: 'Campus fields and gyms',
        detail:
          '13820 Hagers Ferry Road, Huntersville. Home to basketball, baseball, lacrosse, soccer, volleyball, wrestling, cross country and track & field.',
      },
      {
        name: 'Wilcox Gym',
        detail: 'Home court for basketball and volleyball. Schedules also call the building the SouthLake Wilcox Center.',
      },
      {
        name: 'Field house',
        detail: 'On campus, with weightlifting, classroom and training rooms.',
      },
      {
        name: 'Turf field',
        detail: 'On campus, for soccer, lacrosse and football. The field is fairly new, though the school does not say when it opened.',
      },
      {
        name: 'Eagles Stadium',
        detail: 'Home football games.',
      },
      {
        name: 'Eagle Park',
        detail: 'Home baseball games.',
      },
      {
        name: 'Cowan’s Ford Golf Course',
        detail: 'Stanley. Home course for varsity golf.',
      },
      {
        name: 'Huntersville Family Fitness & Aquatics',
        detail: 'Huntersville. The swim team’s home pool, where it hosts the SLCA Invitational.',
      },
      {
        name: 'Hornets Nest Park',
        detail: 'Charlotte. Home courts for varsity tennis.',
      },
      {
        name: 'Westmoreland Athletic Complex',
        detail: 'Cornelius. Home field for varsity softball.',
      },
    ],
    care: [
      {
        label: 'Athletic trainer',
        text: 'Sarah (Brown) Whitt is the school’s athletic trainer. The school does not name a team physician.',
      },
      {
        label: 'Forms before the first practice',
        text: 'A sports physical, a consent-to-treat form, a concussion form and the NCISAA consent form. Parents file them online through DragonFly Max. An athlete held out for an illness or injury needs a doctor’s release to return.',
      },
      {
        label: 'Health insurance',
        text: 'Every athlete must be covered by health insurance. The handbook says the school takes on no financial responsibility for injuries.',
      },
      {
        label: 'Participation fee',
        text: 'Athletes pay one athletic participation fee per school year, however many sports they play. The handbook does not give the amount.',
      },
      {
        label: 'Eligibility',
        text: 'Athletes need a 75% average across their courses and no failing grade. Grades are checked at 6, 12 and 18 weeks. A student on probation may practice but may not play or travel.',
      },
      {
        label: 'Attendance',
        text: 'An athlete must be in class by 11:30 a.m. to practice or play that day.',
      },
      {
        label: 'Playing time',
        text: 'Middle School coaches try to play every athlete in every game. JV coaches substitute as much as they can. On varsity, playing time is the head coach’s call.',
      },
      {
        label: 'Homeschool students',
        text: 'The NCISAA lets homeschool students play varsity football only, and the Metrolina Athletic Conference does not allow them. Homeschool students in grades 6–8 may join Middle School teams that play outside that conference.',
      },
      {
        label: 'Eagle Club',
        text: 'The parent booster club. Memberships for 2026–27 run from $50 for young alumni to $750, and most include season passes to home games.',
      },
    ],
    careNote:
      'Ask the athletic office about practice space, seating and the trainer’s hours.',
    sources: [
      { label: 'southlakechristian.org — Athletic Facilities (venues by sport)', url: FACILITIES },
      { label: 'southlakechristian.org — Upper School Quick Facts (PDF: field house, turf field, cross-country course)', url: QUICK_FACTS },
      { label: 'southlakechristian.org — 2026–27 New Family Guide (turf field)', url: FAMILY_GUIDE },
      { label: 'southlakechristian.org — Teams (schedules name Wilcox Gym, Eagles Stadium and Eagle Park)', url: TEAMS },
      { label: 'southlakechristian.org — Athletics (athletic trainer)', url: ATHLETICS },
      { label: 'southlakechristian.org — Athletic Forms (DragonFly Max)', url: FORMS },
      { label: 'southlakechristian.org — 2026–2027 Athletic Handbook (eligibility, insurance, fee, playing time)', url: HANDBOOK },
      { label: 'southlakechristian.org — Eagle Club (membership levels)', url: EAGLE_CLUB },
    ],
  },
}
