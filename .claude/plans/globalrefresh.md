---
name: globalrefresh
title: /global-exposure builds, adds a missing card to, or refreshes a school's Global Exposure area from its own live site, and /add-school uses it
status: implemented
phases: 1
created: 2027-01-02
branch: feat/global-exposure-refresh
prs: [710]
---

# `/global-exposure` gets build, add-card and refresh modes

## Goal

`/global-exposure` can only start a new section, and only from a deep-research PDF the user runs by
hand. Give it what `/course-offerings` has: the repo picks the mode, a **refresh** re-reads a
school's live pages and compares every fact with the app, `--all` does that for every school that
has the area, and **build mode** researches a new section itself. Then tell `/add-school`, so a new
school's own plan can build the section.

Done when the skill is written out step by step, its read-only `survey.mjs` and its `sources.md` sit
beside it, `/add-school` names it in the table of areas a new school's plan builds, a K–8 school that
holds the area no longer fails the build, and `npm run build` passes.

## Context

**Single-phase: it adds no user-facing text.** It edits skills, documentation, a build check, a
registry and code comments. No page changes.

### The model

`/course-offerings` (PRs #702, #703, #704): `.claude/skills/course-offerings/` holds `SKILL.md`,
`sources.md` and `survey.mjs`. Read all three first. **Mirror its structure and headings**, and use
what is different here (below) in place of its course-specific parts. Two more skills settle points it
does not: `/transportation-and-carpool` *Refresh mode* (R1–R8: the fact classes, the user's calls,
what a refresh plan carries) and `/learning-support` with its `research-brief.md` (two passes over the
school's own site, after its PDF step was retired on 2026-12-14).

### What is there now

- `.claude/skills/global-exposure/SKILL.md` (modes A and B) and `prompt-template.md` (the
  deep-research prompt, 20 numbered sections).
- Six schools: Providence Day, Charlotte Country Day, Charlotte Latin, Cannon, Charlotte Christian,
  Davidson Day. One file each in `src/data/internationalTravel/`, plus `README.md` with the data rules.
  Eight schools have no section. The user left it out for SouthLake Christian (~7% coverage,
  2026-12-27).
- Nine cards in a registry, all optional: `trips`, `exchanges`, `signup`, `community`, `start`,
  `credential`, `network`, `milestones`, `verdict`.
- **Six** Compare rows (`travel-trips`, `-youngest-division`, `-homestays`, `-credential`,
  `-countries`, `-continents`). Several files still say five: the sixth came with plan `comparerows`.
- `npm run check:travelrows` derives the Compare cells from the trip ledgers and holds
  `TRAVEL_YEAR = '2026–27'`, `KNOWN`, `DOMESTIC` and `CONTINENT`.

### What the survey found on 2027-01-02

The script in the appendix was run against the repo. These are what a refresh exists to catch:

| School | Cards | Trips | What a refresh should look at first |
|---|--:|--:|---|
| Cannon | 5/9 | 5 | newest ledger year is 2025–26, a year behind Compare; no exchanges, sign-up, community or milestones card |
| Davidson Day | 6/9 | 9 | nothing recorded for 2024–25; its travel page is gone |
| Charlotte Christian | 7/9 | 35 | all 4 sign-up dates have passed |
| Charlotte Country Day | 8/9 | 20 | nothing recorded for 2024–25 and 2025–26; all 6 sign-up dates have passed |
| Charlotte Latin | 8/9 | 22 | nothing recorded for 2023–24; 9 of 12 sign-up dates have passed |
| Providence Day | 9/9 | 19 | 11 of 13 sign-up dates have passed |

### How this area differs from courses

1. **The ledger is a history, not an edition.** A new catalog replaces the old one. A new year of trips
   is added above the earlier years, which stay.
2. **Trip pages come down.** Providence Day removed all four 2027 trip pages once registration closed
   (Nov 2, 2026), and two have no archive copy. Davidson Day's travel page is a 404. So a missing trip
   page is normal, and is never evidence that a trip was cancelled.
3. **One Compare row is pinned to one school year for everyone** (`TRAVEL_YEAR` and the label "Trips
   abroad, 2026–27").
4. **Prices and exact travel dates are recorded but never shown.**

### A K–8 school with this area fails the build today

Tested with a copy of the ledgers holding a `trinity-episcopal.ts`: `check:travelrows` exits 1 with six
"school has a program but no key in values" findings. Yet a K–8 school is not a Compare column on this
topic (`international-travel` is not in `COMPARE_K8_TOPICS`, `src/lib/manifest.ts`), so the cells it
asks for could never show. `/add-school` cannot use the skill for a K–8 school until this is fixed.

## Decisions

- **The skill does its own research. The PDF step is retired.** `/add-school`'s plan cannot use a skill
  that waits for a PDF the user makes by hand, and every PDF fact was re-checked on the live site
  anyway. Same change the user made to `/learning-support` on 2026-12-14. A PDF the user attaches is
  still read, as a list of leads. *Assumed from the request; flagged to the user when this plan was
  handed over.*
- **`/add-school` builds the area in the new school's own plan**, like Course Offerings, not as a
  follow-up. CLAUDE.md already says a skill with a build mode is used that way (user, 2026-12-27).
- **Three modes, picked from the repo by `survey.mjs`**: build (no data file), refresh (has one), and
  add-card (the user names a card the school lacks, or a refresh finds enough for one).
- **`--all` means full depth**, for every school that has the area (user, 2027-01-02, on
  `/course-offerings`: a light sweep does not get all the data). The quick look is
  `--all --cycles-only`.
- **A newly posted year of trips is added without asking.** It replaces nothing. What is asked: moving
  `TRAVEL_YEAR`, and each fact the school dropped.
- **Moving `TRAVEL_YEAR` is always the user's call**, because it empties the cell of every school that
  has not posted the new year. The skill offers it with a before-and-after table.
- **A go / no-go counts live pages only** (user, 2026-10-26, memory
  `no-sections-from-non-current-data`). An archive copy may still be *cited* for a past year's trip once
  the section is a GO, as four shipped schools do.
- **Disagreeing pages follow this area's own README**, not the transportation rule: show the most
  current figure, or omit it, and record the others.
- **One research record per school, `… - Source URLs.md`.** A build writes only that file. A refresh
  adds a dated entry to it. No new "Deep Research" file unless the user supplies a PDF.
- **K–8 schools are exempt from `check:travelrows`, rather than added to Compare.** Adding them to
  Compare is a UX change.

## Approvals needed

None. No card, row, tile or layout changes. Republishing the private Skills Guide artifact is a
standing rule.

## Out of scope

- Running a refresh on any school, or changing any school's data.
- Moving `TRAVEL_YEAR`.
- Putting K–8 schools on Compare for this topic.
- The dead 2026 Winterim packet link in `src/data/clubsPrograms/charlotte-christian.ts:42` (404 on
  2027-01-02). It is a Clubs citation, suggested to the user as its own task.

## Steps

1. **Branch** `feat/global-exposure-refresh` from a freshly pulled `main`, carrying this plan and its
   `INDEX.md` row. Run `git status --short` first.

2. **Add `.claude/skills/global-exposure/survey.mjs`** from the appendix, as is. `ROOT` may drop its
   `process.env.REPO` fallback, which was only for running it from outside the repo. Check its output
   against the table above (the passed-date counts grow with time).

3. **Exempt K–8 schools in `scripts/check_travel_compare_rows.mjs`.** Import `BRANDS` from
   `src/data/brands.ts` and skip a program whose school has `hasHighSchool === false` in the "school has
   a program but no key" test. Fail if such a school **does** have a key, because Compare would never
   show it. Its destinations must still be classified. Say so in the header comment, and correct "null
   in all five rows" there to six.

4. **Turn `prompt-template.md` into `research-brief.md`** (`git mv`). Model it on
   `.claude/skills/learning-support/research-brief.md`: rules for both passes, how to fetch, Part A (broad
   pass), Part B (the gaps), the record format.
   - Keep the old sections as the checklist of what to look for, with their trip-table columns. **Drop
     section 10 (comparison with other schools)**: cross-school comparisons are banned (user,
     2026-11-11). Drop the [Secondary] tags and the PDF delivery lines.
   - Places to look: the global or travel page, each division's page, the calendar, the news board
     (stories about trips that ran are the best record of a past year), course catalog, history timeline,
     endowment page, parents' pages, linked Google Sites, and linked PDFs such as Charlotte Christian's
     Winterim packet.
   - The record format is the existing `Source URLs.md` shape: verification levels (**live / archive /
     lead / gone**), page-key table, Verified table, trip detail tables (prices and dates marked
     *research only*), Not found, Pages that disagree, Photo candidates, `## Method`.
   - A short history note: why the prompt was retired, and when.

5. **Write `.claude/skills/global-exposure/sources.md`**, modeled on the course one: "a map, not
   evidence", a table of channels, then one entry per school with where its trips live, how they are
   read, where the next cycle appears and when, and the traps. Compile it from each school's
   `Source URLs.md`, the header comment of its data file and `survey.mjs --urls`. Starting facts:

   | School | Where trips live | Next cycle and traps |
   |---|---|---|
   | Charlotte Country Day | `/bucsnet/upper-school/global-experiences`, `/bucsnet/middle-school/global-experiences`, `/cd-education/international-studies` | Middle School opened in April, Upper School in late August. The Upper School page shows one cycle and overwrites the last, so 2025–26 may survive only in archive copies and news posts. History items are tiles with their own addresses |
   | Charlotte Latin | the school-run Google Site `sites.google.com/charlottelatin.org/globalstudies`: a page per program, sister schools by year, important dates | Applications ran August to October. The Google Site answers `curl`; the main site does not. Two different Québec trips: a class trip and an elective |
   | Charlotte Christian | the yearly Winterim packet PDF, by permalink `/fs/resource-manager/view/ba353ab7-…` from the Upper School page | Registration opened July 24. Packets list trips **offered**, never trips that ran. Each old packet's file address dies, so archive the link and text while it is up. Faith & Spiritual Life cites the same packet |
   | Providence Day | `/the-pd-difference/global-education` and its pages, the Global Map, the diploma Google Site, one page per trip (`/<dest>-<year>-us` or `-ms`) | Registration ran October to early November, then the trip pages came down. The year in the address is not the travel year. Exchange text sits in click-to-open tiles |
   | Cannon | Winterm page, International Programs page, news stories | No trip list: trips are known from stories after they run. Certificate name differs between pages and catalog |
   | Davidson Day | Global Studies Diploma Distinction page, the school blog, AFAR's own project pages | `/student-life/international-travel` is a 404. AFAR's grade bands and group sizes are the one third-party figure allowed on a row (user, 2026-10-18) |

   Add a last section, **Schools without the area**, one line each for the eight: what the repo already
   holds about trips (grep `source-material/` for mission trips, travel and exchanges; SouthLake's entry
   says the user left it out on 2026-12-27 and why, from `add-southlake-christian.md`). Mark these as
   leads.

6. **Rewrite `.claude/skills/global-exposure/SKILL.md`**. Description: the three modes, both `--all`
   forms, the Chrome note, what it writes, and triggers ("refresh <school>'s global exposure", "has
   <school> posted next year's trips", "add the exchanges card for <school>", "add Global Exposure for
   <school>", "check every school's trips"). It must contain the words **build mode**. Keep *The standard:
   Charlotte Country Day* and the sourcing and privacy rules as they are. Sections:

   - **Hard constraints.** Today's, plus from `/course-offerings`: only schools in the app; the Student-name
     standard (this area names no student at all, athletes included); rated E; no cross-school
     comparison; research bookkeeping stays in dev-only notes or `## Method`; never deploy. Writes only
     `source-material/international-travel/`, its own `sources.md` and the plan.
   - **Step 0, Chrome.** Needed for the schools' own pages. Google Sites, PDFs on
     `resources.finalsite.net` and archive copies answer `curl`. Read `textContent`, open every tile, and
     confirm a visitor can see the text.
   - **Step 1, which school, the survey, the mode.** Take the mode from `survey.mjs`. Check `INDEX.md` for
     an open plan on the same school.
   - **Step 2, read what the app holds.** The `sources.md` entry, the data file and its header, the record,
     the six Compare cells, the user's earlier decisions for this school (never re-ask a settled one while
     the pages still read the same), and `data_dependents.json`, entry `international-travel`.
   - **Step 3, page census and the cycle.** Class every address from `survey.mjs --urls` with
     `/site-recheck` Step 3's five classes. Archive links only need to open. Then look for a **newer
     cycle** from the school's own menu, the calendar, the news board and one search of its domain. Record
     what was opened, or say "newer cycle not ruled out".
   - **Step 4, a fresh read** of everything in `research-brief.md` Part A, never only the cited pages. Write
     down what each page says before looking at our figure. Fill any year the survey marks `GAP` or
     `BEHIND` from news stories first, then archive copies.
   - **Step 5, compare every fact**, with these classes: SAME, CHANGED, NEW, ANSWERED (a `verdict.ask`
     question the school now answers: the fact goes on its card and the question goes), DROPPED,
     DISAGREEING. Rules for trips:
     - a past year's trips never leave the ledger because their page came down; the citation moves to an
       archive copy, or to a source label with no link, as Providence Day's Japan trip does;
     - a trip missing from the **current** list is not assumed cancelled. It is a question for the user
       unless a page says so;
     - "offered" and "planned" stay until a school page says the trip ran. Find text that calls a past
       summer upcoming;
     - a closed sign-up cycle stays, under its dated group title, while it is the newest posted. When the
       next one is up, it replaces it.
     - List any live trip page with no archive copy in the report, so the user can save one before it
       comes down.
   - **Step 6, every surface.** The lead, tiles, headlines and intros; the ledger and `alsoOnRecord`; the
     six Compare cells with sub-lines, tooltips and comments; `KNOWN`, `DOMESTIC` and `CONTINENT` for a new
     destination; the Start Here wizard, which reads `travel-countries` and says in `wizard.topic.travel.how`
     (ten languages) that records cover "two to five school years", so **a sixth ledger year at any school
     fails `check:wizard`** and adds a catalog change to the plan; and every card in the dependents entry.
     Grep `src/data` for each old value. Published podcast episodes are never changed.
   - **Step 7, cards the school lacks.** Test each missing card on every refresh, against the standard's
     thresholds (`community` 3 or more verified cells, `milestones` 5 or more events). Enough for one:
     offer it. An existing card type needs no UX approval; anything else does.
   - **Step 8, the user's calls, one round**: each DROPPED fact (keep with its year and a dev-only note, or
     remove), a missing current trip, a card to add, a title for `credential` or `network`.
   - **Step 9, the record**: update the school's `Source URLs.md` in place with new read dates, plus a dated
     `### Refresh <YYYY-MM-DD> (/global-exposure)` entry under `## Method`: census counts, old → new lines,
     the user's calls. Read it for student names before saving. Then update `sources.md`.
   - **Step 10, report and `/plan`.** Verdict line, census, cycle, per-card before and after, Compare cells
     old → new, dependents with `file:line`, what fits no field. With no differences, say so in one line,
     save the record and stop. Otherwise `/plan` as `<short slug>globalrefresh`, with these standing lines:
     two phases; change only what moved; rows added above others shift overlay paths, so Phase 2
     re-splices all nine locales (`scripts/i18n_splice_work.mjs`, then `scripts/i18n_build_overlay.mjs`,
     never a re-extract); `metric-values` joins Phase 2 when a tooltip changes; figure fields hold figures
     only; no price or exact travel date in any rendered field; a new photo is opened and checked for names
     first; gates `check:travelrows`, `check:wizard`, `check:consistency`, `check:schema`, `check:live`
     (fails in Phase 1 by design); no NEW flag on a refresh, a `card` entry for an added card.
   - **Add-card mode.** That card alone, researched as in Step 4, scored against the standard, with a GO or
     a recorded confirmed absence. A new `credential` or `network` card also needs a `TITLE_OVERRIDES` entry
     and its `cards.international-travel.<key>@<slug>` key in all ten catalogs.
   - **Build mode**, B1 to B7, so `/add-school` can cite the steps: **B1** confirm the school by name and
     city, and its grade span; **B2** first pass; **B3** second pass on the gaps; **B4** map onto the live
     card registry, each card at standard / below / omitted; **B5** the go / no-go; **B6** re-verify what
     would print, then ask one round (proceed, omitted cards, titles, anything fitting no card); **B7** the
     record, a `sources.md` entry and the `/plan` brief, `<short slug>global`. The brief carries today's B5
     content plus the wiring: the data file, the import and `PROGRAMS` entry in
     `src/data/internationalTravel.ts`, the ingest, six Compare cells for a school with grades 9–12 (none for
     a K–8 school), title overrides, the NEW `area` flag, `npm run schema`.
   - **The bar (B5), computed from `survey.mjs --bar`, live pages only:** **GO** with a live page on travel,
     exchange or global study, at least half the trips of the thinnest shipped school, each with a
     destination and school year, and two more cards besides `trips` and `verdict`. Today half of Cannon's 5
     is 3. **GO, thin** when it misses one of those: the user decides. **NO-GO** when no named trip,
     exchange or credential is on a live page. Offer one deeper pass first, and record a NO-GO in
     `source-material/international-travel/_shared/`, never in a school folder, which would create the
     section.
   - **All-schools mode (`--all`)**: `/course-offerings`' section, adapted. Every school with a data file,
     full Steps 2 to 9, one at a time; progress after each card in `reports/global-exposure/all/PROGRESS.md`;
     the user's calls in one round at the end; one plan, `allglobal<mon><yy>`. Only archive copies and PDFs
     with an unchanged SHA-256 may skip a re-read. Then one quick look at each school without the area,
     reported only as "now publishes trips" or "nothing seen at this depth". **Run it in April and early
     October**: spring catches next year's Middle School lists, and October is when trip pages are up and
     before they come down. This is also where the `TRAVEL_YEAR` question is asked, once at least half the
     schools with the area have posted the new year. If yes, the brief moves `TRAVEL_YEAR`, the
     `travel-trips` label and note, and every value, sub-line and tooltip in that row, together.
   - **Quick check (`--all --cycles-only`)**: which schools posted a new cycle or lost a page. One record in
     `_shared/`. It asks nothing, plans nothing, and cannot say a school is unchanged.
   - **Traps, each from a real run**, from today's file (the Middle School page deep research could not
     load), the README and the `sources.md` table. Then **Deliberately cannot** and **Related**.

7. **Update `/add-school`** (`.claude/skills/add-school/SKILL.md`):
   - front matter: take Global Exposure out of the sections added after the school ships;
   - step 3's sweep row: add that trip pages often come down after sign-up closes, so check news stories and
     score "unclear", not zero, with a link to the skill;
   - step 4: Global Exposure joins Learning Support and Faith as judged by its own skill's bar (*Build mode*,
     B5), reported as likely GO, likely NO-GO or unclear;
   - *The bar*: only Learning Support is now a counted area built after the school ships;
   - step 5: an unclear or likely NO-GO Global Exposure joins the walk, and its deep pass stays on the
     school's own live pages;
   - step 5c: move the row from the first table to the second: "`/global-exposure`, *Build mode*, B1 to B6:
     its two research passes, its card standard and its go / no-go";
   - step 6: if the area is in, its six `travel-*` cells are owed work for a school with grades 9–12, and
     none for a K–8 school.

   In `full-run.md`, *Order* item 1: the school page's plan includes Global Exposure when it was kept.

8. **Update `CLAUDE.md`:**
   - *Sections with their own skill come after the school ships*: Global Exposure is now built in the new
     school's own plan;
   - "The five Global Exposure Compare rows" → six;
   - a new section beside the other refresh skills, `### Building and refreshing Global Exposure —
     /global-exposure`, about 20 lines: the modes, the two `--all` forms and when to run them, the ledger as
     a history, trip pages that come down, the `TRAVEL_YEAR` call, live pages for the go / no-go, privacy.

9. **Fix the other stale text.** "Five" → six in `src/data/internationalTravel/README.md`, the header of
   `src/data/internationalTravel.ts`, and the comments in `scripts/coverage_floor.mjs` and
   `scripts/gen_data_schema.mjs` (~line 257). In the README, say K–8 schools have no cells, and that refreshes
   are this skill's job. `.claude/skills/research-area-ideas/SKILL.md` (~line 347) says Global Exposure uses a
   deep-research prompt: correct it. `.claude/skills/site-recheck/SKILL.md` *Related*: add this skill beside
   `/transportation-and-carpool`. Leave old plans and research records alone: they are history.

10. **Extend the `international-travel` entry in `scripts/data_dependents.json`.** Under `auto`, add
    `metricValues.ts` with `check:travelrows`, and the wizard's "two to five school years" sentence. Under
    `review`, add these, each confirmed by opening the file: `faithLife/charlotte-christian.ts` (Winterim
    mission trips and the packet link) and the `faith-mission-trips` row; `collegeSupportPrograms/`
    `cannon.ts` (certificate steps), `davidson-day.ts` (AFAR sites and the diploma), `providence-day.ts` (the
    diploma), `charlotte-christian.ts` (Winterim); `clubsPrograms/` `providence-day.ts` (Round Square),
    `charlotte-christian.ts` (Winterim), `cannon.ts` (Winterm). Keep the entry's existing row.

11. **Update `.claude/SKILLS.md`**: the at-a-glance row, the feeder list under *The main road*, the
    `global-exposure` section (rewritten in the shape of the `course-offerings` one), and in `add-school` its
    updated line, the follow-up list and the "count toward the area total" callout. The count stays 25.

12. **Update the Skills Guide**, `.claude/docs/skills-guide.html`: the full entry goes under *Site
    maintenance* with a "needs Chrome" tag and a **Flags** line (`--all`, `--all --cycles-only`), and a pointer
    entry with the same Flags line under *Adding coverage*, as `/course-offerings` has. Fix the
    `/add-school` entry. Update the footer date. Republish to
    <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV> as `SKILLS.md` *Maintaining this index* says.

13. **Regenerate** with `npm run schema`, then open the PR.

## Files touched

| File | Change |
|---|---|
| `.claude/skills/global-exposure/SKILL.md` | rewritten |
| `.claude/skills/global-exposure/prompt-template.md` → `research-brief.md` | renamed and rewritten |
| `.claude/skills/global-exposure/sources.md`, `survey.mjs` | new |
| `.claude/skills/add-school/SKILL.md`, `full-run.md` | the area moves into the new school's own plan |
| `.claude/skills/site-recheck/SKILL.md`, `research-area-ideas/SKILL.md` | one line each |
| `scripts/check_travel_compare_rows.mjs` | K–8 exemption |
| `scripts/data_dependents.json` | the `international-travel` entry |
| `scripts/coverage_floor.mjs`, `scripts/gen_data_schema.mjs`, `src/data/internationalTravel.ts` | comments only |
| `src/data/internationalTravel/README.md`, `CLAUDE.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` | documentation |

## Verification

- [ ] `survey.mjs` with no flags, `--school cannon`, `--bar`, `--urls` and `--school nope`: each exits 0. Six
      schools read REFRESH and eight BUILD. `git status` shows it wrote nothing.
- [ ] `npm run check:travelrows` passes on the real data.
- [ ] K–8 test: copy `src/data/internationalTravel/*.ts` to a scratch folder, add a copy of `cannon.ts` named
      `trinity-episcopal.ts`, and run with `TRAVEL_DIR=<that folder>`. It failed with six findings before
      step 3 and passes after.
- [ ] The exemption is narrow: the same copy named `gaston-day.ts` still fails.
- [ ] `npm run check:addschool` passes, and still fails if `/global-exposure` is taken out of
      `add-school/SKILL.md` (restore the file after).
- [ ] `grep -rn "prompt-template\|deep-research prompt" .claude/skills CLAUDE.md .claude/SKILLS.md .claude/docs/skills-guide.html`
      finds only history notes.
- [ ] `npm run dependents` runs clean.
- [ ] `npm run build` passes. **No browser audit is needed**: nothing rendered changes. If an audit widens
      itself because of the comment in `internationalTravel.ts`, skip it and say why.
- [ ] Read the finished `SKILL.md` once as if running it on Cannon and once as `/add-school` on a K–8 school.
      Every step should name its input, and no step should depend on a PDF.

## Risks

| Risk | Mitigation |
|---|---|
| The skill has never been run on a real school | Suggest Charlotte Country Day or Cannon as the first run: the survey shows gaps at both |
| Research done by the skill is thinner than deep research was | Two passes, the full old checklist, and Country Day's depth as the standard |
| A refresh drops trips because their pages are gone | The ledger rule in Step 5 of the skill, repeated in its traps |

## Open questions

- Should the deep-research PDF stay as an optional first step? **Default:** no. An attached PDF is read as
  leads only.

## Implementation notes

- **The go / no-go names one more case than the plan did.** The plan gave GO, thin for a school that misses one test,
  and NO-GO when no live page names a trip, an exchange or a credential. It said nothing about a school that has a
  live page and fails both the trip test and the card test. The skill calls that a NO-GO. The user chose to have it
  recorded here at the review, 2027-01-02.
- **A K–8 key in the `travel-*` rows fails for every K–8 school**, not only one that has the area: Compare shows
  neither.
- **`/add-school` follows B1 to B6, then B7's record, `sources.md` entry and wiring list.** Only the `/plan` handoff is
  skipped. The plan said B1 to B6, which would have left the record unwritten.
- **Two extra rows in `data_dependents.json`**: `clubClusters.ts` (Davidson Day's diploma lines) and
  `financialAidReports.ts` (Cannon's Winterm cost). Both restate the area.
- **Known limit:** the Start Here wizard reads only the `travel-countries` Compare cell, so a K–8 school with the area
  would read "Not in our travel research yet" there. No school is in that position. The skill tells the build plan to
  raise it.

### Adversarial review 2027-01-02

Pass 1: 9 found, 8 confirmed, 1 rejected, 8 fixed, 0 declined.

- #1 (R2) should-fix: a third year at Cannon also breaks the wizard's year sentence. Fixed.
- #2 (R3) should-fix: the wizard's gap wording for a K–8 school with the area. Fixed as a documented limit; no app change.
- #3 (R4) should-fix: Cannon's summer stories appear in July, not the fall. Fixed.
- #4 (R5) should-fix: step 5c counted two sections off the list, now three. Fixed.
- #5 (R6) minor: "when step 5 kept it" left out a likely GO. Fixed in both files.
- #6 (R7) minor: stale row counts in three code comments. Fixed.
- #7 (R8) minor: the extra NO-GO case. Recorded above.
- #8 (R9) minor: Carmel Christian's lead. Fixed.
- R1 rejected: the Skills Guide was being held until the fixes from this pass were in, and was then republished.

Pass 2, on those fixes: 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined.

- #1 minor: the likely-GO wording left out a likely NO-GO the user keeps. Fixed in both files.
- #2 minor: the K–8 wizard note named the wrong cause. Fixed.
- #3 minor: two lines still said B1 to B6 alone. Fixed.

Pass 3, on those fixes: 0 found. Pass 4 skipped: nothing was fixed after pass 3.

## Appendix: `survey.mjs`

Tested on 2027-01-02 under Node 24 from outside the repo with `REPO=<repo path>`.

```js
#!/usr/bin/env node
/**
 * survey.mjs — a read-only report on every school's Global Exposure data, for
 * /global-exposure Step 1, its go / no-go bar and both --all modes.
 *
 *   node .claude/skills/global-exposure/survey.mjs
 *   node .claude/skills/global-exposure/survey.mjs --school <slug>
 *   node .claude/skills/global-exposure/survey.mjs --bar
 *   node .claude/skills/global-exposure/survey.mjs --urls [--school <slug>]
 *
 * Per school it prints the MODE (BUILD: no data file; REFRESH: has one, with the cards it
 * does not have), each ledger year with its trips by division and host-family stays, any year
 * missing in between, whether the newest ledger year is behind the Compare year (TRAVEL_YEAR in
 * scripts/check_travel_compare_rows.mjs), which sign-up dates have passed, the counts on each
 * card, the six Compare cells, and the research records.
 *
 * `--bar` prints every shipped section's counts, thinnest first: what a new school is
 * compared with. `--urls` prints every cited address once with the cards that cite it, and
 * marks archive copies and third-party pages.
 *
 * src/data/internationalTravel.ts cannot load under plain Node (import.meta.glob at module
 * scope), so the per-school files are imported directly and the card registry is read from
 * its source, as check:travelrows and gen_data_schema.mjs do. It writes nothing and always
 * exits 0: it is a report, never a gate.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = process.env.REPO ?? join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const at = (...p) => join(ROOT, ...p)
const read = (rel) => readFileSync(at(rel), 'utf8')
const imp = (rel) => import(pathToFileURL(at(rel)).href)

const args = process.argv.slice(2)
const only = args.includes('--school') ? args[args.indexOf('--school') + 1] : null

const { VALUE_METRICS } = await imp('src/data/metricValues.ts')
const { BRANDS } = await imp('src/data/brands.ts')
const schools = JSON.parse(read('src/data/schools.json')).schools
const DIR = 'src/data/internationalTravel'

// The registry, in render order, from `INTERNATIONAL_TRAVEL_CARDS`.
const registry = read('src/data/internationalTravel.ts').split('export const INTERNATIONAL_TRAVEL_CARDS')[1].split('] as const')[0]
const CARDS = [...registry.matchAll(/\{ key: '(\w+)', title: (?:'([^']*)'|"([^"]*)") \}/g)].map((m) => ({ key: m[1], title: m[2] ?? m[3] }))
const TRAVEL_YEAR = read('scripts/check_travel_compare_rows.mjs').match(/TRAVEL_YEAR = '([^']+)'/)[1]
const ROWS = VALUE_METRICS.filter((m) => m.topic === 'international-travel')

const programs = {}
for (const f of readdirSync(at(DIR)).filter((f) => /^[a-z-]+\.ts$/.test(f)).sort()) {
  programs[f.replace(/\.ts$/, '')] = Object.values(await imp(`${DIR}/${f}`))[0]
}

const startOf = (y) => Number(y.slice(0, 4))
const today = new Date()
/** The last date in a sign-up row's `when`, or null when it has none we can read. */
const whenDate = (when) => {
  const m = [...when.matchAll(/([A-Z][a-z]+) (?:\d+–)?(\d+), (20\d\d)/g)].pop()
  return m ? new Date(`${m[1]} ${m[2]}, ${m[3]} 23:59`) : null
}
const count = (p) => {
  const years = p.trips?.years ?? []
  return {
    cards: CARDS.filter((c) => p[c.key]).length,
    trips: years.reduce((n, y) => n + y.trips.length, 0),
    years: years.length,
    homestays: years.flatMap((y) => y.trips).filter((t) => t.homestay).length,
    partners: p.exchanges?.partners.length ?? 0,
    community: p.community?.cells.length ?? 0,
    milestones: p.milestones?.events.length ?? 0,
    ask: p.verdict?.ask.length ?? 0,
  }
}
/** Every cited address -> the cards that cite it. */
const urlsOf = (p) => {
  const out = new Map()
  for (const c of CARDS) {
    JSON.stringify(p[c.key] ?? null, (k, v) => {
      if (typeof v === 'string' && /^https?:/.test(v)) out.set(v, (out.get(v) ?? new Set()).add(c.key))
      return v
    })
  }
  return out
}

const list = schools.filter((s) => !only || s.slug === only)
if (only && !list.length) {
  console.log(`No school with the slug "${only}" in src/data/schools.json.`)
  process.exit(0)
}

if (args.includes('--urls')) {
  for (const s of list.filter((s) => programs[s.slug])) {
    const home = new URL(BRANDS[s.slug]?.homepageUrl ?? 'https://x.invalid').hostname.replace(/^www\./, '')
    for (const [u, cards] of urlsOf(programs[s.slug])) {
      const host = new URL(u).hostname
      const kind = host === 'web.archive.org' ? 'ARCHIVE' : u.includes(home) || host === 'resources.finalsite.net' ? 'school' : 'THIRD PARTY'
      console.log(`${s.slug}\t${kind}\t${[...cards].join(',')}\t${u}`)
    }
  }
  process.exit(0)
}

if (args.includes('--bar')) {
  console.log('Shipped Global Exposure sections, fewest cards first, then fewest trips.\n')
  const rows = Object.entries(programs).map(([slug, p]) => ({ slug, ...count(p) }))
  rows.sort((a, b) => a.cards - b.cards || a.trips - b.trips)
  for (const r of rows) {
    console.log(`  ${r.slug.padEnd(22)} ${r.cards}/${CARDS.length} cards · ${r.trips} trips over ${r.years} school years · ${r.homestays} host-family stays · ${r.partners} partners · ${r.community} community cells · ${r.milestones} milestones`)
  }
  const min = (k) => Math.min(...rows.map((r) => r[k]))
  console.log(`\n  thinnest shipped: ${rows[0].slug}. Fewest anywhere: ${min('cards')} cards, ${min('trips')} trips, ${min('years')} school years.`)
  process.exit(0)
}

console.log(`Compare year (TRAVEL_YEAR): ${TRAVEL_YEAR}`)
for (const s of list) {
  const p = programs[s.slug]
  const k8 = BRANDS[s.slug]?.hasHighSchool === false
  console.log(`\n=== ${s.name} (${s.slug})${k8 ? ' — ends at grade 8' : ''}`)
  if (!p) {
    console.log(`  MODE: BUILD — no file in ${DIR}/`)
  } else {
    const missing = CARDS.filter((c) => !p[c.key]).map((c) => c.key)
    console.log(`  MODE: REFRESH${missing.length ? ` — cards it does not have: ${missing.join(', ')}` : ' — has every card'}`)
    const years = p.trips?.years ?? []
    for (const y of years) {
      const by = ['LS', 'MS', 'US'].map((d) => [d, y.trips.filter((t) => t.div === d).length]).filter(([, n]) => n).map(([d, n]) => `${n} ${d}`).join(', ')
      const hs = y.trips.filter((t) => t.homestay).length
      console.log(`  ${y.year}: ${y.trips.length} trips (${by})${hs ? ` · ${hs} host-family stays` : ''} · ${y.trips.map((t) => t.dest).join('; ')}`)
    }
    const newest = years.map((y) => y.year).sort((a, b) => startOf(b) - startOf(a))[0]
    const have = new Set(years.map((y) => startOf(y.year)))
    const gaps = []
    for (let y = Math.min(...have); y < Math.max(...have); y++) if (!have.has(y)) gaps.push(`${y}–${String(y + 1).slice(-2)}`)
    if (gaps.length) console.log(`  GAP: no trips on record for ${gaps.join(', ')}`)
    if (newest && startOf(newest) < startOf(TRAVEL_YEAR)) console.log(`  BEHIND: newest ledger year is ${newest}, the Compare year is ${TRAVEL_YEAR}`)
    const events = p.signup?.groups.flatMap((g) => g.events) ?? []
    if (events.length) {
      const past = events.filter((e) => { const d = whenDate(e.when); return d && d < today }).length
      console.log(`  sign-up dates: ${events.length}, ${past} already past${past === events.length ? ' — the whole card is a closed cycle' : ''}`)
    }
    const c = count(p)
    console.log(`  tiles: ${p.stats.map((t) => `${t.value} ${t.label}`).join(' | ')}`)
    console.log(`  partners ${c.partners} · community cells ${c.community} · milestones ${c.milestones} · questions ${c.ask}`)
    const u = [...urlsOf(p).keys()]
    console.log(`  cited addresses: ${u.length}, ${u.filter((x) => x.includes('web.archive.org')).length} of them archive copies`)
  }
  for (const r of ROWS) {
    const sub = r.subs?.[s.slug]
    console.log(`  Compare ${r.key}: ${s.slug in r.values ? r.values[s.slug] ?? '(null)' : '(no key)'}${sub ? ` — ${sub}` : ''}`)
  }
  const dir = at('source-material', 'international-travel', s.slug)
  for (const f of existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).sort() : []) {
    const dates = [...readFileSync(join(dir, f), 'utf8').matchAll(/20\d\d-\d\d-\d\d/g)].map((m) => m[0]).sort()
    console.log(`  record: ${f}${dates.length ? ` · newest date in it ${dates.pop()}` : ''}`)
  }
}
console.log('')
```
