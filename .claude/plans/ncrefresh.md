---
name: ncrefresh
title: /nc-admissions-refresh — a repeatable yearly refresh of the "Admission Rates at the Top NC Public Universities" card, with a derivation script and a source-to-card build gate
status: implemented
phases: 1
created: 2026-12-01
branch: feat/ncrefresh
prs: [548]
---

# /nc-admissions-refresh — roll the Top 6 NC admit-rate card forward a year

## Goal

Build a skill, `/nc-admissions-refresh`, that brings the College Support card *Admission
Rates at the Top NC Public Universities* (`ncAdmissions`) and its six Compare rows forward
to the newest fall term on the UNC System dashboard. Today a refresh means re-deriving
the scrape method, hand-computing about 400 figures across 11 schools, and hand-editing
about 90 templated sentences. After this plan, one script derives every figure and every
templated sentence from the committed `source-material/` records. A build gate holds the
card to those records, and the skill drives the scrape and hands a refresh brief to `/plan`.

**Fall 2026 is live on the dashboard now** (confirmed 2026-12-01, below). This plan builds
the tooling only. The Fall 2026 refresh is the skill's first run, done after this merges.

## Context

### What already exists — and what does not

- **`nc-admissions-data`** (`.claude/skills/nc-admissions-data/SKILL.md` +
  `reference/METHOD.md`) is the **scrape** skill. It covers how to get one school's
  Applied/Admitted/Enrolled per campus off the canvas-rendered Tableau dashboard, the traps,
  and the per-school `source-material` record format. It says nothing about updating the card.
- **Nothing covers a refresh.** The card was built once (plan `add-nc-admissions-data`,
  PRs #156/#157, 2026-08-19) and since edited by hand in consistency rounds 5 and 6, plus
  `admitrateheader` (#464) and `gradsfirst` (#394). Its figures are typed into 11 files.

### Where the card's data lives

- **Per school:** `src/data/collegeSupportPrograms/<slug>.ts`, the `ncAdmissions` block
  (type `NcAdmissions` in `src/data/collegeSupport.ts:153`). 11 schools hold it: cannon,
  carmel-christian, charlotte-catholic, charlotte-christian, charlotte-country-day,
  charlotte-latin, covenant-day, davidson-day, gaston-day, hickory-grove-christian,
  providence-day. The two K–8 schools (trinity-episcopal, charlotte-prep) have none.
- **Compare:** six rows `nc-admit-<university key>` in `src/data/metricValues.ts`
  (from line ~818, the "Top 6 NC public universities" banner comment). Cell =
  `Math.round(100 * accepted / applied)` from the counts, never the re-rounded one-decimal
  rate. Sub-line = `accepted / applied`. The Compare header/tips read the term from
  `ncAdmissions.latestTerm` at render (`src/pages/Compare.tsx:125–150`), so they need no edit.
- **Chrome is already term-free:** `sections.ncLedgerTerm` interpolates `{{term}}` from
  `latestTerm`, and `compare.ncAdmit*` interpolate `{{term}}`. No locale catalog changes on a refresh.
- **Source records:** `source-material/college-support/<slug>/<School full name> - College
  Support - UNC System Admissions.md` — e.g. `Cannon School - College Support - UNC System
  Admissions.md` (full school name, not the slug). Each has a `## Source` table, an
  `### Exact filter values used` table, `## Per-term counts` with one `### N. <University>`
  table per campus (columns `F2016 … F2025`; rows Applied / Admitted / Enrolled / Admit
  Rate; `—` = not published), a `## Derived figures` table and a
  `**Combined across the six campuses …**` line.

### Every typed copy of a figure or a term year, per school (all templated)

Measured 2026-12-01 with a throwaway script. **All 11 schools reproduce byte-for-byte**
from the rules below once integers carry US thousands separators
(`toLocaleString('en-US')`; Charlotte Catholic is the only school past 1,000):

| Field | Template (T = latest term, W = `Fall {T−4}–{T}`) |
|---|---|
| `headline` | `Across the six top-ranked NC public universities, {School name}’s applicants were admitted at a pooled {P} over the last five entering classes — {C} acceptances from {A} applications.` (`School name` = `name` in `src/data/schools.json`) |
| `subhead`, gap ≥ 10 pts | `{Lo} is the hard one: {lo rate} in Fall {T} — {c} of {a} — against far higher rates at the less-selective universities. These are UNC-system figures published by the state, not the school’s own.` |
| `subhead`, gap < 10 | `{Lo} is the hard one: {lo rate} in Fall {T} — {c} of {a} — {just \| a little} below {Ru short}’s {ru rate}. The other four ran {min}–{max}%. These are UNC-system figures published by the state, not the school’s own.` — `just` when gap < 3, else `a little`. `{Ru short}` is `NC State` for `NC State University`, the full name otherwise. `min`/`max` are over `Math.round` of the other four latest-term rates |
| `stats[0]` | value `{A}`, label `applications to the six universities, {W}` |
| `stats[1]` | value `{P}`, label `pooled admit rate — {C} of {A} across those five classes` |
| `stats[2]` | value `{lo rate}`, label `at {Lo} — {c} of {a} in Fall {T}, the lowest of the six that year` |
| `stats[3]` | value `{Most}`, label `drew the most applications in Fall {T} ({n})` |
| `latestTerm` | `'{T}'` |
| `universities[].applied/accepted/rate/ratePct/fiveYearRate/fiveYearApplied/fiveYearAccepted` | counts as recorded; `rate` = one-decimal `%` from the counts; `ratePct` = rate/100 to 3 dp; five-year = **pooled** `sum(admitted)/sum(applied)` over the last five terms, `—` cells excluded |
| `universities[].note` | the institutional prefix (`Flagship · Chapel Hill`, `Flagship STEM · Raleigh`, `Hometown campus`, `Greenville · eastern NC`, `Coastal · mid-selectivity`, `Piedmont Triad`), plus ` · the lowest of the six in Fall {T}` / ` · the highest of the six in Fall {T}` on the earning campus, plus `, tied with X` / `, tied with X and Y` per `check:ncsuper` |
| `methodNote` | identical at all 11; contains `Applied/Accepted are the Fall {T} entering class.` and `The 5-yr column pools {W} as sum(accepted)/sum(applied)` |
| `sources[0].label` | identical at all 11: `insight.northcarolina.edu — Applied, Admitted, Enrolled (Fall {first}–{T})` — the range the dashboard currently publishes |

"Lo" = lowest latest-term rate, "Ru" = runner-up, "Most" = most applicants in the latest
term; ties on rate break to the larger `applied` (the existing `check:ncsuper` rule).
Measured gaps (Lo → Ru, points): far-higher schools 12.7–33.6, `a little below`
4.4–6.1, `just below` 1.0–2.9, so the 3 / 10 thresholds reproduce all 11.

The `flags` (one `verify` flag on US News rank order) carry no term and are left alone.

### Hand-written restatements outside the card (cannot be templated)

- **Charlotte Country Day, *Where Graduates Go*** (`collegeSupportPrograms/charlotte-country-day.ts`
  ~L734, L740, L807): "UNC–Chapel Hill alone admitted 32 of them, up from 23 by the
  school’s count (the state’s Fall 2025 data shows 20)", three places. This compares the
  school's Class of 2026 count with the state's figure, and the Class of 2026 *is* the Fall
  2026 entering term. So on the Fall 2026 refresh this becomes a like-for-like comparison and
  must be rewritten by hand.
- Nothing else in `src/` restates these figures (grep for `state’s Fall`, `insight.northcarolina`).

### Full dependents scan (2026-12-01)

A tracked-file grep for the card key, the Compare keys, the record filename, the dashboard
host and the card's fixed phrases, plus checks of podcast data, OG/prerender, design sync,
coverage and local reports. Everything a data refresh can touch:

| Place | What it holds | On a refresh | Covered by |
|---|---|---|---|
| `src/data/collegeSupportPrograms/<slug>.ts` ×11, `ncAdmissions` | every figure + templated prose | rewritten | `nc:write` |
| `src/data/metricValues.ts`, six `nc-admit-*` rows | Compare cells + subs | rewritten | `nc:write` |
| `charlotte-country-day.ts` *Where Graduates Go* (~L734, 740, 807) | "the state’s Fall 2025 data shows 20" ×3 | **hand rewrite** | dependents `review` |
| `source-material/college-support/*/… UNC System Admissions.md` ×11 | the record | the skill merges | skill steps 4–5 |
| `.claude/docs/college-support/<slug>.md` ×11, `src/content/college-support/<slug>.json` ×11, `src/data/schools.json` | ingest-generated notes, content and manifest | regenerated | `ingest-source-material` |
| `src/data/overlays/college-support.<lang>.json` + `work/` ×9 locales | translated card prose | changed units re-translated | refresh plan Phase 2 |
| `.claude/docs/DATA-SCHEMA.md` | rule text with the term | regenerated | `npm run schema` (step 6 makes it term-agnostic) |
| Compare tips/headers, card ledger title | read `latestTerm` at render | automatic | — |
| `scripts/coverage_floor.mjs` / `CLAUDE.md` floor line (Davidson Day 34/46) | counts non-null Compare cells | **moves only if a cell becomes null** (e.g. a campus with no applicants in the new term) | refresh brief: run `npm run coverage:floor` and update `CLAUDE.md` + `/add-school` if it moves |
| `reports/episode-ideas/RUNNING.md` idea #2 (gitignored, local) | quotes Fall 2025 cells (`47 / 103`, `24 / 103`, `34 / 52`, `11 / 48`) | figures go stale; idea gets *more* timely | refresh brief: update its figures and note "Fall <T> just published" |
| Claude Design `College Support Section Redesign.dc.html` | captured from the built app 2026-11-22, so shows Fall 2025 figures | figures drift; no UX change | refresh brief: **optional**, default no re-capture (the hard rule covers UX changes; ask the user once) |
| `CLAUDE.md` L199, `.claude/SKILLS.md` L292, `nc-admissions-data/SKILL.md` L5/34/75, `METHOD.md` L22 | "Fall 2016–2025" | stale wording | this plan, steps 10–11 |
| `scripts/check_nc_superlatives.mjs`, `gen_data_schema.mjs`, `metricValues.ts` L821 comment | hardcoded `Fall 2025` | would fail or go stale | this plan, steps 5–6 |

**Checked, and needing no change:** `CollegeSupport.tsx`, `SchoolDetail.tsx` and `Compare.tsx`
(render from data); locale catalogs (chrome is term-free); `i18n_fields.mjs` (figure fields
already skipped); `check_college_urls.mjs`, `collegeUrls.ts` and `card_link_names.json`
(university names and the card title are unchanged); `metrics.ts` (the subtopic rule matches
the filename); the per-school comment blocks (no term); the `collegeSupport.ts` L162 comment
(`Fall 2025` is a format example); `podcastEpisodes.ts` (no episode on this card);
`gen_admissions_report.mjs`, OG and prerender (none read this card); `check:consistency`
(no rule on this card). There is no freshness stamp on the card or the page.

### Checks that guard the card today

- `check:ncrows` (`scripts/check_nc_compare_rows.mjs`) — Compare rows ⇄ card counts, one
  shared `latestTerm`. Term-agnostic already.
- `check:ncsuper` (`scripts/check_nc_superlatives.mjs`) — rank labels sit on the right
  campus. **Hardcodes `Fall 2025`** in `LOW_LABEL`, `HIGH_LABEL`, two finding messages,
  the tile regex comment and the OK line (L19–48, 104–105, 130, 158). A refresh fails it.
- **Nothing checks the card against `source-material`.** Today a mistyped count in the card
  passes every gate as long as the Compare row repeats it.
- `scripts/gen_data_schema.mjs` L603–616 writes `Fall 2025` into the `DATA-SCHEMA.md` rule
  text. `src/data/metricValues.ts` ~L821 has a `Fall 2025` comment.

### The dashboard as of 2026-12-01 (checked live during planning, via Claude in Chrome)

- **When it appeared:** the `About the Dashboard` tab reads **"Last Updated on 11/10/2026"**. On 2026-08-19 the term range was still Fall 2016–2025. So Fall 2026 appeared between those dates, most likely in the 2026-11-10 refresh. The dashboard keeps no history, so a later refresh may have replaced an earlier one.
- **Fall 2026 is published.** Term columns are now **Fall 2017 – Fall 2026**. **Fall 2016 has
  dropped off.** The dashboard is a rolling ten-term window, which METHOD.md does not say.
- **Earlier terms get revised.** Statewide Fall 2025 enrolled reads **40,199** today, but
  METHOD.md §4 recorded **40,200** on 2026-08-19. So a refresh must re-read **every** term,
  not just append one, and must log what moved.
- **Statewide anchor, all schools + all institutions, Fall 2026:** 369,671 applied /
  219,018 admitted / 41,157 enrolled / 59.2% admit / 18.8% yield. Fall 2025 still reads
  367,775 / 219,772 / 40,199 / 59.8%.
- The panel DOM order is unchanged (Institution, NC High School, NC High School District,
  Recent High School Graduate, Specific type, General type). The *visual* layout moved:
  the NC High School dropdown now sits at the bottom of the left rail, and Recent HS
  Graduate (Yes + No checked) at the top.
- The page loaded and rendered 8 canvases in the user's own Chrome through the Claude in
  Chrome extension, in an ordinary new tab. The filter-selection protocol was **not**
  exercised through the extension. Step 9 does that.

### Nearest analog

`/wells-fargo-cup` and `/athlete-commits` are the house pattern for a data-refresh skill.
Each re-verifies against the official source, saves `source-material`, reports deltas and
hands off to `/plan`, and never writes app code itself. `check:cup` is the analog for a
build gate holding typed figures to a ledger. This skill follows both.

## Decisions

- **A new skill, `nc-admissions-refresh`, alongside `nc-admissions-data`. The two are not
  merged.** The existing skill pulls one school's data, and the new one rolls all 11 cards
  forward. The new skill uses the old one's METHOD for the scrape and does not copy it.
- **The skill writes only `source-material` and hands off to `/plan`.** This is the house
  rule for research skills. A refresh changes parent-facing prose, so it needs `/implement`'s
  adversarial review and the English-first, then-locales split.
- **One script, `scripts/nc_admissions.mjs`, is the single source of the arithmetic and the
  templates.** It has three modes:
  - `--check`, the default. It is in the build as `check:ncsource`.
  - `--report` prints the old → new figures per school, for the skill's report.
  - `--write` rewrites the card blocks, the six Compare rows and each record's
    `## Derived figures` section.

  No hand arithmetic, ever. This is the same reasoning as "computed figures are never
  typed" on the Cup card.
- **`--check` compares byte-for-byte**, including the templated prose. A hand edit to a
  templated sentence therefore fails the build. That is intended: a wording change goes into
  the script's template, which applies it to all 11 schools at once. Fields not in the table
  above (`flags`, `ledgerTitle`, the other cards) are not checked.
- **Thresholds for the subhead form are 3 and 10 points**, calibrated above. They are
  recorded in the script with the measured gaps beside them.
- **A term that has dropped off the dashboard stays in the record**, with a note. The
  repo never deletes history it has. The pooled window only ever reads the newest five
  terms, so a dropped term never affects the card.
- **A revised earlier-term cell is overwritten with the dashboard's current value**, and
  the old value is logged in a new `## Refresh log` section of the record. The card shows
  what the state publishes now.
- **`latestTerm` is derived, not configured.** It is the newest term column present in the
  records, and all 11 must agree (`check:ncrows` already demands one shared term). A
  school whose newest term is blank in all six campuses is a finding to raise, not a silent
  shorter window.
- **`check:ncsuper` and `gen_data_schema.mjs` read the term from the cards.** `check:ncsuper`
  takes it from the shared `latestTerm` and builds `the lowest of the six in Fall ${T}`, so
  a refresh needs no edit to either script.
- **Scope: all schools by default, one school only when named** (user, 2026-12-01). A named
  school cannot advance to a new term alone, because Compare needs one shared term
  (`check:ncrows`). A single-school run is therefore a within-term re-verification unless
  the user agrees to run them all.
- **Scrape transport: Claude in Chrome first, CDP headful as the fallback.** This was the
  user's request (2026-12-01): "manually using my browser via claude extension". The
  extension's clicks are real input events, which the dashboard needs (METHOD §2.4). The
  CDP recipe stays documented as the fallback.
- **Single-phase.** This plan changes no rendered string. `--write` is not run against new
  data here. The proof is that `--check` passes on the current Fall 2025 data unchanged.
- **Plan name** `ncrefresh` (derived; the user gave none, and the branch is `main`).

## Approvals needed

None. There is no new card, row, metric key or styling, and the card is not reordered. A
new build gate and a new skill are tooling.

## Out of scope

- **Running the Fall 2026 refresh.** That is the skill's first run, after this merges
  (see the closing note). Do not scrape 66 combinations in this window.
- Changing the Top 6 set, the rank order or the US News `verify` flag.
- Adding a school to the card. A new school's first pull is `nc-admissions-data`'s job,
  and the new skill refuses a school with no existing record.
- Translating anything. No locale file changes.

## Steps

**Single-phase — adds no user-facing text.** `--check` must pass on the shipped Fall 2025
data with no edit to any `src/data` file.

1. **Branch** `feat/ncrefresh` from an up-to-date `main`.

2. **Write `scripts/nc_admissions.mjs`** (Node ESM, imported modules as `check_nc_compare_rows.mjs` does).
   - **Discover** the 11 records by globbing `source-material/college-support/*/* - College
     Support - UNC System Admissions.md`. Map each to its slug by folder name, and take the
     school name from `src/data/schools.json`.
   - **Parse** each `### N. <University>` table. Any number of `F<yyyy>` columns is allowed.
     Read the Applied, Admitted and Enrolled rows; `—` = null. Also read the optional
     `Dashboard range` row in `## Source` (added by step 3). Fail loudly on a table that
     does not parse. Never default a value to zero.
   - **Derive**, per the Context table: latest term T (the newest column holding any
     Applied value), the five-term window, per-university latest and pooled figures, the
     school-wide pooled total, the Lo, Ru and Most campuses with their tie rules, the
     subhead form, the headline, the four stats, the six `note`s, `methodNote`, the source
     label, `latestTerm`, and the six Compare cells and subs.
   - **Format integers with `toLocaleString('en-US')`** and rates half-up to one decimal.
   - A latest-term Applied that is `—` or 0 gets **no rate**, and the derived output says
     so. The type already allows that (plan `add-nc-admissions-data`: counts plus a
     `PUBLICATION GAP` flag, `rate` omitted).
   - **`--check`** (default): load each `collegeSupportPrograms/<slug>.ts` and
     `VALUE_METRICS`, and compare every derived field byte-for-byte. Print one `✗` line per
     mismatch (school, field, card value, derived value) and exit 1. Also compare each
     record's own `## Derived figures` table and `Combined across …` line. Print the same
     `OK — …` summary style as the other `check:nc*` scripts.
   - **`--report`**: per school, a table of old card value → derived value for every changed
     field, plus which campus became Lo, Ru or Most and whether the subhead form flips. Exit 0.
   - **`--school <slug>`** (optional, every mode) limits the run to one school. With
     `--write`, the six Compare rows are still rewritten, but only that school's cells
     change. Without it, every school with a record and a card is processed.
   - **`--write`**: edit only the string literals inside each `ncAdmissions: { … }` block
     (bounded as `check_nc_superlatives.mjs` bounds it, from `ncAdmissions:` up to the
     block's close), the six `nc-admit-*` rows' `values` / `subs` in `metricValues.ts`,
     and each record's `## Derived figures` section.
     - Keep each note's institutional prefix as it is in the file, and replace only the
       ranking suffix.
     - Afterwards, run `--check` in-process and exit 1 if it does not pass.
     - It must not touch anything outside those spans. Assert this by comparing the file
       outside the spans before and after.
   - The file header comment explains the why, as the sibling `check_nc_*.mjs` scripts do:
     no hand arithmetic, the rounding trap, pooled-not-mean, and the 3/10 thresholds with
     the measured gaps.

3. **Add `Dashboard range` to the 11 records** (`source-material/college-support/*/… UNC System
   Admissions.md`). Add one row, `| Dashboard range | Fall 2016 – Fall 2025 (as of 2026-08-19) |`,
   to each `## Source` table. This is a data-record edit; no figure changes. The source label
   template reads it, which keeps the current label `(Fall 2016–2025)` byte-identical.

4. **Wire the scripts** in `package.json`:
   - `"check:ncsource": "node scripts/nc_admissions.mjs --check"`
   - `"nc:report": "node scripts/nc_admissions.mjs --report"`
   - `"nc:write": "node scripts/nc_admissions.mjs --write"`

   Chain `npm run check:ncsource` into `build` **immediately before** `npm run check:ncsuper`.

5. **Make `check:ncsuper` term-agnostic** (`scripts/check_nc_superlatives.mjs`). Import the
   modules, as `check_nc_compare_rows.mjs` does, to read the one shared `latestTerm`. Fail
   if the schools disagree. Then build `LOW_LABEL` / `HIGH_LABEL`, the two tie messages, the
   tile-regex comment and the OK line from `Fall ${T}`. Update the header comment: the anchor
   is "the latest-term rate", with Fall 2025 kept only as the dated example. Behaviour on
   today's data is unchanged.

6. **Make the schema text term-agnostic.** In `scripts/gen_data_schema.mjs` L603–616, word the
   rule as `the lowest of the six in Fall <latest term>` (e.g. `Fall 2025`). Keep the
   2026-08-20 Cannon anecdote, which is history and correctly dated. Add one line naming
   `npm run check:ncsource` and `/nc-admissions-refresh`. Then run `npm run schema`.
   Also make the `metricValues.ts` ~L821 banner comment term-free ("the latest fall term").

7. **Register the dependents** in `scripts/data_dependents.json`. Add an entry with
   `id: "nc-admissions"`, title "Top 6 NC admit rates (UNC System dashboard)".
   - `triggers`: `source-material/college-support/*/* - College Support - UNC System Admissions.md`.
   - `auto`:
     - the `ncAdmissions` blocks and the six Compare rows (both written by `npm run nc:write`);
     - the Compare tips (from `latestTerm`);
     - `DATA-SCHEMA.md`;
     - the ingest outputs: `.claude/docs/college-support/<slug>.md`,
       `src/content/college-support/<slug>.json` (no content overlay exists for this topic,
       so nothing to translate) and `src/data/schools.json`.
   - `review` — every row of the scan table above that is not automatic:
     - Country Day's *Where Graduates Go* restatement ("the state’s Fall … data shows …",
       three places), and why it is hand-written;
     - the `src/data/overlays/college-support.<lang>.json` units changed by `--write`
       (Phase 2);
     - the coverage floor, only if a Compare cell went null;
     - `reports/episode-ideas/RUNNING.md` idea #2 (local, gitignored);
     - the optional Claude Design re-capture of `College Support Section Redesign.dc.html`.
   - `commands`: `npm run check:ncsource`, `check:ncsuper`, `check:ncrows`,
     `npm run schema && npm run check:schema`, `npm run coverage:floor`, `check:live`.

   Confirm `scripts/notify_dependents.mjs` matches the glob, given the spaces in the filename.

8. **Write the skill** `.claude/skills/nc-admissions-refresh/SKILL.md`.

   Its frontmatter `description` covers:
   - **The triggers:** `/nc-admissions-refresh`, `/nc-admissions-refresh <school>`, "refresh
     the UNC admit rates", "pull the latest fall term for the Top NC Public Universities
     card", "is Fall <year> out".
   - **The default scope:** "refreshes **every** school with the card unless a school name
     is given".
   - **The browser:** "drives the dashboard in the user's own Chrome through the **Claude
     in Chrome extension** (`mcp__claude-in-chrome__*`)".
   - **The boundary:** "writes ONLY source-material and the plan (via /plan), never app code".

   The body:
   - **Hard constraints.** No app code; no deploy; no new card/row (UX gate); Top 6 fixed;
     no student names (the data has none, but say so for the brief); the denominator rule.
   - **Step 0 — Scope: every school unless one is named.** This is the default with no
     argument.
     - **No argument:** refresh **all** schools that hold the card. Build the list at run
       time: every `src/data/collegeSupportPrograms/<slug>.ts` with an `ncAdmissions` block
       that also has a record in `source-material/college-support/<slug>/`. Today that is 11.
       Never hardcode the list, and **never ask "which school?"** when none was given.
     - **A school name given:** resolve it against `src/data/schools.json` (name or slug,
       case-insensitive; "Country Day" → `charlotte-country-day`), confirm the match in one
       line, and run Steps 3–7 for that school only. The sweep becomes 1 × 6.
     - **Refuse** a name that matches no roster school, matches more than one, or names a
       school without the card (the K–8 schools, or a school with no record). The refusal
       says that a first pull is `nc-admissions-data`'s job.
     - **The one-term rule.** `check:ncrows` requires every school to share one `latestTerm`,
       so **a single school can never advance to a new term on its own**. If a school is
       named and Step 1 finds a newer term, say so. Then ask one question: run all schools
       now (recommended), or refresh the named school within the current term only? The
       second option picks up revisions and corrections to existing terms, and never adds
       the new column.
   - **Step 1 — Is there a new term?** Read the shared `latestTerm` from the cards. Load the
     dashboard (`nc-admissions-data` METHOD §2.2 wait rule) and read the `Fall yyyy` labels
     from `document.body.innerText`. If the newest is not newer than `latestTerm` and no
     school was named, report "nothing new" with the dashboard's range, and stop. (A named
     school continues, as a within-term re-verification.) Also capture the statewide row as
     the smoke anchor.
     **Also open the `About the Dashboard` tab** (same workbook; view URL
     `…/views/db_freshmen/AbouttheDashboard?:embed=y&:isGuestRedirectFromVizportal=y`)
     and read its `Last Updated on MM/DD/YYYY` line from `innerText`. Report it, and record
     it in the record's `## Refresh log` and `## Source` table as `Dashboard last updated`.
     It is the only publish date the dashboard gives, and a newer date with no new term is
     itself a signal that earlier terms may have been revised.
   - **Step 2 — Browser: the Claude in Chrome extension.** This is the primary transport,
     and the skill says so up front, before Step 1, because Step 1 already needs the browser.
     The section must contain:
     - **Load the extension's guide first.** Load the `anthropic-skills:chrome-browser`
       skill before the first browser call.
     - **Load the tools in ONE `ToolSearch` call.** The exact query:
       `select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__tabs_close_mcp`.
       If the only tool present is `enable__mcp__claude-in-chrome`, call it first.
     - **Check the connection.** Call `tabs_context_mcp` with `createIfEmpty: true` first. If
       it errors or gets no response, tell the user to open Chrome and turn on the Claude in
       Chrome extension, then wait. Never retry the same call more than twice.
     - **Work in a new tab** from `tabs_create_mcp`. Never use one of the user's own tabs,
       and close the tab at the end.
     - **Which tool does what:**
       - `navigate` loads the dashboard URL.
       - `javascript_tool` waits for the canvases, finds `.QuickFilterPanel` panels and
         their `.tabComboBoxButton` rectangles, counts checked boxes in the open menu, and
         reads the panel `innerText` to verify a selection.
       - `computer` `left_click` does every click in the menus. These are real input events,
         which Tableau requires; METHOD §2.4 records that synthetic `dispatchEvent` clicks
         are ignored. Take coordinates from a `screenshot` or `getBoundingClientRect()`.
       - `computer` `screenshot` / `zoom` reads the canvas-rendered values. Close the
         dropdown first so it does not cover the table.
     - **Proven in planning:** on 2026-12-01 the extension loaded the dashboard, rendered it
       (8 canvases) and read the panels and term labels. The selection protocol through the
       extension is proven by this plan's step 9. Record its result here.
     - **Avoid dialogs.** Avoid anything that opens a browser dialog (chrome-browser skill
       rule).
     - **The fallback:** use METHOD §2's CDP headful recipe only if a dropdown ignores the
       extension's clicks after two tries, or the extension is unavailable and the user
       agrees. Say which transport was used in the report and the `## Refresh log`.
   - **Step 3 — Smoke test.** Before the sweep, check Cannon School × UNC-Chapel Hill.
     Every term still on the dashboard must match the record, or differ only where the
     revision log will explain it. A mismatch on several terms means the wiring is wrong:
     stop.
   - **Step 4 — Sweep every school in scope × 6.** By default that is all 11 schools
     (66 pairs); for one named school it is 6. Use the exact strings: METHOD §3.1 for the institutions and
     §3.2 for the schools (`Carmel Christian`, not "Carmel Christian School"). Order it
     institution-outer and school-inner (METHOD §7), and use the clear-then-check-one protocol
     (§2.6), verifying the panel text after each selection. Read **all ten term columns**
     from a screenshot. After each institution, write its results into the in-scope records, so a
     crash loses at most one institution. Report progress per institution.
   - **Step 5 — Merge into the records.**
     - Add the new `F<T>` column.
     - Keep any dropped term, with a one-line note: `Fall <yyyy> is no longer on the
       dashboard as of <date>; values kept from the <date> scrape.`
     - Overwrite revised cells and log each old → new value under `## Refresh log`
       (date, new term, revised cells, transport used).
     - Update `Dashboard range` and the provenance header's dates. Run the METHOD §4 sanity
       rules: Admitted ≤ Applied, Enrolled ≤ Admitted, rate ≈ Admitted/Applied.
   - **Step 6 — Report.** Run `npm run nc:report` (with `-- --school <slug>` when one school
     was named) and give the user its tables. Give the
     school-level headline change, the campuses that became Lo / Most / highest, the subhead
     form flips, every revised earlier-term cell, and every new `—` cell. A blank cell is
     *not published*, never zero.
   - **Step 7 — Hand off to `/plan`** with a brief. The suggested name is `nc<T>` (e.g.
     `nc2026`) for an all-schools run, or `nc<slug-short><T>` for one school. If a
     within-term single-school run changed no card figure, report that and stop without a plan.
     The brief must carry:
     - **Two phases.** The prose changes.
     - **Phase 1:**
       - `ingest-source-material` on the 11 records, then `npm run nc:write`.
       - Hand-rewrite the Country Day restatement. It is like-for-like when T equals the
         school's newest senior class.
       - `npm run schema`, then the build.
       - A browser check of 2–3 school cards at desktop and 390px, plus Compare › College
         Support.
     - **Phase 2:** re-translate the changed `college-support` overlay units in all
       `PROSE_TRANSLATED` locales.
       - Units where only figures changed are carried by token substitution of the
         figures. Units whose campus name or subhead form changed get a real translation.
       - Point at `.claude/docs/prose-translation-architecture.md`, and at the rule that
         `--write` re-orders nothing, so the `at` paths are stable.
       - Run `check:figures`, `check:sepdrift`, `check:digits`, `check:live` and
         `check:runtime`, and do an RTL probe of `fa`/`ar` ranges.
     - The plan must state that the Compare chrome and the card chrome need no locale edits.
     - **Carry the full dependents list.** Paste `npm run dependents` output into the
       brief, and walk every non-automatic row of this plan's scan table:
       - the Country Day restatement;
       - `npm run coverage:floor` if any Compare cell went null, then update the `CLAUDE.md`
         floor line and `/add-school` to match;
       - update idea #2 in `reports/episode-ideas/RUNNING.md` (local, never committed);
       - ask the user once whether to re-capture the College Support design file. The
         default is no, because a figures-only change is not a UX change.
   - **Relationship to other skills.** `nc-admissions-data` (method, first pulls),
     `ingest-source-material`, `/plan`.

9. **Exercise the transport once (the only live step).** With the extension connected,
   run the skill's Step 1 and Step 3 against the live dashboard: new-term detection, then
   the Cannon × UNC-Chapel Hill smoke test. Write **nothing** to `source-material`. Record
   the result in the plan's `## Implementation notes`, and fold any method correction into
   the skill. If the extension cannot drive the dropdown, record that, make CDP the primary
   transport in the skill, and say so in the PR. If the extension is not connected, skip the
   step, say so in the PR, and leave the skill's transport note as "to be confirmed on first run".

10. **Update `nc-admissions-data`.**
    - In `reference/METHOD.md`, add a §4 statewide **Fall 2026** anchor (figures in Context
      above) beside the old Fall 2025 one, and note the 40,200 → 40,199 revision as the
      evidence that earlier terms move.
    - In METHOD.md, add a short **§1b "The window rolls"**: ten terms, the oldest drops each
      year, Fall 2016 is gone as of 2026-12-01, and the Cannon Fall 2016 reference row can
      no longer be reproduced (the smoke test uses Fall 2025 and later).
    - In METHOD.md, note the moved visual layout, and the Claude in Chrome transport as
      preferred, citing the user's 2026-12-01 request.
    - In `SKILL.md`, change "Fall 2016–2025" in the description and body to "the ten most
      recent fall terms (a rolling window)". Add a "Refreshing the card" pointer to
      `nc-admissions-refresh`.

11. **Update the docs that describe the area.**
    - **`.claude/SKILLS.md`:**
      - Add an at-a-glance row (🔄 `nc-admissions-refresh` | Roll the Top 6 NC admit-rate
        card to the newest fall term | ❌ Never | —).
      - Add a full section after `nc-admissions-data`, and amend that skill's section to
        point to it. The section states that the skill runs all schools unless one is
        named, that it uses the Claude in Chrome extension, and that it follows the
        one-term rule.
      - Bump the count to **18 active**, the "Eight skills feed research" sentence to nine
        (naming it), and **Last updated** to the merge date.
    - **`.claude/SKILLS.md` L292** and **`CLAUDE.md` L199**: replace "Fall 2016–2025" with
      "the ten most recent fall terms (a rolling window)". The same goes for
      `nc-admissions-data/reference/METHOD.md` L22, alongside step 10.
    - **`CLAUDE.md`:** in the *NC university admissions data* section, add one short
      paragraph. It names `/nc-admissions-refresh`, `check:ncsource` and the rolling window,
      and says a refresh is the skill's job, never a hand edit.

12. **Verify** (below), then commit with explicit paths only (`git status --short` first;
    the tree has unrelated modified `source-material` files and an untracked
    `.claude/plans/consistency7-data/` that are **not** part of this change), push, open
    the PR with `--body-file`, merge, and pull `main`. Do not deploy.

## Files touched

| File | Change |
|---|---|
| `scripts/nc_admissions.mjs` | new — derive / check / report / write |
| `package.json` | edit — three scripts; `check:ncsource` chained into `build` |
| `scripts/check_nc_superlatives.mjs` | edit — term read from `latestTerm` |
| `scripts/gen_data_schema.mjs` | edit — term-agnostic rule text, new check named |
| `.claude/docs/DATA-SCHEMA.md` | regenerated — `npm run schema` |
| `src/data/metricValues.ts` | edit — one comment only (no value changes) |
| `scripts/data_dependents.json` | edit — new `nc-admissions` entry |
| `source-material/college-support/*/… UNC System Admissions.md` (11) | edit — `Dashboard range` row |
| `.claude/skills/nc-admissions-refresh/SKILL.md` | new |
| `.claude/skills/nc-admissions-data/SKILL.md`, `reference/METHOD.md` | edit — rolling window, Fall 2026 anchor, transport, pointer |
| `.claude/SKILLS.md` | edit — new entry, counts, date |
| `CLAUDE.md` | edit — one paragraph |
| `.claude/plans/ncrefresh.md`, `INDEX.md` | edit — implementation notes, status |

## Verification

- [ ] `npx tsc -b` — clean (memory: trust `tsc -b`, not `--noEmit`).
- [ ] `npm run check:ncsource` — **OK on today's data with zero `src/data` value edits.**
      This is the proof that the templates match what shipped.
- [ ] **Negative test 1 (isolated):** change one count in Cannon's `ncAdmissions` (e.g.
      UNC-Chapel Hill `accepted: '20'` → `'21'`) → `check:ncsource` fails naming
      `cannon` and that field. Revert with `git diff` to confirm the file is clean.
- [ ] **Negative test 2 (isolated):** change one Fall 2025 cell in Cannon's *record* →
      `check:ncsource` fails on the card fields that depend on it. Revert.
- [ ] **Round-trip test:** copy the 11 records and the 11 card files to a scratch tree, add
      a synthetic `F2026` column to the copies, and run `--write` against the copy. Point
      the script at it with a `--root <dir>` flag; add that flag if it is missing.
      Confirm:
      - every templated field moves to `Fall 2026` / `Fall 2022–2026`;
      - the diff stays inside the `ncAdmissions` blocks and the six rows;
      - `--check` then passes on the copy.

      Never run `--write` against the real tree in this plan.
- [ ] **Scope flag:**
  - `npm run nc:report` covers all 11 schools.
  - `npm run nc:report -- --school cannon` covers Cannon only.
  - `-- --school trinity-episcopal` and `-- --school nosuchschool` each exit 1, with a
    message naming the reason (no card / no such school).
- [ ] **Skill text check:** `SKILL.md` says no argument means all schools and never asks
  "which school?". It states the one-term rule. Its browser section names the Claude in
  Chrome extension, the one-call `ToolSearch` list and the connection check, before Step 1.
- [ ] `npm run check:ncsuper` and `npm run check:ncrows` — OK, unchanged output apart from wording.
- [ ] `npm run schema && npm run check:schema` — clean.
- [ ] `npm run dependents` on the branch lists the new entry for the edited records.
- [ ] `npm run build` — succeeds with `check:ncsource` in the chain.
- [ ] Step 9 result recorded (transport works, or the documented fallback).

No browser check of the app is needed, because nothing rendered changes. `check:ncsource`
passing with no data edit proves that.

## Risks

| Risk | Mitigation |
|---|---|
| `--write` corrupts a `.ts` file outside the card | Edit only bounded spans; byte-compare outside them; in-process `--check` after writing; round-trip test on a scratch copy |
| Byte-for-byte prose check is brittle for a future intentional wording change | Intended. Change the template in the script, which moves all 11 schools; the header comment says so |
| A future refresh makes Ru or Most a tie the template cannot word | `--report` / `--check` exits with a specific "needs a wording decision" finding rather than guessing; the skill surfaces it to the user |
| A threshold edge case (gap exactly 3.0 or 10.0) | Comparisons are `< 3` and `< 10` on unrounded rates, documented in the script |
| The extension cannot drive Tableau's dropdown | CDP recipe stays in METHOD §2 as the fallback; step 9 finds out before the real run |

## Open questions

- Should the Fall 2026 refresh be folded into this PR instead of being the skill's first
  run? — **default:** no. Keep tooling and data separate. The data change needs two phases
  and an adversarial review of its prose, and this plan ships none of that.

## What happens after this merges

Run `/nc-admissions-refresh` in a new window. It finds Fall 2026, scrapes the 66
school × campus pairs, merges them into the 11 records, reports the deltas, and hands a
two-phase `nc2026` brief to `/plan`.

## Implementation notes

### Deviation — the five-year window (user decision 2026-12-01)

The plan said all 11 schools reproduce byte-for-byte, so `check:ncsource` would pass with
zero `src/data` edits. It did not: **9 of 11 matched, and 2 did not.** At two pairs the
dashboard publishes no column for some fall terms:

- Davidson Day × UNC Greensboro has no Fall 2018, 2019, 2023 or 2024;
- Covenant Day × UNC Greensboro has no Fall 2023.

The shipped five-year cells pooled the last five *published columns*, which reached back
to Fall 2017 / Fall 2020. The card's own labels say the pool is **Fall 2021–2025**. Asked
which to encode, the user chose the calendar window and a fix in this PR. So:

- `nc_admissions.mjs` pools Fall T−4 … Fall T (header comment "FIVE CALENDAR TERMS, NOT
  FIVE COLUMNS");
- `npm run nc:write -- --school davidson-day` and `-- --school covenant-day` rewrote the two
  cards and the two records' Derived figures:
  - Davidson Day: headline and tiles 177/298 (59.4%) → 173/294 (58.8%), UNCG 10 of 10 → 6 of 6;
  - Covenant Day: 301/499 (60.3%) → 300/498 (60.2%), UNCG 11 of 14 (78.6%) → 10 of 13 (76.9%).
- Both records got a `## Refresh log` entry. The Compare rows did not change (latest term only).
- **The plan said this PR touches no locale file.** That no longer held. The four changed
  units per locale (two headlines, two pooled-rate tile labels) were carried in all nine
  `PROSE_TRANSLATED` locales by figure substitution: the English, the stamp and only the
  figure tokens in `t`, in both the work file and the shipped overlay. A data correction
  re-using existing strings is single-phase under `CLAUDE.md`, so the plan stays
  single-phase. Splice dry-run: 1,783 kept, 0 added, 0 dropped per locale. `check:runtime`,
  `check:live`, `check:digits` (36 units, 0 to review) and `check:sepdrift` (0) are clean.
- Ingest regenerated the 11 college-support notes and content. The single-topic ingest
  reordered `src/data/schools.json` with an identical document set, so it was restored to
  HEAD.
- Because two cards now render different figures, a browser check was added: headless real
  Chrome on Davidson Day (en, es) and Covenant Day (en, fa). New figures present, none of
  the old ones.

### Step 9 — the Claude in Chrome transport, live (2026-12-01)

It works end to end. Nothing was written to `source-material`.

- **New-term detection:** 8 canvases, term labels Fall 2017 – Fall 2026. Fall 2016 is gone.
- **Statewide anchor:** Fall 2026 reads 369,671 / 219,018 / 41,157 / 59.2% / 18.8%, as
  planned.
- **Smoke test, Cannon School × UNC-Chapel Hill:** all nine overlapping terms (Fall 2017–2025)
  match the record cell for cell, with no revisions. The new Fall 2026 column reads 50 / 15 /
  6 (30.0%).

Method corrections were folded into the skill's Browser section and METHOD §2.0 / §2.3:

- click the checkbox `input`, not the row text (a label click left the count unchanged);
- the NC High School menu opens upward;
- its length depends on the Institution selected (873 rows for UNC-Chapel Hill, not 1,108);
- `scrollIntoView` via `javascript_tool`, then click with `computer`.

### Verification (2026-12-01)

- `npx tsc -b` clean. `npm run build` green with `check:ncsource` in the chain (before and
  after the review fixes). The page dumps were byte-identical before and after the fixes.
- `check:ncsource` OK on the shipped data after the two-school correction (825 items).
- **Negative test 1:** Cannon UNC-Chapel Hill `accepted` 20 → 21 fails on exactly
  `cannon: unc-chapel-hill.accepted`.
- **Negative test 2:** Cannon's record Fall 2025 Admitted 20 → 21 fails on the 15
  dependent fields: the headline, subhead, tiles, the rate and five-year fields, both
  Compare cells and the record's Derived figures.
- Both files were restored and re-checked clean.
- **Round-trip** on a scratch copy with a synthetic F2026 column:
  - every templated field moves to Fall 2026 / Fall 2022–2026 / Fall 2017–2026;
  - only the 11 card blocks and the six rows' cell literals change;
  - `--check`, `check:ncsuper` and `check:ncrows` pass on the copy.
- **Gap round-trip** (after review fix 2), with Cannon × UNC Greensboro blank in F2026:
  - the gap row is written (`—` counts, no rate, null Compare cells), and the labels read
    "of the five with a Fall 2026 rate";
  - filling the gap restores the original field shape;
  - a gap at Davidson Day ("just below … the other four" form) is refused as a wording
    decision.
- **Scope flag:** `nc:report` covers 11 schools; `--school cannon` covers 1;
  `trinity-episcopal` and `nosuchschool` exit 1 with their reasons.
- **Overlays:** `check:runtime` and `check:live` resolve in all 9 locales;
  `check:digits` compared 36 units with 0 to review; `check:sepdrift` 0 in all 9.

### Adversarial review 2026-12-01

**Pass 1** (commit `017e4546`): 6 found, 6 confirmed, 0 rejected, 6 fixed, 0 declined.

- #1 (R1) must-fix — the skill did not read or record the dashboard's `Last Updated` date
  (plan Step 1). **Fixed:** Step 1 and Step 5, plus the SKILLS.md rows.
- #2 (R2) should-fix — one pair with no new-term column made `nc:write` refuse every
  school. **Fixed:**
  - the gap row is written by the script;
  - `check:ncrows` and `check:ncsuper` accept it;
  - the refusal stays only for an unwordable sentence. It is still all-or-nothing, because
    Compare needs one shared term, and that is documented.
- #3 (R3) should-fix — the schema doc said the term is "per school" and pools "the five
  most recent terms". **Fixed:** the generator now says one shared term and five calendar
  terms; the 11 records' Derived intro and Combined line now name the window.
- #4 (R4) minor — the source-label range was never checked against the latest term.
  **Fixed:** `check:ncsource` fails on a missing or stale `Dashboard range` row.
- #5 (R5) minor — the INDEX row said "no rendered change". **Fixed** at close-out.
- #6 (R6) minor — METHOD.md contradicted itself (Fall 2016 smoke tables; the 1,108-row
  menu). **Fixed:** §2.5 trap, and §4 points at §1b.

**Pass 2** (fix diff `017e4546..c1daca4a`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0
declined.

- #1 (P2-1) minor — Step 1 said "stop" before the About-tab read, and the first run had no
  stored date. **Fixed:** the read now comes before the decision, and the first run
  records the date.
- #2 (P2-2) minor — "five most recent terms" survived in the script header and a comment
  in the 11 card files. **Fixed:** reworded to the calendar window (comments only).
- #3 (P2-3) minor — a gap row left "of the six" labels. **Fixed:** the script and
  `check:ncsuper` use "of the five with a Fall T rate" when a campus has no rate.

**Fixed, not re-reviewed:** pass-2 #1, #2 and #3 (no third pass, by rule).

**Open:** none.
