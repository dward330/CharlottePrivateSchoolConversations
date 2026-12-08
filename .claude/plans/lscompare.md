---
name: lscompare
title: Put Learning Support & Student Services on Compare — sixteen rows in five groups for the six schools that hold the area, which are the default selection, with no fee amounts
status: implemented
phases: 2
created: 2026-12-07
branch: feat/lscompare
prs: [573]
---

# Learning Support & Student Services on the Compare tool

## Goal

Take Learning Support & Student Services (slug `learning-support`) off the Compare deferral
list and give it **sixteen rows in five groups**, built to the approved design page
*Compare Schools - Learning Support* in the design project. A parent choosing between
schools for a child who learns differently can see, side by side, which services each
school provides in-house, which cost extra, which it refers out, and what the family must
supply.

On this topic Compare opens with **the six schools that hold the area** selected: Cannon,
Charlotte Catholic, Charlotte Country Day, Davidson Day, Hickory Grove Christian and
Providence Day. The picker still lists the other five Compare high schools.

It worked when `/compare/?topic=learning-support` shows six columns, five group headings,
sixteen rows and a tooltip on every cell. It also needs: no dollar figure anywhere on the
topic, the leader tint on exactly the two count rows, every other Compare topic unchanged,
and `npm run coverage:floor` still reporting Davidson Day 34/46.

## Context

### The design (step 1 of the UX rule is done)

The approved design is the page **`project/Compare Schools - Learning Support.dc.html`** in
the design project (artifact slug `61c27c59-5840-4642-8db0-3a225d662262`,
<https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Compare-Schools---Learning-Support>).
It was published 2026-12-07 and byte-verified at design version `1796693453-eda0`, sha256
`9abf0e34c4c74b409dfebd64d03ee14c4bd4c485b9e419d7268d2cf773b0ed9b`. It was built from the
faith Compare capture and shows:

- the topic pill "Learning Support & Student Services" between Global Exposure and Faith &
  Spiritual Life;
- the picker with 11 schools, the six holders on, and the legend "Schools (6 of 11)";
- five group headings (**Key stats, Academic support, Testing and evaluation, Therapy,
  Wellness and health**) and the sixteen rows below, each with a label and a note;
- cells as value + short sub-line + tooltip dot, with gap cells drawn as the dashed chip;
- **the leader tint** (`cell val lead`) in two places, both added by the user 2026-12-07:
  - the highest value of *Named staff* and *School counselors* ("do the cell background
    color highlight for named staff and school counselors");
  - **the "no extra cost" tint**: on a row whose cells include both `Included` and `Extra
    fee`, the `Included` cells are tinted. On the fee row, `None listed` is tinted against
    `Yes`. ("can we do the same … for the included vs extra fee compare rows too?") That
    is 15 cells over six rows: the fee row, 1:1, executive-function coaching,
    accommodations plan, support class and testing accommodations;
- the Research coverage band ("Learning Support Research (2026)", 6/6);
- a key under the table: Included / Extra fee / Referred out / Family provides / Not stated,
  ending "On rows that mix Included and Extra fee, the tint marks the schools where the
  service comes with tuition. It shows cost, not program quality." Compare's existing
  footnote (`.table-note`) holds only the generic ✓ / N/A key, so this line is new chrome
  for this topic.

### What the area holds

Six files in `src/data/learningSupport/<slug>.ts`, each a `LearningSupportProgram` (types
in `src/data/learningSupport.ts`). They import only types, so they **load under plain Node**
(`node -e "import('./src/data/learningSupport/cannon.ts')"` works on Node 24, checked while
planning). Each file has one named export. `learningSupport.ts` itself does not load (it
calls `import.meta.glob`).

The cells come from:

- `services.groups[].rows[]`: `{ service, code, detail, needs }`. `code` is
  `'IH' | 'IH_FEE' | 'RF' | 'REQUIRED' | 'NS' | 'EXCLUDED'`. The school-page legend
  (`learning.legend.*` in `en.json`) reads IH "in-house staff", IH_FEE "in-house, billed
  beyond tuition", RF "referral only", REQUIRED "the family supplies it" and NS "not found
  on the school's public pages".
- `staff.people` (its length is the Named staff count).
- `stats[]`, the tile whose label matches `/counselors/i` (the School counselors count).

Service names are shared across schools except at **Hickory Grove**, which has its own:
`1:1 / small-group instruction (K–8)` (= 1:1), `HS Instructional Support Class` (= the
support class) and `Accommodations & case management` (= accommodations plan).

### Many `detail` strings carry dollar amounts

For example, Hickory Grove's 1:1 row reads "$1,892 to $4,414 a year", and Charlotte Country
Day's "$82 per 45-minute session". **No amount may reach any Compare cell, sub-line or
tooltip on this topic** (user, 2026-12-07). A tooltip restates the card's fact without the
figure, and a gate enforces it (Step 7).

### How a topic joins Compare: the plumbing already exists

Plan `faithcompare` (PR #547) built all of it, and this plan reuses it:

- `COMPARE_DEFERRED_TOPICS` in `src/lib/manifest.ts` (line ~131) holds `'learning-support'`
  and `'read-reviews'`.
- `COMPARE_HOLDER_DEFAULT_TOPICS` (line ~167) holds `'faith-spiritual-life'`.
  `compareSchoolsFor` / `compareDefaultSlugsFor` / `topicHolders` derive the picker and the
  default from it. `Compare.tsx` (line ~448, `setTopic`), `Home.tsx` (line ~33) and
  `SchoolDetail.tsx` (line ~746) already branch on that set. **Adding `'learning-support'`
  to it is the whole default-selection change.** All six holders are high schools, so the
  picker is the 11 comparable schools and no K–8 logic is involved.
- The school-page "Compare on …" button (`SchoolDetail.tsx` line ~1369) appears once the
  topic leaves `COMPARE_DEFERRED_TOPICS`.
- Gap chip: `GAP_VALUES` in `src/data/metricValues.ts` (line ~3698) is
  `{'Not stated', 'None published'}`. `isGapCell()` adds the `gap` class, and `.mark-gap`
  is the dashed chip, with letter-spacing already reset for non-Latin scripts.
- Rows are `VALUE_METRICS`, 66 today, ending with `faith-tradition … faith-church-members`.
  The `metric-values` overlay is keyed by array index, so **append at the very end**
  (memory `metric-values-midarray-insert-shifts-paths`).
- Three gates assert what sits at the tail and must learn about the new rows:
  - `scripts/check_faith_compare_rows.mjs` (~line 135) requires the faith rows to be
    **last**.
  - `scripts/check_cup_ledger.mjs` (~line 390) allows only faith rows after `cup-best`.
  - `scripts/check_travel_compare_rows.mjs` (~line 181) filters out only faith rows
    before comparing the tail with `TAIL_KEYS`.
- Leader tint: `Compare.tsx` lines ~658–663 tint `Math.max` unless `vm.noLead`. The cell
  gets class `lead` (line ~720). `numericOf("Not stated")` is `null`, so a gap cell never
  ranks. Ties all tint.

### What is new: group headings inside the value rows

Compare renders every value row under **one** heading, `t('compare.keyStats')`
(`Compare.tsx` line ~641). The design has five. That needs a small renderer change: an
optional `group` on `ValueMetric`, and a new group row whenever it changes. There are four
new chrome keys. "Key stats" is the existing key, used for rows with no `group`.

## Decisions

- **Sixteen rows, in the design's order, appended after `faith-church-members`.** No overlay
  path shifts. Keys: `ls-named-staff`, `ls-counselors`, `ls-extra-fee`,
  `ls-specialized-teachers`, `ls-one-on-one`, `ls-ef-coaching`, `ls-accommodations-plan`,
  `ls-support-class`, `ls-entrance-testing`, `ls-testing-accommodations`, `ls-psychoed`,
  `ls-documents`, `ls-speech`, `ls-counseling`, `ls-crisis`, `ls-nurse`.
- **The rows were chosen to minimize "Not stated"** (user, 2026-12-07). From the area's ~25
  services, each kept row is filled for at least 4 of 6 schools: 81 of 96 cells. Rows under
  that bar are left out: longer-term emotional/behavioral help (3/6), gifted (3/6),
  occupational therapy (3/6), early identification (3/6), reading intervention (2/6), math
  intervention (2/6), specially designed instruction (2/6), self-contained program (1/6),
  ESL (1/6), school psychologist (0/6) and physical therapy (0/6).
- **Named staff stays** (user, 2026-12-07, after being told it mostly reflects how much each
  school publishes). Its note says it counts the people each school's pages name.
- **Charlotte Country Day's "Support class" cell stays `Extra fee`** (user, 2026-12-07),
  matching the card's `IH_FEE` code. Its sub-line says the sessions are held as class
  periods.
- **No fee amount, anywhere on the topic** (user, 2026-12-07). The fee row is a yes/no:
  `Yes` when any service is coded `IH_FEE`, otherwise `None listed`. Amounts stay on each
  school's own Learning Support page.
- **Cell vocabulary, from the card code:** IH → `Included`, IH_FEE → `Extra fee`, RF →
  `Referred out`, REQUIRED → `Family provides`, NS → `Not stated` (dashed chip, via the
  existing `GAP_VALUES`), EXCLUDED → `Not offered`. No shipped row uses EXCLUDED, but the
  gate maps it anyway. `None listed` (Cannon's fee cell) is plain text, not a gap: it is an
  answer. Do **not** add it to `GAP_VALUES`.
- **The leader tint has two meanings on this topic, both the user's (2026-12-07).**
  - **Highest count:** `ls-named-staff` and `ls-counselors` carry neither `noLead` nor
    `textValues`, and their values are bare integers. Default numeric ranking applies.
  - **No extra cost:** rows 3–16 (the fee row and every service row) use a new
    `compareAs: 'included'` with `textValues: true` and
    **no** `noLead`. The rank reads the English value: `Included` and `None listed` → 1,
    `Extra fee` and `Yes` → 0, everything else (`Referred out`, `Family provides`,
    `Not stated`, `Not offered`) → `null`, so it never ranks. The existing rule (tint only
    when two or more cells rank and their values differ) then tints exactly the rows that
    mix the two. Today that is 15 cells over six rows, and the other rows tint nothing.
  - **Why "included" wins, and its limit.** For a parent, a service that comes with tuition
    costs less, so it is the better value on that axis alone. It is not a better program: a
    paid service can be more intensive (Charlotte Country Day's paid sessions are scheduled
    as class periods). The key line under the table says the tint "shows cost, not program
    quality", and nothing else on the topic claims more.
- **Every row is `compareOnly: true`.** The section's stat strip is its own `stats`.
- **`values` lists exactly the six holders.** A non-holder the reader adds renders "N/A",
  as on Faith.
- **Every cell carries a `quals` tooltip,** `kind: 'scope'`, at most two sentences, and it
  must not contain a dollar figure. A gap cell's tooltip says what the school's pages do and
  do not say, never that our research is unsure.
- **Groups are a data field, labels are chrome.** `ValueMetric.group?: 'academicSupport' |
  'testingEvaluation' | 'therapy' | 'wellnessHealth'`. A row with no `group` sits under Key
  stats, so every other topic renders exactly as today. The labels are four new keys under
  `compare.groups.*`, looked up through a literal map so `check:chrome` can see them.
- **The area's "This school only" rule is about the school page.** The section itself still
  never compares. Compare is the tool for side-by-side, so the README, CLAUDE.md and the
  skill say so rather than leave the rule reading as broken.
- **The rows stay out of the `/add-school` floor:** `'learning-support'` joins
  `FLOOR_EXCLUDED_TOPICS` in `scripts/coverage_floor.mjs`. Only 6 of 13 schools hold the
  area. The area itself stays in the area floor (it is not in `FLOOR_EXCLUDED_AREAS`), and
  that does not change.
- **A new gate, `check:lsrows`,** ties every cell to its card (Step 7), so a card edit or a
  seventh school fails the build until the Compare cells follow.
- **No new source material.** Every cell restates a card that is already cited in
  `source-material/learning-support/<slug>/`. Nothing is fetched, and nothing is ingested.

## Approvals needed

**UX gate — GRANTED (2026-12-07).** The user asked for a design, approved it ("this looks
great, lets /plan it") and then added the leader tint on the two count rows. The approval
covers the sixteen rows and their keys, the five group headings, the holder default, and
taking the topic off `COMPARE_DEFERRED_TOPICS`. That last change also brings a twelfth home
"What you can compare" cell and a "Compare on Learning Support & Student Services" button on
the six schools' sections. The user has not been shown those two by name, so say so at the
English review.

Cell wording is reviewed at the Phase 1 stop. **Deploy is not part of this plan.** Merge,
then stop.

## Out of scope

- Any row under the 4-of-6 bar (listed in *Decisions*). Read Reviews stays deferred.
- Fee amounts, fee ranges or per-session prices, in any field.
- Any change to the Learning Support cards, their data or their research files. If a cell
  cannot be supported by the card as shipped, leave the cell as the card supports it and
  report the gap. Do not edit the card to fit.
- New research on any school.
- Group headings on any other topic.
- The pre-rendered Compare page and sitemap (`scripts/seo_routes.mjs`).

## Steps

### Phase 1 — English

1. **Check the gate and the design, then branch.** *Approvals needed* records the approval.
   Call `list_files` on artifact `61c27c59-5840-4642-8db0-3a225d662262`. If it fails, stop
   and ask the user to reconnect the Claude artifacts connector. Confirm
   `project/Compare Schools - Learning Support.dc.html` is listed. If its sha256 differs
   from the one in *Context*, the user edited the design: read it and build to the edited
   version. Then `git checkout main && git pull && git checkout -b feat/lscompare`.

2. **Un-defer the topic and make it holder-default** in `src/lib/manifest.ts`:
   - remove `'learning-support',` from `COMPARE_DEFERRED_TOPICS`, and update the comment
     above it (Learning Support moved onto Compare 2026-12-07, plan `lscompare`, opening on
     the schools that hold it);
   - add `'learning-support'` to `COMPARE_HOLDER_DEFAULT_TOPICS`, and extend its comment.

   Nothing else in `Compare.tsx`, `Home.tsx` or `SchoolDetail.tsx` needs to change for the
   default. Confirm by reading their `COMPARE_HOLDER_DEFAULT_TOPICS` branches.

3. **Add value-row groups.**
   - `src/data/metricValues.ts`: add to `ValueMetric` an optional
     `group?: 'academicSupport' | 'testingEvaluation' | 'therapy' | 'wellnessHealth'`, with
     a doc comment: a row with no group sits under Key stats; the first value row of a topic
     must have no group, so the table opens on Key stats.
   - `src/pages/Compare.tsx`: add a literal map
     `const GROUP_LABEL = { academicSupport: () => t('compare.groups.academicSupport'), … }`
     (inside the component, or pass `t`). Each key appears as a literal `t('…')` call, so
     `check:chrome` sees it. In the `valueMetrics.map` (line ~643), before a row whose
     `group` differs from the previous row's, emit the same
     `<tr className="group-row"><td className="group-label" colSpan=…><span className="group-label-text">…</span></td></tr>`
     the Key stats row uses (line ~640). Use a `Fragment` with a key. Topics whose rows
     carry no `group` render byte-identical markup.
   - `src/locales/en.json`, under `compare`: `"groups": { "academicSupport": "Academic
     support", "testingEvaluation": "Testing and evaluation", "therapy": "Therapy",
     "wellnessHealth": "Wellness and health" }`. **English only in Phase 1.**
   - `scripts/i18n_fields.mjs`: `group` is an enum id. If the extractor would classify
     `metric-values` `…group` paths, add a skip beside the other enum keys (as `quals.*.kind`
     is skipped). Run `node scripts/i18n_extract.mjs --lang es --dry-run` (or the extractor's
     check mode) to confirm there is no UNCLASSIFIED line.

4. **Append the sixteen rows** at the end of `VALUE_METRICS`, after `faith-church-members`.
   Open the block with a comment: Learning Support & Student Services rows, plan
   `lscompare`, approved 2026-12-07; every cell restates `src/data/learningSupport/<slug>.ts`
   and is held to it by `check:lsrows`; no fee amount, ever; leader tint on the two count
   rows only.

   **Every row:** `topic: 'learning-support'`, `compareOnly: true`, `values` with exactly
   the keys `cannon`, `charlotte-catholic`, `charlotte-country-day`, `davidson-day`,
   `hickory-grove-christian`, `providence-day`, `subs` where a sub-line is given below, and
   `quals` for **every** cell. Rows 3–16 also have `textValues: true` and
   `compareAs: 'included'` (Step 6). Rows 1–2 have neither. **No row has `noLead`.**

   **Tooltips:** write each from the card's `detail` for that service (or the staff list or
   stat tile for rows 1–2). Plain language, at most two sentences, **no dollar figure, no
   "a year" or "per session" price phrase**, quotes copied char-for-char from the card. A
   gap cell: say what the school's pages do and do not cover, taken from the card's NS
   `detail` (e.g. "The school's pages do not describe a learning-support class.").

   Columns below: CA Cannon · CH Charlotte Catholic · CD Charlotte Country Day · DD
   Davidson Day · HG Hickory Grove · PD Providence Day. Each cell is `value` / *sub*.
   Values are exact strings.

   **Key stats** (no `group`)

   | # key | label | note | CA | CH | CD | DD | HG | PD |
   |---|---|---|---|---|---|---|---|---|
   | 1 `ls-named-staff` | Named staff | People the school's pages name on its learning-support and student-services team. Counted from the Who You'll Work With card. | `12` | `21` | `40` | `18` | `9` | `15` |
   | 2 `ls-counselors` | School counselors | Counselors the school lists. A wellness or chaplaincy team the school does not call counseling is not counted. | `5` | `6` | `6` | `2` | `Not stated` / *a separate wellness team; the high school has a Director of Counseling* | `6` / *two in each division* |
   | 3 `ls-extra-fee` | Any service billed beyond tuition | Whether any support service costs extra. Amounts are on each school's page, never here. | `None listed` / *every service on its pages is part of tuition* | `Yes` / *the Options Program* | `Yes` / *1:1 sessions and academic coaching* | `Yes` / *LEC sessions, coaching and therapy* | `Yes` / *ESS services and accommodation plans* | `Yes` / *tutoring and contracted speech therapy* |

   **Academic support** (`group: 'academicSupport'`)

   | # key | label | note | CA | CH | CD | DD | HG | PD |
   |---|---|---|---|---|---|---|---|---|
   | 4 `ls-specialized-teachers` | Specialized teachers | Learning specialists or support teachers on staff. | `Included` / *a learning specialist in each division* | `Included` / *Academic Achievement Program teachers* | `Included` / *learning specialists and academic coaches* | `Included` / *Learning Enrichment Center staff* | `Included` / *ESS teachers and academic coaches* | `Included` / *four Learning Specialists* |
   | 5 `ls-one-on-one` | 1:1 or small-group help | One-on-one or small-group instruction with a specialist. | `Included` | `Included` | `Extra fee` | `Extra fee` | `Extra fee` / *grades K–8* | `Extra fee` / *PD Tutoring Program* |
   | 6 `ls-ef-coaching` | Executive-function coaching | Coaching on planning, organization and study habits. | `Included` | `Included` / *taught in the Academic Skills course* | `Extra fee` / *Upper School academic coaching* | `Extra fee` | `Extra fee` / *high school Academic Coaching* | `Not stated` |
   | 7 `ls-accommodations-plan` | Accommodations plan | A written plan listing a student's classroom and testing accommodations (such as extra time on tests). | `Included` / *Learning Plan* | `Included` / *Student Accommodation Plan* | `Included` / *Confidential Academic Plan* | `Not stated` | `Extra fee` / *HGCS Accommodations Plan* | `Included` / *through the Learning Specialists* |
   | 8 `ls-support-class` | Support class in the schedule | A class or regular period in the student's day set aside for learning support. | `Not stated` | `Included` / *Academic Skills elective* | `Extra fee` / *sessions held as class periods* | `Included` / *Middle School study skills course* | `Extra fee` / *HS Instructional Support Class* | `Not stated` |

   **Testing and evaluation** (`group: 'testingEvaluation'`)

   | # key | label | note | CA | CH | CD | DD | HG | PD |
   |---|---|---|---|---|---|---|---|---|
   | 9 `ls-entrance-testing` | Entrance testing | Tests the school gives applicants. This is about admission, not about finding a learning need. | `Included` | `Included` / *High School Placement Test* | `Included` / *screening, ISEE* | `Included` / *Gesell, ISEE* | `Included` | `Included` / *WPPSI-IV, WISC-V, ISEE* |
   | 10 `ls-testing-accommodations` | Testing accommodations | Extra time or other changes on school tests, and help asking College Board and ACT for them. | `Included` / *College Board and ACT help* | `Included` / *SAT and ACT Special Testing* | `Included` / *College Board, ACT and IB requests* | `Not stated` | `Extra fee` | `Included` |
   | 11 `ls-psychoed` | Psychoeducational evaluation | Who does the testing that shows how a child learns (a psychoeducational evaluation). | `Family provides` / *from a licensed psychologist* | `Referred out` / *a list of outside evaluators* | `Referred out` / *a list of preferred providers* | `Not stated` | `Referred out` | `Not stated` |
   | 12 `ls-documents` | Documents needed for support | What the family must hand in before the school provides support. | `Family provides` / *an evaluation from the last 3 years* | `Family provides` / *an evaluation from the last 3 years and a diagnosis* | `Family provides` / *a full psychoeducational evaluation* | `Not stated` | `Family provides` / *testing results or a current IEP/504* | `Not stated` |

   **Therapy** (`group: 'therapy'`)

   | # key | label | note | CA | CH | CD | DD | HG | PD |
   |---|---|---|---|---|---|---|---|---|
   | 13 `ls-speech` | Speech-language therapy | Speech and language therapy for students who need it. | `Referred out` | `Not stated` | `Referred out` / *contracted therapists on campus; family pays the provider* | `Extra fee` / *on campus, through a contract* | `Not stated` | `Extra fee` / *two contracted therapists; Lower School* |

   **Wellness and health** (`group: 'wellnessHealth'`)

   | # key | label | note | CA | CH | CD | DD | HG | PD |
   |---|---|---|---|---|---|---|---|---|
   | 14 `ls-counseling` | Counseling and emotional support | School counseling for personal, emotional or social concerns. | `Included` / *short-term counseling and small groups* | `Included` / *counselor kept for all four years* | `Included` / *two counselors in each division* | `Included` | `Included` / *faith-based wellness team* | `Included` / *two counselors in each division* |
   | 15 `ls-crisis` | Crisis resources | Crisis lines or a crisis page the school publishes. | `Referred out` / *a crisis resources page* | `Referred out` / *a crisis page* | `Referred out` / *crisis lines on the Health Services page* | `Not stated` | `Referred out` / *a crisis resources page* | `Not stated` |
   | 16 `ls-nurse` | School nurse | A nurse on campus during the school day. | `Included` | `Included` | `Included` / *two full-time nurses on each campus* | `Included` | `Not stated` | `Included` |

   **Card links:**
   - Rows 4–16 map to `services` rows by name: Specialized teachers; 1:1 / small-group
     instruction (HG: `1:1 / small-group instruction (K–8)`); Executive-function coaching;
     Accommodations & learning plan (HG: `Accommodations & case management`);
     Learning-support class (HG: `HS Instructional Support Class`); Entrance testing;
     Testing accommodations; Psychoeducational evaluation; Eligibility documentation;
     Speech-language therapy; Counseling & emotional support; Crisis resources; School
     nurse.
   - Row 1 is `staff.people.length`. Row 2 is the `stats` tile whose label matches
     `/counselors/i`; Hickory Grove has none.
   - Row 3 is `Yes` iff any `services` row, `therapy.items` entry or `testing.entries` entry
     has code `IH_FEE`.

   **Before typing each cell, open the card row and confirm the value and sub-line claim
   nothing the card does not.** These drafts came from the cards on 2026-12-07. If a card has
   changed since, follow the card and record it in *Implementation notes*. Two sub-lines to
   check closely: Charlotte Catholic's counselor tile (6) against its detail text, which
   names five counselors plus a Director of Counseling; and Charlotte Country Day's
   "family pays the provider" (the card says so for speech).

5. **Update the three tail assertions.**
   - `scripts/check_faith_compare_rows.mjs` (~line 135): the faith rows are no longer last.
     Assert that every row after them has `topic === 'learning-support'`. Update the header
     comment (line ~15).
   - `scripts/check_cup_ledger.mjs` (~line 390): allow `faith-spiritual-life` **or**
     `learning-support` after the cup rows. Update the comment and the header (line ~25).
   - `scripts/check_travel_compare_rows.mjs` (~line 181): also filter out `learning-support`
     before comparing the tail with `TAIL_KEYS`. Update the comment (line ~67).

6. **Add the "no extra cost" ranking and the key line.**
   - `src/data/metricValues.ts`: add `'included'` to the `compareAs` union, with a doc
     comment: ranks a service row by who pays, `Included` / `None listed` = 1, `Extra fee` /
     `Yes` = 0, anything else unranked. It reads the **English** value
     (`englishValueOf`), because a translated cell would not match.
   - `src/pages/Compare.tsx` `rankValueOf` (line ~298): add
     `case 'included': return INCLUDED_RANK[en] ?? null` with
     `const INCLUDED_RANK: Record<string, number> = { Included: 1, 'None listed': 1, 'Extra fee': 0, Yes: 0 }`.
     The tint logic at lines ~658–663 is unchanged. Check how `rankValueOf` handles a
     `null` English value before the switch, and keep that behavior.
   - **Key line.** `src/locales/en.json`: `compare.lsKey` = "Included: in-house, part of
     tuition · Extra fee: in-house, billed beyond tuition (amounts on each school's page) ·
     Referred out: the school points families elsewhere · Family provides: the family
     supplies it · Not stated: not found on the school's public pages, which is not the same
     as not offered. On rows that mix Included and Extra fee, the tint marks the schools
     where the service comes with tuition. It shows cost, not program quality." Split it
     into separate keys if the plain-language hook flags the length (e.g. `compare.lsKey.codes`
     and `compare.lsKey.tint`). In `Compare.tsx`, render it as a second `<p
     className="table-note">` after the existing footnote, only when `activeTopic ===
     'learning-support'`. Use a literal `t('…')` call so `check:chrome` sees it. The design
     draws the five terms in bold and "Not stated" as the dashed chip: use `<Trans>` or
     split keys to get that. Plain text is acceptable if that turns out awkward; record the
     choice.
   - In the browser, confirm the tint lands on exactly: Charlotte Country Day's `40`; the
     three `6`s; Cannon's `None listed`; Included cells on 1:1 (CA, CH), coaching (CA,
     CH), accommodations plan (CA, CH, CD, PD), support class (CH, DD) and testing
     accommodations (CA, CH, CD, PD). Nothing else. Then switch to Spanish and confirm the
     same cells tint (the rank reads English).

7. **Add the gate `scripts/check_ls_compare_rows.mjs`**, script `check:lsrows` in
   `package.json`, chained into `build` directly after `check:faithrows`. Model it on
   `check_faith_compare_rows.mjs`. Import `VALUE_METRICS` and each
   `src/data/learningSupport/<slug>.ts` (list the directory, skip `README.md`; never import
   `learningSupport.ts`). Assert:
   - the learning-support rows are exactly `KEYS`, in order, contiguous and **last**;
   - every row is `compareOnly` and none is `noLead`. Rows 3–16 are `textValues` with
     `compareAs: 'included'`, and rows 1–2 have neither;
   - every row's `values` keys equal the set of data files, so a seventh school fails until
     its cells exist;
   - no cell is `null`, and every cell has a `quals` entry;
   - `group` is: none for rows 1–3, then the groups in the order above, contiguous;
   - **code link:** for rows 4–16, the cell's value equals the vocabulary word for the linked
     `services` row's `code`. The `SERVICE` table maps each key to its service name, with
     Hickory Grove's three variants. A missing linked row is a finding;
   - row 1 equals `String(staff.people.length)`. Row 2 equals the `/counselors/i` tile's
     value, or `Not stated` if there is no such tile. Row 3 follows the `IH_FEE` rule;
   - **no amount:** no value, sub-line, note, label or tooltip in these rows matches
     `/\$|US\$|\d+\s*(a year|per session|\/year|a semester)/i`.

   Prove it with two negative tests. First, flip one `code` in a data file (e.g. Davidson
   Day's `School nurse` to `NS`); confirm the message names that school and row, then
   `git diff` the file back to clean. Second, put `$1` into one tooltip and confirm the
   no-amount rule fires, then revert.

8. **Keep the rows out of the floor.** `scripts/coverage_floor.mjs` line ~59: add
   `'learning-support'` to `FLOOR_EXCLUDED_TOPICS` and extend its comment (only 6 of 13
   schools hold the area).

9. **Register the dependency.** `scripts/data_dependents.json`: a `learning-support` entry
   (copy the `faith-spiritual-life` entry's shape, line ~59). Triggers:
   `src/data/learningSupport/**` and `source-material/learning-support/**`. Under review:
   the sixteen `ls-*` rows in `src/data/metricValues.ts`. Command: `npm run check:lsrows`.

10. **Point the browser audits at the topic.** `scripts/audit_scope.mjs`: add
    `'learning-support'` to `HOLDER_DEFAULT_COMPARE` (line ~600, a mirror of the manifest
    set) and to `ALL_COMPARE` (line ~676). In `scripts/audit_date_render.mjs` and
    `scripts/audit_money_render.mjs`, add it wherever `faith-spiritual-life` is listed as a
    Compare topic. Grep `scripts/design_capture.mjs` for `faith-spiritual-life` and mirror any
    Compare entry there.

11. **Update the documents that say the area is off Compare or never compares.**
    - `scripts/gen_data_schema.mjs`: the comment at ~236–241 and the prose at ~854–884,
      ~1198, ~1284, ~1293 and ~1318. Say that Learning Support is on Compare (16 rows, holder
      default, no fee amounts, gated by `check:lsrows`) and that Read Reviews alone stays
      deferred. Then `npm run schema` and read the generated Learning Support Compare table.
    - `src/data/learningSupport/README.md` and the header comment of
      `src/data/learningSupport.ts`: the "This school only" rule governs the section; the
      Compare rows are the one side-by-side view and restate the cards, without amounts. A
      new school needs its sixteen cells (`check:lsrows`).
    - `CLAUDE.md`, Learning Support section: replace "**It is off Compare**
      (`COMPARE_DEFERRED_TOPICS`) until the user asks for it" with the Compare rule (sixteen
      rows, holder default, no amounts, `check:lsrows`). Clarify that "This school only"
      means the school page. In the `/add-school` floor paragraph, add Learning Support's
      rows beside the Faith exclusion (`FLOOR_EXCLUDED_TOPICS`). In the Read Reviews section,
      check that "off Compare" still reads right.
    - `.claude/skills/learning-support/SKILL.md` line ~63: replace "Compare stays off…" with a
      step for building a new school: draft its sixteen Compare cells from the cards in the
      plan, no amounts; `check:lsrows` fails the build until they exist; Phase 2 splices
      `metric-values`.
    - `.claude/SKILLS.md`: the `learning-support` entry, in this PR.
    - **Skills Guide artifact (HARD rule):** edit `.claude/docs/skills-guide.html` for the
      same skill change, republish it to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>
      through the Claude artifacts connector (procedure: `SKILLS.md` → *Maintaining this
      index*), and commit the source in this PR.

12. **Verify, commit, push, open the PR.** Run the Phase 1 verification. `/implement` then
    runs its adversarial review. Commit with explicit paths, push, open the PR, and set the
    INDEX row to **English shipped**.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Nothing below
runs until the user confirms the English wording of the group headings, labels, notes,
cells and tooltips.

### Phase 2 — Every other locale

Only after that confirmation. Two layers, different mechanisms:

- **Chrome** (four `compare.groups.*` keys and `compare.lsKey`): every catalog in `TRANSLATED` in
  `src/lib/i18n.ts` other than `en`.
- **Research prose** (the new `metric-values` units): every locale in `PROSE_TRANSLATED`
  (es, bn, ht, te, fr, fa, it, hi, ar). Mechanism:
  `.claude/docs/prose-translation-architecture.md`. Precedent: `faithcompare` Phase 2.

1. **Chrome.** Add `compare.groups.*` and `compare.lsKey` to each non-English `src/locales/<l>.json`. Reuse each
   catalog's existing words where they exist (e.g. the `learning.need.*` and
   `cards.learning-support.*` wording for therapy, testing and counseling).

2. **Splice `metric-values`** per locale:
   `node scripts/i18n_splice_work.mjs --lang <l> --topic metric-values`. The rows are
   appended, so expect every existing unit kept, none dropped, and only new units added. If
   the extract stops on an UNCLASSIFIED path (Phase 2 of `faithcompare` hit this with a new
   column), classify it in `scripts/i18n_fields.mjs` and record it.

3. **Translate the new units**, one agent per locale in its own private directory (memory
   `parallel-locale-agents-collide`). Rules for each brief:
   - `Not stated` uses the wording that locale already uses for the faith Compare
     `Not stated` cell, so the chip reads the same on both topics.
   - `Included`, `Extra fee`, `Referred out`, `Family provides`, `None listed` and `Yes`
     read the same in every row within a locale. Take the sense from the school-page legend
     (`learning.legend.*` in that catalog).
   - Program and test names stay as the school prints them: `ISEE`, `WPPSI-IV`, `WISC-V`,
     `Gesell`, `SAT`, `ACT`, `IB`, `College Board`, `IEP/504`, `PD Tutoring Program`, `HGCS
     Accommodations Plan`, `HS Instructional Support Class`, `Academic Skills`, `Learning
     Plan`, `Student Accommodation Plan`, `Confidential Academic Plan`, `Learning Enrichment
     Center`, `ESS`, `LEC`, `Options Program`. Use the spelling the locale's
     `learning-support` work file already uses.
   - Figures are copied char-for-char (`12`, `40`, `3`, `K–8`). No amount exists to
     translate, and none may appear.
   - No student is named.

4. **Build the overlays** (`node scripts/i18n_build_overlay.mjs` per locale for
   `metric-values`) and run the Phase 2 verification.

5. **Re-capture the design files from the built app** (`design:capture` →
   `publish_files` → `design:verify`, per `.claude/docs/design-sync.md`):
   - `Compare Schools - Learning Support.dc.html`, from `/compare/?topic=learning-support`
     with the six slugs in `?schools=` (replacing the hand-made design page);
   - `Home.dc.html` (a twelfth "What you can compare" cell);
   - `Learning Support Section Redesign.dc.html` (the section header gains the Compare
     button);
   - `app-css/` chunks if the built CSS moved.

   Add the capture command to `design-sync.md`, and a row (or a re-capture note) to
   `project/As Built - Index.md`.

6. **Commit, push, merge.** `gh pr merge --squash --delete-branch`, then
   `git checkout main && git pull`. Set the INDEX row to **Implemented** with the PR link,
   and add `## Implementation notes` here. Then stop: "merged — ready to deploy whenever you
   want it". **Do not deploy.**

## Files touched

| File | Change |
|---|---|
| `src/lib/manifest.ts` | edit — un-defer; add to `COMPARE_HOLDER_DEFAULT_TOPICS` |
| `src/data/metricValues.ts` | edit — `ValueMetric.group`, `compareAs: 'included'`; sixteen rows appended |
| `src/pages/Compare.tsx` | edit — group headings within value rows; `compareAs: 'included'` rank; topic key line |
| `src/locales/en.json` | edit — `compare.groups.*`, `compare.lsKey` (Phase 1); other nine catalogs in Phase 2 |
| `scripts/i18n_fields.mjs` | edit if needed — skip `group` |
| `scripts/check_ls_compare_rows.mjs` | new — `check:lsrows` |
| `package.json` | edit — `check:lsrows` in `build` |
| `scripts/check_faith_compare_rows.mjs`, `check_cup_ledger.mjs`, `check_travel_compare_rows.mjs` | edit — tail assertions |
| `scripts/coverage_floor.mjs` | edit — `FLOOR_EXCLUDED_TOPICS` |
| `scripts/data_dependents.json` | edit — new entry |
| `scripts/audit_scope.mjs`, `audit_date_render.mjs`, `audit_money_render.mjs` (and `design_capture.mjs` if it lists Compare topics) | edit — the new topic |
| `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | edit, regenerate |
| `src/data/learningSupport.ts`, `src/data/learningSupport/README.md` | edit — comments |
| `CLAUDE.md`, `.claude/skills/learning-support/SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` (+ artifact republish) | edit |
| `src/data/overlays/metric-values.<l>.json` and work files | Phase 2 |
| `.claude/docs/design-sync.md` | edit — capture command |
| `.claude/plans/INDEX.md`, this file | status and notes |

## Verification

### Phase 1 — English

- [ ] The tint cells listed in Step 6, and no others, in English and in Spanish.
- [ ] `npx tsc -b` — clean (trust `tsc -b`, not `tsc --noEmit`).
- [ ] `npm run build` — succeeds, running `check:lsrows`, `check:faithrows`, `check:cup`,
      `check:travelrows`, `check:schema`, `check:consistency`, `check:chrome` (the new keys
      awaiting translation, exit 0), `check:live`, `check:runtime`, `check:spelling` and
      `check:seo` (Compare and Home meta descriptions still ≤160 chars).
- [ ] `npm run check:metrics` — no "has no entry for" line for any `ls-*` row.
- [ ] `node scripts/check_qual_coverage.mjs --strict` — no `ls-*` cell flagged.
- [ ] `npm run coverage:floor` — Davidson Day still 34/46, with the sixteen keys under "Not
      counted".
- [ ] `grep -n '\$' ` over the sixteen rows' block in `metricValues.ts` — nothing (the gate
      also asserts it).
- [ ] Both `check:lsrows` negative tests failed for the right reason, and the files are back
      to clean.
- [ ] The plain-language hook passed on every note and tooltip.
- [ ] Browser, `npm run build && npx vite preview`, at 1280 px, compared against the design
      page:
  - `/compare/?topic=learning-support` opens on six columns, with the legend "Schools (6 of
    11)", the pill between Global Exposure and Faith, five group headings in order, sixteen
    rows and the coverage band.
  - The tint sits exactly on the cells listed in Step 6, and the key line under the table
    explains it. The gap chips are dashed. Every cell opens a tooltip, and none shows a `$`.
  - Turn Gaston Day on: its column reads "N/A" on every row. Turn it off.
  - From an untouched College Support view, click the Learning Support pill: the six
    appear. Click back: the general default returns. Do the same with Faith ↔ Learning
    Support.
  - `/compare/` (College Support) and `/compare/?topic=faith-spiritual-life` are unchanged:
    one Key stats heading each, the same rows.
  - Each of the six schools' Learning Support sections shows the Compare button and opens
    the six. Home shows a twelfth cell that opens the six, with no stray grid gap at 1280 or
    390 px.
- [ ] `npm run audit:mobile` (default scope; this changes render code, so it runs the full
      sweep by itself) — report whether six columns make the known Compare overflow worse
      (memory `compare-page-overflows-at-phone-widths`).
- [ ] `npm run audit:pageviews` — a topic switch is still one page-view.

### Phase 2 — Locales

- [ ] `npm run check:live` and `npm run check:runtime` pass; the splice counts show nothing
      dropped.
- [ ] `npm run check:chrome` — no key awaiting translation.
- [ ] Per locale: `python3 scripts/check_figures.py --topic metric-values`,
      `npm run check:sepdrift -- --lang <l>`; then `npm run check:digits`,
      `npm run check:dates` and `npm run check:bidi`.
- [ ] `node scripts/check_work_integrity.mjs` — confirm spliced units by stamp.
- [ ] `npm run audit:daterender` and `npm run audit:moneyrender`, each logged to a file and
      never piped through `tail`. Money must find nothing on this topic.
- [ ] Browser: the page in **es** and **hi** (memory `spot-check-languages-es-hi`), plus
      **fa** or **ar** for the group headings and the `K–8` / `IEP/504` sub-lines read right
      to left. The dashed chip keeps `letter-spacing: normal` in bn/te/hi/fa/ar.
- [ ] `design:verify` passes for every re-captured file.

## Risks

| Risk | Mitigation |
|---|---|
| The "no extra cost" tint reads as "better program" | The key line says it shows cost, not quality; look at it at the English review |
| A translated cell breaks the tint | The rank reads the English value; Step 6 checks Spanish |
| A dollar figure leaks through a tooltip written from a card `detail` | The no-amount rule in `check:lsrows`, plus the money audit in Phase 2 |
| The group renderer changes markup on other topics | Groups only render when `group` is set; the browser check compares College Support and Faith |
| Named staff reads as "bigger program", when it reflects publishing depth | The row note says what it counts; the user chose to keep it. Look at it again at the English review |
| A card edit flips a code and the Compare cell goes stale | `check:lsrows` code link, plus the `data_dependents` entry |
| The faith, cup or travel tail checks fail on the append | Step 5 updates all three |
| The extractor stops on `group` or a new path in Phase 2 | Step 3's skip and Phase 2 step 2's note |

## Open questions

- **Should `None listed` (Cannon, fee row) be a dashed chip?** — **default:** no; it is an
  answer, not a gap. Raise it at the English review.
- **Does Charlotte Catholic's counselor tile (6) agree with its detail text (five
  counselors plus a Director of Counseling)?** — **default:** the cell follows the tile, and
  its tooltip says "five counselors and a Director of Counseling". If the two disagree on
  the live page, report it and do not change the card.

## Implementation notes

### Deviations from the plan (2026-12-07, Phase 1)

- **Providence Day's fee-row sub-line** reads "tutoring, speech and occupational therapy",
  not the plan's "tutoring and contracted speech therapy": the card codes occupational
  therapy IH_FEE as well, so the plan's sub-line left one billed service out. The Phase 2
  re-capture carries the built wording into the design page.
- **Cannon's fee-row sub-line** reads "no service on its pages is billed beyond tuition"
  (review R1): the plan's "every service on its pages is part of tuition" overclaimed, since
  three Cannon cells are Referred out or Family provides.
- **`check:spans` skips `compareAs: 'included'` rows.** The plan did not foresee that
  `scripts/check_span_metrics.mjs` mirrors every `compareAs` mode and requires every value to
  rank and every row to have a confirmed winner. On the included rows most words are
  unranked by design and rows with no mix tint nothing, so the check now skips them;
  `check:lsrows` pins every such cell to the closed vocabulary.
- **The extractor skip is `[].group`, not `group`.** A bare `group` also pinned
  international-travel's `trips[].group` (prose) and failed `check:chrome` with 666 shipped
  paths. The root-anchored pattern matches only `metric-values:[].group`; removing it brings
  back an UNCLASSIFIED line for that path, so it is the entry doing the work.
- **Group labels** use a `switch` with one literal `t()` call per key rather than an object
  map. `check:chrome` does not scan `t()` calls at all, so either form is invisible to it;
  the switch keeps each key greppable.
- **The key line** renders through `<Trans>` (`compare.lsKeyCodes`, `compare.lsKeyTint`),
  with `<b>` for the terms and `<gap>` for the dashed Not stated chip, as the design draws it.
- **`audit:mobile` never visits Compare** (`compareTopics: []`), so the overflow question was
  answered by hand at 320 and 390 px: the page is 1240 px wide on both Learning Support and
  Faith (no worse than before); inside the panning table frame Learning Support is 1898 px
  against Faith's 1488 px, from its longer sub-lines.
- `audit:pageviews` has no topic-switch step; a switch uses the same `navigate(toCompare())`
  path as the school toggle it does test (1 page-view).
- `check:metrics` and `check_qual_coverage --strict` both exit 1 on findings that exist on
  `main` (uningested news records; one Carmel Christian arts cell). Neither names an `ls-*`
  row, which is the plan's criterion.

### Resolved 2026-12-08 (review R3; branch `fix/ls-speech-coding`)

Settled as `IH_FEE`: Country Day's own pages call its providers "contracted" therapists
"who provide additional services during the school day", on campus, so its speech and
occupational therapy and their screening moved from RF to IH_FEE, and its Compare speech cell
now reads Extra fee. The rule is in the area README and `DATA-SCHEMA.md`. The original note
follows.


Contracted on-campus speech therapy paid to the provider is coded **RF** on Charlotte
Country Day's card but **IH_FEE** on Providence Day's and Davidson Day's, so the Compare
cells differ (Referred out vs Extra fee) for what reads as the same arrangement. The fee row
counts Providence Day's as billed beyond tuition. This plan bars card edits; settling one
coding rule for "contracted, on campus, family pays the provider" is a card-data change.

### Adversarial review 2026-12-07

- **Pass 1:** 7 found, 6 confirmed, 1 rejected, 5 fixed, 0 declined, 1 recorded for a separate plan.
  - #1 (R1) Cannon fee sub-line overclaims — fixed.
  - #2 (R2) Charlotte Catholic counselor tooltip names 7 against a cell of 6 — fixed (tooltip says the Mental Health Intervention Counselor is not counted).
  - #3 (R3) speech coding split RF vs IH_FEE — recorded above; outside scope.
  - #4 (R4) Providence Day fee sub-line differs from the plan with no note — fixed (note above).
  - #5 (R5) Country Day testing tooltip dropped the transfer caveat — fixed.
  - #6 (R7) tint sentence not bolded as in the design — fixed.
  - R6 `audit:mobile` cannot see Compare — rejected: measured by hand (above).
- **Pass 2** (fix diff `1f59147f..cc025402`): 1 found, 1 confirmed, 0 rejected, 1 fixed, 0 declined.
  - #1 the R2 fix left the Charlotte Catholic tooltip excluding a listed counselor with no rule in the row note — fixed: the `ls-counselors` note now reads "School counselors the school lists. A wellness, chaplaincy or mental-health intervention role is not counted." (the plan table's draft note is superseded), and the tooltip says it is "a mental-health role this row does not count".
- **Pass 3** (fix diff `cc025402..39f398be`): 0 found. Review closed; nothing fixed after pass 3.

### Phase 2 (2026-12-08)

The user approved the English and asked for Phase 2 only. Built as planned, with these notes:

- **Splice:** 1115 kept, 188 added, 0 dropped in each of the nine locales. Every kept unit's
  `t` is identical to `HEAD` by stamp. The extractor ran clean: the Phase 1 `[].group` skip
  held, and no new UNCLASSIFIED path appeared.
- **Translation:** nine agents, each with a private scratch folder, keyed by stamp, merged
  centrally (the run was paused once by a usage limit before any output, then resumed). The
  chip words are fixed per locale and match the key line, and `<gap>` reuses each locale's
  faith `Not stated` wording. Three corrections were made centrally. In bn, te, fr and ar,
  the `ls-staff` row note named the "Who You'll Work With" card with a wording other than
  that catalog's own card title (`cards.learning-support.staff`). All four now quote the
  catalog title. In ar, "two ESS teachers" had been written as "two female or two male
  teachers"; it is now the masculine dual, the standard form for unknown gender.
- **Chrome:** `compare.groups.*`, `compare.lsKeyCodes` and `compare.lsKeyTint` in all nine
  catalogs, with every `<b>` / `<gap>` tag checked against English at merge time.
- **Checks:** `check:runtime`, `check:live`, `check:chrome` (nothing awaiting
  translation), `check:dates` and `check:bidi` pass. `check_figures.py` and `check:sepdrift`
  pass for all nine locales. `check:digits` reports 0 of 1,692 to review. `i18n:leaks` shows
  nothing new (the one `metric-values` line per locale is the older `Ivy Plus` keep).
  `check:work` reports "1115 → 1303" on all nine. That is expected after a splice, and its
  real concern was checked by stamp as above. A script-identity scan of the 188 new units
  found no wrong-language prose: the units with no native script are program names
  (`Learning Plan`, `PD Tutoring Program` …), and ar holds no Persian-only letter. `npx tsc -b`
  and `npm run build` pass. `audit:moneyrender` (es, fr) and `audit:daterender` (all nine)
  picked the full sweep by themselves, since Phase 1 changed render code, and both are clean.
  The money sweep visited `/compare/?topic=learning-support` in both locales.
- **Browser (headless Chrome, 1280 px):** `/compare/?topic=learning-support` in en, es, hi,
  fa, ar, bn and te. Each shows 16 rows under Key stats and the four groups, 0 `$`, and no
  English chip or heading left. The tint sits on exactly the same cells as in English in
  every locale. The dashed chip has `letter-spacing: normal` in bn/te/hi/fa/ar. An ar
  screenshot shows the chips, sub-lines, `1:1` and the Latin program names reading right.
- **Design re-capture at `261c6a46`:** *Compare Schools - Learning Support* (40,702 bytes,
  all sixteen rows and six group headings, nothing folded), *Home* (the Learning Support cell)
  and *Learning Support Section Redesign* (the section header's Compare button) were written
  with `publish_files` and each verified byte for byte with `design:verify`. The `app-css/`
  chunks were byte-identical, so they were not re-written. *As Built - Index.md* gained a row
  for the Compare file, re-capture notes on the two others and a refresh paragraph.
  `design-sync.md` gained the capture command and an inventory row, and the section
  command's sha now reads `261c6a46`.
