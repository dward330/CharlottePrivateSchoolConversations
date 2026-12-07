# Consistency rescan 9: Charlotte Country Day (main a021aaa7, 2026-12-07)

Page lines (`L<n>`) are lines of `pages/charlotte-country-day.txt` (a021aaa7 build). Round 8's
dump (63f1ca31) maps exactly, +0 throughout: the only CCD edits were in-line (two `dayLabel`s and
one `desc`). Checked on anchors: "lowest of the six in Fall 2026" L2106, "6 of the 14" L3239,
"4.7–4.8%" L3292, "Sierra Simpson" L1623, "up from 23" L1685/1686/1692/2308, "137 Class of 2027"
L2245, "Four academic coaches" L2191, summer subhead L2538, intro L2539.

CCD data changed 63f1ca31 → a021aaa7: `src/data/summer/charlotte-country-day.ts` only (CCD-X1:
La Finca Farm Camp and Camp Buccaneer `dayLabel` → "M–F · M–Th in 4-day wk"; Buccaneer `desc`
names the shortened Juneteenth week). Source-material: two Method-only appends (Sports Redesign
Research, a PD-X1 catch-up note saying nothing on CCD's card changes; Summer Camp Catalog, round
8's re-verification). No CCD cell or qual in `metricValues.ts`, `financialAidReports.ts`,
`wellsFargoCup.ts`, `reviewSites.ts`, `courseOfferings.ts`, `clubCatalog.ts`, `src/content/**`
or an `@charlotte-country-day` key in `en.json` changed. Every other CCD card is byte-identical to
63f1ca31, so each carried row stays as round 8 marked it.

## Part 1: regression check

**Round 8's binding row for CCD: 1, RESOLVED.** Carried rows (rescan8-ccd.md Part 1, 77 rows):
**71 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL / REGRESSED · 3 UNCHANGED BY DECISION · 3 n/a**, all at
the same line numbers as round 8 (data unchanged; anchors above). Nothing regressed.

| id | status | where | note |
|---|---|---|---|
| CCD-X1 | RESOLVED | L2570, L2583–2584; `summer/charlotte-country-day.ts` L98, L119, L125 | La Finca Farm Camp and Camp Buccaneer read "M–F · M–Th in 4-day wk"; Buccaneer desc "offered in three weeks here, one of them the shortened Juneteenth week, plus the shortened July 3 week (listed separately)". Both stay $ 560.00, agreeing with the subhead "Full-day camps cost less only in the July 3 week" (L2538). Every row whose `weeks` holds June 15-18 or June 29-July 2 (24 rows, recounted from the module) carries a Thursday label ("M–F · M–Th in 4-day wk(s)" or "4-day wk"); R15 gates it |
| Carried rows (77, rescan8-ccd.md) | 71 RESOLVED · 3 UNCHANGED BY DECISION (CCD-R8 = S7, CCD-T11 = S9, CCD-R1 ladder label) · 3 n/a (Cannon-page rows) | same lines as round 8 | No CCD data behind them changed since 63f1ca31 |

## Part 2: new findings

**None.**

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| — | | | | | | | |

## Part 3: R8 triage

The CCD block of `r8.txt` is byte-identical to round 8's (`diff` clean). Every group matches a
settled row:

- teams 72 / 55: settled, unchanged.
- institutions 1 / 150: settled, unchanged.
- seniors 27 / 141: within the settled row (27 / 32 / 141).
- students 341 / 347 / 12 / 15 / 10 / 20 / 17 / 1: settled, unchanged.
- No group new since round 8.

## Checked and consistent

- **The last fix's restatements (summer):** subhead (L2538), intro "70 of the roughly 75 …
  72 rows (two camps have a separate four-day-week row)" (L2539), tile "132 Camps published",
  Compare `summer-camps` '132' and its scope qual, `summer-weeks` '8' and qual, cost planner subhead
  ("Two of them are four-day weeks … full-day camps cost less only in the July 3 week") and its
  `halfday4` tier ("The June 15-18 and June 29-July 2 weeks only", $230). All agree with the two
  relabelled rows. Every four-day-week row prices $230 (half-day) or $460 / $480 (full-day July 3),
  matching the subhead.
- **Outdoor Adventure Camp** ("offered in three weeks here, plus the shortened July 3 week"):
  3 weeks listed, none a four-day range; its four-day row is separate. Consistent.
- **College Support:** AP-load groups 22 + 22 + 39 + 14 = 97 (L2235); "~27:1" = 137 ÷ 5 (L2245);
  "26 AP + IB" tile vs Course Offerings "23 AP … the 2026–27 profile counts 26" (L251) attributed.
- **R8 block, Compare CCD cells and quals:** unchanged since round 8.
- **Not published (section 9):** no changed text says unpublished something another card
  publishes.

## Files touched

- This output file only. No source-material append (no live fetch was needed: the one changed
  value was verified in round 8 against the 2026 listing PDF, and that re-verification is already
  committed under the Camp Catalog record's `## Method`). Nothing built, staged, committed or
  stashed. No student named.

## Settled, skipped

- S1: L1671, L1703, Compare `bucket-nu75` ("75 / 75").
- S7: L3258–3262 (ladder unchanged).
- S8: Country Day holds no Notre Dame roster row.
- S9: L2145, L2161 (label, figures and caveat unchanged).
- R8 table rows: Country Day teams (72 / 55), institutions (1 / 150), seniors (27 / 141),
  students (12 / 15 / 10 / 20 / 17 / 1 / 341 / 347).

## Seen, not counted

- Cost planner subhead "Apart from the first tier, the tiers below are five-day rates" beside the
  `fullday` tier ($560, "The single published full-day rate"): Camp Buccaneer and La Finca now
  show that same $560 in the four-day Juneteenth week. Prices agree everywhere; this is wording
  (the tier is the five-day rate, also charged in that one short week), so not a value conflict.
- The "didn't win" line (L1522) still names boys lacrosse twice (wording only, as round 8 noted).
