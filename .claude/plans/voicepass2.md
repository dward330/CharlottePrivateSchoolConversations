---
name: voicepass2
title: Speak with the school, batch 2 of 5 — College Support and High School Placement
status: in-progress
phases: 2
created: 2026-12-24
branch: feat/voicepass2
prs: []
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
- **Own read:** every change was read old against new. Twenty were adjusted, in the data and in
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
