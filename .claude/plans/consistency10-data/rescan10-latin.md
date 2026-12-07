# Charlotte Latin: consistency RESCAN #9, plan consistency10 (2026-12-07, main 00d3c4c6)

Page dump `rescan10/pages/charlotte-latin.txt` (3,081 lines). Diffed against round 9's pre-fix dump
(`scratchpad/pages/charlotte-latin.txt`, built from fe9c68cb before consistency9): the **only** rendered
changes are the nine comparison deletions consistency9 made (L894, L911–912, L1017, L1442–1443, L1466,
L2010, L2018–2019, L2072, L2091–2092, L2368). Line numbers are otherwise unchanged from round 9.
Latin's data changes since a021aaa7 are only those deletions (`artsPrograms`, `collegeSupportPrograms`,
`sportsPrograms`, `afterSchoolPrograms` charlotte-latin.ts) and LAT-Y1's record row. No Latin Compare
cell or qual changed (`metricValues.ts` diff touches only CCD, Cannon and PD text).

## Part 1 — regression check

**Rows checked: 110 (round 9's 94, plus LAT-Y1 and the 14 Latin rows of round 9's comparison worklist,
plus the "national first" note). 103 RESOLVED, 0 NOT RESOLVED, 0 PARTIAL / REGRESSED, 1 UNCHANGED BY
DECISION (LAT-T5), 6 n/a.** The "national first" note is a wording item, not a value conflict (below).

| id | status | where | note |
|---|---|---|---|
| LAT-Y1 | RESOLVED | `source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md` §2 table, new row after Boys Tennis | `\| Softball \| — (quarterfinal) \| RUNNER-UP \| — (quarterfinal) \|` present; agrees with the card (L1334–1338). |
| Compare-census: Latin after-school "genuinely modest for this tuition tier" | RESOLVED | L2368 | "Grades 1–5 pricing — $295 a semester … $2,950 a year". $1,475 × 2 = $2,950 and $1,475 ÷ 5 = $295 still agree with the planner (L2175) and FA (L2972). |
| Compare-census: Latin arts "stronger than most peer schools publish" | RESOLVED | L911 | Sentence gone. |
| Compare-census: Latin arts "a wider definition than most peer schools use" | RESOLVED | L894 | Now ends "part of \"the arts.\"" |
| Compare-census: Latin arts "a real gap in openness compared with peer schools" | RESOLVED | L912 | Sentence gone. |
| Compare-census: Latin CS essay specialists "a role most peer offices simply do not have" | RESOLVED | L2091 | |
| Compare-census: Latin CS "an unusual range at high-school level" | RESOLVED | L2010 | |
| Compare-census: Latin CS "a promise most schools decline to make" | RESOLVED | L2019 | |
| Compare-census: Latin CS "Most schools describe workshops…" | RESOLVED | L2092 | |
| Compare-census: Latin CS label "A written commitment peers avoid" | RESOLVED | L2092 | "A written commitment". |
| Compare-census: Latin CS "carry more weight than they would elsewhere" | RESOLVED | L2072 | |
| Compare-census: Latin CS "a role most peer offices do not staff at all" | RESOLVED | L2018–2019 | |
| Compare-census: Latin Sports "the largest of any Charlotte-area independent school" | RESOLVED | L1442–1443 | "largest" now 0 hits on the page. |
| Compare-census: Latin Sports "The largest campus among Charlotte-area independent schools" | RESOLVED | L1017 | 128-acre restated identically at L1016, L1017, L1442, L1443. |
| Compare-census: Latin Sports S&C "unusually deep for a high school" | RESOLVED | L1466 | "4 coaches led by David Paige" still agrees with L1440 (Paige, Mack, Peters, Dayton) and L1451 "four coaches". |
| consistency9 note: Service headline "a national first" | n/a (not a value conflict) | L798–799, L808 | Headline restates the school's own quoted claim in the card body (L808: "the first private or independent school in the country with a senior class that funded and built a Habitat for Humanity House"). No value disagrees. Left to the parent as wording/house-rule, not reported in Part 2. |
| Softball runner-up, LAT-W1, X1 (Latin), R8 parser, CAN-W5 template, acceptance footer | RESOLVED / consistent | L1334–1338, L1341–1346, L1252–1260, L1053–1054, L1528 | Unchanged since round 9. |
| LAT-X1 | RESOLVED | Sports record §2 | Unchanged. |
| LAT-V1 … LAT-V5 | RESOLVED | L1017/L1024–1025, L1370, L1319–1333, L1877/L1896/L1903, L887/L911/L996/L1001 | V4 now reads Fall 2026 ("18 of 56 in Fall 2026, the lowest of the six that year"), from the NC refresh; gated by `check:ncsource`. |
| LAT-U1 … LAT-U15 | RESOLVED (U9 = S14, U15 = S13) | as round 9 | Data unchanged. |
| X2 (r5) | RESOLVED | L1263 | |
| LAT-T1 … LAT-T18 (except T5) | RESOLVED | as round 9 | Data unchanged. |
| LAT-T5 | UNCHANGED BY DECISION | L2991–2992 | Dropped in round 4. |
| P-R1 … P-R6, P-CO1, P-LINKS, P-RF3, P-LR1, P-LR2 | RESOLVED | FA L2933–3072 | Unchanged. |
| X1–X9 (r4); Seeds 1–7, LAT-1a/1b, LAT-2, LAT-3, LAT-5 … LAT-13, LAT-R1/R2, X1–X7 (r1/1b) | RESOLVED / n/a | as round 9 | Data unchanged; Compare cells unchanged. |

## Part 2 — new findings

One finding, low priority, pre-existing (not caused by consistency9).

| id | school | section(s) | value A (where) | value B (where) | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| LAT-Z1 | Charlotte Latin | Student Clubs › Academic & Competitive Clubs (verdict vs its rows); restated against Club Catalog chip | "Six programs compete; Speech & Debate is national-tier." (L841–842; `src/data/clubClusters.ts` L129) | The six rows beneath it (L843–859) are five programs (Speech & Debate, Science Olympiad, Model UN, World Quest, Math Team) plus "Individual STEM", whose own note says it is "Individual science-fair and research competition … beyond team clubs" (`clubClusters.ts` L173–178; L858–859, one junior's placement). The Club Catalog chip on the same page reads "Competitive · 5" (L730), a different list (club-list clubs: Debate, MUN, World Quest, Math, JCL). | A (headline counts a row its own note says is not a program) | Internal recount, no fetch needed: the row's label "School news" and note "beyond team clubs" are our own data. | `clubClusters.ts` L129: "Six programs compete; …" → "Five teams compete, and students also enter individual science fairs; Speech & Debate is national-tier." No UX-GATE, not CHROME. Nine locales re-translate one string in Phase 2. Leave the catalog chip (5) as is: its basis is the club list, and Science Olympiad is not on it. Cross-school: other schools' `clubClusters` verdicts were not checked for the same shape by this sweep; Latin is the only one with an "Individual …" row (grep of `name: 'Individual`). |

## Part 3 — R8 triage

`r8.txt` holds Latin's six groups with exactly the settled numbers: teams 66 / 34, camps 232 / 169,
seniors 1 / 151 / 38, students 12 / 1500 / 20 / 22 / 5, AP 24 / 23, ensembles 12 / 3. All settled rows,
skipped. No new group since round 9.

## Checked and consistent

- **consistency9's deletions:** each removed phrase has no surviving restatement (grep for "largest",
  "peer", "most schools", "elsewhere", "unusual range" on the page: 0 comparison hits; the remaining
  "unusually" lines describe Latin only). Facts kept beside them still agree: 128-acre (×4), nine-person
  office / four counselors / three essay specialists / 151 seniors (L2018–2023, L2047, L2091), proofreading
  commitment (L2019, L2056, L2092), four S&C coaches (L1440, L1451, L1466), Grades 1–5 $295 / $2,950.
- **Sports:** 9 + 6 + 9 varsity chips; 8 STATE cells = "Eight NCISAA state championships"; win % (58–17
  .773, 48–20–1 .703); volleyball 12–9 + 17–6 + 29–2 = 58–17; wrestling 265.5 vs 264.5; Cup splits
  277.5 + 205 + 207.5; pipeline recounted from `pipeline.roster`: 64 rows, '27 = 1 verbal, so 63 signed;
  D1 + P4 = 22; P4 = 8 (swimming 4, girls lacrosse 2, golf 1, football 1) so "six of the eight" holds;
  swimming D1 signed = 8; D3 = 34 (54%); Class of 2026 = 25; football D1 = 2 (South Carolina, Georgetown);
  "Other" = 3 Class of 2025, matching the footnote; Berger 1994 → 32 years; Hall of Fame and Hoover as
  previously triaged (rounds 4 and 6).
- **Global Exposure:** 8 + 5 + 7 + 2 = 22 trips; 7 sister schools on 4 continents; 5 visiting groups
  (Bordeaux, Marín, Russell, Hilton, St Anne's); 2027 programs 6 Upper + 2 Middle = 8.
- **Clubs:** 22 of 27 + 3 = 25; chips 7 + 5 + 4 + 4 + 3 + 2 = 25; Service Society 150 hours (L732, L803,
  L831); "two recognition societies plus a theatre society" = 3 table rows.
- **Arts:** five 2026-27 productions; Blumey ledger (five finalists each year 2023–2026, one nomination
  in 2024–26); 59-school field ×2.
- **College Support:** National Merit 12 vs 20 ("more than half"); three of four counselors back to
  2017–18; 9+ years for the director; NC card now Fall 2026 (783 / 354 / 45.2%), gated by `check:ncsource`.
- **After School:** TK/K $1,725 → $3,450/yr, 85 minutes; $4,650 → $9,300/yr ≈ $930/mo; $6,000 / 180 ≈
  $33 per afternoon; the two pattern-breaking rows match FA's Hawks' Club box (L2972) and Q8.
- **Summer:** June 8 – July 31 minus the July 4 week = 7 sessions; tier ordering (89 > 41 > 26); Super
  Care $70 + $150 − $195 = $25; $245 to $850 range against the tiers and the Mean Girls Jr. row.
- **Financial Aid:** 14 components, 8 priced + 6 unpriced, 43%; tuition run 2 + 5 + 3 + 4 = 14 years;
  bus fees by year; aid figures attributed by page and year.
- **Compare:** no Latin cell or qual changed since round 9 (which re-read all 55 against the page).

## Files touched

None.

## Settled, skipped

- S1: L1487, L1519 ("73 / 75").
- S2: L2398–2399 (232 / 169), L2885 ("89 of the 232").
- S13: L1973 ("older Learning Resources guidelines"), L2953 "Fourteen confirmed components".
- S14: L1969.
- S15: L1339 "What they didn't win" (selection, not census).
- S8 (pattern): no Notre Dame row on Latin's roster.
- R8 rows: Latin teams, camps, seniors, students, AP, ensembles (Part 3).
