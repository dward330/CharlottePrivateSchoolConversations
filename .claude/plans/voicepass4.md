---
name: voicepass4
title: Speak with the school, batch 4 of 5 — Financial Aid, After School and Summer Programs
status: not-implemented
phases: 2
created: 2026-12-24
branch: feat/voicepass4
prs: []
---

# Speak with the school, batch 4 of 5 — Financial Aid, After School and Summer Programs

**Read [`voicepass.md`](voicepass.md) first.** Its Context, Decisions, Steps, Verification and
Risks are the method for this batch. Wherever it says batch 1, use batch 4. This file holds only
what differs.

## Goal

Apply this batch's 216 approved rewrites (211 passages, 8,500 words) so these pages speak with the
school instead of quoting scraps of it, in English and then in nine languages.

**Run it after batch 3 has merged**, from an up-to-date `main`.

## Approvals needed

None. The user approved the set on 2026-12-24 and reviews this batch's English before translation.

## Out of scope

As in `voicepass.md`.

## Steps

### Phase 1 — English

`voicepass.md` steps 1–6 with `--batch 4`. Expect `216 changes in 211 passages; 202 placed, 9 not
placed` and exit code 1. 34 rows carry `flags`. The review file is `review-batch4.md`.

**Then the nine tuition-history paragraphs by hand** (V22762, V22763, V22765, V22771, V22774,
V22783, V22792, V22795, V22801). They live in
`source-material/financial-aid-tuition/<school>/<School> - Financial Aid and Tuition - Tuition History.md`
(Cannon, Charlotte Country Day, Charlotte Prep, Covenant Day, Davidson Day).

1. Find each `old` text in its source file. The files hard-wrap lines, so match across line breaks.
   V22762 and V22763 open the same way in two schools' files: match the whole text. Never edit a quoted
   tuition line or a Wayback timestamp.
2. Re-ingest this topic as `plaintuition.md` Phase 1 step 4 describes
   (`build_docs.py financial-aid-tuition`, then `build_site_content.py`), and restore any file whose
   only change is its "Rebuilt" date or its order.
3. Open those schools' pages. Skip any paragraph that does not render, and say so.

**→ STOP for the user's review.**

### Phase 2 — Every other locale

`voicepass.md` Phase 2, for the `financial-aid-report`, `after-school`, `summer-programs` and
`metric-values` overlays. The tuition paragraphs use a different tool:
`scripts/i18n_extract_content.mjs` and `scripts/i18n_build_content_overlay.mjs`, exactly as
`plaintuition.md` Phase 2.

## Notes for this batch

- **V19242 (Gaston Day) also corrects a fact.** Our line says aid money "runs out by August". The
  school says funds "may become limited or unavailable towards the beginning of the new school year
  (August)". Ship the rewrite, check the live page first, and tell the user it is a correction.
- **Four repeated lines cover many schools:** V18538 (nine places), V18635, V19003, V19035. One
  wording, everywhere. Translate each once.
- **V18583** explains "need-blind" in parentheses. **V18468** names "need-blind" and "need-aware" as
  terms the school does not use, so its quote marks are right: add `// plain-ok: quoted`.
- **V18547** counts components. If `check:consistency` objects, keep the original count wording.
- **V19299** ("What tuition itself includes") must match the heading above its list.
- **After School's "in its own words" boxes.** Many schools' `dayInside.wordsText` lose their quotes in
  this batch, but the box heading (`wordsTitle`, or the shared default) can still promise the school's
  own words. After step 2, read every box: the heading, the text and the word chips. Where the text no
  longer quotes, the heading must not say it does. Hickory Grove's two fixes, V7913 and V7914, are in
  `mild.json`: **take them in this batch**. Nine other schools
  type a heading that promises the school's words: seven as "The program, in the school’s words"
  (Cannon, Carmel, Charlotte Christian, Country Day, Latin, Prep, Trinity), Providence Day as "The
  Clubhouse, in the school’s words" and Gaston Day as "In the school’s own words". V7761 already
  fixes Davidson Day's. Where the box still shows the school's own word chips, the heading can stay
  true; decide per school. Use "What the program offers" where it cannot.
  A changed shared default is a locale-catalog string, so it
  joins Phase 2 in all nine catalogs.

## Files touched

`src/data/financialAidReports.ts`, `src/data/afterSchoolPrograms/*.ts`, `src/data/summer*` files the
tool reports, `src/data/metricValues.ts`, five tuition-history records and their generated
`src/content` and `.claude/docs` files, the overlays and work files, the review file, this plan,
`INDEX.md`.

## Verification

As in `voicepass.md`, plus:

- [ ] Phase 1: `check:tuition`, `check:moneytext`, `check:summerbuilder`, `check:podcast`
- [ ] Phase 1: `plain_review.mjs --topic financial-aid-report --aid-markers` and
      `--dir src/data/afterSchoolPrograms --small-markers`; only guard (d) is expected, plus (b) on
      V7325, V7756 and V7776, which drop "404"
- [ ] Phase 2: `check:currency`, `check:money`, `audit:moneyrender` at its default scope
- [ ] Browser: Gaston Day and Charlotte Latin's Financial Aid, Hickory Grove's After School

## Open questions

- Kept lines — **default:** none.
- Do all nine tuition-history paragraphs render? — **default:** change only the ones that do.
