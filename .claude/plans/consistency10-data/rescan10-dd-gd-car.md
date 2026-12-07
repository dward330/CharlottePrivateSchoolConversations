# Consistency re-scan (round 10, plan consistency10): Davidson Day · Gaston Day · Carmel Christian

Scanned `main` at 00d3c4c6 on 2026-12-07. `L<n>` is a line of `pages/<slug>.txt` in this scratchpad.
Data paths are under `src/data/`. No non-athlete student is named here.

How this was checked: every round-9 row for these schools was traced to today's dump and data. That
means `consistency9-data/findings.md` and `rescan9-dd-gd-car.md`, the 20 DD / GD / Carmel rows of
`compare-worklist.md`, and the review-pass fixes in `consistency9.md` Implementation notes. Since
a021aaa7, these schools' data changed only through the DD-Y1 / DD-Y2 fixes and the step-9 comparison
cuts. `git diff a021aaa7 00d3c4c6` shows text-only edits, with no value, Compare cell or qual
changed for these three schools. Each cut sentence was read in context for a dangling figure. I then
re-ran sections 1–10 on the three dumps, concentrating on the areas the cuts touched (DD Arts,
Clubs, Sports, College Support; GD Arts, Sports, College Support, After School; Carmel Arts,
College Support).

## Part 1: regression check of round 9

**Counts: 32 rows. RESOLVED 29 · UNCHANGED BY DECISION 3 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0.**

| id | status | where | note |
|---|---|---|---|
| DD-Y1 | RESOLVED | DD L1350 | "The school’s page counts 37 team titles across 13 programs — girls soccer leads with six…". "through 2025–26" is absent from the page and from Compare |
| DD-Y2 | RESOLVED | DD L590 | "the Acclaim Scholars program (merit and financial need)". This matches the plan step-6 wording, which dropped "Class of 2030". The Financial Aid §04 "require need" no longer reads against it |
| CW carmel ×3 (Arts verdict "leaner … than many schools in the region"; College Support "more process detail than several larger peers"; "unusually complete for a school this size") | RESOLVED | Carmel L792-793, L1590, L1587 | The new forms are present and the old forms are absent |
| CW davidson-day ×10 (Arts ×4, College Support ×4, Sports ×2) | RESOLVED | DD L660, L678, L681, L713, L716, L1330, L1364, L1854, L1927, L1933-1934, L1949 | All new forms are present. No "school this size", "than at most schools", "many peer schools" or "565 students" is left |
| CW gaston-day ×7 (After School ×1, Arts ×1, College Support ×5) | RESOLVED | GD L341-342, L1315, L1398-1399, L1413-1417 | All new forms are present. The fin-aid row "few schools publish one at all" is also gone |
| Review pass 1 #1 (DD Arts "For a school this small … better than its enrollment would predict") | RESOLVED | DD L660 | Now "The Blumey record is real." |
| Review pass 1 #2 (GD Arts "a substantial house for a school of 510 students") | RESOLVED | GD L277 | — |
| Review pass 1 #3 (GD Arts "where a larger school would publish counts") | RESOLVED | GD L316 | — |
| Review pass 1 #4 (GD Sports subhead "title rate … 510 enrollment") | RESOLVED | GD sports subhead | "An NCISAA 2A program that has won 15 team state championships since 2021." |
| Review pass 1 #6 (DD Clubs "first high school ever", headline + detail) | RESOLVED | DD L566-567, L576 | — |
| Review pass 2 #1 (DD stat label "students · a national first") | RESOLVED | DD L573-574 | The label now reads "students" |
| Review pass 2 #3 (DD Clubs unattributed SHPO "first high schoolers") | RESOLVED | DD L585 | The Global Exposure mentions (L309, L360, L370) keep "per the school", which is attributed |
| GD-U5 / S11 | UNCHANGED BY DECISION | GD College Support verdict ask | Settled as S11; the ask is still in place |
| LAT-U14 (GD Nike rows) | UNCHANGED BY DECISION | GD Summer catalog | The approval covered Latin only |
| GD English review item 1 | UNCHANGED BY DECISION | GD L287 | The user kept "Nominated for Best Direction." |

(Each comparison row is counted individually: 2 Y rows + 20 comparison rows (3 + 10 + 7) + 7
review fixes = 29 resolved, plus 3 by decision. Kept-table rows for these
schools stay as kept: GD L1809 "like-for-like figure against other schools" and DD L660 "far
fewer peers competing for a role".)

## Part 2: new findings

**1 finding: A 1.**

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| GD-Z1 | Gaston Day | The Arts › Studio to Gallery (headline vs the media list beneath) | "A four-step Upper School sequence ending at Visual Art IV Honors, taught across five media including ceramics and printmaking." (`artsPrograms/gaston-day.ts` ~L239; GD L318-319) | The list beneath has four media plus a practice: "Drawing / Painting / Ceramics / Printmaking / Portfolio development — Named explicitly in the Upper School visual-arts description" (`~L243-248`; GD L321-326). The card's own body treats portfolio separately: "Portfolio development is named as part of the teaching." (L319) | A (our count) | https://www.gastonday.org/arts/ (curl, HTTP 200, 2026-12-07): "Upper school students who choose to continue with art are trained in drawing, painting, ceramics, printmaking, and portfolio development." That is four media and portfolio development. The source record (`Gaston Day School - The Arts - Program Facilities and Recognition 2026.md` L55) transcribes the same | Headline: "…taught across four media (drawing, painting, ceramics and printmaking), plus portfolio development." Or keep "five" and drop "media": "…taught across five strands, including ceramics and printmaking." Text only (extracted prose, so Phase 2 applies). The list rows are unchanged. No other card or Compare cell restates the count. Not seen at DD or Carmel |

No other value conflict was found. The step-9 cuts left no dangling figure. Every sentence that lost
a comparison clause still agrees with the tiles and lists around it.

## Part 3: R8 triage

Compared with `consistency9-data/r8.txt`. Carmel has no groups. Two groups changed, and both changes
are removals caused by the step-9 cuts. No group is new.

- **DD students: was 565 / 13 / 10 / 18 / 500 / 4 / 1, now 13 / 10 / 18 / 500 / 4 / 1.** The 565
  left with the cut Sports honors subhead ("a school of about 565 students"). The remaining members
  are the ones already triaged. Not a conflict. Propose updating the `settled.md` row to the new
  values.
- **GD students: was 11 / 510, now gone.** The 510 left with the cut Arts venue note. "11" alone is
  no longer a group. Propose retiring the `settled.md` row.
- All other DD and GD groups exactly match their `settled.md` rows (listed under Settled, skipped).

## Checked and consistent

- **Davidson Day.**
  - Course Offerings: MS "10 named math courses plus Study Skills" against 10 math rows, Study
    Skills and one access row (12 entries). US 86 catalogued / 87 entries / 26 AP / 9 departments,
    matching Compare `us-courses` 86, `advanced-courses` 26 AP and departments 9.
  - Clubs: ≥3 against the 4 school-named groups (3 Upper School plus the Student Belonging Council).
    13 DCI students in tile and prose. Seven named partners. NHS 28 in the Clubs tile and in the
    Academic row.
  - Arts: 2 credit-bearing ensembles (Contemporary + Theatre Performance) against "one performing
    music ensemble". The Blumey ledger (2023: four nominations, three whole-program; five finalists
    in each of 2024–26) against the headline, the verdict and Compare "5 Blumey finalists (2026)".
  - Learning Support: "Eighteen named staff" = 13 + 1 + 2 + 1 + 1.
  - College Support: ~25:1 tile; 184 ÷ 2 = 92; 50 seniors ÷ 2 = 25. Compare qual "second-lightest
    … after Gaston Day" checked against the row: GD ~18, DD ~25, Cannon ~26, CCD ~27.
- **Gaston Day.**
  - Arts: 3 US ensembles (Vocal Performance, Band, Concert Choir) in the ladder, the music card and
    the verdict. Four MS elective tracks. Seven art schools named and listed. Blumey ledger: three
    years, five finalists each, three nominations (2024: 2, 2025: 1, 2026: 0). The venue's 550 seats
    against 510 enrollment.
  - College Support: merit table and tile ($3.76M / 21 in 2025; 2024 $3.87M / 20; 2023 $2.75M / 25;
    2022 $2.6M / 23) and the per-awardee sentence. AP 3+ series 72 → 76 → 86 → 89 → 95 against the
    headline. 10 AP tile against the course teaser. ~18:1 from 35 ÷ 2, on the page and in Compare.
    NC pooled 150 / 241.
- **Carmel Christian.**
  - Clubs: 5 of 5 filter chips (3 honor + 1 government + 1 service). "Four documented societies" = 3
    HS + NJHS. The 20-hour service requirement appears in Clubs and Faith.
  - Arts: "1 AP + 3 Honors" against the course path and ask. Three named ensembles. 2026 Footloose
    "six categories" = Best Actress win + five others. Ledger counts for 2023–25 against the verdict.
  - College Support: AP 14 courses / 21 sections / 12 teachers, 80% / 73% / 19%, the same in the
    tiles, prose and verdict. "Senior class size not published" checked against the page: no class
    size appears anywhere.
  - After School: "sibling discount not published" (Extended Day) against Financial Aid's
    third-child tuition discount. Different scope, so no conflict.
- **All three.** No Compare cell or qual for these schools changed since round 9. The round-9 full
  check of every cell still holds.

## Files touched

- `source-material/the-arts/gaston-day/Gaston Day School - The Arts - Program Facilities and Recognition 2026.md`:
  appended `### Re-verification 2026-12-07 (plan consistency10, self-scan)` under its existing
  `## Method` (GD-Z1 evidence: the live arts-page sentence, verbatim).

## Settled, skipped

- **S3** (GD camp care period; Compare `summer-care-span` qual $25/week, $35/week): unchanged.
- **S6** (Carmel after-care cell '$245/mo', qual with grade 1–8 basis): unchanged.
- **S10** (GD iGEM, ≥9): unchanged.
- **S11** (GD undated college list; 231, 2 / 8, 6 / 17, ask in place): unchanged (GD L860, L886, L870-873).
- **S15** ("What they didn't win" selection): seen on the three sports cards, not assessed.
- **S1 / S8**: no school here at 75 / 75 and no Notre Dame row.
- **R8 rows**: DD teams 35/33; DD institutions 2/70/278; GD teams 19/7/5/20; GD camps 1/27; GD
  seniors 1/35/18; GD institutions 2/231; GD ensembles 2/3. All match exactly. (DD students and GD
  students changed; see Part 3.)
- S2, S4, S5, S7, S9, S12, S13, S14: no instance.
