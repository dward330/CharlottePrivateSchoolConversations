---
name: othersessions
title: "Summer Schedule Builder: an 'also offered in another session' +N count badge with a legend, and the category tag on scheduled camps"
status: implemented
phases: 2
created: 2026-12-20
branch: feat/othersessions
prs: [612]
---

# Summer Schedule Builder: "also in another session" count badge + category tag on scheduled camps

## Goal

Two small additions to the Summer Schedule Builder card (Providence Day and Cannon today):

1. **A colored mark on a picker row when the same camp is also offered in another session.**
   It is a blue `+N` count badge, N being the other sessions (chosen at the design stop; the
   first draft was an icon, see Decisions). When a parent sees a clash or a full week, the
   badge tells them they can take this camp in a different week instead. Hovering, focusing
   or tapping it names the other sessions. A one-line **legend at the top of the list**
   explains it.
2. **The camp's category tag (e.g. "STEM", "Sports & Games") on each camp block in the
   By week view**, the same grey tag the picker row shows. A parent then knows what kind of
   camp each pick is without going back to the list.

It worked when, on both schools and in a phone-width browser, every qualifying row shows the
badge and its tip lists exactly the sessions the engine computes. The legend must appear above
the list, and every By week block must show its camp's category label in the current
language.

The user asked for both in one request (2026-12-20). It is a direct UI request, so it needs
no separate UX approval. It is still **designed in the design project first** (hard rule),
and the user asked explicitly that **the design artifacts be updated too** (see steps 2 and 12).

## Context

- **The card:** [`src/components/SummerScheduleBuilder.tsx`](../../src/components/SummerScheduleBuilder.tsx).
  `ScheduleBuilderBody` (line ~182) builds `ctx: BuilderContext` from
  `builderCamps(catalog, basis)` and renders, in order: the camper grade/age chips,
  `StatusBanner`, the "Pick camps" heading, the session tabs, `SessionPicker`, then the
  "Your summer" area with `WeekView` / `MonthView`, `EstimatePanel`, and the `PrintSheet`
  portal. Chrome keys live under `const B = 'summerPrograms.builder.'` in `src/locales/*.json`.
- **The picker row** (`SessionPicker`, line ~554): it calls `campsIn(...)` for the rows. In each row the
  camp cell is
  `<strong className="as-class-name">{highlight(c.name, q)}</strong>{' '}<span className="su-cat-tag tag-neutral">{c.categoryLabel}</span>`,
  followed by the description. The count line (`as-count`) sits directly above the table.
- **The week block** (`WeekView` → `block(k, e)`, line ~769): it prints `short(e.id)` (the
  compact name), an `×` remove button, a meta line `hours · price` (or "paid in Session N"),
  and a "Conflict" flag. `e.camp` is a `BuilderCamp` and already carries `categoryLabel`.
- **Category labels are already translated.** `program` reaches the builder through the same
  object the Catalog card uses (`SummerPrograms.tsx:687`). The overlays already carry every
  `catalog.camps[i].categoryLabel` path (847 entries in `summer-programs.es.json`), so the tag in
  a week block needs **no new translation**. Only the legend, the badge's `+N` (`alsoBadge`) and its tip are new chrome.
- **The engine:** [`src/lib/summerSchedule.ts`](../../src/lib/summerSchedule.ts) is pure (types
  only, loaded by `node --test scripts/summer_schedule.test.mjs`). Relevant exports:
  `BuilderCamp` (`id`, `name`, `offerings: {session,start,end}[]`, `run?: number[]`,
  `gradeMin/Max?`, `ageMin/Max?`), `camperMismatch(plan, ctx, camp)`,
  `campsIn(plan, ctx, session, opts)`. A multi-week run (`run`) is one camp billed once in
  `run[0]`, and its later weeks are not alternatives. It lists an offering in each week it covers.
- **The data, measured while planning** (`builderCamps` over each school's live catalog):

  | | Rows | Rows in >1 session | Runs | Distinct names | Names in >1 session | Rows whose name is in >1 session |
  |---|---|---|---|---|---|---|
  | Providence Day (9 sessions) | 194 | 35 | 3 | 157 | 51 | 86 |
  | Cannon (7 sessions) | 219 | 30 | 0 | 188 | 45 | 74 |

  A camp often reappears as a **separate row** under the same name. Sometimes the price differs
  (PD *All Star Baseball Academy (B)* $265 in S3, $325 in S4). Sometimes the camp is for
  **different ages** (Cannon *Aeronautics & Rockets*: 5–8 in S4, 9–12 in S5). And sometimes it
  runs at **another time in the same session** (PD *Babysitting Essentials*, S1 morning and S1
  afternoon). These three cases drive the rule in Decisions.
- **Tip mechanism to reuse:** [`src/components/TopLayerTip.tsx`](../../src/components/TopLayerTip.tsx)
  is a `<button>` with a native `popover="manual"` tip, opened on `pointerenter` / `focus`
  and closed 160 ms after `pointerleave` / `blur`. Its users are `CellQual.tsx`,
  `CompareMatrixRows.tsx` and `CompareSportsRows.tsx`, and it has an `ariaLabel` prop. **Touch
  trap:** on a tap, `pointerenter` opens the tip, but `pointerleave` fires right after
  `pointerup` and closes it 160 ms later. iOS Safari also does not focus a tapped button. So on
  a phone the tip will likely flash and vanish. The picker `.as-scroll` wrapper scrolls, which
  is exactly why the top-layer popover is the right tool here, since it is never clipped.
- **Colors in the card:** `--su-sb-bad` (#b42318, conflict red) and `--su-sb-ok` (#12924a, OK
  green) are defined around `src/index.css:6303`, with dark-theme variants beside them. The
  selected row is tinted (`tr.is-selected`). `.su-cat-tag` (`src/index.css:6275`) is
  `font-size: 9px; margin-left: 6px; white-space: nowrap`.
- **Fixtures:** `scripts/fixtures/summer_schedule_fixture.mjs`. `CAMPS` (grade school) has
  *Junior Masters Chess Camp* on two rows (S3,S5 and S4,S6–S9), *Camp Spirit* on two rows
  (S3,S5 and S4,S7) and *CK's Madagascar Jr. Production Camp* as a run [2,3,4].
  `AGE_CAMPS` has *Discovery Day Camp* in S1,S2,S3,S6. The dev harness
  `src/dev/SummerBuilderHarness.tsx` renders `/__dev/summer-builder/?fixture=age&demo=1`
  (clicked into a state with picks) and `?fixture=pd`.
- **Browser audit:** `scripts/audit_summer_builder.mjs` (`npm run audit:summerbuilder`, needs
  `npm run build && npx vite preview`; `--school <slug>`, `--lang`, `--fixture`).
- **Design project:** Claude artifact slug `61c27c59-5840-4642-8db0-3a225d662262`. These
  files show the builder (rows and capture commands are in
  [`.claude/docs/design-sync.md`](../docs/design-sync.md), file table ~line 467 and
  *Capture commands* ~line 581):
  - `project/Summer Schedule Builder Card.dc.html` (Providence Day, opens empty, as it ships)
  - `project/Summer Schedule Builder Card - Cannon.dc.html` (Cannon, opens empty)
  - `project/Summer Schedule Builder Card - Ages and Lunch Options.dc.html` (dev harness,
    `demo=1`, has picks, so the By week view shows blocks)
  - `project/Summer Programs Section.dc.html` (Providence Day's three summer cards)

  `project/Providence Day School.dc.html` (+ `2 of 3`, `3 of 3`) captures every card
  **closed**, so the builder internals do not appear there and it needs no re-capture.
- **Working tree at planning time:** the checkout was on the merged branch
  `feat/cannon-schedule-builder` (PR #611, merged) with **uncommitted edits to `src/locales/*.json`
  and `src/data/overlays/**`** that are not this plan's. They are not this plan's to stage.

## Decisions

- **Which rows get the badge (user, 2026-12-20: "same name, fits camper").** A row in session
  *w* gets the badge when some session other than *w* offers a camp with **exactly the same
  `name`** that would suit this camper:
  - Candidates are every `ctx.camps` row whose `name === camp.name`, the row itself included.
    Exact match only: a `(G)` / `(B)` variant is a different camp, and that is correct.
  - A candidate's sessions are its `offerings[].session`. **A run counts only by its first
    week (`run[0]`)**, because that is where a parent picks it.
  - **The row's own run never counts.** When the row itself is a run, every session in
    `camp.run` is excluded. Its later weeks are the same booking, not an alternative.
  - **Session *w* itself is always excluded.** The same camp at another time in the same
    session is already a separate row in that same list, so it is not "another session".
  - **Fit:** with a camper chosen (grade school: `plan.grade !== null`; age school:
    `plan.age != null`), a candidate counts only if `camperMismatch(plan, ctx, candidate)`
    is `null`. With no camper chosen, a candidate counts only if its range **overlaps this
    row's range**. A grade school uses `gradeMin..gradeMax`. An age school uses
    `ageMin..ageMax`, and a row with no age fields (listed by grade) overlaps everything,
    matching how `camperMismatch` treats it.
  - The result is a sorted, de-duplicated `number[]` of sessions. The badge shows when it is
    non-empty. It also shows on a row already added ("Added") and on a "Running since" row,
    because the information is still true there.
- **The badge is a tip trigger, not a link (user: "icon only, with hover text").** It names the
  other sessions in a tip and does not jump the picker. The trigger's `aria-label` carries the
  same sentence, so a screen reader hears it without opening the tip.
- **Tap must work.** A phone has no hover. The plan adds an opt-in `tapToggle` prop to
  `TopLayerTip` (default `false`, so Compare is unchanged). When it is on, a click toggles the
  tip, a touch `pointerleave` does not close it, and the tip closes on an outside
  `pointerdown`, on `Escape`, or on a second tap. Only the builder passes `tapToggle`.
- **The tip lists sessions only, not prices or times.** The rows differ in price, and the
  parent sees that the moment they open the other session's tab. Wording, in English:
  "Also offered in Session 4." / "Also offered in Sessions 4, 6 and 8." The list goes through
  `listJoin` (already in the component, using `Intl.ListFormat`) and the noun through
  i18next `count`. The design step may refine the wording; use the design's final wording.
- **The legend sits at the top of the list.** It is one line placed directly above the picker
  table, after the count line, and reads: "[+2 badge] The number is how many other sessions
  offer the same camp. Hover over or tap it to see which." (settled at the design stop,
  2026-12-20). The badge in the legend is a fixed sample, always `+2`. The legend shows only
  when at least one listed row carries the badge; a legend for a badge that is not on screen
  is noise.
- **The "icon" is a count badge (user, 2026-12-20, option C of four).** The user rejected the
  first design's repeat-arrows glyph ("I don't think it represents what it's supposed to") and
  picked, from stacked calendars / calendar with dates / count badge / two copies, the
  **count badge**: a small filled pill reading `+N`, where N is the number of OTHER sessions
  (`otherSessions(...).length`), white bold text on `--su-sb-also` (dark theme: dark text on
  the light blue). The text comes from the key `alsoBadge` (`"+{{n}}"`), digits as plain
  Western numerals the way `sessionN` already prints them in every locale, and the pill is
  `direction: ltr; unicode-bidi: isolate` so fa/ar never show `4+`. The pill is
  `aria-hidden` inside its button; the button's `aria-label` is the tip. It sits right after
  the camp name, before the category tag. Its color is **one fixed color, never the
  school brand** (brands vary, and Providence Day's is close to red). It is never
  `--su-sb-bad` red or `--su-sb-ok` green, since those mean conflict and OK. Add
  `--su-sb-also` beside the other `--su-sb-*` variables, with a dark-theme value, and keep it at
  ≥3:1 contrast against the row, the selected-row tint and both themes (WCAG 1.4.11).
- **The category tag goes in the By week blocks only (user, 2026-12-20).** It does **not** go in
  the By month bars (cells are narrow) or on the printed plan. It shows on a run's later-week
  (`is-cont`) blocks and on conflict blocks too. It is the same `su-cat-tag tag-neutral` chip
  with its full `categoryLabel`, on its own line under the name. Providence Day labels run long
  ("Academic Enrichment; Games & Hobbies; STEM; The Arts"), so inside a block the chip wraps:
  scope `.su-sb-block .su-cat-tag { white-space: normal; margin-left: 0; overflow-wrap: anywhere; }`.
- **No data changes and no new data fields.** `check:summerbuilder`, `DATA-SCHEMA.md`, the
  `/summer-schedule-builder` skill's shape table and `SKILLS.md` are unaffected.
- **No NEW flag.** `src/data/newContent.ts` flags new areas, cards, schools and Compare cells,
  not a feature inside an existing card.
- **Two design files are designed before the build.** The Providence Day card (real data) gets
  the legend, the badges and one open tip. The Ages and Lunch Options page (the only builder page
  with picks) gets the week-block tags, and its picker gets the badges and legend too. **All
  four** builder-bearing files are re-captured after the build (step 12). No new design page is
  needed: both changes live inside an existing card's existing files.

## Approvals needed

- **None before `/implement` starts.** It is a direct UI request from the user. Phase 1 still
  **stops after the design step** for the user's look at the designed pages (step 2), and
  stops again after the English build for the usual English review.

## Out of scope

- Jumping to the other session from the badge. The user chose hover/tap text only.
- A category tag in the By month view or on the printed plan.
- Showing other times **within the same session**, or prices, in the tip.
- Any change to the Catalog card (`the-camp-catalog`) or the Cost Planner.
- Changing `TopLayerTip`'s behavior for Compare (the new prop is opt-in).
- Data or research changes to any school's summer file.

## Steps

### Phase 1 — English

1. **Branch from a clean `main`.** Run `git status --short`. At planning time the tree held
   uncommitted `src/locales/*.json` and `src/data/overlays/**` edits on the merged
   `feat/cannon-schedule-builder` branch. They are not this plan's: never stage them, and if
   they block `git checkout main`, ask the user what to do with them (never `git stash`,
   because the stash stack is shared). Then `git checkout main && git pull` and
   `git checkout -b feat/othersessions`.

2. **Design first, then STOP for the user.**
   - `list_files` on artifact `61c27c59-5840-4642-8db0-3a225d662262`. If it fails, **stop and
     ask the user to reconnect the Claude artifacts connector.** Never design in another
     artifact or a scratch canvas.
   - Read the guide's design topic, and the project's own `SKILL.md` (`read_file`, path
     `SKILL.md`), before editing.
   - `read_file` (with `paths`, to save to disk) `project/Summer Schedule Builder Card.dc.html`
     and `project/Summer Schedule Builder Card - Ages and Lunch Options.dc.html`.
   - In **`Summer Schedule Builder Card.dc.html`** (Providence Day, Session 1 picker), add:
     - the legend line above the table;
     - the icon after the name on every row the Decisions rule marks for "no camper chosen".
       Compute that list with a throwaway script in the scratchpad over
       `src/data/summer/providence-day.ts`, never by eye;
     - one tip drawn open on one row, so the hover/tap text is visible;
     - the `--su-sb-also` color, checked for contrast in light and dark.
   - In **`Summer Schedule Builder Card - Ages and Lunch Options.dc.html`** (picks shown), add
     the category chip under the name in every By week block, including a long label that
     wraps, and the icon and legend in its picker.
   - Publish both with `publish_files` (`mode: "patch"`, `base_version` = the `list_files`
     version), then `read_file` each back and run `npm run design:verify` per
     `.claude/docs/design-sync.md`.
   - Give the user both page links and **wait for their OK on the design before step 3.**
     Fold any change they ask for into the design, and into the Decisions above, before you build.

3. **Engine: `otherSessions`** in `src/lib/summerSchedule.ts`. Export
   `otherSessions(plan: Plan, ctx: BuilderContext, camp: BuilderCamp, session: number): number[]`,
   implementing the Decisions rule exactly: exact-name candidates, `run[0]` only for a run
   candidate, the row's own run excluded, `session` excluded, fit by `camperMismatch` with
   a camper chosen and by range overlap without one. The result is sorted ascending and
   de-duplicated. Keep the module pure (types only), and write a doc comment that names this
   plan and the three data cases from Context.

4. **Unit tests** in `scripts/summer_schedule.test.mjs` (new `test('also …')` cases, using the
   fixture objects, never live school data):
   - *Junior Masters Chess Camp* row 4 viewed in S3 with no grade → `[4, 5, 6, 7, 8, 9]`.
   - *Camp Spirit* row 12 in S3 → `[4, 5, 7]`.
   - The run *CK's Madagascar Jr. Production Camp* viewed in S2 and in S3 → `[]`.
   - A row in only one session with no same-name row → `[]`.
   - Fit with a camper: build a small in-test context with two same-name rows for grades
     K–2 (S1) and 3–5 (S2). For grade 1 in S1 → `[]`; with no grade the ranges do not overlap
     → `[]`; with a third row K–5 in S3 → `[3]`.
   - Age school (`AGE_CAMPS`): *Discovery Day Camp* in S2 with no age → `[1, 3, 6]`; with
     age 10 (outside 4–8) the row is hidden by `campsIn`, so assert `otherSessions` on a
     same-name in-test pair instead. A grade-listed row (no age fields) overlaps every age.
   - Run `npm run test:summerbuilder`, all green.

5. **`TopLayerTip` gains `tapToggle`** (`src/components/TopLayerTip.tsx`). Add an optional
   `tapToggle?: boolean` (default `false`, so existing callers are byte-for-byte unchanged in
   behavior). When `true`:
   - `onClick` toggles the popover;
   - `onPointerLeave` ignores `e.pointerType === 'touch'`;
   - while open, a document `pointerdown` outside both the trigger and the tip closes it;
   - `Escape` closes it and returns focus to the trigger.

   Clean the listeners up on close and on unmount. Update the component's doc comment to say
   it opens on hover, focus and (opt-in) tap.

6. **The badge and legend in `SessionPicker`** (`src/components/SummerScheduleBuilder.tsx`):
   - Compute `also = new Map(rows.map((c) => [c.id, otherSessions(st.plan, ctx, c, w)]))`
     per render (rows are already filtered).
   - In the camp cell, right after the `<strong className="as-class-name">`, render, when
     `also.get(c.id)?.length`, a `TopLayerTip` with
     `idPrefix={`su-sb-also-${c.id}`}`, `className="su-sb-also"`, `tapToggle`,
     `ariaLabel={tip}` and `trigger={<AlsoBadge n={list.length} />}`, and `{tip}` as its child, where
     `tip = t(`${B}alsoTip`, { count: list.length, sessions: listJoin(i18n.language, list.map(String)) })`.
     `listJoin` and `i18n` are in `ScheduleBuilderBody`; pass `listJoin` results down or call
     `useTranslation()` in `SessionPicker` as the file already does.
   - `AlsoBadge` is a small local component returning
     `<span className="su-sb-also-n" aria-hidden="true">{t(`${B}alsoBadge`, { n })}</span>`.
   - The legend: when any listed row has a non-empty list, render
     `<p className="as-note text-muted su-sb-also-legend"><AlsoBadge n={2} /> {t(`${B}alsoLegend`)}</p>`
     between the `as-count` line and the table.

7. **The tag in `WeekView`'s `block()`**: after `.su-sb-block-top` and before
   `.su-sb-block-meta`, add
   `<div className="su-sb-block-tag"><span className="su-cat-tag tag-neutral">{e.camp.categoryLabel}</span></div>`.
   Render it for every block (`is-cont` and `is-bad` included). Do **not** touch `MonthView`
   or `PrintSheet`.

8. **CSS** (`src/index.css`, beside the other `.su-sb-*` rules ~line 6400):
   - `--su-sb-also` in the light block and both dark blocks, next to `--su-sb-ok`.
   - `.su-sb-also` reset the button (no border or background, `padding: 0`,
     `margin-inline-start: 6px`, `vertical-align: 1px`, `cursor: help`), with a visible
     `:focus-visible` outline in `--su-sb-also`.
   - `.su-sb-also-n`: the pill, as drawn in the design file (`padding: 1px 6px`,
     `border-radius: 999px`, `background: var(--su-sb-also)`, `color: #fff`, bold 10.5px,
     `white-space: nowrap`, `direction: ltr`, `unicode-bidi: isolate`); dark theme text
     `#0b1220`. White on `#1f5fbf` and `#0b1220` on `#8ab8ff` both clear 4.5:1.
   - `.su-sb-also-legend { display: flex; align-items: center; gap: 6px; }` and
     `.su-sb-also-legend .su-sb-also-n { flex: none; }`.
   - `.su-sb-block-tag { margin-top: 3px; }` and
     `.su-sb-block .su-cat-tag { white-space: normal; margin-left: 0; overflow-wrap: anywhere; }`.
   - The tip reuses the global `.tip` styles; add nothing unless the design asks for it.
   - Never use an `ad-` class prefix.

9. **English chrome** in `src/locales/en.json` under `summerPrograms.builder`:
   - `alsoTip_one`: `"Also offered in Session {{sessions}}."`
   - `alsoTip_other`: `"Also offered in Sessions {{sessions}}."`
   - `alsoLegend`: `"The number is how many other sessions offer the same camp. Hover over or tap it to see which."`
   - `alsoBadge`: `"+{{n}}"`

   Use the design's final wording if it differs. The plain-language hook runs on `en.json`, so
   keep each sentence short.

10. **Extend `audit:summerbuilder`** (`scripts/audit_summer_builder.mjs`). Add, per school and
    locale:
    - in the first session with no camper chosen, the count of `.su-sb-also` triggers equals the
      number of listed rows for which `otherSessions` (imported from the engine, with the
      school's live catalog, as the audit already does for totals) is non-empty;
    - each trigger's badge text is `+N` with N that row's engine list length (in `en`; in other
      locales, the digits of N appear in it);
    - the legend is present exactly when that count is > 0;
    - focusing one trigger opens a tip whose text equals the `aria-label` and names the
      engine's sessions;
    - with touch emulation (`hasTouch: true`, a tap via `page.tap`), the tip opens and is
      still open 500 ms later, and a tap elsewhere closes it;
    - after adding a camp, its By week block contains a `.su-cat-tag` whose text equals that
      camp row's tag in the picker (both localized, so this holds in `ar` too).

    Update the header comment's assertion list.

11. **Docs.**
    - In `.claude/docs/design-sync.md`, update the four rows' notes and each capture command's
      `--sha`. Extend the `--interactive` text of the three builder captures with "the also-offered
      count badge's tip".
    - In `CLAUDE.md`'s *Summer Schedule Builder card* paragraph, add one sentence: a picker row
      whose camp (same name, fitting the camper) runs in another session shows the
      also-offered count badge (`+N`, the number of other sessions), which names those sessions on hover, focus or tap, and each By week
      block carries the camp's category tag (plan `othersessions`).

12. **Re-capture the design project** (`.claude/docs/design-sync.md`, with `npm run build &&
    npx vite preview` for the preview captures and `npm run dev` for the harness). Use each
    file's existing command from *Capture commands* with this branch's commit as `--sha`:
    - `Summer Schedule Builder Card` (Providence Day) replaces the designed mock;
    - `Summer Schedule Builder Card - Cannon`;
    - `Summer Schedule Builder Card - Ages and Lunch Options` (dev harness `demo=1`) replaces
      the designed mock;
    - `Summer Programs Section` is published **only if** its capture differs from the live file
      by more than the commit/date line.

    Then `list_files` → `publish_files` (`mode: "patch"`) → `read_file` → `design:verify`
    (every file ✓). Re-run this step after any review pass that changes the card.

13. **Build, commit, PR.** Run Verification Phase 1 below. Stage explicit paths only (never
    `git add -A`) and commit. Open the PR with `--body-file`. Mark the plan `english-done` and
    the INDEX row `English shipped`. `/implement` runs its adversarial review here.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Nothing below runs
until they confirm the English wording and look.

### Phase 2 — Every other locale

Chrome only: the four new keys go into the nine non-English catalogs per `TRANSLATED` in
`src/lib/i18n.ts`, which are `src/locales/es.json`, `bn.json`, `ht.json`, `te.json`, `fr.json`,
`fa.json`, `it.json`, `hi.json` and `ar.json`. **No overlay work:** the category labels in the
week blocks are already translated research prose, and the extractor sees nothing new.

1. **Translate `alsoLegend` and `alsoTip`, and carry `alsoBadge` (`"+{{n}}"`, normally unchanged)** into all nine catalogs under
   `summerPrograms.builder`, with each language's plural forms (`ar`: `_zero/_one/_two/_few/_many/_other`;
   `fr`/`it`/`es`/`hi`/`bn`/`te`/`fa`/`ht` per i18next's CLDR rules). Keep `{{sessions}}`
   intact. Session numbers are interpolated digits and are never re-typed. Each language uses
   its own word for "session", the one its existing `sessionN` key already uses. Follow the
   register notes in each locale's rollout doc (`.claude/docs/prose-translation-*.md`) and
   the chrome conventions in `.claude/docs/prose-translation-architecture.md`.
2. **Re-capture** any design file whose capture is localized (none of the four are; skip if
   still so), and commit to the same PR.

## Files touched

| File | Change |
|---|---|
| `src/lib/summerSchedule.ts` | edit: new pure `otherSessions()` |
| `scripts/summer_schedule.test.mjs` | edit: `also …` unit tests |
| `src/components/TopLayerTip.tsx` | edit: opt-in `tapToggle` |
| `src/components/SummerScheduleBuilder.tsx` | edit: badge + tip + legend in `SessionPicker`, tag in `WeekView` blocks, `AlsoBadge` |
| `src/index.css` | edit: `--su-sb-also`, `.su-sb-also`, legend, block tag |
| `src/locales/en.json` | edit: `alsoTip_one/_other`, `alsoLegend`, `alsoBadge` (Phase 1) |
| `src/locales/{es,bn,ht,te,fr,fa,it,hi,ar}.json` | edit: same keys translated (Phase 2) |
| `scripts/audit_summer_builder.mjs` | edit: badge, legend, tip, touch, block-tag assertions |
| `.claude/docs/design-sync.md` | edit: four rows + capture `--sha`/`--interactive` |
| `CLAUDE.md` | edit: one sentence in the Summer Schedule Builder paragraph |
| design project `61c27c59…` | `Summer Schedule Builder Card`, `… - Ages and Lunch Options` designed then re-captured; `… - Cannon` re-captured; `Summer Programs Section` re-captured if changed |
| `.claude/plans/othersessions.md`, `INDEX.md` | status + PR |

## Verification

### Phase 1 — English

- [ ] `npm run test:summerbuilder`: all tests pass, the new `also …` cases included.
- [ ] `npx tsc -b`: clean (trust `tsc -b`, not `--noEmit`).
- [ ] `npm run build`: succeeds. `check:chrome` passes (exit 0; it does not list the
      four new keys as awaiting translation, see Implementation notes), and `check:summerbuilder` and `check:schema` pass
      untouched.
- [ ] `npm run build && npx vite preview`, then, logged to a file (never piped through `tail`):
      `npm run audit:summerbuilder -- --lang en,ar > <scratchpad>/ssb-pd.log` and
      `npm run audit:summerbuilder -- --school cannon --lang en,ar > <scratchpad>/ssb-cannon.log`:
      every assertion passes, the new ones included.
- [ ] `npm run audit:mobile` and `npm run audit:rtlpunct`. A component and CSS change widens
      them to the full sweep by themselves, so check the scope header. No page overflow at
      320/360/390 px with the picker and the week view open, and no misplaced marks in fa/ar
      around the new chip or tip.
- [ ] **Browser look (Claude in Chrome or headed Playwright), Providence Day and Cannon:**
      - the legend sits above the list, and the badge color is distinct from the red conflict
        and green OK in light and dark theme;
      - a row with a badge lists the right sessions: spot-check two rows by hand against the
        catalog;
      - choosing a grade or age changes which rows carry the badge;
      - at 390 px a tap opens the tip, and it stays open until a tap elsewhere;
      - a long Providence Day category label wraps inside its week block without widening the
        week grid;
      - By month and the printed plan are unchanged.
- [ ] Design project: all four files ✓ in `design:verify`; the links are in the PR body.

### Phase 2 — Locales

- [ ] **The four keys are in all nine catalogs** (`check:chrome` cannot see them; see
      Implementation notes). This prints nothing when every catalog has `alsoBadge`,
      `alsoLegend` and an `alsoTip_<form>` for every plural form a count of 0 to 20 reaches in
      its language, plus `_other` always (es/fr/it `many` covers only numbers like a million, so it is
      not required):
      `node -e "for (const l of ['es','bn','ht','te','fr','fa','it','hi','ar']) { const b = require('./src/locales/' + l + '.json').summerPrograms?.builder ?? {}; const pr = new Intl.PluralRules(l); const forms = new Set(['other', ...Array.from({ length: 21 }, (_, n) => pr.select(n))]); const need = ['alsoBadge', 'alsoLegend', ...[...forms].map((f) => 'alsoTip_' + f)]; const miss = need.filter((k) => !b[k]); if (miss.length) console.log(l, miss.join(' ')) }"`
- [ ] `npm run build`: succeeds.
- [ ] `npm run audit:summerbuilder -- --lang es,hi,ar` (and `--school cannon`), logged to a
      file: all pass. The tip reads naturally with one session and with three (ar plural forms).
- [ ] Spot-check es and hi by hand at phone width: the legend, a tip and a week-block tag.

## Risks

| Risk | Mitigation |
|---|---|
| A tap flashes the tip closed on phones | `tapToggle` (step 5) and the touch assertion in step 10 |
| The tip is clipped by the picker's scroll box | It is a top-layer popover (`TopLayerTip`), never CSS-positioned |
| A long PD category chip blows out the week grid | Wrap rule scoped to `.su-sb-block`, plus `audit:mobile` at 320 px |
| Same-name rows for other ages mislead | Fit rule: camper match when chosen, range overlap otherwise (unit-tested) |
| The `tapToggle` change alters Compare tips | Opt-in prop, default `false`, so Compare callers are unchanged |
| The re-capture drifts from what shipped after a review fix | Step 12 re-runs after any review pass that changes the card |

## Open questions

- ~~The icon glyph and exact color~~ **Settled 2026-12-20:** the count badge (option C), on
  `#1f5fbf` light / `#8ab8ff` dark.

## Implementation notes

- **The mark is a count badge, not an icon (design stop, 2026-12-20).** The first design drew
  a repeat-arrows glyph; the user rejected it, four options were drawn side by side on the
  design page (stacked calendars, a calendar with dates, a `+N` count badge, two copies), and
  the user chose the count badge. The Decisions, steps 6, 8, 9, 10 and 11 were amended before
  the build (commit `83b179a3`), adding the key `alsoBadge` (`"+{{n}}"`) and rewording the
  legend to "The number is how many other sessions offer the same camp. Hover over or tap it
  to see which."
- **`tapToggle` also re-places an open tip on scroll.** Not in the plan. A browser look showed
  a tip that stayed at its first position after the page scrolled; with a tap-opened tip on a
  phone the finger scroll left it floating away from its badge. The scroll listener lives in
  the same opt-in effect, so Compare's tips are unchanged (checked: 96 Compare tips still open
  on hover).
- **The design re-capture (step 12) and its `design-sync.md` hashes (step 11) run after the
  adversarial review passes,** not before the commit, so a review fix to the card does not
  force a second re-capture. The plan's own risk table already allowed re-running step 12
  after a review pass.
- **`check:chrome` does not list the four new keys as awaiting translation.** It audits only
  skip-field chrome promises, so it is not a new-key gate (a known property, not a defect);
  the plan's Verification expected a report there. Phase 2 must add the keys to the nine
  catalogs by the plan's list, not by that report.
- **Escape closes the tip but does not move focus back to the badge.** Step 5 asked for both.
  Focusing the badge opens its tip (`onFocus`), so moving focus there on Escape would reopen
  the tip it just closed. When focus is already on the badge, it simply stays there. The
  outside-tap and Escape listeners are registered per badge for as long as it is mounted
  (10 to 23 in one session's list with no camper chosen, measured across both schools; fewer once a camper is chosen), not only while its tip is open; each returns at once
  when its own tip is closed. (Review pass 1, finding R4.)
- **A mouse click on a badge always keeps its tip open.** Pass 1 (R5) found that a second
  mouse click closed it; the pointer kind is now read on `pointerdown`, which every mouse or
  touch click has and a keyboard Enter or Space does not.
- **`audit:mobile` passes (full sweep). `audit:rtlpunct` reports 4 findings, all expected in
  Phase 1:** the new legend is still English in fa and ar on both schools, and an English
  sentence in a right-to-left page draws its final period on the left. Phase 2 translates it,
  and **must re-run `npm run audit:rtlpunct` and get 0** before the PR merges.
- **Steps 11 and 12 ran after review pass 3** (artifact versions `1797787870-f365` and
  `1797787998-b5af`). All four builder-bearing pages were re-captured from `e87fe56d` with
  `app-css/app-3.css` and `app-4.css`, and every write was verified byte for byte. Cannon's page
  is captured with `--cap 49152`. With the badges its untrimmed card is 40.8 KB, just over the
  40 KB default, which would have cut its 38-row Session 1 picker to 6 rows. Its capture command
  in `design-sync.md` records the flag. The project's `As Built - Index.md` also gained a
  refresh note, which the plan did not list.
- **The `/summer-schedule-builder` skill was updated after the review (user question at the English
  hand-back).** The plan had called it unaffected because no data field changed, but the badge
  links rows by exact `name`. A script found Cannon has three camps printed under two spellings in
  different weeks ("Little Chefs: Dessert Academy" / "Little Chefs Dessert Academy", "Play With
  Clay" / "Play with Clay", "Field Day Every Day" / "Field Day Everyday"), plus "Cannon Track &
  Field Camp" / "Cannon Track & Field", which a normalized match cannot see. Its record copies each
  week's spelling on purpose, so those camps get no badge between their weeks. Providence Day has
  none. The skill's step 3 now has a rule: list such pairs and put each to the user. Step 7 says
  what the audit now checks. `SKILLS.md` and the Skills Guide (source and artifact, version
  `1797788291-e583`) were updated to match. Not re-reviewed: it came after pass 4.
- **Cannon's four two-spelling camps got one name each (user, 2026-12-20: "Go with your
  recommendation"), commit `2587ffde`.** Each camp's description page in the 2026 brochure (pp. 46,
  59, 65, 67, read by OCR of the page images and checked by eye) lists both weeks, so each pair is one
  camp. Three take the page title; Play With Clay keeps "Ceramics Camp" as both week rows print it and
  takes the page's capital W. Distinct names went from 188 to 184. The consistency gate caught the
  Catalog headline, and the Compare note said the same. Both are updated in English and in the nine
  translations, the figure only (`check:live`, `check:runtime` and `check:digits` clean). Cannon's
  Session 1 now shows 27 badges (was 23). The source record's Method gained a table of the four, and
  Cannon's design page was re-captured at `2587ffde` and verified. Not re-reviewed: after pass 4.

### Adversarial review 2026-12-20

- **Pass 1** (commit `2921f683`): 5 found, 3 confirmed, 3 fixed, 0 declined, 2 rejected.
  - R1 `design-sync.md` not updated: rejected for that pass. It was deferred until after the
    passes by design, and done after pass 3.
  - R2 design files not re-captured: rejected for the same reason, and done after pass 3.
  - R3 the plan and INDEX still said "icon": fixed.
  - R4 Escape does not return focus: fixed as an Implementation note, with no code change.
  - R5 a second mouse click closed the tip: fixed (the pointer kind is read on `pointerdown`).
- **Pass 2** (fixes `2921f683..e87fe56d`): 3 found, 3 confirmed, 3 fixed, 0 declined, 0 rejected.
  - R1 Phase 2 said "three keys": fixed.
  - R2 a Decision still said "icon": fixed.
  - R3 the badge count range was wrong: fixed.
- **Pass 3** (fixes `e87fe56d..b4f4df39`): 2 found, 2 confirmed, 2 fixed, 0 declined, 0 rejected.
  - R1 Phase 2 leaned on `check:chrome`: fixed with a direct key check.
  - R2 the badge range lacked its "no camper" caveat: fixed.
- **Pass 4** (`b4f4df39..56bb4552`, the pass-3 fixes and the design re-capture docs): 2 found,
  2 confirmed, 2 fixed, 0 declined, 0 rejected.
  - R1 the KB figures used 1,000 bytes, not 1,024: fixed.
  - R2 the key check did not require Arabic `_other`: fixed.
- **Fixed, not re-reviewed:** pass 4's two fixes (KB units in `design-sync.md` and this note;
  `_other` in the Phase 2 key check). **Open:** none.

### Phase 2 (2026-12-20, same window, at the user's "Proceed to phase 2")

- The four keys went into es, bn, ht, te, fr, fa, it, hi and ar. Each uses its catalog's existing
  word for "session" and its existing word for "tap" (es "tóquelo", fr "touchez-le", it "toccalo",
  hi "टैप करें", ar "اضغط"). Arabic has a tip for each plural form: singular الدورة, dual
  الدورتين, plural الدورات. Bangla, Haitian Creole, Telugu and Hindi use one sentence for both
  forms, since the list follows the noun.
- Checks: the plan's key check printed nothing, and `npm run build` passed with every gate.
  `audit:summerbuilder` passed 120 of 120 in es, hi and ar for Providence Day and again for
  Cannon. The tips were read with one, three, four and six sessions in es, hi, ar, fa, fr and bn,
  each list joined in its language's own way. es and hi were spot-checked at 390px (the legend,
  a tapped tip, a week-block tag).
- No design file is localized, so Phase 2 needed no re-capture.
- `npm run audit:rtlpunct` (full sweep, 140 pages): **0 findings** in fa and ar, so the 4 Phase 1 findings on the English legend are gone.
