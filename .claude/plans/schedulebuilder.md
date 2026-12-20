---
name: schedulebuilder
title: The Summer Schedule Builder — a third Summer Programs card for Providence Day, on a 2027 refresh of its full camp slate
status: implemented
phases: 2
created: 2026-12-19
branch: feat/summer-schedule-builder
prs: [606]
---

# The Summer Schedule Builder (Providence Day, 2027)

## Goal

Add a third card, **The Summer Schedule Builder**, to the Summer Programs area on the
Providence Day page, after The Camp Catalog and The Summer Cost Planner. A parent sets the
camper's rising grade, picks real camps session by session, and the card lays the picks out
by week and by month. It adds up tuition, Before/After Care, lunch and the registration fee,
flags every clash in red with the word "Conflict", and prints a one-page plan once the plan
is clean. It is data-driven, so another school can turn it on later by adding data only.

It is built on Providence Day's **2027** season and on **every priced camp in the 2027
brochure**, so Phase 1 starts by refreshing that school's summer data from 2026 to 2027. We
know it worked when the card shows on `/school/providence-day/#summer-programs/the-summer-schedule-builder`,
the engine's unit tests pass (including the design's example: $4,425 with 2 conflicts, then
$3,855 with 0), and a clean plan prints as one Letter page in light and dark themes.

## Context

### The design (read 2026-12-19)

The approved design is `project/Summer Schedule Builder Card.dc.html` in the design project
(artifact slug `61c27c59-5840-4642-8db0-3a225d662262`, version `1797731870-a4b0` when read).
It was opened and read in full while planning: markup (lines 205–222), the `sb-`/`sbp-` CSS
(lines 17–203) and the `Component` logic class (lines 225–819). It is a working prototype that
builds HTML strings into `#sb-root`. **Do not port that approach.** Rebuild it as React.

The functions that hold the rules are `entries()` (line 394), `week()` (line 409),
`summary()` (line 469), `listHtml()` (line 647, the "Overlaps" check), `weekViewHtml()`
(line 715), `monthViewHtml()` (line 753), `estimateHtml()` (line 785) and `printHtml()`
(line 560). Read them again from the project before building; `read_file` with `path`
returns the text.

The prototype opens on an example plan and shows "Example plan / Load example / Clear plan"
controls. Those are for the design only. **The app's card opens empty, with no example and no
Load example button.** Keep a "Clear plan" button (it is useful once picks exist; show it only
when the plan has a pick).

The example plan was re-added by hand while planning, and it does produce the brief's
figures: tuition $3,915 (S1 $540, S2 $630, S3 $615, S4 $1,215, S6 $540, S7 $375) + care $460
(S1 After $120, S6 Complete $220, S7 After $120) + registration $50 = **$4,425**. There are
2 conflicts: Rockets and Design overlaps All Star Baseball in S4, and S7 has After Care
but camp ends at 12pm. Removing Rockets ($450) and S7 After Care ($120) gives **$3,855**,
0 conflicts. Those figures use the prototype's 2026 rates ($120/$120/$220/$75/$50). So the
unit test runs on a **fixture** of the prototype's rows and rates, not on the app's live data
(see Decisions).

### The app today

- `src/data/summerPrograms.ts`: types (`Camp`, `CampCatalog`, `CostPlanner`,
  `PlannerAddon`, `PlannerFee`, `SuFlag`, `SuSource`, `SummerProgram`), the card registry
  `SUMMER_CARDS` (two entries: `catalog`, `costPlanner`), `SummerCardKey`, the per-school
  `PROGRAMS` map and the overlay loader `summerProgram(slug, lang)`.
- `src/data/summer/providence-day.ts` (1,092 lines): the catalog holds **70 of the 2026
  brochure's 170 priced rows** ("a SAMPLE", its own comment and intro say so), and the
  planner holds 2026 rates.
- `src/components/SummerPrograms.tsx` (678 lines): `CampCatalogBody`, `CostPlannerBody`, the
  dispatcher `SummerProgramsCardBody`, plus module-private helpers `Lead`, `RichText`,
  `Flags`, `highlight`, `FLAG_LABEL_KEY`. The visual vocabulary is the After School `as-*`
  classes (`as-body`, `as-lead`, `as-filters`, `as-filter`, `as-search`, `as-count`,
  `as-scroll`, `as-table`, `as-catalog`, `as-cost`, `as-cost-matrix`, `as-cost-side`,
  `as-estimate*`, `as-aside`, `as-fees`, `as-fee-note`, `as-flag`, `as-src`) plus `su-*`
  (`su-catalog`, `su-cat-tag`, `su-addons`, `su-td-when`).
- `src/pages/SchoolDetail.tsx` ~line 945 builds `suCards` from `SUMMER_CARDS.filter(c =>
  suEntry[c.key] != null)`; ~line 1611 renders each card as a `<details>` with
  `id={cardLinkId(...)}`, `data-card={`summer-programs:${card.key}`}`, the NEW flag via
  `cardNew()`/`nfClass()`, a teaser from `summer[card.key]!.headline`, and the body via
  `SummerProgramsCardBody`. `.note-card-wide` (index.css ~6303) spans a card across the row;
  other areas pick it per card (`WIDE_LEARNING_CARDS`, etc.).
- Card links (`src/lib/cardLink.ts`) come from the English title, so
  `#summer-programs/the-summer-schedule-builder` works once the title exists. The title is
  chrome: `cards.summer-programs.<key>` in `src/locales/*.json`, read by `cardTitle()` in
  `src/lib/labels.ts`. `npm run check:cardlink` (in the build) fails on a `*_CARDS` title
  with no `cards.*` key in `en.json` and snapshots names in `scripts/card_link_names.json`
  (update with `npm run check:cardlink -- --update`).
- NEW flags: `src/data/newContent.ts` registry; a card entry is
  `{ kind: 'card', school, area, card, addedOn }` where `card` is the part after the colon in
  `data-card`, here `scheduleBuilder`. `check:newcontent` never suggests card entries.
- Compare: `src/data/metricValues.ts` rows `summer-weeks` (PD `'9'`), `summer-camps` (PD
  `'170'`), `summer-ages` (PD `'4–18'`), `summer-care-span` (PD `'7:00 AM–6:00 PM'`); the
  camp-category matrix in `src/lib/summerMatrix.ts` (`SUMMER_OVERRIDES['providence-day']`,
  `SUMMER_CATALOG_NOTES['providence-day'] = 'sample'`).
- Checks touching this data: `check:consistency` (R3 camp-count intro vs rows, R14/R15 four-day
  labels), `check:matrices`, `check:schema` (`DATA-SCHEMA.md` parses `SUMMER_CARDS` via
  `scripts/gen_data_schema.mjs` line 246), `check:cardlink`, `check:newcontent`,
  `check:live`, `check:runtime`, `check:chrome`, `check:flags`, `check:spelling`.
- i18n field classes (`scripts/i18n_fields.mjs`): `desc`, `headline`, `subhead`, `label`,
  `gradeLabel`, `categoryLabel`, `intro`, `dayLabel`, `weeks`, `title`, `text` are PROSE (so
  `weeks` and `dayLabel` are translated and must never be parsed at runtime); `name`, `price`,
  `hours` are SKIP (`hours` has four path overrides). A string leaf with no class is
  `'unclassified'`, which the extractor reports, so every new string key needs a class.
- Tests: there is no Vitest/Jest. The repo uses `node --test` (`test:plain`,
  `test:dependents`). Node is v24.18, which strips TypeScript types natively, and the app's
  tsconfig sets `erasableSyntaxOnly` and `allowImportingTsExtensions`, so a pure `.ts` module
  under `src/lib/` can be imported by a `.mjs` test as long as it imports nothing that uses
  `import.meta.glob` (`src/lib/i18n.ts`, `src/lib/format.ts`, the `*Program.ts` loaders).
  `src/data/summer/providence-day.ts` imports only `type`s, so it imports fine too.
- Print today: `src/index.css` ~line 2928 is the site-wide `@media print` block. It prints the
  dossier in the on-screen theme and forces every card open. That print-out is a required step
  of every locale rollout, so the builder's print **must not change what Ctrl+P prints**.
  The only `window.print()` in the app is the Admissions Checklist (`src/pages/AdmissionsChecklist.tsx:104`).
- `.sr-only` exists (index.css line 462). `.btn`, `.btn.primary`, `.btn.ghost`, `.btn.small`
  exist (lines 509–528). `.tag-neutral` exists.

### What the school publishes now (read in Chrome, 2026-12-19)

Recorded in `source-material/summer-programs/providence-day/Providence Day - Summer Programs - Camp Catalog.md`
under `## Method → Re-verification 2026-12-19 (plan schedulebuilder, planning pass)`:

- **2027 is posted.** Sessions: 1 June 1–4 (4 days), 2 June 7–11, 3 June 14–17 (4 days),
  4 June 21–25, 5 June 28–July 2, 6 July 6–9 (4 days), 7 July 12–16, 8 July 19–23,
  9 July 26–30. **Session 1 and Session 6 are missing a Monday** (May 31, July 5); Session 3 is
  missing Friday June 18. Session 5 is a full week.
- 2027 rates: Before Care $125/week, After Care $125, Complete Care $225, Lunch Care $80,
  registration $50 per family per season, drop-in $18/hour, late pick-up $1/minute.
  Registration opens January 19.
- 2027 brochure PDF (4,673,421 bytes) and 2027 Camp Planner PDF (225,665 bytes): URLs in the
  record. **Not downloaded while planning.**
- The nine 2027 session pages list each camp's sessions, morning/afternoon block and rising
  grades (no prices). Some camps run in a **different block in a different session**
  ("CAMMP: Amazing Maze Session 1 & 6; Afternoon … Session 6; Morning").

## Decisions

Made with the user while planning (2026-12-19):

- **Build on 2027, refreshing Providence Day's summer data first.** The 2026 season ended in
  July; 2027 registration opens January 19. Part A of Phase 1 refreshes the Catalog, the
  Cost Planner, the Compare cells and the research record to 2027; Part B builds the card.
- **The builder offers every priced camp in the 2027 brochure, and the Camp Catalog shows the
  same full list.** One list, so the two cards cannot disagree. The Catalog stops being a
  sample: its intro and `SUMMER_CATALOG_NOTES['providence-day']` change accordingly.

Made while planning, for `/implement` not to re-open:

- **One camp row = one brochure row (camp × price).** The same camp at two prices is two
  rows, as the brochure prints it (2026: Camp Spirit $450/$550, Junior Masters Chess
  $255/$315). The prototype's `priceBy` is not needed.
- **Hours and sessions live in one structured field, `offerings`:** a list of
  `{ session, start, end }`. It covers a camp offered both morning and afternoon (two
  offerings in one session → two Add buttons), and a camp whose block differs by session.
  Hours are 24-hour numbers (`9`, `12`, `13`, `16`; `8.5` = 8:30).
- **Session dates are explicit camp days (`'YYYY-MM-DD'`), not "N days, Friday off".** The
  no-camp days are derived as the weekdays of that Monday–Friday week not in the list. The
  prototype assumed the missing day is always the last (`i >= days`); in 2027 two are Mondays.
- **Structured fields are added to the existing `Camp` type (all optional) and checked
  against the display fields by a new build check.** Never parse the display strings at
  runtime: `weeks` and `dayLabel` are translated.
- **The rule engine is a pure module (`src/lib/summerSchedule.ts`) that returns codes and
  numbers, never sentences.** The component turns codes into `t()` calls. That is what
  makes conflict and note sentences translatable, and what lets `node --test` import the
  engine.
- **The unit tests run on a fixture copied from the prototype's rows and 2026 rates.** The
  design's example ($4,425 / $3,855) is a property of the prototype's data; the live 2027 data
  will not reproduce it. The fixture lives in the test folder, never under `src/data`, and is
  test data, not research.
- **Rates live in `scheduleBuilder.rates` as numbers**, and the new check holds them equal
  to the Cost Planner's `addons` (before/after/lunch), its registration `fees[].amount`, and
  the Complete Care figure in its fee note.
- **The card renders only when the school has `catalog`, `costPlanner` and
  `scheduleBuilder`**, and every catalog camp carries the builder fields (enforced by the
  check, so a half-filled catalog fails the build rather than hiding camps).
- **Builder card is `note-card-wide`**, as the design shows. The other two stay in the
  two-column grid.
- **Print uses a portal sheet mounted only while printing from the builder.** Clicking "Print
  or save PDF" mounts `#su-sb-print` on `document.body`, adds `su-sb-printing` to `<html>`,
  calls `window.print()`, and undoes both on `afterprint`. Ctrl+P on the page still prints
  the dossier exactly as today. The prototype's CSS hides the site whenever the sheet exists,
  which would have broken every dossier print-out.
- **The sheet uses a named page** (`@page su-sb-plan { size: letter; margin: 0.6in }` and
  `#su-sb-print { page: su-sb-plan }`), so the Letter size and margin do not leak into the
  dossier print.
- **Plan state is component state only** (`useReducer`), reset on reload. No URL, no storage.
  The card deep link does not encode the plan.
- **Camp identity in state is the camp's index in `catalog.camps`** (stable across locales,
  because overlays keep array order).
- **Excluded from the builder:** PD Academy (for-credit summer school) and Family Night
  Creatives (one-evening events). They are not in the session camp grid.
- **The estimate panel's live region is a short `.sr-only` status line** (total, conflict
  count), not `aria-live` on the whole panel as the prototype does. The full panel would
  re-read every line on each click.
- **Short camp names in week blocks and calendar bars** strip the school's own prefixes listed
  in `scheduleBuilder.compactPrefixes` (PD: `IDEAS - `, `CK's `) and a trailing `(G)`/`(B)`.
  The prototype's English regex is not hard-coded.
- **Wording that changes from the design for i18n:** the count line says "fit rising grade 3"
  rather than "fit a rising 3rd grader" (ordinals do not translate by interpolation).
  Plurals use i18next `count`, never a hand-added `s`.
- **The new component file is `src/components/SummerScheduleBuilder.tsx`**, not more lines
  in `SummerPrograms.tsx`. `Lead`, `RichText`, `Flags` and `highlight` are exported from
  `SummerPrograms.tsx` and reused.
- **CSS prefix `su-sb-` (screen) and `su-sbp-` (print)**, in a new block in `src/index.css`
  after the existing `su-*` rules. Port every `sb-`/`sbp-` rule from the design, converted
  to **logical properties** (`border-inline-start`, `margin-inline-start`, `text-align:
  start`, `inset-inline-start`), because fa and ar mirror. `box-shadow: inset 3px 0 0` has no
  logical form; use `border-inline-start: 3px solid` (or a `::before` bar) instead. Keep the
  `--sb-bad*` variables renamed `--su-sb-bad`, `--su-sb-bad-bg`, `--su-sb-bad-line`,
  `--su-sb-ok` with both theme values from the design (light `#b42318 / #fdecea / #e6a59e /
  #12924a`; dark `#ff9d8f / #3a1b17 / #8c3b31 / #34d17e`).
- **No `ad-` class prefix** (EasyList hides it).

## Approvals needed

- **UX (new card): approved.** The user's brief names the design file as the approved design
  (2026-12-19). That file is the design-first step, already done. The 2027 data changes the
  dates, rates and which weekday is missing, not the layout, so no redesign is needed before
  the build. Step B13 re-captures the project after the build.
- **Downloading the two 2027 PDFs.** The user agreed during planning that `/implement` would
  download the 2027 brochure. The download rule is per session, so **step A1 asks once more in
  the implementing window**, naming both files, their source and sizes, before fetching.
- Deploy: not part of this plan. Merging is pre-authorized; `npm run deploy` is the user's
  call, every time.

## Source material

- Written while planning (uncommitted):
  `source-material/summer-programs/providence-day/Providence Day - Summer Programs - Camp Catalog.md`,
  a new `### Re-verification 2026-12-19 (plan schedulebuilder, planning pass)` entry under
  `## Method` (2027 sessions, rates, PDF URLs and sizes).
- To fetch in step A1–A2: the 2027 brochure and Camp Planner PDFs (gitignored, kept locally
  beside the record), and the nine 2027 session pages read in Chrome as a cross-check.
- `/implement` runs the `ingest-source-material` skill after A2 (step A3).

## Out of scope

- Any school other than Providence Day getting the builder (the data shape allows it later).
- Multi-child plans, saving, share links, accounts, a plan in the URL.
- Live seat availability, waitlists, per-session registration deadlines.
- PD Academy and Family Night Creatives in the builder.
- New Compare rows. Existing PD summer Compare cells are updated to 2027, nothing is added.
- Any change to the other schools' summer data.
- Re-designing the Catalog or Cost Planner cards.

## Steps

### Phase 1 — English

#### Part A — refresh Providence Day's summer data to 2027 (data only, no UX change)

A1. **Confirm and fetch the 2027 PDFs.** Ask the user, in one message: download
`2027SummerProgramsBrochure.pdf` (4,673,421 bytes) from
`https://summer.providenceday.org/fs/resource-manager/view/e5c1cc00-ab40-4a9d-be39-e2b9318bcaae`
and `SummerPrograms_CampPlanner2027.pdf` (225,665 bytes) from
`https://summer.providenceday.org/fs/resource-manager/view/cce19560-259a-4bdb-97a9-fb77d5d2e99d`
into `source-material/summer-programs/providence-day/`? On a yes, fetch them (scripted
fetches of `summer.providenceday.org` may get a Cloudflare challenge; the `resources.finalsite.net`
URLs they redirect to are given in the record). Read the files yourself before relying on
them. The PDFs stay gitignored.

A2. **Transcribe the full 2027 priced slate into the research record.** Rewrite
`Providence Day - Summer Programs - Camp Catalog.md` for 2027: `## Season & Facilities`
(sessions with every camp date, missing days, hours, care window), `## Camp Catalog` (**every**
priced row, not a sample: camp, category as the school's own site lists it, rising grades,
price, sessions, and the block per session: Morning 9am–12pm, Afternoon 1–4pm, Full Day
9am–4pm, or the camp's own hours such as 8am–5pm or 8am–12pm; (G)/(B); NEW; audition;
multi-week run with its dates), `## Rates & Add-ons`, `## Registration & Policy`, `## Sources`.
Keep every existing `## Method` entry and add a `### Transcription 2027` entry that says how
the session marks were decoded (the 2026 method was Wingdings glyph x-coordinates, verified
against a rendered page image; do the same and verify visually). Say there that the 2026
tables are in git history at commit `a40b3636`.
Cross-check every row's sessions, blocks and grades against the nine live 2027 session pages
**in Claude in Chrome** (read `textContent`; the pages answer scripted fetches with a
challenge). A disagreement becomes a TO VERIFY line in the record and, if it reaches the
card, a `kind: 'verify'` flag (dev-only); the brochure price stands. Count the rows and
distinct names with a script over the transcribed table, never by hand. Check the lunch
rule on the live `parent-info` and `Camp Dining` pages (planning read was cut off at "Lunch is
INCLUDED …"). Student-name standard: no student is named; withhold any name a PDF carries.

A3. **Ingest.** Run the `ingest-source-material` skill for `summer-programs/providence-day`.
Summer Programs is a full-substitution area, so no prose card should appear; confirm
`npm run check:metrics` reports no new unmatched subtopic.

A4. **Rewrite the catalog in `src/data/summer/providence-day.ts` to 2027, with the builder
fields on every row** (types come in B1; do B1 first if `tsc` needs them). For each row keep
the display fields (`name`, `desc`, `category`, `categoryLabel`, `grades` filter tokens,
`gradeLabel`, `days: []`, `dayLabel`, `price`, `hours`, `weeks`) and add `amount`,
`gradeMin`, `gradeMax` (TK = −1, K = 0), `offerings`, and where true `run`, `girlsOnly`,
`boysOnly`, `audition`. Generate the row objects with a throwaway script from the
record's table (in the scratchpad, not committed), then review the diff by hand. Update the
`headline`, `subhead` and `intro` (it is no longer a sample; drop the "70 of the 170" sentence
and keep the rising-grade and (G)/(B) explanation). Re-check both catalog flags: the 2026
Family Night weekday clash is not 2027, and the "18 rows categorised from the name" flag is
replaced by whatever the 2027 transcription found. Update `sources` to the 2027 brochure, the
dates-rates page and `about`. **Append, do not interleave**, if you keep any 2026 row order:
overlay entries are keyed by path, so Phase 2 re-translates this block anyway, but a clean
order makes the diff readable.

A5. **Refresh the Cost Planner to 2027** in the same file: `addons` Before Care $125, After
Care $125, Lunch $80; tiers re-derived from the 2027 price points (each tier's `detail` count,
e.g. "80 of 170 published rows", recomputed by script); `daysPerWeek: 4` on four-day tiers;
the fee notes ($225 Complete Care, lunch rule, $50 walk-in and refund fee); `aside` title
"Registration opens January 19." and its text; `subhead` (session count, which weeks are
short); sources to the 2027 pages.

A6. **Compare and matrix cells.** In `src/data/metricValues.ts`, update PD's `summer-weeks`,
`summer-camps` (2027 priced rows, with the comment saying rows vs distinct names),
`summer-ages` and `summer-care-span` from the record. In `src/lib/summerMatrix.ts`, delete
`'providence-day': 'sample'` from `SUMMER_CATALOG_NOTES` (the catalog is now complete) and
confirm the two `SUMMER_OVERRIDES['providence-day']` camp names still exist in 2027 (if
not, pick the 2027 camp that the school files under that category, or delete the override).
Run `npm run check:matrices` and `npm run check:consistency` (R3 counts the intro against the
rows; R14/R15 hold four-day labels to their rows) and fix any finding in the data.

A7. **Commit Part A** on the branch (explicit paths only) before starting Part B, so the
data refresh is reviewable on its own.

#### Part B — the builder

B1. **Types and the card registry, `src/data/summerPrograms.ts`.** Export:

```ts
/** One time block a camp row runs in one session. Hours are 24-hour numbers. */
export type CampOffering = { session: number; start: number; end: number }

// Added to Camp (all optional; required for every camp of a school with a scheduleBuilder):
amount?: number        // the row's published price in USD, the number behind `price`
gradeMin?: number      // lowest rising grade; TK = -1, K = 0
gradeMax?: number
offerings?: CampOffering[]
run?: number[]         // a multi-week production: every session it covers, billed once in run[0]
girlsOnly?: true
boysOnly?: true
audition?: true

export type BuilderSession = { n: number; dates: string[] }   // camp days, 'YYYY-MM-DD'
export type BuilderRates = {
  beforeCare: number; afterCare: number; completeCare: number; lunch: number; registration: number
}
export type BuilderHours = {   // 24-hour numbers
  careOpen: number; campStart: number; lunchStart: number; lunchEnd: number; campEnd: number; careClose: number
}
export type ScheduleBuilder = {
  headline: string             // the card teaser and lead
  subhead?: string
  season: { year: number; sessions: BuilderSession[] }
  rates: BuilderRates
  hours: BuilderHours
  compactPrefixes?: string[]   // stripped from camp names in week blocks and calendar bars
  aside?: { title: string; text: string }
  fees: PlannerFee[]           // "How this is priced" notes (note: true rows)
  flags: SuFlag[]
  sources: SuSource[]
}
```

Add `scheduleBuilder?: ScheduleBuilder` to `SummerProgram` and a third `SUMMER_CARDS` entry
`{ key: 'scheduleBuilder', title: 'The Summer Schedule Builder', kicker: 'Which camps fit
together, week by week, and what does that summer cost?' }`, widening the `satisfies` key
union. Add `export function hasScheduleBuilder(p: SummerProgram): boolean` (true only when
`catalog`, `costPlanner` and `scheduleBuilder` are all present). Keep every new type
`export`ed (see the memory note on `gen_data_schema.mjs` swallowing a bare type after a
union).

B2. **i18n field classes, `scripts/i18n_fields.mjs`.** New string leaves must be classified,
or the extractor reports them. Add to `SKIP_KEYS` (a `Map` of key → reason, line ~191): `dates`
(ISO dates, formatted at render) and `compactPrefixes` (proper-noun fragments). Numbers and
booleans need no class. `headline`, `subhead`, `title`, `text`, `label` are already prose.
Then run the extractor for one locale in dry-run or `--lang __verify` (as `check:live`
does, to avoid rewriting a real work file) and confirm zero unclassified fields.

B3. **The engine, `src/lib/summerSchedule.ts` (new, pure: imports types only).** Port the
rules of the prototype's `entries()`, `week()` and `summary()` and the clash check in
`listHtml()`, returning data, not text:

- Inputs: `BuilderCamp[]` (built from `catalog.camps` by `builderCamps(catalog)`, id = index),
  `ScheduleBuilder['season']`, `rates`, `hours`, and the plan
  `{ grade: number | null; picks: Record<number, { id: number; start: number }[]>; care:
  Record<number, { before?: boolean; after?: boolean; lunch?: boolean }> }`. A pick is stored
  under its home session (`run[0]` for a production).
- `entries(plan, session)`: every pick active in that session, with `start`, `end`, `home`,
  `cont` (a production week after its first), sorted by start then id.
- `week(plan, session)` returns `{ session, days, offDates, entries, has, care: {before,
  after, lunch}, lunchIncluded, tuition, careCost, lunchCost, total, conflicts: Issue[],
  notes: Issue[], badIds: Set<number> }` with exactly the prototype's rules:
  conflicts `overlap {a, b, from, to}` (two entries whose hours overlap), `grade {id, min,
  max, grade}` (only when a grade is set), `beforeGap {first, hours}` (Before Care on and the
  first camp starts after `hours.campStart`), `afterGap {last, hours}` (After Care on and the
  last camp ends before `hours.campEnd`);
  notes `shortWeek {offDates}`, `girlsOnly {id}`, `boysOnly {id}`, `audition {id}` (first
  week only), `beforeOverlap {first}` (camp starts before `campStart`), `afterOverlap {last}`,
  `completeCare {saving}`, `lunchAlreadyIncluded` (lunch toggled on but included),
  `twoHalfDays` (a morning and an afternoon camp, no full-day), `continues {id, from}`.
  Pricing: tuition = sum of `amount` for non-`cont` entries; care = `completeCare` when both,
  else `beforeCare` or `afterCare`; lunch = `rates.lunch` when toggled and not included;
  `lunchIncluded` = an entry spans `lunchStart`–`lunchEnd` OR there is a morning entry (ends
  ≤ `lunchStart`) and an afternoon entry (starts ≥ `lunchEnd`); add-ons count only when the
  week `has` an entry; `days` = camp days when `has`, else 0.
- `summary(plan)` returns `{ weeks, tuition, care, lunch, registration, total, days, nWeeks,
  nCamps, conflicts, notes, perDay }`; registration is charged once when `nCamps > 0`;
  `perDay = total / days` (unrounded; the UI rounds).
- `clashFor(plan, camp, offering)`: the first existing entry that overlaps the offering in
  any session the camp would occupy (`run` or the one session), else null. Drives "Overlaps
  <camp>" / "Add anyway".
- `campsIn(session, camps, { grade, category, query, plan })` → `{ rows, hiddenByGrade }`:
  camps with an offering in (or a `run` covering) that session; a camp already picked stays
  visible even outside the grade (as in the prototype).
- `offDates(session)`: the Monday–Friday dates of that week not in `dates`.
- `compactName(name, prefixes)`.
- Reducer helpers (pure): `addPick`, `removePick`, `toggleCare`, `toggleCareAll` (on every
  booked week unless all are already on, then off), `clearPlan`.

B4. **Unit tests, `scripts/summer_schedule.test.mjs` + `scripts/fixtures/summer_schedule_fixture.mjs`
(new).** Add `"test:summerbuilder": "node --test scripts/summer_schedule.test.mjs"` to
`package.json`. The fixture copies the prototype's 2026 session list (as explicit dates,
S3 and S5 missing Fridays June 19 and July 3), its rates (120/120/220/75/50), hours
(7/9/12/13/16/18), and the rows the tests use, from the design file's `camps()` table: Charger Chill
(9am-4pm), Charged Up Tennis, Tiny Uke Tunes, IDEAS - LEGO Masters, Junior Masters Chess
(two rows, $255 in S3/S5 and $315 elsewhere), IDEAS - Rockets and Design, All Star Baseball
Academy (B), IDEAS - Wizarding Minecraft, CAMMP: Mathematics, Robotics, & Coding,
Snickerdoodles, CK's Madagascar Jr. (run 2–4, $1,275, audition), Camp Spirit (both rows),
Stones, Bones, and Dirt (two offerings in S4), Charger Chill Day Camp (8am-5pm), PD Girls
Basketball (8am–12pm, girls-only). Tests, each isolated:
  1. **Example plan** (grade 3; picks and care as in the prototype's `exampleState()`):
     total 4425, tuition 3915, care 460, registration 50, 2 conflicts (one `overlap` in S4,
     one `afterGap` in S7); then remove Rockets from S4 and After Care from S7: total 3855,
     0 conflicts, days and perDay as computed.
  2. Overlap: two AM camps → `overlap` with from 9, to 12; AM + PM → none.
  3. Grade: a 2–3 camp with grade 5 → `grade`; with grade null → none.
  4. Before Care gap: PM-only week + Before Care → `beforeGap` (first 13, 4 hours); full-day → none.
  5. After Care gap: AM-only week + After Care → `afterGap`; full-day → none.
  6. Complete Care: both on → careCost = completeCare and a `completeCare` note with saving 20.
  7. Lunch: half-day + lunch → charged 75; AM + PM + lunch → 0 and `lunchAlreadyIncluded`;
     full-day + lunch → 0; no camp in week → toggles cost nothing.
  8. Production: Madagascar picked from S3 is stored under S2, billed once ($1,275 in S2,
     $0 in S3 and S4), `continues` notes in S3 and S4, and any other S3 camp overlaps it.
  9. Four-day pricing: Chess $255 row in S3, `shortWeek` note with off date 2026-06-19,
     days 4; summer days count 4 for that week.
  10. Off day not on Friday: a session with dates Tue–Fri reports the Monday as `offDates`.
  11. Extended hours: 8am–5pm camp + Before Care → `beforeOverlap`; + After Care →
      `afterOverlap`; no gap conflict.
  12. Totals and per day: registration only once across several weeks; perDay = total/days.
  13. `clashFor`: a camp that would overlap an existing pick returns that pick; a `run`
      camp checks every session of its run.
  14. Bulk care toggle: on for every booked week, off again when all are on, never on an
      empty week.

B5. **The build check, `scripts/check_summer_builder.mjs` (new) → `npm run check:summerbuilder`,
chained into `npm run build` after `check:consistency`.** For every school whose module has a
`scheduleBuilder` (import `src/data/summer/<slug>.ts` directly, never `summerPrograms.ts`):
  - every camp has `amount`, `gradeMin`, `gradeMax`, non-empty `offerings`;
  - `price` equals `$` + `amount` formatted en-US (e.g. `$1,275`);
  - the session numbers in `offerings` (and `run`) match the `S<n>` tokens in `weeks`
    (ranges like `S2–S4` expanded); every offering's session exists in `season.sessions`;
  - each distinct `start–end` in `offerings` appears in `hours` (`9am–12pm`, `1–4pm`,
    `9am–4pm`, `8am–5pm`, `9am–12pm & 1–4pm`, per-session forms such as `S1/S9: 1–4pm; S2:
    9am–12pm` as the record writes them);
  - `gradeLabel` parses to `gradeMin`–`gradeMax` (`TK`, `K`, digits, `–` or `-`; a single
    grade like `12` means min = max);
  - `girlsOnly` iff the name carries `(G)`, `boysOnly` iff `(B)`;
  - `run` sessions are consecutive and every one exists;
  - every session's `dates` are ISO dates inside one Monday–Friday week, ascending;
  - `rates.beforeCare/afterCare/lunch` equal the planner addons with ids `before`/`after`/
    `lunch`; `rates.registration` equals the planner fee `amount`; the planner's fee notes
    contain `$` + `completeCare`;
  - `hasScheduleBuilder` would be true (catalog and costPlanner present).
  Print one line per failure and exit 1. Write a negative test by hand once (corrupt one
  `amount` in a scratch copy, read which message printed, restore) per the negative-test rule.

B6. **Providence Day's builder data**, `scheduleBuilder` in `src/data/summer/providence-day.ts`:
`headline` = "Pick real camps week by week. This card lays out the calendar, adds up tuition
and care, and flags anything that clashes."; `subhead` = the 2027 sentence (e.g. "Nine sessions
run June 1 to July 30, 2027; three are four-day weeks. Set your camper's rising grade first and
the list only shows camps they can join."), wording settled against the record; `season`
2027 with every camp date from A2; `rates` 125/125/225/80/50; `hours` 7/9/12/13/16/18;
`compactPrefixes: ['IDEAS - ', "CK's "]` (adjust to the 2027 names); `aside` = registration
opens January 19, online registration closes at 9am the Friday before each session (if the
2027 pages still say so), payment due in full; `fees` = three notes: camp prices (each camp's
published per-session price; a multi-week production billed once), care ($125 a week each or
$225 for Complete Care; **the school publishes no four-day-week care rate, so short weeks use
the full weekly rate**), lunch (included for a full-day camp or two half-day camps in a session;
only a single half-day camper pays $80); `flags` = the `gap` flag "No sibling or multi-week
discount is published, so none is applied." if 2027 still publishes none; `sources` = the
2027 brochure, `parent-info`, `dates-rates`.

B7. **Export the shared helpers** from `src/components/SummerPrograms.tsx`: `Lead`,
`RichText`, `Flags`, `highlight` (no behavior change). Add a `case 'scheduleBuilder': return
<ScheduleBuilderBody program={program} />` to `SummerProgramsCardBody`.

B8. **The component, `src/components/SummerScheduleBuilder.tsx` (new).** One exported
`ScheduleBuilderBody({ program })` owning a `useReducer` over `{ grade, session, category,
query, view, picks, care, printing }` (session starts at 1, view `'week'`, grade null). It
computes `summary` with `useMemo`. Sub-components, top to bottom as in the design:

| Piece | Renders | Reuses |
|---|---|---|
| `Lead` | headline + subhead | `Lead` |
| `CamperGrade` | "Camper's rising grade" + chips Any, TK, K, 1–12 (`aria-pressed`) + "Clear plan" when there are picks | `as-filters`, `as-filter`, `catalog-src-toggle` |
| `StatusBanner` | empty prompt (`role="status"`); clean: ✓ "No conflicts" + Print button (`role="status"`); conflicts: `role="alert"`, "N things to fix before this plan works", list of each conflict, each led by a session button that jumps the picker there, then "Print or save PDF unlocks once these are fixed." | `btn primary small` |
| `SessionTabs` | nine buttons: "Session n", date range, status (n picked / Conflict / 4-day week) | — |
| `SessionPicker` | category chips, labelled search (`<label class="sr-only">`), count line, table (Camp, When, Grades, Price, actions). Actions: "✓ Added" + Remove; "Running since Session n" for a production's later week; one Add per offering (with hours when >1); "Overlaps <camp>" in red + "Add anyway" | `as-filters`, `as-search`, `as-count`, `as-scroll`, `as-table as-catalog su-catalog`, `su-cat-tag tag-neutral`, `highlight` |
| `ScheduleViews` | "Your summer" + By week / By month toggle | `as-filter` |
| `WeekView` | bulk toggles (Before Care, After Care, Lunch with rates); header row; per session: label (+ 4 DAYS tag), slots (full-day spans both; empty slot = "+ Add morning/afternoon" that selects that session in the picker and moves focus to its tab), care chips (Lunch included chip when included), "+$x", week total, Conflict and Note lines | `su-addons`, `tag-neutral` |
| `MonthView` | one table per month that has a camp day (derived from the session dates, captioned via Intl), Mon–Fri columns, session-number row headers (buttons), per day: care bars, camp bars (red on conflict), hatched "No camp" days, red outline and "Conflict" label on conflict weeks | — |
| `EstimatePanel` | "Your summer"; empty: "No camps yet"; else camps · weeks, camp days, big total "for the summer", Conflict warning line, Print box (button + reason text with `aria-describedby`), lines (tuition, care, lunch, registration fee (once), ≈ per camp day), per-week subtotals; plus an `.sr-only` `role="status"` line "Total $x. n conflicts." | `as-estimate*`, `btn primary`/`btn ghost` |
| aside + fine print | `as-aside` from data, `as-fees` with `as-fee-note` rows from `fees`, `Flags`, `SourceRow` | `RichText`, `Flags`, `SourceRow` |
| `PrintSheet` | portal (B10) | — |

Rules for the UI:
  - Every conflict line, block flag, tab status and calendar mark carries the word
    **"Conflict"** (red alone is never the signal; PD's brand is red too).
  - Buttons are real `<button type="button">` with `aria-pressed` on toggles; the print
    button is `disabled` with its reason in the adjacent text when there are no camps or any
    conflict.
  - **Focus stays on the control the parent used.** Give every focusable control a stable
    `data-fk` (as the prototype does). After each dispatch, in a `useLayoutEffect`, if
    `document.activeElement` is `body` or outside the card, focus the element with the
    dispatched action's `fk` inside the card root, else the nearest fallback: Add → the same
    row's Remove; × on a block → that week's "+ Add" slot or the next block; a conflict
    session link → that session's tab (and `scrollIntoView({ block: 'nearest' })` the picker).
  - All text through `t()`; money through `money()`; hours through `hourRange()` (B9);
    dates through `sessionDates()` / `dayLabel()` (B9); camp names, categories and
    descriptions straight from the (overlay-localized) data. Wrap data text placed next to
    figures in `isolateFigures()` where `audit:rtlpunct` expects it.
  - Issue codes map to keys under `summerPrograms.builder.*` (B11) with named
    interpolation; `count` for plurals.

B9. **Formatting helpers in `src/lib/format.ts`.**
  - `hourRange(start, end)`: English gives the design's form (`9am–12pm`, `1–4pm`,
    `8am–5pm`, `12–1pm`); other locales use `Intl.DateTimeFormat(`${lang()}-u-nu-latn`,
    { hour: 'numeric', minute: start % 1 || end % 1 ? '2-digit' : undefined })` with
    `formatRange`. Digits stay Western (CLAUDE.md: dates translate, their digits do not).
    Returned through `bidiIsolate` like `money()`.
  - `hourLabel(h)`: one time, same rules.
  - `sessionDates(dates[])`: `formatRange(first, last)` with `{ month: 'short', day:
    'numeric' }` and `-u-nu-latn`; English normalised to the design's `Jun 1–4`,
    `Jun 28–Jul 2`.
  - `dayLabel(iso)`: weekday + month + day for the no-camp note ("Monday, May 31").
  - `monthLabel(year, month)`, `weekdayShort(i)` for the calendar.
  Parse ISO dates as UTC noon and format with `timeZone: 'UTC'` so no visitor's timezone
  shifts a day.

B10. **Print.**
  - `PrintSheet` renders `createPortal(<div id="su-sb-print" className="su-sbp" dir={dir}
    lang={lang}>…</div>, document.body)` **only while `printing` is true**. Content and order
    as the design's `printHtml()`: kicker ("Charlotte School Insights · Summer plan"), h1
    "<school name> · Summer <year>", sub-line (camper rising grade · n camps · n of 9 weeks ·
    n camp days), "Estimated total" big figure; a table with one row per booked week (Session
    n + dates + "4 days"; each camp name with hours · price or "continues from Session n";
    the week's notes except Complete Care and two-half-days; care and lunch lines; week total);
    a summary table (camp tuition, Before/After Care, lunch, registration fee once per family
    per season, estimated total, about per camp day); the "Before you register." paragraph
    from chrome with the registration date and rates interpolated from data; "Printed
    <date> from charlotteschoolinsights.com/school/providence-day".
  - On click: dispatch `printing: true`; in a `useEffect` keyed on it, add `su-sb-printing`
    to `document.documentElement`, register a one-shot `afterprint` listener that removes the
    class and dispatches `printing: false`, then call `window.print()`. Return a cleanup
    that removes the class and the listener (covers unmount).
  - CSS (B12): `#su-sb-print { display: none }` on screen; in `@media print`:
    `html.su-sb-printing body > *:not(#su-sb-print) { display: none !important }`,
    `html.su-sb-printing, html.su-sb-printing body { background: #fff !important; color:
    #1d1f20 !important }`, `#su-sb-print { display: block; page: su-sb-plan }` and
    `@page su-sb-plan { size: letter; margin: 0.6in }`; then the `sbp-*` rules from the
    design renamed `su-sbp-*`, in fixed colours (`#1d1f20`, `#4a4d50`, `#b9bbbd`), never
    theme variables, with logical properties.
  - Without the class (Ctrl+P), nothing changes: the sheet is not mounted.

B11. **English chrome, `src/locales/en.json`.** Add `cards.summer-programs.scheduleBuilder`:
"The Summer Schedule Builder". Add a `summerPrograms.builder` object with every UI string,
taking the English from the design: grade chip labels (`gradeAny`, `gradeTK`, `gradeK`),
`camperGrade`, `clearPlan`, banner strings (`emptyTitle`, `emptyText`, `okTitle`, `okText`
with counts, `badTitle` with count, `badLock`), `pickCamps`, `pickHint`, `sessionN`,
`tabPicked` (count), `tabConflict`, `tabShortWeek`, `searchLabel`, `searchPlaceholder`,
`countLine` (count, session, dates), `countFit` (grade), `countHidden` (count), `noMatch`,
column heads, `whenRun` ("{{count}}-week run"), `whenShort` ("4 days"), `whenFull`
("Mon–Fri"), `add`, `addAt` (hours), `addAnyway`, `added`, `remove`, `removeAria` (camp),
`overlaps` (camp), `runningSince` (n), `yourSummer`, `byWeek`, `byMonth`, `bulkLabel`,
`bulkBefore`/`bulkAfter`/`bulkLunch` (hours, price), `colWeek`, `morning`/`afternoon`
(hours), `addMorning`, `addAfternoon`, `beforeCare`, `afterCare`, `lunch`,
`lunchIncluded`, `paidIn` (n), `tagConflict` ("Conflict"), `tagNote` ("Note"), `fourDays`
("4 DAYS"), every issue sentence (`conflict_overlap`, `conflict_grade`,
`conflict_beforeGap`, `conflict_afterGap`, `note_shortWeek`, `note_girlsOnly`,
`note_boysOnly`, `note_audition`, `note_beforeOverlap`, `note_afterOverlap`,
`note_completeCare`, `note_lunchAlreadyIncluded`, `note_twoHalfDays`, `note_continues`),
grade phrases for those sentences (`gradeLongTK`, `gradeLongK`, `gradeLongN`), month view
(`noCamp`, `calBefore`, `calAfter`, `calNote`), estimate (`noCampsYet`, `addToSeeBill`,
`campsWeeks`, `campDays`, `forSummer`, `stillCounts`, `tuition`, `care`, `lunchLine`,
`registrationOnce`, `perCampDay`, `srStatus`), print (`print`, `printWhyEmpty`,
`printWhyConflicts`, `printWhyReady`, and the sheet's `sheet*` strings), `howPriced`.
Sentences go through the plain-language hook (≤30 words, grade ≤12); `npm run check:spelling`
must pass. `npm run check:chrome` will list these as awaiting translation in nine catalogs
(exit 0) until Phase 2.

B12. **CSS, `src/index.css`.** A new commented block after the existing `.su-*` rules,
porting every `sb-` and `sbp-` rule from the design (lines 28–202 of the design file) as
`su-sb-*` / `su-sbp-*`, with the variables, logical properties and print rules set out in
Decisions and B10, and the two breakpoints (900px: tabs 3 × 3; 560px: week rows stack, calendar
cells shrink). `.note-card-su[open] .note-card-body { column-count: 1 }` already applies.
Check the `.su-sb-tab.is-active` text colour against `--accent` in both themes (WCAG AA) since
PD's accent is its brand red.

B13. **Page wiring, `src/pages/SchoolDetail.tsx`.** In the summer branch (~line 945) filter
`scheduleBuilder` out unless `hasScheduleBuilder(suEntry)`. In the render (~line 1620) add
`note-card-wide` for `card.key === 'scheduleBuilder'` (a `WIDE_SUMMER_CARDS` set, matching
`WIDE_LEARNING_CARDS`). The teaser reads `summer.scheduleBuilder.headline`, so nothing else
changes.

B14. **Registry, links and generated docs.**
  - `src/data/newContent.ts`: `{ kind: 'card', school: 'providence-day', area:
    'summer-programs', card: 'scheduleBuilder', addedOn: '<UTC date of the merge on main>' }`
    with the `// plan schedulebuilder` comment the other entries use (set the date at merge).
  - `npm run check:cardlink -- --update` (new name), `npm run schema` then `npm run
    check:schema` (new card and types in `DATA-SCHEMA.md`).
  - `scripts/data_dependents.json`, `summer-programs` entry: add a review line that the
    Schedule Builder's `rates` restate the Cost Planner's add-ons and fee (held by
    `check:summerbuilder`), and that `scheduleBuilder.season` restates the catalog
    `subhead`'s dates.
  - `scripts/audit_scope.mjs`: if it maps `src/data/summer/` or the component to cards,
    add `SummerScheduleBuilder.tsx` → `summer-programs` so the scoped browser audits reach
    the new card.
  - `.claude/docs/design-sync.md` → Card coverage → Summer Programs: add the row
    `the-summer-schedule-builder` (held by 1, captured from Providence Day, deep link).

B15. **Design project re-capture** (HARD rule; `.claude/docs/design-sync.md` "How to
refresh"). Call the Claude artifacts `list_files` on the project first; if it fails, stop and
ask the user to reconnect the connector. Then:
  - re-capture `project/Summer Programs Section.dc.html` with the command at design-sync.md
    line 576 (`--area summer-programs`), the build commit as `--sha`;
  - re-capture `project/Summer Schedule Builder Card.dc.html` from the built card (the same
    page and area, cards open), first copying the prototype to
    `project/archive/2026-12 pre-schedulebuilder/Summer Schedule Builder Card.dc.html`
    (`copy_file`), so the interactive design stays readable;
  - `publish_files` (mode patch, `base_version` from `list_files`), then `design:verify` on
    each file with `--remote` and `--sha`. Update design-sync.md's write list and capture
    commands for both files.

B16. **Verify Phase 1** (see Verification) and commit with explicit paths. Then:

**→ STOP. `/implement` runs its adversarial review (its step 5b), then ends its turn here and
waits for the user's review of the English card.** Nothing below runs until they confirm the
wording.

### Phase 2 — Every other locale

Scope: the chrome catalogs in `TRANSLATED` (`src/lib/i18n.ts`: `es`, `bn`, `ht`, `te`, `fr`,
`fa`, `it`, `hi`, `ar`; `en` done in Phase 1) **and** the prose overlay for `summer-programs`
in `PROSE_TRANSLATED` (the same nine). They are different layers; both are needed here.

1. **Chrome.** Add `cards.summer-programs.scheduleBuilder` and the whole
   `summerPrograms.builder` object to each of `src/locales/{es,bn,ht,te,fr,fa,it,hi,ar}.json`.
   Keep interpolation names and plural suffixes (`_one`/`_other`, plus each locale's
   forms). Times and dates in these strings come from interpolation, never typed.
2. **Prose overlay.** Re-extract `summer-programs` for each locale and translate every new
   or changed Providence Day string: the 2027 catalog (`desc`, `categoryLabel`,
   `gradeLabel`, `dayLabel`, `weeks`, `intro`, `headline`, `subhead`, flags), the refreshed
   Cost Planner, and `scheduleBuilder` (`headline`, `subhead`, `aside`, `fees`, `flags`).
   Follow `.claude/docs/prose-translation-architecture.md` for the mechanism and each
   locale's `prose-translation-<lang>.md` for its register and traps: figures copied
   char-for-char, `S1`-style session codes and dates carried through as the rollout docs
   say for `weeks`, lakh/crore grouping for `hi`/`te`, RTL isolates added at render for
   `fa`/`ar` (never stored in data), area names in prose use each locale's `topics.<slug>`.
   Rebuild the overlay files under `src/data/overlays/summer-programs.<lang>.json`.
3. **Spot-check `es` and `hi` by hand** in the browser (the standing two-locale choice),
   plus `ar` for RTL: banner, week view, month view, estimate and the printed sheet.

## Files touched

| File | Change |
|---|---|
| `source-material/summer-programs/providence-day/Providence Day - Summer Programs - Camp Catalog.md` | planning entry added (done); rewritten for the full 2027 slate (A2) |
| `source-material/summer-programs/providence-day/*.pdf` | 2027 brochure + planner, local only, gitignored (A1) |
| `src/data/schools.json`, `.claude/docs/*` notes | regenerated by ingest (A3) |
| `src/data/summer/providence-day.ts` | 2027 catalog (every row + builder fields), 2027 Cost Planner, new `scheduleBuilder` |
| `src/data/metricValues.ts` | PD `summer-weeks`, `summer-camps`, `summer-ages`, `summer-care-span` |
| `src/lib/summerMatrix.ts` | drop PD `'sample'` note; check PD overrides |
| `src/data/summerPrograms.ts` | new types, `scheduleBuilder` card, `hasScheduleBuilder` |
| `src/lib/summerSchedule.ts` | new pure rule engine |
| `src/lib/format.ts` | `hourRange`, `hourLabel`, `sessionDates`, `dayLabel`, `monthLabel`, `weekdayShort` |
| `src/components/SummerScheduleBuilder.tsx` | new card body + print sheet |
| `src/components/SummerPrograms.tsx` | export `Lead`/`RichText`/`Flags`/`highlight`; dispatcher case |
| `src/pages/SchoolDetail.tsx` | builder guard, `WIDE_SUMMER_CARDS` |
| `src/index.css` | `su-sb-*` / `su-sbp-*` block, print rules, named page |
| `src/locales/en.json` | card title + `summerPrograms.builder.*` (Phase 1) |
| `src/locales/{es,bn,ht,te,fr,fa,it,hi,ar}.json` | same keys translated (Phase 2) |
| `src/data/overlays/summer-programs.<lang>.json` + work files | Phase 2 prose |
| `src/data/newContent.ts` | card NEW entry |
| `scripts/i18n_fields.mjs` | SKIP `dates`, `compactPrefixes` |
| `scripts/summer_schedule.test.mjs`, `scripts/fixtures/summer_schedule_fixture.mjs` | new unit tests + fixture |
| `scripts/check_summer_builder.mjs` | new build check |
| `scripts/audit_summer_builder.mjs` | new browser audit (see Verification) |
| `package.json` | `test:summerbuilder`, `check:summerbuilder` (in build), `audit:summerbuilder` |
| `scripts/card_link_names.json` | `check:cardlink -- --update` |
| `.claude/docs/DATA-SCHEMA.md` | `npm run schema` |
| `scripts/data_dependents.json`, `scripts/audit_scope.mjs` | dependents / audit scope |
| `.claude/docs/design-sync.md` | card coverage row, capture commands, write list |
| Design project files | `Summer Programs Section.dc.html`, `Summer Schedule Builder Card.dc.html` (+ archive copy) |
| `.claude/plans/schedulebuilder.md`, `.claude/plans/INDEX.md` | implementation notes, status |

## Verification

### Phase 1 — English

Data (after Part A):
- [ ] `npm run check:consistency`, `npm run check:matrices`, `npm run check:metrics` — clean
- [ ] Row count in the record, in `providence-day.ts` and in the `summer-camps` cell agree
      (one script, printed in the PR)

Engine and data:
- [ ] `npm run test:summerbuilder` — all 14 tests pass, including $4,425 / 2 and $3,855 / 0
- [ ] `npm run check:summerbuilder` — clean; the hand-run negative test fails with the
      `amount` message and passes again once restored
- [ ] `npx tsc -b` — clean (trust `tsc -b`, not `--noEmit`)
- [ ] `npm run build` — succeeds (includes `check:summerbuilder`, `check:cardlink`,
      `check:newcontent`, `check:schema`, `check:chrome`, `check:live`, `check:runtime`,
      `check:spelling`, `check:flags`)
- [ ] `npm run check:chrome` lists the new keys as awaiting translation (exit 0), none
      missing everywhere

Browser (needs `npm run build && npx vite preview`):
- [ ] **`npm run audit:summerbuilder`** (new, committed, headless by default, logs to a file,
      never piped through `tail`). With Playwright it: stubs `window.print` via
      `addInitScript` (counts calls); opens `/school/providence-day/#summer-programs/the-summer-schedule-builder`;
      asserts the card opens empty (no example, banner neutral, print disabled with the
      "Add a camp" reason); builds a plan through the UI from the live data (a full-day camp
      in one session; two overlapping morning camps in another; After Care on an AM-only
      week), and checks that the displayed total equals the engine's `summary()` on the same
      picks, that the banner is `role="alert"` with 2 items each containing "Conflict", that
      the print buttons are disabled with the conflicts reason; fixes both conflicts and
      checks the ok banner and enabled print; tabs through the controls and asserts focus
      stays on the control used after Add, Remove, care toggles and grade chips; clicks Print
      and asserts `window.print` was called once, `<html>` has `su-sb-printing`, and under
      `emulateMedia({ media: 'print' })` `#su-sb-print` is displayed while every other body
      child is `display: none`; generates `page.pdf({ format: 'Letter' })` and asserts **1
      page** for that plan; repeats print in dark theme and asserts the sheet's computed
      background is white and text `rgb(29, 31, 32)`; fires `afterprint` and asserts the class
      and sheet are gone; and asserts Ctrl+P (print media with no click) shows the dossier
      with no `#su-sb-print`. Runs in `en`, and in `ar` for RTL layout.
- [ ] `npm run audit:mobile` — scoped default reaches the new card (render code changed, so
      it widens itself; let it); no overflow at 320/360/390px with every card open
- [ ] `npm run audit:cardlink` — new card id equals its name, lands in view, opens (headed:
      warn the user before it opens windows)
- [ ] `npm run audit:newcontent` — the card's NEW flag on day 1, gone on day 31
- [ ] By eye, light and dark: empty state, the conflicts state, the clean state, week view,
      month view (Session 1's missing Monday May 31 shows hatched in a May row or is outside
      June as designed; Session 6's missing Monday July 5 shows hatched), phone width 900/560
      breakpoints, focus rings visible
- [ ] By eye, a real print preview in Chrome **and Safari** (named `@page` support), saved as
      PDF: one page, black on white, matches the `sbp-*` layout
- [ ] The dossier print-out is unchanged: Ctrl+P on the Providence Day page still prints every
      card open in the screen theme

Design:
- [ ] `design:verify` passes for both re-captured files

### Phase 2 — Locales

- [ ] `npm run check:chrome` — no keys awaiting translation
- [ ] `npm run check:live`, `npm run check:runtime`, `node scripts/check_work_integrity.mjs` (the only check
      that asks whether prose is in the right language; it skips untracked work files, so
      `git add` the new ones first) — clean
- [ ] Per locale: `check_figures.py --topic summer-programs`, `npm run check:sepdrift --
      --lang <code>`, `npm run check:digits` (scoped to new work) — clean or explained
- [ ] `npm run check:dates`, `npm run check:moneytext`, `npm run check:fr`, `check:bidi`,
      `check:fa`, `check:hi` — clean
- [ ] `npm run audit:daterender`, `npm run audit:moneyrender`, `npm run audit:rtlpunct`,
      `npm run audit:mobile` — scoped default (render code changed in Phase 1 only; these are
      data/overlay changes, so scoped is right)
- [ ] `npm run audit:summerbuilder -- --lang es,hi,ar` — totals match the engine; the
      printed sheet is one Letter page in each
- [ ] Hand spot-check in `es` and `hi` (and `ar` for RTL): conflict and note sentences read
      naturally, times and dates are localized with Western digits, the print sheet is
      translated

## Risks

| Risk | Mitigation |
|---|---|
| The 2027 brochure's session marks are glyphs that do not extract (as in 2026) | Decode as in 2026 and verify against a rendered page image; cross-check every row against the nine live session pages |
| The live session pages and the brochure disagree on a block or session | Brochure is the price source; record the disagreement as TO VERIFY, flag dev-only, let the school's live page win for sessions/blocks if it is newer (standing rule: live page beats PDF) |
| Full slate (~170 rows) makes the catalog long | It scrolls in `.as-scroll`, as today; the filters do the narrowing |
| Re-writing the catalog strands every PD summer overlay entry | Expected: Phase 2 re-translates the PD summer block in full; `check:live` shows stale entries until then |
| Named `@page` unsupported in an older browser | The sheet still prints alone (the `html` class does that); only margins/size fall back |
| Safari's `window.print()` returns before printing | The class is removed on `afterprint`, not after the call |
| Brand-red accent close to conflict red | The word "Conflict" on every conflict; distinct `--su-sb-bad` tones from the design |
| Prerender renders the builder body (closed `<details>` bodies render) | The card opens empty and the sheet mounts only on click, so the static HTML is the empty state |

## Open questions

- **Does 2027 keep the lunch rule** (included for a full-day camp or two half-days)? — owner:
  `/implement` at A2. **Default:** if the live page says so, keep the rule; if it changes,
  change `lunchIncluded` in the engine and the fee note, and tell the user.
- **Does a multi-week production exist in 2027, and is it still billed once?** — owner:
  `/implement` at A2. **Default:** model whatever the brochure prints with `run`; if there is
  none, the `run` code stays (tested by the fixture) and PD data simply has no `run`.
- **Does a camp belong to several categories?** The app keeps one `category` token per row.
  **Default:** one token, as today; the builder uses the catalog's own chips.
- **Online registration close time for 2027** ("9am the Friday before each session" in 2026).
  **Default:** carry it into the aside only if a 2027 page says it; otherwise leave it out.

## Implementation notes

Phase 1 built 2026-12-19/20 on `feat/summer-schedule-builder`. Deviations from the plan, and
what the 2027 data answered:

**Open questions, answered from the 2027 pages.**
- Lunch rule: unchanged (Parent Info: "Lunch is INCLUDED for campers registered for a full
  day-camp OR 2 half-day camps during the same Session"). The engine rule stands.
- Multi-week camps: three, found from the brochure's merged cells (one label across several
  session columns): CK's Disney's Moana Jr. (S2–S4) and Beauty and the Beast Jr. (S5–S7),
  $1,310 each, auditions; and **IDEAS: Battle Bots! (S4–S5, $900)**, which its page prices
  "$450 per week ($900 total for both weeks)". All three use `run`, billed once.
- Categories: one token per row, the first of the school's categories in the order Day
  camp, Sports, Music/Theater, STEM, The Arts, Academic; the rest file under games.
- Registration close: Terms & Conditions 2027 still say 9am on the Friday before each
  camp, so the aside keeps it.

**Data (Part A).**
- 194 priced rows, 157 distinct names, 245 camp-session offerings, 49 NEW, 15 price points,
  all counted by script. The 2027 brochure prints its session marks as text (AM/PM/FD), not
  the 2026 Wingdings glyphs; columns were assigned by x-coordinate, merged cells found from
  the filled rectangles, NEW from red pixels on a 200 dpi render, and pages 3 and 5 checked
  by eye. Every row matched a live session-page camp; 9 camps differ on which session page
  lists them and 17 on grades. The brochure is used, and each disagreement is a TO VERIFY
  line plus one dev-only verify flag. That is an exception to "the live page beats the PDF",
  approved by the user at review pass 1 (2026-12-20). For sessions, the live pages contradict
  themselves and the brochure's prices only fit its own sessions; for grades, the brochure
  prints each row's grades beside its price and sessions, while the pages give grades only in
  a summary line. Neither source is dated against the other, so "newer" (in the first draft
  of this note) was dropped.
- Four brochure names lost their commas ("CAMMP: Mathematics-and Coding Program", "CK's
  Glitter-and Goals", "CK's Sticky-Science Art", "Cooking 101: Skils for Life"); the site's
  titles are used and the record says so.
- No extended-hour camps in 2027 (the 2026 8am–5pm Charger Chill and 8am–12pm girls
  basketball rows are gone). So the Cost Planner's `chill` tier was dropped and a
  `fullday4` tier ($450, four-day full day, 14 rows) added; `premium` is now "Specialty
  full day" (Athena's Path, the one $595 camp). The `premium` category chip went with it,
  and its `Premium specialty` alias in `summerMatrix.ts`.
- The Camp Planner PDF prints Session 5 as "SHORT DAY" / "Between"; the brochure grid
  prints ordinary AM/PM/FD for Session 5. Brochure used; TO VERIFY in the record.
- `summer-weeks` gained a Providence Day qual saying its figure is the 2027 season (the
  row note still reads "summer 2026" for the other schools).
- The PDFs were renamed to the `<School> - <Topic> - <Subtopic>` convention so the ingest
  titles them cleanly; the manifest order was restored to HEAD's, and the eleven other
  summer notes, which changed only their "Rebuilt" date, were left out.

**Code (Part B).**
- `format.ts`: the no-camp-day helper is `dayDateLabel` (SummerPrograms.tsx already has a
  local `dayLabel`), plus `dayOfMonth` and `longDate`. In RTL a time or date is wrapped in
  a first-strong isolate (FSI), not `money()`'s LRI: fa/ar times are RTL text.
- **RTL crash found in the browser, fixed:** `localized()` runs `isolateFigures()` on every
  string leaf in fa/ar, which wrapped the digits of `'2027-06-01'` and made every date an
  Invalid Date, taking the whole Summer section down in fa and ar. `dates` and
  `compactPrefixes` joined `NO_TRANSFORM_KEY` in `src/lib/localizeData.ts`.
- Chrome strings that hard-coded "4" became count-based (`daysCount`, `tabShortWeek`), so a
  school with another short-week length needs data only. The audition note no longer says
  "in May" (that is Providence Day's data); it reads "Check the audition dates before you
  register." The printed "Before you register." paragraph is the data `aside` plus a chrome
  disclaimer.
- `compactPrefixes` are `['IDEAS: ', "CK's "]` (2027 names use "IDEAS:").
- The schema generator reads one-line object types as their first field only, so
  `CampOffering` and `BuilderSession` are written across lines.
- `check:chrome` does not list new keys awaiting translation: it audits skipped fields that
  promise a chrome key (memory: not a new-key gate). The plan's expectation was wrong.
- `audit_scope.mjs` needed no change: a component or CSS change already widens every scoped
  audit to the full sweep.
- `npm run build` stops at `check:live` until Phase 2 (360 stale entries: 306
  summer-programs, 54 metric-values, the rewritten Providence Day English). Every gate
  after it was run on its own and passes.
- `audit:cardlink` was run `--headless --only providence-day` rather than headed.
- Not run here: a Safari print preview (named `@page`) — left for the user's review.
- **Rows, not offerings, for a same-session morning and afternoon.** The Decision expected a
  camp offered both morning and afternoon in one session to be one row with two offerings
  (two Add buttons). The 2027 brochure prints those as separate rows, so each is its own
  catalog row with one offering (six camps have 2–3 rows this way). `offerings` still allows
  two in one session and the engine and check handle it; no 2027 row uses it.
- The generated note `.claude/docs/summer-programs/providence-day.md` ends "…[truncated]":
  the record (45,477 characters) is over `build_docs.py`'s 45,000-character cut, as ten other
  notes are. The record itself is whole.
- Beyond B15's two files, the review passes re-captured Compare Schools - Summer Programs
  (Providence Day's 2027 cells; the developer's pick), Home (source document count) and
  Providence Day School (the new card header). Providence Day School, at 97,882 bytes, is the
  new largest verified write (`ONE_FILE_PROVEN`).

### Adversarial review 2026-12-20

- **Pass 1** (reviewed `cbfe23f0`): 7 found, 7 confirmed, 0 rejected, 7 fixed, 0 declined.
  - R1 goto focus did not land on the session tab (must-fix) — fixed.
  - R3 catalog intro "appears once per price" false for six camps (must-fix) — fixed.
  - R2 brochure used over the live pages against the standing rule (should-fix) — fixed as an
    exception the developer approved; "newer" claim dropped.
  - R6 Compare row notes said 2026 only (should-fix) — fixed.
  - R4 `note_shortWeek` hard-coded "Four-day" (minor) — fixed.
  - R5 no verify flag for the planner's Session 5 / four name-derived descriptions (minor) — fixed.
  - R7 PUBLICATION GAP flag placed outside "How this is priced" (minor) — fixed.
- **Pass 2** (fix diff `cbfe23f0..8363bd3d`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0
  declined; plus one item the reviewer put out of scope (the Compare Summer Programs design
  file), which the developer picked and was fixed.
  - Design files captured before the fixes (must-fix) — fixed (re-captured at `e6181474`).
  - Exception reasons covered sessions only (minor) — fixed.
  - Compare note explained rows by price only (minor) — fixed.
- **Pass 3** (fix diff `8363bd3d..203b6461`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0
  declined.
  - Compare note "offered both morning and afternoon counts as two rows" false for five camps
    (must-fix) — fixed ("in the same session").
  - design-sync Index / As Built index not updated (should-fix) — fixed; Home and Providence
    Day School found behind the app while fixing it and re-captured.
  - Generated notes stale after the record's wording fixes (should-fix) — fixed (re-ingest).
- **Pass 4** (fix diff `203b6461..93725e6d`): 1 found, 1 confirmed, 0 rejected, 1 fixed, 0
  declined; one side remark rejected (MEMORY.md already read 97,882).
  - Plan Decision vs shipped rows for same-session AM/PM (minor) — fixed, **not re-reviewed**
    (the note above).
- Open: none.

### Phase 2 (2026-12-20)

- **Chrome:** `cards.summer-programs.scheduleBuilder` and the 137-key `summerPrograms.builder`
  object added insert-only to the nine catalogs (only `-` lines are trailing commas); Arabic
  carries all six CLDR plural forms (209 keys), its dual absorbing the numeral.
- **Prose:** `i18n_splice_work.mjs` per locale: summer-programs 1,441 kept / 247 added / 117
  dropped (the 2026 Providence Day rows), metric-values 1,677 / 7 / 6. 28,062 shipped
  translations byte-identical. Nine parallel translators, each in a private folder writing
  one output file, applied centrally by `of` stamp.
- **Kreyòl dates (render fix, found by `audit:daterender`):** ICU has no `ht` data, so `Intl`
  resolved `ht` to en-US and every builder date and time printed English ("Jun 1 – 4").
  `format.ts` now builds Kreyòl dates from a month/weekday table in the NOTES.md house form
  (`1ye–4 jen`, `28 jen–2 jiyè`) and keeps the design's `9am–12pm` times. Only the builder
  uses these helpers.
- `audit:summerbuilder`'s print-reason check now takes the form for 2 from the catalog
  (`Intl.PluralRules`), so Arabic's numeral-free dual passes.
- `check_work_integrity.mjs` reports a string-count "violation" per spliced file (it assumes
  counts never change); its language-identity test was run by hand over every new string:
  0 foreign-script strings in all nine locales.
- `check:digits`: one report, ar `2-week run` → "فترة من أسبوعين" (dual), kept as a
  grammatical rewording. `i18n:leaks`: only the per-session hours codes, legitimate keeps.
- `audit:moneyrender` reports two `$1,000` figures in Charlotte Catholic's live Latest News,
  which is never localized by design; not a finding.
