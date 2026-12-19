---
name: cmadmissions
title: Add the Admissions research area for Carmel Christian School (K · 1–5 · 6–12)
status: implemented
phases: 2
created: 2026-12-18
branch: feat/cmadmissions
prs: [597]
---

# Add the Admissions research area for Carmel Christian School

## Goal

Ship the Admissions research area for **Carmel Christian School** (Matthews, NC), the ninth
school with a guide. It has three bands: **Kindergarten · Grades 1–5 · Grades 6–12**. Carmel
moves out of `COMPARE_ONLY`, so its nineteen `adm-*` Compare cells now restate the new guide
instead of the `_compare/` record.

Done when:
- `/school/carmel-christian/` renders an Admissions section with a working three-band
  selector;
- `/school/carmel-christian/admissions-checklist/?band=<key>` prints a clean sheet for each
  band;
- `npm run build` passes with `check:admrows` reading the guide.

## Context

This plan comes from `/admissions-refresh carmel-christian`, run in build mode on
2026-12-18. Carmel had no guide in `src/data/admissionsPrograms/`.

**The go / no-go bar**, counted with tsx over the eight shipped guides on 2026-12-18
(published deadline tiles plus steps):

| Guide | Tiles + steps |
|---|---|
| Charlotte Prep | 20 |
| Trinity Episcopal | 20 |
| Providence Day | 29 |
| Covenant Day | 30 |
| Charlotte Country Day | 36 |
| Charlotte Latin | 44 |
| Charlotte Christian | 47 |
| Hickory Grove | 48 |

The bar is 60% of 20, rounded up: **12**. Carmel drafts 10 tiles and about 24 steps, so it
is a **GO**. It would also clear the thinnest K–12 guide, Providence Day's 29.

What exists today:

- **`src/data/admissionsPrograms.ts`**:
  - the types (`AdmissionsGuide`, `AdBand`, `AdDeadline`, `AdStep`, `AdChecklistRow`,
    `AdComparisonRow`, `AdContact`);
  - `TITLE_OVERRIDES` (line ~245);
  - the `PROGRAMS` map (line ~357), with eight schools. The comment above it still says
    "SEVEN schools" and lists seven: stale since Charlotte Prep was added.
- **Guide files** in `src/data/admissionsPrograms/<slug>.ts`, each exporting
  `<camelName>: AdmissionsProgram = { guide: { … } }`.
  - **Depth model:** `hickory-grove-christian.ts` and `charlotte-christian.ts`, the two
    fullest. Charlotte Christian is also the nearest faith-school shape.
  - **Header-comment model:** `covenant-day.ts`.
- **Band keys in `comparison.rows[].cells`** must be registered in `PATH_OVERRIDES` in
  `scripts/i18n_fields.mjs` (~lines 696–741). An unregistered key is **excluded from
  extraction**, so it ships English to every locale with coverage still at 100%.
  - Already registered: `tkk`, `g15`, `g612`, `jkk`, `g14`, `g512`, `g1`, `g24`, `ls`,
    `ms`, `us`, `g611`, `tkk5`, `es`, `hs`, `intl`, `all`.
  - `k` is **not** registered: Trinity uses `k` as a band key but evidently not in its
    comparison cells.
- **`check:admrows`** (`scripts/check_admissions_compare_rows.mjs`, in the build) ties
  Carmel's Compare cells to their source:
  - It checks for a guide file before `COMPARE_ONLY`. Once the guide exists, **every date
    and money token** in Carmel's cell values, subs and tooltips must occur in the guide
    file's raw text, comments included.
  - Numeric dates normalize: "3/2/2027" reads as "Mar 2, 2027".
  - The cells now carry, among others: "Jan 6, 2027", "Dec 2, 2026", "$100", "Feb 3,
    2027", "Mar 16, 2027", "3/2/2027", "Feb 23, 2027", "2/2/2027", "$250", "$500" and
    "Jan 9, 2027". Read the actual cells (grep `'carmel-christian'` in the `adm-*` rows of
    `src/data/metricValues.ts`, from the comment ``// ---- Admissions (plan
    `admissionscompare`, …``) for the full list.
- **Places that state "five Compare-only / eight guides"** and go stale:
  - the comment above `PROGRAMS` (src/data/admissionsPrograms.ts);
  - `scripts/check_admissions_compare_rows.mjs:6-11` (header) and `:52` (`COMPARE_ONLY`
    comment);
  - `scripts/data_dependents.json:122` (entry title);
  - `scripts/coverage_floor.mjs:64`;
  - `src/data/metricValues.ts` Admissions comment (~4438–4445: "the eight guide schools …
    the other five");
  - `CLAUDE.md:132` ("five of 13 schools hold no Admissions area").
- **Lessons from `hickorygroveadmissions` (PR #268)**, the model for adding a school here.
  Read its *Card conventions* section and *Implementation notes*:
  - `rules[].text` renders raw, so no markdown in it;
  - never describe what a source document contains;
  - no URL-less `sources`;
  - full sentences;
  - annotate each deliberate omission at the cut site;
  - `watchOuts: []` is a supported, annotated choice;
  - Phase 2 splices by stamp and never re-extracts;
  - run `node scripts/i18n_extract.mjs --report --residual` before translating.

## Decisions

- **Bands: Kindergarten · Grades 1–5 · Grades 6–12** (user, 2026-12-18: "K · 1–5 · 6–12").
  They are drawn where the process changes:
  - K has its own deadline, an early deadline, the Kindergarten Experience and earlier
    decisions.
  - Grades 1–5 have an optional shadow visit.
  - Grades 6–12 have a required day on campus plus a student interview with the principal.
  - Grades 6–8 and 9–12 share one process, so they are one band.
  - No TK exists.
- **Band keys: `k`, `g15`, `g612`.** `g15` and `g612` are already registered. **Register
  `comparison.rows[].cells.k`** in `PATH_OVERRIDES` with a one-line comment.
- **Card title** via `TITLE_OVERRIDES`: `'Grade-by-Grade Application Guide — K · 1–5 ·
  6–12'`. Add a short comment: no TK or JK grade exists ("Applications for Grades K-12").
- **Cycle: `'2027–28 entry cycle'`.** It matches `ADMISSIONS_COMPARE_CYCLE`, so no cycle
  question.
- **Past dates:** the open houses (Oct 16, 2026 9:30 am; Nov 17, 2026 6:30 pm) and the
  early K deadline (Dec 2, 2026) are this cycle's dates and already past on 2026-12-18. If
  shown, they are shown as dates of this cycle, never as "upcoming". The early K tile keeps
  its date with the $100 discount.
- **Fees:**
  - $250 application fee, non-refundable, includes on-campus testing.
  - $100 off for early K applications.
  - $500 enrollment fee: K calls it "Enrollment Fee", grades 1–12 "Re-enrollment Fee". It
    comes from the **2026–27** sheet, so label the year. The school updates fees in
    February. Never present it as the 2027–28 figure.
  - Tuition and the church-member and multi-child discounts belong to Financial Aid &
    Tuition. Leave them out here, or link that area.
- **Aid:** FACTS; due Feb 5, 2027; awards by the Financial Aid Committee. No aid-platform
  fee is published on Carmel's pages, so leave it out. Leave out the NC Opportunity
  Scholarship paragraph (state-funding content).
- **Faith requirement:** the parent interview's purpose is a real admissions gate. Quote it
  as the school states it ("Carmel serves families who are Christ-followers. The primary
  purpose of this interview is for the parents to share their personal story of their faith
  in Jesus."). Nothing on human sexuality, which is rated E; nothing appears on these pages
  anyway.
- **Contacts:**
  - Admissions Office: admissions@carmelchristian.org, 704-849-9723, opt.2;
  - Debbie Blankenburg, Director of Admissions;
  - Keisha Akers, Dawn Hamilton and Holly Hawley, Admissions Assistants;
  - address: 1145 Pineville-Matthews Road, Matthews, NC 28105.

  No individual email was read, so carry only the office email.
- **Not published** (state each as not published where a card would hold it, never
  blank):
  - the entrance test's name;
  - how many teacher recommendations;
  - any sibling, legacy or church priority;
  - an enrollment-contract or deposit due date;
  - decision times.
- **International Student Program** (grades 9–12, its own procedures and fees): no band. At
  most, one sentence in the 6–12 band or a rule saying international students apply
  through a separate program. It is not a fourth band: the procedures PDF was not read.
- **`watchOuts`**: the implementer's call, following the shipped endpoint (Charlotte
  Christian, Latin, Covenant and Prep ship `[]`; Trinity ships some). Every fact must land
  in a step, callout or rule either way. Annotate the choice in the header comment.
- **Structural depth:** mirror Hickory Grove and Charlotte Christian. Fill `stats`,
  `rules`, `spineNote`, every band's `deadlines` / `steps` / `checklistRows` /
  `checklistCallout`, `aid`, `comparison.rows`, `contacts`, `checklist` (`portalNote`,
  `aidPanel`, `contactPanel`, `disclaimer`) and `sources`. Use the type's own field names.
- **Compare cells:** the 12 quoted cells were re-verified unchanged on 2026-12-18, with the
  calendar PDF byte-identical. No cell value should need to change, but every token in
  them must now appear in the guide. Change a cell only if the guide's wording forces it,
  and say so in the Implementation notes.

## Approvals needed

**None.** Adding a school to an existing area is automatic everywhere (CLAUDE.md, §6 of
`DATA-SCHEMA.md`). There is no new card, field, component or style, and no design-project
step. If the build finds a field no shipped guide has, stop and ask: that would be a UX
change. Not a deploy authorization.

## Source material

Both files are staged and **uncommitted**:

- `source-material/admissions/carmel-christian/Carmel Christian - Admissions - Grade-by-Grade
  Application Plans.md` (new). Read in Claude in Chrome on 2026-12-18. It holds:
  - every verbatim quote;
  - the band drafts;
  - fees, aid and contacts;
  - the not-published list;
  - the Source URLs;
  - `## Method`.

  The two PDFs were read by `pdftotext` from local copies whose SHA-256 matches the bytes
  Chrome fetched.
- `source-material/admissions/_compare/Carmel Christian - Admissions - Compare Row
  Research.md` (edited). It has a dated `### Re-verification 2026-12-18
  (/admissions-refresh)` entry saying it is superseded once the guide ships. Keep the file.

**Source freshness:** if more than 7 days pass after 2026-12-18 before a value is typed,
re-open its page in Chrome first, per `/implement` step 2. Record the result under the
record's `## Method` as `### Re-verification <date> (plan cmadmissions, implement)`. The
school says it posts next year's fees in February, so a February build must re-read the fee
sheet.

## Out of scope

- A separate International band, or reading the International Student Admission Procedures
  PDF.
- Any change to the other four Compare-only schools, or to `ADMISSIONS_COMPARE_CYCLE`.
- Tuition, discounts or the NC Opportunity Scholarship on this card.
- Fixing Trinity's band-key registration. Note it if `--residual` reports it.

## Steps

### Phase 1 — English

1. **Branch:** `git checkout main && git pull && git checkout -b feat/cmadmissions`. Then
   commit the two staged source-material files, staging those paths only.

2. **Ingest.** Run the `ingest-source-material` skill over
   `source-material/admissions/carmel-christian/`. Confirm:
   - `src/data/schools.json` gives `carmel-christian` an `admissions` doc_count;
   - the record folds onto `redesign-research` (`RULES.admissions` is a catch-all);
   - `npm run check:metrics` shows no new unmatched subtopic.

   If the ingest reorders `schools.json` widely, restore HEAD order (memory
   `two-topic-ingest-reorders-manifest`).

3. **Write `src/data/admissionsPrograms/carmel-christian.ts`.** It exports `carmelChristian:
   AdmissionsProgram = { guide: { … } }`. Every fact comes from the research record.

   **Header comment:**
   - the record's path;
   - the cycle (calendar PDF title "2027 - 2028 ADMISSIONS CALENDAR", Last-Modified 9 Jul
     2026);
   - the three-band decision and why;
   - that the fee sheet is 2026–27 and is updated in February;
   - that the past open-house and early-K dates are this cycle's;
   - the faith-interview gate;
   - that no TK exists;
   - the International program left out on purpose;
   - the `watchOuts` choice;
   - the not-published list;
   - a note that `rules[].text` renders raw.

   **Fields:**
   - **`headline`**: the collapsed teaser, full sentences.
   - **`cycle`**: `'2027–28 entry cycle'`.
   - **`stats`**: four tiles, for example 3 bands · `Jan 6, 2027` (K deadline) · `Feb 3,
     2027` (grades 1–12 deadline) · `$250` application fee, testing included. Check the
     shipped guides for the tile shape.
   - **`rules`**: two or three, no markdown:
     - applications accepted on a continuing basis after the deadlines, space permitting;
     - the date of submission can matter for Kindergarten;
     - a previous applicant contacts the office before reapplying;
     - optionally, international students apply through a separate program.
   - **`spineNote`**: the shared spine is apply + $250 → records → pastor and teacher
     recommendations → on-campus assessment → parent interview → the band's visit →
     decision by email. Say what changes by band.
   - **`bands`**:

     | key | label | sublabel (suggested) |
     |---|---|---|
     | `k` | `Kindergarten` | `Kindergarten Experience · earliest deadline` |
     | `g15` | `Grades 1–5` | `Shadow visit on request` |
     | `g612` | `Grades 6–12` | `Required campus day + student interview` |

   - **Deadline tiles**, copied from the record:
     - `k`: `Dec 2, 2026` early application ($100 application-fee discount); `Jan 6, 2027`
       application deadline; `Jan 9, 2027` Kindergarten Experience; `Feb 23, 2027`
       decisions begin (files complete by 2/2/2027).
     - `g15` and `g612`: `Feb 3, 2027` application deadline; `Feb 5, 2027` financial aid
       deadline; `Mar 16, 2027` decisions begin (files complete by 3/2/2027).
     - No `unpublished: true` anywhere.
   - **`steps`**, about 8 per band in the school's order, full sentences, each `tag` a date
     chip or a plain phrase:
     - tour or open house;
     - apply online + $250;
     - records (birth certificate for K; "the first quarter of 2026-2027" for 1–12);
     - pastor and teacher recommendations, sent automatically by the application system;
     - the on-campus assessment, scheduled by the Admissions Office at no extra charge;
     - the parent interview with both parents, quoting its faith purpose; in 6–12, also
       the brief student interview with the principal;
     - the band's visit: Kindergarten Experience, Jan 9 / optional shadow visit / required
       day on campus;
     - the decision by email (from Feb 23 / Mar 16).

     Age cutoff in the K apply step: "must be five by July 31st of the academic year".
   - **`checklistRows`** per band, derived from its steps, with `due` dates copied.
   - **`checklistCallout`** per band: `lead` names the band's deadline ("Your deadline is
     Jan 6, 2027." / "Feb 3, 2027"). `text` covers the files-complete-by date and rolling
     admission.
   - **`aid`**: FACTS, Feb 5, 2027, the Financial Aid Committee, verified financial need.
     `button: 'Financial Aid & Tuition'`, as the other guides do.
   - **`comparison.rows`**: application deadline, early application, the band's visit,
     interviews, recommendations, assessment, decisions begin, and fee. Use `{ all }` for
     rows identical in every band ($250 fee, pastor and teacher recommendations, parent
     interview, on-campus assessment, test name not published).
   - **`contacts`**: the address line with phone and email, and the four people as
     `{ name, detail }`.
   - **`checklist`**: `portalNote` (online application; recommendation requests sent by the
     system), `aidPanel`, `contactPanel`, and a `disclaimer` naming the 2027–28 cycle, the
     2026-12-18 retrieval, the 2026–27 fee year and "not affiliated with Carmel Christian
     School". Copy the disclaimer form from a shipped guide.
   - **`sources`**: every URL in the record's Source URLs table, each with a URL.

   **Traps:**
   - no `**` in `rules[].text`;
   - never "the calendar lists…" or "the PDF says…": state the fact;
   - never present the $500 as 2027–28;
   - no comparison with another school;
   - no student named;
   - plain language, grade 8–10.

4. **Register the school** in `src/data/admissionsPrograms.ts`:
   - import `carmelChristian` and add `'carmel-christian': carmelChristian` to `PROGRAMS`;
   - rewrite the stale comment above `PROGRAMS` to the true count and list: nine schools,
     naming all nine, with Charlotte Prep included;
   - add the `TITLE_OVERRIDES` entry with its comment.

5. **Register the band key:** add `['comparison.rows[].cells.k', true]` to `PATH_OVERRIDES`
   in `scripts/i18n_fields.mjs`, beside the other band keys, with a one-line comment.

6. **Move Carmel off `COMPARE_ONLY`.** Remove `'carmel-christian'` from `COMPARE_ONLY` in
   `scripts/check_admissions_compare_rows.mjs`. Run `npm run check:admrows`. Every token
   finding means a date or amount in a Carmel cell that the guide does not state. Fix the
   **guide** to state it, since the cells were re-verified. Change a cell only if the guide
   cannot state it truthfully, and record why.

7. **Update the stale counts to "four Compare-only / nine guides"** in each place listed in
   *Context*:
   - the `check_admissions_compare_rows.mjs` header and comment;
   - the `data_dependents.json` entry title;
   - the `coverage_floor.mjs` comment;
   - the `metricValues.ts` Admissions comment;
   - CLAUDE.md:132.

   Grep `five` and `eight` in each before editing, so only the Admissions count changes.

8. **Card link:** `npm run check:cardlink`. If it asks for a snapshot update for the new
   title, run `npm run check:cardlink -- --update`.

9. **Schema:** `npm run schema`, then `npm run check:schema`. In `DATA-SCHEMA.md`:
   - Carmel gains the Admissions area;
   - the Admissions school count rises to nine;
   - Carmel drops off the Compare-only list.

   If the generator hard-codes the old count, fix `scripts/gen_data_schema.mjs`, never the
   doc.

10. **Build and check** (Verification, Phase 1). Then the browser check of the school page
    and the checklist for each band.

**→ STOP. `/implement` ends its turn after its adversarial review and waits for the user's
review of the English.**

### Phase 2 — Every other locale

Research prose goes into the **overlay layer**: `PROSE_TRANSLATED` in `src/lib/i18n.ts` (es,
bn, ht, te, fr, fa, it, hi, ar). **One chrome key is also added** (corrected at implement;
see Implementation notes): the school-scoped card title
`cards.admissions.guide@carmel-christian`, which Phase 1 put in `en.json` only.

The mechanism is in `.claude/docs/prose-translation-architecture.md`, and each locale has a
rollout doc for register.

1. **Check for unclassified paths first:** `node scripts/i18n_extract.mjs --report
   --residual`. It must report no unclassified admissions path. Step 5 registered `k`.
2. **Splice Carmel's new units into the nine work files**
   (`src/data/overlays/work/admissions.<lang>.json`) **by stamp. Never re-extract a real
   work file:** the extractor writes `t: ''` and has no carry-over, which would wipe every
   committed translation. Key by English text, never by index.
3. **Translate** the new units. Leave as-is: identifiers (`FACTS`, `Kindergarten
   Experience` as the program name where the corpus keeps it, the email and the phone) and
   figures copied char-for-char (`$250`, `$100`, `$500`, every date's digits). Dates
   translate per locale (`check:dates`).
4. **Rebuild** the nine `src/data/overlays/admissions.<lang>.json`.
5. **Translate the metric-values overlays** for any Carmel `adm-*` cell, sub or qual that
   changed in step 6, re-spliced by stamp. If no cell changed, there is nothing to do.
6. **Check the shipped corpus** for how each locale rendered admissions job titles and
   `shadow`. A translator's self-report is not evidence (Hickory Grove lesson).
7. **Add `"admissions.guide@carmel-christian"` to the nine other `src/locales/*.json`
   catalogs** (`TRANSLATED`), beside each one's `admissions.guide@trinity-episcopal`. Take
   that locale's existing translated title and change only the band span to `K · 1–5 ·
   6–12`. Without it the title renders the English literal in nine locales, and no check
   catches it (`check:chrome` does not audit `cards.*`; memory
   `title-overrides-need-catalog-keys`).
8. Run the Phase 2 checks, then commit into the same PR.

## Files touched

| File | Change |
|---|---|
| `source-material/admissions/carmel-christian/Carmel Christian - Admissions - Grade-by-Grade Application Plans.md` | new, staged during planning |
| `source-material/admissions/_compare/Carmel Christian - Admissions - Compare Row Research.md` | edit, staged: re-verification entry |
| `src/data/admissionsPrograms/carmel-christian.ts` | new: the guide |
| `src/data/admissionsPrograms.ts` | import, `PROGRAMS`, stale comment, `TITLE_OVERRIDES` |
| `src/locales/en.json` | `cards.admissions.guide@carmel-christian` (Phase 1) |
| `src/locales/<9>.json` | the same key, translated (Phase 2) |
| `scripts/i18n_fields.mjs` | register `comparison.rows[].cells.k` |
| `scripts/check_admissions_compare_rows.mjs` | remove from `COMPARE_ONLY`; counts in comments |
| `scripts/data_dependents.json`, `scripts/coverage_floor.mjs`, `src/data/metricValues.ts` (comment), `CLAUDE.md` | count wording |
| `src/data/metricValues.ts` (Carmel `adm-*` cells) | only if step 6 forces it |
| `src/data/schools.json`, `.claude/docs/*` | regenerated by ingest |
| `.claude/docs/DATA-SCHEMA.md` | regenerated by `npm run schema` |
| `scripts/card_link_names.json` | `check:cardlink -- --update`, if asked |
| `src/data/overlays/work/admissions.<9>.json`, `src/data/overlays/admissions.<9>.json` | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and PR |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`, then `npm run build`. Read the exit code: `check:admrows`,
      `check:schema`, `check:cardlink`, `check:spelling` and `check:consistency` are all
      chained in.
- [ ] `npm run check:admrows`: green, reading the guide (no `_compare/` path in its output
      for Carmel).
- [ ] `npm run check:metrics`: no new unmatched subtopic.
- [ ] `npm run coverage:floor`: Carmel's area count rose by one.
- [ ] `node scripts/check_plain_language.mjs --file src/data/admissionsPrograms/carmel-christian.ts`.
- [ ] `grep -n '\*\*' src/data/admissionsPrograms/carmel-christian.ts`: none in `rules`
      or `deadlines`.
- [ ] Grep the guide for `calendar lists`, `the PDF`, `page says` and `brochure`: none.
- [ ] Grep the guide and the record for any student name: none (names in the record are
      staff).
- [ ] Browser check (`npm run build && npx vite preview`; Playwright with
      `domcontentloaded`, never `networkidle`) at `/school/carmel-christian/`:
  - the Admissions section renders, and its teaser shows `headline`;
  - three band buttons; each swaps the tiles and the stepper;
  - the title reads "K · 1–5 · 6–12";
  - the comparison table and `{ all }` rows span all three columns;
  - every source links;
  - the card link `#admissions/grade-by-grade-application-guide-k-15-612` (or whatever
    `npm run audit:cardlink -- --list` prints) opens the card.
- [ ] Each band's checklist, `/school/carmel-christian/admissions-checklist/?band=k|g15|g612`:
      the title, rows, aid and contact panels, and a print preview of one.
- [ ] Compare, Admissions view: Carmel's column is unchanged, and the tooltips render.
- [ ] `npm run audit:mobile` at its default scope (the changed cards), needing the preview
      server. No `--all`: no render code changes.

### Phase 2 — Locales

- [ ] `node scripts/i18n_extract.mjs --report --residual`: no unclassified admissions path.
- [ ] `npm run check:runtime`: every stamp resolves.
- [ ] `npm run check:live`.
- [ ] `npm run check:digits`: re-typed figures in new units fixed.
- [ ] `npm run check:dates`.
- [ ] `npm run check:sepdrift -- --lang <each>`.
- [ ] `npm run check:money`.
- [ ] `npm run check:currency`.
- [ ] `npm run i18n:leaks -- --lang <each>`.
- [ ] `npm run check:work`.
- [ ] `npm run build`.
- [ ] `npm run audit:daterender` and `npm run audit:moneyrender` at default scope.
- [ ] Browser spot-check in `es` and `hi`, plus one RTL locale (`fa` or `ar`).

## Risks

- **A Compare token not in the guide.** `check:admrows` fails the build until the guide
  states it. The fix belongs in the guide (step 6).
- **The fee sheet turns over in February 2027.** Re-read it if the build runs then; a new
  $500 or a new label changes the guide and the `adm-deposit` cell together.
- **A band key that misses `PATH_OVERRIDES`** ships English silently. Step 5, plus the
  `--residual` report.

## Open questions

- **The `watchOuts` choice:** default `[]` with every fact in steps and callouts, annotated,
  matching the shipped endpoint. Use Trinity's style only if a fact has no other home.
- **Whether to mention the International program:** default is one sentence in a rule or
  the 6–12 band saying it is a separate program for grades 9–12 with its own procedures,
  with no fees or details.

## Implementation notes

Phase 1 built on 2026-12-18, the day the plan and its research were written, so no source
needed re-verifying.

### Deviations from the plan

- **Step 5 was already done.** `comparison.rows[].cells.k` has been registered in
  `PATH_OVERRIDES` since Trinity Episcopal (`scripts/i18n_fields.mjs`, the Trinity block).
  *Context* was wrong to say `k` was not registered, and so is the *Out of scope* item about
  fixing Trinity's band-key registration. Nothing was changed.
- **Three stat tiles, not four.** The suggested "3 bands" tile was left out. A standing
  decision removed band-count tiles from every guide (user, 2026-08-31, PR #259; see the
  header of `hickory-grove-christian.ts`). The strip is Jan 6, 2027 · Feb 3, 2027 · $250,
  the same three-tile shape as the other guides.
- **A chrome key the plan missed.** A `TITLE_OVERRIDES` entry routes the heading through the
  school-scoped key `cards.admissions.guide@carmel-christian`. Phase 1 added it to `en.json`.
  Phase 2 step 7 now adds it to the nine other catalogs; the plan had said no catalog changes.
- **The card link** is `#admissions/grade-by-grade-application-guide-k-1-5-6-12`, as
  `check:cardlink -- --update` recorded it. The plan had guessed a different slug.
- **No Compare cell changed.** `check:admrows` passed against the guide on its first run.
  A negative test (the guide's `$100` changed to `$101`) produced three findings, which
  proves the check now reads the guide rather than the `_compare/` record.
- **International** is one sentence in the Grades 6–12 apply step and its checklist row.
  **`watchOuts` is `[]`** in every band, annotated in the header. Both are the plan's defaults.
- **Records are the same in every band** (review finding 2). Step 3 split them: a birth
  certificate for K, "the first quarter of 2026-2027" for grades 1–12. But the school
  publishes one requirement list for every applicant, and it limits neither item by grade.
  So every band's records step names both, and the cross-band Records row is one `all` cell.
- **Records checklist rows** are due "With the file". The Feb 2 / Mar 2 dates are the
  cutoffs for the first round of decisions, not records deadlines (review finding 3).

### Adversarial review 2026-12-18

| Pass | Reviewed | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|---|
| 1 | `27c800bb` (Phase 1) | 5 | 5 | 0 | 5 | 0 |
| 2 | `27c800bb..e48e2dc7` (pass-1 fixes) | 1 | 1 | 0 | 1 | 0 |
| 3 | `e48e2dc7..e7b1c76b` (pass-2 fix) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: pass 3 fixed nothing, and nothing changed after it | — | — | — | — | — |

- P1 #1 (must-fix), the title key missing from nine catalogs and Phase 2 saying no catalog changes: **fixed**. Phase 2 step 7 added, plus an Implementation note.
- P1 #2 (should-fix), records split by band against the school's single requirement list: **fixed**. Every band names both items, and the Records row is one `all` cell.
- P1 #3 (should-fix), records checklist rows due on the files-complete-by cutoffs: **fixed**. They are now due "With the file".
- P1 #4 (minor), deviations not recorded: **fixed** by the Implementation notes above.
- P1 #5 (minor), two phrases beyond the school's wording: **fixed**. The shadow step no longer says who arranges the visit, and the interview tags read "scheduled for you".
- P2 #1 (minor), the unified-records deviation not recorded: **fixed** by a bullet above.

Fixed, not re-reviewed: none. Open: none.

### Phase 2, 2026-12-19

English approved by the user. Phase 2 only; Phase 1 was not rebuilt.

- **Splice:** `i18n_splice_work.mjs --topic admissions` per locale: 1,146 kept, 136 added, 0
  dropped. No other topic had new units, so step 5 (metric-values) was a no-op.
- **Translation:** nine parallel translators, each in a private scratch folder, each writing
  only an `of → t` map; one central script applied them, asserting all 136 stamps, matching
  English and previously empty `t`. Two corpus-alignment edits after review: `fa` and `ar` flip
  the spine-note `→` to `←` (the shipped corpus does in 19–20 of 25 units), and `fa` uses «»
  for translated quotes (47 of 55 shipped units). Elsewhere the school's quotes are translated
  inside straight quotes; `ar` keeps them in English, its corpus's other form.
- **Step 7:** `cards.admissions.guide@carmel-christian` added to the nine catalogs from each
  locale's Trinity title, band span changed only.
- **Checks:** `--residual` clean; `check:runtime` all 9 resolve; `check:live`, `check:dates`,
  `check:money`, `check:currency`, `check:fr` pass; `check:sepdrift` 0 drift in all 9;
  `check:digits` 0 of 1,224 units to review; `npm run build` exit 0. `i18n:leaks`: only `fr`'s
  three contact lines, which are correct as written ("option", "admissions" are French words,
  and `fr` keeps the other schools' contact lines the same way).
- **`check_work_integrity.mjs`** reports a violation per locale, `1146 → 1282 strings`: it
  treats any count change against HEAD as mutation and then skips that file's language scan.
  So a hand scan of the 136 new units per locale stood in for it: own script only in
  bn/hi/te/fa/ar (Bangla's danda U+0964 excluded), no Persian-only letters in `ar`, no non-Latin
  text in the Latin locales.
- **Browser audits** ran scoped with `--since a7d530bc` (the catalog commit). Adding one title
  key to the catalogs widens them to a 558-page full sweep, and that key carries no date or
  money. Scope: Carmel's guide card, Compare (Admissions), Carmel's three checklists.
  `audit:daterender` and `audit:moneyrender` clean in all 9 locales.
- **Spot-check:** es, hi and fa in headless Chrome. The translated title renders, the card text
  has no English hits, and the fa card reads right to left with arrows, dates and contacts intact.
