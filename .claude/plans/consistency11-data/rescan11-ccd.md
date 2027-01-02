# Rescan 11: Charlotte Country Day (`consistency11`)

Scanned 2027-01-02 on `main` at de664a6a. Page lines (`L`) are from `scan/pages/charlotte-country-day.txt`, read whole.
No live page was verified: curl of arts/music, athletics/sports-medicine and admissions/our-campuses returned 403. Evidence is committed research records.

## Part 1: regression check

The 19 table rows in `rescan10-ccd.md`: 17 RESOLVED, 2 UNCHANGED BY DECISION, 0 PARTIAL, 0 NOT RESOLVED, 0 REGRESSED. Round 10 had no open Country Day finding.

| id | status | where | note |
|---|---|---|---|
| cw-18 | RESOLVED | `metricValues.ts:329`, L482 | Qual: "The 25 AP count is from the 2026–27 guide; the 2026–27 profile counts 26, adding AP Comparative Government." |
| cw-61 | RESOLVED | L1451 | |
| cw-62 | RESOLVED | L1450 | |
| cw-63 | RESOLVED | L1212 | |
| cw-64 | RESOLVED | L2388 | |
| cw-65 | RESOLVED | L2440 | |
| cw-66 | RESOLVED | L2556–2557 | |
| cw-67 | RESOLVED | L2540–2541 | |
| cw-68 | RESOLVED | L2559 | |
| cw-69 | RESOLVED | L2546 | |
| cw-70 | UNCHANGED BY DECISION | L958 | Attributed to the school at L951 |
| cw-71 | RESOLVED | L897 | |
| cw-72 | RESOLVED | L1871 | |
| cw-73 | RESOLVED | L1798, L1834 | "than any other school" is gone |
| cw-74 | RESOLVED | L1834 | |
| cw-75 | RESOLVED | L3069, L3678 | Row superseded by the 2027 catalog |
| cw-141 | UNCHANGED BY DECISION | L951 | |
| FA Middle-Income box | RESOLVED | L3948–3949 | |
| CCD arts Compare qual | RESOLVED | `metricValues.ts:1850` | "Offers both AP and IB arts pathways." |

Not re-walked one by one: the 77 older carried rows (round 10: 71 resolved, 3 unchanged, 3 n/a). CCD-T18 (L1415) and CCD-T3 were seen in passing and hold.

Plan `ccdcourses` (#705) restatements agree: 25 AP, 18 IB, 9 departments, 125 Upper School entries, 38 Middle School rows, the Arts board groups, AP Physics 1. L934 is unchanged by that plan's own *Out of scope*.

## Part 2: new findings

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| CCD-AA1 | charlotte-country-day | Financial Aid (Tuition Table) vs School at a Glance | "An international-student rate — 14% of students are international" (`src/data/financialAidReports.ts:219`, L3869) | "International students / 16% / From the school’s 2026–27 profile." (`src/data/schoolGlance/charlotte-country-day.ts:143–145`, L64–66) | A | School Profile 2026-2027 record line 119: "16% / International students". The 14% is the older figure in the College Support Redesign Research 2026 record, line 853; the card gives it no year. | "An international-student rate — 16% of students are international, per the 2026–27 profile". Prose: needs Phase 2. |
| CCD-AA2 | charlotte-country-day | College Support (The Transcript Colleges See) vs Course Offerings (Upper School) | "The ceiling is AP or IB HL across Chinese, French, Spanish and Latin." (`src/data/collegeSupportPrograms/charlotte-country-day.ts:591`, L2477) | "IB Chinese / IB / The IB Mandarin course." (`src/data/courseOfferings.ts:2994`, L626–628). No AP Chinese row and no HL tag; French HL is its own row (`:3011`). | A | 2026–27 Curriculum Guide record lines 4724–4725: Chinese "Standard Level (SL) (not available)", "Higher Level (HL) (not available)"; line 3450: "IB ab initio Chinese Mandarin". | "The ceiling is AP or IB HL in French, Spanish and Latin. In Chinese it is IB Chinese, offered at the IB’s beginner level (ab initio)." Keep the rest. Phase 2. |
| CCD-AA3 | charlotte-country-day | The Arts (Middle School) vs Course Offerings (Middle School) | "Mixed Choir in grades 7–8" (`src/data/artsPrograms/charlotte-country-day.ts:73`, L1332); "Mixed Choir (7–8)" (`:244`, L1400) | "Choir / Gr 5–8 … Every fifth grader sings in it for a trimester. It is one of three music groups to pick from in Grade 6, and one of five arts for Grades 7 and 8." (`src/data/courseOfferings.ts:2542–2545`, L455–456) | A, medium confidence | The course record, read from the school's grade pages 2027-01-02, has choir in grades 5–8. "Mixed Choir" comes from older Arts research citing the music page, which gave curl a 403. Round 5 called this pair consistent, before the grade pages were reread. | First open the music page in Chrome. If it no longer limits choir to 7–8: "Choir in grades 5–8" and "Choir (5–8)", plus the evidence string at `src/data/artsMatrix.ts:81`. If it still names a 7–8 Mixed Choir, this is C: say it is the grades 7–8 group. Phase 2. |
| CCD-AA4 | charlotte-country-day | College Support vs School at a Glance vs Summer | "Weddington Farm — a 330-acre living classroom" (`src/data/collegeSupportPrograms/charlotte-country-day.ts:809`, L2546) | "Our Farm, a 330-acre outdoor learning lab near Weddington" (`src/data/schoolGlance/charlotte-country-day.ts:133`, L60); "the school’s farm in Waxhaw" and "at Our Farm, Waxhaw" (`src/data/summer/charlotte-country-day.ts:1261`, `:1419`, L3679, L3727) | C | One farm, two names used by the school. Camp Catalog record line 74: "330-acre working farm at 1509 Crane Road, Waxhaw". Glance record line 64: "Weddington Farm is a 330-acre outdoor learning lab". The 2026–27 profile says "Our Farm". | College Support: "Our Farm (also called Weddington Farm)". Glance: give the Waxhaw address town beside "near Weddington". Phase 2. |
| CCD-AA5 | charlotte-country-day | Sports (Sports Offered footnote) vs School at a Glance | "Country Day runs two campuses: Cannon (Upper/Lower School and main athletics) and Bissell (Middle School)." (`src/data/sportsPrograms/charlotte-country-day.ts:82`, L1507) | "Our Farm, a 330-acre outdoor learning lab near Weddington, is the third campus." (`src/data/schoolGlance/charlotte-country-day.ts:133`, L60) | C, low | Glance record line 63: "Our three campuses". The homepage says two, per the Glance verify flag. | "Country Day’s teams are based on two campuses: Cannon (…) and Bissell (…)." Phase 2. |
| CCD-AA6 | charlotte-country-day | Sports (Facilities & Athlete Care), one card | "5 named" athletic trainers (`src/data/sportsPrograms/charlotte-country-day.ts:557`, L1891; also `:518`, L1871) and "2 full-time coaches" (`:573`, L1895), 7 people | "6 performance and sports-medicine specialists overall" (`:573`, L1895) | D | The June 2026 Sports Medicine PDF says four certified trainers and two full-time strength coaches, which is 6. The Redesign Research 2026 record (~line 145) holds both 5 and 6. The live page gave curl a 403. | Open the sports-medicine page in Chrome. If it does not print 6, drop "; 6 performance and sports-medicine specialists overall". Phase 2. |
| CCD-AA7 | charlotte-country-day, and other Cup schools | Sports: Wells Fargo Cup sport grid vs Winning Record | "Highlighted: sports where Charlotte Country Day won a state title or finished second." (`src/locales/en.json:576`, L1527). Boys Lacrosse is not highlighted: it is absent from `cup.pointSources` (`src/data/sportsPrograms/charlotte-country-day.ts:94–103`). | Boys Lacrosse "RUNNER-UP 19–3" (L1755–1760; also L1777) | C | Cup Standings record: "a sport is listed with at least one title or at least two runner-up years", and boys lacrosse 2026, volleyball 2024 and boys cross country 2023 are "Confirmed but left off". The hint does not state that rule. R13 checks Cup to matrix only. | CHROME, ten catalogs: "won a state title, or finished second more than once" in `sportsHint` (`:576`) and `sportsHintNchsaa` (`:578`). Outlining every runner-up sport instead would change the design: UX-GATE. |

**CCD-AA7 elsewhere.** A script over the matrices found runner-up sports missing from `pointSources` at Cannon (Girls Track & Field), Carmel (Girls Soccer), Charlotte Christian (Wrestling), Charlotte Latin (Volleyball, Field Hockey, Softball) and Providence Day (Girls Basketball). Providence Day's is second in two matrix seasons, '23–24 and '25–26, so it appears to break the list rule itself. I did not check these against each school's record. A reverse R13 would catch them.

### Seen, not counted as findings

- Clubs prints "nearly 50" (L1178, L1209); the 2026–27 profile says "50+". Plan `ccdprofile` D17 chose to keep it.
- "9th Grade Seminar" (L721) and "Freshman Seminar" (L1213, L2519, L2563): the sources use both. Not confirmed to be one course.
- L2475 says Physical Computational Biochemistry is taken after AP; the guide also allows AP at the same time.

## Part 3: R8 triage

- teams 72 / 55: settled.
- institutions 1 / 150: settled.
- seniors 27 / 141: settled (subset of 27 / 32 / 141).
- students 341 / 347 / 12 / 15 / 10 / 20 / 17 / 1: settled. New members 1745 (enrollment) and 56 (school size under the 1945–48 head) are different things, no conflict.

## Checked and consistent

- Courses: Lower 10, Middle 38, Upper 125 rows, 9 departments, 25 AP, 18 IB (7 HL + 6 SL + 5).
- Summer: 95 rows, 78 names, 170 offerings, 11 weeks, cost estimate and care bundles; After School and Compare restatements.
- Glance: 38 history entries, 8 leaders; 536, 83, 82% and 100% match College Support.
- Learning Support: 40 staff and every service count; $82 / $85 match Financial Aid.
- Global Exposure: 20 trips, 21 countries, 5 homestays.
- Clubs: 11 (2/4/3/2), 15 affinity groups, 6 honor societies.
- Sports: 48 / 28 / 9 commits, 13 in the Class of 2026, 5 Ivy, bars sum to 28, titles, Cup gap 90.
- College Support: 363 colleges, 69 bold, group counts, NC pooled 344/735 (46.8%), 137 ÷ 5 = 27.
- After School: 13 price rows, $8,100 and $5,490, dismissal times match Transportation.
- Transportation: 12 routes, 6 stops, fares match Financial Aid, 5:15 late bus.
- Financial Aid: $438,840 and $136,300 sums, 14 costs, yearly increases.
- Admissions: dates, $100, $300, $65 and the 10% deposit match Compare and Financial Aid.
- Wizard data (`courseSubjects`, `stemPrograms`, `startDetails`) and the 12-area header.

## Files touched

This file, and four read-only scripts beside it (`ccd-cells.mjs`, `ccd-recount.mjs`, `ccd-accept.mjs`, `ccd-cup.mjs`). No repo or source-material file.

## Settled, skipped

S1 (L1915, L1946–1947), S7 (L3912–3918), S8, S9 (L2389, L2405), S15 (L1766), and the settled R8 rows for teams, institutions, seniors and students.
