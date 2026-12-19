# Cannon School — Admissions
> Distilled from 1 source document(s) in `source-material/admissions/cannon/`. Auto-extracted full text, lightly cleaned. Rebuilt 2026-12-19.
**Documents:** Grade-by-Grade Application Plans


---

## Grade-by-Grade Application Plans

*Source file: `Cannon - Admissions - Grade-by-Grade Application Plans.md`*

# Cannon School — Admissions — Grade-by-Grade Application Plans

## Provenance

- **Compiled:** 2026-12-19 by Claude Code, running `/admissions-refresh cannon` in build mode.
 Cannon had no Admissions guide. It held the 19 Compare cells only, from
 `source-material/admissions/_compare/Cannon - Admissions - Compare Row Research.md`
 (2026-12-08), whose URLs were used as leads.
- **How read:** every page below was read in Claude in Chrome on 2026-12-19, either rendered
 in the tab or fetched from inside the tab on cannonschool.org and parsed there.
 cannonschool.org answers scripted fetches from outside a browser with HTTP 403.
- **Sourcing constraint:** cannonschool.org pages only. The Clarity Tuition and fsenrollment
 portal pages are linked by the school but are not used as evidence of any fact.
- **School:** Cannon School, 5801 Poplar Tent Road, Concord, NC 28027 (site footer). Grades
 JrK–12 ("an accredited, coeducational, independent JrK-12 college preparatory school").
 Repo slug `cannon`.

## Cycle — 2027–2028 entry

The Admission Calendar widget on the Request Information page prints years:

> Jan 9 2027 — Open House — 10:00 AM - 12:00 PM
> Jan 15 2027 — Enrollment applications due for first round decisions — all day
> Jan 15 2027 — Financial Aid Applications Due — all day

The Financial Aid page says: "Financial Aid Applications due January 15, 2027." Deadlines
in January 2027 are entry in fall 2027, so this is the **2027–28 entry cycle**. That matches
`ADMISSIONS_COMPARE_CYCLE` (`2027–28`). No cycle question arises.

The Timeline and Application Procedures pages print **no year** on Feb 15, March 1, March 15
or March 16. They sit on the same pages as the January 15 deadline that the calendar dates
2027, so the year is inferred as **2027**. Per the skill's rule, that inferred year goes in
the guide's header comment and this record only, never on the card.

## Structure — two bands (user call 2026-12-19)

Cannon publishes **one calendar and one per-applicant checklist for every grade**. No page
gives a grade-specific deadline, decision date, test or form. The only grade-specific
requirement is the age cutoff for JrK and K.

| Band | What sets it apart |
|---|---|
| JrK / Kindergarten | age cutoffs: JrK 4 and K 5 "by the first day of school"; children "must be able to use the bathroom independently before enrolling" |
| Grades 1–12 | the same calendar and checklist, without the age rule |

Options put to the user: one band (JrK–12), two bands (JrK/K · 1–12), three bands
(JrK/K · 1–8 · 9–12). **User chose two bands, JrK/K · 1–12.** Both bands carry the same
dates. The bands are not `TK/K · 1–5 · 6–12`, so the card title needs a `TITLE_OVERRIDES`
entry. Cannon calls the grade before kindergarten **Junior Kindergarten (JrK)**.

**Which grades sit the "Readiness Evaluation" and which the "Entrance Evaluation" is NOT
published.** The checklist lists both, as items it "may include". Never assign the readiness
evaluation to JrK/K on the card. Say the checklist may include a readiness or entrance
evaluation, and that the school does not name the test.

## Application Procedures page — VERBATIM

Source: https://www.cannonschool.org/admission/application-procedures (title "Apply to
Cannon - Cannon School")

> Enrollment applications received by January 15 will be part of first round decisions which
> will be announced on March 1. Applications received after January 15 will be processed on a
> rolling basis beginning on March 16. (Please contact the Admission Office to confirm space
> availability before submitting an application after March 16.)
>
> Complete and submit the online application, along with the $95 nonrefundable application
> fee. Once your initial application is received and processed by Cannon School's Admission
> Office, a custom applicant checklist will be available to you in the Application Portal
>
> Your application checklist may include: Student Questionnaire / Entrance Evaluation /
> Readiness Evaluation / School Records / Teacher Recommendations / Visit Day / Dean Meeting /
> Writing Sample
>
> Please contact admission@cannonschool.org with any questions.

> Criteria for Enrollment — Enrollment decisions at Cannon School are based on an assessment
> of an applicant's ability to succeed in a challenging, yet supportive college preparatory
> environment. Academic records, teacher recommendations, entrance testing results, writing
> samples, and a student interview form the basis of this assessment. An applicant's file is
> presented to the Admission Committee only when the entire application process is complete.

Unchanged from the 2026-12-08 `_compare/` record.

## Admission Timeline page — VERBATIM

Source: https://www.cannonschool.org/timeline (page title "Admission Timeline Duplicate -
Cannon School"; reached from the "admission Timeline" link, https://www.cannonschool.org/fs/pages/1414)

> January 15 — Completed Enrollment Applications received by January 15 will be part of first
> round decisions which will be announced on March 1. Applications received after January 15
> will be processed on a rolling basis. (Supplemental enrollment application materials due
> February 15)
>
> Financial Aid Applications due: Visit our Financial Aid webpage for information on Financial
> Aid Application Procedures (in order to be considered in the 1st round financial aid
> offerings made in March)
>
> February 1 — Returning student Re-enrollment Contracts published online
> February 15 — Returning student Re-enrollment Contracts due
> March 1 — 1st round of Admission Decision Letters mailed
> March 15 — New Student Enrollment Contracts due (submitted online)
> Beginning March 16 — Rolling Admissions Period (space permitting)

February 1 and February 15 (re-enrollment) are for current families, not applicants. They are
recorded here and stay off the guide.

## Deadline tiles drafted (both bands, same four)

| Tile | Value | Label (draft) | Source |
|---|---|---|---|
| 1 | Jan 15, 2027 | application deadline for first-round decisions | Request Information calendar; Procedures; Timeline |
| 2 | Feb 15 | supplemental application materials due | Timeline |
| 3 | Mar 1 | first-round decision letters mailed | Procedures ("announced on March 1"); Timeline ("mailed") |
| 4 | Mar 15 | new-student enrollment contract due, online | Timeline |

Tiles 2–4 print no year on the card. The house shape (Providence Day, Covenant Day, Country
Day) is the same four tiles: application due, materials due, decisions, contract due.

## Steps drafted (both bands)

1. **Visit** — a campus tour, booked through the Request Information / Schedule a Tour page,
 or the **Open House on Saturday, January 9, 2027, 10:00 AM – 12:00 PM** (calendar; the
 Open House page: "Saturday January 9th Our open house begins at 10 a.m."). The Open House
 page: "our Open House program runs a full two hours and can understandably be difficult
 for small children to remain engaged. Children who are applicants at Cannon School will be
 invited to campus for their own, developmentally appropriate introduction to our school."
 The Visit page says the school holds "biannual open houses". Only the January date is
 published.
2. **Apply online and pay the $95 non-refundable fee** — by January 15 for first-round
 decisions.
3. **Your custom checklist** — appears in the Application Portal once the application is
 processed. It "may include" the items listed on the Procedures page.
4. **Readiness or entrance evaluation** — the school does not name the test, and does not say
 which grades take which.
5. **School records and teacher recommendations** — the number of recommendations is not
 published.
6. **Visit Day, Dean Meeting and writing sample** — as the checklist lists them; the student
 interview is part of the assessment.
7. **Supplemental materials by February 15.** The file goes to the Admission Committee only
 when it is complete.
8. **Decision letters, March 1** — first round.
9. **Enrollment contract online by March 15, with the deposit** — $2,000, or $650 for a family
 applying for aid (2026–27 figures).

Rolling admission (draft watch-out or rule): applications after January 15 are processed "on
a rolling basis beginning on March 16", "space permitting"; the school asks families to
"contact the Admission Office to confirm space availability before submitting an application
after March 16."

JrK/K band only: the age cutoffs and the bathroom-independence requirement, from the Admission
FAQ and the Early Childhood page (below).

## Fees

Source: https://www.cannonschool.org/admission/tuition-and-fees ("Tuition and Expenses:
2026-2027") and the Procedures page.

| Fee | Value | Quote |
|---|---|---|
| Application | $95, non-refundable | "along with the $95 nonrefundable application fee" |
| Testing | **Not stated** | no testing fee on any admissions page |
| Deposit | $2,000 | "A non-refundable tuition deposit of $2,000 is required upon acceptance to reserve a place in the grade and is applied toward the total tuition." |
| Deposit, aid applicants | $650 | "For families applying for financial aid, a non-refundable tuition deposit of $650 is required and applied toward the total tuition." |
| Aid platform fee | **Not stated on Cannon's pages** | the Financial Aid card's $65 Clarity figure comes from Clarity's help documentation, not a Cannon page |

The deposit figures are under the 2026–27 heading; Cannon has not posted 2027–28 tuition.

## Financial aid

Source: https://www.cannonschool.org/admission/financial-aid

> APPLY FOR FINANCIAL AID — Financial Aid Applications due January 15, 2027.

- "Cannon partners with the Clarity Tuition platform to process all financial aid
 applications."
- "Does applying for financial aid affect admission decisions? No. Admission decisions are
 made completely separate from financial aid applications."
- "Financial aid grants are determined annually. Families must reapply each year through
 Clarity Tuition".
- The Timeline: applying on time puts a family in "the 1st round financial aid offerings made
 in March".
- The FAQ: "Cannon School does not offer merit scholarships"; multiple-child discounts: "No."

**Dependent to update (user call 2026-12-19: fix in the same plan).** The Financial Aid card,
`src/data/financialAidReports.ts` (Cannon block, `fa-engine` timeline, first row), shows
`when: '15 Feb 2026'`, "Single deadline for the 2026–27 year". The live page now publishes
**January 15, 2027** for the 2027–28 year.

## Admission office contacts

Roles from the Admission hub's "Meet the Admission Team"; email and phone from each profile
dialog on the Request Information page. Name, role, email and phone only.

| Name | Role | Email | Phone |
|---|---|---|---|
| Bill Diskin | Director of Enrollment Management | wdiskin@cannonschool.org | 704-721-7164 |
| Molly Garvey | Associate Director of Admission | mgarvey@cannonschool.org | not published |
| Amanda Connell | Associate Director of Admission | not published | not published |
| Shelly Edwards | Admission Assistant | sedwards@cannonschool.org | 704-721-7199 |

Office email: admission@cannonschool.org.

**Office phone — two values (DISAGREEING; recorded, not reconciled):**

- **704-721-7199**: the Admission FAQ ("please contact the Admission Office at 704-721-7199"),
 twice, and Shelly Edwards's profile. https://www.cannonschool.org/admission/admission-faqs
- **704-786-8171**: the Visit page's "Call Admission Office" button (`tel:7047868171`).
 The site footer gives the same number as the school's main line ("P: 704-786-8171").
 https://www.cannonschool.org/admission/visit-cannon

User call 2026-12-19: **the contacts card prints 704-721-7199.** The other number goes in a
dev note in the guide's header comment.

## Age requirements (JrK / K band)

Source: https://www.cannonschool.org/admission/admission-faqs and
https://www.cannonschool.org/academics/lower-school/early-childhood-jrkk ("Requirements for
Admission")

> In addition to the standard readiness and entrance evaluations, the following criteria must
> be met: Junior Kindergarten students need to be 4 years old by the first day of school.
> Kindergarten students need to be 5 years old by the first day of school. Also: Children
> must be able to use the bathroom independently before enrolling in Cannon School.

## Compare cells — re-verified 2026-12-19

All 19 cells from the `_compare/` record were re-read against today's pages. The **facts are
unchanged**: Jan 15 / Mar 1 for every grade, $95, testing fee Not stated, $2,000 ($650 for
aid applicants, 2026–27), tests not named, Visit Day on the checklist, student interview plus
Dean Meeting, teacher recommendations (number not stated), priority Not stated. Once the guide
ships, `check:admrows` reads the guide, so every date and fee in these cells must restate it.

Two things in the shipped cells' wording no longer hold (found while planning, 2026-12-19):

- **The year is now published.** The four deadline cells (`adm-deadline-tk`, `-k`, `-6`,
 `-9`) say Cannon prints January 15 "with no year attached" or "the same every year". The
 Admission Calendar now prints "Jan 15 2027". The house form for a dated deadline is
 `Jan 2, 2027`, so these values become `Jan 15, 2027` and their quals drop the no-year claim.
 The decision cells stay `Mar 1`: no year is printed for March 1.
- **The test cells map evaluations to grades the pages do not map.** `adm-test-tk` and
 `adm-test-k` say "Readiness evaluation", and the JrK qual says "Cannon gives its own
 readiness evaluation". `adm-test-6` / `-9` say "School’s own evaluation". The Procedures
 page lists both a Readiness Evaluation and an Entrance Evaluation as items the checklist
 "may include", and never says which grades take which, or that the test is the school's
 own. Default in plan `cannonadmissions`: all four cells state that the test is not named and
 that the checklist may include a readiness or entrance evaluation.

## New material with no field (recorded, no action)

- The Financial Aid page's grant ranges by grade (JrK–4 $1,000–$8,000; 5–8 $1,000–$11,000;
 9–12 $1,000–$26,000) and its technology-grant policies. These are Financial Aid facts, not
 Admissions guide fields.
- The FAQ's statement that Cannon ended its NC Opportunity Scholarship participation after
 2025–26. Also a Financial Aid fact; the guide's rules stay on this school only.

## NOT PUBLISHED

- The name of the entrance or readiness test, and which grades take which.
- A testing fee.
- How many teacher recommendations are required.
- Whether the Visit Day is required, and for which grades.
- Any grade-specific deadline, decision date or checklist.
- Sibling, legacy or current-family priority.
- A fall open-house date (the Visit page says "biannual open houses"; only January 9, 2027 is
 posted).
- 2027–28 tuition and deposit figures.
- A phone number or email for Amanda Connell; a phone for Molly Garvey.

## Source URLs

| URL | Class | Read | What it supports |
|---|---|---|---|
| https://www.cannonschool.org/admission | live | 2026-12-19 | Admission hub; team names and roles |
| https://www.cannonschool.org/admission/application-procedures | live | 2026-12-19 | deadline, rolling, fee, checklist, criteria |
| https://www.cannonschool.org/timeline | live | 2026-12-19 | Feb 15, Mar 1, Mar 15, Mar 16 |
| https://www.cannonschool.org/admission/request-information | live | 2026-12-19 | Admission Calendar with 2027 years; profile emails and phones |
| https://www.cannonschool.org/open-house | live | 2026-12-19 | Open House Saturday, January 9, 10 a.m. (https://www.cannonschool.org/admission/attend-an-open-house redirects here) |
| https://www.cannonschool.org/admission/visit-cannon | live | 2026-12-19 | tours; biannual open houses; call button 704-786-8171 |
| https://www.cannonschool.org/admission/admission-faqs | live | 2026-12-19 | age requirements; office phone 704-721-7199; no merit scholarships; no sibling discount |
| https://www.cannonschool.org/admission/tuition-and-fees | live | 2026-12-19 | deposits (2026–27) |
| https://www.cannonschool.org/admission/financial-aid | live | 2026-12-19 | aid due January 15, 2027; Clarity; aid separate from admission |
| https://www.cannonschool.org/admission/financial-aid/clarity-faqs | live | 2026-12-19 | no deadline or fee stated |
| https://www.cannonschool.org/admission/financial-aid/application-support | live | 2026-12-19 | Clarity's support contacts only |
| https://www.cannonschool.org/academics/lower-school/early-childhood-jrkk | live | 2026-12-19 | "Requirements for Admission" (ages) |
| https://www.cannonschool.org/admission/new-family-resources | live | 2026-12-19 | no admissions facts |

Census: cited 13 · live 13 · redirected 0 · moved 0 · reduced 0 · gone 0 (the
attend-an-open-house URL forwards to /open-house, the page the nav's other Open House link
also opens).

## Method

- 2026-12-19, build mode. The guide bar was computed from the nine shipped guides that day:
 thinnest Charlotte Prep and Trinity Episcopal (two-band K–8, 8 tiles + 12 steps = 20 each),
 so the bar was 12 (60% rounded up); fullest Hickory Grove (5 bands, 14 tiles + 34 steps =
 48). Cannon scored 4 tiles + 9 steps = 13 on one band's worth of material: GO, narrowly. It
 passes only with the portal checklist split into steps (testing, records and
 recommendations, visit and writing sample), as the shipped guides list those as steps;
 folded into one step it scores 11. Against the thinnest K–12 guide (Providence Day, 29,
 bar 18) it would be a NO-GO. The user chose to proceed on the computed bar (2026-12-19).
- Pages were read in Claude in Chrome: the hub, Procedures and Request Information pages
 rendered in the tab, and the others fetched from inside the tab on cannonschool.org and
 parsed with DOMParser, reading `textContent` so collapsed FAQ accordions were included.
 Requests to the host were paced about 2.5 seconds apart.
- The admission team's emails and phones were read from each profile dialog opened from the
 Request Information page. Biographies in those dialogs were not recorded.
- The Admission hub's "Download our Free Guide for Parents" sits behind a form asking for a
 name and email, so it was not opened. The Application Portal and the Clarity sign-up need
 an account and were not opened.
- The Application Support page carries Clarity's support contacts and passcodes for recorded
 webinars. The passcodes are not recorded here.
- A site-restricted web search for ISEE, SSAT, testing, shadow and visit day returned only
 the Procedures and Visit pages from cannonschool.org (lead only). No Cannon page names an
 entrance test.
- The Lower, Middle and Upper School landing pages and the Junior Kindergarten page were
 checked for admissions text; only the Early Childhood page carries any (the age rule).
- Testimonials on the hub and Financial Aid pages are attributed to "Upper School Student"
 and "Current Cannon Parent" with no name; neither is used.


---

## Sources referenced across these documents

- https://www.cannonschool.org/academics/lower-school/early-childhood-jrkk
- https://www.cannonschool.org/admission
- https://www.cannonschool.org/admission/admission-faqs
- https://www.cannonschool.org/admission/application-procedures
- https://www.cannonschool.org/admission/attend-an-open-house
- https://www.cannonschool.org/admission/financial-aid
- https://www.cannonschool.org/admission/financial-aid/application-support
- https://www.cannonschool.org/admission/financial-aid/clarity-faqs
- https://www.cannonschool.org/admission/new-family-resources
- https://www.cannonschool.org/admission/request-information
- https://www.cannonschool.org/admission/tuition-and-fees
- https://www.cannonschool.org/admission/visit-cannon
- https://www.cannonschool.org/fs/pages/1414
- https://www.cannonschool.org/open-house
- https://www.cannonschool.org/timeline
