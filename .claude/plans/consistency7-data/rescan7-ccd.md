# Consistency rescan 7: Charlotte Country Day (main 7c1350bb, 2026-12-06)

Page lines (`L<n>`) are lines of `pages/charlotte-country-day.txt` (7c1350bb build). Round 6's
dump (638a4d3e) is gone, so round-6 lines were mapped by the page's own structure, checked
against rows whose text is known: +0 up to the Sports stat band (L1221); +2 from there to the
Admission Rates table (the new "College commits (all levels)" tile, #526); +10 after that table
(the new Enrolled column, six rows and its note, #556); +12 after Beyond Tuition's two new rows
(#523). CCD data that changed since 638a4d3e: `collegeSupportPrograms/charlotte-country-day.ts`
(NC card rolled to Fall 2026 with Enrolled; the three "state's data" restatements; one Edge
item), `sportsPrograms/charlotte-country-day.ts` (cheer signee became a roster row; roster
note), `financialAidReports.ts` CCD (two components, title, aside, note, meta),
`metricValues.ts` CCD (six NC rows, new `all-commits-2426`), `reviewSites.ts` (new). Every
other CCD card's data is byte-identical to 638a4d3e, so a row resting only on those cards is
RESOLVED by stability plus the mapped line.

## Part 1: regression check

**74 rows: 68 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL / REGRESSED · 3 UNCHANGED BY DECISION · 3 n/a
(Cannon-page rows carrying a CCD id).**

### Round 6's own findings (findings.md Part 2) at Country Day

| id | status | where | note |
|---|---|---|---|
| X1 / PD-V2 (CCD) | RESOLVED | L2101, L2115; `collegeSupportPrograms/charlotte-country-day.ts` ~L468, ~L497 | Dated and since rolled by #549: "NC State University … the lowest of the six in Fall 2026" (27.8%, the lowest of 47.0 / 27.8 / 100 / 100 / 54.5 / 100) and "East Carolina University … the highest of the six in Fall 2026, tied with UNC Charlotte and UNC Greensboro" (10/10, 9/9, 4/4; ECU carries it on applied). Tile L2082 agrees |
| PD-V3 (CCD) | RESOLVED | L3219–3234, L3293; L2362, L2470–2471 | Ruled option (a) plus the review's contract-change row. 14 rows recounted: 8 priced, 3 range, 3 unpriced; 3/14 = 21% + 21%; "6 of the 14". Late-pickup row matches After School char for char ("$10 per 10-minute interval after 6:00 p.m."); contract change $50 matches L2471. Q3 still names the three unpriced items |

### Round 5's own rows (rescan6 Part 1, first table)

| id | status | where | note |
|---|---|---|---|
| PD-U1 (CCD) | RESOLVED | L1675, L1704, L2304; Compare `bucket-hbcu` | 20 / 107 at tile, table, Edge and Compare cell + qual |
| CCD-U1 | RESOLVED | L3219–3234, L3293 | Superseded by PD-V3 (14 items) |
| CCD-U2 | RESOLVED | L1618–1619 | Ledger row "Sierra Simpson · Girls Basketball Program Head"; turnover still four |
| CCD-U3 | RESOLVED | L1590–1591, L1601, L1609, L1611 | Retirement attributed; "since 1987"; tenure row unchanged |
| CCD-U4 | RESOLVED | L1208 | "the second with The Crane Wife" |
| CCD-U5 | RESOLVED | Compare `us-organizations` qual | "The club catalog names 11; the school also names nine affinity groups, one of them in both lists." |
| CCD-U6 | RESOLVED | L1680, L1681, L1687, L2303 | Rolled by #549: all four sites now read "up from 23 by the school’s count … The state’s Fall 2026 data shows 31", and 31 matches the card's Fall 2026 UNC-Chapel Hill accepted (L2096) and Compare `nc-admit-unc-chapel-hill` sub "31 / 66" |
| X2 (CCD) | RESOLVED | L1473–1474, L1487, L1494, L1526, L1613 | Tennis streak 2022–25; field hockey 2025 and fall 2026; "4 titles, 2017–25". Matrix 4 / 4 / 2 + 2 runners-up recounted |
| Plan step 6 (CCD) | RESOLVED | L1149, L2473 | "Entry-level groups"; "is published" |

### Rows round 5 carried (rescan6 Part 1, second table)

| id | status | where (round-6 line → today) | note |
|---|---|---|---|
| X2 | RESOLVED | L2524 → L2534 | Summer card unchanged |
| X3 (CCD) | RESOLVED | L2230 → L2240 | "computed — 137 Class of 2027 seniors ÷ 5" |
| X4 | RESOLVED | L251 → L251 | Course card unchanged |
| X6 (CCD) | RESOLVED | L3209/3222 → L3219/3234 | Superseded by PD-V3 |
| X7 | RESOLVED | `metricValues.ts` `aftercare-cost` | CCD cell and qual unchanged ("$900/mo", ≈$8,100/yr, 9 billing months) |
| CCD-5 | RESOLVED | L1678 → L1680 | "admitted" kept |
| CCD-7 | RESOLVED | L1678–1679, L2307 → L1680–1681, L2317 | Still attributed |
| CCD-8 | RESOLVED | L1009 | Unchanged |
| CCD-9 | RESOLVED | L1167 | Unchanged |
| CCD-10 | RESOLVED | L2463 → L2473 | Both counts attributed |
| CCD-11 | RESOLVED | L873 | 40 staff recounted (26 + 1 + 1 + 6 + 1 + 4 + 1) |
| CCD-12 | RESOLVED | L1236 → L1238 | Sports Offered unchanged |
| CCD-24 | RESOLVED | L251 | Unchanged |
| CCD-27 | RESOLVED | L607 | Unchanged |
| CCD-28 | RESOLVED | L2302 → L2312 | Unchanged |
| CCD-29 | RESOLVED | L968 | Unchanged |
| CCD-R1 | RESOLVED | L1162 | Unchanged |
| CCD-R2 | RESOLVED | L1053 | Unchanged |
| CCD-R3 | RESOLVED | L2932 → L2942 | Unchanged |
| CCD-R4 | RESOLVED | L2524 → L2534 | Unchanged |
| CCD-R5 (CCD) | RESOLVED | L3275 → L3287 | "4.7–4.8% … 5.1–5.3% … 5.0%" recounted against the table |
| CCD-R6 | RESOLVED | L2350 → L2360 | Unchanged |
| CCD-R7 | RESOLVED | L1162 | Unchanged |
| CCD-R8 | UNCHANGED BY DECISION | L3253–3257 | S7; ladder and "design targets, not awards actually granted" unchanged (endowment page not re-fetched) |
| CCD-R5 (Cannon) | n/a | Cannon page | Cannon sweep |
| CCD-S1 | RESOLVED | L2523 → L2533 | Unchanged |
| CCD-S2 (CCD) | RESOLVED | L2687 → L2697 | Unchanged |
| CCD-S2 (Cannon, three priced rows) | n/a | Cannon page | Cannon sweep |
| CCD-S2 (Cannon, four unpriced rows) | n/a | Cannon page | Cannon sweep (was UNCHANGED BY DECISION) |
| CCD-S3 | RESOLVED | L2176 → L2186 | "Four academic coaches" agrees with L750, L898–901 |
| Scope addition: linked FA sources (CCD) | RESOLVED | `financialAidReports.ts` CCD sources | Links intact |
| Review 5, CCD-R8 source lines | RESOLVED | `financialAidReports.ts` CCD fa-merit source | endowment-capital URL, "retrieved 22 Nov 2026" |
| Second pass 2, "retrieved 22 Nov 2026" | RESOLVED | same | Unchanged |
| Optional polish, CCD-R1 ladder label | UNCHANGED BY DECISION | L1093 | Unchanged |
| PD-T3 (CCD) | RESOLVED | L3178–3180 → L3188–3190 | Header now also dates "Extended Day late and contract-change fees 23 Nov 2026" |
| CCD-T1 | RESOLVED | L3219, L3234, L3293 | Superseded by PD-V3; still no all-in total |
| CCD-T2 | RESOLVED | L3217 → L3227 | Matches LS L742–745, L800, L803 |
| CCD-T3 | RESOLVED | L2463, L3279 → L2473, L3291 | Attributed at every site; Compare quals agree |
| CCD-T4 | RESOLVED | L3279 → L3291 | Unchanged |
| CCD-T5 | RESOLVED | L3183 → L3193 | "$13M for the Class of 2025" agrees with L1689 |
| CCD-T6 | RESOLVED | L2466 → L2476 | Unchanged |
| CCD-T7 | RESOLVED | L2351 → L2361 | Unchanged |
| CCD-T8 | RESOLVED | Compare `latest-pickup` qual | Unchanged |
| CCD-T9 | RESOLVED | L2175 → L2185 | Unchanged |
| CCD-T10 | RESOLVED | L821 | Unchanged |
| CCD-T11 | UNCHANGED BY DECISION | L2140, L2156 | S9; label, figures and caveat unchanged |
| CCD-T12 | RESOLVED | L251 | Unchanged |
| CCD-T13 | RESOLVED | L2217, L2307 → L2227, L2317 | Unchanged |
| CCD-T14 | RESOLVED | L1697, L2182 → L1699, L2192 | Unchanged |
| CCD-T15 | RESOLVED | L2289 → L2299 | Unchanged |
| CCD-T16 | RESOLVED | L2173 → L2183 | Unchanged |
| CCD-T17 | RESOLVED | L1226 → L1228 | Unchanged |
| CCD-T18 | RESOLVED | L1171 | Unchanged |
| CCD-T19 | RESOLVED | L1212 | Unchanged |
| CCD-T20 | RESOLVED | L735 | Unchanged |
| CCD-T21 | RESOLVED | L945, L1051–1063 | Unchanged |
| CCD-T22 | RESOLVED | L3078 → L3088 | Unchanged |
| CCD-T23 | RESOLVED | L2350 → L2360 | Unchanged |
| CCD-T24 | RESOLVED | L3038 → L3048 | Unchanged |
| r4 X2 (Blumey census) | RESOLVED | L1123 | Unchanged |
| r4 X4 (camp days, CCD planner) | RESOLVED | `summer/charlotte-country-day.ts` | File unchanged since 638a4d3e |
| r4 X7 (null Arts cells) | RESOLVED | Compare Arts rows | CCD cells unchanged, none null |
| Late fix 2 (CCD label) | RESOLVED | L2180 → L2190 | Unchanged |

Also re-checked: round 6's "47 rows + 1 cheer = 48" is now 48 roster rows (#526 made the cheer
signee a row, level Other). Funnel 48 / 28 / 9, bars 9/7/2/2/1/1/1/5 = 28, P4 5 in swimming,
5 Ivy, '26 = 13 rows (the profile's 13): all recounted from the data and agree with L1531–1563
and Compare 9 / 28 / 48.

## Part 2: new findings

**1 finding: C 1.** Not UX-GATE, not CHROME. Not caused by the last fix; it is round 6's LAT-V3
shape at a second school, which round 6 checked only at Latin.

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CCD-W1 | Charlotte Country Day | Sports › Winning Record matrix vs Sports › Wells Fargo Cup point sources | "State-title matrix, last 3 seasons" (L1475) has six rows, including the runner-up-only Boys Lacrosse row (L1511–1516) and runner-up cells for field hockey '24–25 and girls cross country '23–24, but **no Girls Lacrosse row** (`sportsPrograms/charlotte-country-day.ts` `record.rows`, ~L127–184) | The Cup card on the same page: "Girls Lacrosserunner-up 2021, 2022, 2024, 2025" (L1471; `cup.pointSources`, ~L102). 2024 and 2025 are the matrix's '23–24 and '24–25 columns | C | https://archives.ncisaa.org/index.php?sport=19&years=2023-2024: D-I final, "#1 Charlotte Latin School (15-3)" over "#3 Charlotte Country Day School (14-7)". https://archives.ncisaa.org/index.php?sport=19&years=2024-2025: D-I final at Providence Day, "#1 Providence Day School (20-1)" over "#2 Charlotte Country Day School (17-6)". The Cup Standings record (L91) agrees; its L16 has 2025–26 ending in a semifinal loss to Latin | Per the LAT-V3 ruling (add the rows, do not retitle): append `{ program: 'Girls Lacrosse', cells: [{ result: 'RUNNER-UP' }, { result: 'RUNNER-UP' }, { result: 'NONE' }], note: 'Lost the 2024 final to Charlotte Latin and the 2025 final to Providence Day' }` after Boys Lacrosse. No record on the runner-up cells (the brackets print only the record going into each round). Appending keeps every existing overlay path; Phase 2 translates the new note. Headline and subhead need no change. **Cross-school:** the same pattern shows in Davidson Day's data (Cup point sources list girls lacrosse runner-up 2026 and boys swimming runner-up 2024 inside its matrix window, with no matching row); seen in the data only, not verified on its page, for the DD sweep. **Rule candidate:** with two or three schools now, a `check:consistency` rule "every Cup point-source title or runner-up year inside `record.seasonLabels` has a matrix row and cell" (round 6 held it back as one school) |

## Part 3: R8 triage

- **teams 72 / 55:** settled row, values unchanged.
- **institutions 1 / 150 / 48:** 1 and 150 match the settled row. **48 is new since the round-6
  report and is not a conflict:** it is Compare `all-commits-2426` (athletes committed at any
  level, Classes of 2024–26), equal to the College Pipeline funnel (L1533) and "48 of 48"
  (L1552). The parser files that row under "institutions". The same new member appears at all
  11 high schools in `r8.txt` (one `all-commits-2426` line each), so the parent may want one
  settled-table entry or a parser exclusion for that row.
- **seniors 27 / 141:** within the settled row (27 / 32 / 141); no new member.
- **students 341 / 347 / 12 / 15 / 10 / 20 / 17 / 1:** settled row, values unchanged.

## Checked and consistent

- Admission Rates (rolled to Fall 2026): headline, subhead and four tiles against the table
  (735 = 326+195+67+38+74+35; 344 = 116+58+58+36+44+32; 46.8%; 66 the most applications; 27.8%
  the lowest); every five-year rate recomputed; both dated labels; the methodNote and Enrolled
  note years; source label "Fall 2017–2026". The new Enrolled counts against the school's own
  bold-enrolling markers: UNC-Chapel Hill 22, NC State 1, UNC Charlotte 3, East Carolina 1 are
  all bold on the acceptance list; UNC Wilmington and UNC Greensboro ("—") are not bold. Also
  against "East Carolina, UNC–Charlotte … appear" (L2190) and "32% stayed in North Carolina".
- No CCD data file or Compare qual still carries a Fall 2025 / Fall 2021–2025 / 46.7% / 702 /
  22.9% / 29.0% / "(69)" figure.
- College Pipeline after #526: funnel note and roster note agree with the new Other row (cheer
  in the total, outside D1 and P4); headline 48 / 28 / 9; reality check (one D1 each in football
  and basketball); ranked-recruits line; Compare `p4-commits-2426` comment names match the P4
  rows; `all-commits-2426` 48; `seniors-committed` 0 (the Class of 2027 record holds 0 confirmed).
- Wells Fargo Cup: 1 / 6, peak 690, −90, 237.5 best season, the six "lead over next-placed"
  figures, the 2025–26 season split against Latin; Compare `cup-finish` (17 schools counted),
  `cup-titles` "Top 3 in 6 of 6", `cup-best`; the honors-ledger Cup line.
- Winning Record: matrix cells against the Cup point sources for every program it holds; the
  headline counts; the 2025–26 records against the bars.
- Financial Aid: 14 components (see PD-V3), meta dates, Q3; tuition table, the 5.0% table, the
  year-over-year ranges (L3287); Compare tuition, run and aid rows and quals ($438,840,
  $267,100, $136,300 recomputed).
- After School: cost planner 13 rows, $60–$900, $610 × 9 = $5,490, JK $900 ≈ a third over
  $24,515, $115 two-day JK example, the five fees against Beyond Tuition and the watch-outs.
- Summer: Super Care $160 = $105 + $30 + $85 − $60; Compare care-span qual; 132 / ~75 / 150+.
- Learning Support: 26 = 3 + 19 + 4 and 40 named staff recounted; $82 / $85 against Beyond
  Tuition and College Support's "Four academic coaches".
- Global Exposure: Compare trips 10 (4 + 6), homestays 5 against the homestay flags.
- Clubs: Compare quals (11 + 9 affinity, one shared; MUNCH 2025 six awards, four Outstanding
  Delegate) against L701 and L1054.
- Read Reviews: three boxes in Niche, GreatSchools, SchoolDigger order; each subheading matches
  `reviewSites.ts` (parents-students, parents-students, parents). Links only; no rating shown.
- "Not published" sweep (section 9) over the changed cards: nothing said to be unpublished is
  published elsewhere on the page.
- Header "12 research areas" against the twelve area chips.

## Seen, not counted

- The "didn't win" list (L1517) still names boys lacrosse twice, both times with Durham Academy.
  Wording only, carried from round 5's notes.
- Compare `all-commits-2426` note says the count "includes NCAA Division I, II and III, the NAIA
  … and junior colleges"; Country Day's 48 also holds one college cheer signee (level Other), as
  does Latin's 63 (three). "Includes" is not exhaustive and "any level" covers it, so not counted;
  the parent may want "and college cheer or dance" added for both.
- `seniors-committed` 0: the Class of 2027 record (2026-11-08) has two leads and asks for a re-run
  after the early signing period (opened 2026-11-11). A freshness item for `/athlete-commits`, not
  an internal conflict.

## Files touched

- `source-material/sports/charlotte-country-day/Charlotte Country Day - Sports - Redesign Research 2026.md`:
  appended `### Re-verification 2026-12-06 (plan consistency7, self-scan)` at the end of its
  existing `## Method` section (the two NCISAA girls lacrosse brackets and the values read).
  No student is named in it.
- This output file, plus scratch scripts and two fetched bracket pages in the scratchpad.
- Fetches: two GETs to archives.ncisaa.org (200). Nothing built, staged, committed or stashed.

## Settled, skipped

- S1: L1666, L1698, Compare `bucket-nu75` ("75 / 75").
- S7: L3253–3257 (ladder unchanged).
- S8: Country Day holds no Notre Dame roster row.
- S9: L2140, L2156 (label, figures and caveat unchanged).
- R8 table rows: Country Day teams, institutions (1 / 150), seniors and students.
- Turned-down rule candidates: none re-proposed (the matrix rule above is new, not either of the two turned down).
