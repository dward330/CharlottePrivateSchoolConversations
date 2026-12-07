# Consistency rescan 8: Providence Day (main 63f1ca31, 2026-12-06)

Page lines (`L<n>`) are lines of `pages/providence-day.txt` (built from 63f1ca31). Since round 7 (7c1350bb) the PD changes are the round-7 fixes only: `collegeSupportPrograms/providence-day.ts` (PD-W1/W2/W3/W5/W6/W7, the bold key and markers), `internationalTravel/providence-day.ts` (PD-W4, PD-W6), `sportsPrograms/providence-day.ts` (PD-W8, the win-% bar periods and the girls soccer / girls lacrosse bars), `metricValues.ts` (`travel-credential` qual) and three source records.

## Part 1: regression check (round 7's PD rows)

**8 rows: 8 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL / REGRESSED · 0 UNCHANGED BY DECISION.** Round 6 and earlier rows were all RESOLVED or UNCHANGED BY DECISION in round 7; the files they live in moved only by the round-7 edits below, and spot checks of PD-V1, PD-V3, PD-U1, PD-R1, PD-T1 and PD-S1 still hold.

| id | status | where | note |
|---|---|---|---|
| PD-W1 | RESOLVED | L1813, L2302, L2583 | Tile, chip and Verdict all say "82% of seniors offered merit scholarships or academic honors". The tile and chip say "$21M", the Verdict "more than $21M": both are the school's own wording (the C half of PD-W1), not reopened |
| PD-W2 | RESOLVED | L2302, L2583, L2573 | Four chips prefixed "Class of 2025:"; Verdict "in the Class of 2025, the 18th Morehead-Cain Scholar, …. Then more than $21M … the Class of 2026" |
| PD-W3 | RESOLVED | L1804–1809, L1831, L2465, L2573, L2582, L2586 | 178 bold in data (recounted by import), Stevenson bold, the five profile-only names unbold. Every place that explains bold says "more than one graduate from the Classes of 2023–2026 enrolled". Recounted: every Class of 2026 enrolled college with a count ≥2 is bold; all 8 Ivies bold; all ten "less selective" names at L2465 bold; 4 of 5 service academies present (no Merchant Marine); every '24–'26 commit college bold. No "one or more" / "enrolling" text left on the page |
| PD-W4 | RESOLVED | L890; Source URLs record L119 | Ask names Murdock and Latchwood under "Financial Assistance Beyond Tuition" and Bhandari Mehta under "Diversity Funds"; FA tile still "2 … (Murdock, Latchwood)" (L3501) |
| PD-W5 | RESOLVED | L2581 | "five counselors, each with about 35 students per graduating class (the school’s figure)"; "754 Upper Schoolers" gone from the page |
| PD-W6 | RESOLVED | L837, L2565; `metricValues.ts` ~L2802 | Each names the capstone, then "The course catalog lists the capstone as Global Leadership (Advanced)". Course Offerings L366 unchanged and agrees |
| PD-W7 | RESOLVED | L2574 | "68% of Upper School teachers hold advanced degrees, the Upper School page says"; 81% only in the dev flag; Upper School source link added |
| PD-W8 | RESOLVED | L1652 | The On3 "one five-star and seven four-stars" clause is gone; sentence intact |

## Part 2: new findings

**1 finding: A 1.** Not UX-GATE, not CHROME. Providence Day only as far as this sweep goes, but it is the same class as round 7's open note on Covenant Day's 2025–26 baseball (card vs MaxPreps), so the parent may want one cross-school row.

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| PD-X1 | PD | Sports › Winning Record: matrix, Season-by-season detail, Win-percentage bar | 2024–25 boys basketball "SEMIFINAL 24–7" (L1608–1612 matrix; `sportsPrograms/providence-day.ts` L169), "'24–25 24–7 (semifinal)" (L1629), and the bar "Boys Basketball 2023–24 to 2025–26 · 3 seasons 72–23 (.758)" (L1626; ~L196) which sums it | MaxPreps: 2024–25 varsity "Overall 27-5, Conference 10-0 (1st)" | A (our cell is unsourced; the only source found says 27–5) | https://www.maxpreps.com/nc/charlotte/providence-day-chargers/basketball/history/ (curl today, HTTP 200): 2023-24 "25-9", 2024-25 "27-5", 2025-26 "23-7". The 2024-25 schedule page (…/basketball/24-25/schedule/) heads "Overall 27-5" and its game list counts 27 W and 5 L. The other two seasons match the card exactly. No PD source record cites any source for 24–7 (it first appears in the design-handoff matrix, Redesign Research record L92). Round 7's implementation notes flagged this as open and left the bar on the card's cell. Live providenceday.org athletics shows only the current schedule, so no school figure is available to override MaxPreps under the school-site-wins rule | Unless the user has a school source for 24–7: matrix cell → `record: '27–5'`; season detail → "'24–25 27–5 (semifinal)"; bar → `record: '75–21', pct: 0.781` (75 ÷ 96), with a comment "27-5 (2024–25, MaxPreps history and schedule, 2026-12-06)" and a MaxPreps basketball history link in Show sources. Bar order changes (.781 moves above Girls Lacrosse .758). Not a rule R1–R14 reads (the bars are not checked against the cells) |

## Part 3: R8 triage (PD)

- **teams 66 / 56:** settled, values unchanged.
- **institutions 13 / 8 / 150 / 77:** 13, 8, 150 settled; 77 (Class of 2026 enrolled headline) triaged not a conflict in round 7. 383 dropped out of the group (the `collegesTotal` now reads "**bold**"; the R8 parser no longer matches it) and 86 dropped out (R8 now skips `all-commits-2426`). Nothing new. Recommend settling 13 / 8 / 150 / 77.
- **students 35 / 1 / 497 / 100 / 16 / 6 / 10 / 12 / 2 / 4 / 20 / 375:** same members as round 7. 35 is now only the counseling headline and the Verdict's per-graduating-class figure (the 754 pairing, PD-W5, is gone), so not a conflict. 497 = AP test-takers (L2473, L2580 agree). The rest are trip / program sizes (settled long-group note). Recommend settling, as round 7 deferred it only because of PD-W5.
- **seniors 179 / 35:** 179 seniors (L2586) vs Compare `~35:1`. The 35 is the school's published "approximately 35 students per graduating class"; 179 ÷ 5 = 35.8 and the Compare comment says it computes to ~36. Not a conflict. Round 7 deferred settling this because of PD-W5, which is now resolved: recommend adding "Providence Day | seniors | 179 / 35" to the settled table (replacing the old 36 / 1 / 179 row).
- No PD group is new since the round-7 report.

## Checked and consistent

- Win-% bars against the matrix cells: Football 12–1 + 9–3 + 13–0 = 34–4 (.895); Girls Soccer 24–1–1 + 22–2–1 + 18–4–1 = 64–7–3, (64 + 1.5) ÷ 74 = .885; Girls Lacrosse 14–6 (MaxPreps, 2023–24, no title so "—" in the matrix) + 20–1 + 13–8 = 47–15 (.758); Boys Basketball cells sum to 72–23 (.758) — the cell itself is PD-X1. Every bar labeled "2023–24 to 2025–26 · 3 seasons".
- Girls soccer: matrix 2024–25 now "22–2–1"; season detail "In 2024–25 the team went 22–2–1 and won the final 1–0 in overtime"; the old "No public source confirms" line is gone; "Three-peat" note and the coaching tile "3 straight state titles" agree.
- Winning Record headline "Four NCISAA 4A state titles in 2025–26" = four STATE cells in '25–26 (football, girls soccer, girls lacrosse, girls swimming). Girls basketball "Lost the '24 and '26 finals to Cannon" matches its two RUNNER-UP cells.
- College Support bold set (178) recounted against the Ivy tile, buckets note, list footer, subhead, "less selective" box (10 names, all bold), Applicant's Edge, Verdict, checklist ask, enrolled block (all ≥2 counts bold; every enrolled college on the 383 list, incl. Cal Poly and Queen Mary) and the '24–'26 commit colleges.
- PD-W1/W2 restatements: tile, chip, Verdict, Edge Morehead-Cain line all carry their class year and the merit-or-honors basis.
- Global Exposure: PD-W4 ask against Financial Aid's 2 funds; capstone naming on GE, College Support and Compare `travel-credential` qual; "about 20" typical vs "23 in the Class of 2026" (typical vs one class).
- Counseling: ~35:1 tile, counseling headline, Verdict and Compare cell/comment agree on the school's 35 per graduating class.
- Compare: only the `travel-credential` qual moved for PD; it matches the GE card.

## Files touched

- `source-material/sports/providence-day/Providence Day - Sports - Redesign Research 2026.md`: appended `### Re-verification 2026-12-06 (plan consistency8, self-scan)` at the end of its existing `## Method` (MaxPreps boys basketball history and 2024-25 schedule, for PD-X1).

## Settled, skipped

- S1: Top-75 "75 / 75" and the Liberal Arts "51 / 75" note (L1817–1828), values as recorded.
- S12: Grier "through 2025" (L1698), values unchanged.
- S8: no Notre Dame row on the PD roster.
- R8 table: PD teams 66 / 56; PD institutions 13 / 8 / 150; PD students trip and program sizes (long-group note).
