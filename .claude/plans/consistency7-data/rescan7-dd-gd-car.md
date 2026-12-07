# Consistency re-scan (round 7, plan consistency7): Davidson Day · Gaston Day · Carmel Christian

Scanned `main` at 7c1350bb on 2026-12-06. Previous scan: 638a4d3e (round 6). `L<n>` is a line of
`pages/<slug>.txt` in this scratchpad. Data paths are under `src/data/` unless shown otherwise.

How this was checked:

- Every round-6 row for these three schools (both `rescan6-dd-gd-hg-k8.md` and
  `rescan6-cc-cchs-cov-carmel.md`, with `findings.md` and the `consistency6.md` Decisions and
  Implementation notes) was traced to today's dump and data.
- The diff 638a4d3e..7c1350bb was read for every `src/data` file of these schools (the four sports
  files, Carmel clubs, DD travel). Each changed value was searched for across the whole page and
  in Compare. Content chunks (`src/content`) were not diffed. Their rendered text was read in the dumps.
- All Compare cells (value, sub, qual) for the three schools were printed from `metricValues.ts`
  and read against the pages.
- Fetches (GET, 2026-12-06, all HTTP 200, no redirects): archives.ncisaa.org girls lacrosse
  2023-24, 2024-25 and 2025-26, volleyball 2025-26, girls soccer 2025-26, and the NCISAA 2024 D3
  swimming results PDF on admin.ncisaa.org. carmelchristian.org (the MS Electives page) answered
  **503 with an empty body** to one curl. Carmel rows therefore rest on the committed records.
- Names: no student who is not an athlete is named here. Athletes appear only in athletics
  context. The NCISAA pages carry school names only. Faith & Spiritual Life names only staff.

## Part 1: regression check of round 6

**Counts: 44 rows (covering 77 finding IDs). RESOLVED 39 · UNCHANGED BY DECISION 5 · PARTIAL /
REGRESSED 0 · NOT RESOLVED 0.**

Round 6 marked another ~150 rows for these schools RESOLVED by construction (files unchanged).
Their files are still unchanged, or their spot values still hold (below). They are not re-listed.

### Davidson Day

| id | status | where | note |
|---|---|---|---|
| DD-V1 (round 6) | RESOLVED | L367; `internationalTravel/davidson-day.ts`:447 | "The Belize work moves to Baking Pot in summer 2027, after 20 seasons at Cahal Pech." Agrees with L275, L362, L1930 and L1941 |
| X1 (DD, round 6) | RESOLVED, rolled forward | L1716, L1735, L1763 | Fall 2026 now: "the lowest of the six in Fall 2026" (NC State 9 of 18). "the highest of the six in Fall 2026, tied with East Carolina University" sits on UNC Greensboro (2/2 vs 1/1, tie-break on applied) |
| LAT-U13 (DD) | RESOLVED (superseded) | L1710 | The Fall 2025 subhead is gone. Today: "NC State University is the hard one: 50.0% in Fall 2026 — 9 of 18 — against higher rates at the other five universities." The other five are 63.2, 83.3, 100, 84.6 and 100 |
| DD-T2 | RESOLVED | L1941 | "Students dug under permit at Cahal Pech with the BVAR project. AFAR worked there for 20 seasons, through 2026." 2009 / 2006 attributed (L1930) and asked (L1947) |
| DD-U1 | RESOLVED | L1219-1220, L1340 | "In fall 2026 it won two more: volleyball and girls tennis."; "only title survivor"; "37 team titles across 13 programs through 2025–26". No "visible decline". Cup card stays on 2025–26 by decision |
| DD-U2 | RESOLVED | L630-631, L651-653, L717 | 2024 Something Rotten! five finalists; "in each of 2024, 2025 and 2026" |
| DD-U3 | RESOLVED | L656 | "four nominations … five individual finalists, including Best Actress (as Regina George)" |
| DD-U4 | RESOLVED | L613, L623, L696, L718-719, L722 | Each restatement attributed; ask "Are AP Studio Art and Modern Music running this year?" |
| DD-U5 | RESOLVED | L1932, L1944 | "a course grid, with courses not offered marked" in both |
| DD-U6 | RESOLVED | Compare `p4-commits-2426`, `d1-commits-2426` quals | Class of 2024 from rosters, 2025 from the seven-athlete list plus rosters, 2026 from the recap |
| DD-U7 | RESOLVED | L1355 | "The continuity anchor · Soccer, 2017–2025" |
| LAT-U12 (DD) | RESOLVED | L1276 | "What they didn't win: In 2025–26: …" (see DD-W1 for an item it lacks) |
| CC-U6 (DD) | RESOLVED | L1302 | "Ranked recruits" |
| DD-T4, DD-S3, DD-S4, X1-r5 (DD) | RESOLVED | L1287-1318 | Recount 21 / 13 / 5. D1 by sport 6 + 3 + 2 + 1 + 1 = 13. Basketball 7, soccer 6 (3 D3). Compare 21 / 13 / 5 / 0 |
| DD-T5, X7, DD-7 | RESOLVED | L600-607; Compare Arts cells | "5 Blumey finalists (2026)", "AP Studio Art" with the catalog/profile qual, "2 ensembles" |
| DD-5, DD-6, DD-R2 | RESOLVED | L1930, L1941, L1947 | 2006 and 2009 attributed, with the ask |
| DD-8, DD-9, DD-S1, DD-R1 | RESOLVED | L737-769, L1340, L1344-1372 | 35 school-count teams vs 33 chips, footnote intact |
| Linked-source review 4 | UNCHANGED BY DECISION | DD FA sources | Rejected in plan consistency3 |

### Gaston Day

| id | status | where | note |
|---|---|---|---|
| X1 (GD, round 6) | RESOLVED, rolled forward | L1130, L1149, L1163 | NC State 6 of 11 "the lowest of the six in Fall 2026". East Carolina 7/7 "the highest of the six in Fall 2026, tied with UNC Greensboro" (3/3) |
| LAT-U13 (GD) | RESOLVED (superseded) | L1124 | "NC State University is the hard one: 54.5% in Fall 2026 — 6 of 11 — against higher rates at the other five" (66.7, 71.4, 80, 100, 100) |
| GD-U1 | RESOLVED | L364, L369-370, L738-739, L751, L758, L776, L816 | 15 everywhere; 4 + 4 + 3 + 2 + 1 + 1 = 15; volleyball "2021, 2024, 2025, 2026"; tennis "three straight, 2023–25". No "14", "fourteen" or "three-peat" |
| GD-U2 | RESOLVED | L278-291 | Ledger 2024 to 2026, five finalists each, three nominations |
| GD-U3 | RESOLVED | L1431-1432, L1446, L1535, L1545 | "Preschool through 8th grade"; "the Preschool–4th tier" |
| GD-U4 | RESOLVED | L157 | "names three clubs and the Student Government" |
| CAR-U6 (GD) | RESOLVED | L805 | "Johnson & Wales (Charlotte) C2C D3" |
| GD-T7, GD-T8, GD-T10, GD-T13, S10 | RESOLVED | L152-158, L237, L304-306, L337, L349 | 9 organizations (2 + 2 + 3 + 1 + 1); three Upper School ensembles on card and Compare; one-edition arts grades; "Art-school acceptances" |
| GD-U5 | UNCHANGED BY DECISION | L1423 | Settled S11; ask in place; 231, 2 / 8, 6 / 17 unchanged |
| LAT-U14 (GD) | UNCHANGED BY DECISION | Summer catalog, Nike rows | "Ages 9–15 (wk 1) · 10–17 (wk 7)" etc. still under the "Grades" column. The approval covered Latin only |
| English review item 1 | UNCHANGED BY DECISION | L287 | "Nominated for Best Direction." The user kept it |

### Carmel Christian

| id | status | where | note |
|---|---|---|---|
| X1 (Carmel, round 6) | RESOLVED, rolled forward | L1422, L1434, L1455 | UNC-Chapel Hill 7 of 30 "the lowest of the six in Fall 2026"; East Carolina 17/18 = 94.4% "the highest of the six in Fall 2026", no tie |
| LAT-U13 (Carmel) | RESOLVED (superseded) | L1416 | "UNC-Chapel Hill is the hard one: 23.3% in Fall 2026 — 7 of 30 — against far higher rates…" |
| CAR-U1 (X1-r5) | RESOLVED | L743-749 | 2023 Mary Poppins row; "Earlier (year not published)"; "Two students placed in three straight years". Roles only |
| CAR-U2 | RESOLVED | L2051 | "How it works" row |
| CAR-U3 | RESOLVED | L711, L798; Compare `program-span` qual | Both sources attributed; "Does every 5th grader take music?" |
| CAR-U4 | RESOLVED | L715, L762, L764, L769-770, L779-781, L795, L798 | Attributed both ways; matches CO Arts rows L174-197 (1 AP, 3 Honors, no Choir) |
| CAR-U5 | RESOLVED | L1589 | "…not on the same scale as a current student’s weighted GPA." |
| CAR-U6 | RESOLVED | L1113 | "Johnson & Wales (Charlotte) C2C D3" |
| CC-U6 (Carmel) | RESOLVED | L1102 | "Ranked recruits" |
| CAR-T8 | RESOLVED | L23-31, L219; Compare `us-courses` 92 and qual, `advanced-courses` 16 AP | 92 / 69 / 16 AP (2 + 3 + 2 + 5 + 1 + 1 + 2) / 9 departments. MS 46, LS 11 |
| X4 Carmel, CAR-3 | RESOLVED (superseded) | — | No 96 or 77 course count on the page (the only "77" is UNCG's 77.1%) |
| CAR-18…22, 26, 28, 30, R1, S1, T1…T7, T9, T10 | RESOLVED | L2043-2107 and spot values | "income caps have been removed" (L2050), "former income cap" (L2107), "Not published" boxes, 16 AP. Clubs footnote now says "CCS Prayer Ministry" (was "Cornerstone"), matching Faith L578 |
| X2 (Carmel) | RESOLVED (no claim) | L1046-1088 | The Winning Record makes no fall 2026 claim. Girls soccer's "14–5" checks against the 2025-26 bracket: "(14-4)" in the final, lost 2-0, so 14–5 holds |
| CAN-V1 (Compare note, GD and Carmel bases) | RESOLVED | Compare `ap-performance` note | "Gaston Day reports a share of students and Carmel Christian a share of seniors". Agrees with GD L836-837 and L1320 ("of AP students") and Carmel L1145-1147 and L1503-1504 ("of seniors") |
| CAR-R2 | UNCHANGED BY DECISION | L1594-1710; Compare `aftercare-cost` | Settled S6. $245/mo, $230/mo, ≈$2,205/yr and the grades 1–8 qual unchanged |

## Part 2: new findings

**3 findings: A 1 · C 2.** None was caused by round 6's fixes. DD-W1 is round 6's LAT-V3 shape,
seen at a second school. GD-W1 predates round 6 and was missed. CAR-W1 came in with #544.

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| DD-W1 | Davidson Day | Sports › Winning Record (matrix and "What they didn't win") vs Wells Fargo Cup › "Where Davidson Day's points come from" and Honors & Pro Alumni | "State-title matrix, last 3 seasons" (L1221) has seven rows: Boys Tennis, Volleyball, Girls Soccer, Boys Soccer, Boys Basketball, Cross Country (B & G), Girls Basketball (`sportsPrograms/davidson-day.ts`:168-231). It includes semifinal-only and all-NONE rows, but no girls lacrosse or boys swimming. "What they didn't win: In 2025–26: volleyball (Wake Christian) · girls soccer (Gaston Christian) · boys basketball … · both cross country titles … · boys soccer …" (:233, L1276) has no girls lacrosse | Same page: "Girls LacrosseState champions 2022 · runner-up 2026" and "Boys Swimmingrunner-up 2022, 2024" (L1213-1214; `cup.pointSources` :117-118). Honors: "In 2025–26 it had five NCISAA state runners-up: volleyball and girls lacrosse, plus …" (L1340). Two finals inside the matrix window ('23–24 to '25–26) are missing | C (selection; the LAT-V3 shape) | https://archives.ncisaa.org/index.php?sport=19&years=2025-2026, "Division 2 Girls Lacrosse": "#1 Davidson Day School (14-3)" vs "#2 Asheville School (12-1)" in the final, "10-9", champion "#2 Asheville School (13-1)". 2023-24 and 2024-25 brackets: Davidson Day out before the final ("(8-7)"; "(5-9)", "(6-9)"). https://admin.ncisaa.org/uploads/SWIMMING/2024/2024%20NCISAA%20D3%20results.pdf, "Men - Team Rankings": "1. Trinity School of Durham and C 341.5", "2. Davidson Day School 212". Recorded in `source-material/sports/davidson-day/Davidson Day - Sports - Wells Fargo Cup Standings 2020-2026.md` | Follow the user's LAT-V3 ruling ("add the runner-up rows; do not retitle"). Add **Girls Lacrosse**: '25–26 `RUNNER-UP`, with no record (the bracket's 14-3 is pre-final), note "Lost the 2026 final 9–10 to Asheville School". The '23–24 and '24–25 cells are whatever the brackets show for the round lost. Add **Boys Swimming**: '23–24 `RUNNER-UP` (meet-scored), note "Second at the 2024 state meet, 212 to Trinity School of Durham and Chapel Hill's 341.5". Its '24–25 and '25–26 cells come from those meets' results. Append "girls lacrosse (Asheville School won the final 10–9)" to `didNotWin`. Data only. Overlay paths move in Phase 2. **Rule candidate** (now seen at two schools): every `cup.pointSources` title or runner-up year inside the matrix window needs a matrix row. Today no rule reads `record.rows` against `cup.pointSources`. Other groups' Cup schools may show the same gap |
| GD-W1 | Gaston Day | Sports › College Pipeline roster note vs the Sports stat tiles and Compare | "The Class of 2027 row is a public commitment, listed because it is already announced. This row is not counted in the funnel, the sport bars **or on the Compare page** until the athlete signs." (`sportsPrograms/gaston-day.ts`:286, L806) | The tile on the same page, "1 · Current seniors committed" (L361-362), is the Compare row `seniors-committed` = '1', which counts that '27 commitment, "verbal until signed" (its qual and note). The Compare page does count the row | A | Internal. `metricValues.ts` `seniors-committed` gaston-day '1', note "Class of 2027 athletes with a public college-athletics commitment at any level, verbal until signed". The four schools with the newer wording (Catholic L1720, Christian L1623, Latin L1378, PD L1665) say "…or the Power 4 and Division I rows until those athletes sign" | `rosterNote`: "…This row is not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the athlete signs. It is counted in Current seniors committed." Text only (extracted prose, so Phase 2). **Cross-school:** Cannon has the identical "or on the Compare page" sentence (`sportsPrograms/cannon.ts`:308, Cannon L1187), outside this group. The four schools with the newer wording leave out the all-levels row that #526 added. That is incomplete, not contradictory. Rule gap: R1b checks the counts, not the note's prose |
| CAR-W1 | Carmel Christian | Course Offerings › Middle School Courses vs Faith & Spiritual Life (Chapel & Worship; Bible & Faith Classes; Ask the School) | The Middle School card says it is from the curriculum page "which links the 2024-25 Middle School Curriculum Guide" (`courseOfferings.ts`:6692, L217) and lists "46 courses" (L219). It has no "Ignite the Sound" and no Young Men / Young Ladies Bible Study. Its one Christian Leadership row was moved to the 2026–27 guide's "Gr 6–7" in #544 (:6784-6786, L308). The code comment says the cited older page reads 7th & 8th | Faith & Spiritual Life, from the current Electives - Middle School page (u587932) and the "2026-2027 MS Electives Course Guide": "Sixth graders can take Ignite the Sound" (L367; `faithLife/carmel-christian.ts`:119) and "Young Men and Young Ladies Bible Study · 8" (L421-423; :187). Ask: "Is Christian Leadership for 6th–7th grade or 7th–8th? The school’s pages give both." (L610). So two current MS electives are missing from the 46. The card now mixes two editions while naming only the older one | C (different edition) | Committed `source-material/faith-spiritual-life/carmel-christian/Carmel Christian - Faith and Spiritual Life - Official Site Research.md` L66 ("u587932 · Electives - Middle School · Christian Leadership; Bible Study (Young Men / Young Ladies); Ignite the Sound; Ignite Praise Band"), L92 (the 2026-2027 MS Electives Course Guide PDF) and L186 (re-fetched 2026-11-28: "CHRISTIAN LEADERSHIP (6th & 7th grades)", "YOUNG MEN - BIBLE STUDY (8th grade)" / "YOUNG LADIES - BIBLE STUDY (8th grade)"). The course record (`…/course-offerings/carmel-christian/… - Curriculum Guide.md` L120-150) is the 2024-25 list with "Christian Leadership (7-8)". carmelchristian.org returned 503 to curl today, so the live page was not re-read | Re-read the 2026–27 MS Electives guide and Electives page (in Chrome, since curl gets 503), then rebuild the MS elective rows from it. At least add "Ignite the Sound" (Gr 6), "Young Men Bible Study" and "Young Ladies Bible Study" (Gr 8), recount the 46, and update the teaser to name the 2026–27 guide. If the guide cannot be read in full, keep the 2024-25 list and add one clause to the teaser: "Christian Leadership's grades follow the 2026–27 electives guide." Data only. Recount the `courses` row count after the change |

No other value conflict was found.

## Part 3: R8 triage

Compared with `consistency6-data/r8.txt`. Each changed group gained one member, the new
`all-commits-2426` Compare cell. Carmel has a new group made only of it.

- **Davidson Day institutions 2 / 70 / 278 / 21**: new member **21**, not a conflict. R8 reads
  the Compare label "College commits (all levels)" as the noun "colleges". 21 is athletes
  committed, and 278 is colleges on the acceptance list. The rest of the group is settled.
- **Gaston Day institutions 2 / 231 / 3**: new member **3**, not a conflict, for the same parse
  reason (3 athletes vs 231 colleges).
- **Carmel Christian institutions 214 / 20**: **new group**, not a conflict. 214 is colleges on
  the acceptance list. 20 is the `all-commits-2426` cell (athletes), parsed through "College
  commits".
  - Rule note for the parent: R8's `institutions` matcher
    (`scripts/check_consistency.mjs`:518, `colleges?`) catches the start of the new row's label.
    So every school with the row now gets a phantom member. Since R8 is a report, the cheap fix is
    to skip `all-commits-2426`, as R8 already skips other non-noun labels.
- Unchanged and settled (skipped): DD teams 35 / 33; DD students 565 / 13 / 10 / 18 / 500 / 4 / 1;
  GD teams 19 / 7 / 5 / 20; GD camps 1 / 27; GD seniors 1 / 35 / 18; GD students 11 / 510;
  GD ensembles 2 / 3.

## Checked and consistent

- **Fall 2026 NC admit-rate card at all three (the hot spot):**
  - Every rate, five-year pool and headline was recomputed: DD 171 / 289 = 59.2%, GD 150 / 241 =
    62.2%, Carmel 402 / 689 = 58.3%. Applied and accepted column sums match. Every "drew the most
    applications" figure, "hard one" sentence, low chip and dated high chip (with ties) holds.
  - The six Compare cells and subs for each school match the Fall 2026 column.
  - No other card on these pages restates an admit rate or a Fall 2025 figure.
- **`all-commits-2426` and the rest of the Compare commit rows:**
  - DD 21 / 13 / 5 / 0, GD 3 / 2 / 1 / 1 and Carmel 20 / 6 / 1 / 0 were recounted from the rosters.
  - Headlines, funnels, sport bars, reality checks and the "Ranked recruits" sentences agree.
    Carmel's "four of six D1 are basketball", "six tennis signees" and the D2/D3 lists match.
  - No "documented minimum" is left on the three pages. DD's funnel note says "documented floors",
    which is wording only.
- **Carmel's Faith & Spiritual Life against the rest of the page:**
  - Chapel days (Wednesday elementary, Thursday MS/HS) agree with Clubs' "Thursday chapel worship".
  - Bible every grade agrees with the CO Lower School and HS Bible rows, the four HS Bible courses,
    and the 4 of 27 credits.
  - "20 service hours a year" agrees with Clubs' "20 hours per grade level" (2021–22 handbook,
    attributed).
  - Impact Week matches the FA "Impact Week (grades 9–12) · no rate". The $600 church discount
    matches FA §05. The Timothy Project's Mon–Fri 3:30–4:30 matches Clubs.
  - Windy Gap for MS and HS, the Ignite bands (Arts, CO HS row) and "CCS Prayer Ministry" (Clubs)
    agree. The VBS pause agrees with Summer's "no camps the week of June 22–25". CEF matches FA §04.
  - All 11 faith Compare cells and quals agree with the cards. The "3 published · 3 not stated"
    tallies recount.
- **Wells Fargo Cup cards:**
  - Gap, lead-over-next and fall/winter/spring splits were recomputed for all three schools.
  - `cup-finish`, `cup-titles` and `cup-best` quals agree with the tables. GD's "6th of 25" is
    explained by `CUP_FIELD_SIZES` (three unplaced 2A schools on 0 points).
  - DD's 2020–21 "9th 182.5" over Westchester "10th 182.5" (lead +0) is recorded in the DD Cup
    record as a published oddity, copied as published.
- **Matrix-vs-Cup (LAT-V3 check):**
  - Gaston Day ("2023–25"): every in-window final on its Cup list has a row. The outside-window
    finals are boys tennis 2021–22, girls swimming 2022 and the 2020 and 2022 runner-ups.
  - Carmel ("2019–26"): all four Cup sports plus girls soccer have rows.
  - Davidson Day: see DD-W1. Its volleyball '25–26 "RUNNER-UP 18–11" checks against the bracket:
    18-10 pre-final, plus the final loss.
- **Arithmetic:**
  - GD payment plans: A = band − $1,150. B: two payments × 2 = A + 2 × surcharge, with half-day
    preschool off $1 by rounding. C: nine payments ≈ B total. "About 4%" rises.
  - GD merit per student (~$110K → ~$194K, ×1.76); GD camp short-week rates.
  - DD tuition runs ($337,970; Compare $360,560 / $212,920 / $107,640), "$4,320 spread",
    $19,590–$23,910 ceilings, "~84%", "only 5 priced" of 12.
  - Carmel tuition runs ($210,800 / $126,300 / $75,000), $245 × 9 = $2,205, 29 teams /
    9 sports, 36 camps over 6 weeks.
  - DD LEC: 13 staff (9 + 1 + 1 + 1 + 1), 18 named, service tallies 9 / 4, 2 / 1, 1 / 3, 3 / 3,
    0 / 1; eleven and fourteen asks.
- **Other:**
  - DD MS math 10 + 2 = 12 rows; DD 26 AP recount; DD counselor caseload ("second-lightest after
    Gaston Day" holds against all 11 cells).
  - GD 46 courses and 10 AP recount; GD Nike week numbers against the catalog's week numbering.
  - Read Reviews addresses and per-site audience labels for all three (data per school, not a
    conflict).
- **Looked at and not reported:**
  - DD Global Exposure "Upper School · 8th–12th grade" on the Zorita trip. It is attributed to
    AFAR on the page and in the Compare qual, and asked ("What is the earliest grade…").
  - GD's Fairies + Friends at $220 for a Mon–Thu week. The catalog prints it that way, and it was
    re-checked in round 4.
  - Carmel's 2023 AP figures beside today's 16 AP. Each carries its year.

## Files touched

- `source-material/sports/davidson-day/Davidson Day - Sports - Wells Fargo Cup Standings 2020-2026.md`:
  appended `### Re-verification 2026-12-06 (plan consistency7, self-scan)` under its last existing
  `## Method` heading (DD-W1 evidence). No other file was changed. A first attempt to append through
  a shell heredoc was refused by the permission system, so the same text went in through the Edit tool.

## Settled, skipped

- **S3** (GD camp care period): Summer Cost Planner L1758 ("$25 for the week before camp, $35
  for the week after"), Compare `summer-care-span` qual "$25/week … $35/week". Values unchanged.
- **S6** (Carmel after-care cell): Compare `aftercare-cost` '$245/mo', '≈$2,205/yr', grades 1–8 qual. Unchanged.
- **S10** (GD iGEM): L152-158, Compare `≥9`; the page shows 9.
- **S11** (GD undated college list): L844-873 (231, 2 / 8, 6 / 17) and the ask at L1423. Unchanged.
- **S8** (Notre Dame as P4): no Notre Dame row on any of the three rosters, so no instance.
- **S1** (Top-75 cap): no school here is at 75 / 75 (DD 53, GD 59, Carmel 30), so no instance.
- **R8 settled rows**: DD teams, DD students, DD institutions (2 / 70 / 278), GD teams, camps,
  seniors, institutions (2 / 231), students, ensembles. Only the new members are triaged in Part 3.
- S2, S4, S5, S7, S9, S12, S13, S14: no instance on these pages.
