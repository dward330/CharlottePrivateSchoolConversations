# Charlotte Catholic High School — Admissions (Compare Row Research)

**Provenance**

- **Researched:** 2026-12-08, by Claude Code, for the draft Admissions Compare rows.
- **Cycle:** 2027–28 entry cycle (fall 2027 entry).
- **School:** Charlotte Catholic High School, Charlotte, NC, grades 9–12. Admissions are handled
  by Mecklenburg Area Catholic Schools (MACS), the Diocese of Charlotte's school system; the
  school's own admissions page sends families to the MACS pages, so MACS counts as the
  school's own official source.
- **Method:** The school's and MACS's own live pages, read in Chrome (Claude in Chrome
  extension) because both sites answer scripted fetches with HTTP 403. No third-party page
  is used as evidence. Figures copied char-for-char.

## Cells

| Row key | Cell | Source | Supporting quote |
| --- | --- | --- | --- |
| adm-deadline-k | Starts at grade 9 | S1 | School serves grades 9–12 |
| adm-deadline-9 | Last day in Feb. 2027 (priority round); rolling after | S2 | "1st-12th Applicants - last day in February 2027 - Notifications via email: March 15th" |
| adm-decision-9 | March 15 by email (priority round) | S2 | "1st – 12th Applicants – Priority Admissions Round Notifications via email on March 15th" |
| adm-app-fee | $120 per student | S3 | "Application Fee* Covers expenses related to new application review, including ABC testing, if applicable. $120 per student" |
| adm-testing-fee | Not stated | S2, S3 | ABC testing (covered by the application fee) is listed "for all PK4-8th" only; no 9th-grade test or test fee is listed |
| adm-deposit | $150 enrollment fee per new student (non-refundable) | S2, S3 | "A non-refundable enrollment deposit must be submitted." / "Continuous Enrollment Fee* … Required to reserve your student's seat each year. $150 per new student" |
| adm-test-k | Starts at grade 9 | S1 | School serves grades 9–12 |
| adm-test-9 | No entrance test listed; send recent test scores | S2, S4 | Required items include "Current and prior year standardized testing"; "ABC Testing for all PK4-8th". The school uses High School Placement test results for 9th-grade course placement, not admission. |
| adm-visit-9 | Not stated (family tour recommended) | S1 | "We recommend scheduling a tour to visit Charlotte Catholic with your family." No shadow day on either site. |
| adm-interview-9 | Not stated | S1, S2 | No interview listed among the application steps or required items |
| adm-recs-9 | Principal and teacher recommendations required | S2 | "Principal and Teacher Recommendations for all 6th - 12th" |
| adm-priority | Siblings, staff children, then participating Catholics | S2 | "Siblings of current MACS students / Student of current faculty/staff of a MACS school / Participating Catholics of parish associated with the school …" (then other participating Catholics, then "Non-participating Catholic and Community Members") |

Notes:

- The deadline is the MACS deadline for all 1st–12th applicants; there is no separate
  9th-grade date. Applications must be COMPLETE (checklist included) by the deadline to be
  in the Priority Admissions Round; after it, admissions are rolling.
- The deposit amount is not named on the Apply Now page. The $150 figure is the Continuous
  Enrollment Fee ("formerly known as the registration fee") on the tuition page, which is
  the fee "Required to reserve your student's seat". The fee table is the 2026–2027 schedule;
  2027–28 fees were not yet published on 2026-12-08.
- Priority requires the pastor-signed Parish Participation Voucher uploaded by the deadline.
- International applicants: Charlotte Catholic accepts international students for 9th and
  10th grade only.

## Source URLs

| Ref | URL | Status (2026-12-08) |
| --- | --- | --- |
| S1 | https://www.charlottecatholic.org/about-us/admissions | Read in Chrome |
| S2 | https://www.discovermacs.org/admissions/apply-now | Read in Chrome ("Priority Admissions Round Deadlines for the 2027-2028 School Year") |
| S3 | https://www.discovermacs.org/admissions/tuitionandaffordability | Read in Chrome (2026-2027 fee table) |
| S4 | https://www.charlottecatholic.org/departments/counseling/curriculum-course-selection | Seen in the school's site search (placement-test use for 9th-grade courses) |

## Method

- WebFetch and curl got HTTP 403 on discovermacs.org/admissions,
  charlottecatholic.org/admissions and the MACS tuition page (Cloudflare-style challenge);
  every page was then read in Chrome through the Claude in Chrome extension.
- https://www.charlottecatholic.org/admissions returns the site's 404 page; the live
  admissions page is /about-us/admissions.
- Searched the school's own site search for "placement test" and "shadow". "Placement
  test" hits only course-placement pages. "Shadow" hits only art and career-shadowing pages.
  No shadow day, interview or HSPT admission test was found on either site.
- A web search found no official Charlotte Catholic page with HSPT dates. Third-party
  profiles were not used.
- 2026-12-08: the draft table added TK, kindergarten and 6th-grade date and test rows. They do not apply here because Charlotte Catholic serves grades 9–12, so every one of those cells is "Starts at grade 9". No new research was needed.
- 2026-12-08 (plan `admissionscompare`, implement review): the decision date is printed as "March 15th" with no year, inside the round whose deadline is the "last day in February 2027". The Compare cell keeps the date as printed (`Mar 15`), and its sub-line names the 2027 priority round, so a reader is not left to assume the date recurs every year.

### Re-verification 2026-12-19 (/admissions-refresh)

- Superseded by `source-material/admissions/charlotte-catholic/Charlotte Catholic - Admissions - Grade-by-Grade Application Plans.md` once the guide ships (plan `cchsadmissions`). This record is kept as history, as Carmel Christian's, Cannon's and Gaston Day's are.
- All four URLs above were re-read in Claude in Chrome on 2026-12-19 and are live. Every cell's supporting quote still reads the same: the 2027-2028 priority round ("last day in February 2027", "March 15th"), $120 per student, $150 per new student, "Principal and Teacher Recommendations for all 6th - 12th", "ABC Testing for all PK4-8th", the priority classes, and the family-tour sentence. No cell moves.
- New since 2026-12-08: the school calendar lists an "HS Placement Test" on February 20, 2027, which the curriculum page ties to 9th-grade course placement, not admission. `adm-test-9` stays "None".
