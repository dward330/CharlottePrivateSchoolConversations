# Consistency re-scan (round 8): Hickory Grove, Trinity Episcopal, Charlotte Prep

Scanned `main` at 63f1ca31 on 2026-12-06. `L<n>` is a line of `pages/<slug>.txt` (HG = hickory-grove-christian, TRI = trinity-episcopal, PREP = charlotte-prep). Data paths are under `src/data/` unless shown otherwise. No student is named in this file.

How this was checked:

- Every round-7 row for these three schools (rescan7-hg-k8.md Parts 1 and 2, and findings.md) was traced to the page dump and, for the three round-7 fixes, to the data file.
- The diff 7c1350bb..63f1ca31 was read for every data file of these schools: `admissionsPrograms/hickory-grove-christian.ts` (HG-W1), `afterSchoolPrograms/trinity-episcopal.ts` (TRI-W1), `clubsPrograms/{trinity-episcopal,charlotte-prep}.ts` + `ClubsProgram.tsx` (TRI-W2). `metricValues.ts` and `courseOfferings.ts` changed only for Charlotte Catholic, Country Day and Carmel, not for these three.
- All three page dumps were read end to end (HG 2,003 lines, TRI 1,481, PREP 992), and every headline, tile, filter-chip and "N published · N not stated" count was recounted against its list. Trinity's summer catalog was recounted from the data module under Node (83 rows, 71 names, band counts, median, price extremes, week counts).
- No live fetch was needed: every candidate was settled by an internal recount or a committed source record.

## Part 1: regression check

**Counts: 45 rows. RESOLVED 44, UNCHANGED BY DECISION 1, PARTIAL 0, REGRESSED 0, NOT RESOLVED 0.**

Round-7 fixes (findings.md):

| id | status | where | note |
|---|---|---|---|
| HG-W1 | RESOLVED | `admissionsPrograms/hickory-grove-christian.ts`:918; HG L89 | "Report cards, at least two years · Student Questionnaire (grades 4–5) · any IEP or 504". Agrees with Faith L719 ("grades 4–12") and the Middle/High cells L90-91 |
| TRI-W1 | RESOLVED | `afterSchoolPrograms/trinity-episcopal.ts`:177, :187, :195; TRI L716-730 | `gradeLabel: '—'` on all three rows, matching day and fee; "3 of 3 classes" still shows under All (L711) |
| TRI-W2 | RESOLVED | `ClubsProgram.tsx`:235, `clubsPrograms/trinity-episcopal.ts`:211, `clubsPrograms/charlotte-prep.ts`:80; TRI L486, PREP L232 | First column now "Program" for both schools; Hickory Grove keeps "Society" over the International Thespian Society (HG L851) |

Earlier rows carried in rescan7-hg-k8.md, re-checked against the 63f1ca31 dumps (no data for them changed this round; each key string was re-found):

| id | status | where | note |
|---|---|---|---|
| PREP-V1 | RESOLVED | PREP L705 | "Mon–Thu (June) · Mon–Fri (July)" |
| X1 (HG) | RESOLVED | HG L1565, L1577, L1598 | "lowest of the six in Fall 2026" (UNC-CH 25.0%), "highest" (ECU 100.0%) |
| LAT-U13 (HG) | RESOLVED | HG L1565 | "4 of 16 in Fall 2026, the lowest of the six that year" |
| HG-T1 | RESOLVED | `metricValues.ts` summer notes | "Hickory Grove’s figure is from summer 2023" (2 notes) |
| HG-T2 | RESOLVED | HG L1790 | "rising 1–8, plus 11th and 12th" |
| HG-T3 | RESOLVED | HG L1980-1981, L1992 | Withdrawal/overdue terms; Q3 lunch, athletic, graduation fees |
| HG-T4 | RESOLVED | HG L1708 | "seven years of College Board recognitions" |
| HG-T5 | RESOLVED | HG L98, L122-123 | TOEFL 80; "Full payment by August 1"; "Constant in every band except International" |
| HG-T6 | RESOLVED | HG L876-877 | "2 or 3 productions a year", attributed |
| HG-T7 | RESOLVED | HG L885, L923 | Technical Theatre "not in the catalog"; Choir "in the course catalog" |
| HG-T8 | RESOLVED | HG L1736, L1769, L1772 | "TK through at least 11th grade" |
| HG-T9 | RESOLVED | HG L1705, L1715, L1728 | Boot Camp "(in the Summer 2023 catalog)" and the ask |
| HG-15 | RESOLVED | HG L1265-1296 | No win-percentage block |
| HG-16 | RESOLVED | HG L1734, L1741-1746 | "≈$260/mo"; $2,600 / $1,300 a year |
| HG-17 | RESOLVED | HG L1788, L1792 | 15 camps, 17 sessions (recounted: 9 + 1 + 5; Science and Fluency ran twice) |
| HG-18 | RESOLVED | HG L1649-1650 | "17 · AP courses, including the AP Seminar → AP Research Capstone track" (17 AP rows recounted in Course Offerings) |
| HG-19 | RESOLVED | HG L1366, L1680 | "≈34:1", computed and labelled |
| HG-R1 | RESOLVED | HG L1782, L1992 | Same fees ask in both cards |
| HG-S1 | RESOLVED | HG L875, L906 | Five 2026 finalists |
| HG-U1 | RESOLVED | HG L34 | "Three school recommendations + pastor" |
| COV-U1 (HG) | RESOLVED | HG L65, L1933 | "there is no income cap on applying" in both |
| TRI-21 | RESOLVED | TRI L662-663, L677 | 95 = 16 + 45 + 30 + 4 (recounted); "41 of its 99 entries (95 distinct schools)" |
| TRI-22 | RESOLVED | TRI L449-465 | Five student groups; "Middle School · 4 groups" |
| TRI-R1 | RESOLVED (recorded deviation) | TRI L530, L532 | K–4, then "The ensemble choice (still Lower School) · 5" |
| TRI-S1 | RESOLVED | TRI L110 | 16 vs 6 and 13, attributed; 6 LS and 13 MS enrichment rows recounted |
| TRI-S2 | RESOLVED | TRI L593 | "Do 5th graders still take general music alongside chorus or band?" |
| TRI-T1 | RESOLVED | TRI planner | "One-time fees$25"; $820 = 3 × $265 + $25 |
| TRI-T2 | RESOLVED | TRI L647-649 | "9 · years on one campus … Kindergarten through 8th grade" |
| TRI-T3 | RESOLVED | TRI L574 | "Lower School art (K–5), on the TAB model→Middle School art→Studio Art (7–8)" |
| TRI-T4 | RESOLVED | TRI summer catalog | No "Middle School band" wording on any camp row |
| TRI-U1 | RESOLVED | TRI FA timeline | "Grades 1–8 materials due (Kindergarten: 1 Feb); Kindergarten decisions emailed" |
| X4 (Trinity) | RESOLVED (recorded deviation) | TRI planner | "≈ per camp day$55" |
| PREP-20 | RESOLVED | PREP L106-111 | Ages 2–3, 3–4, 5–6 |
| PREP-23 | RESOLVED | PREP L339-361 | "Ten teams: nine across three seasons, plus girls cheerleading"; 4 + 2 + 3 = 9 |
| PREP-T1 | RESOLVED | PREP L803, L937 | Fee fold-in stated the same way |
| PREP-T2 | RESOLVED | PREP L815 | "$175 to $600 a week (2026)" |
| PREP-T3 | RESOLVED | PREP L937 | "held Kindergarten flat for two of those years" |
| PREP-T4 | RESOLVED | PREP L612 | Every week had a day, specialty and sports camp (seven weeks recounted from the rows) |
| PREP-U1 | RESOLVED | PREP L381-382 | "for every class since 2024" |
| PREP-U2 | RESOLVED | PREP L829 | "Plan to pay full price for those years." |
| X4 (Prep) | RESOLVED | PREP L757 | "Rhythm & Beats (four days, $125 a day)" |
| LAT-U14 (Prep) | UNCHANGED BY DECISION | PREP L729 | Nike Soccer "Ages 6–13" under the Grades column; the approval covered Latin only |

## Part 2: new findings

| id | school | section(s) | value A (where) | value B (where) | category | evidence (today) | proposed change |
|---|---|---|---|---|---|---|---|
| TRI-X1 | Trinity Episcopal | Financial Aid & Tuition › Section 02, "Activity fee by grade, 2026-27" | Prose under the table: "It runs from $215 in Kindergarten to $1,045 in 8th grade, rising at grade 4 ($545) and again at grade 6 ($965)." (`financialAidReports.ts`:2936; TRI page, Section 02 prose after the activity-fee table) | The table directly above it: Grade 2 $225 → Grade 3 $305 → Grade 4 $545 → **Grade 5 $735** → Grade 6 $965 → Grade 7 $965 → Grade 8 $1,045. The fee also rises at grades 3, 5 (+$190, almost as big as grade 6's +$230) and 8, so "rising at grade 4 and again at grade 6" misdescribes the rows beneath it | A (low; a sentence about where the values step) | Committed record `source-material/financial-aid-tuition/trinity-episcopal/Trinity Episcopal School - Financial Aid and Tuition - Tuition and Fees.md` (live-site recheck 2026-11-14 of https://www.tescharlotte.org/admissions/tuition-financial-support): K $215, 1st $225, 2nd $225, 3rd $305, 4th $545, 5th $735, 6th $965, 7th $965, 8th $1,045. The table matches the record; only the sentence is off. Not re-fetched (internal recount) | Data only. In `financialAidReports.ts`:2936, replace the clause with: "It runs from **$215** in Kindergarten to **$1,045** in 8th grade. It rises each year from grade 3 to grade 6 (**$305**, **$545**, **$735**, **$965**), holds at grade 7, and rises again in 8th grade." Re-extract the FA overlay in Phase 2 (prose) |

No other new value conflict was found.

## Part 3: R8 triage

- Charlotte Prep teams 10 / 4 / 2 / 3 / 11 / 9: settled, unchanged.
- Hickory Grove teams 30 / 28 / 27 and seniors 1 / 34: settled, unchanged.
- Hickory Grove institutions 158 vs 7: in round 7's report, gone from this round's. Nothing to triage.
- Trinity teams 4 / 2 / 10, camps 21 / 38 / 8 / 13 / 3 / 83 and students 5 / 419: settled, unchanged.
- No group for these three schools is new since round 7.

## Checked and consistent

- **Round-7 fixes and their restatements:** the HG Student Questionnaire now reads the same in Admissions (cross-band table and band steps) and Faith. No other HG card mentions the questionnaire. Trinity's enrichment grade band is "—" in the table, matching the row notes, Clubs (Chess Club, Girls on the Run as Lower School) and the A Day Inside teaser. The new "Program" header sits over Program-type rows at both K–8 schools.
- **Prep:**
  - Course Offerings: 11 / 13 / 13 entries recounted per division.
  - Clubs: chips 2 + 1 + 2 + 1 + 1 = 7. Student Council, Model UN and Helene-drive facts agree across Clubs, Service and Competitions.
  - Arts: six recurring productions recounted against the season list. Studio list (9 rows) agrees with the Arts "Beyond the school day" list and the Clubs studio line. Band from 4th grade agrees across the tile, ladder, ensemble board and course rows.
  - HSP: 13 / 26 / 17 / 10 = 66 recounted, and "10 link to their dossier".
  - After School: $5,900 ÷ 10 ≈ $590/mo; $4,500 ÷ 180 = $25; 2.5 h × $20 = $50 drop-in; four age groups agree.
  - Summer: 16 rows; 7 weeks (June 8–July 31, less June 29–July 3); a sports camp in every week; $500–$600 band; care $60 / $110 and $55 / $100.
  - FA: every "+15% (2 yrs)" recomputed (14.9–15.2%); 11-year changes +53 / +62 / +65%; $418 = 1.45% × $28,800; eight 990 years; Jan 2 vs Jan 15 aid dates attributed in both Admissions and FA.
  - Dates: weekday names checked for Oct 21, Nov 12, Jan 2, Feb 26 and Mar 5.
- **Trinity:**
  - Course Offerings 13 and 32 recounted (8 math, of which five are 8th grade; 13 MS enrichments).
  - Faith: 3 chaplains; 10 partners (K–7, distinct); "5 · 1", "3 · 2", "1 · 2" published counts recounted. Chapel days agree across Faith, Clubs and the Course Offerings Chapel row.
  - Clubs 17 = 5 + 5 + 3 + 1 + 1 + 2.
  - Sports: 7 sports, 10 = 4 + 2 + 4, four Fall 2026 titles.
  - Arts: six LS students (1 + 1 + 1 + 2 + 1); 90% MS sports participation matches the tile.
  - HSP: 16 / 45 / 30 / 4 = 95, and 10 dossier links.
  - Admissions: K "two weeks ahead" (Jan 2 / Jan 15) and "six weeks earlier" (Feb 26 / Apr 9); all four dates are Fridays as labelled. Aid Feb 1 agrees between Admissions and FA.
  - After School: per-day rates match between the facts list, the Verdict and FA Section 02; summer box (six weeks, $85 / $90 / $175) matches the Summer tile 7:45–5:30.
  - Summer (from the data module): 83 rows, 71 names; bands 21 / 38 / 8 / 13 / 3 by price range; median $265; lowest $225, highest $785 (only multi-week); "second-highest" $595; two gender-restricted camps; the paired P3 / STEM Champions / companion-camp prices all agree.
  - FA: $26,670 / $28,690 agree with Compare; 31% and $2,139,114 agree with Compare.
- **Hickory Grove:**
  - Admissions: dates and weekdays (Nov 2, Nov 10, Nov 16); $300 / $550 fees; 5% by May 31 and no income cap agree with FA.
  - Course Offerings: 12 departments, 17 AP, 9 MS departments.
  - LS: published / not-stated counts per group recounted (9 · 3, 0 · 3, 3 · 0, 2 · 2, 0 · 1); nine staff = 2 teachers + 2 assistants + 2 coaches + 3 leaders; the $2,227 ask matches the record's "(sic)" reading.
  - Faith: 10 chapels; five honors Bible dual-enrollment courses; 4 + 2 and 3 + 1 published counts.
  - Clubs: 2 + 2 + 1 + 1 = 6; Compare ≥4 HS groups.
  - Arts: 3 HS ensembles.
  - Sports: 12 titles = 7 + 3 + 1 + 1; 6 of 7 commits baseball; Cup lead row recomputed for six seasons; 25 + 22.5 + 62.5 = 110 and 450 − 110 = 340.
  - College Support: 65 + 25 + 10 = 100; AP windows; the scale change spanning the Classes of 2025–2027.
  - Summer: 6 weeks recounted.
  - FA: $2,200 spread; voucher tiers (90% and 45% of $7,942 check; 60% prints $4,766 against $4,765.20, which is the state's own published figure and not a page conflict).
- **Looked at and not reported (not value conflicts):**
  - Prep's four-day-week Traditional half day: $175 is the brochure figure; the registration form's $225 is recorded in the source file, which chose the brochure.
  - Trinity's "The next open house is … Dec. 1, 2026" is now in the past (scanned Dec 6). It is a freshness issue, not a conflict.
  - **For the parent, outside this brief's scope:** two cross-school comparisons sit on Trinity's page against the HARD no-comparisons rule. FA Section 02 says "which few schools do" (`financialAidReports.ts`:2936, the same string as TRI-X1). The After School Verdict says "where several peers charge a premium" and "which several peers do not address at all" (TRI After School, Why it holds up). Worth folding into the TRI-X1 edit.

## Files touched

None.

## Settled, skipped

- R8 rows: Charlotte Prep teams (PREP L341-361); Hickory Grove teams (HG L976-1004) and seniors (HG L1366, L1680); Trinity teams (TRI L596-619), camps (TRI planner tiers; Compare 83) and students 5 / 419.
- S1 (Top-75 cap): not triggered. HG shows 27 / 75 and 9 / 75 (L1354-1358).
- No other settled.md entry concerns these schools.
