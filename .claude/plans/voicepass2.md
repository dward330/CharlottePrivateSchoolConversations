---
name: voicepass2
title: Speak with the school, batch 2 of 5 — College Support and High School Placement
status: implemented
phases: 2
created: 2026-12-24
branch: feat/voicepass2
prs: [641]
---

# Speak with the school, batch 2 of 5 — College Support and High School Placement

**Read [`voicepass.md`](voicepass.md) first.** Its Context, Decisions, Steps, Verification and
Risks are the method for this batch. Wherever it says batch 1, use batch 2. This file holds only
what differs.

## Goal

Apply this batch's 175 approved rewrites (172 passages, 6,100 words) so these pages speak with the
school instead of quoting scraps of it, in English and then in nine languages.

**Run it after batch 1 has merged**, from an up-to-date `main`.

## Approvals needed

None. The user approved the set on 2026-12-24 and reviews this batch's English before translation.

## Out of scope

As in `voicepass.md`.

## Steps

### Phase 1 — English

`voicepass.md` steps 1–6 with `--batch 2`. Expect `175 changes in 172 passages; 172 placed`.
34 rows carry `flags`. The review file is `review-batch2.md`.

**→ STOP for the user's review.**

### Phase 2 — Every other locale

`voicepass.md` Phase 2, for the `college-support`, `high-school-placement` and `metric-values`
overlays.

## Notes for this batch

- **Policy lines to show the user first:** V5555, V5369.
- **V6943 changes a label.** Check that it still fits its place on the page.
- **V6409:** the rewrite explains "most rigorous course load" instead of quoting it. Keep the Common
  App question's gloss that follows it.
- **V6305, V6341, V6277** (Covenant Day) drop "checked across three editions", which was research
  talk. If the page has no `verify` flag recording that check, add one with the old wording.
- The `ncAdmissions` block is generated. If a changed line sits in it, stop: that wording belongs in
  `scripts/nc_admissions.mjs`. None does today (`check:ncsource` passed).

## Files touched

`src/data/collegeSupportPrograms/*.ts`, `src/data/highSchoolPlacementPrograms/*.ts`,
`src/data/metricValues.ts`, their overlays and work files, the review file, this plan, `INDEX.md`.

## Verification

As in `voicepass.md`, plus:

- [ ] Phase 1: `check:scores`, `check:ncsource`, `check:ncsuper`, `check:ncrows`, `check:buckets`,
      `check:memberships`
- [ ] Phase 1: `plain_review.mjs --dir src/data/collegeSupportPrograms --arts-markers` and
      `--dir src/data/highSchoolPlacementPrograms --small-markers`; only guard (d) is expected
- [ ] Browser: two schools' College Support, Charlotte Prep and Trinity's High School Placement

## Open questions

- Kept lines, V5555 and V5369 — **default:** apply the rewrites and show those two first.

## Implementation notes

### Phase 1 (2026-12-24)

- **Kept lines:** the user gave none, so all 175 rewrites went in; 172 of 172 passages placed.
- **Own read:** every change was read old against new. Nineteen were adjusted, in the data and in
  `rewrites.json` together: V6072, V5862, V5867, V5358, V5363, V5368a, V5372, V5403, V5395, V6327, V6328,
  V6305, V6943, V6743, V6830, V5120, V8254, V8255, V8203 (V8254 twice).
- **Country Day's Class of 2025 (V5862, V5867):** the old lines called every National Merit figure a low
  point. Commended is not: 5, against 2 the year before. Both lines now speak of Semifinalists and Finalists.
- **V6943** uses “What the office says it covers”, the heading two other schools already have.
- **Covenant Day** gained one dev-only `verify` flag for the three-edition check, as the plan asked.
- **Cannon's verdict headline:** “defences” became “defenses”, in a passage this batch already changes.
- **Two changed notes never render:** V6341 and V6830 are `gpaNote` on schools with no quintile table, and the
  component prints that note only beside one. That was so before this batch.
- **`check:live`** fails as expected until Phase 2: 172 stale entries per locale. `check:metrics` exits 1 on
  its standing advisories, untouched here.
- **Outside the ledger:** Phase 2 should read the English from `src/data`, not from `rewrites.json` alone: V6181's
  passage also changed “defences” and “genuine list”.

### Adversarial review 2026-12-24

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 | 12 | 12 | 0 | 12 | 0 |
| 2 (on the pass-1 fixes) | 4 | 4 | 0 | 4 | 0 |
| 3 (on the pass-2 fixes) | 1 | 1 | 0 | 1 | 0 |
| 4 | skipped: the pass-3 fix was a pure deletion | | | | |

Pass 1, all fixed: (1) Cannon's 90% tile called a share of students, when the school does not say whether it
counts students or exams; (2) Charlotte Christian's discipline policy read as the NACAC's, and “expect and
advise” had been softened; (3) learning support called the only gap; (4) Covenant Day's headline repeated by its
subhead; (5) “we judge” on Gaston Day; (6) a stiff Gaston Day line; (7) “describes as exclusive” on Charlotte
Prep; (8) a “So” that no longer followed on Charlotte Catholic; (9) “yet” implied a coming Cannon course; (10)
“exam by exam” meant the score breakdown on Hickory Grove; (11) one AP point made three times on Charlotte
Catholic; (12) Covenant Day's `verify` flag left out the yearly-refresh check.

Pass 2, all fixed: (1) a circular Gaston Day line; (2) an unsupported “best signs” claim there; (3) Charlotte
Christian's headline and subhead gave the same advice; (4) the Covenant Day flag claimed a refresh “every year”
from editions that skip 2025–26.

Pass 3, fixed: (1) Gaston Day's “not through the school’s name” went further than the original.

### Phase 2 (2026-12-24)

- **Approval:** the user approved the English as it stood, so V5555 and V5369 keep the rewrite.
- **Work:** 172 distinct strings per locale (155 / 12 / 5), equal in all nine. Each was revised from its approved
  predecessor by one translator per locale and applied centrally by stamp. No untouched translation changed.
- **Central wording fixes** in it, ht, hi and fa; they and the soft spots are in `src/data/overlays/NOTES.md`.
- **Checks:** `npm run build` green (so `check:live` is back to 0); `check:fr`, `bidi`, `fa`, `hi`, `script`, and
  `check_figures.py` and `check:sepdrift` per locale pass. `check:digits` 1 to review, kept (es ordinals in
  `9/10/11/12`, as approved before). `check_work_integrity.mjs` was replaced by a scripted comparison, as in batch 1.
- **Browser:** every changed line that can render was found in es, hi and fa on all 13 school pages and in Compare,
  and in fa and ar at 390px on three; no English left, no overflow, no script error. V6341, V6830 and the dev-only
  Covenant Day flag never render. `audit:mobile`, `audit:rtlpunct` and `audit:daterender` at default scope pass.
- **Run the audits one at a time, or expect a wider scope:** started together they share a temp folder, so a base
  import can fail and that school's whole area is audited instead. Nothing is missed.
- **For batches 3 to 5:** check each page's own word for a term ("quintile", "decile") before a translator unifies it.
