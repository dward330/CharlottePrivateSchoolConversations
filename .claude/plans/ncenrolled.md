---
name: ncenrolled
title: Show the state-published Enrolled count beside the NC public university admit data (card column, five-year line, Compare cell tip)
status: implemented
phases: 2
created: 2026-12-03
branch: feat/ncenrolled
prs: [556]
---

# Enrolled counts on the NC public university admit data

## Goal

The College Support card *Admission Rates at the Top NC Public Universities* shows, per
university, how many of a school's seniors applied and were accepted. It does not show how
many **enrolled**, although the same state dashboard publishes it and every school's record
already holds it. This plan adds the Enrolled count in the three places the app shows that
admit data: a new column on the card, the card's five-year line, and the Compare cell tip.
It worked when all 11 high schools show the column, `check:ncsource` holds every new figure
to the records, and the page reads cleanly at phone width.

## Context

**The data is already in the repo.** Each of the 11 records
`source-material/college-support/<slug>/<School> - College Support - UNC System Admissions.md`
has an `| Enrolled |` row per university, Fall 2016 to Fall 2026. No scrape is needed.

**The script already parses it.** `scripts/nc_admissions.mjs` `parseRecord()` (line ~194)
reads `Applied`, `Admitted` and `Enrolled` into `u.terms.get(year).{applied,admitted,enrolled}`,
with a `—` cell as `null`. `derive()` (line ~227) then uses only `applied` and `admitted`.
It builds `card.universities[]`, the six Compare `{value, sub}` pairs and the record's
`## Derived figures` table. `pairs()` (line ~456) lists what `--check` compares, and
`--write` (`npm run nc:write`) writes the card files, `metricValues.ts` and the records.
`npm run check:ncsource` is in the build.

**The card.** `NcAdmissionsBody` in `src/components/CollegeSupport.tsx` (line 229) renders a
six-column table `.cs-ledger.cs-nc-ledger`: Rank, University, Applied, Accepted, Admit rate
from <school>, 5-yr avg. The 5-yr cell shows `fiveYearRate` and a line composed from the
chrome key `tables.ncFiveYearCounts` ("{{applied}} applied · {{accepted}} in"). The type is
`NcUniversity` in `src/data/collegeSupport.ts` (line 100). Styles are in `src/index.css`:
`.cs-th-count` (line ~4743), `.cs-nc-ledger` centering (~4790), `min-width: 660px` at the
mid breakpoint (~5199) and the ≤600px stacked layout (~5211–5276), where each `.cs-td-count`
is `flex: 1 1 40%` and labels itself from `data-label`.

**Compare.** The six `nc-admit-*` rows in `src/data/metricValues.ts` show a rate with an
`admitted / applied` sub-line. `src/pages/Compare.tsx` `ncAdmitFor()` (line 131) reads the
card for the cell tip, which prints two lines: `compare.ncAdmitCellAdmitted` and
`compare.ncAdmitCellApplied` (line ~708–723). `check:ncrows`
(`scripts/check_nc_compare_rows.mjs`) holds value and sub-line to the card.

**Three things an implementer would trip over:**

- `scripts/check_nc_superlatives.mjs` (line 91) parses each university block with a regex
  that expects `applied:`, then `accepted:`, then optionally `rate:` on the next line. A new
  field written **between `accepted` and `rate` breaks it silently** (the rate reads as
  absent). Write `enrolled` **after `ratePct`**.
- `scripts/i18n_fields.mjs` (lines 588–605) classifies every `ncAdmissions.universities[]`
  figure field by path as not-prose. New figure fields need the same entries, or the
  extractor sends bare numbers to translation.
- **Blank Enrolled cells are common.** In Fall 2026, 14 of the 66 Enrolled cells are `—`.
  They include large pools, such as one school with 29 admitted at UNC Greensboro. The
  records publish Enrolled counts of 1 and 2 elsewhere, so a blank is probably "nobody
  enrolled" rather than a withheld small number. That is an inference. The project's
  standing rule is that a `—` cell is **not published, never zero**
  (`.claude/skills/nc-admissions-refresh/SKILL.md` line 51), and this plan keeps it.

Nearest analogous work: plan `ncrefresh` (the derive script) and plan `nc2026` (the Fall
2026 roll). Follow their pattern: figures are derived, never typed.

## Decisions

- **Count only, no "percent who enrolled".** The cells are small, and a yield percent off a
  single-digit base is not publishable.
- **Card: one new column, "Enrolled", after "Accepted".** It reads left to right as the
  funnel: applied, accepted, enrolled, then the rate.
- **Card: the five-year line gains the pooled enrolled count** through a **new** chrome key
  `tables.ncFiveYearCountsEnrolled` ("{{applied}} applied · {{accepted}} in · {{enrolled}}
  enrolled"). The old `tables.ncFiveYearCounts` key stays as the fallback when
  `fiveYearEnrolled` is absent. A new key, not an edited one, keeps Phase 1 green in the
  other nine catalogs.
- **Pooled enrolled = sum of the published Enrolled cells in the same five-term window**
  (Fall T−4 … Fall T), over the terms that also count toward the pooled rate. A `—` adds
  nothing. If every cell in the window is `—`, `fiveYearEnrolled` is omitted.
- **A blank latest-term Enrolled prints `—`,** in the same muted style the rate column uses
  for a gap. Never `0`.
- **Compare: a third line in the cell tip,** `compare.ncAdmitCellEnrolled`. It is omitted
  when the school's Enrolled is `—`. The cell's value and `admitted / applied` sub-line do
  not change, so a fraction is never read as three numbers. **No new Compare row.**
- **The explanation is chrome, not prose.** One new key, `tables.ncEnrolledNote`, renders as
  a second note under the table. `methodNote` is left untouched. Editing `methodNote` would
  restamp 11 prose units in each of nine locales for one shared sentence.
- **Headline, subhead and the four stat tiles do not change.**
- **The record's `## Derived figures` table gains two columns** (`Enrolled`, `5-yr enrolled`)
  so each new card figure is traceable in the record, and `check:ncsource` holds them.

## Approvals needed

**None outstanding.** The user approved this UX change on 2026-12-03 ("add column and etc …
in the same locations we have the current admittance data") and gave permission to use
Claude Design. The Compare tip line and the note under the table are this plan's reading of
"same locations"; the design step shows both before any code is written.

## Source material

No new files. The 11 existing `UNC System Admissions.md` records are the source. Step 2 adds
a dated `## Method` entry to one of them, and `nc:write` rewrites each record's Derived
figures table. Run the `ingest-source-material` skill after the records change.

## Out of scope

- A yield or "percent who enrolled" figure, anywhere.
- New Compare rows, new stat tiles, a new headline or subhead.
- Any change to `methodNote` or other overlay prose.
- Re-scraping the dashboard. The Fall 2026 refresh was done on 2026-12-01.
- The podcast episode that will use this data. Its design is saved (gitignored) at
  `reports/episode-ideas/design-nc-admit-rates.md` and is a separate job.
- `npm run deploy`. Publishing is the user's call.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/ncenrolled`.

2. **Settle what a blank Enrolled cell means, on the dashboard.** With the Claude in Chrome
   extension, open the dashboard URL in any record's `## Source` table. Read the *About the
   Dashboard* tab for any statement on small or withheld counts. Then look at one known blank:
   Charlotte Catholic High School × UNC Greensboro, Fall 2026 (29 admitted, Enrolled blank).
   Use the `nc-admissions-data` skill for the method; do not improvise.
   - Record what you find as a dated `## Method` entry in
     `source-material/college-support/charlotte-catholic/…UNC System Admissions.md`.
   - **Whatever the finding, the card prints `—`.** The finding only chooses the second
     sentence of `tables.ncEnrolledNote` (step 6): "withheld" wording if the dashboard says
     small counts are withheld, otherwise the default wording.
   - If the extension is not connected, use the default wording and say so in the PR.

3. **Design first, in Claude Design.** Probe with `mcp__claude-design__list_projects`. If it
   is not connected, stop and ask the user to reconnect (`/design-login`). In project
   `5da24575-40bf-4787-8934-0fadfc56059f`, edit:
   - `College Support Section Redesign.dc.html`: the new Enrolled column on the NC card, the
     three-part five-year line, the note under the table, a row with a `—` Enrolled, and the
     ≤600px stacked layout with three count cells.
   - `Compare Schools.dc.html`: the cell tip with its third line.
   Pass each file's `etag` as `if_match`. Show the user the two files and get a yes before
   step 4.

4. **Type and extractor.**
   - `src/data/collegeSupport.ts`, `NcUniversity`: add `enrolled?: string` (latest term; `'—'`
     when not published) and `fiveYearEnrolled?: string`, each with a doc comment. Update the
     `NcAdmissions` comment to say the card shows enrolled counts and still is not a list of
     where graduates go.
   - `scripts/i18n_fields.mjs`: add `['ncAdmissions.universities[].enrolled', false]` and
     `['ncAdmissions.universities[].fiveYearEnrolled', false]` beside the entries at
     lines 588–600.

5. **Derive, check and write.** In `scripts/nc_admissions.mjs`:
   - `derive()`: per university compute `enrolled = lt.enrolled ?? null` and `poolEnr` (see
     Decisions). Emit `out.enrolled` (`'—'` or `fmt(n)`) **after `ratePct`**, and
     `out.fiveYearEnrolled` after `fiveYearAccepted` when there is a pooled rate and at least
     one published Enrolled cell in the window.
   - `table`: add the `Enrolled` and `5-yr enrolled` columns.
   - `pairs()`: add both fields to what `--check` compares. Read `pairs()` and the `--write`
     edit list (`valueSpan`, `applyEdits`) first: `--write` must be able to **insert** a
     field that a card file does not have yet, in the position above.
   - Update the header comment (line 1–70) to describe the two fields and the blank rule.
   - Run `npm run nc:write`, then `npm run check:ncsource`, `npm run check:ncsuper` and
     `npm run check:ncrows`. All three must pass. Confirm by eye on one card file that
     `enrolled` sits after `ratePct`.

6. **English chrome keys** in `src/locales/en.json`:
   - `tables.ncEnrolled`: `"Enrolled"`.
   - `tables.ncFiveYearCountsEnrolled`:
     `"{{applied}} applied · {{accepted}} in · {{enrolled}} enrolled"`.
   - `tables.ncEnrolledNote`: default wording, `"Enrolled is how many of this school’s
     seniors started at that university in Fall {{term}}. One student can be accepted by
     several universities and enrolls at one. A dash means the state’s dashboard shows no
     enrolled count for that fall."` Swap the last sentence if step 2 found a withholding
     rule.
   - `compare.ncAdmitCellEnrolled`: `"Enrolled: {{enrolled}} — students from {{school}} who
     started at {{university}} in Fall {{term}}"`.
   Keep every sentence under 30 words (the plain-language hook runs on this file).

7. **Card component.** `src/components/CollegeSupport.tsx`, `NcAdmissionsBody`:
   - Add the `<th>` (`cs-th cs-th-count`) and `<td>` (`cs-td cs-td-count`,
     `data-label={t('tables.ncEnrolled')}`) after Accepted. Render `u.enrolled ?? '—'`; a
     `—` takes the `text-muted` class.
   - In the 5-yr cell, use `tables.ncFiveYearCountsEnrolled` when `u.fiveYearEnrolled` is
     set, else the existing key.
   - After `{data.methodNote && <Note … />}`, render
     `<Note text={t('tables.ncEnrolledNote', { term: data.latestTerm })} />` when
     `data.latestTerm` is set and any university has an `enrolled` field.
   - Match the design from step 3. Figures in the note and tip must read left to right in
     `fa`/`ar`: use the same isolate helper the neighboring chrome figures use.

8. **Styles.** `src/index.css`: widen `.cs-nc-ledger`'s `min-width` at the mid breakpoint
   for the extra 80px column, and fit three count cells in the ≤600px stacked layout as the
   design shows. Do not change `.cs-td-count` outside `.cs-nc-ledger`.

9. **Compare tip.** `src/pages/Compare.tsx`: `ncAdmitFor()` also returns `enrolled`
   (`u.enrolled`). In the cell tip, add a third `tip-body` line with
   `compare.ncAdmitCellEnrolled`, through `localizeMoneyText()` like the other two, only when
   `enrolled` is set and is not `'—'`.

10. **Docs that describe the card.**
    - `scripts/gen_data_schema.mjs`, the `ncAdmissions` rule block (line ~533): add that the
      card shows a count-only Enrolled column, that `—` is not published and never zero, and
      that no yield percent is shown. Then `npm run schema` and `npm run check:schema`.
    - `scripts/data_dependents.json` (lines ~80–82): name the Enrolled column, the five-year
      enrolled figure and the Compare tip line.
    - `CLAUDE.md`, "NC university admissions data": change "applied / accepted / admit rate"
      to include enrolled, in one sentence.
    - `.claude/skills/nc-admissions-refresh/SKILL.md` and `nc-admissions-data/SKILL.md`: if
      either lists the card's columns or what `nc:report` prints, add Enrolled. **If either
      skill file is edited,** update `.claude/SKILLS.md` and
      `.claude/docs/skills-guide.html` in this PR and republish the guide to
      <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV> (procedure: `SKILLS.md`,
      *Maintaining this index*).

11. **Ingest.** Run the `ingest-source-material` skill for the changed records. If
    `src/data/schools.json` shows a large reorder, restore HEAD order.

12. **Build and browser checks** (see Verification), then commit with explicit paths and
    push. Verify the push with `git rev-parse HEAD` against `git ls-remote`.

13. **Re-capture the design** from the built app for the two files in step 3
    (`design:capture` → write → `design:verify`; commands under *College Support* and
    *Compare Schools* in `.claude/docs/design-sync.md`). Update that doc's row for each file.

14. **Open the PR** (`--body-file`), set the INDEX row to `English shipped`.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Nothing below
runs until they confirm the English version is what they want.

### Phase 2 — Every other locale

UI chrome only. No overlay work: this plan changes no research prose.

1. **Translate the six keys** (see Implementation notes → *Phase 2 key list*) into the nine non-English catalogs named by `TRANSLATED`
   in `src/lib/i18n.ts` (today `es`, `bn`, `ht`, `te`, `fr`, `fa`, `it`, `hi`, `ar`; re-read
   the list). Mirror each locale's existing wording for `tables.ncAccepted`,
   `tables.ncFiveYearCounts` and `compare.ncAdmitCellAdmitted`. Interpolation tokens stay
   exactly as written. Dates and terms follow `src/data/overlays/NOTES.md`.
2. **Re-run the checks** in Verification, Phase 2.
3. **Re-capture is not needed** (the design files are English). Merge the PR
   (`gh pr merge --squash --delete-branch`), check out `main`, pull, set the INDEX row to
   `Implemented`, and tell the user it is merged and ready to deploy when they want.

## Files touched

| File | Change |
|---|---|
| `scripts/nc_admissions.mjs` | edit — derive, check and write `enrolled` and `fiveYearEnrolled`; two Derived-table columns |
| `src/data/collegeSupport.ts` | edit — two optional fields on `NcUniversity` |
| `src/data/collegeSupportPrograms/<slug>.ts` (11) | written by `nc:write` — two fields per university |
| `source-material/college-support/<slug>/…UNC System Admissions.md` (11) | written by `nc:write` — Derived figures table; one gets a Method entry |
| `scripts/i18n_fields.mjs` | edit — two path entries |
| `src/components/CollegeSupport.tsx` | edit — column, five-year line, note |
| `src/index.css` | edit — `.cs-nc-ledger` widths and stacked layout |
| `src/pages/Compare.tsx` | edit — third cell-tip line |
| `src/locales/en.json` | edit — six keys (Phase 1; see *Phase 2 key list*) |
| `src/locales/{es,bn,ht,te,fr,fa,it,hi,ar}.json` | edit — six keys (Phase 2; see *Phase 2 key list*) |
| `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | edit + regenerate |
| `scripts/data_dependents.json`, `CLAUDE.md`, `.claude/docs/design-sync.md` | edit — descriptions |
| `.claude/docs/*` notes, `src/data/schools.json` | regenerated by ingest |
| `.claude/plans/INDEX.md`, this file | status and PR |

## Verification

### Phase 1 — English

- [ ] `npm run check:ncsource` — OK, and its count of compared figures is higher than
      before the change (it now holds the new fields).
- [ ] **Negative test:** change one `enrolled` value in one card file by hand,
      run `npm run check:ncsource`, confirm it fails **naming that field**, then restore the
      file with `git checkout`.
- [ ] `npm run check:ncsuper` and `npm run check:ncrows` — pass.
- [ ] `npx tsc -b` — clean.
- [ ] `npm run build` — succeeds (covers `check:schema`, `check:chrome`, `check:live`,
      `check:runtime`, `check:consistency`, `check:cardlink`).
- [ ] `npm run build && npx vite preview`, then in a browser:
      - `/school/charlotte-catholic/#college-support/admission-rates-at-the-top-nc-public-universities`
        shows the Enrolled column, a `—` on the UNC Greensboro row, and the note.
      - `/school/providence-day/#college-support/admission-rates-at-the-top-nc-public-universities`:
        each Enrolled figure matches the record's `| Enrolled |` row, F2026 column.
      - `/compare/?topic=college-support`: an `nc-admit` cell tip shows three lines; a school
        with a `—` shows two.
- [ ] `npm run audit:mobile` (log to a file, never through `tail`) — no overflow at
      320/360/390px with the card open.
- [ ] `npm run design:verify` for both re-captured files — byte for byte.

### Phase 2 — Locales

- [ ] `npm run check:chrome` — no key missing in any of the ten catalogs.
- [ ] `npm run build` — succeeds.
- [ ] `npm run audit:daterender` and `npm run audit:moneyrender` (default scope) — clean.
- [ ] In a browser, the card in `es`, `fa` and `hi`: the header, five-year line, note and
      Compare tip are translated; in `fa` the figures and "Fall 2026" term read left to
      right; in `hi` the digits match the English card.

## Risks

| Risk | Mitigation |
|---|---|
| `enrolled` written between `accepted` and `rate` blinds `check:ncsuper` | Write it after `ratePct`; run `check:ncsuper`; eyeball one file |
| `--write` cannot insert a field the card file lacks | Read `applyEdits`/`valueSpan` first; extend to insert; verify on one school with `--school` before all 11 |
| A `—` reads as "zero" or "unknown" to a parent | The note under the table says what a dash means; step 2 picks the wording from the dashboard |
| Seven columns overflow at tablet and phone widths | Design the stacked layout first; `audit:mobile` with the card open |
| The pooled enrolled count undercounts if a blank hides a real number | Same rule the pooled rate uses; the note says which falls are counted |
| The next fall refresh forgets the new fields | They are derived by `nc:write` and held by `check:ncsource`, so a refresh carries them without a hand edit |

## Open questions

- **Does a blank Enrolled cell mean zero or withheld?** Owner: `/implement`, step 2.
  **Default:** print `—` and use the default note wording.
- **Should the five-year enrolled count be hidden when any fall in its window is blank?**
  Owner: the user, at the English review. **Default:** show it, counting published falls only.

## Implementation notes

Phase 1 built 2026-12-03 on `feat/ncenrolled`.

- **Step 2 finding: a blank Enrolled cell is zero enrolled.** The *About the Dashboard* tab
  has no rule on small or withheld counts. Charlotte Catholic × UNC Greensboro shows a blank
  Enrolled cell in Fall 2019 and Fall 2026, and in both columns the dashboard's own
  `Yield Rate (Enrolled/Admitted)` row reads `0.0%`; counts of 1 are printed elsewhere.
  Recorded as a dated `## Method` entry in the Charlotte Catholic record. The card still
  prints `—` (plan decision), but **the user chose the note's last sentence to say so**
  (2026-12-03): "A dash means the state’s dashboard lists no students from this school as
  enrolled that fall." (replacing the default "shows no enrolled count for that fall").
- **Five-year enrolled with a blank fall in the window: shown** (user, 2026-12-03, the
  plan's default), summing the published falls.
- **The 5-yr column is 180px, not 110px** (step 8, user-approved with the design). With
  three counts the 110px track wrapped the line mid-phrase ("· 90 / enrolled"); 180px keeps
  it on one line. The mid-breakpoint `min-width` is therefore 820px (660 + 80 for Enrolled
  + 70 for the wider 5-yr track), not 740px. `.cs-5yr-note` stays `nowrap` at desktop.
- **Added at the user's request (2026-12-03): an "Enrolled: N" line under each nc-admit
  Compare cell**, below `admitted / applied`, 12px muted (`.mark-sub-enrolled`), new chrome
  key `compare.ncAdmitCellEnrolledLine` ("Enrolled: {{enrolled}}"). A blank cell reads
  "Enrolled: —", never 0, so every school in a row has the same three lines; the hover
  tip still omits its Enrolled line when the count is a dash. This changes the plan's
  decision that "the cell's value and sub-line do not change" only by adding a separate,
  labelled line: the value and the `admitted / applied` line are untouched, so the fraction
  is still never read as three numbers. Designed first in `Compare Schools.dc.html`, then
  built. Phase 2 therefore translates **five** keys, not four.
- **No isolate helper was needed** (step 7). The neighbouring chrome figures (the
  `ncFiveYearCounts` line, `sections.ncLedgerTerm`, the cell tips) interpolate single
  figures without an isolate; the new keys do the same. Phase 2's `fa` browser check covers it.
- **Neither NC skill was edited** (step 10): neither lists the card's columns or the fields
  `nc:report` prints (it prints any changed field generically). So `SKILLS.md` and the
  Skills Guide artifact are unchanged.
- **`check:ncsource` count: 825 → 957** (two fields × six universities × 11 schools). 825 is
  the structural count of the old `pairs()` (75 per school); the old script could not be run
  against `main`'s data in isolation. The negative test (Cannon × UNC-Chapel Hill `enrolled`
  set to `999`) failed naming `cannon: unc-chapel-hill.enrolled`, exit 1, then restored.
- **`DATA-SCHEMA.md` rule count:** the `ncAdmissions` block said "Four rules" over five
  bullets; with the new Enrolled bullet it now says "Six".
- **Design files.** Both were designed in the project before the build (written through a
  helper agent because the write API takes inline data only; each verified byte for byte by
  `design:verify`). Re-captured from the built app: College Support at `92dd81f6` (after both review passes changed its note), Compare at `de39229f`. The standard Compare
  capture folds the six nc-admit rows into "+11 more in the app" (an unfolded capture is
  87.7 KB, over the largest proven write), so the re-captured `Compare Schools.dc.html`
  carries a labelled block with the six nc-admit rows taken verbatim from an unfolded
  capture of the same build, plus the two cell tips shown open (tips are popovers, which a
  static capture drops). `app-css/` chunks 2–4 were re-written for the new rules.
- **Step 14: the PR is not opened in Phase 1.** `/implement` keeps a two-phase plan's branch
  open across the English review and opens one PR after Phase 2; the branch is pushed.

### Adversarial review 2026-12-03

**Pass 1** (commit reviewed `1be23eb0`): 6 found, 6 confirmed, 0 rejected, 6 fixed, 0 declined.

- #1 (R1) must-fix: `design-sync.md` not updated for the re-capture (step 13). **Fixed**: both
  rows, both capture commands (Compare now `--card-links off` plus the nc-admit splice
  procedure) and a drift note.
- #2 (R2) should-fix: records and the refresh skill said every `—` is "not published, never
  zero", against the step-2 finding. **Fixed**: each record's intro and the skill (lines 51,
  239) now say a blank Enrolled cell is no students enrolled, still recorded `—`. The skill
  change was outside the plan's scope; `SKILLS.md` and the Skills Guide artifact were updated
  and republished (version 3) in the same branch.
- #3 (R3) should-fix: the note said "this school’s seniors", but the scrape counts recent and
  earlier graduates. **Fixed**: "how many students from this school started at that
  university".
- #4 (R4) should-fix: "Enrolled: —" under 14 Compare cells with no explanation. **Fixed**: the
  nc-admit row tip (`compare.ncAdmitTip`) now ends "Beneath each rate: admitted / applied,
  then how many enrolled. A dash means the state’s dashboard lists none." That edits an
  existing key, so Phase 2 re-translates it in all nine catalogs (six keys in all, not five).
- #5 (R5) minor: a university whose five falls were all blank dropped "· N enrolled".
  **Fixed**: `fiveYearEnrolled` is `'—'` then, printed "· — enrolled" (Davidson Day ×2,
  Gaston Day ×1). This replaces the plan's "omitted when every cell is `—`".
- #6 (R6) minor: the records' Derived-figures intro did not explain the new columns.
  **Fixed**: one sentence per record.

**Pass 2** (fix diff `1be23eb0..d13ba67c`): 4 found, 4 confirmed, 0 rejected, 4 fixed, 0
declined. These fixes were re-reviewed in a third pass at the developer's request (below).

- #1 (R1) must-fix: the project's College Support file was still the `de39229f` capture with
  the old "seniors" note. That upload had been held until after pass 2 on purpose, to
  upload once. **Fixed**: re-captured at `92dd81f6` (76,370 bytes, after the #4 note change)
  and uploaded; `design-sync.md` and these notes point at `92dd81f6`.
- #2 (R2) must-fix: the project's `As Built - Index.md` had no `ncenrolled` note. **Fixed**:
  the College Support and Compare rows and a refresh paragraph.
- #3 (R3) should-fix: `nc-admissions-data/reference/METHOD.md` still called the 0.0% yield a
  computation "from a missing numerator" with no meaning, and said "Enrolled does not feed
  the card". **Fixed** at both spots; `SKILLS.md`'s `nc-admissions-data` entry dated. The
  Skills Guide was not republished: no text in it changes (its `nc-admissions-data` entry
  says nothing about blank cells or the card's columns).
- #4 (R4) minor: the "· — enrolled" 5-yr dash was explained only by a note about "that fall".
  **Fixed**: the note now ends "…enrolled that fall, or, in the 5-yr column, in any of those
  five falls."

**Pass 3, requested by the developer** (beyond `/implement`'s two-pass cap; fix diff
`d13ba67c..0dfea9cd`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined. All four
pass-2 fixes were found right, including both Claude Design writes. The three findings were
minor and docs-only; their fixes are **fixed, not re-reviewed**.

- #1 (R1) minor: *Files touched* still said "four keys". **Fixed**: six.
- #2 (R2) minor: this record still said the pass-2 fixes were not re-reviewed. **Fixed**:
  this entry.
- #3 (R3) minor: `METHOD.md`'s trap box said the 0.0% yield "computes from a missing
  numerator", against the new meaning beside it. **Fixed**: "reads 0.0% under the blank".

### Phase 2 key list

Translate exactly these six `src/locales/en.json` keys into the nine catalogs in
`TRANSLATED`. Five are new; `compare.ncAdmitTip` is an existing key whose English changed
(review pass 1 #4), so its current translation in every catalog is stale.

- `tables.ncEnrolled`
- `tables.ncFiveYearCountsEnrolled`
- `tables.ncEnrolledNote`
- `compare.ncAdmitCellEnrolled`
- `compare.ncAdmitCellEnrolledLine`
- `compare.ncAdmitTip` (changed)

`check:chrome` cannot see a stale translation of a changed key, so check `compare.ncAdmitTip`
in each catalog by hand. No overlay (prose) work: the plan adds no research prose.


### Phase 2 — 2026-12-03

Built as planned, no deviation. The five new keys were inserted beside their English
neighbours in all nine catalogs, and `compare.ncAdmitTip` was updated by hand in each
(the old "admitted / applied." tail replaced with the enrolled clause and the dash
sentence). Enrolled is rendered es *Matriculados*, fr *Inscrits*, it *Iscritti*,
ht *Enskri*, bn *নথিভুক্ত*, te *చేరినవారు*, hi *नामांकित*, fa *ثبت‌نام‌شدگان*, ar *المسجلون*;
the note names each locale's own 5-yr header. Interpolation tokens were asserted equal to
English per key. Checks: `check:chrome` 0, `npm run build` 0, browser probe in `es`, `fa`,
`hi` (card header, five-year line, note, row tip, 62 per-cell Enrolled lines each; `fa`
percentages isolated, `hi` digits Western and equal to English).
`audit:moneyrender` and `audit:daterender` (full sweep, render code changed) — clean in
every locale.
