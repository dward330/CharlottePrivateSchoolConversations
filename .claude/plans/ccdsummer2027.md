---
name: ccdsummer2027
title: Charlotte Country Day's Summer Programs move to the 2027 season (Catalog, Cost Planner, Compare cells, After School summer box), without the Schedule Builder
status: abandoned
phases: 2
created: 2026-12-21
branch: feat/ccd-summer-2027
prs: []
---

# Charlotte Country Day: Summer Programs refreshed to 2027

Superseded 2026-12-21 by `/summer-refresh` (plan `summerrefresh`). The user runs
`/summer-refresh charlotte-country-day` instead; its 2027 record stays uncommitted in the
working tree for that run.

## Goal

Country Day's Summer Programs area still shows summer **2026**. The school posted summer
**2027** (registration opens January 5, 2027 at 8 pm on CampDoc). This plan moves the
Camp Catalog and the Summer Cost Planner to 2027. It also moves the four summer Compare cells,
the Compare summer category cells and After School's summer box. The Catalog becomes the
**full 2027 slate**, no longer a sample. Success: every figure on those surfaces matches the
school's four live 2027 pages; the two dead 2026 links are gone; every check in the build passes.

**No Summer Schedule Builder.** `/summer-schedule-builder` scored Country Day **NO-GO** on
2026-12-21. The reasons are in the record's Method entry. In short:
- the school publishes block tuition only, not a price per camp;
- 3 of 79 rows cannot be placed in a session;
- 5 rows start at "Age 4" in a grade-based school;
- three engine gaps: four-day care rates, an age floor inside a grade school, and the farm's own 9–4 day frame with care only at Cannon.

The skill gets a re-run after CampDoc opens. Do **not** add `scheduleBuilder` or any builder
field (`amount`, `gradeMin`, `offerings`, …) in this plan.

## Context

**The record (already written, uncommitted, in the working tree when this plan was made):**
`source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md`.
It was rewritten to 2027 on 2026-12-21 from four live pages read in Claude in Chrome. Its 2026
tables are in git at `a021aaa7`, and every earlier `## Method` entry is kept. **Read it first.** It
holds:
- **Season:** 11 Cannon sessions, numbered S1–S11 by the record:
  - S1 Tue June 1 – Fri June 4;
  - S3 Mon June 14 – Thu June 17;
  - S6 Tue July 6 – Fri July 9;
  - the other eight are Mon–Fri, ending August 13.
  
  The farm runs ten sessions, S1–S10 (June 1 – August 6).
- **Camp table:** 76 Cannon rows (52 Summer Programs, 24 Summer Sports), 72 distinct names,
  150 camp-week offerings (149 placed in a session). It gives each row's school category,
  block, hours, grades and weeks verbatim, our session numbers, and the block tuition.
  **Plus 3 farm programs:**
  - Wild & Rooted, $560;
  - LIT, "$400 per session";
  - Cast & Explore, "$560 per session".
- **Tuition (family pages):** five-day weeks Morning $310, Afternoon $250, Full day $560.
  Four-day weeks (June 14–17, July 6–9) $250 / $200 / $450.
- **Care ("Beyond the Voyage", Cannon only):**

  | Option | Hours | Five-day week | Four-day week |
  |---|---|---|---|
  | Morning Mateys | 7:30–8:30 am | $80 | $65 |
  | Sunset Sailors | 4–5:30 pm | $120 | $95 |
  | Captain's Crew (both) | | $170 | $135 |
- **Lunch:** none sold. Campers bring their own. Lunch is supervised in morning and full-day
  camps, and the gap between a morning and an afternoon camp is supervised free.
- **Registration:** a one-time, non-refundable $15 fee "for the 2027 summer season". It does
  **not** say per camper or per family.
- **Policies:** registration rules, the cancellation fee schedule, the sources, NOT PUBLISHED,
  and an 11-item **TO VERIFY** list.

**The app today.**

- `src/data/summer/charlotte-country-day.ts` (1,134 lines), export `charlotteCountryDay`:
  - `catalog`: 72 rows sampled from the 132-row priced 2026 listing. Its filters are
    time-of-day (Full day / Farm campus / Morning / Afternoon / Swim / Premium academic) plus
    grade bands `jk`, `k2`, `g35`, `g68`, `g912`. `dayFilters: []`. Prices are written
    `'$ 560.00'`, as the 2026 PDF printed them. Two-week split rows are named
    `'<Camp> · four-day week'`. Two `verify` flags, and sources that include the two dead URLs.
  - `costPlanner`: 7 tiers (2026 rates: $280, $230, $410, swim $250/$425, $560, farm $600),
    add-ons `morning` $105, `lunch` $30, `afternoon` $85, a $15 "(per camper)" fee, and notes
    on Super Care and Lunch Care. Aside: "Registration began 1/20/26." Flags and sources are 2026.
- `src/lib/summerMatrix.ts`:
  - `SUMMER_CATEGORY_ALIASES` maps Country Day's time-of-day labels ('Full day': null,
    'Farm campus': nature, 'Morning'/'Afternoon': null, 'Swim': sports, 'Premium academic':
    academic).
  - `SUMMER_OVERRIDES['charlotte-country-day']` names nine 2026 camps. Several are gone in
    2027: 'Farm Camp', 'Musical Theatre', 'CAMMP: Robotics & Coding', 'Kids Adventure Art',
    'Fun with Phonics'.
  - `SUMMER_CATALOG_NOTES['charlotte-country-day'] = 'sample'`.
  - `check:matrices` (`scripts/check_compare_matrices.mjs`) **exits 1 on an override naming a
    camp not in the catalog**, and on a filter label missing from the alias table.
- `src/data/metricValues.ts`, Country Day's cells:
  - `summer-weeks` `'8'`;
  - `summer-camps` `'132'` (session-level, no `quals` entry);
  - `summer-ages` `'Age 4–Grade 12'`;
  - `summer-care-span` `'7:30 AM–5:00 PM'`.
  
  The `summer-weeks` and `summer-camps` row `note`s end with "Providence Day’s, Charlotte
  Christian’s and Charlotte Latin’s figures are from summer 2027."
- `src/data/afterSchoolPrograms/charlotte-country-day.ts`:
  - `summer` (line ~86): `season: 'JUN–JUL'` and a 2026 `text` ("to 24 July 2026", 132
    sessions, $105/$85 care, "A separate summer financial-aid application exists").
  - Watchout (~line 387): "**Three portals, three logins** — … enrichment and summer on UltraCamp …".
  - Watchout (~382) and the fact at ~249 end "Summer programs, by contrast, do have their own aid application."
  
  `scripts/data_dependents.json`'s `summer-programs` entry already names this file as a
  restating one. `season` is extracted prose (`scripts/i18n_fields.mjs`), so a new value is
  spliced in Phase 2.
- `scripts/check_consistency.mjs` **R3**:
  - On a complete slate (no "N of the M … listed" sentence), every "N camps" in `intro` and
    `headline` must equal the row count or the distinct-name count.
  - Names are deduplicated after stripping `' · four-day week'`, the existing convention for a
    price-split row.
  
  **R14** and **R15** hold a row's day label and four-day price against its own weeks and
  description.
- Flag kinds: `verify` is **dev-only** (`src/lib/flagVisibility.ts`); `gap` and `stale` reach
  parents. Research bookkeeping goes in `verify` flags, never in prose (CLAUDE.md).

**Nearest precedent:** Part A of `.claude/plans/charlottechristianschedulebuilder.md` and of
`charlottelatinschedulebuilder.md` (the 2026 → 2027 season refresh of the Catalog, Cost
Planner and Compare cells), minus their builder parts. Their Implementation notes record that
`npm run build` stops at `check:live` until Phase 2 re-splices the changed English. That is
expected, so run the remaining checks on their own.

## Decisions

- **The Catalog becomes the full slate**, every row on the four pages. Drop the "sample"
  intro wording and `SUMMER_CATALOG_NOTES['charlotte-country-day']`. — The pages now list
  every camp, and the app's rule is to mirror the fullest record.
- **One row is one camp in one block at one price.** A camp listed under Morning and Afternoon
  is two rows. A camp running in both four-day and five-day weeks is split into a five-day row
  and a `'<Camp> · four-day week'` row, the 2026 convention R3 already understands.
  **Expected: 88 Cannon rows (76 + 12 four-day splits) + 3 farm rows = 91 rows, 75 distinct
  names.** The script computes these. If it disagrees, trust the script and fix the intro.
  — This keeps prices exact, and the later builder run needs no restructure.
- **The price on a Cannon row is its block's published weekly tuition**, written as the pages
  print it (`'$310'`, `'$250'`, `'$560'`, four-day `'$250'`, `'$200'`, `'$450'`). The intro
  and a `gap` flag say the school prices by block, not per camp. — It is the school's own
  published rate for that camp. Never present it as a figure the school printed for that
  camp alone.
- **Category filters become the school's 2027 categories**: the seven Summer Programs
  categories, the three Summer Sports ones, and "Summer at Our Farm". Use the labels verbatim
  without the "(N camps)" counts, and keep the grade filters `jk`/`k2`/`g35`/`g68`/`g912`.
  Each row's `categoryLabel` is its school category. — The school organizes by activity now,
  so the Compare matrix can read activities from aliases instead of overriding names.
- **Matrix wiring:**
  - Add the 11 new labels to `SUMMER_CATEGORY_ALIASES`:
    - Classic Camp, Life Skills, and Adventure → `dayCamp`
    - Science, STEM, and Discovery → `stem`; Engineering, Robotics, and Space → `stem`
    - Games and Strategy → `games`
    - Art and Creativity → `visualArts`
    - Drama, Music, and Movement → `performingArts`
    - Reading, Writing, and Learning → `academic`
    - Active Adventures, Individual Sports and Team Sports → `sports`
    - Summer at Our Farm → `nature`
  - Cut `SUMMER_OVERRIDES['charlotte-country-day']` to `{ culinary: 'Cooking Around the World
    with Ms. Alfano' }`.
  - Delete the six Country Day-only time-of-day aliases once nothing uses them. Confirm by
    grep that no other school's filter label is 'Full day', 'Farm campus', 'Morning',
    'Afternoon', 'Swim' or 'Premium academic'. Keep any still used.
  - Update the file's header comment, which describes Country Day's time-of-day taxonomy.
  
  — These are data mappings onto existing Compare rows, so no UX approval is needed.
- **No 2027 swim camp**: drop the swim rows and tiers. No summer page lists one, and the 2026
  swim page is a 404.
- **Farm rows** have hours `'9 am–4 pm'` and the farm's own prices.
  - Wild & Rooted: weeks "June 1–August 6" and price `'$560'`.
  - LIT: price `'$400 per session'`. Its weeks are not published, so omit `weeks`
    (the type allows that) and note it in `desc`.
  - Cast & Explore: weeks "June 1–4, July 12–16, Aug 2–6" and price `'$560 per session'`.
  
  No farm row splits, because the farm publishes one price.
- **Cost Planner:**
  - `maxWeeks: 11`, `defaultWeeks: 4`, `defaultTier: 'fullday'`.
  - Tiers: `morning` $310, `afternoon` $250, `fullday` $560; `morning4` $250, `afternoon4`
    $200 and `fullday4` $450, each with `daysPerWeek: 4`; `farm` $560 (Wild & Rooted and Cast
    & Explore, 9 am–4 pm, Waxhaw); `lit` $400.
  - Add-ons: `before` "Morning Mateys 7:30–8:30 am" $80 and `after` "Sunset Sailors 4–5:30 pm"
    $120. Add-ons carry one weekly price, so the four-day care rates and Captain's Crew go in
    fee notes.
  - Fees: `{ label: 'One-time registration fee, 2027 season', value: '$15', amount: 15 }`.
    Never "per camper", since the 2027 pages do not say.
  - Fee notes:
    - Captain's Crew is $170, or $135 in a four-day week, saving $30 or $25 against the two
      bought separately.
    - Four-day care is $65 and $95.
    - Lunch: none is sold and campers pack one; it is supervised in morning and full-day camps
      and free between a morning and an afternoon camp.
    - Farm campers bring lunch; the shuttle leaves Cannon at 8:15 am.
  - The aside is the January 5 CampDoc opening, the noon-Tuesday close and the cancellation
    schedule, as published.
- **Compare cells:**
  - `summer-weeks` → `'11'`, comment "June 1 – August 13, 2027; S1, S3, S6 four-day weeks;
    the farm runs S1–S10".
  - `summer-camps` → `'163'`: 150 Cannon camp-week offerings + 10 Wild & Rooted + 3 Cast &
    Explore. LIT is not counted, because its weeks are not published. Add a `quals` entry
    (`kind: 'scope'`) saying so, in the shape of Cannon's.
  - `summer-ages` stays `'Age 4–Grade 12'`, with a new comment: Age 4 to rising grade 8,
    rising 12th for College Essays, farm rising 2–10.
  - `summer-care-span` → `'7:30 AM–5:30 PM'`.
  - Add Country Day to the "figures are from summer 2027" sentence in both row notes.
  
  — Country Day's cell stays on the camp-week basis it has always used ("Country Day the
  same" in the row comment).
- **After School summer box** → 2027: `season: 'JUN–AUG'`, and new `text` from the record.
  — It restates the season (data_dependents), and a stale box contradicts the Summer card.
- **No NEW flag.** — This is a data refresh of existing cards; `check:newcontent` confirms.
- **Adult names** on the camp pages (teachers, coaches, partners) may stay in camp names as
  the school titles them ("… with Ms. Ellis"). No student is named anywhere.

## Approvals needed

**Six data questions, put to the user at planning time (2026-12-21).** Each has a default in
*Open questions*. `/implement` uses the user's answers if they are recorded in this plan's
Implementation notes, otherwise the defaults. No UX approval is needed: this plan adds no card,
tile, Compare row or metric key, and changes no component.

## Source material

- `source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md`
  — rewritten to 2027 during planning, **uncommitted**. Its sources are the four live pages
  `https://www.charlottecountryday.org/summer`, `/summer/program-details`,
  `/summer/sports-details` and `/summer/farm-details`, plus `/summer/camp-leaders` for the
  rate disagreement. `/implement` ingests it first.

## Out of scope

- The Summer Schedule Builder, and the engine changes it would need for Country Day (four-day
  care rates, an age floor in a grade school, a second day frame). Re-run
  `/summer-schedule-builder` after CampDoc opens on January 5, 2027.
- A per-camp price from CampDoc. It is not public yet.
- Any component, chrome key or CSS change.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout -b feat/ccd-summer-2027` from an up-to-date `main`. The
   uncommitted record comes along. `git status --short` must show only that file modified.
2. **Ingest the record.** Run the `ingest-source-material` skill for
   `summer-programs/charlotte-country-day`. Summer Programs is a full-substitution area.
   `npm run check:metrics` must show **no new** unmatched subtopic (compare against `main`). If
   the two-topic manifest reorders, restore HEAD order (memory: two-topic ingest reorders the
   manifest).
3. **Generate the catalog rows by script.** Write a throwaway script in the session scratchpad
   that reads the record's `## Camp Catalog` table and the farm table, and emits the `camps:`
   array.
   - **Splits:** one row per block, plus a `' · four-day week'` row wherever a camp runs in
     both four-day (S1/S3/S6) and five-day weeks.
   - **Row fields:**

     | Field | Value |
     |---|---|
     | `category` | a token for the school category |
     | `categoryLabel` | the school's category, verbatim |
     | `grades` | the grade-band tokens the range overlaps |
     | `gradeLabel` | verbatim, e.g. `'Grades JK–4'`, `'Age 4–JK'`, `'Grade 12'` |
     | `days` | `[]` |
     | `dayLabel` | `'Mon–Fri'`, or the four-day row's own days (`'4-day wk'`, as 2026 did) |
     | `price` | the block rate |
     | `hours` | `'8:30 am–12:30 pm'`, `'1–4 pm'`, `'8:30 am–4 pm'`, or `'9 am–4 pm'` (farm) |
     | `weeks` | that row's weeks, verbatim |
     | `desc` | one short plain sentence per camp from the page description (grade 8–10 reading level, no student names) |

   - Print the counts: rows, distinct names after the split-suffix strip, rows per category.
   - Review the output by hand against the record, then paste it in.
4. **Rewrite the catalog in `src/data/summer/charlotte-country-day.ts`.**
   - Update the file header comment for 2027.
   - `headline`: the slate size and the three programs, with counts only as rows or distinct
     names (R3).
   - `subhead`:
     - June 1 – August 13, 2027;
     - the three four-day weeks, by date;
     - the farm June 1 – August 6;
     - block tuition $310 / $250 / $560 (four-day $250 / $200 / $450).
   - `intro`: a complete-slate intro with no "N of the M listed". It says Morning and
     Afternoon listings of one camp are separate rows, and four-day weeks are separate rows.
     It names the school's 150+ count, written without the word "camps" right after the
     number so R3 does not read it.
   - `categoryFilters`: `All` plus the 11 categories.
   - `gradeFilters`: unchanged.
   - `camps`: from step 3.
   - `flags`:
     - remove both 2026 flags;
     - a `gap` flag: the school prices by block, not per camp, and per-camp prices may appear
       when registration opens January 5 on CampDoc;
     - the open-question flags below;
     - a `verify` flag for the Camp Leaders rate disagreement and the "8 camps" Science
       heading that lists 7.
   - `sources`: the four live pages. Remove the 2026 listing PDF, Camp Ready and Swim Camps.
5. **Rewrite the Cost Planner** in the same file, per the Cost Planner decision.
   - `headline` and `subhead` for 2027.
   - Tiers and add-ons as decided; tier labels and details in plain words.
   - Fees and notes, with the Captain's Crew and four-day care figures char-for-char.
   - `aside`: title "Registration opens January 5 at 8 pm." Text: CampDoc; first come, first
     served; closes at noon the Tuesday before each camp; the waitlist 24-hour rule; the
     cancellation schedule.
   - `flags`:
     - a `gap` flag: no sibling or multi-week discount is published for 2027;
     - a `gap` flag: the registration fee's basis (camper or family) is not stated;
     - a `gap` flag: the S1 four-day tuition and the farm's four-day prices are not stated;
     - a `verify` flag: the Camp Leaders page's $300 / $240 half-day rates.
     
     Remove the 2026 Lunch Care and refund flags. 2027 publishes a full cancellation schedule.
   - `sources`: the summer home, Summer Programs, Summer Sports and Our Farm pages.
6. **Compare matrix wiring in `src/lib/summerMatrix.ts`**, per the Matrix wiring decision:
   - the new aliases;
   - the cut override;
   - the removal of unused Country Day-only aliases (grep first);
   - delete the `'sample'` note line;
   - update the header comment.
   
   Run `npm run check:matrices`. It must exit 0 and must not list a new unused alias.
7. **Compare cells in `src/data/metricValues.ts`**: the four values, comments, the
   `summer-camps` `quals` entry, and the two row notes, as decided. Count 163 by script from
   the record, never by hand.
8. **After School summer box in `src/data/afterSchoolPrograms/charlotte-country-day.ts`.**
   - `season: 'JUN–AUG'`.
   - `text`: Country Day Summer Programs, Summer Sports and Our Farm, June 1 – August 13,
     2027. Morning Mateys 7:30–8:30 am $80 a week and Sunset Sailors 4–5:30 pm $120 a week
     (four-day weeks $65 / $95). Registration opens January 5 on CampDoc.
   - Before editing the watchout "Three portals, three logins" and the summer financial-aid
     sentences (~249, ~382, and the box), **open in Claude in Chrome** both
     `https://www.charlottecountryday.org/cd-experience/after-school` and the school's
     financial-aid pages.
     - The portal watchout: summer is now on CampDoc. Change only the summer half, unless the
       after-school page shows enrichment moved too.
     - Summer financial aid: see Open question 7.
   - Add a dated `### Re-verification` entry to the after-school record's `## Method` for
     what was read.
9. **Docs and schema.** `npm run schema`, then `npm run check:schema`.
   `scripts/data_dependents.json` needs no new entry (no new consumer); confirm.
10. **Checks (English).**
    - `npm run check:consistency`: R3, R14 and R15 clean for Country Day. Fix in the data,
      never with an allowlist.
    - `npm run check:matrices`, `npm run check:metrics`, `npm run check:newcontent`.
    - `npm run check:summerbuilder`: still four schools, and Country Day absent.
    - `npm run check:cardlink`.
    - `npm run check:plain`: a report. The hook gates each edit.
    - `npx tsc -b`.
    - `npm run build`: it is expected to stop at `check:live` on `summer-programs`,
      `metric-values` and `after-school` until Phase 2. Run every later check in the build
      chain on its own and record the result.
11. **Browser check.** `npm run build && npx vite preview`, then:
    - `npm run audit:mobile` and `npm run audit:moneyrender` at default scope (data-only: do
      not pass `--all`);
    - open `/school/charlotte-country-day/#summer-programs` and walk the Catalog;
    - every category chip filters correctly, and the 11-chip row wraps on a 390px phone;
    - the Cost Planner totals a four-week full-day summer with both care add-ons as $560×4 +
      $200×4 + $15;
    - Compare › Summer Programs shows Country Day's new cells and category Yes cells.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

### Phase 2 — Every other locale

Research prose only: the overlay layer, `PROSE_TRANSLATED` in `src/lib/i18n.ts` (es, bn, ht,
te, fr, fa, it, hi, ar). No chrome keys change. Mechanism:
`.claude/docs/prose-translation-architecture.md`.

1. **List every topic the diff touches:** `git diff --name-only main...HEAD -- src/data`.
   Expect `summer-programs`, `metric-values` and `after-school`. For each topic and locale,
   run `node scripts/i18n_splice_work.mjs --lang <L> --topic <topic>`. **Never re-extract.**
   A large "dropped" count on `summer-programs` is the 2026 rows, which is expected.
2. **Translate only the blank units, by `of` stamp.** Parallel translators each get a private
   scratch folder and write one output file. Apply centrally by stamp.
   - **Give each translator:** the locale's shipped summer glossary (grade labels, category
     names, care names), plus the retired 2026 strings' translations as terminology memory.
   - **Copy as-is:** session dates, grade ranges, prices and clock times.
   - **Keep:** camp and program names that are proper names (Morning Mateys, Sunset Sailors,
     Captain's Crew, CampDoc, Wild & Rooted), per each locale's NOTES.md practice.
   - **On apply:** reject bidi marks and U+200B/U+200E/U+200F/U+202A–202E/U+2066–2069/U+FEFF.
     Allow U+200C and U+200D.
3. **Rebuild overlays** with `node scripts/i18n_build_overlay.mjs` for each topic and locale.
4. `check_work_integrity.mjs` reports a string-count "violation" on spliced files (expected).
   Run its language-identity test by hand on the new strings, excluding U+0964/0965.
   `check:digits` may flag Arabic duals: keep them.

## Files touched

| File | Change |
|---|---|
| `source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md` | already rewritten to 2027 (commit it) |
| `.claude/docs/…`, `src/data/schools.json` | regenerated by the ingest |
| `src/data/summer/charlotte-country-day.ts` | edit — 2027 catalog (full slate, ~91 rows) and Cost Planner |
| `src/lib/summerMatrix.ts` | edit — aliases, override, sample note, header comment |
| `src/data/metricValues.ts` | edit — four Country Day summer cells, a `quals`, two row notes |
| `src/data/afterSchoolPrograms/charlotte-country-day.ts` | edit — summer box, portal watchout, aid sentences per the open question |
| `source-material/after-school/charlotte-country-day/*.md` | edit — a dated re-verification Method entry |
| `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `src/data/overlays/{summer-programs,metric-values,after-school}.<L>.json` + work files | Phase 2 |

## Verification

### Phase 1 — English

- [ ] `npm run check:metrics`: no new unmatched subtopic.
- [ ] `npm run check:consistency`: R3, R14, R15 clean for `charlotte-country-day`.
- [ ] `npm run check:matrices`: exit 0. No override names a missing camp; every Country Day
      filter label is aliased.
- [ ] `npm run check:summerbuilder`: passes, and Country Day is not a builder school.
- [ ] `npm run check:newcontent`, `npm run check:cardlink`, `npm run check:schema`.
- [ ] `npx tsc -b`: clean.
- [ ] `npm run build`: passes everything up to `check:live`. The later checks pass when run
      alone.
- [ ] `npm run audit:mobile` and `npm run audit:moneyrender` at default scope: no finding on
      Country Day's Summer cards.
- [ ] Browser: chips filter, the planner arithmetic matches, the Compare cells show, and no
      "sample" note appears under Country Day's Compare summer cells.

### Phase 2 — Locales

- [ ] `npm run check:runtime` and `npm run check:live`: every stamp resolves, and `npm run
      build` passes end to end.
- [ ] `npm run check:sepdrift -- --lang <L>` for each locale, and `npm run check:digits` on the
      new units.
- [ ] `npm run check:dates`, then `npm run audit:daterender -- --lang ht` (Kreyòl dates come
      from `HT_MONTHS`), plus fa and ar.
- [ ] `npm run audit:moneyrender` and `npm run audit:rtlpunct` at default scope.
- [ ] Hand spot-check of es and hi on the Summer Programs section and the After School box.

## Risks

| Risk | Mitigation |
|---|---|
| R3 reads a stray "N camps" in the intro or headline | Write counts only as the row or distinct-name count. Keep "150+" from being followed by "camps". Run `check:consistency` before committing |
| An override names a camp spelled differently from the row | Copy `'Cooking Around the World with Ms. Alfano'` from the generated rows; `check:matrices` fails loudly |
| The block rate reads as a per-camp price | The intro and a `gap` flag say the school prices by block, and CampDoc may show per-camp prices |
| A Saturday date printed as if valid | The open-question defaults below |
| A two-topic ingest reorders `schools.json` | Restore HEAD order (memory note) |

## Open questions

Put to the user on 2026-12-21. `/implement` uses any recorded answer, else the default.

1. **Half-day tuition**: $310 / $250 (family pages) vs $300 / $240 (Camp Leaders page, for
   camp directors). — **default:** the family pages, plus a dev-only `verify` flag naming the
   other figures.
2. **Shipwrecked with Bucky "June 1–5*"** (June 5, 2027 is a Saturday). — **default:** keep the
   school's weeks text verbatim, treat it as S1 (June 1–4, as the farm page dates that week),
   and add a `verify` flag.
3. **Newton’s Playground "June 12–16"** (a Saturday). — **default:** keep the row with its weeks
   verbatim, and add a parent-facing `gap` flag: the school lists the camp for June 12–16,
   which starts on a Saturday, so confirm its week at registration.
4. **S1 four-day tuition** is not stated (only June 14–17 and July 6–9 are named). —
   **default:** Shipwrecked's four-day row covers S1 and S6 at the published four-day rate
   $450, a `gap` flag says the S1 rate is not stated, and a `verify` flag records the inference.
5. **Writing College Application Essays** is listed under both Morning and Afternoon on
   June 7–11. — **default:** two rows at $310 and $250, as listed, plus a `verify` flag that
   2026 priced it above the half-day rate.
6. **Full slate and block pricing.** — **default:** list every row (~91), price each at its
   block rate, and say so in the intro and a `gap` flag (Decisions above).
7. **Summer financial aid** is not on the 2027 summer pages. — **default:** look for it on the
   school's financial-aid pages in Chrome. If it is found, keep it with the page cited. If not,
   ask the user: keep it year-tagged with a `verify` flag, or remove it from the box, the fact
   at ~249 and the watchout at ~382. Absent an answer, remove it, and say so in the PR.
