# CharlottePrivateSchoolConversations

A React + TypeScript app (built with Vite) for organizing research on Charlotte-area
private (K–12) schools.

_Placeholder description — more detail to be added as the project develops._

## Working folders

- `.claude/docs/` — reference material and notes (e.g. markdown converted from source files),
  including the generated [`DATA-SCHEMA.md`](.claude/docs/DATA-SCHEMA.md) catalog of every
  level of school data the app presents (see the data-schema standard below)
- `.claude/skills/` — reusable skills
- `.claude/commands/` — slash commands
- [`.claude/SKILLS.md`](.claude/SKILLS.md) — the **living index** of every custom skill and
  command: what each does, when to use it, and what it refuses to do. **It is updated in the
  same PR as the change it describes.** Creating, renaming, materially changing or retiring a
  skill or command means editing this file in that same PR — a register that is only
  sometimes current is worse than none, because it gets trusted. Retired skills move to its
  Retired section rather than being deleted. **The same change also updates the Skills Guide
  artifact** (user, 2026-12-03, standing rule): the user reads the skills through
  <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>, whose source is committed at
  [`.claude/docs/skills-guide.html`](.claude/docs/skills-guide.html). Edit that file, republish
  it to that URL through the Claude artifacts connector, and commit it in the same PR. The procedure is in
  `SKILLS.md` under *Maintaining this index*.
- `.claude/plans/` — implementation plans (one `.md` per feature) plus `INDEX.md`
- `source-material/` — raw reference files. Bulky/original files (PDFs, spreadsheets) are
  read locally and stay **gitignored**; text-based data files (`.md`) ARE committed (see
  the data-provenance standard below).

## Planning workflow — `/plan` and `/implement`

Non-trivial features and changes are planned before they are built, in two separate
context windows.

**`/plan`** researches the change and writes `.claude/plans/<name>.md`, then registers it
in `.claude/plans/INDEX.md` as *Not implemented*. It asks what to plan and whether you
want a single-word name — that name is the filename and the `/implement` argument, and
declining is a normal choice that defaults to the branch name. It closes by giving you the
exact `/implement <name>` command to run in a new window. **`/plan` never edits app
code**; its only outputs are the plan document and the index row.

**`/implement`** executes a plan. Given a name it reads that plan; given none it lists the
unimplemented ones from the index and asks. It branches, builds the steps, runs the plan's
verification, opens a PR, and flips the index row to *Implemented* with the PR link.

The split is the point: the implementing window has **no memory of the planning
conversation**, so anything decided while planning and not written into the document is
lost. That is the bar a plan is written to.

**Every implementation gets an adversarial review at the end of Phase 1.** `/implement`
spawns a fresh agent to try to prove the work wrong. `/implement` then checks the findings
itself and asks you which to fix. A second pass checks those fixes and asks again, a third
pass does the same for the second pass's fixes (user, 2026-12-07), and a fourth for the third
pass's fixes and any change made after pass 3 (never a fifth; user, 2026-12-15). Phase 2 is
not reviewed. A plan never needs to list this step.

**Every plan that touches user-facing text is built English-first, in two phases.**
`/implement` builds the feature in English, commits it to the branch, and **stops** — then
translates to every other locale only once the user has reviewed the English and confirmed
the wording. Both phases land in one PR; between them the plan sits at `English shipped`.

This is standing behaviour, not something the user asks for per plan, and `/plan` is
required to write the phase split into the document rather than leave it implied. The
reason is that wording settles only once it is seen rendered, and propagating it to eight
locales beforehand multiplies every revision by eight — into languages nobody here reads.
Plans adding no user-facing text (refactors, build config, data corrections re-using
existing strings) are single-phase and say so.

Get the layer right in Phase 2: UI chrome means the `src/locales/*.json` catalogs in
`TRANSLATED`; research prose means the overlay layer in `PROSE_TRANSLATED`. They are
different lists and different mechanisms — see the i18n standard below.

**Data these commands download is captured like any other research.** If `/plan` or
`/implement` fetches school data while working, it goes into
`source-material/<topic>/<school>/*.md` with its sources and through the
`ingest-source-material` skill — the existing pipeline, unchanged. `/plan` saves what it
fetched and leaves it uningested for `/implement` to run on a branch.

Two more rules that outlive any single plan:

- **Plans are kept after implementation**, updated with the PR and an
  `## Implementation notes` section when the build deviated from the plan. They are the
  record of what shipped and why. Dropped plans are marked `abandoned`, not deleted.
- **The standing gates still apply inside a plan.** A plan that adds a card or section
  needs the UX approval below *before* `/implement` runs, not as a step within it — and
  `/plan` is required to surface that at planning time rather than leave a fresh window to
  discover it at step 1.

See [`.claude/plans/README.md`](.claude/plans/README.md).

### Adding a school — `/add-school`

`/add-school` is the front door to the planning workflow when the change is **a new
school**, rather than a new feature. It asks which school and what city/state, reads the
generated [`DATA-SCHEMA.md`](.claude/docs/DATA-SCHEMA.md), runs a scoped web sweep, and
reports **what percentage of each research area, structured card and Compare row we could
actually populate** — before anyone commits to the work. If the user proceeds, it walks
the thin research areas one at a time to decide include-or-omit, then invokes `/plan` with
that brief, which carries on into its normal `/implement` handoff.

The point is that a school with a thin public footprint yields a page of empty sections,
which is worse than no page — and that is cheap to discover up front and expensive to
discover at ingest time.

**The bar is calibrated to the thinnest school already shipped, and it is computed, not
transcribed.** `npm run coverage:floor` (`scripts/coverage_floor.mjs`) prints every
school's Compare fill rate and research-area count and derives the floor from the weakest.
As of 2026-11-23 that is Davidson Day — 34/46 Compare rows (**73%**), up from 30/45 to 33/45 once
three Arts cells were filled from its own page (plan `consistency4`), and to 34/46 once the
all-levels commit row shipped with a value for it (plan `allcommits`), and no Summer
Programs material at all. The gate is **≥34 of 46 Compare rows, and one area below the
count the script derives**, compared inclusively: exactly 34/46 passes, 33/46 does not.
The row total moves too (30 → 36 when the six Top 6 NC admit-rate rows shipped,
2026-10-05; 36 → 37 with `ap-top-scores`; 37 → 39 when the SAT and ACT rows shipped,
2026-11-07, both null for Davidson Day at first and filled later that day from its 2020–21
profile, the last to print scores; 39 → 44 when the
six tuition rows replaced `top-tuition` the same day, plan `comparerows`; 44 → 45 when the
`seniors-committed` row shipped, 2026-11-08, plan `seniorsrow`; 45 → 46 when the
`all-commits-2426` row shipped, 2026-11-23, plan `allcommits`), so read it from
the script like the area count. Those six rows exist only for
NC high schools — the UNC System dashboard covers no other state — so an out-of-state
candidate (a Fort Mill, SC school, say) scores 0/6 on them and should be judged against
the other 40. The six Global Exposure Compare rows (2026-10-26) are excluded from the
floor by `FLOOR_EXCLUDED_TOPICS` in `coverage_floor.mjs`. A candidate is never gated on
Global Exposure research. The three Wells Fargo Cup Compare rows (2026-11-01, `cup-best` 2026-11-07) are excluded by
`FLOOR_EXCLUDED_KEYS`, because only schools in these NC associations can hold them.
The eleven Faith & Spiritual Life Compare rows (2026-11-30, plan `faithcompare`) are
excluded by `FLOOR_EXCLUDED_TOPICS` too, because only a faith-based school can hold them.
So are the sixteen Learning Support rows (2026-12-07, plan `lscompare`): only 7 of 14
schools hold that area. So are the nineteen Admissions rows (2026-12-08, plan
`admissionscompare`): one of 14 schools holds no Admissions area. Each area itself still
counts toward the area floor. **A new high school still owes its nineteen Admissions
cells**, from its own pages (recorded in `source-material/admissions/_compare/` when it has
no Admissions area), and so does a K–8 school that holds the Admissions area; a K–8 school
without one is never a column and owes none. `check:admrows` fails the build until they exist.

**Never transcribe the area denominator into this file or the skill — read it from the
script.** It has moved twice and both documents went quietly stale both times: Admissions
made it 9 on 2026-08-31, High School Placement made it 10 on 2026-09-16. Note also that no
school can reach the raw total, since a K–12 school has no High School Placement area and a
K–8 school has no College Support, so `total − 1` is the real ceiling for either.

**⛔ A K–8 SCHOOL IS GATED ON AREAS ALONE.** It is excluded from the Compare page
(`hasHighSchool: false`), so it has **zero Compare rows counted toward the floor, by
design**, and applying the row axis fails every K–8 candidate, including Trinity. The
exceptions are the five `COMPARE_K8_TOPICS`: Faith & Spiritual Life (plan `faithcompare`),
Summer Programs, After School and Financial Aid & Tuition (plan `k8compare`, 2026-12-06)
and Admissions (plan `admissionscompare`, 2026-12-08), where a K–8 school that holds the
area is a Compare column and owes those cells. Its four high-school tuition rows and its
high-school Admissions rows render "Ends at grade 8". None of those cells counts toward the
floor. `coverage_floor.mjs` already knows
this — it lists such a school under "Excluded from the floor" rather than as the weakest.
The full K–8 shape is **§7 of `DATA-SCHEMA.md`**, which `/add-school` reads first.

Compare rows are counted in **rows, not rounded percentages** — each row moves the figure
~2.2 points. **Each research area also gets its own coverage percentage**, pooled across
its core prose cards, structured-card field sets and Compare rows, and judged against the
card keys **about 5 in 6** existing schools hold, never against every key that exists —
`the-arts :: courses` sits at 1/6, so its absence is not a gap.

**The per-area line is ~50%, deliberately NOT the school-wide 73%**, and it is a trigger
for a conversation rather than a pass/fail gate. Three reasons, each of which bit a draft:
the 73% is a rate over 46 Compare rows while an area's denominator runs from 4 to about 25, so they are
not the same kind of measurement; **Davidson Day — the school the bar is calibrated to —
has no Summer Programs material at all (0%)**, so a 73% per-area gate would reject an area
the project already ships without; and Course Offerings quantizes to 0/25/50/75/100, where
"73%" is unreachable and would silently behave as 75%. **Always print counts beside an
area percentage** — one item swings Sports 4 points and Course Offerings 25.

**An area under the line is not dropped — it is offered a deeper look.** The step-3 sweep is
deliberately shallow, so a low score conflates *the data is not published* with *one quick
pass did not find it*, and deciding include-or-omit on that ambiguity decides on bad
information. The per-area walk therefore offers **dig deeper / include as-is / omit**, and
a deep pass goes past the school's own site (state athletic association, NCES, Form 990,
archived pages, local press). A deep pass that finds nothing is a **useful** result: it
converts a *not-found* into a confirmed `null`, which is what `/implement` and
`check:metrics` need — and it is reported, never softened. The same option is offered
school-wide before a no-go, since a school rejected on a shallow sweep that would have
cleared the bar is the one mistake this skill can make that never gets discovered.

Three properties are deliberate: the floor is a **real school rather than a round number**;
the roster fill rates it derives from reflect **research effort already spent**, so the
test is "could plausibly reach that level with a full research pass," not "scores it on
first sweep"; and the area gate is set one notch looser than the script derives (6/8 vs
7/8), because Davidson Day lacks its one area for a substantive reason while a candidate
may simply be unresearched. The script reports both so the gap stays visible.

**Sections with their own skill come after the school ships** (2026-12-27). `/add-school`
sweeps Learning Support, which counts toward the area floor, and Faith & Spiritual Life for a
faith-based school. Its plan then lists the follow-up commands for those, Latest News,
Transportation & Carpool, the Wells Fargo Cup card and the Summer Schedule Builder, because each
of those skills stops on a school that is not in the app yet. **Global Exposure is built in the new
school's own plan** when it is kept, by `/global-exposure`'s build mode, like Course Offerings (plan
`globalrefresh`, 2027-01-02).
**A new research area, or a card with its own skill, updates `/add-school`'s sweep table or
its step 5c tables in the same PR.** So does a refresh skill that can also build its section:
it says "build mode" in its own file, and `/add-school` then uses it (user, 2026-12-27).
`npm run check:addschool` (in the build) enforces it. It fails on a research area or skill `/add-school` does not name, a `src/data` module
`DATA-SCHEMA.md` does not list, a quoted bar that differs from `coverage:floor`, or a file or
command the skill points to that is gone. Fix the skill or the schema generator; an exemption
in the script needs a reason. It cannot judge whether the advice is still right, so
`/implement` step 5 rereads it.

**It can offer a full run** (user, 2026-12-27, first used for SouthLake Christian): the page and
every follow-up section, built, reviewed, translated and merged without a stop. It needs the
user's yes for that one school, and every deploy and UX change still waits for the user. The terms
and the first run's lessons are in
[`full-run.md`](.claude/skills/add-school/full-run.md).

Two boundaries make it safe to run speculatively: it **writes no `source-material/`**
(unlike `/plan`) because a sweep sized for percentages produces indicative figures, not the
vetted record — the real deep research happens in `/implement`, and only the **URLs** carry
forward; and it edits no app code. Coverage percentages are always reported as estimates.

Omission is expressed as **absence of data, never as a conditional in a component**: a
topic with no `source-material/` folder does not render, and a structured card whose
optional field is left off its `src/data/<dir>/<slug>.ts` does not render. A card or
division that would list **zero items is omitted entirely** — never shipped as an empty
shell with only a not-published note; the scope note moves to a sibling card. Adding a school
needs no UX approval (§6 of the schema doc — it is automatic everywhere); material that
fits **no existing card** is a new card and still does.

**Every bug found and fixed at the review step triggers a schema-doc check.** When the
user's review of a newly added school surfaces a bug, and it is verified and the fix
applied, always check whether [`DATA-SCHEMA.md`](.claude/docs/DATA-SCHEMA.md) needs
updating for it — a rule discovered through a review bug protects future schools only if
it lands in the doc `/add-school` reads first. The doc is generated: the update goes in
`scripts/gen_data_schema.mjs`, then `npm run schema` + `npm run check:schema`. If no
update is needed, say so explicitly rather than silently skipping the check. (Both
Covenant Day review bugs — the zero-items card and the acceptance-list rank labels —
produced exactly such doc rules.)

See [`.claude/skills/add-school/SKILL.md`](.claude/skills/add-school/SKILL.md).

### NC university admissions data — `nc-admissions-data`

The NC university system publishes a Tableau dashboard giving **Applied / Admitted /
Enrolled per NC high school × per UNC campus**, for the ten most recent fall terms (a
rolling window). That is a
*government-published* admit rate for a school we track, rather than the school's own
marketing figure, so it is unusually good evidence for the College Support area — and it
covers private schools, so **it is worth checking before concluding a school's college
outcomes are "not published."**

The dashboard is canvas-rendered and blocks every simple export path, so the method is
non-obvious and lives in the skill. **Use the skill rather than improvising**: the blocked
paths return HTTP 200 while serving the wrong sheet, and two selection traps produce
plausible-but-wrong tables that render without any error. It is UNC-system campuses only
— a complement to a matriculation list, never a replacement.

**The standing target set is the Top 6 NC public universities**, settled 2026-08-19 and
not to be re-asked or re-derived per task — as **exact dashboard strings**:

```
UNC-Chapel Hill            NC State University        UNC Charlotte
East Carolina University   UNC Wilmington             UNC Greensboro
```

Copy them verbatim. Hyphenation is inconsistent in the dashboard's own house style
(`UNC-Chapel Hill` hyphenated; `UNC Charlotte` / `UNC Wilmington` / `UNC Greensboro` not),
and it is **`East Carolina University`**, not "Eastern" — an exact-match filter fails
**silently** on either slip. The six match US News *National Universities*; the reason
that qualifier matters is that **Appalachian State is ranked *Regional Universities
South***, so "top 6 in NC" is not self-defining and a different six is not
interchangeable. The dashboard still holds all 16 campuses if a task genuinely wants them.

Two rules travel with the data. **Always carry the denominator** — these are small cells
(44 applicants at one campus in one year), so a bare percentage off a single-digit base is
not publishable, the same discipline `/add-school` applies to area percentages. And the
figure is a **joint property of school × university**, not either one's admit rate; label
it accordingly.

**This data has a home in the app: `ncAdmissions`, the SECOND card of College
Support** — *Admission Rates at the Top NC Public Universities* — added 2026-08-19.
It led the area until 2026-11-01, when the user moved *Where Graduates Go* to first.
It is still the area's one government-published card rather than a school-published
one. The card shows, per school, applied / accepted / enrolled / admit rate at each of
the Top 6 for the most recent class (enrolled is a count only, `—` where the dashboard is
blank, never a percent), plus a **pooled** five-year rate
(`sum(admitted)/sum(applied)`, never the mean of five annual rates). A school with no
dashboard data omits the card rather than shipping an empty shell, and the card is never
described as a matriculation list — it covers UNC-system campuses only. The full rule set
lives in [`DATA-SCHEMA.md`](.claude/docs/DATA-SCHEMA.md), which is what `/add-school`
reads first.

**A new fall term is `/nc-admissions-refresh`'s job, never a hand edit** (plan
`ncrefresh`, 2026-12-01). The dashboard shows ten fall terms and the oldest drops each
autumn, and earlier terms get revised. The skill re-reads every term into the
`source-material` records through the Claude in Chrome extension and hands off to `/plan`.
`scripts/nc_admissions.mjs` then derives every card figure and templated sentence from
the records (`npm run nc:write`), and `npm run check:ncsource`, in the build, holds the
card, the six Compare rows and each record's Derived figures to them byte for byte.

See [`.claude/skills/nc-admissions-data/SKILL.md`](.claude/skills/nc-admissions-data/SKILL.md)
and [`.claude/skills/nc-admissions-refresh/SKILL.md`](.claude/skills/nc-admissions-refresh/SKILL.md).

### Learning Support research area — `/learning-support`

**Learning Support & Student Services** (slug `learning-support`) is a six-card research
area added 2026-10-20 from a Claude Design handoff, with **Hickory Grove Christian** as its
first school. `/learning-support` builds it for another school: it researches the
school's **own live** site in two passes, scores the result **GO / NO-GO**, then `/plan` →
`/implement`. There is no deep-research prompt or PDF any more (user, 2026-12-14): every
PDF fact had to be re-checked against the live site anyway. **Only live pages count toward
the go/no-go**; a Wayback copy or superseded handbook is a lead (user, 2026-10-26, when
Charlotte Latin's first build was dropped as not current).

**Two references, split by job** (user decision 2026-10-25, in force since Charlotte
Country Day shipped in #368; it replaces the Cannon split of 2026-10-24). **Charlotte
Country Day** is the depth reference that a new build should match, and also the fee-row
reference (`IH_FEE` from published per-session rates). **Hickory Grove** stays the
reference only for 504/IEP glossary markers, which CCD's pages never use. CCD's 40 staff
and 6 Testing entries reflect how much that school publishes: the rule is **fill every
field the school publishes**, never "match CCD's counts". The **GO/NO-GO bar is computed
from the thinnest shipped school**, never pinned to one by name: build to the richest
school and gate on the thinnest, the same split as `/add-school`.

Four rules travel with the area. **Official school sources only**: no third-party page is
evidence of a school service. **This school only**: no comparisons, no state-funding (ESA+
/ Opportunity Scholarship) content, no public-district evaluation route; this governs the
section on the school page. **An unpublished service is a dashed NOT STATED chip, never a
blank**, because blank reads as "not offered". **It is on Compare** (2026-12-07, plan
`lscompare`) as sixteen `ls-*` rows in five groups, opening on the schools that hold the
area (`COMPARE_HOLDER_DEFAULT_TOPICS`). Compare is the one side-by-side view, and its cells
restate the cards with **no fee amount, ever**; `npm run check:lsrows` (in the build) holds
each cell to its card, so a new school needs its sixteen cells. The
section takes each school's own two colours from its data file (`colors.brand` /
`colors.gold`).

Two more were set at the Davidson Day review (2026-10-25). **Testing & Evaluation is
about how a learning need is identified, never admission**: entrance tests (ISEE, Gesell)
go in the Services "Entrance testing" row. **Every person a card names gets their
published email**, on Who You'll Work With and on the Therapy card (`therapy.people`)
alike. Both are written into the generated `DATA-SCHEMA.md`, the area README and the
skill's research brief, so a new school picks them up.

See [`.claude/skills/learning-support/SKILL.md`](.claude/skills/learning-support/SKILL.md)
and [`src/data/learningSupport/README.md`](src/data/learningSupport/README.md).

### Wells Fargo Cup card — `/wells-fargo-cup`

**Wells Fargo Cup** is a data-driven card in Sports, added 2026-10-31 from a Claude Design
handoff with Providence Day first. It is **always second**, after Sports Offered. A shared
ledger (`src/data/wellsFargoCup.ts`) drives every headline, tile and table through
`src/lib/wellsFargoCup.ts`, and a `cup` key in a school's module is what turns the card on.
`/wells-fargo-cup` adds each later school, then hands off to `/plan`.

**With no school named, or a school that has the card, the same command refreshes the Cup** (plan
`cuprefresh`, 2027-01-01). Its read-only `standings.mjs` compares every NCISAA ledger row and every
cited standings link with the association's live pages; the NCHSAA is read by hand. **Only a
finished season enters the ledger**, once both associations have posted their finals, and the
window stays six seasons, so the oldest drops. That roll is always the user's call. Cite a finished
season at its own page, and at `current-champions/` only while it has none: that page moves on
mid-season, and the link then opens the wrong year.

**Figures come only from the association's own published tables.** An AI report is a lead
to check, never a source: the report behind the design matched 10 of 60 official cells, so
its "six straight" is wrong, and Providence Day won 5 of 6. Computed figures are never
typed, and `npm run check:cup` guards the ledger inside the build.

Three Compare rows also read the ledger: `cup-finish`, `cup-titles` and `cup-best` (each
school’s best place over the window, with its season beneath, added 2026-11-07) are typed in
`metricValues.ts` for every high school, card or not, and `check:cup` fails until they
match, so a new season or a ledger correction moves them.

**The NCHSAA card is the one exception to the whole-division rule.** That association
publishes only the top of each class, so Charlotte Catholic's table holds the published top
and says so, and the card's scoring sentences are association-aware because the NCHSAA adds
five participation points per playoff sport. A school's Cup count comes from the
association too: its all-time list gives Charlotte Catholic 10, against the School Profile's 8.

See [`.claude/skills/wells-fargo-cup/SKILL.md`](.claude/skills/wells-fargo-cup/SKILL.md).

### Read Reviews research area

**Read Reviews** (slug `read-reviews`, added 2026-11-25, plan `readreviews`) is the last
research area on every school page. It is **links only**: one box per review site
(Niche, GreatSchools, SchoolDigger, in that order), each opening that school's own page there, then a
decorative Google map. **No rating, grade, review text or reviewer name ever enters the
repo.** **It is never counted as a research area** (user, 2026-12-31): every "N research areas"
figure comes from `researchAreaCount()` or `projectStats()` in `src/lib/manifest.ts`, never from
`topicsForSchool().length`. School at a Glance is left out the same way, so the figure always equals
what a parent counts under the "Research areas" label (user, 2027-01-01). So the side contents list puts it below a line that closes the
research areas, and the chip row ends with it; both show its icon (user, 2026-12-31). Each box shows the site's name as plain text on the school's own color; a logo
ships only with a recorded `logoBasis` (published terms or written permission). It is off
Compare (`COMPARE_DEFERRED_TOPICS`) and out of the `/add-school` area floor
(`FLOOR_EXCLUDED_AREAS`). The links live in `src/data/reviewSites.ts`, each checked by name
and city (Niche and SchoolDigger in a browser, GreatSchools by fetch) and recorded in
`source-material/read-reviews/<school>/`;
`npm run check:reviewlinks` (in the build) holds the two together.

### Faith & Spiritual Life research area

**Faith & Spiritual Life** (slug `faith-spiritual-life`, added 2026-11-26, plan `faithlife`)
is an eleven-card research area for **faith-based schools only**, with **Charlotte Christian**
first. Its cards, in fixed order: chapel, Bible classes, retreats, small groups, what the
school believes, the church that sponsors it, what it asks of families, service, who leads
it, faith life for parents, and questions to ask. The sponsoring-church card was added with
Carmel Christian (2026-11-28, plan `cmfaithlife`) and holds only what the school's own
pages say about the church. It sits after Learning Support and reuses that area's `ls-*`
components. Later schools are separate plans.

Six rules travel with the area. **Only the school's own public pages are evidence**: no
third-party page and no church site. **A statement of faith is quoted whole and verbatim**,
with no summary and no comment, except that the site is rated E for everyone (user,
2026-11-27): a school's statement on human sexuality is never recorded or printed, even
inside a statement otherwise quoted whole; when that passage sits mid-article, the card
prints the clean sentences on both sides joined by `…` and says nothing about the gap (user,
2026-11-28). **An unpublished requirement is a dashed NOT STATED chip**,
never a blank and never "not required". **No student is named, and no personal staff
detail is carried** (a directory can print a personal email and a staff member's children).
**No trip prices or exact travel dates.** **A dated or third-hand document is a lead, never
a fact.** When the school's pages disagree, the card prints the published fact and Ask the
School carries the question. It is on Compare (2026-11-30, plan `faithcompare`) through
eleven Key-stats rows that open on the schools holding the area, Trinity (K–8) included;
`npm run check:faithrows` holds each cell to its card. A requirement the pages do not
state is the cell `Not stated`, never N/A, drawn as the same dashed chip the school page
uses (`GAP_VALUES`). It is out of the `/add-school` area floor
(`FLOOR_EXCLUDED_AREAS`) and its rows out of the row floor, so a non-religious school is
never marked down for lacking it.

**`/faith-life` adds the next school.** It researches the school's own site in two passes
(no deep-research PDF), re-verifies what the cards would print, scores the eleven cards for a
go / no-go and checks the draft against what the first build's reviews caught, then hands
off to `/plan`. Mass, theology courses and clergy go on the existing cards, whose titles
are shared, and a sponsoring church, parish or diocese goes on Sponsoring Church; material
that fits none of the eleven is a new card and needs approval and a Claude Design file first.

See [`src/data/faithLife/README.md`](src/data/faithLife/README.md) and
[`.claude/skills/faith-life/SKILL.md`](.claude/skills/faith-life/SKILL.md).

### School at a Glance research area — `/school-at-a-glance`

**School at a Glance** (slug `school-at-a-glance`) holds a school's basic facts in four
stat tiles and five cards: students and campus, the faculty, accreditation and leadership,
the school's finances, and its history (Families Who Stay and Ask the School were removed,
user 2026-12-15). It was the top idea from
`/research-area-ideas` on 2026-12-14, and the user approved its design the same day (the
design project page *School at a Glance Section*). **Charlotte Country Day is the first
school** (plan `addschoolglanceccd`). The data lives in `src/data/schoolGlance.ts` (registry
`SCHOOL_GLANCE_CARDS`, the types, the overlay loader) and one file per school in
`src/data/schoolGlance/<slug>.ts`; the cards render from `src/components/SchoolGlance.tsx`
on the Learning Support `ls-*` classes, plus `.sg-fig`, `.sg-year` and `.sg-entry-link`.

It sits **after the Welcome Video and before Latest News** (user, 2026-12-14), the one
research area above the news: `SchoolDetail.tsx` renders it through `renderTopic` between the
two. The side rail and header chips list it the same way, in the top group between Welcome
Video and Latest News, above the "Research areas" label. It is **off Compare**
(`COMPARE_DEFERRED_TOPICS`) until its rows get their own plan, which first draws *Compare
Schools - School at a Glance* (user, 2026-12-14). The site's "N research areas" figures
leave it out (user, 2027-01-01), but it is **counted in the `/add-school` area
floor** (user, 2026-12-14, "Count it now"): every school, K–8 included, can publish its
basic facts, and `/add-school` gives every new school the section. Read the floor from
`npm run coverage:floor`, never from here.

A basic fact the school's pages do not state is a NOT STATED cell, never a blank. For a
financial fact the site leaves out (an endowment, say), the school's own Form 990 on ProPublica
Nonprofit Explorer is the secondary source, dated to its fiscal year (user, 2026-12-15). Closed,
the cards sit two to a row and an odd last card spans the row; a long Accreditation
& Leadership or History card scrolls in place, in a window 30% shorter than Learning
Support's staff list, and prints in full; related cells sit side by side (user, 2026-12-14).
`/school-at-a-glance` researches each later school in Claude in Chrome, scores a go / no-go
and hands off to `/plan`.

**Standing approval (user, 2026-12-14): "you are full in your approval to add different or
more data points you want to touch on. Don't just confirm to what the design has."** The design
shows what Country Day publishes, not a template. Each school's section carries every basic fact
that school publishes, and a new cell, tile or card is added without asking per school. A new
card or cell shape is still drawn in the design project first (the UX-design standard below).
The approval covers this area only. `DATA-SCHEMA.md` lists every data point each school carries,
card by card, so the next school can see what the others hold.

See [`.claude/skills/school-at-a-glance/SKILL.md`](.claude/skills/school-at-a-glance/SKILL.md)
and [`src/data/schoolGlance/README.md`](src/data/schoolGlance/README.md).

### Transportation & Carpool research area — `/transportation-and-carpool`

**Transportation & Carpool** (slug `transportation`) is a six-card research area on how
students get to a school: bus routes and stops, what the bus costs, shuttles and the late
bus, signing up, and carpool, parking and student driving, then Ask the School. It was idea
#3 from `/research-area-ideas` on 2026-12-14, named by the user that day, and its design is
the design project page *Transportation & Carpool Section*, approved on 2026-12-23.
**Charlotte Country Day is the first school** (plan `transportccd`), **Cannon the second**
(plan `transportcannon`), **Providence Day the third** (plan `transportpd`), **Charlotte Latin the
fourth** (plan `transportlatin`), **Charlotte Catholic the fifth** (plan `transportcatholic`), **Gaston Day
the sixth** (plan `transportgaston`) and **SouthLake Christian the seventh** (plan `transportsouthlake`). The data lives in
`src/data/transportation.ts` (registry `TRANSPORTATION_CARDS`, the types, the overlay loader)
and one file per school in `src/data/transportation/<slug>.ts`; the cards render from
`src/components/Transportation.tsx` on the Learning Support `ls-*` classes, `sg-fig` and
`sg-year`, plus the area's own `rv-*` routes graphic, `dp-*` departure board, `pv-*` Day chart and `sa-*` service-area map, with the small pieces it shares with School at a Glance in
`src/components/GlancePrimitives.tsx`.

It sits **directly after After School**, off Compare (`COMPARE_DEFERRED_TOPICS`) and out of
the `/add-school` area floor (`FLOOR_EXCLUDED_AREAS`: a school may publish nothing on getting
to school). `/transportation-and-carpool <school>` adds each later school: it reads the design
page every run, researches the school's own site in Claude in Chrome, scores a go / no-go and
hands off to `/plan`. **For a school that already has the area, the same command refreshes it**
(user, 2026-12-26): it picks the mode from the repo, reads the whole site afresh, compares every
fact, and plans only what changed. A dropped fact, and a new school year while the current one is
still live, are the user's call. The research record is updated in place, never doubled. `npm run check:transportation` (in the build) holds the stat tiles and
the Compare values to the cards, checks that every route's times rise in order and every route follows its grid's column order,
reads every time on a departure board and a Day chart, holds every map position to the research record, and fails on a gap with no question.

**What the school publishes picks the shape of Bus Routes & Stops:** stops in order draw as a
stop grid or route lines (`groups`), times the buses leave a stop or leave school, with no arrival times, as
the departure board (`departures`), pickup points with times but no order as the Day chart
(`pickups`), and place names with neither as the service-area map (`places`).

**Routes** (user, 2026-12-25, plan `routelines`) are a **stop grid** (a column per stop, a row per
route) when the card is wide enough, and **route lines** when it is not, with one "Your stop" picker. The card measures its own width
(`src/lib/useRoutesLayout.ts`; the rules are in `src/data/transportationRoutes.ts`) and renders one
at a time. Country Day gets the grid from 760px. A group with more than 10 columns, or with no
single order its routes all follow (`columns: null`), uses lines at every width, as Charlotte Catholic
and SouthLake Christian do. A bus shared with other schools is cut at this school's campus. A stop with no
published time is a NOT STATED chip, never an estimate, and its route carries the question.

**The departure board** (user, 2026-12-25, plan `transportlatin`, Charlotte Latin first) is for a school whose
published times are all departures and whose routes are mostly one stop: one row per stop, a circle when the
bus leaves the stop, a square when a bus leaves school, and a "Your rider" picker by grade that fades and
never hides. When a bus reaches school or a stop is NOT STATED, with its question in `arrivals`. A card under
800px (Charlotte Latin's width) shows one block per stop. The columns are in order, not to scale, and are
derived (`src/data/transportationDepartures.ts`). Its design is the page *Transportation & Carpool Section -
Charlotte Latin*.

**The Day chart** (user, 2026-12-25, plan `daychart`, Providence Day first) is one row per pickup
point on one time scale: a circle at the morning pickup and at each afternoon drop-off, earliest
pickup first. It is Option B of the design page *Pickup Areas Visual Options*. It never shows a time
at school or a ride length: that band is NOT STATED, and its question is in `schoolTimes`. The scale
is derived from the times (`src/data/transportationPickups.ts`), and the check reads every time.

**The service-area map** (user, 2026-12-25, plan `servicemap`, Cannon first) is for a school that names its
bus areas but publishes no stop order and no times: every place once in one alphabetical list, with a map
beside it of where each lies from campus, and a NOT STATED box for stop places and times. **On a card 760px
wide or less the map is not rendered at all** and the list stands alone. It replaced the name pills
(`areas`), which are gone. The school gives no locations, so **each position is ours: looked up in a public
gazetteer or map dataset, never estimated**, recorded in a *Place Locations* file beside the research
record, and listed apart from the school's own sources. A name that is not found or could mean two places
stays in the list and off the map. The map shows no stop, route or ride time, and its scale, rings and
labels are derived (`src/data/transportationMap.ts`). Its design is the look of *Service Area Map Draft*,
never that page's hand-placed markers.

With no route rows to count, the routes card itself prints the route count, and the check holds the tile
to it. A school that gives the order but not the times uses `groups`, and gets the grid or route lines
with NOT STATED chips.

Five rules travel with the area. **The design's figures are examples, never data.** **A gap
is a NOT STATED cell and also a question in Ask the School** (the question is written on the
cell, and `askQuestions()` puts it first), and so is a contradiction between the school's own
pages, which we never resolve: when two pages give two figures and neither is clearly the
specific one, the card prints none. **There is no standing approval**: a
card, layout or stat pattern the design lacks is a proposal page in the design project, and
it waits for the user. **Official live pages only** (a map position is the one
exception): press is a lead, the skill never signs in, and no student or bus driver is named. **Four Compare values are captured per school**
(bus service, round-trip fare for a first child, activity or late bus, registration
deadline) and held unrendered until the Compare rows get their own plan. Data beyond the
design stays in the research record, never unrendered in `src/data`. **Raw handbooks and route
sheets go in `source-material/transportation/_raw/<slug>/`**, never the school's own folder:
the ingest reads every file there, and a handbook would ship in `src/content/`.

See [`.claude/skills/transportation-and-carpool/SKILL.md`](.claude/skills/transportation-and-carpool/SKILL.md)
and [`src/data/transportation/README.md`](src/data/transportation/README.md).

### Start Here wizard

**The Start Here wizard** (`/start/`, plan `startherewizard`, 2026-12-29) asks a parent 11 (Quick) or
22 (Thorough) multiple-choice questions and lists the schools to look at first, from a banner on
the home page. Its design is the design project page *Start Here Wizard*. The questions are in
`src/data/startWizard.ts`, the facts in `src/lib/startFacts.ts` and `startSources.ts`, the matching in
`src/lib/startMatch.ts`, and the text in the `wizard.*` locale keys. `npm run check:wizard` (in the
build) holds the rules below, and that every school can appear in the first five of a list.

**It holds no research of its own except the STEM counts** (`src/data/stemPrograms.ts`, counted from
`source-material/student-clubs/_stem/`) **and which subjects each course list covers**
(`src/data/courseSubjects.ts`: a typed claim per subject, citing the course row that shows it, as
`artsMatrix.ts` does). Everything else is read from data the app already shows, so
a figure is fixed at its source, never here. **A cell it cannot read fails the build** rather than
counting as zero. **A Compare cell's note counts as part of the cell**: care by the child's age, whose
share the aid figure is and whether aid starts at kindergarten, and what a college or camp count covers are typed in
`src/data/startDetails.ts`, and `check:wizard` compares each with its card (its first review found
five such limits dropped). A new school owes it the facts listed under *Start Here wizard* in
`DATA-SCHEMA.md`.

Ten rules travel with it. **Answers live only in the URL hash**: never in the query string, storage,
analytics or a server, because the page promises "We do not save your answers". **Grade, faith and
tuition limit are must-haves**; everything else, area included, only moves a school up or down. **Fit is
a word and a five-step meter, never a percent.** **A fact we do not hold scores nothing and shows a
dashed gap chip**, never "does not offer"; the exception is a topic about high school results, which
does not count for or against a school that ends at grade 8 (the chip still shows, and a school left
with nothing to judge has no fit and goes last). **Every school left out is named with its reason.**
**It never calls a school best**: the lists are a place to start, and the closing note says so. **Each
age is matched on its own price** (user, 2027-01-01, plan `wizardreview`): kindergarten and grades 1 to
5 are two answers, so a school whose Lower School price is over the limit is left out for grades 1 to 5,
even when its kindergarten price fits. A kindergarten match says when grade 1 costs more than the limit.
**A price rule still never hides a cheaper way in** that depends on the family or the program: a school
whose half-day or Catholic-parish price fits stays on the list with a note, and so does one whose grade
5 price does not fit. A shared link with the old `grade=lower` answer keeps the rule it had, and no tile
offers it. **An answered question shows Next, never Skip**, because Skip deletes the answer (the
ordering step keeps its Skip). **No question screen hints at the results** (user, 2026-12-30, plan
`wizardnospoilers`): no count of schools that still fit, no badges, and nothing else that changes with
the answers so far, except the parent's own answers shown back to them. A count over the whole roster is
fine.

**A list shows its first five schools (`TOP_ROWS`) and opens to every school that fits**
(user, 2026-12-30, plan `startshowmore`): "Show N more schools" opens the rest in place, the tab
badge counts them all, and the Compare button stays on the first five and says so. **A topic list
names the schools that fit but that it cannot place, each with its gap wording**, in a closed line
below, and a topic that can place no school gets that line in place of a list. `check:wizard` holds each list plus that line to the schools that fit, and counts a school as
recommended only when it is in a list's first five.

**A school on a list is one link** (user, 2027-01-01, plan `wizardexplore`). The underlined name is
stretched over its whole row, so a click anywhere opens the school. "Explore this school →" is the
visible cue at the end of the row, hidden from screen readers, which read the name. Anything clickable
added to a row later has to be stacked above that link.

**How four lists are scored** (user, 2026-12-30, plan `wizardtuning`; the numbers are in
`startMatch.ts` and `startFacts.ts`, and `check:wizard` holds them):

- **Colleges** count in the user's order: Ivy League, Ivy Plus, top 75 national universities, top 75
  liberal arts colleges, Power 4. A group with no college shows no tag.
- **Range of courses** goes by the child's grade level: courses and subjects count 40% each and
  departments (Middle School: subject areas) 20%. Lower School is judged on subjects alone. The list has
  a Compare button only for Upper School, or when no grade was given.
- **NC public universities** are ordered by an adjusted admit rate, five fall terms pooled. Each
  university's rate moves toward the average as if the school had 50 more average applicants there, and
  the six rates are then combined with the same weights for every school. **Never order schools by the
  plain total**: it rewards a school whose students applied to the easier universities. Both figures and every
  count show, and this list appears whenever the topic is rated, so a page can hold seven lists.
- **Lowest tuition** is left out when the parent answered "No limit", unless it would be the only list.

**It is the one place that pushes history.** Each question is a `quietPushUrl()` entry, so the phone's
Back goes back one question; everything else still uses `quietReplaceUrl()`. Only a start and a finish
are counted, as views of made-up addresses such as `/start/quick/` (`countStartStep()`).
`npm run audit:pageviews` proves no answer reaches the beacon.

### Summer Schedule Builder card — `/summer-schedule-builder`

**The Summer Schedule Builder** is the third Summer Programs card (plan `schedulebuilder`,
PR #606, 2026-12-20), Providence Day first, Cannon second (plan `cannonschedulebuilder`, on
its 2026 slate: 219 rows, ages basis), Charlotte Christian third (plan
`charlottechristianschedulebuilder`, on its 2027 slate: 116 rows, every camp a half day) and
Charlotte Latin fourth (plan `charlottelatinschedulebuilder`, on its 2027 slate: 191 rows, ages
basis). A parent picks real camps session by session and
gets a week and month view, a total for tuition, care, lunch and registration, every clash
marked "Conflict", and a one-page printed plan. It is data-driven: the card renders when a
school's module has `catalog`, `costPlanner` and `scheduleBuilder`, and `check:summerbuilder`
(in the build) holds each camp row's builder fields to its display fields and the builder's
rates to the Cost Planner's. **The builder and the Catalog are one list, so a school gets the
builder only with its full priced slate, never a sample.** The engine
(`src/lib/summerSchedule.ts`) encodes weekly care, with a combined rate where the school publishes one. Since plan
`buildershape` (2026-12-20) three school rules are data: the camper basis (`basis`, rising grade
or age, with `ageMin`/`ageMax` per row, a camp the school lists by grade shown at every age, and
`ageAsOf` only when published), lunch (`lunch.included`, `'fullDayOrHalves'` as at Providence
Day or `'never'`, and its alternative `options`, each a Cost Planner add-on), and whether
registration is per family, per camper or unstated (`'unstated'`: the printed plan claims
neither, as at Cannon). Four more since plan `charlottechristianschedulebuilder`: `preKLabel`
(`'TK'` or `'JK'` for grade −1), single-sex camps read from a grade label ending " girls" or
" boys", an optional `completeCare` (absent: Before + After are added), a `'bridgeCare'` lunch
rule (no lunch sold; a morning + an afternoon camp gets the noon hour free) and
`registrationRise` (a fee that rises after a date; the totals count the base fee). Four more
since plan `charlottelatinschedulebuilder`: After Care in tiers that end at different hours
(`rates.afterTiers`), a combined rate covering one named tier (`completeCareWith`) under the
school's own name (`careBundleName`, Latin's "Super Care"), an `'onCampus'` lunch rule (sold
only in a week whose camps cover lunch), half-year ages (3.5–4.5) and `priceAtVendor` (a camp
an outside company prices: listed, never added). A school
that differs in another way still needs an engine change, never bent data.
 A picker row whose camp (same name, fitting the camper) also
runs in another session carries a blue `+N` count badge, N being the other sessions, which
names them on hover, focus or tap, and each By week block carries its camp's category tag
(plan `othersessions`, `otherSessions()` in the engine). Below 720px the picker stacks into one block per camp (CSS only on the same table,
plan `pickermobile`), so a phone needs no sideways scroll. A dev-only harness (`/__dev/summer-builder/`, never shipped)
renders the card on an invented age school for browser checks, and `audit:summerbuilder --
--school <slug>` drives any school's card. `/summer-schedule-builder` reads a
school's live summer pages and brochure in Claude in Chrome, scores a go / no-go and hands off
to `/plan`. A school that already has the builder is refreshed by `/summer-refresh`, which also
offers the builder to a school without it. See
[`.claude/skills/summer-schedule-builder/SKILL.md`](.claude/skills/summer-schedule-builder/SKILL.md).

### Re-checking a school's website — `/site-recheck`

**A school's site can move or change under the app, and no build gate can see it.** Every
gate checks the app against itself. Providence Day's late-2026 rebuild (plan `pdrevamp`,
PR #551, 2026-12-03) showed up only as the Latest News error state, with 33 dead citations,
changed and dropped facts and a new admissions cycle behind it. `/site-recheck <school>` is
the repeatable pass: a **citation census** of every URL the app cites for the school, each
one opened **in Claude in Chrome** (seven roster sites answer scripted fetches with a
Cloudflare challenge, so `curl` reports them down while they are up) and classed live /
redirected / moved / reduced / gone, with a Wayback capture for the gone ones; the **old →
new URL map** when the site was rebuilt; the news board, its markup and the relay checked
separately (a 403 there is intermittent, not an outage, and a section that renders may be
the relay's 14-day last-good copy); **every card read against its page** for changed,
dropped, new and disagreeing facts, stat tiles from the rendered DOM; a **Show sources
audit** per card (label-only is a plan step, a type with no source field is a UX gate); the
Compare rows that move; and a **dropped-fact walk** where the user decides, per fact, between
keep-year-tagged-with-a-verify-flag and remove. It writes records with dated Method entries,
checks every new record title against `RULES` so none slugifies into an unapproved card, and
hands a two-phase brief to `/plan`. `--links-only` sweeps every school's citations and names
the ones due a full pass: run it quarterly and whenever a live Latest News section shows its
error state. It is the app against the school's site; `/consistency-self-scan` is the app
against itself. It never edits app code, never touches the relay Worker and never deploys.

See [`.claude/skills/site-recheck/SKILL.md`](.claude/skills/site-recheck/SKILL.md).

### Refreshing a school's admissions — `/admissions-refresh`

`/admissions-refresh <school>` checks one school's Admissions data against its own live
admissions pages in Claude in Chrome: the entry cycle, deadlines, steps, testing, fees,
visits, aid timing, contacts and the school's nineteen `adm-*` Compare cells. `--all` is a
light fall sweep of every school's cycle and deadline dates that names which schools need a
full run. A school with no guide in `src/data/admissionsPrograms/` gets **build mode**
instead: a go / no-go against the thinnest shipped guide, then a build plan. **A new entry
cycle is always put to the user**, because `check:admrows` ties the guide, its Compare cells
and `ADMISSIONS_COMPARE_CYCLE` together, so one school cannot roll without its cells. A
Compare-only school is refreshed in its `_compare/` record, never a new
`source-material/admissions/<slug>/` folder (that would create the section). It writes only
source-material and the plan, and never deploys. See
[`.claude/skills/admissions-refresh/SKILL.md`](.claude/skills/admissions-refresh/SKILL.md).

### Refreshing a school's summer — `/summer-refresh`

`/summer-refresh <school>` checks one school's Summer Programs area against its own live
summer pages and brochure in Claude in Chrome. **For a school with no Summer section it builds
one** (user, 2026-12-27): it scores a go / no-go against the shipped sections, then hands a build
plan to `/plan`, and a NO-GO is recorded in `_shared/`, never in a school folder. For any other
school it finds one of three outcomes: a **new season** posted, the current season's **facts changed**, or **nothing changed**. **A season
roll is always the user's call**, and a builder school's Catalog, Cost Planner and Schedule
Builder roll together or not at all, since they are one list. For a school without the Summer
Schedule Builder it offers to assess the builder on the same slate: a GO joins the same plan,
and a NO-GO is recorded in the research record (Charlotte Prep, 2026-12-22, plan
`prepsummerrefresh`). Every refresh also checks whether a Catalog or Cost Planner the school lacks
can be built now (user, 2026-12-27). It checks the ten places a
summer is restated: the Catalog, the Cost Planner, the builder data, the four `summer-*`
Compare cells and their row notes, the Compare category wiring in `summerMatrix.ts`, After
School's summer box, the Financial Aid hidden-cost summer line, School at a Glance acreage,
every summer citation, and any other card that restates the summer (a grep finds them:
Gaston Day's Arts card, for one).
`survey.mjs` beside the skill prints the first six, read-only. `--all` is a
light sweep that names which schools have posted the next summer: run it monthly from
December to April. It writes only source-material and the plan, and never deploys. See
[`.claude/skills/summer-refresh/SKILL.md`](.claude/skills/summer-refresh/SKILL.md).

### Building and refreshing a school's courses — `/course-offerings`

`/course-offerings <school>` covers the Course Offerings area: the Lower, Middle and Upper School
course cards (user, 2027-01-02). It picks one of three modes from the repo, using `survey.mjs`
beside the skill. **Build mode** is for a school with no course data, and `/add-school`'s plan
follows it for a new school. **Add-level mode** is for a level a school teaches with no card.
**Refresh mode** re-reads every level and compares every course, count and link with the app.
`--all` runs that full refresh for every school, saving after each level and ending in one plan
(user, 2027-01-02: a light sweep does not get all the data). Run it in February, May and
September. `--all --editions-only` is the quick check of which schools posted a new catalog.

**No two schools publish their courses the same way**: a text PDF, a two-column PDF, a flipbook
with a PDF behind it, Issuu page images that need OCR, click-to-open tiles, division pages, or a
table in the school profile. So the method per school is saved in
[`sources.md`](.claude/skills/course-offerings/sources.md) beside the skill: where each level
lives, how it is read, how it is counted and what went wrong last time. Every run reads it first
and updates it. It is a map, never evidence: the live site decides.

Four rules travel with the skill. **An old "not published" is never inherited.** It was wrong at
five of fourteen schools, so the skill tests it again with six checks (tiles, flipbooks, the right
page, a listing of the domain's real addresses, the school profile, a question to the user). **A
new catalog edition is always the user's call.** **A level added to a school already in the app
goes at the end of `divisions`**, because the locale overlays key on the array index. **The count
keeps the school's own rule**, by course header, as its Compare comment records it. The skill
writes only source-material, its own `sources.md` and the plan, and never deploys. See
[`.claude/skills/course-offerings/SKILL.md`](.claude/skills/course-offerings/SKILL.md).

### Building and refreshing Global Exposure — `/global-exposure`

`/global-exposure <school>` covers the Global Exposure area (slug `international-travel`). It picks
its mode from the repo, using `survey.mjs` beside the skill. **Build mode** is for a school without
the area, and `/add-school`'s plan follows it. **Add-card mode** is for one card a school lacks.
**Refresh mode** re-reads the school's whole site and compares every trip, date, figure and link with
the app. `--all` runs that full refresh for every school that has the area and ends in one plan: run
it in April and early October. `--all --cycles-only` only names which schools posted a new cycle or
lost a page. The skill does its own research; the deep-research PDF step is retired (plan
`globalrefresh`, 2027-01-02). Where each school publishes its trips is in
[`sources.md`](.claude/skills/global-exposure/sources.md) beside it, which is a map, never evidence.

Five rules travel with it. **The trip ledger is a history, not an edition:** a new year goes above
the earlier ones, which stay. **Trip pages come down after sign-up closes**, so a missing page never
means a cancelled trip, and its citation moves to an archive copy. **Moving the Compare year
(`TRAVEL_YEAR`) is always the user's call**, because it empties the cell of every school that has not
posted the new year. **A go / no-go counts live pages only**, against the thinnest shipped school.
**No student is named, and no trip price or exact travel date is shown.** A school that ends at grade
8 may have the area, but it gets no `travel-*` Compare cell, and `check:travelrows` fails on one. The
skill writes only source-material, its own `sources.md` and the plan, and never deploys. See
[`.claude/skills/global-exposure/SKILL.md`](.claude/skills/global-exposure/SKILL.md).

## Student-name standard (required)

**⛔ Never expose the name of a student who is not an athlete (HARD rule, user 2026-11-22:
"Please remove non-athlete student names. Thats a hard rule not to expose their names").**
The user first set it on 2026-11-10 ("Only student athletes name get mentioned since that
case is so public"), when research files could still keep names if no page showed them.
**That allowance is over.** The repo is public and `src/content/` ships as public chunks, so
"no page renders it" is never a defense.

- **It covers everything tracked, shipped or posted:** pages, every translation, research
  `.md`, generated notes and content, plans, worklists, code comments, filenames, URLs and
  slugs, photos, branch names, commit messages, and PR and issue text. It binds every skill,
  workflow and subagent, so put it in the brief of any agent that fetches or writes research.
- **Only an athlete may be named, and only for athletics** (rosters, commitments, records,
  athletics awards). An athlete's name comes out of an arts award, an academic honor or a
  graduate-to-college list. Dance is athletics only where the school fields it as a varsity
  sport. A team manager is not an athlete.
- **A student is still a student after graduating,** when named for what they did at school.
  First name alone, surname alone, initials and transliterations all count.
- **If you cannot show that a person is an athlete or an adult, leave the name out.** Staff,
  coaches and other adults in adult roles stay named.
- **Write the recognition and the role instead:** "Best Actor (as Harry Bright)", "two
  students". In a research record, `[name withheld]` marks a name taken out.
- **Never repeat a name to report, fix or test its removal.** Not in a plan, a grep list, a
  commit, a PR or a reply: those are how removed names came back.
- **Look at a photo before shipping it** for a readable name on clothing, work or a label.
- **Raw PDFs keep their names, so the ingest withholds them** from a local, gitignored list,
  `source-material/_name_redactions.json`. Never commit or print that list. It knows only
  names somebody found: read each new file's generated note and add what it brings.
- **A name check cannot rely on word boundaries alone.** Names hid joined to Arabic letters,
  split across PDF lines and inside slugs.

**The one exception: the Latest News section (user, 2026-11-22: "Latest news showing student
names can be ignored").** It shows each school's own headlines and previews, fetched live, so
a student named there is **not a finding**. Do not filter, hide or reword it for this rule,
and do not re-raise it in a scan or review. The exception covers **only what that section
renders live**: never copy a name from it into a tracked file (a parser comment, a news-board
research record, a plan, a test, a skill example), a commit or a PR.

A stricter local rule still wins: Global Exposure, Learning Support, Faith & Spiritual Life
and the podcast episodes name no student at all.

## Podcast episode standard (required)

Every NotebookLM prompt written for an episode of *Charlotte Private School Conversations*,
whether through `/admissions-episode` (`PROMPT_TEMPLATE` in
`scripts/gen_admissions_report.mjs`), through `/learning-support-episode`
(`scripts/gen_learning_episode.mjs`), through `/cup-episode` (`scripts/gen_cup_episode.mjs`),
or written by hand for a research-area deep dive, carries
these three rules. The user set them 2026-10-12 as standing rules for every future episode:

- **A real talk show, never a reading.** The hosts have done the homework and trade
  reactions and takes in their own words. Opinions are voiced as opinions, and every fact
  still comes only from the source. **The hosts never mention a PDF, document, source, file
  or notes aloud.** Attribution is spoken as "the school says" or "our research found". A
  prompt must never instruct the hosts to say "the PDF says".
- **The opening line is exactly "Welcome to another episode of Charlotte Private School
  Conversations."** Never "Welcome back", and never an invented cold-open scenario.
- **charlotteschoolinsights.com is named as a great resource to learn more**, at the open
  and the close. It is never named as the source of the facts, and the school's own site is
  named as the authority in the same breath.

The talk-show rule is in tension with the invention rules: "share their ideas" is how a
descriptive phrase turns into an invented claim about a school. So the prompt always pairs it
with "opinions voiced as opinions, every fact from the source", and a take is still checked
claim by claim against the source PDF before publishing.

**Two more standing rules (user, 2026-12-04), set after the eleven-school NC admit-rate
episode took six takes:**

- **Every episode sounds like a real show, not a recital of numbers.** Accuracy is the
  floor, not the goal: take 4 had every figure right and still lost to take 6, which
  explained the numbers. So a take is judged on its sound as well as its facts. The hosts
  explain *how* a number works in everyday words (a pooled rate as a tug of war, admitted
  versus enrolled as a shopping cart) and never *why* a school or university shows a pattern.
  The second is where invented claims came from.
- **A near-final take is fixed by editing its audio, not by regenerating.** When a line or
  two is wrong, cut it from the audio. A new take puts every verified figure back to chance.
  The splice uses only tools macOS already has, and the edited file goes beside the
  original.

The prompt levers, the checklist for judging a take and the editing method are in
[`.claude/docs/episode-craft.md`](.claude/docs/episode-craft.md). All three episode skills
point to it.

**`/episode-ideas` suggests what to make next.** It ranks new episode ideas from what the
app holds, parent-demand research (Reddit, local forums and press) and the calendar, and it
checks each idea against the **live feed**, since `podcastEpisodes.ts` trails every release.
A forum post is a demand signal and never a source of a fact. It suggests only.

**Its list is a running one** (user, 2026-11-26). Every idea not yet made carries into the
next run from `reports/episode-ideas/RUNNING.md` (gitignored). **When an episode is added to
`podcastEpisodes.ts`, or the user says one is published, remove its idea from that file.** See
[`.claude/skills/episode-ideas/SKILL.md`](.claude/skills/episode-ideas/SKILL.md).

## Suggesting new research areas — `/research-area-ideas`

`/research-area-ideas` suggests new research areas for the school pages. It reads what the
app already holds from `DATA-SCHEMA.md`, researches what parents ask on Reddit, local forums
and local press, sweeps every roster school's own website for what the app does not cover,
and ranks the candidates. **An area needs at least two schools that publish enough to fill
it**, and only a school's own official pages count as evidence. A forum post is a demand
signal: it guides the sweep and the ranking, and never counts as support or as a fact. It
suggests only: it writes no `source-material/`, starts no plan, and a new area still goes
through the UX-design standard below. See
[`.claude/skills/research-area-ideas/SKILL.md`](.claude/skills/research-area-ideas/SKILL.md).

## UX-design standard (required)

**Ingestion and research work enrich data only — they must never change the web app's UX
design.** This applies to the `ingest-source-material` skill and to any workflow, command,
or ad-hoc pass whose job is to incorporate new source material.

**Scope — this standard governs ingestion, not design work.** Design work driven by the
design project (a `design_handoff_*/` import, a `.dc.html` reference, or an explicit
request to build/restyle a section) is *expected* to change the UX and needs **no** advance
approval — the handoff itself is the approval. The same is true of any direct request to add
or restyle UI. The rule below exists so that *ingesting research* never silently grows the
interface as a side effect; it is not a general freeze on UI changes.

- **Allowed:** adding, correcting, and extending the data behind cards and sections the app
  already has; backfilling a school into an existing metric; mapping a new subtopic phrasing
  onto an existing metric key.
- **Needs the user's explicit approval first:** any new card, section, sub-section, stat
  tile, Compare row, metric key, or topic; any reordering of existing ones; any change to
  components, layout, or styling.

If the material seems to warrant a new card or sub-section, **prompt the user and explain
the reasoning** — what the material contains, why no existing card fits, and what the
addition would look like — then wait for approval. Land the data enrichment meanwhile and
report the deferred suggestion; never implement the UX change pre-emptively.

**⛔ An approved UX change is designed in the design project, and the project is kept in
sync with what ships (HARD rule, user 2026-11-21).** Once the user approves a UX change (a
new card, section, tile, Compare row or column, a component, layout or styling change), three
things happen, in order:

1. **Design it first** in the app's design project, the Claude artifact *Charlotte School
   Compare Website Design* (<https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd>, slug
   `61c27c59-5840-4642-8db0-3a225d662262`), in the file for the area or page it touches.
   It moved there from standalone Claude Design on 2026-12-04 (plan `designmove`); the old
   project `5da24575-…` is read-only.
2. **Build to that design.**
3. **Re-capture the changed files from the built app** (`design:capture` → `publish_files` →
   `design:verify`; see [`design-sync.md`](.claude/docs/design-sync.md)), so the project shows
   what shipped rather than the mock.

`/plan` writes all three into any plan with an approved UX change, and `/implement` runs them.
**If the artifact tools cannot list the project's files, stop and ask the user to reconnect
the Claude artifacts connector** before any UX work. Never design in a second artifact or a
scratch canvas, and never build the change undesigned. Data-only work in the same plan may go ahead meanwhile. A change that
*arrives* as a Claude Design handoff has done step 1 already, and still owes step 3. The reason
is drift: the project is the design reference for this app, and it is only worth reading while
it matches the live site.

## Internationalization standard (required)

The app uses `react-i18next`. Translation strings live **one file per language** in
`src/locales/<lang>.json`, so a translator can be handed a single self-contained file.
To add a language: copy `en.json`, translate the values (keys stay identical), then
register it in `SUPPORTED` and `resources` in `src/lib/i18n.ts`.

**Two text layers, deliberately handled differently:**

- **UI chrome** (nav, buttons, headings, labels, stat captions) — belongs in
  `src/locales/*.json`, reached via `useTranslation()`. Any new user-facing UI string
  MUST be added as a key rather than hardcoded in JSX.
- **Research content** (`src/data/**`, ~165k words of school prose) — deliberately NOT
  in the locale files. This content is regenerated by the ingest pipeline; putting it in
  translation JSON would desync every non-English locale on each ingest pass. When
  translated content is in scope, it should be locale-keyed at the data layer instead
  (e.g. `sportsPrograms/cannon.es.ts`), with English as the fallback.
- **Fetched news articles** (the Latest News section) — **NEVER translated, in any
  locale.** See the exception below; this is the one place the rule is switched off.

**⛔ THE ONE EXCEPTION: the Latest News section is never translated.**

Article headlines, dates and preview sentences render in the **source language on every
locale's page**, deliberately. This is not deferred work, not a bug, and not an oversight
— and it is stated here because an i18n pass reading only this file would otherwise
"fix" it:

- **It cannot be translated in principle.** The articles are fetched live from the
  school's own website at render time. There is no extraction step, no work file, no
  overlay, and no moment at which a translator could see a string — tomorrow's headline
  does not exist today.
- **It is a citation surface.** A parent matches a headline against the school's own news
  board, exactly as they match a tuition figure against a published page. The same
  reasoning that keeps figures copied char-for-char keeps headlines in the source
  language.
- **Render-time machine translation is explicitly rejected.** It would put unreviewed
  text on the page in nine locales with no native-speaker review possible.

The **chrome around** the articles ("Latest News", "Read the story", status and error
lines) is normal chrome and IS translated in all ten catalogs. Only the fetched content
stays English. **Never add this section to `i18n_topics.mjs`, the prose extractor,
`PROSE_TRANSLATED`, or any overlay** — it is not a research area and holds no `src/data`
prose. If a reviewer reports "the headlines are in English on the Spanish page", that is
correct behaviour.

**Student names in this section are allowed as fetched** (user, 2026-11-22). It is the one
exception to the Student-name standard, and it stops at the rendered section: a name never
moves from here into a file.

Adding a school's news is therefore always **single-phase**. See
[`.claude/skills/add-school-news/SKILL.md`](.claude/skills/add-school-news/SKILL.md).

**Section headings are split by the same test.** A heading that is identical for every
school is chrome and lives in `sections.*` in the locale files, rendered as
`data.xTitle ?? t('sections.…')` with the `xTitle` deliberately absent from the school's
data file. A heading that varies per school (`'Every acceptance, 2023–2025'`) is a research
finding and stays in the data. Never re-add a lifted `xTitle` during ingest — it pins that
heading to English. See "App-layer checklist" in the `ingest-source-material` skill.

**Numbers and currency go through `src/lib/format.ts`.** Tuition figures are authored
US-style in the research data (`'$28,500'`, `'$220K'`) and re-formatted at render time by
`localizeMoneyText()`, so a Spanish reader sees `28.500 US$` / `220 K US$`. Only the
presentation is localized — **the currency stays USD and the amount never changes**; no
figure is ever re-typed, so tuition data cannot drift between languages. Never hand-convert
a number in a data file to "translate" it.

**Shipped languages.** English, Spanish, Bangla (Bangladesh / Dhaka standard),
Haitian Creole, Telugu (Andhra Pradesh), French, Farsi (Persian, formal written
standard), Italian and Hindi are all complete — every topic and the chrome
catalog translated and live. No translation work is open.

**Hindi is the fourth non-Latin script and the second lakh/crore locale.** It
follows the **Telugu** line, not the Bangla one: `hi` is deliberately **absent**
from `FIGURE_SAFE_NUMBERS`, so `$3,683,971` renders `$36,83,971` with Western
digits and a leading `$`. The two lakh/crore locales sit on opposite sides of
that list for different reasons, and the distinction matters before citing
either as precedent — `bn` is on it for **digits AND grouping** (Intl emits
`৩৬,৮৩,৯৭১`, sharing no glyph with the school's published figure), while `hi`
faces **grouping alone**, since its digits are already Western. Hindi therefore
inherits Telugu's documented interaction: a stat tile and the prose beside it
can show one figure two ways (`$36,83,971` vs `$3,683,971`) — tiles regroup at
render, prose figures are never re-typed. Both are correct; see
`src/data/overlays/NOTES.md`. Hindi is LTR, so no bidi/isolate work applies.

**Devanagari breaks like Bangla, not like Telugu — the third distinct failure
mode for the same 43 caps-tracking rules.** Devanagari joins its letters under a
शिरोरेखा headstroke, so the Latin-caps tracking *cuts the stroke*, where Telugu's
vertically-stacked conjuncts survive it and only scatter between clusters.
Measured rather than eyeballed (rasterise `पाठशाला`, count contiguous ink runs
along the stroke row): 3 runs at tracking 0, **5 runs at 0.06em and above**, gaps
widening 3px → 12px. Line-height overlaps through 1.30 and first clears at 1.45;
Hindi ships 1.45 on headings and 1.6 at body. Scoping was verified **in a
browser across all nine locales** rather than by reading the built CSS — a
stronger check than prior rollouts used, and worth repeating.

**Hindi's register axis is how Sanskritized** — the analogue of Telugu's
grānthika/vyāvahārika and Kreyòl's French drift. It targets **मानक हिन्दी**, the
standard of a school circular, and deliberately avoids over-Sanskritized
शुद्ध हिन्दी (`कोर्स` not `अध्ययनक्रम`, `रिपोर्ट` not `प्रतिवेदन`). Domain loanwords are
written in Devanagari (स्कूल, कॉलेज, ट्यूशन) while searchable identifiers stay
Latin (`Upper School`, `GPA`, `AP`). **Hindi has a native-speaker review** — a
Hindi speaker read the rendered pages and accepted the prose (2026-08-23),
closing the Sanskritization-drift axis no automated check can reach. Hindi
therefore ships in the same reviewed position as every other locale. See
[`prose-translation-hi.md`](.claude/docs/prose-translation-hi.md).

**A stale command in every prior rollout doc, found during the Hindi pass.**
The per-topic loop the bn/te/fr/fa docs all quote includes
`check_figures.py --topic financial-aid-tuition`, which **never matched a file**
— the content extractor writes `financial-aid-tuition.content.<lang>.json`. It
failed loudly rather than passing silently, so nothing shipped unchecked, but
the documented command was broken for every locale. `check_figures.py` now falls
back to the `.content` spelling; a genuinely missing topic still exits 1.

**Farsi is the first RTL locale to translate its prose, and both print-outs
passed.** It ships in `TRANSLATED` + `PROSE_TRANSLATED` (PR #69). RTL was the
one real unknown, and the render layer holds: bidi-neutral figures
(`$3,683,971`, `2017–18`, `9.7%`) are wrapped in LRI…PDI isolates so they read
left-to-right inside a right-to-left paragraph, while strong-L Latin identifiers
(`AP Calculus BC`, `Upper School`) need no isolate. `fa` IS in
`FIGURE_SAFE_NUMBERS` — but on DIGITS alone (Eastern-Arabic numerals are
unmatchable against the school's own English figure), the opposite reason from
`bn`'s lakh/crore regrouping. Currency stays USD, amounts never re-typed. The
two Providence Day / Charlotte Latin print-outs (2026-07-31, 64pp + 60pp, fully
expanded) verified all of this. **Farsi has a native-speaker review** — a Persian
speaker read the rendered pages and accepted the prose (2026-08-01), which closes
the one failure mode no check reaches (register, naturalness, whether the prose
over-Arabizes). Farsi ships reviewed, as every locale now does. See
[`prose-translation-fa.md`](.claude/docs/prose-translation-fa.md).

**The first Farsi print-out found a print-path defect class worth remembering:
cards printed COLLAPSED.** Every research `<details>` printed as just its teaser,
so the financial-aid deep-dive and its figures never appeared — and a sticky
side-nav re-laid itself as a mangled RTL band across every page top. Neither is
language-specific; both were invisible to every checker because they are pure
print-media render bugs. Fixed in PR #71: an "Expand all" button plus
`@media print` rules that force every `.note-card > .note-card-body` to
`display:block` and hide `.dossier-nav`. **When adding the next locale, print a
school with the panels ALREADY forced open and confirm the deep-dive figures
actually appear** — a print-out of collapsed teasers reads as clean while
showing none of the part that breaks.

**French keeps its own separator but not its own grouping.** It is the first
locale to group with a narrow no-break space and trail the symbol
(`3 683 971 $US`), yet it is deliberately **absent** from `FIGURE_SAFE_NUMBERS`
— because its grouping is still 3-3-3, so the group boundaries never move and a
figure stays recognisable against its English source. That list exists for
lakh/crore *regrouping* (`bn`), not separator swaps; the precedent is Spanish,
which also diverges on separators and is likewise excluded. One knock-on:
`check_bn_numerals.mjs` only asserts the 3-3-3 shape for locales inside the
list, so it correctly stays silent about `fr`, and the per-topic
`check_figures.py` sweep is the real guard.

**Dates translate; their digits do not — and `npm run check:dates` enforces it in the
build.** `June 1-5` becomes es `1-5 de junio`, and the phrase around it (`by October 16`)
translates too. The only English date a translation may keep is one inside a quote it
keeps verbatim. First of the month is fr `1er`, it `1º` (never `1°`) and ht `1ye`. The
rule and its KEEP are in the "Dates and session labels" section of
`src/data/overlays/NOTES.md`.

**`check:dates` sees only extracted strings; `npm run audit:daterender` sees the page.** A
date in a field the extractor skips never reaches a work file, so it renders English in
every locale while `check:dates` passes. The audit loads every school, Compare and checklist
page in real Chrome in all nine prose locales and reports every English-form date outside
quotes, the Latest News section and verbatim tables. It found 54 per locale in the
admissions deadline strip, the stat tiles and one clubs service tile, all `value` fields now
promoted by path in `PATH_OVERRIDES` (plan `figuredates`). Like `audit:moneyrender`, it
needs `npm run build && npx vite preview`, so it is not in the build. By default it now
visits only what the branch changed since `main`, opening each changed card through its
deep link, and it switches to the full sweep by itself on any render-code change (plan
`auditscope`; `npm run audit:scope` prints the scope). Run `-- --all` after adding a
render site or a skipped field. It runs the installed Chrome with no window by default, so it never
covers the user's own browser (user, 2026-11-23); `-- --headed` shows the window.

**Percent signs stay unspaced in every locale, French included.** French
orthography wants `80 %` and `Intl` agrees — but these percentages are citations
a parent matches against the school's own page, the sweep reads the space as a
dropped figure, and `es`/`ht`/`te` all ship unspaced despite Spanish having the
same convention. The `%` travels with the digits.

**French inverts the Telugu leak shape, and needed its own checker.** Telugu
leaked via *a sentence wearing an identifier's clothes* — catchable by the skip
audit. French leaks the other way: `French III Honors` and
`AP French Language and Culture` are searchable course codes that, in French
only, read as translatable prose, sitting in the same file as
`A five-level French sequence.` which genuinely must move. Both are correctly
classified as prose, so no existing check could see the difference.
`scripts/check_fr_identifiers.mjs` (`npm run check:fr`) guards the 977 affected
strings.

**Coverage at 100% does not mean the page renders the language.** A shipped
overlay entry resolves only if its FNV-1a stamp still equals the hash of the
live English at that field path; otherwise the runtime falls back to English
**silently** — no error, no coverage change. Two checks cover this, and they are
not interchangeable: `scripts/check_runtime_resolution.mjs` (`npm run
check:runtime`) recomputes every stamp from the **work file's** `text`, which
catches a corrupted build step but *cannot* see English prose edited in
`src/data` after extraction — the work file and the overlay then agree with each
other and disagree with the app. `scripts/check_live_resolution.mjs` (`npm run
check:live`) walks the **live** modules and is the one that catches that.
Between them they are the last checks that run without a browser.

**`check:live` is a build gate, and the topic layout is defined exactly once.**
It was previously unusable: it carried its own six-topic map against the
extractor's nine, so four of the ten shipped overlay files were compared against
English that was never loaded, and it sat at a permanent **4,646 "unresolvable"
entries — every one a false positive**. A checker parked at a non-zero number
stops being read; the same failure mode already recorded above for
`check:sepdrift`. Fixed 2026-08-20 (PR #167): `scripts/i18n_topics.mjs` is now
the single source of truth for `TOPICS` / `ACCESSORS` / `EXTRA_LAYERS` /
`EXPORTS` / `SLUGS`, imported by the extractor and all three checkers —
**never re-declare any of them locally.** `check:live` also refuses to compare a
topic that contributed zero live English, reporting one wiring-bug line instead
of thousands of phantom stale entries, and it is chained into `npm run build`.

Two things this cleared up. The accessor modules (`courseOfferings.ts`,
`financialAidReports.ts`, `metricValues.ts`, `clubClusters.ts`,
`clubCatalog.ts`) **do** import under plain Node — the `import.meta.glob`
constraint that forces `gen_data_schema.mjs` to parse the `*Program.ts`
registries does not apply to them; and `clubClusters` / `clubCatalog` are
accessor **functions taking a slug**, so walking the bare export yields nothing
and reads as "this layer is empty". Widening the same list also un-blinded
`check_chrome_keys.mjs` and `i18n_audit_skips.mjs`, which had been auditing five
of nine topics.

**`FOREIGN_TOPICS` is now a verified claim, not a trusted one.** `check:live`'s
guard tells a maintainer facing a red build to add the offending topic to a
one-line allowlist in `check_live_resolution.mjs` — and nothing asked whether
that edit was honest. Adding `sports` turned a build-blocking gate green while
**silently dropping 995 shipped entries per locale** from the check: a
documented bypass inside a build gate, which is worse than no gate. Fixed
2026-08-20: every shipped overlay topic must now be accounted for by **exactly
one** of `TOPICS` (`i18n_topics.mjs`) or `FOREIGN_TOPICS` — being in both is a
contradiction and fails — and every `FOREIGN_TOPICS` entry is **positively
verified against the content extractor**: the topic must be one
`i18n_extract_content.mjs` will accept, and every shipped block hash must
reproduce from a fresh extract of `src/content/**` (70/70 today). A stale or
misspelled entry fails as stale rather than passing as a silent no-op. Note the
evidence is positive — *"this source was found in `src/content` and these blocks
were made from it"* — not the absence a typo also produces.

Three things travel with it. The extractor **cannot be imported** — it calls
`main()` at module scope, so `await import()` exits the *calling* process with
code 2; drive it as a subprocess and re-parse its `LIVE` map from source, the
same technique `check_live_all.mjs` uses for `PROSE_TRANSLATED`. The verification
run uses a throwaway `--lang __verify` because the extractor's carry-over branch
would otherwise **rewrite a real work file**. And the check is **not airtight and
cannot be**: gate 1 delegates "is this a real foreign topic" to that `LIVE` map,
so the bypass is now two files and self-contradicting rather than impossible —
whether a genuinely new extractor warrants an entry stays a human judgment.

**Correction: the content overlay does NOT hold "0 strings".** Both the
`checklive` plan and the old `FOREIGN_TOPICS` docstring said so; it holds **70
fully translated blocks per locale**. The error came from asking for `.strings`,
which that overlay does not have — it carries a `blocks` **object** keyed by
hash, written by a different builder than `i18n_build_overlay.mjs`. That shape
divergence is a *second, independent* reason the file is skipped, which is
precisely why nobody noticed the allowlist was unverified: two belts on the same
trousers, neither of them checked.

**Second correction, measured 2026-08-20: those 70 blocks were NOT "covered by
`check:runtime` but not by `check:live`."** That line — here, in the
`FOREIGN_TOPICS` docstring and in `chromeguard.md` — read as *the resolution gap
is open*, and it was wrong. `check:live`'s **gate 2** requires
`shipped ⊆ fresh extract of src/content/**`, and a hash is a stamp of the live
English, so it already fails the build on a live `src/content` edit
(`Platform: Clarity` → `ClarityX` exits **1** here and **0** under
`check:runtime`). Gate 2 was written to prove the allowlist entry is *honest*; it
does the resolution job under another name.

What was genuinely uncovered is a **different** failure — a block whose hash is
valid but whose translated value is empty, still English, or garbage. Both
checkers exited 0 on all three. **`check:live` gate 3 now closes it** (PR #171):
per shipped block it asserts the value is non-empty, not byte-identical to its
English, and — for English ≥80 chars — within 0.4–2.5× its length, bounds
calibrated against all 9 × 70 real blocks (observed 0.758–1.438) before being
enforced. It found **14 genuinely untranslated blocks** on its first run (`fr` ×5,
`hi` ×4, `it` ×5), all fixed in the same PR. Gate-3 findings report on their **own
exit path**: the remedy is to fix the translation, never to edit `FOREIGN_TOPICS`.
One hash is allowlisted as legitimately identical (`c4e4dc86`, a `---` rule);
the five Wayback tuition-quote blocks are deliberately **not**, because each wraps
its verbatim quote in framing prose that six or seven locales correctly translate.

**The residual gap was the same wrong-but-well-formed class across the *other*
nine overlays** — 11,341 entries per locale versus 70 here. **Half-closed
2026-08-21 (PR #172), and the half that is deliberately left open is the
interesting part.** `check:runtime` now applies the same two cheap rules to all
ten overlays — non-empty, and a length ratio for English ≥80 chars — and it is
**chained into `npm run build`** for the first time. Both rules were 0-finding
across all nine locales before being enforced, and the ratio constants
(`RATIO_MIN_LEN = 80`, `RATIO_LO = 0.4`, `RATIO_HI = 2.5`) are the *same* ones
`check_live_resolution.mjs` calibrated for the content overlay, re-measured here
rather than assumed to transfer: 38,691 pairs span 0.554–1.753, comfortably
inside them.

**The third rule — byte-identical-to-English — ships as a REPORT and must not
become a gate.** `--report-identical` (exit 0 always) finds **~2,200 per locale /
19,754 total**, and the overwhelming majority are legitimate keeps: course codes,
figure labels, grade bands. Enforcing it would park the build at ~2,200 findings
and make it the repo's **third** permanently-red checker after `check:sepdrift`
and `check:live`-at-4,646 — a failure mode this file already records twice.
Collapsed by identity there are 2,756 distinct `(topic, hash)` pairs, and the
band is what separates keep from leak: **1,499 are identical in all 9 locales**
(consensus keep) while **344 sit at 1–2 locales** (leak-shaped). Triaging those
344 is a separate pass; do not flip the report to exit 1 to force it.

**Two smaller things fixed alongside, both of the pass-by-doing-nothing kind.**
`workEnglish()` read only `w.sections`, but the nine `src/data` work files key
their units under **`strings`** — so it returned an **empty Map** for all nine,
and any check built on it would have verified zero pairs while reporting success.
And `check:runtime`'s `byStamp` skipped every unit with a falsy `t`, which would
have reported the repo's one legitimately-empty pair (`financial-aid-report`
`811c9dc5`, English `""` and translation `""` in all nine locales) as *orphaned*
if the build ever shipped it. The empty rule tests **the English**, never a
hardcoded hash — a hash exemption breaks the moment its English is edited, which
is also why there is **no hash allowlist** here at all.

**The day vocabulary is chrome, is closed, and is no longer weekdays-only.**
`day` / `days` / `dayFilters` are skipped by the prose extractor on the promise
that the UI renders them from a locale key. `'Half day'` — a duration, not a
weekday, used because Charlotte Catholic publishes no weekday pattern for its
camps — had **no such key**, so `dayLabel()`'s `defaultValue` returned raw
English on that filter chip in all nine locales. The raw value is now **slugged**
into the key (`'Half day'` → `afterSchool.day_Halfday`, via
`v.replace(/[^A-Za-z0-9]/g, '')`) so a value with a space or punctuation still
resolves; the slug is defined identically in both `dayLabel()` copies
(`SummerPrograms.tsx`, `AfterSchool.tsx`) **and** in `check_chrome_keys.mjs`,
which must compute the same key the component looks up. Every member needs a key
in **all ten** `src/locales/*.json` catalogs. Only the *label* is translated —
the English token stays the state value, because `days` and `dayFilters` are
compared by value for filtering, exactly as `'All'` already works.

**`npm run check:chrome` is the gate, and it now reads all ten catalogs.** It
previously read **only `en.json`**, and it is one of just two scripts under
`scripts/` that read `src/locales/` at all — so **nothing in this repo verified
that a chrome key existed in the other nine catalogs.** A key added to `en` and
forgotten elsewhere passed every check while rendering English to every
non-English reader: the same silent-fallback class one layer up. It parses
`TRANSLATED` from `src/lib/i18n.ts` rather than hardcoding the list, and reports
two states on **separate exit paths** — a key missing everywhere (a broken
promise, exit 1) versus present in `en` and awaiting translation (named in full,
exit 0). That split is what lets an English-first Phase 1 ship green without the
gate going quiet.

**The figure sweep cannot see a separator swap — run `check:sepdrift` too.**
`check_figures.py` NORMALISES 3-3-3 group separators before comparing, so a
figure that kept its digits but swapped separators (`20,642` → `20.642`,
`4.33` → `4,33`, GPA `0.5` → `0,5`) reads as a match. Those are still forbidden
re-typings: a figure is copied **char-for-char** from its English source,
because a parent matches it against the school's own page. 64 such re-typings
shipped past the sweep during the Italian rollout, concentrated in
`college-support` GPA decimals. `scripts/check_sep_drift.mjs`
(`npm run check:sepdrift -- --lang <code>`) closes it by requiring every
separator-bearing numeric token in a `t` field to appear verbatim in that
entry's English `text`. It matters **more** for a lakh/crore locale, not less:
because `hi`/`te` regroup at render time, the data must still store the English
3-3-3 figure, so a work file containing `$36,83,971` has hardcoded a regrouping
the render layer would then apply a second time.

**166 such re-typings shipped in `es` and were fixed 2026-08-19** (PR #159) —
GPA scales (`4.33` → `4,33`), quality points (`+0.5` → `+0,5`), quintile spreads
and, worst, `1,213` AP exams rendered `1.213`, which reads as *one point two one
three*. They predated the checker and had sat at 178 for months.

**Neither figure check sees a figure that was re-typed in place — run `check:digits` on
new translations.** `check_figures.py` asks whether each figure is present, and
`check:sepdrift` inspects only separator-bearing tokens. So the Hickory Grove rollout
(PR #423) passed both with `11/17/25` written `17/11/25`, `4 and 6 p.m.` written
`16 h et 18 h`, and Arabic counts spelled out as words. `scripts/check_digit_tokens.mjs`
(`npm run check:digits`) compares the multiset of atomic numeric tokens in each `t` with
the one in its English `text`. Ranges are split, so "de 9:30 a 11:00" still matches
`9:30–11:00`.

**It is a report scoped to new work, and must stay that way.** Over every shipped unit it
flags **1,209 of 138,465**, and the large majority are deliberate, native-reviewed
renderings: `Grade 6` → "Sexto", fr `9h30`, it `13:30`, `1.5-hour` → `90 minuti`. Gating on
that would park the build red. By default it compares only units whose stamp is new since
`main` (`--base <ref>` to change it, `--all` to audit everything) and always exits 0. On the
#423 rollout it compares 1,773 units and reports 3.

**Units are NEVER converted — settled 2026-08-24, and the `CONVERSIONS`
allowlist is gone.** `es` alone used to render `53,000 sq ft` as `4.924 m²` and
`6-foot-10` as `2,08 m`; the other eight locales kept the English figure. That
one-locale state was the only indefensible option, and the question is now closed
in the direction the rest of the project already pointed: **a figure is copied
char-for-char from its English source, units and all**, because a parent matches
it against the school's own published page. Charlotte Latin publishes
"53,000 sq ft"; `4.924 m²` matches nothing a Spanish-reading parent can find.

Deleting the allowlist **tightens** the checker rather than loosening it — with
nothing left to forgive, any future `4.924 m²` is a finding again. Do not re-add
one. The cost is accepted deliberately: a Spanish reader loses a genuinely useful
conversion.

**The revert found 26 converted entries, not the 17 a scan for `m²` and metres
suggested** — because conversion was never only about area. Three whole unit
families were invisible to that pattern: **pounds→kilograms** (wrestling weight
classes, `175 lbs` → `79 kg`, and dumbbell loads), **acres→hectares**
(`128-acre campus` → `52 hectáreas`) and **inches→centimetres** (a stage
`raised 42 inches` → `107 cm`). Only 13 of the 26 ever tripped `check:sepdrift`,
because it inspects **separator-bearing tokens only** — `502 m²` and `79 kg` have
no separator and flagged nothing. The lesson generalises past this plan: **an
allowlist is a lower bound on the population it forgives, never a census of it.**
Work from a scan of the data. See `.claude/plans/unitrevert.md` and its committed
worklist.

**French has a native-speaker review.** French speakers read the rendered pages
and accepted the prose (2026-07-30) — register, hedge strength, and the choice
to leave `Upper School` and `French III Honors` in English. French therefore
ships reviewed, as every locale now does.

**Its two print-out rounds found four defects, three of them cross-locale, and
every automated check had passed on all four.** Charlotte Latin (65pp) found a
`18 h 00` clock tile, prose money that never localized, and a hardcoded `US$`
symbol; Providence Day (80pp) found the topic-header stat tiles rendering raw.
Three separate render paths were bypassing `localizeMoneyText()` — invisible to
English readers by construction, which is why no checker saw them. Two new
checks now close that class: `npm run check:currency` and `npm run check:money`.

**`check:moneytext` is the only check that runs the REAL `format.ts`** (copied
beside a stub `i18n.ts` and imported under plain Node), over every money-bearing
string in the work files and `src/data`. It asserts rendering never eats the
punctuation after a figure or the trailing zeros of cents — both shipped for
months in every locale, English included (`$250, non` → `$250 non`, `$11.50` →
`$11.5`), because every other money check mirrors the logic or audits call
sites. It also fails when a locale that writes its symbol last prints it before a
magnitude word (`55 US$ millones` for `55 millones de US$`, plan `moneywords`); a new
form of the word goes in `MAGNITUDE` in `format.ts`, and a new such locale needs a row
there plus `MAGNITUDE_WORDS` and `EXPECTED` rows in the check. It is chained into `npm run build`. Do not replace it with a mirror.

**`npm run audit:moneyrender` is the render-site guard.** It loads every school,
Compare and checklist page in real Chrome in `es`/`fr` — where a localized figure
never has a leading `$` — and reports every `$<digit>` that reached the screen. It
found 316 across 26 sites that `check:money`'s identifier grep could not see,
because the fields were called `label`, `text` or `detail` (Trinity's
`Comida (FLIK) — por menú · $11.50` sat two lines from `11,50 US$`). Run it with
`-- --all` after adding a render site or a locale; it needs `npm run build && npx vite
preview`, so it is not in the build. By default it visits only what the branch changed
since `main`, through card deep links, and falls back to the full sweep on any
render-code change (`format.ts` included). Like `audit:daterender`, it runs with no window unless
given `--headed`.

**Telugu keeps native lakh/crore grouping** — it is deliberately absent from
`FIGURE_SAFE_NUMBERS`, the opposite of the `bn` line, so `$3,250,000` renders
`$32,50,000`. This makes it the first locale where a stat tile and the prose
beside it show the same figure two ways (`$36,83,971` vs `$3,683,971`): tiles
are regrouped at render, prose figures are never re-typed. Both rules are
intentional and neither was changed; the interaction is written up for a
reviewer in `src/data/overlays/NOTES.md`.

**Telugu has a native-speaker review.** A Telugu speaker read the rendered pages
and accepted the prose (2026-07-29). That closes the one failure mode no check in
this repo can reach — register, naturalness, whether the wording drifts toward a
formal/Sanskritized style a parent would not use. Telugu ships reviewed, as
every locale now does.

**Every shipped locale now has a signed-off native-speaker review.** Haitian
Creole was the last one outstanding: it originally shipped **accepted without a
review** (2026-07-29), leaving its register — specifically whether the prose
drifts toward French — unchecked by a speaker. A Kreyòl speaker read the
rendered pages and **accepted the prose (2026-08-23)**, working from the
soft-spot list in `src/data/overlays/NOTES.md`, which was written for exactly
that pass.

That closes the one failure mode no automated check in this repo can reach —
register, naturalness, whether the wording drifts toward a neighbouring
language or an over-formal register.

**Every shipped locale now has a signed-off native-speaker review.** Italian
was the last one outstanding and closed **2026-08-23**, the same day as Kreyòl
and Hindi. All nine prose locales — `es`, `bn`, `ht`, `te`, `fr`, `fa`, `it`,
`hi`, `ar` — ship reviewed. **There is no unreviewed precedent left to cite**;
a future locale is unreviewed only until its own review lands.

**One asymmetry worth knowing before treating Italian as a model.** Unlike every
other locale, `it` has **no rollout doc** (`.claude/docs/prose-translation-it.md`
does not exist), **no soft-spot block** in `src/data/overlays/NOTES.md`, and **no
recorded register axis** — where the others each named theirs before shipping
(Bangla's Dhaka/Kolkata, Kreyòl's French drift, Telugu's grānthika/vyāvahārika,
Hindi's Sanskritization, Farsi's over-Arabizing). Its review was therefore
accepted without the written agenda the others gave their reviewers. That is a
weaker evidence base, not a defect — but do not copy Italian's *process* when
adding a locale; copy Telugu's or Bangla's.

To add a language, follow the rollout docs rather than re-deriving the method:
[`prose-translation-bn.md`](.claude/docs/prose-translation-bn.md) is the worked
example for a non-Latin script and
[`prose-translation-ht.md`](.claude/docs/prose-translation-ht.md) for a Latin
one (each opens with a START HERE block), and
`prose-translation-architecture.md` holds the language-independent mechanism.
[`prose-translation-fr.md`](.claude/docs/prose-translation-fr.md) is the most
recent and the only one whose §1 register rule **inverts** an earlier doc's:
for Kreyòl, drifting toward French was the failure mode to avoid; for French
that same output is simply correct. Read a prior doc for the *method*, never
for a register rule to inherit unexamined.

**A browser print-out is a required step, not a formality.** Every defect found
after the data read 100% has been render-layer, and the last two were not even
specific to the language being added:

- Both Bangla numeral bugs (digits, then lakh/crore grouping).
- An English footer disclaimer in `src/App.tsx` — bare JSX text, shipping to
  *every* non-English locale, invisible to grep and to all five checkers.
- `localizeMoneyText()` branching on `lang().startsWith('en')`, so `3.25 M US$`
  rendered beside `$36,500` on one Kreyòl page. Placement now comes from
  `Intl.formatToParts` (PR #61).

The last two share a shape worth watching for: **code that treats "not English"
as one bucket.** It survives while every added locale matches that bucket, and
breaks on the first that does not.

Run the print-out on **two** schools — Charlotte Latin exercises flag-chip and
hedge paths Providence Day never touches — and in a **real browser**. A headless
render passed Latin clean; the 65-page browser print-out found the currency bug.

**The recurring leak shape: a sentence wearing an identifier's clothes.** Four
print-out defects, three of them this: a hedge in a proper-noun field
(`ensembles`), a hedge in a sport column (`Not published`), a caveat in a citation
slot (`Staff backgrounds partly from…`). Each field was classified correctly for
the values it held when it was classified, and each later gained one value that
was prose. When adding a locale, grep the *rendered* page for English sentences in
**table cells, chips, and source lines** — the places where a short label passes
for a code. That is where all of them lived.

**A skipped field can be right about 12 values and wrong about the 13th.**
`ensembles` is classified "proper noun — ensemble name", correctly — except for
one hedge sentence that therefore shipped as English to all four non-English
locales. `i18n_audit_skips.mjs` would have flagged it, but collection stopped at
8 values per field and it was the 9th of 55, so the audit passed clean. The cap
now applies only to display. Beware any check whose sample size doubles as its
coverage.

**Expand the collapsed panels, and check an unabbreviated 7-digit figure.** A
default school page renders ~17k characters; with every `<details>` opened it is
~152k, and the financial-aid sections holding the large figures are collapsed on
load. `$3.25M`-style tiles prove nothing about digit grouping — only figures like
`$3,683,971` do. Skipping either step makes the print-out report clean without
having looked at the part that breaks (Telugu, 2026-07-29).

**PARTLY-OPEN DEFECT — English strings in figure/identifier fields.** Surfaced
by `i18n_audit_skips.mjs` during the French rollout. Re-measured 2026-08-19; the
original table was wrong in three ways, so the corrected one is below. Two rows
are now **fixed**, four are **deliberately left**:

| Value | Field | File | Status |
|---|---|---|---|
| `The 2023–24 peak`, `The 2025–26 decline` | `seasonDetail[].program` | `sportsPrograms/davidson-day.ts` | **FIXED 2026-08-19** — framing moved into the adjacent `text`, which is extracted; `program` is now the bare season (`2023–24`) |
| `Football — Estep era`, `Football — James era` | `bars[].program` | `sportsPrograms/charlotte-christian.ts` | **FIXED 2026-12-06** — every win-% bar became the last three seasons (plan consistency7): the Estep-era bar was removed and the James-era bar is now plain `Football` |
| `2 years`, `1 credit` | `value` | `artsPrograms/cannon.ts`, `davidson-day.ts` | left — figure field |
| `15-yr (2024–25 profile)`, `15-yr (2021–22 profile)` | `year` | `collegeSupportPrograms/charlotte-christian.ts` | left — figure field |

**Three corrections to the original entry.** It said `program` is "a genuine sport
name for 23 of 27 values"; the real counts are **2 editorial of 34** at
`seasonDetail[].program` and **2 of 42** at `bars[].program` — two separate paths,
not one field. It listed `(2021–22 profile)` where the actual value is
`15-yr (2021–22 profile)`. And it **omitted `Football — James era`**, which has the
identical defect.

**Why the remaining four are left, on purpose.** `bars[].program` is a chart bar
label whose siblings are `record`/`pct`/`tag` — there is no adjacent prose field to
move the era phrase into, so the only fix is promoting the path in `PATH_OVERRIDES`,
which would newly extract **40 sport names** into nine locales to translate 2
strings. The `value` and `year` rows are figure fields holding a unit word
(`2 years` sits beside `22`, `1 AP`, `298`, `89%`, `11,486 sq ft`); treating them as
prose means extracting every figure in the app. Both are judged not worth it —
recorded as a decision, so a later pass does not re-litigate them as bugs.

Rules of thumb: never concatenate sentence fragments — use interpolation
(`{{count}} schools`) so word order can change per language. Use i18next's `count`
option for anything pluralized rather than hand-rolling `s` suffixes.

## Search-indexability standard (required)

The site is a client-rendered SPA, but every indexable page is **pre-rendered to a real
file** at build time so crawlers and link-preview scrapers get real HTML. Live since
2026-08-06 (PRs #105–#108).

**The whole surface is generated from `src/data/schools.json` — do not hand-write any of
it.** `scripts/seo_routes.mjs` is the single route list; `prerender.mjs` writes the pages,
`gen_seo_files.mjs` writes `robots.txt` + `sitemap.xml`, and `check_seo.mjs` asserts they
agree. All three are chained into `npm run build`, so **adding a school automatically adds
its pre-rendered page, its sitemap entry and its `hreflang` alternates.** Verified by
experiment, not assumed.

**Run `npm run check:seo` after anything that touches routes, `<head>`, or the school
list.** It fails the build when a route has no pre-rendered page (the failure mode is
silent otherwise: the SPA keeps working for anyone who clicks in, while deep links 404),
and it also catches a page under the byte floor, a duplicate or still-default `<title>`,
a missing/oversized meta description, a canonical that disagrees with the sitemap, and a
`LOCALES` list that has drifted from `TRANSLATED`.

Four things that are **not** automatic:

- **A new ROUTE** (not a new school) must be added to `ROUTES` in `seo_routes.mjs`, or it
  is unreachable by deep link. `check:seo` cannot catch a route it was never told about.
- **`LOCALES` in `seo_routes.mjs` is a hand-kept mirror of `TRANSLATED`** in
  `src/lib/i18n.ts`. Shipping a locale without updating it under-advertises the language.
  `check:seo` DOES catch this — it re-parses `TRANSLATED` and fails on drift.
- **Meta descriptions are composed** in `src/lib/head.ts` from school and topic names, so
  adding a topic lengthens every one of them at once. They must stay ≤160 chars or search
  engines truncate them; `check:seo` enforces both ends of that budget.
- **`npm run deploy` is the user's call, every time** — see the publishing standard below,
  which is a hard boundary rather than a detail of this section. One technical note that
  belongs here: `Published` in the deploy output is **not** the same as the GitHub Pages
  *build* finishing — check
  `gh api repos/OWNER/REPO/pages/builds --jq '.[0].status'` before believing a live URL
  404 means something is wrong.
- **There is a SECOND deploy target that `npm run deploy` does not touch:** the Cloudflare
  Worker in [`workers/news-proxy/`](workers/news-proxy/), which relays the Latest News
  fetches (school news boards send no CORS header, and this site has no backend). It is
  deployed separately with `wrangler`, and it needs redeploying **only** when
  `worker.js` changes — in practice, when a school is added to its `ALLOWED_HOSTS`
  allow-list. A school registered in `src/lib/news/sources.ts` but missing there fails
  with `403 Host not allowed`, which renders as the news section's error state and looks
  exactly like a parser bug. That step needs a Cloudflare credential from the user, so it
  cannot be completed unattended; the procedure and its traps are step 5b of
  [`add-school-news`](.claude/skills/add-school-news/SKILL.md).

**Path URLs are canonical; the hash router is a permanent compatibility layer.** Shared
`#/school/…` links are already in the wild (Facebook is the #2 referrer), so `parse()`
keeps its hash branch and `src/main.tsx` rewrites legacy URLs to the path form on load.
Never remove the hash fallback.

### Card deep links

**Every research card on every school page has a shareable link:
`/school/<slug>/#<area name>/<card name>`.** It scrolls to that card and opens it. Live
example: `/school/providence-day/#sports/the-college-pipeline`. The naming rule is a
**HARD rule set by the user (2026-11-13)**:

- Both halves are the **English name exactly as the page shows it** for that school,
  per-school title variants included. The same English link works on every locale
  (`?lang=es#sports/the-college-pipeline`).
- `-` between words, `&` becomes `and`, apostrophes are removed, accents are stripped, and
  all other punctuation is dropped. So `Coaching: Pedigree & Continuity` becomes
  `#sports/coaching-pedigree-and-continuity`.
- The area half is the area's **name**, never its slug: `#global-exposure/…`, not
  `#international-travel/…`. `#<area name>` alone, or a card the school does not have,
  lands on the area's section.
- `linkName()` in `src/lib/cardLink.ts` defines the rule, and nothing else does. Each id
  comes from the same label call that renders the title, given the English translator.

The browser audits (`audit:daterender`, `audit:moneyrender`, `audit:mobile`, `audit:rtlpunct`)
navigate by these links: `scripts/audit_scope.mjs` maps a branch's changes to cards and loads each one
as `/school/<slug>/#<area>/<card>`.

**The address bar follows the reader's clicks, quietly** (user, 2026-11-14, replacing the
earlier "read the hash, never write it" rule). Opening a card shows its link, closing it
goes back to `#<area>`, an area chip shows `#<area>`, and Welcome Video / Latest News
clear the hash. Every write goes through `showLinkInUrl()` → `quietReplaceUrl()`:
`replaceState` only, never `pushState` (Back would step through every card) and never
`location.hash` (a history entry plus a `hashchange`). A load and `openFromHash` still
never write, and nor do scroll or "Expand all".

**The canonical link carries the hash too, at runtime.** The share sheet in iPhone
Safari and Chrome (and Chrome on Android) shares `<link rel="canonical">`, not the address
bar. So a card link shared from a phone used to land on the bare school page (user report,
2026-11-14). `syncCanonicalHash()` in `src/lib/canonicalHash.ts` copies `location.hash` onto the
canonical on load, after every `showLinkInUrl()` and on `hashchange`. The pre-rendered HTML
keeps the bare canonical, so search and `check:seo` are unchanged. `audit:cardlink` asserts
the canonical follows every load and click. Desktop copy-from-address-bar never showed it.

**Never call a raw `replaceState` after startup.** The beacon (2026.10.1, `"spa": true`)
counts every same-document navigation as a page-view wherever the Navigation API exists,
`replaceState` included. The inline `<head>` guard in `index.html` stops only writes made
through `quietReplaceUrl()` (src/lib/analytics.ts), and it works only because it registers
before the beacon. The same helper fixed two older double counts: `pushRoute()`'s replace
half (every in-app navigation to a URL with a query: `?lang=`, Compare) and the language
switch. So the dashboard dropped there after the fix, which is the count becoming correct.
`npm run audit:pageviews` counts real beacon POSTs (needs `npm run build && npx vite
preview`): 1 per load, 0 per card/chip click or language switch, 1 per in-app navigation.

**A renamed card or area keeps its old link, forever.** The name *is* the link, so a
rename changes it. The old name goes into `src/lib/cardLinkAliases.ts` as a former name,
and its entries are **never deleted**. `npm run check:cardlink` (in the build) snapshots
every English name source in `scripts/card_link_names.json`. It fails on a rename with no
former name, printing the exact line to paste. It also fails on an alias deleted since
`main`, or on an `*_CARDS` / `TITLE_OVERRIDES` title with no `cards.*` key in `en.json`.
After adding the alias, run `npm run check:cardlink -- --update`.

**The `#topic-<slug>` section links stay working permanently**, as a second way in. The
user shares `/school/providence-day/#topic-sports`. Never rename the `topic-<slug>`
section ids. These links also go through `openFromHash`, which re-aims them with
`scrollToSection` once the research has rendered (user, 2026-11-13). The browser's own
fragment scroll fires before that. Left alone, the first area under Latest News drifted
340–640px as the news loaded, and some areas never scrolled at all. That was measured on
the live site.

`npm run audit:cardlink` (needs `npm run build && npx vite preview`, not in the build) runs
headed Chrome over every card on every school, plus every area and `#topic-` link. It
checks that the id equals the visible name, that the target lands in view (a card also
opens), that the URL follows card and chip clicks, and that there are 0 `pushState` calls.
`npm run audit:cardlink -- --list` prints
every card link.

**A crawler check is a browser check.** Two defects here shipped past every source-level
check because they were pure render-layer: pre-rendered English markup flashing to
non-English readers (fixed by hiding `<body>` pre-paint — measure `visibility`, NOT the
DOM, which transitions identically either way), and page-view URLs fragmenting Cloudflare's
dashboard. See `.claude/plans/seo.md` and the memory notes for both.

## Git workflow standard (required)

**All work lands through a feature branch and a pull request. Never commit directly to
`main` — no exemptions.** Restated emphatically by the user on 2026-08-24 after a
docs-only violation: there is no "it's just a doc / just the plan index / just one line"
carve-out. Commits on `main` through `fc5336b` predate this decision and are not a
precedent.

- **Merging your own PRs is pre-authorized.** Open the PR, then
  `gh pr merge --squash --delete-branch` without asking. **Publishing is not** — see the
  publishing standard below.
- **After merging, check out `main` and pull**, so the next branch starts from the merged
  state.
- **Pass PR bodies via `--body-file`, never a heredoc.** A shell heredoc mangles backtick
  spans and breaks on apostrophes inside quoted text.

**Never run `git add -A` or `git add .`. Stage explicit paths.** The working tree is shared
with the user, who may be editing or generating files in parallel; `git add -A` sweeps
those into a commit whose message describes something else, and merging it puts unreviewed
code on `main`. This has happened twice: PR #218 swept in four app files the user had
generated in parallel (~420 lines, merged sight-unseen), and PR #219 swept in a scratch
test file. Run `git status --short` **before** committing and confirm every staged path
belongs to the change you are describing.

**`git push` can silently no-op.** It has reported `Everything up-to-date` while the remote
branch sat on an *older* commit — after which `gh pr create` fails with the misleading
"No commits between main and <branch>", which reads like a branching mistake rather than a
failed push. Verify with `git rev-parse HEAD` against `git ls-remote origin <branch>`, and
when they disagree push the SHA explicitly:
`git push origin <sha>:refs/heads/<branch> --force`.

## Publishing standard (required)

**`npm run deploy` publishes to the live public site
[charlotteschoolinsights.com](https://charlotteschoolinsights.com). Never run it unless
the user asks for it in that moment.**

Merging is not publishing. Under the standing PR workflow, opening and squash-merging a PR
needs no permission — **publishing is a separate act with a separate owner.** Merged work
is expected to sit on `main` until the user chooses to release it.

- **A deploy authorization is scoped to that ONE deploy and does not carry forward.** Not
  to the next change, not to a follow-up fix minutes later, not to an obviously-related
  tidy-up. Each publish needs its own fresh instruction.
- **A general "go ahead", "ship it" or "sounds good" on a task is not deploy permission.**
  It must be a specific instruction to deploy or publish.
- **Finish by stopping.** Merge, then say "merged — ready to deploy whenever you want it",
  and end the turn. Do not deploy because the work is done, green, reviewed, or small.

**The known failure mode is momentum, not judgment.** This rule gets broken inside a fast
commit → PR → merge → verify loop, where `deploy` gets swept along as if it were the last
step of shipping. An authorized deploy *earlier in the same session* makes the slip more
likely, not less — the permission feels like it is still in force. It is not.

**Concrete guard: `npm run deploy` must never appear in the same command as `gh pr merge`,
or chained after a merge or a `git reset`.** Being about to type it there is itself the
signal to stop.

This has been broken more than once (2026-08-16, and twice on 2026-08-28), each time by an
agent that had already read the rule. Reading it is not the same as applying it under
momentum, which is why the mechanical guard above exists alongside the principle.

The Cloudflare Worker in [`workers/news-proxy/`](workers/news-proxy/) is a **separate
deploy target** with the same standard: it is the user's call, and it additionally needs a
credential only they can supply.

## Presentation and content conventions (required)

Small standing rules that are easy to violate by accident and expensive to unpick later.
Each was set after a real defect.

- **Percentages are whole numbers.** `~50%`, never `~½` or `50.4%`. They are citation
  figures a parent matches against a school's own page.
- **Citations carry the URL, not just the publisher name.** The app auto-links URLs in
  research notes, so a name-only citation renders as dead text — and it hid stale data
  once, because nobody could click through to notice the source had moved.
- **A high school's homepage link comes from one file: `src/data/highSchools.ts`.** The
  user set this 2026-11-02, for the Cup table, the High School Placement list and any
  future place. Never add a second URL list: resolve the name with `highSchoolUrl()`, and
  add a missing school to `HIGH_SCHOOLS` and to `High School Destinations.md`. A school
  with a page here links to that page. The one other store is `homepageUrl` in
  `src/data/brands.ts`, behind each roster school's own page header. Citations to a deep
  page on a school's site stay with the card that cites them.
- **No school logos or crests anywhere** (user, 2026-12-03: we may not hold the rights).
  A school is represented by its name, its brand color and our own monogram badge
  (`SchoolBadge`, from `initials` + `color` in `src/data/brands.ts`). Never add a school's
  mark to `public/`, a data file, a design file or the structured data; `Brand` has no
  `logo` field, so `tsc -b` rejects one. Photos and the school's own embedded video are a
  separate question.
- **The real logo always stays.** Never substitute a design-mock mark (e.g. the blueprint
  "CS" square) for `public/logo.png`, even when following a design handoff that shows one.
- **Research bookkeeping is dev-only.** Text about our own research (what a search
  returned, what we could not confirm or open, how we reconciled or derived a figure, a
  field or marker we set) goes in a `kind: 'verify'` flag or a `toVerify` cell, which render
  on the dev server only, never in prose. Parent-facing text says what the *school*
  publishes or does not; a stale, estimated or third-party figure stays visible. Use
  judgment per item; the test is whether a parent reading it would think the site is
  unsure of its own data (user, 2026-11-05). See §6 of `DATA-SCHEMA.md`.
- **Research-area cards carry no kicker line** — no `1a ·` numbering, no
  `Topic 01 of 07` counters.
- **When adding a school, mirror the RICHEST existing school's card structure**
  (Providence Day, Charlotte Latin, Cannon — the ~96%-fill schools), never the most
  recently added one. Reaching for the freshest example is natural and silently caps the
  new school at a thin school's depth. Reduce below that full structure **only** where the
  new school's data is genuinely unpublished — at which point the zero-items rule applies
  and the card is omitted entirely rather than shipped empty.
- **American spelling.** Parent-facing English uses American spelling (`program`,
  `enrollment`, `center`, `math`, `judgment`). Quotes, official names and proper
  nouns keep their own spelling (`IB Diploma Programme`, `Centre College`); `theatre`
  and `theater` are both fine. The map and the kept names live in
  `scripts/plain_language.json`; the hook flags new British forms and
  `npm run check:spelling` fails the build on any.
- **NEW flags expire on their own** (plan `newflags`, 2026-12-19). A NEW tab marks a new
  research area (header chip and side contents list), a new card, a new school card on the
  home page ("New school"), a new "What you can compare" cell and the Start Here banner. Every card of a new area
  is flagged with it. One registry, `src/data/newContent.ts`, holds each entry with
  `addedOn`, the UTC date of the merge on `main`; each flag shows for `NEW_FLAG_DAYS = 30`
  (`src/lib/newContent.ts`) and is gone from 00:00 UTC on day 31, decided in the browser
  with no redeploy. The prerender and the design capture set `__cscHideNewFlags`, so no
  static page or design file carries one. The Start Here banner also has a BETA tab, which has no end
  date and stays until the user asks for it to come off (user, 2026-12-29). **When a plan adds a school, an area for a
  school, a card to an area the school already has, or a Compare cell, it adds the entry
  in the same PR.** `npm run check:newcontent` (in the build) validates entries and
  suggests missing school, area and Compare-cell entries (never a card entry); `npm run audit:newcontent` checks day 1 / day 31 in a browser.

## Plain-language standard (required)

**The reader is an average parent**, not an educator, a researcher or an admissions
officer. English is the source for nine translations, so an unclear English sentence
becomes nine unclear sentences nobody here can read to fix.

- **Reading level: 8th–10th grade** (Flesch–Kincaid). Rewrite a passage above grade 10
  rather than defend it. Proper nouns and published figures are the only good reason
  for a long word.
- **Short sentences.** Aim for 15–20 words and never go past 30. One idea per sentence.
  A run of more than three items becomes a list.
- **Explain a specialized term the first time it appears, or replace it.**
  "Matriculated" → "enrolled". When the term is the right one (a school's own program
  name, a step a parent must recognize, like "Early Decision"), keep it and explain it
  in parentheses right after.
- **Concrete numbers over vague words.** "38 of 112 seniors", not "many". "$4,200", not
  "affordable". "Since 2019", not "long-standing". Figures are still copied
  char-for-char from their source.
- **Speak with the school (user, 2026-12-24).** Write the way a person who knows the
  school would tell a parent about it: say what it offers in our own natural sentence, and
  credit the school lightly. Never hold up a scrap of its wording as evidence. Not "The
  school adds “numerous other neighborhoods.”" but "The school also mentions stops in
  numerous other neighborhoods." The quote marks can read as doubt. **Quote only when the
  exact words matter:** a statement of faith, an official name, a policy or disclaimer a
  parent needs word for word, or an Ask the School question where two pages disagree. The
  rewrite states only what the school said: a figure stays char-for-char, and a condition
  ("space permitting") stays a condition.
- **The jargon list and the thresholds live in one file,**
  [`scripts/plain_language.json`](scripts/plain_language.json): matriculation, rigor,
  pedagogy, holistic review, yield rate and more, each with the plain word to use
  instead. Add a term there, never here.

**Scope: parent-facing English prose only.** That means the `src/data/**` fields the i18n
extractor classifies as prose (`classifyField` in `scripts/i18n_fields.mjs`), the live
`src/content` blocks, and `src/locales/en.json`. It does not cover code, comments,
dev-only text (`kind: 'verify'` flags, `toVerify` cells), flag kinds that never render
(Student Clubs' GAP and COUNT), plans, `.claude/docs/`, `source-material/` research
records or non-English locales. A verbatim school quote stays in the school's words.

**Which flag kinds render is decided in one file, `src/lib/flagVisibility.ts`.** The
components filter through it (`visibleFlags(topic, flags)`), and the checker and
`plain_review.mjs` skip through it. So the report and the hook never count a flag no
parent sees. `npm run check:flags` (in the build) fails any component that filters flags
another way, so a component cannot start rendering a kind the checker skips (plan
`plainsmall`).

**A hook enforces the floor.** After each Edit/Write/MultiEdit on an in-scope file,
`.claude/settings.json` runs `scripts/check_plain_language.mjs` on **only the changed
text**. It flags jargon, sentences over 30 words, a short quoted fragment credited to the
school (rule `quoted`; keep one with `// plain-ok: quoted`), and passages of 30+ words above
**grade 12**, and exits 2 with the lines to rewrite. Grade 12 is temporary: most existing
long passages sit above 10, so a small data fix must not force a rewrite. It drops to 10
after the follow-up audit. Write to the 8–10 target regardless. To keep a correct,
explained term, add `// plain-ok: <term>` on the string's line (TS) or an `allow` entry
in the JSON (the only way for `en.json`). Passing is a floor, not proof of plain writing.
`npm run check:plain` reports the whole corpus and always exits 0. It is a report, never
a gate.

## Testing and verification conventions (required)

- **Key translation maps by English text, never by index.** A drifted index ships fluent
  prose attached to the wrong original — at 100% coverage, with every check passing.
- **A negative test must isolate its assertion.** Corrupt the *artifact under test*, not an
  upstream input, then diff the artifact back afterwards; and read *which* message
  printed. A negative test that fails for the wrong reason proves nothing while looking
  like proof.
- **An allowlist is a lower bound, never a census.** It counts only what its checker could
  see. When measuring how big a defect class is, scan the data — the `es` unit-conversion
  revert found 26 entries where the allowlist implied 17, because whole unit families
  (lbs→kg, acres→ha, in→cm) were invisible to the pattern that built it.
- **A phone-width check is a browser check with every `<details>` open.** The card-grid
  blowout shipped because a closed card is 345px and an open one 716px: with every card
  closed the page was exactly viewport width, and once any card opened every school page
  scrolled sideways (a bare `1fr` grid track grows to its widest child — use
  `minmax(0, 1fr)`). `npm run audit:mobile` (needs `npm run build && npx vite preview`)
  opens every card at 320/360/390px and fails on page overflow or clipped content. By
  default it visits only the cards the branch changed since `main`, through their deep
  links, and falls back to the full sweep on any render-code change; `-- --all` forces it.
- **An RTL bidi check is a glyph-position check: `npm run audit:rtlpunct`** (needs
  `npm run build && npx vite preview`, plan `rtlpunct`). In fa and ar it measures where an
  English abbreviation's period (`Jr.`, `p.m.`), the edge marks of a whole-English string,
  an English quote's marks and the number in a label like `8-A` or `2-D` actually draw, and fails on any drawn on the wrong side. A
  finding is a render site that prints data text without `isolateFigures()`: route it
  through, never add a mark to data. Scoped like `audit:mobile`; `-- --all` forces the sweep.
- **A line between grid cells uses `--hair`, never a bare `1px` gap or shadow** (plan `hairlines`,
  2026-12-30). Zoomed out on a standard screen, 1px is under one screen pixel, and Firefox can
  round a whole column of lines to nothing. `--hair` never falls below one, and a line drawn by a
  shadow takes its side from `--hair-start` / `--hair-end`, or the next cell covers it in fa and
  ar. `npm run audit:hairlines` (needs `npm run build && npx vite preview`) checks the drawn
  pixels in Firefox at four zoom levels.
- **No style names a fixed left or right side** (2026-12-31). Use the reading-direction form
  (`margin-inline-start`, `inset-inline-start`, `text-align: start`), in `src/index.css` and in inline
  styles, so Farsi and Arabic pages mirror. A horizontal gradient needs a `:root[dir='rtl']` twin. English
  looks right either way, which is how 40 of 47 After School bars came to sit under the wrong hours in
  fa and ar. `npm run check:sides` (in the build) fails on any; a side that is right in every language
  carries a `side-ok: <reason>` comment. An arrow that means next or back takes the `rtl-flip` class.
- **The browser audits run at their default scope unless render code changed** (user,
  2026-12-07). `audit:daterender`, `audit:moneyrender`, `audit:mobile` and `audit:rtlpunct`
  already cover the branch's changed cards, and they switch to the full sweep by themselves on
  a render-code change. Pass `-- --all` only when you can name a change that could alter pages beyond those
  cards: a component, render or format code in `src/lib`, a new render site, an extractor
  field newly skipped or promoted, or a new locale. A changed build check
  (`scripts/check_*.mjs`), data file or overlay is not a reason, even when a plan's
  Verification asks for `--all`: run it scoped and say why. `/plan` does not write `--all`
  into a data-only or check-only plan. The reason: consistency8 ran a full money sweep (~8 min)
  because `check_consistency.mjs` had changed, and it could not have found anything.
- **A checker parked at a permanently non-zero count stops being read.** Three checkers in
  this repo reached that state (`check:sepdrift`, `check:live` at 4,646 phantom findings,
  and the identical-strings report). Either fix the findings or ship the check as a
  report with exit 0 — never leave a gate red by default.
- **A headline must agree with the list beneath it: `npm run check:consistency`** (in the
  build). It gates rules R1–R7 and R9–R17: the College Pipeline funnel headline and Compare
  commit rows against the roster (the funnel and bars are now *derived*,
  `src/lib/pipeline.ts`), camp intros against the camp rows, course teasers against
  Compare and the rendered rows ("shown here as N entries"), the teaser's AP count against `advanced-courses`, `~N:1`
  ratio notation, "absent …" and "… not on the list" notes against their `n / total`, Sports Offered season
  headers and "N sports" figures, a camp row's "offered in N weeks" against its week list,
  Financial Aid component counts and percentages against the grid, and one conference and
  level per college and sport group across every school's roster (R12), the Winning Record
  title table against the Cup point sources (R13) and the Cup list against that table (R17: a sport with a
  title, or two runner-up seasons, must be on it), a camp's day label against its own four-day
  price (R14) and against a four-day date range in its weeks (R15), and each win-% bar against
  the sum of its matrix cells (R16). R8
  (`-- --report`) groups every `<number> <noun>` pair per school and **is a report, never
  a gate**. Fix a finding in the data; never allowlist it (plans `consistency`,
  `consistency2`). The gate sees only the shapes it was written for; **`/consistency-self-scan`**
  reads every page for the rest, diagnoses each conflict A/B/C/D against the live source and
  hands the worklist to `/plan`. Each round closes its own loop: `/implement` runs an
  adversarial review before the English review (as it does for every plan) and a rescan after
  the merge, and rounds repeat until a rescan is clean or the user holds off. Each round so far has found fixes that landed
  in one card and missed the card restating them.
- **Data sources list their dependents: `scripts/data_dependents.json`.** A PostToolUse
  hook (`scripts/notify_dependents.mjs --hook`) prints, once per session, everything built
  from or restating a source when one of its files is edited; `npm run dependents` lists the
  same for a branch. Three entries are filled: `course-offerings`, `honor-societies` (a
  Clubs edit names the Arts card that restates its chapters) and `faith-spiritual-life`
  (a faith-card edit names the eleven `faith-*` Compare rows). A new derived consumer of a
  registered source is added to the registry in the same PR.

## Data-schema standard (required)

[`.claude/docs/DATA-SCHEMA.md`](.claude/docs/DATA-SCHEMA.md) is the standing catalog of
**every level and category of school data the app presents** — the schools × research-area
grid, the prose card keys within each area, the typed structured cards, the Compare rows,
and the standalone catalogs. Read it to answer "what do we hold on a school, and where does
it live?" without spelunking `src/data/`.

**It is GENERATED — never hand-edit it.** `scripts/gen_data_schema.mjs` derives every
number, key and label by reading the live modules (`schools.json`, `metrics.ts`, the six
`*Program.ts` card registries, `metricValues.ts`). A hand-written schema doc is stale the
first time someone adds a metric, and nothing tells you it went stale; generating it is
what makes "always up to date" true rather than aspirational.

- `npm run schema` — regenerate after touching any data layer.
- `npm run check:schema` — fails if the doc has drifted. **Chained into `npm run build`**,
  so a new research area, card, or Compare row cannot ship with the doc left behind.

Two things worth knowing before editing the generator:

- **The six `*Program.ts` modules cannot be imported under Node.** Each calls
  `import.meta.glob` at module scope for its locale overlays — a Vite compile-time
  transform that throws in plain Node, and one the modules deliberately do not guard
  (a runtime guard survives into the bundle and silently kills every overlay). The
  generator therefore *parses* those card registries out of source rather than importing
  them. `metricValues.ts` and `metrics.ts` import fine and are imported.
- **The doc flags ⚠️ on unmatched subtopics** — keys that no `RULES` entry produced, which
  slugified into a card by accident. That is the same finding `npm run check:metrics`
  reports, surfaced where the card list is read. As of 2026-08-15 one is outstanding:
  `college-support :: acceptances-window-2023-2026`.

The doc records what the app *presents*. It is not a substitute for the UX-approval gate —
if a new row appears in it that nobody approved, that is the gate being bypassed, not the
schema growing.

## Data-provenance standard (required)

**Whenever you fetch or pull in new school data from an external source (web search,
recruiting sites, school pages, etc.), you MUST persist the underlying hard data and its
sources into the repo — not just the derived number in the app.**

- Save it as a `.md` file in the correct `source-material/<topic>/<school>/` folder,
  named `<School> - <Topic> - <Subtopic>.md` so the ingest pipeline picks it up.
- Include, at minimum: a short provenance header (who/when/how), the **source URLs**, and
  the athlete/record-level detail behind any number you put in the app. Names in that detail
  follow the Student-name standard: athletes for athletics only, every other student by
  recognition and role.
- These `.md` files are committed (the `.gitignore` exempts `source-material/**/*.md`),
  so the repo always retains the hard data even though raw PDFs are not committed.
- Any figure surfaced in `src/data/metricValues.ts` (or elsewhere in the app) must be
  traceable to one of these source files.
