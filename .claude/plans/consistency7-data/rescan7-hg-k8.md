# Consistency re-scan (round 7): Hickory Grove, Trinity Episcopal, Charlotte Prep

Scanned `main` at 7c1350bb on 2026-12-06. `L<n>` is a line of `pages/<slug>.txt` (HG = hickory-grove-christian, TRI = trinity-episcopal, PREP = charlotte-prep). Data paths are under `src/data/` unless shown otherwise. No student is named in this file.

How this was checked:

- Every round-6 row for these three schools (rescan6-dd-gd-hg-k8.md, findings.md), and every earlier HG/TRI/PREP id those files carry forward, was traced to the page dump and the data file.
- The diff 638a4d3e..7c1350bb was read for every data file of these schools (HG clubs, sports, college support, course offerings; Prep summer; the new faithLife files; metricValues.ts; financialAidReports.ts, which has no change for these three).
- Every Compare cell (value, sub, tileBasis and qual) for the three schools was dumped from `metricValues.ts` under Node and read against the page. This includes all of Trinity's and Prep's new K–8 cells (PR #564) and both schools' tiles that restate them.
- Live fetches: hgchristian.org/admissions/admissions-process (200) and the elementary checklist PDF it links (200). tescharlotte.org/community/trinity-extended-day returned 403 to curl (Cloudflare), so the committed record was used for TRI-W1.

## Part 1: regression check

**Counts: 42 rows. RESOLVED 41, UNCHANGED BY DECISION 1, PARTIAL 0, REGRESSED 0, NOT RESOLVED 0.**

| id | status | where | note |
|---|---|---|---|
| PREP-V1 | RESOLVED | `summer/charlotte-prep.ts`:228; PREP L705 | "Mon–Thu (June) · Mon–Fri (July)" over "June 15–18 and July 13–17", beside "$400 in the four-day week, $500 in July" (L704). Agrees with the headline (L612) and the planner (L757) |
| X1 (HG) | RESOLVED (rolled forward) | HG L1565, L1577, L1598 | The labels moved to Fall 2026 with the card: "the lowest of the six in Fall 2026" (UNC-Chapel Hill, 25.0%), "the highest of the six in Fall 2026" (ECU, 100.0%, no tie). Recomputed: 40.0, 93.1, 83.3, 76.9 lie between |
| LAT-U13 (HG) | RESOLVED | HG L1565 | Tile "25.0% … 4 of 16 in Fall 2026, the lowest of the six that year" |
| HG-T1 | RESOLVED | `metricValues.ts` summer-weeks and summer-camps notes | Both notes end "Hickory Grove’s figure is from summer 2023, the last schedule found." |
| HG-T2 | RESOLVED | HG L1790; Compare summer-ages | "rising 1–8, plus 11th and 12th" |
| HG-T3 | RESOLVED | HG L1980-1981, L1992 | Withdrawal and overdue terms shown; Q3 names lunch, athletic and graduation fees |
| HG-T4 | RESOLVED | HG L1708 | "seven years of College Board recognitions" |
| HG-T5 | RESOLVED | HG L98, L122-124 | TOEFL 80; "Full payment by August 1"; "Constant in every band except International" |
| HG-T6 | RESOLVED | HG L876-877, L895, L963 | "2 or 3 productions a year", attributed, with the ask |
| HG-T7 | RESOLVED | HG L885, L919-923, L963 | Technical Theatre "on the Performing Arts page, not in the catalog"; MS Choir "in the course catalog"; ask in place |
| HG-T8 | RESOLVED | HG L1736, L1769, L1772 | "TK through at least 11th grade" |
| HG-T9 | RESOLVED | HG L1705, L1715, L1728 | Boot Camp "was run … (in the Summer 2023 catalog)"; ask "Does the College Admissions Boot Camp still run?" |
| HG-15 | RESOLVED | HG L1265-1296 | No win-percentage block |
| HG-16 | RESOLVED | HG L1734-1746; Compare aftercare-cost | $2,600 / $1,300 annual, ≈$260/mo |
| HG-17 | RESOLVED | HG L1788, L1792; Compare qual | 15 camps, 17 sessions |
| HG-18 | RESOLVED | HG L1649-1650 | "17 · AP courses, including the AP Seminar → AP Research Capstone track" |
| HG-19 | RESOLVED | Compare counselor-caseload | "≈34:1", qual gives 67:1 against the Director alone |
| HG-R1 | RESOLVED | HG L1782, L1992 | Same lunch/athletic/graduation-fees ask in both cards |
| HG-S1 | RESOLVED | HG L874-875, L906 | Superseded by five finalists, which agree |
| HG-U1 | RESOLVED | HG L34 | "Three school recommendations + pastor" |
| COV-U1 (HG) | RESOLVED | HG L65 | "there is no income cap on applying" |
| TRI-21 | RESOLVED | TRI L662, L677 | 95 named; "41 of its 99 entries (95 distinct schools)". 16 + 45 + 30 + 4 = 95 recounted (45 public = 43 linked + 2 unlinked) |
| TRI-22 | RESOLVED | TRI L449-465 | Five student affinity groups; "Middle School · 4 groups" |
| TRI-R1 | RESOLVED (recorded deviation) | TRI L530, L532 | K–4, then "The ensemble choice (still Lower School) · 5" |
| TRI-S1 | RESOLVED | TRI L110 | 16 vs 6 and 13, attributed; 6 LS and 13 MS enrichment rows recounted |
| TRI-S2 | RESOLVED | TRI L593 | "Do 5th graders still take general music alongside chorus or band?" |
| TRI-T1 | RESOLVED | TRI planner | "One-time fees $25"; $820 = 3 × $265 + $25 |
| TRI-T2 | RESOLVED | TRI L647-649 | "9 · years on one campus before high school · Kindergarten through 8th grade" |
| TRI-T3 | RESOLVED | TRI L574 | "Lower School art (K–5), on the TAB model→Middle School art→Studio Art (7–8)" |
| TRI-T4 | RESOLVED | TRI summer catalog | No "Middle School band" wording left on any camp row |
| TRI-U1 | RESOLVED | TRI FA timeline, L35-40, L73-79 | "Grades 1–8 materials due (Kindergarten: 1 Feb); Kindergarten decisions emailed" |
| X4 (Trinity) | RESOLVED (recorded deviation) | TRI planner | "≈ per camp day $55" |
| PREP-20 | RESOLVED | PREP L106-111 | Ages 2–3, 3–4, 5–6 |
| PREP-23 | RESOLVED | PREP L339-361 | "Ten teams: nine across three seasons, plus girls cheerleading"; 4 + 2 + 3 = 9 |
| PREP-T1 | RESOLVED | PREP L803, L937 | Fee fold-in stated the same way in both |
| PREP-T2 | RESOLVED | PREP L815 | "$175 to $600 a week (2026)" |
| PREP-T3 | RESOLVED | PREP L937 | "raised Grades 1–8 tuition about 2–4% a year, and held Kindergarten flat for two of those years" |
| PREP-T4 | RESOLVED | PREP L612 | "Every week had a traditional day camp, a specialty camp and a sports camp." Seven weeks rechecked |
| PREP-U1 | RESOLVED | PREP L381-382 | "for every class since 2024" |
| PREP-U2 | RESOLVED | PREP L829 | "Plan to pay full price for those years." |
| X4 (Prep) | RESOLVED | PREP L757 | "Rhythm & Beats (four days, $125 a day)" |
| LAT-U14 (Prep) | UNCHANGED BY DECISION | PREP L729 | Nike Soccer "Ages 6–13" still under the Grades column; the approval covered Latin only |

## Part 2: new findings

| id | school | section(s) | value A (where) | value B (where) | category | evidence (today) | proposed change |
|---|---|---|---|---|---|---|---|
| HG-W1 | Hickory Grove | Admissions › "Exactly what changes between bands" vs Admissions band guide and Faith › What It Asks of Families | Elementary "Records required": "Report cards, at least two years · any IEP or 504" (`admissionsPrograms/hickory-grove-christian.ts`:918 `es`, HG L89). The Middle and High cells beside it list "Student Questionnaire" (:919-920, L90-91) | Faith: "Applicants in grades 4–12 fill in a Student Questionnaire." (`faithLife/hickory-grove-christian.ts`:409, HG L719). The 1–5 band's own steps: "for fourth and fifth graders only, a Student Questionnaire" (`admissionsPrograms/…`:421, :450) | A | Live checklist linked from https://hgchristian.org/admissions/admissions-process (both checklists dated 2026-10-08): https://files.smartsites.parentsquare.com/14485/newfamilyadmissionschecklistesnodate.pdf prints, under "1st-5th Grade", "Student Questionnaire (4th & 5th)", footer "Revised 11/17/25". The two `hgchristian.org/fs/resource-manager/view/…` checklist URLs in the committed record's source list now return 404 to curl (the page links ParentSquare instead) | `es: 'Report cards, at least two years · Student Questionnaire (grades 4–5) · any IEP or 504'`. Data only. Rule gap: no gate compares a cross-band summary row with its band's steps |
| TRI-W1 | Trinity | After School › Enrichments table vs the same rows' descriptions and Student Clubs | Grades column "K–8" on all three enrichment rows (`afterSchoolPrograms/trinity-episcopal.ts`:177, :187, :195 `gradeLabel: 'K–8'`; TRI L719, L724, L729) | The same rows: "day, grade band and fee are not published" (:174, :184, :192; TRI L717, L722, L727). Clubs: "Chess Club … Listed as a Lower School club in the School Profile" (TRI L445); Girls on the Run & Let Me Run are "Lower School" (L443) | A | The live TED page returned 403 to curl today. Committed record `source-material/after-school/trinity-episcopal/Trinity Episcopal School - After School - Trinity Extended Day.md` L39-40 (live recheck 2026-11-14): "seasonal enrichments are offered for an additional fee. These include chess club, boys and girls run clubs, music lessons, and much more." No grade band. L74: the profile lists "Lower School- Chess Club, Girls on the Run & Let Me Run" | `gradeLabel: '—'` on all three rows, matching `day` and `fee`. Data only (`gradeLabel` renders raw, not CHROME) |
| TRI-W2 | Trinity, Charlotte Prep | Student Clubs › Competitions & Student Leadership: the table's column header | Header "Society" (`en.json` `tables.society`, rendered at `ClubsProgram.tsx`:234; TRI L492, PREP L232) over Mock Trial, Speech & Debate, Honor Council (TRI L496-506) and Science & Engineering Fair, Model UN, Student Council (PREP L236-246) | The cards say "Trinity has no honor-society chapter" (TRI L491) and "Charlotte Prep has no honor society" (PREP L231). The card titles were already overridden to "Competitions & Student Leadership" (`en.json`:680-681), but the header was not | C (label) | Internal. `clubsPrograms/charlotte-prep.ts`:7-11 records that retitling for this school was "a UX question raised at review (Trinity hit the same one), not decided here"; only the title was changed | Let the honors card take a per-school first-column header, for example "Program" for these two schools, as `tables.society@<slug>` or a data field. **UX-GATE** (component change) and **CHROME** (new key in all ten catalogs). No other school is affected: Hickory Grove's single row is the International Thespian Society, which the "Society" header fits |

No other new value conflict was found.

## Part 3: R8 triage

- Charlotte Prep teams 10 / 4 / 2 / 3 / 11 / 9: settled, unchanged.
- Hickory Grove teams 30 / 28 / 27 and seniors 1 / 34: settled, unchanged.
- **Hickory Grove institutions 158 vs 7: NEW group, not a conflict.** 158 is the acceptance-list institution count; 7 is Compare `all-commits-2426` (athletic commitments), parsed as institutions.
- Trinity teams 4 / 2 / 10 and students 5 / 419: settled, unchanged.
- **Trinity camps 21 / 38 / 8 / 13 / 3 + 83: changed member 83, not a conflict.** It is the new K–8 Compare `summer-camps` cell (PR #564). 83 = 21 + 38 + 8 + 13 + 3, and it equals the 83 catalog rows (71 distinct names, as its qual says).

## Checked and consistent

- **K–8 Compare cells (PR #564), value, sub and qual, all against the cards:**
  - Trinity: tuition $26,670 (K–5) and $28,690 (6–8); 31% and $2.14M ($2,139,114, School Profile, excluding remission); avg-award null and not published. After School 6:00 PM and $380/mo, ≈$3,420/yr = 9 × $380.
  - Trinity summer: 6 weeks (June 15–July 24; two Mon–Thu weeks, recounted from the rows), 83 sessions / 71 distinct, rising K–8, 7:45–5:30 = 9 h 45 m, with $85 / $90 / $175.
  - Prep: $28,800 (1–4) with the Early School and K figures in the qual; $30,200 (5–8); 10% of families (2024–25); $477K = $476,679 to 49 students (FY2025 990); avg-award null and the card says the two are not combined. After School 5:30 PM and ≈$590/mo = $5,900 ÷ 10, the most expensive arrangement as the row note asks, with the tile basis. Summer: 7 weeks, 16 camps, ages, 8:00–5:00, $60 / $110.
  - Every school-page tile restating these cells matches, including Prep's After School box and Trinity's summer box on the After School card.
  - Row notes: the tuition-middle "grade 5 at six … grade 6 at the other six" (12 schools recounted); the pct-aid and aid-awarded "do not publish" lists match the null cells.
- **Faith & Spiritual Life against the rest of each page:**
  - HG: 10 chapels and Thursday mornings (tile, prose, Compare). The 8:00 / 9:00 / 9:30 times agree with Lions Connect. Wednesday devotions match. Grove Groups "first Thursday" agrees with Clubs.
  - HG Bible courses: the four Bible courses match Course Offerings. "Five honors Bible courses" for dual enrollment = OT, NT, Philosophy, Ethics and Systematic Theology Honors, each now marked in Course Offerings. 4 of 27 credits = the 27-unit table (4+4+4+4+3+2+1+1+4). Praise Team, Chapel Band and the Exodus/HG360 media agree across Faith, Arts, Clubs and Courses.
  - HG staff: the dual roles agree (Rogante: Bible head and boys soccer; Turner: MS Bible/PE and boys basketball).
  - HG Compare faith cells against the cards: the "Apply two weeks earlier" dates (Nov 2 / Nov 16), the pastor form at every grade, staff faith, the senior Dominican Republic trip, and no retreat or service hours anywhere on the page.
  - HG "N published · N not stated" counts recounted.
  - Trinity: "three times a week" (Faith, Course Offerings Chapel row, Compare sub). The biweekly LS chapel, Wednesday MS chapel and Friday Gym chapel agree with Clubs.
  - Trinity: Hebrew Scriptures, Christian Narratives and World Religions by grade agree. 3 chaplains = the three named. Moorman's title agrees in Faith, Clubs and Arts.
  - Trinity service: 10 partners recounted (K–7). The service ladder agrees between Faith and Clubs, as does the D.C. trip. Published / not-stated counts recounted. Clubs 17 = 5+5+3+1+1+2.
- **HG NC admit card (Fall 2026, Enrolled):**
  - Pooled 267 / 370 = 72.2%; the six 5-yr sums and rates recomputed.
  - Fall 2026 rates and Compare cells and subs match; UNC Charlotte has the most applications (29).
  - Enrolled is a count only, with "—" for UNC Wilmington.
- **HG other:**
  - Courses 112 / 12 depts and 41 / 9 depts recounted; 17 AP recounted.
  - 7 commits: 6 baseball; 4 D1 = 3 + 1; JUCO row.
  - Cup: lead-over-next row recomputed for six seasons; 25 + 22.5 + 62.5 = 110.
  - 12 titles = 7 + 3 + 1 + 1; 15 varsity chips = the profile's 15.
  - LS: 9 staff named and the per-group "published / not stated" counts.
  - Tuition spread $2,200; voucher average $6,437; ≈34:1 and ≈144:1.
  - The SAT cell 1090 vs the card's 1066 mean is plan `testscores`' decision (Compare shows both lines, with the qual).
- **Trinity other:**
  - Courses 13 and 32 rows; five 8th-grade math courses.
  - Sports 10 = 4 + 2 + 4 and 7 sports; 4 Fall 2026 titles.
  - Placement 16 / 45 / 30 / 4 and ten dossier links.
  - Arts: six Lower School students, 1+1+1+2+1.
  - Planner $820; tier counts sum to 83.
  - Admissions dates against FA, and K "six weeks earlier" (Feb 26 → Apr 9).
- **Prep other:**
  - Placement: per-class tallies sum to listed (39, 27, 29, 20); 13 / 26 / 17 / 10 = 66 recounted.
  - Tuition: every change in both history tables recomputed; $418 = 1.45% × $28,800.
  - After School: $25 an afternoon = $4,500 / 180; drop-in $50.
  - Clubs 7; six productions; band 4–8 is the Fine Arts page's own wording.
  - Sports 9 + cheer.
- **Looked at and not reported:**
  - HG "Student on Mission" vs "Students on Mission": the school's catalog uses both, recorded in a verify note.
  - Belinda Jackson appears as an Academic Coaching staff member (LS) and as Afterschool Director: the record lists both roles.
  - HG Summer 2023 cheer coach vs the current cheer coach: the summer card is labelled 2023.
  - HG Senior Recognition Chapel as an eleventh chapel: covered by a verify note.
  - Prep Beginner Chorus at 7:15 a.m. beside "no before-school care": it is a fee studio, not care.

## Files touched

None. I tried to append the HG-W1 re-verification (the two URLs and the "Student Questionnaire (4th & 5th)" quote) under a new `## Method` → `### Re-verification 2026-12-06 (plan consistency7, self-scan)` at the end of `source-material/admissions/hickory-grove-christian/Hickory Grove Christian - Admissions - Grade-by-Grade Application Plans.md`, which has no `## Method` heading. The permission classifier denied the append, so the evidence is recorded in the HG-W1 row above. The parent or `/implement` should add it.

## Settled, skipped

- R8 rows: Charlotte Prep teams (PREP L341-361); Hickory Grove teams (HG L976-1004) and seniors (HG L1366, L1680); Trinity teams (TRI L596-619), camps (TRI planner tiers; see Part 3 for the new 83), and students 5 / 419.
- S1 (Top-75 cap): not triggered. HG shows 27 / 75 and 9 / 75 (L1354-1358), below the cap.
- No other settled.md entry concerns these schools.
