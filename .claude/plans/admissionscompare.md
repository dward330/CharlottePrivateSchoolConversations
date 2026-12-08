---
name: admissionscompare
title: Put Admissions on Compare — nineteen rows in five groups (key dates for TK/JK, K, 6th and 9th grade; costs to apply; testing; visit, interview and references; priority) for all 13 schools, built to the approved design
status: implemented
phases: 2
created: 2026-12-08
branch: admissionscompare
prs: [575]
---

# Admissions on the Compare tool

## Goal

Give the Admissions topic real Compare rows. Today `/compare/?topic=admissions` shows only one
✓ / N/A research-coverage row. After this plan it shows **nineteen rows in five groups**, built
to the approved design page *Compare Schools - Admissions*, for **all 13 roster schools**.
That includes the two grade-8 schools (Charlotte Preparatory, Trinity Episcopal), because
Admissions joins `COMPARE_K8_TOPICS`.

A parent applying for TK, kindergarten, 6th or 9th grade can see side by side:

- each school's deadlines and decision dates;
- what it costs to apply and to hold a seat;
- which test the child takes;
- whether there is a shadow day, an interview and recommendations;
- who gets priority.

It worked when `/compare/?topic=admissions` opens on 13 columns, five group headings and 19
rows. Every structural cell must read `Starts at grade 9`, `Ends at grade 8` or `No TK`, never
N/A. Every other Compare topic must render unchanged, and `npm run coverage:floor` must still
report Davidson Day at 34/46.

## Context

### The design (step 1 of the UX rule is done)

The approved design is **`project/Compare Schools - Admissions.dc.html`** in the design
project (artifact slug `61c27c59-5840-4642-8db0-3a225d662262`,
<https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Compare-Schools---Admissions>). Its
last publish was 2026-12-08 at design version `1796727258-e8e3`, sha256
`f58710f5393c169e3105a28071f9940bf3acd689ff6a7b220a5dcf3fb58a85de`, byte-verified.

How it reached that version:

- The user asked for the TK, kindergarten and 6th-grade rows.
- They approved it ("ok I love it, go ahead and build the plan now using this design").
- They then asked for hover tooltips: "we need some hover tooltips to understand the cell
  data, research and come up with the best language for that".

Every non-structural cell's tooltip is in the page as the browser's own `title` text,
prefixed "What the school says:". The app draws it as its styled popover instead.

It was hand-built from the Financial Aid Compare capture (13 of 13 selected), so it differs
from what the app will render in three known ways. All three are decided below:

- **No pinned header.** It was dropped from the mock only, because its column widths were
  measured for Financial Aid. The built app keeps it.
- **No Research coverage band.** The mock replaced the whole table body. The built app keeps
  the band; see *Decisions*.
- **Tooltips are native `title` text.** The app renders them with `CellQual` (a styled
  popover with a kicker line). See *Decisions*.

The page shows:

- the Admissions pill on, and "Schools (13 of 13)";
- five group headings: **Key dates · 2027–28 entry**, **What it costs to apply**,
  **Testing**, **Visit, interview and references** and **Priority**;
- 19 text rows, each a value with a gray sub-line, the dashed NOT STATED chip and no leader
  tint;
- three notes under the table: the Not stated / CAIS / ISEE key, and the structural-cell key.

### Every cell value is committed, keyed

**`.claude/plans/admissionscompare-cells.json`** holds every row: `key`, `group`, `label`,
`note`, `needsDivisions` and all 13 `cells`, exactly as the design draws them. A cell is:

- `{v, sub?}`: a value;
- `{gap: 'Not stated', sub?}`: the value `'Not stated'` (already in `GAP_VALUES`, so the
  dashed chip);
- `{na: '…'}`: a **structural** cell. It becomes `null` in `VALUE_METRICS` and renders from
  `needsDivisions` + BRANDS, never as typed text.

Every non-structural cell also has a **`tip`**: its tooltip text, 220 in all.
`tooltipKicker` is the kicker line's English, "What the school says".

The file also keeps the design's group titles and table-note text. **Build from that file,
not from this prose.**

Keys, in order:

| Group (`group`) | Keys |
|---|---|
| `keyDates` | `adm-deadline-tk`, `adm-decision-tk`, `adm-deadline-k`, `adm-decision-k`, `adm-deadline-6`, `adm-decision-6`, `adm-deadline-9`, `adm-decision-9` |
| `applyCosts` | `adm-app-fee`, `adm-testing-fee`, `adm-deposit` |
| `admTesting` | `adm-test-tk`, `adm-test-k`, `adm-test-6`, `adm-test-9` |
| `visitReferences` | `adm-visit-9`, `adm-interview-9`, `adm-recs-9` |
| `priority` | `adm-priority` |

`needsDivisions`:

- the `-tk` rows: `['lower', 'tk']`;
- the `-k` rows: `['lower']`;
- the `-6` rows: `['middle']`;
- the `-9` rows and visit / interview / recommendations: `['upper']`;
- costs and priority: none.

### Where the values come from

- **Eight schools hold Admissions research and a Grade-by-Grade guide:** Charlotte Christian,
  Charlotte Country Day, Charlotte Latin, Charlotte Prep, Covenant Day, Hickory Grove
  Christian, Providence Day and Trinity Episcopal. Their cells restate
  `src/data/admissionsPrograms/<slug>.ts`. That data is backed by
  `source-material/admissions/<slug>/`.
- **Five schools have no Admissions area:** Cannon, Carmel Christian, Charlotte Catholic,
  Davidson Day and Gaston Day. They were researched 2026-12-08 from their own live pages
  (Charlotte Catholic through MACS, the diocese's school system). The records are in
  **`source-material/admissions/_compare/<School> - Admissions - Compare Row Research.md`**.
  Each has a per-row table of cell, source URL and supporting quote, then *Source URLs* and
  *Method*.
- **Why `_compare/`:** the folder's `_` prefix keeps the ingest pipeline from reading it
  (`list_dirs` in `.claude/skills/ingest-source-material/build_docs.py` skips `_`-prefixed
  folders, as it does `_shared/`). Ingesting them under `<school>/` would give those five
  schools an Admissions topic. `SchoolDetail.tsx` (~line 1110) would then render the raw
  research record as prose cards, because they have no `admissionsPrograms` entry.

### How a topic joins Compare: the plumbing exists, with three gaps

Plans `faithcompare`, `k8compare` and `lscompare` built most of it:

- **Admissions is already on Compare.** It is not in `COMPARE_DEFERRED_TOPICS`
  (`src/lib/manifest.ts` ~134), so its pill, home cell and the school-page "Compare on
  Admissions" button already exist. Only the rows are missing.
- **`COMPARE_K8_TOPICS`** (`manifest.ts` ~192) lists faith, summer, after-school and
  financial-aid. Adding `'admissions'` makes `compareSchoolsFor` add the K-8 holders (Prep
  and Trinity both hold Admissions) and gives those two schools the Compare button
  (`SchoolDetail.tsx` ~1369).
- **Rows are `VALUE_METRICS`** in `src/data/metricValues.ts`. The tail today is the 16
  `ls-*` rows. The `metric-values` overlay is keyed by array index, so **append after the
  last `ls-*` row** (memory `metric-values-midarray-insert-shifts-paths`).
- **Tail gates that must learn about the new rows:**
  - `scripts/check_ls_compare_rows.mjs` (~line 132) requires the ls rows to be **last**.
  - `scripts/check_faith_compare_rows.mjs` (~138) allows only learning-support rows after
    faith.
  - `scripts/check_cup_ledger.mjs` (~394) allows only faith and learning-support after
    cup.
  - `scripts/check_travel_compare_rows.mjs` (~187) filters faith and learning-support
    before comparing the tail.
- **`compareOnly: true`** keeps a row out of the school-page stat strip
  (`SchoolDetail.tsx` ~951). Admissions has its own stat band (`AdmissionsStatBand`).
- **Groups:** `ValueMetric.group` (`metricValues.ts` ~138) is a union of the four LS groups.
  `groupLabel()` (`Compare.tsx` ~158) has one literal `t()` per group.
  `compare.groups.*` holds the labels in all ten catalogs. Tooltips are
  `quals[slug] = { kind, text }`, rendered by `src/components/CellQual.tsx` with the kicker
  `` t(`compare.qual.${kind}`) ``. Compare always renders a **Key
  stats** heading first (`Compare.tsx` ~666), and the comment on `group` says the first row
  of a topic must have none.
  - **Gap 1:** the design opens on *Key dates*, with no Key stats heading.
- **Structural cells:** `missingDivisions(slug, needs)` (`manifest.ts` ~210) treats `upper`
  as `hasHighSchool` and **every other division** as `hasLowerGrades === false`.
  `spanNaKey()` (`Compare.tsx` ~266) maps the result to `endsAtGrade8` / `startsAtGrade9`.
  `compare.footnoteDivisions` explains them, and is shown only when such a cell is visible.
  - **Gap 2:** there is no state for "this school has no grade before kindergarten".
    Carmel Christian is K–12 and Trinity Episcopal starts at K. Adding `'tk'` to `Division`
    without a new branch would wrongly read it as `hasLowerGrades === false`.
- **Default selection:** `compareDefaultSlugsFor` (`manifest.ts` ~238) returns the holders
  for `COMPARE_HOLDER_DEFAULT_TOPICS`, otherwise `COMPARE_DEFAULT_SCHOOLS` (six,
  `src/lib/metrics.ts` ~476). `Home.tsx` (~33) and `SchoolDetail.tsx` (~746) branch on
  the holder set.
  - **Gap 3:** "open on all 13" is a new kind of default. Admissions has only 8 holders, so
    holder-default would open on 8.
- **`Home.tsx` ~49–50 moves Admissions to the end** of the "What you can compare" grid,
  because "it is the one topic with no Compare value rows". That reason ends with this plan.
- **`check_tuition_rows.mjs` (~103) mirrors `missingDivisions`** because the manifest cannot
  load under Node. Keep the two identical.

## Decisions

- **Nineteen rows, in the design's order, appended after the last `ls-*` row.** Keys and
  values exactly as in `.claude/plans/admissionscompare-cells.json`. Labels, notes and sub-lines are the design's
  English.
- **Every row:** `topic: 'admissions'`, `compareOnly: true`, `textValues: true`,
  `noLead: true` (no "best" deadline or test), `group` from the file, `needsDivisions` from
  the file where non-empty, `values` for **all 13 roster slugs**, and `subs` where the file
  gives a `sub`. A structural cell is `null` in `values`, with no sub.
- **A gap cell with a sub keeps its sub.** Some gap cells carry one, such as Gaston Day's
  decisions ("decisions sent by mail") and Davidson Day's deposit ("a deposit is required").
  The renderer already draws a sub under a gap value.
- **A tooltip on every non-structural cell** (user, 2026-12-08; 220 cells).
  `quals[slug] = { kind: 'school', text: <the cell's tip> }`. Structural cells keep their
  existing chrome `title`. The house rules, which the drafts already follow and the gate
  checks:
  - at most two sentences, each 30 words or fewer;
  - plain words, with a term a parent may not know explained on first use (CAIS, WPPSI-IV);
  - the school's deciding phrase quoted in curly quotes, char for char;
  - dates and figures copied char for char;
  - no comparison with another school, and no student named;
  - never a word about our own research ("we", "our research", "could not find"). A "Not
    stated" tooltip says what the school's pages do and do not cover;
  - each adds what the cell cannot hold: priority vs firm deadline, what follows it, who is
    paid, refundable or credited, who gives the test, what the next step is.
- **The tooltip kicker is new: `kind: 'school'`, chrome `compare.qual.school` = "What the
  school says".** The existing kinds read "At least", "Published range", "Official list" and
  "Scope note". "Scope note" is jargon for a parent, and every Admissions tooltip restates
  the school's own page, including the Not stated ones. Add `'school'` to `CellQual.kind`.
  Existing rows keep their kinds.
- **Seven cells were corrected after the design approval** (2026-12-08). The tooltip pass
  re-read each source and found them; the cells file already holds the fixed values:
  - Hickory Grove's 6th- and 9th-grade tests → `Entrance test` ("test not named"). Its pages
    describe one test, which also sets high-school placement, not a second placement test.
  - Carmel Christian's fee sub → "$100 off for kindergarten by the early deadline".
  - Gaston Day's and Charlotte Latin's priority → `Not stated`. Gaston's date was a
    current-family re-enrollment deadline. Latin publishes no preference, only an Oct 15,
    2026 sibling application date, which the tooltip names.
  - Charlotte Catholic's priority → "participating Catholics", the MACS term.
  - Charlotte Christian's priority sub → "a JK/K applicant’s older sibling hears Feb 26".
  - Davidson Day's TK test sub → drops the unsupported "at the shadow visit".
- **Open on all 13 schools.** Add a new set `COMPARE_ALL_DEFAULT_TOPICS = new Set(['admissions'])`
  in `manifest.ts`. `compareDefaultSlugsFor` returns `compareSchoolsFor(topic)` slugs for it.
  Add a helper `hasTopicDefault(topic)` (holder set **or** all set), and use it in
  `Home.tsx` `cellSlugs` and `SchoolDetail.tsx` `compareSlugsFor` where they test
  `COMPARE_HOLDER_DEFAULT_TOPICS` today. Do **not** make Admissions holder-default: its 8
  holders would open on 8 columns, and the five researched non-holders would be hidden.
- **"No TK" is derived, never typed.**
  - Add `'tk'` to `Division` in `metricValues.ts`.
  - Add `hasTk?: boolean` to `Brand` in `src/data/brands.ts`, set `false` for
    `carmel-christian` and `trinity-episcopal`. Explain it in the brands comment block beside
    `hasLowerGrades`: false only for a school whose youngest grade is kindergarten.
  - `missingDivisions`: `'tk'` is missing when `hasLowerGrades === false` **or**
    `hasTk === false`. Mirror that in `check_tuition_rows.mjs`.
  - `spanNaKey`: precedence `upper` → `endsAtGrade8`; `lower` / `middle` →
    `startsAtGrade9`; `tk` → `noTk`. So Charlotte Catholic's TK rows read "Starts at grade
    9", because `lower` is missing too.
  - New chrome keys `compare.noTk` ("No TK") and `compare.noTkTip` ("{{school}} has no TK
    or JK grade, so this row does not apply.").
- **Key dates opens the table, with no Key stats heading.** In `Compare.tsx`, render the
  Key stats `group-row` only when `valueMetrics[0].group == null`. The first row's group
  heading then comes from the existing `groupStarts` rule. Every other topic's first row has
  no group, so its markup is byte-identical. Update the doc comment on `ValueMetric.group`.
- **Five new group keys**, extending the union and `groupLabel()`: `keyDates`,
  `applyCosts`, `admTesting`, `visitReferences`, `priority`. `admTesting` is separate from
  LS's `testingEvaluation`, because the labels differ ("Testing" vs "Testing and
  evaluation").
- **The cycle year is data; the heading is chrome.**
  - `compare.groups.keyDates` = "Key dates · {{cycle}} entry". `groupLabel` passes
    `{ cycle: ADMISSIONS_COMPARE_CYCLE }`.
  - Export `ADMISSIONS_COMPARE_CYCLE = '2027–28'` from `metricValues.ts`, beside the rows.
  - Next cycle's roll is one constant plus the cells. The catalogs never change.
- **Table notes.**
  - A topic key, shown only when `activeTopic === 'admissions'` (as `lsKey` is for LS), as
    keys `compare.admKeyGap` and `compare.admKeyTerms`, rendered with `<Trans>`. The text
    is the design's first two notes:
    - Not stated: what the chip means; dates are 2027–28 unless a fee is marked 2026–27; a
      date with no year is printed every year;
    - what CAIS and ISEE are.
  - A separate `compare.footnoteNoTk` ("“No TK” marks a row about the year before
    kindergarten, for a school whose youngest grade is kindergarten. TK or JK is the year
    before kindergarten; Charlotte Latin’s TK is for children who are newly five."), shown
    only when a `noTk` cell is visible.
  - `compare.footnoteDivisions` stays as it is, because other topics use it.
- **Research coverage band stays.** It reads ✓ for the 8 schools with a full guide and N/A
  for the five with Compare cells only. Its label, "Admissions Research Dossier (2026)",
  makes that accurate. Raise it at the English review (*Open questions*).
- **Home grid:** remove the "Admissions last" special case (`Home.tsx` ~41–50 and its
  comment). Admissions takes its `TOPIC_ORDER` place, after the Compare default topic.
  Mention it at the review.
- **Floor:** add `'admissions'` to `FLOOR_EXCLUDED_TOPICS` in `scripts/coverage_floor.mjs`.
  Five schools hold no Admissions area, and Davidson Day (the floor school) has Not stated
  deadlines. Update its K-8 message (~line 174) to list five K-8 topics.
- **A new gate, `check:admrows`** (Step 7). It ties every date and money token in a cell to
  that school's source, so a refreshed guide or a new cycle fails the build until Compare
  follows. It also checks the structural shape, so a 14th school fails until its 19 cells
  exist.
- **Not ingested.** The five `_compare/` records are committed but never ingested. The eight
  guide schools need no new research.

## Approvals needed

**UX gate — GRANTED 2026-12-08.** The user asked for the design, asked for TK, kindergarten
and 6th-grade rows, and approved the result ("ok I love it, go ahead and build the plan now
using this design"). The approval covers:

- the 19 rows and their keys;
- the five group headings;
- Admissions joining `COMPARE_K8_TOPICS` (Prep and Trinity as columns, with the Compare
  button on their Admissions sections);
- opening on all 13 schools;
- the new "No TK" structural state;
- the table notes;
- a tooltip on every non-structural cell, under the new kicker "What the school says"
  (requested 2026-12-08, drafts in the cells file).

Show the user two knock-on changes by name at the English review, since they were not drawn
in the design:

- the Admissions cell moves up in the Home "What you can compare" grid;
- the Research coverage band stays, with five N/A columns.

Deploy is not part of this plan. Merge, then stop.

## Source material

Written during planning (2026-12-08), uncommitted, on branch `admissionscompare`. These are
never ingested (the `_` folder):

- `source-material/admissions/_compare/Cannon - Admissions - Compare Row Research.md`
  (cannonschool.org, read in Chrome: the site answers scripted fetches with 403)
- `source-material/admissions/_compare/Carmel Christian - Admissions - Compare Row Research.md`
  (carmelchristian.org; the 2027–28 Admissions Calendar PDF; the 2026–27 tuition PDF)
- `source-material/admissions/_compare/Charlotte Catholic - Admissions - Compare Row Research.md`
  (MACS Apply Now and charlottecatholic.com admissions, read in Chrome)
- `source-material/admissions/_compare/Davidson Day - Admissions - Compare Row Research.md`
  (davidsonday.org, read in Chrome; no live page prints a deadline, so search snippets
  were treated as leads only)
- `source-material/admissions/_compare/Gaston Day - Admissions - Compare Row Research.md`
  (**gastonday.org**: `gastondayschool.org` now redirects to an unrelated business)

Also written: `.claude/plans/admissionscompare-cells.json` (the keyed cell values and
tooltips). The tooltip pass appended a "## Tooltip sources (2026-12-08)" section to the
Carmel Christian and Gaston Day records for the facts it re-read on their live pages.

Three costs are 2026–27 figures, because no 2027–28 figure is published: Cannon's deposit,
Carmel Christian's deposit and Charlotte Catholic's fee. Their sub-lines say `· 2026–27`.

Charlotte Christian and Covenant Day name a CAIS testing fee paid to the psychologist but
print no amount. Their cell is `Paid to the tester`, never `$300`.

Dates with no year are dates the school prints the same every year: Cannon's Jan 15 / Mar 1,
Gaston Day's Feb 15 and Charlotte Catholic's Mar 15.

## Out of scope

- Any change to the eight Admissions guides or their cards. If a cell disagrees with its
  guide, fix the **cell** to match the guide and report it.
- An Admissions section for the five Compare-only schools.
- Rows for grades other than TK/JK, K, 6 and 9.
- The pre-rendered Compare page and sitemap (`scripts/seo_routes.mjs`).

## Steps

### Phase 1 — English

1. **Check the design and the branch.** Call `list_files` on artifact
   `61c27c59-5840-4642-8db0-3a225d662262`. If it fails, stop and ask the user to reconnect
   the Claude artifacts connector. Confirm `project/Compare Schools - Admissions.dc.html` is
   listed. If its sha256 differs from the one in *Context*, the user edited it: read it and
   build to the edit, updating the cells file to match. The planning branch is
   `admissionscompare` (it holds the uncommitted research). Rebase it on a freshly pulled
   `main` (`git checkout main && git pull && git checkout admissionscompare && git rebase
   main`), or create it from `main` and carry the uncommitted files over.

2. **Divisions: add `'tk'` and the "No TK" state.**
   - `src/data/metricValues.ts`: `Division = 'lower' | 'middle' | 'upper' | 'tk'`, with a doc
     line saying what `tk` means.
   - `src/data/brands.ts`: `hasTk?: boolean` on `Brand`, documented beside `hasLowerGrades`.
     Set `hasTk: false` on `carmel-christian` and `trinity-episcopal`.
   - `src/lib/manifest.ts` `missingDivisions`: an explicit `tk` branch
     (`BRANDS[slug]?.hasLowerGrades === false || BRANDS[slug]?.hasTk === false`). Update its
     doc comment.
   - `scripts/check_tuition_rows.mjs` (~103): mirror it identically.
   - `src/pages/Compare.tsx` `spanNaKey`: return type gains `'noTk'`, with the precedence
     upper → lower/middle → tk.
   - The JSX at ~838 already reads `` t(`compare.${spanNa}`) `` and `…Tip`. Make sure
     `check:chrome` still sees every key through the template: the two existing keys are
     found that way today, so check how and do the same for `noTk`.
   - `src/locales/en.json`: add `compare.noTk` and `compare.noTkTip` (**English only**).

3. **Group headings.**
   - `metricValues.ts`: extend the `group` union with `keyDates`, `applyCosts`,
     `admTesting`, `visitReferences` and `priority`. Rewrite its doc comment: a topic whose
     first row has a group opens on that group instead of Key stats.
   - Export `ADMISSIONS_COMPARE_CYCLE = '2027–28'`.
   - `Compare.tsx` `groupLabel`: five literal cases. `keyDates` calls
     `t('compare.groups.keyDates', { cycle: ADMISSIONS_COMPARE_CYCLE })`.
   - Render the Key stats `group-row` (~666) only when `valueMetrics[0]?.group == null`.
   - `en.json` `compare.groups`:
     - `keyDates`: "Key dates · {{cycle}} entry"
     - `applyCosts`: "What it costs to apply"
     - `admTesting`: "Testing"
     - `visitReferences`: "Visit, interview and references"
     - `priority`: "Priority"
   - If the extractor would classify `…group` on the new rows, confirm it is skipped as an
     enum (it is for the LS rows; `scripts/i18n_fields.mjs`).

4. **Append the nineteen rows** after the last `ls-*` row in `VALUE_METRICS`.
   - Open the block with a comment: Admissions rows, plan `admissionscompare`, approved
     2026-12-08. Cells restate `src/data/admissionsPrograms/<slug>.ts` for the eight guide
     schools and `source-material/admissions/_compare/` for the other five, held to them by
     `check:admrows`. A null cell is structural, from `needsDivisions` + BRANDS. Roll the
     cycle with `ADMISSIONS_COMPARE_CYCLE`.
   - Generate the literal entries from `.claude/plans/admissionscompare-cells.json` with a
     throwaway scratchpad script, then **paste the generated TypeScript**. The repo keeps no
     generator. Map `{na}` → `null`, `{gap}` → `'Not stated'`, `{v}` → the value, `sub` →
     `subs[slug]`, `tip` → `quals[slug] = { kind: 'school', text: tip }`.
   - `CellQual.kind` (`metricValues.ts` ~28) gains `'school'`. `en.json` `compare.qual.school`
     = "What the school says" (**English only**). `CellQual.tsx` reads
     `` t(`compare.qual.${qual.kind}`) ``; confirm `check:chrome` sees the new key the way
     it sees the other four.
   - Typographic apostrophes as in the file (`School’s own test`).
   - The plain-language hook runs on each edit. If it flags a note or sub-line, shorten it
     and record the change in *Implementation notes*.

5. **Update the tail gates.**
   - `check_ls_compare_rows.mjs` (~132): the ls rows are no longer last. Assert that every
     row after them has `topic === 'admissions'`.
   - `check_faith_compare_rows.mjs` (~138), `check_cup_ledger.mjs` (~394) and
     `check_travel_compare_rows.mjs` (~187): also allow or filter `admissions`.
   - Update each header comment.

6. **Default selection, K-8 topic, Home grid and table notes.**
   - `manifest.ts`:
     - add `'admissions'` to `COMPARE_K8_TOPICS`, extending its comment: the rows mean the
       same thing for a K-8 school, and 9th-grade rows read "Ends at grade 8";
     - add `COMPARE_ALL_DEFAULT_TOPICS`;
     - add `hasTopicDefault()`;
     - `compareDefaultSlugsFor` returns `compareSchoolsFor(topic).map((s) => s.slug)` for
       the all-default set.
   - `Home.tsx` ~33 and `SchoolDetail.tsx` ~746: use `hasTopicDefault(t)` where they test
     the holder set. Leave `Compare.tsx` ~474's `noHolder` logic as is (holder set only).
   - `Home.tsx` ~41–50: remove the Admissions-last special case and its comment.
   - `scripts/audit_scope.mjs` ~600: the mirror comment. Admissions already gets every roster
     slug in `?schools=`, so no code change; say so in the comment.
   - `Compare.tsx`, after the `lsKey` note:
     - `{cols.length > 0 && activeTopic === 'admissions' && <p className="table-note">…</p>}`
       rendering `compare.admKeyGap` (with `<gap>` → `mark-gap` and `<b>`) and
       `compare.admKeyTerms`;
     - and a `noTk` footnote shown when any visible cell's `spanNaKey` is `noTk`.
   - `en.json`: `admKeyGap`, `admKeyTerms` and `footnoteNoTk`, worded from
     `tableNotes_design` in the cells file.

7. **Add the gate `scripts/check_admissions_compare_rows.mjs`**, script `check:admrows`,
   chained into `build` right after `check:lsrows`. Model it on `check_ls_compare_rows.mjs`.
   Import `VALUE_METRICS` and `BRANDS` (both load under Node), and read `src/data/schools.json`
   for the roster. Assert:
   - **Order and shape:**
     - the admissions rows are exactly the 19 `KEYS`, in order, contiguous and **last**;
     - each is `compareOnly`, `textValues` and `noLead`, with the expected `group` (contiguous
       runs, in the order above) and `needsDivisions`.
   - **Columns:**
     - `values` keys equal the roster slugs, so a 14th school fails until its cells exist;
     - a cell is `null` **iff** the mirrored `missingDivisions(slug, needs)` is non-empty;
     - no `subs` and no `quals` on a null cell;
     - every non-null cell has `quals[slug]` with `kind: 'school'`.
   - **Tooltip style:** at most two sentences, each ≤ 30 words (split on `. ` outside a
     `p.m.` / `a.m.`), with no `/\b(our research|we could|could not find|unclear)\b/i`.
   - **Source tie:** for each non-null cell, every date token in value + sub + tooltip,
     plus every money token, must occur in that school's source text.
     - Date tokens: `/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2}(, \d{4})?/`.
     - Money tokens: `/\$[\d,]+/` and `/\d+% of tuition/`.
     - Source: `src/data/admissionsPrograms/<slug>.ts` for the eight guide schools (the slugs
       with a file there); `source-material/admissions/_compare/<School> - …md` for the
       others (map slug → file name in the gate).
     - Match on normalized forms where the source spells a month out (`March 1` vs `Mar 1`).
       Normalize both sides to the three-letter month before comparing, and say so in the
       header.
   - **Cycle:** every four-digit-year date token's year is ≤ the second year of
     `ADMISSIONS_COMPARE_CYCLE` + 1 (catches a stale cycle typo).
   - Prove it with two negative tests, each reverted with `git diff` clean:
     - change one guide date (e.g. Providence Day's `Jan 15, 2027` in its guide) and confirm
       the finding names that school and row;
     - set Trinity's `adm-deadline-tk` to a string and confirm the structural rule fires.

8. **Keep the rows out of the floor.** `scripts/coverage_floor.mjs` ~64: add `'admissions'`
   to `FLOOR_EXCLUDED_TOPICS`, with a comment (five of 13 hold no Admissions area). Update
   the K-8 message at ~174. Run `npm run coverage:floor` and confirm Davidson Day is still
   34/46.

9. **Register the dependency.** `scripts/data_dependents.json`: an `admissions` entry (the
   shape of the `learning-support` one).
   - Triggers: `src/data/admissionsPrograms/**` and `source-material/admissions/**`.
   - Under review: the 19 `adm-*` rows.
   - Command: `npm run check:admrows`.

10. **Documents.**
    - `scripts/gen_data_schema.mjs`:
      - the Compare-topic prose (~244, ~909, ~1312, ~1343): Admissions is on Compare with 19
        rows, opens on all 13, and is a `COMPARE_K8_TOPICS` topic (now five);
      - §7 (K-8 shape): a K-8 school owes its Admissions cells;
      - then `npm run schema` and read the generated Admissions Compare table.
    - `src/lib/metrics.ts` ~430–440: the comment that says Admissions has no Compare value
      rows. Keep `COMPARE_DEFAULT_TOPIC` as College Support.
    - `.claude/plans/admissions.md`: a one-line note under its Compare deferral that plan
      `admissionscompare` lifted it (2026-12-08).
    - `CLAUDE.md`: in the `/add-school` paragraph, "the four `COMPARE_K8_TOPICS`" → five
      (adding Admissions), and add Admissions' rows beside the Faith and Learning Support
      floor exclusions.
    - `.claude/skills/add-school/SKILL.md` (~74, ~113, ~354, ~600): five K-8 topics. A new
      school owes its 19 Admissions cells, from its own pages, recorded in `_compare/` when
      it has no Admissions area (`check:admrows` fails the build until they exist).
    - `.claude/SKILLS.md`: the `add-school` entry, in this PR.
    - **Skills Guide artifact (HARD rule):** edit `.claude/docs/skills-guide.html` for the
      same change, republish it to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>
      (procedure: `SKILLS.md` → *Maintaining this index*), and commit the source.

11. **Verify, commit, push, open the PR.**
    - Run the Phase 1 verification. `/implement` then runs its adversarial review.
    - Commit with explicit paths. Include the five `_compare/` records, the cells file and
      this plan.
    - Open the PR with `--body-file`, and set the INDEX row to **English shipped**.

**→ STOP. `/implement` ends its turn here and waits for the user's review** of the English
group headings, labels, notes, cells, the "No TK" chip, the table notes, the Home grid order
and the coverage band.

### Phase 2 — Every other locale

Only after that confirmation. Two layers:

- **Chrome:** `compare.groups.{keyDates,applyCosts,admTesting,visitReferences,priority}`,
  `compare.qual.school`, `compare.noTk`, `compare.noTkTip`, `compare.admKeyGap`, `compare.admKeyTerms` and
  `compare.footnoteNoTk`. They go in every catalog in `TRANSLATED` (`src/lib/i18n.ts`)
  other than `en`. Keep the `{{cycle}}`, `{{school}}`, `<b>` and `<gap>` placeholders
  intact.
- **Research prose:** the new `metric-values` units (labels, notes, values, sub-lines and the
  220 tooltips, about 300 units per locale), in
  every locale in `PROSE_TRANSLATED` (es, bn, ht, te, fr, fa, it, hi, ar). For the mechanism
  see `.claude/docs/prose-translation-architecture.md`; precedent: `lscompare` Phase 2.

1. **Chrome.** Add the keys to each non-English catalog. Reuse each catalog's existing word
   for "Not stated", and the `endsAtGrade8` / `startsAtGrade9` pattern for `noTk`.
2. **Splice `metric-values`** per locale:
   `node scripts/i18n_splice_work.mjs --lang <l> --topic metric-values`. The rows are
   appended, so every existing unit is kept and only new ones are added.
3. **Translate the new units,** one agent per locale in its own private directory (memory
   `parallel-locale-agents-collide`). Each brief carries:
   - **Dates translate; their digits do not** (`check:dates`; the "Dates and session labels"
     section of `src/data/overlays/NOTES.md`). `Jan 15, 2027` → es `15 de enero de 2027`.
     A yearless date stays yearless.
   - **Figures are copied char-for-char:** `$95`, `$2,500`, `10% of tuition`, `K–4`,
     `2026–27`. Money localizes at render; never re-type it.
   - **Names stay as printed:** `ISEE`, `SSAT`, `PSAT`, `SAT`, `ACT`, `PACT`, `WPPSI`,
     `WPPSI-IV`, `Gesell`, `CAIS`, `MACS`, `EEC`, `TK`, `JK`, `Visit Day`,
     `Kindergarten Experience`.
   - `Not stated` matches the faith and LS Compare cells in that locale.
   - No student is named, and no fee amount is invented.
   - Tooltips keep the school's quoted phrase in quotes: translate it, but mark it as the
     school's words (precedent: the faith and LS tooltips in each locale's `metric-values`
     work file). Keep them at two sentences or fewer.
4. **Build the overlays** (`node scripts/i18n_build_overlay.mjs` per locale for
   `metric-values`) and run the Phase 2 verification.
5. **Re-capture the design from the built app** (`design:capture` → `publish_files` →
   `design:verify`, per `.claude/docs/design-sync.md`):
   - `Compare Schools - Admissions.dc.html`: replace the hand-made page with a capture of
     `/compare/?topic=admissions&schools=<all 13 slugs>`;
   - `Home.dc.html`: the grid order moved;
   - `app-css/` chunks if the built CSS moved.

   Add the capture command to `design-sync.md`, and a row to `project/As Built - Index.md`.
6. **Commit, push, merge.**
   - `gh pr merge --squash --delete-branch`, then `git checkout main && git pull`.
   - Set the INDEX row to **Implemented** with the PR link, and add `## Implementation notes`
     here.
   - Stop: "merged — ready to deploy whenever you want it". **Do not deploy.**

## Files touched

| File | Change |
|---|---|
| `src/data/metricValues.ts` | `Division` + `'tk'`; `CellQual.kind` + `'school'`; 5 group ids; `ADMISSIONS_COMPARE_CYCLE`; 19 appended rows |
| `src/data/brands.ts` | `hasTk` field; false for Carmel Christian and Trinity Episcopal |
| `src/lib/manifest.ts` | `tk` in `missingDivisions`; admissions in `COMPARE_K8_TOPICS`; `COMPARE_ALL_DEFAULT_TOPICS`, `hasTopicDefault`, `compareDefaultSlugsFor` |
| `src/pages/Compare.tsx` | `spanNaKey` noTk; `groupLabel` 5 cases; Key stats heading conditional; admissions key note; noTk footnote |
| `src/pages/Home.tsx` | `hasTopicDefault`; drop Admissions-last |
| `src/pages/SchoolDetail.tsx` | `hasTopicDefault` in `compareSlugsFor` |
| `src/lib/metrics.ts` | comment only |
| `src/locales/en.json` (Phase 1), the other 9 catalogs (Phase 2) | `compare.groups.*` ×5, `compare.qual.school`, `noTk`, `noTkTip`, `admKeyGap`, `admKeyTerms`, `footnoteNoTk` |
| `scripts/check_admissions_compare_rows.mjs` | new gate |
| `package.json` | `check:admrows`, chained into `build` |
| `scripts/check_ls_compare_rows.mjs`, `check_faith_compare_rows.mjs`, `check_cup_ledger.mjs`, `check_travel_compare_rows.mjs` | tail assertions |
| `scripts/check_tuition_rows.mjs` | `missingDivisions` mirror |
| `scripts/coverage_floor.mjs` | `FLOOR_EXCLUDED_TOPICS` + message |
| `scripts/audit_scope.mjs` | comment |
| `scripts/data_dependents.json` | `admissions` entry |
| `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | prose + regenerate |
| `CLAUDE.md`, `.claude/skills/add-school/SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` | five K-8 topics; Admissions cells owed |
| `.claude/plans/admissions.md` | deferral lifted note |
| `source-material/admissions/_compare/*.md` (5) | new research records |
| `.claude/plans/admissionscompare-cells.json` | keyed cell values |
| `src/data/overlays/*/metric-values*` + work files (Phase 2) | new units ×9 locales |
| design project: `Compare Schools - Admissions.dc.html`, `Home.dc.html` (Phase 2) | re-capture |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`: clean (memory `trust-tsc-b-not-tsc-noemit`).
- [ ] `npm run check:admrows`: passes; both negative tests fire with the right message and
      revert clean.
- [ ] `npm run check:lsrows && npm run check:faithrows && npm run check:cup && npm run
      check:travelrows && npm run check:tuition`: pass.
- [ ] `npm run check:chrome`: `noTk`, the five group keys and the three notes are seen. The
      9 other catalogs are reported as awaiting translation (exit 0).
- [ ] `npm run coverage:floor`: Davidson Day still **34/46**; admissions rows are listed as
      not counted.
- [ ] `npm run schema && npm run check:schema`: clean; the Admissions Compare table shows
      19 rows.
- [ ] `npm run build`: succeeds (it chains every gate).
- [ ] `npm run build && npx vite preview`, then in a real browser:
  - `/compare/?topic=admissions` opens on **13 columns**;
  - the first heading is **Key dates · 2027–28 entry** (no Key stats);
  - five group headings and 19 rows;
  - "Starts at grade 9" on Charlotte Catholic's TK, K and 6th-grade rows;
  - "Ends at grade 8" on Prep's and Trinity's 9th-grade, visit, interview and
    recommendations rows. Both schools have 6th grade, so their 6th-grade rows hold values;
  - **"No TK"** on Carmel Christian's and Trinity's three TK rows;
  - the dashed chip on every `Not stated`;
  - no tinted cell;
  - the admissions key, and the No TK footnote under the table;
  - hover or tap five cells (one gap, one date, one fee, one test, one priority): each tip
    opens with the kicker "What the school says" and the text from the cells file;
  - no tip on a structural cell beyond its chrome `title`.
  - Compare every cell against the design page side by side.
- [ ] Faith, Learning Support, Financial Aid and Summer Compare: unchanged (Key stats heading
      still first; same columns).
- [ ] Home "What you can compare": Admissions now in reading order, and its cell opens 13
      columns. A Prep or Trinity Admissions section now shows the Compare button, which
      opens 13 columns.
- [ ] `npm run audit:mobile` and `npm run audit:daterender`: scoped default. This plan
      changes render code (`Compare.tsx`), so run `-- --all` for `audit:mobile` (memory
      `browser-audit-scope-judgment`). Log to a file; never pipe through `tail`.
- [ ] Prerendered `/compare/` still passes `npm run check:seo`.

### Phase 2 — Locales

- [ ] `npm run check:chrome`: no key missing in any catalog.
- [ ] `npm run check:runtime && npm run check:live`: every new stamp resolves.
- [ ] `npm run check:dates`: no English date left in a translation.
- [ ] `npm run check:sepdrift -- --lang <l>` and `npm run check:digits` per locale: no
      re-typed figure.
- [ ] `npm run check:money && npm run check:moneytext`.
- [ ] `npm run audit:daterender` and `npm run audit:moneyrender` (scoped; they include
      Compare admissions).
- [ ] Browser spot-check in **es and hi** (memory `spot-check-languages-es-hi`): headings,
      chips, the cycle interpolation, `No TK`, `$2,500` localized, dates translated with
      digits intact. Also fa for RTL: date ranges and `$` figures.
- [ ] Design re-capture: `design:verify` prints ✓ for every published file.

## Risks

| Risk | Mitigation |
|---|---|
| Next cycle (2028–29) leaves every date stale | `ADMISSIONS_COMPARE_CYCLE` plus the cells; `check:admrows` ties each date to its guide, so refreshing a guide fails the build until Compare follows; `data_dependents` names the rows |
| A "No TK" `Division` breaks `missingDivisions` for existing rows | an explicit `tk` branch; tuition rows never use `tk`; `check:tuition` mirror updated |
| Dropping the Key stats heading changes other topics | only when the first row has a group; verify Faith, LS, Financial Aid and Summer by eye |
| A gate source match on spelled-out months false-fails | normalize months on both sides; negative tests prove it still fires |
| Research coverage N/A beside filled cells confuses | label already says "Research Dossier"; raised at the English review |
| A five-school `_compare/` folder gets ingested by a later pass | the `_` prefix is skipped by `list_dirs`; the gate's header names the folder |

## Open questions

- **Research coverage band on Admissions:** keep it (five N/A), or hide the band for this
  topic? **Default:** keep it, and ask at the English review.
- **A cell that disagrees with its guide at build time** (a guide refreshed since
  2026-12-08). **Default:** the guide wins; update the cell and the cells file, and record it
  in *Implementation notes*.

## Implementation notes

### Phase 1 (2026-12-08)

Built as planned, to the design at version `1796727258-e8e3` (sha256 matched, so no edits to
absorb). Every source was fetched 2026-12-08, so no re-verification was due. Deviations and
additions:

- **Hickory Grove `adm-decision-6` tooltip reworded.** The plain-language hook read the
  approved draft at grade 12.3. It now reads "The decision is sent in writing after testing and
  the family interview. It weighs grades, recommendation letters, behavior and tests, and a
  suspension, expulsion or failed course means automatic denial." The meaning is unchanged.
  The automatic-denial rule is on the school's shared process footer, so it applies at 6th
  grade too. The cells file carries the same text, so it now differs from the design for this
  one tooltip.
- **`check:admrows` asks for cells only from schools Compare can show** (review pass 1 #5).
  That is every school with a high school, plus a K-8 school that holds the Admissions area,
  mirroring `compareSchoolsFor`. This replaces step 7's "values keys equal the roster slugs".
  A K-8 school with no Admissions area is never a column, so it owes no cells. Today all 13
  schools are in scope. CLAUDE.md, the add-school skill, SKILLS.md, the Skills Guide and
  DATA-SCHEMA say the same.
- **The gate also normalizes numeric dates** (`2/2/2027` → `Feb 2, 2027`), because the Carmel
  Christian record quotes the school's own calendar in that form. Tokens match whole: no digit
  on either side, and an amount may not run on past `,<digit>` or `.<digit>`.
- **Four negative tests, all reverted clean:**
  - Providence Day's guide date `Jan 15, 2027` changed → findings on `adm-deadline-6` and `-9`;
  - Trinity's `adm-deadline-tk` typed → the structural rule fires;
  - Cannon's `Jan 15` cut to `Jan 1` → caught;
  - Providence Day's `$2,500` cut to `$2` → caught.
- **`check:tuition` skips the admissions rows** in its "only the six tuition rows carry
  `needsDivisions`" rule; `check:admrows` owns their lists.
- **`compare.footnoteDivisions` shows only for an "Ends at grade 8" or "Starts at grade 9" cell**,
  and `compare.footnoteNoTk` only for "No TK". Without that, a No TK cell alone would show the
  divisions note too. Every other topic renders as before.
- **`compare.admKeyGap` interpolates `{{cycle}}` and `{{prior}}`**, derived from
  `ADMISSIONS_COMPARE_CYCLE` in `Compare.tsx`, so the next cycle needs no catalog edit.
- **`data_dependents.json`:** the new `admissions` entry needs an `auto` list
  (`notify_dependents.mjs` crashes without one). The existing `learning-support` entry has the
  same gap, which crashes the tool whenever a Learning Support file changes. That was there
  before this plan and is not fixed here.
- **`check:chrome` cannot confirm the new keys.** It audits skip-field promises, not new
  catalog keys, so the plan's expected "awaiting translation" report does not exist. The keys
  were checked in the browser instead.
- **Davidson Day's Financial Aid card now prices the application fee at `$100`** (review pass
  1 #1), from the same live Admission Process page as the Compare cell. The card title reads
  "only 6 priced". Both strings were already translated, so their translations were carried
  over in all nine locales with only the figure changed, through `i18n_splice_work.mjs` and
  `i18n_build_overlay.mjs`. Without that, `check:live` failed the build. Phase 2 has nothing
  left to do for `financial-aid-report`.
- **Charlotte Catholic's `Mar 15` sub-line now reads "by email, 2027 priority round"** (review
  pass 1 #6). The school prints no year, but the date sits inside the 2027 round, so it is not
  one of the dates the key note calls printed every year. *Source material* above lists it
  among those dates, which is no longer how it renders. The record's Method says why.
- **Other cell edits from review pass 1:**
  - the Application fee note is now "Paid when you apply." (not every school says the fee is
    not refunded);
  - Charlotte Christian's priority sub drops "older";
  - Country Day's visit tooltip drops the Nov 5, 2026 open house, which has passed.

  The cells file matches `metricValues.ts` throughout.

Verification:
- `tsc -b`, `npm run build` (every gate, `check:admrows` included) and `check:schema` pass.
- `coverage:floor` still gives Davidson Day 34/46, with 55 rows not counted.
- Real Chrome (headless), checked on `/compare/?topic=admissions`:
  - it opens on 13 columns, under the five group headings, with no Key stats heading;
  - all 247 cells match the cells file, including 6 No TK, 9 Starts at grade 9 and 12 Ends at grade 8;
  - every gap shows the dashed chip, and no cell is tinted;
  - the three notes render;
  - five tooltips open on "What the school says" with the cells-file text.
- Faith, Learning Support, Financial Aid, Summer and College Support still open on Key stats.
- Home lists Admissions second, and its cell opens on 13 schools. So do the Prep and Trinity
  Compare buttons.
- `audit:mobile -- --all` is clean. `audit:daterender` (full sweep, render code changed)
  reports 158 English dates per locale, all on the Admissions Compare page: the untranslated
  new rows, which Phase 2 covers.

### Adversarial review 2026-12-08

- **Pass 1** (commit reviewed `281cb2ef`): 11 found, 11 confirmed, 0 rejected, 11 fixed, 0
  declined.
  - #1 Davidson Day fee unpriced on its Financial Aid card: fixed.
  - #2 "Not refunded" row note: fixed.
  - #3 gate substring match: fixed.
  - #4 four K-8 topics in two skills and a comment: fixed.
  - #5 owed cells for a K-8 school with no area: fixed.
  - #6 Catholic yearless date: fixed.
  - #7 "older sibling": fixed.
  - #8 Hickory Grove tooltip unrecorded: fixed here (pass 2 #1 found the note missing at first).
  - #9 Davidson Day record phrase: fixed.
  - #10 past Country Day open house: fixed.
  - #11 Compare.tsx comment: fixed.
- **Pass 2** (fix diff `281cb2ef..8dd08672`): 7 found, 7 confirmed, 0 rejected, 7 fixed, 0
  declined.
  - #1 Implementation notes missing: fixed (this section).
  - #2 gate column rule not recorded: fixed (above).
  - #3 gate message wording: fixed.
  - #4 cut-short amounts: fixed.
  - #5 schema full stop: fixed.
  - #6 `i18n_fields.mjs` comment: fixed.
  - #7 Catholic Method line: fixed.
- **Pass 3** (fix diff `8dd08672..273f7a84`): 0 found. The review ends here; nothing is
  "fixed, not re-reviewed" and nothing is open.
- **Not opened yet: the PR.** Step 11 asks for it at the end of Phase 1, but `/implement`
  keeps both phases on one branch and opens the PR after Phase 2, so the branch waits unmerged.

### Phase 2 (2026-12-08)

The user approved the English and asked for Phase 2 only. Built as planned, with these notes:

- **Splice:** 1303 kept, 385 added, 0 dropped in each of the nine locales. No other topic
  gained a unit. Every kept unit's `t` is identical to `HEAD` by stamp.
- **Translation:** nine agents, each in its own scratch folder, keyed by stamp and merged
  centrally. `Not stated` reuses each locale's existing faith/LS wording, and `<gap>` in
  `compare.admKeyGap` holds the same text. `noTk` follows each catalog's
  `endsAtGrade8` pattern (es `Sin TK`, fr `Pas de TK`, hi `TK नहीं`, ar `لا يوجد TK`).
- **One central correction.** The Phase 2 brief listed `JK–Grade 1` as a figure to copy
  as-is, so `JK–Grade 4` / `JK–Grade 1` stayed English in bn, te, fa, hi and ar. te also
  kept `(Grades 2–4)`, `Grade 5`, `Grades 1–8` and similar. All of them now use each
  locale's own grade word, as es (`JK–grado 1`) and the other Latin locales already did.
  The first pass of that fix also rewrote 21 older, reviewed te units (the tuition-band
  labels). It was caught by a stamp diff against `HEAD`, and all 21 were restored
  unchanged.
- **RTL (found in the browser, not by any check):**
  - The `{{cycle}}` heading (`2027–28`) read `28–2027` in fa and ar, and so did the
    `{{cycle}}` / `{{prior}}` values in the key note. `Compare.tsx` now passes both through
    `isolateFigures()`, which is a no-op outside RTL.
  - The literal `2–12` in fa/ar `admKeyTerms` read reversed. It is now wrapped in
    U+2066…U+2069, the catalogs' existing precedent.
  - Both read right in a headless-Chrome screenshot after the fix.
- **Checks:**
  - All pass: `check:runtime`, `check:live`, `check:chrome`, `check:dates` (0 across 9
    locales), `check:bidi`, `check:money` and `check:moneytext`.
  - `check_figures.py --topic metric-values` and `check:sepdrift` pass for all nine
    locales. `check:digits` reports 3,483 units compared and 0 to review.
  - `i18n:leaks` shows nothing new; its one `metric-values` line per locale is the older
    `Ivy Plus` keep.
  - `check:work` reports "1303 → 1688" on all nine. That is expected after a splice, and
    its real concern was checked by stamp as above.
  - A script-identity scan of the 385 new units found no wrong-language prose. The bn hits
    were dandas; the Latin-only units are figures and test or program names.
  - `npx tsc -b` and `npm run build` pass.
  - `audit:daterender` (all nine locales) and `audit:moneyrender` (es, fr) took the full
    sweep on their own, visited `/compare/ admissions` and were clean.
- **Browser (headless Chrome, 1280 px):** `/compare/?topic=admissions` in en, es, hi, fa
  and ar. Each shows 19 rows under the five translated group headings, with no English chip,
  heading or month left. es and ar show no `$<digit>`. In fa, the fee cells, `2026–27`
  sub-lines and dashed chips read right.
- **Design re-capture at `67712037`:**
  - Written with `publish_files` and verified byte for byte by `design:verify`:
    - *Compare Schools - Admissions* (77,850 bytes, all nineteen rows, nothing folded,
      replacing the hand-made 113.6 KB design);
    - *Home* (Admissions second in the grid).
  - The `app-css/` chunks were byte-identical and were not re-written.
  - *As Built - Index.md* gained the row and a refresh paragraph.
  - `design-sync.md` gained the capture command and an inventory row.

### After merge (2026-12-08): the default selection

The user asked that Admissions on Compare open on the same default as College Support. So
`COMPARE_ALL_DEFAULT_TOPICS` is gone, and Admissions now opens on `COMPARE_DEFAULT_SCHOOLS`
(the six) on Compare, Home and each school page's Compare button. The picker still offers all
13 schools. `Home.dc.html` was re-captured at `c946a0ce` and verified. The *Compare Schools -
Admissions* capture still shows all 13 selected, which is a valid view of the page.
