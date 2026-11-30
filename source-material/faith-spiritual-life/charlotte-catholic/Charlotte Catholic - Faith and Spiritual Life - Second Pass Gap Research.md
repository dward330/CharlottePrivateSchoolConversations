# Charlotte Catholic High School — Faith & Spiritual Life — Second Pass Gap Research

Charlotte Catholic High School, 7702 Pineville Matthews Rd, Charlotte, NC 28226. Base for every
relative URL below: `https://www.charlottecatholic.org`. This file closes the gaps left in
`Charlotte Catholic - Faith and Spiritual Life - Official Site Research.md`. Provenance, the names
rule, what is kept out and the LEAD rule are under `## Method` at the end.

## Source URLs (new in this pass), and what failed

### Pages read (2026-11-29; every one reachable from the site menu unless marked)

| URL | Title | Holds |
|---|---|---|
| Every page in the site map (/site-map lists 221 links; 151 not read in the first pass were read now) | Whole menu | Full-text sweep for every gap term |
| /search-results?q=… (the site's own search box, run in a browser) | Search Results | Kairos, Confirmation, pilgrimage, Adoration, retreat, Peer Minister, March for Life |
| /community/parents/pto/pto-calendar | 2026-2027 PTO Calendar | "Moms’ Mass", "Dads Mass", "Baccalaureate Mass" |
| /community/parents/pto/pto-senior-parent-information | PTO Senior Parent Information | PTO hosts "baccalaureate mass" |
| /community/parents/parent-information-guide/transportation | Parent Information Guide — Transportation | Chapel location ("chapel/main entrance area") |
| /community/parents/parent-information-guide/student-life-cougar-passes-student-passes | Student Life | Clubs "to Catholic worship" |
| /academics/english, /academics/social-studies | English, Social Studies | Catholic identity and virtue lessons in coursework |
| /departments/options | Options Program | "spiritual needs" |
| /departments/technology/internet-safety | Internet Safety | Diocese of Charlotte Catholic Schools parent documents |
| /supportcchs/capital-campaign | Capital Campaign | 1994 "Building Faith through Education" campaign; Diocese land-sale Q&A |
| /community/alumni/scholarships-awards | Scholarships & Awards | Nothing on faith life |
| /about-us/directory, pages 1–3 (read in a browser by clicking the page links) | Directory | All 140 entries; titles and published emails |

### Documents read (new)

| Link on the school site → file | Document | Date on it |
|---|---|---|
| /calendar → `/fs/resource-manager/view/…` → `2026-27MACSQuarterlyCalendar-Families-Updated1152026.pdf` | 2026-2027 Mecklenburg Area Catholic Schools Quarterly Calendar - Families (a MACS document the school links as its own calendar) | "Updated 1/15/2026" in the file name; PDF created Jan 15, 2026 |
| /departments/counseling/curriculum-course-selection/registration-worksheet → `StudentRegistrationWorksheetRising10th-…`, `…Rising11th-…`, `…Rising12th-…`, `SASPStudentRegistrationWorksheetRising10th-…` | Course registration worksheets | PDFs created Feb 24, 2026; SASP sheet "Updated 2/17/26" |
| /departments/counseling/curriculum-course-selection → `SophomoreElectives2026-20271.pdf`, `JuniorElectives2026-20271.pdf`, `SeniorElectives2026-20271.pdf` | Elective lists | 2026-2027 |
| /about-us/strategic-framework → `StrategicReport1.pdf`; /about-us/recent-accomplishments → `RecentAccomplishmentsandKeyFocusAreas.pdf` | The linked copies of the two PDFs the pages embed | PDFs created Apr 8, 2025; text identical to the embedded copies |
| /departments/technology/internet-safety → `MagisterialTeachingsonYouthandSocialMedia_1.pdf` | "Magisterial Teachings on Youth and Social Media", 2 pp. | PDF created Sep 13, 2022 (dated) |
| /community/fac → `CaseStatement-FINAL-compressed.pdf` | MACS Fine Arts Center campaign case statement | Jan 24, 2019 (dated: LEAD) |
| /supportcchs/capital-campaign → `PathtotheFuture-rev52626.pdf` | Paver donation form | May 2026; nothing on faith |
| /departments/campus-ministry/equipped → `Equipped_(1).pdf` (re-read only for its publisher line) | Outside publisher's PDF | "Copyright © 2018 Covenant Eyes Inc." |

### LEADS (new)

- **MACS Case Statement (2019)**, dated: "The mission of Mecklenburg Area Catholic Schools (MACS)
  is to proclaim the Good News of the Gospel and to develop each student spiritually,
  intellectually, physically, and socially to live in a changing society." No current school page
  prints the MACS mission.

### Tried and failed

- **Site search by script**: calling the search service behind the site's search box from the
  command line was refused by this session's permission settings, so the search was run in a
  browser instead.
- **Site search, multi-word phrases**: "March for Life" returned 212 results and "Peer Minister"
  39, because the search matches any one word. Single words were used, plus a full-text sweep of
  every menu page.
- **Directory paging by URL**: `/about-us/directory?const_page=2&`, `?const_page=3&`,
  `/fs/elements/59?const_page=N`, `?page_no=2`, `?const_page=N&page_id=12`,
  `…&is_load_more=true&parent_id=59` (with and without an `X-Requested-With` header) all returned
  page 1 or page 2 (HTTP 200). Clicking the page links in a browser returned all three pages.
- **The Catholic Daily (LEAD)**, issues for Sep 15–16 and Oct 5–8, 2026: HTTP 429 to curl, then a
  "Performing security verification" bot check in the browser. Not pursued.
- **MACS links**: every discovermacs.org link on charlottecatholic.org (/current-families,
  /admissions, /admissions/apply-now, /admissions/tuitionandaffordability,
  /admissions/parish-voucher, /admissions/transportation, and the enrollment sign-in) is a MACS
  web page, not a document. None was read under the official-sources rule.
- **Tuition schedule text layer**: `2026-2027TuitionandFeeScheduleUPDATED.pdf` has no fonts
  (`pdffonts` lists none), so it is image-only. Its figures stay LEAD.

---

## Findings (new in this pass)

### Gap 1 — What admission asks of a family's faith

- Non-Catholic students attend: Handbook, "MASS": "While we understand not all our students are
  Catholic, it is required that all students attend Mass demonstrating reverence and respect." and
  "Service hours are a requirement of all students, Catholic or non-Catholic, to graduate from
  CCHS." CONFIRMED that non-Catholic students are enrolled.
- Admission terms: the full menu sweep found no text on charlottecatholic.org saying whether a
  family must be Catholic, provide a pastor's or parish form, or sign a faith statement. Admissions
  are "handled by the Mecklenburg Area Catholic Schools (MACS) Office" (/about-us/admissions). NOT
  STATED on the school's pages.
- Catholic rate: the only text is the Parish Voucher paragraph: "The Mecklenburg Area Catholic
  Schools (MACS) Parish Subsidy Program provides assistance to qualified participating Catholic
  parishioners with children attending MACS." The rate figures are in the image-only tuition
  schedule (LEAD). Every page that explains them is on discovermacs.org.
- The CCHS Annual Fund: "The CCHS Annual Fund helps provide need-based tuition assistance to
  members of the Catholic Family." (unchanged from the first pass).

### Gap 2 — Theology for a non-Catholic student and for a late joiner

- No page or document says a non-Catholic student is excused from, or takes a different, theology
  course. NOT STATED. The rule on record is "(A) Required classes for students each year at CCHS"
  (Curriculum Guide) and "Theology 4.0, one Theology class per semester" (School Profile).
- No page states the theology rule for a student who joins after grade 9. NOT STATED. The only
  proration rule is for service hours: "(Total hours will be adjusted if years enrolled is less
  than four)."
- How seniors choose: the Rising 12th Grade Student Registration Worksheet has two lines,
  "Theology S1: Christian Vocations or Catholic Apologetics" and "Theology S2: Catholic Social
  Teachings or History of the Catholic Church". The student picks one in each semester and the
  student and a parent sign the sheet. The Rising 10th and 11th worksheets list no theology line,
  so INFERENCE: 10th- and 11th-grade theology is assigned, not chosen.
- The junior and senior elective lists place "Honors Gospel and Film" and "Honors Ecumenical and
  Interreligious Studies" under "Theology".
- SASP: the SASP Rising 10th worksheet lists "SASP English 10", "SASP World History", "Latin" and
  "1. Logic (Required)". It has no theology line. Whether "SASP Theology 10: Wisdom of the Fathers"
  replaces the 10th-grade sequence is still NOT STATED.
- Faith across subjects: /academics/english: "We intentionally embed Catholic identity and
  virtue-based formation into our coursework" and "Our English courses invite students to explore
  questions of truth, justice, and human dignity, encouraging ethical and responsible
  decision-making guided by Gospel values." /academics/social-studies: "Twelfth-grade Economics
  classes explore the foundations of Catholic Social Teaching and its relevance to economic life."
  and "Formed in the Catholic intellectual tradition, Charlotte Catholic encourages students to
  think ethically, act responsibly, and recognize their human dignity."

### Gap 3 — What happens at a grade retreat, and whether there is a fee

- The full sweep found nothing on retreat content (talks, Mass, Reconciliation, leaders) and
  nothing on a retreat fee, on any page or linked document. The only description stays the Parent
  Involvement page: "The senior retreat is a time for reflection, community, and spiritual growth
  before graduation." NOT STATED.
- The site search for "retreat" returns 8 pages: the St. Mark Confirmation Retreat post, the
  Calendar, Parent Involvement, Service Hour Opportunities, the Parent Guide's Campus Ministry
  page, the Advisory Council, Parent Involvement & Volunteering, and Alumni About Us. All were read.
- Senior retreat, overnight or one day: see Conflict 5 below. No page settles it.

### Gap 4 — Peer Ministers, small groups, and the St. Augustine Scholars Program

- "Peer Ministers" appears on one page only, /departments/campus-ministry. How they are chosen,
  how many there are, and what they do is NOT STATED. No advisory, house or small-group
  discipleship structure appears anywhere on the site.
- Student Life page (Parent Information Guide): "Charlotte Catholic has various club offerings from
  service to sports, games and hobbies, to Catholic worship...there is a club to fit the interests
  of every student!"
- SASP application (/about-us/st-augustine-scholars-program): "Students who are applying to
  Charlotte Catholic High School and want to be considered for the St. Augustine Scholars Program
  will make that selection during the application process, and will complete an additional
  application." and "Applications open on November 4. Applications will be reviewed on a rolling
  basis and will remain open until all available spots are filled." A faith requirement for SASP is
  NOT STATED; continuing in the program needs "All SASP courses with a minimum B+ average and
  Department Chair approval" (Curriculum Guide).
- Options Program (/departments/options): "Rooted in our mission of forming virtuous servant
  leaders united in Christ, the Options Program at Charlotte Catholic High School offers a
  comprehensive Catholic education tailored specifically for students with developmental
  disabilities." It addresses each student's "spiritual needs" among others.

### Gap 5 — The chapel, and music at Mass

- Location: /community/parents/parent-information-guide/transportation: "Students may exit
  vehicles when near the chapel/main entrance area of the school." INFERENCE: the chapel is at the
  front of the main building, by the main entrance.
- No page describes the chapel (size, date, tabernacle). The site search for "chapel" finds the
  Parent Guide's Campus Ministry page, the schedule, the clubs list and the transportation page
  only. NOT STATED.
- Music: the full directory has no title naming a choir, choral or music-ministry director (nine
  "Visual & Performing Arts" staff, two of them band directors). Who leads music at Mass is NOT
  STATED.

### Gap 6 — Parent spiritual life on menu pages

- 2026-2027 PTO Calendar (/community/parents/pto/pto-calendar): "September … 24 Moms’ Mass",
  "March … 19 Dads Mass", "May … 25 Baccalaureate Mass", and "February 1-5 Catholic Schools Week"
  and "November … 17 Student Dirty Soda bar for Discover Catholic Schools Week".
- PTO Senior Parent Information: "We will also host the end of year senior breakfast and
  baccalaureate mass."
- Internet Safety (/departments/technology/internet-safety): parent documents labeled "Diocese of
  Charlotte Catholic Schools Social Media Best Practice for Parents", "Social Media Apps Document
  from The Diocese of Charlotte Catholic Schools" and "Magisterial Teachings on Youth and Social
  Media". The last quotes Pope Benedict XVI on parents' duty: "Educating children to be
  discriminating in their use of the media is a responsibility of parents, Church, and school."
  (Dated 2022.)
- Capital campaign page: "Learn more about the outcomes that will come as a result of a successful
  campaign, pray for the success of this important effort, and keep an eye out for ways that you
  can be a part of our success."
- A parent prayer group, parent Bible study or parent retreat: none on any menu page. NOT FOUND.

### Gap 7 — Kairos, Confirmation prep, March for Life, pilgrimages

| Term | Site search (browser) | Full-text sweep of all 221 menu pages and linked documents |
|---|---|---|
| Kairos | "0 results" | Absent |
| Confirmation | "3 results": the St. Mark Confirmation Retreat post, Service Hour Opportunities (the same St. Mark retreat), and a staff bio | No school Confirmation preparation. Absent |
| pilgrimage | "1 result": /academics/english ("their own pilgrimages through life", a literature assignment) | No school pilgrimage. Absent |
| March for Life | Phrase search unusable (212 word matches) | Absent |
| Bible study, prayer group | not searched as phrases | Absent |

Confirmed absent on public pages: Kairos, school Confirmation preparation, March for Life,
pilgrimages, Bible study, parent prayer group.

### Gap 9 — Directory (complete list, 140 entries)

- Campus Ministry: "Sarah Jerome | Coordinator of Campus Ministry", "Shawna Best | Assistant to
  Coordinator of Campus Ministry", "Chukwunonso Nnebe-Agumadu | Chaplain" (cannebe-agumadu@rcdoc.org).
- Theology (11): Neil Burke ("Theology, Social Studies"), Monica Friedman, Arnoldo Gbenyon, Zachary
  Goodier, Colton Hage, Brian Kennelly, Brian Mathews, Susan Montague, Matthew Sie, Noe Sifuentes,
  Vann Silvey. Emails as in the first file.
- Philosophy: Brian Dorrian ("Philosophy Department Head"), Daniel Lee ("Philosophy").
- Two people the department pages list carry other titles in the directory: "David Cornwell |
  Titles: English" (on the Theology faculty page) and "Thomas Costa | Titles: Math" (on the
  Philosophy page). See new conflicts.
- Club advisor: the directory lists one "Jeremy Kuhn | Titles: English"; the Clubs page lists
  "Roamin' Catholic … Staff Advisor: Mr. Kuhn". INFERENCE: the same person.

### Gap 10 — Equipped

- The school's own words on /departments/campus-ministry/equipped are the page title, "Equipped",
  and nothing else; the page's meta description is "Equipped - Charlotte Catholic High School".
- The embedded PDF names its publisher: "Copyright © 2018 Covenant Eyes Inc." It is an outside
  publisher's document, not a school source. Further text exists here and is not recorded, by the
  E-for-everyone rule.

### Other new findings

- **MACS Quarterly Calendar** (linked from /calendar), faith entries: "11-12 Eucharistic Congress"
  (September); "TBD 8th Annual Catechetical Conference" (November); "16-20 Discover Catholic Schools
  Week" (November); "25-29 Catholic Schools Week" (January); "10 Ash Wednesday (School in Session)";
  "25-26 Beginning of Easter Triduum - No School" (March); "14 Feast of the Ascension (Holy Day of
  Obligation) – No School" (May); the holy days of Aug 15, Nov 1, Dec 8, Dec 25 and Jan 1 marked
  "(Holy Day of Obligation)"; "21 Diocesan Professional Day – No School" (September) and "12
  Diocesan Professional Day – No School" (February).
- **Capital campaign history**: "Prior to that, in 1994 CCHS launched the “Building Faith through
  Education” campaign to help pay for the construction of a new high school on Highway 51 when CCHS
  relocated from Park Road to the current campus." On diocesan land: "The Diocese sold that land
  several years ago." … "While CCHS did not receive funds directly from that sale, those
  investments have helped the Diocese continue its broader mission and support schools".
- **The Strategic Framework and Recent Accomplishments PDFs** linked from their pages are the same
  text as the embedded copies; both were created Apr 8, 2025 (the embedded copies are dated Apr 16,
  2025).

---

## Method: gap verdicts

1. **Admission and a family's faith — PARTLY.** That non-Catholic students are enrolled is
   CONFIRMED (Handbook). No school page states a faith requirement, a pastor or parish form, or a
   signed faith statement for admission, and the Catholic rate exists only in an image-only MACS
   schedule; every explaining page is on discovermacs.org.
2. **Theology for non-Catholics and late joiners — STILL NOT FOUND ON PUBLIC PAGES.** Partly
   closed side question: seniors choose their two theology courses on the registration worksheet.
3. **Retreat content and fee — STILL NOT FOUND ON PUBLIC PAGES.** The senior-retreat conflict is
   not settled by any page (see Conflict 5).
4. **Peer Ministers and small groups — STILL NOT FOUND ON PUBLIC PAGES.** SASP application —
   PARTLY: an additional application on rolling admission; no faith requirement stated.
5. **The chapel — PARTLY** (location by the main entrance; no description). **Music at Mass —
   STILL NOT FOUND ON PUBLIC PAGES.**
6. **Parent spiritual life — PARTLY.** The PTO calendar lists a Moms' Mass, a Dads Mass and the
   Baccalaureate Mass; there is no parent prayer group, Bible study or parent retreat.
7. **Kairos, Confirmation prep, March for Life, pilgrimages — CLOSED: confirmed absent** by the
   site search and by a full-text sweep of every menu page.
8. **The fourteen conflicts — none settled outright.** Dates of each source are recorded below.
9. **Directory — CLOSED.** All 140 entries read in a browser.
10. **Equipped — CLOSED.** Publisher identified from the PDF's own copyright line; the school's
    page carries only its title.
11. **Remaining inferences — PARTLY.** Sep 24 as the Our Lady of Mercy feast is CONFIRMED; the
    Mar 19 Dads Mass is confirmed by date (PTO calendar) but no page names it a St. Joseph Mass for
    2026-27; the others stay inferences (listed under Corrections).

### The fourteen first-pass conflicts, re-checked against dated sources

1. Vision wording: About Us (undated web page) and the Curriculum Guide (2026-2027, PDF modified
   Nov 12, 2026) say "uphold faith, lead with conviction"; the Handbook (2026-27 rev1, PDF created
   Oct 19, 2026) says "demonstrate faith, lead with hope". Two current documents disagree. Not
   settled.
2. Parish-hour minimum: Handbook (Oct 19, 2026), Student Service Hours (undated) and New Family
   Resources (undated) say 5 a year; the Parent Information Guide's Campus Ministry page (undated;
   its School Information page says the handbook is "to be updated for 26-27 school year", so it
   was written before the current handbook) says 5 and 10. INFERENCE: the Parent Guide is older.
   Not settled by a dated page.
3. Deadline: Handbook (Oct 19, 2026) "April 1st"; Student Service Hours and New Family Resources
   (undated) "March 1st". Not settled.
4. Where hours are logged: Handbook "on Canvas through their respective Theology classes"; Student
   Service Hours "google submission form"; New Family Resources "on Canvas". Not settled.
5. Senior retreat: Parent Involvement ("Updated September 14th, 2026") says overnight; the
   Handbook (Oct 19, 2026) says a school day "returning to school in the evening"; the calendar
   event says 9:00 AM–5:00 PM. The newest document is the Handbook, but the Handbook's "returning
   to school in the evening" fits neither a 5 PM end nor an overnight. Not settled.
6. Confession hours: Parent Guide "two hours per week" (undated) vs the Campus Ministry Schedule
   (undated, four one-hour slots). LEAD support for four slots: The Catholic Daily's weekly
   schedules (Oct–Nov 2026). Not settled on a menu page.
7. All-School Mass time: Schedule page "9:15am" vs every 2026-27 calendar entry "9:22 AM".
   LEAD: The Catholic Daily prints "All School Mass 9:15am". Not settled.
8. Theology course names: now three sets (see new conflict A).
9. Chaplain's name spelling: unchanged.
10. Graduation credits: unchanged (Curriculum Guide Nov 12, 2026 vs Handbook Oct 19, 2026 vs
    Profile Aug 27, 2026; all current).
11. Mustard Seed "Ministries" vs "Communities": unchanged; the FAQ PDF (Sep 15, 2026) uses
    "Communities".
12. Coordinator's title and addresses: unchanged; the directory says "Coordinator of Campus
    Ministry".
13. "William" vs "Vann" Silvey: unchanged; the directory again prints "Vann Silvey".
14. Mass absences for non-Catholic students: still NOT STATED.

### New conflicts

A. **Theology course names, a third set.** The Rising 12th registration worksheet (Feb 2026):
   "Christian Vocations or Catholic Apologetics" and "Catholic Social Teachings or History of the
   Catholic Church". The Curriculum Guide: "Vocations and the Universal Call to Holiness", "The
   Social Doctrine of the Catholic Church", "History of the Church". The Theology page: "Christian
   Vocations: Responding to the Call of Christ", "Catholic Social Doctrine", "History of the
   Catholic Church".
B. **Catholic Schools Week dates.** MACS Quarterly Calendar (linked from /calendar): "25-29
   Catholic Schools Week" (January). Handbook date list and PTO calendar: "Feb 1-5 Catholic Schools
   Week".
C. **Two faculty titles.** Theology faculty page lists Mr. David Cornwell; the directory titles him
   "English". The Philosophy page lists Mr. Thomas Costa; the directory titles him "Math".
D. **The Ascension.** MACS Quarterly Calendar: "14 Feast of the Ascension (Holy Day of Obligation) –
   No School" (May 2027). Neither the school's calendar nor the Handbook's date list carries it.
   A gap between the two calendars rather than a contradiction.

## Corrections to the first-pass file

Each is folded into the first file at the line it corrects, marked "(second pass)".

1. "Any description of the chapel building …" → the chapel is by the main entrance ("near the
   chapel/main entrance area of the school", Transportation page); no description exists.
2. "A 2026-27 calendar entry for the dads' St. Joseph Mass or the Spring Mass and brunch (only the
   Mom's Mass is on the calendar …)" → the PTO calendar lists "19 Dads Mass" (March) and "25
   Baccalaureate Mass" (May); no Spring Mass and brunch is listed.
3. INFERENCE "the five on other weekdays fall on Sep 24 (the day of the Our Lady of Mercy Mom's
   Mass)" → CONFIRMED: "on the Feast Day of Our Lady of Mercy. 9:15 AM Thursday, September 24."
   (calendar pop-up). Mar 19 → PARTLY: a "Dads Mass" is on the PTO calendar that day.
4. "Whether a non-Catholic family may apply … (… INFERENCE)" → CONFIRMED that non-Catholic students
   are enrolled ("While we understand not all our students are Catholic"); admission terms still
   NOT STATED.
5. "How a senior chooses between the paired options" → on the Rising 12th registration worksheet,
   one course each semester, signed by student and parent.
6. "Directory paging: … Staff whose titles carry none of the searched words … were not found" →
   all 140 entries read; no music-ministry title exists; two department pages and the directory
   disagree on two titles.
7. "Equipped … a parent resource from an outside publisher" → the publisher is Covenant Eyes Inc.
   (copyright 2018, per the PDF); the school's page adds no words of its own.
8. "Not on any school page: Kairos, the March for Life, a pilgrimage …" → confirmed by the site's
   own search and a sweep of all 221 menu pages.
9. "Faith across subjects" → the English and Social Studies department pages describe Catholic
   identity and virtue lessons in coursework.
10. Strategic Framework PDFs "created Apr 16, 2025" → the linked copies were created Apr 8, 2025;
    same text.
11. The holy-day and diocesan dates now also come from the MACS Quarterly Calendar linked from
    /calendar, which adds the Eucharistic Congress, a Catechetical Conference, Discover Catholic
    Schools Week, the Easter Triduum days off and the Ascension.
12. Roamin' Catholic advisor "Mr. Kuhn" → INFERENCE: Jeremy Kuhn, English (directory).
13. New conflicts A–D added to the first file's conflict list.

Inferences that stay inferences: the rcdoc.org domain; the Sisters of Mercy tie behind the Mom's
Mass; whether SASP theology replaces the standard sequence; that 10th- and 11th-grade theology is
assigned; that the Parent Guide predates the current Handbook.

## Method

**Provenance.** Claude Code /faith-life second pass (Part B), 2026-11-29. Every page in the site
map was fetched with `curl` and a desktop browser user agent and stripped to text (inline tags
removed without adding spaces). The site's own search box was run in a Chrome tab
(`/search-results?q=<term>`), reading the result count and result list from the page. The
directory's page 2 and 3 were read in the same tab by clicking the page links. PDFs were read with
`pdftotext -layout` after removing zero-width spaces. The Catholic Daily stays a LEAD (a public
email archive on Constant Contact).

**Names.** No student is named in this file. Sources that name a student: /community/alumni/scholarships-awards
(scholarship and award recipients by name: names a student, withheld); the 2025-26 Service Award
recipients post (from the first pass: withheld). The Homecoming Mass celebrant listed on
/community/alumni is an alumnus named with his class year; left out. Adults in adult roles are
named as the school publishes them, with their published school emails only.

**Kept out on purpose.** Personal staff detail (several faculty bios on department pages list
spouses, children by name and home parishes); trip prices and exact travel dates; the counseling
page's relationships presentation (not a faith source, not read for this area); and, by the
E-for-everyone rule, the content of the Equipped PDF.

**LEAD rule.** A page or document reached only from an email, an archive or an unlinked address,
or anything dated, read by eye from an image or found only by search, is a LEAD and is never cited
on a card.

**Quotes re-checked against the raw downloads (second pass).** A script compared every
double-quoted passage of 25 characters or more in this file with the stripped downloads, with all
whitespace removed; the result is below. Key quotes also checked by hand:

1. "Students may exit vehicles when near the chapel/main entrance area of the school." — Transportation page
2. "24 Moms’ Mass", "19 Dads Mass", "25 Baccalaureate Mass" — PTO Calendar
3. "We will also host the end of year senior breakfast and baccalaureate mass." — PTO Senior Parent Information
4. "Theology S1: Christian Vocations or Catholic Apologetics" — Rising 12th worksheet
5. "Catholic Social Teachings or History of the Catholic Church" — Rising 12th worksheet (line-wrapped in the PDF)
6. "25-29 Catholic Schools Week" — MACS Quarterly Calendar
7. "14 Feast of the Ascension (Holy Day of Obligation) – No School" — MACS Quarterly Calendar
8. "Copyright © 2018 Covenant Eyes Inc." — Equipped PDF
9. "We intentionally embed Catholic identity and virtue-based formation into our coursework" — /academics/english
10. "Twelfth-grade Economics classes explore the foundations of Catholic Social Teaching and its relevance to economic life." — /academics/social-studies
11. "Students who are applying to Charlotte Catholic High School and want to be considered for the St. Augustine Scholars Program will make that selection during the application process, and will complete an additional application." — /about-us/st-augustine-scholars-program
12. "Charlotte Catholic has various club offerings from service to sports, games and hobbies, to Catholic worship" — Student Life page
13. "The Diocese sold that land several years ago." — /supportcchs/capital-campaign
14. "Rooted in our mission of forming virtuous servant leaders united in Christ, the Options Program at Charlotte Catholic High School offers a comprehensive Catholic education tailored specifically for students with developmental disabilities." — /departments/options

**Script result (2026-11-29):** 70 quoted segments compared; 47 matched a download
character-for-character (whitespace aside). The 23 that did not are all explained: 11 are the
script pairing a closing quote with the next opening quote; 8 are quotations of the first-pass
file's own wording in the Corrections list; 3 are directory rows read in the browser (name |
title), which are not in the curl downloads; 1 is the bot-check page title seen in the browser.
All 14 key quotes above matched.
