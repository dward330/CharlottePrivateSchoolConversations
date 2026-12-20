---
name: charlottechristianschedulebuilder
title: Charlotte Christian gets the Summer Schedule Builder on its 2027 slate, with four engine changes (JK and single-sex grades, no combined care rate, bridge-care lunch, a registration fee that rises after a date)
status: implemented
phases: 2
created: 2026-12-20
branch: feat/ccs-schedule-builder
prs: [614]
---

# Charlotte Christian: the Summer Schedule Builder on its 2027 slate

## Goal

Charlotte Christian (`charlotte-christian`) gets the Summer Programs area's third card, the
Summer Schedule Builder, on its **2027** season, the coming summer, which the school has
already posted. The whole Summer Programs area moves from 2026 to 2027: the Catalog becomes the
full 2027 slate (144 camp offerings in 116 rows), the Cost Planner moves to 2027 prices, and
the four Compare cells follow.

Charlotte Christian's summer does not fit the engine as built, in four ways. The user approved
building all four on 2026-12-20 (skill verdict **GO with engine work**):

1. its lowest grade is **JK**, and single-sex camps are marked **in the grade column**;
2. it publishes **no combined care rate**;
3. it sells **no lunch**: the noon hour is free supervision for a camper with a morning and an
   afternoon camp, and lunch is packed;
4. its registration fee **rises after a date** ($35 per camper before May 18, $45 after).

Each change is designed first in the design project, built with unit tests, and proven not to
move a single Providence Day or Cannon total. Success: Charlotte Christian's builder prices any
week exactly as the school's pages would, Providence Day's and Cannon's cards are byte-for-byte
unchanged in their totals, and every check in the build passes.

## Context

**Where this came from.** `/summer-schedule-builder charlotte christian school` ran on
2026-12-20. It read the live Summer Camps page (144 camp tiles plus 145 description pop-ups)
in Claude in Chrome and the 2027 At-a-Glance brochure PDF, and diffed the two by script. It
wrote the record below. The user then made three decisions:
- build the four engine changes ("Let's proceed with your recommendation");
- use the live page's 13-camp Week 2 afternoon;
- let the live page win every other brochure disagreement.

The user also said: "Use claude design if you like for a charlotte christian fit of the
builder". That is step 2 below.

**The record** (uncommitted, uningested, on `main`'s working tree when this plan was written):
`source-material/summer-programs/charlotte-christian/Charlotte Christian - Summer Programs - Camp Catalog.md`.
It holds the season table, a 144-row `## Camp Catalog` table (one row per live tile:
camp, grades, price, week, block, hours as published), rates, policy, sources, NOT
PUBLISHED, TO VERIFY and a dated `### Transcription 2027` Method entry. The 2026 version is
at commit `5d26847a`. The brochure PDF sits beside it (gitignored).

**The 2027 facts the build needs** (all in the record):

- **Season.** Six Mon–Fri weeks:
  - W1 June 7-11
  - W2 June 14-18
  - W3 June 21-25
  - W4 June 28-July 2
  - W5 July 12-16
  - W6 July 19-23

  No camps July 5-9, and no short week. Juneteenth (Fri June 18) and Fri July 2 are printed as
  camp days; the record's TO VERIFY says so.
- **Every camp is half-day.** Morning 9 a.m.-Noon, Afternoon 1-4 p.m.; there is no full-day
  camp. The care frame:
  - Early Care 8-9
  - Lunch/Bridge Care Noon-1
  - After Care 4-5

  So `hours` = `{ careOpen: 8, campStart: 9, lunchStart: 12, lunchEnd: 13, campEnd: 16, careClose: 17 }`.
- **Rates.**
  - Early Care and After Care: "$50/week or $10/day" each. No combined rate.
  - Lunch/Bridge Care: "only provided for campers enrolled in a morning and afternoon camp
    and is free of charge. Please note, lunch is not provided and each camper must bring
    their own."
  - Registration: "$35 per camper one time before May 18" / "$45 per camper one time after
    May 18".
  - Cancellation fee: $50.
  - Late fees: $25/15 min after 12:00 for morning camps; after 5 p.m. for Extended Care.
  - Registration opens Jan. 4, 2027 (CampBrain).
- **Grades.** Rising 2027-28; "JK campers must have turned 4 years old by Feb. 1, 2027". Grade
  labels on the live page:
  - `JK-6`, `K-6 boys`, `1-5 Girls`, `JK-K`, single grades `1`…`4`, `1-11`, `8-9`;
  - 44 rows reach JK; 24 are girls-only and 7 boys-only, marked only in the grade column;
  - the highest grade on any 2027 camp is 11.
- **Counts** (computed by script during planning):
  - **144 offerings** (one per live tile; 79 morning, 65 afternoon) in **116 builder rows**,
    one per (name, price, grade label, block); 23 rows are multi-week.
  - **110 distinct names.** Six names fall on two rows because the block or the grade label
    differs: Harry Potter Experience (W1 PM, W6 AM), American Girl Adventure (W2 AM and PM),
    Movie Making Madness Film Camp (W2 AM K-3, W2 PM 4-8), Focus on Fun (W3 AM, W6 PM), Barbie
    Blast (W5 AM and PM), Pickleball Summer Fun (W6 AM and PM).
  - Prices: $200 ×121, $190 ×17, $210 ×2 (Minecraft), $325 ×4 (The OG Literacy Lab
    editions). No camp spans weeks as a run; no camp is priced by the day.
- **Week and block** come from the record's table, which already applies the brochure's fix
  for the five self-contradicting tiles. Never re-derive them from a tile's "Morning Session"
  label.

**The engine and card as they stand** (post #613, confirmed):

- `src/lib/summerSchedule.ts` (583 lines), the pure engine.
  - Care pricing at the `weekOf` care block (~L340–353): `before && after` → always
    `rates.completeCare` plus a `completeCare` note with `saving`.
  - Lunch: `coversLunch`, `am`, `pm`, `halves = ctx.lunch.included === 'fullDayOrHalves'`,
    `lunchIncluded = has && (camp.lunchIncluded || (halves && (coversLunch || (am && pm))))`.
    The `twoHalfDays` note appears only under `halves`.
  - `summary()` adds `ctx.rates.registration` once.
  - Types: `CareKey = 'before' | 'after'`, `WeekCare.lunch?: string`, `Issue` union
    (`completeCare`, `lunchAlreadyIncluded`, `twoHalfDays`, `girlsOnly`, `boysOnly`, …).
- `src/data/summerPrograms.ts`: `CampRow` builder fields (L76–137), `BuilderRates` (four
  numbers), `BuilderLunch { included: 'fullDayOrHalves' | 'never'; options }`, `ScheduleBuilder`
  (`basis`, `ageAsOf`, `registrationPer: 'family' | 'camper' | 'unstated'`, …).
- `src/components/SummerScheduleBuilder.tsx` (1,320 lines):
  - `GRADES` L142; `gradeName`/`gradeLong` L148–155 print `gradeTK`/`gradeLongTK` for −1;
  - `LunchWords` L164–172 (`classic` = one `fullDayOrHalves` option);
  - `issueText` L300–330 (`note_completeCare`, `note_twoHalfDays`, `note_girlsOnly`);
  - the bulk care row ~L785–805, including one lunch button per option;
  - per-week chips ~L922–945: the `lunchIncluded` info chip, else one button per option;
  - the summary lines ~L1149–1156: `registrationOnce`;
  - the print sheet ~L1243–1305: `sheetComplete` when both care blocks are on,
    `sheetLunchIncluded`, and the registration line chosen by `registrationPer`.
- `scripts/check_summer_builder.mjs` (236 lines, in the build), and its `--dir` option for
  test fixtures:
  - `gnum` L74 knows only `TK`, `K` and digits; `gradeRange` L76 splits on `-–,`;
  - L195–198: `girlsOnly`/`boysOnly` must be set exactly when the name carries `(G)`/`(B)`;
  - L206–224: rates against the Cost Planner (add-ons `before`/`after`, lunch options by id
    and **at least one**, registration = the first non-note fee with an `amount`, and a
    `$completeCare` figure in some fee note).
- `scripts/summer_schedule.test.mjs` (447 lines): tests 1–14, ages a–i (`ages i` holds
  Providence Day's 12 baseline plans in `scripts/fixtures/pd_builder_baseline.json`
  byte-identical), also a–e, check a–c (spawn the check with `--dir`).
- `scripts/audit_summer_builder.mjs` (523 lines). It picks its plan by rule (L88–107): a
  full-day camp (`S_FULL`), two clashing mornings, and a lone morning with After Care.
  **Charlotte Christian has no full-day camp, so today it exits 2** at L100.
- `src/locales/en.json` `summerPrograms.builder` (156 keys):
  - `gradeTK`/`gradeLongTK` "TK";
  - `note_completeCare`, `sheetComplete` ("Complete Care … · {{price}}");
  - `lunchIncluded`/`sheetLunchIncluded` "Lunch included";
  - `note_twoHalfDays` ("Two half-day camps in one session: lunch and the {{hours}} hour are
    included.");
  - `registrationOnce` "Registration fee (once)";
  - `sheetRegistrationCamper` "Registration fee (once per camper, per season)".

  Every one of these would be **wrong for Charlotte Christian**: no Complete Care, lunch is
  not included (supervision is), JK is not TK, and $35 is not the fee after May 18.
  `TRANSLATED` in `src/lib/i18n.ts` is `en es bn ht te fr fa it hi ar`.
- `src/lib/localizeData.ts` L131 `NO_TRANSFORM_KEY` protects ISO-date keys (`dates`,
  `ageAsOf`) from `isolateFigures()`. The #606 trap: an isolate around an ISO date made every
  date an Invalid Date in fa/ar and took the Summer section down.
  `scripts/i18n_fields.mjs` `SKIP_KEYS` (a `Map`, L230+) lists `dates`, `ageAsOf`,
  `registrationPer`. **Never add a second entry for a key**, because a later `set` replaces
  the first silently.
- Charlotte Christian's summer module today: `src/data/summer/charlotte-christian.ts`
  (1,446 lines):
  - the 2026 Catalog: 96 collapsed rows, `dayLabel` `'Mon-Fri'` with a hyphen, `weeks`
    `'Week 1'` / `'Weeks 1, 2'`, no builder fields;
  - its category filters (sports, stem, arts, themed, academic, culinary, nature, games,
    premium);
  - grade filters `jk`, `g12`, `g35`, `g68`, `g912`;
  - a Cost Planner with seven tiers including two four-day tiers ($155, $160), add-ons
    `early`/`after`, the $35 fee, and a `verify` flag about May 17 vs 18 and $25 vs $50 that
    2027 resolves.

  **Its early-care add-on id is `early`**: the check needs `before`.
- Compare (`src/data/metricValues.ts`):
  - `summer-weeks` L2206 `'6'`;
  - `summer-camps` L2253 `'133'` ("session-level rows; ~96 distinct camps");
  - `summer-ages` L2318 `'JK–Grade 12'`;
  - `summer-care-span` L2387 `'8:00 AM–5:00 PM'`;
  - plus `quals` blocks at L2233 and L2417.
- `src/lib/summerMatrix.ts` L109: `SUMMER_OVERRIDES['charlotte-christian'] = { performingArts: 'Superstar Dance Camp' }`.
  The 2027 live title is **`Super Star Dance Camp`**. There is no `SUMMER_CATALOG_NOTES` entry
  for Charlotte Christian.
- `src/data/newContent.ts` L81–82: the Providence Day and Cannon builder card entries.
- **Design project:** artifact `61c27c59-5840-4642-8db0-3a225d662262` (listed during planning,
  version `1797794727-2270`). It holds `project/Summer Schedule Builder Card.dc.html` (PD),
  `- Cannon.dc.html`, `- Ages and Lunch Options.dc.html`, `- Phone View.dc.html`,
  `project/Summer Programs Section.dc.html`, `project/Compare Schools - Summer Programs.dc.html`,
  `project/compat.json` and `project/As Built - Index.md`. Capture commands are in
  `.claude/docs/design-sync.md` *Capture commands* (L586–601), and the Card coverage row
  `the-summer-schedule-builder` is at L378 (count 2, Providence Day and Cannon).

**Precedents followed:** `buildershape` (engine shape changes, a PD baseline captured before the
engine moved, design first) and `cannonschedulebuilder` (one school's full slate, a per-school
design page, the audit's `--school`).

## Decisions

**The four engine changes** (names checked unused in `src/` and `scripts/` during planning):

- **JK: `scheduleBuilder.preKLabel?: 'TK' | 'JK'`, default `'TK'`.** Grade −1 keeps its
  number. Only its label changes:
  - new chrome keys `gradeJK` and `gradeLongJK` (English "JK"; the design may lengthen the
    long form, e.g. "JK (junior kindergarten)");
  - `gradeName`/`gradeLong` take the label from the school's `preKLabel`;
  - the check's `gnum` accepts `JK` as −1 **only** for a `'JK'` school and `TK` only for a
    `'TK'` school, so a label can never print the other school's word.
- **Single-sex in the grade column: read it from `gradeLabel`.** The check derives the
  expected flag from the English label: `girlsOnly` is required exactly when the name carries
  `(G)` **or** the label ends in ` girls` (any case: `1-5 Girls` and `JK-3 Girls` are printed
  that way); likewise `(B)` / ` boys`. `gradeRange` strips that suffix before parsing.
  - Labels and names stay **as printed**: never drop "girls", never add `(G)`.
  - The engine already emits `note_girlsOnly`/`note_boysOnly`, so no new chrome is needed.
  - "Girls Just Wanna Have Fun" carries `2-6 girls` in its label, so it is flagged through the
    label and its name is untouched.
- **No combined care rate: `BuilderRates.completeCare` becomes optional.**
  - When it is absent and both blocks are on, the week costs `beforeCare + afterCare` with
    **no** `completeCare` note.
  - The print sheet prints the two existing lines, `sheetBefore` and `sheetAfter`, each with
    its own price (`rates.beforeCare` / `rates.afterCare`), never `sheetComplete`.
  - The check requires a `$completeCare` fee note only when `completeCare` is set.
  - Providence Day and Cannon keep theirs, so they are unchanged.
- **Bridge-care lunch: `BuilderLunch.included` gains `'bridgeCare'`.** It means: no lunch is
  sold, and the lunch hour is free supervision for a camper with a morning and an afternoon
  camp in that session, with lunch packed from home.
  - `options` must be **empty** under `'bridgeCare'` and non-empty under the other two rules
    (the check enforces both).
  - The engine sets `bridgeCare: boolean` on a `Week` (has a morning and an afternoon camp)
    and charges nothing for lunch. `lunchIncluded` stays `false` under this rule, because
    lunch is not included.
  - New chrome, worded in the design step:
    - a per-week info chip in place of "Lunch included" (working English "Bridge care free");
    - a note replacing `note_twoHalfDays` (working English: "Morning and afternoon camps: the
      {{hours}} Lunch/Bridge Care hour is free. Lunch is not provided, so pack one.");
    - a print-sheet line (working English "Lunch/Bridge Care {{hours}} · free, packed
      lunch").
  - No bulk lunch button and no lunch chip render for this rule.
  - A lone morning camp with After Care is already the `afterGap` conflict, and a lone
    afternoon camp with Before Care is the `beforeGap` conflict, so no new conflict is needed.
- **A registration fee that rises: `scheduleBuilder.registrationRise?: { afterDate: 'YYYY-MM-DD'; amount: number }`.**
  - Charlotte Christian: `{ afterDate: '2027-05-18', amount: 45 }`, and `rates.registration`
    stays 35 (the Cost Planner's first fee).
  - The totals keep counting the base fee; the plan prints it with its condition, never alone.
    A new chrome key adds a line under the registration line in the card summary and on the
    print sheet (working English "{{amount}} after {{date}}"; the date via `format.ts` in the
    locale's form, Kreyòl through `HT_MONTHS`). The design settles whether the line instead
    reads "Registration fee (once per camper, before May 18)".
  - `afterDate` is an ISO date: add it to `NO_TRANSFORM_KEY` in `localizeData.ts` and to
    `SKIP_KEYS` in `i18n_fields.mjs` (one entry, citing this plan). Add `registrationRise` to
    the render-code skips if the extractor would otherwise walk `amount`.
  - The check requires `afterDate` to be a real ISO date in `season.year` and before the first
    camp day, `amount > rates.registration`, and a fee note naming `$<amount>`.
- **Every new rule gets a `node --test` case**, and **Providence Day's and Cannon's totals are
  proven unchanged**:
  - capture `scripts/fixtures/cannon_builder_baseline.json` before the engine moves, the same
    way `pd_builder_baseline.json` was made (plan `buildershape` step 1);
  - extend `ages i` (or add `ccs i`) to assert both baselines byte-identical.

**Charlotte Christian's data:**

- **Live page wins every brochure disagreement** (user, 2026-12-20), including its 13-camp Week
  2 afternoon. The record's TO VERIFY lists each, and a dev-only `verify` flag on the Catalog
  carries the parent-relevant ones.
- **Rows:** one Catalog row = one builder row = one (name, price, grade label, block): **116
  rows**. A camp in several weeks of one block is one row with several offerings (`weeks: 'S1, S2'`).
  A camp in the morning and the afternoon is two rows, as the site prints two tiles.
- **Session codes:** `weeks` uses `S1`…`S6`, as Cannon and Providence Day do (the check reads
  `S\d`); the subhead maps S1–S6 to Weeks 1–6 with their dates. `dayLabel` is `'Mon–Fri'` (en
  dash) on every row, which is what the check computes for five-day sessions.
- **Hours** strings are the check's forms: `9am–12pm` and `1–4pm`.
- **Categories are our grouping**, since the school files camps by grade only:
  - keep the 2026 tokens and labels for camps that ran in 2026;
  - assign new camps by their description;
  - each row's `desc` is one plain line written from its description pop-up (the record has
    the titles; re-open a pop-up in Chrome where needed).

  The Catalog intro says the grouping is ours.
- **Add-on ids:** rename `early` → `before` (the check needs `before`/`after`). Labels stay
  "Early Care 8-9 a.m." and "After Care 4-5 p.m.", as the school names them.
- **Cost Planner tiers** become the 2027 price points: $190, $200, $210, $325. The four-day tiers
  and the $225 tier go. Recompute every count by script.
- **Compare `summer-camps` = `'144'`** (offerings, matching Cannon's 263 basis), commented
  "camp-week offerings; 116 catalog rows; 110 camp names". `summer-ages` = `'JK–Grade 11'`;
  `summer-weeks` stays `'6'` with a 2027 comment; `summer-care-span` is unchanged.
- **No student names** anywhere; camp leaders are adults and are not carried into data.
- **`compactPrefixes`:** none. The school's names have no repeating prefix worth stripping;
  `The OG Literacy Lab: ` is a candidate only if the week blocks overflow, and the design step
  decides.

## Approvals needed

- **The four engine changes: approved** by the user on 2026-12-20. They still go through the
  design project first: step 2 builds the design, then **stops for the user's look** before
  any engine code.
- Adding the builder card to a school is data on an existing card and needs no further
  approval (CLAUDE.md, UX-design standard).

## Source material

- `source-material/summer-programs/charlotte-christian/Charlotte Christian - Summer Programs - Camp Catalog.md`:
  rewritten 2026-12-20 by `/summer-schedule-builder` from the live Summer Camps page
  (https://www.charlottechristian.com/campus-life/summer-camps) and the 2027 brochure
  (https://resources.finalsite.net/images/v1797276705/charlotte/charlotte/charlotte/rxwhbvna5ckduwhzpp9p/CCSCamps2027At-a-glance.pdf).
  Uncommitted; step 1 commits it and ingests it.
- `source-material/summer-programs/charlotte-christian/Charlotte Christian - Summer Programs - 2027 Camp Brochure.pdf`:
  gitignored, local only.

## Out of scope

- Any other school's summer data. Charlotte Latin stays NO-GO until its 2027 slate is posted.
- Daily care pricing ($10/day). Every 2027 week is five days, so the weekly rate is always
  cheaper; a fee note mentions the daily rate.
- A "pick up by noon" note for a lone morning camp. The late-fee rule is a fee note.
- Sibling or multi-week discounts (none published; a `gap` flag).
- The Nike camps hosted on campus (third-party; out of the Catalog since 2026).
- Deploying. `npm run deploy` is the user's call, every time.

## Steps

### Phase 1 — English

1. **Branch, commit the record, ingest.**
   - `git checkout main && git pull`, then `git checkout -b feat/ccs-schedule-builder`.
   - Commit the record alone, staged by explicit path (`git status --short` first; never
     `git add -A`).
   - Run the `ingest-source-material` skill for `summer-programs` / `charlotte-christian`.
     Summer Programs is a full-substitution area. `npm run check:metrics` must show **no new
     unmatched subtopic**. The record's `###` headings sit under `## Camp Catalog`,
     `## Sources & Where to Verify` and `## Method`, as in Providence Day's record. If a new
     subtopic appears, rename the heading in the record, never add a `RULES` entry.
   - Restore `schools.json` order if the ingest reorders it.
2. **Design first, then STOP for the user.**
   - `list_files` on artifact `61c27c59-5840-4642-8db0-3a225d662262`. If it fails, stop and ask
     the user to reconnect the Claude artifacts connector. Never design in a second artifact.
   - Create `project/Summer Schedule Builder Card - Charlotte Christian.dc.html` by hand in the
     app's own classes, copying the structure of `Summer Schedule Builder Card - Cannon.dc.html`.
     Show Charlotte Christian's card in a picked state:
     - the camper-grade chips with **JK** and a long-form label where one shows;
     - a week with a morning and an afternoon camp: the bridge-care chip and note, Early Care
       and After Care both on, priced $100 with no Complete Care note;
     - a girls-only camp's note;
     - a lone morning camp with After Care (the existing `afterGap` conflict);
     - the summary with the registration line and its "$45 after May 18" condition;
     - a `.ds-print-frame` print sheet with the separate Early/After Care lines, the
       bridge-care line and the registration line with its condition.
   - Settle the English for every new key here: `gradeJK`, `gradeLongJK`, the bridge-care chip,
     note and sheet line, and the registration-rise line. Settle `compactPrefixes` too.
   - Add the page to `project/compat.json` → `pages`, keeping each existing `report` key
     exactly as read. `publish_files` (`mode: "patch"`), then `read_file` + `design:verify`.
   - Give the user the page link. **Wait for their OK before step 3.**
3. **Baselines before the engine moves.** Capture Cannon's totals as PD's were: twelve plans
   by rule from Cannon's own rows (a full day, a clash, a gap, care on/off, each lunch option,
   two runs of weeks), saved to `scripts/fixtures/cannon_builder_baseline.json` by a
   throwaway scratchpad script. Commit it with `pd_builder_baseline.json` untouched.
4. **Types** in `src/data/summerPrograms.ts`. Write each new type across lines; the schema
   generator reads a one-line object type as its first field only.
   - `BuilderRates.completeCare?: number`, with a doc comment: absent = the school publishes no
     combined rate; Before + After are added (plan charlottechristianschedulebuilder).
   - `BuilderLunch.included: 'fullDayOrHalves' | 'never' | 'bridgeCare'`, and a doc line for
     `'bridgeCare'`: options empty.
   - `ScheduleBuilder.preKLabel?: 'TK' | 'JK'`.
   - `ScheduleBuilder.registrationRise?: BuilderRegistrationRise`, with
     `export type BuilderRegistrationRise = { afterDate: string; amount: number }`.
   - Update the `CampRow.girlsOnly`/`boysOnly` doc comments: from `(G)`/`(B)` in the name or
     a trailing ` girls`/` boys` in the grade label.
5. **Engine** in `src/lib/summerSchedule.ts`:
   - Care: if `before && after`, charge `rates.completeCare` with the `completeCare` note
     only when it is a number; else `rates.beforeCare + rates.afterCare` and no note.
   - Lunch: under `'bridgeCare'`, `lunchIncluded = false`, `lunchCost = 0`, and
     `Week.bridgeCare = has && am && pm`. Emit a new `Issue` `{ kind: 'bridgeCare' }` as a
     note on such a week (not `twoHalfDays`).
   - `summary()` is unchanged; registration stays `rates.registration` once.
   - Update the header comment (L13–20) to name the new rules.
6. **Check** in `scripts/check_summer_builder.mjs`:
   - `gnum` and `gradeRange` take the school's `preKLabel`; strip a trailing
     ` girls`/` boys` (case-insensitive) before parsing.
   - The single-sex rule (L195–198): expected `girlsOnly` = `(G)` in the name OR the label
     suffix; the same for boys. Update the message.
   - Lunch (L211–219): `'bridgeCare'` is a valid rule with **no** options; the other two need
     at least one.
   - Complete Care (L221–224): only when `completeCare` is a number.
   - `registrationRise`: as in Decisions.
   - `preKLabel`: `'TK'` or `'JK'`.
7. **Component** in `src/components/SummerScheduleBuilder.tsx`:
   - `gradeName`/`gradeLong` take `preKLabel` (pass it down; the print sheet uses `gradeLong`
     too).
   - `issueText`: the `bridgeCare` note.
   - Bulk row: no lunch buttons when `options` is empty (already true by `map`; confirm).
   - Per-week chips: the bridge-care info chip when `k.bridgeCare`.
   - Summary: the registration-rise line under `registrationOnce` when `registrationRise` is
     set.
   - Print sheet: `sheetBefore` + `sheetAfter` with their own prices when `completeCare` is
     absent, else `sheetComplete` as today; the bridge-care line; the registration-rise line
     under the registration line.
   - `src/locales/en.json` `summerPrograms.builder`: the new keys with the design's English.
     Keep the plain-language hook green.
   - `src/lib/localizeData.ts` `NO_TRANSFORM_KEY`: add `afterDate`.
   - `scripts/i18n_fields.mjs` `SKIP_KEYS`: one entry each for `afterDate` and `preKLabel`
     (render code), citing this plan.
8. **Tests** in `scripts/summer_schedule.test.mjs`, on fixture data, never live data:
   - **no combined rate:** both care blocks cost before + after, with no `completeCare` note;
   - **bridge care:** a morning + an afternoon week is `bridgeCare` with a note and $0 lunch;
     a lone morning has neither; `lunchIncluded` is false;
   - **JK:** `check` passes a `'JK'` fixture with `JK-2` labels and fails a `'TK'` fixture
     that prints `JK`;
   - **single-sex from the label:** `check` passes `K-6 boys` with `boysOnly` and fails it
     without; `1-5 Girls` (capital G) counts;
   - **registrationRise:** `check` passes `{ afterDate: '2027-05-18', amount: 45 }` with a
     `$45` fee note, and fails an amount not above the base, a date outside the season year,
     and a missing note;
   - **lunch options:** `check` fails `'bridgeCare'` with an option and `'never'` with none;
   - **baselines:** Providence Day's and Cannon's plans byte-identical.

   Follow the existing `check …` pattern (`runCheck(dir)` with `--dir`, fixtures under
   `scripts/fixtures/`).
9. **Charlotte Christian's catalog** in `src/data/summer/charlotte-christian.ts`:
   - Generate the 116 rows with a throwaway scratchpad script that parses the record's
     `## Camp Catalog` table and groups by (name, price, grade label, block). Each row gets:
     - `name` and `gradeLabel` as printed;
     - `category`/`categoryLabel` per Decisions;
     - `grades` filter tokens (`jk`, `g12`, `g35`, `g68`, `g912`) covering the span;
     - `days: []`, `dayLabel: 'Mon–Fri'`;
     - `price` `'$200'`, `amount`;
     - `hours` `'9am–12pm'` or `'1–4pm'`;
     - `weeks` `'S1, S4'`, `offerings` `{ session, start: 9|13, end: 12|16 }`;
     - `gradeMin`/`gradeMax` (JK = −1, K = 0);
     - `girlsOnly`/`boysOnly` from the label;
     - `desc`.
   - **Before writing,** the script asserts: 116 rows, 144 offerings, 110 names, per-week
     morning + afternoon counts 14+12 / 15+13 / 12+9 / 12+10 / 14+10 / 12+11, prices 17/121/2/4
     offerings, 24 girls and 7 boys offerings. It also asserts every row's `hours`, `price`,
     `weeks` and `dayLabel` equal what `check:summerbuilder` will compute.
   - Order rows by category, then name.
   - Rewrite `headline`, `subhead` and `intro` for 2027:
     - no 2026 figure;
     - every "N camps" figure in a form R3 accepts (116 rows or 110 names; offerings as "144
       camp-weeks" or similar, checked against R3);
     - say every camp is a half-day and a full day pairs a morning and an afternoon camp;
     - say the categories are our grouping.
   - Update the header comment (L1–20): 2027, 144 offerings, 116 rows. Drop the 2026
     May 17/18 and $25/$50 paragraph, which 2027 resolves.
   - Catalog `flags`:
     - one `verify` flag (dev-only) listing the record's TO VERIFY items a parent could
       notice: the Week 2 afternoon, the Lego Maniacs $90, JET in Week 4, the four grade spans,
       the five self-contradicting tiles, and Juneteenth;
     - a `gap` flag if the 2026 one about unpublished categories still applies.
10. **Cost Planner**, same file:
    - Tiers $190 / $200 / $210 / $325, each `detail` with counts from a script (offerings).
      `defaultTier: 'standard'` ($200). Remove the four-day tiers, the $225 tier and the
      four-day subhead sentence.
    - Add-ons `{ id: 'before', label: 'Early Care 8-9 a.m.', price: 50 }` and
      `{ id: 'after', … 50 }`.
    - Fees:
      - `Registration fee (per camper, before May 18)` `$35`, `amount: 35`;
      - a note "**The registration fee rises to $45 per camper after May 18.** …";
      - the bridge-care note;
      - the daily-rate and late-fee note.
    - Aside: registration opens January 4, 2027; refund terms with the **$50** cancellation
      fee.
    - Replace the `verify` flag (resolved in 2027); keep the `gap` flag. Sources: the 2027
      brochure URL and the Summer Camps page.
11. **`scheduleBuilder`**, same file, after `costPlanner`:
    - `headline`, and a `subhead` naming the 2027 season (six weeks, June 7 to July 23, no
      camps July 5-9). It says every camp is a half-day and to set the camper's grade first.
    - `season: { year: 2027, sessions: [...] }` with every camp day:
      - S1 06-07..11
      - S2 06-14..18
      - S3 06-21..25
      - S4 06-28..07-02
      - S5 07-12..16
      - S6 07-19..23

      Add a comment about July 5-9 and the Juneteenth TO VERIFY.
    - `basis: 'grade'` (or omitted), `preKLabel: 'JK'`.
    - `rates: { beforeCare: 50, afterCare: 50, registration: 35 }` (no `completeCare`).
    - `lunch: { included: 'bridgeCare', options: [] }`.
    - `registrationPer: 'camper'`, `registrationRise: { afterDate: '2027-05-18', amount: 45 }`.
    - `hours: { careOpen: 8, campStart: 9, lunchStart: 12, lunchEnd: 13, campEnd: 16, careClose: 17 }`.
    - `aside`: registration opens January 4, 2027 through CampBrain; walk-ups pay in full
      before attending; refund terms.
    - `fees`, three notes:
      - **camp prices:** each camp's published weekly price;
      - **care:** $50 Early Care and $50 After Care a week (or $10 a day), with no combined
        rate, so both cost $100;
      - **lunch:** the school's rule verbatim in substance (free Lunch/Bridge Care with a
        morning and an afternoon camp; lunch not provided, bring an allergy-safe lunch).
    - `flags`: `gap` (no sibling or multi-week discount published, so none is applied).
    - `sources`: the Summer Camps page and the 2027 brochure.
12. **Compare and matrix.**
    - `src/data/metricValues.ts`:
      - `summer-camps` → `'144'` with its comment; update its `quals` text (L2233) to the
        2027 counts and source;
      - `summer-ages` → `'JK–Grade 11'`, comment "rising 2027-28; JK must turn 4 by Feb. 1,
        2027"; check its `quals` (L2417);
      - `summer-weeks` comment → "June 7 – July 23, 2027; no camps July 5-9";
      - `summer-care-span` unchanged.
    - `src/lib/summerMatrix.ts` L109: `'Superstar Dance Camp'` → `'Super Star Dance Camp'`.
    - `npm run check:matrices`.
13. **NEW flag**, in `src/data/newContent.ts` after L82:
    `{ kind: 'card', school: 'charlotte-christian', area: 'summer-programs', card: 'scheduleBuilder', addedOn: '<UTC merge date>' }`,
    with the comment `// plan charlottechristianschedulebuilder; date set at merge`.
14. **Generalize `audit:summerbuilder`** (`scripts/audit_summer_builder.mjs` L88–107):
    - When a school has no full-day camp, its "full day" is a **morning + an afternoon camp in
      one session** (bridge care). Pick it by rule from the school's own rows.
    - Expect the bridge-care chip and note there, and expect no Complete Care note when
      `completeCare` is absent.
    - Assert the registration-rise line on the card and the print sheet when
      `registrationRise` is set.
    - Assert a JK chip label for a `'JK'` school.
    - Providence Day's and Cannon's default runs must give the same results as today.
    - Update the header comment.
15. **Docs.**
    - `npm run schema`, then `npm run check:schema`. Confirm `BuilderRegistrationRise` and the
      widened unions appear (the schema-gen trap: a non-exported type after an exported union
      drops it).
    - `.claude/docs/design-sync.md`: the new page's row in the file table, its capture command
      under *Capture commands*, and the Card coverage row `the-summer-schedule-builder` → count
      3: Providence Day, Cannon, Charlotte Christian.
    - `.claude/skills/summer-schedule-builder/SKILL.md`:
      - the field table: `preKLabel`, optional `completeCare`, `'bridgeCare'`,
        `registrationRise`, the grade-column single-sex rule;
      - step-4 rows 3–6 marked "fits, by data" with these;
      - the step-1 survey line: Charlotte Christian has the builder.
    - `.claude/SKILLS.md`: that skill's entry. `.claude/docs/skills-guide.html`: update and
      republish to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV> per `SKILLS.md`
      *Maintaining this index*, in the same PR.
    - `CLAUDE.md` *Summer Schedule Builder card* paragraph: Charlotte Christian is the third
      school (2027 slate, 116 rows), and the four rules are data.
    - `scripts/data_dependents.json` `summer-programs`: no new consumer expected; confirm.
16. **Build and checks** (see Verification).
17. **Re-capture** per `.claude/docs/design-sync.md`, with `npm run build && npx vite preview`:
    - Charlotte Christian's card:
      `design:capture -- --headless --cap 49152 --page '/school/charlotte-christian/' --name 'Summer Schedule Builder Card - Charlotte Christian' --area 'summer-programs' --drop 'details[data-card="summer-programs:catalog"], details[data-card="summer-programs:costPlanner"], .stat-strip' …`
      (mirror Cannon's command at L600). It replaces the designed page.
    - `Compare Schools - Summer Programs.dc.html` (the cells moved) and
      `Summer Programs Section.dc.html` only if it is built from Charlotte Christian (check its
      `--page`).
    - The Phone View page is **assembled, not captured**: re-assemble it only if the
      `max-width: 720px` block changed.
    - `publish_files` → `read_file` → `design:verify` (every file ✓). Add the row to
      `As Built - Index.md`.
    - Re-capture Providence Day's and Cannon's cards; publish them only if they differ beyond
      the commit line.
18. **Commit Phase 1** (explicit paths, `git status --short` first) and open the PR
    (`--body-file`). `/implement` runs its adversarial review here.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Nothing below runs
until they confirm the English: Charlotte Christian's Catalog, Cost Planner and builder in the
browser (JK chip, bridge care, care pricing, single-sex notes, registration line) and the
printed plan.

### Phase 2 — Every other locale

Mechanism: `.claude/docs/prose-translation-architecture.md`, plus Phase 2 of
[`cannonschedulebuilder`](cannonschedulebuilder.md) and the traps in the
`/summer-schedule-builder` skill.

1. **Research prose** (`PROSE_TRANSLATED`: `es bn ht te fr fa it hi ar`):
   - Run `node scripts/i18n_splice_work.mjs --lang <L> --topic summer-programs` and
     `--topic metric-values`; **never re-extract**.
   - Translate only blank units, by `of` stamp; rebuild with `i18n_build_overlay.mjs`.
   - A large "dropped" count is the 2026 rows; that is expected.
   - Parallel translators each get a private scratch folder and write one output file; apply
     centrally by stamp.
   - Brief them with the locale's shipped summer glossary (grade labels including
     `girls`/`boys` and JK, session codes, category names, care names) and the retired 2026
     strings' translations as terminology memory.
   - Session codes, grade ranges, prices and hours strings are copied as-is. Area names in
     prose use each locale's `topics.<slug>`.
2. **Chrome:** every new `summerPrograms.builder` key from step 7 (`gradeJK`, `gradeLongJK`,
   the bridge-care chip, note and sheet line, the registration-rise line, and any the design
   added), insert-only, into the nine catalogs in `TRANSLATED` other than `en`. Arabic needs
   six plural forms only where a key takes `count`. `npm run check:chrome` must report none
   missing.
3. **Integrity:**
   - `check_work_integrity.mjs` reports a string-count "violation" on spliced files: expected.
     Run its language-identity test by hand on the new strings, excluding U+0964/0965.
   - `check:digits` flags Arabic duals: keep them.
   - `audit:daterender -- --lang ht` proves the Kreyòl dates (including the May 18 line).
   - `audit:moneyrender` may flag Latest News headlines; those are not a finding.

## Files touched

| File | Change |
|---|---|
| `source-material/summer-programs/charlotte-christian/Charlotte Christian - Summer Programs - Camp Catalog.md` | commit (written during planning) |
| `.claude/docs/*`, `src/data/schools.json` | regenerated by the ingest |
| `src/data/summerPrograms.ts` | edit: optional `completeCare`, `'bridgeCare'`, `preKLabel`, `registrationRise` |
| `src/lib/summerSchedule.ts` | edit: care without a combined rate, bridge care, a `bridgeCare` note |
| `src/components/SummerScheduleBuilder.tsx` | edit: JK labels, bridge-care chip/note/line, separate care lines, registration-rise line |
| `src/locales/en.json` (Phase 2: the nine others) | new builder keys |
| `src/lib/localizeData.ts` | `afterDate` in `NO_TRANSFORM_KEY` |
| `scripts/i18n_fields.mjs` | `SKIP_KEYS`: `afterDate`, `preKLabel` |
| `scripts/check_summer_builder.mjs` | JK, the label suffix rule, the lunch and Complete Care rules, `registrationRise` |
| `scripts/summer_schedule.test.mjs`, `scripts/fixtures/…` | new tests and fixtures; `cannon_builder_baseline.json` |
| `scripts/audit_summer_builder.mjs` | a no-full-day plan, bridge care, the rise line, JK |
| `src/data/summer/charlotte-christian.ts` | 2027 catalog (116 rows), Cost Planner, `scheduleBuilder` |
| `src/data/metricValues.ts` | four summer cells and quals |
| `src/lib/summerMatrix.ts` | override name `Super Star Dance Camp` |
| `src/data/newContent.ts` | the card entry |
| `src/data/overlays/**` (Phase 2) | spliced and translated |
| `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `.claude/docs/design-sync.md`, `.claude/skills/summer-schedule-builder/SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html`, `CLAUDE.md` | docs |
| design project `61c27c59…` | new page `Summer Schedule Builder Card - Charlotte Christian.dc.html`; re-captures; `compat.json`; `As Built - Index.md` |

## Verification

### Phase 1 — English

- [ ] `npm run test:summerbuilder`: every test passes, including both baselines byte-identical
      and each negative check failing for its own message (read which message printed).
- [ ] `npm run check:summerbuilder`: 3 schools; Charlotte Christian 116 rows consistent.
- [ ] `npm run check:metrics`: no new unmatched subtopic.
- [ ] `npm run check:consistency`: R3, R14, R15 clean for Charlotte Christian.
- [ ] `npm run check:matrices`, `npm run check:newcontent`, `npm run check:cardlink`.
- [ ] `npx tsc -b`, then `npm run build` (runs `check:schema`, `check:chrome`,
      `check:runtime`, `check:live` and the rest).
- [ ] `npm run build && npx vite preview`, then:
  - `npm run audit:summerbuilder -- --school charlotte-christian` passes (no exit 2);
  - `npm run audit:summerbuilder` (Providence Day) and `-- --school cannon` pass as before.
- [ ] `npm run audit:mobile` and `npm run audit:cardlink` at their default scope. A component
      changed, so they widen to the full sweep themselves; check the scope header. Log each
      audit to a file; never pipe through `tail`.
- [ ] Browser, by hand, on `/school/charlotte-christian/#summer-programs/the-summer-schedule-builder`:
  - JK on the chip;
  - a morning + afternoon week shows bridge care and $0 lunch;
  - both care blocks = $100 with no Complete Care note;
  - a girls-only camp's note;
  - the registration line with its May 18 condition;
  - the print preview is **one Letter page**, in light and dark.
- [ ] Spot-check that Providence Day's and Cannon's cards still read "Complete Care" and their
      lunch chips.

### Phase 2 — Locales

- [ ] `npm run check:runtime`, `npm run check:live`, `npm run check:chrome` (no missing key).
- [ ] `npm run check:sepdrift -- --lang <L>` and `npm run check:digits` on the new units.
- [ ] `npm run check:dates`, then `npm run audit:daterender -- --lang ht` (and fa, ar).
- [ ] `npm run audit:moneyrender` and `npm run audit:rtlpunct` at default scope.
- [ ] `npm run audit:summerbuilder -- --school charlotte-christian --lang es,hi,ar`.
- [ ] Hand spot-check in es and hi.

## Risks

| Risk | Mitigation |
|---|---|
| Optional `completeCare` or the new lunch rule shifts a Providence Day or Cannon total | Both baselines captured before step 4 and asserted byte-identical (step 8) |
| `afterDate` gets a bidi isolate in fa/ar and breaks the section (the #606 trap) | `NO_TRANSFORM_KEY` + `SKIP_KEYS` in step 7; `audit:daterender` in fa/ar |
| A grade label loses "girls" to make it parse | The check strips the suffix itself; Decisions forbid editing labels |
| R3 rejects the intro's counts | Write counts only as 116 rows / 110 names, run `check:consistency` before committing |
| The audit's new no-full-day rule changes PD's or Cannon's chosen plan | It applies only when no full-day camp exists; both default runs compared |
| A camp's description pop-up changes before the build | The record is the source of truth; re-open in Chrome only for a `desc` |

## Open questions

- Exact English for the new keys and the registration-rise layout. **Default:** settled in
  the step-2 design with the user. If the user approves the design without comment, use the
  working English in Decisions.
- Whether Juneteenth (June 18) is really a camp day. **Default:** five days, as printed. The
  TO VERIFY stays in the record and in the dev-only flag; no parent-facing hedge.

## Implementation notes

### Progress 2026-12-20 (implement, Phase 1)

- **Step 1 done** (`3ec67319`, `f6760e1c`). The ingest also added the 2027 brochure PDF to the
  manifest as a second document (Providence Day's brochures are already ingested the same way);
  its extracted text names adult camp leaders only. The manifest was put back in `HEAD` order,
  ten summer notes whose only change was the date stamp were restored, and Cannon's note picked
  up the `othersessions` section a prior plan had left un-ingested. `check:metrics` reports one
  unmatched subtopic, `sports :: Podcast Episode 33 Saleh Athletic Center`, which predates this
  plan (#589) and is not touched here.
- **Step 2 drawn, waiting for the user's OK.** `project/Summer Schedule Builder Card - Charlotte
  Christian.dc.html` added to the design project (artifact version `1797800480-edbf`), with
  `compat.json` → `pages`; both `design:verify` ✓. It shows rising grade 1 with the JK chip, a
  Session 1 morning + afternoon week (both care blocks, $100, the Lunch/Bridge Care chip and
  note), a girls-only note, the Session 4 After Care gap conflict, the summary's "Rises to $45
  after May 18" line, the print sheet, and a notes panel with the proposed English for every new
  key, an A/B for the registration line, and one open question (the shared "Before Care" chip vs
  the school's "Early Care"). `compactPrefixes`: none.
- **Step 2 approved** by the user ("Approved", 2026-12-20) with no comment, so the drawn English
  ships as is: `gradeJK` "JK", `gradeLongJK` "JK (junior kindergarten)", `bridgeCare`
  "Lunch/Bridge Care: free", `note_bridgeCare` "A morning and an afternoon camp: the {{hours}}
  Lunch/Bridge Care hour is free. Lunch is not provided, so pack one.", `sheetBridgeCare`
  "Lunch/Bridge Care {{hours}} · free, packed lunch", `registrationRise` "Rises to {{amount}}
  after {{date}}". Registration layout A (the condition on its own line under the fee, card and
  sheet), and the shared "Before Care" chip label kept.

### Steps 3–17 (2026-12-20)

- **Step 3:** `scripts/fixtures/cannon_builder_baseline.json` holds **12** plans picked by rule
  from Cannon's own rows (full day with no care, both care, Before only; two clashing mornings;
  both gaps; morning + afternoon with each lunch option; full day with lunch service; the
  four-day Session 2; an age clash; three weeks). Cannon has no multi-week run, so there is no
  run plan. Captured at `b1a907e6`, before the engine moved.
- **Steps 4–8 as planned**, with these additions: `monthDayLabel()` in `src/lib/format.ts`
  formats the rise date ("May 18"; Kreyòl from `HT_MONTHS`, the fr/it first-of-month ordinal
  as in `longDate()`); two CSS rules, `.su-sb-est-cond` (screen) and `.su-sbp-cond` (print),
  put the condition under the fee line; the print sheet's separate care lines price each block
  from `rates.beforeCare` / `rates.afterCare` (equal to `careCost` whenever only one is on, so
  Providence Day and Cannon print exactly as before). The fixture gained an invented JK school,
  `JK_PROGRAM` (with its own `summer_builder_check/fixture-jk.ts`), so `check a.` now counts 2
  schools and 15 rows. 59 tests pass, both baselines byte-identical.
- **`check:chrome`:** the `preKLabel` skip names chrome, so `scripts/check_chrome_keys.mjs`
  gained a CLAIMS row (`summerPrograms.builder.grade<value>`); `gradeJK` reports as pending
  translation until Phase 2.
- **Step 9:** the 2027 description pop-ups were re-read in Claude in Chrome (145 opened) and
  recorded under a new `### Description pop-ups re-read` Method entry; each `desc` is our own
  paraphrase. Two facts a parent needs went into the data beyond the plan: **Once Upon a
  Musical Camp Parts 1 and 2** carry `audition: true` (auditions Saturday, July 10; both parts
  must be booked), and the Aqua Knights swim test and the OG Literacy Lab's 12-student cap and
  separate form are in their descs. "Focus on Fun" keeps its 2026 category (`academic`,
  "Early childhood") per the plan, though its 2027 pop-up reads like classic camp fun.
- **Step 12:** the `summer-weeks` qual (no camps June 29 – July 3) and the `summer-ages` qual
  (rising 2026-27) also moved to 2027; the plan named only the cells.
- **Step 14:** the audit now also checks, on any school, that both care blocks on the full-day
  week total the engine's figure and show the Complete Care note exactly when `completeCare`
  is set (Providence Day and Cannon: 103/103 each, en + ar; Charlotte Christian 59/59 en,
  58/58 ar).
- **Step 15:** `data_dependents.json`'s `summer-programs` rates entry now names
  `registrationRise`.
- **Step 16:** `npm run build` stops at `check:live` until Phase 2 (187 stale entries per
  locale, 191 after review pass 1's fixes: the 2026 catalog, planner and Compare strings), as in plans `schedulebuilder` and
  `cannonschedulebuilder`. Every gate before it passed in the run, and every gate after it was
  run on its own and passes. `check:metrics` exits 1 only on the pre-existing Sports record;
  `check:quals` flags one Carmel Christian Arts cell this branch does not touch.
- **Step 17:** captured at `05b4f97a`: the built Charlotte Christian card (replacing the drawn
  page), Compare Schools - Summer Programs, Home (608 source documents, not named by the plan
  but its count moved) and `app-css/app-3.css` / `app-4.css`; Providence Day's and Cannon's
  cards matched except the commit line and were not republished. All verified byte for byte
  (artifact version 1797803943-ec10). After review pass 1 named Charlotte Christian as 2027 in
  two Compare row notes, Compare Schools - Summer Programs was re-captured at `1974f2e3` and
  verified (artifact version 1797806053-c62e).
- **Browser checks:** `audit:summerbuilder` as above; `audit:mobile` full sweep (render code
  changed), clean; `audit:cardlink` run with `--headless` so no window covered the user's
  browser, 925 links ok. A hand check clicked the card into the design's state: $985 with the
  Session 4 gap, then $935 printed on one Letter page in light and dark, the sheet matching the
  drawn one line for line.

### Adversarial review 2026-12-20

Pass 1 reviewed `1c2dca1c`; passes 2–4 each reviewed the previous pass's fixes. The developer
picked every confirmed finding to fix.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 | 10 | 10 | 0 | 10 | 0 |
| 2 | 5 | 5 | 0 | 5 | 0 |
| 3 | 1 | 1 | 0 | 1 | 0 |
| 4 | 1 | 1 | 0 | 1 (not re-reviewed) | 0 |

Pass 1 (fixed in `8e268db2`):
1. must-fix · After School's summer box still gave the 2026 season and JK–12 (`afterSchoolPrograms/charlotte-christian.ts`): fixed.
2. must-fix · an After School strength still said 96 camps, JK–12: fixed.
3. must-fix · the `summer-weeks` and `summer-camps` notes named only Providence Day as 2027: fixed.
4. should-fix · the Catalog headline said 110 camps under the 144 tile (an R8 pair): fixed (the headline leads with 144 weekly offerings).
5. should-fix · the $190 tier said "mostly sports and games" (8 sports, 5 STEM, 4 themed): fixed.
6. should-fix · the record's TO VERIFY and the dev-only flag said Lego Maniacs Week 3 is $190 live; the live page (re-checked in Chrome) has no Week 3 tile: fixed (brochure-only, not used; data unchanged).
7. should-fix · Implementation notes stopped at step 2: fixed.
8. minor · two doc lines described the old engine: fixed in part (completed in pass 2).
9. minor · a code comment said 133: fixed.
10. minor · `data_dependents.json` did not list After School's summer box: fixed.

Pass 2 (fixed in `1974f2e3`, `167b11b0`):
1. must-fix · the design project's Compare Schools - Summer Programs page still showed the old row notes: fixed (re-captured at `1974f2e3`, verified).
2. minor · SKILL.md step 4's lead-in still said "with a combined rate": fixed.
3. minor · SKILLS.md said shape rows 4–6: fixed (3–6).
4. minor · the $190 tier said "8 of them sports camps" (8 offerings, 6 camps): fixed.
5. minor · the step-16 note gave the pre-fix stale count: fixed (191).

Pass 3 (fixed in `b921039c`):
1. minor · the Compare Summer capture command still named `9f9922cb`: fixed (`1974f2e3`, and the `05b4f97a` capture listed).

Pass 4:
1. minor · the `k8compare` refresh-log row listed the Compare Summer re-captures only up to Cannon's: fixed, not re-reviewed.

Open: none.

### Phase 2 2026-12-20 (fresh window, English approved)

- **Prose:** `i18n_splice_work.mjs` per locale: summer-programs 1,623 kept / 162 added / 185
  dropped (the 2026 slate), metric-values 1,678 / 7 / 6. Thirteen units per locale were filled
  by rule (`S` session codes, plain grade ranges, `144`), copied as-is except that Bangla
  prefixes "সেশন " to session codes as its shipped `weeks` values do. The other 156 per locale
  went to nine parallel translators, each in a private folder with the 2026 strings'
  translations as terminology memory and the locale's shipped Charlotte Christian and Cannon
  glossary. They were applied centrally by `of` stamp: a script rejected any missing, extra or
  empty value and any bidi mark or zero-width space (U+200C and U+200D allowed: Persian,
  Telugu and Bangla spelling need them).
- **Deviation: a third topic.** The plan named only summer-programs and metric-values, but
  review pass 1 also changed two strings in After School's summer box
  (`afterSchoolPrograms/charlotte-christian.ts`), so `check:live` failed on `after-school`
  until it was spliced too (1,078 kept / 2 added / 2 dropped per locale). Each new string is
  its shipped translation with the dates, grade 12 → 11 and 96 → 110 edited in place.
- **Chrome:** the six new `summerPrograms.builder` keys (`gradeJK`, `bridgeCare`,
  `gradeLongJK`, `note_bridgeCare`, `registrationRise`, `sheetBridgeCare`) were inserted into
  the nine catalogs, each after its predecessor key in `en.json`. A script asserted that no
  existing key or value moved. The translator who wrote a locale's prose also wrote its chrome,
  so "Lunch/Bridge Care" reads the same in both (te, bn, hi and fa keep it in Latin, as they
  keep Before Care / After Care).
- **Language identity** (by hand on the new strings, U+0964/0965 excluded): 0 foreign-script
  strings, 0 Persian letters in Arabic or Arabic letters in Persian. Units identical to the
  English: only `Minecraft` (all nine) and `Minecraft · premium` (fr, it, where "premium" is
  the word itself, as their shipped `Premium` filter is).
- **`i18n:leaks`** per locale: the only new string flagged is `Minecraft · premium` in fr/it,
  a keep as above. Every other Charlotte Christian hit predates this branch.

**Verification (Phase 2):** `check:runtime`, `check:live`, `check:chrome`, `check:dates`,
`check:moneytext`, `check:summerbuilder`, `check:consistency` pass; `check:sepdrift` ×9 (0
drifted); `check:digits` (1,539 new units, 0 to review); `tsc -b`; `npm run build` exit 0;
`audit:summerbuilder -- --school charlotte-christian --lang es,hi,ar` all 174 checks pass
(JK chip, bridge-care chip and note, the "rises to $45 after May 18" line on the summary and
the sheet). The browser sweeps ran their full scope, which they chose themselves because Phase 1
changed render code (`format.ts`'s `monthDayLabel()`, `localizeData.ts`, the builder
component). Hand spot-check in es and hi on the rendered section: clean.
Full sweeps: `audit:daterender` clean in all nine locales (May 18 rise line included);
`audit:rtlpunct` clean in fa and ar; `audit:moneyrender` reports only two Charlotte Catholic
Latest News headlines in es/fr, fetched live and never localized, so not a finding.
