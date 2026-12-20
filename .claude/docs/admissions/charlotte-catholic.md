# Charlotte Catholic High School — Admissions
> Distilled from 1 source document(s) in `source-material/admissions/charlotte-catholic/`. Auto-extracted full text, lightly cleaned. Rebuilt 2026-12-19.
**Documents:** Grade-by-Grade Application Plans


---

## Grade-by-Grade Application Plans

*Source file: `Charlotte Catholic - Admissions - Grade-by-Grade Application Plans.md`*

# Charlotte Catholic High School — Admissions — Grade-by-Grade Application Plans

## Provenance

- **Compiled:** 2026-12-19 by Claude Code, running `/admissions-refresh charlotte catholic
 school` in build mode. Charlotte Catholic had no Admissions guide. It held the 19 Compare
 cells only, from `source-material/admissions/_compare/Charlotte Catholic - Admissions -
 Compare Row Research.md` (2026-12-08), whose URLs were used as leads.
- **How read:** every page below was read in Claude in Chrome on 2026-12-19, rendered in the
 tab, from `textContent`. Every date and fee the cards would print was read twice that day
 (the B4 re-verification is under `## Method`).
- **Sourcing constraint:** charlottecatholic.org pages and the school's own calendar, and the
 Mecklenburg Area Catholic Schools (MACS) pages at discovermacs.org. The school's admissions
 page says "Admissions for Charlotte Catholic High School are handled by the Mecklenburg Area
 Catholic Schools (MACS) Office" and sends families to discovermacs.org, so MACS is the
 school's own official source for admissions. The MACS application portal, Clarity and ABC
 Educational Services are linked but are not used as evidence of any fact.
- **School:** Charlotte Catholic High School, 7702 Pineville Matthews Rd, Charlotte, NC 28226,
 704-543-1127 (site footer). Grades 9–12. Repo slug `charlotte-catholic`.

## Cycle — 2027–2028 entry

The MACS Apply Now page's Step 2 is headed:

> Step 2: Priority Admissions Round Deadlines for the 2027-2028 School Year

The pages are on the **2027–28 entry cycle**, which matches `ADMISSIONS_COMPARE_CYCLE`
(`2027–28`). No cycle question arises.

## Structure — two bands (user call 2026-12-19)

MACS runs one process for every applicant in grades 1–12: one deadline, one decision date,
one checklist. Recommendations are required "for all 6th - 12th", and ABC testing applies to
"PK4-8th" only, so nothing changes between grade 9 and grades 10–12 in the admission process
itself. The only grade-9 difference is **course placement** (the HS Placement Test, below).

International applicants follow a different path: grades 9 and 10 only, their own document
list (English proficiency, I-20, visa papers) and tuition paid in full.

| Band | Grades | What sets it apart |
|---|---|---|
| Grades 9–12 | 9–12 | the MACS priority round; the 9th-grade course placement test |
| International · Grades 9–10 | 9–10 | English-proficiency score, F-1 visa papers, translated records, international tuition paid in full |

Options put to the user: one band (9–12, International as a watch-out); two bands (9–12 and
International, the Hickory Grove precedent); three bands (Grade 9 / 10–12 / International).
**User chose two bands, 9–12 + International** (2026-12-19: "go with your recommendation").
The bands are not `TK/K · 1–5 · 6–12`, so the card title needs a `TITLE_OVERRIDES` entry.

## MACS Apply Now — VERBATIM

Source: https://www.discovermacs.org/admissions/apply-now (title "Apply Now - Mecklenburg Area
Catholic Schools"). The page lists eight steps.

> Application Steps Step 1: Schedule a Tour or Attend an Open House Event Step 2: Priority
> Admissions Round Deadlines for the 2027-2028 School Year Step 3: Priority Placement
> Guidelines Step 4: Start an Online Application Step 5: Complete Online Application Step 6:
> Receive Admission Decisions Step 7: Secure Your Seat Step 8: Welcome to MACS!

### Step 1 — tours and open houses

> Tours-visit the school website(s) to schedule an online tour or call school to schedule.
> Open House Event-held in the fall each year at each of our schools. Request information to
> be added to the email list that announces the dates of the Open Houses.

### Step 2 — the deadlines

> Applications available on last Monday in October for the 2027-2028 school year. To be
> considered in the Priority Admissions Round, applications and checklists must be COMPLETE
> (including ABC testing if required) by the following deadlines:
>
> PK3, PK4, TK, and K Applicants - last day in January 2027 - Notifications via email:
> February 15th
>
> 1st-12th Applicants - last day in February 2027 - Notifications via email: March 15th
>
> […] Once the Priority Admissions Round ends, applications will be considered on a rolling
> admissions basis.

Inferred, never printed on the card: "last day in February 2027" is February 28, 2027 (2027
is not a leap year); "last Monday in October" for this cycle was October 26, 2026; the
"March 15th" notification belongs to the 2027 round. The card prints the phrases as the page
states them.

### Step 3 — priority placement

> Priority Placement is given to students according to the following classifications in the
> Priority Admissions Round: Siblings of current MACS students Student of current
> faculty/staff of a MACS school Participating Catholics of parish associated with the school
> and Participating Catholics of a parish without a school in Mecklenburg County and
> surrounding areas Participating Catholics of parish with a school, however, applying to
> another school in Mecklenburg County and surrounding areas Participating Catholics of a
> parish outside Mecklenburg County and surrounding areas Non-participating Catholic and
> Community Members
>
> To have priority placement and be eligible for the Catholic tuition rate, your Catholic
> pastor must sign the Parish Participation Voucher, which can be found on the admissions
> checklist. Parish voucher must be uploaded to checklist by deadline for students to be
> given priority. IF applicant has siblings currently attending a MACS school, and a Parish
> Voucher has been uploaded for them, there is no need to upload a Parish Voucher. Catholic
> families transferring into the Charlotte area may also complete the Parish Participation
> Voucher or provide a letter from the pastor at their current parish stating that they are
> participating parishioners.

### Step 4 — start the application

> Once the application fee is submitted, you will be prompted to log back into your MACS
> portal to view a checklist of items to be uploaded/completed. The application will move
> forward in the admissions process once all checklist items are completed.
>
> For Rolling Admissions (begins after Priority Admission Round ends): Applications will
> continue to be received, reviewed, and admission decisions offered based on availability.
> Call 704.370.3273 to learn about availability.
>
> For International Students: Applications are accepted for 9th or 10th grade students only.

### Step 5 — complete the application (the items a 9–12 applicant needs)

> Required items to complete application: Birth certificate Baptismal certificate
> Immunization record Diocesan health form- download form from checklist and have physician
> complete and sign […] Current and prior year report cards Current and prior year
> standardized testing Student Record Release Request - complete to have the registrar at
> your student's school upload the report cards and standardized testing if you do not have
> those records […] IEP (if applicable) Principal and Teacher Recommendations for all 6th -
> 12th Principal recommendations to be completed by the principal/assistant
> principal/counselor Teacher recommendations to be completed by the teacher of that
> particular course […] ABC Testing for all PK4-8th

The baptismal certificate is listed as the page lists it, with no exception stated for
non-Catholic applicants. The brief prints it as listed and does not explain it.

> Please note that an applicant's file is not considered complete until all forms are
> uploaded, recommendations are completed (if applicable), and ABC testing is completed (if
> applicable […]).

### Step 6 — decisions

> 1st – 12th Applicants – Priority Admissions Round Notifications via email on March 15th
> Completed applications are reviewed and admission decisions are sent via email per the
> schedule above. Applications received during rolling admissions are reviewed as received
> and admission decisions are sent via email.

Decision types, verbatim:

> Acceptance: Students determined to be qualified to attend one of the MACS schools and show
> promise of not only benefiting from but also contributing to the school.
>
> Provisional Acceptances: Testing Acceptance – […] Medical Acceptance – Students not current
> on their vaccines, may be provisionally accepted upon receiving the required vaccines prior
> to the start of school or within the first 30 days of the start of school.
>
> Conditional Acceptance – Students that will benefit by participating in the Academic
> Achievement Program, will be accepted with the condition that the school and parents will
> partner in providing the support needed for the success of the student.
>
> Wait Pool - Students determined to be qualified to attend one of the MACS schools, however,
> all available seats have been filled, will be offered a spot in the wait pool. Students may
> move out of the wait pool and accept an open seat in another MACS school. The wait pool does
> not carryover from year to year.
>
> NOTE: All offers of acceptance are based on the successful completion of the student's
> current year. Offers of acceptance may be rescinded.

(The Testing Acceptance applies to ABC testing, which grades 9–12 do not take.)

### Step 7 — secure the seat

> Students offered an acceptance will be sent enrollment instructions to secure their seat.
> The enrollment steps must be completed by the date specified in order to secure the seat. A
> non-refundable enrollment deposit must be submitted. Seats not secured by completing
> enrollment by the specified date may lose their seat to a student from the wait pool or
> incur a late fee. Regular payments will begin in June. Several payment plans are available
> for paying the balance. Need more time? We are happy to work with you to provide additional
> time depending on circumstances.

### Step 8

> After your enrollment is complete, you will begin hearing from the school your child(ren)
> is/are accepted to!

### International students

> International Students Charlotte Catholic High School Accepts Applications for 9th and 10th
> Grade Only Required Documents: Application Copy of student's Baptismal Certificate and Birth
> Certificate Completion of Health Form and Immunizations Two most recent years of
> Standardized Test results (current year and previous year) Principal and Teacher
> Recommendations Transcripts English Proficiency Test Scores (iTep Slate, TOEFL Junior &
> TOEFL iBT accepted - min 87) All required documents to be translated to English Additional
> Documents: Info Sheet for I-20 to secure F-1 Visa Guardianship Appointment Letter Copy of
> Passport Copy of Student Visa Copy of I-94 Proof of Health Insurance Tuition to be paid in
> full.

No separate international deadline, decision date or payment date is published. "min 87" is
printed after "TOEFL iBT"; the page states no minimum for iTEP Slate or TOEFL Junior.

## Enrollment and fees — MACS Tuition & Affordability

Source: https://www.discovermacs.org/admissions/tuitionandaffordability.

Important Dates box, verbatim:

> November 2026: 2027-28 FIT applications open
> February 2027: 2027-28 NCSEAA scholarship applications open
> 3/16/27: 2027-28 Enrollment opens for students accepted
> 3/16/27: 2027-28 FIT determinations emailed to families whose FIT applications are completed by 3/1/27

Fees (the 2026–2027 schedule; 2027–28 fees are not yet published, and the FAQ says "Tuition
rates for the upcoming year are generally published on the date that enrollment opens"):

> Application Fee* Covers expenses related to new application review, including ABC testing,
> if applicable. $120 per student
>
> Continuous Enrollment Fee* (formerly known as the registration fee) - Required to reserve
> your student's seat each year. $150 per new student $150 per returning student $75 per PK
> student
>
> FACTS Payment Plan Fee* […] $15 - $45 per family
>
> Capital Fee Assessed annually to each family to cover capital repairs and maintenance at all
> nine schools. $1,995 per family

2026–2027 tuition rows: "9th-12th Grade $21,562 $15,041" (Community / Participating
Catholic), "International $23,562 N/A", "Options – CCHS $24,077 $18,345".

The FAQ still reads "Enrollment for the 2026-27 school year will open on March 23, 2026."
That is last cycle's date; the Important Dates box carries this cycle's 3/16/27.

**DISAGREEING — the Continuous Enrollment Fee for PK and returning students.** The 2026-2027
Tuition & Fee Schedule PDF linked from the same page
(https://resources.finalsite.net/images/v1775826351/discovermacsorg/heihrfkpcgs5pbyg7peb/2026-27Tuition.pdf,
read in Chrome's PDF viewer; it has no text layer) reads "$150 per new student $150 per PK
student $75 per returning student", the web page "$150 per new student $150 per returning
student $75 per PK student". **Both say $150 per new student**, which is the only figure the
guide prints. The financial aid report already records the returning-student disagreement.
The PDF's footnote: "*non-refundable".

## Financial aid — runs on its own clock

From the MACS Tuition & Affordability page:

> MACS is proud to use the Clarity Application to determine a family's level of financial
> need […] At the end of the application, there is a $65 fee to submit […] The deadline for
> completing the financial aid application including relevant supplemental documents is May
> 15 for returning students. For new students, families are encouraged to complete their
> application at the same time as applying for admission.
>
> Will applying for FIT impact my admissions decision? No, admissions decisions are made
> independently of FIT status or financial need […]

Contact: "MACS Business Office at (704)370-3265 or email macsbilling@rcdoc.org".

From the school's admissions page (https://www.charlottecatholic.org/about-us/admissions):

> Financial Assistance applications completed during the Rolling Basis period will receive
> notification approximately 4-6 weeks after the application is complete. Results will be
> processed by FACTS on a monthly basis and the results will be sent to the families as soon
> as possible thereafter.

**DISAGREEING — who processes aid.** The school page names FACTS; the MACS page assesses need
through Clarity, and MACS names FACTS only as its payment processor. The MACS page is the
dated one (it carries 2027-28 aid dates); the school page's paragraph is undated. The guide's
aid strip follows MACS (Clarity, $65, complete by 3/1/27 for a 3/16/27 determination), which
is also what the Financial Aid report states ("Platform — Clarity, not FACTS"). The school
page's "4-6 weeks" figure applies to the rolling period and may be carried as such.

## Course placement for rising 9th graders — not an admission test

The school calendar (https://www.charlottecatholic.org/calendar?cal_date=2027-02-01), event
popup read 2026-12-19:

> Feb 20 2027 · HS Placement Test · all day · Charlotte Catholic High School · Time TBA · Link
> to school store TBA

The Curriculum & Course Selection page
(https://www.charlottecatholic.org/departments/counseling/curriculum-course-selection):

> 9th grade courses: Course placement for 9th graders is based on the middle school grades,
> High School Placement test results and any other records from middle school

**User call 2026-12-19: show it as a step** on the Grades 9–12 band, outline-tagged, stated
as 9th-grade course placement and never as an admission requirement. The Compare
`adm-test-9` cell stays "None". The page does not say who must sit it or what it costs
("Time TBA", "Link to school store TBA"); the step says neither.

## Visits

School admissions page:

> We recommend scheduling a tour to visit Charlotte Catholic with your family. If your family
> is interested in scheduling a personalized campus tour, please contact Jane Carano, at
> jscarano@charlottecatholic.com or 704-543-1127 for details and additional information.

(The email domain is `.com` as printed, while the school's site and other staff use
`.org`. Carried as printed; a dev note in the brief flags it.)

MACS Fall Open House Dates page (https://www.discovermacs.org/admissions/fall-open-house-dates),
Charlotte Catholic's tile (identified by its logo image, alt "CCHS school logo with grades"):

> Information Session October 15th 9:00 am Visit Website HERE

It has no year and is past (the page lists fall events). Like Hickory Grove's undated
February 18, it stays in this record and off the card. The school's own calendar shows no
information session in fall 2026, and the site has no shadow day or interview.

## Options at Charlotte Catholic — a watch-out, not a band

https://www.discovermacs.org/admissions/educationalsupportprograms:

> Options at Charlotte Catholic continues the K-12 path for students requiring an
> individualized, modified academic program. […] Students new to MACS may also be considered
> for admission if Charlotte Catholic High School determines that the program can
> appropriately meet their academic, social, behavioral, and functional needs within the
> resources and services availalbe. Current (within the past 3 years)
> neurophsychological/psychological or educational assessment is required.

(The page's misspellings "availalbe" and "neurophsychological" are the page's own; a
paraphrase on the card does not repeat them.)

## Prior-cycle dates — not carried

The school's New Family Resources page (https://www.charlottecatholic.org/about-us/new-family-resources)
lists 2026 dates only: "April 20, 2026 Rising 9th Course Selection Form Due Date", "April 29,
2026 Welcome to Charlotte Catholic Night - Rising 9th Grade Parents", "April 30, 2026 Welcome
to Charlotte Catholic - New to CC 10th, 11th, 12th", "August 14, 2026 Freshman Orientation".
None is a 2027–28 date, so none goes on the card. They show the school holds separate
welcome events for rising 9th graders and for new 10th–12th graders.

## Contacts

| Name | Role | Email | Phone | Page |
|---|---|---|---|---|
| Sissie Kilby | Director of Admissions (MACS) | slkilby@rcdoc.org | (704) 370-3273 | /admissions |
| Martha Platarote | Administrative Assistant & Latino Liaison (MACS) | mhplatarote@rcdoc.org | (704) 370-3265 | /admissions |
| Jane Carano | campus tours (role not stated) | jscarano@charlottecatholic.com | 704-543-1127 | charlottecatholic.org /about-us/admissions |
| MACS Business Office | tuition, payment plans and aid | macsbilling@rcdoc.org | (704)370-3265 | /admissions/tuitionandaffordability |

The MACS contact page (https://www.discovermacs.org/about-us/contact-us) gives "Director of
Admissions (704) 370-3273 admissions@rcdoc.org" and "MACS Business Office 1123 S. Church
Street Charlotte, NC 28203 (704) 370-3265".

**DISAGREEING — the admissions title.** The school page says "contact the Admissions
Coordinator at admissions@rcdoc.org or 704-370-3273"; MACS calls the same line the Director
of Admissions. Same phone. The contacts card follows MACS, which names the person.

Addresses: Charlotte Catholic, 7702 Pineville Matthews Rd, Charlotte, NC 28226; the MACS
office, 1123 S. Church Street, Charlotte, NC 28203.

## Score (B5)

| Field | Published | Not published |
|---|---|---|
| Bands | 2 (user call) | — |
| Deadline tiles, 9–12 | apps open "last Monday in October"; priority deadline "last day in February 2027"; decisions "March 15th"; enrollment opens "3/16/27" → 4 | — |
| Steps, 9–12 | tour · start application ($120) · parish voucher · checklist · recommendations · priority deadline · HS Placement Test (Feb 20 2027) · decisions · secure the seat → 9 | interview, shadow day, entrance test |
| Deadline tiles, International | grades 9–10 only; TOEFL iBT min 87; $23,562 paid in full → 3 | an international deadline, a payment date |
| Steps, International | application and documents · English proficiency · translation · F-1 visa papers · decision · tuition paid in full → 6 | — |
| Fees | $120 application; $150 enrollment fee per new student; $1,995 capital fee per family (2026–27) | 2027–28 fees; a testing fee |
| Aid | Clarity $65; FIT opened November 2026; complete by 3/1/27 → emailed 3/16/27; decisions independent of aid | — |
| Contacts | 3 people + Business Office, 2 addresses | — |

Bar: thinnest guides Charlotte Prep and Trinity Episcopal (two-band K–8), 8 tiles + 12 steps
= 20; 60% rounded up = 12. Charlotte Catholic: 7 tiles + 15 steps = 22 (a single 9–12 band
alone is 4 + 8 = 12 counting MACS's own eight steps). Test 1 is met by the 2027-2028 priority
deadline, test 2 by the eight-step Apply Now page. **GO. User call 2026-12-19: proceed.**

## Source URLs

| URL | Class | Read | Used for |
|---|---|---|---|
| https://www.charlottecatholic.org/about-us/admissions | live | 2026-12-19 | MACS handles admissions; tour contact; aid paragraph (FACTS); Admissions Coordinator line |
| https://www.discovermacs.org/admissions | live | 2026-12-19 | admissions team: Kilby, Platarote |
| https://www.discovermacs.org/admissions/apply-now | live | 2026-12-19 (twice) | 8 steps, 2027-2028 deadlines, priority classes, required items, decisions, deposit, international |
| https://www.discovermacs.org/admissions/tuitionandaffordability | live | 2026-12-19 (twice) | fees, 2026–27 tuition, Clarity $65, Important Dates (3/1/27, 3/16/27) |
| https://resources.finalsite.net/images/v1775826351/discovermacsorg/heihrfkpcgs5pbyg7peb/2026-27Tuition.pdf | live | 2026-12-19 | fee schedule PDF (enrollment-fee disagreement) |
| https://www.discovermacs.org/admissions/fall-open-house-dates | live | 2026-12-19 | CCHS "Information Session October 15th 9:00 am" (no year; past) |
| https://www.discovermacs.org/admissions/parish-voucher | live | 2026-12-19 | voucher verified annually |
| https://www.discovermacs.org/admissions/educationalsupportprograms | live | 2026-12-19 | Options at CCHS admission for students new to MACS |
| https://www.discovermacs.org/about-us/contact-us | live | 2026-12-19 | Director of Admissions line; MACS office address |
| https://www.charlottecatholic.org/calendar | live | 2026-12-19 | HS Placement Test, Feb 20 2027 |
| https://www.charlottecatholic.org/departments/counseling/curriculum-course-selection | live | 2026-12-19 | placement test used for 9th-grade course placement |
| https://www.charlottecatholic.org/about-us/new-family-resources | live | 2026-12-19 | 2026 new-student dates (not carried) |
| https://www.charlottecatholic.org/about-us/contact-us | live | 2026-12-19 | school address and phone (footer) |

Census (from the `_compare/` record's four URLs plus the school's and MACS's navigation):
13 pages read · 13 live · 0 redirected · 0 moved · 0 reduced · 0 gone.

## Method

- 2026-12-19: one Claude in Chrome tab, paced. Text was read from `textContent` in chunks
 under 1,000 characters, because the extension truncates longer strings; one read that
 returned link URLs was blocked by the extension's query-string filter and was redone
 through the page UI.
- 2026-12-19: the school calendar pages by `?cal_date=`. Each month from September 2026 to
 May 2027, plus August 2027, was fetched from inside the charlottecatholic.org tab and
 filtered for admission, open house, information session, 8th grade, incoming, freshmen,
 placement, enroll, shadow, prospective, HSPT, orientation and registration. Matches: the
 HS Placement Test (February 20, 2027), a counseling "College Admissions Panel" (October 7,
 for current students) and a "Freshmen Counselor Program" (January 12, for current
 students). No admissions information session or open house appears on the school's own
 calendar.
- 2026-12-19: the school's site search renders its results by script and its fetched HTML
 holds none; a rendered search for "information session" returned 83 loosely matched
 results with no admissions page among them.
- 2026-12-19: the MACS open-house page puts each school's name only in a logo image; the
 Charlotte Catholic entry was identified by the image's alt text and its link to
 charlottecatholic.org/calendar.
- 2026-12-19 (B4 re-verification): Apply Now and Tuition & Affordability were re-opened and
 17 + 16 quoted strings checked present, including every date and fee above.
- The homepage's "Class of 2028 Application" link (a Google Form) is for current students,
 not admissions, and was not opened.
- No student is named in any page used here; no testimonial was recorded.

### Re-verification 2026-12-19 (plan cchsadmissions, implement)

Every value the guide prints was re-read in Claude in Chrome before it was typed, from
`textContent`: the MACS Apply Now page (26 quoted strings, including the 2027-2028 heading,
"last Monday in October", "last day in February 2027", "March 15th", the international
document list and "min 87"); Tuition & Affordability (13, including the Important Dates
box, $120, $150 per new student, the International $23,562 row under "2026-2027 Tuition
Rates", Clarity, the $65 fee and the Business Office line); the MACS admissions team (Kilby,
Platarote, both phones and emails); the school's admissions page (MACS handles admissions,
Jane Carano's email and phone, the FACTS paragraph, "Admissions Coordinator"); the school
calendar for February 2027 (HS Placement Test, Saturday, February 20, all day); and the
Curriculum & Course Selection page ("Course placement for 9th graders is based on the middle
school grades, High School Placement test results and any other records from middle
school"). All unchanged from the planning read.


---

## Sources referenced across these documents

- https://resources.finalsite.net/images/v1775826351/discovermacsorg/heihrfkpcgs5pbyg7peb/2026-27Tuition.pdf
- https://www.charlottecatholic.org/about-us/admissions
- https://www.charlottecatholic.org/about-us/contact-us
- https://www.charlottecatholic.org/about-us/new-family-resources
- https://www.charlottecatholic.org/calendar
- https://www.charlottecatholic.org/calendar?cal_date=2027-02-01
- https://www.charlottecatholic.org/departments/counseling/curriculum-course-selection
- https://www.discovermacs.org/about-us/contact-us
- https://www.discovermacs.org/admissions
- https://www.discovermacs.org/admissions/apply-now
- https://www.discovermacs.org/admissions/educationalsupportprograms
- https://www.discovermacs.org/admissions/educationalsupportprograms:
- https://www.discovermacs.org/admissions/fall-open-house-dates
- https://www.discovermacs.org/admissions/parish-voucher
- https://www.discovermacs.org/admissions/tuitionandaffordability
