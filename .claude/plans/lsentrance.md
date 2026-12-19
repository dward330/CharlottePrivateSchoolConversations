---
name: lsentrance
title: Learning Support "Entrance testing" row — an ADMISSIONS chip instead of "in-house, included"
status: in-progress
phases: 2
created: 2026-12-19
branch: feat/lsentrance
prs: []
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
   unchanged.
7. `check_ls_compare_rows.mjs`: `VOCAB.ADM = 'Part of admissions'`; assert that `ADM` appears
   only on the Entrance testing service row.
8. README, `gen_data_schema.mjs` (then `npm run schema`), `gen_learning_episode.mjs` code map.
9. Verify (below), browser check, adversarial review, then re-capture both design files from the
   built app (`design:capture` → `publish_files` → `design:verify`).
10. Stop for the user's review of the English.

### Phase 2 — Every other locale

The three chrome keys (`learning.code.ADM`, `learning.legend.ADM`, `compare.lsKeyCodes`) go
into the nine other catalogs; the six `Part of admissions` Compare values go into the
`metric-values` overlays by splice (one new unit), dropping the old `Included` unit only where it
is no longer used (it still is, on other rows).

## Verification

- `npx tsc -b`, `npm run build` (includes `check:lsrows`, `check:schema`, `check:chrome`,
  `check:live`, `check:runtime`).
- Negative test: an `ADM` code on a non-Entrance row fails `check:lsrows`; restored byte for byte.
- Browser: one school page (Services at a Glance shows ADMISSIONS + its legend) and Compare
  (Learning Support) in English; `audit:mobile` scoped.
- Phase 2: `check:runtime`, `check:live`, `check:chrome`, `i18n:leaks`, spot-check es / hi / fa.

## Implementation notes
