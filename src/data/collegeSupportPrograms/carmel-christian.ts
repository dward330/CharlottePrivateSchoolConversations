// Carmel Christian School (Matthews, NC) — the six College Support cards.
//
// Every figure is transcribed from the school's OWN published materials —
// chiefly the College Acceptances page, the Guidance staff page, the AP School
// Honor Roll news post, and the "College Tips and Information for HS Students"
// PDF. See source-material/college-support/carmel-christian/Carmel Christian -
// College Support - Redesign Research 2026.md for the hard data, source URLs,
// and per-metric gap notes.
//
// One source caveat is carried onto the cards as a TO VERIFY flag:
//
//   The AP School Honor Roll post states no year; its metadata (2024-02-12)
//   plus "last year's AP exams" points to the 2023 exams — flagged TO VERIFY.
//
// A SECOND caveat was retired on 2026-08-24. It read that the current-year
// School Profile "could not be relocated (every filename variant 404s)", so
// SAT/ACT/GPA came from a Google cache of the 2022-23 profile (Class of 2022),
// flagged TO VERIFY. That was wrong: the profile IS published. It was found by
// listing the domain's archived URLs rather than guessing filenames.
//
// 2026-12-19 (plan carmelrefresh): the cards now use the 2026-27 High School
// Profile (image-only PDF, linked from the HS Curriculum page): Class of 2026
// SAT/ACT/GPA ranges, May 2026 AP results, AP Scholar and Capstone counts, and
// a 172-college list merged into the acceptance list below (merge, never
// replace). See source-material/college-support/carmel-christian/Carmel
// Christian - College Support - High School Profile 2026-27.md. The 2024-25
// record stays as the history of the Class of 2024 figures.
//
// The acceptance list carries NO time window, NO counts and NO matriculation
// markings — it is a cumulative acceptance list, so `enrolling` is set on NO
// college and the total legend states no bold key (like Davidson Day).

import type { CollegeSupportProgram } from '../collegeSupport.ts'

const ACCEPTANCES =
  'https://carmelchristian.org/apps/pages/index.jsp?uREC_ID=487269&type=d'
const GUIDANCE_STAFF =
  'https://carmelchristian.org/apps/pages/index.jsp?uREC_ID=487268&type=d'
const AP_HONOR_ROLL =
  'https://www.carmelchristian.org/apps/news/show_news.jsp?REC_ID=896723&id=0'
const COLLEGE_TIPS =
  'https://carmelchristian.org/pdf/College_tips_and_Information_for_HS_Students.pdf'
// The CURRENT-year School Profile (2026-27, image-only PDF), linked from the High
// School Curriculum page as "2026 High School Profile". The school rotates the
// filename yearly; the 2024-25 one was /pdf/High_School_Profile_24-25.pdf.
const SCHOOL_PROFILE =
  'https://www.carmelchristian.org/pdf/Carmel%20Christian%20School%20High%20School%20Profile%2026-27.pdf'

/* The College Acceptances list, transcribed verbatim from the live page (S1):
   a cumulative acceptance list with no window, no counts and no markings.
   2026-12-19 (plan carmelrefresh): merged with the 2026-27 High School Profile's
   172-college list, which also has no window, counts or markings. 16 colleges
   were added; nothing was removed. Three shipped rows were renamed to the campus
   the profile names (Colorado Boulder, Maryland College Park, Wisconsin-Madison),
   in the spelling the rank and URL masters resolve. The profile's "Spelman
   University" is stored as Spelman College, its real name.
   Because nothing is marked as matriculating, `enrolling` is set on NO entry.
   Entries carry only { name, cats } — the US News rank label is NOT stored
   here; it resolves at render from the single-source master
   src/data/collegeRankings.ts via rankLabelFor(name). Buckets
   (ivy/ivyplus/nu75/lac75/p4/hbcu) drive the filter chips. Verbatim duplicates
   from the source page are preserved. */
const colleges = [
  { name: 'Agnes Scott College', cats: ['lac75'] },
  { name: 'American University', cats: [] },
  { name: 'Anderson University', cats: [] },
  { name: 'Appalachian State University', cats: [] },
  { name: 'Arcadia University', cats: [] },
  { name: 'Arizona State University', cats: ['p4'] },
  { name: 'Auburn University', cats: ['p4'] },
  { name: 'Baylor University', cats: ['p4'] },
  { name: 'Belhaven University', cats: [] },
  { name: 'Belmont Abbey College', cats: [] },
  { name: 'Belmont University', cats: [] },
  { name: 'Berry College', cats: [] },
  { name: 'Bethel School of Ministry', cats: [] },
  { name: 'Blue Mountain College', cats: [] },
  { name: 'Bluefield College', cats: [] },
  { name: 'Bob Jones School of Medicine', cats: [] },
  { name: 'Bob Jones University', cats: [] },
  { name: 'Boston University', cats: ['nu75'] },
  { name: 'Brevard College', cats: [] },
  { name: 'Brock University', cats: [] },
  { name: 'Brown University', cats: ['ivy', 'ivyplus', 'nu75'] },
  { name: 'Brunswick Community College', cats: [] },
  { name: 'Butler University', cats: [] },
  { name: 'California Baptist University', cats: [] },
  { name: 'Campbell University', cats: [] },
  { name: 'Cape Breton University', cats: [] },
  { name: 'Cape Fear Community College', cats: [] },
  { name: 'Carson-Newman University', cats: [] },
  { name: 'Catawba University', cats: [] },
  { name: 'Cedarville University', cats: [] },
  { name: 'Central Piedmont Community College', cats: [] },
  { name: 'Centre College', cats: ['lac75'] },
  { name: 'Charleston Southern University', cats: [] },
  { name: 'Christopher Newport University', cats: [] },
  { name: 'Clemson University', cats: ['p4'] },
  { name: 'Coastal Carolina University', cats: [] },
  { name: 'Coker College', cats: [] },
  { name: 'College of Charleston', cats: [] },
  { name: 'Colorado School of Mines', cats: [] },
  { name: 'Columbia College Chicago', cats: [] },
  { name: 'Columbia International University', cats: [] },
  { name: 'Concord University', cats: [] },
  { name: 'Cornell University', cats: ['ivy', 'ivyplus', 'nu75'] },
  { name: 'Covenant College', cats: [] },
  { name: 'Dartmouth College', cats: ['ivy', 'ivyplus', 'nu75'] },
  { name: 'Davidson College', cats: ['lac75'] },
  { name: 'DePaul University', cats: [] },
  { name: 'Drexel University', cats: [] },
  { name: 'Duke University', cats: ['ivyplus', 'nu75', 'p4'] },
  { name: 'Earlham College', cats: [] },
  { name: 'East Carolina University', cats: [] },
  { name: 'East Tennessee State University', cats: [] },
  { name: 'Eckerd College', cats: [] },
  { name: 'Elon University', cats: [] },
  { name: 'Fairfield University', cats: [] },
  { name: 'Flagler College', cats: [] },
  { name: 'Florida Agricultural and Mechanical', cats: ['hbcu'] },
  { name: 'Florida Institute of Technology', cats: [] },
  { name: 'Florida International University', cats: [] },
  { name: 'Florida State University', cats: ['nu75', 'p4'] },
  { name: 'Fordham University', cats: [] },
  { name: 'Francis Marion University', cats: [] },
  { name: 'Full Sail University', cats: [] },
  { name: 'Furman University', cats: ['lac75'] },
  { name: 'Gardner-Webb University', cats: [] },
  { name: 'Georgia Institute of Technology', cats: ['nu75', 'p4'] },
  { name: 'Gordon College', cats: [] },
  { name: 'Guilford College', cats: [] },
  { name: 'Hampden-Sydney College', cats: [] },
  { name: 'Hampton University', cats: ['hbcu'] },
  { name: 'Harding University', cats: [] },
  { name: 'High Point University', cats: [] },
  { name: 'Hofstra University', cats: [] },
  { name: 'Houston Baptist University', cats: [] },
  { name: 'Howard University', cats: ['hbcu', 'nu75'] },
  { name: 'Indiana University at Bloomington', cats: ['nu75', 'p4'] },
  { name: 'Iowa State University', cats: ['p4'] },
  { name: 'James Madison University', cats: [] },
  { name: 'Johns Hopkins University', cats: ['ivyplus', 'nu75'] },
  { name: 'Juniata College', cats: [] },
  { name: 'Kansas State University', cats: ['p4'] },
  { name: 'Lee University', cats: [] },
  { name: 'Lees-McRae College', cats: [] },
  { name: 'Lenoir-Rhyne University', cats: [] },
  { name: 'Liberty University', cats: [] },
  { name: 'Limestone College', cats: [] },
  { name: 'Lipscomb University', cats: [] },
  { name: 'Lynchburg College', cats: [] },
  { name: 'Malone University', cats: [] },
  { name: 'Marshall University', cats: [] },
  { name: 'Marymount Manhattan College', cats: [] },
  { name: 'Mercer University', cats: [] },
  { name: 'Meredith College', cats: [] },
  { name: 'Messiah University', cats: [] },
  { name: 'Miami University-Oxford', cats: [] },
  { name: 'Michigan State University', cats: ['nu75', 'p4'] },
  { name: 'Mississippi College', cats: [] },
  { name: 'Mississippi State University', cats: ['p4'] },
  { name: 'Montreat College', cats: [] },
  { name: 'NASCAR Technical Institute', cats: [] },
  { name: 'New York Film Academy', cats: [] },
  { name: 'New York University', cats: ['nu75'] },
  { name: 'Norfolk State University', cats: ['hbcu'] },
  { name: 'North Carolina A & T State University', cats: ['hbcu'] },
  { name: 'North Carolina Central University', cats: ['hbcu'] },
  { name: 'North Carolina State University', cats: ['nu75', 'p4'] },
  { name: 'North Carolina Wesleyan College', cats: [] },
  { name: 'North Greenville University', cats: [] },
  { name: 'Northeastern University', cats: ['nu75'] },
  { name: 'Norwich University', cats: [] },
  { name: 'Old Dominion University', cats: [] },
  { name: 'Pace University-New York City', cats: [] },
  { name: 'Palm Beach Atlantic University', cats: [] },
  { name: 'Pennsylvania College of Technology', cats: [] },
  { name: 'Pepperdine University', cats: [] },
  { name: 'Pfeiffer University', cats: [] },
  { name: 'Point Loma Nazarene University', cats: [] },
  { name: 'Point Park University', cats: [] },
  { name: 'Presbyterian College', cats: [] },
  { name: 'Princeton University', cats: ['ivy', 'ivyplus', 'nu75'] },
  { name: 'Purchase College-SUNY', cats: [] },
  { name: 'Purdue University', cats: ['nu75', 'p4'] },
  { name: 'Queens University of Charlotte', cats: [] },
  { name: 'Radford University', cats: [] },
  { name: 'Randolph College', cats: [] },
  { name: 'Randolph-Macon College', cats: [] },
  { name: 'Regent University', cats: [] },
  { name: 'Rhodes College', cats: ['lac75'] },
  { name: 'Rice University', cats: ['nu75'] },
  { name: 'Ringling College of Art & Design', cats: [] },
  { name: 'Roanoke College', cats: [] },
  { name: 'Robert Morris University', cats: [] },
  { name: 'Rollins College', cats: [] },
  { name: 'Rutgers University', cats: ['nu75', 'p4'] },
  { name: "Saint Mary's College (Indiana)", cats: [] },
  { name: 'Salem College', cats: [] },
  { name: 'Samford University', cats: [] },
  { name: 'Savannah College of Art & Design', cats: [] },
  { name: 'Sewanee: The University of the South', cats: ['lac75'] },
  { name: 'South Carolina State University', cats: ['hbcu'] },
  { name: "St. John's University-Queens Campus", cats: [] },
  { name: 'Spelman College', cats: ['lac75', 'hbcu'] },
  { name: 'Stetson University', cats: [] },
  { name: 'Syracuse University', cats: ['nu75', 'p4'] },
  { name: 'Temple University', cats: [] },
  { name: 'Tennessee Technological University', cats: [] },
  { name: 'Texas Christian University', cats: ['p4'] },
  { name: 'The American Musical & Dramatic Academy', cats: [] },
  { name: 'The American University of Paris', cats: [] },
  { name: 'The Citadel (The Military College)', cats: [] },
  { name: 'The George Washington University', cats: ['nu75'] },
  { name: "The King's College", cats: [] },
  { name: 'The New School', cats: [] },
  { name: 'The Ohio State University', cats: ['nu75', 'p4'] },
  { name: 'The Pennsylvania State University', cats: ['nu75', 'p4'] },
  { name: 'The Savannah College of Art & Design (SCAD)', cats: [] },
  { name: 'The University of Alabama', cats: ['p4'] },
  { name: 'The University of Alabama-Tuscaloosa', cats: ['p4'] },
  { name: 'The University of Alabama-Birmingham', cats: [] },
  { name: 'The University of Alabama-Huntsville', cats: [] },
  { name: 'The University of Iowa', cats: ['p4'] },
  { name: 'The University of Oklahoma', cats: ['p4'] },
  { name: 'The University of Southern Mississippi', cats: [] },
  { name: 'The University of Tampa', cats: [] },
  { name: 'The University of Texas at Austin', cats: ['nu75', 'p4'] },
  { name: 'Toccoa Falls College', cats: [] },
  { name: 'Trinity College', cats: ['lac75'] },
  { name: 'Tulane University', cats: ['nu75'] },
  { name: 'United States Marine Corps', cats: [] },
  { name: 'University of Arizona', cats: ['p4'] },
  { name: 'University of California-Irvine', cats: ['nu75'] },
  { name: 'University of Cincinnati', cats: ['p4'] },
  { name: 'University of Colorado Boulder', cats: ['p4'] },
  { name: 'University of Denver', cats: [] },
  { name: 'University of Florida', cats: ['nu75', 'p4'] },
  { name: 'University of Georgia', cats: ['nu75', 'p4'] },
  { name: 'University of Glasgow', cats: [] },
  { name: 'University of Hawaii', cats: [] },
  { name: 'University of Illinois at Urbana-Champaign', cats: ['nu75', 'p4'] },
  { name: 'University of Kansas', cats: ['p4'] },
  { name: 'University of Mary Washington', cats: [] },
  { name: 'University of Maryland, College Park', cats: ['nu75', 'p4'] },
  { name: 'University of Miami', cats: ['nu75', 'p4'] },
  { name: 'University of Mississippi', cats: ['p4'] },
  { name: 'University of Missouri', cats: ['p4'] },
  { name: 'University of Nevada-Reno', cats: [] },
  { name: 'University of North Alabama', cats: [] },
  { name: 'University of North Carolina Asheville', cats: [] },
  { name: 'University of North Carolina Chapel Hill', cats: ['nu75', 'p4'] },
  { name: 'University of North Carolina Charlotte', cats: [] },
  { name: 'University of North Carolina Greensboro', cats: [] },
  { name: 'University of North Carolina School of the Arts', cats: [] },
  { name: 'University of North Carolina Wilmington', cats: [] },
  { name: 'University of Pennsylvania', cats: ['ivy', 'ivyplus', 'nu75'] },
  { name: 'University of Pittsburgh', cats: ['nu75', 'p4'] },
  { name: 'University of Redlands', cats: [] },
  { name: 'University of Richmond', cats: ['lac75'] },
  { name: 'University of South Carolina', cats: ['p4'] },
  { name: 'University of South Carolina Upstate', cats: [] },
  { name: 'University of South Florida', cats: [] },
  { name: 'University of Southern Mississippi', cats: [] },
  { name: 'University of St. Andrews-Scotland', cats: [] },
  { name: 'University of Stirling', cats: [] },
  { name: 'University of Tennessee', cats: ['p4'] },
  { name: 'University of Utah', cats: ['p4'] },
  { name: 'University of Vermont', cats: [] },
  { name: 'University of Virginia', cats: ['nu75', 'p4'] },
  { name: 'University of Wisconsin - La Crosse', cats: [] },
  { name: 'University of Wisconsin-Madison', cats: ['nu75', 'p4'] },
  { name: 'University of York', cats: [] },
  { name: 'Utah Valley University', cats: [] },
  { name: 'Vanderbilt University', cats: ['nu75', 'p4'] },
  { name: 'Virginia Commonwealth University', cats: [] },
  { name: 'Virginia Military Institute', cats: ['lac75'] },
  { name: 'Virginia Polytechnic Institute and State University', cats: ['nu75', 'p4'] },
  { name: 'Wake Forest University', cats: ['nu75', 'p4'] },
  { name: 'Warren Wilson College', cats: [] },
  { name: 'Washington and Lee University', cats: ['lac75'] },
  { name: 'Washington College', cats: [] },
  { name: 'Watkins College of Art', cats: [] },
  { name: 'West Virginia University', cats: ['p4'] },
  { name: 'West Virginia Wesleyan College', cats: [] },
  { name: 'Western Carolina University', cats: [] },
  { name: 'Westmont College', cats: [] },
  { name: 'Wheaton College', cats: [] },
  { name: 'Whitman College', cats: [] },
  { name: 'William Peace University', cats: [] },
  { name: 'Wingate University', cats: [] },
  { name: 'Winston Salem State University', cats: ['hbcu'] },
  { name: 'Winthrop University', cats: [] },
  { name: 'Wofford College', cats: ['lac75'] },
  { name: 'Xavier University', cats: [] },
  { name: 'Yale University', cats: ['ivy', 'ivyplus', 'nu75'] },
]

export const carmelChristian: CollegeSupportProgram = {
  /* The area's SECOND card, after Where Graduates Go. Unlike every other card here, these figures are
     GOVERNMENT-published — the UNC System's Insight dashboard, pulled via the
     nc-admissions-data skill — rather than the school’s own marketing number.
     Full per-term counts, the exact filter values and the provenance header are in
     source-material/college-support/carmel-christian/
     Carmel Christian School - College Support - UNC System Admissions.md.

     Every rate ships with its denominator: these are small cells, and a bare
     percentage off a single-digit base is not publishable. The five-year figure is
     POOLED — sum(admitted)/sum(applied) over the five calendar terms Fall T−4 … Fall T
     (a skipped term shortens the pool; an older one is never pulled in) — never the
     mean of the five annual rates. Written by `npm run nc:write`; never typed. */
  ncAdmissions: {
    headline:
      'Across the six top-ranked NC public universities, Carmel Christian School’s applicants were admitted at a pooled 58.3% over the last five entering classes — 402 acceptances from 689 applications.',
    subhead:
      'UNC-Chapel Hill is the hard one: 23.3% in Fall 2026 — 7 of 30 — against far higher rates at the less-selective universities. These are UNC-system figures published by the state, not the school’s own.',
    stats: [
      { value: '689', label: 'applications to the six universities, Fall 2022–2026' },
      { value: '58.3%', label: 'pooled admit rate — 402 of 689 across those five classes' },
      { value: '23.3%', label: 'at UNC-Chapel Hill — 7 of 30 in Fall 2026, the lowest of the six that year' },
      { value: 'UNC Wilmington', label: 'drew the most applications in Fall 2026 (44)' },
    ],
    latestTerm: '2026',
    universities: [
      {
        key: 'unc-chapel-hill',
        name: 'UNC-Chapel Hill',
        rank: 1,
        note: 'Flagship · Chapel Hill · the lowest of the six in Fall 2026',
        applied: '30',
        accepted: '7',
        rate: '23.3%',
        ratePct: 0.233,
        enrolled: '4',
        fiveYearRate: '29.1%',
        fiveYearApplied: '127',
        fiveYearAccepted: '37',
        fiveYearEnrolled: '22',
      },
      {
        key: 'nc-state-university',
        name: 'NC State University',
        rank: 2,
        note: 'Flagship STEM · Raleigh',
        applied: '37',
        accepted: '15',
        rate: '40.5%',
        ratePct: 0.405,
        enrolled: '6',
        fiveYearRate: '33.5%',
        fiveYearApplied: '161',
        fiveYearAccepted: '54',
        fiveYearEnrolled: '20',
      },
      {
        key: 'unc-charlotte',
        name: 'UNC Charlotte',
        rank: 3,
        note: 'Hometown campus',
        applied: '30',
        accepted: '25',
        rate: '83.3%',
        ratePct: 0.833,
        enrolled: '7',
        fiveYearRate: '75.9%',
        fiveYearApplied: '137',
        fiveYearAccepted: '104',
        fiveYearEnrolled: '30',
      },
      {
        key: 'east-carolina-university',
        name: 'East Carolina University',
        rank: 4,
        note: 'Greenville · eastern NC · the highest of the six in Fall 2026',
        applied: '18',
        accepted: '17',
        rate: '94.4%',
        ratePct: 0.944,
        enrolled: '3',
        fiveYearRate: '91.4%',
        fiveYearApplied: '81',
        fiveYearAccepted: '74',
        fiveYearEnrolled: '11',
      },
      {
        key: 'unc-wilmington',
        name: 'UNC Wilmington',
        rank: 5,
        note: 'Coastal · mid-selectivity',
        applied: '44',
        accepted: '30',
        rate: '68.2%',
        ratePct: 0.682,
        enrolled: '9',
        fiveYearRate: '71.6%',
        fiveYearApplied: '148',
        fiveYearAccepted: '106',
        fiveYearEnrolled: '28',
      },
      {
        key: 'unc-greensboro',
        name: 'UNC Greensboro',
        rank: 6,
        note: 'Piedmont Triad',
        applied: '11',
        accepted: '9',
        rate: '81.8%',
        ratePct: 0.818,
        enrolled: '1',
        fiveYearRate: '77.1%',
        fiveYearApplied: '35',
        fiveYearAccepted: '27',
        fiveYearEnrolled: '4',
      },
    ],
    methodNote:
      'Read each row as a joint figure. It is the rate at which that university admitted this school’s applicants. It is not the university’s overall admit rate, and it does not measure how selective the school itself is. Applied/Accepted are the Fall 2026 entering class. The 5-yr column pools Fall 2022–2026 as sum(accepted)/sum(applied), so a year with many applicants counts more than a year with few. The counts sit beside every rate because several cells are in single digits.',
    flags: [
      {
        kind: 'verify',
        text: 'Rank order follows the US News **National Universities** table for NC publics. That qualifier matters: Appalachian State is ranked in **Regional Universities South**, a different list, so “top 6 in NC” is not self-defining. Re-score when the next edition lands.',
      },
    ],
    sources: [
      {
        label: 'insight.northcarolina.edu — Applied, Admitted, Enrolled (Fall 2017–2026)',
        url: 'https://insight.northcarolina.edu/t/Public/views/db_freshmen/AppliedAdmittedEnrolled?:embed=y&:isGuestRedirectFromVizportal=y',
      },
    ],
  },
  /* ------------------------------------------------------- transcript ------ */
  transcript: {
    headline:
      'In May 2026, 143 students took AP exams and 96% scored a 3 or higher on at least one. The school offers 16 AP courses.',
    subhead:
      '71 students earned AP Scholar awards, 32 of them with Distinction. Seven earned the AP Capstone Diploma.',
    stats: [
      { value: '96%', label: 'of AP students scored 3+ on at least one exam · May 2026' },
      { value: '143', label: 'students took AP exams in May 2026' },
      { value: '71', label: 'AP Scholar awards · 32 with Distinction, 14 with Honors' },
      { value: '16', label: 'AP courses in the 2027–28 course guide' },
    ],
    depthTitle: 'What the AP record rests on',
    depth: [
      {
        label: 'AP Scholars and AP Capstone',
        text: 'In May 2026, **71 students** earned AP Scholar awards: **32** with Distinction, **14** with Honors and **25** as AP Scholars. In AP Capstone, **7** students earned the Diploma and **2** the Seminar and Research Certificate.',
      },
      {
        label: 'Three profiles, three years',
        text: 'In May 2024, **142 students** took AP exams and **94%** scored 3+ on at least one. In May 2025, it was **145** students and **94%**. In May 2026, it was **143** students and **96%**. The figures count students, not exams.',
      },
      {
        label: 'A Platinum Honor Roll school in 2023',
        text: 'The College Board named Carmel a **Platinum** AP School Honor Roll school, its top tier, in 2023. That year **80% of seniors** sat an AP exam and **73%** scored 3+. **19%** sat five or more, across **14 AP courses** and **21 sections** taught by **12 teachers**.',
      },
    ],
    // No multi-year AP ledger: the school's profiles give three single-year AP
    // snapshots (May 2024, 2025, 2026; shown in the depth item above), not the
    // five-year series a merit ledger charts. Left empty per the type's own
    // "omit the ledger by leaving `merit` empty" contract.
    merit: [],
    trustTitle: 'How the grade is framed',
    trust: [
      {
        label: 'Weighted, and does not rank',
        text: 'The 2026–27 profile reports a weighted-GPA range (**3.20–4.18**) against an unweighted range (**3.14–3.86**) for the Class of 2026. Honors courses add **0.5** and AP courses **1.0** to a grade. The school does not rank students, so the range stands in for a rank.',
      },
    ],
    flags: [
      {
        kind: 'verify',
        text: 'The AP School Honor Roll post states no year. Its metadata (2024-02-12) plus the phrase “last year’s AP exams” points to the 2023 exams — treated as 2023 here, TO VERIFY. The card now leads with the 2026–27 profile’s May 2026 figures (a share of the 143 AP students, not of seniors), so the 73% appears only as the dated 2023 Honor Roll item.',
      },
      {
        kind: 'gap',
        text: 'The school publishes AP Scholar and AP Capstone counts in its yearly profiles. The 2024–25 profile gave National Merit counts for 2023 and 2024; the 2025–26 and 2026–27 profiles list National Merit recognition with no counts or years. One profile’s counts are not a record, so this card shows no merit record.',
      },
    ],
    sources: [
      { label: 'carmelchristian.org — 2026–27 High School Profile (May 2026 AP results, AP Scholars, AP Capstone, weighting, rank policy)', url: SCHOOL_PROFILE },
      { label: 'carmelchristian.org — 2024–25 High School Profile (May 2024 AP results)', url: 'https://carmelchristian.org/pdf/High_School_Profile_24-25.pdf' },
      { label: 'Carmel Christian — 2025–26 High School Profile (May 2025 AP results; Google Drive copy)', url: 'https://drive.google.com/file/d/1WWkiHYPy9PVPCAMgzsNr1yV6TdsovRNE/view' },
      { label: 'carmelchristian.org — AP School Honor Roll (Platinum; participation and score percentages; course/section/teacher counts)', url: AP_HONOR_ROLL },
    ],
  },

  /* ------------------------------------------------------- counseling ------ */
  counseling: {
    headline:
      'One dedicated, NACCAP-certified college counselor runs a fully published program — a grade-by-grade timeline, a signature “College Boot Camp”, an essay workshop, and an admissions panel.',
    subhead:
      'Naviance and the Common Application are the tools; a separate academic advisor and personal counselor carry course-planning and pastoral load off the college office.',
    stats: [
      { value: '1', label: 'dedicated college counselor (NACCAP-certified)' },
      { value: 'Naviance', label: 'platform · Common Application · NCAA code 9999' },
      { value: '4-year', label: 'published grade-by-grade College Planning Timeline' },
      { value: '2 / yr', label: 'excused college-visit absences per student' },
    ],
    roster: [
      {
        role: 'College Counselor',
        name: 'Marsha Berry',
        detail: 'NACCAP-certified · runs the essay workshop and proofing, submits transcripts and letters of recommendation, trains students on Naviance and the Common App, and writes the counselor LOR.',
        email: 'berrym@carmelchristian.org',
      },
      {
        role: 'Academic Advisor',
        name: 'Dan Gwilt',
        detail: 'Course planning for grades 8–11 — the placement work that feeds the transcript.',
        email: 'gwiltd@carmelchristian.org',
      },
      {
        role: 'Personal Counselor / Registrar',
        name: 'Clay Kessler',
        detail: 'Personal counseling and registrar for grades 9–12 — pastoral load carried off the college office.',
        email: 'kesslerc@carmelchristian.org',
      },
      {
        role: 'ES & MS Counselor',
        name: 'Logan Campbell',
        detail: 'Elementary and middle school counseling.',
        email: 'campbelll@carmelchristian.org',
      },
    ],
    timelineTitle: 'The four-year College Planning Timeline',
    timeline: [
      {
        grade: '9',
        intensity: 'Strong Start & Good Habits',
        items: ['Build the study habits and GPA the transcript rests on', 'Get involved early — the foundation for later leadership'],
        note: 'Focus: be a strong high-school student first',
      },
      {
        grade: '10',
        intensity: 'Involvement & Service',
        items: ['Deepen involvement and service', 'Begin thinking about direction and fit'],
      },
      {
        grade: '11',
        intensity: 'Testing & College Research',
        items: ['**PSAT/NMSQT** — the National Merit gateway', 'March essay rough draft with Berry and English faculty', 'February 1:1 with Berry and family to build the list'],
        note: 'Standardized testing and college research in earnest',
      },
      {
        grade: '12',
        intensity: 'Completing Essays & Applications',
        items: ['**College Boot Camp Day** before senior year (May sign-ups)', 'June/August “Logins and Letters” sessions', 'Early-action applications in October'],
        note: 'Focus: complete essays and applications',
      },
    ],
    mechanicsTitle: 'Anatomy of a College Application — the eight parts the office coaches',
    mechanics: [
      'Transcript',
      'Test scores',
      'Essays',
      'Application',
      'Counselor LOR',
      'Teacher LOR',
      'Activities / service / leadership',
      'Resume',
    ],
    mechanicsNote:
      'That is the office’s own published “Anatomy of a College Application” framework, word for word, with eight named parts. The signature “College Boot Camp” pairs a Boot Camp Day with follow-up “Logins and Letters” sessions. A student essay-writing workshop with proofreading runs alongside. Berry and English teachers read the 11th-grade rough draft.',
    reach: [
      'College rep visits during Monday/Wednesday Crew classes or lunch (5–20 minutes each)',
      'A **College Admissions Panel** — public, private and Christian-college reps, a financial-aid officer, a Marine recruiter and a campus minister',
      'Naviance links student, counselor and colleges · Common Application · NCAA code 9999',
      'Two excused college-visit absences per student per year',
    ],
    flags: [
      {
        kind: 'gap',
        text: 'The public site does not publish the senior class size, the number of seniors per counselor, or the yearly count of college rep visits. So this card states no caseload figure, rather than working one out from a number that is not published.',
      },
    ],
    sources: [
      { label: 'carmelchristian.org — Guidance staff (names, titles, NACCAP certification)', url: GUIDANCE_STAFF },
      { label: 'carmelchristian.org — College Tips and Information for HS Students (timeline, Boot Camp, tools, panel, rep visits)', url: COLLEGE_TIPS },
    ],
  },

  /* --------------------------------------------------------- outcomes ------ */
  outcomes: {
    headline:
      '230 colleges appear on the school’s acceptance lists. Yale, Princeton, Penn and Duke lead them, with a deep bench of NC public and Christian colleges.',
    subhead:
      'The school lists colleges on its College Acceptances page and in its 2026–27 High School Profile. Neither gives a time window, counts or markings showing where students enrolled. So together they read as acceptances built up over time. Here they are scored against the current U.S. News tiers.',
    stats: [
      { value: '230', label: 'colleges on the acceptance lists (233 entries; three colleges appear under two names)' },
      { value: '6 of 8', label: 'Ivy League — Brown, Cornell, Dartmouth, Penn, Princeton, Yale' },
      { value: '39', label: 'Top-75 National Universities on the lists' },
      { value: '9', label: 'HBCUs on the lists' },
    ],
    buckets: [
      { tier: 'Ivy League', count: '6 / 8', note: '— Brown, Cornell, Dartmouth, Penn, Princeton, Yale' },
      { tier: '“Ivy Plus”', count: '8 / 17', note: '— adds Duke and Johns Hopkins' },
      { tier: 'Top-75 National Universities', count: '39 / 75' },
      { tier: 'Top-75 Liberal Arts', count: '12 / 75', note: '— incl. Davidson, Washington & Lee, Furman, Rhodes, Sewanee, Richmond, Trinity, Wofford, Agnes Scott, Centre, Spelman' }, // plain-ok: centre
      { tier: 'Power Four', count: '45 / 68' },
      { tier: 'HBCUs', count: '9 / 107', note: '— incl. Hampton, Howard, Spelman, NC A&T, Florida A&M' },
    ],
    collegesTitle: 'Every named acceptance',
    colleges,
    collegesTotal: '230 colleges (233 entries; three colleges appear under two names) · no time window, counts or enrollment markings published',
    scholarships: [
      'No scholarship dollar totals published',
      'No per-class acceptance counts — neither list gives a year window',
      'No enrollment markings — acceptances only',
    ],
    scholarshipsNote:
      'The school publishes no scholarship-offer totals and no named-award ledger anywhere in the materials located for this pass.',
    flags: [
      {
        kind: 'verify',
        text: 'The “Xavier University” entry is ambiguous between Xavier (OH) and Xavier of Louisiana (an HBCU); it is left uncategorized pending confirmation, so the HBCU bucket count of 9 excludes it. Bucket membership near the Top-75 line (e.g. Agnes Scott, Hampden-Sydney) should be re-confirmed against the live U.S. News edition at ingest.',
      },
    ],
    sources: [
      { label: 'carmelchristian.org — College Acceptances (full named list; no window, counts or markings)', url: ACCEPTANCES },
      { label: 'carmelchristian.org — 2026–27 High School Profile (172-college acceptance list; no window, counts or markings)', url: SCHOOL_PROFILE },
      { label: 'U.S. News 2027 rankings (tier scoring)', url: 'https://www.usnews.com/best-colleges/rankings/national-universities' },
    ],
  },

  /* ------------------------------------------------------------- edge ------ */
  edge: {
    headline:
      'The edge here is a fully published, sequenced counseling program plus a broad-participation AP record — legibility and cadence rather than national-competition credentials.',
    subhead:
      'What the school hands a family is a documented four-year plan and a top-tier College Board recognition; what it does not publish is a research-program or Olympiad track.',
    levers: [
      {
        title: 'Lever 1 — Build the record',
        hint: 'what your child brings',
        glyph: '◆',
        items: [
          '**A strong AP record** — in May 2026, 96% of the 143 AP students scored 3+ on at least one exam, and 71 earned AP Scholar awards. The school was a Platinum AP School Honor Roll school in 2023.',
          '**A heavy-load group exists** — 32 students earned AP Scholar with Distinction in 2026. In 2023, 19% of seniors sat five or more AP exams.',
          '**A sequenced plan** — the published four-year timeline runs Strong Start → Involvement & Service → Testing & Research → Essays & Applications. So a student works toward the application from 9th grade. It is not thrown together in the fall of senior year.',
        ],
      },
      {
        title: 'Lever 2 — What the office brings',
        hint: 'what the building lends the file',
        glyph: '▲',
        items: [
          '**A NACCAP-certified counselor** — name recognition inside the Christian-college admissions circuit, matching the list’s deepest concentrations (Christian colleges and NC publics).',
          '**A signature program that reps see** — the College Admissions Panel puts college reps in one room with families. They come from public, private and Christian colleges. A financial-aid officer, a Marine recruiter and a campus minister join them.',
          '**A clear transcript** — a stated weighting range and a no-rank policy let a reader judge, in context, how demanding a student’s courses were. The AP Honor Roll adds an outside seal of approval.',
        ],
        note: 'No research program, Olympiad results, or national-competition credentials are published — the differentiators are cadence and legibility, not competition results.',
      },
    ],
    flags: [],
    sources: [
      { label: 'carmelchristian.org — 2026–27 High School Profile (AP results)', url: SCHOOL_PROFILE },
      { label: 'carmelchristian.org — AP School Honor Roll (Platinum recognition)', url: AP_HONOR_ROLL },
      { label: 'carmelchristian.org — College Tips and Information for HS Students (timeline, panel)', url: COLLEGE_TIPS },
      { label: 'carmelchristian.org — Guidance staff (NACCAP certification)', url: GUIDANCE_STAFF },
    ],
  },

  /* -------------------------------------------------------- wholeClass ----- */
  wholeClass: {
    headline:
      'The 2026–27 profile publishes Class of 2026 test and GPA data as ranges, not distributions — a middle 50% for SAT, ACT and GPA, and nothing behind it.',
    subhead:
      'The school does not rank, so the weighted range stands in for class position. But it publishes no percentiles, quintiles or counts of test-takers. So the shape of the class behind these ranges cannot be worked out.',
    scoreTables: [
      {
        title: 'SAT & ACT middle-50% ranges',
        hint: '— Class of 2026',
        noPercentiles: true,
        rows: [
          { label: 'SAT total (middle 50%)', values: ['1050–1340'] },
          { label: 'ACT composite (middle 50%)', values: ['18–27'] },
        ],
        note: 'Ranges only — the profile publishes the middle 50%, not percentiles or tester counts.',
      },
      {
        title: 'GPA ranges',
        hint: '— Class of 2026',
        noPercentiles: true,
        rows: [
          { label: 'Weighted GPA', values: ['3.20–4.18'] },
          { label: 'Unweighted GPA', values: ['3.14–3.86'] },
        ],
        note: 'Ranges, not a quintile distribution — the school does not rank, and no GPA quantiles are published. The Class of 2026 is the first class on the new weighting (honors +0.5, AP +1.0), so its weighted range does not compare with earlier classes.',
      },
    ],
    quintiles: [],
    gpaNote:
      'No GPA distribution or quintile table is published — the weighted and unweighted ranges above (Class of 2026) are all the GPA data the school publishes.',
    support: [
      {
        label: 'Personal counseling on staff',
        text: 'A Personal Counselor / Registrar (Clay Kessler) serves grades 9–12, distinct from the college office — the pastoral and personal-support channel.',
      },
    ],
    middle: [
      {
        label: 'The list matches a broad class',
        text: 'The acceptance lists run from Yale, Princeton, Penn and Duke through NC public universities (Chapel Hill, NC State, UNC Charlotte, App State, East Carolina). They also include Christian colleges, community colleges and trade schools (NASCAR Technical Institute). That is the spread of a broad class, not an all-elite one.',
      },
      {
        label: 'When direction changes',
        text: 'Art and specialist schools appear. They include SCAD, Ringling College of Art & Design, Watkins College of Art and UNC School of the Arts. New York Film Academy and The American Musical & Dramatic Academy appear too. So do universities in the UK and elsewhere abroad: St Andrews, Glasgow, Stirling, York, Brock and Cape Breton.',
      },
    ],
    flags: [
      {
        kind: 'gap',
        text: 'No score percentiles, no GPA quintiles, no tester counts and no per-quintile outcomes are published — only the ranges above. The shape of the class is not recoverable from public sources.',
      },
    ],
    sources: [
      { label: 'carmelchristian.org — 2026–27 High School Profile (SAT/ACT/GPA ranges, rank policy)', url: SCHOOL_PROFILE },
      { label: 'carmelchristian.org — College Acceptances (breadth of destinations)', url: ACCEPTANCES },
    ],
  },

  /* ---------------------------------------------------------- verdict ------ */
  verdict: {
    headline:
      'A well-documented, sequenced counseling program and a strong AP record — with enrollment data behind the acceptance list the one real hole a visit should close.',
    subhead:
      'The process disclosure is unusually complete; the outcomes and test data are thinner.',
    points: [
      {
        label: 'The AP record is broad',
        text: 'In May 2026, 96% of the 143 students who took AP exams scored 3+ on at least one, and 71 earned AP Scholar awards. The school was also a Platinum AP School Honor Roll school in 2023.',
      },
      {
        label: 'The counseling program is fully published',
        text: 'A grade-by-grade timeline, a signature College Boot Camp, an essay workshop, an eight-part application framework and an admissions panel.',
      },
      {
        label: 'A single dedicated counselor',
        text: 'One NACCAP-certified college counselor, cushioned by a separate academic advisor and personal counselor — but the senior caseload is never stated, so ask it directly.',
      },
      {
        label: 'Outcomes show breadth',
        text: '230 named colleges, led by Yale, Princeton, Penn and Duke, deep in NC public universities and Christian colleges. But the lists do not mark enrollments, so they show acceptances, not where students enrolled.',
      },
      {
        label: 'The Class of 2026 is on a new GPA weighting',
        text: 'From the Class of 2026, honors courses carry **+0.5** and AP courses **+1.0**, down from **+1** and **+2** before. The Class of 2026 ranges above are on the new scale, so they do not compare with older classes’ ranges.',
      },
    ],
    checklist: [
      'How many seniors does the college counselor carry at peak season, and how large is the senior class?',
      'The profile gives score ranges only. How many seniors submit SAT or ACT scores, and how many apply test-optional?',
      'Which AP courses actually run next year, and how are students placed into them?',
      'The acceptance list marks no enrollments. Where did last year’s class actually enroll, and in what numbers at each college?',
      'How are testing accommodations documented for the College Board and ACT, and what learning-support is available beyond personal counseling?',
      'Roughly how many college reps visit each year, and how does the College Admissions Panel fit the application calendar?',
    ],
    flags: [],
    sources: [
      { label: 'Verdict synthesized by the researcher from the sources cited on the cards above' },
    ],
  },
}
