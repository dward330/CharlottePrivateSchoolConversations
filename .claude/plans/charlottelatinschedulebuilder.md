---
name: charlottelatinschedulebuilder
title: Charlotte Latin gets the Summer Schedule Builder on its 2027 slate, with four engine changes (After Care tiers with a named bundle, half-year ages, a lunch sold only to campers on campus at noon, and vendor-priced camps shown but not pickable)
status: implemented
phases: 2
created: 2026-12-20
branch: feat/latin-schedule-builder
prs: [616]
---

# Charlotte Latin: the Summer Schedule Builder on its 2027 slate

## Goal

Charlotte Latin's Summer Programs area moves from its 2026 sample to the full 2027 slate. That
covers The Camp Catalog, The Summer Cost Planner and the Compare cells. Latin also gets the
third Summer Programs card, **The Summer Schedule Builder**: a parent picks real camps session by
session and gets a week view, a month view, a total and a printed plan.

Latin's summer does not fit the engine in four ways. Each becomes **data the engine reads**, and
each is designed first in the design project:

- **A.** two After Care tiers, plus a bundle rate named by the school ("Super Care");
- **B.** half-year ages ("3.5–4.5y");
- **C.** a lunch that is sold only to a camper who is on campus at noon;
- **D.** a vendor-priced camp (Nike Tennis, "See Website") that is shown but cannot be added.

It worked when:
- Latin's card prices a plan to the same total as the engine;
- `check:summerbuilder` holds every row to its display fields;
- Providence Day's, Cannon's and Charlotte Christian's totals are byte-identical to baselines
  captured before the engine moved.

## Context

- **The card and engine.** `src/components/SummerScheduleBuilder.tsx` (1,348 lines) renders from
  the pure engine `src/lib/summerSchedule.ts` (598 lines). The engine returns codes and numbers,
  never sentences. A school's card turns on when its module has `catalog`, `costPlanner` and
  `scheduleBuilder` (`hasScheduleBuilder()`, `src/data/summerPrograms.ts` L439).
  - Three schools have it: Providence Day (#606), Cannon (#611) and Charlotte Christian (#614).
  - The shape work so far is plans `buildershape` (#609) and `charlottechristianschedulebuilder`
    (#614). **Read the Charlotte Christian plan first.** It is the step-by-step model for this
    one: four engine changes, design first, baselines, fixture tests, the audit generalized.
- **Types** (`src/data/summerPrograms.ts` L140–360):
  - `Camp` carries the builder fields `amount`, `ageMin`/`ageMax`, `offerings`, `run` and
    `lunchIncluded`.
  - `BuilderRates` (L275) is `{ beforeCare, afterCare, completeCare?, registration }`, with one
    After Care price.
  - `BuilderLunch.included` (L287) is `'fullDayOrHalves' | 'never' | 'bridgeCare'`, plus
    `options[]`, each an add-on id.
  - `BuilderHours` has one `careClose`.
- **Engine** (`src/lib/summerSchedule.ts`):
  - `WeekCare` (L72) is `{ before?: boolean; after?: boolean; lunch?: string }`.
  - `week()` (L295–395) prices care at L356–361: `completeCare` when both blocks are on and it
    is a number, else the two rates added.
  - Lunch rules are at L340–347 and L364–368.
  - `builderCamps()` (L170) **drops any row with no `amount`**. A vendor-priced row would vanish
    from the builder, and `check:summerbuilder` (L163) fails it today.
  - `ageRange()` (L221) returns **whole ages** `lo..hi`. With a 3.5 lower bound it would offer
    3.5, 4.5, 5.5 …, which is wrong.
  - `camperMismatch()` (L208) compares numbers, so a half-year bound already fits numerically.
  - `toggleCare`, `setLunch` and `setLunchAll` sit at L560–585.
- **Check** (`scripts/check_summer_builder.mjs`, 274 lines):
  - `ageRange()` (L99) is integer-only.
  - Every row needs `typeof amount === 'number'` (L163), and `price` must equal
    `'$' + amount.toLocaleString('en-US')` (L173), so `$285` and never `$285.00`.
  - `hours` must equal `expectedHours(offerings)` (`8:30–11:30am`, `12:30–3:30pm`,
    `8:30am–3:30pm`, `8:30am–3pm`).
  - `dayLabel` is `Mon–Fri`, `4 days` or `4 or 5 days` from the sessions' day counts (L195–200).
  - Rates must equal the Cost Planner add-ons `before` and `after` (L206–208).
  - Lunch rules are checked at L211–223.
- **Audit:** `scripts/audit_summer_builder.mjs` takes `--school` and picks its plan by rule from
  the school's own rows (header L1–60).
- **Tests:** `scripts/summer_schedule.test.mjs` uses fixtures in `scripts/fixtures/`. Two
  baselines exist: `pd_builder_baseline.json` and `cannon_builder_baseline.json`. **There is no
  Charlotte Christian baseline yet**, and this plan adds one.
- **Latin today** (`src/data/summer/charlotte-latin.ts`):
  - It is a 2026 sample: 66 rows, 65 priced. Nike Tennis already has `price: 'See Website'`
    (L348), and a flag explains it (L929).
  - `agesNotGrades: true` with grade tokens `a35 … a1618`, and category tokens `daycamp sports
    stem premium arts dance academic culinary`.
  - The Cost Planner (from L952) has add-ons `before` $70, `after1` $90, `after2` $150, `lunch`
    $65 and `bus` $70, and the fee `Registration fee (per family, per season)` `$45.00` (45).
    All are 2026 figures.
  - `src/lib/summerMatrix.ts` L153 marks `'charlotte-latin': 'sample'`. L120 overrides the
    Games column with `'Junior Master Chess Camp'`, which still runs in 2027.
  - Compare cells in `src/data/metricValues.ts`:
    - `summer-weeks` (L2201) `'7'`
    - `summer-camps` (L2248) `'232'` "camp offerings; 169 unique titles"
    - `summer-ages` (L2306) `'3.5–18'`
    - `summer-care-span` (L2379) `'7:30 AM–5:30 PM'`
    - each with a `quals` block for Latin further down the entry.
  - `src/data/afterSchoolPrograms/charlotte-latin.ts` L75 restates the summer: "seven weekly
    sessions 8 June to 31 July 2026", "Registration $45 per family, per season". It moves to 2027.
  - `src/data/schoolGlance/charlotte-latin.ts` does not mention the summer.
- **Chrome** (`src/locales/en.json` `summerPrograms.builder`) already has the keys this plan
  touches:
  - `afterCare`, `bulkAfter`, `calAfter`
  - `note_completeCare` ("Complete Care rate applied: …"), `sheetComplete`
  - `sheetBefore`, `sheetAfter`
  - `lunch`, `bulkLunchOption`, `sheetLunchOption`
  - `camperAge`, `ageAny`, `ageAsOf`
- **Design project:** artifact `61c27c59-5840-4642-8db0-3a225d662262`. The builder pages are
  listed in `.claude/docs/design-sync.md` L468–472, and the Card coverage row
  `the-summer-schedule-builder` is at L378 (3 schools). Capture commands are at L586–601.

## Decisions

All five of the user's decisions were made on 2026-12-20, during `/summer-schedule-builder`.
Do not re-ask them.

1. **Build on 2027.** The coming summer's catalog is posted: "Charlotte Latin Camps Catalog
   2027", Issuu, 2026-12-10. The whole summer area moves to 2027, so no `stale` flag is needed.
2. **Care rates are the 2027 catalog's:**
   - Before Care $75, 7:30–8:30;
   - After Care Option A $95, to 4:30;
   - After Care Option B $160, to 5:30;
   - Super Care $210, 7:30–5:30.

   The live care page still prints $90 / $150 / $195. That stays a TO VERIFY in the record and a
   dev-only `verify` flag. **Do not re-fetch to "fix" it.** The CampBrain portal opens
   2027-01-06. If `/implement` runs after that date and CampBrain shows other rates, tell the
   user (the source-freshness rule).
3. **Three Session 1 prices are kept as printed:**
   - Berger/Fullwood Basketball Skills Academy $295 (S5 $265);
   - Clay Camp: Ceramics, Pottery & Glaze $285 (S2/S6/S7 $295);
   - Medieval Engineering: Defending Your Castle, morning, $265 (S7 afternoon $340).

   Each is a separate catalog row.
4. **Session 3 is four days, June 21–24, 2027.** The Camp Victor page prints that; the catalog
   and Dates & Details print June 21–25. The 41 Session 3 offerings get the short-week note, and
   a row in S3 plus other sessions has `dayLabel` `4 or 5 days`.
5. **Nike Tennis is shown and cannot be picked** (engine change D). It stays one catalog row
   with `price: 'See Website'` as printed.
6. **Engine change A — care tiers.**
   - New optional `BuilderRates.afterTiers?: BuilderCareTier[]`, with
     `BuilderCareTier = { id: string; price: number; end: number }`. Each `id` is a Cost Planner
     add-on whose label the card shows, as lunch options do. `end` is the tier's close (16.5,
     17.5). Tiers are listed shortest first.
   - When `afterTiers` is set, `WeekCare.after` holds the chosen tier id (string). A school
     without tiers keeps the boolean. `toggleCare` / `toggleCareAll` gain a tier argument (or a
     new `setAfterTier` / `setAfterTierAll`, as the lunch setters do).
   - `afterCare` stays required and must equal the **last (longest) tier's price**. Existing
     consumers keep working, and `check:summerbuilder` holds it.
   - `hours.careClose` is the last tier's `end`.
   - New optional `BuilderRates.completeCareWith?: string`, a tier id. The bundle applies only
     to Before plus that tier: Latin's Before + Option B is $210, saving $25. Before + Option A
     is the two prices added ($170), with no bundle note.
   - The `afterOverlap` and `afterGap` logic is unchanged. They compare against `campEnd`, not
     the tier end.
7. **Engine change A — the bundle's name.** New optional `ScheduleBuilder.careBundleName?:
   string` ("Super Care"). When set, the note, the bulk line and the print line say the
   school's own name in place of "Complete Care". This needs new chrome keys with `{{name}}`,
   worded in the design step (e.g. `note_completeCareNamed`, `sheetCompleteNamed`).
   `careBundleName` is research data, so it is extracted for Phase 2; a translator may keep the
   program name.
8. **Engine change B — half-year ages.**
   - `ageMin` / `ageMax` may be `x.5`.
   - The check's `ageRange()` accepts `3.5–4.5y` (decimal `.5` only).
   - The engine's chip list becomes every whole age from `floor(lo)` to `hi`, **plus every
     half-year bound that occurs** (Latin: 3.5 and 4.5), sorted. A 4-year-old still fits
     3.5–4.5.
   - The design step decides how a half age prints on a chip ("3.5" or "3½"). Default: the
     number as the label prints it ("3.5"), the same in every locale. That follows the
     figures-char-for-char rule, as the age labels do.
   - Phase 1 checks the fa/ar/bn digit rendering in the browser.
9. **Engine change C — lunch for campers on campus.**
   - New `BuilderLunch.included` value **`'onCampus'`**: lunch is sold, never included, and
     offered only in a week whose camps cover lunch, i.e. a full-day camp, or a morning plus an
     afternoon camp.
   - A camp's own `lunchIncluded` still wins. Camp Victor's two rows each session carry it, and
     choosing lunch there gives the existing `lunchAlreadyIncluded` note.
   - In a week that is not eligible, the engine ignores a stored lunch choice (cost 0, no
     note), and the component hides that week's lunch buttons. "Lunch every week" (bulk)
     applies only to eligible weeks.
   - The design step words a short explanation where the buttons are hidden, if one is
     needed.
10. **Engine change D — vendor-priced camps.**
    - New `Camp.priceAtVendor?: true`. Such a row has no `amount`, keeps its printed `price`
      ("See Website"), and needs `offerings`, `hours`, `weeks` and ages like any row.
    - `builderCamps()` includes it with `vendorPriced: true` and `amount: 0`.
    - `addPick()` refuses it. The picker shows its row with chrome text in place of the price
      and button. The design words it, e.g. "Priced by the camp's vendor".
    - It counts in `otherSessions()` badges.
    - `check:summerbuilder` accepts a missing `amount` **only** with `priceAtVendor`. It then
      requires `price` to be non-empty and not a `$` figure.
    - Check `check:consistency` R3/R14/R15 accept the row (R14 compares a four-day price;
      confirm it skips a row with no amount).
11. **Lunch, registration and bus data.**
    - `lunch: { included: 'onCampus', options: [{ id: 'lunch', price: 70 }] }`.
    - `rates.registration: 50`, `registrationPer: 'family'`, no `registrationRise`.
    - Bus $75 is a Cost Planner add-on only.
    - The CIT program ($375, no session) stays out of the session grid. The Catalog does not
      list it, as before (there is no CIT row today); mention it in the Cost Planner fee notes
      or the catalog intro only if the design step wants it.
12. **Catalog rows.** One row per (name, ages, price, block); its sessions become `offerings`.
    The script count is **191 rows**, made up of:
    - 39 rows that run in more than one session;
    - 10 half-age rows;
    - 1 Nike Tennis row;
    - 1 Legally Blonde Jr. row with `run: [6, 7]` and `$900`.

    **239 bookable offerings** (Legally Blonde counted once), 240 printed session listings, and
    **163 distinct titles** (the two Legally Blonde week rows are one title). A step-9 script
    re-derives every count from the record and asserts them.
    - `price` is `$285` (the check's form), and `amount` is 285.
    - Names are as printed, with straight apostrophes. "More…" keeps the catalog's ellipsis.
    - Names with "TBD..." (Session 3's Camp Victor theme) stay as printed.
    - `Legally Blonde Jr.` drops the "Week 1 of 2" suffix: one row, `weeks` `S6–S7`,
      `run: [6, 7]`.
13. **Categories** are the app's subject tags, as in 2026: `daycamp` for the Camp Victor rows,
    then `sports stem premium arts dance academic culinary`. The catalog intro says they are
    our grouping. Assign by subject in the generator script with an explicit name → category
    map that the implementer reviews by hand. `premium` is the $340 / $550 / $555 STEM and
    maker rows.
14. **Compare cells:**
    - `summer-weeks` `'7'` (comment "June 7 – July 30, 2027; Session 3 four days; no camps
      July 5–9");
    - `summer-camps` `'240'` (comment "session listings in the 2027 catalog, as 2026 counted
      offerings; 191 catalog rows, 163 titles"). Its `quals` text moves to 2027;
    - `summer-ages` stays `'3.5–18'`, as the 2027 FAQ states (comment: the catalog's camps run
      3.5–16; CIT 14–15);
    - `summer-care-span` stays `'7:30 AM–5:30 PM'` (comment "Before Care 7:30–8:30, After Care
      Option B to 5:30, 2027 catalog").
15. **Baselines first.** Before any engine edit, capture Charlotte Christian's totals into
    `scripts/fixtures/christian_builder_baseline.json`, the way Cannon's were captured. All
    three baselines must be byte-identical after the change.

## Approvals needed

- **The four engine changes (A–D) were approved by the user on 2026-12-20** ("GO with engine
  work", and "Show, not pickable" for Nike Tennis).
- Under the UX-design standard they are still **designed first** in the design project, and
  `/implement` **stops after the design step for the user's look** (step 2), as
  `charlottechristianschedulebuilder` did.
- Adding the card to Latin is data on an existing card, so it needs no further approval.

## Source material

- `source-material/summer-programs/charlotte-latin/Charlotte Latin - Summer Programs - Camp Catalog.md`
  was rewritten to 2027 on 2026-12-20 by `/summer-schedule-builder`. **It is uncommitted and not
  yet ingested.** It holds:
  - the 240-row `## Camp Catalog` table;
  - rates, lunch, bus, CIT, registration and policy, each with its source URL;
  - `### Items explicitly NOT PUBLISHED`, `### TO VERIFY`, and a dated
    `### Transcription 2027` under `## Method` (the 2026-11-20 entry is kept).
  - The 2026 sample tables live at commit `58801945`.
- The flipbook's page images, for re-reading:
  `https://image.isu.pub/261210201536-18311dfeb1016c6c701fd524a60fba4f/jpg/page_N.jpg` (N = 1–16).
  The scratch transcription (`rows.tsv`) is not in the repo; the record's table is the source.

## Out of scope

- Re-checking the care rates or prices in CampBrain before January 6, 2027.
- Any sibling or multi-week discount (none is published; the `gap` flag says so).
- The bus in the builder.
- A CIT row in the Catalog.
- Any change to Providence Day's, Cannon's or Charlotte Christian's data.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch, commit the record, ingest.**
   - Create `feat/latin-schedule-builder` from `main` and commit the record (explicit path).
   - Run the `ingest-source-material` skill. Summer Programs is a full-substitution area, so
     `npm run check:metrics` must show **no new unmatched subtopic**. If one appears, rename the
     record's `###` heading, never add a `RULES` entry.
   - Restore `schools.json` order if the ingest reorders it.
2. **Design first, then STOP for the user.**
   - Run `list_files` on artifact `61c27c59-5840-4642-8db0-3a225d662262`. If it fails, stop and
     ask the user to reconnect the Claude artifacts connector. Never design in a second
     artifact.
   - Create `project/Summer Schedule Builder Card - Charlotte Latin.dc.html` by hand in the app's
     own classes, copying `Summer Schedule Builder Card - Charlotte Christian.dc.html`. Show
     Latin's card in a picked state:
     - the age chips with the half ages (3.5, 4.5) among the whole ones;
     - a week with a Camp Victor full day: "Lunch included", and the lunch-already-included
       note if lunch is clicked;
     - a week with a morning and an afternoon camp with Lunch bought ($70);
     - a week with a lone morning camp, where no lunch buttons show (and any short line the
       design adds);
     - After Care as a tier choice (off / to 4:30 $95 / to 5:30 $160), in the week chips and in
       the bulk row;
     - Before + Option B priced $210 with the **Super Care** note naming the $25 saving, and
       Before + Option A at $170 with no note;
     - a Nike Tennis picker row with its vendor text and no Add button;
     - Session 3's short-week note (four days, June 21–24);
     - the summary, and a `.ds-print-frame` print sheet with the tier line, the Super Care line
       and the registration line "(once per family, per season)".
   - Settle the English for every new chrome key here: the tier chip and bulk labels, the named
     bundle note and sheet line, the vendor-row text, and any lunch-eligibility line. Settle
     the half-age chip form and `compactPrefixes` (candidates: `Camp Victor Feathered Friends: `
     → keep or strip; `Camp Victor: `).
   - Add the page to `project/compat.json` → `pages`, keeping each existing `report` key
     exactly as read. Run `publish_files` (`mode: "patch"`), then `read_file` +
     `design:verify`.
   - Give the user the page link. **Wait for their OK before step 3.**
3. **Baselines before the engine moves.** Capture Charlotte Christian's totals into
   `scripts/fixtures/christian_builder_baseline.json`, with a throwaway scratchpad script, as
   Cannon's were: plans picked by rule from its own rows (bridge care, a clash, a gap, care
   on/off, the JK grade, several runs of weeks). Commit it, with the PD and Cannon baselines
   untouched.
4. **Types** in `src/data/summerPrograms.ts`. Write each new type across lines: the schema
   generator reads a one-line object type as its first field only.
   - `export type BuilderCareTier = { id: string; price: number; end: number }`, exported
     **before** any union that follows it (the schema-gen trap; see the memory note).
   - `BuilderRates.afterTiers?: BuilderCareTier[]` and `BuilderRates.completeCareWith?:
     string`, with doc comments citing this plan.
   - `BuilderLunch.included` gains `'onCampus'`, with a doc line.
   - `ScheduleBuilder.careBundleName?: string`.
   - `Camp.priceAtVendor?: true`. Update the `amount` doc comment: required except on a
     `priceAtVendor` row.
5. **Engine** in `src/lib/summerSchedule.ts`:
   - `BuilderCamp.vendorPriced?: true`. `builderCamps()` keeps a `priceAtVendor` row with
     `amount: 0`, and `addPick()` returns the plan unchanged for it.
   - `WeekCare.after?: boolean | string`. In `week()`:
     - With `rates.afterTiers`, `after` is the chosen tier's price.
     - The bundle applies only when `before` and the tier equals `rates.completeCareWith`. Emit
       the existing `completeCare` note with its saving.
     - Without tiers, behaviour is unchanged.
     - `Week.care.after` becomes `boolean | string` (the tier id).
   - Care setters for a tier (`setAfterTier`, `setAfterTierAll`, mirroring `setLunch` /
     `setLunchAll`). `toggleCare(… 'after')` stays for tierless schools.
   - Lunch `'onCampus'`: `eligible = has && (coversLunch || (am && pm))`. The option counts
     only when eligible. `lunchIncluded` comes only from a camp's `lunchIncluded`. Expose
     `Week.lunchEligible: boolean` for the component.
   - `ageRange()`: whole ages `floor(lo)..ceil(hi)` plus every half-year bound present, unique
     and sorted.
   - Update the header comment (L13–27) to name the four new rules.
6. **Check** in `scripts/check_summer_builder.mjs`:
   - `ageRange()` (L99) accepts `\d{1,2}(\.5)?` on both sides ("3.5–4.5y"), and the stray-space
     form "4 –7y".
   - L163/L171: a missing `amount` passes only with `priceAtVendor`. Then `price` must be
     non-empty and not start with `$`. A `priceAtVendor` row with an `amount` fails.
   - Rates (L206–208), with `afterTiers`:
     - each tier `id` is an add-on whose price equals the tier's;
     - `afterCare` equals the last tier's price;
     - tiers ascend by `end`, and the last `end` equals `hours.careClose`;
     - every `end` is above `hours.campEnd`;
     - `completeCareWith` is a tier id and is set only with `completeCare`;
     - the `after` add-on is not required.

     Without tiers, behaviour is unchanged.
   - Lunch: `'onCampus'` is a valid rule that needs at least one option.
   - `careBundleName`: a non-empty string, allowed only with `completeCare`.
   - Update the header comment.
7. **Component** in `src/components/SummerScheduleBuilder.tsx`, to the approved design:
   - **After Care tiers** in the week chips (L891–931) and the bulk row. Labels come from the
     Cost Planner add-on with the tier id (as lunch options are labelled). The calendar's After
     Care bar ends at the tier's `end`.
   - **Named bundle** note, bulk line and sheet line when `careBundleName` is set.
   - **Lunch `'onCampus'`:** a week's lunch buttons render only when `k.lunchEligible`. Bulk
     lunch skips ineligible weeks. A stored choice in a week that became ineligible is cleared
     when its camp is removed.
   - **Vendor rows:** the price cell shows the new chrome text, and there is no Add button.
     The phone layout (`pickermobile`) follows suit.
   - **Half ages** on the chips and in the `conflict_age` message, in the form the design chose.
   - **Print sheet:** the tier's own line (`sheetAfter` with the tier's hours and price), the
     named bundle line, and the lunch line only in eligible weeks.
   - `src/locales/en.json` `summerPrograms.builder`: the new keys with the design's English.
     Keep the plain-language hook green.
   - `scripts/i18n_fields.mjs`: `SKIP_KEYS` for render-only fields (`end`, `completeCareWith`,
     `priceAtVendor`), each citing this plan. `careBundleName` is prose, so leave it
     extractable.
8. **Tests** in `scripts/summer_schedule.test.mjs`, on fixture data, never live data:
   - **tiers:**
     - Before + tier B → bundle price and `completeCare` note with the saving;
     - Before + tier A → the two prices added, no note;
     - tier A alone → its price;
     - a tierless school is unchanged.
   - **onCampus lunch:**
     - a full-day week and an AM+PM week are eligible and charge the option;
     - a lone morning is not eligible and charges 0 even with a stored choice;
     - a `lunchIncluded` full day gives `lunchAlreadyIncluded`.
   - **half ages:**
     - `ageRange` gives `[3, 3.5, 4, 4.5, 5, …]` for bounds 3.5–4.5 and 5–7;
     - age 4 fits 3.5–4.5, and 5 does not.
   - **vendor row:** in `builderCamps()`, `addPick` is a no-op, and `otherSessions()` counts it.
   - **check fixtures** (the `runCheck(dir)` / `--dir` pattern under
     `scripts/fixtures/summer_builder_check/`), each passing or failing as named:
     - passes a tiered school;
     - fails a tier price ≠ add-on;
     - fails `afterCare` ≠ last tier;
     - fails `completeCareWith` naming no tier;
     - passes `3.5–4.5y`;
     - fails a `priceAtVendor` row with a `$` price;
     - fails an amount-less row without the flag;
     - passes `'onCampus'` with an option, and fails it with none.
   - **baselines:** PD's, Cannon's and Charlotte Christian's plans byte-identical.
9. **Latin's catalog** in `src/data/summer/charlotte-latin.ts`:
   - Generate the rows with a throwaway scratchpad script that parses the record's
     `## Camp Catalog` table and groups by (name, ages, price, block), per Decision 12. Each row
     gets:
     - `name` and `gradeLabel` (the ages, e.g. `5–7y`) as printed;
     - `category`/`categoryLabel` from a reviewed map;
     - `grades` tokens (`a35 a68 a911 a1215 a1618`) covering the span;
     - `days: []`;
     - `dayLabel` by the check's rule (`Mon–Fri`, `4 days`, `4 or 5 days`);
     - `price` `'$285'`, `amount`;
     - `hours` per `expectedHours`;
     - `weeks` `'S1, S5'` (or `'S6–S7'` for the run);
     - `offerings`;
     - `ageMin`/`ageMax` (3.5 allowed);
     - `lunchIncluded` on every `Camp Victor…` row;
     - `run: [6, 7]` on Legally Blonde Jr.;
     - `priceAtVendor: true` on Nike Tennis (`price: 'See Website'`, `hours: '8:30am–3pm'`,
       sessions 2, 3, 5 and 6);
     - a one-line `desc` (the catalog prints none: write a plain description from the name,
       with no invented facts).
   - **Before writing,** the script asserts:
     - 191 rows, 239 bookable offerings, 163 titles;
     - per-session offerings S1 34, S2 37, S3 41, S4 34, S5 38, S6 33, S7 22 (Legally Blonde's
       week 2 is a run continuation);
     - price-point row counts as Decision 12's script printed.

     It also asserts every row's `hours`, `price`, `weeks` and `dayLabel` equal what
     `check:summerbuilder` computes.
   - Order rows by category, then name.
   - Rewrite `headline`, `subhead` and `intro` for 2027, with no "sample" wording and no 2026
     figure:
     - every count in a form `check:consistency` R3 accepts;
     - say the categories are our grouping;
     - say ages are counted as of August 1, 2027.
   - Update the header comment (L1–20): 2027, the Issuu catalog, 191 rows.
   - Catalog `flags`:
     - a dev-only `verify` flag listing the record's TO VERIFY items a parent could notice:
       care rates, Session 3, the three Session 1 prices, the Squishy pair;
     - keep the Nike Tennis note, reworded for 2027;
     - a `gap` flag for unpublished categories if the 2026 one still applies.
10. **Cost Planner**, same file, moved to 2027:
    - Tiers re-derived by script from the 2027 prices (e.g. $265 sports, $285 standard, $290
      themed, $295 clay, $340 premium half-day, $495, $525 Camp Victor/full day, $550/$555
      premium full day, $900 two-week production). Each `detail` carries counts from the
      script. Pick `defaultTier` (Camp Victor $525).
    - Add-ons:
      - `before` "Before Care 7:30–8:30am" 75;
      - `after1` "After Care to 4:30pm" 95;
      - `after2` "After Care to 5:30pm" 160;
      - `lunch` "Lunch (FLIK, 5 days)" 70;
      - `bus` 75.
    - Fees:
      - `Registration fee (per family, per season)` `$50.00`, `amount: 50`, first;
      - a note carrying **$210** for Super Care (Before + After Care to 5:30) and the $25
        saving;
      - the lunch rule (full-day or morning + afternoon campers; Camp Victor includes it);
      - the no-pro-rating rule;
      - late pick-up $25 per 15 minutes.
    - Aside: registration opens January 6, 2027, 8:00 p.m., on CampBrain. Paid in full at
      registration. The 2027 refund windows. **Not** the "June 9" close example.
    - Sources: the Issuu 2027 catalog, the details-faqs, care, lunch and FAQ pages.
11. **`scheduleBuilder`**, same file, after `costPlanner`:
    - `headline`, plus a `subhead` naming the season: seven weeks, June 7 to July 30, no camps
      July 5–9, Session 3 Monday to Thursday. It says to set the camper's age (as of August 1)
      first.
    - `season: { year: 2027, sessions }`:
      - S1 06-07..11
      - S2 06-14..18
      - S3 06-21..24
      - S4 06-28..07-02
      - S5 07-12..16
      - S6 07-19..23
      - S7 07-26..30

      Add a comment on July 5–9 and the Session 3 TO VERIFY.
    - `basis: 'age'`, `ageAsOf: '2027-08-01'`.
    - Rates:
      ```
      rates: {
        beforeCare: 75,
        afterCare: 160,
        afterTiers: [
          { id: 'after1', price: 95, end: 16.5 },
          { id: 'after2', price: 160, end: 17.5 },
        ],
        completeCare: 210,
        completeCareWith: 'after2',
        registration: 50,
      }
      ```
    - `careBundleName: 'Super Care'`.
    - `lunch: { included: 'onCampus', options: [{ id: 'lunch', price: 70 }] }`.
    - `registrationPer: 'family'`.
    - `hours: { careOpen: 7.5, campStart: 8.5, lunchStart: 11.5, lunchEnd: 12.5, campEnd: 15.5, careClose: 17.5 }`.
    - `compactPrefixes` as the design settled.
    - `aside`: registration and payment, as in the Cost Planner.
    - `fees`, three notes:
      - **camp prices:** each camp's published weekly price; Nike Tennis is priced by its
        vendor;
      - **care:** $75 / $95 / $160, Super Care $210, full weekly rates in the four-day week;
      - **lunch:** the school's rule.
    - `flags`: a `gap` flag (no sibling or multi-week discount published, so none is applied).
    - `sources`.
12. **Compare and matrix.**
    - `src/data/metricValues.ts`: the four cells and their `quals` per Decision 14.
    - `src/lib/summerMatrix.ts`: remove L153 `'charlotte-latin': 'sample'`. L120's
      `'Junior Master Chess Camp'` still exists, so keep it.
    - Run `npm run check:matrices`.
13. **After School summer box**, `src/data/afterSchoolPrograms/charlotte-latin.ts` L75:
    - seven weekly sessions June 7 to July 30, 2027;
    - registration $50 per family, per season;
    - after care to 5:30 p.m.

    Run `npm run dependents` and update any other restating file it names.
14. **NEW flag** in `src/data/newContent.ts`:
    `{ kind: 'card', school: 'charlotte-latin', area: 'summer-programs', card: 'scheduleBuilder', addedOn: '<UTC merge date>' }`
    with the comment `// plan charlottelatinschedulebuilder; date set at merge`.
15. **Generalize `audit:summerbuilder`** (`scripts/audit_summer_builder.mjs`). For
    `--school charlotte-latin`:
    - Pick the plan by rule. The full day is a Camp Victor row, which makes lunch already
      included.
    - Add a morning + afternoon week with Lunch bought, and assert the week total equals
      `week()`.
    - Add a lone morning week and assert there are no lunch buttons.
    - Choose After Care tier B with Before, and assert the Super Care note and the $210.
    - Choose tier A with Before, assert $170 and no note.
    - Assert the Nike Tennis row has no Add button and shows the vendor text.
    - Assert the half-age chips exist and that choosing 3.5 hides a 5–7y camp.
    - Assert the print sheet's tier, bundle and registration lines.
    - Providence Day's, Cannon's and Charlotte Christian's runs must give today's results.
    - Update the header comment.
16. **Docs.**
    - Run `npm run schema`, then `npm run check:schema`. Confirm `BuilderCareTier`, the new
      fields and `'onCampus'` appear.
    - `.claude/docs/design-sync.md`:
      - the new page's row in the file table;
      - its capture command under *Capture commands* (mirror Charlotte Christian's);
      - Card coverage `the-summer-schedule-builder` → 4: Providence Day, Cannon, Charlotte
        Christian, Charlotte Latin.
    - `.claude/skills/summer-schedule-builder/SKILL.md`:
      - the field table: `afterTiers`, `completeCareWith`, `careBundleName`, `'onCampus'`,
        half-year ages, `priceAtVendor`;
      - step-4 rows 3, 4, 5 and 8 marked "fits, by data" with these;
      - the step-1 survey line: Latin has the builder (2027, 191 rows);
      - the Issuu lesson: a school's catalog may be posted on Issuu before its site links it,
        so check the publisher's "More from" list;
      - the flipbook has no text layer: read the page images in Chrome.
    - `.claude/SKILLS.md`: that skill's entry. `.claude/docs/skills-guide.html`: update it and
      republish to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV> per `SKILLS.md`
      *Maintaining this index*, in the same PR.
    - `CLAUDE.md` *Summer Schedule Builder card* paragraph: Charlotte Latin is the fourth school
      (2027, 191 rows, age basis), and the four new rules are data.
    - `scripts/data_dependents.json`: add Latin's After School summer box as a restating file
      if no entry covers it.
17. **Build and checks** (see Verification).
18. **Re-capture** per `.claude/docs/design-sync.md`, with `npm run build && npx vite preview`:
    - Latin's card:
      `design:capture -- --headless --cap 49152 --page '/school/charlotte-latin/' --name 'Summer Schedule Builder Card - Charlotte Latin' --area 'summer-programs' --drop 'details[data-card="summer-programs:catalog"], details[data-card="summer-programs:costPlanner"], .stat-strip' …`
      (mirror the Charlotte Christian command). It replaces the designed page.
    - `Compare Schools - Summer Programs.dc.html` (the cells moved), and `Summer Programs
      Section.dc.html` if it is built from Latin (check its `--page`).
    - Re-assemble the Phone View page only if the `max-width: 720px` block changed (the vendor
      row may change it).
    - `publish_files` → `read_file` → `design:verify` (every file ✓). Add the row to
      `As Built - Index.md`.
    - Re-capture the other three builder cards. Publish them only if they differ beyond the
      commit line.
19. **Commit Phase 1** (explicit paths, `git status --short` first) and open the PR
    (`--body-file`). `/implement` runs its adversarial review here.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Nothing below runs
until they confirm the English. The user checks Latin's Catalog, Cost Planner and builder in
the browser:
- the age chips with 3.5;
- the After Care tiers and Super Care;
- lunch only for on-campus weeks;
- the Nike Tennis row;
- the Session 3 note;
- the printed plan.

### Phase 2 — Every other locale

1. **Research prose** (`PROSE_TRANSLATED`: `es bn ht te fr fa it hi ar`). Mechanism:
   `.claude/docs/prose-translation-architecture.md`, plus the `/summer-schedule-builder` skill's
   Phase 2 section, which carries every trap.
   - List the touched topics with `git diff --name-only main...HEAD -- src/data`. Splice each
     with `node scripts/i18n_splice_work.mjs --lang <L> --topic <T>`: expect `summer-programs`,
     `metric-values` and `after-school`. **Never re-extract.**
   - Translate only the blank units by `of` stamp, with parallel translators in private
     scratch folders. Give them the locale's shipped summer glossary and the retired strings'
     translations.
   - Session codes, age labels, prices and 12-hour hours strings are copied as-is. "Super
     Care", "Camp Victor" and "Nike Tennis" are program names and may stay as-is.
   - Rebuild with `node scripts/i18n_build_overlay.mjs --topic <T> --lang <L>`. A large
     "dropped" count is the 2026 rows, which is expected.
   - When applying, reject U+200B, U+200E/F, U+202A–202E, U+2066–2069 and U+FEFF. Allow
     U+200C/U+200D. A brand name may equal the English.
2. **Chrome:** add every new `summerPrograms.builder` key from step 7 to all nine catalogs
   (`es bn ht te fr fa it hi ar`, per `TRANSLATED` in `src/lib/i18n.ts`), insert-only, each
   right after its `en.json` predecessor. Arabic plural keys take six forms.
3. **Integrity:** run the language-identity test by hand on the new strings (excluding
   U+0964/0965). `check_work_integrity.mjs` reports spliced-count "violations"; that is
   expected.

## Files touched

| File | Change |
|---|---|
| `source-material/summer-programs/charlotte-latin/Charlotte Latin - Summer Programs - Camp Catalog.md` | commit (written while planning) |
| `.claude/docs/*`, `src/data/schools.json` | regenerated by the ingest |
| `src/data/summerPrograms.ts` | `BuilderCareTier`, `afterTiers`, `completeCareWith`, `careBundleName`, `'onCampus'`, `Camp.priceAtVendor` |
| `src/lib/summerSchedule.ts` | tiers, named bundle, onCampus lunch, half-age chips, vendor rows |
| `scripts/check_summer_builder.mjs` | the same rules, held |
| `src/components/SummerScheduleBuilder.tsx` | tier chips/bulk/sheet, bundle name, lunch eligibility, vendor rows, half ages |
| `src/index.css` | only if the vendor row or tier chips need it |
| `src/locales/en.json` (Phase 2: the nine others) | new `summerPrograms.builder` keys |
| `scripts/i18n_fields.mjs` | `SKIP_KEYS` for render-only fields |
| `scripts/summer_schedule.test.mjs`, `scripts/fixtures/christian_builder_baseline.json`, `scripts/fixtures/summer_builder_check/*` | tests, baseline, check fixtures |
| `src/data/summer/charlotte-latin.ts` | 2027 catalog (191 rows), Cost Planner, `scheduleBuilder` |
| `src/data/metricValues.ts` | four Latin summer cells and quals |
| `src/lib/summerMatrix.ts` | drop the `'sample'` note |
| `src/data/afterSchoolPrograms/charlotte-latin.ts` | the summer box to 2027 |
| `src/data/newContent.ts` | NEW flag |
| `scripts/audit_summer_builder.mjs` | Latin's rules |
| `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `.claude/docs/design-sync.md`, `.claude/skills/summer-schedule-builder/SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html`, `CLAUDE.md`, `scripts/data_dependents.json` | docs |
| design project `61c27c59…` | new page `Summer Schedule Builder Card - Charlotte Latin.dc.html`; re-captures; `compat.json`; `As Built - Index.md` |
| `src/data/overlays/**` (Phase 2) | spliced and translated |

## Verification

### Phase 1 — English

- [ ] `npm run test:summerbuilder` passes, including the three byte-identical baselines.
- [ ] `npm run check:summerbuilder` reports 4 schools and every row consistent.
- [ ] `npm run check:consistency` passes R3, R14 and R15 with Latin's intro counts and the
      Nike Tennis row.
- [ ] `npm run check:matrices`, `npm run check:metrics` (no new unmatched subtopic),
      `npm run check:schema` and `npm run check:newcontent` all pass.
- [ ] `npx tsc -b` is clean and `npm run build` succeeds.
- [ ] With `npm run build && npx vite preview`, these pass (each logged to a file, never piped
      through `tail`):
  - `npm run audit:summerbuilder -- --school charlotte-latin --lang en,ar`;
  - `-- --school providence-day`, `-- --school cannon` and `-- --school charlotte-christian`,
    unchanged.
- [ ] `npm run audit:mobile` and `npm run audit:cardlink` pass. They are scoped unless render
      code changed; the component did change, so they widen by themselves.
- [ ] Print preview: one Letter page, light and dark, showing the tier line, Super Care and the
      registration line.
- [ ] Hand check in the browser on `/school/charlotte-latin/#summer-programs/the-summer-schedule-builder`:
  - age 3.5 shows only the Pre-K camps it fits;
  - the Camp Victor week shows lunch included;
  - an AM+PM week sells lunch at $70;
  - a lone morning shows no lunch;
  - Before + to 5:30 = $210 with Super Care;
  - Before + to 4:30 = $170;
  - Nike Tennis cannot be added;
  - Session 3 shows four days.
- [ ] The design project's new page and re-captures pass `design:verify` ✓.

### Phase 2 — Locales

- [ ] `npm run check:runtime` and `npm run check:live` pass.
- [ ] `npm run check:chrome` reports no key missing anywhere.
- [ ] `npm run check:dates`, `npm run check:moneytext` and `npm run check:sepdrift -- --lang <each>`
      pass.
- [ ] `npm run check:digits` has been reviewed; the Arabic dual is a kept rewording.
- [ ] `npm run i18n:leaks -- --lang <each>` shows only kept brand names.
- [ ] `npm run audit:summerbuilder -- --school charlotte-latin --lang es,hi,ar` passes.
- [ ] `audit:daterender` (Kreyòl through `HT_MONTHS`), `audit:moneyrender` (Latest News
      headlines are not findings) and `audit:rtlpunct` (fa, ar) pass.
- [ ] The half-age chip in fa, ar and bn shows the figure as the design decided.
- [ ] A hand spot-check of es and hi.

## Risks

| Risk | Mitigation |
|---|---|
| `WeekCare.after` widening to `boolean \| string` changes PD/Cannon/CC totals | baselines byte-identical (step 3, step 8); tierless code path untouched |
| `builderCamps()` keeping an amount-less row leaks a $0 camp into a total | `addPick` refuses it; a test asserts it; the audit asserts no Add button |
| Half-year chips sort or print oddly in RTL or Bangla digits | design decides the form; Phase 2 browser check |
| R3 or R14 trips on the vendor row or the "240" figure | read the R3/R14 code before writing the intro; adjust the wording, never allowlist |
| Care rates change when CampBrain opens on Jan 6, 2027 | the source-freshness rule: if `/implement` runs later, re-open CampBrain and ask the user |
| The ingest reorders `schools.json` | restore HEAD order (memory: two-topic ingest) |

## Open questions

- **The half-age chip form** ("3.5" or "3½") and any lunch-eligibility line: the default is
  "3.5" with no extra line. **The design step settles both with the user.**
- `compactPrefixes` for Camp Victor names: default none. The design step settles it if week
  blocks overflow.

## Implementation notes

### Progress 2026-12-20 (implement, Phase 1)

- Steps 1–2 done. The record was committed (`46c20f00`) and ingested (`42734c79`). `check:metrics`
  shows no new unmatched subtopic; the only one listed, a Charlotte Christian sports file, was
  there before this change. The ingest reordered `schools.json` (the documents were the same
  set), so the file was restored from HEAD.
- Design: new page `Summer Schedule Builder Card - Charlotte Latin.dc.html`, drawn by hand in
  the app's classes, plus its `compat.json` entry. Artifact version `1797824590-186d`; both
  files pass `design:verify` ✓.
  - **Deviation:** the age chips start at **3.5**, not `floor(lo)` = 3. Whole ages run from
    `ceil(lo)` to `floor(hi)`, plus each half-year bound present, so no chip offers an age no
    camp takes.
  - New English proposed for the user's look:
    - `afterTier` "After Care to {{time}}";
    - `note_completeCareNamed` / `sheetCompleteNamed` (Super Care);
    - `lunchOnlyFullDay` "Lunch is sold only with a full day.";
    - `bulkLunchFullDay` "Lunch {{hours}} (full-day weeks) · {{price}}";
    - `vendorPrice` "Price on the camp company’s site";
    - `vendorNotAdded` "Not in totals".
  - The bulk row reuses `bulkAfter` once per tier, with that tier's hours.
- Waiting for the user's OK on the design before step 3.

### Phase 1 build 2026-12-21

- **Design approved** by the user on 2026-12-21 ("looks good, proceed"), with the English as drawn.
- **Step 3:** `scripts/fixtures/christian_builder_baseline.json` holds 10 plans (Charlotte Christian
  has no short week and no multi-week run, so those two shapes are absent), committed (`2c4d3e1c`)
  before any engine edit.
- **Steps 4–8** (`52ef7902`): the types, engine, check, component, seven `en.json` keys and
  tests. 79/79 tests pass, and all three baselines are byte-identical. An invented tiered fixture school
  (`TIER_PROGRAM`, defined in `scripts/fixtures/summer_schedule_fixture.mjs` and re-exported for the check by `scripts/fixtures/summer_builder_check/fixture-tier.ts`) carries the new rules.
  - **Deviation:** the age chips run whole ages from `ceil(lo)` to `floor(hi)` plus each half-year
    bound (Latin: 3.5, 4, 4.5, 5 … 16), not from `floor(lo)`, so no chip offers an age no camp takes
    (the design step's choice). The unit test asserts that list.
  - **Deviation:** the tier chip reads "After Care to 4:30pm" (`hourLabel`, the locale's own clock),
    where the design drew "After Care to 4:30". The note reads "… for Before Care and After Care to
    5:30pm".
  - **Added:** `dropIneligibleLunch()`, so a lunch choice goes when its week stops covering lunch
    (the component runs it on every plan change). The check also fails `completeCare` with tiers but
    no `completeCareWith`. The After Care overlap note carries the chosen tier.
  - `SKIP_KEYS` gained only `completeCareWith`. A tier's `end` is a number and `priceAtVendor` a
    boolean, which the extractor never takes.
- **Steps 9–15** (`a854c97c`): the 191-row catalog, generated and checked by
  `/private/tmp/claude-501/s/051456928437/scratchpad/latin/gen2/gen.py` (scratch, not committed) (191 rows, 239 offerings, 163 titles, the per-session and
  price-point counts all asserted), the Cost Planner (10 tiers), `scheduleBuilder`, the Compare cells,
  the matrix, the After School box and the NEW flag (`addedOn` 2026-12-21, to be reset at merge).
  - The category chip `daycamp` reads **"Day camp"** (it now holds the 5 Pre-K full-day camps, 6 offerings, beside
    Camp Victor). That reuses the existing `SUMMER_CATEGORY_ALIASES` entry, and the Latin-only
    `'Camp Victor (day camp)'` alias was removed as unused.
  - Pre-K full-day camps are not Camp Victor, so they do not include lunch: they buy it at $70.
  - The catalog's descriptions are written from each row's category and time of day ("A morning STEM
    camp."), since the catalog prints none.
- **Step 16:** `DATA-SCHEMA.md` lists `BuilderCareTier`, `afterTiers`, `completeCareWith`,
  `careBundleName` and `priceAtVendor`. It cannot show `'onCampus'`: the generator lists a type's
  field names, never a union's values. `data_dependents.json` needed no change, because its
  `summer-programs` entry already names the After School summer box.
- **Step 17:** `npm run build` stops at `check:live` until Phase 2 (166 stale entries per locale,
  the 2026 strings), as in the three earlier builder plans. Every gate before it passes, and every
  gate after it passes when run alone. `check:metrics` exits 1 only on the Charlotte Christian sports
  file that predates this change. `audit:summerbuilder`: Charlotte Latin passes every check in en and
  ar, and Providence Day 103/103, Cannon 103/103 and Charlotte Christian 117/117 are unchanged.
- **Step 18:** Latin's card page was replaced by a capture at `a854c97c` (38,333 bytes). Compare
  Schools - Summer Programs (54,902) and Summer Programs Section (46,152) were re-captured, and all
  three were verified byte for byte (artifact version 1797843142-4a68), with `As Built - Index.md`
  updated (1797843172-6c7e). No CSS changed. The other three builder cards differ only in the
  commit line, and the Phone View page needs no re-assembly.
- **Step 19:** per `/implement`, the PR opens after Phase 2, so both phases land in one PR. Phase 1
  is committed to the branch.
- The half-age chip prints "3.5" in every locale (`String(a)`, Western digits, like the whole-age
  chips beside it): checked headless on the built page in fa, ar and bn ("3.5 4 4.5 5"). After review
  pass 1 the month view's After Care bar reads the chosen tier's hours ("3:30–4:30pm After Care").
- After the pass-1 fixes, a rebuild (again stopping only at `check:live`), `test:summerbuilder`
  (79/79) and `audit:summerbuilder -- --school charlotte-latin --lang en,ar` (all checks pass,
  including the new short-tier print line "After Care 3:30–4:30pm · $95") were run again.
- `audit:mobile` (full sweep, 278 s: render code changed) and `audit:cardlink -- --headless` (926
  links on 13 schools) pass.

### Adversarial review 2026-12-21

- **Pass 1** (commit reviewed `d4ccef8a`, page dumps of the build): 9 found, 9 confirmed, 0 rejected,
  9 fixed, 0 declined (`3c82d539`, `17ae512a`).
  1. should-fix · a design-sync table row split across two lines: fixed.
  2. should-fix · the plan's notes stopped at step 2: fixed (Phase 1 build notes).
  3. minor · the month view's After Care bar ignored the tier: fixed (it shows the tier's hours).
  4. minor · the audit did not check the shorter tier's print line: fixed.
  5. minor · `'onCampus'` cannot appear in DATA-SCHEMA.md, unrecorded: fixed (note).
  6. minor · skill step 7 still asked for an `after` add-on and omitted the new audit checks: fixed.
  7. minor · a stale "Three catalogs are samples" comment in `summerMatrix.ts`: fixed.
  8. minor · the Cost Planner's sources lacked the FAQ page: fixed.
  9. minor · design-sync's Summer Programs Section row and command named the old commit: fixed.
- **Pass 2** (fix diff `d4ccef8a..17ae512a`): 5 found, 5 confirmed, 0 rejected, 5 fixed, 0 declined
  (`ea94307d`).
  1. should-fix · a blank line mid-sentence in skill step 7: fixed.
  2. minor · the notes miscounted the Pre-K full-day camps (5 camps, 6 offerings): fixed.
  3. minor · the notes named the wrong file for `TIER_PROGRAM`: fixed.
  4. minor · the generator's scratch path was not marked as scratch: fixed.
  5. minor · the audit rerun after the pass-1 fixes was unrecorded: fixed.
- **Pass 3** (fix diff `17ae512a..ea94307d`): 0 found.
- **Pass 4:** skipped, since pass 3 led to no fix.


### Phase 2 2026-12-21 (implement, same window)

- **Spliced** `summer-programs`, `metric-values` and `after-school` for all nine prose locales
  (`es bn ht te fr fa it hi ar`). Summer: 1625 kept, 119 added, 160 dropped (the 2026 rows).
  Metric values: 6 changed; After School: 1.
- **Deviation:** the first splice stopped on an unclassified field,
  `scheduleBuilder.careBundleName` ("Super Care"). It is now in `SKIP_KEYS`
  (`scripts/i18n_fields.mjs`) as a proper noun, the school's own name for the bundle, which
  parents match against its registration site.
- **Age labels are translated, not copied:** the 2026 labels shipped as `5 - 10 años` and so
  on, so the 2027 `4–5y` labels went to the translators (es `4–5 años`, hi `4–5 वर्ष`). The
  half-year figure stays `3.5`. Only session codes and the bare count `240` were filled by rule.
- Nine parallel translators, each in a private scratch folder: 118 units and 7 chrome keys per
  locale, applied centrally by stamp (no bidi or zero-width marks; U+200C/D allowed). Chrome
  keys inserted after their `en.json` predecessors; `vendorNotAdded` chains after the new
  `vendorPrice`.
- **Leaks:** `i18n:leaks` across all nine flagged one new string, Telugu's
  `Before Care 7:30–8:30am` left in English. Fixed to the shipped 2026 pattern
  (`Before Care ఉదయం 7:30–8:30`).
- **Checks:** `check:runtime`, `check:live`, `check:chrome` (none missing), `check:dates`,
  `check:moneytext`, `check:fr`, `check:spelling`, `check:sepdrift` × 9 all pass;
  `check:digits` 1134 units compared, 0 to review; `npm run build` passes end to end.
  `check_work_integrity` reports the expected splice-count and changed-English "violations"
  (15 per locale); a script-identity test on the new strings is clean (the only script-less
  values are hours strings and session codes, kept as-is).
- **Browser:** `audit:summerbuilder -- --school charlotte-latin --lang es,hi,ar` passes;
  `audit:daterender` (full sweep, render code changed) clean in all nine, Kreyòl included;
  `audit:rtlpunct` clean in fa and ar; `audit:moneyrender` flags only one Charlotte Catholic
  Latest News headline in es and fr, which is never localized. The half-age chips read
  `3.5 4 4.5` in fa, ar, bn and es. Hand spot-check of es and hi: natural, figures intact,
  remaining English is camp names.
