---
name: carmelrefresh
title: Refresh Carmel Christian from its live site — the 2026–27 High School Profile (Class of 2026 scores, May 2026 AP, 19 more colleges), the 2027–28 course guide, the newly published enrichment and music lessons, the 2026–27 arts season and festival results, and two NCISAA title corrections
status: implemented
phases: 2
created: 2026-12-19
branch: fix/carmelrefresh
prs: [602]
---

# Refresh Carmel Christian from its live site

## Goal

The user asked (2026-12-19) for five Carmel Christian pages to be checked for new or updated
data. All five were read in Claude in Chrome, along with the pages they link. Five research
areas on Carmel's school page, and ten of its Compare cells, are behind the school's own
live pages:

1. **College Support** still shows the Class of **2024** (2024–25 profile) and a **2023** AP
   figure. The school now publishes a 2026–27 profile with Class of **2026** ranges, **May 2026**
   AP results and a 172-college acceptance list that adds **19 colleges**, among them five Ivy
   League universities (Ivy cell 1/8 → 6/8).
2. **Course Offerings** is built from the 2026–27 guide. The school now links only the
   **2027–28** guide. Geometry and Algebra II are replaced by Math 3, Honors Spanish IV is gone,
   Honors Personal Finance is new, and three courses are renamed (92 → 90 entries).
3. **After School** says the enrichment and music list is "not yet published". It is: three
   enrichment classes with prices, and private lessons in four instruments at $42 a lesson.
4. **The Arts** says no festival result is published and that a Carowinds result "could not be
   confirmed". The profile prints both, plus the 2026–27 season.
5. **Sports** omits a 2019 NCISAA boys tennis title (Division II) and calls the 2018 basketball
   title 3A when it was 2A. Both were checked against the NCISAA's own brackets.

**Done when** Carmel's school page and Compare cells match the live site for every item below,
in all ten locales, and `npm run build` exits 0.

## Context

Line numbers are from `main` at `cf9fa9d7`. Re-check them before editing.

**Everything a step needs is in the research records** (listed under *Source material*), which
hold the verbatim quotes, the tables and the URLs. This plan says what to change; the records
say what the school published. Do not re-fetch unless a step says so.

### College Support — `src/data/collegeSupportPrograms/carmel-christian.ts` (734 lines)

- `SCHOOL_PROFILE` (L43–44) points at `High_School_Profile_24-25.pdf`. Header comment L1–26.
- `colleges` (L47–~266): `{ name, cats }` rows, transcribed from the College Acceptances page,
  214 colleges (217 rows; three repeats). Rank labels resolve at render from
  `src/data/collegeRankings.ts` via `rankLabelFor(name)`; homepage links from
  `src/data/collegeUrls.ts` via `urlFor(name)`. `cats` is hand-typed; `check:buckets` holds
  `nu75`/`lac75` to the rank label (it does **not** check `ivy`, `ivyplus`, `p4`, `hbcu`).
- `transcript` (L407–457): the AP card. Headline, subhead, four stats, three depth items and the
  trust item are built on the 2023 AP School Honor Roll post (73% / 80% / 19% / 14 / 21) and the
  2024–25 weighting. `merit: []`. Flag 1 (`verify`, Honor Roll year); flag 2 (`gap`, "No yearly
  record of National Merit / College Board honors is published").
- `outcomes` (L556–600): headline "214 colleges …", stats `214` / `1 of 8` / `30` / `8`, six
  `buckets`, `collegesTotal`, the Xavier `verify` flag, sources.
- `wholeClass` (L635–689): Class of 2024 SAT/ACT/GPA tables, `gpaNote`, `middle` (names Princeton
  and Duke), sources.
- `verdict` (L692–733): subhead "the latest profile could not be located"; points "The AP story
  is broad" (73/80/19), "Outcomes show breadth" (214, Princeton and Duke) and "The weighting
  changes with the Class of 2026"; checklist item 2 asks for the current-year profile.

### Compare — `src/data/metricValues.ts`

| Row | Carmel lines | Today |
|---|---|---|
| `us-courses` (L231) | 241, 269 (qual) | `'92'`, scope "2026–27 … guide" |
| `advanced-courses` (L281) | 296 | `'16 AP'` (comment says 2026-27 guide) |
| `us-departments` (L343) | 353 | `'9'` (unchanged) |
| `sat-scores` (L375) | 386, 399, 412 | `1060–1260`, `(Class of 2024)` |
| `act-scores` (L436) | 447, 460, 473 | `22–30`, `(Class of 2024)` |
| `ap-performance` (L493) | 495 (row `note`), 503, 518, 534 (qual) | `73%`, `(2023)`, share of seniors |
| `ap-top-scores` | 552 | `null` (keep; update the comment) |
| `bucket-ivy` … `bucket-hbcu` (L575–863) | 590/613, 640/663, 690/713, 740/763, 790/813, 840/863 | counts from `cats` + quals naming colleges |
| `ensembles` | 1764 | comment cites "the 2026-27 guide" |

### Course Offerings — `src/data/courseOfferings.ts`, `CARMEL_CHRISTIAN` (L6533)

The High School division (L6535 on) has a header comment (L6539–6542), `teaser` (L6543–6544),
`source`, `sourceUrl` (old flipbook `003203619b939a7cb178b`) and nine `departments`, one row per
level, each with a short `description` derived from the title only (keep that convention). The
Middle School division is **out of scope**. `scripts/data_dependents.json` entry
`course-offerings` lists every restatement; it is walked in step 9.

### After School — `src/data/afterSchoolPrograms/carmel-christian.ts` (302 lines)

The `dayInside` block: `catalogTitle` 'Enrichment & music lessons' (L227), `catalogIntro`
(L229–230, "not yet published"), `dayFilters: []`, `gradeFilters: []`, `classes: []` (an empty
`classes` array **omits the catalog block**, `src/data/afterSchool.ts:288`), and the `gap` flag
(L235–238). The verdict restates the gap: L260 ("the missing enrichment list"), L271 (watch-out)
and L280 (visit question). Header comment L13–14. Class type: `EnrichmentClass`
(`src/data/afterSchool.ts:244`): `name, desc, day, days?, grades, gradeLabel, fee`. A filled
catalog with day and grade filters to mirror: `src/data/afterSchoolPrograms/cannon.ts` (L220–221,
grades JrK–8) or `providence-day.ts` (L284–285).

**Day labels are a closed chrome vocabulary.** `dayLabel()` (`src/components/AfterSchool.tsx:68`)
looks up `afterSchool.day_<slug>`; existing keys are `day_Mon/Tue/Wed/Thu/Fri/MonWed/Halfday`.
Music lessons need **`Mon–Thu` → `afterSchool.day_MonThu`**, a new key in all ten
`src/locales/*.json` (en in Phase 1, nine in Phase 2). `check:chrome` reports it "awaiting
translation" (exit 0) between the phases.

### The Arts — `src/data/artsPrograms/carmel-christian.ts`

`CC_GUIDE_HS` (L43, old flipbook) and the L313 source label; `theatre.season` (L132–146: a Fall
row 2025-26 and a Spring row 2025-26/2024-25); `theatre.venueNote`; `music.boardNote` (L217) and
`music.ladder` (L219–233), whose third item says no festival result is published and Carowinds
"could not be confirmed", plus `ladderNote` (L235); `visual.headline` (L243, "the 2026–27 course
guide"). Comment L97 cites the 2026–27 guide. The Blumey `ledger` was built from Blumenthal's own
PDFs (consistency4 entries in the Arts record).

### Sports — `src/data/sportsPrograms/carmel-christian.ts`

`overview` headline (L27) and tile (L32): "29 teams". `record.headline` (L106): "Four recent
NCISAA titles …". Matrix `rows` (L114 on): Boys Basketball note (L122) "Back-to-back 3A in 2018 &
2019"; Boys Tennis cells (L145–149) `NONE, NONE, STATE 17–0`, note "4A champion 2025 …". Columns
are `'2019 & 2020 finals' | '2021 & 2022 finals' | '2023 to 2026 finals'`. Matrix sources (L200
on). The Cup `pointSources` (L77–80) cover the Cup window 2020–26 only and **do not change**;
`check:consistency` R13 checks Cup sources against the matrix, not the other way, so a 2019
matrix cell is safe.

### Stale citations

The two **404** citations to `HS_Graduation_Requirements_26_27.pdf` (Faith L68, Clubs L27) were
**already fixed in PR #601** (2026-12-19, split out of this plan at the user's request). They now
cite the 27-28 PDF. Do not redo them. What is left:

| File | Line | Cites | Status |
|---|---|---|---|
| `src/data/courseOfferings.ts` | 6546 | flipbook `003203619b939a7cb178b` | 200, no longer linked |
| `src/data/artsPrograms/carmel-christian.ts` | 43, 313 | same flipbook | 200, no longer linked |

Replacement: `https://www.calameo.com/read/0032036193f3204704d93`. The Bible courses and credits are
unchanged in 2027–28, so the Faith card's text and the `faith-classes` cell stay as they are.

### The locale layer

Topics touched: `college-support`, `course-offerings`, `after-school`, `the-arts`, `sports`,
`metric-values` (accessor `VALUE_METRICS`), maybe `faith-spiritual-life` and `student-clubs`
(only if a changed source label is extracted). `PROSE_TRANSLATED`: `es, bn, ht, te, fr, fa, it,
hi, ar` (`src/lib/i18n.ts:183`). Work files: `src/data/overlays/work/<topic>.<lang>.json`.
Mechanism: `.claude/docs/prose-translation-architecture.md`. **This plan inserts and removes
array rows** (course rows in Mathematics, Social Studies and World Languages; `classes`;
`theatre.season`; maybe `music.ladder`), so `at` paths after an insert or removal shift. That is
why Phase 2 measures from a fresh extract and splices by stamp.

## Decisions

- **Course Offerings moves to the 2027–28 guide** (user, 2026-12-19). The school's pages link
  only that year, and families applying now (deadline February 3, 2027) enter in 2027–28.
- **Count the guide the consistency5 way** (one entry per level; a grid name with level bullets
  counts as Standard plus those levels). Result: **90 entries, 16 AP, 9 departments**. Recount
  distinct titles by the same rule as the 69 of 2026–27.
- **The AP card leads with the May 2026 profile figures.** The 2023 Honor Roll figures (Platinum,
  73% / 80% / 19%, 14 courses / 21 sections) stay as one dated depth item, with the existing
  year `verify` flag. They are no longer the headline or the Compare value. `merit` stays empty:
  two profile years (2024, 2026) are not the multi-year ledger that block charts.
- **`ap-performance` becomes `96%` `(2026)`, a share of AP students** (143 took exams). It is the
  same basis as Gaston Day's, and the row note says so.
- **Acceptance lists merge, never replace** (standing rule). Every shipped row stays; the 19
  colleges are added; the headline and buckets are recounted from `cats`.
- **Where the profile names a specific campus for a shipped broader name** (Colorado → Boulder,
  Maryland → College Park, Missouri → Columbia, Wisconsin → Madison), **rename the shipped row**
  to the campus the profile prints, if `rankLabelFor()` and `urlFor()` still resolve it. Add an
  alias in the master where they do not. The count does not change. UW–La Crosse is a separate
  campus and is added.
- **Ambiguous identities stay out of every bucket**: "Saint Mary's College" (Indiana or
  California) and the already-shipped "Xavier University". Record the reading in a `verify` flag.
- **New college names are stored as the school prints them** (the list is a transcription),
  except where a master already holds the same institution under another form and no alias
  exists. Then add the alias, never re-type the master.
- **Music lessons show only "$42 / lesson".** The school's 2026–27 price sheet prints 2025–26
  semester dates, and two of its annual rows do not add up. Its semester totals are not shown.
- **Enrichment dates come from the class pages** (Jan 25 – Mar 22, 2027), not the Policies PDF
  (Jan 26 – Mar 30) or the calendar (ends Mar 26). The class pages list each session's date.
- **Each enrichment class is one row for K–5** where the fee is the same for both bands
  (KidCreate, Limelight Kids); the `desc` gives both times. Chess Club is grades 1–5 only.
- **Sports: add the 2019 Division II boys tennis title; correct 2018 to 2A.** Both are from the
  NCISAA's own brackets (Sports record, Method 2026-12-19). The tennis title goes in the
  `2019 & 2020 finals` column. Its record is `17–2`: the champion slot shows it, and the path
  (14–2 seed, bye, three 5–0/5–0/5–1 wins) adds up. Do not type a 2018 basketball record; its
  slot records do not add up.
- **Individual titles (golf, swimming) and pre-2019 titles are not added.** The matrix window is
  2019–26 and counts team titles.
- **Team count stays 29 unless the athletics site supports 30.** The profile says 30. Recount
  from the live athletics pages (Sports record S1/S2). If the site still lists 29, keep 29 and
  add a `verify` flag that the profile says 30.
- **The profile's "8 Student-Athletes signed" is not merged** into the College Pipeline. It has
  no class year, and the pipeline counts named commitments.
- **No new card, section, tile, Compare row or metric key.** The After School catalog block
  already exists in the component and renders for five schools; filling `classes` is data. No
  NEW-flag entry is needed (no new card, area, school or Compare cell).
- **School at a Glance is not built for Carmel.** The profile's enrollment, class size and staff
  facts are recorded for a later `/school-at-a-glance` run and are not used here.

## Approvals needed

**None.** Every change is data inside existing cards and Compare cells. It adds one chrome
value to the closed day vocabulary (`afterSchool.day_MonThu`), which is a translation key for a
new data value, not a layout or component change.

This is **not** deploy authorization. Merge and stop.

## Source material

Written during planning (2026-12-19), **uncommitted**. `/implement` ingests them first (step 2).

- **New:** `source-material/college-support/carmel-christian/Carmel Christian - College Support - High School Profile 2026-27.md`:
  the whole profile, the 172-college list, the diff against the shipped 214, and the College
  Acceptances page re-read (three additions there too). Its subtopic "High School Profile
  2026-27" folds onto `outcomes` through the `/school profile/i` rule (`src/lib/metrics.ts:259`),
  as the 2024–25 record does.
- **Appended:** `source-material/course-offerings/carmel-christian/Carmel Christian - Course Offerings - Curriculum Guide.md`,
  Method "Re-verification 2026-12-19": every page of the 2027–28 guide read in Chrome, the
  department table and the change list.
- **Edited and appended:** `source-material/after-school/carmel-christian/Carmel Christian - After School - Extended Day.md`:
  the stale Enrichment paragraph and flags updated, and a new `## Method` with the enrichment
  classes, policies, calendar, music lessons, price sheet and its defects, and the Timothy
  Project.
- **Appended:** `source-material/the-arts/carmel-christian/Carmel Christian - The Arts - Deep Research.md`,
  Method "Re-verification 2026-12-19": the profile's arts block, the Awards page (student names
  withheld), the 2026–27 season and the Auditions tab.
- **Appended:** `source-material/sports/carmel-christian/Carmel Christian - Sports - Redesign Research 2026.md`,
  Method "Re-verification 2026-12-19": the profile's athletics block and the two NCISAA bracket
  checks.

**No student is named in any of them.** The Awards page and the profile name students; the
records give the award and the role only. Keep it that way in every file, commit and PR.

## Out of scope

- Deploying.
- The Middle School course division, School at a Glance, Summer Programs (the page still shows
  2026, matching the card), Faith & Spiritual Life text, Admissions.
- The College Pipeline ledger and the Cup ledger.
- Pre-2019 titles and individual golf and swim titles.
- A music-lesson fee tile, a "registration full" tile, or any other new tile.

## Steps

Two phases: this changes research prose reached by the overlay layer, and adds one chrome key.

### Phase 1 — English

1. **Branch.** `git checkout main && git pull`, then `git checkout -b fix/carmelrefresh`. The five
   research records are uncommitted in the working tree; confirm with `git status --short`
   that they are the only Carmel source-material changes, and carry them onto the branch.

2. **Ingest.** Run the `ingest-source-material` skill. Expect `.claude/docs/` notes for the five
   areas, `src/content/{college-support,course-offerings,after-school,the-arts,sports}/carmel-christian.json`
   and probably `src/data/schools.json` to change. If `schools.json` shows a large reorder, restore
   HEAD's order (memory: two-topic ingest reorders the manifest). Run `npm run check:metrics`: the
   new profile file must fold onto `outcomes`, with no ⚠️ unmatched subtopic. **Commit the ingest
   on its own**, staging explicit paths.

3. **College Support: the profile and test ranges** (`collegeSupportPrograms/carmel-christian.ts`).
   - `SCHOOL_PROFILE` → `https://www.carmelchristian.org/pdf/Carmel%20Christian%20School%20High%20School%20Profile%2026-27.pdf`.
     Update the comment above it and the header comment (L15–22): the current profile is
     2026–27; it is image-only.
   - `wholeClass`: headline → the 2026–27 profile, Class of 2026. Both `hint`s → `— Class of 2026`.
     Rows: SAT `1050–1340`, ACT `18–27`, weighted `3.20–4.18`, unweighted `3.14–3.86`. `gpaNote`:
     Class of 2026. Add one sentence to the GPA table `note` or `gpaNote`: the Class of 2026 is
     the first class on the new weighting (honors +0.5, AP +1.0), so its weighted range is not
     comparable with earlier classes. Sources → the 2026–27 profile.
   - `transcript.trust[0]`: the 2026–27 profile, the two new ranges, honors +0.5 and AP +1.0, and
     "does not rank".
   - `verdict`: drop "and the latest profile could not be located" from the subhead. Rewrite the
     point "The weighting changes with the Class of 2026" as a fact in effect: the Class of 2026
     ranges above are on the new weighting. Replace checklist item 2 (the current-year profile)
     with: "The profile gives score ranges only. How many seniors submit SAT or ACT scores, and
     how many apply test-optional?" Keep it plain.

4. **College Support: the AP card** (`transcript`).
   - Headline (proposal): "In May 2026, 143 students took AP exams and 96% scored a 3 or higher on
     at least one, from 16 AP courses."
   - Subhead (proposal): "71 students earned AP Scholar awards, 32 of them with Distinction. Seven
     earned the AP Capstone Diploma."
   - Stats: `96%` "of AP students scored 3+ on at least one exam · May 2026"; `143` "students took
     AP exams in May 2026"; `71` "AP Scholar awards · 32 with Distinction, 14 with Honors";
     `16` "AP courses in the 2027–28 guide".
   - Depth: keep three items. (a) "AP Scholars and Capstone": 32 / 14 / 25 = 71, Capstone
     Seminar & Research Certificate 2, Diploma 7 (May 2026). (b) The 2023 Honor Roll: Platinum,
     80% of seniors sat an exam and 73% scored 3+, 19% sat five or more, 14 courses and 21
     sections, labelled 2023. (c) "Two profiles, two years": May 2024, 142 students and 94%;
     May 2026, 143 and 96%. Each figure as printed, with its year.
   - Flags: keep the Honor Roll year `verify` flag, minus its "Separately, a 94% …" clause, which
     the profiles now settle. Replace the `gap` flag: AP Scholar and Capstone counts are now
     published for 2024 and 2026, but the 2026–27 profile lists National Merit recognition with
     no counts or years. Keep it `gap`.
   - Sources: add `{ label: 'carmelchristian.org — 2026–27 High School Profile (May 2026 AP results, AP Scholars, AP Capstone)', url: SCHOOL_PROFILE }`
     and keep the Honor Roll source.
   - Verdict point "The AP story is broad, not narrow": lead with 96% of 143 (May 2026) and the 71
     Scholars, then "a Platinum Honor Roll school in 2023".

5. **College Support: the acceptance list** (`colleges`, `outcomes`).
   - Add the 19 colleges listed in the profile record ("Not on the shipped list"), alphabetically,
     keeping duplicates as they are. For each, resolve `rankLabelFor(name)` and `urlFor(name)`.
     If one resolves only under another spelling, add an alias in that master per its comment.
     Toccoa Falls College and UW–La Crosse have no rank entry, and UT Austin has no URL row
     (measured): follow `check:ranks` / `check:collegeurls` and their companion files
     (`source-material/college-support/_shared/College Homepages 2026.md`) to add them, or leave
     them unlinked or unranked as a confirmed null.
   - Rename the four broader rows to the profile's campus (Decisions). Leave "Saint Mary's
     College" and "Xavier University" out of every bucket, and extend the existing Xavier
     `verify` flag to cover both.
   - Set `cats` for each new row: `nu75`/`lac75` strictly by the rank label (`check:buckets`);
     `ivy`, `ivyplus`, `p4`, `hbcu` by the membership lists the other schools use. Spelman is an
     HBCU. Brown, Cornell, Dartmouth, Penn and Yale are Ivy. Johns Hopkins and Rice are Ivy Plus
     if the app's 17 include them (check the `ivyplus` definition in `src/data/collegeSupport.ts`).
   - Recount every bucket **from `cats`** with a script, never by hand. Update `outcomes.headline`
     (count and lead colleges, e.g. "Yale, Princeton, Penn and Duke lead it"), `subhead` (now two
     school sources: the College Acceptances page and the 2026–27 profile; still no window,
     counts or enrollment markings), the four `stats`, the six `buckets` (with `note`s naming the
     Ivies), `collegesTotal`, and sources (add the profile).
   - Restatements: `wholeClass.middle[0]` (Princeton and Duke), `verdict` point "Outcomes show
     breadth" (214, Princeton and Duke), the `edge` card if it names a count (grep `214` and
     `Princeton` in the file).

6. **Compare: College Support rows** (`metricValues.ts`).
   - `sat-scores`: `'1050–1340'`, `'(Class of 2026)'`, `mid50: '1050–1340'`. `act-scores`:
     `'18–27'`, `'(Class of 2026)'`, `mid50: '18–27'`.
   - `ap-performance`: value `'96%'` with comment "May 2026: 96% of 143 AP students scored 3+ on
     at least one exam (2026–27 profile)", sub `'(2026)'`, qual rewritten to that basis. In the
     row `note` (L495), change "Gaston Day reports a share of students and Carmel Christian a share
     of seniors, so those two do not compare directly" to "Gaston Day and Carmel Christian report
     a share of students, so those two do not compare directly".
   - `ap-top-scores` (L552): comment only, "only the share of students with at least one 3+ is
     published".
   - The six `bucket-*` cells, comments and quals, from step 5's recount.

7. **Course Offerings: the 2027–28 guide** (`courseOfferings.ts`, High School division only).
   Work from the department table in the Course Offerings record (Method 2026-12-19).
   - Mathematics: remove Geometry (Standard, Honors) and Algebra II (Pathways, Standard, Honors).
     Add Math 3 (Pathways, Standard, Honors). Retitle `Math 4 (Algebra III & Trigonometry)` →
     `Math 4` (Pathways, Standard). 15 rows.
   - Science: retitle `Intro to Engineering & Robotics` → `Intro to Engineering`.
   - Social Studies: add Personal Finance (Honors) beside Personal Finance (Standard). 14 rows.
   - World Languages: remove Honors Spanish IV. 6 rows.
   - Arts: retitle to `Arts Appreciation: Wired for Wonder`. Electives: retitle to `Honors Business
     Capstone` (check its `tag`).
   - Descriptions: keep the title-derived style, e.g. "The honors track of Math 3." For the two
     alternating-year courses (Forensics, Intro to Engineering), append "Offered in alternating
     years."
   - `teaser`: "90 course entries (N distinct titles) across 9 departments — including 16 Advanced
     Placement courses — from the school’s 2027-28 Course Description Guide." `source` →
     "Carmel Christian 2027-2028 High School Course Description Guide"; `sourceUrl` →
     `https://www.calameo.com/read/0032036193f3204704d93`. Update the comment above (L6539–6542).
   - If the division shows dual enrollment, add the guide's subject areas (Digital Art, Business,
     Christian Studies, Criminal Justice, Education, Medical Field, Technology).
   - Compare: `us-courses` → `'90'` (comment and scope qual → 2027–28 guide), `advanced-courses`
     comment → 2027–28 guide, `ensembles` comment (L1764) → 2027–28 guide.

8. **Stale citations.** (The two graduation-requirements PDF links shipped in PR #601; skip them.)
   - `artsPrograms/carmel-christian.ts:43` and `:313`: the new flipbook URL and "2027-2028" label.

9. **Walk the `course-offerings` dependents** (`npm run dependents`). The arts card's course names
   (`Wired for Wonder` appears only in courseOfferings today; confirm), the College Support AP
   count (now 16 in the transcript stats, step 4), the Faith card (unchanged), the Global
   Exposure card (none for Carmel). Run `npm run check:matrices`: the Compare Arts `{ course }`
   claims must still name courses that exist.

10. **After School: the catalog** (`afterSchoolPrograms/carmel-christian.ts`), from the After
    School record's Method 2026-12-19.
    - `classes`: seven rows. Write `desc` in plain words, one line each.
      - KidCreate Studio Art Class: day `Mon`, grades `K`–`5`, gradeLabel `K–5`, fee
        `$225 / 8 weeks`. Desc: art and hands-on S.T.E.A.M. projects; kindergarten 1:30–2:30
        during YCC, grades 1–5 3:30–4:30; taught by KidCreate Studio instructors.
      - Chess Club: day `Wed`, grades `1`–`5`, gradeLabel `1–5`, fee `$210 / 8 weeks`. Desc:
        lessons, games and tournaments, 25 minutes of teaching and 35 of play, all levels; run by
        the Charlotte Chess Center & Scholastic Academy; 3:30–4:30.
      - Limelight Kids: day `Thu`, grades `K`–`5`, gradeLabel `K–5`, fee `$240 / 8 weeks`. Desc:
        theater games and acting that end in a short play; K 1:30–2:30, grades 1–5 3:30–4:30.
      - Guitar, Piano, Beginner Ukulele, Voice: day `Mon–Thu`, `days: ['Mon','Tue','Wed','Thu']`,
        grades `K`–`12`, gradeLabel `K–12`, fee `$42 / lesson`. Desc: a private lesson of about 30
        minutes at recess or after school, with the instructor the school names (Kelly Hudson for
        guitar, ukulele and voice; Micki Burns for piano), and a spring recital.
    - `dayFilters: ['All','Mon','Tue','Wed','Thu']`; `gradeFilters`: use the token style of `cannon.ts:221`
      (`'All', 'K', '1', …`), running `K` to `12`.
    - Add `afterSchool.day_MonThu: "Mon–Thu"` to `src/locales/en.json` beside the other `day_` keys.
    - `catalogIntro` (proposal): "Enrichment classes are for kindergarten to grade 5, in 8-week
      sessions taught by outside programs. Spring 2027 runs January 25 to March 22, and
      registration opens January 6. A child does not need to be enrolled in After School to join.
      Private music lessons are for kindergarten to grade 12, at $42 a lesson, with a
      one-semester commitment. Spring 2027 music registration is closed."
    - Flags: replace the "not yet published" `gap` with a `gap` that says what the school
      publishes: "Only the per-lesson music rate is shown. The school's 2026–27 music price sheet
      still prints last year's semester dates, and two of its yearly totals do not match its
      lesson counts. Confirm the semester total with the Extended Day office." Keep the second
      (ratio) `gap` flag.
    - Sources: add the Enrichment Classes page, the two description pages, the Music Lessons
      page, the Music Teachers page, and the two policies PDFs (URLs in the record).
    - Verdict: L260 drop "the missing enrichment list"; L271 delete the watch-out (or replace it
      with the music price-sheet caution); L280 replace with "Which enrichment classes are
      planned for fall 2027, and is there a waitlist for music lessons?" Header comment L13–14:
      the list is published (2026-12-19).

11. **The Arts** (`artsPrograms/carmel-christian.ts`), from the Arts record's Method 2026-12-19.
    - `theatre.season`: put the 2026–27 season first in each slot. Fall: "2026-27: Spotlight on
      Stage, a three-week after-school musical theater camp for 5th graders (Oct 26 – Nov 12,
      2026)", then the 2025-26 show. Spring (Upper School): "2026-27: Finding Neverland
      (Feb 18–20, 2027)", then Footloose and 2024-25. Add a Spring row, `kind` "Musical (Middle
      School)": "2026-27: Finding Nemo Jr. (Apr 30 – May 1, 2027)". Keep the `kind` labels the
      file already uses.
    - `music.ladder[2]` ("Get selected beyond campus"), rewritten: band and choir go to the
      Carowinds Festival of Music, where the band earned an "Excellent" award in 2026. Students
      also compete at the ACSI Regional Arts Festival (HS and MS). The middle school band goes to
      the Honors Band Ovation Invitational. At the 2026 Southeast Regional Fine Arts Festival,
      the school earned 1 Best of Show, 11 Platinum, 10 Gold and 1 Silver. `ladderNote`: no
      music honor society and no all-state selection counts are published.
    - `visual` / media: add the yearbook awards (NC Scholastic Media Association All-North
      Carolina Award 2024 and 2025; Walsworth Gallery of Excellence 2026) where the card lists
      yearbook, and Youth Art Month (elementary) if the card has an elementary line. Headline:
      "the 2026–27 course guide" → "the 2027–28 course guide" (still no creative writing or
      journalism course).
    - Blumeys: compare the profile's "Best Supporting Actor '24" and "Top 6 Best Choreography
      Execution nomination '26" with the `ledger` and Blumenthal's PDFs it cites (`BLUMEY_2024`,
      `BLUMEY_2026`). Add only what Blumenthal confirms. If one is not confirmed, add nothing and
      note it in the record's Method.
    - The NCTC High School Play Festival: if the card names NCTC, add the school's two awards
      (Excellence in Student Direction; the cast's Excellence in Ensemble Acting) **with no
      student name**.
    - Comments L97 and the L217 `boardNote` / L222 ladder text: "2026–27 guide" → "2027–28 guide"
      (the 2027–28 guide still lists no high school choir).
    - Sources: add the 2026–27 profile, the Main Stage page, the Arts Auditions page and the Awards
      page.
    - Compare: `ensembles` and `advanced-arts-coursework` values are unchanged (2027–28 still has
      AP 2-D plus Honors Art III, Honors Art IV, Honors Acting Studio). Check
      `signature-recognition` still reads right.

12. **Sports** (`sportsPrograms/carmel-christian.ts`).
    - Boys Tennis row: `cells[0]` → `{ result: 'STATE', record: '17–2' }`; note → "Division II
      champion 2019 (beat Cape Fear Academy 5–1); 4A champion 2025, beating Charlotte Latin 5–1 in
      the final".
    - Boys Basketball note → "2A champion 2018 and 3A champion 2019; 4A champion 2022; runner-up
      2021, 2023 & 2025".
    - `record.headline` → "Five recent NCISAA titles — two in boys basketball (2019 3A, 2022 4A),
      one in boys soccer (2020 4A) and two in boys tennis (2019 Division II, 2025 4A) — behind a
      string of deep finals runs." If "Division II" needs a gloss for a parent, add it in the
      tennis note: "the middle of three divisions that year".
    - Matrix sources: add `{ label: 'NCISAA boys tennis bracket, 2018–19', url: \`${ARCHIVE}16&years=2018-2019\` }`
      and the 2017–18 boys basketball bracket.
    - Team count: recount from the live athletics pages, then apply the Decisions rule (29 plus a
      `verify` flag, or 30 in both L27 and L32).
    - Grep the whole repo for other restatements: `Four recent NCISAA`, `3A in 2018`, and the
      `flagship-result` qual (L1901 area). Update any that state the title count.

13. **Header comments and leftovers.** Grep each edited file for `2024–25 profile`, `Class of
    2024`, `not yet published`, `coming August 2026`, `could not be confirmed`, `could not be
    located`, `2026-27 guide`, `2026–27 guide`, `Geometry`, `Algebra II`, `Honors Spanish IV`,
    `Engineering & Robotics`, `Business Capstone` (bare), `214 colleges`, `1 of 8`. Each hit is
    either updated or deliberately kept (the 2024–25 profile record's own history), with the
    reason in a comment.

14. **Regenerate and check.** `npm run schema`, then the Phase 1 verification below. Commit
    (explicit paths, `git status --short` first), push, and verify the push
    (`git rev-parse HEAD` vs `git ls-remote origin fix/carmelrefresh`). Hold the PR until
    Phase 2.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Set this plan to
`english-done` and the INDEX row to *English shipped*. Nothing below runs until the user confirms
the English. Ask the user to look closely at the AP card, the acceptance headline and buckets,
the After School catalog intro and music flag, and the Sports headline.

### Phase 2 — Every other locale

Scope: the **overlay layer** for the prose topics above (`PROSE_TRANSLATED`: `es, bn, ht, te, fr,
fa, it, hi, ar`), **plus** one chrome key, `afterSchool.day_MonThu`, in the nine non-English
`src/locales/*.json` files (`es, bn, ht, te, fr, fa, it, hi, ar`). Mechanism:
`.claude/docs/prose-translation-architecture.md`.

15. **Measure scope from a fresh extract.** For each touched topic:
    `node scripts/i18n_extract.mjs --topic <topic> --lang __verify --out <scratch>`. Diff the stamps
    against the `es` work file. List per topic the retired stamps, the new stamps and the moved
    `at` paths. **Never re-extract into a real work file** (it blanks `t`). If a topic shows
    changes outside `carmel-christian` paths, stop and find out why.

16. **Splice by stamp** in every touched `src/data/overlays/work/<topic>.<lang>.json`. For a
    reworded unit: new `text`, `of`, `at` and a fresh `t`. For a unit that only moved: update
    `at` and keep `t`. **Map by `at` path plus old English, never by array index.**

17. **Translate.** Traps from the rollout docs:
    - Figures char-for-char: `96%`, `143`, `71`, `32`, `14`, `25`, `1050–1340`, `18–27`,
      `3.20–4.18`, `3.14–3.86`, `+0.5`, `+1.0`, `$225`, `$210`, `$240`, `$42`, `17–2`, `5–1`, the
      bucket counts, and every date. `hi`/`te` store the English 3-3-3 figure; `fa`/`ar` store no
      bidi isolates. Ranges written `a–b` in fa/ar: memory "RTL figure ranges reverse".
    - Keep searchable names in Latin as other Carmel units do: course titles (`Math 3`,
      `Honors Personal Finance`, `AP …`), `KidCreate Studio`, `Limelight Kids`, `Charlotte Chess
      Center & Scholastic Academy`, `Spotlight on Stage`, `Finding Neverland`, `Finding Nemo Jr.`,
      `Carowinds Festival of Music`, `Southeast Regional Fine Arts Festival`, `NCISAA`,
      `Division II`, `AP Capstone`, `AP Scholar`.
    - Dates translate, their digits do not (`check:dates`). Area names in prose use each locale's
      `topics.<slug>` (memory: Phase 2 translator brief gaps).
    - Add `afterSchool.day_MonThu` to the nine catalogs, in each locale's form of "Mon–Thu"
      (mirror that catalog's `day_Mon` and `day_Thu`).

18. **Rebuild overlays:** `npm run i18n:build -- --topic <topic> --lang <code>` for every touched
    topic and locale.

19. **Phase 2 verification**, then commit (explicit paths), push, verify, open the PR with
    `--body-file`, merge (`gh pr merge --squash --delete-branch`, pre-authorized), and
    `git checkout main && git pull`. Flip the plan to `implemented` and the INDEX row to
    *Implemented* with the PR link. **Do not deploy.** End with "merged — ready to deploy
    whenever you want it".

## Files touched

| File | Change |
|---|---|
| `source-material/{college-support,course-offerings,after-school,the-arts,sports}/carmel-christian/*.md` | written or appended during planning; ingested in step 2 |
| `.claude/docs/…`, `src/content/*/carmel-christian.json`, maybe `src/data/schools.json` | regenerated by the ingest |
| `src/data/collegeSupportPrograms/carmel-christian.ts` | profile URL, AP card, test ranges, 19 colleges + 4 renames, outcomes, verdict |
| `src/data/collegeRankings.ts`, `src/data/collegeUrls.ts` + companions | only if a new college needs an alias or row |
| `src/data/metricValues.ts` | sat, act, ap-performance (+ row note), ap-top-scores comment, six buckets, us-courses, advanced-courses and ensembles comments |
| `src/data/courseOfferings.ts` | Carmel HS division → 2027–28 guide |
| `src/data/afterSchoolPrograms/carmel-christian.ts` | catalog filled, intro, flags, sources, verdict |
| `src/data/artsPrograms/carmel-christian.ts` | season, festivals, yearbook awards, guide year, sources |
| `src/data/sportsPrograms/carmel-christian.ts` | 2019 tennis title, 2018 class, headline, sources, maybe team count |
| `src/locales/en.json` (Phase 1), the nine others (Phase 2) | `afterSchool.day_MonThu` |
| `src/data/overlays/work/*.json`, `src/data/overlays/*.json` | Phase 2 splice and rebuild |
| `.claude/docs/DATA-SCHEMA.md` | regenerated by `npm run schema` |
| `.claude/plans/carmelrefresh.md`, `.claude/plans/INDEX.md` | status, PR link, Implementation notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`: clean.
- [ ] `npm run build` exits **1 on `check:live` only**: the expected state, because changed Carmel
      units fall back to English until Phase 2. Confirm every other chained check passes, and
      every `check:live` finding is a `carmel-christian` path.
- [ ] `npm run check:buckets`, `check:ranks`, `check:collegeurls`: pass.
- [ ] `npm run check:consistency` and `check:matrices`: pass (R4/R4b: the course teaser "90"
      agrees with the rows and Compare).
- [ ] `npm run check:metrics` and `npm run check:schema`: pass, no ⚠️ unmatched subtopic.
- [ ] `npm run check:chrome`: `afterSchool.day_MonThu` reported as awaiting translation (exit 0),
      not missing.
- [ ] `npm run check:newcontent`: no new suggestion for Carmel.
- [ ] Step 13 greps: every remaining hit is deliberate.
- [ ] A bucket recount script run over `cats` prints the six counts used in the cells and buckets.
- [ ] **Browser check (required)**, real Chrome via Playwright (`channel: 'chrome'`,
      `domcontentloaded`, not `networkidle`), after `npm run build && npx vite preview`, with every
      `<details>` forced open, on `/school/carmel-christian/`:
      - College Support: the AP card (96%, 143, 71, 16; 2023 Honor Roll depth item), the
        acceptance list (Yale, Brown and Spelman present; the Ivy chip shows six; Toccoa Falls
        renders), Class of 2026 ranges, the verdict without "could not be located".
      - Course Offerings: 90 entries, Math 3 present, no Geometry or Algebra II.
      - After School: the catalog renders seven classes; the Mon/Tue/Wed/Thu chips filter
        correctly (Tue shows only music); the `Mon–Thu` label renders; grade chips work.
      - The Arts: the 2026–27 season rows and the festival ladder item.
      - Sports: "Five recent NCISAA titles", the tennis 2019 STATE cell, the 2A note.
      - Compare, College Support: Carmel's SAT, ACT, AP 3+ and six bucket cells.
- [ ] Scoped audits (default scope; no `--all`, since no render code changes):
      `npm run audit:moneyrender`, `audit:daterender`, `audit:mobile` (the After School catalog
      now renders on Carmel). Log each to a file; never pipe through `tail`.

### Phase 2 — Locales

- [ ] `npm run build` exits **0** (`check:live` included).
- [ ] `npm run check:runtime`, `check:dates`, `check:script`: clean.
- [ ] `npm run check:sepdrift -- --lang <code>` for all nine: 0 drifted tokens.
- [ ] `npm run check:digits`: review every reported unit (scoped to new stamps).
- [ ] `npm run check:chrome`: nothing awaiting translation.
- [ ] Work-file diff against `main`: only the intended Carmel units changed, 0 duplicate `at` paths
      in each rebuilt overlay.
- [ ] `npm run i18n:leaks -- --lang <code>` for all nine, against a `main` baseline: no new flags.
- [ ] Browser check in `es`, `hi` and `fa` at minimum (`?lang=`): the same five areas render
      translated with the figures intact (match money by digits: `225 US$`), and the `Mon–Thu`
      chip label is translated.

## Risks

| Risk | Mitigation |
|---|---|
| A student name from the Awards page or the profile leaks into a file, commit or PR | The records withhold them; step 11 says "no student name"; never quote the Awards page headings verbatim |
| Bucket counts typed by hand drift from `cats` | Step 5 recounts with a script; `check:buckets` for nu75/lac75 |
| A renamed college row stops resolving its rank or URL | Step 5 resolves each with `rankLabelFor`/`urlFor`; browser check looks at the labels |
| Inserted or removed rows shift overlay paths and a translation lands on the wrong unit | Step 15 measures from a fresh extract; step 16 maps by path plus old English |
| The music semester totals get printed and later prove wrong | Decisions: per-lesson rate only; the flag says why |
| The 2019 tennis title is miscoded (Division II vs a class) | Text says "Division II"; the record holds the bracket |
| `schools.json` reorders on ingest | Step 2 restores HEAD order |

## Open questions

- **Should the AP card keep the 2023 Platinum Honor Roll at all?** — **default:** yes, as one
  dated depth item; the user's English review can drop it.
- **Johns Hopkins and Rice in `ivyplus`?** — **default:** follow the app's own `ivyplus`
  membership used for other schools; never widen it here.
- **Team count 29 or 30?** — **default:** what the live athletics pages list (step 12), with a
  `verify` flag for the profile's 30 if they differ.

## Implementation notes

Phase 1 built 2026-12-19 on `fix/carmelrefresh`. Deviations from the steps, each deliberate:

- **16 colleges were added, not 19.** The plan's research compared names with a grep that read
  only single-quoted rows. Three "new" colleges (Saint Mary's College, St. John's University -
  Queens Campus, The King's College) were already shipped as double-quoted rows. The College
  Acceptances page has not changed. The profile record was corrected (dated note). The list is
  233 rows: 230 colleges, three of them under two names each (Alabama, SCAD, Southern
  Mississippi). Recount from `cats`: Ivy 6, Ivy Plus 8 (Rice is `nu75` only in the app's lists),
  Top-75 National 39, Top-75 Liberal Arts 12, Power Four 45 distinct (46 rows), HBCU 9.
- **Renames: three, not four.** Colorado Boulder, Maryland College Park and Wisconsin-Madison use
  the spellings other schools use, which resolve in both masters. "University of
  Missouri-Columbia" resolves in neither, so the shipped "University of Missouri" stays.
- **"Spelman University" is stored as Spelman College**, its real name. The printed form resolves
  in neither master, and an alias for a typo would pollute them. Recorded in the list's comment.
- **Saint Mary's College needed no identity flag.** It was already shipped, and the rank master
  resolves it to the Indiana college.
- **URL master: three rows added** (`The University of Texas at Austin`, `Toccoa Falls College`,
  `University of Wisconsin - La Crosse`), with companion rows. Toccoa Falls College is now the
  University of Toccoa Falls (tfc.edu redirects to utf.edu, read in Chrome). Toccoa Falls and
  UW–La Crosse stay unranked (no entry in the rank master).
- **Extra correction, beyond the plan: the 2024 Blumey row.** Step 11 asked to check the
  profile's "Best Supporting Actor '24" against Blumenthal. Blumenthal's own winners release
  (May 27, 2024) confirms it was a **win**, so the ledger row, its header comment, the theatre
  subhead, the verdict headline and the verdict's record item now show two wins (2024, 2026).
  Recorded in the Arts record (name withheld).
- **Team count: a code comment, not a `verify` flag.** The Sports offered card has no flag field,
  and the live athletics page could not be read in Chrome (its text sits behind the extension's
  query-string filter). 29 stays; the comment records the profile's 30.
- **Enrichment row grades.** KidCreate and Limelight Kids are one K–5 row each (same fee), with
  both meeting times in the description, as the Decisions said.
- **Ingest caught up two unrelated notes.** `.claude/docs/after-school/providence-day.md` and
  `.claude/docs/the-arts/gaston-day.md` gained consistency10 Method notes that were committed
  but never ingested. Date-only rebuild noise in other notes was reverted, and `schools.json`
  kept `main`'s document order.
- **The Southeast Regional festival result went into a new "Regional festivals" enrichment item**
  on the ladder card, not into `music.ladder[2]`. "Fine Arts" does not say which arts the result
  covers, so it sits with the K–12 festivals rather than under music. `music.ladder[2]` carries
  Carowinds, ACSI and the Ovation Invitational.
- **Music sources.** The After School card cites the Music Lessons page, the Music Lesson
  Descriptions page (which names each instrument's instructor) and the Music Policies PDF. The
  Music Teachers bios page is not cited: the card uses only the instructors' names, which the
  descriptions page carries.
- **Browser audits ran scoped.** `src/locales/en.json` (one new day key) would have forced a full
  sweep that cannot find anything for a day label, so scope was computed with that line held
  out (the built site kept it). Money: clean. Mobile: clean. Date: 13–14 English dates per
  locale, all in the new Carmel strings awaiting Phase 2.

### Adversarial review 2026-12-19

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (full) | 12 | 11 | 1 | 11 | 0 |
| 2 (pass-1 fixes) | 5 | 5 | 0 | 5 | 0 |
| 3 (pass-2 fixes) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: nothing fixed or changed after pass 3 | | | | |

Pass 1 (reviewer number → outcome):
- R1 girls golf '19 team title unchecked → fixed (checked in the NCISAA archive: the 2018–19 Div. II team title is real but before the window; 2019–20 was runner-up, so the profile over-claims; "Five recent titles" stands; recorded in the Sports record).
- R2 NAHS chapter stated in Arts but absent from Clubs → fixed (sentence removed). The Clubs card's gaps against the profile (NAHS, DECA, HOSA) are a follow-up outside this plan.
- R3 May 2025 AP figure missing → fixed (145 students, 94%, from the 2025–26 profile opened in Chrome; source added).
- R4 National Merit flag implied no counts ever → fixed.
- R5 "growing festival results" unsupported → fixed.
- R7 one festival under two names → rejected: both are the school's own wording, and nothing shows they are one event.
- R8 two undocumented deviations → fixed (notes above).
- R9 INDEX said 19 colleges → fixed (16).
- R10 stale merit code comment → fixed.
- R11 grammar → fixed.
- R12 Sports tile "was 3A through ~2019" → fixed ("was 2A in 2018 and 3A in 2019").
- R13 5th-grade camp under the junior-edition row → fixed (own Fall row).

Pass 2:
- R1 Arts verdict claimed visual-arts festival results → fixed ("2026 festival awards in music and at a regional fine arts festival").
- R2 the 2025–26 profile's National Merit wording was not in the record → fixed (quote added to the profile record).
- R3 flag said "One year of counts" beside two years → fixed.
- R4 duplicate React keys among season rows (raised to should-fix) → fixed (Fall camp, Fall, Spring, Late spring, in date order).
- R5 Sports prose "3A to 4A around 2019" → fixed ("moved up to NCISAA 4A in 2020–21").

Open (declined): none. Fixed, not re-reviewed: none.

### Phase 2 (2026-12-19)

The user approved the English. Scope came from a fresh extract of every topic: only the six
touched topics changed (after-school, college-support, course-offerings, metric-values, sports,
the-arts). Each topic gained new units and retired the ones they replaced, and some units only
moved path: 120 new units per locale (13 / 49 / 13 / 17 / 5 / 23), with 112 retired. The only
change outside a `carmel-christian` path is the shared AP-row note in `metric-values`
(`providence-day:[5].note`), which names Carmel. The work files were spliced by stamp: 0
surviving translations changed and 0 duplicate `at` paths in the 54 rebuilt overlays.
Faith & Spiritual Life and Student Clubs did not change.

- Nine translators ran in parallel, each in its own scratch folder with its locale hardcoded.
  Their output was merged and checked centrally: digits match the English, no native digits,
  no stored bidi marks, and each locale's new units are in its own language (stopword and
  Persian-letter scan, since `check:work` cannot tell fa from ar or the Latin locales apart).
- Hand fixes after the merge: hi `AP Scholar` label translated, and the HBCU bucket note
  matched to its sibling's form; hi "guide" written `गाइड`. it month abbreviations in three
  season rows lost their dots, to match the card's existing `14–15 nov 2025`. es and it
  `— incl.` HBCU note translated, the one genuine new `i18n:leaks` flag.
- `afterSchool.day_MonThu` was added to the nine catalogs by text insertion, never a JSON
  re-serialize.
- `check:work` exits with violations by design here: it assumes a translate-only pass. Every
  violation is a unit-count change in a touched file, or the sports label whose English
  changed in place (`offered.stats[2].label`). None is wrong-language prose.
- Browser check in headless Chrome, every card open, es / hi / fa: the five areas render
  translated. Figures are intact (`1050–1340`, `18–27`, `3.20–4.18`, `143`, `96%`, `42 US$`),
  and fa ranges read low to high. The Mon–Thu chip reads `Lun–Jue` / `सोम–गुरु` /
  `دوشنبه تا پنجشنبه`.
- Left as they are, both outside this plan: the music fee `$42 / lesson` keeps "lesson" in
  English in every locale. `fee` is a money field the extractor skips, the same as other
  schools' `$25/class`. Also, an older hi Summer Programs unit on `main` keeps
  `(9 a.m.–12 p.m., Mon–Thu)` in English.

