---
name: summer-refresh
description: >
  Move one school's whole Summer Programs area to the newest summer the school has published,
  correct it within the same summer, or build the section for a school that has none. Asks which
  school if not given and refuses a school that is not in the web app. Build mode (a school with
  no Camp Catalog or Cost Planner): reads the school's live summer pages, scores a go / no-go
  against the sections already shipped, and on a go hands /plan a build brief. Refresh mode (any
  other school): reads the
  school's own LIVE summer pages and its camp brochure or catalog in Claude in Chrome, then
  works out one of three outcomes: the school has posted a new season (a season roll, always
  put to the user; a Schedule Builder school's Catalog, Cost Planner and builder roll together
  or not at all), the current season's facts changed (a same-season correction), or nothing
  changed. For a school without the Summer Schedule Builder, it offers to assess the builder
  on the same slate: a GO joins the same plan, and a NO-GO is recorded in the research record.
  Checks every summer surface against what it read (the Camp Catalog, the Cost
  Planner, the builder data, the four summer Compare cells and their row notes, the Compare
  category wiring, After School's summer box, the Financial Aid hidden-cost summer line,
  School at a Glance acreage, every summer citation, and any other card that restates the
  summer), walks each dropped fact with the
  user, writes the research record and hands /plan a two-phase brief. `--all` is a light sweep
  that names which schools have posted the next summer. Tells the developer to turn on the
  Claude in Chrome extension first, because most roster sites answer scripted fetches with a
  Cloudflare challenge. Use when the user types /summer-refresh, or asks to "refresh
  <school>'s summer camps", "add the Summer Programs section for <school>", "has <school>
  posted next summer", "is <school>'s summer data
  current", "which schools have posted summer 2028". This skill writes ONLY source-material
  and the plan (via /plan), never app code.
---

# /summer-refresh — from a school's live summer pages to a refresh plan

The flow is **school → survey → read what the app holds → read the live pages → the season
question → the builder question (a school without it) → transcribe or diff → every surface
against it → dropped-fact walk → records → report → `/plan` → `/implement`**.

It distills five summer refreshes that were done by hand, four of them inside Schedule
Builder plans. Read their Part A and Implementation notes when a case here is unclear:

- `.claude/plans/schedulebuilder.md` (PR #606): Providence Day, 2026 → 2027.
- `.claude/plans/cannonschedulebuilder.md`: Cannon, the full 2026 slate.
- `.claude/plans/charlottechristianschedulebuilder.md` (PR #614): Charlotte Christian, 2026 →
  2027. After School's summer box was missed until `check:live` failed.
- `.claude/plans/charlottelatinschedulebuilder.md` (PR #616): Charlotte Latin, 2026 → 2027,
  from a catalog on Issuu that the school's own site did not link yet.
- `.claude/plans/ccdsummer2027.md` (abandoned for this skill, kept as the worked example):
  Charlotte Country Day, 2026 → 2027. It lists every surface for one school and most of the
  traps below.

**Why summer gets its own pass.** Every school's summer rolls once a year, in the months
from December to April when schools post the next season. Up to ten places in the app
restate it, and each refresh above rediscovered them by hand. A stale season is the most
visible kind of stale on the page: a parent planning summer 2027 sees 2026 dates and prices.

**Division of labor.** This skill owns every season roll and same-season correction of the
summer area, a builder school's builder data included. It also offers the builder to a school
that lacks it (Step 4b), scored by `/summer-schedule-builder` Steps 3–5, whose transcription
rules and shape table are used here by reference. `/summer-schedule-builder` remains the way
in when no refresh is wanted, and a school that already has the builder is refreshed here.

## Hard constraints

- **Only schools in the web app.** The slug must be in `src/data/schools.json`; a brand-new
  school is `/add-school`'s job. **The repo picks the mode, never the user:** a school whose
  `src/data/summer/<slug>.ts` has a `catalog` or a `costPlanner` is a refresh. A school with
  neither is **build mode**, and goes to that section.
- **This skill writes no app code and runs no ingest.** Its outputs are
  `source-material/**/*.md` records and a `/plan` handoff. `/implement` ingests.
- **Only the school's own pages and documents are evidence**: its summer site, its program,
  session and camp pages, and the brochures and catalogs it publishes as its own (on its own
  domain, Issuu, a Google Doc it links). A third-party camp listing, a search snippet or a
  Wayback copy is a lead, never a fact.
- **Every URL is confirmed in Chrome, never by `curl` or WebFetch.** Roster sites answer
  scripted fetches with HTTP 403 and a Cloudflare challenge, so a scripted check reports a
  live page as down.
- **The live page beats the PDF, unless the user decides otherwise for that school.**
  Providence Day's brochure-first rule (review pass 1, 2026-12-20) is the user's decision for
  Providence Day only. Anywhere else, a live page that disagrees with the brochure goes to the
  user with both values and both URLs.
- **Two of the school's pages that disagree are recorded, never reconciled.** Both values,
  both URLs, a dev-only `verify` flag in the brief. **A page written for camp directors or
  staff is not parent evidence**: Country Day's Camp Leaders page priced half days $300 / $240
  against the family pages' $310 / $250 (2026-12-21). The family pages go on the card.
- **Ask before downloading a PDF**, naming the file, its URL and its size. The permission is
  per session. Read every downloaded file yourself before relying on it. PDFs stay gitignored
  beside the record.
- **Figures are copied char-for-char**: dates, prices, hours, grade and age labels.
- **Counts come from a script, never by hand**: rows, distinct names, offerings, weeks,
  priced rows, camp-week totals.
- **The season roll is the user's call, every time** (Step 4). So is each dropped fact
  (Step 7). This skill never decides either.
- **Student names.** The Student-name standard in `CLAUDE.md` binds every record this skill
  writes and every subagent it briefs. No student is named: a brochure photo caption, a camper
  testimonial or a counselor-in-training name is withheld as `[name withheld]` or the role.
  **Look at any summer photo before it ships** for a readable name on a shirt, a label or a
  piece of work. Put the rule in every brief.
- **Research bookkeeping is dev-only.** What this skill could not open or confirm goes under
  `## Method` in a record and into a `verify` flag in the brief (`src/lib/flagVisibility.ts`:
  `verify` renders on the dev server only; `gap` and `stale` reach parents). Never into a
  parent-facing sentence.
- **Never deploy.**

## The surfaces a summer refresh touches

This is the checklist for Steps 2 and 6. `scripts/data_dependents.json`'s `summer-programs`
entry is the source of truth for what restates a school's summer: when it gains an entry,
this table is behind, so read the registry each run.

| # | Surface | Where | Held by |
|---|---|---|---|
| 1 | **Camp Catalog**: `headline`, `subhead`, `intro`, `categoryFilters` and `gradeFilters`, every row in `camps`, `flags`, `sources` | `src/data/summer/<slug>.ts` → `catalog` | `check:consistency` R3 (a count before "camps" in `intro` or `headline` must equal the row count or the distinct-name count; a `' · four-day week'` suffix is the same camp), R14, R15 |
| 2 | **Summer Cost Planner**: `headline`, `subhead`, `maxWeeks`, `defaultWeeks`, `tiers`, `addons`, `fees` and fee notes, `aside`, `flags`, `sources` | `src/data/summer/<slug>.ts` → `costPlanner` (types `PlannerTier`, `PlannerAddon`, `PlannerFee` in `src/data/summerPrograms.ts`) | `check:summerbuilder`, for a builder school (the builder's rates equal the add-ons and the fee) |
| 3 | **Summer Schedule Builder data**, for a school that has it: its own `headline`, `subhead`, `aside`, `fees` (the "How this is priced" notes), `flags` and `sources`, which name the season and its dates; `season` (year and every session's camp days), `rates`, `lunch`, `hours`, `registrationPer`, `registrationRise`, and every row's builder fields (`amount`, `gradeMin`/`gradeMax` or `ageMin`/`ageMax`, `offerings`, `run`, …) | `src/data/summer/<slug>.ts` → `scheduleBuilder` and `catalog.camps[]` | `check:summerbuilder`, `test:summerbuilder`, `audit:summerbuilder -- --school <slug>` |
| 4 | **Four Compare cells**: `summer-weeks`, `summer-camps`, `summer-ages`, `summer-care-span`, each with its value, its comment and its `quals` text; plus the **row `note`s** of `summer-weeks` and `summer-camps`, which name the season most schools are on and the schools on another | `src/data/metricValues.ts` (search `key: 'summer-weeks'` and the three after it) | — (no gate: read every cell by hand) |
| 5 | **Compare summer category cells** | `src/lib/summerMatrix.ts`: `SUMMER_CATEGORY_ALIASES` (filter label → row), `SUMMER_OVERRIDES` (row → a camp name in the catalog), `SUMMER_CATALOG_NOTES` (`'sample'`, `'archive'`, `'sportsOnly'`) | `check:matrices` **exits 1** on an override naming a camp the catalog lacks, or a filter label with no alias; it notes an alias no school uses |
| 6 | **After School's summer box** (`coverage.summer.season`, the chip, and `coverage.summer.text`), plus any fact, strength or watchout that restates summer (dates, care rates, a registration portal, summer financial aid) | `src/data/afterSchoolPrograms/<slug>.ts` | the `summer-programs` dependents entry; `check:live` fails after any English change until Phase 2 re-splices it |
| 7 | **Financial Aid "hidden costs" summer line**, where a school has one: Gaston Day ("Summer camps · $140–$300/week, plus wrap-around care"), Trinity ("Summer camp — Wildcat Summer Camp, 2026 season · $225–$785 per camp", plus a sentence naming the season), Charlotte Prep ("Summer camp — $175 to $600 a week (2026)"). Find it with `grep -n -i summer src/data/financialAidReports.ts` inside the school's block. Davidson Day's "Summer programs · no rate" is not a summer surface: it has no summer area | `src/data/financialAidReports.ts` | the `summer-programs` dependents entry |
| 8 | **School at a Glance acreage**, when the summer record is where the campus acreage came from (Cannon: 65 acres) | `src/data/schoolGlance/<slug>.ts` | the `summer-programs` dependents entry |
| 9 | **Citations**: every summer URL the app cites, in the files above and in the records | every `sources` and `url` on surfaces 1–8 and 10 | `/site-recheck`'s five classes (Step 3) |
| 10 | **Any other card that restates the summer**: a fact naming the school's camps, its summer season or a summer program's price. As of 2026-12-21: Gaston Day's Arts area, on two cards (the "Summer arts camps" fact on The PS–12 Arts Ladder: Thespian Camp and its partner camps "in the summer catalog"; and a Thespian Camp entry with `season: 'Summer'` on Theatre & the Blumeys); Gaston Day's College Support card (summer tutoring "at $30/half-hour"); Hickory Grove's College Support card (the College Admissions Boot Camp, twice, "in the Summer 2023 catalog"); Carmel Christian's Faith & Spiritual Life card ("In summer 2026, camps paused for the church’s Vacation Bible School week"). Always found by the Step 2 grep, never by this list. Charlotte Latin's Global Exposure "summer programs" are travel programs, not camps, and are not a summer surface | any other `src/data/<dir>/<slug>.ts`: today `artsPrograms/gaston-day.ts`, `collegeSupportPrograms/gaston-day.ts`, `collegeSupportPrograms/hickory-grove-christian.ts`, `faithLife/carmel-christian.ts` | the `summer-programs` dependents entry (Arts, College Support, Faith & Spiritual Life) |

Two mechanics make the records safe to write:

- **Any record title is safe.** `RULES['summer-programs']` in `src/lib/metrics.ts` folds
  every slice of a summer record onto one key (`redesign-research`), so a new heading can
  never become an orphan card.
- **A sweep record is safe too.** The ingest skips folders that start with `_`
  (`.claude/skills/ingest-source-material/build_docs.py`), so a record in
  `source-material/summer-programs/_shared/` never becomes a school.

## Step 0 — Claude in Chrome is required

Tell the developer to turn on the Claude in Chrome extension before anything else. If it is
not connected, ask them to turn it on; never fall back to WebFetch. Load the browser tools,
open one tab and pace requests as `/site-recheck` Step 0 says
(`.claude/skills/site-recheck/SKILL.md`):

- one `ToolSearch` call for the whole tool set;
- one tab, kept open for the run, closed at the end;
- a long script runs async, with its results parked on a `window.__summerrefresh` object and
  read back in a second call;
- **about 2.5 seconds between requests to one host.**

Three summer habits on top of that:

- **Read `textContent`, not `innerText`.** Summer sites hide most of their content: Country
  Day's camp list sits in closed accordion panels, and camp details open in pop-ups. Open
  every panel and pop-up, or read the hidden markup.
- **Check the school's Issuu publisher page** (and the "More from" list under its last
  catalog) for a catalog the school's own site does not link yet. Charlotte Latin's 2027
  catalog went up on Issuu on December 10, 2026 while its summer site still showed 2026.
- **An Issuu flipbook has no text layer.** Open its page images
  (`image.isu.pub/<id>/jpg/page_N.jpg`) in Chrome, enlarge them with CSS and read them as
  screenshots. The zoom action ignores scroll offsets.

## Step 1 — Which school, and the survey

Ask which school if not given. Resolve it to a slug in `src/data/schools.json`. `--all` runs
the sweep in the *`--all` mode* section instead.

Run the survey and print what it says:

```bash
node --experimental-strip-types .claude/skills/summer-refresh/survey.mjs --school <slug>
```

It is read-only and prints, for the school: Catalog rows, priced rows, rows with `weeks` and
distinct names; the years in the Catalog and Cost Planner headline and subhead; whether a
Cost Planner and a Schedule Builder exist (with `season.year`); the Compare note; any
override camp missing from the catalog and any filter label with no alias; the four Compare
cells; the years in each summer record's H1; and After School's summer box. Without
`--school` it prints every school and both Compare row notes. A record H1 with no year
("H1 years —") means the season is in the record's provenance header instead: read it.

**If the survey says "BUILD MODE", go to *Build mode* now.** Steps 2 to 9 are for a refresh, and
build mode names the parts of them it uses.

Then:

- **Read `.claude/plans/INDEX.md`** for a plan touching this school's summer that is not yet
  implemented (a builder plan, a consistency round, an earlier refresh). If one exists, say so
  and ask whether to go on.
- **Name the surfaces this school has**, from the table above: builder or not; After School
  summer box or not; a Financial Aid summer line or not; a Glance acreage that came from the
  summer record or not; another card that restates its summer or not (Step 2's grep); its
  `SUMMER_CATALOG_NOTES` entry if any (see *Special cases*).

## Step 2 — Read what the app holds

Before touching the site, read every surface the school has, with `file:line` for each value
the refresh could move:

- the whole `src/data/summer/<slug>.ts`, its header comment included;
- the school's four Compare cells (value, comment, `quals`) and both row notes in
  `src/data/metricValues.ts`;
- the school's entries in `SUMMER_CATEGORY_ALIASES` (its filter labels), `SUMMER_OVERRIDES`
  and `SUMMER_CATALOG_NOTES` in `src/lib/summerMatrix.ts`, and that file's header comment if
  it describes this school;
- `src/data/afterSchoolPrograms/<slug>.ts`: `coverage.summer`, then grep the file for
  `summer`, `camp` and the registration portal's name;
- the school's block in `src/data/financialAidReports.ts`, grepped for `summer`;
- `src/data/schoolGlance/<slug>.ts`, if the summer record supplied a fact there;
- **every other module for the school**, for a card that restates its summer (surface 10):
  `grep -n -i "summer\|camp" src/data/*/<slug>.ts`, skipping `summer/`,
  `afterSchoolPrograms/` and `schoolGlance/` (read above). A coach who "directs the summer camp
  program" is a staff fact, not a restatement; a fact naming its camps, a summer program's
  price, or a summer season is (Carmel Christian's faith card: "In summer 2026, camps
  paused …");
- `scripts/data_dependents.json`, entry `summer-programs`;
- **every record in `source-material/summer-programs/<slug>/`**: its season year, its
  `## Sources & Where to Verify`, its TO VERIFY list and every `## Method` entry. Note which
  commit holds the current tables (`git log --oneline -- <record>`).

**If the record already holds a newer season** than the app, uncommitted or committed by a
plan that never shipped (Country Day's 2027 record, written 2026-12-21 and left uncommitted
for this skill's first run), it is the starting point. Step 5 re-verifies it against the live
pages rather than transcribing again.

## Step 3 — Read the live pages

Read, in Chrome, and record every URL with the date read:

1. the summer home or landing page;
2. every program, session, week and camp page, from the school's own navigation, never
   guessed;
3. the rates, care, lunch, terms, refund and registration pages, and the registration
   portal's public page (CampDoc, UltraCamp, CampBrain, …) if the school links one;
4. the brochure or catalog, after asking (Hard constraints), and the school's Issuu page.

Then the **citation census**: every summer URL the app cites (the `sources` on surfaces 1–3,
the URLs on surfaces 6–8 and 10, and the record's Source URLs). Class each one with `/site-recheck`
Step 3's classes, **live, redirected, moved, reduced, gone**, under its traps: an HTTP 200
proves nothing without the page title and one sentence of content, and a redirect to the
homepage or the summer hub is **gone**. Look a gone or reduced page up in the Wayback CDX
index as a lead. Print: cited N · live · redirected · moved · reduced · gone. Country Day's
Camp Ready and Swim Camps pages were 404 on 2026-12-21.

**Decide the season on the pages.** The rule is `/summer-schedule-builder`'s: **the coming
summer if the school has posted it, else the newest season it has published, up to two
summers before the coming one.** In December 2026 the coming summer is 2027, so 2026 and 2025
qualify and 2024 does not; an older season is a lead. The pages are on one of:

- **the same season as the app** → Step 5, diff;
- **the next season, posted** → Step 4;
- **no summer found** (the pages are gone, or show only a season older than the two-summer
  window) → the dropped-fact walk decides each card's facts (Step 7), and the report says so.
  **Except a school whose `SUMMER_CATALOG_NOTES` entry is `'archive'`** (Hickory Grove): its
  catalog is already an older season, shipped by the user's decision, so nothing is walked.
  The report says the pages still show no newer season (*Special cases*).

## Step 4 — The season question

**Same season:** say so in one line and go on.

**The next season is posted: stop and ask** with `AskUserQuestion`. First name the other
schools already on that season (from the survey's Catalog years and record H1s, and the two
row notes), because both Compare row notes list them and a roll adds this school.

Offer these options, with their consequences written out:

1. **Roll now.** Every surface the school has moves to the new season: the Catalog becomes
   the new slate, the Cost Planner its rates, the four Compare cells and both row notes, the
   matrix wiring, After School's box, the Financial Aid line, and every citation. For a
   builder school, **the Catalog, the Cost Planner and the builder roll together or not at
   all**: they are one list, and `check:summerbuilder` holds them equal.
2. **Wait.** Only same-season corrections ship now (Step 5's diff against the current
   season's pages, where they still stand). The new season goes in the record for later.
   Nothing is lost and no gate breaks.
3. **Roll with engine work** (builder schools only, and only when the shape check finds a
   gap). Run `/summer-schedule-builder` Step 4's shape table against the new slate. A school
   whose new season no longer fits (a new lunch rule, care sold by the day, a second day
   frame) cannot roll its builder on data alone. This option rolls it with the engine change,
   through that skill's design-first route: the UX-design standard in `CLAUDE.md`, the design
   project first, a `node --test` case per new rule, and every other builder school's totals
   unchanged. Say which shape rows fail.

Option 3's shape check is for builder schools. For a school without the builder, Step 4b asks
whether to assess it.

## Step 4a — Can a missing card be built now?

**Every refresh asks this, whatever else it finds** (user, 2026-12-27). The survey's "Missing cards"
line names what the school lacks. A card was usually left out because the school had not published
something, so check whether it has now:

| Missing | It can be built when the live pages publish |
|---|---|
| **Camp Catalog** | camps that count, by *Build mode* B5's rule and bar |
| **Cost Planner** | at least one weekly (or per-session) price and the number of weeks. **Open one camp's own registration page before deciding**: prices are often only there |
| **Schedule Builder** | Step 4b decides |

- **Read why it was left out first**, in the record's NOT PUBLISHED list and the school's plans, and
  check that exact gap.
- **The new card is on the same season as the others.** If the user chose "Wait" in Step 4, a price
  from the next season cannot fill a Cost Planner beside this season's Catalog.
- **It can be built:** say what it would hold, with counts, and ask **"Add it (Recommended)"** or
  **"Leave it out"**, in the same call as Step 4b's question when both apply. An added Cost Planner
  makes the school eligible for Step 4b.
- **It still cannot:** no question. The report says what is missing, and the record gets a dated line
  under `## Method`, so the next run checks that gap first.

An added card is data on a card the app already has, so it needs no design step. Its figures follow
Step 6 item 2, and Step 9 says how it is flagged.

## Step 4b — The builder question

**When it applies.** The school has a `catalog` and a `costPlanner`, or gets the missing one in
Step 4a, but no `scheduleBuilder` (the survey says which). The season the cards will show after this run must be one the builder
may be built on: the coming summer, or the newest season published up to two summers back, the
rule both skills share. So it is **not offered when the user chose "Wait"** in Step 4 while the
next season is posted: `/summer-schedule-builder` never builds on a past season once the coming
one is posted. The report says the builder can be assessed when the roll happens. A school
still without a Cost Planner after Step 4a never reaches this step.

**Ask, never assume.** One `AskUserQuestion`, asked once, here: **"Assess the Schedule Builder
too (Recommended)"** or **"Skip the builder"**. It is asked whatever Step 5 later finds: a
season roll, a same-season correction or no differences.

**The extra facts the builder needs.** Step 5 already transcribes by `/summer-schedule-builder`
Step 3's rules. On "Assess", make sure this skill's Step 3 reading of the live pages also
holds the following. Read them in Chrome now, since Step 3 is already done:

- every session's camp days, and each row's block (morning, afternoon, full day or its own
  hours) in each session;
- the lunch rule, verbatim, and every lunch option with its price;
- the registration fee and whether it is per family, per camper or not stated;
- short-week care rates, and a combined-care rate if published;
- the date age is counted on, if the school publishes one.

**Scoring waits for Step 5**, which transcribes or diffs the slate the score counts. At the end
of Step 5, score it by `/summer-schedule-builder` Steps 4–5: print its counts and each
shape-table row as fits or gap. Then:

- **GO:** ask **"Include the builder in this plan (Recommended)"** or **"Leave it out"**.
- **GO with engine work:** ask **"Include with engine work"** or **"Leave it out"**. Including
  it means the UX-design standard in `CLAUDE.md` (the design project first), a `node --test`
  case per new rule, and every other builder school's totals unchanged, as
  `/summer-schedule-builder` Step 4 says.
- **NO-GO:** no question. Record it (Step 8) and report it plainly, with what would turn it
  into a GO.

**Worked example: Charlotte Prep, 2026-12-22 (plan `prepsummerrefresh`).** A NO-GO on its 2027
slate. The five gaps:

- no grade label fit the builder's grade model (rising Primary sits below TK);
- the Nike camp is listed by age;
- care is $52 a week in the four-day week;
- lunch is included and never sold;
- no registration fee is published.

Listing by age instead did not help: only starting ages are published.

## Step 5 — Transcribe or diff

**A season roll transcribes.** Transcribe every camp row of the new season by
`/summer-schedule-builder` Step 3's rules (`.claude/skills/summer-schedule-builder/SKILL.md`):
one brochure row is one catalog row; session marks by x-coordinate, verified on a rendered
page; multi-week camps in merged cells; NEW by colour; names that lost punctuation; rising
grades or ages; the registration fee basis; single-sex marks; one spelling per camp or the
user decides; every row checked against its camp page both ways. Apply them by reference;
they are not repeated here. A non-builder school still gets a full transcription: the
Catalog mirrors the full slate whenever the school publishes it, and drops its `'sample'`
note once it does.

**A same-season run diffs.** Read every row and every rate against the live pages and class
each fact:

| Class | Meaning |
|---|---|
| **CHANGED** | the page says it differently now: old (the app) → new (the page, char-for-char), URL, date |
| **NEW** | a camp, a session, a rate or a fact the page now publishes that the app lacks or marks not published |
| **DROPPED** | the page no longer shows it. Goes to Step 7 |
| **DISAGREEING** | two of the school's own pages state it two ways. Both recorded, never resolved |

**With no differences**, say so in one line ("No differences: <School>'s summer data matches
its live pages as of <date>.") and stop, unless Step 4a adds a card or Step 4b's answer was
"Assess". An added card is planned even when nothing else changed. For "Assess", score the
builder first, as below. A NO-GO or "Leave it out" ends the run, with the assessment recorded
(Step 8). An included GO plans the builder alone. When the run ends with no plan, the report
names the uncommitted record (Step 8).

Both modes, by script:

- **Compute every date's weekday.** Country Day printed "June 1–5*" and "June 12–16" for
  2027, and June 5 and June 12, 2027 are Saturdays. A printed range that starts or ends on a
  weekend goes to TO VERIFY and to the user, with the week the other pages imply.
- **Compare every category heading's "(N camps)" with the camps listed under it.** Country
  Day's 2027 Science heading said 8 and listed 7. A mismatch goes to TO VERIFY; the card's
  counts come from the listed rows.
- **Split a camp that runs in both four-day and five-day weeks at different prices** into a
  five-day row and a `'<Camp> · four-day week'` row. R3 strips that suffix when it counts
  distinct names, so the split costs nothing there.
- **Count rows, distinct names (after the split suffix), camp-week offerings and weeks.**
  These feed the Catalog intro and the Compare cells.

**Then score the builder**, if Step 4b's answer was "Assess", as Step 4b describes.

## Step 6 — Every surface against it

Walk the surface table row by row and write **old → new**, with `file:line`, for every value
that moves. For each surface, these are the traps:

1. **Catalog.** Never let a number sit before "camps" in `intro` or `headline` unless it is
   the row count or the distinct-name count. On a complete slate, R3 flags any `<N> camps`
   or `<N>-camp` that is neither ("more than 150 camps" fails). On a sampled catalog, whose
   intro says "N of the M … are listed", R3 checks that sentence alone (N against the rows,
   or the distinct names when it says titles or distinct), and every other count passes
   unread. Either
   way it lets "150+ camps" through only because its pattern needs a space or hyphen right
   after the digits. So passing R3 proves nothing: a marketing figure still reads as the
   size of the list beneath it. Write the school's
   marketing count as the school's claim, in other words ("the school markets 150+
   offerings"). Category filters are the
   school's own categories, verbatim, without their "(N camps)" counts. A past-season
   Catalog carries a `stale` flag naming the season.
2. **Cost Planner.** Tiers, add-ons and fees from the new season's rates page. **The
   registration fee's basis is never inferred**: write "per camper" or "per family" only
   where the page says so. Cannon never says (`registrationPer: 'unstated'`), and Country
   Day's 2027 pages dropped the "each camper" its 2026 planner carried. **A lunch rule can
   change between seasons**: Country Day sold $30 Lunch Care in 2026 and sells no lunch in
   2027, so the lunch add-on and its fee note go. Short-week care rates, a combined-care
   rate and a rising fee are fee notes, copied char-for-char.
3. **Builder** (builder schools). The builder's own `headline`, `subhead`, `aside`, `fees`,
   `flags` and `sources`: its subhead and aside name the season, its dates and the
   registration opening (Cannon's: "These are Camp Cannon’s 2026 camps and prices"), so they
   roll with it. Then `scheduleBuilder.season` with every camp day, `rates`, `lunch`, `hours`,
   `registrationPer`, `registrationRise`, and every row's builder fields.
   `check:summerbuilder` holds them to the Catalog and the Cost Planner, and the add-on ids
   the builder reads (`before`, `after` or the tier ids, the lunch-option ids) must survive
   the Cost Planner rewrite.
4. **Compare cells.** `summer-camps` keeps the school's counting basis (camp-week offerings
   or rows or names, as its comment says) and its `quals` say which; never switch a school's
   basis in a refresh. Every cell comment and `quals` sentence that names a season, a date or
   a week count moves with it. **Both row notes**: they state the season most schools are on
   ("in summer 2026") and list the schools on another ("Providence Day’s, Charlotte
   Christian’s and Charlotte Latin’s figures are from summer 2027"). Add this school to the
   list, and once most schools are on the newer season, put the brief's attention on turning
   the sentence round (the newer season as the base, the stragglers listed).
5. **Matrix wiring.** An override must name a camp still in the catalog: Country Day's 2027
   slate lost five of its nine override camps. When the school's categories change, wire
   each new filter label through `SUMMER_CATEGORY_ALIASES` to an existing row, cut overrides
   the aliases now cover, and delete an alias no school uses any more (grep every
   `src/data/summer/*.ts` for the label first). The `'sample'` note goes once the catalog is
   the full slate. Update the file's header comment if it describes the school.
6. **After School.** The `coverage.summer.season` chip (`'JUN–JUL'` → `'JUN–AUG'` when the
   season now runs into August) and its `text`, plus any fact or watchout restating summer.
   A **registration portal** named in a watchout moves when summer moves platforms: Country
   Day's "Three portals, three logins" watchout put summer on UltraCamp, and its 2027 summer
   registers on CampDoc. Read the after-school page in Chrome before changing the
   non-summer half of such a sentence.
7. **Financial Aid line.** The price range and the season named in the label, and any
   sentence in the school's block that names the season (Trinity's "The summer camp prices
   are for the 2026 season."). The range is recomputed from the new rows by script.
8. **Glance acreage** (Cannon). Only when the new record states it differently.
9. **Citations.** A **moved** or **redirected** URL is repointed, and a new page the cards
   now rest on is added. A **gone** or **reduced** one depends on the run. In a season roll,
   judge each URL against the **new** season's facts, not the old ones. A page that keeps its
   URL across seasons and now carries the new season (Country Day's
   `https://www.charlottecountryday.org/summer` hub) stays cited, for the new facts. A page
   tied to the old season (a 2026 brochure, a 2026 camp page) that is gone or no longer
   carries anything the cards say simply leaves `sources`. In a same-season
   run, it follows `/site-recheck` Step 3: a **reduced** page's citation moves to a Wayback
   capture; a **gone** page's citation moves to a Wayback capture, or the source row names it
   as removed with no link. Either way the fact it backed goes to Step 7.
10. **Other cards** (surface 10). A camp the new slate drops, a summer price that changes or
   a season that moves moves the sentence that restates it (Gaston Day's Arts fact names
   Thespian Camp; Carmel Christian's faith card names the summer 2026 camps).

**Material that fits no existing field** (a new kind of program, a new care product with no
add-on shape) goes in a separate list for the report, with no action. A new card, tile or
field is a UX change and needs the user's approval and the design project first.

## Step 7 — The dropped-fact walk

Run `/site-recheck` Step 9 as written: for each DROPPED fact, one question with two answers,
**keep, year-tagged, with a `verify` flag** or **remove**, batched four to a call, never one
decision for the lot. A camp missing from the new slate is not a dropped fact in a season
roll: the new slate replaces the old one. A dropped fact here is a policy, a rate, a
financial-aid offer or a care option the school's pages no longer state.

DISAGREEING pairs between two pages are recorded, not asked about, **except a live page
against the brochure**, which goes to the user (the live page beats the PDF unless the user
says otherwise for that school).

## Step 8 — Records

Write everything to `source-material/summer-programs/<slug>/` before the report. Read each
record for student names before writing it. Method entries carry bare URLs with no trailing
punctuation.

- **A season roll** rewrites `<School> - Summer Programs - Camp Catalog.md` (or the school's
  existing record name) in the shape of Providence Day's record:
  `## Season & Facilities` (sessions, every camp day, missing days, hours, care window),
  `## Camp Catalog` (every row), `## Rates & Add-ons`, `## Registration & Policy`,
  `## Sources & Where to Verify` with `### Items explicitly NOT PUBLISHED` and
  `### TO VERIFY`, and `## Method` with a dated `### Transcription <year> (/summer-refresh,
  <YYYY-MM-DD>)` entry saying how the slate was read and checked. Name the commit that holds
  the old season's tables, and **keep every existing `## Method` entry**.
- **A same-season run** adds a dated `### Re-verification <YYYY-MM-DD> (/summer-refresh)`
  entry under `## Method`, with each finding's verbatim quote beside the superseded value,
  and replaces the changed tables.
- **An existing record already on the season** (Step 2) is re-verified against the live
  pages, not re-transcribed: add a `### Re-verification <YYYY-MM-DD> (/summer-refresh)` entry
  saying what still matches, what moved, and the census.
- **The user's calls** from Steps 4, 4b and 7, with the date, go in the record.
- **A builder assessment** (Step 4b), GO or NO-GO, gets a dated `### Schedule Builder
  assessment <YYYY-MM-DD> (/summer-refresh): <verdict>` entry under `## Method`. It lists what
  fits, each gap with its shape-table row and what would turn it into a GO. On an included GO
  the record also carries every builder fact: the sections `/summer-schedule-builder` Step 6
  lists (`## Season & Facilities` with every camp day of every session, missing days, hours
  and the care window; the rates; the registration fee basis), each row's block per session
  by its Step 3, the lunch rule and options, and a dated `### Transcription <year>` Method
  entry saying how the session marks were read and checked.
- **PDFs stay gitignored beside the record**, named `<School> - Summer Programs - <Year> Camp
  Brochure.pdf` so the ingest titles them cleanly.
- When the refresh touches another area's facts (After School, Financial Aid), add a dated
  `### Re-verification <YYYY-MM-DD> (/summer-refresh)` entry to that area's record for what
  was read there.

Leave everything uningested and uncommitted. `/implement` commits and ingests it on its branch.
When no plan follows (no differences, and the builder a NO-GO or left out), the report names the
uncommitted record. It goes in with the next plan that touches the school's summer, or in a
records-only PR if the user asks for one.

## Step 9 — Report, then `/plan`

Print the report, in this order:

1. **The census**: cited N · live · redirected · moved · reduced · gone.
2. **The season**: what the pages are on, and the user's call.
3. **Per surface**: old → new, with `file:line`, for each of the ten surfaces the school has.
4. **The dropped-fact calls and the DISAGREEING pairs**, with both URLs.
5. **What moves on Compare**: the four cells, the row notes and the category cells.
6. **New material with no field**, with URLs and no action.
7. **The missing cards** (Step 4a): each one added, left out by the user, or still not possible and
   why.
8. **The builder assessment**, when Step 4b ran: the counts, each shape row, the verdict and
   the user's call.

**With no differences, one line and stop** (Step 5), unless Step 4a added a card, which is then the
plan, or Step 4b included the builder: then
the plan below is builder-only, named `<slug>schedulebuilder`. When Step 4b ran and the builder
was a NO-GO or left out, the one line also gives the builder verdict (item 8) and the path of
the uncommitted record (Step 8).

Otherwise invoke `/plan` with the name `<short slug>summerrefresh` (for example
`ccdsummerrefresh`, `pdsummerrefresh`, `cannonsummerrefresh`), or `<slug>schedulebuilder`
when Step 4b included the builder, carrying: the record paths;
every finding with its `file:line` (which `/implement` re-greps); the user's calls; and these
standing lines.

**Phase 1 (English):**

- **Two-phase**: English first, then the nine prose locales.
- **Ingest** the record (`ingest-source-material`). Summer Programs is a full-substitution
  area, so `npm run check:metrics` must show no new unmatched subtopic.
- **Generate the catalog rows by a scratchpad script from the record's table**, then review
  them by hand against the record before pasting. Never type rows by hand.
- **No NEW flag** for a refresh: it changes data on existing cards (`check:newcontent`
  confirms). The one exception is a card the school did not have (Step 4a or 4b): its
  `{ kind: 'card', …, card: 'costPlanner' }` (or `'catalog'`, `'scheduleBuilder'`) entry goes in
  `src/data/newContent.ts`, and the card's row in `.claude/docs/design-sync.md` counts the school.
- **An included builder** (Step 4b) adds `/summer-schedule-builder` Step 7 items 2–10 to
  Phase 1, by reference: every row's builder fields, `scheduleBuilder`, the add-on ids the
  builder reads, the NEW flag, `audit:summerbuilder`, any engine change with its design step,
  the checks and the docs. Its checks add `test:summerbuilder`,
  `audit:summerbuilder -- --school <slug>` and a print preview. A NO-GO goes in the brief so the
  plan's notes carry it.
- **Checks**: `check:consistency` (R3, R14, R15), `check:matrices`, `check:summerbuilder`
  (and, for a builder school, `test:summerbuilder` and `audit:summerbuilder -- --school
  <slug>`), `check:metrics`, `check:cardlink`, `npx tsc -b`. **`npm run build` is expected
  to stop at `check:live`** after an English data change until Phase 2 re-splices it (every
  earlier summer plan's Implementation notes): run the later checks in the build chain on
  their own and record each result. Then `audit:mobile` and `audit:moneyrender` at default
  scope (data only: no `--all`).
- **A browser walk** of the school's Summer cards (every category chip, the Cost Planner's
  arithmetic on one sample summer, the builder if any) and of Compare › Summer Programs.
- **Stage explicit paths only.** Other records may be uncommitted in the working tree.

**Phase 2 (the nine prose locales):**

- **Splice every topic the English diff touches**: list them with `git diff --name-only
  main...HEAD -- src/data` (expect `summer-programs`, and as applicable `metric-values`,
  `after-school` and `financial-aid-report`), then run `node scripts/i18n_splice_work.mjs
  --lang <L> --topic <topic>` for each topic and locale. **Never re-extract** a real work
  file: the extractor writes `t: ''` and has no carry-over. Translate only the blank units, by
  their `of` stamp, and rebuild each overlay with `i18n_build_overlay.mjs`. A large "dropped"
  count on `summer-programs` is the old season's rows, expected after a roll. After School's
  box was missed this way once (Traps).
- **Parallel translators** each get a private scratch folder and write one output file;
  apply centrally by stamp. Give them the locale's shipped summer glossary (grade labels,
  session codes, category names, care names) and the retired strings' translations as
  terminology memory. Session codes, grade ranges, prices, dates' digits and 12-hour hours
  strings are copied as-is; a brand or program name may stay identical to English
  (`Minecraft`, Providence Day).
- **On apply, reject bidi marks and the zero-width space** (U+200B, U+200E/F,
  U+202A–202E, U+2066–2069, U+FEFF), **but allow U+200C and U+200D**: the zero-width
  non-joiner and joiner are ordinary spelling in Persian, Telugu and Bangla.
- **`check_work_integrity.mjs` reports a string-count "violation"** on every spliced file;
  that is expected (it assumes counts never change). Run its language-identity test by hand
  on the new strings, excluding U+0964/0965 (the danda Bangla shares).
- **`check:digits`** flags Arabic's dual ("2-week run" → "فترة من أسبوعين"): a deliberate
  grammatical rewording, kept.
- **Haitian Creole dates come from `HT_MONTHS`** in `format.ts` (Intl has no `ht` data);
  `audit:daterender -- --lang ht` proves them.
- `check:runtime` per locale is the resolution guard, then `check:live` and a full
  `npm run build`.

The skill ends there. It opens no branch, edits no app code and never deploys.

## Build mode — a school with no Summer Programs section

The user asked for this on 2026-12-27. Say "build mode" at the start, and why. It has the same
hard constraints, the same Chrome rules (Step 0) and the same transcription rules (Step 5) as a
refresh. What differs is that there is no old data to compare with, so it is scored first.

**When it applies.** The school is in `src/data/schools.json` and `src/data/summer/<slug>.ts` does
not exist, or has neither a `catalog` nor a `costPlanner`. The survey says "BUILD MODE". Never ask
which mode. `/add-school` also uses B2 to B6 for a school that is not in the app yet, inside that
school's own plan. It then skips B1's plan check and B7's hand-off.

**B1 — Read what is already known**, as leads only:

- `.claude/plans/INDEX.md`, for a plan touching this school's summer;
- an earlier NO-GO: `source-material/summer-programs/_shared/`, and for Davidson Day
  `.claude/docs/summer-programs-davidson-day-negative-finding.md` (August 2026: a live page with
  nothing on it, and two false leads already disproved);
- its four `summer-*` Compare cells, usually `null`, with their comments;
- every place the app already mentions its summer: surfaces 6, 7, 8 and 10, by the Step 2 grep.

**B2 — Read the live pages** (Step 3, without the citation census). Start from the school's own
navigation, and also look at the places a small school keeps its camps: the athletics site (sports
camps), the auxiliary or extended-day pages, the calendar, a linked registration portal, Issuu, a
Google Doc and the news board. Then sort what is there:

- **A camp counts only if the school runs it or lists it as its own.** An outside company renting
  the gym, listed nowhere on the school's site, does not.
- **A page that exists is not a program.** Davidson Day's summer page is live and empty. A
  registration portal can answer 200 for any school name, real or not, so confirm it shows this
  school's camps.
- **A same-named place is not the school.** Search results for Davidson Day show Davidson
  College's camp prices.
- **Look for prices on one camp's own registration page** before deciding none are published.

**B3 — Settle the season** by Step 3's rule: the coming summer if posted, else the newest season up
to two summers back. **Building on a past season is the user's call** (B6), because the section
opens already out of date. If they say yes, the Catalog, the Cost Planner and every Compare cell
name the season and carry a `stale` flag, as SouthLake Christian's 2026 section does.

**B4 — Transcribe the whole slate** by Step 5's rules, counts by script, then **re-open every page
behind a price, a date or an hour** and confirm it still reads the same.

**B5 — Score it.** Run the bar fresh every time and never carry a number forward:

```bash
node --experimental-strip-types .claude/skills/summer-refresh/survey.mjs --bar
```

**A camp counts** when a live page names it and gives at least two of these four: grades or ages,
price, hours, weeks or dates. Print this table, always with counts:

| Part | What this school publishes | Card |
|---|---|---|
| Camps that count | n of the n named (grades or ages: n; price: n; hours: n; weeks: n) | Camp Catalog |
| Season | first and last day, weeks, closed days | both |
| Weekly price tiers | n; care: n; lunch; registration fee | Cost Planner |
| Compare cells | weeks, camps, ages, wrap-around care: value or not published | — |
| Schedule Builder | assessed or not, and why | Schedule Builder |

| Verdict | When |
|---|---|
| **GO** | a season inside the window, and at least as many camps that count as the bar (60% of the thinnest full catalog, rounded up) |
| **THIN, the user decides** | fewer than the bar, but at least as many as the smallest section already shipped (the script's second number). Charlotte Catholic's four sports camps shipped this way |
| **NO-GO** | anything less, or no season inside the window |

The cards are decided apart from the verdict:

- **Cost Planner** only when at least one weekly (or per-session) price and the number of weeks are
  published. Without them the section is the Catalog alone, as at SouthLake Christian, Hickory
  Grove and Charlotte Catholic. Never model a price to get a planner.
- **Schedule Builder** only with both other cards. Then Step 4b asks its question and scores it.

**Before a NO-GO, offer one deeper pass** (the athletics site, the calendar, the handbook, the
school's Issuu page, last year's page as a lead to this year's). A deeper pass that finds nothing
is a useful result. Never soften a no-go.

**B6 — Ask the user**, in one `AskUserQuestion` call: proceed (on THIN, say what the section would
hold); a past season, if B3 found one; the live page against the brochure, where they differ; and
Step 4b's builder question when it applies.

**B7 — Write the record, then the plan.**

- **GO:** `source-material/summer-programs/<slug>/<School> - Summer Programs - <Year> Camp
  Catalog.md`, in Step 8's season-roll shape, with a dated `### Transcription <year>
  (/summer-refresh build mode, <YYYY-MM-DD>)` entry. Anything the school does not publish goes under
  `### Items explicitly NOT PUBLISHED`.
- **NO-GO:** `source-material/summer-programs/_shared/<School> - Summer Programs - No-Go
  <YYYY-MM>.md`: every page read, what it said, and what would turn it into a GO. **Never create a
  `<slug>/` folder for a NO-GO.** One file there makes the section appear on the school's page at the
  next ingest. The Compare cells stay `null`. Stop here: no plan.

On a GO, hand `/plan` a build brief named `<short slug>summer` (for example `ddsummer`). It carries
the coverage table, the verdict, the user's calls and every row, each with its page. It is
two-phase, and it carries Step 9's Phase 1 and Phase 2 lines, except that **this one does get a NEW
flag**. It also carries the wiring a first section needs:

- ingest the record, which is what makes the section render;
- write `src/data/summer/<slug>.ts`, import it and add it to `PROGRAMS` in
  `src/data/summerPrograms.ts`, and correct the comment above `PROGRAMS` that says which schools are
  absent. Check that the slug's export name is in `EXPORTS` in `scripts/i18n_topics.mjs`.
  **Without the import the section shows no cards, and no check says so**;
- model the file on the fullest catalog of the same kind (grades or ages), never the newest;
- the four Compare cells, each with its comment and `quals`, and both row notes. A value the school
  does not publish stays `null`. A K–8 school is a Compare column here too (`COMPARE_K8_TOPICS`);
- the category labels in `src/lib/summerMatrix.ts`: the school's own categories where it has them,
  existing labels where it has none, and a `SUMMER_CATALOG_NOTES` entry for a partial slate;
- surfaces 6, 7, 8 and 10: After School's summer box, a Financial Aid summer line that says no rate
  is published (Davidson Day has one), and any card that says the school has no summer program;
- one `{ kind: 'area', school: '<slug>', area: 'summer-programs', addedOn: <UTC merge date> }` entry
  in `src/data/newContent.ts`. It flags every card of the new area, so no card entry is needed;
- the counts that move: `npm run schema`, `npm run coverage:floor`, and `check:seo`, because the meta
  description names the areas. **If the school is the floor school** (Davidson Day on 2026-12-27),
  the `/add-school` bar moves with it: `check:addschool` fails until the skill's quoted figures match,
  and `CLAUDE.md` quotes the same ones;
- at the end of Phase 2, re-capture *Home* (area counts) and *Compare Schools - Summer Programs* in
  the design project (`.claude/docs/design-sync.md`). The cards already exist, so nothing needs
  designing or approving first.

## `--all` mode

`/summer-refresh --all` is the cheap sweep, modeled on `/admissions-refresh --all`. **Run it
monthly from December to April**, when schools post their next summer.

1. Run the survey with no `--school` and print each school's Catalog years, builder
   `season.year` and record H1 years.
2. For each school, read its summer landing page and the catalog or brochure link it gives
   (and its Issuu page), serially per host and paced as Step 0 says. Read only which season
   the pages show and whether the catalog link works. Download nothing.
   **Include the schools with no Summer section** (the survey lists them): a school that starts
   posting camps is found here or nowhere.
3. Print one row per school: **on current season** · **next season posted** · **pages
   moved** · **no summer page found** · **no section yet, camps now posted** · **prices now posted,
   no Cost Planner yet**, with the URL read. The last two are due a full run.
4. Write one record, `source-material/summer-programs/_shared/All Schools - Summer Programs -
   Season Check <YYYY-MM>.md`, with the table, the pages read and the date.
5. End by naming the schools due a full run, and how many are already on the next season.

It asks nothing and plans nothing. It does not check every cited URL: `/site-recheck
--links-only` owns the full citation census.

## Special cases

- **Hickory Grove's 2023 archive** (`SUMMER_CATALOG_NOTES` `'archive'`). Its catalog is the
  last schedule found, from Wayback captures, shipped by the user's decision. The skill never
  removes it: report it in every run, and ask the user only once the school posts a newer
  season, which then rolls it like any other (and the `'archive'` note goes).
- **Charlotte Catholic's sports-only slate** (`'sportsOnly'`): four camps, no Cost Planner.
  A refresh keeps it sports-only unless the school's pages add other camps, and the note
  stays while they do not. Step 4a still checks for a Cost Planner.
- **Trinity Episcopal and Charlotte Prep are K–8 Compare columns for summer**
  (`COMPARE_K8_TOPICS` in `src/lib/manifest.ts`), so their four cells and category cells move
  like any high school's.
- **A school whose summer moved to another platform** (a new registration portal): every
  watchout or aside naming the old portal moves, on After School too (Step 6, item 6).
- **A school with a `'sample'` note** (Country Day before its 2027 roll): a full transcription
  replaces the sample, and the note goes.

## Traps, each from a real run

> **The survey regex and `'$ 600.00'`.** Country Day writes prices with a space after the
> dollar sign, so a throwaway survey matching `/\$\d/` called 70 of its 72 priced rows
> unpriced (`/summer-schedule-builder` run, 2026-12-21). `survey.mjs` matches `/\$\s?\d/`.

> **After School's summer box was missed twice.** Charlotte Christian's 2027 roll moved every
> Summer card and left After School's box and one strength on 2026 ("96 camps, JK–12"); the
> adversarial review caught them. Phase 2 then spliced only `summer-programs` and
> `metric-values`, so `check:live` failed on `after-school` (`charlottechristianschedulebuilder`).
> Surface 6 is on the checklist for the first reason, and Phase 2 splices every topic the diff
> touches for the second.

> **R3 checks "N camps" in the Catalog intro and headline, and only that shape.** On a
> complete slate a count before "camps" must be the row count or the distinct-name count, so
> "more than 150 camps" fails; on a sampled catalog R3 reads only the "N of the M … listed"
> sentence. "150+ camps" gets past R3 either way (its pattern needs a space or hyphen after
> the digits) and still misstates the list, so the school's marketing figure is written as its claim, in
> other words (`ccdsummer2027`).

> **Four-day weeks at their own price are split rows.** A camp in both four-day and five-day
> weeks is a five-day row and a `'<Camp> · four-day week'` row; R3 strips the suffix when it
> counts names (Country Day, 2026 and 2027).

> **A printed week can start on a Saturday.** Country Day's 2027 pages listed "June 1–5*" and
> "June 12–16"; both touch a Saturday. Weekdays are computed by script, and the odd ones go to
> the user (`ccdsummer2027`).

> **A category heading's count can disagree with its own list.** Country Day's Science
> heading said "(8 camps)" over seven camps. Counts come from the rows (`ccdsummer2027`).

> **A staff page is not a parent page.** Country Day's Camp Leaders page priced half days
> $300 / $240 against the family pages' $310 / $250. The family pages win; the other figure
> is a dev-only `verify` flag (`ccdsummer2027`).

> **A new slate orphans the matrix overrides.** Five of Country Day's nine
> `SUMMER_OVERRIDES` camps were gone in 2027, and `check:matrices` exits 1 on each. The new
> categories, wired through aliases, replaced most of them (`ccdsummer2027`).

> **The fee basis and the lunch rule move between seasons.** Country Day's 2027 pages dropped
> "each camper" from the $15 fee and stopped selling Lunch Care. Neither is carried forward
> from the old season (`ccdsummer2027`).

> **The catalog can be posted before the site links it.** Charlotte Latin's 2027 catalog was
> on Issuu for ten days while its summer site still showed 2026, and the first run missed it
> (`charlottelatinschedulebuilder`).

> **A dead summer link hides in `sources`.** Country Day's Camp Ready and Swim Camps pages
> were 404 by December 2026 while the cards still cited them. The census in Step 3 finds them
> (`ccdsummer2027`).

> **A builder verdict that is only reported is lost.** Charlotte Prep's 2027 roll scored the
> builder NO-GO mid-build. The five gaps were its grade labels, an age-listed camp, a four-day
> care rate, an included-only lunch rule and no published registration fee, and listing by age
> did not help because only starting ages are published. The next window could
> see that only because it went into the record's `## Method` and the plan's notes
> (`prepsummerrefresh`). Step 8 records every assessment.

> **`npm run build` stops at `check:live` after any English summer change.** That is expected
> until Phase 2 re-splices the strings; it is not a reason to stop Phase 1 (every summer plan's
> Implementation notes).

## Related

- `/summer-schedule-builder` — adds the Schedule Builder to a school that lacks it, when no
  refresh is wanted. This skill offers the same thing during a refresh (Step 4b) and uses its
  Steps 3–5 by reference; a school that already has the builder is refreshed here.
- `/site-recheck` — the school's whole site against the whole app. Its Step 0, Step 3 and
  Step 9 are this skill's Step 0, the Step 3 census and Step 7.
- `/consistency-self-scan` — the app against itself; run it after a refresh ships.
- `/admissions-refresh` — the same pattern for the Admissions area.
