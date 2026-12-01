---
name: pctrange
title: Keep the % inside the bidi isolate on a percent range, so fa/ar show "74–100%" not "%74–100"
status: implemented
phases: 1
created: 2026-12-01
branch: fix/pctrange
prs: [550]
---

# Keep the % inside the isolate on a percent range

## Goal

In `fa` and `ar`, a percent range such as `74–100%` renders with its `%` on the far left
(`%74–100`), while a single percent like `32.7%` keeps it on the right. After this change every
percent range renders `74–100%` in RTL, with the sign beside the high figure. It works when the
glyph x-position of the `%` is right of the `100` on a real fa and ar page.

## Context

- `isolateFigures()` in `src/lib/format.ts` wraps bidi-neutral figure shapes in LRI…PDI isolates
  for RTL locales only. Its range branch,
  `\d+(?:[.,:]\d+)*(?:\s?[–-]\s?\d+(?:[.,:]\d+)*)+`, stops before a trailing `%`. So
  `74–100%` becomes `⁦74–100⁩%`. The `%` is neutral and sits outside the isolate, so RTL draws it
  on the far side.
- **Measured 2026-12-01** (plan `nc2026`, Phase 2 browser check), by glyph x-position in Chrome on
  the Charlotte Christian and Charlotte Catholic cards in fa and ar. The range digits are in the
  right order, but in all four cases the `%` sits ~13px left of the low figure.
- **Scope, scanned from the data:**
  - 10 distinct translated strings in each of the fa and ar overlays: `2–4%`, `2–4.5%`, `32–52%`,
    `3–5%`, `4.7–4.8%`, `5.1–5.3%`, `5.5–8.5%`, `5–7%`, `74–100%`, `75–100%`.
  - 17 hits in the English `src/data`, `src/content` and `src/locales` (these reach RTL pages
    through untranslated figure fields).
  - No `74%–100%` shape (a % on both ends) exists anywhere, so no new branch is needed for it.
- `scripts/check_rtl_bidi.mjs` mirrors the regex because `format.ts` cannot be imported under
  Node. **Its mirror is stale:** it still has the pre-2026-10-25 year-range branch
  `\d{4}[–-]\d{2,4}` and has no generic range branch. So the checker has not tested short ranges
  (`10–12`) since they were added.

## Decisions

- **Single phase.** No user-facing string changes, only where an existing `%` is drawn.
- **Extend the range branch with an optional `%`** rather than adding a new alternative. The
  branch is tried first, so `74–100%` is taken whole. A single `82%` has no dash and still falls
  to the percent branch. LTR locales are untouched (`isolateFigures` returns early).
- **Resync the checker's mirror** to the live regex, character for character, in the same PR.

## Approvals needed

None. This is a render-defect fix with no new card, row, string or styling. It changes only the
order an existing glyph is drawn in, so it is not a UX change under the UX-design standard and
needs no Claude Design step.

## Out of scope

- Money ranges (`$a–$b`), a different path through `localizeMoneyText()` (memory: still reverses,
  write them in words).
- Any wording change. No deploy: `npm run deploy` is the user's call, every time.

## Steps

1. In `src/lib/format.ts`, change the range branch to end in `%?` and add one paragraph to the
   comment above `isolateFigures()`: percent ranges joined 2026-12-01, with the measurement.
2. In `scripts/check_rtl_bidi.mjs`, replace the mirror regex with the live one. Add
   `NEUTRAL_CASES` rows for `10–12` (grade band), `74–100%` and `5.5–8.5%` (percent ranges), so
   the WHOLE check asserts that each sits in one isolate.
3. **Negative test (isolated):** with step 2 done and step 1 reverted, `npm run check:bidi` must
   fail on exactly the two percent-range rows. Restore step 1, and it passes.

## Files touched

| File | Change |
|---|---|
| `src/lib/format.ts` | range branch gains `%?`; comment |
| `scripts/check_rtl_bidi.mjs` | mirror resynced; three new cases |
| `.claude/plans/pctrange.md`, `INDEX.md` | plan, status |

## Verification

- [ ] `npm run check:bidi` passes; the negative test in step 3 fails for the right reason
- [ ] `npx tsc -b` is clean; `npm run build` succeeds
- [ ] Real Chrome (`vite preview`), fa and ar, Charlotte Christian and Charlotte Catholic College
      Support cards: the `%` x-position is right of the high figure, and the low figure is left
      of the high one
- [ ] A page whose percent range sits in an untranslated figure field (`32–52%`), in fa: same
      measurement
- [ ] `en` and `es`: the same pages are byte-identical in the DOM text (no isolate added)

## Risks

| Risk | Mitigation |
|---|---|
| The wider match swallows a `%` that belongs to the next token | `%` must touch the last digit (no space allowed); no `a–b %` shape exists in the data |
| The mirror drifts again | step 2 copies the live regex; the comment names the source |

## Implementation notes

### Build (2026-12-01)

- **Deviation: `check_rtl_bidi.mjs` now asserts its regex copy equals the live one.** Every case
  row runs against the checker's own copy, so reverting `format.ts` alone could never fail a case
  row. That blind spot is how the copy drifted after 2026-10-25. Section 0 reads
  `isolateFigures()` out of `src/lib/format.ts` and fails if the two differ.
- **Step 3's negative test, as actually run** (the plan's wording, "revert step 1, fail on the two
  percent-range rows", cannot happen; review finding #1):
  - Revert `%?` in `format.ts` only: fails on `BAD  mirror matches isolateFigures() in
    src/lib/format.ts` alone (`✗ 1`).
  - Revert `%?` in both copies: fails on exactly the percent-range rows, e.g.
    `"متن ⁦74–100⁩% متن"`. That was `✗ 4` before review fix #2 (the fa and ar "whole" rows) and
    `✗ 8` after it (the plain fa and ar rows too).
  - Both files were restored byte for byte (`cmp`), and `check:bidi` passed again.
- **`isolateFigures()` runs twice on some text** (`localizeMoneyText()` and a component both call
  it). A bare percent was already double-wrapped before this change (`⁦⁦32.7%⁩⁩`), and a percent
  range now renders `⁦74–⁦100%⁩⁩`. An LTR isolate inside an LTR isolate draws the same, as
  measured below. Left as is: making it idempotent is outside this plan.
- **Browser check** (headless real Chrome, `vite preview`), glyph x-positions:
  - fa and ar, Charlotte Christian (`74–100%`) and Charlotte Catholic (`75–100%`) College Support
    cards: low < high < `%` in all four. fa Charlotte Christian is 124 < 147 < 172; before the fix
    the `%` was at 124, left of the low figure.
  - ar Charlotte Christian After School `32–52%`: 778 < 801 < 818. The fa translation words this
    range "32 تا 52%", so its `52%` is a single percent, which was already handled.
  - en and es: the same card has no isolate, and the text is unchanged.
- `npx tsc -b` is clean, and `npm run build` succeeds.

### Adversarial review 2026-12-01

**Pass 1** (commit reviewed `df7bf20c`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined.

- #1 (R1) should-fix: Step 3's negative test was not possible as written, and no note said so.
  **Fixed** (the notes above).
- #2 (R2) minor: the plain percent-range rows only checked that some isolate was present.
  **Fixed**: rows without a `$` now require the whole input in one isolate.
- #3 (R3) minor: the comment inside the regex did not list percent ranges. **Fixed.**

**Pass 2** (fix diff `df7bf20c..e6dc83ab`): 0 found. The reviewer re-ran both negative tests (`✗ 1` for `format.ts` only, `✗ 8` for both copies) and confirmed the double-wrap and overlay claims above.

Fixed, not re-reviewed: none. Open: none.
