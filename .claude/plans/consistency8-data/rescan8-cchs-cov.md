# Re-scan #7 (plan consistency8): Charlotte Catholic · Covenant Day (2026-12-06, main 63f1ca31)

Pages are `scratchpad/c8/pages/<slug>.txt`, quoted as `L<n>`. charlottecatholic.org was read in Claude in Chrome (rendered `textContent`); maxpreps.com by curl (HTTP 200).

## Part 1: regression check of round 7

Rows: every Catholic and Covenant row in `consistency7-data/rescan7-cchs-cov.md` (CCHS-W1, W2, W3, COV-W1; the cumulative group was re-confirmed there), against `consistency7.md` Decisions and Implementation notes. Also the round-7 bar changes at both schools.

**Counts: 4 rows. RESOLVED 4 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0 · UNCHANGED BY DECISION 0.**

| id | status | where (page line or file:line) | note |
|---|---|---|---|
| CCHS-W1 | RESOLVED | CCHS L881-883, L1010-1012, L1028-1034, L1057, L1119, L1129-1136, L2262; Compare `us-organizations` '61' + qual | Catalog recounted: 61 rows, Education 16 · Service 12 · Community 7 · Culture 5 · Sports 13 · General 8; 27 "no description yet" (34 + 27 = 61). The Service tile names 12 clubs, the same 12 as the catalog. Sports tile names 13. Faith's nine faith clubs are all in the catalog. Live directory (Chrome, today): 61 entries; rooms 57 filled + 3 blank + 1 "TBD", so "all but four list a meeting room" holds. Clubs-matrix overrides name 2026–27 clubs. No "76" left. |
| CCHS-W2 | RESOLVED | CCHS L1585-1586, L1630, L1635; `sportsPrograms/charlotte-catholic.ts:154, 210-219` | Plan default applied: "four in winter and spring 2026, then fall titles in girls golf and boys soccer." Both 2026 cells STATE. 79 kept as the school's figure (L1340, L2265, L2279). |
| CCHS-W3 | RESOLVED | CCHS L1191, L1311 | "has taught at CCHS for twelve years, as his faculty page puts it" (the recorded "has taught" wording); "(theatre; twelve years at CCHS, per the faculty page)". |
| COV-W1 | RESOLVED | COV L689 (the Ask list); `faithLife/covenant-day.ts:312` | The interview ask is gone. The verify note now says the two pages agree. |
| Round-7 bars (not a numbered row) | RESOLVED | CCHS L1643-1645; COV L1204-1205 | Recomputed: CCHS lacrosse 22-1 + 16-8 + 21-3 = 59–12 (.831); baseball 68–21–1 (.761, tie half); football 9-4 + 9-3 + 7-5 = 25–12 (.676). Covenant softball 12-12 + 18-7-1 + 23-6 = 53–25–1 (.677); baseball 14-13 + 18-7 + 12-14 = 44–34 (.564). Covenant's season detail (L1207 "10–1 in conference", L1209 "12–14 (5–5 in conference)") agrees with the bars and the matrix. |
| Translators' lead: Robotics room 512 vs Recruiting Society 517 | Not a finding | CCHS L905, L965, L1130 | Live directory (Chrome, today), verbatim: "Robotics Club Staff Advisor: Mr. Tucker Room: 512" and "Collegiate Athletics Recruiting Society Staff Advisor: Mr. Tucker Room: 517". Two clubs, two rooms, both as the school prints them. 517 was Robotics' room in the 2025–26 directory; the 2026–27 one moved it. The app matches the source. |

## Part 2: new findings

**1 finding: CCHS 1 · Covenant 0. A 1.** Not UX-GATE, not CHROME.

| id | school | section(s) | value A (where: file:line, page L) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CCHS-X1 | Charlotte Catholic | Sports › Winning Record: season detail (and the Football matrix note) | "Football 2025: 7–5 overall and 3–3 in the Southern Carolina 6A/7A conference, with 235 points scored against 198 allowed across a twelve-game season, then a 27–0 shutout of A.C. Reynolds in the opening playoff round." (`sportsPrograms/charlotte-catholic.ts` ~L242 `seasonDetail[0].text`, L1647). This places the playoff win after a 12-game, 7–5 season, which makes 13 games and an 8–5 record. Matrix note (`:195`, page ~L1612): "The 2025 season finished 7–5 (3–3 conference) with a 27–0 opening-round playoff win over A.C. Reynolds." | The Football bar (L1645) counts 2025–26 as 7–5, and the source's 7–5 is the full 12-game season: 10 regular-season games (6–4), plus the 27–0 playoff win and a 27–19 second-round loss at Watauga. The card never mentions that loss. | A (our wording; the source is clear) | https://www.maxpreps.com/nc/charlotte/charlotte-catholic-cougars/football/25-26/schedule/ (curl, today): "2025-26 Overall 7-5", "Conference 3-3 (3rd)"; "11/14 … vs A.C. Reynolds** W 27-0", "11/21 … @ Watauga** L 27-19". Points over all 12 games: 235 scored, 198 allowed, playoffs included. | `seasonDetail[0].text` → "7–5 overall and 3–3 in the Southern Carolina 6A/7A conference across twelve games, playoffs included: a 27–0 opening-round win over A.C. Reynolds, then a 27–19 second-round loss at Watauga. The team scored 235 points and allowed 198." Matrix note → "…The 2025 season finished 7–5 (3–3 conference), including a 27–0 opening-round playoff win over A.C. Reynolds and a second-round loss at Watauga." Data text only; the 7–5 cell and the bar don't change. This is pre-existing text (`check:consistency` has no rule on season-detail game counts), and the round-7 three-season bar made it visible. |

## Part 3: R8 triage

Against `scratchpad/c8/r8.txt` and `consistency7-data/r8.txt`.

- Charlotte Catholic "clubs: 61 vs 13": settled (the row updated in plan consistency7). Not a conflict.
- Charlotte Catholic AP 22 / 2, seniors 336 / 56 / 67, students 1330 / 9 / 10 / 11 / 12: unchanged, settled.
- Covenant camps 29 / 19, seniors 1 / 85, ensembles 1 / 9: unchanged, settled.
- **Gone since round 7:** Catholic "institutions 199 vs 54" and Covenant "institutions 225 vs 35". Both were triaged as not a conflict in round 7 (athletes vs colleges), and R8 no longer reports them.
- No group is new since round 7. R8 did not see CCHS-X1.

## Checked and consistent

- **Clubs (Catholic), the full rebuild:** the catalog's category counts, the six-category line, "Culture … 5 of 61" with five named, the Sports tile's 13, the Service tile's 12 against the catalog, 34 described + 27 not = 61, "all but four" rooms (live), the nine Faith clubs (Rosary, Daughters of Mary, Sons of St. Joseph, Apologetics, Beacon of Truth, Voices for Life, FCA, Roamin' Catholic, Soul Servants) all in the catalog, Mock Trial and Moot Court (Mr. DePalma, 513, live), Theatre Club advisor Mr. Riter against Arts, the "61-club directory" in Honor Societies and Applicant's Edge, Compare `us-organizations` and its qual, and the clubs-matrix overrides.
- **Sports (both):** the Winning Record headline against the matrix cells. Bars recomputed (Part 1). The Covenant funnel (35 / 10 / 1) and D1 sport bars (sum 10). Covenant's 18 sports / 43 chips / 175+. The CCHS 54 / 39 / 15 funnel and D1 bars (sum 39). The Cup Compare cells against the card.
- **Covenant:** the Mills tenure ("since 2003", "22 seasons through 2024") in Sports and College Support. The 85-senior caseload, Compare `counselor-caseload` 85:1, and the "bold" acceptance-list key against its headline and Verdict. Tuition runs.
- **Compare:** every Catholic and Covenant cell and qual (courses, AP, buckets, NC admit rates, tuition, arts, clubs, summer, commits, Cup, the eleven faith rows), against the pages, with no conflict outside the settled rows.

## Files touched

Appended `### Re-verification 2026-12-06 (plan consistency8, self-scan)` under the existing `## Method` in:

- `source-material/sports/charlotte-catholic/Charlotte Catholic - Sports - Program Championships and College Commitments.md` (CCHS-X1: the MaxPreps 2025–26 schedule)
- `source-material/student-clubs/charlotte-catholic/Charlotte Catholic - Student Clubs - Club Catalog and Overview.md` (the Robotics / Recruiting Society rooms, the room count)

No student name was written. MaxPreps lists opponents only, and the directory names staff advisors.

## Settled, skipped

- **S8:** Catholic's Power Four funnel line "ACC · Big Ten · Big 12 · SEC, plus Notre Dame" (L1641 area, the funnel). Covenant has no Notre Dame row.
- **R8 table rows:** Catholic AP 22 / 2, seniors 336 / 56 / 67, students 1330 / 9–12, clubs 61 / 13. Covenant camps 29 / 19, seniors 1 / 85, ensembles 1 / 9.
- S1–S7, S9–S14: no instance on these two pages.
