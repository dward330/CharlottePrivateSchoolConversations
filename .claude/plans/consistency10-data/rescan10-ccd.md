# Consistency rescan 10: Charlotte Country Day (main 00d3c4c6, 2026-12-07)

Page lines (`L<n>`) are lines of `pages/charlotte-country-day.txt` (00d3c4c6 build).

CCD data changed a021aaa7 → 00d3c4c6 (all from plan consistency9's comparison removals, no value
edits): `artsPrograms` (2 Verdict strengths), `clubsPrograms` (Affinity subhead),
`collegeSupportPrograms` (Edge headline, Weddington lever, Whole Class subhead, community-college
point, Verdict headline and first point label), `internationalTravel` (community headline),
`sportsPrograms` (rankedRecruits, Honors swimming row, Facilities subhead), `summer` (Farm Camp
desc), `financialAidReports.ts` (Middle-Income box), `metricValues.ts` (`advanced-courses` note
and CCD qual, CCD arts qual). Every edit deletes a comparison clause; no figure, name, date or
count changed. No CCD source-material record, `src/content/**` chunk or `@charlotte-country-day`
key in `en.json` changed.

## Part 1: regression check

Round 9's CCD findings: none (findings.md: "CCD … none"). Round 9's CCD rows are the 16
compare-worklist rows below. Round 8's carried rows (77, via rescan9-ccd.md): 71 RESOLVED ·
3 UNCHANGED BY DECISION (CCD-R8 = S7, CCD-T11 = S9, CCD-R1 ladder label) · 3 n/a (Cannon-page
rows); the data behind them did not change except by the deletions above, none of which touched a
value they check. Nothing regressed.

**Compare-worklist rows: 15 RESOLVED · 1 UNCHANGED BY DECISION (kept, attributed) · 0 NOT
RESOLVED · 0 PARTIAL / REGRESSED.**

| id | status | where | note |
|---|---|---|---|
| cw-18 (`advanced-courses` note) | RESOLVED | `metricValues.ts` note + CCD qual | "Country Day offers both AP and the IB Diploma"; qual "Offers both AP and the full IB Diploma … 23 AP count is from the 2025–26 guide; the 2026–27 profile counts 26", agreeing with Course Offerings L251 |
| cw-61 arts "Most competitors…" | RESOLVED | L1207 | "…or IB (Theatre Arts, art courses)." |
| cw-62 arts darkrooms | RESOLVED | L1206 | "Two wet darkrooms — the program still runs film." |
| cw-63 clubs subhead | RESOLVED | L971 | "A developed structure, running from first grade…" |
| cw-64 CS Whole Class subhead | RESOLVED | L2144 | "Its acceptance list shows the same spread…" |
| cw-65 CS community colleges | RESOLVED | L2196 | "Publishing them is a meaningful transparency signal." |
| cw-66 CS Verdict headline | RESOLVED | L2312–2313 | "…an unusually open profile. The 2026–27 edition also brings back…" |
| cw-67 CS Edge headline | RESOLVED | L2296–2297 | "…turns 175+ local employers into a network." |
| cw-68 CS Verdict point label | RESOLVED | L2315 | "The profile gives readers useful context" |
| cw-69 CS Weddington lever | RESOLVED | L2302 | ends "…starting a business." |
| cw-70 GE MS exchanges "one of the first" | UNCHANGED BY DECISION | L719 (timeline framed "each below as the school states it", L712) | kept as attributed school claim |
| cw-71 GE ESL headline | RESOLVED | L658 | "…and a full-time ESL program." |
| cw-72 Sports facilities subhead | RESOLVED | L1627 | "Five named certified athletic trainers across two campuses." (still matches the 5 named at L1647) |
| cw-73 Sports "more than any other school" ×2 | RESOLVED | L1554 | phrase absent from the whole page |
| cw-74 Sports Honors swimming row | RESOLVED | L1590 | "Country Day holds 7 of the 22 NCISAA Division I state swimming records." |
| cw-75 Summer Farm Camp desc | RESOLVED | L2548 | "On the school’s own farm." |
| cw-141 timeline "firsts" kept | UNCHANGED BY DECISION | L712–722 | framed "each below as the school states it" |
| Financial Aid Middle-Income box | RESOLVED | `financialAidReports.ts` ~L380 | trailing "shared by most independent schools" sentences removed |
| CCD arts Compare qual | RESOLVED | `metricValues.ts` ~L1689 | "Offers both AP and IB arts pathways." |

## Part 2: new findings

**None.**

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| — | | | | | | | |

## Part 3: R8 triage

The CCD block of `r8.txt` is byte-identical to round 9's (`diff` clean). Every group matches a
settled row; no group is new.

- teams 72 / 55: settled.
- institutions 1 / 150: settled.
- seniors 27 / 141: within the settled row (27 / 32 / 141).
- students 341 / 347 / 12 / 15 / 10 / 20 / 17 / 1: settled.

## Checked and consistent

- **Restatements of every edited sentence:** "7 of the 22 NCISAA Division I state swimming
  records" and "13 USA Swimming All-American nominations from eight swimmers" read the same at
  L1554 and L1590. "Five named certified athletic trainers" (L1627) = 5 names at L1647. "175+
  local employers" (L2297) = lever text "175+ local employers across 20+ industries" (L2299 area,
  with the 100+ / 20 variant already attributed to the same page). Farm Camp desc agrees with the
  farm tier lines (L2538, L3077).
- **IB "first" claims:** Global Exposure L695/L719 ("first private school in North Carolina")
  agrees with College Support's attributed split (profile "first school in North Carolina",
  history page "first private school", L2202, L2299, L2317).
- **AP/IB counts:** Course Offerings L251 (23 AP + 18 IB, 2025–26 guide; 26 AP in the 2026–27
  profile) agrees with the `advanced-courses` qual.
- **Aid figures:** $9.4M / 341 vs $10.1M / 347 attributed at L2478, L2515, L3296 (unchanged).
- **Not published (section 9):** no edited text claims something unpublished that another card
  publishes.
- **Leftover comparisons:** the remaining "unusually" / "rare" phrases (L729, L1078, L1202,
  L2192, L2230, L2333, L2501, L2537, L3052, L3077) are bare, with no reference group, so they are
  in scope of the consistency9 "kept" decision and are not value conflicts.

## Files touched

- This output file only. No source-material append (no live fetch needed: every change since the
  last scan was a deletion of comparison text, verified against the page dump and the data files).
  Nothing built, staged, committed or stashed. No student named.

## Settled, skipped

- S1: Compare `bucket-nu75` and the College Support "75 / 75" tiles (unchanged).
- S7: Financial Aid › Merit & Scholarships ladder (unchanged).
- S8: Country Day holds no Notre Dame roster row.
- S9: SAT/ACT "Class of 2027" label with its caveat (L2145 area, unchanged).
- S15: Sports "What they didn't win" line (selection).
- R8 table rows: Country Day teams (72 / 55), institutions (1 / 150), seniors (27 / 141),
  students (12 / 15 / 10 / 20 / 17 / 1 / 341 / 347).
