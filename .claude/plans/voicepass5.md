---
name: voicepass5
title: Speak with the school, batch 5 of 5 — Clubs, Admissions, Courses, the smaller areas and footer lines
status: implemented
phases: 2
created: 2026-12-24
branch: feat/voicepass5
prs: [644]
---

# Speak with the school, batch 5 of 5 — Clubs, Admissions, Courses, the smaller areas and footer lines

**Read [`voicepass.md`](voicepass.md) first.** Its Context, Decisions, Steps, Verification and
Risks are the method for this batch. Wherever it says batch 1, use batch 5. This file holds only
what differs.

## Goal

Apply this batch's 289 approved rewrites (283 passages, 9,700 words) so these pages speak with the
school instead of quoting scraps of it, in English and then in nine languages.

**Run it after batch 4 has merged**, from an up-to-date `main`.

## Approvals needed

None. The user approved the set on 2026-12-24 and reviews this batch's English before translation.

## Out of scope

As in `voicepass.md`.

## Steps

### Phase 1 — English

`voicepass.md` steps 1–6 with `--batch 5`. Expect `289 changes in 283 passages; 283 placed`.
18 rows carry `flags`. The review file is `review-batch5.md`.

**→ STOP for the user's review.**

### Phase 2 — Every other locale

1. **Prose:** `voicepass.md` Phase 2, for the `student-clubs`, `admissions`, `course-offerings`,
   `school-at-a-glance`, `international-travel`, `transportation` and `metric-values` overlays.
2. **Chrome:** the six changed `src/locales/en.json` values (V22110 and five more, all with
   `"area": "chrome"`) in the other nine catalogs. **No check notices a stale translation of a
   changed `en.json` value**, so list the six keys and tick them off per locale.

## Notes for this batch

- **⛔ Never reword the footer lines in the data files.** The four `cardLabels.*` lines (the
  "Verdict synthesized by…" family) also sit in the data as `sources[].label`, and
  `src/lib/labels.ts` finds the key by matching that old wording. Change the data and every
  translated page shows English, with no error. `apply.mjs` edits `en.json` only for these. A
  planning rehearsal caught this bug.
- **Covenant Day's test names** (V999, V1041, V20931): the rewrites drop "this spelling is the school's own", so
  the misspelling "Weschler" elsewhere in `src/data/admissionsPrograms/covenant-day.ts` must become
  "Wechsler" in the same change. Update the file's comment, and see whether `check:admrows` or the
  Compare cell names the test.
- **Charlotte Prep's courses** (V18319, V18349, V18376) say the school's words are in quotation marks.
  Apply them only if no course row under each note still quotes; otherwise fix the rows too.
- **The nineteen `adm-*` Compare cells** restate the admissions guide. `check:admrows` ties them.
- **School at a Glance** holds mission quotes that match Faith's byte for byte. Leave those alone.

## Files touched

`src/data/clubsPrograms/*.ts`, `clubCatalog.ts`, `clubClusters.ts`, `admissionsPrograms/*.ts`,
`courseOfferings.ts`, `schoolGlance/*.ts`, `internationalTravel/*.ts`, `transportation/*.ts`,
`metricValues.ts` (all in `src/data/`), `src/locales/*.json`, the overlays and work files, the
review file, this plan, `INDEX.md`.

## Verification

As in `voicepass.md`, plus:

- [ ] Phase 1: `check:admrows`, `check:transportation`, `check:travelrows`, `check:matrices`
- [ ] Phase 1: `plain_review.mjs --dir src/data/clubsPrograms --layers --clubs-markers`,
      `--dir src/data/admissionsPrograms --small-markers`, and
      `--topic course-offerings --courses-markers`; (d) is expected, and (r) on the course
      descriptions that became two sentences
- [ ] Phase 2: `check:chrome`, and `?lang=es` on a page with a Verdict card: its footer line is Spanish
- [ ] An `en.json` change makes the browser audits widen to every page. That is expected here.
- [ ] Browser: Trinity and Charlotte Prep, whole page; Compare › Admissions

## After this batch

All 1,265 clear rewrites have shipped. Ask the user whether to do the 718 in `mild.json`.

## Open questions

- Kept lines — **default:** none.

## Implementation notes

### Phase 1 (2026-12-24)

- **Kept lines:** the user gave none, so all 289 went in. Five rows were added: X21 and X22 (two Charlotte Latin
  Compare cells that still quoted "notification day"), and V21163, V21620 and V20060 from `mild.json`, which restate changed
  lines. That makes 294, and `mild.json` holds 718; three of its rows were re-keyed to the new passages.
- **Own read:** every change was read old against new. Two were reworded: V13856 (Charlotte Catholic, "its
  accreditation seal") and V115/V147 (Providence Day: the *tuition page* does not show the aid date; the rewrite had
  said the website).
- **Covenant Day's test names:** "Wechsler" and "WPPSI" now read the same in the guide, its labels and Compare.
  "WISC V" stays as the school writes it. The file's comment says so.
- **Charlotte Prep's courses:** no row under the three notes still quotes the school, apart from "Prep 5x30", a
  program's name.
- **Beyond the plan, `src/lib/labels.ts`:** four data labels had never matched their footer key, so they showed raw English
  in every language, and V22578 would have shown nowhere: the staff-background lines at Providence Day and Davidson Day
  (a "Method:" prefix from #206) and Charlotte Prep's two verdict cards. The match now covers them; no data label changed.
- **Checks:** `tsc`, `vite build` and every English gate pass. `check:consistency --report` is identical to `main`.
  `check:metrics` fails on standing advisories, as on `main`. `check:live` fails as expected until Phase 2.
  `plain_review.mjs` fails only guard (d), plus (h), (r) and (p) rows that were each read and are harmless.
- **Browser:** every change was found on its page (behind the Admissions bands and course tabs too) and in the Compare
  tooltips; no overflow, no script error.

### Adversarial review 2026-12-24

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 | 10 | 10 | 0 | 10 | 0 |
| 2 (on the pass-1 fixes) | 1 | 1 | 0 | 1 | 0 |
| 3 (on the pass-2 fix) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: pass 3 led to no fix | | | | |

Pass 1, all fixed: (1) the Arts footer named "cards 1a–1d", which no longer exist; (2) Trinity's Spanish I line covered
every graduate, though students choose Latin or Spanish; (3) Charlotte Christian's "not a misprint" aside, removed nearby
by the user on 2026-08-31; (4) "structurally true" left in Charlotte Catholic's Compare cell (V20060); (5) an added "on
record" (Charlotte Catholic); (6) Cannon's three Winterm tracks beside "four experiences"; (7) Covenant Day's Mock Trial
team name without its source; (8) "enjoys" (Charlotte Latin's Visit Day); (9) Davidson Day's deposit, now tied to the signed
contract (live page checked 2026-12-24); (10) counts in these records.

Pass 2, fixed: (1) "its team" in the Mock Trial line could mean the Program's own team.

### For Phase 2

- **`en.json`, six keys** (`"area": "chrome"` in `rewrites.json`). `cardLabels.verdictSynthesized_1a1d` now has the
  same words as `cardLabels.verdictSynthesized`, so give both one translation.
- **Covenant Day's guide:** "Wechsler" and "WPPSI" replace two spellings in its labels too, so those strings need new
  stamps although their translations barely move.
- The four footer labels `src/lib/labels.ts` now matches need no overlay work.

### Phase 2 (2026-12-24)

- **Approval:** the user approved the English as it stood.
- **Work:** 290 distinct strings per locale (92 Student Clubs, 64 Admissions, 41 Course Offerings, 20 School at a Glance,
  3 Global Exposure, 2 Transportation, 68 Compare), equal in all nine, plus the six catalog keys in all nine catalogs. Each
  was revised from its approved predecessor by one translator per locale and applied centrally by stamp. No untouched
  translation changed, and each catalog's diff is exactly six lines.
- **Central fixes:** terms put back to the word each area already uses (it, bn, te, fr), es "sits atop", and hi and te "by
  graduation". They and the soft spots are in `src/data/overlays/NOTES.md`.
- **Checks:** `npm run build` green (so `check:live` is back to 0); `check:fr`, `bidi`, `fa`, `hi`, `script`, `dates`, `money`,
  `currency`, `moneytext`, and `check_figures.py` and `check:sepdrift` per locale pass; `check:digits` 2 to review, both kept
  (`NOTES.md`); `i18n:leaks` lists nothing from this batch. `check_work_integrity.mjs` was replaced by a scripted
  comparison, as in batches 1–4.
- **Browser:** every changed line was found in es, hi and fa on all 13 school pages, in Compare (68 of 68) and on the printable
  admissions checklists of Covenant Day and Providence Day, and in fa and ar at 390px on Charlotte Latin, Charlotte Prep and
  Trinity. The three reworded footer lines show translated in es, hi and fa at Davidson Day, Providence Day and Charlotte
  Prep. No English left, no overflow, no script error. The four audits ran over every page:
  `audit:mobile`, `audit:rtlpunct` and `audit:daterender` pass. `audit:moneyrender` exits 1 on one item only, a live Charlotte
  Catholic Latest News story with "$1,000" in its headline and preview. News is never localized, and that audit, unlike the
  date audit, does not skip the section. Nothing from this batch.
- **English left as it was, for a later pass:** `8cc5ded2` (Gaston Day) lists penalties as if they were violations;
  `8e912986` (Charlotte Christian) says "not a form-fill" just before "Print the form"; `b627b284` (Trinity) "competition at
  other schools"; `b8237596` (Country Day) "the number as 100+" could mean employers or industries; `724379d9` (Davidson
  Day) "it" has no clear referent; `c71ec56d` "Seventh and 8th"; `2e84508e` "two weeks" and `1c8b1ddc` "thirteen days"
  describe the same gap.
