---
name: voicepass4
title: Speak with the school, batch 4 of 5 — Financial Aid, After School and Summer Programs
status: implemented
phases: 2
created: 2026-12-24
branch: feat/voicepass4
prs: [643]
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

## Implementation notes

### Phase 1 (2026-12-24)

- **Kept lines:** the user gave none, so the batch went in whole, except four tuition-history paragraphs.
- **Tuition history:** five of the nine paragraphs render and were changed (V22762 in two schools, V22763, V22774,
  V22783, V22795). V22765, V22771, V22792 and V22801 sit in blocks no page shows, so they keep their text and
  left `rewrites.json`. Prep's dropped quote is kept under `## Method`.
- **Gaston Day (V19242):** the live aid page, checked 2026-12-24, says funds "may become limited or unavailable
  towards the beginning of the new school year (August)". The correction stands and the record has a dated note.
- **Own read:** every change was read old against new. Eight were reworded: V7869 and V7880 (Carmel, a total compared
  with a count), V7808 (Carmel, "have not changed" read as last year's prices), V7735 (Covenant Day, "may be"),
  V7767 (Davidson Day, past tense for a 2020 page), V18479b (Providence Day, "not published" claimed more than we
  know), V18427 and V18547 (one "No all-in estimate" wording).
- **"In the school's words" boxes:** the heading stays only where the text still quotes the school (Charlotte
  Christian, Latin, Trinity) or the box shows word chips and no text (Prep). Cannon, Carmel, Country Day, Gaston Day
  and Hickory Grove now say what the program offers, Providence Day what the Clubhouse offers. The shared default is
  used by no school and did not change, so no locale catalog changes.
- **Beyond the 216:** V7913 and V7914 moved in from `mild.json` and X11 to X16 are new rows (five box headings and
  Country Day's "No all-in estimate" label). The review added X17 to X20 and seven more mild rows (V7310b, V7937,
  V18524a, V18540, V18661, V19009, V20112), so `mild.json` holds 721 (V7429 came with pass 2). `apply.mjs --batch 4` no longer runs, since the headings
  share one text.
- **V19299 (Trinity) does not show.** Its `bullets` list has no `boxes` beside it, and the component draws bullets only
  inside a box. That predates this batch and is left for a separate fix.
- **`check:live`** fails as expected until Phase 2, only in this batch's overlays. `check:metrics` fails on standing
  advisories, as on `main`.
- **Browser:** every other change was found on its page and in the Compare tooltips; no overflow, no script error.

### Adversarial review 2026-12-24

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 | 16 | 16 | 0 | 16 | 0 |
| 2 (on the pass-1 fixes) | 3 | 3 | 0 | 3 | 0 |
| 3 (on the pass-2 fixes) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: pass 3 led to no fix | | | | |

Pass 1, all fixed: (1) Cannon's fee pages "do not show dollar figures", though its fee PDF does; (2) Davidson Day's 2020
ratio stated as current; (3) Providence Day's "located after 2017–18" left in a second box; (4) a "404" left at Latin;
(5) two "HAZARD" tags above softened text (Latin, Charlotte Christian); (6) an unclear Cannon workday sentence;
(7) Country Day's "not ones we worked out" under a worked-out column; (8) a claim of ours credited to Country Day;
(9) Covenant Day's Compare cell still quoting "for 10 Months"; (10) an unclear Cannon phrase; (11) "need-blind"
explained twice (Latin); (12) a "question" never named (Latin); (13) Trinity's camp registration firmer than its source,
in three places; (14) mixed tenses (Davidson Day); (15) four approved mild rows taken early; (16) out-of-date counts.

Pass 2, all fixed: (1) a `plain-ok` marker the checker could not read (Latin); (2) an "its" with nothing to refer to
(Cannon); (3) "Two-child families get nothing" still at Charlotte Christian, in the verdict and
in a dev-only `verify` flag, which parents never see.

### Phase 2 (2026-12-24)

- **Approval:** the user approved the English as it stood.
- **Work:** 221 distinct strings per locale (105 After School, 96 Financial Aid report, 8 Summer Programs, 7 Compare,
  5 Tuition & Aid content blocks), equal in all nine. Each was revised from its approved predecessor by one translator
  per locale and applied centrally by stamp. No untouched translation changed.
- **Central fixes:** units left in English in it, bn, hi and fa. They and the soft spots are in
  `src/data/overlays/NOTES.md`.
- **Checks:** `npm run build` green (so `check:live` is back to 0); `check:fr`, `bidi`, `fa`, `hi`, `script`, `money`, `currency`,
  `moneytext`, and `check_figures.py` and `check:sepdrift` per locale pass; `check:digits` 4 to review, all kept on purpose
  (`NOTES.md`). `check_work_integrity.mjs` was replaced by a scripted comparison, as in batches 1–3.
- **Browser:** the changed lines were found in es, hi and fa on all 13 school pages and in Compare, and in fa and ar at
  390px on three, except two that no parent page shows: Trinity's V19299 (above) and Charlotte Christian's dev-only
  `verify` flag (`e51270c8`), which is translated all the same. No English left, no overflow, no script error.
  `audit:mobile`, `audit:rtlpunct`, `audit:daterender` and `audit:moneyrender` at default scope pass, run one at a time.
- **English left as it was, for a later pass:** `5de62fbb`, `9de69db4`, `8c18e609`, `5631f004` and `a0a717e8` open with
  bare "No X · no Y" lists that can read as "does not exist"; `723e367a` "publish no merit scholarships of their own"
  can read the same way; `c0df7f10` is a grade list with no verb; `25c0c0f8` "enrollment" could mean the club or the
  school; `dcf7003c` "the youngest families" could mean young parents; `4d139776` "stack"; `85a39526` still quotes
  "good standing"; `3da746bb` "so the school does not publish" is a loose inference; `f05d168b` "every day" is unclear.
