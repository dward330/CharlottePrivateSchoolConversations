---
name: voicepass
title: Speak with the school, batch 1 of 5 — Faith & Spiritual Life and Learning Support
status: implemented
phases: 2
created: 2026-12-24
branch: feat/voicepass
prs: [640]
---

# Speak with the school, batch 1 of 5 — Faith & Spiritual Life and Learning Support

**This document is also the shared method for `voicepass2` to `voicepass5`.** Those plans hold
only their own scope and notes and point back here.

## Goal

Parents should read our pages as someone who knows the school talking to them, not as an
inspector holding up scraps of the school's wording. The user approved a rewrite of 1,265
lines (2026-12-24). This batch ships 381 of them, in 380 passages (8,800 words): every
Faith & Spiritual Life and Learning Support line and the Compare cells that restate them. It
worked when every line reads naturally, no fact moved, and nine languages match.

## Context

- **The standard** is *Speak with the school* in CLAUDE.md's Plain-language standard (PR #639).
  The hook rule `quoted` in `scripts/check_plain_language.mjs` enforces the short-fragment case.
- **The scan** read every English passage on `main` at `a6cb2056` and suggested 1,998 rewrites:
  1,265 `clear` and 733 `mild`. The user approved doing the clear ones, in batches by section.
- **The data** is in [`voicepass-data/`](voicepass-data/):

| File | What it holds |
|---|---|
| `rewrites.json` | Every change, batches 1 to 7. Batches 1 to 5 are the clear ones, 6 and 7 the milder ones: `id, batch, kind, school, area, file, path, text, old, new, why`, and `flags` on 369 of them (below). `text` is the whole passage and is the key. |
| `mild.json` | The mild ones: 733 at first, 718 after batches 3 to 5. **Removed 2026-12-24:** its rows are now batches 6 and 7 in `rewrites.json` ([`voicepass6.md`](voicepass6.md), [`voicepass7.md`](voicepass7.md)). |
| `apply.mjs` | Applies one batch: `--batch N [--keep ids] [--dry-run]`. |
| `brief.md` | The brief the scan's readers followed: what to flag, what to keep, how to rewrite. |

- **Rehearsed while planning.** All five batches were applied to a throwaway worktree. 1,224 of
  1,233 passages were placed (the other nine are batch 4's tuition-history paragraphs, which live
  in `source-material/`). `tsc -b` and 30 checks passed, among them `check:faithrows`,
  `check:lsrows`, `check:admrows`, `check:transportation`, `check:consistency`,
  `check:matrices`, `check:cardlink` and `check:schema`. The report's quoted-fragment count fell
  from 147 to 11. Not rehearsed: a browser, the translations, and the three stamp checks.
- **What was and was not read.** Every rewrite was checked by script: its old text is present
  once, its figures are unchanged (four dropped a "404" or a "1c" on purpose), and it is within the
  30-word limit. About 300 of the riskiest were read closely against the original.
  **The rest have not been read a second time**, so step 4 does that.

## Decisions

- **Five plans, five PRs** — each batch gets its own English review and reaches `main` finished.
  One 1,265-line PR could not be reviewed or recovered if interrupted.
- **Run them in order, one at a time** — every batch edits `src/data/metricValues.ts` and its
  overlay, so two open branches would conflict.
- **A card and the Compare cell that restates it change together.** `apply.mjs` matches by text,
  so a sentence that sits in two places changes in both. 15 of this batch's passages do.
- **Meaning first.** A figure, name, condition ("space permitting"), requirement or "not
  published" must survive. When a rewrite loses one, fix the rewrite or keep the original.
- **The research records keep the quotes.** `source-material/` is not edited in this batch: it is
  where the school's exact words stay on file.
- **No quote is reworded inside its quote marks.** A line either keeps a quote verbatim or drops
  the marks and speaks in our words.
- **Mild lines wait.** 23 of them share a passage with a clear one, so their `text` key goes
  stale once a batch ships. A later mild pass must re-key those first.

## Approvals needed

None. The user approved the rewrites as a set on 2026-12-24 and reviews the English of each batch
before translation. No card, section, title or layout changes, so there is no design step.

## Out of scope

- The mild rewrites, which became batches 6 and 7.
- Statements of faith and official names, which stay as published.
- Card and area titles. If a title must change it needs `cardLinkAliases.ts`; none does here.
- "Not a figure the school reports itself", which repeats across many Compare college notes.
  Change it everywhere at once or not at all.

## Steps

### Phase 1 — English

1. **Collect the user's kept lines.** Their private review page
   (<https://claude.ai/artifact/NKmqsXcfhzikU2ahkxAirC>) has a "Keep the original" button on each
   line and copies text such as `Keep the original on these lines: V882, V1207b`. The marks live
   only in their browser. Use any IDs given in the `/implement` message. If there are none,
   apply everything and say so in the report.
2. **Apply the batch.** `node .claude/plans/voicepass-data/apply.mjs --batch 1 --keep <ids>`.
   Expect `381 changes in 380 passages; 380 placed, 0 not placed`, less any kept. A NOT PLACED
   line means the passage changed after 2026-12-24: read it as it is now and rewrite it by hand
   to the same standard, or drop it if it no longer has the problem.
   `apply.mjs` writes files directly, so **the hook does not run**. Afterwards run
   `node scripts/check_plain_language.mjs --file <file>` on each changed file and fix what a
   changed line raises.
3. **Settle this batch's notes** (below).
4. **Read every change for meaning**, old beside new, school by school. Read rows with `flags`
   first (14 here): a flag means a count word, a date or a word class such as "required",
   "optional", "only", "at least" or "not published" appeared or disappeared. Most are harmless.
   Then read the rest. Look for:
   - a dropped condition or a softened rule;
   - "the school says" lost from a claim we cannot vouch for;
   - "not found" turned into "does not exist";
   - "we looked / we found" research talk, which belongs in a `kind: 'verify'` flag;
   - a statement of faith or human-sexuality passage touched in any way (never);
   - a student named (never).
5. **Write the review file** `.claude/plans/voicepass-data/review-batch1.md`: before and after for
   every changed passage, grouped by school, with the page link. The user reads this.
6. **Record the build state.** Run `npx tsc -b`, `npx vite build` and the English checks under
   Verification. **`npm run build` stops at `check:live` until Phase 2**, because every
   changed English string has lost its translations. That is expected, in the
   `faith-spiritual-life`, `learning-support` and `metric-values` overlays only. Record the count.

**→ STOP. `/implement` ends its turn here and waits for the user's review.**

### Phase 2 — Every other locale

Prose overlays only, for the nine `PROSE_TRANSLATED` locales (`es bn ht te fr fa it hi ar`). No
locale catalog changes in this batch.

1. **Snapshot the old work files** (`git show main:src/data/overlays/work/<topic>.<lang>.json`), so
   each changed string can be paired with its reviewed predecessor.
2. **Splice.** For each topic and locale:
   `node scripts/i18n_splice_work.mjs --lang <l> --topic <t>`. The `added` count must equal the
   number of distinct changed strings, and be the same in all nine.
3. **Translate as a revision of the old translation**, keeping its terms and date forms, and keep
   the point of the change: natural speech, no scrap quotes. Key by English text, never by index.
   Figures stay char-for-char. Follow `src/data/overlays/NOTES.md` and
   `.claude/docs/prose-translation-architecture.md`. Area names in prose use each catalog's own
   `topics.<slug>`. Locale agents need separate scratch folders.
4. **Build the overlays:** `node scripts/i18n_build_overlay.mjs --topic <t> --lang <l>`.
5. **Check, then PR** (`--body-file`), merge, pull `main`, flip the INDEX row.
   **Do not deploy.**

## Notes for this batch

- **Policy lines the readers were unsure about.** The user may prefer the school's exact words:
  V12612, V12614, V12811. List them at the top of the review file and ask.
- **Rules left quoted on purpose:** V11797, V12876, V13019, V13021, V12957, V13045, V11936, V11937,
  V12621, V12187, V12188, V20385 (scan IDs with no rewrite, so nothing to do). V11796 also keeps its quoted
  doctor's-note rule, so its passage measures grade 13.4. Accept it.
- **"Executive function" and "social-emotional"** are explained in parentheses where a quote used
  to carry them (V11671, V11692, V20578, V20581, V12194, V12216, V12120). Keep the wording the
  same in the card and its Compare cell.
- **No fee amount may enter an `ls-*` Compare cell** (`check:lsrows` fails on one).
- **School at a Glance** repeats some mission and church facts from Faith. None of the changed
  lines is one of those; if step 2 or 3 changes one, change both.

## Files touched

| File | Change |
|---|---|
| `src/data/faithLife/*.ts`, `src/data/learningSupport/*.ts` | edit — reworded prose |
| `src/data/metricValues.ts` | edit — `faith-*` and `ls-*` cells and tooltips |
| `src/data/overlays/{faith-spiritual-life,learning-support,metric-values}.<lang>.json` and `work/` | edit — Phase 2 |
| `.claude/plans/voicepass-data/review-batch1.md` | new |
| `.claude/plans/voicepass.md`, `INDEX.md` | edit — status |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` and `npx vite build` — clean
- [ ] `npm run check:faithrows`, `check:lsrows`, `check:admrows`, `check:consistency`,
      `check:matrices`, `check:spelling`, `check:flags`, `check:schema`, `check:chrome`,
      `check:moneytext`, `check:cardlink`, `check:transportation` — all pass, as in the rehearsal
- [ ] `node scripts/plain_review.mjs --dir src/data/faithLife --small-markers --out <scratch>.md --check`,
      and the same for `learningSupport`. **Guard (d), quoted spans differ, fails on purpose.** Read
      every other failure; none may be a changed fact.
- [ ] `git diff --stat` — only the files above; the diff holds string changes only
- [ ] Browser, `?lang=en`, every card open: two schools per area, and Compare › Faith and
      Compare › Learning Support. No literal `**`, no cut-off sentence.

### Phase 2 — Locales

- [ ] `npm run build` — green end to end (`check:live`, `check:runtime`, `check:dates`)
- [ ] `check:fr`, `check:bidi`, `check:fa`, `check:hi`, `check:digits`; `check_figures.py` and
      `check:sepdrift` per locale; `i18n:leaks -- --lang <l>`; `check_work_integrity.mjs`
- [ ] `audit:mobile`, `audit:daterender`, `audit:rtlpunct` at their default scope, each to a log file
- [ ] Browser: one school in `es`, `hi` and `fa`

## Risks

| Risk | Mitigation |
|---|---|
| A friendlier sentence says something the school did not | Step 4's full read, then `/implement`'s adversarial review |
| A card and its Compare cell drift apart | Text-keyed tool, plus `check:faithrows` and `check:lsrows` |
| `main` moves before a later batch runs | Changed passages are reported as NOT PLACED, never guessed |

## Open questions

- Which lines does the user want kept? — **default:** none; apply all and say so.
- Should V12612, V12614 and V12811 keep the school's exact words? — **default:** use the rewrite,
  and show the three at the top of the review file.

## Implementation notes

### Phase 1 (2026-12-24)

- **Kept lines:** the user gave none, so all 381 rewrites went in.
- **Own read:** every change was read old against new. Three were reworded (V13057, V13428, V12189).
- **`check:live`** fails as expected until Phase 2: 395 stale entries per locale before the review
  fixes, all in `faith-spiritual-life`, `learning-support` and `metric-values`.
- **Browser:** every change was found on the rendered page (`?lang=en`), including the Learning Support
  picker and the Compare tooltips; no overflow (Cannon and Trinity at 390px), no script error.
- **Beyond the ledger:** the review added three Compare cells (X1–X3) to `rewrites.json`. Trinity's `groups.entries[0].muted` is gone, so Phase 2 has one string fewer there.
- **Batch 5 (V4968)** already says "faculty or staff members" for the same Trinity fact; keep it.

### Adversarial review 2026-12-24

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 | 16 | 16 | 0 | 16 | 0 |
| 2 (on the pass-1 fixes) | 3 | 3 | 0 | 3 | 0 |
| 3 | skipped: every pass-2 fix was a pure deletion | | | | |

Pass 1, all fixed: (1) Covenant Day's Compare cell still quoted the "Christ-follower" rule; (2) Charlotte
Christian's "this semester" dated to fall 2026; (3) Providence Day's counseling line narrowed the school's
"social-emotional programming"; (4) Trinity's Camp Kanuga retreat stated too firmly for a photo caption;
(5) Charlotte Catholic's chapel-prayer line read badly; (6) the user's 2026-11-29 quote "to advocate for the
voiceless" restored; (7) Trinity's "biweekly" credited to the school; (8) a stiff Country Day line; (9) Carmel's
Chapel Day wording; (10) Trinity's "staculty" → "faculty or staff members"; (11) two Compare cells still quoted
plan names; (12) an added purpose in Charlotte Catholic's evaluator line; (13) Hickory Grove's apologetics line
credited to the school; (14) leftover capitals; (15) dev-only notes that said "quotes"; (16) this record.

Pass 2, all fixed: (1) an unused source and note on Trinity's Small Groups card; (2) a stray "also";
(3) a bookkeeping row in `rewrites.json`.

### Phase 2 (2026-12-24)

- **Approval:** the user approved the English as it stood, so V12612, V12614 and V12811 keep the rewrite.
- **Work:** 383 distinct strings, 398 work-file entries per locale (196 / 144 / 58), added counts equal in
  all nine. Each was revised from its approved predecessor by one translator per locale, applied centrally by stamp.
- **One extra unit in bn and te:** Charlotte Catholic's `verdicts.attn.head`, so one card uses one word for
  "executive function". No other shipped translation changed.
- **Seven central wording fixes** after the translators finished; they and the soft spots are in
  `src/data/overlays/NOTES.md`.
- **Checks:** `npm run build` green (so `check:live` is back to 0); `check:fr`, `bidi`, `fa`, `hi`, `script`, and `check_figures.py` and
  `check:sepdrift` per locale pass. `check:digits` 3 to review, all kept. `check_work_integrity.mjs` fails by
  design when the English itself changed; a scripted comparison replaced it (same text, stamps and paths in all
  nine, overlays equal to work files, no untouched translation moved but the two above).
- **Browser:** every changed line found rendered in es, hi and fa on all ten school pages and in Compare, and in
  fa and ar at 390px on three; no English left, no overflow, no script error. `audit:mobile`, `audit:rtlpunct` and
  `audit:daterender` at their default scope: all pass, no finding.
- **For batches 2 to 5:** the pairing, brief and self-check approach worked in one pass. Tell translators that
  "not all" needs an unambiguous form in hi and fa.
