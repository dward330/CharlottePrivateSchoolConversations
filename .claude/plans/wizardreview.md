---
name: wizardreview
title: Start Here wizard — six fixes from the January 1 review
status: implemented
phases: 2
created: 2027-01-01
branch: feat/wizardreview
prs: [695]
---

# Start Here wizard — six fixes from the January 1 review

## Goal

An outside review of `/start/` on 2027-01-01 raised six findings. Each was checked against the code and reproduced
or corrected, and the user approved the fixes below the same day. It works when a parent of a 2nd grader is never
matched on a kindergarten price, can go back and forward without losing an answer, and sees the first school on a
phone with little scrolling.

## Context

Read *Start Here wizard* in `CLAUDE.md` first. Earlier plans: [`startherewizard`](startherewizard.md),
[`startshowmore`](startshowmore.md), [`wizardtuning`](wizardtuning.md), [`wizardnospoilers`](wizardnospoilers.md).

| # | Finding | What we found | Fix |
|---|---|---|---|
| 1 | Schools over the limit count as a fit | True. "Ages 5 to 10" is one answer, so `mustHaves()` in `src/lib/startMatch.ts` keeps a school whose kindergarten price fits (`kindergartenFits`). At $30,000 that is Providence Day, Country Day and Charlotte Latin; at $25,000, Cannon | Split the answer: kindergarten, and grades 1 to 5 |
| 2 | Skip deletes a saved answer | True in both lengths. `skipQuestion()` in `src/lib/startUrl.ts` deletes the answer, and an answered question has no other way forward than answering again. "Change my answers" restarts at question 1, so it is easy to hit | **Next** on an answered question, and a "Clear my answer" link |
| 3 | Location has little effect | The review's link used `area=gaston`, which is not a value, so it was ignored. With `area=west`, Gaston Day is 2nd for that example. Location does fade as more topics are rated: over all 728 mixes of the six Quick ratings (ages 5 to 10, Gastonia), Gaston Day rises 3.9 places on average and is in the top five in 42%, but in only 10 of 64 when all six are rated | Say so in the help text. Scoring stays |
| 4 | "Lists 79 Upper School clubs" for a young child | True. The Upper School label is deliberate (`clubsUpperOnly`), because the cell counts only those | Start it with "Later on:". Sports, which start in grade 5, 6 or 7 depending on the school, start with "When old enough for a team:" (reworded in review) |
| 5 | The first school is far down on a phone | At 390px it starts 1,061px down with 10 answer tags (Quick) and 1,441px with 21 (Thorough) | Fold the tags, and put the tabs in one scrolling row: about 713px by arithmetic |
| 6 | Answers look like checkboxes | `.wz-mark` in `src/index.css` is a 22px square with a check mark | Make it round |

**Tuition data already supports the split.** In `src/data/financialAidReports.ts` every Lower School has one price for
kindergarten (`serves: 'k'` or `'tk-k'`) and one for grades 1–4 or 1–5. At Davidson Day, Gaston Day and Trinity no band
is marked `k`, because their Lower School price covers kindergarten too, so `s.price.k` is null and `s.price.lower` is
the right price. Seven schools charge more from grade 5 (`s.grade5`); only Charlotte Prep crosses a limit there ($30,000).

**Who reads the `grade` answer:** `startMatch.ts` (`Band`, `courseLevel`, `bandOf`, `GRADES`, `aftercare`, `priceFor`,
`mustHaves`), `ResultsView.tsx` (`courseLevel(grade)`, and `list.tuition.how.${grade}`), `answers.ts`
(`q.grade.opt.*`, `q.grade.sub.*`), `words.ts` (`price.${band}`), and `scripts/check_start_wizard.mjs`
(`row.school.care[age]`, the band loop, `targetedInput`).

## Decisions

**From the user (2027-01-01). Do not ask again.**

- Kindergarten is split from grades 1 to 5. **This replaces the kindergarten rule of 2026-12-29** for new answers: a
  grades 1 to 5 family sees a school whose Lower School price is over the limit as left out, with the reason.
- Location is fixed with wording only. `AREA_WEIGHT` stays 2.

**Made while planning.**

- The new values are `k` and `g1to5`, written in the URL like the others. Quick still asks 11 questions, Thorough 22.
- **A link with `grade=lower` keeps today's meaning and results**, `kindergartenFits` note included. It is accepted from
  a link and never offered as a tile.
- **A kindergarten match says when grade 1 costs more than the limit.** The school fits, but a parent should know the
  price they meet next year. This is the fact today's note carries, turned around.
- **Charlotte Prep stays listed at $30,000 for grades 1 to 5, with its grade 5 note.** One more tile for one school is
  not worth it. This is a known exception to the review's "Done when" line.
- **Charlotte Catholic at $20,000, and the half-day notes, stay.** Those prices depend on the family's parish or the
  program chosen, not on the child's grade.
- "Clear my answer" stays on the question and does not mark it skipped; the Skip button then comes back.
- The ordering step keeps "Skip this question" and "See my results". The second already keeps the order.
- "Later on:" is written into whole strings, never glued onto another string.
- The check mark stays inside the round marker. `aria-pressed` buttons stay, because one click answers and moves on.

## Approvals needed

**None.** The user approved all six fixes on 2027-01-01. The deploy is a separate decision, and the user's.

## Out of scope

- Choosing more than one area. It changes the scoring and the link format.
- The weight of any topic, and the arts and STEM wording. Arts counts every grade, and the STEM course tag already says
  "college-level".
- A price for each single grade.

## Steps

### Phase 1 — English

1. **Design it first.** `list_files` on the design project (slug `61c27c59-5840-4642-8db0-3a225d662262`). If it fails,
   stop and ask the user to reconnect the Claude artifacts connector. Draw two new pages and add them to
   `project/compat.json`:
   - **Start Here Wizard - Answered Question**: the child's age question with five tiles, "Ages 6 to 10" chosen, round
     markers, "Clear my answer" and **Next**.
   - **Start Here Wizard - Results on a Phone**: 390px, the folded "Your answers" button and the one-row tabs, and the
     same with the answers open.
2. **Split the age answer** in `src/data/startWizard.ts`. `grade` values become `['tk', 'k', 'g1to5', 'middle', 'upper']`.
   Add an optional `old?: readonly string[]` to `ChoiceQuestion`, with `old: ['lower']` on `grade`: answers a link may
   still hold but no tile offers. In `decodeStart()` (`src/lib/startUrl.ts`) accept `valuesOf(q)` or `q.old`.
   `valuesOf()` itself must not return it.
3. **Match on the new answers** in `src/lib/startMatch.ts`:
   - `Band` gains `k` and `g1to5`. Export `divisionOf(band)`, giving `tk | lower | middle | upper`, where `k`, `g1to5` and
     `lower` are all `lower`. Use it in `courseLevel` and for `s.care[...]`.
   - `GRADES`: `k: [0, 0]`, `g1to5: [1, 5]`. In `aftercare()`, care that reaches the age group's last grade is full
     coverage: when `care.through >= to`, treat `through` and `then` as null. Without this, Charlotte Christian (care
     through grade 4) scores kindergarten at 5 times full coverage.
   - `priceFor`: `k` gives `s.price.k` with band `k`, or else `s.price.lower` with band `lower`. `g1to5` gives
     `s.price.lower` with band `lower`.
   - `mustHaves`: `kindergartenFits` stays for `lower` alone. `grade5Over` applies to `lower` and `g1to5`. New note
     `{ code: 'grade1Over', amount, limit }` for `k`, when the kindergarten price fits and `s.price.lower` is over the limit.
   - Facts: `clubs` and `sports` gain `later: boolean`. Clubs: true when `upperOnly` and a band other than `upper` was
     given. Sports: true for `tk`, `k`, `g1to5` and `lower`. With no age given, both are false.
4. **Keep the answer** in `src/lib/startUrl.ts`: add `clearAnswer(state, id)`, which deletes the answer and its place in
   `order`, stays on the question, and leaves `skipped` alone. Next is `goTo(state, stepIndex(state) + 1)`.
   - `StartHere.tsx`: pass `onNext` (through `advance`) and `onClear` (`write(…, 'inPlace')`, so no history entry).
   - `QuestionStep.tsx`: when `q.kind !== 'rank'` and the question has an answer, show a `wz-link` "Clear my answer" and a
     `wz-btn wz-btn-go` "Next" with the arrow, in place of Skip. After clearing, focus `headingRef`, because the pressed
     button is gone. Update the comment in `skipQuestion()`: only the ordering step can now skip an answered question.
5. **Fold the answers and tabs on a phone** in `ResultsView.tsx` and `src/index.css`:
   - A `wz-said-toggle` button above `.wz-said`, reading `results.answersAria` ("Your answers"), with no count (dropped in
     review), `aria-expanded` and `aria-controls`, at least 44px tall. Hidden above 560px. In the existing
     `@media (width <= 560px)` block, `.wz-said` shows only when open. Closed on load; component state, not the URL.
   - In the same block: `.wz-tabs { flex-wrap: nowrap; overflow-x: auto }` and `.wz-tab { flex: none }`. Leave room for
     the focus outline, which a scrolling box cuts off.
   - Add `.wz-tabs` to `WRAPPERS` in `src/lib/useScrollEdges.ts` and call the hook in `ResultsView`, so the row fades where
     tabs are hidden.
   - Bring the open tab into view on load and on change by moving the row's own `scrollLeft` by the difference of the two
     boxes. Never `scrollIntoView`: it can move the page.
6. **Round markers**: `border-radius: 50%` on `.wz-mark` in `src/index.css`.
7. **English text** in `src/locales/en.json`, under `wizard`, and its use in `words.ts`, `answers.ts` and `ResultsView.tsx`:

   | Key | Text |
   |---|---|
   | `q.grade.opt.k` / `q.grade.sub.k` | Age 5 / Kindergarten |
   | `q.grade.opt.g1to5` / `q.grade.sub.g1to5` | Ages 6 to 10 / Grades 1 to 5 |
   | `q.area.help` (changed) | Schools in your area move up, but location is only one part of the match. Nearby schools that fit your must-haves also get their own list, “Close to home.” |
   | `next` | Next |
   | `clearAnswer` | Clear my answer |
   | `savedAnswer` (review pass 1) | Your saved answer: {{answer}}. Choose one below to change it, or press Next to keep it. |
   | `price.k` | Kindergarten tuition: {{amount}} a year |
   | `note.grade1Over` | From grade 1, tuition is {{amount}} a year, which is more than your {{limit}} limit. |
   | `list.tuition.how.k` | Ordered by listed kindergarten tuition, before any financial aid. Later grades often cost more. |
   | `list.tuition.how.g1to5` | Ordered by listed Lower School tuition, before any financial aid. Some schools charge more in grade 5. |
   | `fact.clubsLater_one` / `_other` | Later on: {{num}} Upper School club / clubs |
   | `fact.sportsLater_one` / `_other` | When old enough for a team: {{num}} sport / {{num}} different sports (reworded in review: teams start in grade 5, 6 or 7, depending on the school) |

   Keep `q.grade.opt.lower`, `list.tuition.how.lower` and `note.kindergartenFits`: old links use them. Remove
   `q.grade.sub.lower`, which nothing reads once `lower` has no tile, from all ten files.
8. **Hold the rules** in `scripts/check_start_wizard.mjs`, and list them in its header comment:
   - Add `k` and `g1to5` to the band loop, and read care through `divisionOf()`. `care['k']` is undefined, so the
     existing "no care for that age" test would pass without testing anything.
   - For `g1to5`, no school whose `price.lower` is over the limit fits. For `k`, none whose kindergarten price is over
     fits, except through a half-day or parish note.
   - `grade=lower` still decodes, is not in `valuesOf()`, and still keeps Cannon at $25,000 with `kindergartenFits`.
   - Next keeps every answer on every question in both lengths; `clearAnswer` removes one answer, adds no skip, and moves nowhere.
   - A clubs fact that counts only Upper School is `later` for every younger band.
   - Split the "Prices that cross a limit" lines: kindergarten crossings are now left out for grades 1 to 5.
9. **Audits.** In `scripts/audit_scope.mjs`, add `/start/` routes for an answered question
   (`quick&at=grade&grade=g1to5`) and for kindergarten results (`quick&at=results&grade=k&budget=30000&college=very&clubs=some`).
   `audit_page_views.mjs` clicks tiles by position and needs no change; confirm that it passes.
10. **Docs.** In `CLAUDE.md`, *Start Here wizard*: rewrite the price rule (kindergarten and grades 1 to 5 are matched on
    their own price; half-day, parish and grade 5 notes stay; `grade=lower` links keep the old rule), and add that Skip never
    shows on an answered question, the ordering step aside. In `scripts/gen_data_schema.mjs`, say that the `k` mark decides
    who a kindergarten family sees, and that a school with one Lower School price needs none; then `npm run schema`.
11. **Re-capture the built pages** per `.claude/docs/design-sync.md`: the ten existing Start Here Wizard pages, *Answered
    Question*, the changed `app-css/` chunks and `As Built - Index.md`, then `publish_files` and `design:verify`. *Results on
    a Phone* is **assembled, not captured**, as *Summer Schedule Builder Card - Phone View* is, because a page viewed at
    desktop width cannot trigger the 560px rule. Add both pages to *Capture commands* and the log.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Show the age question, an answered question,
results for kindergarten and for grades 1 to 5 at $30,000, and the results at phone width with the answers closed and open.

### Phase 2 — Every other locale

UI chrome only: the nine other files in `src/locales/` (`ar bn es fa fr hi ht it te`). No overlay changes.

1. **Translate the keys in step 7**, `q.area.help` included. Copy each language's plural forms from its own
   `clubsUpper_*` and `sports_*` keys (Arabic has six; `es`, `fr` and `it` have `_many`).
2. **Match the words already on screen.** In `q.area.help`, quote that language's own `list.near.tab`. Word the ages like its
   `q.grade.opt.lower`, and "Upper School" like its `clubsUpper_*`. Quote that language's own `next`
   in `savedAnswer`.
3. Follow `src/data/overlays/NOTES.md` for register, digits and dates.

## Files touched

| File | Change |
|---|---|
| `src/data/startWizard.ts` | the age values, and `old` |
| `src/lib/startMatch.ts` | bands, prices, notes, care coverage, `later` |
| `src/lib/startUrl.ts` | old values in links, `clearAnswer` |
| `src/lib/useScrollEdges.ts` | `.wz-tabs` in the list |
| `src/pages/StartHere.tsx`, `src/components/start/QuestionStep.tsx` | Next and Clear |
| `src/components/start/ResultsView.tsx` | folded answers, one-row tabs |
| `src/components/start/words.ts` | the new note and facts |
| `src/index.css` | markers, phone rules |
| `src/locales/*.json` | English in Phase 1, the other nine in Phase 2 |
| `scripts/check_start_wizard.mjs`, `scripts/audit_scope.mjs`, `scripts/gen_data_schema.mjs` | rules, routes, doc text |
| `CLAUDE.md`, `.claude/docs/DATA-SCHEMA.md` (generated), `.claude/docs/design-sync.md` | docs |

## Verification

### Phase 1 — English

- [x] `npx tsc -b` and `npm run build` pass, `check:wizard`, `check:schema`, `check:sides` and `check:spelling` included
- [x] `check:wizard` fails with its own message for each of: `g1to5` priced at kindergarten, `lower` returned by
      `valuesOf()`, and the coverage fix in `aftercare()` removed (one at a time, then restored)
- [x] With college "very important" and no other rating, the schools that fit are:

      | Age answer | $30,000 | $25,000 |
      |---|---|---|
      | `g1to5` | 10; Providence Day, Country Day and Latin left out | 6; Cannon left out |
      | `k` | 13; Providence Day at $28,010 with the grade 1 note | 7; Cannon at $22,300 with the grade 1 note |
      | `lower` (old link) | 13, as today | 7, as today |

- [x] `npm run check:plain` flags nothing new in `en.json`
- [x] With `npx vite preview` running, side by side and each to its own log: `audit:mobile -- --site-only`,
      `audit:moneyrender -- --site-only`, `audit:daterender -- --site-only`, and `audit:pageviews` (it opens a window, so
      tell the user first)
- [x] In a real browser, light and dark, at 390px and desktop:
  - [x] Both lengths: answer five questions, go back to the first, and press Next to return; the hash has every answer
  - [x] Clear my answer, then Skip; browser Back still goes one question at a time
  - [x] At 390×844 the first school's name is on the first screen in Quick and Thorough; record its position
  - [x] The tab row scrolls, fades, follows the arrow keys with the focus outline whole, and shows the open tab on a
        `&list=` link, without moving the page
  - [x] Ages 6 to 10 with clubs and sports rated shows "Later on:" on clubs and "When old enough for a team:" on sports; ages 14 to 18 shows neither
- [x] `design:verify` prints ✓ for every file

### Phase 2 — Locales

- [x] `npm run build`
- [x] The `wizard` keys of all ten files compared directly, because `check:chrome` does not read them: no key in `en.json`
      is missing from another file (each language's own plural forms aside), and no new value is still English
- [x] `audit:mobile` (one `--lang` per language), `audit:rtlpunct`, `audit:moneyrender` and `audit:daterender`, each with
      `-- --site-only`
- [x] In a browser in Spanish, Hindi, Farsi and Arabic: the age question, an answered question, and phone results. In
      Farsi and Arabic the tab row starts at the right, fades on the left, and the Next arrow points left

## Risks

| Risk | Mitigation |
|---|---|
| A shared `grade=lower` link changes its results | `old` keeps the value and its rule, and `check:wizard` tests it |
| Folding the answers hides what the results are based on | The button names them, and nothing changes above 560px |
| Tabs hidden off the side of a phone are missed | The edge fade, and a tab cut off at the edge |
| The CSS spills into a fifth design chunk | `app-css/app-4.css` has room today (41 KB of 56); `design-sync.md` says what to do if it spills |

## Open questions

None.

## Implementation notes

Both phases were built on `feat/wizardreview` on 2027-01-01 and landed in one PR. The user approved the English the same day.

**Phase 2.** The new keys were added to the nine other catalogs. The `wizard` keys of all ten files match, numbers and
placeholders included; Arabic spells out one and two, as its `sports_*` keys do. "Kindergarten" stays as it is in `es`, `fr`, `it`
and `ht`, which already use that word. Every audit in the list passed, one run per language.

**Measured.** At 390×844 the first school's name sits 701 to 745px from the top in both Quick and Thorough, inside the first
screen. Before, it was 1,061px in Quick and 1,441px in Thorough. The schools that fit at each limit match the table above.

**What differs from the plan**

- **The sports wording** is "When old enough for a team: {{num}} different sports". The plan had "Later on:", which is wrong for
  a 5th grader at Charlotte Prep and Davidson Day. No grade or division name is true at every school. Clubs keep "Later on:".
- **The phone "Your answers" button has no count.** The list leaves out "not important" answers, so its count disagreed
  with "You answered N of 11 questions" above it.
- **New: a saved answer that no tile offers is shown in words** (`savedAnswer`), on an old `grade=lower` link.
- **New: `check:wizard` fails when a price for kindergarten alone has no `k` or `tk-k` mark**, because that mark now decides
  which schools a kindergarten family sees.
- Small additions: an `unfold` icon for the button, 18px under the two action buttons on a phone, and arrow keys that move
  between tabs without moving the page. The check also replays 300 old links in each length.
- `check:chrome` does not read the `wizard` keys, so Phase 2 compares the ten files directly (see its Verification).

`/add-school` was reread and needed no change: its brief already lists the `serves` mark.

**Audits.** Mobile ran on the final English. Date, money and page views ran before the last rewording, which has no
date, price or link in it. `npx eslint` is not set up in this repo, so lint did not run.

### Adversarial review 2027-01-01

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 | 6 | 6 | 0 | 6 | 0 |
| 2 | 4 | 4 | 0 | 4 | 0 |
| 3 | 2 | 2 | 0 | 2 | 0 |
| 4 | 0 | 0 | 0 | 0 | 0 |

No finding was a must-fix. Nothing was fixed after pass 4, and nothing is open.

- Pass 1, #1: "Later on:" on sports is wrong in grade 5 at two schools. Fixed, then reworded again in passes 2 and 3.
- Pass 1, #2: nothing caught a missing kindergarten price mark. Fixed in `check:wizard`.
- Pass 1, #3: an old link's age answer showed no pressed tile. Fixed with `savedAnswer`.
- Pass 1, #4: two answer counts disagreed on a phone. Fixed by dropping the one on the button.
- Pass 1, #5: an old comment in `startDetails.ts`. Fixed.
- Pass 1, #6: this section was missing. Written here, not put to the user.
- Pass 2, #1: "In older grades:" was still wrong for a 5th grader at those two schools. Reworded to "From Middle School on:".
- Pass 2, #2: step 7 and the Phase 2 check missed `savedAnswer`. Fixed.
- Pass 2, #3: the plan and the design page still said the button counts the answers. Fixed.
- Pass 2, #4: the kindergarten message named one of Charlotte Prep's two prices. It names both now.
- Pass 3, #1: "From Middle School on:" is wrong where teams start after Middle School does, as at Cannon. Fixed with the
  wording the user picked.
- Pass 3, #2: old wording in this plan and the index. Fixed.
