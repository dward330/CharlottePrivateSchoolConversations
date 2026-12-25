---
name: voicepass7
title: Speak with the school, milder lines 2 of 2 — Financial Aid, After School, Clubs, Learning Support, Faith, Admissions and the smaller areas
status: implemented
phases: 2
created: 2026-12-24
branch: feat/voicepass7
prs: [646]
---

# Speak with the school, milder lines 2 of 2 — Financial Aid, After School, Clubs, Learning Support, Faith, Admissions and the smaller areas

**Read [`voicepass.md`](voicepass.md) first, then the Context and Decisions of
[`voicepass6.md`](voicepass6.md).** They are the method and the shared notes for this batch. Wherever
`voicepass.md` says batch 1, use batch 7. This file holds only what differs.

## Goal

Apply the last 417 milder rewrites (413 passages, 12,100 words), in English and then in nine languages.
This includes 21 rows that make unclear lines clear. **Run it after batch 6 has merged**, from an
up-to-date `main`.

## Approvals needed

None. The user asked for this work on 2026-12-24 and reviews the English before translation.

## Out of scope

As in `voicepass6.md`.

## Steps

### Phase 1 — English

1. `voicepass.md` steps 1 and 2 with `--batch 7`. Expect `417 changes in 413 passages; 410 placed, 3 not
   placed` and exit code 1.
2. **The three not placed are tuition-history paragraphs, done by hand.** They live in
   `source-material/financial-aid-tuition/<school>/<School> - Financial Aid and Tuition - Tuition History.md`:

   | Row | School | Starts |
   |---|---|---|
   | V22767 | Cannon | "Note the unusually large 2022–23 → 2023–24 jump" |
   | V22773 | Charlotte Country Day | "The school states that every band rose 5.0%" |
   | V22797 | Davidson Day | "These are preserved for completeness" |

   All three show on the built page today. The files hard-wrap lines, so match across line breaks. Then
   re-ingest exactly as batch 4 did (`voicepass4.md`, Phase 1 steps 2 and 3).
3. `voicepass.md` steps 4 to 6. 87 rows carry `flags`. The review file is `review-batch7.md`. Put the
   21 `W` rows at the top of it, since they do more than soften a line.

**→ STOP for the user's review.**

### Phase 2 — Every other locale

`voicepass.md` Phase 2. Expected strings per locale: `student-clubs` 94, `financial-aid-report` 80,
`after-school` 66, `learning-support` 35, `metric-values` 32, `admissions` 21, `faith-spiritual-life` 21,
`international-travel` 17, `summer-programs` 17, `school-at-a-glance` 15, `course-offerings` 9,
`transportation` 6, `the-arts` 2. A few passages sit in two of these files. The three tuition paragraphs
use `scripts/i18n_extract_content.mjs` and `scripts/i18n_build_content_overlay.mjs`, as in
`voicepass4.md` Phase 2. No locale catalog changes.

## Notes for this batch

**The `W` rows fix meaning, so check each against its record.**

- **W14 (Gaston Day) corrects a fact.** The live line lists penalties as if they were violations and leaves
  out a condition. The record says College Counseling reports Honor Code violations **when a college
  requests it**. Open the school's page or profile first, and tell the user it is a correction.
- **W20 (Charlotte Christian)** says January 2 is "two weeks" before every other grade's January 15. That is
  thirteen days, so the line now says "almost two weeks".
- **W2 to W6** open with bare "No X · no Y" lists, which can read as "the school has none". They now say the
  school does not publish or mention these. Read each box's heading with the new text, so the two do not
  both say "not published". Keep the meaning of every item in the list.
- **W7 (Charlotte Catholic):** "publish no merit scholarships" becomes "do not list any". The bold must still
  sit on the fact.
- **W8 and V7416 (Charlotte Christian)** say the same thing about club information going to current parents.
  Keep them in step.
- **W17 (Country Day):** 100+ and 175+ are both counts of employers.
- **W19** changes one Trinity sentence in three places: one course description and two Arts passages.

**Other traps.**

- **V13356** is one sentence in five schools' faith cards, and **V18820**, **V19154**, **V11949**, **V11606**,
  **V13582** and **V15077** each sit in more than one place too. One wording, everywhere.
- **Compare cells that restate a card:** V13023, V12818, V12004, V12130 and V11578 change with their card.
  `check:faithrows`, `check:lsrows` and `check:admrows` hold the rest.
- **V20514 to V20519** are the six `ls-named-staff` cells and must keep one shape.
- **V11835 and V11882 (Country Day)** describe the same two review schedules. Keep both schedules in full, and
  keep Ask the School's question.
- **V21469, V21422, V21418** and their siblings say "The school has not posted a description yet" for many
  Charlotte Catholic clubs. Translate it once.
- **V21076 (Davidson Day)** drops a sentence about the deposit's bank account on purpose.
- **V18702 (Charlotte Christian)** now says the figures show the most a family could receive. That follows
  from the school's 50% cap; confirm the figures below it are that cap.
- **V18836 (Country Day)** credits the range to the school. Confirm the school publishes it; if it is our own
  bound, say "Our estimate".
- **V10352 (Providence Day)** keeps its credit to the Global Map.
- **No fee amount may enter an `ls-*` cell**, and no quote in a statement of faith is touched.

## Files touched

`src/data/financialAidReports.ts`, `afterSchoolPrograms/*.ts`, `clubCatalog.ts`, `clubClusters.ts`,
`clubsPrograms/*.ts`, `learningSupport/*.ts`, `faithLife/*.ts`, `admissionsPrograms/*.ts`,
`internationalTravel/*.ts`, `summer/*.ts`, `schoolGlance/*.ts`, `courseOfferings.ts`, `transportation/*.ts`,
`artsPrograms/trinity-episcopal.ts` and `metricValues.ts` (all in `src/data/`), three tuition-history records
with their generated `src/content` and `.claude/docs` files, the overlays and work files, `NOTES.md`,
`review-batch7.md`, this plan and `INDEX.md`.

## Verification

As in `voicepass.md`, plus:

- [ ] Phase 1: `check:tuition`, `check:summerbuilder`, `check:travelrows`, `check:podcast`, `check:currency`,
      `check:money`
- [ ] Phase 1: `check:consistency -- --report` compared with `main`; read any difference
- [ ] Phase 1: `plain_review.mjs` with the flags batches 4 and 5 list; only guard (d) is expected, plus (r)
      where a "·" list or one sentence became two
- [ ] Phase 1 browser, `?lang=en`: every change found on its page. That includes the three tuition paragraphs,
      the Admissions grade bands and the printable checklists of Charlotte Christian and Country Day
- [ ] Phase 2: `check:currency`, `check:money`, `check_figures.py --topic financial-aid-tuition`
- [ ] The four browser audits at their default scope, one at a time, each to a log file. A dollar amount in a
      live news headline is not a finding.

## After this batch

The voice cleanup is finished. Say so, and compare the `quoted` count in `npm run check:plain` with the 8 it
reported on 2026-12-24.

## Open questions

- Lines the user wants kept — **default:** none; apply all and say so.

## Implementation notes

### Phase 1 (2026-12-24)

- **Kept lines:** the user gave none. V21187 (Covenant Day's Mock Trial label) was dropped here: the labels beside it all
  read "Verified — …", so the original stays.
- **Count:** 417 planned, less V21187, plus X36 to X86, makes 467. X40 to X86 come from the reviews: they carry a
  changed wording to sibling schools and Compare cells. Charlotte Latin's guide keeps its exact "thirteen days"; the other
  schools say "almost two weeks".
- **Own read:** every change was read old against new. Reworded: W2, W3, W4 and W6 (their box is tagged NOT PUBLISHED, so the
  text now says "Ask the school about …"), V4928, V21496, V21618, V8073, V46 and V22773. New rows: X36 (Charlotte
  Christian's After School box no longer quotes the school), X37 (Country Day's cost label) and X38, X39 ("almost two weeks").
- **W14 is a correction.** Gaston Day's 2025-2026 profile, opened 2026-12-24 in both copies on its site, says College
  Counseling reports Honor Code violations "when requested by a college".
- **V18836:** Country Day's tuition page publishes the three ranges itself (checked 2026-12-24). **V18702:** the figures are the
  50% cap, worked out per student.
- **Tuition history:** all three paragraphs changed in their records and were re-ingested. Files whose only change was the
  "Rebuilt" date or the order were restored.
- **Checks:** `tsc`, `vite build` and every English gate pass. `check:consistency --report` differs from `main` by one harmless line
  (another "61 clubs"). `check:metrics` fails on standing advisories, as on `main`. `check:live` fails as expected until
  Phase 2. `plain_review.mjs` fails guard (d), plus (b), (g), (h), (n), (p) and (r) rows that were each read and are harmless.
- **Browser:** every change was found on its page, on the printable checklists or in Compare; no overflow, no script error.

### Phase 2 (2026-12-24)

- **Approval:** the user approved the English as it stood.
- **Work:** 457 distinct strings per locale (93 Student Clubs, 81 Financial Aid report, 66 After School, 42 Learning Support, 41
  Compare, 40 Admissions, 25 Faith, 22 Global Exposure, 17 Summer Programs, 15 School at a Glance, 9 Course Offerings, 6
  Transportation, 2 The Arts, 3 tuition-history blocks; 462 counts the repeats), equal in all nine. Above the plan's estimate because
  the reviews carried wording to sibling schools. Each was revised from its approved predecessor by one translator per locale and
  applied centrally by stamp. No untouched translation changed.
- **Central fixes:** "incidental charge" as a "small" fee in ht, hi and ar (a slip in the translators' brief); price units left in
  English in seven locales; one Hindi and one Haitian Creole phrase. They and the soft spots are in `src/data/overlays/NOTES.md`.
- **Splice one locale at a time.** `i18n_splice_work.mjs` shares a temporary work file, so parallel runs collide. The collided files were
  restored and spliced again in sequence.
- **Checks:** `npm run build` green (so `check:live` is back to 0); `check:fr`, `bidi`, `fa`, `hi`, `script`, `dates`, `money`,
  `currency`, `moneytext`, and `check_figures.py` and `check:sepdrift` per locale pass; `check:digits` 8 to review, all kept
  (`NOTES.md`); `i18n:leaks` lists nothing from this batch. `check_work_integrity.mjs` was replaced by a scripted
  comparison, as in batches 1–6.
- **Browser:** every changed line was found in es, hi and fa on all 13 school pages, their checklists and in Compare (41 of 41),
  and in fa and ar at 390px on Charlotte Latin, Charlotte Prep and Trinity. No English left, no overflow. One harmless
  script error shows on the four Summer Schedule Builder pages: `useScrollEdges.ts` measures a table that was just removed. The
  live site has it too. `audit:mobile`, `audit:rtlpunct`, `audit:daterender` and `audit:moneyrender` pass at their default scope.
- **The voice cleanup is finished.** `npm run check:plain` counts 5 quoted fragments, down from 8 on 2026-12-24.
- **English left as it was, for a later pass:** `5f01b76c` gives Country Day's second review schedule only from grade 6, while
  `3476b5c8` gives it in full; `142d377a` "State Champion Courtroom Artist runner-up"; `3bd9f54f` "who hosted whom listed year by
  year"; `4d34b572` "Its reports" does not say to whom.

### Adversarial review 2026-12-24

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 | 12 | 11 | 1 | 11 | 0 |
| 2 (on the pass-1 fixes) | 3 | 3 | 0 | 3 | 0 |
| 3 (on the pass-2 fixes) | 0 | 0 | 0 | 0 | 0 |

Pass 4 was skipped: pass 3 found nothing, so nothing changed after it. Nothing is open, and every fix was re-reviewed.

Pass 1, in the reviewer's numbers. Fixed: (1) Charlotte Christian's stat tile and Compare cell still said "two weeks"; (2) the
same January 2 to January 15 gap at four more schools and in three Compare cells; (3) one Learning Support headline in three
wordings; (4) Compare cells that kept the wording their card had lost; (6) Charlotte Christian's aid ceilings are per student, not
per family; (7) question headlines softened at only some schools; (8) four stiff or unclear lines; (9) a Gaston Day subhead that
repeated its headline; (10) V21187 and the count missing here; (11) five Charlotte Latin Compare cells that no longer said the
school links to the brochure; (12) two small leftovers. Rejected: (5) retitling "The program, in the school's words" at Charlotte
Latin and Trinity, because both boxes still quote the school (batch 4's rule).

Pass 2, all fixed: (1) a Charlotte Latin aid sentence a pass-1 fix had left without a subject; (2) two Faith question headlines
still in the old wording; (3) these notes did not say what X40 onward are.
