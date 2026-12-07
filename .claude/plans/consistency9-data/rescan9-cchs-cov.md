# Re-scan #8 (plan consistency9): Charlotte Catholic · Covenant Day (2026-12-07, main a021aaa7)

Pages are `scratchpad/c9/pages/<slug>.txt`, quoted as `L<n>`. maxpreps.com read by curl (HTTP 200), its embedded ranking objects parsed.

## Part 1: regression check of round 8

Rows: every Catholic and Covenant row in `consistency8-data/findings.md` and `rescan8-cchs-cov.md` (CCHS-X1 is the only one; Covenant had none), against `consistency8.md` step 2 and its Implementation notes.

**Counts: 1 row. RESOLVED 1 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0 · UNCHANGED BY DECISION 0.**

| id | status | where (page line or file:line) | note |
|---|---|---|---|
| CCHS-X1 | RESOLVED | CCHS L1615, L1647; `sportsPrograms/charlotte-catholic.ts:195, 241` | Both texts are the plan's wording: "across twelve games, playoffs included: a 27–0 opening-round win over A.C. Reynolds, then a 27–19 second-round loss at Watauga. The team scored 235 points and allowed 198." and "…(3–3 conference): a 27–0 opening-round playoff win over A.C. Reynolds, then a second-round loss at Watauga." Restatements: coaching L1733 ("Led the 2025 team to a 7–5 finish and a 27–0 opening-round playoff win") and rivalry L1772 were left by the plan's decision. Neither implies a 13th game. Tiles 7–5 / 3–3 (L1729-1731), the Football bar 25–12 (L1645) and the matrix 7–5 cell all agree. |

## Part 2: new findings

**2 findings, both Charlotte Catholic, from one cause (undated rank lines). Covenant 0. C 1 · D 1.** Not UX-GATE, not CHROME.

| id | school | section(s) | value A (where: file:line, page L) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CCHS-Y1 | Charlotte Catholic | Sports › Honors & Pro Alumni, the honors ledger | "Football, state rank" / "#4 in NCHSAA 6A." / tag "#4 IN 6A" (`sportsPrograms/charlotte-catholic.ts:403`, L1711). No season, no ranker. The research record has the same bare line ("Football ranked **#4 in 6A**", record L197) with no URL. | MaxPreps, the ranker the lacrosse line beside it names, puts the 2025–26 team (7–5, out in round 2, L1647) at **#6** in North Carolina Division 6A. No season on MaxPreps shows #4: 2024–25 was #8 in Class 4A West, before 6A existed. | D | https://www.maxpreps.com/nc/charlotte/charlotte-catholic-cougars/football/25-26/ (curl, today): ranking objects "North Carolina Division 6A" rank 6 · "North Carolina" 35 · "National" 639 · "Charlotte" 20. …/football/24-25/: "North Carolina Class 4A West" 8 · "North Carolina" 17. | No change until the user decides. Either (a) supply the source and date for "#4" (it may be an in-season poll) and label it, e.g. "#4 in NCHSAA 6A (<ranker>, <date>)", or (b) replace it with the season-final MaxPreps figure: text "#6 in North Carolina Division 6A on MaxPreps, 2025–26.", tag "#6 IN 6A". Data text only. |
| CCHS-Y2 | Charlotte Catholic | Sports › Honors & Pro Alumni (headline, ledger) · National Stage & NIL (tiles) | "a national lacrosse ranking that moved 158 places" (L1688-1689); "#28 in the country on MaxPreps and #1 in North Carolina — up from #186." (`sportsPrograms/charlotte-catholic.ts:402`, L1710); tiles "#28 boys lacrosse, national MaxPreps rank" and "#1 boys lacrosse, rank in North Carolina" (`:489`, L1761-1764). | No season on any of them. The two numbers come from two seasons: #186 is 2024–25 and #28 is 2025–26. Undated, this reads as current and goes stale with the next season's ranking. 186 − 28 = 158 holds. | C | https://www.maxpreps.com/nc/charlotte/charlotte-catholic-cougars/lacrosse/25-26/ (curl, today): "National" 28 · "North Carolina" 1 · "North Carolina Division 1A-6A" 1. …/lacrosse/24-25/: "National" 186 · "North Carolina" 8. | Add the seasons, values unchanged: ledger text → "#28 in the country on MaxPreps and #1 in North Carolina in 2025–26, up from #186 in 2024–25."; National Stage tile labels → "boys lacrosse, national MaxPreps rank, 2025–26" and "boys lacrosse, rank in North Carolina, 2025–26". The record's "National recognition" lines get the same years. Data text only. |

Neither is a `check:consistency` shape: no rule reads a rank line against a season. These are the only undated rank figures on either page. Covenant's "ranked first in the nation" (L1177, L1208) is dated to fall 2025.

## Part 3: R8 triage

Against `scratchpad/c9/r8.txt` and `consistency8-data/r8.txt`.

- Charlotte Catholic AP 22 / 2, seniors 336 / 56 / 67, students 1330 / 9 / 10 / 11 / 12, clubs 61 / 13: unchanged from round 8, all in settled.md. Not conflicts.
- Covenant camps 29 / 19, seniors 1 / 85, ensembles 1 / 9: unchanged, settled.
- No group is new since round 8, and no member changed. R8 did not see CCHS-Y1 or CCHS-Y2.

## Checked and consistent

- **Course Offerings, both schools, recounted from the page:** CCHS 199 = 196 in 11 departments + 3 dual enrollment. 26 AP, 43 Honors, 18 Advanced, VPA 39 (the largest; English 18, Science 18, Math 17). Theology's 14 courses match the Faith card's 14. Options 13 + Pathway = 14 rows. Covenant: 89 rows, 17 AP. The departments sum to 89 (Fine Arts 17, WL 14, Math 13, Science 12, SS 11, English 10, R&S 5, Bible 4, Other 3), and three are profile-only. MS 32 = 7 + 9 + 9 + 7 electives. LS 41 = 7 × 5 + 6 Specials.
- **CCHS Clubs:** all six category counts (16/12/7/5/13/8 = 61), Service tile's 12 named, Sports tile's 13, "all but four" rooms (four with no room: Science Interest, German, Film, Table Top), nine faith clubs, 34 described + 27 not, five GPA-threshold societies (Applicant's Edge), ten societies with four language ones.
- **CCHS Arts:** 1 AP + 12 Honors (12 Honors VPA rows counted), 12 coded ensembles, nine named Fine Arts Center spaces, 15 Blumey finalists, 39 of 199.
- **CCHS Sports:** 20 sports (9/5/6), "the other nineteen sports", the 54/39/15 funnel against the roster (54 rows '24–'26; '27 × 5 = Compare seniors-committed 5), D1 sport bars (sum 39), baseball 13 and football and lacrosse 11 each, four 247-ranked signees, six pro alumni in four leagues and three sports, the Cup leads (+75/+35/+37.5/+25/+5/+15), the "four in winter and spring 2026" headline and the nine matrix rows.
- **CCHS College Support and LS:** ~56:1 and ~222 (336 ÷ 6, 1,330 ÷ 6), six counselors in three places, 21 named LS staff, the LS "Thirteen questions" and every published / not-stated subtotal on Services at a Glance, the Faith "What It Asks" subtotals, Options tuition $24,077 / $18,345 against Financial Aid, Power Four "44 rows … 43 / 68", and the National Merit and service-academy rows by year. The Clubs Honor Societies line "2 Finalists and 11 Commended Students in 2025" carries its year, so it does not clash with College Support's 2026 row of 7 Finalists.
- **CCHS Financial Aid:** $23,827 first-year sum, $6,521 / ~30%, four-year Compare totals ($86,248 / $60,164 / $94,248).
- **CCHS Summer:** "4" weeks = the week of June 1, the week of June 8, football's July 8–11 (2024 flyer) and the week of July 20. Four camps.
- **Covenant Admissions:** the cross-band table against the six steps. Feb 26 → Apr 9 is six weeks. $100 fee, $1,000 deposit and the $45 FACTS fee match Financial Aid. Pastor's recommendation JK–11 and one Christ-following parent match Faith and Compare.
- **Covenant Sports:** 18 sports (8/4/6), 43 chips, 8 JV sports, girls golf the only sport with no MS team, the funnel 35 / 10 / 1 and level split 10 D1 · 4 D2 · 15 D3 · 3 NAIA · 3 JUCO against the roster, D1 bars (sum 10), the nine named D1 colleges in the reality check, the Cup leads (+25/+50/+12.5/+17.5/+2.5/+17.5), 185 = 67.5 + 0 + 117.5, −507.5, "15th of 17", the bars (unchanged since round 8). The "children of the AD and the guidance counselor" line matches the '25 roster and the Counseling card's staff.
- **Covenant College Support:** Power Four 14+12+11+9 = 46, 38+27+33 = 98 scholar designations, four people in the guidance office, 85:1.
- **Covenant After School and Summer:** every Cost Planner cell (× 2 and × 3 of $58–$248), $4,464 = 9 × $496, $2,232 and $6,696 = 9 × monthly, 8 summer weeks (June 1 – July 31 minus the week of June 29), the care span 7:30–5:30 against the add-ons, $1,000 = 4 × $250.
- **Covenant Financial Aid:** +$1,200 per band and its four percentages, the $7,300 spread, 3.05% of $22,790 ≈ $695, four-year/6–12/JK–12 Compare totals.
- **Covenant Clubs and Arts:** 10 orgs (1/5/1/1/2), five societies with three arts chapters, nine ensembles, Children's Choir 3–5 vs 4–5 attributed on every card, Blumey ledger (2 wins + 6 nominations = 8 recognitions, 2013–2019).
- **Compare:** every Catholic and Covenant cell and qual (course, AP, tests, buckets, NC rates, caseload, tuition and totals, arts, clubs, after-school, summer, commits, Cup, faith rows) against the pages. No conflict outside the settled rows.
- **Round-8 changes outside these two schools that touch them:** the Covenant sports content chunk diff is whitespace only.

## Files touched

Appended `### Re-verification 2026-12-07 (plan consistency9, self-scan)` under the existing `## Method` in:

- `source-material/sports/charlotte-catholic/Charlotte Catholic - Sports - Program Championships and College Commitments.md` (CCHS-Y1, CCHS-Y2: MaxPreps football 24-25 / 25-26 and lacrosse 24-25 / 25-26 ranking objects)

No student name was written. The ranking pages carry team ranks only.

## Settled, skipped

- **S8:** Catholic's Power Four funnel line "ACC · Big Ten · Big 12 · SEC, plus Notre Dame" (L1657); Larsen's row "FBS Ind. … P4" (L1684).
- **R8 table rows:** Catholic AP 22 / 2 (L2165, L2195), seniors 336 / 56 / 67 (L2201-2206, L2283), students 1330 / 9–12, clubs 61 / 13. Covenant camps 29 / 19 (L1914 area), seniors 1 / 85 (L1724-1726), ensembles 1 / 9 (L800-805).
- **Recorded decisions seen, not re-raised:** the Catholic `summer-ages` "rising 2–9" (plan consistency5, CCHS-U3, L2291); parish hours "at least 5" printed while Faith's Ask carries the 5-or-10 conflict (plan faithlife, L862); Covenant's 5th-grade Fort Caswell vs Kanuga on Ask only (plan cdfaithlife, L559, L695); CCHS-X1's coaching and rivalry lines left (plan consistency8).
- S1–S7, S9–S14: no instance on these two pages.
