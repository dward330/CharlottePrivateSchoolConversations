---
name: transportcatholic
title: Add Charlotte Catholic to Transportation & Carpool (the area's fifth school), and its bus fare to Financial Aid
status: english-done
phases: 2
created: 2026-12-26
branch: feat/transportcatholic
prs: []
---

# Transportation & Carpool — Charlotte Catholic High School

## Goal

Charlotte Catholic (slug `charlotte-catholic`, grades 9–12, one campus) becomes the fifth school in
the Transportation & Carpool area. A parent sees all nine buses that carry students to and from school with a time
at every stop, what a seat costs, how to register, and how carpool and student parking work. The
bus fare also joins the school's Financial Aid card. It worked when the page shows all six cards,
every figure traces to the research record, and no other school's page changes.

## Context

- **The area has shipped four schools**: Country Day (`transportccd`), Cannon (`transportcannon`),
  Providence Day (`transportpd`) and Charlotte Latin (`transportlatin`). A later school needs its data
  file, its research record and its translations, and **no component or CSS change**. Read
  `src/data/transportation/README.md` first, then `src/data/transportation/charlotte-country-day.ts`,
  the only shipped school with this layout and the file to mirror.
- **The layout is route lines at every width**, already approved and built. The school publishes stops
  in order with times, so its data goes in `routes.groups` and `routes.stops`. A single column order
  exists each way, but it needs 18 columns in the morning and 19 in the afternoon, and the stop grid
  holds 10 (`MAX_COLUMNS` in `src/data/transportationRoutes.ts`). Splitting by MACS's own areas does
  not help: Far South alone needs 11. The longest run has 5 stops, which draws across.
- **MACS runs the buses.** Mecklenburg Area Catholic Schools operates them, and the school's own
  Transportation page sends families there, so discovermacs.org counts as an official source here.
- **One bus carries several schools.** Each run is cut at Charlotte Catholic: the morning up to it,
  the afternoon from it.
- **`npm run check:transportation` rules that shape the data:**
  - `columns` must be typed, because an order exists. `null` fails.
  - A tile whose label has the word "route" is compared with the number of route rows (18). The bus
    tile says 9, so its label must not use that word, and "9 buses" must be printed on a card.
  - `compare.busService.routes` equals the row count: 18.
  - Every tile and `compare` value appears char-for-char on a card other than Ask the School.
  - Every fare names its school year.
  - A gap is a cell in `cost` or `carpool` with its own `question`. Entry cards (`late`, `signup`)
    cannot hold one. `askQuestions()` prints gap questions first, so never repeat one in
    `ask.questions`.
- **No other Charlotte Catholic card states a bus time, bell time or bus fare today** (grepped).
- **Coverage: GO.** 5 of 5 content cards (the bar is 3), 4 of 4 tiles, 18 runs, 18 stops plus the
  campus, and 63 of 63 times published.

## Decisions

From the user, 2026-12-26:

- **Show all 9 buses that carry students to and from school**, Buses 9 and A-16 included, though MACS heads those two
  "Holy Trinity" only. Ask the School asks whether Charlotte Catholic students may ride them.
- **Add the bus fare to the Financial Aid card** "What Else a Family Pays" in this plan.
- **A new design was allowed if the data needed one.** It did not, so there is no proposal page.

Made while planning:

- **Two groups, Morning and Afternoon**, not one per MACS area. The picker already finds a stop.
- **Holy Trinity is an ordinary stop** (Bus 8-A, afternoon only), never a campus. It is another school.
- **Two misprints are corrected** ("Arborteum", "Balllantyne Country Club"), because the same bus's
  afternoon column spells each name right. A `verify` note says so.
- **Fares keep their cents** (`$2,146.00`), as the MACS form prints them.
- **The late fee amount is the one NOT STATED cell.** The late bus is a question, because entry cards
  cannot hold a gap.
- **Freshman parking, the early-dismissal note and the left lane at dismissal are stated two ways.**
  The cards print none of them. Ask the School raises each.
- **The two businesses the school names as off limits are not named.** "Neighboring businesses" is
  enough.
- **The Financial Aid line goes last in its list,** so no other item's overlay path moves. The card's
  first-year total ($23,827) leaves the bus out, so the sentence that lists what it leaves out gains
  "the bus". The total does not change.

## Approvals needed

None. The layout is approved and built, and the user approved the Financial Aid line. A new card, icon
or layout would be a proposal page in the design project and a stop.

## Source material

- `source-material/transportation/charlotte-catholic/Charlotte Catholic - Transportation & Carpool - Official Site Research.md`
  — written, re-verified and updated with the user's decisions on 2026-12-26, **uncommitted**. H1–H11
  and M1–M5 below are its source IDs, and URLs come from its sources table. `/implement` commits and
  ingests it.
- `source-material/transportation/_raw/charlotte-catholic/`: gitignored PDFs. Never commit, ingest or
  move them into the school's folder.

## Out of scope

- Compare rows, and any other school's page.
- Settling a contradiction between the school's own pages.
- What the record marks **Held**: the athletics travel policy, the $5.00 driver form, other MACS
  schools' shuttle and activity fares, the bus conduct list. Also visitor parking and parking fines.
- Any other change to Financial Aid.

## Steps

### Phase 1 — English

1. **Branch and re-check.** Branch `feat/transportcatholic` from an up-to-date `main`. Load the Claude
   artifacts tools and run `list_files` on the design project (slug
   `61c27c59-5840-4642-8db0-3a225d662262`; last read at version `1798254955-4a2b`). **If that fails,
   stop and ask the user to reconnect the Claude artifacts connector.** If the build day is later than
   2026-12-26, re-open H1, H2, H7 and M1 in Claude in Chrome (a scripted fetch gets a 403) and check
   that M1 still links the same M2 and M3 PDFs. Add a dated `### Re-verification` under `## Method`.
   The live page wins. The site has rate-limited bulk reads (HTTP 429), so open pages one at a time.

2. **Ingest** the record with the `ingest-source-material` skill. The generated note must list one
   source document. Read it and `src/content/transportation/charlotte-catholic.json` for any student's
   or driver's name. Keep the `src/data/schools.json` diff to this topic.

3. **`src/data/transportation/charlotte-catholic.ts`**, exported as `charlotteCatholic`, registered in
   `PROGRAMS` in `src/data/transportation.ts` under `'charlotte-catholic'`. The header names the record,
   what was left out and why, and the Financial Aid line that restates the fares.
   `colors: { brand: '#3a759e', gold: '#d7102a' }`, the pair its Learning Support and School at a Glance
   use. Wording below may be tightened, but add no new fact.

   **Lead.** strong: "Getting to school at Charlotte Catholic: nine buses stop at the school each morning
   and afternoon, from Ballantyne, Matthews, Dilworth and east Charlotte. Students with a driver’s license
   can buy a parking pass." muted: "Mecklenburg Area Catholic Schools (MACS) runs the buses, and families
   register in its portal. For 2026–27, registration opened April 15, and a late fee applied after
   May 15."

   **Tiles.**

   | Value | Label | Note |
   |---|---|---|
   | `9` | buses stop at the school | each with a morning and an afternoon run, and a time at every stop |
   | `$2,146.00` | two-way bus rider | per child for 2026–27, plus a $75 registration fee |
   | `3:25 pm` | when most buses leave school | 7 of the 9; the other two leave at 3:00 pm |
   | `$90` | student parking pass | for 2026–27; seniors buy first |

   **`routes`** (M2, M1, M3, H1). headline: "9 buses stop at Charlotte Catholic, with a time at every
   stop. Seven leave school at 3:25 pm and two at 3:00 pm."

   `stops`: the record's *Stop list*, once each, alphabetical, with the campus last
   (`charlotte-catholic`, "Charlotte Catholic", `campus: true`). The ids are those in the record's
   *Column order* section. No `alsoWritten` is needed.

   `groups`: "Morning routes" (`am`) and "Afternoon routes" (`pm`), nine rows each in the record's order:
   Bus 21, Bus 9, Bus 11, Bus 5, Bus A-15, Bus A-16, Bus 8-A, Bus 10, Bus 3. `columns` is the record's
   *Column order* for each direction. **Generate the rows by a scratchpad script from the record's two
   route tables, never by hand**: each stop cell splits on " → ", and each part is a name followed by
   its time. Use only the "Stops in order" column.

   note: "Many of these buses also serve Holy Trinity and other MACS schools, so this shows only the part
   of each run a Charlotte Catholic student rides. MACS made this schedule in March 2026. It says stops
   can change once it knows who is riding."

   verify: the two misprints; the sheet lists 16 buses and nine carry students between home and this
   school (Bus 8-B stops here on its way to and from St. Gabriel, so it is not counted); Buses 9 and
   A-16 are headed "Holy Trinity" only and are shown by the user's decision of 2026-12-26; no page gives
   an address for any stop.

   **`cost`** (M3, H8). headline: "A two-way seat is $2,146.00 per child for 2026–27. The short ride from
   Harris YMCA costs less."

   | Icon | Title | Value | Text |
   |---|---|---|---|
   | bolt | Two-way rider | `$2,146.00` | Morning and afternoon rides for one child in 2026–27. |
   | arrow | One-way rider | `$1,452.00` | Morning or afternoon rides for one child in 2026–27. |
   | pin | Harris YMCA, two-way | `$823.00` | Both rides between Harris YMCA and school in 2026–27. |
   | pin | Harris YMCA, one-way | `$485.00` | Morning or afternoon only, in 2026–27. |
   | people | Registration fee | `$75` | For each one-way or two-way rider in 2026–27, on top of the fare. It is not refunded. |
   | clock | Late registration fee | NOT STATED | "The form charges a late fee after May 15, 2026, but does not say how much." question: "How much is the late fee for registering for the bus after the deadline?" |
   | people | More than one child | — | Fares are per child. The form lists no lower price for a second child. |
   | bolt | How it is billed | — | The bus is a separate line on the tuition statement and is drafted with tuition. Families who register after billing starts in June pay the balance due before school starts. |
   | people | Tuition assistance | — | Tuition assistance does not cover bus fees. |

   M3 prints the $75 for "One Way Riders, Two Way Riders" and does not say whether that covers the Harris
   YMCA rows, so the card does not say either way, and Ask the School raises it.

   **`late`** (M2, M3). headline: "Bus 8-A makes a short run between Harris YMCA and school each morning
   and afternoon. The school does not list a late bus for its own students."

   | Chip | Title | Text |
   |---|---|---|
   | when `6:50 am` | Harris YMCA to school | Bus 8-A stops at Harris YMCA and reaches school at 7:05 am. |
   | when `3:00 pm` | School to Harris YMCA | Bus 8-A leaves school and reaches Harris YMCA at 3:07 pm. |

   verify: the only activity bus on the MACS form is for Holy Trinity, 5 p.m. and 7:30 p.m., $366.00.

   **`signup`** (M1, M3). headline: "Families register in the MACS portal. For 2026–27, registration
   opened April 15, and a late fee applied after May 15."

   | Chip | Title | Text |
   |---|---|---|
   | when `April 15` | Registration opens | For 2026–27, current students could register in the MACS portal from April 15, 2026. |
   | when `May 15` | Last day before the late fee | Families who registered after May 15, 2026, owed a late fee for 2026–27. |
   | when `August 10` | Bus passes are mailed | The mailing date for 2026–27 passes was August 10, 2026. Students need a pass to board. |
   | word `SEATS` | A seat is not guaranteed | Being enrolled at a MACS school does not guarantee a seat on a bus. |
   | word `ASSIGNED` | One bus and one seat | Each student is assigned a morning bus, an afternoon bus and a seat. Students may not ride home with a friend. |
   | word `RULES` | Sign the bus rules | A signed copy of the bus rules goes back with the registration form. |
   | word `AT THE STOP` | No one from MACS is at the stop | MACS does not supervise students at the pickup and drop-off points. |

   M3 was made in March and says passes "will be mailed on August 10, 2026", so never write that they
   were mailed or arrived.

   **`carpool`** (H1, H2, H3, H5, H6, H7, H9, H10). headline: "The first bell rings at 7:35 am and the day
   ends at 2:35 pm. A student parking pass is $90 for 2026–27."

   | Icon | Title | Value | Text |
   |---|---|---|---|
   | clock | First bell | `7:35 am` | Homeroom begins at 7:40 am, and students are marked late after that. |
   | clock | End of day | `2:35 pm` | On half days, school ends at 12:00 pm. |
   | clock | Early arrival | `7:00 am` | The cafeteria serves breakfast and the Student Center opens at this time. Security is on campus from 5:30 am. |
   | clock | After school | `4:00 pm` | The Student Center stays open until this time on Monday, Wednesday, Thursday and Friday. |
   | car | Morning drop-off | — | Cars enter from Pineville-Matthews Road and form two lines. Students get out near the chapel and main entrance. |
   | car | Afternoon pickup | — | Cars line up only along the right side of the front driveway. They leave behind the stadium, onto Walsh Avenue. |
   | car | Where not to drop off | — | Use only the carpool lines. The school asks families not to use the parking deck or neighboring businesses. |
   | parking | Student parking pass | `$90` | For 2026–27. Seniors buy first, then juniors, then sophomores, while spots last. |
   | parking | Who can buy a pass | — | A student needs a valid driver’s license. A learner’s permit is not enough. |
   | parking | Parking Deck B | — | Students assigned to Deck B enter and leave from Walsh Avenue, and must turn left on the way out. |
   | parking | Little Avenue | — | In November 2026, the school warned that police are ticketing cars parked in restricted areas there. |

   verify: H1 says passes are sold "in August", but H5, the 2026–27 application, gives May 29 and July
   dates; H5's page 1 strikes through its May steps and page 2 prints them plain, so no sale date is
   printed; the H3 map was made in March 2023 and is still the one H2 links to.

   **`ask`**. headline: the line the other schools use, "Good questions to bring to a tour or an admissions
   call." asOf: "December 26, 2026", or Step 1's date. The late-fee question comes first by itself. Then:

   1. Is there a late or activity bus for Charlotte Catholic athletes? The form lists one only for Holy
      Trinity.
   2. May our student ride Bus 9 or Bus A-16? Both stop at Charlotte Catholic, but the schedule lists
      them under Holy Trinity.
   3. School ends at 2:35 pm and most buses leave at 3:25 pm. Where do riders wait, and where do they go
      on Tuesdays, when the Student Center has no after-school hours?
   4. When can a new family register for the bus? The April 15 opening was for current students.
   5. Are the bus times from the March 2026 schedule still right?
   6. Where exactly does the bus stop at each place?
   7. What time do the buses run on early-dismissal days?
   8. How do families find out that a bus is late, or that weather has changed the schedule?
   9. Is there a waiting list when a bus is full?
   10. Does the $75 registration fee also apply to the Harris YMCA ride?
   11. Can a freshman get a parking spot? The Transportation page says freshmen “may apply,” but the
       parking application lists only seniors, juniors and sophomores.
   12. Which lane should we leave open at dismissal? The Transportation page says the left lane is “for
       buses,” but the traffic map says it is “for leaving.”
   13. Is a note for an early pickup due by 8:00 am, as the Daily Schedule page says, or by 9:00 am, as
       the handbook says?

   **`compare`** (unrendered): `busService` `{ status: 'yes', routes: 18 }` (rows, the same basis as
   Country Day's 12); `roundTripFare` `year`, low `{ amount: '$823.00', zone: 'CCHS Harris YMCA' }`,
   high `{ amount: '$2,146.00', zone: 'Two-Way Rider' }`, `2026–27`; `lateBus` `notStated`; `deadline`
   `{ status: 'date', date: 'May 15', schoolYear: '2026–27' }`.

4. **Financial Aid, `src/data/financialAidReports.ts`**, `CHARLOTTE_CATHOLIC`, section `fa-beyond` only.
   - Add as the **last** item of `components`:
     `{ label: 'Bus service — $2,146.00 two-way or $1,452.00 one-way per child, plus a $75 registration fee (2026–27)', status: 'priced' }`.
   - `componentsAside`: "before the FACTS plan fee, books, activities or athletics" → "before the FACTS
     plan fee, the bus, books, activities or athletics". The total stays **$23,827**.
   - `source`: add the M3 PDF link, "2026–27 bus registration form", retrieved 26 Dec 2026. `meta`: add
     "bus fares 26 Dec 2026".
   - The card's title is "Published fees" and it prints no priced or unpriced count, so nothing else
     moves. Confirm with a grep.
   - In `source-material/financial-aid-tuition/charlotte-catholic/Charlotte Catholic - Financial Aid & Tuition - Schedule and Aid Programs 2026-2027.md`,
     add `### Re-verification 2026-12-26 (plan transportcatholic)` under `## Method` with the fares, the
     $75 fee and M3's URL. Re-ingest that topic, and keep the `schools.json` order as it was.

5. **Dependents, `scripts/data_dependents.json`.** Add Charlotte Catholic beside the other schools in the
   two entries that hold bus fares: `transportation` (its review line for the hidden-costs bus line) and
   `financial-aid-tuition` (its review line for `src/data/transportation/<slug>.ts`): $2,146.00,
   $1,452.00 and the $75 registration fee, 2026–27. Run `npm run test:dependents`.

6. **NEW flag, `src/data/newContent.ts`**, in the Transportation & Carpool block:
   `{ kind: 'area', school: 'charlotte-catholic', area: 'transportation', addedOn: '<merge day, UTC>' }`.

7. **Docs, same PR.** Each names the area's schools today.
   - `src/data/transportation/README.md`: Charlotte Catholic fifth; the first to draw route lines at
     every width; add it beside Country Day in the shapes table.
   - The `PROGRAMS` comment in `src/data/transportation.ts`.
   - `scripts/gen_data_schema.mjs` (~1224–1230, the stop grid rule): one sentence, that a bus shared with
     other schools is cut at this school's campus, and its other stops are left out. Then
     `npm run schema`.
   - `.claude/skills/transportation-and-carpool/SKILL.md`: a *What the fifth build settled* list after the
     fourth's: cut a shared bus at this school's campus, and treat another school on the run as an
     ordinary stop; a school system's own transportation page is official when the school's page sends
     families to it; when the school counts buses and each has two runs, the tile says "buses", never
     "routes"; this site rate-limits bulk reads.
   - `CLAUDE.md`, *Transportation & Carpool research area*: Charlotte Catholic the fifth school.
   - `.claude/SKILLS.md` (~line 922) and `.claude/docs/skills-guide.html` (~line 253). Republish the guide
     to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>.

8. **Verify** (below), then **re-capture the design project** per `.claude/docs/design-sync.md`:
   `Transportation & Carpool Section` (its recorded command, still Country Day, so expect no change in
   content) and `Home` (Charlotte Catholic gains an area). `publish_files` (`patch`), `read_file`, then
   `npm run design:verify` on each. No new page: route lines are already on the section page, and the
   project has no Charlotte Catholic school page. Update `design-sync.md` (the "Held by" counts and the
   log).

9. **Commit** with explicit paths, the research record included. Push, and compare
   `git rev-parse HEAD` with `git ls-remote origin feat/transportcatholic`. Set the INDEX row to
   `English shipped`. The report repeats: found with no place in the design (the Held list); marked NOT
   STATED (the late fee amount); design proposals (none); the routes layout (route lines at every width,
   18 and 19 columns against a limit of 10).

**→ STOP. `/implement` ends its turn here and waits for the user's review of the rendered English.**
Nothing below runs until they confirm the wording. For every bug that review finds, check whether
`DATA-SCHEMA.md` needs a rule for it (through `gen_data_schema.mjs`), and say so either way.

### Phase 2 — Every other locale

1. **Chrome:** four keys, `transportation.routesScroll_one` / `_other` and `routesScrollPick_one` / `_other`, in the
   nine catalogs besides `en.json` (added after the English build, for the scrolling route list). Use each
   locale's own plural forms, and match its wording for `glance.entriesScroll`, `transportation.routes` and `transportation.stopTally`.
2. **Prose**, for each `PROSE_TRANSLATED` locale (`es bn ht te fr fa it hi ar`), by stamp from a fresh
   extract: `transportation`, plus the changed units of `financial-aid-report`. Method:
   `.claude/docs/prose-translation-architecture.md` and `src/data/overlays/NOTES.md`.
   - Key the map by English text. Reuse the four shipped schools' wording for the same term.
   - Keep names as published: every stop, MACS, Student Center, Walsh Avenue, Pineville-Matthews Road,
     Little Avenue, Deck B.
   - Digits stay char-for-char, cents included. Only am/pm changes, in the form the shipped schools use.
     Dates and word chips translate.
3. **Checks and browser passes** (below). Then the PR with `--body-file`, re-date the NEW entry to the
   merge day in UTC, `gh pr merge --squash --delete-branch`, check out `main`, pull, and flip the INDEX
   row to `Implemented` with the PR link. **Do not deploy.** Say it is merged and ready to deploy, and
   stop.

## Files touched

| File | Change |
|---|---|
| `source-material/transportation/charlotte-catholic/…Official Site Research.md` | written at planning; committed here |
| `source-material/financial-aid-tuition/charlotte-catholic/…2026-2027.md` | edit — dated re-verification |
| `src/data/transportation/charlotte-catholic.ts` | new |
| `src/data/transportation.ts`, `src/data/transportation/README.md` | edit — registration, comment, school list |
| `src/data/financialAidReports.ts` | edit — one component, one sentence, source, meta |
| `src/data/newContent.ts`, `scripts/data_dependents.json`, `scripts/gen_data_schema.mjs` | edit |
| `src/data/schools.json`, `src/content/**`, `.claude/docs/**` notes, `DATA-SCHEMA.md` | generated |
| `CLAUDE.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html`, `.claude/docs/design-sync.md`, the skill's `SKILL.md` | edit |
| `src/data/overlays/{transportation,financial-aid-report}.<lang>.json` and work files | Phase 2 |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean.
- [ ] `npm run check:transportation` — 5 schools; its last lines give Charlotte Catholic route lines.
- [ ] `npm run build` — every step passes except `check:live`, which stops on the reworded Financial Aid
      strings until Phase 2. Run the steps after it on their own.
- [ ] **Stops and times, by script, both ways**: the 18 rows on the *rendered* page against the record's two
      tables. Expect 63 times, 18 stops and the campus, in the record's order, with the square on Charlotte
      Catholic only.
- [ ] **Every other figure**: each `$` amount, time and date in the data file appears in the record (after
      `7:35 a.m.` → `7:35 am`). List anything unmatched and explain it.
- [ ] The picker lists each of the 18 stops once and never Charlotte Catholic. Pick St. Matthew: 5 of 9
      morning and 5 of 9 afternoon routes light up. A pick survives narrowing the window.
- [ ] The tiles agree with the cards. The late-fee question appears once, first in Ask the School.
- [ ] The Financial Aid fares match the `cost` card char-for-char, and the total still reads $23,827.
- [ ] Every source link opened in Chrome.
- [ ] `npm run check:schema`, `check:cardlink`, `check:newcontent` and `npm run check:consistency -- --report`
      — no new Charlotte Catholic conflict.
- [ ] `node scripts/check_plain_language.mjs --report` — nothing new from the changed files.
- [ ] No student or bus driver named, and no phone number, in the record, data file, note or content chunk.
- [ ] Real Chrome, every card open: 1280 light, 1280 dark, 390. Route lines at every width, the long names
      ("Our Lady of the Assumption") wrap cleanly, and the 18-chip picker does not crowd a phone. Country
      Day's section is unchanged. Read the built section against the design page, card by card.
- [ ] `npm run build && npx vite preview`, then `audit:mobile`, `audit:moneyrender`, `audit:daterender` and
      `audit:cardlink` at their default scope. Log each to a file, never through `tail`. Run
      `npm run audit:scope` first: if `newContent.ts` alone forces the full sweep, scope from a scratch copy
      without that change, as `transportpd` did. `audit:cardlink` opens Chrome windows, so warn the user.

### Phase 2 — Locales

- [ ] `npm run build` — passes end to end, `check:live`, `check:runtime`, `check:chrome` and `check:dates`
      included.
- [ ] `check_figures.py` for both topics, `npm run check:sepdrift -- --lang <code>`, `npm run check:digits`,
      `npm run i18n:leaks -- --lang <code>`.
- [ ] `audit:moneyrender`, `audit:daterender`, `audit:rtlpunct` and `audit:mobile`, default scope.
- [ ] Real Chrome in `es` and `hi`, and in `fa` and `ar` for the routes card: the lines run right to left,
      and "St. Ann" and "Buggy Horse Rd." keep their periods on the correct side.

## Risks

| Risk | Mitigation |
|---|---|
| A stop or time is wrong, which no build check can see | Rows generated by script, then the rendered page compared with the record by script |
| Another school's part of a bus run reaches the page | Only the "Stops in order" column is used, and the check requires morning runs to end, and afternoon runs to start, at the campus |
| MACS replaces the March 2026 schedule before the build | Step 1 checks that M1 still links the same PDFs |
| 18 picker chips and 18 route rows make a long card on a phone | Looked at in Chrome at 390. If it reads badly, report it with a screenshot: a new layout is a design proposal, never a quiet fix |

## Open questions

None.

## Implementation notes

### Phase 1 — English (2026-12-26)

Built as planned, on the approved route lines. The first build changed no component, CSS or design; the scrolling list below came later. Where the build differs from the plan's text:

- **The bus count is worded differently.** Step 3 drafted "nine buses stop at the school". Ten do: Bus 8-B also stops there on its
  way to St. Gabriel. The page says nine buses take students to and from school (review pass 1, #1).
- **"Tuition assistance does not cover bus fees" is the cost card's note,** not a cell. As a cell it left a gap in the grid.
- **The AT THE STOP entry** has its own title and carries one more fact from the MACS form, that a parent must stay at the stop.
  The fact is in the research record.
- **Providence Day's note and content chunk were re-ingested too.** PR #660 edited its record without running the ingest.
- **`check:live` stops the build until Phase 2,** on two reworded Financial Aid strings per locale (`meta` and `componentsAside`).
  Every step after it was run on its own and passes. `audit:daterender` also fails until Phase 2, on untranslated dates only.
- **The browser audits were scoped from a scratch worktree** without the `newContent.ts` change, as `transportpd` did, so they
  covered the area's five sections and Charlotte Catholic's Financial Aid.

**Added after review pass 3** (user, 2026-12-26: "we can do the scroll just for the non-mobile views, and you have my approval now"):
the routes card was 2,210px tall on a computer, so its bus rows now scroll in place.

- Route lines of more than 12 routes (`SCROLL_MIN`, `scrollsInPlace()` in `src/data/transportationRoutes.ts`) sit in Learning
  Support's scroll box under a count caption, in a card wider than 570px. The card is 884px tall. Only Charlotte Catholic changes.
- The picker and legend stay above the box. Picking a stop brings its first bus to the top of the box, and the page does not move.
  The line above the box then gives the count for that stop, because its afternoon bus can sit further down.
- A phone, a phone held sideways (500px tall or less) and a printed page show every route.
- Designed first on a new page, *Transportation & Carpool Section - Charlotte Catholic*, then built to it.

### Adversarial review 2026-12-26

**Pass 1** (on `7565d2b2`): 10 found, 7 confirmed, 3 rejected, 7 fixed, 0 declined.

- #1 (R1, must-fix) "Nine buses stop at the school", when ten do. **Fixed** in the lead, the tile and the routes headline.
- #2 (R2) The schedule note left out that MACS planned to settle routes and times after counting riders. **Fixed.**
- #3 (R3) The registration fee cell seemed to cover Harris YMCA riders, which the form does not settle. **Fixed**: it names the two
  fares it is added to.
- #4 (R4) Bus 8-A "makes a short run" to Harris YMCA, but that is one stop on a longer run. **Fixed.**
- #5 (R8) The freshman parking question dropped "if spots are available". **Fixed.**
- #6 (R9) The lead promised a parking pass to any licensed driver. **Fixed**: "while spots last, seniors first".
- #7 (R10) "Due by 8:00 am" where the Daily Schedule page says before. **Fixed.**
- R5 Skills Guide not republished, R6 design project not re-captured. **Rejected**: both steps run after the review.
- R7 No implementation notes. **Rejected**: they are written after the reviews.

**Pass 2** (on the pass-1 fixes, `6b31cbbd`): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.

- #1 (R1, minor) "That ride has its own lower fare" could mean Bus 8-A's whole run. **Fixed**: "the short ride between the two".
- #2 (R2, minor) The record and this plan still said nine buses "stop at" the school. **Fixed.** Step 3's draft wording stays as
  written, since it records what was planned.

**Pass 3** (on the pass-2 fixes, `1c948626`): 0 found.

**Pass 4** (on the scrolling list, `4e1e7afd`): 5 found, 4 confirmed, 1 rejected, 4 fixed, 0 declined.

- #1 (R1) A picked stop's afternoon bus could sit out of view with no hint. **Fixed**: the line above the box counts its routes.
- #2 (R3, minor) The skill's list of design pages left out the new page. **Fixed.**
- #3 (R4, minor) This plan and its INDEX row still said no component change. **Fixed.**
- #4 (R5, minor) On a phone held sideways the full list was still a keyboard stop named as a scroll area. **Fixed**: the component,
  not the CSS, now turns the box off (`src/lib/useMediaQuery.ts`).
- R2 The design records said the school has no page of its own. **Rejected**: the re-capture runs after the review.

**Fixed, not re-reviewed:** the four pass-4 fixes. There is no fifth pass.
