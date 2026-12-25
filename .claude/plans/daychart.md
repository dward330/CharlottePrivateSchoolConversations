---
name: daychart
title: Providence Day's Bus Routes & Stops card becomes the Day chart, and /transportation-and-carpool learns it as a standard layout
status: implemented
phases: 2
created: 2026-12-25
branch: feat/daychart
prs: [653]
---

# The Day chart for pickup areas with times and no stop order

## Goal

Providence Day's Bus Routes & Stops card stops listing pickup areas as ovals with a sentence of times.
It draws the **Day chart**: one row per pickup area, a circle at the morning pickup and at the afternoon
drop-off, on one time scale. `/transportation-and-carpool` learns that this is the standard for a school
that publishes pickup times but no stop order, so the next run does not bring the old card back. No
other card and no other school changes.

It worked when the card matches Option B, every time matches the research record, and nothing on the card
shows or implies a time at school or a ride length.

## Context

**Design page opened and read in full, 2026-12-25.** `project/Pickup Areas Visual Options.dc.html` in the
design project (slug `61c27c59-5840-4642-8db0-3a225d662262`, version `1798225108-7c64`, 37,270 bytes,
sha256 `b521531078c679bbbaeebb241c296a85d9e6cd5556121db71f3376a821e3c048`),
<https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Pickup-Areas-Visual-Options>. **Build only Option B,
"B · Day chart".** Ignore A, C, the option headers and the "My pick" box. The styles are the `pv-` rules under
`B · day chart`, the shared rules above them and the phone rules at the bottom. **Where this plan and the
page differ, the page wins, except for the four differences listed under Decisions.**

**The code today** (`main` at `6f9e7bdf`):

- `RoutesBody` in `src/components/Transportation.tsx` draws `groups` (stop grid or route lines, Country
  Day) or `areas` (name pills through `AreaRow`, Cannon and Providence Day).
- Types are in `src/data/transportation.ts`. `gen_data_schema.mjs` reads `export type X = { … }` as text,
  so write fields out, use no intersections, and put no non-exported type after an exported union.
- `src/data/transportationAsk.ts` composes Ask the School. Plain Node imports it: no `import.meta.glob`
  and no value import of `transportation.ts`.
- `scripts/check_transportation.mjs` (in the build) checks the card. No rule reads a time inside a row's
  `text`, so nothing guards Providence Day's times today.
- `src/dev/BusRoutesHarness.tsx` (`/__dev/bus-routes/`, never ships) draws the card on invented schools.

**Three shapes will exist, not two.** The brief calls the Day chart the second standard layout. Cannon's
name pills are already a shape of this card and stay as they are:

| The school publishes | Layout | Data field | School |
|---|---|---|---|
| Stops in order, with times | Stop grid / route lines | `groups` + `stops` | Country Day |
| Pickup points with times, no order | **Day chart** | `pickups` (new) | Providence Day |
| Place names only, no times | Name pills | `areas` | Cannon |

**What planning measured.** Option B was run inside the live Providence Day page in Chrome, at 320 to
1280px, in English and in draft Spanish, French, Telugu and Farsi labels. No project file changed.

- **It works as drawn in English from 390px up**, light and dark, with no sideways scroll.
- **At 320 and 360px it does not fit.** "Afternoon drop-off" runs 20px and 6px past the edge, and "At
  school" is wider than its band. At 320px "ASK THE SCHOOL" runs 4px past.
- **Longer languages fail sooner.** Spanish codes run up to 41px past the edge at 320px (and the page
  scrolls sideways by 6px), and 18px past at 390px.
- **The tightest desktop case is just above the 640px breakpoint.** At 641px the name column leaves the
  track 312px, narrower than on a 390px phone (317px).
- **In Farsi, every time sits a full label width away from its circle.** `<bdi>` around "7:00" resolves
  left to right, so `inset-inline-start:50%` means *left*, while the page's RTL rule shifts it the other
  way. The design's RTL rule therefore moves the label off its dot.
- With the four fixes below, nothing overflowed at any width in any of six languages (Arabic added), and
  every label was centered on its circle to 0.0px. One item is left: Farsi and Arabic zone labels need
  more line height, or they touch the tick times below.

## The data

**What Providence Day's file holds today:** `routes.areas` has one group of nine rows, each with a `name`,
`places[]` and a sentence in `text` that holds the times, then a tenth NOT STATED row, "Times at school".

**It can be restructured from what is already stored. No source needs re-reading.** The research record's
table "Where the buses stop, and when" already has the area, the place, both times and the exceptions in
separate columns, each checked against the school's page and form on 2026-12-25. `/implement` re-opens the
sources only if more than seven days have passed since then.

New types in `src/data/transportation.ts`:

```ts
/** One pickup point on the Day chart: when the bus stops there, never which bus or in what order. */
export type TransportPickupRow = {
  area: string            // 'Myers Park' — a proper noun, never translated
  stop: string            // 'Myers Park Country Club' — never translated
  detail?: string         // 'On Randolph Road.'
  pickup?: string         // '7:20 am'
  dropoffs?: string[]     // ['3:30 pm', '3:40 pm'], earliest first
  afternoon?: 'morningOnly' | 'askSchool'   // only when there is no plain afternoon time
  note?: string           // required with `afternoon`
}

/** No school with this layout states its times at school: the band is NOT STATED, and this asks. */
export type TransportSchoolTimes = { status: 'notStated'; question: string }

export type TransportPickups = {
  name: string            // 'Pickup areas and times'
  rows: TransportPickupRow[]
  schoolTimes: TransportSchoolTimes
}
```

`TransportRoutesCard` gains `pickups?: TransportPickups`. Providence Day's `areas` is replaced by:

| Area | Stop | Detail | Pickup | Drop-off | Status | Note |
|---|---|---|---|---|---|---|
| Ballantyne | Ballantyne Country Club | — | 7:00 am | 3:50 pm | | |
| Blakeney | 131 Main Restaurant | In the parking lot. | 7:00 am | 3:50 pm | | |
| Stonecrest | Regal Cinemas | — | 7:10 am | 3:40 pm | | |
| Carmel | Church of Jesus Christ of Latter-day Saints | 5815 Carmel Road. | 7:15 am | 3:35 pm | | |
| Dilworth | Covenant Presbyterian Church | Parking lot at Dilworth Road and Arosa Avenue. | 7:15 am | 3:35 pm | | |
| Myers Park | Myers Park Country Club | Morning pickup in the country club parking lot. | 7:20 am | 3:30 pm, 3:40 pm | | Afternoon drop-off is at the Myers Park Presbyterian Church Outreach Center or Freedom Park. |
| South Park | South Park Christian Church | On Park S Dr. | 7:20 am | — | `askSchool` | The sign-up form sends afternoon riders to Carmel or Foxcroft, but the school also lists an afternoon time here. |
| Mint Museum | Mint Museum | On Randolph Road. | 7:25 am | — | `morningOnly` | In the afternoon, riders get off at the Myers Park Outreach Center. |
| Foxcroft | Foxcroft Swim/Racquet Club | On Sedley Road. | 7:30 am | 3:30 pm | | |

`schoolTimes.question` is today's question, unchanged: "What time does each bus reach school in the
morning, and what time does it leave in the afternoon?" The headline, `note`, `sources`, `verify` and
every other card stay as they are.

**App data against the design page.** All nine areas, stops and times match. The differences are wording only:

- The page splits each sentence into a short detail and a note. The table above uses the page's wording.
- South Park's row today ends "so ask which is right". The page drops it, because the code says so. Ask
  the School still quotes both of the school's answers.
- The sentence "The school does not say when buses reach campus…" goes. The legend's NOT STATED code
  carries it, and the question stays in Ask the School.
- The rows are in the school's own order today, and in pickup order on the page.

## Decisions

- **`pickups` is a new field, not a change to `areas`** — Cannon's pills keep working untouched.
- **The conflicting South Park time (3:40 pm) is never typed on the row.** It stays out of the scale and is
  quoted only in Ask the School.
- **Rows are stored in chart order and the check enforces it** — sorting at render would hide a data
  mistake and break the overlay paths.
- **The scale is derived, never typed.** Each zone runs from 5 minutes before its earliest time to 5
  minutes after its latest, rounded out to 5-minute marks. The band is 16%, and the zones share the other
  84% by minutes. Providence Day: 6:55–7:35 and 3:25–3:55, so 40 + 30 minutes at 1.2% each gives the page's
  48 / 16 / 36.
- **Positions come from the digits of the localized time**, so they work in every language.
- **Times on the track print without am/pm, as drawn.** The zone label and the screen-reader sentence carry it.
- **The Day chart needs no width hook.** It is CSS only. `useRoutesLayout` stays with the grid and lines.

**Four differences from Option B**, each from a defect measured above. The wide English card looks the same
as the page:

1. **Times are centered with a physical `left: 50%` and `translateX(-50%)`**, with no RTL rule. The point
   has no width, so this is right in both directions.
2. **The stacked layout follows the card's width, not the screen's** (`@container (max-width: 640px)`).
   Every phone still stacks. The change: windows from 641px to about 740px stack too, and so do the
   narrowest windows that show the side contents list.
3. **Zone labels and codes may wrap to a second line** when their zone is too narrow. The axis labels
   become a three-column row using the same percentages, so they cannot run into each other.
4. **The axis row sits outside the list, and the track is hidden from screen readers.** The page has both
   inside the list, so a reader would hear "7:00" and then the sentence that repeats it.

**Three cases the page does not draw**, because the skill may use them without asking. Providence Day uses
none of them. They are built and tested on invented schools only:

- **One zone** (a school with only morning, or only afternoon, times): one zone at 84% and the band at
  16%, on the school's side. No row carries a code.
- **An area with two stops**: one row per stop, each with the area's name. The tally counts areas.
- **A long time window**: tick lines stay every 10 minutes, but only every 20 or 30 minutes is labelled
  once 10 minutes is narrower than 12% (Providence Day is exactly 12%).

## Approvals needed

**None open. Approved by the user 2026-12-25** ("yes, lets go with your recommendation"): the whole plan, the
skill edits, the four differences from Option B and the three undrawn cases above. Do not ask again. The
stop for the English review after Phase 1 still applies, and deploying is still the user's call.

## Out of scope

- Country Day's and Cannon's cards, and every other Providence Day card.
- The Compare rows, Options A and C, and a "Your stop" picker (the page has none here).
- Editing the *Pickup Areas Visual Options* page. It stays as the reference.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch and check the design.** `git checkout -b feat/daychart`. Call `list_files`, then `read_file`
   on the design page. If its sha256 differs from the one above, read Option B again and report the change.
2. **Types** in `src/data/transportation.ts`: add the three types and `pickups?`. Fix the comments that say
   Providence Day uses `areas` (the header, the routes card and near `PROGRAMS`).
3. **Scale helper**, new `src/data/transportationPickups.ts`, importable under plain Node: `clock(text)` →
   the `h:mm` digits; `minutesOf(text, 'am' | 'pm')`; `dayScale(rows)` → `{ zones, band, ticks, at() }` in
   percent; `areaCount(rows)`. No React, no i18n.
4. **Component**, new `src/components/PickupDayChart.tsx`, drawn by `RoutesBody` when `data.pickups` exists:

   | Piece | Draws | Reuses |
   |---|---|---|
   | `DayLegend` | NOT STATED, circle, hatched swatch + NOT STATED | `ls-legend`, `NotStatedLegendItem`, `NotStatedChip`, `StopMarker` |
   | group head | name and tally | `ls-group-head`, `ls-group-name`, `ls-group-tally` |
   | `DayAxis` | zone labels, band label, tick times (`aria-hidden`) | new |
   | `PickupRow` | an `<li>`: name, stop, detail, track, note, `rv-sr` sentence | `rv-dot`, `rv-sr`, `ls-code` |
   | `DayTrack` | band, ticks, segments, circles, code (`aria-hidden`) | new |

   From the grid and lines work it takes the marker, the hidden-text class and the chips. It does not take
   the picker, `columns`, the width hook or the line drawing, which all depend on an order. Export the
   shared small pieces from `Transportation.tsx`, or move them to `GlancePrimitives.tsx` if that would make
   an import cycle. `CardNote`, `VerifyNotes` and `SourceRow` stay where they are. Pass every data string
   through `localizeMoneyText`. Update the header comment's display rules.
5. **Segments, exactly:** solid from the pickup to the band; dashed across the band when there is a
   drop-off **or** `askSchool`; solid from the band to the **latest** drop-off. `morningOnly` stops at the
   band's edge. A code sits 2% inside the afternoon zone: `morningOnly` with `data-tone="ref"`, `askSchool`
   with `data-tone="ns"`.
6. **Styles** in `src/index.css`, beside the `rv-*` rules: Option B's `pv-` rules with the fixes above. Do
   not copy the page's `pv-` rules for A or C, and do not redefine `.rv-dot` or `.rv-sr`. Also:
   - `print-color-adjust: exact` on the chart, or its lines and hatching vanish on paper;
   - the `pv-` caps labels in the no-letter-spacing list for bn, te, fa, hi and ar (~line 7005), with line
     height 1.6 on those labels in those languages;
   - `font-family: "Barlow", var(--sans)` on area and stop names, as `.rv-stop-name` has.
7. **Strings** in `src/locales/en.json`, under `transportation`:

   | Key | English |
   |---|---|
   | `code.morningOnly` | MORNING ONLY |
   | `code.askSchool` | ASK THE SCHOOL |
   | `legend.stopTime` | a stop time |
   | `legend.atSchool` | at school: arrival and departure times |
   | `pickups.morning` | Morning pickup |
   | `pickups.atSchool` | At school |
   | `pickups.afternoon` | Afternoon drop-off |
   | `pickups.tally_one` / `_other` | {{count}} area / {{count}} areas, earliest pickup first |
   | `pickups.or` | {{a}} or {{b}} |
   | `pickups.sr.both` | Pickup {{pickup}}, drop-off {{dropoff}}. |
   | `pickups.sr.morningOnly` | Pickup {{pickup}}. No afternoon drop-off here. |
   | `pickups.sr.askSchool` | Pickup {{pickup}}. Afternoon drop-off unclear, ask the school. |
   | `pickups.sr.pickup` / `.dropoff` | Pickup {{pickup}}. / Drop-off {{dropoff}}. (one-zone schools) |

   "At school" is also a duration in some languages. The translator note says it means *while the bus is at
   the school*, never "during class".
8. **Data**: restructure `src/data/transportation/providence-day.ts` to the table above. Replace its header
   comment about `areas`.
9. **Ask the School**: `askQuestions()` reads `routes.pickups.schoolTimes.question` where the NOT STATED row's
   question came from. The list on the page must be identical, in the same order, before and after.
10. **Extractor** `scripts/i18n_fields.mjs`: `routes.pickups.name`, `rows[].detail`, `rows[].pickup`,
    `rows[].dropoffs[]`, `rows[].note` and `schoolTimes.question` are prose. `rows[].area`, `rows[].stop`,
    `rows[].afternoon` and `schoolTimes.status` are not.
11. **Check** `scripts/check_transportation.mjs`, new rule 10. It fails when:
    - a time is not `h:mm am|pm`, a pickup is not am, or a drop-off is not pm;
    - rows are out of pickup order, or a tie is not alphabetical;
    - drop-offs are out of order, or less than 10 minutes apart (their labels would collide on a phone);
    - a row has both drop-offs and `afternoon`, or neither, in a school with an afternoon zone;
    - a row with `afternoon` has no note;
    - an `askSchool` area is not named in `ask.questions`;
    - a row has no time at all, or an area and stop pair appears twice;
    - a card has `pickups` together with `groups` or `areas`;
    - the two zones differ in percent per minute.

    Rule 6 accepts `pickups` as content, and the closing lines name the school's layout ("Day chart, 9
    areas"). Prove each failure with a broken copy in the scratchpad through `TRANSPORT_DIR`, and read which
    message printed.
12. **Test page** `src/dev/BusRoutesHarness.tsx`: fixtures `pickups` (all four row cases, long names),
    `pickups-am`, `pickups-pm`, `pickups-long` (two-hour windows) and `pickups-two-stops`.
13. **Generated docs**: teach `scripts/gen_data_schema.mjs` the new shape (the rule text, and a data-point
    row per area), then `npm run schema`.
14. **Research record**: leave its facts alone. Add a dated note under *Layout and column order* and *User
    decisions 2026-12-25*: the user replaced place rows with the Day chart later the same day. Then run the
    `ingest-source-material` skill for that file.
15. **The skill and its documents**: apply the next section, plus:
    - `src/data/transportation/README.md`: the shape table, the two `areas` rules, the classes list and the checks;
    - `CLAUDE.md`, *Transportation & Carpool*: replace the sentence "A school with one timed stop per pickup
      area and no campus time also uses `areas`…" with the Day chart rule, and "two layouts" with the
      three-way table's rule in one sentence;
    - `.claude/SKILLS.md`: the `updated` line, step 4b, and the two callouts on layouts;
    - `.claude/docs/skills-guide.html`, republished to the Skills Guide artifact;
    - the memory note `transportation-area-name.md`.

    Then `grep -rn "one timed stop"` across `CLAUDE.md`, `.claude/`, `src/data/` and `scripts/` must find only
    plans and dated history.

**→ STOP. `/implement` ends its turn here and waits for the user's review.**

### Phase 2 — Every other locale

1. **Chrome**: the new keys in the other nine catalogs, with each language's plural forms.
   `code.askSchool` uses that language's own title for the Ask the School card.
2. **Prose**: re-extract, then splice. Times, the group name and the question already have translations and
   are matched by English text, never by position. New: the details and the notes. In fa and ar, write
   "5815 Carmel Road" with the street first and the number after it, as it is today.
3. **Re-capture** the design project from the finished page (see `.claude/docs/design-sync.md`):
   - *Providence Day School*, as usual. It shows every card **closed**, so the Day chart is not visible there.
   - **New page** *Transportation & Carpool Section - Providence Day*, unfolded, as Cannon has. This is the
     one to compare with Option B. Add it to `compat.json` and *As Built - Index*.
   - `app-css/`, since the CSS changed. Then `npm run design:verify` on each file.
4. **Compare the built card with Option B** at 1280 and 390px and tell the user every difference: the four
   above, and anything else.

## Exact changes to the skill

All in `.claude/skills/transportation-and-carpool/SKILL.md`.

**1. The standard (intro)**

Before:
> **The standard for Bus Routes & Stops has two layouts** (user, 2026-12-25, plan `routelines`), both on that
> page: a **stop grid** when the card is wide enough, and **route lines** when it is not. […] Read both pages every run.

After:
> **Bus Routes & Stops has two standard layouts, and what the school publishes picks one:**
>
> - **It publishes routes** (ordered stops with times): the **stop grid**, or **route lines** when the card is
>   narrow (user, 2026-12-25, plan `routelines`). […existing text on the picker, markers and Route States…]
> - **It publishes pickup points with times, but not which stops share a bus or their order**: the **Day
>   chart** (user, 2026-12-25, plan `daychart`, Providence Day first). One row per area on one time scale,
>   with a circle at the pickup and at the drop-off. Its design is **Option B only** on
>   [*Pickup Areas Visual Options*](https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Pickup-Areas-Visual-Options)
>   (`project/Pickup Areas Visual Options.dc.html`). Ignore Options A and C and the "My pick" box.
>
> A school that publishes both uses the routes layout. A school that publishes place names and no times
> (Cannon) keeps name pills. Step 4b makes the choice. Read all three pages every run.

**2. The card table, `routes` row**

Before: "**Stop grid or route lines.** A "Your stop" picker; […] A school that publishes places but no order
shows place names as pills instead, with a NOT STATED row"

After: "**Stop grid or route lines**, for a school that publishes routes: a "Your stop" picker; […]. **Day
chart**, for pickup points with times and no order: a legend; an axis with morning, at-school and afternoon
zones; one row per area, earliest pickup first. Place names with no times show as pills, with a NOT STATED row"

The class list below the table gains "and the Day chart (`pv-*`)".

**3. Adapting without asking** — added after the routes card bullet:

> - **The Day chart:** any number of areas; time zones and the split between them derived from the school's
>   own times; one zone when the school publishes only morning or only afternoon times; an area with more
>   than one stop (one row per stop).

**4. Design changes need approval** — added after "For the routes card, what neither layout shows well…":

> For the Day chart: anything it cannot show without implying something the school does not state. That
> includes a school that gives a time for only a few of its areas, an area with no time at all, an afternoon
> the school is silent about (neither a time, nor "morning only", nor two answers), a published time at
> school, and two drop-off times less than 10 minutes apart.

**5. Step 1**

Before: "`read_file` on `project/Transportation & Carpool Section.dc.html` and `project/Transportation &
Carpool Section - Route States.dc.html`"

After: the same two, "and `project/Pickup Areas Visual Options.dc.html` (**Option B only**)".

**6. Step 2, the checklist's "Routes and stops" row** — added at the end:

> **for pickup points with no order, per area:** the area's name, the stop's name, where exactly the bus
> stops, the morning pickup time, every afternoon time, and any exception in the school's words (morning only,
> a different afternoon place)

**7. Step 3, the research record** — added after "a route table":

> - **or a pickup table**, when the school gives times but no order: one row per stop with the area, stop,
>   location detail, morning pickup, every afternoon time, the afternoon status when there is no plain time
>   (`morningOnly`, or `askSchool` when the school's pages disagree, with both quotes) and a note that
>   explains it;

and in "where the order comes from", Before: "the card then shows place names, never a line or a grid";
After: "the card is then the Day chart when there are times, or place names when there are none, and never a
route line or a grid".

**8. Step 4** — added to the routes card paragraph:

> For the Day chart: every time matches the source exactly, and every row with a code has a note that
> explains it.

**9. Step 4b** — retitled *choose the layout, then work out the grid's column order*. It opens with:

> | The school publishes | Layout | Data |
> |---|---|---|
> | Ordered stops, with or without every time | Stop grid and route lines | `routes.groups`, `routes.stops` |
> | Pickup points with times, no order | Day chart | `routes.pickups` |
> | Both | Stop grid and route lines | `routes.groups`; the pickup points go in "Held, no card yet" |
> | Place names, no order, no times | Name pills | `routes.areas` |
>
> Write the layout and the reason in the record. **Never infer an order from the times:** two areas a few
> minutes apart may be on different buses.

Before (the last paragraph, deleted):
> **One timed stop per pickup area and no campus time is neither a grid nor route lines** (user, 2026-12-25).
> Use `areas`: one row per area, its published times in the row's `text`, and a NOT STATED row for the campus
> times. Record that as the layout, with the reason.

After:
> **For the Day chart,** list the rows earliest morning pickup first, ties in alphabetical order. The times at
> school are always NOT STATED, with one question for Ask the School. Never record, draw or estimate an
> arrival, a departure or a ride length. When the school's pages give two answers for an afternoon, type
> neither: use `askSchool`, and quote both in Ask the School.

**10. Step 5, the coverage row** — "layout: grid and lines / lines only (reason) / places" becomes "layout:
grid and lines / lines only (reason) / Day chart / places", and "pickup points with a time: n of n" is added.

**11. Step 6, the report**

Before: "**The routes card's layout:** grid and lines, or route lines only, with the reason from Step 4b."

After: "**The routes card's layout:** grid and lines, route lines only, Day chart or place names, and why,
from Step 4b."

**12. Step 8** — the brief also carries "or the pickup table, in chart order, ready to type into
`routes.pickups`". The verification list gains:

> - on the Day chart: every time matches the source exactly; rows run in pickup order; the morning and
>   afternoon zones use the same scale per minute; no arrival time, departure time or ride length appears
>   unless the school states it; every row with a code has a note that explains it;

**13. "What the third build settled"** — its first two bullets go:

Before:
> - **One timed stop per area uses `areas`** (user, 2026-12-25). Providence Day prints one stop for each pickup
>   area […] So each area is a row, with its times in the row's `text`.
> - **No check reads a time inside `text`.** Compare those rows with the record line by line […]

After, as a new section:
> ### What the Day chart settled (plan `daychart`, 2026-12-25)
>
> - **Providence Day uses the Day chart, never `areas`.** Its first card, one oval and one sentence per area,
>   was replaced the same day. Do not bring it back.
> - **Each time is its own field** (`pickup`, `dropoffs`), so `check:transportation` reads all of them: format,
>   order, the exception rules and the scale.
> - **`schoolTimes` holds the question** the old "Times at school" row held.
> - **Where the design page and the built card differ, the built card is right.** The page centers times
>   wrongly in Farsi and Arabic and overflows on small phones. The plan lists each difference.

The bullets on Google Forms, seasonal forms and the Financial Aid check stay.

**14. "What the second build settled"** — the pills bullet gains "**only when the school publishes no times**;
with times, it is the Day chart".

## Files touched

| File | Change |
|---|---|
| `src/components/PickupDayChart.tsx`, `src/data/transportationPickups.ts` | new |
| `src/components/Transportation.tsx`, `src/index.css`, `src/dev/BusRoutesHarness.tsx` | draw, style and test the chart |
| `src/data/transportation.ts`, `transportationAsk.ts`, `transportation/providence-day.ts`, `transportation/README.md` | types, question, data, rules |
| `scripts/check_transportation.mjs`, `i18n_fields.mjs`, `gen_data_schema.mjs` | check, extractor, schema |
| `src/locales/*.json`, `src/data/overlays/transportation.*.json` and their work files | English in Phase 1, nine locales in Phase 2 |
| The skill, `.claude/SKILLS.md`, `skills-guide.html`, `CLAUDE.md`, `design-sync.md`, `DATA-SCHEMA.md` | the new standard |
| The Providence Day research record and its ingested copies | dated note |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`, `npm run build` (it runs `check:transportation`, `check:schema`, `check:cardlink`) and the
      plain-language check are clean. The new check rule fails on each broken copy with its own message.
- [ ] **Every time, by script:** the times on the rendered page equal the research record's table, all nine
      areas, with South Park's 3:40 pm absent.
- [ ] **The scale, by script:** pixels per minute are equal in both zones, and every circle is at its minute.
- [ ] **The four cases, by eye and by script:**
      Myers Park has two circles, the line reaches 3:40, and the note names both drop-off places.
      Mint Museum's line stops at the band, with no dashes, MORNING ONLY and its note.
      South Park's dashes cross the band to ASK THE SCHOOL, with its note and no time.
      Times at school: hatched, NOT STATED in the legend, no tick or time in the band, and the question in Ask
      the School.
- [ ] **Light and dark** at 1280px, next to the design page. No fixed colors in the new CSS.
- [ ] **Widths 320, 360, 390, 640, 641, 700, 768, 960, 1076, 1280**: no sideways scroll, no label past its
      zone, no two labels touching.
- [ ] **One RTL language, Farsi**, in Phase 1 with English prose: the chart mirrors, times read left to right,
      and every time is centered on its circle.
- [ ] Screen-reader text: nine list items, one sentence each, no bare times read out.
- [ ] Print preview shows the lines, circles and hatching.
- [ ] Country Day's and Cannon's cards are unchanged: same text, same screenshots as `main`.
- [ ] Every other Providence Day card's text is unchanged, and so is the Ask the School list.
- [ ] `audit:mobile -- --only providence-day,cannon,charlotte-country-day` (a component change would
      otherwise widen it to every school). `audit:rtlpunct` has no `--only` and widens by itself: run
      `--lang fa` and `--lang ar` side by side.

### Phase 2 — Locales

- [ ] `check:runtime`, `check:live`, `check:chrome`, `check:digits`, `check:sepdrift`, `check:dates`, and
      `i18n:leaks` per language.
- [ ] All nine languages at 320, 390 and 1280px with the overflow script. Read es, hi, fa and ar by eye.
- [ ] `design:verify` passes, and the comparison with Option B is in the report.

## Risks

| Risk | Mitigation |
|---|---|
| The old card returns on the next run | Skill, CLAUDE.md, README, schema doc, type comments and research record all change in one PR, and a grep proves it |
| A question silently leaves Ask the School | Step 9 compares the list before and after |
| A long translation overflows | Labels and codes wrap; every language is measured at 320px |
| A reader takes the solid line for a ride | The band is hatched, labelled "At school" and NOT STATED, and no ride length is printed |

## Open questions

None. The user approved stacking by the card's width (difference 2) on 2026-12-25.

## Implementation notes

### Phase 1 (2026-12-25, `feat/daychart`)

Differences from the steps above, all additions:

- **`transportation.pickups.tallyAfternoon_*`** ("earliest drop-off first") is a new key, for a school
  that publishes afternoon times only. No shipped school uses it.
- **`check:transportation` rule 10** also fails on a row with no pickup when others have one, an
  `afternoon` code in a chart with no afternoon zone, an ASK THE SCHOOL note that prints a time, a zone
  narrower than 20% of the track, drop-offs too close to label, and a `schoolTimes` question with no Ask
  card. It prints each school's layout.
- **Long windows:** the 5-minute pad grows until a time sits at least 5% of the track from a zone's edge,
  marks fall back to every 60 minutes, and a mark too near a zone's edge draws its line with no label.
- **The three shared pieces** (`NotStatedChip`, `NotStatedLegendItem`, `StopMarker`) moved to
  `GlancePrimitives.tsx`, because the chart and the routes card both need them and would import each other.
- **`<bdi>` around a time sits inside the positioned `<span>`.** A `<bdi>` of digits resolves
  left-to-right, so an `inset-inline-start` on it points the wrong way in Farsi and Arabic.
- **The nine overlays lost the 18 entries of the removed place rows,** and 13 shared entries had their
  field paths recomputed from the live data (`check:live` fails on a dead entry). No translation text
  changed. 11 new strings wait for Phase 2.

### Adversarial review 2026-12-25

**Pass 1** (at `46526754`): 6 found, 6 confirmed, 0 rejected, 6 fixed, 0 declined.

- 1.1 must-fix, the Skills Guide artifact was not updated: fixed (version `1798227727-84e3`).
- 1.2 should-fix, screen-reader sentences doubled the period after a translated "p.m.": fixed in
  `PickupRow`, including the direction mark Farsi times carry. Phase 2 needs no wording workaround.
- 1.3 should-fix, the narrow-window case was in the check only: fixed in the skill, README and schema doc.
- 1.4 minor, the ASK THE SCHOOL check accepted any question naming the area: fixed, it must mention the afternoon.
- 1.5 minor, the scale helper was not in `data_dependents.json`: fixed, with `transportationRoutes.ts`.
- 1.6 minor, `areas` described without "and no times": fixed wherever it appeared.

**Pass 2** (on the pass-1 fixes): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.

- 2.1 minor, the skill's rule of thumb over-flags long windows: fixed, it now says to confirm with `dayScale()`.
- 2.2 minor, the check's header comment kept the old question rule: fixed.

**Pass 3** (on the pass-2 fixes): 0 found. **Pass 4:** not run, nothing was fixed after pass 3.
Nothing is open, and nothing was fixed without a re-review.

### Phase 2 (2026-12-25)

- **All nine languages:** the new `transportation.*` keys in each catalog, and 11 strings per overlay. No existing
  translation changed. The word choices and the soft spots for a native reviewer are in `src/data/overlays/NOTES.md`.
- **`code.askSchool` is shorter than the Ask the School title in fr, it and ht.** That title means "questions to ask the
  school", which reads oddly as a status and ran past its row at 320px.
- **One CSS rule was added:** on a card 300px wide or less, the "At school" label drops its letter spacing and padding, so
  no language splits a word there. English gets it too.
- **Two docs notes:** the design project's stylesheet limit went from 44 to 48 KB per file, because the CSS outgrew four
  files; `Home` was captured and matched its page, so it was not republished.

### Built card against Option B

Measured in Chrome at 1280 and 390px light, and 1280px dark. Same texts, fonts, sizes, colors, row heights and scale.
What differs, all of it:

1. **"At school" may wrap.** At 390px it takes two lines, and the axis is 9px taller. In Option B the words run past the band's edges.
   The zone names can wrap too, and sit 2px lower.
2. **ASK THE SCHOOL and MORNING ONLY sit on the row's line,** 11px lower than in Option B, and may wrap in a longer language.
3. **The rows stack by the card's width** (640px or less), not the screen's.
4. **In Farsi and Arabic the times are centered without a separate rule.** Option B's rule would have moved them off their circles.
5. **Screen readers** get the axis outside the list, a hidden track, and one sentence per row. Option B left the bare times readable as well.
6. **Bangla, Telugu, Farsi, Hindi and Arabic** labels have no letter spacing and taller lines. Place names stay in Barlow.
7. **Printing** keeps the lines, circles and hatching, and never splits a row across pages.
8. **On cards of 300px or less** the "At school" label is set tighter.
9. **Around the chart,** the card has the app's own frame: Show sources, the close button, the NEW flag for 30 days and 12px
   more width at 1280px. The NOT STATED legend keeps the app's straight apostrophe.
