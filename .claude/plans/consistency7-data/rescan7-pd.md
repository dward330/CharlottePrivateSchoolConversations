# Consistency rescan 7: Providence Day (main 7c1350bb, 2026-12-06)

Page lines (`L<n>`) are lines of `pages/providence-day.txt` (built from 7c1350bb). The page changed a lot since round 6 (PR #551 site revamp, #549/#556 NC roll to Fall 2026 + Enrolled, #526 all-commits row, #527 Read Reviews), so every carried row was re-checked against today's page text and data, not by line identity.

## Part 1: regression check (rounds 1–6, every PD row)

**72 rows: 70 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL / REGRESSED · 2 UNCHANGED BY DECISION.**

### Round 6's own rows

| id | status | where | note |
|---|---|---|---|
| PD-V1 | RESOLVED | L2475–2476, L2585 | Tile: "AP courses in the profile’s course table; its May 2026 score table covers 29 exam subjects". The ask names AP German, AP Business with Personal Finance and AP Music Theory. L2470 and L2570 ("29 subjects") kept, as planned |
| PD-V2 / X1 (PD) | RESOLVED | L2329, L2343 | Rolled to Fall 2026: "NC State University … the lowest of the six in Fall 2026" (32.1%, unique) and "East Carolina University … the highest of the six in Fall 2026" (100.0%, no tie) |
| PD-V3 | RESOLVED | L3430–3452 | "$30/hr" adjustment rate and "Enrichment withdrawal, after 1 class · $25" are present. Since then #551 added "Activity (late) bus, new fall 2026 · no rate". Recounted: 21 items, 10 priced, 11 unpriced, 52%, and the title, aside and note all agree |

### Round 5 rows

| id | status | where | note |
|---|---|---|---|
| PD-U1 | RESOLVED | L1798, L1827; Compare `bucket-hbcu` | 15 / 107 everywhere |
| PD-U2 | RESOLVED | L1615–1619 | '23–24 RUNNER-UP, no record (the recorded deviation). "Lost the '24 and '26 finals to Cannon" |
| PD-U3 | RESOLVED | L1571, L1620 | "tied for the most"; Durham's list includes girls track |
| PD-U4 | RESOLVED | L1989 | "Miami University–OH ↗National Rank #133" |
| PD-U5 | RESOLVED | L2624 | JUN–JUL, against L2850 "June 1 to July 31, 2026" |
| PD-U6 | RESOLVED | L2979, L3007 | Both descriptions give their own grade spans |
| PD-U7 | RESOLVED | L3450 | Activity Days row present (now 21 items, see PD-V3) |
| PD-U8 | RESOLVED | L2573 | "A deep international pipeline" |
| PD-U9 | RESOLVED | L1750–1753 | Dated "in the 2024 preseason" |
| PD-U10 | RESOLVED | L1651 | "ESPN’s No. 4" |
| PD-U11 | RESOLVED | L2491 | "by the school’s count (the three categories add to 26)" |
| PD-U12 | RESOLVED | L1709–1710 | Ruled wording |
| PD-U13 | RESOLVED | L1696–1699 | Ruled wording (settled S12) |
| PD-U14 | RESOLVED | L1663 | Elon football "CAA" |
| X2 (PD, round 5) | RESOLVED | L1572, L1586, L1759 | Fall 2026 football title and girls tennis runner-up; "5 titles in 6 seasons, 2021–26"; "6 straight … 2021–26". Win % recounted: 34–4 (.895), 42–5–2 (.878), 33–9 (.786), 72–23 (.758) |

### Rows carried from earlier rounds

| id | status | where | note |
|---|---|---|---|
| X2 (summer sample) | RESOLVED | L2851 | "70 of the 170"; "70 of 70 camps" |
| X4 | RESOLVED | L285 | 172 catalogued, shown as 153 |
| X5 (PD) | RESOLVED | L3535; Compare `run-ms12` | $254,275 = $36,325 × 7 |
| X6 (PD) | RESOLVED | L3430 | Superseded; now 21 / 10 / 11 / 52% |
| X7 | RESOLVED | `metricValues.ts` `aftercare-cost` note | Both month conventions stated. PD $750 × 9 = $6,750 |
| PD-4 | RESOLVED | L1190, L1192 | TK–5, 6–8 |
| PD-17 | RESOLVED | L1110–1113, L854 | 280+ · 50 countries · over a decade · one of only two in NC |
| PD-18 | RESOLVED | L1108 | 38 = 24 + 5 + 9 |
| PD-19 | RESOLVED | L934, L1150 | FBLA is competitive; "Seventeen clubs compete" = DECA 1 + civic 5 + STEM 6 + business 3 + health/esports 2 |
| PD-20 | RESOLVED | L1178, L1187 | "6 ensembles: 3 curricular + 3 auditioned" |
| PD-23 | RESOLVED | L134, L285, L2475, L806 | 30 AP; World Language APs 5, recounted |
| PD-24 | RESOLVED | L132, L175, L285 | 172 US; 72 MS shown as 53 |
| PD-25 | RESOLVED | L3458 vs L75 | The FA timeline is labeled "2026–27 aid cycle". Admissions now says the rebuilt tuition page prints no deadline. Labeled, so no conflict |
| PD-26 / PD-R7 | RESOLVED | L601–603, L887 | ~19 (Global Map 2021–25) vs 16 trip countries, both labeled; "four continents abroad" |
| PD-27 | RESOLVED | L1185, L1305; Compare `advanced-arts-coursework` | AP Art and Design |
| PD-28 | RESOLVED | `artsMatrix.ts` L45 | `musicTechnology` claim present |
| PD-R1 | RESOLVED | L2568 | 5.5 credits; 0.5 + 1 + 3.5 + 0.5 |
| PD-R2 | RESOLVED | L1212, L1284, L1286, L1311 | Course names and path agree with Course Offerings |
| PD-R3 | RESOLVED | L2498, L2585 | Attributed; the ask is present |
| PD-R4 | RESOLVED | L1804 | Attributed in the subhead |
| PD-R5 | RESOLVED | L1649 | 19 of 31, recounted from the roster |
| PD-R6 | RESOLVED | L790 | "three of them from TK" |
| PD-S1 | RESOLVED | L1256–1259, L548; Compare `ensembles` qual | Jazz Ensemble is auditioned everywhere |
| PD-S2 | RESOLVED | L702 | Attributed |
| Research finding: PD bus fares | RESOLVED | L3437, L3510 | Sibling fares; "no sibling tuition discount (the bus has lower sibling fares)" |
| Scope addition: linked FA sources | RESOLVED | `financialAidReports.ts` PD sources | Links present |
| Review 1, PD-S1 second card | RESOLVED | L1256–1259 | — |
| Review 1, drop "band/jazz" from step 01 | UNCHANGED BY DECISION | L1264 | Standing ruling; values unchanged |
| Second pass 2, "retrieved 22 Nov 2026" | RESOLVED | FA source lines | "retrieved 22 Nov 2026 and re-read 23 Nov 2026" |
| Capped pass 7, PD footer dates | RESOLVED | L3405, FA sources | The header and the footers agree |
| Optional polish, PD-R4 bare "100%" tile | UNCHANGED BY DECISION | L1805–1806 | Values unchanged |
| PD-T1 | RESOLVED | L2466, L2573 | Bocconi and SVA are gone. Every named conservatory, international university and the four academies were checked against the 383 list: all present |
| PD-T2 | RESOLVED | L3510, L3552 | — |
| PD-T3 | RESOLVED | L3405 | The header dates the 22 Nov and 23 Nov figures |
| PD-T4 | RESOLVED | L3449 | $80/yr row |
| PD-T5 | RESOLVED | L2834 | The platform ask is gone |
| PD-T6 | RESOLVED | L2816 | "exact monthly cost" |
| PD-T7 | RESOLVED | L2728 | Matches the 15 rows |
| PD-T8 | RESOLVED | L3308–3311 | S3–S9, seven sessions |
| PD-T9 | RESOLVED | L3043, L3148 | "4 days" |
| PD-T10 | RESOLVED | L2585 | — |
| PD-T11 | RESOLVED | L2464, L2581 | — |
| PD-T12 | RESOLVED | L1119–1148 | Six societies |
| PD-T13 | RESOLVED | L1068 | Attributed |
| PD-T14 | RESOLVED | L1311 | — |
| PD-T15 | RESOLVED | L1311 | "run of Blumey placements" |
| PD-T16 | RESOLVED | L2497 | — |
| PD-T17 | RESOLVED | L750–775 | Every row reads "grades 6–11" |
| PD-T18 | RESOLVED | Compare `summer-care-span` qual | "the widest on this row" |
| PD-S1w | RESOLVED | L1256–1259 | — |
| r4 X2 (Blumey census) | RESOLVED | L1217–1247, L1311 | Ledger, honest-context line and asks agree (5 finalists each in 2025 and 2026; one win, 2022) |
| r4 X4 (camp days) | RESOLVED | Summer planner | `summer/providence-day.ts` is unchanged since round 6 |
| r4 X7 (null Arts cells) | RESOLVED | Compare Arts rows | All four PD cells are non-null |
| Late fix 1 (literal asterisks) | RESOLVED | whole dump | 0 "**" |

## Part 2: new findings

**8 findings: A 3 · B 2 · C 2 · D 1.** None is UX-GATE or CHROME. Caused by the #551 revamp: PD-W2 (it removed the "Class of 2025" chip), PD-W3 (it added the enrolled block), PD-W5 (it changed "~36 seniors" to the school's 35) and PD-W6 (it renamed the GSD course on Global Exposure). PD-W1, PD-W4, PD-W7 and PD-W8 predate it and were missed by earlier rounds. As far as I can tell, all eight are Providence Day only.

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| PD-W1 | PD | College Support › Verdict vs Where Graduates Go | Verdict: "then $21M+ in merit offers to 82% of the Class of 2026." (L2582; `collegeSupportPrograms/providence-day.ts` L1084) | Tile "$21M · scholarship offers to the Class of 2026 — 82% of seniors honored" (L1811–1812; L766). Chip "Class of 2026: $21M in scholarship offers · 82% honored" (L2301; L902) | A (the 82% basis); C ($21M vs $21M+) | Live providenceday.org returned 403 (bot challenge) today, so I used the committed records. College Decisions 2026 record (re-read 2026-12-03) L71–75 and L116–119: infographic "82% merit scholarships or academic honors"; `/academics/upper-school` "82% of seniors offered merit scholarships or academic honors"; `/admissions` "$21M in merit scholarships offered to the Class of '26". Redesign Research record L433–434: "more than $21 million in merit scholarships and academic honors; 82% of seniors offered merit scholarships or academic recognition". So the 82% is merit **or honors**, not merit offers. "$21M" and "$21M+" are both the school's own wording | L1084 → "… — then more than $21M in merit scholarship offers to the Class of 2026, with 82% of its seniors offered merit scholarships or academic honors." Optional: align the tile and chip to "$21M+" with the same basis. Not a rule R1–R12 reads |
| PD-W2 | PD | College Support › Scholarship headline chips and Verdict | Chips "18th Morehead-Cain Scholar (UNC) · QuestBridge Scholar → Stanford · 2 full-tuition ROTC awards · West Point appointment" carry no class year. They sit in the Class of 2026 block, next to "Class of 2026: $21M …" (L2300–2301; L898–902). The Verdict lists them before "then $21M+ … the Class of 2026" (L2582) | Edge: "the Class of 2025 scholar was Providence Day’s 18th Morehead-Cain" (L2572). The Class of 2026 enrolled list (L2214–2298) has no Stanford and no West Point. The '25 roster has "Ian Cline … Army – West Point" (L1663) | A | Redesign Research record L424–430: all four sit under "**Class of 2025:**". L440: "NOT PUBLISHED for 2026: Morehead-Cain, QuestBridge, ROTC, or service-academy outcomes". #551 removed the chip "$23M+ merit offers · Class of 2025" that used to date the four (old L759) | Chip 1 → "Class of 2025: 18th Morehead-Cain Scholar (UNC)". Or prefix the four chips "Class of 2025 ·". Verdict L1084 → "the Class of 2025’s 18th Morehead-Cain Scholar, QuestBridge Scholar at Stanford, two full-tuition ROTC awards and West Point appointment — then, for the Class of 2026, …" (merge with PD-W1) |
| PD-W3 | PD | College Support › "Where the Class of 2026 enrolled" vs the acceptance list's bold; Sports roster | "Stevenson University1" enrolled, Class of 2026 (L2276; L856). Sports roster: '26 Boys Lacrosse → Stevenson, D3 (L1663) | The 2023–2026 acceptance list ("bold = enrolling one or more graduates", L1830) does not bold Stevenson (L275, no `enrolling`). Every other Class of 2026 enrolled college is bold, and so is every other '24–'26 commit college (checked in the data) | B | School Profile 2026–27 record L303–306: the profile does not bold Stevenson (key "one or more"); the live College Acceptances page (S4) bolds it (key "more than one"). The infographic counts one Class of 2026 graduate there. The revamp's dev-only verify flag (`outcomes.flags[0]`, L907) records this, but no parent-facing text does | Keep the profile's bold markers. Add to the enrolled block's note (L2299) or to `collegesTotal`: "The profile does not bold Stevenson University; the school’s College Acceptances page does, and its College Decisions 2026 infographic counts one Class of 2026 graduate there." Keep the verify flag |
| PD-W4 | PD | Global Exposure › Verdict ask vs Financial Aid › Merit & Scholarships | Ask: "do the endowed funds listed under “Financial Assistance Beyond Tuition” (Murdock, Latchwood, Bhandari Mehta) contribute?" (L890; `internationalTravel/providence-day.ts` L815) | "2 · funds specifically for costs above and beyond tuition (Murdock, Latchwood)" (L3499–3500; `financialAidReports.ts` L1872) | A | https://web.archive.org/web/20260516134136/https://www.providenceday.org/philanthropy/endowment (the capture the GE card cites as `ENDOW`), re-opened today, HTTP 200. Under "Financial Assistance Beyond Tuition" it lists only "The Gilmer L. Murdock, Jr. Endowment Fund" and "The Latchwood Endowment". "The Bhandari Mehta Endowment" is under "Diversity Funds": "A portion of the endowment will provide financial assistance to students who have a demonstrated need beyond tuition." The GE Source URLs record L119 ("All three sit under the heading") is wrong. The live endowment page names no fund (dev note, 2026-12-03) | L815 → "… do the two funds the school listed under “Financial Assistance Beyond Tuition” (Murdock and Latchwood), or the Bhandari Mehta Endowment, which partly funds need beyond tuition, contribute?" Correct the GE Source URLs record row L119. FA stays at 2 |
| PD-W5 | PD | College Support › Verdict vs Counseling | "five counselors for 754 Upper Schoolers (about 35 students per class each, the school’s figure)" (L2580; L1076) | 754 ÷ 4 classes ÷ 5 counselors ≈ 38. Seniors: "Five counselors share 179 seniors" (L2585), which works out to about 36. Counseling: "about 35 students each, by the school’s own count" (L2507) | C | Counselor verify flag (L738): the ~35:1 is the College Guidance page's "approximately 35 students per graduating class" (read 2026-12-03); 754 is the profile's Upper School count. The younger classes are larger (754 − 179 = 575 over three classes ≈ 192), so "about 35 per class" cannot hold across 754 students. The site was 403 today. Was "(~36 seniors each)" before #551 | L1076 → "five counselors, each taking about 35 students in every graduating class by the school’s count, an 18-year director, …". Drop "754 Upper Schoolers" here, or keep it without the per-class clause. The Compare qual is fine |
| PD-W6 | PD | Global Exposure › GSD (also College Support Edge, Compare `travel-credential` qual) vs Course Offerings | "Advanced Global Leadership Capstone (12th grade, 0.5 credit)" (L846, L837; `internationalTravel/providence-day.ts`); "The final course, the Advanced Global Leadership Capstone" (L2564) | Course Offerings: "Global Leadership · Advanced · Required for seniors in the Global Studies Diploma" (L366–367; `courseOfferings.ts` L783) | C | 2026–27 US Course of Study record L1553: "Global Leadership, Advanced (Spring semester/0.5 credit)". The GSD Google site (per the code comment, live 2026-12-03) names it "Advanced Global Leadership Capstone". One course under two names; #551 renamed it on Global Exposure only. Same pattern as PD-T16 | Global Exposure and Edge → "the Advanced Global Leadership Capstone (Global Leadership in the Course of Study)" at first mention, or Course Offerings description → "… the GSD’s Advanced Global Leadership Capstone" |
| PD-W7 | PD | College Support › Applicant's Edge | "81% of Upper School faculty hold advanced degrees" (L2573; L955) | Rebuilt `/academics/upper-school`: "68% of teachers with advanced degrees" (not on our site) | B | School Profile 2026–27 record L67: "81% of the Upper School Faculty have advanced degrees." College Decisions record L116–117 (Upper School page, 2026-12-03): "68% of teachers with advanced degrees". The site was 403 today. Only one value is on our page, so this is a "live source now differs" note. The same page's 753 / 31 AP / 91% differences already have a dev-only verify flag (L631); this one has none | Attribute: "… and 81% of Upper School faculty hold advanced degrees, per the 2026–27 profile (the rebuilt Upper School page says 68% of teachers)". At minimum, add a dev-only verify flag like the AP one |
| PD-W8 | PD | Sports › Ranked recruits vs Full commitment roster | "PD had one five-star and seven four-stars in the 2025 football class alone." (L1651; `sportsPrograms/providence-day.ts` L273) | The roster's '25 football rows are seven in all (Sanders, Skanes, Winston, Cline, Himes, Dudley, Langston; L1663). Only Sanders has a 247 national rank; the others show "—" plus state ranks 54 and 35, or nothing, and three are D2/D3 commits. That makes 8 four- and five-stars against 7 football commits | D | The only source is an On3 article (Redesign Research record L260), and on3.com is a refused host, so it could not be re-opened. It is undated on our page and may count players who later left PD, or ratings from before signing | User decides: attribute and date it ("On3 counted …, in <year>"), or drop the sentence. Not a rule R1–R12 reads |

## Part 3: R8 triage (PD)

- **teams 66 / 56:** settled, values unchanged (L1326–1331).
- **institutions 13 / 8 / 150 / 383 / 77 / 86:** 13, 8, 150 and 383 are settled. 249 is gone (removed by #551). **New: 77** (enrolled headline, colleges the Class of 2026 attended, L2215). That is a different fact from 383 acceptances, so not a conflict. **New: 86** (Compare `all-commits-2426`, an athlete count mis-parsed as institutions; matches the funnel L1635). Not a conflict.
- **students 35 / 1 / 497 / 100 / 16 / 6 / 10 / 12 / 2 / 4 / 20 / 375:** 30 is gone (the service-clubs footnote was removed by #551). **New: 35** (counseling headline and verdict, the school's per-class caseload). Not a conflict with the trip sizes, but the verdict pairing with 754 is PD-W5. **New / changed: 1** now parses "~35:1" (L2509). The rest are trip and program sizes (settled note).
- **seniors 179 / 35 (changed; was settled as 36 / 1 / 179):** 179 seniors (L2585) vs Compare `~35:1`. 179 ÷ 5 = 35.8; the 35 is the school's figure, and the qual says so ("computes to about 36"). Not a conflict.

## Checked and consistent

- Class of 2026 enrolled block: counts sum to 176 across 77 colleges (16 + 24 + 21 + 8 + 7 + 1). 24 states holds if DC counts. NC rows match the Admission Rates "Enrolled" column (UNC-CH 18, NC State 8, UNC Charlotte 5, UNCW 5, UNCG 2, ECU —). Most-represented line (18 / 11 / 8) matches. Every enrolled college is on the 383 list (Cal Poly = California Polytechnic State University); every one is bold except Stevenson (PD-W3).
- '24–'26 commit colleges against the acceptance list: all present and bold except Stevenson. Class of 2026 sports commits fit inside the enrolled counts (Denison 3/3, Emory 3/4, and so on). "31 college athletes, 13 at Division I" recounted from the roster: 6 P4 + 7 D1 + 4 D2 + 14 D3 = 31.
- Pipeline: 86 / 39 / 16 / 10 and "96 of 96" recounted; ACC 9 / Big Ten 4 / SEC 3; the D1 bars (14 + 4 + 4 + 4 + 4 + 3 + 2 + 4 = 39); 19 of 31.
- NC admit table: the pooled 538 / 1,033 = 52.1%, every rate and 5-yr rate, the most applications (87), the dated low and high labels.
- Test participation 147/176 = 84%, 171/176 = 97%; the "176" Class of 2026 count is used everywhere (the old "about 178" is gone). AP Scholars 26 + 29 + 51 = 106 (infographic). NM 2026 "9 … all 9 advanced to Finalist" = chip "9 National Merit Finalists".
- Compare: every PD cell and qual against the page (courses, AP, SAT/ACT, buckets, NC rows, caseload, tuition and the three runs, aid, Arts, Clubs 79, After School, Summer, the commit rows, the six travel rows, Cup). run-prek12 recomputed: $472,595.
- Clubs: chips 40 + 17 + 9 + 6 + 4 + 3 = 79, recounted by row; "77 … and two" matches; Seventeen = 1 + 5 + 6 + 3 + 2; four business chapters; six honor societies; nine affinity groups, MS 3, parents 3; 38 = 24 + 5 + 9.
- Global Exposure: 19 trips (4 + 1 + 6 + 5 + 3), 16 countries, 4 continents, 4 homestays, groups "2 to 16", 8 partners in 7 countries, eight asks, 73 countries in tile/subhead/headline, 375 GSD (= College Support), 2006 + 20 years for the Chinese Academy, Hawaii and London removed everywhere, 2027 trip grades and calendar grades.
- Arts: 6 ensembles = 3 + 3 (tile, board, Compare qual); six disciplines; 2026–27 shows; the Blumey ledger against the honest-context line and the asks; 500-seat; Gold Keys 2 (sculpture, photography). "Auditions the prior fall" (L1210) and "December auditions" (L1311) both fit the calendar's December 2 auditions.
- Admissions: tiles, TK/K steps, the cross-band table, Apr 9 → Apr 16 at both bands, Classroom Visits Jan 23/30 before Feb 1, the business-office phone matches the contact list, and the aid-deadline wording is labeled against the FA 2026–27 timeline.
- After School: $470 × 9 = $4,230; $750 × 9 = $6,750; 15 enrichment rows; "$100–$750/mo" against the 40-cell matrix; tuition figures against the FA table.
- Sports Cup and matrix, the "didn't win" list, Grier's 4 + 4 = 8 titles, Hovis tiles, facilities staff counts.
- Course Offerings: 11 US departments, 7 MS departments, 30 AP, 5 world-language APs (= GE), LS "11 Special Area Classes" (ruled clean in round 3).
- Weekday sanity on new dates (Dec 2, 2026 is a Wednesday, matching "every other Wednesday").

## Files touched

- `source-material/international-travel/providence-day/Providence Day - International Travel - Source URLs.md`: appended `### Re-verification 2026-12-06 (plan consistency7, self-scan)` under its existing `## Method` (the Wayback endowment capture, for PD-W4). No other file was written apart from this output.

## Settled, skipped

- S1: Top-75 "75 / 75" (L1789–1791, L1821).
- S12: Grier "through 2025" (L1696–1699), values exactly as recorded.
- S8: no Notre Dame row on the PD roster; nothing to check.
- R8 table: PD teams 66/56; PD institutions 13/8/150/383 (the 249 member is gone); PD students trip and program sizes (the long-group note). PD seniors changed from 36/1/179 to 179/35 and is triaged in Part 3.
