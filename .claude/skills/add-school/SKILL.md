---
name: add-school
description: >
  Assess whether a new school can be added to the app, then hand off to /plan. Asks which
  school, what city/state, and what GRADE SPAN it ends at — a school that stops at 8th
  grade is assessed against the K–8 shape, which has no College Support area and no
  Compare rows counted toward the floor. Runs a
  scoped web sweep against the live data schema, and
  reports a coverage table — how much of each research area, structured card, and Compare
  row we could actually populate, measured against the thinnest school already shipped. If
  the user proceeds, it walks the thin research areas one at a time, asks which Welcome
  Video the page should feature, lists the sections that their own skills add once the
  school ships (Learning Support, Faith & Spiritual Life, Transportation,
  Wells Fargo Cup, Summer Schedule Builder, Latest News), offers to run the page and all
  those sections in one go, then invokes /plan to
  write the implementation plan. Use when the user types /add-school, or asks to "add a
  school", "can we add <school>", "what would it take to cover <school>". This skill
  RESEARCHES AND PLANS ONLY — it never edits app code or writes source-material.
---

# /add-school — assess a candidate school, then plan it

Answers one question before any work starts: **can this school actually be populated
against the schema this app already has?** A school with a thin public footprint produces
a page of empty sections, which is worse than no page. The coverage table is the artifact
that makes that call cheap.

The skill ends by invoking `/plan`, which writes the plan document and hands off to
`/implement` in its own normal flow. This skill does not implement anything.

## Hard constraints

This skill may **read** anything and **search the web** freely. It may not:

- Edit anything under `src/`, or any generated file (`.claude/docs/`, `src/data/schools.json`).
- Write to `source-material/`. **This is deliberate and differs from `/plan`.** The sweep
  here is reconnaissance sized to produce percentages, not the research pass itself — its
  findings are indicative, not the vetted record. `/implement` does the real deep research
  and persists it under the data-provenance standard. Carry **URLs** forward in the plan so
  nothing has to be rediscovered; do not carry half-verified figures into the repo.
- Run the ingest pipeline.

Its only durable outputs are the plan document and index row — and those are written by
`/plan`, not here.

## Steps

### 1. Ask which school, and where

If the user typed `/add-school` with no argument, ask both questions in **one message**:

> Which school are you thinking about adding?
>
> And what **city and state** is it in? (Disambiguates the common case — there are several
> "Providence Day"-ish names nationally, and the sweep needs the right one.)

If they typed `/add-school <name>`, take that as the school and ask only for city/state.
If they gave both, ask nothing and go straight to step 2.

Before sweeping, confirm the school is not already in the app: read the Schools table in
[`.claude/docs/DATA-SCHEMA.md`](../../docs/DATA-SCHEMA.md) (or `src/data/schools.json`).
If it is already there, say so and stop — the user probably wants `/plan` to *extend*
coverage, and offer that instead.

Resolve the school's official website and confirm it is a **K–12 (or subset) private
school** in that city. If the search turns up two plausible schools with the same name,
ask which one rather than guessing — an entire sweep against the wrong school is the most
expensive mistake available here.

**Establish the GRADE SPAN from the school's own site, and say it back.** This is not a
detail — it selects which shape the rest of this skill assesses:

- **Ends at grade 12** → the K–12 shape. Everything below applies as written.
- **ENDS AT GRADE 8** (K–8, PreK–8, JK–8) → **the K–8 shape. Read §7 of
  [`DATA-SCHEMA.md`](../../docs/DATA-SCHEMA.md) before going further**, and use the K–8
  branches flagged ⚑ in steps 2 and 5. A K–8 school has no College Support area, and it
  is a Compare column only on the five `COMPARE_K8_TOPICS` it holds (Faith & Spiritual
  Life, Summer Programs, After School, Financial Aid & Tuition, Admissions), never counted
  toward the floor. Scoring it against College Support or the Compare-row floor counts things it
  cannot structurally have as gaps — the exact mistake this skill exists to prevent.
- **Ends at some other grade** (K–5, 6–12, 9–12) → **stop and ask the user.** The app has
  shapes for K–12 and K–8 only. A 9–12 school like Charlotte Catholic works because it
  simply has no lower-school data, but a K–5 or 6–8 school has no shape at all and
  needs a decision before any sweep is worth running. A 9–12 school also sets
  `hasLowerGrades: false` in `src/data/brands.ts`, so its Lower and Middle School tuition
  cells on Compare read "Starts at grade 9" instead of N/A (plan `k8compare`); put that
  in the `/plan` brief.

**Do NOT ask about the Welcome Video here.** That question waits until the school has been
assessed and the user has decided to proceed — it is asked in step 5b, not now. Asking a
parent-facing question about a school we may not add wastes the user's time; the viability
call comes first. (User-set, 2026-08-16.)

### 2. Read the schema — do not work from memory

Read [`.claude/docs/DATA-SCHEMA.md`](../../docs/DATA-SCHEMA.md) fresh, every run. It is
generated from live modules and grows; a hardcoded list of research areas in this skill
would be wrong the first time someone adds one. Take from it:

- **§1** the research areas (`TOPIC_ORDER`) — the columns of the report.
- **§2** the prose card keys within each area, and how many schools have each. A key that
  only one or two schools have is not evidence the new school needs it.
- **§3** the structured cards per area, and the fields their root types require.
- **§4** the Compare rows — these are the most demanding, because they need a specific
  published number, not prose.
- **§5** the standalone catalogs (course offerings, club catalog, financial-aid report), plus
  the review links, Latest News boards, college links and NEW flags a new school touches.
- **⚑ §7 — THE K–8 SHAPE, if step 1 said the school ends at grade 8.** Read it in full
  before building any column. It is the difference between assessing the right page and
  scoring a K–8 school against a K–12 one. What it changes for this step:

  | | K–12 | **K–8** |
  |---|---|---|
  | Areas to score | every area in §1 but High School Placement | **every area in §1 but College Support** |
  | College Support | a column | **not a column — do not sweep it** |
  | High School Placement | not a column | **a column, and the headline one** |
  | Compare rows (§4) | all of an area's rows for its percentage; only the ones `coverage:floor` counts for the go / no-go | **none scored** — a column only on the five `COMPARE_K8_TOPICS` it holds; those cells are owed work for `/plan`, never gate criteria |
  | Sports cards (§3) | up to 8 | **up to 3**; `cup`/`pipeline`/`honors`/`facilities`/`national` do not apply |

  §7 also carries what the first K–8 school ACTUALLY shipped per area, read live from its
  data files. **That table is the realistic target**, not the registry maxima beside it —
  four of its areas shipped every card and Sports 2 of 8, which is what a healthy K–8 page
  looks like rather than a thin one.

Two areas in §1 are never scored: **Read Reviews** (every school gets it) and
**Transportation & Carpool** (step 5c). **Faith & Spiritual Life** is scored only for a
faith-based school. For any other school, leave its row out.

Run `npm run check:schema` first. If it fails the doc has drifted from the live modules —
run `npm run schema` so the sweep is measured against reality rather than a stale catalog.
(That regenerates a doc, not app code; it is the one generated file this skill may
refresh.)

### 3. Sweep — scoped, parallel, time-boxed

The goal is a defensible percentage per research area, **not** the research itself. Budget
roughly one focused pass per research area. Run them **in parallel** — these are
independent lookups and doing them serially is the difference between minutes and tens of
minutes.

Being shallow here is the design, not a shortcut: a cheap sweep is what makes the
go/no-go cheap. An area that comes back low gets a **deeper, targeted pass in step 5** if
the user wants one, so nothing is decided on a single look — do not pre-emptively deepen
the sweep here to avoid that, or the whole assessment costs what the research costs.

For each research area, probe the sources that area actually lives on:

| Research area | Where coverage lives or dies |
|---|---|
| School at a Glance | the About, Fast Facts, Accreditation, Leadership and History pages, plus the school profile. Look for enrollment by division, student–teacher ratio, average class size, faculty degrees, campus acres, accreditors, head of school, founding year. Nearly every school publishes some of these, so a low score usually means a page was missed. |
| Admissions | the **admissions process / how-to-apply** page and its dated deadline calendar — this area needs *dates*, not narrative. Look for: an application deadline, a decision-notification date, a response deadline, the entrance test named per grade band, the application fee, and the portal's name. A page that says "rolling admissions, contact us" populates nothing. Check the **school year label against the dates themselves** — the two disagree more often than you would expect (see the Charlotte Country Day note below). |
| Course Offerings | a published curriculum guide / course catalog (PDF or page), for each level the school teaches. Without one this area is near-zero. A level that looks unpublished from a plain fetch may sit in click-to-open tiles or behind a flipbook: score it "unclear", not zero ([`/course-offerings`](../course-offerings/SKILL.md), Step 4, has the checklist). |
| Global Exposure | travel, exchange and global-studies pages: named trips with a season and year, partner schools, homestays, a global diploma or certificate, a network such as Round Square. "We value global citizenship" populates nothing. The school's own pages only. **Trip pages often come down once sign-up closes**, so look in the news board for stories about trips that ran, and score the area "unclear", not zero, when the travel page is thin or missing ([`/global-exposure`](../global-exposure/SKILL.md) has the places to look). |
| Learning Support & Student Services | the learning-support, counseling and health pages, and the staff directory. Look for who is eligible, how a 504 or IEP is handled, named services, a published fee, and named staff. Official, **live** pages only: a Wayback copy or an old handbook is a lead and never counts. |
| **Faith & Spiritual Life** *(faith-based schools only)* | confirm from the school's own Home or About page that it is faith-based. Then the chapel, Bible or theology course, retreat, statement of faith, service and campus-ministry pages, and what admissions asks of families. The school's own pages only, never a church's site. |
| Student Clubs | a clubs/activities list; honor-society pages; student-life section |
| The Arts | fine-arts department pages, performance calendar, Blumey-style award records |
| Sports | athletics site, team rosters, state-association records, recruiting DBs for commits |
| College Support *(K–12 only — **skip entirely for a K–8 school**)* | the **school profile** PDF and matriculation/acceptance list — the single highest-value document. For an **NC** school there is also a government-published fallback: the UNC-system Tableau dashboard gives Applied/Admitted/Enrolled per high school × campus (see the `nc-admissions-data` skill). Do not conclude "not published" for college outcomes without considering it. **Read the six campuses during the sweep, never assume them:** they are 6 of the counted Compare rows and can decide the gate (SouthLake Christian had 31 rows without them, 37 with). The dashboard may spell the school its own way ("South Lake Christian Academy", two words), so search part of the name before calling it absent. |
| **High School Placement** *(K–8 only)* | the **school profile PDF** first — it is where a K–8 school publishes its cumulative destination list, and it is usually the only place. Then commencement / "where they're going" blog posts for the recent classes, and any page naming a placement counsellor. Score it on: a **named destination list**, a **cumulative split** (independent / public / boarding), a **denominator** for any figure, and whether a **counselling structure** is described. ⚑ **This is the area that decides a K–8 school** — it is what a parent is buying, so a candidate strong everywhere else with no published placement record is a genuine no-go. |
| After School | extended-day / aftercare page with **published hours and prices** |
| Summer Programs | a summer camp catalog with sessions and prices. Open one camp's registration page to see whether prices are really there: without them there is no Cost Planner and no Schedule Builder |
| Financial Aid & Tuition | published tuition table, aid percentages, and (if it exists) a Form 990 |

`npm run check:addschool` (in the build) fails when an area that counts toward the floor
has no row here, or any other area has no row here or in step 5c. **If §1 still lists one with no row, sweep it anyway**: read its cards in §3 and
look for what they need. Then say in the report that this table is missing a row.

Three things distinguish a real hit from a false one, and all matter more than volume:

- **A page existing is not coverage.** "We offer a robust arts program" populates nothing.
  Coverage means the *specific* shapes the schema wants — a season list, a named ensemble,
  a dated award, a priced tier.
- **Compare rows need published numbers.** Score these separately and honestly. It is
  normal for prose coverage to be high and Compare coverage low; that asymmetry is exactly
  what the user needs to see, and averaging it away hides the finding.
- **Distinguish "not published" from "not found."** These are different results and the
  repo already treats them as such: a Compare row gets a deliberate `null` when the number
  is confirmed absent, and a **missing key is an oversight** that `npm run check:metrics`
  reports. Carry that distinction into the report and the plan — blending them into one
  percentage destroys information `/implement` needs, since it must write `null` for the
  first and go find the second.

Also **check that a visitor can see it.** `textContent` reads accordions and tabs, which is why
we use it, but it also reads old blocks a redesign left hidden. SouthLake Christian's division
pages held one, and two facts from it reached the draft. If nothing on the page opens the text,
it is a lead and not a source.

Record the URL of everything you find. Those URLs are the most valuable thing this skill
produces — they go into the plan so `/implement` starts from found sources rather than
repeating the search.

### 4. Report the coverage table

Give the user, in this order:

**The verdict first, and it is the word GO or NO-GO.** "Strong candidate" is not a verdict:
on the SouthLake run the user had to ask for one. Under it, print a small table with one row
per gate (needed, this school's estimate, pass or fail and by how much), then **what could
flip it**: the softest rows, and whether the school still passes without them. A K–8 school has
the one gate. This is a recommendation, and the user still decides in step 5. Take the area
total from `coverage:floor`, never from memory, and remember the ceiling is one below the raw
topic count, since a K–12 school has no High School Placement area and a K–8 school has no
College Support.

**The per-area table**, with the schema's own areas as rows.

**⚑ For a K–8 school, DROP the Compare-rows column entirely** — do not print it as a
column of zeros. None counts toward the floor (its Summer, After School and Financial Aid
cells are owed work for the brief, not a score), and a zero column would drag every coverage
percentage down and read as a school-wide failure. This is the same `—` rule below,
applied to the whole column rather than one cell. Its rows are also the K–8 area set:
College Support out, High School Placement in.

| Research area | Core prose cards | Structured card | Compare rows | Coverage | Verdict |
|---|--:|--:|--:|--:|---|
| Course Offerings | 1/1 | — | 2/3 | **~75%** (3/4) | include |
| Sports | 12/14 | fields for 5/8 cards | 2/2 | **~83%** (19/23) | include |
| After School | 2/4 | fields for 1/4 cards | 0/2 | **~30%** (3/10) | **thin** |

Rules for the table:

- **Give every area a single coverage percentage.** Compute it as **items found ÷ items
  applicable**, pooling the three columns — for After School above, (2 + 1 + 0) ÷
  (4 + 4 + 2) = 30%. Pool rather than averaging the three columns, so an area with 6 prose
  cards and 1 Compare row is not distorted by a single missing number. An `—` column (no
  structured card, no Compare rows for that area) drops out of both sides rather than
  counting as zero.
- **Always print the counts beside the percentage, because the denominators are small and
  wildly uneven.** Count them fresh from the schema doc each run: the area's cards in §3,
  its Compare rows in §4, and its core prose keys in §2. Skip the `redesign-research` and
  `in-depth-report` keys, which are our own dossiers and not something a school publishes.
  The exception is Financial Aid, where the In-Depth Report is the card itself. **Never type
  a table of denominators here**: the last one went stale as cards and rows were added.

  The spread is what matters. On 2026-12-27 College Support had 7 cards and 17 Compare rows,
  so one item moves it about 4 points. **Course Offerings can only ever read 0 / 25 / 50 /
  75 / 100%** (one prose card and 3 rows): there is no such thing as a 73% there, and a
  single curriculum-guide PDF is the difference between 25% and 75%. Treat the first as a
  measurement and the second as a rough signal; never compare the two as if they carried
  equal weight.

  **An area's percentage uses all of its own Compare rows, even those the school-wide floor
  leaves out.** Admissions has nineteen, Learning Support sixteen, Faith eleven and Global
  Exposure six. They measure that area well, but **none of them moves the school-wide
  Compare figure**: a school can be perfect on Admissions and still fail the Compare bar.
  The three Wells Fargo Cup rows are the exception. Leave them out of the Sports percentage
  too, since the ledger fills them and no school's site does.
- **Global Exposure, Learning Support and Faith & Spiritual Life are judged by their own skill's
  bar, not by the ~50% line.** Read "Step 5" of [`/learning-support`](../learning-support/SKILL.md)
  and of [`/faith-life`](../faith-life/SKILL.md), and *Build mode*, B5, of
  [`/global-exposure`](../global-exposure/SKILL.md) (its GO, thin is **unclear** here), and report **likely GO**, **likely NO-GO** or
  **unclear** beside the percentage. This sweep only predicts that verdict; the skill's own
  run decides it.
- **Score against the cards the existing schools actually have, not every card that
  exists.** §2 of the schema doc gives a `Schools` count per card key. A **core** key is one
  that about 5 in 6 of the schools that can hold the area have. Judge a candidate on those; a
  key only one or two hold (`the-arts :: courses`, `digital-arts`) is not a gap when a new
  school lacks it. Comparing like with like is what makes the number mean something —
  measuring against all possible cards understates every school, including the ones already
  shipped. **The denominator is the core-card count, not the full one**, so state it
  (`2/4 core cards`, not `2/6`) rather than leaving it ambiguous.
- **Any figure is an estimate and must be labelled** (`~`). They come from a scoped sweep;
  presenting them as precise is a number the user would reasonably act on. The area
  percentages especially: they rest on small denominators, where one found PDF can move an
  area 15 points.
- Say what each column counts, in one line under the table.
- Score **structured cards by whether their required fields are findable**, not
  whether the topic exists — a `Cost` card needs `prices`, `periods` and `rows`, and a
  school that publishes no aftercare prices cannot have one however good its program is.
- Split Compare rows into **found / confirmed-not-published / not-found**, per step 3.
- List **what is missing and why** for anything below the bar — "no published curriculum
  guide", "roster pages but no commit list", "tuition is behind an inquiry form". This is
  what makes the number actionable rather than just discouraging.
- Note any **notable asymmetry** — e.g. rich prose but no published numbers, which means a
  good school page and an N/A-filled Compare column.

**Then a comparison against the current roster**, so the user is comparing the candidate to
the real roster rather than to an abstract percentage. **Compute it — do not transcribe a
table from this document:**

```bash
npm run coverage:floor
```

That prints every shipped school's Compare fill rate and research-area count, then derives
the bar from the thinnest one. Run it every time; the roster and the Compare-row count both
grow, and a number pasted into this skill would quietly go stale. Add the candidate as one
more row of that table.

**Then the sources you found**, grouped by area with their URLs, so the user can spot-check
a figure they doubt.

#### The bar

Two gates, both calibrated to **the thinnest school the project has judged worth
shipping** — on 2026-12-27 that is Davidson Day, at 34/46 Compare rows (73%) and 10 of the
13 areas the script counts, with **no Summer Programs material at all**. That was an
acceptable outcome, so the floor is "at least as good as our thinnest shipped school," not
an invented round number. `npm run coverage:floor` recomputes it — **run it, do not
transcribe these numbers.** Both totals grow whenever an area or a Compare row ships; the
script reads the live data, this paragraph does not.

**The script also prints the Compare rows it does not count** ("Not counted"): Global
Exposure, Learning Support, Faith & Spiritual Life, Admissions and the three Wells Fargo Cup
rows. Many schools cannot hold them, or they are owed work for any new school. Never mark a
candidate down on the school-wide figure for lacking them, and never count that total by
hand from `DATA-SCHEMA.md`, which lists every row. Three **areas** are left out of the area
count as well (`FLOOR_EXCLUDED_AREAS`): Read Reviews, Faith & Spiritual Life and
Transportation & Carpool.

**Learning Support does count as an area**, although its own skill builds it after the school
ships (step 5c). So sweep it, and count it toward the candidate's area total when it is viable.
Skipping it would mark every candidate one area short. Say in the report that this area rests on a
follow-up. Global Exposure counts too, and the school's own plan builds it.

**The six Top 6 NC admit-rate rows exist only for NC high schools.** They come from the UNC
System dashboard, which covers NC schools alone, so an out-of-state candidate (Fort Mill,
SC, say) scores 0/6 on them by construction. Report that candidate's Compare fill against
the other 40 rows as well, and say so, rather than letting six structural zeros read as a
research gap.

- **Per area (include / omit / dig deeper):** **under ~50%, take the area to the step-5
  walk.** Judge the numerator on the core card keys (above) — missing a
  near-universal card is the signal, missing a rare one is not.

  **This is a trigger for a conversation, not a pass/fail gate — and it is deliberately
  NOT the school-wide 73%.** Three reasons, each of which bit an earlier draft of this
  skill:

  1. **73% is a rate over 46 Compare rows.** An area's denominator runs from 4 to about 25, so the two
     numbers are not the same kind of measurement and a shared threshold implies a
     precision that is not there.
  2. **The calibration school fails it.** Davidson Day — the shipped floor this whole bar
     is derived from — has **no Summer Programs material at all**, or 0%. A per-area gate
     at 73% rejects an area the project already ships without. Any per-area threshold must
     survive that test; run it against the roster before changing this number.
  3. **Coarse areas cannot express it.** Course Offerings quantizes to 0/25/50/75/100 —
     "73%" is unreachable, so the bar would silently behave as 75% there.

  So: ~50% is a rough line for *which areas are worth discussing*, and the discussion —
  with its dig-deeper option — is what actually decides. An area a hair under it that the
  user obviously wants is included without ceremony.
- **School-wide (go / no-go), K–12 SCHOOLS:** **≥34 of 46 Compare rows, and one area
  below what `coverage:floor` derives.** (A K–8 school is never gated on Compare rows — see
  the K–8 gate below.)
  The comparison is **inclusive** — exactly 34/46 passes, 33/46 (71%) does not. Count in
  **rows, not rounded percentages**: each row moves the figure ~2.2 points, so "73%" means
  "at least 34 of 46." Do not round to a neater number in either direction.

  **Do not confuse this 73% with an area percentage.** They measure different things and
  are not comparable: this one is Compare rows only, across the whole school, against a
  denominator of 46; an area percentage pools prose cards and structured-card fields too,
  against a denominator of 4 to about 25. A school can sit at 90% on most areas and still miss this
  bar, because published *numbers* are scarcer than published *prose* — that asymmetry is
  a finding worth reporting, not an inconsistency to reconcile. When both figures appear in
  one report, label them (`Compare rows: 34/46` vs `Sports area: ~83%`).

  On the area count, the stated bar is **one area below whatever the script derives from
  Davidson Day** — deliberately more permissive. Beyond High School Placement, which no
  K–12 school has, Davidson Day's two gaps are **Summer Programs** (it genuinely runs none —
  a confirmed absence) and **Admissions** (no section of its own yet). A candidate that is
  merely *unresearched* in one more area can still be worth adding. Tighten to match the
  script's derived figure exactly if the roster grows and the extra latitude stops being
  useful; the script reports both so the gap stays visible rather than silently forgotten.

  **NEVER TYPE THE AREA DENOMINATOR — read it from the script.** It moves every time a
  counted area ships (it was 8, and 13 by 2026-12-14), and a hardcoded figure in this skill
  went quietly wrong each time. Every area count quoted in a report must be re-read from
  `npm run coverage:floor`. The script prints the floor school and its `N/<total>`.

  Note that NO school can reach the raw total: a K–12 school has no High School Placement
  area and a K–8 school has no College Support, so `total − 1` is the real ceiling for
  both. Score against that.

#### ⚑ The K–8 gate — the Compare axis does not exist

**A K–8 school has ZERO Compare rows counted toward the floor, by design.** It is
excluded from the Compare page (`hasHighSchool: false` → `comparableSchools`) on every
topic but the five `COMPARE_K8_TOPICS`, and the floor script keeps it out of the reduction.
On those five it is a column and owes cells: its eleven `faith-*` cells if it holds Faith
& Spiritual Life (`check:faithrows`), every Summer Programs, After School and
Financial Aid & Tuition row it holds (plan `k8compare`, 2026-12-06), and its nineteen
`adm-*` Admissions cells (plan `admissionscompare`, 2026-12-08, `check:admrows`). Its four
high-school tuition rows and its high-school Admissions rows stay `null` and render "Ends
at grade 8", and it needs a `GRADE_BANDS` entry in `scripts/check_tuition_rows.mjs`. **List those cells in the `/plan` brief as work owed,
never as gate criteria.** Scoring a
K–8 candidate on "≥34 of 46 Compare rows" fails **every** K–8 school at step 1, including
the one already shipped. Never apply it.

For a K–8 candidate the gate is the **area axis alone**, at the same latitude the K–12
gate allows: **one area below what `coverage:floor` derives.**

**Read the denominator from the script, never from this page.** `npm run coverage:floor`
counts topics live, and that count moves whenever a counted area ships. The script prints each school's areas as
`N/<total>` and names the floor; a K–8 school appears in its "Excluded from the floor"
line with its own area count, because the script already knows a K–8 school's row count
is not a floor.

Note that a K–8 school can only ever reach `total − 1` areas, since College Support is
structurally absent — the same ceiling a K–12 school has against High School Placement.
Score it against that ceiling, not the raw total.

Two consequences worth stating in the report rather than leaving implicit:

- **The go/no-go rests on one axis instead of two**, so it is a weaker test than the K–12
  gate. Say so. The compensating evidence is the per-area walk in step 5, which for a K–8
  school matters more than usual.
- **High School Placement is the axis that decides.** It is the area a K–8 school has that
  no K–12 school does, and the one a parent choosing a K–8 school is actually buying. A
  candidate strong everywhere else but with no published placement record is a genuine
  no-go, however well it scores elsewhere — report it that way rather than averaging it
  into a passing total.

State the bar and the candidate's numbers against it. It is a default, not a rule — the
user overrides it in step 5, and a school that misses on one axis while being exceptional
on the other is exactly the case worth putting to them rather than auto-failing.

**One caveat to state whenever you report these numbers:** the roster's fill rates are the
result of research effort already spent, not a pure measure of what is publicly available.
Providence Day at 96% partly reflects how much work went into it. The bar is therefore
"could plausibly *reach* that level with a full research pass," not "scores this on a first
sweep" — a candidate near the line is a judgment call, not a failure. The one run where both
numbers were kept: SouthLake Christian was estimated at 37 rows and 11 areas, and shipped at 40
and 11. **The brief records the estimate,** so each new school adds a line to that record.

### 5. Ask whether to proceed — then walk the thin areas

Ask plainly: **proceed with adding this school, or not?** Do not assume a high percentage
means yes, and do not editorialize a low one into a no.

If they decline: stop. Report the URLs you found so the sweep is not wasted if they return
to it later. Write nothing.

If they proceed: **walk the research areas that came back under ~50%, one at a time**, in
schema order, along with any Global Exposure, Learning Support or Faith area marked *unclear* or
*likely NO-GO*. For each, give the percentage and the counts behind it, what is missing, and
what including it would actually look like on the page — then offer **three** options, not
two. One question per area, not a single bundled list, because the decisions are
independent and the reasoning differs per area.

> **After School — ~30%** (3 of 10: 2 of 4 core cards, 1 of 4 structured-card field sets,
> 0 of 2 Compare rows). The extended-day page names the program and its hours but publishes
> no prices, so the Cost Planner card can't be built and both aftercare Compare rows would
> be N/A. Including it gives a Coverage-map card and little else.
>
> **Dig deeper**, include as-is, or omit the area for this school?

**⚑ For a K–8 school, drop the Compare-row term from every one of these counts** — none
counts toward its gate, so "0 of 2 Compare rows" would read as a gap rather than as
work owed. Pool prose cards and structured-card field sets only, and say so once at the top
of the walk: *"Percentages below pool prose cards and structured-card fields; a K–8
school's Compare cells are listed in the brief, not scored."*

**"Dig deeper" is the important option, and it must be offered wherever it could plausibly
change the answer.** The step-3 sweep is deliberately shallow — roughly one pass per area —
so a low score conflates two very different findings: *the data is not published* and *one
quick pass did not find it*. Forcing include-or-omit on that ambiguity decides on bad
information. A deeper look resolves it while the decision is still cheap, and long before
`/implement` has committed to a branch.

When the user picks it, run a **focused deep research pass on that one area only**:

- Go past the school's own site — the state athletic association, `GreatSchools`/`Niche`/
  `Private School Review`, NCES, the school's Form 990, archived versions of pages
  (a tuition table pulled before an inquiry-form redesign still counts as published), local
  press, the diocese or association the school belongs to, and PDFs the site never links.
- **⚑ A SMALL SCHOOL'S REAL DATA IS OFTEN OFF ITS WEB PAGES ENTIRELY, and a
  sitemap-only sweep will wrongly fail it.** Trinity Episcopal has no `/arts`, `/clubs` or
  course-catalog page at all, yet publishes every one of those — its **school profile PDF**
  carried tuition, aid figures, athletics by season, the full clubs list and ~101 named
  high schools; **Google Docs** held every price (export with `/export?format=txt`);
  **Vimeo** held the production titles the arts pages never name; and its blog was only
  enumerable by id, because the index showed 11 of 51 posts and the tag filter returned
  zero. Before concluding an area is unpublished on a school this size, check for a profile
  PDF, linked Google Docs, a video channel, and whether the blog paginates.
- **Two traps that defeat an HTTP-status check**, also from that school: a "Page Not
  Published" stub returns **200** at 554 bytes, and an empty blog thread returns **200** at
  40 KB. **Check body size, not status** — a 404 there was a constant 1,231 bytes.
- **A versioned PDF 404s when the next edition ships.** Trinity's profile URL is dated by
  school year and the prior editions are gone. If a profile PDF is carrying an area, say so
  in the brief: `/implement` must capture its text into `source-material/` first, or the
  figures become uncitable.
- **For College Support on an NC school, the deep pass includes the `nc-admissions-data`
  skill** — the UNC-system dashboard publishes Applied/Admitted/Enrolled per high school ×
  campus regardless of what the school itself chooses to publish. It is well suited to this
  step: it converts a *not-found* into a **confirmed `null`**, which is exactly what a deep
  pass is for. Note it is UNC-system campuses only, so it complements a matriculation list
  rather than replacing one.
- **For Global Exposure, Learning Support and Faith & Spiritual Life, the deep pass stays on the
  school's own live pages.** The third-party and archived sources above do not count toward the
  decision for any of the three: use them only to find where a fact lives now. The likely places are
  the staff directory, the course catalog, the family handbook and the careers page. For Global
  Exposure they are the whole news board, each division's own page and the school calendar.
- **For Admissions, the deep pass is mostly the archive and the consortium.** A school's
  own calendar page is often the *only* place its dates appear, and it is rewritten each
  cycle — so an archived copy is what distinguishes "not published" from "published, then
  replaced." If the school belongs to a testing consortium (in Charlotte, **CAIS**), the
  consortium's own brochure independently publishes the notification dates and the
  per-grade instrument, and it corroborates or contradicts the school's page. Charlotte
  Country Day's brochure was recorded as unretrievable by one pass and retrieved by the
  next: the resource-manager URL **302-redirects** to a `resources.finalsite.net` PDF, and
  following the redirect plus `pdftotext -layout` yields the whole document.
- Score it again on the same basis as step 4 and **report the delta plainly** — "After
  School: ~30% → ~60%, i.e. 3 of 10 items to 6 of 10 (core cards 2/4 → 3/4, Compare rows
  0/2 → 2/2); found the 2025–26 rate sheet as a PDF the site never links."
- Then ask the same question again with the new number. Say what moved in **counts**, not
  just the percentage — on a 10-item denominator "30% → 60%" is three found items, and the
  user should be told that rather than left to infer a bigger change than occurred.

Two honesty rules on this, because the failure mode is talking yourself into a school:

- **A deep pass that finds nothing is a real and useful result.** Report the unchanged
  score without softening it. Confirming "not published" is worth the pass — it converts a
  *not-found* into a confirmed `null`, which is exactly the distinction `/implement` and
  `check:metrics` need. Say so, and carry that into the plan.
- **Do not re-run it twice on the same area** hoping for a better number. If a focused pass
  and the original sweep both come up short, the data is not there; a third look is
  motivated reasoning, not research. Say that plainly rather than offering another round.

Offer the same option at the **school-wide** level too, before a no-go: if the candidate
misses the ≥34/46 bar but the misses are concentrated in two or three areas, ask whether to
deep-dive those before declining the school outright. A school rejected on a shallow sweep
that would have cleared the bar on a real look is the most expensive possible outcome of
this skill — it is the one mistake that never gets discovered.

Areas meeting the bar are included without asking, and are **not** offered a deep pass —
that is `/implement`'s job, and doing it here would collapse the reconnaissance/research
split this skill exists to maintain.

**Omitting an area is a normal outcome, not a defeat** — Davidson Day ships with no Summer
Programs section at all. Present it that way rather than as a shortfall to be argued out
of, and note the precedent when it helps the user decide.

**Admissions needs one extra question the other areas do not: how many entry bands?**
The card is built around a band selector, and the bands are **per-school** — they mirror
that school's own documented process breaks, not a house standard. Providence Day breaks at
K→1 and 5→6 (`tkk` / `g15` / `g612`); Charlotte Country Day at K→1 and 4→5
(`jkk` / `g14` / `g512`). Settle the band count and boundaries during the walk, from the
school's published calendar, and write them into the plan — inheriting another school's
bands ships a card that is confidently wrong about which test a child sits.

Three traps, all of which produce plausible-looking wrong text and none of which any
checker can catch:

- **The cycle label is a school year, not the calendar year of the dates.** A "2027–28
  entry cycle" carries dates running Oct 2026 → Apr 2027, because you apply the year
  before you enrol. Do not "correct" them to match the label.
- **The school's own year label may disagree with its own dates.** Charlotte Country Day's
  page headers read "2026-27" over content the same page elsewhere calls "the 2027-28
  School Year", corroborated by the CAIS brochure. Verify the label against the dates
  themselves and record which one you trusted and why — then note it for the plan, because
  the next person to look will hit the same contradiction.
- **A test boundary need not fall on a band boundary.** Country Day's Grades 1–4 band
  contains *both* CAIS instruments: WPPSI-IV for Grade 1, WISC-V for rising Grades 2–4.
  Writing "Grades 1–4 take the WISC-V" is the natural sentence and it is false.

Also check whether the school publishes a **prospective**-family aid deadline distinct from
its **current**-family one — Country Day publishes both (Jan 15 and Nov 1), and using the
wrong one misinforms exactly the reader this area serves.

**Record every answer.** These decisions are the main thing this skill contributes to the
plan, and a fresh `/implement` window cannot re-derive them.

### 5b. Ask which Welcome Video the school's page should use

**Only once the user has decided to proceed** (step 5) — never before. Assessing a school
we may not add, then asking a parent-facing question about it, wastes the user's time; the
viability call comes first. So this question comes after "yes, add it," in the same flow as
the thin-area walk. (User-set, 2026-08-16 — moved here from step 1.)

**Look for one first, so the user can just say yes.** Check the home, About, admissions and
athletics pages for a YouTube or Vimeo embed **and for a video file playing on the page itself**
(`document.querySelectorAll('video, video source')`). On the SouthLake run only YouTube and
Vimeo were checked, the user was told there was nothing, and the school's own homepage video
was the one they picked.

Then ask, **in one message with the other two questions that only the user can answer**, so a
long build does not stop for them later:

> 1. Which **Welcome Video** do you want on this school's page? I found <what you found>. You can
>    also paste a link, or say "none" and the page won't show that section.
> 2. What is the link to the school's **news page**? (Latest News needs it. It can wait.)
> 3. Should I stop after the plan, or **run everything**: this page and each follow-up section
>    in step 5c? (step 5d)

Rules for this question:

- **It is asked every run**, once the school is a go — not left for `/implement` to
  discover. The six original schools all carry one, and Covenant Day initially shipped
  without because nobody asked.
- **"None" is a fine answer.** `welcomeVideoUrl` is optional on the `Brand` type; a school
  without one hides the Welcome Video section and its TOC entries entirely (the standing
  absence-not-emptiness rule). Record the explicit "none" so `/implement` doesn't treat
  the gap as an oversight.
- **Normalize to the embed form.** `brands.ts` requires an **embed** URL, not a watch or
  share link — convert whatever the user pastes and confirm the video ID back to them:
  - YouTube → `https://www.youtube.com/embed/<id>`
  - **Vimeo → `https://player.vimeo.com/video/<id>`**
  - **A video file on the school's own site** → the direct `.mp4` address, unchanged.
- **ALL THREE WORK, with no component change.** `WelcomeVideo` puts a YouTube or Vimeo URL in a
  frame and an `.mp4` in a player that waits for the play button, so none of them needs
  anything built. **Nothing plays by itself** (user, 2026-12-27). Do not flag the video as a UX
  gate or a blocker: the first Vimeo school (Trinity Episcopal) was wrongly flagged as needing
  component work in its brief, and the real cost was a data entry. **Do check the video is embeddable**: Vimeo's API reports
  `embed_privacy`, and a video set to `whitelist` will render a blank frame on the live
  site rather than failing loudly.
- **For an `.mp4`, three more checks.** Look through the footage for a readable student name. Ask
  the user whether anyone speaks in it, because the caption says "in the school's own words". And
  tell them it streams from the school's server, so it goes blank if the school replaces the file.
  The prerender blocks only `resources.finalsite.net/videos/` (`scripts/prerender.mjs`): a file on
  another host needs its own line there, or the build waits on the video and times out.
- **Carry it into the `/plan` brief** (step 6), where it lands in the plan's `brands.ts`
  step so `/implement` wires `welcomeVideoUrl` alongside the color and initials.

### 5c. List the sections their own skills add

Some sections and cards are not built by the new school's own plan. Each has a skill with its
own research method and its own go / no-go, and **each of those skills stops on a school that
is not in the app yet**. So they run **after the new school's PR is merged**, one plan each.
Tell the user which ones look worth running, from what the sweep saw:

| Section or card | Run after the school ships | List it when |
|---|---|---|
| Latest News | [`/add-school-news`](../add-school-news/SKILL.md) | always. It needs the news page URL from the user (step 5b; never work it out yourself). The user also deploys the news Worker with their own Cloudflare token, **before** the site is deployed. Some schools publish athletics news only: ask whether to use it |
| Learning Support & Student Services | [`/learning-support`](../learning-support/SKILL.md) | the area was scored likely GO, or unclear and the user kept it |
| Faith & Spiritual Life | [`/faith-life`](../faith-life/SKILL.md) | the school is faith-based and the area was scored likely GO, or unclear and kept |
| Transportation & Carpool | [`/transportation-and-carpool`](../transportation-and-carpool/SKILL.md) | the school's site mentions buses, a carpool line or student parking |
| Wells Fargo Cup card (Sports) | [`/wells-fargo-cup`](../wells-fargo-cup/SKILL.md) | an NC high school in the NCISAA or NCHSAA. Never a K–8 school |
| Summer Schedule Builder card | [`/summer-schedule-builder`](../summer-schedule-builder/SKILL.md) | you have **seen camp prices** on the school's live pages, for its full summer slate with sessions. If not, say so and leave it for when next summer is posted. The Camp Catalog and Cost Planner come first, in the new school's own plan |

Three sections are **not** on this list, because the new school's own plan builds them: School
at a Glance, Read Reviews (step 6) and, when the area is in, Global Exposure (the next table).

Do not run any of these before the school's PR is merged, and do not add them to the new
school's plan as build steps. They go in the brief as a list, so the plan can hand it back when
the school ships.

**An area with its own skill is researched that skill's way, always** (user, 2026-12-27: more
areas will get a skill, and this one should use them). For the areas the new school's own plan
builds, `/implement` follows these instead of improvising:

| Built in the school's own plan | Follow |
|---|---|
| School at a Glance | [`/school-at-a-glance`](../school-at-a-glance/SKILL.md) |
| Course Offerings | [`/course-offerings`](../course-offerings/SKILL.md), *Build mode*, B1 to B7: the levels, where each is published, the six checks before "not published", the count rule and the go / no-go per level |
| Global Exposure, when the area is in (scored likely GO, or kept by the user in step 5) | [`/global-exposure`](../global-exposure/SKILL.md), *Build mode*, B1 to B6: its two research passes, its card standard and its go / no-go. Then B7's record, its `sources.md` entry and its wiring list. It reads the school's site itself; there is no PDF to wait for |
| Admissions | [`/admissions-refresh`](../admissions-refresh/SKILL.md), *Build mode*, B1 to B6: its bar, its research and its re-verification |
| Summer Programs | [`/summer-refresh`](../summer-refresh/SKILL.md), *Build mode*, B2 to B6: its go / no-go, its transcription and which cards the prices allow |
| The College Pipeline card (Sports) | [`/athlete-commits`](../athlete-commits/SKILL.md), its roster and source order. It needs Chrome. Add the school's website pages and official Instagram accounts to its `signing-sources.md` |
| The UNC-system admit-rate card (College Support) | [`nc-admissions-data`](../nc-admissions-data/SKILL.md) |

A skill's "stop if the school is not in the app" rule does not block this: here its **method** is
used, inside the school's plan, and its `/plan` handoff is skipped. Its limits on sources, names
and approvals all still apply.

**These two tables can be behind, so look every run.** List `.claude/skills/` and read the
description of any skill about a research area that neither table names. If it can add that area
to a school, use it, and tell the user a row is missing here.

A new skill that adds or builds a section or card gets a row in one of the two tables in the same
PR, **a refresh skill included if it can also build**. A refresh skill that can build says "build
mode" or "add mode" in its own file. `npm run check:addschool` fails until this file names it, and
does not accept "it only refreshes" for a skill that says so.

### 5d. Offer the full run

The user may want the page and every follow-up section built in one go, without a stop between
them (first asked for on 2026-12-27, for SouthLake Christian). Offer it as question 3 of step 5b.
**The default is no:** without a clear yes, stop at the `/implement` handoff as usual.

On a yes, read [`full-run.md`](full-run.md) before going on. It holds what the user must agree to,
what always waits for them, the order, how to report, and what went wrong the first time. Two
limits never move: **no deploy and no UX change without the user**, and **the yes covers this
school only**.

### 6. Hand off to /plan

Invoke the **`plan` skill** and let it run its normal flow. Do not write the plan document
yourself — `/plan` owns the template, the index row, and the `/implement` handoff, and
duplicating that here means two copies to keep in sync.

Pass it a fully-formed brief so it does not re-ask what this skill already established.
The name defaults to `add-<school-slug>` unless the user wants another; offer that so
`/plan` need not re-ask.

The brief must carry, explicitly:

- **The school** — full name, city/state, slug, official site.
- **The Welcome Video decision from step 5b** — the normalized embed URL, or the user's
  explicit "none". Either way it is a decision already made; the plan's `brands.ts` step
  records it so `/implement` wires (or deliberately omits) `welcomeVideoUrl`.
- **The coverage table**, verbatim, and the sweep's overall figure.
- **Which research areas are in and which are out**, per step 5, with the user's reasoning
  and each area's coverage percentage. Flag these as *decisions already made* so `/plan`
  records them rather than re-litigating.
- **Any area that got a step-5 deep pass, and what it changed** — the before/after
  percentage, what the deeper look found, and where. If a deep pass found **nothing**, say
  so explicitly: that is a confirmed "not published", it tells `/implement` to write
  deliberate `null`s rather than go hunting, and without it a fresh window will burn a
  research pass rediscovering the same absence.
- **If Admissions is included: the entry bands**, as keys, labels and boundaries, plus the
  cycle label and how you resolved any disagreement between it and the dates. Bands are
  per-school and a fresh window cannot re-derive them; without this the plan inherits
  another school's boundaries. Flag any test-instrument split that does **not** fall on a
  band boundary, since that is the sentence most likely to be written wrongly.
- **⚑ If the school ENDS AT GRADE 8, say so in the first line of the brief**, and carry
  these four with it. A fresh `/plan` window has no memory of this sweep, and each of these
  costs a wrong turn if it has to be rediscovered:
  1. **It is the K–8 shape** — point at §7 of `DATA-SCHEMA.md` rather than restating it.
  2. **No College Support area.** Not a thin version: absent. **Compare cells only on the
     `COMPARE_K8_TOPICS` it holds** (plan `k8compare`): fill every Summer Programs, After
     School and Financial Aid & Tuition row in `metricValues.ts` (its four high-school
     tuition rows stay `null` and render "Ends at grade 8"), add its `GRADE_BANDS` entry in
     `scripts/check_tuition_rows.mjs`, its nineteen `adm-*` Admissions cells, and the eleven
     `faith-*` cells if it holds Faith. None of it counts toward the floor; no other topic
     gets a cell. **Global Exposure gets none even when the school has the area**, and
     `npm run check:travelrows` fails if one is added. With no cell, the Start Here wizard
     says "Not in our travel research yet" about a K–8 school that has the area: put that
     to the user in the brief (`/global-exposure`, B7).
  3. **No college card, ever**, even if the school publishes a strong college list. The
     rule is settled (§7) and a plan that re-raises it wastes a review cycle.
  4. **Sports ships 2–3 cards**, and `record` needs its own judgment — the `TitleResult`
     vocabulary is NCISAA state titles, so a middle-school conference championship cannot
     be expressed in it without printing a false claim in ten locales.
- **Its nineteen Admissions Compare cells are owed work** (plan `admissionscompare`,
  2026-12-08) for any school with grades 9–12, whether or not it gets an Admissions area, and
  for a K–8 school only if it gets the Admissions area (a K–8 school without one is never a
  column on Admissions, so it owes none):
  deadline and decision for TK/JK, K, 6th and 9th grade, application fee, testing fee,
  deposit, the four tests, visit, interview, recommendations and priority, each from the
  school's own live pages with a "What the school says" tooltip. A school with no Admissions
  area records them in `source-material/admissions/_compare/<School> - Admissions - Compare
  Row Research.md` (never ingested), and the `/plan` brief says so; `npm run check:admrows`
  fails the build until all nineteen exist. A grade it does not teach is `null`, never
  typed (`hasTk: false` in `brands.ts` if its youngest grade is kindergarten). Never a gate
  criterion: the rows are out of the floor.
- **If Global Exposure is in, its six `travel-*` Compare cells are owed work** for a school with
  grades 9–12, each with a tooltip. `npm run check:travelrows` fails the build until all six match the
  school's trips. A K–8 school owes none. Never a gate criterion: the rows are out of the floor.
- **The skill to follow for each area this plan builds** (step 5c, second table), named on that
  area's research step. A fresh window will not know the skill exists.
- **The follow-up sections from step 5c**, in the order to run them, each with its command and
  the URLs the sweep found for it. Ask `/plan` to record them under a *Follow-up sections*
  heading that says they are **not** steps of this plan, and to have `/implement` print the
  list when the school's PR is merged. Without that heading a fresh window either builds
  them early or forgets them.
- **Its NEW flag.** `/implement` adds one `{ kind: 'school', … }` entry to `NEW_CONTENT` in
  `src/data/newContent.ts`, dated the UTC date of the merge. It puts the "New school" tab on
  the home page card. Areas that arrive with the school need no entry of their own. Each follow-up
  section adds its own `area` or `card` entry later. `npm run check:newcontent` suggests a
  missing school or area entry but never fails on one, and never suggests a card entry.
- **Every source URL found**, per area. This is the plan's head start.
- **Every fact the school states two ways**, with both figures and both URLs. SouthLake's sweep
  met three (student–teacher ratio, campus acres, bus fare). We do not pick one: the plan sends
  each to an Ask the School card, or prints the more specific page with its date.
- **How to reach the school's site:** whether a scripted fetch is refused, how fast it can be
  read, and where its PDFs sit. SouthLake's answered about 80 quick requests with a 429.
- **Its three Read Reviews links** (GreatSchools, Niche, SchoolDigger), as leads. Every
  school gets the Read Reviews area, which is not part of the coverage floor. The plan must
  have `/implement` confirm each link's school name and city (same-name schools elsewhere
  are the trap): Niche and SchoolDigger **in a browser**, since both refuse scripted fetches,
  and GreatSchools by fetch, since the browser extension blocks it. Then it must record them in `source-material/read-reviews/<school>/` and add them to
  `REVIEW_LINKS` in `src/data/reviewSites.ts`, with each box's subheading in
  `REVIEW_AUDIENCE` (who wrote its reviews, counted from the site's reviewer labels and
  recorded as `<site>: <audience>`). A link that cannot be confirmed is left out.
  See "Review links" in §5 of `DATA-SCHEMA.md`.
- **Its Start Here wizard facts** (plan `startherewizard`, 2026-12-29). The wizard at `/start/`
  lists every school in the app, and `tsc -b` or `npm run check:wizard` fails the build until
  the new school has all of these. The rules are under *Start Here wizard* in §5 of
  `DATA-SCHEMA.md`:
  - `area` (south, central, north or west) and `gradeSpan` in `src/data/brands.ts`;
  - `numbers` in its School at a Glance file: total students and students per teacher, with
    `ratioOf` when the school counts all faculty or instructors;
  - `serves` on its TK, kindergarten and (when Lower School ends at grade 4) grade 5 tuition
    bands, `halfDay` on a half-day program, and `onlyFor` on a price that only some families pay;
  - a row in `src/data/startDetails.ts`: after-school hours for each age group and an
    earlier Friday close; whether aid starts only at kindergarten, the aid share is of families,
    the college list is where graduates enrolled, or the only camp list is from a past summer;
    and a bus known only from the school's fee list;
  - a row in `src/data/courseSubjects.ts`: the different subjects its Lower, Middle and Upper
    School course lists cover, each citing a course row by exact title (`null` for a division it
    does not teach or lists no subjects for);
  - a STEM row in `src/data/stemPrograms.ts`, counted from a record the plan writes at
    `source-material/student-clubs/_stem/<slug>.md`: a robotics team, its STEM clubs, and its
    AP, IB and college-level science, math and computer science courses. The school's own live
    pages only. **Robotics and contest pages often name students: record none.**

  Not part of the coverage bar. A fact the school does not publish is "not found", never "none".
- **Its School at a Glance section** (`school-at-a-glance` in §1 of `DATA-SCHEMA.md`; built
  2026-12-14 with Charlotte Country Day first, plan `addschoolglanceccd`). **Every new school
  gets the section, K–8 included,** and the area counts toward the area floor. Score it in the coverage table like any area, then tell `/plan` that
  `/implement` researches and builds it with
  [`/school-at-a-glance`](../school-at-a-glance/SKILL.md)'s method:
  - read the school's site in Claude in Chrome;
  - record every basic fact the school publishes, never just the design's cells (the user's
    standing approval, 2026-12-14);
  - show NOT STATED chips for gaps;
  - apply that skill's GO bar;
  - draw any new card shape in the design project first;
  - regenerate `DATA-SCHEMA.md`.

  Whether the area counts toward the floor is whatever its first build decided; read
  `FLOOR_EXCLUDED_AREAS` in `scripts/coverage_floor.mjs`, never this line.

Then make sure the plan `/plan` writes carries these, since they are the parts a fresh
implementing window would otherwise get wrong:

- **Deep research is `/implement`'s job.** The sweep was reconnaissance. Phase 1 begins
  with a full research pass per included area, starting from the URLs in the plan.
- **Everything found is persisted first**, under the data-provenance standard — to
  `source-material/<topic>/<school-slug>/<School> - <Topic> - <Subtopic>.md`, with a
  provenance header, source URLs, and the record-level detail behind every figure. Then
  ingested via the **`ingest-source-material` skill**, which regenerates the notes,
  `src/data/schools.json` and `src/content/`. Nothing goes into the app that is not
  traceable to one of those files.
- **Omitted areas are omitted by having no data, not by code.** Verified: `topicsForSchool()`
  (`src/lib/manifest.ts`) keeps only topics with a document for that school, and
  `SchoolDetail.tsx` renders only those. A topic with no `source-material/` folder is absent from the page
  entirely — Davidson Day's missing Summer Programs is the live precedent. **No conditional belongs in a component.** Same for a structured
  card: leave the optional field off `src/data/<dir>/<slug>.ts` and it does not render.
- **Sparse is worse than absent.** Better to omit a card than ship one padded with
  "not published". Where a real gap must be shown, the topic's existing flag types
  (`gap`, `verify`, `estimate`) are how — they exist for this.
- **Financial Aid & Tuition renders the In-Depth Report, not a card per heading.**
  (User-set, 2026-08-18, from the Charlotte Catholic review.) Cards in this area come from
  the `##` headings of the school's research file, so a thorough file sprouts a card for
  every section — Charlotte Catholic first shipped **nine**, including bare `Source URLs`,
  `Provenance` and `Confirmed structural nulls` cards. **The target is the structured
  report plus at most one or two genuinely additive cards** (a fee table, a tuition
  history); five schools already ship the report alone. Keep scaffolding, warnings,
  gap inventories and duplicate tuition tables as `###` under the intro — they belong in
  the report's own `boxes` and `NOT PUBLISHED` blocks, not beside it. Nothing is deleted by
  demoting a heading: the research still ships in the committed file and still renders
  inside the intro card. See the ingest skill's "What the Financial Aid area should RENDER"
  for the mechanism and the two schools currently in violation.
- **Build each card to the FULLEST existing school's structure, not the most-recent add's.**
  A new school's per-school data files should mirror the richest, most complete example for
  each area — Providence Day, Charlotte Latin and Cannon are the deep ones (~96% Compare
  fill) — populating every optional field, stat tile, season/ledger/funnel/roster row and
  sub-card the candidate has real data for. The instinct is to copy the school added *last*
  because it is the freshest example, but the last add may be a **thin** school, and copying
  its depth silently caps the new school below what its data supports. Use the recent add as
  a **mechanical** reference only (where a file lives, how the `PROGRAMS` import is wired) —
  never as the content model. A field is dropped **only** where the data is genuinely
  unpublished (then the absence-not-emptiness rule above applies), never because a thinner
  school happened to leave it off. The plan's brief must say this explicitly, and its Phase-1
  browser check should compare the new page side-by-side with a data-rich school to confirm
  the rich areas reached full depth. (User-set, 2026-08-16, after a plan defaulted to
  mirroring Covenant Day — then a 56%-fill school — throughout.)
- **Every structured-card module needs a hand-added import.** Nothing auto-discovers
  `src/data/sportsPrograms/<slug>.ts` — the `PROGRAMS` map in each topic root is a static
  `Record` of explicit imports. The roots a new school's own plan can touch are
  `sportsProgram.ts`, `artsProgram.ts`, `clubsProgram.ts`, `collegeSupport.ts`,
  `highSchoolPlacement.ts`, `afterSchool.ts`, `summerPrograms.ts`, `admissionsPrograms.ts`
  and `schoolGlance.ts`. **Adding the per-school file without wiring the import is a silent
  no-op** — the school renders without its cards, and no check catches it. Only needed for
  topics where structured cards are in scope.
- **The hand-maintained layers the ingest never writes**, each an explicit step:
  `src/lib/metrics.ts` (map every new subtopic phrasing onto an **existing** key — an
  unmatched subtopic silently becomes a new card, which is an unapproved UX change),
  `src/data/metricValues.ts` (a value or a deliberate `null` for the new school on **every**
  Compare row — a missing key is an oversight, and `npm run check:metrics` tells them
  apart), `src/data/financialAidReports.ts`, `src/data/clubClusters.ts`,
  `src/data/courseOfferings.ts` (`OFFERINGS`), `src/data/clubCatalog.ts` (`CATALOG`),
  `src/data/reviewSites.ts` (`SCHOOL_MAPS` as well as the links), `src/data/collegeMemberships.ts`
  (an HBCU or Power Four college no earlier list named), `CUP_HIGH_SCHOOLS` in
  `src/data/wellsFargoCup.ts` (a school that gets a page **loses** its row),
  `src/data/artsMatrix.ts` and the Compare alias tables (the "Rule for a new school" under
  *Computed Compare groups* in §4; `check:matrices` fails without them), the school's
  `GRADE_BANDS` entry in `scripts/check_tuition_rows.mjs`, and `SCHOOL_NAMES` in the ingest
  script's `build_docs.py`.
- **College homepage links come from one file too, `src/data/collegeUrls.ts`** (§5). A
  college with no row there renders as plain text, so add a row for each new college name on
  the acceptance list, spelled the way the list spells it, and the same row in its companion
  record. Never guess a URL.
- **College rank labels come from ONE master file — the acceptance list carries no ranks.**
  Each college in `outcomes.colleges` (`src/data/collegeSupportPrograms/<slug>.ts`) is just
  `{ name, cats }`. Its US News rank renders from the single-source master
  **`src/data/collegeRankings.ts`** (`COLLEGE_RANKINGS` + `rankLabelFor(name)`) at render
  time, so a rank lives in exactly one place and every school reflects it. The rule is
  **inclusive**: any college holding a U.S. News National *or* National-Liberal-Arts rank —
  at ANY rank or published band (`#80`, `#250`, `#395-434`), not just the top-75 buckets —
  shows its label, and it is independent of the `cats` buckets (`nu75`/`lac75` stay genuinely
  top-75 and drive only the filter chips). Only these get **no** label, being genuinely
  unranked in the two national lists: U.S. News **Regional** Universities/Colleges,
  community/technical colleges, specialty art/music/design schools, seminaries, and
  **foreign** universities (Best Global does not count). (User-set, 2026-08-16: inclusive
  rule after Drexel #80 / DePaul #169 shipped unlabeled; single-source master after ranks
  had drifted across spellings — GW #59, Sewanee #45, four "The University of…" schools.)

  **A new school gets its labels for FREE if its colleges are already in the master — this
  is the efficiency, and it's automatic.** Because the label resolves by name at render, a
  new school's acceptance list needs **no rank work at all** for any college already in
  `collegeRankings.ts` (the ~416 institutions the roster already cites — most of any new
  list). You only touch ranks for colleges the master lacks: research each *unseen*
  institution's rank once, in the edition `collegeRankings.ts` names in its header, and **add ONE row to `collegeRankings.ts`** (and its source
  to the human-readable companion `source-material/college-support/_shared/US News 2027 -
  Rank Labels.md`), after which it is reused everywhere forever. Never re-type a rank that exists,
  and never edit rank labels into the per-school list file — that field no longer exists.
  Matching is by institution across spellings (the normalizer folds `The`, punctuation,
  `University`/`College`; `University of California–Irvine` == `UC (Irvine)`), so add a new
  college under one clean canonical name.

  **Sourcing channel — usnews.com FIRST, Yahoo as the documented fallback (user-set,
  2026-08-18).** Always try **usnews.com directly** for a rank. If it blocks or times out
  **five times in a single school's research pass**, stop retrying it and use **Yahoo
  search** for the remainder of that pass:
  `https://search.yahoo.com/search?p=<school>+us+news+<edition>+ranked`, which surfaces the
  verbatim "In the <edition> edition of Best Colleges, <school> is ranked No. #N in <category>"
  line. Record **which channel** confirmed each figure in the companion doc. Note that
  usnews.com has been observed hard-blocking this environment outright — it completes the
  TLS handshake and then never returns a body, so `curl` reports `http=000` and WebFetch
  times out; when that is the behaviour, the five-strike threshold is reached immediately
  and the whole pass runs on Yahoo. Never add a row without the verbatim figure for that edition, and
  never guess or use a prior-year number. `npm run check:ranks` (chained into `npm run build`)
  verifies every ranked-bucket college resolves in the master and that the master agrees
  with the companion doc — but it does **not** catch a label missing on a `cats: []` college,
  so labeling a ranked non-bucketed college is a research obligation, not something the check
  flags for you.
- **`src/data/brands.ts` degrades gracefully** — `brandFor()` falls back to slate
  `#5b6472` plus initials derived from the name. So a missing entry is not
  a breakage, but the school ships with a generic slate badge (the app shows no school logos at all;
  see CLAUDE.md). Add color + initials
  deliberately; do not let the fallback ship by omission. The same entry carries the
  **`welcomeVideoUrl` from step 5b** (embed form) — or omits it per the user's explicit
  "none".
- **`SCHOOL_SECTION_ORDER`** (`src/pages/SchoolDetail.tsx`) is an optional per-school
  card-order override, `?.`-guarded. Unlisted schools use the shared order — fine to skip.
- **The podcast-episode table** in `src/data/podcastEpisodes.ts` is per school × topic; a
  new school has no episodes, and that is fine — do not invent entries.
  `check:podcast` validates one-directionally and passes silently on a school with none.
- **SEO generates from `schools.json`, and `check:seo` gates the build.** Watch its
  `MIN_BYTES = 20_000` floor (`scripts/check_seo.mjs`): **a thin new school can plausibly
  pre-render under 20 KB and fail the build**, which is a real possible outcome here, not a
  hypothetical. It also requires a meta description ≥70 chars and the school name present in
  the markup.
- **Regenerate the schema doc** — `npm run schema`. `check:schema` **is** chained into
  `npm run build` and **will** fail until you do, since a new school changes the schools
  table and the coverage matrix.
- **Phasing.** A new school adds research prose, so it is **two-phase**: English first,
  then the overlay layer for every locale in `PROSE_TRANSLATED`, with the user's review in
  between. `/plan` decides and writes this; make sure its brief says the school brings new
  prose so it does not mistake this for a data-only change.
- **⚠️ The translation scripts keep a hand-typed school list, and will SILENTLY SKIP a new
  school.** This is the highest-risk step in the whole plan, because the failure mode is
  not a red check — it is a clean run that never looked. Two files must gain the new school
  **before Phase 2 runs**, or its prose is never extracted and every locale reads as
  complete:

  | File | What to add |
  |---|---|
  | `scripts/i18n_topics.mjs` | the slug in `SLUGS` **and** its export name in `EXPORTS`. The extractor and the translation checks all import from here; never re-declare either list in another script |
  | `scripts/i18n_fields.mjs` | the per-slug paths: `values.<slug>`, `subs.<slug>` and `tileBasis.<slug>` as prose, `quals.<slug>.kind` and, for a high school, `scores.<slug>.median` / `.mean` / `.mid50` as skips. Copy an existing school's lines |

  Treat a 100% coverage report on the new school as **suspect until you confirm its slug is
  in both files**. Verify by checking that the new school's strings actually appear in the
  extracted work files, not by trusting a green run.

  **A data-rich school surfaces NEW field paths the extractor cannot classify — expect
  a round of `i18n_fields.mjs` edits, and one specific trap.** `i18n_extract.mjs` reports
  any field path that is neither in `PROSE_KEYS` nor `SKIP_KEYS` as *unclassified* and
  excludes it — so a school that populates a card field no prior school used (Covenant Day
  hit `compareAs`, `questionsTitle`, and the transcript-card `meritTitle`/`depthTitle`/
  `trustTitle`) needs each decided: enum/code → skip, per-school heading → prose. **The
  trap is the opposite direction:** a per-school entry that sets a *lifted chrome heading*
  (`rosterTitle`, `checklistTitle`, `adjacentTitle`, … — the `xTitle`-style fields whose
  translated fallback lives in `sections.*` of the locale catalogs) **pins that heading to
  English in all ten locales**. Covenant Day shipped seven of these; they had to be deleted
  from the data so the translated fallback wins. Rule of thumb: if a heading is the same
  for every school, it is chrome — leave it *off* the data file. Keep an `xTitle` only when
  the heading genuinely varies per school. See the "App-layer checklist" in the
  `ingest-source-material` skill for the same rule stated for ingest.

  **`check:live` and `check:runtime` are both build gates, and both must pass.** `check:live`
  passes on `main`, so a failure on the branch is a real one: English in `src/data` changed
  after it was extracted, or a new topic is not wired. **One failure is expected in Phase 1:** a
  Compare row note that names schools has to name the new one, and stays red until Phase 2
  translates it. List those notes in the plan. Neither check notices a school missing
  from `SLUGS`, which is why the step above comes first.
- **The UX gate.** Adding a school needs **no** UX approval — per §6 of the schema doc it
  is automatic everywhere. But if the sweep found material that fits **no existing card**,
  that is a new card and needs the user's approval *before* `/implement` runs. Surface it
  now, not as a step for a fresh window to discover.
- **A browser check on the new school's page**, in Phase 1 — this repo's standing lesson is
  that every defect surviving the automated checks was render-layer. Confirm the included
  areas render, **the omitted ones are absent rather than empty**, the Compare column shows
  values and N/A where expected, and the school's badge is not a fallback slate square
  unless that was intended. `npm run check:seo` for the pre-render, watching the 20 KB
  floor.

- **The design project is re-captured once the school ships**, and it is more than *Home*: every
  Compare page that shows all the schools gains a column, and the school pages gain a name in the
  More Schools row. `.claude/docs/design-sync.md` has the commands.

Let `/plan` close with its own `/implement <name>` handoff. Do not add a second one.

## What this skill does not do

- It does not write `source-material/` files. `/implement` does, from real research.
- It does not implement, branch, or commit. In a full run (step 5d) the session goes on through
  `/implement` and the section skills, each under its own rules.
- It does not deploy, in any run.
- It does not decide the school is worth adding. It makes that decision cheap and informed,
  and the user makes it.
