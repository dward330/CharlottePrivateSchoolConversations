---
name: routelines
title: Bus Routes & Stops becomes a stop grid on a wide card and route lines on a narrow one, and the standard in /transportation-and-carpool
status: implemented
phases: 2
created: 2026-12-25
branch: feat/routelines
prs: [651]
---

# Bus Routes & Stops as a stop grid and route lines

**Approved by the user 2026-12-25** (they ran `/implement routelines` after the approval question).
It replaces a draft from the same day that had route lines only.

## Goal

The Bus Routes & Stops card stops listing stops as pills and arrows. A wide card shows a **stop grid**
(one column per stop, one row per route). A narrower card shows **route lines** (a marker at every
stop). Both share one data set and one "Your stop" picker. It worked when Charlotte Country Day's card
looks the same as the design page at every width, and `/transportation-and-carpool` captures the data
both layouts need for every later school. No other card changes.

## Context

- **Design, both pages opened 2026-12-25** at artifact version `1798213734-a40d` (slug
  `61c27c59-5840-4642-8db0-3a225d662262`):
  - `project/Transportation & Carpool Section.dc.html`, 55,718 bytes, sha256
    `a42e32a7f47cdb6d6291fb67dfe4374044ac63429ed7afb68123f870c6a0d38e`. **Build this card:**
    `class="rv-card"`, the grid in `.rv-wide`, the lines in `.rv-narrow`, the `rv-` rules in its
    `<style>`, and `pickStop()`. Both layouts were seen at several widths.
  - `project/Bus Routes Visual Options.dc.html`, sha256
    `843477bc82b7ab9411724742b1e2eb92d1d23260cda9f15fed2baa8fda75bf57`. Background: options A and B are
    the two layouts. **Ignore option C.**
- **Today's card** is `RoutesBody` and `Stops` in `src/components/Transportation.tsx`, on `ls-*` plus
  the `tr-*` pills (`src/index.css` ~8308). It draws `groups` (timed routes) and `areas` (places
  without times).
- **Two schools hold the area** (`PROGRAMS` in `src/data/transportation.ts`): Charlotte Country Day
  (`groups`: 12 routes, 41 timed stops) and Cannon (`areas` only: 17 place names in two rows, one NOT
  STATED row).
- **`--ink` is already the section's ink** inside `.ls-section` (~8129), gold-on-dark in dark mode, and
  the `as-filter` chips take it with no new rule.
- **Overlays key on a field path plus a hash of the English.** Keeping `stop` and `time` where they are
  means no translation moves.
- **Precedents:** a stateful filter with `aria-pressed` and `data-match` is `ServicesBody` in
  `src/components/LearningSupport.tsx` (~200). A `ResizeObserver` that waits for a closed card to get
  its first size is `CupTable` in `src/components/SportsProgram.tsx` (~352). A dev-only test page is
  `src/dev/SummerBuilderHarness.tsx`, wired in `src/main.tsx` ~80. A pure data helper that plain Node
  can import is `src/data/transportationAsk.ts`.

### What planning measured

The design, then a throwaway React version of this plan's card, were run inside the live Country Day
page in a browser. No project file changed.

- **The design works as drawn**: 320 to 1920px, light and dark, no sideways scroll. The longest time in
  any of the ten languages is 62px, and a column at its 78px minimum has room for 74.
- **The card is never wider than 924px.** Ten columns need 912px, so the 10-column limit is also what
  physically fits.
- **Which screens get the grid (Country Day):** windows about 858 to 900px wide, and about 1,076px and
  up. From 901 to about 1,075px the page's side contents list appears and narrows the card, so a
  1024px tablet gets route lines while a 900px window gets the grid. That is the width-of-the-card rule
  working as written.
- **Five things break on data or states the design page does not show:**
  1. A stop name of three or more lines runs into the row above in the lines layout, because its box is
     a fixed 32px.
  2. In the vertical layout a NOT STATED code jumps ahead of the marker.
  3. The vertical connecting line assumes equal row heights, so beside a tall name it misses its markers.
  4. A picked (bold) grid header can split a word in a narrow column.
  5. A card opened as a grid prints with split words on Letter paper.
- **The code in steps 4 to 6 fixes all five** and still matches the design: **0px difference** in every
  box compared (255 in the grid, 133 in the lines) at 1280, 1100, 900, 858 and 390px in English and at
  1280px in Arabic. An earlier pass of the same code, before fixes 4 and 5, also matched at 768px and
  at 390px in Arabic.
- **A picked stop survives the switch**: Westminster stayed picked, focused and correctly counted
  through 1280 → 1000 → 600 → 390 → 820 → 860 → 1280px.
- **Column order holds for Country Day**: morning 8 columns, afternoon 7, and none of the 12 routes
  doubles back. Its 12 routes and 41 stops match the research record's table exactly.

## Decisions

From the user's brief, 2026-12-25: the two layouts and when to use each; component state, never class
toggling by hand; one layout rendered at a time; the `rv-` look as drawn; the skill changes in step 12.

Made while planning:

- **JavaScript measures the card, and one value drives everything**: `grid`, `across` or `down`. The
  design's container queries are not copied, because they need both layouts in the page.
- **The grid's minimum width is `132 + 78 × columns`, rounded up to the next 10.** The formula alone
  gives 756px for 8 columns, and the design switches at 760. Rounding gives 760. The group with the most
  columns sets it for both groups.
- **A small school can get the grid on a phone.** With one or two stop columns the rule gives 210 or
  290px, and a 390px phone's card is 317px. This follows from "decide from the width of the card".
- **Keep the `rv-` class names** so the built card compares directly with the design. The hint's class
  stays `rv-grid-note`.
- **Migration only adds.** `stop` and `time` stay put. Each stop gains `id`, each group gains `columns`,
  and the card gains `stops`, the school's list of places. `campus` lives only in that list.
- **`columns: null` means no single order works.** More than 10 columns is not a flag: the order is
  stored and the code counts it. The check proves both, so nobody can set `null` by mistake.
- **`alsoWritten` records a second spelling** ("Cornwell" for Cornwell Center). The lines print each
  route's own spelling. The grid prints the place's name, since one column has one header.
- **The order of `stops` is the picker's order.** Country Day's follows the design.
- **One question per route, not per stop,** for missing times. `askQuestions()` shows an identical route
  question once.
- **Past five stops, route lines go vertical at every width, with the line capped at 420px on a wide
  card.** Uncapped, the time sits up to 700px from its stop name. This is the one difference from the
  brief. The grid shows any number of stops across.
- **Printing always uses route lines,** as the design's own CSS would on paper.
- **Singular wording:** "1 of 6 routes stops at Sugar Creek". The prototype always says "stop".
- **A group with one route keeps "1 route"** when a stop is picked, to avoid "1 of 1 routes".
- **Times stay in a plain `<bdi>`.** The digits read left to right; the Arabic or Farsi word for am/pm
  follows its own language's order. Forcing `dir="ltr"` would put it on the wrong side.
- **Legend markers show only when the card has them**, like the AM and PM codes.
- **No order published: no line and no grid.** Show the stop names as today's place pills (`areas`) with
  a NOT STATED row, "Order of the stops", and its question. If the school prints a time for every stop
  of a route, those times give the order; the record says so under `## Method`.
- **No NEW flag.** The card already exists.

## Approvals needed

Approving this plan approves:

1. The card as drawn, for every school with timed routes.
2. The states the design page does not draw: more than five stops (420px cap), a stop with no time, a
   long name. Step 2 draws them in the design project before the build.
3. **Cannon keeps its place pills.** See *Affected schools*.
4. The skill edits in step 12.
5. A small addition to the capture tool (step 11), so the design page keeps showing both layouts.

## Affected schools

| School | Stored today | What it needs | Layout it ends with |
|---|---|---|---|
| Charlotte Country Day | 12 routes, 41 timed stops, in order | **Converts fully, no re-research.** Add `stops` (8 places: 6 neighborhood, 2 campuses), an `id` on each of the 41 stops, and `columns` for both groups | **Grid** at 760px and wider; lines across from 561 to 759px; vertical lines at 560px and under |
| Cannon | 17 place names in two rows. No routes, order or times: they sit behind the My Cannon Portal login | **Cannot be converted.** Nothing published supports a line or a grid. No data change | **Neither.** It keeps the pills and NOT STATED row approved 2026-12-24 |

## Out of scope

- Every other card, the Compare rows, a map, Option C.
- New research on either school, and any third school.

## Steps

### Phase 1 — English

1. **Branch and design check.** `feat/routelines` from an up-to-date `main`. `list_files` on the design
   project; **if it fails, stop and ask the user to reconnect the Claude artifacts connector.** If the
   section page's sha256 differs from the one above, compare, and take any change to this card to the user.

2. **Draw the missing states first.** Add
   `project/Transportation & Carpool Section - Route States.dc.html` and its `compat.json` entry (keep
   `report` as read). Draw: a grid and lines with a stop that has no time; a three-line stop name in both;
   a six-stop route in lines on a wide card; a two-stop route; one group only. Use invented names,
   labelled as examples. It is a sibling page because step 11 overwrites the section page with a capture.
   `design:verify` both files.

3. **Types, `src/data/transportation.ts`.** Plain `export type X = { … }` blocks and exported unions,
   because the schema generator reads them as text. Write them multi-line, as the file does.

   ```ts
   /** A place buses stop: the picker's list, the marker's shape, the grid's header. Never translated. */
   export type TransportStopPlace = { id: string; name: string; campus?: true; alsoWritten?: string[] }
   export type TransportTimedStop = { id: string; stop: string; time: string; status?: never }
   export type TransportUntimedStop = { id: string; stop: string; time?: never; status: 'notStated' }
   export type TransportStop = TransportTimedStop | TransportUntimedStop
   export type TransportTimedRoute = { name: string; stops: TransportTimedStop[]; question?: never }
   export type TransportGapRoute = { name: string; stops: TransportStop[]; question: string }
   export type TransportRoute = TransportTimedRoute | TransportGapRoute
   ```

   `TransportRouteGroup` gains `columns: string[] | null`: the stop ids left to right, an order every
   route in the group follows, or `null` when no order works. `TransportRoutesCard` gains
   `stops?: TransportStopPlace[]` (required with `groups`; the check enforces it). Rewrite the header's
   arrow and pill rules. In `src/data/transportationAsk.ts`, put route questions first, identical ones
   once, then areas, cost and carpool.

4. **Layout rules, new `src/data/transportationRoutes.ts`.** Pure functions with type-only imports, so
   the component and the build check share one copy: `ROUTE_COLUMN = 132`, `STOP_COLUMN = 78`,
   `MAX_COLUMNS = 10`, `DOWN_MAX = 560` (570 as built, see *Implementation notes*), `LONG_ROUTE = 5`;
   `gridMinWidth(groups)`, or `null` when any group has no order or more than 10 columns;
   `layoutFor(width, gridMin)`; and `orderFor(routes)`, which returns one working order or `null` (a
   topological sort), for the check.

   **New `src/lib/useRoutesLayout.ts`**, the hook. This is the version that was tested:

   ```ts
   const [layout, setLayout] = useState<RoutesLayout>('across') // a closed card has no width yet
   useLayoutEffect(() => {
     const el = ref.current
     if (!el) return
     // A closed card measures 0: keep the last layout. flushSync swaps it before the browser paints.
     const apply = (w: number) => { if (w > 0) flushSync(() => setLayout(layoutFor(w, gridMin))) }
     if (el.clientWidth) setLayout(layoutFor(el.clientWidth, gridMin))
     const ro = new ResizeObserver(([e]) => { if (!matchMedia('print').matches) apply(e.contentRect.width) })
     ro.observe(el)
     const before = () => flushSync(() => setLayout('across')) // paper is too narrow for the grid
     const after = () => apply(el.clientWidth)
     addEventListener('beforeprint', before)
     addEventListener('afterprint', after)
     return () => { ro.disconnect(); removeEventListener('beforeprint', before); removeEventListener('afterprint', after) }
   }, [gridMin])
   ```

   A phone that prints goes to `across` too, which fits paper.

5. **CSS, `src/index.css`**, in the area's block after `.sg-year`. Remove `.tr-leg` and `.tr-arrow`,
   which nothing uses any more. Keep `.tr-stops`, `.tr-stop`, `.tr-stops-list` and `.tr-stops-more`
   (Cannon). Extend the block's comment. This is the tested CSS:

   ```css
   .rv-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
   .rv-pick{margin-bottom:12px}
   .rv-pick .as-filter:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
   .rv-grid-note{margin:-6px 0 14px;font-size:12.5px;line-height:1.5}
   .rv-dot{box-sizing:border-box;display:inline-block;flex:none;width:12px;height:12px;border-radius:50%;border:2px solid var(--ink);background:var(--bg);position:relative;z-index:1}
   .rv-dot.is-campus{border-radius:0;background:var(--ink)}
   .rv-time{font-family:var(--heading);font-weight:600;font-size:14px;font-variant-numeric:tabular-nums;white-space:nowrap}
   .rv-route-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
   .rv-route-name{font-family:var(--heading);font-weight:600;font-size:16px;line-height:1.3;min-width:0;overflow-wrap:anywhere}
   .rv-card [data-match]{transition:opacity .15s}
   .rv-card [data-match=false]{opacity:.3}
   /* route lines */
   .rv-route{display:grid;grid-template-columns:132px minmax(0,1fr);gap:6px 16px;align-items:start;padding:12px 0 10px;border-bottom:1px solid var(--border)}
   .rv-route .rv-route-head{padding-top:30px}
   .rv-line{display:grid;grid-template-columns:repeat(5,20%);grid-template-rows:auto auto auto;row-gap:5px;list-style:none;margin:0;padding:0}
   .rv-stop{position:relative;grid-row:1 / 4;display:grid;grid-template-rows:subgrid;justify-items:center;min-width:0;padding:0 6px;text-align:center}
   .rv-stop>*{grid-column:1}
   .rv-stop-name{grid-row:1;display:flex;align-items:flex-end;justify-content:center;min-height:32px;min-width:0;font-size:12.5px;line-height:1.25;overflow-wrap:anywhere}
   .rv-stop .rv-dot{grid-row:2}
   .rv-stop .rv-time{grid-row:3}
   .rv-stop::before{content:"";grid-row:2;grid-column:1;align-self:center;justify-self:start;position:relative;inset-inline-start:calc(-50% - 6px);width:calc(100% + 12px);height:2px;background:var(--ink)}
   .rv-stop:first-child::before{display:none}
   .rv-stop.is-campus .rv-stop-name{font-weight:600}
   .rv-stop.is-pick .rv-stop-name,.rv-stop.is-pick .rv-time{color:var(--ink)}
   .rv-stop.is-pick .rv-stop-name{font-weight:700}
   .rv-stop.is-pick .rv-dot{box-shadow:0 0 0 4px color-mix(in srgb, var(--ink) 25%, var(--bg))}
   /* a route drawn down the page: every route in a narrow card, and any with more than five stops */
   .rv-route.is-narrow{grid-template-columns:minmax(0,1fr)}
   .rv-route.is-down .rv-route-head{padding-top:0}
   .rv-route.is-down .rv-line{display:flex;flex-direction:column;gap:0;max-width:420px}
   .rv-route.is-narrow .rv-line{max-width:none}
   .rv-route.is-down .rv-stop{display:flex;align-items:center;gap:10px;padding:6px 0;text-align:start}
   .rv-route.is-down .rv-stop-name{order:2;flex:1;min-height:0;justify-content:flex-start}
   .rv-route.is-down .rv-dot{order:1}
   .rv-route.is-down .rv-time{order:3}
   .rv-route.is-down .rv-stop::before,.rv-route.is-down .rv-stop::after{content:"";position:absolute;inset-inline-start:5px;width:2px;height:auto;align-self:auto;background:var(--ink)}
   .rv-route.is-down .rv-stop::before{top:0;bottom:50%}
   .rv-route.is-down .rv-stop::after{top:50%;bottom:0}
   .rv-route.is-down .rv-stop:last-child::after{display:none}
   /* stop grid */
   .rv-grid{width:100%;border-collapse:collapse;table-layout:fixed}
   .rv-grid thead th{vertical-align:bottom;padding:4px 2px 8px;font-size:12.5px;font-weight:400;line-height:1.25;text-align:center;border-bottom:1px solid var(--border);overflow-wrap:anywhere}
   .rv-grid thead th.is-campus{font-weight:600}
   .rv-grid thead th:first-child,.rv-grid tbody th{width:132px;text-align:start}
   .rv-grid tbody th{padding:10px 0;font-weight:400;border-bottom:1px solid var(--border)}
   .rv-grid td{position:relative;height:54px;padding:10px 2px 6px;text-align:center;vertical-align:top;border-bottom:1px solid var(--border)}
   .rv-grid td .rv-dot{display:block;margin:0 auto 4px}
   .rv-grid td .ls-code{white-space:normal}
   .rv-grid td::before{content:"";position:absolute;top:15px;height:2px;background:var(--ink);display:none}
   .rv-grid td.is-through::before{display:block;inset-inline:0}
   .rv-grid td.is-first::before{display:block;inset-inline:50% 0}
   .rv-grid td.is-last::before{display:block;inset-inline:0 50%}
   .rv-grid .is-pick{background:color-mix(in srgb, var(--ink) 9%, var(--bg))}
   .rv-grid thead th.is-pick{color:var(--ink);font-weight:700}
   @media (prefers-reduced-motion:reduce){.rv-card [data-match]{transition:none}}
   ```

6. **Component, `src/components/Transportation.tsx`.** Delete `Stops` and the `isRtl` import.
   `RoutesBody` holds `const [pick, setPick] = useState<string | null>(null)` and the hook's layout, so a
   pick survives a layout switch. Treat a `pick` that is not one of this school's neighborhood stops as
   none, since the component survives moving between schools. New pieces, in the same file:

   | Piece | What it does |
   |---|---|
   | `StopPicker` | `as-filters rv-pick`, `role="group"` labelled by "Your stop"; "All" (existing key `cardLabels.filterAll`), then one `button.as-filter` per non-campus stop with `aria-pressed`. Shown only with more than one route **and** more than one neighborhood stop. It sits outside both layouts, so focus stays on the chip |
   | `StopMarker` | the circle or square, `aria-hidden` |
   | `StopTime` | the time in `<bdi className="rv-time">`, or the NOT STATED chip inside an `rv-time` span so it keeps its place |
   | `RouteHead` | route name and `DirectionChip` |
   | `StopGrid` | `<table className="rv-grid">` named by its group heading (`useId`); `<th scope="col">` per column, `<th scope="row">` per route; `is-first`, `is-through`, `is-last` from the route's first and last column; `is-pick` on the whole column; `rv-sr` text in every empty cell |
   | `RouteLines` | `rv-route` with `data-match`; `is-narrow is-down` when the layout is `down`, `is-down` past five stops; `<ol className="rv-line" role="list">` (Safari drops list semantics without the role); each `<li>` is name, marker, time |

   Reused as they are: `DirectionChip`, `NotStatedChip`, `NotStatedLegendItem`, `CardNote`,
   `VerifyNotes`, `SourceRow`, `AreaRow`, and the `ls-legend`, `ls-group` and `as-filter` classes. The
   grid hint shows only with the grid. The tally is `transportation.routes` with nothing picked, else
   `transportation.stopTally`, in an `aria-live="polite"` span. `hasGap` also counts untimed stops. The
   wrapper is a `<div className="rv-card" ref={ref}>` and appears only when the card has `groups`, so
   Cannon's markup does not change. Rewrite the file header's arrow and pill rules.

7. **Country Day's data, `src/data/transportation/charlotte-country-day.ts`.** Add `routes.stops` in
   this order, the matching `id` on all 41 stops, and `columns`. Change no `stop`, `time`, `name`,
   headline or note.

   | id | name | |
   |---|---|---|
   | `sugar-creek` | Sugar Creek | |
   | `charlotte-country-club` | Charlotte Country Club | |
   | `little-church` | Little Church | |
   | `covenant-presbyterian` | Covenant Presbyterian | |
   | `westminster` | Westminster | |
   | `cornwell-center` | Cornwell Center | `alsoWritten: ['Cornwell']` (Route #6) |
   | `cannon-campus` | Cannon Campus | `campus: true` |
   | `bissell-campus` | Bissell Campus | `campus: true` |

   Morning `columns`: the eight ids in that order. Afternoon: `bissell-campus`, `cannon-campus`,
   `cornwell-center`, `westminster`, `covenant-presbyterian`, `charlotte-country-club`, `sugar-creek` (no
   afternoon route serves Little Church, so it gets no column). Then compare the file with the record's
   *Routes and stops* table by script: 12 routes, 41 stops, identical.

8. **Strings and extractor.** `src/locales/en.json`, under `transportation`:

   | Key | English |
   |---|---|
   | `yourStop` | Your stop |
   | `legend.neighborhood`, `legend.campus` | neighborhood stop · campus |
   | `stopTally_one` | {{count}} of {{total}} routes stops at {{stop}} |
   | `stopTally_other` | {{count}} of {{total}} routes stop at {{stop}} |
   | `gridHint` | Find your stop’s column and read down it to see every bus that serves it. A line crossing an empty cell only joins that route’s stops. The bus does not stop there. |
   | `grid.route`, `grid.noStop`, `grid.notOnRoute` | Route · no stop here · not on this route |

   In `scripts/i18n_fields.mjs` `PATH_OVERRIDES`: `routes.stops[].id`, `.name`, `.alsoWritten[]`,
   `routes.groups[].columns[]` and `routes.groups[].rows[].stops[].id` false;
   `routes.groups[].rows[].question` true. `npm run i18n:report` before and after: no count moves and 0
   are unclassified.

9. **`scripts/check_transportation.mjs`.** Rule 3 skips an untimed stop and still requires the times
   around it to rise. Rule 5 counts a route with an untimed stop as a gap, and fails a route question
   with no gap. Two new rules for a card with `groups`:
   - **8, stops:** `stops` exists; ids and names are unique; ids are lowercase-with-hyphens; every route
     stop's `id` is in the list and its `stop` is that place's name or an `alsoWritten` spelling; every
     listed place and spelling is used; a route has at least two stops and visits none twice (a loop is a
     design change); an `am` route ends at a campus and a `pm` route starts at one, as the legend says.
   - **9, columns:** `columns` lists every stop the group serves exactly once and nothing else, and every
     route reads left to right in it. `null` fails when `orderFor()` finds an order, and the message
     prints that order.

   One negative test per rule through `TRANSPORT_DIR`, reading which message printed. The success line
   names each school's layout ("grid from 760px", "lines only: 11 columns").

10. **Dev-only test page.** `src/dev/BusRoutesHarness.tsx` at `/__dev/bus-routes/`, wired like the summer
    harness (DEV only, never in a build), rendering the real card on invented schools:
    `?fixture=edge` (six-stop route, two-stop route, no time, long names), `?fixture=no-order` (two routes
    that pass two stops in opposite orders), `?fixture=eleven` (11 columns), `?fixture=single` (one route,
    no picker), `?fixture=small` (two stops, the grid on a phone).

11. **Re-capture,** after the user approves the English page.
    - **The tool sees one layout.** `design:capture` copies the page at 1280px, so the section page would
      keep the grid and lose the lines, and the skill reads that page every run. Add an option to
      `scripts/design_capture.mjs`: `--fit ".rv-card" --fit-views 1280,800,390 --fit-breaks 760,571`. It
      reloads at each width with the card open, cleans each copy like the main capture, and places all
      three in the page behind container queries in the page's own `<style>`. One copy shows at a time.
      A run without `--fit` must write the same bytes as before.
    - Run `--css` first, then the capture command in `.claude/docs/design-sync.md` (~664) with the new
      option, `publish_files`, and `design:verify`. Record the command, card kind and log there.
    - **Compare the capture with the proposal** (keep a copy of the proposal first): boxes at 1280, 800 and
      390 in light, 1280 dark. Report every difference. One is certain: **the picker stops working on the
      design page**, because a capture has no script.
    - About 5 KB of the four `app-css` chunks is free and this adds about 4.1 KB. If a fifth chunk
      appears, raise `CSS_CHUNK_MAX`, as its comment says.

12. **The skill and the docs, same PR.** `.claude/skills/transportation-and-carpool/SKILL.md`: the edits
    under *Skill changes*. `scripts/gen_data_schema.mjs` ~1217 (the `{ stop, time }` and arrow paragraph),
    then `npm run schema`; `src/data/transportation/README.md` ("Stops are an ordered list", the
    class list, *Checks*); `CLAUDE.md`'s area section ("`tr-*` stop pills", the check's description);
    `.claude/SKILLS.md` (~914); `.claude/docs/skills-guide.html`, republished to
    <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Step 11 runs on their OK.

### Phase 2 — Every other locale

Chrome only: the nine other catalogs in `src/locales/`. **No overlay changes,** since no research prose
moved.

1. Add the new keys to `es bn ht te fr fa it hi ar`, with each language's own plural forms (copy the set
   each file uses for `routes_*`: `ar` six; `es`, `fr` and `it` also `_many`). In `fa` and `ar`, wrap
   `{{stop}}`, `{{count}}` and `{{total}}` in U+2068…U+2069, as `highSchoolPlacement.categoryLinked_*`
   does. Use each file's existing words for route and campus. In `ar`, read all six forms with a real stop.
2. Record the wording in `src/data/overlays/NOTES.md`, in the area's section.

## Skill changes (step 12), before and after

**1. The approved design** — *add after the paragraph ending "never 'Getting to School'."*

> **The standard for Bus Routes & Stops has two layouts** (user, 2026-12-25, plan `routelines`), both on
> that page: a **stop grid** when the card is wide enough, and **route lines** when it is not. They share
> one data set and one "Your stop" picker. A circle is a neighborhood stop, a square is a campus. States
> Country Day does not have (more than five stops, a stop with no time, a long name) are on
> *Transportation & Carpool Section - Route States*. Read both pages every run.

**2. The `routes` row of the card table**

- *Before:* "Groups (Morning / Afternoon); each row a route name, an AM or PM code, and every stop with
  its time in order; a legend; a note on how to read the times. A school with no public times shows rows
  of place names instead, and a NOT STATED row for the times"
- *After:* "**Stop grid or route lines.** A "Your stop" picker; a legend; groups (Morning / Afternoon) with
  every route, its AM or PM code, and its stops in driving order with their times; a note on how to read
  the times. A school that publishes places but no order shows place names as pills instead, with a NOT
  STATED row"

**3. The classes sentence** — *before:* "plus the area's own stop pills (`tr-stops`, `tr-stop`, `tr-leg`,
`tr-arrow`, `tr-stops-list`)" · *after:* "plus the area's own routes graphic (`rv-*`) and place pills
(`tr-stops`, `tr-stop`, `tr-stops-list`, `tr-stops-more`)"

**4. Adapting without asking** — *add:*

> - **The routes card:** any number of routes and stops; group names in the school's own terms; one group
>   when buses run one direction only; no picker when there is one route or one neighborhood stop; **route
>   lines at every width** when a group has more than 10 stop columns or no single column order works.

**5. Design changes need the user's approval** — *add after "a new stat pattern)…":*

> For the routes card, what neither layout shows well is a design change: a loop route, a route that
> splits, different schedules on different days, door-to-door service with no fixed stops.

**6. Step 1, `read_file` bullet** — *add:* "and `project/Transportation & Carpool Section - Route
States.dc.html`". *And:* "On the section page, read the Bus Routes & Stops card at three widths: the grid,
lines across, and lines down."

**7. Step 2, checklist row "Routes and stops"**

- *Before:* "every route, every stop and its time, morning and afternoon; how to read the times;
  early-release and half-day schedules"
- *After:* "every route, morning and afternoon; **every stop in the order the source gives it**, with its
  time and **the name exactly as that route writes it**; **which stops are campuses**; names that mean the
  same place; how to read the times; early-release and half-day schedules"

**8. Step 3, the research record** — *add after "per theme, every fact as a quote…":*

> - **a route table**, one row per route: its group, its name, then each stop in order as name and time,
>   with NOT STATED where the source prints no time;
> - **a stop list**: each place once, with a short id, the school's own name, neighborhood or campus, and
>   any other spelling its schedule uses ("Cornwell" for Cornwell Center), with the page that shows they
>   are the same place. If no page shows it, keep them as two stops and ask the school;
> - **where the order comes from**. If the source gives no order and no times that show one, say so: the
>   card then shows place names, never a line or a grid;
> - **the grid's column order**, from Step 4b.

**9. Step 4, re-verify** — *add:*

> For the routes card, check these against the source: the stops are in the order it gives, every time
> matches exactly, the campus markers are on the right stops, and the picker lists every neighborhood
> stop exactly once.

**10. New step after Step 4**

> ## Step 4b — work out the grid's column order
>
> For each group, find one left-to-right order of its stops that every route follows, then check every
> route against it. When several orders work, run morning from the farthest neighborhood to the campuses
> and afternoon in reverse. A stop no route in the group serves gets no column. Write the order in the
> record.
>
> The school uses **route lines at every width** when, in any group, no single order works or there are
> more than 10 columns. Record that with the reason: name the two routes that disagree, or give the column
> count. Never reorder a route's stops to make the grid fit.

**11. Step 5, the routes row** — *before:* "routes: n; stops with a time: n" · *after:* "routes: n; stops in
order: n; with a time: n; NOT STATED: m; places only: n; layout: grid and lines / lines only (reason) /
places"

**12. Step 6, the report** — *add a bullet:*

> - **The routes card's layout:** grid and lines, or route lines only, with the reason from Step 4b.

**13. Step 8, the brief** — *add a bullet:* "the route table, stop list and column order, ready to type into
`routes.groups`, `routes.stops` and `columns`". **"Verification every plan carries"** — *add:*

> - on the routes card: stops in the source's order, every time matching the source exactly, campus markers
>   on the right stops, every neighborhood stop in the picker exactly once;
> - every route reads left to right in the grid without doubling back;
> - the grid and the lines show identical stops and times, compared by script from the rendered page;
> - a stop picked in the browser stays picked when the window is narrowed.

**14. What the second build settled, last bullet**

- *Before:* "**Every stop is an outlined pill** on every school's routes card. An arrow stays on the same
  line as the stop it points to."
- *After:* "**Places without times are outlined pills.** Timed routes were pills with arrows until
  2026-12-25, when the stop grid and route lines replaced them (plan `routelines`)."

**15. New section after it:**

> ### What the stop grid and route lines settled (plan `routelines`)
>
> - **A stop has an `id`, a name as written, and a time.** `routes.stops` lists each place once; its order
>   is the picker's order. `campus: true` and `alsoWritten` live there only.
> - **Each group has `columns`**, or `null` when no order works. The card picks its layout from its own
>   width: the grid needs 132px plus 78px per column, rounded up to the next 10, and at most 10 columns. If
>   one group fails, both use lines.
> - **A stop with no published time** is `status: 'notStated'`, and its route carries the `question`. Never
>   estimate a time.
> - **`check:transportation`** fails on an id or spelling not in the list, a place no route uses, a stop
>   visited twice, a morning route that does not end at a campus, an afternoon route that does not start at
>   one, a route that doubles back in `columns`, and a `null` when an order exists.
> - **Country Day has the grid from 760px. Cannon has neither layout**: its public pages give places only.

The first-build list stays as written. It is marked as history.

## Files touched

| File | Change |
|---|---|
| `src/data/transportation.ts`, `src/data/transportationAsk.ts` | types, header, question order |
| `src/data/transportationRoutes.ts`, `src/lib/useRoutesLayout.ts` | new: layout rules, the hook |
| `src/data/transportation/charlotte-country-day.ts` | `routes.stops`, 41 ids, 2 `columns` |
| `src/components/Transportation.tsx`, `src/index.css` | the card |
| `src/dev/BusRoutesHarness.tsx`, `src/main.tsx` | dev-only test page |
| `src/locales/*.json` | 9 English keys, then nine catalogs |
| `scripts/check_transportation.mjs`, `scripts/i18n_fields.mjs`, `scripts/gen_data_schema.mjs`, `scripts/design_capture.mjs` | rules, paths, schema text, `--fit` |
| `.claude/skills/transportation-and-carpool/SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html`, `CLAUDE.md`, `src/data/transportation/README.md`, `.claude/docs/design-sync.md`, `.claude/docs/DATA-SCHEMA.md` | docs |

`src/data/transportation/cannon.ts` and every overlay stay unchanged.

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` and `npm run build` pass, and each negative test fails with its own message.
- [ ] The record-against-data script: 12 routes, 41 stops, identical.
- [ ] **Grid and lines agree:** a script reads both layouts from the rendered page and compares every
      route's stops and times.
- [ ] `git diff` shows no change to Cannon's data or any overlay, and Cannon's routes card looks the same
      before and after.
- [ ] `dist/` contains no `bus-routes` harness code.
- [ ] Browser checks, as scripts that run their pages at the same time:

| Case | Where | Pass |
|---|---|---|
| Grid, light and dark | Country Day, 1280 | same box positions as the design page; ink is the school's |
| Grid at its limit | Country Day, 858 (card 760) | grid; no header splits a word with any stop picked |
| Lines across | Country Day, 768 and 1024 | lines; no name overlaps the row above |
| Lines vertical | Country Day, 320 / 390 / 641 | vertical, line unbroken |
| No sideways scroll | every case above | 0px |
| RTL | Country Day in `ar`, 1280 / 768 / 390 | first stop on the right in all three; digits read left to right |
| Two-stop route | Route #1 | lines: 40% of the line, not stretched; grid: one line from Westminster to Bissell |
| More than five stops | `?fixture=edge` | lines: vertical at 1280 and 390, 420px cap; grid: across |
| Picked stop across a switch | Westminster, 1280 → 1000 → 390 → 1280 | still picked and focused; 2 of 6 and 3 of 6 each time |
| Picked stop, look | Westminster | column tint and bold header in the grid; ring and bold name in lines; order unchanged |
| Stop with no time | `?fixture=edge`, all three layouts | NOT STATED in the time's place; question first in Ask the School |
| Fails the grid rules | `?fixture=no-order` and `?fixture=eleven`, 1280 | route lines in **both** groups, no hint |
| Two spellings | Route #6 | lines say "Cornwell"; grid column "Cornwell Center"; both marked when picked |
| None in a group | Little Church | afternoon reads "0 of 6 routes stop at Little Church" |
| No picker | `?fixture=single` | no picker, no "1 of 1" |
| Opening a closed card | 1280 | the grid is there on the first painted frame |
| Print | card open as a grid, and closed, Letter | route lines, no split words; the grid returns afterwards |
| Keyboard | Tab and Space on a chip | visible focus, stays on the chip; `aria-pressed` moves; All clears |
| Screen reader | accessibility tree | grid: a named table with column and row headers and text in empty cells; lines: a list per route; markers absent |
| Reduced motion | emulated | no fade transition |

- [ ] `audit:mobile`, `audit:rtlpunct` and `audit:cardlink`, side by side, each to its own log. They
      widen to a full sweep by themselves, since component and CSS files changed. Date and money sweeps:
      default scope.
- [ ] The re-capture (step 11) matches the proposal at all three widths, or each difference is reported.

### Phase 2 — Locales

- [ ] Every new key exists in all ten catalogs with that language's plural forms. Check by script:
      `check:chrome` does not catch a missing new key.
- [ ] `npm run build`, `check:runtime` and `check:live` pass with no overlay changed.
- [ ] The grid at 858px in all ten languages: no time, code or header leaves its cell.
- [ ] A picked stop read on the page in `es`, `hi`, `ar` and `fa`, and `audit:rtlpunct` clean.

## Risks

| Risk | Mitigation |
|---|---|
| CSS subgrid (route lines) needs Chrome 117, Safari 16 or Firefox 71 | All shipped by 2023. An older browser still shows every name and time, less neatly aligned |
| A school's route starts and ends away from a campus | Rule 8 fails, which is the prompt for a design question |
| Two groups, only one with a valid order | Both use lines, by the brief; the check's success line says why |

## Open questions

- None block the build. The picker on the design page goes static after the re-capture, as on every other
  captured page.

## Implementation notes

Differences from the plan, all in Phase 1:

- **The lines turn vertical at a 570px card, not 560px.** From 561 to 563px a picked stop's bold name
  split mid-word. The capture's second break is 571 to match.
- **The layout hook watches a zero-height strip inside the card,** not the card. Watching the card made
  the browser log a harmless "ResizeObserver loop" error on every layout change. One
  case remains, and it is not the card's: for 12 seconds after a card link, `scrollToSection()` watches
  the page's height, so resizing the window before scrolling or tapping still logs it. The first
  measurement and the observer are also two effects, not one.
- **One extra CSS rule** keeps the site-wide table row hover off the stop grid: it tinted a route's
  cells but not its name.
- **`ROUTE_COLUMN`, `STOP_COLUMN` and `DOWN_MAX` are private** to `transportationRoutes.ts`; nothing else
  needs them.
- **`areas` is for places with no published order.** The first docs said "no times", which clashed with
  the new NOT STATED stop.

**The re-capture (step 11), 2026-12-25:** compared with the proposal at 1280, 800 and 390px light and
1280px dark, every visible text is in the same place with the same size and color. Two differences: the
picker is static on the design page, and five lines on other cards carry the wording `main` already had.

**Phase 2, 2026-12-25:** the nine catalogs, `NOTES.md`, and one style rule. The bn, te, fa, hi and ar
fonts draw Latin letters wider, which split a picked "Westminster" or "Presbyterian" mid-word on a
narrow card, so stop names now use Barlow in every language. Checked in all ten languages at six widths
with every stop picked.

### Adversarial review 2026-12-25

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 | 6 | 6 | 0 | 6 | 0 |
| 2 (pass-1 fixes) | 2 | 2 | 0 | 2 | 0 |
| 3 (pass-2 fixes) | 1 | 1 | 0 | 1 | 0 |
| 4 (pass-3 fix) | 0 | 0 | 0 | 0 | 0 |

- 1.1 The docs disagreed on a school with a stop order but no times: fixed (`areas` means no published order).
- 1.2 "ResizeObserver loop" error on a layout change: fixed for the card; the scroll helper's case is noted above.
- 1.3 A picked stop's name split on a 561–563px card: fixed (570px).
- 1.4 The dev-only "Cornwell" note was wrong for the grid: fixed.
- 1.5 Two stale lines about the old arrows: fixed.
- 1.6 Differences from the plan were not recorded: fixed (this section).
- 2.1 Two sentences said "route lines" where a wide card gets the grid: fixed.
- 2.2 Four leftover "no times" mentions: fixed, the Skills Guide artifact included.
- 3.1 "Timed rows" where the check counts every route row: fixed.

Nothing is open, and nothing was fixed without a later pass reading it.
