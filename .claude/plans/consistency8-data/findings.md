# consistency8 — rescan of consistency7

- **Date:** 2026-12-06
- **Mode:** RESCAN of round 7 (plan `consistency7`, PR #566, merged and deployed 2026-12-06)
- **SCANNED_SHA:** `63f1ca31` (main, equal to origin/main, clean `src/` and `scripts/`)
- **Previous round's scan:** `7c1350bb`
- **Groups and sweep wall-clock:** `cc` 1m55s · `cannon` 2m53s · `dd-gd-car` 3m01s · `cchs-cov` 3m08s ·
  `pd` 3m18s · `ccd` 3m39s · `latin` 4m48s · `hg-k8` 5m35s
- Finding letter: **X** (school-prefixed, e.g. `PD-X1`; not to be confused with round-level `X<n>` cross-school rows,
  of which this round has none)

## Part 1 — round 7 regression check

| Group | Rows | RESOLVED | NOT RESOLVED | PARTIAL / REGRESSED | UNCHANGED BY DECISION | n/a |
|---|---|---|---|---|---|---|
| pd | 8 | 8 | 0 | 0 | 0 | 0 |
| ccd | 77 | 71 | 0 | 0 | 3 | 3 |
| latin | 93 | 86 | 0 | 0 | 1 | 6 |
| cannon | 56 | 54 | 0 | 0 | 2 | 0 |
| cc | 8 | 8 | 0 | 0 | 0 | 0 |
| cchs-cov | 4 | 4 | 0 | 0 | 0 | 0 |
| dd-gd-car | 9 | 6 | 0 | 0 | 3 | 0 |
| hg-k8 | 45 | 44 | 0 | 0 | 1 | 0 |

**Every round-7 row is resolved. Nothing regressed.** Round 7's three-season win-% bars were recomputed at
every school (ties half) and agree with their matrix cells and season details.

## Part 2 — new findings (verified against the dumps)

| ID | School | Section | Value A | Value B | Cat | From round 7? | Proposed change |
|---|---|---|---|---|---|---|---|
| CCD-X1 | Charlotte Country Day | Summer › Camp Catalog | La Finca Farm Camp and Camp Buccaneer: "M–F" with weeks "June 8-12; June 15-18; June 22-26" (dump L2568–2588) | Subhead: two weeks are shortened, Juneteenth among them; the seven half-day rows in June 15-18 read "M–F · M–Th in 4-day wks". The 2026 listing PDF stars both rows' June 15-18 as a short week ($560). | A | Yes: X3's fix keyed on the description and missed these two | Both dayLabels "M–F · M–Th in 4-day wk"; Camp Buccaneer's desc names the shortened Juneteenth week |
| CCHS-X1 | Charlotte Catholic | Sports › Winning Record season detail + Football note | "7–5 overall … across a twelve-game season, then a 27–0 shutout of A.C. Reynolds" (reads as 13 games, i.e. 8–5) | MaxPreps 2025-26: Overall 7-5 includes both playoff games; L 27-19 at Watauga in round 2 is never named | A | No | Reword: twelve games, playoffs included; name the second-round loss. 7–5 cell and bar unchanged |
| CAR-X1 | Carmel Christian | Sports › Winning Record season detail | "Regular-season records: 2021–22 26–3, 2022–23 28–4, …" | Matrix cells, the 2021–22 bar and two other lines present 26–3 / 28–4 as full seasons; MaxPreps "Overall 26-3", "Overall 28-4" include each year's state final | A | Exposed by round 7's bars | "Season records (MaxPreps, state finals included):" |
| PD-X1 | Providence Day | Sports › Winning Record matrix, season detail, win-% bar | 2024–25 boys basketball "SEMIFINAL 24–7"; bar 72–23 (.758) | MaxPreps history and 2024-25 schedule: 27-5 (other two seasons match). No source record cites 24–7. Round 7 left it open, keeping the card's cells. | A — **decision** | Open since round 7 | Default under the standing rule (school figure, else MaxPreps): 27–5, bar 75–21 (.781), MaxPreps link in Show sources; bar order moves |
| TRI-X1 | Trinity Episcopal | Financial Aid › Section 02 | "rising at grade 4 ($545) and again at grade 6 ($965)" (dump L1420) | The table above: $225 → $305 (gr 3) → $545 → $735 (gr 5) → $965 → $965 → $1,045 (gr 8) | A | No | "It rises each year from grade 3 to grade 6 ($305, $545, $735, $965), holds at grade 7, and rises again in 8th grade." |
| LAT-X1 | Charlotte Latin | Sports research record only (does not render) | "field hockey 48–20–1 (.706)" (record L61) | Card .703 and the record's own note "(48 + 0.5) ÷ 69 = .703"; same table also still shows girls lacrosse '24–25 RUNNER-UP and boys swimming '25–26 2nd, corrected elsewhere | A (record) | Yes: the tie-half change | Fix the record and re-ingest; no app or locale change |
| CAN-X1 | Cannon | Sports › Winning Record notes | Boys Basketball "Second in CISAA at 8–2; lost the 4A quarterfinal…" and Football "Playoff 2nd round…" carry no season | They sit on three-season rows above the new "2023–24 to 2025–26 · 3 seasons 56–35" bar; the record puts both in 2025–26 | C | Exposed by round 7's bars | Prefix both notes "2025–26: " |
| DD-X1 | Davidson Day | Sports › Coaching tile | "63–15–1 · boys record across four title-era seasons" | Its bar was removed, so the tile has no years beside the three-season 42–20 bar; the record gives 2021–22 to 2024–25 | C | Yes: the bar removal | Relabel "boys record, 2021–22 to 2024–25"; no value change |

**Tally:** 8 findings — A 6 (one of them record-only, one a decision), B 0, C 2, D 0. By school: CCD 1, CCHS 1, CAR 1,
PD 1, TRI 1, LAT 1, CAN 1, DD 1. Charlotte Christian, Covenant Day, Gaston Day, Hickory Grove and Charlotte Prep: 0.

**Findings round 7's own fixes caused or exposed: 5** (CCD-X1, CAR-X1, LAT-X1, CAN-X1, DD-X1). Four of the five came from the
late win-% bar changes, which had the least review. None is a regression of a round-7 row.

**Cross-group check (2a):** CCD-X1's shape (a full-day row in a short week labeled Mon–Fri) does not occur at Cannon or
Charlotte Christian. CAN-X1 and DD-X1 (undated or orphaned figures beside a new period bar) were grepped across the
other dumps with no match. No X rows.

## Outside value scope, reported for the user

- **Trinity: three cross-school comparisons** on the school page, against the hard no-comparisons rule: FA Section 02
  "which few schools do" (the TRI-X1 sentence), After School Verdict "several peers charge a premium" and "several
  peers do not address at all". Removal is the standing remedy.
- **Latin softball, 2024–25:** the NCISAA bracket shows Latin as Division I runner-up (lost the final series to
  Charlotte Christian). Latin's matrix shows volleyball and field hockey runner-ups but no softball row. Nothing on the
  page contradicts the bracket; whether to add the row is the user's call.
- **Robotics room lead (from the round-7 translators):** not a finding. The live directory prints Robotics in 512 and
  the Collegiate Athletics Recruiting Society in 517.

## Approvals and decisions

- **UX gate / chrome:** none. Every fix is data text.
- **Decision:** PD-X1 (24–7 vs MaxPreps 27–5). The other items above (Trinity comparisons, Latin softball) also need a ruling.

## Rule candidates

- **R15, short-week day labels:** a camp row whose weeks include a Monday-to-Thursday date range must carry a Thursday
  in its day label. It needs no per-school list of short weeks. It would have caught CCD-X1.
- **Bars vs cells:** a win-% bar's record must equal the sum of the matrix cells (and season-detail records) for the
  seasons in its period. It would have caught a PD-X1-style edit made in one place only.

## Settled entries skipped

S1, S2, S4, S5, S7, S8, S9, S11, S12, S13, S14, LAT-T5, LAT-U14 (Prep, Gaston Day), the CCD-R1 ladder label and every
R8 group that matches a settled row. No settled entry was reopened.

## Settled candidates (R8, not a conflict)

- Providence Day seniors 179 / 35 (179 ÷ 5 ≈ 35.8; the 35 is the school's own per-class figure) — replaces the old
  36 / 1 / 179 row.
- Providence Day institutions 13 / 8 / 150 / 77.

## Source-material appends (uncommitted, under `## Method`)

- `source-material/sports/carmel-christian/Carmel Christian - Sports - Redesign Research 2026.md`
- `source-material/sports/charlotte-catholic/Charlotte Catholic - Sports - Program Championships and College Commitments.md`
- `source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md`
- `source-material/sports/providence-day/Providence Day - Sports - Redesign Research 2026.md`
- `source-material/student-clubs/charlotte-catholic/Charlotte Catholic - Student Clubs - Club Catalog and Overview.md`
- `source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md`

## User rulings, 2026-12-06

- **Plan round 8 now.**
- **PD-X1:** MaxPreps 27–5. Cell and season detail 27–5, bar 75–21 (.781), MaxPreps history link in Show sources (the
  standing rule: the school's own figure first, else MaxPreps).
- **Trinity comparisons:** remove all three ("which few schools do", "several peers charge a premium", "several peers do
  not address at all"), keeping what Trinity itself does.
- **Latin softball 2024–25:** add the row: Softball — / RUNNER-UP / —, no record, cited to the NCISAA bracket,
  appended at the end of the matrix.
