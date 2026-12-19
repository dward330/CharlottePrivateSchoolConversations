# Carmel Christian School — Course Offerings
> Distilled from 2 source document(s) in `source-material/course-offerings/carmel-christian/`. Auto-extracted full text, lightly cleaned. Rebuilt 2026-12-19.
**Documents:** Curriculum Guide, Elementary Curriculum Guide


---

## Curriculum Guide

*Source file: `Carmel Christian - Course Offerings - Curriculum Guide.md`*

# Carmel Christian School — Course Offerings

**Provenance**

- **Compiled by:** Claude Code deep research pass, at Derrick's request (as part of
 `/implement add-carmel-christian`).
- **Date compiled:** 2026-08-16
- **Method:** Web search + direct fetch of Carmel Christian's own published HS curriculum
 pages, the 2026-2027 Graduation Requirements PDF, and the 2025-26 High School Profile
 PDF. The 2026-27 HS Curriculum Guide is a 24-page Calaméo flipbook whose full course
 *descriptions* are JS/token-gated and NOT machine-readable; the course *catalog* (titles
 by department) was recovered char-for-char from the three corroborating sources below.
- **Divisions:** High School (grades 9–12) AND Middle School (grades 6–8), both published
 as named course lists. **Lower School (K–5) is NOT** a named course list — the elementary
 academics pages describe subject *areas* only (Bible, Math, Language Arts, Science, Social
 Studies, Art, Spanish, Computer/STEM, Music, PE; the one grade-specific named item is
 "Chorus (Fifth Grade)"). An ES Calaméo guide exists but its interior did not render;
 public-facing content is subject-level, so there is nothing to transcribe as named LS
 courses.
- **MS correction (2026-08-16):** the first pass reported "HS only, LS/MS not published."
 A focused re-check found the **Middle School DOES publish named courses** (a linked
 2024-2025 MS Curriculum Guide + the on-page list below), fetched verbatim from the MS
 curriculum page. The MS division was added to `courseOfferings.ts` after this correction.

## Source URLs

| Ref | URL | What it covers |
| --- | --- | --- |
| S1 | https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=587939&type=d&pREC_ID=1133088 | HS Curriculum landing — department list, "offers 16 Advanced Placement courses", document links |
| S2 | https://carmelchristian.org/apps/pages/index.jsp?uREC_ID=487133&type=d&pREC_ID=935891 | HS **Course Descriptions** — full course catalog by department, level tags (PW/S/H) |
| S3 | https://www.carmelchristian.org/ourpages/auto/2024/8/28/37308823/HS_Graduation_Requirements_26_27.pdf | 2026-27 Graduation Requirements + 4-year Course Offerings grid |
| S4 | https://drive.google.com/file/d/1WWkiHYPy9PVPCAMgzsNr1yV6TdsovRNE/view | 2025 HS Profile — GPA scale, weighting, AP course list, CEEB code |
| S5 | https://www.calameo.com/read/003203619b939a7cb178b | 2026-27 HS Curriculum Guide flipbook — descriptions NOT extractable (metadata only: 24 pp, published 2026-02-10) |

## Metrics

| Metric | Value | Source |
| --- | --- | --- |
| Grade range | K–12 (this area = High School 9–12) | S4 |
| Divisions with named course lists | 1 (High School only) | — |
| Upper School departments | 9 named: Bible, English, Mathematics, Science, Social Studies, World Languages, Health & Fitness, Arts, Electives (Business & Engineering as elective sub-areas; 11 if counted separately per S1) | S1, S2 |
| Upper School courses catalogued | ~78 distinct titles across all levels | S2, S3, S4 |
| AP courses | 16 ("offers 16 Advanced Placement courses", S1) — **discrepancy:** 2025-26 Profile says "15 AP courses available"; the 26-27 grid adds AP World History → 16. Use 16, flagged. | S1 vs S4 |
| Graduation credits | 27 (Class of 2027+); 26 prior | S3 |
| GPA scale | 4.0; Honors +0.5 quality point, AP +1.0 | S4 |
| Class rank | School does not rank students | S4 |
| CEEB code | 342527 | S4 |
| AP Honor Roll | Platinum distinction; May 2025 145 students took AP exams, 94% scored ≥3 | S1, S4 |

## Course catalog by department (verbatim from S2/S3/S4)

Level tags: PW = Pathways, S = Standard, H = Honors.

**Bible / Biblical Studies (4 credits):** Old Testament · New Testament · Understanding
the Faith & Culture · Understanding the Times.
*(S3's 4-year grid names these differently — Biblical Foundations · Apologetics ·
Introduction to Worldviews · Understanding the Culture — S2 and S3 disagree on Bible
titles; **TO VERIFY** which the 26-27 guide uses.)*

**English (4 credits):** Genres and Themes (PW, S, H) · American Literature (PW, S, H) ·
British Literature (PW, S, H) · World Literature (PW, S, H) · AP English Language &
Composition · AP English Literature & Composition.

**Mathematics (4 credits):** Math 1 (PW) · Math 2 (PW) · Geometry (H) · Algebra II (PW, S,
H) · Math 4 (Algebra III & Trigonometry) (PW) · Honors Precalculus · AP Precalculus ·
Probability & Statistics (S, H) · AP Calculus AB · AP Statistics.

**Science (3 or 4 credits):** Biology (S, H) · Honors Biology · Chemistry (S, H) · Honors
Chemistry · Human Anatomy & Physiology (S, H) · Conceptual Physics · Honors Physics ·
Forensics · Intro to Engineering & Robotics · Honors Engineering II · AP Biology · AP
Environmental Science.

**Social Studies (3 or 4 credits):** World History (S, H) · US Government & Economics (S,
H) · US History (S, H) · Cultural Geography · Psychology/Sociology · Personal Finance · AP
US Government & Politics · AP US History · AP Human Geography · AP Psychology · AP World
History.

**World Languages (2 credits, same language):** Spanish I · Spanish II (S, H) · Spanish III
(S, H) · Honors Spanish IV · AP Spanish (Language & Culture) · World Language (Online).

**Health & Fitness / PE (1 credit):** Health · Physical Education · Ladies Athletic
Conditioning · Team Sports · Weight Training.

**Arts / Fine Arts (1 credit):** Art I / Studio Art I · Art II / Studio Art II · Honors Art
III / Studio Art III · Honors Art IV / Studio Art IV · AP 2-D Art & Design · Symphonic Band
· IGNITE Praise Band · Choir · Theatrical Studies · Honors Acting Studio · Digital
Photography I · Digital Photography II · Media & Journalism I · Media & Journalism II ·
Yearbook.

**Business Electives:** Entrepreneurship and Marketing · Finance and Business Ethics.

**General Electives / Personal Development (3–4 credits):** Christian Leadership Practicum ·
Educational Internship · Public Speaking and Debate · Science and Faith · Personal Finance.

**AP Capstone:** AP Seminar · AP Research.

## AP courses (the 16, verbatim from S4 list + S3 grid)

AP Biology · AP Calculus AB · AP English Language & Composition · AP English Literature &
Composition · AP Environmental Science · AP Human Geography · AP Precalculus · AP
Psychology · AP Research · AP Seminar · AP Spanish Language & Culture · AP Statistics · AP
Studio Art 2-D · AP United States History · AP World History · AP US Government & Politics.
*(S4 lists 15; S1 says 16; AP US Gov appears in S2's list — **TO VERIFY** the exact 16.)*

## Graduation requirements (S3/S4, verbatim)

Total **27 credits** (Class of 2027+): Biblical Studies 4 · English 4 · Mathematics 4 ·
Science 3 or 4 · Social Studies 3 or 4 · World Language 2 (same language) · Electives 4 ·
Arts 1 · Health & PE 1 (must take a 4th credit of either Science or Social Studies). Plus:
Mission Trip and Impact Week each year, 20 service hours/year, NC state competency score.

## Weighting (S4, verbatim)

GPA on a 4.0 scale. Standard = 4/3/2/1/0; Honors (weighted) = 4.5/3.5/2.5/1/0; AP
(weighted) = 5/4/3/1/0. Grading scale A 90–100 / B 80–89 / C 70–79 / D 60–69 / F ≤59.

## Middle School catalog (grades 6–8, verbatim)

Source: **MS Curriculum page** `https://carmelchristian.org/apps/pages/index.jsp?uREC_ID=487132&type=d&pREC_ID=935888`
(linked "2024-2025 MS Curriculum Guide" Calaméo at `https://www.calameo.com/read/00320361962a97fb5020d`).
Spelling preserved exactly as published — note "Spanish 1-A" (Arabic 1) but "Spanish I-B"
(Roman I).

**Bible:** Sixth Grade · Seventh Grade · Eighth Grade (grade-level Bible; no distinct titles).

**Language Arts:** Sixth / Seventh / Eighth Grade · Honors Level Courses (6-8) · Advanced
Seminar Courses through CCS Pathways (6-8).

**Math:** Math 6 · Math 6 Honors · Math 7 · Pre-Algebra · Pre-Algebra Honors · Algebra I
Honors · Advanced Seminar Courses through CCS Pathways (6-8).

**Spanish:** Foundational Spanish (6th) · Spanish 1-A (7th) · Spanish I-B (8th).

**Science:** Earth Science (6th) · Life Science (7th) · Physical Science (8th).

**Social Studies:** World Studies I: Development of Civilizations (6th) · World Studies II:
Modern Era (7th) · North Carolina and American History (8th).

**Physical Activity Electives:** Physical Education (6-8) · Pilates (7-8).

**Arts Electives — Visual:** Art Foundations (6th) · Middle School Art (7-8) · Digital
Photography (6-8). **Music:** Carmel Christian Choir (6-8) · Middle School Band (6-8) ·
Ignite Praise Band (7-8). **Theatre:** Beginning Theatre (6th) · Theatre Arts (7-8) · Dance
Foundations (6-8) · Studio Theatre (7-8).

**Core Content Semester-Long Electives:** Life Skills (6th) · News and Media Production
(6th) · Sports Science (6th) · Problem Solvers (6-8) · Study Hall (6-8) · STEM (7-8) · Food
Traveler (7-8) · Creative Writing (7-8) · Christian Leadership (7-8) · Exploring Design
Technology (7-8).

## De-duplication rule

Where a subject appears at Standard + Honors + AP (Biology → Honors Biology → AP Biology;
Precalculus → Honors Precalculus → AP Precalculus; Spanish II → Honors Spanish II),
transcribe as **three distinct titles** — that is how the school lists them (separate named
courses at separate levels), and how a rich school like Providence Day is catalogued. Do
not collapse. The level tag is the differentiator.

## Dual enrollment

"Dual-enrollment elective offerings across various content areas." The 2026-27 guide names two
partners for juniors and seniors: **Grand Canyon University and Liberty University** (do not cite
CPCC — it appears only as a faculty credential).

## Flags

- **NOT PUBLISHED:** LS/MS named course lists.
- **RESOLVED 2026-11-22:** the Calaméo guide was read on screen. Its list is under Method and
 supersedes the high school titles recovered from S2/S3/S4. It settles the Bible titles, prints
 16 AP courses, and lists AP US Government & Politics.

## Method

### Re-verification 2026-11-22 (plan consistency5, read in Chrome at the user's request)

https://www.calameo.com/read/003203619b939a7cb178b : "2026-2027 High School Course Description
Guide", 24 pages, every page read on screen in the user's Chrome at the user's request (the user
identified it as the latest). Nothing was downloaded. This supersedes the NOT EXTRACTABLE flag and
the Bible-title TO VERIFY above.

- The guide prints **one** "Honors Biology" and **one** "Honors Chemistry" (CAR-T8: we list each twice).
- Counted one entry per level: **92 entries, 69 distinct titles, 16 AP courses, 9 departments.** A grid name
 with level bullets counts as Standard plus those levels, as the headings show for Math 2, Algebra II,
 Biology and the other paired courses. Geometry is in the grid only, with an Honors bullet. Math 1 and
 Math 4 each carry a Pathways bullet. Those three are the only judgment in the count.
- Personal Finance is printed under both Social Studies and Business, and is counted once.
- Dual enrollment, juniors and seniors: "an agreement with two Christian Universities, Grand Canyon
 University and Liberty University" (the NOT PUBLISHED partner flag above is superseded).
- AP courses are marked "Fee required." Every course but AP 2-D Art & Design was read for
 the exam line: each says students are required to take the exam in May.
 AP 2-D Art & Design requires a portfolio instead.
- Not in this guide, though in our list: Old Testament, New Testament, Understanding the Faith & Culture,
 Understanding the Times, Honors Precalculus, Psychology/Sociology, standard Spanish III, high school
 Choir, Digital Photography II, Media & Journalism I and II, Finance and Business Ethics, Christian
 Leadership Practicum, Science and Faith. Also absent: Creative Writing, Technical Theater.

| department | entries | courses (P = Pathways, S = Standard, H = Honors) |
|---|---|---|
| Bible | 4 | Biblical Foundations · Apologetics · Introduction to Worldviews · Understanding the Culture |
| English | 14 | Genres and Themes (P,S,H) · American Literature (P,S,H) · British Literature (P,S,H) · World Literature (P,S,H) · AP English Language & Composition · AP English Literature & Composition |
| Mathematics | 17 | Math 1 (P,S) · Math 2 (P,S,H) · Geometry (S,H) · Algebra II (P,S,H) · Math 4 [Algebra III & Trigonometry] (P,S) · Probability & Statistics (S,H) · AP Precalculus · AP Calculus AB · AP Statistics |
| Science | 13 | Biology (S,H) · Chemistry (S,H) · Forensics · Human Anatomy & Physiology (S,H) · Conceptual Physics · Honors Physics · Intro to Engineering & Robotics · Honors Engineering II · AP Biology · AP Environmental Science |
| Social Studies | 13 | World History (S,H) · US Government & Economics (S,H) · US History (S,H) · AP World History: Modern · AP US Government & Politics · AP US History · Cultural Geography · AP Human Geography · AP Psychology · Personal Finance |
| World Languages | 7 | Spanish I · Spanish II (S,H) · Honors Spanish III · Honors Spanish IV · AP Spanish · World Language (Online) |
| Health & Fitness | 3 | Health and Physical Education · Team Sports and Weight Training (Men) · Team Sports and Athletic Conditioning (Women) |
| Arts | 12 | Art I · Art II · Honors Art III · Honors Art IV · Wired for Wonder: A Creative Arts Journey · AP 2-D Art & Design · Symphonic Band · Ignite Praise Band · Theatrical Studies · Honors Acting Studio · Digital Photography I · Yearbook |
| Electives | 9 | AP Seminar · AP Research · Entrepreneurship and Marketing · Business Capstone · Educational Internship · Public Speaking and Debate · Computer Science & AI · World Missions: History, Culture, and Future Impact · Honors Christian Thought |

### Re-verification 2026-12-06 (plan consistency7, implement)

Read in the user's Chrome (scripted fetches to carmelchristian.org are refused; user-approved for
CAR-W1). The 2026–27 MS Electives guide PDF
(https://www.carmelchristian.org/ourpages/auto/2026/5/11/61488797/2026-2027%20MS%20Electives%20Course%20Guide2.pdf)
renders in Chrome's viewer without a text layer, so its live HTML page was read instead, which the
standing rule prefers anyway:

https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=587932&type=d ("Electives - Middle
School", linking "the 2026-2027 Middle School Electives in a chart format"), verbatim:

- Page lead: "A variety of Middle School electives are offered for each grade level. One Arts course
 is required in Middle School."
- ARTS: ART FOUNDATIONS (6th grade) · MIDDLE SCHOOL ART ( 7th & 8th grades) · MIDDLE SCHOOL BAND (6th,
 7th & 8th grades - NO AUDITION REQUIRED - (pre-year instrument fittings for beginners) · IGNITE THE
 SOUND (6th grade - NO AUDITION REQUIRED) · IGNITE PRAISE BAND (7th & 8th grades - AUDITION REQUIRED) ·
 CARMEL CHRISTIAN CHOIR (6th, 7th and 8th grades - NO AUDITION REQUIRED) · BEGINNING THEATRE (6th grade
 - NO AUDITION REQUIRED) · THEATRE ARTS (7th & 8th grades - NO AUDITION REQUIRED) · MUSICAL THEATRE
 (6th, 7th, & 8th grade - NO AUDITION REQUIRED) · STUDIO THEATRE (7th & 8th grades - NO AUDITION
 REQUIRED)
- PHYSICAL ACTIVITY: PHYSICAL EDUCATION (6th, 7th, & 8th grades — PE UNIFORM REQUIRED*)
- CORE CONTENT (Semester Long): FOUNDATIONAL SPANISH (6th grade) · NEWS AND MEDIA PRODUCTION (6th
 grade) · LEARNING CAD THROUGH TINKERCAD (6th grade) · STEM - COMPUTER SCIENCE FOR INNOVATORS AND
 THINKERS (6th grade) · STEM - EXPLORING DESIGN TECHNOLOGY (7th & 8th grades) · CODING (6th, 7th & 8th
 grades) · CHRISTIAN LEADERSHIP (6th & 7th grades) · YOUNG MEN - BIBLE STUDY (8th grade) · YOUNG
 LADIES - BIBLE STUDY (8th grade) · NEWSPAPER (7th & 8th grades) · STEM - SCIENCE OF TECHNOLOGY (7th
 grade) · STEM - MEDICAL DETECTIVES (8th grade) · STUDY HALL (6th, 7th, & 8th grades)

Against the 2024–25 list the card carried: Pilates, Digital Photography, Dance Foundations, Life
Skills, Sports Science, Problem Solvers, the generic STEM row, Food Traveler and Creative Writing
are no longer offered; Ignite the Sound, Musical Theatre, Learning CAD through Tinkercad, STEM -
Computer Science for Innovators and Thinkers, Coding, the two Bible Study sections, Newspaper, STEM -
Science of Technology and STEM - Medical Detectives are new. Foundational Spanish stays in the
Spanish department, where the card already lists it.

https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=587938&type=d ("Curriculum - Middle
School") now prints only "COUGAR COMMUNITY TIME (6th grade-REQUIRED)" and a link to the course book,
so the academic core (Bible, Language Arts, Math, Spanish, Science, Social Studies) stays on the
2024–25 guide.

### Re-verification 2026-12-19 (plan carmelrefresh): the 2027–28 guide

Read in the user's Claude in Chrome at the user's request. The user decided (2026-12-19) that
the card moves to the 2027–28 guide, because the school's live pages now link only that year.

**What the High School Curriculum page links now**
(https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=587939&type=d&termREC_ID=&pREC_ID=1133088):
"Click here to view or print the high school course descriptions in a book format for the
2027-2028 school year", which links https://www.calameo.com/read/0032036193f3204704d93. It also
links "2027-2028 Graduation Requirements"
(https://www.carmelchristian.org/ourpages/auto/2024/8/28/37308823/HS_Graduation_Requirements_27-28.pdf,
text layer, created 2026-12-10) and the 2026 High School Profile. The page text still says "Carmel
Christian School offers 16 Advanced Placement courses and dual-enrollment elective offerings".

- S3 above (`HS_Graduation_Requirements_26_27.pdf`) now returns **404**.
- S5 above (the 2026–27 flipbook, `003203619b939a7cb178b`) still answers 200 but is no longer
 linked from the school's pages.

**The guide:** Calaméo title "27 28 HS Course Description", cover "2027-2028 high school COURSE
DESCRIPTION GUIDE", 24 pages, page assets in a folder dated 2026-12-11. Its page images return
403 to a script, so every page was read on screen (zoomed). Footers read "CCS HIGH SCHOOL 2027
-2028 | Course Description Guide", except the Portrait of a Graduate page and the back cover,
which still say 2026-2027 (reused pages).

**Graduation requirements (pages 3 and the PDF):** 27 credits: Biblical Studies 4, English 4,
Mathematics 4, Science 3 or 4, Social Studies 3 or 4, World Language 2 ("at least 2 credits of
the same world language"), Electives 4, Arts 1, Health & PE 1; "Students must take a fourth
credit of either Science or Social Studies." Other: "Mission Trip (local, stateside or abroad)",
"Impact Week (each year that you attend CCS)", "20 service hours (per year that you attend CCS)",
"Competency score per NC state requirement". Unchanged from 2026–27.

**Course list, one entry per level, counted the consistency5 way** (a grid name with level
bullets counts as Standard plus those levels; Pathways bullets count):

| department | entries | courses (P = Pathways, S = Standard, H = Honors) |
|---|---|---|
| Bible | 4 | Biblical Foundations · Apologetics · Introduction to Worldviews · Understanding the Culture |
| English | 14 | Genres and Themes (P,S,H) · American Literature (P,S,H) · British Literature (P,S,H) · World Literature (P,S,H) · AP Language & Composition · AP Literature & Composition |
| Mathematics | 15 | Math 1 (P,S) · Math 2 (P,S,H) · Math 3 (P,S,H) · Math 4 (P,S) · Probability & Statistics (S,H) · AP Precalculus · AP Calculus AB · AP Statistics |
| Science | 13 | Biology (S,H) · Chemistry (S,H) · Forensics · Human Anatomy & Physiology (S,H) · Conceptual Physics · Honors Physics · Intro to Engineering · Honors Engineering II · AP Biology · AP Environmental Science |
| Social Studies | 14 | World History (S,H) · AP World History: Modern · US Government & Economics (S,H) · AP US Government & Politics · US History (S,H) · AP US History · Cultural Geography · AP Human Geography · AP Psychology · Personal Finance (S,H) |
| World Languages | 6 | Spanish I · Spanish II (S,H) · Honors Spanish III · AP Spanish · World Language (Online) |
| Health & Fitness | 3 | Health and Physical Education · Team Sports and Weight Training (Men) · Team Sports and Athletic Conditioning (Women) |
| Arts | 12 | Art I · Art II · Honors Art III · Honors Art IV · Arts Appreciation: Wired for Wonder · AP 2-D Art & Design · Symphonic Band · Ignite Praise Band · Theatrical Studies · Honors Acting Studio · Digital Photography I · Yearbook |
| Electives | 9 | AP Seminar · AP Research · Entrepreneurship and Marketing · Honors Business Capstone · Educational Internship · Public Speaking and Debate · Computer Science & AI · World Missions: History, Culture, and Future Impact · Honors Christian Thought |

**Totals: 90 entries (was 92), 16 AP courses (unchanged), 9 departments (unchanged).** Distinct
titles: recount in `/implement` by the same rule as the 69 of 2026–27.

**Against the 2026–27 guide:**

- Math: **Geometry (S,H) and Algebra II (P,S,H) are gone.** The sequence is now Math 1 → Math 2 →
 Math 3 → Math 4. Math 3 is new ("the integrated study of algebraic concepts … polynomial and
 rational expressions, logarithms and inverse functions, trigonometry, geometry, and
 statistics"), with Pathways and Honors ("Honors Math 3 … continues the study of Integrated
 Math 3 topics"). Math 4 is no longer titled "[Algebra III & Trigonometry]". Math 2 now reads
 "Math 2 builds upon the foundation of Math 1 … It integrates Algebra, Geometry, and
 Statistics". Net −2.
- Social Studies: **Honors Personal Finance is new**. Net +1. Personal Finance now sits under
 Social Studies only (2026–27 also printed it under Business).
- World Languages: **Honors Spanish IV is gone**. Net −1. The grid marks Honors Spanish III
 "(Optional)" for juniors; freshmen may take Honors Spanish II after "a written and an oral
 assessment".
- Renamed: "Intro to Engineering & Robotics" → **"Intro to Engineering"** ("design and
 engineering … 3D computer modeling and produce precise 3D printed prototypes"); "Wired for
 Wonder: A Creative Arts Journey" → **"Arts Appreciation: Wired for Wonder"**; "Business
 Capstone" → **"Honors Business Capstone"** (it runs the "Cougar Investment Fund"; prerequisite
 Personal Finance or Entrepreneurship/Marketing).
- Alternating years: Forensics and Intro to Engineering: "NOTE: This course will be offered
 alternating years." The grid stars both and italicizes AP US History in the senior column.
- "Engineering courses can count only as a fourth science." Conceptual Physics, Honors Physics
 and Intro to Engineering require Math 2; Honors Engineering II requires AP Precalculus ("May
 be taken concurrently").
- AP courses: each says "All students are required to take the … exam in May" and "Fee
 required", except AP 2-D Art & Design (portfolio). AP Seminar and AP Research: "This is an
 elective course and does not count as an English credit requirement." "Students who complete
 both AP Seminar and AP Research and meet additional requirements are eligible for the AP
 Capstone Diploma from the College Board."
- Placement into Honors or AP "is contingent upon the following criteria: assessment data,
 grades, level of current course, and teacher recommendation" (each department).
- Arts notes: Ignite Praise Band "Audition required"; Honors Acting Studio "Audition required",
 prerequisite Theatrical Studies, with mandatory "Summer Camp Week, Windy Gap, NCTC/SETC
 Festivals and the Wingate Shakespeare Recitation Competition"; Yearbook "Application
 Required"; Digital Photography I needs "a Canon Mirrorless or a Canon DSLR camera".
- World Language (Online): "French, German, Latin, Mandarin, and American Sign Language".
- **Dual enrollment** (page 22): "Dual Enrollment is a CCS program that allows eligible junior and
 senior students to enroll in college-level courses while also receiving high school academic
 credit. CCS achieves this through an agreement with two Christian Universities, Grand Canyon
 University and Liberty University. This program expands our elective course offerings in areas
 such as: Digital Art, Business, Christian Studies, Criminal Justice, Education, Medical Field,
 and Technology." The subject areas are new.
- Bible, English, Science (other than the rename), Health & Fitness and Arts (other than the
 rename) are unchanged.

**Profile cross-check:** the 2026–27 High School Profile's course columns still print the
2026–27 math titles (Math 1, Math 2, Algebra II, Math IV), Spanish I/II and Honors Spanish
II/III/IV. It predates the 2027–28 guide and does not override it.


---

## Elementary Curriculum Guide

*Source file: `Carmel Christian - Course Offerings - Elementary Curriculum Guide.md`*

# Carmel Christian School — Course Offerings — Elementary Curriculum Guide

**Provenance**

- **Compiled by:** Claude Code, from the school's own PDF supplied by Derrick during the
 `/implement add-carmel-christian` review (2026-08-16).
- **Source document:** "Carmel Christian School — 2026-2027 Elementary School Course
 Description Guide" (cover dated 2026-2027; running footer reads "2025-2026 Elementary
 School Curriculum Guide"). 12 pp. Provided directly by the user as a PDF.
- **Scope:** Kindergarten through Grade 5, by subject, plus a "Special Areas (All Grades)"
 section. The guide describes each subject per grade with real curriculum prose — more
 than the subject-area labels the public elementary web pages carry, which is why the
 first pass (web-only) reported LS as "subject areas only." This guide upgrades that to a
 named, describable Lower School course list.

## Metrics

| Metric | Value |
| --- | --- |
| Grade range | Kindergarten – Grade 5 |
| Core subjects | Bible, Math, Language Arts, Science, Social Studies (each K–5) |
| Special Areas (all grades) | Art, Spanish, Media/Technology, Music, Physical Education, STEM |
| Curricula named | Orton-Gillingham (phonics), Science of Reading, Accelerated Reader (from Gr 1), Analytical Grammar (Gr 5), Singapore-style hands-on math, Dash robots / Lego / 3D printing (STEM) |

## Core curriculum (K–5, from the guide)

**Bible (K–5):** Who God is through Creation and the Old/New Testament and Christ; Bible
study skills and Christian living; vocabulary, biblical truths, character traits, workbook
review. Weekly scripture memorization and chapel reinforce a biblical worldview across all
content areas. (Grade emphases build: K Creation/OT/NT → Gr 3 doctrine & the Holy Spirit →
Gr 4 the structure of the Bible, study tools, the Church, the Trinity.)

**Math (K–5):** Foundational number sense in K (counting to 20, shapes, addition/subtraction
within 10) building through Gr 5 fraction operations, volume, customary/metric measurement,
decimal place value, geometry and coordinate planes. Visual models and hands-on activities
throughout; word-problem reasoning emphasized. Teachers differentiate above the core.

**Language Arts (K–5):** A multisensory literacy block rooted in the Science of Reading,
using Orton-Gillingham phonics methods. Strands: Phonemic Awareness, Phonics/Morphology
(Greek & Latin roots by Gr 4), Decoding, Reading (guided reading + genres; Accelerated
Reader placement from Gr 1), Grammar (Analytical Grammar by Gr 5), Composition, and
Handwriting (manuscript K, cursive introduced Gr 2).

**Science (K–5):** Inquiry-based, hands-on study of God's creation. Concepts by grade span
Life/Physical/Earth & Space Science (K–2) → Water & Climate, Motion & Matter, Structures of
Life (Gr 3) → soils/rocks/landforms, energy, environments (Gr 4) → earth & sun, mixtures &
solutions, living systems (Gr 5).

**Social Studies (K–5):** Civics, culture, economics, geography, maps and history from a
biblical worldview. Progression: community/thematic units (K) → US history Native Americans
to Plymouth (Gr 1) → democracy & resources (Gr 2) → communities/government (Gr 3) → North
Carolina history through Reconstruction (Gr 4) → early American history 1400s–1880s (Gr 5).

## Special Areas (All Grades, from the guide)

- **Art** — foundational construction skills (painting, drawing, cutting, collage); elements
 of art, art vocabulary, self-assessment; biblical integration of creativity.
- **Spanish** — complex language concepts via songs/games/literature/art/technology across
 the three modes of communication (interpretive, interpersonal, presentational).
- **Media/Technology** — digital resources, Google Classroom/Chrome, basic keyboarding and
 coding, taught with the Media Specialist and Technology Specialist.
- **Music** — music literacy, response and relevance as worship; elements of music; playing
 hand drums, kazoos, boomwhackers; interdisciplinary connections.
- **Physical Education** — spatial awareness, games, fitness challenges, fine/large motor
 concepts, teamwork and personal/social responsibility.
- **STEM** — the STEM Lab: engineering builds, Dash-robot coding, codable Lego kits, 3D
 printer designs; often tied to the classroom science curriculum.

## Notes

- The elementary guide describes subjects **by grade**, not as distinctly-titled courses
 (e.g. "Math" per grade, not "Math 6"), which is normal for K–5. In the app this renders
 as subject rows tagged K–5 (the same shape Providence Day's Lower School uses), with the
 guide's descriptions.
- "Portrait of a CCS Graduate" (Relational, Prepared, Responsible, Gospel-Driven,
 Passionate) is mission framing, not a course — not ingested as a course.


---

## Sources referenced across these documents

- https://carmelchristian.org/apps/pages/index.jsp?uREC_ID=487132&type=d&pREC_ID=935888`
- https://carmelchristian.org/apps/pages/index.jsp?uREC_ID=487133&type=d&pREC_ID=935891
- https://drive.google.com/file/d/1WWkiHYPy9PVPCAMgzsNr1yV6TdsovRNE/view
- https://www.calameo.com/read/0032036193f3204704d93
- https://www.calameo.com/read/00320361962a97fb5020d`
- https://www.calameo.com/read/003203619b939a7cb178b
- https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=587932&type=d
- https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=587938&type=d
- https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=587939&type=d&pREC_ID=1133088
- https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=587939&type=d&termREC_ID=&pREC_ID=1133088
- https://www.carmelchristian.org/ourpages/auto/2024/8/28/37308823/HS_Graduation_Requirements_26_27.pdf
- https://www.carmelchristian.org/ourpages/auto/2024/8/28/37308823/HS_Graduation_Requirements_27-28.pdf
- https://www.carmelchristian.org/ourpages/auto/2026/5/11/61488797/2026-2027%20MS%20Electives%20Course%20Guide2.pdf
