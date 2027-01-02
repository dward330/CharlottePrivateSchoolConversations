// Charlotte Catholic High School — the eight Sports cards.
//
// ⚠️ CCHS IS AN NCHSAA SCHOOL, NOT NCISAA. It is a private school competing in
// North Carolina's PUBLIC state association — one of only four parochial members
// — currently in Division 6A, Southern Carolina Split 6A/7A Conference. Every
// other school in this app plays NCISAA. Championship counts, conference records
// and win-loss ledgers here therefore come from a different governing body and
// are not directly comparable to the rest of the roster. The TitleResult type's
// doc comment says "NCISAA state champion"; for this school every title chip
// means an NCHSAA title, which is said on the card itself. The Cup card's scoring,
// heading and table differ for the same reason.
//
// ⚠️ COMMIT DATA PROVENANCE. The commitment roster below was table-parsed from
// three named articles and each athlete checked individually. It deliberately
// does NOT use the NCFootballNews commitment tracker: read through page
// summarization that source returns ~18 "Charlotte Catholic" commits, while its
// raw HTML shows only ~4 — the rest belong to Providence Day and Charlotte
// Christian, both already in this app (Leo Delaney and Zaid Lott are live in
// src/data/sportsPrograms/providence-day.ts). None of the 35 athletes below is
// one of those canary names.
//
// Three counting rules applied here:
//  1. Attribute by GRADUATING school. Cannon Ridinger attended Charlotte Country
//     Day (also in this app) before graduating from CCHS, so he counts here and
//     must not also be counted for Country Day.
//  2. Mary Catherine Farley (Wofford) is EXCLUDED — she appears on the signing
//     list but never on a college roster, failing the corroboration bar every
//     other athlete here clears. Including her would make D1 26 rather than 25.
//  3. Evan MacIntyre counts P4 at COMMITMENT time (signed Indiana); he has since
//     transferred to Belmont Abbey via JUCO. The row records the commitment.
//
// See source-material/sports/charlotte-catholic/ for the hard data and URLs.

import type { SportsProgram } from '../sportsProgram.ts'

const PROFILE_2627 =
  'https://resources.finalsite.net/images/v1787830297/charlottecatholicorg/ihsker6gva69wmhq5agy/2026-2027CCHSSchoolProfile.pdf'
const SIGN24 =
  'https://catholicnewsherald.com/94-news/schools/9839-15-cchs-student-athletes-commit-to-college-sports'
const SIGN25 = 'https://sports.yahoo.com/national-signing-day-where-charlotte-111500239.html'
const SIGN26 =
  'https://catholicnewsherald.com/94-news/schools/12397-college-signing-day-big-dreams-bigger-futures'
const GSOCCER26 =
  'https://www.highschoolot.com/story/nchsaa-6a-girls-soccer-championship-2026-charlotte-catholic-jacksonville/22362945/'
const BLAX26 =
  'https://www.highschoolot.com/story/leonards-goal-gives-charlotte-catholic-a-1a-6a-boys-lacrosse-title-over-middle-creek/22363031/'
const GLAX26 =
  'https://www.highschoolot.com/story/tan-s-ot-goal-lifts-charlotte-catholic-1a-6a-title-over-east-chapel-hill/22362987/'
const MAXPREPS = 'https://www.maxpreps.com/nc/charlotte/charlotte-catholic-cougars/football/'
const NCHSAA = 'https://www.nchsaa.org/'

export const charlotteCatholic: SportsProgram = {
  offered: {
    headline: '20 sports across three seasons, played against the state’s public schools.',
    subhead:
      'CCHS is one of only four parochial schools in the NCHSAA, so a Cougars team is measured against North Carolina’s largest public programs rather than in a private-school bracket.',
    stats: [
      { value: '20', label: 'sports offered' },
      { value: '79', label: 'state championships since 2000' },
      { value: '10', label: 'Wachovia / Wells Fargo Cups' },
      { value: '1000+', label: 'alumni who went on to NCAA / NAIA / JUCO play' },
    ],
    seasons: [
      {
        name: 'Fall',
        note: 'NCHSAA fall season',
        sports: [
          { name: 'Cross Country', levels: ['V'] },
          { name: 'Field Hockey', levels: ['V'] },
          { name: 'Football', levels: ['V', 'JV'] },
          { name: 'Golf', levels: ['V'] },
          { name: 'Soccer', levels: ['V', 'JV'] },
          { name: 'Tennis', levels: ['V'] },
          { name: 'Volleyball', levels: ['V', 'JV'] },
          { name: 'Cheerleading', levels: ['V', 'JV'] },
          { name: 'Dance Team', levels: ['V'] },
        ],
      },
      {
        name: 'Winter',
        note: 'NCHSAA winter season',
        sports: [
          { name: 'Basketball', levels: ['V', 'JV'] },
          { name: 'Hockey', levels: ['V'] },
          { name: 'Indoor Track', levels: ['V'] },
          { name: 'Swimming and Diving', levels: ['V'] },
          { name: 'Wrestling', levels: ['V'] },
        ],
      },
      {
        name: 'Spring',
        note: 'NCHSAA spring season',
        sports: [
          { name: 'Baseball', levels: ['V', 'JV'] },
          { name: 'Lacrosse', levels: ['V', 'JV'] },
          { name: 'Mountain Biking', levels: ['V'] },
          { name: 'Rugby', levels: ['V'] },
          { name: 'Softball', levels: ['V', 'JV'] },
          { name: 'Track & Field', levels: ['V'] },
        ],
      },
    ],
    footnote:
      'The 20 sports and their names come from the school’s All Sports page. Soccer, Golf, Tennis, Basketball and Lacrosse each appear there once, and the school fields both boys’ and girls’ teams in each. The school keeps one list for the whole year, so the seasons above follow the standard NCHSAA calendar. Treat the level splits as a guide, because the sport pages do not include rosters or schedules. CCHS is a 9–12 school with no middle school, so no team carries an MS level.',
    sources: [
      { label: 'charlottecatholic.org — School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
      { label: 'NCHSAA all-time state cup winners', url: 'https://www.nchsaa.org/all-time-list-of-wells-fargo-state-cup-winners/' },
    ],
  },

  cup: {
    pointSources: [
      { sport: 'lacrosse', gender: 'girls', season: 'spring', titleYears: [2026], runnerUpYears: [2022, 2023, 2024] },
      { sport: 'swimmingDiving', gender: 'girls', season: 'winter', titleYears: [2021, 2026], runnerUpYears: [2023] },
      { sport: 'golf', gender: 'boys', season: 'spring', titleYears: [2021, 2022], runnerUpYears: [2026] },
      { sport: 'tennis', gender: 'girls', season: 'fall', titleYears: [2021, 2025] },
      { sport: 'lacrosse', gender: 'boys', season: 'spring', titleYears: [2026], runnerUpYears: [2023] },
      { sport: 'golf', gender: 'girls', season: 'fall', titleYears: [2025], runnerUpYears: [2024] },
      { sport: 'football', gender: 'boys', season: 'fall', titleYears: [2021] },
      { sport: 'soccer', gender: 'boys', season: 'fall', titleYears: [2025] },
      { sport: 'soccer', gender: 'girls', season: 'spring', titleYears: [2026] },
    ],
    sources: [
      { label: 'NCHSAA Wells Fargo Cup standings, 2025–26', url: `${NCHSAA}2025-2026-wells-fargo-cup-champions/` },
      { label: 'NCHSAA Wells Fargo Cup standings, 2024–25', url: `${NCHSAA}wells-fargo-state-cup-standings-update-2/` },
      { label: 'NCHSAA Wells Fargo Cup standings, 2023–24', url: `${NCHSAA}2023-24-wells-fargo-cup-winners/` },
      { label: 'NCHSAA Wells Fargo Cup standings, 2022–23', url: `${NCHSAA}nchsaa-announces-2022-2023-wells-fargo-cup-and-conference-cup-champions/` },
      { label: 'NCHSAA Wells Fargo Cup standings, 2021–22', url: `${NCHSAA}wells-fargo-state-cup-competition-winners-2021-22-announced/` },
      { label: 'NCHSAA Wells Fargo Cup standings, 2020–21', url: `${NCHSAA}2020-2021-wells-fargo-state-cup-winners-recognized/` },
      { label: 'NCHSAA Wells Fargo Cup scoring', url: `${NCHSAA}wells-fargo-cup/` },
      { label: 'NCHSAA all-time state cup winners', url: `${NCHSAA}all-time-list-of-wells-fargo-state-cup-winners/` },
      { label: 'NCHSAA sport list', url: `${NCHSAA}sports/` },
      { label: 'NCHSAA football state champions', url: `${NCHSAA}wp-content/uploads/2025/01/FB-State-Champion-List-thru-24.pdf` },
      { label: 'NCHSAA swimming and diving record book', url: `${NCHSAA}record-book/swimming-and-diving/` },
      { label: 'NCHSAA 4A swimming results, 2023', url: `${NCHSAA}sites/default/files/2023%20NCHSAA%204A%20State%20Swim%20%26%20Dive%20Championship%20Results.pdf` },
      { label: 'NCHSAA men’s golf record book', url: `${NCHSAA}record-book/mens-golf/` },
      { label: 'NCHSAA men’s golf championships, 2026', url: `${NCHSAA}2026-mens-golf-championships/` },
      { label: 'NCHSAA women’s golf championships, 2024', url: `${NCHSAA}2024-womens-golf-championships/` },
      { label: 'NCHSAA women’s golf championships, 2025', url: `${NCHSAA}2025-womens-golf-championships/` },
      { label: 'NCHSAA women’s dual team tennis champions', url: `${NCHSAA}wp-content/uploads/2023/11/Dual-team-state-champs.pdf` },
      { label: 'NCHSAA women’s dual team tennis, 2025', url: `${NCHSAA}2025-womens-dual-team-tennis-championships/` },
      { label: 'NCHSAA men’s lacrosse record book', url: `${NCHSAA}record-book/mens-lacrosse/` },
      { label: 'NCHSAA women’s lacrosse record book', url: `${NCHSAA}record-book/womens-lacrosse/` },
      { label: 'NCHSAA lacrosse championships, 2026', url: `${NCHSAA}2026-lacrosse-championships/` },
      { label: 'NCHSAA men’s soccer championships, 2025', url: `${NCHSAA}2025-mens-soccer-championships/` },
      { label: 'NCHSAA women’s soccer championships, 2026', url: `${NCHSAA}2026-womens-soccer-championships/` },
    ],
  },

  record: {
    // Fall 2026 (plan consistency7, CCHS-W2): girls golf and boys soccer won NCHSAA 6A
    // titles; fall 2026 tennis and football were not yet confirmed on 2026-12-06, so
    // the headline dates the four rather than recounting the year.
    headline: '79 state championships since 2000 — four in winter and spring 2026, then fall titles in girls golf and boys soccer.',
    subhead:
      'Girls soccer went undefeated; both lacrosse programs won in overtime, each ending a twelve-year drought. All NCHSAA titles.',
    seasonLabels: ['2024', '2025', '2026'],
    rows: [
      {
        program: 'Girls soccer',
        cells: [
          { result: 'NONE' },
          { result: 'NONE' },
          { result: 'STATE', record: 'undefeated' },
        ],
        note: 'Beat Jacksonville 1–0 in the NCHSAA 6A final and finished the year without a loss.',
      },
      {
        program: 'Boys lacrosse',
        cells: [
          { result: 'NONE' },
          { result: 'NONE' },
          { result: 'STATE', record: '9–8 (OT)' },
        ],
        note: 'Leonard’s overtime goal beat Middle Creek for the 1A-6A title — the program’s second, and first in twelve years.',
      },
      {
        program: 'Girls lacrosse',
        cells: [
          { result: 'RUNNER-UP' },
          { result: 'NONE' },
          { result: 'STATE', record: '9–8 (OT)' },
        ],
        note: 'Tan’s overtime goal beat East Chapel Hill for the 1A-6A title, ending a twelve-year drought.',
      },
      {
        program: 'Football',
        // Columns are the calendar year of each final, as in the Cup ledger: the
        // fall 2025 season sits under 2025 (moved from 2026, plan consistency CCHS-13).
        cells: [
          { result: 'NONE' },
          { result: 'NONE', record: '7–5' },
          { result: 'NONE' },
        ],
        note: '8 state titles from 11 championship-game appearances historically. The 2025 season finished 7–5 (3–3 conference): a 27–0 opening-round playoff win over A.C. Reynolds, then a second-round loss at Watauga.',
      },
      // Appended 2026-11-20 (plan consistency CCHS-13) from the check:cup-guarded
      // point sources above; years are the calendar year of each NCHSAA final.
      {
        program: 'Girls swimming & diving',
        cells: [{ result: 'NONE' }, { result: 'NONE' }, { result: 'STATE' }],
        note: 'NCHSAA champions in 2026, after a 2021 title and a 2023 runner-up finish.',
      },
      {
        program: 'Girls tennis',
        cells: [{ result: 'NONE' }, { result: 'STATE' }, { result: 'NONE' }],
        note: 'NCHSAA dual-team champions in fall 2025, as in 2021.',
      },
      {
        program: 'Girls golf',
        cells: [{ result: 'RUNNER-UP' }, { result: 'STATE' }, { result: 'STATE' }],
        note: 'Runner-up in fall 2024, then NCHSAA champions in fall 2025 and fall 2026.',
      },
      {
        program: 'Boys soccer',
        cells: [{ result: 'NONE' }, { result: 'STATE' }, { result: 'STATE' }],
        note: 'NCHSAA champions in fall 2025 and fall 2026.',
      },
      {
        program: 'Boys golf',
        cells: [{ result: 'NONE' }, { result: 'NONE' }, { result: 'RUNNER-UP' }],
        note: 'Runner-up in 2026, after titles in 2021 and 2022.',
      },
    ],
    didNotWin:
      'The rows above are the programs with published results in these years. CCHS does not publish a season-by-season list of titles. So a blank cell means no title is published for that year, not that the team lost. The 79-title total since 2000 is the school’s own figure and spans far more sports than the nine shown here.',
    // Last three complete seasons, 2023–24 to 2025–26, for every sport (user, 2026-12-06,
    // plan consistency7); ties count half. The school's own published figure wins where
    // it has one; otherwise MaxPreps. Sources per bar below; records in source-material.
    bars: [
      // 22-1 + 16-8 + 21-3 (MaxPreps).
      { program: 'Boys lacrosse', record: '59–12', pct: 0.831, period: { from: '2023–24', to: '2025–26' } },
      // 23-10 + 22-6-1 + 23-5 (MaxPreps; 2023–24 and 2024–25 = the old bars).
      { program: 'Baseball', record: '68–21–1', pct: 0.761, period: { from: '2023–24', to: '2025–26' } },
      // 9-4 + 9-3 + 7-5 (MaxPreps; 2025–26 = card).
      { program: 'Football', record: '25–12', pct: 0.676, period: { from: '2023–24', to: '2025–26' } },
    ],
    seasonDetail: [
      {
        program: 'Football 2025',
        text: '7–5 overall and 3–3 in the Southern Carolina 6A/7A conference across twelve games, playoffs included: a 27–0 opening-round win over A.C. Reynolds, then a 27–19 second-round loss at Watauga. The team scored 235 points and allowed 198.',
      },
      {
        program: 'Girls swimming, 2002–2015',
        text: 'Fourteen consecutive state championships — the longest title streak in the school’s history and the standout in its 79-title total.',
      },
    ],
    sources: [
      { label: 'charlottecatholic.org — School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
      { label: 'NCHSAA swimming and diving championships, 2026', url: 'https://www.nchsaa.org/2026-swimming-diving-championships/' },
      { label: 'highschoolot.com — 2026 NCHSAA 6A girls soccer final', url: GSOCCER26 },
      { label: 'highschoolot.com — 2026 NCHSAA 1A-6A boys lacrosse final', url: BLAX26 },
      { label: 'highschoolot.com — 2026 NCHSAA 1A-6A girls lacrosse final', url: GLAX26 },
      { label: 'maxpreps.com — Charlotte Catholic football', url: MAXPREPS },
      { label: 'NCHSAA women’s golf championships, 2026', url: `${NCHSAA}2026-womens-golf-championships/` },
      { label: 'NCHSAA men’s soccer championships, 2026', url: `${NCHSAA}2026-mens-soccer-championships/` },
      { label: 'MaxPreps — Charlotte Catholic boys lacrosse history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-catholic-cougars/lacrosse/history/' },
      { label: 'MaxPreps — Charlotte Catholic baseball history', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-catholic-cougars/baseball/history/' },
    ],
  },

  pipeline: {
    headline: '54 known college athletes across three graduating classes — 39 of them Division I and 15 Power Four.',
    subhead:
      'Every athlete below from the Classes of 2024–2026 is named in a signing-day article, a newspaper signing list or the college’s own roster.',
    funnel: [
      { label: 'Student body', hint: 'grades 9–12, 2023–24', count: '1,330', width: 1.0, shade: 'pale' },
      { label: 'Alumni who played in college', hint: 'NCAA / NAIA / JUCO, all years', count: '1000+', width: 0.62, shade: 'pale' },
      { label: 'Known commits', hint: 'Classes of 2024–2026', derive: 'all', width: 0.46, shade: 'mid' },
      { label: 'Division I', hint: 'includes Power Four', derive: 'd1', width: 0.33, shade: 'mid' },
      { label: 'Power Four', hint: 'ACC · Big Ten · Big 12 · SEC, plus Notre Dame', derive: 'p4', width: 0.13, shade: 'full' },
    ],
    funnelNote:
      'The 1000+ figure is the school’s own all-time count. It is not limited to these three classes, so it counts a different span of years from the rows beneath it. CCHS holds separate fall, winter and spring signing days and publishes no combined list. So graduates appear here once a signing article, a newspaper signing list or the college’s own roster names them. The real count may be higher.',
    sportBars: [
      { sport: 'Baseball', match: ['Baseball'] },
      { sport: 'Football', match: ['Football'] },
      { sport: 'Lacrosse', match: ['Lacrosse'] },
      { sport: 'Basketball', match: ['Basketball'] },
      { sport: 'Swim & dive', match: ['Swim & dive'] },
      { sport: 'Soccer', match: ['Soccer'] },
      { sport: 'Golf', match: ['Golf'] },
      { sport: 'Cross country / track', match: ['Cross country / track'] },
      { sport: 'Softball', match: ['Softball'] },
      { sport: 'Tennis', match: ['Tennis'] },
      { sport: 'Field hockey', match: ['Field hockey'] },
    ],
    realityCheck:
      'Baseball is now the school’s deepest pipeline, with 13 of the 54 athletes from the Classes of 2024–2026. They include Power Four signees at Duke, North Carolina, Virginia Tech, Arizona and NC State across three classes. Football and lacrosse follow with 11 each, and both lacrosse programs won state titles in 2026.',
    rankedRecruits:
      'Four football signees carry 247Sports Composite ranks. Among them, Jack Larsen (Notre Dame) was No. 15 in North Carolina in the Class of 2024. No CCHS athlete in these classes was a national top-100 recruit.',
    roster: [
      { cls: "'26", name: 'Alex Hoffman', sport: 'Baseball', college: 'Virginia Tech', conf: 'ACC', level: 'P4' },
      { cls: "'26", name: 'Quinn O’Rourke', sport: 'Baseball', college: 'University of Arizona', conf: 'Big 12', level: 'P4' },
      { cls: "'26", name: 'Cooper Gornet', sport: 'Baseball', college: 'NC State University', conf: 'ACC', level: 'P4' },
      { cls: "'26", name: 'Dominic Basrawala', sport: 'Football', college: 'Air Force Academy', conf: 'Mountain West', level: 'D1',
        rank247: { state: 82, url: 'https://247sports.com/player/dominic-basrawala-46150298/' } },
      { cls: "'26", name: 'Lukas Lupinski', sport: 'Football', college: 'Columbia University', conf: 'Ivy', level: 'D1' },
      { cls: "'26", name: 'Caden O’Neill', sport: 'Football', college: 'Furman University', conf: 'SoCon', level: 'D1' },
      { cls: "'26", name: 'Brady Marconi', sport: 'Baseball', college: 'College of Charleston', conf: 'CAA', level: 'D1' },
      { cls: "'26", name: 'Ben Bordeaux', sport: 'Baseball', college: 'Queens University of Charlotte', conf: 'ASUN', level: 'D1' },
      { cls: "'26", name: 'Mary Martin Spinner', sport: 'Soccer', college: 'College of Charleston', conf: 'CAA', level: 'D1' },
      { cls: "'26", name: 'Keanen Teeter', sport: 'Football', college: 'Lenoir-Rhyne University', conf: 'South Atlantic', level: 'D2' },
      { cls: "'26", name: 'Jack Siegel', sport: 'Basketball', college: 'Mars Hill University', conf: 'South Atlantic', level: 'D2' },
      { cls: "'26", name: 'Zach Deblitz', sport: 'Soccer', college: 'Hampden-Sydney College', conf: 'ODAC', level: 'D3' },
      { cls: "'26", name: 'Carter Garnett', sport: 'Football', college: 'Johns Hopkins University', conf: 'Centennial', level: 'D3' },
      { cls: "'26", name: 'Margueritte McPhillips', sport: 'Soccer', college: 'Connecticut College', conf: 'NESCAC', level: 'D3' },
      { cls: "'26", name: 'Duncan Smith', sport: 'Cross country / track', college: 'Washington and Lee University', conf: 'ODAC', level: 'D3' },
      { cls: "'25", name: 'Madison Baumgratz', sport: 'Lacrosse', college: 'Virginia Tech', conf: 'ACC', level: 'P4' },
      { cls: "'25", name: 'Will Guthrie', sport: 'Golf', college: 'University of Georgia', conf: 'SEC', level: 'P4' },
      { cls: "'25", name: 'Will Hartman', sport: 'Golf', college: 'Vanderbilt University', conf: 'SEC', level: 'P4' },
      { cls: "'25", name: 'Matt McKnight', sport: 'Baseball', college: 'North Carolina', conf: 'ACC', level: 'P4' },
      { cls: "'25", name: 'Giovanni Delissio', sport: 'Lacrosse', college: 'University of Detroit Mercy', conf: 'Horizon', level: 'D1' },
      { cls: "'25", name: 'Chris Eagan', sport: 'Basketball', college: 'American University', conf: 'Patriot', level: 'D1' },
      { cls: "'25", name: 'Cannon Ridinger', sport: 'Lacrosse', college: 'Providence College', conf: 'Big East', level: 'D1' },
      { cls: "'25", name: 'Max Sovie', sport: 'Lacrosse', college: 'Mercer University', conf: 'SoCon', level: 'D1' },
      { cls: "'25", name: 'Roman Hyland', sport: 'Football', college: 'U.S. Naval Academy', conf: 'American', level: 'D1' },
      { cls: "'25", name: 'Charlie Smith', sport: 'Football', college: 'Harvard University', conf: 'Ivy', level: 'D1',
        rank247: { state: 66, url: 'https://247sports.com/player/charlie-smith-46147891/' } },
      { cls: "'25", name: 'Jack Baade', sport: 'Football', college: 'Harvard University', conf: 'Ivy', level: 'D1' },
      { cls: "'25", name: 'Nick Bierman', sport: 'Football', college: 'Lafayette College', conf: 'Patriot', level: 'D1' },
      { cls: "'25", name: 'Luciano Salas', sport: 'Swim & dive', college: 'Queens University of Charlotte', conf: 'ASUN', level: 'D1' },
      { cls: "'25", name: 'Jon Fijalkowski', sport: 'Baseball', college: 'Clarion University', conf: 'PSAC', level: 'D2' },
      { cls: "'25", name: 'Will O’Rourke', sport: 'Baseball', college: 'Lenoir-Rhyne University', conf: 'South Atlantic', level: 'D2' },
      { cls: "'25", name: 'Luke Colwell', sport: 'Lacrosse', college: 'Randolph-Macon College', conf: 'ODAC', level: 'D3' },
      { cls: "'25", name: 'Brooks Griffith', sport: 'Lacrosse', college: 'University of Lynchburg', conf: 'ODAC', level: 'D3' },
      { cls: "'25", name: 'Brendan Leonard', sport: 'Lacrosse', college: 'Salisbury University', conf: 'Coast-To-Coast', level: 'D3' },
      { cls: "'25", name: 'Maggie Kernodle', sport: 'Basketball', college: 'Hamilton College', conf: 'NESCAC', level: 'D3' },
      { cls: "'24", name: 'Evan MacIntyre', sport: 'Baseball', college: 'Indiana University', conf: 'Big Ten', level: 'P4' },
      { cls: "'24", name: 'Lauren Bernardo', sport: 'Swim & dive', college: 'Louisiana State University', conf: 'SEC', level: 'P4' },
      { cls: "'24", name: 'Blanca Thomas', sport: 'Basketball', college: 'North Carolina', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Kate Daniels', sport: 'Lacrosse', college: 'University of Louisville', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Jack Hedrick', sport: 'Baseball', college: 'Duke University', conf: 'ACC', level: 'P4' },
      { cls: "'24", name: 'Jack Larsen', sport: 'Football', college: 'University of Notre Dame', conf: 'FBS Ind.', level: 'P4',
        rank247: { national: 481, state: 15, url: 'https://247sports.com/player/jack-larsen-46117223/' } },
      { cls: "'24", name: 'Logan Hill', sport: 'Cross country / track', college: 'University of South Carolina', conf: 'SEC', level: 'P4' },
      { cls: "'24", name: 'Logan Leckner', sport: 'Swim & dive', college: 'West Virginia University', conf: 'Big 12', level: 'P4' },
      { cls: "'24", name: 'Jack Ransom', sport: 'Lacrosse', college: 'Georgetown University', conf: 'Big East', level: 'D1' },
      { cls: "'24", name: 'Mark McMahon', sport: 'Lacrosse', college: 'St. Bonaventure University', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'24", name: 'John McKillop', sport: 'Baseball', college: 'West Point', conf: 'Patriot', level: 'D1' },
      { cls: "'24", name: 'Colin Mendicino', sport: 'Lacrosse', college: 'Towson University', conf: 'CAA', level: 'D1' },
      { cls: "'24", name: 'Mason Child', sport: 'Baseball', college: 'UNC Wilmington', conf: 'CAA', level: 'D1' },
      { cls: "'24", name: 'Gracynn Gough', sport: 'Basketball', college: 'College of the Holy Cross', conf: 'Patriot', level: 'D1' },
      { cls: "'24", name: 'Natalie Dominguez', sport: 'Softball', college: 'Yale University', conf: 'Ivy', level: 'D1' },
      { cls: "'24", name: 'Abby Druhan', sport: 'Swim & dive', college: 'University of Pennsylvania', conf: 'Ivy', level: 'D1' },
      { cls: "'24", name: 'Nick Segarra', sport: 'Football', college: 'Ohio University', conf: 'MAC', level: 'D1',
        rank247: { state: 52, url: 'https://247sports.com/player/nick-segarra-46135129/' } },
      { cls: "'24", name: 'Charlotte Bergman', sport: 'Tennis', college: 'Belmont Abbey College', conf: 'Conference Carolinas', level: 'D2' },
      { cls: "'24", name: 'Brody Roderick', sport: 'Baseball', college: 'Southern Wesleyan University', conf: 'Conference Carolinas', level: 'D2' },
      { cls: "'24", name: 'Molly Haskell', sport: 'Field hockey', college: 'Sewanee', conf: 'SAA', level: 'D3' },
      // Class of 2027 — public commitments, verbal or signed; not in the funnel or the window Compare rows
      { cls: "'27", name: 'James Hedley', sport: 'Lacrosse', college: 'University of North Carolina', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'John Hucko', sport: 'Baseball', college: 'Auburn University', conf: 'SEC', level: 'P4' },
      { cls: "'27", name: 'Griffin McKain', sport: 'Baseball', college: 'Clemson University', conf: 'ACC', level: 'P4' },
      { cls: "'27", name: 'Madi Hertzig', sport: 'Swim & dive', college: 'Yale University', conf: 'Ivy', level: 'D1' },
      { cls: "'27", name: 'Emmett Drensek', sport: 'Lacrosse', college: 'Bucknell University', conf: 'Patriot', level: 'D1' },
      { cls: "'27", name: 'Ellie Druhan', sport: 'Swim & dive', college: 'Vanderbilt University', conf: 'SEC', level: 'P4' },
      { cls: "'27", name: 'Reagan Leckner', sport: 'Swim & dive', college: 'West Virginia University', conf: 'Big 12', level: 'P4' },
      { cls: "'27", name: 'Jason Leonard', sport: 'Lacrosse', college: 'Air Force Academy', conf: 'ASUN', level: 'D1' },
      { cls: "'27", name: 'Elysia Dempsey', sport: 'Soccer', college: 'Furman University', conf: 'Southern', level: 'D1' },
      { cls: "'27", name: 'Savanna Leckner', sport: 'Soccer', college: 'Radford University', conf: 'Big South', level: 'D1' },
      { cls: "'27", name: 'Addison Thibodeau', sport: 'Soccer', college: 'Western Kentucky University', conf: 'CUSA', level: 'D1' },
      { cls: "'27", name: 'Luke Danser', sport: 'Baseball', college: 'University of Dayton', conf: 'Atlantic 10', level: 'D1' },
      { cls: "'27", name: 'Will Johnson', sport: 'Football', college: 'Davidson College', conf: 'Pioneer', level: 'D1' },
      { cls: "'27", name: 'Aidan Flynn', sport: 'Football', college: 'Columbia University', conf: 'Ivy', level: 'D1' },
      { cls: "'27", name: 'Alex Trautman', sport: 'Baseball', college: 'Florida Southern College', conf: 'SSC', level: 'D2' },
      { cls: "'27", name: 'Chatham Riginos', sport: 'Baseball', college: 'Wingate University', conf: 'SAC', level: 'D2' },
      { cls: "'27", name: 'Ethan Love', sport: 'Baseball', college: 'Lees-McRae College', conf: 'Conference Carolinas', level: 'D2' },
      { cls: "'27", name: 'Taber Borst', sport: 'Lacrosse', college: 'Catawba College', conf: 'SAC', level: 'D2' },
      { cls: "'27", name: 'Brooke McLain', sport: 'Soccer', college: 'Erskine College', conf: 'Conference Carolinas', level: 'D2' },
      { cls: "'27", name: 'Piper Glossner', sport: 'Softball', college: 'Belmont Abbey College', conf: 'Conference Carolinas', level: 'D2' },
      { cls: "'27", name: 'Jack Smanda', sport: 'Baseball', college: 'Catholic University', conf: 'Landmark', level: 'D3' },
      { cls: "'27", name: 'Xander Letizia', sport: 'Baseball', college: 'Catholic University', conf: 'Landmark', level: 'D3' },
      { cls: "'27", name: 'Joseph Swift', sport: 'Baseball', college: 'Pfeiffer University', conf: 'USA South', level: 'D3' },
      { cls: "'27", name: 'Braden Mathis', sport: 'Soccer', college: 'Sewanee', conf: 'SAA', level: 'D3' },
      { cls: "'27", name: 'Rex Bumgarner', sport: 'Soccer', college: 'Dickinson College', conf: 'Centennial', level: 'D3' },
      { cls: "'27", name: 'Bear Brensinger', sport: 'Soccer', college: 'Arcadia University', conf: 'MAC Freedom', level: 'D3' },
      { cls: "'27", name: 'Fallon Leckner', sport: 'Soccer', college: 'Saint Francis University (Pa.)', conf: 'PAC', level: 'D3' },
      { cls: "'27", name: 'Madison Miller', sport: 'Soccer', college: 'Franklin & Marshall College', conf: 'Centennial', level: 'D3' },
      { cls: "'27", name: 'Madison Schwartz', sport: 'Field hockey', college: 'Tufts University', conf: 'NESCAC', level: 'D3' },
      { cls: "'27", name: 'James Pawlowski', sport: 'Lacrosse', college: 'Denison University', conf: 'NCAC', level: 'D3' },
    ],
    rosterNote:
      'Cannon Ridinger graduated from CCHS after earlier attending Charlotte Country Day and Hotchkiss. He is counted once, under CCHS, the school he graduated from. Evan MacIntyre is counted as P4. Three athletes were named on signing lists or by recruiting sites: Mary Catherine Farley (Wofford), Audrey Pardue (Georgetown) and Conor Clendenin (Ithaca). They have not appeared on those colleges’ rosters and are excluded from every count. The Class of 2027 rows are current seniors with a public commitment, verbal or signed. These rows are not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the class graduates. They are counted in Current seniors committed.',
    sources: [
      { label: "NCES Private School Survey, 2023–24 (enrollment)", url: "https://nces.ed.gov/surveys/pss/privateschoolsearch/school_detail.asp?Search=1&SchoolName=Charlotte+Catholic&State=37&ID=01010823" },
      { label: 'catholicnewsherald.com — 15 CCHS student-athletes commit (Nov 2023, Class of 2024)', url: SIGN24 },
      { label: 'Charlotte Observer — National Signing Day roundup (Nov 2024, Class of 2025)', url: SIGN25 },
      { label: 'catholicnewsherald.com — College Signing Day (Feb 2026, Class of 2026)', url: SIGN26 },
      { label: 'goduke.com — Duke baseball roster (Hedrick corroboration)', url: 'https://goduke.com/sports/baseball/roster' },
      {
        label: '247Sports Composite — 2026 North Carolina football rankings',
        url: 'https://247sports.com/season/2026-football/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC',
      },
      { label: 'Team 91 Charlotte — The Scoop: the 2027 commitments (Hedley)', url: 'https://team91charlotte.substack.com/p/the-scoop-the-commitments' },
      { label: 'National Lacrosse Federation — James Hedley', url: 'https://nationallacrossefederation.com/player/james-hedley/' },
      { label: 'Perfect Game — Auburn college commitments (Hucko)', url: 'https://www.perfectgame.org/college/CollegeCommitments.aspx?college=1566' },
      { label: 'TigerNet — 2027 Clemson baseball commitments (McKain)', url: 'https://www.tigernet.com/2027-clemson-baseball-commitments' },
      { label: 'Prep Baseball Report — North Carolina Class of 2027 rankings', url: 'https://www.prepbaseballreport.com/rankings/NC/North-Carolina-class-of-2027' },
      { label: 'SwimSwam — Madi Hertzig chooses Yale (2027)', url: 'https://swimswam.com/nc-high-school-6a-state-champ-madi-hertzig-chooses-yale-2027/' },
      { label: 'Charlotte Observer via Yahoo — 2026–27 Charlotte-area swimming preview', url: 'https://sports.yahoo.com/articles/best-high-school-swimmers-charlotte-100000360.html' },
      { label: 'Charlotte Observer via Yahoo — early football signing list (Dec 2023, Class of 2024)', url: 'https://ca.news.yahoo.com/national-signing-day-where-observer-104500782.html' },
      { label: 'Charlotte Observer via Yahoo — early football signing list (Dec 2024, Class of 2025)', url: 'https://sports.yahoo.com/articles/where-charlotte-area-football-players-113000707.html' },
      { label: 'arizonawildcats.com — Arizona baseball 2026 signing class (Quinn O’Rourke)', url: 'https://arizonawildcats.com/news/2025/11/12/arizona-baseball-unveils-15-man-2026-signing-class.aspx' },
      { label: 'fightingirish.com — Notre Dame football roster (Larsen)', url: 'https://fightingirish.com/sports/football/roster/' },
      { label: 'gamecocksonline.com — Logan Hill, South Carolina track & field', url: 'https://gamecocksonline.com/sports/track/roster/player/logan-hill/' },
      { label: 'wvusports.com — Logan Leckner, West Virginia swimming & diving', url: 'https://wvusports.com/sports/mswim/roster/logan-leckner/18229' },
      { label: 'gopack.com — NC State baseball roster (Gornet)', url: 'https://gopack.com/sports/baseball/roster' },
      { label: 'HighSchoolOT — NC recruiting trackers, by sport', url: 'https://www.highschoolot.com/story/recruiting-tracker-see-where-nc-s-high-school-athletes-are-committed-to-play/21296096/' },
      { label: 'RealGM — Charlotte Catholic High School basketball players', url: 'https://basketball.realgm.com/highschool/teams/2034/Charlotte-Catholic-High-School-NC' },
      { label: 'Charlotte Catholic on Instagram — 25 student-athletes at signing day, November 11, 2026', url: 'https://www.instagram.com/p/DfnONCtGBTL/' },
      { label: 'Charlotte Observer via Yahoo — fall signing list, November 2026', url: 'https://sports.yahoo.com/articles/where-charlotte-area-high-school-103000087.html' },
      { label: 'Charlotte Catholic boys lacrosse on Instagram — signing day, November 2026', url: 'https://www.instagram.com/p/DfnZLzemfeK/' },
      { label: 'Charlotte Catholic boys lacrosse on Instagram — Taber Borst to Catawba', url: 'https://www.instagram.com/p/DdcG_yoHOn5/' },
      { label: 'Charlotte Catholic baseball on Instagram — Ethan Love to Lees-McRae', url: 'https://www.instagram.com/p/Dg5-J1yAEJJ/' },
      { label: 'Team 91 Charlotte — Class of 2027 commitments (Drensek, Leonard, Pawlowski)', url: 'https://charlotte.team91lacrosse.com/commitments/' },
      { label: 'LaxNumbers — Charlotte Catholic boys lacrosse recruits, 2027 (Pawlowski)', url: 'https://www.laxnumbers.com/team_info.php?y=2027&t=12753&s=2' },
      { label: 'Davidson Football on X — Will Johnson signs', url: 'https://x.com/DavidsonFB/status/2128888171182358839' },
      { label: 'NC Football News — recruiting roundup (Johnson, Flynn)', url: 'https://ncfootballnews.com/nc-recruiting-roundup-north-carolina-central-lands-two-fierce-defenders-2027-commitments/' },
      { label: 'Prep Redzone — Aidan Flynn', url: 'https://prepredzone.com/player/aidan-flynn/' },
      { label: 'Bowling Green Daily News — Western Kentucky soccer’s six signees (Thibodeau)', url: 'https://bgdailynews.com/2026/11/17/wku-announces-six-signees-for-class-of-2027/' },
    ],
  },

  honors: {
    headline: 'Six alumni in professional sport, and a national lacrosse ranking that moved 158 places from 2024–25 to 2025–26.',
    subhead: 'The pro list spans four decades, three sports and four leagues.',
    pros: [
      { kicker: 'NFL', name: 'Elijah Hood', detail: 'Drafted by the Oakland Raiders in 2017, 7th round, pick 242. Earlier the US Army Player of the Year (Hall Trophy).', path: 'CCHS → North Carolina → NFL' },
      { kicker: 'NFL', name: 'Derrick Taylor', detail: 'Reached the National Football League.' },
      { kicker: 'MLS', name: 'Brendan McDonough', detail: 'Major League Soccer.' },
      { kicker: 'MLS', name: 'Donnie Smith', detail: 'Major League Soccer.' },
      { kicker: 'USL', name: 'Patrick Hogan', detail: 'United Soccer League.' },
      { kicker: 'WTA', name: 'Laura DuPont', detail: 'Professional tennis — the earliest of the school’s professional alumni.' },
    ],
    honors: [
      { label: 'Boys lacrosse, national rank', text: '#28 in the country on MaxPreps and #1 in North Carolina in 2025–26 — up from #186 in 2024–25.', tag: '#28 NATIONAL', tagStyle: 'accent' },
      { label: 'Football, state rank', text: '#6 in North Carolina Division 6A on MaxPreps, 2025–26.', tag: '#6 IN 6A', tagStyle: 'outline' },
      { label: 'Will Hartman', text: 'Charlotte Observer golfer of the year; went on to Vanderbilt.' },
      { label: 'Elijah Hood', text: 'US Army Player of the Year — the Hall Trophy — before North Carolina and the NFL.' },
      { label: 'Mason Poveromo', text: 'Named in athlete-of-the-year recognition.' },
      { label: 'Wells Fargo Cups', text: '10 Wachovia / Wells Fargo Cups, awarded to the top athletic program by division in North Carolina.', tag: '10 CUPS', tagStyle: 'accent' },
      { label: 'Sportsmanship and academics', text: 'The school reports awards for sportsmanship, academic achievement and 100% community-service participation among its student-athletes.' },
    ],
    sources: [
      { label: 'charlottecatholic.org — School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
      { label: 'NCHSAA all-time state cup winners', url: 'https://www.nchsaa.org/all-time-list-of-wells-fargo-state-cup-winners/' },
      { label: 'maxpreps.com — Charlotte Catholic Cougars', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-catholic-cougars/' },
    ],
  },

  coaching: {
    headline: 'A deep baseball staff, with less posted about the coaches in other sports.',
    subhead:
      'The school introduces eight baseball coaches with full bios, start years, records and playing history. It does not publish the same detail for its other sports.',
    featured: [
      {
        kicker: 'Athletic Director',
        name: 'Kevin Christmas',
        stats: [
          { value: '20', label: 'sports administered' },
          { value: '6A', label: 'NCHSAA division' },
        ],
        detail:
          'Directs an athletics department of 20 sports competing in the NCHSAA — the state’s public-school association — and advises the Fellowship of Christian Athletes club from the AD office.',
      },
      {
        kicker: 'Head Coach — Football',
        name: 'Brodowicz',
        stats: [
          { value: '7–5', label: '2025 record' },
          { value: '3–3', label: '2025 conference' },
        ],
        detail:
          'Led the 2025 team to a 7–5 finish and a 27–0 opening-round playoff win over A.C. Reynolds, in a program with 8 state titles from 11 championship-game appearances.',
      },
    ],
    tenure: [
      { name: 'Baseball coaching staff', role: '8 coaches with published bios, start years and playing history', width: 1.0, since: 'published' },
      { name: 'Kevin Christmas', role: 'Athletic Director', width: 0.6, since: 'not published', toVerify: true },
      { name: 'Brodowicz', role: 'Head Coach, Football', width: 0.6, since: 'not published', toVerify: true },
      { name: 'Todd Wisocki, LAT/ATC', role: 'Athletic Trainer', width: 0.6, since: 'not published', toVerify: true },
      { name: 'Mike Hazel, NSCA CSCS', role: 'Strength & Conditioning Coach', width: 0.6, since: 'not published', toVerify: true },
    ],
    worthKnowing:
      'The school shares the most about its baseball coaches. You can read full bios for eight of them, with start years, coaching records and professional or draft history. The pages for the other nineteen sports do not name a coach, so ask the athletics office who leads your child’s team.',
    sources: [
      { label: 'charlottecatholic.org — Athletics', url: 'https://www.charlottecatholic.org/athletics/all-sports' },
      { label: 'charlottecatholic.org — School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
    ],
  },

  facilities: {
    headline: 'Oddo Field at Keffer Stadium, and athletic training staffed by Atrium Health.',
    subhead:
      'The athletic trainers come from a hospital system rather than the school’s own staff.',
    venues: [
      { name: 'Oddo Field at Keffer Stadium', detail: 'approximately 3,500 seats; the field is named for Jim Oddo' },
      { name: 'Gymnasium', detail: 'basketball, volleyball and wrestling' },
      { name: 'Baseball complex', detail: 'home of the program whose coaches the school writes about most' },
      { name: 'Training room', detail: 'base for the Atrium Health athletic-training staff and the student Sports Medicine club' },
      { name: 'MACS Fine Arts Center', detail: '650-seat auditorium, dedicated 2022 — shared with the arts program' },
    ],
    care: [
      { label: 'Athletic trainers', text: 'Full-time licensed and certified athletic trainers, provided by Atrium Health rather than employed directly by the school.' },
      { label: 'Lead trainer', text: 'Todd Wisocki, LAT/ATC — who also advises the student-run Sports Medicine club.' },
      { label: 'Strength & conditioning', text: 'Mike Hazel, NSCA CSCS.' },
      { label: 'Student pathway', text: 'Sports Medicine runs as both a curriculum course (851) and a student club, so an interested athlete can study the field as well as be treated by it.' },
    ],
    careNote:
      'Atrium Health provides the athletic trainers. That is a real difference in how care is organized, because coverage and continuity come from a hospital system’s staff. The school does not publish a concussion protocol, a team doctor’s name or a coverage schedule by sport. Ask the athletics office what care is on hand at practices and away games.',
    sources: [
      { label: 'charlottecatholic.org — Athletics', url: 'https://www.charlottecatholic.org/athletics/all-sports' },
      { label: 'charlottecatholic.org — School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
    ],
  },

  national: {
    headline: 'A private school playing the public-school bracket — and an NIL policy it inherits from the NCHSAA.',
    subhead:
      'CCHS is one of only four parochial members of the North Carolina High School Athletic Association.',
    stats: [
      { value: '4', label: 'parochial schools in the entire NCHSAA' },
      { value: '#28', label: 'boys lacrosse, national MaxPreps rank, 2025–26' },
      { value: '#1', label: 'boys lacrosse, rank in North Carolina, 2025–26' },
      { value: '6A', label: 'NCHSAA division played' },
    ],
    scheduleTitle: 'What playing NCHSAA actually means',
    schedule: [
      { opponent: 'Southern Carolina Split 6A/7A Conference', detail: 'The conference CCHS competes in — public schools of comparable enrollment' },
      { opponent: 'East Chapel Hill', detail: 'Beaten 9–8 in overtime for the 2026 girls lacrosse state title' },
      { opponent: 'Middle Creek', detail: 'Beaten 9–8 in overtime for the 2026 boys lacrosse state title' },
      { opponent: 'Jacksonville', detail: 'Beaten 1–0 for the 2026 6A girls soccer state title' },
      { opponent: 'A.C. Reynolds', detail: 'Shut out 27–0 in the opening round of the 2025 football playoffs' },
    ],
    scheduleNote:
      'This is the main difference for a recruiting family: CCHS does not play in the NCISAA, the independent-school association many private schools join. A CCHS athlete’s record, rankings and championships are set against North Carolina’s public schools. That field is larger and shaped differently. So comparing CCHS results with NCISAA results is imprecise in both directions.',
    nil: [
      { date: 'July 1, 2023', text: 'The NCHSAA’s name, image and likeness policy takes effect, covering every member school including CCHS.', highlight: true },
      { date: 'Current', text: 'No NIL deal specific to CCHS is published. The school is bound by the association’s policy and does not publish NIL guidance of its own.' },
    ],
    sources: [
      { label: 'charlottecatholic.org — School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
      { label: 'maxpreps.com — Charlotte Catholic Cougars', url: 'https://www.maxpreps.com/nc/charlotte/charlotte-catholic-cougars/' },
    ],
  },
}
