---
name: addschoolglancecannon
title: Add Cannon School to School at a Glance (four tiles, five cards), English first
status: implemented
phases: 2
created: 2026-12-16
branch: feat/addschoolglancecannon
prs: [591]
---

# Add Cannon School to School at a Glance

## Goal

Give Cannon School's page the School at a Glance section that Charlotte Country Day,
Charlotte Latin, Providence Day and Charlotte Christian already have: four stat tiles and
five cards (Students & Campus, The Faculty, Accreditation & Leadership, The School's
Finances, History). Everything comes from Cannon's own pages and its 2026–27 profile. Only
the endowment and net assets come from its own Form 990. It is the area's fifth school. It works when the section renders on `/school/cannon/` between
the Welcome Video and Latest News, every figure matches its cited page, and all nine prose
locales carry it.

## Context

- **The area is built.** Registry, types and overlay loader: `src/data/schoolGlance.ts`
  (`SCHOOL_GLANCE_CARDS`, `GlanceIcon`, `GlanceWord`, `PROGRAMS`). One file per school in
  `src/data/schoolGlance/<slug>.ts`; rules in `src/data/schoolGlance/README.md`. The
  component, placement, tables of contents, scroll boxes (more than six entries), two-up
  layout (`glanceCardIsWide`) and NOT STATED legend are all built in. A new school is
  **data only**: no component, CSS or chrome key.
- **Mirror `src/data/schoolGlance/charlotte-christian.ts`** (plan `addschoolglancecc`, the most
  recent and most reviewed): its header comment (sources, what was kept out, the restated
  dependents, the colors), its `src()` helper and source constants, and its card shapes.
  Charlotte Latin's file (`charlotte-latin.ts`) is the model for History's headed groups
  ("Heads of School", "Motto and core values") and for an accreditor named only in a profile
  PDF.
- **Conventions from the shipped files** (follow them): Alumni cells use icon `globe`;
  re-enrollment `refresh`; class size `monitor`; campus `pin`; grades served `users`;
  advanced degrees `cap`, titled "Advanced degrees, Upper School" for a division figure; the
  annual fund `heart`.
- **Research record** (written 2026-12-16 by `/school-at-a-glance`, uncommitted):
  `source-material/school-at-a-glance/cannon/Cannon School - School at a Glance - Official Site Research.md`.
  Sources K1–K26, every quote with its URL, *Stated two ways*, *Not found*, *LEADs*, the
  user's decisions and the re-verification. **Every figure the data file prints must trace to
  it.**
- **cannonschool.org is a Finalsite site** behind a Cloudflare challenge: read it only in
  Claude in Chrome (a same-origin `fetch()` inside a cannonschool.org tab works). The
  homepage's fast-fact figures sit in `section.fsElement > header h2`: a parser that strips
  `<header>` loses them (that happened during research). The History timeline is an accordion
  (`section.fsPanel`, header = year, content = text): read the pairs from the live DOM.
- **Off Compare** (`COMPARE_DEFERRED_TOPICS`), so no Compare cells. **Counted in the
  `/add-school` area floor**, so Cannon gains one area.
- **Facts other areas also state** (checked 2026-12-16; all agree):
  - College Support (`src/data/collegeSupportPrograms/cannon.ts`): "421 Upper School students"
    (~line 782) and "**SAIS** accreditation; NAIS, NCAIS, CSEE, **ACCIS**, NACAC and SACAC"
    (~line 729).
  - The Arts (`src/data/artsPrograms/cannon.ts` ~line 55): "A purpose-built 2014 performing
    arts center" (the Cindric Performing Arts Center).
  - Summer Programs (`src/data/summer/cannon.ts` ~line 505): "the school’s 65-acre Coddle
    Creek campus".
  - Sports names the Randy Marion Family Field House, the Andrews Strength & Conditioning
    Center and the "Hill Grimmett Multipurpose Center" with no year. No conflict. History uses
    the school's campaign-list name, "Hill Grimmett Multipurpose Athletic Center".
  - No rendered Cannon card says "not published" about anything this section prints (grep
    2026-12-16).
- **Financial Aid & Tuition and the 990.** Cannon's *rendered* Financial Aid card is
  `CANNON` in `src/data/financialAidReports.ts`, and it says nothing about the 990. The Deep
  Dive transcript (`src/content/financial-aid-tuition/cannon.json`, subtopic "Deep Dive
  Report") records the 990's revenue and expenses for fiscal 2022–2025. It also has a
  "RETRIEVAL LIMIT" note saying the 990 schedules "block automated read[ing]". **That
  transcript never renders:** `SchoolDetail.tsx` (~line 1075) swaps the `in-depth-report`
  card's body for `FinancialAidReportCard`. So no parent sees either. Never write that
  Financial Aid "prints" a 990 figure: it only records it in research (the lesson of
  `addschoolglancecc` review pass 2).
- **Colors.** Cannon's Learning Support section uses `{ brand: '#87212e', gold: '#e39e25' }`
  (`src/data/learningSupport/cannon.ts:75`, "maroon and gold, from cannonschool.org's theme
  CSS"); `brands.ts` has `#8a2433`.

## Decisions

- **Plan name `addschoolglancecannon`.** It follows the four earlier plans' pattern.
- **Data only; no design step.** Every cell uses an existing icon and word, and History uses
  headed groups as Latin's and Country Day's do. So no new design page, component, CSS or
  chrome key.
- **Name SAIS** on the Accreditation card, cited to the 2026–27 profile PDF (user,
  2026-12-16: "Name SAIS", the same as Charlotte Latin on 2026-12-15). Cannon's web pages say
  only "nationally accredited"; a `verify` note says so.
- **Average class size stays NOT STATED** (user, 2026-12-16: "Keep NOT STATED"). The 2025–26
  fact sheet's section sizes are a LEAD and are never printed.
- **Enrollment is 1,057**, from the live homepage. The profile's newest revision (R9,
  2026-12-09) says 1,055 and History "over 1,050". A two-student gap is not parent-facing, so
  it is a `verify` note only. This follows Country Day's 1,745 vs 1,746 (user, 2026-12-14).
- **Bus routes 14** (homepage) over the Transportation page's "a dozen". The homepage gives
  the specific figure; `verify` note.
- **Re-enrollment is a NOT STATED cell**, paired with Alumni at the end of Students &
  Campus, as Latin and Providence Day do. No rate is published, so the year founded takes the
  third tile slot.
- **`35.5%` is printed as the school prints it**, following Charlotte Christian's `92.1%`
  (user, 2026-12-16).
- **Revenue and expenses are not printed.** They stay with Financial Aid & Tuition's
  research, as Charlotte Christian's did. The 990's liabilities are never printed (no-debt
  rule, user 2026-12-16).
- **The 990's non-financial figures are not evidence** (416 employees, 75 volunteers, 19 board
  members, "founded in 1968"). The 990 is the secondary source for finances only.
- **The "RETRIEVAL LIMIT" note needs no fix.** Unlike Providence Day's (plan
  `addschoolglancepd`), it sits in an unrendered transcript, so nothing on the page
  contradicts the new Endowment cell.
- **Unverified names are withheld.** Several endowed funds and a 2010 reading garden are named
  for people whose role the site does not state. They are left out (the student-name rule:
  "If you cannot show that a person is an athlete or an adult, leave the name out"). So
  The Faculty's note names only the Helfrich Family Endowment.
- **The heads of school go in their own group, with start years only**, as the school prints
  them. The school gives no end years, so none are derived.

## Approvals needed

None. The user approved the area's design (2026-12-14) and gave standing approval for any
school's data points (2026-12-14). They decided the two open questions on 2026-12-16 (see
*Decisions*). No new shape needs a drawing.

## Source material

- `source-material/school-at-a-glance/cannon/Cannon School - School at a Glance - Official Site Research.md`
  — new, written 2026-12-16, **uncommitted**. Step 3 commits and ingests it.
  Sources: cannonschool.org (K1–K24), the 2026–27 Profile R9 PDF (K20), and the Form 990 for
  fiscal year ending June 30, 2025 on ProPublica (K25). The 2025–26 fact sheet (K26) is a LEAD.

## Out of scope

- Compare rows (the area is deferred).
- College Support's profile citations. It cites the older profile URLs (`PROFILE_2526` and the
  `v1791909516` file), but both live links now open revision R9
  (`…/v1796851491/…/teszeousb1hhjiwgiz50/2026-2027_Student_Profile_R8_.pdf`, enrollment
  1,055). Leave it for `/site-recheck`; mention it in the PR.
- The Financial Aid Deep Dive transcript's "RETRIEVAL LIMIT" note (never renders; see
  *Decisions*).
- Any Cannon card outside this area.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancecannon`.

2. **Freshness gate.** If the build day is not 2026-12-16, re-check in Claude in Chrome, from
   a cannonschool.org tab (see *Context* for the parser trap):
   - the homepage fast facts (`1,057`, `13:1`, `85%`, `65`, `14`);
   - History (the 22 accordion panels; "over 1,050"; "eighth Head of School");
   - Leadership & Boards (team and board officers) and Mike Drew's profile pop-up
     ("Effective July 1, 2024");
   - the Nixon story (Assistant Head of School), the Head of School message ("more than
     2,000 alumni"), First and Second Grade (the full-time assistant);
   - The Cannon Fund, A Flourishing Future ($4.3 million; the past-projects list), Arts
     Facilities ($7.4 million), Endowment;
   - the Gratitude Report story (`$1,429,056`, `$697,338`, `$620,267`, 95% of `$650,000`,
     half, 51%, 100%);
   - that the college-representatives page still links the 2026–27 profile, and its STUDENTS,
     FACULTY and accreditation blocks.

   A newer profile, a new 990 on ProPublica, or a changed fast fact: the live page wins, the
   data file follows it, and the change goes in *Implementation notes*. Add
   `### Re-verification <date> (/implement)` under the record's `## Method`.

3. **Commit and ingest the research record.**
   - Stage only the record's explicit path.
   - Run the `ingest-source-material` skill for topic `school-at-a-glance`, school `cannon`.
   - Expect three outputs: `src/content/school-at-a-glance/cannon.json`, a `cannon` entry
     under the topic in `src/data/schools.json`, and its `.claude/docs/school-at-a-glance/`
     note.
   - If `schools.json` comes back reordered, restore HEAD's order (memory: *Two-topic ingest
     reorders the manifest*), keeping its trailing newline. Revert any other school's
     regenerated note that changed only its date.
   - `npm run check:metrics`: no new unmatched subtopic.

4. **Confirm `colors`.** Start from the Learning Support pair
   `{ brand: '#87212e', gold: '#e39e25' }`. In Claude in Chrome, read the computed colors of
   cannonschool.org's headings and buttons. Keep the pair if it matches the site (Charlotte
   Christian's precedent), and record the values and elements in the header comment. Step 9
   checks contrast in light and dark mode.

5. **Write `src/data/schoolGlance/cannon.ts`**, exporting `cannon: SchoolGlanceProgram`.
   - **Header comment**, mirroring Charlotte Christian's:
     - the sources, how they were read, and the 990;
     - kept out on purpose: every student and graduate name, staff emails, the Gratitude
       story's comparison of alumni giving with other schools, unverified fund names,
       revenue and expenses, debt, the 2025–26 fact sheet;
     - restated from other areas (must match): College Support's 421 and the SAIS and
       memberships list, The Arts' 2014 Cindric center, Summer Programs' 65 acres;
     - the colors.
   - **Source constants**, `src()` helper with `BASE = 'https://www.cannonschool.org'` and
     the label prefix `cannonschool.org — `. Use the URLs in the record's *Sources*:
     - pages: HOME (K1), ABOUT (K2), HISTORY (K3), LEADERSHIP (K4), HEAD_MESSAGE (K5),
       NIXON (K6), FIRST_GRADE (K8), SECOND_GRADE (K9), CANNON_FUND (K10), FLOURISHING (K11),
       GRATITUDE_STORY (K12), GRATITUDE (K13), ENDOWMENT (K14), ARTS_FACILITIES (K16),
       COMPLETION (K17), CAMPAIGN_LAUNCH (K18), COLLEGE_REPS (K19);
     - PROFILE (K20, label "cannonschool.org — 2026–27 Profile (PDF)");
     - TAX (K25: label "Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit
       Explorer)", URL
       `https://projects.propublica.org/nonprofits/organizations/560935064/202611289349301221/full`).

     Every constant must be cited by at least one card.
   - `colors` from Step 4.
   - **`stats`** (four, in this order):
     - `{ value: '1,057', label: 'students enrolled', note: 'junior kindergarten through grade 12' }`
     - `{ value: '13:1', label: 'students per instructor', note: 'the school’s student-to-instructor ratio' }`
     - `{ value: '2,000+', label: 'alumni', note: 'Cannon’s graduates' }`
     - `{ value: '1969', label: 'year founded', note: 'opened as Cabarrus Academy' }`
   - **`size`**, Students & Campus. Headline: "Cannon enrolls 1,057 students, from junior
     kindergarten through grade 12, on a 65-acre campus in Concord. It has 13 students per
     instructor." Cells, in this order:
     1. `users` "Students enrolled" `1,057`: "Junior kindergarten through grade 12, from the school’s homepage."
     2. `users` "Upper School students" `421`: "Students in grades 9–12, from the school’s 2026–27 profile."
     3. `users` "Lower and Middle School students" notStated: "The school does not give enrollment for junior kindergarten through grade 8."
     4. `chart` "Students per instructor" `13:1`: "The school’s student-to-instructor ratio, from its homepage. This is not the same as class size."
     5. `monitor` "Average class size" notStated: "The school’s pages do not give a class size."
     6. `users` "Grades served" `JrK–12`: "Junior kindergarten through grade 12, in a Lower, Middle and Upper School."
     7. `pin` "Campus" `65 acres`: "One campus at 5801 Poplar Tent Road in Concord, its home since 1994."
     8. `pin` "ZIP codes" `46`: "Families come from 46 ZIP codes, from Charlotte, Concord and Salisbury to the Lake Norman towns."
     9. `users` "Students of color" `35.5%`: "From the school’s 2026–27 profile."
     10. `pin` "Bus routes" `14`: "Routes with nearly 40 hub stops, from Mooresville to south Charlotte."
     11. `refresh` "Re-enrollment rate" notStated: "The school does not publish how many students return each year."
     12. `globe` "Alumni" `2,000+`: "More than 2,000 graduates, from the Head of School’s message."

     Note: `{ strong: 'Two adults in early grades.', text: 'First and second grade homerooms have a lead teacher and a full-time assistant.' }`.
     Sources: HOME, PROFILE, COLLEGE_REPS, ABOUT, HISTORY, HEAD_MESSAGE, FIRST_GRADE,
     SECOND_GRADE.
     `verify`:
     - "Enrollment: the homepage says 1,057; the profile's revision R9 (created 2026-12-09) says 1,055; History says “over 1,050”. Two students, not parent-facing; the live page wins."
     - "Bus routes: the homepage says 14; the Transportation page says “a dozen”."
     - "13:1 is the homepage's “student to instructor ratio”; “instructor” is not defined."
     - "The About page's “By the Numbers” tiles show their figures as images with no text; the homepage's text fast facts are used."
     - "Upper School students (421) is also printed by College Support."
   - **`faculty`**, The Faculty. Headline: "Of Cannon’s faculty, 85% hold an advanced degree.
     The Upper School has 59 full-time faculty, and 83% of them hold one. The school does not
     say how many teachers it has in all." Cells:
     1. `cap` "Advanced degrees" `85%`: "Faculty who hold an advanced degree, from the school’s homepage."
     2. `users` "Full-time faculty, Upper School" `59`: "Full-time faculty in grades 9–12, from the 2026–27 profile."
     3. `cap` "Advanced degrees, Upper School" `83%`: "The share of those 59 with an advanced degree."
     4. `users` "Teachers" notStated: "The school does not say how many teachers it has across all grades."
     5. `clock` "How long teachers stay" notStated: "The school does not give average tenure or years of experience."

     Note: `{ strong: 'Funds for teachers.', text: 'Three endowed funds support teachers’ growth. One, the Helfrich Family Endowment, started the Helfrich Catalyst Fellowship for faculty innovation.' }`.
     Sources: HOME, PROFILE, COLLEGE_REPS, ENDOWMENT, GRATITUDE.
     `verify`:
     - "The directory's “204 constituents” mixes faculty, staff and coaches; it is not a faculty count and is not printed."
     - "85% (homepage) does not say which faculty it counts; 83% is the profile's share of the 59 full-time Upper School faculty."
     - "Two of the three faculty-development funds are not named on the card: one is named for a person whose role the site does not state."
   - **`governance`**, Accreditation & Leadership. Headline: "The Southern Association of
     Independent Schools accredits Cannon. Mike Drew has led it since July 2024, and a Board
     of Trustees governs it." One group, entries in this order:
     - `accredited` "Southern Association of Independent Schools": "An accrediting body for independent schools in the South (SAIS), named in the school’s 2026–27 profile."
     - `member` "Associations": "ACCIS, CSEE, NAIS, NCAIS, NACAC and SACAC, as listed in its 2026–27 profile."
     - `head` "Mike Drew, Head of School": "Head of School since July 1, 2024, the school’s eighth. He was Associate Head of School and Middle School Head at The Bolles School."
     - `leader` "Dr. Regina Nixon, Assistant Head of School": "A new role that supports schoolwide planning. She remains Head of Lower School, and joined Cannon in 2020."
     - `leader` "Division heads": "Dr. Regina Nixon leads the Lower School, Joe Trojan the Middle School and Rishi Raghunathan the Upper School."
     - `leader` "Leadership Team": "Whit Brown, Chief Financial and Operations Officer · Bill Diskin, Director of Enrollment Management · Amy Hunt, Chief Advancement Officer · Nate Rogers, Director of Teaching and Learning · Chris Satterfield, Director of Athletics · Stacie Hopes, Director of Human Resources · Krista Johns, Director of Arts · Claudia Velandia, Director of Diversity, Belongingness and Engagement."
     - `board` "Board of Trustees": "Jessica Wagner chairs the board, with Andy Wheeler and Sean Higbea as vice chairs, Jonathan Dry as secretary and Tom Schafer for finance. The board guides the school’s long-term strategy. The school lists every trustee by name."
     - `mission` "The school’s mission": "“Cannon School nurtures relationships at the heart of learning and engages the learner in a journey of growth.”"
     - `mission` "The school’s vision": "“Cannon School envisions a world of wholehearted and adaptive contributors.”"

     Sources: PROFILE, COLLEGE_REPS, HOME, ABOUT, LEADERSHIP, NIXON, HISTORY.
     `verify`:
     - "SAIS is named only in the 2026–27 profile PDF; the homepage says “accredited” and About “nationally accredited” (user accepted naming SAIS, 2026-12-16, as for Charlotte Latin)."
     - "The Nixon story carries no date; Leadership & Boards still lists her as Head of Lower School only. The story is the newer page."
     - "The 2025–26 Gratitude Report lists that year's leaders and board; Leadership & Boards is current."
     - "College Support also prints SAIS and the six memberships."
     - "History's 1984 first accreditation names no body."
   - **`finances`**, The School’s Finances. Headline: "Cannon’s endowment was $18,020,542 on
     June 30, 2025, from its federal tax filing. Its community gave $1,429,056 in 2025–26."
     Cells:
     1. `bank` "Endowment" `$18,020,542`: "An endowment is money the school invests and draws on each year. This is its size on June 30, 2025, from the school’s federal tax filing (Form 990)."
     2. `bank` "Net assets" `$45,371,366`: "What the school owns minus what it owes, on June 30, 2025, from the same filing."
     3. `heart` "Total giving, 2025–26" `$1,429,056`: "Gifts to the yearly fund, the building campaign, the endowment and corporate partners."
     4. `heart` "Cannon Fund, 2025–26" `$697,338`, `href` CANNON_FUND: "The yearly fund, which is part of the operating budget."
     5. `heart` "Unrestricted gifts" `$620,267`: "These gifts reached 95% of the $650,000 goal."
     6. `users` "Families who gave" `51%`: "Families who made a gift in 2025–26. Half gave to the Cannon Fund."
     7. `users` "Board giving" `100%`: "Every trustee gave in 2025–26."
     8. `bank` "A Flourishing Future" `$4.3 million`, `href` FLOURISHING: "The goal of the campaign for the Upper School expansion. Gifts passed it by January 9, 2026."
     9. `bank` "Building Bright Futures" `$7.4 million`, `href` FLOURISHING: "The 2012–2014 campaign behind the Cindric Performing Arts Center and other buildings. More than 400 families paid for the arts center."

     Note: `{ text: 'The school keeps each endowment gift’s principal and spends a share of the fund’s value each year, within limits the board sets.' }`.
     Sources: TAX, GRATITUDE_STORY, GRATITUDE, CANNON_FUND, FLOURISHING, ARTS_FACILITIES,
     ENDOWMENT.
     `verify`:
     - "Endowment: Form 990 for July 2024 – June 2025 (TY 2024), Schedule D, Part V, line 1g, column (a); submitted 2026-05-08; read on ProPublica 2026-12-16. Board-designated 75.890%, permanent 12.210%, term 11.900% (not printed). The site gives no size."
     - "Net assets: the same 990, Part I, line 22, end of year."
     - "Total liabilities ($12,204,998) are left out on purpose: the user's no-debt rule (2026-12-16)."
     - "Revenue and expenses are not printed; Financial Aid & Tuition's research records them for fiscal 2022–2025 (not shown on the page)."
     - "The Cannon Fund page says “Last year, 53% of families participated” without a year; the 2025–26 story says half gave to the fund and 51% gave in some way."
     - "The 990 says the school was founded in 1968; the site says 1969 everywhere. The site wins."
   - **`history`**, History. Headline: "Cannon opened in 1969 as Cabarrus Academy, moved to its
     Poplar Tent Road campus in 1994 and took its present name in 1998. Its Upper School
     expansion opened in August 2026."
     **Group 1** (no heading), year chips as printed:
     - 1969 "Cabarrus Academy opens": "Local parents open it at 65 Union Street in Concord, with 89 students in grades 1–10."
     - 1972 "The first graduating class": "Eleven seniors graduate."
     - 1975 "The Upper School closes": "The academy drops its high school grades."
     - 1976 "Kindergarten is added"
     - 1984 "First accreditation": "The academy is accredited for the first time."
     - 1986 "The Middle School closes": "The board drops the middle grades, so the school serves kindergarten through grade 6."
     - 1994 "The move to Poplar Tent Road": "A 65-acre campus at 5801 Poplar Tent Road, one mile east of Interstate 85."
     - 1997 "The upper grades return": "The board votes to add back the Upper School, starting with ninth grade in 1998–99."
     - 1998 "A new name": "Cabarrus Academy becomes Cannon School. Ground is broken for Lower, Middle and Upper School buildings."
     - 2002 "The first Cannon School graduates": "Fourteen seniors graduate."
     - 2005 "The Outback": "A building adds Middle School classrooms."
     - 2007 "Adaptive Expertise": "The school adopts it as its educational philosophy."
     - 2008 "An Upper School addition": "A nearly 18,000-sq. ft. addition brings eighteen classrooms and three science labs, and the track and field is rebuilt. Cannon joins the CISAA athletic conference and adopts “Go Beyond” as its motto."
     - 2011 "A new front entrance"
     - 2014 "Building Bright Futures", `href` FLOURISHING: "The campaign completes the Cindric Performing Arts Center, the Andrews Strength and Conditioning Center, the Randy Marion Family Field House, the Bryant Central Green and a larger Middle School."
     - 2015 "Randy Marion Field and a bigger dining hall": "The field is finished, and the dining hall gains 175 seats."
     - 2018 "The Mill": "A Middle School addition and The Mill, an Upper School technology and design studio, open through the parent-led Imagine Tomorrow campaign."
     - 2019 "Fifty years": "The school passes 980 students and celebrates a half century."
     - 2019 "Hill Grimmett Multipurpose Athletic Center": "A multipurpose athletic center is completed."
     - 2024 "1050 students": "The school reaches 1050 students as Mike Drew arrives."
     - 2024 "The Texas Grace Audio Lab": "The audio lab, a new Lower School playground and campus security upgrades are completed."
     - 2025 "Breaking ground", `href` FLOURISHING: "Work begins in June on the Upper School expansion, part of A Flourishing Future."
     - 2026 "The Upper School expansion opens": "A 12,500-square-foot expansion and renovation opens in August, with Academic Resource Centers in all three divisions."

     **Group "Heads of School"** (start years as printed): 1969 Herbert Buttrick ("The first
     Headmaster.") · 1972 John Hughes · 1975 Walter Blanchard · 1981 Charles Elbot · 1988
     Richard Snyder · 2006 Matthew Gossage ("The first with the title Head of School.") ·
     2019 Christopher Jones · 2024 Mike Drew.

     **Group "Motto and core values"**: `motto` "Go Beyond": "Adopted in 2008. The motto is built on the mission and six core values: Courage, Integrity, Passion, Respect, Teamwork and Kindness."

     Sources: HISTORY, ABOUT, FLOURISHING, COMPLETION, CAMPAIGN_LAUNCH, ARTS_FACILITIES.
     `verify`:
     - "History's years and texts pair only in the live accordion (section.fsPanel)."
     - "A Flourishing Future lists “Imagine Tomorrow: 2019”; History dates the Middle School addition and The Mill to 2018 (the opening)."
     - "The 990 gives 1968 as the year of formation; History's narrative has parents meeting in 1968. The school opened in 1969."
     - "History's narrative names one founding parent; the card says “local parents”."
     - "Left out as minor: a 2010 reading garden, the Legacy Society (2012), the Distinguished Alumni Awards (2020)."
     - "The Cindric Performing Arts Center's 2014 opening is also printed by The Arts."
   - **Before keeping each History entry**, run
     `grep -n -i -E "cindric|andrews|randy marion|hill grimmett|texas grace|the mill|outback|cabarrus|1969|1994|1998" src/data/*/cannon.ts src/data/*Programs/cannon.ts`.
     Confirm no rendered card dates it differently (expected: The Arts' 2014 agrees).
   - **Copy every figure char-for-char**, including `1050` (no comma) in the 2024 entry,
     `nearly 18,000-sq. ft.`, `12,500-square-foot`, `35.5%` and `JrK–12`.

6. **Register the school.**
   - In `src/data/schoolGlance.ts`, import `cannon` from `./schoolGlance/cannon.ts` and add
     `cannon: cannon` (or `cannon,`) to `PROGRAMS`. Update the comment above `PROGRAMS` so it
     names all five schools and their plans.
   - In `src/data/schoolGlance/README.md`, add Cannon (2026-12-16, this plan) to the intro. In
     *Rules*, add its dependents beside the others': 421 Upper School students and the SAIS
     and memberships list (College Support), the Cindric Performing Arts Center's 2014
     opening (The Arts), and the 65-acre campus (Summer Programs).

7. **Dependents registry** (`scripts/data_dependents.json`).
   - **`school-at-a-glance` entry:**
     - Widen the College Support review field: "(… for Cannon: 421 Upper School students and
       the SAIS accreditation and ACCIS, CSEE, NAIS, NCAIS, NACAC and SACAC memberships)".
     - Widen the Arts review field: "(… for Cannon: the Cindric Performing Arts Center,
       2014)".
     - Widen the Financial Aid review field: "for Cannon: the endowment from Schedule D
       and net assets from Part I; revenue and expenses are recorded only in Financial Aid's
       unrendered Deep Dive research".
     - Add a review item: file `src/data/summer/<slug>.ts`, field "campus acreage (for
       Cannon: the 65-acre campus)", why "School at a Glance's Campus cell prints the same
       figure (plan addschoolglancecannon)".
   - **`college-support` entry:** widen its School at a Glance review field to name Cannon's
     Upper School students cell and the SAIS and Associations entries.
   - **`the-arts` entry:** widen its review field to name Cannon's 2014 History entry and the
     Building Bright Futures cell.
   - **`financial-aid-tuition` entry:** widen its review field to name Cannon's Endowment and
     Net assets cells.
   - **New `summer-programs` entry** (none exists):
     - id `summer-programs`, title "Summer Programs (src/data/summer/<slug>.ts)", triggers
       `src/data/summer/**`.
     - `auto: []` (a missing `auto` crashed the notifier once).
     - Review item: file `src/data/schoolGlance/<slug>.ts`, field "the Students & Campus
       Campus cell (for Cannon: 65 acres)", why "School at a Glance restates the campus
       acreage (plan addschoolglancecannon)".
     - Commands: `npm run check:consistency -- --report`.
   - Run `npm run dependents` and confirm every new and widened item prints. Run
     `node --test scripts/notify_dependents.test.mjs` (or the file's own runner).

8. **Schema and floor.**
   - Update the area's hardcoded dependents paragraph in `scripts/gen_data_schema.mjs` (~line
     1045, the sentence that lists each school's restated figures). Add Cannon's four, worded
     like the README line from Step 6.
   - `npm run schema`, then `npm run check:schema`.
   - The regenerated `.claude/docs/DATA-SCHEMA.md` must show Cannon in the area row of §1 and
     a fifth column in every per-card table. It must also list the data points no other
     school carries: ZIP codes, Students of color, Bus routes, Full-time faculty (Upper
     School), Total giving, Unrestricted gifts, Families who gave, Board giving, A
     Flourishing Future, Building Bright Futures, the Assistant Head of School entry,
     Leadership Team, and the vision entry. If one is missing, fix
     `scripts/gen_data_schema.mjs`, never the doc.
   - `npm run check:cardlink`: card titles are shared chrome, so no update is expected. Run
     `-- --update` only if it asks.
   - `npm run coverage:floor` before and after: Cannon gains one area. Record both in
     *Implementation notes*. Davidson Day should stay the floor.

9. **Checks and browser.**
   - Run `npx tsc -b`, then `npm run build` (every chained gate, `check:moneytext` on
     `$18,020,542`, `$45,371,366`, `$4.3 million` and `$7.4 million` included).
   - `npm run check:plain` must show 0 flagged in the new file (aim for grade 8–10).
   - Run `npm run check:spelling`, then `npm run check:consistency`. Then run
     `-- --report` and confirm no new R8 conflict on 1,057, 421, 65, 2014 or 1969.
   - **Student-name check.** Grep the new data file, the ingested content JSON, the docs
     note, the record and the schema doc. Only adults in adult roles may be named: staff,
     trustees, past heads and donors' family fund names. Never paste a name you remove into
     the plan, a commit or the PR.
   - **Real Chrome** (the installed Chrome, headless; never wait on `networkidle`). Serve
     with `npm run build && npx vite preview` and open `/school/cannon/` with every card
     open, at 1280 light, 1280 dark and 390. Check:
     - the order is Welcome Video → School at a Glance → Latest News, in the page and in the
       top group of the chips and the rail;
     - four tiles (`1,057`, `13:1`, `2,000+`, `1969`); five cards, two-up when closed, with
       History across the last row;
     - NOT STATED chips are 3 / 2 / 0 / 0 / 0 per card, with the legend on Students & Campus
       and The Faculty only;
     - Accreditation & Leadership sits under "9 entries" and History under "32 entries",
       both in scroll boxes;
     - the Cannon Fund, A Flourishing Future, Building Bright Futures, 2014 and 2025 links
       open the school's pages;
     - `35.5%`, `$18,020,542`, `1050` and `nearly 18,000-sq. ft.` render as written;
     - the colors are legible in light and dark;
     - no `verify` text in production, and 0 horizontal overflow;
     - `#school-at-a-glance/history` lands on History and opens it;
     - the other four schools' sections are unchanged.

10. **Mobile audit.** Run `npm run audit:mobile` at its default scope. No render code
    changes, so do not pass `--all`. Log it to a file; never pipe it through `tail`.

11. **Commit** explicit paths only, after `git status --short`. `/implement` opens the PR and
    flips the `INDEX.md` row to *English shipped* in its own order. In the PR body, mention
    the College Support profile-URL follow-up from *Out of scope*.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**
(The adversarial review runs at the end of Phase 1 as usual; it is not a step here.)

After the user's review, if it surfaces a bug and the fix is verified, check whether
`DATA-SCHEMA.md` needs a rule for it (through `scripts/gen_data_schema.mjs`). If it does
not, say so explicitly.

### Phase 2 — Every other locale

Only after the user confirms the English. This is research prose only, for every locale in
`PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar. No chrome key is
added, so `src/locales/*.json` do not change.

1. **Splice, never re-extract.** For each locale, run
   `node scripts/i18n_splice_work.mjs --topic school-at-a-glance --lang <code>` (read its
   usage first). Expect "kept" for the four shipped schools' units and "added" for Cannon's.
   A "dropped" count above zero means a misconfigured extract: stop.

2. **Translate** the added units. Follow `.claude/docs/prose-translation-architecture.md`
   and the *School at a Glance* sections of `src/data/overlays/NOTES.md` (from ~line 3766,
   with the Providence Day and Charlotte Christian *added* paragraphs), keeping what they
   keep. Specific to this school:
   - **Figures are char-for-char:** `1,057`, `421`, `13:1`, `46`, `35.5%`, `14`, `2,000+`,
     `59`, `85%`, `83%`, `$18,020,542`, `$45,371,366`, `$1,429,056`, `$697,338`, `$620,267`,
     `$650,000`, `1050`, `1998–99`. For `65 acres`, `$4.3 million`, `$7.4 million`,
     `nearly 18,000-sq. ft.`, `12,500-square-foot` and `JrK–12`, translate the words and keep
     the figure.
     - Never regroup or re-separate a figure (`check:sepdrift`).
     - Keep `35.5%`'s decimal point.
     - Never convert a unit (sq ft and acres stay).
   - **Proper names stay in English:**
     - places and buildings: Cabarrus Academy, Cannon School, Poplar Tent Road, Union Street,
       Interstate 85, The Outback, The Mill, Cindric Performing Arts Center, Andrews
       Strength and Conditioning Center, Randy Marion Family Field House, Randy Marion Field,
       Bryant Central Green, Hill Grimmett Multipurpose Athletic Center, Texas Grace Audio
       Lab;
     - programs, campaigns and funds: Adaptive Expertise, A Flourishing Future, Building
       Bright Futures, Imagine Tomorrow, Cannon Fund, Helfrich Family Endowment, Helfrich
       Catalyst Fellowship, Academic Resource Centers;
     - The Bolles School and every acronym (SAIS, ACCIS, CSEE, NAIS, NCAIS, NACAC, SACAC,
       CISAA).
   - **The motto "Go Beyond"** stays in English, with a gloss the way NOTES.md treats Latin's
     "Honor Above All". The mission and vision are translated as quotes, keeping their
     meaning whole.
   - **Area names in prose** use that locale's `topics.<slug>`, never English (memory:
     *Phase 2 translator brief gaps*).
   - **RTL:** periods in `Dr.` and `sq. ft.` are handled at render by
     `keepLatinPunctuation()` (plan `rtlpunct`). Never add a bidi mark to the data.
   - **Parallel translators** each get their own scratch directory (memory: *Parallel locale
     agents collide*).

3. **Build the overlays** `src/data/overlays/school-at-a-glance.<lang>.json` from the work
   files, applied by stamp.

4. **NOTES.md.** Under the School at a Glance section, add a dated *Cannon added* paragraph:
   the unit count, the keeps, any catch and the soft spots.

5. **Design project.**
   - Run `list_files` on the project (slug `61c27c59-5840-4642-8db0-3a225d662262`). If that
     fails, stop and ask the user to reconnect the Claude artifacts connector.
   - Re-capture *Home*, whose area counts move, per `.claude/docs/design-sync.md`
     (`design:capture` → `publish_files` → `design:verify`).
   - If the project has a Cannon school page, re-capture it too; otherwise note that it has
     none. Both Glance section pages are unchanged (no new shape).
   - Add a refresh note to `As Built - Index.md` if that file lists captures.
   - Update `design-sync.md`'s School at a Glance coverage table to five schools.

6. **Commit, push, and flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| `source-material/school-at-a-glance/cannon/Cannon School - School at a Glance - Official Site Research.md` | new (written 2026-12-16, committed in Step 3) |
| `src/content/school-at-a-glance/cannon.json`, `src/data/schools.json`, `.claude/docs/school-at-a-glance/**`, `.claude/docs/INDEX.md` | regenerated by the ingest |
| `src/data/schoolGlance/cannon.ts` | new: the data file |
| `src/data/schoolGlance.ts` | edit: import, `PROGRAMS`, comment |
| `src/data/schoolGlance/README.md` | edit: intro line, dependents line |
| `scripts/data_dependents.json` | edit: widened fields in four entries, one new review item, one new `summer-programs` entry |
| `scripts/gen_data_schema.mjs` | edit: the area's dependents paragraph |
| `.claude/docs/DATA-SCHEMA.md` | regenerated (`npm run schema`) |
| `scripts/card_link_names.json` | only if `check:cardlink` asks for `--update` |
| `src/data/overlays/school-at-a-glance.<lang>.json` (9) and their work files | Phase 2 |
| `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean
- [ ] `npm run build` green (every chained gate, `check:schema`, `check:cardlink`, `check:live`, `check:moneytext` included)
- [ ] `npm run check:metrics`: no new unmatched subtopic
- [ ] `npm run check:plain`: 0 flagged in the new file; `npm run check:spelling` passes
- [ ] `npm run check:consistency` passes; `-- --report` shows no new conflict on the shared facts
- [ ] `DATA-SCHEMA.md` lists Cannon and every data point in Step 8
- [ ] `npm run dependents` prints the new entry and widened items; the notifier test passes
- [ ] Student-name check on every new and generated file: clean
- [ ] Browser check (Step 9), every item
- [ ] `npm run audit:mobile` (default scope) passes
- [ ] `npm run coverage:floor` before and after, recorded

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `python3 scripts/check_figures.py --topic school-at-a-glance` (per its usage) and
      `npm run check:sepdrift -- --lang <code>` for all nine
- [ ] `npm run check:digits`: review every finding (`35.5%`, `13:1`, `1050`, `1998–99` survive everywhere)
- [ ] `npm run i18n:leaks -- --lang <code>`: nothing left in the area but documented keeps
- [ ] A script scan that each work file holds its own script; `check_work_integrity.mjs` at HEAD
- [ ] Hand spot-check in es and hi
- [ ] Real Chrome, every card open: es, hi, fa at 1280; fa and ar at 390. Year spans
      (`1998–99`, `2012–2014`) read in order in RTL, no English sentence remains, 0 overflow
- [ ] `npm run audit:daterender` and `npm run audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| The school replaces the profile again before the build (it did on 2026-12-09) | Step 2's freshness gate re-reads its STUDENTS and FACULTY blocks; the live homepage still wins for enrollment |
| A newer 990 appears on ProPublica | Step 2; a new fiscal year moves both 990 cells and their dates together |
| The homepage fast facts change (counter figures are easy to miss) | Read them from `section.fsElement > header h2`, never a header-stripped parse |
| The Arts or Summer card changes a figure History or Campus restates | Step 7's dependents, in both directions |
| A name slips in from a donor list, a news story or the alumni pages | Step 9's name check; the record already withholds unverified names |
| The maroon `brand` or gold `gold` fails contrast in one mode | Step 9 checks both; Step 4 picks another site color if it fails |
| History's 32 entries feel long | They scroll in place by design; never trim (user, 2026-12-14) |

## Open questions

- None open. If the build day's re-verification (Step 2) finds a moved figure, the live page
  wins and the change goes in *Implementation notes*.

## Implementation notes

### Phase 1 — English (2026-12-16)

- **Freshness gate (Step 2):** not needed; the build ran on the plan's date. K4, K12 and
  K17 were re-read live during review pass 1 (record: `### Re-verification 2026-12-16 (plan
  addschoolglancecannon, implement)`).
- **Ingest (Step 3):** manifest order came back unchanged; its trailing newline was dropped
  by the build both times and restored. Country Day's and Latin's date-only note changes were
  reverted. `check:metrics` shows no new School at a Glance subtopic; its one unmatched
  subtopic, `sports :: "Podcast Episode 33 Saleh Athletic Center"` (Charlotte Christian),
  came in with #589 on `main` and is not this plan's.
- **Colors (Step 4):** kept `{ brand: '#87212e', gold: '#e39e25' }`. Read in Claude in Chrome:
  cannonschool.org's headings, fast-fact figures and Search button are rgb(135, 33, 46); the
  theme CSS's gold rgb(227, 158, 37) is on the yellow callout cards, the utility-nav hover and
  a button style. Legible in light and dark at 1280 and 390.
- **Coverage floor (Step 8):** before, Cannon 44/46 rows (95%), **10/13** areas; after, 44/46,
  **11/13**. Davidson Day stays the floor at 34/46 (73%), 9/13.
- **Schema (Step 8):** every data point Step 8 lists is in `DATA-SCHEMA.md`. One correction to
  the plan: "Students of color" is not unique to Cannon (Country Day and Providence Day
  carry it); the doc shows that correctly.
- **Wording changed from Step 5 at review (pass 1, developer's picks):**
  - Total giving: "Annual giving, campaign gifts, endowment gifts, corporate partnerships and
    other giving." (was "Gifts to the yearly fund, the building campaign, the endowment and
    corporate partners.", which read as gifts *to* the partners and dropped "other").
  - A Flourishing Future: "The original goal of the campaign…" (K11 says "original").
  - History 2008: "the track and field is modernized" (K3 "modernizes"; was "rebuilt").
  - Two `verify` notes added: Krista Johns's two titles (Governance) and the basis of "the
    first with the title Head of School" (History).
- **Checks:** `npx tsc -b` clean; `npm run build` green both times (every chained gate,
  `check:schema`, `check:cardlink`, `check:live`, `check:moneytext` on 10,415 strings,
  `check:consistency` R1–R7/R9–R16 clean); `check:plain` 0 flagged in the new file (145
  units); `check:spelling` 0; `check:consistency -- --report` R8 adds only different-year
  history counts and the 13:1 ratio under "students" (no conflict on 1,057, 421, 65, 2014 or
  1969); dependents notifier test 8/8, and every new and widened item prints (the four
  non-Glance entries checked by simulated hook edits); student-name check clean (only staff,
  trustees, past heads, the namesake and donor-family or building names).
- **Browser (Step 9):** installed Chrome, headless, against `vite preview`, every card open,
  1280 light, 1280 dark and 390. All items pass: Welcome Video → School at a Glance → Latest
  News in page, chips and rail; four tiles; five cards two-up with History spanning (one
  column at 390); NOT STATED 3/2/0/0/0, legend on the first two only; "9 entries" and "32
  entries" scroll boxes; the Cannon Fund, A Flourishing Future, Building Bright Futures,
  2014 and 2025 links open cannonschool.org; `35.5%`, `$18,020,542`, `1050`,
  `nearly 18,000-sq. ft.` render as written; no verify text; 0 overflow and 0 clipped; the
  `#school-at-a-glance/history` deep link opens History in view; the other four schools
  still render five cards and their tiles.
- **`audit:mobile`** (default scope, 5 Glance pages × 320/360/390): 0 broken, 0 overflow.

### Adversarial review 2026-12-16

- **Pass 1:** 8 found, 7 confirmed, 1 rejected, 7 fixed, 0 declined.
  - R1 Total giving wording — fixed.
  - R2 Krista Johns's two titles (Glance "Director of Arts" from the live Leadership page;
    The Arts card "directs Visual Art" from older research) — fixed in scope (verify note,
    record entry). The Arts card line is left open for `/site-recheck` (outside this plan).
  - R3 "Academic Resource Centers in all three divisions" had no record quote — fixed (K17
    re-read live; quote added; card was right).
  - R4 $697,338 not traced to the Cannon Fund in the record — fixed (K12 re-read live;
    sentence added; card was right).
  - R5 "original" goal — fixed.
  - R6 floor results not in Implementation notes — rejected: they are recorded here, when the
    review closes; not a build defect.
  - R7 track "rebuilt" → "modernized" — fixed.
  - R8 Gossage title inference — fixed (verify note).
- **Pass 2** (on `e3abb5be..6e2ee0aa`): 0 found. All fixes confirmed right, no second place.
- **Pass 3 / pass 4:** skipped (pass 2 led to no fix; nothing changed after it).
- **Fixed, not re-reviewed:** none. **Open:** the Arts card's Krista Johns line (outside
  scope; for `/site-recheck`).

### Phase 2 (2026-12-16)

- **English approved** by the user before Phase 2 ran (fresh window).
- **Splice (P2-1):** `school-at-a-glance` 455 kept, 118 added (1,128 words), 0 dropped per
  locale. None of Cannon's verify notes is extracted, so all 118 units are parent-facing.
- **Translation (P2-2):** one translator per locale, each in its own scratch folder, wrote a
  stamp→translation map with its own self-check. The maps were checked centrally (every English
  figure present, no added figure, no bidi mark, no foreign script) and applied by `of`.
- **Fixed at the checks:**
  - `i18n:leaks`: fr and it had left `Cannon Fund, 2025–26` bare; now each uses its own `Latin
    Fund, 2025–26` form (fr `Le Cannon Fund`, it with *fondo annuale*). te and it had kept `The
    Texas Grace Audio Lab` whole; now te glosses it and it writes *Il*. fa and ar keep the Fund
    title bare with the Arabic comma, as their Latin Fund title does.
  - bn wrote উদযাপন without the ZWNJ its shipped file uses; aligned.
  - Keeps: `Adaptive Expertise` (bare in six locales, the school's named philosophy) and es/fr
    `65 acres` (the same word, like `117 acres`).
- **Overlays (P2-3)** rebuilt in all nine locales (573 entries each). **NOTES.md (P2-4):** a dated
  *Cannon added* paragraph.
- **Design project (P2-5):** `list_files` worked. *Home* re-captured at `8c00b9c7` (Cannon 12
  research areas, 598 source documents) and verified byte for byte. `app-css/app-1.css` was one
  rule behind the app (`table.compare-pin-table`, from #590, not this plan), so it was re-written
  and verified too; chunks 2–4 match. The project has no Cannon school page, and its *Financial
  Aid & Tuition* file shows only that unchanged area. `As Built - Index.md` gained a refresh note;
  `design-sync.md`'s coverage table now lists five schools, with a new log row.
- **Checks:**
  - `npm run build` green across every chained gate (`check:live`, `check:runtime`,
    `check:dates`, `check:moneytext` included).
  - `check_figures.py` and `check:sepdrift` clean in all nine; `check:digits` 1,062 units, 0 to
    review.
  - `check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:currency`, `check:money`,
    `check:spans` pass; `i18n:leaks` shows only the keeps above in this area.
  - `check_work_integrity.mjs` clean at HEAD.
  - Hand spot-check in es and hi.
- **Browser (installed Chrome, headless, every card open):** all nine locales (es, hi, fa, fr, it,
  te at 1280; fa, ar, bn, ht at 390): five cards, 0 overflow, no verify text, 0 of 8–11 year
  spans drawn out of order in fa and ar. The only English in non-Latin locales is kept names, the
  acronym list and the Leadership Team job titles kept with a native gloss.
  `audit:daterender` and `audit:mobile` at default scope pass (no render-code change).

### Follow-up: both open items fixed (2026-12-16, branch `fix/cannon-arts-profile-urls`)

- **The Arts, Krista Johns.** The footnote and the verdict now give her current title, Director of
  Arts (live Leadership & Boards page, re-read in Chrome), and keep 2022 with her earlier Visual Art
  Director role (the "Artistic Visionaries" story, about 2023). The Glance verify note records the fix.
- **College Support and Clubs profile URL.** Correction to the note above: the old asset URL did
  not open R9; it still serves the September edition. The school's live pages link R9 at a new
  asset, so both cards now cite R9. R9 changed every Class of 2026 GPA band, so the GPA card took
  R9's bands (user-approved), its subhead was reworded, and the overlap note and Ask question
  (untrue in R9) were removed. Everything else the cards cite was compared and is unchanged.
- English reviewed by the user, then translated into all nine locales.
