# Charlotte Latin: consistency RESCAN #8, plan consistency9 (2026-12-07, main a021aaa7)

Page dump `pages/charlotte-latin.txt` (3,081 lines). Diffed against round 8's dump
(`000993610655/scratchpad/c8/pages/charlotte-latin.txt`, 3,076 lines): the **only** rendered change is
the new Winning Record **Softball** row (L1334–1338: "Softball / — / RUNNER-UP / — / Lost the 2025 final
series to Charlotte Christian"). Every page line after L1333 is therefore round 8's line + 5. Latin's data
changes since 63f1ca31 are only `sportsPrograms/charlotte-latin.ts` (Softball matrix row + a 2025 softball
bracket source), the Sports Redesign Research record (LAT-X1 fix + Method entries) and its content chunk.
All 55 Latin Compare cells and quals were re-dumped from `metricValues.ts`; they are identical to round 8.

## Part 1 — regression check

**Rows checked: 94 (round 8's 93 plus LAT-X1). 87 RESOLVED, 0 NOT RESOLVED, 0 PARTIAL / REGRESSED,
1 UNCHANGED BY DECISION (LAT-T5), 6 n/a.** Because no Latin data outside Sports changed, every older row
holds at round 8's line (+5 where it sat after L1333); spot-read lines are listed.

| id | status | where | note |
|---|---|---|---|
| LAT-X1 | RESOLVED | `source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md` L45–46, L61 | ".706" → ".703"; girls lacrosse '24–25 now "SEMIFINAL 12–8"; boys swimming '25–26 "—". ".706" appears 0 times in the record's section 2. |
| Softball runner-up (round 8 "looked at, not reported"; user ruling 2026-12-06) | RESOLVED | L1334–1338; `sportsPrograms/charlotte-latin.ts` ~L227–234 | Row appended; cell RUNNER-UP for '24–25, NONE either side; note matches the NCISAA bracket (re-read today, see Part 2). `didNotWin` L1344 "softball (Covenant Day)" for 2025–26 agrees with the NONE cell. Charlotte Christian's matrix ("Swept Charlotte Latin for the 2025 D1 title", STATE '24–25) agrees. |
| LAT-W1 | RESOLVED | L1313–1318, L1341–1346, L1348, L1437 | Bars and periods unchanged; volleyball 29–2 restated identically. |
| X1 (Latin), R8 parser, CAN-W5 template, acceptance footer | RESOLVED / consistent | L1252–1260; L1053–1054; L1528 | Unchanged. |
| LAT-V1 | RESOLVED | L1017, L1024–1025 | — |
| LAT-V2 | RESOLVED | L1370 | "twelve state titles". |
| LAT-V3 | RESOLVED | L1319–1333 | — |
| LAT-V4 | RESOLVED | L1877, L1896, L1903 | L1877 "18 of 56 in Fall 2026, the lowest of the six that year". |
| LAT-V5 | RESOLVED | L887, L911, L996, L1001 | — |
| LAT-U1 … LAT-U15 | RESOLVED (U9 = S14, U15 = S13) | round-8 lines +5 after L1333 (U6 L1978, U9 L1969, U13 L1871/L1877, U14 L2402, U5 L2972) | Data unchanged. |
| X2 (r5) | RESOLVED | L1263 | — |
| LAT-T1 … LAT-T18 (except T5) | RESOLVED | round-8 lines +5 (e.g. T3 L2966/L3067, T4 L3014, T6 L3063, T9 L900, T13 L730) | Data unchanged. |
| LAT-T5 | UNCHANGED BY DECISION | L2991–2992 | Dropped in round 4. |
| P-R1 … P-R6, P-CO1, P-LINKS, P-RF3, P-LR1, P-LR2 | RESOLVED | FA L2981–3017 | Unchanged. |
| X1–X9 (r4) | RESOLVED / n/a | — | As round 8. |
| Seeds 1–7, LAT-1a/1b, LAT-2, LAT-3, LAT-5 … LAT-13, LAT-R1/R2, X1–X7 (r1/1b) | RESOLVED / n/a | round-8 lines +5 | Data unchanged; Compare cells identical. |

## Part 2 — new findings

One finding, in a research record only. Nothing new on the rendered page.

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| LAT-Y1 | Charlotte Latin | Sports research record, section 2 "Winning Record" matrix (not rendered; restatement of round 8's Softball row) | Record table (L40–52) has 10 programs and **no Softball row** (`source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md`) | Card matrix: "Softball / — / RUNNER-UP / — / Lost the 2025 final series to Charlotte Christian" (page L1334–1338; `sportsPrograms/charlotte-latin.ts` ~L227–234). The same record's Method (2026-12-07 implement entry) documents the row. | A (record) | https://archives.ncisaa.org/index.php?sport=21&years=2024-2025 (curl, HTTP 200, today): "Game 1 - Charlotte Christian 3, Charlotte Latin 2", "Game 2 - Charlotte Christian 3, Charlotte Latin 1". The card is right; the record's summary table lagged, the same shape as LAT-X1. | Append to the record's section 2 table: `\| Softball \| — (quarterfinal) \| RUNNER-UP \| — (quarterfinal) \|`. Re-ingest. No app, overlay or locale change. Not UX-GATE, not CHROME. Low priority. |

## Part 3 — R8 triage

`r8.txt` holds Latin's six groups with exactly the settled numbers, identical to round 8's report. No new
group.

- teams 66 / 34, camps 232 / 169, seniors 1 / 151 / 38, students 12 / 1500 / 20 / 22 / 5, AP 24 / 23,
  ensembles 12 / 3: settled rows, skipped.

## Checked and consistent

- **Softball row restatements:** "Eight NCISAA state championships in three seasons" (L1262–1263) still = 8
  STATE cells (no softball title). No runner-up count is stated anywhere on the page or in Compare, so the
  new RUNNER-UP cell moves no figure. `didNotWin` (L1344) names Covenant Day for 2025–26 softball, matching
  NONE. Sports Offered lists varsity softball (L1047, L1086). The Cup "Where Charlotte Latin's points come
  from" list (L1252–1260) omits softball; that list is the Cup ledger's point sources and the Cup
  Standings record (L93) still says softball 2025 is "confirmed but left off", so it is consistent (same
  pattern as volleyball and field hockey runner-ups). The win-% bars have no softball bar, and no
  softball record is shown (bracket seed records are pre-final, correctly omitted).
- **Cup:** 277.5 + 205 + 207.5 = 690 (Latin), 222.5 + 200 + 270 = 692.5 (PD) = `cup-finish` qual.
- **Compare:** all 55 Latin cells and quals, identical to round 8 and re-read against the page.
- Everything else as round 8 (data unchanged): College Pipeline 63 / 22 / 8, College Support 337 / 132,
  Global Exposure 22 trips, Clubs 25, Arts, Course Offerings, Admissions, After School, Summer, Financial Aid.

## Files touched

None. (The softball bracket was re-fetched to `scratchpad/c9/fetch-lat/sb2425.html`; the same quote is
already recorded in the Sports Redesign Research record's 2026-12-07 Method entry, so nothing was appended.)

## Settled, skipped

- S1: L1487, L1519 ("73 / 75"); Compare `bucket-nu75` qual.
- S2: L2398–2399 (232 / 169), L2885 ("89 of the 232"); Compare `summer-camps` 232 and qual.
- S13: L1973 area ("older Learning Resources guidelines"), L2953 "Fourteen confirmed components".
- S14: L1969.
- S8 (pattern): no Notre Dame row on Latin's roster.
- R8 rows: Latin teams, camps, seniors, students, AP, ensembles (Part 3).
