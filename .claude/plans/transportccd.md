---
name: transportccd
title: Build the Transportation & Carpool research area, with Charlotte Country Day first — four tiles and six data-driven cards directly after After School, off Compare, out of the area floor
status: implemented
phases: 2
created: 2026-12-23
branch: feat/transportccd
prs: [637]
---

# Transportation & Carpool research area — Charlotte Country Day first

## Goal

Add a research area to the school page that tells a parent how a child gets to school and home
again: every bus route and stop, the fare, the shuttle and late bus, how to sign up, and the
carpool, parking and driving rules. Charlotte Country Day is the first school. It worked when
Country Day's page matches the approved design page card by card, every figure traces to the
research record, and a later school needs only a data file.

Two kinds of work, labelled separately below: **Part A** builds the area once; **Part B** adds
Charlotte Country Day.

## Context

- **The skill that produced this plan** is `/transportation-and-carpool`
  (`.claude/skills/transportation-and-carpool/SKILL.md`). Its *Step 8* first-build list is
  covered here in full. Read its *The rules the design sets* and *Hard constraints* first.
- **The approved design** is `project/Transportation & Carpool Section.dc.html` in the design
  project (artifact slug `61c27c59-5840-4642-8db0-3a225d662262`), read at version
  `1798084136-3e05` (22,692 bytes, sha256
  `4b19b1d1b654d594390c728c2250bfac2a09fa7d16abfdc90a26882eea183b88`). There is no proposal page.
  **Its figures and wording are examples.** Three of its statements are wrong today: it says
  carpool times are not stated (the Lower School publishes them), that Upper School students may
  drive (ninth graders may not), and it prints billing dates the school contradicts.
- **The nearest precedent is School at a Glance** (plan `addschoolglanceccd`, PR #582, merge
  `bcb186db`). `git show bcb186db --stat` shows every file a first build touches. Copy its
  structure: `src/data/schoolGlance.ts`, `src/components/SchoolGlance.tsx`, and its blocks in
  `src/pages/SchoolDetail.tsx`. It sits above Latest News; **this area does not**, so its
  special placement code (`glanceTopic`) must not be copied.
- **Every CSS class the design uses already exists** in `src/index.css`: `ls-section`,
  `ls-section-lead`, `ls-stats`, `ls-legend`, `ls-groups` / `ls-group` / `ls-group-head` /
  `ls-row` (~8258–8286), `ls-code` (~8222), `ls-grid-eligibility` (~8197), `ls-entries`,
  `ls-questions`, `ls-asof`, `sg-fig` / `sg-year` (~8305). The row markup to copy is
  `src/components/LearningSupport.tsx` ~243–262. No new class is needed.
- **`/transportation-and-carpool` first ran for Cannon**; the user chose Country Day first and
  Cannon second (2026-12-23). Cannon is a later plan.
- **The ingest reads every file in a school folder, PDFs included**
  (`build_docs.py` ~204: every name not starting with `.`). The six raw PDFs were therefore moved
  at planning time to `source-material/transportation/_raw/charlotte-country-day/`: `_` folders
  are skipped (`list_dirs`) and the files stay gitignored. Left where the skill says to save
  them, three family handbooks would have shipped in `src/content/`. **Never move them back.**
- **An existing card contradicts the new facts.** Country Day's After School card says "no
  before-school care is published for the school year". The Lower School publishes a free
  Supervised Morning Wait, 7:15–7:45 am. Step 13 fixes it.

## Decisions

From the user, 2026-12-23:

- **Country Day first, Cannon second.**
- **No bus billing dates on the cost card** ("No dates, ask the school"). The card says nothing is
  due at registration and that the school's pages give different billing dates. Ask the School
  quotes all three versions.
- Standing for the area (skill and `CLAUDE.md`): off Compare; out of the `/add-school` area floor;
  directly after After School; the section lead and Ask the School stay; no standing approval for
  a new shape.

Made while planning:

- **Slug `transportation`, name "Transportation & Carpool"**, so links read
  `#transportation-and-carpool/<card>`. Both are permanent once shipped.
- **Ask the School is composed, not typed twice.** A NOT STATED cell's type requires a
  `question`. An exported `askQuestions(program)` returns the gap questions first (cost, then
  carpool), then `ask.questions`. The component and the check both use it. A gap without a
  question does not compile, and a question has one copy to translate.
- **A cell may have no figure** (the design's Lightning hold cell). `value` is optional on a fact
  cell and forbidden on a gap cell.
- **Stops are an ordered `{ stop, time }` list.** The component draws the arrow: `→`, or `←` when
  the page is RTL. The arrow is never in the data.
- **Stop names are proper nouns and never translated. Times are prose** (`7:20 am`), so a
  translator writes the locale's am/pm and keeps the digits, as After School's times already do.
  Route names (`Route #1`) and group names are prose too: the word translates, the number stays.
- **Entry chips are data, not chrome** (`PASS`, `DELAYS`): the skill says codes take the school's
  own terms. The two route codes (AM, PM) and NOT STATED are chrome.
- **The morning shuttle from Bissell prints with no time.** The school's page gives two (7:35 am
  in the text, 7:20 am in the table). Same treatment as the billing dates: Ask the School quotes
  both.
- **Sign-up says "the deadline is June 5"**, not the mock's "closes June 5": the school holds later
  contracts to September, it does not say it refuses them.
- **Twelve Carpool cells, five shuttle entries, six sign-up entries, twelve questions.** More cells
  and entries than the mock is an allowed adaptation. The Business Office contact is an entry:
  name, role and published email.
- **A new build check, `check:transportation`** (Step 10).

## Approvals needed

None. The user approved the design on 2026-12-23 (recorded in `CLAUDE.md`). Everything here fits
it: same tiles, same six cards, same cell, row, entry and question shapes. If the build seems to
need a new shape, stop: that is a proposal page and the user's approval first.

## Source material

- `source-material/transportation/charlotte-country-day/Charlotte Country Day - Transportation & Carpool - Official Site Research.md`
  — written and re-verified 2026-12-23. Uncommitted and not ingested. Sources T1–T22 below are its
  source IDs, with URLs in its table. `/implement` commits it and ingests it (Step 11).
- Six raw PDFs in `source-material/transportation/_raw/charlotte-country-day/`, gitignored, a local
  re-checking aid. Never commit or ingest them.

## Out of scope

- Compare rows. The four values ship typed and unrendered; the rows are a later plan that first
  draws *Compare Schools - Transportation & Carpool*.
- Cannon or any other school.
- A route map, a fare calculator, a grade-by-grade timetable.
- Anything the record marks **Held** or **Lead**: the swim-lesson transport ($40 / $60 / $80), the
  2022 post about buses and drivers, the 2018–19 schedule PDF.
- Resolving any contradiction between the school's own pages.

## Steps

### Phase 1 — English

#### Part A — the area, once

1. **Branch and design check.** Branch `feat/transportccd` from `main`. `list_files` on the design
   project and `read_file` the page above. **If either fails, stop and ask the user to reconnect
   the Claude artifacts connector.** If the version moved, compare it with this plan and report any
   difference before building. No design edit is needed: nothing new is drawn.

2. **Topic registration.**
   - `src/lib/metrics.ts`: `RULES.transportation = [{ match: /.*/, key: 'redesign-research', label:
     'Transportation & Carpool Research (2026)' }]`, beside the School at a Glance entry (~134),
     with the same kind of comment. In `TOPIC_ORDER` (~405) add `'transportation'` **directly after
     `'after-school'`**.
   - `src/lib/manifest.ts` `COMPARE_DEFERRED_TOPICS` (~137): add `'transportation'` and extend the
     comment (its rows come in their own plan).
   - `scripts/coverage_floor.mjs` `FLOOR_EXCLUDED_AREAS` (~90): add `'transportation'` with the
     reason (a school may publish nothing on getting to school).
   - `.claude/skills/ingest-source-material/build_docs.py` `TOPIC_NAMES` (~40):
     `"transportation": "Transportation & Carpool"`.
   - `src/components/TopicGlyph.tsx` `PATHS`: the bus, path for path from the design:
     `M8 6v6`, `M15 6v6`, `M2 12h19.6`,
     `M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3`,
     circle 7,18 r2, `M9 18h5`, circle 16,18 r2.

3. **Data module `src/data/transportation.ts`.** Follow `schoolGlance.ts`: a rules header, plain
   `export type X = { … }` blocks (never intersections; the schema generator parses the text), the
   registry, `PROGRAMS`, the overlay loader with its module-scope unguarded
   `import.meta.glob('./overlays/transportation.*.json')`, and `transportationProgram(slug, lang)`.
   Types:

   ```ts
   export type TransportIcon = 'pin' | 'arrow' | 'people' | 'car' | 'bolt' | 'parking' | 'clock'
   export type TransportLead = { strong: string; muted?: string }
   export type TransportStat = { value: string; label: string; note?: string }
   export type TransportStop = { stop: string; time: string }
   export type TransportRoute = { name: string; stops: TransportStop[] }
   export type TransportRouteGroup = { name: string; direction: 'am' | 'pm'; rows: TransportRoute[] }
   export type TransportFactCell = { icon: TransportIcon; title: string; value?: string; text: string; status?: never; question?: never }
   export type TransportGapCell = { icon: TransportIcon; title: string; value?: never; text: string; status: 'notStated'; question: string }
   export type TransportCell = TransportFactCell | TransportGapCell
   export type TransportWhenChip = { when: string; word?: never }
   export type TransportWordChip = { word: string; when?: never }
   export type TransportChip = TransportWhenChip | TransportWordChip
   export type TransportEntry = { chip: TransportChip; title: string; text: string }
   // cards: headline, body, sources: Source[], verify?: string[]
   //   TransportRoutesCard { groups, note? }   TransportGridCard { cells, note? }
   //   TransportEntriesCard { entries, note? } TransportAskCard { questions, asOf, verify? }
   ```

   `TransportCompare` holds the four values: `busService` (`yes` with `routes: number`, `no`, or
   `notStated`), `roundTripFare` (`low` and optional `high`, each `{ amount, zone }`, plus
   `schoolYear`; or `{ basis }` as published; or `notStated`), `lateBus` (`{ time, from }`, `none`
   or `notStated`), `deadline` (`{ date, schoolYear }`, `rolling` or `notStated`). Say in a comment
   that it is unrendered on purpose and never translated.

   `TransportationProgram`: `colors`, `lead`, `stats`, `compare` (required), and the six optional
   cards. Registry `TRANSPORTATION_CARDS`, in order: `routes` *Bus Routes & Stops*, `cost` *What the
   Bus Costs*, `late` *Shuttle & Late Bus*, `signup` *Signing Up*, `carpool` *Carpool, Parking &
   Driving*, `ask` *Ask the School*. `WIDE_TRANSPORTATION_CARDS = new Set(['routes', 'ask'])`.
   Export `askQuestions(program)` from a **glob-free** file, `src/data/transportationAsk.ts`, so
   Node scripts can import it; `import.meta.glob` throws in plain Node.

4. **`src/data/transportation/README.md`.** The two gates (a `source-material/transportation/<slug>/`
   folder and a file registered in `PROGRAMS`); every list is data; proper-noun stops; the arrow
   rule; gap = question; contradictions are questions; fares state their school year; `compare` is
   unrendered; icon vocabulary; raw files go in `_raw/`; no student, no bus driver; no standing
   approval; `/transportation-and-carpool` is the way to add a school.

5. **Component `src/components/Transportation.tsx`.** Exports `TransportationLead`,
   `TransportationStatBand`, `TransportationCardBody({ program, cardKey })`.
   - Markup follows the design element by element. Copy `CellIcon`, `Figure`, `NotStatedChip`,
     `Legend`, `VerifyNotes`, `StatStrip`, `GridBody` and `EntriesBody` from `SchoolGlance.tsx`.
     Prefer lifting an identical helper into a shared file over a second copy if that leaves
     School at a Glance's output unchanged.
   - Icon paths come from the design's cells, path for path.
   - Routes: legend (AM and PM chips with their meaning), then `ls-groups`. The group tally is a
     plural chrome key with the row count. Chip tones: AM `on`, PM `ref`. Each stop is
     `<bdi>{stop} {time}</bdi>`; the arrow between stops is `←` in RTL. Export `isRtl()` from
     `src/lib/format.ts` (~26) for this; do not write a second one.
   - `chip.when` renders `ls-code sg-year` with tone `on`; `chip.word` renders tone `ref`.
   - The NOT STATED legend shows on every card holding a gap, none elsewhere.
   - Ask renders `askQuestions(program)`, then the as-of line.
   - All prose and figures go through `localizeMoneyText`. No hardcoded string. No `ad-` class.
   - `scripts/check_money_render_paths.mjs` `SAFE_LINE` (~51) already accepts `<Figure value=`; keep
     that component name, and correct its comment, which says `SchoolGlance.tsx` holds the only one.

6. **Wire `src/pages/SchoolDetail.tsx`**, mirroring faith (a normal area, not glance):
   - imports (~176);
   - `loadTransportationOverlay(lang)` in the `Promise.all` (~600) **plus one more leading hole**
     (sixteen) and "Transportation & Carpool made it sixteen" in the comment;
   - `trEntry` / `trCards` / `transport` with the present-but-empty guard (~1069);
   - `transport` added to `sectionColors`, `cardCount`, the `proseGroups` list, the lead and stat
     band block, and a card grid copied from faith's, with
     `data-card={`transportation:${card.key}`}` and `WIDE_TRANSPORTATION_CARDS`.
   - `covered` drives the chips, side rail and deep links, so they need no edit. Confirm the entry
     sits right after After School in both.

7. **English chrome, `src/locales/en.json`.** `topics.transportation`; the `metrics` entry for
   `transportation` / `redesign-research` in glance's shape; six `cards["transportation.<key>"]`;
   and a `transportation` block:

   | Key | English |
   |---|---|
   | `code.am` / `code.pm` / `code.notStated` | AM / PM / NOT STATED |
   | `legend.am` | morning route, to campus |
   | `legend.pm` | afternoon route, from campus |
   | `legend.notStated` | not found on the school's site — not the same as not true |
   | `routes_one` / `routes_other` | {{count}} route / {{count}} routes |
   | `asOf` | Research current as of {{date}}. |

8. **i18n wiring.**
   - `scripts/i18n_topics.mjs` `TOPICS`: `transportation: 'transportation'`, "registered from the
     start".
   - `scripts/i18n_fields.mjs` `PATH_OVERRIDES`, a commented block:
     - false: `compare.*`, `routes.groups[].direction`, `routes.groups[].rows[].stops[].stop`, and
       `verify[]` on `routes`, `cost`, `late`, `signup`, `carpool` (`ask.verify[]` is already
       there);
     - true: `routes.groups[].name`, `routes.groups[].rows[].name`,
       `routes.groups[].rows[].stops[].time`, `late.entries[].chip.when`, `late.entries[].chip.word`,
       `signup.entries[].chip.when`, `signup.entries[].chip.word`, `cost.cells[].question`,
       `carpool.cells[].question`.
   - `WORDED_VALUES`: `cost.cells[].value` and `carpool.cells[].value` with `/[A-Za-z]{2}/`. Extend
     the shared `stats[].value` pattern to also match a clock time (`5:15 pm`) and a date
     (`June 5`). At planning, no other school's tile matched either form; confirm it again.
   - **Run `npm run i18n:report` before and after.** Every other topic's unit count must be
     unchanged, and this topic must report **0 unclassified**.

9. **Registries and generated files.**
   - `scripts/check_card_link.mjs` `REGISTRIES` (~98); `scripts/audit_scope.mjs` `LOADERS` (~121);
     `scripts/check_consistency.mjs` `DIRS` (~175); `scripts/design_capture.mjs` `AREA_FILES`
     (~891) → `'Transportation & Carpool Section.dc.html'`; `scripts/audit_new_content.mjs`
     `LS_AREAS` (~111).
   - `scripts/gen_data_schema.mjs`: a `STRUCTURED` entry (~276); a rules section like glance's
     (~1014) with the README's rules, and a data-points-per-school table. The table code (~1115)
     reads `chip.year` and groups of entries, so add readers for `chip.when`, plain `entries`, route
     groups (rows and stops counted) and gap cells, without changing glance's tables. Extend the
     Compare-deferral sentence in §7 (~1631) with this area, and say any school, K–8 included, can
     hold it but the floor does not count it.
   - `scripts/data_dependents.json`: a `transportation` entry (triggers
     `src/data/transportation/**` and `source-material/transportation/**`). Its review list names
     `src/data/financialAidReports.ts` (~236, the bus line), `src/data/afterSchoolPrograms/<slug>.ts`
     (dismissal times and morning care) and the overlays. Read `notify_dependents.mjs` first: an
     entry without `auto` crashed it once. Run `npm run test:dependents`.

10. **`scripts/check_transportation.mjs`**, script `check:transportation`, chained into `build` after
    `check:admrows`. It imports the per-school files (as `check_faith_compare_rows.mjs` does) and
    fails when:
    - a tile value, or a `compare` amount, time or date, does not appear char-for-char on one of
      that school's cards;
    - `compare.busService.routes` differs from the number of route rows;
    - a route's times do not rise in order, or an `am` group holds a `pm` time;
    - a cost cell with a `$` value names no school year (`2026–27`);
    - a gap has an empty question, or a question appears twice in `askQuestions()`;
    - a grid card holds only gaps;
    - a school folder in `source-material/transportation/` (not `_`) has no data file, or the
      reverse.

    Prove each rule with a negative test: corrupt the data file, read which message printed,
    restore it, and diff it back.

#### Part B — Charlotte Country Day

11. **Record and ingest.** If the build day is later than 2026-12-23, re-open T1–T7 in Claude in
    Chrome, check every printed time, fare and date, and add a dated `### Re-verification` under
    `## Method`. The live page wins. Then run the `ingest-source-material` skill. Confirm the
    generated note lists **one** source document, and read it and
    `src/content/transportation/charlotte-country-day.json` for names. A two-topic ingest can
    reorder `schools.json`: keep the diff to this topic.

12. **`src/data/transportation/charlotte-country-day.ts`**, registered in `PROGRAMS`. A header names
    the record and what was left out. `colors: { brand: '#00664A', gold: '#FFC757' }`. Use the text
    below; each source's label and URL come from the record's table.

    **Lead.** strong: "Getting to school at Charlotte Country Day: buses run from Myers Park,
    Charlotte Country Club and Sugar Creek, and a shuttle links the Cannon and Bissell campuses. A
    late activity bus leaves at 5:15 pm." muted: "Families register online by June 5. Seats on
    neighborhood routes go first come, first served."

    **Tiles.**

    | Value | Label | Note |
    |---|---|---|
    | `12` | bus routes on the schedule | 6 morning and 6 afternoon, each with a time at every stop |
    | `$1,670` | round trip from Myers Park/Cornwell | 2026–27 fee for a full year of morning and afternoon rides |
    | `5:15 pm` | late activity bus | leaves Bissell Campus, reaching Cornwell Center at 5:55 pm |
    | `June 5` | registration deadline | online registration opens in May |

    **`routes`** (T1). headline: "All 12 routes, six in the morning and six in the afternoon, with
    the time at every stop. Buses serve Myers Park, Charlotte Country Club and Sugar Creek, and stop
    at both campuses."

    | Group | Route | Stops, in order |
    |---|---|---|
    | Morning routes (`am`) | Route #1 | Westminster 7:20 am · Bissell Campus 7:50 am |
    | | Route #2 | Covenant Presbyterian 7:05 am · Cornwell Center 7:20 am · Cannon Campus 7:35 am · Bissell Campus 7:50 am |
    | | Route #3 | Covenant Presbyterian 7:10 am · Cornwell Center 7:25 am · Bissell Campus 7:45 am |
    | | Route #4 | Westminster 7:25 am · Cannon Campus 7:45 am |
    | | Route #5 | Sugar Creek 6:45 am · Charlotte Country Club 7:00 am · Little Church 7:20 am · Cannon Campus 7:35 am · Bissell Campus 7:50 am |
    | | Route #6 | Cornwell 7:15 am · Cannon Campus 7:30 am · Bissell Campus 7:45 am |
    | Afternoon routes (`pm`) | Route #7 | Cannon Campus 3:00 pm · Cornwell Center 3:15 pm · Westminster 3:25 pm · Covenant Presbyterian 3:40 pm |
    | | Route #8 | Bissell Campus 3:20 pm · Cannon Campus 3:30 pm · Cornwell Center 3:45 pm · Covenant Presbyterian 3:55 pm |
    | | Route #9 | Bissell Campus 3:20 pm · Cannon Campus 3:30 pm · Cornwell Center 3:45 pm |
    | | Route #10 | Bissell Campus 3:20 pm · Cannon Campus 3:30 pm · Westminster 3:50 pm · Charlotte Country Club 4:05 pm · Sugar Creek 4:15 pm |
    | | Route #11 | Bissell Campus 3:20 pm · Cannon Campus 3:30 pm · Westminster 3:50 pm |
    | | Route #12 | Bissell Campus 3:20 pm · Cannon Campus 3:30 pm · Cornwell Center 3:45 pm |

    note: "Morning times are departure times. The school asks riders to be ready at least five
    minutes early. Traffic can move any time by five to ten minutes either way."
    verify: "Cornwell" on Route #6 is printed as the page prints it and read as Cornwell Center;
    the 12 and 6 + 6 counts are ours.

    **`cost`** (T1; T2 and T3 for the note). headline: "A full year of round trips costs $1,670 from
    Myers Park/Cornwell and $1,785 from Charlotte Country Club in 2026–27. The campus shuttle is
    $715."

    | Icon | Title | Value | Text |
    |---|---|---|---|
    | pin | Myers Park/Cornwell | `$1,670` | Round trip for the 2026–27 year. One way: $955. |
    | pin | Charlotte Country Club | `$1,785` | Round trip for the 2026–27 year. One way: $1005. |
    | arrow | Campus shuttle | `$715` | Round trip between the Cannon and Bissell campuses for 2026–27. One way: $400. |
    | people | A second child | NOT STATED | The fee table gives one price per rider. It does not list a sibling price. |

    The gap's question: "Is there a lower bus fee for a second child?" note: "Nothing is due when
    you register. The school’s pages give different dates for the bus bill, so ask when it will
    come." verify: `$1005` is printed without a comma, as on the page; the three billing versions
    with their pages.

    **`late`** (T1; T15 for Extended Day). headline: "Shuttles run between the two campuses morning
    and afternoon. A late activity bus leaves Bissell Campus at 5:15 pm for students who stay after
    school."

    | Chip | Title | Text |
    |---|---|---|
    | when `7:20 am` | Morning shuttles | Shuttles leave Cannon Campus as they fill, starting at 7:20 am. The last one leaves at 7:40 am. One shuttle also leaves Bissell Campus in the morning. |
    | when `3:05 pm` | Afternoon shuttles | From Cannon Campus at 3:05 pm and 3:30 pm. From Bissell Campus at 3:20 pm, 3:50 pm and 5:15 pm. |
    | when `5:15 pm` | Late activity bus | Leaves Bissell Campus at 5:15 pm, stops at Cannon Campus at 5:30 pm and reaches Cornwell Center at 5:55 pm. |
    | word `PASS` | Who can ride the late bus to Cornwell | Only students with an annual neighborhood pass. “Seasonal passes are NOT sold for this bus.” |
    | word `EXTENDED DAY` | Middle School students in Extended Day | The after-school program is on Cannon Campus, so these students take the shuttle over from Bissell. |

    verify: the two times for the Bissell morning shuttle.

    **`signup`** (T1, T21). headline: "Registration opens online in May, and the deadline is June 5.
    Seats on neighborhood routes are limited and go first come, first served."

    | Chip | Title | Text |
    |---|---|---|
    | when `May` | Registration opens | Online, for the next school year. The school asks families to register early, because routes “fill quickly.” |
    | when `June 5` | Deadline | A bus contract received after June 5 waits until the first week of September. No changes are made between June 5 and then. |
    | when `August` | Passes arrive | With them come directions for each parking lot: where buses park, where to drop students off, and how to enter and leave. |
    | word `SHUTTLE` | The campus shuttle has room for everyone | There is no limit on shuttle seats, but riders still need to register. |
    | word `DELAYS` | If a bus runs late | Families are told by email or voice message, so the phone numbers on file need to be current. |
    | word `CONTACT` | Who to ask about the bus | Lynette Harris in the Business Office, lynette.harris@charlottecountryday.org. |

    verify: the 2026–27 form now reads "Registration Closed"; T1's email link is mistyped and T3 has
    the working form.

    **`carpool`** (T2, T5, T6, T7, T8, T9, T10, T13, T14). headline: "Lower School carpool runs on
    set times by grade, at two entrances. Students in grades 10–12 may drive with a $10 parking
    sticker, but ninth graders may not."

    | Icon | Title | Value | Text |
    |---|---|---|---|
    | clock | Lower School morning drop-off | `7:45–8:00 am` | On Cannon Campus. JK and kindergarten, with their older siblings, use the back entrance on Buccaneer Blvd, off Fairview Road. Grades 1–4 use the front entrance on Carmel Road. |
    | clock | Early drop-off | `7:15–7:45 am` | Supervised Morning Wait is free for Lower School students who arrive early. Drop off at the curb in front of the Lower School Office. |
    | pin | Afternoon pickup at Fairview Road | — | JK at 1:15 pm, kindergarten at 2:00 pm, grade 1 at 2:50 pm and grade 3 at 3:05 pm. |
    | pin | Afternoon pickup at Carmel Road | — | Grade 2 at 2:50 pm and grade 4 at 3:05 pm, in front of the Lower School Office. |
    | people | Carpools with more than one grade | — | Younger children are walked to the oldest child’s pickup spot and picked up there. |
    | clock | If you are running late | — | A Lower School child not picked up within 10 minutes goes to Extended Day, which charges a fee. |
    | people | Waiting for a Middle School sibling | `3:30 pm` | Late Wait Carpool is for grades 1–4 with a sibling riding the bus over from Bissell Campus. Pickup is in front of the Claudia Belk building. |
    | parking | Middle School drop-off and pickup | — | On Bissell Campus, use the areas behind the gym and the Dowd Science Building. The front lot is for buses and for families who also have a Lower School student. |
    | clock | Middle and Upper School carpool times | NOT STATED | The school’s pages and handbooks give no carpool window for these grades. Middle School runs 8 am–3:10 pm, and Upper School runs 8 am–3:15 pm. |
    | car | Student drivers | `$10` | For a parking sticker, cash only. Licensed students in grades 10–12 get a numbered, assigned spot. Breaking a parking or driving rule brings a $25 fine. |
    | bolt | Lightning hold | — | When the lightning alarm sounds, students do not get in or out of cars in carpool until the all-clear signal. |
    | car | Uber and Lyft | — | Students under 18 may not use them to get to or from school unless the account holder, who must be over 18, rides along. |

    The gap's question: "How early can Middle and Upper School students be dropped off, how late can
    they be picked up, and where is the Upper School carpool line?" Check each cell against its
    quote in the record before typing it: the late-pickup and mixed-grade cells paraphrase T8.
    verify: the Fairview gate table against the pickup times; the two descriptions of Late Wait (T5,
    T14); the T12 file name says grades 2–4 but its map says 2nd and 4th.

    **`ask`**. headline: "Questions the school’s own pages leave open, to bring to a tour or an
    admissions call." asOf: "December 23, 2026" (or the Step 11 date). The page shows the two gap
    questions first, then:

    1. What does a rider from Sugar Creek pay? The fee table lists Myers Park/Cornwell, Charlotte
       Country Club and the shuttle only.
    2. When is the bus bill due? One page says half in August and half in January. Another says
       September 15 and December 15. A third says monthly.
    3. Your About page says “7 bus stops.” The route schedule names six neighborhood stops. Which is
       the seventh?
    4. Does the morning shuttle leave Bissell Campus at 7:35 am or 7:20 am? The bus page gives both.
    5. The Lower School handbook shows the Fairview Road gate closed at 2:00 pm and 3:05 pm. How do
       kindergarten and third-grade families get in for pickup then?
    6. Is a daily or seasonal bus pass sold, and what does it cost?
    7. Does financial aid help with bus fees?
    8. Where do JK and kindergarten bus riders wait? Their day ends before the first afternoon bus
       leaves at 3:00 pm.
    9. If registration has closed, is there a waitlist for a seat?
    10. Is there a bus for students who stay later than 5:15 pm for practices or rehearsals?

    **`compare`**: `busService` yes, 12 routes; `roundTripFare` low `$1,670` Myers Park/Cornwell,
    high `$1,785` Charlotte Country Club, 2026–27; `lateBus` `5:15 pm` from Bissell Campus;
    `deadline` `June 5`, 2026–27.

13. **Correct the After School card** (`src/data/afterSchoolPrograms/charlotte-country-day.ts`). Edit
    in place, keep each array's length (overlay paths carry the index), and add T5 to the card's
    `sources` if it has a list:
    - ~26 `subhead`: replace "and no before-school care is published for the school year" with
      wording that the only before-school care published is the Lower School's free Supervised
      Morning Wait, 7:15–7:45 am. Keep each sentence under 30 words.
    - ~105 gap flag: "The only before-school care published for the school year is the Lower School’s
      free Supervised Morning Wait, 7:15–7:45 am. Nothing earlier, and nothing for Middle School, is
      published."
    - ~414 checklist: "Is there any supervised drop-off before 7:15 am, or any for Middle School
      students?"
    - Then grep `src/data` and `src/content` for other Country Day text saying the same, and read
      Compare › After School for it. The two stat tiles (`latest-pickup`, `aftercare-cost`) do not
      change.

14. **NEW flag.** `src/data/newContent.ts`: `{ kind: 'area', school: 'charlotte-country-day', area:
    'transportation', addedOn: '<merge day, UTC>' }`. Re-date it at the merge.

#### Finish Phase 1

15. **Regenerate:** `npm run schema`, then `npm run check:cardlink -- --update`. Confirm
    `scripts/card_link_names.json` gained the area and six cards, and that `DATA-SCHEMA.md` shows
    Country Day for the area with every data point.

16. **Docs and skills, same PR.**
    - `.claude/skills/transportation-and-carpool/SKILL.md`: next-school mode is the default, with the
      real paths; the first-build list marked done and kept as history; what this build settled
      (gap questions composed first, no figure printed when the school's page gives two, Compare
      block shape, `check:transportation`); **raw files go to
      `source-material/transportation/_raw/<slug>/`, never the school folder**, with the reason, in
      Step 2, Step 3 and the *What differs* table.
    - `CLAUDE.md`, *Transportation & Carpool research area*: from "not built yet" to as built.
      Transcribe no floor number. Add `check:transportation` to it.
    - `.claude/skills/ingest-source-material/SKILL.md`: the area in the catch-all list, and one line
      that every file in a school folder is ingested, so raw handbooks go under `_raw/`.
    - `.claude/skills/add-school/SKILL.md`: one line that this area is added later by its own skill
      and is not counted.
    - `.claude/SKILLS.md` and `.claude/docs/skills-guide.html`; republish the guide to
      <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>.
    - `.claude/docs/design-sync.md`: a card-coverage section, inventory rows and the capture command.

17. **Verify** (below), then **re-capture the design project** per `design-sync.md`:
    `npm run design:capture -- --page /school/charlotte-country-day/ --area transportation --name
    "Transportation & Carpool Section" --refs "Charlotte Country Day" --sha <commit> --cap 200000
    --out <dir>`, and *Home* (its area counts move). Use `--headless` where the doc allows it.
    `list_files` for the live version, `publish_files` (`mode: "patch"`), `read_file` with `paths`,
    then `npm run design:verify` on each file. `app-css` only if the CSS changed. Update
    `project/As Built - Index.md`.

18. **Commit** with explicit paths, the research record included. Push and compare
    `git rev-parse HEAD` with `git ls-remote origin feat/transportccd`. Set the INDEX row to
    `English shipped`. The report repeats three lists: found with no place in the design (swim
    transport), marked NOT STATED (second-child fare; Middle and Upper School carpool times), and
    design proposals (none).

**→ STOP. `/implement` ends its turn here and waits for the user's review of the rendered English.**
Nothing below runs until they confirm the wording. For every bug that review finds, check whether
`DATA-SCHEMA.md` needs a rule for it (through `gen_data_schema.mjs`), and say so either way.

### Phase 2 — Every other locale

1. **Chrome.** Every Step 7 key in the nine other catalogs in `TRANSLATED` (`es bn ht te fr fa it hi
   ar`). Take the existing wording of `glance.code.notStated`, `glance.legend.notStated`,
   `faith.asOf` and `cards["faith-spiritual-life.ask"]`. Plural forms follow each catalog's
   `glance.entriesScroll_*` (es, fr and it add `_many`; ar has six).
2. **Prose.** `transportation.<lang>.json` for each `PROSE_TRANSLATED` locale (the same nine), by
   stamp from a fresh extract, per `.claude/docs/prose-translation-architecture.md` and
   `src/data/overlays/NOTES.md`.
   - Key the map by English text: the same few times repeat across 41 stops.
   - Keep names as published: stops, campuses, roads, buildings, Uber, Lyft, Extended Day,
     Supervised Morning Wait, Late Wait Carpool (translate the meaning beside a program name where
     the sentence needs it).
   - Digits stay char-for-char; only am/pm changes, in the form After School already uses per
     locale. `$1005` keeps its missing comma. `June 5`, `May` and `August` translate.
   - Area names in prose use each catalog's own `topics.<slug>`.
3. **After School.** Re-translate the three strings from Step 13 in all nine locales and re-splice by
   stamp.
4. **Checks and browser passes** (below). Then the PR with `--body-file`, re-date the NEW entry to
   the merge day in UTC, `gh pr merge --squash --delete-branch`, check out `main`, pull, and flip
   the INDEX row to `Implemented` with the PR link. **Do not deploy.** Say it is merged and ready to
   deploy, and stop.

## Files touched

| File | Change |
|---|---|
| `source-material/transportation/charlotte-country-day/…Official Site Research.md` | written at planning; committed here |
| `src/data/transportation.ts`, `src/data/transportationAsk.ts`, `src/data/transportation/charlotte-country-day.ts`, `src/data/transportation/README.md` | new |
| `src/components/Transportation.tsx` | new |
| `src/pages/SchoolDetail.tsx`, `src/components/TopicGlyph.tsx` | edit — wiring, glyph |
| `src/lib/metrics.ts`, `src/lib/manifest.ts`, `src/lib/format.ts` (export `isRtl`), `src/lib/head.ts` (only if `check:seo` needs it) | edit |
| `src/data/afterSchoolPrograms/charlotte-country-day.ts` | edit — three lines on morning care |
| `src/data/newContent.ts` | edit — one area entry |
| `src/locales/en.json` (Phase 1), nine others (Phase 2) | edit |
| `src/data/overlays/transportation.<lang>.json` and work files; `after-school` overlays | new / edit, Phase 2 |
| `scripts/check_transportation.mjs`, `package.json` | new / edit |
| `scripts/i18n_topics.mjs`, `i18n_fields.mjs`, `gen_data_schema.mjs`, `check_card_link.mjs`, `audit_scope.mjs`, `check_consistency.mjs`, `design_capture.mjs`, `coverage_floor.mjs`, `audit_new_content.mjs`, `check_money_render_paths.mjs`, `data_dependents.json` | edit |
| `src/data/schools.json`, `.claude/docs/transportation/**`, `.claude/docs/INDEX.md`, `src/content/transportation/**`, `.claude/docs/DATA-SCHEMA.md`, `scripts/card_link_names.json` | regenerated |
| `CLAUDE.md`, four `SKILL.md` files' notes and `build_docs.py`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html`, `.claude/docs/design-sync.md`, `.claude/plans/INDEX.md`, this plan | edit |
| Skills Guide artifact; design project *Transportation & Carpool Section*, *Home*, *As Built - Index* | republished |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean. Deleting a gap cell's `question` makes it fail (then restore).
- [ ] `npm run build` green with every chained check, `check:transportation` included. If
      `check:seo` reports a description over 160 characters, add a short form to
      `SHORT_TOPIC_NAMES` in `src/lib/head.ts`.
- [ ] `npm run i18n:report`: 0 unclassified here, every other topic's count unchanged.
- [ ] `npm run check:metrics`: nothing new against `main`. `npm run coverage:floor`: identical to
      `main` (the area is excluded).
- [ ] `npm run check:plain`: no jargon, no sentence over 30 words, target grade 8–10.
- [ ] Every figure on the page read against the record: all 41 stop times, six fares, every date.
      Every source link opened in Chrome.
- [ ] The fares match `financialAidReports.ts` ~236 char-for-char.
- [ ] Name check on every new and generated file: no student, no bus driver, no phone number in the
      data file. `src/content/transportation/` holds one document and no handbook text.
- [ ] Real Chrome (headless, never `networkidle`) at 1280 light, 1280 dark and 390, every card open:
      - After School, then Transportation & Carpool, then Summer Programs, in the page, chips and
        rail;
      - lead, four tiles, six cards; routes and Ask across the row; 12 routes with tallies 6 and 6;
      - one NOT STATED chip and one legend on each of cost and carpool, none elsewhere;
      - 12 questions; NEW flags; no Compare button; page overflow 0; print shows every card.
- [ ] The built page read against the design page, card by card.
- [ ] Providence Day and Charlotte Prep have no new section, chip or rail entry. School at a Glance
      renders as before on two schools.
- [ ] `#transportation-and-carpool/bus-routes-and-stops` opens the card; `#topic-transportation`
      lands on the section.
- [ ] `audit:mobile`, `audit:moneyrender`, `audit:daterender`, `audit:rtlpunct` at their default scope
      (they widen by themselves). `audit:daterender` will list this area's English dates until
      Phase 2, and nothing else. Log each to a file; never pipe through `tail`.
- [ ] `audit:cardlink` (opens a visible browser: warn the user first).
- [ ] `design:verify` prints ✓ for each re-captured file.

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:chrome`).
- [ ] `check:fr`, `check:bidi`, `check:fa`, `check:hi`; `check_figures.py --topic transportation` and
      `check:sepdrift` for all nine; `check:digits`; `i18n:leaks -- --lang <code>` for each. Commit
      the new work files before `check:work`, which skips untracked files.
- [ ] Browser, every card open: `es`, `hi` and `fa` at 1280; `fa` and `ar` at 390. In RTL the first
      stop sits on the right and the arrow points left; `7:45–8:00 am`, `8 am–3:10 pm` and
      `2026–27` are not reversed. If a range reverses, write it in words in that locale.
- [ ] `audit:daterender`, `audit:rtlpunct` and `audit:mobile` clean.

## Risks

| Risk | Mitigation |
|---|---|
| A handbook PDF gets ingested into the public site | Raw files sit in `_raw/`; Step 11 confirms one source document; Step 16 fixes the skill. |
| `compare.*` or the wider `stats[].value` pattern catches another topic's field | The before-and-after `i18n:report` in Step 8. |
| The overlay loader added without its hole corrupts `loaded` | `tsc -b` catches it; Step 6 names the sixteenth. |
| A bus time is mistyped | The rising-times rule, plus a full read against the record. |
| The school posts new routes before the build | Step 11 re-reads the pages; the live page wins. |
| The generator's glance tables change while it learns new shapes | Diff `DATA-SCHEMA.md`: only additions for this area. |

## Open questions

- **Carpool card length** (12 cells). Default: ship all; the card is closed on load. If the user
  finds it long, *Uber and Lyft* and *Carpools with more than one grade* go first.
- **The named contact** in Signing Up. Default: keep it, since the school prints it on the bus page
  for this purpose. If the user prefers no name, print "the Business Office" and the email.

## Implementation notes

Built 2026-12-23 on `feat/transportccd`. What differs from the plan:

- **Shared pieces.** `CellSvg`, `Figure`, `VerifyNotes` and `StatStrip` moved verbatim out of
  `SchoolGlance.tsx` into `src/components/GlancePrimitives.tsx`, and both areas import them. The
  School at a Glance HTML for Providence Day and Charlotte Prep is byte-identical to the live site.
- **The After School research record was corrected too**, not only the card: three lines said
  before-school care was not published. The card's new wording uses "a.m." and
  "p.m.", as that card already does; this area writes `7:20 am`.
- **The Compare types carry a `status`** (`yes`, `year`, `time`, `date`), so a later Compare plan
  can tell a published value from an unstated one without reading its text.
- **`$1005` displays as `$1,005`.** The data keeps the school's `$1005`; `localizeMoneyText()`
  groups every figure, and the Financial Aid & Tuition area shows the same fare the same way.
- **`check:live` fails between the phases**, on three changed After School strings per locale. It is
  the only failing build check, and Phase 2 clears it by translating them.
- **`schools.json` keeps its order.** The ingest reordered it (a diff of about 8,000 lines), so the
  old order was restored and only this area's entry was added.
- **The live pages were re-read** on 2026-12-23: every route time and every printed quote matched.
- **The NEW tag wraps the side-list entry.** `audit:newcontent` reports that "Transportation &
  Carpool" takes two lines in the side list while its NEW tag shows (30 days), then one. It is the
  longest one-line area name with a tag. Left as is: this plan adds no CSS.
- **`audit:daterender`** lists seven English dates per locale, all in this area's untranslated text,
  and **`audit:rtlpunct`** one mark, the untranslated "Research current as of …" line. Phase 2
  clears both. `audit:moneyrender` lists only a Latest News headline and preview, which are exempt.

- **Phase 2 (2026-12-24)** translated 133 strings, the chrome keys and three After School strings into
  nine locales; the build is green, `check:live` included. **One render change:** each bus stop is laid
  out right to left in fa and ar with its time isolated, because Arabic drew "am" ahead of the stop
  name. English looks the same (one extra `<bdi>` in the markup), so the design project was not
  re-captured.
- **The Phase 2 browser audits ran on the changed cards** (Country Day's Transportation & Carpool and
  its two After School cards, in every locale each audit covers), not as full sweeps. The full sweeps
  ran in Phase 1; Phase 2 only added catalog keys and changed one component that no other school
  renders. All were clean.

### Adversarial review 2026-12-24

Pass 1: 7 found, 7 confirmed, 0 rejected; 5 fixed at the developer's pick, 2 were plan step 17,
not yet run, and are done. Pass 2 (on the fixes): 1 found, 1 confirmed, 1 fixed. Pass 3 (on that
fix): 0 found. Pass 4: skipped, nothing changed after pass 3. Open: none. Fixed, not re-reviewed:
none.

- 1.1 must-fix, design project not re-captured though the docs said so: done (step 17).
- 1.2 should-fix, `design-sync.md` lacked the inventory row and capture command: done (step 17).
- 1.3 should-fix, the June 5 deadline had no school year and the closed registration was only in a
  dev note: fixed in the lead, the tile, Signing Up and the waitlist question.
- 1.4 should-fix, the aid question ignored the endowment page's partial answer: fixed, quoted.
- 1.5 minor, After School was not registered as a source the Carpool card restates: fixed.
- 1.6 minor, the Middle School front-lot rule omitted quick stops: fixed.
- 1.7 minor, an implementation note named a correction that was not made: fixed.
- 2.1 minor, the new registry entry had no command and printed an empty "Run:" heading: fixed.
