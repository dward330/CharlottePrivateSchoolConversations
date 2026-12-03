---
name: nc-admissions-refresh
description: >
  Roll the College Support card "Admission Rates at the Top NC Public Universities"
  (`ncAdmissions`) and its six Compare rows forward to the newest fall term on the UNC
  System dashboard, or re-verify the current term. Use when the user types
  /nc-admissions-refresh or /nc-admissions-refresh <school>, or asks to "refresh the UNC
  admit rates", "pull the latest fall term for the Top NC Public Universities card", or
  "is Fall <year> out". It refreshes EVERY school with the card unless a school name is
  given, and never asks "which school?" when none was. It drives the dashboard in the
  user's own Chrome through the Claude in Chrome extension (`mcp__claude-in-chrome__*`),
  merges every term into the source-material records, reports old → new figures with
  `npm run nc:report`, and hands a two-phase brief to /plan. It writes ONLY
  source-material and the plan (via /plan), never app code.
---

# /nc-admissions-refresh — roll the Top 6 NC admit-rate card forward

The UNC System publishes a new fall term each autumn. This skill brings the
`ncAdmissions` card on every school page and the six `nc-admit-*` Compare rows up to it.

It does the **research half** only. The scrape lands in the committed
`source-material` records. Every figure and every templated sentence on the card is then
**derived** from those records by `scripts/nc_admissions.mjs`, so nobody types a figure:

| Command | What it does |
|---|---|
| `npm run check:ncsource` | In the build. Holds the card, the six Compare rows and each record's `## Derived figures` to the records, byte for byte |
| `npm run nc:report` | Old card value → derived value, per school, plus which campus became lowest / runner-up / highest / most-applied and whether the subhead wording flips |
| `npm run nc:write` | Rewrites the card blocks, the six rows and the records' Derived figures. **`/implement` runs it, never this skill** |

All three take `-- --school <slug>`.

**Read [`../nc-admissions-data/reference/METHOD.md`](../nc-admissions-data/reference/METHOD.md)
before the first browser call.** That skill owns the scrape method, the exact filter
strings and the traps. This skill uses it and does not copy it.

## Hard constraints

- **No app code.** This skill writes `source-material/college-support/<slug>/… UNC System
  Admissions.md` and hands off to `/plan`. `npm run nc:write` belongs to `/implement`.
- **No deploy.** Never run `npm run deploy`.
- **No new card, row, metric key or styling.** The UX-design standard in `CLAUDE.md`
  applies. A refresh changes figures and the sentences built from them, nothing else.
- **The Top 6 are fixed.** `UNC-Chapel Hill`, `NC State University`, `UNC Charlotte`,
  `East Carolina University`, `UNC Wilmington`, `UNC Greensboro`, as exact dashboard
  strings. Do not re-derive or re-ask them.
- **No student names.** The dashboard holds none. Say so in the `/plan` brief anyway,
  because the brief briefs agents.
- **Carry the denominator.** A rate is never reported without its `admitted of applied`
  counts. A `—` cell is **not published**, never zero. One exception in meaning, not in
  notation: a blank **Enrolled** cell is no students enrolled (the dashboard's own yield
  row reads 0.0% there, Charlotte Catholic record `## Method`, 2026-12-03). It is still
  recorded `—` and printed `—` on the card, never `0`.
- **No first pulls.** A school without a record is `nc-admissions-data`'s job.

## Browser: the Claude in Chrome extension

This is the primary transport. The user asked for it on 2026-12-01 ("manually using my
browser via claude extension"). It comes before Step 1 because Step 1 already needs the
browser.

1. **Load the extension's guide first:** the `anthropic-skills:chrome-browser` skill.
2. **Load the tools in ONE `ToolSearch` call**, exactly:
   `select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__tabs_close_mcp`.
   If the only tool present is `enable__mcp__claude-in-chrome`, call it first.
3. **Check the connection.** Call `tabs_context_mcp` with `createIfEmpty: true`. If it
   errors or gets no response, tell the user to open Chrome and turn on the Claude in
   Chrome extension, then wait. Never retry the same call more than twice.
4. **Work in a new tab** (`tabs_create_mcp`, or the empty tab `createIfEmpty` made). Never
   use one of the user's own tabs. Close your tab at the end.
5. **Avoid anything that opens a browser dialog.** A dialog blocks the extension.

### Which tool does what

| Tool | Job |
|---|---|
| `navigate` | Load the dashboard URL (METHOD, top) |
| `javascript_tool` | Wait for canvases; find `.QuickFilterPanel` panels and their `.tabComboBoxButton` rectangles; find the open menu; count checked boxes; `scrollIntoView` a school row; read panel `innerText` to verify a selection; read `Fall yyyy` labels |
| `computer` `left_click` | **Every click in the menus.** These are real input events, which Tableau requires (METHOD §2.4: a synthetic `dispatchEvent` is ignored) |
| `computer` `zoom` / `screenshot` | Read the canvas-rendered values. Close the dropdown first |

### What the live test found (2026-12-01, plan `ncrefresh` step 9)

The extension drove the whole protocol: it loaded the dashboard (8 canvases), opened both
dropdowns, cleared and selected, and the table read correctly. Use these rules:

- **Click the checkbox, not the label.** In the Institution menu a click on the row's
  text (about 40 px into the row) left the count unchanged. A click on the centre of the
  row's `input[type=checkbox]` rectangle toggled it. Take coordinates from
  `getBoundingClientRect()` of the input. Viewport CSS pixels are the `computer`
  coordinates (the device pixel ratio does not matter).
- **Measure after every click** (wait ~2.5 s): the checked count, and the names of the
  checked rows. Loop on the measured count (METHOD §2.6); never assume a click worked.
- **The NC High School menu opens UPWARD** (its combobox now sits at the bottom of the
  left rail), and **its length depends on the Institution selected**: 873 rows with
  UNC-Chapel Hill selected, against METHOD's 1,108 with all institutions. Find the menu as
  the `div` with more than 500 children only while that is true; for a small campus, find
  it as the `div` holding a checkbox and the exact school string instead.
- **Bring the school into view with JavaScript, then click with `computer`.**
  `row.scrollIntoView({block: 'center'})` is a scroll, not a click, so it is safe. Then
  read the checkbox rectangle and `left_click` it.
- **Close a dropdown by clicking empty chart space** (top right, e.g. `(1100, 60)` in a
  1512 × 767 viewport), then wait ~5 s for the re-render before reading panels or the table.
- **Verify the panels before reading numbers:** `Filter Institution Inclusive
  <campus>` and `Filter NC High School Inclusive <school>`. The district panel flipping to
  `Not Applicable` is expected (METHOD §3.3).
- **Read the table with `zoom`** on the region under the chart (rows Applied, Admitted,
  Enrolled, Admit Rate, Yield Rate; all ten term columns fit).

### The fallback

Use METHOD §2's headful-CDP recipe only if a dropdown ignores the extension's clicks after
two tries, or the extension is unavailable and the user agrees. Say which transport was
used in the report and in each record's `## Refresh log`.

## Step 0 — Scope: every school unless one is named

- **No argument: refresh ALL schools that hold the card.** Build the list at run time:
  every `src/data/collegeSupportPrograms/<slug>.ts` with an `ncAdmissions` block that also
  has a record in `source-material/college-support/<slug>/`. Today that is 11. Never
  hardcode the list, and **never ask "which school?"** when none was given.
- **A school name given:** resolve it against `src/data/schools.json` (name or slug,
  case-insensitive; "Country Day" → `charlotte-country-day`). Confirm the match in one
  line, then run Steps 3–7 for that school only, which makes the sweep 1 × 6.
- **Refuse** a name that matches no roster school, matches more than one, or names a
  school without the card (the K–8 schools, or a school with no record). The refusal says
  that a first pull is `nc-admissions-data`'s job. `npm run nc:report -- --school <slug>`
  makes the same refusal, so use it to check.
- **The one-term rule.** `check:ncrows` requires every school to share one `latestTerm`,
  so **a single school can never advance to a new term on its own.** If a school is named
  and Step 1 finds a newer term, say so, then ask one question: run all schools now
  (recommended), or refresh the named school within the current term only? The second
  option picks up revisions and corrections to existing terms, and never adds the new
  column.

## Step 1 — Is there a new term?

Read the shared `latestTerm` from the cards (`npm run check:ncrows` prints it). Load the
dashboard, wait for the canvases (METHOD §2.2), and read the `Fall yyyy` labels from
`document.body.innerText`. Also capture the statewide row (all institutions, all schools;
the default view) as the smoke anchor, and compare it with METHOD §4.

**Then, before deciding anything, open the `About the Dashboard` tab** (same workbook, in
the same tab):

```
https://insight.northcarolina.edu/t/Public/views/db_freshmen/AbouttheDashboard?:embed=y&:isGuestRedirectFromVizportal=y
```

Read its `Last Updated on MM/DD/YYYY` line from `document.body.innerText` (it read
`11/10/2026` on 2026-12-01). It is the only publish date the dashboard gives. Compare it
with the `Dashboard last updated` row in the records' `## Source`. **On the first run no
record has that row yet: record the date (Step 5), and compare from the next run on.**

Now decide:

- **A newer term:** continue to the sweep.
- **Nothing newer, a school named:** continue, as a within-term re-verification.
- **Nothing newer, no school named, same update date (or no stored date yet):** report
  "nothing new" with the dashboard's range and update date, and stop.
- **Nothing newer, no school named, but a newer update date:** earlier terms may have been
  revised. Say so, and offer a within-term re-verification of every school instead of
  stopping silently.

## Step 2 — Browser

See **Browser** above. Set it up before Step 1.

## Step 3 — Smoke test

Before the sweep, select **Cannon School × UNC-Chapel Hill**. Every term still on the
dashboard must match the record, or differ only in a way the revision log will explain.
A mismatch on several terms means the wiring is wrong: stop and say so. (Fall 2016 is
off the dashboard since the Fall 2026 term, so the smoke test uses the terms that remain;
see METHOD §1b.)

## Step 4 — Sweep every school in scope × 6

All 11 schools by default (66 pairs); 6 for one named school.

- Use the exact strings: METHOD §3.1 for the institutions, §3.2 for the schools
  (use the exact string from the live list: `Carmel Christian School` as of 2026-12-01; it
  read `Carmel Christian` in August, so re-check every string each run).
- Order it **institution-outer, school-inner** (METHOD §7).
- Use clear-then-check-one (METHOD §2.6) with the checkbox rules above, and verify the
  panel text after every selection.
- Read **all ten term columns** from a zoom.
- **After each institution, write its results into the in-scope records**, so a crash
  loses at most one institution. Report progress per institution.

## Step 5 — Merge into the records

Per record (`source-material/college-support/<slug>/<School> - College Support - UNC
System Admissions.md`):

- **Add the new `F<T>` column** to each of the six tables. Columns stay oldest-first.
- **Keep a dropped term.** The repo never deletes history. Add one line under the table:
  `Fall <yyyy> is no longer on the dashboard as of <date>; values kept from the <date>
  scrape.` The pool only reads the five calendar terms Fall T−4 … Fall T, so a dropped
  term never affects the card.
- **Overwrite a revised cell** with the dashboard's current value, and log old → new
  under `## Refresh log` (create it before `## Interpretation cautions` if missing):
  the date, the new term, each revised cell, and the transport used. Earlier terms do
  move: statewide Fall 2025 enrolled read 40,200 on 2026-08-19 and 40,199 on 2026-12-01.
- **A term column the dashboard skips for a pair** (no applicants that fall) is left out
  of that table, with the existing `Only N terms` note. The five-year pool is over the
  calendar terms Fall T−4 … Fall T, so a skipped term means fewer terms in the pool,
  never an older one pulled in (fixed 2026-12-01; see the `nc_admissions.mjs` header).
  **If the skipped term is the NEW term**, that campus becomes a publication-gap row:
  `nc:write` writes `—` counts, drops its `rate`, sets its Compare cell to null and leaves
  it out of the rankings, by itself. Record the column as `—` cells (not published, never
  zero) so the table keeps its shape, and say in the report that a Compare cell goes null.
- **Update** the `Dashboard range` row in `## Source` (e.g. `Fall 2017 – Fall 2026 (as of
  2026-12-01)`), the `Fetched` row, the `Terms` row and the provenance header's dates.
  The range row is enforced: `check:ncsource` fails when it is missing or ends before the
  newest term in the tables, because the card's source line is built from it. Type it with
  an en dash (`–`), as shown.
- **Record the dashboard's own date:** add or update `| Dashboard last updated | MM/DD/YYYY
  (read <date>) |` in `## Source`, and put the same date in this run's `## Refresh log`
  entry.
- **Run the METHOD §4 sanity rules:** Admitted ≤ Applied, Enrolled ≤ Admitted, the
  displayed Admit Rate ≈ Admitted / Applied.
- **Do not edit `## Derived figures` by hand.** `nc:write` rewrites it in `/implement`.
  Until then `check:ncsource` fails (the records are a term ahead of the cards), which is
  expected. So the edited records stay **uncommitted** here, and `/implement` commits them
  on its branch with the `nc:write` output, as `/plan` already does with fetched data.

## Step 6 — Report

Run `npm run nc:report` (with `-- --school <slug>` when one school was named) and give the
user its tables. Then say, in prose:

- each school's headline change (pooled rate and counts);
- the campuses that became lowest, runner-up, highest or most-applied;
- every subhead wording flip (`just below` / `a little below` / `far higher`). `far higher`
  has two wordings: "against far higher rates at the less-selective universities" when
  UNC-Chapel Hill is the hard campus, and "against higher rates at the other five
  universities" when another campus is (plan `nc2026`). `nc:report` files both as
  `far higher`, so a switch between them shows as a change in the lowest campus;
- every revised earlier-term cell;
- every new `—` cell (not published, never zero; a blank Enrolled cell is no students
  enrolled, still recorded `—`);
- every campus that became a publication-gap row (a Compare cell goes null, so the
  coverage floor may move; see Step 7);
- every **"needs a wording decision"** line `nc:report` prints: a tie for lowest, runner-up
  or most-applied, fewer than four other rated campuses in a "the other four ran …"
  sentence, fewer than five other rated campuses in a "the other five universities"
  sentence, or fewer than two rated campuses. Surface each one to the user; never invent a
  sentence. **`nc:write` writes nothing while one stands**, for any school, because Compare
  needs one shared term. So the `/plan` brief must carry the decision: extend the template
  in `scripts/nc_admissions.mjs` (which moves every school) before `nc:write` runs.

## Step 7 — Hand off to `/plan`

Suggested name: `nc<T>` (e.g. `nc2026`) for an all-schools run, or `nc<slug-short><T>`
for one school. If a within-term single-school run changed no card figure, report that
and stop without a plan.

The brief must carry:

- **Two phases.** The prose changes, so English first, then the locales.
- **Phase 1:**
  - run `ingest-source-material` on the edited records, then `npm run nc:write`;
  - **restore `src/data/schools.json` to HEAD order** if the single-topic ingest only
    reordered it (check the document set is unchanged);
  - hand-rewrite the Charlotte Country Day *Where Graduates Go* restatement ("the state’s
    Fall … data shows …", three places). It becomes like-for-like when T equals the
    school's newest senior class;
  - `npm run schema`, then the build;
  - a browser check of 2–3 school cards at desktop and 390px, plus Compare › College
    Support.
- **Phase 2:** re-translate the changed `college-support` overlay units in every
  `PROSE_TRANSLATED` locale.
  - Units where only figures changed are carried by figure substitution and a new stamp.
    Units whose campus name or subhead form changed get a real translation.
  - Point at `.claude/docs/prose-translation-architecture.md`, and at the rule that
    `nc:write` re-orders nothing, so the `at` paths are stable.
  - Run `check:figures`, `check:sepdrift`, `check:digits`, `check:live` and
    `check:runtime`, and an RTL probe of `fa`/`ar` ranges.
- State that the Compare chrome and the card chrome need **no** locale edits: both read
  the term from `latestTerm` at render.
- **The full dependents list.** Paste `npm run dependents` output into the brief, and walk
  every non-automatic row:
  - the Country Day restatement;
  - `npm run coverage:floor` if any Compare cell went null, then update the `CLAUDE.md`
    floor line and `/add-school` to match;
  - idea #2 in `reports/episode-ideas/RUNNING.md` (local, never committed): update its
    figures and note that the new term just published;
  - ask the user once whether to re-capture the College Support design file. The default
    is no, because a figures-only change is not a UX change.
- No student names appear in this data; say so for any agent the plan spawns.

## Relationship to other skills

- **`nc-admissions-data`** — the scrape method (`reference/METHOD.md`), the exact strings
  and the traps, and every school's **first** pull. This skill never does a first pull.
- **`ingest-source-material`** — folds the edited records into the notes and content, in
  `/implement`.
- **`/plan`** → **`/implement`** — the plan this skill hands off to, built in two phases
  with the adversarial review.
