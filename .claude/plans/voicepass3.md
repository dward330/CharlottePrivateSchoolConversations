---
name: voicepass3
title: Speak with the school, batch 3 of 5 — The Arts and Sports
status: implemented
phases: 2
created: 2026-12-24
branch: feat/voicepass3
prs: [642]
---

# Speak with the school, batch 3 of 5 — The Arts and Sports

**Read [`voicepass.md`](voicepass.md) first.** Its Context, Decisions, Steps, Verification and
Risks are the method for this batch. Wherever it says batch 1, use batch 3. This file holds only
what differs.

## Goal

Apply this batch's 204 approved rewrites (187 passages, 8,400 words) so these pages speak with the
school instead of quoting scraps of it, in English and then in nine languages.

**Run it after batch 2 has merged**, from an up-to-date `main`.

## Approvals needed

None. The user approved the set on 2026-12-24 and reviews this batch's English before translation.

## Out of scope

As in `voicepass.md`.

## Steps

### Phase 1 — English

`voicepass.md` steps 1–6 with `--batch 3`. Expect `204 changes in 187 passages; 187 placed`.
97 rows carry `flags`, the most of any batch: these pages separate what a school claims, what a
source confirms, and what was only nominated. The review file is `review-batch3.md`.

**→ STOP for the user's review.**

### Phase 2 — Every other locale

`voicepass.md` Phase 2, for the `the-arts`, `sports`, `metric-values` and `course-offerings`
overlays.

## Notes for this batch

- **Claims must stay claims.** "The school says it has won five NCTC state championships" (V3776) is
  right; "has won" is not. Finalist, nominee and winner never swap (V3887).
- **Two passages are shared with Course Offerings** (V4494, V4504, Charlotte Prep). `apply.mjs`
  changes both places, so `course-offerings` needs translating too.
- **V3056, V3814 and V3826 change headlines or labels.** Look at each on the page.
- **Titles containing "Verdict" are not touched.** A rename there needs a link alias.
- **Student names:** athletes only, and only for athletics. No rewrite adds a name.

## Files touched

`src/data/artsPrograms/*.ts`, `src/data/sportsPrograms/*.ts`, `src/data/courseOfferings.ts` (two
strings), `src/data/metricValues.ts`, their overlays and work files, the review file, this plan,
`INDEX.md`.

## Verification

As in `voicepass.md`, plus:

- [ ] Phase 1: `check:cup`, `check:sportsmatrix`, `check:matrices`, `check:collegeurls`
- [ ] Phase 1: `plain_review.mjs --dir src/data/artsPrograms --arts-markers` and
      `--dir src/data/sportsPrograms --sports-markers`; only guard (d) is expected, and (h), (n)
      and (p) are read line by line
- [ ] Browser: Cannon and Charlotte Country Day, The Arts and Sports, every card open

## Open questions

- Kept lines — **default:** none.

## Implementation notes

### Phase 1 (2026-12-24)

- **Kept lines:** the user gave none, so all 204 rewrites went in.
- **Own read:** every change was read old against new. Five were reworded before the review: V2824 (Covenant
  Day soccer, "ranked first in the nation" credited to the school again), V4188 (Carmel, a loose "Footloose
  sold out." dropped; the season list above it says so), V3458c (Latin, "its visual arts faculty"), V4094a
  (Davidson Day, "very own School of Rock"), and V4088b (Davidson Day, the "Matilda Jr." lines dropped: our
  record says no source ties that show to the school, so a parent never needed the correction).
- **Beyond the 204:** the review added eight rows to `rewrites.json`: X4–X6 (Gaston Day chorus ratings), X7
  (Trinity label), X8 and X9 (Davidson Day "Not published" labels), X10
  (Country Day music subhead) and V3356, moved out of `mild.json`. X10 also replaces the mild row V3780, so `mild.json` holds 731.
  Phase 2 translates these too. These
  were applied by hand, and `apply.mjs --batch 3` no longer runs (X8 and X9 share one text). Country Day's
  ensemble board also gained one entry, *Middle School — chamber group: Chamber Orchestra*, in its own group
  because the school does not say whether it is auditioned or in the school day.
- **New fact, from the school's live site:** Country Day's Middle School Chamber Orchestra ratings (news story of
  March 10, 2026), recorded and ingested in its Arts research record.
- **`check:live`** fails as expected until Phase 2, only in this batch's overlays.
- **Browser:** every change was found on its page and in the Compare tooltips, with no overflow or script error.
- **`check:metrics`** fails on files this batch does not touch, exactly as it did for batch 2.
- **Stale entries before Phase 2:** 196 per locale.

### Adversarial review 2026-12-24

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 | 12 | 12 | 0 | 12 | 0 |
| 2 (on the pass-1 fixes) | 4 | 4 | 0 | 4 | 0 |
| 3 (on the pass-2 fixes) | 2, plus 1 of our own | 3 | 0 | 3 | 0 |
| 4 (on the pass-3 fixes) | 0 | 0 | 0 | 0 | 0 |

Pass 1, all fixed: (1) Davidson Day's "not where they were admitted" against its own acceptance list; (2) Country
Day's orchestra ratings said to be unpublished, though the school's news story gives them; (3) "some of these
teams" wrongly took in girls basketball (Davidson Day); (4) a note about a dead 2021 page (Trinity); (5) a label
that no longer fit its text (Trinity); (6) an unclear "they" and two lost periods (Charlotte Prep, Course
Offerings); (7) three Gaston Day lines not credited to the school as Compare does; (8) "Not found" labels
(Davidson Day); (9) "we can name" (Davidson Day); (10) "confirmed" in a headline (Providence Day); (11) a second
quoted "Set Builds" (Providence Day); (12) the five rewordings recorded.

Pass 2, all fixed: (1) Country Day's music subhead still said no results are published; (2) the Chamber Orchestra
added to its ensemble board; (3) the `apply.mjs` note; (4) the mild count.

Pass 3, all fixed: (1) V3780 removed from `mild.json`; (2) the new board row added to the review file; (3) the
board note counts 15, AP Music Theory included.

### Phase 2 (2026-12-24)

- **Approval:** the user approved the English as it stood.
- **Work:** 197 distinct strings per locale (151 / 41 / 3 / 2 across The Arts, Sports, Compare and Course
  Offerings), equal in all nine. Each was revised from its approved predecessor by one translator per locale and
  applied centrally by stamp. No untouched translation changed.
- **Central wording fixes** in fr, it, ht, es and ar; they and the soft spots are in `src/data/overlays/NOTES.md`.
- **Checks:** `npm run build` green (so `check:live` is back to 0); `check:fr`, `bidi`, `fa`, `hi`, `script`, and
  `check_figures.py` and `check:sepdrift` per locale pass; `check:digits` 0 to review. `check_work_integrity.mjs`
  was replaced by a scripted comparison, as in batches 1 and 2.
- **Browser:** every changed line was found in es, hi and fa on all 13 school pages and in Compare, and in fa and ar
  at 390px on three; no English left, no overflow, no script error. `audit:mobile`, `audit:rtlpunct` and
  `audit:daterender` at default scope pass, run one at a time.
- **Splices share a temp file**, so run them one locale at a time. Run together, they failed and were redone.
- **English left as it was, for a later pass** (unchanged sentences outside this batch): `ce45e843` "could be found
  for any year", `18c84067` "recognition found", `b46e323e` "longest verified", `5b756657` "documented seasons",
  `eb143727` "thinner".
