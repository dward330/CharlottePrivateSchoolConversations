// Davidson Day School — the six College Support cards.
//
// Every figure is transcribed from the school's OWN published materials — chiefly
// the 2026–27 School Profile PDF — or from named third-party coverage. See
// source-material/college-support/davidson-day/Davidson Day - College Support -
// School Profile 2026-2027.md (the current profile, page by page) and
// Redesign Research 2026.md for the hard data, source URLs, and gap notes.
//
// Davidson Day is the smallest school in the set (total 565, Upper School 184,
// Class of 2027 = 50) and publishes materially less than the larger independents.
// Two things follow, and both are honest findings rather than research failures:
//
//  1. The school has withheld testing profiles for every class since 2021 —
//     the current profile "will not be providing the testing profiles for the
//     Class of 2027" because of test-optional policies. The Whole Class card
//     therefore carries the LAST published scores (Classes of 2021 and 2020,
//     from the 2020–21 profile), labelled as such. The school publishes no AP
//     performance data and no National Merit record, so the Transcript card
//     carries no AP-score stats and no merit ledger — those blocks are simply
//     absent rather than filled with third-party or estimated numbers.
//  2. Self-reported score ranges DO exist on aggregator sites. They are
//     deliberately excluded: they are user-submitted, not school-reported, and
//     at this class size the samples are tiny.
//
// NAME-COLLISION WARNING: Davidson Day School (Davidson, NC) is NOT Davidson
// Academy (Reno, NV), which publishes large National Merit cohorts. Searches for
// "Davidson" + "National Merit" return the Nevada school almost exclusively.
// Never attribute those figures here.

import type { CollegeSupportProgram } from '../collegeSupport.ts'

/* The 2021–2026 acceptance list: the UNION of two consecutive School Profile
   lists — the 2025–26 profile's "2021 – 2025" (255 institutions) and the
   2026–27 profile's "2022 – 2026" (253). 278 institutions that accepted at
   least one Davidson Day student across six graduating classes; neither list
   can be split by class. A later list is merged in, never swapped for the old
   one (user decision 2026-11-04), so the 25 colleges the newer list does not
   reprint stay. Each institution appears once: where the two lists spell it
   differently the row keeps its official name, so 'Virginia Wesleyan
   University' now reads 'Batten University', its name since 2026-07-01. The 23
   new rows are written as the 2026–27 profile prints them. Rank labels and
   bucket tags are scored against the 2027 U.S. News tables; an institution
   outside those tables carries no tag, which is why many rows are untagged.
   Nothing here is marked `enrolling` — neither profile bolds anything and the
   school does not publish which colleges students attended. */
const colleges = [
  { name: 'AMDA College of the Performing Arts (Los Angeles)', cats: [] },
  { name: 'Adelphi University', cats: [] },
  { name: 'Agnes Scott College', cats: ['lac75'] },
  { name: 'Alabama A&M University', cats: ['hbcu'] },
  { name: 'Allegheny College', cats: [] },
  { name: 'American University', cats: [] },
  { name: 'Anderson University (Indiana)', cats: [] },
  { name: 'Anderson University (South Carolina)', cats: [] },
  { name: 'Appalachian State University', cats: [] },
  { name: 'Auburn University', cats: ['p4'] },
  { name: 'Bard College', cats: ['lac75'] },
  { name: 'Barry University', cats: [] },
  { name: 'Bates College', cats: ['lac75'] },
  { name: 'Batten University', cats: [] },
  { name: 'Baylor University', cats: ['p4'] },
  { name: 'Belmont Abbey College', cats: [] },
  { name: 'Belmont University', cats: [] },
  { name: 'Benedictine University', cats: [] },
  { name: 'Bentley University', cats: [] },
  { name: 'Berry College', cats: [] },
  { name: 'Binghamton University', cats: ['nu75'] },
  { name: 'Boston College', cats: ['nu75', 'p4'] },
  { name: 'Boston University', cats: ['nu75'] },
  { name: 'Brandeis University', cats: ['nu75'] },
  { name: 'Brevard College', cats: [] },
  { name: 'Bridgewater College', cats: [] },
  { name: 'Brown University', cats: ['ivy', 'ivyplus', 'nu75'] },
  { name: 'Bucknell University', cats: ['lac75'] },
  { name: 'Butler University', cats: [] },
  { name: 'California State University Long Beach', cats: [] },
  { name: 'Carnegie Mellon University', cats: ['nu75'] },
  { name: 'Case Western Reserve University', cats: ['nu75'] },
  { name: 'Catawba College', cats: [] },
  { name: 'Centre College', cats: ['lac75'] },
  { name: 'Charleston Southern University', cats: [] },
  { name: 'Christopher Newport University', cats: [] },
  { name: 'Clark University', cats: [] },
  { name: 'Clarkson University', cats: [] },
  { name: 'Clemson University', cats: ['p4'] },
  { name: 'Coastal Carolina University', cats: [] },
  { name: 'Colby College', cats: ['lac75'] },
  { name: 'Colgate University', cats: ['lac75'] },
  { name: 'College of Charleston', cats: [] },
  { name: 'Colorado College', cats: ['lac75'] },
  { name: 'Colorado School of Mines', cats: [] },
  { name: 'Colorado State University', cats: [] },
  { name: 'Columbia College Chicago (NOT Columbia University)', cats: [] },
  { name: 'Connecticut College', cats: ['lac75'] },
  { name: 'Cornell University', cats: ['ivy', 'ivyplus', 'nu75'] },
  { name: 'Dartmouth College', cats: ['ivy', 'ivyplus', 'nu75'] },
  { name: 'Davidson College', cats: ['lac75'] },
  { name: 'DePaul University', cats: [] },
  { name: 'Denison University', cats: ['lac75'] },
  { name: 'Dickinson College', cats: ['lac75'] },
  { name: 'Drexel University', cats: [] },
  { name: 'Duke University', cats: ['ivyplus', 'nu75', 'p4'] },
  { name: 'East Carolina University', cats: [] },
  { name: 'East Tennessee State University', cats: [] },
  { name: 'East Texas A&M University', cats: [] },
  { name: 'Eastern Mennonite University', cats: [] },
  { name: 'Eckerd College', cats: [] },
  { name: 'Elon University', cats: [] },
  { name: 'Embry-Riddle Aeronautical University, Daytona Beach', cats: [] },
  { name: 'Emerson College', cats: [] },
  { name: 'Emmanuel College', cats: [] },
  { name: 'Emory University', cats: ['nu75'] },
  { name: 'Erskine College', cats: [] },
  { name: 'Fairfield University', cats: [] },
  { name: 'Fisk University', cats: ['hbcu'] },
  { name: 'Flagler College', cats: [] },
  { name: 'Florida Atlantic University', cats: [] },
  { name: 'Florida Southern College', cats: [] },
  { name: 'Florida State University', cats: ['nu75', 'p4'] },
  { name: 'Fordham University', cats: [] },
  { name: 'Fort Lewis College', cats: [] },
  { name: 'Furman University', cats: ['lac75'] },
  { name: 'Gardner-Webb University', cats: [] },
  { name: 'George Mason University', cats: [] },
  { name: 'George Washington University', cats: ['nu75'] },
  { name: 'Georgetown University', cats: ['ivyplus', 'nu75'] },
  { name: 'Georgia Institute of Technology', cats: ['nu75', 'p4'] },
  { name: 'Georgia Southern University', cats: [] },
  { name: 'Georgia State University', cats: [] },
  { name: 'Gettysburg College', cats: ['lac75'] },
  { name: 'Gonzaga University', cats: [] },
  { name: 'Greensboro College', cats: [] },
  { name: 'Greenville University', cats: [] },
  { name: 'Guilford College', cats: [] },
  { name: 'Hamline University', cats: [] },
  { name: 'Hampden-Sydney College', cats: [] },
  { name: 'High Point University', cats: [] },
  { name: 'Hofstra University', cats: [] },
  { name: 'Hollins University', cats: [] },
  { name: 'Howard University', cats: ['nu75', 'hbcu'] },
  { name: 'Indiana University Bloomington', cats: ['nu75', 'p4'] },
  { name: 'Iowa State University', cats: ['p4'] },
  { name: 'Ithaca College', cats: [] },
  { name: 'Jacksonville University', cats: [] },
  { name: 'James Madison University', cats: [] },
  { name: 'John Cabot University (Italy)', cats: [] },
  { name: 'Johnson & Wales University Charlotte', cats: [] },
  { name: 'Juniata College', cats: [] },
  { name: 'Kenyon College', cats: ['lac75'] },
  { name: 'Lehigh University', cats: ['nu75'] },
  { name: 'Lenoir-Rhyne University', cats: [] },
  { name: 'Liberty University', cats: [] },
  { name: 'Lincoln Memorial University', cats: [] },
  { name: 'Louisiana State University', cats: ['p4'] },
  { name: 'Loyola Marymount University', cats: [] },
  { name: 'Loyola University Chicago', cats: [] },
  { name: 'Lynn University', cats: [] },
  { name: 'Manhattan School of Music', cats: [] },
  { name: 'Marist University', cats: [] },
  { name: 'Marquette University', cats: [] },
  { name: 'Mars Hill University', cats: [] },
  { name: 'Marymount Manhattan College', cats: [] },
  { name: 'Mercer University', cats: [] },
  { name: 'Merrimack College', cats: [] },
  { name: 'Methodist University', cats: [] },
  { name: 'Miami University (Ohio)', cats: [] },
  { name: 'Michigan State University', cats: ['nu75', 'p4'] },
  { name: 'Middlebury College', cats: ['lac75'] },
  { name: 'Mississippi State University', cats: ['p4'] },
  { name: 'Montana State University', cats: [] },
  { name: 'Mount Holyoke College', cats: ['lac75'] },
  { name: 'Muhlenberg College', cats: ['lac75'] },
  { name: 'Nazareth University', cats: [] },
  { name: 'New Jersey Institute of Technology', cats: [] },
  { name: 'North Carolina A&T State University', cats: ['hbcu'] },
  { name: 'North Carolina State University', cats: ['nu75', 'p4'] },
  { name: 'Northeastern University', cats: ['nu75'] },
  { name: 'Northwestern University', cats: ['ivyplus', 'nu75', 'p4'] },
  { name: 'Notre Dame College (Ohio — NOT Univ. of Notre Dame)', cats: [] },
  { name: 'Nova Southeastern University', cats: [] },
  { name: 'Oberlin College', cats: ['lac75'] },
  { name: 'Ohio University', cats: [] },
  { name: 'Oklahoma City University', cats: [] },
  { name: 'Old Dominion University', cats: [] },
  { name: 'Oregon State University', cats: [] },
  { name: 'Oxford College of Emory University', cats: [] },
  { name: 'Pace University', cats: [] },
  { name: 'Penn State Berks', cats: [] },
  { name: 'Penn State University', cats: ['nu75', 'p4'] },
  { name: 'Pepperdine University', cats: [] },
  { name: 'Point Loma Nazarene University', cats: [] },
  { name: 'Point Park University', cats: [] },
  { name: 'Pratt Institute (art & design)', cats: [] },
  { name: 'Presbyterian College', cats: [] },
  { name: 'Providence College', cats: [] },
  { name: 'Purdue University', cats: ['nu75', 'p4'] },
  { name: 'Queens University of Charlotte', cats: [] },
  { name: 'Quinnipiac University', cats: [] },
  { name: 'Radford University', cats: [] },
  { name: 'Randolph College', cats: [] },
  { name: 'Randolph-Macon College', cats: [] },
  { name: 'Rensselaer Polytechnic Institute', cats: ['nu75'] },
  { name: 'Rhodes College', cats: ['lac75'] },
  { name: 'Richmond American University London (UK)', cats: [] },
  { name: 'Roanoke College', cats: [] },
  { name: 'Rochester Institute of Technology', cats: [] },
  { name: 'Roger Williams University', cats: [] },
  { name: 'Rollins College', cats: [] },
  { name: 'Rutgers University', cats: ['nu75', 'p4'] },
  { name: 'SUNY Buffalo', cats: [] },
  { name: 'Salve Regina University', cats: [] },
  { name: 'Samford University', cats: [] },
  { name: 'Savannah College of Art and Design (SCAD — art & design)', cats: [] },
  { name: 'Seton Hall University', cats: [] },
  { name: 'Seton Hill University', cats: [] },
  { name: 'Sewanee: The University of the South', cats: ['lac75'] },
  { name: 'Siena University', cats: [] },
  { name: 'Smith College', cats: ['lac75'] },
  { name: 'Southern Methodist University', cats: ['p4'] },
  { name: 'Southern New Hampshire University', cats: [] },
  { name: 'Southwest Minnesota State University', cats: [] },
  { name: 'Spalding University', cats: [] },
  { name: 'St. Lawrence University', cats: ['lac75'] },
  { name: 'Stetson University', cats: [] },
  { name: 'Stevenson University', cats: [] },
  { name: 'Suffolk University', cats: [] },
  { name: 'Susquehanna University', cats: [] },
  { name: 'Swarthmore College', cats: ['lac75'] },
  { name: 'Sweet Briar College', cats: [] },
  { name: 'Syracuse University', cats: ['nu75', 'p4'] },
  { name: 'Temple University', cats: [] },
  { name: 'Texas A&M University', cats: ['nu75', 'p4'] },
  { name: 'Texas Christian University', cats: ['p4'] },
  { name: 'The College of Wooster', cats: [] },
  { name: 'The Ohio State University', cats: ['nu75', 'p4'] },
  { name: 'The University of Alabama', cats: ['p4'] },
  { name: 'The University of Edinburgh (UK)', cats: [] },
  { name: 'The University of Manchester (UK)', cats: [] },
  { name: 'The University of Montana', cats: [] },
  { name: 'The University of Tampa', cats: [] },
  { name: 'The University of Tennessee, Chattanooga', cats: [] },
  { name: 'The University of Tennessee, Knoxville', cats: ['p4'] },
  { name: 'Tulane University of Louisiana', cats: ['nu75'] },
  { name: 'Tusculum University', cats: [] },
  { name: 'United States Air Force Academy', cats: ['lac75'] },
  { name: 'United States Military Academy at West Point', cats: ['lac75'] },
  { name: 'University College London (UK)', cats: [] },
  { name: 'University of Alabama at Birmingham', cats: [] },
  { name: 'University of Arizona', cats: ['p4'] },
  { name: 'University of California, Davis', cats: ['nu75'] },
  { name: 'University of California, Merced', cats: ['nu75'] },
  { name: 'University of California, Santa Cruz', cats: [] },
  { name: 'University of Charleston', cats: [] },
  { name: 'University of Chicago', cats: ['ivyplus', 'nu75'] },
  { name: 'University of Colorado Boulder', cats: ['p4'] },
  { name: 'University of Colorado Denver', cats: [] },
  { name: 'University of Connecticut', cats: ['nu75'] },
  { name: 'University of Copenhagen (Denmark)', cats: [] },
  { name: 'University of Dayton', cats: [] },
  { name: 'University of Denver', cats: [] },
  { name: 'University of Florida', cats: ['nu75', 'p4'] },
  { name: 'University of Georgia', cats: ['nu75', 'p4'] },
  { name: 'University of Hawaii (Manoa)', cats: [] },
  { name: 'University of Iowa', cats: ['p4'] },
  { name: 'University of Kentucky', cats: ['p4'] },
  { name: 'University of Lynchburg', cats: [] },
  { name: 'University of Mary Washington', cats: [] },
  { name: 'University of Maryland', cats: ['nu75', 'p4'] },
  { name: 'University of Massachusetts Amherst', cats: ['nu75'] },
  { name: 'University of Miami', cats: ['nu75', 'p4'] },
  { name: 'University of Michigan', cats: ['nu75', 'p4'] },
  { name: 'University of Minnesota Twin Cities', cats: ['nu75', 'p4'] },
  { name: 'University of Mississippi', cats: ['p4'] },
  { name: 'University of Missouri', cats: ['p4'] },
  { name: 'University of Nevada, Las Vegas', cats: [] },
  { name: 'University of North Carolina School of the Arts', cats: [] },
  { name: 'University of North Carolina Wilmington', cats: [] },
  { name: 'University of North Carolina at Asheville', cats: [] },
  { name: 'University of North Carolina at Chapel Hill', cats: ['nu75', 'p4'] },
  { name: 'University of North Carolina at Charlotte', cats: [] },
  { name: 'University of North Carolina at Greensboro', cats: [] },
  { name: 'University of North Carolina at Pembroke', cats: [] },
  { name: 'University of North Dakota', cats: [] },
  { name: 'University of North Florida', cats: [] },
  { name: 'University of Pittsburgh', cats: ['nu75', 'p4'] },
  { name: 'University of Rhode Island', cats: [] },
  { name: 'University of Richmond', cats: ['lac75'] },
  { name: 'University of Rochester', cats: ['nu75'] },
  { name: 'University of San Francisco', cats: [] },
  { name: 'University of South Carolina Beaufort', cats: [] },
  { name: 'University of South Carolina', cats: ['p4'] },
  { name: 'University of South Florida', cats: [] },
  { name: 'University of Toronto (Canada)', cats: [] },
  { name: 'University of Utah', cats: ['p4'] },
  { name: 'University of Vermont', cats: [] },
  { name: 'University of Virginia', cats: ['nu75', 'p4'] },
  { name: 'University of Washington', cats: ['nu75', 'p4'] },
  { name: 'University of Wisconsin-Madison', cats: ['nu75', 'p4'] },
  { name: 'University of Wyoming', cats: [] },
  { name: 'Vanderbilt University', cats: ['nu75', 'p4'] },
  { name: 'Vassar College', cats: ['lac75'] },
  { name: 'Villanova University', cats: ['nu75'] },
  { name: 'Virginia Commonwealth University', cats: [] },
  { name: 'Virginia Polytechnic Institute and State University', cats: ['nu75', 'p4'] },
  { name: 'Wake Forest University', cats: ['nu75', 'p4'] },
  { name: 'Warren Wilson College', cats: [] },
  { name: 'Wartburg College', cats: [] },
  { name: 'Washington State University', cats: [] },
  { name: 'Washington University in St. Louis', cats: ['ivyplus', 'nu75'] },
  { name: 'Washington and Lee University', cats: ['lac75'] },
  { name: 'Wentworth Institute of Technology', cats: [] },
  { name: 'West Virginia University', cats: ['p4'] },
  { name: 'Western Carolina University', cats: [] },
  { name: 'Western New England University', cats: [] },
  { name: 'Westmont College', cats: [] },
  { name: 'Wheaton College (MA)', cats: [] },
  { name: 'Widener University', cats: [] },
  { name: 'William & Mary', cats: ['nu75'] },
  { name: 'Williams College', cats: ['lac75'] },
  { name: 'Wingate University', cats: [] },
  { name: 'Winston-Salem State University', cats: ['hbcu'] },
  { name: 'Wofford College', cats: ['lac75'] },
  { name: 'Woodbury University', cats: [] },
  { name: 'Xavier University', cats: [] },
]

const PROFILE =
  'https://resources.finalsite.net/images/v1790855129/davidsondayorg/nlxzlvymosnampuadraw/2526CollegeProfile.pdf'
/* The 2025–26 edition — the source of the 2021–2025 half of the list. The
   school overwrote it at the same Finalsite asset; this Wayback capture
   (2026-03-07) is the verified copy of the PDF itself. */
const PROFILE_2526 =
  'https://web.archive.org/web/20260307054121/https://resources.finalsite.net/images/v1764962120/davidsondayorg/nlxzlvymosnampuadraw/2526CollegeProfile.pdf'
/* The 2020–21 College Profile — the last edition to print SAT and ACT scores.
   Still live on the school's own Issuu account. */
const PROFILE_2021 = 'https://issuu.com/davidsondayschool/docs/dds80-college_profile-2020-21_online'
const CATALOG = 'https://issuu.com/davidsondayschool/docs/2026-2027_upper_school_course_catalog'
const COUNSELING = 'https://www.davidsonday.org/academics/college-counseling'

export const davidsonDay: CollegeSupportProgram = {
  /* The area's SECOND card, after Where Graduates Go. Unlike every other card here, these figures are
     GOVERNMENT-published — the UNC System's Insight dashboard, pulled via the
     nc-admissions-data skill — rather than the school’s own marketing number.
     Full per-term counts, the exact filter values and the provenance header are in
     source-material/college-support/davidson-day/
     Davidson Day School - College Support - UNC System Admissions.md.

     Every rate ships with its denominator: these are small cells, and a bare
     percentage off a single-digit base is not publishable. The five-year figure is
     POOLED — sum(admitted)/sum(applied) over the five calendar terms Fall T−4 … Fall T
     (a skipped term shortens the pool; an older one is never pulled in) — never the
     mean of the five annual rates. Written by `npm run nc:write`; never typed. */
  ncAdmissions: {
    headline:
      'Across the six top-ranked NC public universities, Davidson Day School’s applicants were admitted at a pooled 59.2% over the last five entering classes — 171 acceptances from 289 applications.',
    subhead:
      'NC State University is the hard one: 50.0% in Fall 2026 — 9 of 18 — against higher rates at the other five universities. These are UNC-system figures published by the state, not the school’s own.',
    stats: [
      { value: '289', label: 'applications to the six universities, Fall 2022–2026' },
      { value: '59.2%', label: 'pooled admit rate — 171 of 289 across those five classes' },
      { value: '50.0%', label: 'at NC State University — 9 of 18 in Fall 2026, the lowest of the six that year' },
      { value: 'UNC-Chapel Hill', label: 'drew the most applications in Fall 2026 (19)' },
    ],
    latestTerm: '2026',
    universities: [
      {
        key: 'unc-chapel-hill',
        name: 'UNC-Chapel Hill',
        rank: 1,
        note: 'Flagship · Chapel Hill',
        applied: '19',
        accepted: '12',
        rate: '63.2%',
        ratePct: 0.632,
        enrolled: '3',
        fiveYearRate: '45.2%',
        fiveYearApplied: '93',
        fiveYearAccepted: '42',
        fiveYearEnrolled: '18',
      },
      {
        key: 'nc-state-university',
        name: 'NC State University',
        rank: 2,
        note: 'Flagship STEM · Raleigh · the lowest of the six in Fall 2026',
        applied: '18',
        accepted: '9',
        rate: '50.0%',
        ratePct: 0.5,
        enrolled: '2',
        fiveYearRate: '43.6%',
        fiveYearApplied: '94',
        fiveYearAccepted: '41',
        fiveYearEnrolled: '11',
      },
      {
        key: 'unc-charlotte',
        name: 'UNC Charlotte',
        rank: 3,
        note: 'Hometown campus',
        applied: '6',
        accepted: '5',
        rate: '83.3%',
        ratePct: 0.833,
        enrolled: '1',
        fiveYearRate: '90.3%',
        fiveYearApplied: '31',
        fiveYearAccepted: '28',
        fiveYearEnrolled: '4',
      },
      {
        key: 'east-carolina-university',
        name: 'East Carolina University',
        rank: 4,
        note: 'Greenville · eastern NC',
        applied: '1',
        accepted: '1',
        rate: '100.0%',
        ratePct: 1,
        enrolled: '—',
        fiveYearRate: '100.0%',
        fiveYearApplied: '19',
        fiveYearAccepted: '19',
        fiveYearEnrolled: '—',
      },
      {
        key: 'unc-wilmington',
        name: 'UNC Wilmington',
        rank: 5,
        note: 'Coastal · mid-selectivity',
        applied: '13',
        accepted: '11',
        rate: '84.6%',
        ratePct: 0.846,
        enrolled: '—',
        fiveYearRate: '76.1%',
        fiveYearApplied: '46',
        fiveYearAccepted: '35',
        fiveYearEnrolled: '3',
      },
      {
        key: 'unc-greensboro',
        name: 'UNC Greensboro',
        rank: 6,
        note: 'Piedmont Triad · the highest of the six in Fall 2026, tied with East Carolina University',
        applied: '2',
        accepted: '2',
        rate: '100.0%',
        ratePct: 1,
        enrolled: '—',
        fiveYearRate: '100.0%',
        fiveYearApplied: '6',
        fiveYearAccepted: '6',
        fiveYearEnrolled: '—',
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
  transcript: {
    headline:
      'Davidson Day publishes how its grades work in full: the scale, the weighting, and an unusually clear list of what the GPA leaves out. But it publishes no AP exam results and no National Merit record at all.',
    subhead:
      'The School Profile does the work test scores would otherwise do: full quality-point table, +0.5 Honors / +1.0 AP, a stated no-rank policy, and a three-point GPA distribution that discloses a 2.58 floor.',
    stats: [
      { value: '22', label: 'AP courses on the 2026–27 Profile’s offered list (the catalog lists 26)' },
      { value: 'Not published', label: 'AP exams sat, % scoring 3+, and exam policy' },
      { value: 'No rank', label: '“Davidson Day does not rank its students”' },
      { value: '4.67 / 3.93 / 2.58', label: 'Class of 2027 GPA — highest, median, lowest' },
    ],
    // No merit ledger: the school publishes no National Merit record of any
    // kind, so the block is omitted rather than shown empty.
    merit: [],
    depth: [
      {
        label: 'Mathematics',
        text: 'Calculus III (Post AP) — the only named post-AP course, and explicitly weighted +1.0 like an AP.',
      },
      {
        label: 'Computer science',
        text: 'Tops out at AP Computer Science A; there is no post-AP CS course. Both AP Computer Science Principles and AP Computer Science A are taught online through North Carolina Virtual Public School rather than on campus. Intro to AI is listed but still flagged as not offered in 2026–27.',
      },
      {
        label: 'World language',
        text: 'AP Spanish Language and AP French Language run; AP Spanish Literature is listed but not offered this year. Honors sequences reach Spanish V and French V.',
      },
      {
        label: 'Beyond campus',
        text: 'Independent Studies and online courses not sponsored by the school are excluded from the GPA. No dual-enrollment partnership is published — notable given Davidson College sits one mile away. The real off-campus depth is AFAR international field research.',
      },
    ],
    trust: [
      {
        label: 'Weighted, with a published table',
        text: 'A 93–100, A− 3.67, down to D− 0.67, all printed. Honors carry +0.5, AP +1.0, and Calculus III +1.0 — the post-AP course is explicitly given AP weight.',
      },
      {
        label: 'No rank → three summary points',
        text: 'The Profile gives the Class of 2027 highest (4.67), median (3.93) and lowest (2.58) GPA, transfers excluded. There is no quintile or decile table, so the shape of the distribution stays hidden.',
      },
      {
        label: 'Unusually explicit exclusions',
        text: 'The GPA leaves out transfer courses, Upper School courses taken in Middle School, Independent Studies, and online courses the school does not sponsor. It counts only work done at Davidson Day.',
      },
    ],
    flags: [
      {
        kind: 'verify',
        text: 'The 22-AP figure is a derived count of distinct College Board courses in the 2026–27 Profile’s table, excluding three marked “not offered in 26-27”, Calculus III and “AP w/ WE Service”. Against 2025–26: Physics II and Microeconomics are now offered, Macroeconomics is not, Business with Personal Finance is new, and AP Studio Art is no longer printed on the Profile (the 2026–27 course catalog still lists it). Two of the 22, CS Principles and CS A, are taught through North Carolina Virtual Public School. The school prints no AP total, and PrivateSchoolReview reports a non-reconciling “23 AP/advanced courses”.',
      },
      {
        kind: 'verify',
        text: 'The 2026–27 Profile prints this note under its Class of 2027 GPA figures: “Figures calculated from the 9/1/26 roster export (47 of 50 students with a GPA on file); confirm against final records and transfer-student exclusions before printing.” As published, the 4.67 / 3.93 / 2.58 figures are provisional and cover 47 of 50 students.',
      },
      {
        kind: 'gap',
        text: 'No AP exam results of any kind are published. The school does not give the number of exams taken, the number of students, or the share scoring 3+. Nor does it say whether students in an AP course must take the exam. The course list tells you what a student may take. It says nothing about results.',
      },
      {
        kind: 'gap',
        text: 'No National Merit or College Board recognition record could be found in the school’s materials, its news feed, or National Merit Scholarship Corporation listings. Unpublished does not mean zero. In a class of ~50, a count of zero or just a few would be normal.',
      },
      {
        kind: 'gap',
        text: '“Most rigorous course load” is never defined. There is no stated AP maximum and no published rule for who may take AP. Nor does the school describe how it answers the Common App’s question on curriculum rigor (how demanding a student’s courses are).',
      },
    ],
    sources: [
      { label: 'davidsonday.org — School Profile 2026–27 (grading scale, weighting, GPA distribution, course catalog)', url: PROFILE },
      { label: 'Upper School — course model', url: 'https://www.davidsonday.org/academics/upper-school' },
    ],
  },

  counseling: {
    headline:
      'Two counselors for 184 Upper Schoolers — about 92 Upper School students and 25 seniors (Class of 2027) per counselor — with the office’s stated start point in 9th grade rather than junior year.',
    subhead:
      'The small caseload is the believable part. What is missing is any written promise about what the office actually guarantees. It publishes no promise to review applications before they are sent, no stance on Early Decision or Early Action, and no process for recommendations.',
    stats: [
      { value: '~92:1', label: 'Upper School students per counselor (computed — 184 ÷ 2)' },
      { value: '2', label: 'college counselors, plus a registrar' },
      { value: '9th grade', label: 'when the office says counseling begins' },
      { value: 'Scoir', label: 'platform for applications and rep-visit scheduling' },
    ],
    roster: [
      {
        role: 'Director',
        name: 'Tia Hill',
        detail: 'Prior roles at Furman University per LinkedIn; M.Ed. Counselor Education, Clemson. Tenure at Davidson Day is not published.',
        email: 'thill@davidsonday.org',
      },
      {
        role: 'Assoc. Director',
        name: 'Caitlin Barndt',
        detail: 'Previously listed as College Counseling and Admission Associate. Named contact for scheduling college rep visits.',
        email: 'cbarndt@davidsonday.org',
      },
      {
        role: 'Registrar',
        name: 'Vanessa Noe',
        detail: 'Owns the transcript function.',
        email: 'vnoe@davidsonday.org',
      },
    ],
    timelineTitle: 'The published event slate — the office runs a predictable annual calendar',
    timeline: [
      {
        grade: 'Fall',
        intensity: 'Senior-weighted',
        items: ['Senior Night', 'Junior Planning Night', 'College 101', 'Senior Application Boot Camp'],
        note: 'College rep visits run Monday–Friday throughout the fall.',
      },
      {
        grade: 'Spring',
        intensity: 'Underclass + families',
        items: [
          'Financial Aid Night',
          'Athletic Recruitment Workshop',
          'Case Studies Program & College Fair, co-hosted with Cannon School',
          'Freshman & Sophomore Planning Night',
        ],
        note: 'The fair drew nearly 70 colleges; families sit as a mock admissions committee.',
      },
    ],
    mechanicsTitle: 'What the office says it covers',
    mechanics: [
      'Balanced college list',
      'Standardized test planning',
      'Application essays',
      'Financial aid process',
      'Career planning',
      'Final enrollment decision',
    ],
    mechanicsNote:
      'Applications and materials are sent through Scoir. Note what that list leaves out. Teacher recommendations appear only as a step in Scoir. There is no published policy on how many, how teachers are asked, or how the office supports them.',
    reach: [
      '**80+** college reps hosted per year — high per-student exposure for a 184-student Upper School',
      '**~70** colleges at the co-hosted Lake Norman case-studies fair',
      'Scoir · a current, publicly linked 4-page School Profile · NCAA eligibility resources · CEEB 340-971',
    ],
    flags: [
      {
        kind: 'verify',
        text: 'Both ratios are derived (184 ÷ 2 and 50 ÷ 2). The school never states a counselor-to-student ratio, and publishes no caseload assignment method or the point at which a student is assigned a counselor.',
      },
      {
        kind: 'gap',
        text: 'No grade-by-grade curriculum map is published. The live page carries no 9/10/11/12 breakdown — only “begins in 9th grade” plus the fall/spring event list, whose names map to grades only loosely.',
      },
      {
        kind: 'gap',
        text: 'The office makes no published promise that it reads every application before it is sent. It states no approach to Early Decision / Early Action, and no count of counselor campus visits. A two-person office could well review everything. But it never says so in writing.',
      },
    ],
    sources: [
      { label: 'davidsonday.org — College Counseling', url: COUNSELING },
      { label: 'School Profile 2026–27 (staff, enrollment, memberships)', url: PROFILE },
      { label: 'Faculty & Staff Directory (registrar email address)', url: 'https://www.davidsonday.org/directory' },
      // Not a citation: a methodology note. Aggregated professional profiles are
      // self-reported and are not cited as an authority, so there is deliberately
      // no URL here — see the `citeurls` plan, step 4.
      { label: 'Method: staff details partly from aggregated professional profiles — self-reported, not independently verified', },
    ],
  },

  outcomes: {
    headline:
      'The Class of 2026 — 47 graduates — was offered more than $7.9M in merit aid; the latest full outcome set, the Class of 2025’s, shows 258 acceptances and 100% enrolling at four-year institutions.',
    subhead:
      'The big list below covers six years of acceptances (2021–2026). It is not a list of where students enrolled. It names 278 colleges, each of which admitted at least one Davidson Day student across six graduating classes. It combines the school’s two most recent profile lists, 2021–2025 and 2022–2026.',
    stats: [
      { value: '100%', label: 'of the Class of 2025 enrolled at a four-year college' },
      { value: '258', label: 'acceptances for 53 graduates · 35 different colleges selected' },
      { value: '3 of 8', label: 'Ivy League on the 2021–26 list — absent Columbia, Harvard, Penn, Princeton, Yale' },
      { value: '$7.9M+', label: 'merit aid offered (not accepted) — Class of 2026' },
    ],
    buckets: [
      { tier: 'Ivy League', count: '3 / 8', note: '— Brown, Cornell, Dartmouth' },
      { tier: '“Ivy Plus”', count: '8 / 17', note: '— absent MIT, Stanford, Johns Hopkins, Caltech' },
      { tier: 'Top-75 National Universities', count: '53 / 75' },
      { tier: 'Top-75 Liberal Arts', count: '31 / 75', note: '— includes 2 service academies' },
      { tier: 'Power Four', count: '47 / 68' },
      { tier: 'HBCUs', count: '5 / 107', note: '— Historically Black Colleges & Universities' },
    ],
    collegesTitle: 'Every acceptance, 2021–2026',
    colleges,
    collegesTotal: '278 institutions across six graduating classes',
    scholarships: [
      '$7.9M+ merit offered · Class of 2026',
      '8 NCAA student-athletes · Class of 2026',
      '20 National Honor Society members · Class of 2026',
      'USAFA swimming signing (Matthew Doty)',
    ],
    scholarshipsNote:
      'The $7.9M uses the school’s own word, “offered”, not accepted. So it includes awards from colleges no student attended. The school does not publish how many students received merit awards, the median award, or the accepted total. Morehead-Cain, Robertson, QuestBridge and ROTC results are also unpublished.',
    flags: [
      {
        kind: 'gap',
        text: 'The school does not publish which colleges students actually enrolled at. It also gives no data on repeat enrollment at the same college, or on how many admitted students enrolled at each one. You cannot tell from this list whether students go to any one college year after year.',
      },
    ],
    sources: [
      { label: 'davidsonday.org — School Profile 2026–27 (2022–26 acceptance list, Class of 2026 highlights)', url: PROFILE },
      { label: 'School Profile 2025–26 (2021–25 acceptance list, archived)', url: PROFILE_2526 },
      { label: 'College Counseling — Class of 2025 outcomes', url: COUNSELING },
      { label: 'U.S. News — National Universities rankings (tier scoring)', url: 'https://www.usnews.com/best-colleges/rankings/national-universities' },
      { label: 'U.S. News — National Liberal Arts Colleges rankings', url: 'https://www.usnews.com/best-colleges/rankings/national-liberal-arts-colleges' },
    ],
  },

  edge: {
    headline:
      'For a 184-student Upper School, the spike-building machinery is disproportionate: real permitted archaeology abroad, and a Global Studies Diploma that sends a second transcript and profile to colleges.',
    subhead:
      'What the school cannot offer is a well-known name. So what it can control is the Profile itself, the number of college rep visits, and access to counselors.',
    levers: [
      {
        title: 'Lever 1 — Build the spike',
        glyph: '◆',
        items: [
          '**AFAR international field research** — real archaeology digs. The 2026–27 profile lists ongoing sites in Belize, Spain (2014), Greece (2017) and Portugal (2018). The school’s Global Studies page and its 2027 trip schedule name only Spain, Portugal and Belize. The profile dates the Belize dig to 2009; its research page dates AFAR itself to 2006. The Belize dig ran with the BVAR project at Cahal Pech through 2026, under a permit from the Belize Institute of Archaeology. It moves to Baking Pot in 2027. The program’s history appears in a peer-reviewed journal (Heritage, 2020). Students publish and present at conferences around the world.',
          '**Global Studies Diploma** — a core course in Honors Anthropology, four approved AP courses, a world language and a capstone paper. The profile asks for the same language in all four Upper School years and at least two weeks of international field research. The Global Studies page asks for Level IV or three levels of one language, and at least 100 practicum hours. Most important, it produces a separate transcript and profile sent to colleges. That is an extra document in the file, not a line on the transcript.',
          '**STEMM and Business & Civic Engagement Diplomas** — each requires at least 100 hours of approved internship or practicum (supervised field work). Each also requires Ethics Labs every quarter and an 11th-grade Research Methods Honors course. In 12th grade, students do a Capstone Research Honors mentorship. They then give a public talk at the Scholars Research Conference.',
          '**Recruiting and arts tracks** — a yearly Athletic Recruitment Workshop and National Signing Day events. One recent signing day saw seven NLI (National Letter of Intent) signings. For the arts, there is AP Studio Art (in the catalog; the 2026–27 profile does not list it), plus portfolio results at SCAD, Pratt, Manhattan School of Music, UNCSA and AMDA.',
        ],
        note:
          'The required internship or capstone applies only to students seeking a Diploma Distinction. There is no school-wide required internship or senior project. AFAR’s participation figure, more than 500 students program-wide (2026), covers the whole program across many schools. How many Davidson Day students have taken part is not published.',
      },
      {
        title: 'Lever 2 — What the school brings',
        glyph: '▲',
        items: [
          '**The School Profile as an instrument** — the strongest lever here, and well done. It is four pages, current and linked in public. It gives the full grading scale and weighting, what the GPA leaves out, and the Class of 2027 GPA range. It also has a course grid, with courses not offered marked. Then come graduation requirements, the Honor Code and the five-year acceptance list. A reader who has never been to Davidson, NC, can understand a student without relying on test scores or rank. That is exactly the job the Profile has to do.',
          '**Integrity signaling** — the Honor Code is published word for word. The school holds the usual memberships in groups that set ethics rules for college admissions: NACAC, SACAC and ACCIS. It also belongs to SACS, SAIS, NAIS, NCAIS, NCISAA, the Educational Records Bureau (ERB) and College Board.',
          '**Regional co-hosting** — each spring Davidson Day and Cannon School co-host the Lake Norman Area College Admissions Case Studies Program and College Fair. Families act as a mock admissions committee. They read real files with the details changed.',
          '**Proximity, not partnership** — Davidson College is one mile away and appears on the acceptance list. But the school publishes no deal for dual enrollment, course access or preferred admission. Being close is a fact, not a documented path from one to the other.',
        ],
        note:
          'The discipline-reporting half of integrity signaling is not disclosed. The school does not say whether suspensions or honor-code violations go on the secondary school report it sends colleges. Nor does it say how a student may explain an incident.',
      },
    ],
    flags: [
      {
        kind: 'verify',
        text: 'Two school sources disagree (plan consistency DD-5/DD-6, 2026-11-20). AFAR start: the 2026–27 Profile says "in Belize since 2009"; the archived International Research page says "Since inception in 2006" (Global Exposure uses 2006). Global Studies Diploma: the Profile says four years of one language and "a minimum of two weeks" of field research; the live Global Studies page says "Level IV or 3 levels" and "At least 100 hours", with no duration. Both attributed in the prose; Global Exposure carries the ask.',
      },
      {
        kind: 'verify',
        text: 'Plan consistency2 DD-R2 (B), 2026-11-20: the 2026–27 Profile calls Greece an ongoing AFAR site ("Greece since 2017"); the Global Studies page and the 2027 schedule list Spain, Portugal and Belize only. Both attributed here; Global Exposure keeps its 3 as the current schedule and carries the ask.',
      },
    ],
    sources: [
      { label: 'davidsonday.org — Global Studies Diploma', url: 'https://www.davidsonday.org/academics/diploma-distinctions/global-studies' },
      { label: 'School Profile 2026–27 (AFAR, GSD, Honor Code, memberships)', url: PROFILE },
      { label: 'Upper School Course Catalog 2026–27 (AP Studio Art)', url: CATALOG },
      { label: 'AFAR — program history', url: 'https://www.goafar.org/history' },
      { label: 'Heritage (2020) — peer-reviewed BVAR public-engagement history', url: 'https://www.mdpi.com/2571-9408/3/3/40' },
    ],
  },

  wholeClass: {
    headline:
      'Davidson Day has published no SAT or ACT scores since its 2020–21 profile — the current one says “due to the popularity of test-optional policies, we will not be providing the testing profiles for the Class of 2027”.',
    subhead:
      'What remains is a three-point GPA disclosure, a genuinely staffed Learning Enrichment Center, and an acceptance list broad enough to show the middle of the class is served.',
    // Last published scores: the 2020–21 profile. See source-material/
    // college-support/davidson-day/Davidson Day - College Support - School
    // Profile 2020-2021.md. Aggregator numbers stay excluded (user-submitted).
    scoreTables: [
      {
        title: 'SAT score percentiles',
        hint: '— Class of 2021 · 12 testers (of 53) · 2020–21 School Profile',
        rows: [
          { label: 'SAT total — Class of 2021', values: ['—', '1060', '—', '1230', '—', '1179'] },
          { label: 'SAT EBRW — Class of 2021', values: ['—', '510', '—', '600', '—', '590'] },
          { label: 'SAT Math — Class of 2021', values: ['—', '550', '—', '640', '—', '589'] },
          { label: 'SAT total — Class of 2020', values: ['—', '1090', '—', '1320', '—', '1198'] },
        ],
        note:
          'These are the last SAT scores the school has published, from its 2020–21 profile. The school says COVID-19 limited the Class of 2021’s testing: only 12 of its 53 seniors had taken the SAT, so it printed the Class of 2020 (43 testers) beside it. The middle-50% endpoints ARE the 25th and 75th percentiles; the 10th, 50th and 90th are shown as “—” because the school does not publish them.',
      },
      {
        title: 'ACT composite percentiles',
        hint: '— Class of 2021 · 43 testers (of 53) · 2020–21 School Profile',
        rows: [
          { label: 'ACT composite — Class of 2021', values: ['—', '18', '—', '26', '—', '23'] },
          { label: 'ACT composite — Class of 2020', values: ['—', '22', '—', '29', '—', '24'] },
        ],
        note:
          'From the same profile: 43 students in the Class of 2021 and 51 in the Class of 2020 took the ACT. Every profile since has withheld testing data.',
      },
    ],
    gpaTitle: 'GPA distribution',
    gpaHint: '— the no-rank mechanism · Class of 2027, transfers excluded',
    quintiles: [
      { label: 'Highest', gpa: '4.67', detail: 'on a scale where APs add a full point' },
      { label: 'Median', gpa: '3.93', detail: 'the midpoint — no mean is published' },
      { label: 'Lowest', gpa: '2.58', detail: 'the school discloses its floor' },
    ],
    gpaNote:
      'Three summary points are all the school shares. There is no table splitting the class into fifths or tenths. So an admissions reader learns the range and the midpoint, but nothing about the shape. The reader cannot see how tightly the class bunches, how many sit above 4.0, or where the 25th percentile falls. Still, publishing a 2.58 low beside a 4.67 high is a choice to be open that many peer schools avoid.',
    support: [
      {
        label: 'The Learning Enrichment Center',
        text: 'This is a genuinely staffed support team, not just an accommodations desk. It offers one-on-one tutoring during or outside the school day. It offers academic coaching and help with planning, organizing and focus skills. It also runs social-skills groups. And it offers speech-language therapy and occupational therapy.',
      },
      {
        label: 'Continuity',
        text: 'Support runs from age two through grade twelve, so it does not stop at the Upper School door. Tutors work with families and classroom teachers. One-on-one academic coaching builds planning, organizing and focus skills.',
      },
      {
        label: 'Where it stops',
        text: 'The school’s pages never say whether the LEC writes or manages accommodations. They also do not say how those would carry over to College Board / ACT testing or to college disability services. The services are well documented. Any hand-off into the application process is not.',
      },
    ],
    middle: [
      {
        label: 'The list is the evidence',
        text: 'The 2021–26 list runs from Brown, Dartmouth, Cornell and Chicago down to colleges that admit most applicants. These include Belmont Abbey, Brevard, Catawba, Mars Hill, Methodist, Wingate, Gardner-Webb, Lenoir-Rhyne, UNC Pembroke and Winston-Salem State. A school placing only its top quarter would not produce that range.',
      },
      {
        label: 'No rank, by design',
        text: 'In a 50-person class, a class rank hurts far more than it informs. The no-rank policy protects the middle of the class. The spring Case Studies Program also teaches families that admissions turns on what a college needs, not on ranking applicants.',
      },
      {
        label: 'Non-traditional destinations',
        text: 'Service academies: Air Force and West Point. Music and arts schools: Manhattan School of Music, UNCSA, Pratt, SCAD and AMDA. International universities: seven across four countries, the UK, Canada, Denmark and Italy (UCL, Edinburgh, Manchester, Toronto, Copenhagen, John Cabot, Richmond American London). Specialized technical schools: Embry-Riddle, Colorado School of Mines, RPI and RIT.',
      },
    ],
    flags: [
      {
        kind: 'gap',
        text: 'For every class after 2021, all SAT and ACT data is withheld — means, ranges, and even the number of testers. The count of testers is as revealing as the scores, since it shows whether a class is testing at all; neither is available. This is a disclosure decision tied to test-optional admissions, not a signal about how students score.',
      },
      {
        kind: 'gap',
        text: 'No gap-year policy or counseling is published, and no quintile table, decile table or mean GPA.',
      },
      {
        kind: 'verify',
        text: 'Latest-scores check, 2026-11-07: the 2022–23 through 2026–27 profiles all withhold testing. The 2021–22 edition (Issuu slug dds81-college_profile-2022-22_online) was overwritten in place and could not be read, so a Class of 2022 figure, if it was ever printed, is unseen. Record: School Profile 2020-2021.md.',
      },
    ],
    sources: [
      { label: 'davidsonday.org — School Profile 2026–27 (testing statement, GPA distribution)', url: PROFILE },
      { label: 'Issuu — College Profile 2020–21 (the last profile to print SAT and ACT scores)', url: PROFILE_2021 },
      { label: 'Learning Enrichment Center', url: 'https://www.davidsonday.org/academics/learning-enrichment-center' },
      { label: 'Aggregator score ranges consulted and deliberately NOT used — user-submitted, not school-reported', },
    ],
  },

  verdict: {
    headline:
      'A small, program-rich school whose strengths are process, access and spike-building — and whose weakness is disclosure.',
    subhead:
      'Every verdict point below is about what the school does. A family that evaluates schools on published outcome metrics will find less here than at most schools, which puts the burden of verification on the tour.',
    points: [
      {
        label: 'The spike machinery is real and credited',
        text: 'AFAR is not a service trip. Students dug under permit at Cahal Pech with the BVAR project. AFAR worked there for 20 seasons, through 2026. The Belize dig moves to Baking Pot in 2027. The 2026–27 profile lists four countries, each with a start year; the 2027 schedule names three. Students publish and present at conferences, and the program’s history appears in a peer-reviewed journal.',
      },
      {
        label: 'The Global Studies Diploma sends a second transcript',
        text: 'This is different in kind from an honors cord. The Profile states that an extra transcript and profile go to colleges. The diploma is backed by language study, international field research and a capstone paper.',
      },
      {
        label: 'The caseload is genuinely small, and starts in 9th grade',
        text: 'Two counselors for 184 Upper Schoolers (~92:1, ~25:1 at senior level) makes the “individualized” language credible rather than promotional.',
      },
      {
        label: 'The Profile does the work test scores would',
        text: 'Full grading scale, explicit weighting and exclusions, GPA range and median, a course grid, with courses not offered marked, and a five-year acceptance list — with a disclosed 2.58 GPA floor.',
      },
      {
        label: 'Rep-visit volume is high per student',
        text: '80+ reps a year at a 184-student Upper School, visits running all fall, plus a spring case-studies program and fair co-hosted with Cannon School that drew nearly 70 colleges.',
      },
    ],
    checklist: [
      'You don’t publish AP exam results. What share of AP exams scored 3 or higher last year, and what share were 4s and 5s? Are students in an AP course required to take the exam?',
      'The Profile says you won’t provide testing profiles. What were the actual middle-50% SAT and ACT ranges for the last class, and how many students tested?',
      'Has Davidson Day had any National Merit Semifinalists, Finalists or Commended Students in the last five years? (Be explicit you mean the NC school — the name collides with Davidson Academy in Nevada.)',
      'You publish a highest, median and lowest GPA but no quintiles. How many of the seniors are above a 4.0, and where does the 25th percentile fall?',
      'The school names the Class of 2025’s 35 colleges nowhere, and the Class of 2026’s outcome block is not yet on the counseling page. Where did each class actually enroll, and which colleges take a Davidson Day student most years?',
      'Does someone read every application before it’s submitted? What’s your stance on binding Early Decision, and how do you handle teacher recommendations?',
      'Davidson College is one mile away — is there any dual-enrollment, course-access or partnership arrangement with them, or with UNC Charlotte?',
      'Does the Learning Enrichment Center write or manage accommodations? If so, who gets them approved for College Board and ACT testing, and documented for college disability services?',
      'Your profile dates the Belize dig to 2009, and your research page dates AFAR to 2006. Which year was Davidson Day’s first season?',
    ],
    flags: [],
    sources: [
      { label: 'davidsonday.org — College Counseling', url: COUNSELING },
      { label: 'School Profile 2026–27', url: PROFILE },
      { label: 'Verdict synthesised by the researcher from the sources cited on the cards above', },
    ],
  },
}
