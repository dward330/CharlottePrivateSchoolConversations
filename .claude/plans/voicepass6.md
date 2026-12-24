---
name: voicepass6
title: Speak with the school, milder lines 1 of 2 — College Support, High School Placement, Sports, The Arts and eight site labels
status: implemented
phases: 2
created: 2026-12-24
branch: feat/voicepass6
prs: [645]
---

# Speak with the school, milder lines 1 of 2 — College Support, High School Placement, Sports, The Arts and eight site labels

**Read [`voicepass.md`](voicepass.md) first.** Its Context, Decisions, Steps, Verification and Risks
are the method for this batch. Wherever it says batch 1, use batch 6. This file holds only what
differs, plus the notes both milder batches share ([`voicepass7.md`](voicepass7.md) points here).

## Goal

Batches 1 to 5 fixed the lines that clearly pointed a finger at a school. The scan also marked 733
milder lines: stiff, citation-like or audit-sounding, but not accusing ("Four-year counselor
continuity, stated in writing"). 718 were left, and on 2026-12-24 the user asked for a plan to clean
them up. This batch ships 322 rewrites in 320 passages (10,400 words), in English and then nine
languages. It worked when every line reads naturally and no fact moved.

## Context (both milder batches)

- **`mild.json` is gone.** Its rows now sit in `voicepass-data/rewrites.json` as batches 6 and 7, so
  `apply.mjs` runs them unchanged. The old file is in git history (`b726e273`).
- **What changed on the way in:**
  - 19 rows had a stale key because batches 2 to 5 edited their passage. All were re-keyed to
    today's text.
  - V18838 was dropped: batch 4 already shipped that change as X16.
  - Six rewrites were reworded because the first draft shifted the meaning: V6184, V4113, V2505,
    V3348 and V22143 here, V10352 in batch 7.
  - 22 rows, `W1` to `W20` (`W19` is three rows), are new. They fix unclear English that the
    translators noticed and batches 3 to 5 left "for a later pass". W1 is here, the rest in batch 7.
- **Rehearsed while planning**, both batches in order, on a throwaway copy of `b726e273`. All 320
  passages here were placed, and 410 of 413 in batch 7. `tsc -b` and 22 English checks pass, once the
  `artsMatrix.ts` line below is changed. The plain-language report did not get worse. Not rehearsed:
  a browser, the translations and the stamp checks.
- **What was read.** A script compared all 718 pairs: no figure, no bold mark and no 30-word limit
  broke. The 173 rows that carry `flags` were read old against new while planning. **The rest have
  not been read a second time**, so `voicepass.md` step 4 does that.

## Decisions

- **Two batches, not one or five.** Each is about the size of batches 1 to 5 in words, so it can be
  reviewed and translated in one sitting.
- **Six, then seven, one at a time.** Both edit `metricValues.ts` and its overlay.
- **Drop a rewrite rather than force it.** These lines are optional. If a rewrite is no better than
  the original, or loses anything, keep the original and list it in the report.
- **"School page", not "School profile", for the label above a school's name** (V22143, now "School
  dossier"). "School Profile" is already the name of a document that many cards cite.

## Approvals needed

None. The user asked for this work on 2026-12-24 and reviews the English before translation. No card,
section, card title or layout changes, so there is no design step.

## Out of scope

- Everything `voicepass.md` lists, apart from the mild lines themselves.
- Batch 7's areas.
- Trinity's Financial Aid bullets that never show (V19299), a separate fix.
- `audit:moneyrender` not skipping the live Latest News section, a separate fix.

## Steps

### Phase 1 — English

1. **Commit the plan data first:** `rewrites.json`, the removed `mild.json`, `voicepass.md`, both plans
   and `INDEX.md` are uncommitted on `main` when this starts. Take them onto the branch.
2. `voicepass.md` steps 1 and 2 with `--batch 6`. Expect `322 changes in 320 passages; 320 placed, 0
   not placed`, exit 0.
3. In `src/data/artsMatrix.ts`, Carmel's `visualArt.LS` quotes a sentence this batch rewords (V4152).
   Change its first word from `every` to `Every`. Without it `check:matrices` fails. The text is
   evidence for a "Yes" cell and never shows, so it needs no translation.
4. `voicepass.md` steps 4 to 6. 86 rows carry `flags`. The review file is `review-batch6.md`. Put W1
   and V22143 at the top of it.

**→ STOP for the user's review.**

### Phase 2 — Every other locale

1. **Prose:** `voicepass.md` Phase 2. Expected strings per locale: `college-support` 147, `the-arts` 91,
   `sports` 59, `metric-values` 12, `high-school-placement` 3. That is 312. Run the splices one locale at
   a time: they share a temp file.
2. **Chrome:** eight `src/locales/en.json` values change: `nav.footerDisclaimer`, `school.dossierKicker`,
   `sections.gradeTrusted`, and under `highSchoolPlacement` `categoryLinked_one`, `categoryLinked_other`,
   `notAnAdmitRateText`, `acceptanceNotMatriculationText` and `noRankingsText`. Carry each into the other
   nine catalogs. **No check notices a stale one**, so tick them off per locale. Arabic has six
   `categoryLinked_*` forms, not two. Several locales already say "its page" there and need no change.

## Notes for this batch

- **A softer line must not become a guess.** "Not mentioned anywhere" may become "the school does not
  mention one", never "there is probably none".
- **Class-rank lines** (V5567, V6509, V7059) drop "mechanism". Check that each still says the school
  gives no rank.
- **V6184** counts three yearly profiles. Do not write "the last three".
- **V3926b** says the school does not publish outside visual-arts awards. It must not say there are none.
- **V3057** drops "no alumnus is a confirmed pro" at Carmel. The new line still says the names earned
  recruiting honors, so it claims no professional.
- **V22639** ("We do not rank high schools.") and V22634 sit together on the High School Placement card.
  Read them as one passage.

## Files touched

| File | Change |
|---|---|
| `src/data/collegeSupportPrograms/*.ts`, `highSchoolPlacementPrograms/*.ts`, `sportsPrograms/*.ts`, `artsPrograms/*.ts` | edit — reworded prose |
| `src/data/metricValues.ts` | edit — 12 college and arts tooltips |
| `src/data/artsMatrix.ts` | edit — one letter in an evidence quote |
| `src/locales/en.json`, then the other nine | edit — eight labels |
| `src/data/overlays/` and `work/` for the five topics above, `NOTES.md` | edit — Phase 2 |
| `.claude/plans/voicepass-data/rewrites.json`, `review-batch6.md`, `mild.json` | edit, new, removed |
| `.claude/plans/voicepass.md`, `voicepass6.md`, `voicepass7.md`, `INDEX.md` | edit |

## Verification

As in `voicepass.md`, plus:

- [ ] Phase 1: `check:cup`, `check:ncsource`, `check:reviewlinks`, `check:newcontent`
- [ ] Phase 1: `check:consistency -- --report` compared with `main`; read any difference
- [ ] Phase 1: `plain_review.mjs` on the four program folders as batches 2 and 3 ran it; read every
      failure except guard (d)
- [ ] Phase 1 browser, `?lang=en`: every change found on its page; Charlotte Prep and Trinity for High
      School Placement and the label above the school's name; any page for the footer line
- [ ] Phase 2: `check:chrome`, and `?lang=es` and `?lang=ar` on Trinity's High School Placement card
- [ ] The `en.json` change makes the four browser audits widen to every page by themselves. That is
      expected. `audit:moneyrender` may exit 1 on a live news headline with a dollar amount in it, which
      is not a finding. Log each audit to a file and run them one at a time.

## Risks

| Risk | Mitigation |
|---|---|
| Light rewording quietly drops a condition across 300 lines | Read every row, flagged ones first; keep the original when in doubt |
| `main` moves before this runs | `apply.mjs` reports the passage as NOT PLACED; rewrite it by hand |

## Open questions

- Lines the user wants kept — **default:** none; apply all and say so.
- "School page" above a school's name — **default:** yes, shown at the top of the review file.

## Implementation notes

### Phase 1 (2026-12-24)

- **Kept lines:** the user gave none, so all 322 rewrites went in. All 320 passages were placed. The reviews added 13 rows
  (X23 to X35), so the batch is 335.
- **Own read:** every change was read old against new. Eight were reworded: V5888 (the page says "full-time" only of four
  counselors), V5366 ("is limited to sharing information"), V2837 (no *published* top-100 ranking), V7014 and V3928 (a
  sentence too long), and V5663, V5698 and V5770 ("most demanding" still held up in quotes).
- **Step 3 was undone:** V4152 now starts "The school says every K–4 student", so Carmel's quote in `artsMatrix.ts` matches
  as it stood and that file has no change.
- **Strings for Phase 2:** 323 per locale, not 312: `college-support` 151, `the-arts` 94, `sports` 61, `metric-values` 13,
  `high-school-placement` 4. The catalog keys are still eight.
- **Three of the eight labels show nowhere today:** `categoryLinked_one`, `acceptanceNotMatriculationText` and
  `noRankingsText`. No school meets their condition, or no component uses them. They still go into the other nine catalogs.
- **Checks:** `tsc`, `vite build` and every English gate pass. `check:consistency --report` is identical to `main`.
  `check:metrics` fails on standing advisories, as on `main`. `check:live` fails as expected until Phase 2 (323 per locale).
  `plain_review.mjs` fails only guard (d), plus (h) and (n) rows that were each read and are harmless.
- **Browser:** every change was found on its page and in the Compare tooltips; no overflow. The High School Placement class
  picker logs one script error on Charlotte Prep and Trinity (`scrollWidth` of null). The live site does the same, so it is
  not from this batch.
- **Built in a separate worktree**, not the user's checkout.

### Adversarial review 2026-12-24

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 | 11 | 11 | 0 | 11 | 0 |
| 2 (on the pass-1 fixes) | 6 | 6 | 0 | 6 | 0 |
| 3 (on the pass-2 fixes) | 2 | 2 | 0 | 2 | 0 |
| 4 (on the pass-3 fixes) | 0 | 0 | 0 | 0 | 0 |

Pass 1, all fixed: (1) a false "only" about Providence Day's missing liberal arts colleges; (2) `check:consistency` rule R6 read
only "absent …", so it skipped two reworded notes: it now reads "… not on the list" too, tested with a wrong count at Cannon and
Davidson Day; (3) an unclear "it" (Gaston Day); (4) "dossier" left in Trinity's headline; (5) the school's credit lost on Carmel's
K–4 arts line; (6) two labels fixed at two schools but not at Country Day and Providence Day; (7) an awkward Carnegie Hall line;
(8) "15 years ago" at Cannon; (9) "documented" left in small labels; (10) Hickory Grove "no orchestra" beside "ask whether there
is one", also in Compare; (11) old counts in `voicepass.md`.

Pass 2, all fixed: (1) British "marks"; (2) "Documented commits" (Charlotte Catholic); (3) a heading that oversold a partial list
(Charlotte Catholic's musicals); (4) "one teacher" (Cannon); (5) counts in these records; (6) the R6 descriptions.

Pass 3, both fixed: (1) a row count here; (2) the R6 comment.

### Phase 2 (2026-12-24)

- **Approval:** the user approved the English as it stood.
- **Work:** 320 distinct strings per locale (150 College Support, 4 High School Placement, 60 Sports, 93 The Arts, 13
  Compare; 323 counts the repeats), equal in all nine, plus the eight catalog keys (six changed in the six locales whose
  `categoryLinked_*` already said "its page"). Each was revised from its approved predecessor by one translator per locale and
  applied centrally by stamp. No untouched translation changed.
- **Central fixes:** ten: the Hindi "(median)" gloss, a gap-year count in es and hi, a finalist's gender in es, fr and it, and two
  words in a Telugu Compare cell. They and the soft spots are in `src/data/overlays/NOTES.md`.
- **Checks:** `npm run build` green (so `check:live` is back to 0); `check:fr`, `bidi`, `fa`, `hi`, `script`, `dates`, `money`,
  `currency`, `moneytext`, and `check_figures.py` and `check:sepdrift` per locale pass; `check:digits` 4 to review, all kept
  (`NOTES.md`); `i18n:leaks` lists nothing from this batch. `check_work_integrity.mjs` was replaced by a scripted
  comparison, as in batches 1–5.
- **Browser:** every changed line was found in es, hi and fa on all 13 school pages and in Compare (13 of 13), and in fa and ar at
  390px on Charlotte Latin, Charlotte Prep and Trinity. No English left, no overflow. The one script error is the class picker
  on Charlotte Prep and Trinity noted under Phase 1. The four audits ran over
  every page: `audit:mobile`, `audit:rtlpunct` and `audit:daterender` pass. `audit:moneyrender` exits 1 on one item only, a live
  Charlotte Catholic Latest News story with "$1,000" in its headline and preview, as in batch 5. News is never localized.
- **English left as it was, for a later pass:** `7af65c38` "a placement count"; `0e2101ca` "to help build one"; `d5f2290d` "his
  goal is to be the epicenter" (Grier or the program?); `699ad754` "Blutopia stands out" does not say it is a magazine;
  `10a7d180` a finalist with no noun; also `2722f63a`, `94b98aca`, `487bb3f7`, `72d9b7e7`, `1c66c277` and `831bc8b0`.
