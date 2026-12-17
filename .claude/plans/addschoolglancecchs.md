---
name: addschoolglancecchs
title: Add Charlotte Catholic High School to School at a Glance (four tiles, five cards), English first
status: implemented
phases: 2
created: 2026-12-17
branch: feat/addschoolglancecchs
prs: [594]
---

# Add Charlotte Catholic High School to School at a Glance

## Goal

Give Charlotte Catholic High School's page the School at a Glance section the six shipped
schools already have: four stat tiles and five cards (Students & Campus, The Faculty,
Accreditation & Leadership, The School's Finances, History). It is the area's seventh school.
The facts come from Charlotte Catholic's own pages, its 2026–27 School Profile and its 2025
capital campaign case statement. It works when the section renders on
`/school/charlotte-catholic/` between the Welcome Video and Latest News, every figure matches
its cited page, and all nine prose locales carry it.

## Context

- **The area is built.** Registry, types and overlay loader: `src/data/schoolGlance.ts`
  (`SCHOOL_GLANCE_CARDS`, `GlanceIcon`, `GlanceWord`, `PROGRAMS`). One file per school in
  `src/data/schoolGlance/<slug>.ts`; rules in `src/data/schoolGlance/README.md`. Placement,
  tables of contents, scroll boxes (more than six entries), the two-up layout
  (`glanceCardIsWide`) and the NOT STATED legend are built in. **A new school is data only**:
  no component, CSS or chrome key.
- **Mirror `src/data/schoolGlance/davidson-day.ts`** (plan `addschoolglancedd`, the newest and
  reviewed) and `cannon.ts`: the header comment, the `src()` helper and source constants, the
  card shapes and the `verify` style.
- **Icon conventions from the shipped files:** graduates/alumni `globe`; re-enrollment
  `refresh`; class size `monitor`; ratio `chart`; campus `pin`; grades served and student
  counts `users`; advanced degrees `cap`; tenure `clock`; endowment and campaigns `bank`; the
  annual fund and other giving `heart`. Alumni values are written like `'10,000+'` (Cannon
  `2,000+`, Latin `5,000+`, Providence Day `4,000+`).
- **Worded cell values are translated.** `scripts/i18n_fields.mjs` (`WORDED_VALUES`, ~line
  1093) promotes any `size|faculty|finances.cells[].value` with two letters in a row to prose.
  So `Approaching $5 million`, `Just under $267,000`, `More than $230,000`, `$10.5 million`,
  `$8.5 million`, `$6.8 million` and `$3.7 million` reach the translators; `1270`, `14:1`,
  `336`, `9–12`, `1995`, `1:1`, `142`, `64%` and `10,000+` stay figures.
- **Research record** (written 2026-12-17 by `/school-at-a-glance`, uncommitted):
  `source-material/school-at-a-glance/charlotte-catholic/Charlotte Catholic - School at a Glance - Official Site Research.md`.
  It has sources S1–S23 with URLs, every quote, *Stated two ways*, *Not found*, *LEADs*, *User
  decisions 2026-12-17* and a re-verification. **Every figure the data file prints must trace
  to it; cite S-keys by the URLs in its *Sources* table.**
- **How to read charlottecatholic.org** (found 2026-12-17):
  - it now answers `curl` with a Cloudflare 403, but Claude in Chrome reaches it;
  - read a page by a same-origin `fetch()` inside a charlottecatholic.org tab, parsed with
    `DOMParser`, text from `#fsPageContent`;
  - `javascript_tool` results are cut at about 1,000 characters, and the page's security
    policy blocks posting to a local address. Write the text into the page as a lone
    `<article><pre>` and read it with `get_page_text`;
  - a long loop over many pages times out; start it without `await`, store results on
    `window`, and poll;
  - PDFs on `resources.finalsite.net` download fine with `curl` and `pdftotext -layout`;
  - the case statement (S8) is an Issuu flipbook of images
    (<https://issuu.com/charlottecatholic/docs/mini_case_statement_>), read by eye from zoomed
    screenshots, one two-page spread at a time. Its stats row reads "1270 Students", "142
    Faculty & Staff", "14:1 Student to Faculty ratio" and "64% Faculty w/advanced degree"
    (a coarse zoom misread 64% as 84%).
- **Governance is not a board of trustees.** Charlotte Catholic is one of nine Mecklenburg
  Area Catholic Schools (MACS) in the Diocese of Charlotte. A President (Michael Seeley, since
  2026) and a Principal (Kurt Telford) lead it. An Advisory Council, appointed with the
  Catholic Schools Office's approval, advises it. The MACS office runs admissions. The school
  files no Form 990.
- **Facts other areas already print** (checked 2026-12-17):
  - College Support (`src/data/collegeSupportPrograms/charlotte-catholic.ts` ~lines 466–471):
    `336` seniors in the Class of 2027. Agrees with S5.
  - The Arts (`src/data/artsPrograms/charlotte-catholic.ts` ~lines 54, 136, 246) and Sports
    (`src/data/sportsPrograms/charlotte-catholic.ts` ~line 467): the MACS Fine Arts Center,
    650 seats, dedicated **2022**. Agrees with S5 and S8.
  - Faith & Spiritual Life (`src/data/faithLife/charlotte-catholic.ts`): the lead quotes the
    **mission** whole (~line 67); Sponsoring Church rows (~lines 295–330) say MACS formed in
    **1992** with a yearly capital fee, the **Advisory Council** was appointed "with approval
    from the CSO", and "Investment professionals at the Diocese of Charlotte Foundation manage
    the school’s endowment funds." All agree with this plan's wording; keep them aligned.
  - Sports prints **79** state championships and **10** Wells Fargo Cups. The case statement
    says 74 (dated 2025) and the profile says "nine" Cups. **Neither is printed here.**
  - Financial Aid & Tuition (`src/data/financialAidReports.ts`): tuition and aid only; nothing
    this area prints.
- **Off Compare** (`COMPARE_DEFERRED_TOPICS`), so no Compare cells. **Counted in the
  `/add-school` area floor.** `npm run coverage:floor` (2026-12-17): Charlotte Catholic 36/46
  rows, **8/13** areas; the derived bar ">= 34/46 … and >= 10/13" comes from Davidson Day. After
  this plan Charlotte Catholic has 9/13 and the bar should not move.
- **Colors.** Charlotte Catholic's Learning Support section uses
  `{ brand: '#3a759e', gold: '#d7102a' }` (`src/data/learningSupport/charlotte-catholic.ts:116`);
  Faith & Spiritual Life uses `{ brand: '#3a759e', gold: '#75b2dd' }`. `brands.ts` explains
  `#3a759e` as the school's own `#75b2dd` deepened for contrast.

## Decisions

- **Plan name `addschoolglancecchs`** (user, 2026-12-17).
- **Data only; no design step.** Every cell uses an existing icon and word chip; History is
  one unheaded group. No design page, component, CSS or chrome key.
- **The 2025 case statement counts, dated** (user, 2026-12-17: "Use them, dated"). The
  `1270`, `14:1`, `142` and `64%` figures print, and each cell says they come from the
  school's 2025 capital campaign booklet. Parent-facing text says "capital campaign booklet"
  rather than "case statement" (plain language); `verify` notes and the source label use the
  school's own term, "Case Statement". The school publishes no enrollment, ratio or faculty
  figure anywhere else.
- **Endowment is NOT STATED** (user, 2026-12-17: "NOT STATED"). The CCHS Foundation's Form 990
  (EIN 23-7411591) is not the school's own filing and is not used. The cell says the Diocese of
  Charlotte Foundation manages the endowment funds and the school publishes no total.
- **Accreditation: Lumen Accreditation, The Catholic University of America.** It is named on
  every page by the footer's seal, whose image reads "THE CATHOLIC UNIVERSITY OF AMERICA ·
  LUMEN · ACCREDITATION", next to the About page's "fully accredited". The seal links to
  itce.catholic.edu, a third-party site, so the entry has **no `href`**. There is **no
  `member` entry**: the profile shows its memberships as logos only (a LEAD).
- **Tiles: `1270` · `14:1` · `10,000+` · `1887`.** No re-enrollment rate is published, so
  the fourth tile is the first fill-in, the founding year. The school's own origin line is
  1887 (St. Mary's Seminary); it took its present name in 1955. The tile is labeled for its
  roots, not as "year founded".
- **Second color: `#d7102a` (red), the Learning Support pair.** The Glance section uses `gold`
  for rules and badges only. The school's colors are light blue, white and red, and red sets
  the badges apart from the blue ink. Davidson Day and Cannon also took their Learning Support
  pair. Step 4 confirms it against the site.
- **The campaign closed on June 30, 2026, and the school has posted no final total**
  (2026-12-17). Cells give the 2025–26 Advisory Council report's "approaching $5 million" and
  date it to that report. Step 2 checks for a final total; if one is published on a live page,
  it replaces the cell's value.
- **No acreage cell.** The school publishes none, and acreage is not a gap a parent would
  miss enough to need a NOT STATED cell.
- **The Alumni Association's board and the campaign volunteers are not named**: their
  listings carry class years. School staff are named in their work roles only, without bio
  detail (bios carry spouses and children).
- **The settled rules hold:** no re-enrollment by division, no "Financial report" cell, no
  section lead, no Ask card, no Families Who Stay card, no debt figure.

## Approvals needed

None. The user approved the area's design (2026-12-14), gave standing approval for any
school's data points (2026-12-14), and decided this school's two open questions on
2026-12-17 (see *Decisions*). No new shape needs a drawing.

## Source material

- `source-material/school-at-a-glance/charlotte-catholic/Charlotte Catholic - School at a Glance - Official Site Research.md`
  — new, written 2026-12-17, **uncommitted**. Step 3 commits and ingests it. Sources:
  charlottecatholic.org (S1–S7, S9–S21, S23), the 2026-2027 School Profile PDF (S5), the 2025
  capital campaign case statement on Issuu (S8, embedded on the live campaign page), the
  Strategic Framework PDFs (S20, S21), and the MACS office site (S22), which the school's
  footer and Admissions page link.

## Out of scope

- Compare rows (the area is deferred).
- Any other Charlotte Catholic card. The Sports and profile disagreement on Wells Fargo Cups
  (10 vs "nine") and state titles (79 vs the case statement's 74) is already settled in
  Sports' favor; this plan prints neither.
- The CCHS Foundation's Form 990, the 2019 Fine Arts case statement and the Year in Review
  flipbooks (LEADs).

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancecchs`.

2. **Freshness gate.** If the build day is not 2026-12-17, re-check in Claude in Chrome (see
   *Context* for the method):
   - Leadership (S2): Michael Seeley, President since 2026; Kurt Telford, Principal since
     2014; the assistant principals, deans and directors;
   - Advisory Council (S4): the 2025–26 report's "approaching $5 million", "just under
     $267,000 … $275,000" and "more than $230,000"; is a 2026–27 council or report posted?
   - Capital campaign (S7): the June 30, 2026 close, "$10.5 million", "3rd capital campaign
     in the past 32 years". **Look for a final campaign total** on S7, the news board
     (`/community/news`) and the Year in Review page. If a live page gives one, print it in
     the "Raised so far" cell with its date and drop the "approaching" wording;
   - Alumni (S14): "more than 10,000 CCHS graduates";
   - About (S1): the history paragraph, "fully accredited", mission and vision;
   - the footer seal still reads Lumen Accreditation (S17);
   - the 2026-2027 profile (S5) still says `336` seniors;
   - the Issuu case statement (S8) is still embedded on S7 and its stats row is unchanged;
   - the Student Life Center page (S18) and the Strategic Framework (S20).

   A moved figure: the live page wins, the data file follows it, and the change goes in
   *Implementation notes*. Add `### Re-verification <date> (/implement)` under the record's
   `## Method`.

3. **Commit and ingest the research record.**
   - Stage only the record's explicit path.
   - Run the `ingest-source-material` skill for topic `school-at-a-glance`, school
     `charlotte-catholic`.
   - Expect: `src/content/school-at-a-glance/charlotte-catholic.json`, a `charlotte-catholic`
     entry under the topic in `src/data/schools.json`, and its `.claude/docs/school-at-a-glance/`
     note.
   - If `schools.json` comes back reordered, restore HEAD's order (memory: *Two-topic ingest
     reorders the manifest*), keeping its trailing newline. Revert any other school's
     regenerated note that changed only its date.
   - `npm run check:metrics`: no new unmatched subtopic.

4. **Confirm `colors`.** Start from `{ brand: '#3a759e', gold: '#d7102a' }`. In Claude in
   Chrome, read the computed colors of charlottecatholic.org's headings, buttons and accents.
   Keep the pair if the site's red and blue match (the Cannon and Davidson Day precedent).
   Record the values and the elements in the header comment. Step 9 checks contrast in light
   and dark.

5. **Write `src/data/schoolGlance/charlotte-catholic.ts`**, exporting
   `charlotteCatholic: SchoolGlanceProgram`.
   - **Header comment**, mirroring Davidson Day's:
     - the sources and how they were read (Chrome, same-origin fetch; the profile and the
       Strategic Framework PDFs; the case statement read by eye from Issuu; the MACS site);
     - **user decisions 2026-12-17:** the 2025 case statement's figures print, dated; the
       endowment is NOT STATED and the CCHS Foundation's 990 is not used;
     - **kept out on purpose:** every student's name (news posts, the Cougars of the Month
       post and the Advisory Council page carry some); staff bio detail (spouses, children,
       parishes, class years); the Alumni Association board and campaign volunteers (class
       years); the case statement's 74 state championships and its "Head of School" title for
       the Principal; the profile's "nine" Cups; the homepage's "Pope Piux XI"; the MACS-wide
       figures (more than 5,000 students, more than $67 million in capital fees); the
       Diocese-wide "$15 million" across 75 school endowments; the 2019 Fine Arts case
       statement; the CCHS Foundation's 990; any debt figure (none found);
     - **restated from other areas (must match):** College Support's 336 seniors; The Arts'
       and Sports' 2022 Fine Arts Center; Faith & Spiritual Life's mission quote, 1992 MACS,
       the Advisory Council's appointment and the Diocesan Foundation's management of the
       endowment funds;
     - the colors.
   - **Source constants.** A `src()` helper with `BASE = 'https://www.charlottecatholic.org'`
     and the label prefix `charlottecatholic.org — `. One constant per S-key used: ABOUT (S1),
     LEADERSHIP (S2), ADMINISTRATORS (S3), ADVISORY (S4), SUPPORT (S6), CAMPAIGN (S7),
     ENDOWMENT (S9), FOUNDATION (S10), FOUNDATION_POST (S11), TRADITION (S12), ALUMNI (S14),
     ALUMNI_ABOUT (S15), STUDENT_LIFE_CENTER (S18), TECHNOLOGY (S19), STRATEGIC (S20),
     ACCOMPLISHMENTS (S21), HOME (S17, label "charlottecatholic.org — homepage (accreditation
     seal)"). Full-URL constants: PROFILE (S5, label "charlottecatholic.org — 2026-2027 School
     Profile (PDF)"), CASE (S8, label "Charlotte Catholic — 2025 capital campaign Case
     Statement (Issuu, linked from the campaign page)", URL
     `https://issuu.com/charlottecatholic/docs/mini_case_statement_`), MACS (S22, label
     "discovermacs.org — About MACS"). Every constant must be cited by at least one card; drop
     any that is not.
   - `colors` from Step 4.
   - **`stats`** (four, in this order):
     - `{ value: '1270', label: 'students', note: 'grades 9–12, from the school’s 2025 campaign booklet' }`
     - `{ value: '14:1', label: 'students per faculty member', note: 'the school’s student-to-faculty ratio' }`
     - `{ value: '10,000+', label: 'graduates', note: 'the school’s alumni' }`
     - `{ value: '1887', label: 'year its roots began', note: 'named Charlotte Catholic High School in 1955' }`
   - **`size`**, Students & Campus. Headline: "Charlotte Catholic is a Catholic high school
     for grades 9–12. Its 2025 capital campaign booklet counts 1270 students and 14 students
     per faculty member." Cells, in this order:
     1. `users` "Students" `1270`: "Students in grades 9–12, from the school’s 2025 capital campaign booklet."
     2. `chart` "Students per faculty member" `14:1`: "From the same 2025 booklet. This is not the same as class size."
     3. `monitor` "Average class size" notStated: "The school does not publish its class sizes."
     4. `users` "Seniors" `336`: "Students in the Class of 2027, from the school’s 2026–27 profile."
     5. `users` "Grades served" `9–12`: "A Catholic high school in the Mecklenburg Area Catholic Schools (MACS) system of the Diocese of Charlotte."
     6. `pin` "On this campus since" `1995`: "At 7702 Pineville-Matthews Road (Highway 51) in Charlotte."
     7. `monitor` "A laptop for every student" `1:1`: "Each student gets a school MacBook Air for daily work."
     8. `refresh` "Re-enrollment rate" notStated: "The school does not publish how many students return each year."
     9. `globe` "Graduates" `10,000+`: "The school says it has more than 10,000 graduates."

     Sources: CASE, CAMPAIGN, PROFILE, ABOUT, TRADITION, MACS, TECHNOLOGY, ALUMNI.
     `verify`:
     - "1270 students, 14:1, 142 and 64% are only in the 2025 capital campaign Case Statement (Issuu, embedded on the live campaign page; dated by its own “138 years of Catholic Education” and “Class of 2025”). User, 2026-12-17: “Use them, dated.” No live page gives enrollment or a ratio (212 of 213 site pages searched)."
     - "The case statement prints “1270” with no comma; copied as printed."
     - "The older “~1,171 students” in two project records has no traceable source and is not used."
     - "336 seniors is also printed by College Support."
     - "No acreage is published; no cell, by choice."
   - **`faculty`**, The Faculty. Headline: "The school counts 142 faculty and staff, and 64% of
     its faculty hold an advanced degree, from its 2025 capital campaign booklet." Cells:
     1. `users` "Faculty and staff" `142`: "Teachers and staff together, from the school’s 2025 capital campaign booklet."
     2. `cap` "Advanced degrees" `64%`: "Share of faculty with an advanced degree, from the same booklet."
     3. `users` "Teachers" notStated: "The school does not say how many of its staff teach."
     4. `clock` "How long teachers stay" notStated: "The school does not give average tenure or years of experience."

     Note: `{ strong: 'Support for new teachers.', text: 'The school set up a mentor program for teachers in their first years.' }`
     (S21: "Established mentor program for new faculty members."). Sources: CASE, CAMPAIGN,
     ACCOMPLISHMENTS.
     `verify`:
     - "142 and 64% are from the 2025 Case Statement (user, 2026-12-17)."
     - "Faculty bios list individual degrees; no count was made from them (a count would be ours, not the school's)."
   - **`governance`**, Accreditation & Leadership. Headline: "Lumen Accreditation, from The
     Catholic University of America, accredits the school. A president and a principal lead
     it, within the Mecklenburg Area Catholic Schools system." One group, entries in this
     order:
     - `accredited` "Lumen Accreditation": "Its seal, from The Catholic University of America, appears on every page of the school’s website. The school calls itself “fully accredited.”"
     - `head` "Michael Seeley, President": "President since 2026. He led the Lafayette Catholic School System in Indiana and held roles at the University of Notre Dame, Phillips Exeter Academy and Culver Academies."
     - `leader` "Kurt Telford, Principal": "An administrator at the school since 2014, and a school principal since 1993."
     - `leader` "Assistant principals and deans": "Dr. Alicia H. Reid and Steven Knight are assistant principals. Sarah Danser and Gary Hoilett are deans of students."
     - `leader` "Leadership team": "Rev. Chukwunonso Nnebe-Agumadu, Chaplain · Sally McArdle, Director of Advancement · Kevin Christmas, Athletic Director · Stephanie Hogg, Director of Business Operations · Beth Acitelli, Director of Information Technology."
     - `board` "Advisory Council", `href` ADVISORY: "Formed in 2022–23 to help school leaders plan. The principal appoints its members, with the approval of the diocese’s Catholic Schools Office. In 2025–26 it had two chairs, 13 members and six committees."
     - `board` "Mecklenburg Area Catholic Schools", `href` MACS: "Charlotte Catholic is one of nine MACS schools. The Superintendent of Catholic Schools leads MACS, and the MACS office handles admissions."
     - `board` "CCHS Foundation", `href` FOUNDATION: "A separate nonprofit started by parents in 1974. It oversees long-term gifts for tuition aid, scholarships and teachers."
     - `mission` "The school’s mission", `href` ABOUT: "“Grounded in community, Charlotte Catholic High School forms virtuous servant leaders, united in Christ, through a Catholic education of the mind, body, and soul.”"
     - `mission` "The school’s vision", `href` ABOUT: the S1 vision, quoted whole ("Charlotte Catholic High School will be recognized for its tradition of Christ-centered academic excellence and holistic approach to supporting students along their journey to adulthood; creating generations of alumni who uphold faith, lead with conviction, and serve the Church and greater community with charity.").
     - `plan` "Strategic Framework", `href` STRATEGIC: "The school’s seven priorities, from its Catholic identity and academics to enrollment, giving, staff, leadership and facilities." Read the first priority's wording in StrategicFramework1.pdf (only priorities 2–7 were quoted in research) and keep the text true to all seven.

     Sources: HOME, ABOUT, LEADERSHIP, ADMINISTRATORS, PROFILE, ADVISORY, MACS, FOUNDATION,
     FOUNDATION_POST, STRATEGIC.
     `verify`:
     - "Lumen Accreditation is named by the footer seal on every page (image text “THE CATHOLIC UNIVERSITY OF AMERICA · LUMEN · ACCREDITATION”, alt “Logo emblem for Lumen Accreditation”); it links itce.catholic.edu, a third-party page, so no href. The profile's Accreditation and Institutional Memberships sections are logos only (NCAIS, NCEA and others, read by eye in the Faith record): a LEAD, so no member entry."
     - "The 2025 Case Statement calls Kurt Telford “Head of School”; the live Leadership page and the 2026-27 profile list Michael Seeley as President (since 2026) and Telford as Principal. The live pages win."
     - "MACS (nine schools, the Superintendent) is from discovermacs.org, which the school's footer and Admissions page link; MACS runs the school's admissions."
     - "Staff bios carry spouses, children, parishes and class years; none is carried. The Alumni Association board and campaign volunteers are not named (class years)."
     - "Faith & Spiritual Life also prints the mission and the Advisory Council's appointment."
   - **`finances`**, The School's Finances. Headline: "A $10.5 million campaign to improve
     the campus ran until June 30, 2026. The school publishes no endowment total." Cells:
     1. `bank` "Grounded in Tradition, Focused on the Future", `href` CAMPAIGN, `$10.5 million`: "The school’s capital campaign for campus improvements, its third in 32 years. It ran until June 30, 2026."
     2. `bank` "Raised so far" `Approaching $5 million`: "From the Advisory Council’s 2025–26 report."
     3. `bank` "Campaign goal" `$8.5 million`: "A $2 million share of the MACS capital fee brings the total to $10.5 million, from the 2025 capital campaign booklet."
     4. `bank` "First phase" `$6.8 million`: "Turf for the field, a renovated Student Life Center, and a building bought in 2024 for a Computer, Technology and Engineering Innovation Center."
     5. `bank` "Second phase" `$3.7 million`: "The estimated cost of a new field house."
     6. `heart` "Annual fund", `href` the CCHS Annual Fund page (`/supportcchs/cchs-annual-fund`, add a FUND constant), `Just under $267,000`: "Raised toward a $275,000 goal, from the Advisory Council’s 2025–26 report. The annual fund supports students and teachers in the current year."
     7. `heart` "Gala" `More than $230,000`: "Raised at the school’s Gala for annual giving, from the same report."
     8. `bank` "Endowment" notStated: "An endowment is money a school invests and draws on each year. The Diocese of Charlotte Foundation manages the school’s endowment funds, and the school publishes no total."

     Sources: CAMPAIGN, CASE, ADVISORY, FUND, SUPPORT, ENDOWMENT.
     `verify` (all mandatory):
     - "Campaign: “set to conclude on June 30, 2026” (S7). No final total was posted as of 2026-12-17; “approaching $5 million raised toward the $10.5 million goal” is from the 2025–26 Advisory Council page (Advancement and Communications subcommittee)."
     - "Goal split and phases are from the 2025 Case Statement: “Combined with the MACS Capital Fee contribution of $2 million, reaching the $8.5 million Campaign Goal will provide a total investment of $10.5 million”; Phase 1 “Total cost: $6.8 million”; Phase 2 “Estimated cost: $3.7 million”."
     - "Endowment NOT STATED (user, 2026-12-17). The school files no Form 990. The CCHS Foundation (EIN 23-7411591) files its own; it is not the school's filing and is not used. The endowment page's “approximately $15 million” covers 75 school endowments across the Diocese's schools, not this school."
     - "No debt figure was found; none would be printed (user, 2026-12-16)."
     - "Faith & Spiritual Life also says the Diocese of Charlotte Foundation manages the school's endowment funds."
   - **`history`**, History. Headline: "Charlotte Catholic traces its roots to 1887. It took its
     name in 1955 and moved to its campus on Pineville-Matthews Road in 1995." **One group**
     (no heading). Write year spans the way the shipped files do (`2025–26`, en dash):
     - `1887` "St. Mary’s Seminary", `href` TRADITION: "Catholic schooling begins in uptown Charlotte, beside St. Peter’s Catholic Church, led by the Sisters of Mercy. Its growth later led to the O’Donoghue School."
     - `1955` "Charlotte Catholic High School": "Grades 9–12 move to a new campus on Park Road, today Holy Trinity Catholic Middle School. The Sisters of Mercy name it Charlotte Catholic High School."
     - `1961` "Our Lady of Mercy": "An all-girls school opens."
     - `1968` "One school again": "The boys’ and girls’ schools join again as Charlotte Catholic High School, led by the Sisters of Mercy."
     - `1974` "The CCHS Foundation", `href` FOUNDATION: "Parents and supporters start it at a time when the school might not have stayed open for lack of money."
     - `1980–2000` "Sister Paulette Williams, RSM": "Principal for 20 years."
     - `1989` "The Alumni Association": "Since then it has raised more than $300,000 for the school."
     - `1992` "MACS": "The Charlotte-area Catholic schools join into one system, the Mecklenburg Area Catholic Schools. A yearly capital fee for each school family begins."
     - `1994` "Building Faith through Education": "A campaign to help pay for a new high school."
     - `1995` "Pineville-Matthews Road": "The school moves to a new, larger campus on Highway 51."
     - `2001–03` "Sixteen classrooms and a chapel": "Added to the campus."
     - `2014` "A parking deck": "Built on campus."
     - `2015` "Stadium improvements"
     - `2016` "The Teacher Impact Fund": "Started to help keep and reward teachers."
     - `2021–22` "The CCHS Annual Fund": "The school begins raising its own annual gifts. All of it stays at the school."
     - `2022` "MACS Fine Arts Center": "Dedicated on the campus, with a 650-seat auditorium." (must match The Arts and Sports)
     - `2022–23` "The Advisory Council": "Formed to help school leaders plan."
     - `2024` "A building for engineering and technology": "The school buys a building for its Computer, Technology and Engineering Innovation Center."
     - `2025–26` "St. Augustine Scholars Program": "A four-year program in faith, great books and the Catholic intellectual tradition begins with its first ninth-grade class."
     - `2026` "Michael Seeley, President": "He becomes the school’s President."
     - `2026` "Campus renovation", `href` STUDENT_LIFE_CENTER: "The former library and media center reopens as the Student Life Center, part of the campaign’s campus work."

     Sources: ABOUT, TRADITION, FOUNDATION, ALUMNI_ABOUT, CAMPAIGN, CASE, SUPPORT, PROFILE,
     ADVISORY, LEADERSHIP, STUDENT_LIFE_CENTER, the campaign-leadership page
     (`/community/fac/campaign-leadership`, add a FAC_LEADERSHIP constant, for Sister Paulette
     Williams).
     `verify`:
     - "2001–03, 2014 and 2015 are from the 2025 Case Statement's timeline (printed “2001-03”). The 2019 Fine Arts case statement (a LEAD) dates the parking deck's approval to 2013 and its opening to 2015."
     - "The O'Donoghue School is undated on S12; it is folded into the 1887 entry."
     - "MACS dates its consolidation to an announcement in July 1991, effective for 1992-93; the school says 1992 (as Faith & Spiritual Life prints)."
     - "The 2022 Fine Arts Center is also printed by The Arts and Sports."
     - "The St. Augustine Scholars Program text is from the 2026-27 profile (“focused on faith, great books, beauty, and holiness”)."
   - **Before keeping each History entry**, run
     `grep -n -i -E "1887|1955|1961|1968|1992|1995|fine arts center|parking deck|stadium|student life center|seeley|paulette" src/data/*/charlotte-catholic.ts src/data/*Programs/charlotte-catholic.ts`
     and confirm no rendered card dates it differently (expected: The Arts and Sports say 2022;
     Faith says 1992).
   - **Copy every figure char-for-char**: `1270`, `14:1`, `336`, `142`, `64%`, `10,000+`,
     `1:1`, `$10.5 million`, `$8.5 million`, `$2 million`, `$6.8 million`, `$3.7 million`,
     `$267,000`, `$275,000`, `$230,000`, `$300,000`, `650`, `7702`.
   - **Plain language** (grade 8–10). The plain-language hook runs on each edit; fix what it
     flags rather than allowlisting.

6. **Register the school.**
   - In `src/data/schoolGlance.ts`, import `charlotteCatholic` from
     `./schoolGlance/charlotte-catholic.ts` and add `'charlotte-catholic': charlotteCatholic`
     to `PROGRAMS` (alphabetical, after `cannon`). Update the comment above `PROGRAMS` (~lines
     243–251) to name all seven schools and their plans.
   - In `src/data/schoolGlance/README.md`, add Charlotte Catholic (2026-12-17, this plan) to
     the intro. In *Rules*, add its dependents beside the others' (336 seniors from College
     Support; the 2022 Fine Arts Center from The Arts and Sports; the mission, 1992 MACS, the
     Advisory Council and the Diocesan Foundation's endowment funds from Faith & Spiritual
     Life). Note it is the first school whose enrollment, ratio and faculty figures come from a
     capital campaign booklet (user, 2026-12-17), and the first with no Form 990 of its own.

7. **Dependents registry** (`scripts/data_dependents.json`).
   - **`school-at-a-glance` entry:** widen the College Support review field ("… for Charlotte
     Catholic: 336 seniors"), the Sports field ("… for Charlotte Catholic: History's 2022 MACS
     Fine Arts Center"), the Arts field ("… for Charlotte Catholic: the 2022 MACS Fine Arts
     Center, 650 seats"), and the Faith field ("… for Charlotte Catholic: the mission quote,
     1992 MACS, the Advisory Council's appointment and the Diocesan Foundation's management of
     the endowment funds").
   - **`college-support`**, **`sports`**, **`the-arts`**, **`faith-spiritual-life`** entries:
     widen each School at a Glance review field to name Charlotte Catholic's cells (the Seniors
     cell; the 2022 History entry; the 2022 History entry; the mission entry, the 1992 History
     entry, the Advisory Council entry and the Endowment cell).
   - Run `npm run dependents` and confirm every widened item prints. Run the notifier's tests
     (`node --test scripts/notify_dependents.test.mjs`, or the runner its header names).

8. **Schema and floor.**
   - Update the area's dependents paragraph in `scripts/gen_data_schema.mjs` (~lines 1040–1061,
     the `w(...)` lines ending "from The Arts)."): add Charlotte Catholic's, worded like the
     README line from Step 6, and one sentence that its enrollment, ratio and faculty figures
     come from its 2025 capital campaign booklet (user, 2026-12-17).
   - `npm run schema`, then `npm run check:schema`.
   - The regenerated `.claude/docs/DATA-SCHEMA.md` must show Charlotte Catholic in the area row
     of §1 and a seventh column in every per-card table. It must list the data points first
     carried here: Seniors; On this campus since; A laptop for every student; Graduates; the
     Lumen Accreditation entry; Michael Seeley, President; Kurt Telford, Principal; Assistant
     principals and deans; Advisory Council; Mecklenburg Area Catholic Schools; CCHS
     Foundation; Strategic Framework; Grounded in Tradition, Focused on the Future; Raised so
     far; Campaign goal; First phase; Second phase; Gala. (Unheaded History entries are listed
     by year and title.) If one is missing, fix `scripts/gen_data_schema.mjs`, never the doc.
   - `npm run check:cardlink`: card titles are shared chrome; run `-- --update` only if it
     asks.
   - `npm run coverage:floor` before and after. Expected: Charlotte Catholic 8/13 → 9/13
     areas; the printed bar stays ">= 34/46 … and >= 10/13". Record both in *Implementation
     notes*.

9. **Checks and browser.**
   - `npx tsc -b`, then `npm run build` (every chained gate; `check:moneytext` sees the dollar
     values).
   - `npm run check:plain`: 0 flagged in the new file. `npm run check:spelling`.
   - `npm run check:consistency`, then `-- --report`: no new R8 conflict on 1270, 336, 142 or
     650.
   - **Student-name check.** Grep the new data file, the ingested content JSON, the docs note,
     the record and the schema doc. Only adults in adult roles may be named (staff, the
     President, the Principal, Sister Paulette Williams). Never paste a removed name into the
     plan, a commit or the PR.
   - **Real Chrome** (installed Chrome, headless; never wait on `networkidle`). Serve with
     `npm run build && npx vite preview` and open `/school/charlotte-catholic/` with every card
     open, at 1280 light, 1280 dark and 390. Check:
     - Welcome Video → School at a Glance → Latest News, in the page and in the top group of
       the chips and the rail;
     - four tiles (`1270`, `14:1`, `10,000+`, `1887`); five cards two-up when closed, History
       across the last row;
     - NOT STATED chips 2 / 2 / 0 / 1 / 0 per card, with the legend on Students & Campus, The
       Faculty and The School's Finances only;
     - Accreditation & Leadership under "11 entries" and History under "21 entries", in scroll
       boxes;
     - the Advisory Council, MACS, CCHS Foundation, mission, vision, Strategic Framework,
       campaign, annual fund, 1887, 1974 and 2026 links open the right pages (MACS opens
       discovermacs.org);
     - `Approaching $5 million`, `Just under $267,000`, `More than $230,000` and the campaign
       title render cleanly at 390 (no overflow in the cell);
     - the colors are legible in light and dark; no `verify` text in production; 0 horizontal
       overflow;
     - `#school-at-a-glance/history` lands on History and opens it;
     - the other six schools' Glance sections are unchanged.

10. **Mobile audit.** `npm run audit:mobile` at its default scope (no render code changes, so
    no `--all`). Log to a file; never pipe through `tail`.

11. **Commit** explicit paths only, after `git status --short`. `/implement` opens the PR and
    flips the `INDEX.md` row to *English shipped*. In the PR body, name the two user decisions
    (the 2025 booklet's figures; the endowment NOT STATED).

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**
(The adversarial review runs at the end of Phase 1 as usual; it is not a step here.)

After the user's review, if it surfaces a bug and the fix is verified, check whether
`DATA-SCHEMA.md` needs a rule for it (through `scripts/gen_data_schema.mjs`). If it does not,
say so explicitly.

### Phase 2 — Every other locale

Only after the user confirms the English. Research prose only, for every locale in
`PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar. No chrome key is
added, so `src/locales/*.json` do not change. One topic: `school-at-a-glance`.

1. **Splice, never re-extract.** For each locale run
   `node scripts/i18n_splice_work.mjs --topic school-at-a-glance --lang <code>` (read its usage
   first). Expect "kept" for every shipped unit, "added" for Charlotte Catholic's units, and
   **0 dropped** (any drop means a misconfigured extract: stop).

2. **Translate** the added units. Follow `.claude/docs/prose-translation-architecture.md` and
   the *School at a Glance* sections of `src/data/overlays/NOTES.md` (from ~line 3766, with the
   later schools' *added* paragraphs). Specific to this school:
   - **Figures are char-for-char:** `1270`, `14:1`, `336`, `142`, `64%`, `10,000+`, `1:1`,
     `1887`, `1955`, `1995`, `7702`, `650`, the dollar amounts, and the year spans
     (`1980–2000`, `2001–03`, `2021–22`, `2022–23`, `2025–26`). Never regroup
     (`check:sepdrift`); `$` amounts follow the house money rules.
   - **Worded values** (`Approaching $5 million`, `Just under $267,000`, `More than $230,000`,
     `$10.5 million` …): translate the words, keep the figure.
   - **Proper names stay in English:** Charlotte Catholic High School, CCHS, St. Mary’s
     Seminary, St. Peter’s Catholic Church, O’Donoghue School, Our Lady of Mercy, Park Road,
     Holy Trinity Catholic Middle School, Pineville-Matthews Road, Highway 51, Sisters of Mercy,
     Mecklenburg Area Catholic Schools (MACS), Diocese of Charlotte, Diocese of Charlotte
     Foundation, Catholic Schools Office, CCHS Foundation, Lumen Accreditation, The Catholic
     University of America, MacBook Air, Student Life Center, MACS Fine Arts Center, Computer,
     Technology and Engineering Innovation Center, St. Augustine Scholars Program, Teacher
     Impact Fund, CCHS Annual Fund, Strategic Framework, every person's name and title-name
     (RSM, Rev.), the institutions in Seeley's bio. The campaign names *Grounded in Tradition,
     Focused on the Future* and *Building Faith through Education* stay in English with a gloss,
     as Latin's "Vision2020" did.
   - **The mission and vision** are translated as quotes, meaning whole. Faith & Spiritual
     Life's overlay already translates the mission: **reuse its wording** in each locale so the
     two areas agree.
   - **Area names in prose** use that locale's `topics.<slug>` (memory: *Phase 2 translator
     brief gaps*).
   - **RTL:** the periods in `Dr. Alicia Reid`, `Rev.` and `St.` are handled at render by
     `keepLatinPunctuation()`; never add a bidi mark to data.
   - **Parallel translators** each get their own scratch directory.

3. **Build the overlays** `src/data/overlays/school-at-a-glance.<lang>.json` from the work
   files, applied by stamp.

4. **NOTES.md.** Under the School at a Glance section, add a dated *Charlotte Catholic added*
   paragraph (unit count, keeps, catches, soft spots).

5. **Design project.**
   - `list_files` on the project (slug `61c27c59-5840-4642-8db0-3a225d662262`). If it fails,
     stop and ask the user to reconnect the Claude artifacts connector.
   - Re-capture *Home* (area counts move) per `.claude/docs/design-sync.md`
     (`design:capture` → `publish_files` → `design:verify`).
   - If the project has a Charlotte Catholic school page, re-capture it; otherwise note that it
     has none. The Glance section pages are unchanged (no new shape).
   - Add a refresh note to `As Built - Index.md` if it lists captures; update
     `design-sync.md`'s School at a Glance coverage paragraph (~line 154) to seven schools.

6. **Commit, push, and flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| `source-material/school-at-a-glance/charlotte-catholic/Charlotte Catholic - School at a Glance - Official Site Research.md` | new (written 2026-12-17, committed in Step 3) |
| `src/content/school-at-a-glance/charlotte-catholic.json`, `src/data/schools.json`, `.claude/docs/school-at-a-glance/**`, `.claude/docs/INDEX.md` | regenerated by the ingest |
| `src/data/schoolGlance/charlotte-catholic.ts` | new: the data file |
| `src/data/schoolGlance.ts` | edit: import, `PROGRAMS`, comment |
| `src/data/schoolGlance/README.md` | edit: intro line, dependents line |
| `scripts/data_dependents.json` | edit: widened fields in five entries |
| `scripts/gen_data_schema.mjs` | edit: the area's dependents paragraph |
| `.claude/docs/DATA-SCHEMA.md` | regenerated (`npm run schema`) |
| `scripts/card_link_names.json` | only if `check:cardlink` asks for `--update` |
| `src/data/overlays/school-at-a-glance.<lang>.json` (9) and their work files | Phase 2 |
| `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and notes |

## Verification

### Phase 1 — English

- [x] `npx tsc -b` clean
- [x] `npm run build` green (every chained gate, `check:schema`, `check:cardlink`, `check:live`, `check:moneytext` included)
- [x] `npm run check:metrics`: no new unmatched subtopic
- [x] `npm run check:plain`: 0 flagged in the new file; `npm run check:spelling` passes
- [x] `npm run check:consistency` passes; `-- --report` shows no new conflict on the shared facts
- [x] `DATA-SCHEMA.md` lists Charlotte Catholic and every data point in Step 8
- [x] `npm run dependents` prints the widened items; the notifier tests pass
- [x] Student-name check on every new and generated file: clean
- [x] Browser check (Step 9), every item
- [x] `npm run audit:mobile` (default scope) passes
- [x] `npm run coverage:floor` before and after, recorded

### Phase 2 — Locales

- [x] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [x] `python3 scripts/check_figures.py --topic school-at-a-glance` (per its usage), and
      `npm run check:sepdrift -- --lang <code>` for all nine
- [x] `npm run check:digits`: review every finding (`14:1`, `1:1`, `1980–2000`, `2001–03`, the dollar amounts survive everywhere)
- [x] `npm run i18n:leaks -- --lang <code>`: nothing left in the topic but documented keeps
- [x] A script scan that each work file holds its own script; `check_work_integrity.mjs` at HEAD
- [x] The mission reads the same as Faith & Spiritual Life's in each locale
- [x] Hand spot-check in es and hi
- [x] Real Chrome, every card open: es, hi, fa at 1280; fa and ar at 390. Year spans read in
      order in RTL, the worded money values are translated, no English sentence remains, 0
      overflow
- [x] `npm run audit:daterender` and `npm run audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| The school posts a final campaign total, or a 2026–27 Advisory Council report, before the build | Step 2 looks for both; a live figure replaces "Approaching $5 million" with its date |
| The Issuu case statement is taken down or replaced | Step 2 re-opens it; if it is gone, stop and ask the user (the tiles and two Faculty cells depend on it) |
| The President or Principal changes | Step 2 re-reads Leadership |
| A student's name slips in from a news post or the Advisory Council page | Step 9's name check; the record already withholds them |
| The mission is translated differently from Faith & Spiritual Life | Phase 2 step 2 reuses Faith's wording, and the Phase 2 checklist compares them |
| A worded money value overflows its cell at 390 | Step 9 checks it; shortening the value needs the user's OK |

## Open questions

- None open. If the build day's re-verification (Step 2) finds a moved figure, the live page
  wins and the change goes in *Implementation notes*.

## Implementation notes

### Phase 1 (2026-12-17)

- **English approved by the user on 2026-12-17** ("Looks good"), after reviewing phone-width
  screenshots of the four tiles and all five cards opened. Phase 2 may start.
- **Freshness gate (Step 2) not run:** the build day is the plan's date, 2026-12-17. The live
  pages were still read in Claude in Chrome for the wording below. That read is recorded under
  `### Re-verification 2026-12-17 (plan addschoolglancecchs, implement)` in the research record.
  All 19 cited charlottecatholic.org pages answered 200, and no final campaign total was posted.
- **Colors (Step 4):** kept `{ brand: '#3a759e', gold: '#d7102a' }`. The site paints
  rgb(215, 16, 42) on its headings, buttons, nav links and search form. Its `#75b2dd` is in
  hover and button-block rules only (Branding record). **Contrast is the roster's lowest in
  light mode:** figures and links measure 4.45:1 and chips 4.16:1 on the card background, just
  under the 4.5 AA line for small text. Dark mode is 4.26 / 3.96, close to Davidson Day
  (4.11 / 3.82) and Providence Day (4.14 / 3.81). Legible, and the same pair Learning Support
  ships; reported to the user, not changed.
- **`coverage:floor` (Step 8):** before, Charlotte Catholic 36/46 rows and **8/13** areas.
  After, **9/13**. The printed bar is unchanged at ">= 34/46 Compare rows and >= 10/13
  research areas".
- **Wording that differs from Step 5**, each from the live page read 2026-12-17:
  - Advisory Council: "a volunteer group that helps school leaders plan and reach their goals"
    ("assists the CCHS administration with the identification, planning, and execution of …
    goals"). "The principal appointed its current members", not "appoints" ("The current board
    was appointed by Mr. Telford, with approval from the CSO").
  - CCHS Foundation: "A nonprofit started by parents and supporters in 1974, separate from the
    annual fund" ("a group of dedicated parents and supporters"; "Separate from the Annual
    Fund, The CCHS Foundation focuses on the oversight of long-term gifts").
  - Seeley: "held leadership roles" ("leadership positions at the University of Notre Dame,
    Phillips Exeter Academy, and Culver Academies").
  - Lumen entry: "From The Catholic University of America. The school shows its seal on every
    page of its website …", to avoid repeating the headline.
  - Campaign cell: "to expand and renovate its campus" ("a $10.5 million campus expansion and
    renovation").
  - Raised so far: "Toward the $10.5 million total". The council report measures "approaching
    $5 million" against $10.5 million, while the booklet's Campaign Goal is $8.5 million. A
    `verify` note records that the page does not say whether the $2 million MACS share is
    inside it.
  - First phase: "and renovating a building bought in 2024" (the booklet: "renovating the
    recently acquired … Center purchased in 2024").
  - 1994 History entry: "… a new high school on Highway 51" (Capital Campaign page).
  - Faculty note: "a mentor program for new teachers" ("Established mentor program for new
    faculty members"); the plan's "in their first years" is not in the source.
  - Annual fund `href` uses a new FUND constant, and History cites a new FAC_LEADERSHIP
    constant, as Step 5 asked; both pages are live.
- **Review pass-1 fixes (user-picked) changed three of Step 5's texts:** the tiles read
  `students enrolled` and `alumni`, and the cells `Students enrolled` and `Alumni` (the shared
  names six and three schools use, so DATA-SCHEMA.md lines them up). The 14:1 tile note
  reads "from the same 2025 campaign booklet". The assistant principal is "Dr. Alicia Reid", as
  Learning Support prints her on the same page.
- **Review pass-2 fixes (user-picked):** the Raised so far cell adds "The school has posted no
  final total.", so "Approaching $5 million" is not read as the closing figure now that the
  campaign is in the past tense. The size verify note drops its rounded "about eleven hundred".
  The Phase 2 RTL note names `Dr. Alicia Reid`, and the Phase 1 Verification boxes are ticked.
- **Checks re-run after the review fixes** (pass-3 finding): `audit:mobile` at default scope
  passed again on the current build (no broken card, no page overflow), and the Step 9 check
  in installed Chrome, headless, showed the new tile labels, NOT STATED cells 2/2/0/1/0, 0px
  overflow and no clipped cell at 1280 light, 1280 dark and 390, with no `verify` text.
- **Student names:** none. Only adults in adult roles are named.

### Adversarial review 2026-12-17

| Pass | Scope | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|---|
| 1 | the whole Phase 1 change (`8fe3bf6e`) | 7 | 7 | 0 | 7 | 0 |
| 2 | pass-1 fixes (`8fe3bf6e..4ba773ef`) | 4 | 4 | 0 | 4 | 0 |
| 3 | pass-2 fixes (`4ba773ef..49837fae`) | 2 | 2 | 0 | 2 | 0 |
| 4 | pass-3 fixes (`49837fae..d526c082`) | 0 | 0 | 0 | 0 | 0 |

- Pass 1 #1 (should-fix), no Implementation notes (floor before/after, wording changes): fixed.
- Pass 1 #2 (should-fix), "separate from the annual fund" unquoted in the record: fixed (S11 quote added; card unchanged).
- Pass 1 #3 (minor), "was set to end" vs the plan's "ran until": fixed.
- Pass 1 #4 (minor), 14:1 tile not dated to the 2025 booklet: fixed.
- Pass 1 #5 (minor), R8 pair 1270 vs 1171 from a verify note: fixed.
- Pass 1 #6 (minor), tile and cell labels off the shared names (students enrolled, alumni): fixed.
- Pass 1 #7 (minor), assistant principal's name written two ways on one page: fixed (matches Learning Support).
- Pass 2 #1 (minor), "Approaching $5 million" could read as the final total: fixed ("The school has posted no final total.").
- Pass 2 #2 (minor), verify note rounded 1,171 wrongly: fixed.
- Pass 2 #3 (minor), plan's Phase 2 RTL note used the old name form: fixed.
- Pass 2 #4 (minor), Phase 1 Verification boxes unticked: fixed.
- Pass 3 #1 (minor), pass-2 fixes not in the notes: fixed.
- Pass 3 #2 (minor), browser and mobile checks predated the label changes: fixed (both re-run on the current build, passing).

Fixed, not re-reviewed: none. Open: none.

### Phase 2 (2026-12-17)

- **English approved** by the user ("Looks good"); Phase 2 ran in the same window at the user's
  request, after the context was condensed.
- **Splice (P2-1):** `school-at-a-glance` 653 kept, 108 added (1,102 words), 0 dropped per locale.
- **Translation (P2-2):** one translator per locale, each in its own scratch folder, wrote a
  stamp→translation map with its own self-check. The maps were checked centrally (every English
  figure present, no added figure, no bidi mark, no foreign script, length ratio, and the mission
  equal to the locale's Faith & Spiritual Life wording) and applied by `of`. Every translator's
  token check first read `650-seat` as `650-`; the digits were intact, and the central check strips
  the trailing hyphen.
- **Fixed at the hand spot-check (es):** *Casi $5 millones* (was *Cerca de*, "about"), *año de sus
  orígenes*, *Hacia el total…* (was the stiff *Para el total…*). hi read clean.
- **Keeps:** 11 name-only titles in every locale, plus `Gala` in es, ht, fr and it (the same word);
  `i18n:leaks` flags only `Gala` in this area. The two campaign names carry a gloss as the plan
  asks, where es, bn and ar keep earlier campaign titles bare; recorded in NOTES.md as deliberate.
- **Overlays (P2-3)** rebuilt in all nine locales (761 entries each). **NOTES.md (P2-4):** a dated
  *Charlotte Catholic added* paragraph with keeps, gender handling and soft spots.
- **Design project (P2-5):** `list_files` worked. *Home* re-captured at `fa5df8f7` (Charlotte
  Catholic 11 research areas, 600 source documents) and verified byte for byte; `app-css/`
  unchanged (all four chunk hashes match). The project has no Charlotte Catholic school page.
  `As Built - Index.md` gained a refresh note (verified byte for byte); `design-sync.md`'s coverage
  paragraph names the seventh school, its card table says 7, and its Index has a new row.
- **Checks:**
  - `npm run build` green across every chained gate (`check:live`, `check:runtime`,
    `check:dates`, `check:moneytext` included).
  - `check_figures.py` and `check:sepdrift` clean in all nine; `check:digits` 972 units, 0 to
    review.
  - `check:runtime`, `check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:currency`,
    `check:money` and `check:spans` pass.
  - `check_work_integrity.mjs` clean at HEAD; the four Latin-script locales read by hand.
- **Browser (installed Chrome, headless, every card open):** all nine locales (es, hi, fa, fr, it,
  te at 1280; fa, ar, bn, ht at 390): five cards with translated titles, 0 overflow, no verify
  text, 0 of 10 year spans drawn out of order in fa and ar. The only English left is kept names
  and the glossed campaign title. `audit:daterender` and `audit:mobile` at default scope pass (no
  render-code change).
