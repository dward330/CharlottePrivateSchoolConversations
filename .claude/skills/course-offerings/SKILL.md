---
name: course-offerings
description: >
  Build, extend or refresh a school's Course Offerings research area (slug `course-offerings`):
  the Lower School, Middle School and Upper School course cards. Asks which school if not given
  and refuses a school that is not in the web app. Picks one of three modes from the repo. Build
  mode (a school with no course data): finds where the school publishes its courses for every
  level it teaches, scores a go / no-go per level and hands /plan a build brief. Add-level mode
  (a school that teaches a level with no card, such as a missing Lower School): researches that
  level alone, with a retrieval that could have succeeded, and either plans the new card or
  records a confirmed absence. Refresh mode (any other school): re-reads every level's source
  (a course catalog PDF, a flipbook, click-to-open tiles, division pages or a profile table,
  which differ by school and are mapped in sources.md beside this skill), finds whether the
  school has posted a new edition (always put to the user), diffs every course, count and link
  against the app, and hands /plan a two-phase brief covering the cards and everything that
  restates them. `--all` runs that full refresh for every school in the app, one after another,
  saving as it goes, and ends in one plan; `--all --editions-only` is the quick check that only
  names which schools have posted a new catalog or moved a source. Tells the developer to turn on the Claude in Chrome extension first, because
  most roster sites answer scripted fetches with a Cloudflare challenge. Use when the user types
  /course-offerings, or asks to "refresh <school>'s course offerings", "has <school> posted next
  year's course catalog", "add the Lower School courses for <school>", "add Course Offerings for
  <school>", "check every school's course catalog". This skill writes ONLY source-material, its
  own sources.md and the plan (via /plan), never app code.
---

# /course-offerings — from a school's own course lists to a build, add-level or refresh plan

The flow is **school → survey → mode → read the app → find the sources → the edition question →
pull each level → census and diff → every surface → records → `/plan` → `/implement`**.

Course lists change under the app in three ways. A school posts next year's catalog (most do,
between January and August). A school rebuilds its site and the list moves, or changes shape.
Or a level we recorded as "not published" turns out to have been published all along, behind a
tile or a flipbook. That last one has happened at **five of fourteen schools**, which is why
this skill exists and why it never takes an old "not published" on trust.

Read these when a case here is unclear. They are the builds and refreshes this skill distills:

- `.claude/plans/covenantDayCourseOfferings.md` (PR #144): two missing levels added; tiles that
  a plain fetch cannot see; division order.
- `.claude/plans/hickory-grove-course-descriptions.md` (PR #145): a catalog behind a flipbook.
- `.claude/plans/coursecensus.md` (PR #486): every description checked against its catalog; the
  verdicts; re-sourcing five schools from their primary catalogs.
- `.claude/plans/consistency.md` (Providence Day moved from the 2025-26 to the 2026-27 edition)
  and `.claude/plans/carmelrefresh.md` (Carmel's High School moved to the 2027–28 guide).

## Hard constraints

- **Only schools in the web app.** The slug must be in `src/data/schools.json`. A brand-new
  school is `/add-school`'s job; its plan then follows this skill's *Build mode* for the area.
- **This skill writes no app code.** Its outputs are `source-material/**/*.md` records, the
  school's entry in [`sources.md`](sources.md) and a `/plan` handoff. It never runs the ingest.
- **Only the school's own documents and pages are evidence**: its own domain, and files its own
  site links as its own (a catalog on `resources.finalsite.net`, a flipbook the school embeds).
  A third-party profile, a search snippet or a Wayback copy is a lead, never a course. A PDF the
  user supplies counts once its live home on the school's site is found and the files match.
- **Every title is verbatim.** A course title is copied char-for-char, the school's own
  spelling included (Hickory Grove prints both "Theatre" and "Theater").
- **Every description comes from the school's own text for that course**, condensed to one
  plain sentence. Where the school publishes a title and no description, the row may carry a
  short summary that claims nothing beyond the title and the school's course structure
  (`coursecensus` calls this SITE-WRITTEN-OK). Nothing is inferred, averaged or carried across
  schools.
- **The grain is the school's.** A level published as subject areas ships as subject areas
  under a `notPublished` note. A level with **zero** named items ships **no card**, and the
  scope note moves to a sibling card's teaser. Never an empty card.
- **"Not published" needs a retrieval that could have succeeded.** Before writing it, run the
  checklist in Step 4.
- **Division order is append-only for a school already in the app.** Locale overlays key on
  index paths (`<slug>:divisions[0].departments[2].courses[5].title`). A new level goes at the
  **end** of `divisions`, whatever its grades. A brand-new school may use grade order.
- **A new edition is the user's call, every time** (Step 3). So is a source the school no
  longer publishes (Step 7).
- **Pages that disagree are recorded, never reconciled.** The catalog is the finer source for
  the list; a stat tile that says "31 AP" beside a catalog that lists 30 is recorded with both
  addresses.
- **Student names.** The Student-name standard in `CLAUDE.md` binds every record this skill
  writes and every subagent it briefs. Catalogs and division pages name students in captions
  and award notes: leave them out. Put the rule in every brief.
- **The site is rated E for everyone.** A health or Bible course entry on human sexuality is
  never recorded or printed.
- **No cross-school comparisons** in a teaser, a note or a description. A school page says what
  this school publishes.
- **Research bookkeeping is dev-only.** What this skill could not open or confirm goes under
  `## Method` in a record, never into a teaser or a `notPublished` note. A `notPublished` note
  says what the school publishes, in plain words.
- **A card title no school has is a UX change.** Lower, Middle and Upper School cards (under
  the school's own names for them) need no approval. Any other card, field or tag style is
  reported and waits for the user and the design project.
- **Never deploy.**

## Step 0 — Claude in Chrome is required

Tell the developer to turn on the Claude in Chrome extension. Load the browser tools, open one
tab and pace requests as `/site-recheck` Step 0 says (`.claude/skills/site-recheck/SKILL.md`):
one `ToolSearch` call, one tab kept open, about 2.5 seconds between requests to one host, and
the tab closed at the end.

What needs Chrome and what does not:

- **The school's own pages need Chrome.** Most roster sites answer `curl` and WebFetch with a
  403 and a Cloudflare challenge. Do not route around that with a proxy or a reader service.
- **PDFs mostly do not.** Files on `resources.finalsite.net`, `cdnm.heyzine.com` and a school's
  `wp-content/uploads` answer `curl`. **Never read a PDF with WebFetch**: it reports a clean
  text PDF as binary or scanned.
- **Open every tile, tab and accordion, and read `textContent`, not `innerText`.**

## Step 1 — Which school, the survey, the mode

Ask which school if not given. Resolve it to a slug in `src/data/schools.json`. Then run:

```bash
node .claude/skills/course-offerings/survey.mjs --school <slug>
```

It prints the mode, the levels the school teaches, each division card in array order with its
rows, AP rows, source and link, the Upper School teaser beside the three Compare cells, the
school's subject claims, and its research records. **Take the mode from it, every run**, never
from a list in this file:

| The survey says | Mode | Go to |
|---|---|---|
| `BUILD` (no entry in `src/data/courseOfferings.ts`) | **Build mode** | the *Build mode* section |
| `ADD LEVEL possible` (a level the school teaches has no card) | Ask: the missing level alone, or a full refresh that includes it | *Add-level mode*, or Steps 2–9 with the missing level added to Step 4 |
| `REFRESH` | **Refresh mode** | Steps 2–9 |

The user may also name a level ("add the Lower School courses"). That is add-level mode even
when a card exists but holds one row, as Davidson Day's Lower School does.

Say which mode and why. Then read `.claude/plans/INDEX.md`: if a plan that builds or refreshes
this school's courses is not yet implemented, say so and ask whether to go on.

`--all` runs the full refresh for every school (the *All-schools mode* section).
`--all --editions-only` runs the quick check (the *Editions-only check* section).

## Step 2 — Read what the app holds

Before touching the site, read:

- **The school's entry in [`sources.md`](sources.md)**: where each level lives, how it was
  pulled, how it is counted, and the traps. It is a map, not evidence.
- **The school's block in `src/data/courseOfferings.ts`**, header comment included. The type:
  `guideYear`, then `divisions[]`, each with `title`, `grades`, `teaser`, `source`,
  `sourceUrl`, an optional `notPublished` and `departments[].courses[]` (`title`, `tag`,
  `description`).
- **Every record in `source-material/course-offerings/<slug>/`.** The newest Full Descriptions
  record, or the newest dated `### Re-verification` under `## Method`, wins. Note each
  record's PDF hash (SHA-256) and page count where it gives one.
- **The three Compare cells** in `src/data/metricValues.ts`: `us-courses`, `advanced-courses`
  and `us-departments`, with their `//` comments and `quals`. The comment says how the school
  is counted. **Keep that counting rule**: a refresh that recounts a different way moves the
  cell for no reason a parent can see.
- **The school's row in `src/data/courseSubjects.ts`** (the Start Here wizard's subjects, each
  citing a course row by exact title) and its `NOT_COURSES` entry.
- **`scripts/data_dependents.json`, entry `course-offerings`**: everything built from the
  course rows and everything that restates them.

## Step 3 — Find the sources, and the edition question

**The page census.** List every address the cards and records cite
(`node .claude/skills/course-offerings/survey.mjs --school <slug> --urls`, plus each record's
Source URLs table). Then find the school's course sources afresh **from its own navigation**:
the academics landing page, each division page, the curriculum or course-selection page, the
counseling page and the school profile. Open each in the tab and class it with
`/site-recheck` Step 3's five classes: **live, redirected, moved, reduced, gone**. A redirect
that lands on the homepage or the academics hub is **gone**.

**Look for a newer edition first, at every level whose source is a file or a flipbook.** The link
the app cites can keep opening the same file after a newer one is posted under a different link.
Country Day's curriculum page still linked 2025-26 on 2027-01-02, nine months after its 2026-27 catalogue was
made, and only the Back-to-School page linked the new one. So open all of these:

1. the curriculum or course-selection page, and every other page that links the cited file;
2. the back-to-school or parent-resources page of each division, the counseling page and the
   school profile;
3. one web search limited to the school's own domain and its file host, for the next school year
   ("2026-27 course catalogue"). A hit is a lead: open it on the live site and check the school's
   name inside the file.

Write in the record which were opened and what each links. If one could not be opened, the level
is **newer edition not ruled out**, never "unchanged".

**Which edition is posted.** For each level, work out what the school publishes today:

- the year on the link text, the cover and the page footers (the cover wins over the PDF's
  metadata: Country Day's file still says 2023-24 inside);
- the file itself. Follow the school's permalink, download the PDF and take its SHA-256, page
  count and creation date. The same hash as the record proves only that **this file** has not
  changed. **The level is unchanged, and its census can be skipped, only when the search above
  also found no newer edition**;
- for an undated page (Charlotte Latin, every tile-based school), the list of tile or post
  titles against the record.

Three outcomes per level: **same file or same list**, **same edition, changed** (a re-upload,
an "August update"), or **a new edition**.

**A new edition: stop and ask**, with `AskUserQuestion`. Say which school year each edition is
for, whether the school still links the old one, and how many courses appear to be added,
dropped or renamed from a first pass. Offer:

1. **Move to the new edition** (recommended when the school's pages link only the new one, as
   Carmel's did on 2026-12-19). `guideYear`, the teaser, the source label and link, the Compare
   cells and every dependent move with it.
2. **Stay on the current edition for now.** Correct only what is wrong within it. The new
   edition's address goes in the record and in `sources.md` for later.

A school whose levels come from different documents may move one level and not another
(Providence Day's Lower School pages have no edition). `guideYear` follows the Upper School's
document, or the newest one for a school with no Upper School.

## Step 4 — Pull each level, by its channel

Use the channel `sources.md` names for the school. If the school has changed channel (a PDF
where there were pages, a flipbook where there was a PDF), say so and use the table at the top
of `sources.md`.

Save what is pulled **before** reading it closely:

- a raw PDF or page image goes in `source-material/_raw/<slug>/` (ignored by git, never
  committed);
- the school's text goes in the record (Step 8), with the method, the date, the address and,
  for a file, its SHA-256, page count and creation date.

**Before writing "not published" for a level, or keeping an old one**, every line of this
checklist has an answer in the record:

1. **Tiles.** Does the division page have click-to-open tiles or posts? Open each one. On a
   Finalsite page the text loads from
   `/fs/elements/<element id>?is_popup=true&post_id=<post id>&show_post=true`; the element id
   is on the `fsPostElement` section and each post id on its `article`. Record both.
2. **Flipbooks.** Is a catalog embedded in a viewer (Heyzine, Issuu, Calaméo)? Look for the
   PDF behind it. If there is none, read the pages on screen or from the page images.
3. **The right page.** Look for a course-selection or counseling page as well as the academics
   page. Hickory Grove's catalog was on one while the research read the other.
4. **The domain's real addresses.** List them from the Wayback CDX index and search for
   `curricul`, `course`, `catalog`, `guide`, `profile` and `program`:
   `curl -s "http://web.archive.org/cdx/search/cdx?url=<domain>*&fl=original,timestamp,statuscode&collapse=urlkey&limit=6000"`.
   A hit is a lead to open on the live site.
5. **The school profile.** It may hold a course table when nothing else does (Gaston Day).
6. **Ask the user** whether they hold a guide the site does not show. Carmel's Elementary
   guide and Hickory Grove's Middle School catalog both arrived that way.

A confirmed absence after all six is a **useful result**. Record it with the date and what was
tried, so the next run does not start from doubt.

## Step 5 — Census and diff

**Count the new source first, by the school's own rule** (Step 2). Whatever the rule:

- **Count by course header, never by a one-code pattern.** A header with two codes is one
  entry. Rejoin a title that wraps to a second line. Check the total against the guide's own
  department lists or index. (Charlotte Catholic shipped 195 courses and 24 AP until a
  recount found 199 and 26.)
- **An index is not a department.** An "Advanced Placement" section or a list of electives
  that repeats courses filed elsewhere adds no rows.
- **One row per level** where the school lists levels apart (CP, Honors, AP), and one row for a
  sequence the school prints on one line ("Chapel Band I-IV").
- **A course marked "not offered this year"** stays if the school lists it, with that marking
  in the record.

**Then diff every level against the app**, row by row, by title:

| Class | Meaning |
|---|---|
| **ADDED** | a course or subject in the source with no row |
| **DROPPED** | a row the source no longer lists |
| **RENAMED** | the same course under a new title (say why you think it is the same) |
| **MOVED** | a row now under another department |
| **TAG** | AP, Honors, IB, dual enrollment, grade band, semester or year changed |
| **DESCRIPTION** | the school's text for the course now says something the row does not, or the row says something the text does not |
| **STRUCTURE** | a department added, removed, renamed or split; a level's grade band changed |

For DESCRIPTION use the `coursecensus` verdicts. Only `NOT-ABOUT-COURSE`, `MISSTATES`,
`NARROWS` and `UNSUPPORTED` are findings. A description that is shorter than the catalog and
still true is fine. For a large catalog, brief one fresh subagent per level to read the saved
text against the rows and return `path · title · verdict · quote and page · proposed fix`.
Check every non-OK row yourself before it goes in the report. The subagent never edits the
repo and never opens the school's site.

For a new edition, also build the record's index: every app row, in app order, with where it
sits in the new edition, and "not found" where it does not.

## Step 6 — Every surface against it

A course list is restated all over the app. Work through `data_dependents.json`'s
`course-offerings` entry, which is the list of record. The ones that move most often:

- **The card itself**: each division's `teaser` (its leading count, its AP count and any
  "shown here as N entries"), `grades`, `source`, `sourceUrl`, `notPublished`, the school's
  header comment and `guideYear`.
- **The three Compare cells**, their `//` comments, `quals` and the row notes.
  `check:consistency` R4 and R4b hold the teaser to `us-courses`, the rendered rows and
  `advanced-courses`.
- **`src/data/courseSubjects.ts`**: a subject cites a row by exact title and sometimes a quote
  from its description. A renamed or dropped row breaks the claim; an added course may add a
  subject. `check:wizard` catches the first in every level, and the second only in Middle
  School.
- **`src/data/artsMatrix.ts`** `{ course }` claims and **`src/lib/courseMatrix.ts`**
  (`DEPARTMENT_ALIASES`, `TITLE_ALIASES`): a new department name or a title in a bundle
  department needs an alias, or Compare's subjects grid reports it unmatched.
  `check:matrices` holds both.
- **The STEM record**, `source-material/student-clubs/_stem/<slug>.md`, and its counts in
  `src/data/stemPrograms.ts`: the AP, IB and college-level science, math and computer science
  courses.
- **The other areas**: the Arts card's course names and AP counts, College Support's AP count
  and any "not published" claim the catalog now answers, Global Exposure's language counts and
  start grades, and Faith & Spiritual Life's Bible classes and credits.

For every changed count or renamed course, **grep `src/data` for the old value and the old
title**. Each hit is a place the brief must list.

## Step 7 — What the school no longer publishes

A course the new edition drops is simply removed: that is what a catalog is. No question.

Ask only when a **source** is gone: a level's page, a guide or a brochure the school no longer
shows, with nothing in its place. For each, one question with two answers, as `/site-recheck`
Step 9 has it: **keep the level, year-tagged, with a dev note**, or **remove it**. Never one
decision for the lot.

## Step 8 — Records

Write everything to `source-material/course-offerings/<slug>/` before the report.

- **A new edition, or a level pulled for the first time**: a new record named
  `<School> - Course Offerings - Curriculum Guide Full Descriptions <year>.md`, in the shape
  of Providence Day's 2026-2027 record: provenance, method, file hash, a Source URLs table,
  the index of app rows, then the school's own text. In each older record it supersedes, add a
  "Superseded for the app" line at the top that names the new one. Never delete an old record.
- **The same edition**: a dated `### Re-verification <YYYY-MM-DD> (/course-offerings)` entry
  under `## Method` in the current record, listing what was re-read and what changed.
- **A confirmed absence**: the same kind of entry, with the six checklist answers.

**The file name decides the card.** The subtopic after "Course Offerings - " must match the
`curriculum` rule in `RULES['course-offerings']` (`src/lib/metrics.ts`): "Curriculum …",
"Course Selection …", "Program of Studies …". Any other name becomes a stray card on the next
ingest and a ⚠️ row in `DATA-SCHEMA.md`.

Read the record for student names before saving it. Method entries carry bare addresses with
no trailing punctuation.

Then update the school's entry in [`sources.md`](sources.md): the edition, any moved address, a
changed channel, a new trap, and the date. That is a data update to this skill's own notes,
not a change to the skill.

## Step 9 — Report, then `/plan`

Print the report, in this order:

1. **The census of pages**: cited N · live · redirected · moved · reduced · gone.
2. **The edition**, per level, and the user's call.
3. **Per level**: counts before and after (departments, rows, AP), then ADDED, DROPPED,
   RENAMED, MOVED, TAG, DESCRIPTION and STRUCTURE findings, each with its source page.
4. **Compare**: the cells that move, old → new.
5. **Dependents to touch**, each with `file:line`.
6. **Anything that fits no field**, with its address and no action.

**With no differences, say so in one line**: "No differences: <School>'s Course Offerings
match its <edition> sources as of <date>." Record the re-verification (Step 8) and stop.

Otherwise invoke `/plan` with the name `<short slug>courses` (for example `ccdcourses`,
`latincourses`), carrying the records' paths, every finding, the user's calls and these
standing lines:

- **Two-phase**: English first, then the nine prose locales. A plan that only fixes links,
  source labels or counts in comments adds no user-facing text and is single-phase: say which.
- **Divisions are appended, never inserted or reordered.** Rows follow the source's order
  within a department; an insert or a removal shifts the overlay paths after it, so Phase 2
  re-splices every locale by stamp (`scripts/i18n_splice_work.mjs`, then
  `scripts/i18n_build_overlay.mjs`). **Never re-extract a real work file.**
- **A change to `metricValues.ts` puts the `metric-values` overlay in Phase 2 as well**: a
  recount rewrites the cell's `quals` text, which is prose.
- **Titles stay in English in every locale**; `check:fr` guards the French ones. `source`
  labels stay English by design.
- **Descriptions are one plain sentence**, reading grade 8 to 10, with the school's own facts
  and no cross-school comparison. `scripts/plain_review.mjs --topic course-offerings
  --courses-markers` reviews them.
- **The gates**: `check:consistency` (R4, R4b), `check:matrices`, `check:wizard`,
  `check:schema` after the ingest, `check:live` (fails in Phase 1 by design until Phase 2
  re-translates), and `npm run dependents`.
- **The ingest** (`ingest-source-material`) runs in `/implement`. After a multi-topic ingest,
  put `documents` in `schools.json` back in `HEAD` order.
- **`/implement` confirms the edition is still the one posted** before typing from the record.
- **The staged records and `sources.md` are uncommitted** in the working tree: stage explicit
  paths only.

The skill ends there. It opens no branch, edits no app code and never deploys.

## Add-level mode — one level a school has no card for

Say "add-level mode", which level, and what the app says today about why there is no card (the
school's header comment and `sources.md`). On 2027-01-02 the survey named two: Gaston Day and
Hickory Grove, both Lower School. Take the list from the survey, not from here.

1. **Run Step 0, then Step 4 for that level alone**, all six checklist lines. The earlier
   "not published" is a lead to test, not a finding to inherit.
2. **Decide the grain** from what was found: named courses with descriptions; named courses,
   titles only; subject areas by grade (a `notPublished` note); or nothing.
3. **Score it.** Run `node .claude/skills/course-offerings/survey.mjs --bar` and print the new
   level's rows beside the thinnest card already shipped at that level.
   - **GO**: at least one named course or subject list, from a live official source.
   - **GO, thin**: fewer rows than the thinnest shipped card. Say so and ask the user.
   - **NO-GO**: nothing named. Record the confirmed absence (Step 8) and stop. Never soften it.
4. **On a GO, write the record** (Step 8) and hand `/plan` a brief named
   `<short slug><level>courses` (for example `gastonlowercourses`) with the Step 9 standing
   lines, plus:
   - the new division goes at the **end** of the school's `divisions` array;
   - mirror the fullest shipped card of the same grain (Covenant Day's Lower School for
     per-grade subject areas, Providence Day's Middle School for named courses), never the
     newest;
   - the scope note that stood in for the missing card (on a sibling's teaser, in the header
     comment, in a `notPublished` note) comes out;
   - the school's `courseSubjects.ts` row gains the level (`null` today), and the wizard's
     range-of-courses list then counts it;
   - `src/lib/courseMatrix.ts` gains any alias the new department names need;
   - one `{ kind: 'card', … }` entry in `src/data/newContent.ts`, dated the merge;
   - `npm run check:cardlink -- --update` if the card title is new for the school;
   - two phases.

A new Upper School card for a school that has none also owes the three Compare cells. That
case is a school growing a high school, and it is put to the user before anything is planned.

## Build mode — a school with no Course Offerings section

Say "build mode" at the start, and why. Every school in the app had the section on 2027-01-02,
so today this runs inside `/add-school`'s plan for a new school, where its **method** is used
and its `/plan` handoff is skipped. It also runs on its own if a school's section is ever
removed.

**B1 — The levels.** List the levels the school teaches and its **own** grade bands and names
for them (Charlotte Christian puts Grade 5 in Middle School; Covenant Day says High School;
Charlotte Prep has a Montessori Early School). A 9–12 school has one card. A school that ends
at grade 8 has no Upper School card and no Compare cells.

**B2 — Find the sources**, level by level, as in Step 3, then pull each as in Step 4 with the
whole checklist. Look for a primary catalog first: it carries titles, levels, prerequisites
and descriptions in one dated document.

**B3 — Decide each level's grain** (add-level step 2) and count the Upper School by a stated
rule. Write the rule down: it becomes the `us-courses` comment. Prefer one entry per level,
which is how most shipped schools are counted.

**B4 — Re-verify** what the cards would print: re-open each source and confirm the edition,
the counts and a sample of ten titles per level.

**B5 — Score.** Print, per level, the grain, the rows, the departments and the AP rows, beside
`survey.mjs --bar`. Then the verdict:

- **GO** when at least one level has a named course or subject list from a live official
  source. Say which levels ship a card and which are omitted, with the reason.
- **NO-GO** when no level does. Offer one deeper pass first (the CDX listing, the profile,
  asking the user for a guide). A deeper pass that confirms the gaps is a useful result.

For `/add-school`'s coverage table the area scores as it always has: one part per level the
school teaches, plus the Compare cells.

**B6 — Ask the user**, in one `AskUserQuestion` call: proceed? Which edition, if two are
posted. Which count to print where the school's own pages disagree and neither is clearly the
finer one.

**B7 — Records**, as in Step 8, and a new entry for the school in `sources.md`.

**B8 — Hand `/plan` a build brief** named `<short slug>courses`, with the Step 9 standing
lines and the wiring a new school's courses need:

- the school's block in `src/data/courseOfferings.ts`, a header comment that says what each
  level is built from, and its line in `OFFERINGS`. Mirror the fullest shipped school of the
  same kind (Providence Day for three levels with catalogs), never the newest;
- for a high school, the `us-courses`, `advanced-courses` and `us-departments` cells, each with
  its counting comment and a scope `qual` where the count needs explaining;
- a row in `src/data/courseSubjects.ts`, every subject citing a course row, and a STEM record
  in `source-material/student-clubs/_stem/` with its counts in `src/data/stemPrograms.ts`;
- any `DEPARTMENT_ALIASES` and `TITLE_ALIASES` the school's names need, and the Arts
  `{ course }` claims in `src/data/artsMatrix.ts`;
- the ingest, `npm run schema`, then the gates in Step 9;
- two phases, with the school spliced into the `course-offerings` work files.

## All-schools mode (`--all`)

`/course-offerings --all` runs the refresh for **every school in the app**, one school after
another, and hands over one plan. Run it in **February, May and September**: the catalogs the
app holds were posted between January and April, and Country Day's was re-issued in August.

**⛔ Every school gets the full single-school pass** (user, 2027-01-02: a light sweep does not
get all the data). A school's result must be the one `/course-offerings <school>` would have
given on the same day: every level pulled from its source, counted, and every row diffed
(Steps 2 to 6). A light check cannot see a change on a division page or inside a tile, which
is where most Lower and Middle School cards come from, and it counts nothing. **When time or
tokens run short, cover fewer schools in the sitting, never less of a school.**

**The one safe skip.** A level whose source is a file with the **same SHA-256 as the record**
**and for which Step 3's search found no newer edition** has not changed, so its pull and census
are skipped and the record gets a dated line saying so, with the pages searched. The hash alone is
never enough: it cannot see a newer catalog posted under another link. The skip also holds only
when the record's text came from that file. A page, a tile set or a flipbook
read on screen has no hash and is always re-read in full. Step 6 still runs for the school if
any of its levels changed.

**Which schools.** Every slug in `schools.json`, in `schools.json` order. Work the list out on
each run and never type a count. `--all` with a school named contradicts itself: ask which the
user meant. A level with no card is **not** researched here (that is add-level mode), but if a
school's pages now plainly show a course list for one, say so in the report.

**Before the first school:**

1. **Chrome** (Step 0). If it drops out partway, stop and ask the user to reconnect it.
2. **Open plans.** Read `.claude/plans/INDEX.md` for an unimplemented plan that changes any
   school's courses. Name it and ask, or two plans will edit the same rows.
3. **The progress file**, `reports/course-offerings/all/PROGRESS.md` (ignored by git). If one
   is there, this run **continues** it. If it is over 30 days old, ask whether to continue or
   start again, because the schools already done may be out of date.
4. **The survey**, with no school, saved into the progress file as the starting state.

**Then, one school at a time, finish all of this before opening the next:**

1. Re-read Steps 2 to 8 of this file and the school's `sources.md` entry. By the sixth school
   the start of the conversation has been summarized, and a method worked from memory gets
   thinner. Every school reads differently, so the last school's method is the wrong one.
2. Run Steps 2 to 6. **Hold the edition question** (Step 3): note the new edition in the
   progress file and census the school against the **newest** edition posted, so the answer
   costs no second pull. If the user later chooses to stay on the current edition, that
   school's findings are cut down to what is wrong within it.
3. After **each level**, write its line in the progress file: the source read (address, date,
   hash or "no file"), the edition, rows before → after, and the count of findings by class.
   A run cut off mid-school then loses one level at most.
4. Write the school's record and update its `sources.md` entry (Step 8), a no-change result
   included.
5. Mark the school **done**, and print its short report.

**A school is done only when every level it has a card for has a line.** A source that would
not open is tried again at the end of the run. If it still will not open, the school is
**done, with unchecked sources**, each one named in the final report. Never list such a level
as "no change".

**The user's calls, in one round at the end**: every new edition found (Step 3's two options,
per school, four to a question) and every source that is gone (Step 7). Nothing is decided for
them, and nothing is asked school by school while the run is going.

**Stopping and picking up again.** A whole run can use more than one usage limit, and that is
expected. Typing `/course-offerings --all` again continues from the first level without a
line. Before continuing, check that each done school's record still holds this run's dated
entry: the files are uncommitted, and the working tree is shared. When a run stops at a limit,
tell the user to continue it in a new window, which costs less than a long one.

**The report.** One table, a row per school: the edition before → after, rows before → after
per level, `us-courses` and `advanced-courses` before → after, and the findings by class. Then
Step 9's detail for each school where something moved. Say how many schools are done. **Never
report an unfinished run as finished**, and never list a school not yet reached as "no change".

**One plan for all of it.** When every school is done and the user has made their calls,
invoke `/plan` once, as `allcourses<mon><yy>` (`allcoursesfeb27`), with a section per school
that carries the whole Step 9 brief. One plan means one ingest, one splice and rebuild of
`course-offerings` and `metric-values` per locale, and one review. A school where nothing
moved contributes its record only. If the user wants the finished schools shipped before the
rest, hand those over, mark them **handed off** in the progress file, and use a different plan
name for the others. Delete `reports/course-offerings/all/` once the plan covering the last
school is written: everything that lasts is in the records and `sources.md`.

## Editions-only check (`--all --editions-only`)

The quick look, for when the question is only "has anyone posted a new catalog?". It is not a
refresh and **it cannot say a school is unchanged**.

Run the survey with no school. Then, for every school, serially per host and paced as Step 0
says, open each level's source link and the page that links it, and run Step 3's search for a
newer edition. Read only: does the link still resolve, which edition is posted (year, file hash,
or the tile titles for an undated page), and whether the school now shows a course source for a
level that has no card.

Print one row per school: **new edition posted**, **same edition, file changed**, **source
moved**, **a missing level may now be published**, or **nothing seen at this depth**. Write
one record, `source-material/course-offerings/_shared/All Schools - Course Offerings -
Curriculum Edition Check <YYYY-MM>.md` (the `_shared` folder is not a school, so the ingest
gives it no card), and update the editions and addresses in `sources.md`. End by naming the
schools due a full run.

It asks nothing, plans nothing and counts no courses.

## Traps, each from a real run

> **A plain fetch of a tile page reads as a school that publishes nothing.** Covenant Day
> shipped High School only for that reason, Charlotte Latin shipped "titles only", and
> Trinity's and Providence Day's tiles hide text the same way.

> **The catalog was on a different page.** Hickory Grove's first pass read an empty guidance
> page and recorded the catalog as unreadable. It was a 92-page PDF behind a flipbook on the
> college-planning page.

> **A flipbook usually has a PDF behind it.** Heyzine does. Issuu serves images only, and
> Calaméo neither: know which before planning the pull.

> **WebFetch calls a clean text PDF binary.** Download it and extract it locally.

> **A one-code header pattern undercounts.** Charlotte Catholic, 195 against 199.

> **The wrong school's catalog ranks first in search.** The Hockaday School's catalogs come
> back for Charlotte Latin, and Trinity Episcopal in Richmond has an AP catalog. Check the
> school's name inside the file.

> **The cited link never moved, and a newer catalog was up.** Country Day gave its 2026-27
> catalogue a new link and left the old link on 2025-26, hash and all. A hash check alone would
> have called the level unchanged.

> **An old edition stays live.** Country Day's 2022-23 catalogue and Charlotte Christian's
> 2019-20 guide still answer at public addresses. The edition is the newest one that any of the
> school's own pages links today.

> **The record may mirror the app.** Five schools' first records held the app's own condensed
> sentences, so they could not show a description that had drifted. Only a record holding the
> school's own text can.

> **A new level at the front orphans every translation.** Append it.

> **A recount is prose.** Changing a Compare cell changes its `quals` sentence, which sits in
> the `metric-values` overlay.

> **A record named the wrong way becomes a card.** Keep "Curriculum" or "Course Selection" in
> the file name.

> **The school's own tallies disagree.** Providence Day's site says 30+, 31 and 29 AP courses
> on three pages; SouthLake's page says 15 and names 14 beside a sheet that lists 13. Record
> all of them and follow the course list.

## Deliberately cannot

Edit app code, run the ingest, move a school to a new edition or drop a level without asking,
pick between a school's own disagreeing pages, use a third-party page or a Wayback copy as
evidence of a course, invent a description, add a card title or field no school has, research
a school the app does not cover, or deploy.

## Related

- `/add-school` — a brand-new school. Its plan follows *Build mode* here for this area.
- `/site-recheck` — the whole school's site against the whole app. Its Steps 0, 3 and 9 are
  this skill's Steps 0, 3 and 7.
- `/consistency-self-scan` — the app against itself; run it after a course refresh ships,
  because a course count is restated in four other areas.
- `ingest-source-material` — turns the records into the app's notes and manifest.
