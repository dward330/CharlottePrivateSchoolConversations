---
name: global-exposure
description: >
  Build, extend or refresh a school's Global Exposure research area (slug `international-travel`):
  trips abroad, exchanges, sign-up dates, a global diploma or certificate, networks and milestones.
  Asks which school if not given and refuses a school that is not in the web app. Picks the mode from
  the repo. Build mode (a school with no data file): researches the school's own live site in two
  passes, scores the nine-card section for a go / no-go and hands /plan a build brief. Add-card mode:
  researches one card the school lacks (exchanges, sign-up, community, milestones, a credential).
  Refresh mode (a school that has the area): re-reads the whole site, looks for a newly posted year of
  trips, compares every trip, date, figure and link with the app, and hands /plan only what moved.
  `--all` runs that full refresh for every school that has the area, one after another, saving as it
  goes, and ends in one plan; `--all --cycles-only` is the quick check that only names which schools
  have posted a new cycle or lost a page. There is no deep-research prompt and no PDF step (retired
  2027-01-02); a PDF the user attaches is read as a list of leads. Tells the developer to turn on the
  Claude in Chrome extension first, because most roster sites answer scripted fetches with a Cloudflare
  challenge. Use when the user types /global-exposure, or asks to "refresh <school>'s global exposure",
  "has <school> posted next year's trips", "add the exchanges card for <school>", "add Global Exposure
  for <school>", "check every school's trips". This skill writes ONLY source-material, its own
  sources.md and the plan (via /plan), never app code.
---

# /global-exposure — build, extend or refresh a school's Global Exposure

A school's trips change every year, and the pages that describe them do not last. A school posts next
year's list, takes sign-ups for a few weeks, and then takes the pages down or writes over them. So this
area goes out of date faster than most, and the evidence for it disappears.

Two other things make it different from an area like courses:

- **The trip ledger is a history, not an edition.** A new course catalog replaces the old one. A new
  year of trips is added above the earlier years, and the earlier years stay.
- **A missing trip page is normal.** It is never evidence that a trip was cancelled.

Read these when a case here is unclear:

- `.claude/plans/ccdglobal.md`: Country Day's build, the standard below.
- `.claude/plans/pdtrips2027.md` and `.claude/plans/pdrevamp.md`: a new year of trips, and trip pages
  that came down.
- `.claude/plans/ddglobal.md`: a school that removed its travel page.
- `.claude/plans/christianglobal.md`: a ledger built from packets that list trips *offered*.

## The standard: Charlotte Country Day

The bar each card is measured against, in Step 7 and in B4. It is Country Day's *depth*, not its facts.
A school that publishes less is not a defect: **a card the school cannot reach the bar on
is filled as far as verified facts allow, never padded; a card it cannot fill at all is
omitted and its gap goes to `verdict.ask`.**

- **Lead + stats:** a lead and up to 4 stat tiles, each a pure figure (`27`, `1988`),
  each with a `note` saying whose count it is ("per the school").
- **`trips`:** trips across every school year the site (or Wayback) documents — Country
  Day has 20 over three years. **Every trip carries grade, group size, selection method
  (in `theme`), season `timing` and `homestay`** where the school publishes them. Grade
  wording is ordinal ("8th grade · up to 15 students"). A multi-division year uses
  `noteByDiv`. Older or dropped trips go to `alsoOnRecord`; a dropped year's page is cited
  by its Wayback copy. A photo where the school publishes a usable one.
- **`exchanges`:** each sister school with outbound and inbound legs, `years` as a
  pure-figure span, homestays, `visitors`, and a photo where usable.
- **`signup`:** one group per division, every event tagged with an `audience`.
  Application and registration deadlines only — never travel dates or prices.
- **`community`:** pure-figure stats plus cells (ESL, international parents, visiting
  diplomats, cultural celebrations, global clubs — Country Day has 3 stats and 5 cells).
  **Rendered only with ≥3 verified cells** (`pdcommunity.md` → Decisions).
- **`start`:** the school's own framework (Country Day's 4 pillars) where it publishes
  one, plus divisions with items.
- **`network`:** retitled per school through `TITLE_OVERRIDES` to name the school's real
  network. With no Round Square-type membership, Country Day's "Model UN, WorldQuest &
  Charlotte's Global Partners" is the example. A conference ledger, one row per school
  year.
- **`milestones`:** dated events, oldest first — a pure-figure `year`, a short bold
  `title`, one sentence of `text`. Claimed firsts are worded "per the school", and the
  **narrowest claim every page supports** is the one rendered (`ccdglobal.md` →
  Implementation notes). **Rendered only with ≥5 verified dated events**
  (`pdcommunity.md` → Decisions).
- **`credential`:** Country Day has none. If the school publishes a global diploma or
  certificate, model **Providence Day's GSD block** (`providence-day.ts`), and its title
  must be a per-school `TITLE_OVERRIDES` entry.
- **`verdict`:** a `standsOut` summary plus ~4 points, and **one `ask` question per gap**
  (Country Day has 11).
- **Conflicting years:** the program's own current page wins, or the row is omitted —
  never "2005 or 2007".
- **Wording:** month-year mentions are rephrased to seasons; season `timing` on every
  trip that has one.
- **File conventions:** a header comment stating provenance, verification date and the
  rules followed; URL constants at the top; source labels as `'<domain> — <page>'`; card
  order as in the registry.

## Hard constraints

- **Only schools in the web app.** The slug must be in `src/data/schools.json`. A brand-new school is
  `/add-school`'s job; its plan then follows this skill's *Build mode* for the area.
- **This skill writes no app code.** It writes records in `source-material/international-travel/`, the
  school's entry in [`sources.md`](sources.md), and a `/plan` handoff. It never runs the ingest.
- **Sourcing rule (user, 2026-10-12, memory `global-exposure-official-sources-rule`):**
  every fact *about the school* comes from the school's own site, a school-run site (e.g.
  its Google Site), or a Wayback copy of one. **The allowed exception** is a third-party
  page for a detail about an outside event or network, e.g. roundsquare.org for "the 57th
  Round Square International Conference". Even then, the school's participation must come
  from the school. List any third-party-sourced detail in the `/plan` brief so the user
  sees it. (Davidson Day's AFAR grade bands are the one approved exception on a trip row.)
- **A go / no-go counts live pages only** (user, 2026-10-26, memory
  `no-sections-from-non-current-data`). Once a section is a GO, an archive copy may still be *cited* for
  a past year's trip, as shipped schools do.
- **An AI report is a lead sheet, never a source.** If the user attaches a research PDF, read it as a
  list of places to look. Transcribe it only if the user asks for that.
- **Privacy (memory `no-trip-costs-or-travel-dates-on-page`):** trip prices, deposits and
  exact travel dates are recorded in the research files but **never rendered**. The page
  uses season + year. Application, registration and payment deadlines may be shown.
- **Student names.** The Student-name standard in `CLAUDE.md` binds every record and every subagent
  brief, and this area is stricter: **it names no student at all, athletes included.** No parent or trip
  leader is named on the page. Trip stories, captions, photo file names and web addresses carry names:
  leave them out, and write `[name withheld]` where a quote held one.
- **The site is rated E for everyone.** A school's statement on human sexuality is never recorded.
- **No cross-school comparisons.** A school page says what this school does.
- **Pages that disagree follow this area's own data rules** (`src/data/internationalTravel/README.md`):
  show the most current figure, or leave the fact out. Record the others with their addresses. Never
  print two years or a range as a caveat.
- **Research bookkeeping is dev-only.** What we could not open or confirm goes in the record under
  `## Method`, never into a headline, an intro or a question.
- **No UX change without approval.** The nine card types in the registry need no approval. A new card, a
  new field or a new layout does, and it is designed in the design project first.
- **Never deploy.**

## Step 0 — Claude in Chrome is required

Tell the developer to turn on the Claude in Chrome extension. Load the browser tools, open one tab and
pace requests as `/site-recheck` Step 0 says (`.claude/skills/site-recheck/SKILL.md`): one `ToolSearch`
call, one tab kept open, about 2.5 seconds between requests to one host, and the tab closed at the end.

- **The school's own pages need Chrome.** Most roster sites answer `curl` and WebFetch with a 403. Do not
  route around that with a proxy or a reader service.
- **Google Sites, PDFs on `resources.finalsite.net` and archive copies answer `curl`.** Everything else,
  `--all --cycles-only` included, needs Chrome.
- **Read `textContent`, and open every tile, tab and accordion.** Then check that a visitor can see the
  text: a page's code can hold a block the site has hidden.

[`research-brief.md`](research-brief.md) *How to fetch* has the commands.

## Step 1 — Which school, the survey, the mode

Ask which school if not given. Resolve it to a slug in `src/data/schools.json`. Then run:

```bash
node .claude/skills/global-exposure/survey.mjs --school <slug>
```

It prints the mode, the trips by year, any year missing in between, whether the newest year is behind
Compare, how many sign-up dates have passed, the cards the school does not have, its six Compare cells
and its records. **Take the mode from it, every run**, never from a list in this file:

| The survey says | Mode | Go to |
|---|---|---|
| `BUILD` (no file in `src/data/internationalTravel/`) | **Build mode** | the *Build mode* section |
| `REFRESH` | **Refresh mode** | Steps 2 to 10 |
| `REFRESH`, and the user named a card the school lacks | **Add-card mode** | the *Add-card mode* section |

Say which mode and why. Then read `.claude/plans/INDEX.md`: if a plan that builds or refreshes this
school's Global Exposure is not yet implemented, say so and ask whether to go on.

`--all` runs the full refresh for every school that has the area (the *All-schools mode* section).
`--all --cycles-only` is the quick look (the *Cycles-only check* section).

## Step 2 — Read what the app holds

Before touching the site, read:

- **The school's entry in [`sources.md`](sources.md)**: where its trips live, when the next year appears,
  and the traps. It is a map, not evidence.
- **The data file**, `src/data/internationalTravel/<slug>.ts`, header comment included, and
  `src/data/internationalTravel/README.md` for the data rules.
- **The registry**, `INTERNATIONAL_TRAVEL_CARDS` and `TITLE_OVERRIDES` in
  `src/data/internationalTravel.ts`. Never list the cards from memory.
- **The records** in `source-material/international-travel/<slug>/`. `… - Source URLs.md` is the citation
  record. A `… - Deep Research.md` is an old AI report, kept as a list of leads.
- **The six Compare cells**, the `travel-*` rows in `src/data/metricValues.ts`, with their sub-lines,
  tooltips and comments. A school that ends at grade 8 has none.
- **The user's earlier decisions for this school**, in the records, the data file's header and its plans.
  List them. **Never ask a settled question again while the pages behind it still read the same.**
- **`scripts/data_dependents.json`, entry `international-travel`**: what is built from the ledger and what
  restates it.

## Step 3 — The page census, and the newer cycle

**Census.** List every cited address:

```bash
node .claude/skills/global-exposure/survey.mjs --urls --school <slug>
```

Add the record's page keys. Open each one and class it with `/site-recheck` Step 3's five classes:
**live, redirected, moved, reduced, gone**. A redirect that lands on the homepage is **gone**. An archive
copy only has to open. For a page that is gone, find its new address in the site's own menu and search,
then look for an archive copy.

**Then look for a newer cycle.** The link we cite can sit still while next year's trips go up somewhere
else. Open all four:

1. the global or travel page, and each division's page, **from the school's own menu**;
2. the school calendar, for registration dates and travel meetings;
3. the news board and blog, for an announcement;
4. one web search limited to the school's own domain, for the next school year ("2027–28 trips"). A hit is
   a lead: open it on the live site.

Write in the record which were opened and what each showed. If one could not be opened, say **"newer
cycle not ruled out"**, never "no newer cycle".

## Step 4 — A fresh read

**Read everything in [`research-brief.md`](research-brief.md) Part A**, never only the pages already
cited. A school that adds an exchange page does not change the pages we cite, so a refresh that opens only
those misses it.

- **Write down what each page says before looking at our figure for it.** Reading a page to confirm a
  number is how a changed number gets missed.
- **Fill the years the survey marks `GAP` or `BEHIND`** with Part B: news stories first, then archive
  copies. Print what was tried for a year that stays empty.
- **Save the text of any page that shows one cycle** into your notes as you read it. It may be gone by the
  next run.

## Step 5 — Compare every fact

Go through the data file top to bottom, then through the new notes for anything the file lacks. Give each
fact one class:

| Class | Meaning | What happens |
|---|---|---|
| **SAME** | the page still says it | counted, not listed |
| **CHANGED** | the page says it differently now | old → new, char-for-char, with the address |
| **NEW** | a trip, year, date, partner or figure the app does not show | goes on its card |
| **ANSWERED** | a `verdict.ask` question the school now answers | the fact goes on its card and **the question goes** |
| **DROPPED** | no page says it any more, and the trip rules below do not cover it | Step 8 |
| **DISAGREEING** | the school's pages newly give two answers | the data rules in the README; both go in the record |

**The trip rules.** They come before the table:

- **A past year's trips never leave the ledger because their page came down.** The citation moves to an
  archive copy. With no archive copy it becomes a source label with no link, as Providence Day's Japan
  trip has. That is a citation fix, not a DROPPED fact.
- **A trip missing from the current year's list is not assumed cancelled.** Ask the user (Step 8), unless a
  school page says it is off.
- **"Offered" and "planned" stay** until a school page says the trip ran. Charlotte Christian's packets
  list what was offered, and no later page says which trips went.
- **Look for text that has aged.** Anything that calls a past season upcoming, or says "this summer", is
  CHANGED even when the school's page has not moved.
- **A newly posted year is added, without asking.** It goes above the earlier years and replaces nothing.
- **A closed sign-up cycle stays** under its dated group title while it is the newest one posted. When the
  next cycle is up, the new one replaces it.
- **Two trips to one place can be two programs.** Charlotte Latin has two Québec trips. Match on the
  program, never on the destination alone.

**List every live trip page that has no archive copy**, with its address, in the report. The user can save
one at web.archive.org before it comes down. Providence Day's Japan and Switzerland pages were lost that way.

## Step 6 — Every surface against it

For each thing that moved, work through the places that restate it:

- **The school's own file**: the lead, the stat tiles, each headline and intro, the ledger and its year
  notes, `alsoOnRecord`, and the Verdict's points and questions. A new year of trips usually moves a tile
  ("trips since 2022–23") and a headline.
- **The six Compare cells** in `src/data/metricValues.ts`, each with its sub-line, tooltip and comment.
  `npm run check:travelrows` derives every figure from the ledger. It reads no tooltip prose, so a place
  named in a tooltip is yours to update.
- **A new destination** goes in that script's `KNOWN` and `CONTINENT`, or in `DOMESTIC`.
- **The Start Here wizard** reads `travel-countries`, and its text says how many school years the records
  cover ("two to five school years", `wizard.topic.travel.how` in all ten catalogs). `check:wizard` builds that
  span from the shortest and the longest record on Compare, so **anything that changes either one fails it** and
  adds a catalog change to the plan: a sixth year at any school, a new school with only one, or **a third year at
  the only school with two** (Cannon on 2027-01-02, so its next year of trips does this). `survey.mjs --bar`
  prints each school's count of years.
- **Every other card in the dependents entry**: Faith, College Support, Student Clubs, School at a Glance.

Then **grep `src/data` for each old value**. Each hit is a line the brief must list. A published podcast
episode is never changed.

## Step 7 — The cards this school lacks

On every refresh, test each card the survey lists as missing. The school may have started publishing enough
for one. Use *The standard*'s own thresholds: `community` needs 3 verified cells, `milestones` needs 5 dated
events, `exchanges` needs a named partner school, `signup` needs a dated cycle, and `credential` and
`network` each need a named thing. Evidence from a live page only.

Enough for one: offer it in Step 8. Not enough: one line in the record saying what was found. **An existing
card type needs no UX approval. Anything else does.**

## Step 8 — The user's calls, one round

Ask with `AskUserQuestion`, in one round, and only these:

1. **Each DROPPED fact**, one question each, never one answer for the lot. Two answers: **keep it, with its
   year and a dev-only note in the record**, or **remove it**. Say whether the page is gone or is live and
   silent.
2. **A current-year trip that left the school's list.** Keep it, or take it out.
3. **A card the school can now fill**, and a title for a new `credential` or `network` card.
4. **Material that fits no card**: what it holds, how much verified data supports it, and why no card fits.

`TRAVEL_YEAR` is not asked here: one school cannot move it (see *All-schools mode*).

## Step 9 — The record

- **Update the school's `… - Source URLs.md` in place.** Give each page key its new read date, add the new
  rows, and correct what changed. There is one citation record per school: do not add a second.
- **Add `### Refresh <YYYY-MM-DD> (/global-exposure)` under `## Method`** (add the heading if the file has
  none): the census counts, which places Step 3 opened, one old → new line per change with its address, what
  was ANSWERED or DROPPED, the user's calls, and the years still empty with what was tried.
- **Keep every earlier entry and every user decision.** When a page overtakes a decision, say so beside it.
- Prices and exact travel dates are marked *research only*.
- **Read the record for student names before saving it.**
- When another area's card must move too, add a dated entry to that area's record.

Then update the school's entry in [`sources.md`](sources.md): moved pages, the new cycle's dates, a filled
gap, a new trap, and the date.

## Step 10 — Report, then `/plan`

Print, in this order:

1. **The verdict in one line**: how many facts were checked and how many changed.
2. **The census**: cited N · live · redirected · moved · reduced · gone.
3. **The cycle**: the newest year the school has posted, or "newer cycle not ruled out" and why.
4. **Per card, before and after**: counts, then each change as old → new with its `file:line` and address.
5. **The six Compare cells**, old → new.
6. **Other cards to touch**, each with `file:line`.
7. **Trip pages with no archive copy**, and **anything that fits no field**.

**With no differences, say so in one line**: "No differences: <School>'s Global Exposure matches its site as
of <date>." Save the record (Step 9) and stop.

Otherwise invoke `/plan` with the name `<short slug>globalrefresh` (for example `ccdglobalrefresh`), carrying
the record's path, every finding, the user's calls quoted with their date, and these standing lines:

- **Two phases**: English first, then the nine prose locales. A plan that only fixes links or source labels
  adds no user-facing text and is single-phase: say which.
- **Change only what moved.** The rest of the section is reviewed text in ten languages.
- **A row added above others shifts the overlay paths after it.** Phase 2 re-splices all nine locales by
  stamp (`scripts/i18n_splice_work.mjs`, then `scripts/i18n_build_overlay.mjs`). **Never re-extract a real
  work file.**
- **A changed Compare tooltip or sub-line puts the `metric-values` overlay in Phase 2 as well.**
- **Figure fields hold figures only**: a tile's `value`, a milestone's `year`, a ledger `year`, a partner's
  `years`. The extractor skips them, so a word there stays English in every language.
- **No price and no exact travel date in any rendered field.**
- **A new photo is opened and looked at first**, for a readable name on clothing or work. It is renamed if
  the file name carries one.
- **The gates**: `check:travelrows`, `check:wizard`, `check:consistency`, `check:schema` after the ingest,
  `check:live` (fails in Phase 1 by design until Phase 2), and `npm run dependents`.
- **The ingest** (`ingest-source-material`) runs in `/implement`.
- **No NEW flag on a refresh.** An added card gets one `{ kind: 'card', … }` entry in
  `src/data/newContent.ts`, dated the merge.
- **The records and `sources.md` are uncommitted** in the working tree: stage explicit paths only.

The skill ends there. It opens no branch, edits no app code and never deploys.

## Add-card mode — one card a school does not have

Say "add-card mode", which card, and what the app says today about why it is missing (the data file's header
and the record). An old "not published" is a lead to test, never a finding to inherit.

1. **Run Step 0, Step 2, then Step 4 for that card alone**, with Part B for what is missing.
2. **Score it against *The standard* and Step 7's threshold**, live pages only.
   - **GO**: it clears the threshold.
   - **NO-GO**: say what is missing, with counts. Record the confirmed absence (Step 9) and stop. Never
     soften it.
3. **On a GO**, ask the user to confirm the card (and its title, for `credential` or `network`), write the
   record, and hand `/plan` a brief named `<short slug><card>` (for example `cannonexchanges`) with Step 10's
   standing lines, plus:
   - the card's place is fixed by the registry, so nothing is reordered;
   - **a new `credential` or `network` card needs a `TITLE_OVERRIDES` entry and its
     `cards.international-travel.<key>@<slug>` key in all ten catalogs**;
   - the Verdict question the card answers comes out;
   - a `credential` card moves the `travel-credential` Compare cell, and a trip with a homestay added to the
     ledger moves `travel-homestays`;
   - `npm run check:cardlink -- --update` when the card brings a new title;
   - the NEW `card` entry, and two phases.

## Build mode — a school with no Global Exposure section

Say "build mode" at the start, and why. This runs on its own, and it runs **inside `/add-school`'s plan for a
new school**. There, follow B1 to B6, write B7's record and `sources.md` entry, and put B7's wiring list in that
plan. Only the `/plan` handoff is skipped.

**B1 — Confirm the school** by name, city and street address on its own site, and its grade span. Read the
school's line in `sources.md` *Schools without the area*, if it has one: each fact there is a lead. SouthLake Christian was
left out by the user on 2026-12-27, so say that before researching it again.

**B2 — First pass.** [`research-brief.md`](research-brief.md) Part A, in full. Read one shipped file first for
shape and tone: `src/data/internationalTravel/charlotte-country-day.ts`, and `providence-day.ts` for a
credential.

**B3 — Second pass.** Part B, on everything the first pass did not find.

**B4 — Map onto the cards.** Read the live registry, then give each card one line: what the school can fill from
facts on live pages, and **at standard / below standard (one-line reason) / omitted**, against *The standard*.
Print the table. A card the school cannot fill is omitted and its gap becomes a Verdict question. Check
`src/locales/en.json` (`travel.*`, `cards.international-travel.*`) for shared text that names one school.

**B5 — The go / no-go.** Print the school's counts beside the bar:

```bash
node .claude/skills/global-exposure/survey.mjs --bar
```

**The bar is the thinnest shipped school, computed on the day, never a number in this file.** Count facts on
live pages only, and list what an archive copy holds on a separate line. Three tests:

1. a **live** page on travel, exchange or global study;
2. at least **half the trips of the thinnest shipped school**, rounded up, each with a destination and a school
   year (on 2027-01-02 that was half of Cannon's 5, so 3);
3. **two more cards** that can be filled, besides `trips` and `verdict`.

| Verdict | When |
|---|---|
| **GO** | all three hold |
| **GO, thin** | test 1 holds and one of the other two fails. Show the counts; the user decides |
| **NO-GO** | no live page names a trip, an exchange or a credential; or tests 2 and 3 both fail |

**Before a NO-GO, offer one deeper pass.** A deeper pass that confirms the gaps is a useful result. Record a
NO-GO in `source-material/international-travel/_shared/<School> - International Travel - No-Go <YYYY-MM>.md`,
**never in a folder named for the school**: that folder is what turns the section on.

**B6 — Re-verify, then ask once.** Re-open the page behind every fact the cards would print. Then one
`AskUserQuestion` round: proceed? Which omitted cards they agree with, a title for `credential` and `network`,
and anything that fits no card.

**B7 — The record and the brief.** Write `… - Source URLs.md` in `research-brief.md`'s record format, add the
school's entry to `sources.md` (and take its line out of *Schools without the area*), then invoke `/plan` as
`<short slug>global` (for example `gastonglobal`). The brief carries the slug, the record, B4's table, the
user's decisions with their date, every fact sourced from a third party, the privacy rules, Step 10's standing
lines, and the wiring:

- the data file `src/data/internationalTravel/<slug>.ts`, modelled on Country Day's, and its import and
  `PROGRAMS` entry in `src/data/internationalTravel.ts`;
- the ingest, which puts the area on the page once the school's folder exists;
- **for a school with grades 9 to 12, six `travel-*` cells** in `src/data/metricValues.ts`, each with a tooltip,
  and any new destination classified in `check_travel_compare_rows.mjs`;
- **for a school that ends at grade 8, no Compare cell at all.** It is not a Compare column on this topic, and
  `check:travelrows` fails if a cell is added. Its destinations still have to be classified. **One known limit
  to put to the user in that plan:** the Start Here wizard reads only the `travel-countries` cell, so it would say
  "Not in our travel research yet" about a school whose own page shows its trips. Changing that is app work
  (`src/lib/startFacts.ts` and `startMatch.ts`);
- a `TITLE_OVERRIDES` entry and its key in all ten catalogs for each `credential` or `network` card;
- one `{ kind: 'area', … }` entry in `src/data/newContent.ts`, dated the merge. A brand-new school's own
  `school` entry covers it;
- `npm run schema`, the README's list of schools, and two phases, with the school spliced into the
  `international-travel` work files.

## All-schools mode (`--all`)

`/global-exposure --all` runs the refresh for **every school that has the area**, one after another, and hands
over one plan. **Run it in April and in early October.** Spring is when a Middle School list for next year goes
up. Early October is when most trip pages are up, and they come down within weeks.

**⛔ Every school gets the full single-school pass** (user, 2027-01-02, on `/course-offerings`: a light sweep
does not get all the data). A school's result must be the one `/global-exposure <school>` would have given the
same day. **When time or tokens run short, cover fewer schools in the sitting, never less of a school.**

**The one safe skip** is re-reading an archive copy, or a PDF whose SHA-256 is the one in the record. A page is
always read again. A PDF with the same hash does not show that no newer one is posted: Step 3 still runs.

**Which schools.** Every school the survey marks `REFRESH`, in `schools.json` order. Work the list out on each run.
`--all` with a school named contradicts itself: ask which the user meant.

**Before the first school:**

1. **Chrome** (Step 0). If it drops out partway, stop and ask the user to reconnect it.
2. **Open plans.** Read `INDEX.md` for an unimplemented plan that changes any school's Global Exposure. Name it
   and ask, or two plans will edit the same rows.
3. **The progress file**, `reports/global-exposure/all/PROGRESS.md` (ignored by git). If one is there, this run
   **continues** it. If it is over 30 days old, ask whether to continue or start again.
4. **The survey**, with no school, saved into the progress file as the starting state.

**Then, one school at a time, finish all of this before opening the next:**

1. Re-read Steps 2 to 9 of this file and the school's `sources.md` entry. By the fourth school the start of the
   conversation has been summarized, and every school reads differently.
2. Run Steps 2 to 7. **Hold Step 8's questions** in the progress file.
3. After **each card**, write its line in the progress file: pages read, counts before → after, findings by class.
4. Write the record and the `sources.md` entry (Step 9), a no-change result included.
5. Mark the school **done** and print its short report.

**A school is done only when every card it has carries a line.** A page that would not open is tried again at the
end. If it still will not open, the school is **done, with unchecked pages**, each one named in the final report.
Never list such a card as "no change".

**Then a quick look at each school without the area**: its menu, its news board and one search of its domain.
Report only "now publishes trips" (with the address) or "nothing seen at this depth". It is not a build, and it
never says a school has no trips.

**The user's calls, in one round at the end**: every school's Step 8 questions, four to a question, and the
Compare year.

**⛔ The Compare year is the user's call.** "Trips abroad, 2026–27" shows one school year for every school. Moving it
**empties the cell of every school that has not posted the new year**. Ask only when at least half the schools with
the area have posted it, and show a table first: each school's cell today and its cell after. If the answer is yes,
the brief moves `TRAVEL_YEAR` in `scripts/check_travel_compare_rows.mjs`, the `travel-trips` label and note, and every
value, sub-line and tooltip in that row, in one change. Until then a new year's trips go in the ledgers and that row
does not move.

**Stopping and picking up again.** A whole run can use more than one usage limit, and that is expected. Typing
`/global-exposure --all` again continues from the first card without a line. First check that each done school's
record still holds this run's dated entry: the files are uncommitted and the working tree is shared.

**The report** is one table, a row per school: cards, trips and school years before → after, the newest cycle, and
findings by class. Then Step 10's detail for each school where something moved. **Never report an unfinished run as
finished**, and never list a school not yet reached as "no change".

**One plan for all of it**, `allglobal<mon><yy>` (`allglobalapr27`), with a section per school. If the user wants the
finished schools shipped first, hand those over, mark them **handed off** in the progress file, and give the other
plan a different name. Delete `reports/global-exposure/all/` once the last plan is written.

## Cycles-only check (`--all --cycles-only`)

The quick look, for "has anyone posted next year's trips?". It is not a refresh, and **it cannot say a school is
unchanged**.

Run the survey with no school. Then, for every school that has the area, open its main trip pages from `sources.md`
and run Step 3's four places for a newer cycle. Print one row per school: **new cycle posted**, **page gone or moved**,
or **nothing seen at this depth**. Name any live trip page with no archive copy.

Write one record, `source-material/international-travel/_shared/All Schools - International Travel - Cycle Check
<YYYY-MM>.md` (on one line; `_shared` is not a school, so the ingest gives it no section), and update the addresses and
dates in `sources.md`. End by naming the schools due a full run. It asks nothing, plans nothing and compares no facts.

## Traps, each from a real run

> **"Could not load" is a reason to retry.** The deep research said Country Day's Middle School page would not load. It
> loaded at once, and it was the richest page in the area. The same happened with two of Charlotte Christian's packets
> and Charlotte Latin's whole Google Site.

> **The trip pages came down after sign-up closed.** Providence Day removed all four 2027 pages. Two have no archive copy.

> **The year in a page's address is not the travel year.** Providence Day's `-2026-us` pages were 2027 trips.

> **The page shows one cycle and overwrites the last.** Country Day's two missing years went that way.

> **A packet lists trips offered, not trips that ran.**

> **An older packet was linked from a different page.** Charlotte Christian's 2025 packet was only on the parents' page.

> **A list of places with no year is not a year's trips.** Charlotte Latin's overview page mixes years.

> **A certificate has two names.** Cannon's program page and its catalog disagree. Use the program's own name.

> **A domestic trip is not a country.** New Mexico was once counted as one, which is why the check has `DOMESTIC`.

> **A tooltip names places the check cannot read.** A new homestay moves the number and the gate goes green while the
> tooltip still lists the old towns.

> **A story about a trip is full of names**, in the text, the captions, the file names and sometimes the address. Record
> the trip.

> **A school folder with one file in it turns the section on.** That is why a NO-GO goes in `_shared/`.

## Deliberately cannot

- Edit `src/**`, a locale catalog or any generated file.
- Print a fact the record does not mark live or archive.
- Count an archive copy, a removed page or an AI report toward a go / no-go.
- Move the Compare year, remove a dropped fact or add a card without the user.
- Say a trip was cancelled because its page is gone.
- Name a student.

## Related

- [`/course-offerings`](../course-offerings/SKILL.md): the model for the modes, `sources.md` and the survey.
- [`/site-recheck`](../site-recheck/SKILL.md): the whole school against its site. Use it after a site rebuild.
- [`/faith-life`](../faith-life/SKILL.md): mission trips sit on its service card, and may be named on both.
- [`/add-school`](../add-school/SKILL.md): a new school's plan follows *Build mode*, B1 to B6, then B7's record, `sources.md` entry and wiring list.
- [`src/data/internationalTravel/README.md`](../../../src/data/internationalTravel/README.md): the data rules.
