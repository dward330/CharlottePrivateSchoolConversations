---
name: addschoolglancecm
title: Add Carmel Christian School to School at a Glance (four tiles, five cards), English first
status: implemented
phases: 2
created: 2026-12-22
branch: feat/addschoolglancecm
prs: [624]
---

# Add Carmel Christian School to School at a Glance

## Goal

Give Carmel Christian's page the School at a Glance section seven schools already have: four
stat tiles and five cards (Students & Campus, The Faculty, Accreditation & Leadership, The
School's Finances, History). It is the area's eighth school. It works when the section renders
on `/school/carmel-christian/` between the Welcome Video and Latest News, every figure matches
its cited page, and all nine prose locales carry it.

## Context

- **The area is built; a new school is data only.** Registry, types and overlay loader:
  `src/data/schoolGlance.ts` (`SCHOOL_GLANCE_CARDS`, `GlanceIcon`, `GlanceWord`, `PROGRAMS`).
  One file per school in `src/data/schoolGlance/<slug>.ts`; rules in
  `src/data/schoolGlance/README.md`. Placement, contents lists, scroll boxes (more than six
  entries), the two-up layout and the NOT STATED legend are built in.
- **Mirror `src/data/schoolGlance/charlotte-catholic.ts`** (newest, reviewed) and
  `charlotte-christian.ts` (a school with an annual report): header comment, `src()` helper,
  source constants, card shapes, `verify` style.
- **Research record** (2026-12-22, uncommitted):
  `source-material/school-at-a-glance/carmel-christian/Carmel Christian - School at a Glance - Official Site Research.md`.
  Sources M1–M14 with URLs, every quote, *Stated two ways*, *Checked against the school's other
  cards*, *Not found*, *LEADs*. **Every printed figure must trace to it.**
- **How to read the sources.**
  - carmelchristian.org is an Edlio site. Plain `curl` worked until a scan of about 330 pages
    set off "Security Error… captcha challenge" (HTTP 429). Open the few pages needed **one at
    a time in Claude in Chrome**. If a captcha shows, never solve or work around it: stop and
    ask the user.
  - The Impact Report (M11) and strategic plan (M6) are page images on calameo.com. Turn pages
    in the viewer and zoom. It reopens on the last page viewed.
  - The profile (M2) is an image-only PDF; read it as an image.
- **The school is a ministry of Carmel Baptist Church** and files no Form 990. Its Impact
  Report publishes its yearly budget. The Carmel Educational Foundation (CEF) is a separate
  nonprofit that collects its gifts.
- **Carmel's division names are Elementary, Middle and High School**, so its cells say "High
  School students", not the "Upper School students" other schools use.
- **Facts other areas already print** (checked 2026-12-22):
  - Faith & Spiritual Life (`src/data/faithLife/carmel-christian.ts` ~lines 340–372, 479): the
    board as a church committee of twelve members with four-year terms, the Elder Liaison, the
    CEF's 7-person committee, the mission, and Jay Hancock as Head of School. All agree.
  - Financial Aid (`src/data/financialAidReports.ts`, Carmel's `fa-numbers`, ~line 2091): a tile
    reading `Not published` / `aid totals, averages, or budgets`. It is about aid, but beside a
    published school budget it reads as a contradiction (Step 7). The same box holds the CEF's
    Form 990 figures, which this area does not repeat.
  - Sports prints 29 teams (settled in plan `carmelrefresh`); the profile and report say 30. **No
    team count is printed here.**
  - College Support prints no enrollment figure.
- **Worded cell values are translated** (`WORDED_VALUES` in `scripts/i18n_fields.mjs`): here only
  `$1.5 million`. `K–5` and every other value stay figures.
- **Off Compare** (`COMPARE_DEFERRED_TOPICS`), so no Compare cells. Counted in the `/add-school`
  area floor.

## Decisions

- **GO, approved by the user 2026-12-22.** All five cards fill (the bar was 3 of 5).
- **Data only; no design step.** Every cell uses an existing icon and word chip.
- **Tiles: `1124` · `11:1` · `1993` · `18`.** No re-enrollment rate or alumni count is
  published, so the last two places take the next fill-ins, founding year and class size.
- **Enrollment is `1124`**, copied without a comma as the FAQ prints it. The profile says 1118
  and the Employment page 1140. The FAQ is a live page and the only one that names 2026–2027. A
  `verify` note records the others; the gap is too small to put in front of a parent.
- **The Endowment cell prints the Legacy Fund, `$323,235`**: the school calls it its
  quasi-endowment and publishes the balance itself.
- **No debt, anywhere** (user's standing rule, 2026-12-16). The report's "Regarding Debt"
  paragraph is the source for the 2017 building date. Print the date only: no project cost, no
  share, no balance.
- **The $106,500 allocation is left out**: it mixes financial aid with other uses, and aid
  belongs to Financial Aid & Tuition.
- **The first graduating class is not dated.** The school says "our 13 graduating classes" and
  never names the first; 2014 would be our arithmetic.
- **School colors and the seal's meaning are left out**: only a 2021–2022 handbook states them.
- **Second color: gold `#FACD01`**, the pair the school's Faith section already uses.
- **Plan name `addschoolglancecm`** follows the earlier schools (CM is the school's badge).

## Approvals needed

None. The area's design and its standing approval for any school's data points are from
2026-12-14, and no new shape needs a drawing.

## Source material

- The research record above: new, **uncommitted**. Step 3 commits and ingests it.

## Out of scope

- Compare rows for this area; any component, CSS or chrome-key change.
- Other Carmel cards, except the one Financial Aid label in Step 7.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancecm`.

2. **Re-read the live pages (required even on the same day).** The planning session could not
   read these a second time. In Claude in Chrome, one at a time:
   - M1 Start Here FAQ: "1124 students enrolled K-12 for the 2026-2027 School Year", "11:1";
   - M7 School Board: twelve members, four-year terms, Daniel Sanders as Chair, Patrick McCrory
     as Elder Liaison;
   - M9 Employment: "Each classroom in grades K-5 has a dedicated Teaching Assistant";
   - M13 Legacy Fund: "$1.5 million", "spring of 2024", "30th Anniversary";
   - M8 staff directory: the seven Executive Leadership Team names and roles;
   - M4 accreditations; M5 mission and the "2022-2027" goals line; M12 the CEF, 1998, 7-person
     committee.

   A moved figure: tell the user the old value, the new one and the URL, per `/implement`'s
   freshness rule. Add `### Re-verification <date> (plan addschoolglancecm, implement)` under
   the record's `## Method`.

3. **Commit and ingest the record.** Stage its explicit path, then run the
   `ingest-source-material` skill for topic `school-at-a-glance`, school `carmel-christian`.
   Expect `src/content/school-at-a-glance/carmel-christian.json`, the school's entry in
   `src/data/schools.json` and its `.claude/docs/school-at-a-glance/` note. If `schools.json`
   comes back reordered, restore HEAD's order and trailing newline. Revert any other school's
   note that changed only its date. `npm run check:metrics`: no new unmatched subtopic.

4. **Write `src/data/schoolGlance/carmel-christian.ts`**, exporting
   `carmelChristian: SchoolGlanceProgram`.

   - **Header comment:** the sources and how they were read; what is kept out on purpose (every
     student's and graduate's name in the Impact Report, the debt paragraph, the $106,500
     allocation, the CEF's Form 990, team and AP counts, the 2021–2022 handbook's facts); the
     facts restated from Faith & Spiritual Life; the colors.
   - **Source constants**, labels prefixed `carmelchristian.org — `. Copy URLs from the record's
     Sources table: FAQ (M1), PROFILE (M2, "2026–27 High School Profile (PDF)"), GUIDANCE (M3),
     WELCOME (M4), MISSION (M5), PLAN (M6, "Carmel Christian — Five-Year Strategic Plan (Calaméo,
     linked from Mission & Vision)"), BOARD (M7), STAFF (M8), EMPLOYMENT (M9), IMPACT_PAGE (M10),
     IMPACT (M11, "Carmel Christian — 2025–26 Impact Report (Calaméo, linked from the Impact
     Report page)"), GIVE (M12), LEGACY (M13), CARMEL_FUND (M14). Drop any that no card cites.
   - `colors: { brand: '#13294b', gold: '#FACD01' }`.
   - **`stats`**, in this order:
     - `{ value: '1124', label: 'students enrolled', note: '2026–27, kindergarten through grade 12' }`
     - `{ value: '11:1', label: 'students per teacher', note: 'the school’s student-to-teacher ratio' }`
     - `{ value: '1993', label: 'year founded', note: 'the high school opened in 2010' }`
     - `{ value: '18', label: 'average class size', note: 'from the school’s 2026–27 profile' }`

   - **`size`**. Headline: "Carmel Christian enrolled 1124 students for 2026–27, from
     kindergarten through grade 12. It has 11 students for each teacher, and the average class
     has 18." Cells:

     | # | icon | title | value | text |
     |---|---|---|---|---|
     | 1 | users | Students enrolled | `1124` | Kindergarten through grade 12, for the 2026–27 school year. |
     | 2 | users | High School students | `328` | Students in grades 9–12, from the school’s 2026–27 profile. |
     | 3 | users | Elementary and Middle School students | notStated | The school does not publish enrollment for these grades. |
     | 4 | chart | Students per teacher | `11:1` | The school’s student-to-teacher ratio. This is not the same as class size. |
     | 5 | monitor | Average class size | `18` | From the school’s 2026–27 profile. |
     | 6 | users | Grades served | `K–12` | A Christian, college-prep day school and a ministry of Carmel Baptist Church. |
     | 7 | heart | Families | `720` | Families with children at the school in 2025–26. |
     | 8 | clock | Hours of school | `1,260+` | School hours in the 2025–26 year. |
     | 9 | refresh | Re-enrollment rate | notStated | The school does not publish how many students return each year. |
     | 10 | cap | Seniors who started in kindergarten | `25` | Members of the Class of 2026 who attended from kindergarten through grade 12. |
     | 11 | globe | Graduating classes | `13` | The number of classes that have graduated, through the Class of 2026. |
     | 12 | pin | Campus | notStated | The campus is at 1145 Pineville-Matthews Road in Matthews. The school does not give its size. |

     Sources: FAQ, PROFILE, GUIDANCE, IMPACT, IMPACT_PAGE, WELCOME, EMPLOYMENT.
     `verify`:
     - "Enrollment: the FAQ says 1124 for 2026-2027; the 2026–27 profile says 1118; the Employment page says 1140 with no year. The FAQ is live and names the year."
     - "The FAQ prints 1124 with no comma; copied as printed."
     - "Families, school hours, the 25 seniors and the 13 classes are from the 2025–26 Impact Report, read by eye from page images."
     - "The first graduating class is not named by the school; no year is printed."

   - **`faculty`**. Headline: "Carmel Christian counts 124 full- and part-time faculty. Every
     classroom from kindergarten through grade 5 has its own teaching assistant." Cells:
     1. `users` "Faculty" `124`: "Full-time and part-time faculty in 2025–26, from the school’s Impact Report."
     2. `users` "Teaching assistants" `K–5`: "Each classroom in these grades has its own teaching assistant."
     3. `cap` "Advanced degrees" notStated: "The school does not say what share of its teachers hold one."
     4. `clock` "How long teachers stay" notStated: "The school does not give average tenure or years of experience."

     Sources: IMPACT, IMPACT_PAGE, EMPLOYMENT, STAFF.
     `verify`:
     - "The Academic Vision PDF says “Many of our teachers hold advanced degrees”. The staff directory lists each person's degrees; no count was made (it would be ours, not the school's)."

   - **`governance`**. Headline: "Cognia and the Association of Christian Schools International
     accredit Carmel Christian. Dr. Jay Hancock is Head of School, and a School Board made up of
     Carmel Baptist Church members oversees it." One group, entries:
     - `accredited` "Cognia": "A body that accredits schools across the country."
     - `accredited` "Association of Christian Schools International": "A Christian school association (ACSI) that also accredits schools."
     - `member` "Associations": "The North Carolina Association of Independent Schools (NCAIS), the North American Coalition for Christian Admissions Professionals (NACCAP) and Southern Baptist Association Christian Schools."
     - `head` "Dr. Jay Hancock, Head of School": "The School Board appoints the Head of School, who hires the staff and runs the school day to day."
     - `leader` "Dr. Chris Fryar, Associate Head of School": "A member of the school’s seven-person Executive Leadership Team."
     - `leader` "Division principals": "Lori Deason leads the Elementary School, Wendy Grace the Middle School and Sheila Nelson the High School."
     - `leader` "Executive directors": "Gwen Bennett leads Advancement, and Lesley Volker leads Spiritual Life."
     - `board` "School Board, 2026–27", `href` BOARD: "A standing committee of Carmel Baptist Church, made up of twelve church members who serve four-year terms. It approves the yearly budget. Daniel Sanders is chair, and Patrick McCrory is the Elder Liaison."
     - `board` "Carmel Educational Foundation", `href` GIVE: "A nonprofit started in 1998 that receives gifts to the school. Carmel Baptist Church appoints its 7-person committee, which is separate from the School Board."
     - `mission` "The school’s mission", `href` MISSION: "“Carmel Christian School exists to provide an excellent education built on biblical truth which equips students to reflect Christ to the world.”"
     - `mission` "Core values": "Centered on Christ, grounded in God’s Word, excelling in education, driven by discipleship and partnered with families."
     - `plan` "Five-Year Strategic Plan, 2022–2027", `href` PLAN: "Five goals: student discipleship, strong academics, keeping good teachers and staff, a united and diverse community, and planning for money and buildings."
     - `motto` "Scientia et Sapientia in Christo": "The Latin motto on the school seal. It means “knowledge and wisdom in Christ.”"

     Sources: WELCOME, PROFILE, GUIDANCE, STAFF, BOARD, GIVE, MISSION, PLAN, IMPACT, IMPACT_PAGE.
     `verify`:
     - "The profile lists AdvancEd/Cognia, ACSI, NCAIS, NACCAP and Southern Baptist Association Christian Schools under one “Accreditations/Affiliations” heading. The Welcome page puts only Cognia and ACSI under Accreditations, so the others print as memberships."
     - "The board page says twelve members and lists thirteen names, one the Elder Liaison. Faith & Spiritual Life prints twelve too."
     - "The motto's English is a plain translation; the school's own gloss is only in its 2021–2022 handbook (“truth and knowledge in Christ”)."
     - "The Head of School's start date is not published."

   - **`finances`**. Headline: "Carmel Christian budgeted $18,200,382 for 2025–26, with 93.5%
     coming from tuition and fees. Gifts to its foundation came to $787,088." Cells:

     | # | icon | title | value | text |
     |---|---|---|---|---|
     | 1 | doc | Yearly budget | `$18,200,382` | Planned income and spending for 2025–26, from the school’s Impact Report. |
     | 2 | bars | Tuition’s share of income | `93.5%` | Tuition and fees in the 2025–26 budget. Other income made up 6.5%. |
     | 3 | bars | Salaries and benefits | `74%` | Their share of planned 2025–26 spending. |
     | 4 | bars | Operations | `14.5%` | Their share of the same budget. Student activities took 5%, academics and administration 4%, and advancement (fundraising and outreach) 2.5%. |
     | 5 | heart | Gifts, 2025–26 | `$787,088` | Received by the Carmel Educational Foundation from parents, grandparents, alumni, businesses and friends. |
     | 6 | heart | Carmel Fund campaign | `$395,315` | The largest part of those gifts. More than 400 families gave in two weeks. The fund pays for campus upgrades, classroom ideas and financial aid. |
     | 7 | heart | Set aside for classrooms | `$270,000` | Foundation money for 2026–27: music room updates, a new computer lab, STEM, discipleship and teacher programs. |
     | 8 | heart | Set aside for campus | `$160,500` | Foundation money for 2026–27: the auxiliary gym, sound systems, display cases, a utility vehicle and a study of athletic facilities. |
     | 9 | bank | Endowment | `$323,235` | An endowment is money a school invests and draws on each year. This is the balance of the Legacy Fund, started in 2024. |
     | 10 | bank | Legacy Fund goal | `$1.5 million` | The first amount the school hopes to raise for the fund. |

     `href`: cell 6 CARMEL_FUND; cells 9 and 10 LEGACY.
     Sources: IMPACT, IMPACT_PAGE, GIVE, CARMEL_FUND, LEGACY.
     `verify`:
     - "The Impact Report also has a “Regarding Debt” paragraph. It is left out on purpose (user, 2026-12-16: no debt on any Glance card). Do not add it back."
     - "Budget figures are budgeted, not actual. Percentages keep the report's decimal (the Charlotte Christian precedent, user, 2026-12-16)."
     - "Endowment: the report calls the Legacy Fund an “unrestricted, quasi-endowment”. The school files no Form 990; the foundation's own filing is in Financial Aid & Tuition."
     - "The foundation also set aside $106,500 for financial aid, conferences and a teacher fund; left out because it mixes in aid."
     - "The $395,315 is the campaign's total in the 2025–26 donations chart; “more than 400 families within the two-week campaign” describes the fall campaign. The report does not say all of the $395,315 came in those two weeks, so the text must not either."

   - **`history`**. Headline: "Carmel Christian was founded in 1993 and opened its high school
     in fall 2010. Thirteen classes have graduated." One unheaded group:
     - `1993` "The school is founded": "Carmel Christian begins as a ministry of Carmel Baptist Church." **Only if Step 2 finds a page saying the church founded it; otherwise:** "The year on the school’s seal."
     - `1998` "Carmel Educational Foundation", `href` GIVE: "The nonprofit that receives gifts to the school is set up."
     - `2000` "The Cougar": "The school picks the Cougar as its mascot."
     - `2010` "The high school opens": "It starts in the fall."
     - `2017` "Student Center and gym": "The school and Carmel Baptist Church build a Student Center and add to the gym."
     - `2021` "Mission Forward": "A one-year plan made during the pandemic."
     - `2022–2027` "Five-Year Strategic Plan", `href` PLAN: "Five goals guide the school through 2027."
     - `2024` "The Legacy Fund", `href` LEGACY: "The school marks its 30th anniversary in the spring by starting an endowment."
     - `2025–26` "A graduate’s child enrolls": "For the first time, the child of a graduate starts kindergarten."
     - `2026` "Thirteen graduating classes": "The Class of 2026 is the thirteenth to graduate."

     Sources: PROFILE, GUIDANCE, IMPACT, IMPACT_PAGE, GIVE, PLAN, MISSION, LEGACY.
     `verify`:
     - "2017: the date is from the Impact Report's debt paragraph; its cost and debt figures are left out on purpose."
     - "No founders, past heads or first graduating class are published."
     - "The 2025–26 kindergarten entry names no one; the report names the graduate and the child."

5. **Register the school.**
   - `src/data/schoolGlance.ts`: import `carmelChristian`, add `'carmel-christian': carmelChristian`
     to `PROGRAMS` after `cannon`, and name the school and plan in the comment above it.
   - `src/data/schoolGlance/README.md`: add the school to the intro, and to *Rules* its
     dependents (Faith & Spiritual Life: the twelve-member board, four-year terms, Elder
     Liaison, the CEF's 7-person committee, the mission). Say it files no Form 990 and that its
     finances come from its Impact Report.
   - `src/data/newContent.ts`, under *School at a Glance*:
     `{ kind: 'area', school: 'carmel-christian', area: 'school-at-a-glance', addedOn: '<UTC merge date>' }, // plan addschoolglancecm`.
     Set the date to the real UTC merge day before merging.

6. **Dependents and schema.**
   - `scripts/data_dependents.json`: widen the Faith field in the `school-at-a-glance` entry with
     Carmel's facts above, and the School at a Glance field in the `faith-spiritual-life` entry
     to match. In the Financial Aid field, note that Carmel's budget prints here and its
     `fa-numbers` tile must stay limited to aid.
   - `scripts/gen_data_schema.mjs`: extend the area's dependents paragraph the same way. Then
     `npm run schema` and `npm run check:schema`.
   - `.claude/docs/DATA-SCHEMA.md` must show the school in §1 and every data point first carried
     here: High School students, Elementary and Middle School students, Families, Hours of
     school, Seniors who started in kindergarten, Graduating classes, Teaching assistants, Yearly
     budget, Operations, Carmel Fund campaign, both Set aside cells, Legacy Fund goal. If one is
     missing, fix the generator, never the doc.
   - `npm run dependents` prints the widened items; run
     `node --test scripts/notify_dependents.test.mjs` (or the runner its header names).
   - `npm run coverage:floor` before and after. Carmel gains one area and the printed bar should
     not move. Record both.

7. **Financial Aid label.** In `src/data/financialAidReports.ts`, Carmel's `fa-numbers` tile
   only (~line 2091, not the same string at ~line 1023 for another school): change
   `aid totals, averages, or budgets` to `aid totals, averages, or aid budgets`.

8. **Checks and browser.**
   - `npx tsc -b`; `npm run build`; `npm run check:plain` (0 flagged in the new file);
     `npm run check:spelling`; `npm run check:consistency`, then `-- --report` (no new conflict
     on 1124, 328, 720 or 124).
   - **Student-name check** on the data file, ingested JSON, docs note, record and schema doc.
     The Impact Report is full of student and graduate names; none may appear.
   - **Debt check:** the record keeps the debt line under `## Method` only. Grep the same files
     for `debt`, `lender`, `10.4` and `1,289,171`. Only the `verify`
     notes and header comment may mention debt, without a figure. The generated note and content JSON
     may carry the `## Method` line only where Method text never renders on the page; confirm
     that in the browser.
   - **Installed Chrome, headless** (never wait on `networkidle`), from
     `npm run build && npx vite preview`, every card open, at 1280 light, 1280 dark and 390:
     section order Welcome Video → School at a Glance → Latest News; four tiles; cards two-up
     when closed with History across the last row; NOT STATED chips 3 / 2 / 0 / 0 / 0 with the
     legend on the first two cards only; Leadership under "13 entries" and History under "10
     entries" in scroll boxes; every `href` right; gold legible in both themes; no `verify` text;
     0 horizontal overflow; `#school-at-a-glance/history` lands and opens; the NEW flag shows on
     the area.
   - `npm run audit:mobile` at default scope, logged to a file.

9. **Commit** explicit paths only, after `git status --short`.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

If that review finds a bug, check whether `DATA-SCHEMA.md` needs a rule for it, and say so
either way.

### Phase 2 — Every other locale

Only after the user confirms the English. Overlay prose only, for every locale in
`PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar. No chrome key
changes. Two topics: `school-at-a-glance`, and one unit in `financial-aid-report`.

1. **Splice, never re-extract:** `node scripts/i18n_splice_work.mjs --lang <code> --topic <topic>`
   for both topics. Expect 0 dropped in School at a Glance and at most the one replaced label in
   Financial Aid.
2. **Translate** per `.claude/docs/prose-translation-architecture.md` and the *School at a
   Glance* sections of `src/data/overlays/NOTES.md`.
   - Figures char-for-char: `1124`, `11:1`, `1,260+`, every dollar amount and percentage, and
     the spans `2025–26`, `2022–2027`. In `$1.5 million`, translate the word only.
   - Keep in English: Carmel Christian, Carmel Baptist Church, Carmel Educational Foundation,
     Legacy Fund, Carmel Fund, Mission Forward, Cognia, the association names, the Latin motto,
     every person's name, Elementary / Middle / High School as each locale already treats them on
     Carmel's page.
   - The mission, School Board and foundation wording must match each locale's Faith & Spiritual
     Life overlay for this school.
   - Area names use that locale's `topics.<slug>`. Never add a bidi mark to data. Parallel
     translators each get their own scratch folder.
3. **Build** with `node scripts/i18n_build_overlay.mjs --topic <topic> --lang <code>`.
4. **NOTES.md:** a dated *Carmel Christian added* paragraph.
5. **Design project** (slug `61c27c59-5840-4642-8db0-3a225d662262`): `list_files` first; if it
   fails, stop and ask the user to reconnect the Claude artifacts connector. Re-capture *Home*
   (area counts move) and Carmel's school page if one exists (`design:capture` →
   `publish_files` → `design:verify`). Update `.claude/docs/design-sync.md`'s coverage
   paragraph to eight schools.
6. **Commit, push, PR, flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| The research record; `src/content/school-at-a-glance/carmel-christian.json`; `src/data/schools.json`; `.claude/docs/school-at-a-glance/**`; `.claude/docs/INDEX.md` | new, then ingested |
| `src/data/schoolGlance/carmel-christian.ts` | new |
| `src/data/schoolGlance.ts`, `src/data/schoolGlance/README.md`, `src/data/newContent.ts` | registration |
| `src/data/financialAidReports.ts` | one label |
| `scripts/data_dependents.json`, `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | dependents, regenerated schema |
| `src/data/overlays/{school-at-a-glance,financial-aid-report}.<lang>.json` and work files, `NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |

## Verification

### Phase 1 — English

- [ ] Step 2's pages re-read and recorded
- [ ] `npx tsc -b` and `npm run build` pass (every chained gate)
- [ ] `check:metrics`, `check:plain`, `check:spelling`, `check:consistency` and `check:newcontent` clean
- [ ] `DATA-SCHEMA.md` lists the school and every new data point
- [ ] Student-name check and debt check clean
- [ ] Browser check, every item in Step 8
- [ ] `audit:mobile` (default scope) passes; `coverage:floor` before and after recorded

### Phase 2 — Locales

- [x] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [x] `python3 scripts/check_figures.py --topic <topic>`; `npm run check:sepdrift -- --lang <code>`; `npm run check:digits` reviewed
- [x] `npm run i18n:leaks -- --lang <code>`: only documented keeps
- [x] `check_work_integrity.mjs` clean; hand spot-check in es and hi
- [x] Chrome with every card open: es, hi, fa at 1280; fa and ar at 390; spans in order in RTL; no English sentence left
- [x] `audit:daterender` and `audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| The site still shows a captcha at Step 2 | Never work around it; ask the user to open the page, or wait |
| Debt figures leak through the ingested record | Step 8's debt check |
| A graduate's name leaks from the Impact Report | The record holds none; Step 8's name check |
| A figure misread from a page image | Finance figures, 720, 124 and 1,260+ were zoomed; re-zoom the 25 seniors and 13 classes in Step 2 |

## Open questions

- None blocking. The 1993 History line has a stated default (Step 4).

## Implementation notes

**Phase 1 built 2026-12-22.** Differences from the plan:

- **Captcha.** carmelchristian.org still showed one at Step 2. The user completed it, and nine
  pages were then re-read one at a time. Every value matched.
- **Grades served** says "A Christian, college-prep school", without "day": no page read uses it.
  "A ministry of Carmel Baptist Church" is from What We Believe, so that page (M15) joined the
  Students & Campus sources and the Welcome page, which states none of its facts, left them.
- **1993** reads "The year on the school's seal.", the plan's fallback: no page says who founded
  the school.
- **2017** reads "A Student Center and an addition to the gym are built." The report does not
  plainly say who built them.
- **Carmel Fund** says "in the two-week fall campaign", closer to the report than "in two weeks".
- **Ingest.** Other schools' notes that changed only their rebuild date were restored.
  Charlotte Catholic's note was also restored; it is behind its own source record (its
  re-verification section is missing), which is outside this plan.
- **Mobile audit** ran as a full sweep by itself, because `newContent.ts` has no scope rule. Passed.
- **Coverage floor:** Carmel went from 9/13 to 10/13 areas; the bar did not move.

### Adversarial review 2026-12-22

**Pass 1:** 6 found, 6 confirmed, 0 rejected, 6 fixed, 0 declined.

1. Endowment balance undated: fixed (names the 2025–26 Impact Report).
2. 2024 History entry credited the school, not the foundation, and overstated "set out to": fixed.
3. The Executive Director of Spiritual Life not registered as a shared fact: fixed.
4. Our translation of the motto sat in quotation marks: fixed.
5. No Implementation notes: fixed (this section).
6. The Academic Vision PDF had no URL in the record: fixed (M16).

**Pass 2 (on the pass-1 fixes):** 1 found, 1 confirmed, 0 rejected, 1 fixed, 0 declined.

1. The research record's own list of facts shared with Faith & Spiritual Life left out the
   Executive Director of Spiritual Life: fixed.

**Pass 3 (on the pass-2 fix):** 0 found. **Pass 4:** skipped, nothing changed after pass 3.
Nothing is open, and nothing was fixed without a re-review.

**DATA-SCHEMA.md:** the review findings needed no new rule. The doc's list of Carmel's shared facts
gained the Executive Director of Spiritual Life.

**Before merging:** set the `newContent.ts` entry's `addedOn` to the real UTC merge date.

### Phase 2 built 2026-12-22

The user approved the English (2026-12-22) and Phase 2 ran in a fresh window, as planned.

- **Splice:** 761 kept, 89 added, 0 dropped in School at a Glance per locale; Financial Aid gained
  its one label (`680f6575`) with 0 dropped, not "at most one replaced", because the old label's
  stamp is still extracted. es kept its old wording, which already said "aid budgets".
- **Mission:** `1fbdef1b` has the same stamp as Carmel's Faith & Spiritual Life mission, so each
  locale's shipped quote was copied byte for byte; nine translators did the other 88 units, one
  per locale in its own scratch folder, applied centrally by stamp.
- **Checks:** build green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext` among
  its gates); `check_figures.py` (both topics) and `check:sepdrift` clean in all nine;
  `check:digits` 810 units, 0 to review; `check:fr`, `check:fa`, `check:hi`, `check:bidi`,
  `check:currency`, `check:money`, `check:spans` pass; `i18n:leaks` shows only the five keeps
  (Cognia, ACSI, Carmel Educational Foundation, Mission Forward, the motto), identical in all
  nine; `check_work_integrity.mjs` clean at HEAD (before the commit it counted the splice growth,
  as every earlier splice did). es and hi spot-checked by hand.
- **Browser:** real Chrome, headless, every Glance card open, in all nine locales (es, hi, fa, fr,
  it, te at 1280; fa, ar, bn, ht at 390): five cards, 0 overflow, no verify text, 0 of 19 year
  spans out of order in fa and ar. The only English left is kept names.
- **Audit scope:** the default scope widened to a full sweep because `newContent.ts` has no scope
  rule, as in Phase 1, where the full mobile sweep already passed. `audit:daterender` and
  `audit:mobile` (all nine locales, 320–390px) ran with `--since 2769123d`, the approved English,
  which scopes them to the translated cards. Both pass.
- **Design project:** `Home` re-captured at `64e63d32` (Carmel 12 areas, 609 source documents)
  and verified byte for byte; `app-css/` unchanged; `As Built - Index.md` gained a refresh note.
  The project has no Carmel school page. `design-sync.md` updated to eight schools.
