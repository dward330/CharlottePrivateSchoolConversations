---
name: startshowmore
title: Start Here wizard — show every school that fits, not only the first five
status: implemented
phases: 2
created: 2026-12-30
branch: feat/startshowmore
prs: [683]
---

# Start Here wizard — show every school that fits, not only the first five

## Goal

The wizard's results say "13 of 14 schools fit your must-haves", but each list stops at five. The other
eight are named nowhere, so a parent cannot tell a near miss from a school that was ruled out. Add a
"Show 8 more schools" button that opens the rest in place, in the same card format, and make every
count on the page agree. It works when each school that fits is on the list or named under it with a
reason.

## Context

The wizard shipped in #681 (plan [`startherewizard`](startherewizard.md)). Read *Start Here wizard* in
`CLAUDE.md` first: its seven rules still hold.

- **The cap** is one line. `add()` in `src/lib/startMatch.ts` (~line 410) ranks every school that fits,
  then does `rows.slice(0, MAX_ROWS)`. `MAX_ROWS = 5` is in `src/data/startWizard.ts:115`, used nowhere else.
- **The screen** is `src/components/start/ResultsView.tsx`: tabs with a `.wz-tab-n` count
  (`l.rows.length`), then `OpenList` (title, "how" line, `<ol>` of `SchoolRow`, Compare link), then the
  `<details className="wz-out">` naming schools ruled out by a must-have, with reasons.
- **`compareHref(list)`** takes the slugs in `list.rows` and drops any school Compare does not cover for
  that topic. Uncapped, it would open up to 14 columns.
- **State is the URL hash** (`src/lib/startUrl.ts`). `list` is the open tab. `onList` in
  `src/pages/StartHere.tsx` writes it `'inPlace'` (`quietReplaceUrl`: no page view, no scroll).
- **`scripts/check_start_wizard.mjs`** fails when a list has more than 5 rows. Its `checkResult()` also
  returns the schools `seen` on any row, which proves that every school can be recommended.

Measured on 2026-12-30, with the cap lifted in a scratch copy:

- **Topic lists do not hold every school that fits, for four different reasons**, so one sentence such as
  "we have no figure" would be wrong. Of 13 schools at ages 5 to 10: small classes lists 11 (2
  `unknown`), top-ranked colleges 11 (2 `endsAt8`), STEM 12 (1 `noneFound`), travel 6 (7 `unknown`). For
  ages 14 to 18, after-school care lists 1 of 12 (10 `notAtAge`). `scoreTopic()` already returns the
  right `gap` for each, and `words.gap()` already words it in every language.
- **Best overall fit and Lowest tuition hold every school that fits**, for every age group. Close to home
  holds only the chosen area, as its "how" line says.
- **A K–8 school is often in the top 5** of Best overall fit, and Compare leaves it out of College
  Support. "Compare the top 5" would then open four columns.
- **No row past the fifth lacks both a fact and a gap chip**, except on Lowest tuition, where the price
  is the headline. Some rows show a true zero: Hickory Grove Christian with 0 "Ivy Plus" colleges, and
  Hickory Grove and SouthLake Christian with 0 athletes to Power 4 programs.

## Decisions

**Approved by the user on 2026-12-30. Do not ask again.**

- A "Show N more schools" button on every list with more than 5 schools. It opens the rest in place, in
  the same card format, numbered on from 6, and becomes "Show fewer".
- Switching tabs goes back to the top 5.
- A tab's badge shows the full number of schools on its list.
- The Compare button stays on the top 5, open or not, and says so.
- A topic list that leaves out schools that fit says so in a short line.

**Made while planning.**

- **The "not on this list" line is a closed `<details>`** in the `.wz-out` style. Its summary gives the
  count, and opening it names each school with its own existing gap wording. The reasons differ by
  school, and the wizard's rule is that every school left out is named with its reason. It shows
  whether or not the list is open, because it explains the badge.
- **The open list is kept in the hash as `more=1`.** Otherwise a parent who opens the ninth school and
  comes back lands on a closed list. It also gives the audits and the design capture a link.
- **When Compare does not cover all of the top 5, the button gives the real number**: "Compare 4 of the
  top 5 side by side". It never reaches past fifth place to fill the gap.
- **A list of 5 or fewer keeps today's button and wording.**
- **Weak matches get no extra label.** "Partial match" and "Slight match" already say it.
- **No NEW flag.** This is not a school, area, card or Compare cell.

## Approvals needed

None. The user approved the change on 2026-12-30. The design step still comes before the build.

## Out of scope

- Any change to scoring, weights, the order of schools, the questions or the must-haves.
- Compare itself, and choosing which schools go to it.
- Printing the results.

## Steps

### Phase 1 — English

1. **Design it first.** In the design project (artifact slug `61c27c59-5840-4642-8db0-3a225d662262`),
   call `list_files`; if that fails, stop and ask the user to reconnect the Claude artifacts connector.
   Read the project's `SKILL.md`, then in `project/Start Here Wizard.dc.html` draw: full counts on the
   badges, the "Show N more schools" button between the fifth card and the Compare button, the reworded
   Compare button, and the closed "not on this list" line. Add
   `project/Start Here Wizard - All Schools Shown.dc.html` for the open state: cards 6 onward, "Show
   fewer", and the line open. Show light and dark, and a phone width. Add the new page to
   `project/compat.json`. Publish with `publish_files` and check with `read_file`.

2. **Lift the cap in the engine.** In `src/data/startWizard.ts` rename `MAX_ROWS` to `TOP_ROWS`, with a
   comment: how many schools a list shows before "Show more", and how many Compare opens. In
   `src/lib/startMatch.ts`:
   - drop the `.slice(0, MAX_ROWS)` in `add()`;
   - add `missing: { school: SchoolFacts; gap: Gap }[]` to `ResultList`. For a topic list it is every
     school in `fits` that the list's filter drops, with the `gap` from `scoreTopic()`, in name order.
     For the other lists it is empty;
   - correct the header comment where it calls the lists short.

3. **Add `more` to the URL state.** In `src/lib/startUrl.ts` add `more: boolean` to the run state. Write
   `more=1` only at the results and only when true. Read it only at the results; any other value is
   false. Set it false in `startRun()` and `goTo()`. The version stays `1`, so old links still open.

4. **Build the screen.** In `src/pages/StartHere.tsx`, `onList` writes `{ ...state, list, more: false }`,
   and a new `onMore(more)` writes `{ ...state, more }`, both `'inPlace'`. In `ResultsView.tsx`:
   - `OpenList` renders `list.rows` when `state.more`, else the first `TOP_ROWS`. `place` stays `i + 1`.
   - Below the `<ol>`, when the list has more than `TOP_ROWS` rows, a `<button className="wz-btn wz-more">`
     with `aria-expanded` and `aria-controls` on the `<ol>`'s id. It comes before the Compare link.
   - On opening, move focus to the sixth school's link with `preventScroll`, so a keyboard or
     screen-reader user starts at the new rows. On closing, focus stays on the button, scrolled into view
     with `block: 'nearest'`. Neither happens when the page loads with `more=1`.
   - `compareHref()` uses `list.rows.slice(0, TOP_ROWS)` and also returns how many columns it opens, for
     the wording.
   - Below the Compare link, when `list.missing` is not empty, a `<details className="wz-out">` with one
     line per school: badge, linked name, `words.gap(gap)`. Share the markup with the ruled-out list
     rather than copying it.

5. **Add the strings to `src/locales/en.json`**, under `wizard.list`:

   | Key | English |
   |---|---|
   | `more_one` / `more_other` | Show {{count}} more school / Show {{count}} more schools |
   | `fewer` | Show fewer |
   | `missing_one` | {{count}} school that fits your must-haves is not on this list |
   | `missing_other` | {{count}} schools that fit your must-haves are not on this list |
   | `overall.compareTop` | Compare the top {{top}} side by side |
   | `overall.compareSome` | Compare {{n}} of the top {{top}} side by side |
   | `compareTopicTop` | Compare the top {{top}} on this topic |
   | `compareTopicSome` | Compare {{n}} of the top {{top}} on this topic |
   | `tuition.compareTop` | Compare tuition at the first {{top}} schools |

   The existing `overall.compare`, `tuition.compare` and `compareTopic` stay for lists of 5 or fewer.
   Compare covers K–8 schools on tuition, so that list needs no "some" wording.

6. **Style `.wz-more`** in `src/index.css` beside `.wz-compare`: at least 44px tall, with clear space from
   both the fifth card and the Compare link, and the same focus ring as `.wz-btn`.

7. **Update `scripts/check_start_wizard.mjs`**, header comment included.
   - Remove the "more than 5" failure. **`checkResult()` must add only `list.rows.slice(0, SW.TOP_ROWS)`
     to `seen`.** Otherwise every school that fits counts as recommended, and the "every school is on a
     list" and invented-school tests can never fail again.
   - Keep the other row checks on every row, so they now cover rows past the fifth.
   - Add: on every list but `near`, rows plus `missing` equal `fits`, with no school in both; each
     `missing` entry has a gap; `overall` and `tuition` have no `missing`.
   - Add `more: false` to the round-trip state and to the expected object in the broken-links block. Test
     that `more=1` survives a round trip at the results and is dropped on a question.
   - Prove each new rule fails when it should: break the engine locally, read the message, restore it.

8. **Extend the browser audits.** In `scripts/audit_scope.mjs`, add two `SITE_PAGES`: one overall list
   with `more=1` and no tuition limit, and one topic list with a `missing` line, for example
   `mode=thorough&at=results&grade=upper&aftercare=yes&list=aftercare`. In
   `scripts/audit_page_views.mjs`, add a step that opens "Show more", opens a school past the fifth, and
   goes Back: the button logs no page view, and the list is still open on return.

9. **Update the docs.** In the *Start Here wizard* section of `CLAUDE.md`, say that a list shows the top
   `TOP_ROWS` and opens to every school that fits, and that a topic list names the schools it cannot
   place. `scripts/gen_data_schema.mjs` does not state the five-school cap (checked 2026-12-30), but its counts may move,
   so run `npm run schema`. No skill changes, so `SKILLS.md` and the Skills Guide stay as they are.

10. **Re-capture the design files** from the built app, per `.claude/docs/design-sync.md`:
    `design:capture` → `publish_files` → `design:verify` for `Start Here Wizard` and
    `Start Here Wizard - All Schools Shown` (the same route plus `&more=1`), and the `app-css/` chunks.
    Add the new command and a log row to `design-sync.md`.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Show the results closed and
open, at phone and desktop width, and a topic list with its "not on this list" line open. Nothing below
runs until the user confirms the wording.

### Phase 2 — Every other locale

Interface text only: no overlay work.

1. **Translate the new keys** (nine: the eight in the Phase 1 step 5 table, a plural pair counting as one,
   plus `results.noList`, added at review) into every catalog in `TRANSLATED` (`src/lib/i18n.ts`) except `en`: es, bn,
   ht, te, fr, fa, it, hi, ar. Match each by its English text. Use the wording each catalog already has
   for `list.overall.compare`, `list.compareTopic` and `results.out_*`, and the register in that
   language's `.claude/docs/prose-translation-*.md`, where it has one.
2. **Plurals.** Arabic needs all six forms of `more` and `missing`. Give each other language the forms its
   existing `results.out_*` keys have.
3. **Right to left.** In fa and ar, check the numbers in the button, the badges and "4 of the top 5".
4. **Re-capture** only if this phase changed a component or the CSS.

## Files touched

| File | Change |
|---|---|
| `src/data/startWizard.ts` | `MAX_ROWS` becomes `TOP_ROWS` |
| `src/lib/startMatch.ts` | lists are uncapped; `missing` per list |
| `src/lib/startUrl.ts` | `more` in the state and the hash |
| `src/pages/StartHere.tsx`, `src/components/start/ResultsView.tsx` | button, Compare wording, "not on this list" |
| `src/index.css` | `.wz-more` |
| `src/locales/*.json` | eight new keys, two with plural forms (`en` in Phase 1, nine others in Phase 2) |
| `scripts/check_start_wizard.mjs` | new rules; `seen` limited to the top rows |
| `scripts/audit_scope.mjs`, `scripts/audit_page_views.mjs` | new states and a new step |
| `CLAUDE.md`, `.claude/docs/DATA-SCHEMA.md` (generated), `.claude/docs/design-sync.md` | docs |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean (not `tsc --noEmit`)
- [ ] `npm run check:wizard` — OK, and each new rule was seen to fail on a deliberate break
- [ ] `npm run build` — succeeds; `check:chrome` lists the new keys as awaiting translation
- [ ] With `npx vite preview` running: `npm run audit:mobile -- --site-only` and `npm run audit:pageviews`
      (headed Chrome: warn the user first). Log each to a file; never pipe one through `tail`.
- [ ] In a real browser:
  - [ ] Ages 5 to 10 with no other limit: the summary, the badge and the open list all say 13
  - [ ] "Show 8 more schools" opens 6 to 13 in the same format; "Show fewer" returns to 5
  - [ ] Switching tabs closes the list; Back from a school past the fifth returns to it open
  - [ ] A list of exactly 5 has no button and the old Compare wording; a list of 6 says "1 more school"
  - [ ] With a K–8 school in the top 5, the Compare button's number equals the columns it opens
  - [ ] Every topic list: rows plus "not on this list" equal the number that fit
  - [ ] Keyboard only: opening puts focus on the sixth school; closing keeps it on the button
- [ ] `design:verify` prints ✓ for every captured file

### Phase 2 — Locales

- [ ] `npm run build`, and a direct comparison showing every catalog has the `wizard.*` keys `en` has
      (`check:chrome` does not see these keys)
- [ ] `audit:mobile`, `audit:rtlpunct`, `audit:moneyrender` and `audit:daterender`, each with `-- --site-only`
- [ ] The open list and the "not on this list" line in Spanish, Hindi, Farsi and Arabic in a real browser

## Risks

| Risk | Mitigation |
|---|---|
| The check that every school can be recommended goes quiet once lists are uncapped | Step 7 counts only the top rows, and is proven by a deliberate break |
| A long list reads as a full ranking of schools | The "how" line, the fit words and the closing note stay |
| "Not on this list" reads as a fault of the school | It uses the existing gap wording ("not in our research yet") |

## Open questions

- Rows past the fifth will show a true zero more often, such as "Accepted at 0 of the 17 “Ivy Plus”
  colleges" for Hickory Grove Christian. — **default:** keep them. They match Compare, and hiding a zero
  would hide a fact. Show the user one at the English review.

## Implementation notes

### Phase 1, 2026-12-30

Built as planned, with these differences:

- **Place numbers.** Drawing the design showed "10" breaking onto two lines, because the number
  column (`.wz-res-n`) was sized for one digit. It is now 36px wide and never wraps.
- **Badges on the "not on this list" line are not struck through.** The struck badge means "ruled out",
  and these schools fit. The shared markup takes a `ruledOut` flag.
- **The open design page shows the art, theater and music list** (`&list=arts&more=1`), not Best overall
  fit. Best overall fit never leaves a school out, so it could not show the new line.
- **The "Show more" audit step has its own link** in `audit_page_views.mjs`: the answers that audit
  gives leave five schools or fewer, so its results have no button.
- **`check:chrome` does not list the new keys.** It checks only skipped data fields. In Phase 2, compare
  the key sets of the ten catalogs directly instead.
- `DATA-SCHEMA.md` did not change when regenerated.

Each new `check:wizard` rule was seen to fail on a deliberate break in a scratch copy. With every row
counted as recommended, a school kept out of every top five was no longer reported, which is the trap
step 7 warned of.

### Phase 2, 2026-12-30

The nine new `wizard.*` strings are translated in all nine other catalogs. Nothing else changed: no
component or CSS edit, so nothing was re-captured. `more_*`, `missing_*` carry the plural forms each
catalog already uses (all six in Arabic, `many` in es, fr and it).

- `check:chrome` cannot see these keys, so the key sets and `{{…}}` placeholders of all ten catalogs were
  compared directly. They match, apart from Arabic's zero, one and two forms, which spell the number.
- Every string was read from the rendered page in all nine languages at 390px, "1 more" and "4 of the
  top 5" included, and equals its catalog entry. Spanish, Hindi, Farsi and Arabic were also checked by eye.
- `audit:mobile` ran with one `--lang` flag per language. A comma-separated list is read as a single
  unknown language and passes without testing anything.
- No speaker of these languages has reviewed the new strings.

### Adversarial review 2026-12-30

**Pass 1** (commit `c6f5be1e`): 5 found, 5 confirmed, 0 rejected, 5 fixed, 0 declined.

1. should-fix: on a short window, "Show fewer" left its button behind the sticky header. **Fixed**:
   `scroll-margin-top` on `.wz-more`.
2. minor: the design project's index page did not list the new page. **Fixed.**
3. minor: pressing the tab already open closed the full list. **Fixed**: it does nothing now.
4. minor: a comment in `StartHere.tsx` and a line in `CLAUDE.md` kept the old rule. **Fixed.**
5. minor, there before this plan and outside its scope: a rated topic that can place no school got no
   tab and no explanation. **Fixed at the user's choice**: `Results.noList` in the engine, a closed line
   per topic (`results.noList` in `en.json`), a `check:wizard` rule and a new design page. **Phase 2
   translates this key too.** Its `{{topic}}` is the topic's own short name (`topic.<id>.short`), first in
   the sentence and before a colon, so no language has to inflect it.

**Pass 2** (the pass-1 fixes, `c6f5be1e..29f33d56`): 0 found. Passes 3 and 4 were skipped under their
rule: nothing was fixed or changed after pass 2. Nothing is open, and nothing was fixed without a re-review.
