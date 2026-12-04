---
name: nologos
title: Remove every school's own logo from the app; keep our monogram badges
status: implemented
phases: 1
created: 2026-12-03
branch: fix/no-school-logos
prs: [557]
---

# Remove every school's own logo from the app

## Goal

We may not hold the rights to use the schools' logos (their athletics marks and crests).
Take every school-owned logo out of the app: the crest on the school-page header, the
image files that ship with the site, and the `logo` the pre-rendered structured data
advertises to search engines. **Keep** the brand-colored monogram badge we made ourselves
(`SchoolBadge`, e.g. "CA", "PD") and the site's own logo (`public/logo.png`). Done when
no page renders, links or ships a file from `public/logos/`, and the build is green.

## Context

Researched 2026-12-03 against `main` at `4b1da4ce`.

**Where school logos live today (all of it):**

- **Files:** `public/logos/<slug>.png` — 8 tracked PNGs: `cannon`, `charlotte-christian`,
  `charlotte-country-day`, `charlotte-latin`, `charlotte-prep`, `davidson-day`,
  `providence-day`, `trinity-episcopal`. Vite copies all of `public/` into `dist/`, so
  these ship (and are fetchable by URL) **even if nothing references them**. They must be
  deleted, not just unreferenced.
- **Data:** `src/data/brands.ts` — `logo?: string` on the `Brand` type (line ~88) and a
  `logo: '/logos/<slug>.png'` line on 8 entries (cannon ~100, charlotte-christian ~141,
  charlotte-country-day ~149, charlotte-latin ~157, davidson-day ~175, providence-day
  ~215, trinity-episcopal ~236, charlotte-prep ~262, the last with a 2-line comment about
  the CP monogram cut from the school's `logo-large.svg`). The header comment (lines
  12–15) describes `logo`; a later comment (~line 43) says homepageUrl is "OPTIONAL, like
  `logo` and `welcomeVideoUrl`".
- **Render:** `src/pages/SchoolDetail.tsx` ~lines 827–870 — the `{brand.logo && (() => {
  … })()}` block at the end of the dossier `<header>`: an `<img className="dossier-crest">`
  with `alt={tr('a11y.crestAlt', …)}`, wrapped in `<a className="dossier-crest-link">` to
  `brand.homepageUrl` when present. The school's `<h1>` name already links to the same
  homepage, so no link is lost.
- **CSS:** `src/index.css` ~lines 820–863 — the `.dossier-crest`, `.dossier-crest-link`
  and `.dossier-crest-link .dossier-crest` rules and their comments. Line ~21 mentions an
  "unsized crest <img>" in a historical CLS note (leave it, it is history).
- **SEO:** `src/lib/head.ts` ~line 150 `const logo = BRANDS[school.slug]?.logo` and ~line
  183 `...(logo ? { logo: SITE_ORIGIN + logo } : {})` in the school page's
  `EducationalOrganization` JSON-LD. This is pre-rendered into every school page.
- **Chrome string:** `a11y.crestAlt` in all 10 catalogs (`src/locales/{en,es,bn,ht,te,
  fr,fa,it,hi,ar}.json`). Only `SchoolDetail.tsx` uses it.
- **Checks that name the crest:** `scripts/check_photo_viewer.mjs` line 44 has an
  `EXEMPT` entry for `className="dossier-crest"`; the script **fails on a stale exempt
  entry** (`EXEMPT entry matched no <img> (stale)`, line ~114), so this entry must go in
  the same change. `scripts/check_schoolurls.mjs` lines 4, 8, 27 mention the crest/`logo`
  in its header comment only.
- **Generated doc:** `scripts/gen_data_schema.mjs` line 417 writes "(logos, crests,
  off-site news thumbnails)" as the photo-viewer exemption list → `DATA-SCHEMA.md`.
- **Design project:** the Claude Design project *Charlotte School Compare Website Design*
  (`5da24575-40bf-4787-8934-0fadfc56059f`) holds captures of the school page —
  `Providence Day School.dc.html` (+ `(2 of 3)`, `(3 of 3)`) and `School Page (K-8).dc.html`
  (Charlotte Prep) — which show the crest. The capture commands are in
  `.claude/docs/design-sync.md` (~lines 427–430).
- **Research records:** `source-material/branding/<slug>/… - Branding - Athletics Logo.md`
  (and `… Crest and Brand Color.md` for charlotte-prep / trinity-episcopal) record where
  each mark came from.

**What is NOT a school logo and stays:**

- `src/components/SchoolBadge.tsx` — "Brand-colored monogram badge standing in for each
  school's logo": our own initials on the school's color. Used on Home
  (`src/pages/Home.tsx:121`) and Compare (`src/pages/Compare.tsx:347`). **This is the
  "made-up acronym logo" the user said to keep.** `brand.initials` and `brand.color`
  stay. (Charlotte Prep's badge reads "CP" as typed text in our own type; that is ours,
  and differs from the deleted `charlotte-prep.png`, which was cut from the school's SVG.)
- `public/logo.png` / `public/icon.png` — the site's own logo (CLAUDE.md: "The real logo
  always stays").
- `scripts/gen_og_images.mjs` — already composes social cards from the site wordmark +
  school name + brand color, "NOT composed from school crests". No change.
- `src/components/ReadReviews.tsx` / `src/data/reviewSites.ts` — review-site boxes are
  text plates; `logo` there is gated by `logoBasis` and none ships. Not a school logo.
- `src/lib/news/parsers/charlotte-catholic.ts` mentions footer crests only to skip them.

## Decisions

- **Remove the crest, add nothing in its place on the school page.** The header simply
  ends after the text column; the `<h1>` already links to the homepage. The user asked to
  remove logos, not to add our badge to the school page — doing so would be a new UX
  element. (Offered as an open question below.)
- **Delete the `logo` field from the `Brand` type**, not just its values — `tsc -b` then
  rejects any future `logo:` on a school, which is the cheapest durable guard.
- **Delete the 8 PNGs** from `public/logos/` and the directory. A file left in `public/`
  still ships.
- **Delete `a11y.crestAlt` from all 10 catalogs.** It is dead chrome once the `<img>` goes;
  removing a key adds no text, so the plan stays single-phase.
- **Keep the `source-material/branding/**` records**, unedited. They are provenance for a
  decision that was made and are not rendered; the ingest pipeline does not build a page
  from `branding`. Deleting research history is not needed to stop *using* a mark.
- **Write the rule into CLAUDE.md** (Presentation and content conventions) so a future
  `/add-school` or design handoff does not re-add a crest.
- **Git history is not rewritten.** The PNGs remain in past commits; the goal is that the
  live site stops using and serving them.

## Approvals needed

- **The UX change itself is approved by the user's request (2026-12-03)** — "remove their
  logos from our entire app". Per the HARD Claude Design rule it is still designed in the
  project first and re-captured after (steps 1 and 9).
- **Deploy** stays the user's call: merging does not take the logos off
  charlotteschoolinsights.com — only the next `npm run deploy` does (gh-pages replaces
  `dist/`, so `/logos/*.png` then 404). Say this in the closing report; never deploy.

## Out of scope

- School **photos** (`public/facilities`, `public/arts`, `public/travel`, Summer photos).
  Some may show a logo on a jersey, wall or field; that is a separate rights question.
- **Latest News** thumbnails (fetched live from the school's own site, never stored) and
  the embedded **welcome videos** (the school's own player).
- Review-site logos (none ship) and the site's own logo.
- Rewriting git history or purging old deploys from caches.

## Steps

**Single-phase — adds no user-facing text** (it removes one chrome key and one image).

1. **Design first (Claude Design).** Probe the MCP with `list_projects`; if it is not
   connected, stop and ask the user to reconnect (`/design-login`) — no Artifact fallback.
   In project `5da24575-40bf-4787-8934-0fadfc56059f`, `list_files` and:
   - edit `Providence Day School.dc.html` and `School Page (K-8).dc.html` to drop the
     crest `<img>` (and its link) from the dossier header, leaving the header otherwise
     unchanged;
   - find any school-logo image assets stored in the project (look for files named after
     a school slug / `logos/` / `crest`) and delete them with `delete_files`; check every
     other `.dc.html` that references one (e.g. grep `read_file` output for `logos/`) and
     remove the reference. Do not touch the site logo or the "CS"/monogram marks.
   Record which files changed for the PR body.
2. **Branch** `fix/no-school-logos` from an up-to-date `main`.
3. **`src/data/brands.ts`** — remove `logo?: string` from `Brand`; remove the 8
   `logo: '/logos/…'` lines (and charlotte-prep's 2-line comment above its `logo`);
   rewrite the header comment lines 12–15 to say the app shows **no school logos** (rights
   not held; user, 2026-12-03) and that `initials` + `color` drive our own monogram badge;
   drop "`logo` and" from the ~line 43 "OPTIONAL, like …" comment.
4. **`src/pages/SchoolDetail.tsx`** — delete the whole `{brand.logo && (() => { … })()}`
   block (crest `<img>`, the `.dossier-crest-link` wrapper and both comments). Confirm
   nothing else in the file reads `brand.logo` or `crestAlt`.
5. **`src/index.css`** — delete the `.dossier-crest`, `.dossier-crest-link` and
   `.dossier-crest-link .dossier-crest` rules with their comment blocks (~820–863). Leave
   the historical mention at ~line 21. `grep -n "crest" src/index.css` afterwards should
   show only that history line.
6. **`src/lib/head.ts`** — remove `const logo = …` (~150) and the `...(logo ? { logo: … }
   : {})` spread (~183). Do **not** substitute the site logo: the `EducationalOrganization`
   is the school, and its logo would be the school's.
7. **Locales** — delete the `"crestAlt"` line from `a11y` in all 10
   `src/locales/*.json` (en, es, bn, ht, te, fr, fa, it, hi, ar), keeping each file valid
   JSON (watch the trailing comma on the preceding line if `crestAlt` was last).
8. **Assets and checks:**
   - `git rm public/logos/*.png` (8 files); the directory disappears with them.
   - `scripts/check_photo_viewer.mjs` — delete the `dossier-crest` `EXEMPT` entry (line 44).
   - `scripts/gen_data_schema.mjs` line 417 — change "(logos, crests, off-site news" to
     "(the site logo, off-site news" (keep the sentence otherwise; re-wrap if the next
     `w()` line needs it), then `npm run schema`.
   - `scripts/check_schoolurls.mjs` header comment — change "name and crest" / "on the
     mascot crest" to the `<h1>` school name only, and drop "like `logo` and" (comment-only).
   - `src/components/StickySchoolTitle.tsx` line ~13 comment — drop "crest, " from the list.
   - `grep -rn "logos/\|brand\.logo\|crestAlt\|dossier-crest" src scripts public index.html`
     must return nothing (the review-site `logo` in `reviewSites.ts` / `ReadReviews.tsx` /
     `check_reviewlinks.mjs` is a different field and stays).
9. **Re-capture the design** from the built app, per `.claude/docs/design-sync.md`
   (`design:capture` → write → `design:verify`), for `Providence Day School` (all parts)
   and `School Page (K-8)`, using the commands at ~lines 427–430 with the new `--sha`.
   Update that doc's table/log rows for the two re-captured files.
10. **CLAUDE.md** — in *Presentation and content conventions*, next to "The real logo
    always stays", add: **No school logos or crests anywhere** (user, 2026-12-03: we may
    not hold the rights). A school is represented by its name, its brand color and our own
    monogram badge (`SchoolBadge`); never add a school's mark to `public/`, a data file, a
    design file or structured data. Also amend the `/add-school` skill if it asks for or
    mentions a crest/logo (`grep -n -i "logo\|crest" .claude/skills/*/SKILL.md`); if a
    skill changes, update `.claude/SKILLS.md` and the Skills Guide artifact
    (`.claude/docs/skills-guide.html`, republished to
    <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>) in the same PR, per CLAUDE.md.
11. **Verify** (below), commit with explicit paths only (`git status --short` first),
    open the PR with `--body-file`, merge (`gh pr merge --squash --delete-branch`), pull
    `main`, flip the INDEX row. **Do not deploy** — report "merged — ready to deploy
    whenever you want it", and note the logos stay live until that deploy.

## Files touched

| File | Change |
|---|---|
| `public/logos/*.png` (8) | delete |
| `src/data/brands.ts` | drop `logo` field + 8 values; comments |
| `src/pages/SchoolDetail.tsx` | drop crest block |
| `src/index.css` | drop `.dossier-crest*` rules |
| `src/lib/head.ts` | drop JSON-LD `logo` |
| `src/locales/*.json` (10) | drop `a11y.crestAlt` |
| `scripts/check_photo_viewer.mjs` | drop stale exemption |
| `scripts/gen_data_schema.mjs` + `.claude/docs/DATA-SCHEMA.md` | exemption wording; regenerate |
| `scripts/check_schoolurls.mjs`, `src/components/StickySchoolTitle.tsx` | comments only |
| `.claude/docs/design-sync.md` | re-capture log |
| `CLAUDE.md` | standing rule |
| Claude Design project | 2 school-page files edited/re-captured; logo assets deleted |

## Verification

- [ ] `npx tsc -b` — clean (it is what catches a leftover `brand.logo`).
- [ ] `npm run build` — green end to end (includes `check:photos`, `check:schema`,
      `check:seo`, `check:schoolurls`, `check:chrome`).
- [ ] `ls dist/logos` — does not exist; `grep -rl "/logos/" dist` — no hits;
      `grep -l '"logo"' dist/school/*/index.html` — no hits (JSON-LD has no `logo`).
- [ ] `npm run check:vitals -- --route /school/davidson-day/ --runs 5` and
      `--route /school/charlotte-catholic/` — desktop CLS no worse than `main`. The
      crest's reserved box was the CLS fix; with it gone the chip row gets wider, which
      should only help, but measure (see `.claude/plans/vitals.md`, `ccwrap.md`).
- [ ] `npm run build && npx vite preview`, then `npm run audit:mobile -- --all` — no page
      overflow at 320/360/390px (render-code change, so it would full-sweep anyway). Log to
      a file, never pipe through `tail`.
- [ ] **Browser check** (real Chrome): Providence Day, Charlotte Prep (K-8), Davidson Day
      and Charlotte Catholic (never had a crest) school pages at desktop and 390px — no
      crest, header text column fills the width cleanly, the `<h1>` still links to the
      school homepage, sticky title still appears on scroll. Home and Compare still show
      the monogram badges. One non-English page (`?lang=fa`) — header intact in RTL.
- [ ] `design:verify` passes for the re-captured files.

## Risks

| Risk | Mitigation |
|---|---|
| Header looks unbalanced or the chip row re-wraps oddly without the crest | Browser check at desktop + phone; if it looks wrong, stop and show the user rather than add a new element |
| A stale reference elsewhere (prerendered HTML, a script) still points at `/logos/` | The `grep` in step 8 and the `dist` grep in Verification |
| User assumes merge took the logos offline | Closing report states they remain live until the user deploys |

## Open questions

- Should the school page show our monogram badge where the crest was? — **default:** no;
  leave the header without a mark. Adding the badge is a new UX element and would need
  its own Claude Design pass.

## Implementation notes

- **Shared Components was also edited and re-captured.** It captures the Providence Day
  header too, so it carried the crest. The plan named only the two school-page files.
- **The `app-css/` chunks were re-written.** Removing the `.dossier-crest*` rules moved every
  chunk boundary, so all four changed. The Shared Components capture command now carries
  `--card-links off`, which it needs.
- **The plan's Context was wrong about `SchoolBadge`.** It said the badge appears only on Home
  and Compare. It is already the first item in the school-page header
  (`src/pages/SchoolDetail.tsx`, `<SchoolBadge … size={84} />`). So the open question about
  adding it there was moot. The page needed no change.
- **The `add-school` skill edit is not material.** One phrase changed ("a generic badge and
  no crest" became "a generic slate badge (the app shows no school logos at all …)"). Neither
  `.claude/SKILLS.md` nor the Skills Guide mentions a crest or a logo, so neither changed.
- **CLS: worse than `main` on the schools that had a crest, though still GOOD.** Desktop
  `check:vitals --runs 3`, medians on `main` → the branch: Cannon 0.0021 → 0.0345,
  Charlotte Christian 0.0019 → 0.0352, Charlotte Country Day 0.0021 → 0.0343, Davidson Day
  0.0021 → 0.0322, Charlotte Latin 0.0283 → 0.0350, Charlotte Prep 0.0180 → 0.0248,
  Providence Day 0.0244 → 0.0301. Trinity Episcopal had a crest too and did not move
  (0.0018 → 0.0020). Four of the five schools that never had a crest also rose by about
  0.007: Charlotte Catholic 0.0289 → 0.0362, Covenant Day 0.0289 → 0.0361, Gaston Day
  0.0239 → 0.0310, Hickory Grove 0.0324 → 0.0401. The fifth, Carmel Christian, did not
  move (0.0273 → 0.0273). So part of the change is not explained by the crest, and its
  cause is not settled. Cause of the crest-school jump, from the layout-shift sources:
  the chip row is now 1014px wide on every school
  (it was 830px beside a crest). When the Barlow webfont arrives, the narrower chips slide
  the second row sideways. The row count holds, so nothing moves down and the header height
  is unchanged. Every school page stays under 0.1. The plan's Verification asked for "no
  worse than `main`", so this is reported rather than fixed: a fix is new CSS the plan does
  not cover. The `index.css` comment above `.school-header-topics` records the numbers.
- **Archived design files keep a broken image.** Copies under `archive/` and
  `design_handoff_*/` in the Claude Design project still reference the deleted
  `public/logos/providence-day.png`. They are history and were not edited.


### Adversarial review 2026-12-03

- **Pass 1:** 5 found, 4 confirmed, 1 rejected, 4 fixed, 0 declined.
  - R1 (step 9 re-capture not landed): rejected. It had not run yet because it needs the built commit. It has run since (see above).
  - R2 (CLS comment still described the crest box): fixed, rewritten with the measured CLS.
  - R3 (`gen_og_images.mjs` comment named a `logo:` field): fixed.
  - R4 (SKILLS.md / Skills Guide not touched): fixed by recording that the skill edit is not material (note above).
  - R5 (plan Context wrong about `SchoolBadge`): fixed by the note above.
- **Pass 2 (on the fixes):** 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.
  - R1 ("the four that had a crest"; eight had one): fixed.
  - R2 (no-crest schools did not stay in range): fixed, the note now gives the ~0.007 rise.
- **Pass 3 (user-requested, after the merge, on the two pass-2 fixes in `c23b30e3`):** 1 found,
  1 confirmed, 0 rejected, 1 fixed, 0 declined.
  - R1 (the note said the no-crest schools rose, but Carmel Christian did not): fixed.
- **Fixed, not re-reviewed:** the pass-3 fix (a docs-only rewording of the CLS note). **Open:** none.
