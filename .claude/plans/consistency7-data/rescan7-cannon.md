# Consistency rescan 7: Cannon (main 7c1350bb, 2026-12-06)

Page lines (`L<n>`) are lines of `scratchpad/pages/cannon.txt`. Round 6's page dumps are not on disk, so every carried row was re-checked by finding its cited text in today's dump and its data file, not by line identity. Cannon data changed since round 6 (638a4d3e) only in: `artsPrograms/cannon.ts` (CAN-U7 headline), `sportsPrograms/cannon.ts` (funnel note, roster note, Evan Ingram D3 → JUCO), `collegeSupportPrograms/cannon.ts` (NC admit card rolled to Fall 2026 with Enrolled; CAN-V1 tile), `metricValues.ts` (NC rows, CAN-V1 note and qual, new `all-commits-2426`), `reviewSites.ts`, and the college-support, sports and read-reviews content chunks. Cannon's blocks in `courseOfferings.ts`, `financialAidReports.ts` and `clubCatalog.ts` did not change.

## Part 1: regression check of round 6

**48 Cannon rows: 46 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL · 2 UNCHANGED BY DECISION.** Round 6's one PARTIAL (CAN-U7) is now RESOLVED everywhere, the record included.

| id | status | where (page line or file:line) | note |
|---|---|---|---|
| CAN-V1 (r6) | RESOLVED | L1812; L1898; `metricValues.ts` `ap-performance` note and Cannon qual | Tile quotes the profile label "“Students with Scores 3+”, as the profile labels it (446 exams, 195 students, May 2026)". Qual: "It gives both 195 students and 446 exams, so its basis is not certain". Row note: "Cannon’s profile labels its figure a share of students but also gives an exam count, so its basis is not certain". Ask L1898 still "does the 90.16% count students or exams?" — all agree |
| X1 / PD-V2 (r6, Cannon) | RESOLVED | L1692, L1704, L1725 | Rolled to Fall 2026 and still dated: low "the lowest of the six in Fall 2026" on UNC-Chapel Hill (30.0%, 15 of 50, recomputed lowest); high "the highest of the six in Fall 2026, tied with UNC Greensboro" on East Carolina (20 of 20 and 5 of 5 both 100%; ECU carries it on the larger applied count). UNC Charlotte (96.0%) is no longer tied and no longer labelled. 0 undated labels |
| CAN-U7 (r6 PARTIAL) | RESOLVED | L833–834; `artsPrograms/cannon.ts` L346 | Headline now "An arts department that sets every arts course at an academic level — …", matching the point at L836. "weights the arts like academics" is in 0 page lines, 0 `src/` files and 0 Cannon arts records |
| CAN-U1 | RESOLVED | L553, L561, L582; Compare `us-organizations` qual | 16 of 16, Governance · 4; ≥21 = 9 + 12 |
| CAN-U2 | RESOLVED | L378 | Agrees with Clubs L568–569 |
| CAN-U3 | RESOLVED | L843 | Ask unchanged; agrees with L1822 |
| CAN-U4 | RESOLVED | L704; Compare `signature-recognition` | "15 Blumey finalists"; ledger 5 + 5 + 5 (L756–767) |
| CAN-U5 | RESOLVED | Compare `advanced-arts-coursework` qual | Agrees with L817 and L836 |
| CAN-U6 | RESOLVED | L743, L757 | Both titles, attributed |
| CAN-U8 | RESOLVED | L2310, L2429 | "ages 14 to 17"; "four weeks running" |
| CAN-U9 | RESOLVED | `sportsPrograms/cannon.ts` L212 | "2023 volleyball title" |
| Plan 5a extras (Cannon) | RESOLVED | L1926, L1973, L2146 | "no paid care program"; 31 classes; $15–$30 a class (Let's Get Organized $15 the low end), $125–$240 a session, recounted from the 31 rows |
| Plan step 6 (Cannon) | RESOLVED | L2801–2803 | "$300–$500", "$600–1,200", "$0–500" |
| X1 (r1, Cannon) | RESOLVED | L1163–1169 | D1 bars 5 + 2 + 2 + 1 + 1 + 1 = 12, recounted from the roster |
| X2 (r1, Cannon) | RESOLVED | L2175, L2178 | "76 of the 251" matches the 76 rows. But see CAN-W1: the 76 are titles and the 251 are camp-weeks |
| X4 (r1, Cannon) | RESOLVED | L28, L104, L106 | 104 / "Shown here as 101 entries" / 101 |
| CAN-3 | UNCHANGED BY DECISION | L2167, L2173; Compare `summer-camps` | S4; 251 unchanged everywhere |
| CAN-13 | RESOLVED | L860; L869 + L877 + L883 | 20 = 7 + 5 + 8 |
| CAN-14 | RESOLVED | L710–715, L771, L836 | 24 arts courses (21 rows + String I–IV); eleven music courses, recounted from Course Offerings L249–290 |
| CAN-15 | RESOLVED | L1962, L2143 | $69 a month |
| CAN-16 | RESOLVED | L2869, L2871 | Recomputed from L2927–2963 |
| CAN-24 | RESOLVED | L104 | |
| CCD-R5 (Cannon) | RESOLVED | L2875–2881 | Q1–Q7 contiguous |
| CAN-R1 | RESOLVED | L795 | |
| CAN-R2 | RESOLVED | L831 | |
| CCD-S2 (Cannon, priced rows) | RESOLVED | L2324, L2394, L2401, L2569 | Week 2 price stated in the description |
| CCD-S2 (Cannon, four rows with no recorded price) | UNCHANGED BY DECISION | L2477–2483, L2505–2511, L2582–2588, L2624–2630 | Values unchanged |
| CAN-T1 | RESOLVED | L1157 | Six seniors, Brown included; tile L856 and Compare 6 |
| CAN-T2 | RESOLVED | L1157 | "Miami signee and East Carolina, Elon and East Tennessee State commits" |
| CAN-T3 | RESOLVED | L2798–2808 | 10 components, no AP row |
| CAN-T4 | RESOLVED | L1964 | "prices many other items, down to a $98 AP exam" |
| CAN-T5 | RESOLVED | L391 | "$0–500 for a Winterm course … but no price for any trip abroad" |
| CAN-T6 | RESOLVED | L2145–2146 | Superseded by 5a; recounted |
| CAN-T7 | RESOLVED | L2716–2717 | No "only … among these five" claim |
| CAN-T8 | RESOLVED | Compare `aftercare-cost` qual and note | "at 2025–26 rates"; note "2026–27 rates, except Cannon’s 2025–26" |
| CAN-T9 | RESOLVED | L2760 | |
| CAN-T10 | RESOLVED | L2296–2300 | |
| CAN-T11 | RESOLVED | L48 | "JrK–Gr 4" |
| CAN-T12 | RESOLVED | L302, L363–364, L1880 | Attributed |
| CAN-T13 | RESOLVED | L1820, L1877, L1881; Compare `advanced-courses` qual | Attributed |
| CAN-T14 | RESOLVED | L1879 | "every senior" |
| CAN-T15 | RESOLVED | L628 | SNHS announced (2026) |
| CAN-T16 | RESOLVED | L1808, L1814, L1892, L1898 | Both 10th-grade limits stated |
| CAN-T17 | RESOLVED | L1963, L1972–1973 | |
| r4 X2 (Blumey census) | RESOLVED | L756–768 | |
| r4 X4 (camp days) | RESOLVED | L2183–2189, L2324 etc. | |
| r4 X7 (null Arts cells) | RESOLVED | Compare Arts rows | All four Cannon cells filled |
| r4 CC-T16 / S8 (Cannon) | RESOLVED | L1161, L1171 | Definition names Notre Dame |

## Part 2: new findings

**6 findings: A 3 · C 2 · D 1.** One is CHROME (CAN-W5). None is UX-GATE. None was caused by round 6's fixes. CAN-W1 has the same shape as round 1's X2 fix, which matched the row count, and may also apply at Providence Day and Country Day. CAN-W5 is in shared chrome and applies to any Cup school with a tied best place.

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CAN-W1 | Cannon (check PD and CCD too) | Summer › Camp Catalog intro vs the catalog headline and rows | "76 of the 251 offerings are listed below" (L2175; `summer/cannon.ts` L27). "76 of 76 camps" (L2178) | "251 camp-week offerings across seven weeks — roughly 180 distinct titles" (L2173–2174; L23). Each of the 76 rows is a title that lists its weeks ("Weeks 1, 3, 7"…): the 76 rows carry 135 camp-weeks (141 counting the two rows that run both a morning and an afternoon), not 76 | A | Internal recount of `summer/cannon.ts` `catalog.camps` (76 rows, week numbers counted per row). Brochure not re-fetched (issuu.com is refused). R2 ("camp intros against the camp rows") passes because it checks only the 76 against the row count. Charlotte Latin already uses the right form: "66 of the 169 camp titles are listed here, covering 104 of the 232 offerings". Providence Day ("70 of the 170 published camp rows", rows hold several sessions) and Country Day ("72 of the 132 published rows", which its own intro calls session-level, while its rows hold several weeks) may have the same mismatch. Their sweeps should check | `summer/cannon.ts` L27: "**76 of the roughly 180 camp titles are listed below**, sampled across …". Add "covering N of the 251 offerings" only if N is counted on the 251's own basis. S4 leaves that basis unsettled, so leave N out. Data only (extracted prose: Phase 2 translates it) |
| CAN-W2 | Cannon | Sports › College Pipeline (ranked recruits vs the headline and roster) | "Cannon’s strongest recruiting signal is its underclassmen. JaKaila Gaskin (’28 …) … Brooke Busby (’27) has committed to Princeton." (L1173; `sportsPrograms/cannon.ts` L255) | "Six current seniors already hold public Division I commitments: Princeton, …" (L1157), the roster row "'27 Brooke Busby … Princeton" (L1185), and the tile "6 · Current seniors committed" (L856–857). In 2026–27 the Class of 2027 are seniors, and the Class of 2028 are juniors | A | Internal. The research record dates the sentence to the 2025–26 redesign (`source-material/sports/cannon/Cannon - Sports - Redesign Research 2026.md` L24: "Brooke Busby is class of 2027 … JaKaila Gaskin is 2028"). The all-state line (L1210) is correctly dated "as a sophomore" for the 2026 season | L255: "Cannon’s strongest recruiting signal is in girls basketball. JaKaila Gaskin (’28, 6'3" center) … Brooke Busby (’27), a current senior, has committed to Princeton. …" (rest unchanged). Data only |
| CAN-W3 | Cannon | Sports › Coaching (kicker vs bio and tenure ledger) | "The continuity anchor · Girls Basketball, 11 seasons" (L1225; `sportsPrograms/cannon.ts` L467) | "taking the girls job in 2015–16" (L1233) and "Kelvin Drakeford · Girls Basketball · since 2015" (L1237). 2015–16 to 2025–26 is 11 seasons. The 2026–27 season started in November, so today it is his 12th. An undated count goes stale each year (sweep item 6) | C | Internal. https://www.cannonschool.org/kelvin-drakeford returned HTTP 403 today. The record (`Redesign Research 2026.md` §5) says "girls basketball since 2015" | Kicker → "The continuity anchor · Girls Basketball, since 2015–16". It is extracted prose, so the card-link name is unaffected. Data only |
| CAN-W4 | Cannon | Sports › Coaching (headline vs tile) | "A 500-win college head coach running boys basketball, and the girls dynasty built by his own former player." (L1214–1215; `sportsPrograms/cannon.ts` L451) | "500+ · career wins — 344 college, 156 high school" (L1218–1219) and "20 yrs · head coach at Catawba College, 344–236" (L1220–1221). He has 344 college wins. The 500 counts college and high school wins together | A | Committed record `Redesign Research 2026.md` L118: "500+ career wins (344 college, 156 HS)". The cited school Q&A (https://www.cannonschool.org/news-and-stories/in-the-news-details/~board/cannon-news-cougar-news-internal-sources/post/qa-with-coach-jim-baker-on-500-wins) returned HTTP 403 today, so the record was used | L451: "A former college head coach with 500+ career wins running boys basketball, and the girls dynasty built by his own former player." Data only |
| CAN-W5 | Cannon (and any Cup school whose best place is tied) | Sports › Wells Fargo Cup headline vs the card's own table and tile, and the Compare `cup-best` qual | "Best finish: 4th in NCISAA 4A, 2023–⁠24." (L894–895; template `cup.headlineNever` in `src/locales/en.json` L363; `bestFinish` in `src/lib/wellsFargoCup.ts` L265 keeps the most recent tie) | The same card's table shows "4th · 463.75" in 2020–21 (L979). Its tile reads "463.75 · peak score (2020–⁠21)" (L930–931). Compare `cup-best` qual: "370 points, in NCISAA 4A. Also 4th in 2020–21." The record says "Its best finish is 4th, in 2020–21 and 2023–24" | C | Internal; ledger values guarded by `check:cup`. Both statements are true, but the headline names one of two seasons. Beside the 2020–21 peak tile, it reads as if 2020–21 was a worse finish | Name every season that tied, e.g. "Best finish: 4th in NCISAA 4A, 2023–24 and 2020–21." This needs a tie-aware variable in the lib and a template change. **CHROME** (all ten catalogs). Or leave the headline and accept that the Compare qual carries the tie. User's call |
| CAN-W6 | Cannon | Sports › Winning Record matrix vs the Cup record (matrix-vs-Cup check, the LAT-V3 analog) | The matrix's runner-up-only rows are softball '23–24 and '25–26 (L1129–1134). The Cup point sources (L1095) agree: titles 2024/2025/2026 girls basketball, 2024 boys lacrosse and 2023 volleyball map to the matrix seasons. No point-source year inside '23–24 to '25–26 is missing from the matrix | The Cup record holds one more runner-up finish in the window, left off by its list rule: "Confirmed but left off, one runner-up year: girls track 2026 (official results: Durham Academy 123, Cannon 112, Charlotte Country Day 104)" (`source-material/sports/cannon/Cannon - Sports - Wells Fargo Cup Standings 2020-2026.md` L98). The matrix has no girls track row. The page is not self-contradictory: "girls XC and girls track (Durham Academy)" is under "What they didn't win" (L1145) | D | The 2026 results page (http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Division_1_Track_and_Field_Championships/) did not respond today (connection reset), so the record was used and nothing was re-verified | No change unless the user rules. Under LAT-V3, Latin's matrix gained every runner-up row in its window. If the same holds here, add "Girls Track & Field: — / — / RUNNER-UP (no record), note 'Second to Durham Academy, 112 points to 123'". The 2026 official results must be re-opened before typing. Data only |

## Part 3: R8 triage

- Cannon · students 300 / 195 / 40 / 3 / 9: settled, values unchanged (skipped).
- Cannon · seniors 105 / 26: settled, values unchanged (skipped).
- Cannon · institutions 344 / 23: **new since round 6** (23 is the new `all-commits-2426` row). Not a conflict. "344" is Jim Baker's college wins ("344 college"), parsed as institutions, and 23 is the commit count.

## Checked and consistent

- **NC admit card (Fall 2026, with Enrolled):** pooled 497 / 804 = 61.8% recounted from the six 5-yr rows; every Fall 2026 rate and 5-yr rate recomputed; enrolled 5-yr 45 + 43 + 18 + 5 + 5 + 3; low and high labels and the tie; "drew the most applications (50)". All six Compare cells and subs match the table. 0 traces of 788 / 60.8% / 31.7% / "20 of 63" on the page; the college-support content chunk carries the new figures only. No other card restates an NC figure.
- **`all-commits-2426` = 23** against the roster: 12 D1 (4 P4) + 2 D2 + 8 D3 + 1 JUCO, with the six '27 rows excluded. Funnel 23 / 12 / 4, headline, "Eight of the twenty-three", "Class of 2024 sent seven", "five of the twelve", and the boys-basketball "two Division III colleges and a junior college" (after Ingram → JUCO) all agree. The Compare note's "not counted here" agrees with L1187. "Documented" remains in the card headline and funnel label. That is wording, outside allcommits' scope ("every other non-commit use"), not a value conflict.
- **Read Reviews:** three links in Niche / GreatSchools / SchoolDigger order. Their reviewer-type labels match `reviewSites.ts`. The record names Concord, NC for each.
- **Cup card:** six season totals, the "lead over next-placed" row (+15, +2.5, +7.5, +12.5, +17.5, +1.25) and the 2025–26 term split (80 + 97.5 + 230 = 407.5; Durham 217.5 + 50 + 220 = 487.5); the −285 gap; 0 / 6 cups; `cup-finish` "5th of 17" (17 schools listed); point sources against the matrix (CAN-W6).
- **Winning Record:** win percentages (.920, .864, 74–20 = .787, 31–25 = .554; boys basketball 15–12 + 16–13 in the data); "four titles in six years"; three 2023–24 titles.
- **Sports Offered:** 47 chips = 17 + 12 + 18; 14 sports named vs the school's 13 (footnoted).
- **Course Offerings:** 14 AP + 13 AT = 27 (= College Support tile); Lower 13 rows, Middle 17 rows.
- **Learning Support:** service-group counts (8/4, 1/2, 4/0, 4/1, 0/1); twelve named staff (4 + 1 + 2 + 5); eight asks.
- **Clubs:** 16 chips by category; twelve honor societies.
- **Global Exposure:** five trips (3 + 2); eleven asks; Compare countries 4, continents 3, homestays 0.
- **After School:** 3.7×, ≈$21 an afternoon, $69, ≈$378/mo; Beyond the Bell fee ranges.
- **Summer:** seven weeks against the dates; $1,400 and ≈$93 a day; the $90 combination rate.
- **Financial Aid:** 10 components / 4 unpriced / 40%; $395,830 and $128,280 recomputed; trend percentages; aid +11%; Compare tuition and run cells.
- Looked at, not reported: "Roughly 81% of this series' questions" (L2778) against the six section meters, whose mean is 82.5%. Different bases (questions vs hand-set section scores), as round 4 noted for Latin.

## Files touched

None. No live fetch returned values to record: two cannonschool.org pages returned HTTP 403, and the tfmeetpro results page reset the connection.

## Settled, skipped

- S1: L1288–1290, L1319–1322 (Top-75 "75 / 75", "45 / 75").
- S4: L2167, L2173–2175; Compare `summer-camps` 251 (unchanged). CAN-W1 concerns the 76-vs-251 basis, not 251.
- S8: L1161, L1171 (definition names Notre Dame; Kroll row P4).
- R8 table: Cannon students 300/195/40/3/9 and seniors 105/26.
