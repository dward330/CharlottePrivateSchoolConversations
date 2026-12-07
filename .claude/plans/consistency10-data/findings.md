# consistency10 — rescan of consistency9

**Held off by the user 2026-12-07.** Open: 5 findings (PD-Z1, CAR-Z1, GD-Z1, LAT-Z1, TRI-Z1), 2 comparison notes, 3 settled candidates.

- **Date:** 2026-12-07
- **Mode:** RESCAN of round 9 (plan `consistency9`, PR #569, merged 2026-12-07; not deployed)
- **SCANNED_SHA:** `00d3c4c6` (main, equal to origin/main, clean `src/` and `scripts/`)
- **Previous round's scan:** `a021aaa7`
- **Groups:** `cannon` 1m20s · `ccd` 1m28s · `cchs-cov` 1m44s · `cc` 1m51s · `pd` 2m33s ·
  `dd-gd-car` 3m12s · `latin` 3m43s · `hg-k8` 5m35s
- Finding letter: **Z** (school-prefixed, e.g. `PD-Z1`)

## Part 1 — round 9 regression check

Rows: round 9's Y findings, its comparison worklist (`consistency9-data/compare-worklist.md`), its
adversarial-review fixes, and every older row each group carries.

| Group | Rows | RESOLVED | NOT RESOLVED | PARTIAL / REGRESSED | UNCHANGED BY DECISION | n/a |
|---|---|---|---|---|---|---|
| pd | 19 | 19 | 0 | 0 | 0 | 0 |
| ccd | 16 (+77 round-8 rows unchanged) | 15 | 0 | 0 | 1 | 0 |
| latin | 110 | 103 | 0 | 0 | 1 | 6 |
| cannon | 70 | 68 | 0 | 0 | 2 | 0 |
| cc | 18 | 17 | 0 | 0 | 1 | 0 |
| cchs-cov | 16 | 16 | 0 | 0 | 0 | 0 |
| dd-gd-car | 32 | 29 | 0 | 0 | 3 | 0 |
| hg-k8 | 51 | 47 | 0 | 0 | 4 | 0 |

**Every round-9 row is resolved, including all ~130 comparison removals. Nothing regressed.**
UNCHANGED BY DECISION rows are the kept school quotes / attributed claims and settled entries.

## Part 2 — new findings (each quote verified in the dumps and data)

| ID | School | Section | Value A | Value B | Cat | From round 9? | Proposed change |
|---|---|---|---|---|---|---|---|
| PD-Z1 (X1) | Providence Day | After School › Verdict strengths | "✓Fully published prices — a complete published 40-cell grade × tier × days matrix…" (L2817; `afterSchoolPrograms/providence-day.ts` L445) | Same card: "the unpublished Activity Day fee" (L2815), "!The Activity Day fee is unpublished" (L2830); page: "The number of billing months is never stated", "No sibling discount is published" | A | **Yes** (round 9 replaced "Best-in-class price transparency") | "**A fully published monthly price matrix** — a complete 40-cell grade × tier × days matrix…" |
| CAR-Z1 (X1) | Carmel Christian | After School › Verdict strengths | "**Fully published, readable pricing** — every session has a 5-day, 3-day and drop-in rate…" (`afterSchoolPrograms/carmel-christian.ts` L263) | Same card: "the unpublished registration fee and sibling discount" (L260), "No registration fee or sibling discount is published" (L272) | A | No (found by the parent's cross-school check) | "**Fully published, readable rates** — every session has…" (the headline already says "rates") |
| GD-Z1 | Gaston Day | The Arts › Studio to Gallery | "taught across five media including ceramics and printmaking" (`artsPrograms/gaston-day.ts` L239; L318–319) | List beneath: Drawing, Painting, Ceramics, Printmaking + "Portfolio development"; school page: "drawing, painting, ceramics, printmaking, and portfolio development" | A | No | "…taught across four media (drawing, painting, ceramics and printmaking), plus portfolio development." |
| LAT-Z1 | Charlotte Latin | Student Clubs › Academic & Competitive | "Six programs compete; Speech & Debate is national-tier." (`clubClusters.ts` L129; L841–842) | Rows: five team programs plus "Individual STEM" (individual science fairs, "beyond team clubs") | A | No | "Five teams compete, and students also enter individual science fairs; Speech & Debate is national-tier." |
| TRI-Z1 | Trinity Episcopal (names Hickory Grove) | High School Placement › Where They Land | "Hickory Grove Christian Academy" (TRI L666; `highSchools.ts` L162 key) | The dossier it links to is "Hickory Grove Christian School" (HG L9); Trinity's profile prints "…Academy" | A (low) | No | Rename the canonical `highSchools.ts` key (and `High School Destinations.md` L73, `trinity-episcopal.ts` L142) to "Hickory Grove Christian School", with a "published as “Hickory Grove Christian Academy”" note as the page does for other variant names |

**Tally:** A 5 (X1 counts two) · B 0 · C 0 · D 0. By school: PD 1, CAR 1, GD 1, LAT 1, TRI 1.
Cannon, CCD, CC, CCHS, Covenant, DD, HG and Prep: none. None is UX-GATE or CHROME.

**Caused by round 9's own fixes: 1** (PD-Z1). The other four are older text.

### X rows

- **X1 — "Fully published" pricing strengths beside an unpublished fee on the same card.** PD (round 9
  rewrite) and Carmel (older). Claim only what is published (the rate matrix / rates).

## Outside value scope (house rule: no cross-school comparisons), for the plan

- PD Summer Programs L3391: "that is a real difference from a program that does" (`summer/providence-day.ts` L1078) — a comparison round 9's census missed.
- Charlotte Latin's Service headline "a national first" (L798) — the card body quotes the school's claim at L808; the headline states it in our words.

## Settled entries skipped

S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15 where they occur, and every school's
R8 rows. None reopened.

## Settled candidates (R8 rows whose numbers moved because round 9 cut a comparison)

- Charlotte Catholic `students`: was 1330 / 9 / 10 / 11 / 12 → now 9 / 10 / 11 / 12 (grade numbers).
- Davidson Day `students`: lost 565 → now 13 / 10 / 18 / 500 / 4 / 1 (all members already triaged).
- Gaston Day `students` (11 / 510): no longer a group (510 removed) — retire the row.

## Rule candidates

None: each class is at one or two schools.

## Source-material files appended (uncommitted)

- `source-material/after-school/providence-day/Providence Day - After School - Extended Day and Clubhouse Pages 2026-12.md` (PD-Z1, fee-sheet re-export)
- `source-material/the-arts/gaston-day/Gaston Day School - The Arts - Program Facilities and Recognition 2026.md` (GD-Z1)
- `source-material/high-school-placement/trinity-episcopal/Trinity Episcopal School - High School Placement - Where They Land.md` (TRI-Z1; a `## Method` section was added at the end)
