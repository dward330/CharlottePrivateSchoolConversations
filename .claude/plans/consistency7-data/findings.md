# consistency7: rescan of consistency6

- **Date:** 2026-12-06
- **Mode:** RESCAN of round 6 (plan `consistency6`, PR #523)
- **SCANNED_SHA:** `7c1350bb` (main, equal to origin/main, clean `src/` and `scripts/`)
- **Previous scan base:** `638a4d3e` (43 commits and 408 data/content/source files changed since: the Faith & Spiritual Life area and its 11 Compare rows, the Providence Day revamp #551, the Top 6 NC card rolled to Fall 2026 with Enrolled #549/#556, the `all-commits-2426` row #526, K–8 Compare columns #564, Read Reviews)
- **Groups and sweep wall-clock (first run of the eight-group split, plan `scangroups`):** `cannon` 7m45s · `latin` 8m15s · `ccd` 8m24s · `hg-k8` 12m42s · `cc` 12m57s · `cchs-cov` 13m08s · `pd` 13m09s · `dd-gd-car` 14m17s. All 13 schools covered. `dd-gd-car` is still the pace-setter.
- **Files:** each sweep as returned (`rescan7-*.md`), `r8.txt`, and this file. Where they differ, this file is the verified version.
- **Verdict:** NOT CLEAN. Part 1 is fully clean (no row NOT RESOLVED, PARTIAL or REGRESSED). 34 new findings across 12 schools, in 30 rows after four cross-school merges (X1–X4).
- **Caused by round 6:** 0. No regressed row, and no new finding sits inside text that round 6 added. The new findings come from work merged since (the Faith area, the PD revamp, the all-commits row) or are older text no round had caught.

## How this was verified

- Every quoted Part 2 value was grepped in the page dumps built from `7c1350bb`: all hold. Two matched only after allowing for the dump joining a label to its value (`Girls Lacrosserunner-up 2021, …`, `Global LeadershipAdvancedHistory`).
- Data lines were opened for TRI-W1 (`afterSchoolPrograms/trinity-episcopal.ts`: three `gradeLabel: 'K–8'` rows whose `desc` says the grade band is not published), HG-W1 (`admissionsPrograms/hickory-grove-christian.ts:918` against `faithLife/hickory-grove-christian.ts:409`, whose own source note says "(4th & 5th)"), and the camp catalogs below.
- **Cross-group checks (Step 5 §2a), run by the parent:**
  - *Camp "N of M listed" intros* (CAN-W1): Country Day has the same mismatch (new row CCD-W2). Its 72 rows each list several weeks, while the 132 counts one row per week. Providence Day's "70 of the 170 published camp rows" is **consistent**: the brochure's 170 are camp rows spanning sessions (151 names, 231 camp-sessions), which is the basis of our 70 rows. Latin and Charlotte Christian already state their basis.
  - *`dayLabel` "Mon–Fri" on a row whose own text prices a four-day week* (CC-W2): Cannon has 5 such rows (new row CAN-W7: Adventure Camp, Cannon Baseball, Golf, Busy Bees Active Adventures, Music Tech for Beginners, each including Week 2). Trinity's STEM Champions Academy matched but is not a conflict, because its row is the five-day week and only mentions the separate four-day version. Round 6 rejected labelling rows where only the headline stated the short week. These rows state it themselves, as PREP-V1's did.
  - *"not counted … on the Compare page until the athlete signs"* (GD-W1): Cannon carries the same sentence beside a "6 · Current seniors committed" tile (new row CAN-W8). Catholic, Christian, Latin and Providence Day say "the Power 4 and Division I rows", which is true, so they are not findings.
  - *Matrix vs Cup point sources* (CCD-W1, DD-W1): also Cannon's CAN-W6 (girls track runner-up 2026). The check is clean at Latin, Christian, Gaston Day and Carmel. Catholic's NCHSAA card has no conflict.
  - *Cup best-finish ties* (CAN-W5): only Cannon has a tied best place among the seven Cup schools.
  - *"No arts faculty named"* (CC-W1): Latin, Davidson Day and Gaston Day make similar claims. No other card on those pages names an arts teacher, so they are not findings. CC-W1 stays Charlotte Christian only. Its conflict comes from the Faith "Who Leads" card naming arts staff.
- **Live sources:** the sweeps read live pages in Claude in Chrome (charlottechristian.com directory and Upper School page, charlottecatholic.org clubs and faculty pages) or by curl (archives.ncisaa.org, nchsaa.org, MaxPreps, clshawks.com, the Hickory Grove checklist PDF, a PD Wayback capture). providenceday.org and cannonschool.org returned 403, and carmelchristian.org 503; those rows rest on committed records, as each row says. **Re-open each before typing a value.**
- **Names:** every sweep file and the full diff of the source-material appends were screened against the local name list. The only hits were one list entry that equals the school slug `charlotte-latin` (a path, not a person), so 0 real hits. No Latest News content was scanned. Every student named in a sweep file is an athlete named for athletics.

## Part 1: regression check

| group | rows | RESOLVED | NOT RESOLVED | PARTIAL / REGRESSED | UNCHANGED BY DECISION | n/a |
|---|---|---|---|---|---|---|
| pd | 72 | 70 | 0 | 0 | 2 | 0 |
| ccd | 74 | 68 | 0 | 0 | 3 | 3 |
| latin | 90 | 83 | 0 | 0 | 1 | 6 |
| cannon | 48 | 46 | 0 | 0 | 2 | 0 |
| cc | 49 | 47 | 0 | 0 | 2 | 0 |
| cchs-cov | 14 (13 named + the cumulative group) | 14 | 0 | 0 | 0 | 0 |
| dd-gd-car | 44 (77 IDs) | 39 | 0 | 0 | 5 | 0 |
| hg-k8 | 42 | 41 | 0 | 0 | 1 | 0 |
| **all** | 433 | 408 | **0** | **0** | 16 | 9 |

The groups counted rows differently (cchs-cov counted round 6's rows plus one cumulative line; dd-gd-car merged IDs into rows), so the row total is not comparable with round 6's 516. Round 6's specific rows all landed: CAN-U7 (the arts headline now matches its point), CAN-V1, PD-V1, PD-V3, PREP-V1 (`'Mon–Thu (June) · Mon–Fri (July)'`), DD-V1, COV-V1 and LAT-V1 to V5. X1 (the dated low and high chips) rolled forward correctly to Fall 2026 at all 11 high schools, with ties named.

## Part 2: new findings (verified)

| id | cat | school | section(s) | value A | value B | proposed change | marks |
|---|---|---|---|---|---|---|---|
| PD-W1 | A | Providence Day | College Support Verdict vs tile and chip | Verdict "$21M+ in merit offers to 82% of the Class of 2026" (`collegeSupportPrograms/providence-day.ts` ~L1084, L2582) | Tile and chip "$21M … 82% of seniors honored" (L1811–1812, L2301). The school's 82% is merit scholarships **or academic honors** | "…more than $21M in merit scholarship offers to the Class of 2026, with 82% of its seniors offered merit scholarships or academic honors." | — |
| PD-W2 | A | Providence Day | Scholarship chips; Verdict | "18th Morehead-Cain · QuestBridge → Stanford · 2 ROTC · West Point" undated in the Class of 2026 block (L2301, L2582) | They are Class of 2025 (Edge L2572; the record says 2026 has none). The revamp dropped the dating chip | Label them "Class of 2025" in the chips and the Verdict | — |
| PD-W3 | B | Providence Day | Enrolled block vs acceptance list | Stevenson shows one Class of 2026 graduate enrolled (L2276; Sports roster '26 lacrosse) | Not bolded on the 2023–2026 list. The profile does not bold it, but the school's live acceptances page does | Attributed note by the enrolled block; keep the dev-only flag | — |
| PD-W4 | A | Providence Day | Global Exposure ask vs Financial Aid | Ask names three funds "under Financial Assistance Beyond Tuition" (`internationalTravel/providence-day.ts` L815, L890) | Financial Aid "2 funds … (Murdock, Latchwood)" (L3500). The cited Wayback capture puts Bhandari Mehta under "Diversity Funds" | Reword the ask; fix L119 of the Global Exposure Source URLs record | — |
| PD-W5 | C | Providence Day | College Support Verdict | "five counselors for 754 Upper Schoolers (about 35 students per class each)" (L2580) | 754 ÷ 4 ÷ 5 ≈ 38; the school's ~35 is per graduating class (179 ÷ 5) | Drop the 754 pairing | — |
| PD-W6 | C | Providence Day | Global Exposure, College Support, Compare `travel-credential` qual vs Course Offerings | "Advanced Global Leadership Capstone" (L837, L846, L2564) | "Global Leadership (Advanced)" (L366) | Give both names at first mention (the PD-T16 pattern) | — |
| PD-W7 | B | Providence Day | College Support Edge | "81% of Upper School faculty hold advanced degrees" (L2573, the profile) | The rebuilt Upper School page says 68% | Attribute both, or at least add a dev-only verify flag as for 753 / 31 AP / 91% | — |
| PD-W8 | D | Providence Day | Sports | "one five-star and seven four-stars in the 2025 football class" (L1651) | Roster: 7 Class of 2025 football commits, one with a national rank (L1663). Only source is On3, a refused host | User decides: attribute and date, or drop | — |
| LAT-W1 | B | Charlotte Latin | Sports › Winning Record | Field hockey "RUNNER-UP 17–5" and bar "42–19 (.689)" (`sportsPrograms/charlotte-latin.ts:192`, `:224`; L1313–1317, L1337) | Record says 16–5 and 41–19 (.683). MaxPreps: 16-5 / 11-8 / 14-6. clshawks.com: 19-5-1 / 15-9 / 14-6. 17–5 was computed from the pre-final bracket cell | Drop the '25–26 record from the runner-up cell (as round 6's three new rows). Put the bar on one basis: (a) MaxPreps 41–19, like the other five bars, or (b) the school's 48–20–1. Dev comment naming all three | user picks the basis |
| CAN-W2 | A | Cannon | Sports › College Pipeline | "strongest recruiting signal is its underclassmen … Brooke Busby (’27) has committed to Princeton" (`sportsPrograms/cannon.ts` L255, L1173) | Same card: "Six current seniors … Princeton" (L1157), the '27 row, tile "6 · Current seniors committed" | "…strongest recruiting signal is in girls basketball … Brooke Busby (’27), a current senior, has committed to Princeton." | — |
| CAN-W3 | C | Cannon | Sports › Coaching | "The continuity anchor · Girls Basketball, 11 seasons" (L467, L1225) | "taking the girls job in 2015–16" (L1233), "since 2015" (L1237) | Kicker → "…Girls Basketball, since 2015–16" | — |
| CAN-W4 | A | Cannon | Sports › Coaching | "A 500-win college head coach running boys basketball" (L451, L1214) | "500+ · career wins — 344 college, 156 high school" (L1218–1219) | "A former college head coach with 500+ career wins running boys basketball, …" | — |
| CAN-W5 | C | Cannon | Sports › Wells Fargo Cup headline | "Best finish: 4th in NCISAA 4A, 2023–24." (`en.json` `cup.headlineNever`; the lib keeps the most recent tie; L894) | Table shows 4th in 2020–21 too; tile "463.75 peak score (2020–21)"; Compare `cup-best` qual "Also 4th in 2020–21" | (a) name every tied season: a lib variable plus a template change in all ten catalogs, or (b) accept that the Compare qual carries the tie. Only Cannon has a tie today | **CHROME** if (a) |
| CC-W1 | A | Charlotte Christian | Arts (Theatre, Music, Verdict headline and ask) vs Faith › Who Leads | "No music faculty, directors or chairs are named anywhere on the school’s pages." (`artsPrograms/charlotte-christian.ts:262`, L1230); "faculty are entirely unpublished" (:349, L1270); "the only names findable date to 2016" (:379, L1280); "No current director or technical director is published" (:149, L1179) | Same page names a Fine Arts & Worship Coordinator and a Broadcasting and Film teacher (L953–954). Today's directory (Chrome, 18 pages) lists a Director of Fine Arts, Band and Orchestra Directors, two Theatre teachers, art and music teachers | Say the arts *branch pages* name no faculty and the directory lists directors; reword the ask. L1268 stays | — |
| CC-W3 | A | Charlotte Christian | College Support › Applicant's Edge vs Clubs and Global Exposure | "Winterim puts every student somewhere off campus each year" (`collegeSupportPrograms/charlotte-christian.ts:641`, L2223–2224) | Clubs "…internships and on-campus options" (L1078); Global Exposure "local and domestic experiences" (L522). Live US page: "multiple on-campus, in-town, domestic, and international opportunities" | "…Winterim gives every student a week of on-campus, local or travel experiences each year…" | — |
| CC-W4 | A | Charlotte Christian | Global Exposure ask vs Clubs and College Support | "Is a global certificate, or the Seal of Biliteracy, offered school-wide?" (`internationalTravel/charlotte-christian.ts:784`, L755) | "Seal of Biliteracy: Implemented in 2019 … 7% of the Class of 2026 earned it" (L1122, L2230) | "The school awards the Seal of Biliteracy (7% of the Class of 2026). Is a global certificate offered?" Compare `travel-credential` stays null | — |
| CC-W5 | C | Charlotte Christian | Course Offerings › MS electives vs Faith › Small Groups | "Grades 7–8: Game Changers, Kingdom Council, …" (`courseOfferings.ts:4347`, L239) | "eighth graders can serve on a Kingdom Council" (`faithLife/charlotte-christian.ts:314`, L863). The 2026–27 MS guide's grid says 7/8 and its course entry says 8 | "…Kingdom Council (grade 8)…" (follow the course entry) | — |
| CCHS-W1 | A (source moved) | Charlotte Catholic | Student Clubs (catalog, Affinity, Honor Societies note), Applicant's Edge, Compare `us-organizations` vs Faith › Small Groups | "76 clubs across six categories … Service is the largest block at 23 clubs" (L881–883), category counts 16/23/9/4/15/9 (L883, L1064), "Culture is the smallest category 4 of 76" (L1065), "Use the 76-club directory" (L2296), Compare '76' and qual (`metricValues.ts:1805`); directory captured 2026-08-18 | Faith: "nine faith clubs are listed for 2026–27" (L704, L723), four of them absent from the 76. Live directory "updated for the 26-27 school year" (Chrome): **61 clubs**, Education 16 · Service 12 · Community 7 · Culture 5 · Sports 13 · General 8; advisor and room changes | Rebuild the catalog and every restatement from the 2026–27 directory (61; Education now largest; Culture 5; the service tile; the "76-club directory" lines; the Academic & Competitive card, where Mock Trial and Moot Court are now listed; advisors). Faith card unchanged. The settled R8 "clubs 76/15/23" row will move | large data rebuild |
| CCHS-W2 | A (X2 class) | Charlotte Catholic | Sports › Winning Record | "79 state championships since 2000 — four of them in 2026 alone." (`sportsPrograms/charlotte-catholic.ts:151`, L1618); 2026 cells "—" for girls golf and boys soccer (:207–214, L1659–1668) | NCHSAA fall 2026: 6A girls golf team title (Oct 26–27) and 6A men's soccer title, 4–1 over Middle Creek (Nov 19–21). Tennis and football 2026 unchecked | Both 2026 cells → STATE with fall 2025 and fall 2026 in the notes; date or recount the "four" once tennis and football are checked; keep 79 as the school's figure (LAT-V1 ruling) at L1373, L2291, L2299, L2313. Cup card unaffected | — |
| CCHS-W3 | C | Charlotte Catholic | Arts › Theatre; faculty line | "Marcus Riter has led theatre at CCHS for twelve years." (`artsPrograms/charlotte-catholic.ts:134`, L1224); "(theatre, twelve years)" (:249, L1344) | Undated "N years". The faculty page says "12 years" and carries no date | Attribute it to the faculty page; compute nothing | — |
| COV-W1 | A | Covenant Day | Faith › Ask the School vs Admissions | "Who is interviewed at each grade: parents only, or the student too?" (`faithLife/covenant-day.ts:395`, L692); its verify note (:312) calls it a page conflict | Admissions: student interview No / No / Yes (L86–89), "There is no student interview at this age" (L61), parent interview every band (L111). The FAQ and process pages agree | Drop the ask (the list prints no count); fix the verify note | — |
| CAR-W1 | C (edition) | Carmel Christian | Course Offerings › MS vs Faith | Teaser cites "the 2024-25 Middle School Curriculum Guide", "46 courses" (`courseOfferings.ts:6692`, L217–219); no Ignite the Sound, no Young Men / Young Ladies Bible Study; Christian Leadership row already moved to 2026–27 "Gr 6–7" in #544 | Faith, from the 2026–27 MS Electives guide: "Sixth graders can take Ignite the Sound" (L367), "Young Men and Young Ladies Bible Study · 8" (L421–423) | Re-read the 2026–27 MS guide in Chrome and rebuild the MS electives (add the three, recount 46, re-date the teaser). Fallback: a teaser clause saying Christian Leadership follows the 2026–27 guide | scope decision |
| HG-W1 | A | Hickory Grove | Admissions cross-band table vs band steps and Faith | Elementary records: "Report cards, at least two years · any IEP or 504" (`admissionsPrograms/hickory-grove-christian.ts:918`, L89) | Faith "Applicants in grades 4–12 fill in a Student Questionnaire" (L719); band steps "for fourth and fifth graders only" (:421, :450); live checklist (Revised 11/17/25) "Student Questionnaire (4th & 5th)" | `'Report cards, at least two years · Student Questionnaire (grades 4–5) · any IEP or 504'` | — |
| TRI-W1 | A | Trinity Episcopal | After School › Enrichments | Grades "K–8" on all three enrichment rows (`afterSchoolPrograms/trinity-episcopal.ts` ~L177/187/195, L719/724/729) | The same rows: "day, grade band and fee are not published"; Clubs lists Chess Club and Girls on the Run as Lower School (L443, L445) | `gradeLabel: '—'` on the three rows | — |
| TRI-W2 | C (label) | Trinity Episcopal, Charlotte Prep | Student Clubs › Competitions & Student Leadership column header | Header "Society" (`en.json` `tables.society`, `ClubsProgram.tsx:234`; TRI L492, PREP L232) over Mock Trial, Honor Council, Science Fair, Model UN | "Trinity has no honor-society chapter" (L491), "Charlotte Prep has no honor society" (L231). Only the card title was overridden | A per-school first-column header such as "Program" | **UX-GATE** (component), **CHROME** |

### Cross-school rows

| id | rows | cause | proposed change | marks |
|---|---|---|---|---|
| **X1** | CCD-W1 (C), DD-W1 (C), CAN-W6 (D) | The Winning Record matrix leaves out a final the Cup card on the same page lists inside the matrix window (the LAT-V3 shape). CCD: no Girls Lacrosse row (runner-up 2024, 2025; NCISAA finals lost to Latin and Providence Day). DD: no Girls Lacrosse row (runner-up 2026, lost 9–10 to Asheville School) and no Boys Swimming row (runner-up 2024, 212 to 341.5); `didNotWin` leaves out girls lacrosse. Cannon: girls track runner-up 2026 (Durham Academy 123, Cannon 112) absent | Following the LAT-V3 ruling, add each row with RUNNER-UP cells and no record (a bracket record is pre-final), with notes naming the winner. CCD: append after Boys Lacrosse (no overlay paths move). DD: add both rows and girls lacrosse to `didNotWin`. Cannon (D): ask whether the LAT-V3 ruling covers a track meet runner-up; re-open the 2026 results before typing | data only |
| **X2** | CAN-W1 (A), CCD-W2 (A) | A camp catalog intro "N of M listed below" where M is per-week rows and N is camp titles spanning weeks. Cannon: "76 of the 251 offerings are listed below" (`summer/cannon.ts` L27, L2175); the 251 are camp-weeks and the 76 rows hold 135 camp-weeks. CCD: "72 of the 132 published rows are listed below" (L2534); the intro itself calls the 132 session-level (~75 titles), while each of our 72 rows lists several weeks | Cannon: "76 of the roughly 180 camp titles are listed below" (Latin's form). CCD: "72 of the roughly 75 distinct camp titles are listed below" or equivalent; the session-level sentence stays. R2 checks only the row count, which is why it missed this | — |
| **X3** | CC-W2 (A), CAN-W7 (A) | A camp row labelled `dayLabel` "Mon–Fri" whose own description prices the four-day week (PREP-V1's cause). CC: 8 rows that run in Week 3 (`summer/charlotte-christian.ts` :116, :343, :382, :422, :461, :487, :735, :1062; L2430–L2941). Cannon: 5 rows that include Week 2 (Adventure Camp, Cannon Baseball, Golf, Busy Bees Active Adventures, Music Tech for Beginners) | CC: `'Mon-Fri · Mon-Thu in Week 3'`. Cannon: `'Mon–Fri · Mon–Thu in Week 2'`. Keep each school's own dash style. Rows whose text does not state the short week stay as they are (round 6's rejection of Prep's three rows still holds) | data only (dayLabel is extracted prose) |
| **X4** | GD-W1 (A), CAN-W8 (A) | The College Pipeline roster note says an unsigned commit is "not counted in the funnel, the sport bars or on the Compare page until the athlete signs" (`sportsPrograms/gaston-day.ts:286`, L806; `sportsPrograms/cannon.ts` ~L308, L1187). The same page's tile and the Compare row `seniors-committed` count it (Gaston Day 1; Cannon 6) | "…not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the athlete signs. It is counted in Current seniors committed." (Catholic, Christian, Latin and PD already say "the Power 4 and Division I rows", which is true) | — |

## Tally

| | A | B | C | D | total |
|---|---|---|---|---|---|
| Providence Day | 3 | 2 | 2 | 1 | 8 |
| Cannon | 5 | 0 | 2 | 1 | 8 |
| Charlotte Christian | 4 | 0 | 1 | 0 | 5 |
| Charlotte Catholic | 2 | 0 | 1 | 0 | 3 |
| Charlotte Country Day | 1 | 0 | 1 | 0 | 2 |
| Trinity Episcopal (TRI-W2 shared with Prep) | 1 | 0 | 1 | 0 | 2 |
| Charlotte Latin | 0 | 1 | 0 | 0 | 1 |
| Covenant Day | 1 | 0 | 0 | 0 | 1 |
| Davidson Day | 0 | 0 | 1 | 0 | 1 |
| Gaston Day | 1 | 0 | 0 | 0 | 1 |
| Carmel Christian | 0 | 0 | 1 | 0 | 1 |
| Hickory Grove | 1 | 0 | 0 | 0 | 1 |
| Charlotte Prep | (TRI-W2) | | | | 0 |
| **all** | **19** | **3** | **10** | **2** | **34** |

Of those, the PD revamp brought PD-W2, W3, W5 and W6. The Faith area brought CC-W1, CC-W5, COV-W1, HG-W1 and CAR-W1, and a live source moved for CCHS-W1. Fall 2026 results brought CCHS-W2.

## User rulings, 2026-12-06 (binding on the plan)

- **TRI-W2 approved:** a per-school first-column header ("Program") on the Competitions & Student Leadership table for Trinity and Prep. UX-GATE + CHROME: design it in the design project first, build, re-capture (CLAUDE.md UX standard); all ten catalogs.
- **CAN-W5 approved, option (a):** the Cup "Best finish" headline names every tied season (Cannon: 4th in 2020–21 and 2023–24). A lib variable plus a template change in all ten catalogs (CHROME). Not a layout change.
- **LAT-W1, standing rule (user: "Always go with official school website live verified data, for any school, when in this situation"):** when a third-party figure (MaxPreps, a bracket, a news site) disagrees with the school's own website, the school's live-verified figure wins. Latin field hockey moves to the school's clshawks.com figures (2025-26 "19-5-1", 2024-25 "15-9", 2023-24 "14-6", so 48–20–1). Re-open the pages live before typing. The win percentage uses the same formula as the other bars.
- **Latin's other five win-% bars:** re-check all six against the school's own schedule pages, so the chart uses one source. Where the school's figure differs from MaxPreps, the school's wins.
- **Rule candidates 1–3 approved:** build R13 (matrix vs Cup point sources) and R14 (camp `dayLabel` vs its own four-day price) as `check:consistency` gates, each calibrated to zero on the branch after its fixes land. Make R8 skip `all-commits-2426`, so the 11 phantom institutions groups are not settled one by one.
- **PD-W3 and PD-W7, the live page wins (user, follow-up the same day):** when the school's live web page and its own PDF disagree, print the live page's value and keep the PDF's in a dev-only flag. Both pages were re-read in Chrome on 2026-12-06 (appended to the College Decisions record's `## Method`):
  - **PD-W7:** https://www.providenceday.org/academics/upper-school says "68% Teachers with advanced degrees". The Applicant's Edge prints 68% in place of the profile's 81%. Scope checked: the tile sits in "Fast Facts Upper School" (beside 753 Total Students, the Upper School's enrollment), and the Lower and Middle School Fast Facts blocks carry no such figure. So the 68% is an Upper School figure, the same scope as the profile's 81%. The new wording keeps the page's own term, "teachers".
  - **PD-W3:** https://www.providenceday.org/the-pd-difference/college-guidance/college-acceptances bolds Stevenson University. Its key reads "Bold letters indicate schools enrolling more than one member of the Classes of 2023-2026"; the profile's key says "one or more". The plan makes the acceptance list's bold markers **and its key** follow the live page as a whole, not Stevenson alone. Diff the live page's full bold set against ours first, and report how many markers move.
- **PD-W8:** drop the On3 "one five-star and seven four-stars" line. Its only source is a refused host, and the roster shows 7 commits.
- **CAN-W6 (in X1):** the LAT-V3 ruling covers it. Add a Girls Track & Field row (— / — / RUNNER-UP, no record) after re-opening the 2026 results live (use Chrome; curl was reset).
- **CCHS-W1:** a full rebuild of Catholic's club catalog and every restatement from the 2026–27 directory (61). Update the settled R8 "clubs" row in the same change.
- **CAR-W1:** rebuild Carmel's Middle School electives from the 2026–27 guide, read in Chrome. Fall back to the one-clause teaser fix only if the guide cannot be read.

## Approvals the plan will need

- **TRI-W2** (UX-GATE + CHROME): a per-school first-column header on the Competitions & Student Leadership table for Trinity and Prep. Needs the user's approval, and the design-project step before building.
- **CAN-W5** (CHROME if option a): name every tied Cup best-finish season in the headline template, or accept the Compare qual as the place the tie lives.

## Decisions only the user can make

- **LAT-W1 (B):** the field hockey bar's basis: MaxPreps 41–19 (like the other five bars) or the school's own 48–20–1.
- **PD-W3 (B):** Stevenson bolding. The profile and the live acceptances page disagree; attributed note wording.
- **PD-W7 (B):** 81% (profile) vs 68% (rebuilt Upper School page): attribute both, or keep 81% with a verify flag only.
- **PD-W8 (D):** the On3 "one five-star and seven four-stars" line: attribute and date it, or drop it.
- **CAN-W6 (D, in X1):** does the LAT-V3 "add every runner-up row" ruling cover a track meet runner-up?
- **CCHS-W1:** confirm a full rebuild of Catholic's club catalog to the 2026–27 directory (76 → 61), which moves Compare `us-organizations` and a settled R8 row.
- **CAR-W1:** rebuild Carmel's MS electives from the 2026–27 guide (needs Chrome), or the one-clause fallback.
- **CCHS-W2:** tennis and football fall 2026 results are unchecked; the "four in 2026" recount waits on them.

## Rule candidates

1. **Matrix vs Cup point sources (R13 candidate).** Every Cup `pointSources` title or runner-up year inside a school's Winning Record `seasonLabels` needs a matrix row with a STATE or RUNNER-UP cell. It compares two data files and needs no web. It would have caught LAT-V3 (round 6), CCD-W1 and DD-W1, and flagged CAN-W6 for a ruling. Round 6 held it back as one school; it is now four. Calibrate to zero after X1 lands.
2. **Camp `dayLabel` vs its own short-week price (R14 candidate).** A camp row whose `desc` names a four-day week must not have a `dayLabel` with no "Thu". It reads only the row itself, so it needs no per-school registry of short weeks. That is what sank the turned-down short-week price rule, and the plan should say why this one differs. It would have caught PREP-V1 (round 6), CC-W2 and CAN-W7.
3. **R8 parser, not a rule:** R8's `colleges?` matcher (`scripts/check_consistency.mjs` ~L518) reads the Compare label "College commits (all levels)" as a college count, so `all-commits-2426` joins an "institutions" group at all 11 high schools. Have R8 skip that row (or the label) rather than settle 11 phantom groups.

## Settled entries skipped and reopened

- **Skipped, values unchanged:** S1 (PD, Cannon, Latin, CCD), S2 (Latin), S3 (DD/GD/Carmel), S4 (Cannon), S5 (Charlotte Christian), S6 (Carmel), S7 (CCD), S8 (Cannon, Christian, Catholic, CCD), S9 (CCD), S10 and S11 (Gaston Day), S12 (PD), S13 and S14 (Latin), plus every settled R8 row with unchanged numbers.
- **Reopened:** none. No *these values* entry has moved. The Catholic "clubs 76/15/23" R8 row **will** move if CCHS-W1 is fixed, so the plan must update that row in the same change.

## Settled candidates (R8 groups triaged as not a conflict, numbers confirmed)

- **Every "institutions … vs <all-commits-2426>" member** is athletes committed at any level against a college count. The members are Cannon 344/23, Carmel 214/20, Catholic 199/54, Christian 2/48, CCD 1/150/48, Latin 337/63, Covenant 225/35, Davidson Day 21, Gaston Day 3, Hickory Grove 158/7, and Providence Day's 77 and 86. Prefer the R8 parser fix (rule candidate 3) over settling these one by one. If the plan settles them instead, record these numbers.
- **Trinity camps 21/38/8/13/3/83:** 83 is the Compare `summer-camps` cell, equal to the sum of the five rows.
- *Left out:* Providence Day's seniors 179/35 and its changed "students" group. Both sit beside PD-W5 (the 754 pairing), which is still open.

## Source-material files appended (uncommitted, each under `## Method`)

Each got a `### Re-verification 2026-12-06 (plan consistency7, self-scan)` entry. Files marked + had no `## Method` heading, so one was added at the end:
- `source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md`
- `source-material/sports/charlotte-country-day/Charlotte Country Day - Sports - Redesign Research 2026.md`
- `source-material/the-arts/charlotte-christian/Charlotte Christian - The Arts - Arts Redesign Deep Research.md`
- `source-material/college-support/charlotte-christian/Charlotte Christian - College Support - Redesign Research 2026.md` +
- `source-material/student-clubs/charlotte-catholic/Charlotte Catholic - Student Clubs - Club Catalog and Overview.md` +
- `source-material/sports/charlotte-catholic/Charlotte Catholic - Sports - Program Championships and College Commitments.md` +
- `source-material/the-arts/charlotte-catholic/Charlotte Catholic - The Arts - Program Facilities and Recognition 2026.md`
- `source-material/faith-spiritual-life/covenant-day/Covenant Day School - Faith and Spiritual Life - Official Site Research.md`
- `source-material/international-travel/providence-day/Providence Day - International Travel - Source URLs.md`
- `source-material/sports/davidson-day/Davidson Day - Sports - Wells Fargo Cup Standings 2020-2026.md`

**Not written:** the HG-W1 re-verification for `source-material/admissions/hickory-grove-christian/Hickory Grove Christian - Admissions - Grade-by-Grade Application Plans.md`. The permission system denied that agent's write. Its evidence is the checklist PDF (https://files.smartsites.parentsquare.com/14485/newfamilyadmissionschecklistesnodate.pdf, "Revised 11/17/25": "Student Questionnaire (4th & 5th)" under 1st–5th Grade); the record's two older checklist URLs now return 404. The plan's implementer should add it.
