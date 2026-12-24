# Transportation & Carpool — per-school data

One file per school, `<slug>.ts`, exporting a `TransportationProgram` (types and the card
registry are in [`../transportation.ts`](../transportation.ts)). Charlotte Country Day School
is the first (2026-12-23, plan `transportccd`), built to the design project page
*Transportation & Carpool Section*, which the user approved the same day.

The area answers one parent question: how does a child get to this school and home again?
It sits **directly after After School**. It is **off Compare** (`COMPARE_DEFERRED_TOPICS`)
until its rows get their own plan, which first draws *Compare Schools - Transportation &
Carpool*. It is **out of the `/add-school` area floor** (`FLOOR_EXCLUDED_AREAS` in
`scripts/coverage_floor.mjs`), because a school may publish nothing on getting to school.

**Add a school with `/transportation-and-carpool <school>`.** It reads the school's own pages
in Claude in Chrome, scores a go / no-go and hands off to `/plan`. A later school needs only
its data file, its research record and its translations: no component change.

## Two gates

The section renders on a school's page only when **both** exist:

1. `source-material/transportation/<slug>/*.md` — the research record (provenance, source
   URLs, every quote). Without it the topic never reaches the school's page.
2. This data file, registered in `PROGRAMS` in `../transportation.ts`.

`npm run check:transportation` fails the build when one exists without the other. A school
that gets no section keeps its four Compare values in `source-material/transportation/_compare/`.

**Raw files go in `source-material/transportation/_raw/<slug>/`, never in the school's own
folder.** The ingest reads every file in a school folder, PDFs included, so a family handbook
left there would ship in `src/content/`. Folders starting with `_` are skipped.

## Six cards, fixed order

| Key | Title | Shape |
|---|---|---|
| `routes` | Bus Routes & Stops (full row) | groups of routes, each a list of timed stops |
| `cost` | What the Bus Costs | grid |
| `late` | Shuttle & Late Bus | entries |
| `signup` | Signing Up | entries |
| `carpool` | Carpool, Parking & Driving | grid |
| `ask` | Ask the School (full row) | questions |

The section opens on a two-part lead and up to four stat tiles. A card with nothing to show
is left off the data file, never shipped empty, and so is a grid card whose cells would all
be gaps.

## What is data, and what needs approval

Every route, group, cell, entry and question is a list, so a school may carry more or fewer.
Group names, route names, chips (`PASS`, `DELAYS`) and cell titles are data too, in the
school's own terms. Only AM, PM and NOT STATED are chrome.

**There is no standing approval in this area.** A new card, layout, icon or stat pattern is a
proposal page in the design project, and it waits for the user. The icons are `pin`, `arrow`,
`people`, `car`, `bolt`, `parking` and `clock`.

## Data rules

- **Only the school's own live pages, and documents those pages link to, are evidence.** Local
  press is a lead. Every card's `sources` lists the specific pages.
- **Copy every figure char-for-char**, missing comma and all (`$1005`); the money formatter adds
  the comma when the page renders. Never round, total or annualize a fare. **A fare states its
  school year.**
- **A gap is a question.** Something the pages do not state is `status: 'notStated'`, and the
  type requires its `question`. `askQuestions()` in
  [`../transportationAsk.ts`](../transportationAsk.ts) puts those first (cost, then carpool),
  before `ask.questions`. Never type a gap's question into `ask.questions` as well.
- **A contradiction between the school's own pages is a question**, quoting both. When neither
  page is clearly the specific one, print no figure on the card.
- **Stops are an ordered `{ stop, time }` list.** The component draws the arrow, `→` or `←`.
  Never type an arrow. `stop` is a proper noun and is never translated. `time` is written
  `7:20 am`; a translator changes only the am/pm.
- **A stat tile's value is also printed on a card**, char-for-char.
- **`compare` is unrendered.** It holds the four values the Compare rows will use: bus service,
  round-trip fare, late bus and registration deadline. `no`, `none` and `rolling` are used only
  when the school says so.
- **No student and no bus driver is named, and no phone number is carried.** A staff contact
  appears in a work role only, with the published work email.
- **No comparison with another school.**
- **Research bookkeeping goes in `verify`**, which shows on the dev server only.
- **A figure another area also prints must match it**, and is registered in
  `scripts/data_dependents.json`. For Country Day: the bus fares (Financial Aid & Tuition), and
  the dismissal times and morning care (After School).

## Checks

`npm run check:transportation` (in the build) holds the tiles and `compare` to the cards,
checks that each route's times rise in order and match their group, that every fare names a
school year, and that every gap has one question. `npm run schema` lists every data point
each school carries in `.claude/docs/DATA-SCHEMA.md`.
