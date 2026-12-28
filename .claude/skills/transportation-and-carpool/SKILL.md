---
name: transportation-and-carpool
description: >
  Add a school's Transportation & Carpool research area (slug `transportation`), or refresh it
  when the school already has one, from the school's OWN live website: bus routes and stops,
  what the bus costs, shuttles and the late bus, how to sign up, carpool, parking and student
  driving. Takes the school as its argument (`/transportation-and-carpool
  charlotte-country-day`) and picks the mode itself: no data file for the school means ADD (full
  research, a go / no-go, a build plan); a data file means REFRESH (the same full read of the
  live site, then every route, time, fare, date, rule, question and citation compared with what
  the app shows, and a plan that changes only what moved). With no argument, or one that does
  not match exactly one school in the app, it asks first. Reads the approved design page every
  run and the site in Claude in Chrome, records every fact with its URL and read date, and hands
  off to /plan. A new card or layout needs the user's approval; there is NO standing approval
  here. Use when the user types /transportation-and-carpool, or asks to "add Transportation &
  Carpool for <school>", "add the next school to Transportation & Carpool", "refresh <school>'s
  bus routes", "are <school>'s bus fares still right", "has <school> posted next year's bus
  schedule". This skill writes ONLY source-material, a design proposal page when one is needed,
  and the plan (via /plan), never app code.
---

# /transportation-and-carpool — from a school's own website to a Transportation & Carpool plan

How a child gets to this school and home again: the bus routes and every stop, the fare, the
shuttle and the late bus, how and when to sign up, and what the school says about carpool,
parking and student drivers. **One command, two modes** (user, 2026-12-26), and Step 0 picks the
mode from the repo:

- **Add**, for a school without the area: **resolve the school → read the design page → read
  the school's own site → record every fact → re-verify → score → go / no-go → propose any
  design change → `/plan` → `/implement`**.
- **Refresh**, for a school that has it: **read what the app holds → the same full read of the
  school's own site → compare every fact → re-check the layout → the user's calls → update the
  record → `/plan` → `/implement`**. The *Refresh mode* section says how it uses the steps below.

It is modeled on [`/school-at-a-glance`](../school-at-a-glance/SKILL.md) (user, 2026-12-23)
and keeps that skill's phases, file locations and conventions. Where the two differ, the
difference is listed under *What differs from School at a Glance* below.

**The approved design** is the design project page
[*Transportation & Carpool Section*](https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Transportation-Carpool-Section)
(`project/Transportation & Carpool Section.dc.html`, design project slug
`61c27c59-5840-4642-8db0-3a225d662262`). Its reference school is Charlotte Country Day and
its figures were read on 2026-12-14. **Every figure on it is an example of the pattern,
never data to copy.** The area name was set by the user on 2026-12-14: "Transportation &
Carpool", never "Getting to School".

**Bus Routes & Stops has four standard layouts, and what the school publishes picks one, in this
order:**

- **It publishes routes** (stops in order): the **stop grid**, or **route lines** when the card
  is narrow (user, 2026-12-25, plan `routelines`), both on that page. They share one data set
  and one "Your stop" picker. A circle is a neighborhood stop, a square is a campus. States
  Country Day does not have (more than five stops, a stop with no time, a long name) are on
  *Transportation & Carpool Section - Route States*.
- **It publishes when each bus leaves its stop, when buses leave school, or both, but no arrival
  times, and nearly every route is one stop**: the **departure board** (user, 2026-12-25, plan
  `transportlatin`, Charlotte Latin first). One row per stop: a circle when the bus leaves the stop, a
  square when a bus leaves school, and a "Your rider" picker by grade. A narrow card shows one block
  per stop. Its design is *Transportation & Carpool Section - Charlotte Latin*
  (`project/Transportation & Carpool Section - Charlotte Latin.dc.html`).
- **It publishes pickup points with times, but not which stops share a bus or their order**: the
  **Day chart** (user, 2026-12-25, plan `daychart`, Providence Day first). One row per pickup
  point on one time scale, with a circle at the pickup and at the drop-off. Its design is **Option
  B only** on [*Pickup Areas Visual Options*](https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Pickup-Areas-Visual-Options)
  (`project/Pickup Areas Visual Options.dc.html`). Ignore Options A and C and the "My pick" box.
- **It publishes only the names of the areas or neighborhoods served**: the **service-area map**
  (user, 2026-12-25, plan `servicemap`, Cannon first). Every place once in one alphabetical list,
  with a map beside it when the card is wider than 760px. A narrower card is the list alone. Its
  design is [*Service Area Map Draft*](https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Service-Area-Map-Draft)
  (`project/Service Area Map Draft.dc.html`), **for look and layout only: its marker positions were
  placed by hand, so never copy one.**

A school that publishes routes and pickup points uses the routes layout. A school that publishes
none of the four gets no graphic: follow the rules for gaps. Step 4b makes the choice. Read all
five pages every run.

## What the design contains, in order

1. The section head, then a **two-sentence lead**: a bold sentence on how students get to
   this school, and a muted sentence on how and when families sign up.
2. **Four stat tiles**, each a value, a label and a one-line note.
3. **Six cards**, closed by default, each with a title, a teaser, a body and Show sources:

   | Key | Title | Shape |
   |---|---|---|
   | `routes` | Bus Routes & Stops (wide) | **Stop grid or route lines**, for a school that publishes routes: a "Your stop" picker; a legend; groups (Morning / Afternoon) with every route, its AM or PM code, and its stops in driving order with their times; a note on how to read the times. **Departure board**, for times buses leave a stop or leave school, with no arrival times: a "Your rider" picker; a legend; one row per stop with a column per time; stops that share the same buses drawn as one line. **Day chart**, for pickup points with times and no order: a legend; an axis with morning, at-school and afternoon zones; one row per pickup point, earliest pickup first. **Service-area map**, for place names only: a legend; a map of the places around campus with mile rings (card wider than 760px); one alphabetical list of every place; the school's own remark; a NOT STATED box for stop places and times |
   | `cost` | What the Bus Costs | One cell per fare zone with the round-trip figure and the one-way price, a cell for a second child, a billing note |
   | `late` | Shuttle & Late Bus | Time-coded entries for shuttles and the late activity bus, and who may ride it |
   | `signup` | Signing Up | Date-coded entries (opens, deadline, passes arrive) and word-coded entries (capacity, delay notices) |
   | `carpool` | Carpool, Parking & Driving | Cells for student drivers, weather holds, drop-off spots, carpool line times |
   | `ask` | Ask the School (wide) | A numbered list of questions the school's own pages leave open |

4. A "Research current as of <date>" line.

It is built from the Learning Support and School at a Glance classes (`ls-section`,
`ls-stats`, `ls-groups` / `ls-row` / `ls-code`, `ls-grid` / `ls-cell`, `ls-entries` /
`ls-entry`, `ls-questions`, `sg-fig`, `srcrow`), plus the area's own routes graphic
(`rv-*`), departure board (`dp-*`), Day chart (`pv-*`) and service-area map (`sa-*`). All of them already exist in `src/index.css`. **Reuse those components; never create parallel ones.**

## The rules the design sets

- **NOT STATED is a first-class value.** When the school's own pages do not say something a
  parent would expect (a sibling fare, carpool times), the cell shows the dashed NOT STATED
  code and one sentence saying what was looked for. Never guess, never fill from another
  school, never leave the cell out silently.
- **Every NOT STATED also becomes a question in Ask the School**, written the way a parent
  would ask it. The data type requires the question on the gap cell, so a gap without one
  does not compile.
- **A contradiction between the school's own pages is a question, not ours to resolve.**
  Country Day's About page says "7 bus stops" and its schedule names six. The card prints
  what the most specific live page says (the schedule itself), never a merged figure, and
  Ask the School quotes both. A dev-only `verify` note records it too.
- **Speak with the school** (`CLAUDE.md`, user 2026-12-24): a card says it in our own natural
  sentence. Quote only when the exact words matter, as when two pages disagree. A quote that
  stays is short and in quotation marks.
- **Every fact keeps its source URL**, and every card's Show sources lists the pages.
- **Plain parent-facing language** (8th–10th grade), in line with the copy on the page.
- **Fares always state their school year.**

## Adapting without asking

These are inside the approved design. The skill does them on its own and lists them in its
report:

- **Stat tiles:** the four most useful published facts for this school, in the value /
  label / note shape. A school with no bus fills them from carpool, parking, shuttle or
  care facts. Every tile figure is also printed on a card, char-for-char, so it has a source.
- **Drop a card the school has nothing for**; never ship an empty one. The exception: when
  the absence is the finding (no bus service at all), say so plainly in the lead and in the
  card it belongs to.
- **Rename groups, codes and cell titles to the school's own terms** (zones, route names,
  campuses, divisions). They are data, never fixed chrome.
- **More or fewer routes, zones, entries and questions** than the reference.
- **The routes card:** any number of routes and stops; group names in the school's own terms;
  one group when buses run one direction only; no picker when there is one route or one
  neighborhood stop; **route lines at every width** when a group has more than 10 stop columns
  or no single column order works (Step 4b).
- **The departure board:** any number of stops; up to six times in each half of the day; no activity
  buses; one half only; no picker when the school gives no grades; a group of stops that share the same
  buses drawn as one line.
- **The Day chart:** any number of areas; time zones and the split between them derived from the
  school's own times; one zone when the school publishes only morning or only afternoon times; an
  area with more than one stop (one row per stop).
- **The service-area map:** any number of places from three up; the scale and ring spacing; where
  each name sits beside its marker; leaving out a marker kind the school does not have.
- **If the school publishes nothing at all on getting to school, do not add the section.**
  Report that and stop (Step 5).

## ⛔ Design changes need the user's approval

There is **no standing approval** in this area (School at a Glance has one; it covers that
area only). When the research shows the school needs something the design does not have (a
new card, a different layout for a card, a route map, a fare calculator, a per-division
carpool timetable, a new stat pattern), do not build it and do not squeeze the data into a
card that does not fit. Step 7 holds the procedure. **Keep the bar high:** propose a change
only when the data clearly does not fit, never for a difference the adapting rules cover.
One strong proposal is better than five marginal ones.

For the stop grid and route lines, what neither shows well is a design change: a loop route, a route
that splits, different schedules on different days, door-to-door service with no fixed stops.

For the departure board: more than six times in a half; different times on different days; a school
that gives arrival times for some stops; a group of stops that share the same buses and is not walk-up.

For the Day chart: anything it cannot show without implying something the school does not state. That
includes a school that gives a time for only a few of its areas, an area with no time at all, a
morning or an afternoon the school is silent about (for an afternoon: neither a time, nor "morning
only", nor two answers), a published time at school, two drop-off times too close to label (less
than 10 minutes apart, or further on a long time scale: the check says so), and **one window much
shorter than the other**. Both windows share one scale, so a school with pickups from 7:00 to 7:05
and drop-offs from 3:30 to 4:15 leaves the morning too narrow for its name. The check fails a zone
under 20% of the line. **Look for this before the go / no-go:** it can happen when the shorter window
plus 10 minutes is less than about a quarter of the two windows together plus 20 minutes. That test
also flags some long windows that fit, so confirm before proposing anything: pass the rows to
`dayScale()` (`src/data/transportationPickups.ts`, which plain Node can import) and read each zone's
`width`.

For the service-area map: an entry that is not a single place ("Concord East/West"); places so close
together or so far apart that one scale cannot show them legibly (the check says so; `mapLayout()` in
`src/data/transportationMap.ts` runs in plain Node, so test the positions before the go / no-go); and
fewer than three places on the map, where the list alone is used at every width.

## Hard constraints

- **This skill writes no app code.** Its outputs are research records under
  `source-material/transportation/`, a design proposal page when Step 7 needs one, and a
  `/plan` handoff. `/implement` ingests, builds, verifies in a browser and re-captures the
  design project.
- **Official school sources only.** The school's own domain, and documents its own site
  links as its own (a route PDF, a fee schedule, a handbook, a registration form, a Google
  Doc). A third-party bus provider's page counts only when the school's own site links to
  it; say so in the record. Public pages only: **never sign in, never go around a login or
  a paywall.** A parent-portal page counts only when it opens without signing in.
  **One exception: map positions.** A school gives names, not locations, so Step 4c looks each one
  up in a public gazetteer or map dataset. Those sources prove where a place is and nothing else.
  They are listed under their own heading, apart from the school's.
- **Local press is a LEAD, never evidence.** It may point to a page worth reading. It is
  recorded as a lead, marked as not from the school, and nothing from it is printed. A gap
  press seems to fill stays NOT STATED with its question. Niche, Private School Review,
  forums and search snippets are never evidence either.
- **Live pages only.** A Wayback copy or a prior-year route sheet is a LEAD. The one way a printed
  fact outlives its page is the user's call in a refresh (R5).
- **Copy every figure char-for-char,** with its page: every time, fare, date and count.
  Never round, total, annualize or convert a fare. Write the clock as the design does
  (`7:20 am`, `5:15 pm`) with the school's own digits.
- **No comparisons with other schools,** in a card or in a question.
- **No student is named,** anywhere: research records, the plan, a commit, a reply. Look at
  every route map and photo for a readable name before saving it. **No bus driver's name or
  phone number** is carried either, though route sheets often print both. A staff contact is
  named only in a work role (a transportation coordinator) with the school's published work
  contact.
- **Do not let a figure drift from another area that states it.** Bus fares, bus times and
  carpool times already sit in other cards for some schools (a Financial Aid hidden-cost
  line, After School, Summer Programs, School at a Glance). Before drafting, grep the
  school's other data files for `bus`, `shuttle` and `carpool`. This area is the home of
  those facts; a restated figure must match char-for-char, and the plan registers each one
  in `scripts/data_dependents.json`. A conflict found there is reconciled against the live
  page and reported.
- **The design page's wording is a draft, not a source.** Every fact a card prints traces
  to this run's research record, never to the mock.
- **Research bookkeeping is dev-only.** What a search returned, what could not be opened,
  how a count was made: `verify` notes, never parent-facing text.
- **Plain language, American spelling.** The no-trip-prices rule does not apply here: a bus
  fare is a published fee, not a trip cost.

## Step 0 — which school, and which mode

1. **Resolve the school from the argument.** Match it against `src/data/schools.json` by
   slug or name. **No argument, no match or more than one match: ask which school before
   doing anything else.** A school that is not in the app is `/add-school`'s job; say so and
   stop.
2. **Confirm the school by name and city** on its own pages. Same-name schools exist in
   other states.
3. **Pick the mode from the repo, every run, never from memory or a list in this file:**

   ```bash
   ls src/data/transportation/<slug>.ts     # exists → refresh mode; missing → add mode
   ```

   - **The file exists → refresh mode.** Do Step 1, then follow the *Refresh mode* section.
   - **It does not → add mode**, Steps 1–9 in order. That includes a school with only a
     `source-material/transportation/_compare/` record from an earlier NO-GO: read the record
     first as a list of leads, research the site afresh and score it again.

   Say which mode and why in one line ("Cannon has a data file, so this is a refresh"). **Do not
   ask which mode.** (First-school mode is history: it built the area once, with Charlotte Country
   Day, plan `transportccd`, 2026-12-23. Cannon, Providence Day and Charlotte Latin followed.)
4. Read `.claude/plans/INDEX.md`. If a plan that adds or refreshes this school's area is not yet
   implemented, say so and ask whether to go on: the data file does not show that work yet.
5. Tell the developer to turn on the Claude in Chrome extension, and confirm it is connected.

## Step 1 — read the design page and the live contract

Every run, before any research:

- `list_files` on the design project, then `read_file` on
  `project/Transportation & Carpool Section.dc.html`,
  `project/Transportation & Carpool Section - Route States.dc.html`,
  `project/Transportation & Carpool Section - Charlotte Latin.dc.html` (wide and narrow),
  `project/Pickup Areas Visual Options.dc.html` (**Option B only**) and
  `project/Service Area Map Draft.dc.html` (**look and layout, never positions**; read it wide and
  narrow), so the run builds from the current approved design. On the section page, read the Bus Routes & Stops card at three
  widths: the grid, lines across, and lines down. Read any `… - Proposal - <School>.dc.html` page beside it and note its
  status. **If the artifact tools cannot list or read the project, stop and ask the user to
  reconnect the Claude artifacts connector.** Never work from this file's summary instead.
- `src/data/transportation.ts` (registry, types, icon vocabulary),
  `src/data/transportation/README.md`, **every shipped school's data file** (card and cell
  counts, for Step 5), the area's chrome keys in `src/locales/en.json`, and the area's
  section of `.claude/docs/DATA-SCHEMA.md`, including the data points each school carries.
  A data point another school carries is a prompt to look for it here.

Never list cards, fields or keys from memory.

## Step 2 — read the school's site

**Use Claude in Chrome**, in the main thread. Ten of fourteen roster sites answer a
scripted fetch with a Cloudflare challenge. Open a new tab and close it at the end.

- Read **`textContent`**, not `innerText`: accordions, tabs and pop-up tiles hide their text.
- Strip URLs and `?=&` from what a script returns; keep each batch to one or two pages.
- `charlottecatholic.org` has opened in Chrome since 2026-12-17, while a scripted fetch
  still gets a 403. If the extension refuses it, read its own PDFs by fetch.
- A route sheet is often a PDF, an image or an embedded Google Sheet. Open it at its own
  URL and read every row; never transcribe a timetable from a thumbnail.

**Start with the school's own site and follow it wherever transportation lives:**

1. transportation and bus pages (often under Admissions, Student Life or a parent menu);
2. parent-portal pages that are public;
3. family and student handbooks, by division;
4. fee schedules and the tuition page's "other fees";
5. bus registration forms and contracts;
6. route PDFs and campus maps;
7. parking and student-driver policies;
8. carpool instructions and arrival / dismissal pages, by division;
9. before- and after-care hand-off (where a late bus meets extended day);
10. a third-party bus provider the school's site links to;
11. **then** local press, only to find leads, marked as not from the school.

**The checklist: start here, never stop here.** The pull is expected to go beyond the
design. Keep everything relevant, with its source, including things no card shows yet.

| Theme | Look for |
|---|---|
| Bus service | whether there is one; who runs it; how many routes; which neighborhoods, towns or counties; which grades may ride; which campuses |
| Routes and stops | every route, morning and afternoon; **what each time means**: leaving a stop, reaching school, leaving school or reaching a stop, in the school's words; which grades each time is for; **every stop in the order the source gives it**, with its time and **the name exactly as that route writes it**; **which stops are campuses**; names that mean the same place; how to read the times; early-release and half-day schedules; **for pickup points with no order, per area:** the area's name, the stop's name, where exactly the bus stops, the morning pickup time, every afternoon time, and any exception in the school's words (morning only, a different afternoon place); **for names only:** every area and every neighborhood exactly as each page writes it, which list it is on, and any remark that there are more |
| Fares | round trip and one way per zone, and the school year; a second child; a seasonal or per-ride pass; when and how it is billed; refunds; whether financial aid applies |
| Shuttles | between campuses or to a satellite lot; times; fare; seat limits |
| Late and activity buses | times, stops, who may ride, any extra fee; buses for athletics or after-school programs |
| Signing up | when registration opens, the deadline and what happens after it, waitlists and seat caps, when passes arrive, how to change or cancel |
| Service notices | how delays and cancellations are announced; weather rules; rider conduct rules |
| Carpool | drop-off and pickup windows by division; carpool tags or numbers; where each division loads; walk-up rules; late pickup |
| Parking and driving | which grades may drive, permits and fees, lots, rules; visitor parking |
| Other ways in | walking and biking rules, public transit the school names, a carpool-matching tool or family directory |
| Contacts | the transportation office or coordinator, in a work role |

When a theme is not found, write what was looked at. "Not found in this read" is not "not
published": before recording NOT STATED, check the transportation page, the handbooks, the
fee schedule and every division's arrival page.

**Save the raw material in `source-material/transportation/_raw/<slug>/`**: route PDFs, fee
schedules, handbooks, registration forms and images of route maps. **⛔ Never in the school's
own `<slug>/` folder.** The ingest reads every file there, PDFs included, and puts its full
text in `src/content/`, which ships publicly; three family handbooks came close to shipping
that way in the first run. A folder whose name starts with `_` is skipped. `.gitignore` keeps
everything except `.md` files out of the repo, so these stay on this machine as a
re-verification aid. (School at a Glance keeps no raw files; a timetable is easier to re-check
against its PDF.) The committed record is the `.md` in Step 3. Look at each image for a
readable student name first.

## Step 3 — the research record

Write `source-material/transportation/<slug>/<School> - Transportation & Carpool - Official Site Research.md`:

- a provenance header (who, when, how: "read in Claude in Chrome on <date>");
- **a sources table**: every page and file read, its URL, the date read, and the local
  filename when a raw copy was saved in `_raw/<slug>/`;
- per theme, every fact as a quote copied char-for-char, with its page URL;
- **a route table**, one row per route: its group, its name, then each stop in order as name
  and time, with NOT STATED where the source prints no time;
- **or a departure table**, when the school gives the times buses leave a stop or leave school: one row
  per stop with its route, stop, address, each morning time with its grades, and each time a bus leaves
  school;
- **or a pickup table**, when the school gives times but no order: one row per stop with the area,
  stop, location detail, morning pickup, every afternoon time, the afternoon status when there is no
  plain time (`morningOnly`, or `askSchool` when the school's pages disagree, with both quotes) and a
  note that explains it;
- **or a place table**, when the school gives names only: each place once, with every list that names
  it (**merge rule:** a place on more than one list is one row that keeps both facts), and the
  location record from Step 4c;
- **a stop list**: each place once, with a short id, the school's own name, neighborhood or
  campus, and any other spelling its schedule uses ("Cornwell" for Cornwell Center), with the
  page that shows they are the same place. If no page shows it, keep them as two stops and ask
  the school;
- **where the order comes from**. If the source gives no order and no times that show one, say
  so: the card is then the departure board or the Day chart when there are times (Step 4b), or the service-area map when there are
  none, and never a route line or a grid;
- **the grid's column order**, from Step 4b;
- **"Stated two ways"**: every fact the school prints differently on two of its pages, with
  both quotes and URLs. Each one a parent would care about becomes an Ask the School
  question;
- **"Not found"** per theme, with the pages checked;
- **"Held, no card yet"**: everything relevant that no card in the design shows, with its
  source. This is where data beyond the design is kept (user-approved plan, 2026-12-23):
  the record is committed and ingested, while anything in `src/data` ships in the public
  bundle and is translated nine times, so unrendered data does not go there;
- **"Compare values"**: the four values in the form below;
- **LEADs** (press, prior-year sheets, snippets), marked not to be printed;
- internal notes under `## Method`.

**The four Compare values** are captured for every school this skill runs on, in a
comparable form. The Compare page section is **not** built in this work; the values wait in
the record and in the school's data file (a typed, unrendered `compare` block).

| Value | Form |
|---|---|
| Bus service | `yes` / `no` (only when the school says so) / `not stated`, with a short detail ("12 routes") |
| Round-trip fare, first child | the lowest and, if zones differ, the highest full-year round-trip figure as printed, each with its zone, plus the school year. A school that prices another way (per ride, per month, one way only) is recorded as published with its basis, never annualized |
| Activity or late bus | the departure time as printed, or `none` (only when the school says so), or `not stated` |
| Registration deadline | the date as printed with its school year, or `rolling` (only when the school says so), or `not stated` |

**A school that gets no section still gets its four values.** Its record goes in
`source-material/transportation/_compare/<School> - Transportation & Carpool - Compare Values.md`,
never in a `<slug>/` folder: a topic folder for a school makes the section render (the
Admissions `_compare/` precedent).

**A school that had only a `_compare/` record and now gets a section** keeps that record, with a
dated line under `## Method` saying the new record supersedes it.

If a gap is worth one more look, do one targeted pass and record it as
`### Second pass <date>` under `## Method`.

## Step 4 — re-verify what the cards would print

Re-open each page behind a printed fact and confirm it still reads the same: every route
time, every fare and its school year, every date, every count, every quote. Check that each
stat tile's figure equals the card figure it restates, char-for-char. Record it under
`## Method` as `### Re-verification <date> (/transportation-and-carpool)`. If a value moved,
the live page wins and the record says what changed.

For the routes card, check these against the source: the stops are in the order it gives,
every time matches exactly, the campus markers are on the right stops, and the picker lists
every neighborhood stop exactly once. For the Day chart: every time matches the source exactly, and
every row with a code has a note that explains it. For the service-area map: every name on the
school's lists is in the table exactly once, spelled as the school spells it.

## Step 4b — choose the layout, then work out the grid's column order

| The school publishes | Layout | Data |
|---|---|---|
| Ordered stops, with or without every time | Stop grid and route lines | `routes.groups`, `routes.stops` |
| Times buses leave each stop or leave school, no arrival times, mostly one stop a route | Departure board | `routes.departures` |
| Pickup points with times, no order | Day chart | `routes.pickups` |
| Both | Stop grid and route lines | `routes.groups`; the pickup points go in "Held, no card yet" |
| Names of areas or neighborhoods only | Service-area map, or the list alone on a narrow card | `routes.places` |
| None of these | No graphic; the gap rules apply | — |

**The test between the board and the grid:** if the grid would have a NOT STATED chip at one end of
nearly every route, use the board. A route with several timed stops in order still uses the grid.
**Between the board and the Day chart:** an afternoon time that is a drop-off at the stop is the Day
chart's; one that is a departure from school is the board's.

Write the layout and the reason in the record. **Never infer an order from the times:** two areas a
few minutes apart may be on different buses.

**For the Day chart,** list the rows earliest morning pickup first, ties in alphabetical order (a
school with only afternoon times: earliest drop-off first). The times at school are always NOT
STATED, with one question for Ask the School. Never record, draw or estimate an arrival, a departure
or a ride length. When the school's pages give two answers for an afternoon, use
`askSchool` and never chart the disputed time: the row's note may give it beside what contradicts it,
and Ask the School quotes both.

**For the stop grid:** for each group, find one left-to-right order of its stops that every route
follows, then check every route against it. When several orders work, run morning from the farthest
neighborhood to the campuses and afternoon in reverse. A stop no route in the group serves gets no
column. Write the order in the record.

The school uses **route lines at every width** when, in any group, no single order works or
there are more than 10 columns. Record that with the reason: name the two routes that disagree,
or give the column count. Never reorder a route's stops to make the grid fit.

## Step 4c — look up where each place is (service-area map only)

1. **Campus:** the county's address point for the school's published address.
2. **Towns:** the USGS Geographic Names Information System record for that town in that county (the
   first coordinate). It marks the town center. Do not use the Census internal point, which is the
   middle of the city limits.
3. **Neighborhoods:** the county GIS subdivision or parcel layer, exact name first. Use
   OpenStreetMap when no county layer has the neighborhood whole, and credit it. The point is the
   center of the outline.
4. **Check each name for a twin** in every county the buses reach. If the school's own pages do not
   settle which one it means, it is ambiguous.
5. **Never estimate a position,** and never take one from a design page, a drawing, a search snippet
   or memory. A place that is not found or is ambiguous stays in the list as `unplaced`, and the
   report names it. An entry that is not one place goes to the user.
6. **Record for each:** the name as the school writes it, latitude, longitude, what the point is, the
   source, a link that opens the record itself, and the date, in
   `source-material/transportation/<slug>/<School> - Transportation & Carpool - Place Locations.md`.
   Its tables open `| name | latitude | longitude |`, which the check reads.
7. **Cross-check** each point against a second source and write down the distance between them.

Send these services the place name only: no contact details and nothing about the user.

## Step 5 — score the coverage: the go / no-go

Map the verified facts onto the cards. Print this table, **always with counts**:

| Card | What this school can fill (verified only) | Status |
|---|---|---|
| Tile row | tiles: n of 4, and which facts | — |
| Bus Routes & Stops | routes: n; stops in order: n; with a time: n; NOT STATED: m; pickup points with a time: n of n; places named: n, on the map: n of n; layout: grid and lines / lines only (reason) / departure board / Day chart / service-area map / none | at standard / thin / omitted |
| What the Bus Costs | fares: n; not stated: m | … |
| Shuttle & Late Bus | entries: n | … |
| Signing Up | dated entries: n; other entries: n | … |
| Carpool, Parking & Driving | cells with a published fact: n; not stated: m | … |
| Ask the School | questions: n (gaps: a; contradictions: b; other: c) | … |

**A card whose cells would all be NOT STATED is omitted**, never shipped as a row of chips.
Its gaps still become Ask the School questions when a sibling card remains.

**GO** when all of these hold:

1. at least one live page of the school's own says how students get to school (a "we do not
   run buses" statement counts: the absence is the finding);
2. at least **two of the five** content cards (Ask the School excluded) hold a published
   fact;
3. at least **four published facts** in all, so the tile row can be filled from real figures;
4. the school fills at least **60% of the thinnest shipped
   school's content-card count**, rounded up. Count it from the data files every run; never
   carry a number forward.

**NO-GO** otherwise. Say which test failed, with counts. **Before a NO-GO, offer one deeper
pass** (every handbook, the fee schedule, every division's arrival page). A deep pass that
confirms the gaps is a useful result. On a confirmed NO-GO, write the `_compare/` record,
report, and stop: no section, no plan. Never soften a no-go.

## Step 6 — report, and ask only what is the user's to decide (one round)

The report has the same parts as School at a Glance's (the GO / NO-GO with the coverage
table, and what was adapted without asking), plus four this area adds:

- **Found, with no place in the design:** each item in "Held, no card yet", with its source.
- **Marked NOT STATED:** each gap, what was looked for, and its Ask the School question.
- **Design change proposals:** each one from Step 7, with its page link, or "none".
- **The routes card's layout:** grid and lines, route lines only, departure board, Day chart,
  service-area map or none, and why, from Step 4b. For the map: every place not placed or ambiguous, and why.

Then ask, in one round: whether to proceed; and anything only the user can decide (a fact
stated two ways where it is unclear which page is the specific one). Do not ask about
anything the adapting rules cover.

## Step 7 — a design change proposal (only when the data clearly does not fit)

1. Everything that fits the approved design still goes to `/plan` in Step 8.
2. The extra data stays in the record's "Held, no card yet" section.
3. Write the proposal: what was found, why the current design cannot show it well, what is
   proposed, which other schools it would likely apply to, and the exact data it would
   display, with sources.
4. **Put it in the design project, on a page of its own beside the approved page.** The
   approved page is replaced by a capture of the built app after every build
   (`design:capture`), which would erase a block added to it, so the proposal goes on a
   sibling page, as School at a Glance's variants do:
   - `list_files` on the design project; read the type's `SKILL.md` once per session and
     `project/Transportation & Carpool Section.dc.html`;
   - copy the approved section unchanged, and under it add the proposed element in a block
     clearly labelled **"PROPOSAL for <School> — not approved, not built"**, drawn with the
     app's own classes and this school's own figures;
   - publish it as
     `project/Transportation & Carpool Section - Proposal - <School>.dc.html` with
     `publish_files` (mode `patch`), add it to `project/compat.json` → `pages` by inserting
     one entry into the raw file (keep `report` exactly as read), then `read_file` and
     `npm run design:verify` both files. See `.claude/docs/design-sync.md`.
   - If the project cannot be written from here, say so, and give the user a ready-to-paste
     brief to take to the design project themselves.
5. **Stop and wait on the proposed change.** Give the user the page's `#page-` link. Build
   it only after the user approves, in its own `/plan`, **from the approved design page,
   never from the proposal text.**

## Step 8 — hand off to `/plan`

Invoke the `plan` skill with a brief carrying everything a fresh window needs:

- the slug, the mode, the research record and its re-verification date;
- the route table, stop list and column order, ready to type into `routes.groups`,
  `routes.stops` and each group's `columns`; or the pickup table, in chart order, ready to type
  into `routes.pickups`; or the place table with its location records, ready to type into
  `routes.places`, and the drafted text alternative;
- the coverage table and the GO verdict with its counts;
- the drafted wording: the two-sentence lead, the four tiles, and every card's teaser and
  body, each figure with its page; the questions for Ask the School in order;
- every adaptation made without asking;
- the four Compare values;
- the restated figures found in the school's other cards, each to be registered in
  `scripts/data_dependents.json`;
- the dev-only `verify` notes, the LEADs marked not to be printed, and the "Held, no card
  yet" list marked not to be rendered;
- the design page and its version, and any proposal page with its status. A proposal that
  is not approved is named in the brief as **awaiting approval: do not build**;
- the user's decisions from Step 6, quoted with their date;
- the hard constraints above.

**Every plan is two-phase** (English first, then every locale in `PROSE_TRANSLATED`) and keeps
`DATA-SCHEMA.md` current through `npm run schema` and `check:schema`. **An add plan** also adds the
school's `area` entry to `src/data/newContent.ts`, dated to the merge day in UTC, and ends by
re-capturing the design project's *Transportation & Carpool Section* page and *Home* (whose
area counts move). **A refresh plan** follows R8 on both. `/implement`'s closing report repeats the four extra report parts from
Step 6.

**Verification every plan carries:**

- every figure on the page traces to the research record; times and fares match the source
  char-for-char; every fare states its school year;
- every source link resolves, opened in Chrome;
- the stat tiles agree with the cards; every NOT STATED cell has its question;
- on the routes card: stops in the source's order, every time matching the source exactly,
  campus markers on the right stops, every neighborhood stop in the picker exactly once;
- every route reads left to right in the grid without doubling back;
- the grid and the lines show identical stops and times, compared by script from the rendered
  page;
- a stop picked in the browser stays picked when the window is narrowed;
- on the departure board: every circle and square matches the record in both forms; no arrival time or
  ride length appears; the picker fades only times that rider cannot take; every stop is on the board
  once;
- on the Day chart: every time matches the source exactly; rows run in pickup order; the morning and
  afternoon zones use the same scale per minute; no arrival time, departure time or ride length
  appears; every row with a code has a note that explains it;
- on the service-area map: every place on the school's lists is in the card exactly once; every
  marker has a stored, cited location and none was estimated; each marker's bearing and distance
  match its coordinates; no names overlap, in light or dark; at a card width of 760px or less the
  map is absent from the page, not hidden, and the list is complete; the text alternative describes
  the pattern the map actually shows;
- restated figures match the other areas that print them;
- `npx tsc -b`, `npm run build`, the plain-language check, a name check;
- real Chrome at 1280 light, 1280 dark and 390 with every card open;
- `audit:mobile`, `audit:daterender`, `audit:moneyrender`, `audit:rtlpunct` at their default
  scope (a first build changes render code, so they widen by themselves), and
  `audit:cardlink` for the new card links;
- the built page read against the design page, card by card.

**Add plans** add the school's data file and register it, ingest the record, and
add no component or CSS unless an approved proposal drew a new shape.

### What the first build settled (plan `transportccd`, 2026-12-23)

- **Ask the School is composed.** A gap cell carries its own `question`; `askQuestions()`
  (`src/data/transportationAsk.ts`) shows the gap questions first (routes, cost, then carpool), then
  `ask.questions`. Never type a gap's question into `ask.questions` too.
- **No figure is printed when the school's pages give two** and neither is clearly the specific
  one. Country Day's bus billing dates (three versions; user, 2026-12-23) and the time of its
  morning shuttle from Bissell (two) appear only as quoted questions.
- **A cell may have no figure** (a rule, a place), but a gap cell may never have one.
- **Entry chips are data** in the school's own terms (`PASS`, `DELAYS`). Only AM, PM and NOT
  STATED are chrome.
- **Times are written `7:20 am`** and translate their am/pm only. **Stop names never translate.**
- **The `compare` block** is `busService`, `roundTripFare`, `lateBus` and `deadline`, each with a
  `status`. Copy its shape from `src/data/transportation/charlotte-country-day.ts`.
- **`npm run check:transportation`** (in the build) fails on a tile or Compare value no card
  prints, a wrong route count, times out of order, a fare with no school year, a gap with no
  question, a repeated question, an all-gap card, and a research folder with no data file.
- **Another card may contradict what this run finds.** Country Day's After School card said no
  before-school care was published; the Lower School's carpool page publishes a free one. Grep
  the school's other data files for the opposite claim, not only for the same figure.

### What the second build settled (plan `transportcannon`, 2026-12-24)

- **A school that publishes only place names gets the service-area map** (Step 4b). A school that
  gives the order but not the times is not this case: its routes go in `groups`, each untimed stop
  NOT STATED.
- **A NOT STATED row's question comes first** in Ask the School: routes, then cost, then carpool.
- **The routes card prints the route count** when it has no route rows, and `check:transportation`
  holds the tile and `compare` to it. Two pages with two counts are still the user's call:
  Cannon prints its homepage's 14 and quotes "a dozen" in Ask the School.
- **A fare's `zone` is optional**, for a school with one price.
- **An out-of-date page that is still live** (Cannon's car-line page, written for 2025–26) is put to
  the user. If its rules are printed, the card's note says which year they come from.

### What the stop grid and route lines settled (plan `routelines`, 2026-12-25)

- **A stop has an `id`, a name as written, and a time.** `routes.stops` lists each place once;
  its order is the picker's order. `campus: true` and `alsoWritten` live there only.
- **Each group has `columns`**, or `null` when no order works. The card picks its layout from
  its own width: the grid needs 132px plus 78px per column, rounded up to the next 10, and at
  most 10 columns. If one group fails, both use lines.
- **A stop with no published time** is `status: 'notStated'`, and its route carries the
  `question`. Never estimate a time.
- **`check:transportation`** fails on an id or spelling not in the list, a place no route uses,
  a stop visited twice, a morning route that does not end at a campus, an afternoon route that
  does not start at one, a route that doubles back in `columns`, and a `null` when an order
  exists. Its last lines name each school's layout.
- **Country Day has the grid from 760px.**
- **`/__dev/bus-routes/`** on the dev server draws the card on invented schools with the hard
  cases (`?fixture=edge`, `no-order`, `eleven`, `single`, `small`).

### What the third build settled (plan `transportpd`, 2026-12-25)

- **A public Google Form linked from the school's own page is a source**, and it can be newer than
  the page: Providence Day's forms held the activity bus fee, the full routes and the grades that
  may ride. View a form only. Never type in it or submit it.
- **A form changes by season.** A line about full routes names the month it was read.
- **Check the school's Financial Aid card for a bus line marked "no rate".** The form may now print
  the price, which also moves that card's priced and unpriced counts.

### What the Day chart settled (plan `daychart`, 2026-12-25)

- **Providence Day uses the Day chart, never rows of place names.** Its first card, one oval and one sentence
  per area, was replaced the same day. Do not bring it back.
- **Each time is its own field** (`pickup`, `dropoffs`), so `check:transportation` reads all of them:
  format, order, the exception rules and the scale. It cannot see the source, so the plan still
  carries a scripted comparison of every time and fare with the record.
- **`schoolTimes` holds the question** the old "Times at school" row held.
- **The scale is derived** (`src/data/transportationPickups.ts`): never type a position or a tick.
- **The rows stack by the card's width**, at 640px or less, in CSS only.
- **The card still prints the route count** ("8 bus routes"), because a Day chart has no route rows.
- **Where the design page and the built card differ, the built card is right.** The page centers
  times wrongly in Farsi and Arabic and overflows on small phones. The plan lists each difference.
- **`/__dev/bus-routes/`** draws the chart on invented schools too (`?fixture=pickups`, `pickups-am`,
  `pickups-pm`, `pickups-long`, `pickups-two-stops`).

### What the service-area map settled (plan `servicemap`, 2026-12-25)

- **Cannon uses the map, never two lists of ovals.** `routes.areas` no longer exists. Do not bring it
  back.
- **760px is the card's width, not the window's.** A 1024px window has a 750px card, so it gets the
  list alone.
- **Names are 13px at every width.** The map is laid out for its width
  (`src/data/transportationMap.ts`), never shrunk. Never type a position, a ring or a name's side.
- **The school's page is still the only source for which places are served.**
- **What speaks of the map goes with it:** on a narrow card the campus key, a marker's `note`, "not
  placed on the map" and the positions' sources are gone too.
- **`check:transportation`** draws the map at every width a card can give it and fails on an overlap,
  a marker off its coordinates, a position the research record does not hold, or an `alt` that misses
  the farthest place or the main direction.
- **`/__dev/bus-routes/`** draws it on invented schools (`?fixture=places`, `places-one-kind`,
  `places-near`, `places-far`, `places-crowded`).

### What the fourth build settled (plan `transportlatin`, 2026-12-25)

- **A school whose times are departures at both ends gets the departure board** (Step 4b). Charlotte
  Latin prints when the bus leaves each stop and when buses leave school, never an arrival.
- **Read a timetable from its HTML cells.** Flattened text loses which column a check mark is in.
- **A dismissal time and a bus time can both be right** (classes end at 2:55, the buses leave at 3:05).
  Check the After School card for the two mixed up.
- **A school's bus FAQ can be linked only from its registration page.** Open every link there.
- **The board's columns are in order, not to scale,** and are derived (`src/data/transportationDepartures.ts`).
  A morning time is typed on its stop; a bus leaving school is listed once in `leavesSchool` and named
  by `id`. Charlotte Latin's board needs a card 800px wide; a narrower card gets the blocks.
- **A line crossing an empty column is no bus,** and the card says so.
- **The picker is by grade, and it fades, never hides.** A time with no published grades stays lit.
- **A place with a different address each way is two stops,** each with a `detail`, never one row.
- **`check:transportation`** (rule 12) reads every time: its half, its order, its grades against the
  riders, repeated stops, unused times and riders, the star, the shared group and the six-time limit.
- **`/__dev/bus-routes/`** draws it on invented schools (`?fixture=departures`, `departures-am`,
  `departures-pm`, `departures-full`, `departures-no-riders`, `departures-few`).

### What the fifth build settled (plan `transportcatholic`, 2026-12-26)

- **One bus can serve several schools.** Cut each run at this school's campus: the morning up to it, the
  afternoon from it. Keep the rest of the run in the record only. Another school the bus reaches on the
  way is an ordinary stop, never a campus.
- **A school system's own transportation page is an official source** when the school's page sends families
  to it. Mecklenburg Area Catholic Schools (MACS) runs Charlotte Catholic's buses.
- **Buses are not routes.** Nine buses with a run each way are 18 route rows. The tile and the card say "9
  buses", `compare` says 18, and the tile's label never uses the word "route", which the check would
  compare with the rows.
- **More than 10 columns means route lines at every width,** even when one order works. `columns` is still
  typed, because the check fails a `null` when an order exists.
- **Generate the rows from the record's route table by script,** then compare the rendered page with the
  record by script.
- **charlottecatholic.org limits bulk reads** (HTTP 429). Open its pages one at a time.

### What the sixth build settled (plan `transportgaston`, 2026-12-26)

- **A WordPress site lists every page and upload** at `/wp-json/wp/v2/pages` and `/wp-json/wp/v2/media`.
  gastonday.org answers both to a plain request, so search them all before calling a fact not found.
- **An upload that no live page links to is a LEAD,** however current its file name looks. A live page can also
  still link an old file: Gaston Day's Cost page opens a 2020 bus flyer, which became a question.
- **A bus that waits at a stop has two times there.** The row takes the departure, and the note gives the wait.
- **When routes share no stop but the campus,** keep each route's columns side by side, longest run first.
- **Say "the afternoon buses leave at 3:25 pm", never "every bus",** when the school also sells a shuttle whose
  time it does not give.

### What the seventh build settled (plan `transportsouthlake`, 2026-12-27)

- **No bus time at school does not mean the departure board.** SouthLake Christian gives an ordered run of three or
  more timed stops on every route, so it uses `groups`, with the campus NOT STATED on all ten rows and one shared
  question. The board is for routes that are mostly one stop.
- **"Arrival" and "dismissal" directions differ.** A handbook can give one way in for the morning and another for
  pickup. Each cell says which it is, and a dismissal with no directions is a question.
- **A color can name two things.** SouthLake's White and Blue dismissal groups are grades, not the White and Blue bus
  routes, and the card says so.
- **A rule printed in some rows of a table covers only those rows.** Late Wait is for JK–grade 5.

### The first-build list (done, kept as history)

Part A shipped with Charlotte Country Day. This is what it covered.

- **The area:** topic slug `transportation` (the design's `topic-transportation`; permanent
  once shipped), display name "Transportation & Carpool", so card links read
  `#transportation-and-carpool/<card name>`. In `TOPIC_ORDER` (`src/lib/metrics.ts`)
  **directly after `after-school`**. A catch-all `RULES['transportation']` entry, so the
  ingested record never slugifies into an orphan prose card.
- **Data:** `src/data/transportation.ts` (types, the six-card registry with `routes` and
  `ask` wide, the overlay loader), `src/data/transportation/<slug>.ts`, and a README with
  the data rules. Every card's cells, entries, groups, routes and questions are **lists in
  the school's file**, so a school can carry more or fewer with no component change.
  Group names, codes and cell titles are data. **A route's stops are an ordered list of
  stop and time**, and the component draws the arrows, so the order cannot reverse in fa
  and ar. **A NOT STATED cell's type requires its question.** The typed `compare` block is
  unrendered and pinned out of the prose extractor.
- **Component:** `src/components/Transportation.tsx`, on the existing `ls-*` classes and
  `sg-fig` / `sg-year`; no parallel classes, and never an `ad-` prefix. The section glyph
  (the bus) and each cell icon are copied path for path from the design file.
- **Wiring, as other research areas:** the header chip and side contents entry, the
  school's research-area count and the meta description (`check:seo`, ≤160 characters),
  deep links to each card (`scripts/card_link_names.json`, `check:cardlink`), light and
  dark, phone width, every supported language including RTL, and the NEW-flag entry.
- **Chrome strings** in `en.json` in Phase 1 and the other nine catalogs in Phase 2: the
  topic name, the six card titles, the NOT STATED chip and legend, the as-of line.
- **i18n:** the topic in `scripts/i18n_topics.mjs`; `verify[]` and `compare` pinned false in
  `PATH_OVERRIDES`; date-bearing `value` and chip fields promoted so dates translate
  (`check:dates`, `audit:daterender`); stop names kept as proper nouns.
- **Compare and the floor:** off Compare through `COMPARE_DEFERRED_TOPICS` until its rows
  get their own plan (which first draws *Compare Schools - Transportation & Carpool*); out
  of the `/add-school` area floor through `FLOOR_EXCLUDED_AREAS`, because a school may
  publish nothing on getting to school (user-approved plan, 2026-12-23).
- **Generated and registered files:** `scripts/gen_data_schema.mjs` (the area in the grid
  and card tables, each card's data points per school, the K–8 shape), a `transportation`
  entry in `scripts/data_dependents.json`, the section map in `scripts/design_capture.mjs`,
  `scripts/audit_scope.mjs`, and the `ingest-source-material` rules.
- **A build check worth adding:** each tile figure and each `compare` value appears on one
  of the school's cards char-for-char.
- **This skill and its index entries, in the same PR:** switch Step 0 to next-school mode
  with the shipped contract's paths, record what the first build settled (as School at a
  Glance's *Layout and order* section does), and update `.claude/SKILLS.md`, the Skills
  Guide artifact and `CLAUDE.md`.

`/plan` asks for the plan name and ends with the `/implement <name>` handoff. **Do not
commit** the research records; `/implement` commits them on its branch.

## Step 9 — `/implement`

The normal flow, with its adversarial review at the end of Phase 1 and its stop for the
user's English review. **Never deploy** unless the user asks at that moment.

## Refresh mode — a school that already has the area

The user asked for this on 2026-12-26: add the area when it is missing, and update the school's
data from a fresh pull when it exists. A refresh is **the same research as an add, compared with
what the app shows**. Every hard constraint, the design rules and the approval rule above apply
unchanged. There is no go / no-go: the school already has its section.

| Shared step | In a refresh |
|---|---|
| 0, 1 | as written, then R1 |
| 2 (read the site) | R2: in full, never only the pages already cited |
| 3 (the record) | R6: the same record, updated in place |
| 4 (re-verify) | as written, on every value the plan would change |
| 4b, 4c (layout, positions) | R4 |
| 5 (score) | replaced by the before / after table in R7 |
| 6 (report) | R7 |
| 7 (design proposal) | as written, only when the data no longer fits |
| 8, 9 (`/plan`, `/implement`) | as written, plus the R8 lines |

### R1 — read what the app holds

- **The data file**, `src/data/transportation/<slug>.ts`, all of it: the lead, the tiles, every
  card with its teaser, note and `sources`, every `notStated` and its question, `ask.questions`,
  `ask.asOf`, the `verify` notes, and the unrendered `compare` block.
- **The research record**, and the *Place Locations* record when there is one. Look hardest at
  "Stated two ways", "Not found", "Held, no card yet" and `## Method`.
- **The user's earlier decisions for this school.** They sit in the record (often under *User
  decisions*) and in the school's plans (find them in `INDEX.md`). List them. **Never ask a settled
  question again while the pages behind it still read the same**: Cannon prints the homepage's 14
  routes, and Charlotte Latin prints the June 5 deadline, because the user chose so.
- **Everything that restates the area**: `scripts/data_dependents.json`, the `transportation`
  entry and every entry that names `src/data/transportation/`. Then grep the school's other data
  files for `bus`, `shuttle` and `carpool`, as the hard constraints say.

### R2 — a fresh pull

1. **Census the citations.** Open every URL in the data file's `sources` and in the record's
   sources table, and class each one with `/site-recheck` Step 3's five classes: **live,
   redirected, moved, reduced, gone**. Its traps apply: a 200 proves nothing without the page title
   and a sentence of content, and a redirect to the homepage is **gone**. Print the count.
2. **Run Step 2 in full**, from the school's own menu and site search, with its whole checklist. A
   school that adds a bus page or a new form does not change the pages we already cite, so a
   refresh that opens only those misses it.
3. **Bypass the browser cache**, and download every PDF and form again into `_raw/<slug>/` under a
   name that carries its school year. Keep the old file: two route sheets are easiest to compare
   side by side. `_raw/` is local only, so an empty folder means nothing was kept on this machine,
   not that nothing was read. Compare with the record then.
4. **Write down what each page says before looking at our figure for it.** Reading a page to
   confirm a number is how a changed number gets missed.

### R3 — compare every fact

Go through the data file top to bottom, then through the new notes for anything the file lacks.
Give each fact one class:

| Class | Meaning | What happens |
|---|---|---|
| **SAME** | the page still says it | counted, not listed |
| **CHANGED** | the page says it differently now, "we no longer offer this" included | old → new, char-for-char, with the URL |
| **NEW** | a route, stop, fare, date or rule the app does not show | goes on its card, by the adapting rules |
| **ANSWERED** | a NOT STATED item the school now publishes | the cell gets the fact and **its question goes** |
| **SETTLED BY THE SCHOOL** | pages that disagreed now agree | print the agreed fact; its Ask the School question goes |
| **DROPPED** | no page says it any more | R5 |
| **DISAGREEING** | the pages newly give two answers | an Ask the School question, never resolved by us |

- **Compare every route, stop and time by script,** from the new table against the data file, both
  ways. One moved time in a long timetable is not visible by eye. Print the counts: routes, stops
  and times, before and after.
- **For every CHANGED value, grep the data file for the old one.** The lead, a tile, a teaser, a
  note, a question and `compare` all restate the cards, and `check:transportation` holds only the
  tiles and `compare`. Each hit goes in the brief.
- **A stop keeps its `id`** when it is the same place, even if the school respells it. A new
  spelling is a new `stop` name, not a new stop, when a page shows it is the same place.
- **A figure's year is part of the figure.** The same fare under a new school year is CHANGED.

### R4 — check that the layout still fits

Run Step 4b again on the new data. **The school may now publish more, or less, than it did**, and
then the routes card moves to another of the four standard layouts: place names that gained stops in
order become the stop grid; a school that took its timetable behind a login may fall back to the
service-area map. That needs no approval, because all four are approved. Say it plainly at the top
of the report, with the reason. A school that fits none of the four is a Step 7 proposal, as in an
add.

- **Stop grid:** work out each group's `columns` again. One new route can break the order (then
  `null`) or take a group past 10 columns.
- **Day chart and service-area map:** test the new times with `dayScale()` or the new positions with
  `mapLayout()` before the report, as *Design changes need the user's approval* says.
- **Service-area map:** keep every recorded position whose place has not changed. Run Step 4c only
  for a new name, or for the campus if the school moved. **Delete the row of a place that left the
  list** from *Place Locations*: the check reads every row there, so an old one would let a stale
  position pass.
- **Leaving a layout that only this school uses** (count the data files) changes the documents that
  name the school as its example. R8 lists them.

### R5 — the user's calls, one round

Ask with `AskUserQuestion`, in one round with anything else R7 needs. Ask only these:

1. **A new school year, when both years are live at once.** Schools post next year's fares and
   sign-up dates in spring, while this year's buses still run. Offer two answers and say what each
   does:
   - **Move to the new year now.** Each fact the school has posted for it moves. A fact it has not
     posted yet keeps this year's figure, with its year on the card, while its page is still live.
   - **Wait.** Only corrections to the current year ship. The new year's facts go in the record
     under "Held, no card yet".

   **When the pages show only the new year, do not ask:** update to it and say so in the report.
2. **Each DROPPED fact**, one question each, never one answer for the lot. Say whether the page is
   gone or is live and silent, and whether a Wayback capture exists. The answers:
   - **NOT STATED, with its Ask the School question.** Recommend this for anything a parent would
     expect to find. It is the area's normal rule for a gap.
   - **Keep it, with its year on the card and a dev-only `verify` note.** Only for a fact whose year
     is known. Never for a stop time or a fare: a parent would act on it.
   - **Remove it**, when a parent would not miss it.
3. **A fact newly stated two ways** where it is unclear which page is the specific one.

**If the school's site now says nothing at all on getting to school,** do not empty the cards and do
not remove the section. Report it and ask. Removing a section is its own plan.

### R6 — update the record in place

There is one research record per school, and it holds today's facts. **Do not add a second file:**
the ingest publishes every record in the folder, and two would ship two sets of fares.

- Replace the changed tables and quotes, and give every row in the sources table its new read date.
- Under `## Method`, add `### Refresh <YYYY-MM-DD> (/transportation-and-carpool)`: the census counts,
  one old → new line per change with its URL, what was ANSWERED, SETTLED or DROPPED, the layout
  verdict, the user's calls, and the commit that holds the previous tables (`git log -1 --format=%h
  -- <record>`).
- **Keep every earlier `## Method` entry and every user decision.** When new pages overtake a
  decision, say so beside it.
- Update "Compare values", "Stated two ways", "Not found" and "Held, no card yet". An item that
  gained a card leaves "Held".
- When another area's card must move too (R1), add a dated `### Re-verification <YYYY-MM-DD>
  (/transportation-and-carpool)` entry to that area's record with what was read.

### R7 — report

1. **The verdict in one line**: how many facts were checked, and how many changed.
2. **The layout**: unchanged, or old → new with the reason.
3. **The census**: cited N · live · redirected · moved · reduced · gone.
4. **Per card, before and after**: a table with counts (routes, stops, times, fares, entries,
   cells, NOT STATED, questions), then each change as old → new with its `file:line` and URL.
5. **The four Compare values**, old → new.
6. **Other cards that must move** (Financial Aid, After School, School at a Glance), old → new.
7. **The four extra parts from Step 6**: found with no place in the design, marked NOT STATED,
   design change proposals, and the routes card's layout.

**With no differences, say so in one line and stop:** "No differences: <School>'s Transportation &
Carpool data matches its live pages as of <date>." The record still gets its R6 entry; name it as
uncommitted. Then say that the section's "Research current as of" line still shows the old date, and
offer a small plan that moves it. Do not start that plan unasked.

### R8 — hand off to `/plan`

Name it `<short slug>transportrefresh` (`ccdtransportrefresh`, `latintransportrefresh`). If `INDEX.md`
already has that name, add the next number (`ccdtransportrefresh2`). The brief is Step 8's, except
that it carries the **differences** (R3's list, each with its `file:line`, which `/implement` finds
again by grep), the full new route, departure, pickup or place table when any of it changed, and the
user's calls. It also carries these lines:

- **Change only what moved.** Wording that is still true stays as it is, because each changed
  sentence is nine translations.
- **`ask.asOf` moves to the read date** in every refresh plan, and only when the whole area was read.
- **No NEW flag.** The area is not new. The one exception is a card this school did not have before:
  it gets its own `card` entry in `src/data/newContent.ts`.
- **A card left with nothing to show leaves the data file.** Its links then land on the section.
- **Generate a changed timetable from the record by script,** then compare the two again after the
  edit. After the edit, a grep of the data file for each old value finds nothing.
- **The figures written into `scripts/data_dependents.json`** for this school move with the data, and
  so do the cards it points to, in the same plan.
- **Phase 2 re-splices every topic the English diff touched** (`transportation`, and as applicable
  After School, Financial Aid and School at a Glance): `node scripts/i18n_splice_work.mjs --lang <L>
  --topic <topic>`, then translate only the blank units and rebuild each overlay. **Do it for all
  nine locales even when no sentence changed:** an overlay entry points to its place in a list, so
  one added or removed row moves every entry after it. Never re-extract a real work file. In Phase 1
  `npm run build` is expected to stop at `check:live`: run the later checks one by one and record
  each result.
- **A layout change** also carries: the school's design page re-captured
  (`.claude/docs/design-sync.md`); a look at 390px in bn, te, hi, fa and ar; and every document that
  names the school as that layout's example (`CLAUDE.md`, this file, `.claude/SKILLS.md`, the Skills
  Guide, `src/data/transportation/README.md` and `scripts/gen_data_schema.mjs`). When no school uses
  the old layout any more, its code stays: it is still a standard layout, and `/__dev/bus-routes/`
  still draws it.
- **A refresh that changes figures only** draws nothing new, so it needs no design step. It
  re-captures the school's design page at the end only if the plan also changed what the card shows
  (a card gained or lost, a new kind of cell).
- **The verification list in Step 8 applies in full** to every card that changed.

## What differs from School at a Glance

| | School at a Glance | Here |
|---|---|---|
| Section lead | removed (user, 2026-12-15) | kept: the design has one |
| Ask the School | removed (user, 2026-12-15) | kept: every gap and contradiction feeds it |
| Stated two ways | the most current page wins; a `verify` note | a question in Ask the School; never resolved by us |
| New cards and shapes | standing approval, drawn first | **approval per proposal**, on a proposal page |
| Second source | the school's Form 990, for finances | none for school facts; public gazetteers and map data for map positions only |
| Press | never evidence | a LEAD only, same result |
| Raw files | none kept | route PDFs, handbooks and maps saved locally in `_raw/<slug>/`, outside the ingest |
| `/add-school` floor | counted | not counted |

## Deliberately cannot

- Edit `src/**`, a locale catalog or any generated file.
- Work from this file's summary of the design when the design page cannot be read.
- Sign in, or go around a login or a paywall.
- Use press, a third-party page, a search snippet or an archived page as evidence (map positions,
  Step 4c, are the one exception).
- Print a fact the research record marks LEAD, held or not found.
- Estimate where a place is, or copy a position from a design page.
- Fill a gap from another school, guess, or leave a NOT STATED cell out.
- Resolve a contradiction between the school's own pages.
- Name a student or a bus driver.
- Compare the school with another school on its own page.
- In a refresh: move a school to a new year while the old one is still live, drop a fact, or remove
  the section, without asking; or settle for re-reading only the pages already cited.
- Build a card, layout or stat pattern the design does not have without the user's approval.
- Add a section for a school that publishes nothing on getting to school.
- Build the Compare rows.

## Related

- `/site-recheck` — the school's whole site against the whole app. Its Step 3 classes are used in R2.
  When only the buses and carpool may have moved, run this skill instead.
- `/admissions-refresh`, `/summer-refresh` — the same idea for Admissions and Summer Programs.
- `/consistency-self-scan` — the app against itself; run it after a refresh ships.
