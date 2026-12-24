---
name: voicepass5
title: Speak with the school, batch 5 of 5 — Clubs, Admissions, Courses, the smaller areas and footer lines
status: not-implemented
phases: 2
created: 2026-12-24
branch: feat/voicepass5
prs: []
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

All 1,265 clear rewrites have shipped. Ask the user whether to do the 733 in `mild.json`.

## Open questions

- Kept lines — **default:** none.
