# Consistency rescan 9: Providence Day (main a021aaa7, 2026-12-07)

Page lines (`L<n>`) are lines of `pages/providence-day.txt` (built from a021aaa7). Since round 8 (63f1ca31) the only PD changes are the PD-X1 fix in `src/data/sportsPrograms/providence-day.ts` (2024–25 boys basketball cell and season detail 24–7 → 27–5, bar 72–23 (.758) → 75–21 (.781) and moved above Girls Lacrosse, MaxPreps history link in sources) and two dated entries in the PD Sports Redesign Research record.

## Part 1: regression check (round 8's PD rows)

**1 row: 1 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL / REGRESSED · 0 UNCHANGED BY DECISION.**

| id | status | where | note |
|---|---|---|---|
| PD-X1 | RESOLVED | L1612, L1625–1626, L1629; `sportsPrograms/providence-day.ts` ~L173, ~L198, ~L209, ~L243 | Matrix cell "SEMIFINAL 27–5"; bar "Boys Basketball … 75–21 (.781)" now sits above "Girls Lacrosse … 47–15 (.758)"; season detail "'24–25 27–5 (semifinal)"; MaxPreps boys basketball history in sources. 25–9 + 27–5 + 23–7 = 75–21, 75 ÷ 96 = .781. "24–7" and "72–23" appear nowhere on the page or in Compare. They survive only in `src/content/sports/providence-day.json` (the generated research note from the Win-Loss Records PDF/Redesign record), which renders nothing on the page: dated research text, superseded by the 2026-12-07 Method entry, not a parent-facing restatement. Cup "Boys Basketball runner-up 2024, 2026" (L1569) and the matrix note still agree |

## Part 2: new findings

**1 finding: C 1.** Not UX-GATE, not CHROME. Providence Day only.

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| PD-Y1 | PD | Student Clubs › Affinity & Identity Groups: subhead vs Parents row | "There are also Middle and Lower School groups, faculty and alumni networks, and three parent groups." (L1067–1068; `clubsPrograms/providence-day.ts` ~L52) | Parents row names four: "Anti-Racist Task Force, parent-led since 2020 … · Black Families Network and Hispanic Families Network, both est. 2021 · the Parents’ Association Cultural Connections committee, which hosts Diwali, Hanukkah, Lunar New Year and Eid al-Fitr." (L1093; ~L87) | C (counting basis: three parent-led groups plus a Parents' Association committee) | https://web.archive.org/web/20250313123919/https://www.providenceday.org/about/equity-inclusion/office-of-equity-inclusion-summary-report/connectivity (curl today, HTTP 200): under "COMMUNITY" it lists "Anti-Racist Task Force (2020)" and "Black Families Network and Hispanic Families Network (2021)", three groups. The Cultural Connections committee is not on that page (the record's "Parent groups — ARCHIVED" list adds it separately). Current live EIB page names no groups (record L13) | Keep 3, and say what the fourth is. Subhead: "…faculty and alumni networks, three parent groups and a Parents’ Association committee." (or drop the number: "…and parent groups"). No value change |

## Part 3: R8 triage (PD)

Same four groups and members as round 8; no PD group is new.

- **teams 66 / 56:** settled (values unchanged).
- **institutions 13 / 8 / 150 / 77:** settled (exact match of the table row).
- **students 35 / 1 / 497 / 100 / 16 / 6 / 10 / 12 / 2 / 4 / 20 / 375:** long-group note. Members outside trip/program sizes: 35 = counseling per-class figure (headline, Verdict), 1 = "~35:1" parse and a course description, 497 = AP test-takers (L2468, L2556 agree), 100 = "over 100 students selected for honors ensembles" (undated, cumulative, labelled as such), 375 = GSD recipients to date (GE L815 and College Support "375 graduates since 2007" agree). Not conflicts.
- **seniors 179 / 35:** settled (values unchanged).

## Checked and consistent

- **Sports (the changed file):** every win-% bar against its cells and period (Football 34–4 .895; Girls Soccer 64–7–3 .885; Boys Basketball 75–21 .781; Girls Lacrosse 47–15 .758), bar order by pct. Winning Record headline "Four … titles in 2025–26" = four '25–26 STATE cells. Football "5 titles in 6 seasons, 2021–26" vs Cup point sources (2021, 2022, 2023, 2025 + runner-up 2024) plus the fall 2026 title, vs National Stage "6 straight NCISAA D-I state finals, 2021–26". Girls basketball "Lost the '24 and '26 finals" = two RUNNER-UP cells.
- **Wells Fargo Cup:** 5 / 6 cups, 782.5 peak, +2.5 margin, 270 spring; lead row (+2.5, +10, +67.5, +170, +120, +25) recomputed, 2021–22's +120 being the lead over 4th as the row defines it; fall/winter/spring split 222.5 + 200 + 270 = 692.5 and 277.5 + 205 + 207.5 = 690. Compare `cup-finish` "1st of 17" (17 schools in 2025–26), "Top 3 in 6 of 6", 5 cups.
- **College Pipeline:** funnel 86 / 39 / 16 (R1); D1 bars sum to 39; ACC 9 + Big Ten 4 + SEC 3 = 16; "19 of 31" D3 recomputed from the roster (31 rows in baseball, lacrosse, golf, tennis, softball, basketball; 19 D3); roster '26 = 31 rows, 13 at P4/D1 = profile "31 college athletes, 13 of them at Division I" and Applicant's Edge; 96 rows = 86 + 10 Class of 2027 = Compare `seniors-committed` 10.
- **Sports Offered:** 9 + 9 + 9 = 27 varsity (R7), 66 teams settled.
- **Coaching:** Hovis 24 yrs since 2002; Grier figures settled (S12); 20 XC titles wording as ruled (PD-U12).
- **Course Offerings:** LS 16 rows (4 core + 2 WL + 10 special; "11 Special Area Classes" ruled clean in round 3); MS 7 chips / 53 rows; US 11 chips / 153 rows / 172 and 30 AP = Compare; GE "38 language courses, including 5 APs".
- **College Support:** 30 AP / 29 exam subjects / three-course ask (re-traced to the profile record: 27 of 30 courses have rows, Art & Design and Physics C print two rows each); 1,282 exams, 497 students, 93% / 76%; 147 and 171 testers ÷ 176 = 84% / 97%; 176 (Class of 2026) vs 179 (Class of 2027) labelled by class; National Merit 9 → 9 Finalists matches the chip; 2021 "25 … (the three categories add to 26)" stated; GSD 375 / 23 / ~20.
- **Global Exposure:** 19 trips (4 + 1 + 6 + 5 + 3), 4 planned for summer 2027 (3 US + 1 MS) = Compare `travel-trips`; 16 countries and 4 continents recomputed from the trips = Compare and its continent qual; 4 homestay trips = Compare `travel-homestays`; 8 partners in 7 countries; "four continents abroad in four years" (Asia, South America, Europe, Africa).
- **Student Clubs:** 40 + 17 + 9 + 6 + 4 + 3 = 79 = Compare; 17 competitive = DECA + 5 civic + 6 STEM + 3 business + 2 health/esports; six honor societies; PVSA 24 + 5 + 9 = 38.
- **Arts:** 6 ensembles = 3 + 3 = Compare; 3 AP arts.
- **After School:** 40-cell matrix; $470 × 9 = $4,230, ≈$22/afternoon; Compare `$750/mo`, `≈$6,750/yr` ($750 × 9); dismissal times vs Clubhouse 3:10–6:00; study hall 3:15–4:00 = 45 minutes; 15 of 15 enrichment classes; tuition $32,960 / $25,510 restated from FA. Kris Jones (girls T&F head coach, enrichment) and Hovis (XC / Track) are different roles, not a conflict.
- **Summer:** 9 sessions June 1–July 31, S3/S5 four-day; planner $540 × 4 + $50 = $2,210, ≈$111/day; Complete Care $220 = $240 − $20; Chess "seven of the nine sessions" = S3–S9; Compare 9 / 170 / 4–18 / 7:00–6:00.
- **Financial Aid:** 21 components, 10 priced, 11 unpriced, 52%; $472,595 / $254,275 / $145,300; $13,026 and 9.3%; deposit $2,500 and Clarity $65 agree with Admissions; Compare tiles `~21%`, `$3.68M`, `$13,695` carry their year in the quals and the section; the 16% → 21% unit change is already explained on the card.

## Files touched

- `source-material/student-clubs/providence-day/Providence Day - Student Clubs - Clubs Redesign Deep Research.md`: appended `### Re-verification 2026-12-07 (plan consistency9, self-scan)` at the end of its existing `## Method` (archived EIB "connectivity" page, for PD-Y1).

## Settled, skipped

- S1: Top-75 "75 / 75" and Liberal Arts "51 / 75" (L1794–1797, L1817–1825).
- S8: no Notre Dame row on the PD roster (L1664).
- S12: Grier "147–26 … through 2025" and "8 · state titles through 2025" (L1696–1699), values unchanged.
- R8 table: PD teams 66 / 56; PD institutions 13 / 8 / 150 / 77; PD seniors 179 / 35; PD students (long-group note).
