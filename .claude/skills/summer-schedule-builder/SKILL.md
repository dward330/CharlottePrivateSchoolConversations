---
name: summer-schedule-builder
description: >
  Add the Summer Programs area's third card, The Summer Schedule Builder, to another school.
  Asks which school if not given and refuses a school that is not in the app, has no Summer
  Programs Catalog and Cost Planner, or already has the builder. Reads the school's own LIVE
  summer pages and its camp brochure in Claude in Chrome (the coming summer's, or the newest
  season the school has published if that is no more than two years old), checks that the school's
  summer fits the builder's shape (week-long sessions, one price per camp row, rising grades or
  ages, weekly Before/After Care, lunch options under a rule, one registration fee), scores how much of the full
  priced catalog it could fill with the builder fields (sessions, hours, grades or ages, price), and
  says plainly GO / NO-GO. On a GO it writes the transcription record to source-material and
  hands /plan a two-phase brief. Use when the user types /summer-schedule-builder, or asks to
  "add the schedule builder for <school>", "turn on the Summer Schedule Builder for
  <school>", "which schools could get the schedule builder". Providence Day (plan
  schedulebuilder, PR #606) is the shipped model. This skill writes ONLY source-material and
  the plan (via /plan), never app code.
---

# /summer-schedule-builder — from a school name to a Schedule Builder plan

The repeatable version of what built Providence Day's card (plan
[`schedulebuilder`](../../plans/schedulebuilder.md), PR #606, shipped 2026-12-20). The flow is
**school → gate → live pages + brochure → shape fit → coverage score → GO / NO-GO →
source-material → `/plan` → `/implement`**.

The card is data-driven. `SummerScheduleBuilder.tsx` and the pure engine
`src/lib/summerSchedule.ts` read only data, and a school's card turns on when its module has
`catalog`, `costPlanner` **and** `scheduleBuilder` (`hasScheduleBuilder()` in
`src/data/summerPrograms.ts`). So a school whose summer fits the shape needs **data, not
component changes**. A school that does not fit needs an engine change, and the skill says so
rather than bending the school's data to fit (step 4).

Read the plan document before the first run. Its *Decisions* and *Implementation notes* are
the reasoning behind every rule below, and its Phase 2 notes hold the translation traps.

## What the card needs, field by field

| Layer | What | Held equal by |
|---|---|---|
| `catalog.camps[]` | **every** priced camp row in the school's current brochure, never a sample (the builder and the Catalog are one list, so they cannot disagree) | `check:consistency` R3 (intro count vs rows) |
| each row, display fields | `name`, `desc`, `category`, `categoryLabel`, `grades`, `gradeLabel`, `dayLabel`, `price`, `hours`, `weeks` | what a parent matches against the brochure |
| each row, builder fields | `amount` (USD number behind `price`), `gradeMin`/`gradeMax` (TK or JK = −1, K = 0) in a grade school **or** `ageMin`/`ageMax` in an age school (none on a row the school lists by grade, whose label starts `Rising `), `offerings: [{ session, start, end }]` (24-hour numbers, 8.5 = 8:30), and where true `run` (multi-week, billed once in `run[0]`), `girlsOnly`, `boysOnly` (set exactly when the name carries `(G)`/`(B)` **or** the grade label ends in ` girls`/` boys`, any case, plan `charlottechristianschedulebuilder`), `audition`, `lunchIncluded` (the camp's own price includes lunch), `priceAtVendor` (an outside company prices the camp: no `amount`, `price` keeps the school's words such as "See Website", and the picker lists the row but never adds it; Charlotte Latin's Nike Tennis, plan `charlottelatinschedulebuilder`). An age may be a half year (`3.5–4.5y` is 3.5 and 4.5; the chips add each half-year bound) | `check:summerbuilder`, row by row, against the display fields (an age label must parse to exactly `ageMin`–`ageMax`, half years and the stray-space form `4 –7y` included; a grade label's ` girls`/` boys` suffix is stripped before its range parses; no `amount` only with `priceAtVendor`, whose `price` is never a `$` figure) |
| `scheduleBuilder.season` | `year` and every session's **explicit camp days** (`'YYYY-MM-DD'`), never "N days, Friday off" | `check:summerbuilder` (one Mon–Fri week, ascending, no weekend, in `year`) |
| `scheduleBuilder.preKLabel` | `'TK'` (default) or `'JK'`: what the school calls grade −1. Only the card's label changes (the chip and the long form, "JK (junior kindergarten)"); labels must print the school's own word (Charlotte Christian: `'JK'`) | `check:summerbuilder` (a `JK` label parses only under `'JK'`, a `TK` label only under `'TK'`) |
| `scheduleBuilder.basis`, `ageAsOf` | `'grade'` (default) or `'age'`; for an age school, the date age is counted on (`'YYYY-MM-DD'`) **only if the school publishes one**, else absent and the card says it is not stated. An age school also sets the Catalog's `catalog.agesNotGrades: true`, so both cards head the column "Ages" | `check:summerbuilder` (`ageAsOf` a real ISO date, age schools only; `basis: 'age'` exactly when `catalog.agesNotGrades`) |
| `scheduleBuilder.rates` | `beforeCare`, `afterCare`, `registration` as numbers, and `completeCare` **only when the school publishes a combined rate**. Absent (Charlotte Christian), both blocks cost Before + After, no Complete Care note shows, and the printed plan lists each block with its own price. **After Care in tiers** that end at different hours (Charlotte Latin: to 4:30 $95, to 5:30 $160): `afterTiers: [{ id, price, end }]`, shortest first, each `id` a Cost Planner add-on; `afterCare` is then the last tier's price and `hours.careClose` its `end`. With tiers, `completeCareWith` names the one tier the combined rate covers (Latin's Super Care $210 is Before + to 5:30; Before + to 4:30 is the two prices added) | `check:summerbuilder`: equal to the Cost Planner's `before`/`after` add-ons (with tiers, each tier's add-on instead of `after`) and its registration fee, and a `$completeCare` in its fee notes when set; tiers ascend by `end`, each after `campEnd`; `completeCareWith` names a tier |
| `scheduleBuilder.careBundleName` | the school's own name for the combined rate ("Super Care"); the note, the bulk line and the printed plan say it in place of "Complete Care". Only with `completeCare` (plan `charlottelatinschedulebuilder`) | `check:summerbuilder` |
| `scheduleBuilder.lunch` | `included`: `'fullDayOrHalves'` (free with a full-day camp or a morning + an afternoon camp, Providence Day), `'never'`, `'bridgeCare'` (no lunch sold; a morning + an afternoon camp in one session gets the lunch hour as free supervision with a packed lunch, shown as a "Lunch/Bridge Care: free" chip, a note and a print line; Charlotte Christian), or `'onCampus'` (sold, never included, and offered only in a week whose camps cover lunch, a full day or a morning + an afternoon; a lone half-day week shows "Lunch is sold only with a full day." instead of the button; a camp's own `lunchIncluded` still wins; Charlotte Latin); `options: [{ id, price }]`, alternatives (one a week), each `id` a Cost Planner add-on whose label the card shows, and **empty** under `'bridgeCare'` | `check:summerbuilder`: at least one option under every rule but `'bridgeCare'`, and none under it, each id an add-on, each price equal to it |
| `scheduleBuilder.registrationPer` | `'family'` (default), `'camper'`, or `'unstated'` when the school does not say who pays (Cannon); it only words the printed registration line, and `'unstated'` claims neither ("once per season") | `check:summerbuilder` |
| `scheduleBuilder.registrationRise` | `{ afterDate: 'YYYY-MM-DD', amount }` when the fee rises after a date (Charlotte Christian: $35, then $45 after May 18). The totals count `rates.registration`; the card and the printed plan print "Rises to $45 after May 18" under the fee line | `check:summerbuilder`: a real date in `season.year` before the first camp day, an amount above the base fee, and a Cost Planner fee note naming it |
| `scheduleBuilder.hours` | `careOpen < campStart < lunchStart < lunchEnd < campEnd < careClose` | `check:summerbuilder` |
| prose | `headline`, `subhead`, `aside`, `fees` (the "How this is priced" notes), `flags`, `sources`, optional `compactPrefixes` (the school's own name prefixes stripped in week blocks, PD: `IDEAS: `, `CK's `) | the plain-language hook; Phase 2 translates them |

## Hard constraints

- **This skill writes no app code.** Its outputs are the transcription record under
  `source-material/summer-programs/<slug>/` and a `/plan` handoff. It edits no component,
  engine, check, locale or overlay.
- **Only the school's own pages and documents are evidence**: its summer site, its session or
  camp pages, its brochures and camp planner PDFs. A third-party camp listing is not.
- **Build on the coming summer if it is posted, else on the newest season, up to two years
  old** (user, 2026-12-20). The current season is the coming summer: in December 2026 that
  is 2027. If its brochure is posted, build on it and refresh the whole summer area to it
  (Providence Day moved 2026 → 2027 in Part A of the plan). If it is not posted yet, build on
  the newest season the school has published, as long as it is **no more than two summers
  before the current one**: with 2027 current, 2026 or 2025 qualifies and 2024 does not. An
  older season is a lead, never the build. A season the school has since taken down still
  counts through the record already in `source-material/`, which was read from the school's
  own pages at the time; the new record says so.
- **A builder on a past season says so, everywhere a parent reads it.** The subhead and a
  `stale` flag name the season and say the school has not posted the next one. The Catalog
  and the Cost Planner are on the same season, so the three cards agree. When the new
  season's brochure is posted, a re-run of this skill is a refresh to it (step 1).
- **Ask before downloading a PDF**, naming the file, its URL and its size. The permission is
  per session. Read every downloaded file yourself before relying on it. PDFs stay gitignored
  beside the record, named `<School> - Summer Programs - <Year> Camp Brochure.pdf` so the
  ingest titles them cleanly.
- **Live page beats PDF, unless the user says otherwise for that school.** At Providence Day
  the user approved the brochure over the live session pages (review pass 1, 2026-12-20),
  because the live pages contradicted themselves and the brochure's prices fit only its own
  sessions. That exception is Providence Day's. For a new school, a disagreement between the
  two goes to the user, with both values and both URLs.
- **Counts come from a script over the transcription, never by hand**: rows, distinct names,
  offerings, NEW rows, price points, tier counts.
- **No student is named** (CLAUDE.md student-name standard). A brochure photo caption or
  testimonial name is withheld.
- **No deploy.**

## Step 1 — Which school, and the gate

If the user did not name a school, ask. Then survey every school with a throwaway script in
the scratchpad that imports each `src/data/summer/<slug>.ts` (they import only types, so
plain Node runs them) and prints catalog rows, priced rows, rows with `weeks`, and whether the
school has `costPlanner` and `scheduleBuilder`. **Stop** when the school:

- is not in `src/data/schools.json` (run `/add-school` first);
- has no `catalog` or no `costPlanner` (the builder reads both; build those first, as
  ordinary Summer Programs work);
- already has `scheduleBuilder` (this is then a refresh, not this skill: re-run the source
  check and hand `/plan` a data refresh).

Survey on 2026-12-20, for orientation only (re-run it; data moves; "priced" means the
`price` holds a dollar figure, not that the builder fields exist). With a planner and a
priced, session-tagged catalog: Trinity Episcopal 83/83,
Cannon 76/76, Carmel Christian 36/36, Charlotte Latin 65 of 66 priced, Charlotte Prep 16
priced with 15 session-tagged, Gaston Day 14 of 27 priced. Thin: Charlotte Country Day prices
2 of 72 rows, Covenant Day tags no sessions. No planner: Charlotte Catholic, Hickory Grove.
Every catalog other than Providence Day's may be a sample, so step 3 still transcribes the
full brochure. Since then Cannon (plan `cannonschedulebuilder`), Charlotte Christian (plan
`charlottechristianschedulebuilder`, its 2027 slate, 116 rows) and Charlotte Latin (plan
`charlottelatinschedulebuilder`, its 2027 slate, 191 rows, ages) have the builder.

## Step 2 — Read the live pages and the brochure

**Use Claude in Chrome** (`mcp__claude-in-chrome__*`): most roster sites answer scripted
fetches with a Cloudflare challenge. If the extension is not connected, ask the user to turn
it on; do not fall back to WebFetch. Read `textContent`, since session and camp pages hide
content in tabs and pop-ups.

Read, and record every URL:

1. the summer home, dates & rates, parent info, dining/lunch and terms pages;
2. every session or week page (camp, block, grades, sometimes price);
3. the brochure and camp planner PDFs for the season the build uses (ask first, step above).
   Check first whether the coming summer's is posted; record where you looked if it is not.
   **A catalog may be posted on Issuu before the school's own site links it.** Charlotte
   Latin's 2027 catalog went up on Issuu on December 10, 2026 while its summer site still
   showed 2026, and the first run missed it. Check the school's Issuu publisher page and the
   "More from" list under its last catalog. An Issuu flipbook has **no text layer**: open its
   page images (`image.isu.pub/<id>/jpg/page_N.jpg`) in Chrome, enlarge them with CSS and
   read them as screenshots; the zoom action ignores scroll offsets.

From them, establish:

- **Sessions with every camp day.** Find each short week and *which* day it drops. At
  Providence Day 2027 two of the three four-day weeks were missing a **Monday** (May 31,
  July 5), not a Friday. The prototype's "the last day is off" rule was wrong, which is why
  sessions carry explicit dates.
- **Rates**: Before Care, After Care, a combined (Complete) Care rate, lunch, registration
  (per family? per season?), drop-in and late fees, and whether short weeks are pro-rated.
  PD publishes no four-day care rate, so short weeks use the full weekly rate, and a fee note
  says so.
- **The lunch rule, verbatim.** PD's: "Lunch is INCLUDED for campers registered for a full
  day-camp OR 2 half-day camps during the same Session"; only a single half-day camper pays.
  Also **every lunch option** with its price, and whether they are alternatives (Cannon sells
  Lunch Care, bring your own, and Lunch Service, a hot meal), and any camp whose own price
  includes lunch (Charlotte Latin's Camp Victor, 2026).
- **Ages or grades**: which one the school's camps are listed by, and, for ages, the date age
  is counted on if the school states one (Charlotte Latin: as of August 1). Never assume one.
- **Registration**: open date, online close time, payment terms, refund policy.
- **Every priced camp row**, as in step 3.

## Step 3 — Transcribe the full priced slate

Transcribe **every** priced row into the record's `## Camp Catalog` table: camp, category as
the school's own site files it, rising grades or ages, price, sessions, and the block per session
(Morning, Afternoon, Full Day, or the camp's own hours), plus (G)/(B), NEW, audition and any
multi-week run with its dates. What Providence Day taught:

- **One brochure row is one catalog row.** The same camp at two prices is two rows (Camp
  Spirit $450/$550). A camp offered morning **and** afternoon in the same session was printed
  as separate rows in 2027, so it is separate rows; `offerings` still allows two in one row
  if a brochure prints it that way.
- **A camp can run in a different block in a different session** ("Session 1 & 6; Afternoon
  … Session 6; Morning"). That is several offerings on one row, and `hours` prints the
  per-session form (`S1/S9: 1–4pm; S2: 9am–12pm`), exactly the form `check:summerbuilder`
  expects.
- **Session marks may not extract as text.** The 2026 brochure used Wingdings glyphs; 2027
  printed "AM", "PM", "FD". Assign each mark to a session by the x-coordinate of its centre
  (pdfplumber word boxes against the column centres), and **verify against a rendered page
  image**, row by row on at least two pages.
- **Multi-week camps hide in merged cells.** A filled cell spanning several session columns
  with **one** label is one multi-week camp (`run`, billed once); one label per column is
  separate weeks. Check each against its own page: Battle Bots read "$450 per week ($900
  total for both weeks)", one $900 row with `run: [4, 5]`.
- **NEW may be colour only.** PD's red names report black in the text layer; sample the
  name cell's pixels on a 200 dpi render.
- **Names can lose punctuation in extraction** ("CAMMP: Mathematics-and Coding Program").
  Use the site's own title and list each one under TO VERIFY.
- **Grades are rising grades**, written `TK` (or `JK` where the school says so, with
  `preKLabel: 'JK'`), `K` or digits with `-`, `–` or `,`. A school
  that publishes **ages** sets `basis: 'age'` and gives each age row `ageMin`/`ageMax`; its
  label may read `8-12`, `8–12`, `9 - 12y`, `Ages 8–12` or a single age (`12`, `12y`). A row
  it lists by grade keeps that label (`Rising 12th`), gets no age fields and shows at every
  age (never converted to an age range the school does not publish). A label with two ranges
  (`5-8 / 9-12`) is two brochure rows: split it. Record the date age is counted on
  (`ageAsOf`) only when the school states it. Set `catalog.agesNotGrades: true` too, so the
  Catalog heads its column "Ages" like the builder (the check fails otherwise).
- **Registration fee basis:** record whether the school says the fee is per family or per
  camper. When it does not say, the build uses `registrationPer: 'unstated'` and the printed
  plan claims neither (Cannon, plan `cannonschedulebuilder`); never infer one.
- **Single-sex flags come from `(G)`/`(B)` in the name or a ` girls`/` boys` grade label.**
  `check:summerbuilder` requires `girlsOnly` / `boysOnly` exactly when the printed name carries
  the mark or the grade label ends in it ("JK-3 girls", "1-5 Girls"; Charlotte Christian marks
  them only there). A school that writes "Girls …" in the name instead gets no flag (its name
  already says so), and names and labels are never edited to add or drop a mark.
  Check each such camp's own page: Cannon's "Boys Flag Football" is co-ed there.
- **One camp, one spelling, or the user decides.** The picker's `+N` badge (plan
  `othersessions`) links a camp's rows across sessions by **exact** `name`, so "Little Chefs:
  Dessert Academy" in one week and "Little Chefs Dessert Academy" in another are two camps to
  it, and neither gets a badge for the other. Run a script that lists every pair of names
  equal once case, spaces, dashes and punctuation are ignored, then read the sorted name list
  for pairs it cannot see ("Cannon Track & Field Camp" / "Cannon Track & Field"). For each
  pair, check the camp's own page: two different camps (Cannon's two Pinewood Derby camps)
  stay apart. For one camp printed two ways, put the pair to the user: use the camp page's
  title on every row, or keep each week's spelling and lose the badge between them. Never
  pick silently. Cannon's build copied each week's spelling (three pairs), which is why its
  badges miss those camps.
- **Compare every row with the camp's own description page, by script, both ways.** A
  brochure can disagree with itself on price or ages. Cannon's planning run found 12 such
  rows and the build found 20 more (mostly one provider's pages at $245 against the
  workbook's $225), because the first check was incomplete. Run it over every box and every
  week, and put each disagreement to the user.
- **Lunch:** record every lunch option the school sells (each must be a Cost Planner add-on)
  and its rule: included with a full day or two halves, or always charged. A camp whose own
  price includes lunch gets `lunchIncluded`.
- **Excluded from the builder:** for-credit summer school (PD Academy) and one-evening events
  (Family Night Creatives). They stay out of the session grid, and the record says why.
- **Cross-check every row against the live session pages.** Each disagreement on session,
  block or grades becomes a TO VERIFY line naming both values and URLs, and goes to the user
  (live beats PDF unless they decide otherwise).

## Step 4 — Does the school fit the builder's shape?

The engine encodes weekly care, with a combined rate where the school publishes one, and reads the camper basis, the lunch rule and options, and the registration basis from data (plan `buildershape`). Check each; a **no** is a shape gap.

| # | The engine assumes | If the school differs |
|---|---|---|
| 1 | Sessions are week-long, each inside one Monday–Friday week | Multi-day blocks or day camps sold by the day need a new session model |
| 2 | Each camp row has one price for one session (a multi-week `run` is billed once) | Per-day prices or sibling/multi-week discounts need engine pricing changes |
| 3 | Campers are matched by rising grade (TK or JK/K/1–12; `preKLabel` names grade −1, plan `charlottechristianschedulebuilder`) **or by age** (fits, by data, plan `buildershape`: `basis: 'age'`, `ageMin`/`ageMax` per age row, a `Rising …` grade-listed row shown at every age, `ageAsOf` when published; a half-year age such as 3.5 fits too, plan `charlottelatinschedulebuilder`) | Any other basis (birth year, school division) needs an engine change |
| 4 | Care is sold per week: Before and After, with a combined rate where the school publishes one (fits, by data, plan `charlottechristianschedulebuilder`: `completeCare` optional; After Care in tiers that end at different hours, with the combined rate covering one named tier and a school's own name for it, fits by data too, plan `charlottelatinschedulebuilder`: `afterTiers`, `completeCareWith`, `careBundleName`) | Daily care, care included in tuition, or a combined rate covering several tiers, needs new rate fields |
| 5 | Lunch is one or more alternative weekly options under one rule, or none at all (fits, by data, plans `buildershape`, `charlottechristianschedulebuilder` and `charlottelatinschedulebuilder`: `lunch.included` `'fullDayOrHalves'`, `'never'`, `'bridgeCare'` or `'onCampus'`, `lunch.options` matched to Cost Planner add-ons, `CampRow.lunchIncluded` for a camp whose price includes it) | Lunch sold by the day, two options bought together, or a fifth rule needs an engine change |
| 6 | One registration fee per season, per family, per camper or unstated (`registrationPer` `'family'`/`'camper'`/`'unstated'`; the builder plans one camper, so the sum is the same), which may rise after one date (fits, by data: `registrationRise`) | Per-session fees, more than one rise, or a fee that differs by camper, need new pricing |
| 7 | A single camp-day frame (`hours`: care open, camp start, lunch, camp end, care close) | Different frames per age group need new hours data |
| 8 | Camps carry structured offerings for every catalog row (a camp an outside company prices, with no amount the school prints, fits by data as `priceAtVendor`: listed, never added; plan `charlottelatinschedulebuilder`) | A partly priced catalog cannot be a builder (the check fails the build rather than hide camps) |


A gap is **never** absorbed by bending the data. Inventing a combined-care rate, pricing a day
camp as a week, or dropping unpriced rows all make the card wrong while every check passes.
Say which rows of the table fail and what engine change each needs. That change is new
logic and often new chrome (a new note or rate line), so it means: the UX-design standard
(design it in the design project, artifact `61c27c59-5840-4642-8db0-3a225d662262`, first), a
`node --test` case in `scripts/summer_schedule.test.mjs` per new rule, and Providence Day's
totals unchanged.

## Step 5 — Score and report GO / NO-GO

Print, with counts beside every percentage:

- **Catalog coverage**: priced rows transcribed / brochure rows; rows with sessions, block
  hours and parseable grades or ages (in an age school a `Rising …` row counts). Every one of
  the four is needed per row.
- **Season used**: its year, and whether it is the coming summer or the newest published
  season (with where you looked for the coming one). More than two summers old is a NO-GO.
- **Season**: sessions with explicit camp days / sessions.
- **Rates**: which of Before, After, Complete, lunch and registration are published.
- **Shape**: each step-4 row, fits or gap.
- **Disagreements** between live pages and the brochure, each with both values.

**GO** needs: 100% of priced rows with sessions, block hours, grades or ages (a `Rising …`
row counts in an age school) and price; every
session's camp days; all five rates published, or a published reason a rate does not apply
that the shape can express; and no shape gap. **GO with engine work** is a GO with step-4
gaps that the user agrees to build. **NO-GO** is anything thinner: a builder that leaves out
camps the Catalog lists breaks "one list, so the two cards cannot disagree". A NO-GO is
reported plainly with what is missing, never softened.

## Step 6 — Persist on a GO

Write or rewrite `source-material/summer-programs/<slug>/<School> - Summer Programs - Camp Catalog.md`,
copying the shape of Providence Day's record: `## Season & Facilities` (sessions, every camp
day, missing days, hours, care window), `## Camp Catalog` (every priced row),
`## Rates & Add-ons`, `## Registration & Policy`, `## Sources & Where to Verify` (with
`### Items explicitly NOT PUBLISHED` and `### TO VERIFY`), and `## Method` with a dated
`### Transcription <year>` entry saying how the session marks were decoded and verified.
**Keep every existing `## Method` entry.** If the school's earlier tables are replaced, name
the commit they live at. Leave it uningested; `/implement` runs the ingest on its branch.

## Step 7 — Hand off to `/plan`

Invoke `/plan` with the name `<slug>schedulebuilder` (or the user's own single-word name) and
a brief that carries everything above, so a fresh window needs nothing from this one. The plan
is **two-phase** (new English prose). Its Phase 1 scope:

1. **Ingest** the record (`ingest-source-material`); Summer Programs is a full-substitution
   area, so `npm run check:metrics` must show no new unmatched subtopic.
2. **Catalog refresh** in `src/data/summer/<slug>.ts`: every priced row with its display
   **and** builder fields, generated by a throwaway scratchpad script from the record's table
   and reviewed by hand. Update `headline`/`subhead`/`intro` (no "sample" wording) and the
   flags. Drop `SUMMER_CATALOG_NOTES['<slug>']` `'sample'` in `src/lib/summerMatrix.ts` if
   present, and confirm its `SUMMER_OVERRIDES` camp names still exist.
3. **Cost Planner refresh** to the same season: add-ons with ids `before` and `after` (with
   After Care tiers, one add-on per tier in place of `after`, its id the tier's; Charlotte
   Latin's are `after1` and `after2`), plus one add-on per lunch option (Providence Day's is
   `lunch`; Cannon's would be `lunchcare` and `lunchservice`); the registration fee as the
   first non-note fee with an `amount`; a fee note carrying the combined-care figure; tier
   counts recomputed by script.
4. **`scheduleBuilder`**: season with every camp day, `basis` (and `ageAsOf` if published;
   an age school sets `basis: 'age'` here and `catalog.agesNotGrades: true` in the Catalog, together),
   rates, `lunch` (`included` and `options`), `registrationPer` when per camper or unstated, hours, `compactPrefixes`, aside
   (registration open date, online close, payment terms, only as published), three fee notes
   (camp prices; care, including the short-week rule; lunch, the school's own rule), flags
   (a `gap` flag for a discount the school does not publish, and on a past season a `stale`
   flag naming it), sources.
5. **Compare cells** for the school: `summer-weeks`, `summer-camps` (priced rows, with the
   comment saying rows vs distinct names), `summer-ages`, `summer-care-span` in
   `src/data/metricValues.ts`, from the record.
6. **NEW flag**: a `{ kind: 'card', school: '<slug>', area: 'summer-programs', card:
   'scheduleBuilder', addedOn: <UTC merge date> }` entry in `src/data/newContent.ts`, date set
   at merge.
7. **Run `audit:summerbuilder -- --school <slug>`.** Cannon generalized it (plan
   `cannonschedulebuilder`): it loads that school's module, picks its plan by rule from the
   school's own rows (a full-day camp, two clashing mornings, a lone morning with After Care)
   and checks the printed registration line against `registrationPer`. A school with no
   full-day camp gets a morning + an afternoon camp in one session instead, and the run then
   checks the bridge-care chip, note and print line, both care blocks without a combined rate,
   the `registrationRise` line on the card and the sheet, and the JK chip (plan
   `charlottechristianschedulebuilder`). A school with After Care tiers, an `'onCampus'` lunch
   rule, a vendor-priced camp or half-year ages gets those checked too (plan
   `charlottelatinschedulebuilder`): Before + the combined rate's tier costs `completeCare`
   with the named note, Before + the shorter tier costs both prices with no note, the bulk row
   has one After Care button per tier, a camp whose price includes lunch shows "Lunch
   included", a morning + afternoon week buys lunch at the engine's total while a lone
   morning shows no lunch button and the lunchOnlyFullDay line, the vendor row has its text
   and no Add button, a half-year chip exists and hides an older camp, and the printed plan
   carries the shorter tier's line and then the named bundle line. It also checks the

   `+N` badges in the first session against the engine's `otherSessions()` (count, each N,
   each tip, a tap on a phone) and the category tag on a By week block (plan
   `othersessions`). And it checks the phone view (plan `pickermobile`): below 720px the
   picker stacks into one block per camp, so at 390px and 320px it asserts no sideways scroll
   and every button and price inside the box, and at 390px the grades or ages label in each
   locale. A new
   school's longest names, category tags and grade labels are what that check tests; a failure
   there is a CSS fix in the plan, never a shortened name. A school whose rows fit none of
   those rules makes it exit 2 with the reason; that is a plan step, not a skip.
8. Any **step-4 engine change**, with its design step, unit tests, and Providence Day's
   totals proven unchanged.
9. **Checks**: `npm run check:summerbuilder`, `check:consistency` (R3, R14, R15),
   `check:matrices`, `test:summerbuilder`, `npx tsc -b`, `npm run build`, then
   `audit:summerbuilder -- --school <slug>`, `audit:mobile`, `audit:cardlink`, and a print
   preview (one Letter page, light and dark).
10. **Docs**: `npm run schema` (`DATA-SCHEMA.md`); the Summer Programs row
    `the-summer-schedule-builder` in `.claude/docs/design-sync.md` Card coverage (held by
    count, schools); `scripts/data_dependents.json` `summer-programs` if a new consumer
    appears.

Adding the card to a school is **data on an existing card**, so it needs no UX approval
(CLAUDE.md, UX-design standard). A step-4 engine change does.

Its Phase 2 scope, which carries what Providence Day's Phase 2 learned:

- **Prose:** splice the new strings with `node scripts/i18n_splice_work.mjs --lang <L> --topic
  summer-programs` (and `metric-values`), **never** re-extract; translate only the blank units
  by `of` stamp; rebuild with `i18n_build_overlay.mjs`. A large "dropped" count is the old
  season's rows, expected after a refresh.
- **Splice every topic that restates the season**, not only these two. After School's summer
  box (`afterSchoolPrograms/<slug>.ts`) repeats the season's dates, grades and camp count, so a
  season refresh that touches it needs `--topic after-school` too (plan
  `charlottechristianschedulebuilder`: two strings per locale, caught only when `check:live`
  failed). Before translating, list the topics with
  `git diff --name-only main...HEAD -- src/data` and splice each one the diff touches;
  `scripts/data_dependents.json`'s `summer-programs` entry names the restating files.
- **Parallel translators** each get a private scratch folder and write one output file; apply
  centrally by stamp. Give them the locale's shipped summer glossary (grade labels, session
  codes, category names, care names) and the retired strings' translations as terminology
  memory. Session codes, grade ranges, prices and 12-hour hours strings are copied as-is.
  When applying, reject bidi marks and the zero-width space (U+200B, U+200E/F, U+202A–202E,
  U+2066–2069, U+FEFF), but **allow U+200C and U+200D**: the zero-width non-joiner and joiner
  are ordinary spelling in Persian, Telugu and Bangla (Bangla র‍্য), and a blanket zero-width
  ban rejects correct translations. A brand name may stay identical to English (`Minecraft`).
- **Chrome** needs nothing new unless step 4 added keys; a new key goes into all nine catalogs
  insert-only, Arabic in six plural forms (the dual carries no numeral).
- **`check_work_integrity.mjs` reports a string-count "violation"** on every spliced file; it
  assumes counts never change. Run its language-identity test by hand on the new strings
  (excluding U+0964/0965, the danda Bangla shares).
- **`check:digits`** flags Arabic's dual ("2-week run" → "فترة من أسبوعين"): a deliberate
  grammatical rewording, kept.
- **Haitian Creole has no ICU data**: `format.ts` builds Kreyòl dates from `HT_MONTHS`;
  `audit:daterender -- --lang ht` proves it.
- **`audit:moneyrender`** may flag Latest News headlines; those are never localized and are
  not a finding.

## Deliberately cannot

Edit app code, use a third-party camp listing, build on a season more than two summers before
the current one (or on a past season when the coming one is posted), ship a builder for a
partly priced catalog, invent a rate or a lunch rule the school does not publish, decide a
live-page-vs-brochure disagreement on its own, name a student, or deploy.
