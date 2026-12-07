# Consistency rescan 8: Charlotte Country Day (main 63f1ca31, 2026-12-06)

Page lines (`L<n>`) are lines of `pages/charlotte-country-day.txt` (63f1ca31 build). Round 7's
dump (7c1350bb) maps exactly: +0 up to the Winning Record matrix's Boys Lacrosse row (old
L1516), +5 after it (the new Girls Lacrosse row is five lines), checked on anchors ("the lowest
of the six in Fall 2026" 2101 → 2106, "6 of the 14" 3234 → 3239, "4.7–4.8%" 3287 → 3292,
"Sierra Simpson" 1618 → 1623, summer intro 2534 → 2539).

CCD data changed 7c1350bb → 63f1ca31: `sportsPrograms/charlotte-country-day.ts` (Girls Lacrosse
matrix row; all six win-% bars rebuilt to 2023–24 to 2025–26 with `period`; five MaxPreps
history sources), `summer/charlotte-country-day.ts` (catalog intro; seven day labels "M–F ·
M–Th in 4-day wks"), `collegeSupportPrograms/charlotte-country-day.ts` (`collegesTotal` "bold" →
`**bold**`, render only). No CCD cell or qual in `metricValues.ts`, `financialAidReports.ts`,
`wellsFargoCup.ts`, `reviewSites.ts`, `courseOfferings.ts`, `src/content/**` or an
`@charlotte-country-day` key in `en.json` changed. Every other CCD card is byte-identical to
7c1350bb, so a row resting only on those cards is RESOLVED by stability plus the mapped line.

## Part 1: regression check

**77 rows: 71 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL / REGRESSED · 3 UNCHANGED BY DECISION · 3 n/a
(Cannon-page rows carrying a CCD id).**

### Round 7's own rows at Country Day

| id | status | where | note |
|---|---|---|---|
| X1 · CCD-W1 | RESOLVED | L1517–1521; `sportsPrograms/charlotte-country-day.ts` ~L182–189 | "Girls Lacrosse / RUNNER-UP / RUNNER-UP / — / Lost the 2024 final to Charlotte Latin and the 2025 final to Providence Day", no records, appended after Boys Lacrosse. Every Cup point source inside '23–24..'25–26 now has its cell (tennis 2023–25, track 2024–25, field hockey 2023 / ru 2024 / 2025, swimming 2024–25 / ru 2026, XC ru 2023 / 2024, girls lacrosse ru 2024–25). Headline "four state titles in each of 2023–24 and 2024–25, then two in 2025–26 with two more runner-up finishes" recounted: 4 / 4 / 2 STATE, 2 RUNNER-UP in '25–26 |
| X2 · CCD-W2 | RESOLVED (recorded deviation) | L2539; `summer/charlotte-country-day.ts` L30 | "70 of the roughly 75 distinct camp titles are listed below, in 72 rows (two camps have a separate four-day-week row)". Recounted: 72 rows, 70 distinct titles after folding "· four-day week", 2 four-day rows (Outdoor Adventure, Camp Buccaneer); 75 titles per the record's 2026-11-20 parse. Restatements agree: tile "132 Camps published" (L2531), headline (L2537), Compare `summer-camps` '132' (comment "session-level rows; ~75 distinct titles"), After School "132 sessions" (L2365) |
| X3 (7 CCD labels) | RESOLVED | `summer/charlotte-country-day.ts` L349, 492, 570, 700, 765, 805, 831 | All seven read "M–F · M–Th in 4-day wks"; each lists June 15-18 or June 29-July 2 and its desc prices "$230 in the four-day weeks". But see CCD-X1: two full-day rows that list June 15-18 kept "M–F" |

### Rows round 7 carried (rescan7 Part 1)

| id | status | where (round-7 line → today) | note |
|---|---|---|---|
| X1 / PD-V2 (CCD) | RESOLVED | L2101, L2115 → L2106, L2120 | Unchanged |
| PD-V3 (CCD) | RESOLVED | L3219–3234, L3293 → L3224–3239, L3298 | Unchanged; "6 of the 14" L3239 |
| PD-U1 (CCD) | RESOLVED | L1675, L1704 → L1680, L1709 | "20 / 107" both sites; Compare unchanged |
| CCD-U1 | RESOLVED | → L3224–3239 | Superseded by PD-V3 |
| CCD-U2 | RESOLVED | L1618 → L1623 | "Sierra Simpson" ledger row |
| CCD-U3 | RESOLVED | L1590–1611 → L1595–1616 | Unchanged |
| CCD-U4 | RESOLVED | L1208 | Unchanged |
| CCD-U5 | RESOLVED | Compare `us-organizations` qual | Unchanged |
| CCD-U6 | RESOLVED | L1680–1687 → L1685–1692, L2308 | "up from 23 by the school’s count … The state’s Fall 2026 data shows 31" |
| X2 (CCD, r5) | RESOLVED | L1473–1474, L1487 → same; L1613 → L1618 | Tennis streak 2022–25; "4 titles, 2017–25" |
| Plan step 6 (CCD) | RESOLVED | L1149, L2473 → L1149, L2478 | Unchanged |
| X2 (r5 carried) | RESOLVED | L2534 → L2539 | Superseded by round 7's X2 (above) |
| X3 (CCD, r4) | RESOLVED | L2240 → L2245 | "137 Class of 2027 seniors" |
| X4 | RESOLVED | L251 | Unchanged |
| X6 (CCD) | RESOLVED | → L3224/3239 | Superseded by PD-V3 |
| X7 | RESOLVED | Compare `aftercare-cost` | Unchanged |
| CCD-5 | RESOLVED | L1680 → L1685 | Unchanged |
| CCD-7 | RESOLVED | L1680–1681, L2317 → L1685–1686, L2322 | 24/23 states and 70/69 still attributed (L1686); list bolds 69 of 363, recounted |
| CCD-8 | RESOLVED | L1009 | Unchanged |
| CCD-9 | RESOLVED | L1167 | Unchanged |
| CCD-10 | RESOLVED | L2473 → L2478 | Unchanged |
| CCD-11 | RESOLVED | L873 | Unchanged |
| CCD-12 | RESOLVED | L1238 | Unchanged |
| CCD-24 | RESOLVED | L251 | Unchanged |
| CCD-27 | RESOLVED | L607 | Unchanged |
| CCD-28 | RESOLVED | L2312 → L2317 | Unchanged |
| CCD-29 | RESOLVED | L968 | Unchanged |
| CCD-R1 | RESOLVED | L1162 | Unchanged |
| CCD-R2 | RESOLVED | L1053 | Unchanged |
| CCD-R3 | RESOLVED | L2942 → L2947 | Unchanged |
| CCD-R4 | RESOLVED | L2534 → L2539 | Unchanged in substance (intro reworded by X2) |
| CCD-R5 (CCD) | RESOLVED | L3287 → L3292 | Unchanged |
| CCD-R6 | RESOLVED | L2360 → L2365 | Unchanged |
| CCD-R7 | RESOLVED | L1162 | Unchanged |
| CCD-R8 | UNCHANGED BY DECISION | L3253–3257 → L3258–3262 | S7 |
| CCD-R5 (Cannon) | n/a | Cannon page | Cannon sweep |
| CCD-S1 | RESOLVED | L2533 → L2538 | Unchanged |
| CCD-S2 (CCD) | RESOLVED | L2697 → L2702 | Unchanged |
| CCD-S2 (Cannon, priced rows) | n/a | Cannon page | Cannon sweep |
| CCD-S2 (Cannon, unpriced rows) | n/a | Cannon page | Cannon sweep |
| CCD-S3 | RESOLVED | L2186 → L2191 | "Four academic coaches" |
| Linked FA sources (CCD) | RESOLVED | `financialAidReports.ts` | Unchanged |
| Review 5, CCD-R8 source lines | RESOLVED | same | Unchanged |
| Second pass 2, "retrieved 22 Nov 2026" | RESOLVED | same | Unchanged |
| Optional polish, CCD-R1 ladder label | UNCHANGED BY DECISION | L1093 | Unchanged |
| PD-T3 (CCD) | RESOLVED | L3188–3190 → L3193–3195 | Unchanged |
| CCD-T1 | RESOLVED | → L3224, L3239, L3298 | Superseded by PD-V3 |
| CCD-T2 | RESOLVED | L3227 → L3232 | Unchanged |
| CCD-T3 | RESOLVED | L2473, L3291 → L2478, L3296 | Unchanged |
| CCD-T4 | RESOLVED | L3291 → L3296 | Unchanged |
| CCD-T5 | RESOLVED | L3193 → L3198 | "$13M for the Class of 2025" agrees with L1692 |
| CCD-T6 | RESOLVED | L2476 → L2481 | Unchanged |
| CCD-T7 | RESOLVED | L2361 → L2366 | Unchanged |
| CCD-T8 | RESOLVED | Compare `latest-pickup` qual | Unchanged |
| CCD-T9 | RESOLVED | L2185 → L2190 | Unchanged |
| CCD-T10 | RESOLVED | L821 | Unchanged |
| CCD-T11 | UNCHANGED BY DECISION | L2140, L2156 → L2145, L2161 | S9 |
| CCD-T12 | RESOLVED | L251 | Unchanged |
| CCD-T13 | RESOLVED | L2227, L2317 → L2232, L2322 | Unchanged |
| CCD-T14 | RESOLVED | L1699, L2192 → L1704, L2197 | Unchanged |
| CCD-T15 | RESOLVED | L2299 → L2304 | Unchanged |
| CCD-T16 | RESOLVED | L2183 → L2188 | Unchanged |
| CCD-T17 | RESOLVED | L1228 | Unchanged |
| CCD-T18 | RESOLVED | L1171 | Unchanged |
| CCD-T19 | RESOLVED | L1212 | Unchanged |
| CCD-T20 | RESOLVED | L735 | Unchanged |
| CCD-T21 | RESOLVED | L945, L1051–1063 | Unchanged |
| CCD-T22 | RESOLVED | L3088 → L3093 | Unchanged |
| CCD-T23 | RESOLVED | L2360 → L2365 | Unchanged |
| CCD-T24 | RESOLVED | L3048 → L3053 | Unchanged |
| r4 X2 (Blumey census) | RESOLVED | L1123 | Unchanged |
| r4 X4 (camp days, CCD planner) | RESOLVED | `summer/charlotte-country-day.ts` costPlanner | Planner untouched by X2/X3 |
| r4 X7 (null Arts cells) | RESOLVED | Compare Arts rows | Unchanged |
| Late fix 2 (CCD label) | RESOLVED | L2190 → L2195 | Unchanged |

## Part 2: new findings

**1 finding: A 1.** Not UX-GATE, not CHROME. It is the residue of the last fix (round 7's X3),
which R14 cannot see.

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CCD-X1 | Charlotte Country Day | Summer Programs › The Camp Catalog (two full-day rows) vs the same card's subhead and its four-day-week rows | Day label "M–F" on two rows that list the Juneteenth week: "La Finca Farm Camp … M–F … June 8-12; June 15-18; June 22-26" (L2568–2574; `summer/charlotte-country-day.ts` L91, `dayLabel` L98) and "Camp Buccaneer … offered in three weeks here, plus the shortened July 3 week (listed separately). M–F … June 8-12; June 15-18; June 22-26" (L2582–2588; L118, `dayLabel` L125) | The subhead: "Two of the eight weeks are shortened — for Juneteenth and for July 3 … Full-day camps cost less only in the July 3 week" (L2538); the seven half-day rows that list the same June 15-18 week now read "M–F · M–Th in 4-day wks" (round 7, X3). Camp Buccaneer's desc implies only the July 3 week is shortened | A | https://resources.finalsite.net/images/v1768310602/charlottecds/charlottecds/ffivawlw5eojdrzsp3wn/2026SummerProgramslisting.pdf (HTTP 200 today): `Camp Buccaneer  June 15-18*  Full Day  JK  Grade 5  $ 560.00`, `La Finca Farm Camp  June 15-18*  Full Day  Grade 1  Grade 9  $ 560.00` (starred like every short-week row). June 15, 2026 is a Monday and June 18 a Thursday. The $560 price is right (full-day is not priced down in that week), so only the label is wrong | Both `dayLabel`s → "M–F · M–Th in 4-day wk" (the file's X3 shorthand; one short week each). Camp Buccaneer desc → "…offered in three weeks here, one of them the shortened Juneteenth week, plus the shortened July 3 week (listed separately)." Data only; Phase 2 translates the two labels and the desc. **Why R14 missed it:** R14 fires only when `desc` says "in the four-day …"; these descs do not, because the price does not change. **Rule candidate (R14 extension):** a row whose `weeks` lists a Mon–Thu range (a four-day span such as "June 15-18") needs a Thursday in its `dayLabel`; it needs no registry, since the range itself shows four days. **Cross-school:** not checked at Cannon or Charlotte Christian (their X3 rows were fixed by the same desc-triggered rule, so a short-week row with an unchanged price could be left there too) |

## Part 3: R8 triage

- **teams 72 / 55:** settled row, values unchanged.
- **institutions 1 / 150:** settled row, values unchanged. The `all-commits-2426` member (48) is
  gone, as plan consistency7 ruled (R8 now skips that row).
- **seniors 27 / 141:** within the settled row (27 / 32 / 141).
- **students 341 / 347 / 12 / 15 / 10 / 20 / 17 / 1:** settled row, values unchanged.
- No group is new since the round-7 report.

## Checked and consistent

- **Win-% bars (rebuilt by round 7):** each sum recomputed from its per-season comment and each
  % from W/(W+L) with ties half: field hockey 16-5 + 15-4 + 20-1 = 51–10 (.836), boys lacrosse
  53–18 (.746), girls lacrosse 50–19 (.725), boys soccer 42–19–2 (.683), volleyball 46–23 (.667),
  football 14–18 (.438). Bars stay highest first. Every bar's season that the matrix or season
  detail also prints agrees: field hockey '24–25 15–4 and '25–26 20–1 (matrix L1490–1493, detail
  L1531), boys lacrosse '25–26 19–3 (L1515, L1533). Each period reads "2023–24 to 2025–26 · 3
  seasons". No old single-season figure (18–4, 13–9, 6–4, 12–7, .952, .864, .818) is left on the
  page, in `src/content`, or in a Compare cell.
- **Matrix vs Cup point sources (R13):** every title and runner-up year inside the window has its
  cell; the headline counts and the didNotWin line agree with the matrix.
- **Summer:** 72 rows / 70 titles / 2 four-day rows; 132 at tile, headline, Compare and After
  School; the seven X3 labels each list a short week and price $230 in it; subhead prices
  ($230 half-day both short weeks; $460 / $480 full-day July 3) match the four-day rows and the
  live listing.
- **College Support:** `collegesTotal` change is render-only; 363 rows, 69 bold, "70 … 69"
  attribution intact. Admission Rates, buckets, Compare NC rows untouched since round 7.
- **Sports stat band and Cup card:** 9 / 28 / 48 / 0; Cup tiles (gated) unchanged.
- **Not published (section 9):** no changed card says unpublished something another card
  publishes.

## Files touched

- `source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md`:
  appended `### Re-verification 2026-12-06 (plan consistency8, self-scan)` at the end of its
  existing `## Method` (the two June 15-18 full-day rows, verbatim, and the weekday check). No
  student named.
- This output file; the fetched listing PDF and its text in
  `/private/tmp/claude-501/s/000993610655/scratchpad/c8/ccd-dl/`.
- Fetches: one GET to resources.finalsite.net (200). Nothing built, staged, committed or stashed.

## Settled, skipped

- S1: L1671, L1703, Compare `bucket-nu75` ("75 / 75").
- S7: L3258–3262 (ladder unchanged).
- S8: Country Day holds no Notre Dame roster row.
- S9: L2145, L2161 (label, figures and caveat unchanged).
- R8 table rows: Country Day teams (72 / 55), institutions (1 / 150), seniors (27 / 141),
  students (12 / 15 / 10 / 20 / 17 / 1 / 341 / 347), all unchanged.

## Seen, not counted

- The "didn't win" line (L1522) still names boys lacrosse twice (out of scope in consistency7,
  wording only).
- "132 priced camps" (headline L2537) beside "roughly 75 distinct camp titles" (L2539): the next
  sentence says the 132 is session-level, as X2 ruled; not a value conflict.
