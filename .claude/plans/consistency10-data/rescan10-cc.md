# Re-scan #9 (plan consistency10): Charlotte Christian (2026-12-07, main 00d3c4c6)

Page dump: `pages/charlotte-christian.txt` (3,247 lines). Line numbers are `L<n>` in that dump.

## Part 1: regression check of round 9

Sources: `consistency9-data/rescan9-cc.md`, `findings.md` (CC-Y1, CC-Y2), `compare-worklist.md`
(16 Charlotte Christian rows plus the CC row in the fin-aid report block), and `consistency9.md`
(Decisions, Implementation notes, adversarial review pass 1 #5).

| id | status | where | note |
|---|---|---|---|
| CC-Y1 ("What they didn't win" omits girls XC / boys swimming) | UNCHANGED BY DECISION | L1579 | User: "Keep a selection". Now settled as S15; line unchanged. |
| CC-Y2 (MS teaser "5 areas plus three elective tracks" vs 4 Electives rows) | RESOLVED | L190, L193 | Teaser now "…5 areas, three elective tracks, and Language Arts and Life Fitness strands…"; 6 filters × 4 rows = 24, matches "24 courses". |
| CW admissions "custody agreements … many schools do not ask for up front" | RESOLVED | L60 | Clause gone. |
| CW after-school "among the later end times in this market" | RESOLVED | L2363 | Now "…is a hard, clearly stated cutoff." |
| CW after-school "Few schools publish their after-school schedule at all" | RESOLVED | L2359 | Sentence gone. |
| CW after-school "though many schools provide one" | RESOLVED | L2371 | Now "Snack is not provided in either program." |
| CW after-school "which few schools do" | RESOLVED | L2335–2336 | Clause gone. |
| CW arts "Few peer schools mark arts achievement…" | RESOLVED | L1275 | Sentence gone. |
| CW college "Christian-college network most peer schools do not have" | RESOLVED | L2223 | Now "a Christian-college network: NACCAP membership…". |
| CW college "A distinctive network few schools have" | RESOLVED | L2246 | Now "A distinctive network — NACCAP…". |
| CW college "…more structured than the optional evening programming peers offer" | RESOLVED | L2244 | Clause gone. |
| CW college "Structurally stronger than … most schools offer" | RESOLVED | L2227 | Sentence gone. |
| CW college "elective space that peer schools spend on other courses" | RESOLVED | L2173 | Now "use up elective space." |
| CW travel "largest delegation of any school in the nation" (×3) | RESOLVED | L716, L733, L743 | All three now neutral; L733 and L743 both say 43 juniors and seniors, consistent with each other. |
| CW sports "one of the deepest sustained pipelines…" | RESOLVED | L1591 | Clause gone. |
| CW sports "the deepest single-sport dynasty…" | RESOLVED | L1535–1536 | Clause gone. |
| CW fin-aid "Few schools make their own aid application depend on a state application" | RESOLVED | L3180 | Sentence gone. |
| Review pass 1 #5 (R6) Junior Seminar "rather than an optional evening program" | RESOLVED | L2177 | Clause gone. |

**Counts (18 rows): RESOLVED 17 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0 · UNCHANGED BY DECISION 1.**

Every new form that the last fix introduced was checked for restatements: the 43-student
Harvard Model Congress delegation (L733, L743) agrees at both sites; the MS teaser agrees with its
rows and header; the shortened College Support sentences restate 14%, NACCAP, Junior Seminar
(half-credit, mock committee, two visits) identically at L2173, L2177, L2223, L2227, L2232,
L2244 and L2246, and Course Offerings lists Junior Seminar as Required (L484).

## Part 2: new findings

None. The only Charlotte Christian data changes since round 9 (`git show 00d3c4c6`) are the
comparison-phrase removals and the CC-Y2 teaser above. No value moved, and no removal left a
sentence that now disagrees with another card.

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — | — |

## Part 3: R8 triage

`r8.txt` for Charlotte Christian is byte-identical to round 9's (diffed).
- **teams 50 / 44**: settled row, skipped.
- **AP 22 / 21**: settled row (CC-5), skipped.
- **students (15 values)**: settled pattern (Winterim trip group sizes, plus 31 = 2009–10 SCORE trip and 42 = Summer 2011 mission trips, both program sizes). Not a conflict.
- No new groups. (The 43-member delegation is phrased "juniors and seniors", so R8 does not read it; it agrees at its two sites.)

## Checked and consistent

- **Admissions:** Jan 2 / Jan 15 deadlines, Feb 26 → Apr 9 six-week gap, $100 / $1,500 / $65 fees, 50% aid cap, eight steps (L40–72, cross-band table L83–131).
- **Course Offerings:** tiles 143 / 21 AP / 11 departments (L153–158) against the US teaser (L243, "Shown here as 129", 11 chips); LS 13 rows; MS 24 rows = 6 × 4.
- **Global Exposure:** 7 trips (Winterim 2027 list, L522–548, 7 counted), "six to eight" a year, 17 countries, 1.0 credit / .25 a year (agrees with Clubs L1075–1076 and College Support L2226), 2009–10 SCORE 31 students at four sites, nine prefects, eleven asks.
- **Faith:** Bible credits 1 + 1 + .5 + .5 + 1 = 4 (L829–841); 2 published / 3 not stated; 5 / 1; 130 churches.
- **Sports:** 42 titles in 7 sports at L1296, L1303–1304 and L1586 (school's figure, attributed; record notes the listed years sum to 46); Eighteen baseball titles at L1535 and L1586; season headers 6 / 6 / 8 against the listed sports; 50+ vs 44 chips footnoted (L1329); funnel tiles 11 / 36 / 48 / 1; Estep 138–42 at L1647 and L1682; Cup ledger gated.
- **College Support:** ~55:1 and "roughly 55 seniors apiece" (L1735, L2176–2178); 83/110 ≈ 75%, 90/110 ≈ 82%; 14% Christian-college enrollment at L1738, L2137, L2223, L2232, L2246.
- **After School / Summer / Financial Aid:** spot-checked the edited lines; no figures changed, round-9 recounts stand.
- **Compare:** no Charlotte Christian cell or qual changed in `metricValues.ts` since round 9.

## Files touched

None.

## Settled, skipped

- **S15** ("What they didn't win" is a selection): L1579.
- **S5** (Knights Nations not counted): the Club Catalog scope line and "two global-awareness student groups", values unchanged. Knights Nations also appears on Global Exposure L685 as a group, not counted in the club totals, so this is consistent with the entry.
- **S8** (Notre Dame counts as P4): pipeline roster, unchanged.
- **R8 rows:** CC teams 50 / 44 (L1296, L1329); CC AP 22 / 21 (L243, L2248); CC students group (trip sizes).
- **CC-S3 decision** (round 3, qual only): Arts "2 AP + 9 Honors" (L1144).
- **consistency9 Decision: a bare "unusually" is out of scope.** These remain and are not reported: L2205, L2238–2239, L2259–2260, L2356–2357, L3112, L3145, L3179.
- S1–S4, S6, S7, S9–S14: no instance on this page.
