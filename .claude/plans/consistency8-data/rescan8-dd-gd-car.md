# Consistency re-scan (round 8, plan consistency8): Davidson Day · Gaston Day · Carmel Christian

Scanned `main` at 63f1ca31 on 2026-12-06. Previous scan: 7c1350bb (round 7). `L<n>` is a line of
`pages/<slug>.txt` in this scratchpad. Data paths are under `src/data/`.

How this was checked: every round-7 row for these schools (`rescan7-dd-gd-car.md`, `findings.md`
X1/X4, `consistency7.md` Decisions and Implementation notes, including the post-review bar changes)
was traced to today's dump and data. The diff 7c1350bb..63f1ca31 was read for every file of these
schools (DD, GD and Carmel sports; GD college support; `courseOfferings.ts` Carmel MS; `artsMatrix.ts`;
`metricValues.ts`), and each changed value was searched across the page and Compare. Fetches (curl,
2026-12-06, HTTP 200): MaxPreps Carmel Christian boys basketball 21-22 and 22-23 schedule pages.
No non-athlete student is named here.

## Part 1: regression check of round 7

**Counts: 9 rows. RESOLVED 6 · UNCHANGED BY DECISION 3 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0.**

| id | status | where | note |
|---|---|---|---|
| DD-W1 (X1) | RESOLVED | L1276-1285, L1286; `sportsPrograms/davidson-day.ts` ~L234-247 | Girls Lacrosse row ('25–26 RUNNER-UP, "Lost the 2026 final 9–10 to Asheville School") and Boys Swimming row ('23–24 RUNNER-UP, 212 vs 341.5). `didNotWin` ends "· girls lacrosse (Asheville School, in the final)". Agrees with Cup point sources L1213-1214 and Honors L1350 ("volleyball and girls lacrosse") |
| DD volleyball '25–26 18–11 (review #6, then re-added) | RESOLVED | L1234-1236; bar L1289 | Cell cites MaxPreps (18-11, final included). Bar 66–19–2 = 24–4–2 + 24–4 + 18–11, (66+1)/87 = .770 |
| DD bars (three-season rule) | RESOLVED | L1288-1291 | 69–31 = 24–7 + 22–13 + 23–11 (.690); 42–20 = 17–3 + 17–4 + 8–13 (.677); 111–33–2 and the bar 63–15–1 gone from Sports' bars. See DD-X1 for the coaching tile |
| GD-W1 (X4) | RESOLVED | L806 | "…not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the athlete signs. It is counted in Current seniors committed." Agrees with tile L361-362 and Compare `seniors-committed` '1' |
| CAR-W1 | RESOLVED (recorded deviation: live page, 47 courses) | L217-310; `courseOfferings.ts` Carmel MS | Teaser: "The core follows the 2024-25 Middle School Curriculum Guide. The electives follow the school's 2026–27 Middle School Electives page." Recount 47 (24 core incl. Honors/Pathways rows + 23 electives) = "47 courses" L219. Ignite the Sound Gr 6, Young Men / Young Ladies Bible Study Gr 8, Christian Leadership Gr 6–7 agree with Faith L369, L420-423. No Pilates / Dance Foundations / Food Traveler / MS Digital Photography left; Compare arts matrix MS photography cell removed |
| Carmel matrix headers (extra review #3) | RESOLVED | L1052-1055 | "2019 & 2020 finals", "2021 & 2022 finals", "2023 to 2026 finals"; boys soccer 14–1 title bar dated 2020–21 (L1087) |
| GD-U5 / S11 | UNCHANGED BY DECISION | — | Settled S11 (see below) |
| LAT-U14 (GD Nike rows) | UNCHANGED BY DECISION | GD Summer catalog | Approval covered Latin only |
| GD English review item 1 | UNCHANGED BY DECISION | GD Arts | "Nominated for Best Direction." kept by the user |

Round 7's open, non-finding notes: DD's five-season volleyball bar question is closed (bar now three
seasons, cells cited). Carmel's 2021–22 26–3 "regular-season?" question is now settled by MaxPreps: see
CAR-X1. The DD swimming note's "behind Trinity School of Durham and Chapel Hill's 341.5" (reads like
two schools) is wording only, not reported.

## Part 2: new findings

**2 findings: A 1 · C 1.** Both are restatements the round-7 bar changes left behind.

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CAR-X1 | Carmel Christian | Sports › Winning Record (season detail vs matrix and win-% bar) | "Regular-season records: 2021–22 26–3, 2022–23 28–4, 2016–17 21–6, 2015–16 22–8." (`sportsPrograms/carmel-christian.ts` ~L171, L1089) | Matrix cells "STATE 26–3" and "RUNNER-UP 28–4" (:119-120, L1058-1062); bar "Boys Basketball STATE 2021–22 season 26–3 (.897)" (:165, L1086); "2023: 28–4, lost the 4A final" (L1089); Ranked recruits "led the 2022–23 team to 28–4 and the state final" (:243). The same figures are called regular-season in one sentence and full-season (final included) everywhere else | A | https://www.maxpreps.com/nc/matthews/carmel-christian-cougars/basketball/21-22/schedule/ "21-22 Overall 26-3", schedule includes "won their neutral playoff game against Greensboro Day School … 71-66" (the 2/26 final). …/22-23/schedule/ "22-23 Overall 28-4", includes "lost their neutral playoff game against Christ School … 53-48" (2/25 final). The record's S15 is the MaxPreps history page and says "season records". So the label "Regular-season" is ours and wrong | `seasonDetail` boys basketball text: "Regular-season records:" → "Season records (MaxPreps, state finals included):". Text only (extracted prose, Phase 2). The 2016–17 and 2015–16 figures come from the same S15 page; keep them under the same label. This also closes round 7's open note on whether 26–3 is a full-season record. Not seen at DD/GD |
| DD-X1 | Davidson Day | Sports › Coaching (Laatsch tile) vs Winning Record bars | "63–15–1 · boys record across four title-era seasons" (`sportsPrograms/davidson-day.ts` ~L516, L1371). Undated; the dated bar that carried it (63–15–1, '4 YRS') was removed in round 7 | Winning Record bar "Boys Soccer 2023–24 to 2025–26 · 3 seasons 42–20 (.677)" (L1290). Titles were won in only two of the four seasons (2023, 2024; L1238-1242, L1373) | C (different period, now unlabeled) | Internal. `source-material/sports/davidson-day/Davidson Day - Sports - Redesign Research 2026.md` L290 "Boys soccer 63–15–1 = 15-4 (2021-22) + 14-4-1 (2022-23) + 17-3 (2023-24) + 17-4 (2024-25)" and L310 "it is Brad Laatsch's four seasons, 2021–22 to 2024–25" | Tile label → "boys record, 2021–22 to 2024–25". No value change. Text only (Phase 2) |

No other value conflict was found.

## Part 3: R8 triage

Compared with `consistency7-data/r8.txt`. Every group for these schools now exactly matches a
`settled.md` row. The round-7 phantom members (`all-commits-2426`: DD 21, GD 3, Carmel's 214 / 20
group) are gone, so the R8 skip landed. No new groups.

## Checked and consistent

- DD Winning Record: headline "Seven … then four, then one" recounts from the matrix (7 / 4 / 1);
  every Cup point-source title or runner-up year in '23–24…'25–26 has a matrix cell (girls soccer,
  tennis, XC, volleyball, boys soccer, basketball, girls lacrosse, boys swimming); Honors "five
  NCISAA state runners-up" names volleyball and girls lacrosse, both in the matrix; Ellington
  "23–11" and "won 23 games" match the '25–26 cell.
- DD bars: all three cumulative bars and the 2019–20 peak recomputed (records and pct).
- Carmel bars: 37–18–1 (.670), 50–32 (.610), 26–22–1 (.541) recomputed from the record's seasons;
  2025–26 girls soccer 14–5 matches the matrix cell; the 26–3 and 14–1 highlight bars match cells
  and season detail.
- Carmel pipeline: 20 / 6 D1 / 1 P4; "four of the six D1 are basketball", "six tennis signees in the
  classes of 2024 and 2025", D2/D3 reality-check lists, all recounted from the 20-row roster.
- Carmel MS courses vs Arts card (MS Band · Choir · Ignite · Art · Theatre; Ignite Praise Band 7–8)
  and vs Faith (Ignite the Sound Gr 6; Bible Study Gr 8; Christian Leadership 6–7 with the "pages
  give both" ask still true, since the core page links the 2024-25 guide).
- Compare: `artsMatrix.ts` Carmel cells against the Arts card; no Compare cell restates 46/47 MS
  courses or any changed bar figure. GD `collegesTotal` change is formatting only (231 unchanged).
- GD Winning Record: 15 titles = 4 + 4 + 3 + 2 + 1 + 1; "five in 2021–22"; roster note vs tile.

## Files touched

- `source-material/sports/carmel-christian/Carmel Christian - Sports - Redesign Research 2026.md`:
  appended `### Re-verification 2026-12-06 (plan consistency8, self-scan)` under its existing
  `## Method` (CAR-X1 evidence).

## Settled, skipped

- **S3** (GD camp care period): values unchanged.
- **S6** (Carmel after-care cell '$245/mo', '≈$2,205/yr'): unchanged.
- **S10** (GD iGEM, ≥9): unchanged.
- **S11** (GD undated college list; 231, 2 / 8, 6 / 17, ask in place): unchanged.
- **S1, S8**: no instance on these pages (no school at 75 / 75; no Notre Dame row).
- **R8 rows**: DD teams 35/33, students, institutions 2/70/278; GD teams 19/7/5/20, camps 1/27,
  seniors 1/35/18, institutions 2/231, students 11/510, ensembles 2/3.
- S2, S4, S5, S7, S9, S12, S13, S14: no instance.
