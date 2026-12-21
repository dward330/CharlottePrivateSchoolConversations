---
name: summerrefresh
title: A /summer-refresh skill that moves one school's whole Summer Programs area to its latest published season (or corrects it in the same season), with an --all season sweep
status: implemented
phases: 1
created: 2026-12-21
branch: feat/summer-refresh-skill
prs: [617, 618]
---

# /summer-refresh: one school's summer area, kept current

## Goal

Every school's summer season rolls each year. The refresh touches up to nine places in the app,
and five plans in two days each rediscovered them by hand. This plan creates **`/summer-refresh
<school>`**. It reads a school's live summer pages and brochure in Claude in Chrome, then
works out one of three outcomes:

- the school has posted a **new season** (a season roll);
- the current season's **facts changed** (a same-season correction);
- **nothing changed**.

It checks every summer surface against what it read, writes the research record and hands
`/plan` a two-phase brief. **`/summer-refresh --all`** is a light sweep that names which
schools have posted the next season.

Success: the skill, its survey helper and the doc updates are merged. The user then runs
`/summer-refresh charlotte-country-day` as the skill's first real run, in place of the
hand-written plan `ccdsummer2027`.

## Context

**Why now.** On 2026-12-21, `/summer-schedule-builder charlotte-country-day` scored the
builder NO-GO. It found that Country Day's whole summer area is a season behind: the app
shows 2026, and the school has posted 2027. That produced the hand-written plan
`.claude/plans/ccdsummer2027.md`, which is **the worked example for this skill**. Read it
first. It lists every surface a refresh touches and the traps found while planning it.

The user then asked for a skill instead (2026-12-21) and will run it for Country Day once it
exists.

**Prior refreshes, all done inside builder plans** (read their Part A and Implementation notes):
- `.claude/plans/schedulebuilder.md`: Providence Day, 2026 → 2027.
- `cannonschedulebuilder.md`: Cannon, a 2026 full slate.
- `charlottechristianschedulebuilder.md`: Charlotte Christian, 2026 → 2027. After School's
  summer box was missed until `check:live` failed.
- `charlottelatinschedulebuilder.md`: Charlotte Latin, 2026 → 2027.

**The gap.** `.claude/skills/summer-schedule-builder/SKILL.md` Step 1 refuses a school that
already has `scheduleBuilder`. Its wording is "this is then a refresh, not this skill: re-run
the source check and hand `/plan` a data refresh", but no skill owns that refresh. In autumn
2027, Providence Day, Cannon, Charlotte Christian and Charlotte Latin all roll to 2028, and
their builder data must move with their catalogs.

**The surfaces a summer refresh touches** (confirmed in the code on 2026-12-21):

| # | Surface | Where | Held by |
|---|---|---|---|
| 1 | Camp Catalog: headline, subhead, intro, category and grade filters, every row, flags, sources | `src/data/summer/<slug>.ts` `catalog` | `check:consistency` R3 (counts in intro/headline vs rows or distinct names; a `' · four-day week'` suffix is the same camp), R14, R15 |
| 2 | Summer Cost Planner: tiers, add-ons, fees and fee notes, aside, flags, sources | `src/data/summer/<slug>.ts` `costPlanner` (types in `src/data/summerPrograms.ts`: `PlannerTier`, `PlannerAddon`, `PlannerFee`) | `check:summerbuilder` (for a builder school, rates equal add-ons) |
| 3 | Summer Schedule Builder data, for a school that has it: `season` dates, `rates`, `lunch`, `hours`, `registrationPer`/`registrationRise`, and every row's builder fields | `src/data/summer/<slug>.ts` `scheduleBuilder` + `camps[]` | `check:summerbuilder`, `test:summerbuilder`, `audit:summerbuilder -- --school <slug>` |
| 4 | Four Compare cells: `summer-weeks`, `summer-camps` (+ `quals`), `summer-ages`, `summer-care-span`; plus the `summer-weeks` and `summer-camps` row `note`s, which name the schools on the newer season | `src/data/metricValues.ts` (~lines 2201, 2248, 2306, 2379) | — |
| 5 | Compare summer category cells | `src/lib/summerMatrix.ts`: `SUMMER_CATEGORY_ALIASES`, `SUMMER_OVERRIDES`, `SUMMER_CATALOG_NOTES` (`'sample'`/`'archive'`/`'sportsOnly'`) | `check:matrices` **exits 1** on an override naming a camp not in the catalog, or a filter label not aliased |
| 6 | After School's summer box (`summer.season` chip and `summer.text`), plus any strength/watchout restating summer | `src/data/afterSchoolPrograms/<slug>.ts` | `scripts/data_dependents.json` `summer-programs` review entry; `check:live` after a change |
| 7 | Financial Aid "hidden costs" summer line, where present: Gaston Day ("Summer camps · $140–$300/week"), Trinity ("Wildcat Summer Camp, 2026 season · $225–$785 per camp"), Charlotte Prep ("$175 to $600 a week (2026)") | `src/data/financialAidReports.ts` (~lines 2453, 2947, 3137) | **not registered** in `data_dependents.json` today (this plan adds it) |
| 8 | School at a Glance's campus acreage, when the summer record carries it (Cannon) | `src/data/schoolGlance/<slug>.ts` | `data_dependents.json` (line ~156) |
| 9 | Citations: dead summer URLs anywhere the app cites them | any `sources`/`url` in the files above | `/site-recheck` classes |

**Mechanics the skill must know:**
- **Record titles are safe.** `RULES['summer-programs']` in `src/lib/metrics.ts` folds every
  record slice onto one key (`redesign-research`), so a new record title can never become an
  orphan card.
- **Sweep records are safe too.** Folders starting with `_` are skipped by the ingest
  (`.claude/skills/ingest-source-material/build_docs.py` ~line 186), so an `--all` record in
  `source-material/summer-programs/_shared/` is fine.
- **Summer Compare has no shared cycle constant.** Unlike `ADMISSIONS_COMPARE_CYCLE`, one
  school can roll alone; only the row notes name which schools are on the newer season.
- **`verify` flags are dev-only** (`src/lib/flagVisibility.ts`); `gap` and `stale` reach parents.
- **The survey regex trap.** Country Day writes prices as `'$ 600.00'`, so a survey regex
  `/\$\d/` called 70 of its 72 priced rows unpriced on 2026-12-21. Use `/\$\s?\d/`.
- **Expected red build.** `npm run build` stops at `check:live` after an English data change
  until Phase 2 re-splices it (every prior summer plan's Implementation notes).

**Structure to mirror.** `.claude/skills/admissions-refresh/SKILL.md` has the same job shape
for another area:
- refresh mode;
- an `--all` sweep with a `_shared` record;
- a "new cycle is the user's call" question (its Step 5);
- the dropped-fact walk borrowed from `/site-recheck` Step 9;
- records, then report, then `/plan`.

`.claude/skills/site-recheck/SKILL.md` Step 0 holds the Chrome pacing rules, and Step 9 the
dropped-fact walk.

**The working tree when this plan was written:**
- `source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md`
  (the 2027 record, **modified, uncommitted**). The user's first `/summer-refresh` run reuses it.
- `.claude/plans/INDEX.md` (two new rows).
- `.claude/plans/ccdsummer2027.md` and this plan (untracked).

## Decisions

- **The skill's name is `summer-refresh`; it lives in `.claude/skills/summer-refresh/`.** —
  It matches `admissions-refresh` and `nc-admissions-refresh`.
- **Division of labor:** `/summer-refresh` owns every season roll and same-season correction
  of the summer area, including a builder school's builder data. `/summer-schedule-builder`
  keeps only adding the builder to a school that lacks it.
  - Its Step 1 refusal for a builder school now says "run `/summer-refresh`".
  - Its Step 7 items for the Catalog, Cost Planner and Compare cells point to
    `/summer-refresh`'s surface checklist rather than restating it.
  
  — One owner per job stops the two skills drifting apart.
- **The transcription rules stay in `/summer-schedule-builder` Step 3**, and `/summer-refresh`
  applies them by reference. Those rules cover: one brochure row is one catalog row, session
  marks by x-coordinate, merged cells, NEW by colour, two spellings put to the user, and both-ways
  checks against camp pages. — They are long and already proven; copying them would fork them.
- **The Phase 2 translation traps move to `/summer-refresh`**, the canonical place for a
  season's text. `/summer-schedule-builder`'s Phase 2 section keeps only the builder-specific
  lines (new chrome keys from an engine change, Arabic plural forms) and points to
  `/summer-refresh` for the rest. — A season refresh is where most summer text changes.
- **The season question is the user's every time.** When the school has posted the next
  season, `/summer-refresh` asks: **roll now** or **wait** (same-season corrections only; the
  new season goes in the record for later). For a builder school, rolling also needs the new
  slate to fit the builder's shape. The skill runs `/summer-schedule-builder` Step 4's shape
  table, and any gap becomes a third option: roll with engine work, through that skill's
  design-first route.
  
  — It mirrors `/admissions-refresh` Step 5. Builder and Catalog are one list, so a builder
  school's three cards roll together or not at all.
- **The season rule is the existing one**: the coming summer if posted, else the newest
  season up to two summers old.
  - An older season is a lead.
  - Hickory Grove's shipped 2023 archive (`SUMMER_CATALOG_NOTES` `'archive'`) was the user's
    decision. It is never removed by the skill; it is reported, and the user is asked only
    once a newer season is posted.
- **A same-season run diffs; a season roll transcribes.**
  - Same season: read every row and rate against the live pages, and class each fact as
    CHANGED, NEW, DROPPED or DISAGREEING (the `/site-recheck` classes).
  - New season: transcribe the full slate by script.
  - With no differences, say so in one line and stop.
- **A survey helper is committed**: `.claude/skills/summer-refresh/survey.mjs`, read-only, run
  with `node --experimental-strip-types`. It prints, per school (or one with `--school
  <slug>`):
  - catalog rows, priced rows (`/\$\s?\d/` or `priceAtVendor`), rows with `weeks`, and
    distinct names (after stripping `' · four-day week'`);
  - `costPlanner` and `scheduleBuilder` present (with `season.year`);
  - the `SUMMER_CATALOG_NOTES` entry and every `SUMMER_OVERRIDES` name missing from the
    catalog;
  - each `categoryFilters` label missing from `SUMMER_CATEGORY_ALIASES`;
  - the four Compare cells;
  - the season year in the record's H1 ("(2027)");
  - the first 100 characters of After School's `summer.text`.
  
  — Step 1, `--all` and the final report all need these, and a throwaway script got the
  prices wrong.
- **Plan names the skill produces: `<short>summerrefresh`**, e.g. `ccdsummerrefresh` or
  `pdsummerrefresh`. — This avoids the existing `ccdsummer2027.md` and mirrors
  `<short>admrefresh`.
- **`ccdsummer2027` is marked `abandoned` (superseded by `/summer-refresh`)**, kept, not
  deleted (CLAUDE.md: dropped plans are marked abandoned). Its Country Day 2027 record stays
  **uncommitted in the working tree** for the skill's first run, which re-verifies it against
  the live pages rather than starting over.
- **`--all` writes one record**: `source-material/summer-programs/_shared/All Schools - Summer
  Programs - Season Check <YYYY-MM>.md`. It asks nothing and plans nothing. Run it monthly
  from December to April, when schools post their next summer.
- **Single-phase — adds no user-facing app text.** The Skills Guide is a Claude artifact
  page, not an app locale string.

## Approvals needed

None. No app card, Compare row or UX changes. The plan only writes skill files, docs, a
dependents-registry entry and plan bookkeeping.

## Out of scope

- Running the skill for any school, Country Day included. The user runs it after merge.
- Any change under `src/`, any check script, or the builder engine.
- Deploying.

## Steps

Single-phase — adds no user-facing app text.

1. **Branch, carefully.** `git checkout -b feat/summer-refresh-skill` from up-to-date
   `main`. The Country Day record
   `source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md`
   is modified in the working tree. **Do not stage or commit it, and never discard it**: the
   skill's first run reuses it. Stage explicit paths only, all through the PR.
2. **Write `.claude/skills/summer-refresh/SKILL.md`.** Frontmatter `name: summer-refresh` and a
   `description:` in the style of `admissions-refresh`'s. The description covers:
   - what the skill checks, and the three outcomes;
   - that `--all` exists;
   - "tells the developer to turn on Claude in Chrome";
   - the trigger phrases ("refresh <school>'s summer camps", "has <school> posted next summer",
     "is <school>'s summer data current", "which schools have posted summer 2028");
   - "writes ONLY source-material and the plan (via /plan), never app code".
   
   Sections, in this order:
   - **Intro**:
     - the flow: school → read the app → read the live pages → season question → transcribe
       or diff → every surface → dropped-fact walk → records → report → `/plan`;
     - the five refreshes it distills (the four builder plans + `ccdsummer2027`);
     - why summer gets its own pass: it rolls every year, and up to nine surfaces restate it.
   - **Hard constraints**:
     - only schools in `src/data/schools.json` that have a Summer Programs `catalog` or
       `costPlanner` (a school with neither is new Summer Programs work, not a refresh);
     - writes no app code and runs no ingest;
     - only the school's own pages and documents are evidence; a third-party camp listing,
       a search snippet or a Wayback copy is a lead;
     - every URL is confirmed in Chrome, never `curl`/WebFetch;
     - **live page beats PDF unless the user decides otherwise for that school** (Providence
       Day's brochure-first exception is the user's, for that school only);
     - a disagreement between two school pages is recorded with both values and URLs, never
       reconciled. A page written for camp directors is not parent evidence (Country Day's
       Camp Leaders page priced half days $300 / $240 against the family pages' $310 / $250);
     - ask before downloading a PDF (file, URL, size), and read it yourself;
     - figures char-for-char; counts by script;
     - the season roll and each dropped fact are the user's call;
     - the Student-name standard binds every record and brief: no student named, photo
       captions and testimonials withheld, and **look at any summer photo before it ships**;
     - research bookkeeping only in `verify` flags and `## Method`;
     - never deploy.
   - **Step 0 — Claude in Chrome**: as `/admissions-refresh` Step 0 (one ToolSearch call, one
     tab, async scripts parked on a `window.__summerrefresh` object, about 2.5 s between
     requests to one host, close the tab). Read `textContent`, since category panels and camp
     pop-ups hide content (Country Day's camp list sits in accordion panels). Check the
     school's Issuu publisher page for a catalog its own site does not link yet (Charlotte
     Latin 2027). An Issuu flipbook has no text layer, so read its page images.
   - **Step 1 — School and survey**:
     - resolve the slug;
     - run `node --experimental-strip-types .claude/skills/summer-refresh/survey.mjs --school
       <slug>` and print it;
     - read `.claude/plans/INDEX.md` for an unimplemented plan touching this school's summer,
       and ask whether to go on;
     - name which surfaces of the table above this school has (builder or not, After School
       box or not, Financial Aid summer line or not).
   - **Step 2 — Read what the app holds**: every surface in the table (copy the table into the
     skill), with `file:line`. Then the school's summer record and its season year.
   - **Step 3 — Read the live pages**:
     - the summer home;
     - every program, session and camp page;
     - the rates, care, lunch, terms and registration pages;
     - the brochure or catalog (after asking);
     - a **citation census** of every summer URL the app cites, classed live / redirected /
       moved / reduced / gone (`/site-recheck`'s classes). Country Day's Camp Ready and Swim
       Camps pages were 404 on 2026-12-21.
     
     Then decide the season on the pages: same, next posted, or none found.
   - **Step 4 — The season question**:
     - same season → go on;
     - next season posted → `AskUserQuestion` with **Roll now** / **Wait**, and for a builder
       school **Roll with engine work** when the shape table finds a gap. Write out each
       option's consequences: which surfaces move, and that a builder school's three cards
       move together.
     - name the other schools already on the new season (from the survey and the record H1s),
       since the row notes list them.
   - **Step 5 — Transcribe or diff**:
     - Season roll: transcribe every camp row by `/summer-schedule-builder` Step 3's rules
       (reference them; do not copy).
     - Same season: diff every row and rate.
     - Both: compute every 2027-style date's **weekday** by script. Country Day printed
       "June 1–5*" and "June 12–16" for 2027, and both start or end on a Saturday.
     - Both: compare every category heading's "(N camps)" with the camps listed. Country Day's
       Science heading says 8 and lists 7.
     - Both: split a camp that runs in both four-day and five-day weeks into a five-day row and
       a `'<Camp> · four-day week'` row, the convention R3 understands.
   - **Step 6 — Every surface against it**: walk the table row by row and write the old → new
     value for each. For each surface, name the trap:
     - R3: never let a number sit before "camps" in intro or headline unless it is the row or
       distinct-name count. "150+ camps" fails.
     - `check:matrices`: overrides naming camps that vanished (Country Day's 2027 slate lost
       five of nine). When the school's categories change, wire new labels through
       `SUMMER_CATEGORY_ALIASES`, and delete aliases no school uses.
     - The `'sample'` note goes once the catalog is the full slate.
     - Both Compare row notes name the schools on the new season.
     - `summer-camps` keeps the school's counting basis, and its `quals` say which.
     - After School's `season` chip and `text`, plus any watchout naming the registration
       portal (Country Day moved from UltraCamp to CampDoc).
     - The Financial Aid hidden-cost summer line.
     - A builder school's `scheduleBuilder` and row builder fields, held by
       `check:summerbuilder`.
     - The registration fee's basis is never inferred: write it "per camper" only where the
       page says so (Cannon; Country Day 2027 dropped "each camper").
     - A lunch rule can change between seasons (Country Day: $30 Lunch Care in 2026, none sold
       in 2027).
   - **Step 7 — The dropped-fact walk**: `/site-recheck` Step 9 as written (keep year-tagged
     with a `verify` flag, or remove; batched four to a call). DISAGREEING pairs are recorded,
     not asked about, except live page vs brochure, which goes to the user.
   - **Step 8 — Records**:
     - **Season roll:** rewrite `source-material/summer-programs/<slug>/<School> - Summer
       Programs - Camp Catalog.md` in the shape of Providence Day's record (`## Season &
       Facilities`, `## Camp Catalog`, `## Rates & Add-ons`, `## Registration & Policy`,
       `## Sources & Where to Verify` with `### Items explicitly NOT PUBLISHED` and
       `### TO VERIFY`, `## Method`). Name the commit holding the old season's tables, and
       **keep every existing `## Method` entry**.
     - **Same season:** add a dated `### Re-verification <YYYY-MM-DD> (/summer-refresh)`
       entry, plus the changed tables.
     - **Existing record:** if an uncommitted or recent record already holds the season (the
       Country Day 2027 record), re-verify it against the live pages and add a Method entry,
       rather than re-transcribing.
     - Also: PDFs stay gitignored beside the record, and the record is read for student names
       before writing.
   - **Step 9 — Report, then `/plan`**: report in this order:
     1. the census;
     2. the season and the user's call;
     3. per surface, old → new;
     4. dropped-fact calls and DISAGREEING pairs;
     5. what moves on Compare.
     
     With no differences, one line and stop. Otherwise invoke `/plan` with the name
     `<short>summerrefresh` and a brief carrying the record paths, every finding with
     `file:line` and the user's calls, plus these standing lines:
     - two-phase;
     - the ingest step (Summer Programs is full-substitution; `check:metrics` shows no new
       unmatched subtopic);
     - the catalog rows generated by a scratchpad script from the record, then reviewed by
       hand;
     - no NEW flag for a refresh (`check:newcontent` confirms);
     - the checks: `check:consistency` (R3, R14, R15), `check:matrices`, `check:summerbuilder`
       (+ `test:summerbuilder` and `audit:summerbuilder -- --school <slug>` for a builder
       school), `npx tsc -b`, `npm run build` expected to stop at `check:live` until Phase 2,
       and `audit:mobile`/`audit:moneyrender` at default scope;
     - a browser walk of the Summer cards and Compare › Summer Programs;
     - stage explicit paths only.
   - **Phase 2 lines for the brief.** Move these from `/summer-schedule-builder`'s Phase 2
     list:
     - splice with `node scripts/i18n_splice_work.mjs --lang <L> --topic <topic>` for
       **every topic `git diff --name-only main...HEAD -- src/data` touches** (summer-programs,
       metric-values, after-school, financial-aid-report as applicable); never re-extract;
       translate blank units by stamp;
     - parallel translators get private scratch folders and a glossary, and apply centrally;
     - reject bidi marks but allow U+200C/U+200D;
     - `check_work_integrity.mjs` count "violations" are expected;
     - Arabic duals in `check:digits` are kept;
     - Haitian Creole dates come from `HT_MONTHS`;
     - Latest News money flags are not findings.
   - **`--all` mode**:
     - run the survey, then read each school's summer landing page (and catalog link)
       serially, paced;
     - print one row per school: **on current season** / **next season posted** / **pages
       moved** / **no summer page found**;
     - write the `_shared` record;
     - name the schools due a full run.
     
     It asks nothing and plans nothing.
   - **Special cases**:
     - Hickory Grove's 2023 archive (`'archive'`): reported; never removed without a newer
       season and the user's call.
     - Charlotte Catholic's sports-only slate (`'sportsOnly'`).
     - Trinity and Charlotte Prep are K–8 Compare columns for summer.
     - A school whose summer moved to another platform: the registration-portal watchout.
   - **Traps, each from a real run**: the ones named in Steps 0–6 as one-paragraph blockquotes,
     each naming its school and plan (as `admissions-refresh`'s Traps do). Also:
     - the survey regex and `'$ 600.00'`;
     - After School's box missed until `check:live` failed (Charlotte Christian);
     - the four-day split rows and R3.
   - **Related**:
     - `/summer-schedule-builder` (adds the builder; its Step 3 rules and Step 4 shape table);
     - `/site-recheck` (whole site);
     - `/consistency-self-scan` (run after a refresh ships);
     - `/admissions-refresh` (the same pattern for Admissions).
3. **Write `.claude/skills/summer-refresh/survey.mjs`** per the Decisions bullet. It is
   read-only and imports only:
   - `src/data/summer/*.ts`, which import types only;
   - `src/lib/summerMatrix.ts`, types only;
   - `src/data/metricValues.ts`, which loads under plain Node (CLAUDE.md);
   - `src/data/afterSchoolPrograms/*.ts`, if it loads under Node. If it does not, read
     `summer.text` from source with a regex, and say so in a comment.
   
   It also reads the record H1s from `source-material/summer-programs/<slug>/*.md`. Find each
   module's export as the first export with `catalog` or `costPlanner`. With `--school
   <slug>`, print that school only. Exit 0 always: it is a report.
4. **Update `.claude/skills/summer-schedule-builder/SKILL.md`**:
   - **Description and Step 1:** a school that already has `scheduleBuilder` → "run
     `/summer-refresh <school>`", replacing "this is then a refresh … hand `/plan` a data
     refresh".
   - **The "Build on the coming summer" constraint** (~lines 62–75): "a re-run of this skill
     is a refresh" → "`/summer-refresh` rolls it".
   - **Step 1's survey:** point to `.claude/skills/summer-refresh/survey.mjs` in place of a
     throwaway script, with its `/\$\s?\d/` note.
   - **Step 7 items 2, 3 and 5** (Catalog refresh, Cost Planner refresh, Compare cells): keep
     the builder-specific sentences (add-on ids `before`/`after`/tier ids and lunch-option
     add-ons the builder reads). For everything else, point to `/summer-refresh` Step 6's
     surface checklist, including the matrix wiring and the Financial Aid line.
   - **The Phase 2 list:** keep the builder-only lines and point to `/summer-refresh` for the
     rest.
5. **Register the Financial Aid dependent** in `scripts/data_dependents.json`, in the
   `summer-programs` entry's `review` list: `{ "file": "src/data/financialAidReports.ts",
   "field": "the hidden-costs summer camp line (Gaston Day, Trinity Episcopal, Charlotte
   Prep)", "why": "It restates the school's summer camp price range and season, so a new
   season moves it too (plan summerrefresh)" }`. Also add one for `src/lib/summerMatrix.ts`
   (`SUMMER_OVERRIDES` names catalog camps; `check:matrices`) and one for the
   `src/data/metricValues.ts` `summer-*` cells and row notes, if not already covered. Run
   `npm run dependents` to confirm the file still parses.
6. **CLAUDE.md**: add `### Refreshing a school's summer — /summer-refresh` after the
   `/admissions-refresh` section (~line 509), in that section's style and length. It covers:
   - what it checks, and the three outcomes;
   - that the season roll is the user's call, and that a builder school's three cards roll
     together;
   - the nine surfaces in one sentence;
   - `--all` run monthly from December to April;
   - that it writes only source-material and the plan, and never deploys;
   - the See link.
   
   In the `### Summer Schedule Builder card` section (~line 442), add one sentence: a school
   that already has the builder is refreshed by `/summer-refresh`.
7. **`.claude/SKILLS.md`**:
   - add a `## ☀️ summer-refresh` section after `admissions-refresh` (title line, path line
     `added 2026-12-21` or the merge date, body with a step table, callouts for the season
     question 🛑, the live-beats-PDF rule 🔒, the traps ⚠️, and a "Deliberately cannot" line);
   - add an At-a-glance row (`❌ Never`, `—`);
   - counter `22 active` → `23 active`, and *Last updated*;
   - update the `summer-schedule-builder` entry's `updated` line and Step 1/6–7 rows for the
     hand-off.
8. **Skills Guide artifact.**
   - **The source file:** edit `.claude/docs/skills-guide.html`:
     - a new `<div class="skill">` for `/summer-refresh <school>` in **Site maintenance**,
       after `/admissions-refresh`, with tags `needs Chrome` and `writes no code` and the
       *Run it when* / *It produces* / *It never* shape;
     - in `/summer-schedule-builder`'s entry, say a school that already has the builder goes
       to `/summer-refresh`;
     - the footer: "twenty-two skills" → "twenty-three", and its date.
   - **Republish:** use `mcp__claude-artifacts__get_artifact` on
     `https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV` for the slug and live version, then
     `read_artifact`, then apply the same edits with `edit_version` (base version from the
     read). Never create a new artifact.
   - **If the artifacts tools are unavailable,** stop and ask the user to reconnect the Claude
     artifacts connector.
   - Commit the source in the same PR.
9. **Retire `ccdsummer2027`.**
   - In `.claude/plans/ccdsummer2027.md`, set the front matter `status: abandoned` and add a
     line under its title: "Superseded 2026-12-21 by `/summer-refresh` (plan `summerrefresh`).
     The user runs `/summer-refresh charlotte-country-day` instead; its 2027 record stays
     uncommitted in the working tree for that run."
   - In `.claude/plans/INDEX.md`, set its row's status to `Abandoned`.
   - Commit both. The plan is kept as the skill's worked example.
10. **Check and ship.**
    - `ls .claude/skills/*/SKILL.md` matches SKILLS.md's list (23).
    - Run the survey for all schools and for `--school charlotte-country-day`.
    - `git status --short` must still show the Country Day record modified and unstaged.
    - Open the PR, merge it, pull `main`.

## Files touched

| File | Change |
|---|---|
| `.claude/skills/summer-refresh/SKILL.md` | new |
| `.claude/skills/summer-refresh/survey.mjs` | new — read-only survey |
| `.claude/skills/summer-schedule-builder/SKILL.md` | edit — hand-offs to `/summer-refresh` |
| `scripts/data_dependents.json` | edit — Financial Aid, matrix and Compare dependents under `summer-programs` |
| `CLAUDE.md` | edit — new `/summer-refresh` section, one sentence in the builder section |
| `.claude/SKILLS.md` | edit — new entry, glance row, counter 23, builder entry |
| `.claude/docs/skills-guide.html` | edit — new entry, builder entry, count, date (republished to the artifact) |
| `.claude/plans/ccdsummer2027.md`, `.claude/plans/INDEX.md` | edit — `ccdsummer2027` abandoned; this plan's row |

## Verification

- [ ] `node --experimental-strip-types .claude/skills/summer-refresh/survey.mjs`:
  - prints all 12 summer schools;
  - Country Day's priced rows equal its catalog rows (the `'$ 600.00'` form counts);
  - Providence Day, Cannon, Charlotte Christian and Charlotte Latin show `scheduleBuilder`
    with `season.year`;
  - no override is reported missing on `main` (today's data passes `check:matrices`);
  - Country Day's record H1 shows 2027 while its catalog subhead says 2026.
- [ ] `node --experimental-strip-types .claude/skills/summer-refresh/survey.mjs --school
      charlotte-country-day`: one school only.
- [ ] `npm run dependents` parses `scripts/data_dependents.json`. A trial edit-path lookup for
      `src/data/summer/gaston-day.ts` names `financialAidReports.ts`.
- [ ] `npm run check:matrices`, `npx tsc -b`: unchanged (this plan touches no app code).
- [ ] `ls .claude/skills/*/SKILL.md | wc -l` = 23 = the SKILLS.md counter = the guide
      footer's count.
- [ ] `mcp__claude-artifacts__read_artifact` on the guide shows the `/summer-refresh` entry and
      "twenty-three".
- [ ] `git status --short` after the merge: the Country Day record is still modified and
      uncommitted.
- [ ] The skill reads cleanly cold: a reviewer reads `SKILL.md` alone and can tell, without
      this plan, every surface to check for Country Day.

## Risks

| Risk | Mitigation |
|---|---|
| The uncommitted Country Day record is swept into this PR, or lost | Step 1 and step 10: explicit paths only; `git status` check before and after |
| The two summer skills drift (rules restated in both) | Transcription rules stay in the builder skill; season-refresh surfaces and Phase 2 lines live only in `/summer-refresh`; each points to the other |
| `afterSchoolPrograms/*.ts` does not import under Node | The survey falls back to a source regex for `summer.text` and says so |
| A later new summer surface is missed | Step 5 registers the dependents in `data_dependents.json`, whose hook prints them on any summer edit; the skill's table names the registry as the source of truth |

## Open questions

- **Should `--all` also check that each school's cited summer URLs are live?** — **default:**
  no. It reads only each school's summer landing page and catalog link, and `/site-recheck
  --links-only` owns the full citation census.

## Implementation notes

**Deviations from the plan, each deliberate:**

- **After School's summer box is `coverage.summer`, not a top-level `summer`.** The plan's
  surface table and survey bullet say `summer.season` / `summer.text`; the type
  (`AfterSchoolProgram` in `src/data/afterSchool.ts`) nests it under `coverage`. The skill and
  `survey.mjs` use `coverage.summer`. `afterSchoolPrograms/*.ts` import types only, so the
  survey imports them; no regex fallback was needed.
- **The skill count is 22 `SKILL.md` files plus 1 command, not 23 `SKILL.md` files.** The
  plan's Step 10 and Verification line ("`ls .claude/skills/*/SKILL.md | wc -l` = 23") cannot
  pass: SKILLS.md's counter has always counted the `admissions-episode` command in
  `.claude/commands/` too. Checked instead: 22 + 1 = 23 = the SKILLS.md counter = its 23
  At-a-glance rows = "twenty-three" in the guide.
- **`npm run check:matrices` was added to the `summer-programs` entry's `commands`** in
  `scripts/data_dependents.json`, beside the new `summerMatrix.ts` dependent it guards.
- **SKILLS.md's "skills feed research into that road" sentence** was updated too (count and
  list), which the plan did not name; it is part of the register a new skill changes.
- **A tenth surface (review pass 1):** any other card that names the summer camps (Gaston
  Day's Arts card, "Summer arts camps"), found by a Step 2 grep and registered in
  `data_dependents.json`. Review pass 2 found three more such cards (Gaston Day's and Hickory
  Grove's College Support, Carmel Christian's Faith & Spiritual Life), so the surface is
  "any other card that restates the summer", always found by grep, with College Support and
  Faith Life entries in the registry too. Every "nine surfaces" in the skill, CLAUDE.md and
  SKILLS.md now says ten; this plan's own text keeps "nine" as the record of what was planned.
- **R3 does not fail "150+ camps" (review pass 1).** This plan's Step 2 says it does; R3's
  pattern needs a space or hyphen right after the digits, and on a sampled catalog it reads
  only the "N of the M … listed" sentence. The skill states the real rule: a marketing figure
  is written as the school's claim because it misstates the list, not because R3 catches it.

### Adversarial review 2026-12-21

No page dumps (the change touches no `src/`, `public/` or `index.html`).

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (commit `375c0889`) | 9 | 9 | 0 | 9 | 0 |
| 2 (pass-1 fixes, `375c0889..5eaf59bf`) | 5 | 5 | 0 | 5 | 0 |
| 3 (pass-2 fixes, `5eaf59bf..6050cb3d`) | 4 | 4 | 0 | 4 | 0 |
| 4 (pass-3 fixes, `6050cb3d..16a8d418`) | 1 | 1 | 0 | 1 | 0 |

**Pass 1**
1. must-fix · the skill said R3 fails "150+ camps"; R3's pattern needs a space or hyphen after the digits: fixed (the trap restated).
2. should-fix · surface 3 and Step 6 item 3 left out the builder's own headline, subhead, aside, fees, flags and sources, which name the season: fixed.
3. should-fix · Gaston Day's Arts card restates its summer camps, and no surface or dependents entry covered it: fixed (a tenth surface, a Step 2 grep, an Arts dependents entry).
4. should-fix · CLAUDE.md and SKILLS.md said the survey prints every surface: fixed (it prints the first six).
5. should-fix · the builder skill's orientation note still said Country Day prices 2 of 72 rows: fixed (72/72).
6. minor · "every gone URL leaves `sources`" disagreed with `/site-recheck` Step 3: fixed (split by run).
7. minor · the no-summer-found branch would walk Hickory Grove's 2023 archive: fixed (an `'archive'` school is exempt).
8. minor · SKILLS.md's feeder sentence left out `summer-schedule-builder`: fixed (Fourteen).
9. minor · the plan's `SKILL.md` count of 23 cannot pass (22 + 1 command): fixed (recorded above).

**Pass 2**
1. should-fix · three more cards restate the summer (Gaston Day and Hickory Grove College Support, Carmel Christian Faith & Spiritual Life): fixed (surface 10 widened; College Support and Faith Life dependents entries).
2. minor · the Step 3 citation census skipped surface 10: fixed.
3. minor · the R3 wording ignored a sampled catalog's intro: fixed.
4. minor · the reduced-page rule disagreed with `/site-recheck`: fixed.
5. minor · the plan note and the INDEX row still described R3 and nine surfaces the old way: fixed.

**Pass 3**
1. minor · a season roll would drop a hub page that keeps its URL across seasons (Country Day's `/summer`): fixed (each URL judged against the new season).
2. minor · surface 10 missed Gaston Day's second summer Arts entry: fixed.
3. minor · the INDEX row still said nine surfaces: fixed.
4. minor · R3 switches on "titles or distinct", not "titles" alone: fixed.

**Pass 4**
1. minor · the two Gaston Day Arts entries are on two cards, not one: fixed. After the merge the developer asked for that fix to be re-reviewed (2026-12-21). The re-review found it named the cards wrongly: "Theatre & Drama" is a Compare row label, and the page titles are **The PS–12 Arts Ladder** and **Theatre & the Blumeys**. Corrected in #618 and re-reviewed clean against `en.json`, `TITLE_OVERRIDES` and the built Gaston Day page.

Open: none.
