---
name: gastondayadmissions
title: Add the Admissions research area for Gaston Day School (Preschool/Pre-K · K–4 · 5–8 · 9–12)
status: implemented
phases: 2
created: 2026-12-19
branch: feat/gastondayadmissions
prs: [603]
---

# Add the Admissions research area for Gaston Day School

## Goal

Ship the Admissions research area for **Gaston Day School** (Gastonia, NC, Preschool–12), the
eleventh school with a guide. It has four bands, the school's own divisions: **Early School
(Preschool & Pre-K) · Lower School K–4 · Middle School 5–8 · Upper School 9–12**. Gaston Day
moves out of `COMPARE_ONLY`, so its nineteen `adm-*` Compare cells now restate the new guide
instead of the `_compare/` record.

Done when:
- `/school/gaston-day/` renders an Admissions section with a working four-band selector;
- `/school/gaston-day/admissions-checklist/?band=<key>` prints a clean sheet for each band;
- `npm run build` passes with `check:admrows` reading the guide.

## Context

This plan comes from `/admissions-refresh gaston day school`, run in **build mode** on
2026-12-19. Gaston Day had no guide in `src/data/admissionsPrograms/`, only a `_compare/`
record.

**The go / no-go bar**, counted over the ten shipped guides on 2026-12-19 (published
deadline tiles plus steps, summed over bands):

| Guide | Bands | Tiles + steps |
|---|---|---|
| Charlotte Prep | 2 | 8 + 12 = 20 |
| Trinity Episcopal | 2 | 8 + 12 = 20 |
| Cannon | 2 | 8 + 18 = 26 |
| Providence Day | 3 | 12 + 17 = 29 |
| Covenant Day | 3 | 12 + 18 = 30 |
| Charlotte Country Day | 3 | 12 + 24 = 36 |
| Carmel Christian | 3 | 10 + 27 = 37 |
| Charlotte Latin | 4 | 17 + 27 = 44 |
| Charlotte Christian | 4 | 16 + 31 = 47 |
| Hickory Grove | 5 | 14 + 34 = 48 |

The bar is 60% of 20 (the two-band K–8 guides), rounded up: **12**. Gaston Day drafts 8 solid
tiles + 16 steps = **24: GO.** One caveat, which the user accepted: Gaston Day publishes **no
dated deadline** for any grade. Review is rolling, and the only date is an undated "we
recommend that parents submit their student's application by February 15". GO test 1 (a live
deadline or application-open date for the current or next cycle) is met only on the Admission
Events page's heading "27-28 Applications Open" plus that recommendation. **The user said
proceed (2026-12-19).**

**What Gaston Day publishes:** one admission page with a process tab per division
(https://www.gastonday.org/gdsadmission/), an FAQ, a visit page, an events page, a cost and aid
page and a scholarships page. The record holds every verbatim quote.

What exists today:

- **`src/data/admissionsPrograms.ts`**:
  - the types (`AdmissionsGuide`, `AdBand`, `AdDeadline`, `AdStep`, `AdChecklistRow`,
    `AdComparisonRow`, `AdContact`), lines ~41–197;
  - `TITLE_OVERRIDES` (line 245); the last entry is `cannon` (`'Grade-by-Grade Application
    Guide — JrK/K · 1–12'`);
  - imports at lines 343–352, ending `import { cannon } from './admissionsPrograms/cannon.ts'`;
  - the comment above `PROGRAMS` (lines ~354–371): "TEN schools, not thirteen. **The other
    three are deliberately absent.**", listing ten guide schools and "The other three
    (Charlotte Catholic, Davidson Day and Gaston Day)";
  - `PROGRAMS` (line 372), ten entries ending `cannon,`.
- **Guide files**, each exporting `<camelName>: AdmissionsProgram = { guide: { … } }`:
  - **Depth model:** `hickory-grove-christian.ts` (48) and `charlotte-christian.ts` (47).
  - **Nearest shape:** `charlotte-latin.ts`, also four divisions with band keys
    `tkk / ls / ms / us`.
  - **Freshest conventions and mechanics:** `cannon.ts` and its plan,
    `.claude/plans/cannonadmissions.md`. Read its *Implementation notes*: `GAP_VALUES` holds
    only `Not stated` and `None published`; title key in all ten catalogs; commits split for
    audit scope; the ingest re-stamps other schools' notes and reorders `schools.json`.
  - **Header-comment model:** `cannon.ts`, `covenant-day.ts`.
- **Band keys in `comparison.rows[].cells`** must be registered in `PATH_OVERRIDES` in
  `scripts/i18n_fields.mjs` (lines ~710–766). An unregistered key is **excluded from
  extraction**, so it ships English to every locale with coverage still at 100%.
  `ls`, `ms` and `us` are registered (lines 724–726). **`pspk` is not.**
- **`check:admrows`** (`scripts/check_admissions_compare_rows.mjs`, in the build). It checks
  for a guide file before `COMPARE_ONLY` (lines 52–61). Once the guide exists, every **date
  token** (`Feb 15`, `Aug 15` …, months normalized, ordinals dropped) and every **money token**
  (`$75`) in Gaston Day's cell values, subs and quals must occur in the guide file's raw text,
  comments included. Gaston Day's cells carry today:
  - `Feb 15` / `February 15` (the four deadline cells);
  - `August 15th` → `Aug 15` (`adm-deadline-tk`, `adm-deadline-k` quals);
  - `$75` (`adm-app-fee`), `$65` (`adm-app-fee` qual, the Clarity aid fee);
  - `$1,150` (`adm-deposit` qual: "deposits only for re-enrolling students, such as $1,150 for
    kindergarten through fourth grade").

  Print them with tsx: filter `VALUE_METRICS` from `src/data/metricValues.ts` for
  `topic === 'admissions'` and read `.values['gaston-day']`, `.subs['gaston-day']` and
  `.quals['gaston-day']`.
- **The Financial Aid card**, `src/data/financialAidReports.ts`, Gaston Day block (around lines
  2440–2640): rolling aid deadline, funds may run short by August, Clarity $65, Kevin Napp
  704.864.7744 ext. 414. It **agrees** with the live page as read on 2026-12-19, so no aid-card
  change is planned.
- **Places that state "three Compare-only / ten guides"**, all going stale:
  - the comment above `PROGRAMS` (src/data/admissionsPrograms.ts ~354–371);
  - `scripts/check_admissions_compare_rows.mjs` header (lines 6–12: "the ten schools", "the
    three with no Admissions area", "those three") and the `COMPARE_ONLY` comment (lines
    52–56);
  - `scripts/data_dependents.json:122`, entry title "… and the three _compare/ live-page
    records";
  - `scripts/coverage_floor.mjs:64–66`;
  - `src/data/metricValues.ts:4440–4441` ("the ten guide schools … the other three");
  - `CLAUDE.md:132` ("three of 13 schools hold no Admissions area").
- **NEW flags:** `src/data/newContent.ts`, `NEW_CONTENT`, lines 76–77: Carmel's and Cannon's
  admissions area entries are the model.
- **The title key:** `src/locales/en.json:693–700` holds the school-scoped keys
  `admissions.guide@<slug>`, ending with `@cannon` (line 700). Each of the nine other catalogs
  holds the same keys.

## Decisions

- **Bands: four, the school's own divisions** (user, 2026-12-19). Within Lower School the
  process differs for Kindergarten (a 1-on-1 readiness assessment) and grades 1–4 (a full
  shadow day with an admissions assessment); that difference lives in the Lower School
  screening step, not in a fifth band.
- **Band keys and labels:**

  | key | label | grades |
  |---|---|---|
  | `pspk` | Early School | Preschool (3s) and Pre-K (4s) |
  | `ls` | Lower School | Kindergarten – 4th |
  | `ms` | Middle School | 5–8 |
  | `us` | Upper School | 9–12 |

  Register **`['comparison.rows[].cells.pspk', true]`** in `PATH_OVERRIDES` with a one-line
  comment (Gaston Day, Early School: Preschool and Pre-K). Sublabels are optional (Latin ships
  none); default to short ones naming what sets the band apart (for example "Readiness
  assessment", "Shadow day · records", "Partial shadow day", "Test scores · shadow day").
- **Card title** via `TITLE_OVERRIDES`: `'Grade-by-Grade Application Guide — Preschool/Pre-K ·
  K–4 · 5–8 · 9–12'`, with a comment: the school's four divisions, each with its own process
  tab.
- **Cycle: `'2027–28 entry cycle'`.** It matches `ADMISSIONS_COMPARE_CYCLE`
  (`src/data/metricValues.ts:6019`). The Admission Events page is headed "27-28 Applications
  Open", and the cost page says "The 2027-2028 tuition will be set in January 2027."
- **No year on any date.** February 15 is the school's standing recommendation, printed with
  no year: it is `Feb 15` on tiles and checklist rows and "February 15" in prose. Never infer
  or print 2027 beside it. The age cutoff "August 15th" is a rule, not a cycle date.
- **No decision date.** Notification "will be sent by mail" after the Admissions Committee
  reviews a complete file. Say so; never invent a timeframe.
- **Office phone: 704.864.7744 ext. 414** for Kevin Napp (user, 2026-12-19), as on
  https://www.gastonday.org/events/, https://www.gastonday.org/visit/ and
  https://www.gastonday.org/cost-and-financial-aid/. The other value, **704.898.8050** on
  https://www.gastonday.org/gdsadmission/, goes in a `// VERIFY (dev note, 2026-12-19)` in the
  header comment with both URLs. Never print it.
- **Contacts:** Kevin Napp, Director of Admissions, knapp@gastonday.org, 704.864.7744 ext. 414 ·
  Susan Gibson, Associate Director of Admissions, sgibson@gastonday.org, 704.864.7744 ext.412.
  Address: 2001 Gaston Day School Rd., Gastonia, NC 28056. Use the house's phone form (read
  the shipped guides); keep the digits.
- **Fee waiver: not on any card** (user, 2026-12-19). The "Visit campus between October 2026 –
  December 2026" waiver expires before the guide can ship.
- **Fees:** `$75` application fee, every division. Testing fee not stated. No deposit for a
  newly admitted student is stated. The 2026–2027 fee schedule lists **re-enrolling**
  deposits only. The guide states that in its comparison row, citing `$1,150` (K–4) **only
  after `/implement` reads it on page 2 of the PDF in Chrome** (the planning run read page 1
  only: Pre-School and Pre-K $800 / $900). Label it 2026–2027 and re-enrolling, never a
  new-student deposit. If the PDF no longer says `$1,150`, stop and ask (the `adm-deposit`
  qual then moves too).
- **Aid strip:** Clarity; $65 Clarity application fee; the admission and aid processes may run
  at the same time; the aid deadline is rolling, but funds "may become limited or unavailable
  towards the beginning of the new school year (August)". Financial aid is up to 80% for K–12
  and not offered for Preschool and Pre-K. `button: 'Financial Aid & Tuition'`, as the other
  guides do. Leave out the NC Opportunity Scholarship window and tuition figures: the guide
  carries no state-funding content.
- **Merit scholarships** (https://www.gastonday.org/scholarships/): "All admitted applicants in
  grades 5-11 are reviewed by the Scholarship Committee for potential merit scholarships", and
  nominees "may be asked to submit supplemental materials and to complete an on-campus
  interview". This goes in a watch-out on the Middle and Upper School bands. Do not name the
  Kimbrell awards' tuition amounts on the Admissions card.
- **Steps (16)**, in the school's order, full sentences, from
  https://www.gastonday.org/gdsadmission/:
  - **Early School (3):**
    1. apply online and pay the $75 fee (Preschool children 3, Pre-K children 4 by August
       15th of the year they enroll);
    2. teacher recommendation form, **only** if the child is in daycare or another school,
       sent through the Admissions portal;
    3. a 1-on-1, interactive readiness assessment on campus with a Lower School
       administrator.
  - **Lower School (4):**
    1. apply online and pay the $75 fee (Kindergarten children 5 by August 15th);
    2. teacher recommendation form through the portal;
    3. records request: classes and grades, standardized test scores, immunizations and any
       disciplinary reports;
    4. screening: Kindergarten, a 1-on-1 readiness assessment with a Lower School
       administrator; grades 1–4, an entire day at school (attend class, meet students, talk
       with faculty), with an admissions assessment.
  - **Middle School (4):** apply + $75 · English and math teacher forms · records · a partial
    shadow day with grade-appropriate work ("Special arrangements will be made for relocating
    families who are unable to schedule such visits").
  - **Upper School (5):** apply + $75 · English and math teacher forms · records · a
    standardized test score: "We will accept the ISEE, PSAT, SAT,PACT,ACT or SSAT" · a partial
    shadow day. The page reads "spend a partial at the school" with "day" missing; restate it
    as a partial day, never quote the slip.

  `tag` chips: the application step carries `Feb 15` (recommended), `outline`, since it is
  not a cutoff. Others carry a soft tag such as `After applying` or `Scheduled by the school`.
  No `accent` (hard-deadline) tag anywhere: Gaston Day publishes no hard deadline. Whether to
  add a closing "Admissions Committee review → decision by mail" step per band is the
  implementer's call. If added, it is a fact from the FAQ, and the step count becomes 20.
- **Deadline tiles (4 per band):** default `Feb 15` (recommended application date) · `$75`
  (application fee) · `Rolling` (review while space lasts) · one band-specific tile: `Aug 15`
  (age cutoff: "3 for Preschool, 4 for Pre-K") for Early School, `Aug 15` (K age 5) for Lower
  School, and `By mail` (decision notice, no date published) for Middle and Upper. No
  `unpublished` flag: no shipped guide sets one, and each value is a published fact.
- **Stat tiles:** three, no band-count tile (the standing decision from PR #259): `Rolling`
  (review) · `Feb 15` (recommended date) · `$75` (application fee). The implementer may swap
  one for an equally published fact, following the shipped shape.
- **Rules:** one or two, no markdown in `rules[].text`. For example: applications are reviewed
  "on a rolling basis, depending on available space", with February 15 as the recommended
  date, and a file goes to the Admissions Committee only when it is complete.
- **`watchOuts`** (defaults):
  - Early School: the teacher form is needed only if your child is already in daycare or
    school; Preschool and Pre-K are not eligible for financial aid.
  - Lower School: Kindergarten and grades 1–4 are screened differently (step 4).
  - Middle School: the merit-scholarship review for admitted applicants in grades 5–11.
  - Upper School: the merit review; international students apply through the school's
    partner, ABC Education Group (https://www.gastonday.org/international/).

  Every watch-out states a fact. None compares Gaston Day with another school.
- **Comparison rows:** `{ all }` for the deadline (rolling, Feb 15 recommended), the decision
  (by mail, no date), the application fee, the testing fee (not stated), the new-student
  deposit (not stated; re-enrolling deposits only in the 2026–2027 schedule) and aid (rolling,
  Clarity). Per-band cells keyed `pspk / ls / ms / us` for the age requirement, the teacher
  forms, records, screening or shadow day, and the entrance test (`Not stated` for Middle
  School: records and test scores only).
- **Not published** (stated as not published where a card would hold it, never blank): a dated
  deadline; a decision date; a testing fee; a new-student deposit; a Middle School entrance
  test; an Upper School interview; sibling, legacy or current-family admission priority; a
  future open-house date (the school's calendar shows only October 13, 2026); 2027–28 tuition.
- **Structural depth:** mirror Hickory Grove and Charlotte Christian. Fill `headline`,
  `cycle`, `stats`, `rules`, `spineNote`, every band's `deadlines` / `steps` / `checklistRows`
  / `checklistCallout`, `aid`, `comparison.rows`, `contacts`, `checklist` (`portalNote`,
  `aidPanel`, `contactPanel`, `disclaimer`) and `sources`. Use the type's own field names.
  Shared text between bands goes in module constants, as Cannon does.
- **Compare cells: expected unchanged.** Every cell was re-verified on 2026-12-19. They change
  only if `check:admrows` forces it, and the fix then belongs in the guide (step 8). Three
  shipped quals say the February 15 date is "printed the same every year" / "stays the same
  from year to year", which no page states. Leave them unless the user asks at review.

## Approvals needed

**None.** Adding a school to an existing area is automatic everywhere (CLAUDE.md, §6 of
`DATA-SCHEMA.md`). Four bands is a shipped shape (Charlotte Latin, Charlotte Christian). There
is no new card, field, component or style, so there is no design-project step. If the build
finds a field no shipped guide has, stop and ask: that would be a UX change. This is not a
deploy authorization.

## Source material

Both files are staged and **uncommitted**:

- `source-material/admissions/gaston-day/Gaston Day - Admissions - Grade-by-Grade Application
  Plans.md` (new). Read in Claude in Chrome on 2026-12-19. It holds every verbatim quote, the
  four bands, fees, aid, scholarships, contacts, the phone disagreement, the international
  route, the score, the Source URLs (9 live, 1 stale) and `## Method`.
- `source-material/admissions/_compare/Gaston Day - Admissions - Compare Row Research.md`
  (edited). It has a dated `### Re-verification 2026-12-19 (/admissions-refresh)` entry
  saying it is superseded once the guide ships. Keep the file.

Stage explicit paths only: other files may be modified in the tree.

**Source freshness:** gastonday.org answers scripted fetches with HTTP 403, so re-check in
Claude in Chrome. If more than 7 days pass after 2026-12-19 before a value is typed, re-open
its page first, per `/implement` step 2. Record the result under the record's `## Method` as
`### Re-verification <date> (plan gastondayadmissions, implement)`. Watch for three changes:
- a dated 2027–28 deadline appearing: stop and ask, since it changes the tiles and the four
  deadline cells;
- 2027–28 tuition and fees, set in January 2027: the deposit row and `adm-deposit` move
  together;
- a new open-house date on the events page or the calendar.

## Out of scope

- The other two Compare-only schools, and `ADMISSIONS_COMPARE_CYCLE`.
- The Financial Aid card (it already agrees), tuition, and the NC Opportunity Scholarship on
  the Admissions card.
- A fifth band (Kindergarten split from 1–4) or an International band.
- The expired fee waiver and the stale early-action page.
- Rewording shipped Compare quals that `check:admrows` does not force.

## Steps

### Phase 1 — English

1. **Branch:** `git checkout main && git pull && git checkout -b feat/gastondayadmissions`.
   Commit the two staged source-material files, staging those two paths only.

2. **Ingest.** Run the `ingest-source-material` skill over
   `source-material/admissions/gaston-day/`. Confirm:
   - `src/data/schools.json` gives `gaston-day` an `admissions` doc_count;
   - the record folds onto the admissions catch-all (`RULES.admissions` in
     `src/lib/metrics.ts`);
   - `npm run check:metrics` shows no new unmatched subtopic.

   If the ingest re-stamps other schools' admissions notes with only a new date, or reorders
   `schools.json` widely, revert those and restore HEAD order (Cannon's notes; memory
   `two-topic-ingest-reorders-manifest`).

3. **Read the fee PDF's page 2 in Chrome**
   (https://www.gastonday.org/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf). Confirm
   the K–Fourth re-enrolling deposit `$1,150`, and add its quote to the record's Fees section.
   If it differs, stop and ask.

4. **Write `src/data/admissionsPrograms/gaston-day.ts`.** It exports `gastonDay:
   AdmissionsProgram = { guide: { … } }` (check that `gastonDay` shadows no import in
   `admissionsPrograms.ts`). Every fact comes from the research record, per *Decisions*.

   **Header comment:**
   - the record's path;
   - the cycle, and that no page dates any deadline (rolling; February 15 recommended, no
     year);
   - the four-band decision and why;
   - the `// VERIFY (dev note, 2026-12-19)` on the Director's phone, with both numbers and
     URLs;
   - the deposit's basis (2026–2027, re-enrolling only);
   - the `watchOuts` choices;
   - the not-published list;
   - that `rules[].text` renders raw.

   **Traps:**
   - no `**` in `rules[].text`;
   - never "the page says…" or "the FAQ lists…": state the fact;
   - never a year beside February 15;
   - never present a re-enrolling deposit as a new-student deposit;
   - never quote "a partial at the school";
   - no comparison with another school;
   - no student named, and testimonials are not used;
   - staff carry name, role, email and phone only;
   - plain language, grade 8–10.

5. **Register the school** in `src/data/admissionsPrograms.ts`:
   - import the guide and add `'gaston-day': gastonDay` to `PROGRAMS`;
   - rewrite the comment above `PROGRAMS`: "ELEVEN schools, not thirteen. The other two
     (Charlotte Catholic and Davidson Day)", naming all eleven;
   - add the `TITLE_OVERRIDES` entry with its comment.

6. **Title key:** add `"admissions.guide@gaston-day": "Grade-by-Grade Application Guide —
   Preschool/Pre-K · K–4 · 5–8 · 9–12"` to `src/locales/en.json`, after `@cannon` (line 700).

7. **Register the band key:** add `['comparison.rows[].cells.pspk', true]` to `PATH_OVERRIDES`
   in `scripts/i18n_fields.mjs`, after `g112` (line 766), with a one-line comment.

8. **Move Gaston Day off `COMPARE_ONLY`** (`scripts/check_admissions_compare_rows.mjs:60`), then
   run `npm run check:admrows`. Every finding is a date or amount in a Gaston Day cell that the
   guide does not state. Fix the **guide** to state it truthfully: `Feb 15` / February 15 in
   the deadline tile and rule, `August 15th` in the age steps, `$75`, `$65` in the aid strip,
   `$1,150` in the deposit row. Change a cell only if the guide cannot state it, and record
   why. Run a negative test: change the guide's `$75` to `$76`, confirm `check:admrows`
   reports Gaston Day findings, then restore it byte for byte (`cmp`).

9. **Update the stale counts** to "two Compare-only / eleven guides" in each place listed in
   *Context*:
   - the `check_admissions_compare_rows.mjs` header and `COMPARE_ONLY` comment (add "and Gaston
     Day left it when its guide shipped (plan `gastondayadmissions`)");
   - the `data_dependents.json` entry title ("two _compare/ live-page records");
   - the `coverage_floor.mjs` comment ("two of 13 … three until Gaston Day's, plan
     `gastondayadmissions`");
   - the `metricValues.ts` Admissions comment;
   - CLAUDE.md:132 ("two of 13 schools hold no Admissions area").

   Grep `three` and `ten` in each before editing, so only the Admissions count changes.

10. **NEW flag:** add `{ kind: 'area', school: 'gaston-day', area: 'admissions', addedOn:
    '<merge date>' }, // plan gastondayadmissions; date and sha/PR set at merge` to
    `NEW_CONTENT` in `src/data/newContent.ts`, after Cannon's admissions entry. `addedOn` is
    the UTC date of the merge on `main`; correct it after merging if it differs.

11. **Card link:** `npm run check:cardlink`. A new title is a new name, not a rename, so it
    needs no alias. Run `npm run check:cardlink -- --update` when it asks.

12. **Schema:** `npm run schema`, then `npm run check:schema`. In `DATA-SCHEMA.md`, Gaston Day
    gains the Admissions area, the Admissions school count rises to eleven, and Gaston Day
    drops off the Compare-only list. If the generator hard-codes the old count, fix
    `scripts/gen_data_schema.mjs`, never the doc.

13. **Build and check** (Verification, Phase 1). Then the browser check of the school page,
    all four checklists and Compare. Commit the `en.json` key and the `newContent.ts` entry
    in their own commits so the audits can be scoped past them, as Cannon did.

**→ STOP. `/implement` ends its turn after its adversarial review and waits for the user's
review of the English.**

### Phase 2 — Every other locale

Research prose goes into the **overlay layer**: `PROSE_TRANSLATED` in `src/lib/i18n.ts` (es,
bn, ht, te, fr, fa, it, hi, ar), in the `admissions` topic (plus `metric-values`, only if step
8 changed a cell). **One chrome key** also goes into the nine other `TRANSLATED` catalogs:
`admissions.guide@gaston-day`.

The mechanism is in `.claude/docs/prose-translation-architecture.md`, and each locale has a
rollout doc for register. Phase 2 of `cannonadmissions.md` (its *Implementation notes*) is the
worked example: splice, then nine translators each writing an `of → t` map, applied by one
script.

1. **Check for unclassified paths first:** `node scripts/i18n_extract.mjs --report
   --residual`. It must report no unclassified admissions path. Step 7 registered `pspk`.
2. **Splice the new units into the work files by stamp:**
   `src/data/overlays/work/admissions.<lang>.json` (and `metric-values.<lang>.json` if a cell
   changed), with `i18n_splice_work.mjs` as Cannon did. **Never re-extract a real work
   file:** the extractor writes `t: ''` and has no carry-over, which would wipe every
   committed translation. Key by English text, never by index.
3. **Translate** the new units. Leave as-is: identifiers (`Clarity`, `ISEE`, `PSAT`, `SAT`,
   `PACT`, `ACT`, `SSAT`, `ABC Education Group`, emails, phones) and figures copied
   char-for-char (`$75`, `$65`, `$1,150`, `Feb 15`'s digits). Dates translate per locale
   (`check:dates`). Staff titles take each language's generic form, never a gender read from a
   first name (Cannon's Phase 2 correction).
4. **Rebuild** the overlays for the touched topics.
5. **Check the shipped corpus** for how each locale already renders "Early School", "Lower
   School", "Middle School", "Upper School", "shadow day" and "Associate Director". Measure
   it; a translator's self-report is not evidence.
6. **Add `"admissions.guide@gaston-day"` to the nine other `src/locales/*.json` catalogs**,
   beside each one's `admissions.guide@cannon`. Take that locale's title and change only the
   band span. Commit it alone. Without it the title renders English in nine locales, and no
   check catches it (memory `title-overrides-need-catalog-keys`).
7. Run the Phase 2 checks, then commit into the same PR.

## Files touched

| File | Change |
|---|---|
| `source-material/admissions/gaston-day/Gaston Day - Admissions - Grade-by-Grade Application Plans.md` | new, staged during planning; step 3 adds the page-2 deposit quote |
| `source-material/admissions/_compare/Gaston Day - Admissions - Compare Row Research.md` | edit, staged: re-verification entry |
| `src/data/admissionsPrograms/gaston-day.ts` | new: the guide |
| `src/data/admissionsPrograms.ts` | import, `PROGRAMS`, comment, `TITLE_OVERRIDES` |
| `src/locales/en.json` | `admissions.guide@gaston-day` (Phase 1) |
| `src/locales/<9>.json` | the same key, translated (Phase 2) |
| `scripts/i18n_fields.mjs` | register `comparison.rows[].cells.pspk` |
| `src/data/metricValues.ts` | Admissions comment (cells only if `check:admrows` forces) |
| `scripts/check_admissions_compare_rows.mjs` | remove from `COMPARE_ONLY`; counts in comments |
| `scripts/data_dependents.json`, `scripts/coverage_floor.mjs`, `CLAUDE.md` | count wording |
| `src/data/newContent.ts` | Gaston Day admissions area entry |
| `src/data/schools.json`, `.claude/docs/*` | regenerated by ingest |
| `.claude/docs/DATA-SCHEMA.md` | regenerated by `npm run schema` |
| `scripts/card_link_names.json` | `check:cardlink -- --update` |
| `src/data/overlays/work/admissions.<9>.json` and their overlays | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and PR |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`, then `npm run build`. Read the exit code: `check:admrows`,
      `check:schema`, `check:cardlink`, `check:newcontent`, `check:spelling` and
      `check:consistency` are all chained in. If `check:live` stops the build, it should be
      only because of English already translated that this plan changed; with no cell
      changes, expect none.
- [ ] `npm run check:admrows`: green, reading the guide. The negative test in step 8 fails for
      Gaston Day and passes once restored.
- [ ] `npm run check:metrics`: no new unmatched subtopic.
- [ ] `npm run coverage:floor`: Gaston Day's area count rose by one.
- [ ] `node scripts/check_plain_language.mjs --file src/data/admissionsPrograms/gaston-day.ts`.
- [ ] `grep -n '\*\*' src/data/admissionsPrograms/gaston-day.ts`: none in `rules` or
      `deadlines`.
- [ ] Grep the guide for `2027`: only in the cycle label, the 2027-2028 tuition note if used,
      and the header comment. Never beside February 15.
- [ ] Grep the guide for `898.8050`: only in the `// VERIFY` dev note.
- [ ] Grep the guide for `page says`, `FAQ`, `partial at the school`: none in parent-facing
      text.
- [ ] Browser check (`npm run build && npx vite preview`; Playwright with
      `domcontentloaded`, never `networkidle`) at `/school/gaston-day/`:
  - the Admissions section renders, and its teaser shows `headline`;
  - four band buttons; each swaps the tiles and the stepper;
  - Lower School shows both screening paths; Early School shows the conditional teacher form;
  - the title reads "Preschool/Pre-K · K–4 · 5–8 · 9–12";
  - the comparison table's `{ all }` rows span four columns, and its per-band cells fill all
    four;
  - every source links;
  - the card link printed by `npm run audit:cardlink -- --list` opens the card.
- [ ] Each band's checklist, `/school/gaston-day/admissions-checklist/?band=pspk|ls|ms|us`: the
      title, rows, aid and contact panels, and a print preview of one.
- [ ] Compare, Admissions view: Gaston Day's nineteen cells unchanged; tooltips render.
- [ ] `npm run audit:mobile` at its default scope (the changed cards), scoped past the
      `en.json` and `newContent.ts` commits. No `--all`: no render code changes. Four band
      columns make the comparison table wide: it must scroll inside its card, not the page.

### Phase 2 — Locales

- [ ] `node scripts/i18n_extract.mjs --report --residual`: no unclassified admissions path.
- [ ] `npm run check:runtime`: every stamp resolves.
- [ ] `npm run check:live`.
- [ ] `npm run check:digits`.
- [ ] `npm run check:dates`.
- [ ] `npm run check:sepdrift -- --lang <each>`.
- [ ] `npm run check:money` and `npm run check:currency`.
- [ ] `npm run check:fr`, `npm run check:chrome`.
- [ ] `npm run i18n:leaks -- --lang <each>`.
- [ ] `npm run check:work`. If it reports a count change for a file whose unit count grew (as
      it did for Carmel and Cannon), hand-scan the new units' script per locale instead.
- [ ] `npm run build`.
- [ ] `npm run audit:daterender` and `npm run audit:moneyrender` at default scope, scoped past
      the catalog commit.
- [ ] Browser spot-check in `es` and `hi`, plus one RTL locale (`fa` or `ar`): the Gaston Day
      card, one checklist and Compare's Gaston Day cells.

## Risks

- **A Compare token not in the guide.** `check:admrows` fails the build until the guide states
  it. The fix belongs in the guide (step 8). `$1,150` is the likely one, which is why step 3
  reads the PDF first.
- **"Feb 15" read as a deadline.** It is a recommendation. Every place that prints it says
  recommended, and the tag is `outline`, never `accent`.
- **A band key that misses `PATH_OVERRIDES`** ships English silently. Step 7, plus the
  `--residual` report.
- **Padding.** The guide has no dated calendar, which invites filler. Every sentence must carry
  a fact from the record.

## Open questions

- **A closing "committee review → decision by mail" step per band:** default to adding it if
  the shipped guides end with a decision step (most do), since it is a published fact. Record
  the choice.
- **The `watchOuts` set:** defaults in *Decisions*. The user can trim at the English review.

## Implementation notes

### Phase 1 build, 2026-12-19

- **Source freshness:** every value was read on 2026-12-19, the build date, so no re-check was
  due beyond step 3. **Step 3:** page 2 of the fee PDF, read in Chrome, gives the K–Fourth
  re-enrolling deposit `$1,150` by February 13, 2026 (`$1,250` after); Fifth–Eighth and
  Ninth–Twelfth carry the same figures. Quoted under the record's *Fees*, with a
  `### Re-verification 2026-12-19 (plan gastondayadmissions, implement)` entry.
- **Steps: 24, not 16.** Open question 1 resolved as its default: every band closes with
  "Admissions Committee review and decision" (by mail, no date), a fact from the FAQ, as most
  shipped guides end on a decision step. After review pass 1 (finding R2, developer's pick)
  every band also opens with "Visit or meet the admissions team" (one-on-one tour, phone call
  or Zoom; best while school is in session; no upcoming open-house date posted), from the
  Visit page and the FAQ. Its tag and checklist due date read "any time" (pass 2), since the
  FAQ encourages a visit any time and makes it no requirement. So 3 + 4 + 4 + 5 school steps plus 2 per band = 24.
- **Watch-outs:** the plan's defaults (2 / 1 / 1 / 2). The reviewed guides mostly ship `[]`
  by the user's decision on earlier schools; these are offered for trimming at the English
  review.
- **Comparison table:** the plan's six `{ all }` rows (deadline, decision, application fee,
  testing fee, new-student deposit, aid) plus five per-band rows. The first build merged the
  three fee rows; review pass 1 (R4) split them back. Entrance test: Middle School reads
  `None named`, matching Compare's `adm-test-6`; Early and Lower School read "No named test"
  plus their readiness or admissions assessment (passes 1 and 2), matching Compare's
  `adm-test-tk` / `adm-test-k` ("One-on-one screening").
- **Phone form:** the house hyphen form, as in Charlotte Prep's guide: `704-864-7744 ext.
  414` / `ext. 412`, digits kept. `704.898.8050` appears only in the `// VERIFY` dev note.
- **`check:admrows`** passed on the first run with Gaston Day off `COMPARE_ONLY` (220 cells);
  no cell needed changing for it. **Negative test:** `$75` → `$76` in the guide gave exit 1
  with two `adm-app-fee gaston-day` findings; restored byte for byte (`cmp`), it passed again.
- **Compare subs changed (review pass 1, R8, developer's call, outside the plan's scope):**
  Gaston Day's four `adm-deadline-*` subs now read "recommended date Feb 15" instead of
  "priority date Feb 15", to match the guide's "recommended, not a cutoff". These were
  translated, so **`npm run build` stops at `check:live` in Phase 1, by design:** 3 stale
  stamps per locale in `metric-values` (two subs share one string) until Phase 2 re-translates
  them. Every gate before it passed, and every gate after it (`check:chrome`,
  `check:runtime`, `check:moneytext`, `check:dates`, `check:spans`, `check:news`,
  `check:photos`, `check:cardlink`, `check:newcontent`) passed on its own. **Phase 2 must
  splice and translate `metric-values` too**, not only `admissions`.
- **Ingest:** both runs re-stamped the nine other schools' admissions notes with a date only
  and reordered `schools.json`; the notes were reverted and the manifest kept in HEAD order
  plus one document and one matrix row. The first run came before step 3 edited the record,
  so it was re-run after review pass 1 (R1). `.claude/docs/INDEX.md` also picked up Carmel's
  college-support count (3 → 4 docs), which #602 had left stale.
- **Commits split for audit scope:** the `en.json` title key (`f2c92b32`) and the
  `newContent.ts` entry (`bc025d9b`). `audit:mobile --since bc025d9b` covered the eleven
  Admissions areas, Compare and the checklists: no broken card and no page overflow at any
  width; Gaston Day's comparison table scrolls inside its card (+219px).
- **Browser check** (headless Chrome, `vite preview`): four band buttons, each swapping tiles,
  steps and watch-outs; Lower School shows both screening paths; Early School's conditional
  teacher form; the title; `{ all }` rows span four columns; seven sources link; the card link
  `#admissions/grade-by-grade-application-guide-preschool-pre-k-k-4-5-8-9-12` opens the card;
  all four `?band=` checklists render with aid and contact panels; a print PDF of the Lower
  School sheet; Compare shows the nineteen cells with tooltips; no page errors, no overflow.
- **Coverage floor:** Gaston Day 9/13 areas (8/13 before).
- **Left alone:** Cannon's `NEW_CONTENT` comment still says "date and sha/PR set at merge"
  though #599 merged; not this plan's.

### Adversarial review 2026-12-19

Three passes, each by a fresh agent on `.claude/skills/implement/review.md`. Reviewed commit
`06d0313b` (pass 1), then each pass's fix diff.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (whole branch) | 8 | 8 | 0 | 8 | 0 |
| 2 (`06d0313b..59533347`) | 5 | 5 | 0 | 5 | 0 |
| 3 (`59533347..bb4dca39`) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: pass 3 found nothing and nothing changed after it | | | | |

Pass 1:
- #1 (R1) should-fix, fixed: the generated note and content chunk predated step 3's page-2
  quote; the ingest was re-run.
- #2 (R2) should-fix, fixed: no visit step; every band now opens with "Visit or meet the
  admissions team", with a checklist row.
- #3 (R3) should-fix, fixed: the Entrance test cells (Early, Lower, Middle) contradicted the
  assessment row above; see pass 2 #1 for the final wording.
- #4 (R4) should-fix, fixed: the three fee rows the first build merged were split back, and the
  added decision step is recorded above.
- #5 (R5) minor, fixed: "a separate admission interview", so it no longer clashes with the
  merit watch-out's interview.
- #6 (R6) minor, fixed: the spine note says Early School sends a teacher form only for a child
  in care and has no records request.
- #7 (R7) minor, fixed: the disclaimer names the scholarships and international pages and the
  fee schedule.
- #8 (R8) minor, fixed (developer's call, outside the plan's scope): Gaston Day's four Compare
  `adm-deadline-*` subs read "recommended date Feb 15"; see the `check:live` note above.

Pass 2:
- #1 (R1) should-fix, fixed: Early and Lower School's Entrance test read "No named test" with
  their assessment, matching Compare's `adm-test-tk` / `adm-test-k`.
- #2 (R2) minor, fixed: the checklist portal note says records requests go out from
  Kindergarten up.
- #3 (R3) minor, fixed: the visit is tagged "any time", and the spine note no longer makes it
  the first required step.
- #4 (R4) minor, fixed: the `_compare/` record's deadline rows say "recommended", with a dated
  Method entry.
- #5 (R5) minor, fixed: the header comment's step arithmetic.

Pass 3: no findings. The checklist pages it could not see were checked in the browser: the
portal note and the "Any time" visit row render on the Early and Upper School sheets.

Fixed, not re-reviewed: none. Open: none.

### Phase 2, 2026-12-19

English approved by the user. Phase 2 only; Phase 1 was not rebuilt.

- **Residual:** `i18n_extract.mjs --report --residual` clean; `pspk` resolved.
- **Splice:** `i18n_splice_work.mjs` per locale: admissions 1,383 kept / 134 added / 0
  dropped; metric-values 1,678 / 3 / 3 (the three reworded `adm-deadline-*` sub strings; four
  subs, two sharing one string). 137 new units per locale. The dropped units' shipped
  translations ("priority date") were given to the translators, who changed only that wording.
- **Translation:** nine parallel translators, each writing only an `of → t` map in a private
  scratch folder; one script applied them, asserting every stamp, matching English, a
  previously empty `t`, the `**` count and every English digit run.
- **"Preschool", one correction after translation.** es, ar, ht, fa, hi and te translated or
  transliterated "Preschool". Measured in the corpus, every locale keeps it in English as a
  grade name (23 of 26 units; only the generic "Preschool Teacher" phrase translates), and the
  guide title's span keeps it too, so all 13 Gaston Day units now read `Preschool` in all nine
  locales, beside `Pre-K`.
- **Corpus alignment (step 5), measured:** "Early School" and "Upper School" stay English in
  every locale (4/4 and 7/7 shipped units), and the division names stay English as band labels
  and titles, as Charlotte Latin's do. Staff titles take each language's generic form
  (es `Director asociado de Admisiones`, fr `Directeur associé des admissions`, it `Direttore
  associato delle ammissioni`, ar `مدير مشارك للقبول`); no gender is read from a first name.
  "None named" (Middle School test cell) reuses the wording Compare already shows for the same
  cell in each locale.
- **Step 6:** `admissions.guide@gaston-day` added to the nine catalogs from each locale's
  Cannon title, with only the band span changed. The span stays Latin, as the other schools'
  spans do. Committed alone (`66592bc5`) so the audits could be scoped past it.
- **Checks:** `check:runtime` and `check:live` resolve in all 9 (`check:live` had stopped
  Phase 1 at 3 stale stamps per locale); `check:digits` 0 of 1,233 units to review;
  `check:dates`, `check:money`, `check:currency`, `check:fr`, `check:chrome` pass;
  `check:sepdrift` 0 drift in all 9; `i18n:leaks` flags none of the 137 new units in any
  locale; `npm run build` exit 0.
- **`check_work_integrity.mjs`** reports the admissions count change (1,383 → 1,517) and the
  reworded metric-values units as violations per locale, and skips those files' language
  scan, as it did for Carmel and Cannon. A hand scan of the new units stood in: own script
  only in bn/te/hi/fa/ar, with Latin only in words the English carries (bn adds its house
  `Clarity-এর` suffix form); no Persian-only letters in `ar`, no Arabic ي/ك in `fa`, no
  Devanagari beyond the danda in `bn`; no English sentence in the Latin locales.
- **Browser audits** scoped with `--since 66592bc5`: Gaston Day's Admissions area, Compare
  (Admissions) and the five checklists. `audit:daterender` clean in all 9 locales,
  `audit:moneyrender` clean in es and fr.
- **Spot-check** in headless Chrome, es / hi / fa: the translated title renders; no English
  probe from the new units on the school page, the Preschool/Pre-K checklist or Compare; the
  old "priority date" string appears nowhere; fa renders RTL.
