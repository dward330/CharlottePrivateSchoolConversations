---
name: addschoolglancegds
title: Add Gaston Day School to School at a Glance (four tiles, five cards) and fix Sports' facilities card, English first
status: implemented
phases: 2
created: 2026-12-23
branch: feat/addschoolglancegds
prs: [629]
---

# Add Gaston Day School to School at a Glance

## Goal

Give Gaston Day's page the School at a Glance section ten schools already have: four stat tiles
and all five cards. It is the area's eleventh school. In the same PR, Gaston Day's Sports
facilities card stops printing a third-party acreage and names the venues on the school's own
campus map (user decision, 2026-12-23). It works when the section renders on
`/school/gaston-day/` between the Welcome Video and Latest News, every figure matches its cited
page, the areas that restate a fact agree, and all nine prose locales carry it.

## Context

- **The area is built; a new school is data only.** Registry, types and overlay loader:
  `src/data/schoolGlance.ts` (`SCHOOL_GLANCE_CARDS`, `GlanceIcon`, `GlanceWord`, `PROGRAMS`,
  `glanceCardIsWide`). One file per school in `src/data/schoolGlance/<slug>.ts`; rules in
  `src/data/schoolGlance/README.md`. Placement, contents lists, scroll boxes (more than six
  entries), the two-up layout and the NOT STATED legend are built in. With five cards the count
  is odd, so History spans the last row.
- **Mirror `src/data/schoolGlance/davidson-day.ts`**, a reviewed school with a Form 990 and a
  profile PDF: header comment, `src()` helper, source constants, `PROFILE` and `TAX` sources,
  card shapes, `verify` style. Read `.claude/plans/addschoolglancedd.md` and
  `.claude/plans/addschoolglancehg.md` (*Implementation notes* in both) for the step mechanics.
- **Research record** (2026-12-23, uncommitted):
  `source-material/school-at-a-glance/gaston-day/Gaston Day School - School at a Glance - Official Site Research.md`.
  Sources G1–G20 with URLs, every quote, *User decisions*, *Stated two ways*, *Not found*,
  *LEADs*, *Kept out on purpose*, and a same-day *Re-verification*. **Every printed figure must
  trace to it.** The G-numbers below refer to its Sources table.
- **How to read the sources.** gastonday.org is WordPress and reads in Claude in Chrome with
  `get_page_text`; accordions need `textContent`. Same-site pages can be `fetch()`ed from an open
  gastonday.org tab and parsed with `DOMParser`; the site's search endpoint is
  `/wp-json/wp/v2/search`. The **Fast Facts page (G2) is images with no text or alt**: read the
  figures from the images (file names in the record). The strategic plan site
  future.gastonday.org has Elementor counters whose markup shows "1": read
  `.elementor-counter-number`'s `data-to-value`. The 2024–25 Annual Report (G17) is a Yumpu
  flipbook read page by page in the reader (answer its cookie banner "Reject all"). The profile
  (G18) and campus map (G19) are text PDFs: `curl` then `pdftotext -layout`; SHA-1s are in the
  record. The extension cuts each returned string at 1,000 characters and blocks results holding
  `?`, `=` or `&`. A ProPublica 990 schedule redirects to `pp-990-rendered.s3.us-east-1.amazonaws.com`
  (ProPublica's own render host); read it there.
- **Form 990** (G20): Gaston Day School Inc, Gastonia, EIN 56-6076613, tax year 2024 (July 1,
  2024 – June 30, 2025), ObjectId 202621279349302087, submitted 2026-05-07. Endowment
  $9,873,819 (Schedule D, Part V, line 1g); net assets $35,080,935 (Part I, line 22). The site
  publishes neither.
- **Facts other areas already print** (checked 2026-12-23), each a dependent to register:
  - **College Support** (`src/data/collegeSupportPrograms/gaston-day.ts`): "a 510-student
    school" (~line 640); 35 seniors in the caseload tile and text (~lines 497, 571, 771); the
    Cognia/SACS CASI, NCAIS, SAIS, NAIS, NACAC and ACCIS list (~lines 566, 659); Peter Gangemi.
    Its Ask item at ~line 777 names the third-party 466 and 448: not this plan's business.
  - **The Arts** (`src/data/artsPrograms/gaston-day.ts` ~line 297): the 550-seat arts center is
    "larger than the school’s entire enrollment" (true at 510).
  - **Sports** (`src/data/sportsPrograms/gaston-day.ts`, `facilities`, ~lines 349–396): today
    prints "A 60-acre campus" (headline) and "60 acres in Gastonia" (Campus venue), cited to
    Private School Review (~line 394), and says the school "publishes no facility inventory"
    (subhead), "Athletics venues … Not published" (venue) and "publishes no venue list"
    (`careNote`). The Arts-center venue says it is "The one campus venue the school describes in
    detail". Step 5 fixes all of these. The Sports research records hold no acreage; the 60 acres
    lives only in the TS file. Lulu Brase is "Athletic Director" there.
  - **After School** (~line 77) and **Summer** (~line 398) name "Julie Dellibovi"; the directory
    (G4) says "Julieann". The Lower School page (G5) says "Julie".
  - **Financial Aid & Tuition**'s research (`src/content/financial-aid-tuition/gaston-day.json`
    and its source record, line ~100) carries Private School Review's "Endowment: $8.5 million"
    and "Campus: 60 acres". It renders on no page (ProseContent renders on no school page).
- **Translation of values.** `WORDED_VALUES` in `scripts/i18n_fields.mjs` (~line 1111) translates
  a tile value only when it is one whole word, and a Glance cell value when it has two letters in
  a row. All four tiles are bare figures. Cell values `Preschool–12`, `5 counties` and
  `25,000 square feet` are promoted (translator moves the word, keeps the figure); `10M` is not
  (one letter), so it renders `10M` in every locale, as the school prints it.
- **Off Compare** (`COMPARE_DEFERRED_TOPICS`), so no Compare cells. Counted in the `/add-school`
  area floor; run `npm run coverage:floor` before and after.

## Decisions

- **GO** (`/school-at-a-glance`, 2026-12-23): tiles 4/4; 5 of 5 cards hold published figures (the
  bar was 3, 60% of Hickory Grove's four cards, rounded up).
- **User decision 1 (2026-12-23, "Profile, dated"):** the tiles and cells print the 2025–2026
  profile's 510 students, 8:1 and 68 full-time faculty, each dated, matching College Support's
  510. The ratio cell's text also says the Fast Facts page shows 10:1, because that gap matters to
  a parent. The Fast Facts "500 approximate" and the Welcome page's "approximately 500 students
  and 65 full and part-time faculty and staff" go in `verify` notes. (This overrides the usual
  live-page-wins rule for these three figures; say so in the header comment.)
- **User decision 2 (2026-12-23, "Fix it in this plan"):** Sports drops the Private School Review
  acreage and its source, and names the venues on the school's own campus map (G19). Glance's
  Campus cell is NOT STATED for size, so the two cards agree.
- **Tiles: `510` · `8:1` · `1967` · `15`.** No re-enrollment rate or alumni count is published,
  so the fill-ins are the founding year, then average class size.
- **"Students per faculty member" for 8:1** (the profile says "Student/Faculty Ratio"), and the
  cell text names the Fast Facts' 10:1 "students per teacher".
- **"Julie Dellibovi"**, matching her own division page (G5) and the After School and Summer
  cards; a `verify` note records the directory's "Julieann".
- **The 10M is its own cell, not the campaign's total.** The Progress page (G15) prints "Raised
  for new academic spaces 10M" with no "$" and no tie to the campaign's total, so the cell's title
  is the school's own label and its value `10M` char-for-char. No campaign goal is published; no
  NOT STATED cell for it (an administrative gap, like an accreditation date).
- **The campaign is a History entry and a Finances note**, not a cell: it has no figure of its
  own. Its History entry links G11.
- **No count is made from a list.** The directory is a staff list, not a faculty count; the
  campus map lists places, not "N buildings".
- **The vision is left out**: the school's only wording has a typo ("will be a Recognized as") and
  a paraphrase would add little to the mission.
- **Revenue and expenses recorded, not printed** (as for Davidson Day); liabilities never printed
  (no-debt rule); the 990's board size, employees and volunteers not printed (non-financial).
- **Left out** (record's *Kept out on purpose*): comparisons ("area's leading", "Gaston County's
  highest", "top half of the nation's", "finest independent day school in the Southeastern U.S."),
  student and graduate names, staff phones and emails, donor names, the AP pass rate and college
  rates, tuition and the 26% tuition assistance, teams and titles, arts awards, service hours, the
  Progress page's "500 students impacted".
- **Financial Aid's unrendered $8.5 million and 60 acres are not corrected here**: they show on no
  page. A `verify` note on Finances records that the 990's $9,873,819 is the figure.
- **Colors `#00263f` / `#c8a058`**: the navy and gold `src/data/brands.ts` sampled from the
  school's wordmark (its comment says so). Gaston Day has no other section with a two-color pair.
  Check the gold's legibility in both themes in Step 8.
- **Plan name `addschoolglancegds`** (user, 2026-12-23).

## Approvals needed

None. The area's design and its standing approval for any school's data points are from
2026-12-14, no new shape needs a drawing, the Sports fix is existing-card data (no new card,
venue type or layout), and both of the user's decisions are recorded above.

## Source material

- The research record above: new, **uncommitted**. Step 3 commits and ingests it.
- Step 5 adds a dated *Campus venues* section to
  `source-material/sports/gaston-day/Gaston Day School - Sports - Program and Championship Ledger 2026.md`,
  and Step 3's ingest runs for `sports` too.

## Out of scope

- Compare rows; any component, CSS or chrome-key change.
- Every other Gaston Day card beyond the Sports facilities card, including College Support's Ask
  item about third-party enrollment and Financial Aid's unrendered research text.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancegds`.

2. **Re-read the live pages (the `/implement` freshness rule).** In Claude in Chrome, re-open G2
   (the image files are unchanged), G3, G4, G5, G9, G10, G11, G13, G14, G15 (counters) and G17's
   page 5 ("Annual Fund Numbers"); re-download G18 and G19 and compare SHA-1s. A moved figure:
   tell the user the old value, the new one and the URL before writing it. If the school has
   posted a 2026–27 profile, stop and ask: decision 1 chose the 2025–26 one. Add
   `### Re-verification <date> (plan addschoolglancegds, implement)` under the record's `## Method`.

3. **Commit and ingest the records.** After Step 5's Sports record edit (do Step 5's record part
   first, or ingest twice). `git status --short`, stage both records by explicit path, then run the
   `ingest-source-material` skill for topic `school-at-a-glance` (school `gaston-day`) and topic
   `sports` (school `gaston-day`). It writes `src/content/school-at-a-glance/gaston-day.json`,
   refreshes `src/content/sports/gaston-day.json`, the docs notes under `.claude/docs/`, and updates
   `src/data/schools.json` and `.claude/docs/INDEX.md`. Restore other schools' notes that changed
   only their rebuild date, and put `schools.json` back in HEAD's order if a two-topic ingest
   reorders it (the "two-topic ingest reorders the manifest" lesson). `npm run check:metrics`: no
   new unmatched subtopic (a pre-existing Charlotte Christian finding may remain; see plan
   `addschoolglancehg`'s notes).

4. **Write `src/data/schoolGlance/gaston-day.ts`**, exporting `gastonDay: SchoolGlanceProgram`,
   shaped like `davidson-day.ts`.
   - **Header comment:** what was read and how (Chrome, 2026-12-23; Fast Facts are images; the
     plan site's counters; the Yumpu annual report; the two PDFs; the 990 on ProPublica), the
     record's path; **user decision 1** (profile figures, dated, over the live pages' older
     figures); what is left out (*Decisions*); the restated facts and their areas (registered in
     `scripts/data_dependents.json`); the colors' origin.
   - **Source constants** (`const BASE = 'https://www.gastonday.org'`, `src(label, path)` giving
     `gastonday.org — <label>`): HOME `/` (G1), FAST_FACTS `/fast-facts/` (G2), WELCOME `/welcome/`
     (G3), DIRECTORY `/faculty-directory/` (G4), LOWER `/early-lower-school/` (G5), MIDDLE
     `/middle-school/` (G6), UPPER `/upper-school/` (G7), SHANGDE `/shangde/` (G9), SUPPORT
     `/support/` (G10), CAMPAIGN `/capital-campaign/` (G11), COUNSELING `/collegecounseling/`
     (links the profile). Plan-site sources with full URLs and labels
     `future.gastonday.org — <label>`: PLAN_HOME (G12), LETTERS (G13), PLAN `/strategic-plan/`
     (G14), PROGRESS `/progress/` (G15). PROFILE = G18's URL, "Academic Profile 2025-2026 (PDF,
     linked from College Counseling)"; MAP = G19's URL, "Campus Map, September 2025 (PDF)";
     ANNUAL_REPORT = G17's URL, "2024–2025 Annual Report (flipbook, linked from Support)"; TAX =
     `https://projects.propublica.org/nonprofits/organizations/566076613/202621279349302087/full`,
     "Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)".
   - **`colors: { brand: '#00263f', gold: '#c8a058' }`**.
   - **`stats`** (exactly four, in this order):
     - `{ value: '510', label: 'students enrolled', note: 'preschool through grade 12, in 2025–26' }`
     - `{ value: '8:1', label: 'students per faculty member', note: 'from the school’s 2025–26 profile' }`
     - `{ value: '1967', label: 'year founded', note: 'opened in Belmont, North Carolina' }`
     - `{ value: '15', label: 'average class size', note: 'students in a typical class' }`
   - **`size`** (Students & Campus). Headline: "Gaston Day enrolls 510 students, from preschool
     through grade 12, on one campus in Gastonia. It has 8 students per faculty member, and its
     average class has 15." Cells, in this order:
     1. `users` "Students enrolled" `510` — "Preschool through grade 12, from the school’s
        2025–26 profile." [PROFILE; dependent: College Support, The Arts]
     2. `users` "Students in each division" NOT STATED — "The school does not publish enrollment
        for each division."
     3. `users` "Seniors, Class of 2026" `35` — "From the 2025–26 profile." [PROFILE; dependent:
        College Support]
     4. `chart` "Students per faculty member" `8:1` — "From the 2025–26 profile. The school’s Fast
        Facts page shows 10:1 students per teacher. Neither is the same as class size."
        [PROFILE, FAST_FACTS]
     5. `monitor` "Average class size" `15` — "From the school’s Fast Facts page." [FAST_FACTS]
     6. `users` "Grades served" `Preschool–12` — "Ages 3 to 18. The Lower School runs through
        grade 4, the Middle School grades 5–8 and the Upper School grades 9–12." [FAST_FACTS,
        LOWER, MIDDLE, UPPER]
     7. `pin` "Where families live" `5 counties` — "Gaston, Mecklenburg, Lincoln, Cleveland and
        York." [WELCOME, PROFILE]
     8. `pin` "Campus" NOT STATED — "One campus at 2001 Gaston Day School Rd. in Gastonia. The
        school does not give its size." [MAP]
     9. `pin` "Rankin Hall" `25,000 square feet` — "The Upper School’s building since fall 2025,
        with 13 classrooms and a lecture hall." [ANNUAL_REPORT, CAMPAIGN]
     10. `refresh` "Re-enrollment rate" NOT STATED — "The school does not publish how many
         students return each year."
     11. `users` "Alumni" NOT STATED — "The school does not publish how many graduates it has."

     `note`: `{ strong: 'On campus.', text: 'The school’s campus map names the William S. Henry
     Family Academic Building, Rankin Hall, the Kimbrell Learning Center, the Pamela Kimbrell
     Warlick Visual & Performing Arts Center, and the James Heyward Henry Student Activity Center
     with its gym and dining hall.' }`

     Sources: PROFILE, COUNSELING, FAST_FACTS, WELCOME, LOWER, MIDDLE, UPPER, MAP, ANNUAL_REPORT,
     CAMPAIGN. `verify`:
     - "Enrollment, ratio and faculty are from the 2025–26 profile (user, 2026-12-23: “Profile, dated”). The Fast Facts page’s images (2016 and 2019 uploads) say “500 approximate” and 10:1; the Welcome page says “approximately 500 students”."
     - "Campus size: the school’s pages give none. Private School Review’s 60 acres is third-party and was removed from Sports in the same plan (user, 2026-12-23)."
     - "Rankin Hall: the 2024–25 annual report (published 2025-09-19) says “This fall, Gaston Day School proudly opened Rankin Hall”; the capital campaign page gives the same 25,000 square feet and 13 classrooms."
     - "The Class of 2026’s 35 and the 510 are also printed by College Support; the Arts card says its 550-seat center is larger than the enrollment."
   - **`faculty`** (The Faculty). Headline: "Gaston Day has 68 full-time faculty members. The school
     does not say how many hold advanced degrees." Cells:
     1. `users` "Full-time faculty" `68` — "From the school’s 2025–26 profile." [PROFILE]
     2. `cap` "Advanced degrees" NOT STATED — "The school does not give the share of teachers with
        an advanced degree."
     3. `clock` "How long teachers stay" NOT STATED — "The school does not give average tenure or
        years of experience."

     `note`: `{ strong: 'Investing in teachers.', text: 'The school’s strategic plan commits to
     competitive pay and benefits, innovation grants and more professional development for its
     teachers.' }` Sources: PROFILE, COUNSELING, PLAN. `verify`:
     - "The Welcome page says “65 full and part-time faculty and staff” with no year; the 2025–26 profile’s 68 full-time faculty is printed (user, 2026-12-23)."
     - "The faculty directory is a staff list, not a count the school publishes; no count was made from it."
   - **`governance`** (Accreditation & Leadership). Headline: "Cognia accredits Gaston Day. Davidson
     R. Hobson is Head of School, and LeeAnn Harris chairs the Board of Trustees." One group, these
     11 entries in order:
     1. `accredited` "Cognia" — "An accrediting body for schools. The school’s profile names its
        commission for the Southern Association of Colleges and Schools (SACS CASI)." [PROFILE,
        WELCOME; dependent: College Support]
     2. `member` "Associations" — "NAIS, SAIS, NCAIS, NACAC and ACCIS, as listed in the 2025–26
        profile." [PROFILE, WELCOME; dependent: College Support]
     3. `member` "North Carolina Department of Education" — "The school says the department
        approves it." [WELCOME]
     4. `head` "Davidson R. Hobson, Head of School" — "The Middle School page names him as its
        contact." [WELCOME, PROFILE, MIDDLE]
     5. `leader` "Division leaders" — "Julie Dellibovi is Head of Lower School. Carolyn Senter is
        Head of Upper School and Director of International Programs. Jenny Uible is Middle School
        Coordinator and Dean of Students." [LOWER, UPPER, DIRECTORY]
     6. `leader` "Leadership team" — "Vann Noblett, Director of Finance and Operations · Kevin
        Napp, Director of Admissions · David Ibsen, Director of Development · Lulu Brase, Director
        of Athletics · Peter Gangemi, Director of College Counseling · Ben Tipton, Director of
        Campus Operations · James Buie, Director of Security." [DIRECTORY]
     7. `board` "Board of Trustees" — "LeeAnn Harris chairs the board." [LETTERS, ANNUAL_REPORT]
     8. `mission` "The school’s mission" — "“To educate our students and prepare them for academic
        success and responsible, productive lives.”" [WELCOME, PROFILE]
     9. `mission` "Community values" — "Integrity; Excellence; Curiosity and Creativity; Service
        and Generosity; Responsibility and Self-Discipline; Confidence and Courage; and Respect for
        Self and Others." [WELCOME]
     10. `mission` "Core beliefs" — "Student Centered, Teaching Excellence, Challenging and Relevant
         Curriculum, and a Safe and Nurturing Community." [WELCOME]
     11. `plan` "Lead the Way", `href` PLAN — "The school’s strategic plan. Its four priorities
         are the school’s identity, the academic and student experience, an engaged community, and
         financial sustainability." [PLAN_HOME, PLAN]

     11 entries, so the card scrolls. Sources: PROFILE, COUNSELING, WELCOME, DIRECTORY, LOWER,
     MIDDLE, UPPER, LETTERS, ANNUAL_REPORT, PLAN_HOME, PLAN. `verify`:
     - "The Welcome page says “accredited by the Southern Association of Colleges and Schools”; the profile names Cognia’s SACS CASI. The same accreditor under its current name."
     - "The Head of School’s start date is not published."
     - "The directory spells the Head of Lower School “Julieann Dellibovi”; her Lower School page, After School and Summer say “Julie”."
     - "The site publishes no trustee list. The Form 990 reports 12 voting board members; not printed (the 990 is evidence for finances only)."
     - "The vision (“Gaston Day will be a Recognized as a Leading Independent School…”) is left out."
     - "College Support also prints the accreditor and memberships, and names Peter Gangemi."
   - **`finances`** (The School’s Finances). Headline: "Gaston Day’s endowment was $9,873,819 on
     June 30, 2025, from its federal tax filing. Its school fund raised $265,224 in 2024–25."
     Cells:
     1. `bank` "Endowment" `$9,873,819` — "An endowment is money the school invests and draws on each
        year. This was its balance on June 30, 2025, from its federal tax filing (Form 990)." [TAX]
     2. `bank` "Net assets" `$35,080,935` — "What the school owns minus what it owes, on June 30,
        2025, from the same filing." [TAX]
     3. `heart` "Gaston Day School Fund", `href` SUPPORT.url, `$265,224` — "Gifts in 2024–25 to the
        school’s yearly fund, which pays for daily costs that tuition does not cover." [ANNUAL_REPORT,
        SUPPORT]
     4. `heart` "Unrestricted gifts" `$250,215` — "The part of that fund the school can spend where
        the need is greatest." [ANNUAL_REPORT, SUPPORT]
     5. `users` "Giving by faculty, staff and trustees" `100%` — "Every faculty and staff member
        and every trustee gave to the fund in 2024–25." [ANNUAL_REPORT]
     6. `bars` "Raised for new academic spaces", `href` PROGRESS.url, `10M` — "As the school’s
        strategic plan site prints it." [PROGRESS]

     `note`: `{ strong: 'Together We Build Tomorrow.', text: 'The school’s 2025 capital campaign
     pays for the Upper School building, shared spaces such as the Quad and the Library, and the
     endowment.' }` Sources: TAX, SUPPORT, ANNUAL_REPORT, PROGRESS, CAMPAIGN. `verify`:
     - "Form 990 for July 2024 – June 2025 (TY 2024), submitted 2026-05-07, ObjectId 202621279349302087, EIN 56-6076613; read on ProPublica 2026-12-23. Endowment: Schedule D, Part V, line 1g, column (a). Net assets: Part I, line 22 ($33,729,244 at the start)."
     - "Total liabilities ($7,837,920, Part I line 21) are left out on purpose: the user’s no-debt rule (2026-12-16)."
     - "Revenue ($12,247,016) and expenses ($11,878,676), Part I lines 12 and 18, are recorded in the research, not printed."
     - "The 2024–25 fund also lists Athletic Club ($7,083) and Theater Guild ($7,925) gifts; not printed. The fund was formerly called the Annual Fund (Support page)."
     - "10M: the Progress page’s counter, “Raised for new academic spaces”, suffix M, no $ printed. The campaign’s goal and total are not published."
     - "Financial Aid & Tuition’s unrendered research text quotes Private School Review’s “Endowment: $8.5 million”; the 990’s $9,873,819 is the school’s own figure."
   - **`history`** (History). Headline: "Gaston Day opened in Belmont in 1967 with 131 students.
     Rankin Hall, its first new building in nearly 20 years, opened in fall 2025." Entries:
     1. `{ year: '1967' }` "Gaston Day opens", `href` WELCOME.url — "In Belmont, North Carolina,
        with 131 students in grades 1 through 9. J.B. “Bill” Davis is its headmaster."
     2. `{ year: '2019' }` "Gaston Day School Shanghai Shangde", `href` SHANGDE.url — "A joint
        program with Shanghai Shangde Experimental School in China begins in February. It teaches a
        US high school curriculum."
     3. `{ year: '2024–25' }` "A strategic plan begins" — "Parents, students, alumni and faculty
        share their views through surveys and focus groups." [ANNUAL_REPORT, LETTERS]
     4. `{ year: '2025' }` "Together We Build Tomorrow", `href` CAMPAIGN.url — "The school’s
        capital campaign begins." [CAMPAIGN, ANNUAL_REPORT]
     5. `{ year: '2025' }` "Rankin Hall opens" — "In the fall, the Upper School moves into its new
        building, the first on campus in nearly 20 years. It is named for Dr. Richard Rankin, a
        former long-time Head of School." [ANNUAL_REPORT]
     6. `{ year: '2025–26' }` "New Lower School classrooms" — "Three new classrooms open." [PROGRESS]
     7. `{ year: '2026–27' }` "Larger Middle School classrooms" — "Four classrooms are expanded."
        [PROGRESS]

     7 entries, so it scrolls. Sources: WELCOME, SHANGDE, ANNUAL_REPORT, LETTERS, CAMPAIGN, PROGRESS,
     HOME. `verify`:
     - "When the school moved from Belmont to Gastonia, Dr. Rankin’s years and the other past heads are not published."
     - "The 2024–25 report: “we launched a strategic planning process”; the plan site’s letters: “Over the past year our strategic planning process brought together voices…”."
     - "Campaign: the page is headed “2025 Capital Campaign”; the 2024–25 report says its official launch is “this fall” (2025)."
     - "The Welcome page’s “enrollment continues to top 500 students” is undated and not used."

5. **Fix Sports' facilities card** (`src/data/sportsPrograms/gaston-day.ts`, `facilities`):
   - Add `const MAP = 'https://www.gastonday.org/wp-content/uploads/2025/09/MAP-Flyers.pdf'` beside
     the other constants.
   - `headline`: "A campus in Gastonia supporting 19 sports, with the athletics department run by a
     single named director." (keep "19 sports" exactly; `check:consistency` reads it).
   - `subhead`: "The school’s campus map names its gym and fields, but the school describes none of
     them."
   - `venues`, in this order:
     1. "Campus" — "In Gastonia, serving a five-county draw — Gaston, Lincoln, Cleveland,
        Mecklenburg and York."
     2. "James Heyward Henry Student Activity Center" — "Holds the gym and the dining hall,
        according to the school’s campus map."
     3. "Fields" — "The Pharr Athletic Field, Quad Field, Henry Field and the Francis H. Henry
        Baseball Field, from the campus map."
     4. "Spartan Field House" — "Named on the campus map."
     5. "Pamela Kimbrell Warlick Visual & Performing Arts Center" — "550 seats, modern lighting and
        sound, and a professional dance studio. It serves the arts rather than athletics, and is
        covered on the Arts cards." (drop "The one campus venue the school describes in detail").
     6. "Pool and other venues" — "Not published. Home swim and wrestling arrangements are
        unstated."
   - `careNote`: "This card is short because Gaston Day names its venues but does not describe
     them. The one document that would, the Athletic Handbook, is mentioned on the school’s
     athletics site, but not in a form this page can show." Keep the rest of the care list.
   - `sources`: replace the Private School Review line with
     `{ label: 'gastonday.org — Campus Map, September 2025 (PDF: venue names)', url: MAP }`.
   - Grep the file and `src/data/**` for any other "60 acres", "60-acre" or "no facility
     inventory" on Gaston Day's rendered cards; fix any found the same way.
   - Add `### Campus venues (2026-12-23, plan addschoolglancegds)` to
     `source-material/sports/gaston-day/Gaston Day School - Sports - Program and Championship Ledger 2026.md`:
     the map's URL and SHA-1 (from the Glance record), the six athletic places quoted, and that
     the 60 acres (Private School Review, third-party) was removed (user, 2026-12-23).

6. **Register the school.**
   - `src/data/schoolGlance.ts`: import `gastonDay` from `./schoolGlance/gaston-day.ts`, add
     `'gaston-day': gastonDay` to `PROGRAMS` (alphabetical, after `'davidson-day'`), and name the
     school and plan in the comment above `PROGRAMS`.
   - `src/data/schoolGlance/README.md`: add the school to the intro ("…, and Gaston Day School on
     <date> (plan `addschoolglancegds`), likewise"), and to *Rules* its dependents (College
     Support's 510, 35 seniors, accreditor and memberships; The Arts' "larger than the school's
     entire enrollment"; Sports' venues, with no acreage), and that its enrollment, ratio and
     faculty come from its 2025–26 profile over older live-page figures (user, 2026-12-23).
   - `src/data/newContent.ts`, under *School at a Glance* after Hickory Grove's line (~line 76):
     `{ kind: 'area', school: 'gaston-day', area: 'school-at-a-glance', addedOn: '<UTC merge date>' }, // plan addschoolglancegds`.
     Set the real UTC merge day before merging.

7. **Dependents and schema.**
   - Re-grep Gaston Day's other cards (`src/data/*/gaston-day.ts`, `src/data/financialAidReports.ts`,
     `src/data/metricValues.ts`, `src/data/courseOfferings.ts`) for `510`, `35`, `68`, `8:1`,
     `10:1`, `1967`, `Rankin`, `Hobson`, `Senter`, `Shangde`, `265,224`, `9,873,819`; register any
     restatement found.
   - `scripts/data_dependents.json`: in the `school-at-a-glance` entry, widen the College Support
     review item (Gaston Day: 510, the Class of 2026's 35, the Cognia/SACS CASI accreditor and the
     NAIS, SAIS, NCAIS, NACAC and ACCIS memberships), the Sports item (Gaston Day: the
     campus-map venues, and no acreage) and the Arts item (Gaston Day: the arts center "larger than
     the school's entire enrollment"). Widen the reverse mentions in the `college-support`,
     `sports` and `the-arts` entries the same way, citing plan `addschoolglancegds`.
   - `scripts/gen_data_schema.mjs`: extend the area's dependents paragraph (~line 1076, after
     Hickory Grove's group) with Gaston Day's, and that its enrollment, ratio and faculty come from
     its 2025–26 profile, dated (user, 2026-12-23). Then `npm run schema` and `npm run check:schema`.
   - `.claude/docs/DATA-SCHEMA.md` must show the school in §1 and every data point first carried
     here: Students in each division, Seniors, Class of 2026, Where families live (existing label:
     reuse), Rankin Hall, Alumni, Full-time faculty, the North Carolina Department of Education
     entry, Community values, Core beliefs, Lead the Way, Unrestricted gifts, Giving by faculty,
     staff and trustees, Raised for new academic spaces, and the 2019, 2024–25, 2025–26 and 2026–27
     History entries. If one is missing, fix the generator, never the doc.
   - `npm run dependents` prints the widened items; `node --test scripts/notify_dependents.test.mjs`.
   - `npm run coverage:floor` before and after: Gaston Day gains one area; the printed bar should
     not move.

8. **Checks and browser.**
   - `npx tsc -b`; `npm run build`; `npm run check:plain` (0 flagged in the new file and the Sports
     edits); `npm run check:spelling`; `npm run check:consistency`, then `-- --report` (no new
     conflict on 510, 35, 68, 19 sports); `npm run check:newcontent`; `npm run check:cardlink`
     (Sports' venue names are not card names, so it should pass unchanged).
   - **Student-name check** on the data file, the ingested JSON, the docs notes, both records and
     the schema doc: no student or graduate is named. Do not repeat a name to report it.
   - **Installed Chrome, headless** (never wait on `networkidle`), from
     `npm run build && npx vite preview`, every card open, at 1280 light, 1280 dark and 390:
     section order Welcome Video → School at a Glance → Latest News; tiles `510`, `8:1`, `1967`,
     `15`; five cards, two-up when closed with History wide; NOT STATED chips 4 / 2 / 0 / 0 / 0
     with the legend on the first two cards only; Accreditation & Leadership under "11 entries" and
     History under "7 entries" in scroll boxes; every `href` right; the gold `#c8a058` legible in
     both themes; no `verify` text; 0 horizontal overflow; `#school-at-a-glance/history` lands and
     opens; the NEW flag shows on the area. On the Sports section: the facilities card shows the
     six venues, no "60", and the Campus Map source.
   - `npm run audit:mobile` at default scope, logged to a file (it may widen to a full sweep by
     itself because `newContent.ts` has no scope rule).

9. **Commit** explicit paths only, after `git status --short`.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

If that review finds a bug, check whether `DATA-SCHEMA.md` needs a rule for it, and say so
either way.

### Phase 2 — Every other locale

Only after the user confirms the English. Overlay prose only, two topics, `school-at-a-glance`
(Gaston Day's new units) and `sports` (the facilities card's changed units), for every locale in
`PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar. No chrome key changes.
Mechanism: `.claude/docs/prose-translation-architecture.md`.

1. **Splice, never re-extract:**
   `node scripts/i18n_splice_work.mjs --lang <code> --topic school-at-a-glance` (expect 0 dropped,
   only Gaston Day's units added) and `--topic sports` (expect only the facilities card's changed
   and added units; the removed 60-acre units drop).
2. **Translate** per the *School at a Glance* sections of `src/data/overlays/NOTES.md`.
   - Figures char-for-char: `510`, `35`, `8:1`, `10:1`, `15`, `68`, `1967`, `131`, `2019`,
     `2025`, `2024–25`, `2025–26`, `2026–27`, `$9,873,819`, `$35,080,935`, `$265,224`,
     `$250,215`, `100%`, `10M`, `25,000`, `13`, `20`, `3`, `4`, `550`, `19`. In `5 counties` and
     `25,000 square feet` translate the word only (Davidson Day's `38,000 square feet` is the
     precedent). `Preschool–12` follows each locale's rendering of another school's grade span.
   - Keep in English: Gaston Day, every building and field name, Rankin Hall, Shanghai Shangde,
     Cognia, SACS CASI, NAIS, SAIS, NCAIS, NACAC, ACCIS, Together We Build Tomorrow, Lead the Way,
     Gaston Day School Fund, the county names, every person's name, the address.
   - Sports: edit each locale's existing facilities translations minimally (the plan
     `addschoolglancecc` precedent); the new venue rows translate fully.
   - Area names use that locale's `topics.<slug>`. Never add a bidi mark to data. Parallel
     translators each get their own scratch folder.
3. **Build** `node scripts/i18n_build_overlay.mjs --topic school-at-a-glance --lang <code>` and
   `--topic sports`.
4. **NOTES.md:** a dated *Gaston Day added* paragraph under School at a Glance (unit count, keeps,
   the untranslated `10M`, any catch), and a line under Sports for the facilities change.
5. **Design project** (slug `61c27c59-5840-4642-8db0-3a225d662262`): `list_files` first; if it
   fails, stop and ask the user to reconnect the Claude artifacts connector. Re-capture *Home*
   (area counts move) and the *School at a Glance Section* page, plus a Gaston Day school page if
   one exists (`design:capture` → `publish_files` → `design:verify`, per
   `.claude/docs/design-sync.md`). Update `design-sync.md`'s School at a Glance coverage paragraph
   to eleven schools and the table's *Held by* counts.
6. **Commit, push, PR, flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| The Glance research record; `src/content/school-at-a-glance/gaston-day.json`; `src/data/schools.json`; `.claude/docs/school-at-a-glance/**`; `.claude/docs/INDEX.md` | new, then ingested |
| The Sports ledger record; `src/content/sports/gaston-day.json`; `.claude/docs/sports/**` | Campus venues section, re-ingested |
| `src/data/schoolGlance/gaston-day.ts` | new |
| `src/data/sportsPrograms/gaston-day.ts` | facilities card fix |
| `src/data/schoolGlance.ts`, `src/data/schoolGlance/README.md`, `src/data/newContent.ts` | registration |
| `scripts/data_dependents.json`, `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | dependents, regenerated schema |
| `src/data/overlays/school-at-a-glance.<lang>.json`, `sports.<lang>.json` and their work files, `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |

## Verification

### Phase 1 — English

- [ ] Step 2's pages re-read and recorded; no 2026–27 profile posted (or the user asked)
- [ ] `npx tsc -b` and `npm run build` pass (every chained gate)
- [ ] `check:metrics`, `check:plain`, `check:spelling`, `check:consistency`, `check:newcontent`, `check:cardlink` clean
- [ ] `DATA-SCHEMA.md` lists the school and every new data point
- [ ] Student-name check clean
- [ ] Browser check, every item in Step 8, Sports facilities included
- [ ] `audit:mobile` passes; `coverage:floor` before and after recorded

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `python3 scripts/check_figures.py --topic school-at-a-glance` and `--topic sports`; `npm run check:sepdrift -- --lang <code>`; `npm run check:digits` reviewed
- [ ] `npm run i18n:leaks -- --lang <code>`: only documented keeps
- [ ] `check_work_integrity.mjs` clean; hand spot-check in es and hi
- [ ] Chrome with every card open: es, hi, fa at 1280; fa and ar at 390; `8:1`, `2024–25` and the money figures in order in RTL; Sports facilities translated; no English sentence left
- [ ] `audit:daterender`, `audit:moneyrender` and `audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| The school posts a 2026–27 profile before the build | Step 2 checks and asks; decision 1 named the 2025–26 one |
| A parent reads 8:1 and 10:1 as a contradiction | The cell names both and their pages; the tile says "from the school's 2025–26 profile" |
| `10M` reads oddly or trips a money check | It is the school's own label and value; `check:moneytext` handles `$` only; Phase 2 keeps it as is |
| A graduate's name leaks from the annual report's alumni spotlight | The record withholds it; Step 8's name check |
| The Sports re-splice drops units other than the facilities card | Expect only facilities stamps to move; `check:live` must be green |
| A later re-check adds the 60 acres back | The Sports record's section, the Glance `verify` note and the README record the decision |

## Open questions

- None blocking. The user's two decisions of 2026-12-23 are recorded above.

## Implementation notes

**Phase 1 built 2026-12-23**, in the window that wrote the plan (the user ran `/implement`
there). Differences from the plan:

- **The Students & Campus note is three sentences, not one** (review pass 1, finding #3). The
  plan's single 40-word sentence failed the plain-language hook (over 30 words, grade 18). The
  shipped note: "The school’s campus map names the William S. Henry Family Academic Building,
  Rankin Hall and the Kimbrell Learning Center. It also names the Pamela Kimbrell Warlick
  Visual & Performing Arts Center. The James Heyward Henry Student Activity Center holds the gym
  and the dining hall." A draft that said classes "meet in" those buildings was rejected: the
  map names places and says nothing about what happens in them.
- **Sports' careNote says "athletic venues"** (finding #4): the plan's "names its venues but
  does not describe them" contradicted the arts-center row above it, which the card does
  describe.
- **Sports' "Athletic Director" became "Director of Athletics"** (finding #5, outside the plan's
  original scope, user-approved 2026-12-23): the care row label, the two Academic Profile source
  labels and the header comment, matching the profile, the directory and the Glance card.
  Phase 2 re-splices that label with the facilities units. `check:live` does not flag it: the old
  label's stamp (`e3e4c54b`) is shared with other schools' "Athletic Director" roles, so it still
  resolves, while the new label has no entry yet and renders English until Phase 2 adds one.
- **The research record gained two things** (findings #1 and #2): the Head of School letter's
  sentence behind the History line "surveys and focus groups" (G17, page 3), and a second
  re-verification that re-opened the annual report's pages 3, 5 and 6–7, which Step 2's first
  pass had skipped. Every figure was unchanged; the content JSON was re-ingested.
- **`check:live` is red in Phase 1, as expected.** It names exactly the Sports facilities
  stamps this plan changed (`10c1b3fd`, `643d095a`, `038a61f0`, `9d4d522c`, `4d3ff496`,
  `8c25ff75`) in all nine locales; Phase 2 re-splices them. Every gate after it in the build
  chain was run on its own and passed (`check:chrome`, `check:runtime`, `check:moneytext`,
  `check:dates`, `check:spans`, `check:news`, `check:photos`, `check:cardlink`,
  `check:newcontent`), and every gate before it passed inside the build (`check:schema`,
  `check:spelling` 0, `check:consistency`). Same precedent as `addschoolglancecc` and
  `addschoolglancedd`.
- **`check:metrics` exits 1 on findings already on `main`:** the Charlotte Christian "Podcast
  Episode 33 Saleh Athletic Center" subtopic, and two Gaston Day records that are not ingested by
  design (`admissions/_compare/` and the news-board record). No new unmatched subtopic.
- **Ingest:** other schools' notes that changed only their rebuild date were restored, and
  `schools.json` was put back in HEAD's order (the two-topic ingest had reordered it), leaving
  only Gaston Day's two new entries.
- **Coverage floor:** Gaston Day 9/13 → 10/13 areas; the bar did not move (34/46, 10/13).
- **Browser check** (installed Chrome, headless, from `vite preview`, every card open, 1280
  light, 1280 dark, 390): Welcome Video (y 432) → School at a Glance (y 1138) → Latest News
  (y 1709); tiles `510`, `8:1`, `1967`, `15`; five cards two-up with History wide; NOT STATED
  chips 4 / 2 / 0 / 0 / 0 with the legend on the first two cards only; "11 entries" and "7
  entries" scroll captions; every `href` right; the gold legible in both themes; no `verify`
  text; 0 overflow at every width; `#school-at-a-glance/history` lands and opens; NEW on the
  area chip and cards. Sports: six venues, no "60", the Campus Map in its sources.
- **Mobile audit** widened to a full sweep by itself (`newContent.ts` has no scope rule): no
  broken card and no page overflow at any width.
- **Before merging:** set the `newContent.ts` entry's `addedOn` to the real UTC merge date (it
  reads 2026-12-23 now).

### Adversarial review 2026-12-23

Commit reviewed: `89cc1dfa`. Page dumps were made for passes 1 and 2 (the change touches `src/`);
pass 3's fixes changed no rendered text, so it had none.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (full) | 5 | 5 | 0 | 5 | 0 |
| 2 (pass-1 fixes, `89cc1dfa..3882fb1d`) | 2 | 2 | 0 | 2 | 0 |
| 3 (pass-2 fixes, `3882fb1d..826c280b`) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: nothing was fixed or changed after pass 3 | | | | |

- Pass 1 #1 (R1, reported must-fix, set to should-fix): History's "surveys and focus groups" had no quote in the research record — **fixed** (the annual report's page-3 sentence is quoted; the printed line was right).
- Pass 1 #2 (R2, should-fix): Step 2 skipped the annual report — **fixed** (pages 3, 5 and 6–7 re-read and recorded; nothing changed).
- Pass 1 #3 (R3, minor): the campus note's three-sentence split had no Implementation note — **fixed**.
- Pass 1 #4 (R4, minor): Sports' careNote said the school "does not describe" its venues, beside the described arts center — **fixed** ("athletic venues").
- Pass 1 #5 (R5, minor, outside the original scope): "Athletic Director" on Sports against "Director of Athletics" on the Glance card — **fixed** (user-approved).
- Pass 2 #1 (R1, minor): the History verify note did not quote the page-3 sentence — **fixed**.
- Pass 2 #2 (R2, minor): the Sports research record still said "Athletic Director" — **fixed** (re-ingested).
- Pass 3: no findings.

Fixed, not re-reviewed: none. Open: none.

### Phase 2 built 2026-12-23

The user approved the English (2026-12-23) and Phase 2 ran in the same window.

- **Splice:** School at a Glance 1033 kept, 70 added, 0 dropped per locale; Sports 9 added, the 6
  old facilities units dropped. "Director of Athletics" was already shipped for other schools'
  coaching roles, so it needed no translator. Nine translators, one per locale in its own scratch
  folder, applied centrally by stamp after a figure and bidi-mark scan (711 units).
- **Fixed after the translators:** es, it, hi and ar gave the division leaders feminine titles
  inferred from first names; each was recast as a function, with no gender. Recorded in NOTES.md.
- **Checks:** build green (`check:live` now green, `check:runtime` all nine, `check:dates`,
  `check:moneytext`); `check_figures.py` (both topics) and `check:sepdrift` clean in all nine;
  `check:digits` 711 units, 0 to review; `check:fr`, `check:fa`, `check:hi`, `check:bidi`,
  `check:spans` pass; `check_work_integrity.mjs` counts only the splice growth. `i18n:leaks` flags one
  Glance unit, the "Gaston Day School Fund" title (five locales keep it bare, four gloss it): a keep.
- **Browser:** real Chrome, headless, every card open: es, hi, fa, fr, te, it at 1280; fa, ar, bn, ht
  at 390. Five cards, tiles `510`, `8:1`, `1967`, `15`, translated NOT STATED chips, no verify text,
  0 overflow, figures in order in RTL.
- **Audits** (full sweeps by themselves, `newContent.ts` has no scope rule): `audit:daterender`,
  `audit:mobile` and `audit:rtlpunct` pass. `audit:moneyrender` reports 2 figures in es and fr on
  Charlotte Catholic's page ("CADY $1,000 Senior Scholarship"), in no file this branch touches:
  already on `main`, out of scope.
- **Known leak, out of scope:** Sports venue `name` is a skipped field, so the generic labels
  "Fields" and "Pool and other venues" on the Facilities card render English in every locale, like
  "Campus" there and Charlotte Latin's "Playing fields". Fixing it means rewording the approved
  English or promoting the field; suggested as a follow-up.
- **Design project:** *Home* re-captured at `0c63a2ad` (19,764 bytes) and verified byte for byte
  (version `1798061906-01ad`). The *School at a Glance Section* page is captured from Country Day and
  unchanged; the project has no Gaston Day page. `design-sync.md` updated to eleven schools.
- **`newContent.ts`:** `addedOn` is the merge day, 2026-12-23 (UTC).
