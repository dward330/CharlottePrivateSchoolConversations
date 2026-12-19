---
name: cannonadmissions
title: Add the Admissions research area for Cannon School (JrK/K · 1–12)
status: implemented
phases: 2
created: 2026-12-19
branch: feat/cannonadmissions
prs: [599]
---

# Add the Admissions research area for Cannon School

## Goal

Ship the Admissions research area for **Cannon School** (Concord, NC, JrK–12), the tenth
school with a guide. It has two bands: **JrK/K · Grades 1–12**. Cannon moves out of
`COMPARE_ONLY`, so its nineteen `adm-*` Compare cells now restate the new guide instead of
the `_compare/` record. The same plan corrects two stale things the research found: the
Financial Aid card's 2026–27 aid deadline, and wording in six of Cannon's Compare cells.

Done when:
- `/school/cannon/` renders an Admissions section with a working two-band selector;
- `/school/cannon/admissions-checklist/?band=<key>` prints a clean sheet for each band;
- the Financial Aid card's timeline shows the January 15, 2027 aid deadline;
- `npm run build` passes with `check:admrows` reading the guide.

## Context

This plan comes from `/admissions-refresh cannon`, run in **build mode** on 2026-12-19.
Cannon had no guide in `src/data/admissionsPrograms/`, only a `_compare/` record.

**The go / no-go bar**, counted over the nine shipped guides on 2026-12-19 (published
deadline tiles plus steps):

| Guide | Tiles + steps |
|---|---|
| Charlotte Prep | 20 |
| Trinity Episcopal | 20 |
| Providence Day | 29 |
| Covenant Day | 30 |
| Charlotte Country Day | 36 |
| Carmel Christian | 37 |
| Charlotte Latin | 44 |
| Charlotte Christian | 47 |
| Hickory Grove | 48 |

The bar is 60% of 20, rounded up: **12**. Cannon drafts 4 tiles + 9 steps = **13**: a
**GO, narrowly**. It passes only with the portal checklist split into steps (the shipped
guides list testing and recommendations as their own steps). Folded into one step it would
be 11. Against the thinnest K–12 guide (Providence Day, 29 → bar 18) it would be a NO-GO.
**The user chose to proceed on the computed bar (2026-12-19).** Cannon will be the thinnest
K–12 guide. That is expected, not a defect.

**What Cannon publishes:** one calendar and one per-applicant checklist for every grade, with
no grade-specific date, test or form. Only the JrK/K age rule is grade-specific. The record
has every verbatim quote.

What exists today:

- **`src/data/admissionsPrograms.ts`**:
  - the types (`AdmissionsGuide`, `AdBand`, `AdDeadline`, `AdStep`, `AdChecklistRow`,
    `AdComparisonRow`, `AdContact`), lines ~41–197;
  - `TITLE_OVERRIDES` (line ~245); the last entry is `'carmel-christian'`;
  - the comment above `PROGRAMS` (lines ~351–364), which names nine guide schools and "The
    other four (Cannon, Charlotte Catholic, Davidson Day and Gaston Day)";
  - `PROGRAMS` (line 365), nine entries ending `'carmel-christian': carmelChristian`.
- **Guide files**, each exporting `<camelName>: AdmissionsProgram = { guide: { … } }`:
  - **Depth model:** `hickory-grove-christian.ts` (48) and `charlotte-christian.ts` (47).
  - **Nearest shape and freshest conventions:** `carmel-christian.ts` (PR #597). Its plan,
    `.claude/plans/cmadmissions.md`, is the model for this one. Read its *Implementation
    notes*: they record four lessons this plan already folds in (no band-count stat tile, the
    school-scoped title key in all ten catalogs, records not split by band, the card link
    taken from `check:cardlink`).
  - **Header-comment model:** `covenant-day.ts` and `charlotte-prep.ts`.
- **Band keys in `comparison.rows[].cells`** must be registered in `PATH_OVERRIDES` in
  `scripts/i18n_fields.mjs` (lines ~710–764). An unregistered key is **excluded from
  extraction**, so it ships English to every locale with coverage still at 100%.
  - `jkk` is registered (line 713). **`g112` is not.**
- **`check:admrows`** (`scripts/check_admissions_compare_rows.mjs`, in the build). It checks
  for a guide file before `COMPARE_ONLY` (line 56). Once the guide exists, **every date and
  money token** in Cannon's cell values, subs and quals must occur in the guide file's raw
  text, comments included. Cannon's cells today carry `Jan 15`, `January 15`, `Mar 1`,
  `March 1`, `March 15`, `March 16`, `February 15`, `$95`, `$2,000`, `$650` and `2026–27`
  (print them with tsx: filter `VALUE_METRICS` from `src/data/metricValues.ts` for
  `topic === 'admissions'` and read each `.cannon`).
- **The Financial Aid card**, `src/data/financialAidReports.ts`, `CANNON` block (lines
  399–648), `fa-engine` timeline, first row (lines 491–494):
  `when: '15 Feb 2026'`, `detail: 'Single deadline for the 2026–27 year — application via **Clarity**'`.
  It is the only restatement of that date in the block. No Compare row restates Cannon's aid
  deadline. Its translations live in `src/data/overlays/work/financial-aid-report.<lang>.json`
  (topic `financial-aid-report`, `scripts/i18n_topics.mjs:90`).
- **Places that state "four Compare-only / nine guides"**, all going stale:
  - the comment above `PROGRAMS` (src/data/admissionsPrograms.ts ~351–364);
  - `scripts/check_admissions_compare_rows.mjs` header (lines 6–12: "the nine schools",
    "the four with no Admissions area", "those four") and the `COMPARE_ONLY` comment
    (lines 52–55);
  - `scripts/data_dependents.json:122`, entry title "… and the four _compare/ live-page
    records";
  - `scripts/coverage_floor.mjs:64–66`;
  - `src/data/metricValues.ts:4440–4441` ("the nine guide schools … the other four");
  - `CLAUDE.md:132` ("four of 13 schools hold no Admissions area").
- **NEW flags:** `src/data/newContent.ts`, `NEW_CONTENT`. Carmel's admissions entry (line 76)
  is the model: `{ kind: 'area', school: 'carmel-christian', area: 'admissions', addedOn: '2026-12-19' }, // a5d43e75 #597`.
  `npm run check:newcontent` (in the build) suggests a missing area entry.
- **The title key:** `src/locales/en.json:692–698` holds the school-scoped keys
  `admissions.guide@<slug>`, ending with `@carmel-christian` (line 698). Each of the nine
  other catalogs holds the same keys.

## Decisions

- **Bands: JrK/K · Grades 1–12** (user, 2026-12-19). Both bands carry the **same** four
  deadline tiles, the same steps and the same checklist. The JrK/K band adds the age rule.
  Cannon calls the grade before K "Junior Kindergarten (JrK)", so the label uses `JrK`.
- **Band keys: `jkk` and `g112`.** `jkk` is registered. **Register
  `['comparison.rows[].cells.g112', true]`** in `PATH_OVERRIDES` with a one-line comment
  beside the other band keys.
- **Card title** via `TITLE_OVERRIDES`: `'Grade-by-Grade Application Guide — JrK/K · 1–12'`,
  with a comment: one calendar for every grade, and the only grade-specific rule is the JrK/K
  age cutoff.
- **Cycle: `'2027–28 entry cycle'`.** It matches `ADMISSIONS_COMPARE_CYCLE`
  (`src/data/metricValues.ts:6016`). The year **2027 is published** for Jan 9 (Open House)
  and Jan 15 (applications; aid). Feb 15, Mar 1, Mar 15 and Mar 16 print **no year**: the
  inferred 2027 goes in the guide's header comment only, never on the card. So
  the first tile reads `Jan 15, 2027` and the others `Feb 15`, `Mar 1`, `Mar 15`.
- **Evaluations are never mapped to grades.** The checklist "may include" a Readiness
  Evaluation and an Entrance Evaluation. No page says which grades take which, names the
  test, or says it is the school's own. Every band says the same thing.
- **Office phone: 704-721-7199** (user, 2026-12-19). The other value, 704-786-8171 (the
  Visit page's "Call Admission Office" button, and the footer's main line), goes in a
  `// VERIFY (dev note, 2026-12-19)` in the header comment with both URLs:
  https://www.cannonschool.org/admission/admission-faqs and
  https://www.cannonschool.org/admission/visit-cannon
- **Contacts:** Bill Diskin, Director of Enrollment Management, wdiskin@cannonschool.org,
  704-721-7164 · Molly Garvey, Associate Director of Admission, mgarvey@cannonschool.org ·
  Amanda Connell, Associate Director of Admission (no email or phone published) · Shelly
  Edwards, Admission Assistant, sedwards@cannonschool.org, 704-721-7199. Address: 5801
  Poplar Tent Road, Concord, NC 28027, with admission@cannonschool.org and 704-721-7199.
- **Fees:** $95 application fee, non-refundable. Testing fee not published. Deposit
  $2,000, or $650 for a family applying for aid: these are **2026–27** figures (under
  "Tuition and Expenses: 2026-2027"), labeled with the year and never presented as 2027–28.
  Cannon's pages state no aid-platform fee: leave it out of the guide.
- **Aid:** Clarity Tuition; due January 15, 2027; admission decisions are made separately
  from aid; reapply each year; applying on time puts a family in the first-round aid offers
  made in March. `button: 'Financial Aid & Tuition'`, as the other guides do. Leave out the
  grant ranges, the technology policies and the NC Opportunity Scholarship paragraph: they are
  Financial Aid facts, and the guide carries no state-funding content.
- **Financial Aid card fix (user, 2026-12-19: same plan).** Replace the row in place:
  `when: '15 Jan 2027'` (the card's day-first form) and `detail: 'Single deadline for the
  2027–28 year — application via **Clarity**'`. Source: "Financial Aid Applications due
  January 15, 2027." at https://www.cannonschool.org/admission/financial-aid, quoted in the
  record. The next row (`'1 Mar'`, first-round decisions) still holds.
- **Compare cells: the facts are unchanged, but six cells' wording is not.** These moves are
  data corrections, not new rows:
  - **Deadline cells** `adm-deadline-tk`, `adm-deadline-k`, `adm-deadline-6`,
    `adm-deadline-9`: value `Jan 15` → **`Jan 15, 2027`**, the house form (`'Jan 2, 2027'`
    for the other schools). Rewrite each qual to drop "with no year attached", "printed the
    same every year" or "a date Cannon prints the same every year". Keep the rest of the
    qual's facts. Subs unchanged.
  - **Test cells** `adm-test-tk`, `adm-test-k`, `adm-test-6`, `adm-test-9`: a default the
    user may correct at review. Value **`Not named`**. Sub `readiness or entrance evaluation`,
    with `adm-test-tk` keeping its age (`JrK, age 4` or the existing `Junior Kindergarten, age
    4`). Qual in the school's words, e.g. "The applicant’s checklist “may include” a readiness
    evaluation or an entrance evaluation. Cannon does not name the test or say which grades
    take which." Before typing a value, check what the Compare tint and the "not stated"
    styling do with `Not named` (memory `compare-leader-ranks-strings`; `GAP_VALUES`). If
    `Not stated` is the only gap value that renders as the dashed chip, use `Not stated` with
    the sub carrying "readiness or entrance evaluation", and record the choice.
  - Decision cells (`Mar 1`) and every other cell: unchanged unless `check:admrows` forces it.
- **Stat tiles:** three, no band-count tile (standing decision, PR #259): `Jan 15, 2027`
  application deadline · `Mar 1` first-round decisions · `$95` application fee. Implementer's
  call on the exact three, following the shipped shape.
- **Steps (9 per band, the same in both)**, in the school's order, full sentences:
  1. visit: a campus tour, or the Open House on Saturday, January 9, 2027, 10:00 AM–12:00 PM.
     The program runs two hours; applicant children get their own visit later;
  2. apply online and pay the $95 non-refundable fee by January 15 for first-round decisions;
  3. your custom checklist appears in the Application Portal once the application is
     processed;
  4. a readiness or entrance evaluation (test not named);
  5. school records and teacher recommendations (how many is not stated);
  6. the Visit Day, Dean Meeting and writing sample the checklist may include, plus the
     student interview;
  7. supplemental materials by February 15. The file goes to the Admission Committee only
     when it is complete;
  8. first-round decision letters, March 1;
  9. the new-student enrollment contract, online, by March 15, with the deposit ($2,000, or
     $650 if applying for aid, 2026–27).

  The JrK/K band also states the age rule in step 2 or a callout: JrK 4 and K 5 "by the
  first day of school", and "Children must be able to use the bathroom independently before
  enrolling in Cannon School."
- **Rules:** one or two, no markdown: after January 15, applications are processed on a
  rolling basis beginning March 16, "space permitting", and families contact the Admission
  Office to confirm space before applying after March 16.
- **`watchOuts`:** default `[]` in both bands, annotated in the header, with every fact in a
  step, callout or rule (the shipped endpoint). Use Trinity's style only if a fact has no
  other home.
- **Comparison rows:** mostly `{ all }`: application deadline, supplemental materials,
  decisions, contract, fee, deposit, evaluation, records and recommendations, visit and
  interview. One row with per-band cells, `jkk` / `g112`: the age requirement (JrK 4 / K 5
  by the first day of school, versus none stated for Grades 1–12).
- **Not published** (stated as not published where a card would hold it, never blank): the
  test's name and which grades take which; a testing fee; the number of recommendations;
  whether the Visit Day is required and for whom; any grade-specific date; sibling, legacy
  or current-family priority; a fall open-house date (the Visit page says "biannual open
  houses"); 2027–28 tuition and deposit.
- **Structural depth:** mirror Hickory Grove and Charlotte Christian. Fill `headline`,
  `cycle`, `stats`, `rules`, `spineNote`, every band's `deadlines` / `steps` /
  `checklistRows` / `checklistCallout`, `aid`, `comparison.rows`, `contacts`, `checklist`
  (`portalNote`, `aidPanel`, `contactPanel`, `disclaimer`) and `sources`. Use the type's own
  field names.

## Approvals needed

**None.** Adding a school to an existing area is automatic everywhere (CLAUDE.md, §6 of
`DATA-SCHEMA.md`). Two bands is a shipped shape. There is no new card, field, component or
style, so there is no design-project step. If the build finds a field no shipped guide has,
stop and ask: that would be a UX change. Not a deploy authorization.

## Source material

Both files are staged and **uncommitted**:

- `source-material/admissions/cannon/Cannon - Admissions - Grade-by-Grade Application
  Plans.md` (new). Read in Claude in Chrome on 2026-12-19. It holds every verbatim quote,
  the band drafts, fees, aid, contacts, the phone disagreement, the not-published list, the
  Compare-cell findings, the Source URLs (13 live) and `## Method`.
- `source-material/admissions/_compare/Cannon - Admissions - Compare Row Research.md`
  (edited). It has a dated `### Re-verification 2026-12-19 (/admissions-refresh)` entry
  saying it is superseded once the guide ships. Keep the file.

**Another file in the tree is modified by the user:**
`source-material/admissions/_compare/Davidson Day - Admissions - Compare Row Research.md`.
**Never stage it.** Stage explicit paths only.

**Source freshness:** cannonschool.org answers scripted fetches with HTTP 403, so re-check
in Claude in Chrome. If more than 7 days pass after 2026-12-19 before a value is typed,
re-open its page first, per `/implement` step 2. Record the result under the record's
`## Method` as `### Re-verification <date> (plan cannonadmissions, implement)`. Cannon
publishes 2027–28 tuition at some point: if it has, the deposit figures and their year change
in the guide and in `adm-deposit` together. The Open House (Jan 9, 2027) passes during the
build window: if the build runs after it, the step states it as this cycle's date, never as
upcoming.

## Out of scope

- Changing the other three Compare-only schools, or `ADMISSIONS_COMPARE_CYCLE`.
- The Financial Aid card beyond its one timeline row: grant ranges, technology policies and
  the sources line stay as they are.
- Tuition, discounts or the NC Opportunity Scholarship on the Admissions card.
- A third band, or any band drawn on a difference Cannon does not publish.

## Steps

### Phase 1 — English

1. **Branch:** `git checkout main && git pull && git checkout -b feat/cannonadmissions`.
   Commit the two staged source-material files, staging those two paths only (never the
   Davidson Day record).

2. **Ingest.** Run the `ingest-source-material` skill over `source-material/admissions/cannon/`.
   Confirm:
   - `src/data/schools.json` gives `cannon` an `admissions` doc_count;
   - the record folds onto `redesign-research` (`RULES.admissions` is a catch-all);
   - `npm run check:metrics` shows no new unmatched subtopic.

   If the ingest reorders `schools.json` widely, restore HEAD order (memory
   `two-topic-ingest-reorders-manifest`).

3. **Write `src/data/admissionsPrograms/cannon.ts`.** It exports `cannon: AdmissionsProgram
   = { guide: { … } }` (check that `cannon` does not shadow another import in
   `admissionsPrograms.ts`; use `cannonSchool` if it does). Every fact comes from the
   research record, per *Decisions*.

   **Header comment:**
   - the record's path;
   - the cycle, with the published 2027 for Jan 9 and Jan 15 and the **inferred** 2027 for
     Feb 15, Mar 1, Mar 15 and Mar 16;
   - the two-band decision and why (one calendar; only the age rule is grade-specific);
   - that evaluations are never mapped to grades;
   - the deposit year (2026–27);
   - the `// VERIFY (dev note, 2026-12-19)` on the office phone, with both numbers and URLs;
   - the `watchOuts` choice;
   - the not-published list;
   - that `rules[].text` renders raw.

   **Traps:**
   - no `**` in `rules[].text`;
   - never "the timeline lists…" or "the page says…": state the fact;
   - never assign the readiness evaluation to JrK/K;
   - never print a year the page does not print (only Jan 9 and Jan 15 carry 2027);
   - never present $2,000 / $650 as 2027–28;
   - no comparison with another school;
   - no student named; testimonials are not used;
   - staff carry name, role, email and phone only;
   - plain language, grade 8–10.

4. **Register the school** in `src/data/admissionsPrograms.ts`:
   - import the guide and add `cannon: <export>` to `PROGRAMS`;
   - rewrite the comment above `PROGRAMS`: ten schools with a guide, naming all ten; "The
     other three (Charlotte Catholic, Davidson Day and Gaston Day)";
   - add the `TITLE_OVERRIDES` entry with its comment.

5. **Title key:** add `"admissions.guide@cannon": "Grade-by-Grade Application Guide — JrK/K ·
   1–12"` to `src/locales/en.json`, after `@carmel-christian` (line 698).

6. **Register the band key:** add `['comparison.rows[].cells.g112', true]` to
   `PATH_OVERRIDES` in `scripts/i18n_fields.mjs`, beside the other band keys, with a
   one-line comment (Cannon, Grades 1–12).

7. **Fix the Financial Aid card:** in `src/data/financialAidReports.ts`, `CANNON` block, the
   first `fa-engine` timeline row (lines 491–494), set `when: '15 Jan 2027'` and `detail:
   'Single deadline for the 2027–28 year — application via **Clarity**'`. Replace in place;
   no array insert.

8. **Move Cannon off `COMPARE_ONLY`** (`scripts/check_admissions_compare_rows.mjs:57`), and
   update the eight Compare cells in `src/data/metricValues.ts` per *Decisions* (four deadline
   values and quals; four test values, subs and quals). Then run `npm run check:admrows`.
   Every token finding is a date or amount in a Cannon cell that the guide does not state:
   fix the **guide** to state it truthfully (for example "March 16" in the rolling rule,
   "March 15" in the contract step, "2026–27" with the deposit). Change a cell only if the
   guide cannot state it, and record why. Run a negative test: change the guide's `$95` to
   `$96`, confirm `check:admrows` reports Cannon findings, then restore it, so the check is
   proven to read the guide.

9. **Update the stale counts** to "three Compare-only / ten guides" in each place listed in
   *Context*:
   - the `check_admissions_compare_rows.mjs` header and `COMPARE_ONLY` comment (add "Cannon
     left this list when its guide shipped (plan `cannonadmissions`)");
   - the `data_dependents.json` entry title ("three _compare/ live-page records");
   - the `coverage_floor.mjs` comment;
   - the `metricValues.ts` Admissions comment;
   - CLAUDE.md:132 ("three of 13 schools hold no Admissions area").

   Grep `four` and `nine` in each before editing, so only the Admissions count changes.

10. **NEW flag:** add `{ kind: 'area', school: 'cannon', area: 'admissions', addedOn:
    '<merge date>' }, // <sha> #<PR>` to `NEW_CONTENT` in `src/data/newContent.ts`, after
    Carmel's admissions entry. `addedOn` is the UTC date of the merge on `main`. Set it to
    the expected merge date, and correct it after merging if the date differs.

11. **Card link:** `npm run check:cardlink`. A new title is a new name, not a rename, so it
    needs no alias. Run `npm run check:cardlink -- --update` when it asks.

12. **Schema:** `npm run schema`, then `npm run check:schema`. In `DATA-SCHEMA.md`, Cannon
    gains the Admissions area, the Admissions school count rises to ten, and Cannon drops
    off the Compare-only list. If the generator hard-codes the old count, fix
    `scripts/gen_data_schema.mjs`, never the doc.

13. **Build and check** (Verification, Phase 1). Then the browser check of the school page,
    both checklists, the Financial Aid card and Compare.

**→ STOP. `/implement` ends its turn after its adversarial review and waits for the user's
review of the English.**

### Phase 2 — Every other locale

Research prose goes into the **overlay layer**: `PROSE_TRANSLATED` in `src/lib/i18n.ts` (es,
bn, ht, te, fr, fa, it, hi, ar), in three topics: `admissions`, `financial-aid-report` and
`metric-values`. **One chrome key** also goes into the nine other `TRANSLATED` catalogs:
`admissions.guide@cannon`.

The mechanism is in `.claude/docs/prose-translation-architecture.md`, and each locale has a
rollout doc for register. Phase 2 of `cmadmissions.md` (its *Implementation notes*) is the
worked example: splice, then nine translators each writing an `of → t` map, applied by one
script.

1. **Check for unclassified paths first:** `node scripts/i18n_extract.mjs --report
   --residual`. It must report no unclassified admissions path. Step 6 registered `g112`.
2. **Splice the new and changed units into the work files by stamp:**
   `src/data/overlays/work/admissions.<lang>.json`, `financial-aid-report.<lang>.json` and
   `metric-values.<lang>.json`. **Never re-extract a real work file:** the extractor writes
   `t: ''` and has no carry-over, which would wipe every committed translation. Key by
   English text, never by index.
3. **Translate** the new units. Leave as-is: identifiers (`Clarity Tuition`, `JrK` where the
   corpus keeps grade codes, emails, phones) and figures copied char-for-char (`$95`,
   `$2,000`, `$650`, every date's digits). Dates translate per locale (`check:dates`). For
   the five reworded aid-card units (the `meta` line, `fa-engine` timeline row 1's `when`
   and `detail`, row 3's `detail`, the NOT PUBLISHED box) and the eight Compare cells, start
   from the unit's previous translation and change only what changed. Row 3's `when`,
   `March`, is a **new** unit with no previous translation: translate it fresh.
4. **Rebuild** the overlays for the three topics.
5. **Check the shipped corpus** for how each locale renders admissions job titles, "Visit
   Day" and "Dean Meeting". A translator's self-report is not evidence (Hickory Grove lesson).
6. **Add `"admissions.guide@cannon"` to the nine other `src/locales/*.json` catalogs**,
   beside each one's `admissions.guide@carmel-christian`. Take that locale's title and change
   only the band span to `JrK/K · 1–12`. Without it the title renders English in nine
   locales, and no check catches it (memory `title-overrides-need-catalog-keys`).
7. Run the Phase 2 checks, then commit into the same PR.

## Files touched

| File | Change |
|---|---|
| `source-material/admissions/cannon/Cannon - Admissions - Grade-by-Grade Application Plans.md` | new, staged during planning |
| `source-material/admissions/_compare/Cannon - Admissions - Compare Row Research.md` | edit, staged: re-verification entry |
| `src/data/admissionsPrograms/cannon.ts` | new: the guide |
| `src/data/admissionsPrograms.ts` | import, `PROGRAMS`, comment, `TITLE_OVERRIDES` |
| `src/locales/en.json` | `admissions.guide@cannon` (Phase 1) |
| `src/locales/<9>.json` | the same key, translated (Phase 2) |
| `scripts/i18n_fields.mjs` | register `comparison.rows[].cells.g112` |
| `src/data/financialAidReports.ts` | Cannon `meta`, `fa-engine` timeline rows 1 and 3, NOT PUBLISHED box and source line, card sources line (rows beyond 1 after review pass 1) |
| `src/data/metricValues.ts` | eight Cannon `adm-*` cells; Admissions comment |
| `scripts/check_admissions_compare_rows.mjs` | remove from `COMPARE_ONLY`; counts in comments |
| `scripts/data_dependents.json`, `scripts/coverage_floor.mjs`, `CLAUDE.md` | count wording |
| `src/data/newContent.ts` | Cannon admissions area entry |
| `src/data/schools.json`, `.claude/docs/*` | regenerated by ingest |
| `.claude/docs/DATA-SCHEMA.md` | regenerated by `npm run schema` |
| `scripts/card_link_names.json` | `check:cardlink -- --update` |
| `src/data/overlays/work/{admissions,financial-aid-report,metric-values}.<9>.json` and their overlays | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and PR |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`, then `npm run build`. Read the exit code: `check:admrows`,
      `check:schema`, `check:cardlink`, `check:newcontent`, `check:spelling` and
      `check:consistency` are all chained in.
- [ ] `npm run check:admrows`: green, reading the guide; the negative test in step 8 fails
      for Cannon and passes once restored.
- [ ] `npm run check:metrics`: no new unmatched subtopic.
- [ ] `npm run coverage:floor`: Cannon's area count rose by one.
- [ ] `node scripts/check_plain_language.mjs --file src/data/admissionsPrograms/cannon.ts`,
      and on the changed lines of `financialAidReports.ts` and `metricValues.ts`.
- [ ] `grep -n '\*\*' src/data/admissionsPrograms/cannon.ts`: none in `rules` or `deadlines`.
- [ ] Grep the guide for `timeline lists`, `page says`, `calendar lists`: none.
- [ ] Grep the guide for `Readiness` next to `JrK` or `Kindergarten`: the evaluation is never
      assigned to a band.
- [ ] Grep the guide for `2027`: only beside January 9 and January 15, and in the header
      comment.
- [ ] Browser check (`npm run build && npx vite preview`; Playwright with
      `domcontentloaded`, never `networkidle`) at `/school/cannon/`:
  - the Admissions section renders, and its teaser shows `headline`;
  - two band buttons; each swaps the tiles and the stepper; the JrK/K band shows the age rule;
  - the title reads "JrK/K · 1–12";
  - the comparison table's `{ all }` rows span both columns;
  - every source links;
  - the card link printed by `npm run audit:cardlink -- --list` opens the card;
  - the Financial Aid card's timeline shows 15 Jan 2027 and the 2027–28 year.
- [ ] Each band's checklist, `/school/cannon/admissions-checklist/?band=jkk|g112`: the title,
      rows, aid and contact panels, and a print preview of one.
- [ ] Compare, Admissions view: Cannon's deadline cells read `Jan 15, 2027`; the four test
      cells show the new value and render the right chip style; the tooltips render.
- [ ] `npm run audit:mobile` at its default scope (the changed cards). No `--all`: no render
      code changes.

### Phase 2 — Locales

- [ ] `node scripts/i18n_extract.mjs --report --residual`: no unclassified admissions path.
- [ ] `npm run check:runtime`: every stamp resolves.
- [ ] `npm run check:live`.
- [ ] `npm run check:digits`.
- [ ] `npm run check:dates`.
- [ ] `npm run check:sepdrift -- --lang <each>`.
- [ ] `npm run check:money` and `npm run check:currency`.
- [ ] `npm run i18n:leaks -- --lang <each>`.
- [ ] `npm run check:work`. If it reports a count change for a file whose unit count grew
      (as it did for Carmel), hand-scan the new units' script per locale instead.
- [ ] `npm run build`.
- [ ] `npm run audit:daterender` and `npm run audit:moneyrender` at default scope (scope them
      past the catalog commit, as `cmadmissions` did, if one title key widens them to a full
      sweep).
- [ ] Browser spot-check in `es` and `hi`, plus one RTL locale (`fa` or `ar`): the Cannon
      card; the aid card's `meta` line, `fa-engine` timeline rows 1 and 3 and its NOT
      PUBLISHED box; and Compare's Cannon cells.

## Risks

- **A Compare token not in the guide.** `check:admrows` fails the build until the guide
  states it. The fix belongs in the guide (step 8).
- **`Not named` styles wrong on Compare.** Step 8 checks how the gap chip and the tint
  treat it before typing it, and falls back to `Not stated` if needed.
- **A band key that misses `PATH_OVERRIDES`** ships English silently. Step 6, plus the
  `--residual` report.
- **The thinnest K–12 guide.** Short steps invite filler. Every sentence must carry a fact
  from the record; pad nothing to look like the fuller guides.

## Open questions

- **The four test cells' value** (`Not named` versus `Not stated`, with the sub carrying
  "readiness or entrance evaluation"): the default is in *Decisions*. The user can correct it
  at the English review.
- **The `watchOuts` choice:** default `[]`, annotated, matching the shipped endpoint.

## Implementation notes

### Phase 1 build, 2026-12-19

- **Source freshness:** every value was read on 2026-12-19, the build date, so no re-check
  was due.
- **Test cells: `Not stated`, not `Not named`.** `GAP_VALUES` (`src/data/metricValues.ts`)
  holds only `Not stated` and `None published`, so `Not named` would render as an ordinary
  value rather than the dashed NOT STATED chip. Per the plan's fallback, the four
  `adm-test-*` cells are `Not stated`; the sub carries "readiness or entrance evaluation"
  (`adm-test-tk`: "JrK, age 4 · readiness or entrance evaluation"). Subs were added to
  `-k`, `-6` and `-9`, which had none for Cannon. Verified in the browser: the four cells draw
  as the gap chip with the sub beneath.
- **`npm run build` stops at `check:live` in Phase 1, by design.** Unlike Carmel, this plan
  rewords English that is already translated: the four deadline quals, the four test cells
  and, after review pass 1, five Financial Aid card units (the `meta` line, timeline row 1's
  `when` and `detail`, row 3's `detail` and the NOT PUBLISHED box). Their nine locales'
  stamps no longer match, so `check:live` reports 17 unresolvable entries per locale (12 in
  `metric-values`, 5 in `financial-aid-report`) until Phase 2 re-translates them. Row 3's
  new `when` label, `March`, has no translation yet and is not among the 17 (they render English
  meanwhile, which is the Phase 1 state). Every gate before it in the chain passed, and every
  gate after it (`check:chrome`, `check:runtime`, `check:moneytext`, `check:dates`,
  `check:spans`, `check:news`, `check:photos`, `check:cardlink`, `check:newcontent`) was run
  on its own and passed, as did `check:consistency`, `check:spelling` and `check:quals`.
- **Comparison table, Age requirement row:** the Grades 1–12 cell reads `None stated`.
- **Steps share their text between bands** through module constants (`VISIT_DETAIL` and so
  on), and both bands use one `DEADLINES` array, since Cannon publishes one calendar. Only
  step 2 differs: the JrK/K band adds the age and bathroom rules.
- **Commits split for audit scope.** The `en.json` title key and the `newContent.ts` entry
  each force `audit:scope` to a full sweep, though neither can change a page beyond Cannon's
  Admissions card. They sit in their own commits (`e9abaf15`, `8b960566`), and
  `audit:mobile` ran with `--since 8b960566`: no broken card, no page overflow; Cannon's
  comparison table scrolls inside its card (+130px), as Carmel's and Country Day's do.
- **Ingest:** the run re-stamped the nine other schools' admissions notes with a new
  "Rebuilt" date and reordered `schools.json`. The date-only notes were reverted and the
  manifest restored to HEAD order, leaving one matrix row and one document added.
- **Card link:** `/school/cannon/#admissions/grade-by-grade-application-guide-jrk-k-1-12`
  opens the card (checked in headless Chrome).
- **Negative test (step 8):** with the guide's `$95` changed to `$96`, `check:admrows` exited 1
  with two Cannon findings (`adm-app-fee`, `adm-testing-fee`: amount "$95" is not in
  `src/data/admissionsPrograms/cannon.ts`). Restored byte for byte (`cmp`), it passed again
  (220 cells). The check reads the guide.
- **Learning Support's Entrance testing row, handed on (review finding R4).** Cannon's
  Learning Support card codes Entrance testing `IH` (in-house, included) and its
  `ls-entrance-testing` Compare cell reads `Included`. This record found no page saying the
  evaluation is the school's own and no published testing fee. Every school with the area
  codes that row `IH`, including Country Day, whose families book a CAIS psychologist, so the
  row reads as "part of admissions" across the area. A Cannon-only recode would break that.
  Left as is and offered as a separate Learning Support task (user picked the fix,
  2026-12-19); not changed in this PR.
- **Financial Aid card, beyond the one row (review finding R2, user 2026-12-19).** The card's
  "Not published" timeline row said when aid decisions arrive was unpublished, while the
  Timeline page says first-round aid offers are made in March. The row is now `March`, with
  the exact date and the order against the admission decision still stated as unpublished,
  and the NOT PUBLISHED box reads "no exact release date". This goes past the plan's *Out of
  scope* line on the card, at the user's call.

### Adversarial review 2026-12-19

Four passes, each by a fresh agent on `.claude/skills/implement/review.md`. Reviewed commit
`8cb6e04d` (pass 1), then each pass's fix diff.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (whole branch) | 7 | 7 | 0 | 7 | 0 |
| 2 (`8cb6e04d..3bc00ca5`) | 2 | 2 | 0 | 2 | 0 |
| 3 (`3bc00ca5..ef2ba8f3`) | 2 | 2 | 0 | 2 | 0 |
| 4 (`ef2ba8f3..95c3eaf4`) | 0 | 0 | 0 | 0 | 0 |

Pass 1:
- #1 (R1) should-fix, fixed: the checklist left out the Student Questionnaire and put the
  student interview on it (Cannon lists the interview as a decision criterion). Step 3 now
  names the questionnaire, a checklist row was added in both bands, and step 6, its row and
  the spineNote treat the interview as a decision factor.
- #2 (R2) should-fix, fixed (user's call, past the plan's scope): the aid card's "Not
  published" timing row became `March`, first-round aid offers; the NOT PUBLISHED box now
  says "no exact release date".
- #3 (R3) should-fix, fixed: the aid card's `meta` line and `fa-engine` source line carry the
  19 Dec 2026 re-read.
- #4 (R4) minor, fixed as suggested: Learning Support's Entrance testing `IH` / `Included`
  recorded above and handed to a separate Learning Support task; no data changed.
- #5 (R5) minor, fixed: `data_dependents.json` lists the aid card's aid dates under Admissions.
- #6 (R6) minor, fixed: the `/admissions-refresh` mode example now names Davidson Day. A
  one-word example swap, not a material skill change, so SKILLS.md and the Skills Guide are
  unchanged.
- #7 (R7) minor, fixed: the step-8 negative test recorded above.

Pass 2:
- #1 (R1) minor, fixed: these notes, Phase 2 step 3 and Files touched gave 14 stale entries
  and one aid-card row; now 17 and the aid-card units.
- #2 (R2) minor, fixed: the card's footer sources line adds "Financial Aid re-read 19 Dec
  2026" and the Admission Timeline (19 Dec 2026).

Pass 3:
- #1 (R1) minor, fixed: the Phase 2 browser spot-check names every changed aid-card unit.
- #2 (R2) minor, fixed: `March` is a new unit, not a reworded one; the five reworded units are
  `meta`, row 1 `when` and `detail`, row 3 `detail` and the NOT PUBLISHED box.

Pass 4: no findings. Its reviewer noted that `March` (hash `c0846390`) already has a
translation in all nine locales in the `the-arts` overlays; Phase 2 can reuse it so the month
reads the same across topics.

Fixed, not re-reviewed: none. Open: none.

### Phase 2, 2026-12-19

English approved by the user. Phase 2 only; Phase 1 was not rebuilt.

- **Residual:** `i18n_extract.mjs --report --residual` clean; `g112` resolved.
- **Splice:** `i18n_splice_work.mjs` per locale and topic: admissions 1,282 kept / 101 added /
  0 dropped; financial-aid-report 992 / 6 / 5; metric-values 1,676 / 9 / 12. 116 new units per
  locale. The dropped units' shipped translations were kept aside and matched to their
  replacements by field path, so the 13 reworded units started from them.
- **Translation:** nine parallel translators, each writing only an `of → t` map in a private
  scratch folder; one script applied them, asserting every stamp, matching English and a
  previously empty `t`. `March` (`c0846390`) reuses the `the-arts` rendering in each locale.
  Five units per locale stay identical to the English, all pure figures or identifiers (`$95`,
  `JrK / Kindergarten`, the address and contact lines).
- **Staff titles, one correction after translation.** The es, fr and it translators chose
  feminine titles for two Associate Directors (and fr for the Admission Assistant) from their
  first names. Cannon's pages state no one's gender, and a name is no evidence of it, so these
  were changed to each language's generic title (`Director asociado`, `Directeur associé`,
  `Assistant des admissions`, `Direttore associato`), as ar, ht and the others already used.
- **Corpus alignment (step 5), measured, not self-reported:** in all nine locales "Visit Day"
  stays English in 5/5 Cannon units (corpus 17/17), "Associate Director" is translated in 2/2
  (corpus 4/4), and "Dean Meeting", with no prior rendering, stays English like Visit Day.
- **Step 6:** `admissions.guide@cannon` added to the nine catalogs from each locale's Carmel
  title, band span changed only; committed alone (`3bf8d449`) so the audits could be scoped
  past it.
- **Checks:** `check:runtime` all 9 resolve; `check:live` all 9 resolve (it stopped Phase 1 at
  17 stale entries per locale); `check:digits` 0 of 1,044 units to review; `check:dates`,
  `check:money`, `check:currency`, `check:fr`, `check:chrome` pass; `check:sepdrift` 0 drift in
  all 9; `i18n:leaks` flags no new unit in any locale; `npm run build` exit 0.
- **`check_work_integrity.mjs`** reports 3 count-change violations per locale (admissions
  1282 → 1383, financial-aid-report 998 → 999, metric-values 1688 → 1685) and skips those
  files' language scan, as it did for Carmel. A hand scan of the 116 new units per locale stood
  in: own script only in bn/hi/te/fa/ar (bn's only Devanagari is the shared danda U+0964), no
  Persian-only letters in `ar`, no Arabic ي/ك in `fa`, Latin only in identifiers, the school's
  domain and te's bracketed "(Admission Committee)" gloss; nothing beyond `→` in the Latin
  locales.
- **Browser audits** scoped with `--since 3bf8d449`: Cannon's Admissions and Financial Aid
  areas, Compare (Admissions, Financial Aid), Cannon's checklists. `audit:daterender` clean in
  all 9 locales, `audit:moneyrender` clean in es and fr.
- **Spot-check** in headless Chrome, es / hi / fa: the translated title renders; the aid
  card's `15 Jan 2027` row, `March` row and NOT PUBLISHED box render translated; fa is RTL with
  isolates intact; no English probe from the new units on the school page or Compare. The one
  English hit in hi ("Director of Enrollment Management") is the School at a Glance
  leadership card's deliberate bracketed gloss, not this plan's.
