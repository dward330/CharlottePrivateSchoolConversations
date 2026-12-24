---
name: transportcannon
title: Add Cannon School to Transportation & Carpool, with a places-without-times layout for Bus Routes & Stops and outlined stop pills on every school's routes card
status: implemented
phases: 2
created: 2026-12-24
branch: feat/transportcannon
prs: [638]
---

# Transportation & Carpool — Cannon School

## Goal

Cannon becomes the second school in the Transportation & Carpool area. A parent sees which towns
the buses serve, every published fare, how to register, and how the car line works. It worked when
Cannon's page shows all six cards, every figure traces to the research record, and Country Day's
page changes only in how its stops are drawn.

**Part A** changes the shared routes card. **Part B** adds Cannon.

## Context

- **The area shipped with Charlotte Country Day** (plan [`transportccd`](transportccd.md), #637).
  Its contract: `src/data/transportation.ts` (types, registry), `src/data/transportationAsk.ts`
  (`askQuestions()`), `src/data/transportation/README.md` (rules), one file per school in
  `src/data/transportation/`, `src/components/Transportation.tsx`, and
  `scripts/check_transportation.mjs`. Read the README first.
- **Cannon publishes places but no times.** Stop places and times sit behind the My Cannon Portal.
  `TransportStop.time` is required, so its places cannot go in today's `routes.groups`.
- **Two design pages** in the design project (artifact slug `61c27c59-5840-4642-8db0-3a225d662262`):
  - `project/Transportation & Carpool Section.dc.html`, the approved section. It was edited on the
    morning of 2026-12-24: each stop is now an outlined pill. Last read at artifact version
    `1798118796-3423` (32,963 bytes, sha256
    `de1135db986fb029aa95eb764304a7a638d129df5834f25d6d547b747cf165ed`).
  - `project/Transportation & Carpool Section - Proposal - Cannon.dc.html`: a copy of the section
    with the new layout in a dashed block at the bottom. **That block is the design for the new
    layout.** Its dashed frame, "PROPOSAL" label and explaining paragraphs are not. Its copy of the
    timed routes is older than the approved page (muted arrows), so take the pills from the
    approved page.
- **The app has no `tr-*` class today.** `Transportation.tsx`'s header, the README and `CLAUDE.md`
  say the area has no class of its own. That stops being true here.
- **`--ink` already resolves to `--ls-ink` inside an `ls-section`** (`src/index.css` ~8134), so the
  design's `.tr-arrow { color: var(--ink) }` is readable in dark mode as written.
- **`npm run check:transportation` fails on `main`'s working tree now**: Cannon's research folder
  exists and its data file does not. Step 8 clears it.
- **Other cards already print some of these facts for Cannon:**
  - `src/data/financialAidReports.ts` ~464 and ~479: every bus fare;
  - `src/data/schoolGlance/cannon.ts` ~161: 14 bus routes, nearly 40 hub stops;
  - `src/data/afterSchoolPrograms/cannon.ts` ~48–86: 3:00 dismissal, 11:45 early dismissal, free
    arrival from 7:30 a.m., and a Middle School 3:15 p.m. rule from the 2025–26 handbook.

  All agree with the record today. None needs an edit.

## Decisions

From the user, 2026-12-24:

- **The places-without-times layout is approved.**
- **The pill style ships in this plan, for Country Day too.**
- **Print 14 bus routes**, the homepage's figure, as School at a Glance does. Ask the School quotes
  "a dozen" as well.
- **Print the car-line rules with a note** that their page was written during the 2025–26
  construction. Leave out the temporary bus unloading spot and ask about it.

Made while planning:

- **New optional `areas` field beside `groups`**, and `groups` becomes optional. Country Day's
  overlay paths do not move, so its translations stay valid. The check requires at least one.
- **A gap row carries its own `question`**, like a gap cell. `askQuestions()` puts it first.
- **Place names never translate.** Row names and row text do.
- **A printed route count is held to the routes card.** With no timed rows to count, the card must
  print "14 bus routes".
- **`TransportFare.zone` becomes optional.** Cannon lists one price and no zones.
- **Student drivers is the one NOT STATED carpool cell.** Late pickup is only a question, because
  After School already prints a 3:15 rule from last year's handbook.
- **The bus contact is the Admission Office.** The bus page's contact box is empty, and the FAQ sends
  families there.

## Approvals needed

None. The user approved the layout and the pills on 2026-12-24. Anything else new (a card, an icon,
another layout) is a proposal page and a stop.

## Source material

- `source-material/transportation/cannon/Cannon School - Transportation & Carpool - Official Site Research.md`
  — written and re-verified 2026-12-24, uncommitted. C1–C18 below are its source IDs; labels and
  URLs come from its table. `/implement` commits and ingests it.
- `source-material/transportation/_raw/cannon/`: gitignored PDFs and a map. Never commit, ingest or
  move them.

## Out of scope

- Compare rows, and any third school.
- Editing Financial Aid, School at a Glance or After School.
- What the record marks **Held** (rules for visiting international students, driving directions, the
  CDL line) or **Lead** (2025–26 fares, bus@cannonschool.org, the 2025–26 handbook, the August 2025
  letter, "75% … 20 min").
- Settling any contradiction between the school's own pages.

## Steps

### Phase 1 — English

#### Part A — the shared routes card

1. **Branch and design check.** Branch `feat/transportcannon` from an up-to-date `main`. `list_files`
   on the design project and `read_file` both pages. **If that fails, stop and ask the user to
   reconnect the Claude artifacts connector.** If the approved page's sha differs from the one above,
   someone edited it again: compare, report the difference, and build from the live page only if the
   change is inside the pill style. Anything larger goes to the user.

2. **Types, `src/data/transportation.ts`.** Keep plain `export type X = { … }` blocks and exported
   unions; the schema generator reads them as text.

   ```ts
   /** A row of place names with no times. A place is a proper noun, never translated. */
   export type TransportPlacesRow = { name: string; places: string[]; text?: string; status?: never; question?: never }
   /** A row for something the pages do not state. Its question opens Ask the School. */
   export type TransportPlacesGapRow = { name: string; places?: never; text: string; status: 'notStated'; question: string }
   export type TransportAreaRow = TransportPlacesRow | TransportPlacesGapRow
   export type TransportAreaGroup = { name: string; rows: TransportAreaRow[] }
   ```

   In `TransportRoutesCard`: `groups?: TransportRouteGroup[]` and `areas?: TransportAreaGroup[]`,
   with a comment saying `areas` is for a school that names where its buses go but publishes no
   times. In `TransportFare`: `zone?: string`. Update the file header, which says the area adds no
   class of its own.

3. **`src/data/transportationAsk.ts`.** Collect gap questions from `routes.areas[].rows[]` first,
   then cost, then carpool. Update its comment.

4. **CSS, `src/index.css`**, directly after `.sg-year` (~8306), from the approved page:

   ```css
   .tr-stops { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
   .tr-stop { display: inline-block; white-space: nowrap; padding: 2px 11px; border-radius: 999px; border: 1px solid color-mix(in srgb, var(--text) 30%, var(--bg)); color: var(--text); line-height: 1.5; }
   .tr-leg { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; }
   .tr-arrow { color: var(--ink); font-weight: 600; }
   .tr-stops-list { list-style: none; margin: 0; padding: 0; }
   @media (max-width: 480px) { .tr-stop { white-space: normal; border-radius: 14px; } }
   ```

   The live page wins over this block. `.tr-stops-list` comes from the proposal block. Add a small
   class for the muted line under a pill list (6px top margin) rather than an inline style.

5. **Component, `src/components/Transportation.tsx`.**
   - `Stops`: the first stop is a pill. Each later stop is a `tr-leg` holding the arrow and its pill,
     so an arrow never ends a line alone. The arrow stays `→`, or `←` in RTL. **Keep the RTL
     markup**: `dir={isRtl() ? 'rtl' : undefined}` on the stop's `<bdi>` and the inner `<bdi>` around
     the time. Without them Arabic draws "am" before the stop name.
   - The timed rows' `ls-row-detail` gains `tr-stops`.
   - `RoutesBody`: after the timed groups, draw each `areas` group with `ls-group`, `ls-group-head`
     (name only, no tally) and `ls-row`. A places row has an empty `ls-row-code`, then a
     `<ul class="tr-stops tr-stops-list">` of `<li><bdi class="tr-stop">`, then `text` in muted type.
     A gap row has the NOT STATED chip in `ls-row-code` and its text.
   - Legend: AM and PM only for directions the card holds, and the NOT STATED item only when a row is
     a gap. No empty legend box.
   - Update the header comment's "no class of its own" and the four display rules.

6. **i18n, `scripts/i18n_fields.mjs`** `PATH_OVERRIDES`, in the transportation block (~1054):
   `routes.areas[].name` true, `routes.areas[].rows[].name` true, `routes.areas[].rows[].question`
   true, `routes.areas[].rows[].places[]` false. Run `npm run i18n:report` before and after: every
   other topic's count is unchanged, and this one reports 0 unclassified. No new chrome key is needed.

7. **Checks and schema.**
   - `scripts/check_transportation.mjs`:
     - rule 1 and rule 2, route count: with timed rows, as now. With none, the routes card must print
       `<n> bus routes` or `<n> routes`, whole number only;
     - rule 5: gap rows in `routes.areas` count as gaps;
     - rule 6: a routes card needs a timed row or a row with at least one place, and no row may have
       an empty `places` list;
     - new: no place appears twice in one row.

     Update its header. Prove each changed rule with a negative test through `TRANSPORT_DIR`, reading
     which message printed.
   - `scripts/gen_data_schema.mjs` (~1192–1300): describe `areas` in the rules, give each area row a
     line in the data-point table ("11 places", "not stated"), and guard `groups`. Country Day's
     column must not change.

#### Part B — Cannon

8. **Record and ingest.** If the build day is later than 2026-12-24, re-open C1, C3, C4, C5, C6, C7,
   C10 and C11 in Claude in Chrome, check every printed value, and add a dated `### Re-verification`
   under `## Method`. The live page wins. Then run the `ingest-source-material` skill. The generated
   note must list **one** source document. Read it and `src/content/transportation/cannon.json` for
   names. Keep the `schools.json` diff to this topic: the ingest can reorder the whole file.

9. **`src/data/transportation/cannon.ts`**, exported as `cannon` and registered in `PROGRAMS`. Copy
   the shape of `charlotte-country-day.ts`. The header names the record and what was left out (the
   Held and Lead lists, the bus driver the page names, phone numbers, the temporary unloading spot).
   `colors: { brand: '#87212e', gold: '#e39e25' }`.

   **Lead.** strong: "Getting to school at Cannon: buses cover four counties and pick up at group
   stops called hubs, from Mooresville and Salisbury to Charlotte. An activity bus runs in each
   sports season." muted: "Families register in the My Cannon Portal, and seats depend on space. The
   public pages give no deadline."

   **Tiles.**

   | Value | Label | Note |
   |---|---|---|
   | `14` | bus routes | with nearly 40 hub stops |
   | `$1,990` | round trip, first child | 2026–27 fee; the school lists one price, with no zones |
   | `$290` | activity bus | per athletic season in 2026–27 |
   | `3:00 pm` | pickup begins | for every division; 11:45 am on early-dismissal days |

   **`routes`** (C1, C4, C5). headline: "Cannon runs 14 bus routes with nearly 40 group stops, called
   hubs. The public pages name the areas and some neighborhoods, but not the stop times."

   One `areas` group, "Where the buses go":

   | Row | Content |
   |---|---|
   | Areas on the bus routes | Mooresville · Huntersville · Salisbury · Charlotte · Concord East/West · Davidson · The Peninsula · Highland Creek · River Run · Harrisburg · Birkdale |
   | Neighborhoods with a stop | The Point · The Peninsula · River Run · Skybrook · Highland Creek · North Stone. text: "The school adds “numerous other neighborhoods.”" |
   | Stop places and times (gap) | text: "Families see the hub stops after they log in to the My Cannon Portal." question: "Where are the hub stops, and what time does the bus reach each one?" |

   note: "A hub is a group stop. The school says hubs cut ride times and improve on-time arrivals."
   verify: the homepage says 14 routes and the Transportation page "a dozen" (user: print 14); the map
   image has eleven labels and includes Cornelius, which the page's list lacks.

   **`cost`** (C1, C3, C11). headline: "A round trip costs $1,990 for a first child and $1,890 for
   each sibling in 2026–27. Families who ride now and then pay $12.00 a ride, plus a $200
   registration fee."

   | Icon | Title | Value | Text |
   |---|---|---|---|
   | arrow | Round trip, first child | `$1,990` | For 2026–27. |
   | people | Round trip, each sibling | `$1,890` | For 2026–27. |
   | arrow | One way, first child | `$1,270` | For 2026–27. |
   | people | One way, each sibling | `$1,200` | For 2026–27. |
   | clock | Single drop-in ride | `$12.00` | One way, in 2026–27, for students without a bus contract. |
   | people | Drop-in registration | `$200` | New in 2026–27 for families who ride now and then. It holds a seat and is non-refundable. |
   | clock | Activity bus | `$290` | Per athletic season in 2026–27: fall, winter or spring. |
   | people | Financial aid | — | Cannon’s financial aid does not cover the bus. |

   verify: the page prints the $200 as a "one=time annual fee", its own typing slip.

   **`late`** (C1, C4). headline: "An activity bus runs in the fall, winter and spring sports seasons
   for $290 a season. The public pages do not give its times or stops."

   | Chip | Title | Text |
   |---|---|---|
   | word `ACTIVITY BUS` | Sold by the season | Fall, winter or spring, at $290 per athletic season in 2026–27. |
   | word `MIDDLE SCHOOL` | Built around team practice | The school says the bus “caters to the Middle School sports team practice schedule.” |

   **`signup`** (C1, C3, C4, C13). headline: "Families register for the bus in the My Cannon Portal,
   and seats depend on space. Bus contracts are billed in September and January."

   | Chip | Title | Text |
   |---|---|---|
   | word `PORTAL` | Where to register | Log in to the My Cannon Portal to sign up, see the hub stops and read the bus policies. |
   | word `SPACE` | Seats are limited | The school offers the bus “space permitting.” |
   | word `DROP-IN` | For families who ride now and then | Register and pay the $200 fee, which holds a seat. Each ride is then $12.00 one way. |
   | word `NO CONTRACT` | Riding home with a friend | A student who rides without a contract is billed the drop-in rate. |
   | when `September` | Bus contracts are billed | Contracts are billed twice a year, in September and January. Drop-in rides go on the monthly statement. |
   | word `CONTACT` | Who to ask about the bus | The Admission Office, admission@cannonschool.org. The bus page lists no contact of its own. |

   verify: the Transportation page's contact box is empty, and Careers advertises for a Director of
   Transportation.

   **`carpool`** (C4, C6, C7, C10). headline: "Students may arrive from 7:30 am, and pickup begins at
   3:00 pm. Parents who drive use the car line and stay in their cars."

   | Icon | Title | Value | Text |
   |---|---|---|---|
   | clock | Earliest drop-off | `7:30 am` | For every division. |
   | clock | When a student is late | — | From 8:10 am in Lower School, 8:05 am in Middle School and 8:11 am in Upper School. |
   | clock | Pickup | `3:00 pm` | For every division. On early-dismissal days, pickup is at 11:45 am. |
   | clock | Joining the afternoon line | `2:30 pm` | The school asks parents to arrive no earlier than this. |
   | car | Morning car line | — | Pull as far forward as staff direct and stay in the car. Children get out on the right side, and staff help those who need it. |
   | car | Afternoon car line | — | Put your name placard on the dashboard, then the green sheet on top once your children are in. Parents may not park and wait. Staff walk Lower School students to the car. |
   | pin | Finding the bus | — | Buses line up in a different order each day. Drivers stand outside to help students find the right one. |
   | people | Walking to Kings Crossing | — | Students are supervised at the crosswalk. |
   | bolt | Lightning hold | — | Dismissal stops during a lightning alert. The school tells families by email, phone and text. If traffic backs up, wait at the Dorton Park lot. |
   | parking | Student drivers | NOT STATED | The public pages do not say which grades may drive, or whether a parking permit is needed. question: "Which grades may drive to school, and what does a parking permit cost?" |

   note: "The car-line rules come from a page written for 2025–26, during construction that has since
   finished. Ask whether anything has changed." verify: C7, C8 and C9 date from August 2025; the map
   prints 7:00–8:30 a.m.

   **`ask`**. headline: "Questions the school’s own pages leave open, to bring to a tour or an
   admissions call." asOf: "December 24, 2026", or Step 8's date. The two gap questions come first.
   Then `questions`:

   1. Your homepage says 14 bus routes, and your Transportation page says “a dozen.” How many run
      this year?
   2. Which hub is closest to south Charlotte? The homepage says stops reach “South Charlotte,” but
      the route list says only “Charlotte.”
   3. Is the $200 drop-in registration paid once or every year, and is it per child or per family?
   4. If my child rides home with a friend once, do we owe the $200 as well as the $12.00 ride?
   5. When does bus registration open and close, and is there a waitlist when a route is full?
   6. When does the activity bus leave, where does it stop, and may Upper School athletes ride it?
   7. Where do buses unload in the morning now that construction is finished? Has the car line changed
      too?
   8. How early can students be dropped off? The School Hours page says 7:30 am, and the drop-off map
      says 7:00 am.
   9. What time does the day start? The FAQ says 8:05 am. The School Hours page says 8:00 am for Lower
      and Middle School and 8:10 am for Upper School.
   10. How long do staff wait with a child after 3:00 pm before after-school care charges begin? Is the
       rule the same in every division?
   11. Who runs the bus program this year? The Transportation page lists no contact.
   12. How do families find out that a bus is running late?

   **`compare`**: `busService` yes, 14; `roundTripFare` year, low `{ amount: '$1,990' }`, `2026–27`;
   `lateBus` notStated; `deadline` notStated.

   Check each cell against its quote before typing it. Keep the length and icons free to adjust, but
   no new fact.

10. **Dependents, `scripts/data_dependents.json`**: in the `transportation` entry, name Cannon's
    restated facts beside Country Day's (the bus tariff and hidden-cost line; the dismissal and
    arrival times), and add `src/data/schoolGlance/<slug>.ts`, the Bus routes cell. Mirror it in the
    `after-school` entry. Run `npm run test:dependents`.

11. **NEW flag, `src/data/newContent.ts`**: `{ kind: 'area', school: 'cannon', area:
    'transportation', addedOn: '<merge day, UTC>' }`. Re-date it at the merge.

#### Finish Phase 1

12. **Regenerate:** `npm run schema`. `npm run check:cardlink` should pass with no update, since no
    title is new.

13. **Docs, same PR.**
    - `src/data/transportation/README.md`: the `areas` shape and when to use it, the `tr-*` classes,
      place names, gap order (routes, cost, carpool), the printed route count, Cannon's restated
      figures. "A later school needs only its data file" stays true.
    - `.claude/skills/transportation-and-carpool/SKILL.md`: a *What the second build settled* list;
      the `routes` row of the design table; "All of them already exist" gains `tr-*`; remove the line
      calling Cannon the next school.
    - `CLAUDE.md`, *Transportation & Carpool research area*: Cannon second, `areas`, the `tr-*`
      classes.
    - `.claude/SKILLS.md` and `.claude/docs/skills-guide.html`; republish the guide to
      <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>.

14. **Verify** (below), then **re-capture the design project** per `.claude/docs/design-sync.md`.
    `--headless` on each, and `--cap 200000`:
    - `/school/charlotte-country-day/`, `--area transportation`, name "Transportation & Carpool
      Section";
    - `/school/cannon/`, `--area transportation`, name "Transportation & Carpool Section - Cannon", a
      school variant page like *School at a Glance Section - Charlotte Latin*;
    - *Home* (Cannon gains an area), and the `app-css/` chunks that changed (`design:capture --
      --css`). A section is unstyled there until its CSS chunk is written.

    **Before replacing the approved page, `read_file` it again.** If it holds anything the capture
    lacks, stop and ask. Then `publish_files` (`patch`), `read_file`, `npm run design:verify` on each.
    In `project/compat.json`, swap the proposal's page entry for the Cannon page, keep `report` as
    read, and remove the proposal file with `remove`: its layout is built. Update `project/As Built -
    Index.md` and `design-sync.md` (coverage, inventory, commands).

15. **Commit** with explicit paths, the research record included. Push, and compare `git rev-parse
    HEAD` with `git ls-remote origin feat/transportcannon`. Set the INDEX row to `English shipped`.
    The report repeats three lists: found with no place in the design (visiting students' rules,
    directions, CDL), marked NOT STATED (stop places and times; student drivers), design proposals
    (one, approved and built).

**→ STOP. `/implement` ends its turn here and waits for the user's review of the rendered English.**
Nothing below runs until they confirm the wording. For every bug that review finds, check whether
`DATA-SCHEMA.md` needs a rule for it (through `gen_data_schema.mjs`), and say so either way.

### Phase 2 — Every other locale

1. **No chrome work is expected.** If Phase 1 added a key, add it to the nine other catalogs.
2. **Prose.** Extend `src/data/overlays/transportation.<lang>.json` and its work file for each
   `PROSE_TRANSLATED` locale (`es bn ht te fr fa it hi ar`), by stamp from a fresh extract. Method:
   `.claude/docs/prose-translation-architecture.md` and `src/data/overlays/NOTES.md`.
   - Key the map by English text. Reuse Country Day's wording for the same term.
   - Keep names as published: places, My Cannon Portal, Kings Crossing, Dorton Park, Upper / Middle /
     Lower School.
   - Digits stay char-for-char; only am/pm changes, in the form Country Day's section uses. `September`
     and `January` translate, and so do the word chips.
   - Area names in prose use each catalog's own `topics.<slug>`.
3. **Checks and browser passes** (below). Then the PR with `--body-file`, re-date the NEW entry to the
   merge day in UTC, `gh pr merge --squash --delete-branch`, check out `main`, pull, and flip the INDEX
   row to `Implemented` with the PR link. **Do not deploy.** Say it is merged and ready to deploy, and
   stop.

## Files touched

| File | Change |
|---|---|
| `source-material/transportation/cannon/…Official Site Research.md` | written at planning; committed here |
| `src/data/transportation/cannon.ts` | new |
| `src/data/transportation.ts`, `src/data/transportationAsk.ts`, `src/data/transportation/README.md` | edit — `areas`, optional zone, gap order, registration |
| `src/components/Transportation.tsx`, `src/index.css` | edit — pills, areas layout |
| `src/data/newContent.ts` | edit — one entry |
| `scripts/check_transportation.mjs`, `scripts/i18n_fields.mjs`, `scripts/gen_data_schema.mjs`, `scripts/data_dependents.json` | edit |
| `src/data/overlays/transportation.<lang>.json`, `src/data/overlays/work/transportation.<lang>.json` | edit, Phase 2 |
| `src/data/schools.json`, `.claude/docs/transportation/cannon.md`, `.claude/docs/INDEX.md`, `src/content/transportation/cannon.json`, `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `CLAUDE.md`, the skill's `SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html`, `.claude/docs/design-sync.md`, `.claude/plans/INDEX.md`, this plan | edit |
| Skills Guide artifact; design project: the section, its Cannon page, Home, `app-css/`, `compat.json`, As Built index | republished |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean. Deleting the gap row's `question` makes it fail (then restore).
- [ ] `npm run build` green, `check:transportation` included. `check:live` passes: Country Day's
      English has not changed.
- [ ] Each changed rule in `check:transportation` fails on its negative test with its own message.
- [ ] `npm run i18n:report`: 0 unclassified here, other topics unchanged. `npm run check:plain`:
      nothing new, no sentence over 30 words.
- [ ] `npm run coverage:floor` and `npm run check:metrics`: identical to `main`.
- [ ] Every figure on the page read against the record. The fares match `financialAidReports.ts`
      char-for-char; 14 and "nearly 40" match School at a Glance; 3:00, 11:45 and 7:30 match After
      School. Every source link opened in Chrome.
- [ ] Name check on every new and generated file: no student, no bus driver, no phone number in the
      data file. `src/content/transportation/cannon.json` holds one document.
- [ ] Real Chrome (headless, never `networkidle`) at 1280 light, 1280 dark and 390, every card open:
      - Cannon: the section after After School; four tiles, six cards, 15 questions (14 before the review); 11 and 6 pills;
        one NOT STATED chip and legend on routes and one on carpool; no AM or PM chip, no arrow;
      - Country Day: 12 routes and 41 stops as pills, the same words and order as before, and no
        arrow alone at a line end;
      - page overflow 0; print shows the pills.
- [ ] Both built sections read against their design pages. No other school's page changes.
- [ ] `audit:mobile`, `audit:rtlpunct`, `audit:moneyrender` and `audit:daterender` at default scope.
      The CSS and component edits widen them by themselves: read each scope header, and skip a full
      money or date sweep that this change cannot affect. Log each to a file; never pipe through
      `tail`. `audit:daterender` may list Cannon's untranslated dates until Phase 2.
- [ ] `audit:cardlink` (opens a visible browser: warn the user first).
- [ ] `design:verify` prints ✓ for each re-captured file.

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:chrome`).
- [ ] `check:fr`, `check:bidi`, `check:fa`, `check:hi`; `check_figures.py --topic transportation` and
      `check:sepdrift` for all nine; `check:digits`; `i18n:leaks -- --lang <code>` for each;
      `node scripts/check_work_integrity.mjs`, after committing the new work files.
- [ ] Browser, Cannon and Country Day, every card open: `es`, `hi` and `fa` at 1280; `fa` and `ar` at
      390. In RTL the first pill sits on the right, arrows point left, and each time stays after its
      stop name.
- [ ] `audit:daterender`, `audit:rtlpunct` and `audit:mobile` clean.

## Risks

| Risk | Mitigation |
|---|---|
| The design page is still being edited by someone else | Step 1 and Step 14 re-read it; nothing is overwritten that the capture lacks. |
| The pill markup breaks Arabic or Farsi stop order | Step 5 keeps both isolates; `audit:rtlpunct` and a browser read in both. |
| A long stop name overflows a phone | The 480px rule lets it wrap; `audit:mobile` at 320, 360 and 390. |
| Making `groups` optional hides an empty routes card | Rule 6 fails it. |
| Cannon posts new pages before the build | Step 8 re-reads them; the live page wins. |

## Open questions

- **Is the pill edit on the approved page finished?** It changed at least three times on 2026-12-24.
  **Default:** build the live version at Step 1.
- **Card length.** Ten carpool cells. **Default:** ship all. *Walking to Kings Crossing* goes first if
  the user finds it long.

## Implementation notes

Phase 1 built 2026-12-24 on `feat/transportcannon`. What differs from the steps above:

- **Two build commits, not one.** The pills and the places-without-times layout went in first
  (`2ca43aad`), then Cannon's data. The browser audits then ran with `--since 2ca43aad`, which covers
  this area on both schools. The `--all` sweeps were not run: the new CSS touches only the `tr-*`
  classes, which no other area uses.
- **One title changed.** The `September` entry on *Signing Up* reads "The first bus bill", not "Bus
  contracts are billed".
- **The arrows keep a space on each side in the text**, so a copied route still reads
  "Westminster 7:20 am → Bissell Campus 7:50 am". Country Day's page text is unchanged.
- **Source links were not opened again in this build.** The pages behind the printed facts were
  opened and re-verified earlier the same day (the research record, 2026-12-24).
- **`audit:daterender` reports one string per locale**, Cannon's "December 24, 2026" as-of date. It is
  untranslated English until Phase 2.
- **Design project** re-captured at `afba6aab` (artifact version `1798119923-8099`). The proposal page
  was removed, since Cannon's captured page replaced it.

### Adversarial review 2026-12-24

**Pass 1** (reviewed `4cd1d803`): 6 found, 6 confirmed, 0 rejected, 6 fixed, 0 declined.

- #1 should-fix: the FAQ names Cornelius as a pick-up area and the Transportation page's list leaves
  it out, with no question. **Fixed**: a new question, so Ask the School has 15, and a line in the
  record's *Stated two ways*.
- #2 minor: the student-driver question assumed a permit is needed. **Fixed**: it asks whether one is.
- #3 minor: the late-pickup question did not name the Middle School 3:15 rule that After School
  prints. **Fixed** (user, 2026-12-24): the question names the 2025–26 handbook and asks whether the
  rule still holds. This replaces Step 8's wording, which kept that handbook off the page.
- #4 minor: the Financial Aid entry in `data_dependents.json` listed only Country Day's fares.
  **Fixed**: Cannon's added.
- #5 minor: `SKILL.md` gave the old gap-question order in one place. **Fixed**.
- #6 minor: `DATA-SCHEMA.md` printed the raw `notStated` in the Compare values table. **Fixed** in the
  generator.

**Pass 2** (reviewed the pass-1 fixes, `4cd1d803..02c1421d`): 5 found, 5 confirmed, 0 rejected,
4 fixed on the user's pick, 0 declined; the fifth is a step already owed.

- #1 should-fix: the pass-1 question said "paid after-school care", which the handbook does not say.
  **Fixed**: it asks whether there is a charge.
- #2 minor: `cannon.ts`'s header comment said last year's handbooks are kept out. **Fixed**: it names
  the 3:15 rule as the exception.
- #3 minor: the plan index still counted 14 questions. **Fixed**: 15.
- #4 minor: the 3:15 rule was not in `data_dependents.json`. **Fixed**, both ways.
- #5 minor: the design project's Cannon page predates the fixes. Re-captured after the last pass
  (Step 14).

**Pass 3** (reviewed the pass-2 fixes, `02c1421d..97aed272`): 0 found. **Pass 4** skipped: nothing was
fixed or changed after pass 3. Fixed, not re-reviewed: none. Open: none.

After pass 3 the design project's Cannon page was re-captured at `97aed272` (artifact version
`1798121086-a4c8`, verified byte for byte).

Noted by pass 3, outside this plan's scope and not changed: Cannon's After School card says a late
Middle School student is "billed" (`src/data/afterSchoolPrograms/cannon.ts:82`, and line 305), but the
handbook it cites states no charge.

### Phase 2 (2026-12-24)

93 strings translated into nine locales; no chrome key was needed. All Phase 2 checks and the four
browser audits (scoped with `--since 2ca43aad`) are clean, `audit:daterender` included. The design
project was not re-captured: it shows the English page, which did not change. Terms and soft spots are
in `src/data/overlays/NOTES.md`.
