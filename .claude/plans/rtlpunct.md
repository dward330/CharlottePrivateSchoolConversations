---
name: rtlpunct
title: Keep an English text's own punctuation beside it in fa/ar ("Jr.", "p.m.", whole-English strings, English quotes)
status: implemented
phases: 1
created: 2026-12-16
branch: fix/rtlpunct
prs: [586]
---

# Keep an English text's own punctuation beside it in fa and ar

## Goal

In the two right-to-left locales (`fa`, `ar`), punctuation that belongs to an English
(Latin-script) text is drawn on the wrong side of that text. Three examples:

- `Frank R. Thies, Jr.` shows as `.Frank R. Thies, Jr`.
- `4:00 p.m.` shows as `.4:00 p.m`.
- `“Lake Normal High School”` shows with its curly quotes facing the wrong way.

After this change, each of those draws as it does in English, on every school page and on
Compare. It works when a glyph x-position scan in real Chrome finds the period to the
right of the `r` in `Jr`, and the opening `“` to the left of its text, at every site in fa
and ar, while English and the other seven locales render byte for byte as before.

## Context

**Found in plan `addschoolglancelatin` Phase 2 (2026-12-15)**, on Charlotte Latin's School
at a Glance cards. That plan recorded it under its Phase 2 notes as a pre-existing defect it
did not fix. Country Day's live board note (`Ronald E. Eliasek, Jr.`,
`src/data/schoolGlance/charlotte-country-day.ts:249`) already shows it.

**Why it happens.** `.`, `,`, `"`, `“` and `”` are bidi-*neutral*. A neutral that sits
between an English letter and right-to-left text (or the end of an RTL paragraph) takes the
paragraph's direction, so it is drawn on the far (left) side of the whole English run. This
is the same family as the figure defects `isolateFigures()` already fixes. Those were digit
shapes; these are letter shapes.

**Measured in real Chrome during planning (2026-12-16)**, headless, `channel: 'chrome'`, in
a `<html dir="rtl">` page. The method sorts each Latin character and punctuation mark by
its glyph's left edge (`Range.getBoundingClientRect()`) and prints them left to right.
`LRM` is U+200E, `LRI…PDI` is U+2066…U+2069. Spike scripts:
`node_modules/.cache/rtlspike/spike.mjs` and `spike2.mjs` (gitignored, may be gone; the
method is the one in `pctrange`).

| Case (fa or ar text around it) | Raw | With the fix |
|---|---|---|
| `… Masanori Toguchi Jr.، از …` | `.MasanoriToguchiJr` | LRM after `Jr.`: `MasanoriToguchiJr.` ✓ |
| same, `Jr.` alone wrapped in LRI…PDI | | `Jr.MasanoriToguchi` ✗ **worse**: the isolate is itself a neutral and jumps the name |
| title, whole string `Frank R. Thies, Jr.` | `.FrankR.ThiesJr` | LRM at end: `FrankR.ThiesJr.` ✓ |
| `سفر Washington D.C. یعنی` | `.WashingtonD.C` | LRM: `WashingtonD.C.` ✓ |
| `… 4:00 p.m.` (end of string) | `.p.m` | LRM: `p.m.` ✓ |
| whole string `Lower School.` | `.LowerSchool` | LRM at end ✓ |
| whole string `"Inward. Outward. Forward."` | `".Inward.Outward.Forward"` | LRM at both ends ✓ |
| `تقول “Lake Normal High School” في` | `”LakeNormalHighSchool“` (quotes face the wrong way) | LRI…PDI around the quote, marks included ✓ |
| `تقول المدرسة: “or a boarding school.”` | `”.oraboardingschool“` | LRI…PDI around the quote ✓ (LRM at both ends also ✓) |
| `… در Middle School. بر اساس …` (a Farsi full stop after an English word) | `.MiddleSchool` | **correct as is**: this period ends the RTL sentence, so it belongs on the left. Leave it alone. |

The last row is why the fix cannot be "every period after an English letter". Most periods
in the corpus are that last shape and are correct.

**Size, scanned from the shipped fa/ar overlays (2026-12-16).** The scripts are
`/private/tmp/claude-501/s/459168682221/scratchpad/rtlscan2.py` and `rtlscan3.py`
(scratch, may be gone; the patterns are in Step 1).

- Abbreviation periods: **fa 330, ar 155.** `p.m.` (194 / 77), `a.m.` (82 / 34), `P.E.`,
  `Jr.` (12 / 12), `D.C.`, `Blvd.`, `A.P.`, `Inc.`, `N.C.`, `U.N.`, `Co.`, `B.S.`,
  `I.R.S.`, `St.`, `S.L.A.M.`, `wk.`, `lbs.`.
- Whole-English strings (no Arabic-script letter) that start or end with a neutral mark:
  **fa 38, ar 39.** Examples: `Edward J. Fox, Jr.` and `Arch N. McIntosh, Jr.` (Latin's
  History titles), `Lower School.`, `B.S.`, verbatim English quotes, and
  `TK/K Fly By Open House — 9:30–11:00 a.m.`.
- English text inside double quotes (`"…"` or `“…”`) in an Arabic-script string: **fa 266,
  ar 454.** Curly-quoted ones (fa 11, ar 55) are visibly wrong even with no inner
  punctuation. Straight-quoted ones are wrong only when punctuation sits inside the closing
  quote (fa 118, ar 143 with inner punctuation).
- Untranslated English fields (names, show titles) never reach the overlays but render raw
  on fa/ar pages. Examples: `Calvin Davis Jr.` in `sportsPrograms/charlotte-country-day.ts`,
  and `Into the Woods Jr. (MS, Nov)` in `artsMatrix.ts`. The scan above does not count them,
  which is why Step 4's browser census is the real measure. **An overlay scan is a lower
  bound.**

**Where text passes through today** (all RTL-only, all render-time; overlays store no bidi
characters, memory `rtl-overlays-store-no-bidi-isolate`):

- `isolateFigures(text)` in `src/lib/format.ts` (around line 126) returns `text` untouched
  unless `<html dir="rtl">`, then wraps figure shapes in LRI…PDI. Its callers:
  - `src/main.tsx` registers it as the **leaf transform** (`setLeafTransform`). So
    `localized()` in `src/lib/localizeData.ts` runs it on every string leaf of every topic
    that has an overlay, translated or not. It skips URL, email, id and slug keys
    (`NO_TRANSFORM_KEY`) and values starting `http:`, `mailto:`, `tel:`, `/` or `#`
    (`NO_TRANSFORM_VALUE`).
  - `localizeMoneyText()` (same file) ends in `isolateFigures(...)` on both paths.
  - Direct calls in `src/pages/Compare.tsx` (labels, notes, the cycle) and
    `src/components/CompareMatrixRows.tsx` (cell subs and lines).
- **It can run twice on one string** (the leaf transform, then `localizeMoneyText()` in a
  component). `pctrange` recorded a double-wrapped isolate as harmless. The new step must
  be **idempotent**: never add a mark beside one already there.
- `scripts/check_rtl_bidi.mjs` (`npm run check:bidi`, **not** in the build) tests
  `format.ts`'s RTL logic under Node with a mirror of the regex. Its Section 0 reads
  `isolateFigures()` out of `format.ts` and fails if the copy differs. The new regexes need
  the same treatment, or the mirror drifts as it did before `pctrange`.
- **Autolinking uses `\S+`.** `URL_RE = /https?:\/\/\S+/` in `src/lib/prose.ts:36` and
  `/(https?:\/\/[^\s]+)/g` in `src/components/ProseContent.tsx:10`. An LRM is not
  whitespace, so an LRM placed right after a URL would be swallowed into the link's `href`.
  The new step must never put a mark touching a URL or an email.
- `SchoolGlance.tsx` already wraps year chips and digit-only figures in `<bdi dir="ltr">`.
  Those are not affected.

**The nearest precedent is `pctrange`** (`.claude/plans/pctrange.md`, PR #550): a narrow,
RTL-only addition to `isolateFigures()`, a resynced mirror in `check:bidi`, an isolated
negative test, and a glyph x-position check in Chrome. Follow its shape.

## Decisions

- **Single-phase.** It adds no user-facing text: only invisible marks at render time in fa
  and ar. No overlay, work file or locale catalog changes.
- **Name: `rtlpunct`**, not `rtlnames`, because the defect is broader than names
  (abbreviations, whole-English strings and quotes). Chosen at planning; the user did not
  name it.
- **An LRM after the mark, not an isolate around the abbreviation.** The measurement above
  shows that isolating only `Jr.` moves it in front of the name. Isolating the whole English
  run would work, but finding where a name begins inside Farsi prose is guesswork. An LRM is
  a strong left-to-right character, so a neutral between two left-to-right characters stays
  left-to-right (bidi rule N1), whatever comes before it. The `format.ts` comment says an
  LRM is "not sufficient" **for money**; that is a different case (a `$`-digit cluster
  positioned as a unit). The new comment says so, so the two do not read as a contradiction.
- **Three shapes, each closed and narrow:**
  - **A — abbreviation period.** A closed list (Step 1) plus dotted initials of 1–2 letters
    per segment (`p.m.`, `D.C.`, `Ph.D.`). The period after a full English word
    (`School.`) is the Farsi or Arabic sentence end and is **never** touched.
  - **B — a whole-English string.** If a string has a Latin letter and no Arabic-script
    letter, put an LRM after a trailing neutral run and before a leading one. In an RTL page,
    such a string's punctuation all belongs to the English.
  - **C — an English quote inside Arabic-script text.** A `"…"` or `“…”` span whose content
    has a Latin letter and no Arabic-script letter gets LRI…PDI around it, marks included.
    An isolate rather than an LRM pair, because curly quotes need the whole span laid out
    left to right to face the right way.
- **Guillemets `«…»` are excluded.** They mirror correctly in RTL (`«Blue»` measured fine by
  the scan). Step 4's census reports any Latin-content guillemet span with inner trailing
  punctuation. If any is drawn wrong, add it to shape C in this PR and note it.
- **A Farsi or Arabic sentence that ends on an abbreviation** (`… 4:00 p.m.`) keeps its
  period with the abbreviation. One period serves both, and keeping `p.m.` whole reads
  better than a period stranded at the far left.
- **Put it in `format.ts` and call it from the end of `isolateFigures()`.** Every existing
  caller (leaf transform, `localizeMoneyText()`, Compare) then gets it with no new call
  sites. It is exported under its own name so `check:bidi` can test it.
- **A committed audit, `npm run audit:rtlpunct`**, modeled on `audit:daterender`. This
  defect class keeps recurring (year ranges 2026-07-30, `+` 2026-10-13, short ranges
  2026-10-25, percent ranges 2026-12-01, and now this). Each time it was found by a reader,
  and a scan should find the next one. It needs `vite preview`, so it stays out of the build,
  like the other audits.
- **No UX approval and no design step.** This only changes which side an existing glyph is
  drawn on, as `pctrange` did. It adds no card, row, string or style.

## Approvals needed

None. It is a render-defect fix with no new card, row, string or styling, so the UX-design
gate and the design-project steps do not apply (precedent: `pctrange`).

## Out of scope

- **The Farsi or Arabic full stop after an English word** (`… Middle School. …`). It is
  correct, as measured.
- **Money ranges `$a–$b`**: a different path, still reversed and worded around (memory
  `rtl-figure-range-reverses`).
- **Making `isolateFigures()` idempotent for figures** (the double wrap `pctrange` noted).
  Only the new step must be idempotent.
- **The Latest News section**: fetched live, never translated, never touched by
  `localized()`.
- **English and the seven LTR locales**: the step returns early outside RTL.
- **No deploy.** `npm run deploy` is the user's call, every time.

## Steps

Single-phase: it adds no user-facing text.

1. **Add `keepLatinPunctuation(text)` to `src/lib/format.ts`**, just below
   `isolateFigures()`, exported. It returns `text` unchanged when `!isRtl()`. Otherwise it
   applies three passes in this order (C, then A, then B):

   - **C — English quotes.** Run this only when `text` has an Arabic-script letter.
     Replace each `"[^"]*"` and `“[^”]*”` span whose content has `[A-Za-z]` and no
     Arabic-script letter with `LRI + span + PDI`. Skip a span already preceded by LRI.
     Use the Arabic-script class
     `[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]` and define it once as a
     const.
   - **A — abbreviation periods.** Insert LRM after the final `.` of
     `(?<![A-Za-z0-9.@/_-])(?:Jr|Sr|St|Dr|Mr|Mrs|Ms|Blvd|Ave|Rd|Inc|Co|Ltd|Mt|Assoc|Prof|Rev|vs|etc|wk|lbs?|(?:[A-Za-z]{1,2}\.)+[A-Za-z]{1,2})\.(?!‎)`.
     The lookbehind keeps it out of domains, emails and paths: `hgchristian.org.` and
     `example.co.uk.` must not match. Re-run the overlay scan from Context, and add any
     other abbreviation it shows ending a token before Arabic-script text. Do not add a
     word that is also a common sentence-final word.
   - **B — whole-English string.** If `text` has `[A-Za-z]` and no Arabic-script letter:
     - if it ends in a run of `[.,;:!?"'”’…]`, append LRM;
     - if it starts with `["'“‘(]`, prepend LRM;
     - not when one is already there.

   **Never put a mark touching a URL or an email.** Skip pass B's trailing LRM when the last
   whitespace-delimited token contains `://`, `www.` or `@`. Skip pass A inside such a
   token, which the lookbehind already does. Then make `isolateFigures()` end with
   `return keepLatinPunctuation(<its current result>)`. Write a comment in `format.ts`'s
   style that covers:
   - why the step exists, and the 2026-12-16 measurement table in short;
   - why an LRM works here although the money comment says it does not;
   - why the sentence-final Farsi or Arabic period is left alone.

2. **Mirror and test it in `scripts/check_rtl_bidi.mjs`.**
   - Copy the three regexes character for character, and add a Section 0 assertion that
     each copy equals the one in `format.ts` (read it the way Section 0 reads
     `isolateFigures()` today).
   - Add cases. Each row asserts the exact RTL output and that LTR returns the input byte
     for byte:
     - `مدیر: Masanori Toguchi Jr.، از` → LRM after `Jr.`
     - `Frank R. Thies, Jr.` → trailing LRM
     - `4:00 p.m.` and `8:00 a.m.–12:00 p.m. متن` → LRM after each `m.`
     - `سفر Washington D.C. یعنی` → LRM after `D.C.`
     - `در Middle School. بر اساس` → **unchanged** (the Farsi full stop)
     - `تقول “Lake Normal High School” في` → isolate around the curly quote
     - `و "Ensembles may perform." هر دو` → isolate around the straight quote
     - `«Blue» متن` → unchanged
     - `finance@hgchristian.org.` and `ببینید https://example.org/a.b.` → **no mark**
       (the URL and email rule)
     - running the function twice gives the same output as running it once
       (idempotence)

3. **Negative test, isolated** (per `pctrange` and the testing standard).
   - Revert pass A in `format.ts` only: `check:bidi` must fail on the Section 0 mirror line
     alone.
   - Revert it in both copies: it must fail on exactly the abbreviation rows.
   - Restore both, confirm with `cmp` against a saved copy, and `check:bidi` passes.
   - Record which messages printed.

4. **Add `scripts/audit_rtl_punct.mjs` and `"audit:rtlpunct"` in `package.json`.** Model it
   on `scripts/audit_date_render.mjs`:
   - same flags (`--lang`, `--base`, `--all`, `--since`, `--headed`);
   - headless real Chrome by default;
   - `domcontentloaded` plus a settle wait, never `networkidle`;
   - every `<details>` forced open, every admissions band tab clicked;
   - the same scope logic through `scripts/audit_scope.mjs`;
   - one progress line per page;
   - `--lang` limited to RTL locales, default `fa ar`.

   On each page it walks the text nodes outside `.news-*`. For each occurrence of shape A,
   B or C (the same patterns as Step 1, recomputed in the page with the marks stripped
   first), it measures glyph x-positions with `Range.getBoundingClientRect()`:
   - **A:** the period's left edge is at or right of the right edge of the letter before it.
   - **B:** the last neutral is right of the last Latin letter.
   - **C:** the opening quote is left of the first Latin letter.

   It prints each failure as school, card link, snippet and what was wrong. A finding is a
   render site that bypasses `isolateFigures()`. Exit codes: 0 clean, 1 findings, 2 bad
   usage or server unreachable. Also report (but do not fail on) any Latin-content `«…»`
   span with inner trailing punctuation drawn wrong; see the guillemet decision.

   Add a header comment in the style of `audit_date_render.mjs`. Add one bullet to
   `CLAUDE.md`'s Testing conventions, next to `audit:mobile`, saying what it covers and that
   it needs `npm run build && npx vite preview`.

5. **Run the census and fix every bypass it finds.** A render site that prints data text
   without the leaf transform, `localizeMoneyText()` or `isolateFigures()` shows up as a
   finding. Fix it the way the nearby code already does: route the string through
   `isolateFigures()` (or `localizeMoneyText()` if it can hold money). Never fix it by adding
   a mark to data or an overlay. Re-run until it reads 0 in fa and ar. List each site fixed
   in the Implementation notes.

6. **Check the string comparisons the new marks could break.** Because the step changes
   leaf text in RTL, a transformed leaf compared to a literal in code would stop matching.
   - Grep `src/` for equality and `includes` checks against literals that end in `.`, start
     with a quote, or contain one of the abbreviations (filter values, `GAP_VALUES`,
     `dayLabel()` slugs, `'All'`).
   - Confirm none is a string that Step 1 changes. `pctrange`'s range isolates passed the
     same test.
   - Write down what you checked in the Implementation notes.

7. **Record the decision in `src/data/overlays/NOTES.md`.** Add a short entry near the RTL
   material: overlays still store no bidi marks; the LRM and isolates for English
   punctuation are added at render by `keepLatinPunctuation()`; never hand-add one to a
   translation. Update the memory note `rtl-overlays-store-no-bidi-isolate` the same way:
   it says only money runs are isolated, which was already out of date.

## Files touched

| File | Change |
|---|---|
| `src/lib/format.ts` | new exported `keepLatinPunctuation()`, called at the end of `isolateFigures()`; comment |
| `scripts/check_rtl_bidi.mjs` | mirrored regexes, Section 0 equality, new cases |
| `scripts/audit_rtl_punct.mjs` | new browser audit |
| `package.json` | `"audit:rtlpunct"` script |
| any component found in Step 5 | route a bypassing string through `isolateFigures()` |
| `CLAUDE.md` | one Testing-conventions bullet for `audit:rtlpunct` |
| `src/data/overlays/NOTES.md` | render-time marks note |
| `.claude/plans/rtlpunct.md`, `.claude/plans/INDEX.md` | status, notes |

## Verification

- [ ] `npm run check:bidi`: passes. The Step 3 negative test fails for the right reason
      each time.
- [ ] `npx tsc -b` is clean, and `npm run build` succeeds (it includes `check:moneytext`,
      which imports the real `format.ts` under Node, where `isRtl()` is false and the new
      step is a no-op).
- [ ] `npm run build && npx vite preview`, then `npm run audit:rtlpunct -- --all`: 0 findings
      in fa and ar. Log it to a file, and never pipe it through `tail` (memory
      `never-pipe-audits-through-tail`).
- [ ] Real Chrome, by hand, with the glyph method, in fa and ar:
  - Charlotte Latin, School at a Glance, History (`#school-at-a-glance/history`):
    `Frank R. Thies, Jr.`, `Edward J. Fox, Jr.` and `Arch N. McIntosh, Jr.` all end
    `Jr.` with the period on the right.
  - Charlotte Country Day, Accreditation & Leadership: `Ronald E. Eliasek, Jr.` likewise.
  - One admissions deadline with `p.m.`, and one curly English quote (High School
    Placement).
- [ ] `en` and `es`: the same pages have no U+200E, U+2066 or U+2069 added by this change.
      Compare their DOM text against `main`.
- [ ] Autolinks: a card whose prose holds a URL followed by a period still links to the
      bare URL, with no U+200E in the `href`, in fa.
- [ ] Copy and paste: copying `Frank R. Thies, Jr.` from the fa page gives the name plus an
      invisible LRM, which is acceptable. Note it; do not strip it.
- [ ] `npm run audit:daterender` and `npm run audit:mobile` at their default scope (a
      render-code change widens them to the full sweep by themselves). Run them in fa and ar
      only, since the step is a no-op elsewhere, and say so in the notes.

## Risks

| Risk | Mitigation |
|---|---|
| An LRM lands inside an autolinked URL or email (`\S+` swallows it) | lookbehind in A, token guard in B, explicit `check:bidi` rows, the autolink check above |
| Shape A catches a real sentence-final word | closed word list plus 1–2-letter dotted segments only; the `Middle School.` row asserts the full stop is untouched |
| A transformed leaf no longer equals a literal in code | Step 6 grep; marks are only added to strings ending in or holding these exact shapes |
| Double application stacks marks | idempotence guards (`(?!‎)`, no LRI before an isolated span) and a `check:bidi` row |
| The census misses a render site | the audit runs every school and Compare with all cards open (`--all`), the same coverage as `audit:daterender` |
| The mirror in `check:bidi` drifts | Section 0 equality assertion for each new regex |

## Open questions

- Should `check:bidi` join `npm run build`? It is fast and Node-only. **Default:** leave it
  out, as it is today. Mention it in the report as a suggestion.

## Implementation notes

Built 2026-12-16 on `fix/rtlpunct`. Open question applied at its default: `check:bidi` stays
out of `npm run build`.

### Deviations from the plan

- **Guillemets joined shapes C and B.** The plan excluded `«…»` unless the census found them
  misdrawn. The first census found 11 Latin-content guillemet spans in fa with inner
  punctuation drawn on the far side (`«SOLD OUT!»`, `«A minimum of 20 hours … grade level.»`).
  So shape C isolates a guillemet span **only when punctuation sits at its inner edge**
  (`GUILLEMET_EDGE`): a plain `«Blue»` already mirrors correctly and stays byte-identical.
  A whole-English string wrapped in guillemets (`«Registration for 2026-2027 is now full.»`)
  has no Arabic letter, so C never runs on it; `«` joined shape B's leading class and `»` its
  trailing class for that case.
- **Shape C skips a span holding a URL or an email** (`ADDRESS`), the same guard as A and B,
  because an autolink would take the PDI into its href.
- **`check:bidi` runs the live function, not a copy.** It copies the regexes (Section 0
  asserts each equals `format.ts`'s) but reads `tokenAt()` and `keepLatinPunctuation()` out of
  `format.ts`, strips their type annotations and runs them. Only the regexes can drift, and
  Section 0 catches that.
- **`audit:rtlpunct` reads its patterns from `format.ts` at startup** rather than copying them
  (review pass 1, R3). Each mark is compared with the letter or digit beside it **on the same
  line**: the first run reported a wrapped quote whose closing mark sat on the line below.
- **`stripBidiMarks()` was added to `format.ts`** and used where a rendered string is a lookup
  key or a search target (review pass 1, R1; below).

### Step results

- **Step 1 overlay re-scan.** Every abbreviation-shaped token ending in `.` before Farsi or
  Arabic text was either covered (fa 229: `p.m.` 162, `a.m.` 47, `Jr.` 6, `D.C.` 5, …; ar 89)
  or a full word or acronym before the RTL sentence's own full stop (`School.`, `AP.`,
  `honors.`, `II.`). Two looked like abbreviations and are not: `5:00 pm.` and `Love INC.`,
  where the period ends the Farsi sentence. Nothing was added to the list.
- **Step 3 negative tests** (both files restored and confirmed with `cmp` each time):
  (a) `ABBREVIATION_PERIOD` changed in `format.ts` only: exit 1, only
  `BAD mirror matches ABBREVIATION_PERIOD in src/lib/format.ts` printed.
  (b) changed in both copies: exit 1, exactly the three abbreviation-in-Arabic-script rows
  (`Jr. in Farsi`, `a.m. and p.m.`, `D.C.`). The whole-English `Jr.`/`p.m.` rows still pass,
  correctly, because shape B adds the same trailing LRM.
  (c) the pass-A statement deleted from the live function body: the same three rows.
  (d) `isolateFigures()` no longer calling it: only `BAD isolateFigures() ends in
  keepLatinPunctuation()`.
- **Step 4/5 census.** A control build with the fix switched off found **495 misdrawn marks
  across 87 render sites in fa**, all three shapes. With the fix, one render site was left: the
  topic stat-tile label in `SchoolDetail.tsx` (`“Ivy Plus”`, 22 in fa, 33 in ar), which printed
  `vm.label` raw. It now goes through `isolateFigures()` (labels hold no money). Final full
  sweep: 0 in fa and 0 in ar.
- **Step 6 string comparisons.** Literal comparisons were clean: no `===`/`includes`/
  `startsWith` against a literal in a changed shape (`GAP_VALUES`, `dayLabel()` slugs, `'All'`,
  `minutesOf`, `linkName()`, the alias maps); `prose.ts` parses `src/content`, which the leaf
  transform never touches; `localizeUnits()`'s `/wk.` is outside pass A (lookbehind on `/`).
  **What the grep missed was keyed lookups** (review pass 1, R1): a rendered name used as a map
  key. See the review section.
- **Verification.** `check:bidi` passes; `tsc -b` clean; `npm run build` passes. Real Chrome,
  glyph order, fa and ar: `FrankR.Thies,Jr.`, `EdwardJ.Fox,Jr.`, `ArchN.McIntosh,Jr.`
  (Latin History), `RonaldE.Eliasek,Jr.` (Country Day), `“LakeNormalHighSchool”` (Trinity
  High School Placement), `4 p.m.` reads right to left with its period on `p.m.`. en and es
  pages (Latin, Prep, Christian, Cannon) carry 0 LRM, LRI or PDI. No `href` holds a mark in
  fa or ar (448 on Latin, 137 on Prep). `audit:daterender` and `audit:mobile` in fa and ar,
  default scope (both widened to the full sweep by themselves): clean. Copying
  `Frank R. Thies, Jr.` from a fa page copies an invisible LRM with it; accepted, not stripped.

### Adversarial review 2026-12-16

**Pass 1** (commit reviewed `9ec6e7b9`): 4 found, 4 confirmed, 0 rejected, 4 fixed, 0 declined.

- #1 (R1) must-fix, **fixed**: the LRM after `St.`, `Jr.`, `A.C.` or a whole-English name's
  last `.` sat inside names used as lookup keys. Against en, ar lost 31 college and
  high-school links and 25 rank labels across the 12 schools other than Providence Day, and
  Providence Day lost 7 links and 3 rank labels in fa; Trinity lost 5 placement notes in ar.
  Name search missed too.
  `normName()` (`collegeRankings.ts`, shared by rankings, `collegeUrls.ts`, `highSchools.ts`
  and memberships) now strips the bidi marks; the High School Placement notes lookup and the
  six search filters (High School Placement, College Support, Sports roster, Course Offerings,
  After School, Summer) compare `stripBidiMarks()` text; the High School Placement highlighter
  matches with marks allowed between characters. Verified: all 26 fa/ar school pages match a
  fix-off control build exactly (every link href, every element-class count); Providence Day
  carries the same links in en, fa and ar again (428 outbound `http` links each, Latest News
  excluded since its links follow the live feed, with "Washington University in St. Louis"
  linked); a `St.` search on Trinity finds 6 names, 6 highlights,
  5 notes in en, fa and ar alike.
- #2 (R2) should-fix, **fixed**: this Implementation notes section.
- #3 (R3) minor, **fixed**: the audit reads its patterns from `format.ts`.
- #4 (R4) minor, **fixed**: `audit:rtlpunct` added to the two `CLAUDE.md` audit lists.
- Not a finding: a Covenant Day ar heading the reviewer could not attribute; its text holds
  none of the three shapes.

**Pass 2** (on the pass-1 fixes, `9ec6e7b9..f39b479b`): 5 found, 5 confirmed, 0 rejected,
5 fixed, 0 declined.

- #1 (R1) should-fix, **fixed**: four of the five search highlighters (Sports roster,
  Course Offerings, After School, Summer) still found the match with `indexOf` on the marked
  text, so in fa/ar a query spanning a mark (`st. j`, `jr. e`) kept the row but painted no
  highlight. `findMatches()` in `format.ts` (match offsets, any bidi mark allowed between the
  query's characters) now drives all five, High School Placement's included. Verified with
  `st. j` (Cannon), `st. b` (Charlotte Latin), `jr. e` (Providence Day), `jr. h` (Trinity):
  1 highlight each in en, fa and ar.
- #2 (R2) minor, **fixed**: the audit's guillemet check is built from `format.ts`'s
  `GUILLEMET_EDGE` too (and, after pass 3, its bidi-mark set from `BIDI_MARKS`), so no
  pattern in it is copied.
- #3 (R3) minor, **fixed**: the lost-link figures are stated as measured (ar across 12
  schools, plus Providence Day in fa) here and in `NOTES.md`, which now says "college and
  high-school links".
- #4 (R4) minor, **fixed**: the Providence Day 428 is named as outbound `http` links.
- #5 (R5) minor, **fixed** (memory, outside the repo): `browser-audit-scope-judgment.md` lists
  `audit:rtlpunct` with the other scoped audits.

**Pass 3** (on the pass-2 fixes, `f39b479b..bc630aa7`): 2 found, 2 confirmed, 0 rejected,
2 fixed, 0 declined. The reviewer re-ran the highlight check with two cases of its own
(Charlotte Christian Summer `jr. s`, Providence Day Course Offerings `u.s. h`): 1/1/1 in
en/fa/ar.

- #1 (R1) minor, **fixed**: the audit still hand-copied the bidi-mark set (`MARKS` and a
  trailing-whitespace strip); both are now built from `format.ts`'s `BIDI_MARKS`.
- #2 (R2) minor, **fixed**: the Providence Day 428 is stated as excluding Latest News (439
  with it, and those links follow the live feed).

**Pass 4** (on the pass-3 fixes, `bc630aa7..549a053f`; the last pass): 1 found, 1 confirmed,
0 rejected, 1 fixed, 0 declined.

- #1 (R1) minor, **fixed, not re-reviewed**: the audit's trailing-whitespace strip reuses
  `BIDI_MARKS`'s class body, which assumes a single `[…]` class. It now exits 2 if
  `BIDI_MARKS` changes shape, like its `ABBREVIATION_PERIOD` and `GUILLEMET_EDGE` guards.
  Final `check:bidi` and full `audit:rtlpunct` sweep after it: clean in fa and ar.

**Totals:** 12 found, 12 confirmed, 0 rejected, 12 fixed, 0 declined. Fixed, not
re-reviewed: pass 4 #1. Open: none.

### Suggestions kept out of the diff

- `check:bidi` could join `npm run build` (fast, Node-only); left out per the plan's default.
- A link-and-element parity check (fa/ar against a fix-off control, as run for pass 1) would
  catch a lookup broken by render-time marks, which a glyph audit cannot see. It was run by
  hand here, not committed.
