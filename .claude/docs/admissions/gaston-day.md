# Gaston Day School — Admissions
> Distilled from 1 source document(s) in `source-material/admissions/gaston-day/`. Auto-extracted full text, lightly cleaned. Rebuilt 2026-12-19.
**Documents:** Grade-by-Grade Application Plans


---

## Grade-by-Grade Application Plans

*Source file: `Gaston Day - Admissions - Grade-by-Grade Application Plans.md`*

# Gaston Day School — Admissions — Grade-by-Grade Application Plans

## Provenance

- **Compiled:** 2026-12-19 by Claude Code, running `/admissions-refresh gaston day school` in
 build mode. Gaston Day had no Admissions guide. It held the 19 Compare cells only, from
 `source-material/admissions/_compare/Gaston Day - Admissions - Compare Row Research.md`
 (2026-12-08), whose URLs were used as leads.
- **How read:** every page below was read in Claude in Chrome on 2026-12-19, rendered in the
 tab. Accordion text (the per-division process and the FAQ) was read from `textContent`, so
 hidden panels were included.
- **Sourcing constraint:** gastonday.org pages, the documents gastonday.org hosts, and the
 school's own public Google Calendar (embedded on https://www.gastonday.org/calendar/).
 The Blackbaud application portal, Clarity and ABC Education Group are linked by the school
 but are not used as evidence of any fact.
- **School:** Gaston Day School, 2001 Gaston Day School Rd., Gastonia, NC 28056 (site
 header). Preschool through grade 12. Repo slug `gaston-day`. The official domain is
 www.gastonday.org; gastondayschool.org redirects to an unrelated business.

## Cycle — 2027–2028 entry

The Admission Events page is headed:

> 27-28 Applications Open

The Cost & Financial Aid page says: "2026-2027 tuition is listed above. The 2027-2028 tuition
will be set in January 2027." The pages are on the **2027–28 entry cycle**, which matches
`ADMISSIONS_COMPARE_CYCLE` (`2027–28`). No cycle question arises.

**No dated application deadline is published for any grade.** Review is rolling. The only
date is the FAQ's recommendation, with no year:

> We consider applications for admission to Gaston Day on a rolling basis, depending on
> available space. Although we review applications for admission throughout the year, we
> recommend that parents submit their student's application by February 15.

It is the school's standing recommendation and is not tied to a cycle. It prints as
"February 15" / "Feb 15" with no year, as the Compare cells already do.

**No decision date is published.** The FAQ: "Once an applicant file is completed, the
Admissions Committee will place the file under review and notification of admission will be
sent by mail."

## Structure — four bands (user call 2026-12-19)

The admission page (https://www.gastonday.org/gdsadmission/) gives an Application Process
tab for each of the school's four divisions. The process changes at each one.

| Band | Grades | What sets it apart |
|---|---|---|
| Early School | Preschool (3s) and Pre-Kindergarten (4s) | age cutoffs; teacher form only if the child is in daycare or school; 1-on-1 readiness assessment; no records request |
| Lower School | Kindergarten – 4th | K: 1-on-1 readiness assessment; grades 1–4: a full shadow day with an admissions assessment; records request |
| Middle School | 5–8 | English and math teacher forms; records; partial shadow day with grade-level work |
| Upper School | 9–12 | English and math teacher forms; records; a standardized test score (ISEE, PSAT, SAT, PACT, ACT or SSAT); partial shadow day |

Options put to the user: four bands as the school lays them out, or five (splitting K from
1–4). **User chose four bands, matching the school's divisions** (2026-12-19). The K versus
1–4 difference is carried inside the Lower School band's screening step. The bands are not
`TK/K · 1–5 · 6–12`, so the card title needs a `TITLE_OVERRIDES` entry. The school calls the
two youngest grades **Preschool** and **Pre-Kindergarten (Pre-K)**, together "Early School".

## Admission page — VERBATIM, per division

Source: https://www.gastonday.org/gdsadmission/ (title "gdsadmission – Gaston Day School").
Header line: "Kevin Napp | Director of Admissions | 704.898.8050 / knapp@gastonday.org".

### Early School: Preschool and Pre-Kindergarten

> Age Requirement: Applicants for Preschool should be 3 years of age by August 15th of the
> year they intend to enroll. Applicants for Pre-Kindergarten should be 4 years of age by
> August 15th of the year they intend to enroll.
>
> Submit Application Online An application fee of $75 is required.
>
> Teacher Recommendation Form: Only required for students who currently are in a daycare or
> other school setting. The required form can be emailed to your student's teacher via your
> Admissions portal after submitting the online application.
>
> Admission Screening: You will be contacted to schedule an on campus assessment in order to
> determine Preschool or Pre-K readiness. This assessment will be a 1/1, interactive
> evaluation with one of our Lower School Administrators.

Steps published: 3 (application + fee; teacher form, conditional; readiness assessment).

### Lower School: Kindergarten – 4th

> Age Requirement: Applicants for Kindergarten should be 5 years of age by August 15th of the
> year they intend to enroll.
>
> Submit Application Online An application fee of $75 is required.
>
> Teacher Recommendation Form: The required form can be emailed to your student's teacher
> via your Admissions portal after submitting the online application.
>
> Request Copies of Records – The records request can be completed in your online Admissions
> portal. You can also ask the school official to email us the records. Gaston Day must
> receive a copy of all school records, including classes and grades, standardized test
> scores, immunizations, and reports of any disciplinary actions.
>
> Shadow Day and Admissions Screening: Kindergarten Applicants will be contacted to schedule
> an on campus assessment in order to determine Kindergarten readiness. This assessment will
> be a 1/1, interactive evaluation with one of our Lower School Administrators.
>
> Applicants in grades 1 through 4 are asked to spend an entire day at the school, attend
> class, interact with students, and talk with faculty. As a part of this day, we will also
> conduct an Admissions assessment

Steps published: 4 (application + fee; teacher form; records; shadow day / screening).

### Middle School: 5–8

> Submit Application Online An application fee of $75 is required.
>
> English and Math Teacher Recommendation Forms: The required form can be emailed to your
> student's current math and English teachers via your Admissions portal after submitting
> the online application.
>
> Request Copies of Records: The records request can be completed in your Admissions portal.
> You can also ask the school official to email us the records. Gaston Day must receive a
> copy of all school records, including classes and grades, standardized test scores,
> immunizations, and reports of any disciplinary actions.
>
> Shadow Day and Admissions Screening: Applicants in grades 5-8 are asked to spend a partial
> day at the school, attend class, interact with students, and talk with faculty. As a part
> of this day, the student is asked to perform some grade appropriate work in order for the
> school to better gauge proper placement for the student. (Special arrangements will be
> made for relocating families who are unable to schedule such visits.)

Steps published: 4. No entrance test is named for Middle School.

### Upper School: 9–12

> Submit Application Online An application fee of $75 is required.
>
> English and Math Teacher Recommendation Forms: The required forms can be emailed to your
> student's current math and English teachers via your Admissions portal after submitting
> the online application.
>
> Request Copies of Records: [same wording as Middle School]
>
> Standardized Testing: We will accept the ISEE, PSAT, SAT,PACT,ACT or SSAT
>
> Shadow Day: Applicants in grades 9-12 are asked to spend a partial at the school, attend
> class, interact with students, and talk with faculty.

Steps published: 5. ("a partial at the school" is the page's own wording, with "day"
missing; a card restates it as a partial day.)

### Every division

> Gaston Day School has an institutional commitment to the principles of diversity. In that
> spirit, Gaston Day School does not discriminate in violation of the law on the basis of
> race, religion, creed, color, gender, sexual orientation, age, physical challenge,
> national origin, or any other characteristics.

### FAQ (same page)

- Deadlines: the rolling / February 15 statement quoted under *Cycle*.
- "Is financial assistance available? Yes, we offer financial assistance as well as merit
 and arts scholarships."
- "When is the best time to visit Gaston Day School? While we encourage you to visit the
 school any time, it is best to schedule an appointment when school is in session. … When
 visiting, a family is given a tour of the campus as well as an opportunity to observe
 classes and teachers."
- "Where do I obtain the application forms? Click HERE to fill out the online inquiry. Upon
 receiving the inquiry, the Office of Admission will send a packet of information. You can
 apply on-line HERE. Once an applicant file is completed, the Admissions Committee will
 place the file under review and notification of admission will be sent by mail."

## Visits and events

- https://www.gastonday.org/visit/ — "To schedule a 1-on-1 tour, phone call, or Zoom meeting
 with one of our Admissions team members, please use the links above." Links: Campus Tour,
 Virtual Visit.
- https://www.gastonday.org/events/ — "27-28 Applications Open"; "Visit campus between
 October 2026 – December 2026 and receive an application fee waiver!"; an Open House FAQ
 ("Please plan to spend approximately an hour and a half on campus, including the
 information session and tour."; "Advance registration is encouraged"; "We encourage
 prospective students to attend"). **No open-house date is on the page.**
- The school's public Google Calendar (iCal feed of the calendar embedded on
 https://www.gastonday.org/calendar/), filtered for admissions terms from 2026 onward,
 lists one admissions event: **OPEN HOUSE, October 13, 2026, 6:30 p.m. Eastern** (past). No
 later open house, admissions deadline or decision date is on it.

**Fee waiver: research record only (user call 2026-12-19).** The October–December 2026 visit
waiver expires before the guide can ship, so it goes on no card.

## Fees

| Fee | Amount | Source |
|---|---|---|
| Application fee, every division | $75 | https://www.gastonday.org/gdsadmission/ |
| Clarity financial-aid application fee | $65 | https://www.gastonday.org/cost-and-financial-aid/ ("pay the $65 Clarity application fee") |
| Testing fee | not stated | none on any page read |
| New-student enrollment deposit | not stated | the 2026-2027 fee schedule gives **re-enrolling** deposits only |

The 2026-2027 Schedule of Tuition and Fees
(https://www.gastonday.org/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf, read in
Chrome's PDF viewer) gives re-enrolling deposits "RE-ENROLLED BY February 13, 2026" /
"AFTER February 13, 2026" (Pre-School and Pre-Kindergarten $800 / $900), and: "After February
13, 2026 your child(ren)'s place will not be reserved and all places will be opened to the
public on a first come basis." That is last cycle's re-enrollment date for current families.
It may be cited for the existing `adm-priority` Compare cell, but it is not a new-applicant
deadline and goes on no tile.

Page 2 of the same PDF (read in Chrome's PDF viewer on 2026-12-19, plan
`gastondayadmissions`, implement), headed "GASTON DAY SCHOOL / SCHEDULE OF TUITION AND FEES /
2026-2027":

> RE-ENROLLING STUDENTS - DEPOSITS:
>
> | Grade Level | RE-ENROLLED BY February 13, 2026 | AFTER February 13, 2026 |
> |---|---|---|
> | K - Fourth | $1,150 | $1,250 |
> | Fifth - Eighth | $1,150 | $1,250 |
> | Ninth – Twelfth | $1,150 | $1,250 |

The same "Deposits are due February 13, 2026 … all places will be opened to the public on a
first come basis" paragraph follows. These are **re-enrolling** deposits for 2026–2027. No
deposit for a newly admitted student is stated on either page.

## Financial aid — runs on its own clock

Source: https://www.gastonday.org/cost-and-financial-aid/

> At Gaston Day, Financial Assistance is allocated from three primary areas – Financial Aid,
> Merit Scholarships, and North Carolina's Opportunity Scholarship.

Five Clarity steps (sign up; add Gaston Day School; complete and pay the $65 Clarity fee; US
taxpayers complete Clarity Enhanced Tax Verification; submit and watch the dashboard for
document requests). Timeline:

> – The admission and financial aid processes may occur simultaneously
> – The financial aid deadline is rolling, but funds may become limited or unavailable
> towards the beginning of the new school year (August).

Table "26-27 Cost and Financial Aid": Financial Aid (Up to 80% discount) Yes for K–4, 5–8 and
9–12; N/A for Preschool and Pre-K (half and full day). "The 2027-2028 tuition will be set in
January 2027."

Scholarships (https://www.gastonday.org/scholarships/):

> All admitted applicants in grades 5-11 are reviewed by the Scholarship Committee for
> potential merit scholarships.
>
> Nominated students may be asked to submit supplemental materials and to complete an
> on-campus interview.

The W. Duke Kimbrell Scholarship ("covering 100% of tuition") is for "Qualified applicants in
grades 8-11", who "are invited to apply". NC Opportunity Scholarship: "February 1 – March 1
(after March 1st, families will be on the state's waitlist.)" That is a state program's
window as the school's page states it.

## Contacts

| Name | Role | Email | Phone | Page |
|---|---|---|---|---|
| Kevin Napp | Director of Admissions | knapp@gastonday.org | 704.864.7744 ext. 414 | /events/, /visit/ ("ext.414"), /cost-and-financial-aid/ ("ext.414") |
| Kevin Napp | Director of Admissions | knapp@gastonday.org | 704.898.8050 | /gdsadmission/ |
| Susan Gibson | Associate Director of Admissions | sgibson@gastonday.org (printed "Sgibson@") | 704.864.7744 ext.412 | /visit/ |

**DISAGREEING:** the Director's phone. **User call 2026-12-19: the contacts card prints
704.864.7744 ext. 414**, the number on three pages including the newest (27-28) one. The
704.898.8050 number on the admission page goes in a dev note only.

Address: 2001 Gaston Day School Rd., Gastonia, NC 28056.

## International applicants — no band

https://www.gastonday.org/international/: "International students should apply to Gaston
Day School through our Exclusive Agency Partner, ABC Education Group." Contact: Carolyn
Senter, Director of International Programs, Csenter@gastonday.org, 704.864.7744 ext.225. The
page publishes no requirement, test, fee or date, so this is too thin for its own band
(Hickory Grove's F-1 band holds a TOEFL bar and a payment date). At most a watch-out on the
Upper School band.

## Score (B5)

| Field | Published | Not published |
|---|---|---|
| Bands | 4 | — |
| Steps | 16 (3 + 4 + 4 + 5) | — |
| Deadline tiles | per band: Feb 15 (recommended, no year), $75 application fee → 8 solid; "Rolling" review and "By mail" notification are also stated | a dated deadline, a decision date, a deposit |
| Testing | PS/PK and K: 1-on-1 readiness assessment; 1–4: admissions assessment during shadow day; 9–12: ISEE, PSAT, SAT, PACT, ACT or SSAT | MS test; testing fee |
| Aid | rolling; Clarity $65; up to 80%; merit review 5–11; Kimbrell 8–11 | an aid deadline date |
| Visits | 1-on-1 tour, phone or Zoom; open house (Oct 13, 2026, past) | a future open-house date |
| Contacts | 2 admissions staff, address | — |

Bar: thinnest guides Charlotte Prep and Trinity Episcopal (two-band K–8), 8 tiles + 12 steps
= 20; 60% rounded up = 12. Gaston Day: 8 tiles + 16 steps = 24. **GO**, with test 1 met on
the "27-28 Applications Open" banner and the undated February 15 recommendation, since no
dated deadline exists. **User call 2026-12-19: proceed.**

## Source URLs

| URL | Class | Read | Used for |
|---|---|---|---|
| https://www.gastonday.org/gdsadmission/ | live | 2026-12-19 | four process tabs, $75, ages, tests, shadow days, FAQ, Director line |
| https://www.gastonday.org/events/ | live | 2026-12-19 | "27-28 Applications Open", fee waiver, open-house FAQ |
| https://www.gastonday.org/visit/ | live | 2026-12-19 | tour/phone/Zoom, two admissions contacts |
| https://www.gastonday.org/cost-and-financial-aid/ | live | 2026-12-19 | aid steps, $65 Clarity, rolling aid, 26-27 tuition, 2027-28 set in January 2027 |
| https://www.gastonday.org/scholarships/ | live | 2026-12-19 | merit review 5–11, Kimbrell 8–11, Opportunity Scholarship window |
| https://www.gastonday.org/calendar/ | live | 2026-12-19 | embedded public Google Calendar; links to the 2026-2027 and 2027-2028 one-sheet calendars |
| https://www.gastonday.org/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf | live | 2026-12-19 | re-enrollment deposits and Feb 13, 2026 hold date |
| https://www.gastonday.org/international/ | live | 2026-12-19 | ABC Education Group route; international contact |
| https://www.gastonday.org/earlyaction/ | reduced (stale) | 2026-12-19 | "Apply for the 24/25 school year Free Oct. 9–Nov. 1" — last used years ago; not used |
| https://gastonday.myschoolapp.com/app#login/apply | live (portal) | 2026-12-19 | the "Apply Now" target; not evidence |

## Method

- 2026-12-19: read every page in Claude in Chrome (one tab, paced). Text was read from
 `textContent` with URLs and query characters stripped, because the extension blocks a
 result that contains query-string data; strings over 1,000 characters were read back in
 chunks.
- 2026-12-19: the calendar embed's agenda view ignores a `dates=` range, so the school's
 public iCal feed was fetched from inside the calendar.google.com tab and filtered for
 admission, open house, apply, enroll, shadow, visit, tour, deposit, ISEE, SSAT, tuition,
 financial aid, accept and decision. Matches from 2026 on: the October 13, 2026 open house
 (two entries, all-day and 6:30 p.m.) and an unrelated EF Tour information session.
- 2026-12-19: the 2027-2028 one-sheet calendar PDF
 (https://www.gastonday.org/wp-content/uploads/2026/12/2027-2028_One_Sheet_Calendar_Dec08.pdf)
 was found but not read; it is the school-year calendar, not an admissions page.
- 2026-12-19: a "chat with a representative" popup on /events/ was left unanswered.
- The fee PDF has no text layer in Chrome's viewer (`get_page_text` found none), so its
 deposit lines were read from the rendered page.

### Re-verification 2026-12-19 (plan gastondayadmissions, implement)

- Page 2 of the 2026-2027 fee PDF read in Claude in Chrome: the K–Fourth re-enrolling
 deposit is $1,150 by February 13, 2026 ($1,250 after), as the `adm-deposit` qual states.
 Fifth–Eighth and Ninth–Twelfth carry the same two figures. Quote added under *Fees*. Every
 other value was read the same day, so no further re-check was due.


---

## Sources referenced across these documents

- https://gastonday.myschoolapp.com/app#login/apply
- https://www.gastonday.org/calendar/
- https://www.gastonday.org/cost-and-financial-aid/
- https://www.gastonday.org/earlyaction/
- https://www.gastonday.org/events/
- https://www.gastonday.org/gdsadmission/
- https://www.gastonday.org/international/
- https://www.gastonday.org/international/:
- https://www.gastonday.org/scholarships/
- https://www.gastonday.org/visit/
- https://www.gastonday.org/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf
- https://www.gastonday.org/wp-content/uploads/2026/12/2027-2028_One_Sheet_Calendar_Dec08.pdf
