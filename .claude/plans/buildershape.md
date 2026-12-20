---
name: buildershape
title: Summer Schedule Builder — an age option and lunch options in data, so schools other than Providence Day fit
status: implemented
phases: 2
created: 2026-12-20
branch: feat/builder-ages-lunch
prs: [609]
---

# Summer Schedule Builder: ages and lunch options

## Goal

The Summer Schedule Builder (plan [`schedulebuilder`](schedulebuilder.md), PR #606) works
only for a school shaped like Providence Day: campers chosen by **rising grade**, and one
lunch price with Providence Day's inclusion rule hard-coded in the engine. Two schools are
blocked on exactly this. Cannon and Charlotte Latin publish **ages**, and Cannon sells **two
alternative lunch options**.

This plan makes three things per-school data:
- the camper basis (grade or age);
- the lunch options and the lunch rule;
- whether registration is per family or per camper.

It builds the card and engine changes, designs them first in the design project and proves
them in a browser on a dev-only fixture. **No school's summer data changes**, except one
internal reshape of Providence Day's rates that renders nothing new. Success means Providence
Day's builder looks and totals exactly as before, and an age-based fixture school with two
lunch options works end to end.

## Context

**Where this came from.** `/summer-schedule-builder` ran for Charlotte Latin (2026-12-19) and
Cannon (2026-12-20). Both were NO-GO, partly on season (since relaxed by PR #608: newest season
up to two summers old) and partly on shape gaps. The user approved the two engine changes on
2026-12-20 ("Yes, let's go with your recommendation"). Cannon's builder data comes later,
through a `/summer-schedule-builder cannon` re-run and its own plan. That plan will use what
this one builds.

**Files and their current shape (all confirmed):**

- `src/lib/summerSchedule.ts` (457 lines) is the pure engine. It imports types only;
  `node --test` loads it.
  - `BuilderCamp` requires `gradeMin`/`gradeMax` (L25–40).
  - `Plan.grade: number | null` (L48–53).
  - `CareKey = 'before' | 'after' | 'lunch'`, `WeekCare = Partial<Record<CareKey, boolean>>` (L45–46).
  - Grade conflict (`Issue` kind `'grade'`) at L255–262.
  - **Lunch rule hard-coded** at L267–270: `lunchIncluded = has && (coversLunch || (am && pm))`.
    `lunchCost = rates.lunch` at L289, and the `twoHalfDays` note at L290.
  - `builderCamps()` (L135–157) drops a row missing `gradeMin`/`gradeMax`.
  - `campsIn()` (L385–406) returns `hiddenByGrade`.
  - Also: `toggleCare`, `toggleCareAll`, `emptyPlan(grade)`.
- `src/data/summerPrograms.ts`:
  - `CampRow` builder fields at L103–125: `amount`, `gradeMin`, `gradeMax`, `offerings`,
    `run`, `girlsOnly`, `boysOnly`, `audition`.
  - `BuilderRates` at L262–268 holds `beforeCare`, `afterCare`, `completeCare`, `lunch`,
    `registration`.
  - `ScheduleBuilder` at L285–298.
  - `PlannerAddon` has `{ id, label, price }`.
  - `hasScheduleBuilder()` at L377.
- `src/components/SummerScheduleBuilder.tsx` (1,142 lines). `ScheduleBuilderBody` receives
  the whole `program`, so the Cost Planner's add-on labels are reachable from the card.
  - `GRADES` chips at L129; `gradeName`/`gradeLong` at L135–142; the camper-grade chip row at L275–302.
  - The conflict text `conflict_grade` at L237.
  - The `lunchAlreadyIncluded` note reads `r.lunch` (L249–250).
  - The picker count line uses `countLineGrade`/`countHidden` (L547–550), and the table's grade column is `tables.grades` (L561, L623).
  - Bulk care row (`bulkLunch`) at L664–725; per-week care chips at L742–790, with the `lunchIncluded` chip at L782.
  - Summary `registrationOnce` at L997; the print sheet's `sheetCamper` at L1041, `sheetLunch*` at L1082–1083 and `sheetRegistration` at L1123.
- `scripts/check_summer_builder.mjs` (`check:summerbuilder`, in the build) holds every row's
  builder fields to its display fields:
  - `gradeRange(gradeLabel)` must equal `gradeMin`/`gradeMax`;
  - `price`, `hours`, `weeks`, `dayLabel` and `(G)`/`(B)` are checked as well;
  - rates must equal the Cost Planner's add-ons with ids `before`, `after` and **`lunch`**;
  - the registration fee and a `$completeCare` fee note are checked too.

  It reads `src/data/summer/*.ts` only and has no option to point it elsewhere.
- `scripts/summer_schedule.test.mjs` (`test:summerbuilder`) has 15 tests on
  `scripts/fixtures/summer_schedule_fixture.mjs`, the design prototype's rows, never live
  data. The fixture's `RATES` include `lunch: 75`. Test 7 is the lunch rule, with care
  inputs `{ lunch: true }`.
- `scripts/audit_summer_builder.mjs` (`audit:summerbuilder`) drives Providence Day's live
  card against `vite preview`. It imports `providence-day.ts` and hard-codes `PATH`.
- `src/data/summer/providence-day.ts` L3574:
  `rates: { beforeCare: 125, afterCare: 125, completeCare: 225, lunch: 80, registration: 50 }`.
  Its Cost Planner add-on for lunch has id `lunch`.
- `src/data/summer/cannon.ts`, for later use only (not changed here):
  - Cost Planner add-ons `lunchcare` ($25, "Lunch Care (bring your own)") and `lunchservice`
    ($35, "Lunch Service (hot meal)"), with a fee note saying they are alternatives.
  - The fee "Membership fee (per camper, non-refundable)", $50.
  - Catalog labels are bare ages (`'8-12'`). A few rows are grade-listed (`'Rising 1st'`,
    `'Rising 12th'`, `'Rising 9th–12th'`), and two carry two ranges (`'5-8 / 9-12'`), which a
    full transcription splits into one row per brochure row.
- Charlotte Latin's labels read `'9 - 12y'`, and its pages count age **as of August 1**.
  Latin sells lunch as a $70 add-on, and its Camp Victor price includes lunch (2026).
- `src/locales/en.json` `summerPrograms.builder` has 137 keys; `tables.ages` = "Ages" already
  exists. `TRANSLATED` in `src/lib/i18n.ts` is `en es bn ht te fr fa it hi ar`.
- `scripts/i18n_fields.mjs` `SKIP_KEYS` (L191+) already skips `id`, `dates` and
  `compactPrefixes`. `src/lib/localizeData.ts` L129 `NO_TRANSFORM_KEY` protects `dates` and
  `compactPrefixes` from `isolateFigures()`. **Trap from #606:** an ISO date not in that list
  became an Invalid Date in fa/ar and took the whole Summer section down.
- `src/lib/format.ts` has `longDate(d: Date)` (L610), `sessionDates` (L561) and
  `dayDateLabel` (L580). Kreyòl dates come from the `HT_MONTHS` table, since Intl has no
  `ht` data.
- **Design project:** artifact slug `61c27c59-5840-4642-8db0-3a225d662262`. Its files
  include `project/Summer Schedule Builder Card.dc.html` (captured 2026-12-20 at `e6181474`,
  with its exact command in `.claude/docs/design-sync.md` under *Capture commands*) and
  `project/Summer Programs Section.dc.html`. `scripts/design_capture.mjs` takes
  `--base <url>` (default `http://localhost:4173`).

## Decisions

- **One switch per school: `scheduleBuilder.basis?: 'grade' | 'age'`**, defaulting to
  `'grade'`. Providence Day gets no new field and stays grade-based.
- **Age rows carry `ageMin`/`ageMax`** (new optional `CampRow` fields) behind their display
  label.
- **An age school's grade-listed camp keeps its grade label.** It has no `ageMin`/`ageMax`
  and is **shown to every camper, never hidden, and never flagged as a clash** (user,
  2026-12-20). It is never converted to an age range, because the school does not publish
  one. In an age school, `gradeMin`/`gradeMax` are not required on any row.
- **The engine never parses labels**, since labels are translated prose. The check parses the
  English labels at build time instead:
  - an age row's label must parse to exactly its `ageMin`–`ageMax`;
  - a row without age fields in an age school must have an English label starting `Rising `;
  - a label with two ranges (`5-8 / 9-12`) fails, so every builder row is one brochure row.
- **Age label forms the check accepts:** `8-12`, `8–12`, `9 - 12y`, `Ages 8–12`, and a single
  age (`12`, `12y`). Anything else fails. Write the regex so these all pass and say so in a
  comment.
- **The age-as-of date is data: `scheduleBuilder.ageAsOf?: 'YYYY-MM-DD'`**, published by the
  school or absent. It renders as "Age on August 1, 2027" through `longDate`. When absent in
  an age school, the card says the school does not say which date age is counted on. It is
  never invented, and only allowed when `basis` is `'age'`.
- **Age chips span the school's own range:** "Any", then every whole age from the lowest
  `ageMin` to the highest `ageMax` across the rows. This is computed, never a hard-coded list.
- **`Plan` gains `age: number | null`** beside `grade`. Only the field matching the basis is
  read. An `undefined` age is treated as `null`, so existing callers and tests that build
  `{ grade, picks, care }` keep working.
- **A new `Issue` kind `{ kind: 'age'; id; min; max; age }`.** `campsIn()` renames
  `hiddenByGrade` to `hiddenByCamper`, which counts both, and updates its one consumer
  (component L505–550) and the test.
- **The lunch rule moves into data:** `scheduleBuilder.lunch: BuilderLunch`, required. The type,
  written across lines (the schema generator reads one-line object types as their first field
  only, a #606 trap), is:
  ```ts
  export type BuilderLunch = {
    /** 'fullDayOrHalves': included with a camp covering lunch or a morning + an afternoon camp (Providence Day). 'never': always the chosen option's price. */
    included: 'fullDayOrHalves' | 'never'
    /** What a parent can choose, at most one a week. Each id is a Cost Planner add-on id. */
    options: BuilderLunchOption[]
  }
  export type BuilderLunchOption = {
    id: string
    price: number
  }
  ```
  `BuilderRates.lunch` is removed. The card takes an option's **label** from the Cost
  Planner add-on with the same id, so the label has one source and is already translated
  research text.
- **A camp whose own price includes lunch:** add an optional `CampRow.lunchIncluded?: true`.
  The engine treats any such entry in a week as lunch included, under either rule. Nothing
  uses it yet; it exists so Charlotte Latin's Camp Victor can be expressed later, and a unit
  test covers it. **No chrome is added for it**: the existing `lunchIncluded` chip and
  `note_lunchAlreadyIncluded` already say it.
- **Providence Day is migrated explicitly** to
  `lunch: { included: 'fullDayOrHalves', options: [{ id: 'lunch', price: 80 }] }`, with
  `lunch: 80` dropped from its `rates`. This beats a code default that silently keeps PD's
  rule in the engine. It renders no new text.
- **Week care state:** `WeekCare` becomes `{ before?: boolean; after?: boolean; lunch?: string }`,
  where `lunch` holds the chosen option id. Choosing one option replaces another, because they
  are alternatives. The engine changes:
  - `CareKey` narrows to `'before' | 'after'`;
  - new `setLunch(plan, session, id | null)`, and `setLunchAll(plan, ctx, id)`, which sets
    that option on every booked week or clears it when all booked weeks already have it;
  - `toggleCare`/`toggleCareAll` keep `before`/`after`;
  - `Week.care` becomes `{ before: boolean; after: boolean; lunch: string | null }`;
  - `lunchCost` is the chosen option's price unless lunch is included;
  - `lunchAlreadyIncluded` carries the chosen option's `price` in the Issue, so the component
    stops reading `r.lunch`;
  - `twoHalfDays` is emitted only under `'fullDayOrHalves'`.
- **Chrome wording per rule.**
  - A one-option `fullDayOrHalves` school (Providence Day) keeps today's keys exactly
    (`bulkLunch` "(half-day campers)", per-week chip `lunch`, `sheetLunch`), so its card is
    unchanged.
  - Any other school uses `bulkLunchOption`, a per-week chip showing the add-on label, and
    `sheetLunchOption`.
  - The design step settles chip length. If an add-on label is too long for a chip, the design
    may add an optional `chip?: string` short label to `PlannerAddon`. That would be research
    data, translated in Phase 2, and the design must say so if it does.
- **Registration per camper: `scheduleBuilder.registrationPer?: 'family' | 'camper'`**,
  defaulting to `'family'`. `'camper'` switches the print line to a new key,
  `sheetRegistrationCamper`. This is what Cannon's $50 membership fee needs; the builder plans
  one camper, so the arithmetic is unchanged. `registrationOnce` ("Registration fee (once)")
  is right for both and is untouched.
- **`check:summerbuilder` matches the lunch options by id:** each `lunch.options[i].price` must
  equal the Cost Planner add-on with that id, and there must be at least one option. It still
  checks `before`/`after`.
- **Browser proof without shipping fake school data: a dev-only harness.**
  - `src/dev/SummerBuilderHarness.tsx` renders `ScheduleBuilderBody` at
    `/__dev/summer-builder/?fixture=age` or `?fixture=pd`.
  - It is reached only through a dynamic import behind `import.meta.env.DEV` in `src/main.tsx`,
    so `vite build` drops it. Verify by grepping `dist/` for a fixture camp name.
  - The fixture programs live in `scripts/fixtures/summer_schedule_fixture.mjs`, the same
    source the unit tests use. They use invented camp names and are clearly fixtures.
  - The harness wraps the card in the same `details.note-card` / summer section containers the
    school page uses, so the app's descendant CSS applies.
  - It is not in `ROUTES` (`seo_routes.mjs`), is never linked, and does not exist in production.
- **`check:summerbuilder` gains `--dir <path>`** (default `src/data/summer`), so its new
  age and lunch rules can be tested on fixture modules in
  `scripts/fixtures/summer_builder_check/`. This is a negative test that corrupts the fixture,
  never live data.
- **Design files.**
  - New page `project/Summer Schedule Builder Card - Ages and Lunch Options.dc.html`: designed
    first from a copy of the current card file, then replaced after the build by a capture of
    the dev harness (`design:capture --base http://localhost:5173`).
  - `Summer Schedule Builder Card.dc.html` (Providence Day) is re-captured, and published only
    if its capture differs from the live file.
  - If a dev-server capture proves unusable (styles do not apply), keep the designed page and
    mark it **ahead (unbuilt in production until Cannon's builder ships)** in design-sync.md.
    Cannon's plan then owes its capture.
- **Stop for the user to see the design** before building. The user approved the change
  itself, not its look.
- **Scope of this plan's skill update:** `/summer-schedule-builder`'s step 4 shape table
  changes, since rows 3 and 5 become data. That means the skill, `SKILLS.md`, the Skills
  Guide source and its artifact, all in the same PR (standing rule).

## Approvals needed

- **The UX change itself: given** by the user on 2026-12-20 in the planning conversation (age
  option; two lunch options; grade-listed camps shown to every camper).
- **The design:** `/implement` stops after the design step for the user's look (Phase 1, step 2).
- No new card, section, Compare row or metric key. No deploy.

## Out of scope

- Any school's catalog, Cost Planner or builder data. The only exception is Providence Day's
  `rates` → `lunch` reshape, which renders nothing new. Cannon's and Latin's builders come
  through `/summer-schedule-builder` re-runs and their own plans.
- Generalizing `audit:summerbuilder` with `--school <slug>`: the skill assigns that to the
  second real school's plan (Cannon's). This plan adds only `--fixture`.
- Latin's two After Care tiers and its unpriced Nike Tennis (its other gaps).
- Any Compare row, metric key or `newContent.ts` entry (no new card).

## Steps

### Phase 1 — English

1. **Baseline Providence Day's totals before touching the engine.** On the branch, before any
   code change:
   - write a scratch script that loads `providence-day.ts`, builds 12 scripted plans over its
     live 2027 data with `builderCamps` + `summary` (full days, AM + PM pairs, single half days,
     runs, every care combination, lunch on half days and full days, conflicts);
   - save each plan's `summary()` totals (tuition, care, lunch, registration, total, conflicts,
     notes, perDay) to `scripts/fixtures/pd_builder_baseline.json`;
   - the plans use today's state shape (`lunch: true`). Record them in the JSON in a neutral
     form (`lunch: 'on'`), so the test in step 7 can translate them to the new shape
     (`'lunch'` id).
2. **Design first, then STOP for the user.**
   - Run `list_files` on artifact `61c27c59-5840-4642-8db0-3a225d662262`. If it fails, stop
     and ask the user to reconnect the Claude artifacts connector.
   - Copy `project/Summer Schedule Builder Card.dc.html` to
     `project/Summer Schedule Builder Card - Ages and Lunch Options.dc.html`, add it to
     `project/compat.json` → `pages` (keep each existing `report` key exactly as read), and
     edit the copy to show:
     - the camper chips as ages, with the "Age on …" line (and its not-stated form);
     - the picker table's "Ages" column, with a grade-listed row shown under an age selected;
     - an age clash message;
     - the bulk row and a week row with two lunch options, one chosen;
     - the summary, and the print sheet's "Camper: age 7", lunch option line and per-camper
       registration line.
   - Settle chip length for long option labels (see Decisions).
   - Publish with `publish_files` (`mode: "patch"`) and verify with `read_file` +
     `design:verify`.
   - Give the user the page link. **Wait for their OK on the design before step 3.**
3. **Types**, in `src/data/summerPrograms.ts`:
   - add `ageMin?`, `ageMax?` and `lunchIncluded?: true` to `CampRow`, with doc comments in
     the style of L103–125;
   - add `BuilderLunch` and `BuilderLunchOption`, each field on its own line;
   - drop `lunch` from `BuilderRates`;
   - add `basis?: 'grade' | 'age'`, `ageAsOf?: string`, `lunch: BuilderLunch` and
     `registrationPer?: 'family' | 'camper'` to `ScheduleBuilder`.
4. **Engine**, in `src/lib/summerSchedule.ts`, per Decisions:
   - `BuilderCamp` gains optional `ageMin`/`ageMax`/`lunchIncluded`, and `gradeMin`/`gradeMax`
     become optional;
   - `builderCamps(catalog, basis = 'grade')` requires grade fields only for `'grade'`;
   - `BuilderContext` gains `basis` and `lunch`;
   - `Plan.age`; `emptyPlan(grade = null, age = null)`;
   - the age conflict and the age filter in `campsIn`, with a row lacking age fields never
     filtered and never flagged in an age school;
   - rename to `hiddenByCamper`;
   - the lunch rule from `ctx.lunch.included`, plus per-camp `lunchIncluded`;
   - `WeekCare.lunch` as an option id, `setLunch`, `setLunchAll`, and `CareKey` narrowed;
   - `lunchAlreadyIncluded` carries `price`; `twoHalfDays` only under `fullDayOrHalves`.

   Update the header comment (it says the rules are Providence Day's).
5. **Providence Day data:** in `src/data/summer/providence-day.ts` L3574, replace `lunch: 80`
   in `rates` with a `lunch` block (`included: 'fullDayOrHalves'`, options `[{ id: 'lunch',
   price: 80 }]`). No other change.
6. **Extractor and localizer:**
   - add `basis`, `ageAsOf`, `included` and `registrationPer` to `SKIP_KEYS` in
     `scripts/i18n_fields.mjs`, each with a reason naming this plan (`ageMin`, `ageMax`,
     `price` and `id` are numbers or already skipped: confirm `classifyField` skips them);
   - add `ageAsOf` to `NO_TRANSFORM_KEY` in `src/lib/localizeData.ts` L129, or the fa/ar date
     crash from #606 repeats.
7. **Unit tests**, in `scripts/summer_schedule.test.mjs` and the fixture file:
   - Fixture: move `RATES.lunch` into a `LUNCH` export (`fullDayOrHalves`, one option
     `{ id: 'lunch', price: 75 }`) and pass it in `ctx`.
   - Change test 7's inputs from `lunch: true` to `lunch: 'lunch'`. **Every expected number in
     tests 1–14 stays as it is.**
   - Add fixtures:
     - `AGE_CATALOG`: invented names, ages 4–14, two grade-listed rows ("Rising K",
       "Rising 12th") and one camp with `lunchIncluded`;
     - `AGE_SEASON`: may reuse `SEASON`;
     - `AGE_LUNCH`: `never`, options `lunchcare` $25 and `lunchservice` $35;
     - `AGE_AS_OF`.
   - New tests:
     - (a) the age filter hides out-of-range camps but keeps a picked one;
     - (b) the age conflict;
     - (c) a grade-listed row is never hidden or flagged at any age;
     - (d) the `never` rule charges the chosen option on a full day and on AM + PM;
     - (e) choosing the second option replaces the first, and the week charges $35, not $60;
     - (f) `setLunchAll` sets, then clears;
     - (g) a `lunchIncluded` camp makes lunch included under both rules, with the note
       carrying the chosen price;
     - (h) `twoHalfDays` appears only under `fullDayOrHalves`;
     - (i) **the Providence Day baseline**: every plan in `pd_builder_baseline.json`, run
       through the new engine on live `providence-day.ts`, gives byte-identical totals.
   - New check tests: spawn `node scripts/check_summer_builder.mjs --dir <fixture dir>` on a
     clean age fixture module in `scripts/fixtures/summer_builder_check/` (exit 0), then on
     temp copies corrupted one way each (exit 1, asserting the specific message):
     - an age label disagreeing with `ageMin`/`ageMax`;
     - a two-range label;
     - a no-age row without `Rising `;
     - `ageAsOf` on a grade school;
     - a lunch option id missing from the Cost Planner;
     - an option price differing from its add-on.
8. **`check:summerbuilder`**, in `scripts/check_summer_builder.mjs`:
   - `--dir`;
   - per `basis`: grade rows as today, or the age rules from Decisions;
   - `ageAsOf` ISO and only on age schools;
   - the lunch options by id (at least one; each id an add-on; equal prices);
   - `registrationPer` in `family|camper`;
   - drop the old `['lunch','lunch']` rate pair;
   - update the header comment.
9. **The card**, in `src/components/SummerScheduleBuilder.tsx`, to the approved design:
   - pass `basis` and `lunch` into `ctx`;
   - the camper chip row renders ages for an age school (range computed from the rows), with
     the as-of line under it;
   - the picker table header uses `tables.ages` for an age school; a grade-listed row shows its
     `gradeLabel`, as all rows do;
   - `issueText` handles `age`;
   - the count line uses `countLineAge` / `countHiddenAge`;
   - bulk lunch: one button per option via `bulkLunchOption` (except the one-option
     `fullDayOrHalves` case, which keeps `bulkLunch`), calling `setLunchAll`;
   - per-week lunch chips: one per option, mutually exclusive, calling `setLunch` (one-option
     PD keeps the single `lunch` chip);
   - `note_lunchAlreadyIncluded` takes the Issue's `price`;
   - the print sheet: `sheetCamperAge`, `sheetLunchOption` and `sheetRegistrationCamper`;
   - the focus keys (`data-fk`) for new controls follow the existing pattern, so focus stays on
     the control used.
10. **English chrome**, added to `src/locales/en.json` under `summerPrograms.builder`:
    - `camperAge`: "Camper’s age"
    - `ageAsOf`: "Age on {{date}}"
    - `ageAsOfNotStated`: "The school does not say which date age is counted on."
    - `countLineAge_one` / `_other`: "{{count}} camp(s) in Session {{n}} ({{dates}}) fit(s) age {{age}}"
    - `countHiddenAge_one` / `_other`: "{{count}} outside that age hidden"
    - `conflict_age`: "{{camp}} is for ages {{ages}}. Your camper is {{age}}."
    - `bulkLunchOption`: "{{label}} {{hours}} · {{price}}"
    - `sheetCamperAge`: "Camper age {{age}}"
    - `sheetLunchOption`: "{{label}} {{hours}} · {{price}}"
    - `sheetRegistrationCamper`: "Registration fee (once per camper, per season)"
    - `noMatchAge`: "No camps match. Try another category, clear the search, or set the age to Any."
      (added by review pass 1, #1; Phase 2 translates it with the rest)

    Use the design's final wording where it differs. Use i18next plurals, never a hand-rolled
    `s`. Keep the plain-language hook green.
11. **Dev harness:**
    - `src/dev/SummerBuilderHarness.tsx` and the `import.meta.env.DEV` dynamic import in
      `src/main.tsx`, rendering the fixture programs from step 7 (each a full `SummerProgram`
      with `catalog`, `costPlanner` and `scheduleBuilder`);
    - a one-line comment at the mount saying it never ships;
    - after `npm run build`, `grep -r "<a fixture camp name>" dist/` must find nothing.
12. **`audit:summerbuilder --fixture`**, in `scripts/audit_summer_builder.mjs`: a mode that
    targets `--base http://localhost:5173/__dev/summer-builder/?fixture=age`. It asserts:
    - age chips are present, with the as-of line;
    - choosing an age hides an out-of-range camp and never a grade-listed one;
    - an age clash shows the Conflict tag;
    - choosing Lunch Service after Lunch Care leaves one chosen, and the week total equals the
      engine's;
    - the summary total equals `summary()`;
    - print gives one Letter page in light and dark.

    The default (Providence Day, `vite preview`) mode is unchanged.
13. **Docs:**
    - `npm run schema` (regenerates `DATA-SCHEMA.md` for the new types).
    - `.claude/docs/design-sync.md`: the new page's row in the file table, its capture command
      under *Capture commands*, and the Card coverage row
      `the-summer-schedule-builder` if its count changes.
    - `.claude/skills/summer-schedule-builder/SKILL.md`: step 4 rows 3 and 5 become "fits, by
      data" with the fields named (`basis`, `ageMin/ageMax`, a `Rising ` grade-listed row,
      `ageAsOf`, `lunch.included`, `lunch.options`, `CampRow.lunchIncluded`), and
      `registrationPer` is added to row 6. Steps 3 and 7 name the new fields.
    - `.claude/SKILLS.md` entry (updated date).
    - `.claude/docs/skills-guide.html`, republished to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>
      with `edit_version` (procedure in SKILLS.md *Maintaining this index*).
    - CLAUDE.md's *Summer Schedule Builder card* paragraph: the engine's school rules are now
      data (basis, lunch rule and options, registration basis), and a school that differs in
      another way still needs an engine change.
14. **Re-capture** (`.claude/docs/design-sync.md`), with `npm run build && npx vite preview`
    and `npm run dev`:
    - capture the dev harness with
      `design:capture -- --base http://localhost:5173 --page '/__dev/summer-builder/?fixture=age' --name 'Summer Schedule Builder Card - Ages and Lunch Options' …`,
      replacing the designed mock;
    - re-capture `Summer Schedule Builder Card` (Providence Day) from preview with its existing
      command, and publish it only if it differs;
    - `publish_files` → `read_file` → `design:verify` (every file ✓);
    - fallback per Decisions if the dev capture is unusable.
15. **Commit Phase 1** on `feat/builder-ages-lunch` (explicit paths, never `git add -A`) and
    open the PR. `/implement` runs its adversarial review here.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Nothing below
runs until they confirm the English wording and the fixture card in the browser.

### Phase 2 — Every other locale

UI chrome only, so the `src/locales/*.json` catalogs per `TRANSLATED`: `es bn ht te fr fa it
hi ar`. No research prose changes, so the overlay layer and `PROSE_TRANSLATED` are untouched.
If the design added `PlannerAddon.chip` (Decisions), it would be research prose, but no
school's data sets it in this plan, so there is still nothing to splice.

1. **Translate the new keys** from step 10 into each of the nine catalogs, insert-only, beside
   the existing `summerPrograms.builder` keys and using each locale's shipped builder glossary
   (the "rising grade" and "Lunch" terms, care names).
   - **Arabic** carries all six CLDR plural forms for `countLineAge` and `countHiddenAge`,
     with its dual absorbing the numeral (as in #606).
   - **Kreyòl dates** in `ageAsOf` come from `HT_MONTHS` via `longDate`; confirm in step 2.
2. **Browser check in two locales** (es and hi, per the standing spot-check pair) plus ar,
   with `audit:summerbuilder -- --fixture --lang es,hi,ar` against the dev server and the
   default Providence Day mode `--lang es,hi,ar` against preview. Also
   `audit:daterender -- --lang ht` if the scope reaches the harness (it is dev-only, so check
   the `ageAsOf` line by hand in `ht` and `ar` on the harness).
3. **Commit Phase 2**, flip `.claude/plans/INDEX.md`, merge.

## Files touched

| File | Change |
|---|---|
| `src/data/summerPrograms.ts` | edit — `CampRow` age and lunch fields; `BuilderLunch`, `BuilderLunchOption`; `ScheduleBuilder` basis, ageAsOf, lunch, registrationPer; `BuilderRates.lunch` removed |
| `src/lib/summerSchedule.ts` | edit — age basis, lunch rule and options from data, `setLunch`/`setLunchAll`, `hiddenByCamper` |
| `src/components/SummerScheduleBuilder.tsx` | edit — age chips and as-of line, Ages column, age clash, lunch option controls, print lines |
| `src/data/summer/providence-day.ts` | edit — `rates.lunch` → `lunch` block (no text change) |
| `src/lib/localizeData.ts` | edit — `ageAsOf` in `NO_TRANSFORM_KEY` |
| `scripts/i18n_fields.mjs` | edit — `SKIP_KEYS` for `basis`, `ageAsOf`, `included`, `registrationPer` |
| `scripts/check_summer_builder.mjs` | edit — `--dir`, age rules, lunch options by id, registrationPer |
| `scripts/summer_schedule.test.mjs` | edit — lunch inputs, new engine and check tests, PD baseline test |
| `scripts/fixtures/summer_schedule_fixture.mjs` | edit — `LUNCH`, age fixtures, harness programs |
| `scripts/fixtures/pd_builder_baseline.json` | new — PD totals captured before the change |
| `scripts/fixtures/summer_builder_check/*.ts` | new — clean age-school module for the check's tests |
| `scripts/audit_summer_builder.mjs` | edit — `--fixture` mode |
| `src/dev/SummerBuilderHarness.tsx` | new — dev-only harness page |
| `src/main.tsx` | edit — DEV-only dynamic import of the harness |
| `src/locales/en.json` | edit — new builder keys (Phase 1) |
| `src/locales/{es,bn,ht,te,fr,fa,it,hi,ar}.json` | edit — same keys (Phase 2) |
| `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `.claude/docs/design-sync.md` | edit — new page row, capture command |
| `.claude/skills/summer-schedule-builder/SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` | edit — shape table rows 3, 5 and 6 now data (+ artifact republish) |
| `CLAUDE.md` | edit — Summer Schedule Builder paragraph |
| design project `61c27c59…` | new page + compat.json entry; PD card file only if changed |

## Verification

### Phase 1 — English

- [ ] `npm run test:summerbuilder`: every test passes, including the **Providence Day
      baseline** (byte-identical totals) and the check's negative tests (each fails for its
      own message).
- [ ] `npm run check:summerbuilder`: 1 school (Providence Day), all consistent.
- [ ] `npx tsc -b`: clean (trust `-b`, not `--noEmit`).
- [ ] `npm run check:consistency`, `npm run check:matrices`, `npm run check:schema` (after
      `npm run schema`), `npm run check:flags`, `npm run check:spelling`: pass.
- [ ] `npm run build`: succeeds. `check:live` should not move, since no research prose changed;
      if it does, find out why before going on.
- [ ] `grep -r` for a harness fixture camp name in `dist/` finds nothing.
- [ ] `npx vite preview` + `npm run audit:summerbuilder` (Providence Day, en and ar): passes
      unchanged.
- [ ] `npm run dev` + `npm run audit:summerbuilder -- --fixture --base http://localhost:5173`:
      passes.
- [ ] `npm run audit:mobile` and `npm run audit:cardlink -- --headless --only providence-day`:
      scoped by default; a component change widens them to the full sweep by themselves.
      Log each to a file, never through `tail`.
- [ ] By eye in a browser: Providence Day's card is unchanged (grade chips, one Lunch chip,
      "(half-day campers)"). On the harness: age chips, the as-of line, grade-listed rows
      under any age, the two lunch options, the print preview on one page, light and dark.
- [ ] The design project's new page matches the harness capture (`design:verify` ✓).

### Phase 2 — Locales

- [ ] `npm run check:chrome`: no key missing everywhere. It is not a new-key gate (memory),
      so confirm by script that each new key exists in all ten catalogs.
- [ ] `npm run check:runtime`, `npm run check:dates`, `npm run check:moneytext`: pass.
- [ ] `audit:summerbuilder -- --fixture --lang es,hi,ar` (dev) and
      `audit:summerbuilder -- --lang es,hi,ar` (preview): pass.
- [ ] By hand on the harness: the `ageAsOf` line in `ht` (HT_MONTHS form) and `ar` (no
      Invalid Date; isolates correct).

## Risks

| Risk | Mitigation |
|---|---|
| Providence Day's totals drift silently through the lunch-state reshape | The baseline JSON is captured **before** the engine changes (step 1) and asserted byte-identical (test i) |
| `ageAsOf` breaks fa/ar the way `dates` did in #606 | `NO_TRANSFORM_KEY` entry (step 6); hand check in ar (Phase 2) |
| New enum fields extracted as prose, so `check:live` or the overlays move | `SKIP_KEYS` entries (step 6); `check:live` must not move in the Phase 1 build |
| The dev harness leaks into production | DEV-only dynamic import; `dist/` grep in Verification |
| Dev-server capture styles differ from preview | Fallback in Decisions: keep the designed page, mark it ahead, and Cannon's plan captures it |
| Long lunch option labels overflow chips at 320 px | Settled at the design step; `audit:mobile` |

## Open questions

- **Does Cannon charge lunch to all-day campers?** This decides whether Cannon's `included`
  is `'never'` or something else. Owner: Cannon's later builder plan (brochure 2026 p. 77).
  **Default here:** build the two rules above. If Cannon needs a third, that plan adds it.
- **Cannon's age-as-of date:** not found yet. **Default:** the `ageAsOfNotStated` line covers
  it until Cannon's plan finds one.

## Implementation notes

### Progress 2026-12-20 (Phase 1, steps 1–2)

- **Step 1 done** (`34a7a9a8`): `scripts/fixtures/pd_builder_baseline.json`, twelve plans
  over Providence Day's live 2027 data, captured under the pre-change engine (main at
  `61393d1a`). Plans are chosen from the data by rule (full day, AM + PM, single halves, a
  multi-week run, every care mix, lunch charged and included, an overlap, gaps, a grade
  clash). Stored per plan: the summer totals plus each booked week's costs, `lunchIncluded`
  and its issue *kinds* (not whole issues, since `lunchAlreadyIncluded` gains `price`).
- **Step 2 designed**, artifact version `1797771203-f306`: new page
  `project/Summer Schedule Builder Card - Ages and Lunch Options.dc.html` (27,456 bytes) and
  its `compat.json` → `pages` entry (`report` unchanged), both `design:verify` ✓. Built by
  hand in the app's own classes (the PD capture opens empty, so it has no filled-state markup
  to copy), on an invented fixture: camper age 7, as-of line and its not-stated variant, an
  Ages column with two `Rising …` rows shown at age 7, an age clash, the bulk row and week
  chips for two lunch options, a `lunchIncluded` camp, the summary, and the printed plan
  (camper age, lunch option line, per-camper registration). The page's own `<style>` copies
  the app's print rules under `.ds-print-frame` so the sheet shows on screen there only.
  - **Chip length settled: no `PlannerAddon.chip`.** Chips print the add-on's full label
    ("Lunch Care (bring your own)") and wrap cleanly at 360 px; no new data field.
  - The as-of line reuses `.as-note text-muted`, so it needs no new CSS.
- **Design approved by the user 2026-12-20** ("everything looks great"). They asked whether
  the top chip should read "14+"; answered no: the chips run to the oldest age any camp takes
  (Cannon's catalog reaches 17, Latin's 18), and a "+" chip would list camps that stop below
  the camper's age. The fixture gained a 13–17 camp so its chips reach 17, like Cannon.
- Noticed, not changed: `compat.json` → `pages` lists the *archived* pre-schedulebuilder
  mock under the title "Summer Schedule Builder Card", and not the live capture
  `Summer Schedule Builder Card.dc.html` (a #606 slip). Out of this plan's scope; raised
  with the user, who asked for it after the merge: the live card was added to the page list on
  2026-12-20 (artifact version `1797774948-24c1`, verified), the archive entry kept.

### Build 2026-12-20 (Phase 1, steps 3–14)

Built as planned, commit `e62ea3db` plus docs. Deviations and additions, each small:

- **`basis` was already a `SKIP_KEYS` entry** (After School's billing period). A second entry
  would have silently replaced the first in the `Map`, so the existing reason was extended
  instead. `ageAsOf`, `included` and `registrationPer` are new entries; `id`, `ageMin`,
  `ageMax` and `price` were already skipped or are numbers.
- **`scripts/fixtures/summer_schedule_fixture.d.mts`** (new, not in *Files touched*): the
  harness imports the `.mjs` fixture, and `tsc -b` needs its two program exports typed.
- **The harness has a `&demo=1` switch** (not in the plan): after mount it clicks the card into
  the approved design's state (an age clash at 7, Lunch Service and Lunch Care chosen, a camp
  with lunch in its price), because `design:capture` cannot click and an empty capture would
  not show what the design shows. It lives only in the dev-only harness; the card is unchanged.
- **`audit:summerbuilder`'s default mode needed `lunch` in its engine context**, or it would
  crash on the new engine. That one line is the only change to the default mode.
- **The fixture camp names were checked against the app** before use; "Art Explorers", "Little
  Chefs" and "Kindergarten Readiness" already appear in `src/`, so the fixture uses
  "Paintbrush Explorers", "Mini Chefs Kitchen" and "Ready for Kindergarten". The `dist/` grep
  for the fixture names finds nothing. "lunchservice" does appear in `dist/`: it is Cannon's
  existing Cost Planner add-on, not the fixture.
- **`ageAsOf` renders through `longDate()` on a local-noon `Date`**, so no time zone moves the
  day.
- **Design re-capture:** the dev-harness capture styled correctly, so the fallback was not
  needed. The designed page was replaced by it (`e62ea3db`, 21,100 bytes, verified), then
  re-captured at `b3df3451` (21,104 bytes, verified) after review pass 1 changed the clash range. The
  printed plan is not in the capture (it exists only on paper); `audit:summerbuilder --fixture`
  checks it. Providence Day's card re-captured at `e62ea3db` matched its file but for the
  commit line, so it was not republished. `As Built - Index.md` in the project gained the row.
  `design_capture.mjs` opens a visible Chrome window unless given `--headless`; two headed PD
  captures were closed mid-load, and the recorded command now passes `--headless`.
- **Skills:** the shape table, field table, step 3 and step 7 of
  `/summer-schedule-builder`, its `SKILLS.md` entry and the Skills Guide (source and artifact,
  version `1797772209-520c`) updated together.

**Verification (Phase 1):** `test:summerbuilder` 32/32, including the Providence Day baseline
(12 plans byte-identical; the same comparison flags 5 of 12 with lunch at $81) and the check's
negative tests; `check:summerbuilder` (Providence Day 194 rows; fixture 10 rows); `tsc -b`;
`npm run build` exit 0 with every chained check, `check:live` unmoved ("all 9 prose locales
resolve"); `audit:summerbuilder` en, ar 62/62 on preview; `audit:summerbuilder --fixture` en,
ar 36/36 on the dev server; `audit:mobile` (widened itself to the full sweep: component change)
no overflow; `audit:cardlink --headless --only providence-day` 86/86; the plain-language check
on `en.json` clean.

### Adversarial review 2026-12-20

Commit reviewed: `30446074`. Four passes, every confirmed finding fixed at the developer's pick.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 (the whole Phase 1) | 5 | 5 | 0 | 5 | 0 |
| 2 (the pass-1 fixes, `30446074..4e495a77`) | 4 | 4 | 0 | 4 | 0 |
| 3 (the pass-2 fixes, `4e495a77..a351a7d6`) | 1 | 1 | 0 | 1 | 0 |
| 4 (the pass-3 fix, `a351a7d6..5acaf5ec`) | 0 | 0 | 0 | 0 | 0 |

- **Pass 1 #1 (R1), must-fix: fixed.** An age school's empty picker said "set the grade to Any"; new key `noMatchAge` ("…set the age to Any.").
- **Pass 1 #2 (R2), should-fix: fixed.** The age clash filled `{{ages}}` with the printed label, so "Ages 8–12" would read "is for ages Ages 8–12"; it now uses the Issue's own `min`–`max`.
- **Pass 1 #3 (R3), should-fix: fixed.** The skill's description, step-4 intro, step-5 coverage line and GO rule still assumed grades only.
- **Pass 1 #4 (R4), minor: fixed.** `check:summerbuilder` now fails when `basis: 'age'` disagrees with `catalog.agesNotGrades` (Cannon's Catalog heads its column "Grades" today, so its builder plan must set the switch); negative test added.
- **Pass 1 #5 (R5), minor: fixed.** The `ageAsOf` guard passed `2026-02-30`; it now round-trips through `toISOString()`; negative test added.
- **Pass 2 #1 (R1), must-fix: fixed.** The design project's capture still showed "ages 9-12"; re-captured at `b3df3451` and verified.
- **Pass 2 #2 (R2), minor: fixed.** `noMatchAge` added to step 10's key list, so Phase 2 translates it.
- **Pass 2 #3 (R3), minor: fixed.** The skill's step-3 lead said "rising grades" only.
- **Pass 2 #4 (R4), minor: fixed.** `agesNotGrades` named in the skill's field table, its step-3 ages bullet and the check's header comment.
- **Pass 3 #1 (R1), minor: fixed.** The skill's step-7 `/plan` brief now names `agesNotGrades` with `basis: 'age'`.

Fixed, not re-reviewed: none (pass 4 reviewed the only pass-3 fix). Open: none.
After pass 1's fixes `npm run build` passed again and the pages were re-dumped; passes 2–4 touched no `src/`.

Fixed, not re-reviewed (after pass 4, at the user's question "do we need to update the skill?"):
the skill's step 2 now asks for every lunch option, any camp whose price includes lunch, and
whether camps are listed by age or grade with the date age is counted on. Text only, in the
skill's research checklist.

### Phase 2 2026-12-20 (same window, at the user's "proceed")

The English was approved ("English looks great"). The eleven step-10 keys, `noMatchAge`
included, went into all nine catalogs insert-only (a script asserted that no existing key or
value moved). Arabic carries all six plural forms of `countLineAge` and `countHiddenAge`, its
`_one`/`_two` absorbing the numeral as `countLineGrade` does. Each locale reuses its shipped
builder terms (es "campista", fr "participant"/"stage", it "turno", ar "المشارك"/"مخيم").
The lunch-option templates `bulkLunchOption` and `sheetLunchOption` are the bare
`{{label}} {{hours}} · {{price}}` in every locale, since the label is the school's add-on.

Two changes beyond the plan, both found on the rendered pages, both **fixed, not re-reviewed**
(after the four-pass cap):

- **`ageAny`**, a new key (English "Any"): an age school's "Any" chip had reused `gradeAny`,
  which Arabic renders "أي صف" ("any grade"). The chip now reads `ageAny` ("أي عمر" in Arabic;
  every other locale's value equals its `gradeAny`). English is unchanged on screen.
- **`longDate()` writes the first of the month as an ordinal in French and Italian**
  ("Âge au 1er août 2026", "Età al 1º agosto 2026"), the house form in
  `src/data/overlays/NOTES.md`; Intl printed a bare "1". It also reaches the printed plan's
  "Printed …" line on the 1st. Kreyòl already printed `1ye`.

Farsi shows the as-of date in the Persian calendar ("10 مرداد 1405"), as the builder's session
dates already do there; left as shipped.

**Verification (Phase 2):** every new key, with its placeholders, in all ten catalogs (script);
`check:chrome`, `check:runtime`, `check:dates`, `check:moneytext` pass; `tsc -b`; `npm run
build` exit 0 (`check:live` unmoved); `audit:summerbuilder --fixture --lang es,hi,ar` 51/51 on
the dev server; `audit:summerbuilder --lang es,hi,ar` 93/93 on the build; by hand on the
harness in ht ("Laj nan dat 1ye out 2026"), ar ("العمر في 1 أغسطس 2026", isolated, no
Invalid Date), fa and fr, with no page errors. Not run: full `audit:daterender` and
`audit:mobile` sweeps, since the `format.ts` change reaches only day-1 dates in fr/it on the
age-as-of line (no live school) and the print sheet; `check:digits` and `i18n:leaks`, which
cover translated research prose, none of which changed.
