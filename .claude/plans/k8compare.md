---
name: k8compare
title: Trinity Episcopal and Charlotte Prep join Compare on Summer Programs, After School and Financial Aid & Tuition, and a tuition row a school's grades cannot have says so
status: implemented
phases: 2
created: 2026-12-06
branch: feat/k8compare
prs: [564]
---

# Trinity Episcopal and Charlotte Prep join Compare on Summer Programs, After School and Financial Aid & Tuition

## Goal

The two K–8 schools, Trinity Episcopal and Charlotte Prep, become pickable Compare columns on
three topics where every row means the same thing for a school that ends at grade 8:
**Summer Programs**, **After School** and **Financial Aid & Tuition**. A family choosing a
K–8 school can then set Trinity or Prep beside Latin's or Country Day's lower and middle
school on camps, after-school care and tuition. On Financial Aid, the four rows that need a
high school (Upper School tuition and the three "through grade 12" runs) show a new
**"Ends at grade 8"** cell for a K–8 school. The same mechanism fixes **Charlotte Catholic**,
a 9–12 school: its four tuition rows that need a Lower or Middle School (Lower School
tuition, Middle School tuition, Pre-K–12 and Middle School–12) show **"Starts at grade 9"**
instead of N/A (user, 2026-12-06: "you can add the charlotte catholic fix here too"). Both
cells must look different from the dashed NOT STATED chip and from N/A, so neither reads as a
figure the school is withholding or one we have not researched. Done when both K–8 schools
appear in the picker on these three topics (and on Faith & Spiritual Life, as today) and on
no other topic, with every cell filled from their existing research, and no tuition cell on
Compare says N/A because of the grades a school teaches.

## Context

**User decision, 2026-12-06.** Asked whether to add Trinity and Prep to Compare "for some
topics where they do have a lot of data," the user accepted the recommendation of these three
topics and **one plan for all three** (not Summer + After School first). This is an
**approved UX change**, so the design-project rule applies (Phase 1 step 1 and the re-capture
step).

**How K–8 schools are kept off Compare today** (`src/lib/manifest.ts`):
- `hasHighSchool(slug)` reads `BRANDS[slug].hasHighSchool` (`false` only for
  `trinity-episcopal` and `charlotte-prep`, `src/data/brands.ts`).
- `comparableSchools` = every school with a high school.
- `COMPARE_HOLDER_DEFAULT_TOPICS = new Set(['faith-spiritual-life'])` (line ~164) does **two
  jobs at once**: through `compareSchoolsFor(topic)` it adds K–8 *holders* to the picker, and
  through `compareDefaultSlugsFor(topic)` it makes the default selection *the holders*
  instead of `COMPARE_DEFAULT_SCHOOLS` (`src/lib/metrics.ts:476`, six schools).
- **Do not just add the three topics to that set.** Every roster school holds Summer, After
  School and Financial Aid, so the default selection would grow from 6 columns to all 13.
  The two jobs have to be split (step 2).

**Consumers of the set:** `src/pages/Compare.tsx` (`pickable`, `topicDefault`, `setTopic`'s
`noHolder`), `src/pages/Home.tsx:33` (cell links), `src/pages/SchoolDetail.tsx:732–740`
(`comparable`, `compareSlugs`, `compareSlugsFor`) and `:1356` (the per-topic "Compare on …"
button), `scripts/audit_scope.mjs:597` (a mirror, `HOLDER_DEFAULT_COMPARE`, used only to drop
`?schools=` for holder-default topics), `scripts/gen_data_schema.mjs` (lines ~241, ~884,
~1272–1292: prose about the "one widening").

**How a cell renders** (`src/pages/Compare.tsx` ~lines 680–775): a non-null value renders
`mark-val` (or the dashed `mark-gap` chip when `isGapCell()`, values in `GAP_VALUES` =
`'Not stated' | 'None published'`, `src/data/metricValues.ts:3622`), and `null`/missing renders
`<span className="mark-na">` with `t('compare.na')` = "N/A", titled "Not available". The
footnote (`compare.footnote` / `compare.footnoteRest`) explains N/A as "not in our research
yet." **That is why an empty Upper School cell for Trinity would be wrong:** N/A tells a
parent we have not looked yet. **Charlotte Catholic has the same problem today**: it is a 9–12
school with no Lower or Middle School, so it is `null` (N/A) on `tuition-lower`,
`tuition-middle`, `run-prek12` and `run-ms12` (`check:tuition` asserts exactly those four
nulls). Its other null cells are a different case and stay N/A: `pct-aid`, `aid-awarded`
and `avg-award` are figures it does not publish; `latest-pickup`, `aftercare-cost` and
`summer-care-span` are null because it holds no After School research and runs no camp care;
and the six travel rows are null because it has no Global Exposure area. None of those is about
its grade span.

**School-page stat tiles come from the same rows.** `SchoolDetail.tsx:938` renders every row
of a topic that is not `compareOnly` and has a non-null value for the school. Rows with tiles
on these topics: `latest-pickup`, `aftercare-cost`, `summer-weeks`, `summer-camps`,
`summer-ages`, `summer-care-span`, `tuition-upper`, `pct-aid`, `aid-awarded`, `avg-award`.
**So filling Trinity's and Prep's cells also adds stat tiles to their school pages** on
Summer, After School and Financial Aid, the same as every other school has (see Decisions).

**The rows and the data behind them** (all values below were read from the repo while
planning, 2026-12-06; `/implement` re-derives each one from the card data and
`source-material/`, and these are the expected results):

| Row | Trinity Episcopal | Charlotte Prep | Where it comes from |
|---|---|---|---|
| `tuition-lower` | `$26,670` sub `(2026–27 · grades K–5)` | `$28,800` sub `(2026–27 · grades 1–4)` | `financialAidReports.ts` bands. Trinity MS starts grade 6, Prep grade 5 (confirmed: Prep "Middle School (grades 5–8)") |
| `tuition-middle` | `$28,690` `(2026–27 · grades 6–8)` | `$30,200` `(2026–27 · grades 5–8)` | same |
| `tuition-upper`, `run-prek12`, `run-ms12`, `run-912` | `null`, rendered "Ends at grade 8" | `null`, rendered "Ends at grade 8" | no grade 9–12 band |
| *(Charlotte Catholic, unchanged data)* `tuition-lower`, `tuition-middle`, `run-prek12`, `run-ms12` | — | — | stays `null`, now rendered "Starts at grade 9" |
| `pct-aid` | `31%` (students, 2026–27, excludes tuition remission) | `10%` (families, 2024–25, the school's own figure) | the report's "What the Numbers Disclose" stats |
| `aid-awarded` | `$2.14M` (qual: `$2,139,114`, 2026–27) | `$477K` (qual: `$476,679`, Form 990, fiscal year ending June 2025) | same; Form 990 is allowed (memory `finaid-official-sources-only`: tax filings count) |
| `avg-award` | `null` | `null` | neither publishes an average; **do not** divide Prep's 990 total by 49 students — the row is "where the school publishes one" |
| `latest-pickup` | `6:00 PM` | `5:30 PM` | `afterSchoolPrograms/<slug>.ts` |
| `aftercare-cost` | `$380/mo`, sub `≈$3,420/yr` | `≈$590/mo`, sub `$5,900/yr` | Trinity bills monthly, no month count published → the row note's 9 billing months. Prep's most expensive arrangement is the Pre-Primary/Primary Extended Day (12:00–5:30, $5,900/yr), spread over 10 months per the note. Re-read both against the row's note before typing |
| `summer-weeks` | `6` (two were four-day weeks) | `7` | `summer/<slug>.ts` |
| `summer-camps` | `83` (qual: 83 sessions, 73 distinct camp names) | count the catalog rows in `summer/charlotte-prep.ts`, with a qual stating the convention | same |
| `summer-ages` | `rising K–8` | the catalog's span (lowest band "Rising Primary & TK", top rising 8th) | must parse under `check:spans` (`compareAs: 'range-width'`); Carmel's `rising K–8` already does |
| `summer-care-span` | `7:45 AM–5:30 PM` | `8:00 AM–5:00 PM` | Trinity before-camp 7:45–9:00, after-camp 4:00–5:30; Prep Before Care 8–9, After Care 4–5 |

**Prep's summer pages now 404** (comment at the top of `src/data/summer/charlotte-prep.ts`).
Its section ships from the 2026 brochure. The cells are summer 2026 like everyone else's;
put "summer 2026, the last season published" in each qual, the same way Hickory Grove's
2023 figures are flagged in the row notes.

**The summer "Camp categories" matrix** (`src/components/CompareSummerRows.tsx`) builds once
from `comparableSchools` and maps each school's catalog filter labels through
`SUMMER_CATEGORY_ALIASES` (`src/lib/summerMatrix.ts`). `check:matrices`
(`scripts/check_compare_matrices.mjs`, line 60) also builds only from comparable slugs and
fails on any unmapped filter. Trinity's filters: STEM & coding, Arts & making, Sports &
outdoors, TES Academy, Games & enrichment, Performing arts. Prep's: Day camp, Specialty,
Sports, Tutoring, Junior Counselor. `SUMMER_CATALOG_NOTES` (line 128) carries a per-school
caveat key.

**Row notes that count schools and will go stale:** `tuition-middle`'s note says Middle
School "starts in grade 5 at five of these schools and in grade 6 at the other five". With
Prep (grade 5) and Trinity (grade 6) it becomes **six and six**. `pct-aid` and `aid-awarded`
notes list non-publishers; both K–8 schools publish, so those lists stay as they are.
`run-ms12`'s note names schools but the K–8 cells do not apply, so it stays.

**Checks that read these rows:**
- `check:tuition` (`scripts/check_tuition_rows.mjs`, in the build) re-derives all six tuition
  rows from report bands via `GRADE_BANDS`, and fails if a school with a values key is not in
  `GRADE_BANDS`. It already handles a school with no band for a grade (Charlotte Catholic is
  null on four rows).
- `check:spans`, `check:consistency`, `check:schema`, `check:live`, `check:runtime` (all in the
  build); `check:metrics` (not in the build; "a missing key is an oversight").
- `scripts/coverage_floor.mjs` keeps K–8 schools out of the floor through its own
  `comparable` flag (line ~122). Its message at line ~166 says "no Compare rows are expected,"
  which becomes untrue.

**Docs that say "a K–8 school has zero Compare rows"** and become wrong:
`.claude/skills/add-school/SKILL.md` (lines ~7, 179, 312, 344–363, 411–415, 591),
`.claude/SKILLS.md` (~75, ~103–104), `.claude/docs/skills-guide.html`, `CLAUDE.md`
("⛔ A K–8 SCHOOL IS GATED ON AREAS ALONE" paragraph) and `scripts/gen_data_schema.mjs` §7.
The **floor rule itself does not change**: a K–8 candidate is still gated on areas alone,
and its Compare cells are never counted. What changes is that a new K–8 school now also owes
the cells on these three topics (the same as Faith today).

## Decisions

- **Split the set into two.** A new `COMPARE_K8_TOPICS` (`faith-spiritual-life`,
  `summer-programs`, `after-school`, `financial-aid-tuition`) decides where a K–8 holder
  joins the picker. `COMPARE_HOLDER_DEFAULT_TOPICS` stays `faith-spiritual-life` only and
  decides only the default selection. Adding the three topics to the old set would open them
  on 13 columns.
- **K–8 schools are pickable on these topics, not in the default selection.** The default
  stays `COMPARE_DEFAULT_SCHOOLS` (six), and Home's cells are unchanged. A reader adds Trinity
  or Prep from the picker, or arrives from their school page (next line).
- **The "Compare on …" button on a K–8 school page** shows on every `COMPARE_K8_TOPICS` topic
  the school holds, and opens on `COMPARE_DEFAULT_SCHOOLS` **plus that school**, in manifest
  order. Opening Compare without the school you came from would be a broken promise.
- **"Doesn't apply" is derived from divisions, never typed.** A row declares the school
  divisions it needs, and a school declares the divisions it teaches. When a school lacks one,
  its cell is `null` in the data and renders as "doesn't apply":
  - New optional `ValueMetric` field `needsDivisions?: Division[]`, where
    `type Division = 'lower' | 'middle' | 'upper'`: `tuition-lower` `['lower']`,
    `tuition-middle` `['middle']`, `tuition-upper` `['upper']`, `run-prek12`
    `['lower', 'middle', 'upper']`, `run-ms12` `['middle', 'upper']`, `run-912` `['upper']`.
    Only these six rows carry it.
  - New optional `Brand` field `hasLowerGrades?: boolean`, `false` only for
    `charlotte-catholic`, beside `hasHighSchool` in `src/data/brands.ts` and opt-in to the
    exception in the same way. It lives in `brands.ts` for the same load-bearing reason
    (the ingest rebuilds `schools.json`).
  - A helper `missingDivisions(slug, needs)` in `src/lib/manifest.ts`: `upper` is missing
    when `!hasHighSchool(slug)`, and `lower`/`middle` when `BRANDS[slug]?.hasLowerGrades === false`.
  - `Compare.tsx` renders the cell when `v == null` and `missingDivisions` is non-empty:
    "Ends at grade 8" when `upper` is missing, "Starts at grade 9" when `lower` or `middle`
    is. The data stays `null`, so `check:tuition` and `check:metrics` keep their meaning, and
    no sentinel string goes in the data, so nothing new needs translating in the overlay.
  - Why divisions and not grade numbers: the rows are named by division ("Lower School
    tuition"), and where each school's Lower School ends already lives in `check:tuition`'s
    `GRADE_BANDS.msStart`. A grade-number field would duplicate it.
- **The new cells are chrome**: `compare.endsAtGrade8` ("Ends at grade 8") with
  `compare.endsAtGrade8Tip` ("{{school}} ends at grade 8, so this row does not apply."), and
  `compare.startsAtGrade9` ("Starts at grade 9") with `compare.startsAtGrade9Tip`
  ("{{school}} starts at grade 9, so this row does not apply."). One footnote sentence,
  `compare.footnoteDivisions` ("“Ends at grade 8” and “Starts at grade 9” mark a row that does
  not apply to a school's grades."), shows only when a visible cell uses either. The final
  look comes from the design step. Proposed: both cells share one style, the `mark-gap` type
  scale with **no border** and a muted solid tint, so each reads as a fact about the school
  and not as a gap.
- **Stat tiles on the K–8 school pages are wanted.** Filling the rows adds Summer, After
  School and Financial Aid tiles to Trinity's and Prep's pages, the same as every other
  school. The design step shows them on *School Page (K-8)* so the user sees this before the
  build. If the user rejects the tiles there, the fallback is to drop them for K–8 only by
  data, never by a component conditional: the plan stops and asks rather than inventing a
  per-school `compareOnly`.
- **`avg-award` is null for both.** Neither school publishes an average.
- **Charlotte Catholic is in scope, for its four tuition cells only** (user, 2026-12-06). Its
  other null cells stay N/A (see Context): they are not about its grade span, and recasting
  "not published" or "no research" as "doesn't apply" would misstate them.
- **No new Compare row, metric key or topic.** Only columns and one cell state.

## Approvals needed

- **The UX change itself: approved by the user, 2026-12-06** (K–8 columns on these three
  topics, one plan). Phase 1 step 1 designs it before the build; the user reviews the design
  files as part of the Phase 1 English review.
- **The Skills Guide artifact republish** (standing user rule, 2026-12-03) is part of this
  PR, because `add-school/SKILL.md` changes materially. No extra approval is needed; just do it.
- No deploy. Merging is pre-authorized; `npm run deploy` is the user's call.

## Out of scope

- Every other Compare topic: Clubs, Course Offerings and Arts (rows written around the Upper
  School), Sports and College Support (settled as not applying to K–8; DATA-SCHEMA §7).
- Charlotte Catholic's null cells that are not about its grade span (aid figures it does not
  publish, After School, summer care, Global Exposure): they stay N/A.
- What N/A *means* elsewhere: a "not published" figure still renders N/A ("not in our
  research yet"), the existing behaviour on every school. Changing that is a separate
  question, not this plan.
- Any new research. Every value comes from records already in `source-material/` and the
  shipped cards. If a value cannot be traced there, it is `null` with no qual.
- High School Placement on Compare (only K–8 schools hold it; it stays off).
- `/add-school`'s floor arithmetic and `FLOOR_EXCLUDED_*` lists: unchanged.

## Steps

### Phase 1 — English

1. **Check the design project, then design the change.** Load the Claude artifacts tools and
   call `list_files` on slug `61c27c59-5840-4642-8db0-3a225d662262`. If it fails, **stop and
   ask the user to reconnect the Claude artifacts connector**: no second artifact, no scratch
   canvas. (It listed fine on 2026-12-06, version `1796377345-b8a0`.) Then, following
   `.claude/docs/design-sync.md`:
   - Build `main` and run `npx vite preview`. Capture the current Compare page for each topic
     with `npm run design:capture -- --page '/compare/?topic=<topic>&schools=<the 11 high schools>' --name 'Compare Schools - <Topic Name>' --card-links off …`,
     using the same flags as the *Compare Schools - Sports* command under **Capture commands**.
     Do this for `financial-aid-tuition` (*Compare Schools - Financial Aid & Tuition*),
     `summer-programs` (*Compare Schools - Summer Programs*) and `after-school`
     (*Compare Schools - After School*).
   - In each captured file, add **Trinity Episcopal and Charlotte Prep columns by hand**,
     copying an existing column's markup: their picker pills, header cells and one cell per
     row with the values in the Context table. On Financial Aid, draw the **"Ends at grade 8"
     cell** on the four high-school rows for both K–8 columns, replace Charlotte Catholic's
     N/A on its four rows (already a captured column) with **"Starts at grade 9"**, and add the
     footnote sentence. Edit the grey band to
     say this is a design ahead of the build (plan `k8compare`).
   - Edit *School Page (K-8)* (`project/School Page (K-8).dc.html`, read it with `read_file`
     first; the user edits pages too) to show the "Compare on …" button on Summer Programs,
     After School and Financial Aid & Tuition, and the new stat tiles in those three sections.
   - `publish_files` (patch) the three new pages and the edited one. Add the three new pages
     to `project/compat.json` → `pages`, keeping every existing `report` key exactly as read.
     Then `read_file` and `design:verify` each file (✓ on all).
   - Give the user the `#page-` links (for example
     `https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-Compare-Schools---Financial-Aid---Tuition`)
     and **wait for them to accept both cells' look** before step 2. Build exactly what they
     accept.
2. **Split the K–8 widening from the holder default** — `src/lib/manifest.ts`:
   - Add `export const COMPARE_K8_TOPICS: ReadonlySet<string>` = the four slugs, with a doc
     comment saying why (rows that mean the same for a school ending at grade 8; plan
     `k8compare`, user 2026-12-06), and why the other topics are excluded.
   - `compareSchoolsFor(topic)`: widen on `COMPARE_K8_TOPICS` (not the holder set) — every
     comparable school plus any K–8 holder, in manifest order.
   - Leave `COMPARE_HOLDER_DEFAULT_TOPICS` and `compareDefaultSlugsFor` as they are.
   - Update the `comparableSchools` doc comment ("the one exception … plan `faithcompare`") to
     name both plans and the four topics.
   - Add `export type Division = 'lower' | 'middle' | 'upper'` and
     `export function missingDivisions(slug: string, needs: readonly Division[] = []): Division[]`
     (see Decisions), with a comment. Then in `src/data/brands.ts`, add
     `hasLowerGrades?: boolean` to `Brand`, documented beside the `hasHighSchool` block
     (opt-in to the exception; only a school that starts at grade 9; why it lives here), and
     set `hasLowerGrades: false` on `charlotte-catholic`. If `metricValues.ts` cannot import
     from `manifest.ts` under plain Node (the checks import it), define `Division` in
     `metricValues.ts` and import it into `manifest.ts` instead.
3. **Compare page** — `src/pages/Compare.tsx`:
   - Update the header comment block (lines ~6–17) for the four topics.
   - `setTopic`: no logic change. Carrying a selection with Trinity into Sports already drops
     it (`nextOffered`), and `noHolder` still applies only to the holder-default set. Confirm
     this in the browser.
   - Import `missingDivisions` and render the "doesn't apply" cell in the Key-stats row loop
     (the `null` branch, ~line 772). When `missingDivisions(s.slug, vm.needsDivisions)` is
     non-empty, render `<td className="cell span-na">` holding
     `<span className="mark-span-na" title={…Tip}>{…}</span>` instead of `mark-na`. The text
     is `compare.endsAtGrade8` when `upper` is missing, else `compare.startsAtGrade9` (or the
     tip form the design chose).
   - Footnote: after the existing `table-note`, add `t('compare.footnoteDivisions')` only when
     at least one visible cell rendered that way.
   - Leader tint: make sure the new cell is excluded from `nums`/`best` (it is null, so it
     should be; verify).
4. **The row field** — `src/data/metricValues.ts`: add `needsDivisions?: Division[]` to the
   `ValueMetric` type, with a comment, and set it on the six tuition rows as listed in
   Decisions. `scripts/gen_data_schema.mjs` prints the `ValueMetric` shape from source, so
   check that the new field and its type appear in DATA-SCHEMA.md (memory
   `schema-gen-bare-type-swallows-union`).
5. **CSS** — `src/index.css`: add `.mark-span-na` (and `.cell.span-na` if needed) beside
   `.mark-gap` (~line 2588), styled as the design accepted. Check dark mode.
6. **Chrome keys (English)** — `src/locales/en.json` under `compare`: `endsAtGrade8`,
   `endsAtGrade8Tip`, `startsAtGrade9`, `startsAtGrade9Tip`, `footnoteDivisions`. Keep them plain (the plain-language hook runs on
   `en.json`). No other catalog in Phase 1; `check:chrome` reports them as awaiting
   translation, which is fine.
7. **Fill the cells** — `src/data/metricValues.ts`: add `trinity-episcopal` and
   `charlotte-prep` keys to **every row** of the three topics (values, `subs`, `quals`), as in
   the Context table, re-derived from `src/data/financialAidReports.ts`,
   `src/data/afterSchoolPrograms/<slug>.ts`, `src/data/summer/<slug>.ts` and the
   `source-material/{financial-aid-tuition,after-school,summer-programs}/<slug>/` records.
   Every qual says the year and basis (students or families, Form 990 for Prep's total,
   "summer 2026, the last season published" for Prep's camps). A value you cannot trace is
   `null`. Copy figures char-for-char. Update `tuition-middle`'s note ("five … five" → "six …
   six"). Keep Charlotte Catholic and the others untouched.
8. **`check:tuition`** — `scripts/check_tuition_rows.mjs`: add `GRADE_BANDS` entries
   `'trinity-episcopal': { msStart: 6, grades: { ...span('Grades K–5', 'K', 5), ...span('Grades 6–8', 6, 8) } }`
   and `'charlotte-prep': { msStart: 5, grades: { …Early School bands…, ...span('Grades 1–4', 1, 4), ...span('Grades 5–8', 5, 8) } }`
   (band labels exactly as in the report; Prep's K is `Kindergarten`). Then add the division
   assertions:
   - the rows carrying `needsDivisions` are exactly the six tuition keys, with exactly the
     lists in Decisions;
   - for every school and row, a non-empty `missingDivisions` means the cell is `null` with no
     sub-line and no qual;
   - the derived `GRADE_BANDS` agrees with the brand flags: a school with `msStart: null`
     (no Lower or Middle bands) must have `hasLowerGrades: false`, and a school with no
     grade-12 band must have `hasHighSchool: false`, and the reverse. So a brand flag and the
     report can never disagree about a school's grades.

   Run two negative tests that corrupt the artifact under test, in copies: put a value in
   Trinity's `tuition-upper`, then remove `hasLowerGrades: false` from Charlotte Catholic.
   Read which message printed each time, then restore.
9. **Summer categories matrix** — `src/components/CompareSummerRows.tsx`: build `SUMMER`
   from `compareSchoolsFor('summer-programs')` instead of `comparableSchools`.
   `src/lib/summerMatrix.ts`: map Trinity's and Prep's filter labels onto **existing**
   canonical rows in `SUMMER_CATEGORY_ALIASES` (no new `compare.summer.row_*` key unless a
   label fits no row; if one does not fit, stop and ask, because a new row is a UX change),
   and add `SUMMER_CATALOG_NOTES` entries (Prep is probably `archive`; Trinity `default`).
   `scripts/check_compare_matrices.mjs` line 60: include the K–8 summer holders in the summer
   build only, matching the component, and update its "comparable schools" wording.
10. **School page** — `src/pages/SchoolDetail.tsx`:
    - The button condition (~line 1356): `(comparable || COMPARE_K8_TOPICS.has(t.slug)) && !COMPARE_DEFERRED_TOPICS.has(t.slug)`.
    - `compareSlugsFor(topic)` (~line 739): a holder-default topic → `compareDefaultSlugsFor`
      (unchanged). A comparable school → `compareSlugs` (unchanged). A K–8 school on a
      `COMPARE_K8_TOPICS` topic → `COMPARE_DEFAULT_SCHOOLS` ∩ `compareSchoolsFor(topic)` plus
      `slug`, in `compareSchoolsFor(topic)` order. Update the two comment blocks.
11. **Generated schema doc** — `scripts/gen_data_schema.mjs`: rewrite the "One widening"
    text (~1272), the §7 table's Compare page / Compare topics rows (~1291–1292) and the
    holder lines (~241, ~884) for `COMPARE_K8_TOPICS`. Add a §7 rule: a K–8 school holding
    Summer, After School or Financial Aid fills those rows (its four high-school rows stay
    `null` and render "Ends at grade 8"), and none of it counts toward the floor. In §4
    (Compare rows), document `needsDivisions` and `hasLowerGrades`: a cell for a division the
    school does not teach is `null` and renders "Ends at grade 8" / "Starts at grade 9", never
    N/A, and a new school that ends at 8 or starts at 9 sets the brand flag. Then run
    `npm run schema`.
12. **Floor script message** — `scripts/coverage_floor.mjs` ~166: replace "no Compare rows
    are expected" with wording that says their Compare cells (Faith, Summer, After School,
    Financial Aid) exist but never count toward the floor. No arithmetic change.
13. **Docs and skill** (the same PR):
    - `CLAUDE.md`: the "⛔ A K–8 SCHOOL IS GATED ON AREAS ALONE" paragraph names the four
      `COMPARE_K8_TOPICS` topics instead of only Faith. The gate is unchanged.
    - `.claude/skills/add-school/SKILL.md` also gets one line for a 9–12 candidate: set
      `hasLowerGrades: false` in `brands.ts`, and its Lower/Middle tuition cells then render
      "Starts at grade 9".
    - `.claude/skills/add-school/SKILL.md`: every "zero Compare rows / no Compare column / no
      `metricValues.ts` rows" line (≈7, 179, 312, 344–363, 411–415, 591). The gate stays
      areas-only, but a K–8 candidate's brief must now list the Summer, After School and
      Financial Aid Compare cells as owed work (not as gate criteria).
    - `.claude/SKILLS.md`: the add-school entry (update date, the ⚑ K–8 block ~103–104).
    - `.claude/docs/skills-guide.html`: the same change, then **republish it** to
      <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV> through the Claude artifacts
      connector (procedure: `SKILLS.md` → *Maintaining this index*), and commit it.
    - `scripts/audit_scope.mjs` ~595: add a one-line comment that `HOLDER_DEFAULT_COMPARE`
      mirrors only the holder-default set, and that the K–8 widening needs no mirror because
      non-holder topics already pass every roster slug in `?schools=`.
14. **Build and check** (Verification, Phase 1), then commit Phase 1 on `feat/k8compare`.
15. **Re-capture the design from the built app.** Per `design-sync.md`, capture the three
    Compare pages **with the K–8 columns selected** (add `trinity-episcopal,charlotte-prep`
    to `schools=`) and *School Page (K-8)*, replacing the step-1 design files.
    `publish_files` → `read_file` → `design:verify` (✓ on all). Re-write the `app-css/`
    chunks if the CSS changed (it will, for `.mark-span-na`). Add the three capture commands under
    **Capture commands** and three Inventory rows in `design-sync.md`.

**→ STOP. `/implement` ends its turn here and waits for the user's review** of the English
build: the three Compare topics with Trinity and Prep selected, the "Ends at grade 8" and
"Starts at grade 9" cells,
the K–8 school pages' new buttons and tiles, and every new qual's wording. Nothing below runs
until they confirm.

### Phase 2 — Every other locale

Two layers, both in scope:

1. **UI chrome** — add the five `compare.*` keys from Phase 1 step 6 to every non-English
   catalog in `TRANSLATED` (`src/lib/i18n.ts`); today that is `ar`, `bn`, `es`, `fa`, `fr`,
   `hi`, `ht`, `it` and `te` in `src/locales/`. "8" and "9" stay Western digits where the
   locale keeps Western digits; follow each locale's rollout doc for numerals (`bn`, `fa`,
   `ar` are in `FIGURE_SAFE_NUMBERS`).
2. **Research prose (metric-values overlay)** — the new `quals` / `subs` text for the two
   schools and the edited `tuition-middle` note, in every `PROSE_TRANSLATED` locale, through
   the overlay layer (topic `metric-values`). Mechanism:
   `.claude/docs/prose-translation-architecture.md`. Figures are copied char-for-char
   (`$2,139,114`, `$476,679`, `7:45 AM–5:30 PM`), never re-typed or regrouped. Dates in quals
   follow the "Dates and session labels" rules in `src/data/overlays/NOTES.md`. In `fa`/`ar`,
   write a `$a–$b` range in words (memory `rtl-figure-range-reverses`).

## Files touched

| File | Change |
|---|---|
| `src/lib/manifest.ts` | new `COMPARE_K8_TOPICS`; `compareSchoolsFor` widens on it; `Division`, `missingDivisions`; comments |
| `src/data/brands.ts` | `hasLowerGrades` field, documented; `false` on `charlotte-catholic` |
| `src/pages/Compare.tsx` | "Ends at grade 8" / "Starts at grade 9" cell, conditional footnote, comments |
| `src/pages/SchoolDetail.tsx` | K–8 Compare button on the four topics; its school list |
| `src/components/CompareSummerRows.tsx` | summer matrix built from the topic's pickable schools |
| `src/lib/summerMatrix.ts` | aliases and catalog notes for Trinity and Prep |
| `src/data/metricValues.ts` | `needsDivisions` field on the 6 tuition rows; K–8 cells on 15 rows; `tuition-middle` note |
| `src/index.css` | `.mark-span-na` |
| `src/locales/en.json` (Phase 1), 9 other catalogs (Phase 2) | five `compare.*` keys |
| `src/data/overlays/**` (Phase 2) | metric-values entries for the new prose |
| `scripts/check_tuition_rows.mjs` | K–8 `GRADE_BANDS`; division assertions; bands ↔ brand flags |
| `scripts/check_compare_matrices.mjs` | summer build includes K–8 holders |
| `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | §7 and widening text; regenerated |
| `scripts/coverage_floor.mjs` | K–8 message |
| `scripts/audit_scope.mjs` | comment only |
| `CLAUDE.md` | K–8 gate paragraph |
| `.claude/skills/add-school/SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` | K–8 Compare cells; Skills Guide republished |
| `.claude/docs/design-sync.md` | 3 capture commands, inventory rows |
| design project `61c27c59-…` | new: *Compare Schools - Financial Aid & Tuition*, *Compare Schools - Summer Programs*, *Compare Schools - After School*; edited: *School Page (K-8)*, `compat.json`, `app-css/*` |
| `.claude/plans/INDEX.md`, this plan | status, PR, implementation notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean (memory `trust-tsc-b-not-tsc-noemit`)
- [ ] `npm run check:tuition` — passes with 13 schools; each of the two negative tests fails
      on its corrupted copy with its own message (division cell, then bands ↔ brand flag),
      and passes again after restore
- [ ] `npm run check:matrices` — no unmapped summer filter for Trinity or Prep
- [ ] `npm run check:spans` — both `summer-ages` and `summer-care-span` K–8 values parse
- [ ] `npm run check:metrics` — no missing-key finding for the two schools on the three topics
- [ ] `npm run schema && npm run check:schema` — clean; §7 describes the four topics
- [ ] `npm run coverage:floor` — Davidson Day still the floor at 34/46; Trinity and Prep
      still listed under "Excluded from the floor"
- [ ] `npm run check:chrome` — the five new keys reported as awaiting translation (exit 0)
- [ ] `npm run build` — succeeds (runs every chained gate, including `check:consistency`,
      `check:live`, `check:runtime`)
- [ ] **Browser check** (`npx vite preview`, Claude in Chrome per memory
      `use-chrome-extension-for-site-checks`):
  - `/compare/?topic=financial-aid-tuition&schools=charlotte-latin,charlotte-country-day,trinity-episcopal,charlotte-prep`:
    the Lower and Middle cells show the figures with sub-lines and tips; the four
    high-school rows show "Ends at grade 8" with its tip, not N/A and not the dashed chip;
    the footnote sentence appears; no leader tint lands on a K–8 cell.
  - `/compare/?topic=financial-aid-tuition&schools=charlotte-catholic,charlotte-latin`:
    Charlotte Catholic's Lower, Middle, Pre-K–12 and Middle School–12 cells read "Starts at
    grade 9" with its tip; its Upper School and grades 9–12 figures are unchanged; its
    `pct-aid`, `aid-awarded` and `avg-award` cells still read N/A. On `summer-programs`, its
    `summer-care-span` still reads N/A.
  - The same for `summer-programs` (Key stats plus the Camp categories matrix) and
    `after-school`; the leader tint still lands correctly.
  - Bare `/compare/?topic=summer-programs`: opens on the six default schools; Trinity and Prep
    are in the picker, unselected.
  - With Trinity selected on Summer, switch the topic to Sports, Arts and College Support:
    Trinity drops out of the columns and the picker. `/compare/?topic=sports&schools=trinity-episcopal`
    falls back to the default.
  - `/school/trinity-episcopal/` and `/school/charlotte-prep/`: "Compare on …" buttons on
    Summer Programs, After School and Financial Aid & Tuition (and Faith for Trinity) only;
    each opens the six defaults plus that school. The new stat tiles render and match the
    Compare cells.
  - A 390 px phone width with the K–8 columns selected: the new cell does not overflow its
    column (Compare's own pre-existing overflow is memory `compare-page-overflows-at-phone-widths`).
- [ ] `npm run build && npx vite preview`, then `npm run audit:moneyrender` and
      `npm run audit:daterender` (scoped; logged to a file, never piped through `tail`)
- [ ] Design project: the four re-captured files print ✓ under `design:verify`
- [ ] Skills Guide artifact republished and its committed source matches

### Phase 2 — Locales

- [ ] `npm run check:chrome` — the three keys present in all ten catalogs
- [ ] `npm run check:runtime` and `npm run check:live` — every new overlay entry resolves
- [ ] `npm run check:sepdrift -- --lang <code>` for each locale; `npm run check:digits`;
      `npm run check:dates`; `npm run check:moneytext`
- [ ] `npm run audit:moneyrender` and `npm run audit:daterender` across the prose locales
      (scoped to this branch)
- [ ] Browser spot-check in `es` and `hi` (memory `spot-check-languages-es-hi`): the
      Financial Aid Compare page with both K–8 columns, the chip wording, and a lakh-grouped
      `hi` tile against its prose figure; `fa` for the RTL tip and footnote

## Risks

| Risk | Mitigation |
|---|---|
| Adding the topics to `COMPARE_HOLDER_DEFAULT_TOPICS` by mistake opens them on 13 columns | Decision recorded; the bare-URL browser check catches it |
| The new cell reads as "withheld" | Distinct style chosen in the design step; the user accepts it before the build |
| A K–8 value typed into a high-school row | `check:tuition`'s new assertion |
| A brand flag disagrees with a school's tuition bands (a K–12 school wrongly flagged, so real cells vanish behind "Starts at grade 9") | `check:tuition` holds `hasLowerGrades` / `hasHighSchool` to `GRADE_BANDS`; a wrong flag also hides a non-null value, which the division assertion fails |
| "Starts at grade 9" spreads to cells that are really "not published" | Only the six tuition rows carry `needsDivisions`; the browser check confirms Charlotte Catholic's aid cells stay N/A |
| A K–8 summer filter maps to the wrong category | `check:matrices`, and read each Trinity/Prep matrix tip in the browser |
| Overlay paths shift | Only `values`/`subs`/`quals` keys are added inside existing rows; no row is inserted (memory `metric-values-midarray-insert-shifts-paths`) |
| A qual claims more than the source | Each qual states year and basis; trace every figure to a `source-material` record |

## Open questions

- **Should Trinity and Prep be in the default selection** on these three topics? —
  **default:** no. They are pickable, and their own school pages open Compare with them
  selected.
- **If the user rejects the K–8 stat tiles at the design review** — **default:** stop and
  ask; do not add a per-school exception.

## Implementation notes

### Phase 1 (2026-12-06)

**Design.** Step 1 ran as written. The three Compare pages were captured from `main` at
`92ca09d6` (Financial Aid and Summer unfolded with `--cap 200000`, so the aid rows show), the
two K–8 columns, the new cell, Charlotte Catholic's four cells and the footnote were added by
a script that copies existing column markup (`k8design.py`, scratch), and *School Page (K-8)*
got the three buttons and nine tiles. All four plus `compat.json` verified ✓. The user
accepted both the cell's look (grey fill, no border, `mark-gap` type scale) and the K–8
buttons and tiles, 2026-12-06.

**Deviations from the plan, each with its reason:**

- **Trinity's `summer-camps` qual says "from 71 distinct camps", not 73.** The card shows 83
  rows with 71 distinct names, because it lists the three-week Summer LEAP session as one
  row; 73 counts the grid's three LEAP weeks separately. The qual matches what a parent
  sees.
- **`summer-ages` is `rising K–Grade 8` (Trinity) and `rising Primary & TK–Grade 8` (Prep),
  not `rising K–8`.** The `range-width` parser reads a bare `8` as an age, so `K–8` ranks as
  a three-year band; `Grade 8` ranks correctly. Carmel's existing `rising K–8` has the same
  mis-ranking; it never reaches the tint (Latin's 3.5–18 leads) and is left as found.
- **Prep's `aftercare-cost` tile carries a `tileBasis`** ("Pre-Primary/Primary · 12:00–5:30
  p.m. · $5,900 a year"), the Latin precedent, because ≈$590/mo prices the Early School's
  program, not the K–8 one. Shown in the design and accepted.
- **Trinity's `aftercare-cost` sub is `≈$3,420/yr`**, the row note's 9-billing-month
  convention for a school that bills monthly with no month count. Trinity's own After School
  card deliberately prints no annual figure; the Compare qual says the school publishes no
  month count.
- **No `SUMMER_CATALOG_NOTES` entries.** The plan suggested `archive` for Prep, but that note
  says "the school's 2023 camp catalog"; Prep's is its 2026 brochure. Both K–8 schools get
  the default note. Prep's "Specialty" and "Junior Counselor" filters map to `null` (a mixed
  bucket and a role), and its rows come from four named camps in `SUMMER_OVERRIDES`, the
  Carmel pattern; Trinity's cooking camp (Farm to Fork) fills Culinary the same way. No new
  matrix row.
- **`check:metrics` now checks K–8 keys on the three topics.** It skipped K–8 schools on every
  topic, so the plan's verification line ("no missing-key finding for the two schools") could
  not be met. `K8_VALUE_TOPICS` mirrors `COMPARE_K8_TOPICS` minus Faith (`check:faithrows`).
- **`check_tuition_rows.mjs` gained `METRICS_FILE` and `BRANDS_FILE`** env overrides, so the
  two negative tests corrupt copies of the artifact under test. Results: a value in Trinity's
  `tuition-upper` printed "division cell tuition-upper trinity-episcopal: the school has no
  upper division…" (plus the derived-value line); removing `hasLowerGrades` from Charlotte
  Catholic printed "brand flag charlotte-catholic: its bands have no Lower or Middle School…".
  Both exit 1, and the check passes again after the copies were deleted.
- **A leader-tint defect, fixed.** The browser check found the "Aid awarded / year" tint on
  Prep's `$477K` over Country Day's `$9.4M`: `numericOf` read 477 against 9.4. It now scales
  a K/M/B suffix on the leading figure. A scan of every plain row found the suffix only on
  `aid-awarded` (and one `noLead` faith row that a loose pattern matched; the shipped
  pattern requires a digit). `check_span_metrics.mjs`'s copy of `numericOf` serves only
  range-row fallbacks, where no suffix occurs, and is unchanged.
- **`check:chrome` does not report the five new keys as awaiting translation**, contrary to
  the plan's verification line: it audits skip-field promises, not new keys (memory
  `chrome-check-is-not-a-new-key-gate`). The five keys are in `en.json` only; Phase 2 adds them.
- **`check:live` fails in Phase 1, as designed:** the reworded `tuition-middle` note ("five …
  five" → "six … six") leaves stamp `a4423a69` stale in all nine locales. That is Phase 2's
  input (precedent: `cannoncup`, `aidsources`). Every build gate after it was run on its own
  and passed.
- **The Compare lede reads "13 schools" on the three topics** (it counts the topic's picker);
  the design mock kept the captured "11 schools". Derived, so left as built.

**Audits.** `audit:moneyrender` (full sweep, the change touches render code): clean in `es` and
`fr`. `audit:daterender` (full sweep): one site per locale, Prep's new `aid-awarded` tip
("…fiscal year ending June 2025…"), English because Phase 1 adds English only. It is
metric-values prose, so Phase 2's translation clears it; no field needs promoting.

**Design re-capture (step 15).** Re-captured from the built app at `cd51b5ba`, after the
review fixes: the three Compare pages with every school selected, unfolded, and *School Page
(K-8)*, plus `app-css/` chunks 2–4. All seven verified ✓ byte for byte. `design-sync.md`
carries the three capture commands and the Inventory rows.

### Adversarial review 2026-12-06

**Pass 1:** 10 found, 7 confirmed, 3 rejected, 7 fixed, 0 declined.

- R1 (#1, must-fix) leader tint landed on K–8 cells (Trinity's 31% aid share): fixed, the
  tint ranks only schools with a high school.
- R2 (#2, must-fix) DATA-SCHEMA.md Camp categories counted over 11 (`sports 12/11`): fixed,
  counted over the matrix's own 13.
- R3 design not re-captured: rejected, step 15 was scheduled after the review fixes.
- R4 (#3, should-fix) Prep's `summer-care-span` qual lacked "the last season the school
  published": fixed.
- R5 (#4, should-fix) Trinity's `aftercare-cost` qual claimed the rate "does not change with
  days a week": fixed to "the school publishes no days-a-week pricing".
- R6 (#5, should-fix) stale "K–8 off Compare" wording in two skills, two scripts' comments and
  two `Compare.tsx` comments: fixed (SKILLS.md dates bumped; the Skills Guide needed no change).
- R7 (#6, minor) `spanNaKey` between `agePointOf` and its doc comment: fixed.
- R8 `Division` undefined in the schema doc: rejected, §4's paragraph lists the values.
- R9 a new R8 report pair: rejected, report only and the figures agree.
- R10 (#7, minor) Junior Counselor called "not a kind of camp" while counted: fixed (comment).

**Pass 2 (fix diff `3140afa4..cd51b5ba`):** 1 found, 1 confirmed, 0 rejected, 1 fixed.

- #1 (minor) the consistency-scan K–8 line said stat tiles "only" on the four topics, but
  Admissions and High School Placement have stat bands: fixed, reworded.

**Fixed, not re-reviewed:** the pass-2 rewording in `consistency-self-scan/SKILL.md`.
**Open:** none. Also noted by pass 2, outside the fix diff: a comment at
`SchoolDetail.tsx:1457` still says Faith is off Compare (stale since `faithcompare`).

### Phase 2 (2026-12-06)

**Chrome.** The five `compare.*` keys were added to all nine non-English catalogs after
`footnoteRest`, in the same order as `en.json`. Each footnote quotes that locale's own two
chip labels. French, Farsi and Arabic use « », and the other locales use “ ”, as their
catalogs do. "8" and "9" stay Western digits, as every catalog's chrome already does. In
Arabic, "row" is السطر because الصف also means "grade".

**Overlay.** `i18n_splice_work.mjs --topic metric-values` (aidsources precedent) kept 1,078
translations per locale, added 37 strings and dropped 1, the old "five … five" note. The
extract first stopped on four unclassified paths, so `scripts/i18n_fields.mjs` gained the
following (a deviation, since the plan did not foresee it):
- `values`, `subs` and `tileBasis` for `charlotte-prep`;
- `quals.charlotte-prep.kind` as skip. Without it, Prep's qual kind (`scope`, `official`,
  `range`) would have been extracted as prose and translated. The kind is an enum key into
  `compare.qual.*`.
- `needsDivisions[]` as skip, also an enum.

**What the 37 strings hold:**
- The 10 bare figures copy their English byte for byte.
- `/mo` and `/yr` take each locale's existing suffix.
- The sub-lines, the age values and Prep's tile basis follow each locale's existing renderings
  of the same shape.
- The reworded note is the shipped translation with only its count changed.
- In `fr` and `ar`, Trinity's `7:45 AM–5:30 PM` is written in the form the other cells on that
  row already use (`7:45 a.m.–5:30 p.m.`, `صباحًا … مساءً`). The other seven locales keep the
  English, as their neighbors on that row do.
- No `$a–$b` money range appears, so the right-to-left range rule did not apply.

**Checks:**
- Passed: `check:chrome` (no key awaiting translation), `check:runtime` and `check:live`
  (green again), `check:hashes`, `check:dates`, `check:moneytext`, `check:bidi`,
  `check:currency`, `check:money`, `check:fa`, `check:fr`, `check:hi`, and `check:sepdrift`
  for all nine locales.
- `check:digits`: 333 units compared, 0 to review.
- `i18n:leaks`: no new metric-values entry flagged in any locale.
- `npm run build`: passes.
- `check_work_integrity.mjs` reports metric-values as "1079 → 1115 strings" in each locale.
  The check joins entries by index and expects an unchanged count, so any splice trips it and
  it then skips that file's per-entry and foreign-script checks. I ran the same assertions
  joined by stamp instead. They were clean: every kept translation unchanged, every new entry
  in its own script, and no new prose identical across `es`/`ht`/`fr`/`it`.
- `check_bn_numerals` flags 2 Bangla-digit strings. Both are already on `main`
  (`course-offerings`, `metric-values` Course Offerings note), so this plan did not add them.

**Browser (Claude in Chrome, the preview of this build):**
- Financial Aid Compare with Charlotte Catholic, Latin, Trinity and Prep, in `es`, `hi` and
  `fa`: the chips, tips, footnote and translated tips all render. Money is localized at render
  (`476.679 US$` in es). Hindi regroups the tip figures at render (`$21,39,114`) while the data
  stays 3-3-3. Farsi lays out right-to-left, with the chip and footnote in Persian.
- Trinity's page in `hi`: four Compare buttons, translated tiles (`$380/माह`), and no
  `undefined`, `NaN` or `{{`.
- The browser's stored `csc.lang` was put back to `fa` afterwards.
- `audit:moneyrender` (full sweep, `es`/`fr`) and `audit:daterender` (full sweep, all nine
  locales): both clean. The one date item from Phase 1, Prep's aid tip ("June 2025"), is
  gone now that the tip is translated.
