# Consistency re-scan (round 9): Hickory Grove, Trinity Episcopal, Charlotte Prep

Scanned `main` at a021aaa7 on 2026-12-07. `L<n>` is a line of `pages/<slug>.txt` (HG = hickory-grove-christian, TRI = trinity-episcopal, PREP = charlotte-prep). Data paths are under `src/data/` unless shown otherwise. No student is named in this file.

How this was checked:

- The one round-8 row for these schools (TRI-X1) and the three Trinity comparison removals were traced to the page dump and to the diff 63f1ca31..a021aaa7 (`financialAidReports.ts`, `afterSchoolPrograms/trinity-episcopal.ts`, the only data files of these three schools that changed this round).
- The earlier rows carried in rescan8-hg-k8.md Part 1 were re-checked by re-finding each key string in the a021aaa7 dumps; no data behind them changed this round.
- All three page dumps were read end to end (HG 2,003 lines, TRI 1,481, PREP 992). Every headline, tile, chip, "N published · N not stated" count and arithmetic line was recounted. Compare cells (values, subs and quals) for all three schools were dumped from `metricValues.ts` under Node and read against the pages.
- No live fetch was needed: the one new finding is settled by the page itself.

## Part 1: regression check

**Counts: 46 rows (TRI-X1, the Trinity comparisons, and the 44 earlier rows carried in rescan8). RESOLVED 45, UNCHANGED BY DECISION 1, PARTIAL 0, REGRESSED 0, NOT RESOLVED 0.**

Round-8 fixes:

| id | status | where | note |
|---|---|---|---|
| TRI-X1 | RESOLVED (recorded deviation) | `financialAidReports.ts`:2936; TRI L1420 | Shipped as "It runs from $215 in Kindergarten to $1,045 in 8th grade, and it holds steady only from grade 1 to grade 2 ($225) and from grade 6 to grade 7 ($965)." (plan consistency8 Implementation notes). Recounted against the table L1411-1419: every other adjacent step rises (K→1, 2→3, 3→4, 4→5, 5→6, 7→8); 1→2 and 6→7 are the only flat steps. True |
| TRI comparisons (3) | RESOLVED | TRI L1420, L737, L740 | "which few schools do", "where several peers charge a premium", "which several peers do not address at all" all gone. No restatement of them elsewhere on the page (grep "peers", "few schools": 0 hits outside quotes about student peers) |

Earlier rows carried in rescan8-hg-k8.md (each key string re-found; no data changed for them this round):

| id | status | where | note |
|---|---|---|---|
| HG-W1 | RESOLVED | HG L89, L719 | Student Questionnaire grades 4–5 / 4–12 agree |
| TRI-W1 | RESOLVED | TRI L716-730 | "—" grade band on all three enrichments |
| TRI-W2 | RESOLVED | TRI L492, PREP L232; HG L851 | "Program" header at both K–8 schools; HG keeps "Society" |
| PREP-V1 | RESOLVED | PREP L705 | "Mon–Thu (June) · Mon–Fri (July)" |
| X1 (HG) | RESOLVED | HG L1565, L1577, L1598 | |
| LAT-U13 (HG) | RESOLVED | HG L1565 | |
| HG-T1 | RESOLVED | `metricValues.ts` summer quals | "Summer 2023 catalog" on all three HG summer cells |
| HG-T2 | RESOLVED | HG L1790 | |
| HG-T3 | RESOLVED | HG L1980-1981, L1992 | |
| HG-T4 | RESOLVED | HG L1708 | |
| HG-T5 | RESOLVED | HG L98, L122-123 | |
| HG-T6 | RESOLVED | HG L876-877 | |
| HG-T7 | RESOLVED | HG L885, L923 | |
| HG-T8 | RESOLVED | HG L1736, L1769, L1772 | |
| HG-T9 | RESOLVED | HG L1705, L1715, L1728 | |
| HG-15 | RESOLVED | HG L1265-1296 | |
| HG-16 | RESOLVED | HG L1734, L1741-1746 | |
| HG-17 | RESOLVED | HG L1788, L1792 | 15 camps, 17 sessions recounted |
| HG-18 | RESOLVED | HG L1649-1650 | 17 AP rows recounted in Course Offerings |
| HG-19 | RESOLVED | HG L1366, L1680 | |
| HG-R1 | RESOLVED | HG L1782, L1992 | |
| HG-S1 | RESOLVED | HG L875, L906 | |
| HG-U1 | RESOLVED | HG L34 | |
| COV-U1 (HG) | RESOLVED | HG L65, L1933 | |
| TRI-21 | RESOLVED | TRI L662-663, L677 | |
| TRI-22 | RESOLVED | TRI L449-465 | |
| TRI-R1 | RESOLVED (recorded deviation) | TRI L530, L532 | |
| TRI-S1 | RESOLVED | TRI L110 | |
| TRI-S2 | RESOLVED | TRI L593 | |
| TRI-T1 | RESOLVED | TRI L1375 | |
| TRI-T2 | RESOLVED | TRI L647-649 | |
| TRI-T3 | RESOLVED | TRI L574 | |
| TRI-T4 | RESOLVED | TRI summer catalog | |
| TRI-U1 | RESOLVED | TRI L1447 | |
| X4 (Trinity) | RESOLVED (recorded deviation) | TRI L1376 | |
| PREP-20 | RESOLVED | PREP L106-111 | |
| PREP-23 | RESOLVED | PREP L339-361 | |
| PREP-T1 | RESOLVED | PREP L803, L937 | |
| PREP-T2 | RESOLVED | PREP L815 | |
| PREP-T3 | RESOLVED | PREP L937 | |
| PREP-T4 | RESOLVED | PREP L612 | |
| PREP-U1 | RESOLVED | PREP L381-382 | |
| PREP-U2 | RESOLVED | PREP L829 | |
| X4 (Prep) | RESOLVED | PREP L757 | |
| LAT-U14 (Prep) | UNCHANGED BY DECISION | PREP L729 | Nike Soccer "Ages 6–13" under the Grades column |

## Part 2: new findings

| id | school | section(s) | value A (where) | value B (where) | category | evidence (today) | proposed change |
|---|---|---|---|---|---|---|---|
| HG-Y1 | Hickory Grove Christian | College Support › Verdict & Visit Checklist (ask) vs Where Graduates Go and every bucket | Ask: "The acceptance lists mark no enrollments. Where did the Classes of 2024, 2025 and 2026 actually enroll, and how many went to each college?" (`collegeSupportPrograms/hickory-grove-christian.ts`:651; HG L1728) | The lists it refers to are the Classes of 2023, 2025 and 2026: "158 different colleges appear on the school's three published acceptance lists (Classes of 2023, 2025 and 2026)" and "No Class of 2024 list was published" (:483; HG L1368-1369); bucket subs "(2023 + 2025–2026)" (L1349-1364); Verdict "158 institutions across the 2023, 2025 and 2026 lists" (L1725) | A (low; year label) | Internal: the page itself says no Class of 2024 list exists. The ask came in with plan `hgprofile` (#423), which widened "Classes of 2024 and 2025" to "2024, 2025 and 2026" when the lists were 2023 + 2025 + 2026; it was never raised in rounds 1–8 | Data only. In `collegeSupportPrograms/hickory-grove-christian.ts`:651 write "…Where did the Classes of 2023, 2025 and 2026 actually enroll, and how many went to each college?" Re-extract the college-support overlay in Phase 2 (the string is in all nine work files at :13141) |

No other new value conflict was found.

## Part 3: R8 triage

- Charlotte Prep teams 10 / 4 / 2 / 3 / 11 / 9: settled, unchanged.
- Hickory Grove teams 30 / 28 / 27 and seniors 1 / 34: settled, unchanged.
- Trinity teams 4 / 2 / 10, camps 21 / 38 / 8 / 13 / 3 / 83 and students 5 / 419: settled, unchanged.
- No group for these three schools is new since round 8 (`r8.txt` diffed against `consistency8-data/r8.txt` for these schools: identical).

## Checked and consistent

- **Trinity (changed data this round):** the activity-fee sentence matches the table; the components line "$215 to $1,045" (L1423) agrees. After School Verdict per-day rates ($31/$25, $51/$30, $72/$45/$40) agree with the facts list (L702), FA Section 02 (L1428-1430) and the Coverage Map. Compare `aftercare-cost` $380/mo and ≈$3,420/yr (9 × $380).
- **Trinity, rest:** Course Offerings 13 LS (6 weekly enrichments) and 32 MS (13 enrichments, 8 math, five of them 8th grade) recounted. Faith: 10 distinct partners; 5·1, 3·2, 1·2 recounted; three MS worship times; chapel days agree across Faith, Clubs and the Chapel course row; all 11 faith Compare quals agree with the cards. Clubs 17 = 5 + 5 + 3 + 1 + 1 + 2. Sports 7 sports / 10 teams; 4 Fall 2026 titles (soccer, volleyball, two XC). Arts six YAM students (1+1+1+2+1). HSP 16 + 45 + 30 + 4 = 95; 23 classes for 2004–2026. Admissions: Dec 1, 2026 is a Tuesday; Feb 26 / Apr 9 and Mar 5 Fridays; K deadline two weeks ahead; aid dates (1 Dec returning, 1 Feb new) agree between Admissions and FA. Summer: six weeks (two four-day) agree between catalog, After School box and Compare; $225–$785 in the catalog headline and FA components; planner $820 = 3 × $265 + $25; care $85/$90/$175. FA $26,670 / $28,690, 31%, $2,139,114, 419 agree with Compare.
- **Hickory Grove:** Course Offerings 112 rows (L150-L372) and 41 MS; 17 AP rows; five Judson honors Bible courses. LS 9 staff; 9·3, 0·3, 3·0, 2·2, 0·1; seven and twelve Ask questions counted. Faith 10 chapels (Senior Recognition Chapel worded as an extra); 13 years of Bible; 4 of 27 credits matches College Support's credit table (4+4+4+4+3+2+1+1+4 = 27); 4·2 and 3·1. Sports: 15 V chips match the profile's 15 varsity teams; 12 titles = 7 + 3 + 1 + 1; Cup tiles (0/6, 237.5, −340, 62.5) and the lead row recomputed; 25 + 22.5 + 62.5 = 110; funnel 7 / 4 / 0 matches the roster and Compare. College Support: NC admit table and pooled 267/370 recomputed; 0/8, 0/17, 27/75, 9/75, 28/68, 23/107 match Compare; ≈34:1 = 67 ÷ 2 (Compare qual) and 287 ÷ 2 ≈ 144; recognitions 1/8 and 8 + 6 = 14; AP Scholars 18/10/6/3. After School ≈$260/mo = $2,600 ÷ 10. Summer 6 weeks / 15 camps / 17 sessions. FA: $2,200 spread; run-prek12 $178,400 = 7 × 11,900 + 3 × 12,900 + 4 × 14,100; run-ms12 $95,100; run-912 $56,400; voucher tiers; $1,441,873 ÷ 224 ≈ $6,437. Compare `sat-scores` 1090 against the page's 1066 mean is the testscores plan's design (median preferred, qual names both); not a finding.
- **Charlotte Prep:** Course Offerings 11 / 13 / 13. Clubs 7 = 2 + 1 + 2 + 1 + 1. Arts band 4–8 (tile) is sourced to the Fine Arts page; the "Do 7th and 8th graders keep band or chorus…" ask is about the course schedule, a sourced gap, not a conflict. Studio list (9 rows) agrees with Arts and Clubs. HSP 13 + 26 + 17 + 10 = 66, 10 dossier links; 97/96/100%. After School $5,900 ÷ 10 ≈ $590; $4,500 ÷ 180 = $25; 9 of 9 studios. Summer 16 rows, 7 weeks, a specialty and a sports camp in each week; four-day prices 80% of full except Traditional half day (brochure $175, recorded); $1,575 = 3 × $525, $105/day; FA summer range $175–$600. FA: every "+15% (2 yrs)", every row of the rise table and the 11-year +53 / +62 / +65% recomputed; $418 = 1.45% × $28,800; Early School 2026–27 table matches Section 01; Compare quals agree.
- **Outside this brief's scope (for the parent, not value conflicts):** two cross-school comparisons remain on Trinity's page in our own words: Sports Offered "NOT the GCMSAA that the larger Charlotte independents play in" (TRI L597, and the tile caption "not the GCMSAA", L605). Hickory Grove's College Support Verdict says "That is a program with real depth for a school this size" (HG L1722), a milder size judgment. Quoted school statements ("one of the few schools…", "at most other schools", "longest hallways of any school in Charlotte", "median of peer schools") are the schools' own words and were left alone.

## Files touched

None.

## Settled, skipped

- R8 rows: Charlotte Prep teams (PREP L341-361); Hickory Grove teams (HG L976-1004) and seniors (HG L1366, L1680); Trinity teams (TRI L598-619), camps (TRI L1353-1366; Compare 83) and students 5 / 419 (TRI L1459).
- S1 (Top-75 cap): not triggered. HG shows 27 / 75 and 9 / 75 (L1354-1358).
- No other settled.md entry concerns these schools.
