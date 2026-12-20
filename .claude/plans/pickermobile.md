---
name: pickermobile
title: "Summer Schedule Builder: the camp picker stacks into row blocks at phone widths, so nothing needs a sideways scroll"
status: implemented
phases: 1
created: 2026-12-20
branch: feat/pickermobile
prs: [613]
---

# Summer Schedule Builder: a phone row-block view for the camp picker

## Goal

On a phone, the Summer Schedule Builder's camp picker (the list under "Pick camps") is a
five-column table held at 620px wide, so a parent must scroll sideways to reach When, Grades,
Price and the Add button. This plan stacks each camp into one **row block** at narrow widths:
the camp, then its facts, then its Add / Remove button, all inside the screen. The desktop
table is unchanged.

It worked when, at 320, 360 and 390px on Providence Day and Cannon, the picker has no sideways
scroll in any language and every camp's price, hours, grades or ages and button are visible
without a swipe.

The user asked for this on 2026-12-20, with a screenshot of the cut-off table, and asked that
the view be designed in the design project first.

## Context

- **The picker:** `SessionPicker` in
  [`src/components/SummerScheduleBuilder.tsx`](../../src/components/SummerScheduleBuilder.tsx)
  (~line 565). It renders `<div className="as-scroll su-sb-scroll">` holding
  `<table className="as-table as-catalog su-catalog">` with five columns: Camp (name, the `+N`
  also-offered badge, category tag, description), When (`.su-sb-when`: a days line, a `<br>`,
  an hours line), Grades or Ages (a bare `<td className="as-td">` holding `c.gradeLabel`, e.g.
  `2-7`), Price (`.as-td-fee`) and the action (`.su-sb-act`).
- **The action cell has four states:** `Add` (one `.su-sb-btn.is-primary` per offering);
  `Overlaps <camp>` (`.su-sb-clash`) plus `Add anyway`; `✓ Added` (`.su-sb-added`) plus
  `Remove`; and the text `Running since Session N` for a later week of a multi-week run. A
  camp with two start times in one session would draw two buttons (`Add 9am–12pm`,
  `Add 1–4pm`). **No live row does today** (measured: 0 of 194 at Providence Day, 0 of 219 at
  Cannon), but the code path exists, so the layout must let buttons wrap.
- **Why it scrolls:** `src/index.css` line ~6374, `.su-sb .su-catalog { min-width: 620px; }`.
  Measured on the dev server while planning (Playwright, `isMobile`):

  | Viewport | Picker box | Table | Sideways scroll |
  |---|---|---|---|
  | 320px | 248px | 620px | yes |
  | 390px | 315px | 620px | yes |
  | 600px | 508px | 620px | yes |
  | 680px | 582px | 620px | yes |
  | 720px | 620px | 620px | no |
  | 768px | 668px | 668px | no |
  | 960px (side rail back) | 642px | 642px | no |

  So the scroll starts **below 720px**, not at the usual 600px phone breakpoint.
- **The pattern to follow:** the NC admit-rate table in College Support already stacks into
  row blocks at phone width with CSS only. See `.cs-nc-ledger` in the
  `@media (max-width: 600px)` block of `src/index.css` (~line 5287) and its table in
  [`src/components/CollegeSupport.tsx`](../../src/components/CollegeSupport.tsx) (~line 255).
  Three things make it work, and this plan copies all three:
  - the `<thead>` is clipped out of sight (never `display: none`), so a screen reader still
    hears the column headers;
  - explicit ARIA roles on every table part (`role="table"`, `rowgroup`, `row`,
    `columnheader`, `cell`), because `display: block` on table parts strips table semantics
    in some browsers;
  - a cell that needs a visible label carries `data-label` from an **existing** chrome key,
    printed by `content: attr(data-label)`.
- **Other users of the classes:** `as-catalog su-catalog` is also on the Camp Catalog card's
  table (`src/components/SummerPrograms.tsx:324`) and `as-catalog` on After School's
  (`src/components/AfterSchool.tsx:684`). Every new rule here is scoped under `.su-sb`, so
  neither changes.
- **Proven while planning.** The stylesheet under *Starting CSS* below was injected into the
  running dev pages (no file was edited) on Providence Day, Cannon and the dev harness
  (`/__dev/summer-builder/?fixture=age&demo=1`, which has added rows and clash rows), at
  320 / 360 / 390px, in English, Arabic and Hindi. Result: the box and the table were the same
  width in every case (248 / 287 / 315px), with no element past the box edge. Row blocks were
  104–152px tall at 390px and 152–193px at 320px, against 56–76px for a table row.
- **The scroll window:** `.su-sb-scroll { max-height: 296px }` shows about five table rows.
  A row block is two to three times taller, so the same window would show two.
- **Browser audit:** `scripts/audit_summer_builder.mjs` (`npm run audit:summerbuilder`). It
  already opens a 390px touch context (~line 303) for the badge's tap test, and `--fixture`
  drives the dev harness.
- **Design project:** Claude artifact slug `61c27c59-5840-4642-8db0-3a225d662262`
  (<https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd>). `list_files` worked at planning time
  (version `1797788784-ac27`). The builder's pages are
  `project/Summer Schedule Builder Card.dc.html` (Providence Day),
  `project/Summer Schedule Builder Card - Cannon.dc.html`,
  `project/Summer Schedule Builder Card - Ages and Lunch Options.dc.html` (dev harness with
  picks) and `project/Summer Programs Section.dc.html`. Their capture commands are in
  [`.claude/docs/design-sync.md`](../docs/design-sync.md) under *Capture commands*. All are
  captured at a 1280px viewport. **A viewport media query never fires inside a desktop-width
  design page**, so a phone layout has to be drawn in a fixed-width frame with its rules
  applied directly. The Cannon page did the same for the printed plan with a
  `.ds-print-frame` block (plan `cannonschedulebuilder`).
- **Working tree at planning time:** clean, on `main` at `32c85cd0`.

## Decisions

- **CSS-first, same DOM.** No second mobile component and no JS width check. The table gets
  roles, two class names and one `data-label` attribute, and a media query restyles it.
  This keeps focus handling, the `data-fk` keys the audit presses and the badge tip untouched.
- **Breakpoint: `max-width: 720px`.** That is where the table stops fitting (see the table
  above). A 600px breakpoint would leave 601–719px with the sideways scroll.
- **Layout (the recommended one, "facts line"):** three parts per block.
  1. The camp cell, full width: name, `+N` badge, category tag, description, as today.
  2. One facts line: **price first, in the heading font**, then days and hours on one line
     (`Mon–Fri · 9am–12pm`), then `GRADES 2-7` or `AGES 5-8`.
  3. The action. It sits at the end of the facts line when it fits (a plain `Add` at 390px)
     and drops to its own line when it does not (a clash, or a narrow screen). On its own
     line the overlap warning sits at the start and the button at the end.
- **A second layout is drawn beside it for the user to choose from ("price by the button"):**
  days and hours, then grades, then a last line with the price at the start and the button at
  the end. It reads well on plain rows but crowds on a clash row at 320px. The user picks at
  the design stop; the last builder plan settled its badge the same way.
- **Labels reuse existing keys, so there is no new text.** Only the grades or ages cell needs
  a visible label, since `2-7` alone means nothing. It comes from `tables.grades` /
  `tables.ages`, the same keys the column header already uses. Price and hours explain
  themselves.
- **Bigger buttons on phones:** `.su-sb-btn` in a row block gets `min-height: 36px` and
  `padding: 7px 14px` (today about 26px tall), and never wraps its own text.
- **A taller scroll window on phones:** `.su-sb-scroll { max-height: 440px }` inside the media
  query, about three blocks at 390px. The inner scroll stays: 28 to 38 camps as blocks would
  add about 5,000px to the page.
- **The description is never clamped or hidden** to save height. A parent chooses a camp by it.
- **Single-phase.** The plan adds no user-facing text. It still **stops once, after the design
  step**, for the user's look.

## Approvals needed

- **None before `/implement` starts.** It is a direct UI request from the user. The build
  **stops after the design step** (step 2) until the user has chosen a layout.

## Out of scope

- The Camp Catalog card's table (`the-camp-catalog`), which also scrolls sideways below 900px
  (`.su-catalog { min-width: 560px }`), and After School's catalog. See Open questions.
- The By week and By month views, the estimate panel and the printed plan.
- Any change at 721px and wider.
- Any data, engine (`src/lib/summerSchedule.ts`) or chrome-string change.

## Steps

Single-phase: adds no user-facing text. One stop, after step 2.

1. **Branch from a clean `main`.** `git status --short`, then `git checkout main && git pull`
   and `git checkout -b feat/pickermobile`. If the tree is not clean, the edits are not this
   plan's: never stage them and never `git stash`; ask the user.

2. **Design first, then STOP for the user.**
   - `list_files` on artifact `61c27c59-5840-4642-8db0-3a225d662262`. If it fails, **stop and
     ask the user to reconnect the Claude artifacts connector.** Never design in another
     artifact or a scratch canvas.
   - Read the guide's design topic and the project's own `SKILL.md` and
     `artifact-type/reference/format.md` (`read_file`) before writing.
   - `read_file` with `paths` `project/Summer Schedule Builder Card.dc.html`,
     `project/Summer Schedule Builder Card - Ages and Lunch Options.dc.html` and
     `project/compat.json`. Take the picker's markup (rows, badge, tags) from the first two;
     never invent camps.
   - Create **`project/Summer Schedule Builder Card - Phone View.dc.html`**. It loads the same
     `app-css/app-N.css` files and fonts the other builder pages load, and draws the picker in
     fixed-width frames (`.ds-phone-frame`, 390px and 320px wide, with a caption under each).
     The row-block rules sit in the page's own `<style>`, scoped to `.ds-phone-frame` with
     **no media query**, since the page is viewed at desktop width.
   - Show these states, each in both layouts from Decisions, labelled **A · Facts line
     (recommended)** and **B · Price by the button**:
     - a plain row with `Add`;
     - a row with the `+N` badge and a long category tag that wraps
       (`Academic Enrichment; Games & Hobbies; Service`);
     - the longest live name, `Exploradores: Cultural Competence Through Spanish Immersion`;
     - an added row (`✓ Added` · `Remove`, tinted);
     - a clash row (`Overlaps Junior Robotics Lab` · `Add anyway`);
     - a `Running since Session 2` row;
     - one ages row (`AGES 5-8`) and one grades row (`GRADES 2-7`);
     - a two-time row (`Add 9am–12pm` · `Add 1–4pm`), marked "not in any school's data today".
   - Under the frames, one line of plain text: the phone view applies below 720px, and the
     desktop table is unchanged.
   - Add the page to `project/compat.json` → `pages`, keeping `report` exactly as read.
     Publish with `publish_files` (`mode: "patch"`, `base_version` = the `list_files`
     version), then `read_file` the page back and run `npm run design:verify` per
     `.claude/docs/design-sync.md`.
   - Give the user the page link (the artifact URL +
     `#page-Summer-Schedule-Builder-Card---Phone-View`) and **wait for their choice before
     step 3.** Fold what they ask for into the page and into Decisions.

3. **Markup** in `SessionPicker` (`src/components/SummerScheduleBuilder.tsx`). No logic
   changes.
   - Add the roles the NC ledger uses: `role="table"` on the `<table>`, `role="rowgroup"` on
     `<thead>` and `<tbody>`, `role="row"` on each `<tr>`, `role="columnheader"` on each
     `<th>`, `role="cell"` on each `<td>`.
   - Camp cell: `className="as-td su-sb-camp"`.
   - Grades cell: `className="as-td su-sb-grades"` and
     `data-label={t(byAge ? 'tables.ages' : 'tables.grades')}`.
   - Leave `.su-sb-when`, `.as-td-fee` and `.su-sb-act` as they are.
   - Add a comment above the table like the one in `CollegeSupport.tsx`: below 720px this
     table stacks into one block per camp, CSS only, and the roles keep it a table for a
     screen reader.

4. **CSS** in `src/index.css`, in a new `@media (max-width: 720px)` block placed just before
   the builder's existing `@media (max-width: 560px)` block (~line 6482). Start from
   *Starting CSS* below, then change it to the layout the user chose in step 2. Keep every
   selector under `.su-sb`. Use logical properties only (`text-align: start`,
   `margin-inline-start`), since the card ships in fa and ar. Also add the label's selector
   to the non-Latin `letter-spacing: 0` list (see the note under *Starting CSS*).

5. **Extend `audit:summerbuilder`** (`scripts/audit_summer_builder.mjs`).
   - In the existing 390px touch context, before the tap checks, assert that
     `.su-sb-scroll`'s `scrollWidth` is at most `clientWidth + 1`; that every
     `.su-sb-btn` and `.as-td-fee` in the picker lies inside the box's left and right edges;
     that the `<thead>` is still in the DOM but at most 1px tall; and that the first
     `.su-sb-grades` cell's `::before` content (`getComputedStyle(el, '::before').content`)
     equals that language's `tables.grades` or `tables.ages` string.
   - Resize the same page to 320px (`setViewportSize`) and repeat the first two assertions.
   - Open one more context at 1280px and assert the first picker row is still a table row
     (`getComputedStyle(tr).display === 'table-row'`), so the desktop table cannot regress.
   - In the `--fixture` run, load `?fixture=age&demo=1` at 320px and repeat the no-scroll and
     inside-the-box assertions, since that state has added rows and clash rows.

6. **Docs.**
   - `CLAUDE.md`, the *Summer Schedule Builder card* paragraph: add one sentence. Below 720px
     the picker stacks into one block per camp (CSS only, plan `pickermobile`), so it needs no
     sideways scroll.
   - `.claude/docs/design-sync.md`: add the Phone View page to the file table and the Index,
     note how it is kept (step 7), and update each re-captured file's row and `--sha`.

7. **Re-capture the design project** (per `.claude/docs/design-sync.md`; `npm run build &&
   npx vite preview` for the school captures, `npm run dev` for the harness).
   - `npm run design:capture -- --css --out <dir>`: the `app-css/app-N.css` files now carry
     the row-block rules. Publish the ones that changed.
   - Re-capture `Summer Schedule Builder Card`, `Summer Schedule Builder Card - Cannon` (with
     its `--cap 49152`) and `Summer Schedule Builder Card - Ages and Lunch Options` with their
     existing commands and this branch's commit as `--sha`. They gain the roles and
     `data-label`. Publish `Summer Programs Section` only if its capture differs by more than
     the commit and date line.
   - **Bring the Phone View page to as-built.** Replace its picker rows with the rows from
     the fresh captures (Providence Day Session 1 for the plain states, the Ages page for the
     added and clash states). Replace its `<style>` with the shipped rules copied from
     `src/index.css`, with the media query removed and `.ds-phone-frame` put in front of each
     selector. Keep only the layout that shipped, and drop the option labels. Say on the page
     that it is assembled from the built card, because a design page viewed at desktop width
     cannot trigger a phone rule.
   - `list_files` → `publish_files` (`mode: "patch"`) → `read_file` → `design:verify`. Every
     file must print ✓. Re-run this step after any review pass that changes the card.

8. **Build, commit, PR.** Run Verification. Stage explicit paths only (never `git add -A`).
   Open the PR with `--body-file`, with the design page links in the body. `/implement` runs
   its adversarial review here, then merges and updates the INDEX row. **Never deploy.**

### Starting CSS

Tested on the dev pages while planning, with `nth-child` in place of the new class names and
a typed label in place of `attr(data-label)`. It is layout A.

```css
@media (max-width: 720px) {
  /* The picker stacks: one block per camp, so price, hours, grades and the Add
     button are never off-screen behind a 620px table (plan pickermobile). Same
     DOM; the roles on the table keep its semantics. */
  .su-sb .su-catalog { min-width: 0; display: block; }
  .su-sb .su-catalog thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .su-sb .su-catalog tbody { display: block; }
  .su-sb .su-catalog tbody tr { display: flex; flex-wrap: wrap; align-items: center; column-gap: 10px; row-gap: 5px; padding: 10px 10px 11px; border-bottom: 1px solid var(--border); }
  .su-sb .su-catalog tbody tr:last-child { border-bottom: none; }
  .su-sb .su-catalog .as-td { display: block; padding: 0; border-bottom: none; }
  /* The tint moves from the cells to the block. */
  .su-sb .su-catalog tbody tr.is-selected { background: color-mix(in oklab, var(--accent) 10%, transparent); }
  .su-sb .su-catalog tbody tr.is-selected .as-td,
  .su-sb .su-catalog tbody tr:hover .as-td { background: none; }
  /* 1. the camp */
  .su-sb .su-catalog .su-sb-camp { flex: 1 1 100%; min-width: 0; }
  /* 2. the facts line: price, days and hours, grades or ages */
  .su-sb .su-catalog .as-td-fee { order: 1; flex: none; text-align: start; font-family: var(--heading); font-weight: 600; font-size: 16px; }
  .su-sb .su-catalog .su-sb-when { order: 2; flex: none; white-space: normal; }
  .su-sb .su-catalog .su-sb-when br { display: none; }
  .su-sb .su-catalog .su-sb-when span + br + span::before { content: ' · '; }
  .su-sb .su-catalog .su-sb-grades { order: 3; flex: none; font-size: 12px; }
  .su-sb .su-catalog .su-sb-grades[data-label]::before { content: attr(data-label); margin-inline-end: 5px; color: var(--muted); font-family: var(--heading); font-weight: 600; font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase; }
  /* 3. add / remove: on the facts line when it fits, else on its own line */
  .su-sb .su-catalog td.su-sb-act { order: 4; flex: 1 1 auto; margin-inline-start: auto; display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 6px 8px; white-space: normal; }
  .su-sb .su-catalog .su-sb-act-one { flex: 1 1 auto; justify-content: flex-end; gap: 8px; }
  .su-sb .su-catalog .su-sb-act-one + .su-sb-act-one,
  .su-sb .su-catalog .su-sb-act .su-sb-added + .su-sb-btn { margin-inline-start: 0; }
  .su-sb .su-catalog .su-sb-btn { padding: 7px 14px; min-height: 36px; white-space: nowrap; }
  .su-sb .su-catalog .su-sb-clash { max-width: none; margin-inline-end: auto; text-align: start; }
  .su-sb-scroll { max-height: 440px; }
}
```

Two things to do when adapting it. The label is tracked uppercase, and tracking cuts the
headstroke of Devanagari and Bangla letters. `src/index.css` switches tracking off for
bn, te, fa, hi and ar in one long selector list near line 6970 (the rule that ends in
`letter-spacing: 0`): **add `.su-sb-grades[data-label]::before` to that list**, in the same
`:root:is([lang='bn'], …)` form. And layout B needs a grid, not this flex row: `grid-template-columns:
auto minmax(0, 1fr)`, the camp, when and grades cells at `grid-column: 1 / -1`, the price in
column 1 and the action in column 2.

## Files touched

| File | Change |
|---|---|
| `src/components/SummerScheduleBuilder.tsx` | edit: roles on the picker table, `su-sb-camp` and `su-sb-grades` classes, `data-label` on the grades cell |
| `src/index.css` | edit: one new `@media (max-width: 720px)` block for the picker |
| `scripts/audit_summer_builder.mjs` | edit: phone-width no-scroll, label and desktop-table assertions |
| `CLAUDE.md` | edit: one sentence in the Summer Schedule Builder paragraph |
| `.claude/docs/design-sync.md` | edit: the new page, re-capture rows and `--sha` values |
| `.claude/plans/pickermobile.md`, `.claude/plans/INDEX.md` | edit: status, PR, Implementation notes |
| Design project: `Summer Schedule Builder Card - Phone View.dc.html` (new), `compat.json`, the three builder card pages, `app-css/app-N.css` | designed, then re-captured |

## Verification

- [ ] `npx tsc -b`: clean (trust `tsc -b`, not `--noEmit`).
- [ ] `npm run test:summerbuilder`: passes, untouched.
- [ ] `npm run build`: succeeds, every chained check green.
- [ ] With `npm run build && npx vite preview`, logged to files (never piped through `tail`):
      `npm run audit:summerbuilder -- --lang en,es,hi,ar > <scratchpad>/ssb-pd.log` and
      `npm run audit:summerbuilder -- --school cannon --lang en,es,hi,ar > <scratchpad>/ssb-cannon.log`.
      Every assertion passes, the new ones included.
- [ ] With `npm run dev`: `npm run audit:summerbuilder -- --fixture --lang en,ar`. Passes.
- [ ] `npm run audit:mobile > <scratchpad>/mobile.log`. A CSS and component change widens it
      to the full sweep by itself, so check the scope header. No broken finding, and the
      Schedule Builder picker (`.su-sb-scroll`) is gone from the SIDEWAYS SCROLL list for
      Providence Day and Cannon.
- [ ] `npm run audit:rtlpunct`: no misplaced mark in fa or ar in the picker.
- [ ] **Negative test.** Temporarily restore `min-width: 620px` inside the new media query,
      run the 390px audit, and confirm it fails on the no-scroll assertion by name. Then
      remove the line and confirm `git diff src/index.css` shows only the intended block.
- [ ] **Browser look** (headless Playwright or Claude in Chrome) at 320, 390, 600 and 719px
      on Providence Day and Cannon, in en, es, hi and ar, light and dark:
      - no sideways scroll in the picker, and the page itself is still viewport width;
      - an added row is tinted across the whole block;
      - a clash row shows the warning and the `Add anyway` button without either being cut;
      - the `+N` badge's tip still opens on a tap and is not clipped by the scroll box;
      - after `Add`, focus lands on `Remove` in the same block, and after `Remove`, on `Add`;
      - at 721px and 1280px the picker is the five-column table, pixel for pixel as before.
- [ ] Design project: every published file ✓ in `design:verify`; the page links are in the PR
      body.

## Risks

| Risk | Mitigation |
|---|---|
| `display: block` or `flex` on table parts drops table semantics in Safari and VoiceOver | The explicit roles in step 3, as the NC ledger does; the `<thead>` is clipped, never `display: none` |
| The rules leak into the Camp Catalog or After School tables, which share `as-catalog` | Every selector starts with `.su-sb`; the audit's 1280px check and the browser look at the Catalog card |
| A long translated button (`Add anyway` in hi, ar) pushes past the box at 320px | The action is a wrapping flex row and takes its own line; the audit checks every button's edges in en, es, hi and ar |
| The Phone View design page drifts from the app, since it is not a plain capture | Step 7 rebuilds it from the fresh captures and the shipped CSS, and `design-sync.md` records how |
| Taller blocks make the list feel long | The scroll window grows to 440px; the grade or age chips and the category filters already cut the list |

## Open questions

- **Should the Camp Catalog card get the same phone view?** Its table is held at 560px below
  900px, so it scrolls sideways on a phone too. **Default:** no, this plan covers the picker
  only. It would be a small follow-up plan reusing these rules.
- **Layout A or B?** **Default:** A (facts line), unless the user picks B at the design stop.

## Implementation notes

**Design (step 2).** The Phone View page was drawn with both layouts at 390px and 320px from real
rows, verified, and the user chose **A · Facts line** (2026-12-20). Drawing it found one gap in
*Starting CSS*: a long category tag (`Academic Enrichment; Games & Hobbies; STEM`) is
`white-space: nowrap`, so at 320px it ran 24–34px past the camp cell and the picker scrolled
sideways again. The shipped block adds `.su-sb .su-catalog .su-cat-tag { white-space: normal;
overflow-wrap: anywhere; }`, the rule the By week blocks already use. Review pass 1 added two
more declarations (see *Adversarial review* below): `text-align: start` on the block's cells,
so a right-to-left block lines up on its right edge (the shared `.as-catalog .as-td` rule says
`left`), and `unicode-bidi: isolate` on the grades or ages label, so the Arabic label cannot
reverse a bare range after it. The CSS is otherwise *Starting CSS* as written. The same pass
made the audit's header check stricter than step 5 states: the `<thead>` must be rendered
(never `display: none`) and more than 0 and at most 1px tall.

**Deviations.**
- The non-Latin tracking list got the full selector
  `.su-sb .su-catalog .su-sb-grades[data-label]::before` rather than the short one, so it
  out-ranks the phone rule by specificity instead of relying on source order.
- The audit's phone checks open their **own** 390px touch context rather than running inside
  the badge tap test's, because that context opens only when a session has a `+N` badge, and a
  school without one would have skipped the phone checks silently. They also assert the page
  itself is no wider than the screen.
- The design captures drop the table's `role` attributes (the capture keeps only attributes the
  CSS selects on); the app ships them. Recorded in `design-sync.md`.
- Step 6 also refreshed the project's own `As Built - Index.md`, which mirrors the Index.

**Your request mid-build (2026-12-20):** update the `/summer-schedule-builder` skill if the
feature affects it. It did: step 7 now says `audit:summerbuilder` checks the phone view and that
a failure there is a CSS fix, never a shortened name. `SKILLS.md` (updated line) and the Skills
Guide artifact (job line) were updated in the same PR.

**Verification (Phase 1).** `npx tsc -b` clean; `test:summerbuilder` 41/41; `npm run build`
green; `audit:summerbuilder` passes for Providence Day and Cannon in en, es, hi, ar and for the
fixture (`--fixture`, en and ar, picked state at 320px); `audit:mobile` (full sweep, CSS change)
no broken card and no page overflow, the builder picker gone from the SIDEWAYS SCROLL list;
`audit:rtlpunct` (full sweep) clean in fa and ar. Negative test: with `min-width: 620px`
restored inside the media block, the 390px and 320px audit failed by name
(`the picker has no sideways scroll (620/315)`, `(620/248)`) and nothing else failed. Browser
look: 320 / 390 / 719 / 721px in light and dark, en, hi and ar; focus moves Add → Remove → Add
in the same block at 320 and 390px; the added block is tinted whole; the badge tap test passes
at 390px.

### Adversarial review 2026-12-20

Four passes; the developer picked every confirmed finding to fix. No finding was must-fix.

| Pass | Reviewed | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|--:|--:|--:|--:|--:|
| 1 | `main...12edebc7`, with page dumps | 6 | 6 | 0 | 6 | 0 |
| 2 | `12edebc7..9ca02c6e` (pass-1 fixes) | 4 | 4 | 0 | 4 | 0 |
| 3 | `9ca02c6e..d4a48653` (pass-2 fixes) | 2 | 2 | 0 | 2 | 0 |
| 4 | `d4a48653..6793e52e` (pass-3 fixes) | 1 | 1 | 0 | 1 | 0 |

- **1.1 (R1)** should-fix, fixed: the Summer Programs Section's file-table row in `design-sync.md` lacked its `4b75c8ca` re-capture note.
- **1.2 (R2)** should-fix, fixed: in fa and ar the camp cell kept the shared `.as-catalog .as-td { text-align: left }`, so the camp text sat flush left above a right-to-left facts line; `text-align: start` on the block's cells.
- **1.3 (R3)** minor, fixed: the audit's header check also passed a `display: none` header (0px); it now requires a rendered header above 0 and at most 1px.
- **1.4 (R4)** minor, fixed: in Arabic the column label reversed a bare range after it (the dev fixture's; shipped schools' ranges arrive isolated); `unicode-bidi: isolate` on the label.
- **1.5 (R5)** minor, fixed: the Phone View note in `design-sync.md` split Cannon's command from its `--cap` note, and overstated which commands lack `--headless`.
- **1.6 (R6)** minor, fixed: the first Decision said four `data-label` attributes; there is one.
- **2.1 (R1)** should-fix, fixed: these notes said the CSS was otherwise *Starting CSS* as written, after pass 1 had added two declarations.
- **2.2 (R2)** minor, fixed: the audit's header comment described the old header check.
- **2.3 (R3)** minor, fixed: the `--headless` note named two commands; 38 of 40 lack it.
- **2.4 (R4)** minor, fixed: the Phone View row's size was changed in place instead of appending the `4f8296e7` re-assembly.
- **3.1 (R1)** minor, fixed: the `--headless` note then overclaimed that every command without it opens Chrome (`--css`, `--fonts`, `--localize` open none).
- **3.2 (R2)** minor, fixed: the audit comment put the header and label checks at 320px too; they run at 390px only.
- **4.1 (R1)** minor, fixed, **not re-reviewed** (no fifth pass): the skill's step 7 put the label check at 320px too.

After pass 1 the app was rebuilt, the three `audit:summerbuilder` runs passed again, the Arabic
alignment, the fixture's ranges and a `display: none` header were checked directly, and the
design project's `app-css/app-3.css` and Phone View page were re-written and verified.
Open: none.

