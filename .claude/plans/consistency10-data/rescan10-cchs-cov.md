# Re-scan #9 (plan consistency10): Charlotte Catholic · Covenant Day (2026-12-07, main 00d3c4c6)

Pages are `scratchpad/rescan10/pages/<slug>.txt`, quoted as `L<n>`. No web fetch was needed: every check was an internal recount or a restatement check against round 9's own changes.

## Part 1: regression check of round 9

Rows: every Catholic and Covenant row in `consistency9-data/findings.md`, `rescan9-cchs-cov.md` (CCHS-Y1, CCHS-Y2) and `compare-worklist.md` (3 Catholic + 9 Covenant comparison removals, plus the 2 adversarial-review fixes on Catholic pages), against `consistency9.md` step 7, step 9 and its Implementation notes.

**Counts: 16 rows. RESOLVED 16 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0 · UNCHANGED BY DECISION 0.**

| id | status | where (page line or file:line) | note |
|---|---|---|---|
| CCHS-Y1 | RESOLVED | CCHS L1711 | "Football, state rank#6 in North Carolina Division 6A on MaxPreps, 2025–26.#6 IN 6A". No "#4 … 6A" left on the page (the only other `#4` is the NC admit-rate table's rank column, L2081, and Yale's "National Rank #4", L2036). |
| CCHS-Y2 | RESOLVED | CCHS L1688-1689, L1710, L1762, L1764 | Headline "moved 158 places from 2024–25 to 2025–26"; ledger "#1 in North Carolina in 2025–26 — up from #186 in 2024–25"; tiles end ", 2025–26". 186 − 28 = 158 still holds. |
| compare-worklist: CCHS Arts "ninth-grade rung most schools do not staff" | RESOLVED | CCHS L1270 | "— a dedicated ninth-grade rung." |
| compare-worklist: CCHS College Support "Scholar ledger many school profiles show" | RESOLVED | CCHS L2199 | "no Scholar/Scholar with Distinction ledger can be shown for this school." |
| compare-worklist: CCHS Verdict "answers one few schools raise" | RESOLVED | CCHS L2274 | Sentence ends "a family actually asks." |
| compare-worklist (other Catholic edits in the diff): "publishes more than most", "Most schools publish less…", "few applicants anywhere", "unusually candid for a school profile" | RESOLVED | CCHS L2273, L2276, L2263, L2156 | All four cut as listed; no old text in the dump. |
| review pass 1 #7: CCHS Clubs "For a school of 1,330 … short list" | RESOLVED | CCHS L1030 | "That is five identity-and-culture groups, next to 16 education clubs." Five names listed; 16 = Education chip (L883). |
| review pass 2 #2: CCHS Arts ask "Twelve ensembles is a lot for 1,330 students" | RESOLVED | `artsPrograms/charlotte-catholic.ts` verdict ask | Now "How many students audition…"; no "1,330" in Arts. R8's Catholic students group lost its 1330 member accordingly. |
| compare-worklist: COV After School "free morning care, which few schools offer" | RESOLVED | COV L1823 | "…at no charge, school-wide" |
| compare-worklist: COV After School "the common 6:00 p.m. close" | RESOLVED | COV L1875 | "a 6:00 p.m. close" |
| compare-worklist: COV After School "most schools charge for morning care" | RESOLVED | COV L1877 | |
| compare-worklist: COV After School "matches the latest pickup most schools offer" | RESOLVED | COV L1879 | "Coverage to 6:00 p.m. for JK–8." — agrees with the Coverage Map (L1799-1817) and the cost rows (L1841, L1847, L1866). |
| compare-worklist: COV Arts "a rung few schools have" / "spine few schools have" | RESOLVED | COV L801, L922 | Both cut. |
| compare-worklist: COV College Support "a department few schools have" | RESOLVED | COV L1766-1767 | Now names "a Restoration & Sustainability department", matching Course Offerings (L134, L300). |
| compare-worklist: COV College Support "a transcript line few applicants carry" | RESOLVED | COV L1771 | |
| compare-worklist: COV College Support "disclosure peers rarely offer" | RESOLVED | COV L1787 | |

## Part 2: new findings

**0 findings.** Neither school produced a new value conflict, and round 9's edits introduced none.

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| (none) | | | | | | | |

Round 9's changes to these two schools were text-only (rank labels with seasons, comparison clauses cut). Each changed value was traced for restatements: the football rank appears only at L1711 (ledger and tag); the lacrosse ranks only at L1688-1689, L1710 and L1761-1764, all now dated alike; no prose card, teaser, Compare cell or `qual` restates either rank. The new Clubs sentence's "five" and "16" match the Culture and Education chips. No other Catholic or Covenant value moved in `metricValues.ts`, `financialAidReports.ts` (the Catholic parish-pricing paragraph kept $15,041 / $21,562 / $6,521 / ~30%), `courseOfferings.ts`, `clubCatalog.ts` or `clubClusters.ts`.

Not reported (outside value scope, noted for the parent): bare "which is rare" (COV L134, Restoration & Sustainability), "an unusually heavy counselor caseload" (COV L1782-1783) and "the independent-school association many private schools join" (CCHS L1773). None measures a value; the first two fall under round 9's "bare unusually/rare … out of scope" ruling, and the third is a membership description like the kept "one of only four parochial schools".

## Part 3: R8 triage

Against `scratchpad/rescan10/r8.txt` and `consistency9-data/r8.txt`.

- **Charlotte Catholic AP 22 / 2, seniors 336 / 56 / 67, clubs 61 / 13:** unchanged, all in settled.md. Not conflicts.
- **Charlotte Catholic students 9 / 10 / 11 / 12:** changed. The 1330 member (Arts verdict ask) is gone because review pass 2 cut that sentence; nothing was added. The remaining members are course-description grade numbers (`courseOfferings` departments[3]), already triaged. Not a conflict. **Settled candidate:** replace the table's Catholic students row "1330 / 9 / 10 / 11 / 12" with "9 / 10 / 11 / 12 — grade numbers in course descriptions".
- **Covenant camps 29 / 19, seniors 1 / 85, ensembles 1 / 9:** unchanged, settled.
- No group is new since round 9.

## Checked and consistent

- **Round-9 restatements** (above): football and lacrosse ranks, the Clubs culture sentence, Covenant's 6:00 p.m. / 7:30 a.m. coverage lines against the Coverage Map and cost table, Restoration & Sustainability against Course Offerings.
- **CCHS Clubs:** 61 = 16 + 12 + 7 + 5 + 13 + 8 (L883, L1028); "34 of the 61" with a purpose and "27 entries do not yet publish a purpose" (34 + 27 = 61); 61-club directory restated at L881, L1010-1012, L1119, L2262.
- **CCHS College Support:** six counselors (director + five) at L441, L536, L561, L2201-2227; 336 ÷ 6 ≈ 56 and 336 ÷ 5 ≈ 67 (settled); 1,330 ÷ 6 ≈ 222; 290 SAT / 322 ACT takers out of 336 seniors (L2129); "Two AP courses in junior year … Four in senior year" against the stated "most demanding" load (L2195, L2239-2241).
- **CCHS Course Offerings tile** 199 courses, 26 AP, 43 Honors, 18 Advanced (L25-29) unchanged since round 9's full recount.
- **Covenant College Support:** 38 + 27 + 33 = 98 designations against 179 AP students (L1680, L1712); one director for 85 seniors at L1723-1726, L1786, L1791 and the R8 rows.
- **Covenant After School:** JK/K three sessions to 6:00 at $744/mo and grades 1–8 two sessions at $496/mo (L1804-1847), $2,232 / $6,696 annual figures (L1871-1872).
- **Covenant Summer:** the summer add-ons' "TK–8" (L2042) are the camp's own age bands (L1913-1925), not the school-year JK label; previously verified, unchanged.
- Everything listed under round 9's "Checked and consistent" for these two schools: the underlying data did not change in this round except for the lines above, so those recounts still stand.

## Files touched

None. No live page was fetched; no source-material file was appended.

## Settled, skipped

- **S8:** Catholic's Power Four line naming Notre Dame and Larsen's "FBS Ind. … P4" row (Sports, College Pipeline; unchanged from round 9's L1657 / L1684).
- **S15:** Catholic's and Covenant's "What they didn't win" lines, not checked for omitted champions.
- **R8 table rows:** Catholic AP 22 / 2 (L2195), seniors 336 / 56 / 67 (L2201-2206, L2283), clubs 61 / 13 (L883, L1028); Covenant camps 29 / 19, seniors 1 / 85 (L1723-1726), ensembles 1 / 9 (L800-801). Catholic students: see Part 3 (changed by removal only).
- **Recorded decisions seen, not re-raised:** Catholic `summer-ages` "rising 2–9" (consistency5, CCHS-U3); parish hours "at least 5" with Faith's Ask carrying the 5-or-10 conflict (L796, plan faithlife); Covenant's 5th-grade Fort Caswell vs Kanuga on Ask only (plan cdfaithlife); CCHS-X1's coaching and rivalry lines (consistency8).
- S1–S7, S9–S14: no instance on these two pages.
