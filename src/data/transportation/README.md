# Transportation & Carpool — per-school data

One file per school, `<slug>.ts`, exporting a `TransportationProgram` (types and the card
registry are in [`../transportation.ts`](../transportation.ts)). Charlotte Country Day School
is the first (2026-12-23, plan `transportccd`), built to the design project page
*Transportation & Carpool Section*, which the user approved the same day. Cannon School is the
second (2026-12-24, plan `transportcannon`) and the first with place names but no stop times,
which draw as the service-area map (plan `servicemap`).
Providence Day School is the third (2026-12-25, plan `transportpd`) and the first with the Day chart
(plan `daychart`), for pickup points with times and no stop order. Charlotte Latin School is the fourth
(2026-12-25, plan `transportlatin`) and the first with the departure board, for a school that gives the
times its buses leave and no arrival times. Charlotte Catholic High School is the fifth (2026-12-26, plan
`transportcatholic`) and the first that draws route lines at every width: its routes need 18 and 19 columns.
Gaston Day School is the sixth (2026-12-26, plan `transportgaston`), with Country Day's stop grid.
SouthLake Christian Academy is the seventh (2026-12-27, plan `transportsouthlake`), with route lines at every
width (20 and 22 columns). It is the first whose every route has a NOT STATED stop: no row gives a time at school.

The area answers one parent question: how does a child get to this school and home again?
It sits **directly after After School**. It is **off Compare** (`COMPARE_DEFERRED_TOPICS`)
until its rows get their own plan, which first draws *Compare Schools - Transportation &
Carpool*. It is **out of the `/add-school` area floor** (`FLOOR_EXCLUDED_AREAS` in
`scripts/coverage_floor.mjs`), because a school may publish nothing on getting to school.

**Add a school with `/transportation-and-carpool <school>`.** It reads the school's own pages
in Claude in Chrome, scores a go / no-go and hands off to `/plan`. A later school needs only
its data file, its research record and its translations: no component change.

**Refresh a school with the same command.** When `<slug>.ts` exists, the skill reads the school's
site afresh, compares every route, time, fare, date and question with this file, and plans only what
changed. The research record is updated in place: one record per school, holding today's facts.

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
| `routes` | Bus Routes & Stops (full row) | `stops` and `groups` of routes, drawn as a stop grid or route lines; or `departures`, the departure board; or `pickups`, the Day chart; or `places`, the service-area map and its list |
| `cost` | What the Bus Costs | grid |
| `late` | Shuttle & Late Bus | entries |
| `signup` | Signing Up | entries |
| `carpool` | Carpool, Parking & Driving | grid |
| `ask` | Ask the School (full row) | questions |

**What the school publishes picks the routes card's shape:**

| The school publishes | Drawn as | Field | School |
|---|---|---|---|
| Stops in order, with or without every time | stop grid or route lines | `groups`, `stops` | Country Day; Gaston Day; Charlotte Catholic (lines only); SouthLake Christian (lines only) |
| When buses leave each stop or leave school, no arrival times, mostly one stop a route | departure board; one block per stop on a narrow card | `departures` | Charlotte Latin |
| Pickup points with times, no order | Day chart | `pickups` | Providence Day |
| Place names, no order, no times | service-area map with one list; the list alone on a card 760px wide or less | `places` | Cannon |

A school that publishes both routes and pickup points uses `groups`. No two of the four sit on one
card.

The section opens on a two-part lead and up to four stat tiles. A card with nothing to show
is left off the data file, never shipped empty, and so is a grid card whose cells would all
be gaps.

## What is data, and what needs approval

Every route, group, place, cell, entry and question is a list, so a school may carry more or fewer.
Group names, route names, chips (`PASS`, `DELAYS`) and cell titles are data too, in the
school's own terms. Only AM, PM and NOT STATED are chrome.

**There is no standing approval in this area.** A new card, layout, icon or stat pattern is a
proposal page in the design project, and it waits for the user. The icons are `pin`, `arrow`,
`people`, `car`, `bolt`, `parking` and `clock`.

## Data rules

- **Only the school's own live pages, and documents those pages link to, are evidence.** Local
  press is a lead. Every card's `sources` lists the specific pages. **The one exception is a map
  position** (below).
- **Copy every figure char-for-char**, missing comma and all (`$1005`); the money formatter adds
  the comma when the page renders. Never round, total or annualize a fare. **A fare states its
  school year.**
- **A gap is a question.** Something the pages do not state is `status: 'notStated'`, and the
  type requires its `question`. `askQuestions()` in
  [`../transportationAsk.ts`](../transportationAsk.ts) puts those first (routes, places, times at school, arrivals, cost, carpool),
  before `ask.questions`. Never type a gap's question into `ask.questions` as well.
- **A contradiction between the school's own pages is a question**, quoting both. When neither
  page is clearly the specific one, print no figure on the card.
- **Stops are an ordered `{ id, stop, time }` list,** in the order the school's schedule gives
  them. `id` points to a place in `routes.stops`. `stop` is the name as that route writes it, a
  proper noun that is never translated. `time` is written `7:20 am`; a translator changes only
  the am/pm.
- **`routes.stops` lists each place once,** and its order is the "Your stop" picker's order.
  `campus: true` makes a square marker and keeps it out of the picker. `alsoWritten` holds any
  other spelling a route uses (`Cornwell` for Cornwell Center).
- **Each group's `columns` is the stop grid's column order:** the ids of the stops it serves, in
  an order every route follows left to right, or `null` when none works. The card picks the grid
  or the route lines from its own width ([`../transportationRoutes.ts`](../transportationRoutes.ts));
  a `null` or more than 10 columns means route lines at every width.
- **The list of routes never scrolls in place,** however long it is. A scroll box was built for Charlotte
  Catholic's 18 rows and taken out: the user chose the full list (2026-12-26).
- **A bus shared with other schools is cut at this school's campus:** the morning run ends there and the
  afternoon run starts there. The stops beyond it are for other schools' riders, so they stay in the research
  record. Another school that a student does ride past is an ordinary stop, never a campus.
- **A stop with a published arrival and departure** (a bus that waits) takes the departure as its `time`,
  and the card's note gives the wait.
- **A stop with no published time** is `status: 'notStated'` in place of `time`, and its route
  carries the `question`. Never estimate a time.
- **Times that are all departures go in `routes.departures`,** the departure board. `leavesSchool` lists
  each bus that leaves school once, dismissal buses first, then activity buses. A stop's
  `afternoons` names them by `id`, and its own morning times are in `mornings`. A place with a different address
  each way is two stops. `address` and `stop` are proper nouns, never translated; `detail` is our own
  words. `riders` are the "Your rider" picks: a school that gives no grades leaves it out, and the
  picker goes. A `shared` group is a set of walk-up stops the same buses serve, drawn as one line.
- **A departure board never shows an arrival or a ride length.** `arrivals` is always `notStated`, with
  one question. Its columns are derived ([`../transportationDepartures.ts`](../transportationDepartures.ts)):
  in order, not to scale, at most six in each half of the day.
- **Pickup points with times and no order go in `routes.pickups`,** the Day chart: one row per stop,
  earliest morning pickup first, ties in alphabetical order. `area` and `stop` are proper nouns,
  never translated. `detail` says where exactly the bus stops. `pickup` and `dropoffs` are written
  `7:20 am`, like a route's `time`.
- **A row with no plain afternoon time carries `afternoon` and a `note`** that explains it:
  `morningOnly`, or `askSchool` when the school's own pages disagree. Never type a disputed time as a
  `dropoffs` time, which would draw it as firm. The `note` may give it, with what contradicts it, and
  `ask.questions` quotes both (user, 2026-12-26).
- **A Day chart never shows a time at school or a ride length.** `schoolTimes` is always
  `notStated`, with one question. Never infer an order from the times: two areas a few minutes apart
  may be on different buses.
- **The Day chart's scale is derived** ([`../transportationPickups.ts`](../transportationPickups.ts)),
  never typed: zones a little wider than the school's own times, a minute the same width in both, and
  a fixed band for the time at school. A school with only morning, or only afternoon, times gets one
  zone. A window so much shorter than the other that its zone falls under 20% of the line has no room
  for its name: the check fails it, and it is a design change.
- **Place names with no published order and no times go in `routes.places`,** the service-area map, for
  a school that says where its buses go but not which stop follows which (Cannon keeps its stops and
  times behind a login). A school that gives the order but leaves out some or all times uses `groups`,
  with `status: 'notStated'` on each untimed stop. `rows` holds each place **once**, spelled as the
  school spells it and never translated, in alphabetical order ignoring a leading "The". `onRoutes`
  says it is on the school's list of bus areas and `hasStop` on its list of neighborhoods with a stop;
  a place on both lists is one row with both. `more` is the school's remark about places it does not
  name, and `gap` is the NOT STATED box for stop places and times.
- **A place's position is ours, looked up and never estimated.** `at` holds the latitude, longitude,
  what the point is, its source with a link to the record, and the date read. Towns come from the USGS
  gazetteer, neighborhoods from county GIS or OpenStreetMap, and the campus from the county's address
  point. The school's folder holds a *Place Locations* record with the same numbers, and the check
  compares them. A place no source has is `unplaced: 'notFound'`, and one whose name could mean two
  places is `'ambiguous'`: both stay in the list and off the map.
- **The map is derived** ([`../transportationMap.ts`](../transportationMap.ts)): its scale, its mile
  rings and the side each name sits on. It is laid out for its real width, so names are 13px on every
  card. It never shows a stop, a route or a ride time. `alt` says in words what pattern it shows, and a
  place's `note` is about its marker, so both appear only with the map.
- **With no route rows, the routes card prints the route count** ("14 bus routes"). The tile and
  `compare.busService.routes` restate it, and the check holds both to the card.
- **`compare.roundTripFare` takes a `zone` only when the school prices by zone.**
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
  the dismissal times and morning care (After School). For Cannon: the bus fares, the arrival and
  dismissal times, and the route and hub counts (School at a Glance). For Providence Day: the bus
  fares and the activity bus fee (Financial Aid & Tuition), and the arrival and dismissal times
  (After School). For Charlotte Latin: the bus fares (Financial Aid & Tuition), and the dismissal, bus and
  activity bus times (After School). For Gaston Day: the bus fares (Financial Aid & Tuition), and the two places
  to pick up from after-school care (After School). For SouthLake Christian: the bus fares and the two figures for
  the bus (Financial Aid & Tuition), the dismissal times and the 3:25 pm rule (After School), and the
  dismissal times and the 8:00 start (School at a Glance).

## Checks

The `rv-*` classes in `src/index.css` draw the stop grid and the route lines, the `dp-*` classes the
departure board (`src/components/DepartureBoard.tsx`), the `pv-*` classes the Day chart (`src/components/PickupDayChart.tsx`), and the `sa-*` classes the service-area map
(`src/components/ServiceAreaCard.tsx`). They are
the area's only classes of its own. `/__dev/bus-routes/` on the dev server draws the routes card on
invented schools with hard cases (`src/dev/BusRoutesHarness.tsx`; it never ships).

`npm run check:transportation` (in the build) holds the tiles and `compare` to the cards,
checks that each route's times rise in order and match their group, that every fare names a
school year, that every gap has one question, that every stop is in the stop list under a listed
spelling, and that every route follows its group's `columns`. On a Day chart it reads every time:
its format, its half of the day, the row order, the exception rules and the scale. On a departure board it reads every time too: its
half, its order, its grades against the riders, and any stop, bus or rider listed twice or never used. On a service-area map it holds every
position to the research record, draws the map at every width a card can give it, and fails on any
overlap. It cannot see the school's page, so compare each time with the research record too. `npm run schema` lists every data point
each school carries in `.claude/docs/DATA-SCHEMA.md`.
