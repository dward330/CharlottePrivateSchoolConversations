---
name: lsentrance
title: Learning Support "Entrance testing" row — an ADMISSIONS chip instead of "in-house, included"
status: implemented
phases: 2
created: 2026-12-19
branch: feat/lsentrance
prs: [600]
---

# Learning Support "Entrance testing" row — an ADMISSIONS chip

## Goal

Every school's Services at a Glance "Entrance testing" row is coded `IH` ("in-house staff,
included"), and its Compare cell reads `Included` ("in-house, part of tuition"). The schools'
own pages do not support that claim:

- the ISEE (Providence Day, Country Day, Davidson Day) is a national test, run and billed by
  its publisher, and none of these schools' pages says the school pays for it;
- Charlotte Catholic's pages say only that 9th-grade course placement uses "High School
  Placement test results", not who gives the test or what it costs;
- Country Day's younger applicants see a psychologist: "These tests need to be scheduled
  directly with the psychologist";
- Cannon names no one and publishes no testing fee (re-read live 2026-12-19: Apply to Cannon,
  Admission FAQs, Tuition & Affordability).

What every school's pages do support is that the test is **a step in applying**. So the row
gets its own code, `ADM`, for every school: chip **ADMISSIONS**, legend "a step in applying to
the school, not a learning-support service", Compare cell **Part of admissions**.

Done when every school's Entrance testing row shows the ADMISSIONS chip with its legend, the
Compare row reads `Part of admissions` for all six schools with the key explaining it, and the
build passes.

## Context

Raised as review finding R4 of plan `cannonadmissions`; the user chose this fix over a
per-school recode on 2026-12-19 ("Relabel the row"). A recode was rejected because one code per
row cannot hold a school whose tests come from two providers (in-house Gesell plus an outside
ISEE), and most schools would have landed on a NOT STATED chip beside a line naming the tests.

- Codes: `LearningCode` in `src/data/learningSupport.ts`; chip and legend in
  `src/components/LearningSupport.tsx` (`CodeChip` tone, `LEGEND_ORDER`); chip CSS
  `.ls-code[data-tone=…]` in `src/index.css`.
- Chrome: `learning.code.*`, `learning.legend.*` and `compare.lsKeyCodes` in
  `src/locales/en.json`.
- Compare: `ls-entrance-testing` in `src/data/metricValues.ts`, held to the cards by
  `scripts/check_ls_compare_rows.mjs` (`VOCAB`).
- Rules text: `src/data/learningSupport/README.md`, `scripts/gen_data_schema.mjs` (→
  `DATA-SCHEMA.md`); `scripts/gen_learning_episode.mjs` speaks codes (the Entrance testing row
  never reaches an episode, but its code map should know every code).

## Decisions

- **`ADM` is used only on the Entrance testing row.** README and the schema doc say so. No
  other row may use it.
- **Tone `adm`: the plain chip** (base `.ls-code` border, text colour, no fill), so it reads
  apart from the filled `IH`, the ink-outlined fee chip, the grey `RF` and the dashed NOT STATED.
- **Legend position:** after `NS` in `LEGEND_ORDER`, so the delivery codes stay together.
- **Compare tint:** `Part of admissions` is unranked under `compareAs: 'included'`, so the row
  draws no tint. The row keeps `compareAs: 'included'` (the check requires it of rows 3–16).
- **The detail lines are unchanged.** Each already names the school's tests in its own words.
- **The tally ("N published · N not stated") counts ADM as published**, as it did IH.

## Approvals needed

UX change (new chip, legend line and Compare key wording): approved by the user 2026-12-19
("Relabel the row (Recommended)"). Design first in the design project.

## Steps

### Phase 1 — English

1. **Design.** In the design project (slug `61c27c59-5840-4642-8db0-3a225d662262`), edit
   `project/Learning Support Section Redesign.dc.html` (Country Day's Entrance testing chip →
   ADMISSIONS, its legend line) and `project/Compare Schools - Learning Support.dc.html` (the six
   Entrance testing cells → Part of admissions, the key line).
2. Add `'ADM'` to `LearningCode`, with its doc line.
3. `CodeChip`: `ADM` → tone `adm`; `LEGEND_ORDER` gains `ADM` last; CSS needs no rule (the
   base chip), but add a comment naming the tone.
4. `en.json`: `learning.code.ADM` "ADMISSIONS", `learning.legend.ADM` "a step in applying to
   the school, not a learning-support service", and `compare.lsKeyCodes` gains
   "· <b>Part of admissions</b>: a step in applying, not a support service".
5. The six data files: Entrance testing `code: 'ADM'`.
6. `metricValues.ts`: `ls-entrance-testing` values → `Part of admissions` ×6; the row `note`
   reworded to "Tests the school asks applicants to take. This is about admission, not about
   finding a learning need." (review pass 1, #1: "gives applicants" implied the school
   administers the tests).
7. `check_ls_compare_rows.mjs`: `VOCAB.ADM = 'Part of admissions'`; assert that `ADM` appears
   only on the Entrance testing service row.
8. README, `gen_data_schema.mjs` (then `npm run schema`), `gen_learning_episode.mjs` code map.
9. Verify (below), browser check, adversarial review, then re-capture both design files from the
   built app (`design:capture` → `publish_files` → `design:verify`).
10. Stop for the user's review of the English.

### Phase 2 — Every other locale

The three chrome keys (`learning.code.ADM`, `learning.legend.ADM`, `compare.lsKeyCodes`) go
into the nine other catalogs. Two `metric-values` units go into the overlays by splice: the six
`Part of admissions` values (one unit) and the reworded row note, which replaces the old note's
unit (stamp `e9c3f64c`, dropped). Start the note from its previous translation and change only
what changed. The old `Included` unit stays: other rows still use it.

Until Phase 2 lands, `check:live` fails in all nine locales on the old note's stamp, and every
gate after it in `npm run build` is run on its own. No PR opens before Phase 2.

## Verification

- `npx tsc -b`, `npm run build` (includes `check:lsrows`, `check:schema`, `check:chrome`,
  `check:live`, `check:runtime`).
- Negative test: an `ADM` code on a non-Entrance row fails `check:lsrows`; restored byte for byte.
- Browser: one school page (Services at a Glance shows ADMISSIONS + its legend) and Compare
  (Learning Support) in English; `audit:mobile` scoped.
- Phase 2: `check:runtime`, `check:live`, `check:chrome`, `i18n:leaks`, spot-check es / hi / fa.

## Implementation notes

### Phase 1 build, 2026-12-19

- **Design first:** both design files edited in the project (version `1797693206-52b3`), then
  built to them.
- **Compare note reworded** (review pass 1, #1): "Tests the school gives applicants" →
  "Tests the school asks applicants to take". So `npm run build` stops at `check:live` in
  Phase 1: the old note's nine translations (stamp `e9c3f64c`) no longer match live English.
  Every gate after it (`check:chrome`, `check:runtime`, `check:moneytext`, `check:dates`,
  `check:spans`, `check:news`, `check:photos`, `check:cardlink`, `check:newcontent`) was run
  on its own and passed. Phase 2 re-translates the note.
- **Negative test:** in a copy of the data folder (`LS_DIR`), Cannon's Testing accommodations
  coded `ADM` and its Entrance testing coded `IH` gave four findings (both new rule messages and
  both CODE LINK mismatches), exit 1; the real data passes (16 rows × 6 schools).
- **Browser:** Country Day, Cannon and Hickory Grove show the plain ADMISSIONS chip and its
  legend line; Compare shows `Part of admissions` ×6 with no tint and the key line.
  `audit:mobile` (full sweep, forced by the component and CSS change): no broken card, no page
  overflow. `audit:daterender` and `audit:moneyrender` were not run: a chip label holds no
  date or money.
- **Skill brief** (review pass 1, #2): `research-brief.md` names `ADM`; SKILLS.md and the Skills
  Guide (source and artifact) updated in the same PR.
- **Design re-capture:** both files re-captured from the built app at `f40f57f3` (Learning
  Support Section Redesign 33,683 bytes; Compare Schools - Learning Support 40,848 bytes),
  written to the project (version `1797694118-aa2a`) and verified byte for byte with
  `design:verify`; the four `app-css/` chunks were unchanged.

### Adversarial review 2026-12-19

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (whole branch, `38d3cb01`) | 3 | 2 | 1 | 2 | 0 |
| 2 (`38d3cb01..f40f57f3`) | 2 | 1 | 1 | 1 | 0 |
| 3 (`f40f57f3..2ff60d53`) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: pass 3 fixed nothing and nothing changed after it | | | | |

Pass 1:
- #1 (R1) raised to should-fix, fixed: the Compare note "Tests the school gives applicants"
  implied the school administers the tests; now "Tests the school asks applicants to take".
- #2 (R2) minor, fixed: the `/learning-support` research brief names `ADM` for the row;
  SKILLS.md and the Skills Guide updated.
- R3 rejected: a missing Entrance testing row is already a CODE LINK finding.

Pass 2:
- #1 (R1) set to should-fix, fixed: the plan now records the reworded note, its dropped stamp
  and the Phase 1 `check:live` state.
- R2 rejected: the design re-capture was already made from the fixed build and queued for after
  the pass (done above).

Fixed, not re-reviewed: none. Open: none.

### Phase 2, 2026-12-19

English approved by the user ("looks good"). Phase 1 was not rebuilt.

- **Splice:** `metric-values` per locale: 1,684 kept, 2 added (`3dac43f5` "Part of admissions",
  `95f21272` the reworded note), 1 dropped (`e9c3f64c`, the old note). The note started from its
  previous translation, with only its first sentence changed.
- **Chrome:** `learning.code.ADM`, `learning.legend.ADM` and the new segment of
  `compare.lsKeyCodes` added to the nine catalogs, worded from each locale's own renderings of
  "Admissions" (`topics.admissions`) and the existing legend and key lines; fr keeps its
  ` : ` spacing.
- **Checks:** `check:live` and `check:runtime` resolve in all 9 (`check:live` was red in Phase 1
  by design); `check:chrome`, `check:dates`, `check:fr`, `check:lsrows` pass; `check:digits`
  0 of 18 units to review; `i18n:leaks` flags none of the new strings in any locale;
  `npm run build` exit 0.
- **Spot-check** (headless Chrome, Cannon's Services card and Compare): es ADMISIONES /
  Parte de la admisión, hi प्रवेश / प्रवेश का हिस्सा, fa پذیرش / بخشی از پذیرش (RTL); the legend
  and the note translated, no English left from these strings.
