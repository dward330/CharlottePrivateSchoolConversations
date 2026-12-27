---
name: southlakecup
title: Turn on the Wells Fargo Cup card for SouthLake Christian Academy
status: implemented
phases: 1
created: 2026-12-27
branch: feat/southlakecup
prs: [669]
---

# Turn on the Wells Fargo Cup card for SouthLake Christian Academy

## Goal

SouthLake becomes the twelfth high school with the Wells Fargo Cup card, second in its Sports area, showing six official NCISAA seasons and one confirmed runner-up.

## Context

- **The card is data-driven.** `src/lib/wellsFargoCup.ts` computes everything from `src/data/wellsFargoCup.ts`. A `cup` key in `src/data/sportsPrograms/southlake-christian.ts` turns it on. No component change is expected; a needed one means the shared logic has a gap, so say so.
- **Nearest model:** `src/data/sportsPrograms/hickory-grove-christian.ts` (3A, never won, a runner-up-only row) and plan `hickorygrovecup`.
- **The ledger, the homepages and the three Compare cells need nothing.** They were checked on 2026-12-27.
- **Never-won state:** the headline is the best-finish form.

## Decisions

- **Auto-run terms** (user, 2026-12-27, SouthLake only): confirmed review findings are fixed, own PRs are merged, deploys and UX changes wait for the user.
- **One point source:** baseball, runner-up 2022. The 2017–2020 titles and finals fall before the table's first season.
- **Single-phase — adds no user-facing text.** The block holds keys, years and source labels, which i18n skips.

## Approvals needed

None. The card exists, and adding a school to it is data only.

## Out of scope

Any ledger row, Compare row, prose, component or CSS change; a deploy.

## Steps

1. **Ingest** `source-material/sports/southlake-christian/SouthLake Christian Academy - Sports - Wells Fargo Cup Standings 2020-2026.md`. Keep only SouthLake's changes. Every `##` heading must fold onto the existing sports key: no new card.
2. **Add the `cup` block** after `offered`: `pointSources: [{ sport: 'baseball', gender: 'boys', season: 'spring', titleYears: [], runnerUpYears: [2022] }]`, and `sources` copied from Hickory Grove's first nine lines (six standings pages, scoring and history, sport list, results archive) plus `NCISAA baseball bracket, 2021–22` (`${ARCHIVE}1&years=2021-2022`). Reuse the file's own `ARCHIVE`; add `CUP_BASE`. Change the header comment: seven of eight cards render, and the 1b line goes.
3. **Pin it in `scripts/check_cup_ledger.mjs`** after the Hickory Grove lines: lead over next `[null, 17.5, 35, 15, 15, 5]`, best finish `[11, '2021–22']`, table length 27.
4. **NEW flag:** `{ kind: 'card', school: 'southlake-christian', area: 'sports', card: 'cup', addedOn: <UTC merge date> }` in `src/data/newContent.ts`.
5. `npm run schema`. In `.claude/SKILLS.md` and `CLAUDE.md`, fix any line that counts the schools with the card.

## Verification

- `npm run build` (with `check:cup`, `check:schema`, `check:newcontent`, `check:cardlink`) is green.
- Browser, Cup card open: second in Sports, headline `Best finish: 11th in NCISAA 3A, 2021–22.`; tiles 0 Cups won, peak 165 (2021–22), −342.5 behind Cape Fear Academy, 82.5 spring points; 27 rows with SouthLake in view, newest first 19th, 17th, 18th, 18th, 11th, 17th; summary row 5, 15, 15, 35, 17.5 and an empty 2020–21, when it was last of 17; one point-source row with no stray separator, outlined on the sports grid.
- The other eleven Cup cards are unchanged. `es`, `fa`, `ar`, `hi` read correctly. `audit:mobile`, `audit:rtlpunct`, `audit:cardlink --headless`.

## Implementation notes

- **`pointSources` is empty, not one entry.** Review pass 1 showed that the shared card text calls its listed sports the school's
  "main point sources". Baseball's 2022 runner-up earned 45 of SouthLake's 717.5 points; boys lacrosse's six semifinals earned 225. An
  empty list is a supported state: the panel and the "Outlined" sentence go, and nothing false is said. The runner-up is still on the
  Winning Record card. The shared wording ("main point sources") is a question for the user, because it is on eleven schools' cards.
- The baseball bracket source line went with it.
- The skill gained the rule this taught.
- **`gen_cup_episode.mjs`** leaves the points heading out of the report and the prompt for a school with an empty list.
- **Review:** pass 1, 2 findings; pass 2, 5; pass 3, 2. All fixed.
- **Held for the user:** the shared words "main point sources" and "Where ...'s points come from" describe titles and runner-ups only.
