# Re-scan #6 (plan consistency7): Charlotte Christian (2026-12-06, main 7c1350bb)

Page dump: `pages/charlotte-christian.txt` (3,248 lines). Line numbers are `L<n>` in that dump.

## Part 1: regression check of rounds 1–6

Rows checked: every Charlotte Christian row in `consistency6-data/rescan6-cc-cchs-cov-carmel.md` (its own rows, the rows left by decision, and the cumulative "116 rows" group), round 6's `CC-V1` / X2 and X1 from `findings.md`. Each was checked by its fixed value or old string in today's dump or data.

**Counts (49 rows): RESOLVED 47 · UNCHANGED BY DECISION 2 · NOT RESOLVED 0 · PARTIAL / REGRESSED 0.**

| id | status | where | note |
|---|---|---|---|
| CC-V1 / X2 (round 6) | RESOLVED | L1297, L1349 | "…though Providence Day ended the Knights’ season in 2023, 2024 and 2025." and "three years running, 2023–25". The undated form is gone (0 hits). |
| X1 (round 6, CC) | RESOLVED, rolled forward | `collegeSupportPrograms/charlotte-christian.ts:329`, `:374`; L2025 | Low "Flagship · Chapel Hill · the lowest of the six in Fall 2026". High "…the highest of the six in Fall 2026, tied with UNC Greensboro". Recomputed: ECU 13/13 and UNCG 5/5 are both 100.0%, so the tie clause is right. No "Fall 2025" label is left on the page. |
| CC-U1 | RESOLVED | L1621; Compare `d1-commits-2426` 36 | The Queens rows read ASUN D1. Recount: 36 D1, bars 16+6+5+2+1+1+5 = 36, 36/48 = 75%. |
| CC-U2 | RESOLVED | L3150–3166 | "Sixteen confirmed components — all 16 priced". 16 rows, with Bridge care JK–4 and the $65 Clarity fee. |
| CC-U3 | RESOLVED | L1170, L1183 | "Called to Courage!" with three titles. "not published at time of research" 0 hits. |
| CC-U4 | RESOLVED | L1262, L1286 | 54 Scholastic awards in Arts and College Support; the ask asks "How many of the 54…". |
| CC-U5 (X1 round 5) | RESOLVED | L1190–1191, L1196, L1276 | The 2023 Into the Woods row (roles only) is in the ledger, the context and the verdict. |
| CC-U6 | RESOLVED | L1617 | "Ranked recruits"; "current cycle" 0 hits. |
| X4 CC | RESOLVED | L240 (teaser) | "143 course entries … Shown here as 129". |
| X6 CC | RESOLVED | L2105 | "Two federal service academies"; "All three federal" 0 hits. |
| LAT-2 CC side | RESOLVED | L1777, L1792 | 55 / 68. |
| CC-4 | RESOLVED | L240; Compare `us-courses` 143 | |
| CC-5 | RESOLVED | L240, L2252; Compare `advanced-courses` | "21 AP courses on the guide’s AP list" / "22 AP titles"; recount 22 AP rows. Attributed split. |
| CC-6 | RESOLVED | Arts ladder | "Lower School · JK–4", "Middle School · 5–8" (2 each); "JK–6" 0 hits. |
| CC-7 | RESOLVED | L2224 | "at the turn of February and March"; "each January" 0 hits. (The same sentence has a new conflict, CC-W3.) |
| CC-9 | RESOLVED | L2361, L2368 | 96 distinct camps, 133 sessions. |
| CC-9 qual residue | UNCHANGED BY DECISION | Compare `summer-camps` qual | "roughly 96 distinct camps" (consistency2 Decisions). |
| CC-10 | RESOLVED | L1049 | 38 organizations. |
| CC-11 | RESOLVED | L139 | "Bible plus 5 core subject strands". |
| CC-27 | RESOLVED | L1325 | "The 50+ teams figure is the school’s; the chips below list the 44 it names." |
| CC-29 | RESOLVED | L2133; Compare `counselor-caseload` qual | "(Class of 2026 graduates; current senior class size not published)". |
| CC-R1 | RESOLVED | Arts Theatre / Verdict | "Best Musical" in all 8 places; "Best Show" 0 hits. |
| CC-R2 | RESOLVED | Compare `signature-recognition` | "Blumey Best Musical (2013)" and its qual. |
| CC-R3 | UNCHANGED BY DECISION | L1049, L1053–1054 | Settled S5 (see the end). |
| CC-R4 | RESOLVED | L2315; Compare `aftercare-cost` | "$2,925" (9 billing months) on both; the qual says 9. |
| CC-S1 | RESOLVED | | 96 camps (see CC-9). |
| CC-S2 | RESOLVED | L2252 | "down from 16 in the 2021–22 profile"; "six years earlier" 0 hits. |
| CC-S3 | RESOLVED (qual only, by decision) | Compare `advanced-arts-coursework` | The qual names the profile's 2 AP + 9 Honors and the guide's extra AP Music Theory, Chamber Ensemble and UKnight Worship. |
| CC-T1 | RESOLVED | L74, L3181 | "Every family applying for aid must also apply…" (2 hits); "since withdrawn" 0 hits. |
| CC-T2 | RESOLVED | L74, L3178 | Nov 2, 2026 / 2 Nov 2026; "1 Nov 2026" 0 hits. |
| CC-T3 | RESOLVED | Theatre ledger | 2023 is now in the ledger (CC-U5). |
| CC-T4 | RESOLVED | L1190–1199 | No "sweep" inference on the finalist years. |
| CC-T5 | RESOLVED | L2061 | 3.803. |
| CC-T6 | RESOLVED | L2328, L2347 | 45 minutes in Lower School and 30 in Middle School. |
| CC-T7 | RESOLVED | L2269 | "cover the first 55 minutes after each Lower School bell"; "purely to close the gap" 0 hits. |
| CC-T8 | RESOLVED | L1230, L1233 | "require an audition"; "Whether entry is by audition is not published" 0 hits. |
| CC-T9 | RESOLVED | Studio to Gallery | "clay, plaster, wire…" (2 hits); "specific media unpublished" 0 hits. |
| CC-T10 | RESOLVED | Arts ladder | "Seven theatre electives across grades 6–12". |
| CC-T11 | RESOLVED | L711, L1067 | "Holocaust butterfly memorial" / "Butterfly Memorial dedicated…". |
| CC-T12 | RESOLVED | L1084 | "a yearly event tied to Lower School Spanish"; "all-school event" 0 hits. |
| CC-T13 | RESOLVED | L2753 | The one "widest" left is "The catalog’s widest arts span — grade 4 through 12", which holds. |
| CC-T14 | RESOLVED | Summer rows | All eight multi-week rows in Week 3 still state the four-day price. (Their day labels are a new finding, CC-W2.) |
| CC-T15 | RESOLVED | Compare `latest-pickup` qual | "Read this row as the Lower School hour"; no roster claim. |
| CC-T16 (S8) | RESOLVED (user rule) | L1621 | Two Notre Dame rows at P4; the Power 4 definition names Notre Dame (L1604, Compare qual). |
| FA links, CC | RESOLVED | `financialAidReports.ts` CC sources | 26 school or Finalsite URLs still in the module. |
| Title key `admissions.guide@charlotte-christian` | RESOLVED | `src/locales/*.json` | Present in all ten catalogs. |
| X1 round 5 (CC Blumey) | RESOLVED | as CC-U5 | No student named. |
| X2 round 5 (CC) | RESOLVED | as CC-V1 | |

## Part 2: new findings

**5 findings: A 4 (CC-W1, CC-W2, CC-W3, CC-W4) · C 1 (CC-W5).**

| id | school | section(s) | value A (where) | value B (where) | category | evidence (URL + what it says today) | proposed change |
|---|---|---|---|---|---|---|---|
| CC-W1 | Charlotte Christian | The Arts › Theatre, Music, Studio to Gallery, Verdict (headline and ask) vs Faith & Spiritual Life › Who Leads Spiritual Life (#9) | "No music faculty, directors or chairs are named anywhere on the school’s pages." (`artsPrograms/charlotte-christian.ts:262`, L1230); "…a program whose faculty are entirely unpublished." (`:349`, L1270–1271); "No faculty are named for any of the four branches, and the only names findable date to 2016 — ask this first." (`:379`, L1280); "No current director or technical director is published" (`:149`, L1179) | The same page names two arts staff from the school's directory: "Chad Fair Upper School Broadcasting and Film Teacher, Service Coordinator" (L953) and "Skylar Giller Fine Arts & Worship Coordinator" (L954), from `faithLife/charlotte-christian.ts:524–528` (source: Employee Directory) | A | https://www.charlottechristian.com/about/employee-directory, read in Chrome 2026-12-06 (curl gives 403). Paged through all 18 pages: it lists a "Director of Fine Arts", a "Middle and Upper School Band Director", an "Orchestra Director", two "Theatre Teacher" entries, Upper School, Middle School and Lower School art teachers, a "Lower School Music Teacher", a "Digital Music Teacher", the Broadcasting and Film Teacher and the Fine Arts & Worship Coordinator. The four arts branch pages may still name no one (not re-read). The "on either branch page" sentence (`:337`, L1268) is scoped correctly and can stay. | Data only, no UX gate. Change the music line to "The music pages name no faculty; the school's employee directory lists a band director and an orchestra director." Change the Verdict headline to "…and arts branch pages that name no faculty." The ask: "The arts pages name no faculty, though the school's directory lists a Director of Fine Arts and two theatre teachers. Who directs the mainstage shows, and who is your technical director?" Adjust the Theatre "Who runs it" caution the same way; staff are adults, so their names may be printed. Record appended. **Cross-school:** other faith schools' Faith cards also cite directories, so their Arts cards may make the same "faculty unpublished" claim. Not checked here. |
| CC-W2 | Charlotte Christian | Summer Programs › Camp Catalog (the PREP-V1 shape) | Eight rows that run in Week 3 read `dayLabel: 'Mon-Fri'`: CCS Tennis Camp (Weeks 1–5, `summer/charlotte-christian.ts:116`, L2430), Nerf Camp (Weeks 2, 3, :343, L2556), Summer Olympics (Weeks 3, 6, :382, L2577), Lego Maniacs (Weeks 1-6, :422, L2598), Messes & More! (Weeks 2, 3, :461, L2619), Build It, Break It! (Weeks 3, 4, :487, L2633), Superstar Dance Camp (Weeks 2, 3, :735, L2766), Teachers in Training (Weeks 3, 5, :1062, L2941) | Each row's own description names "the four-day week" ("$160 in the four-day week", or $155 for Lego Maniacs). The planner says "Week 3 is a four-day week" (L3077). The Week-3-only rows in the same catalog read "Mon-Thu" (e.g. Clay All Day, Cheer Camp). | A | Committed record `source-material/summer-programs/charlotte-christian/Charlotte Christian - Summer Programs - Camp Catalog.md` L34 "Week 3 · June 15-18 (4-day week)" and L253/L265, transcribing the at-a-glance PDF (fetched 2026-11-22). No fetch this round. | Data only: `dayLabel: 'Mon-Fri · Mon-Thu in Week 3'` on the eight rows (the PREP-V1 fix form). It is extracted prose, so Phase 2 translates it. Round 6 rejected three Prep "All 7 weeks · Mon–Fri" rows because those rows did not state the four-day week. These eight state it in their own description, the same as PREP-V1, which was fixed. No rule reads `dayLabel` against `weeks` (R10 counts weeks only). |
| CC-W3 | Charlotte Christian | College Support › The Applicant's Edge headline vs Student Clubs › Service & Civic Engagement and Global Exposure | "…and Winterim puts every student somewhere off campus each year, at the turn of February and March." (`collegeSupportPrograms/charlotte-christian.ts:641`, L2223–2224) | Clubs: "mixing mission trips, cultural travel, internships and on-campus options" (`clubsPrograms/charlotte-christian.ts:119`, L1078); Global Exposure: "Winterim also offers local and domestic experiences, so going abroad is one choice among many" (L522) | A | https://www.charlottechristian.com/academics/upper-school, read in Chrome 2026-12-06: "Winterim takes place during the end of February and includes multiple on-campus, in-town, domestic, and international opportunities and classes for students". | Data only: "…and Winterim gives every student a week of on-campus, local or travel experiences each year, at the turn of February and March." Record appended (a new `## Method` heading was added at the end of the College Support Redesign record). |
| CC-W4 | Charlotte Christian | Global Exposure › Verdict & Ask the School vs Student Clubs › Honor Societies and College Support › Applicant's Edge (#9) | Ask: "Credential. Is a global certificate, or the Seal of Biliteracy, offered school-wide?" (`internationalTravel/charlotte-christian.ts:784`, L755) | "Seal of Biliteracy: Implemented in 2019, testing listening, speaking, reading and writing in two languages. 7% of the Class of 2026 earned it." (L1122); "…started in 2019… rose to 7% of the Class of 2026" (L2230) | A | The 2026–27 Academic & Student Profile, from the committed transcription `source-material/college-support/charlotte-christian/Charlotte Christian - College Support - School Profile 2026-2027.md` L129–131: "Implemented in 2019… 'From the Class of 2026, 7% of graduates earned this distinction.'" The Global Exposure research (Source URLs record L168) treated the Seal as "one student's list", not a program, before the profile was used. PDF not re-fetched. | Data only: "Credential. The school awards the Seal of Biliteracy (7% of the Class of 2026). Is a global certificate offered?" Compare `travel-credential` stays null, because it measures a global credential, not the Seal. |
| CC-W5 | Charlotte Christian | Course Offerings › Middle School electives vs Faith & Spiritual Life › Small Groups | "Grades 7–8: Game Changers, Kingdom Council, Multicultural Studies, …" (`courseOfferings.ts:4347`, L239) | "eighth graders can serve on a Kingdom Council" (`faithLife/charlotte-christian.ts:314`, L863) | C | Both come from the MS Course Curriculum Guide 2026-27. Its elective grid puts Kingdom Council under the "Grade 7/8" column (committed full-description record, L528–532). Its course entry reads "KINGDOM COUNCIL 8 Yearlong" (faith record, Official Site Research L188). PDF not re-fetched. | Data only: "…Grades 7–8: Game Changers, Kingdom Council (grade 8), Multicultural Studies, …". |

Tally: **5 findings: A 4 (CC-W1, CC-W2, CC-W3, CC-W4) · C 1 (CC-W5).** None is UX-GATE or CHROME. None was caused by round 6. CC-W1 and CC-W5 are restatements the Faith area (#537) brought onto the page. CC-W2 is the PREP-V1 cause at a second school.

Considered and not reported:
- **Service "required" vs "encouraged".** Clubs says "Service is a graduation requirement here — every Upper Schooler earns 1.0 Winterim credit" (L1074). Faith and Compare `faith-service-hours` say hours are "Encouraged". These are different bases (Winterim credit vs service hours). The Faith ask already carries the school's own two wordings.
- **Scholarship headline vs Applicant's Edge.** "Athletic awards at Florida State, Wake Forest, Kentucky" (L1810) lists 3 of the 5 colleges the Applicant's Edge names. It is a subset, not a conflict.
- **Record staleness only.** The Sports research record (§5) still says Shonn Brown "remains Upper School Principal". The page says he is Associate Head of School and Dr. Phil Masters is principal. The Windy Gap packet's "Senior Charge - Dr. Masters" agrees with the page.

## Part 3: R8 triage

- **institutions 2 / 48 — NEW since round 6** (the `all-commits-2426` row, #526). Not a conflict: 2 is the "2 college counselors" tile mis-parsed, and 48 is the all-levels commit count. 48 equals the 48 roster rows, excluding the Class of 2027 row (R1b gates it).
- teams 50 / 44: settled row, skipped.
- AP 22 / 21: settled row (CC-5), skipped.
- students (15 values): every member is a Winterim trip group size or an older trip size (31, 42). Unchanged since round 6. Not a conflict (settled note).

## Checked and consistent

- **Faith & Spiritual Life against the page.** Chapel days and times (Lower School Thursday, Middle Tuesday, Upper Wednesday) match the tile and the Compare qual. Alkire Auditorium is in the Center for Worship and Performing Arts (faith record L137), which agrees with the Arts card's "hosts weekly chapel". Lower and Middle School Bible titles match Course Offerings word for word. Upper School Bible: OT 1 + NT 1 + Theology .5 + World Religions .5 + Apologetics 1 = 4 credits, matching the tile, Course Offerings' "4 required units" and College Support's "4 of Biblical Studies"; the grades match too. uKnight Worship is an honors course by audition, as in Course Offerings and Arts. Retreats are included in tuition, as FA says, with the same quote. The two Spiritual Life Conference grade bands match their source. The family asks count 2/3 and 5/1. Ask the School holds "Ten" questions, and Global Exposure's holds eleven. The 130 churches figure matches Clubs. The 12,556 hours match Compare. Partners match the Clubs service card. "Five more Bible teachers" was confirmed in today's directory (3 Upper + 2 Middle), and every titled staff member on the card matches the directory. The nine prefects match Clubs and Global Exposure, and a record supports "rising senior". No student is named in the area, and the belief statement carries no sexuality article.
- **Faith Compare rows (11):** values, subs and quals match the cards.
- **Top 6 NC card (Fall 2026):** all 12 rates and both pools recomputed (387/707 = 54.7%; 27.0/35.2/89.8/95.5/68.4/100.0). "The other four ran 74–100%" holds (73.5 rounds to 74). The most applications is NC State, 52. Enrolled cells are counts with "—" only at UNCG Fall 2026. The low and high labels are dated Fall 2026, with the ECU/UNCG tie named. Compare subs are 10/43 … 5/5.
- **all-commits-2426 48 / d1 36 / p4 11 / seniors-committed 1:** recounted from the 49 roster rows. Football 16 D1 and 6 of 11 P4; the other 5 P4 come from 5 sports; Class of 2025 has 21 signees (Applicant's Edge).
- **Matrix vs Cup (the LAT-V3 check).** Every Cup point source inside '23–24 to '25–26 has a matrix row: baseball 2026, softball 2025, football runner-up 2025, and boys track champion 2025 and runner-up 2026. Wrestling runner-up 2026 is in the matrix too. Nothing in 2023–24 is named on either card. Cup tiles: 377.5 peak, −345 = 692.5 − 347.5, and 67.5 + 45 + 235 = 347.5. The "lead over next-placed" row was recomputed for all six seasons.
- **Fall 2026 at CC:** the Winning Record claims are dated (CC-V1). No other claim moves.
- **Global Exposure:** 35 trips = 7 + 8 + 6 + 8 + 6; 17 countries and 3 continents match the Compare quals; Samaritan's Feet appears in four Winterims; the SCORE list is right.
- **Summer:** 133 sessions, 96 rows, sports 34 / 22; tier counts 3 + 17 + 18 + 90 + 2 + 1 + 2 = 133; estimate $635 = 3 × $200 + $35, about $42 a day.
- **After School:** $2,925 = 9 × $325; MS about $80 a week; Bridge 55 minutes on both bells; FA fee rows match the card.
- **Financial Aid:** +$3,300 per band (18.33% / 13.89%); 50% ceilings; $342,300 and $206,520 / $108,220 runs; aid dates match Admissions.
- **Course Offerings:** 13 Lower School rows (6 enrichment, 5 core) and 24 Middle School rows; 11 Upper School departments match the chips.
- **Clubs:** 23 = 14 + 5 + 3 + 1; MS 7 and LS 8 named; 38 total.
- **College Support:** 83/110 SAT and 90/110 ACT testers; ~55:1 with 2 counselors; Seal 7% and Conservatory 20% match Clubs.
- **Read Reviews:** links only; no value to check.

## Files touched

Each gained `### Re-verification 2026-12-06 (plan consistency7, self-scan)`.

- `source-material/the-arts/charlotte-christian/Charlotte Christian - The Arts - Arts Redesign Deep Research.md`, under its existing `## Method` (CC-W1, directory titles; adult staff only).
- `source-material/college-support/charlotte-christian/Charlotte Christian - College Support - Redesign Research 2026.md`. It had no `## Method`, so one was added at the end (CC-W3, Upper School page quote).

Fetching: charlottechristian.com directory and Upper School page, read in Claude in Chrome (curl got a 403 on the directory). No other host was requested. No student name was read into or written in any file.

## Settled, skipped

- **S5** (Knights Nations Club not counted): L1049 "38 named organizations … (23 Upper + 7 Middle + 8 Lower)", L1053–1054 scope line, L1055 "two global-awareness student groups". The values are unchanged and the scope line is present.
- **S8** (Notre Dame counts as P4): L1621, two Notre Dame P4 rows; the Power 4 definition names Notre Dame.
- **R8 table rows:** CC teams 50 / 44, AP 22 / 21, the long students group.
- S1–S4, S6, S7, S9–S14: no instance on this page.
