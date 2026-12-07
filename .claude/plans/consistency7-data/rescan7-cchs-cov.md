# Re-scan #6 (plan consistency7): Charlotte Catholic · Covenant Day (2026-12-06, main 7c1350bb)

Pages are `scratchpad/pages/<slug>.txt`, quoted as `L<n>`. Data lines are on 7c1350bb. "Today" means read 2026-12-06. charlottecatholic.org and covenantday.org return 403 to scripted fetches, so their pages were read in Chrome (rendered DOM, `textContent`). nchsaa.org and archives.ncisaa.org were fetched with curl.

## Part 1: regression check of round 6

Rows checked: every row for these two schools in `consistency6-data/rescan6-cc-cchs-cov-carmel.md` (round 6's own rows, the cumulative RESOLVED group and the X rows), against `consistency6-data/findings.md` and the `consistency6.md` Decisions and Implementation notes.

**Counts: 13 named rows plus the cumulative group. RESOLVED 13 + group · NOT RESOLVED 0 · PARTIAL / REGRESSED 0 · UNCHANGED BY DECISION 0.**

| id | status | where (page line or file:line) | note |
|---|---|---|---|
| CCHS-U1 | RESOLVED | CCHS L2386; L433-435, L503 | "The Options Program at CCHS has its own rates: $24,077 (community) and $18,345 (participating Catholic)", matching Learning Support. |
| CCHS-U2 (X1 r5) | RESOLVED | CCHS L1154, L1178, L1212-1275; Compare `signature-recognition`, `flagship-result` | 15 ledger rows (5 + 5 + 5) recounted; "Two students placed in two of those years" matches the roles. Roles only, no names. |
| CCHS-U3 | RESOLVED | CCHS L2325-2331, L2342, L2354; Compare `summer-ages` "rising 2–9" | Tile, headline, filter ("Rising 6–9"), intro and qual agree with the camp rows. |
| COV-T15 | RESOLVED | Compare `summer-ages` qual | "…through the high-school College Admissions camp." |
| COV-U1 | RESOLVED | COV L2164 | "…now that the state program has no income cap and pays by income tier?" |
| COV-U2 | RESOLVED | COV L642, L730, L733-738 | "nearly twenty" everywhere, Faith card included. |
| COV-U3 | RESOLVED | COV L1339, L1688 | "the school gives no count per college" in both. |
| COV-U4 (X1 r5) | RESOLVED | COV L864, L926 | "though Covenant Day competed in 2022"; ask "Have you entered the Blumeys since 2022?" |
| CC-U6 (CCHS, COV parts) | RESOLVED | CCHS L1705, COV L1231 | "Ranked recruits". |
| X1 r6 (Admission Rates chips), Covenant | RESOLVED | COV L1602, L1614, L1635 | Rolled to Fall 2026 (#549/#556) in the dated form: "the lowest of the six in Fall 2026" (UNC-CH 9/31), "the highest of the six in Fall 2026" (ECU 11/11). Recomputed: no tie at either end. |
| X1 r6, Catholic | RESOLVED | CCHS L2083, L2102, L2116 | "the lowest of the six in Fall 2026" (NC State 42/139); "the highest of the six in Fall 2026, tied with UNC Greensboro" (both 100%). |
| X2 / COV-V1, Covenant | RESOLVED | COV L1202, L1203 | "…in the 2025–26 state quarterfinal" and "(eliminated in overtime by Providence Day in 2025–26)". Covenant won no fall 2026 title (round 6's bracket check). No stale fall line remains at Covenant. |
| X2, Catholic | not a regression; see CCHS-W2 | CCHS L1618-1673 | Round 5 found nothing stale at Catholic (2026-11-22). Fall 2026 has now produced two NCHSAA titles that the Winning Record does not show. Reported as new in Part 2 because no earlier fix touched these lines. |
| Cumulative group (CCHS-12…17, CCHS-31, CCHS ~195 residue, CCHS-R1, CCHS-T1…T15, COV-23, 24, 25, 27, 2b, COV-R1, COV-S1, S2, COV-T1…T14, X1/X4 CCHS and Covenant, FA-links rows, title keys) | RESOLVED | spot values | CCHS 199 / 26 AP / 43 Honors / 18 Advanced / 13 Options / ~56 / ~222 / 67 / $23,827 / "no income cap"; Covenant 89 / 17 AP / 32 MS / 41 LS / $4,464 / 74% / "Not published". Rosters recounted: CCHS 54 + 5 '27 (D1 39, P4 15; bars sum 39), Covenant 35 (D1 10, P4 1; bars sum 10). |

**What the changes since round 6 touched, re-checked:** #526 (all-levels row; Covenant's three junior-college rows moved from D3 to JUCO; "documented minimum" retired) agrees across tile, headline, funnel, roster, roster note and the three Compare quals at both schools. Catholic's `funnelNote` and `rosterNote` edits restate nothing that conflicts. #549/#556 (Fall 2026 with Enrolled) recomputed: every cell, pooled rate and five-year rate at both schools. #541/#545 (Faith & Spiritual Life): checked against every other card; the two conflicts are COV-W1 and CCHS-W1.

## Part 2: new findings

**4 findings: CCHS 3 · Covenant 1. A 3 · C 1.** None is UX-GATE or CHROME.

| id | school | section(s) | value A (where: file:line, page L) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CCHS-W1 | Charlotte Catholic | Student Clubs (Club Catalog, Affinity & Identity, Honor Societies note), College Support › Applicant's Edge, Compare `us-organizations`, against Faith › Small Groups | "76 clubs across six categories … Service is the largest block at 23 clubs" (L881-883); "All · 76 Education · 16 Service · 23 Community · 9 Culture · 4 Sports · 15 General interest · 9" (L883); "Education 16 · Service 23 · Community 9 · Culture 4 · Sports 15 · General Interest 9" (L1064); "Culture is the smallest category 4 of 76" (L1065); "none appears in the 76-club directory" (L1155); "Use the 76-club directory" (L2296; `collegeSupportPrograms/charlotte-catholic.ts:639`); Compare `us-organizations` '76' and its qual (`metricValues.ts:1805`); "Voices for Life … advisor Mr. Quintero, 202" (L913); FCA "Advisor: Mr. Christmas, AD Office" (L991). Data: `clubCatalog.ts` CHARLOTTE_CATHOLIC (~L695 on), `clubsPrograms/charlotte-catholic.ts:41, 47, 69, 79, 87`. Record compiled 2026-08-18 from the 2025-26 directory. | Faith › Small Groups, built from the same directory page on 2026-11-29: "nine faith clubs are listed for 2026–27" (L704), naming Daughters of Mary, Sons of St. Joseph (L710), Roamin' Catholic and The Soul Servants of Uplifting Lives (L723). None of the four is among the 76. | A (source moved: the directory was rebuilt for 2026-27) | https://www.charlottecatholic.org/departments/campus-ministry/clubs (Chrome, today): "The following clubs have been updated for the 26-27 school year." **61 clubs**: Education 16, Service 12, Community 7, Culture 5, Sports 13, General Interest 8. All nine faith clubs are listed. Many of the 76 are gone (Alopecia, Medical Pathways, Think Pink, Caritas, Mel's Diner, Campus Ministry Club and others), and 27 are new (Mock Trial, Moot Court, HOSA, Film Club, Theatre Club and others). "Voices for Life Staff Advisor: Mrs. Cona Room: 200 & 202"; "Fellowship of Christian Atheletes Staff Advisor: Mr. Christmas Room: Gym". | Rebuild the Charlotte Catholic club catalog and every restatement from the 2026-27 directory: the tile and Compare 61, category counts and their qual, "Service is the largest block" (Education is now largest at 16), "Culture … 4 of 76" (now 5), the 23-service-clubs tile and its named list, the Honor Societies and Applicant's Edge "76-club directory" lines, the Academic & Competitive card (Mock Trial and Moot Court are now listed), and advisor/room lines. Keep the Faith card as it is (it already matches). Data only, but a re-research pass: overlay paths move in Phase 2. The settled R8 row "clubs 76 / 15 / 23" will move with it. The school profile's "over 50" still stands beside the count. |
| CCHS-W2 | Charlotte Catholic | Sports › Winning Record (headline, matrix 2026 column, notes) | "79 state championships since 2000 — four of them in 2026 alone." (`sportsPrograms/charlotte-catholic.ts:151`, L1618-1619); matrix Girls golf "RUNNER-UP · STATE · —", note "Runner-up in fall 2024, then NCHSAA champions in fall 2025." (`:207-209`, L1659-1663); Boys soccer "— · STATE · —", note "NCHSAA champions in fall 2025." (`:212-214`, L1664-1668) | NCHSAA fall 2026: Charlotte Catholic won the 6A girls golf team title (Oct 26-27, 2026) and the 6A men's soccer title, 4-1 over Middle Creek (Nov 19-21, 2026). So calendar 2026 holds at least six titles, and the matrix's 2026 cells for both programs are wrong. | A (source moved: fall 2026; the X2 class) | https://www.nchsaa.org/2026-womens-golf-championships/: "held October 26-27, 2026", 6A row "Sapona Golf Club Charlotte Catholic …" under "Class Course Team Champ". https://www.nchsaa.org/2026-mens-soccer-championships/: "Charlotte Catholic 0 4 4 Middle Creek 0 1 1". Volleyball 2026: no Catholic title. Women's tennis and football 2026 pages not found (football's final is not yet played): unchecked. | Matrix: Girls golf 2026 → STATE, note "Runner-up in fall 2024, then NCHSAA champions in fall 2025 and fall 2026."; Boys soccer 2026 → STATE, note "NCHSAA champions in fall 2025 and fall 2026." Headline: date the "four" ("four of them in winter and spring 2026") or recount once tennis and football are known. Keep 79 as the school's own figure (LAT-V1 ruling: never type a computed total), also at L1373, L2291, L2299, L2313. The Wells Fargo Cup card is unaffected (2025–26 window). Cross-school: X2 class. Round 5's check (2026-11-22) missed the girls golf title, which was already decided on Oct 27. |
| CCHS-W3 | Charlotte Catholic | The Arts › Theatre & the Blumeys; Studio to Gallery faculty line | "Marcus Riter has led theatre at CCHS for twelve years." (`artsPrograms/charlotte-catholic.ts:134`, L1224); "Marcus Riter (theatre, twelve years)" (`:249`, L1344) | An undated "N years" goes stale every year (sweep item 6). Our record copied it on 2026-08-18. | C (undated figure) | https://www.charlottecatholic.org/academics/visual-and-performing-arts/meet-the-faculty (Chrome, today): "Mr. Riter has been teaching at Charlotte Catholic for 12 years and has been in education for 17 years." The page carries no date. | Attribute it rather than recompute it: "…has taught at CCHS for twelve years, the school's faculty page says" at :134, and "(theatre; twelve years at CCHS, per the faculty page)" at :249. Text only. |
| COV-W1 | Covenant Day | Faith & Spiritual Life › Ask the School, against Admissions | Ask: "Who is interviewed at each grade: parents only, or the student too?" (`faithLife/covenant-day.ts:395`, L692); its verify note (`:312`) treats the FAQ and process page as disagreeing. | Admissions answers it on the same page: "Student interview: No / No / Yes — the first band where the student is interviewed" (L86-89); "There is no student interview at this age" (L61); "a parent interview with the Admissions Director" is constant in every band (L111). | A (our framing; the school's pages agree) | https://www.covenantday.org/admissions/faqs (Chrome, today): "The interview with the parents and student (grades 6-11)". https://www.covenantday.org/admissions/process: "…schedule your parent interview with the Admissions Director … every applicant will schedule a time to join us on campus." | Remove the ask from Faith › Ask the School (the list has no printed count, so nothing else moves), and change the verify note to say the two pages agree. If a question is wanted, ask what the student interview in grades 6–11 covers. Text only. |

## Part 3: R8 triage

Against `scratchpad/r8.txt` and `consistency6-data/r8.txt`.

- **New since round 6:** Charlotte Catholic "institutions: 199 vs 54" and Covenant "institutions: 225 vs 35". The 54 and 35 come from the new Compare row `all-commits-2426` (athlete commitments), the 199 and 225 from the college lists. Not a conflict: athletes vs colleges. The same artefact appears at Charlotte Christian ("2 vs 48"). Worth adding to the settled R8 table.
- Charlotte Catholic AP 22 / 2, seniors 336 / 56 / 67, students 1330 / 9 / 10 / 11 / 12, clubs 76 / 15 / 23: unchanged, settled. The clubs row's values will move under CCHS-W1.
- Covenant camps 29 / 19, seniors 1 / 85, ensembles 1 / 9: unchanged, settled.

R8 saw none of the four Part 2 findings.

## Checked and consistent

- **Faith & Spiritual Life (both), against every other card:**
  - Covenant: Bible by grade vs Course Offerings JK–12 rows. 3.5 of 25 Bible units in Courses, Faith and College Support. Worship Leadership course. Worship bands. Zach Thompson's title. ~20 Goodness Gorillas sites. Doulos twice a year. ContainIt 30+ teens. Mission trips. Partner network. No service-hour requirement (Clubs subhead and Compare). Pastor's form JK–11. $400 church discount vs Financial Aid. All eleven Compare faith rows vs the cards.
  - Catholic: 14 Theology courses in Faith = 14 in the Course Offerings Theology department. 8 × 0.5 = 4.0 credits. Philosophy in 9th grade (also College Support's "Class of 2028" line). 70 hours = 10 + 20 + 20 + 20, with ≥5 parish hours, in Faith, Clubs, Compare and College Support. The March 1 / April 1 and Canvas / Google form attribution is identical in Faith, Clubs and College Support. Mass five days a week (Mon, Tue, Thu, Fri + Wednesday). Confession four days. MACS capital fee vs $1,995. Advisors named in Faith vs Clubs (Sifuentes, Kennelly, Friedman, Christmas, Best). All eleven Compare faith rows.
- **College Pipeline (both):** rosters recounted by class and level. Funnels, bars, tiles, the "13 of 54" baseball and "11 each" football/lacrosse sentences, the four 247-ranked signees and "No. 15 in North Carolina", Covenant's "ten sports" and its D1 placement list. All Compare quals.
- **Admission Rates (both):** every Fall 2026 cell, pooled 59.9% (329/549) and 56.0% (1,175/2,098), all five-year rates, "75–100%", "most applications". All six campuses are on Catholic's enrollment list. UNCW and UNCG are bolded (`enrolling: true`) on Covenant's acceptance list, matching the dashboard's enrolled counts.
- **Matrix vs Cup point sources (round 6's LAT-V3 check):** Covenant's matrix (softball STATE '25–26, boys soccer RUNNER-UP '24–25 and '25–26) equals its Cup point sources. Catholic (NCHSAA, published top only): all nine matrix rows agree with "Where Charlotte Catholic's points come from" for 2024–2026. The fall 2026 gap is CCHS-W2 and lies outside the Cup window.
- **Arithmetic:**
  - Covenant tuition deltas and %, $7,300 spread, 3.05% → $695, the JK–12 / 6–12 / 9–12 Compare runs. Extended Day ×2/×3 rows, $4,464, $2,232, $6,696, $522. Summer 8 weeks and 19 camps. Sports 18 = 8 + 4 + 6, 43 chips, 8 JV.
  - Catholic $23,827, $6,521 ≈ 30%, $86,248 / $60,164 / $94,248. 199 / 26 AP / 43 Honors / 18 Advanced / 39 V&PA / 12 Honors arts. 20 sports. 21 Learning Support staff. 13 Options courses.
- **Not reported, on purpose:**
  - Faith-card conflicts the faith-area rule sends to Ask the School while the card prints the published fact: Covenant Fort Caswell / Kanuga; Catholic 5 vs 10 parish hours, senior retreat overnight, Confession hours, Mass time.
  - Catholic "A family's faith … Not stated" beside Financial Aid's Community rate ("the price to a family with no parish affiliation"). A non-parishioner price is not an admission rule.
  - Covenant's field hockey "state runner-up in 2022" lies outside the matrix window. The 2022–23 NCISAA bracket's final could not be read cleanly from the archive text.
  - Covenant's "350-student high school" has no second enrollment figure to disagree with.

## Files touched

Appended `### Re-verification 2026-12-06 (plan consistency7, self-scan)`. Files marked + had no `## Method`, so one was added at the end.

- `source-material/student-clubs/charlotte-catholic/Charlotte Catholic - Student Clubs - Club Catalog and Overview.md` + (CCHS-W1)
- `source-material/sports/charlotte-catholic/Charlotte Catholic - Sports - Program Championships and College Commitments.md` + (CCHS-W2)
- `source-material/the-arts/charlotte-catholic/Charlotte Catholic - The Arts - Program Facilities and Recognition 2026.md` (CCHS-W3, under its existing `## Method`)
- `source-material/faith-spiritual-life/covenant-day/Covenant Day School - Faith and Spiritual Life - Official Site Research.md` (COV-W1, under its existing `## Method`)

No student name was written. The club directory and faculty pages name adults only. The NCHSAA pages name athletes, and none was copied.

## Settled, skipped

- **S8:** CCHS L1691 ("plus Notre Dame" in the Power Four definition), L1718 (the Notre Dame football row at P4). Covenant has no Notre Dame row.
- **R8 table rows:** CCHS AP 22 / 2, seniors 336 / 56 / 67, students 1330 / 9–12, clubs 76 / 15 / 23 (to move under CCHS-W1); Covenant camps 29 / 19, seniors 1 / 85, ensembles 1 / 9.
- S1–S7, S9–S14: no instance on these two pages.
