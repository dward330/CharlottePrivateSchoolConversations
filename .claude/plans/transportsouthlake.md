---
name: transportsouthlake
title: Transportation & Carpool for SouthLake Christian Academy
status: implemented
phases: 2
created: 2026-12-27
branch: feat/southlake-transportation
prs: [672]
---

# Transportation & Carpool for SouthLake Christian Academy

## Goal

Add the Transportation & Carpool section to SouthLake's page: Bus Routes & Stops, What the Bus Costs, Signing Up,
Carpool, Parking & Driving, and Ask the School. SouthLake becomes the seventh school with the area.

## Context

- The research is done: `source-material/transportation/southlake-christian/SouthLake Christian Academy -
  Transportation & Carpool - Official Site Research.md`. It is the only evidence.
- Rules: `src/data/transportation/README.md`; types: `src/data/transportation.ts`. **Gaston Day** is the model for
  layout and tone, **Charlotte Catholic** for route lines at every width and for counting buses, not routes.
- The five design pages were read on 2026-12-27 (design project version 1798336922-5885). No proposal page exists.

## Decisions

- **Auto-run terms** (user, 2026-12-27, SouthLake only): no English-review stop, every confirmed finding fixed, own
  PRs merged. Deploys and UX changes still wait for the user.
- **Route lines at every width.** 20 morning and 22 afternoon columns; `columns` is still typed, because an order exists.
- **The campus is NOT STATED** at the school end of all ten rows. All rows but afternoon Green share one question
  ("What time do the morning buses reach school, and what time do they leave in the afternoon?"). Afternoon Green has
  its own, which also asks about Foreleigh Rd / Wanton Way.
- **Tile and card say "5 buses", never "routes"** in the tile label (the check compares that word with the ten rows).
  `compare.busService.routes` is 10.
- **Fare:** print the Transportation page's $1,200 and $900 with 2026–27. Ask the School quotes the tuition page's
  "$0-$1,100".
- **$90 a month** is printed as the school prints it ("Roundtrip (Monthly)"), and Ask the School asks whether it is a
  payment plan or the price of one month.
- **No Shuttle & Late Bus card.** Nothing is published. Ask the School asks.
- **Drop-off times that disagree** (7:40 / 7:30; 7:15 / 7:45): the card prints the Handbook's, which is the
  parent-facing rule book, only where no other page gives a second time; the two disputed times are quoted questions.
- **"AM and PM differences" at one stop:** Raymer Funeral Home / CVS drops off at CVS in the afternoon, and Walgreens /
  Jason’s Deli at Jason’s Deli. Both go in the routes note. So does the morning-only and afternoon-only stops.
- **Colors** reuse SouthLake's pair: `#25205a` and `#c2972f`.
- **Contact:** Brelend Wiggins, Director of Transportation, bwiggins@southlakechristian.org.

## Approvals needed

None.

## Out of scope

A new card, icon, layout or component; the Compare rows; other schools; a deploy.

## Steps

### Phase 1 — English

1. **Ingest** the record. Keep only SouthLake's changes.
2. **Write `src/data/transportation/southlake-christian.ts`** and register it. **Generate the ten route rows from the
   record's route table by script**, then compare them back by script. Times are written `7:20 am`. Stop names are the
   school's; the picker tells the two CVS stops apart with the town.
   - Tiles: `5` buses, one per color; `$1,200` round trip for 2026–27; `7:15 am` buildings open; `3:10 pm` or another
     fact a card prints. Each value also sits on a card, char-for-char.
   - `carpool` cells: buildings open, the three dismissal groups (White, Gold, Blue), coming from Denver, coming from
     Huntersville, 3:10 pickup from Denver, 3:25 rule, early pickup, student drivers (grades 11–12), student parking
     fee NOT STATED, on campus. Icons from the existing seven.
3. **Second places:** the Financial Aid bus line and the "Two figures for the bus" box, and After School's dismissal
   times and 3:25 rule, must match. Register SouthLake's figures in the `scripts/data_dependents.json` entries that
   list each school's.
4. **NEW flag:** `{ kind: 'area', school: 'southlake-christian', area: 'transportation', addedOn: <UTC merge date> }`.
5. README and registry comments (seventh school), `CLAUDE.md`'s list of schools in the area, `npm run schema`.

### Phase 2 — Every other locale

1. Splice `transportation` for the nine locales; translate three at a time; build overlays. Stop names never translate.
2. `NOTES.md` entry. The design project's pages are re-captured once, at the end of the SouthLake run.

## Implementation notes

- **Build:** English by a Fable agent, everything else in the planning session, in one run (user, 2026-12-27).
- **"$0 to $1,100" is in words,** not the tuition page's "$0-$1,100". A money range with a dash still reverses in Farsi
  and Arabic prose, and the Financial Aid card already writes it this way.
- **The afternoon Green Route's question asks only about the stop with no time.** When the bus leaves school is already
  the first question.
- **Route names use a slash where the school's page has a pipe,** as the research record's table does.
- **Review:** pass 1, 15 findings; pass 2, 2 (both in documents, no card text); pass 3, none. All fixed.
- **Phase 2:** 116 distinct strings in nine locales, notes in `src/data/overlays/NOTES.md`. Each bus route keeps its English name, with the color
  beside it.

## Verification

- `npm run build`, `check:transportation`, `check:plain` on the new file, `check:newcontent`.
- A script compares every rendered route, stop and time with the record.
- Every source link opens. Browser at 1280 light and dark and 390, every card open, the picker used.
- Phase 2: `check:digits`, `check:sepdrift`, `check_figures.py`, `i18n:leaks`, the four scoped audits, `audit:cardlink`.
