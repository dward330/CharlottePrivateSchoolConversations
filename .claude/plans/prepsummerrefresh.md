---
name: prepsummerrefresh
title: Charlotte Prep's Summer Programs roll from 2026 to 2027 (Catalog, Cost Planner, Compare cells and wiring, After School's summer box, Financial Aid's summer line)
status: implemented
phases: 2
created: 2026-12-22
branch: feat/prep-summer-refresh
prs: [623]
---

# Charlotte Prep: summer 2026 → 2027 (`/summer-refresh`)

## Goal

Charlotte Prep's Summer Programs area still shows summer **2026**: 16 camps from last year's
brochure, 2026 prices, and a line saying no 2027 program is posted. The school has now posted
its full **2027** season, and registration has been open since December 16, 2026. This plan
rolls every summer surface the school has:
- the Camp Catalog, which becomes the full slate (45 rows, 35 camps);
- the Summer Cost Planner;
- the four summer Compare cells and both row notes;
- the Compare summer category wiring;
- After School's summer box;
- Financial Aid's "outside tuition" summer line.

Success: every figure on those surfaces matches the school's live 2027 pages, the one 2026 rate
that stays is labeled 2026, and every check in the build passes.

**The user decided this roll on 2026-12-22** ("Roll now", `/summer-refresh charlotte-prep`).

**No Summer Schedule Builder.** Do not add `scheduleBuilder` or any builder field (`amount`,
`gradeMin`, `offerings`, `run`, …). Whether the school fits it is a later
`/summer-schedule-builder` run. (Assessed during `/implement` at the user's request: NO-GO; see Implementation notes.)

## Context

### The records (read them first; both are uncommitted)

`source-material/summer-programs/charlotte-prep/`:

- **`Charlotte Preparatory School - Summer Programs - Camp Catalog.md`** (new). The 2027 record:
  season, a 45-row catalog table, a one-line description of each camp, rates, policy, sources,
  NOT PUBLISHED, TO VERIFY 1–6 and Method. It **replaces**
  `… - Summer Adventures 2026 Catalog.md`, which shows as deleted in the working tree. That
  file's tables are in git at `af32b912`, and its Method text was carried into the new record.
- **`… - Summer 2026 Costs.md`** (edited, kept). Last season's price list. It stays as the
  source for the $275 half-day rate.

`source-material/after-school/charlotte-prep/Charlotte Preparatory School - After School -
After School Program Overview.md` has a new Method entry, "Re-verification 2026-12-22".

What the 2027 record holds, in short:

- **Season.** June 7 – July 30, 2027, seven camp weeks, closed June 18 and July 5–9. The school
  numbers them 1–4 and 6–8. Week 2 (June 14–17) is the one four-day week.
- **Traditional Summer Camp**, MK-8, 9–4: $545, or $435 in the four-day week.
- **Young Adventurers Summer Camp** (rising Primary and TK): full day $510, or $410 in the
  four-day week; half day 9–12, $265 every week.
- **42 half-day specialty listings under 32 names**, six a week (morning and afternoon for MK-1,
  1st-4th and 3rd-8th), $305 each, the four-day week included.
- **Nike Soccer Camp**, run by US Sports Camps: June 28 – July 2 and July 26–30, ages 6-13,
  $299 half day, $449 full day, lunch included for full-day campers.
- **Care.** Before 8–9 a.m. and After 4–5 p.m., $65 each, both for $20 off. $52 each in the
  four-day week. A morning camp can add only Before Care, an afternoon camp only After Care.
- **Lunch** is included for full-day campers and for a camper in two half-day camps. Snacks are
  included in every camp.
- **Policy.** Online registration closes 7 days before each camp; a $50 fee for late
  registration; refunds in full minus $50 at 14+ days, 50% at 7–13 days, none under 7.
- **Holiday code** HOLIDAY10: 10% off through January 9, 2027.

The transcription was checked by script against both live sources, both ways: 56 of 56 lines on
the school's page and 63 of 63 listings on its Homeroom portal.

### The app today (line numbers as of `main` at `18547b70`; re-grep each one)

**`src/data/summer/charlotte-prep.ts`** (export `charlottePrep`):

- Header comment: the 2026 brochure and form, "the live summer pages now 404".
- Consts `BROCHURE`, `FORM` (Wayback), `LANDING` (Wayback), `NIKE`, `MK_8`, `K_8`.
- `catalog`: 2026 `headline` and `subhead`; no `intro`; five filters (Day camp, Specialty,
  Sports, Tutoring, Junior Counselor); 12 `gradeFilters` (`All`, `pk`, `mk`, `k`, `1`–`8`);
  16 `camps`; no flags; four sources.
- `costPlanner`: `maxWeeks: 7`, `defaultWeeks: 3`, `defaultTier: 'traditional-full'`; eight
  tiers; add-ons `before` $60, `after` $60, `tutoring` $60; five fee notes; an `aside` that ends
  "No summer 2027 program has been posted yet."; one `verify` flag; two sources.

**`src/data/metricValues.ts`:**

- `summer-weeks`: row `note` 2203; cell 2216 `'7'`; `quals` 2241.
- `summer-camps`: row `note` 2250; cell 2263 `'16'`; `quals` 2300. **Prep's counting basis is
  each camp once, however many weeks it runs.** Keep it.
- `summer-ages`: cell 2328 `'rising Primary & TK–Grade 8'`; `quals` 2373.
- `summer-care-span`: cell 2405 `'8:00 AM–5:00 PM'`; `quals` 2441.
- All four `quals` say "Summer 2026 is the last season the school published."

**`src/lib/summerMatrix.ts`:**

- Comment 98–103 and aliases 104–105 (`'Specialty': null`, `'Junior Counselor': null`). Only
  Prep uses those two labels as filters. `'Day camp'`, `'Sports'` and `'Tutoring'` are shared
  with other schools: leave them.
- `SUMMER_OVERRIDES['charlotte-prep']` 127–132 names four 2026 camps. All four are gone in
  2027, so `check:matrices` exits 1 until they are replaced.
- No `SUMMER_CATALOG_NOTES` entry.

**`src/data/afterSchoolPrograms/charlotte-prep.ts`:** `coverage.summer` 72–75 (2026 dates,
$60/week) and `coverage.sources` 95–99. The Justen Kirchner fact (91) and the "dedicated
director" strength (201) name summer camp but no season or rate: leave them.

**`src/data/financialAidReports.ts`**, const `CHARLOTTE_PREP`, card `fa-beyond`:
3137 `'Summer camp — $175 to $600 a week (2026)'`, status `'range'`; that card's `source` at
3144; the report-level source line at 3198.

No other Prep card restates the summer. (The Sports module's "Summer of Growth" is a staff
training story.)

### Checks that hold these surfaces

- **`check:consistency`:** R3 (a number before "camps" in `headline` or `intro` must be 45 or
  35), R14, and R15 (a row whose `weeks` lists "June 14–17" needs a dayLabel that does not claim
  a full week).
- **`check:matrices`:** exits 1 on an override naming a missing camp or an unaliased filter.
- **`check:live`** fails after any English data change until Phase 2 re-splices it. Expected.
- `verify` flags are dev-only; `gap` and `stale` reach parents (`src/lib/flagVisibility.ts`).

### Nearest precedent

`.claude/plans/ccdsummerrefresh.md` (PR #620): the same roll for Country Day, with its
Implementation notes and four review passes. Two of its review findings apply directly: explain
the row count against the camp count in the intro, and cite every page a card's facts come from.

## Decisions

- **The user's calls (2026-12-22):**
  1. **Roll now.**
  2. **Half-day Traditional Camp: keep $275, tagged 2026.** It is a **fee note** in the planner,
     never a tier. — A tier would let a parent total a 2027 summer with a rate the school does
     not list for 2027. The note reads close to: "**A half day of Traditional Camp was $275 a
     week in summer 2026.** The school's 2027 page lists no half-day price for it." Add a
     `verify` flag: the page's intro says camps come "with full-day and half-day options", but
     neither the page nor the portal lists a half-day Traditional Camp. Keep the 2026 brochure
     in the planner's `sources`, labeled as the 2026 rate's source.
  3. **Extended-Day enrollment sentence: removed.**
  4. **"Innovation & Design Camp" and "Innovation & Discovery Camp" stay two names.** A `verify`
     flag records that their portal descriptions are identical.
- **One row is one camp, for one grade band, at one time of day and one price**, with its weeks
  listed. That is the record's 45-row table. — It keeps prices exact and matches Country Day.
- **Names.** Drop the page's time suffix ("(9 a.m.-12 p.m.)"); the hours column carries it. The
  two four-day rows are `'Traditional Summer Camp · four-day week'` and `'Young Adventurers
  Summer Camp · four-day week'` (R3 strips that suffix). The Early School half day is a second
  row named `'Young Adventurers Summer Camp'`.
- **Prices** as the portal prints them: `'$545'`, `'$435'`, `'$510'`, `'$410'`, `'$265'`,
  `'$305'`. Nike keeps one row: `'$299 half · $449 full'`.
- **Hours** in this file's style: `'9:00–4:00'`, `'9:00–12:00'`, `'1:00–4:00'`.
- **Day labels.** Five-day rows `'Mon–Fri'`. Rows only in June 14–17 `'Mon–Thu'`. The half-day
  Young Adventurers row, which runs in all seven weeks, `'Mon–Fri · 4-day wk June 14–17'`.
  `days: []` everywhere, as today.
- **Weeks** list dates, not the school's week numbers: `'June 7–11, June 28 – July 2'`. — Its
  numbering skips 5, which would confuse a parent.
- **Grades.** Labels: `'Rising Primary & TK'`, `'MK–8'`, `'MK–1'`, `'Grades 1–4'`,
  `'Grades 3–8'`, `'Ages 6–13'`. **Do not write "Rising"** on the last five: the school does not
  say (record, TO VERIFY 3). A parent-facing `gap` flag says so in one sentence. Tokens: `pk`;
  `mk`, `k`, `1`–`8` as each band spans them; Nike keeps `1`–`7`. `gradeFilters` unchanged.
- **Category filters** become the school's own headings, verbatim, plus the Nike camp:
  `Traditional Camps`, `Early School Camps`, `Half-Day Specialty Camps`, `Nike Soccer Camp`.
  Tokens `traditional`, `early`, `specialty`, `nike`. — The school lists Nike apart from its own
  three groups. Topic chips such as "Sports" would be our sorting, not the school's.
- **Compare wiring.**
  - Aliases: `'Traditional Camps': ['dayCamp']`, `'Early School Camps': ['dayCamp']`,
    `'Half-Day Specialty Camps': null`, `'Nike Soccer Camp': ['sports']`. Delete `'Specialty'`
    and `'Junior Counselor'` after grepping `src/data/summer/*.ts` for each.
  - Overrides: `sports: 'Soccer Skills Camp'`, `stem: 'Innovation & Design Camp'`,
    `visualArts: 'Messy Art Camp'`, `culinary: 'Little Chefs Cooking Camp'`,
    `nature: 'Nature & Exploration Camp'`, `games: 'Chess & Board Games Camp'`.
  - **Gained:** nature, games. **Lost:** academic (the 2026 tutoring has no listed 2027
    version yet) and performing arts (no theater, music or dance camp; Creative Movement & Yoga
    has dance sequences, but it is not plainly a performing-arts camp).
- **Junior Counselor, the tutoring sessions and the 2026 specialty camps leave** with the 2026
  slate. — In a season roll the new slate replaces the old one.
- **Descriptions**: one short plain sentence each, from the record's "What Each Camp Is" table.
  Keep the school's camp names, brand names included.
- **Cost Planner.**
  - `maxWeeks: 7`, `defaultWeeks: 3`, `defaultTier: 'traditional-full'`.
  - Tiers: `traditional-full` $545; `traditional-full4` $435 (`daysPerWeek: 4`, detail "June
    14–17"); `ya-full` $510; `ya-full4` $410 (`daysPerWeek: 4`); `ya-half` $265; `specialty`
    $305, "Half-day specialty camp". Every other tier goes.
  - Add-ons: `before` 'Before Care 8:00–9:00 a.m.' $65; `after` 'After Care 4:00–5:00 p.m.'
    $65. `tutoring` goes.
  - Fee notes: both kinds of care take $20 off, so $110 in a five-day week, and the two toggles
    add up to $130; care is $52 each in the four-day week (print no four-day total: the portal
    gives none); a morning camp can add only Before Care and an afternoon camp only After Care;
    two half-day specialty camps in one week come to $610, lunch included; the holiday code;
    refunds; the 2026 half-day note; Nike booked and paid separately ($299, $449, plus a
    registration fee whose amount its page does not state).
  - **If Phase 1 is built after January 9, 2027, leave the holiday-code note out.**
  - `aside`: registration is on Homeroom and opened December 16, 2026; each camp closes online 7
    days before it starts, and late registration adds $50; Academic Support and Extension
    classes for grades K–8 are coming, with details due in January.
  - No registration fee row. No page mentions a fee, so do not write "no registration fee".
- **Compare cells.**
  - `summer-weeks` stays `'7'`. quals: June 7 to July 30, 2027, no camp the week of July 5;
    June 14–17 is a four-day week.
  - `summer-camps` → `'35'`. quals: 35 camps on the school's 2027 page, each counted once
    however many weeks it runs, Nike Soccer Camp (US Sports Camps) included.
  - `summer-ages` stays. quals: Early School camp starts at age 3, Traditional and specialty
    camps at age 5 and run through 8th grade.
  - `summer-care-span` stays. quals: $65 a week each, $110 for both, 2027.
  - Delete "Summer 2026 is the last season the school published." from all four.
  - **Both row notes:** add Charlotte Prep to the summer 2027 list. The base sentence stays
    "2026": Cannon, Carmel Christian, Charlotte Catholic, Covenant Day, Gaston Day and Trinity
    are still on it, six against five. **Recount at build time**; if another school has rolled,
    turn the sentence round.
- **Financial Aid line** → `'Summer camp — $265 to $545 a week (2027)'`, the low and high of the
  school's own weekly rates. Nike's $299 and $449 fall inside it.
- **Disagreements recorded, never resolved** (`verify` flags, grouped where natural): the "June
  14-18" label against the June 18 closing; Nike's full day ending at 4:00 or 3:00; the holiday
  code "through" or "before" January 9; the 7-day close against the portal's June 1 window; the
  mislabeled week 4 Before Care option. The Nike row's `desc` also tells the parent that its page
  gives two end times, 3:00 and 4:00 p.m., so check before booking.

## Approvals needed

None. This is data on existing cards. No card, row, tile or layout changes.

## Source material

Already written and **uncommitted**; `/implement` commits and ingests them:

- `source-material/summer-programs/charlotte-prep/Charlotte Preparatory School - Summer Programs - Camp Catalog.md` (new)
- `source-material/summer-programs/charlotte-prep/Charlotte Preparatory School - Summer Programs - Summer Adventures 2026 Catalog.md` (deleted; replaced by the file above)
- `source-material/summer-programs/charlotte-prep/Charlotte Preparatory School - Summer Programs - Summer 2026 Costs.md` (edited)
- `source-material/after-school/charlotte-prep/Charlotte Preparatory School - After School - After School Program Overview.md` (Method entry)

## Out of scope

- The Summer Schedule Builder.
- Homeroom's "After School Care", "Spring Break Camp" and "Spring Studios" tabs. They may fill
  gaps on the After School cards, which is a separate pass.
- The Academic Support and Extension classes. They return as rows, and as Compare's academic
  cell, in a same-season `/summer-refresh` once the school lists them.
- The example line in `.claude/skills/summer-refresh/SKILL.md` that quotes Prep's 2026 range.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch.** From an up-to-date `main`, `git checkout -b feat/prep-summer-refresh`. `git
   status --short` should show the four source files above, this plan and `INDEX.md`. Anything
   else is the user's: never stage it. Commit the records first by explicit path, the deleted
   file included.
2. **Re-check the page.** In Claude in Chrome, reopen
   https://charlotteprep.org/community/summer-camp and count its priced lines (56 on
   2026-12-22). If it changed, update the record and its Method, then go on.
3. **Ingest** with the `ingest-source-material` skill for `summer-programs/charlotte-prep` and
   `after-school/charlotte-prep`. `npm run check:metrics` must show no new unmatched subtopic
   against `main`. Two topics can reorder `src/data/schools.json`: restore HEAD order.
4. **Generate the rows by script.** In the session scratchpad, read the record's catalog and
   description tables and emit `camps:` per the Decisions. It prints rows (45), distinct names
   after the suffix strip (35), rows per category (Traditional 2, Early School 3, Specialty 39,
   Nike 1) and any duplicate `name|price|hours|gradeLabel|weeks` key (0; the table keys on it).
   Review against the record, then paste. Never type rows.
5. **Rewrite `src/data/summer/charlotte-prep.ts`:**
   - Header comment: 2027, the page and the portal, the one 2026 rate kept, no builder.
   - Consts: `SUMMER` (the summer camp page), `PORTAL` (the Homeroom listing), `NIKE`, and
     `BROCHURE` for the planner only. Remove `FORM`, `LANDING` and `K_8`.
   - `catalog.headline` and `subhead`: seven weeks, June 7 to July 30, 2027; closed June 18 and
     July 5–9; full and half-day hours; lunch and snacks; the starting ages 3 and 5.
   - `catalog.intro` (new): every camp on the 2027 page is listed, 45 rows for 35 camps; a camp
     offered to two grade bands, at two times or at two prices has a row for each.
   - `categoryFilters`, `camps`, `flags` and `sources` (page, portal, Nike) per the Decisions.
   - `costPlanner` per the Decisions; `sources`: page, portal, 2026 brochure, Nike.
6. **`src/lib/summerMatrix.ts`:** aliases, overrides and the Prep comment. `npm run
   check:matrices` exits 0 with no new unused alias.
7. **`src/data/metricValues.ts`:** four cells, `//` comments, four `quals`, two row notes.
8. **`src/data/afterSchoolPrograms/charlotte-prep.ts`:** `coverage.summer.text` (seven weeks in
   2027, June 7 to July 30; Before and After Care at **$65/week** each); `season` stays
   `'JUN–JUL'`; add the summer page and the portal to `coverage.sources`.
9. **`src/data/financialAidReports.ts`:** the summer line; add the summer camp page, "retrieved
   22 Dec 2026", to the `fa-beyond` source and the report-level source line.
10. **Schema.** `npm run schema`, then `npm run check:schema`.
11. **Checks**, then the browser walk (see Verification).

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

### Phase 2 — Every other locale

Research prose only, through the overlay layer (`PROSE_TRANSLATED`: es, bn, ht, te, fr, fa, it,
hi, ar). No chrome key changes. Mechanism: `.claude/docs/prose-translation-architecture.md`.

0. **HOLIDAY10 date check** (review pass 1, #5). If today is past January 9, 2027, remove the
   planner's Holiday discount fee note and the holiday-code `verify` flag in English first, then
   translate. Check the date again just before the merge.
1. **Splice every topic the diff touches.** List them with `git diff --name-only main...HEAD --
   src/data`; expect `summer-programs`, `metric-values`, `after-school` and
   `financial-aid-report`. Run `node scripts/i18n_splice_work.mjs --lang <L> --topic <topic>`
   for each topic and locale. **Never re-extract a real work file.** A "dropped" count on
   `summer-programs` is the 2026 slate, expected.
2. **Translate only the blank units, by their `of` stamp.** Parallel translators each get a
   private scratch folder and write one output file; apply centrally. Give each the locale's
   shipped summer glossary, the retired 2026 Prep strings as terminology memory, and the
   student-name rule. Copy figures, prices, clock times and date digits as they are. Keep camp
   and brand names, HOLIDAY10, Homeroom and MK / TK per `src/data/overlays/NOTES.md`. First of
   the month: fr `1er`, it `1º`, ht `1ye`. On apply, reject U+200B, U+200E/F, U+202A–202E,
   U+2066–2069 and U+FEFF; allow U+200C and U+200D.
3. **Rebuild each overlay** with `node scripts/i18n_build_overlay.mjs` per topic and locale.
4. **Integrity.** `check_work_integrity.mjs` reports a string-count "violation" on every spliced
   file, which is expected. Run its language-identity test by hand on the new strings, excluding
   U+0964/0965. Arabic duals in `check:digits` are deliberate.

## Files touched

| File | Change |
|---|---|
| the four `source-material` files above | already written (commit them) |
| `.claude/docs/…`, `src/content/…`, `src/data/schools.json` | regenerated by the ingest |
| `src/data/summer/charlotte-prep.ts` | edit — 2027 Catalog and Cost Planner |
| `src/lib/summerMatrix.ts` | edit — aliases, overrides, comment |
| `src/data/metricValues.ts` | edit — four Prep cells and quals, two row notes |
| `src/data/afterSchoolPrograms/charlotte-prep.ts` | edit — summer box text and sources |
| `src/data/financialAidReports.ts` | edit — summer line and two source lines |
| `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `src/data/overlays/` and work files, four topics × nine locales | Phase 2 |

## Verification

### Phase 1 — English

- [ ] Step 4's script prints 45 rows, 35 names and 0 duplicate keys.
- [ ] `npm run check:metrics`: no new unmatched subtopic.
- [ ] `npm run check:consistency` (R3, R14, R15), `check:matrices`, `check:summerbuilder` (Prep
      is not a builder school), `check:newcontent` (no NEW flag: existing cards),
      `check:cardlink`, `check:quals`, `check:schema`, `check:spelling` pass.
- [ ] `npx tsc -b` is clean.
- [ ] `npm run build` passes up to `check:live`, which is expected to stop it. Run each later
      check in the chain on its own and record the result.
- [ ] `npm run audit:mobile` and `npm run audit:moneyrender` at default scope, logged to a file.
      `summerMatrix.ts` may widen them to a full sweep; it holds no layout, date or dollar, so
      `--only charlotte-prep` is enough for `audit:mobile`.
- [ ] Browser, `/school/charlotte-prep/#summer-programs`: each chip shows its rows (45 / 2 / 3 /
      39 / 1); grade chips `Primary / TK` and `Montessori K` filter correctly; the planner totals
      **$2,025** for 3 full-day Traditional weeks with both care toggles (3 × $545 + 3 × $130),
      and the note about $20 off is visible.
- [ ] Browser, Compare › Summer Programs with Charlotte Prep: 7 / 35 / rising Primary &
      TK–Grade 8 / 8:00 AM–5:00 PM; Yes for day camp, sports, STEM, visual arts, culinary, nature
      and games; not listed for academic, performing arts and faith.
- [ ] Browser: After School's box shows 2027 and $65; Financial Aid shows $265 to $545 (2027).
- [ ] `grep -n 2026` on the summer module finds only the kept $275 note, its source and flag, the
      December 16, 2026 opening, and comments.

### Phase 2 — Locales

- [ ] `npm run check:runtime` and `npm run check:live` resolve every stamp; `npm run build`
      passes end to end.
- [ ] `npm run check:sepdrift -- --lang <L>` per locale; `check:digits`; `check:dates`.
- [ ] `npm run audit:daterender -- --lang ht` (and fa, ar), `audit:moneyrender`,
      `audit:rtlpunct` at default scope. A Latest News headline is never a finding.
- [ ] A hand spot-check of es and hi on the Summer section and the After School box.

## Risks

| Risk | Mitigation |
|---|---|
| R3 reads a stray "N camps" | Before "camps", write only 45 or 35; say "42 specialty listings" if that figure is needed |
| The $275 reads as a 2027 price | It is a note that opens with "summer 2026", never a tier |
| The planner's care toggles overstate the cost | The $20-off note sits beside them, as the 2026 card did |
| The holiday code outlives its date | It carries its end date; leave it out if built after January 9 |
| The school edits the page before the build | Step 2 re-counts it first |
| After School or Financial Aid is missed in Phase 2 | Splice every topic the diff touches |

## Open questions

None blocking. Two calls were made without asking, and the user can change either at the English
review: the $275 as a note rather than a planner option, and Compare's performing-arts cell
going to "not listed".

## Implementation notes

### Phase 1 (2026-12-22)

- **Step 2, page re-check:** reopened in Chrome. Still 56 priced lines (7 Traditional, 7 Young
  Adventurers, 42 specialty at $305), and each matched the record, so the record was not changed.
- **Step 3, ingest:** each topic's ingest re-dated every school's note and reordered
  `src/data/schools.json`. Date-only notes were reverted, and the manifest was restored to HEAD
  order, so the diff holds only Prep's notes and the one renamed document.
- **Step 5, wording:** the plain-language checker does not split a sentence after "p.m.", so the
  catalog subhead puts its hours sentence last. The planner aside reads "It opened December 16,
  2026" under its "Registration is open on Homeroom." title, so the name is not said twice.
- **Step 11, audits:** `summerMatrix.ts` widens the scope to a full sweep. `audit:mobile` ran
  with `--only charlotte-prep` (no overflow at 320/360/390). `audit:moneyrender` has no `--only`,
  so it ran the full sweep: es clean; fr's one finding is a Charlotte Catholic Latest News
  headline, which is never translated and is not a finding.
- **Browser walk:** chips 45 / 2 / 3 / 39 / 1; grade chips Primary / TK 3, Montessori K 16,
  grade 1 30, grade 8 14; planner $2,025 for 3 Traditional weeks with both care toggles, with
  the $20-off note showing; Compare 7 / 35 / rising Primary & TK–Grade 8 / 8:00 AM–5:00 PM, Yes
  for day camp, sports, STEM, visual arts, culinary, nature and games, and not listed for
  academic, performing arts and faith; After School 2027 and $65/week; Financial Aid $265 to
  $545 (2027).
- **Summer Schedule Builder, assessed at the user's request (2026-12-22): NO-GO.** The user
  asked for the builder to be included if Prep scored a GO. It does not: 0 of 45 grade labels
  fit the builder's grade model (rising Primary sits below TK = −1, "MK" is not a token, and
  current-or-rising is TO VERIFY 3); Nike is listed by age in a grade-listed slate; the $52
  four-day care rate needs a short-week care price; lunch is included-only, which needs a rule
  with no option to sell; no registration fee is published. Listing by age does not help: only
  starting ages are published, so the 41 Traditional and specialty rows would have no ages and fail
  `check:summerbuilder` (their labels do not start "Rising "). The assessment is in the record's Method. No builder fields were
  added.


### Adversarial review 2026-12-22

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (commit `6ea80512`) | 5 | 5 | 0 | 5 | 0 |
| 2 (fixes `6ea80512..d3bc652d`) | 2 | 2 | 0 | 2 | 0 |
| 3 (fixes `d3bc652d..0ccb0d3e`) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: pass 3 fixed nothing and nothing changed after it | | | | |

- P1 #1 (should-fix) fixed: the Nike row now says every camper is picked up at noon on Friday (Nike's own page).
- P1 #2 (minor) fixed: the parent-facing grade flag names the rows' labels, "Grades 1–4, Grades 3–8".
- P1 #3 (minor) fixed: the dev-only grade-label flag says the rows print the page's MK–8/MK–1 and the portal's rising Primary & TK.
- P1 #4 (minor) fixed: the builder NO-GO is in these notes, and the record says why listing by age does not help.
- P1 #5 (minor) fixed: Phase 2 step 0 checks the HOLIDAY10 date before translating and before the merge.
- P2 #1 (minor) fixed: the age-basis reason corrected (41 Traditional and specialty rows would have no ages and fail the "Rising " label rule; the reviewer's suggested 44 counted the 3 Early School rows, which already pass).
- P2 #2 (minor) fixed: the Goal points to the NO-GO in these notes.

### Phase 2 (2026-12-22)

- **Step 0:** built on December 22, before January 9, 2027, so the HOLIDAY10 note and its flag
  stay. **Check again before the merge.**
- **Rebase:** onto `main` after `refreshbuilder` (#621, #622) merged. `INDEX.md` conflicted
  twice where both plans appended a row; both rows kept, Prep's first.
- **Splice:** `summer-programs`, `metric-values`, `after-school` and `financial-aid-report` in
  all nine locales. 95 blank units per locale (87 / 6 / 1 / 1, plus the one legitimately empty
  `financial-aid-report` pair, left empty).
- **Translation:** nine parallel translators, one locale each, each given its blank units and
  its own retired 2026 Prep strings and other schools' summer labels as memory. They wrote one
  `output.json` each, applied centrally by `of` stamp after checks: exact stamp set, no empty
  value, no U+200B/200E/200F/202A–202E/2066–2069/FEFF.
  - Every locale translated the school's three category headings, as each already does for
    other schools' categories. "Nike Soccer Camp" stays in English as a brand.
  - A quoted school sentence (HOLIDAY10, "June 14-18" in the flags) stays verbatim in English,
    per the Spanish precedent of the 2026 early-bird note.
  - "Noon" is written as a word (no "12") in bn, hi and te, so no digit is added.
- **Language identity by hand** (danda excluded): every new string is in its locale's script,
  except five kept identical in all nine locales: Nike Soccer Camp, MK–8, MK–1, 9:00–12:00,
  1:00–4:00.
- **Checks:**
  - `check:runtime` and `check:live` resolve all nine locales;
  - `check:sepdrift` shows 0 drifted tokens in each locale;
  - `check:digits` has 0 to review across 855 new units;
  - `check:dates`, `check:moneytext` and `check:chrome` pass;
  - `npm run build` passes end to end;
  - `i18n:leaks` lists no new string in any locale.
- **Hand spot-check (es, hi), in Chrome:** the Summer cards, the After School box and the
  Financial Aid line are translated, with money localized (es `545 US$`, hi keeps `$545`) and
  no markup residue.
- **Browser audits** (full sweep: `summerMatrix.ts` widens the scope):
  - `audit:daterender` for ht, fa and ar is clean;
  - `audit:rtlpunct` for fa and ar is clean;
  - `audit:moneyrender`: es is clean, and fr's one finding is a Charlotte Catholic Latest News
    headline, which is never translated and is not a finding.
