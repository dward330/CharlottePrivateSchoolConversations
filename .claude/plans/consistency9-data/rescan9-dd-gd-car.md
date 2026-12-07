# Consistency re-scan (round 9, plan consistency9): Davidson Day · Gaston Day · Carmel Christian

Scanned `main` at a021aaa7 on 2026-12-07. `L<n>` is a line of `pages/<slug>.txt` in this scratchpad.
Data paths are under `src/data/`. No non-athlete student is named here.

How this was checked: every round-8 row for these schools (`consistency8-data/findings.md`,
`rescan8-dd-gd-car.md`, `consistency8.md` Decisions and Implementation notes) was traced to today's
dump and data. Since round 8, these schools' only data changes are the DD-X1 tile label and the CAR-X1
season-detail sentence. Each new form was searched across the page and Compare. All three dumps were
then swept in full (sections 1–10), with every Compare cell and qual compared to its page.
Live pages were read in Chrome on 2026-12-07 because curl gets HTTP 403 on davidsonday.org.

## Part 1: regression check of round 8

**Counts: 5 rows. RESOLVED 2 · UNCHANGED BY DECISION 3 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0.**

| id | status | where | note |
|---|---|---|---|
| CAR-X1 | RESOLVED (recorded deviation: split sentence) | carmel L1089; `sportsPrograms/carmel-christian.ts` ~L171 | "Season records, state finals included (MaxPreps): 2021–22 26–3, 2022–23 28–4. MaxPreps season records for earlier years: 2016–17 21–6, 2015–16 22–8." "Regular-season" appears 0 times. Agrees with matrix L1058-1061, bar L1086 and the 28–4 restatements (L1107, L1124) |
| DD-X1 | RESOLVED | DD L1371-1372 | "63–15–1 · boys record, 2021–22 to 2024–25". It is the only 63–15–1 on the page, and it no longer reads against the three-season bar at L1290 |
| GD-U5 / S11 | UNCHANGED BY DECISION | GD verdict ask | Settled S11; the ask is still in place |
| LAT-U14 (GD Nike rows) | UNCHANGED BY DECISION | GD Summer catalog | The approval covered Latin only |
| GD English review item 1 | UNCHANGED BY DECISION | GD L287 | "Nominated for Best Direction." kept by the user |

## Part 2: new findings

**2 findings: A 1 · C 1.**

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| DD-Y1 | Davidson Day | Sports › Honors & Pro Alumni (Team state championships) vs Winning Record matrix and Cup point sources | "The school’s page counts 37 team titles across 13 programs through 2025–26" (`sportsPrograms/davidson-day.ts` ~L458, L1350) | Boys Tennis '25–26 "STATE 5–0 final" and "Four straight, 2023–2026" (L1232-1234); "Boys Tennis State champions 2023, 2024, 2025, 2026" (L1209). The school's 37 leaves out the 2026 title, so "through 2025–26" misdates its count | A (our year label) | https://www.davidsonday.org/athletics/history-and-achievements (Chrome, 2026-12-07): "37 team state championships". Its list's newest year is 2025, with "Boys' Tennis 2023, 2024, 2025". The listed years sum to 37 across 13 programs. The record already says the board omits the 2026 boys tennis title (Wells Fargo Cup Standings record, 2026-11-20 Method entry). The "through 2025–26" came from the round-5 DD-U1 fix | Drop the season: "The school’s page counts 37 team titles across 13 programs. Its list does not yet include the 2026 boys tennis title." Or use "through 2024–25". Text only (extracted prose, Phase 2). No value change; 37 stays the school's figure |
| DD-Y2 | Davidson Day | Student Clubs › Academic & Competitive Clubs vs Financial Aid › Section 04 | "the Acclaim Scholars merit program" (`clubClusters.ts` ~L314, DD L590) | "BOTH SCHOLARSHIPS REQUIRE NEED … Neither is a pure merit award sitting on top of a need-based package — qualifying for need-based assistance is a precondition for each." (`financialAidReports.ts` ~L1269-1282, Section 04) | C (same award, two descriptions) | https://www.davidsonday.org/admission/tuition-and-affordability (Chrome, 2026-12-07): "Acclaim Scholars, which are for students in the class of 2030 … Merit and a demonstrated financial need criteria must be met." Both cards are true, but "merit program" next to "require need" reads as a conflict | Clubs note: "the Acclaim Scholars program (merit and financial need, Class of 2030)". Text only (Phase 2). Not seen at GD or Carmel |

No other value conflict was found.

## Part 3: R8 triage

Compared with `consistency8-data/r8.txt`: these schools' groups are identical, and Carmel has none.
Every group exactly matches a `settled.md` row (listed under Settled, skipped). No groups are new.

## Checked and consistent

- **Carmel.**
  - Courses recounted: 92 HS entries, 16 AP, 9 departments; 47 MS; 11 LS. Arts "1 AP + 3 Honors" against the course list.
  - Faith: tiles ($600, 20 hours, 4 of 27 credits) against Sponsoring Church, Financial Aid and Compare. The board's 12 vs 13 is attributed and asked. Ignite / Christian Leadership against the courses.
  - Clubs "~5": 3 HS honor societies + Student Council + Timothy Project. Timothy hours match in Faith and Clubs.
  - Sports: 29 chips and 9 sports; 14 HS / 12 MS / 3 sides as listed. Cup: lead row for all six years, gap −532.5, best season 62.5, 2025–26 race totals.
  - Pipeline recounted from the 20 rows: 6 D1, 1 P4, 4 D1 basketball, 6 tennis.
  - Blumey ledger: six 2026 categories; the two three-year students.
  - NC table: 689 / 402 pooled. After School: $2,205, ≈$11/afternoon, S6 qual. Summer: 36 camps (6/5/5/7/6/7), $540, $45/day.
  - Tuition: spread $6,250; runs $210,800 / $126,300 / $75,000. Every Compare cell and qual.
- **Davidson Day.**
  - Course counts and the 22-vs-26 AP attribution.
  - Global: nine digs, 14 asks, and 10 / 13 / 500 students.
  - Learning Support: 13 LEC + 5 = 18 staff; 9 learning specialists; every group's published / not-stated counts; 11 asks.
  - Sports: season headers 6 / 5 / 7; 14 named sports. Cup: lead row for all six years, gap −182.5, spring 140.
  - Bars 66–19–2, 69–31 and 42–20. Pipeline: 21 / 13 / 5, basketball 7, soccer 6, D1 by sport, Class of 2026 eight.
  - Laatsch 5 titles. Ivy absences.
  - Tuition: spread $4,320, aid ceilings, runs $337,970 / $360,560 / $212,920 / $107,640.
  - Dismissal spread of 40 minutes. Every Compare cell and qual.
- **Gaston Day.**
  - Courses: 46 / 10 AP / 8 departments. Clubs 9 (2+2+3+1+1). Service ladder 25 / 40 / 50 / 100. Arts: 3 US ensembles, 3 Blumey nominations, 7 art schools.
  - Sports: titles recounted 4+4+3+2+1+1 = 15, five in 2021–22. Cup: lead row for all six years, gap −250, fall 145.
  - Pipeline 3 / 2 / 1 with the '27 row excluded.
  - Merit: averages ~$110K → ~$194K and $179K per awardee in 2025. AP 72% → 95%.
  - After School: $3,600, drop-in arithmetic. Summer: 27 camps, $1,200, $60/day.
  - Payment plans A, B and C recomputed for every band. Runs $295,280 / $182,440 / $93,240. Every Compare cell and qual.

**Looked at and not reported (wording or already handled):**
- DD `run-prek12` qual calls the $337,970 figure "the school’s Financial Aid report", while the page labels it "our arithmetic". The values agree; this is wording only.
- DD Ivy Plus "absent" lists only the four non-Ivy absentees, and R7 gates it.
- GD Fairies + Friends at $220 for a Mon–Thu week was re-checked in round 4 and noted in round 7.
- DD "20 seasons at Cahal Pech" is attributed and settled in earlier rounds (DD-T2, DD-V1).

## Files touched

- `source-material/sports/davidson-day/Davidson Day - Sports - Wells Fargo Cup Standings 2020-2026.md`:
  appended `### Re-verification 2026-12-07 (plan consistency9, self-scan)` under its last existing
  `## Method` (DD-Y1 evidence).
- `source-material/financial-aid-tuition/davidson-day/Davidson Day - Financial Aid and Tuition - Tuition History.md`:
  appended the same heading under its existing `## Method` (DD-Y2 evidence).

## Settled, skipped

- **S3** (GD camp care period; Compare `summer-care-span` qual $25/week, $35/week): unchanged.
- **S6** (Carmel after-care cell '$245/mo', qual with grades 1–8 basis): unchanged (Carmel L1601).
- **S10** (GD iGEM, ≥9): unchanged (GD L152).
- **S11** (GD undated college list; 231, 2 / 8, 6 / 17, ask in place): unchanged.
- **S8**: no Notre Dame row on these pages. **S1**: no school here at 75 / 75.
- **R8 rows**: DD teams 35/33 (L741, footnote L769); DD students 565/13/10/18/500/4/1; DD institutions
  2/70/278; GD teams 19/7/5/20; GD camps 1/27; GD seniors 1/35/18; GD institutions 2/231; GD students
  11/510; GD ensembles 2/3.
- S2, S4, S5, S7, S9, S12, S13, S14: no instance.
