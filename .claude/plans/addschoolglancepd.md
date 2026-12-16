---
name: addschoolglancepd
title: Add Providence Day School to School at a Glance (four tiles, five cards), English first
status: implemented
phases: 2
created: 2026-12-16
branch: feat/addschoolglancepd
prs: [587]
---

# Add Providence Day School to School at a Glance

## Goal

Give Providence Day's page the School at a Glance section that Charlotte Country Day and
Charlotte Latin already have: four stat tiles and five cards (Students & Campus, The Faculty,
Accreditation & Leadership, The School's Finances, History). Everything comes from Providence
Day's own pages, its own 2026–27 school profile, and (for the endowment only) its own Form 990.
It is the area's third school. It works when the section renders on `/school/providence-day/`
between the Welcome Video and Latest News, with every figure matching the research record. It
then needs to render in all nine prose locales.

## Context

- **The area is built** (plans `addschoolglanceccd` #582 and `addschoolglancelatin` #585).
  - Contract: `src/data/schoolGlance.ts` (types, `SCHOOL_GLANCE_CARDS`, `PROGRAMS`, the overlay loader, `glanceCardIsWide`).
  - Data rules: `src/data/schoolGlance/README.md`.
  - Renderer: `src/components/SchoolGlance.tsx`.
  - Nearest model: `src/data/schoolGlance/charlotte-latin.ts`. Mirror its file shape (header comment, `src()` helper, source constants, cards in registry order).
  - Method and constraints: `.claude/skills/school-at-a-glance/SKILL.md` (*Layout and order*, *Hard constraints*).
- **Two gates** turn the section on: the research record under
  `source-material/school-at-a-glance/providence-day/`, and the data file registered in
  `PROGRAMS`.
- **Ingest:** `RULES['school-at-a-glance']` in `src/lib/metrics.ts` (line ~134) is a
  catch-all onto `redesign-research`, so the record cannot slugify into an unapproved card.
- **Translation fields** are classified in `scripts/i18n_fields.mjs` (~line 999 on).
  - Year and word chips are skipped.
  - A grid-cell `value` with a unit word (`45 acres`, `$55 million`, `TK–12`) is promoted to prose by `WORDED_VALUES` (~line 1093): the translator moves the word and keeps the figure.
  - A pure figure (`2,060`, `8:1`, `16-22`, `40+`) is skipped.
  - `href` is a skipped field.
- **Scroll threshold:** an entries card with more than six entries scrolls
  (`ENTRIES_SCROLL_MIN = 6`, `SchoolGlance.tsx` line 263). Providence Day's Accreditation &
  Leadership has 10 entries and History has 14, so **both scroll**. Latin's governance did not.
- **Card count is odd (5)**, so History spans the last row when closed.
- **Where Providence Day's other areas print the same facts.** These cards render to parents
  (prose in `src/content/**` does not render on school pages; memory: *ProseContent renders on
  NO school page*):
  - **College Support** (`src/data/collegeSupportPrograms/providence-day.ts` line ~958, a
    rendered box): "**68%** of Upper School teachers hold advanced degrees". This area prints the
    same 68%. College Support names 754 Upper School students **only in `verify` flags** (lines
    ~634, ~741), so there is no rendered enrollment to match.
  - **Global Exposure** (`src/data/internationalTravel/providence-day.ts`):
    - "73 countries of family origin" (lines ~669–671);
    - the Global Studies Diploma's first year, `2007` (line ~744).
  - **Financial Aid & Tuition** (`src/data/financialAidReports.ts` line ~1953, a rendered box):
    - "the school's strategic framework targets $55M by 2030";
    - Charging Forward "more than $27.8 million".
    The Financial Aid prose (unrendered) also prints the 990's revenue, expenses and net assets.
    This area does **not** restate those.
  - Checked 2026-12-16: no PD Sports or Arts card states campus acreage or total enrollment.
    Sports names the Mosack Athletic Center and Arts the McMahon complex, with no opening year.
- **Dependents registry** (`scripts/data_dependents.json`) has entries for `school-at-a-glance`
  (review items for College Support, Sports and Arts, written for CCD and Latin),
  `college-support` and `sports`. It has **no** `international-travel` or `financial-aid-tuition` entry.
- **Brand color:** `src/data/brands.ts` line ~230, `'providence-day'`: `color: '#be123c'`
  ("Chargers — red, white & navy").

## Decisions

- **Source:** the research record
  `source-material/school-at-a-glance/providence-day/Providence Day - School at a Glance - Official Site Research.md`
  (read and re-verified 2026-12-16). Its sources are P1–P26, and every printed fact traces to it.
- **Accreditors from the profile.** SAIS and SACS are named in the 2026–27 profile (P25,
  linked from the live College Guidance page). The live Strategic Framework also cites the
  "Southern Association of Independent Schools accreditation committee". This is the same basis
  the user accepted for Latin.
- **Total enrollment 2,060** (P25, dated 2026–27). The division Fast Facts agree with it
  (800 + 508 + 753). The live pages also give "approximately 2,000" (Employment), "more than 1,900"
  (Donor Recognition) and "approximately 1,829" (Teaching Fellows job page). Those go in one
  dev-only `verify` note.
- **Upper School 753**, from the live Upper School page. The profile's 754 is a `verify` note
  (the live page wins, user rule 2026-12-06). It needs no dependent: College Support renders neither figure.
- **68% advanced degrees** (live Upper School page), matching College Support. The profile's
  81% is a `verify` note.
- **38% students of color** (live: belonging page and Lower School page). The profile's 39% is
  a `verify` note.
- **73 countries of origin** (homepage, admissions page), matching Global Exposure. The belonging
  page's 72 is a `verify` note.
- **4,000+ alumni** (live alumni page: "more than 4,000"). The Strategic Framework's "nearly
  4,000" is older, and is a `verify` note.
- **Next Head of School (user decision, 2026-12-16): "Leadership page only."** Print the School
  Leadership page's "incoming Head of School (effective June 2027)". The January 13, 2026
  announcement's "Interim Head of School, effective July 2027" is a dev-only `verify` note and
  never appears in parent-facing text.
- **Faculty degrees (user decision, 2026-12-16): "Print, sourced to the framework."** Print the
  Strategic Framework's "101 master’s degrees and 15 Ph.Ds" as two cells. The `verify` note
  records that the page gives no year and cites 2021 figures elsewhere.
- **Endowment from the Form 990** (the site publishes no total): **$28,668,134** on
  June 30, 2025. Source: Schedule D, Part V, line 1g, column (a); tax year 2024; submitted
  2026-05-06; EIN 56-0952382. It is dated in the cell. It sits next to the $55 million goal but
  is never compared with it (no "halfway there").
- **Values with "more than":** written with a trailing `+`, as Latin's `5,000+`:
  - `4,000+` alumni;
  - `40+` endowed funds ("more than forty");
  - `$27.8 million+` Charging Forward;
  - `$40 million+` Cornerstone Society.
  If `check:moneytext` or the money audit mangles `$27.8 million+` or `$40 million+`, use the
  cell text for "more than" and the bare figure as the value (`$27.8 million`). Record that in
  *Implementation notes*.
- **Lower School class size `16-22`**, copied as printed (a hyphen in a figure field, never
  re-typed).
- **Year chips use the en dash** (`1995–1997`, `2013–2018`, `2023–24`, `2025–26`), the house
  style of both shipped schools. Capital Giving prints "2023-24" with a hyphen. Only the dash
  changes; the digits are as printed.
- **No 1990 History entry.** The McMahon Fine Arts Center's 1990 opening goes in the 1987
  Soaring to the Future entry's text, so one campaign is one entry.
- **No Heads of School group.** The school publishes no list of past heads.
- **Charger Code left out.** It is the Lower School's five values, but no word chip fits it: a
  "values" chip would be a new chrome key and a design change. Not raised as a UX request.
- **Revenue, expenses and net assets stay in Financial Aid & Tuition**, as Latin's did. The
  Finances card holds the endowment, giving and campaign facts.
- **Comparisons left out:** "one of just six schools nationwide to offer a Global Studies
  Diploma" and "Cited for excellence by …". P17's "the largest fundraising initiative in school
  history at that time" compares the school with itself and may stay in the History text, but
  the draft below does not need it.
- **The design project is not redrawn.** Adding a school is data (CLAUDE.md), and every cell,
  entry, icon and word chip below exists. Phase 2 re-captures *Home* (area counts move) and the
  *Providence Day School* page if the project holds one that shows the section.
- **Pronouns:** never use one for a named person. Use the name or the role.

## Approvals needed

None.
- The user approved the GO and the two wording decisions on 2026-12-16 (`/school-at-a-glance` Step 6).
- No new card, cell kind, icon, word chip or tile shape is added. Data points are covered by the standing approval of 2026-12-14.

## Source material

- `source-material/school-at-a-glance/providence-day/Providence Day - School at a Glance - Official Site Research.md`:
  written by `/school-at-a-glance` on 2026-12-16. It is **uncommitted**. `/implement` commits it on
  the branch and ingests it (Step 3).

## Out of scope

- Compare rows (the area is in `COMPARE_DEFERRED_TOPICS`).
- Any component, CSS or chrome key. Any other school.
- Editing College Support's `verify` notes about 754. They are correct as research
  bookkeeping and never render.
- Figures other areas own:
  - AP courses and scores, merit scholarships, Global Studies Diplomas awarded (375), clubs (125), sports teams;
  - bus routes, tuition, aid;
  - the 990's revenue, expenses and net assets;
  - the 64 Global Educator Certificate holders.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancepd`.

2. **Freshness gate.** If the build day is not 2026-12-16, re-check these in Claude in Chrome.
   The site answers scripted fetches with a Cloudflare challenge, so fetch same-origin from a
   providenceday.org tab. The Fast Facts figures sit in each tile's `<h2 class="fsElementTitle">`.
   Read them from the markup; the rendered text omits them.
   - homepage Fast Facts (8:1, 73, 98%);
   - Lower, Middle and Upper School Fast Facts (109 / 800 / 8:1 / 16-22 / 98% / 38%; 65 / 508; 753 / 68%);
   - the alumni page ("more than 4,000");
   - School Leadership (Magno, "effective June 2027");
   - Board of Trustees (officers);
   - Capital Giving (campaign figures and years).

   Add `### Re-verification <date> (/implement)` under the record's `## Method`. If a value
   moved, the live page wins and the data file follows it.

3. **Commit and ingest the research record.**
   - Stage only the record's explicit path.
   - Run the `ingest-source-material` skill for topic `school-at-a-glance`, school `providence-day`.
   - Expect three outputs:
     - `src/content/school-at-a-glance/providence-day.json`;
     - a `providence-day` entry under the topic in `src/data/schools.json`;
     - its `.claude/docs/school-at-a-glance/` note.
   - If `schools.json` shows a large reorder, restore HEAD's order (memory: *Two-topic ingest
     reorders the manifest*).
   - Revert any regenerated note for another school that changed only its date.
   - `npm run check:metrics` must show no new unmatched subtopic.

4. **Pick `colors.gold`.** `colors.brand` is `#be123c` (`src/data/brands.ts`). For `gold`,
   which is used for rules and badges only, read Providence Day's second accent from its live
   site in Claude in Chrome: the computed colors of its decorative rules, buttons or heading
   accents. The brand note says navy, but use what the site paints. Record the value and the
   element it came from in the data file's header comment, as Latin's does. Never invent one.
   Step 10 checks it in light and dark.

5. **Write `src/data/schoolGlance/providence-day.ts`**, exporting `providenceDay:
   SchoolGlanceProgram`.
   - Mirror Latin's file: a header comment (sources, the 990, what is kept out on purpose, the
     restated figures, the colors' origin) and a `src()` helper. Labels read
     `providenceday.org — <label>`, with `BASE = 'https://www.providenceday.org'`.
   - The wording below is the approved draft. Keep it unless the plain-language hook or the
     record forces a change, and record any change in *Implementation notes*.

   **Sources:**
   - `HOME` `/` "Homepage (Fast Facts)"
   - `ADMISSIONS` `/admissions` "Admissions (Fast Facts)"
   - `ABOUT` `/about` "About PD: Mission and Values"
   - `LEADERSHIP` `/about/leadership` "Leadership: Head of School"
   - `TEAM` `/about/leadership/school-leadership` "School Leadership"
   - `BOARD` `/about/leadership/board-of-trustees` "Board of Trustees"
   - `FRAMEWORK` `/about/leadership/strategic-framework` "Strategic Framework"
   - `NEXT_HEAD` `/pd-communications/news-media/post/~board/news-media/post/providence-day-school-announces-next-head-of-school` "School news: next Head of School"
   - `LOWER` `/academics/lower-school` "Lower School (Fast Facts)"
   - `MIDDLE` `/academics/middle-school` "Middle School (Fast Facts)"
   - `UPPER` `/academics/upper-school` "Upper School (Fast Facts)"
   - `BELONGING` `/community-impact/equity-inclusion-and-belonging` "Equity, Inclusion and Belonging (Fast Facts)"
   - `ALUMNI` `/community-impact/alumni-association/welcome-alumni` "Alumni"
   - `ENDOWMENT` `/community-impact/give-to-pd/endowment` "Endowment"
   - `CAPITAL` `/community-impact/give-to-pd/capital-giving` "Capital Giving"
   - `DONORS` `/community-impact/give-to-pd/donor-recognition` "Donor Recognition"
   - `FOUNDERS` `/pd-communications/news-media/post/~board/news-media/post/inspired-by-pds-founders-students-imagine-schools-of-their-own` "School news: PD's founders"
   - `COMMENCEMENT` `/pd-communications/news-media/post/~board/news-media/post/pds-50th-commencement-celebrates-the-class-of-2024-and-head-of-upper-school` "School news: 50th Commencement"
   - `FELLOWS` `/academics/teaching-fellows` "Teaching Fellows"
   - `GUIDANCE` `/the-pd-difference/college-guidance` "College Guidance (links the profile)"
   - `PROFILE` `https://resources.finalsite.net/images/v1787160331/provday/uoyzvocbz4fm51bh8lqd/Collegeguidancecollegeprofile26-27updated.pdf`, full label `2026–27 school profile (PDF)`
   - `TAX` `https://projects.propublica.org/nonprofits/organizations/560952382/202621269349301242/full`, full label `Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)`

   If a constant ends up cited by no card, `tsc -b` rejects it. Give the constant to the card
   whose fact it supports, or drop it, and say which in *Implementation notes*.

   **`stats`** (four, in this order):
   1. `2,060` · "students enrolled" · note "2026–27, transitional kindergarten through grade 12"
   2. `8:1` · "students per teacher" · note "the school’s student-to-teacher ratio"
   3. `98%` · "re-enrollment" · note "students who re-enroll each year"
   4. `4,000+` · "alumni" · note "in the school’s global alumni network"

   **`size`** (Students & Campus). Headline: "Providence Day enrolled 2,060 students for
   2026–27, from transitional kindergarten through grade 12. It reports 8 students for every
   teacher, and Lower School classes average 16-22 students." Cells, in order:
   - `users` · Students enrolled · `2,060` · "Total enrollment for 2026–27, from the school’s profile."
   - `users` · Lower School students · `800` · "Students in grades TK–5, from the Lower School page."
   - `users` · Middle School students · `508` · "Students in grades 6–8, from the Middle School page."
   - `users` · Upper School students · `753` · "Students in grades 9–12, from the Upper School page."
   - `chart` · Students per teacher · `8:1` · "The school’s “Student to Teacher Ratio.” It is not the same as class size."
   - `monitor` · Average class size, Lower School · `16-22` · "Average students per class in grades TK–5."
   - `monitor` · Average class size, Middle and Upper School · notStated · "The school gives no class size for grades 6–12."
   - `users` · Grades served · `TK–12` · "An independent, nonsectarian day school from transitional kindergarten through grade 12."
   - `pin` · Campus · `45 acres` · "One campus in southeast Charlotte, at 5800 Sardis Road."
   - `users` · Students of color · `38%` · "Share of students who identify as a person of color."
   - `globe` · Countries of origin · `73` · "Countries of origin among the school’s families."
   - `refresh` · Re-enrollment rate · `98%` · "The school’s annual re-enrollment rate."
   - `globe` · Alumni · `4,000+` · "“More than 4,000 alumni,” from the school’s alumni page. Every graduate and former student belongs to the Alumni Association."

   Sources: PROFILE, GUIDANCE, HOME, ADMISSIONS, LOWER, MIDDLE, UPPER, BELONGING, ALUMNI.
   `verify` notes:
   - "Enrollment: the 2026–27 profile’s 2,060 agrees with the division Fast Facts (800, 508, 753). The Employment page says “approximately 2,000”, Donor Recognition “more than 1,900” and the Teaching Fellows job page “approximately 1,829”."
   - "Upper School: the live Upper School page says 753; the 2026–27 profile says 754. The live page wins (2026-12-06 rule)."
   - "Students of color: 38% on the belonging and Lower School pages; 39% in the 2026–27 profile. The live pages win."
   - "Countries: 73 on the homepage and admissions page (and in Global Exposure); 72 on the belonging page."
   - "Alumni: the alumni page says “more than 4,000”; the older Strategic Framework says “nearly 4,000”."
   - "The 45-acre campus is stated only in the 2026–27 profile; the Campus Map page lists buildings with no acreage."

   **`faculty`** (The Faculty). Headline: "The Lower School has 109 faculty and the Middle School
   65. In the Upper School, 68% of teachers hold advanced degrees. The school does not publish
   an Upper School faculty count or how long teachers stay." Cells, in order:
   - `users` · Lower School faculty · `109` · "Faculty in grades TK–5, from the Lower School page."
   - `users` · Middle School faculty · `65` · "Faculty in grades 6–8, from the Middle School page."
   - `users` · Upper School faculty · notStated · "The school does not give a faculty count for grades 9–12."
   - `cap` · Advanced degrees, Upper School · `68%` · "Share of Upper School teachers with advanced degrees, such as a master’s."
   - `cap` · Advanced degrees, Lower and Middle School · notStated · "The school publishes this figure for the Upper School only."
   - `cap` · Master’s degrees · `101` · "Master’s degrees held across the faculty, from the school’s strategic framework."
   - `cap` · Doctorates · `15` · "Doctorates (Ph.D.s) held across the faculty, from the school’s strategic framework."
   - `users` · Faculty of color · `24%` · "Share of faculty who identify as a person of color."
   - `clock` · How long teachers stay · notStated · "The school does not publish how many years teachers stay at PD."

   `note`: strong "Teaching Fellows." · text "The school hires recent college graduates as
   Teaching Fellows, a one-year, full-time post from August to June. Each fellow works with an
   academic department and the program’s director."
   Sources: LOWER, MIDDLE, UPPER, FRAMEWORK, BELONGING, FELLOWS. `verify` notes:
   - "Advanced degrees: the live Upper School page says 68% (as College Support prints, plan consistency7); the 2026–27 profile says 81%."
   - "The Strategic Framework’s “101 master’s degrees and 15 Ph.Ds” has no year. The page cites 2021 merit scholarships and a “50-year history”, so it may be old. The user chose to print it, sourced to the framework (2026-12-16)."
   - "The belonging page’s “64 Faculty have recieved a Global Educator Certificate” is Global Exposure material, left out."

   **`governance`** (Accreditation & Leadership). Headline: "The Southern Association of
   Independent Schools and the Southern Association of Colleges and Schools accredit Providence
   Day. Dr. Glyn Cowlishaw has led it since 2011, and a Board of Trustees governs it." One group,
   no heading, 10 entries (it scrolls):
   - `accredited` · "Southern Association of Independent Schools" · "An accrediting body for independent schools in the South (SAIS)."
   - `accredited` · "Southern Association of Colleges and Schools" · "A regional accrediting body for schools and colleges (SACS)."
   - `member` · "National and state associations" · "NAIS, NCAIS, SAIS, ERB, NACAC, SACAC, ACCIS and the College Board. It is also a member of Global Online Academy, an online course network."
   - `head` · "Dr. Glyn Cowlishaw, Head of School" · "Head of School since 2011. He retires at the end of the 2026–27 school year."
   - `leader` · "Dr. Michael Magno, incoming Head of School" · "Associate Head of School since 2024. He becomes Head of School in June 2027. He joined the faculty in 2002 as a Middle School science teacher."
   - `leader` · "Division heads" · "Erin Harper leads the Lower School, Lee Tappy the Middle School and Tosha Arriola the Upper School."
   - `board` · "Board of Trustees, 2026–27" · "James J. Ratchford, III chairs the board, with Collin Ricks as vice chair, Tareq Amin as treasurer and Edward Henegar as secretary. The school lists every trustee by name. The board sets four fundraising priorities: the Annual Fund, the endowment, capital projects and planned giving."
   - `board` · "Alumni Association" · "Every graduate and former student is a member. Marcus Hughes ’05 is president of its Board of Alumni."
   - `mission` · "The school’s mission" · "“Providence Day School exists to inspire in its students a passion for learning, a commitment to personal integrity, and a sense of social responsibility.”"
   - `plan` · "The Strategic Framework" · `href: FRAMEWORK.url` · "The school’s strategic plan, which it also calls “2030 & Beyond”. It sets goals in six areas: leading the education field; equity, inclusion and belonging; health and well-being; faculty and staff; the campus; and resources for the future."

   Sources: PROFILE, GUIDANCE, LEADERSHIP, TEAM, NEXT_HEAD, BOARD, ALUMNI, ABOUT, FRAMEWORK,
   CAPITAL (for the four priorities). `verify` notes:
   - "SAIS and SACS are named in the 2026–27 profile (“accredited by SAIS and SACS”), linked from the live College Guidance page. The Strategic Framework also cites the SAIS accreditation committee."
   - "Next Head of School: School Leadership says “incoming Head of School (effective June 2027)”. The January 13, 2026 announcement says “Interim Head of School, effective July 2027”. The user chose the School Leadership wording (2026-12-16)."
   - "The board page lists trustees’ children’s class years; not carried."
   - "The Charger Code (Lower School values) is left out: no word chip fits it."

   **`finances`** (The School’s Finances). Headline: "Providence Day’s federal tax filing puts
   its endowment at $28,668,134 on June 30, 2025. The school aims to grow it to $55 million by
   2030. Its Charging Forward Campaign raised more than $27.8 million." Cells, in order. The
   goal sits right after the endowment; the two NOT STATED cells sit after the endowment group:
   - `bank` · Endowment · `$28,668,134` · "An endowment is money the school invests and draws on each year. This is its size on June 30, 2025, from the school’s federal tax filing (Form 990)."
   - `bars` · Endowment goal · `$55 million` · "The school’s strategic framework sets a goal of $55 million by 2030."
   - `bank` · Endowed funds · `40+` · "“More than forty endowed funds” support teaching, student awards and staff training."
   - `heart` · Annual fund raised · notStated · "The Annual Fund pays for part of each year’s budget. The school does not publish how much it raises."
   - `doc` · What tuition covers · notStated · "The school does not say what share of its costs tuition pays."
   - `bank` · Charging Forward Campaign · `href: CAPITAL.url` · `$27.8 million+` · "A capital campaign raises money for buildings and other long-term projects. This one ran from 2013 to 2018. It built the DeMayo Gateway Center, the Levine Academic Center and a parking deck, and doubled the endowment."
   - `heart` · Cornerstone Society · `$40 million+` · "What donors who have each given $100,000 or more over their lifetimes have given together."

   Sources: TAX, FRAMEWORK, ENDOWMENT, CAPITAL, DONORS. `verify` notes:
   - "Endowment: Form 990 for tax year 2024 (July 2024 – June 2025, submitted 2026-05-06), Schedule D, Part V, line 1g, column (a), read on ProPublica 2026-12-16. The site gives no size. Not compared with the $55 million goal."
   - "Revenue, expenses and net assets from the same 990 are printed by Financial Aid & Tuition; not restated here."
   - "The $55 million goal and the $27.8 million are restated in Financial Aid & Tuition (“$55M by 2030”, “more than $27.8 million”); registered in data_dependents.json."

   **`history`** (History). Headline: "Providence Day opened in 1970, when 12 founders started
   it in just 30 days. Capital campaigns since 1987 paid for its arts center, library, athletic
   center and newer buildings." One group, no heading, 14 entries (it scrolls):
   - `1970` · "The school opens" · "Twelve founders go from an idea to an open school in just 30 days. Parents paint classrooms, mow the lawn, serve lunch and turn a carport into a classroom."
   - `1987` · "Soaring to the Future" · "This campaign pays for the McMahon Fine Arts Center, which opens in 1990."
   - `1995–1997` · "The Campaign for Providence Day School" · "It raises $4.2 million to build the Dickson-Hemby Technology Center, with science and computer labs and a 125-seat lecture hall."
   - `1998–2003` · "Tomorrow Begins Today" · "It raises $15.5 million for the Thompson-Jones Library, the Mosack Athletic Center, the endowment and the Annual Fund."
   - `2005` · "Building the Foundations for Life" · "It raises $2.35 million to improve the Brinkley Family Dining Hall and the McMahon Fine Arts Center."
   - `2007` · "The Global Studies Diploma" · "The school begins offering a second diploma in global studies."
   - `2011` · "A new Head of School" · "Dr. Glyn Cowlishaw becomes Head of School."
   - `2013–2018` · "Charging Forward" · `href: CAPITAL.url` · "The campaign ends in December 2018 with more than $27.8 million raised."
   - `2018` · "The Levine Academic Center opens" · "Classes begin there in January 2018."
   - `2023–24` · "Brewster Field opens" · "A lighted turf field for practices, games and school-day use."
   - `2024` · "The 50th Commencement" · "The Class of 2024 holds the school’s 50th Commencement."
   - `2025–26` · "Auerbach Hall opens" · "A building for the youngest students, with the enrichment program, the nurses’ station and offices."
   - `2026` · "The next Head of School is named" · "In January, the Board of Trustees names Dr. Michael Magno to follow Dr. Cowlishaw."
   - `2027` · "A new Head of School" · "Dr. Cowlishaw retires after the 2026–27 school year, and Dr. Magno becomes Head of School in June."

   Sources: FOUNDERS, DONORS, CAPITAL, PROFILE, LEADERSHIP, TEAM, NEXT_HEAD, COMMENCEMENT.
   `verify` notes:
   - "No history page exists (/about/history is a 404). Milestones come from Capital Giving (and History of Philanthropy, which says the same), the founders and 50th Commencement news posts, the profile and the leadership pages."
   - "Founders: the December 2026 news post says “12 founders”; Donor Recognition says “beginning with 12 families”."
   - "Capital Giving prints Brewster Field as “2023-24”; the chip uses the en dash."
   - "Both news posts name students; none is carried."
   - "No list of past Heads of School is published."

   Before keeping each History entry, confirm that no other PD card dates it differently.
   - Global Exposure prints 2007 for the diploma (it agrees).
   - Sports and Arts name the Mosack Athletic Center and the McMahon complex with no year.
   - Re-check with `grep -n` across `src/data/*/providence-day.ts` for Levine, Auerbach,
     Brewster, DeMayo, Dickson, Thompson-Jones and McMahon.

6. **Register the school.**
   - In `src/data/schoolGlance.ts`, import `providenceDay` and add `'providence-day': providenceDay` to `PROGRAMS`.
   - Update the comment above `PROGRAMS` so it names all three schools and their plans.
   - In `src/data/schoolGlance/README.md`, add one line to the intro saying Providence Day followed on 2026-12-16 (this plan).
   - In the README's *Rules* list, add Providence Day's registered dependents beside Country Day's and Latin's.

7. **Dependents registry** (`scripts/data_dependents.json`).
   - **`school-at-a-glance` entry:**
     - Widen the existing College Support review item's field to name Providence Day's restated figure ("for Providence Day: 68% of Upper School teachers with advanced degrees").
     - Add a review item for `src/data/internationalTravel/<slug>.ts`. Field: "countries of family origin and the Global Studies Diploma's first year (for Providence Day: 73 and 2007)". Why: "School at a Glance's Countries of origin cell and History print the same figures (plan addschoolglancepd)".
     - Add a review item for `src/data/financialAidReports.ts`. Field: "the endowment goal and capital-campaign totals (for Providence Day: $55M by 2030, more than $27.8 million for Charging Forward)". Why: "School at a Glance's Finances card prints the same figures (plan addschoolglancepd)".
   - **`college-support` entry:** widen the field to name Providence Day's Advanced degrees, Upper School cell (68%).
   - **New `international-travel` entry:**
     - Triggers: `src/data/internationalTravel/**`.
     - `auto: []`. A missing `auto` crashed the notifier once.
     - Review item: `src/data/schoolGlance/<slug>.ts`, the Countries of origin cell and the 2007 History entry.
     - Commands: `npm run check:consistency -- --report`.
   - **New `financial-aid-tuition` entry:**
     - Triggers: `src/data/financialAidReports.ts`.
     - `auto: []`.
     - Review item: `src/data/schoolGlance/<slug>.ts`, the Endowment goal and Charging Forward Campaign cells and the Charging Forward History entry.
     - Same command.
   - Run `npm run dependents` and confirm every new item prints.

8. **Schema.** Run `npm run schema`, then `npm run check:schema`. The regenerated
   `.claude/docs/DATA-SCHEMA.md` must show:
   - Providence Day in the §1 grid row for the area;
   - "Schools with data: 3/13";
   - Providence Day's column in every per-card table, including the data points the other two schools lack:
     - Lower School students, Middle School students;
     - Average class size, Lower School; Average class size, Middle and Upper School (not stated);
     - Countries of origin;
     - Lower School faculty, Middle School faculty, Upper School faculty (not stated);
     - Master's degrees, Doctorates;
     - the Teaching Fellows note;
     - Endowment goal, Endowed funds, Annual fund raised (not stated), Charging Forward Campaign, Cornerstone Society;
     - the Alumni Association entry.

   If a data point is missing, fix `scripts/gen_data_schema.mjs`, never the doc.

9. **Card links and the floor.**
   - `npm run check:cardlink`. Card titles are shared chrome, so no rename is expected. Run `-- --update` only if it asks.
   - `npm run coverage:floor`: Providence Day gains one area. Record before and after in *Implementation notes*. Davidson Day should stay the floor.

10. **Checks and browser.**
    - Run these checks:
      - `npx tsc -b`;
      - `npm run build` (every chained gate, including `check:moneytext` on the `+` values);
      - `npm run check:plain`: 0 flagged in the new file (aim for grade 8–10);
      - `npm run check:spelling`;
      - `npm run check:consistency`, then `-- --report` to confirm no new R8 conflict on 73, 68%, $55 million or $27.8 million.
    - **Student-name check.** Grep the new data file, the ingested content JSON, the docs note
      and the schema doc for any name that is not an adult in an adult role. Never paste a name
      into the plan, a commit or the PR to report it.
    - **Real Chrome** (headless, never `networkidle`), on `npm run build && npx vite preview`,
      at `/school/providence-day/` with every card open, at 1280 light, 1280 dark and 390.
      Check:
      - the order: Welcome Video → School at a Glance → Latest News, and the top group in the chips and the rail;
      - four tiles; five cards, two-up when closed, with History across the last row;
      - NOT STATED chips 1 / 3 / 0 / 2 / 0, with the legend in Students & Campus, The Faculty and Finances only;
      - Accreditation & Leadership in its scroll box under "10 entries", and History under "14 entries";
      - the Strategic Framework entry, the Charging Forward cell and the Charging Forward History entry each link to their page;
      - `$27.8 million+`, `$40 million+` and `$55 million` render cleanly;
      - `colors.gold` is legible in light and dark;
      - 0 horizontal overflow;
      - `#school-at-a-glance/history` lands and opens;
      - Country Day's and Latin's sections are unchanged.

11. **Mobile audit.** Run `npm run audit:mobile` at its default scope: no render code changes,
    so no `--all`. Log it to a file, and never pipe it through `tail`.

12. **Commit** explicit paths only. Run `git status --short` first.
    - Push and open the PR with `--body-file`, per `/implement`'s own order: it opens the PR after the user's English review.
    - Flip the `INDEX.md` row to *English shipped*.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**
(The adversarial review runs at the end of Phase 1 as usual; it is not a step here.)

### Phase 2 — Every other locale

Only after the user confirms the English. This is research prose only, for every locale in
`PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar. No chrome key is
added, so `src/locales/*.json` do not change.

1. **Splice, never re-extract.** For each locale, run
   `node scripts/i18n_splice_work.mjs --topic school-at-a-glance --lang <code>` (read its usage
   first). Expect "kept" for Country Day's and Latin's units and "added" for Providence Day's.
   A "dropped" count above zero means a misconfigured extract: stop and find out why.

2. **Translate** the added units per `.claude/docs/prose-translation-architecture.md` and the
   *School at a Glance — Phase 2* section of `src/data/overlays/NOTES.md` (line ~3766), and
   follow its keeps. Specific to this school:
   - **Figures are char-for-char:**
     - `16-22`, `2,060`, `$28,668,134` and `TK–12` stay as written;
     - for `45 acres`, `$55 million`, `$27.8 million+` and `$40 million+`, translate the word and keep the figure.
   - **Proper names stay in English:**
     - Charging Forward, Soaring to the Future, The Campaign for Providence Day School, Tomorrow Begins Today, Building the Foundations for Life;
     - Cornerstone Society, Annual Fund, Strategic Framework, “2030 & Beyond”, Global Studies Diploma, Teaching Fellows;
     - every building name;
     - every acronym (SAIS, SACS, NAIS, NCAIS, ERB, NACAC, SACAC, ACCIS), Global Online Academy and the College Board.
   - **Area names in prose:** a mention of another research area uses that locale's
     `topics.<slug>`, never English (memory: *Phase 2 translator brief gaps*).
   - **The mission quote** is translated as a quote, keeping its meaning whole.
   - **RTL periods:** in fa and ar, "James J. Ratchford, III" and "Dr." are handled at render
     by `keepLatinPunctuation()` (plan `rtlpunct`). Never add a bidi mark to the data.
   - **Parallel translators:** give each its own scratch directory (memory: *Parallel locale
     agents collide*).

3. **Build the overlays** `src/data/overlays/school-at-a-glance.<lang>.json` from the work
   files, applied by stamp.

4. **NOTES.md.** Add a dated *Providence Day added* paragraph under the School at a Glance
   section: the unit count, the keeps and any soft spots.

5. **Design project.**
   - Check the project with the artifact tools' `list_files` (slug `61c27c59-5840-4642-8db0-3a225d662262`). If that fails, stop and ask the user to reconnect the Claude artifacts connector.
   - Re-capture *Home*, whose area counts move, per `.claude/docs/design-sync.md` (`design:capture` → `publish_files` → `design:verify`).
   - If the project's *Providence Day School* page shows the research areas, re-capture it too.
   - The two Glance section pages show Country Day and Latin and do not change.
   - Add an `As Built - Index.md` note if that file lists captures. Update `design-sync.md`'s School at a Glance coverage table to three schools.

6. **Commit, push, and flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| `source-material/school-at-a-glance/providence-day/Providence Day - School at a Glance - Official Site Research.md` | new (written 2026-12-16, committed in Step 3) |
| `src/content/school-at-a-glance/providence-day.json`, `src/data/schools.json`, `.claude/docs/school-at-a-glance/**`, `.claude/docs/INDEX.md` | regenerated by the ingest |
| `src/data/schoolGlance/providence-day.ts` | new: the data file |
| `src/data/schoolGlance.ts` | edit: import, `PROGRAMS`, comment |
| `src/data/schoolGlance/README.md` | edit: intro line, dependents line |
| `scripts/data_dependents.json` | edit: two review items, two widened fields, two new entries |
| `.claude/docs/DATA-SCHEMA.md` | regenerated (`npm run schema`) |
| `scripts/card_link_names.json` | only if `check:cardlink` asks for `--update` |
| `src/data/overlays/school-at-a-glance.<lang>.json` (9) and their work files | Phase 2 |
| `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean
- [ ] `npm run build` green (every chained gate, `check:schema`, `check:cardlink` and `check:moneytext` included)
- [ ] `npm run check:metrics`: no new unmatched subtopic
- [ ] `npm run check:plain`: 0 flagged in the area; `npm run check:spelling` passes
- [ ] `npm run check:consistency` passes; `-- --report` shows no conflict on the shared figures
- [ ] `DATA-SCHEMA.md` lists Providence Day and every data point in Step 8
- [ ] `npm run dependents` prints the new entries and items
- [ ] Student-name check on every new and generated file: clean
- [ ] Browser check (Step 10), every item
- [ ] `npm run audit:mobile` (default scope) passes
- [ ] `npm run coverage:floor` before and after, recorded

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `python3 scripts/check_figures.py --topic school-at-a-glance` (per its usage) and
      `npm run check:sepdrift -- --lang <code>` for all nine
- [ ] `npm run check:digits`: review every finding (`16-22` must survive in every locale)
- [ ] `npm run i18n:leaks -- --lang <code>`: nothing left in the area but documented keeps
- [ ] A script scan that each work file holds its own script; `check_work_integrity.mjs` at HEAD
- [ ] Hand spot-check in es and hi
- [ ] Real Chrome, every card open: es, hi, fa at 1280; fa and ar at 390. Check that year spans
      (`1995–1997`, `2023–24`) read in order in RTL, no English sentence remains, and there is 0 overflow
- [ ] `npm run audit:daterender` and `npm run audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| The 68% / 73 / $55M / $27.8M drift between this area and College Support, Global Exposure or Financial Aid | Step 7's dependents entries, in both directions |
| The incoming Head's title changes before or after the build (interim vs permanent) | Step 2's freshness gate on School Leadership; the `verify` note records both wordings |
| The profile PDF moves (Finalsite URLs are versioned) | College Guidance links it, and `GUIDANCE` sits beside it as a source; `/site-recheck` catches a dead link |
| `$27.8 million+` renders badly in a locale | The fallback in *Decisions*; `check:moneytext` and the Phase 2 browser pass |
| `colors.gold` too light or too dark | Step 10 checks both modes; pick another site accent if it fails |

## Open questions

- None open. If the build day's re-verification (Step 2) finds a moved figure, the live page
  wins and the change goes in *Implementation notes*.

## Implementation notes

### Phase 1 (2026-12-16)

- **Freshness gate (Step 2) not run:** the build day is the plan's own date, 2026-12-16, so
  every value was read the same day.
- **Ingest (Step 3):** three expected outputs, a small `schools.json` diff with no reorder.
  Country Day's and Latin's notes changed only their "Rebuilt" date and were reverted.
  `check:metrics`: no new unmatched subtopic (its one unmatched row is Charlotte Christian
  Sports, already on `main`).
- **Deviation, `colors` (Step 4):** the plan fixed `brand` at `#be123c` (`brands.ts`) and asked
  for `gold` from the live site. The site paints neither that crimson nor a gold. Its accents
  are its `:root` `--primary-color` navy `#002855` (headings, banner backgrounds) and
  `--secondary-color` red `#a83338` (page titles, button tiles), read in Claude in Chrome on
  2026-12-16. Navy as `gold` would vanish in dark mode, where the section's ink is mixed from
  `gold`, and `#a83338` beside `#be123c` would be two near-identical reds. Country Day's
  precedent is to reuse the pair its Learning Support section already uses, and Providence
  Day's Learning Support uses exactly the site pair. So the file ships
  `{ brand: '#002855', gold: '#a83338' }`, with the reason in its header comment. Browser
  check: ink 14.8:1 (light) and 14.4:1 (dark); the red rule is 5.9:1 in light and 2.7:1 in
  dark (a decorative rule), and the chips and figures read clearly in both.
- **Wording (Step 5):** one change, forced by the plain-language hook. The Strategic
  Framework entry's 36-word sentence became "It sets goals in six areas. They are leading
  the education field; …". Everything else is the plan's draft.
- **Every source constant is cited** by at least one card; none was dropped.
- **`$27.8 million+` and `$40 million+` kept as values.** `check:moneytext` (10,242 strings,
  10 locales) and the browser render them cleanly, so the plan's fallback was not needed.
- **Schema (Step 8):** every listed data point is in `DATA-SCHEMA.md`. Two expectations did
  not match the generator's format and are not gaps: this section has no "Schools with
  data" line (the `3/13` shows in its `redesign-research` row), and a note shows as the
  generic `*Note paragraph*` row (as Latin's Nest note does). Added beyond the plan: the
  generator's hardcoded dependents paragraph for this area now names Providence Day's five
  restated figures, matching the README.
- **Dependents (Step 7):** the README and the data file's header say **five** restated
  figures (68%, 73, 2007, $55 million, $27.8 million). The plan's Step 6 did not give a
  count. `npm run dependents` prints the two new School at a Glance review items, and a
  simulated hook edit on each new trigger prints the `international-travel` and
  `financial-aid-tuition` entries. `notify_dependents.test.mjs`: 8/8 pass.
- **Coverage floor (Step 9):** Providence Day 11/13 → 12/13 areas (46/46 rows unchanged).
  Davidson Day stays the floor at 34/46 rows (73%), 9/13 areas. `check:cardlink`: ok, no
  update needed.
- **Checks (Step 10):**
  - `tsc -b` clean and `npm run build` green.
  - `check:plain`: the new file has 0 flagged and 0 passages above grade 10.
  - `check:spelling`: 0 British forms. `check:consistency`: R1–R7 and R9–R16 clean.
  - R8: no conflict on 73, 68%, $55 million or $27.8 million.
  - Student-name check over the data file, the content JSON, the docs note, the record and the schema doc: clean. Every name is an adult in an adult role.
- **Browser (headless installed Chrome, `vite preview`), 1280 light, 1280 dark and 390, every card open:**
  - Order: Welcome → School at a Glance → Latest News, the same in the rail.
  - Four tiles. Five cards two-up when closed, with History across the last row.
  - NOT STATED chips 1 / 3 / 0 / 2 / 0, with the legend on the first, second and fourth cards only.
  - "10 entries" and "14 entries" scroll boxes; all three links point to their pages.
  - No verify text in production; 0 overflow; 0 clipped.
  - `#school-at-a-glance/history` opens in view.
  - Country Day's and Latin's sections are unchanged (4 tiles, same chips and captions).
- **`audit:mobile` (Step 11), default scope:** three pages at 320, 360 and 390 px, 0 broken, 0 overflow.
- **Plan Context correction (review #9):** the Context says no Sports card dates the Mosack
  Athletic Center. Sports prints "53,000 sq ft, 2001" (`sportsPrograms/providence-day.ts`
  ~575). That agrees with History, which puts the center in the 1998–2003 Tomorrow Begins
  Today campaign, so nothing on the page conflicts.
- **`schools.json` trailing newline:** `build_docs.py` writes the manifest without one, and
  `main` has one. Restored by hand after each ingest (review #8).
- **Outside the plan's scope (review #1, the user's pick):** Providence Day's Financial Aid
  report said, in a rendered box and its sources line, that Schedule D of the 990 "could not be
  retrieved". The new Finances card prints the Schedule D endowment. Both places are deleted.
  The box's one changed unit was re-spliced in all nine locales: each translation's matching
  last sentence was trimmed, with no new prose, and the nine `financial-aid-report` overlays
  were rebuilt. `check:live` is green; `check:digits` shows 9 units and 0 to review.

### Phase 2 (2026-12-16)

- **The user approved the English** and asked for Phase 2 in a fresh window. Phase 2 is not
  reviewed (`/implement` step 5b).
- **Splice (P2-1):** `i18n_splice_work.mjs --topic school-at-a-glance`, per locale: 246 kept,
  97 added (1,087 words), 0 dropped.
- **Translate (P2-2):** one translator per locale, each in its own scratch folder, wrote a
  stamp→translation map for the 91 prose units; the maps and 6 kept units (the five campaign
  titles in History and `Cornerstone Society`) were applied centrally by `of`. A central scan
  found every English figure in every translation, no foreign script and no bidi mark.
- **Caught at the checks:** bn, fa and it glossed "Class of 2024" with the English, printing
  `2024` twice (`check:digits`: 3 to review). The gloss was dropped; now 0.
- **Overlays (P2-3)** rebuilt for all nine. **NOTES.md (P2-4):** a dated *Providence Day added*
  paragraph with the keeps, the catch and the soft spots.
- **Design project (P2-5):** CSS unchanged (all four `app-css/` chunk hashes match). *Home*
  (Providence Day 13 research areas, 596 source documents) and the *Providence Day School*
  page (cards closed, now with the section) re-captured at `129bb493`, published and verified
  byte for byte. Neither Glance page changes: Providence Day uses only existing shapes.
  `As Built - Index.md` gained a refresh note; `design-sync.md`'s coverage table lists three
  schools, with a new Index row.
- **Deviation:** the *Providence Day School* page now captures at 97,279 bytes, over the
  88,586-byte `ONE_FILE_PROVEN`, so `design:capture` exited 1. That figure is the largest
  write verified so far, not a limit (`publish_files` sends from disk). The page was published
  and verified byte for byte, so `ONE_FILE_PROVEN` in `scripts/design_capture.mjs` and its
  line in `design-sync.md` now say 97,279. That is a one-constant script change outside the
  plan's file list.
- **Checks:** `npm run build` green (all chained gates, `check:live` and `check:runtime` across
  9 locales included); `check_figures.py` and `check:sepdrift` clean ×9; `check:digits` 882
  units, 0 to review (`16-22` intact everywhere); `check:dates` 0; `i18n:leaks` only `45 acres`
  in es and fr and es `Campus` (KEEPs). `check_work_integrity.mjs` clean at HEAD (across the
  splice it counts 246 → 343 as a violation, as Latin's did). Hand spot-check in es and hi; the
  four Latin-script locales read side by side.
- **Browser (headless Chrome, every card open):** es, hi, fa at 1280; fa and ar at 390. Five
  cards with translated headings, 0 overflow, no English sentence (only kept names inside
  translated prose). `1995–1997`, `2013–2018`, `2023–24` and `2026–27` draw in order in fa and
  ar. `audit:daterender` and `audit:mobile` at default scope (3 pages, no render-code change):
  both pass.

### Adversarial review 2026-12-16

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|--:|--:|--:|--:|--:|
| 1 (commit `49f5650a`) | 10 | 9 | 1 | 9 | 0 |
| 2 (fix diff `49f5650a..a778d315`) | 1 | 0 | 1 | 0 | 0 |
| 3 | skipped: pass 2 led to no fix | | | | |
| 4 | skipped: nothing fixed or changed after pass 3 | | | | |

Pass 1 (numbered by severity; the reviewer's number in brackets):

- #1 (R1) must-fix, **fixed**. Financial Aid said, in a rendered box and its sources line, that Schedule D of the 990 "could not be retrieved", while the new Finances card prints the Schedule D endowment. Both places are deleted, and the one changed unit is trimmed to match in all nine locales. This was outside the plan's scope; the user picked it.
- #2 (R3) should-fix, **fixed**. Three "He …" sentences broke the plan's no-pronoun Decision. They now use the role ("Retires …", "Becomes Head of School …", "Joined the faculty …"). The plan's draft in Step 5 kept them.
- #3 (R4) should-fix, **fixed**. The record's Brewster Field quote stopped before "practices … school day". It was re-read live (P17) and completed, with a re-verification note.
- #4 (R5) should-fix, **fixed**. The four older campaigns now link to Capital Giving, per the skill's rule to link every named campaign.
- #5 (R2) should-fix, **fixed**. The verify note and the record said the division Fast Facts "agree" with 2,060, but 800 + 508 + 753 = 2,061. Both now say "one more". The Decisions line above that says they agree is superseded by this.
- #6 (R6) minor, **fixed**. `EMPLOYMENT` (P22, the source of "nonsectarian") added to Students & Campus.
- #7 (R7) minor, **fixed**. `GIVE` (P14) and `ANNUAL_FUND` (P15) added to the Finances sources.
- #8 (R8) minor, **fixed**. The `schools.json` trailing newline is restored.
- #9 (R9) minor, **fixed** (in the notes). The plan's Context was wrong: Sports dates Mosack 2001.
- R10, **rejected**. Flipping the INDEX row is `/implement`'s own stop step.

Pass 2:

- R1, **rejected**. It found the plan's draft text (Decisions, Step 5) still holds the pre-fix wording. The plan keeps its draft as written, and this record is where the fixes are stated.

Fixed, not re-reviewed: none. Open: none.
