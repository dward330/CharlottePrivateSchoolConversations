---
name: addschoolglancecc
title: Add Charlotte Christian School to School at a Glance (four tiles, five cards) and fix three cross-area disagreements, English first
status: implemented
phases: 2
created: 2026-12-16
branch: feat/addschoolglancecc
prs: [588]
---

# Add Charlotte Christian School to School at a Glance

## Goal

Give Charlotte Christian's page the School at a Glance section that Charlotte Country Day,
Charlotte Latin and Providence Day already have: four stat tiles and five cards (Students &
Campus, The Faculty, Accreditation & Leadership, The School's Finances, History). Everything
comes from Charlotte Christian's own pages, its 2026–27 Academic & Student Profile, its
2024–25 Annual Report, and (for the endowment only) its own Form 990. It is the area's fourth
school. It works when the section renders on `/school/charlotte-christian/` between the
Welcome Video and Latest News, with every figure matching the research record. It then needs
to render in all nine prose locales.

It also fixes three places where Charlotte Christian's own pages disagree with each other,
found while researching this section (user request, 2026-12-16: "research and fix them in
this plan with your recommendation"). Sports' state-title count moves from 42 to the
school's itemized 46. College Support's Class of 2026 scholarship line takes the school's
exact $3,164,588. The AP count needs no parent-facing change, only a corrected dev comment.

## Context

- **The area is built** (plans `addschoolglanceccd` #582, `addschoolglancelatin` #585,
  `addschoolglancepd` #587).
  - Contract: `src/data/schoolGlance.ts` (types, `SCHOOL_GLANCE_CARDS`, `PROGRAMS`, the
    overlay loader, `glanceCardIsWide`).
  - Data rules: `src/data/schoolGlance/README.md`.
  - Renderer: `src/components/SchoolGlance.tsx` (no change in this plan).
  - **Nearest model: `src/data/schoolGlance/providence-day.ts`.** Mirror its file shape
    (header comment, `BASE` + `src()` helper, source constants, cards in registry order).
  - Method and constraints: `.claude/skills/school-at-a-glance/SKILL.md` (*Layout and order*,
    *Hard constraints*).
  - The Providence Day plan, `.claude/plans/addschoolglancepd.md`, is the worked precedent,
    including its *Implementation notes* (the ingest's trailing-newline and note-date traps).
- **Two gates** turn the section on: the research record under
  `source-material/school-at-a-glance/charlotte-christian/`, and the data file registered in
  `PROGRAMS`.
- **Ingest:** `RULES['school-at-a-glance']` in `src/lib/metrics.ts` is a catch-all onto
  `redesign-research`, so the record cannot slugify into an unapproved card.
- **Translation fields** (`scripts/i18n_fields.mjs`, ~line 999 on, `WORDED_VALUES` ~line
  1093): a grid-cell `value` with two or more letters (`50+ acres`, `10 years`,
  `$63.6 million`, `$18.6 million`, `JK–12`) is promoted to prose, so the translator moves
  the word and keeps the figure. A pure figure (`1,334`, `18 - 24`, `92.1%`, `200+`, `130+`)
  is skipped. Year and word chips and `href` are skipped.
- **Scroll threshold:** an entries card with more than six entries scrolls
  (`ENTRIES_SCROLL_MIN = 6`, `SchoolGlance.tsx`). Accreditation & Leadership has 10 entries
  and History 22, so **both scroll**.
- **Card count is odd (5)**, so History spans the last row when closed.
- **Where Charlotte Christian's other areas print the same facts.** Checked 2026-12-16.
  Only rendered cards count (prose in `src/content/**` renders on no school page; memory:
  *ProseContent renders on NO school page*):
  - **The Arts** (`src/data/artsPrograms/charlotte-christian.ts` line ~106, rendered
    enrichment text): "The Center for Worship and Performing Arts opened in Fall 2017 as
    Phase 1 of the master campus plan." History's 2017 entry agrees.
  - **Sports** (`src/data/sportsPrograms/charlotte-christian.ts` lines ~515–519, the
    facilities list): "Saleh Athletic Center … broke ground Nov 2025", "Harvick Field House &
    Tennis … opened Nov 2022; eight courts", "Guy Field … opened Nov 2022". History's 2022
    complex entry and 2027 Saleh entry agree. Sports prints no campus acreage. Its "Forty-two
    state championships" is a Sports figure and is not restated here.
  - **College Support** names 442 Upper School students **only in a `verify` flag** (line
    ~586), so there is no rendered figure to match (as with Providence Day's 754).
  - **Financial Aid & Tuition**: the rendered report (`src/data/financialAidReports.ts`
    `CHARLOTTE_CHRISTIAN`, line ~648) prints no endowment, net-asset or debt figure; its
    sources line cites the annual reports and the 990s. The deep-dive prose (unrendered,
    `src/content/financial-aid-tuition/charlotte-christian.json`) prints the 990's revenue,
    expenses and net assets ($63,603,101 for FY2025) and lists "the balance of the
    endowment" as unpublished by the school. That is true of the school's own pages; this
    area cites the 990 for it, so there is no conflict. The annual report's $63.6 million
    and the 990's $63,603,101 are the same year and agree.
  - **Faith & Spiritual Life** (`src/data/faithLife/charlotte-christian.ts`) prints the core
    values and the "not under the direction … of any particular church" quote. This area does
    not restate them; it says only "independent and non-denominational", from the profile.
- **Dependents registry** (`scripts/data_dependents.json`) has a `school-at-a-glance` entry
  with review items for College Support, Sports, Arts, Global Exposure, Financial Aid and the
  overlays, and reverse entries `college-support`, `sports`, `international-travel`,
  `financial-aid-tuition`. It has **no** entry triggered by `src/data/artsPrograms/**`.
- **Colors:** Charlotte Christian's Faith & Spiritual Life section uses
  `{ brand: '#1e40af', gold: '#60a5fa' }` (`src/data/faithLife/charlotte-christian.ts` line
  ~90); `src/data/brands.ts` line ~159 gives `#1e40af` ("Knights — royal blue & white").
- **Three disagreements on the school's own pages**, researched 2026-12-16 in Claude in
  Chrome. The evidence is in the three research records listed under *Source material*.
  1. **State championships (Sports).** The live Knights Accolades page says "The school has
     compiled 42 team state crowns in seven different sports", then gives "a complete list of
     state championship teams" that totals **46**: baseball 18, football 9, basketball 7
     (boys 3, girls 4), track and field 4 (boys 2, girls 2), softball 3, girls cross country
     3, dance 2. Mission & History says "44 team state athletic championships". The list
     holds the 2025 softball and track titles and the 2026 baseball title, so it is the most
     recently updated; the 42 sentence was not updated. The Sports card prints 42 in three
     places (`src/data/sportsPrograms/charlotte-christian.ts`): the `offered.subhead` (~line
     31, "Forty-two state championships across seven different sports — …"), the stat tile
     (~line 36, `{ value: '42', label: 'state titles in 7 sports' }`) and the baseball
     `seasonDetail` text (~line 196, "… and the school counts 42 team state crowns in all").
     The Sports record has said since 2026-07 that the list totals 46. No Compare row holds a
     title count. The Sports type has no dev-only note field on these cards, so the
     bookkeeping goes in a `//` comment beside the tile, as the file does elsewhere.
  2. **Class of 2026 scholarships (College Support).** The Admissions FAQ says "The senior
     class of 2026 was awarded more than $6.4 million in scholarships and awards." The Upper
     School page says "more than $3 million"; the 2026–27 profile "Over $3 million … based on
     outstanding academic achievement"; and the school's own **Celebrating Seniors 2026**
     (linked from College Counseling and the Upper School page) prints "**$3,164,588** in
     College and University Scholarships (through 5/18/26)". The $6.4 million is the Class of
     **2025** total ("Celebrating the Class of 2025"): the FAQ changed the year, not the
     figure. College Support (`src/data/collegeSupportPrograms/charlotte-christian.ts`
     ~lines 610 and 624–625) prints a `$3M+` tile, "Over $3M in academic scholarships
     offered · Class of 2026" and "$6.4M scholarships · Class of 2025", all correct as
     written. Its `flags` array on that card is empty (~line 631).
  3. **AP count (Course Offerings, Compare).** The Admissions FAQ says "21 Advanced
     Placement and college-level courses" and Mission & History "22 Advanced Placement and
     college level classes". Both count AP plus Calculus III: the FAQ's 21 is the profile's
     20 APs + Calculus III, and the history page's 22 is the curriculum guide's 21-line AP
     roster + Calculus III. The app prints neither. Compare (`src/data/metricValues.ts`
     ~line 291) shows `21 AP`, the guide's roster, and the Course Offerings teaser says "21 AP
     courses on the guide's AP list". Both are right. Only the Compare cell's `//` comment is
     wrong: it says the roster is "corroborated by the admissions FAQ", but the FAQ's 21 is a
     different count. The College Support checklist ask (~line 786, "your guide and profile
     together name 22 AP courses") is accurate (22 distinct AP titles across the two) and
     stays.
- **The design project** holds *Home*, *Providence Day School*, *School Page (K-8)* and the
  two Glance section pages (Country Day; Charlotte Latin variant). It has **no Charlotte
  Christian page**, so Phase 2 re-captures *Home* only (area counts move).

## Decisions

- **Source:** the research record
  `source-material/school-at-a-glance/charlotte-christian/Charlotte Christian - School at a Glance - Official Site Research.md`
  (read and re-verified 2026-12-16; sources C1–C18). Every printed fact traces to it.
- **User decisions, 2026-12-16 (`/school-at-a-glance` Step 6):**
  - Proceed: "Proceed to /plan (Recommended)".
  - Hendrick Center year: **"2014, when it opened (Recommended)"**. The chip is `2014` and
    the text says it opened for the 2014–15 school year (Master Campus Plan, C6). The 2013
    dating on Mission & History (C1) and Leadership (C3) is a dev-only `verify` note.
  - Annual-report percentages: **"As printed: 92.1% (Recommended)"**. `92.1%`, `5.5%`,
    `66.4%` and `24.4%` are copied with their decimal, char-for-char, so a parent can match
    the report (precedent: College Support prints `54.7%`).
- **Total enrollment 1,334** (profile C14, "through Aug. 31, 2026", linked from the live
  College Counseling page). Mission & History and Leadership say "more than 1,300"
  (consistent). The annual report's 1,278 is 2024–25, an earlier year, printed only in the
  enrollment-trend cell.
- **Division counts from the profile** (486 JK–4, 406 grades 5–8, 442 grades 9–12). No
  dependent: College Support's 442 is a verify flag only.
- **No student-to-teacher ratio is published.** The FAQ states a goal, not a figure. It is a
  NOT STATED cell, and the tile row fills from the year founded and then class size.
- **Tiles:** `1,334` · `95%` · `1950` · `18 - 24`.
- **Retention, not re-enrollment.** The annual report's word is "Retention". The cell and the
  tile use it and do not define it (the report does not).
- **Class size `18 - 24`** is copied as printed, spaces and hyphen included (a figure field,
  never re-typed).
- **Average tenure `10 years`** is printed. All three shipped schools carry "How long
  teachers stay" as NOT STATED; this is the first published figure. The text keeps the FAQ's
  basis ("average", "faculty").
- **56% advanced degrees** keeps the FAQ's exact basis: "have or are working toward". Never
  shorten it to "hold".
- **Endowment from the Form 990** (the site states none): **$1,217,140** on June 30, 2025.
  Source: Schedule D, Part V, line 1g, column (a); tax year 2024; EIN 56-0750913. ProPublica
  shows no submission date (the PDF file name carries `2026072824435547`); the `verify` note
  says so.
- **Net assets and debt from the annual report** ($63.6 million and $18.6 million, June 30,
  2025), with the 2022–23 values for a trend. The skill names Charlotte Christian's net
  assets and debt by year as data points to carry. Revenue and expenses from the 990 stay
  in Financial Aid's prose and are not restated.
- **The Financial Assistance contributions row is not printed** (Financial Aid prints it).
- **Values with "more than"** take a trailing `+`, as `5,000+` and `4,000+` did: `50+ acres`
  ("more than 50 acres"), `130+` ("more than 130 different Christian churches"), `200+`
  ("200-plus employees").
- **Saleh, not Selah.** The Master Campus Plan and Sports spell it Saleh; Leadership's
  "Selah" is a `verify` note. The January 2027 opening is the Leadership page's own
  statement, printed as a plan ("is due to open").
- **Phase 2 athletic complex = November 2022** (Master Campus Plan, matching Sports).
  Leadership's "2020" is a `verify` note.
- **Comparisons left out:** the FAQ's "first school in the state of North Carolina to partner
  with BluePoint Alert Solutions". The 2026 entry's "largest student enrollment" compares the
  school with itself and stays as "its largest enrollment".
- **No Heads of School group** and no founders' names: the school publishes neither.
- **No alumni cell or tile:** no count is published, and an alumni count is not a gap a
  parent needs flagged.
- **No personal staff detail.** The Head of School bio describes his family and church role;
  only his work roles are carried. The annual report's staff email is not carried.
- **Pronouns:** never use one for a named person. Use the name or the role.
- **The design project is not redrawn.** Adding a school is data (CLAUDE.md), and every cell,
  entry, icon and word chip below exists. Phase 2 re-captures *Home*.
- **State titles: print 46, attributed to the school's own list** (recommendation, user asked
  for it 2026-12-16). Why 46 and not 42: the school's itemized list is the only one of its
  three figures a parent can check title by title, it is the one kept current (2025 and 2026
  titles are on it), and the card's own baseball figure (18) already comes from it. Counting
  the school's listed items is the "counted means listed" rule, not an estimate. The 42 and
  44 sentences go in a `//` comment, never in parent text. The wording says "on the school's
  own list", so a parent who sees "42" in the sentence above the list knows where 46 comes
  from. Not chosen: keeping 42 (a headline the school's own list contradicts), or printing
  all three (makes the card sound unsure of a figure the list settles).
- **Scholarships: name the exact 2026 figure; keep the 2025 line.** Replace "Over $3M in
  academic scholarships offered · Class of 2026" with the school's own dated total,
  "$3,164,588 in college and university scholarships · Class of 2026". Keep "$6.4M
  scholarships · Class of 2025" (right, from the 2025 document) and the `$3M+` tile (the
  profile's academic-merit wording, which agrees). Add a dev-only `verify` flag recording that
  the FAQ's "$6.4 million" for 2026 repeats the 2025 total. Live page vs live page is normally
  "show both" (category B), but here one live page is plainly stale: three school sources,
  including the dated class document, agree on about $3 million.
- **AP count: no parent-facing change.** Fix the Compare cell's `//` comment only. Neither
  school total is printed, so there is nothing for a parent to see disagree.
- **These fixes are data corrections inside existing cards.** They re-use existing fields and
  add no card, row or chrome key, so no UX approval is needed. They add prose units to
  translate in Phase 2 (two in Sports; two in College Support, the scholarship line and its new
  verify flag, which College Support's extractor treats as prose).

## Approvals needed

None.
- The user approved the GO and the two decisions above on 2026-12-16.
- No new card, cell kind, icon, word chip or tile shape is added. Every data point beyond the
  design (division and trend enrollment, churches, tenure, net assets, debt, the revenue and
  spending mix, the Annual Fund goal, capital gifts, Giving Day, NCDPI, the Master Campus
  Plan link, Apple Distinguished School, the JK–4 note) is covered by the standing approval
  of 2026-12-14.
- The three cross-area fixes are the planner's recommendations, made at the user's request
  (2026-12-16). The user sees them rendered at the English review and may reverse any one
  there (for example, keep 42 with an attribution).

## Source material

- `source-material/school-at-a-glance/charlotte-christian/Charlotte Christian - School at a Glance - Official Site Research.md`:
  written by `/school-at-a-glance` on 2026-12-16. It is **uncommitted**. `/implement`
  commits it on the branch and ingests it (Step 3).
- Three existing records, each given a dated paragraph under an **existing** heading on
  2026-12-16 (no new `##` heading, so no new subtopic). All three are **uncommitted** and are
  re-ingested in Step 3:
  - `source-material/sports/charlotte-christian/Charlotte Christian - Sports - Redesign Research 2026.md`
    (section 2): the live Accolades list, year by year, totaling 46; the 42 and 44 sentences.
  - `source-material/college-support/charlotte-christian/Charlotte Christian - College Support - Acceptances Window 2023-2026.md`
    (Findings, item 3): Celebrating Seniors 2026 ($3,164,588 through 5/18/26, its URL), the
    Upper School, profile and FAQ statements, and the diagnosis. No student name is recorded.
  - `source-material/course-offerings/charlotte-christian/Charlotte Christian - Course Offerings - Curriculum Guide.md`
    (after the AP-count caveat): the FAQ's 21 and the history page's 22, and what each counts.

## Out of scope

- Compare rows (the area is in `COMPARE_DEFERRED_TOPICS`).
- Any component, CSS or chrome key. Any other school.
- Figures other areas own: AP and honors counts, scholarship totals, state championships,
  sports and arts details, tuition and aid, the 990's revenue and expenses, the Financial
  Assistance contributions row, the core values.
- Telling the school its pages disagree (the FAQ's $6.4 million, the Accolades "42"). The
  app follows the school's own best evidence; it does not contact the school.
- Rewording the College Support checklist ask about the AP count (it is accurate).
- Updating the three cards that cite the profile at its old URL
  (`v1725038322/…/2024_USprofile_admiss.pdf`). It still serves the same PDF (HTTP 200).

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancecc`.

2. **Freshness gate.** If the build day is not 2026-12-16, re-check in Claude in Chrome. The
   site answers scripted fetches with a Cloudflare challenge, so read from a
   charlottechristian.com tab. Its site-wide "Priority Applications" pop-up is an
   `<article>`: remove `article`, `header`, `footer` and `nav` before reading `<main>`, or
   fetch same-origin and parse `textContent`. Re-check:
   - Admissions FAQs (18 - 24; 56%; 10 years; 130 churches; the JK–4 assistant);
   - Leadership (June 2010; 200-plus; more than 1,300; board officers; seven meetings);
   - Mission & History (1950, 1960, 1964, 1969, 1972, 1976, 1982, 1997);
   - About (SAIS, SACS/Cognia, NCDPI, memberships);
   - Capital Giving (more than 50 acres), Annual Fund ($700,000), Giving Day (close to
     $500,000), Master Campus Plan (the dates in History);
   - the College Counseling page still links the 2026–27 profile, and the Annual Report page
     still links the 2024–25 report (a newer report would change the finance and retention
     figures: stop and ask the user);
   - for Step 10: the Knights Accolades list (still 46, the sentence still 42), the FAQ's
     scholarship and AP sentences, and the Celebrating Seniors 2026 link. If the school has
     corrected its 42 or its FAQ, follow the corrected page and note it.

   Add `### Re-verification <date> (/implement)` under the record's `## Method`. If a value
   moved, the live page wins and the data file follows it.

3. **Commit and ingest the research record.**
   - Stage only the record's explicit path.
   - Run the `ingest-source-material` skill for topic `school-at-a-glance`, school
     `charlotte-christian`.
   - Expect three outputs: `src/content/school-at-a-glance/charlotte-christian.json`; a
     `charlotte-christian` entry under the topic in `src/data/schools.json`; its
     `.claude/docs/school-at-a-glance/` note.
   - If `schools.json` shows a large reorder, restore HEAD's order (memory: *Two-topic ingest
     reorders the manifest*). Restore its trailing newline (`build_docs.py` drops it).
   - Revert any regenerated note for another school that changed only its date.
   - Also commit and re-ingest the three edited records (Sports, College Support, Course
     Offerings; see *Source material*), each by explicit path, for school
     `charlotte-christian`. Their headings are unchanged, so each topic's subtopics must be
     unchanged too: the regenerated `src/content/<topic>/charlotte-christian.json` gains the
     new paragraph and nothing else moves.
   - `npm run check:metrics` must show no new unmatched subtopic.

4. **Confirm `colors`.** Start from the Faith & Spiritual Life pair,
   `{ brand: '#1e40af', gold: '#60a5fa' }`. In Claude in Chrome, read the computed colors of
   charlottechristian.com's headings, banners and buttons. If the site's own blue and accent
   differ materially, follow Providence Day's precedent: use the pair the school's other
   section already uses when it matches the site, otherwise the site's own pair, checked for
   dark mode (a navy `gold` vanishes in dark mode). Record the values and the elements they
   came from in the data file's header comment. Step 11 checks them in light and dark.

5. **Write `src/data/schoolGlance/charlotte-christian.ts`**, exporting
   `charlotteChristian: SchoolGlanceProgram`.
   - Mirror Providence Day's file: a header comment (sources, the annual report, the 990,
     what is kept out on purpose, the restated facts and where, the colors' origin) and a
     `src()` helper. Labels read `charlottechristian.com — <label>`, with
     `BASE = 'https://www.charlottechristian.com'`.
   - The wording below is the approved draft. Keep it unless the plain-language hook or the
     record forces a change, and record any change in *Implementation notes*. Use curly
     apostrophes (`’`), as the shipped files do.

   **Sources:**
   - `HISTORY` `/about/mission-history` "Mission & History"
   - `ABOUT` `/about` "About: Accreditation and memberships"
   - `LEADERSHIP` `/about/leadership` "Leadership and Board of Trustees"
   - `FAQ` `/admissions/faqs` "Admissions FAQs"
   - `CAMPUS_PLAN` `/about/master-campus-plan` "Master Campus Plan"
   - `CAPITAL` `/support-christian/capital-giving` "Capital Giving"
   - `ANNUAL_FUND` `/support-christian/annual-fund` "Annual Fund"
   - `REPORT_PAGE` `/support-christian/annual-report` "Annual Report (links the report)"
   - `ENDOWMENT` `/support-christian/endowment-planned-giving` "Endowment & Planned Giving"
   - `GIVING_DAY` `/support-christian/24-hour-giving-challenge` "Giving Day Challenge"
   - `COUNSELING` `/academics/college-counseling` "College Counseling (links the profile)"
   - `APPLE` `/academics/apple-distinguished-school` "Apple Distinguished School"
   - `EMPLOYMENT` `/about/employment` "Careers at Christian (staff benefits)"
   - `REPORT` `https://resources.finalsite.net/images/v1768875054/charlotte/charlotte/charlotte/charlotte/qz5ejjvxrr9esc8ziod3/2024-25_AnnualReport.pdf`, full label `2024–25 Annual Report (PDF)`
   - `PROFILE` `https://resources.finalsite.net/images/v1793150802/charlotte/b12msqpqbmeqjqgszan1/2026_USprofile_admiss.pdf`, full label `2026–27 Academic & Student Profile (PDF)`
   - `TAX` `https://projects.propublica.org/nonprofits/organizations/560750913/202600919349301755/full`, full label `Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)`

   If a constant ends up cited by no card, `tsc -b` rejects it. Give it to the card whose
   fact it supports, or drop it, and say which in *Implementation notes*.

   **`stats`** (four, in this order):
   1. `1,334` · "students enrolled" · note "2026–27, junior kindergarten through grade 12"
   2. `95%` · "retention" · note "the school’s retention rate for 2024–25"
   3. `1950` · "year founded" · note "opened as Calvary Christian Day School"
   4. `18 - 24` · "students per class" · note "the range of class sizes, JK–12"

   **`size`** (Students & Campus). Headline: "Charlotte Christian enrolled 1,334 students for
   2026–27, from junior kindergarten through grade 12. Classes range from 18 to 24 students,
   and its retention rate was 95% in 2024–25." Cells, in order:
   - `users` · Students enrolled · `1,334` · "Total enrollment through Aug. 31, 2026, from the school’s 2026–27 profile."
   - `users` · Lower School students · `486` · "Students in grades JK–4."
   - `users` · Middle School students · `406` · "Students in grades 5–8."
   - `users` · Upper School students · `442` · "Students in grades 9–12."
   - `chart` · Enrollment, 2022–23 · `1,183` · "Total enrollment in 2022–23. It was 1,239 in 2023–24 and 1,278 in 2024–25, from the school’s annual report."
   - `chart` · Students per teacher · notStated · "The school gives no student-to-teacher ratio."
   - `monitor` · Class size · `18 - 24` · "Students per class, JK–12. Upper School AP and honors classes may have as few as five."
   - `users` · Grades served · `JK–12` · "A Christ-centered, non-denominational, college-prep day school."
   - `pin` · Campus · `50+ acres` · "One campus at 7301 Sardis Road in Charlotte."
   - `heart` · Churches · `130+` · "Families belong to more than 130 different Christian churches."
   - `refresh` · Retention rate · `95%` · "The school’s retention rate for 2024–25, from its annual report. It was 94% in 2022–23 and 96% in 2023–24."

   `note`: strong "Two adults in the youngest classes." · text "Every JK through grade 4
   class has a full-time teacher and a teacher’s assistant."
   Sources: PROFILE, COUNSELING, REPORT, REPORT_PAGE, FAQ, CAPITAL, HISTORY.
   `verify` notes:
   - "Enrollment: the 2026–27 profile says 1334 (through Aug. 31, 2026); Mission & History and Leadership say “more than 1,300”. The annual report’s 1,278 is 2024–25."
   - "Division counts are the profile’s (486, 406, 442 add to 1,334). College Support names 442 only in a verify flag."
   - "Retention: the annual report does not define the term. Read as students returning; not printed as a definition."
   - "The FAQ states a student-to-teacher ratio goal but no figure."

   **`faculty`** (The Faculty). Headline: "Charlotte Christian has more than 200 employees.
   Of its faculty, 56% have or are working toward an advanced degree, and teachers stay an
   average of 10 years. The school does not say how many of its employees teach." Cells, in
   order:
   - `users` · Employees · `200+` · "Faculty and staff together, from the Head of School’s page."
   - `users` · Teachers · notStated · "The school does not say how many of its employees teach."
   - `cap` · Advanced degrees · `56%` · "Faculty who have or are working toward a master’s or Ph.D."
   - `clock` · How long teachers stay · `10 years` · "Average faculty tenure, from the admissions FAQ."

   `note`: strong "Support for teachers." · text "The school lists professional
   development, a mentoring program and help toward an advanced degree among its staff
   benefits."
   Sources: FAQ, LEADERSHIP, EMPLOYMENT. `verify` notes:
   - "200-plus employees (Leadership) counts all staff. No teacher count is published on the FAQ, Leadership, Employment, profile or annual report."
   - "The 56% includes faculty still working toward a degree; never print it as “hold”."

   **`governance`** (Accreditation & Leadership). Headline: "The Southern Association of
   Independent Schools, the Southern Association of Colleges and Schools and the North
   Carolina Department of Public Instruction accredit Charlotte Christian. Barry Giller has
   led it since June 2010, and a Board of Trustees governs it." One group, no heading,
   10 entries (it scrolls):
   - `accredited` · "Southern Association of Independent Schools" · "An accrediting body for independent schools in the South (SAIS)."
   - `accredited` · "Southern Association of Colleges and Schools" · "A regional accrediting body (SACS), through its division Cognia. The school first earned it in 1982."
   - `accredited` · "North Carolina Department of Public Instruction" · "The state’s education agency (NCDPI) also accredits the school."
   - `member` · "Associations" · "CESA, which serves Christian schools and reviews each member’s leadership, academics and programs; NCAIS; CAIS; and the NCISAA. It also belongs to NACCAP, SACAC and NACAC, three college admission groups."
   - `head` · "Barry Giller, Head of School" · "Head of School since June 2010. Also president of the North Carolina Independent Schools Athletic Association."
   - `leader` · "Associate Heads of School" · "Dr. Theresa Kasay and Shonn Brown."
   - `leader` · "Division principals" · "Brandon Henderson leads the Lower School, Danielle Record the Middle School and Dr. Phil Masters the Upper School."
   - `board` · "Board of Trustees" · "Mark Collins chairs the board, with Clint Maddox as chair-elect, Pier Scott as chaplain, Robert McLean as treasurer and Leslie Kincheloe as secretary. The school lists every trustee by name. The board meets seven times a year and hires the head of school. The school is independent and non-denominational."
   - `mission` · "The school’s mission" · "“Charlotte Christian School is a Christ-centered, college preparatory school, equipping and developing students to effectively integrate Biblical truth and learning into their daily lives and to impact the culture for Christ.”"
   - `plan` · "The Master Campus Plan" · `href: CAMPUS_PLAN.url` · "It adds outdoor athletic facilities, a new athletic center and new middle and upper school buildings. The athletic center is its last building."

   Sources: ABOUT, PROFILE, COUNSELING, HISTORY, LEADERSHIP, CAMPUS_PLAN, CAPITAL.
   `verify` notes:
   - "Mission & History calls SACS-CASI a division of AdvancED; the About page says Cognia (AdvancED’s later name). About is used."
   - "NACCAP, SACAC and NACAC are listed in the 2026–27 profile; the rest on the About page’s memberships list."
   - "The Head of School bio’s family and church details are personal and not carried. Sports also names him NCISAA president."

   **`finances`** (The School’s Finances). Headline: "Charlotte Christian’s annual report
   puts its net assets at $63.6 million and its debt at $18.6 million on June 30, 2025. Its
   federal tax filing puts the endowment at $1,217,140. Tuition brought in 92.1% of 2024–25
   operating revenue." Cells, in order (the balance-sheet cells first, then the revenue and
   spending shares, then giving):
   - `bank` · Endowment · `$1,217,140` · "An endowment is money the school invests and draws on each year. This is its size on June 30, 2025, from the school’s federal tax filing (Form 990)."
   - `bank` · Net assets · `$63.6 million` · "What the school owns minus what it owes, on June 30, 2025, from its annual report. It was $43.1 million in 2022–23."
   - `bars` · Total debt · `$18.6 million` · "Debt still owed on June 30, 2025, down from $19.7 million in 2022–23. In December 2019 the school took out a $20 million long-term loan at an average rate of 2.7%."
   - `doc` · Tuition’s share of revenue · `92.1%` · "Net tuition’s share of 2024–25 operating revenue, from the annual report."
   - `heart` · Gifts’ share of revenue · `5.5%` · "Gifts’ share of 2024–25 operating revenue."
   - `bars` · Salaries and benefits · `66.4%` · "Their share of 2024–25 operating spending. Buildings and operations took 24.4%."
   - `heart` · Annual Fund, 2024–25 · `$683,930` · "Gifts to the yearly fund for day-to-day needs, from the annual report."
   - `heart` · Annual Fund goal · `$700,000` · "The school’s goal for this year’s Annual Fund."
   - `bank` · Capital gifts, 2024–25 · `$4,579,036` · "Gifts for buildings and campus projects, from the annual report."
   - `heart` · Giving Day · `$95,450` · "Raised from 181 donors on March 11, 2025, for a new Lower School classroom, workroom and bookroom. Seven Giving Days have raised close to $500,000."

   `note`: text "An outside firm audits the school’s finances every year and reports to the
   board of trustees."
   Sources: TAX, REPORT, REPORT_PAGE, ENDOWMENT, ANNUAL_FUND, GIVING_DAY. `verify` notes:
   - "Endowment: Form 990 for tax year 2024 (July 2024 – June 2025), Schedule D, Part V, line 1g, column (a), read on ProPublica 2026-12-16. ProPublica shows no submission date (PDF stamp 2026072824435547). The site gives no size. Board-designated 56.490%, permanent 43.510% (not printed)."
   - "Net assets: the annual report’s $63.6 million agrees with the same year’s 990 ($63,603,101), which Financial Aid’s prose prints. Revenue and expenses stay there."
   - "The annual report’s Financial Assistance contributions row belongs to Financial Aid & Tuition; not printed."
   - "Percentages are printed with the report’s decimal (user, 2026-12-16)."

   **`history`** (History). Headline: "Charlotte Christian opened in 1950 as Calvary
   Christian Day School, moved to Sardis Road in 1972 and took its present name in 1976. New
   Middle and Upper School buildings opened in 2022 and 2023." One group, no heading,
   22 entries (it scrolls):
   - `1950` · "The school opens" · "Calvary Christian Day School opens for kindergarten through grade 6."
   - `1960` · "Christian High School is founded" · "A group of local businessmen organizes a Christian high school."
   - `1964` · "The first graduating class" · "Christian High School graduates its first class, seven seniors."
   - `1969` · "The two schools merge" · "They become Christian School Association of Charlotte, Inc., one school from kindergarten through grade 12."
   - `1972` · "The move to Sardis Road" · "The school moves to its present campus."
   - `1976` · "A new name" · "The school is renamed Charlotte Christian School."
   - `1982` · "SACS accreditation" · "The school earns accreditation from the Southern Association of Colleges and Schools."
   - `1997` · "The Early Education Building" · "A building for the youngest students opens."
   - `2010` · "A new Head of School" · "Barry Giller becomes Head of School in June."
   - `2012` · "Warner Field House and the Guy Gym" · "Work begins in May on a 7,800-square-foot field house and a larger gym."
   - `2013–14` · "All-inclusive dining" · "Lunch for every student becomes part of tuition."
   - `2014` · "The Hendrick Center for Arts and Science" · "It opens for the 2014–15 school year, with space for every grade level."
   - `2015` · "A new media center, field and track" · "The renovated Bryte Little Efird Media Center opens, and the athletic field and track are rebuilt."
   - `2017` · "The Center for Worship and Performing Arts" · `href: CAMPUS_PLAN.url` · "It opens in the fall as Phase 1 of the Master Campus Plan."
   - `2022` · "The Middle School Building" · "It opens in August and doubles the middle school’s space."
   - `2022` · "A new athletic complex" · "In November, Phase 2 of the Master Campus Plan opens the Harvick Field House, Guy Field and eight tennis courts."
   - `2022–2026` · "Apple Distinguished School" · `href: APPLE.url` · "Apple recognizes the school for how it uses Apple products in teaching."
   - `2023` · "The Upper School Building" · "It opens in August, with 15 classrooms and four science labs."
   - `2024` · "A renovated dining hall" · "It opens in August, with the Campus Cup coffee shop."
   - `2025` · "The Efird Administration Building" · "Its renovated third floor opens in August."
   - `2026` · "The 75th year" · "The school begins its 75th year with its largest enrollment, more than 1,300 students."
   - `2027` · "The Saleh Athletic Center" · `href: CAMPUS_PLAN.url` · "The last building in the Master Campus Plan is due to open in January 2027, with the school’s main gym."

   Sources: HISTORY, LEADERSHIP, CAMPUS_PLAN, CAPITAL, APPLE, FAQ. `verify` notes:
   - "Hendrick Center: Mission & History and Leadership say 2013; the Master Campus Plan says “completed in July 2014 for the opening of the 2014-15 school year”. The user chose 2014 (2026-12-16)."
   - "Phase 2 athletic complex: Leadership says 2020; the Master Campus Plan says November 2022, as Sports prints."
   - "Leadership spells it “Selah Athletic Center” (opening January 2027); the Master Campus Plan and Sports spell it Saleh."
   - "Dining program: Leadership’s “(2013-14)”; the chip keeps the en dash house style."
   - "No list of past Heads of School and no founders’ names are published."
   - "The homepage quotes named graduates; none is carried."

   Before keeping each History entry, run
   `grep -n -i -E "hendrick|warner|guy (gym|field)|harvick|saleh|worship and performing|media center|efird|early education|1950|1972|1976" src/data/*/charlotte-christian.ts`
   and confirm no rendered card dates it differently. Expected: Arts (CWPA Fall 2017) and
   Sports (Harvick, Guy Field Nov 2022; Saleh) agree.

6. **Register the school.**
   - In `src/data/schoolGlance.ts`, import `charlotteChristian` and add
     `'charlotte-christian': charlotteChristian` to `PROGRAMS`. Update the comment above
     `PROGRAMS` so it names all four schools and their plans.
   - In `src/data/schoolGlance/README.md`, add Charlotte Christian (2026-12-16, this plan) to
     the intro, and add its registered dependents to the *Rules* list beside the others'.

7. **Dependents registry** (`scripts/data_dependents.json`).
   - **`school-at-a-glance` entry:**
     - Widen the Sports review item's field: "(… for Charlotte Christian: Harvick Field
       House, Guy Field and the eight tennis courts opened Nov 2022, and the Saleh Athletic
       Center, which History dates)".
     - Widen the Arts review item's field: "… and any opening year History restates (for
       Charlotte Christian: the Center for Worship and Performing Arts, Fall 2017)".
     - Widen the Financial Aid item's field to add: "for Charlotte Christian: the endowment
       from Schedule D and the net assets ($63.6 million, matching the 990's $63,603,101)".
   - **`sports` entry:** widen the review field to name Charlotte Christian's History
     entries (2022 athletic complex, 2027 Saleh Athletic Center).
   - **New `the-arts` entry** (no arts entry exists):
     - id `the-arts`, title "The Arts (src/data/artsPrograms/<slug>.ts)", triggers
       `src/data/artsPrograms/**`.
     - `auto: []` (a missing `auto` crashed the notifier once).
     - Review item: `src/data/schoolGlance/<slug>.ts`, field "History entries that date an
       arts building (for Charlotte Christian: the Center for Worship and Performing Arts,
       Fall 2017)", why "School at a Glance's History restates the opening year (plan
       addschoolglancecc)".
     - Commands: `npm run check:consistency -- --report`.
   - **`financial-aid-tuition` entry:** widen the review field to name Charlotte Christian's
     Endowment and Net assets cells.
   - Run `npm run dependents` and confirm every new and widened item prints; run
     `node --test scripts/notify_dependents.test.mjs` (or the file's own runner).

8. **Schema.** Run `npm run schema`, then `npm run check:schema`.
   - Update the generator's hardcoded dependents paragraph for this area
     (`scripts/gen_data_schema.mjs` ~line 1045, the "Providence Day, five figures…" sentence)
     to add Charlotte Christian's: the CWPA's Fall 2017 opening (The Arts), and the Nov 2022
     athletic complex and the Saleh Athletic Center (Sports). Keep it consistent with the
     README line from Step 6.
   - The regenerated `.claude/docs/DATA-SCHEMA.md` must show Charlotte Christian in the area
     row of §1 and a fourth column in every per-card table, including the data points no
     other school carries: Enrollment, 2022–23; Class size; Churches; Retention rate;
     Employees; Teachers (not stated); How long teachers stay (✓ for the first time);
     Associate Heads of School; Division principals; The Master Campus Plan; Net assets;
     Total debt; Tuition’s share of revenue; Gifts’ share of revenue; Salaries and benefits;
     Annual Fund, 2024–25; Annual Fund goal; Capital gifts, 2024–25; Giving Day; and the
     History entries. If one is missing, fix `scripts/gen_data_schema.mjs`, never the doc.

9. **Card links and the floor.**
   - `npm run check:cardlink`. Card titles are shared chrome, so no rename is expected. Run
     `-- --update` only if it asks.
   - `npm run coverage:floor`: Charlotte Christian gains one area. Record before and after in
     *Implementation notes*. Davidson Day should stay the floor.

10. **Fix the three cross-area disagreements** (see *Context* and *Decisions*).
    - **Sports, `src/data/sportsPrograms/charlotte-christian.ts`:**
      - `offered.subhead` → "Forty-six state championships across seven different sports on
        the school’s own list — a record concentrated heavily in baseball and football."
      - the tile → `{ value: '46', label: 'state titles in 7 sports' }` (label unchanged),
        with a `//` comment above it: "46 = the Knights Accolades list, year by year (baseball
        18, football 9, basketball 7, track 4, softball 3, cross country 3, dance 2). The same
        page's sentence says 42 and Mission & History says 44; neither was updated for the
        2025 and 2026 titles (re-read 2026-12-16, plan addschoolglancecc)."
      - the Baseball `seasonDetail` text → "… was the program’s 18th state title, and the
        school lists 46 team state titles in all. …" (the rest of the sentence unchanged).
      - `grep -n -E "\b42\b|Forty-two" src/data/sportsPrograms/charlotte-christian.ts` must
        then show only scores (`42–6`, `6–42`, `138–42`), never a title count.
    - **College Support, `src/data/collegeSupportPrograms/charlotte-christian.ts`:**
      - in `scholarships`, replace "Over $3M in academic scholarships offered · Class of
        2026" with "$3,164,588 in college and university scholarships · Class of 2026". Keep
        the 2025 line and the `$3M+` tile.
      - add the source to that card's `sources`: label "charlottechristian.com — Celebrating
        Seniors 2026 (PDF)", URL
        `https://resources.finalsite.net/images/v1780683834/charlotte/rq9d9rffc8nnpwdia6gn/CelebratingSeniors2026.pdf`.
        Match the neighboring entries' shape.
      - add to that card's `flags`: `{ kind: 'verify', text: 'Class of 2026 scholarships: Celebrating Seniors 2026 says $3,164,588 (through 5/18/26); the Upper School page “more than $3 million”; the profile “Over $3 million”. The admissions FAQ says “more than $6.4 million”, which is the Class of 2025 total with the year changed (re-read 2026-12-16).' }`.
        Confirm `verify` renders on the dev server only (`src/lib/flagVisibility.ts`).
    - **Compare, `src/data/metricValues.ts` ~line 291:** change only the `//` comment on
      `'charlotte-christian': '21 AP'` to: "the guide's 21-line AP roster. The admissions
      FAQ's “21 … AP and college-level courses” is the profile's 20 AP + Calculus III, and
      Mission & History's “22” is this roster + Calculus III (re-read 2026-12-16)". The value
      does not change.
    - Run `npm run dependents` and follow anything it names for these three files. Expected:
      no restated figure moves (no Compare row holds a title count, and no other card prints
      the 2026 scholarship total).

11. **Checks and browser.**
    - `npx tsc -b`; `npm run build` (every chained gate, `check:moneytext` on
      `$63.6 million` and `$18.6 million` included); `npm run check:plain` (0 flagged in the
      new file, aim for grade 8–10); `npm run check:spelling`; `npm run check:consistency`,
      then `-- --report` for no new R8 conflict on 1,334, 442, 2017 or 2022.
    - **Student-name check.** Grep the new data file, the ingested content JSON, the docs
      note, the record and the schema doc for any name that is not an adult in an adult role.
      Never paste a name into the plan, a commit or the PR to report it.
    - **Real Chrome** (headless installed Chrome, never `networkidle`), on
      `npm run build && npx vite preview`, at `/school/charlotte-christian/` with every card
      open, at 1280 light, 1280 dark and 390. Check:
      - order: Welcome Video → School at a Glance → Latest News, and the top group in the
        chips and the rail;
      - four tiles (`1,334`, `95%`, `1950`, `18 - 24`); five cards, two-up when closed, with
        History across the last row;
      - NOT STATED chips 1 / 1 / 0 / 0 / 0, with the legend on Students & Campus and The
        Faculty only;
      - Accreditation & Leadership under "10 entries" and History under "22 entries", both in
        scroll boxes;
      - the Master Campus Plan entry and the 2017, 2022–2026 and 2027 History entries link to
        their pages;
      - `92.1%`, `$63.6 million`, `$1,217,140` and `18 - 24` render as written;
      - the colors are legible in light and dark;
      - no verify text in production; 0 horizontal overflow;
      - `#school-at-a-glance/history` lands and opens;
      - Country Day's, Latin's and Providence Day's sections are unchanged;
      - Step 10: `#sports/sports-offered` (take the card link from
        `npm run audit:cardlink -- --list` if that name differs) shows `46` and the new
        subhead, the Winning Record baseball text says 46, and College Support's scholarship
        list shows `$3,164,588` with the 2025 line beside it. The verify flag shows on the dev
        server only.

12. **Mobile audit.** `npm run audit:mobile` at its default scope (no render code changes, so
    no `--all`). Its scope now also covers the changed Sports and College Support cards. Log
    it to a file; never pipe it through `tail`.

13. **Commit** explicit paths only, after `git status --short`. `/implement` opens the PR and
    flips the `INDEX.md` row to *English shipped* in its own order. In the PR body, explain
    the three cross-area fixes and the evidence for each (never naming a student).

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**
(The adversarial review runs at the end of Phase 1 as usual; it is not a step here.)

After the user's review, if it surfaces a bug and the fix is verified, check whether
`DATA-SCHEMA.md` needs a rule for it (through `scripts/gen_data_schema.mjs`), and say
explicitly if it does not.

### Phase 2 — Every other locale

Only after the user confirms the English. This is research prose only, for every locale in
`PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar. No chrome key is
added, so `src/locales/*.json` do not change.

1. **Splice, never re-extract.** For each locale, run
   `node scripts/i18n_splice_work.mjs --topic school-at-a-glance --lang <code>` (read its
   usage first). Expect "kept" for the three shipped schools' units and "added" for
   Charlotte Christian's. A "dropped" count above zero means a misconfigured extract: stop.

2. **Translate** the added units per `.claude/docs/prose-translation-architecture.md` and the
   *School at a Glance* sections of `src/data/overlays/NOTES.md` (line ~3766, and the
   *Providence Day added* paragraph at ~3863), following their keeps. Specific to this school:
   - **Figures are char-for-char:** `18 - 24`, `1,334`, `92.1%`, `$1,217,140`, `$683,930`,
     `$4,579,036` stay as written; for `50+ acres`, `10 years`, `$63.6 million`,
     `$18.6 million` and `JK–12`, translate the word and keep the figure. Never regroup or
     re-separate a figure (`check:sepdrift`), and keep `92.1%`'s decimal point as printed.
   - **Proper names stay in English:** every building (Hendrick Center for Arts and Science,
     Center for Worship and Performing Arts, Bryte Little Efird Media Center, Warner Field
     House, Guy Gym, Guy Field, Harvick Field House, Efird Administration Building, Saleh
     Athletic Center, Early Education Building), Calvary Christian Day School, Christian High
     School, Christian School Association of Charlotte, Inc., Campus Cup, Master Campus Plan,
     Annual Fund, Giving Day, Apple Distinguished School, and every acronym (SAIS, SACS,
     Cognia, NCDPI, CESA, NCAIS, CAIS, NCISAA, NACCAP, SACAC, NACAC).
   - **Area names in prose** use that locale's `topics.<slug>`, never English (memory:
     *Phase 2 translator brief gaps*).
   - **The mission quote** is translated as a quote, keeping its meaning whole.
   - **RTL:** `Inc.` and `Dr.` periods are handled at render by `keepLatinPunctuation()`
     (plan `rtlpunct`). Never add a bidi mark to the data.
   - **Parallel translators** each get their own scratch directory (memory: *Parallel locale
     agents collide*).

3. **Build the overlays** `src/data/overlays/school-at-a-glance.<lang>.json` from the work
   files, applied by stamp.

3b. **Re-splice the Step 10 units.** Two Sports units (the `offered.subhead` and the
    Baseball `seasonDetail` text) changed, and in College Support the 2026 scholarship line
    changed and its new `verify` flag was added (College Support's work files carry verify
    flags), so three stamps moved and one unit is new.
    - Run `node scripts/i18n_splice_work.mjs --topic sports --lang <code>` and
      `--topic college-support` for each locale. Expect 2 and 2 changed or added units, 0
      dropped beyond the replaced stamps. Translate the new verify flag fully; the other
      three are minimal edits.
    - Edit each existing translation minimally: the count becomes 46 (spelled as the locale's
      current translation spells the old 42, word or numeral) and "on the school’s own list"
      is added; the scholarship line takes `$3,164,588` char-for-char and "college and
      university scholarships". No other wording changes (PD's precedent for the Financial
      Aid box, `addschoolglancepd` *Implementation notes*).
    - Rebuild `src/data/overlays/sports.<lang>.json` and `college-support.<lang>.json`.
      `check:live` must be green.

4. **NOTES.md.** Add a dated *Charlotte Christian added* paragraph under the School at a
   Glance section: the unit count, the keeps, any catch and the soft spots.

5. **Design project.**
   - `list_files` on the project (slug `61c27c59-5840-4642-8db0-3a225d662262`). If that
     fails, stop and ask the user to reconnect the Claude artifacts connector.
   - Re-capture *Home*, whose area counts move, per `.claude/docs/design-sync.md`
     (`design:capture` → `publish_files` → `design:verify`). The project has no Charlotte
     Christian page, and both Glance section pages are unchanged (no new shape).
   - Add a refresh note to `As Built - Index.md` if that file lists captures, and update
     `design-sync.md`'s School at a Glance coverage table to four schools.

6. **Commit, push, and flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| `source-material/school-at-a-glance/charlotte-christian/Charlotte Christian - School at a Glance - Official Site Research.md` | new (written 2026-12-16, committed in Step 3) |
| `src/content/school-at-a-glance/charlotte-christian.json`, `src/data/schools.json`, `.claude/docs/school-at-a-glance/**`, `.claude/docs/INDEX.md` | regenerated by the ingest |
| `src/data/schoolGlance/charlotte-christian.ts` | new: the data file |
| `src/data/schoolGlance.ts` | edit: import, `PROGRAMS`, comment |
| `src/data/schoolGlance/README.md` | edit: intro line, dependents line |
| `scripts/data_dependents.json` | edit: four widened fields, one new `the-arts` entry |
| `scripts/gen_data_schema.mjs` | edit: the area's dependents paragraph |
| `.claude/docs/DATA-SCHEMA.md` | regenerated (`npm run schema`) |
| `source-material/{sports,college-support,course-offerings}/charlotte-christian/*.md` (3 records named in *Source material*) | edited 2026-12-16, committed and re-ingested in Step 3 |
| `src/content/{sports,college-support,course-offerings}/charlotte-christian.json` | regenerated by the ingest |
| `src/data/sportsPrograms/charlotte-christian.ts` | edit (Step 10): 42 → 46 in the subhead, tile and baseball text; a `//` comment |
| `src/data/collegeSupportPrograms/charlotte-christian.ts` | edit (Step 10): the 2026 scholarship line, a source, a verify flag |
| `src/data/metricValues.ts` | edit (Step 10): one `//` comment, value unchanged |
| `src/data/overlays/sports.<lang>.json`, `college-support.<lang>.json` (9 each) and their work files | Phase 2, Step 3b |
| `scripts/card_link_names.json` | only if `check:cardlink` asks for `--update` |
| `src/data/overlays/school-at-a-glance.<lang>.json` (9) and their work files | Phase 2 |
| `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean
- [ ] `npm run build` green (every chained gate, `check:schema`, `check:cardlink`, `check:moneytext` included)
- [ ] `npm run check:metrics`: no new unmatched subtopic
- [ ] `npm run check:plain`: 0 flagged in the new file; `npm run check:spelling` passes
- [ ] `npm run check:consistency` passes; `-- --report` shows no conflict on the shared facts
- [ ] `DATA-SCHEMA.md` lists Charlotte Christian and every data point in Step 8
- [ ] `npm run dependents` prints the new entry and widened items; the notifier test passes
- [ ] Student-name check on every new and generated file: clean
- [ ] Browser check (Step 11), every item
- [ ] `npm run audit:mobile` (default scope) passes
- [ ] `npm run coverage:floor` before and after, recorded
- [ ] Step 10: Sports shows 46 in all three places and no `42` title count remains; College
      Support shows `$3,164,588`; `metricValues.ts` value still `21 AP`; `check:consistency`
      and `check:cup` green; `check:moneytext` passes on `$3,164,588`

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] Step 3b: the Sports and College Support overlays resolve the four changed or added units in all
      nine locales (`check:live` green; `check:digits` shows 46 and `3,164,588` in each)
- [ ] `python3 scripts/check_figures.py --topic school-at-a-glance` (per its usage) and
      `npm run check:sepdrift -- --lang <code>` for all nine
- [ ] `npm run check:digits`: review every finding (`18 - 24` and `92.1%` survive everywhere)
- [ ] `npm run i18n:leaks -- --lang <code>`: nothing left in the area but documented keeps
- [ ] A script scan that each work file holds its own script; `check_work_integrity.mjs` at HEAD
- [ ] Hand spot-check in es and hi
- [ ] Real Chrome, every card open: es, hi, fa at 1280; fa and ar at 390. Year spans
      (`2013–14`, `2022–2026`) read in order in RTL, no English sentence remains, 0 overflow
- [ ] `npm run audit:daterender` and `npm run audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| A newer annual report replaces 2024–25 before the build | Step 2's freshness gate; stop and ask, since retention, giving and balance-sheet figures would all move |
| The Arts or Sports card changes a date History restates | Step 7's dependents, in both directions |
| `18 - 24` (spaced hyphen) is mangled by a formatter or a translator | It is a skipped figure field; `check:digits` and the browser pass check it |
| The profile or report URL moves (Finalsite URLs are versioned) | `COUNSELING` and `REPORT_PAGE` sit beside them as sources; `/site-recheck` catches a dead link |
| The school fixes its Accolades sentence or FAQ before or after the build | Step 2 re-reads both; the `//` comment and the verify flag record what each page said and when, so `/site-recheck` can follow a change |
| The user prefers keeping the school's stated 42 | Reversible at the English review: revert the three Sports strings and keep the comment |
| The blue `gold` is too light in light mode or too dark in dark mode | Step 11 checks both; Step 4 picks another site accent if it fails |

## Open questions

- None open. If the build day's re-verification (Step 2) finds a moved figure, the live page
  wins and the change goes in *Implementation notes*.

## Implementation notes

### Phase 1 (2026-12-16)

- **Freshness gate (Step 2) not run:** the build day is the plan's own date, 2026-12-16, so
  every value was read the same day.
- **Ingest (Step 3):** the four topics were ingested one by one. `schools.json` came back
  reordered (about 7,600 lines), so HEAD's order was restored, keeping its trailing newline. The
  real change is 15 lines: one new matrix row and one new document. Every other school's
  regenerated note changed only its date and was reverted. The Sports, College Support
  and Course Offerings content files gained only their new paragraphs. `check:metrics`
  found no new unmatched subtopic (its one row, Charlotte Christian Sports "Podcast Episode
  33 Saleh Athletic Center", is already on `main`).
- **Colors (Step 4):** kept the Faith & Spiritual Life pair, `{ brand: '#1e40af', gold:
  '#60a5fa' }`. charlottechristian.com paints one blue, `rgb(0, 50, 160)` (#0032a0), on its
  headings, its Visit / Inquire / Apply buttons and its division tiles, and no second
  accent. Read from the homepage's computed styles in Claude in Chrome. The reason is in the
  file's header. Browser: figures 7.8:1 (light) and 8.4:1 (dark), word chips 8.2:1 and 6.7:1.
- **Every source constant is cited** by at least one card; none was dropped.
- **Deviation, College Support source label (Step 10):** the plan gave "charlottechristian.com
  — Celebrating Seniors 2026 (PDF)". The card's other sources carry no domain prefix and say
  what each source backs, so the new one reads "Celebrating Seniors 2026 (PDF; the Class of
  2026 scholarship total, through 5/18/26)".
- **Coverage floor (Step 9):** Charlotte Christian 10/13 → 11/13 areas, 41/46 Compare rows
  unchanged. Davidson Day stays the floor at 34/46 rows (73%), 9/13 areas. `check:cardlink`:
  ok, no update needed.
- **`check:live` is red in Phase 1, as expected.** It names exactly the three stamps Step 10
  changed, in all nine locales: Sports `7f50bed2` (subhead) and `28b0f304` (baseball text),
  and College Support `8c9d7af9` (the 2026 scholarship line). The new verify flag has no
  overlay entry yet, so it is not reported. Phase 2 Step 3b re-splices all four. Every gate
  after `check:live` in the build chain was run on its own and passed: `check:chrome`,
  `check:runtime`, `check:moneytext`, `check:dates`, `check:spans`, `check:news`,
  `check:photos` and `check:cardlink`. The gates before it also passed, including
  `check:schema`, `check:spelling` (0), `check:cup` and `check:consistency` (R1–R7, R9–R16
  clean). This is the same precedent as `cannoncup`, `carmelchristiancup` and `ccaid`.
- **Checks:** `tsc -b` is clean. `check:plain` is 0 flagged and 0 above grade 10 in the
  new file; the Sports and College Support files are clean. R8 shows no new conflict (1334 vs
  "more than 1,300" agree; the AP 22 vs 21 pair is the one this plan reviewed). Student-name
  check on the data file, content JSON, docs note, record, the three edited records' new
  paragraphs and the schema doc: clean, only adults in staff and trustee roles.
  `notify_dependents.test.mjs` 8/8, and simulated hook edits print every new and widened item.
- **Browser (installed Chrome, headless, `vite preview`), 1280 light, 1280 dark and 390,
  every card open:**
  - Order: Welcome → School at a Glance → Latest News.
  - Four tiles: `1,334` · `95%` · `1950` · `18 - 24`. Five cards, two-up when closed, with
    History across the last row.
  - NOT STATED chips 1 / 1 / 0 / 0 / 0, with the legend on the first two cards only.
  - "10 entries" and "22 entries" scroll boxes. The Master Campus Plan, CWPA, Apple and
    Saleh entries link to their pages.
  - No verify text in production; 0 overflow.
  - `#school-at-a-glance/history` lands and opens.
  - Country Day's, Latin's and Providence Day's tiles and card counts are unchanged.
  - Step 10: the subhead and tile read 46, the baseball text says 46, and the scholarship
    list shows `$3,164,588` beside the 2025 line. The verify flag is absent in production.
- **`audit:mobile` (default scope):** 4 pages at 320, 360 and 390 px, 0 broken, 0 overflow.
- **User changes at the English review (2026-12-16), after pass 1 began:**
  - Removed the Students & Campus "Enrollment, 2022–23" cell (the yearly trend). The current
    1,334 already gives enrollment. Students & Campus now has 10 cells.
  - Removed the Finances "Total debt" cell, because it "may come off more negative than
    anticipated to the viewers". The headline no longer names the debt, and the $20 million
    loan sentence went with the cell. A dev-only verify note records the omission. Finances
    now has 9 cells.
  - Made it a **standing rule for every school** (user: "yes"): the `school-at-a-glance`
    skill never carries a school's debt. It is in the skill's Hard constraints and Step 2
    table, the area README, `gen_data_schema.mjs` → `DATA-SCHEMA.md`, `SKILLS.md` and the
    Skills Guide (source updated and republished to its artifact). No other shipped school
    carried a debt figure.
- **Wording changed from the plan's draft at review** (all listed under the review below):
  - Hendrick Center: "It opens for the 2014–15 school year."
  - Grades served: "A Christ-centered, college-prep, independent, non-denominational school."
  - Saleh: "…due to open in January 2027, with a gym for all school events and chapels."
  - Giving Day: "for an added Lower School classroom, a renovated workroom and a new bookroom".
  - Students & Campus headline: "Most classes have 18 to 24 students".
  - Restated from Faith & Spiritual Life and now registered: the more than 130 churches and
    "independent and non-denominational".

### Adversarial review 2026-12-16

Four passes. Each was a fresh agent on `.claude/skills/implement/review.md`, and passes 2–4
were in second-pass mode.

| Pass | Scope | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|---|
| 1 | `main...bd492a80` | 10 | 9 | 1 | 9 | 0 |
| 2 | `bd492a80..0d7a53f4` (pass-1 fixes + the user's two cell removals) | 4 | 3 | 1 | 3 | 0 |
| 3 | `0d7a53f4..f7d8e70e` (pass-2 fixes + the no-debt skill rule) | 1 | 1 | 0 | 1 | 0 |
| 4 | `f7d8e70e..94954ba9` (pass-3 fix) | 1 | 1 | 0 | 1 | 0 |

Pass 1:
- R1 fixed: the Hendrick Center entry's "with space for every grade level" had no source; dropped.
- R2 fixed: the Sports `//` comment and the Sports record blamed the 2025–26 titles for the 42 and 44. The arithmetic rules that out (45 and 47). They now say neither matches the itemized list. 46 is unchanged.
- R3 fixed: the Faith & Spiritual Life restatements (130+ churches; "independent and non-denominational") are now in the header comment, both dependents entries, the README and the generator.
- R4 rejected: "the plan has no Implementation notes". They are written at the review's closing step by design (this section).
- R5 fixed: the Giving Day workroom was renovated, not new.
- R6 fixed: two Course Offerings record lines ("Nothing in the app prints 22", and the Metrics row's "corroborated"); re-ingested.
- R7 fixed: Phase 2 Step 3b expects 2 College Support units (the verify flag is extracted as prose).
- R8 fixed: "day school" and "main gym" had no source and now use the school's own words.
- R9 fixed: the dependents, README and generator wording on net assets is aligned.
- R10 fixed: the headline now reads "Most classes have 18 to 24 students".

Pass 2:
- R1 fixed (must-fix): History's Saleh seating ("more than 1,100") sat beside the Sports note "Seating capacities are not published for any Charlotte Christian venue". The seating figure is dropped from History. The Sports note itself is out of date (the school's Capital Giving page publishes the 1,100); that is outside this plan's scope.
- R2 fixed: four places said Financial Aid "prints" the 990's $63,603,101. It is only in unrendered research.
- R3 fixed: the Phase 2 checklist count (four units).
- R4 rejected: the plan body still shows the drafted cells. The plan body is the record of intent; changes are recorded here.

Pass 3:
- R1 fixed: the research record still said Financial Aid "prints" the 990 figures (two lines); re-ingested.

Pass 4:
- R1 fixed, **not re-reviewed** (no fifth pass): the net-assets item sat under the record's "Facts already printed by another area" list. Fixed in the same move: 442 Upper School students was moved to a new "checked but not printed there" line, and the two Faith & Spiritual Life restatements were added to the printed list. Research-only (Method is not exported to the content JSON); re-ingested, the note changed and the content JSON did not.

**Fixed, not re-reviewed:** pass-4 R1 (the research record's Method list). **Open:** none.

Suggestion outside the plan, not in the diff: the Sports facilities note says no Charlotte
Christian venue's seating is published, but Capital Giving publishes the Saleh gym's "over
1,100". A Sports data fix for a later plan, or for `/site-recheck`.

### Phase 2 (2026-12-16)

- **Splice (P2-1, P2-3b):** `school-at-a-glance` 343 kept, 112 added (1,081 words), 0 dropped
  per locale. Sports: 2 replaced (`7f50bed2` → `8e6c652c`, `28b0f304` → `167f194e`). College
  Support: 1 replaced (`8c9d7af9` → `03237818`) and 1 new, the verify flag `b86279d0`. That
  matches Step 3b exactly.
- **Translation (P2-2):** one translator per locale, each in its own scratch folder, wrote a
  stamp→translation map for the 116 units. The maps were applied centrally by `of`. The Step 3b
  units are minimal edits of the shipped text; 46 follows the old 42's word or numeral form.
  A central scan found every English figure in every translation, no foreign script and no bidi
  mark.
- **Fixed at the checks:**
  - fa and ar wrote the Baseball "18th" as a word with no digit, which was already shipped
    (`check:digits`: 2 to review). Both now carry the house digit gloss, so the count is 0.
  - `i18n:leaks`: it kept `Giving Day` bare where eight locales glossed it; now glossed.
  - it inferred Leslie Kincheloe's role as feminine from the first name; it is now neutral.
- **Overlays** rebuilt for the three topics in all nine locales. **NOTES.md (P2-4):** a dated
  *Charlotte Christian added* paragraph.
- **Design project (P2-5):** `list_files` worked. `app-css/` is unchanged (all four chunk hashes
  match). *Home* was re-captured at `b97b177f` (Charlotte Christian 13 research areas, 597
  source documents), published and verified byte for byte. `As Built - Index.md` gained a
  refresh note. `design-sync.md`'s coverage table now lists four schools, with a new Index row.
- **Checks:**
  - `npm run build` is green across every chained gate (`check:live`, `check:runtime`,
    `check:dates` and `check:moneytext` included). `check:live` is green again now that Step 3b
    has resolved the four units.
  - `check_figures.py` (all three topics) and `check:sepdrift` are clean in all nine locales.
  - `check:digits`: 1,044 units, 0 to review, with `18 - 24`, `92.1%`, `46` and `3,164,588`
    intact everywhere.
  - `check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:currency`, `check:money` and
    `check:spans` pass.
  - `i18n:leaks` shows only keeps in this area: `50+ acres` in es and fr, and fr `Associations`.
  - `check_work_integrity.mjs` is clean at HEAD. Across the splice it counts the planned growth
    and the replaced stamps as violations, as Latin's and Providence Day's did.
  - Hand spot-check in es and hi.
- **Browser (headless Chrome, every card open):**
  - Glance at es, hi and fa (1280 px), and fa and ar (390 px): five translated cards, 0 overflow
    and no verify text. 14–15 year spans per page, 0 drawn out of order in fa and ar. The only
    English is kept names inside translated prose.
  - Sports and College Support in es, hi, fa, ar and fr: no English left from the changed units.
  - `audit:daterender` and `audit:mobile` at default scope (no render-code change) pass.
