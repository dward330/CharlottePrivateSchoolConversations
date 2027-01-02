# 🧰 Custom Skills & Commands — Living Index

> **The register of every custom capability in this repo.** What each one does, when to
> reach for it, and what it deliberately refuses to do.
>
> **📌 This file is LIVING.** Every skill or command that is created, renamed, retired, or
> materially changed gets recorded here **in the same PR that changes it** — see
> [Maintaining this index](#maintaining) at the bottom.

**25 active** · 0 retired · Last updated **2027-01-02**

---

<a id="at-a-glance"></a>

## 🗺️ At a glance

| | Skill | What it's for | Writes code? | Phases |
|---|---|---|---|---|
| 🏫 | [`add-school`](#add-school) | Can this school even be covered? | ❌ Never | — |
| 📝 | [`plan`](#plan) | Write the spec a fresh window can build | ❌ Never | — |
| 🔨 | [`implement`](#implement) | Build a plan, verify it, ship the PR | ✅ Yes | 🇬🇧 → 🌍 |
| 📥 | [`ingest-source-material`](#ingest-source-material) | Sync derived layers with raw research | ✅ Data only | — |
| 📰 | [`add-school-news`](#add-school-news) | Wire a school's live news feed | ✅ Yes | Single |
| 🎓 | [`nc-admissions-data`](#nc-admissions-data) | Government admit rates per school | ✅ Data only | — |
| 🔄 | [`nc-admissions-refresh`](#nc-admissions-refresh) | Roll the Top 6 NC admit-rate card to the newest fall term | ❌ Never | — |
| 🎙️ | [`admissions-episode`](#admissions-episode) | One school's admissions → podcast | ❌ Generates files | Single |
| 🗓️ | [`admissions-refresh`](#admissions-refresh) | One school's admissions (or all 14) → live-site check → refresh plan; no section yet → go/no-go → build plan | ❌ Never | — |
| ☀️ | [`summer-refresh`](#summer-refresh) | One school's summer area (or a sweep of all) → live summer pages → season roll or same-season correction across ten surfaces, or the builder for a school without it → refresh plan; no section yet → go/no-go → build plan | ❌ Never | — |
| 📚 | [`course-offerings`](#course-offerings) | One school's course cards → each level's own source (catalog PDF, flipbook, tiles, division pages) → a new edition or a changed list across every surface → refresh plan (`--all` does that for every school); a missing level → go/no-go → add-level plan; no section yet → go/no-go → build plan | ❌ Never | — |
| 🌍 | [`global-exposure`](#global-exposure) | One school's trips, exchanges and sign-up dates → the school's own live site → a new year of trips or a changed fact across every surface → refresh plan (`--all` does that for every school that has the area); a card it lacks → go/no-go → add-card plan; no section yet → go/no-go → build plan | ❌ Never | — |
| 🧩 | [`learning-support`](#learning-support) | The school's own live site → two research passes → go/no-go → Learning Support plan | ❌ Never | — |
| 🎧 | [`learning-support-episode`](#learning-support-episode) | One school's Learning Support → podcast | ❌ Generates files | Single |
| ✝️ | [`faith-life`](#faith-life) | A faith-based school's own site → two research passes → go/no-go → Faith & Spiritual Life plan | ❌ Never | — |
| 🏛️ | [`school-at-a-glance`](#school-at-a-glance) | The school's own live site → every basic fact (size, faculty, who stays, governance, finances, history) → go/no-go → School at a Glance plan | ❌ Never | — |
| 🚌 | [`transportation-and-carpool`](#transportation-and-carpool) | Adds the area to a school, or refreshes it when the school has it: the school's own live site → bus routes, fares, shuttle and late bus, sign-up, carpool and parking → go/no-go and a build plan, or every fact against the app and a refresh plan | ❌ Never | — |
| 🏆 | [`wells-fargo-cup`](#wells-fargo-cup) | Adds the Cup card to a school, or refreshes the Cup when the school has it or none is named: official Cup tables → go/no-go and a build plan, or every ledger row and link against the live tables → correction, yearly season roll or nothing to change | ❌ Never | — |
| 🗓️ | [`summer-schedule-builder`](#summer-schedule-builder) | The school's live summer pages + brochure → shape fit → go/no-go → Summer Schedule Builder plan | ❌ Never | — |
| 📣 | [`cup-episode`](#cup-episode) | One Cup division → podcast | ❌ Generates files | Single |
| 💡 | [`episode-ideas`](#episode-ideas) | What should the show cover next? → ranked, de-duplicated episode ideas | ❌ Never | — |
| 🧭 | [`research-area-ideas`](#research-area-ideas) | What should the school pages cover next? → ranked new research areas, each backed by 2+ schools' own sites | ❌ Never | — |
| 🎯 | [`athlete-commits`](#athlete-commits) | Varsity rosters → college rosters → missing commits → pipeline plan; `--seniors-only` checks just this year's seniors, and `--all` does that for every high school | ❌ Never | — |
| 🔍 | [`consistency-self-scan`](#consistency-self-scan) | Where does the app contradict itself? → diagnosed worklist → fix plan | ❌ Never | — |
| 🌐 | [`site-recheck`](#site-recheck) | Did the school's own website move or change under us? → URL map, news board, every card against its page, Show sources audit → refresh plan | ❌ Never | — |

### The main road

```
  /add-school ──▶ /plan ──▶ /implement ──▶ PR ──▶ deploy
     assess       spec        build      merge      ▲
                                          ↑         │
                                   pre-authorized   └── ONLY when the
                                                        user asks, every
                                                        single time
```

Sixteen skills feed research **into** that road at any point:
`nc-admissions-data` (admit rates), `nc-admissions-refresh` (the yearly roll of the admit-rate
card to a new fall term, ending in a `/plan` handoff), `global-exposure` (one school's trips, exchanges
and sign-up dates against its own live site, a new year of trips, a missing card added, or a
go/no-go and a build plan for a school without the area, ending in a `/plan` handoff), `learning-support` (a school's Learning Support area, researched from the school's own
live site and ending in a go/no-go and then a `/plan` handoff), `faith-life` (a faith-based
school's Faith & Spiritual Life area, researched the same way and ending the same way),
`school-at-a-glance` (a school's basic facts, researched from its own live site and ending
in a go/no-go and then a `/plan` handoff), `transportation-and-carpool` (how students get
to a school, researched the same way and ending the same way, with any design change put to
the user first; a school that already has the area is refreshed instead, against a fresh read of
its site), `wells-fargo-cup` (the next school's Cup card, or a refresh of the Cup for every school,
ending the same way), `athlete-commits` (a roster school's College Pipeline refresh, ending
the same way), `consistency-self-scan` (a whole-app scan for self-contradictions, ending the
same way), `site-recheck` (one school's own website against everything the app cites and
says about it, ending the same way), `admissions-refresh` (one school's admissions dates,
steps and Compare cells against its own live admissions pages, or a go/no-go and a build
plan for a school with no Admissions section, ending the same way), `summer-refresh` (one
school's whole Summer Programs area against its own live summer pages, a season roll or a
same-season correction, with the Schedule Builder offered to a school without it, or a
go/no-go and a build plan for a school with no Summer section, ending the same way), `course-offerings` (one
school's Lower, Middle and Upper School course cards against the school's own course lists, a new
catalog edition or a changed list, a missing level added, or a go/no-go and a build plan for a
school with no Course Offerings section, ending the same way), `summer-schedule-builder` (the Schedule
Builder for a school that lacks it, ending in a go/no-go and then a `/plan` handoff) and
`ingest-source-material` (everything else).
Six stand alone: `add-school-news`, `admissions-episode`, `learning-support-episode`,
`cup-episode`, `episode-ideas` (which suggests episodes and routes each to the skill
that makes it) and `research-area-ideas` (which suggests new research areas and leaves the
choice, the design and the `/plan` to the user).

---

<a id="add-school"></a>

## 🏫 `add-school`

**Assess a candidate school, then hand off to `/plan`.**

`.claude/skills/add-school/SKILL.md` + `full-run.md` · added 2026-08-15 · updated 2027-01-02 (Global Exposure is now built in the new school's own plan, by `/global-exposure`'s *Build mode*, and judged by its B5 go / no-go; it left the follow-up list; plan `globalrefresh`; Course Offerings is now researched `/course-offerings`' way: the sweep row says a level that looks unpublished may sit in tiles or behind a flipbook, and step 5c's second table points to its *Build mode*); 2026-12-30 (the Start Here wizard facts now include a row of subjects per division in `src/data/courseSubjects.ts`, plan `wizardtuning`); 2026-12-29 (the brief carries the Start Here wizard facts every new school owes: area, grade span, size, tuition markers and a STEM record, plan `startherewizard`); 2026-12-27 (lessons from the SouthLake Christian run, the first done end to end: the report opens with the word GO or NO-GO and what could flip it; it looks for a Welcome Video itself, a video file on the school's own site included; the video, the news link and the full-run offer are asked together; `full-run.md` holds the terms, order and traps of a full run; the dead 2026 rankings path is fixed, and `check:addschool` now sees paths with spaces; each area is researched with its own skill where one exists, `/admissions-refresh` and `/summer-refresh` build modes and `/athlete-commits` included, and a skill that can build a section can no longer be exempted as a refresh) (`npm run check:addschool`, in the build, now fails when a research area, skill, data module or quoted figure moves without this skill or `DATA-SCHEMA.md`; caught up with every section shipped since the fall: the sweep now covers School at a Glance, Global Exposure, Learning Support and, for a faith-based school, Faith & Spiritual Life; a new step 5c lists the sections their own skills add after the school ships; the brief carries the school's NEW flag; hand-typed denominators, the old five-script translation list and the notes on `check:live` and `check:seo` are corrected; previously updated 2026-12-14) (every new school also gets School at a Glance, built 2026-12-14 with Charlotte Country Day first, researched with `/school-at-a-glance`'s method; previously updated 2026-12-08) (every new high school, and a K–8 school that holds Admissions, owes its nineteen Admissions Compare cells in the brief, from its own pages, recorded in `source-material/admissions/_compare/` when it has no Admissions area; `check:admrows` fails the build until they exist; the rows are out of the floor; Admissions is the fifth `COMPARE_K8_TOPICS`; plan `admissionscompare`; 2026-12-06: a K–8 school is also a Compare column on Summer Programs, After School and Financial Aid & Tuition and owes those cells in the brief, never as gate criteria; a 9–12 school sets `hasLowerGrades: false`; plan `k8compare`; 2026-11-30: the eleven Faith & Spiritual Life Compare rows are out of the floor, and a K–8 faith school is a Compare column on that topic; plan `faithcompare`; earlier, 2026-11-25: brief carries the three Read Reviews links, says how each site is checked, and asks for each box's reviewer audience)

Answers one question before any work starts: **can this school actually be populated
against the schema the app already has?** A school with a thin public footprint yields a
page of empty sections — worse than no page — and that is cheap to discover up front,
expensive to discover at ingest time.

**How it runs**

1. Asks which school, **what city/state** (disambiguation), and **what grade span it
   ends at** — K–12 and K–8 are assessed against different shapes
2. Reads the generated `DATA-SCHEMA.md` — never works from memory
3. Runs a scoped, time-boxed, parallel web sweep
4. Reports **GO or NO-GO**, with the margin on each gate and what could flip it, then the
   **coverage table** — % of each research area, structured card and Compare row
5. Walks each thin area: **dig deeper / include as-is / omit**
6. Asks three things in one message: which Welcome Video (after looking for one itself), the
   school's news page link, and whether to stop after the plan or **run everything**
7. Lists the **follow-up sections**, each added by its own skill once the school ships:
   Latest News, Learning Support, Faith & Spiritual Life, Transportation &
   Carpool, the Wells Fargo Cup card and the Summer Schedule Builder. Those skills stop on a
   school that is not in the app, so they cannot run first
8. Invokes `/plan` with the brief, including the school's three Read Reviews links as
   leads for `/implement` to verify by name and city (Niche and SchoolDigger in a browser,
   GreatSchools by fetch), and the Start Here wizard facts the build requires

> **🛑 A full run needs its own yes, for one school at a time.** Even then every deploy and every
> UX change waits for the user. `full-run.md` has the terms.

> **🎯 The bar is computed, not transcribed.** `npm run coverage:floor` derives it from the
> thinnest school already shipped — Davidson Day, **34/46 Compare rows** on 2026-12-27. The
> K–12 gate is **at least that many rows, and one area below the script's derived count**,
> compared inclusively. An out-of-state candidate scores 0/6 on the six Top 6 NC admit-rate
> rows by construction. **Never type either total** — both move as areas and rows ship.

> **🧩 Learning Support counts toward the area total** although its own skill builds it later.
> The sweep scores it, so a candidate is not marked one area short. Global Exposure counts too, and
> the new school's own plan builds it.

> **⚑ A K–8 school is gated differently — it has ZERO Compare rows counted toward the floor, by design.**
> It is excluded from the Compare page except as a column on the five `COMPARE_K8_TOPICS` it
> holds (Faith & Spiritual Life, Summer Programs, After School, Financial Aid & Tuition,
> Admissions),
> cells the floor never counts and the brief lists as work owed. So the row axis does not exist and
> applying it fails every K–8 candidate, including the one already shipped. The K–8 gate
> is the **area axis alone**, over the areas a K–8 school actually has:
> College Support swapped out, **High School Placement** in — and that area is the one
> that decides, since it is what a parent choosing a K–8 school is buying. See §7 of
> `DATA-SCHEMA.md` for the full shape.

> **⚠️ The per-area line is ~50%, deliberately NOT the school-wide 73%** — and it triggers
> a *conversation*, not a rejection. An area's denominator runs from 4 to about 25, not 46; Davidson Day
> ships with **zero** Summer Programs material; and Course Offerings quantizes to
> 0/25/50/75/100, where 73% is unreachable. **Always print counts beside a percentage.**

**Deliberately cannot:** edit `src/`, write `source-material/`, or run the ingest pipeline.
Only **URLs** carry forward — a sweep sized for percentages produces indicative figures,
not the vetted record.

---

<a id="plan"></a>

## 📝 `plan`

**Research a change and write a durable implementation plan.**

`.claude/skills/plan/SKILL.md` · added 2026-08-02 · updated 2026-12-15 (the review note says four passes at most, matching `/implement`; 2026-12-04: the design project is the Claude artifact it moved to; the design step checks it with `list_files` and re-captures through `publish_files`, plan `designmove`; 2026-11-23: every plan gets `/implement`'s adversarial review, so a plan never lists a review step; `closing_loop:` only selects the consistency brief and the rescan; 2026-11-21: approved UX changes get a Claude Design step before the build and a re-capture after; consistency rounds carry the closing loop)
Ships with `plan-template.md`.

Produces one self-contained document at `.claude/plans/<name>.md` that a **fresh Claude
window with no memory of this conversation** can execute. That is the bar for every
judgment call in the skill: if the plan omits something the implementer would guess at,
the plan is not done.

**How it runs**

1. Asks what to plan **and** the plan name in one message
2. Clarifies only what would change the plan
3. Researches the codebase (the bulk of the work)
4. Decides **one phase or two** — see below
5. Writes the plan
6. Registers it in `INDEX.md` as *Not implemented* and gives you the exact `/implement` command

> **🔍 A plan never writes a review step.** `/implement` runs an adversarial review on every
> plan at the end of Phase 1 (its step 5b), so a listed one would run twice.

> **🔒 Writes no app code.** Its only outputs are the plan, the index row, and any
> `source-material/**/*.md` it fetched — left **uningested** for `/implement` to run on a
> branch. A tempting one-line fix goes *into the plan*, not into `src/`.

> **📌 It must write the phase split into the document**, not leave it implied. Wording
> settles only once it's seen rendered, and propagating it to nine locales beforehand
> multiplies every revision by nine — into languages nobody here reads.

---

<a id="implement"></a>

## 🔨 `implement`

**Execute a documented plan: build, verify, PR, close the loop.**

`.claude/skills/implement/SKILL.md` · added 2026-08-02 · updated 2026-12-27 (step 5 rereads `/add-school` when the work adds or changes an area, card, Compare row, skill or data module); 2026-12-24 (the review brief checks voice: speak with the school, no quoted scraps held up as evidence); 2026-12-15 (a fourth review pass on the third pass's fixes, capped at four, user request after addschoolglancelatin's pass-3 fixes and a post-pass-3 component change would have shipped unread; 2026-12-07: a third review pass on the second pass's fixes, capped at three, user request after consistency8's pass-2 fix shipped unread; 2026-12-04: the design gate checks the design project's artifact with `list_files`, asks to reconnect the Claude artifacts connector if it fails, and re-captures through `publish_files`, plan `designmove`; 2026-11-23: adversarial review for every plan, developer picks the fixes; new general brief `review.md`, plan implreview; 2026-11-22: a capped second review pass on the fixes; 2026-11-21: source-freshness and Claude Design gates; closing-loop review and rescan; 2026-11-05: Phase 2 runs `check:digits`)
Ships with `review.md` (the general adversarial reviewer's brief for step 5b, with a second-pass mode; closing-loop plans use `consistency-self-scan`'s brief instead).

The plan is the spec. This skill's job is to execute it faithfully, verify it honestly,
and leave the index telling the truth about what shipped.

**How it runs**

| Step | |
|---|---|
| 1 | Pick the plan (or list unimplemented ones and ask) |
| 2 | **Gate** — approvals, design project reachable, open questions, staleness, staged research, source freshness |
| 3 | Branch (never commit to `main`) |
| 4 | 🇬🇧 **Build Phase 1 — English only** |
| 5 | Verify Phase 1, and reread `/add-school` if the work adds or changes an area, card, Compare row, skill or data module · **5b** adversarial review (every plan; you pick which findings to fix), plus a second pass on the fixes, a third on the second pass's fixes and a fourth on the third pass's fixes and any change made after pass 3 (you pick again each time), capped at four |
| 6 | 🛑 **STOP** — hand the English back for review |
| 7 | 🌍 Phase 2 — the other nine locales, *after* they confirm |
| 8 | Commit and PR |
| 9 | Flip the index row to *Implemented* with the PR link |
| 10 | Closing-loop plans: rescan with `/consistency-self-scan` |

> **🛑 Step 6 is a real stop.** Both phases land in one PR, but between them the plan sits
> at `English shipped` awaiting your review of the wording.

> **🔍 Every plan gets an adversarial review.** A fresh agent tries to prove the work wrong
> before it comes back to you. You see the confirmed findings and choose which to fix; the rest
> are recorded as declined. A second pass then checks the fixes and asks you again, a third pass
> checks the second pass's fixes, a fourth checks the third pass's fixes and anything you changed
> after pass 3, and there is never a fifth. Phase 2 (translation) is not
> reviewed.

> **🎨 An approved UX change is designed in the design project first, and re-captured after.**
> The project is the Claude artifact <https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd>
> (moved from Claude Design on 2026-12-04; the old project is read-only). If the artifact
> tools cannot list its files, `/implement` stops and asks you to reconnect the Claude
> artifacts connector; it never designs in a second artifact or a scratch canvas. Hard rule
> in `CLAUDE.md`, 2026-11-21, so the design project keeps matching the live site.

> **🕰️ A value fetched more than 7 days ago is re-checked before it is typed.** If the
> school's page has moved, the item waits for the user's call; the rest of the build goes on.
> Round 1 of the consistency work found a seed item that had flipped between sightings.

> **⛔ Merging is pre-authorized. Publishing is not.** `gh pr merge --squash
> --delete-branch` needs no permission; `npm run deploy` needs a fresh instruction **every
> single time**. Finish by stopping.

---

<a id="ingest-source-material"></a>

## 📥 `ingest-source-material`

**Keep the derived layers in sync with raw research.**

`.claude/skills/ingest-source-material/SKILL.md` · added 2026-07-03 · updated 2026-12-14 (the app-layer checklist lists School at a Glance among the full-substitution areas, catch-all `RULES` key, plan `addschoolglanceccd`; 2026-12-04: "design-project work" in place of "Claude Design MCP work", plan `designmove`; 2026-11-22: no student names)
Ships with `build_docs.py`. *The oldest skill in the repo.*

Regenerates the distilled notes in `.claude/docs/` and the manifest `src/data/schools.json`
from `source-material/`, then covers the **hand-maintained layers the pipeline does not
touch**: metric rules in `src/lib/metrics.ts`, Compare numbers in `metricValues.ts`,
structured reports in `financialAidReports.ts`, locale catalogs, and SEO verification.

```
source-material/<topic>/<school>/*      raw (PDFs gitignored, .md committed)
          │
          ▼  build_docs.py
.claude/docs/  +  src/data/schools.json      generated
          │
          ▼  hand-maintained checklist
metrics.ts · metricValues.ts · financialAidReports.ts · locales/*.json
```

> **🚫 Hard constraint — no non-athlete student names** (user, 2026-11-22). Research `.md`
> is clean at the source. `build_docs.py` withholds names found in raw PDFs using a local,
> gitignored list (`source-material/_name_redactions.json`), which is never committed, and
> it refuses to run on raw files without that list.

> **🎨 Hard constraint — ingestion never changes the UX.** Enriching, correcting and
> extending existing cards is free. A **new card, section, stat tile, Compare row, metric
> key or topic** — or any reordering — needs your explicit approval **first**. The skill
> prompts and waits; it lands the data meanwhile and reports the deferred suggestion.
>
> *Scope:* this governs **ingestion**, not design work. A Claude Design handoff or a direct
> "add this UI" request is *expected* to change the UX and needs no advance approval.

---

<a id="add-school-news"></a>

## 📰 `add-school-news`

**Wire a school's live "Latest News" section.**

`.claude/skills/add-school-news/SKILL.md` · added 2026-08-27 · updated 2026-12-27 (Trap 6, a pop-up board with "Load More" pages) · 2026-12-04 (the design reference files are in the design project's artifact, plan `designmove`)

Every school's news board runs on a different CMS with different markup. **There is no
universal parser.** This skill is the per-school procedure plus the traps that silently
produce a plausible-but-wrong result.

**Two blocking questions, asked before anything else**

| Step 0 | 🛑 Which school — **never inferred**, by any route |
| --- | --- |
| **Step 1** | 🛑 The news board **URL** — never derived, by any route |

Then: inspect the real HTML → write the parser → persist provenance → register in the app
→ **allow the host in the CORS Worker** → verify.

> **🔑 Step 5b needs a Cloudflare token from you.** A school registered in
> `src/lib/news/sources.ts` but missing from the Worker's `ALLOWED_HOSTS` fails with
> `403 Host not allowed` — which renders as the error state and **looks exactly like a
> parser bug**. Ask for the credential early, not after the parser is written.

**Six documented traps:** the photo may not be in `src` · `og:description` may be
boilerplate · a photo caption can outrank the opening paragraph · a post may link to
**another host** (most such rows are dropped) · the board may carry no summary at all ·
a pop-up board prints no links and shows only its first few posts.

A school's site rebuild can **move the board without changing its markup** (Providence Day,
2026-12-03): when a working section goes to its error state or stops showing new headlines, check the board URL in a
browser before touching the parser.

Since 2026-12-03 (plan `newsrelay`) the relay keeps pages **6 hours** and a **14-day
last-good copy** in Workers KV, served silently when a school's site refuses a fresh fetch
(Cloudflare bot challenge, but also a moved board's `404`). So a moved board can show
**old headlines, none newer** rather than the error state: check the URL in a browser in
either case. The diagnostics table tells `STALE` and `Upstream returned 403` apart from a
parser break, and a KV change needs the extra
**Workers KV Storage → Edit** token permission.

> **⛔ THE ONE EXCEPTION — this section is NEVER translated.** Headlines, dates and
> previews render in the source language in **every** locale. Not deferred work, not a bug.
> It cannot be translated in principle (tomorrow's headline doesn't exist today), it is a
> citation surface, and render-time machine translation is explicitly rejected. The chrome
> *around* the articles **is** translated in all ten catalogs. Adding news is therefore
> **always single-phase** — there is no Phase 2.

---

<a id="nc-admissions-data"></a>

## 🎓 `nc-admissions-data`

**Pull government-published NC admissions outcomes for a school.**

`.claude/skills/nc-admissions-data/SKILL.md` · added 2026-08-19 · updated 2026-12-27 (the dashboard may spell a high school its own way, as with "South Lake Christian Academy") · 2026-12-03 (plan `ncenrolled`: `reference/METHOD.md` says a blank Enrolled cell is no students enrolled, still recorded `—`, and that Enrolled now feeds the card)
Ships with `reference/METHOD.md` — **required reading, not an appendix.**

Applied / Admitted / Enrolled / Admit Rate / Yield Rate per institution, for **the ten most
recent fall terms (a rolling window)** — Fall 2017–2026 as of 2026-12-01,
for every NC high school × every UNC-system campus. This is a *third-party,
government-published* admit rate rather than the school's own marketing figure — which
makes it unusually good evidence for the College Support area.

> **🔍 Use it BEFORE concluding a school's college outcomes are "not published."** The
> dashboard covers private schools too.

**The standing target set** — settled 2026-08-19, never re-derived per task, copied
**verbatim**:

```
UNC-Chapel Hill            NC State University        UNC Charlotte
East Carolina University   UNC Wilmington             UNC Greensboro
```

> **⚠️ Hyphenation is inconsistent in the dashboard's own house style** (`UNC-Chapel Hill`
> hyphenated; the others not), and it is **`East Carolina University`**, not "Eastern".
> An exact-match filter fails **silently** on either slip.

> **🚫 Do not improvise the scrape.** The dashboard is canvas-rendered and blocks every
> simple export path — and the blocked paths **return HTTP 200 while serving the wrong
> sheet.** Two selection traps produce plausible-but-wrong tables that render without error.

**Two rules travel with the data:** always carry the **denominator** (these are small
cells — 44 applicants at one campus in one year), and label the figure as a joint property
of **school × university**, never either one's admit rate.

Lives in the app as `ncAdmissions`, the **second card of College Support**, after Where Graduates Go. Pooled five-year
rate is `sum(admitted)/sum(applied)` — never the mean of five annual rates.

> **🔄 Rolling the card to a new fall term is [`nc-admissions-refresh`](#nc-admissions-refresh)'s
> job**, not this skill's. This one stays the method reference and does each school's
> **first** pull. The preferred transport is now the Claude in Chrome extension (2026-12-01).

---

<a id="nc-admissions-refresh"></a>

## 🔄 `nc-admissions-refresh`

**Roll the Top 6 NC admit-rate card and its six Compare rows to the newest fall term.**

`.claude/skills/nc-admissions-refresh/SKILL.md` · added 2026-12-01 · updated 2026-12-03 (plan `ncenrolled`: a blank Enrolled cell is no students enrolled, still recorded `—`; the card now shows Enrolled) · uses
`nc-admissions-data/reference/METHOD.md` for the scrape

| Step | What it does |
|---|---|
| **0** | Scope: **every school with the card unless one is named.** With no argument it never asks "which school?". A named school is resolved against `schools.json`; a school without a card or record is refused (first pulls are `nc-admissions-data`'s job). |
| **1** | Is there a new term? Reads `latestTerm` from the cards and the `Fall yyyy` labels from the dashboard, plus the **About the Dashboard** tab's `Last Updated on` date (recorded in every record from the first run, compared on later runs). Nothing newer and no school named → "nothing new", stop; a newer update date alone → offer a re-verification. |
| **2** | Browser: the user's own Chrome through the **Claude in Chrome extension**, tools loaded in one `ToolSearch` call, connection checked first, work in a new tab. CDP headful is the fallback. |
| **3** | Smoke test: Cannon School × UNC-Chapel Hill must match the record. |
| **4** | Sweep every school in scope × the Top 6, institution-outer, writing each institution's results as it completes. |
| **5** | Merge into the records: new column, dropped terms kept with a note, revised cells overwritten and logged under `## Refresh log`, `Dashboard range` and `Dashboard last updated` rows updated. A campus with no new-term column becomes a publication-gap row, which `nc:write` handles by itself. |
| **6** | Report with `npm run nc:report`: headline changes, lowest / runner-up / most-applied moves, subhead flips, revisions, new `—` cells (a blank **Enrolled** cell means no students enrolled: the dashboard's yield row reads 0.0% there; still recorded `—`, never `0`), any "needs a wording decision". |
| **7** | Hands a **two-phase** brief to `/plan` (`nc<T>`), with the full dependents list. |

> **🔒 The one-term rule.** `check:ncrows` requires one shared `latestTerm`, so a single
> school can never advance to a new term alone. Named school + newer term → it asks once:
> run all schools (recommended) or re-verify the named school within the current term.

> **⛔ No hand arithmetic.** Every card figure and templated sentence is derived from the
> records by `scripts/nc_admissions.mjs`: `npm run nc:write` writes them in `/implement`,
> and `npm run check:ncsource` (in the build) holds them to the records byte for byte. A
> wording change goes into the script's template, which moves all 12 schools at once.

> **⚠️ Click the checkbox, not the label.** Proven live 2026-12-01: the extension drives
> the whole protocol, but a click on a menu row's text was ignored, the school menu opens
> upward, and its length shrinks with the Institution selected (873 rows for UNC-Chapel Hill).

**Deliberately cannot:** edit app code, run `nc:write`, add a school's first pull, change
the Top 6, or deploy.

---

<a id="admissions-episode"></a>

## 🎙️ `admissions-episode`

**Turn one school's admissions process into a podcast episode.**

`.claude/commands/admissions-episode.md` · added 2026-09-06 · updated 2026-12-18 ·
supporting doc: `.claude/docs/episode-craft.md`
*A slash command rather than a skill directory — the only one so far.*

Produces the PDF, the prompt and the upload steps for an episode of *Charlotte Private
School Conversations* that walks a parent through **how to actually apply** to one school.

1. Lists every school that **has** admissions data — computed at run time, never hardcoded
2. 🛑 **No-data gate** — no Admissions research area means *stop*, write nothing
3. Checks the app's data against the school's **own live admissions site**
4. Hands back the PDF + prompt + NotebookLM steps
5. Asks whether to update the app; a yes hands the differences to `/admissions-refresh`

> **🔁 Run it once per school, every time. The freshness check is the point.**

> **🎙️ Show rules (2026-10-12, every episode):** a talk show that never mentions a PDF
> aloud, the exact opening "Welcome to another episode of Charlotte Private School
> Conversations.", and charlotteschoolinsights.com named as a great resource to learn more.
> See the Podcast episode standard in `CLAUDE.md`.

> **🎚️ It must sound like a show, and a near-final take is fixed in the audio** (user,
> 2026-12-04). A take is judged on its sound as well as its facts, and one or two wrong lines
> are cut from the audio rather than regenerated. Prompt levers, the judging checklist and the
> editing method: [`.claude/docs/episode-craft.md`](docs/episode-craft.md).

> **⚠️ NotebookLM drops hedges and conditionals.** A correct PDF does **not** mean a correct
> episode — diff the episode's *claims* against the PDF, and regenerate **all** schools
> after touching `PROMPT_TEMPLATE`.

---

<a id="admissions-refresh"></a>

## 🗓️ `admissions-refresh`

**Check one school's Admissions data against its own live admissions pages and hand the
refresh to `/plan`; for a school with no Admissions section, score a go / no-go and hand
`/plan` a build brief instead.**

`.claude/skills/admissions-refresh/SKILL.md` · added 2026-12-18

The Admissions-only form of `site-recheck`, distilled from three refreshes done by hand:
`covenantadmissions` (#324), `hickorygroverefresh` (#326) and `latinnotify` (#470).
Admissions dates are the facts a parent acts on, so they get their own pass rather than
waiting for a whole-site re-check. The user asked for it on 2026-12-18, and for the build
mode the same day.

**Use it when** a school may have posted new dates or a new entry cycle:
`/admissions-refresh <school>`, "are <school>'s admissions dates still right", "has <school>
posted next year's deadlines". Run `/admissions-refresh --all` each fall to see which schools
have moved to the next cycle. Run it on a school with no Admissions section to find out
whether one can be built. `/admissions-episode` hands off here when its freshness check finds
differences and the user wants the app updated.

| Step | What it does |
|---|---|
| **0** | Tells the developer to **turn on Claude in Chrome**; tools, one tab and 2.5 s pacing as in `site-recheck`. Opens every accordion, reads `textContent`, reads stat tiles from the rendered DOM. |
| **1** | Asks which school; refuses one not in `schools.json`. **Picks the mode from the repo**: a guide in `src/data/admissionsPrograms/` means refresh mode, anything else means build mode. |
| **2** | Reads the guide, the school's nineteen `adm-*` Compare cells, `ADMISSIONS_COMPARE_CYCLE`, the school's records, its Financial Aid report block and the `admissions` entry in `data_dependents.json`. |
| **3** | The **admissions page census**: every cited URL plus the pages the school's own navigation leads to, classed live / redirected / moved / reduced / gone. |
| **4** | **Every field against its page**: cycle, deadlines, steps, checklist rows, testing, fees, aid, stats, contacts and the Compare-only facts. CHANGED / NEW / DROPPED / DISAGREEING, and the Compare cells that move. |
| **5** | **The cycle question.** When the school has posted the next cycle, stops and asks: wait, roll this school now, or roll Compare for every school, each with its consequence. |
| **6** | The **dropped-fact walk**, as in `site-recheck`: keep year-tagged or remove, per fact. |
| **7** | Writes a dated `Live-Site Refresh` record, or updates a Compare-only school's `_compare/` record in place. |
| **8** | Reports, then invokes `/plan` as `<short slug>admrefresh` with a two-phase brief (append, never insert; splice by stamp; Compare follows the guide). With no differences, says so in one line and stops. |
| **B1–B8** | **Build mode**: computes the bar from the thinnest shipped guide (published deadline tiles plus steps, 60%, rounded up), researches the whole guide, scores GO / NO-GO with counts, and on a GO writes the Grade-by-Grade record and hands `/plan` a build brief named `<short slug>admissions` with the full wiring list. |

> **🛑 A new entry cycle is the user's call, every time.** `check:admrows` ties the guide,
> its Compare cells and `ADMISSIONS_COMPARE_CYCLE` together, so rolling one school moves its
> Compare cells and leaves the Compare heading over mixed cycles. The skill puts that to the
> user and never decides it.

> **⚠️ `check:admrows` reads the guide's raw text, comments included.** An old date left
> in a comment passes the gate while the cell is wrong. Never keep an old or superseded date
> in a comment to keep the gate green.

> **🔒 A Compare-only school's record stays in `_compare/`.** A new
> `source-material/admissions/<slug>/` folder would give the school an Admissions section on
> the next ingest with no guide behind it. Build mode writes that folder only on a GO.

> **⚠️ A missing year is inferred, never published.** An inferred year goes in the guide's
> header comment and the record, never on the card (`latinnotify`).

**Deliberately cannot:** edit app code, run the ingest, decide a cycle roll or a dropped fact
for the user, pick between a school's own disagreeing pages, use a third-party page or a
Wayback copy as evidence, add a field no shipped guide has, research a school the app does
not cover, or deploy.

---

<a id="summer-refresh"></a>

## ☀️ `summer-refresh`

**Move one school's whole Summer Programs area to the newest summer the school has published,
correct it within the same summer, or build the section for a school that has none, and hand
the result to `/plan`.**

`.claude/skills/summer-refresh/SKILL.md` · added 2026-12-21 · updated 2026-12-27 (**build
mode**, asked for by the user: a school with no Summer section is researched, scored GO / THIN /
NO-GO against the shipped sections and handed to `/plan`; `survey.mjs --bar` prints the bar;
`--all` also looks at schools with no section; **Step 4a** checks on every refresh whether a card the school lacks can be built now) · 2026-12-22 (Step 4b:
offers the Schedule Builder to a school without it, folds a GO into the plan and records a
NO-GO, plan refreshbuilder) · supporting file
`.claude/skills/summer-refresh/survey.mjs` (read-only survey of the Catalog, Cost Planner,
builder, Compare cells and row notes, matrix wiring, record years and After School's summer
box; run with `node --experimental-strip-types`)

Distilled from five summer refreshes done by hand: Providence Day (`schedulebuilder`, #606),
Cannon (`cannonschedulebuilder`), Charlotte Christian (`charlottechristianschedulebuilder`,
#614), Charlotte Latin (`charlottelatinschedulebuilder`, #616), and Charlotte Country Day's
2027 plan (`ccdsummer2027`, abandoned for this skill and kept as its worked example). Every
school's summer rolls once a year and up to ten places restate it, and each of those plans
found them again by hand. The user asked for a skill on 2026-12-21, after
`/summer-schedule-builder` found Country Day's whole area a season behind.

**Use it when** a school may have posted next summer, or its summer facts may have moved:
`/summer-refresh <school>`, "refresh <school>'s summer camps", "has <school> posted next
summer", "is <school>'s summer data current". Run `/summer-refresh --all` monthly from
December to April to see which schools have posted the next summer. A school that already
has the Schedule Builder comes here from `/summer-schedule-builder`. A school without the
builder is offered it here too (Step 4b), so one run can roll the summer and add the builder.

| Step | What it does |
|---|---|
| **0** | Tells the developer to **turn on Claude in Chrome**; tools, one tab and 2.5 s pacing as in `site-recheck`. Reads `textContent` (accordions and camp pop-ups hide content) and checks the school's Issuu page for a catalog its site does not link yet. |
| **1** | Asks which school; refuses one not in `schools.json`. No Catalog and no Cost Planner means **build mode**. Runs `survey.mjs --school <slug>`, checks the plan index for open summer work, and names which of the ten surfaces the school has. |
| **2** | Reads every surface: the Catalog, the Cost Planner, the builder data, the four `summer-*` Compare cells and both row notes, the matrix wiring in `summerMatrix.ts`, After School's `coverage.summer` box and watchouts, the Financial Aid summer line, Glance acreage, any other card that restates the summer (a grep of the school's other modules; today Gaston Day's Arts and College Support cards, Hickory Grove's College Support card and Carmel Christian's faith card), and the school's summer records. A record already on the newer season is the starting point. |
| **3** | Reads the live summer pages, rates and terms, and (after asking) the brochure. A **citation census** of every summer URL the app cites, classed live / redirected / moved / reduced / gone. Decides the season: same, next posted, or none found. |
| **4** | **The season question.** When the next summer is posted, stops and asks: roll now, wait, or (a builder school whose new slate fails the shape table) roll with engine work. |
| **4a** | **The missing-card check**, on every refresh: can the Camp Catalog or Cost Planner the school lacks be built now? A yes is put to the user and joins the plan; a no is recorded with the exact gap, so the next run starts there. |
| **4b** | **The builder question**, for a school with a Catalog and a Cost Planner but no builder, when the cards' season is one the builder may use (not after "Wait" while the next season is posted). Asks once whether to assess it and reads the extra facts the builder needs; the score, by `/summer-schedule-builder` Steps 4–5, comes at the end of Step 5; a GO or a GO with engine work asks whether to include it, and a NO-GO is recorded in the record's Method with what would turn it into a GO (Charlotte Prep, 2026-12-22). |
| **5** | A season roll **transcribes** the full slate by `/summer-schedule-builder` Step 3's rules; a same-season run **diffs** every row and rate (CHANGED / NEW / DROPPED / DISAGREEING). Weekdays and "(N camps)" headings checked by script; four-day weeks split into their own rows. On an "Assess" answer in Step 4b, ends by scoring the builder. With no differences, one line and stop, unless the builder is included after a GO (then a builder-only plan); a NO-GO or a builder left out adds the verdict and the uncommitted record's path to that line. |
| **6** | **Every surface**, old → new with `file:line`, each with its trap: R3 and a count before "camps", the builder's own subhead and aside, overrides naming vanished camps, row notes naming the schools on each season, the fee basis and lunch rule never carried forward, a moved registration portal. |
| **7** | The **dropped-fact walk**, as in `site-recheck`: keep year-tagged or remove, per fact. A live page against the brochure goes to the user. |
| **8** | Rewrites the Camp Catalog record in Providence Day's shape on a roll (old tables named by commit, every Method entry kept), or adds a dated Re-verification entry. |
| **9** | Reports (with the builder assessment when Step 4b ran), then invokes `/plan` as `<short slug>summerrefresh`, or `<slug>schedulebuilder` when the builder is included, with a two-phase brief: ingest, rows generated by script, no NEW flag (except an included builder's card entry, with `/summer-schedule-builder` Step 7 items 2–10 added), the checks (with `npm run build` expected to stop at `check:live` until Phase 2), and the Phase 2 lines (splice every topic the diff touches, never re-extract). |
| **Build mode** | For a school with no Summer section. Reads the live pages, transcribes the slate, counts the camps that give at least two of grades or ages, price, hours and weeks, and scores them against 60% of the thinnest full catalog: **GO**, **THIN** (the user decides) or **NO-GO**. No published weekly price means the Camp Catalog alone. A past season is the user's call. A GO writes the record and invokes `/plan` as `<short slug>summer`; a NO-GO is written to `_shared/`, never to a school folder, which would make the section appear. |
| **`--all`** | Reads each school's summer landing page and catalog link, the schools with no section included, prints on current season / next season posted / pages moved / no summer page found, writes one `_shared` record, names the schools due a full run. Asks nothing, plans nothing. |

> **🛑 A season roll is the user's call, every time.** A builder school's Catalog, Cost
> Planner and Schedule Builder are one list held equal by `check:summerbuilder`, so they roll
> together or not at all, and a new slate that no longer fits the builder's shape needs engine
> work through the design project first.

> **🔒 The live page beats the PDF**, unless the user decides otherwise for that school
> (Providence Day's brochure-first rule is the user's, for it alone). A page written for camp
> directors is not parent evidence: Country Day's Camp Leaders page priced half days below
> the family pages.

> **⚠️ Traps, each from a real run.** A survey regex `/\$\d/` misses `'$ 600.00'` (Country
> Day); After School's summer box was missed by the build and then by the Phase 2 splice
> (Charlotte Christian); R3 flags a count before "camps" that is not the list's (on a complete slate; a sampled one is read only at its "N of M listed" sentence), and lets "150+ camps" through though it misstates the list; printed weeks can touch a Saturday; a
> category heading's count can disagree with its own list; a new slate orphans the matrix
> overrides; the fee basis and the lunch rule change between seasons; a catalog can be on
> Issuu before the site links it (Charlotte Latin); `npm run build` stops at `check:live`
> until Phase 2.

**Deliberately cannot:** edit app code, run the ingest, decide a season roll or a dropped
fact for the user, pick between a school's own disagreeing pages, use a third-party camp
listing or a Wayback copy as evidence, carry a fee basis or lunch rule forward from an old
season, include the Schedule Builder or decide a GO without the user, remove Hickory Grove's 2023 archive without a newer season and the user's call, name
a student, or deploy.

---

<a id="course-offerings"></a>

## 📚 `course-offerings`

**Build, extend or refresh one school's Course Offerings area (the Lower, Middle and Upper
School course cards) from the school's own course lists, and hand the work to `/plan`.**

`.claude/skills/course-offerings/SKILL.md` · added 2027-01-02 · updated 2027-01-02 (`--all` is now the full refresh for every school; the light check moved to `--all --editions-only`; a same-hash file no longer counts as unchanged until a search finds no newer edition) · supporting files:
`sources.md` (where each school publishes each level's courses, how it is read and counted, and
what went wrong last time; updated by every run) and `survey.mjs` (a read-only report that
picks the mode and prints the go / no-go bar)

The user asked for it on 2027-01-02, the first of the refresh skills on their Ideas List after
Summer Programs. It distills the builds and refreshes done by hand: `covenantDayCourseOfferings`
(#144), `hickory-grove-course-descriptions` (#145), `coursecensus` (#486), the Providence Day
edition move in `consistency` and the Carmel edition move in `carmelrefresh`. No two schools
publish their courses the same way, so the method per school is saved in `sources.md` rather
than re-found each time.

**Use it when** a school may have posted next year's catalog or changed its course pages:
`/course-offerings <school>`, "refresh <school>'s course offerings", "has <school> posted next
year's course catalog". Use it to add a level a school has no card for ("add the Lower School
courses for <school>"). Run `/course-offerings --all` in February, May and September to
refresh every school at full depth, or `/course-offerings --all --editions-only` for a quick
look at which schools have posted a new edition. `/add-school`'s plan follows its *Build mode* for a
new school.

| Step | What it does |
|---|---|
| **0** | Tells the developer to **turn on Claude in Chrome**. School pages need it; catalog PDFs mostly answer `curl`, and are never read with WebFetch. |
| **1** | Asks which school; refuses one not in `schools.json`. Runs `survey.mjs` and **takes the mode from it**: build (no course data), add-level (a level the school teaches has no card) or refresh. |
| **2** | Reads the school's `sources.md` entry, its block in `courseOfferings.ts`, its records, the three Compare cells and their counting comments, its `courseSubjects.ts` row and the `course-offerings` entry in `data_dependents.json`. |
| **3** | The **page census**, then **which edition is posted** per level: the year on the cover, the file's SHA-256 against the record's, or the tile titles for an undated page. It first **looks for a newer edition** on the school's other pages and in one search of its domain, because the same hash proves only that the cited file has not changed. **A new edition stops and asks.** |
| **4** | **Pulls each level by its channel**: text PDF, two-column PDF, flipbook with a PDF behind it, Issuu page images, a flipbook read on screen, click-to-open tiles, division pages or a profile table. Six checks before any "not published". |
| **5** | **Census and diff.** Counts by course header with the school's own rule, then classes every row ADDED, DROPPED, RENAMED, MOVED, TAG, DESCRIPTION or STRUCTURE. Descriptions use the `coursecensus` verdicts. |
| **6** | **Every surface**: the teaser, `guideYear`, source and link; the three Compare cells; `courseSubjects.ts`; the Arts claims and Compare's subject aliases; the STEM record; the Arts, College Support, Global Exposure and Faith cards that restate courses. |
| **7** | Asks only when a **source** is gone (a level's page or guide with nothing in its place): keep year-tagged, or remove. A course a new edition drops is simply removed. |
| **8** | Writes a Full Descriptions record for a new edition, or a dated re-verification entry, and updates the school's `sources.md` entry. |
| **9** | Reports, then invokes `/plan` as `<short slug>courses`. With no differences, says so in one line and stops. |
| **Add-level** | Researches the one level with all six checks, decides its grain, compares it with the thinnest card shipped at that level, and gives GO, GO-thin (the user decides) or NO-GO (a confirmed absence, recorded). On a GO the brief appends the division and adds a NEW flag. |
| **B1–B8** | **Build mode**: the levels and the school's own grade bands, the sources, each level's grain, the count rule, re-verification, a go / no-go (at least one level with a named list), records and a build brief with the wiring list. |
| **`--all`** | The **full refresh for every school**, one after another (user, 2027-01-02: a light sweep does not get all the data). Each school gets the whole single-school pass; a level is skipped only when its file has the same hash as the record and no newer edition was found. Progress is saved after every level in `reports/course-offerings/all/PROGRESS.md`, so a run picks up where it stopped. New editions and gone sources are put to the user in one round at the end, then one plan, `allcourses<mon><yy>`. |
| **`--all --editions-only`** | The quick check: does each level's link still resolve, which edition is posted (with the same search for a newer one), and is a missing level now published. One shared record; names the schools due a full run. It cannot say a school is unchanged. |

> **⚠️ "Not published" has been wrong at five of fourteen schools.** Covenant Day, Charlotte
> Latin, Carmel Christian, Hickory Grove and Trinity were each first recorded as publishing
> less than they do, because the text sat in click-to-open tiles, behind a flipbook or on a
> different page. The skill never inherits an old "not published": it re-tests it with tiles,
> flipbooks, the right page, a listing of the domain's real addresses, the school profile and
> a question to the user.

> **🛑 A new edition is the user's call, every time.** Moving a school to next year's catalog
> moves `guideYear`, the teaser, the Compare cells and every card that restates a course count.

> **🔒 A new level goes at the end of `divisions`.** Locale overlays key on the array index, so
> a division inserted at the front silently drops every shipped translation for that school.

> **⚠️ Count by course header, with the school's own rule.** A one-code pattern counted 195 of
> Charlotte Catholic's 199 entries. The rule for each school is in its Compare comment and in
> `sources.md`; a refresh that recounts another way moves the cell for no reason.

> **⚠️ The record's file name decides the card.** It must keep "Curriculum" or "Course
> Selection" after "Course Offerings - ", or the ingest makes a stray card.

**Deliberately cannot:** edit app code, run the ingest, move a school to a new edition or drop
a level without asking, pick between a school's own disagreeing pages, use a third-party page
or a Wayback copy as evidence of a course, invent a description, add a card title or field no
school has, research a school the app does not cover, or deploy.

---

<a id="global-exposure"></a>

## 🌍 `global-exposure`

**Build, extend or refresh one school's Global Exposure area (trips abroad, exchanges, sign-up
dates, a global credential, networks, milestones) from the school's own live site, and hand the
work to `/plan`.**

`.claude/skills/global-exposure/SKILL.md` · added 2026-10-12 · updated 2027-01-02 (plan
`globalrefresh`: build, add-card and refresh modes, `--all` and `--all --cycles-only`; the skill does
its own research and the deep-research PDF step is retired; `/add-school`'s plan follows its *Build
mode*; a K–8 school with the area owes no Compare cells) · supporting files:
`research-brief.md` (the two research passes and the record format; it replaced
`prompt-template.md`), `sources.md` (where each school publishes its trips, when the next year
appears, and what went wrong last time; updated by every run) and `survey.mjs` (a read-only report
that picks the mode and prints the go / no-go bar)

The user asked for it on 2027-01-02, after the same change to `course-offerings`. Until then the
skill could only start a new section, and only from a PDF the user made by hand in Claude deep
research. Charlotte Country Day's section is the standard (since 2026-10-13); Providence Day's is the
model for the `credential` card only.

**Use it when** a school may have posted next year's trips or taken a trip page down:
`/global-exposure <school>`, "has <school> posted next year's trips". Use it to add a card a school
lacks ("add the exchanges card for <school>") or the whole area. Run `/global-exposure --all` in April
and early October, or `/global-exposure --all --cycles-only` for a quick look at who has posted a new
cycle. `/add-school`'s plan follows its *Build mode* for a new school.

| Step | What it does |
|---|---|
| **0** | Tells the developer to **turn on Claude in Chrome**. School pages need it; Google Sites, PDFs and archive copies answer `curl`. |
| **1** | Asks which school; refuses one not in `schools.json`. Runs `survey.mjs` and **takes the mode from it**: build (no data file) or refresh. Add-card when the user names a card the school lacks. |
| **2** | Reads the school's `sources.md` entry, its data file, its records, the six Compare cells, the user's earlier decisions and the `international-travel` entry in `data_dependents.json`. |
| **3** | The **page census**, then a search for a **newer cycle** in four places: the school's menu, the calendar, the news board, one search of its domain. |
| **4** | **Reads the whole site afresh** with `research-brief.md`, and fills any missing year from news stories, then archive copies. |
| **5** | **Compares every fact**: SAME, CHANGED, NEW, ANSWERED, DROPPED or DISAGREEING, after the trip rules (a past trip stays, a missing page is not a cancelled trip, "offered" is not "ran"). |
| **6** | **Every surface**: tiles, headlines and intros, the ledger, the six Compare cells and their tooltips, the Start Here wizard's sentence, and the Faith, College Support, Clubs and School at a Glance cards that restate it. |
| **7** | Tests each card the school lacks against the standard's thresholds. |
| **8** | One round of questions: each dropped fact, a current trip that left the list, a card to add. |
| **9** | Updates the school's one citation record in place with a dated entry, and its `sources.md` entry. |
| **10** | Reports, then invokes `/plan` as `<short slug>globalrefresh`. With no differences, says so in one line and stops. |
| **Add-card** | Researches one card and gives GO or NO-GO (a confirmed absence, recorded). |
| **B1–B7** | **Build mode**: confirm the school, two research passes, map onto the live card registry, a go / no-go on live pages only against the thinnest shipped school, re-verification, one round of questions, then the record and a build brief with the wiring list. `/add-school`'s plan uses B1 to B6, then B7's record, `sources.md` entry and wiring list. |
| **`--all`** | The **full refresh for every school that has the area**, one after another. Progress is saved after every card in `reports/global-exposure/all/PROGRESS.md`, so a run picks up where it stopped. Ends with a quick look at the schools without the area, one round of questions and one plan, `allglobal<mon><yy>`. |
| **`--all --cycles-only`** | The quick check: who has posted a new cycle, or lost a page. One shared record. It cannot say a school is unchanged. |

> **📜 The trip ledger is a history, not an edition.** A new year goes above the earlier ones. A trip
> page that came down after sign-up closed moves the citation to an archive copy. It never removes
> the trip.

> **🛑 Moving the Compare year is the user's call, every time.** `TRAVEL_YEAR` is one year for every
> school, so moving it empties the cell of each school that has not posted the new one. `--all` asks,
> with a before-and-after table, once at least half the schools have.

> **⚠️ "Could not load" is a reason to retry, never a finding.** Country Day's Middle School travel page
> was once reported unloadable. It loaded at once and held the area's richest data.

> **🔒 An AI report is a lead sheet, never a citation.** The one allowed third-party source is a detail
> about an outside event or network (Round Square's conference number). The school's own
> participation still comes from the school.

> **📊 A high school with the area owes six Compare cells**, each with a tooltip; `check:travelrows`
> re-derives them from the ledger. A school that ends at grade 8 owes none, and the check fails if one
> is added.

> **🔐 Privacy:** trip prices and exact travel dates live in the research files only. The
> page shows season + year. No student is named anywhere, athletes included.

**Deliberately cannot:** edit app code, run the ingest, count an archive copy or an AI report toward a
go / no-go, print a fact the record has not verified, move the Compare year, drop a fact or add a card
without asking, call a trip cancelled because its page is gone, or deploy.

---

<a id="learning-support"></a>

## 🧩 `learning-support`

**Research a school's Learning Support & Student Services from its own live website,
decide whether it is enough for a healthy section, and hand a GO to `/plan`.**

`.claude/skills/learning-support/SKILL.md` · added 2026-10-21 · updated 2026-12-19 (the
research brief says the Services "Entrance testing" row is always coded `ADM`, the
ADMISSIONS chip, plan `lsentrance`) · 2026-12-14 (the
deep-research prompt and PDF are retired: the skill researches the school's live site
itself in two passes, and only live pages count toward the go/no-go; user, 2026-12-14) ·
supporting file: `research-brief.md` (the two research passes and their record format;
it replaced `prompt-template.md`)

First built with Hickory Grove Christian's section (plan `learningsupport`). **Charlotte
Country Day is now the depth and fee-row reference** (since #368, replacing Cannon). Hickory
Grove stays the reference only for 504/IEP glossary markers, which CCD lacks. Fill every
field a school publishes; never match CCD's counts (40 staff, 6 Testing entries).

**There is no deep-research PDF any more** (user, 2026-12-14). Every PDF fact had to be
re-checked against the live site anyway, and the PDFs' mistakes cost a round of
corrections each time. A PDF the user attaches anyway is read as a list of leads only.

| Step | What it does |
|---|---|
| **0** | Asks which school. Checks the index for an earlier plan, abandoned ones included. Confirms the domain; a 403 means Chrome (ask the user to turn the extension on). |
| **1** | Reads the live card registry, the data rules and every shipped school's file. |
| **2** | **First pass**: a broad sweep of the school's own pages and PDFs (fee schedules rendered as images too, directory emails) into `Official Site Research.md`. |
| **3** | **Second pass**: tries to close each gap and archive-only item from live pages, and appends verdicts and corrections. |
| **4** | Maps the facts onto the six cards and the service rows. |
| **5** | Scores the cards with counts and gives a **GO / NO-GO**. |
| **6** | One round of questions: proceed, material that fits no card, the two colours. |
| **7** | Invokes `/plan` with the brief. `/implement` follows as usual. |

> **🔒 Official school sources only** (user rule, 2026-10-20). No third-party page is
> evidence of a school service, and no state-funding or public-district content renders.

> **⛔ Live pages decide; archives are leads** (user, 2026-10-26). Charlotte Latin's first
> build was dropped because its detail came from removed pages read through Wayback. A
> Wayback copy, removed page or superseded handbook is marked `ARCHIVE-ONLY` and never
> counts toward the go/no-go.

> **📏 The GO bar is computed at run time from the THINNEST shipped school** (Providence
> Day today, 10 published rows): a live program page, ≥2 of 3 eligibility cells,
> ≥ half that school's published service rows, and a named staff member or a published
> fee. Build to the richest school, gate on the thinnest. A deeper pass is offered
> before any NO-GO.

> **📧 Every named person gets their published email** (2026-10-25): on Who You'll Work
> With and on the Therapy card (`therapy.people`), read from the school's own
> directory and never built from a name pattern.

> **🔎 Testing & Evaluation means identifying a need, not admission** (2026-10-25).
> Entrance tests go in the Services "Entrance testing" row.

> **⚖️ A new school owes its sixteen Compare cells** (2026-12-07, plan `lscompare`). The
> area is on Compare; the plan drafts the school's `ls-*` cells from its cards, with no fee
> amount anywhere, and `check:lsrows` fails the build until they exist and match.

> **⚠️ Programs get renamed.** Hickory Grove's "SCA" URL 404ed because the program had
> become "Educational Support Services". A 404 sends the skill to the site's own
> navigation, never to a "not published" finding.

> **🔑 Some school sites need Chrome.** Several roster sites answer every scripted fetch
> with a Cloudflare challenge (a 403), so those pages are read through the Claude in Chrome
> extension.

**Deliberately cannot:** count an archived or superseded page toward the go/no-go, edit app
code, use third-party evidence, or add a card without the user's approval.

---

<a id="learning-support-episode"></a>

## 🎧 `learning-support-episode`

**Turn one school's Learning Support & Student Services area into a podcast episode.**

`.claude/skills/learning-support-episode/SKILL.md` · added 2026-10-25 · updated 2026-12-04 ·
generator: `scripts/gen_learning_episode.mjs` (`npm run report:learning`) · supporting doc:
`.claude/docs/episode-craft.md`

The repeatable form of the hand-built Global Exposure episodes, for schools whose Learning
Support area has already shipped. It produces the NotebookLM source PDF and the talk-show
prompt in `reports/learning-support/` (gitignored), then judges the takes the user brings back.

1. Lists the eligible schools, computed from `src/data/learningSupport/*.ts`
2. **Freshness check** against the school's own live pages; differences go in an overrides
   file with their provenance
3. **Rewrite for audio.** The generator exits 3 until every fee amount, email, phone number
   and staff name is rewritten (`--skeleton` writes a starter file)
4. School notes (pronunciations, 2–4 must-land lines), then the build, under the 4,900-char prompt budget
5. Hands over the files, the NotebookLM steps and the traps to listen for
6. Judges each transcript against the PDF text **and on how it sounds**; offers an audio
   edit for a line or two, otherwise writes `Prompt v2`, v3… by hand

> **🎚️ It must sound like a show, and a near-final take is fixed in the audio** (user,
> 2026-12-04). A take is judged on its sound as well as its facts, and one or two wrong lines
> are cut from the audio rather than regenerated. Prompt levers, the judging checklist and the
> editing method: [`.claude/docs/episode-craft.md`](docs/episode-craft.md).

> **🧭 The episode follows a parent's questions, not the card order:** big picture → can
> they serve my child → how a need gets noticed → day-to-day support → therapy → wellness
> & health → the team → what the school doesn't say → close (user, 2026-10-25).

> **🔒 What the hosts must not say is kept out of the PDF**, not just banned in the
> prompt: no person's name (roles with counts instead), no fee amount (only "at an extra
> cost"), no Ask the School questions, no entrance-testing row. A prompt rule loses to
> source text pulling the other way.

> **⚠️ Gaps are spoken as gaps.** NOT STATED renders under "What the school's pages do not
> say", which explains that it is not the same as "not offered".

**Deliberately cannot:** edit app code or research data, or deploy. Adding the published
episode to `podcastEpisodes.ts` is a separate PR.

---

<a id="faith-life"></a>

## ✝️ `faith-life`

**Research a faith-based school's Faith & Spiritual Life from its own website, decide
whether it is enough for a healthy section, and hand a GO to `/plan`.**

`.claude/skills/faith-life/SKILL.md` · added 2026-11-26 · updated 2026-12-04 (if the design project cannot be reached through the Claude artifacts tools, stop and ask to reconnect, plan `designmove`; 2026-11-30: the area is on Compare: a new school's plan drafts its eleven `faith-*` Compare cells from the cards, Phase 2 splices them into `metric-values`, and `check:faithrows` fails the build until they exist; plan `faithcompare`; earlier, 2026-11-29: a school that publishes no statement of faith of its own may omit What the School Believes, with the mission moved to the lead; a creed printed as a prayer is not the school's statement; plan `cchsfaithlife`; earlier, 2026-11-28: an eleventh card, Sponsoring Church, for the school's tie to its sponsoring church from its own pages; a passage left out mid-article prints the clean sentences on both sides joined by `…`; plan `cmfaithlife`; earlier, 2026-11-27: the E-for-everyone rule: never records or prints a school's statement on human sexuality; cards cite only menu-reachable pages, an email archive is a lead; plan `cdfaithlife`; earlier, 2026-11-26: Beliefs scoring counts the new `tenets` and `outcomes` blocks, plan `hgfaithlife`) · supporting files:
`research-brief.md` (the two research passes and their record format),
`review-lessons.md` (what the first school's reviews caught)

The repeatable version of Charlotte Christian's section (plan `faithlife`). Unlike
the old `global-exposure` (and like it since 2027-01-02, and like `learning-support` since
2026-12-14), **there is no deep-research prompt and no PDF**:
the skill fetches the school's pages itself, in two passes.

| Step | What it does |
|---|---|
| **0** | Asks which school. Stops if it is not in the app, or if its own site does not call it a religious school. |
| **1** | Reads the live card registry, the data rules and every shipped school's file. |
| **2** | **First pass**: a broad sweep of the school's own pages and linked documents into `Official Site Research.md`, in ten finding sections with a conflicts list. |
| **3** | **Second pass**: tries to close each "not found" and "could not read" from public official pages, and writes `Second Pass Gap Research.md` with a verdict per gap. |
| **4** | Folds the corrections into the first file, cleans both, and re-verifies the facts the cards would print against a fresh download. |
| **5** | Scores the eleven cards with counts and gives a **GO / NO-GO**. |
| **6** | One round of questions: proceed, any material that fits no card, the two colors. |
| **7** | Runs the drafted wording through `review-lessons.md`. |
| **8** | Invokes `/plan` with the brief. `/implement` follows as usual. |

> **🔒 Only the school's own public pages are evidence.** No third-party page, and no
> church, parish or diocese site unless the school's site links that exact document as
> its own. Cards cite only pages reachable from the site's own navigation: an email
> archive or unlinked page is a lead, never a card source (user, 2026-11-27). It applies from
> Covenant Day on; Charlotte Christian's shipped email citations are a recorded exception.

> **📜 A belief statement is copied whole and verbatim.** No summary, no softening, no
> comment. A school that publishes none of its own may omit What the School Believes, and
> a creed printed among student prayers is not the school's statement (Charlotte Catholic,
> user, 2026-11-29).

> **🅴 The site is rated E for everyone (user, 2026-11-27).** The skill refuses to record,
> print, quote or summarize a school's statement on human sexuality, even inside a
> statement otherwise copied whole. The research file records only that further text
> exists. When the passage sits inside an article, the card prints the clean sentences on
> both sides joined by `…` and says nothing about the gap (user, 2026-11-28).

> **🚫 No student is named and no personal staff detail is recorded.** A staff directory
> can print a personal email, a place of worship and a staff member's children.

> **📏 The GO bar is computed from the thinnest shipped school**: a belief or mission
> page, two of chapel / classes / retreats verified with detail, 60% of that school's
> card count, and one named person with a published faith role. A deeper pass is offered
> before any NO-GO.

> **⛪ Sponsoring Church holds only what the school's own pages say about the church**
> (board, appointments, a member discount, shared buildings, church events), never the
> church's site. Added with Carmel Christian (plan `cmfaithlife`, 2026-11-28).

> **🎨 A new card is the only design work.** Mass, theology courses and clergy go on the
> existing eleven cards, whose titles are shared and never renamed per school. Material that
> fits none of them is offered as a new card, which needs the user's approval and a
> Claude Design file before it is built. A data-only add re-captures only the design
> project's *Home* file.

> **⚠️ Step 7 exists because the first build needed four review passes.** They confirmed
> 19 findings, none a wrong figure: counts that did not match their rows, quotes cut
> mid-sentence with the period inside, a scheduled speaker written as past, claims with
> no source on their card, and one fact that Student Clubs already stated differently.

**Deliberately cannot:** edit app code, use third-party or church-site evidence, shorten
or comment on a belief statement, add or rename a card without approval, or add the area
to a school that is not faith-based.

---

<a id="school-at-a-glance"></a>

## 🏛️ `school-at-a-glance`

**Research a school's basic facts from its own website (size, class size, faculty, who
stays, accreditation and leadership, finances, history), decide whether they make a
healthy School at a Glance section, and hand a GO to `/plan`. The area is built (Charlotte
Country Day first), so each run adds one school.**

`.claude/skills/school-at-a-glance/SKILL.md` · added 2026-12-14 · updated 2026-12-16 (never carry a school's debt: no debt cell, tile, headline clause or History entry, for any school, as it may read more negatively than intended; a verify note records the omission and net assets stay, plan `addschoolglancecc`; 2026-12-15: a grid cell, Finances included, links its title to the school's own page when it names a plan, vision or capital campaign, as entries already did: Latin's Vision2020 campaign; earlier the same day, no "Financial report" / "Annual report" cell in The School's Finances, removed from Country Day and Charlotte Latin at the user's request; earlier the same day, Step 2b: for a financial fact the site does not publish, such as the endowment, the school's own Form 990 on ProPublica Nonprofit Explorer is the secondary source, read through each schedule's own frame URL, dated to its fiscal year; the live site stays primary, plan `addschoolglancelatin`; earlier the same day, an entry naming a plan or document the school explains on its own page links to it, school pages only; earlier the same day, a cell's text is one short line about the figure: no caveat about what the school does not say unless it changes how the figure reads, no corroboration, coed only when single-sex; earlier the same day, Ask the School removed: the section holds facts about the school, a gap shows as its NOT STATED cell, a figure stated two ways that matters to a parent names both pages in the cell's text, and an odd card count makes the last card span the row; earlier the same day, Families Who Stay removed: re-enrollment and alumni count are stat tiles and Students & Campus cells, every tile is backed by a card cell that cites its page, the tile row holds four tiles in a set order with fill-ins, re-enrollment by division is no longer researched, the cards pair up with Ask the School beside History, and the GO test needs three of the five content cards; earlier the same day, no section lead: the section opens on its heading and stat tiles, since Country Day's summary sentence restated the tiles and cards, and the data contract has no `lead` field; earlier, 2026-12-14: a *Layout and order* section from the user's review of the first build: six cards two to a row when closed, long Accreditation & Leadership and History cards scroll, so history and leadership lists are never trimmed, and related cells sit side by side; a figure stated two ways by a trivial margin stays a dev-only verify note, never an Ask question, and Ask the School carries only the questions a parent would ask on a tour, never administrative ones; from the first review: register every restated figure, check the school's other cards before printing a fact they also state, and treat design wording as a draft, never a source; the area is built, plan `addschoolglanceccd`: Step 0 is next-school mode only, Step 1 reads `src/data/schoolGlance.ts`, `src/data/schoolGlance/<slug>.ts`, its README and `en.json` `cards["school-at-a-glance.*"]` / `glance.*`, and the first-build list is marked done and kept as history; earlier the same day: every plan regenerates DATA-SCHEMA.md and checks the school and its extra data points appear in it; the first build teaches the generator to list each card's data points per school; earlier the same day: the table of contents lists it in the top group, between Welcome Video and Latest News)

Picked from `/research-area-ideas` (2026-12-14, the top-ranked idea, 12 of 13 schools) and
designed first: the design project page *School at a Glance Section*, drawn from Charlotte
Country Day and approved by the user the same day. Like `faith-life` and `learning-support`,
there is no deep-research prompt: the skill reads the school's pages itself.

| Step | What it does |
|---|---|
| **0** | Asks which school and confirms it by name and city. The area is built (Charlotte Country Day first, plan `addschoolglanceccd`), so every run is **next-school** mode. |
| **1** | Reads the live contract: `src/data/schoolGlance.ts` (registry, types, icon and word vocabularies), the README, every shipped school's file and the `glance.*` chrome. |
| **2** | Reads the school's site **in Claude in Chrome**, against a checklist of nine themes that is a starting point, never the limit. |
| **2b** | For a financial fact the site leaves out (most often the endowment), reads the school's own **Form 990** on ProPublica Nonprofit Explorer: latest fiscal year → View Filing → the schedule's own frame URL. Endowment is Schedule D, Part V, line 1g. |
| **3** | Writes `Official Site Research.md`: every fact quoted with its page, figures stated two ways, not found, LEADs. |
| **4** | Re-verifies every figure the cards would print. |
| **5** | Scores the cards with counts and gives a **GO / NO-GO**. |
| **6** | One round of questions: proceed, and which figure to print when the school states one two ways. Never "may I add this data point". |
| **7** | Draws any new card, cell kind or tile shape in the design project first, as a school variant page, and byte-verifies it. |
| **8** | Invokes `/plan` with the brief. (The first-build list that built the area is kept in the skill as history.) |

> **💵 Financials: the live site first, the Form 990 second (user, 2026-12-15).** The
> school's own tax return, read on ProPublica Nonprofit Explorer, fills a financial gap the
> site leaves; it never replaces a figure the site prints. Two traps: the filing page holds
> each schedule in a cross-origin frame (its text and `fetch()` both come back empty or 403,
> so navigate to the frame URL), and a name search returns same-name schools elsewhere, so
> match the city. Charlotte Latin's endowment was the first.

> **🚫 Never a school's debt (user, 2026-12-16, every school).** No total debt, loan, bond,
> refinancing, interest rate or 990 liabilities on any card, tile or headline, because it
> "may come off more negative than anticipated to the viewers". The figure stays in the
> research record and a dev-only verify note says it was left out, so a later re-check
> does not add it back. Net assets stay. Charlotte Christian's Total debt cell was the first
> removed.

> **⭐ Standing approval: more data points, not the design's data points (user,
> 2026-12-14).** "You are full in your approval to add different or more data points you
> want to touch on. Don't just confirm to what the design has." The design shows what
> Country Day publishes; it is not a template or a ceiling. The skill adds a cell, tile,
> entry or card for whatever a school publishes, without asking per school, and reports
> what it added. Design-first still applies to a new shape (Step 7). The approval covers
> this area only.

> **📍 Placement (user, 2026-12-14):** after the Welcome Video and before Latest News, the
> one research area above the news. The side rail and header chips list it in the top group,
> between Welcome Video and Latest News and above the "Research areas" label, so the list
> matches the page (no new design drawing needed, user). Built in plan `addschoolglanceccd`:
> a later school needs nothing for this. Off Compare until its own plan; counted in the
> `/add-school` area floor (user, 2026-12-14).

> **📐 Layout and order (user, 2026-12-14, revised 2026-12-15).** The section opens on four
> stat tiles with no lead sentence, each tile backed by a card cell that cites its page.
> Five cards (Families Who Stay and Ask the School were removed, 2026-12-15). Closed, they
> sit two to a row, and when the count is odd the last card spans it. An Accreditation & Leadership or History card with more
> than six entries scrolls in place (a window 30% shorter than Learning Support's staff
> list) and prints in full, so a plan **never trims** a school's history or leadership
> list. Within a grid card, related cells sit side by side (the annual fund's share of the
> budget right after the annual fund). Every card with a NOT STATED chip carries the
> legend that explains it. The layout, scroll and legend rules are built in; the cell order
> is drafted in each plan.

> **🔑 Most roster sites need Chrome.** Ten of fourteen (every Finalsite school) answer a
> scripted fetch with a Cloudflare challenge, so fetch agents come back empty. Read
> `textContent` (Country Day's enrollment sits in a hidden "By the Numbers" tab).
> `charlottecatholic.org` is not allowed in the extension; its own PDFs fetch.

> **🔒 Official live pages only.** Never a third-party site, an archived page or a search
> snippet: a snippet gave Davidson Day 545 students and 13 per class against a live 565
> and 14.

> **🚫 No comparisons, no student names.** A school's own "largest endowment in NC" or
> "first NC school to offer the IB" is printed without the comparison. A history milestone
> that names a former student is left out.

> **🗂️ The data schema stays current.** Every plan runs `npm run schema` and `check:schema`
> and confirms the school and every data point added beyond the design appear in
> `DATA-SCHEMA.md`. The first build makes the generator list each card's data points per
> school, so `/add-school` and the next run can see what other schools carry. A review bug
> triggers the schema-doc check.

> **📏 GO bar:** enrollment or a ratio published, an accreditor named, four cards with a
> published figure, and (once schools have shipped) 60% of the thinnest shipped school's
> card count, counted every run. An unpublished fact is a dashed NOT STATED chip; a card
> that would be all chips is omitted.

**Deliberately cannot:** edit app code, use non-official or archived evidence, print a LEAD,
name a student, compare schools, build a new shape undesigned, or limit a school to the
design's cells.

---

<a id="transportation-and-carpool"></a>

## 🚌 `transportation-and-carpool`

**Research how students get to one school from its own website (bus routes and stops, fares,
shuttles and the late bus, sign-up, carpool, parking and student driving), decide whether it
makes a healthy Transportation & Carpool section, and hand a GO to `/plan`. For a school that
already has the section, read the site afresh and plan only what changed. The area is built
(Charlotte Country Day first, plan `transportccd`; Cannon second, plan `transportcannon`; Providence
Day third, plan `transportpd`; Charlotte Latin fourth, plan `transportlatin`; Charlotte Catholic fifth,
plan `transportcatholic`; Gaston Day sixth, plan `transportgaston`; SouthLake Christian seventh, plan `transportsouthlake`), so
each run adds or refreshes one school.**

`.claude/skills/transportation-and-carpool/SKILL.md` · added 2026-12-23 · updated 2026-12-27 (the seventh build: ordered stops with no time at school still use the stop grid or route lines, and morning and dismissal directions are kept apart; the sixth build: a WordPress site's page and upload lists make a full search possible, and a bus that waits at a stop shows its departure; the fifth build: a bus shared with other schools is cut at this school's campus; refresh mode: a school with a data file is refreshed from a fresh read of its site, and the skill picks the mode itself; 2026-12-25: Bus Routes & Stops takes one of four standard layouts from what the school publishes: a stop grid or route lines for ordered stops, the departure board for times buses leave with no arrival times, the Day chart for pickup points with times and no order, or the service-area map for place names alone)

Picked from `/research-area-ideas` (2026-12-14, idea #3, 7 of 13 schools), named by the user
the same day, and designed first: the design project page *Transportation & Carpool Section*,
drawn from Charlotte Country Day. The user approved the design and asked for this skill on
2026-12-23, modeled on `school-at-a-glance`: same phases, file locations and conventions.

| Step | What it does |
|---|---|
| **0** | Resolves the school from the argument; with none, or no exact match, it asks first. Then it picks the mode from the repo: no `src/data/transportation/<slug>.ts` means **add**, a file means **refresh**. It says which and why, and never asks. |
| **1** | Reads the approved design page from the design project **every run**, and stops if the artifact connector cannot read it. It also reads the live data contract and every shipped school's file. |
| **2** | Reads the school's site **in Claude in Chrome**, following transportation wherever it lives: bus pages, public portal pages, handbooks, fee schedules, registration forms, route PDFs, maps, parking and driver policies, carpool pages, a bus provider the school links to. Saves raw PDFs, handbooks and map images in `source-material/transportation/_raw/<school>/` (local only, never ingested). |
| **3** | Writes `Official Site Research.md`: a sources table (URL and date read), every fact quoted with its page, stated two ways, not found, **held with no card yet**, the **four Compare values**, LEADs. |
| **4** | Re-verifies every time, fare, date and quote the cards would print, and that each tile equals its card figure. |
| **4b** | Chooses the layout from what the school publishes: grid and lines, departure board, Day chart, service-area map, or none. For the Day chart it lists the rows in pickup order. For the grid it works out the column order for each group and checks every route against it. With no single order, or more than 10 columns, the school uses route lines at every width, and the report says why. |
| **4c** | Service-area map only: looks up where the campus and each place are, in a public gazetteer (towns) or county GIS and OpenStreetMap (neighborhoods), checks each name for a twin, and records the source and date. A place it cannot find, or whose name could mean two places, stays off the map. It never estimates. |
| **5** | Scores the six cards with counts and gives a **GO / NO-GO**. |
| **6** | Reports, with four extra parts (found with no place in the design, marked NOT STATED, design change proposals, the routes card's layout), and asks one round of questions. |
| **7** | Only when the data clearly does not fit: draws a **design change proposal** on its own page in the design project and waits for approval on that change. |
| **8** | Invokes `/plan` with the brief. The plan adds the school's data file and its translations; the area itself is built. |

> **🔄 Refresh mode** (user, 2026-12-26), for a school that already has the area. It uses the same
> steps, with no go / no-go:
>
> | Step | What it does |
> |---|---|
> | **R1** | Reads the data file, the record, the user's earlier decisions (never asked again while the pages read the same) and every other card that restates the area. |
> | **R2** | A fresh pull: classes every cited URL (live, redirected, moved, reduced, gone), then reads the whole site again, since a new bus page does not change the pages already cited. |
> | **R3** | Classes every fact: same, changed, new, answered (a NOT STATED gap now published), settled by the school, dropped or disagreeing. Routes, stops and times are compared by script. |
> | **R4** | Chooses the layout again. A school that now publishes more, or less, may move to another of the four standard layouts without approval. |
> | **R5** | Asks, in one round: a new school year while the current one is still live, and each dropped fact. When only the new year is live, it updates without asking. |
> | **R6** | Updates the one research record in place with a dated Refresh entry. A second file would publish two sets of fares. |
> | **R7–R8** | Reports old → new with counts and hands `/plan` a `<school>transportrefresh` brief that changes only what moved. With no differences it says so and stops. |

> **⛔ No standing approval.** School at a Glance may add a card without asking; this area
> may not. A new card, a different card layout, a route map, a fare calculator or a new stat
> pattern is a proposal the user approves first, and it is built from the approved design
> page, never from the proposal text. The bar is high: one strong proposal beats five
> marginal ones.

> **🧩 Adapting without asking.** Inside the approved design: which four facts fill the
> tiles, dropping a card the school has nothing for, the school's own names for zones,
> routes, codes and cells, and more or fewer routes, entries and questions. Each is listed
> in the report.

> **🚏 Bus Routes & Stops has four standard layouts, and what the school publishes picks one, in this order.**
>
> **Ordered stops: the stop grid or route lines** (user, 2026-12-25, plan `routelines`). A wide card
> shows a stop grid, one column per stop; a narrower one shows route lines. Both print the same
> stops and times, with a "Your stop" picker. A stop with no published time is NOT STATED, never
> an estimate. A loop, a split route, day-by-day schedules or door-to-door service is a design
> change.
>
> **Times the buses leave, and no arrival times: the departure board** (user, 2026-12-25, plan
> `transportlatin`, Charlotte Latin first). One row per stop, with a circle when the bus leaves the stop
> and a square when a bus leaves school, and a "Your rider" picker by grade. A narrow card shows one
> block per stop. When a bus reaches school or a stop is NOT STATED and is asked in Ask the School. More
> than six times in a half, different times on different days, or arrival times for some stops is a
> design change.
>
> **Pickup points with times, but no order: the Day chart** (user, 2026-12-25, plan `daychart`,
> Providence Day first). One row per pickup point on one time scale, with a circle at the pickup and
> at each drop-off. The time at school is always NOT STATED and is asked in Ask the School. No
> arrival, departure or ride length is ever drawn, and no order is read into the times.
>
> **Place names only: the service-area map** (user, 2026-12-25, plan `servicemap`, Cannon first). Every
> place once in one alphabetical list, with a map beside it of where each lies from campus. A card 760px
> wide or less has the list alone, and the map is not in the page. The map shows no stop, route or ride
> time. It replaced the name pills, which must not come back. An entry that is not one place, places one
> scale cannot show, and fewer than three places on the map are design changes.

> **📍 Map positions are ours, and are the one fact not from the school.** They come from public sources,
> are listed under their own heading in Show sources, and are never copied from the design page, whose
> markers were placed by hand. A school that gives the order but not the times gets the grid or route
> lines instead, with NOT STATED chips.

> **❓ NOT STATED feeds Ask the School.** Every gap a parent would expect is a dashed NOT
> STATED cell with a sentence on what was looked for, **and** a question in Ask the School.
> The data type requires the question, so a gap without one does not compile. A
> contradiction between the school's own pages ("7 bus stops" against six named stops) is a
> question too, never resolved by us.

> **📦 Where things are kept.** The committed record is the research `.md`. Raw PDFs,
> handbooks and map images go in `_raw/<school>/`, gitignored and outside the ingest, which
> would otherwise ship a whole handbook in `src/content/`.
> Data beyond the design stays in the record's "Held, no card yet" section, never unrendered
> in `src/data`, which ships publicly and is translated nine times. A school that gets no
> section keeps its four Compare values in `source-material/transportation/_compare/`,
> because a `<school>/` folder would make the section render.

> **📊 Four Compare values, no Compare rows.** Bus service, round-trip fare for a first
> child, activity or late bus, registration deadline: captured per school in a comparable
> form and held in a typed, unrendered `compare` block, which `check:transportation` holds to
> the cards. The area is off Compare until its rows get their own plan and design page.

> **🔒 Official live pages only; never sign in.** Local press is a LEAD and nothing from it
> is printed. A third-party bus provider's page counts only when the school's site links to
> it. No student is named, and no bus driver's name or phone number is carried, though route
> sheets often print both.

> **🔁 Figures already live elsewhere.** Bus fares and times sit in some schools' Financial
> Aid, After School, Summer Programs and School at a Glance cards. This area is their home;
> each restated figure must match and is registered in `scripts/data_dependents.json`.

> **📏 GO bar:** a live page says how students get to school (a "no buses" statement
> counts), two of the five content cards hold a published fact, four published facts in all,
> and (once schools have shipped) 60% of the thinnest shipped school's content-card count,
> counted every run. A school that publishes nothing gets no section.

> **📍 Placement and floor (user-approved plan, 2026-12-23):** a research area directly
> after After School. Out of the `/add-school` area floor, since a school may publish
> nothing on getting to school.

**Deliberately cannot:** edit app code, work from a summary when the design page cannot be
read, sign in, use press or third-party pages as evidence, guess or borrow a figure, resolve
a school's own contradiction, name a student or a driver, compare schools, build an
unapproved shape, add a section for a school that publishes nothing, build the Compare
rows, or, in a refresh, drop a fact, remove the section or move to a new year while the current one
is still live without asking.

---

<a id="wells-fargo-cup"></a>

## 🏆 `wells-fargo-cup`

**Add a school to the Sports area's Wells Fargo Cup card, or refresh the Cup data the app
already shows.** The repo picks the mode. A school without the card gets **add mode**: its ledger
rows re-verified against the association's own tables, its point sources confirmed, and a GO handed
to `/plan`. A school with the card, or no school named, gets **refresh mode**: every ledger row and
link against the live tables, then a correction, the yearly season roll, or nothing to change.

`.claude/skills/wells-fargo-cup/SKILL.md` + `standings.mjs` (the read-only comparison script) · added 2026-10-31 · updated 2027-01-01 (refresh mode, plan `cuprefresh`: on its first run it found that the 2025–26 link on 11 school pages opened the unfinished 2026–27 table)

The card is data-driven, with a shared ledger in `src/data/wellsFargoCup.ts` and everything
computed in `src/lib/wellsFargoCup.ts`. So a new school normally needs a `cup` block and no
component change. Providence Day is the shipped model. The ledger also feeds three Compare
rows, `cup-finish`, `cup-titles` and `cup-best`, so a new season or a ledger correction moves those typed
cells, and `check:cup` fails until they match.

With SouthLake Christian (plan southlakecup), the twelfth card, every roster high school has
the card, so add mode next runs for a newly added high school.

**Use it when** a school should get the Cup card ("add the Wells Fargo Cup for <school>", "add
the next school to the Cup card"), or to check the Cup we show: "refresh the Wells Fargo Cup", "is
the Cup data current", "are the 2026–27 Cup standings final", "roll the Cup to the new season". Run
the refresh in **late June or July** once both associations have posted, in **September** for late
corrections, and in **January**, when last season's link moves.

**Add mode**

| Step | What it does |
|---|---|
| **1** | Picks the mode; stops on a K-8 school or one not in `schools.json`. |
| **2** | Runs `standings.mjs` over every season's official table, which compares that school's rows and its divisions' leaders. |
| **3** | Builds the point sources for all six seasons from the association's own results (the NCISAA bracket archive, or the NCHSAA record books) and the school's title list, not the three-season `record` card, and drops anything unconfirmed. |
| **4** | Reports **GO / NO-GO**, with the computed headline, tiles and table rows. GO needs one verified season. |
| **5–6** | Saves the record to `source-material/sports/<slug>/` and invokes `/plan` as `<slug>cup`. |

**Refresh mode**

| Step | What it does |
|---|---|
| **R1** | Runs `standings.mjs`: a link that opens the wrong season, a ledger row that differs from its page, and how far the newest season has got. Exit 2 means a page could not be read, and then nothing counts as clean. |
| **R2** | Reads the NCHSAA's posts by hand against Charlotte Catholic's rows. |
| **R3** | Names the outcome: season roll, correction or nothing to change. Nothing to change writes no files. |
| **R4** | Checks the point sources of the named school, or of every school on a roll. |
| **R5** | Finds every sentence that restates the Cup. |
| **R6** | Reports before and after for every school, and asks. |
| **R7** | Saves one record per standings holder and invokes `/plan` as `cuproll<yy>` or `cupfix<mon><yy>`. |

> **🏁 Finished seasons only, and the roll is the user's call.** A season goes in once both
> associations have posted their finals. The window stays six seasons, so the oldest drops, and a
> title can leave with it.

> **🔒 Official association tables only.** An AI report is a lead to check, never a source:
> the report behind the design matched 10 of 60 official cells.

> **🧮 Computed figures are never typed.** A component change for one school means the
> shared logic has a gap, and the skill says so.

**Deliberately cannot:** edit app code, use an estimate for an unverified season, list a
"recurring point source" with no confirmed year, or deploy.

---

<a id="summer-schedule-builder"></a>

## 🗓️ `summer-schedule-builder`

**Add the Summer Programs area's third card, The Summer Schedule Builder, to another school:
transcribe its full priced camp slate from its own live pages and brochure, check its summer
fits the builder's shape, and hand a GO to `/plan`.**

`.claude/skills/summer-schedule-builder/SKILL.md` · added 2026-12-20 · updated 2026-12-22 (`/summer-refresh` now offers the builder to a school without it during a refresh, its Step 4b, using this skill's Steps 3–5; plan refreshbuilder; earlier, 2026-12-21: a school that already has the builder now goes to `/summer-refresh`, which owns every season roll and same-season correction; step 1 runs `summer-refresh/survey.mjs` in place of a throwaway script; step 7's Catalog, Cost Planner and Compare items keep only the builder's own fields and point to `/summer-refresh` Step 6's surface checklist, and the Phase 2 translation lines moved to `/summer-refresh` Step 9, plan `summerrefresh`; earlier: four more school rules fit by data, plan `charlottelatinschedulebuilder`: After Care in tiers that end at different hours (`afterTiers`), a combined rate covering one named tier (`completeCareWith`) under the school's own name (`careBundleName`, "Super Care"), an `'onCampus'` lunch rule sold only in a week whose camps cover lunch, half-year ages (3.5–4.5), and `priceAtVendor` for a camp an outside company prices, listed but never added; shape rows 3, 4, 5 and 8 updated; step 2 notes that a catalog may be posted on Issuu before the school's site links it, and that a flipbook has no text layer; earlier: two Phase 2 traps from plan `charlottechristianschedulebuilder`: splice every topic the diff touches, After School's summer box included, and allow U+200C/U+200D when rejecting zero-width characters; earlier: four more school rules fit by data, plan `charlottechristianschedulebuilder`: `preKLabel` 'TK'/'JK' for grade −1, single-sex from a grade label ending " girls"/" boys", an optional `completeCare` (no combined rate: Before + After are added), a `'bridgeCare'` lunch rule with no options (free Lunch/Bridge Care with a morning + an afternoon camp, packed lunch), and `registrationRise` for a fee that rises after a date; shape rows 3–6 updated, and `audit:summerbuilder` builds a morning + afternoon "full day" for a school with no full-day camp; earlier: step 7 notes that `audit:summerbuilder` also checks the picker's phone view, one block per camp below 720px with no sideways scroll at 390px and 320px, so a new school's long names and tags are tested there, plan `pickermobile`; earlier: one camp keeps one spelling across its rows or the user decides, because the picker's `+N` also-offered badge links rows by exact name, and `audit:summerbuilder` now checks the badges and the week-block category tag, plan `othersessions`; earlier the same day: an age school and lunch options now fit by data: shape rows 3, 5 and 6 name `basis`, `ageMin`/`ageMax`, a `Rising …` grade-listed row, `ageAsOf`, `lunch.included`, `lunch.options`, `CampRow.lunchIncluded` and `registrationPer`, plan `buildershape`; then `registrationPer: 'unstated'` for a school that does not say who pays, single-sex flags only from a `(G)`/`(B)` in the name, a scripted both-ways check of every row against the camp's own page, and `audit:summerbuilder --school <slug>`, plan `cannonschedulebuilder`)

The card (plan `schedulebuilder`, PR #606, Providence Day first) lets a parent set a rising
grade (or, since plan `buildershape`, an age), pick real camps session by session, and see the
plan by week and by month with a total for tuition, care, lunch and registration; clashes are
flagged "Conflict"; a clean plan prints on one Letter page. It is data-driven: a school's card
turns on when its module has `catalog`, `costPlanner` and `scheduleBuilder`, and
`check:summerbuilder` holds every row's builder fields (`amount`, `gradeMin`/`gradeMax` or
`ageMin`/`ageMax`, `offerings`, `run`) to its display fields, the builder's care rates to the
Cost Planner's, and each lunch option to the add-on with its id. So a school that fits needs
data only. Four schools have it: Providence Day, Cannon, Charlotte Christian (its 2027
slate, plan `charlottechristianschedulebuilder`, with JK, no combined care rate, free
Lunch/Bridge Care and a registration fee that rises after May 18) and Charlotte Latin (its
2027 slate, 191 rows, plan `charlottelatinschedulebuilder`, with half-year ages, After Care in
two tiers, Super Care, lunch only for a camper on campus at noon, and Nike Tennis listed but
priced by its vendor).

**Use it when** a school should get the builder: `/summer-schedule-builder`, "add the schedule
builder for <school>", "which schools could get the schedule builder".

| Step | What it does |
|---|---|
| **1** | Asks which school; surveys every summer module with `summer-refresh/survey.mjs`; stops on a school not in the app or without a Catalog and Cost Planner, and sends a school that already has the builder to `/summer-refresh`. A school without it may also get the builder through `/summer-refresh` Step 4b. |
| **2** | Reads the summer site, session pages, rates, lunch and terms pages, and (after asking) the brochure and camp planner PDFs, in Claude in Chrome. Builds on the coming summer if it is posted, else on the newest season the school has published, up to two summers old (user, 2026-12-20). |
| **3** | Transcribes **every** priced row: sessions with the block per session, rising grades or ages, price, (G)/(B), NEW, audition, multi-week runs; cross-checks each against the live session pages. Lists every camp printed under two spellings and puts each to the user (one name, or keep both and lose the `+N` badge between them). |
| **4** | Checks the shape: week-long sessions, one price per row, rising grades (TK or JK) **or ages** (half years included; a camp the school lists by grade shows at every age), weekly Before/After care with or without a combined rate (After Care may come in tiers, with the combined rate covering one named tier), lunch under one of four rules (with a full day or two halves, always charged, none sold with free bridge care, or sold only to a camper on campus at noon), one registration fee per family, per camper or unstated that may rise after one date, one camp-day frame; a camp an outside company prices is listed but never added. |
| **5** | Reports **GO / NO-GO** with counts: GO needs every priced row complete, every session's camp days, the five rates, and no shape gap. |
| **6–7** | Writes the transcription record to `source-material/summer-programs/<slug>/` and invokes `/plan` with a two-phase brief: the builder's fields on every row, `scheduleBuilder`, the add-on ids the builder reads, NEW flag and `audit:summerbuilder`, plus every other summer surface by `/summer-refresh` Step 6's checklist and the Phase 2 lines from its Step 9. |

> **⚠️ Never bend a school to fit.** The engine encodes weekly care, and since plan
> `buildershape` reads the camper basis (grade or age), the lunch rule and options, and the
> registration basis from data; since plan `charlottechristianschedulebuilder` also the word
> for grade −1, whether a combined care rate exists, a no-lunch bridge-care rule and a
> registration fee that rises after a date; since plan `charlottelatinschedulebuilder` After
> Care tiers, a named bundle, an on-campus lunch rule, half-year ages and vendor-priced camps.
> Inventing a rate, converting a grade row
> to ages the school does not publish, or dropping unpriced rows makes the card wrong while
> every check passes, so a mismatch is reported as an engine change, which is new logic and
> goes through the design project first.

> **⚠️ Brochure traps.** Session marks may be glyphs or text, placed by x-coordinate and
> verified on a rendered page; multi-week camps hide in merged cells; NEW may be colour only;
> names can lose commas; a short week can drop a Monday, so sessions carry explicit dates;
> one camp printed two ways in two weeks is two camps to the `+N` badge (Cannon has three such
> pairs). A catalog may be posted on Issuu before the school's own site links it (Charlotte
> Latin's 2027 one was), and a flipbook has no text layer: read its page images in Chrome.


> **📅 Which season.** The coming summer if its brochure is posted, and then the whole
> summer area moves to it. If not, the newest published season, no more than two summers
> before the current one (with 2027 current, 2026 or 2025; never 2024). A builder on a past
> season names it in its subhead and a `stale` flag, and the Catalog and Cost Planner sit on
> the same season.

> **🔒 Live page beats PDF unless the user says otherwise.** Providence Day's brochure-first
> exception was the user's call for that school only.

**Deliberately cannot:** edit app code, use a third-party camp listing, build on a past
season, ship a builder for a partly priced catalog, invent a rate or lunch rule, decide a
live-page-vs-brochure disagreement alone, name a student, or deploy.

---

<a id="cup-episode"></a>

## 📣 `cup-episode`

**Turn one Wells Fargo Cup division (NCISAA 4A, 3A, 2A or NCHSAA 6A) into a podcast
episode, with hosts who bring a sports network's championship energy.**

`.claude/skills/cup-episode/SKILL.md` · added 2026-11-06 · updated 2026-12-04 · generator:
`scripts/gen_cup_episode.mjs` (`npm run report:cup`) · supporting doc:
`.claude/docs/episode-craft.md`

The sports counterpart of `learning-support-episode`. It reads the shared Cup ledger and the
roster schools' sports cards, and produces the NotebookLM source PDF and the talk-show prompt
in `reports/wells-fargo-cup/` (gitignored), then judges the takes the user brings back.

1. **Asks which division**, from the list the generator computes: every division with at
   least one roster school in its latest season. Flags a one- or two-school division first.
2. **Freshness check** against the association's own standings. Any cell that differs, or a
   newer final season, **stops** the build and routes to `/wells-fargo-cup`.
3. **The live season.** In-progress standings go in a `--live` file and their own segment;
   this season's point-earning results go in `--extras`, each with its URL.
4. Persists what was fetched to `source-material/` through a small `data/cup-…` PR.
5. **The name gate.** The generator exits 3 until every student or pro name is rewritten
   (`--skeleton` writes a starter file). Then notes and the build, under the 4,900-char budget.
6. Hands over the files, the NotebookLM steps (**Length: Longer**) and the traps to listen for.
7. Judges each transcript against the PDF text **and on how it sounds**; offers an audio
   edit for a line or two, otherwise writes `Prompt v2`, v3… by hand.

> **🎚️ It must sound like a show, and a near-final take is fixed in the audio** (user,
> 2026-12-04). A take is judged on its sound as well as its facts, and one or two wrong lines
> are cut from the audio rather than regenerated. Prompt levers, the judging checklist and the
> editing method: [`.claude/docs/episode-craft.md`](docs/episode-craft.md).

> **🧭 The episode order:** what the Cup is → how points work → the whole field and six
> seasons of champions → where it stands right now (only with live rows) → one segment per
> roster school, best latest place first → the race at the top → close.

> **🔒 Coaches may be named; students never are** (user, 2026-11-06). `honors`,
> `pipeline.roster`, `record.bars` and `record.seasonDetail` never render, every other string
> is scanned against every roster and pro name, and a source that names a student or is a
> per-person page (`/player/`, `/roster/`) is dropped from the Sources list. The gate only
> knows names in the data, so the PDF is still read: "his son Zeke" got past it on the first build,
> and a source the read turns up is dropped with an overrides key `"source:<url>": null`.

> **⚠️ Hype in the delivery, never in a fact.** Every streak ("four straight 4A Cups",
> "three straight state titles") is a computed sentence in the PDF, so a hyped host never
> has to count.

**Deliberately cannot:** edit app code, the Cup ledger or any card; speak a student's name;
build on a ledger the association disagrees with; or deploy. Adding the published episode to
`podcastEpisodes.ts` is a separate PR.

---

<a id="athlete-commits"></a>

## 🎯 `athlete-commits`

**Refresh one roster school's College Pipeline card and its four Compare commit rows by
cross-referencing its varsity rosters against college rosters and recruiting services, then
hand the verified record to `/plan`.**

`.claude/skills/athlete-commits/SKILL.md` + `signing-sources.md` · added 2026-11-08 · updated 2027-01-02 (plan `allseniorsjan27`, after the first `--all` run: whole commitment lists read first, then one name per search in `extended` mode; `signing-sources.md` gains *Whole lists* and *Rosters with class years*; lacrosse and swimming are their own R12 groups); 2027-01-01 (`signing-sources.md`: where each school posts its signings, its website pages and its official Instagram accounts); 2027-01-01 (`--all`: the seniors pass for every high school, at full depth, resumable, one plan); 2027-01-01 (plan `seniorsonly`: the `--seniors-only` flag; Chrome asked for in both modes; the window roll now lists the class year typed in the code); 2026-11-23 (plan `allcommits`: four Compare rows with `all-commits-2426`; counted means listed, with `JUCO` and `Other` levels; the floor-wording rule); 2026-11-22 (Notre Dame counts as Power 4 in every sport, football included); 2026-11-08 (every
varsity sport, HighSchoolOT trackers, LaxNumbers; window check, per-class retention file,
`seniors-committed` row; the current-senior pass — timing, roster-wide mode, evidence
grading — after the eleven-school sweep in plan `seniorsrow`)

The repeatable version of plans `cannoncommits` and `cannoncommits2`. A shallow web search
had given Cannon six commitments across 2024–26; reading every varsity roster (the school's
site plus MaxPreps, 2023-24 → 2026-27) and following each senior to a college roster found
**fourteen**, among them two Power 4 signees the card never had (Austin Swartz – Miami, Hayes
Galloway – North Carolina). A second pass over the sports the first had skipped found nine
more, eight of them lacrosse, including a third Power 4 (Brevin Wilson – North Carolina) —
so the skill now covers **every varsity sport the school fields**, with depth tiered by
whether a sport has a commitment database. The card is data-driven, so a refresh is data
only: `pipeline` in the school's `sportsPrograms` module, and `p4-commits-2426`,
`d1-commits-2426`, `all-commits-2426` and `seniors-committed` in `metricValues.ts`, which
`check:consistency` R1b gates against the roster.

**Counted means listed** (user, 2026-11-22): every commitment a funnel total counts is a
named roster row. Junior colleges are `JUCO`, a college team outside any association
(dance, cheer) is `Other`, and only where the school fields that sport at varsity; neither is ever filed as D3, and both count in the all-levels
figure only. There is no off-roster count. Row notes and tips never say "documented
minimum": they say what the school publishes, then "so the real count may be higher".

**Use it when** a school's pipeline card may be stale: `/athlete-commits`, "find new college
commits for <school>", "cross-reference <school>'s rosters", "are there athletes we're
missing for <school>". For the senior class alone, in the weeks after a signing wave:
`/athlete-commits <school> --seniors-only`, "check this year's seniors at <school>". For every
school's seniors: `/athlete-commits --all`.

| Step | What it does |
|---|---|
| **0** | Tells the developer to **turn on Claude in Chrome** and loads the browser tools in one call. |
| **1** | Asks which school; **refuses a school not in `schools.json`**, stops on a K-8 school, flags a school with no `pipeline` card as a UX-gate case. Reads what the card holds today and **runs the window check** — if a class has graduated past the Compare window's last year, tells the user it is time to roll the window by one. |
| **2** | Pulls the rosters for **every varsity sport**: the school's own team pages (current classes) and MaxPreps for the last three seasons plus the current one (graduating classes). |
| **3** | Greps the school's name in all 17 **HighSchoolOT per-sport recruiting trackers**, then cross-references every senior — RealGM and LaxNumbers in Chrome, the NC Football News trackers, PrepVolleyball, SwimSwam, TennisRecruiting, MileSplit, TopDrawerSoccer, Prep Girls Hoops — and confirms each on the **college's own roster**. Applies the graduate test. **The current-senior pass** runs roster-wide first (statewide trackers, club commitment lists, the Observer previews, grepped for every school the run covers), confirms each class year on the school's roster, and grades verbals by source type. |
| **4** | Classifies with the existing level / conference / sport vocabulary (junior college → `JUCO` with `NJCAA`; dance or cheer → `Other` with `—`; never D3); `rank247` only where 247 publishes a Composite rank. |
| **5** | Reports new, changed, verbal and ruled-out athletes, the funnel and Compare deltas, and the nulls separately from the unchecked gaps. |
| **6–7** | Rebuilds `<School> - Sports - College Commitments 2024-2026.md`, writes `… - Varsity Roster Cross-Reference <year>.md`, **writes or extends `… - College Commitments Class of <year>.md` for the current seniors (kept forever; zero commitments is still a file)**, notes the dossier, and invokes `/plan` as `<slug>commits` with the three window values (P4, D1, all levels) and the `seniors-committed` value. |

**`--seniors-only`** checks one school's current senior class alone: the current-senior rows on
the card, the `seniors-committed` cell, and any sentence on the page that counts or names them. It re-checks the rows and
leads already held, then looks for new names, against current-season rosters only. It can run
without Chrome if the user says so, with each blocked source listed as unchecked. It writes one research
file (`… College Commitments Class of <year>.md`) and hands off as `<slug>seniors`. It never moves the
funnel, the bars or the three window rows, and a **class guard** stops any card change once the
senior class has moved on and the window has not rolled. It also stops a June run once the
window has rolled, until the next class starts its senior year on 1 July.

**`--all`** runs that seniors pass for every high school in the app, one after another. **Each
school gets the full single-school method** (user, 2027-01-01), so this is not a light sweep like
`/admissions-refresh --all`. Only the statewide lists are shared: each is read once and searched for
every school. A gitignored progress file, `reports/athlete-commits/all-seniors/PROGRESS.md`, holds a
coverage table per school, with a row for every varsity sport, and a school is not done until every
row names its sources. It is saved after every sport, so a run that meets the 5-hour limit
continues when the same command is typed again. When tokens run short it covers fewer schools in a
sitting, never less of a school. It ends in one plan, `allseniors<mon><yy>`. There is no all-schools
run of the past seasons.

> **🔑 Claude in Chrome is required for the full run.** RealGM's school page (every basketball
> graduate with their college) and LaxNumbers' team recruits page (every lacrosse commit by
> class) both return 403 to curl and WebFetch. On Cannon they surfaced five of the eight
> basketball names and all eight lacrosse names. A pass without the browser reports both
> sports as "nothing found". On3 and SwimCloud are blocked in the extension too; do not try.

> **🗺️ The HighSchoolOT trackers are the map.** Seventeen statewide, reader-submitted,
> one per sport, and they answer curl: grep the school's name in all of them first. On
> Cannon they surfaced a girls basketball commit and the sport behind a "Not published" row
> that no other source had, both then confirmed on the college's roster, plus a tennis lead
> the roster did not confirm. They run a class behind and are not the confirmation — the
> college's roster is.

> **⚠️ A database entry alone is a lead.** Three LaxNumbers Class-of-2027 verbals had no
> second source and stay leads; a commit on two reader-submitted lists but missing from the
> college's roster for her entry year reads as a decommit until the college says otherwise.

> **🔒 Only schools in the web app.** Not in `schools.json` → run `/add-school` first. A K-8
> school has no pipeline card and no Compare rows.

> **⚠️ The graduate test.** Two Cannon leads played elsewhere as seniors (Overtime Elite; a
> transfer after junior year) and would have inflated the count. The college's roster page
> prints "Hometown / High School" — that is the evidence.

> **⚠️ A current team is not a commitment.** Three Cannon athletes transferred within a year
> (Miami → Creighton, East Carolina → Western Carolina, North Carolina → Clemson). The card
> shows the college committed to out of the school; the move is one `rosterNote` sentence.

> **⚠️ MaxPreps past seasons use the path form** (`/basketball/24-25/roster/`); the
> `?season=` query silently returns the current season.

> **📆 Time the seniors pass to the signing waves.** Schools post named signing lists in
> mid-November, early February and late April, and the trackers fill after each. The first
> eleven-school sweep (2026-11-08) ran a week early and read 0 for five schools whose posts
> were not up yet. Ask for Chrome here too: many schools' own sites, which hold the signing-day
> posts, and LaxNumbers refuse scripted fetches. `--seniors-only` can go on without it if the
> user says so, and lists each blocked source as unchecked. Two items from one publisher
> count once; a club's newsletter about its own players counts; an AD quoted on the record
> is the school; confirm the class year on the roster before counting a preview's "commit".

> **📸 Official Instagram accounts are read on every run.** `signing-sources.md` lists each school's
> website pages and its official accounts, sport by sport, checked in Chrome on 2027-01-01. An
> account is official when the school's own account follows it or its site links to it, and its
> profile does not say it is unaffiliated or student-run (user, 2027-01-01). So Country Day has one.
> A post there is the school speaking. Most posts show an automatic image description instead of
> their caption, so the signing-week posts are opened one by one. It needs the user signed in to
> Instagram in Chrome, and it only reads: it never follows, likes or messages.

> **📅 The window rolls once a year, as its own plan.** The window rows (P4, D1, all levels)
> cover three graduated classes (`…-2426` → 2024–2026). The skill computes the current
> senior class and the most recently graduated one on every run; when a graduated class is
> newer than the window's last year (from 1 June of its graduation), it tells the user to
> roll the window by one for **every school at once** — never inside one school's refresh,
> or the row stops being comparable. Current seniors' verbals live on the roster and in the
> `seniors-committed` row meanwhile, and in a per-class file that the roll promotes (user,
> 2026-11-08).

**Deliberately cannot:** edit app code, research a school the app does not cover, count a
verbal commitment in the window rows (P4, D1, all levels), roll the window for one school, name
a current student without a documented commitment, claim a scholarship, or deploy.

---

<a id="consistency-self-scan"></a>

## 🔍 `consistency-self-scan`

**Scan every school page for places where the app contradicts itself through its own data,
diagnose each conflict against the live source, and hand the worklist to `/plan`.**

`.claude/skills/consistency-self-scan/SKILL.md` · added 2026-11-21 · updated 2027-01-02 (the gate it feeds is now R1–R7 and R9–R17: R17 holds the Wells Fargo Cup list to the Winning Record, plan consistency11); 2026-12-24 (its review brief checks voice too); 2026-12-15 (the review loop it relies on is capped at four passes; 2026-12-07: the gate it feeds is now R1–R7 and R9–R16, with R15 short-week day labels and R16 win-% bars against their cells, plan consistency8); 2026-12-06 (the K–8 sweep group checks the K–8 schools' Compare cells and stat tiles on Faith, Summer, After School and Financial Aid, plan `k8compare`; 2026-11-23: the developer picks which review findings to fix, and review.md learns "declined" and the student-name rule, plan implreview; eight sweep groups, the brief's student-name rule, plan scangroups); 2026-11-22 (settled S11–S14 and rule R12, plan consistency5; review.md second-pass mode; 2026-11-21: settled ledger; the closing loop) · supporting files: `review.md` (the adversarial reviewer's brief, used by `/implement` step 5b, with a second-pass mode for the fixes),
`brief.md` (the sweep agents' brief, filled per run), `dump_pages.py` (page-text dump of
`dist/school/*`, copied from `consistency-data/`), `settled.md` (the permanent ledger of settled
rulings, rule ideas turned down and R8 groups triaged as not a conflict; agents never report
them and Step 5 drops them, but a *these values* entry reopens when its values move)

The repeatable version of three rounds run by hand: `consistency` (101 findings, PR #507),
`consistency2` (13 partial fixes and 30 new conflicts, PR #509) and the round-3 re-scan whose
worklists sit in `consistency3-data/`. An inconsistency is two places stating different values
for one fact, or a headline that does not match the list beneath it. Each is diagnosed
**A** (our error), **B** (the school's own pages disagree, so both are shown, attributed),
**C** (a legitimate difference of year or basis, so it needs a label) or **D** (cannot tell,
so the user decides).

**Use it when** the pages may have drifted: after a batch of refreshes or ingests, after a
consistency plan deploys, before a big publish. `/consistency-self-scan`, optionally with a
school slug.

| Step | What it does |
|---|---|
| **0** | Works out the round and the mode from `.claude/plans/` and INDEX.md. **FIRST** sweeps; **RESCAN** first checks every row of the last round's worklists (RESOLVED / NOT / PARTIAL / UNCHANGED BY DECISION). Stops and asks if the last round's plan is still open, or if a scan ran and was never planned. |
| **1** | Preflight: confirms the tree is `main`, records the scanned SHA, diffs the data changed since the last round. |
| **2** | `npm run build`, then dumps every pre-rendered school page to text. Every card is in the HTML, open or closed. |
| **3** | `check_consistency.mjs --report` for the R8 noun-collision groups; scratch recounts where no rule reaches. |
| **4** | Up to eight `general-purpose` sweep agents in parallel, one per school group (eight school groups since plan `scangroups`), each on the filled `brief.md`: ten sweep classes, A/B/C/D, live re-check, R8 triage. |
| **5** | Greps every quoted value back into the dumps and data files, merges cross-school causes into X rows, checks each new finding's class at schools outside the group that raised it, and records each sweep's time, writes `.claude/plans/<name>-data/` (agent files, `r8.txt`, `findings.md`), and names candidate new `check:consistency` rules. |
| **6** | Reports the tally, sharpest examples, approvals and decisions, then offers `/plan <name>`, which is two-phase whenever English prose or chrome changes and carries `closing_loop: consistency-self-scan`. A declined plan is marked *Held off* in `findings.md`. |
| **Loop** | `/implement` runs an **adversarial review** at the end of Phase 1 (one fresh agent on `review.md`, given the diff and page dumps but not the implementer's summary). You pick which of its confirmed findings to fix. When that leads to fixes, a **second pass** checks only those fixes and you pick again, then a **third pass** checks the second pass's fixes and a **fourth** the third's, and the loop is **capped at four** because an adversarial reviewer rarely returns empty. A **rescan** follows the merge. Clean ends the loop; otherwise it reports how many findings the round's own fixes caused and offers the next round or a hold-off. |

> **⚠️ A fix lands in one card and misses the second.** Round 2's biggest group was "not
> published" in one card while another card on the same page published it. A rescan greps every
> changed value across the whole page and Compare.

> **⚠️ The live source moves.** Round 1 found a seed item had flipped because the school's page
> changed; round 3 found next summer's prices already up. The value recorded is today's.

> **🔒 Agents are read-only.** Only the parent builds. Agents never run git or the build in the
> shared tree, and append to source-material only under `## Method`, because a top-level heading
> renders to parents.

> **⚠️ Agents' mistakes read as confidently as their findings.** Step 5 checks every quoted
> value before anything reaches the worklist.

> **🔁 A round is not done when it merges.** Every round so far left residue, so each one ends
> with a review and a rescan, and rounds repeat until a rescan is clean or the user holds off.
> The loop never runs past a plan unattended: each round waits for the user's yes.

> **🗂️ An accepted conflict stays accepted only while its values hold.** `settled.md` records
> each ruling with the values it accepted. When the school or our data moves one, the next
> scan reports it again as a new finding, so a stale approval cannot hide a fresh problem.

**Deliberately cannot:** edit app code or a check, commit, deploy, pick a winner between a
school's own conflicting pages, report wording or translation issues, or scan a school the app
does not cover.

---

<a id="site-recheck"></a>

## 🌐 `site-recheck`

**Re-check one school's own website against everything the app cites and says about that
school, and hand the refresh to `/plan`.**

`.claude/skills/site-recheck/SKILL.md` · added 2026-12-03

The repeatable version of plan `pdrevamp` (PR #551). Providence Day rebuilt its website on a
new URL tree in late 2026. The only symptom inside the app was the Latest News section's
error state; behind it were 33 cited pages that 404'd, five facts stated differently, a dozen
facts no longer published, the next admissions cycle, a new arts season and an infographic
worth a new block. No build gate could see any of it, because every gate checks the app
against itself. This skill checks **the app against the school's site**;
`consistency-self-scan` checks **the app against itself**, and the two do not overlap.

**Use it when** a school's site may have moved or changed: `/site-recheck <school>`, "did
<school> redesign their site", "are <school>'s source links still working", "is the app still
right about <school>". `/site-recheck --links-only` sweeps every school's citations and names
the ones due a full pass; run it quarterly and whenever a Latest News section shows its error
state on the live site, which is the canary of a redesign.

| Step | What it does |
|---|---|
| **0** | Tells the developer to **turn on Claude in Chrome** and loads the browser tools in one call. Every URL and every quoted sentence is confirmed in a browser, never by fetch: seven roster sites answer `curl` and the relay with a Cloudflare challenge. One host, one agent, about 2.5 s between requests. |
| **1** | Asks which school; **refuses a school not in `schools.json`**. Takes an optional area (steps 6–8 only; the link check is always whole-school) and the `--links-only` mode. |
| **2** | Builds the **citation census**: every URL the app cites for the school, by file and by host (main site, athletics site, summer site, PDF store, Wayback). Prints the count as the report's denominator. |
| **3** | Opens every URL and classes it **live / redirected / moved / reduced / gone**. A gone or reduced page gets its newest Wayback capture from the CDX index, and "no capture" is recorded as a result. A dated record, never a build gate. |
| **4** | When more than a handful moved, reads the site's new navigation and platform and writes the **old → new URL map** record, the Providence Day one being the model. Post URLs are verified both ways before a prefix-swap rule is claimed. |
| **5** | The **Latest News board** on its own: the board URL, the markup against the parser, and the relay with its `X-News-Cache` header. A 403 is not an outage, and a section that renders is not a working board (the relay keeps a 14-day last-good copy). |
| **6** | **Every card against its page**, one subagent per area and one host at a time: changed, dropped, new and disagreeing facts, stat tiles from the rendered DOM, linked PDFs and infographics at full size, the other domains, calendars. Every quoted value is re-checked by the parent. |
| **7** | The **Show sources audit** per card: linked, label-only (a plan step: add the URL) or **no field on the type** (a UX gate: Claude Design first). Notes the four modules with no `verify` flag kind. |
| **8** | Lists the **Compare rows** the school's facts feed: unchanged, moves, or qualifier changes. Derived rows (Cup, NC rates, commits, faith) stay with their own skills. |
| **9** | The **dropped-fact walk**: one question per fact, keep year-tagged with a verify flag or remove, batched four to a call. Disagreeing pages are recorded, never reconciled. |
| **10** | Writes the records with dated `## Method` entries, after checking every new title against `RULES` in `metrics.ts` so no record slugifies into an unapproved card. |
| **11** | Prints the report (census, board, per-area findings, new material with no action, approvals) and invokes `/plan` as `<slug>revamp` with a two-phase brief: URL swaps touch no overlay, prose edits do. |

> **🔑 Claude in Chrome is required.** `www.providenceday.org`, `summer.providenceday.org`,
> `cannonschool.org`, `charlottelatin.org`, `charlottechristian.com`, `davidsonday.org` and
> `covenantday.org` all answered scripted fetches with HTTP 403 and `cf-mitigated: challenge`
> on 2026-12-03. A scripted link check reports every one of them down while every page is up.

> **⚠️ A 403 to curl is not an outage, and a rendered section is not a working board.** The
> challenge is intermittent: the relay answered 403 to a cold fetch in the morning and 200
> with a cache HIT in the afternoon for the same board. Compare the board's newest headline to
> the section's.

> **⚠️ A page can keep its URL and lose its facts.** Step 3's "live" is not step 6's
> "unchanged". Every cited fact is still read.

> **⚠️ A new record title is a new card unless a `RULES` entry matches it.** Five of
> `pdrevamp`'s nine records would have slugified into new metric keys; each needed a rule.

> **🛑 A dropped fact is the user's call, per fact.** Keep year-tagged (the endowment total)
> and remove (the Class of 2025 college counts) sat side by side in one area on the first run.

> **⚠️ The site's own pages disagree.** AP courses offered 30+ / 31 / 29; an infographic's
> strip against its own list. Both values, both URLs, a verify flag and an Ask the School
> question; never a reconciled number.

> **⚠️ Four parallel fetches get a 429 within 20 requests.** One host, one agent, serially.

**Deliberately cannot:** edit app code, repoint a URL itself, touch or redeploy the relay
Worker, decide on its own whether a dropped fact stays or goes, pick between a school's own
disagreeing pages, use a third-party page as evidence of what a school publishes, research a
school the app does not cover, or deploy.

---

<a id="retired-skills"></a>

## 🪦 Retired skills

*None yet.*

When a skill is removed or superseded, it moves here with its dates and a one-line reason —
it is **not** deleted from this file. Knowing that something was tried and dropped is worth
more than a clean list.

| Skill | Active | Retired | Why |
|---|---|---|---|
| — | — | — | — |

---

<a id="episode-ideas"></a>

## 💡 `episode-ideas`

**Suggest a ranked list of new podcast episodes, checked against everything the show has
already published.**

`.claude/skills/episode-ideas/SKILL.md` · added 2026-11-26 · helper:
`scripts/episode_gaps.mjs` (`npm run episodes:gaps`)

It sits in front of the three episode skills. An idea may cover one school, several schools,
one research area or a theme across areas. With no scope it returns up to 10 new ideas: a ceiling, never a quota, so a run with one good idea returns one.

1. **What is published and what is open.** `episodes:gaps` reads the live feed, joins it to
   `podcastEpisodes.ts`, and prints the school × area grid and every open pair.
2. **Reads every title and description for its angle.** A duplicate is the same school set,
   area and angle. A changed data set makes an **update**, never a new idea.
3. **Checks what the app can back,** card by card. Figures in a title are copied from the data.
4. **Parent-demand research** on Reddit, local forums, local press and the calendar.
5. **Scores and ranks** out of 17: demand 5, material 5, new to the catalog 3, timely 2,
   ready to make 2. The numbers are shown.
6. **Reports** in the reply and in `reports/episode-ideas/<date>.md` (gitignored), with the
   route for each idea (`/admissions-episode`, `/learning-support-episode`, `/cup-episode`,
   or a hand-written prompt), a "We don't hold this yet" list and a "Left out on purpose" list.
7. **Keeps a running list** (2026-11-26). `reports/episode-ideas/RUNNING.md` carries every
   idea not yet made into the next run, with the date it was first suggested. Old and new
   ideas are ranked together. An idea whose episode is published comes off: at the next
   run's feed check, and whenever a row is added to `podcastEpisodes.ts`.

> **⚠️ The episode table is a lower bound.** A published episode reaches `podcastEpisodes.ts`
> through a later PR, so the skill checks the live feed. A feed that cannot be read exits 3
> and is said in the report, never skipped.

> **⚠️ The grid is a first filter.** An episode maps to one area but its title names its
> angle (episodes 1 and 2 are STEM, inside Course Offerings), and a cross-area theme never
> shows in the grid.

> **🔒 A forum post is a demand signal, never a source.** It can move an idea up the list.
> It adds no fact about a school, and no post text, username, rating or name is copied. A
> search that finds nothing is reported as nothing.

> **⛔ Hard limits drop an idea whatever the demand:** no student named, no Learning Support
> comparison between schools, no trip costs or travel dates, nothing from Read Reviews, and
> no fact the app does not hold.

**Deliberately cannot:** build a PDF, prompt or episode; edit app code, research data,
`source-material/` or `podcastEpisodes.ts`; or commit anything. The running list is a local,
gitignored file.

---

<a id="research-area-ideas"></a>

## 🧭 `research-area-ideas`

**Suggest a ranked list of new research areas, each one backed by what at least two
schools publish on their own websites.**

`.claude/skills/research-area-ideas/SKILL.md` · added 2026-11-26 · updated 2026-12-06 (a K–8 school is on Compare for four topics, plan `k8compare`; 2026-12-04: a chosen area is designed in the design project, now a Claude artifact, plan `designmove`; 2026-11-26: parent-demand research on Reddit, forums and press, run before the sweep; scored 0–5)

The research-side twin of `episode-ideas`. With no scope it sweeps every roster school and
returns up to 10 ideas, and fewer when fewer clear the bar.

1. **What the app already holds,** read from the generated `DATA-SCHEMA.md` at card level.
   Material that fits an existing area is listed as a card idea, never as an area.
2. **Earlier runs** in `reports/research-area-ideas/`, so a turned-down idea stays out.
3. **Parent-demand research** on Reddit, local forums and local press, run before the sweep
   so the questions parents ask become themes to look for.
4. **Sweeps each school's own site** (navigation, footer, sitemap, and the documents the
   site links to) with parallel agents, and grades each uncovered theme per school:
   Strong, Supports, Mentions or Not found.
5. **Groups the themes, re-opens the evidence and applies the bar:** two or more schools at
   Strong or Supports.
6. **Sketches each area:** a plain name, three to six cards, possible Compare rows, K–8 or
   K–12, and how often it would need a refresh.
7. **Scores and ranks** out of 22: breadth 5, depth 5, parent demand 5, stands apart 3,
   comparable 2, low upkeep 2. The numbers are shown.
8. **Reports** in the reply and in `reports/research-area-ideas/<date>.md` (gitignored),
   with a per-school support table and URLs for every idea, then five lists: better as a
   card, one school only, parents ask but schools do not publish, not enough published
   yet, and left out on purpose.

> **🔒 A forum post is a demand signal, never a source.** It tells the sweep where to look
> and moves an idea up the list. It adds no fact about a school and never counts toward the
> two-school bar, and no post text, username, rating or name is copied. Demand never
> rescues an area fewer than two schools can fill.

> **🔒 Official school sources only.** The school's own domain, or a document its site links
> to. A third-party page, an archived page or a marketing paragraph with no checkable facts
> never counts toward the two-school bar.

> **⚠️ "Not found" is not "not published".** The sweep is shallow by design, so a gap is
> reported as "not found in this sweep". A thin fetch is re-read in a browser before it is
> recorded as nothing, since school sites hide content in pop-up tiles and accordions.

> **⚠️ An agent's mistake reads as confidently as its finding.** The parent opens at least
> one evidence URL per supporting school before an idea is ranked.

> **🎨 A new area is a UX change.** The skill only suggests. Picking an idea is the user's
> approval to pursue it; the design step (in the design project) and `/plan` follow, and the skill starts
> neither.

> **⛔ Hard limits drop an idea whatever the support:** an area that depends on naming
> students, ratings or review text, trip prices or travel dates, news rather than standing
> facts, and anything backed only by stale pages.

**Deliberately cannot:** add an area, card or Compare row; edit app code; write
`source-material/` or run the ingest; start a plan or a design; or commit anything.

---

<a id="maintaining"></a>

## 🔄 Maintaining this index

**This file is a living index. It is updated in the same PR as the change it describes —
never as a follow-up.**

### When to update

| Event | What to do here |
|---|---|
| ✨ **A new skill or command is created** | Add a full section **and** an At-a-glance row. Update the counter. |
| ✏️ A skill's behaviour materially changes | Update its section + the `updated` date |
| 🔀 A skill is renamed | Rename the section, note the old name in its entry |
| 🪦 A skill is retired | Move it to **Retired skills** with a reason — do not delete |
| 📄 A supporting file is added | Note it under the skill's path line |
| 🗂️ **Any of the above** | Also update the **Skills Guide artifact** (below), in the same PR and the same session |

### The Skills Guide artifact (standing rule, user 2026-12-03)

The user reads the skills through a Claude artifact, **Charlotte Schools Skills Guide**:
<https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>. It groups every skill by purpose (build
workflow, site maintenance, adding coverage, podcast, what next, standing rules) with when to
run it, what it produces and what it refuses. **Whenever a skill, command or workflow is
created, renamed, materially changed or retired, the artifact is updated too**, as part of the
same change, never as a follow-up. The rule has the same reason as this file: a guide that is
only sometimes current gets trusted anyway.

How to update it:

1. Edit the page source, [`.claude/docs/skills-guide.html`](docs/skills-guide.html), which is
   committed so any session can republish it. Keep the entry's shape: command, **Flags line**, job line, then
   *Run it when* / *It produces* / *It never*. The Flags line (`.flags`) sits right under the
   command and names every flag the skill accepts with a few words on each (user, 2027-01-02);
   a skill with no flags has no such line. A flag added, renamed or dropped changes it, in the
   pointer entry too. List only flags the skill takes, never its helper scripts' options. Put a new skill in the group its purpose fits
   (one that serves two groups gets its full entry in one and a short pointer entry in the other,
   as `/episode-ideas`, `/transportation-and-carpool` and `/wells-fargo-cup` do),
   and keep the count in the lede and the footer and the footer's date current.
2. Republish through the Claude artifacts connector (`mcp__claude-artifacts__*`).
   `get_artifact` on the link above gives the slug and the live version. The live page is
   the source file inside a standard wrapper, so for a change of a few lines apply the same
   edits with `edit_version` (base version from `read_artifact`, which marks a partial read
   `#part`). Never create a new artifact: the link above is the one the user reads.
3. Commit the source in the same PR as the skill change.

The artifact is a reading guide; this file stays the register with the per-step tables and
the traps. The two must agree on the skill list and the counter.

### The rule

> **Creating a skill without adding it here leaves the index lying.** A register that is
> only *sometimes* current is worse than none, because it gets trusted. The index is part
> of the skill, the same way a plan document is part of the feature.

This applies to anything that lands in `.claude/skills/` or `.claude/commands/` — including
skills created by `/plan` and `/implement`, and one-off commands.

### Writing an entry

Keep the shape consistent so the file stays scannable:

- **Title line** — emoji + name, then a one-sentence purpose in bold
- **Path line** — file path · `added YYYY-MM-DD` · `updated YYYY-MM-DD` · supporting files
- **Body** — what it does and how it runs (numbered steps or a table)
- **Blockquote callouts** for the things that bite: hard constraints (🔒 ⛔), traps (⚠️ 🚫),
  blocking questions (🛑), credentials needed (🔑)
- **A "deliberately cannot" note** where the skill has real boundaries

Prefer recording *why* a rule exists over restating the rule. Most callouts above exist
because something already went wrong once.

### Checking it

```bash
ls .claude/skills/*/SKILL.md .claude/commands/*.md   # should match this file
```

---

<sub>Standing project rules — the PR workflow, the deploy boundary, the i18n and
data-provenance standards — live in <a href="../CLAUDE.md"><code>CLAUDE.md</code></a>.
This file covers the skills only.</sub>
