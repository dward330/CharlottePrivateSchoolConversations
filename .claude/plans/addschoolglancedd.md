---
name: addschoolglancedd
title: Add Davidson Day School to School at a Glance (four tiles, five cards) and fix The Arts' venue text, English first
status: implemented
phases: 2
created: 2026-12-16
branch: feat/addschoolglancedd
prs: [593]
---

# Add Davidson Day School to School at a Glance

## Goal

Give Davidson Day School's page the School at a Glance section the five shipped schools
already have: four stat tiles and five cards (Students & Campus, The Faculty, Accreditation &
Leadership, The School's Finances, History). Everything comes from Davidson Day's own pages
and its 2026–27 School Profile; only the net assets and the endowment answer come from its
own Form 990. It is the area's sixth school. The same plan fixes Davidson Day's Arts card,
which says no performance venue is named anywhere, although the school's Our Campuses page
now names Gordon Theater (user, 2026-12-16). It works when the section renders on
`/school/davidson-day/` between the Welcome Video and Latest News, every figure matches its
cited page, The Arts names the venue from the school's page, and all nine prose locales
carry both.

## Context

- **The area is built.** Registry, types and overlay loader: `src/data/schoolGlance.ts`
  (`SCHOOL_GLANCE_CARDS`, `GlanceIcon`, `GlanceWord`, `PROGRAMS`). One file per school in
  `src/data/schoolGlance/<slug>.ts`; rules in `src/data/schoolGlance/README.md`. Component,
  placement, tables of contents, scroll boxes (more than six entries), two-up layout
  (`glanceCardIsWide`) and the NOT STATED legend are built in. A new school is **data only**:
  no component, CSS or chrome key.
- **Mirror `src/data/schoolGlance/cannon.ts`** (plan `addschoolglancecannon`, the most recent
  and most reviewed): its header comment, its `src()` helper and source constants, its TAX
  source, its card shapes and its `verify` style. Charlotte Country Day's file is the model
  for a `colors` entry in History (`'Green and gold'`, "The mascot is the Buccaneer") and for
  a "Where families live" cell.
- **Conventions from the shipped files:** alumni/graduates `globe`; re-enrollment `refresh`;
  class size `monitor`; ratio `chart`; campus and location cells `pin`; grades served
  `users`; advanced degrees `cap`; tenure `clock`; endowment and net assets `bank`; the
  annual fund `heart`.
- **Worded cell values are translated.** `scripts/i18n_fields.mjs` (~line 1105,
  `WORDED_VALUES`) promotes any `size|faculty|finances.cells[].value` with two letters in a
  row (`/[A-Za-z]{2}/`) to prose. So `None`, `15 acres`, `38,000 square feet`,
  `Age 2–grade 12` and the counties value reach the translators; `565`, `8:1`, `14`, `12`,
  `184`, `30` and `$12,756,183` stay figures. Stat-tile values here are all figures.
- **Research record** (written 2026-12-16 by `/school-at-a-glance`, uncommitted):
  `source-material/school-at-a-glance/davidson-day/Davidson Day School - School at a Glance - Official Site Research.md`.
  Facts K1–K58 and sources S1–S31, every quote with its URL, *Stated two ways*, *Not found*,
  *LEADs*, *User decisions 2026-12-16* and the re-verification. **Every figure the data file
  prints must trace to it; cite S-keys by their URLs in the record's *Sources* table.**
- **davidsonday.org is a Finalsite site.** Read it only in Claude in Chrome: a same-origin
  `fetch()` inside a davidsonday.org tab, parsed for `textContent`. Traps found in research:
  - the About page's Fast Facts split each figure and label into separate elements, so a
    raw-HTML string search misses `565 students enrolled`; search the parsed text;
  - the History page (`/about/our-history`) is **twelve image slides with no text** (files
    `HistoryDates-*.jpg`); the record already holds each slide's sentence;
  - the news board shows nine posts; older ones appear only by pressing Load More in the live
    page (query-string paging returns the same nine);
  - the extension blocks a script result that holds a query string; strip them.
- **Off Compare** (`COMPARE_DEFERRED_TOPICS`), so no Compare cells. **Counted in the
  `/add-school` area floor.** Davidson Day **is the floor school** (`npm run coverage:floor`
  2026-12-16: 34/46 rows, 9/13 areas). After this plan it has 10/13, so the script's derived
  area bar for `/add-school` rises from ≥ 9/13 to ≥ 10/13. That is the floor working as
  designed (every new school gets this area through `/add-school` too). Neither `CLAUDE.md`
  nor the skill transcribes the area number, so no doc edit is needed; record the before and
  after in *Implementation notes*.
- **Facts other areas also state** (checked 2026-12-16):
  - College Support (`src/data/collegeSupportPrograms/davidson-day.ts`): 184 Upper School
    students (~lines 548, 552, 609, 840, 848) and the memberships list "NACAC, SACAC and
    ACCIS. It also belongs to SACS, SAIS, NAIS, NCAIS, NCISAA, the Educational Records Bureau
    (ERB) and Co[llege Board]" (~line 706). Both agree with the profile.
  - Sports (`src/data/sportsPrograms/davidson-day.ts`): "565-student school" (~line 307),
    "Eight of the campus's fifteen acres" (footnote ~line 100). Agree. Its source at ~line
    105 cites `https://www.davidsonday.org/about/our-campus`, but the live page is
    `/about/our-campuses` (Step 9 checks it).
  - The Wells Fargo Cup: `src/data/wellsFargoCup.ts` ~line 298 has Davidson Day first in
    NCISAA 2A for 2023–24 (497.5; fall 237.5, winter 95, spring 165). Sports' `cup.pointSources`
    (`titleYears` is the calendar year of the final) give seven 2023–24 titles: volleyball,
    boys and girls cross country and boys soccer (fall 2023), boys basketball (winter 2024),
    boys tennis and girls soccer (spring 2024). This matches the 2024 History slide's "seven
    state champsionships" [sic].
  - Learning Support names "Chuck LaRusso, Director of Learning Services", matching S5.
  - **The Arts disagrees** (`src/data/artsPrograms/davidson-day.ts`): the header comment
    point 4 (~lines 35–39), the facilities row "The performance venue" (~line 101),
    `venueNote` (~line 142) and the first `ask` question (~line 337) all say no venue is
    named. The live Our Campuses page (S3) says "Yates Gymnasium is home to Patriot
    athletics, while Gordon Theater serves as a dedicated space for performances and
    community gatherings." The 2008 History slide says "Davidson Day's gym and auditorium
    opened for student use." User decision 4 fixes it in this plan.
- **Financial Aid & Tuition** (`DAVIDSON_DAY` in `src/data/financialAidReports.ts`) cites the
  990 page on ProPublica (FY2019–FY2025) but prints no endowment, net-assets, revenue or
  expense figure, so nothing there restates or contradicts the Finances card.
- **Colors.** Davidson Day's Learning Support section uses
  `{ brand: '#062042', gold: '#C41A3B' }` (`src/data/learningSupport/davidson-day.ts:62`);
  `brands.ts` has the badge blue `#1e5fd1`. The school's Fast Facts: "Colors Red, white and
  navy".

## Decisions

- **Plan name `addschoolglancedd`**, following the earlier plans' pattern.
- **Data only; no design step.** Every cell uses an existing icon and word chip; History
  uses one headed group, as Country Day's and Cannon's do. No design page, component, CSS or
  chrome key. The Arts fix changes data strings only.
- **Ratio: "8:1 only"** (user, 2026-12-16). Tile and cell print 8:1 (four live pages). The
  profile's "6:1 STUDENT-FACULTY RATIO" goes in a dev-only `verify` note.
- **Endowment: "Print 'None reported'"** (user, 2026-12-16). An Endowment cell with value
  `None`, from the 990's Part IV line 10 answer "No" (Schedule D Part V blank). It reads as a
  plain fact, with the same definition sentence the other schools use.
- **Welcome letter: "Counties only"** (user, 2026-12-16). A "Where families live" cell prints
  Mecklenburg and Iredell counties (S22). The letter's "80 faculty and staff" is a LEAD and is
  never printed (it shares a sentence with the superseded 545).
- **The Arts: "Fix it in this plan"** (user, 2026-12-16). See Step 8.
- **Enrollment is 565** (S1, S17). The welcome letter's 545 is out of date; `verify` note.
- **No graduates or alumni count is printed** (user, 2026-12-16, during the build: "its
  unclear what it is referring to and time period"). The only figure is a teacher's spoken,
  approximate "920" at the March 2025 25th-anniversary celebration. It was first drafted as a
  Students & Campus cell; it is removed, with no NOT STATED cell in its place, and a `verify`
  note says not to add it back. The tiles use the year founded and average class size (the
  skill's fill-in order: founded year, then class size).
- **History's 2024 entry carries the 2A Wells Fargo Cup and seven titles** (Claude's call,
  same report). It matches the ledger and Sports, and is registered as a dependent.
- **The typo in the 2024 slide ("champsionships") is not copied**: the entry paraphrases.
- **The 2011 girls' soccer titles are printed as the school marks them.** They predate the
  ledger (2020–21 on) and were not checked against the NCISAA; a `verify` note says so.
- **No re-enrollment by division, no "Financial report" cell, no section lead, no Ask card,
  no Families Who Stay card** (the area's settled rules).
- **The 990 is evidence for finances only.** Its 518 students, 177 employees, 70 volunteers
  and 15 voting board members are not printed. Revenue ($14,700,360) and expenses
  ($13,997,930) are recorded in the research, not printed (Cannon precedent). Liabilities
  ($9,583,408) are never printed (no-debt rule, user 2026-12-16).
- **Gateway Campus text avoids a dated groundbreaking.** The page said "late November or early
  December 2026", which may be past by the build. Print the opening year (fall 2028) and say
  only what the page says on the build day about the groundbreaking.
- **New `wells-fargo-cup` dependents entry** (trigger `src/data/wellsFargoCup.ts`), because
  History now restates a ledger place and no entry watches that file.

## Approvals needed

None. The user approved the area's design (2026-12-14), gave standing approval for any
school's data points (2026-12-14), and decided the four open questions on 2026-12-16 (see
*Decisions*). No new shape needs a drawing.

## Source material

- `source-material/school-at-a-glance/davidson-day/Davidson Day School - School at a Glance - Official Site Research.md`
  — new, written 2026-12-16, **uncommitted**. Step 3 commits and ingests it. Sources:
  davidsonday.org (S1–S30, including twelve History image slides), the School Profile
  2026-2027 PDF (S17, linked from the live College Counseling page; byte-identical to College
  Support's transcription), and the Form 990 for the fiscal year ending June 30, 2025 on
  ProPublica (S31).
- The Arts fix (Step 8) adds a dated Method entry to
  `source-material/the-arts/davidson-day/Davidson Day - The Arts - Arts Redesign Deep Research.md`
  citing S3; the re-ingest regenerates `src/content/the-arts/davidson-day.json`.

## Out of scope

- Compare rows (the area is deferred).
- Any Davidson Day card outside this area **except** The Arts' venue strings (Step 8) and, if
  dead, Sports' Our Campus source URL (Step 9).
- The Arts' other findings (no named arts faculty, no band or chorus): not re-checked here.
- College Support's profile citations: they already cite the live 2026–27 file.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancedd`.

2. **Freshness gate.** If the build day is not 2026-12-16, re-check in Claude in Chrome
   (davidsonday.org tab; see *Context* for the traps):
   - About (S1) Fast Facts: `565`, `8:1`, `14`, `Founded 1999`, `First Graduating Class 2009`;
     the founding paragraph (August 16, 1999; 54 students; ten teachers);
   - Our Campuses (S3): `15-acre`, `since 2007`, eight acres, Yates Gymnasium, Gordon
     Theater, Gateway fall 2028, 38,000 square feet; Gateway Campus (S4): the groundbreaking
     sentence (has it happened?);
   - Our Leadership (S5): the team, Andrew Griffith's and Liz McAlister's titles, the board
     officers and description;
   - the History page still holds the same twelve slides (compare file names
     `HistoryDates-1` … `-11`, `2HistoryDates`; a new slide means a new entry);
   - the College Counseling page still links the 2026–27 profile (S16 → S17) and its
     Total Enrollment `565`, Upper School `184`, Teaching Faculty `30`, `12` average Upper
     School class size, `6:1`, and the accreditation list;
   - the welcome letter (S22) counties sentence; the Davidson Day Fund page (S20);
   - ProPublica: is a newer 990 filed for Davidson Day (EIN 11-1976223)? If so, re-read Part I
     line 22 and Part IV line 10 and move the two Finances cells and their dates together.

   A moved figure: the live page wins, the data file follows it, and the change goes in
   *Implementation notes*. Add `### Re-verification <date> (/implement)` under the record's
   `## Method`.

3. **Commit and ingest the research record.**
   - Stage only the record's explicit path.
   - Run the `ingest-source-material` skill for topic `school-at-a-glance`, school
     `davidson-day`.
   - Expect: `src/content/school-at-a-glance/davidson-day.json`, a `davidson-day` entry under
     the topic in `src/data/schools.json`, and its `.claude/docs/school-at-a-glance/` note.
   - If `schools.json` comes back reordered, restore HEAD's order (memory: *Two-topic ingest
     reorders the manifest*), keeping its trailing newline. Revert any other school's
     regenerated note that changed only its date.
   - `npm run check:metrics`: no new unmatched subtopic.

4. **Confirm `colors`.** Start from the Learning Support pair
   `{ brand: '#062042', gold: '#C41A3B' }`. In Claude in Chrome, read the computed colors of
   davidsonday.org's headings, buttons and accents. Keep the pair if it matches the site (the
   Cannon and Charlotte Christian precedent) and record the values and elements in the
   header comment. Step 11 checks contrast in light and dark.

5. **Write `src/data/schoolGlance/davidson-day.ts`**, exporting
   `davidsonDay: SchoolGlanceProgram`.
   - **Header comment**, mirroring Cannon's:
     - the sources, how they were read (Chrome, same-origin fetch, the parsed-text trap,
       History read from twelve image slides), the profile (linked from College Counseling)
       and the 990;
     - **kept out on purpose:** every student's name (the 2003 slide prints a yearbook page,
       the homepage's Hall of Fame post names athletes, the 2020 slide shows a call grid);
       staff families (S25 describes the new assistant heads' families); any debt or
       liability figure and the strategic plan's "responsible debt management"; the 990's
       non-financial counts, revenue and expenses; the "1803 Mecklenburg Hwy" property
       tactic; the homepage's "35 teams. 13 sports. 37 team state championships." and "26
       AP courses" (other areas); the Niche "Best Place" line (third party, about the town);
       Early Childhood's "only independent school in Lake Norman …" (a comparison); the
       welcome letter's 545 and 80;
     - **restated from other areas (must match):** College Support's 184 Upper School
       students and the SACS/SAIS and memberships list; Sports' fifteen acres and 565;
       History's 2024 Wells Fargo Cup and seven titles (Cup ledger and Sports' point
       sources); History's 2008 gym and auditorium (The Arts, after Step 8);
     - the colors.
   - **Source constants**, `src()` helper with `BASE = 'https://www.davidsonday.org'` and the
     label prefix `davidsonday.org — `. One constant per S-key used, with the URL in the
     record's *Sources*: ABOUT (S1), HISTORY (S2), CAMPUSES (S3), GATEWAY (S4), LEADERSHIP
     (S5), HEAD (S6), MISSION (S7), PLAN (S8), PLAN_PROCESS (S9), ACADEMICS (S12),
     EARLY_CHILDHOOD (S13), COUNSELING (S16, label "College Counseling (links the profile)"),
     PEOPLE (S18), FUND (S20), WELCOME (S22), NEW_HEAD (S23), LEADERSHIP_26 (S24),
     ASSISTANT_HEADS (S25), NEW_MISSION (S26), ANNIVERSARY (S27), NEW_CAMPUS (S28);
     PROFILE (S17, label "davidsonday.org — School Profile 2026–2027 (PDF)"); TAX (S31,
     label "Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)",
     URL `https://projects.propublica.org/nonprofits/organizations/111976223/202611339349303721/full`).
     Every constant must be cited by at least one card; drop any that is not.
   - `colors` from Step 4.
   - **`stats`** (four, in this order):
     - `{ value: '565', label: 'students enrolled', note: 'age 2 through grade 12' }`
     - `{ value: '8:1', label: 'students per teacher', note: 'the school’s student-to-teacher ratio' }`
     - `{ value: '1999', label: 'year founded', note: 'opened as Acclaim Academy of Davidson' }`
     - `{ value: '14', label: 'average class size', note: 'students in a typical class' }`
   - **`size`**, Students & Campus. Headline: "Davidson Day enrolls 565 students, from age 2
     through grade 12, on a 15-acre campus in Davidson. It has 8 students per teacher, and
     its average class has 14." Cells, in this order:
     1. `users` "Students enrolled" `565`: "Age 2 through grade 12, from the school’s About page and its 2026–27 profile."
     2. `users` "Upper School students" `184`: "Students in grades 9–12, from the 2026–27 profile."
     3. `users` "Lower and Middle School students" notStated: "The school does not give enrollment below grade 9."
     4. `chart` "Students per teacher" `8:1`: "The school’s student-to-teacher ratio, from its About page. This is not the same as class size."
     5. `monitor` "Average class size" `14`: "From the school’s About page."
     6. `monitor` "Average class size, Upper School" `12`: "From the 2026–27 profile."
     7. `users` "Grades served" `Age 2–grade 12`: "Early Childhood, Lower, Middle and Upper School."
     8. `pin` "Campus" `15 acres`: "One campus at 750 Jetton Street in Davidson, its home since 2007. Eight acres are fields, playgrounds and woods by Lake Davidson."
     9. `pin` "Gateway Campus", `href` GATEWAY, `38,000 square feet`: "A second campus across the street at 131 Davidson Gateway Drive, expected in fall 2028. It will hold Upper School labs and the Diploma Distinctions program."
     10. `pin` "Where families live" `Mecklenburg and Iredell`: "Families come from towns in these two counties, from the Head of School’s welcome letter."
     11. `refresh` "Re-enrollment rate" notStated: "The school does not publish how many students return each year."

     (A twelfth cell, "Graduates" `920`, was removed at the user's request, 2026-12-16; see
     *Decisions*.)

     Sources: ABOUT, PROFILE, COUNSELING, CAMPUSES, GATEWAY, ACADEMICS, EARLY_CHILDHOOD,
     WELCOME.
     `verify`:
     - "Enrollment: the About page and the 2026–27 profile say 565; the Head of School's welcome letter (not in the site's menus) says 545. The live page wins."
     - "Ratio: four live pages say 8:1; the 2026–27 profile prints “6:1 STUDENT-FACULTY RATIO” with no division named (user, 2026-12-16: 8:1 only)."
     - "Average class size 14 (About) and 12 (profile, Upper School) are different scopes, not a conflict."
     - "No alumni or graduate count is carried (user, 2026-12-16). The only figure, a teacher's “approximate number” of 920 graduates at the March 2025 25th-anniversary celebration (news page), was removed as unclear in what it counts and over what period. Do not add it back."
     - "Upper School students (184) is also printed by College Support; the fifteen acres and 565 by Sports."
     - "Gateway Campus: S4 says “approximately 38,000 square feet”."
     If `Mecklenburg and Iredell` overflows its cell at 390 in Step 11, shorten the value to
     `2 counties` only if the user agrees; otherwise keep it.
   - **`faculty`**, The Faculty. Headline: "The Upper School has 30 teachers. The school does
     not say how many teach in all, or how many hold advanced degrees." Cells:
     1. `users` "Teaching faculty, Upper School" `30`: "Upper School teachers, from the 2026–27 profile."
     2. `users` "Teachers" notStated: "The school does not say how many teachers it has across all grades."
     3. `cap` "Advanced degrees" notStated: "The school does not give the share of teachers with an advanced degree."
     4. `clock` "How long teachers stay" notStated: "The school does not give average tenure or years of experience."

     Note: `{ strong: 'Teachers’ credentials.', text: 'Some teachers are certified in gifted education or hold National Board Certification. Some have been named Outstanding Teachers of the Year, and some hold or are working toward master’s degrees and PhDs.' }`
     (S18). Sources: PROFILE, COUNSELING, PEOPLE.
     `verify`:
     - "The directory's “117 constituents” mixes faculty and staff; it is not a faculty count and is not printed."
     - "The welcome letter's “80 faculty and staff” is a LEAD (user, 2026-12-16): it shares a sentence with the superseded 545."
     - "S18 gives no share of teachers with advanced degrees, only that some “hold or are pursuing” them."
   - **`governance`**, Accreditation & Leadership. Headline: "SACS and SAIS accredit Davidson
     Day. Andrew R. Bishop has led it since July 2024, and a volunteer Board of Trustees
     governs it." One group, entries in this order:
     - `accredited` "Southern Association of Colleges and Schools": "(SACS), named in the school’s 2026–27 profile."
     - `accredited` "Southern Association of Independent Schools": "An accrediting body for independent schools in the South (SAIS), named in the 2026–27 profile."
     - `member` "Associations": "NAIS, NCAIS, NCISAA, ERB, College Board, NACAC, SACAC and ACCIS, as listed in its 2026–27 profile."
     - `head` "Andrew R. Bishop, Head of School", `href` HEAD: "Head of School since July 1, 2024. The board chose him unanimously after a seven-month search. He held leadership roles at The Alexander Dawson School, Berwick Academy and Gould Academy."
     - `leader` "Division heads": "Liz McAlister leads Early Childhood and the Lower School. Andrew Griffith leads the Middle and Upper School."
     - `leader` "Assistant division heads": "Jeff Haddock, Assistant Head of Middle School, and Luke Diamond, Assistant Head of Upper School, began on July 1, 2026."
     - `leader` "Leadership Team": "Trent Brown, Director of Enrollment Management · Susan Cangianelli, Director of Human Resources · Megan Gray, Chief of Staff · Tia Hill, Director of College Counseling · Chuck LaRusso, Director of Learning Services · Jeremy Randazza, Director of Facilities · Chris Turner, Director of Athletics · Michael Smith, Director of Donor and Alumni Relations."
     - `board` "Board of Trustees": "A volunteer board of parents, alumni and community members governs the school. Paul Thompson chairs it, Melissa Nelson Tate is the immediate past chair and Mike Sass is treasurer. The school lists every trustee by name."
     - `mission` "The school’s mission", `href` MISSION: "“Together, we empower students to embrace challenge, live with character, and lead with purpose.” Announced in 2025 with four CORE values: Courage, Ownership, Resilience and Empathy."
     - `plan` "Moving Forward, Together", `href` PLAN: "The school’s five-year strategic plan, written during 2025–26. Its three pillars are Learning with Purpose, Growing with Character and Investing for the Future."

     Sources: PROFILE, COUNSELING, LEADERSHIP, HEAD, NEW_HEAD, LEADERSHIP_26, ASSISTANT_HEADS,
     MISSION, NEW_MISSION, PLAN, PLAN_PROCESS.
     `verify`:
     - "SACS and SAIS are named only in the 2026–27 profile PDF, which the live College Counseling page links; no HTML page names an accreditor (as for Cannon and Charlotte Latin, user-accepted)."
     - "The profile (created 2026-09-29) still calls Andrew Griffith “Head of Upper School”; the Leadership page and the 26-27 leadership news post say Head of Middle and Upper School from July 1, 2026."
     - "Michael Smith's role is from the 26-27 leadership post (S24) and the Supporting Davidson Day page; he is not on the Leadership page's team list."
     - "The board photo caption and the Board Membership list spell one trustee's first name differently; no trustee list is printed, so nothing to reconcile."
     - "The “Finance & Capital Allocation Committee Chair” heading carries no name."
     - "The assistant heads' news post describes their families; nothing about any family is carried."
     - "College Support also prints SACS, SAIS and the memberships."
   - **`finances`**, The School's Finances. Headline: "Davidson Day’s net assets were
     $12,756,183 on June 30, 2025, from its federal tax filing. The same filing reports no
     endowment." Cells:
     1. `bank` "Endowment" `None`: "An endowment is money a school invests and draws on each year. The school reports none on its federal tax filing (Form 990) for the year ending June 30, 2025."
     2. `bank` "Net assets" `$12,756,183`: "What the school owns minus what it owes, on June 30, 2025, from the same filing."
     3. `heart` "Davidson Day Fund", `href` FUND, notStated: "The school’s annual fund, which supports daily operations and programs. The school does not say how much it raises."

     Note: `{ strong: 'A second campus at no building cost.', text: 'Haversack Corporation, a company owned by a Davidson Day family, is building and outfitting Gateway Campus. The school pays no construction costs.' }`
     (S4, S28). Sources: TAX, FUND, GATEWAY, NEW_CAMPUS.
     `verify` (all mandatory):
     - "Endowment: Form 990 for July 2024 – June 2025 (TY 2024), submitted 2026-05-13, ObjectId 202611339349303721, EIN 11-1976223; Part IV, line 10 answered “No”; Schedule D, Part V blank. Read on ProPublica 2026-12-16 (user, 2026-12-16: print “None”)."
     - "Net assets: the same 990, Part I, line 22, end of year ($11,763,938 at the start)."
     - "Total liabilities ($9,583,408, Part I line 21) are left out on purpose: the user's no-debt rule (2026-12-16). So is the strategic plan's “responsible debt management”."
     - "Revenue ($14,700,360) and expenses ($13,997,930), Part I lines 12 and 18, are recorded in the research, not printed."
     - "The 990's 518 students, 177 employees, 70 volunteers and 15 board members are non-financial and not printed."
     - "The fund's giving levels (Visionaries Council $25,000 and above … Patriots Circle up to $499) are on its page and not printed."
   - **`history`**, History. Headline: "Davidson Day opened in 1999 as Acclaim Academy of
     Davidson, took its present name in 2001 and moved to Jetton Street in 2007. A second
     campus is expected in fall 2028."
     **Group 1** (no heading), year chips as printed:
     - `1999` "Acclaim Academy of Davidson opens", `href` HISTORY: "On August 16, 1999, 54 students and ten teachers begin classes at 412 Armour Street, in a converted factory. Lake Norman families founded the school."
     - `2000` "A new name": "The board approves the name Davidson Day School, and the school is incorporated."
     - `2001` "Davidson Day School": "Acclaim Academy is officially renamed. Ninety-five students are enrolled, from pre-kindergarten through eighth grade."
     - `2003` "The Upper School opens": "Its first ninth-grade class begins."
     - `2004` "Breaking ground on Jetton Street": "Work starts on the new campus at 750 Jetton Street."
     - `2007` "The move to Jetton Street": "The new campus opens for 2007–2008 with 330 students, from pre-kindergarten through 11th grade."
     - `2008` "A gym and an auditorium": "They open for student use. Today they are Yates Gymnasium and Gordon Theater."
     - `2009` "The first graduates": "Ten seniors graduate."
     - `2011` "The first team state championship": "Girls’ varsity soccer wins it, then the next two state titles."
     - `2020` "Learning from home": "In March the school moves to virtual learning for COVID-19. Classes return to campus in August."
     - `2024` "The 2A Wells Fargo Cup": "The school wins the NCISAA 2A Wells Fargo Cup and seven state championships."
     - `2024` "Andrew R. Bishop arrives": "He begins on July 1, in the school’s 25th-anniversary year."
     - `2025` "A new mission and CORE values", `href` MISSION: "Courage, Ownership, Resilience and Empathy."
     - `2025–26` "Moving Forward, Together", `href` PLAN: "The school community writes a five-year strategic plan."
     - `2026` "A new leadership structure": "The Middle and Upper School come under one head, with two new assistant heads and the school’s first Director of Donor and Alumni Relations."
     - `2028` "Gateway Campus", `href` GATEWAY: "A second campus is expected to open in the fall, across the street at 131 Davidson Gateway Drive." (Add one sentence on the groundbreaking only as the page states it on the build day.)

     **Group "Colors and mascot"**: `colors` "Red, white and navy": "The teams are the Patriots, and the mascot is Normy the Eagle." (S1; Country Day's shape.)

     Sources: HISTORY, ABOUT, CAMPUSES, GATEWAY, NEW_HEAD, LEADERSHIP_26, ASSISTANT_HEADS,
     NEW_MISSION, PLAN_PROCESS, NEW_CAMPUS, PROFILE.
     `verify`:
     - "The History page's timeline is twelve image slides with no text, alt text or captions; each year and sentence was read from the image."
     - "The 2003 slide prints a yearbook page of student names; none is carried."
     - "The 2024 slide says “seven state champsionships” [sic]; the entry paraphrases. It matches the Cup ledger (2A, 2023–24, place 1) and Sports' seven 2023–24 titles."
     - "The 2011–13 girls' soccer titles predate the Cup ledger (2020–21 on) and were not checked against the NCISAA archive."
     - "The founding factory is the “repurposed Liburdi Dimetrics Factory” (About, History text); the 1999 slide gives 412 Armour Street."
     - "No list of past heads of school, and no founder's name, is published."
     - "Yates Gymnasium and Gordon Theater are named on Our Campuses; the 2008 slide says only “gym and auditorium”."
   - **Before keeping each History entry**, run
     `grep -n -i -E "acclaim|armour|jetton|yates|gordon|gateway|2007|2008|2011|three-peat|wells fargo" src/data/*/davidson-day.ts src/data/*Programs/davidson-day.ts`
     and confirm no rendered card dates it differently (expected: Sports agrees; The Arts
     agrees after Step 8).
   - **Copy every figure char-for-char**: `565`, `184`, `8:1`, `14`, `12`, `30`,
     `15 acres`, `38,000 square feet`, `$12,756,183`, `2007–2008`, `2025–26`.
   - **Plain language** (grade 8–10). The plain-language hook runs on each edit; fix what it
     flags rather than allowlisting.

6. **Register the school.**
   - In `src/data/schoolGlance.ts`, import `davidsonDay` from `./schoolGlance/davidson-day.ts`
     and add `'davidson-day': davidsonDay` to `PROGRAMS` (alphabetical, after
     `charlotte-latin`). Update the comment above `PROGRAMS` to name all six schools and their
     plans.
   - In `src/data/schoolGlance/README.md`, add Davidson Day (2026-12-16, this plan) to the
     intro. In *Rules*, add its dependents beside the others': 184 Upper School students and
     SACS, SAIS and the memberships (College Support); the fifteen acres and 565 (Sports);
     History's 2024 Cup and seven titles (the Cup ledger and Sports); History's 2008 gym and
     auditorium (The Arts). Also note it is the first school whose Endowment cell is `None`,
     from the 990's Part IV line 10.

7. **Dependents registry** (`scripts/data_dependents.json`).
   - **`school-at-a-glance` entry:** widen the College Support review field ("… for Davidson
     Day: 184 Upper School students and the SACS, SAIS, NAIS, NCAIS, NCISAA, ERB, College
     Board, NACAC, SACAC and ACCIS list"); the Sports field ("… for Davidson Day: the fifteen
     acres, the 565 enrollment, and History's 2024 2A Wells Fargo Cup with seven titles");
     the Arts field ("… for Davidson Day: the 2008 gym and auditorium, named Gordon Theater").
     Add a review item: file `src/data/wellsFargoCup.ts`, field "the school's ledger rows
     (for Davidson Day: 2A, 2023–24, place 1)", why "School at a Glance History restates the
     Cup win (plan addschoolglancedd)".
   - **`college-support`**, **`sports`**, **`the-arts`** entries: widen each School at a
     Glance review field to name Davidson Day's cells (Upper School students, SACS/SAIS and
     Associations; Campus and the 2024 History entry; the 2008 History entry).
   - **New `wells-fargo-cup` entry**: id `wells-fargo-cup`, title "Wells Fargo Cup ledger
     (src/data/wellsFargoCup.ts)", triggers `src/data/wellsFargoCup.ts`, `auto: []` (a
     missing `auto` crashed the notifier once), review item `src/data/schoolGlance/<slug>.ts`
     "History entries that restate a Cup win or a season's title count (for Davidson Day:
     2024, the 2A Cup and seven titles)", commands `npm run check:cup`.
   - Run `npm run dependents` and confirm every new and widened item prints. Run the
     notifier's tests (`node --test scripts/notify_dependents.test.mjs` or its own runner).

8. **Fix The Arts' venue text** (`src/data/artsPrograms/davidson-day.ts`; user decision 4).
   - First re-read S3 (Our Campuses) and `/student-life/arts/performing-arts` in Chrome; if the
     arts page says more about Gordon Theater (seats, stage), record it and use it.
   - Facilities row "The performance venue" (~line 101). Replace the "No theater …
     published anywhere" sentences with the school's own fact, keeping the photo
     observations only if still true and useful: draft "The school names Gordon Theater as
     its space for performances and community gatherings, and Yates Gymnasium as the home of
     its athletics. Two catalog photographs show a musical staged on a built set in a
     gymnasium and a keyboard recital inside the art studio." Remove "Treat “is there a real
     theater?” as an open tour question."
   - `venueNote` (~line 142): draft "The school names Gordon Theater as its performance space.
     Catalog photographs also show a musical staged in a gymnasium and a recital in the art
     studio."
   - The first `ask` question (~line 337): rewrite to ask about Gordon Theater itself, e.g.
     "Ask to see Gordon Theater. How many seats does it have, and does it have stage lighting
     and a booth? Which shows are staged there and which in the gym?"
   - Header comment point 4 (~lines 35–39): correct it to say the school now names Gordon
     Theater on Our Campuses (2026-12-16).
   - Add `{ label: 'davidsonday.org — Our Campuses', url: 'https://www.davidsonday.org/about/our-campuses' }`
     (in the card's existing source shape) to the facilities card's `sources`.
   - Check the rest of the file for any other "no venue" restatement (`grep -n -i "venue\|theater\|auditorium"`)
     and fix it the same way. Check `src/data/metricValues.ts` for a Davidson Day venue cell
     (none found 2026-12-16).
   - Add `### Venue re-check 2026-12-16 (plan addschoolglancedd)` under `## Method` in
     `source-material/the-arts/davidson-day/Davidson Day - The Arts - Arts Redesign Deep Research.md`,
     quoting S3 with its URL, then re-run the `ingest-source-material` skill for `the-arts`,
     `davidson-day` (restore manifest order if needed).
   - No comparisons, plain language, American spelling (`theater` and `theatre` both fine).

9. **Sports' Our Campus URL.** In Chrome, open `https://www.davidsonday.org/about/our-campus`.
   If it does not land on the Our Campuses page, change the Sports source (~line 105 of
   `src/data/sportsPrograms/davidson-day.ts`) to `https://www.davidsonday.org/about/our-campuses`
   with label "davidsonday.org — Our Campuses". If it redirects, leave it and note so.

10. **Schema and floor.**
    - Update the area's dependents paragraph in `scripts/gen_data_schema.mjs` (~lines 1040–1056,
      the `w(...)` lines ending "campus from Summer Programs)."): add Davidson Day's, worded like
      the README line from Step 6.
    - `npm run schema`, then `npm run check:schema`.
    - The regenerated `.claude/docs/DATA-SCHEMA.md` must show Davidson Day in the area row of §1
      and a sixth column in every per-card table. It must also list the data points first carried
      here: Average class size (a figure, not NOT STATED), Average class size, Upper School;
      Gateway Campus; Teaching faculty, Upper School; Davidson Day Fund; the
      Assistant division heads entry; Moving Forward, Together; Red, white and navy. If one is
      missing, fix `scripts/gen_data_schema.mjs`, never the doc.
    - `npm run check:cardlink`: card titles are shared chrome; run `-- --update` only if asked.
    - `npm run coverage:floor` before and after. Expected: Davidson Day 9/13 → 10/13 areas and
      the printed bar ">= 9/13" → ">= 10/13". Record both in *Implementation notes*.

11. **Checks and browser.**
    - `npx tsc -b`, then `npm run build` (every chained gate; `check:moneytext` sees
      `$12,756,183`; `check:cup` runs).
    - `npm run check:plain`: 0 flagged in the new file and in the changed Arts strings.
    - `npm run check:spelling`, then `npm run check:consistency`, then `-- --report`: no new R8
      conflict on 565, 184, 15, 30 or the seven titles.
    - **Student-name check.** Grep the new data file, the ingested content JSON, the docs note,
      the record and the schema doc. Only adults in adult roles may be named (staff, trustees,
      the Head of School). Never paste a removed name into the plan, a commit or the PR.
    - **Real Chrome** (installed Chrome, headless; never wait on `networkidle`). Serve with
      `npm run build && npx vite preview` and open `/school/davidson-day/` with every card open,
      at 1280 light, 1280 dark and 390. Check:
      - Welcome Video → School at a Glance → Latest News, in the page and in the top group of
        the chips and the rail;
      - four tiles (`565`, `8:1`, `1999`, `14`); five cards two-up when closed, History across
        the last row;
      - NOT STATED chips 2 / 3 / 0 / 1 / 0 per card, with the legend on Students & Campus, The
        Faculty and The School's Finances only;
      - Accreditation & Leadership under "10 entries" and History under "17 entries", in scroll
        boxes;
      - the Gateway Campus, Andrew R. Bishop, mission, Moving Forward, Together, Davidson Day
        Fund, 1999, 2025, 2025–26 and 2028 links open the school's pages;
      - `None`, `$12,756,183`, `Mecklenburg and Iredell` and `38,000 square feet` render
        cleanly at 390 (no overflow in the cell);
      - the colors are legible in light and dark; no `verify` text in production; 0 horizontal
        overflow;
      - `#school-at-a-glance/history` lands on History and opens it;
      - The Arts card shows the Gordon Theater text and no "no venue is named" sentence
        anywhere on the page;
      - the other five schools' Glance sections are unchanged.

12. **Mobile audit.** `npm run audit:mobile` at its default scope (no render code changes, so
    no `--all`). Log to a file; never pipe through `tail`.

13. **Commit** explicit paths only, after `git status --short`. `/implement` opens the PR and
    flips the `INDEX.md` row to *English shipped*. In the PR body, mention the floor change
    from Step 10 and the Arts fix.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**
(The adversarial review runs at the end of Phase 1 as usual; it is not a step here.)

After the user's review, if it surfaces a bug and the fix is verified, check whether
`DATA-SCHEMA.md` needs a rule for it (through `scripts/gen_data_schema.mjs`). If it does not,
say so explicitly.

### Phase 2 — Every other locale

Only after the user confirms the English. Research prose only, for every locale in
`PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar. No chrome key is
added, so `src/locales/*.json` do not change. Two topics: `school-at-a-glance` (the new
school) and `the-arts` (the changed venue strings).

1. **Splice, never re-extract.** For each locale run
   `node scripts/i18n_splice_work.mjs --topic school-at-a-glance --lang <code>` and
   `node scripts/i18n_splice_work.mjs --topic the-arts --lang <code>` (read its usage first).
   Expect "kept" for every shipped unit, "added" for Davidson Day's Glance units and for the
   rewritten Arts strings, and "dropped" only for the Arts strings Step 8 replaced (check each
   dropped stamp is one of them; any other drop means a misconfigured extract: stop).

2. **Translate** the added units. Follow `.claude/docs/prose-translation-architecture.md` and
   the *School at a Glance* sections of `src/data/overlays/NOTES.md` (from ~line 3766, with the
   later schools' *added* paragraphs). Specific to this school:
   - **Figures are char-for-char:** `565`, `184`, `8:1`, `14`, `12`, `30`,
     `$12,756,183`, `1999`, `2007–2008`, `2025–26`, `131`, `750`, `412`. For `15 acres`,
     `38,000 square feet`, `Age 2–grade 12` translate the words and keep the figure; never
     convert a unit (acres and square feet stay); never regroup (`check:sepdrift`).
   - **`None`** (Endowment value) is translated as the plain word "none" in each language.
   - **Proper names stay in English:** Acclaim Academy of Davidson, Davidson Day School,
     Armour Street, Jetton Street, Davidson Gateway Drive, Gateway Campus, Lake Davidson, Yates
     Gymnasium, Gordon Theater, Haversack Corporation, Davidson Day Fund, Moving Forward,
     Together (with a gloss, as Latin's "Vision2020"), Learning with Purpose / Growing with
     Character / Investing for the Future (glossed), Diploma Distinctions, Wells Fargo Cup,
     NCISAA, The Alexander Dawson School, Berwick Academy, Gould Academy, every acronym (SACS,
     SAIS, NAIS, NCAIS, NCISAA, ERB, NACAC, SACAC, ACCIS), and the mascot name Normy the
     Eagle. `Mecklenburg and Iredell`: keep the county names, translate "and".
   - **CORE values**: keep the acronym; translate Courage, Ownership, Resilience and Empathy
     with the English word in parentheses where the acronym would otherwise be lost (follow
     how NOTES.md handled earlier value lists).
   - **The mission** is translated as a quote, meaning whole.
   - **Area names in prose** use that locale's `topics.<slug>` (memory: *Phase 2 translator
     brief gaps*).
   - **RTL:** the period in `Andrew R. Bishop` is handled at render by `keepLatinPunctuation()`;
     never add a bidi mark to data.
   - **Parallel translators** each get their own scratch directory.

3. **Build the overlays** `src/data/overlays/school-at-a-glance.<lang>.json` and
   `src/data/overlays/the-arts.<lang>.json` from the work files, applied by stamp.

4. **NOTES.md.** Under the School at a Glance section, add a dated *Davidson Day added*
   paragraph (unit count, keeps, catches, soft spots), and one line for the Arts venue units.

5. **Design project.**
   - `list_files` on the project (slug `61c27c59-5840-4642-8db0-3a225d662262`). If it fails,
     stop and ask the user to reconnect the Claude artifacts connector.
   - Re-capture *Home* (area counts move) per `.claude/docs/design-sync.md`
     (`design:capture` → `publish_files` → `design:verify`).
   - If the project has a Davidson Day school page or a Davidson Day Arts view, re-capture it;
     otherwise note that it has none. The Glance section pages are unchanged (no new shape).
   - Add a refresh note to `As Built - Index.md` if it lists captures; update
     `design-sync.md`'s School at a Glance coverage table to six schools.

6. **Commit, push, and flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| `source-material/school-at-a-glance/davidson-day/Davidson Day School - School at a Glance - Official Site Research.md` | new (written 2026-12-16, committed in Step 3) |
| `src/content/school-at-a-glance/davidson-day.json`, `src/data/schools.json`, `.claude/docs/school-at-a-glance/**`, `.claude/docs/INDEX.md` | regenerated by the ingest |
| `src/data/schoolGlance/davidson-day.ts` | new: the data file |
| `src/data/schoolGlance.ts` | edit: import, `PROGRAMS`, comment |
| `src/data/schoolGlance/README.md` | edit: intro line, dependents line |
| `src/data/artsPrograms/davidson-day.ts` | edit: venue row, `venueNote`, first Ask question, header comment, source |
| `source-material/the-arts/davidson-day/Davidson Day - The Arts - Arts Redesign Deep Research.md`, `src/content/the-arts/davidson-day.json`, `.claude/docs/the-arts/**` | Method entry; regenerated by the ingest |
| `src/data/sportsPrograms/davidson-day.ts` | edit only if the Our Campus URL is dead (Step 9) |
| `scripts/data_dependents.json` | edit: widened fields in four entries, one new review item, a new `wells-fargo-cup` entry |
| `scripts/gen_data_schema.mjs` | edit: the area's dependents paragraph |
| `.claude/docs/DATA-SCHEMA.md` | regenerated (`npm run schema`) |
| `scripts/card_link_names.json` | only if `check:cardlink` asks for `--update` |
| `src/data/overlays/school-at-a-glance.<lang>.json`, `src/data/overlays/the-arts.<lang>.json` (9 each) and their work files | Phase 2 |
| `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean
- [ ] `npm run build` green (every chained gate, `check:schema`, `check:cardlink`, `check:live`, `check:moneytext`, `check:cup` included)
- [ ] `npm run check:metrics`: no new unmatched subtopic
- [ ] `npm run check:plain`: 0 flagged in the new file and the changed Arts strings; `npm run check:spelling` passes
- [ ] `npm run check:consistency` passes; `-- --report` shows no new conflict on the shared facts
- [ ] `DATA-SCHEMA.md` lists Davidson Day and every data point in Step 10
- [ ] `npm run dependents` prints the new entry and widened items; the notifier tests pass
- [ ] Student-name check on every new and generated file: clean
- [ ] Browser check (Step 11), every item, including The Arts' venue text
- [ ] `npm run audit:mobile` (default scope) passes
- [ ] `npm run coverage:floor` before and after, recorded

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `python3 scripts/check_figures.py --topic school-at-a-glance` and `--topic the-arts` (per
      its usage), and `npm run check:sepdrift -- --lang <code>` for all nine
- [ ] `npm run check:digits`: review every finding (`8:1`, `2007–2008`, `2025–26`, `$12,756,183` survive everywhere)
- [ ] `npm run i18n:leaks -- --lang <code>`: nothing left in either topic but documented keeps
- [ ] A script scan that each work file holds its own script; `check_work_integrity.mjs` at HEAD
- [ ] Hand spot-check in es and hi
- [ ] Real Chrome, every card open: es, hi, fa at 1280; fa and ar at 390. Year spans read in
      order in RTL, `None` is translated, The Arts' venue text is translated, no English
      sentence remains, 0 overflow
- [ ] `npm run audit:daterender` and `npm run audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| The Gateway groundbreaking date passes or the opening year moves before the build | Step 2 re-reads S4; the cell and History print only what the page says that day |
| A newer 990 is filed (it would move both Finances cells, and might report an endowment) | Step 2 checks ProPublica; both cells and their dates move together; if Part IV line 10 turns "Yes", print the Schedule D figure as the other schools do |
| A new History slide or a removed one | Step 2 compares the slide file names |
| The Cup ledger is corrected for 2023–24 | The new `wells-fargo-cup` dependents entry flags History |
| A name slips in from the 2003 slide, the Hall of Fame post or a news post | Step 11's name check; the record already withholds them |
| `Mecklenburg and Iredell` is too long for a figure cell at 390 | Step 11 checks it; shortening needs the user's OK |
| The `/add-school` area bar rises by one (Davidson Day is the floor school) | Expected; recorded in Step 10 and the PR body |
| The Arts rewrite drops a still-true finding about the photos | Step 8 keeps the photo observations and changes only the "no venue named" claims |

## Open questions

- None open. If the build day's re-verification (Step 2) finds a moved figure, the live page
  wins and the change goes in *Implementation notes*.

## Implementation notes

### Phase 1 — English (2026-12-16)

- **Freshness (Step 2):** the build day is the plan's date, so the re-check was not needed.
  The pages the build relied on were still read in Claude in Chrome the same day: Our
  Campuses (Gordon Theater, Yates Gymnasium), Gateway Campus (groundbreaking still "late
  November or early December 2026", construction "in earnest in early 2027"), Our Leadership,
  Early Childhood and the performing-arts page. The first four are recorded under the
  School at a Glance record's new `### Re-verification 2026-12-16 (plan addschoolglancedd,
  implement)`; the performing-arts page is in the Arts record's `### Venue re-check
  2026-12-16 (plan addschoolglancedd)`.
- **Colors (Step 4):** the Learning Support pair stays. davidsonday.org paints `#062042` on
  its section headings (`h2.fsElementTitle`) and `#C41A3B` on its search and solid primary
  buttons. Checked legible at 1280 light and dark.
- **Graduates cell removed (user, 2026-12-16, during the build).** The `920` graduates cell
  and its `ANNIVERSARY` source constant were removed at the user's request ("its unclear what
  it is referring to and time period"), with no NOT STATED cell in its place; a `verify` note
  says not to add it back. The plan's *Decisions* and Step 5 were updated to match. Students &
  Campus has 11 cells.
- **Deviations from Step 5, each small:**
  - `EARLY_CHILDHOOD` is also cited by Accreditation & Leadership: the Early Childhood page is
    where "Head of Early Childhood & Lower School Liz McAlister" is printed (the Leadership
    page says "Head of Lower School"). A `verify` note gives both; the quote is in record K27.
  - The 2028 History entry adds "Construction is planned to begin in early 2027." (the page's
    own wording on the build day). The dated groundbreaking is left out; a `verify` note
    records it.
  - The Gateway `verify` note names both pages' wording ("approximately 38,000" vs "38,000").
- **Step 8 (The Arts):** the performing-arts page names no venue and gives no seat count, so
  the rewrite cites Our Campuses only (added to the enrichment and theatre cards' sources).
  The venue row was reworded once more to pass the plain-language rule (grade 12.9 → clean).
  The research record keeps its older "NOT FOUND" sections as history; its new Method entry
  supersedes them. The ingest left `src/content/the-arts/davidson-day.json` unchanged (the
  Method entry is not part of the content slice); only the docs note changed.
- **Ingest:** both ingests reordered `schools.json`; HEAD's order was restored (+15 lines,
  the one new matrix row and document). Date-only rewrites of other schools' notes were
  reverted. So was a regenerated `the-arts/gaston-day.md` that picked up a committed but
  never-ingested 2026-12-07 re-verification: outside this plan, and it changes no rendered
  content. It will land on the next Arts ingest.
- **Step 9 (Sports URL):** `https://www.davidsonday.org/about/our-campus` returns HTTP 404
  (not a redirect), so Sports now cites `/about/our-campuses`. The Sports research record
  still quotes the old URL as it read it then.
- **Step 10 (schema):** `DATA-SCHEMA.md` shows Davidson Day's column and every listed data
  point except one by name: the generator prints a **headed** History group as a count
  ("Group: Colors and mascot · 1 entries"), the same way it prints Country Day's "Seal,
  motto and colors". The plan's expectation that "Red, white and navy" appears by name was
  wrong for that shape. The generator was not changed, because listing headed-group entries
  would also expand Cannon's eight heads, Latin's 21 board chairs and Country Day's 16 heads.
- **Coverage floor (Step 10):** Davidson Day 9/13 → **10/13** areas (34/46 Compare rows
  unchanged, 73%). The script's derived `/add-school` bar is now ">= 34/46 Compare rows and
  >= 10/13 research areas" (it was ">= 9/13"). `check:cardlink`: ok, no update needed.
- **`check:live` is red in Phase 1, as expected.** It names exactly the Arts stamps this
  plan changed, in all nine locales: the three Step 8 venue strings (`1ace0f9e`, `169aa37d`,
  `9e0f293f`) and the two the review's pass 1 fixed (`10d1c0b1`, `d1f75dd2`: the ladder
  headline and the Lower School art-studio row). Phase 2 re-splices all five. Every gate after it in the build chain was run on its own and passed:
  `check:chrome`, `check:runtime`, `check:moneytext` (10,461 strings), `check:dates`,
  `check:spans`, `check:news`, `check:photos`, `check:cardlink`. The gates before it passed
  inside the build (`check:schema`, `check:spelling` 0, `check:cup`, `check:consistency`
  R1–R7 and R9–R16 clean). Same precedent as `addschoolglancecc`.
- **Checks:** `tsc -b` clean. `check:plain` 0 flagged in both changed files. R8 shows no new
  conflict (565 agrees with Sports; 518 is verify-only). `check:metrics`: no new unmatched
  subtopic. The notifier tests pass (8/8) and `npm run dependents` prints the new
  `wells-fargo-cup` entry and every widened item. Student-name check on the data file,
  content JSON, docs note, record and schema doc: only staff, trustees and institutions.
- **Browser (Step 11, headless installed Chrome, every card open, 1280 light/dark and 390):**
  Welcome Video → School at a Glance → Latest News in the page and the rail; tiles 565 · 8:1
  · 1999 · 14; five cards two-up closed with History across the last row (one column at
  390); NOT STATED 2 / 3 / 0 / 1 / 0 with the legend on the three grid cards only; "10
  entries" and "17 entries" scroll boxes; all ten links go to the school's pages; `None`,
  `$12,756,183`, `38,000 square feet` and `Mecklenburg and Iredell` stay inside their cells
  (the counties wrap to two lines at 1280, no overflow); 0 horizontal overflow; no verify
  text; `#school-at-a-glance/history` opens History in view; The Arts shows the Gordon
  Theater text and no "no venue" sentence; the other five schools' tiles and card counts are
  unchanged.
- **`audit:mobile`** (default scope: 6 pages, the Glance areas and Davidson Day's changed
  Arts and Sports cards, 320/360/390): 0 broken, 0 page overflow. Three Sports tables scroll
  sideways inside their own boxes (by design).

### Phase 2 — 2026-12-16

- **The user approved the English** and asked for Phase 2 in a fresh window. Phase 2 is not
  reviewed (`/implement` step 5b).
- **Splice (P2-1):** `school-at-a-glance` 573 kept, 80 added (973 words), 0 dropped per locale.
  `the-arts` 1,193 kept, 5 added, 5 dropped: exactly the five stamps Phase 1 named
  (`d1f75dd2` → `63326994`, `10d1c0b1` → `369d8429`, `1ace0f9e` → `6c00f2a9`, `169aa37d` →
  `bd812366`, `9e0f293f` → `f3cbc524`).
- **Translate (P2-2):** one translator per locale, each in its own scratch folder, wrote a
  stamp→translation map for the 85 units; the maps were applied centrally by `of` after a scan
  (stamp set, every English digit run present, no added digit, no bidi mark, own script only).
  The Arts units are minimal edits of the shipped translations.
- **Caught at apply:** ar wrote "25th-anniversary" as a word only; it now carries the digit gloss
  `(25)`, as the house ordinals do.
- **Overlays (P2-3)** rebuilt for both topics in all nine locales. **NOTES.md (P2-4):** a dated
  *Davidson Day added* paragraph with the keeps, the Arts stamps, the catch and soft spots.
- **Design project (P2-5):** `list_files` worked. The project has no Davidson Day school page and
  no Davidson Day Arts view (`Arts Section Redesign` shows Providence Day). `app-css/` is
  unchanged (all four chunk hashes match). *Home* was re-captured at `6cb25d91` (Davidson Day 11
  research areas, 599 source documents) and verified byte for byte. `As Built - Index.md` gained
  a refresh note; `design-sync.md`'s coverage now lists six schools.
- **Checks:** `npm run build` green across every chained gate; `check:live` is green again now
  that the five Arts stamps resolve. `check_figures.py` (both topics) and `check:sepdrift` clean
  in all nine; `check:digits` 765 units, 0 to review (`8:1`, `2007–2008`, `2025–26`,
  `$12,756,183` intact). `check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:currency`,
  `check:money`, `check:spans` pass. `i18n:leaks` shows only keeps in the new units: `15 acres`
  in es and fr, `Davidson Day Fund` bare in fa and ar (as their Latin Fund); its Arts flags are
  on units this plan did not touch. `check_work_integrity.mjs` counts the splice growth and the
  replaced Arts stamps as violations, as every earlier splice did; the central script scan stood
  in for it. Hand spot-check in es and hi.
- **Browser (headless Chrome, every Glance and Arts card open):** all nine locales (es, hi, fa,
  fr, it, te at 1280; fa, ar, bn, ht at 390): five translated cards, 0 overflow, no verify text,
  no bare `None`, The Arts' venue text translated, 0 of 10 year spans out of order in fa and ar.
  `audit:daterender` and `audit:mobile` at default scope (no render-code change) pass.

### Adversarial review 2026-12-16

- **Pass 1** (commit reviewed `4c66919a`): 9 found, 7 confirmed, 2 rejected, 7 fixed, 0
  declined.
  - #1 (R1) must-fix, The Arts ladder headline still said "no named arts facility": fixed.
  - #2 (R3) must-fix, Step 10 expected "Red, white and navy" by name in `DATA-SCHEMA.md`:
    fixed by recording the deviation above (the generator prints headed groups as a count).
  - #3 (R2) should-fix, The Arts Lower School row said the art studio "is the only arts room
    the school names publicly": fixed ("the Lower School’s own arts room").
  - #4 (R5) should-fix, McAlister's Early Childhood title was not quoted in the record:
    fixed (S13 quote in K27, re-ingested).
  - #5 (R6) minor, Haversack "is building" against construction from early 2027: fixed ("is
    paying to build and outfit").
  - #6 (R7) minor, the endowment definition said "a school": fixed ("the school").
  - #7 (R8) minor, the SACS entry text started with "(SACS)": fixed (Providence Day's
    wording plus the profile citation).
  - R4 rejected: Implementation notes are written after the review; they now cover it.
  - R9 rejected: Sports' 2019–20 Cup is not a contradiction, and a 2020 History entry has no
    source on the school's History page.
- **Pass 2** (fix diff `4c66919a..9f9beae5`): 1 found, 1 confirmed, 0 rejected, 1 fixed, 0
  declined. #1 minor, the Freshness note claimed two readings were recorded in a section
  that lacked them: fixed (S5 line added; performing-arts reading pointed to the Arts record).
- **Pass 3** (fix diff `9f9beae5..c1c99366`): 0 found.
- **Pass 4:** skipped, because nothing was fixed or changed after pass 3.
- Fixed, not re-reviewed: none. Open: none.
