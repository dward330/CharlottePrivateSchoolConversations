---
name: wizardexplore
title: Start Here wizard — make it plain that a parent can open each school
status: implemented
phases: 2
created: 2027-01-01
branch: feat/wizardexplore
prs: [696]
---

# Start Here wizard — make it plain that a parent can open each school

## Goal

Opening a school's page is the main thing a parent should do on the wizard's results, and nothing at rest says they
can. After this change every school on a list has an underlined name and a visible "Explore this school →", and a click
or tap anywhere on the row opens the school. It works when a parent on a phone, with no hover, can see where to go.

## Context

Read *Start Here wizard* in `CLAUDE.md` first. The last wizard plan is [`wizardreview`](wizardreview.md).

- **The row** is `src/components/start/SchoolRow.tsx`: place number, badge, `.wz-res-main` (the name link, facts), then
  `.wz-fit` when the row has a fit. The name, `a.wz-res-name`, is the only link.
- **The name does not look like a link.** In `src/index.css` (`.wz-res-name`, ~line 7700) its underline is
  `transparent` until hover.
- **Weaker links look stronger.** The left-out lists (`.wz-out a`) are underlined at rest, and `.wz-compare` is a
  bordered button with an arrow.
- **A row can have no fit** (`fit` is optional), for example when the parent rated no topic, so the new line cannot live
  inside `.wz-fit`.
- **Arrows.** In the wizard, `<Icon name="arrow" />` (→, class `wz-flip`, mirrored in fa and ar) means "go on, inside
  this site": Start, Next, See my results, Compare. ↗ mostly marks a link that leaves the site (sources, news, reviews,
  colleges). Two school lists, High School Placement and the Wells Fargo Cup table, also use it for our own pages.

## Decisions

**Approved by the user on 2027-01-01. Do not ask again.** All three: the visible link line, the name underlined at
rest, and the whole row clickable.

**Made while planning.**

- **One real link per row.** The name stays the link, and its `::after` covers the row. "Explore this school" is a
  `<span aria-hidden="true">`, so a keyboard or screen-reader user meets each school once, by name. Cmd-click and
  "open in new tab" work anywhere on the row, which a click handler on the row would break.
- **The cost is that text in a row cannot be selected with the mouse.** Accepted.
- **Text with an arrow, not a filled button.** Five or more filled buttons would compete with Compare.
- **The arrow is →, not ↗** (the user asked, then approved the drawn design with →, 2027-01-01).
- **No "click a school's name" instruction** above the list. The closing note keeps its last sentence.
- The left-out and "not on this list" rows do not change: their names are already underlined.
- No NEW flag. This is not a school, area, card or Compare cell.

## Approvals needed

None. The deploy is a separate decision, and the user's.

## Out of scope

- Ranking, facts, the Compare button, the question screens, and links on any other page.

## Steps

### Phase 1 — English

1. **The design is already drawn** (2027-01-01, version `1798815924-af6f`, both files verified). In the design project
   (artifact slug `61c27c59-5840-4642-8db0-3a225d662262`), read `project/Start Here Wizard.dc.html` and
   `project/Start Here Wizard - Results on a Phone.dc.html`. Each says DRAFT in its top band, and the new CSS is the
   block marked `Draft, plan wizardexplore` in its `<style>`. Build to it. If `list_files` fails, stop and ask the user
   to reconnect the Claude artifacts connector.

2. **Add the string** to `src/locales/en.json`: `wizard.results.explore` = "Explore this school".

3. **Change the row** in `src/components/start/SchoolRow.tsx`. Wrap the end of the row in `<div className="wz-res-side">`,
   always rendered. It holds the existing `.wz-fit` (when there is a fit), then
   `<span className="wz-res-go" aria-hidden="true">{w('results.explore')}<Icon name="arrow" /></span>`.
   Import `Icon` from where `ResultsView.tsx` does. Say in a comment why the span is hidden from screen readers.

4. **Style it** in `src/index.css`, beside the other `.wz-res` rules, from the design's CSS:
   - `.wz-res`: `position: relative` and a border-color transition. On hover the border, the name and the line take
     `var(--ci)`, and the line is underlined.
   - `.wz-res-name`: underlined at rest, 1px, `currentColor`. `.wz-res-name::after` covers the row
     (`position: absolute; inset: 0`).
   - **Focus:** the ring goes around the row. Draw it on `.wz-res-name:focus-visible::after` with the shared
     `2px solid var(--text)`, and take `.wz-res-name` out of the shared focus list (~line 7228). The draft used `:has()`
     for this; the `::after` form looks the same and works in older browsers.
   - `.wz-res-side`: a column, 150 to 190px wide, as tall as the row, with the line at its bottom.
   - New `@media (width <= 760px)` block: `.wz-res-side` becomes a full-width row under a hairline that can wrap, with
     the match at the start and the line at the end. On a narrower phone the line wraps under the meter. `.wz-fit`
     loses its `min-width` there: with it, the line misses fitting at 390px by 2px.
   - The divider is a real `border-top`. Use reading-direction properties only (`check:sides`).

5. **Extend the page-view audit.** In `scripts/audit_page_views.mjs`, in "open a school, then Back to the results",
   click the first row's "Explore this school" text by position (`page.mouse.click` at the centre of `.wz-res-go`),
   not the name. This proves that the whole row opens the school and logs one view.

6. **Update the docs.** In the *Start Here wizard* section of `CLAUDE.md`, add: a school row is one link, the name,
   stretched over the row, and "Explore this school" is its visible cue, hidden from screen readers. Anything clickable
   added to a row later needs its own stacking above that link. No skill changes, so `SKILLS.md` and the Skills Guide
   stay as they are.

7. **Re-capture the design files** from the built app, per `.claude/docs/design-sync.md` (`design:capture` →
   `publish_files` → `design:verify`): `Start Here Wizard`, `- All Schools Shown`, `- Top-Ranked Colleges`,
   `- NC Public Universities`, `- Topic With No List`, the changed `app-css/` chunks and `As Built - Index.md`.
   `- Results on a Phone` is **assembled, not captured**: follow its note in *Capture commands*, and add the new
   760px rules to the ones copied into it. This replaces both drafts. Add a log row.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Show the results at desktop, 700px and
390px, in light and dark, with one row hovered. Nothing below runs until the user confirms the wording.

### Phase 2 — Every other locale

Interface text only: no overlay work.

1. **Translate `wizard.results.explore`** in every catalog in `TRANSLATED` (`src/lib/i18n.ts`) except `en`: es, bn, ht,
   te, fr, fa, it, hi, ar. Match the form of address and the word for "school" that the catalog's own
   `wizard.results.fine` uses in its last sentence ("Open a school to read all of our research on it"). Keep it short.
2. **Check the fit.** In each language, at 320, 390, 700 and 1200px: the line may wrap under the meter, but must not
   be cut off or squeeze the facts column.
3. **Right to left.** In fa and ar the line sits at the left end of the row and its arrow points left.
4. **Re-capture** only if this phase changed a component or the CSS.

## Files touched

| File | Change |
|---|---|
| `src/components/start/SchoolRow.tsx` | `.wz-res-side` wrapper and the "Explore this school" line |
| `src/index.css` | underline at rest, stretched link, hover, focus ring, `.wz-res-side`, `.wz-res-go` |
| `src/locales/*.json` | one new key (`en` in Phase 1, nine others in Phase 2) |
| `scripts/audit_page_views.mjs` | opens the school from the row, not the name |
| `CLAUDE.md`, `.claude/docs/design-sync.md` | docs |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean (not `tsc --noEmit`)
- [ ] `npm run build` — succeeds, `check:sides` and `check:wizard` included
- [ ] With `npx vite preview` running: `npm run audit:mobile -- --site-only` and `npm run audit:pageviews` (headed
      Chrome: warn the user first). Log each to a file; never pipe one through `tail`.
- [ ] In a real browser:
  - [ ] A click on the badge, a fact and the empty space in a row each opens that school
  - [ ] Cmd-click on a row opens a new tab, and Back from a school returns to the same list
  - [ ] Keyboard: one Tab stop per school, with the ring around the whole row
  - [ ] "Show N more schools" still moves focus to the sixth school
  - [ ] Results with no topic rated (no fit meter) still show the line, at desktop and phone width
  - [ ] Show more, the tabs and Compare still take their own clicks
- [ ] `design:verify` prints ✓ for every captured file

### Phase 2 — Locales

- [ ] `npm run build`, and a direct comparison showing that all ten catalogs have the key (`check:chrome` cannot see it)
- [ ] `audit:mobile` with one `--lang` flag per language, and `audit:rtlpunct`, each with `-- --site-only`
- [ ] The results in Spanish, Hindi, Farsi and Arabic in a real browser

## Open questions

- → or ↗ on the line? — **Settled 2027-01-01: →.** The user approved the drawn design with that arrow.

## Implementation notes

### Phase 1, 2027-01-01

- Built in the planning window, at the user's word, not in a new one.
- Step 7 (the re-capture) runs after the review passes, so the design files show the reviewed page.
- The design was re-captured at `3c305857` (version 1798817555-f91d, 9 files verified). Phase 2 changes no component or
  CSS, so it needs no new capture unless a translation forces one.
- **For Phase 2:** the line already has the letter spacing and line height of bn, te, fa, hi and ar. No translated text
  has been seen in it yet, so check how each one wraps. In fa and ar, also click the arrow itself.

### Adversarial review 2027-01-01

**Pass 1** (commit `3b99d70b`): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.

1. must-fix: in fa and ar a click on the arrow did nothing, because its mirroring transform lifts it above the row's
   link. **Fixed**: `pointer-events: none` on `.wz-res-go`.
2. should-fix: the line kept Latin letter spacing and a tight line height in bn, te, fa, hi and ar. **Fixed**: added to
   the three per-script lists in `src/index.css`.

**Pass 2** (the pass-1 fixes, `3b99d70b..3c305857`): 0 found, in Chrome, Firefox and WebKit. Passes 3 and 4 were skipped
under their rule: nothing was fixed or changed after pass 2. Nothing is open, and nothing was fixed without a re-review.

### Phase 2, 2027-01-01

`wizard.results.explore` is translated in the nine other catalogs. No component or CSS changed, so nothing was
re-captured.

- bn, te, fa, hi and ar say "learn about" or "get to know" this school, not "explore": for one school, their word for
  "explore" can read as a physical visit or a search.
- Checked in all nine languages at six widths from 320 to 1200px: nothing is cut off, and a click on the arrow opens the
  school. Telugu takes two lines beside the facts. At 390px the line sits beside the match in ht and fa, and under it
  in the other seven.
- No speaker of these languages has reviewed the new string.
