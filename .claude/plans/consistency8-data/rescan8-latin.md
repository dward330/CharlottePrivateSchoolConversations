# Charlotte Latin: consistency RESCAN #7, plan consistency8 (2026-12-06, main 63f1ca31)

I read the page dump (`pages/charlotte-latin.txt`, 3,076 lines, the same line numbering as round 7's dump) from top to bottom. Since round 7's scan (7c1350bb), Latin's data changed in only two places: `sportsPrograms/charlotte-latin.ts` (LAT-W1, the three-season win-% bars and their `period`) with its research record and content chunk, and `collegeSupportPrograms/charlotte-latin.ts` (`collegesTotal` now wraps "bold" in `**…**`). I traced both and every restatement. All 55 Latin Compare cells and quals were dumped and read against the page. The College Pipeline roster, the Top 6 NC card, the acceptance list (337 rows, 132 `enrolling`) and the bucket names were recounted from the data modules. Page lines are `L<n>`.

## Part 1 — regression check

**Rows checked: 93 distinct IDs (round 7's 90 plus LAT-W1, X1 for Latin, and the R8 `all-commits-2426` parser item). 86 RESOLVED, 0 NOT RESOLVED, 0 PARTIAL / REGRESSED, 1 UNCHANGED BY DECISION (LAT-T5), 6 n/a.** Settled rows (S1, S2, S13, S14) are under "Settled, skipped". LAT-U9 and LAT-U15 stay counted RESOLVED (now S14, S13).

### Round-7 findings (consistency7, PR #566)

| id | status | where | note |
|---|---|---|---|
| LAT-W1 | RESOLVED | L1313–1317, L1336–1341, L1343; `sportsPrograms/charlotte-latin.ts` ~L180–232 | Field hockey runner-up cell "19–5–1" (the school's own final record). Bars, each "2023–24 to 2025–26 · 3 seasons": Volleyball 58–17 (.773), Field Hockey 48–20–1 (.703), Girls Basketball 52–28 (.650), Baseball 44–31 (.587), Football 17–14 (.548), Boys Basketball 45–38 (.542). Recomputed: 12–9 + 17–6 + 29–2 = 58–17, 58/75 = .773; 14–6 + 15–9 + 19–5–1 = 48–20–1, (48 + 0.5)/69 = .703; 44/75 = .587; 17/31 = .548; 45/83 = .542. Highest first holds. The volleyball season detail (L1343: "12–9 … then 17–6 … then 29–2") and the coaching ledger (L1432 "29–2 in 2025–26") agree with the bar. 42–19, 60–19, 17–15, 44–31–1, 17–5, 13–11, 18–6, 11–8, 16–5, 41–19, .689 and .759 appear 0 times on the page and in Latin's Compare cells. The research record's section-2 summary still prints ".706" (see LAT-X1). |
| X1 (Latin) | n/a, consistent | L1252–1260 vs L1270–1333 | Latin was not in X1. R13 now gates matrix vs Cup point sources; every Latin point-source year inside '23–24 to '25–26 has its STATE or RUNNER-UP cell. |
| R8 parser (`all-commits-2426`) | RESOLVED | `r8.txt` L77–98 | Latin's "institutions 337 / 63" group is gone; only the six settled groups remain. |
| CAN-W5 template (Latin side) | consistent | L1053–1054; Compare `cup-best` qual | "Best finish: 2nd in NCISAA 4A, in 2021–22, 2022–23, 2024–25, and 2025–26" matches the table (L1112–1117) and `cup-titles` qual. |
| Acceptance footer (`**bold**`) | consistent | L1523; data `collegesTotal` | 337 = list rows; 132 `enrolling` rows = headline L1496–1497 and tile L1500. |

### Round-6 rows (consistency6)

| id | status | where | note |
|---|---|---|---|
| LAT-V1 | RESOLVED | L1017, L1024–1025 | "200 NCISAA state titles through spring 2026"; tile "through 2025–26". "21 sports" 0. |
| LAT-V2 | RESOLVED | L1365 | "twelve state titles"; "eleven" 0. |
| LAT-V3 | RESOLVED | L1319–1333 | Three runner-up rows, no records. |
| LAT-V4 | RESOLVED (rolled) | L1872, L1891, L1898 | Fall 2026 low/high chips dated, tie named. |
| LAT-V5 | RESOLVED | L887, L911, L996, L1001 | "backstage/technical course" 0. |

### Round-5, round-4 and older rows

Data for Admissions, Course Offerings, Global Exposure, Clubs, Arts, After School, Summer and Financial Aid is unchanged since round 7's scan; each row was re-read at round 7's line (the numbering is identical).

| id | status | where | note |
|---|---|---|---|
| LAT-U1 | RESOLVED | L63, L69, L106–112, L2969 | CAIS dates, $300. |
| LAT-U2 | RESOLVED | L29, L31, L84, L94, L2979 | "1–12" and "1 through 12" 0. |
| LAT-U3 | RESOLVED | L54 | Two dated events. |
| LAT-U4 | RESOLVED | L3054 | Deposit comes off tuition. |
| LAT-U5 | RESOLVED | L2967 | = planner L2147–2176 and Q8 L3067. |
| LAT-U6 | RESOLVED | L1973 | Two academies + The Citadel; data has Naval and Air Force (both `enrolling`) and The Citadel. |
| LAT-U7 | RESOLVED | L916–938 | Six ledger rows. |
| LAT-U8 | RESOLVED | L874–875, L940–941 | "per division" 0. |
| LAT-U9 | RESOLVED (S14) | L1964 | — |
| LAT-U10 | RESOLVED | L827 | 28 in April 2024. |
| LAT-U11 | RESOLVED | L799, L810 | 3,396 both. |
| LAT-U12 | RESOLVED | L1334 | "In 2025–26: …". |
| LAT-U13 | RESOLVED (rolled) | L1866, L1872 | Fall 2026. |
| LAT-U14 | RESOLVED | L2397 | "Age" filter. |
| LAT-U15 | RESOLVED (S13) | L1968, L2092 | — |
| X2 (r5) | RESOLVED | L1263 | Fall 2026 girls tennis title outside the Cup window. |
| LAT-T1 / P-CO2 | RESOLVED | L2932, L2965 | Two pages, two years. |
| LAT-T2 | RESOLVED | L2114, L2128, L2208, L2367, L2378 | Attributed. |
| LAT-T3 | RESOLVED | L2961, L3062 | Talons. |
| LAT-T4 | RESOLVED | L3009 | Plus Fund. |
| LAT-T5 | UNCHANGED BY DECISION | L2986–2987 | Dropped in round 4. |
| LAT-T6 | RESOLVED | L3058 | — |
| LAT-T7 | RESOLVED | Compare `aftercare-cost` qual | No comparison. |
| LAT-T8 | RESOLVED | L870, L872; Compare | 1 AP, 3 ensembles. |
| LAT-T9 | RESOLVED | L900 | 59 for 2026 only. |
| LAT-T10 | RESOLVED | L916 | Six years. |
| LAT-T11 | RESOLVED | L1001; Compare `ensembles` qual | Acapella Club. |
| LAT-T12 | RESOLVED | L772, L786 | — |
| LAT-T13 | RESOLVED | L730 | 7+5+4+4+3+2 = 25. |
| LAT-T14 | RESOLVED | L796 | — |
| LAT-T15 | RESOLVED (as ruled) | L2898 | — |
| LAT-T16 | RESOLVED | L2877 | — |
| LAT-T17 | RESOLVED | L2740 | — |
| LAT-T18 | RESOLVED | L996–1001 | "across multiple years" 0. |
| P-R1 … P-R6, P-CO1, P-LINKS, P-RF3, P-LR1, P-LR2 | RESOLVED | FA L2976–3012 | Unchanged. |
| X1–X9 (r4) | RESOLVED / n/a | — | X2 (L900, L938), X4 ($1,530 / 15 = $102, L2902–2906), X5, X6 (L1973), X7 agree; X1, X3, X8, X9 n/a. |
| Seed 1 / LAT-1a / LAT-1b | RESOLVED | L146, L239, L1979; Compare qual | 24 vs 23, attributed. |
| Seed 2 / LAT-2 | RESOLVED | L1488, L1517 | 18+16+16+12 = 62. |
| Seed 3 / LAT-3 | RESOLVED | L2147–2176, L2967 | — |
| Seed 4 / X3 (r1) | RESOLVED | L1494, L2016 | 151 ÷ 4. |
| Seed 5 / X1 (1b) | RESOLVED | L1350–1363 | 63 / 22 / 8; D1 bars 8+4+3+2+1+1+1+1+1 = 22; P4 = 4 swim + 2 lax + golf + football = 8. |
| Seed 6 / X2 (r1) | RESOLVED | L2395 | 66 of 169, 104 offerings. |
| Seed 7 / LAT-5 / X4 (r1) | RESOLVED | L239 | 105 entries. |
| Seed 8 / LAT-8a, LAT-8b | RESOLVED | L885, L944–946 | — |
| LAT-6 | RESOLVED | L239–240 | 11 chips + Drama/Music shared + Online = 13. |
| LAT-7 | RESOLVED | Summer | Unchanged. |
| LAT-9 / LAT-10 | RESOLVED | L728–729; Compare qual | 22 + 3. |
| LAT-11 | RESOLVED | L1252–1260 | — |
| LAT-12 | RESOLVED | L1027, L1036, L1042 | 9 + 6 + 9 = 24. |
| LAT-13 | RESOLVED | L2101–2102 | $930; $9,300 / yr. |
| X5 (r1) | RESOLVED | L2940–2943 | — |
| LAT-R1, LAT-R2 | RESOLVED | L66, L71, L2979; L1051 | — |
| X6, X7 (1b) | n/a | — | — |

## Part 2 — new findings

One finding, in a research record only. Nothing new on the rendered page.

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| LAT-X1 | Latin | Sports research record (not rendered; LAT-W1 restatement) | "field hockey 48–20–1 (.706)" (`source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md` L61, section 2; regenerated into `.claude/docs/sports/charlotte-latin.md` L1029 and the sports content chunk) | Card: "Field Hockey … 48–20–1 (.703)" (page L1337; `sportsPrograms/charlotte-latin.ts` bar `pct: 0.703`), and the same record's own Method note "(48 + 0.5) ÷ 69 = .703 (was .706)" (L317) | A | Internal arithmetic. The school's page prints "19-5-1" for 2025–26 (re-read in round 7). The last implement note moved the bar to ties-counted-half but left the section-2 summary at .706. The same table (L45–46) also still shows Girls Lacrosse '24–25 "RUNNER-UP" and Boys Swimming '24–25/'25–26 "2nd \| 2nd", which the card shows as SEMIFINAL 12–8 and RUNNER-UP 336 pts / "—". The Cup Standings record already records both corrections. The content chunk does not render on the school page: "best story in the data" and "Three-year win" appear 0 times in the dump. | Record L61: ".706" → ".703". Optional: L45 '24–25 "RUNNER-UP" → "SEMIFINAL 12–8"; L46 '25–26 "2nd" → "not confirmed". Re-run ingest. No app, overlay or locale change. Not UX-GATE, not CHROME. |

## Part 3 — R8 triage

`r8.txt` holds Latin's six groups with exactly the settled numbers. Nothing new; the round-7 "institutions 337 / 63" group is gone (R8 now skips `all-commits-2426`).

- teams 66 / 34, camps 232 / 169, seniors 1 / 151 / 38, students 12 / 1500 / 20 / 22 / 5, AP 24 / 23, ensembles 12 / 3: settled rows, skipped.

## Checked and consistent

- **Winning Record (LAT-W1 restatements):** "Eight NCISAA state championships in three seasons" = 8 STATE cells (golf 3, wrestling 2, girls lacrosse 1, swimming 1, girls golf 1). Girls lacrosse cells were re-read live on the school's site: 2023-24 "Overall 15-3", 2024-25 "12-8", 2025-26 "10-13". All three match L1287–1292, so the 2026 runner-up record is season-ending, not from a bracket. Volleyball 29–2 is restated identically at L1311, L1343 and L1432. The didNotWin list agrees with the matrix ("field hockey … (Charlotte Country Day)", "volleyball (North Raleigh Christian)", "boys swimming (Cary Academy)"). Every bar carries its period.
- **College Pipeline:** 63 / 22 / 8 across the tiles (L1008–1013), funnel, headline and Compare. D1 bars sum to 22. "Swimming alone … eight Division I … four Power 4" and "six of the eight Power 4" were recounted from the roster. The '27 row is uncounted, so "64 of 64" holds, and `seniors-committed` is 1.
- **College Support:** 337 rows and 132 `enrolling` rows (L1496–1501, L1523, L2089). "Six with a 2024–26 enrollee (all but Princeton); absent Columbia" holds, and so does "Ivy Plus — absent Columbia, Johns Hopkins and Caltech". Nine UNC-system campuses carry the asterisk (L1972), and the data's nine `enrolling` campuses match. A&T and NCCU are listed without the asterisk. None of the six named missing Power Four schools is on the list. P4 split 18+16+16+12 = 62. Grades: 524/833 = 63%, 457/806 = 57%. AP: 92% and 75% of 833, which equals 625. National Merit: 12 > half of 20. "nine people for 151 seniors". Top 6 NC card: 354/783 = 45.2%, 18/56 = 32.1%, and the 5-yr columns agree with the Compare cells 43 / 32 / 100 / 100 / 62 / 100%.
- **Sports Offered / Cup / Coaching / Facilities:** 9 + 6 + 9 = 24 varsity. The Cup best-finish headline names all four tied seasons. "Eighteen … Cups, most recently in 2019" vs 0 / 6 since 2020–21. Gyms, courts, fields, trainers and S&C each appear twice with equal values.
- **Global Exposure:** 8 + 5 + 7 + 2 = 22 trips. Seven sister schools on four continents. "Five visiting" = Italy, Hilton, St. Anne's, Argentina and France. The eight 2026–27 programs are 6 Upper School and 2 Middle School. The seven homestay tags equal Compare `travel-homestays` 7. Compare countries (10) and continents (4) agree.
- **Clubs, Arts, Course Offerings, Admissions:** chips sum to 25. The Academic & Competitive card lists six programs. Honor societies are 2 + 1. Five 2026-27 productions. Ensembles 3, with 1 AP. MS 23 + 6 = 29. The 13-day TK/K lead.
- **After School, Summer, Financial Aid:** $930 = $4,650 / 5. $2,950 and $9,300 a year. 85 minutes from 1:30 to 2:55. ≈$33 per afternoon. Super Care $195 = $70 + $150 − $25. $1,530 = 3 × $495 + $45, and $1,530 / 15 = $102. 14 components: 8 priced, 6 unpriced (43%). Run totals $469,800 and $251,600 recomputed. The seven meters average 75%. 36 students and 17 endowed scholarships appear three times.
- **Compare:** all 55 Latin cells, notes and quals.
- **Looked at, not reported (for the parent's judgment):** NCISAA 2024–25 Division I softball (https://archives.ncisaa.org/index.php?sport=21&years=2024-2025, read today) has Latin losing the best-of-three final to Charlotte Christian ("Game 1 - Charlotte Christian 3, Charlotte Latin 2", "Game 2 - Charlotte Christian 3, Charlotte Latin 1"). So Latin was the 2024–25 softball runner-up. The Winning Record matrix has no softball row, and no other part of the page mentions it, so there is no value conflict. The matrix's inclusion bar is uneven: it shows volleyball and field hockey runner-ups that are also off the Cup point list, but leaves softball out. R13 cannot see this, because it checks only Cup point sources, and the Cup Standings record lists softball 2025 as "confirmed but left off". If the user wants every runner-up finish in the window on the matrix, the change is one appended row (`Softball`: NONE, RUNNER-UP, NONE, no record, note "Lost the 2025 final to Charlotte Christian"), with Phase 2 for one note. Charlotte Christian's page (L1531 "Girls Softball State champions 2021, 2022, 2025") agrees with the bracket.

## Files touched

- `source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md`: appended `### Re-verification 2026-12-06 (plan consistency8, self-scan)` at the end of the file, under the existing `## Method`. It covers the girls lacrosse schedule pages, the 2024–25 softball bracket, and the stale .706 note. Team records only. No student is named.

Fetched with curl (HTTP 200, no redirects): clshawks.com womens-lacrosse schedule 2023-24, 2024-25 and 2025-26; archives.ncisaa.org softball 2024-2025. Saved under `scratchpad/c8/fetch-lat/`.

## Settled, skipped

- S1: L1482–1484, L1513–1514 ("73 / 75"); Compare `bucket-nu75` qual.
- S2: L2393–2395 (232 / 169), L2880 ("89 of the 232"); Compare `summer-camps` 232 and qual.
- S13: L1968 ("older Learning Resources guidelines"), L2092 ask, L2948 "Fourteen confirmed components".
- S14: L1964.
- S8 (pattern): no Notre Dame row on Latin's roster.
- R8 rows: Latin teams, camps, seniors, students, AP, ensembles (Part 3).
