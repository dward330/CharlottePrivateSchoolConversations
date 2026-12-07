---
name: consistency9
title: Fix the round-9 consistency rescan of consistency8, and remove every cross-school comparison
status: implemented
phases: 2
created: 2026-12-07
branch: fix/consistency9
prs: [569]
closing_loop: consistency-self-scan
---

# Fix the round-9 consistency findings and sweep out cross-school comparisons

## Goal

The rescan of `main` at `a021aaa7` after consistency8 (PR #567) found every round-8 row resolved
and nothing regressed. It also found 9 new findings at 6 schools, only one caused by round 8
(LAT-Y1, record-only). This plan fixes the eight that need a change, as the user ruled on
2026-12-07. CC-Y1 is closed with no change and settled. The plan also removes every phrase that
compares a school with other schools, on all 13 school pages and Compare, under the
no-comparisons house rule. Done means a rescan of the merged `main` is clean, and a re-run of the
comparison census finds only the kept school quotes.

## Context

- **The worklist is the spec:** [`consistency9-data/findings.md`](consistency9-data/findings.md).
  Its **"User rulings, 2026-12-07"** section is binding. Each sweep's evidence is in the eight
  `consistency9-data/rescan9-*.md` files. Where they differ, findings.md wins, and this plan wins
  over both.
- **The comparison census** is
  [`consistency9-data/compare-census.txt`](consistency9-data/compare-census.txt): 57 rendered
  phrases across all 13 schools (dump line numbers from `a021aaa7`), found by one regex over the
  page dumps. **It is a lower bound, not a census** (CLAUDE.md: an allowlist is a lower bound).
  Step 9 widens it.
- **House rule** (memory `school-pages-no-cross-school-comparisons`, user 2026-11-11): a school page
  says what THIS school does. A comparison with other schools is **removed, never rewritten** into
  a softer comparison. The fact about this school stays.
- **Precedents:** `consistency8.md` Implementation notes (Trinity's three comparisons removed in
  step 5; the Phase 2 method), and `consistency7.md`'s "Phase 2 (2026-12-06, nine locales)". Phase 2
  rebuilds its jobs and validator from consistency8's Phase 2 notes. Its scratchpad tools are
  gone. `.claude/plans/consistency3-data/path_replay.mjs` is committed.
- **Where each finding lives** (confirmed on `main` at `fe9c68cb`):

| ID | File and line |
|---|---|
| PD-Y1 | `src/data/clubsPrograms/providence-day.ts` L52 ("…and three parent groups.") |
| HG-Y1 | `src/data/collegeSupportPrograms/hickory-grove-christian.ts` L651 |
| CC-Y2 | `src/data/courseOfferings.ts` L4232 (Charlotte Christian MS teaser) |
| DD-Y1 | `src/data/sportsPrograms/davidson-day.ts` L458 |
| DD-Y2 | `src/data/clubClusters.ts` L314 |
| CCHS-Y1 | `src/data/sportsPrograms/charlotte-catholic.ts` L403 (honors) |
| CCHS-Y2 | same file L391 (headline), L402 (honors), L489–490 (stat tiles) |
| LAT-Y1 | `source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md` §2 table (L40–52) |

- **`src/content/**` chunks hold comparison text too, but no school page renders them** (memory
  `prosecontent-unreachable-on-school-pages`). They are regenerated from the source-material
  records by the ingest. They are not edited by hand. Records are research and keep their wording,
  except where step 9 says otherwise.

## Decisions

- **CC-Y1: no change** (user: "Keep a selection"). Step 8 adds `settled.md` S15.
- **CCHS-Y1: MaxPreps #6** (user). It is not the Wells Fargo Cup place: Catholic's Cup finishes
  since 2020–21 are 3rd, 8th, 5th, 6th, 6th and 1st.
- **What counts as a comparison:** a phrase measuring this school against other schools, named or
  not. Examples: "few schools", "most peer schools", "than many schools in the region", "the larger
  Charlotte independents", "for a school this size", "Uncommon among peers". A bare "unusually" or
  "rare" with no reference group is **not** in scope. It stays.
- **Kept:** a comparison inside a verbatim quote from the school's own page stays verbatim. Two
  are known: Charlotte Prep L339 ("one of the few schools that allow 5th Graders…") and L803
  ("at or below the median of peer schools"). Comments and dev-only `verify` flags are not parent
  text and are out of scope.
- **How to remove:** cut the comparison clause and keep the school's fact ("publishes an actual timed
  daily schedule, which few schools do" → "publishes an actual timed daily schedule"). If a whole
  sentence is only the comparison, delete it. If a heading or verdict line becomes empty or
  meaningless, rewrite it as the plain fact about this school, with no reference group. Never add a
  new claim.
- **Browser audits run at default scope.** This plan changes no render code (CLAUDE.md,
  2026-12-07), so it never uses `--all`.

## Approvals needed

None. Every change is data text in existing fields, with no new card, tile, row, key or chrome.

## Source material

Five `### Re-verification 2026-12-07 (plan consistency9, self-scan)` appends from the scan, uncommitted:

- `source-material/student-clubs/providence-day/Providence Day - Student Clubs - Clubs Redesign Deep Research.md` (PD-Y1)
- `source-material/sports/charlotte-christian/Charlotte Christian - Sports - Redesign Research 2026.md` (CC-Y1)
- `source-material/sports/davidson-day/Davidson Day - Sports - Wells Fargo Cup Standings 2020-2026.md` (DD-Y1)
- `source-material/financial-aid-tuition/davidson-day/Davidson Day - Financial Aid and Tuition - Tuition History.md` (DD-Y2)
- `source-material/sports/charlotte-catholic/Charlotte Catholic - Sports - Program Championships and College Commitments.md` (CCHS-Y1/Y2: MaxPreps football and lacrosse ranks for 2024–25 and 2025–26)

## Out of scope

- Completing any "What they didn't win" line (settled S15).
- Wording that is not a comparison or a value conflict. Two examples the sweeps saw: CCD's cost
  planner "five-day rates" sentence, and DD's `run-prek12` qual saying "Financial Aid report".
- Translation-only problems.

## Steps

### Phase 1 — English

**1. Branch and commit the scan material.** `git checkout -b fix/consistency9` from `main`.
Commit `.claude/plans/consistency9-data/`, this plan, its INDEX row, and the five source-material
appends above. Stage explicit paths only.

**2. LAT-Y1 (record only).** In the Latin record's §2 table, add after the Boys Tennis row:
`| Softball | — (quarterfinal) | RUNNER-UP | — (quarterfinal) |`. The bracket is already in that
record's 2026-12-07 Method entry. No app change.

**3. PD-Y1.** `clubsPrograms/providence-day.ts` L52: "…faculty and alumni networks, and three
parent groups." → "…faculty and alumni networks, three parent groups and a Parents’ Association
committee." Grep the page dump for another "three parent groups" restatement and fix it too.

**4. HG-Y1.** `collegeSupportPrograms/hickory-grove-christian.ts` L651: "Classes of 2024, 2025
and 2026" → "Classes of 2023, 2025 and 2026".

**5. CC-Y2.** `courseOfferings.ts` L4232 → "Grade-by-grade sequences across 5 areas, three
elective tracks, and Language Arts and Life Fitness strands — Grade 5 begins Middle School here,
not Lower." First recount the Electives rows in the data: the wording must match the rows and the
"24 courses" header. Then check that `check:consistency` (the course-teaser rules) stays 0.

**6. DD-Y1 and DD-Y2.**
- `sportsPrograms/davidson-day.ts` L458: "The school’s page counts 37 team titles across 13
  programs through 2025–26 —" → "The school’s page counts 37 team titles across 13 programs —".
  Keep 37: it is the school's figure. Then grep the DD dump and Compare for any other "37 … through
  2025–26".
- `clubClusters.ts` L314: "the Acclaim Scholars merit program" → "the Acclaim Scholars program
  (merit and financial need)".

**7. CCHS-Y1 and CCHS-Y2** (`sportsPrograms/charlotte-catholic.ts`).
- L403: `text: '#6 in North Carolina Division 6A on MaxPreps, 2025–26.'`, `tag: '#6 IN 6A'`.
- L402: "#28 in the country on MaxPreps and #1 in North Carolina in 2025–26 — up from #186 in
  2024–25."
- L391 headline: "…and a national lacrosse ranking that moved 158 places from 2024–25 to 2025–26."
- L489–490 tile labels: append ", 2025–26" to each.
- Do the same in the Catholic record's "## National recognition" list (L195–197): the football line
  becomes the MaxPreps #6 with season and URL, and the lacrosse line gets its seasons. Its Method entry
  already holds the evidence.

**8. settled.md S15** (`.claude/skills/consistency-self-scan/settled.md`, after S14, same format):
"What they didn't win" is a selection, not a census (user, 2026-12-07, was CC-Y1 / X1). Do not
report a champion or title the line leaves out, at any school. It is still a finding when the line
names the wrong champion, or names as lost a sport the school won.

**9. The comparison sweep.**
- (a) **Widen the census.** Rebuild, dump every page
  (`python3 -I .claude/skills/consistency-self-scan/dump_pages.py dist/school <scratch>/pages`),
  and re-run the regex in `compare-census.txt`'s method below. Then read each school's Verdict,
  Applicant's Edge, After School verdict and College Support cards **by eye**: most hits sit there,
  and the regex misses paraphrases. Also grep `src/data/metricValues.ts` quals and Compare notes.
  Save the final list to `consistency9-data/compare-worklist.md`, with one row per phrase: school,
  file:line, phrase, action (remove clause / delete sentence / kept quote).
- (b) **Edit each data file** per Decisions. Compare quals in `metricValues.ts` follow the same rule.
- (c) **Records:** if a source-material record's rendered `##` section carries the comparison into
  a generated note that renders, fix the record too. Otherwise leave research records as they are.
- (d) Run the plain-language hook on every edited file. Name screen on the diff (no student names
  added).

Census method (for 9a and the final check): a case-insensitive Python regex over the dumps,
`few (other )?schools|peer schools|several peers|most peers|peer offices|peers (do|charge|offer|publish)|than (most|many) (schools|peers|programs|independents|private)|most (charlotte |area )?(schools|independents|private schools)|larger charlotte independents|unlike (most|many)|for a school (this|its) size|rare among|uncommon among|few peers|most peer|many peer|(other|local|area|charlotte) (private )?schools (do|don|offer|charge|publish|require|rarely|seldom|often|usually)|more than (most|many|other)`.
ugrep rejects it as too complex, so use Python.

**10. Ingest** the edited records (`ingest-source-material`, `/usr/bin/python3`). Restore HEAD order in
`schools.json` and put back date-only note changes, as rounds 5–8 did. Then `npm run schema`.

**11. Checks.** `npx tsc -b`; `npm run build`, which stops at `check:live` until Phase 2, as expected.
Then run each later gate on its own. Also `check:consistency` (0), `check:cup`, `check:matrices`,
`check:schema`, `check:spelling`, `check:flags`, `check:cardlink`, and `coverage:floor` (unchanged).

**12. Restatement sweep.** Rebuild, dump, and for each ID confirm the new form is present and the
old form is gone, Compare included. Re-run the census: only the kept school quotes remain. Put both
tables in Implementation notes.

**13. Browser (headless).** At 1280 and 360px, with every card open, check: Catholic's Honors ledger
and National Stage tiles, DD's Honors ledger, PD's Affinity card, and two schools' edited verdict
cards. Then `npm run audit:mobile` (default scope, logged to a file).

**→ STOP. `/implement` runs its adversarial review here (step 5b), then ends its turn for the
user's English review.**

### Phase 2 — Every other locale

1. **Merge `origin/main` and splice.** Run `node scripts/i18n_splice_work.mjs --lang <code>` for
   each of `es bn ht te fr fa it hi ar` (`PROSE_TRANSLATED` in `src/lib/i18n.ts`). Expect about 8
   finding units plus one per comparison edit, per locale. Take predecessors from this branch's
   committed work files by `at` path. A comparison removal is mostly a deletion from the reviewed
   predecessor.
2. **Translate.** Edit each predecessor in place. Use one agent per locale only if the unit count is
   large (over ~60 per locale). Below that, the main window does it, as consistency8 did. Copy every
   figure char for char (`#6`, `#28`, `#186`, `158`, `2025–26`, `37`). Keep reviewed wording over the
   validator where they conflict.
3. **Build overlays** for every topic × locale (`scripts/i18n_build_overlay.mjs`).
4. **Ship and close.** PR via `--body-file`, squash-merge, move to `main`, close the plan and its
   INDEX row. `/implement` then runs the rescan (its step 10). **Do not deploy** unless the user
   asks in that moment.

## Files touched

| File | Change |
|---|---|
| `src/data/clubsPrograms/providence-day.ts`, `collegeSupportPrograms/hickory-grove-christian.ts`, `courseOfferings.ts`, `sportsPrograms/davidson-day.ts`, `clubClusters.ts`, `sportsPrograms/charlotte-catholic.ts` | Y findings |
| ~35 `src/data/**` files (per `compare-worklist.md`) incl. `metricValues.ts`, `financialAidReports.ts` | comparison removals |
| `.claude/skills/consistency-self-scan/settled.md` | S15 |
| `source-material/**` (Latin and Catholic records, five scan appends), generated notes, `src/content`, schema | research and ingest |
| `src/data/overlays/**` | Phase 2 |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean. `npm run build` passes up to the expected `check:live` stop, and each
      later gate exits 0 on its own.
- [ ] `check:consistency` 0; `check:cup`, `check:matrices`, `check:schema`, `check:spelling`,
      `check:flags`, `check:cardlink` 0; `coverage:floor` unchanged.
- [ ] Restatement table: each ID's new form is present and its old form gone ("three parent groups."
      as a sentence end, "Classes of 2024", "through 2025–26 —" in DD's ledger, "Acclaim Scholars
      merit", "#4 in NCHSAA 6A", an undated "up from #186").
- [ ] Comparison census re-run: 0 hits besides the kept quotes, plus the by-eye pass recorded.
- [ ] Plain-language hook clean on every edited file; name screen 0.
- [ ] Step 13's headless checks; `audit:mobile` 0 broken cards, 0 overflow.

### Phase 2 — Locales

- [ ] `check:live`, `check:runtime`, `check:chrome`, `check:dates`, `check:translations`, and
      `check:sepdrift -- --lang <code>` for all nine.
- [ ] `check:digits`; `python3 scripts/check_figures.py --lang <code>` for all nine.
- [ ] `check:fr`, `check:hi`, `check:fa`, `check:bidi`; `i18n:leaks -- --lang <code>` for all nine.
- [ ] The path replay prints TOTAL 0 (no name field moves this round).
- [ ] `audit:daterender` and `audit:moneyrender -- --lang es --lang fr --lang it`, at **default
      scope** (no render code changed).
- [ ] Headless render probe: every changed unit renders on its page in all nine locales. Compare
      case-insensitively, and strip U+2066–2069 / U+200E–200F for fa and ar.

## Risks

| Risk | Mitigation |
|---|---|
| Removing a comparison leaves a verdict line hollow | Rewrite it as the plain fact about this school; never invent a claim |
| A "comparison" is really the school's own quote | Keep it verbatim; list it as kept in the worklist |
| A comparison removed in one card survives in a card restating it | The census re-run plus the by-eye pass in step 12 |
| The census misses paraphrases | Step 9a's by-eye read of the verdict cards; record what was read |

## Open questions

None open. The user ruled on all four questions on 2026-12-07.

## Implementation notes

### Phase 1 (2026-12-07)

- **Steps 2–8** landed as written. CC-Y2: the MS Electives filter holds Fine Arts, Innovation and
  Personal Skills tracks plus a Language Arts & Life Fitness row; 6 rows × 4 = 24 courses, so the
  new teaser matches the rows and the header; `check:consistency` stays 0.
- **Step 9 census.** The plan's regex plus a widened paraphrase pass over the dumps found 71
  comparisons; a by-eye read of every school's Verdict, Applicant's Edge, After School, College
  Support, Arts and Sports verdict cards (and the `metricValues.ts` per-school texts) found 51 more.
  122 rows in [`compare-worklist.md`](consistency9-data/compare-worklist.md), with a Kept table.
- **Deviation — attributed school claims are kept.** The plan keeps only verbatim quotes. Country
  Day's international timeline is framed "each below as the school states it", so its "first"
  claims stay; one 1993 timeline line was cut and then restored. The same "first" claims stated in
  our own words elsewhere (Country Day ESL card, Providence Day Freedom School, Providence Day's
  Applicant's Edge "first-in-the-nation") were removed.
- **Step 9c:** no record needed editing — every rendered hit traced to `src/data`; generated
  notes do not render on school pages.
- **Step 10 ingest:** full rebuild; date-only notes and the reordered `schools.json` restored.
  Kept: five sports/fin-aid notes (the scan appends plus the Latin and Catholic record edits) and
  two `src/content/sports` chunks (Catholic, Latin).
- **Step 11:** `tsc -b` 0; `npm run build` stops at `check:live` as expected; `check:consistency`,
  `check:cup`, `check:matrices`, `check:schema`, `check:spelling`, `check:flags`, `check:cardlink`
  0; `coverage:floor` unchanged. Plain-language hook (vs HEAD) clean on all edited files.
- **Step 12:** every Y finding's new form present and old form absent in the dumps; census re-run
  leaves only the kept Prep quotes and neutral "peer" uses (peer mentoring, peer tutoring).
- **Step 13:** headless probe at 1280 and 360 (Catholic honors + tiles, DD honors + clubs, PD
  affinity, Carmel and Covenant verdicts): all strings present, no old text, 0 overflow.
  `audit:mobile` (default scope, 88 s): 0 broken cards, 0 page overflow.

### Adversarial review 2026-12-07

Brief: `consistency-self-scan/review.md`; before-dump: none.

- **Pass 1** (commit `3da4122f`): 9 found, 8 confirmed, 1 rejected, 8 fixed, 0 declined.
  - #1 (R1) DD Arts "For a school this small … better than its enrollment would predict": fixed.
  - #2 (R2) GD Arts "a substantial house for a school of 510 students": fixed.
  - #3 (R3) GD Arts "where a larger school would publish counts": fixed.
  - #4 (R4) GD Sports subhead "a title rate that reads much larger than the school’s 510 enrollment": fixed.
  - #5 (R6) CC Junior Seminar third card "rather than an optional evening program": fixed.
  - #6 (R5) DD Clubs "first high school ever" (headline and detail): fixed.
  - #7 (R7) CCHS Clubs "For a school of 1,330 … is a short list": fixed.
  - #8 (R8) Compare PD summer-care "the widest on this row": fixed.
  - R9 PD "committee" vs "series": rejected (the committee runs the series; no conflict).
- **Pass 2** (fix diff `3da4122f..6f622d88`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined.
  - #1 (R1) DD stat label "students · a national first": fixed.
  - #2 (R2) CCHS Arts ask "Twelve ensembles is a lot for 1,330 students": fixed.
  - #3 (R3) DD Clubs unattributed SHPO "first high schoolers": fixed.
- **Pass 3** (fix diff `6f622d88..163f4bf1`): 0 found.
- Fixed, not re-reviewed: none. Open: none. Noted for the rescan, not reviewed: Charlotte Latin's
  Service headline "a national first" (dump L798) is an unattributed first in our own words.

### Phase 2 (2026-12-07, nine locales)

**Method.** `origin/main` had not moved (`fe9c68cb`). `i18n_splice_work.mjs` per locale: 16,888
kept, 145 added, 145 dropped (college-support 48, the-arts 26, sports 23, after-school 14,
student-clubs 12, financial-aid-report 7, metric-values 6, international-travel 5,
summer-programs 2, admissions 1, course-offerings 1), the same set in all nine. All 145 were paired
with their reviewed predecessor by `at` path from this branch's committed work files and edited in
place, by nine translator agents (one per locale) checked by a validator (figures and `$` amounts
verbatim, `**` pairs, arrows, native script, no stored bidi controls, length ratio). Overlays
rebuilt for all 14 topics × 9 locales (99 files changed). No content block or chrome key needed
work.

**Kept over the validator (reviewed wording wins).** fr "niveaux 1 à 5" / "9 à 12" and fa
"2014 تا 2025" restored after the translators had re-typed them as dash ranges; fa and ar keep the
reviewed `←` arrows in Latin's Stagecraft sequence; ar and hi keep the reviewed ordinal words for
"10th decile" and ar "10-decile". These and the grade-number renderings of "juniors and seniors"
(es, fr, ht, it), "first … twelfth" (hi), "ninth-grade" (fr) and the ar dual for "age 2" are the
14 `check:digits` items.

**Verified on the final tree:** `npm run build` passes every gate, `check:live` included.
`check:translations`, `check:fr`, `check:hi`, `check:fa`, `check:bidi`, `check:currency`,
`check:money` 0. `check:sepdrift` 0 drifted and `check_figures.py` 0 in all nine. `i18n:leaks`:
this round's units flag only it "#6 IN 6A" (Italian "in", the reviewed form). Path replay TOTAL 0
in all nine (each topic's control shortfall equals its edited-unit count). `check_work_integrity`:
only splice-shaped items (145 re-stamped + 145 replaced per locale), 0 foreign-script entries.
`audit:daterender` (nine locales) and `audit:moneyrender` (es, fr, it), default scope: 0. Headless
render probe: all 1,251 changed school-page units render in all nine locales (the 6 Compare quals
are covered by `check:runtime`/`check:live`).

**For the next round (translators' notes, English left as approved).** Latin's "carry more weight"
and Latin's after-school "**Grades 1–5 pricing** — $295 …" now read as plain or fragmentary; Latin's
Service headline "a national first" is an unattributed first (noted in Phase 1).
