---
name: servicemap
title: Cannon's Bus Routes & Stops card becomes a service-area map with one merged list, and /transportation-and-carpool learns it as the third standard layout
status: implemented
phases: 2
created: 2026-12-25
branch: feat/servicemap
prs: [654]
---

# The service-area map for a school that publishes only place names

## Goal

Cannon's Bus Routes & Stops card stops listing place names twice in ovals. It shows each place once, in one
alphabetical list. When the card is wider than 760px, a map beside the list shows where each place lies from
campus. `/transportation-and-carpool` learns this as the standard for a school that publishes only names, so
the next run does not bring the ovals back. No other card and no other school changes.

It worked when a parent can answer "do the buses come out my way?" at a glance, every marker traces to a
stored public source, and nothing on the card suggests a stop, a route or a ride time.

## Context

**Design page opened, read in full and rendered on 2026-12-25**, at 1280px light and dark, 761, 760 and 390px
light, and 390px dark. `project/Service Area Map Draft.dc.html`, design project slug
`61c27c59-5840-4642-8db0-3a225d662262`, version `1798231291-5d38`, 16,139 bytes, sha256
`efd89ee5555e8e11584ad65a2d6d3c94ef46ac97f7ccc65165071eed6842b434`,
<https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Service-Area-Map-Draft>. Build only what is inside the
"Bus Routes & Stops" frame. **The page wins where it differs from this plan, except for the differences listed
under Decisions.** Never take a position from it: they were placed by hand.

**The code today** (`main` at `43511130`):

- `RoutesBody` in `src/components/Transportation.tsx` picks a shape: `groups` (Country Day), `pickups`
  (Providence Day), else `areas` through `AreaRow` (Cannon only).
- `useRoutesLayout` measures a zero-height ruler and keeps the choice above the layouts. Printing is handled there.
- `askQuestions()` puts the NOT STATED row's question first. Plain Node imports it.
- `check:transportation` (in the build) requires a card with no route rows to print its route count.
- **Cannon's data:** two lists, 11 areas and 6 neighborhoods, with The Peninsula, Highland Creek and River Run in
  both. So 14 places. It holds no location. The remark and the NOT STATED row exist and are kept word for word.

**What planning measured:**

- **The card is 966px wide at a 1280px window, but 750px at 1024px,** because the side contents list takes the
  room. So the map shows in windows from about 1035px, and again from about 817 to 900px, where that list is gone.
- **The design's map text shrinks with the card.** Its names are 10.5px at 1280px and 7.5px at a 761px window,
  close to the 6px that made the map unfit for phones.
- **With real positions the map is taller than wide:** 14 miles west to 11 miles east, 18 north to 12 south.
- **A prototype on the real positions** placed all 14 names at 13px with no overlap at every map width from 420 to
  548px (65 widths tried).

## The positions

Full record, with source links and cross-checks:
`source-material/transportation/cannon/Cannon School - Transportation & Carpool - Place Locations.md`.
**Campus:** 35.40462, -80.67201, Cabarrus County's address point for 5801 Poplar Tent Rd.

| Place | On the school's lists | Latitude | Longitude | The point is | Source | From campus |
|---|---|---|---|---|---|---|
| Birkdale | area | 35.43604 | -80.88613 | neighborhood center | Mecklenburg County GIS | 12.2 mi, 280° |
| Charlotte | area | 35.22709 | -80.84313 | town center | USGS 1019610 | 15.6 mi, 218° |
| Concord East/West | area | 35.40875 | -80.57951 | **Concord's** town center | USGS 983424 | 5.2 mi, 87° |
| Davidson | area | 35.49930 | -80.84868 | town center | USGS 1019914 | 11.9 mi, 303° |
| Harrisburg | area | 35.32375 | -80.65590 | town center | USGS 1020631 | 5.7 mi, 171° |
| Highland Creek | both | 35.38551 | -80.75749 | neighborhood center | OpenStreetMap way 845811225 | 5.0 mi, 255° |
| Huntersville | area | 35.41069 | -80.84285 | town center | USGS 987260 | 9.6 mi, 273° |
| Mooresville | area | 35.58486 | -80.81007 | town center | USGS 990209 | 14.7 mi, 328° |
| North Stone | stop | 35.43081 | -80.82400 | neighborhood center | Mecklenburg County GIS | 8.7 mi, 282° |
| The Peninsula | both | 35.46956 | -80.92015 | neighborhood center | Mecklenburg County GIS | 14.7 mi, 288° |
| The Point | stop | 35.53225 | -80.92359 | neighborhood center | Iredell County GIS | 16.7 mi, 302° |
| River Run | both | 35.46640 | -80.79618 | neighborhood center | Mecklenburg County GIS | 8.2 mi, 301° |
| Salisbury | area | 35.67097 | -80.47423 | town center | USGS 994186 | 21.5 mi, 31° |
| Skybrook | stop | 35.40746 | -80.76784 | neighborhood center | Mecklenburg County GIS | 5.4 mi, 272° |

Ten of the 14 lie between 255° and 328°, so the design's sentence on the pattern (west and northwest, Salisbury
farthest to the northeast, Charlotte to the southwest) is true of the real positions.

## Decisions

- **Towns use the USGS point** (the official gazetteer), which marks the town center. The Census point is the middle
  of the city limits. It would draw Davidson 2 miles from its center, beside River Run.
- **Neighborhoods use the county's own outline**, and OpenStreetMap only for Highland Creek, which crosses a county
  line and is split into 44 pieces in the county data. OpenStreetMap's license requires the credit in its source line.
- **`places` replaces `areas`.** Only Cannon used `areas`, so its types, `AreaRow` and the `tr-*` styles go. Leaving them
  would leave a way back to the old card.
- **760px is the card's outer width**, measured in the browser. Printing leaves the map out: a page is narrower than that.
- **The map is mounted only when it shows.** A closed card has no width, so the pre-rendered page holds the list alone.
- **Classes use `sa-`, not the page's `sm-`.** The Compare page's Sports Matrix already owns `sm-*`.
- **The text alternative is prose in the school's file** (`alt`), because only a person can say what the pattern is. The check
  holds it to the data.

**Proposed differences from the design page:**

1. **Names stay 13px at every width.** The map is laid out for its real width instead of being shrunk to it.
2. **The map's shape follows the places.** Cannon's is taller than wide (about 546 × 612px at 1280px).
3. **The north arrow takes a free corner.** Salisbury fills the top right, so for Cannon it goes top left.
4. **The caption** becomes "Each marker sits at a town's center or the middle of a neighborhood, not at a bus stop. Rings
   show straight-line distance from campus." The page's "the middle of the named place" does not fit the USGS town points.
5. **The map-position sources show only with the map.** On a narrow card they would cite something that is not there.

## Approvals needed

The user reviews this plan before anything is built. Open items, each with a recommendation:

1. **The positions table above.**
2. **"Concord East/West": one marker at Concord's town center,** with the school's exact wording and a list note, "one marker,
   at the center of Concord". The school names plain "Concord" in its FAQ and on its route map image, east of campus.
   *Alternative:* leave it off the map with "not placed on the map". That follows the strict rule, but the map would then
   show nothing due east, which could read as "no buses that way". Two markers, East and West, would be a guess.
3. **Birkdale and The Point.** Both names also exist in Cabarrus County (a 22-parcel "Birkdale" 12 miles east; "The Point @ St
   Andrews"). Recommended: the Huntersville and Lake Norman ones. The alternative is "not placed on the map".
4. **The five differences from the design page.**
5. **The skill edits below.**

Deploying stays the user's call.

## Out of scope

- Country Day's and Providence Day's cards, every other Cannon card, and the Compare rows.
- Cornelius and University City. The FAQ names both as pick-up areas, but the Transportation page's list has neither. The
  card stays at 14 places. Ask the School already asks about Cornelius; a `verify` note records University City.
- Roads, water, boundaries, map tiles, clicking or zooming.
- Editing *Service Area Map Draft*. It stays as the reference.

## The data

New types in `src/data/transportation.ts`, written out in full because `gen_data_schema.mjs` reads them as text:

```ts
/** Where a place is. OURS, not the school's: a public source, never an estimate. */
export type TransportPoint = {
  lat: number
  lon: number
  is: 'address' | 'town' | 'neighborhood'
  source: Source          // the record itself, not the dataset's home page
  lookedUp: string        // '2026-12-25'
}

/** A named place with a marker. At least one of onRoutes and hasStop is true. */
export type TransportPlacedPlace = {
  name: string            // exactly as the school writes it, never translated
  onRoutes?: true         // the school lists it as an area on the bus routes
  hasStop?: true          // the school lists it as a neighborhood with a stop
  at: TransportPoint
  note?: string           // 'one marker, at the center of Concord'
  unplaced?: never
}

/** A named place we could not put on the map. It stays in the list. */
export type TransportUnplacedPlace = {
  name: string
  onRoutes?: true
  hasStop?: true
  at?: never
  note?: never
  unplaced: 'notFound' | 'ambiguous'
}

export type TransportPlace = TransportPlacedPlace | TransportUnplacedPlace

export type TransportPlaces = {
  name: string            // 'Where the buses go'
  campus: { name: string; at: TransportPoint }
  rows: TransportPlace[]  // alphabetical, ignoring a leading "The"
  alt: string             // the map's text alternative
  more?: string           // the school's remark about other neighborhoods
  gap: { name: string; text: string; status: 'notStated'; question: string }
}
```

`TransportRoutesCard` swaps `areas?` for `places?: TransportPlaces`. Cannon's `areas` becomes `places`, with the 14 rows
above. The headline, `note`, school `sources` and `verify` notes stay; one `verify` note on University City is added.

`alt`: "Map of the places Cannon School's bus routes reach. Most lie west and northwest of campus, toward Lake Norman.
Salisbury is the farthest, to the northeast. Charlotte is to the southwest. The list with this map names every place."

## How the map is computed

All in a new `src/data/transportationMap.ts`: no React, no i18n, importable by plain Node, so the card and the check run
the same code. Same inputs, same map, in every browser.

- **Position.** Great-circle distance and bearing from campus, drawn at x = d·sin(bearing), y = −d·cos(bearing). So every
  marker has its true direction and distance from campus on one scale.
- **Rings.** The step is the first of 1, 2, 5, 10, 20, 25 or 50 miles that needs five rings or fewer to reach the farthest place.
  Rings fall on each multiple up to that place. Cannon: 5, 10, 15 and 20, with Salisbury at 21.5.
- **Scale.** Start from the largest scale at which every marker fits the width, with a height of at most 1.12 times the width.
  Place the names. If they do not all fit, slide the campus sideways within the spare width, then shrink the scale by 2%
  and try again, up to 30 times.
- **Names.** Each has eight allowed spots around its marker: right, left, above, below and the four corners. The side facing
  away from campus is preferred, then the other side, then above and below, then the corners. A spot is allowed only if the
  name stays in the frame and clears every marker, the campus square, the north arrow and every other name by 2px. The search
  starts with the name that has the fewest spots and keeps the combination with the best total preference. The campus name
  takes part too, preferring below.
- **Name widths** come from a stored table of Barlow letter widths, rounded up, so nothing waits for a font.
- **Ring labels** go last: on the north line, else south, east or west, wherever the spot is clear. A label with no clear spot
  is left out. At least two must show.
- **If no layout works,** the check fails the build, and the card would draw the list alone. That school is a design change.

## Components

New `src/components/ServiceAreaCard.tsx`:

| Piece | Draws | Reuses |
|---|---|---|
| `ServiceAreaCard` | ruler, legend, head, map when wide, list side | `ls-legend`, `ls-group-head`, `ls-group-name`, `ls-group-tally` |
| `PlacesLegend` | only the marker kinds the school has; campus only with the map | `NotStatedLegendItem` |
| `PlaceMarker` | dot, open circle, or dot in a circle, in the legend, list and map | new |
| `ServiceAreaMap` | `<figure>` with one `<svg role="img">` and the caption | new |
| `PlaceList` | `<ul role="list">` with marker, name and note | new |
| gap box | "Stop places and times" | `NotStatedChip` |

**From the grid and lines:** the zero-height ruler, the print handling and choosing one layout at a time. **From the Day
chart:** a pure helper shared with the check, and the visually hidden text class. The observer in `useRoutesLayout` moves
into a small shared hook, `src/lib/useCardWidth.ts`, with no change to what Country Day renders. `CardNote`, `VerifyNotes` and
`SourceRow` stay in `RoutesBody`.

## Steps

### Phase 1 — English

1. **Branch and check the design.** `git checkout -b feat/servicemap`. `list_files`, then `read_file` on the design page. If its
   sha256 differs from the one above, read it again and report the change. If it cannot be read, stop.
2. **Re-check the positions** if more than 30 days have passed since 2026-12-25. Otherwise use the record.
3. **Types** in `src/data/transportation.ts`: add the types above, remove the four `areas` types, fix the header comments.
4. **Map helper** `src/data/transportationMap.ts`: `distanceAndBearing()`, `ringStep()`, `mapLayout(places, width)`, `placeOrder()`
   (the alphabetical sort) and the Barlow width table.
5. **Hook** `src/lib/useCardWidth.ts`, and `useRoutesLayout` on top of it.
6. **Component** `src/components/ServiceAreaCard.tsx`, drawn by `RoutesBody` when `data.places` exists. Remove `AreaRow` and
   the `areas` branch.
7. **Styles** in `src/index.css`: the page's `sm-` rules as `sa-`, without its media query. Remove the `tr-*` rules. Add
   `print-color-adjust: exact` on the markers, no letter spacing on ring labels in bn, te, fa, hi and ar, and
   `direction: ltr` on the svg so RTL pages do not flip its text anchors. No fixed colors.
8. **Sources.** `SourceRow` gains an optional second group with its own heading, shown under the school's pages by the same button.
   One line per place: "Mooresville: town center · U.S. Geological Survey · looked up December 25, 2026".
9. **Strings** in `src/locales/en.json`, under `transportation`:

   | Key | English |
   |---|---|
   | `legend.onRoutes` / `legend.withStop` / `legend.both` | on the bus routes / neighborhood with a stop / both |
   | `places.tally_one` / `_other` | {{count}} named place / {{count}} named places |
   | `places.stop` / `places.alsoStop` | neighborhood stop / and a neighborhood stop |
   | `places.notPlaced` | not placed on the map |
   | `map.caption` | the caption in Decisions |
   | `map.miles` / `map.north` | {{count}} mi / N |
   | `map.sources` | Where the map positions come from (ours, not the school's) |
   | `map.point.address` / `.town` / `.neighborhood` | street address / town center / middle of the neighborhood |
   | `map.lookedUp` | looked up {{date}} |

   `legend.campus` and `legend.notStated` already exist. "not placed on the map" shows only while the map does.
10. **Data**: `src/data/transportation/cannon.ts` as described above, and its header comment.
11. **Ask the School**: `askQuestions()` reads `routes.places.gap.question`. All 15 questions stay, in the same order.
12. **Extractor** `scripts/i18n_fields.mjs`: `places.name`, `alt`, `more`, `rows[].note`, `gap.name`, `gap.text` and `gap.question` are
    prose. Names, coordinates, `is`, `source`, `lookedUp`, `unplaced` and `status` are not. Remove the `areas` lines.
13. **Check** `scripts/check_transportation.mjs`: replace the `areas` rules with rule 11, which fails when:
    - a name appears twice, rows are out of order, or a row is on neither list;
    - `places` sits beside `groups` or `pickups`, or has fewer than three places on the map;
    - a point has no source URL or date, or its latitude and longitude are not in the school's research record for that name;
    - a marker's bearing or distance, worked back from its drawn position by a second formula, is off by more than half a pixel;
    - at any whole map width from the narrowest to the widest, a name overlaps something, leaves the frame, or fewer than two
      ring labels show;
    - `alt` does not name the farthest place, or does not name the direction that holds the most places;
    - the gap has no question.

    Prove each failure with a broken copy through `TRANSPORT_DIR` and read which message printed.
14. **Test page** `src/dev/BusRoutesHarness.tsx`: fixtures `places` (all three kinds, one unplaced place, one ambiguous place, long
    names), `places-one-kind`, `places-near` (all within 3 miles) and `places-far` (one at 60 miles).
15. **Registries**: `scripts/audit_scope.mjs` and `scripts/data_dependents.json` gain `transportationMap.ts`;
    `scripts/gen_data_schema.mjs` learns `places`; then `npm run schema`.
16. **Research**: add a dated note to the Official Site Research record under *User decisions*, then run
    `ingest-source-material` for both Cannon files. The new record adds one source document to the Home page count.
17. **The skill and its documents**: apply the next section, plus `src/data/transportation/README.md`, the Transportation section of
    `CLAUDE.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` (republished to the Skills Guide artifact) and the memory
    note `transportation-area-name.md`. Then `grep -rn "name pills\|place pills\|routes.areas\|tr-stop" CLAUDE.md .claude src scripts`
    must find only plans and dated history.

**→ STOP. `/implement` ends its turn here and waits for the user's review.**

### Phase 2 — Every other locale

1. **Chrome**: the new keys in the other nine catalogs, with plural forms. Miles stay miles; only the word is translated.
2. **Prose**: re-extract, then splice by English text. The group name, remark, gap row and question already have translations.
   New: `alt` and the Concord note. Drop the overlay entries for the two removed row names.
3. **Re-capture** the design project (`.claude/docs/design-sync.md`): *Transportation & Carpool Section - Cannon* with `--fit` so it
   holds both the map and the list-only form; *Home* (document count); `app-css/`. Then `npm run design:verify` on each.
4. **Compare the built card with the design page** at 1280 and 390px and tell the user every difference except the moved markers.

## Exact changes to the skill

All in `.claude/skills/transportation-and-carpool/SKILL.md`.

**1. Intro, the standard**

Before: "**Bus Routes & Stops has two standard layouts, and what the school publishes picks one:**" and, below it, "A school that
publishes both uses the routes layout. A school that publishes place names and no times (Cannon) keeps name pills. Step 4b makes
the choice. Read all three pages every run."

After: "**Bus Routes & Stops has three standard layouts, and what the school publishes picks one, in this order:**", the two
existing bullets, then:

> - **It publishes only the names of the areas or neighborhoods served**: the **service-area map** (user, 2026-12-25, plan
>   `servicemap`, Cannon first). Every place once in one alphabetical list, with a map beside it when the card is wider than
>   760px. A narrower card is the list alone. Its design is
>   [*Service Area Map Draft*](https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Service-Area-Map-Draft)
>   (`project/Service Area Map Draft.dc.html`), **for look and layout only: its marker positions were placed by hand, so never
>   copy one.**
>
> A school that publishes routes and pickup points uses the routes layout. A school that publishes none of the three gets no
> graphic: follow the rules for gaps. Step 4b makes the choice. Read all four pages every run.

**2. The card table, `routes` row**

Before: "Place names with no times show as pills, with a NOT STATED row"

After: "**Service-area map**, for place names only: a legend; a map of the places around campus with mile rings (card wider than
760px); one alphabetical list of every place; the school's own remark; a NOT STATED box for stop places and times"

**3. The class list**

Before: "Day chart (`pv-*`) and place pills (`tr-stops`, `tr-stop`, `tr-stops-list`, `tr-stops-more`)."

After: "Day chart (`pv-*`) and service-area map (`sa-*`)."

**4. Adapting without asking**, new bullet after the Day chart's:

> - **The service-area map:** any number of places from three up; the scale and ring spacing; where each name sits beside its
>   marker; leaving out a marker kind the school does not have.

**5. Design changes need approval**, new paragraph after the Day chart's:

> For the service-area map: an entry that is not a single place ("Concord East/West"); places so close together or so far apart
> that one scale cannot show them legibly (the check says so); and fewer than three places on the map, where the list alone is
> used at every width.

**6. Hard constraints, "Official school sources only"**, added at the end:

> **One exception: map positions.** A school gives names, not locations, so Step 4c looks each one up in a public gazetteer or map
> dataset. Those sources prove where a place is and nothing else. They are listed under their own heading, apart from the school's.

**7. Step 1**: the read list gains "`project/Service Area Map Draft.dc.html` (**look and layout, never positions**)", read wide and narrow.

**8. Step 2, "Routes and stops" row**, added at the end:

> **for names only:** every area and every neighborhood exactly as each page writes it, which list it is on, and any remark that
> there are more

**9. Step 3, the research record**, added after the pickup table:

> - **or a place table**, when the school gives names only: each place once, with every list that names it (**merge rule:** a place
>   on more than one list is one row that keeps both facts), and the location record from Step 4c;

and in "where the order comes from", Before: "or place names when there are none, and never a route line or a grid". After: "or
the service-area map when there are none, and never a route line or a grid".

**10. Step 4**, added to the routes card paragraph:

> For the service-area map: every name on the school's lists is in the table exactly once, spelled as the school spells it.

**11. Step 4b table**, last row

Before: "| Place names, no order, no times | Name pills | `routes.areas` |"

After:

> | Names of areas or neighborhoods only | Service-area map, or the list alone on a narrow card | `routes.places` |
> | None of these | No graphic; the gap rules apply | — |

**12. New Step 4c — look up where each place is** (service-area map only)

> 1. **Campus:** the county's address point for the school's published address.
> 2. **Towns:** the USGS Geographic Names Information System record for that town in that county (the first coordinate). It marks
>    the town center. Do not use the Census internal point, which is the middle of the city limits.
> 3. **Neighborhoods:** the county GIS subdivision or parcel layer, exact name first. Use OpenStreetMap when no county layer has the
>    neighborhood whole, and credit it. The point is the center of the outline.
> 4. **Check each name for a twin** in every county the buses reach. If the school's own pages do not settle which one it means,
>    it is ambiguous.
> 5. **Never estimate a position,** and never take one from a design page, a drawing, a search snippet or memory. A place that is not
>    found or is ambiguous stays in the list as `unplaced`, and the report names it. An entry that is not one place goes to the user.
> 6. **Record for each:** the name as the school writes it, latitude, longitude, what the point is, the source, its URL and the date, in
>    `source-material/transportation/<slug>/<School> - Transportation & Carpool - Place Locations.md`.
> 7. **Cross-check** each point against a second source and write down the distance between them.
>
> Send these services the place name only: no contact details and nothing about the user.

**13. Step 5, the coverage row**

Before: "places only: n; layout: grid and lines / lines only (reason) / Day chart / places"

After: "places named: n, on the map: n of n; layout: grid and lines / lines only (reason) / Day chart / service-area map / none"

**14. Step 6, the report**

Before: "**The routes card's layout:** grid and lines, route lines only, Day chart or place names, and why, from Step 4b."

After: "**The routes card's layout:** grid and lines, route lines only, Day chart, service-area map or none, and why, from Step 4b.
For the map: every place not placed or ambiguous, and why."

**15. Step 8**: the brief also carries "or the place table with its location records, ready to type into `routes.places`, and the
drafted text alternative". The verification list gains:

> - on the service-area map: every place on the school's lists is in the card exactly once; every marker has a stored, cited location
>   and none was estimated; each marker's bearing and distance match its coordinates; no names overlap, in light or dark; at a card
>   width of 760px or less the map is absent from the page, not hidden, and the list is complete; the text alternative describes the
>   pattern the map actually shows;

**16. "What the second build settled"**

- The bullet "**Places with no published order have a layout, only when the school publishes no times** […]" becomes: "**A school that
  publishes only place names gets the service-area map** (Step 4b). A school that gives the order but not the times is not this case:
  its routes go in `groups`, each untimed stop NOT STATED."
- The bullet "**Places with no published order and no times are outlined pills.** […]" is deleted.

**17. "What the stop grid and route lines settled"**

Before: "**Country Day has the grid from 760px. Cannon has neither layout**: its public pages give places only."

After: "**Country Day has the grid from 760px.**"

**18. "What the Day chart settled"**, first bullet. Before: "Providence Day uses the Day chart, never `areas`." After: "Providence Day uses
the Day chart, never rows of place names."

**19. New section, "What the service-area map settled (plan `servicemap`, 2026-12-25)"**

> - **Cannon uses the map, never two lists of ovals.** `routes.areas` no longer exists. Do not bring it back.
> - **760px is the card's width, not the window's.** A 1024px window has a 750px card, so it gets the list alone.
> - **Names are 13px at every width.** The map is laid out for its width (`src/data/transportationMap.ts`), never shrunk. Never type a
>   position, a ring or a name's side.
> - **The school's page is still the only source for which places are served.**
> - **`/__dev/bus-routes/`** draws it on invented schools (`?fixture=places`, `places-one-kind`, `places-near`, `places-far`).

**20. "What differs from School at a Glance"**, "Second source" row. Before: "none". After: "none for school facts; public gazetteers and
map data for map positions only".

**21. "Deliberately cannot"**, added: "Estimate where a place is, or copy a position from a design page."

## Files touched

| File | Change |
|---|---|
| `src/components/ServiceAreaCard.tsx`, `src/data/transportationMap.ts`, `src/lib/useCardWidth.ts` | new |
| `src/components/Transportation.tsx`, `SourceRow.tsx`, `src/lib/useRoutesLayout.ts`, `src/index.css`, `src/dev/BusRoutesHarness.tsx` | draw, style, source and test the card |
| `src/data/transportation.ts`, `transportationAsk.ts`, `transportation/cannon.ts`, `transportation/README.md` | types, question, data, rules |
| `scripts/check_transportation.mjs`, `i18n_fields.mjs`, `gen_data_schema.mjs`, `audit_scope.mjs`, `data_dependents.json` | check, extractor, schema, registries |
| `src/locales/*.json`, `src/data/overlays/transportation.*.json` and work files | English in Phase 1, nine locales in Phase 2 |
| The skill, `.claude/SKILLS.md`, `skills-guide.html`, `CLAUDE.md`, `design-sync.md`, `DATA-SCHEMA.md` | the new standard |
| The two Cannon research records and their ingested copies | locations, dated note |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`, `npm run build` and the plain-language check are clean. Rule 11 fails on each broken copy with its own message.
- [ ] **Positions, by script in the browser:** every rendered marker's bearing and distance from the campus square match the research
      record.
- [ ] **Wide, light and dark** at 1280px, beside the design page: 14 markers, 14 list rows, no overlap (measured from the rendered
      boxes, not the stored widths).
- [ ] **Card widths 761, 800, 900 and 966px** have the map. **760, 750, 390, 360 and 320px** have no `<svg role="img">` in the page, no
      campus legend item and all 14 places. No sideways scroll at any width.
- [ ] **Resizing** across 760px swaps the layout with no error in the console, and closing and reopening the card keeps it right.
- [ ] **One RTL language, Farsi**, wide and narrow: the card and list mirror; the map does not (Salisbury stays at the right).
- [ ] **A place that cannot be located** (`?fixture=places`): in the list with its note, no marker, still counted in the tally.
- [ ] **A place on both lists** (The Peninsula, Highland Creek, River Run): one row each, the dot-in-circle marker, "and a neighborhood
      stop".
- [ ] **Screen reader tree:** the map is one image with its sentence, no names inside it; the list has 14 items.
- [ ] Every position source link opens in Chrome and shows the record named beside it.
- [ ] Print preview: the list alone.
- [ ] The Ask the School list is identical before and after. Country Day's and Providence Day's cards match `main` in text and screenshot.
- [ ] `audit:mobile -- --only cannon,charlotte-country-day,providence-day`; `audit:rtlpunct` for fa and ar.

### Phase 2 — Locales

- [ ] `check:runtime`, `check:live`, `check:chrome`, `check:digits`, `check:sepdrift`, `check:dates`, and `i18n:leaks` per language.
- [ ] All nine languages at 390 and 1280px: ring labels clear of the names, legend and notes wrap cleanly. Read es, hi, fa and ar by eye.
- [ ] `design:verify` passes, and the comparison with the design page is in the report.

## Risks

| Risk | Mitigation |
|---|---|
| A reader takes a marker for a stop | Caption, the NOT STATED box, and no routes or times on the map |
| A reader takes our positions for the school's | Their own heading in the sources, which says they are ours |
| The old card returns on the next run | `areas` is deleted, and the skill, README, CLAUDE.md and schema doc change in the same PR |
| "14 named places" beside "14 bus routes" reads as one fact | It is a coincidence. The tally says "named places"; look at it in the English review |
| A translated ring label is longer than "5 mi" | Its space is reserved from the longest of the ten languages |

## Open questions

The five items under *Approvals needed*. **Default without an answer:** do not build.

## Implementation notes

Phase 1, 2026-12-25. The user ran `/implement servicemap` right after the approval question, which was taken as approval of
the plan with its five suggested answers.

- **The source line is one string,** `map.sourceLine` ("{{place}}: {{point}} · {{source}} · looked up {{date}}"), not a
  separate `map.lookedUp`: a language can then order the parts itself.
- **`lookedUp` joined the localizer's untouched keys** (`src/lib/localizeData.ts`). In Farsi and Arabic the localizer put
  direction marks inside the ISO date, and the page crashed.
- **Ring labels may leave the north axis.** With the real positions the 20-mile ring had no room there, so a label tries 24
  bearings and all four rings are labeled.
- **What speaks of the map goes with it:** a marker's note ("one marker, at the center of Concord") and "not placed on the
  map" show only beside the map, never on the list alone.
- **One fixture more than planned,** `places-crowded`: positions no scale can show, so the card falls back to the list.
- **The map's contents are `aria-hidden` inside the labeled image.** `role="img"` alone left all 14 names exposed in Chrome's
  accessibility tree.
- **Existing translations were carried over in Phase 1,** because the field paths moved from `routes.areas` to
  `routes.places` and `check:live` stops the build on a stale path. Each was matched by its English text. Two new strings
  (`alt` and the Concord note) and the new `en.json` keys wait for Phase 2, and show in English until then.
- **Beside the design page** (1280px): markers and rings moved, as expected; names sit to a marker's left or right, where the
  design puts some above or below; the north arrow is at the top left, clear of Salisbury; map names are 13px; Concord
  East/West carries its note; the caption names both kinds of point; each place in the sources has its own line.
- **The Point moved 0.01 mile** from the table above, to 35.53233, -80.92345: the first parcel download missed 4 of 1,030.
- **`audit:rtlpunct` fails in fa and ar until Phase 2,** with one mark each: the map caption is still English there, so its
  period draws on the wrong side. Rerun both after the caption is translated. Nothing else on any page is flagged.

### Phase 2, 2026-12-25

The user approved the English as built. The chrome keys and the two prose strings went into all nine languages, by English text.

- **The Farsi and Arabic source line isolates only the place and the source.** `longDate()` already isolates the date.
- **Miles are `mi` in Kreyòl** (*mil* also means a thousand), and one form of `ميل` in Arabic.
- **All nine languages at 1280 and 390px:** the map with its list wide, the list alone narrow, no overlap, no sideways scroll,
  15 translated position lines in the sources.
- **Design project:** *Transportation & Carpool Section - Cannon* (both layouts, `--fit`), *Home*, `app-css/app-4.css` and
  *As Built - Index* updated and verified byte for byte (artifact version `1798234981-2530`).
- **Beside the design page** (1280px), also: the map is drawn larger, so the 20-mile ring runs past its edges and its label left the
  north axis; markers are larger with the map; and the card has *Show sources*. At 390px only *Show sources* differs.
- **`audit:daterender` and `audit:moneyrender` were not run.** The only new dates are the 15 position lines, read in every language
  by script, and the change prints no money.

### Adversarial review 2026-12-25

**Pass 1:** 5 found, 5 confirmed, 0 rejected, 5 fixed, 0 declined.

1. must-fix: the live Skills Guide page had not been updated. Fixed.
2. minor: `audit:rtlpunct` fails in fa and ar on the English caption, and the notes did not say so. Fixed (noted above).
3. minor: `src/data/overlays/NOTES.md` said the place pills were unchanged. Fixed.
4. minor: the location record missed "RIVER RUN II" and "THE POINTE". Fixed.
5. minor: The Point's parcel count was short by four. Fixed, with the center.

**Pass 2, on the pass-1 fixes:** no findings. **Passes 3 and 4:** skipped, nothing was fixed or changed after pass 2.
