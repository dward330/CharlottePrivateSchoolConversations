# Cannon School — Admissions — Compare Row Research

**Provenance.** Researched 2026-12-08 by Claude Code for the draft Admissions Compare rows
(the 2027–28 entry cycle). Evidence is the school's own live pages only, read in a real
browser (Claude in Chrome) because cannonschool.org answers scripted fetches with HTTP 403.
No third-party page is used as evidence.

| Row key | Cell | Source URL | Supporting quote |
|---|---|---|---|
| adm-deadline-k | Jan 15 (first-round; same date all grades) | https://www.cannonschool.org/admission/application-procedures | "Enrollment applications received by January 15 will be part of first round decisions" |
| adm-deadline-9 | Jan 15 (first-round; rolling after) | https://www.cannonschool.org/admission/application-procedures | "Applications received after January 15 will be processed on a rolling basis beginning on March 16." |
| adm-decision-9 | March 1 (first-round decisions) | https://www.cannonschool.org/timeline | "March 1 1st round of Admission Decision Letters mailed" |
| adm-app-fee | $95 (nonrefundable) | https://www.cannonschool.org/admission/application-procedures | "along with the $95 nonrefundable application fee" |
| adm-testing-fee | Not stated | https://www.cannonschool.org/admission/application-procedures | No testing fee appears on the procedures, timeline, FAQ or tuition pages |
| adm-deposit | $2,000 ($650 if applying for aid), non-refundable | https://www.cannonschool.org/admission/tuition-and-fees | "A non-refundable tuition deposit of $2,000 is required upon acceptance" |
| adm-test-k | Readiness evaluation (test not named) | https://www.cannonschool.org/admission/application-procedures | Checklist "may include: … Entrance Evaluation Readiness Evaluation …" |
| adm-test-9 | School's entrance evaluation (test not named) | https://www.cannonschool.org/admission/application-procedures | "entrance testing results, writing samples, and a student interview form the basis of this assessment" |
| adm-visit-9 | Visit Day may be on checklist (not stated if required) | https://www.cannonschool.org/admission/application-procedures | "Your application checklist may include: … Visit Day Dean Meeting Writing Sample" |
| adm-interview-9 | Student interview (plus a Dean Meeting) | https://www.cannonschool.org/admission/application-procedures | "Academic records, teacher recommendations, entrance testing results, writing samples, and a student interview" |
| adm-recs-9 | Teacher recommendations (number not stated) | https://www.cannonschool.org/admission/application-procedures | Checklist "may include: … School Records Teacher Recommendations" |
| adm-priority | Not stated | https://www.cannonschool.org/admission/admission-faqs | No sibling, legacy or current-family priority on any admissions page; FAQ: multiple-child discounts "No." |


### Grade-split rows (added 2026-12-08)

Cannon calls its year-before-kindergarten grade **Junior Kindergarten (JrK)**. The
application procedures and timeline pages give one calendar for every grade, with no
grade-specific dates.

| Row key | Cell | Source URL | Supporting quote |
|---|---|---|---|
| adm-deadline-tk | Jan 15 (Junior Kindergarten; first-round) | https://www.cannonschool.org/admission/application-procedures | "Enrollment applications received by January 15 will be part of first round decisions" |
| adm-decision-tk | March 1 (first-round decisions) | https://www.cannonschool.org/timeline | "March 1 1st round of Admission Decision Letters mailed" |
| adm-deadline-k | Jan 15 (first-round; same date all grades) | https://www.cannonschool.org/admission/application-procedures | "Enrollment applications received by January 15 will be part of first round decisions" |
| adm-decision-k | March 1 (first-round decisions) | https://www.cannonschool.org/timeline | "March 1 1st round of Admission Decision Letters mailed" |
| adm-deadline-6 | Jan 15 (first-round; rolling after) | https://www.cannonschool.org/admission/application-procedures | "Applications received after January 15 will be processed on a rolling basis beginning on March 16." |
| adm-decision-6 | March 1 (first-round decisions) | https://www.cannonschool.org/timeline | "March 1 1st round of Admission Decision Letters mailed" |
| adm-test-tk | Readiness evaluation (test not named); age 4 | https://www.cannonschool.org/admission/admission-faqs | "In addition to the standard readiness and entrance evaluations … Junior Kindergarten students need to be 4 years old by the first day of school." |
| adm-test-6 | School's entrance evaluation (test not named) | https://www.cannonschool.org/admission/application-procedures | Checklist "may include: … Entrance Evaluation Readiness Evaluation …" |

Notes on the cells:

- The pages print **no year** on the January 15 / March 1 / March 15 dates. They read as a
  standing annual calendar, so they are given here as the current cycle's dates without a
  year. The tuition page is headed "Tuition and Expenses: 2026-2027", so the deposit figures
  are the 2026–27 figures.
- The timeline page adds: "(Supplemental enrollment application materials due February 15)"
  and "March 15 New Student Enrollment Contracts due (submitted online)". Rolling admission
  begins March 16, "space permitting".
- The checklist is per-applicant ("Your application checklist may include"), so no grade's
  exact components are published; the K and 9th-grade cells reflect that.

## Source URLs

- https://www.cannonschool.org/academics/lower-school/early-childhood-jrkk/jr-kindergarten (Junior Kindergarten; checked 2026-12-08, no admissions text)
- https://www.cannonschool.org/admission/application-procedures (Apply to Cannon)
- https://www.cannonschool.org/timeline (reached from the "admission Timeline" link, https://www.cannonschool.org/fs/pages/1414; page title "Admission Timeline Duplicate")
- https://www.cannonschool.org/admission/tuition-and-fees (Tuition & Affordability)
- https://www.cannonschool.org/admission/admission-faqs (Admission FAQs)

## Method

- WebFetch of https://www.cannonschool.org/admission and
  https://www.cannonschool.org/admission/application-procedures both returned HTTP 403
  (scripted-fetch block). All four pages above were then read in Claude in Chrome by
  extracting the page content's text.
- A site-restricted web search for ISEE, SSAT, "entrance evaluation", "visit day" and
  "sibling" returned only the application-procedures page from cannonschool.org. No
  Cannon page names a standardized entrance test or a priority group.
- The FAQ answers are collapsed accordions; their text was read from the DOM. The FAQ's
  age-cutoff answer was not needed for these rows.
- Not opened: the Application Portal (requires an account), the Financial Aid page and the
  Non-Tuition Fees and Expenses document.
- 2026-12-08 (follow-up for grade-split rows): re-read the FAQ age answer in Chrome and
  opened the Junior Kindergarten page, which has no admissions, assessment or deadline
  text. No grade-specific deadline, decision date or test name for JrK, K or 6th grade
  appears on any Cannon page read. The single calendar is applied to every grade.

### Re-verification 2026-12-19 (/admissions-refresh)

- Build mode. Every cell above was re-read in Claude in Chrome against today's pages and is
  unchanged. The Request Information page's Admission Calendar now prints the year: "Jan 15
  2027 … Enrollment applications due for first round decisions", which fixes the cycle as
  2027–28.
- This record is superseded by `source-material/admissions/cannon/Cannon - Admissions -
  Grade-by-Grade Application Plans.md` once Cannon's guide ships (plan `cannonadmissions`).
  From then on `check:admrows` reads the guide, not this record. This record is kept.
