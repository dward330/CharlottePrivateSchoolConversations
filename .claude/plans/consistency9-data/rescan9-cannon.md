# Consistency rescan 9: Cannon (main a021aaa7, 2026-12-07)

Page lines (`L<n>`) are lines of `scratchpad/c9/pages/cannon.txt`. Cannon data changed since round 8 (63f1ca31) only in: `sportsPrograms/cannon.ts` (three Winning Record matrix notes dated "2025–26: ": Softball ~L158, Boys Basketball ~L167, Football ~L176), the Sports Redesign Research record (a Method note on Providence Day's 24–7 → 27–5; "Nothing on this school's card changes"), `src/content/sports/cannon.json` (regenerated chunk; it does not render on the school page) and the sports overlays. Cannon's blocks in `metricValues.ts`, `summer/cannon.ts`, `collegeSupportPrograms/cannon.ts`, `courseOfferings.ts`, `clubCatalog.ts` and `financialAidReports.ts` did not change.

## Part 1: regression check of round 8

**Rows: CAN-X1 (round 8's one new Cannon row) + the 56 rows rescan8-cannon.md carried = 57. 55 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL / REGRESSED · 2 UNCHANGED BY DECISION.**

| id | status | where (page line or file:line) | note |
|---|---|---|---|
| CAN-X1 | RESOLVED | L1139, L1144 (+ L1134); `sportsPrograms/cannon.ts` L158, L167, L176 | "2025–26: second in CISAA at 8–2; lost the 4A quarterfinal at Carmel Christian", "2025–26: playoff 2nd round; beat Charlotte Latin 40–21, lost to Providence Day", plus the review's extra "2025–26: lost the D1 series to Covenant Day". Undated forms: 0 lines. Each new date agrees with its restatements: matrix '25–26 cells (16–13 boys basketball, softball RUNNER-UP "swept 7–5, 9–5"), "What they didn't win: In 2025–26 … softball, in the D1 series (Covenant Day)" (L1150), Cup "Girls Softball … runner-up … 2026" (L1095), and the research record's 2025–26 column |
| CAN-W1 (X2) | RESOLVED | L2179–2180 | "76 of the roughly 180 camp titles are listed below"; "76 of the 251": 0 lines |
| CAN-W2 | RESOLVED | L1178 | "Cannon’s strongest recruiting signal is in girls basketball … Brooke Busby (’27), a current senior, has committed to Princeton" |
| CAN-W3 | RESOLVED | L1230, L1238, L1242 | "since 2015–16" (kicker, bio); ledger "since 2015" |
| CAN-W4 | RESOLVED | L1219, L1223–1224 | "500+ · career wins — 344 college, 156 high school" |
| CAN-W5 | RESOLVED | L894–895, L930–931, L976, L979 | "Best finish: 4th in NCISAA 4A, in 2020–21 and 2023–24"; table 4th 370 (2023–24) and 463.75 (2020–21); Compare `cup-best` qual "Also 4th in 2020–21" |
| CAN-W6 (X1) | RESOLVED | L1145–1150 | Girls Track & Field RUNNER-UP 2025–26, "112 points to Durham Academy’s 123"; agrees with "girls XC and girls track (Durham Academy)" |
| CAN-W7 (X3) | RESOLVED | five "Mon–Fri · Mon–Thu in Week 2" rows (Adventure Camp, Baseball, Golf, Busy Bees, Music Tech) | Week-2-only rows read "Mon–Thu" |
| CAN-W8 (X4) | RESOLVED | L1192 | "…until these athletes sign. They are counted in Current seniors committed."; tile 6 (L856–857), funnel 23 / 12 / 4 |
| CAN-3 / S4 | UNCHANGED BY DECISION | L2172, L2178–2179; Compare `summer-camps` 251 | Settled S4, values unchanged |
| CCD-S2 (Cannon's four Week 2 rows with no recorded four-day price) | UNCHANGED BY DECISION | Veterinary Science, Exploradores, Watercolor Wonders, Irish Dance: dayLabel "Mon–Fri" | Values unchanged. Note for the rule-writer: R15 (shipped round 8) cannot see these rows, because Cannon's `weeks` are "Weeks 1, 2, 3" with no dated range; it is the decision, not R15, that keeps them |
| The 46 grouped rows (CAN-V1, X1/PD-V2 Cannon, CAN-U1–U9, plan 5a extras, plan step 6, X1/X2/X4 (r1), CAN-13–16, CAN-24, CCD-R5 Cannon, CAN-R1, CAN-R2, CCD-S2 priced rows, CAN-T1–T17, r4 X2/X4/X7, r4 CC-T16/S8 Cannon) | RESOLVED (still) | Re-found: "Students with Scores 3+" (L1817) and the 90.16% ask (L1903); "lowest of the six in Fall 2026" (L1709) / "highest of the six in Fall 2026" (L1730); "sets every arts course at an academic level" (L833–834); "Fifteen Blumey" (L735–736); "ages 14 to 17"; "four weeks running"; "no paid care program" (L1931); "31 classes" (L1978); "$69 a month" (L1967, L2148); "$600–1,200" / "$0–500" (L2807–2808); "Shown here as 101" (L104); "JrK–Gr 4"; "no price for any trip abroad" (L391); "every one of the 24 Upper School arts courses" (L710–711); "All eleven" (L771); "Twelve honor societies" (L628–629); "Six current seniors" (L1162); D1 bars 5+2+2+1+1+1 = 12 (L1169–1174) | None of these rows' data files changed this round. No regression |

## Part 2: new findings

**None.** Round 8's fix added only a season prefix to three notes; every restatement of those three facts agrees (see CAN-X1 above). No other Cannon data changed.

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — | — |

## Part 3: R8 triage

- Cannon · students 300 / 195 / 40 / 3 / 9: matches settled row, values unchanged (skipped).
- Cannon · seniors 105 / 26: matches settled row, values unchanged (skipped).
- No new Cannon group since round 8's report.

## Checked and consistent

- **Winning Record (changed this round):** dated notes vs matrix cells, didNotWin line, Cup point sources (softball runner-up 2024 = '23–24 cell, 2026 = '25–26 cell; volleyball 2023 and boys lacrosse 2024 = '23–24 STATE), "three titles in 2023–24" (girls basketball, volleyball, boys lacrosse). Bars recomputed: 74–20 (.787), 45–24 (.652), 56–35 (.615), 30–31 (.492). Volleyball "23–2 … both losses" = 2.
- **Wells Fargo Cup:** −285 (692.5 − 407.5); 80 + 97.5 + 230 = 407.5; Durham 217.5 + 50 + 220 = 487.5; lead row +15 / +2.5 / +7.5 / +12.5 / +17.5 / +1.25 all recomputed; 0 / 6; Compare `cup-finish` "5th of 17" (17 schools placed in 2025–26).
- **College Pipeline:** 29 rows, 6 '27 → 23; D1 12, P4 4; sport bars; "Eight of the twenty-three", "five of the twelve", Class of 2024 lacrosse 7 / 5 D1; six senior colleges listed; boys basketball "East Carolina, two Division III colleges and a junior college".
- **Coaching:** 344 + 156 = 500 (the school's Q&A, per the record's 2026-12-06 re-verification); Drakeford 4 titles in six years, 3 consecutive 2024–26.
- **Sports Offered:** 47 chips = 17 + 12 + 18; 20 varsity = 7 + 5 + 8; 14 named sports vs school's 13 (footnoted).
- **Course Offerings:** 14 AP + 13 AT (12 AT + the Post-AP math seminar) = 27 = Transcript tile and Compare; 101 rows + 3 = 104; 24 arts courses (7 visual + 3 theater + 11 music + 3 CDE), "All eleven" music.
- **Clubs:** filter chips 3+4+4+2+1+1+1 = 16; honor-society table 12 rows = "Twelve" = Compare qual "12 Upper School honor societies".
- **Global Exposure:** 3 + 2 = 5 trips; 11 ask questions; Compare countries 4 and continents 3 match the trip list; "$0–500" Winterm fee matches Financial Aid.
- **Learning Support:** 12 named staff = 4 + 1 + 2 + 5; service-group counts (8/4, 1/2, 4/0, 4/1, 0/1) recounted; 8 ask questions; College Support's "two named Upper School learning-support staff" = the tile's "two in the Upper School".
- **College Support:** 352 colleges; 58 `enrolling` rows = "58 institutions"; every named Class-of-2023 enrollment in the Verdict is an `enrolling` row; 11 HBCUs named = 11 / 107; SAT 1290–1410 / ACT 25–31 = Compare; ~26:1 = 105 ÷ 4. "The newest acceptance list covers 2024–26" (L1903) vs the 2022–2026 window: not a conflict (the window merges the 2022–24 and 2024–26 profile lists, per the data file's header).
- **After School:** $3,784 ÷ 10 = ≈$378/mo; ≈$21 per afternoon; 3.7× ($3,784 ÷ $1,018); $69 (2 × 3 h × $11.50); 31 Beyond the Bell classes (7 + 6 + 6 + 6 + 6); $15–$30 and $125–$240 fee ranges; per-class × meetings consistent within each weekday.
- **Summer:** $1,400 = 3 × $450 + $50; ≈$93/day; $90 combo = $110 − $20; Week 2 tiers $180 / $196 / $392.
- **Financial Aid:** $395,830 full run and $247,760 / $128,280 runs; YoY table; "5.5–8.5%", "8.5% and then 7.5%", "2–4.5%"; aid $2.7M → $3.0M ≈ 11%; $26,000 vs $32,070 = $6,070; 10 components, 4 unpriced = 40%; Grade 9 trip $400.
- **Compare cells:** every Cannon cell and qual read against the page; unchanged since round 8.

## Files touched

None. No live fetch was needed.

## Settled, skipped

- S1: "75 / 75" and "45 / 75" (L1293–1298, L1325–1327; Compare `bucket-nu75`, `bucket-lac75`).
- S4: "251 camp-week offerings" (L2172, L2178–2179; Compare `summer-camps`), values unchanged.
- S8: Power 4 definition naming Notre Dame (L1166); Notre Dame swimming row at P4 (L1190).
- R8 table: Cannon students 300/195/40/3/9 and seniors 105/26.
