---
name: transportlatin
title: Add Charlotte Latin to Transportation & Carpool with a new Bus Routes & Stops layout, the departure board, teach the skill that layout, and correct Latin's After School dismissal times
status: implemented
phases: 2
created: 2026-12-25
branch: feat/transportlatin
prs: [655]
---

# Transportation & Carpool — Charlotte Latin School, and the departure board

## Goal

Charlotte Latin becomes the fourth school in the Transportation & Carpool area. A parent finds their
stop and sees when the bus leaves it in the morning, and when buses leave school for it in the
afternoon. The routes card is a new layout, the **departure board**, because none of the three
existing ones fits. `/transportation-and-carpool` learns it as a fourth standard layout. Latin's After
School card stops giving two dismissal times.

It worked when all 23 schedule rows on the page match the research record, both forms of the board
match the design page, and the other three schools' cards have not changed.

## Context

- **Read first:** `src/data/transportation/README.md`, `src/data/transportation.ts`,
  `src/data/transportation/providence-day.ts` (the file to copy the shape of),
  `src/components/PickupDayChart.tsx`, `src/components/ServiceAreaCard.tsx` (the component to copy the
  width handling of), `src/lib/useCardWidth.ts`, `scripts/check_transportation.mjs`, and
  `.claude/plans/daychart.md` with `servicemap.md` (the last two layout builds, notes included).
- **What Latin publishes.** For each stop, the time a morning bus **leaves the stop** and the times
  buses **leave school**. It never says when a bus reaches school or reaches a stop.
- **Why the other layouts fail.** A stop grid needs 13 morning columns (the limit is 10), and as route
  lines nearly every route would be one stop, the school and a NOT STATED chip. The Day chart draws a drop-off
  time, which Latin does not give, and never shows a time at school, which Latin does. The
  service-area map is for places with no times.
- **The route count is 21** and there are 23 rows: Route 3 uses one stop in the morning and another in
  the afternoon, and Route 10 has two stops. `routeCountProblem()` matches `21 bus routes` or `21
  routes`, so the card must not say "21 numbered bus routes" as its only mention.
- **`npm run check:transportation` fails on the working tree now**: the research folder exists and the
  data file does not. Step 8 clears it.
- **After School is out of date.** `src/data/afterSchoolPrograms/charlotte-latin.ts` prints "dismissal
  2:55 or 3:05" and "dismissal 3:20 or 3:30". The school's 2026–27 bus FAQ settles it: classes end at
  2:55 (grades 1–5) and 3:10 (Middle and Upper School), and the buses leave at 3:05 and 3:20.
- The bus fares in Financial Aid (`src/data/financialAidReports.ts` ~1437 and ~1451) already match the
  record. They need registering, not editing.

## Decisions

From the user, 2026-12-25 ("lets go with your recommendations … just remember to make it very visual
appealing for the bus card like the other schools"):

- **The departure board**, and the whole section ships together.
- **Registration deadline prints June 5.** Ask the School quotes the sign-up site's June 20.
- **The Lower School activity bus prints 4:30 pm.** Ask the School quotes the Transportation page's 4:45.
- **The After School correction is in this plan.**

Made while planning:

- **The card renders one form at a time, chosen from its own width** with `useCardWidth`, as the grid and
  the map do. The design page switches with a container query and holds both forms.
- **The columns are derived from the data, never typed twice.** Morning columns are the times the rows
  use. Afternoon columns are a typed list, because each has its own grades.
- **Columns are in order, not to scale.** 1:30 and 3:05 sit side by side.
- **Freedom Park's morning stop prints no address.** Two pages give two.
- **A morning time with no grade beside it stays lit for every rider.** The school does not say who may
  take it.
- **Classes use `dp-`.** Nothing in `src` uses that prefix.

**Differences from the design page** (list them again in the Phase 1 report):

1. "Freedom Park" is the stop's name both times. "Morning stop" and "Afternoon stop" move to the
   translated line under it, because a stop name is never translated.
2. "All 7 stops" with a figure, and "The same buses each day", so the words work for any school.
3. The sentence on two morning times moves out of the starred note. The grades already sit under
   those times.
4. One form is in the page at a time, and paper always gets the block form.

## Approvals needed

None outstanding. The user approved the layout on 2026-12-25 and asked for a more visual version. The
design page now holds that version, and the user has not commented on it yet. If they ask for a change
before the build, change the design page first and build to that. Anything else new (a card, an icon
in a grid cell, another layout) is a proposal page and a stop. Deploying stays the user's call.

## Source material

- `source-material/transportation/charlotte-latin/Charlotte Latin - Transportation & Carpool - Official Site Research.md`
  — written and re-verified 2026-12-25, uncommitted. L1–L17 below are its source IDs, and every URL
  comes from its table. `/implement` commits and ingests it.
- **The design:** `project/Transportation & Carpool Section - Proposal - Charlotte Latin.dc.html` in the
  design project (slug `61c27c59-5840-4642-8db0-3a225d662262`), artifact version `1798242745-b648`,
  121,352 bytes, sha256 `f234201edd6108b88d5db3fbd271ed1ec1ea2eb0b08388dbd743908f4575bbc8`.
  Link: <https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Transportation-Carpool-Section-Proposal-Charlotte-Latin>.
  The board is the first card. The section under "The approved section, unchanged" is Country Day's.

## Out of scope

- Compare rows, any other school, and any other change to After School or Financial Aid.
- Settling what the school's own pages state two ways.
- What the record marks **Held** (conduct rules, cameras, the walking form, Remind codes, lost and
  found, the summer camp bus) or **LEAD** (the 2022–23 portal page, the old carpool document, old
  handbooks).

## The data shape

Add to `src/data/transportation.ts`, written out in full, since `gen_data_schema.mjs` reads types as text.
Never put a non-exported type after an exported union.

```ts
/** A group of grades the "Your rider" picker offers. `name` is the button: 'Lower School, TK–5'. */
export type TransportRider = {
  id: string
  name: string
}

/** One column of buses leaving school. `riders` are the picker ids that may take it. `starred`
 *  puts a * by the grades, and `starNote` explains it. */
export type TransportSchoolDeparture = {
  id: string
  time: string                    // '3:05 pm'
  grades: string                  // 'TK–5', never translated
  kind: 'dismissal' | 'activity'
  riders: string[]
  starred?: true
}

/** When a bus leaves a stop in the morning. `grades` and `riders` only when the school limits it. */
export type TransportStopDeparture = {
  time: string                    // '7:05 am'
  grades?: string
  riders?: string[]
}

/** One stop. `route`, `stop` and `address` are the school's own, never translated. `detail` is ours,
 *  for a stop with no plain address. `afternoons` holds ids from `leavesSchool`. */
export type TransportDepartureStop = {
  route: string                   // '21'
  stop: string
  address?: string
  detail?: string
  mornings: TransportStopDeparture[]
  afternoons: string[]
}

/** A run of stops under one heading. `shared`: every stop has the same buses, so the board draws one
 *  line and lists the stops as tiles. */
export type TransportDepartureGroup = {
  name: string
  shared?: true
  note?: string
  rows: TransportDepartureStop[]
}

/** When a bus reaches school, or reaches a stop. This layout exists because no page says. */
export type TransportArrivals = {
  status: 'notStated'
  question: string
}

/** The departure board. */
export type TransportDepartures = {
  riders: TransportRider[]
  leavesSchool: TransportSchoolDeparture[]
  groups: TransportDepartureGroup[]
  starNote?: string
  arrivals: TransportArrivals
}
```

`TransportRoutesCard` gains `departures?: TransportDepartures`. Its comment becomes "one of four".

## The board, as drawn

`src/components/DepartureBoard.tsx`, rendered by `RoutesBody` when `data.departures` exists. The design
page is the reference for every size and color. What must survive the build:

- **Picker** "Your rider": `as-filters rv-pick` buttons, "All grades" and then `riders`. Not rendered with
  fewer than two riders. A choice fades every time that rider cannot take. It hides nothing, and it
  survives a change of form.
- **Legend:** circle = bus leaves your stop; square = bus leaves school; hatched swatch = time the
  morning bus reaches school, NOT STATED; fading line = time the bus reaches your stop, NOT STATED.
  Leave out an item the school has no use for (no morning buses, no circle).
- **Wide form**, a real `<table>` with a header cell for every column: route badge, stop and address
  (216px); the morning columns; a hatched "At school" column (74px); the dismissal columns; the activity
  columns. Zone headers have an icon and a color: light gold tint with a sunrise, navy with a sun, a softer
  navy with a moon. The line starts at the stop's first circle, runs dashed across the school column, on
  through the squares, and fades out after the last one. A half with no bus holds a MORNING ONLY or AFTERNOON
  ONLY chip.
- **Narrow form:** one block per stop. An AM line has every morning column, and a PM line every afternoon
  column with its grades, so times line up from block to block.
- **`shared` group:** one line, with a walking icon as its badge, then a tile per stop, then the group's
  note. The walking icon is right only for walk-up stops, which is what `shared` means here; say so in the
  type's comment.
- **Under the board:** the starred note, then the hint about empty columns, then the card's `note`.

**Which form.** New `src/data/transportationDepartures.ts` (no React, no glob, no value import of
`transportation.ts`, so plain Node can run it):

- `boardColumns(departures)` → morning times in clock order, then dismissal and activity columns.
- `boardMinWidth(departures)` = 216 + 74 + 42 per time column, rounded up to the next 10. Latin has 12
  columns, so **800px**.
- `MAX_HALF = 6`: the most columns either half may have. More than that is unreadable at 320px.
- `boardForm(width, min)` → `'board' | 'blocks'`.
- `routeNumbers(departures)` → the distinct `route` values.

Reuse `clock()` and `minutesOf()` from `src/data/transportationPickups.ts`. The card uses `useCardWidth`
with a zero-height strip, `'blocks'` as the narrow value, exactly as `ServiceAreaCard` does. A closed card, the
pre-rendered page and paper therefore all hold the blocks.

**For screen readers,** the drawn line, dots and chips are `aria-hidden`. Each stop's header carries one
`rv-sr` sentence: route, stop, when buses leave the stop, when they leave school, each with its grades. The
picker does not change it. A shared group's sentence sits on its one line.

**Styles** in `src/index.css`, beside the `pv-*` rules: port the page's `dp-*` rules, minus `.dp-note`,
`.dp-below` and the container query. The design page's `<style>` block has them. Then:

- **RTL.** `.is-tail::after` and the legend key use `linear-gradient(to right …)`. Add `:root[dir=rtl]`
  versions that run `to left`. Everything else is already logical (`inset-inline`, `border-inline`).
- **Dark.** The page only knows `[data-theme=dark]`. Follow how `src/index.css` writes the `pv-*` and `sa-*`
  dark rules, the system-preference case included. The light-blue morning header needs its darker mix there.
- **Fonts.** Stop names set the family to `"Barlow Condensed", var(--heading)`. Check the heading font first
  and use the variable alone if that already is it.
- **bn, te, fa, hi, ar:** add the uppercase and tracked labels (`.zh-sch b`, `.dp-times .dp-corner`, `.dp-zi b`) to the
  no-tracking, taller-line list near line 6990.
- **Print:** `print-color-adjust: exact` on the badges, squares, zones and hatching.
- Keep the `prefers-reduced-motion` rule. No fixed colors.
- **A digits-only `<bdi>` runs left to right**, so position the wrapper, never the `<bdi>` (the Day chart's bug).

**Strings** in `src/locales/en.json`, under `transportation`:

| Key | English |
|---|---|
| `code.afternoonOnly` | AFTERNOON ONLY |
| `legend.leavesStop` / `legend.leavesSchool` | bus leaves your stop / bus leaves school |
| `legend.reachesSchool` / `legend.reachesStop` | time the morning bus reaches school / time the bus reaches your stop |
| `departures.yourRider` / `.allGrades` | Your rider / All grades |
| `departures.routeAndStop` / `.atSchool` | Route and stop / At school |
| `departures.morning` / `.morningSub` | Morning / leaves your stop, am |
| `departures.dismissal` / `.dismissalSub` | End of day / leaves school, pm |
| `departures.activity` / `.activitySub` | Activity buses / leave school, pm |
| `departures.tally_one` / `_other` | {{count}} stop / {{count}} stops |
| `departures.tallyMorning_one` / `_other` | {{count}} stop / {{count}} stops, earliest bus first |
| `departures.shared_one` / `_other` | {{count}} stop / All {{count}} stops |
| `departures.sharedSub` | The same buses each day |
| `departures.hint` | A line crossing an empty column means no bus at that time. |
| `departures.sr.stop` | Route {{route}}, {{stop}}. |
| `departures.sr.leavesStop` / `.leavesSchool` | Leaves this stop at {{times}}. / Leaves school at {{times}}. |
| `departures.sr.timeFor` | {{time}} for {{grades}} |

`code.am`, `code.pm`, `code.morningOnly` and `code.notStated` exist. For the list of times in a sentence, follow
`src/components/SummerScheduleBuilder.tsx:186` (`Intl.ListFormat`; Kreyòl has no Intl data, so see how that
file handles `ht`).

## Steps

### Phase 1 — English

1. **Branch and check the design.** `feat/transportlatin` from an up-to-date `main`. `list_files` on the design
   project. **If it fails, stop and ask the user to reconnect the Claude artifacts connector.** If the page's
   sha256 differs from the one above, read it again and report what changed. View it at 1280 light and dark, 390
   and 320 before writing any CSS. If the build day is later than 2026-12-25, re-open L1, L2 and L3 in Claude in
   Chrome, check every printed value and add a dated `### Re-verification`. The live page wins. Read L3's public
   text only: never type into it or sign in.

2. **Types, helper, component, styles, strings:** everything under *The data shape* and *The board, as drawn*.
   `RoutesBody` in `src/components/Transportation.tsx` gets the new branch. Fix the comments that say the routes
   card holds "one of three". `src/data/transportationAsk.ts`: `departures.arrivals.question` comes after
   `pickups.schoolTimes`, before the cost cells; update its comment.

3. **Test page**, `src/dev/BusRoutesHarness.tsx`, with its header list:
   - `departures`: all row kinds, a shared group, a starred column, long names, an address in no form;
   - `departures-am` and `departures-pm`: one half only, so no school-to-stop line on the missing side;
   - `departures-full`: six morning and six afternoon columns, with 40-character stop names;
   - `departures-no-riders`: no grades published, so no picker;
   - `departures-few`: two morning and two afternoon columns, so the board fits a much narrower card.

4. **Check**, `scripts/check_transportation.mjs`, new rule 12, and add it to the header comment. It fails when:
   - `departures` sits beside `groups`, `pickups` or `places`;
   - a time is not a clock time, a morning is not `am`, or a school departure is not `pm`;
   - `leavesSchool` repeats an id, is out of clock order within a `kind`, holds a column no stop uses, or an
     activity column comes before the last dismissal column;
   - a stop names an `afternoons` id that does not exist, out of column order, or twice;
   - a stop has no bus at all, two mornings out of order, or two mornings without grades on both;
   - a `riders` id is unknown, or a listed rider is on no column;
   - a morning has `grades` without `riders`, or the reverse;
   - a stop repeats (same route, stop and address), or has neither `address` nor `detail`;
   - rows are out of order: earliest bus first, then by name; a `shared` group by route number;
   - a `shared` group's rows differ in any time, or it has under two rows;
   - a starred column has no `starNote`, or the reverse;
   - either half has more than `MAX_HALF` columns ("a design change");
   - `compare.busService.routes` is not the number of distinct routes on the board;
   - `arrivals` has no question, or the school has no Ask card.

   Teach rule 6 (a routes card with stops on a board is not empty) and the count line the new shape. Add a
   `layouts` line: `charlotte-latin: departure board from 800px, 23 stops`. Prove **every** failure with a broken
   copy through `TRANSPORT_DIR`, reading which message printed, then diff the copy back.

5. **Registries.**
   - `scripts/i18n_fields.mjs`, after the Day chart block. **True:** `routes.departures.riders[].name`,
     `.leavesSchool[].time`, `.groups[].name`, `.groups[].note`, `.groups[].rows[].detail`,
     `.groups[].rows[].mornings[].time`, `.starNote`, `.arrivals.question`. **False:** `.riders[].id`,
     `.leavesSchool[].id`, `.grades`, `.kind`, `.riders[]`, `.groups[].rows[].route`, `.stop`, `.address`,
     `.afternoons[]`, `.mornings[].grades`, `.mornings[].riders[]`, `.arrivals.status`. Run
     `i18n_audit_skips.mjs` afterwards.
   - `scripts/audit_scope.mjs` ~124: add `src/data/transportationDepartures.ts`.
   - `scripts/gen_data_schema.mjs` ~1218–1330: the rule text (from *Exact changes to the skill*), and in the
     per-school table one line per stop, as the Day chart has: `Route 5 · Trinity Presbyterian` →
     `7:20 am, 7:25 am / 1:30 pm, 3:05 pm, …`, plus `Arrival times` → `not stated`.
   - `scripts/data_dependents.json`, `transportation`: `transportationDepartures.ts` under `auto`.

6. **Ingest** the record with the `ingest-source-material` skill. Read the generated note and
   `src/content/transportation/charlotte-latin.json` for names. Keep the `src/data/schools.json` diff to this topic.

7. **Nothing in the other three schools' files changes.** If a type change forces one, stop and rethink the type.

8. **`src/data/transportation/charlotte-latin.ts`**, exported as `charlotteLatin` and registered in `PROGRAMS`.
   The header names the record, says why the board, and lists what was left out (Held, LEADs, the drivers, phone
   numbers). Content is in the next section.

9. **After School**, `src/data/afterSchoolPrograms/charlotte-latin.ts`:

   | Where | Change |
   |---|---|
   | header comment, lines 7–14 | the two Transportation pages no longer make the dismissal time an open question; one published anomaly remains, the pricing rows |
   | line 46 | `dismissal 2:55` |
   | lines 56, 65 | `dismissal 3:10` |
   | lines 57, 66 | `startFrac: frac(15, 10)` |
   | "Activity buses" fact | "4:30 p.m. for Lower School. The 5:30 and 6:00 p.m. buses are for Middle and Upper School." |
   | "Two Transportation pages" fact | label "Afternoon buses", text "Buses leave a little after classes end: 1:30 p.m. for TK and Kindergarten, 3:05 p.m. for TK–5 and 3:20 p.m. for Middle and Upper School." |
   | `verify` flag | rewrite: L2 (read 2026-12-25) gives 2:55 and 3:10 as dismissals and 3:05 and 3:20 as bus times; L1 still says 4:45 for the Lower School activity bus and L5 is last year's page |
   | `gap` flag on before-school care | "The school does not list any before-school care. In the morning, the library opens at 7:30 a.m. The last morning buses leave their stops at 7:25." |
   | `sources` | add L2, "Charlotte Latin — 2026–27 Bus Transportation FAQ"; remove the Admissions Transportation page, which only holds last year's times |
   | line 250 | "Front carpool, back to Hawks’ Club, or the Lower School activity bus at 4:30" |
   | line 346 | "… The Lower School bus leaves at 4:30, and the later buses at 5:30 and 6:00." |
   | "different dismissal times" watch-out | "**Two pricing rows break the pattern** every other row follows, so confirm those prices." |
   | checklist 1 | "between dismissal at 3:10 and the 5:30 activity bus" |
   | checklist 2 | "Does the Lower School activity bus leave at 4:30 or 4:45? The bus FAQ says 4:30, and the Transportation page says 4:45." |

   Then grep the file for `3:05`, `3:20`, `3:25`, `3:30` and `4:45`. The 4:45 p.m. that ends the full-day
   program and the enrichment window is a different fact and stays. In
   `source-material/after-school/charlotte-latin/Charlotte Latin - After School - Redesign Research 2026.md`, leave
   the old lines and add a dated correction under `## Method`, then re-ingest that topic.

10. **Dependents, `scripts/data_dependents.json`.** Add Charlotte Latin to the `transportation`,
    `financial-aid-tuition` and `after-school` entries: bus fares $1,900 and $950, activity buses $550, $80 and
    $160; dismissals 1:30, 2:55 and 3:10, buses 3:05 and 3:20, activity buses 4:30, 5:30 and 6:00, library 7:30.
    Run `npm run test:dependents`.

11. **NEW flag, `src/data/newContent.ts`**, Transportation & Carpool block:
    `{ kind: 'area', school: 'charlotte-latin', area: 'transportation', addedOn: '<merge day, UTC>' }`.

12. **The skill and its documents** (next section), then `npm run schema`.

13. **Verify**, then **re-capture the design project** per `.claude/docs/design-sync.md`, with `--headless`:
    - new page `Transportation & Carpool Section - Charlotte Latin`: `--area transportation`, `--cap 200000`, and
      `--fit` so it holds both forms (follow Cannon's command; `--fit-views '1280,390' --fit-breaks '799'`);
    - remove the approved `… - Proposal - Charlotte Latin` page and rename its `project/compat.json` entry, as Cannon's
      was in plan `transportcannon`. Keep `report` exactly as read;
    - *Home* (Latin gains an area, one more source document), and `app-css/` (it must stay four chunks);
    - `As Built - Index.md`, and `design-sync.md`: the inventory, a card row for the departure board, the command.

    `publish_files` (`patch`), `read_file`, then `npm run design:verify` on each file. Compare the built card with
    the approved page at 1280 light and dark and at 390, and list every difference.

14. **Commit** with explicit paths, the research record included. Push, and compare `git rev-parse HEAD` with
    `git ls-remote origin feat/transportlatin`. Set the INDEX row to `English shipped`. The report repeats: found
    with no place in the design; marked NOT STATED (arrival times, sibling fare, aid for the bus, carpool line,
    student drivers); design proposals (the departure board, approved); the routes layout and why; the
    differences from the design page.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the rendered English.**
Nothing below runs until they confirm the wording. For every bug that review finds, check whether
`DATA-SCHEMA.md` needs a rule for it, and say so either way.

### Phase 2 — Every other locale

1. **Chrome:** the new `transportation.*` keys in the other nine catalogs, with each language's plural forms.
2. **Prose**, for each `PROSE_TRANSLATED` locale (`es bn ht te fr fa it hi ar`), by stamp from a fresh extract:
   `transportation`, plus the changed units of `after-school`. Method:
   `.claude/docs/prose-translation-architecture.md` and `src/data/overlays/NOTES.md`.
   - Key the map by English text. Reuse the wording the three shipped schools use for the same term.
   - Keep names as published: every stop, street and lot, Fly Zone, Hawks’ Club, Talons, Remind, Family Directory,
     Lower School, Middle School, Upper School. "Walk-Up Only" is the school's term: keep it and explain it in brackets.
   - Digits stay char-for-char. Only am/pm changes, in the form the shipped schools use. Dates translate.
   - In fa and ar, put a street name before its house number in a sentence (plan `transportpd` found this the hard way).
3. **Checks and browser passes** (below). Then the PR with `--body-file`, re-date the NEW entry to the merge day in
   UTC, `gh pr merge --squash --delete-branch`, check out `main`, pull, and flip the INDEX row to `Implemented` with
   the PR link. **Do not deploy.** Say it is merged and ready to deploy, and stop.

## The content for `charlotte-latin.ts`

`colors: { brand: '#12294f', gold: '#9BDDFF' }` (the pair Latin's Learning Support section uses). Wording may be
tightened, but add no new fact.

**Lead.** strong: "Getting to school at Charlotte Latin: 21 bus routes serve stops from Charlotte Country Club to
Ballantyne and Waxhaw. Activity buses leave school at 4:30 pm, 5:30 pm and 6:00 pm." muted: "Families sign up online
every year, first come, first served. Registration for 2026–27 closed on June 5."

**Tiles.**

| Value | Label | Note |
|---|---|---|
| `21` | bus routes | 20 run at the start or end of the school day; one is for activity buses only |
| `$1,900` | round trip, each rider | 2026–27, the same at every stop; one way is $950 |
| `5:30 pm` | activity bus, grades 6–12 | another leaves at 6:00 pm; the Lower School one leaves at 4:30 pm |
| `June 5` | deadline to register for 2026–27 | registration opened May 18 |

### `routes` (L1, L2)

headline: "Charlotte Latin runs 21 bus routes. Find your stop to see when the bus leaves it in the morning and when
buses leave school for it in the afternoon."

`riders`: `ls` "Lower School, TK–5" · `us` "Middle and Upper School, 6–12".

`leavesSchool`:

| id | time | grades | kind | riders | starred |
|---|---|---|---|---|---|
| `d130` | 1:30 pm | TK–K | dismissal | ls | |
| `d305` | 3:05 pm | TK–5 | dismissal | ls | |
| `d320` | 3:20 pm | 6–12 | dismissal | ls, us | yes |
| `a430` | 4:30 pm | TK–5 | activity | ls | |
| `a530` | 5:30 pm | 6–12 | activity | us | |
| `a600` | 6:00 pm | 6–12 | activity | us | |

starNote: "* The 3:20 buses also take Lower School riders who wait in Fly Zone for an older brother or sister. Fly Zone
is free, and Lower School teachers supervise it." Write the clock as `3:20 pm`.

**Group 1, "Stops with a morning bus"** (L = grades TK–5, riders `ls`; U = grades 6–12, riders `us`):

| Route | Stop | Address | Leaves the stop | Leaves school |
|---|---|---|---|---|
| 21 | Charlotte Country Club | 2465 Mecklenburg Ave. | 6:45 am | 3:20 |
| 10 | Ballantyne Country Club | 11120 Ballantyne Crossing Ave. | 7:05 am | 3:05, 3:20 |
| 3 | Freedom Park | detail: "Morning stop. Ask the school which address." | 7:05 am | — |
| 2 | Westminster Presbyterian | 101 Colville Rd. | 7:05 am L, 7:25 am U | 1:30, 3:05, 3:20 |
| 6 | Myers Park Country Club | 2415 Roswell Ave. | 7:10 am | — |
| 4 | Myers Park Methodist – Pembroke | 2300 Pembroke Ave. | 7:10 am L, 7:25 am U | — |
| 1 | Christ Church | 1412 Providence Rd. | 7:15 am | — |
| 9 | Harris YMCA | 5900 Quail Hollow Rd. | 7:15 am | 3:20 |
| 7 | Providence United Methodist | 2810 Providence Rd. | 7:20 am L, 7:25 am U | 3:05, 3:20 |
| 5 | Trinity Presbyterian | 3115 Providence Rd. | 7:20 am L, 7:25 am U | 1:30, 3:05, 3:20, 4:30, 5:30, 6:00 |
| 8 | Carmel Presbyterian | 2048 Carmel Rd. | 7:25 am | 3:05, 3:20 |
| 17 | JCC | 5007 Providence Rd. | 7:25 am | 3:05, 3:20 |
| 10 | Kohl’s | 601 Sherman Pl, Waxhaw | 7:25 am | 3:05, 3:20 |

**Group 2, "Afternoon-only stops":**

| Route | Stop | Address | Leaves school |
|---|---|---|---|
| 3 | Freedom Park | 1908 East Blvd; detail: "Afternoon stop" | 1:30, 3:05, 3:20 |
| 13 | Cornwell Center | 2001 Roswell Ave. | 3:05, 3:20, 4:30, 5:30, 6:00 |
| 16 | Museum Place | detail: "Beside the Mint Museum, off Hempstead Pl." | 4:30, 5:30 |

**Group 3, "Walk-Up Only stops"**, `shared`, each at 3:05 and 3:20: 11 Sherwood, 2601 Sherwood Ave. · 12 Hampton, 2515
Hampton Ave. · 14 Scotland, 1417 Scotland Ave. · 15 Hertford, 1626 Hertford Rd. · 18 Silver Bell, detail "On Arbor Way at
Silver Bell Dr." · 19 Beresford, 4010 Beresford Rd. · 20 Lemon Tree, 2515 Lemon Tree Ln.
note: "You may not drive to these stops to pick up a rider, and an adult must walk Lower School riders home."

arrivals.question: "What time does each bus reach school in the morning, and what time does it reach each stop in the
afternoon?"

note: "Routes and times can change. Each one needs at least 14 riders, and some may be combined or canceled. Morning riders
should be in their seats five minutes before the bus leaves. The school says it cannot guarantee afternoon arrival times."

verify: 23 rows, 21 route numbers (Route 3 has a different stop each way, Route 10 has two) · L1 says morning buses leave from
7:00, but L2 has one at 6:45 · L1's Cornwell line still says "2:55 p.m. and 3:33 p.m. only", and L6 mentions a 2:55 bus · L2 is linked
from the registration page (L3), not from L1 · Freedom Park's morning address differs between L1 and L2.

### `cost` (L1, L2, L14)

headline: "A year of round trips costs $1,900 in 2026–27, whichever stop you use. One way costs $950."

| Icon | Title | Value | Text |
|---|---|---|---|
| arrow | Round trip | `$1,900` | For each rider in 2026–27. The price is the same at every stop. |
| arrow | One way | `$950` | For each rider in 2026–27. |
| clock | Sports activity bus | `$550` | Each sports season in 2026–27, for Middle and Upper School students without a round-trip seat. The school gives two answers for one-way afternoon riders, so ask. |
| clock | Talons or enrichment bus | `$80` | Each session in 2026–27, for students without a round-trip seat. |
| clock | Play practice bus | `$80` | Each Upper School or Lower School play in 2026–27. A Middle School play is $160. |
| people | Brothers and sisters | NOT STATED | The bus pages give one price for each rider and do not mention a lower one for a second child. question: "Is there a lower bus fare for a second child?" |
| people | Financial aid | NOT STATED | The school lists the bus with its optional costs. It does not say whether financial aid can help pay for it. question: "Can financial aid help pay for the bus?" |

note: "The full bus fee is due by credit card when you register. If your Upper School student will get a driver’s license before
January 2027, register for the full year. You can then ask for a half-year refund."
verify: L5, the Admissions page, still shows 2025–26 fees ($1,800, $900, $450).

### `late` (L2, L3, L6)

headline: "Activity buses leave school at 4:30 pm for Lower School, and at 5:30 pm and 6:00 pm for grades 6–12."

| Chip | Title | Text |
|---|---|---|
| when `4:30 pm` | Lower School activity bus | For TK through grade 5. It stops at Trinity Presbyterian, the Cornwell Center and Museum Place, beside the Mint Museum. |
| when `5:30 pm` | Middle and Upper School | Three buses leave at this time, one for each of those three stops. Seats may be limited, so some riders may need the 6:00 pm bus. |
| when `6:00 pm` | Middle and Upper School, last bus | One bus stops at Trinity Presbyterian first and then the Cornwell Center. It does not go to Museum Place. |
| word `WHO RIDES` | Any student in an after-school activity | Students can sign up even if they do not ride a regular route. Hawks’ Club counts. |
| word `SPORTS` | Sign up every season | Middle and Upper School athletes register again for each sports season. Sign-up for the fall buses began August 1. |
| word `PRIORITY` | Regular afternoon riders choose first | Students who have already paid for an afternoon route get first choice of activity bus route and time. |

verify: L1 says 4:45 p.m. for Lower School; L2 and L6 say 4:30.

### `signup` (L2, L3)

headline: "Registration for 2026–27 closed on June 5. Seats went first come, first served, and families sign up again every year."

| Chip | Title | Text |
|---|---|---|
| when `May 18` | Registration opened | Online, at 8:00 pm. |
| when `June 5` | Registration closed | At 5:00 pm, for the 2026–27 school year. |
| word `FULL YEAR` | Five days a week, all year | The school is only taking sign-ups for Monday to Friday, for the full year. |
| word `WAITLIST` | If your route is full | Register for your second choice, and join the waiting list for your first. |
| word `ALERTS` | Join the Remind app | Bus parents must sign up for Remind, the app the school uses to send bus alerts. |
| word `LATE BUS` | A late bus is excused | A student who gets to school late because the bus was late is excused. |
| word `CONTACT` | Who to ask about the bus | CLS Transportation, transportation@charlottelatin.org. |

verify: L3 says May 28 to June 20 with no year; L2 is titled 2026-27, and May 18, 2026 was a Monday · L3's email link is mistyped.

### `carpool` (L2, L6, L8, L9, L11, L12)

headline: "Lower School starts at 7:55 am, and Middle and Upper School at 8:15 am. The day ends between 1:30 pm and 3:10 pm,
depending on the grade."

| Icon | Title | Value | Text |
|---|---|---|---|
| clock | Library opens | `7:30 am` | It is open to students in every division. |
| clock | Lower School starts | `7:55 am` | TK through grade 5. |
| clock | Middle and Upper School start | `8:15 am` | Grades 6–12. |
| clock | TK and Kindergarten end | `1:30 pm` | The first afternoon buses leave at the same time. |
| clock | Grades 1–5 end | `2:55 pm` | Their buses leave at 3:05 pm. |
| clock | Middle and Upper School end | `3:10 pm` | Their buses leave at 3:20 pm. |
| people | Waiting for an older brother or sister | — | Lower School bus riders can wait in Fly Zone, free of charge, and ride home together on the 3:20 pm bus. |
| people | Finding a carpool | — | The Family Directory on the Parent Portal shows which families live near you. |
| parking | Student parking | — | The campus map marks lots P3–P4 for seniors, P5–P6 for juniors and P7 for sophomores. Seniors share theirs with staff and visitors. |
| parking | Visitor parking | — | The campus map marks lot P4 for admissions and other visitors. |
| car | Carpool line | NOT STATED | The public pages mention a front carpool, but not where each division loads or how the line works. question: "Where does each division load for carpool, how does the line work, and do we need a car tag?" |
| car | Student drivers | NOT STATED | The public pages do not say whether ninth graders may drive, or whether students need a permit. question: "May ninth graders drive to school? Do student drivers need a parking permit, and what does it cost?" |

note: "The school says dismissal times can change."
verify: L11, the map with the student lots, is titled 2020-21 but is still linked from the Campus Map page; L13 agrees on P4–P7 · the
current Family Handbook is not public.

### `ask`

headline: "Good questions to bring to a tour or an admissions call." asOf: "December 25, 2026", or Step 1's date. The five gap
questions come first (arrivals, siblings, aid, carpool line, student drivers). Then:

1. When does bus registration open and close? The bus FAQ says May 18 to June 5, but the sign-up site says May 28 to June 20.
2. Does the Lower School activity bus leave at 4:30 pm or 4:45 pm? The bus FAQ says 4:30, and the Transportation page says 4:45.
3. Where is the Freedom Park morning stop? The bus FAQ says 1332 Maryland Ave, and the Transportation page says 1600 East Blvd.
4. Do one-way afternoon riders pay for the activity bus? The bus FAQ says they do not, but the Transportation page lists a fee for
   anyone without a round-trip ride.
5. Which grades can take each morning bus? The school limits some times by grade.
6. Can a new family still sign up for the bus after registration closes?
7. When does bus registration open for 2027–28?
8. If our route does not reach 14 riders, what are our choices, and do we get our money back?
9. Where do Middle School bus riders wait if they arrive before their building opens?

**`compare`:** `busService` yes, 21; `roundTripFare` year, low `{ amount: '$1,900' }`, `2026–27`; `lateBus`
`{ status: 'time', time: '5:30 pm', from: 'campus' }`; `deadline` date, `June 5`, `2026–27`.

## Exact changes to the skill

`.claude/skills/transportation-and-carpool/SKILL.md`:

- **"three standard layouts" → four**, in the intro list, after the routes bullet:

  > - **It publishes when each bus leaves its stop, when buses leave school, or both, but no arrival times, and nearly every route is
  >   one stop**: the **departure board** (user, 2026-12-25, plan `transportlatin`, Charlotte Latin first). One row per stop: a
  >   circle when the bus leaves the stop, a square when a bus leaves school, and a "Your rider" picker by grade. A narrow card shows
  >   one block per stop. Its design is *Transportation & Carpool Section - Charlotte Latin*.

- **Step 1:** add that page to the pages read every run, wide and narrow.
- **Step 2 checklist, Routes and stops:** add "**what each time means**: leaving a stop, reaching school, leaving school or reaching a
  stop, in the school's words; which grades each time is for".
- **Step 3:** a departure table is the fourth record form: route, stop, address, each morning time with its grades, and each time a bus
  leaves school.
- **Step 4b table**, a row after "Ordered stops":
  `| Times buses leave each stop or leave school, no arrival times, mostly one stop a route | Departure board | routes.departures |`.
  And: "**The test between the board and the grid:** if the grid would have a NOT STATED chip at one end of nearly every route, use the
  board. A route with several timed stops in order still uses the grid. **Between the board and the Day chart:** an afternoon time that
  is a drop-off at the stop is the Day chart's; one that is a departure from school is the board's."
- **Adapting without asking**, a bullet: any number of stops; up to six times in each half; no activity buses; one half only; no picker when
  the school gives no grades; a group of stops that share the same buses drawn as one line.
- **Design changes**, a paragraph: more than six times in a half; different times on different days; a school that gives arrival times for
  some stops; a shared group that is not walk-up.
- **Step 5:** the coverage row's `layout:` list gains "departure board".
- **Verification every plan carries**, a bullet: every circle and square matches the record in both forms; no arrival time or ride length
  appears; the picker fades only times that rider cannot take; every stop is on the board once.
- **New section "What the fourth build settled"**: the rule above; read a timetable from its HTML cells, because flattened text loses which
  column a check mark is in; a dismissal time and a bus time can both be right (2:55 and 3:05), so check After School for the two mixed
  up; a school's bus FAQ can be linked only from its registration page.
- **Step 0:** Charlotte Latin is the fourth school.

Mirror the layout rule in: `src/data/transportation/README.md` (school order, the "picks the shape" table, a data-rules bullet, the `dp-*`
classes, rule 12, Latin's restated figures), `scripts/gen_data_schema.mjs`, `CLAUDE.md` (*Transportation & Carpool research area*: the
school list, the `dp-*` classes, the shapes sentence, one short paragraph on the board), `.claude/SKILLS.md`,
`.claude/docs/skills-guide.html` (republish to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>, then read it back) and the
memory note `transportation-area-name.md`. Afterwards `grep -rn -i "three standard\|one of three\|three shapes"` over those files must find
only dated history.

## Files touched

| File | Change |
|---|---|
| `source-material/transportation/charlotte-latin/…Official Site Research.md` | written at planning; committed here |
| `source-material/after-school/charlotte-latin/…Redesign Research 2026.md` | edit — dated correction |
| `src/data/transportation/charlotte-latin.ts` | new |
| `src/data/transportationDepartures.ts`, `src/components/DepartureBoard.tsx` | new |
| `src/data/transportation.ts`, `transportationAsk.ts`, `transportation/README.md` | edit |
| `src/components/Transportation.tsx`, `src/dev/BusRoutesHarness.tsx`, `src/index.css`, `src/locales/en.json` | edit |
| `src/data/afterSchoolPrograms/charlotte-latin.ts`, `src/data/newContent.ts` | edit |
| `scripts/check_transportation.mjs`, `i18n_fields.mjs`, `gen_data_schema.mjs`, `audit_scope.mjs`, `data_dependents.json` | edit |
| `src/data/schools.json`, `src/content/**`, `.claude/docs/**` notes, `DATA-SCHEMA.md` | generated |
| `CLAUDE.md`, `.claude/SKILLS.md`, the skill, `skills-guide.html`, `design-sync.md` | edit |
| the other nine `src/locales/*.json`; `src/data/overlays/{transportation,after-school}.<lang>.json` and work files | Phase 2 |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` and `npm run build`. `check:live` fails until Phase 2 on the reworded After School strings only, as in earlier two-phase
      plans; run the checks after it on their own. `check:transportation` reports 4 schools and every rule-12 negative test printed its own
      message.
- [ ] **The board against the record, by script from the rendered page:** at 1280 and at 390, read every row's route, stop, address, morning
      times with grades and afternoon times, and compare with the record's 23-row table. Both forms must match it exactly. The one planned
      gap is Freedom Park's morning address.
- [ ] **Times and fares:** every `am`/`pm` time and every `$` figure in `charlotte-latin.ts` appears in the record. List anything unmatched.
- [ ] No arrival time, drop-off time or ride length anywhere on the card.
- [ ] **Picker:** Lower School fades 5:30, 6:00 and the 6–12 morning times, and leaves 3:20 lit. Middle and Upper School fades 1:30, 3:05,
      4:30 and the TK–5 morning times. The choice survives narrowing the window. It works by keyboard.
- [ ] **Card widths** 799 and 800: the form changes there, with no console error, and closing and reopening the card keeps it right. No
      sideways scroll at 1280, 1024, 390, 360 or 320.
- [ ] Beside the design page at 1280 light, 1280 dark and 390: badges, zone colors, icons, hatching, dashes and fading ends all present.
- [ ] Every `departures*` fixture, wide and at 320, light and dark; `departures` in `?lang=fa`: the board mirrors, the lines still run from
      stop to school to stop, and the fade points away from the last square.
- [ ] Print preview: blocks, with colors, no block split across pages.
- [ ] Screen-reader tree: one sentence per stop, no bare times.
- [ ] Country Day's, Cannon's and Providence Day's cards match `main` in text and screenshot.
- [ ] After School: the Middle and Upper School bars start at 3:10; no "3:20 or 3:30", "2:55 or 3:05" or stray 4:45.
- [ ] Every source link opened in Chrome. `npm run check:consistency -- --report` shows no new Latin conflict. `npm run check:plain` shows
      nothing new. No student or driver named in the record, data file, generated note or content chunk.
- [ ] `npm run build && npx vite preview`, then `audit:mobile -- --only charlotte-latin,charlotte-country-day,cannon,providence-day` and
      `audit:cardlink`. Log each to a file. The date and money audits run in Phase 2: this phase's strings are untranslated, so they would
      only report that.

### Phase 2 — Locales

- [ ] `npm run build` passes end to end.
- [ ] `check_figures.py` for both topics, `npm run check:sepdrift -- --lang <code>`, `npm run check:digits`, `npm run i18n:leaks -- --lang <code>`.
- [ ] `audit:moneyrender`, `audit:daterender` and `audit:mobile` at their default scope (component and CSS edits widen them by themselves);
      `audit:rtlpunct --lang fa` and `--lang ar`. Street abbreviations (`Ave.`, `Rd.`) are what that last one will catch.
- [ ] Real Chrome in all nine languages at 1280 and 390: zone headers, chips and group names fit. Read es, hi, fa and ar by eye.
- [ ] `npm run design:verify` on every re-captured file.

## Risks

| Risk | Mitigation |
|---|---|
| A parent reads a square as a drop-off time | The legend, the zone headers ("leaves school, pm"), the fading line and its NOT STATED chip |
| A mark lands in the wrong column | The page is compared with the record by script, in both forms |
| Long translated zone names break the 800px board | Checked in all nine languages; shorten the sub-line before shrinking type |
| `dp-*` rules leak into another table | Every rule sits under `.dp-table`, `.dp-lane` or a `dp-` class; the other schools are compared with `main` |
| The CSS spills into a fifth `app-css` chunk | `design-sync.md` says what to do: raise `CSS_CHUNK_MAX` |
| The school opens 2027–28 registration before the build | Step 1 re-reads L1–L3. A new school year is the user's decision, not a silent update |

## Open questions

None.

## Implementation notes

### Phase 1 — English (2026-12-25)

Built as planned. Where the build went beyond the plan's text or differs from it:

- **`grades` and `riders` are optional** on a bus leaving school, and `riders` is optional on the board, so a school that
  publishes no grades gets the board with no picker. The plan listed that case under *Adapting without asking*, but its types
  did not allow it.
- **A zone with one or two columns** uses 63px columns and puts its icon above its name, so a short zone still fits its name.
  Charlotte Latin has no such zone.
- **The walk-up tiles sit inside the table** as a full-width row, so the list stays with its group for a screen reader.
- **The "Your stop" picker became a shared `ChipPicker`** (`src/components/GlancePrimitives.tsx`), used by the stop grid and the
  board. Country Day's card is unchanged: the same text, element positions and computed styles as `main` at 1280 and 390px.
- **`listText()` in `src/lib/format.ts`** joins the times in the screen-reader sentence, because the browser has no Haitian
  Creole list words and would print an English "and".
- **Rule 12 checks more than the plan listed:** the star note must open with "* ", a group may not be empty, a rider may not be
  listed twice, and the 21 routes must also be printed on the card.
- **The 21 routes are in the card's opening line**, not repeated in its note as on the design page.

### Adversarial review 2026-12-25

**Pass 1** (on `bb84ec25`): 9 found, 8 confirmed, 1 rejected, 8 fixed, 0 declined.

- #1 (R1, must-fix) After School said every bus leaves "a little after classes end"; the 1:30 bus leaves as TK and Kindergarten end.
  This plan's step 9 dictated the wording. **Fixed.**
- #2 (R3) The play practice fee lost its condition (students without a round-trip seat). **Fixed.**
- #3 (R4) The routes card showed NOT STATED chips without the line that explains them. **Fixed**: the standard legend line opens the
  board's legend, a fifth difference from the design page, which leaves it out.
- #4 (R5) Two school pages still mention a 2:55 bus and Ask the School did not ask. **Fixed**: one question added, 15 in all.
- #5 (R6) The schema doc's width rule left out the 63px columns. **Fixed.**
- #6 (R7) Signing Up said registration closed, then "is only taking sign-ups". **Fixed.**
- #7 (R8) "should be in their seats" where the school says "must". **Fixed.**
- #8 (R9) The screen-reader sentence dropped the star from "6–12*". **Fixed.**
- R2 The design re-capture and the index status had not landed. **Rejected**: that step was still running when the review began.

**Pass 2** (on the pass-1 fixes, `24891fd9`): 1 found, 1 confirmed, 0 rejected, 1 fixed, 0 declined.

- #1 (R1, minor) After School's new sentence said the 3:05 bus for TK–5 leaves ten minutes after classes end, but TK and Kindergarten
  end at 1:30 and only their Hawks' Club children take that bus. **Fixed**: the ten minutes now cover grades 1–5 and Middle and Upper
  School, and the Hawks' Club riders have their own sentence.

**Pass 3** (on the pass-2 fix, `1aa9b78a`): 0 found. No pass 4: nothing changed after it.

### Design project (2026-12-25)

`Transportation & Carpool Section - Charlotte Latin` and `Home` were captured at `1aa9b78a`, `app-4.css` was updated, and the
proposal page was removed (artifact version `1798245530-37bb`). See `.claude/docs/design-sync.md`.

### Phase 2 — Every other locale (2026-12-26)

- 125 new strings per locale (114 in `transportation`, 11 in `after-school`) and 27 chrome keys in nine catalogs, with
  the `_many` form in es, fr and it and all six Arabic forms. Matched to their English by stamp, never by position.
- **One layout fix, found by eye in Chrome.** On phones the AM and PM codes ran over the band in bn, te, hi, fa and ar,
  where they are whole words. Those five languages now put the code on its own line above the band (CSS only). English,
  es, fr, it and ht are unchanged. A script measured it: 13 or 26 of 26 bands were hit before the fix in each of the
  five, and 0 after it in all ten languages at 320, 390 and 800px.
- `audit:scope` widened every browser audit to the full sweep, because the branch changes `format.ts`, components and CSS.
- `check:work` exits 1 on any plan that adds strings (it compares counts with the last commit). A comparison by English
  text found no existing translation changed.
- `app-css/app-4.css` in the design project was updated for the new CSS. No page was re-captured: the English did not
  change.
- **Checks, all passing:** `npm run build`; `check_figures.py` for both topics; `check:sepdrift`; `check:digits` (0 to
  review); `check:runtime` and `check:live`; the money, currency, bidi, dates, fa, hi and fr checks. Full sweeps of
  `audit:daterender` (nine locales), `audit:moneyrender` (es, fr), `audit:rtlpunct` (fa, ar) and `audit:mobile` (320, 360
  and 390px, run again after the CSS fix).
- Phase 2 gets no adversarial review.
