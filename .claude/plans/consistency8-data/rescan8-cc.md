# Re-scan #7 (plan consistency8): Charlotte Christian (2026-12-06, main 63f1ca31)

Page dump: `pages/charlotte-christian.txt` (3,247 lines). Line numbers are `L<n>` in that dump.

## Part 1: regression check of round 7

Rows checked: every Charlotte Christian row in `consistency7-data/rescan7-cc.md` (CC-W1 to CC-W5),
the cross-school row X3 (CC-W2 side), and the CC items in `consistency7.md` Implementation notes
(review pass 1 #1 and #7; the win-% bar changes, which removed the Estep-era bar and renamed the
James-era bar).

**Counts (8 rows): RESOLVED 8 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0 · UNCHANGED BY DECISION 0.**

| id | status | where | note |
|---|---|---|---|
| CC-W1 | RESOLVED | L1179, L1230, L1268, L1270, L1280; `artsPrograms/charlotte-christian.ts:149, :266, :354, :384` | Theatre: "No faculty are named on any of the four arts branch pages. The school’s employee directory lists a Director of Fine Arts and two Theatre Teachers, but no technical director." Music: "No music faculty are named on the music branch page. The school’s employee directory lists a Middle and Upper School Band Director, an Orchestra Director…". Verdict: "…and arts pages that name none of the faculty." Ask: "The four arts pages name no faculty. The employee directory lists two Theatre Teachers but no technical director…". "anywhere on the school’s pages", "entirely unpublished" and "only names findable date to 2016" are 0 hits. The directory link is in Show sources on Theatre, Music and Verdict. |
| CC-W1 review #1 | RESOLVED | L1179 | "a 2016 news post named [the two ACT team directors]… and no newer page says who directs them" (adults; attributed to the 2016 post). "only theatre staff names found anywhere" 0 hits. |
| CC-W2 / X3 | RESOLVED | `summer/charlotte-christian.ts` :116, :350, :389, :429, :468, :494, :742, :1069 | All eight read `'Mon-Fri · Mon-Thu in Week 3'`. R14 gates this shape now. |
| CC-W3 | RESOLVED | L2222–2223 | "Winterim gives every student a week of on-campus, local or travel experiences each year, at the turn of February and March." Agrees with Clubs L1074 and Global Exposure L521. "somewhere off campus" 0 hits. |
| CC-W3 review #7 | RESOLVED | L2226 | "Winterim (the transcript’s January Term credit)". |
| CC-W4 | RESOLVED | L755 | "Credential. The school awards the Seal of Biliteracy (7% of the Class of 2026). Is a global certificate offered?" Matches L1122 and L2229 (7%). Compare `travel-credential` stays null, as planned. |
| CC-W5 | RESOLVED | L239 | "Grades 7–8: Game Changers, Kingdom Council (grade 8), …". Agrees with Faith L863 ("eighth graders can serve on a Kingdom Council"). |
| Win-% bars (Implementation notes, 3 seasons, Estep bar removed) | RESOLVED, consistent | L1581–1584; `sportsPrograms/charlotte-christian.ts` bars | Baseball 76–21 (.784) = 22-8 + 26-6 + 28-7; Football 22–14 (.611) = 8-4 + 7-4 + 7-6; Softball 34–23 (.596) = 9-8 + 16-6 + 9-9; Boys Basketball 29–57 (.337) = 5-23 + 7-20 + 17-14. Each recomputed. Each 2025–26 / 2024–25 cell matches the matrix (28–7, 7–6, 16–6) and the boys basketball note "after a 10-win improvement" (7 → 17). The old 28–7 '25–26 / 25–15 / 24–34 / "James era" bar values are 0 hits. Estep's 138–42 now appears only on the coaching card (L1647, L1671, L1682), where it is his 2007–2022 tenure. |

## Part 2: new findings

**0 new findings.**

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — | — |

Considered and not reported:
- **Arts "no faculty named" vs Faith › Who Leads.** Faith names an "Upper School Broadcasting and Film Teacher" and a "Fine Arts & Worship Coordinator" (L953–954). Studio to Gallery says "No visual art or digital arts faculty are named on either branch page" (L1268) and the Verdict says "arts pages that name none of the faculty". Both are now scoped to the arts branch pages, so they no longer contradict the Faith card. Studio to Gallery, unlike Theatre and Music, does not mention the directory. That is an omission, not a value conflict.
- **"Director of Fine Arts" (directory, L1179) vs "Fine Arts & Worship Coordinator" (Faith, L954).** These are two different titles. Nothing on the page says they are one person, so there is no value conflict.
- **Cup best finish vs peak score.** "Best finish: 5th in NCISAA 4A, 2023–24" (L1331) sits beside "377.5 peak score (2024–25)". These are different measures: best place (362.5 points, Compare `cup-best` qual) against highest points. `check:cup` guards both.
- **"99% attend a four-year college" vs "about five of 94 elsewhere" (L2248).** This is already framed as an ask-the-school question that sets the two figures side by side.

## Part 3: R8 triage

- **teams 50 / 44**: settled row, skipped.
- Round 7's AP 22 / 21 and the "students" (Winterim group sizes) groups no longer appear for this school in today's `r8.txt`. No new groups for Charlotte Christian.

## Checked and consistent

- **Round 7's changed text, restated elsewhere:** the Winterim scope (College Support L2223, L2226; Course Offerings L2169; Global Exposure L507, L521, L749; Clubs L1074, L1092); the Seal of Biliteracy 7% (L755, L1122, L2229); Kingdom Council grade 8 (L239, L863); the directory titles (Theatre, Music, Verdict and ask).
- **Sports, after the bar change:** the bar arithmetic and percentages; the matrix cells against the bars; the didNotWin line (softball to Covenant Day in 2025–26, while the softball bar counts 9–9 that year); the football detail "three years running, 2023–25"; the coaching card's 138–42 (2007–2022).
- **Cup card:** best finish 5th 2023–24 (Compare `cup-best` "5th" / "2023–24" / 362.5); finish 8th of 17 with 347.5 (Compare `cup-finish`); −345 gap.
- **College Support:** `collegesTotal` "249 institutions · **bold** = …" renders as a bold word; 21 signees ≈ 22% of 94 (Class of 2025); ~55:1 = 110 ÷ 2.
- **Compare cells for this school:** none changed since round 7 (the `metricValues.ts` diff touches only Charlotte Catholic and Providence Day).
- Everything round 7 listed as consistent (Faith rows, Top 6 NC card, commit rows, Global Exposure counts, Summer, After School, Financial Aid, Course Offerings, Clubs). Their source data has not changed since 7c1350bb, apart from the edits above.

## Files touched

None. No live page was fetched: every check this round was an internal recount, or it was settled by the round-7 records.

## Settled, skipped

- **S5** (Knights Nations Club not counted): L1054 "38 named organizations counted here, JK–12 (23 Upper + 7 Middle + 8 Lower)" with the scope line, and L1057 "two global-awareness student groups". The values are unchanged.
- **S8** (Notre Dame counts as P4): L1620, two Notre Dame rows at P4.
- **R8 row** Charlotte Christian teams 50 / 44: L1296, L1329 ("the chips below list the 44 it names").
- S1–S4, S6, S7, S9–S14: no instance on this page.
