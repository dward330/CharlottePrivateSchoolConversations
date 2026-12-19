---
name: admissionsrefresh
title: New skill /admissions-refresh — refresh one school's Admissions data (or sweep all 13) against its own live admissions pages, or build the Admissions section for a school that has none, then hand off to /plan
status: implemented
phases: 1
created: 2026-12-18
branch: feat/admissionsrefresh
prs: [595]
---

# New skill `/admissions-refresh`

## Goal

Add a skill, `/admissions-refresh <school>`, that checks everything the app says about one
school's admissions against that school's own live admissions pages. It finds what changed,
was dropped or is new: dates, the entry cycle, steps, testing, fees, visits and contacts. It
writes dated research records, asks the user about each dropped fact and any cycle roll, and
hands a two-phase brief to `/plan`. For a school with **no Admissions section**, it builds
one instead: it researches the full guide from the school's live pages, scores a go / no-go
against the thinnest guide already shipped, and on a go hands `/plan` a build brief (user,
2026-12-18: "Yes", to "should it also add the section when a school does not have it").
`--all` runs a light sweep over every school, so each fall the user sees which schools have
posted a new cycle. It worked when the skill exists,
is registered in `.claude/SKILLS.md` and the Skills Guide artifact, and a fresh window could
run it on any of the 13 schools without guessing.

## Context

There is no such skill today (user asked 2026-12-18: "Do we have a skill to refresh
admissions for a school?" then "Yes lets build the skill first"). Three Admissions refreshes
were done by hand, and the skill distills them:

- `.claude/plans/covenantadmissions.md` (PR #324, 2026-10-02): faith wording reworded on the
  live site, a moved JK/K page, event times found on the event page, not on Key Dates.
- `.claude/plans/hickorygroverefresh.md` (PR #326, 2026-10-04): the site restructured, an
  undated "February 18" left out as probably last year's, two fee timings both carried.
- `.claude/plans/latinnotify.md` (PR #470, 2026-11-10): notification days published, the
  year 2027 inferred from the page and recorded only in the header comment and the record,
  append-never-insert for new tiles and steps.

The nearest skills, whose method this one reuses by reference rather than restating:

- `.claude/skills/site-recheck/SKILL.md` — whole-school site re-check. Its Step 0 (Chrome
  tools, one tab, ~2.5 s pacing, async `window.__recheck`), Step 3 (URL classes live /
  redirected / moved / reduced / gone, Wayback CDX), Step 6 (changed / dropped / new /
  disagreeing), Step 9 (the dropped-fact walk, four questions per call) and Step 10 (records,
  dated `## Method` entries) apply unchanged to Admissions.
- `.claude/commands/admissions-episode.md` — Step 3 is a field-by-field freshness list for the
  guide (cycle, `deadlines[].value`, `steps[].tag`, `comparison.rows[].cells`, assessments,
  fees, `aid.text`, `contacts.people`, not-published-now-published). Its Step 6 says a "yes,
  update the app" is a separate branch and PR, which this skill now becomes.
- `.claude/skills/nc-admissions-refresh/SKILL.md` — the shape of a refresh skill that writes
  only source-material and hands off to `/plan`.

The data the skill checks:

- **Guides** for 8 schools: `src/data/admissionsPrograms/<slug>.ts` (charlotte-christian,
  charlotte-country-day, charlotte-latin, charlotte-prep, covenant-day,
  hickory-grove-christian, providence-day, trinity-episcopal). Type `AdmissionsGuide` in
  `src/data/admissionsPrograms.ts`: `cycle`, `stats`, `bands[].deadlines/steps/checklistRows`,
  `aid`, `comparison.rows`, `contacts`, `checklist`, `sources`. All eight say
  `cycle: '2027–28 entry cycle'` today.
- **Compare**: nineteen `adm-*` rows in `src/data/metricValues.ts` (from the comment
  `// ---- Admissions (plan admissionscompare …` near line 4438) for all 13 schools, plus
  `export const ADMISSIONS_COMPARE_CYCLE = '2027–28'` (~line 6016), which heads the Key dates
  group on Compare. Row keys and groups are listed in `GROUPS` at the top of
  `scripts/check_admissions_compare_rows.mjs`.
- **Five schools with no Admissions area** (cannon, carmel-christian, charlotte-catholic,
  davidson-day, gaston-day) hold Compare cells only, sourced from
  `source-material/admissions/_compare/<School> - Admissions - Compare Row Research.md`
  (`COMPARE_ONLY` in the same script). The `_` prefix keeps the ingest out of that folder.
- **`check:admrows`** (in `npm run build`) ties every date and money token in a school's
  Compare cells to its source, **read as raw file text**: the whole guide `.ts` file,
  comments included, or the `_compare/` record. It also caps every dated year at the second
  year of `ADMISSIONS_COMPARE_CYCLE` + 1.
- **`scripts/data_dependents.json`** entry `admissions` names the `adm-*` rows,
  `ADMISSIONS_COMPARE_CYCLE` and the `metric-values` overlays as dependents.
- **`RULES.admissions`** in `src/lib/metrics.ts` is a catch-all (`/.*/` → `redesign-research`),
  so any record title under `source-material/admissions/<slug>/` is safe from slugifying into
  a new card. A record in `source-material/admissions/<slug>/` for a school WITHOUT the area
  would instead create its Admissions section on the next ingest.
- The printable checklist (`/school/<slug>/admissions-checklist/`, route
  `admissions-checklist` in `src/App.tsx`) renders from the same guide.

How a school gains a guide (what a build-mode brief must tell `/plan`), from
`.claude/plans/hickorygroveadmissions.md` (PR #268), the last school added to the area:

- the research record `source-material/admissions/<slug>/<School> - Admissions - Grade-by-Grade
  Application Plans.md`, ingested (the topic then has a `doc_count` for the school and the
  section renders);
- `src/data/admissionsPrograms/<slug>.ts`, imported and added to `PROGRAMS` in
  `src/data/admissionsPrograms.ts` (~line 332; the comment above `PROGRAMS` lists the schools
  by name and count, and goes stale unless edited too);
- a `TITLE_OVERRIDES` entry in `src/data/admissionsPrograms.ts` when the school's bands are
  not `TK/K · 1–5 · 6–12` (the card title names the bands), which changes the card link name,
  so `npm run check:cardlink -- --update`;
- `check:admrows` reads the guide **before** `COMPARE_ONLY` (it checks for the guide file
  first), so once the guide exists the school's Compare cells must restate it, and the
  school's `COMPARE_ONLY` entry and `_compare/` record become stale: the brief removes the
  entry and marks the record superseded (kept, never deleted);
- Admissions is in `FLOOR_EXCLUDED_TOPICS` in `scripts/coverage_floor.mjs` (rows) but counts
  as an area, so the school's area count rises by one (read from `npm run coverage:floor`);
- `npm run schema` + `check:schema`; two phases (the new guide's prose to the nine locales by
  splicing the school into the admissions work files, never re-extracting).

## Decisions

- **Name and place**: the skill is named **`admissions-refresh`** (user, 2026-12-18: "make
  sure the final skill name is admissions-refresh"): frontmatter `name: admissions-refresh`,
  directory `.claude/skills/admissions-refresh/`, invoked as `/admissions-refresh`. A skill
  directory, like `site-recheck`, not a command. It keeps that name even though it also
  builds; do not rename it to something like `admissions` or `add-admissions`. Plan name
  `admissionsrefresh` (user, 2026-12-18).
- **Build mode for a school with no guide (user, 2026-12-18)**. When the school has no
  `src/data/admissionsPrograms/<slug>.ts`, the skill switches to build mode automatically
  (it says so; it does not ask which mode). Build mode researches the whole guide from the
  school's live admissions pages, using its `_compare/` record (if any) as leads, scores a
  go / no-go, and on a go writes the Grade-by-Grade record and hands `/plan` a build brief.
  On a no-go it writes nothing to `source-material/admissions/<slug>/` (that folder would
  create the section), refreshes the `_compare/` record if the school has one, and reports
  which test failed, with counts. Before a no-go it offers one deeper pass, as
  `/school-at-a-glance` does.
- **The go / no-go bar is computed from the thinnest shipped guide every run, never
  pinned.** Count, per shipped guide: bands, deadline tiles with a published date
  (`unpublished` not true), and steps across all bands. GO when all hold: (1) a live page
  publishes an application deadline or an application-open date for the current or next
  entry cycle; (2) a live page describes the steps to apply; (3) the candidate's published
  deadline tiles plus steps reach at least **60% of the thinnest guide's**, rounded up (the
  same 60% `/school-at-a-glance` uses). Print the counts beside the verdict.
- **A build mirrors the richest guide's structure**, not the newest (CLAUDE.md
  presentation rules): the brief names the fullest guide by the same counts as the
  structural model, and fills every field the school publishes. A K–8 school without the
  area is eligible too (a K–8 school that holds the area is a Compare column under
  `COMPARE_K8_TOPICS`, and the brief says so).
- **Two modes (user, 2026-12-18: "One school + --all")**. Default is one school, in full.
  `--all` is a light sweep of all 13: each school's admissions landing page and calendar, read
  for the cycle label and the band deadline and decision dates only, compared with the app,
  then one row per school (unchanged / dates changed / new cycle posted / pages moved). It
  writes one record, asks nothing beyond the cycle question, plans nothing, and names the
  schools due a full run. Modeled on `/site-recheck --links-only`.
- **Cycle roll: ask the user each time (user, 2026-12-18: "Ask me each time")**. When a
  school has posted the next entry cycle, the skill stops and asks, stating how many of the 13
  schools are on the new cycle (from the app plus what this run read). The options it must
  present, with their real consequences:
  - **Wait**: refresh everything except the new cycle's dates. The school page and its
    Compare cells stay on the current cycle; the new dates are recorded in the research record
    for later. Nothing is lost and no gate breaks.
  - **Roll this school now**: the school page moves to the new cycle. Because `check:admrows`
    reads the guide's raw text, its Compare cells must move too, so the Compare heading
    (`ADMISSIONS_COMPARE_CYCLE`) would sit over mixed cycles. The skill says so and puts
    the mix to the user; keeping old dates on Compare while the page moves needs a
    `check:admrows` change, which the brief must then carry as a plan step. Never park old
    dates in a guide comment to satisfy the gate.
  - **Roll Compare for every school**: `ADMISSIONS_COMPARE_CYCLE` and all 13 schools' cells
    move together, which first needs a full run (or `--all` plus full runs) for every school
    still on the old cycle.
- **The cycle label is the entry year** (memory `cycle-label-is-entry-year`): deadlines in
  Jan–Apr 2027 are the "2027–28 entry cycle", even when the school's calendar titles it by
  apply year.
- **Writes only `source-material/**` and the plan.** Never app code, never a deploy, never
  `ingest` (that is `/implement`'s).
- **Record placement**: a school with a guide gets
  `source-material/admissions/<slug>/<School> - Admissions - Live-Site Refresh <YYYY-MM-DD>.md`
  (the existing naming, e.g. Hickory Grove's 2026-11-04 record). A Compare-only school is
  refreshed **in its `_compare/` record**, with a dated `### Re-verification <date>
  (/admissions-refresh)` entry under `## Method` and the cell table updated in place; never a
  new `source-material/admissions/<slug>/` folder, which would create the area. `--all`
  writes `source-material/admissions/_shared/All Schools - Admissions - Cycle Check
  <YYYY-MM>.md`.
- **No new build check.** `check:admrows` already fails until Compare follows a refreshed
  guide; the skill's brief points `/implement` at it.
- **Single-phase**: this plan adds no user-facing text. Every file it touches is a skill,
  command, project doc or the Skills Guide artifact. The plans the skill hands to `/plan`
  will be two-phase, and the skill says so in its brief.
- **`/admissions-episode` keeps its own freshness check**, unchanged; only its Step 6
  "if yes" line now points at `/admissions-refresh`, passing the differences as leads.

## Approvals needed

**None.** No card, section, tile, Compare row, metric key, topic, component or style
changes. The skill itself never makes one either: anything new it finds that fits no
existing field is reported as a suggestion, and the UX-design gate applies when the user
picks it up. Build mode adds a school to an area that already exists, which needs no UX
approval (CLAUDE.md, adding a school is automatic everywhere); only a field no shipped guide
has would, and the skill reports that rather than drafting it. Not a deploy authorization.

## Out of scope

- Running the skill on any school, in either mode. The first run is the user's next
  command.
- Changing `check:admrows`, `ADMISSIONS_COMPARE_CYCLE` or any data file.
- Adding a `kind: 'verify'` field to the Admissions type (the gap `/site-recheck` Step 7
  records); the skill uses `// VERIFY (dev note, <date>)` comments with no date inside them.
- Refreshing the Financial Aid report itself. The skill names any aid fact that the guide
  and `src/data/financialAidReports.ts` both state, and its brief lists it, nothing more.

## Steps

Single-phase — adds no user-facing text.

1. **Branch.** `git checkout main && git pull && git checkout -b feat/admissionsrefresh`.

2. **Write `.claude/skills/admissions-refresh/SKILL.md`.** Frontmatter `name:
   admissions-refresh` and a `description:` block in the style of `site-recheck`'s: what it
   does, the two modes, Chrome required, writes only source-material and the plan, and
   trigger phrases ("refresh <school>'s admissions", "are <school>'s admissions dates still
   right", "has <school> posted next year's deadlines", "check every school's admissions
   cycle"). Then these sections, in this order:

   - **Intro**: the flow — school → read the app → admissions page census → every field
     against its page → Compare cells → cycle question → dropped-fact walk → records →
     `/plan` → `/implement`. Name the three hand refreshes it was distilled from (the
     Context list above) and say it is the Admissions-only form of `/site-recheck`.
   - **Hard constraints**: only schools in `src/data/schools.json`; writes no app code;
     only the school's own official pages (a CAIS consortium page counts when the school
     links it as its testing route, the existing records do this); every URL and quote
     confirmed in Chrome, never curl (roster sites answer scripted fetches with a Cloudflare
     403); figures and dates copied char-for-char; pages that disagree are recorded, never
     reconciled; a date with no year is never given one in parent-facing text (an inferred
     year goes in the header comment and the record, as `latinnotify` did); the Student-name
     standard (no student named, and the rule goes in every subagent brief); rated E (a
     faith requirement is quoted as the school states it, and nothing on human sexuality);
     no personal staff detail beyond a published name, role, email and phone; research
     bookkeeping dev-only; never deploy.
   - **Step 0 — Chrome**: point to `/site-recheck` Step 0 for the tool line, the one-tab
     method, async `window.__…` results and the ~2.5 s pacing, and add the two admissions
     habits: open every accordion and read `textContent` (Covenant Day's steps were
     JS-rendered), and read stat tiles from the rendered DOM.
   - **Step 1 — Which school, which mode**: ask if not given; resolve the slug. The mode
     is decided from the repo every run, never from a list in the skill: a school with
     `src/data/admissionsPrograms/<slug>.ts` is **refresh mode** (Steps 2–8); any other
     school is **build mode** (the Build mode section), whether or not it has a `_compare/`
     record (`COMPARE_ONLY` in `scripts/check_admissions_compare_rows.mjs`). Say which mode
     and why. `--all` runs the sweep section below. If a plan in `.claude/plans/INDEX.md`
     already refreshes or builds this school's admissions and is not implemented, say so
     and ask.
   - **Step 2 — Read what the app holds**: the guide file (or the `_compare/` record); the
     school's nineteen `adm-*` cells, subs and quals in `src/data/metricValues.ts`;
     `ADMISSIONS_COMPARE_CYCLE`; every record in `source-material/admissions/<slug>/` (the
     newest Live-Site Refresh supersedes older ones where they disagree); and any aid
     deadline or fee the school's block in `src/data/financialAidReports.ts` also states.
     Read `scripts/data_dependents.json` entry `admissions` for what restates the guide.
   - **Step 3 — The admissions page census**: every URL in `guide.sources`, in the
     records' Source URLs tables and in the `_compare/` record, plus the school's admissions
     landing page, calendar or key-dates page, per-band process pages, tuition and aid page,
     testing page and visit/open-house pages found from its own navigation. Class each URL
     with `/site-recheck` Step 3's five classes (and its traps: a 200 proves nothing; a
     redirect to the homepage is gone). Print the count.
   - **Step 4 — Every field against its page**: the `/admissions-episode` Step 3 field list,
     plus the Compare facts (application, testing and deposit fees; the test per entry
     grade; the 9th-grade visit, interview and reference requirements; sibling or legacy
     priority), plus `stats`, `bands[].checklistRows[].due`, `checklist.aidPanel` and
     `contacts.address`. Class each as CHANGED (old → new, URL, date), NEW (a field the app
     marks not published that the school now publishes), DROPPED (to Step 6) or
     DISAGREEING (two school pages, both recorded). Anything new that fits no existing field
     goes in a separate list for the report, with no action.
   - **Step 5 — The cycle question**: what cycle the school's pages are on (entry-year
     label rule), and whether it differs from the guide's `cycle` and
     `ADMISSIONS_COMPARE_CYCLE`. If the school has posted the next cycle, stop and ask
     (AskUserQuestion), stating how many of the 13 schools are on it, with the three options
     and consequences from this plan's Decisions written out in the skill. Never decide it
     without the user.
   - **Step 6 — The dropped-fact walk**: `/site-recheck` Step 9 as written (keep
     year-tagged with a dev note, or remove; one question per fact, four per call), plus
     the admissions case: a date the school no longer shows is usually last cycle's, and
     a past date shown as past is allowed ("sibling applications were due October 15,
     2026", the `latinnotify` precedent).
   - **Step 7 — Records**: the placement rules from this plan's Decisions; the record holds
     a provenance header, a Source URLs table (live date, replaces), verbatim quotes per
     finding with the superseded value beside it, what was re-verified unchanged, the
     user's calls with date, and `## Method`. A dated `### Re-verification <date>
     (/admissions-refresh)` entry goes into each older record whose facts it supersedes,
     never a silent rewrite.
   - **Step 8 — Report, then `/plan`**: report the census, the per-field findings (old →
     new, URL), the cycle state and the user's call, the dropped-fact calls, the Compare
     cells that move, the dependents to touch, and the no-field suggestions. With no
     differences, say so in one line with the date. Then invoke `/plan` with the name
     `<short slug>admrefresh` (e.g. `pdadmrefresh`), the records' paths, every finding with
     its guide `file:line`, the user's calls, and these standing lines:
     two-phase (English, then the nine prose locales; splice by stamp, never re-extract a
     real work file — the extractor writes `t: ''` and has no carry-over); append tiles,
     steps and rows at the end of their arrays and replace in place, never insert mid-array
     (overlay paths carry the index); dates translate per locale and `check:dates` holds
     it; Compare cells, quals and `check:admrows` follow the guide in the same plan; the
     printable checklist is checked in the browser; `/implement` confirms every quoted
     value in Chrome; the staged records are uncommitted, stage explicit paths.
   - **Build mode** (a school with no guide): B1, read the shipped guides and compute the
     bar (the counts in this plan's Decisions), plus the fullest guide as the structural
     model; B2, read the school's `_compare/` record if any, as leads only; B3, research
     every live admissions page (landing, process per grade band, calendar or key dates,
     testing, visits and events, tuition and aid timing, contacts) in Chrome, and map the
     school's own grade bands from where its process actually changes (deadline, test,
     forms), as the shipped guides' header comments explain; B4, re-verify every date and
     fee the card would print; B5, score the go / no-go table (per field: what the school
     publishes, and the NOT-published items a guide states as such) and print the verdict
     with counts; B6, ask the user: proceed, any figure stated two ways, the cycle question
     if the school is on a different cycle from `ADMISSIONS_COMPARE_CYCLE`; B7, on a go write
     `source-material/admissions/<slug>/<School> - Admissions - Grade-by-Grade Application
     Plans.md` (the existing records' name and shape: provenance header, per-band
     sections, Source URLs, Method) and mark the `_compare/` record superseded with a dated
     Method entry; B8, hand `/plan` a build brief carrying the bands, every drafted tile,
     step, checklist row, comparison row, aid, contacts and sources with their pages, and
     the wiring list from this plan's Context ("How a school gains a guide"). On a no-go,
     the Decisions rule applies.
   - **`--all` mode**: what it reads (landing page plus calendar per school, serially per
     host), the one-row-per-school table, the record path, and that it ends by naming the
     schools due a full run and the count already on the next cycle. It asks nothing and
     plans nothing, except the Step 5 question when every school it read is on the
     new cycle and the user may want to roll Compare for all 13.
   - **Traps, each from a real run**: the event page, not Key Dates, carried Covenant's
     times (`covenantadmissions`); a restructured site redirects every old admissions URL
     to a hub, and checklist PDFs 404 (Hickory Grove, 2026-11-04 record); an undated date
     on an evergreen page is probably last cycle's, so it stays in the record
     (`hickorygroverefresh`, February 18); two published timings for one fee are both
     carried, never resolved; a school's calendar may title the cycle by apply year (cycle
     rule); `check:admrows` reads the guide's raw text, so a date in a comment satisfies it
     (never park a date in a comment); a record for a Compare-only school goes in
     `_compare/`, never a new `<slug>/` folder.
   - **Related**: `/site-recheck`, `/admissions-episode`, `/consistency-self-scan`,
     `/nc-admissions-refresh` (the UNC admit-rate card, which is a different thing),
     `/add-school` (a brand-new school; its brief can point here for the Admissions area).

3. **Point `/admissions-episode` at it.** In `.claude/commands/admissions-episode.md`
   Step 6, replace the "If the user says yes, that is a separate branch and PR …" sentence
   with: if the user says yes, run `/admissions-refresh <slug>`, giving it this run's
   differences as leads to confirm (the separate branch, PR and data-provenance rule still
   hold, inside that skill's plan).

4. **Point `/site-recheck` at it.** In `.claude/skills/site-recheck/SKILL.md` `## Related`,
   add a line: `/admissions-refresh` — the Admissions-only pass with the cycle question and
   the `adm-*` Compare cells; use it when only admissions dates may have moved.

5. **Register it in `.claude/SKILLS.md`.**
   - At-a-glance table: a row after `admissions-episode`:
     `| 🗓️ | [`admissions-refresh`](#admissions-refresh) | One school's admissions (or all 13) → live-site check → refresh plan; no section yet → go/no-go → build plan | ❌ Never | — |`.
   - The "The main road" paragraph: add `admissions-refresh` to the list of skills that
     feed research in (with a short parenthetical, as the others have) and correct the
     count word to the number actually listed after the edit (count the names; the text
     says "Ten" today).
   - A full section with `<a id="admissions-refresh"></a>`, placed after the
     `admissions-episode` section, in the file's entry shape (title line, path line with
     `added 2026-12-18`, body as a step table, 🔒/⚠️/🛑 callouts for the cycle question, the
     `_compare/` placement and the raw-text trap, and a "deliberately cannot" note).
   - Update the counter (`**20 active**` → `**21 active**`) and `Last updated` to the
     implementation date.
   - Run `ls .claude/skills/*/SKILL.md .claude/commands/*.md` and confirm the list matches
     the index.

6. **Update the Skills Guide artifact.**
   - Edit `.claude/docs/skills-guide.html`: add an entry in the `Site maintenance` group
     (`<h2 id="maintain">`), after `/site-recheck`, in the existing shape: head
     `/admissions-refresh &lt;school&gt;` with the `needs Chrome` and `writes no code`
     tags, a job line, then *Run it when* (a school may have posted new dates or a new
     cycle; each fall, `--all`; or a school has no Admissions section yet), *It produces*
     (dated records and a refresh plan, or a go / no-go and a build plan), *It never*
     (edits app code, decides a cycle roll or a dropped fact for you, deploys). Change the
     lede's "twenty" and the footer's "twenty skills" to "twenty-one", and the footer date.
   - Republish: `get_artifact` on `https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV` for
     the slug, version and read mode; `read_artifact` for the live text; apply the same
     edits with `edit_version` (base version from that read, `shared_live` set to the read
     mode when it is users/org/public). Never create a new artifact. If the connector fails,
     stop and ask the user to reconnect it.

7. **Add a short `CLAUDE.md` subsection** under "Planning workflow", after "Re-checking a
   school's website — `/site-recheck`": "### Refreshing a school's admissions —
   `/admissions-refresh`", four to six sentences: what it checks; the one-school and `--all`
   modes, and that a school with no guide gets build mode (a go / no-go from the thinnest
   shipped guide, then a build plan); that a
   new entry cycle is always put to the user because the guide, its Compare cells and
   `ADMISSIONS_COMPARE_CYCLE` move together under `check:admrows`; that a Compare-only
   school is refreshed in its `_compare/` record; that it writes only source-material and
   the plan; a "See" link to the SKILL.md.

8. **Commit, PR, merge.** `git status --short`; stage exactly
   `.claude/skills/admissions-refresh/SKILL.md`, `.claude/commands/admissions-episode.md`,
   `.claude/skills/site-recheck/SKILL.md`, `.claude/SKILLS.md`,
   `.claude/docs/skills-guide.html`, `CLAUDE.md`, `.claude/plans/admissionsrefresh.md`,
   `.claude/plans/INDEX.md`. Other uncommitted work may be in the tree (the
   `addschoolglancecchs` research record and plan were staged by an earlier session):
   leave it alone. Open the PR with `--body-file`, merge with
   `gh pr merge --squash --delete-branch`, then `git checkout main && git pull`. Flip the
   INDEX row to Implemented with the PR link. Do not deploy.

## Files touched

| File | Change |
|---|---|
| `.claude/skills/admissions-refresh/SKILL.md` | new — the skill |
| `.claude/commands/admissions-episode.md` | edit — Step 6 points at `/admissions-refresh` |
| `.claude/skills/site-recheck/SKILL.md` | edit — Related line |
| `.claude/SKILLS.md` | edit — row, section, main-road list, counter, date |
| `.claude/docs/skills-guide.html` | edit — entry, counts, date; republished to the artifact |
| `CLAUDE.md` | edit — short subsection |
| `.claude/plans/INDEX.md` | edit — status and PR |

## Verification

- [ ] `ls .claude/skills/*/SKILL.md .claude/commands/*.md` lists 21 entries, each present in
      `.claude/SKILLS.md`'s At-a-glance table.
- [ ] The new SKILL.md's frontmatter parses (`name`, `description`) and the skill shows in
      the session's skill list after a reload.
- [ ] Every file path, script and export the SKILL.md names exists: grep for
      `COMPARE_ONLY`, `ADMISSIONS_COMPARE_CYCLE`, `check:admrows`, `_compare`, the three
      plan files, `admissions-episode.md` Step 3.
- [ ] A read-through as a fresh window: for a guide school (providence-day, refresh
      mode) and a Compare-only school (cannon, build mode), the skill says what to read,
      how the bar is computed, where to write on a go and on a no-go, and when to stop,
      with no guessing.
- [ ] `grep -n "^name: admissions-refresh$" .claude/skills/admissions-refresh/SKILL.md`
      matches, and the directory name is `admissions-refresh`.
- [ ] `grep -n "twenty-one" .claude/docs/skills-guide.html` shows the lede and footer;
      `read_artifact` on the artifact shows `/admissions-refresh` and the new count.
- [ ] `git diff --stat main` lists only the files in Files touched (plus the plan).
- [ ] No student name, deploy command or app code in the diff.

## Open questions

- Whether `--all` should also refresh the five `_compare/` records' dates, not just report
  them. **Default:** report only; a full run per school does the refresh.

## Implementation notes

**Deviations from the plan, all from the adversarial review:**

- **The comment-date rule is narrower than the Steps say.** Step 2's Traps bullet (above)
  says "never park a date in a comment". The skill and SKILLS.md now say **never keep an
  old or superseded date in a comment to keep `check:admrows` green**. The broad wording
  contradicted the skill's own rule, which puts an inferred current-cycle year in the guide's
  header comment (`latinnotify`).
- **Step 4 checks more fields than the plan listed:** the guide's `headline`,
  `rules[].text`, each band's `watchOuts[].text` and `checklistCallout.lead` / `.text`. All
  of them restate dates. The skill also tells the run to grep the whole guide for every old
  date or fee it changes.
- **Build mode's wiring list (B8) gained the places that state how many schools hold a
  guide or are Compare-only.** The Context section above names only the `PROGRAMS` comment;
  the other four are new. All five go stale
  when a school gains a guide:
  - the comment above `PROGRAMS` in `src/data/admissionsPrograms.ts` (it already said
    "SEVEN" with eight guides shipped);
  - the header and `COMPARE_ONLY` comments in `scripts/check_admissions_compare_rows.mjs`;
  - the `admissions` entry title in `scripts/data_dependents.json`;
  - the Admissions comment in `scripts/coverage_floor.mjs`;
  - the Admissions-rows sentence in `CLAUDE.md`.
- **B1 notes that the thinnest guide is K–8.** On 2026-12-18 it was the two-band K–8 guides:
  Charlotte Prep and Trinity Episcopal, 8 tiles + 12 steps = 20 each, so the bar
  (60%, rounded up) was 12. Counted
  with tsx. No guide uses `unpublished: true`, so every tile counts. Whether a K–12
  candidate should meet a K–12 bar is left to the user.
- **Collateral fixes the user picked:**
  - SKILLS.md's list of skills that feed the main road gained
    `school-at-a-glance`, which was missing before this
    plan, and now says "Twelve".
  - The `admissions-episode` entry in SKILLS.md and in the Skills Guide names the hand-off
    to `/admissions-refresh`.
- **`PROGRAMS` was at line 357, not ~332.** The skill cites no line number.

### Adversarial review 2026-12-18

**Pass 1** (commit reviewed `1d5c1e63`): 8 found, 8 confirmed, 0 rejected; 7 fixed in full,
1 in part (R8).

- R1, Step 4 missed the date-bearing guide fields: fixed.
- R2, the comment-date trap contradicted the inferred-year rule: fixed.
- R3, B8 missed the places that state the counts: fixed.
- R4, wrong field names (`detail`, `{name, detail}`): fixed.
- R5, the Step 2 grep anchor lacked backticks: fixed.
- R6, note that the thinnest guide is K–8: fixed.
- R7, `admissions-episode` entries lacked the hand-off: fixed. The artifact was updated.
- R8, partly fixed:
  - `school-at-a-glance` added to the list of skills that feed the main road: fixed.
  - The "duplicate" `/episode-ideas` in the Skills Guide: rejected. The second entry is a
    deliberate pointer to the first.

**Pass 2** (fix diff `1d5c1e63..40e2c088`): 3 found, 3 confirmed, 0 rejected, 3 fixed.
All three were in the plan or the review notes, not the skill.

- R1, the plan kept the broad comment-date wording: fixed in these notes.
- R2, the pass-1 outcome note wrongly said two guides use `unpublished: true`: corrected in
  the findings file and kept out of these notes.
- R3, the plan's Context lacked the places that state the counts: fixed in these notes.

**Pass 3** (fix diff `40e2c088..26d0c131`): 3 found, 3 confirmed, 0 rejected, 3 fixed.

- R1, the note said Context leaves out all five count-stating places when it names the
  `PROGRAMS` comment: fixed.
- R2, "main-road list" should have been the list of skills that feed the road: fixed.
- R3, the bar arithmetic read as the step count: fixed here and in SKILL.md B1.

**Pass 4** (fix diff `26d0c131..855f042b`): no findings. Nothing is fixed but not
re-reviewed, and nothing is open.
