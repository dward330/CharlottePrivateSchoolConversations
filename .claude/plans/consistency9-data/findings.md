# consistency9 — rescan of consistency8

- **Date:** 2026-12-07
- **Mode:** RESCAN of round 8 (plan `consistency8`, PR #567, merged and deployed 2026-12-07)
- **SCANNED_SHA:** `a021aaa7` (main, equal to origin/main, clean `src/` and `scripts/`)
- **Previous round's scan:** `63f1ca31`
- **Groups and sweep wall-clock:** `ccd` 1m35s · `latin` 1m43s · `cannon` 3m34s · `pd` 4m02s ·
  `hg-k8` 4m25s · `cc` 4m54s · `dd-gd-car` 5m41s · `cchs-cov` 5m48s
- Finding letter: **Y** (school-prefixed, e.g. `PD-Y1`)

## Part 1 — round 8 regression check

| Group | Rows | RESOLVED | NOT RESOLVED | PARTIAL / REGRESSED | UNCHANGED BY DECISION | n/a |
|---|---|---|---|---|---|---|
| pd | 1 | 1 | 0 | 0 | 0 | 0 |
| ccd | 78 | 72 | 0 | 0 | 3 | 3 |
| latin | 94 | 87 | 0 | 0 | 1 | 6 |
| cannon | 57 | 55 | 0 | 0 | 2 | 0 |
| cc | 0 | 0 | 0 | 0 | 0 | 0 |
| cchs-cov | 1 | 1 | 0 | 0 | 0 | 0 |
| dd-gd-car | 5 | 2 | 0 | 0 | 3 | 0 |
| hg-k8 | 46 | 45 | 0 | 0 | 1 | 0 |

**Every round-8 row is resolved, including the user's three rulings (PD 27–5, Trinity's comparisons,
Latin's softball row). Nothing regressed.** R15 and R16 are clean on `main`.

## Part 2 — new findings (each quote verified in the dumps)

| ID | School | Section | Value A | Value B | Cat | From round 8? | Proposed change |
|---|---|---|---|---|---|---|---|
| LAT-Y1 | Charlotte Latin | Sports research record, §2 table (does not render) | Record table has no Softball row | Card: Softball — / RUNNER-UP / — | A (record) | **Yes** (round 8 added the card row, not the record row) | Add the row to the record, re-ingest. No app change. |
| PD-Y1 | Providence Day | Student Clubs › Affinity & Identity subhead | "three parent groups" (L1068) | Parents row lists three groups plus the Parents' Association Cultural Connections committee (L1093) | C | No | "three parent groups and a Parents’ Association committee" |
| HG-Y1 | Hickory Grove | College Support › Verdict ask | "the Classes of 2024, 2025 and 2026" (L1728) | Lists are 2023, 2025, 2026; "No Class of 2024 list was published" | A | No (plan `hgprofile`) | "Classes of 2023, 2025 and 2026" |
| CC-Y1 | Charlotte Christian | Sports › "What they didn't win" (L1579) | Omits girls XC (Durham Academy) and boys swimming (Cary Academy); "both boys distance titles" | School fields both; PD and Latin name those champions | A | No | Complete the list (see rescan9-cc.md). **Decision: see X1.** |
| CC-Y2 | Charlotte Christian | Course Offerings › MS teaser (L190) | "5 areas plus three elective tracks" | Electives filter shows a 4th row (Language Arts & Life Fitness strands); "24 courses" | A | No | Teaser names the strands |
| DD-Y1 | Davidson Day | Sports › Honors ledger (L1350) | "37 team titles … through 2025–26" | School's list (read 2026-12-07) stops at boys tennis 2025; 2026 title shown on matrix and Cup sources | A | No (round-5 DD-U1 wording) | Drop "through 2025–26", keep 37 as the school's figure |
| DD-Y2 | Davidson Day | Student Clubs › Academic (L590) vs Financial Aid §04 | "Acclaim Scholars merit program" | "Neither is a pure merit award"; school: "Merit and a demonstrated financial need criteria must be met" | C | No | "Acclaim Scholars program (merit and financial need, Class of 2030)" |
| CCHS-Y1 | Charlotte Catholic | Sports › Honors ledger | "#4 in NCHSAA 6A." / tag "#4 IN 6A" — no season, no ranker, no URL | MaxPreps 2025–26: #6 in NC Division 6A; 2024–25: #8 in 4A West | D | No | **Decision** (below) |
| CCHS-Y2 | Charlotte Catholic | Sports › Honors headline, ledger, NIL tiles | "#28 in the country … #1 in NC — up from #186", "moved 158 places" — undated | MaxPreps: #186 is 2024–25, #28/#1 are 2025–26 | C | No | Add the seasons; values unchanged |

**Tally:** A 5 (one record-only) · C 3 · D 1 · B 0. By school: CC 2, DD 2, CCHS 2, LAT 1, PD 1, HG 1.
Covenant Day, Cannon, CCD, Gaston Day, Carmel, Trinity and Prep: none. None is UX-GATE or CHROME.

**Caused by round 8's own fixes: 1** (LAT-Y1, record-only).

### X rows

- **X1 — "What they didn't win" is a selective subset at several schools.** CC omits girls XC and boys
  swimming; CCD and Cannon also omit boys swimming (Cary Academy), CCD more. The decision is what the
  line is meant to cover: every 4A title the school contested in the season, or the notable ones.

## User rulings, 2026-12-07

1. **Plan round 9 now.**
2. **X1 / CC-Y1 — keep a selection.** "What they didn't win" is a selection, not a list of every title
   contested. CC-Y1 is closed with no change, and the plan adds a `settled.md` entry (next S-ID) so a
   later scan never reports an omitted champion in that line. Still a finding: a champion the line
   names wrongly, or a sport it names as lost that the school won.
3. **CCHS-Y1 — use MaxPreps.** Not the Wells Fargo Cup place (Catholic's Cup finishes since 2020–21:
   3rd, 8th, 5th, 6th, 6th, 1st). Replace the unsourced "#4 in NCHSAA 6A." with "#6 in North Carolina
   Division 6A on MaxPreps, 2025–26." and the tag "#6 IN 6A". Source: the MaxPreps 25-26 page recorded
   in the Catholic record's 2026-12-07 Method entry.
4. **Comparisons — sweep every page.** Round 9 searches all 13 school pages (and Compare) for phrases
   comparing the school with other schools, and removes them (house rule: remove, never rewrite), as
   round 8 did for Trinity. The five pages listed above are the known starting set, not a census.

## Decisions the user must make (answered above)

1. **X1 / CC-Y1:** should "What they didn't win" list every title the school contested that season
   (then CC, CCD and Cannon need completing), or stay selective (then CC-Y1 closes as a wording fix)?
2. **CCHS-Y1:** the "#4 in NCHSAA 6A" football rank has no source. Supply one, or replace it with
   MaxPreps' "#6 in North Carolina Division 6A, 2025–26" (tag "#6 IN 6A")?

## Outside value scope, reported for the user (house rule: no cross-school comparisons)

Comparison phrases in our own words remain on five pages, older text, not caused by round 8:
Charlotte Christian (~10: After School L2335/2359/2363/2371, Arts L1275, College Support
L2173/2223/2227/2244/2246), Charlotte Country Day ("than most peer schools publish", "Many peer
schools quietly omit"), Charlotte Latin ("than most peer schools use", "a role most peer offices do
not staff" ×3), Trinity ("NOT the GCMSAA that the larger Charlotte independents play in", tile "not
the GCMSAA"), Hickory Grove ("real depth for a school this size", borderline). A grep-driven sweep
of every page for this class belongs in the next plan if the user wants it.

## Rule candidates

- **Undated rank line** (CCHS-Y1/Y2): a `#N` rank in a honors ledger or tile with no season. Seen at
  one school only, so below the three-school bar. Not proposed.
- **"N areas / N tracks" teaser vs filter rows** (CC-Y2): one school. Not proposed.

## Settled entries skipped

S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14 where they occur, and every school's R8
rows. None reopened (no values moved).

## Settled candidates

None new: every school's R8 block is identical to round 8's.

## Source-material files appended (uncommitted)

- `source-material/student-clubs/providence-day/Providence Day - Student Clubs - Clubs Redesign Deep Research.md` (PD-Y1)
- `source-material/sports/charlotte-christian/Charlotte Christian - Sports - Redesign Research 2026.md` (CC-Y1)
- `source-material/sports/davidson-day/Davidson Day - Sports - Wells Fargo Cup Standings 2020-2026.md` (DD-Y1)
- `source-material/financial-aid-tuition/davidson-day/Davidson Day - Financial Aid and Tuition - Tuition History.md` (DD-Y2)
- `source-material/sports/charlotte-catholic/Charlotte Catholic - Sports - Program Championships and College Commitments.md` (CCHS-Y1/Y2)
