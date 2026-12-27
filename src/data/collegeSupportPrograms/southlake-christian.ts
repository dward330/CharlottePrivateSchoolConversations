// SouthLake Christian Academy — the College Support cards.
//
// Every figure is transcribed from the school's OWN published materials: its
// 2025-26 School Profile PDF, the College & Career Counseling page, the college
// list page, the Upper School page, the Senior Hub and the staff directory, all
// read on 2026-12-27. The hard data, source URLs and gap notes are in
// source-material/college-support/southlake-christian/.
//
// Four things worth knowing before editing:
//
//  1. The college list is UNDATED. The list page is titled "Student College
//     Admittance" and the counseling page says students "have matriculated to"
//     these colleges "over the last few years". Neither gives a year, a class or
//     a count, so the card never calls it one class's list and never says which
//     of the two readings is right.
//  2. The list is transcribed char-for-char: 300 entries, five institutions under
//     two names each (295 distinct). The school's own spellings stay
//     ("Emory-Riddle", "Hampton-Sydney", "Winston-Salem University", the missing
//     space in "&Tech"); they resolve to the institution meant in the rank, link
//     and membership masters.
//  3. The profile prints the SAT and ACT middle ranges and the GPA range from
//     high to low ("1210-1030"). The card writes each low to high, the form
//     check:scores requires. The figures themselves are unchanged.
//  4. The counselor caseload is COMPUTED, not published: 51 seniors over the two
//     college and career counselors the staff directory lists.

import type { CollegeSupportProgram } from '../collegeSupport.ts'

const SITE = 'https://www.southlakechristian.org'
const FILE = `${SITE}/fs/resource-manager/view`
const LIST = `${SITE}/academics/college-career-counseling/college-choices`
const COUNSELING = `${SITE}/academics/college-career-counseling`
const UPPER = `${SITE}/academics/upper-school`
const SENIOR_HUB = `${SITE}/academics/senior-hub`
const DIRECTORY = `${SITE}/about-us/faculty-staff`
const PROFILE = `${FILE}/f046bf53-8a66-4bdf-a129-8c262e00a877`
const COURSES = `${FILE}/9b9c134a-1e9c-434c-8424-a576dd2628e6`
const QUICK_FACTS = `${FILE}/8bf0f52a-c6b9-4a7d-854c-47503468bd19`
const HANDBOOK = `${FILE}/65868c0d-58cc-4c11-86c3-aa4a24da8950`

/* The school's undated college list, exactly as the page prints it: 300 entries
   in the page's own order. Buckets are scored against the 2027 U.S. News tables
   and the shared Power Four / HBCU rosters in
   source-material/college-support/_shared/. Rank labels are NOT stored here: they
   resolve from the master COLLEGE_RANKINGS table at render time. */
const colleges = [
  { name: 'University of Alabama', cats: ['p4'] },
  { name: 'Alderson-Broaddus College', cats: [] },
  { name: 'American University', cats: [] },
  { name: 'Anderson University', cats: [] },
  { name: 'Appalachian State University', cats: [] },
  { name: 'Aquinas College', cats: [] },
  { name: 'Armstrong State University', cats: [] },
  { name: 'Asbury University', cats: [] },
  { name: 'Auburn University', cats: ['p4'] },
  { name: 'Averett University', cats: [] },
  { name: 'Azusa Pacific University', cats: [] },
  { name: 'Barry University', cats: [] },
  { name: 'Barton College', cats: [] },
  { name: 'Baylor University', cats: ['p4'] },
  { name: 'Belmont Abbey College', cats: [] },
  { name: 'Belmont University', cats: [] },
  { name: 'Bemidji State University', cats: [] },
  { name: 'Berry College', cats: [] },
  { name: 'Bethune-Cookman University', cats: ['hbcu'] },
  { name: 'Biola University', cats: [] },
  { name: 'Birmingham-Southern College', cats: [] },
  { name: 'Bob Jones University', cats: [] },
  { name: 'Boston University', cats: ['nu75'] },
  { name: 'Brevard College', cats: [] },
  { name: 'Brewton-Parker College', cats: [] },
  { name: 'Bridgewater College', cats: [] },
  { name: 'Broward College', cats: [] },
  { name: 'Brunswick Community College', cats: [] },
  { name: 'Bucknell University', cats: ['lac75'] },
  { name: 'Cabarrus College of Health Sciences', cats: [] },
  { name: 'Caldwell Community College', cats: [] },
  { name: 'University of California – Santa Barbara', cats: ['nu75'] },
  { name: 'California State University at Los Angeles', cats: [] },
  { name: 'Calvin College', cats: [] },
  { name: 'Caldwell Community College &Tech Institute', cats: [] },
  { name: 'Campbell University', cats: [] },
  { name: 'Capernwray Bible College', cats: [] },
  { name: 'Carnegie Mellon University', cats: ['nu75'] },
  { name: 'Carson-Newman University', cats: [] },
  { name: 'Carthage College', cats: [] },
  { name: 'Case Western Reserve University', cats: ['nu75'] },
  { name: 'Catawba College', cats: [] },
  { name: 'Cedarville University', cats: [] },
  { name: 'Central College', cats: [] },
  { name: 'Central Piedmont Community College', cats: [] },
  { name: 'Charleston Southern University', cats: [] },
  { name: 'University of Charleston', cats: [] },
  { name: 'University of Chicago', cats: ['ivyplus', 'nu75'] },
  { name: 'Chowan University', cats: [] },
  { name: 'Christ for the Nations Institute', cats: [] },
  { name: 'Christopher Newport University', cats: [] },
  { name: 'The Citadel', cats: [] },
  { name: 'Claflin University', cats: ['hbcu'] },
  { name: 'Clark Atlanta University', cats: ['hbcu'] },
  { name: 'Clemson University', cats: ['p4'] },
  { name: 'Coastal Carolina University', cats: [] },
  { name: 'Coker College', cats: [] },
  { name: 'College of Charleston', cats: [] },
  { name: 'College of William & Mary', cats: ['nu75'] },
  { name: 'University of Colorado', cats: ['p4'] },
  { name: 'Columbia College', cats: [] },
  { name: 'Columbia College Hollywood', cats: [] },
  { name: 'Columbia International University', cats: [] },
  { name: 'Connecticut School of Broadcasting', cats: [] },
  { name: 'Converse College', cats: [] },
  { name: 'Covenant College', cats: [] },
  { name: 'Davidson College', cats: ['lac75'] },
  { name: 'Davis & Elkins College', cats: [] },
  { name: 'University of Delaware', cats: [] },
  { name: 'Denison University', cats: ['lac75'] },
  { name: 'University of Denver', cats: [] },
  { name: 'DePaul University', cats: [] },
  { name: 'Dickinson College', cats: ['lac75'] },
  { name: 'Dordt College', cats: [] },
  { name: 'Drexel University', cats: [] },
  { name: 'Duke University', cats: ['ivyplus', 'nu75', 'p4'] },
  { name: 'East Carolina University', cats: [] },
  { name: 'East Tennessee State University', cats: [] },
  { name: 'Ellsworth Community College', cats: [] },
  { name: 'Elon University', cats: [] },
  { name: 'Emory-Riddle Aeronautical University', cats: [] },
  { name: 'Emerson College', cats: [] },
  { name: 'Emory University', cats: ['nu75'] },
  { name: 'Emory & Henry College', cats: [] },
  { name: 'Erskine College', cats: [] },
  { name: 'Fairfield University', cats: [] },
  { name: 'Ferrum College', cats: [] },
  { name: 'Flagler College', cats: [] },
  { name: 'University of Florida', cats: ['nu75', 'p4'] },
  { name: 'Florida Atlantic University', cats: [] },
  { name: 'Florida Gulf Coast University', cats: [] },
  { name: 'Florida Institute of Technology', cats: [] },
  { name: 'Florida International University', cats: [] },
  { name: 'University of North Florida', cats: [] },
  { name: 'University of South Florida, Tampa', cats: [] },
  { name: 'Florida Southern College', cats: [] },
  { name: 'Florida State University', cats: ['nu75', 'p4'] },
  { name: 'University of West Florida', cats: [] },
  { name: 'Fordham University', cats: [] },
  { name: 'Franklin & Marshall College', cats: ['lac75'] },
  { name: 'Full Sail University', cats: [] },
  { name: 'Furman University', cats: ['lac75'] },
  { name: 'Gardner-Webb University', cats: [] },
  { name: 'George Mason University', cats: [] },
  { name: 'Georgetown University', cats: ['ivyplus', 'nu75'] },
  { name: 'George Washington University', cats: ['nu75'] },
  { name: 'University of Georgia', cats: ['nu75', 'p4'] },
  { name: 'Georgia Institute of Technology', cats: ['nu75', 'p4'] },
  { name: 'Georgia Southern University', cats: [] },
  { name: 'Gordon College', cats: [] },
  { name: 'Gettysburg College', cats: ['lac75'] },
  { name: 'Grand Canyon University', cats: [] },
  { name: 'Greensboro College', cats: [] },
  { name: 'Greenville College', cats: [] },
  { name: 'Grove City College', cats: [] },
  { name: 'Guilford College', cats: [] },
  { name: 'Hampton University', cats: ['hbcu'] },
  { name: 'Hampton-Sydney College', cats: [] },
  { name: 'University of Hawaii at Manoa', cats: [] },
  { name: 'High Point University', cats: [] },
  { name: 'Hillsdale College', cats: ['lac75'] },
  { name: 'Hope College', cats: [] },
  { name: 'Husson University', cats: [] },
  { name: 'University of Illinois', cats: ['nu75', 'p4'] },
  { name: 'Indiana University', cats: ['nu75', 'p4'] },
  { name: 'Iowa State University', cats: ['p4'] },
  { name: 'Jacksonville University', cats: [] },
  { name: 'James Madison University', cats: [] },
  { name: 'John Brown University', cats: [] },
  { name: 'Johns Hopkins University', cats: ['ivyplus', 'nu75'] },
  { name: 'Johnson C. Smith University', cats: ['hbcu'] },
  { name: 'Johnson & Wales University', cats: [] },
  { name: 'University of Kentucky', cats: ['p4'] },
  { name: 'Kenyon College', cats: ['lac75'] },
  { name: 'King College', cats: [] },
  { name: 'Lander University', cats: [] },
  { name: 'Lee University', cats: [] },
  { name: 'Lees-McRae College', cats: [] },
  { name: 'Lenoir Community College', cats: [] },
  { name: 'Lenoir-Rhyne University', cats: [] },
  { name: 'LeTourneau University', cats: [] },
  { name: 'Liberty University', cats: [] },
  { name: 'Life University', cats: [] },
  { name: 'Limestone College', cats: [] },
  { name: 'Livingstone College', cats: ['hbcu'] },
  { name: 'Louisburg College', cats: [] },
  { name: 'Louisiana State University', cats: ['p4'] },
  { name: 'Loyola University Chicago', cats: [] },
  { name: 'University of Lynchburg', cats: [] },
  { name: 'Lynchburg College', cats: [] },
  { name: 'Lynn University', cats: [] },
  { name: 'University of Maine', cats: [] },
  { name: 'Manchester University', cats: [] },
  { name: 'Manhattan College', cats: [] },
  { name: 'Marietta College', cats: [] },
  { name: 'Marion Military Institute', cats: [] },
  { name: 'Mars Hill College', cats: [] },
  { name: 'Marshall University', cats: [] },
  { name: 'Marymount University', cats: [] },
  { name: 'University of Mary Washington', cats: [] },
  { name: 'Massachusetts Maritime Academy', cats: [] },
  { name: 'Mercer University', cats: [] },
  { name: 'Meredith College', cats: [] },
  { name: 'Methodist College', cats: [] },
  { name: 'Methodist University', cats: [] },
  { name: 'University of Miami', cats: ['nu75', 'p4'] },
  { name: 'University of Michigan', cats: ['nu75', 'p4'] },
  { name: 'University of Missouri', cats: ['p4'] },
  { name: 'Michigan State University', cats: ['nu75', 'p4'] },
  { name: 'Milligan College', cats: [] },
  { name: 'Mississippi State University', cats: ['p4'] },
  { name: 'University of Mississippi', cats: ['p4'] },
  { name: 'University of Mobile', cats: [] },
  { name: 'Molloy College', cats: [] },
  { name: 'Montreat College', cats: [] },
  { name: 'Moravian College', cats: [] },
  { name: 'Morehouse College', cats: ['hbcu'] },
  { name: 'Mount Mercy College', cats: [] },
  { name: 'University of Mount Union', cats: [] },
  { name: 'Naval Academy Preparatory School (NAPS)', cats: [] },
  { name: 'University of Nebraska', cats: ['p4'] },
  { name: 'University of New England', cats: [] },
  { name: 'University of New Hampshire at Durham', cats: [] },
  { name: 'University of New Haven', cats: [] },
  { name: 'University of New Mexico', cats: [] },
  { name: 'University of North Carolina Asheville', cats: [] },
  { name: 'University of North Carolina Chapel Hill', cats: ['nu75', 'p4'] },
  { name: 'University of North Carolina Charlotte', cats: [] },
  { name: 'University of North Carolina Greensboro', cats: [] },
  { name: 'University of North Carolina Pembroke', cats: [] },
  { name: 'University of North Carolina Wilmington', cats: [] },
  { name: 'New York University', cats: ['nu75'] },
  { name: 'Newberry College', cats: [] },
  { name: 'NC Agriculture & Technical State University', cats: ['hbcu'] },
  { name: 'North Carolina Central University', cats: ['hbcu'] },
  { name: 'NC State University', cats: ['nu75', 'p4'] },
  { name: 'NC Wesleyan College', cats: [] },
  { name: 'North Greenville University', cats: [] },
  { name: 'Northeastern University', cats: ['nu75'] },
  { name: 'Northwood University', cats: [] },
  { name: 'Ohio University', cats: [] },
  { name: 'Ohio Northern University', cats: [] },
  { name: 'The Ohio State University', cats: ['nu75', 'p4'] },
  { name: 'Ohio Wesleyan University', cats: [] },
  { name: 'Old Dominion University', cats: [] },
  { name: 'Oral Roberts University', cats: [] },
  { name: 'Otterbein University', cats: [] },
  { name: 'Oxford College at Emory University', cats: [] },
  { name: 'University of Pittsburgh', cats: ['nu75', 'p4'] },
  { name: 'Pace University', cats: [] },
  { name: 'Palm Beach Atlantic University', cats: [] },
  { name: 'Pennsylvania State University', cats: ['nu75', 'p4'] },
  { name: 'Pepperdine University', cats: [] },
  { name: 'Pfeiffer University', cats: [] },
  { name: 'Pratt Institute', cats: [] },
  { name: 'Presbyterian College', cats: [] },
  { name: 'Purdue University', cats: ['nu75', 'p4'] },
  { name: 'Queens University of Charlotte', cats: [] },
  { name: 'Quinnipiac University', cats: [] },
  { name: 'University of Rhode Island', cats: [] },
  { name: 'University of Richmond', cats: ['lac75'] },
  { name: 'University of Rochester', cats: ['nu75'] },
  { name: 'Radford University', cats: [] },
  { name: 'Randolph-Macon College', cats: [] },
  { name: 'Regent University', cats: [] },
  { name: 'Rensselaer Polytechnic Institute', cats: ['nu75'] },
  { name: 'Rhodes College', cats: ['lac75'] },
  { name: 'Rice University', cats: ['nu75'] },
  { name: 'Rider University', cats: [] },
  { name: 'Rivendell Sanctuary', cats: [] },
  { name: 'Roanoke College', cats: [] },
  { name: 'Rose-Hulman Institute of Technology', cats: [] },
  { name: 'Rowan-Cabarrus Community College', cats: [] },
  { name: 'Rutgers University', cats: ['nu75', 'p4'] },
  { name: 'Saint Anselm College', cats: ['lac75'] },
  { name: 'Saint Bonaventure University', cats: [] },
  { name: 'Saint Joseph University', cats: [] },
  { name: 'Saint Katherine College', cats: [] },
  { name: 'Salem College', cats: [] },
  { name: 'Samford University', cats: [] },
  { name: 'Savannah College of Art & Design', cats: [] },
  { name: 'Seton Hall University', cats: [] },
  { name: 'Sewanee-The University of the South', cats: ['lac75'] },
  { name: 'Shaw University', cats: ['hbcu'] },
  { name: 'Shorter University', cats: [] },
  { name: 'University of South Carolina', cats: ['p4'] },
  { name: 'Southeastern University', cats: [] },
  { name: 'Southeastern Louisiana University', cats: [] },
  { name: 'Southern Methodist University', cats: ['p4'] },
  { name: 'Spelman College', cats: ['lac75', 'hbcu'] },
  { name: 'St. Andrews Presbyterian College', cats: [] },
  { name: 'St. Andrews University', cats: [] },
  { name: 'State University of New York (SUNY) at Buffalo', cats: [] },
  { name: 'Stetson University', cats: [] },
  { name: 'Stevens Institute of Technology', cats: ['nu75'] },
  { name: 'Stevenson University', cats: [] },
  { name: 'University of Tampa', cats: [] },
  { name: 'Tennessee State University', cats: ['hbcu'] },
  { name: 'University of Tennessee', cats: ['p4'] },
  { name: 'Texas A&M University', cats: ['nu75', 'p4'] },
  { name: 'Texas Christian University', cats: ['p4'] },
  { name: 'The University of Texas, Austin', cats: ['nu75', 'p4'] },
  { name: 'Toccoa Falls College', cats: [] },
  { name: 'University of Toledo', cats: [] },
  { name: 'Torchbearers International', cats: [] },
  { name: 'Trident Technical College', cats: [] },
  { name: 'Trinity University', cats: ['lac75'] },
  { name: 'Truman State University', cats: [] },
  { name: 'Tulane University', cats: ['nu75'] },
  { name: 'Tusculum College', cats: [] },
  { name: 'United States Air Force Academy', cats: ['lac75'] },
  { name: 'United States Merchant Marine Academy', cats: [] },
  { name: 'United States Military Academy at West Point', cats: ['lac75'] },
  { name: 'United States Naval Academy', cats: ['lac75'] },
  { name: 'Valparaiso University', cats: [] },
  { name: 'Vanderbilt University', cats: ['nu75', 'p4'] },
  { name: 'Villanova University', cats: ['nu75'] },
  { name: 'University of Virginia', cats: ['nu75', 'p4'] },
  { name: 'Virginia Commonwealth University', cats: [] },
  { name: 'Virginia Military Institute', cats: ['lac75'] },
  { name: 'Virginia Polytechnic Institute and State University', cats: ['nu75', 'p4'] },
  { name: 'Wake Forest University', cats: ['nu75', 'p4'] },
  { name: 'Warren Wilson College', cats: [] },
  { name: 'Washington University in Saint Louis', cats: ['ivyplus', 'nu75'] },
  { name: 'Washington & Lee University', cats: ['lac75'] },
  { name: 'Webber International College', cats: [] },
  { name: 'West Virginia University', cats: ['p4'] },
  { name: 'West Virginia Wesleyan College', cats: [] },
  { name: 'Western Carolina University', cats: [] },
  { name: 'Western Illinois University', cats: [] },
  { name: 'Western Michigan University', cats: [] },
  { name: 'Wheaton College', cats: [] },
  { name: 'College of William and Mary', cats: ['nu75'] },
  { name: 'Wingate University', cats: [] },
  { name: 'Winston-Salem University', cats: ['hbcu'] },
  { name: 'Winthrop University', cats: [] },
  { name: 'Wofford College', cats: ['lac75'] },
  { name: 'University of Wyoming', cats: [] },
  { name: 'Xavier University', cats: [] },
  { name: 'Yale University', cats: ['ivy', 'ivyplus', 'nu75'] },
]

export const southlakeChristian: CollegeSupportProgram = {
  /* The area's SECOND card, after Where Graduates Go. Unlike every other card
     here, these figures are GOVERNMENT-published — the UNC System's Insight
     dashboard, pulled via the nc-admissions-data skill — not the school's own.
     The dashboard files the school as "South Lake Christian Academy" (two words);
     that spelling stays in the research record. Full per-term counts are in
     source-material/college-support/southlake-christian/
     SouthLake Christian Academy - College Support - UNC System Admissions.md.

     Every rate ships with its denominator. The five-year figure is POOLED —
     sum(admitted)/sum(applied) over Fall T−4 … Fall T — never the mean of five
     annual rates. Written by `npm run nc:write`; never typed. */
  ncAdmissions: {
    headline:
      'Across the six top-ranked NC public universities, SouthLake Christian Academy’s applicants were admitted at a pooled 58.6% over the last five entering classes — 221 acceptances from 377 applications.',
    subhead:
      'UNC-Chapel Hill is the hard one: 27.8% in Fall 2026 — 5 of 18 — against far higher rates at the less-selective universities. These are UNC-system figures published by the state, not the school’s own.',
    stats: [
      { value: '377', label: 'applications to the six universities, Fall 2022–2026' },
      { value: '58.6%', label: 'pooled admit rate — 221 of 377 across those five classes' },
      { value: '27.8%', label: 'at UNC-Chapel Hill — 5 of 18 in Fall 2026, the lowest of the six that year' },
      { value: 'UNC-Chapel Hill', label: 'drew the most applications in Fall 2026 (18)' },
    ],
    latestTerm: '2026',
    universities: [
      {
        key: 'unc-chapel-hill',
        name: 'UNC-Chapel Hill',
        rank: 1,
        note: 'Flagship · Chapel Hill · the lowest of the six in Fall 2026',
        applied: '18',
        accepted: '5',
        rate: '27.8%',
        ratePct: 0.278,
        enrolled: '2',
        fiveYearRate: '19.0%',
        fiveYearApplied: '63',
        fiveYearAccepted: '12',
        fiveYearEnrolled: '7',
      },
      {
        key: 'nc-state-university',
        name: 'NC State University',
        rank: 2,
        note: 'Flagship STEM · Raleigh',
        applied: '14',
        accepted: '6',
        rate: '42.9%',
        ratePct: 0.429,
        enrolled: '3',
        fiveYearRate: '40.0%',
        fiveYearApplied: '95',
        fiveYearAccepted: '38',
        fiveYearEnrolled: '17',
      },
      {
        key: 'unc-charlotte',
        name: 'UNC Charlotte',
        rank: 3,
        note: 'Hometown campus',
        applied: '16',
        accepted: '13',
        rate: '81.3%',
        ratePct: 0.813,
        enrolled: '5',
        fiveYearRate: '79.3%',
        fiveYearApplied: '82',
        fiveYearAccepted: '65',
        fiveYearEnrolled: '14',
      },
      {
        key: 'east-carolina-university',
        name: 'East Carolina University',
        rank: 4,
        note: 'Greenville · eastern NC · the highest of the six in Fall 2026, tied with UNC Greensboro',
        applied: '7',
        accepted: '7',
        rate: '100.0%',
        ratePct: 1,
        enrolled: '2',
        fiveYearRate: '95.7%',
        fiveYearApplied: '47',
        fiveYearAccepted: '45',
        fiveYearEnrolled: '5',
      },
      {
        key: 'unc-wilmington',
        name: 'UNC Wilmington',
        rank: 5,
        note: 'Coastal · mid-selectivity',
        applied: '16',
        accepted: '11',
        rate: '68.8%',
        ratePct: 0.688,
        enrolled: '2',
        fiveYearRate: '63.6%',
        fiveYearApplied: '77',
        fiveYearAccepted: '49',
        fiveYearEnrolled: '19',
      },
      {
        key: 'unc-greensboro',
        name: 'UNC Greensboro',
        rank: 6,
        note: 'Piedmont Triad',
        applied: '1',
        accepted: '1',
        rate: '100.0%',
        ratePct: 1,
        enrolled: '—',
        fiveYearRate: '92.3%',
        fiveYearApplied: '13',
        fiveYearAccepted: '12',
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
      'In May 2025, 76 students took 188 AP exams in 14 subjects, and 88% of the exams scored 3 or higher.',
    subhead:
      'The school offers three course levels and three diplomas, and it does not report class rank. Every AP student is expected to take the national exam.',
    stats: [
      { value: '88%', label: 'of 188 AP exams scored 3 or higher, May 2025 (76 students)' },
      { value: '14', label: 'AP courses listed in the 2025-26 profile and on the Upper School page' },
      { value: '37', label: 'students earned an AP Scholar designation, May 2025' },
      { value: 'No rank', label: 'the school does not report class rank' },
    ],
    meritTitle: 'AP results in the 2025-26 profile',
    // The rows are AP results, not National Merit honors.
    meritApResults: true,
    merit: [
      { year: 'May 2025', detail: '**76** students · **188** AP exams · **14** subjects · **88%** scored 3 or higher' },
      { year: 'May 2025', detail: '**37** students earned one of the AP Scholar designations' },
      { year: 'May 2025', detail: 'Every exam scored 3 or higher in **seven** subjects' },
    ],
    meritNote:
      'The profile gives one year of AP results. It does not name the seven subjects or give results by subject.',
    depthTitle: 'Where the curriculum goes deepest',
    depth: [
      {
        label: 'Mathematics',
        text: 'The 2026-27 course list runs from Algebra I to **AP Precalculus, AP Statistics and AP Calculus BC**, with Honors Calculus beside them. The 2025-26 profile also lists AP Calculus AB.',
      },
      {
        label: 'Science',
        text: '**AP Biology, AP Chemistry and AP Physics**, with Honors Anatomy and Physiology and Honors Microbiology as other upper-level choices.',
      },
      {
        label: 'English and writing',
        text: '**AP Language and Composition** in grade 11 and **AP Literature and Composition** in grade 12. A separate half-credit writing or data course is required every year, ending with Advanced Composition and Public Speaking.',
      },
      {
        label: 'History and social science',
        text: '**AP US History, AP US Government and Politics, AP Microeconomics, AP Human Geography and AP Psychology.**',
      },
      {
        label: 'Beyond the classroom',
        text: 'A **Student Internship Program** gives 0.5 elective credit for 60 hours of work. The school lists 11 placement areas, from sports medicine to a student-run coffee business called SouthLake Sips.',
      },
    ],
    trust: [
      {
        label: 'Weighted, on a stated scale',
        text: 'Grades are on a 4.0 scale. **Honors adds 0.5 and AP adds 1.0**, so an A is 4.0 in College Prep, 4.5 in Honors and 5.0 in AP. Only courses taken at SouthLake in grades 9–12 count in the GPA.',
      },
      {
        label: 'No class rank',
        text: 'The school does not report class rank to colleges. It does name a valedictorian and a salutatorian at graduation.',
      },
      {
        label: 'Three diplomas',
        text: 'Students graduate with an **Honors, Academic or General** diploma. The Honors diploma asks for four credits each of science and history and three years of one world language. Honors graduates can also earn Distinction (a 3.60 GPA or higher), High Distinction (4.00) or Highest Distinction (4.40).',
      },
      {
        label: 'The AP exam is part of the course',
        text: 'Students in an AP course take the national exam in May. The handbook says a student who does not take it has the course recorded as Honors instead.',
      },
      {
        label: 'How many APs',
        text: 'The profile says many students are advised to take no more than three AP courses a year, though there is no set limit.',
      },
    ],
    flags: [
      {
        kind: 'discrepancy',
        text: 'The Upper School page says the school offers 15 AP courses, and the list beneath that sentence names 14. The 2025-26 profile also lists 14. The 2026-27 course list shows 13, without AP Calculus AB.',
      },
      {
        kind: 'discrepancy',
        text: 'The 2025-26 profile says AP courses are open only to grades 11 and 12. The Upper School page says they are open to students in grades 9–12 who meet set benchmarks.',
      },
      {
        kind: 'gap',
        text: 'The school does not publish the share of AP exams scoring 4 or 5, results by subject or any National Merit record.',
      },
      {
        kind: 'verify',
        text: 'AP figures read from the 2025-26 profile PDF on 2026-12-27. The live profile link still serves the 2025-26 edition; re-read when the 2026-27 edition is posted.',
      },
    ],
    sources: [
      { label: 'southlakechristian.org — 2025-26 School Profile (AP results, grading scale, diplomas, class rank, course lists)', url: PROFILE },
      { label: 'southlakechristian.org — Upper School (course levels, AP list, graduation requirements, distinctions, internship program)', url: UPPER },
      { label: 'southlakechristian.org — 2026-27 Courses Offered', url: COURSES },
      { label: 'southlakechristian.org — Parent-Student Handbook 2026-2027 (AP exam rule, valedictorian and salutatorian)', url: HANDBOOK },
    ],
  },

  counseling: {
    headline:
      'The staff directory lists two college and career counselors for an Upper School whose Class of 2026 had 51 seniors.',
    subhead:
      'Counseling runs through class lessons, small groups and one-to-one meetings. The school says college and career readiness starts in Middle School.',
    stats: [
      { value: '~26:1', label: 'seniors per counselor — computed from 51 seniors and two counselors, not published' },
      { value: '2', label: 'college and career counselors in the staff directory' },
      { value: '51', label: 'seniors in the Class of 2026' },
      { value: 'Naviance', label: 'the planning tool students and visiting colleges use' },
    ],
    roster: [
      {
        role: 'Director',
        name: 'Karen Woodruff',
        detail: 'Director of College and Career Counseling · 704.949.2314',
        email: 'kwoodruff@southlakechristian.org',
      },
      {
        role: 'Counselor',
        name: 'Katherine Hiteshue',
        detail: 'College and Career Counselor · also a contact for the Student Internship Program',
        email: 'khiteshue@southlakechristian.org',
      },
    ],
    timeline: [
      {
        grade: '9',
        intensity: 'Planning starts',
        items: ['**Academic planning** begins, to make sure graduation requirements are met', '**PSAT 8/9** in the fall', '**PreACT 8/9** in the spring'],
        note: 'Course levels are set subject by subject',
      },
      {
        grade: '10',
        intensity: 'Practice tests',
        items: ['**PSAT/NMSQT** in the fall', '**PreACT** in the spring'],
      },
      {
        grade: '11',
        intensity: 'Tests that count',
        items: ['**PSAT/NMSQT** in the fall', 'Optional **SAT or ACT School Day** in the spring'],
        note: 'The 2025-26 profile opens AP courses in this year',
      },
      {
        grade: '12',
        intensity: 'Applications',
        items: ['Optional **SAT or ACT School Day** in the fall', 'Common App, recommendation letter requests and transcript requests', 'Scholarship search and the NC residency form'],
        note: 'A Senior Hub page gathers the year’s forms and dates',
      },
    ],
    mechanics: [
      'Self-assessments',
      'College search',
      'Applications',
      'Essays & resumes',
      'Recommendation letters',
      'Financial aid & scholarships',
      'Final decisions',
    ],
    mechanicsNote:
      'The office also runs workshops for students and families at each grade level. Topics include time management, deadlines, resumes, essays, financial aid and scholarships. It supports plans for a four-year or two-year college, the military, a trade or work.',
    reach: [
      '**Naviance** — students use it for planning, and college representatives use it to book a visit to campus',
      'A published **School Profile** that explains the grading scale, the three diplomas and the course levels',
      'A **Senior Hub** page with counselor appointment scheduling, recommendation letter requests and transcript questions',
      'A scholarships page that points seniors to state and national search tools',
      'Membership of **NACAC** and **SACAC**, the national and Southern college-counseling groups',
    ],
    flags: [
      {
        kind: 'verify',
        text: 'The ~26:1 figure is computed: 51 seniors (2025-26 profile) over the two College and Career Counselors in the directory. The Upper School Quick Facts sheet counts “1 college & career counselor” (51:1). The Senior Hub names “Mrs. Woodruff or Mrs. Reynolds” in the office; no Reynolds is in the directory under that title.',
      },
      {
        kind: 'verify',
        text: 'The counseling page’s Helpful Links name Naviance, but one link there opens a Scoir sign-in page. Naviance is used on the card because the page text and the Senior Hub both name it.',
      },
      {
        kind: 'gap',
        text: 'The school does not publish how many college representatives visit each year, or its counselors’ backgrounds.',
      },
    ],
    sources: [
      { label: 'southlakechristian.org — College & Career Counseling (program, workshops, Naviance, college representatives)', url: COUNSELING },
      { label: 'southlakechristian.org — Faculty & Staff directory (both counselors)', url: DIRECTORY },
      { label: 'southlakechristian.org — Upper School (testing by grade, internship contacts)', url: UPPER },
      { label: 'southlakechristian.org — Senior Hub, Class of 2027', url: SENIOR_HUB },
      { label: 'southlakechristian.org — 2025-26 School Profile (senior count, counseling contact, memberships)', url: PROFILE },
      { label: 'southlakechristian.org — Upper School Quick Facts (counselor count)', url: QUICK_FACTS },
    ],
  },

  outcomes: {
    headline:
      'The school’s college list names 295 colleges and other programs. It runs from Yale, Duke and Johns Hopkins to four U.S. service academies and all six of the top NC public universities.',
    subhead:
      'The list has no years and no counts. The school’s counseling page says its students have enrolled at these colleges over the last few years, and the list page itself is titled Student College Admittance. So read it as a list built up over time, not one class’s results.',
    stats: [
      { value: '295', label: 'colleges and other programs on the school’s list (300 entries; five colleges appear under two names)' },
      { value: '93%', label: 'of the Class of 2026 applying to four-year colleges' },
      { value: '43', label: 'Top-75 National Universities on the list' },
      { value: '$3+ million', label: 'in scholarships awarded to one graduating class, the school says' },
    ],
    buckets: [
      { tier: 'Ivy League', count: '1 / 8', note: '— Yale' },
      { tier: '“Ivy Plus”', count: '6 / 17', note: '— adds Chicago, Duke, Georgetown, Johns Hopkins and Washington University in St. Louis' },
      { tier: 'Top-75 National Universities', count: '43 / 75' },
      { tier: 'Top-75 Liberal Arts', count: '21 / 75', note: '— incl. the Naval Academy, West Point, the Air Force Academy, Washington & Lee and Davidson' },
      { tier: 'Power Four', count: '40 / 68' },
      { tier: 'HBCUs', count: '13 / 107', note: '— incl. Spelman, Morehouse, Hampton, NC A&T and NC Central' },
    ],
    collegesTitle: 'Every college on the school’s list',
    colleges,
    collegesTotal: '295 colleges and other programs (300 entries; five colleges appear under two names) · no years, counts or enrollment markings published',
    scholarships: ['$3+ million in scholarships awarded to one graduating class'],
    scholarshipsNote:
      'The school says the total went to that year’s graduates, and it does not name the class. It does not publish how many students won awards or which awards they were.',
    caveat:
      'This is not a list of where one class enrolled. The school publishes no count for any college and no year for any entry, so a name here may reflect a single student.',
    flags: [
      {
        kind: 'gap',
        text: 'The school does not publish a college list for any single class, or how many students enrolled at each college.',
      },
      {
        kind: 'verify',
        text: 'Two school pages describe the list differently (list page: “Student College Admittance”; counseling page: students “have matriculated to these colleges” over “the last few years”). Neither reading is chosen; the card title and buckets say only “on the list”.',
      },
      {
        kind: 'verify',
        text: 'Names are kept as printed, including Emory-Riddle, Hampton-Sydney, Winston-Salem University and “&Tech”. Bare names resolve by the masters’ standing rules: Wheaton College (Liberal #81, the Massachusetts row; Illinois is #57), Trinity University (Texas), Xavier University (Ohio, so not an HBCU), Indiana, Illinois, Colorado and Rutgers (flagships). Columbia College, Aquinas College and Saint Joseph University are left untagged and unlinked as ambiguous.',
      },
      {
        kind: 'verify',
        text: 'Five institutions appear twice: Caldwell Community College, William & Mary, Lynchburg, Methodist and St. Andrews. A few entries are not degree-granting colleges (a service-academy prep school, a gap-year program, a trade school and two Bible-school programs), so the total says “colleges and other programs”. Counts are of institutions (295), and each bucket counts an institution once.',
      },
    ],
    sources: [
      { label: 'southlakechristian.org — Student College Admittance (the full list; no years, counts or markings)', url: LIST },
      { label: 'southlakechristian.org — College & Career Counseling (how the school describes the list)', url: COUNSELING },
      { label: 'southlakechristian.org — 2025-26 School Profile (Class of 2026 plans)', url: PROFILE },
      { label: 'southlakechristian.org — Upper School (graduation rate, scholarship total)', url: UPPER },
      { label: 'U.S. News 2027 rankings (tier scoring)', url: 'https://www.usnews.com/best-colleges/rankings/national-universities' },
    ],
  },

  edge: {
    headline:
      'A student here can point to real work: a for-credit internship, a selective leadership role, or a debate team that aims for state and national events.',
    subhead:
      'SouthLake Christian is a JK–12 school, and its Class of 2026 had 51 seniors. Its students stand out through what they do on campus and in the community.',
    levers: [
      {
        title: 'Lever 1 — Build the record',
        hint: 'what a student can point to',
        glyph: '◆',
        items: [
          '**Student Internship Program** — 60 hours of supervised work earn 0.5 elective credit. A student applies, interviews and keeps a 2.5 GPA. Jobs include marketing, sports medicine, computer work and a student-run coffee business.',
          '**Selective leadership roles** — the Windy Gap Leadership Committee and Student Life ask for an application with essays and an interview.',
          '**Speech & Debate** — the club teaches formal debate, with the goal of competing at state and national level.',
          '**Service with hours behind it** — National Honor Society members give six service hours a semester, and Beta Club members give 25 a year. Student Mission Fellowship members volunteer five hours a semester.',
          '**AP Scholar awards** — 37 students earned one in May 2025.',
        ],
      },
      {
        title: 'Lever 2 — What the school brings',
        hint: 'what stands behind the transcript',
        glyph: '▲',
        items: [
          '**Accreditation a reader knows** — accredited by Cognia and by the Association of Christian Schools International.',
          '**A profile that explains the grades** — the grading scale, the weighting, the three diplomas and the no-rank policy are all set out for admissions readers.',
          '**Small classes** — the Upper School page caps a class section at 18 students, and the admissions FAQ says 24. Both say most classes are smaller.',
          '**A college office in the national groups** — NACAC and SACAC membership, and a booking system for visiting college representatives.',
        ],
        note:
          'The school does not publish National Merit results, competition results or the number of colleges that visit each year.',
      },
    ],
    flags: [],
    sources: [
      { label: 'southlakechristian.org — Upper School (internship program, leadership roles, clubs, class size)', url: UPPER },
      { label: 'southlakechristian.org — 2026–27 New Family Guide (accreditation)', url: `${SITE}/admissions/new-family-guide` },
      { label: 'southlakechristian.org — Admissions FAQ (Upper School class size)', url: `${SITE}/admissions/frequently-asked-questions` },
      { label: 'southlakechristian.org — Upper School Co-curriculars (Speech & Debate)', url: `${SITE}/campus-life/upper-school-co-curriculars` },
      { label: 'southlakechristian.org — 2025-26 School Profile (AP Scholars, accreditation and memberships)', url: PROFILE },
    ],
  },

  wholeClass: {
    headline:
      'The Class of 2026 had 51 seniors, and the school publishes middle SAT and ACT ranges and a full GPA range for it.',
    subhead:
      'The profile gives ranges, not a table of fifths. The GPA range runs from the lowest to the highest student in the class.',
    scoreTables: [
      {
        title: 'SAT & ACT middle-50% ranges',
        hint: '— Class of 2026',
        noPercentiles: true,
        rows: [
          { label: 'SAT total (middle 50%)', values: ['1030–1210'] },
          { label: 'ACT composite (middle 50%)', values: ['19–28'] },
        ],
        note: 'The middle 50% is the range that half the class scored within. The school does not say how many seniors took each test. Grade 11 and 12 students can take the SAT or ACT on a school day, and both are optional.',
      },
      {
        title: 'GPA range',
        hint: '— Class of 2026, grades earned through May 2025',
        noPercentiles: true,
        rows: [
          { label: 'Weighted GPA (lowest to highest)', values: ['2.46–4.50'] },
          { label: 'Unweighted GPA (lowest to highest)', values: ['2.39–4.00'] },
        ],
        note: 'These are the two ends of the class, not a middle range. Honors adds 0.5 and AP adds 1.0 to a weighted grade.',
      },
    ],
    quintiles: [],
    support: [
      { label: 'Academic Development Center', text: 'Learning specialists work with students through the school’s Academic Development Center. The school says this support costs extra.' },
      { label: 'School counselor', text: 'The Upper School has one licensed school counselor, apart from the college and career office.' },
      { label: 'Levels set by subject', text: 'A student is placed in College Prep, Honors or AP **one subject at a time**, based on test results and earlier grades. So a student can take Honors in one subject and College Prep in another.' },
      { label: 'Advisory groups', text: 'Small groups from each grade meet regularly with a faculty advisor.' },
    ],
    middle: [
      { label: 'Three ways to graduate', text: 'The **Academic** and **General** diplomas ask for fewer science and history credits than the Honors diploma. The General diploma asks for no world language and one less math credit.' },
      { label: 'A College Prep level in every core subject', text: 'English, history, math, science and Spanish are each taught at College Prep and Honors levels. A student can move up a level by meeting the grade set for it.' },
      { label: 'Plans beyond a four-year college', text: 'The office says it supports plans for a two-year college, the military, a trade or work. 7% of the Class of 2026 was headed that way.' },
      { label: 'Small sections', text: 'The Upper School page says no class section has more than 18 students. The school’s admissions FAQ says 24. Both say most classes are smaller.' },
      { label: 'A clear floor', text: 'A student needs a GPA of at least 2.0 to graduate. The school reports a 100% graduation rate.' },
    ],
    flags: [
      {
        kind: 'gap',
        text: 'The school does not publish score percentiles, the number of students tested or a breakdown of GPAs by fifths of the class.',
      },
      {
        kind: 'verify',
        text: 'The profile prints each range high to low (SAT 1210-1030, ACT 28-19, weighted 4.50-2.46, unweighted 4.00-2.39). The card writes them low to high.',
      },
      {
        kind: 'verify',
        text: 'Upper School enrollment reads 235 in the 2025-26 profile and 245 on the Quick Facts sheet; neither is used on this card.',
      },
    ],
    sources: [
      { label: 'southlakechristian.org — 2025-26 School Profile (Class of 2026 size, test ranges, GPA range, diplomas)', url: PROFILE },
      { label: 'southlakechristian.org — Upper School (testing, course placement, class size, graduation floor)', url: UPPER },
      { label: 'southlakechristian.org — Admissions FAQ (Upper School class size)', url: `${SITE}/admissions/frequently-asked-questions` },
      { label: 'southlakechristian.org — Upper School Quick Facts (counselors, advisory, learning specialists)', url: QUICK_FACTS },
      { label: 'southlakechristian.org — College & Career Counseling (plans beyond college)', url: COUNSELING },
    ],
  },

  verdict: {
    headline:
      'A small Christian school with a clear transcript, solid AP results and a long college list that needs a few questions asked.',
    subhead:
      'The school publishes its grading rules and one year of AP and test figures. It does not date its college list or break results down by class.',
    points: [
      { label: 'AP results are published', text: '**88% of 188 AP exams** scored 3 or higher in May 2025, and 37 students earned an AP Scholar award.' },
      { label: 'The transcript is easy to read', text: 'A stated grading scale, set weights for Honors and AP, three named diplomas and no class rank.' },
      { label: 'Counseling starts early', text: 'Academic planning begins in grade 9, and the school says readiness work starts in Middle School. Testing is built into each year from grade 9.' },
      { label: 'State figures back the list', text: 'The state’s own data show how SouthLake applicants did at the six top NC public universities. That card sits beside this one.' },
      { label: 'There is more than one path', text: 'Three diplomas, three course levels and an internship program give students with different goals a route to graduation.' },
    ],
    checklist: [
      'Which years does the college list cover? Does it show where students were admitted or where they enrolled?',
      'Where did last year’s graduates enroll, and how many went to each college?',
      'The site says 15 AP courses and names 14, and the 2026-27 course list shows 13. Is AP Calculus AB offered this year?',
      'Can a strong 9th or 10th grader take an AP course? The profile says grades 11 and 12, and the Upper School page says 9–12.',
      'Who will be my child’s college counselor, and how many seniors does each counselor work with?',
      'Which class earned the $3+ million in scholarships, and how many students shared it?',
      'What share of AP exams scored 4 or 5, and which seven subjects had every exam at 3 or higher?',
      'How many seniors took the SAT and how many took the ACT?',
      'What does Academic Development Center support cost in the Upper School, and how are testing accommodations arranged?',
      'Is the largest Upper School class section 18 students or 24? The Upper School page and the admissions FAQ give different numbers.',
    ],
    flags: [],
    sources: [
      { label: 'Verdict synthesized by the researcher from the sources cited on the cards above' },
    ],
  },
}
