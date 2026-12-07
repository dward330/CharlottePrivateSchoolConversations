# Re-scan #8 (plan consistency9): Charlotte Christian (2026-12-07, main a021aaa7)

Page dump: `pages/charlotte-christian.txt` (3,247 lines). Line numbers are `L<n>` in that dump.

## Part 1: regression check of round 8

Round 8 (`consistency8-data/findings.md`, `rescan8-cc.md`) had **0 Charlotte Christian findings**, and
`consistency8.md` changed no Charlotte Christian app data. The only CC file it touched was a Method
note in the Sports record (PD-X1 superseded), which does not render.

**Counts (0 rows): RESOLVED 0 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0 · UNCHANGED BY DECISION 0.**

Cross-school items from round 8 that touch this page, re-checked:

| id | status | where | note |
|---|---|---|---|
| Latin softball row (round 8 outside-scope, built in consistency8) | consistent | CC L1556–1560; Latin L1338 | CC "Swept Charlotte Latin for the 2025 D1 title" (softball, '24–25 STATE 16–6) agrees with Latin's new note "Lost the 2025 final series to Charlotte Christian". |
| PD-X1 (PD 2024–25 boys basketball) | n/a to this page | — | Nothing on CC's card restates it. |
| Round-8 Decisions: CC's "which few schools do" | still present, outside value scope | L2335 (`afterSchoolPrograms/charlotte-christian.ts` ~L210) | Recorded in consistency8 as a sitewide follow-up, not built. See "Outside value scope" below. |

## Part 2: new findings

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CC-Y1 | Charlotte Christian | Sports › Winning Record, "What they didn't win" | "boys soccer and both boys distance titles (Christ School) · boys lacrosse, boys tennis and girls track (Durham Academy)" (L1579; `sportsPrograms/charlotte-christian.ts:179`). The line names no girls cross country and no boys swimming champion. | Sports Offered lists "Cross Country (B & G)" and "Swimming (B & G)" (L1311, L1317). The same card's matrix note says boys track went to Christ School (L1567), so "both boys distance titles" stands for boys cross country plus boys track. Providence Day's and Latin's lines on their own pages name girls cross country (Durham Academy) and boys swimming (Cary Academy) (PD L1621, Latin L1339). | A | https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/ (fetched today; it served fall and winter only): boys XC Christ School, girls XC Durham Academy, boys swimming Cary Academy, girls swimming Providence Day, boys soccer Christ School. Boys track is from the card's own note. | `didNotWin` → "… · boys soccer, boys cross country and boys track (Christ School) · girls cross country, boys lacrosse, boys tennis and girls track (Durham Academy) · boys swimming (Cary Academy)." Data text only, one prose unit for Phase 2. **Cross-school:** CCD's line (CCD L1522) also leaves out boys swimming (Cary Academy), Christ School's three titles and softball. Cannon's (Cannon L1150) leaves out boys swimming. Both schools field swimming. Each line picks its own subset and no rule says the list is complete, so the parent should decide whether "What they didn't win" means every 4A title the school contested. No current rule (R1–R16) reads `didNotWin`. |
| CC-Y2 | Charlotte Christian | Course Offerings › Middle School teaser vs its rows | "Grade-by-grade sequences across 5 areas plus three elective tracks" (L190; `courseOfferings.ts` CC `divisions[1].teaser`) | The Electives filter holds **four** rows: Fine Arts, Innovation and Personal Skills electives, plus "Language Arts & Life Fitness", whose own text says it is two strands, not electives (L234–241; `courseOfferings.ts` ~L4350). The 5 areas (Bible, Mathematics, Science, Social Studies, World Languages) give 20 rows; 20 + 3 = 23, but the header shows "24 courses" (L193). | A | Internal recount, no fetch. The row's description: "Both run as described strands across all four grades, without per-grade course titles published." | Teaser → "Grade-by-grade sequences across 5 areas, three elective tracks, and Language Arts and Life Fitness strands — Grade 5 begins Middle School here, not Lower." Data text only, so no UX gate. (Moving the row to its own department would add a filter chip and needs a UX gate. Not proposed.) The course-teaser rules read only "shown here as N entries" and AP counts, so no rule checks an "N areas / N tracks" teaser. Not checked at other schools. |

**Tally:** 2 findings, both A (CC-Y1 a cross-school list question, CC-Y2 a teaser count).

Considered and not reported:
- **Arts "2 AP + 9 Honors" vs Course Offerings' 3 Fine Arts APs (AP Music Theory) and 10 Fine Arts Honors.** This was ruled in round 3 (CC-S3, qual only), and the Compare qual names the guide's extra courses.
- **"3:05 auto-billing" vs Bridge Care to 3:15 / 3:35 (After School L2282, L2260).** Bridge Care is a registered plan. The 3:05 rule applies to an unregistered child. There is no value conflict.
- **Global Exposure "17 countries" vs 18 country names in the trip list.** England (2026) and Scotland (2026) count as one, the United Kingdom, and the Compare scope qual names the UK. That is consistent.
- **Clubs "19+ offerings in 2026" (L1078) vs Global Exposure "8 trips" in Winterim 2026 (L549).** The first counts every Winterim offering and the second counts only trips abroad.
- **Faith "Spiritual Life Prefect is one of nine senior student leaders" (L869) vs Clubs and Global Exposure "nine Upper School prefects".** Same count. Only the wording differs.
- **"Inside twelve months" (Coaching L1649): April 2025 to April 2026.** This sits on the boundary. It is wording, not a value conflict.

## Part 3: R8 triage

`r8.txt` for this school is byte-identical to round 8's.
- **teams 50 / 44**: settled row, skipped.
- **AP 22 / 21**: settled row (CC-5), skipped.
- **students (15 values)**: settled pattern. All but two are Winterim trip group sizes. The other two are 31 (the 2009–10 SCORE trip, stated identically at four sites: L519, L657, L723, L741) and 42 (Summer 2011 mission trips, L659). Both are program sizes. Not a conflict.
- No new groups.

## Checked and consistent

- **Admissions:** the deadlines (Jan 2 / Jan 15), the six-week decision gap (Feb 26 → Apr 9), the $100, $1,500, $1,250 and $65 fees, the 50% aid cap, and the aid dates (Nov 2, 2026 and Jan 22, 2027) all agree with Financial Aid. The eight steps are counted.
- **Course Offerings:** Lower School 2 Bible + 5 core + 6 enrichment = 13. Upper School has 11 department chips and 22 AP titles, which matches the teaser and College Support's ask.
- **Global Exposure:** 7+8+6+8+6 = 35 trips; "six to eight a year"; 17 countries (UK merged), which agrees with the Compare scope; Samaritan's Feet in four Winterims; 11 questions counted; Compare cells (7, from 9th grade, 0 homestays, 17, 3 continents).
- **Faith:** Bible credits 1+1+.5+.5+1 = 4; apply 2 published / 3 not stated and enrolled 5 / 1 recounted; 10 asks; three directors; 130 churches, which agrees with Clubs.
- **Clubs:** 14+5+3+1 = 23; 23+7+8 = 38; 9 prefects named; MS and LS club names agree with After School.
- **Arts:** 3 audition ensembles; 9 Digital Arts electives recounted from Course Offerings; Scholastic 54 at four sites; 3 honor societies agree with Clubs.
- **Sports:** chips 15+11+18 = 44; season headers 6/6/8; Cup lead row (+80, +2.5, +5, +22.5, +52.5, +65), the −345 gap, 67.5+45+235 = 347.5; Cup point sources against the matrix and coaching card (softball '25, baseball '26, track 2025 / runner-up 2026); football 6–42 agrees with PD's "beat Charlotte Christian 42–6"; 18 baseball titles = 17 under Simmons + 2026; funnel 48/36/11; D1 bars sum to 36; P4 split 6 football + 5 others; 21 Class of 2025 rows = 22% of 94; service academies '26.
- **College Support:** ~55:1 = 110 ÷ 2; testing 83/110 ≈ 75%, 90/110 ≈ 82%; 11 HBCUs counted from the list; Christian-college and HBCU enrollments agree with the pipeline roster.
- **After School:** 55-minute bridges; 2024–25 → 2026–27 rises 32/52/48/37/35% recomputed from the record; $2,925 = 9 × $325; ≈$15 per afternoon; MS $80/week.
- **Summer:** recomputed from `summer/charlotte-christian.ts`: 133 sessions, 96 camps, sports 34 sessions / 22 camps; tiers 3+17+18+90+2+1+2 = 133, matching every tier caption; estimate $635 and ≈$42 per day.
- **Financial Aid:** +$950 and +$3,300; 18.33% / 13.89%; 50% ceilings; 16 components counted; all-in = tuition + $300; $342,300 and $108,220.

## Outside value scope, reported for the user

Cross-school comparison phrases are still on this page, under the hard no-comparisons rule. Round 8
recorded them as a sitewide follow-up and did not build them:
- After School L2335 "which few schools do", L2359 "Few schools publish their after-school schedule at all", L2363 "among the later end times in this market", L2371 "though many schools provide one"
- Arts L1275 "Few peer schools mark arts achievement on the transcript this way"
- College Support L2173 "elective space that peer schools spend on other courses", L2223 "most peer schools do not have", L2227 "most schools offer", L2244 "peers offer", L2246 "few schools have"

## Files touched

- `source-material/sports/charlotte-christian/Charlotte Christian - Sports - Redesign Research 2026.md`: appended `### Re-verification 2026-12-07 (plan consistency9, self-scan)` under its existing `## Method` (the 2025–26 champions from HighSchoolOT, for CC-Y1). No names.

## Settled, skipped

- **S5** (Knights Nations not counted): L1054 "38 named organizations … (23 Upper + 7 Middle + 8 Lower)" with the scope line; L1057 "two global-awareness student groups". Values unchanged.
- **S8** (Notre Dame counts as P4): L1620, two Notre Dame rows at P4.
- **R8 rows:** CC teams 50 / 44 (L1296, L1329); CC AP 22 / 21 (L243, L2248); the CC students group (trip sizes).
- **CC-S3 decision** (round 3, qual only): Arts "2 AP + 9 Honors" (L1144).
- S1–S4, S6, S7, S9–S14: no instance on this page.
