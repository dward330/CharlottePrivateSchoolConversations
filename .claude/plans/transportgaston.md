---
name: transportgaston
title: Add Gaston Day School to Transportation & Carpool (the area's sixth school), and correct its After School pickup place
status: implemented
phases: 2
created: 2026-12-26
branch: feat/transportgaston
prs: [662]
---

# Transportation & Carpool — Gaston Day School

## Goal

Gaston Day (slug `gaston-day`, preschool–grade 12, one campus in Gastonia) becomes the sixth school in
the Transportation & Carpool area. A parent sees where the buses go with a time at every stop, what a seat
costs, and how carpool and student driving work. The After School card also gains the second pickup place
the school publishes. It worked when the page shows all six cards, every figure traces to the research
record, and no other school's page changes.

## Context

- **The area has shipped five schools.** A later school needs its data file, its research record and its
  translations, and **no component or CSS change**. Read `src/data/transportation/README.md` first, then
  `src/data/transportation/charlotte-country-day.ts`, which has this layout and is the file to mirror.
- **The layout is the stop grid**, with route lines on a card under 760px. Already approved and built. The
  school publishes its stops in order, each with a time. One column order works each way with 8 columns
  (tested with `gridMinWidth` and `orderFor` from `src/data/transportationRoutes.ts`).
- **No two routes share a stop except the campus.** So the grid is mostly empty cells, in three blocks.
  That is what the data says, not a fault.
- **`npm run check:transportation` rules that shape the data:**
  - A tile whose label has the word "route" is compared with the number of route rows (6). The bus tile says
    3, so its label must not use that word, and "3" must be printed on a card.
  - `compare.busService.routes` equals the row count: 6.
  - Every tile and `compare` value appears char-for-char on a card other than Ask the School.
  - Every fare names its school year.
  - A gap is a cell in `cost` or `carpool` with its own `question`. Entry cards (`late`, `signup`) cannot
    hold one. `askQuestions()` prints gap questions first, so never repeat one in `ask.questions`.
  - Until the data file exists, the research folder alone fails the check and the build.
- **Financial Aid already prints the same four bus figures** (`src/data/financialAidReports.ts`,
  `GASTON_DAY`): $2,500, $1,630, $18 and $600. Nothing changes there.
- **Coverage: GO.** 5 of 5 content cards (the bar is 3), 4 of 4 tiles, 6 runs, 7 stops plus the campus, and
  20 of 20 times published.

## Decisions

From the user, 2026-12-26:

- **Build it** ("Yes, write the plan").
- **The After School card shows both pickup places** ("Yes, show both places"): the front carpool line (web
  page) and the Lower School playground (both 2026–27 care sheets), and tells parents to ask.

Made while planning:

- **"3 areas", not "6 routes".** The school names three routes, each with a morning and an afternoon run.
- **The Palisades stop prints 7:00 am, when the bus leaves.** The sheet also says the bus arrives there at
  6:25 am. The card's note gives both. Every other neighborhood time is a departure too.
- **This year's bus sheet beats the 2020 flyer** that the Cost page's "Bus Routes" button still opens. The
  sheet is dated 2026–27 and is the specific page. Ask the School raises the difference.
- **Column order is the record's:** longest morning run first, each route's stops side by side, so the fewest
  lines cross empty cells.
- **Stop addresses are not printed.** A stop has a name and a time, with no place for an address. The note
  points to the bus sheet, which the card cites.
- **The K–4 day ends at 3:05 pm** (the handbook's School Hours). The carpool guide's "3 p.m." pickup is raised
  in Ask the School.
- **What the PM Shuttle is stays unknown.** Print its dates and price only. Never guess that it is for athletes.
- **Leave out the text-alert number** and every phone number.
- **The late-bus card has two entries.** It is thin, but both facts are published and useful.

## Approvals needed

None. The routes layout, the cards and the icons are all approved and built.

## Source material

Written 2026-12-26, **uncommitted**, not ingested:

- `source-material/transportation/gaston-day/Gaston Day School - Transportation & Carpool - Official Site Research.md`:
  14 sources (G1–G14), the route table, stop list and column order, fares, four facts stated two ways, what was
  not found, the Held list, the Compare values and the user's decisions.
- `source-material/after-school/gaston-day/Gaston Day School - After School - Program Hours and Rates 2026.md`:
  a new `### Re-verification 2026-12-26` with both pickup places.

Raw copies are in `source-material/transportation/_raw/gaston-day/`. They are gitignored and never committed.

## Out of scope

- The record's *Held, no card yet* list: never put it in `src/data` unrendered.
- The record's LEADs (the 2024–25 bus sheet, the old admissions pages): never printed.
- The care start time in After School (3:10 on the sheets, 3:15 on the page). Noted in the record only.
- Compare rows. The four values stay in the unrendered `compare` block.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch and re-check.** Branch `feat/transportgaston` from an up-to-date `main`. Load the Claude artifacts
   tools and run `list_files` on the design project (slug `61c27c59-5840-4642-8db0-3a225d662262`; last read at
   version `1798328770-520f`). **If that fails, stop and ask the user to reconnect the Claude artifacts
   connector.** If the build day is later than 2026-12-26, open G2 and G10 again and check that they still link
   the same G1, G3, G4 and G5 files. This site answers plain requests, so `curl` works. The live page wins, and
   the record gets a dated `### Re-verification` under `## Method`.

2. **Ingest** both records with the `ingest-source-material` skill (topics `transportation` and
   `after-school`). The new note must list one source document. Read it and
   `src/content/transportation/gaston-day.json` for any student's or driver's name. Keep the
   `src/data/schools.json` diff to these topics, in the existing order.

3. **`src/data/transportation/gaston-day.ts`**, exported as `gastonDay`, registered in `PROGRAMS` in
   `src/data/transportation.ts` under `'gaston-day'`. The header names the record, what was left out and why,
   and the cards that restate its figures. `colors: { brand: '#00263f', gold: '#c8a058' }`, the pair School at a
   Glance uses. Wording below may be tightened, but add no new fact.

   **Lead.** strong: "Getting to school at Gaston Day: buses run morning and afternoon from the Palisades and
   the Sanctuary in Charlotte, Lake Wylie, Belmont and Cramerton. Every bus leaves school at 3:25 pm." muted:
   "The bus is optional and costs extra. The 2026–27 fee was due July 1, and the school’s pages do not say how
   to sign up."

   **Tiles.**

   | Value | Label | Note |
   |---|---|---|
   | `3` | areas with a bus | each with a morning and an afternoon run, and a time at every stop |
   | `$2,500` | round trip, per year | for 2026–27, the same at every stop; one way is $1,630 |
   | `3:25 pm` | when every bus leaves school | the schedule lists no later bus |
   | `7:30 am` | earliest drop-off | school starts at 8:00 am in every grade |

   **`routes`** (G1). headline: "Buses serve 3 areas, morning and afternoon: the Palisades, the Sanctuary and
   Lake Wylie, and Belmont and Cramerton. Each stop has a time."

   `stops`, in the record's *Stop list* order with the campus last: `timberlake`, `belmont-medical-plaza`,
   `cramer-mountain`, `the-sanctuary`, `river-hills` (`alsoWritten: ['River Hills']`), `publix`,
   `lake-wylie-baptist`, `gaston-day` ("Gaston Day School", `campus: true`).

   `groups`: "Morning routes" (`am`) and "Afternoon routes" (`pm`), three rows each in the sheet's order: "The
   Palisades", "The Sanctuary/Lake Wylie", "Belmont/Cramerton". **Generate the rows by a scratchpad script from
   the record's route table, never by hand.** `columns`, morning: `timberlake`, `belmont-medical-plaza`,
   `cramer-mountain`, `the-sanctuary`, `river-hills`, `publix`, `lake-wylie-baptist`, `gaston-day`. Afternoon:
   the exact reverse.

   note: "Times at a neighborhood stop are when the bus leaves it. The Palisades bus reaches its stop at 6:25 am
   and waits until 7:00 am. The school says times are approximate because of traffic, and routes can change with
   enrollment. Its bus sheet gives the address of every stop. There is no Shelby/Kings Mountain route in
   2026–27."

   verify: the sheet writes the campus as "GDS"; the row count is 6 because each named route has two runs; G10's
   button still opens the 2020 flyer.

   **`cost`** (G3). headline: "A round trip costs $2,500 for 2026–27, and one way costs $1,630. The price is the
   same at every stop."

   | Icon | Title | Value | Text |
   |---|---|---|---|
   | arrow | Round trip | `$2,500` | Morning and afternoon rides in 2026–27. |
   | arrow | One way | `$1,630` | Morning or afternoon rides in 2026–27. |
   | clock | Per trip | `$18` | The fee schedule for 2026–27 also lists a price for a single trip. |
   | clock | PM Shuttle | `$600` | August 15 through November 15 in 2026–27. |
   | clock | When it is due | `July 1` | Bus fees for 2026–27 were due July 1, 2026. |
   | people | A second child | NOT STATED | "The school lists one price and does not mention a sibling price." question: "Is there a lower bus fee for a second child?" |

   verify: G3 prints "$ 600" and "$ 18" with a space; "Per Trip Fee" is the schedule's whole wording.

   **`late`** (G1, G3). headline: "Every bus leaves school at 3:25 pm. The school also sells a PM Shuttle from
   August 15 through November 15, but its pages do not say where it goes."

   | Chip | Title | Text |
   |---|---|---|
   | when `3:25 pm` | The only bus time after school | The 2026–27 schedule lists no later bus for students who stay for sports or after-school care. |
   | word `PM SHUTTLE` | August 15 through November 15 | It costs $600 for 2026–27. The fee schedule gives its dates and price only. |

   verify: G3's one line is the only mention of the shuttle in 177 public pages and 14 documents.

   **`signup`** (G1, G3, G7, G8, G6). headline: "The school’s pages do not say how to sign up for the bus, so
   start with the Director of Campus Operations. Fees for 2026–27 were due July 1."

   | Chip | Title | Text |
   |---|---|---|
   | when `July 1` | Bus fees are due | For 2026–27. The bus is one of the school’s optional services. |
   | word `CONTACT` | Who to ask about the bus | Ben Tipton, Director of Campus Operations, btipton@gastonday.org. |
   | word `CHANGES` | Routes can change | The school may change routes and times based on enrollment. |
   | word `ON TIME` | Be ready at the stop | The driver has a schedule to keep and cannot wait for a late student. |
   | word `SEATS` | Seats are assigned | The driver or an administrator assigns each seat. Riders may not eat or drink on the bus. |
   | word `DELAYS` | When school opens late | The bus comes later by the same amount of time. With a one-hour delay, a 7:00 am pickup moves to 8:00 am. |

   Ben Tipton is staff in a work role, never a driver. Leave out the phone number and extension.

   **`carpool`** (G4, G5, G6, G9). headline: "Drop-off opens at 7:30 am and school starts at 8:00 am. Each
   division has its own carpool spot, and students in grades 10–12 may drive."

   | Icon | Title | Value | Text |
   |---|---|---|---|
   | clock | Earliest drop-off | `7:30 am` | Lower School students stay in the car until staff open the main door. |
   | clock | School starts | `8:00 am` | In every grade. |
   | clock | End of day | — | Kindergarten–grade 4 at 3:05 pm, grades 5–8 at 3:10 pm and grades 9–12 at 3:15 pm. Full-day preschool and pre-K end at 3:00 pm, and half-day at 12:15 pm. |
   | car | Lower School carpool | — | Drop off and pick up at the awning in front of the Academic Building. Stay in your car, and show your child’s name placard in the afternoon. |
   | car | Middle School carpool | — | In the morning, use the left lane from J.B. Davis Drive and stop beside the Visual and Performing Arts Center. In the afternoon, use the right lane and pick up behind the Henry Center. |
   | car | Upper School carpool | — | Drop off and pick up at the side entrance of the Visual and Performing Arts Center. |
   | people | Children in more than one division | — | In the morning, drop everyone off at the youngest child’s spot. In the afternoon, pick each child up at the spot for their own grade. |
   | clock | Early pickup ends | `2:00 pm` | After this time, Lower School students leave only through the regular carpool line. |
   | clock | Staying after school | — | Lower School students still on campus after 3:05 pm, and Middle School students after 3:15 pm, go to after-school care. Upper School students may stay until 5:30 pm, but they are not supervised. |
   | car | Student drivers | — | Licensed students in grades 10–12 may drive. They register with the Dean of Students and get a numbered space. A ninth grader who can drive needs special permission. |
   | parking | Student parking fee | NOT STATED | "The handbook says each driver gets a numbered space. It does not mention a fee." question: "Does a student parking space cost anything?" |
   | car | On campus | — | The speed limit is 10 mph, and cell phone use is not allowed during carpool. |

   verify: G4 and G6 disagree on staff help and on 3:00 against 3:05, and Ask the School carries both; G4 and G6
   describe the way in to the Lower School line differently (J.B. Davis Drive or the middle gate), and G4 says
   both work.

   **`ask`**. headline: "Good questions to bring to a tour or an admissions call." asOf: "December 26, 2026", or
   Step 1's date. The two gap questions come first by themselves. Then:

   1. How do we sign up for the bus? Is there a deadline, or a waitlist when a bus is full?
   2. Where does the PM Shuttle go, when does it leave and who may ride it?
   3. Is there a way home for students who stay for sports or after-school care? The schedule lists no bus after
      3:25 pm.
   4. Do buses still go to Rock Hill, Mt. Holly or Steele Creek? The “Bus Routes” link on your Cost & Financial
      Aid page shows them, but this year’s bus sheet does not.
   5. Which grades may ride the bus, and is there a youngest age?
   6. Do the buses run early on noon-dismissal days?
   7. Where do buses load and unload, and who walks younger children to them?
   8. How do families find out that a bus is running late?
   9. Can financial aid help with bus fees?
   10. Will staff help my Lower School child out of the car? The carpool guide says staff are “happy to assist with
       opening doors.” The handbook says to be ready to do it “without assistance from GDS staff.”
   11. When should we join the Lower School pickup line? The carpool guide says pickup is at 3 pm, and the handbook
       says the K–4 day ends at 3:05 pm.
   12. Where do we pick up from after-school care? Your website says the carpool line at the front of the school,
       and this year’s care sheets say the Lower School playground.

   **`compare`** (unrendered): `busService` `{ status: 'yes', routes: 6 }`; `roundTripFare` `year`, low
   `{ amount: '$2,500' }` with no `zone` and no `high`, `2026–27`; `lateBus` `notStated`; `deadline` `notStated`.

   **Sources.** Each card cites only its own G-pages, labelled `gastonday.org — …`. The handbook label says it is
   the school's public Google Doc.

4. **After School, `src/data/afterSchoolPrograms/gaston-day.ts`**, `coverage` only.
   - `facts`, "Late pickup": replace "Pickup is from the front carpool line." with "The school’s website says to
     pick up from the front carpool line, but both of its 2026–27 care sheets say the Lower School playground. Ask
     which one to use."
   - `sources`: add G13 and G14 at the **end** of the list.
   - Nothing else on the page names a pickup place (grepped 2026-12-26). Grep again after the edit.

5. **Dependents, `scripts/data_dependents.json`.** Add Gaston Day beside the other schools: in `transportation`,
   the hidden-costs bus line ($2,500, $1,630, $18, and the PM shuttle $600, 2026–27) and the After School line (the
   two pickup places); in `financial-aid-tuition`, the line for `src/data/transportation/<slug>.ts`, with the same
   four figures. Run `npm run test:dependents`.

6. **NEW flag, `src/data/newContent.ts`**, in the Transportation & Carpool block:
   `{ kind: 'area', school: 'gaston-day', area: 'transportation', addedOn: '<merge day, UTC>' }`.

7. **Docs, same PR.** Each names the area's schools today.
   - `src/data/transportation/README.md`: Gaston Day sixth; add it beside Country Day in the shapes table; add its
     bus fares and pickup places to the "must match" rule.
   - The `PROGRAMS` comment in `src/data/transportation.ts`.
   - `.claude/skills/transportation-and-carpool/SKILL.md`: a *What the sixth build settled* list after the fifth's:
     - a WordPress school site lists every page and upload (`/wp-json/wp/v2/pages` and `/media`), so search them all;
     - an upload no live page links to is a LEAD, however current its name looks;
     - when a stop has an arrival and a departure, the row takes the departure and the note gives the wait;
     - when routes share no stop, keep each route's columns side by side, longest run first.
   - `CLAUDE.md`, *Transportation & Carpool research area*: Gaston Day the sixth school.
   - `.claude/SKILLS.md` (~line 922, and its "updated" line) and `.claude/docs/skills-guide.html` (~line 253).
     Republish the guide to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>.
   - `npm run schema`.

8. **Verify** (below), then **re-capture the design project** per `.claude/docs/design-sync.md`:
   `Transportation & Carpool Section` (its recorded command, still Country Day, so expect no change in content) and
   `Home` (Gaston Day gains an area). `publish_files` (`patch`), `read_file`, then `npm run design:verify` on each.
   No new page: the stop grid is already on the section page. Update `design-sync.md` (the "Held by" counts and the
   log).

9. **Commit** with explicit paths, both research records included. Push, and compare `git rev-parse HEAD` with
   `git ls-remote origin feat/transportgaston`. Set the INDEX row to `English shipped`. The report repeats: found
   with no place in the design (the Held list); marked NOT STATED (a sibling fare, a student parking fee); design
   proposals (none); the routes layout (stop grid from 760px, route lines below).

**→ STOP. `/implement` ends its turn here and waits for the user's review of the rendered English.** Nothing below
runs until they confirm the wording. For every bug that review finds, check whether `DATA-SCHEMA.md` needs a rule for
it (through `gen_data_schema.mjs`), and say so either way.

### Phase 2 — Every other locale

1. **No chrome work.** No key is added.
2. **Prose**, for each `PROSE_TRANSLATED` locale (`es bn ht te fr fa it hi ar`): `transportation`, plus the changed
   unit of `after-school`. Splice with `node scripts/i18n_splice_work.mjs --lang <L> --topic <topic>`, translate only
   the blank units, then rebuild each overlay. Never re-extract a real work file. Method:
   `.claude/docs/prose-translation-architecture.md` and `src/data/overlays/NOTES.md`.
   - Key the map by English text. Reuse the five shipped schools' wording for the same term.
   - Keep names as published: every stop, the three route names, J.B. Davis Drive, Henry Center, PM Shuttle.
   - Digits stay char-for-char. Only am/pm changes, in the form the shipped schools use. Dates and word chips
     translate.
3. **Checks and browser passes** (below). Then the PR with `--body-file`, re-date the NEW entry to the merge day in
   UTC, `gh pr merge --squash --delete-branch`, check out `main`, pull, and flip the INDEX row to `Implemented` with
   the PR link. **Do not deploy.** Say it is merged and ready to deploy, and stop.

## Files touched

| File | Change |
|---|---|
| `source-material/transportation/gaston-day/…Official Site Research.md` | written at planning; committed here |
| `source-material/after-school/gaston-day/…Program Hours and Rates 2026.md` | dated entry written at planning; committed here |
| `src/data/transportation/gaston-day.ts` | new |
| `src/data/transportation.ts`, `src/data/transportation/README.md` | edit — registration, comment, school list |
| `src/data/afterSchoolPrograms/gaston-day.ts` | edit — one fact, two sources |
| `src/data/newContent.ts`, `scripts/data_dependents.json` | edit |
| `src/data/schools.json`, `src/content/**`, `.claude/docs/**` notes, `DATA-SCHEMA.md` | generated |
| `CLAUDE.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html`, `.claude/docs/design-sync.md`, the skill's `SKILL.md` | edit |
| `src/data/overlays/{transportation,after-school}.<lang>.json` and work files | Phase 2 |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean.
- [ ] `npm run check:transportation` — 6 schools; its last lines give Gaston Day "stop grid from 760px".
- [ ] `npm run build` — every step passes except `check:live`, which stops on the reworded After School fact until
      Phase 2. Run the steps after it on their own.
- [ ] **Stops and times, by script, both ways**: the 6 rows on the *rendered* page against the record's route table.
      Expect 20 times, 7 stops and the campus, in the record's order, with the square on Gaston Day School only. Do
      it for the grid and for the lines, and compare the two.
- [ ] **Every other figure**: each `$` amount, time and date in the data file appears in the record (after
      `7:30 a.m.` → `7:30 am` and `$ 600` → `$600`). List anything unmatched and explain it.
- [ ] The picker lists each of the 7 stops once and never Gaston Day School. A pick survives narrowing the window.
- [ ] The tiles agree with the cards. The two gap questions appear once each, first in Ask the School.
- [ ] The four bus figures match Financial Aid char-for-char. The After School fact and question 12 name the same two
      places.
- [ ] Every source link opened in Chrome.
- [ ] `npm run check:schema`, `check:cardlink`, `check:newcontent` and `npm run check:consistency -- --report` — no new
      Gaston Day conflict.
- [ ] `node scripts/check_plain_language.mjs --report` — nothing new from the changed files. The two quotes in question 10
      are kept on purpose (two pages disagree): `// plain-ok: quoted` if the hook flags them.
- [ ] No student or bus driver named, and no phone number, in the record, data file, note or content chunk.
- [ ] Real Chrome, every card open: 1280 light, 1280 dark, 390. The long names ("Cramer Mountain Country Club", "River
      Hills Community Church") wrap cleanly in the grid's headers. Country Day's section is unchanged. Read the built
      section against the design page, card by card.
- [ ] `npm run build && npx vite preview`, then `audit:mobile`, `audit:moneyrender`, `audit:daterender` and
      `audit:cardlink` at their default scope. Log each to a file, never through `tail`. Run `npm run audit:scope`
      first: if `newContent.ts` alone forces the full sweep, scope from a scratch copy without that change, as
      `transportpd` and `transportcatholic` did. `audit:daterender` fails on untranslated dates until Phase 2.
      `audit:cardlink` opens Chrome windows, so warn the user.

### Phase 2 — Locales

- [ ] `npm run build` — passes end to end, `check:live`, `check:runtime`, `check:chrome` and `check:dates` included.
- [ ] `check_figures.py` for both topics, `npm run check:sepdrift -- --lang <code>`, `npm run check:digits`,
      `npm run i18n:leaks -- --lang <code>`.
- [ ] `audit:moneyrender`, `audit:daterender`, `audit:rtlpunct` and `audit:mobile`, default scope.
- [ ] Real Chrome in `es` and `hi`, and in `fa` and `ar` for the routes card: the grid runs right to left and
      "J.B. Davis Drive" keeps its periods on the correct side.

## Risks

| Risk | Mitigation |
|---|---|
| A stop or time is wrong, which no build check can see | Rows generated by script, then the rendered page compared with the record by script, both ways |
| The page seems to say what the PM Shuttle is for | Print its dates and price only; Ask the School carries the rest |
| A mostly empty grid reads badly at 760–900px | Look at it in Chrome. If it does, report it with a screenshot: a new layout is a design proposal, never a quiet fix |

## Open questions

**Both settled at the English review (user, 2026-12-26: "go with your recommendation").** The card gives both billing
answers and tells parents to ask. The $130 is not printed as a price, because the sheet contradicts its own daily
rate, and the checklist asks about it. The After School record has the quotes.

1. **Billing.** The card says the Finance Office bills care monthly, as the web page does. Both 2026–27 care sheets
   say families sign up weekly and pay in Popsicle.
2. **Five drop-in days.** The Lower School sheet says a full week of drop-in costs $130, but its own $30 a day makes
   $150, which is what the card's daily rate gives.

## Implementation notes

Built 2026-12-26, in the planning window rather than a new one.

**Wording that differs from Step 3**

- Lead and tile: "the afternoon buses leave school at 3:25 pm", not "every bus leaves". The school also sells a
  PM Shuttle and does not say when it leaves.
- Fare tile: "round-trip bus fee … one price for every stop". The fee schedule does not say "per year".
- The question about staff help says "in the morning": in the afternoon the guide has parents load their own child.
- `carpool` cites G4, G6 and G5. G9 (student lots P2 and P3) is not cited, because the card names no lot.
  `signup` does not cite G6, because G1, G3, G7 and G8 hold every fact on it.

**Other notes**

- The README gained a rule for a stop with a published arrival and departure.
- `newContent.ts` alone forces a full audit sweep, so the audits were scoped from a scratch worktree without it.
- `npm run build` stops at `check:live` in Phase 1 on the reworded After School strings, as planned.

### Adversarial review 2026-12-26

**Pass 1** (at `d3d81705`): 8 found, 8 confirmed, 0 rejected, 8 fixed, 0 declined.

| # | Severity | Finding | Outcome |
|---|---|---|---|
| R1 | must-fix | The Carpool headline gave each division its own spot; Middle and Upper School share one in the morning | fixed |
| R2 | must-fix | After School said no early-dismissal policy is published; the Lower School care sheet has one. Outside the plan's scope | fixed, picked by the user |
| R3 | should-fix | "Leave only through the regular carpool line" was wrong for bus riders | fixed |
| R4 | should-fix | "Go to after-school care" left out the fee | fixed |
| R5 | should-fix | "The only time on the afternoon schedule" was untrue | fixed |
| R6 | should-fix | The park-and-walk option was missing from the card and the record | fixed |
| R7 | should-fix | Two lines described the fee schedule instead of the fact | fixed |
| R8 | minor | The plan had no implementation notes | fixed |

**Pass 2** (on `67825cf6..f8f4a240`): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.

| # | Severity | Finding | Outcome |
|---|---|---|---|
| 1 | should-fix | "Only through the regular carpool line" left out parking and meeting a child on the sidewalk | fixed |
| 2 | minor | "One ride in 2026–27" could read as one ride for the year | fixed |

**Pass 3** (on `f8f4a240..3a3a000c`): 0 found. **Pass 4** (on `3a3a000c..07efa8cc`, the change below): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined.

| # | severity | finding | outcome |
|---|---|---|---|
| 1 | must-fix | The Compare after-care note still said "The school bills monthly" as fact | fixed (outside the plan's scope; user picked it) |
| 2 | should-fix | The Cost Planner shows $150 for five drop-in days; the question gave only $130, and the verify note was wrong | fixed |
| 3 | minor | The Phase 2 list left out the changed cost `verify` note | fixed |

**Pass 5** (on `07efa8cc..1e9d29a1`, the pass 4 fixes): 0 found. The user asked for it on 2026-12-26 as a one-off past
the four-pass cap; the standing rule is unchanged. Nothing is left un-reviewed or open.

**After pass 3,** at the English review, the user had the After School card give both billing answers and ask about
the $130 drop-in week (see *Open questions*).

**For Phase 2:** several `after-school` units changed or are new, not one: the basis note, the late-pickup and
Registration facts, the noon-dismissal flag, the cost card's `verify` note, the billing watch-out and three checklist questions. One
`metric-values` unit changed too: Gaston Day's note on the `aftercare-cost` Compare row.

### Phase 2 — Every other locale (2026-12-27)

- 91 strings in each of the nine prose locales: 81 in this area, nine in After School and one Compare note. No chrome key was
  added and no existing translation changed. The record is in `src/data/overlays/NOTES.md`.
- `check:live` and the full build pass again. `audit:daterender` (all nine), `audit:moneyrender`, `audit:rtlpunct` and
  `audit:mobile` pass at the plan's scope, from a scratch worktree without the `newContent.ts` change. The routes card has the
  same 22 times in the same order in all ten languages.
- **Two wordings changed after looking at the page:** "10 mph" drew as "mph 10" in fa and ar, and "Belmont/Cramerton" split
  inside a word in bn, te, hi, fa and ar. Both were fixed in the translations. No code changed.
- The NEW entry is dated 2026-12-27, the merge day in UTC.
