# Consistency rescan 8: Cannon (main 63f1ca31, 2026-12-06)

Page lines (`L<n>`) are lines of `scratchpad/c8/pages/cannon.txt`. Cannon data changed since round 7 (7c1350bb) only in: `sportsPrograms/cannon.ts` (CAN-W2/W3/W4/W8 wording, the new Girls Track & Field matrix row, and the three-season win-% bars with `period`), `summer/cannon.ts` (CAN-W1 intro, five CAN-W7 day labels), `collegeSupportPrograms/cannon.ts` (`collegesTotal` bold markup only), the shared Cup headline (`headlineNeverTied`, `bestFinishSeasons`), `src/content/sports/cannon.json` and the Redesign Research record. Cannon's blocks in `metricValues.ts`, `courseOfferings.ts`, `clubCatalog.ts`, `clubClusters.ts`, `artsMatrix.ts` and `financialAidReports.ts` did not change. Lines have shifted about +5 against round 7's dump from L1150 down.

## Part 1: regression check of round 7

**56 Cannon rows (round 7's 8 new rows + the 48 it carried): 54 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL / REGRESSED · 2 UNCHANGED BY DECISION.**

| id | status | where (page line or file:line) | note |
|---|---|---|---|
| CAN-W1 (X2) | RESOLVED | L2180, L2183; `summer/cannon.ts` L27 | "76 of the roughly 180 camp titles are listed below"; agrees with the headline "roughly 180 distinct titles" (L2179) and the "76 of 76 camps" chip. "76 of the 251" is in 0 page lines |
| CAN-W2 | RESOLVED | L1178; `sportsPrograms/cannon.ts` L273 | "strongest recruiting signal is in girls basketball … Brooke Busby (’27), a current senior, has committed to Princeton". Agrees with L1162 ("Six current seniors"), the '27 roster row and tile L857 |
| CAN-W3 | RESOLVED | L1230, L1238, L1242 | Kicker "Girls Basketball, since 2015–16"; bio "taking the girls job in 2015–16"; ledger "since 2015". The record's Drakeford quote ("eleventh season at Cannon … sixth season as Director of the girls basketball program … five seasons with the Cannon boys") is consistent with a 2015–16 start if that undated page is from 2020–21 (5 boys + 6 girls = 11), so no new conflict |
| CAN-W4 | RESOLVED | L1219–1220, L1223–1225 | "A former college head coach with 500+ career wins"; tile "500+ · career wins — 344 college, 156 high school" (344 + 156 = 500) |
| CAN-W5 | RESOLVED | L894–895; L930–931; Compare `cup-best` qual | "Best finish: 4th in NCISAA 4A, in 2020–21 and 2023–24." Table 4th in 2020–21 (463.75) and 2023–24 (370); tile "463.75 peak score (2020–21)"; qual "Also 4th in 2020–21" (unchanged by design) |
| CAN-W6 (X1) | RESOLVED | L1145–1149 | Girls Track & Field: — / — / RUNNER-UP, note "Second at the 2026 NCISAA meet, 112 points to Durham Academy’s 123". Agrees with "girls XC and girls track (Durham Academy)" under What they didn't win (L1150). The Cup "Where Cannon's points come from" list (L1091–1097) still leaves girls track out, by the record's documented list rule (a title or two runner-up years), so not a conflict |
| CAN-W7 (X3) | RESOLVED | L2190, L2330, L2400, L2407, L2575 | The five rows read "Mon–Fri · Mon–Thu in Week 2", and each desc names the four-day week. Rows that run only in Week 2 already read "Mon–Thu" |
| CAN-W8 (X4) | RESOLVED | L1192 | "…not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until these athletes sign. They are counted in Current seniors committed." Agrees with tile L857 (6) and funnel 23 / 12 / 4 |
| CAN-3 / S4 | UNCHANGED BY DECISION | L2179; Compare `summer-camps` | 251 unchanged everywhere (settled S4) |
| CCD-S2 (Cannon, four rows with no recorded Week 2 price) | UNCHANGED BY DECISION | L2482–2488 (Veterinary Science) and the Exploradores, Watercolor Wonders and Irish Dance rows | Values unchanged; their descs do not name the four-day week, so they correctly stayed "Mon–Fri" under X3 |
| CAN-V1, X1/PD-V2 (Cannon), CAN-U1–U9, plan 5a extras, plan step 6, X1 (r1), X2 (r1), X4 (r1), CAN-13–16, CAN-24, CCD-R5 (Cannon), CAN-R1, CAN-R2, CCD-S2 (priced rows), CAN-T1–T17, r4 X2, r4 X4, r4 X7, r4 CC-T16/S8 (Cannon) — 46 rows | RESOLVED (still) | Re-found in today's dump: "Students with Scores 3+" and the 90.16% ask; "lowest of the six in Fall 2026" / "highest of the six in Fall 2026"; "sets every arts course at an academic level" (L833–834); Fifteen Blumey (L735, L768); "ages 14 to 17"; "four weeks running"; "no paid care program"; 31 classes; "$69 a month" (L1967, L2148); "$600–1,200" and "$0–500" (L2807–2808); "Shown here as 101"; "JrK–Gr 4"; "no price for any trip abroad" (L391); "every one of the 24 Upper School arts courses" (L710–715); "All eleven" music courses (L771); Twelve honor societies (L628); "Six current seniors" (L1162); D1 bars 5 + 2 + 2 + 1 + 1 + 1 = 12 (L1166–1172) | None of these rows' data files changed except Sports and Summer, which were recounted (see Checked). No regression |

## Part 2: new findings

**1 finding: C 1.** None is UX-GATE or CHROME. It was not caused by round 7's fixes, but the three-season bars added this round make it easier to misread.

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CAN-X1 | Cannon (pattern; Covenant Day, Davidson Day and Charlotte Catholic already date theirs) | Sports › Winning Record, state-title matrix notes | Boys Basketball note "Second in CISAA at 8–2; lost the 4A quarterfinal at Carmel Christian" (L1135–1139; `sportsPrograms/cannon.ts` L167) and Football note "Playoff 2nd round; beat Charlotte Latin 40–21, lost to Providence Day" (L1140–1144; L176) carry no season, on rows that span '23–24 to '25–26 | Directly beneath, the new bar reads "Boys Basketball 2023–24 to 2025–26 · 3 seasons 56–35 (.615)" (L1154), so an undated "8–2" sits beside a three-season record. Both notes are 2025–26 facts: the record's matrix table puts them in the 2025–26 column (`source-material/sports/cannon/Cannon - Sports - Redesign Research 2026.md` L46: "16–13 (8–2 CISAA, 2nd)"; L47: football "— | — | Playoff 2nd round") | C (year label, sweep item 6) | Internal; the committed record dates both to 2025–26. No live fetch (cannonschool.org answers scripted fetches with 403) | `sportsPrograms/cannon.ts` L167: "2025–26: second in CISAA at 8–2; lost the 4A quarterfinal at Carmel Christian". L176: "2025–26: playoff 2nd round; beat Charlotte Latin 40–21, lost to Providence Day". Data only (extracted prose: Phase 2 translates it) |

## Part 3: R8 triage

- Cannon · students 300 / 195 / 40 / 3 / 9: settled, values unchanged (skipped).
- Cannon · seniors 105 / 26: settled, values unchanged (skipped).
- Cannon · institutions 344 / 23 (new in round 7, triaged not a conflict): **gone** from today's report. No new Cannon group.

## Checked and consistent

- **Win-% bars (new this round):** 74–20 = 23–7 + 26–7 + 25–6 (.787, matrix cells agree); 45–24 = 23–2 + 15–8 + 7–14 (.652); 56–35 = 25–10 + 15–12 + 16–13 (.615); 30–31 = 19–3 + 7–12 + 4–16 (.492). Every percentage recomputed. Matrix 2023–24 cells 23–2 (volleyball) and 19–3 (boys lacrosse) agree with the bars' first seasons and with Season-by-season detail (L1158–1159). Boys basketball's 15–12 and 16–13 sit on NONE cells and do not render, so the page shows no competing figure. The source record's Method entry (2026-12-06) gives the same per-season splits. The old ".920 / .864 / 31–25 (2 YRS)" figures survive only in the research record L57 and the sports content chunk, neither of which renders on the page (0 page lines).
- **Matrix vs Cup point sources (R13 shape):** girls basketball 2024/2025/2026, volleyball 2023, boys lacrosse 2024, softball runner-up 2024 and 2026 all have matching cells; girls track 2026 now has its row.
- **Cup card:** tied headline (above); six season totals and places; 0 / 6; −285; 230 spring points; 2025–26 term split 80 + 97.5 + 230 = 407.5.
- **College Pipeline:** 29 roster rows, 6 '27 rows excluded → 23; D1 12 (4 P4); bars 5/2/2/1/1/1; "Eight of the twenty-three", "five of the twelve", Class of 2024 lacrosse 7 with 5 D1; boys basketball "East Carolina, two Division III colleges and a junior college"; all-state "as a sophomore" (Class of '28 in 2025–26).
- **Coaching:** 344 + 156 = 500; "20 yrs … 344–236"; Drakeford "4 state titles in six years" (2021, 2024–26) and "3 consecutive championships, 2024–26"; ledger years.
- **Sports Offered:** 47 chips = 17 + 12 + 18; 20 varsity = 7 + 5 + 8.
- **Summer:** 76 rows; all 14 rows that run in Week 2 checked: 10 state the four-day week in their desc and carry a "Mon–Thu" label (the five X3 rows plus five Week-2-only rows); 4 do not state it and stay "Mon–Fri" (CCD-S2, unchanged by decision).
- **College Support:** 352 colleges in the list = "352 institutions" (L1334) = headline "352 colleges" (L1307); the bold-markup change renders as plain "bold".
- Compare cells for Cannon unchanged since round 7, which checked them all.

## Files touched

None. No live fetch was needed; every finding was settled from the repo and committed records.

## Settled, skipped

- S1: Top-75 "75 / 75" and "45 / 75" (College Support buckets; Compare L649/L699 of `metricValues.ts`).
- S4: "251 camp-week offerings" L2179; Compare `summer-camps` 251.
- S8: Power 4 definition naming Notre Dame (L1165); Kroll row P4 (L1190).
- R8 table: Cannon students 300/195/40/3/9 and seniors 105/26.
