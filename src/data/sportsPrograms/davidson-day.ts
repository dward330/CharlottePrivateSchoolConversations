// Davidson Day School — Sports research area.
//
// Every figure is traceable to
// source-material/sports/davidson-day/Davidson Day - Sports - Redesign Research 2026.md.
// The Cup card and the Winning Record corrections rest on Davidson Day - Sports -
// Wells Fargo Cup Standings 2020-2026.md in the same folder. The College Pipeline's
// Class of 2026 rows rest on Davidson Day - Sports - Athletics Recap 2025-2026.md and
// Davidson Day - Sports - College Commitments 2024-2026.md.
//
// SIX of eight cards render — the fewest in the set, and deliberately so.
// Davidson Day is a ~565-student school (2026–27 School Profile) and two areas are genuinely empty
// rather than under-researched:
//
//   1g Facilities & Athlete Care — OMITTED. Two venue names exist (Yates Gym,
//      Wolter Field) with one descriptive sentence between them: no square
//      footage, capacity, or construction dates anywhere. Athlete care has
//      exactly one verifiable data point (a single athletic trainer) with no
//      team physician, no hospital partnership, no published concussion
//      protocol and no sports-medicine page of any kind. The school's official
//      athletics site (ddspatriotsathletics.com) is dead and unconfigured,
//      which accounts for much of this. A card here would be three near-empty
//      rows implying research failure where the truth is an absent public record.
//
//   1h National Stage & NIL — OMITTED. Davidson Day has never appeared in a
//      national top 25 in any sport (verified against the final 2025-26
//      High School On SI rankings), and there are zero named NIL deals despite
//      the program having a top-100 recruit and two ACC signees. The genuine
//      national result — beating Oak Hill Academy 86-79 — is carried on 1c.
//
// NOTE for future editors: Cam Reddish did NOT attend Davidson Day (he went to
// Haverford and Westtown in Pennsylvania). The school's NBA alum is C.J. Huntley.

import type { SportsProgram } from '../sportsProgram.ts'

const ATHLETICS = 'https://www.davidsonday.org/athletics'
const HISTORY = 'https://www.davidsonday.org/athletics/history-and-achievements'
const CHAMPS_26 =
  'https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/'
const CUP_BASE = 'https://www.ncisaa.org/recognition/wells-fargo-cup/'
const ARCHIVE = 'https://archives.ncisaa.org/index.php?sport='
const SWIM = 'https://admin.ncisaa.org/uploads/SWIMMING/'
const XC = 'http://results.tfmeetpro.com/Mitchell_Timing/'
const TRACK_26 = `${XC}NCISAA_Division_2_Track_and_Field_Championships/`
const PROFILE =
  'https://resources.finalsite.net/images/v1790855129/davidsondayorg/nlxzlvymosnampuadraw/2526CollegeProfile.pdf'
const RECAP = 'https://issuu.com/davidsondayschool/docs/25-26_athletics_in_review'

export const davidsonDay: SportsProgram = {
  /* ---------------------------------------------------------- 1a offered -- */
  offered: {
    headline:
      '35 teams across 13 sports on a 15-acre campus, with about 90% of students in grades 5–12 playing.',
    subhead:
      'Athletics start in grade 5 here, and the school fields rowing on Lake Davidson. The school counts more than 200 Middle and Upper School athletes.',
    stats: [
      { value: '13', label: 'sports, as the school counts them' },
      { value: '35', label: 'teams, as the school counts them' },
      { value: '~90%', label: 'of grades 5–12 participate' },
      { value: 'NCISAA', label: '3A state · Foothills conference' },
    ],
    seasons: [
      {
        name: 'Fall',
        note: '6 varsity',
        sports: [
          { name: 'Football', levels: ['V', 'MS'] },
          { name: 'Volleyball (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Soccer (Boys)', levels: ['V', 'MS'] },
          { name: 'Cross Country (B & G)', levels: ['V', 'MS'] },
          { name: 'Tennis (Girls)', levels: ['V'] },
          { name: 'Golf (Girls)', levels: ['V'] },
        ],
      },
      {
        name: 'Winter',
        note: '5 varsity',
        sports: [
          { name: 'Basketball (Boys)', levels: ['V', 'JV', 'MS'] },
          { name: 'Basketball (Girls)', levels: ['V', 'JV', 'MS'] },
          { name: 'Swimming (B & G)', levels: ['V', 'MS'] },
          { name: 'Indoor Track & Field', levels: ['V'] },
          { name: 'Cheerleading', levels: ['V', 'MS'] },
        ],
      },
      {
        name: 'Spring',
        note: '7 varsity',
        sports: [
          { name: 'Baseball', levels: ['V', 'MS'] },
          { name: 'Soccer (Girls)', levels: ['V', 'MS'] },
          { name: 'Lacrosse (Girls)', levels: ['V'] },
          { name: 'Tennis (Boys)', levels: ['V', 'MS'] },
          { name: 'Golf (Boys)', levels: ['V', 'MS'] },
          { name: 'Rowing (Co-ed)', levels: ['V'] },
          { name: 'Track & Field (B & G)', levels: ['V'] },
        ],
      },
    ],
    footnote:
      'Davidson Day moved up from 1A to 2A to 3A as enrollment grew, reaching 3A for 2024–25. It fields no wrestling, softball, field hockey or boys lacrosse. MaxPreps lists some of these, but the school does not. Eight of the campus’s fifteen acres are given to fields and a wooded park. The park has waterfront access to the Lake Davidson Nature Preserve, which supports the rowing program. Football and baseball are fielded in partnership with SouthLake Christian Academy, per the 2026–27 School Profile. The school counts 35 teams. Its list splits middle-school volleyball and boys’ and girls’ basketball into 5th/6th and 7th/8th teams, shown here as one MS chip each. Its single ‘Varsity/JV Girls Basketball’ line is shown as two chips. It also counts 13 sports, but the list below names 14, and the school does not say which two it combines.',
    sources: [
      { label: 'davidsonday.org — Patriot Teams', url: 'https://www.davidsonday.org/athletics/patriot-teams' },
      { label: 'School Profile 2026–27 (athlete count, SouthLake partnership)', url: PROFILE },
      { label: 'davidsonday.org — Athletics', url: ATHLETICS },
      { label: 'davidsonday.org — Our Campuses', url: 'https://www.davidsonday.org/about/our-campuses' },
    ],
  },

  /* -------------------------------------------------------------- 1b cup -- */
  cup: {
    pointSources: [
      { sport: 'volleyball', gender: 'girls', season: 'fall', titleYears: [2023, 2024], runnerUpYears: [2021, 2022, 2025] },
      { sport: 'tennis', gender: 'boys', season: 'spring', titleYears: [2023, 2024, 2025, 2026] },
      { sport: 'soccer', gender: 'girls', season: 'spring', titleYears: [2023, 2024, 2025], runnerUpYears: [2022] },
      { sport: 'crossCountry', gender: 'boys', season: 'fall', titleYears: [2020, 2021, 2023] },
      { sport: 'soccer', gender: 'boys', season: 'fall', titleYears: [2023, 2024] },
      { sport: 'lacrosse', gender: 'girls', season: 'spring', titleYears: [2022], runnerUpYears: [2026] },
      { sport: 'swimming', gender: 'boys', season: 'winter', titleYears: [], runnerUpYears: [2022, 2024] },
      { sport: 'crossCountry', gender: 'girls', season: 'fall', titleYears: [2023] },
      { sport: 'basketball', gender: 'boys', season: 'winter', titleYears: [2024] },
      { sport: 'basketball', gender: 'girls', season: 'winter', titleYears: [2021] },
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
      { label: 'NCISAA volleyball bracket, 2021–22', url: `${ARCHIVE}12&years=2021-2022` },
      { label: 'NCISAA volleyball bracket, 2022–23', url: `${ARCHIVE}12&years=2022-2023` },
      { label: 'NCISAA volleyball bracket, 2023–24', url: `${ARCHIVE}12&years=2023-2024` },
      { label: 'NCISAA volleyball bracket, 2024–25', url: `${ARCHIVE}12&years=2024-2025` },
      { label: 'NCISAA volleyball bracket, 2025–26', url: `${ARCHIVE}12&years=2025-2026` },
      { label: 'NCISAA boys tennis bracket, 2022–23', url: `${ARCHIVE}16&years=2022-2023` },
      { label: 'NCISAA boys tennis bracket, 2023–24', url: `${ARCHIVE}16&years=2023-2024` },
      { label: 'NCISAA boys tennis bracket, 2024–25', url: `${ARCHIVE}16&years=2024-2025` },
      { label: 'NCISAA boys tennis bracket, 2025–26', url: `${ARCHIVE}16&years=2025-2026` },
      { label: 'NCISAA girls soccer bracket, 2021–22', url: `${ARCHIVE}17&years=2021-2022` },
      { label: 'NCISAA girls soccer bracket, 2022–23', url: `${ARCHIVE}17&years=2022-2023` },
      { label: 'NCISAA girls soccer bracket, 2023–24', url: `${ARCHIVE}17&years=2023-2024` },
      { label: 'NCISAA girls soccer bracket, 2024–25', url: `${ARCHIVE}17&years=2024-2025` },
      { label: 'NCISAA boys soccer bracket, 2023–24', url: `${ARCHIVE}8&years=2023-2024` },
      { label: 'NCISAA boys soccer bracket, 2024–25', url: `${ARCHIVE}8&years=2024-2025` },
      { label: 'NCISAA girls lacrosse bracket, 2021–22', url: `${ARCHIVE}19&years=2021-2022` },
      { label: 'NCISAA girls lacrosse bracket, 2025–26', url: `${ARCHIVE}19&years=2025-2026` },
      { label: 'NCISAA boys basketball bracket, 2023–24', url: `${ARCHIVE}13&years=2023-2024` },
      { label: 'NCISAA girls basketball bracket, 2020–21', url: `${ARCHIVE}23&years=2020-2021` },
      { label: 'NCISAA cross country results, 2020', url: `${XC}NCISAA_XC_Championships_2020/` },
      { label: 'NCISAA cross country results, 2021', url: `${XC}NCISAA_XC_Championships_2021/` },
      { label: 'NCISAA cross country results, 2023', url: `${XC}NCISAA_Cross_Country_Championships_2023/` },
      { label: 'NCISAA swimming team scores, 2022', url: `${SWIM}Div%203%20Final_Team_Ind.pdf` },
      { label: 'NCISAA swimming results, 2024', url: `${SWIM}2024/2024%20NCISAA%20D3%20results.pdf` },
      { label: 'davidsonday.org — History & Achievements', url: HISTORY },
    ],
  },

  /* ----------------------------------------------------------- 1c record -- */
  record: {
    headline:
      'Seven state championships in 2023–24 — the most of any 2A school that year — then four, then one. In fall 2026 it won two more: volleyball and girls tennis.',
    subhead:
      "Boys tennis was the only title survivor of 2025–26, its fourth straight; girls soccer's three-peat ended the same year.",
    seasonLabels: ["'23–24", "'24–25", "'25–26"],
    rows: [
      {
        program: 'Boys Tennis',
        cells: [
          { result: 'STATE', record: '5–0 final' },
          { result: 'STATE', record: '5–2 final' },
          { result: 'STATE', record: '5–0 final' },
        ],
        note: 'Four straight, 2023–2026; blanked Cape Fear Academy in 2026',
      },
      {
        program: 'Volleyball',
        cells: [
          { result: 'STATE', record: '24–4–2' },
          { result: 'STATE', record: '24–4' },
          // MaxPreps prints the final season record, 18-11, final included (2025-26
          // schedule, read in Chrome 2026-12-06); the school publishes none.
          { result: 'RUNNER-UP', record: '18–11' },
        ],
        note: 'Lost the 2025 final 1–3 to Wake Christian; won again in fall 2026',
      },
      {
        program: 'Girls Soccer',
        cells: [
          { result: 'STATE', record: '18–3' },
          { result: 'STATE', record: '14–2' },
          { result: 'NONE', record: '3–11' },
        ],
        note: 'Three-peat ended with a first-round exit',
      },
      {
        program: 'Boys Soccer',
        cells: [
          { result: 'STATE', record: '17–3' },
          { result: 'STATE', record: '17–4' },
          { result: 'NONE' },
        ],
        note: 'Two straight titles; lost the 2025 quarterfinal 2–3',
      },
      {
        program: 'Boys Basketball',
        cells: [
          { result: 'STATE', record: '24–7' },
          { result: 'SEMIFINAL', record: '22–13' },
          { result: 'SEMIFINAL', record: '23–11' },
        ],
        note: 'Lost the 2026 semi to eventual champion Greensboro Day',
      },
      {
        program: 'Cross Country (B & G)',
        cells: [
          { result: 'STATE x2', record: 'meet-scored' },
          { result: 'NONE' },
          { result: 'NONE' },
        ],
        note: 'Both squads won in 2023–24; GRACE Christian took both in 2025',
      },
      {
        program: 'Girls Basketball',
        cells: [
          { result: 'NONE' },
          { result: 'NONE' },
          { result: 'NONE', record: '0–6' },
        ],
        note: 'Seven different head coaches in the eight seasons on record',
      },
      // Appended 2026-12-06 (plan consistency7, X1 · DD-W1) from the Cup point sources'
      // own evidence: the NCISAA archive (sport=19, 2025-2026, Division 2 girls
      // lacrosse; Davidson Day reached neither earlier final) and the 2024 NCISAA
      // Division III swimming results PDF. No record is typed for a runner-up cell.
      {
        program: 'Girls Lacrosse',
        cells: [{ result: 'NONE' }, { result: 'NONE' }, { result: 'RUNNER-UP' }],
        note: 'Lost the 2026 final 9–10 to Asheville School',
      },
      {
        program: 'Boys Swimming',
        cells: [{ result: 'RUNNER-UP' }, { result: 'NONE' }, { result: 'NONE' }],
        note: 'Second at the 2024 Division III meet with 212 points, behind Trinity School of Durham and Chapel Hill’s 341.5',
      },
    ],
    didNotWin:
      'In 2025–26: volleyball (Wake Christian) · girls soccer (Gaston Christian) · boys basketball (Greensboro Day, which also eliminated Davidson Day in the semifinal) · both cross country titles (GRACE Christian of Raleigh) · boys soccer (Trinity Academy eliminated the Patriots in the quarterfinals) · girls lacrosse (Asheville School, in the final).',
    // Every cumulative bar is the last three complete seasons, 2023–24 to 2025–26, no more
    // (user, 2026-12-06, plan consistency7); ties count half.
    bars: [
      // 24-4-2 + 24-4 + 18-11 (MaxPreps; the 2025-26 schedule page prints 18-11, final
      // included) = the card's three cells.
      { program: 'Volleyball', record: '66–19–2', pct: 0.77, period: { from: '2023–24', to: '2025–26' } }, // (66 + 1) ÷ 87
      // 24–7 + 22–13 + 23–11 (card cells).
      { program: 'Boys Basketball', record: '69–31', pct: 0.69, period: { from: '2023–24', to: '2025–26' } },
      // 17-3 + 17-4 + 8-13 (MaxPreps; 2025-26 from its schedule page, read in Chrome 2026-12-06).
      { program: 'Boys Soccer', record: '42–20', pct: 0.677, period: { from: '2023–24', to: '2025–26' } },
      // Highlight bar: the program's 2019–20 peak season, beside the 3-season record.
      { program: 'Boys Basketball', record: '30–1', pct: 0.968, period: { from: '2019–20' }, tag: 'PEAK' },
    ],
    seasonDetail: [
      {
        // The editorial framing ("the peak") lives in `text`, which is extracted
        // for translation; `program` is a skipped sport/season identifier, so a
        // phrase left here ships English to every locale. Same fix shape as the
        // Gaston Day `ensembles` case in src/data/overlays/NOTES.md.
        program: '2023–24',
        text: 'The peak. Seven state titles in one year, the most of any 2A school in the NCISAA: boys and girls soccer, volleyball, boys and girls cross country, boys basketball and boys tennis. That year also brought the Wells Fargo Cup for all-sports excellence.',
      },
      {
        program: 'Boys Basketball',
        text: 'The historic peak was 2019–20: 30–1, ranked No. 5 in North Carolina, and the NCISAA 2A championship, led by senior C.J. Huntley. In 2025–26 the Patriots went 23–11 under new coach Gary Ellington. They beat Oak Hill Academy 86–79, handing that national program its first loss of the season. They then lost the state semifinal to Greensboro Day.',
      },
      {
        program: '2025–26',
        text: "A down year. Girls soccer's three-peat and boys soccer's two-year title run both ended, volleyball lost the final, and both cross country titles went elsewhere. Girls soccer fell from 14–2 champions to 3–11. There were coaching changes too. Soccer changed hands after 2024–25, and girls basketball has had seven head coaches in the eight seasons on record.",
      },
    ],
    sources: [
      { label: 'HighSchoolOT — 2025–26 NCISAA champions', url: CHAMPS_26 },
      { label: 'MaxPreps — Davidson Day boys soccer, 2025–26 schedule', url: 'https://www.maxpreps.com/nc/davidson/davidson-day-patriots/soccer/25-26/schedule/' },
      { label: 'MaxPreps — Davidson Day volleyball, 2025–26 schedule', url: 'https://www.maxpreps.com/nc/davidson/davidson-day-patriots/volleyball/25-26/schedule/' },
      {
        label: '2023–24 NCISAA champions',
        url: 'https://www.highschoolot.com/story/the-2023-24-ncisaa-team-state-champions-in-every-sport/21461689/',
      },
      {
        label: 'MaxPreps — beat Oak Hill Academy',
        url: 'https://www.maxpreps.com/news/DENPuVfqpEmRw2iffpG6ew/basketball-recap-oak-hill-academys-undefeated-season-over-after-six-games.htm',
      },
      { label: 'davidsonday.org — History & Achievements', url: HISTORY },
      { label: 'NCISAA boys tennis bracket, 2024–25', url: `${ARCHIVE}16&years=2024-2025` },
      { label: 'NCISAA boys soccer bracket, 2022–23', url: `${ARCHIVE}8&years=2022-2023` },
      { label: 'NCISAA boys soccer bracket, 2025–26', url: `${ARCHIVE}8&years=2025-2026` },
      { label: 'NCISAA volleyball bracket, 2025–26', url: `${ARCHIVE}12&years=2025-2026` },
      { label: 'NCISAA volleyball bracket, 2026–27', url: `${ARCHIVE}12&currentyear=1` },
      { label: 'NCISAA girls tennis bracket, 2026–27', url: `${ARCHIVE}11&currentyear=1` },
    ],
  },

  /* --------------------------------------------------------- 1d pipeline -- */
  pipeline: {
    headline:
      'Twenty-one known college commitments across 2024–26, thirteen of them Division I and five Power 4 — a high conversion rate for a 565-student school.',
    subhead:
      'Basketball leads with seven commits. Five signed with North Carolina, Clemson, Dayton, Furman and Wofford, and one with Division II Charleston (WV). The seventh is a preferred walk-on (promised a roster spot, without athletic aid) at Duke. Soccer has six, from NC State and Villanova to three Division III programs. The Class of 2026 also sent two lacrosse players to Division II and two track athletes to Division III.',
    funnel: [
      {
        label: 'Committed to college athletics',
        hint: '(all divisions, 2024–26)',
        derive: 'all',
        width: 1,
        shade: 'pale',
        toVerify: true,
      },
      { label: 'NCAA Division I', hint: '(any conference)', derive: 'd1', width: 0.62, shade: 'mid' },
      {
        label: 'Power 4',
        hint: '(SEC · Big Ten · ACC · Big 12)',
        derive: 'p4',
        width: 0.24,
        shade: 'full',
      },
    ],
    funnelNote:
      'There may be more commitments than the ones shown here. The school published a seven-athlete signing list for the Class of 2025. Its 2025–26 Athletics Recap names all eight collegiate athletes in the Class of 2026. Every other 2024–26 row on this card is confirmed on the college’s own roster. The school published no list for the Class of 2024, so that class may still be understated. Collegiate athlete is the school’s term. This card counts collegiate athletes, with or without a scholarship. Nick Arnold joined Duke as a preferred walk-on. Division III programs such as Chicago, Roanoke, Sewanee, Emory and Berry award no athletic scholarships. The school says more than 100 Davidson Day athletes have gone on to compete at 80 different colleges.',
    sportBars: [
      { sport: 'Basketball', match: ['Boys Basketball'] },
      { sport: 'Soccer', match: ['Girls Soccer', 'Boys Soccer'] },
      { sport: 'Volleyball', match: ['Volleyball'] },
      { sport: 'Lacrosse', match: ['Girls Lacrosse'] },
      { sport: 'Track & Field', match: ['Track & Field'] },
      { sport: 'Swimming', match: ['Swimming'] },
      { sport: 'Equestrian', match: ['Equestrian'] },
    ],
    realityCheck:
      'The unusual thing about this pipeline is still the ratio: thirteen of the twenty-one known commitments are Division I. Basketball remains the biggest source, with seven college commitments in three classes. Soccer is close behind with six, including a Big East defender at Villanova and an ACC signee at NC State. The Class of 2026 added two lacrosse players bound for Division II and two track athletes bound for Division III. So athletes outside basketball now have examples of their own.',
    rankedRecruits:
      'Three four-star basketball recruits in back-to-back classes: Cody Peck ’26 and Isaiah Denis ’25 by 247Sports, and Will Stevens ’26 by On3. Peck is ranked No. 82 nationally in 247Sports’ own ranking (No. 120 in its Composite) and No. 99 by ESPN. He transferred in from IMG Academy for his senior year and chose Dayton over Creighton, Tennessee and Miami. Denis was No. 56 in the On3 Industry ranking, and No. 1 in North Carolina in 247Sports’ own ranking, before signing with UNC. Stevens, a 6-foot-10 center, was No. 1 in NC per On3 and committed to Clemson over Vanderbilt and South Carolina.',
    roster: [
      { cls: "'26", name: 'Will Stevens', sport: 'Boys Basketball', college: 'Clemson', conf: 'ACC', level: 'P4',
        rank247: { national: 186, state: 4, url: 'https://247sports.com/player/will-stevens-46149054/' } },
      { cls: "'26", name: 'Nick Arnold', sport: 'Boys Basketball', college: 'Duke', conf: 'ACC', level: 'P4' },
      { cls: "'26", name: 'Kipenzi Perry', sport: 'Girls Soccer', college: 'NC State', conf: 'ACC', level: 'P4' },
      { cls: "'26", name: 'Cody Peck', sport: 'Boys Basketball', college: 'Dayton', conf: 'Atlantic 10', level: 'D1',
        rank247: { national: 120, state: 2, url: 'https://247sports.com/player/cody-peck-46150042/' } },
      { cls: "'26", name: 'Molly Brown', sport: 'Girls Lacrosse', college: 'Flagler', conf: 'Peach Belt', level: 'D2' },
      { cls: "'26", name: 'Izzy Pierce', sport: 'Girls Lacrosse', college: 'Wingate', conf: 'South Atlantic', level: 'D2' },
      { cls: "'26", name: 'Alex Haponik', sport: 'Track & Field', college: 'Emory', conf: 'UAA', level: 'D3' },
      { cls: "'26", name: 'Sean Hayes', sport: 'Track & Field', college: 'Berry', conf: 'SAA', level: 'D3' },
      { cls: "'25", name: 'Isaiah Denis', sport: 'Boys Basketball', college: 'North Carolina', conf: 'ACC', level: 'P4',
        rank247: { national: 79, state: 4, url: 'https://247sports.com/player/isaiah-denis-46142390/' } },
      { cls: "'25", name: 'Abbie Gordon', sport: 'Equestrian', college: 'Georgia', conf: 'SEC', level: 'P4' },
      { cls: "'25", name: 'Matthew Doty', sport: 'Swimming', college: 'Air Force', conf: 'Mountain West', level: 'D1' },
      { cls: "'25", name: 'Jordin Glass', sport: 'Volleyball', college: 'UT Chattanooga', conf: 'Southern', level: 'D1' },
      { cls: "'25", name: 'Kaydee Smith', sport: 'Volleyball', college: 'Alabama A&M', conf: 'SWAC', level: 'D1' },
      { cls: "'25", name: 'Isabel Seifert', sport: 'Girls Soccer', college: 'Richmond', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'25", name: 'Levon Jacobs', sport: 'Boys Basketball', college: 'Charleston (WV)', conf: 'Mountain East', level: 'D2' },
      { cls: "'25", name: 'Domenic Desmond', sport: 'Boys Soccer', college: 'Sewanee', conf: 'SAA', level: 'D3' },
      { cls: "'25", name: 'Parker Laatsch', sport: 'Boys Soccer', college: 'Roanoke', conf: 'ODAC', level: 'D3' },
      { cls: "'24", name: 'Mason Smith', sport: 'Boys Basketball', college: 'Furman', conf: 'Southern', level: 'D1' },
      { cls: "'24", name: 'Hank Neace', sport: 'Boys Basketball', college: 'Wofford', conf: 'Southern', level: 'D1' },
      { cls: "'24", name: 'Jasper Zulman', sport: 'Boys Soccer', college: 'Villanova', conf: 'Big East', level: 'D1' },
      { cls: "'24", name: 'Chase Perry', sport: 'Boys Soccer', college: 'Chicago', conf: 'UAA', level: 'D3' },
      // Class of 2027 — public commitments, verbal or signed; not in the funnel or the window Compare rows
      { cls: "'27", name: 'Gabe Polk', sport: 'Boys Tennis', college: 'Centre', conf: 'SAA', level: 'D3' },
      { cls: "'27", name: 'Colin Cerminara', sport: 'Boys Tennis', college: 'Emory', conf: 'UAA', level: 'D3' },
    ],
    rosterNote:
      'The Class of 2024 is listed from college rosters, because the school published no signing list for that year. The Class of 2026 is complete: the school’s 2025–26 Athletics Recap names all eight. Each college is the one the athlete signed with out of Davidson Day. This site added the level labels and conferences from each college’s NCAA status. Flagler competes in the Peach Belt Conference through 2026–27 and joins the Sunshine State Conference in 2027–28. The Class of 2027 rows are current seniors with a public commitment, verbal or signed. These rows are not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the class graduates. They are counted in Current seniors committed.',
    sources: [
      {
        label: 'davidsonday.org — seven athletes sign letters of intent',
        url: 'https://www.davidsonday.org/p/~board/all-school-news/post/seven-davidson-day-student-athletes-sign-national-letters-of-intent',
      },
      { label: '247Sports — Cody Peck', url: 'https://247sports.com/player/cody-peck-46150042/' },
      {
        label: 'On3 — Isaiah Denis commits to UNC',
        url: 'https://www.on3.com/news/north-carolina-basketball-isaiah-denis-commits-to-tar-heels-hubert-davis/',
      },
      { label: 'On3 — Will Stevens commits to Clemson', url: 'https://www.on3.com/rivals/news/4-star-pf-will-stevens-commits-to-clemson/' },
      {
        label: '247Sports Composite — 2025 North Carolina boys basketball rankings',
        url: 'https://247sports.com/season/2025-basketball/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC',
      },
      { label: 'School Profile 2026–27 (Class of 2026 collegiate athletes)', url: PROFILE },
      { label: 'Davidson Day — 2025–26 Athletics Recap (Collegiate Athletes, p.3)', url: RECAP },
      { label: 'Duke — 2026–27 men’s basketball roster', url: 'https://goduke.com/sports/mens-basketball/roster' },
      { label: 'News & Observer via Yahoo — Nick Arnold joins Duke as a preferred walk-on', url: 'https://sports.yahoo.com/articles/did-duke-basketball-just-next-101500311.html' },
      { label: 'TopDrawerSoccer — recruiting roundup, Sept. 2024 (Perry to NC State)', url: 'https://www.topdrawersoccer.com/club-soccer-articles/recruiting-roundup:-september-9-15_aid53778' },
      { label: 'HighSchoolOT — 2026 all-state girls lacrosse (Brown, Pierce)', url: 'https://www.highschoolot.com/story/the-2026-highschoolot-all-state-girls-lacrosse-team/22375831/' },
      { label: 'Wingate — Izzy Pierce, 2027 roster', url: 'https://wingatebulldogs.com/sports/womens-lacrosse/roster/izzy-pierce/14800' },
      { label: 'Emory — 2026 men’s cross country roster', url: 'https://emoryathletics.com/sports/mens-cross-country/roster' },
      { label: 'Furman — 2024–25 men’s basketball roster', url: 'https://furmanpaladins.com/sports/mens-basketball/roster/2024-25' },
      { label: 'Wofford — 2024–25 men’s basketball roster', url: 'https://athletics.wofford.edu/sports/mens-basketball/roster/2024-25' },
      { label: 'Villanova — men’s soccer roster', url: 'https://villanova.com/sports/mens-soccer/roster' },
      { label: 'UChicago — men’s soccer roster', url: 'https://athletics.uchicago.edu/sports/mens-soccer/roster' },
      { label: 'Roanoke — men’s soccer roster', url: 'https://roanokemaroons.com/sports/mens-soccer/roster' },
      { label: 'University of Charleston — 2025–26 men’s basketball statistics', url: 'https://ucgoldeneagles.com/sports/mens-basketball/stats/2025-26' },
      { label: 'RealGM — Davidson Day School basketball players', url: 'https://basketball.realgm.com/highschool/teams/6173/Davidson-Day-School' },
      { label: 'HighSchoolOT — NC boys soccer recruiting tracker', url: 'https://www.highschoolot.com/story/north-carolina-high-school-boys-soccer-recruiting-tracker/21024526/' },
      { label: 'Davidson Day on Instagram — Gabe Polk to Centre', url: 'https://www.instagram.com/p/DfIisqUEuqS/' },
      { label: 'Davidson Day on Instagram — Colin Cerminara to Emory', url: 'https://www.instagram.com/p/DfNW8gwls1q/' },
    ],
  },

  /* ----------------------------------------------------------- 1e honors -- */
  honors: {
    headline:
      'An NBA two-way signing, a Heisman finalist quarterback, a WNBA draft pick and a NASCAR Cup Series driver.',
    // The Cam Reddish correction lives in the file header and the research note,
    // not here: a parent reading this card has no reason to think he ever
    // attended, so surfacing the denial would raise a question nobody asked and
    // put another school's athlete on Davidson Day's page.
    subhead:
      'Professional reach across three leagues (NBA, NFL and WNBA) and NASCAR.',
    pros: [
      {
        kicker: "NBA · Class of '20",
        name: 'C.J. Huntley',
        detail:
          'Signed a two-way contract with the Phoenix Suns in June 2025 and made his NBA debut in 2025–26 — the first Appalachian State player to appear in an NBA game since 1952. He led Davidson Day to its 30–1 state title season.',
        path: 'Davidson Day → Appalachian State → Phoenix Suns',
      },
      {
        kicker: "NFL · Class of '14",
        name: 'Will Grier',
        detail:
          'Third-round pick in the 2019 NFL Draft and fourth in the 2018 Heisman voting. As a Davidson Day senior he threw for 837 yards and 10 touchdowns in a single game.',
        path: 'Davidson Day → Florida / West Virginia → NFL',
      },
      {
        kicker: "WNBA · Class of '17",
        name: 'Maya Caldwell',
        detail:
          'Drafted 33rd overall by the Indiana Fever in 2021 after an SEC career at Georgia; has played for Atlanta and Indiana and professionally in Israel, Turkey and Spain.',
        path: 'Davidson Day → Georgia → WNBA',
      },
      {
        kicker: 'NASCAR Cup Series',
        name: 'John Hunter Nemechek',
        detail:
          '2021 NASCAR Truck Series regular-season champion with 13 Truck and 11 Xfinity Series wins, now driving the No. 42 Toyota for Legacy Motor Club.',
        path: 'Davidson Day → NASCAR',
      },
    ],
    honors: [
      {
        label: 'Gatorade Player of the Year',
        text: 'Will Grier won it twice in North Carolina, alongside national Player of the Year honors from Parade Magazine and ABC Future Stars, and an Army All-American selection.',
        tag: 'Statewide + national',
      },
      {
        label: 'Individual state champions',
        text: '37 individual state championships. Melissa Zammitti ’17 alone won ten across distance events in three varsity years; Matt Doty and Logan Zucker dominated the pool. In 2025–26 the school added an individual state title in the girls’ 200 meters.',
        tag: 'Statewide',
      },
      {
        label: 'Team state championships',
        text: 'The school’s page counts 37 team titles across 13 programs — girls soccer leads with six, and the school has won the NCISAA Wells Fargo Cup twice, in 2019–20 and 2023–24. In 2025–26 it had five NCISAA state runners-up: volleyball and girls lacrosse, plus the girls’ 100 meters, boys shot put and boys discus in track and field.',
        tag: 'Program-wide',
      },
      {
        label: 'All-state selections',
        text: 'More than 150 NCISAA All-State athletes all-time. Seven Patriots earned spring 2026 all-state honors across girls lacrosse, girls soccer and boys tennis. The school’s 2026–27 profile counts 16 NCISAA all-state selections across 2025–26.',
        tag: 'Statewide',
        tagStyle: 'outline',
      },
      {
        label: 'Patriot Athletic Hall of Fame',
        text: 'Created in 2025 with eight inductees in its inaugural class: Lamar Briggs · Maya Caldwell · Rashun Davis · Jenny Falcone · Will Grier · Aaron Seward · Melissa Zammitti · contributors Chuck and Karen Wolter, inducted together. It inducts a class every other year, next in 2027.',
        tag: 'School culture signal',
        tagStyle: 'outline',
      },
    ],
    sources: [
      { label: 'davidsonday.org — History & Achievements', url: HISTORY },
      { label: 'School Profile 2026–27 (2025–26 Patriots Review)', url: PROFILE },
      { label: 'NCISAA Division 2 track and field results, 2026', url: `${TRACK_26}index.html` },
      { label: 'NCISAA volleyball bracket, 2025–26', url: `${ARCHIVE}12&years=2025-2026` },
      { label: 'NCISAA girls lacrosse bracket, 2025–26', url: `${ARCHIVE}19&years=2025-2026` },
      {
        label: 'davidsonday.org — Patriot Athletic Hall of Fame',
        url: 'https://www.davidsonday.org/athletics/patriot-athletic-hall-of-fame',
      },
      {
        label: 'HighSchoolOT — Huntley signs with the Suns',
        url: 'https://www.highschoolot.com/story/c-j-huntley-davidson-day-and-appalachian-state-grad-signs-two-way-contract-with-the-phoenix-suns/22067021/',
      },
      { label: 'Wikipedia — John Hunter Nemechek', url: 'https://en.wikipedia.org/wiki/John_Hunter_Nemechek' },
    ],
  },

  /* --------------------------------------------------------- 1f coaching -- */
  coaching: {
    headline:
      'A 319-win, two-time state champion took over boys basketball in 2025 — and won 23 games plus a victory over Oak Hill in year one.',
    subhead:
      'Athletic Director: Chris Turner. Some teams have kept the same coach for years, and others have changed coaches often.',
    featured: [
      {
        kicker: 'The pedigree hire · Boys Basketball, since 2025',
        name: 'Gary Ellington',
        stats: [
          { value: '319–143', label: 'over 17 years at Weddington HS' },
          { value: '2', label: 'NCHSAA state championships' },
          { value: '9×', label: 'conference Coach of the Year' },
        ],
        detail:
          'A genuinely significant hire. His record: two state titles, nine conference championships, eight Sweet 16 appearances and two North Carolina Basketball Coaches Association Coach of the Year awards. In year one at Davidson Day he went 23–11, reached the state semifinal and beat Oak Hill Academy. He also serves as the Upper School Strength Teacher, the only strength-training role the school lists.',
      },
      {
        kicker: 'The continuity anchor · Soccer, 2017–2025',
        name: 'Brad Laatsch',
        stats: [
          { value: '8+ yrs', label: 'heading both boys and girls soccer' },
          { value: '5', label: 'state titles across the two programs' },
          { value: '63–15–1', label: 'boys record, 2021–22 to 2024–25' },
        ],
        detail:
          'The longest known head-coaching run at the school, and the clearest example of what continuity brings. He rebuilt boys soccer from 7–13 in 2019–20 to 17–4 and a No. 9 state ranking, winning two straight titles (2023, 2024). Girls soccer won three more under him (2023–2025). Both programs had a much harder year in 2025–26, the season after he left. Girls soccer went from 14–2 to 3–11.',
      },
    ],
    tenure: [
      { name: 'Catherine Glass', role: 'Volleyball · Assistant AD', width: 1, since: 'since ~2017' },
      { name: 'Brad Laatsch', role: 'Boys & Girls Soccer', width: 0.95, since: '2017–2025' },
      { name: 'Chris Turner', role: 'Director of Athletics', width: 0.4, since: 'tenure', toVerify: true },
      { name: 'Gary Ellington', role: 'Boys Basketball · Strength Teacher', width: 0.12, since: 'since 2025' },
      { name: 'Mallorie Haines', role: "Girls Basketball — Davidson Day '21 alum", width: 0.12, since: 'since 2025' },
      { name: 'P. Letourneau', role: 'Soccer — succeeded Laatsch', width: 0.12, since: 'since 2025' },
    ],
    worthKnowing:
      'head coaches are listed here for only three of the school’s sports: volleyball, soccer and basketball. The school does not publish a coaching directory, and its athletics website is offline. Volleyball’s Catherine Glass and soccer’s Brad Laatsch have had long tenures that produced titles. Basketball is the opposite, with at least seven boys head coaches since 2008 and seven girls head coaches across the eight seasons with published records. The 2024 title-winning coach, James Long, left for the college ranks a season later.',
    sources: [
      { label: 'davidsonday.org — Athletics', url: ATHLETICS },
      {
        label: 'davidsonday.org — new varsity boys basketball head coach',
        url: 'https://www.davidsonday.org/p/~board/all-school-news/post/davidson-day-announces-new-varsity-boys-basketball-head-coach',
      },
      {
        label: 'MaxPreps — boys basketball history',
        url: 'https://www.maxpreps.com/nc/davidson/davidson-day-patriots/basketball/history/',
      },
    ],
  },

  /* 1f Facilities & Athlete Care — intentionally omitted. See the header note:
     two venue names with one sentence between them, zero published specs, and
     exactly one verifiable athlete-care data point. Genuinely absent public
     record, not a research shortfall.

     1g National Stage & NIL — intentionally omitted. No national top-25
     appearance in any sport in any year, and zero named NIL deals. */
}
