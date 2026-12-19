---
name: newflags
title: "New" flags on new research areas, cards, schools and Compare sections, expiring 30 days after they ship
status: implemented
phases: 2
created: 2026-12-19
branch: feat/newflags
prs: [598]
---

# "New" flags that expire on their own

## Goal

A returning parent can see what was added recently. Four places get a NEW flag: a new
research area on a school page (header chip and side contents list), a new card inside a
research area, a new school card on the home page, and a new cell in the home page's "What
you can compare" grid. Each flag shows for 30 days after the item shipped and then
disappears in the visitor's browser, with no redeploy. It works when one shared date
registry drives all four places, the flags match the approved design in light and dark, at
phone width and in RTL, and they are gone on day 31.

## Design source

**Approved design (the UX approval, user 2026-12-19):** the design project artifact
*Charlotte School Compare Website Design* (slug `61c27c59-5840-4642-8db0-3a225d662262`),
file `project/New Research Area Flag Options.dc.html`, read during planning at artifact
version `1797680638-2d42`. Four sections, each with a light and a dark panel:
`#final` (area: header chips + side contents), `#new-card`, `#new-school`, `#new-compare`.
Recreate it with the app's components, tokens and i18n. **The flagged items on that page
are stand-ins** (The Faculty, Davidson Day School, After School); School at a Glance is
the one real example. What is actually new comes from the registry below, never from the
page.

Flag classes on the page, and the CSS each needs (from the page, with the app-side changes
listed under *Decisions*):

| Class | Spec |
|---|---|
| `.nf-tab` | absolute; top -8px; left 8px; `var(--heading)` 600; 9.5px; letter-spacing .1em; uppercase; line-height 1; padding 2px 5px; fill + on-fill colors |
| `.nf-tab.nf-tab-card` | top -9px; left 19px; 11px; padding 3px 7px |
| `.nf-tab.nf-tab-cell` | top 0; left = the cell's own padding; 11px; padding 3px 7px |
| `.nf-tag` | heading 600; 10.5px; letter-spacing .08em; uppercase; line-height 1.35; padding 1px 5px; flex none; in `.dossier-nav`, margin-left auto |
| `.chip.nf-tabbed` | border-color line; color `var(--text)` (chip is position relative) |
| `.note-card.nf-tabbed`, `.school-card.nf-tabbed`, `.school-card.nf-tabbed:hover` | border-color line |
| `.topic-cell.nf-tabbed` | outline 1px solid line, offset -1px; `:focus-visible` keeps outline 2px solid `var(--accent)`, offset -2px |
| `.school-header-topics` | padding-top 7px (page applies it via `.oC`) |

### `--nf-*` → `src/index.css` token mapping

Every value on the page equals an existing token exactly:

| Design var | Light | Dark | App token |
|---|---|---|---|
| `--nf-solid` (fill) | `#2c455d` | `#c9d9e9` | `--accent-800` |
| `--nf-on-solid` (text on fill) | `#ffffff` | `#161819` | light `#fff` (the same literal `--depth-v-fg` uses); dark `#161819` = dark `--bg` |
| `--nf-line` (border/outline) | `#416180` | `#b9cee2` | `--accent-700` |
| `--nf-ink` | `#2c455d` | `#c9d9e9` | `--accent-800` (declared on the page, used by no flag) |
| `--nf-tint` | `#d6ebff` | `#33475b` | `--accent-200` (declared, unused) |
| `--nf-tint-ink` | `#1d2d3d` | `#dce7f2` | `--accent-900` (declared, unused) |
| `--accent` (focus ring) | `#5980a6` | `#7fa3c7` | `--accent` |

## Context

**Where each place renders today** (all confirmed by reading the code on `main` at
`a5d43e75`):

- **Header chip row** — `src/pages/SchoolDetail.tsx` ~1888–1937, `.school-header-topics`.
  Two branches render area chips: the School at a Glance chip (`glanceTopic`, ~1899) and
  the `researchTopics.map` chips (~1923). Welcome Video and Latest News are not areas.
- **Side contents list** — same file ~1946–2028, `aside.dossier-nav`. Again two branches:
  the Glance link (`.dossier-nav-welcome`, ~1964) and `researchTopics.map` (~1995). The
  research links carry a DEV-only `.count` span; `.dossier-nav a` is
  `justify-content: space-between`, `.dossier-nav-welcome` overrides to flex-start.
- **Note cards** — fourteen `<details className="note-card …">` render sites in
  `SchoolDetail.tsx`, every one already carrying `data-card="<area slug>:<card key>"`:
  prose cards (~1100, `${t.slug}:${g.metric.key}`), course-offerings divisions (~1368,
  `course-offerings:${linkName(titleEn)}`), and the structured areas sports, the-arts,
  college-support, high-school-placement, after-school, summer-programs, admissions,
  international-travel, learning-support, faith-spiritual-life, school-at-a-glance,
  student-clubs (~1398–1818). `.note-card` is already `position: relative`.
- **School cards** — `src/pages/Home.tsx` ~105–140, `a.school-card` (already
  `position: relative`; sets its own `--brand`).
- **Compare cells** — `Home.tsx` ~146–162, `a.topic-cell` inside
  `.topic-grid.hairline-grid` (`overflow: hidden`), built from `comparableTopics`
  (`src/lib/manifest.ts:160`: topics not in `COMPARE_DEFERRED_TOPICS` that a high school
  holds). `.topic-cell` has no `position` today; its padding is
  `clamp(16px, 2.5vw, 22px)`.

**Where the content itself is defined** — scattered, which is why the date cannot live
"with" it (see *Decisions*): schools and the school × area grid come from the generated
`src/data/schools.json` (rewritten by the ingest pipeline, never hand-edited); cards come
from twelve per-area registries (`SPORTS_CARDS`, `SCHOOL_GLANCE_CARDS`, …) plus one data
file per school per area, or from ingested prose subtopics; Compare cells are derived from
the manifest minus `COMPARE_DEFERRED_TOPICS`.

**Build and caching.** `src/main.tsx` uses `createRoot` (not `hydrateRoot`), so the client
re-renders over the pre-rendered markup with no hydration-mismatch risk.
`scripts/prerender.mjs` snapshots every route in headless Chromium at build time, and
GitHub Pages serves those files; for an English reader the snapshot paints first and React
replaces it ~20–60 ms later (non-English readers see nothing until React paints, via
`html[data-i18n-pending]` in `index.html`). `scripts/design_capture.mjs` also drives the
built app in Playwright (`newPage()` ~304 already uses `ctx.addInitScript`).

**Traps found while planning:**

- `.ls-section` (`src/index.css` ~7762) re-points `--accent`, `--accent-700` and
  `--accent-900` to the school's color inside Learning Support, Faith & Spiritual Life
  and School at a Glance sections. A card flag that used `var(--accent-700)` directly
  would draw a school-colored border in exactly the sections most likely to be new.
- Non-Latin locales (`bn`, `te`, `fa`, `hi`, `ar`) zero out the Latin uppercase tracking
  through one selector list (`src/index.css` ~6609 onward, the "43 caps-tracking rules"):
  letter-spacing cuts Bangla/Devanagari headstrokes and stretches Arabic-script
  connectors. Both flag classes use letter-spacing, so they must join that list.
- `.school-header-topics` has a long CLS comment (~795–828, plan `ccwrap`): its column
  gap is tuned so Charlotte Catholic's chip row cannot flip between one and two lines
  when the webfont swaps. Do not touch the column gap.

## Decisions

- **One registry, `src/data/newContent.ts`, not a date on each content definition.** The
  area grid is regenerated by ingest (a date in `schools.json` would be wiped on the next
  ingest), cards live in a dozen registries and ~150 per-school files, and a "new area for
  this school" has no definition file of its own. One hand-kept list, keyed by stable ids,
  serves all four places and is easy to audit.
- **Entry shape** (discriminated union, ids are the ones the app already uses):
  `{ kind: 'school', school, addedOn }`,
  `{ kind: 'area', school, area, addedOn }`,
  `{ kind: 'card', school, area, card, addedOn }` (card = the part after the colon in the
  card's `data-card`), `{ kind: 'compare', area, addedOn }`. Optional `show: false`
  records a deliberate "do not flag". A trailing `// <commit> #<PR>` comment on each entry.
- **`addedOn` is a UTC calendar date `'YYYY-MM-DD'`, set to the UTC date of the merge
  commit on `main`.** The flag shows while `Date.now() < Date.UTC(y, m-1, d) + 30 days`:
  day 1 is the added date, and it is gone from 00:00 UTC on day 31. Both sides are UTC
  epoch milliseconds, so the visitor's timezone never enters; only their clock does.
  Merge date rather than deploy date because deploy is the user's separate act and
  happens later; in the retroactive window the first deploy followed every merge within
  0–9 hours, so the two agree to the day in all but edge cases. Midnight UTC is 7 pm in
  Charlotte (EST), so a flag disappears at 7 pm Eastern on day 30. Accepted.
- **Window is one named constant, `NEW_FLAG_DAYS = 30`**, in `src/lib/newContent.ts`.
- **The check runs in the browser, on every render, and never in the static files.** The
  helper returns false when `window.__cscHideNewFlags === true`;
  `scripts/prerender.mjs` and `scripts/design_capture.mjs` set it with `addInitScript`.
  So no flag is ever baked into `dist/` (a pre-rendered page served months after a build,
  or a crawler snippet, cannot show a stale NEW), and design captures never freeze a
  transient flag into the design project. The flag appears when React paints; it is
  absolutely positioned, so nothing moves.
- **Missing, malformed or `show: false` → not new.**
- **Scope:** area and card flags render only on that school's page; school and compare
  flags only on the home page. Compare page pills and section headings are not flagged.
- **A card in a new area is flagged too** (user, 2026-12-19, at `/implement`, reversing
  the planned default): `isCardNew` is true while the card's area is new for that school,
  or while a `card` entry for it is new. A new area therefore shows its chip, its side-list
  tag and a tab on each of its cards, all expiring together.
- **Flag colors come from three root aliases, declared once on `:root` in
  `src/index.css`:** `--nf-fill: var(--accent-800)`, `--nf-line: var(--accent-700)`,
  `--nf-on-fill: #fff`, plus `--nf-on-fill: #161819` in **both** dark blocks (the
  `prefers-color-scheme` block and `:root[data-theme='dark']`; keep them in sync). A custom
  property's `var()` resolves on the element that declares it and descendants inherit the
  resolved value, so `.ls-section`'s local re-point of `--accent-700` cannot reach
  `--nf-line`. No new colors. The flag classes use only these three plus `--accent` for
  the focus ring.
- **`.school-header-topics` gets `padding-top: 7px` always, not only when a chip is
  flagged.** The flag is client-only, so a conditional padding would push the whole page
  down 7px after first paint (a layout shift). A constant 7px is no shift.
- **Header row gap becomes `gap: 9px 6px` (row, column).** The design only drew a flag on
  the first row. A tab at `top: -8px` stands 7px above its chip's border, and the row gap
  is 6px, so on a second-row chip (most research areas) it would touch the chip above.
  9px leaves 2px clear. The 6px column gap that `ccwrap` tuned is unchanged, so the
  wrap-flip analysis still holds; re-measure anyway (Verification).
- **Active wins over flagged on a chip.** The design never shows a chip that is both. The
  border and text color of `.chip.nf-tabbed` apply to `:not(.is-active)` only, so
  "you are here" keeps the school color; the blue tab stays.
- **Logical properties for RTL:** `inset-inline-start` instead of `left`,
  `margin-inline-start: auto` for the tag. `fa` and `ar` then mirror the tab to the right
  edge with no extra rules (`<html dir>` is set by `src/lib/i18n.ts:414`).
- **The compare-cell tab's inline offset is `clamp(16px, 2.5vw, 22px)`**, the cell's own
  padding expression, not a fixed 22px.
- **DOM order follows the design:** the tab is the first child inside the chip, the card's
  `<summary>`, the school card and the cell; the tag follows the title in the side list.
  Screen readers read "New, School at a Glance" / "New school, Davidson Day School". The
  flag is real text in a `<span>`, never a pseudo-element, and is not `aria-hidden`.
- **Hidden in print** (`@media print { .nf-tab, .nf-tag { display: none } }` and the
  `.nf-tabbed` borders reset): a printed dossier is a reference copy.
- **`white-space: nowrap` on the tab and tag**, so a translated label never wraps inside
  the fill.
- **Names:** registry `src/data/newContent.ts`, helper `src/lib/newContent.ts`, component
  `src/components/NewFlag.tsx`, locale group `newFlag`, check `check:newcontent`, audit
  `audit:newcontent`. Not `flags`: `check:flags` and `flagVisibility.ts` already mean the
  research verify-flags.
- **The build check reports missing entries; it does not fail on them.** See step 9.
- **Design project:** the design step is done (the approved page). After the build, the
  re-capture refreshes the `app-css` chunks so the project holds the shipped `.nf-*` rules.
  Page captures run with flags suppressed (above), so `Home.dc.html` and the school-page
  files never carry a NEW that expires; `New Research Area Flag Options.dc.html` stays the
  reference for the flag, and `design-sync.md`'s inventory records it as built.

## Approvals needed

- **UX approval: given** by the user's brief of 2026-12-19, with the design already drawn
  in the design project (step 1 of the design rule is done).
- **The retroactive table below must be confirmed by the user before any date is written.**
  `/implement` checks the *Confirmation* line under the table; if it does not say
  confirmed, it asks before step 2.

## Retroactive table (proposed — awaiting the user's confirmation)

Method: walked first-parent `main` from `ff5ab214` (last commit before 2026-11-19) to
`a5d43e75` (95 commits), recording the first commit at which each school, each
school × area pair (from `schools.json`'s matrix) and each structured card key (per-school
data files, checked against the card registries) appears; diffed the prose card keys in
`DATA-SCHEMA.md` §2 and the course-offerings division titles; and traced
`COMPARE_DEFERRED_TOPICS` for Compare cells. Dates are the UTC date of the merge commit.
Script: `/private/tmp/claude-501/s/856574150333/scratchpad/newflags_retro.mjs` (scratch,
not committed).

**Findings in short:** no new school; no new card in an area a school already had (every
new card arrived with its area); 28 new school × area pairs; 2 new Compare cells.

| # | Kind | Item | School | addedOn (UTC) | Expires (start of) | Commit |
|---|---|---|---|---|---|---|
| 1 | area | Read Reviews | all 13 schools (13 entries) | 2026-11-26 | 2026-12-26 | `fd22a339` #527 |
| 2 | area | Faith & Spiritual Life | Charlotte Christian | 2026-11-27 | 2026-12-27 | `4920f9b2` #537 |
| 3 | area | Faith & Spiritual Life | Hickory Grove Christian | 2026-11-27 | 2026-12-27 | `6c51fcbb` #539 |
| 4 | area | Faith & Spiritual Life | Covenant Day | 2026-11-28 | 2026-12-28 | `255feaaf` #541 |
| 5 | area | Faith & Spiritual Life | Carmel Christian | 2026-11-29 | 2026-12-29 | `bf22cb23` #544 |
| 6 | area | Faith & Spiritual Life | Charlotte Catholic | 2026-11-30 | 2026-12-30 | `30b7ff8d` #545 |
| 7 | area | Faith & Spiritual Life | Trinity Episcopal | 2026-11-30 | 2026-12-30 | `b46b3aa2` #546 |
| 8 | compare | Faith & Spiritual Life cell | — | 2026-12-01 | 2026-12-31 | `1c313388` #547 |
| 9 | area | Learning Support & Student Services | Providence Day | 2026-12-08 | 2027-01-07 | `cc2a030a` #571 |
| 10 | compare | Learning Support & Student Services cell | — | 2026-12-08 | 2027-01-07 | `800278cd` #573 |
| 11 | area | School at a Glance | Charlotte Country Day | 2026-12-14 | 2027-01-13 | `bcb186db` #582 |
| 12 | area | School at a Glance | Charlotte Latin | 2026-12-15 | 2027-01-14 | `8afd78d5` #585 |
| 13 | area | School at a Glance | Providence Day | 2026-12-16 | 2027-01-15 | `f87f977c` #587 |
| 14 | area | School at a Glance | Charlotte Christian | 2026-12-16 | 2027-01-15 | `baceb5b5` #588 |
| 15 | area | School at a Glance | Cannon | 2026-12-16 | 2027-01-15 | `aaa9b570` #591 |
| 16 | area | School at a Glance | Davidson Day | 2026-12-16 | 2027-01-15 | `7c824332` #593 |
| 17 | area | School at a Glance | Charlotte Catholic | 2026-12-17 | 2027-01-16 | `5c8d316e` #594 |
| 18 | area | Admissions | Carmel Christian | 2026-12-19 | 2027-01-18 | `a5d43e75` #597 |

Not flagged, for the record: Admissions was already a Compare cell before the window
(plan `admissionscompare` added rows, not the cell); Read Reviews and School at a Glance
are off Compare (`COMPARE_DEFERRED_TOPICS`). Rows 1–8 expire within 12 days of planning,
so some may be dead by the time this ships; an expired entry simply never renders, and
the check reports it as prunable.

**Confirmation:** confirmed as proposed by the user, 2026-12-19 (`/implement`), all 18 rows including row 1.

## Out of scope

- Flags on the Compare page itself (topic pills, column headers, row groups).
- Flags on a section heading, a stat tile, or a single fact inside a card.
- Deriving dates automatically from git at build time (step 9 only *suggests* entries).
- Any change to the skills; the rule for adding entries lives in `CLAUDE.md` and
  `DATA-SCHEMA.md` §6, which `/plan` and `/add-school` already read.
- A "seen it" memory per visitor (localStorage). The flag is time-based only.

## Steps

### Phase 1 — English

1. **Branch** `feat/newflags` from an up-to-date `main`. Confirm the retroactive table is
   marked confirmed above; if not, ask the user before step 2.

2. **Registry — `src/data/newContent.ts` (new).** Export the types
   (`NewContentEntry` union as in *Decisions*) and
   `export const NEW_CONTENT: readonly NewContentEntry[]` holding the confirmed rows of the
   retroactive table (row 1 expands to 13 `area` entries, one per school slug). Comment
   each entry with its commit and PR. Below it, a dev-only fixture:
   `export const NEW_CONTENT_FIXTURE` with one entry per kind mirroring the design page —
   `{ kind: 'school', school: 'davidson-day' }`,
   `{ kind: 'card', school: 'providence-day', area: 'sports', card: 'cup' }`,
   `{ kind: 'compare', area: 'after-school' }`, all dated a fixed `'2030-01-01'` — used
   only when `import.meta.env.DEV && import.meta.env.VITE_NEW_FLAGS_FIXTURE === '1'`
   (production builds strip it). No prose fields in this file.

3. **Helper — `src/lib/newContent.ts` (new).**
   - `export const NEW_FLAG_DAYS = 30`.
   - `export function isNewAt(addedOn: string | undefined, now: number): boolean` — false
     unless `addedOn` matches `/^\d{4}-\d{2}-\d{2}$/` and is a real date; true iff
     `start <= now && now < start + NEW_FLAG_DAYS * 86_400_000`, where
     `start = Date.UTC(y, m - 1, d)`. (Before `start` is false, so a future-dated entry
     waits.)
   - `function flagsHidden()` — `typeof window !== 'undefined' && window.__cscHideNewFlags === true`
     (declare the global in this file).
   - Lookups that read the registry (plus the fixture when enabled) and `Date.now()`:
     `isSchoolNew(school)`, `isAreaNew(school, area)`, `isCardNew(school, area, card)`
     (true when `isAreaNew(school, area)` is true, or the card's own entry is new; user
     2026-12-19), `isCompareNew(area)`. Entries with
     `show: false` never count. Build index maps once at module load.
   - Must import cleanly under plain Node (no `import.meta.glob`), so step 9 can test it.
     Guard the `import.meta.env` read so Node does not throw (`import.meta.env?.DEV`).

4. **Component — `src/components/NewFlag.tsx` (new).**
   `export function NewFlag({ variant, school }: { variant: 'chip' | 'card' | 'cell' | 'tag'; school?: boolean })`
   renders one `<span>` with `nf-tab` (+ `nf-tab-card` for `card`, `nf-tab-cell` for
   `cell`) or `nf-tag` for `tag`, text `t(school ? 'newFlag.newSchool' : 'newFlag.new')`.
   It does no date logic; callers decide.

5. **CSS — `src/index.css`.**
   - In `:root` (after the accent ramp, ~81): `--nf-fill: var(--accent-800);`
     `--nf-line: var(--accent-700);` `--nf-on-fill: #fff;` with a comment explaining why
     they are aliases (the `.ls-section` re-point). In both dark blocks (~117 and ~144):
     `--nf-on-fill: #161819;`.
   - `.school-header-topics` (~828): `gap: 9px 6px; padding-top: 7px;` and append two
     sentences to the ccwrap comment above it saying the row gap and padding exist for the
     NEW tab and that the column gap is unchanged.
   - `.topic-cell { position: relative; }` (~683).
   - A new block "New-content flags (plan newflags)" after the Home school-card rules
     (~737) with the rules from the *Design source* table, using `--nf-fill`,
     `--nf-on-fill`, `--nf-line`, `inset-inline-start` and `margin-inline-start`, and
     `white-space: nowrap` on `.nf-tab`, `.nf-tag`. Chip rule:
     `.chip.nf-tabbed { position: relative; }` and
     `.chip.nf-tabbed:not(.is-active) { border-color: var(--nf-line); color: var(--text); }`.
     Cell: `.nf-tab.nf-tab-cell { top: 0; inset-inline-start: clamp(16px, 2.5vw, 22px); … }`
     and `.topic-cell.nf-tabbed:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }`
     after the `.nf-tabbed` outline. Side list: `.dossier-nav .nf-tag { margin-inline-start: auto; }`.
   - Add `.nf-tab` and `.nf-tag` to the non-Latin caps-tracking reset list (~6609),
     matching the neighbouring selectors exactly.
   - `@media print`: hide `.nf-tab, .nf-tag`; reset `.nf-tabbed` border/outline to the
     unflagged values.

6. **School page — `src/pages/SchoolDetail.tsx`.**
   - Header chips: in both the Glance branch and the `researchTopics` branch, compute
     `const isNew = isAreaNew(slug, t.slug)`; add ` nf-tabbed` to the className when true
     and render `{isNew && <NewFlag variant="chip" />}` as the first child.
   - Side list: same two branches; render `{isNew && <NewFlag variant="tag" />}` after the
     label (before the DEV `.count` span). No className change.
   - Note cards: add a small local helper beside `areaLink` (~637),
     `const cardNew = (area: string, card: string) => isCardNew(slug, area, card)`, and in
     each of the fourteen `data-card` sites append ` nf-tabbed` to the className and put
     `{cardNew(<area>, <key>) && <NewFlag variant="card" />}` as the first child of
     `<summary>`. Use exactly the area and key each site already writes into `data-card`
     (course offerings: `linkName(titleEn)`). Do not restructure the sites.

7. **Home — `src/pages/Home.tsx`.** School card: when `isSchoolNew(s.slug)`, className
   `school-card nf-tabbed` and `<NewFlag variant="card" school />` as the first child of
   the `<a>`. Compare cell: when `isCompareNew(topic.slug)`, className
   `topic-cell nf-tabbed` and `<NewFlag variant="cell" />` first.

8. **English strings — `src/locales/en.json`.** New group
   `"newFlag": { "new": "New", "newSchool": "New school" }`. (Uppercase comes from CSS.)
   `check:chrome` will list both keys as awaiting translation in the nine other catalogs,
   exit 0; that is correct for Phase 1.

9. **Check — `scripts/check_new_content.mjs` (new), `npm run check:newcontent`, chained
   into `npm run build` after `check:cardlink`.** Imports `src/data/newContent.ts` and
   `src/lib/newContent.ts` under Node (Node 24 strips types; same pattern as
   `scripts/check_reviewlinks.mjs`). **Fails (exit 1)** on: a malformed or impossible
   `addedOn`; a date more than 2 days in the future; an unknown school (not in
   `src/data/schools.json`); an `area` the school does not hold (matrix `doc_count > 0`);
   a `compare` area that is not comparable (in `COMPARE_DEFERRED_TOPICS`, or held by no
   school whose `BRANDS[slug].hasHighSchool !== false`). `src/lib/manifest.ts` does
   **not** import under Node (verified: `schools.json` needs a JSON import attribute), so
   parse the `COMPARE_DEFERRED_TOPICS` set literal from its source, read `schools.json`
   with `readFileSync`, and import `src/data/brands.ts` for `hasHighSchool`; a
   `card` key not in that area's card registry (parse the `| \`key\` | Title |` rows of
   `.claude/docs/DATA-SCHEMA.md` §3 for structured areas and the §2 keys for prose areas;
   for `course-offerings`, `linkName()` of a division title from
   `src/data/courseOfferings.ts`); a duplicate entry. Also runs boundary self-tests of
   `isNewAt` (start-of-day true, `+30d - 1ms` true, `+30d` false, `-1ms` false,
   `undefined`/`'2026-13-01'` false) and asserts the fixture is empty unless the env var
   is set. **Reports, exit 0:** expired entries ("safe to delete"), and *suggestions* —
   schools, school × area pairs and Compare cells present at `HEAD` but absent at the
   last commit before `today − 30 days` (`git rev-list -1 --before=…`), with no entry,
   each printed as a paste-able line dated from the commit that introduced it. If git
   history is unavailable, skip the suggestion section with one line saying so.

10. **Keep flags out of static output.**
    - `scripts/prerender.mjs`: right after `browser.newPage()` (~122),
      `await page.addInitScript(() => { window.__cscHideNewFlags = true })`, with a comment
      on why (a static file must never carry a date-driven flag).
    - `scripts/design_capture.mjs` `newPage()` (~304): the same `ctx.addInitScript`, same
      comment (design files must not freeze a transient flag).
    - After `npm run build`, `grep -rl 'nf-tab\|nf-tag' dist --include=index.html` must
      print nothing (Verification).

11. **Browser audit — `scripts/audit_new_content.mjs` (new), `npm run audit:newcontent`**
    (needs `npm run build && npx vite preview`, headless by default, `--headed` to watch;
    not in the build; log to a file, never pipe through `tail`). Playwright with
    `context.clock.setFixedTime()`:
    - **Day 1 and day 30:** for the newest registry entry of each kind present (today:
      Carmel Christian Admissions area, Learning Support compare cell), set the clock to
      `addedOn` 00:00:00Z and to `addedOn + 30d − 1s`; assert the chip tab, the side-list
      tag and (home) the cell tab exist with the English text and the `nf-tabbed` class.
    - **Day 31:** clock at `addedOn + 30d`; assert no `.nf-tab`, `.nf-tag`, `.nf-tabbed`
      anywhere on that page.
    - **Nothing moves:** on each flagged element, compare `getBoundingClientRect()` of the
      element and its title/teaser/plusmark/icon between day 1 and day 31 (identical to
      the pixel), and assert the tab lies inside the visible area of its container
      (cell tab inside the cell; chip tab's inline-end edge ≤ the chip's).
    - **Colors:** in light and dark (`localStorage cs-theme`), the tab's computed
      `background-color` equals the resolved `--accent-800` and the flagged border equals
      `--accent-700` **as resolved on `:root`** — including a card inside an
      `.ls-section` (use the fixture or a Glance entry) to prove the alias holds.
    - **Widths 1280, 390 and 360**, **locales `en`, `ar` (RTL: the tab's right edge sits
      `inset-inline-start` from the container's right edge) and `hi`** (letter-spacing
      computes to `0px`).
    - Save screenshots of each flagged place, light and dark, to the scratchpad for the
      user's review.
    - `--fixture`: run the same assertions against `VITE_NEW_FLAGS_FIXTURE=1 npx vite`
      (dev server) for the school card and a card in an existing area, which have no real
      entry today.

12. **Schema doc — `scripts/gen_data_schema.mjs`.** Add a §5 standalone layer
    "New-content flags" that lists every `NEW_CONTENT` entry (kind, school, area, card,
    addedOn) — no live/expired status, so the doc stays deterministic — and a §6 rule:
    "When a plan adds a school, a research area for a school, a card to an area the
    school already has, or a Compare cell, add a `NEW_CONTENT` entry dated the UTC date
    of the merge; `check:newcontent` suggests missing ones." Run `npm run schema`.

13. **`CLAUDE.md`.** A short subsection under *Presentation and content conventions*:
    the four flags, the registry, the 30-day constant, UTC merge date, the
    prerender/capture suppression, and the rule in step 12. Under 15 lines.

14. **`.claude/docs/design-sync.md` inventory.** Record `New Research Area Flag
    Options.dc.html` as built (plan `newflags`) and that page captures run with flags
    suppressed.

15. **Design re-capture (step 3 of the design rule).** `npm run build && npx vite preview`,
    then `npm run design:capture -- --css --out <dir>`, `publish_files` the changed
    `project/app-css/app-*.css` chunks to the design artifact (list the files first with
    `list_files`; if the artifacts tools fail, stop and ask the user to reconnect the
    connector), and `design:verify` each against what `read_file` returns. Per
    `.claude/docs/design-sync.md`.

16. **Verify (below), commit explicit paths, open the PR, run the adversarial review per
    `/implement`, and stop for the user's English review.**

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Show the
screenshots from step 11 (light, dark, phone, `ar`) and the live list of what is flagged
today.

### Phase 2 — Every other locale

UI chrome only: the `newFlag` group in the nine catalogs in `TRANSLATED`
(`src/lib/i18n.ts:109`): `src/locales/es.json`, `bn.json`, `ht.json`, `te.json`,
`fr.json`, `fa.json`, `it.json`, `hi.json`, `ar.json`. No prose overlay is involved
(`PROSE_TRANSLATED` is untouched).

0. **Guard (review pass 1, #3):** `check:chrome` does NOT list missing `newFlag` keys (it
   audits skipped prose fields, not new catalog keys), so before and after translating, run
   `node -e "for (const l of ['es','bn','ht','te','fr','fa','it','hi','ar']) { const c = require('./src/locales/' + l + '.json'); if (!c.newFlag?.new || !c.newFlag?.newSchool) { console.log('missing', l); process.exitCode = 1 } }"`
   and run every `audit:newcontent` below with `--require-translations`.
1. **Translate `newFlag.new` and `newFlag.newSchool`** in each of the nine files. A badge
   form, short (it sits in a 9.5–11px tab), and a gender form that reads correctly on its
   own (fr `Nouveau` / `Nouvelle école`, es `Nuevo` / `Nuevo colegio`, it `Nuovo` /
   `Nuova scuola`). Register per each locale's rollout doc in `.claude/docs/`
   (`prose-translation-*.md`; Hindi standard मानक हिन्दी, Kreyòl not drifting to French).
2. **Re-run `npm run audit:newcontent -- --require-translations --langs es,fr,bn,te,hi,fa,ar`**,
   and the same with `--fixture` against `VITE_NEW_FLAGS_FIXTURE=1 npx vite` (it is the only
   run that renders "New school", the longest label). The fixture run defaults to
   `localhost:5173`; if that port is taken (often by the developer's own dev server, without
   the fixture), pass `--base` with the port Vite prints: the
   translated tab must stay inside its chip and must not wrap. In `bn`, `hi` and `te`,
   check whether any vowel mark draws outside the fill at `line-height: 1`; if one does,
   add `line-height: 1.25` for that script to the `.nf-tab`/`.nf-tag` reset rule and
   re-check the chip-label clearance.

## Files touched

| File | Change |
|---|---|
| `src/data/newContent.ts` | new — registry + dev fixture |
| `src/lib/newContent.ts` | new — `NEW_FLAG_DAYS`, `isNewAt`, four lookups, suppression |
| `src/components/NewFlag.tsx` | new — the one flag component |
| `src/index.css` | edit — `--nf-*` aliases (3 blocks), header gap/padding, `.topic-cell` position, flag block, non-Latin reset, print |
| `src/pages/SchoolDetail.tsx` | edit — 2 chip branches, 2 side-list branches, 14 note-card sites |
| `src/pages/Home.tsx` | edit — school card, compare cell |
| `src/locales/en.json` | edit — `newFlag` group (Phase 1) |
| `src/locales/{es,bn,ht,te,fr,fa,it,hi,ar}.json` | edit — `newFlag` group (Phase 2) |
| `scripts/check_new_content.mjs` | new — gate + self-tests + suggestions report |
| `scripts/audit_new_content.mjs` | new — clock-controlled browser audit |
| `scripts/prerender.mjs` | edit — `__cscHideNewFlags` init script |
| `scripts/design_capture.mjs` | edit — same |
| `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | edit — §5 layer, §6 rule; regenerated |
| `package.json` | edit — `check:newcontent` (in build), `audit:newcontent` |
| `CLAUDE.md` | edit — short subsection |
| `.claude/docs/design-sync.md` | edit — inventory line |
| `.claude/plans/newflags.md`, `.claude/plans/INDEX.md` | edit — status, PR, implementation notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean (trust `-b`, not `--noEmit`).
- [ ] `npm run check:newcontent` — 0 failures; self-tests pass; the suggestion report lists
      nothing beyond entries the user chose not to add.
- [ ] Negative test that isolates its assertion: temporarily give one entry `addedOn:
      '2026-02-30'`, run the check, confirm it fails **on that line with the date
      message**, then restore the file from git and re-run green.
- [ ] `npm run build` — succeeds (it runs `check:newcontent`, `check:chrome`,
      `check:schema`, `check:cardlink`).
- [ ] `grep -rl 'nf-tab\|nf-tag' dist --include=index.html` — prints nothing.
- [ ] `npm run check:vitals -- --route /school/charlotte-catholic/ --runs 5` and one
      second-row-heavy school (`/school/providence-day/`) — CLS still GOOD (< 0.1) and
      not worse than `main` by more than noise (the header row gap and padding changed).
- [ ] `npm run audit:newcontent` and `npm run audit:newcontent -- --fixture` — all pass;
      screenshots saved (day 1 vs day 31, light and dark, 1280/390/360, `en`/`ar`/`hi`).
- [ ] `npm run audit:mobile` — default scope (it widens itself to the full sweep because
      components and CSS changed; let it). No overflow at 320/360/390.
- [ ] `npm run audit:rtlpunct` — default scope; clean.
- [ ] Manual browser look (headed Chrome, `npx vite preview`): Carmel Christian's page in
      light and dark shows the Admissions tab on its chip and the tag in the side list,
      and a School at a Glance flag inside the `.ls-section` is blue, not the school color;
      the home page's Learning Support cell shows its hanging tab; keyboard-focus the
      flagged cell and confirm the 2px focus ring replaces the 1px outline.
- [ ] Screen reader spot-check (VoiceOver): a flagged chip announces "New" with its label.

### Phase 2 — Locales

- [ ] The step 0 `node -e` catalog check exits 0 (`check:chrome` cannot see these keys;
      review pass 1, #3).
- [ ] `npm run audit:newcontent -- --require-translations` (and `--fixture`) in the seven
      locales listed in Phase 2 step 2 — pass.
- [ ] Hand spot-check in `es` and `hi` (the standing pair) in a real browser, plus `ar`
      for the mirrored tab.
- [ ] `npm run build` — succeeds.

## Risks

| Risk | Mitigation |
|---|---|
| Someone forgets to add an entry for a future addition, so it is never flagged | `check:newcontent` prints paste-able suggestions for schools, areas and Compare cells on every build (never for a card: a card entry is added by hand); §6 of `DATA-SCHEMA.md` and `CLAUDE.md` state the rule |
| A visitor's clock is wrong, so a flag shows early or late | Accepted: the cost is one badge; no data depends on it |
| A raw `var(--accent-700)` creeps back into a flag rule and turns school-colored inside `.ls-section` | The audit's color assertion inside an `.ls-section` card fails |
| The header row change shifts layout or flips Charlotte Catholic's row count | Column gap untouched; `check:vitals` in Verification |
| A translated tab overruns a short chip | The audit asserts the tab stays inside the chip in seven locales |

## Open questions

- **Flag the cards of a new area too?** — **answered 2026-12-19: yes** (the user reversed
  the default; see *Decisions*).
- **Flag Read Reviews on all 13 schools (row 1)?** — **answered 2026-12-19: yes**, table
  confirmed as proposed.
- **Use the merge date or the first-deploy date?** — **default:** merge date (UTC). The
  two matched to the day for every row in the retroactive window.

## Implementation notes

### Deviations from the plan (Phase 1, 2026-12-19)

- **Cards of a new area are flagged too** (user, at `/implement`, reversing the planned
  default). `isCardNew` is true while the card's area is new for that school, or while its
  own `card` entry is new, so an `area` entry needs no `card` entries. Read Reviews renders
  no `data-card` cards, so a new Read Reviews area shows its chip and tag only.
- **The dev fixture is dated today (UTC), not `'2030-01-01'`.** `isNewAt` is false before
  `addedOn`, so a 2030 fixture would never show under `VITE_NEW_FLAGS_FIXTURE=1 npx vite`
  without a pinned clock. It is a function, `newContentFixture(today)`, and
  `check:newcontent` also validates its three entries so it cannot rot.
- **`check:newcontent` exports and tests `utcDayStart`** (shared by the check and the
  audit) and rejects a date that rolls over (`2026-02-30`), beyond the regex.
- **`audit:newcontent` asserts exact sets**, not only the newest entry per kind: at each
  pinned time the flagged chips, side-list tags, cards, school cards and Compare cells must
  equal what the registry says is live, and the page must hold no other flag.
- **Side-list rows in `ar` and `hi` change shape with the tag.** The tag is an in-flow
  flex item (as the design draws it), so a long translated label plus the tag wraps:
  Faith & Spiritual Life's row is 64px with the tag and 40px without in `ar`; in `hi` the
  label wraps differently at the same height. This is **not a layout shift**: a
  non-English reader sees nothing until React's first paint (`html[data-i18n-pending]`),
  which already holds the tag. In English the pre-rendered snapshot (no tag) paints first
  and React adds the tag, so a wrap there would be a real shift: English stays a failure
  in the audit, and no English row changes today (Providence Day's two-line Learning
  Support row is 61px either way). The audit prints the non-English cases as notes. Raised with the user at the
  English review.
- **Step 8's note about `check:chrome` was wrong** (review pass 1, #3): it lists skipped
  prose fields that promise a chrome key, not new catalog keys, so it says nothing about
  `newFlag`. Phase 2 now carries its own catalog check (step 0) and runs the audit with
  `--require-translations`. In Phase 1 the audit prints "awaiting translation" only for the
  keys it renders: without `--fixture` no school card is flagged, so only `newFlag.new`
  shows; "New school" (the longest label) renders only in a `--fixture` run, which Phase 2
  step 2 therefore includes (review pass 2, #3).
- **A flagged chip keeps its `--nf-line` border on hover, as the design draws it.** Review
  pass 1 (#4) read this as a lost hover state and added
  `.chip.nf-tabbed:not(.is-active):hover { border-color: var(--brand) }`. Pass 3 (#1) found
  that the design does draw it: its `.chip.nf-tabbed` rule follows `.chip:hover` at equal
  specificity, and it pins `.school-card.nf-tabbed:hover` to `--nf-line` too. The user chose
  to match the design (2026-12-19), so the rule was removed and the design CSS re-captured
  a third time.
- **The fixture audit ran on port 5183**: 5173 was the developer's own dev server, without
  the fixture. `--base` takes any port.

### Verification (Phase 1)

- `npx tsc -b` clean; `npm run build` green (it runs `check:newcontent`, `check:chrome`,
  `check:schema`, `check:cardlink`).
- `check:newcontent`: 30 entries, 30 showing on 2026-12-19, no missing entries suggested.
  Negative tests, each isolated and restored: `2026-02-30` fails on that entry with the
  date message; a removed Providence Day Learning Support entry is suggested back dated
  `2026-12-08 // cc2a030a`; a bad card key, a duplicate, a Read Reviews Compare cell, an
  unheld area and a date 30 days ahead each fail with their own message.
- `grep -rl 'nf-tab\|nf-tag' dist --include=index.html` prints nothing.
- `audit:newcontent`: clean (45 loads: Carmel Christian, Charlotte Catholic, home; day 1,
  day 30's last second, day 31; light/dark; 1280/390/360; en/ar/hi); 6 notes as above.
  `--fixture` (dev server, port 5183): clean (14 loads).
- `check:vitals` (5 runs, flags live): Charlotte Catholic median 0.0027 (main 0.0004, max
  0.0027 — noise); Providence Day median 0.3259 (main 0.3320, the known-open desktop CLS
  in `vitals.md`). Neither is worse than `main`.
- Accessible names (Playwright aria snapshot, in place of VoiceOver): the flagged chip is
  "New Admissions", the side-list link "Admissions New", the Compare cell "New Learning
  Support & Student Services Compare all →". Keyboard focus on a flagged cell: the 1px
  `--accent-700` outline becomes the 2px `--accent` ring at −2px.
- `audit:mobile` (widened itself to the full sweep: CSS and components changed): no broken
  card and no page overflow at 320/360/390, with today's flags live. `audit:rtlpunct`
  (full sweep, fa and ar): clean.
- Design project: `app-css/app-1…4.css` re-captured and updated in the artifact (version
  `1797682987-977d`), each verified byte for byte with `design:verify`; re-captured again
  after the review-pass-1 hover rule (version `1797684886-f20a`, review pass 2, #1), and a
  third time once that rule was removed to match the design (version `1797685566-e765`,
  review pass 3, #1; byte-identical to the first capture). All verified byte for byte.

### Adversarial review 2026-12-19

Four passes (`/implement` step 5b); pass 1 reviewed `503cbc3d`.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 (full) | 7 | 7 | 0 | 7 | 0 |
| 2 (pass-1 fixes, `503cbc3d..3c84d729`) | 4 | 4 | 0 | 4 | 0 |
| 3 (pass-2 fixes, `3c84d729..5d898709`) | 3 | 3 | 0 | 3 | 0 |
| 4 (pass-3 fixes, `5d898709..a7d8d57e`) | 0 | 0 | 0 | 0 | 0 |

- P1 #1 (must-fix) fixed: `audit:cardlink` compared the active chip's full text ("NewAdmissions") with the area heading; it now reads the label without the `.nf-tab`. Carmel Christian 69/69.
- P1 #2 (must-fix) fixed: 25 → 28 school × area pairs in this plan and INDEX.md (the registry was right).
- P1 #3 (should-fix) fixed: `check:chrome` cannot see the `newFlag` keys; Phase 2 step 0 catalog check, `--require-translations` on the audit.
- P1 #4 (minor) fixed, then reverted at P3 #1: a hover rule for flagged chips, which the design does not want.
- P1 #5 (minor) fixed: DATA-SCHEMA §6 row says the check never suggests a card entry.
- P1 #6 (minor) fixed: `#541`, `#588` on two registry comments and the table.
- P1 #7 (minor) fixed: the check's header says it does not verify that the named school renders the card.
- P2 #1 (must-fix) fixed: design `app-css` re-captured after P1 #4's CSS change.
- P2 #2 (minor) fixed: hover deviation recorded (later rewritten by P3 #1).
- P2 #3 (minor) fixed: "New school" is only rendered by a `--fixture` run; Phase 2 runs it with `--require-translations`.
- P2 #4 (minor) fixed: CLAUDE.md and the registry header say school, area and Compare-cell suggestions only.
- P3 #1 (should-fix) fixed by matching the design (user's choice): the design keeps a flagged chip's `--nf-line` border on hover, so the P1 #4 rule was removed and the design CSS re-captured (`1797685566-e765`).
- P3 #2 (minor) fixed: DATA-SCHEMA §5 and the Risks row narrowed the same way.
- P3 #3 (minor) fixed: the Phase 2 fixture run passes `--base` when 5173 is taken.

Fixed, not re-reviewed: none. Open: none.

### Phase 2 — locales (2026-12-19)

The `newFlag` group was added to the nine catalogs. Spanish uses `Nueva escuela`, not the
plan's example `Nuevo colegio`, because the home page, where the label sits, says
`escuela`. Telugu uses `పాఠశాల`, the word its catalog uses most (95 to 13).

| | `new` | `newSchool` |
|---|---|---|
| es | Nuevo | Nueva escuela |
| fr | Nouveau | Nouvelle école |
| it | Nuovo | Nuova scuola |
| ht | Nouvo | Nouvo lekòl |
| bn | নতুন | নতুন স্কুল |
| te | కొత్త | కొత్త పాఠశాల |
| hi | नया | नया स्कूल |
| fa | جدید | مدرسهٔ جدید |
| ar | جديد | مدرسة جديدة |

- Step 0 catalog check: exits 0.
- `npm run build`: passes.
- `audit:newcontent --require-translations --langs es,fr,bn,te,hi,fa,ar`: clean, 48 views
  on preview (14 notes: a side-list row changes shape with its tag, no layout shift). With
  `--fixture` (dev server on 5190, since 5173 was taken): clean, 16 views, "New school"
  included.
- Indic vowel marks at `line-height: 1`, from zoomed (5×) element shots in hi, bn and te:
  every mark stays inside the fill, so no line-height rule was added.
- Spot-check (es, hi, ar): es `NUEVO` on Compare cells; hi tabs on chips; ar tabs mirror
  to the right edge in light, and in dark at 390px.
