# Consistency re-scan (round 10): Hickory Grove, Trinity Episcopal, Charlotte Prep

Scanned `main` at 00d3c4c6 on 2026-12-07. `L<n>` is a line of `rescan10/pages/<slug>.txt` (HG = hickory-grove-christian, TRI = trinity-episcopal, PREP = charlotte-prep). Data paths are under `src/data/` unless shown otherwise. No student is named in this file.

How this was checked:

- Round 9 changed two data files for these schools (`collegeSupportPrograms/hickory-grove-christian.ts`: HG-Y1 and the "for a school this size" cut; `sportsPrograms/trinity-episcopal.ts`: the GCMSAA cut). A diff of the round-9 pre-fix dumps (`scratchpad/pages/`) against today's dumps shows exactly two changed lines across all three pages (HG L1722, TRI L597). Prep's page is byte-identical.
- All three dumps were read again end to end (HG 2,003 lines, TRI 1,481, PREP 992). Every headline, tile, filter-chip count, "N published · N not stated" count, price table and date was recounted. Weekdays of every dated event were recomputed.
- Structured data was recounted under Node: Trinity's 83 camps (by week, by price band, median, distinct names), Prep's four `classTallies` (sum = `listed` for 2023–2026), and every Compare cell (value, sub, qual) for the three schools from `metricValues.ts`.
- One live fetch: Trinity's 2026–27 School Profile PDF (TRI-Z1).

## Part 1: regression check

**Counts: 51 rows. RESOLVED 47, UNCHANGED BY DECISION 4 (three kept Prep quotes + LAT-U14), PARTIAL 0, REGRESSED 0, NOT RESOLVED 0.**

Round-9 rows for these schools:

| id | status | where | note |
|---|---|---|---|
| HG-Y1 | RESOLVED | HG L1728; `collegeSupportPrograms/hickory-grove-christian.ts`:651 | "Where did the Classes of 2023, 2025 and 2026 actually enroll…". Agrees with L1368-1369 ("Classes of 2023, 2025 and 2026"; "No Class of 2024 list was published"), L1371, L1725 and all six Compare subs/quals "(2023 + 2025–2026)". No "2024, 2025 and 2026" left on the page |
| Comparison, HG (compare-worklist L116) | RESOLVED | HG L1722 | "That is a program with real depth." No restatement of the cut clause elsewhere |
| Comparison, TRI (compare-worklist L132) | RESOLVED | TRI L597, L605 | "…(QCAA), not the GCMSAA." Tile caption "Queen City Athletic Association · not the GCMSAA" matches the new text; "larger Charlotte independents" gone |
| Kept quote, PREP (compare-worklist L138) | UNCHANGED BY DECISION | PREP L339-340 | "one of the few schools that allow 5th Graders…" in quote marks |
| Kept quote, PREP (L139) | UNCHANGED BY DECISION | PREP L803 | "at or below the median of peer schools" in quote marks |
| Kept quote, PREP (L140) | UNCHANGED BY DECISION | PREP L165 | "a full year ahead of learning at most other schools" in quote marks |

Earlier rows carried in rescan9-hg-k8.md Part 1 (TRI-X1, the three Trinity comparisons and the 44 older rows). None of their data changed in round 9, the page lines behind them are unchanged, and key strings were re-found (e.g. HG L1782 Study Hall ask, TRI L593 general-music ask, TRI L1420 activity-fee sentence, TRI L677 "41 of its 99 entries (95 distinct schools)", PREP L705 Kidokinetics days, HG "Summer 2023 catalog" in all three summer quals):

| id(s) | status | note |
|---|---|---|
| TRI-X1; TRI comparisons ×3 (round 8) | RESOLVED | TRI L1420; no "peers" / "few schools" text outside quotes |
| HG-W1, TRI-W1, TRI-W2, PREP-V1, X1 (HG), LAT-U13 (HG), HG-T1…T9, HG-15…19, HG-R1, HG-S1, HG-U1, COV-U1 (HG), TRI-21, TRI-22, TRI-R1 (recorded deviation), TRI-S1, TRI-S2, TRI-T1…T4, TRI-U1, X4 (Trinity, recorded deviation), PREP-20, PREP-23, PREP-T1…T4, PREP-U1, PREP-U2, X4 (Prep) | RESOLVED (43 rows) | Same lines as rescan9 Part 1 |
| LAT-U14 (Prep) | UNCHANGED BY DECISION | PREP L729 Nike Soccer "Ages 6–13" under Grades |

## Part 2: new findings

| id | school | section(s) | value A (where) | value B (where) | category | evidence (today) | proposed change |
|---|---|---|---|---|---|---|---|
| TRI-Z1 | Trinity Episcopal (names a Hickory Grove page) | High School Placement › Where They Land (Charlotte-area independent schools) vs Hickory Grove's own page | "Hickory Grove Christian Academy ↗Charlotte Private K-12 Niche Rank #11" (TRI L666; `highSchoolPlacementPrograms/trinity-episcopal.ts`:142, canonical key `highSchools.ts`:162 and `source-material/high-school-placement/_shared/High School Destinations.md`:73) — it links to the HG dossier | That dossier's title: "Hickory Grove Christian School" (HG L9; the school's own name, "HGCS" throughout). The shared destinations record's own Niche check (`High School Destinations.md`:266) reads the Niche card as "Hickory Grove Christian School" | A (low; a name stored as canonical when it is Trinity's wording) | Trinity's 2026–27 School Profile PDF (https://resources.finalsite.net/images/v1790266877/tescharlotteorg/jraele9yxiqjc8nohifm/26-27SchoolProfile.pdf, fetched today, `pdftotext`) still prints "Hickory Grove Christian Academy *". So the page faithfully copies Trinity's wording but presents it as the school's name, unlike the page's other misspellings, which use the canonical name plus a "published as" note (TRI L668: Lake Norman High School "published as 'Lake Normal High School'") | Data only. Rename the canonical entry to "Hickory Grove Christian School" in `highSchools.ts`:162 and `High School Destinations.md`:73 (the one store for high-school names; only Trinity's list uses this key; grep finds no other consumer in `src/data` or `scripts/`, and the generated `src/content/high-school-placement/trinity-episcopal.json` only transcribes Trinity's list, so it keeps Trinity's wording). Change the Trinity row at `trinity-episcopal.ts`:142 to that name and add to the Charlotte-area group's `notes` map: `'Hickory Grove Christian School': 'published as “Hickory Grove Christian Academy”'`, the existing mechanism. Re-run `check:cardlink`/`check:schema` as the plan requires; the name field may need its overlay re-spliced in Phase 2 if the extractor keeps it |

No other new value conflict was found.

## Part 3: R8 triage

- `r8.txt` blocks for these three schools are byte-identical to `consistency9-data/r8.txt`. No new or changed member.
- Charlotte Prep teams 10 / 4 / 2 / 3 / 11 / 9: settled, unchanged.
- Hickory Grove teams 30 / 28 / 27 and seniors 1 / 34: settled, unchanged.
- Trinity teams 4 / 2 / 10, camps 21 / 38 / 8 / 13 / 3 / 83 and students 5 / 419: settled, unchanged. (The settled row lists teams as "4 / 2 / 4 / 10"; `r8.txt` prints the two 4s as one value. Same numbers.)

## Checked and consistent

- **Trinity:** Course Offerings 13 LS rows (4 core + 6 enrichments + 3 whole-school) and 32 MS rows (8 math, five 8th-grade; 13 enrichments), matching the "6 … and 13" profile line. Faith: 3 chaplains = the three named; 10 distinct service partners; 5·1, 3·2, 1·2 counts; Wednesday MS chapel and Friday K–8 chapel agree with Courses and Clubs; Oct 30, 2026 (Fri) bishop coffee after the All Saints' Eucharist; Maundy Thursday Mar 25, 2027 is correct. Clubs 17 = 5 + 5 + 3 + 1 + 1 + 2; affinity "Middle School · 4 groups". Arts: six YAM students; 90% sport figure matches the Sports tile. Sports: 7 sports, 10 teams, 4 Fall 2026 titles. HSP 16 + 45 + 30 + 4 = 95, 10 dossier links, 30 boarding names recounted. Admissions: Dec 1, 2026 Tue; Feb 26, Mar 5, Apr 9, 2027 Fridays; K "six weeks earlier" = Feb 26 → Apr 9; aid dates agree with FA. After School: every per-day rate agrees across the facts list, Verdict, FA Section 02 and Compare ($380/mo, ≈$3,420/yr = 9 × $380). Summer: 83 rows = 13 + 13 + 11 + 1 + 16 + 14 + 15; bands 21 / 38 / 8 / 13 / 3 by price; median $265; July 6–10 the busiest week (16); Master Chess the only K–8 camp; 71 distinct names (Compare qual); $820 = 3 × $265 + $25, ≈$55/day; care $85 / $90 / $175. FA $26,670 / $28,690, 31%, $2,139,114 ($2.14M), activity-fee table and sentence.
- **Hickory Grove:** Course Offerings 112 / 12 departments and 41 MS rows across 9 departments recounted (3+3+3+4+3+7+9+4+5). LS: 9 staff; 9·3, 0·3, 3·0, 2·2, 0·1; 7 asks. Faith: 4·2 and 3·1; 12 asks; 10 chapels; Lions Connect at 9:00 sits between the 8:00 and 9:30 chapels. Clubs ≥4 = the four high-school groups. Arts: 3 HS ensembles; 5 + 5 Blumey finalists; MS courses match the ladder. Sports: Cup tiles (0/6, 237.5, −340, 62.5) and every "lead over next-placed" cell recomputed; 12 titles = 7 + 3 + 1 + 1; funnel 7 / 4 / 0 and "six of the seven" baseball. College Support: 267/370 = 72.2%; table rates; ≈34:1 = 67 ÷ 2, 287 ÷ 2 ≈ 144. After School ≈$260/mo. Summer 15 camps / 17 sessions / 6 weeks (the one Tue–Fri week is labeled on its row). FA bands and Compare runs. Nov 10, 2026 open house is a Tuesday.
- **Charlotte Prep:** Courses 11 / 13 / 13 (four named LS programs; 5 + 4 + 4 MS). Clubs 7. Arts six recurring productions = the six season rows. HSP 13 + 26 + 17 + 10 = 66 with 10 dossier links; class tallies 39 / 27 / 29 / 20 sum to `listed`. After School $4,500 ÷ 180 = $25; drop-in $50 = 2.5 h × $20. Summer 16 rows, 7 weeks, one specialty and one sports camp each week; four-day prices 80% of full; $1,575, $105/day. FA every "+15% (2 yrs)", the rise table and the 11-year +53 / +62 / +65%. Oct 21 (Wed), Nov 12 (Thu), May 29 (Fri), June 19 (Fri) weekdays correct. Compare cells agree.
- **Noted, not reported (wording, both forms are the school's):** HG's MS course is "Students on Mission" in Course Offerings (HG L456) and "Student on Mission" in Faith and Clubs (L658, L758, L847). The school's catalog grid and its course page use the two forms; both records note it.
- **Outside value scope, for the parent (house rule on comparisons):** TRI L525 "Odyssey of the Mind is a national creative problem-solving competition at other schools." reads oddly but does not measure Trinity against them. TRI L739 "Coverage runs to 6:00 p.m., a late close, … rather than a split Lower/Middle arrangement" carries an implied reference group ("a late close"); borderline under the consistency9 definition. HG Compare `hbcu` qual "a notably deep HBCU pipeline" has no reference group and stays under that definition.

## Files touched

- `source-material/high-school-placement/trinity-episcopal/Trinity Episcopal School - High School Placement - Where They Land.md`: the file had no `## Method`, so one was added at the end with `### Re-verification 2026-12-07 (plan consistency10, self-scan)` (TRI-Z1: the profile URL and the verbatim "Hickory Grove Christian Academy *").

## Settled, skipped

- R8 rows: Charlotte Prep teams (PREP L341-361); Hickory Grove teams (HG L976-1004) and seniors (HG L1366, L1680); Trinity teams (TRI L598-619), camps (TRI L1353-1366; Compare 83) and students 5 / 419 (TRI L578, L1459).
- S1 (Top-75 cap): not triggered. HG shows 27 / 75 and 9 / 75 (L1354-1358).
- S15 ("What they didn't win" is a selection): HG L1292 names one loss (the 2024 3A baseball final); not reviewed for completeness.
- No other settled.md entry concerns these schools.
