---
name: admissions-refresh
description: >
  Refresh one school's Admissions data against that school's own LIVE admissions pages, or
  build the Admissions section for a school that has none. Asks which school if not given
  and refuses a school that is not in the web app. Refresh mode (a school with a guide in
  src/data/admissionsPrograms/): reads every admissions page the app cites and the ones the
  school's own navigation leads to, checks every field (entry cycle, deadlines, steps,
  testing, fees, visits and events, aid timing, contacts) and the school's nineteen adm-*
  Compare cells against them, asks the user whenever the school has posted a new entry
  cycle and about each fact the school no longer shows, writes dated records and hands a
  two-phase brief to /plan. Build mode (any other school): researches the whole guide from
  the live pages, scores a go / no-go against the thinnest guide already shipped, and on a
  go hands /plan a build brief. `--all` is a light sweep of every school's cycle and
  deadline dates that names which schools need a full run. Tells the developer to turn on
  the Claude in Chrome extension first, because most roster sites answer scripted fetches
  with a Cloudflare challenge. Use when the user types /admissions-refresh, or asks to
  "refresh <school>'s admissions", "are <school>'s admissions dates still right", "has
  <school> posted next year's deadlines", "check every school's admissions cycle", "add the
  Admissions section for <school>". This skill writes ONLY source-material and the plan
  (via /plan), never app code.
---

# /admissions-refresh — from a school's live admissions pages to a refresh (or build) plan

The Admissions-only form of `/site-recheck`. The flow is **school → mode → read the app →
admissions page census → every field against its page → Compare cells → cycle question →
dropped-fact walk → records → `/plan` → `/implement`**. For a school with no Admissions
section the flow is **build mode** instead: research → go / no-go → records → build plan.

It distills three refreshes that were done by hand. Read their plans when a case here is
unclear:

- `.claude/plans/covenantadmissions.md` (PR #324, 2026-10-02): faith wording reworded on
  the live site, a moved JK/K page, event times found on the event page, not on Key Dates.
- `.claude/plans/hickorygroverefresh.md` (PR #326, 2026-10-04): the site restructured, an
  undated "February 18" left out as probably last year's, two timings for one fee both
  carried.
- `.claude/plans/latinnotify.md` (PR #470, 2026-11-10): decision-notification days newly
  published; the year 2027 inferred from the page and recorded only in the guide's header
  comment and the record; new tiles and steps appended, never inserted mid-array.

Admissions dates are the facts a parent acts on. A stale deadline can cost a family a
place, which is why this area gets its own pass rather than waiting for a whole-site
`/site-recheck`.

## Hard constraints

- **Only schools in the web app.** The slug must be in `src/data/schools.json`. A brand-new
  school is `/add-school`'s job.
- **This skill writes no app code.** Its outputs are `source-material/**/*.md` records and a
  `/plan` handoff. It never runs the ingest; that is `/implement`'s job.
- **Only the school's own official pages are evidence**: its own domain, and documents its
  own site links as its own (an admissions PDF, a viewbook, a checklist). A testing
  consortium's page (CAIS) counts when the school links it as its testing route; the
  existing records do this. A third-party page, a search snippet or a Wayback copy is a
  lead, never a fact.
- **Every URL and every quoted sentence is confirmed in Chrome, never by `curl` or
  WebFetch.** Roster sites answer scripted fetches with HTTP 403 and a Cloudflare challenge,
  so a scripted check reports a live page as down.
- **Dates, fees and figures are copied char-for-char** from the page as read today.
- **Pages that disagree are recorded, never reconciled.** Both values, both URLs, a dev-only
  note in the plan.
- **A date with no year is never given one in parent-facing text.** When the year can be
  inferred (the page is clearly about the coming cycle), the inferred year goes in the
  guide's header comment and the research record, never on the card (`latinnotify`).
- **A new entry cycle is the user's call, every time** (Step 5). So is each dropped fact
  (Step 6). This skill never decides either.
- **Student names.** The Student-name standard in `CLAUDE.md` binds every record this skill
  writes and every subagent it briefs. Admissions pages quote students and parents in
  testimonials: the record carries `[name withheld]` or the role only. Put the rule in every
  brief.
- **The site is rated E for everyone.** A faith requirement (a statement of faith, a pastor
  reference) is quoted as the school states it. Nothing on human sexuality is ever recorded.
- **Staff**: a published name, role, email and phone only. No personal detail.
- **Research bookkeeping is dev-only.** What this skill could not open or confirm goes under
  `## Method` in a record, and into a `// VERIFY (dev note, …)` comment in the plan's brief
  (the Admissions type has no `kind: 'verify'` field). Never into a parent-facing sentence.
- **Never deploy.**

## Step 0 — Claude in Chrome is required

Tell the developer to turn on the Claude in Chrome extension before anything else. Load the
browser tools, open one tab and pace requests exactly as `/site-recheck` Step 0 says
(`.claude/skills/site-recheck/SKILL.md`): one `ToolSearch` call for the tool set, one tab
kept open, long scripts run async with results parked on a `window.__admrefresh` object and
read back in a second call, and **about 2.5 seconds between requests to one host**. Close
the tab at the end.

Two admissions habits on top of that:

- **Open every accordion and tab, and read `textContent`, not `innerText`.** Process steps,
  per-grade deadlines and FAQ answers sit in hidden markup (Covenant Day's steps were
  rendered by script).
- **Read stat tiles from the rendered DOM** (Finalsite's `.fsElementStatValue`). The fetched
  HTML carries the labels and no values.

## Step 1 — Which school, which mode

Ask which school if not given. Resolve it to a slug in `src/data/schools.json`.

**Decide the mode from the repo, every run.** Never from a list in this file:

```bash
ls src/data/admissionsPrograms/<slug>.ts     # exists → refresh mode
```

- **The guide exists → refresh mode**, Steps 2–8.
- **It does not → build mode** (the *Build mode* section). That holds whether or not the
  school has a `_compare/` record (`COMPARE_ONLY` in
  `scripts/check_admissions_compare_rows.mjs`). A school with no guide and no `_compare/`
  record should not exist (`check:admrows` fails on it); if one does, say so.
- **`--all`** runs the sweep in the *`--all` mode* section, for every school.

Say which mode and why ("Davidson Day has no guide in `src/data/admissionsPrograms/`, so this is
build mode"). Do not ask which mode.

Then read `.claude/plans/INDEX.md`. If a plan that refreshes or builds this school's
admissions is not yet implemented, say so and ask whether to go on.

## Step 2 — Read what the app holds (refresh mode)

Before touching the site, read:

- **The guide**, `src/data/admissionsPrograms/<slug>.ts`, header comment included. The type
  is `AdmissionsGuide` in `src/data/admissionsPrograms.ts`: `cycle`, `stats`,
  `bands[].deadlines` (a tile with `unpublished: true` holds a constant, not a published
  date), `bands[].steps`, `bands[].checklistRows`, `aid`, `comparison.rows`, `contacts`,
  `checklist`, `sources`.
- **The school's nineteen `adm-*` Compare cells**, with their subs and quals, in
  `src/data/metricValues.ts` (from the comment ``// ---- Admissions (plan `admissionscompare`, …``). The row keys and their groups are listed in `GROUPS` at the top of
  `scripts/check_admissions_compare_rows.mjs`.
- **`ADMISSIONS_COMPARE_CYCLE`** in `src/data/metricValues.ts` (today `'2027–28'`), which
  heads the Key dates group on Compare.
- **Every record in `source-material/admissions/<slug>/`.** Where two disagree, the newest
  Live-Site Refresh or Live Dates Check wins.
- **The school's block in `src/data/financialAidReports.ts`**, for any aid deadline or fee
  the guide also states.
- **`scripts/data_dependents.json`, entry `admissions`**, for everything that restates the
  guide.

The guide also renders the printable checklist (`/school/<slug>/admissions-checklist/`).
A change to `checklistRows` or `checklist` moves it.

## Step 3 — The admissions page census

List every admissions URL, with where each one lives:

- every URL in `guide.sources`;
- every URL in the Source URLs tables of the school's records;
- the school's admissions landing page, its calendar or key-dates page, each per-grade
  process page, the tuition and aid page, the testing page, and the visit and open-house
  pages, found from the school's own navigation, not guessed.

Open each in the tab and class it with `/site-recheck` Step 3's five classes: **live,
redirected, moved, reduced, gone**. Its traps apply: an HTTP 200 proves nothing without the
page title and one sentence of content, and a redirect that lands on the homepage or the
admissions hub is **gone**. Look a gone or reduced page up in the Wayback CDX index the same
way, as a lead only.

Print the count: cited N · live · redirected · moved · reduced · gone.

## Step 4 — Every field against its page

Compare each field with the page that states it today. The list is `/admissions-episode`
Step 3's (`.claude/commands/admissions-episode.md`), plus what Compare and the checklist
carry:

- the entry `cycle`;
- every `bands[].deadlines[].value` and its label;
- every `bands[].steps[]` (`title`, `detail`, the `tag` date chip);
- every `bands[].checklistRows[].due`;
- every `comparison.rows[].cells` date;
- assessments: the test name per band (WPPSI-IV, WISC-V, ISEE, SSAT, CAIS, the school's
  own) and which grades sit it;
- fees: application, testing, enrollment deposit, aid-platform fee;
- the aid deadline and process in `aid`, and `checklist.aidPanel`;
- `stats` tiles;
- `contacts.people` (each `{ name, detail }`; the `detail` holds the role, email and
  phone) and `contacts.address`;
- the prose that restates dates: the guide's `headline`, `rules[].text`, every band's
  `watchOuts[].text` and `checklistCallout.lead` / `.text` ("Your deadline is Jan 2.");
- the Compare-only facts: the 9th-grade visit, interview and reference requirements, and
  sibling or legacy priority;
- anything the app marks not published that the school now publishes. That is a real find.

**For every CHANGED date or fee, grep the whole guide file for the old value.** A date
restated in a watch-out, a callout or a rule is easy to miss, and `latinnotify` had to edit
the watch-outs too. Each hit is a place the brief must list.

Class each finding:

| Class | Meaning |
|---|---|
| **CHANGED** | the page says it differently now: old (the app) → new (the page, char-for-char), URL, date |
| **NEW** | the page now publishes a field the app marks not published, or adds a tile, step or event the guide has a place for |
| **DROPPED** | the page no longer shows it. Goes to Step 6 |
| **DISAGREEING** | two of the school's own pages state it two ways. Both recorded, never resolved |

Material that fits **no existing field** (a new kind of event, a new admissions program)
goes in a separate list for the report, with no action. A new field is a UX change and needs
the user's approval and the design project first (the UX-design standard in `CLAUDE.md`).

Then mark each of the school's nineteen Compare cells **unchanged**, **moves** (old → new) or
**qualifier changes** (same value, new page or year behind it). Every date and fee in a cell
must restate the guide, because `check:admrows` ties them together.

## Step 5 — The cycle question

Work out which entry cycle the school's pages are on. **The cycle label is the entry
year**: deadlines in January–April 2027 belong to the "2027–28 entry cycle", even when the
school's calendar titles it by the year families apply.

If that matches the guide's `cycle` and `ADMISSIONS_COMPARE_CYCLE`, say so in one line and
go on.

**If the school has posted the next cycle, stop and ask** with `AskUserQuestion`. First
count how many of the 13 schools are on the new cycle (the guides, the `_compare/` records
and what this run read), and put that count in the question. Offer these three options,
with their consequences written out:

1. **Wait.** Refresh everything except the new cycle's dates. The school page and its
   Compare cells stay on the current cycle. The new dates go in the research record for
   later. Nothing is lost and no gate breaks.
2. **Roll this school now.** The school page moves to the new cycle. `check:admrows` reads
   the guide's raw text, so the school's Compare cells must move with it, and the Compare
   heading (`ADMISSIONS_COMPARE_CYCLE`) would then sit over mixed cycles. Say so plainly.
   Keeping the old dates on Compare while the page moves needs a change to `check:admrows`,
   which the brief must then carry as its own plan step.
3. **Roll Compare for every school.** `ADMISSIONS_COMPARE_CYCLE` and all 13 schools' cells
   move together. That first needs a full run for every school still on the old cycle (an
   `--all` sweep shows which).

Never decide it without the user. **Never park old dates in a guide comment** to keep
`check:admrows` green: the check reads comments too, so a stale date hidden there passes
the gate while the cell is wrong.

## Step 6 — The dropped-fact walk

Run `/site-recheck` Step 9 as written: for each DROPPED fact, one question with two answers,
**keep, year-tagged, with a dev note** or **remove**, batched four to a call, never one
decision for the lot.

The admissions case: a date the school no longer shows is usually last cycle's, and goes.
A past date the school still shows as past may stay as a past date ("sibling applications
were due October 15, 2026", the `latinnotify` precedent). Say which it is in the question.

DISAGREEING pages are not asked about. They are recorded, and the brief carries both values
with their URLs.

## Step 7 — Records

Write everything to `source-material/` before the report:

- **A school with a guide**: `source-material/admissions/<slug>/<School> - Admissions -
  Live-Site Refresh <YYYY-MM-DD>.md` (the Covenant Day and Hickory Grove records are the
  model).
- **A Compare-only school** (refreshed from build mode after a no-go): update its
  `source-material/admissions/_compare/<School> - Admissions - Compare Row Research.md` in
  place, with a dated `### Re-verification <YYYY-MM-DD> (/admissions-refresh)` entry under
  `## Method`. **Never create `source-material/admissions/<slug>/` for it.** The ingest would
  then give the school an Admissions section with no guide behind it.

A record holds: a provenance header (who, when, "read in Claude in Chrome"); a Source URLs
table (URL, class, date read, what it replaces); per finding, the verbatim quote with the
superseded value beside it; what was re-verified unchanged; the user's calls from Steps 5
and 6, with the date; and `## Method` for everything about the research itself.

In each older record whose facts this one supersedes, add a dated `### Re-verification
<YYYY-MM-DD> (/admissions-refresh)` entry under `## Method` that names the newer record.
Never rewrite an old record silently.

Any record title under `source-material/admissions/<slug>/` is safe from becoming a new
card: `RULES.admissions` in `src/lib/metrics.ts` is a catch-all. Read the record for student
names before writing it. Method entries carry bare URLs with no trailing punctuation.

## Step 8 — Report, then `/plan`

Print the report, in this order:

1. **The census**: cited N · live · redirected · moved · reduced · gone.
2. **The cycle**: what the pages are on, and the user's call.
3. **Per field**: CHANGED (old → new, URL), NEW, the dropped-fact calls, DISAGREEING pairs.
4. **Compare**: the cells that move, old → new.
5. **Dependents to touch** (from `data_dependents.json`) and any aid fact
   `financialAidReports.ts` also states.
6. **New material with no field**, with URLs and no action.

**With no differences, say so in one line**: "No differences: the app's admissions data for
<School> matches its live pages as of <date>." Then stop. There is nothing to plan.

Otherwise invoke `/plan` with the name `<short slug>admrefresh` (for example `pdadmrefresh`,
`ccdadmrefresh`), carrying: the records' paths; every finding with its guide `file:line`
(which `/implement` re-greps); the user's calls; and these standing lines:

- **Two-phase**: English first, then the nine prose locales. Splice each changed string
  into the admissions work files by its stamp; **never re-extract a real work file** (the
  extractor writes `t: ''` and has no carry-over).
- **Append, never insert.** A new tile, step or row goes at the end of its array; a changed
  one is replaced in place. Overlay paths carry the array index, so a mid-array insert
  shifts every entry after it.
- **Dates translate per locale**, and `check:dates` holds it.
- **Compare follows the guide in the same plan**: the cells, their subs and quals, and
  `check:admrows` green.
- **The printable checklist** (`/school/<slug>/admissions-checklist/`) is checked in the
  browser along with the school page.
- **`/implement` confirms every quoted value in Chrome** before typing it.
- **The staged records are uncommitted** in the working tree, and other files may be too:
  stage explicit paths only.

The skill ends there. It opens no branch, edits no app code and never deploys.

## Build mode — a school with no Admissions section

The user asked for this on 2026-12-18. Say "build mode" at the start, and why.

**B1 — Compute the bar from the shipped guides, every run.** For each file in
`src/data/admissionsPrograms/`, count three things:

- **bands**: the entries in `bands`;
- **published deadline tiles**: `bands[].deadlines` entries without `unpublished: true`;
- **steps**: `bands[].steps` entries across all bands.

The **thinnest** guide is the one with the fewest published tiles plus steps. The
**fullest** is the one with the most, and it is the structural model for the build (the
CLAUDE.md rule: mirror the richest school, never the newest). Print the counts for every
guide. Never carry a number forward from an earlier run.

Note which kind of school the thinnest guide is. On 2026-12-18 it was a two-band K–8 guide
(Charlotte Prep and Trinity Episcopal, 8 tiles + 12 steps = 20 each, so the bar, 60%
rounded up, was 12), and that
bar applies to a K–12 candidate too. Say so in the verdict. Whether a K–12 school should
meet a K–12 bar is the user's call, not this skill's.

**B2 — Read the school's `_compare/` record**, if it has one, as leads only. Its URLs are
where to start.

**B3 — Research every live admissions page** in Chrome: the landing page, the process page
for each grade band, the calendar or key dates, testing, visits and events, tuition and aid
timing, and contacts. **Map the school's own grade bands from where its process actually
changes**: a different deadline, a different test, different forms. The header comments of
the shipped guides explain how each one drew its bands.

**B4 — Re-verify** every date and fee the cards would print: re-open its page and confirm it
still reads the same.

**B5 — Score.** Print a table: per guide field, what the school publishes (with counts) and
what it states as not published. Then the verdict.

**GO when all three hold:**

1. a live page publishes an application deadline or an application-open date for the
   current or next entry cycle;
2. a live page describes the steps to apply;
3. the school's published deadline tiles plus steps reach at least **60% of the thinnest
   guide's** tiles plus steps, rounded up.

Print the counts beside the verdict ("GO: <t> tiles + <s> steps = <n>, against a bar of <b>
(60% of <thinnest school>'s <m>, rounded up)"). **Before a NO-GO, offer one deeper pass** (an admissions PDF or
viewbook, every division page, the FAQ). A deeper pass that confirms the gaps is a useful
result. Never soften a no-go.

**B6 — Ask the user**, in one `AskUserQuestion` call: proceed? Which value to print for any
figure stated two ways where neither page is clearly newer. And the Step 5 cycle question
if the school's pages are on a different cycle from `ADMISSIONS_COMPARE_CYCLE`.

**B7 — On a GO, write the records.**

- `source-material/admissions/<slug>/<School> - Admissions - Grade-by-Grade Application
  Plans.md`, in the existing records' shape: provenance header, one section per band, a
  Source URLs table and `## Method`.
- In the school's `_compare/` record, a dated `### Re-verification <YYYY-MM-DD>
  (/admissions-refresh)` entry under `## Method` saying it is superseded by the new record
  once the guide ships. The record is kept, never deleted.

**B8 — Hand `/plan` a build brief**, named `<short slug>admissions` (for example
`cannonadmissions`). It carries the bands, and every drafted tile, step, checklist row,
comparison row, aid line, contact and source, each with its page. It also carries the
wiring a new guide needs, from `hickorygroveadmissions` (PR #268), the last school added
to the area:

- ingest the record (the topic then has a `doc_count` for the school and the section
  renders);
- write `src/data/admissionsPrograms/<slug>.ts`, import it and add it to `PROGRAMS` in
  `src/data/admissionsPrograms.ts`, and update the comment above `PROGRAMS` that lists the
  schools;
- add a `TITLE_OVERRIDES` entry in `src/data/admissionsPrograms.ts` when the school's bands
  are not `TK/K · 1–5 · 6–12` (the card title names the bands). That renames the card link,
  so run `npm run check:cardlink -- --update`;
- **remove the school from `COMPARE_ONLY`** in `scripts/check_admissions_compare_rows.mjs`.
  The check reads the guide before `COMPARE_ONLY`, so from then on the school's Compare
  cells must restate the guide;
- a K–8 school is a Compare column for Admissions (`COMPARE_K8_TOPICS` in `src/lib/manifest.ts`); its high-school
  rows render "Ends at grade 8";
- the school's area count rises by one (`npm run coverage:floor`). Admissions rows are
  outside the row floor;
- every place that states how many schools hold a guide or are Compare-only, all of which
  go stale: the comment above `PROGRAMS` in `src/data/admissionsPrograms.ts`, the header
  and `COMPARE_ONLY` comments in `scripts/check_admissions_compare_rows.mjs`, the
  `admissions` entry's title in `scripts/data_dependents.json`, the Admissions comment in
  `scripts/coverage_floor.mjs`, and the Admissions-rows sentence in `CLAUDE.md` (grep each
  for "five" and the guide count before editing);
- `npm run schema`, then `npm run check:schema`;
- two phases: English first, then splice the school into the admissions work files for the
  nine prose locales, never re-extracting.

**Adding a school to Admissions needs no UX approval** (CLAUDE.md: adding a school is
automatic everywhere). A field no shipped guide has would, and the skill reports it rather
than drafting it.

**On a NO-GO**, write nothing to `source-material/admissions/<slug>/` (that folder would
create the section). If the school has a `_compare/` record, refresh it (Steps 3–7 against
its nineteen cells, the record updated in place). Report which test failed, with counts.

## `--all` mode

`/admissions-refresh --all` is the cheap sweep, modeled on `/site-recheck --links-only`. Run
it each fall, when schools post the next cycle.

For every school in `src/data/schools.json`, read the admissions landing page and the
calendar or key-dates page, serially per host and paced as Step 0 says. Read only the cycle
label and each band's deadline and decision dates, and compare them with the guide or the
`_compare/` record.

Print one row per school: **unchanged**, **dates changed**, **new cycle posted** or **pages
moved**. Write one record, `source-material/admissions/_shared/All Schools - Admissions -
Cycle Check <YYYY-MM>.md`, with the per-school table and the pages read. End by naming the
schools due a full run and the count already on the next cycle.

It asks nothing and plans nothing, with one exception: when every school it read has posted
the new cycle, put the Step 5 question to the user, since rolling Compare for all 13 may
now be due. It does not refresh the `_compare/` records' dates; a full run per school does.

## Traps, each from a real run

> **The event page, not Key Dates, carried the times.** Covenant Day's open-house times were
> only on the event's own page (`covenantadmissions`). Open every event linked from the
> calendar.

> **A restructured site sends every old admissions URL to one hub, and the checklist PDFs
> 404.** That is **gone**, not **redirected** (Hickory Grove, the 2026-11-04 record). Find
> the replacement from the new navigation.

> **An undated date on an evergreen page is probably last cycle's.** Hickory Grove's
> "February 18" stayed in the record and off the card (`hickorygroverefresh`).

> **One fee, two published timings.** Carry both, each with its page. Never pick one.

> **A school's calendar may title the cycle by the year families apply.** The cycle label is
> the entry year.

> **`check:admrows` reads the guide's raw text, comments included.** An old date left in a
> comment satisfies the gate while the cell is wrong. Never keep an old or superseded date in
> a comment to keep the gate green. (An inferred year in the header comment is fine: it is
> the current cycle's.)

> **A Compare-only school's record goes in `_compare/`.** A new
> `source-material/admissions/<slug>/` folder would create an Admissions section with no
> guide behind it.

> **A missing year is a year inferred, not a year published.** The inferred year goes in the
> header comment and the record only (`latinnotify`).

## Related

- `/site-recheck` — the whole school's site against the whole app. Its Steps 0, 3 and 9 are
  this skill's Steps 0, 3 and 6.
- `/admissions-episode` — its freshness check finds differences for an episode; when the
  user wants the app updated, it hands off here.
- `/consistency-self-scan` — the app against itself; run it after a refresh ships.
- `/nc-admissions-refresh` — the UNC admit-rate card in College Support. A different thing:
  college admissions, not admission to the school.
- `/add-school` — a brand-new school. Its brief can point here for the Admissions area.
