---
name: transportpd
title: Add Providence Day School to Transportation & Carpool, with one row per pickup area, and correct its activity-bus price and drop-off wording in two other areas
status: implemented
phases: 2
created: 2026-12-25
branch: feat/transportpd
prs: [652]
---

# Transportation & Carpool — Providence Day School

## Goal

Providence Day becomes the third school in the Transportation & Carpool area. A parent sees where
each bus picks up and drops off and when, every published fare, the new 5:30 pm activity bus, which
routes are full, and what the school does not publish. It worked when the page shows all six cards,
every figure traces to the research record, and Financial Aid and After School no longer disagree
with it.

## Context

- **The area is built.** Read `src/data/transportation/README.md` first, then
  `src/data/transportation.ts` (types), `src/data/transportation/cannon.ts` (the shape to copy) and
  `scripts/check_transportation.mjs`. This plan adds no component, CSS, type, icon or chrome key.
- **Providence Day publishes one stop per area, with a morning and an afternoon time, and no campus
  time and no stop order.** The stop grid would need 18 rows, each with a NOT STATED campus time, and
  the check would count 18 routes where the school says eight. So the routes card uses `areas`, the
  place-pill layout Cannon uses. `TransportPlacesRow.text` already exists (muted line under the
  pills, `AreaRow` in `src/components/Transportation.tsx`) and carries the times.
- **`check:transportation` does not read times inside `text`.** The Verification section has a manual
  comparison for them.
- **With no route rows, the routes card must print "8 bus routes"** for the tile and
  `compare.busService.routes` to pass.
- **`npm run check:transportation` fails on the working tree now**: the research folder exists and the
  data file does not. Step 3 clears it.
- **Two other cards are out of date** (both found in this research):
  - `src/data/financialAidReports.ts`, Providence Day's `fa-beyond` section (~1727–1766) and its
    questions (~1964): the activity bus has "no rate". The school's form now prices it at $450.
  - `src/data/afterSchoolPrograms/providence-day.ts` ~99 calls 7:30–7:50 a.m. "unsupervised
    drop-off". No live page says so.
- The bus fares in Financial Aid (~1740) already match the record. School at a Glance prints no bus
  figure for this school.

## Decisions

From the user, 2026-12-25:

- **One row per pickup area, with the times in the row's sentence.** Not the stop grid or route lines.
- **Fix both out-of-date cards in this plan.**

Made while planning:

- **South Park's afternoon time is not printed.** The web page says 3:40 pm and the sign-up form says
  "Morning Only". Ask the School quotes both.
- **The activity bus is for grades 6–12.** Both forms say so. The web page's "students of all ages" is
  a general sentence, and Ask the School raises it.
- **Do not say the activity bus is free for round-trip riders.** The form says $450 "unless" they are
  registered for round trips, and gives no other price.
- **Myers Park's two afternoon times are not matched to its two places.** The page does not match them.
- **The transportation office is the contact, with no name.** The record holds the director's name.
- **The Daily Schedule PDF is used, with a note that it has no date.** After School already cites it.
- **In Financial Aid, the outdated question is replaced in place, not removed,** so no overlay path
  moves.
- **`confidence: 60` on `fa-beyond` stays as it is.**

## Approvals needed

None. The layout is approved and already shipped. Anything new (a card, an icon, a layout) is a
proposal page in the design project and a stop.

## Source material

- `source-material/transportation/providence-day/Providence Day School - Transportation & Carpool - Official Site Research.md`
  — written and re-verified 2026-12-25, uncommitted. P1–P13 below are its source IDs; URLs come from
  its table. `/implement` commits and ingests it.
- `source-material/transportation/_raw/providence-day/`: gitignored files. Never commit, ingest or
  move them.

## Out of scope

- Compare rows, and any other school.
- Settling a contradiction between the school's own pages.
- What the record marks **Held** (full bus conduct rules, visitor parking, Extended Day hours) or
  **Lead** (the old `/admissions/transportation` page, the 2024 road work).
- Any other change to Financial Aid or After School.

## Steps

### Phase 1 — English

1. **Branch and re-check.** Branch `feat/transportpd` from an up-to-date `main`. `list_files` on the
   design project (slug `61c27c59-5840-4642-8db0-3a225d662262`). **If that fails, stop and ask the
   user to reconnect the Claude artifacts connector.** If the build day is later than 2026-12-25,
   re-open P1, P2, P3 and P4 in Claude in Chrome (a scripted fetch gets a 403), check every printed
   value, and add a dated `### Re-verification` under `## Method`. The forms change by season (P3
   switches to Spring in February). The live page wins. View the forms only: never type or submit.

2. **Ingest** the record with the `ingest-source-material` skill. The generated note must list one
   source document. Read it and `src/content/transportation/providence-day.json` for names. Keep the
   `src/data/schools.json` diff to this topic.

3. **`src/data/transportation/providence-day.ts`**, exported as `providenceDay` and registered in
   `PROGRAMS` in `src/data/transportation.ts` under `'providence-day'`. The header names the record and
   what was left out (Held, Leads, the director's name, phone numbers).
   `colors: { brand: '#002855', gold: '#a83338' }`. Wording below may be tightened, but add no new fact.

   **Lead.** strong: "Getting to school at Providence Day: buses pick up in nine areas, from Myers Park
   and Dilworth to Ballantyne and Blakeney. New this year, a late activity bus leaves at 5:30 pm for
   grades 6–12." muted: "Families register with an online form. Some routes are already full and have a
   waiting list."

   **Tiles.**

   | Value | Label | Note |
   |---|---|---|
   | `8` | bus routes | in nine pickup areas; the South Park and Foxcroft route is new |
   | `$1,830` | round trip, first child | lowest 2026–27 fare; the highest is $1,965 |
   | `5:30 pm` | late activity bus | for grades 6–12, with two stops |
   | `7:30 am` | morning drop-off begins | families are asked to arrive by 7:50 am |

   **`routes`** (P1, P2). headline: "Providence Day offers 8 bus routes in nine areas.
   Each area has its own pickup spot, with a morning and an afternoon time."

   `areas`, one group, "Pickup areas and times":

   | Row name | `places` | `text` |
   |---|---|---|
   | Myers Park | Myers Park Country Club · Myers Park Presbyterian Church Outreach Center · Freedom Park | Morning pickup is at the country club parking lot at 7:20 am. Afternoon drop-off is at the Outreach Center or Freedom Park, at 3:30 pm or 3:40 pm. |
   | Dilworth | Covenant Presbyterian Church | Pickup 7:15 am, drop-off 3:35 pm. The bus stops in the parking lot at Dilworth Road and Arosa Avenue. |
   | Mint Museum | Mint Museum | Morning only, on Randolph Road: pickup 7:25 am. In the afternoon, riders get off at the Myers Park Outreach Center. |
   | Ballantyne | Ballantyne Country Club | Pickup 7:00 am, drop-off 3:50 pm. |
   | Carmel | Church of Jesus Christ of Latter-day Saints | Pickup 7:15 am, drop-off 3:35 pm, at 5815 Carmel Road. |
   | Blakeney | 131 Main Restaurant | Pickup 7:00 am, drop-off 3:50 pm, in the parking lot. |
   | Stonecrest | Regal Cinemas | Pickup 7:10 am, drop-off 3:40 pm. |
   | South Park | South Park Christian Church | Pickup 7:20 am, on Park S Dr. Ask about the afternoon: the school gives two answers. |
   | Foxcroft | Foxcroft Swim/Racquet Club | Pickup 7:30 am, drop-off 3:30 pm, on Sedley Road. |
   | Times at school (gap) | — | text: "The school does not say when buses reach campus in the morning or leave in the afternoon." question: "What time does each bus reach school in the morning, and what time does it leave in the afternoon?" |

   "Park S Dr." is the page's own spelling; keep it.
   note: "The South Park and Foxcroft route is new for 2026–27. The school’s page says it is still
   checking that enough families want it."
   verify: eight routes and nine table rows agree when South Park and Foxcroft count as one; South
   Park's afternoon is 3:40 p.m. on P1 and "Morning Only" on P2; the page does not match Myers Park's
   two times to its two places.

   **`cost`** (P1, P3, P5). headline: "A year of round trips costs $1,830 to $1,965 for a first child in
   2026–27, depending on the area. Brothers and sisters pay less."

   | Icon | Title | Value | Text |
   |---|---|---|---|
   | pin | Myers Park, Dilworth, Mint Museum, South Park and Foxcroft | `$1,830` | Round trip for a first child in 2026–27. Each sibling: $1,379. One way: $1,098, or $827 for a sibling. |
   | pin | Carmel | `$1,855` | Round trip for a first child in 2026–27. Each sibling: $1,384. One way: $1,113, or $830 for a sibling. |
   | pin | Ballantyne, Blakeney and Stonecrest | `$1,965` | Round trip for a first child in 2026–27. Each sibling: $1,507. One way: $1,179, or $904 for a sibling. |
   | clock | Activity bus | `$450` | For each sports season in 2026–27. Students already signed up for round trips are not charged this price. |
   | people | Financial aid | — | Aid may be available for some extra costs, and the bus is one of the costs the school lists. |

   **`late`** (P3). headline: "Two activity buses leave campus at 5:30 pm for students in grades 6–12.
   One goes to Freedom Park and one to Stonecrest."

   | Chip | Title | Text |
   |---|---|---|
   | when `5:30 pm` | Activity buses leave | Both leave from the Dining Hall exit drive. |
   | when `5:45 pm` | Freedom Park | About when the bus arrives. This stop is meant for Myers Park and Dilworth families. |
   | when `6:00 pm` | Stonecrest | About when the bus reaches the Regal theater. This stop is meant for Blakeney and Ballantyne families. |
   | word `EACH SEASON` | Sign up again every season | Fall, winter and spring each need their own form, even for students who already ride a regular route. |
   | word `TRYOUTS` | It is fine to wait | Families can sign up after tryouts. If a student does not make the team, tell the school and there is no charge. |

   **`signup`** (P1, P2). headline: "Families register with an online form, and some routes are already
   full. The school does not give a deadline."

   | Chip | Title | Text |
   |---|---|---|
   | word `ONLINE` | Where to register | Use the form linked from the Transportation page. You need your child’s student ID number, which is on the contact card in Charger Commons. |
   | word `WAITLIST` | Some routes are full | In December 2026 the form listed Myers Park and Dilworth as full. New riders on a full route go on a waiting list. |
   | word `SAME DAY` | Hearing back | Filling in the form does not hold a seat. The school will contact you about space, so get in touch if you hear nothing that day. |
   | word `BILLING` | Pay once or monthly | The fee goes on your Blackbaud account. You owe the full year even if your child stops riding. |
   | word `LOWER SCHOOL` | Walk your child to the bus | Bring your child to the bus door in the morning and meet them there in the afternoon. New parents and babysitters may be asked for ID. |
   | word `CONTACT` | Who to ask about the bus | The transportation office, pds.transportation@providenceday.org. |

   **`carpool`** (P4, P6). headline: "Families are asked to arrive between 7:30 am and 7:50 am. The end
   of the day runs from 1:00 pm to 3:10 pm, depending on the grade."

   | Icon | Title | Value | Text |
   |---|---|---|---|
   | clock | Morning drop-off | `7:30 am` | Families are asked to arrive between 7:30 am and 7:50 am. Class begins at 8:00 am in every division. |
   | clock | Lower School classrooms open | `7:50 am` | Students go to their classrooms at this time. |
   | clock | Transitional Kindergarten ends | `1:00 pm` | Extended Day is available after this for a fee. |
   | clock | Kindergarten ends | `2:00 pm` | Extended Day is available after this for a fee. |
   | clock | Grades 1–5 end | `2:50 pm` | On December 18, 2026, and May 25, 2027, TK through grade 5 ends at noon. |
   | clock | Grades 6–12 end | `3:10 pm` | When the last class of the day ends. |
   | car | Carpool line | NOT STATED | The public pages do not say where each division loads or how the line works. question: "How does the carpool line work, where does each division load, and do we need a car tag?" |
   | parking | Student drivers | NOT STATED | The public pages do not say which grades may drive, or whether a parking permit is needed. question: "Which grades may drive to school, and is a parking permit needed? If so, what does it cost?" |

   note: "These times come from a school schedule that has no date on it, so check them before the first
   day." verify: P4 is live but no page read links to it; the Student-Parent Handbook the bus form
   cites is not public.

   **`ask`**. headline: the same line Cannon uses, "Good questions to bring to a tour or an admissions
   call." asOf: "December 25, 2026", or Step 1's date. The three gap questions come first. Then:

   1. Does the South Park bus run in the afternoon? The Transportation page gives a 3:40 pm time, but
      the sign-up form says “Morning Only.”
   2. Is the new South Park and Foxcroft route running? The Transportation page says you are still
      checking for enough interest, but the form is taking sign-ups.
   3. Do round-trip riders pay anything for the activity bus? The form says it costs $450 “unless” a
      student is signed up for round trips.
   4. Can Lower School students ride the activity bus? The Transportation page says buses are for
      “students of all ages,” but the form says grades 6 to 12.
   5. In Myers Park, which afternoon time is for the Outreach Center and which is for Freedom Park?
   6. Transitional Kindergarten ends at 1:00 pm and Kindergarten at 2:00 pm. Where do those students
      wait for the afternoon bus, and is there a charge?
   7. When does bus registration open for next year, and is there a deadline?
   8. How long is the waiting list for Myers Park and Dilworth?
   9. Who watches students who arrive at 7:30 am, before classrooms open?
   10. How do families find out that a bus is running late?

   **`compare`**: `busService` yes, 8; `roundTripFare` year, low `{ amount: '$1,830', zone: 'Myers Park' }`,
   high `{ amount: '$1,965', zone: 'Ballantyne' }`, `2026–27`; `lateBus`
   `{ status: 'time', time: '5:30 pm', from: 'Dining Hall exit drive' }`; `deadline` notStated.

4. **Financial Aid, `src/data/financialAidReports.ts`** (Providence Day only).
   - Component label → `Activity (late) bus, new fall 2026 · $450 a season (2026–27)`, status
     `priced`. Keep its position.
   - `componentsTitle`: "11 without" → "10 without". `componentsAside`: 52% → 48%.
     `componentsNote`: "eleven have a published price and ten do not. That leaves 48% without a price."
     (10 of 21 = 47.6%.) It is still over the one-third limit, so there is still no all-in estimate.
     Recount the array rather than trusting these numbers.
   - The question "What does the Fall 2026 activity bus cost?" → "Do round-trip bus riders pay anything
     for the activity bus?"
   - `source`: add the activity bus form (P3's URL), read 25 Dec 2026. `meta`: add "activity bus fee
     25 Dec 2026".

5. **After School, `src/data/afterSchoolPrograms/providence-day.ts`** ~99: replace "the 7:30–7:50 a.m.
   arrival window is unsupervised drop-off" with "the school asks families to arrive between 7:30 and
   7:50 a.m., and does not say who watches students before class". In
   `source-material/after-school/providence-day/Providence Day - After School - Redesign Research 2026.md`,
   leave the old line and add a dated correction under a `## Method` heading, then re-ingest that topic.

6. **Dependents, `scripts/data_dependents.json`.** Add Providence Day beside Country Day and Cannon in
   the `transportation`, `financial-aid-tuition` and `after-school` entries: bus fares $1,830–$1,965,
   siblings $1,379–$1,507, activity bus $450; dismissals 1:00, 2:00, 2:50 and 3:10, arrival
   7:30–7:50. Run `npm run test:dependents`.

7. **NEW flag, `src/data/newContent.ts`**, in the Transportation & Carpool block:
   `{ kind: 'area', school: 'providence-day', area: 'transportation', addedOn: '<merge day, UTC>' }`.

8. **Docs, same PR.**
   - `src/data/transportation/README.md`: Providence Day third; a school with one timed stop per area
     and no campus time uses `areas`, with the times in the row's `text` (user, 2026-12-25); its
     restated figures. Also the `PROGRAMS` and `areas` comments in `src/data/transportation.ts`.
   - `scripts/gen_data_schema.mjs` (~1234, the `areas` rule): the same sentence. Then `npm run schema`.
   - `.claude/skills/transportation-and-carpool/SKILL.md`: a *What the third build settled* list: that
     layout rule; a public Google Form linked from the school's page is a source and can be newer than
     the page; view a form, never type in it; check the school's Financial Aid card for a "no rate" bus
     line. Mirror the layout rule in its Step 4b.
   - `CLAUDE.md`, *Transportation & Carpool research area*: one sentence on the third school.
   - `.claude/SKILLS.md` and `.claude/docs/skills-guide.html`; republish the guide to
     <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>.

9. **Verify** (below), then **re-capture the design project** per `.claude/docs/design-sync.md`, with
   `--headless`: *Home* (Providence Day gains an area), *Providence Day School* (`--cards closed`; the
   new section) and *After School Section Redesign* (captured from Providence Day; one line changed).
   `publish_files` (`patch`), `read_file`, `npm run design:verify` on each. No new page: *Transportation
   & Carpool Section - Cannon* already shows this layout. Update `design-sync.md` (inventory, commands).

10. **Commit** with explicit paths, the research record included. Push, and compare `git rev-parse
    HEAD` with `git ls-remote origin feat/transportpd`. Set the INDEX row to `English shipped`. The
    report repeats: found with no place in the design (bus conduct rules, visitor parking); marked NOT
    STATED (campus times, carpool line, student drivers); design proposals (none); routes layout (area
    rows, with the reason).

**→ STOP. `/implement` ends its turn here and waits for the user's review of the rendered English.**
Nothing below runs until they confirm the wording. For every bug that review finds, check whether
`DATA-SCHEMA.md` needs a rule for it (through `gen_data_schema.mjs`), and say so either way.

### Phase 2 — Every other locale

1. **No chrome work.** No key is added.
2. **Prose**, for each `PROSE_TRANSLATED` locale (`es bn ht te fr fa it hi ar`), by stamp from a fresh
   extract: `transportation`, plus the changed units of `financial-aid-report` and `after-school`.
   Method: `.claude/docs/prose-translation-architecture.md` and `src/data/overlays/NOTES.md`.
   - Key the map by English text. Reuse Country Day's and Cannon's wording for the same term.
   - Keep names as published: every place, Charger Commons, Blackbaud, Lower School, Outreach Center.
   - Digits stay char-for-char; only am/pm changes, in the form the two shipped schools use. Dates and
     word chips translate.
3. **Checks and browser passes** (below). Then the PR with `--body-file`, re-date the NEW entry to the
   merge day in UTC, `gh pr merge --squash --delete-branch`, check out `main`, pull, and flip the INDEX
   row to `Implemented` with the PR link. **Do not deploy.** Say it is merged and ready to deploy, and
   stop.

## Files touched

| File | Change |
|---|---|
| `source-material/transportation/providence-day/…Official Site Research.md` | written at planning; committed here |
| `source-material/after-school/providence-day/Providence Day - After School - Redesign Research 2026.md` | edit — dated correction |
| `src/data/transportation/providence-day.ts` | new |
| `src/data/transportation.ts`, `src/data/transportation/README.md` | edit — registration, comments, rule |
| `src/data/financialAidReports.ts` | edit — activity bus price, counts, one question, source |
| `src/data/afterSchoolPrograms/providence-day.ts` | edit — one fact line |
| `src/data/newContent.ts`, `scripts/data_dependents.json`, `scripts/gen_data_schema.mjs` | edit |
| `src/data/schools.json`, `src/content/**`, `.claude/docs/**` notes, `DATA-SCHEMA.md` | generated |
| `CLAUDE.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html`, `.claude/docs/design-sync.md`, the skill's `SKILL.md` | edit |
| `src/data/overlays/{transportation,financial-aid-report,after-school}.<lang>.json` and work files | Phase 2 |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` and `npm run build` — both clean. `check:transportation` reports 3 schools.
- [ ] **Times and fares against the record**, by a short script: every `am`/`pm` time and every `$` figure
      in `providence-day.ts` appears in the record (after `7:20 a.m.` → `7:20 am`). List anything
      unmatched and explain it. Then read the nine area rows against P1's table one by one.
- [ ] Every source link opened in Chrome.
- [ ] `npm run check:consistency -- --report` — no new Providence Day conflict; Financial Aid's counts
      equal its rows; no "no rate" activity bus and no "unsupervised" left (grep both).
- [ ] `node scripts/check_plain_language.mjs --report` — nothing new from the changed files.
- [ ] No student or bus driver named in the record, data file, generated note or content chunk.
- [ ] Real Chrome, every card open: 1280 light, 1280 dark, 390. The area rows wrap cleanly, the long
      church names included. Country Day's and Cannon's sections are unchanged.
- [ ] `npm run build && npx vite preview`, then `audit:mobile`, `audit:moneyrender`, `audit:daterender`
      and `audit:cardlink`, at their default scope. Log each to a file.

### Phase 2 — Locales

- [ ] `npm run build` — `check:live`, `check:runtime`, `check:chrome` and `check:dates` pass.
- [ ] `check_figures.py` for the three topics, `npm run check:sepdrift -- --lang <code>`,
      `npm run check:digits`, `npm run i18n:leaks -- --lang <code>`.
- [ ] `audit:moneyrender`, `audit:daterender`, `audit:rtlpunct` and `audit:mobile`, default scope.
- [ ] Real Chrome in `es` and `hi`, and in `fa` and `ar` for the area rows: times read correctly beside
      Latin place names.

## Risks

| Risk | Mitigation |
|---|---|
| The forms change before the build (a route fills, or the activity form moves to Spring) | Step 1 re-reads them; the waiting-list line names its month |
| A time in a row's `text` is mistyped, and no check reads it | The scripted comparison plus a row-by-row read |
| Financial Aid's counts are edited in one place and missed in another | Recount from the array; `check:consistency` holds the counts |

## Open questions

None.

## Implementation notes

- **`npm run build` stops at `check:live` until Phase 2**, as in earlier two-phase plans. Seven existing
  strings were reworded (six in Financial Aid, one in After School), and each locale's old translation no
  longer matches. Every other step of the build passes, with the ones after `check:live` run on their own.
- **`audit:daterender` reports five English dates per locale** until Phase 2, all in untranslated prose.
- **The money, date and phone audits were scoped from a scratch copy without the `newContent.ts` change.**
  That file has no scope rule, so one NEW-flag entry would have forced full sweeps it cannot affect.
- **Wording that differs from Step 3 and Step 4**, changed in the build or by the review: the routes
  headline (most areas have an afternoon time, not all), the South Park row and its question (the form
  sends afternoon riders to Carmel or Foxcroft), the new-route note, the activity bus price (fall or
  winter; no spring price is posted), the two activity bus stops ("central for", not "meant for"), the
  tryouts row (the full-season fee rule) and the season sign-up row. The carpool card also cites the
  Extended Day page.

### Adversarial review 2026-12-25

**Pass 1** (on `eba1027f`): 9 found, 7 confirmed, 2 rejected, 7 fixed, 0 declined.

- R1 (must-fix) routes headline said every area has an afternoon time: fixed.
- R2 $450 stated for every season: fixed.
- R3 South Park row left out Carmel or Foxcroft: fixed.
- R4 Extended Day line had no source on its card: fixed.
- R5 "meant for" sounded like reserved stops: fixed.
- R6 the new-route note reported on the page: fixed.
- R7 full-season fee rule missing: fixed.
- R8 design re-capture and index not done: rejected, they run after the review.
- R9 `check:live` red: rejected as a defect, expected until Phase 2.

**Pass 2** (on `eba1027f..12e35740`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined.

- 1 the R7 line covered round-trip riders, who are not charged: fixed.
- 2 these notes were missing: fixed.
- 3 the index row said "$450 a season": fixed.

**Pass 3** (on `12e35740..1c69873e`): 0 found.

**Pass 4:** skipped, since nothing was fixed or changed after pass 3.

Fixed, not re-reviewed: none. Open: none.

### Phase 2 (2026-12-25)

- 107 strings per locale in nine locales. `npm run build` passes end to end, `check:live` included.
- **One defect found in the browser:** in fa and ar the Carmel stop's house number drew on the wrong side of
  the street name. Both lines were reworded, street first. No check looks for this.
- The date audit's five English dates per locale from Phase 1 are gone. All four browser audits are clean.
- The English page did not change, so the design project needed no re-capture.
