---
name: addschoolglanceprep
title: Add Charlotte Preparatory School to School at a Glance (four tiles, five cards), the area's first K–8 school, English first
status: implemented
phases: 2
created: 2026-12-23
branch: feat/addschoolglanceprep
prs: [631]
---

# Add Charlotte Preparatory School to School at a Glance

## Goal

Give Charlotte Prep's page the School at a Glance section that eleven schools already have:
four stat tiles and all five cards. It is the area's twelfth school and its **first K–8
school**. It works when the section renders on `/school/charlotte-prep/` between the Welcome
Video and Latest News, every figure matches its cited page, nothing contradicts Prep's other
cards, and all nine prose locales carry it.

## Context

- **The area is built, so a new school is data only.** The registry, types and overlay loader
  are in `src/data/schoolGlance.ts` (`SCHOOL_GLANCE_CARDS`, `GlanceIcon`, `GlanceWord`,
  `PROGRAMS`, `glanceCardIsWide`). There is one file per school in
  `src/data/schoolGlance/<slug>.ts`, and the rules are in `src/data/schoolGlance/README.md`.
  Placement, the contents lists, scroll boxes (more than six entries), the two-up layout and the
  NOT STATED legend are built in. With five cards the count is odd, so History spans the last row.
- **K–8 is supported with no code change.** `DATA-SCHEMA.md` §7: "Every school, K-8 included,
  gets School at a Glance through `/add-school`". The section is found by topic in
  `src/pages/SchoolDetail.tsx` (`glanceTopic`, ~line 472), not by grade span. The area is off
  Compare for every school (`COMPARE_DEFERRED_TOPICS`), so there are no Compare cells. Prep is
  `hasHighSchool: false` in `src/data/brands.ts`, and `coverage:floor` lists it under "Excluded
  from the floor".
- **Mirror `src/data/schoolGlance/davidson-day.ts`** for the Form 990 `None` endowment and the
  `TAX` source, and **`src/data/schoolGlance/gaston-day.ts`** (the newest, reviewed) for the
  header comment, the `src()` helper, the source constants and the `verify` style. Read
  `.claude/plans/addschoolglancegds.md` and its *Implementation notes* for the step mechanics
  and the traps (plain-language hook on long notes, two-topic ingest reordering, `newContent.ts`
  widening audits to a full sweep).
- **Research record** (2026-12-23, uncommitted):
  `source-material/school-at-a-glance/charlotte-prep/Charlotte Preparatory School - School at a Glance - Official Site Research.md`.
  It holds sources P1–P19 with URLs, every quote, *Stated two ways*, *Not found*, *LEADs*,
  *Kept out on purpose*, *Follow-ups*, *User decisions 2026-12-23* and a same-day
  *Re-verification*. **Every printed figure must trace to it.** The P-numbers below refer to
  its Sources table.
- **How to read the sources.** charlotteprep.org reads in Claude in Chrome with
  `get_page_text`. Fast Facts and the strategic plan's report cards need `textContent` (the
  report-card panels are collapsed). `/sitemap.xml` is gzipped, so use the site's `/search`.
  The 2025-2026 Impact Report (P15) is an Issuu flipbook embedded on P14. Its page images are
  `https://image.isu.pub/261021013618-f8f8e4ff832d78b0922ba514f96d5337/jpg/page_<n>.jpg`
  (24 pages): page 3 is the leadership letter, page 4 the financials and #OnePrepStrong, and
  page 5 the Prep Fund. The extension cuts each returned string at 1,000 characters and blocks
  results holding `?`, `=` or `&`. A ProPublica schedule redirects to
  `pp-990-rendered.s3.us-east-1.amazonaws.com`; read it there.
- **Form 990** (P19): Charlotte Preparatory School Inc, EIN 45-2588411. Tax year 2025 (July 1,
  2025 – June 30, 2026), ObjectId 202613289349301061, submitted 2026-11-24.
  - Part IV line 10 answers "No" (no endowment), and Schedule D Part V is blank.
  - Net assets $20,335,820 (Part I line 22; $20,051,494 at the start of the year).
  - The site publishes neither figure.
- **Prep's other cards were checked on 2026-12-23. None restates a figure this plan prints.**
  - Sports: no acreage, no opening dates.
  - The Arts: no enrollment.
  - Clubs and High School Placement: the structured cards don't overlap.
  - Admissions names Seher Khanna, Director of Enrollment, with the same title.
  - The 614 alumni appears only in High School Placement's research record, which doesn't
    render.
  - Financial Aid & Tuition (`src/data/financialAidReports.ts`, `CHARLOTTE_PREP`) prints FY2025
    990 aid. Its research record holds FY2025 net assets ($20,051,494). The years differ and
    both are dated, so there is no conflict.
  - So `scripts/data_dependents.json` needs no change unless Step 7's re-grep finds one.
- **Translation of values.** In `scripts/i18n_fields.mjs`, `WORDED_VALUES` (~line 1111)
  translates a Glance cell value only when it has two letters in a row. So `PreK–8` and `None`
  are promoted (Davidson Day's `None` is the precedent). All four tiles are bare figures.

## Decisions

- **GO** (`/school-at-a-glance`, 2026-12-23). Tiles are 4/4, and all 5 cards hold published
  content. The bar was 3 cards: 60% of Hickory Grove's four, rounded up.
- **User decision 1 (2026-12-23): enrollment is 440.** It is Fast Facts' count (P1). The
  Admissions welcome page's "Intentionally scaled at around 400 students" (P8) goes in a
  dev-only `verify` note only, never in cell text. The 2024 packet's 425 is a LEAD.
- **User decision 2 (2026-12-23): History shows only the 2025 opening of the new Lower School
  building.**
  - The 2023 loss of the old building is **not printed in any card, headline, note or tile**.
    The fire that caused it appears only in a LEAD.
  - The #OnePrepStrong wording follows the strategic plan: "fund a portion of the new lower
    school". It never says "rebuild" or "rebuilding", which would imply the loss.
  - No modular classrooms or interim housing are mentioned.
- **Tiles: `440` · `8:1` · `614` · `1971`.** No re-enrollment rate is published, so the year
  founded fills that slot. `1971` takes Charlotte Catholic's label, "year its roots began": P2
  dates the roots, and the name Charlotte Preparatory School came in 1998.
- **Colors: `#1d2e5e` / `#42a7c6`.**
  - The school's own navy and light blue, from
    `source-material/branding/charlotte-prep/` and the comment in `src/data/brands.ts`.
  - The badge's graded `#2b458c` is not used here: other Glance schools use their raw navy, and
    so does Charlotte Latin.
  - The light blue is for rules and badges only, as with Latin's `#9BDDFF`. Check its contrast
    in Step 8.
- **No count is made from a list.** The board page lists names but states no count, so the
  Board entry names the officers and gives no total. The faculty directory is not a faculty
  count.
- **Cognia and SAIS are both `accredited`.** Fast Facts lists "Cognia Accredited". The Early
  School page says the preschool is "accredited by … (SACS) and … (SAIS)", and Cognia is
  SACS's current name. NAIS, NCAIS and the American Montessori Society are memberships.
- **Revenue and spending mix from the school's own 2025-26 Impact Report**, labeled unaudited.
  The 990's revenue ($13,264,308), expenses ($12,979,982) and total assets are recorded, not
  printed, as for Davidson Day and Gaston Day. Liabilities and the bond financing are never
  printed (no-debt rule, user 2026-12-16).
- **Reuse existing labels** so `DATA-SCHEMA.md` lines up across schools: "Teachers" (NOT
  STATED), "Advanced degrees", "How long teachers stay", "Tuition’s share of revenue",
  "Salaries and benefits", "Parent participation", "Division heads", "Students per teacher",
  "Average class size", "Students of color", "Grades served", "Campus", "Re-enrollment rate",
  "Alumni".
- **Left out** (the record's *Kept out on purpose*):
  - comparisons: "one of the most diverse independent schools in the Southeast"; the plan's
    vision, "Charlotte's leading educator of children" / "pre-eminent educator"; "best-educated
    … anywhere";
  - "100% Parents would refer Prep to a friend", a survey with no count or year;
  - figures that belong to other areas: high-school placement figures, teams, titles,
    athletics participation, arts performances, and the 15.9% tuition-assistance share;
  - the Feb 2026 gala gross;
  - the strategic plan's health curriculum items (rated E);
  - every student's name, donor names, and staff emails and phones.
- **No new card, cell kind, icon or tile shape**, so there is no design step before the build.
  Phase 2 re-captures *Home*.
- **Plan name `addschoolglanceprep`**, as the `/school-at-a-glance` handoff suggested.

## Approvals needed

None.
- The area's design and its standing approval for any school's data points date from
  2026-12-14.
- No new shape needs a drawing.
- The user's two decisions of 2026-12-23 are recorded above.

## Source material

- The research record above is new and **uncommitted**. Step 3 commits and ingests it.

## Out of scope

- Compare rows, and any component, CSS or chrome-key change.
- Prep's other cards. The FY2026 Form 990 (aid in Schedule I) and the Impact Report's "15.9% of
  students receive tuition assistance" are a **follow-up for a Financial Aid & Tuition
  refresh**, listed in the record's *Follow-ups*. Not this plan.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglanceprep`.

2. **Re-read the live pages (the `/implement` freshness rule).**
   - In Claude in Chrome, re-open P1 (with `textContent`), P2, P3, P4, P5's 2024-2025 report
     card, P7, P9–P11 and P13.
   - Re-open P15's pages 3–5 (the image URLs in *Context*).
   - Re-open P19's Part I and Schedule D.
   - If a figure moved, tell the user the old value, the new one and the URL before writing it.
   - If Fast Facts no longer says 440, stop and ask: decision 1 chose that page's count.
   - Add `### Re-verification <date> (plan addschoolglanceprep, implement)` under the record's
     `## Method`.

3. **Commit and ingest the record.**
   - Run `git status --short` and stage the record by its explicit path.
   - Run the `ingest-source-material` skill for topic `school-at-a-glance`, school
     `charlotte-prep`. It writes `src/content/school-at-a-glance/charlotte-prep.json`, the docs
     notes under `.claude/docs/school-at-a-glance/`, and updates `src/data/schools.json` and
     `.claude/docs/INDEX.md`.
   - Restore any other school's note that changed only its rebuild date. If the ingest reorders
     `schools.json`, put it back in HEAD's order.
   - `npm run check:metrics`: no new unmatched subtopic. Findings already on `main` may remain;
     see `addschoolglancegds`'s notes.

4. **Write `src/data/schoolGlance/charlotte-prep.ts`**, exporting
   `charlottePrep: SchoolGlanceProgram`, shaped like `gaston-day.ts`.
   - **Header comment.** Cover:
     - what was read and how: Chrome on 2026-12-23; Fast Facts and the report cards with
       `textContent`; the Issuu Impact Report read from its page images; the 990 on ProPublica;
     - the record's path;
     - **both user decisions**;
     - what is left out (*Decisions*), including the debt;
     - that no other area restates these figures;
     - that this is the area's first K–8 school;
     - where the colors come from.
   - **Source constants.**
     - Use `const BASE = 'https://charlotteprep.org'` and `src(label, path)`, giving
       `charlotteprep.org — <label>`.
     - FAST_FACTS `/about/fast-facts` (P1), MISSION `/about/mission-vision` (P2), HEAD
       `/about/welcome-from-head-of-school` (P3), BOARD `/about/board-of-trustees` (P4), PLAN
       `/about/strategic-plan-2022-2027` (P5), MASTER_PLAN
       `/about/strategic-plan-2022-2027/campus-master-plan` (P6), DEIB
       `/about/diversity-equity-inclusion-belonging` (P7), ADMISSIONS `/admissions/welcome`
       (P8), EARLY `/academics/montessori-early-school` (P9), LOWER `/academics/lower-school`
       (P10), MIDDLE `/academics/middle-school` (P11), SUPPORT
       `/support/support-charlotte-prep` (P12), PREP_FUND `/support/the-prep-fund` (P13), IMPACT
       `/support/impact-report/` with label "2025-2026 Impact Report" (P14, which embeds P15).
     - NEW_BUILDING
       `/community/news/stories/the-new-lower-school-building-takes-shape` (P18), "The New Lower
       School Building Takes Shape, April 9, 2025".
     - TAX: `https://projects.propublica.org/nonprofits/organizations/452588411/202613289349301061/full`,
       "Form 990 tax filing, year ending June 30, 2026 (ProPublica Nonprofit Explorer)".
   - **`colors: { brand: '#1d2e5e', gold: '#42a7c6' }`**.
   - **`stats`**: exactly four, in this order.
     - `{ value: '440', label: 'students enrolled', note: 'PreK through grade 8' }`
     - `{ value: '8:1', label: 'students per teacher', note: 'from the school’s Fast Facts page' }`
     - `{ value: '614', label: 'alumni', note: 'graduates of the school' }`
     - `{ value: '1971', label: 'year its roots began', note: 'a Montessori school near Uptown Charlotte' }`
   - **`size`** (Students & Campus).
     - Headline: "Charlotte Prep enrolls 440 students, from PreK through grade 8, on one campus in
       Charlotte. It has 8 students per teacher, and its average class has 16."
     - Cells, in this order:
       1. `users` "Students enrolled" `440`: "PreK through grade 8, from the school’s Fast Facts
          page." [FAST_FACTS]
       2. `users` "Students in each division" NOT STATED: "The school does not publish
          enrollment for each division."
       3. `users` "Grades served" `PreK–8`: "The Early School is a Montessori program for ages 2
          to 5. The Lower School runs from kindergarten through grade 4, and the Middle School
          grades 5–8." [EARLY, LOWER, MIDDLE]
       4. `chart` "Students per teacher" `8:1`: "From the school’s Fast Facts page. It is not the
          same as class size." [FAST_FACTS]
       5. `monitor` "Average class size" `16`: "From the school’s Fast Facts page." [FAST_FACTS]
       6. `users` "Students of color" `40%`: "Their share of the student body, from the Fast
          Facts page." [FAST_FACTS, DEIB]
       7. `globe` "Countries represented" `77`: "Countries represented in the school community,
          from the Fast Facts page." [FAST_FACTS, DEIB]
       8. `pin` "Campus" NOT STATED: "One campus at 212 Boyce Road in Charlotte. The school does
          not give its size."
       9. `refresh` "Re-enrollment rate" NOT STATED: "The school does not publish how many
          students return each year."
       10. `users` "Alumni" `614`: "Graduates of the school, from the Fast Facts page."
           [FAST_FACTS]
     - Sources: FAST_FACTS, ADMISSIONS, DEIB, EARLY, LOWER, MIDDLE, MISSION.
     - `verify`:
       - "Enrollment: Fast Facts says 440 (user, 2026-12-23). The Admissions welcome page says “Intentionally scaled at around 400 students”; the 2024 admissions packet (a lead) says 425."
       - "Countries: Fast Facts and the DEIB page give 77 (the DEIB page: flags in the gym). The 2024 packet (a lead) gives 43 “countries from which students or teachers hail”, a different basis."
       - "The mission page says “our Sardis Road campus opened in 1992”; the address on every page is 212 Boyce Road. Campus size is not stated anywhere."
       - "Re-enrollment and enrollment by division: not on Fast Facts, the Admissions pages, the division pages or the 2025-26 Impact Report."
   - **`faculty`** (The Faculty).
     - Headline: "60% of Charlotte Prep’s faculty hold advanced degrees. The school does not say
       how many teachers it has."
     - Cells:
       1. `cap` "Advanced degrees" `60%`: "The share of faculty with an advanced degree, from
          the Fast Facts page." [FAST_FACTS]
       2. `users` "Teachers" NOT STATED: "The school does not say how many teachers it has."
       3. `clock` "How long teachers stay" NOT STATED: "The school does not give average tenure
          or years of experience."
     - `note`: `{ strong: 'In the Early School.', text: 'Teachers are degree-educated and
       Montessori certified. The school follows the guidelines of the American Montessori
       Society.' }`
     - Sources: FAST_FACTS, EARLY.
     - `verify`:
       - "The faculty and staff directory is a staff list, not a count the school publishes; no count was made from it. The Form 990’s employee count is evidence for finances only."
   - **`governance`** (Accreditation & Leadership).
     - Headline: "Cognia and SAIS accredit Charlotte Prep. Todd Ballaban has been Head of School
       since 2025, and Jeff Mitchell is President of the Board of Trustees."
     - One group, these 11 entries in order:
       1. `accredited` "Cognia": "An accrediting body for schools, listed on the Fast Facts
          page." [FAST_FACTS, EARLY]
       2. `accredited` "Southern Association of Independent Schools (SAIS)": "Listed on the Fast
          Facts page and the Early School page." [FAST_FACTS, EARLY]
       3. `member` "Associations": "NAIS, NCAIS and the American Montessori Society, as listed on
          the Fast Facts page." [FAST_FACTS, EARLY]
       4. `head` "Todd Ballaban, Head of School", `href` HEAD.url: "Head of School since 2025.
          Before that, he led Charlotte Latin School’s middle school for eight years."
          [HEAD, IMPACT]
       5. `leader` "Division heads": "Sharon Vanella leads the Early School, Megan Wright the
          Lower School and Jessica Stargell the Middle School." [EARLY, LOWER, MIDDLE]
       6. `leader` "Leadership team": "Seher Khanna, Director of Enrollment · Katie Keels,
          Director of Philanthropy · Danielle S. Ferguson, Director of Equity, Belonging, &
          Engagement." [ADMISSIONS, SUPPORT, DEIB]
       7. `board` "Board of Trustees", `href` BOARD.url: "Jeff Mitchell is President, Jade
          Murray Vice President, Kristen Martin Treasurer and David Reisner Secretary." [BOARD]
       8. `mission` "The school’s mission": the P2 sentence verbatim in curly quotes,
          "“Charlotte Preparatory School fosters lifelong learning and provides an exemplary
          educational experience founded on academic excellence, positive character, and
          leadership development in a diverse, inclusive community.”" [MISSION]
       9. `mission` "Four pillars": "Respect, treating other people as they would like to be
          treated. Integrity, being honest, with high values and standards. Perseverance, trying
          until you reach your goal. Courage, building inner strength to face life’s
          challenges." [MISSION]. Keep each definition in the school's words where the
          plain-language hook allows. Perseverance is shortened from "Having determination and
          endurance to try until you reach your goal"; record that in `verify`.
       10. `plan` "Writing Our Next Chapter", `href` PLAN.url: "The school’s strategic plan for
           2022 to 2027. Its three goals are People, Program and Potential." [PLAN, MISSION]
       11. `plan` "Campus master plan", `href` MASTER_PLAN.url: "A phased plan for the campus.
           Its first phase was the new Lower School building." [MASTER_PLAN, PLAN]
     - 11 entries, so the card scrolls.
     - Sources: FAST_FACTS, EARLY, HEAD, IMPACT, LOWER, MIDDLE, ADMISSIONS, SUPPORT, DEIB, BOARD,
       MISSION, PLAN, MASTER_PLAN.
     - `verify`:
       - "Cognia is the current name of SACS’s accrediting commission: Fast Facts lists “Cognia Accredited”; the Early School page says the preschool is accredited by SACS and SAIS."
       - "Head of School since 2025: the 2025-2026 Impact Report (page 3) celebrates “Todd’s first year as head of school”."
       - "The board page lists the officers and 11 more names, the Head of School among them; it states no count, so none is printed."
       - "Earlier heads of school are not on the site. Chris Marblo writes as Head of School in news posts from 2023 to 2025; his start year appears only in the 2024–25 annual report (a lead)."
       - "The strategic plan’s vision (“Charlotte’s leading educator of children”) is a comparison and is left out."
       - "Seher Khanna’s title matches the Admissions card."
   - **`finances`** (The School’s Finances).
     - Headline: "Charlotte Prep reports no endowment on its federal tax filing. Its first capital
       campaign raised $2,074,014, and its Prep Fund raised $368,101 in 2025–26."
     - Cells, in this order:
       1. `bank` "Endowment" `None`: "An endowment is money the school invests and draws on each
          year. The school reports none on its federal tax filing (Form 990) for the year ending
          June 30, 2026." [TAX]
       2. `bank` "Net assets" `$20,335,820`: "What the school owns minus what it owes, on June 30,
          2026, from the same filing." [TAX]
       3. `bars` "Tuition’s share of revenue" `81%`: "Tuition and fees’ share of 2025–26 revenue,
          from the school’s Impact Report." [IMPACT]
       4. `bars` "Salaries and benefits" `65%`: "Their share of 2025–26 spending, from the same
          report." [IMPACT]
       5. `heart` "#OnePrepStrong", `href` IMPACT.url, `$2,074,014`: "Raised from 154 donors in
          the school’s first capital campaign, which helped pay for the new Lower School
          building." [IMPACT, PLAN]
       6. `heart` "The Prep Fund", `href` PREP_FUND.url, `$368,101`: "Gifts in 2025–26 to the
          school’s yearly fund, which pays for what tuition does not cover." [IMPACT, PREP_FUND]
       7. `users` "Parent participation" `63%`: "The share of parents who gave to the Prep Fund in
          2025–26." [IMPACT]
       8. `users` "Giving by trustees, faculty and staff" `100%`: "Every trustee, faculty member
          and staff member gave to the Prep Fund in 2025–26." [IMPACT]
       9. `heart` "2026–27 Prep Fund goal" `$350,000`: "With a goal of 100% parent
          participation." [PREP_FUND]
     - `note`: `{ strong: 'The rest of 2025–26.', text: 'Auxiliary programs brought in 9% of
       revenue, fundraising and donations 4%, and other income 6%. Administrative costs took 14%
       of spending, facilities 13% and operations 8%. The school calls these figures unaudited.' }`
       Split sentences further if the hook asks.
     - Sources: TAX, IMPACT, PREP_FUND, SUPPORT, PLAN.
     - `verify`:
       - "Form 990 for July 2025 – June 2026 (TY 2025), submitted 2026-11-24, ObjectId 202613289349301061, EIN 45-2588411; read on ProPublica 2026-12-23. Part IV line 10 answers No (no endowment); Schedule D Part V is blank. Net assets: Part I line 22 ($20,051,494 at the start)."
       - "Total liabilities (Part I line 21) and the tax-exempt bond financing are left out on purpose: the user’s no-debt rule (2026-12-16)."
       - "Revenue ($13,264,308), expenses ($12,979,982) and total assets ($36,787,294) are recorded in the research, not printed. The mix above is the school’s own unaudited 2025-26 figure."
       - "#OnePrepStrong has no page of its own; the Impact Report page holds it. The strategic plan’s 2024-25 report card: “We completed the first capital campaign in our school’s history”; neither of its goals is stated."
       - "Not printed: the Impact Report’s “15.9% of students receive tuition assistance” (Financial Aid & Tuition’s area) and the February 2026 gala’s gross."
       - "Financial Aid & Tuition prints FY2025 990 aid; its research holds FY2025 net assets ($20,051,494). Different years, both dated."
   - **`history`** (History).
     - Headline: "Charlotte Prep’s roots go back to a Montessori school founded in 1971. It took
       its name in 1998 and opened a new Lower School building in 2025."
     - Entries, in order:
       1. `{ year: '1971' }` "A Montessori school opens", `href` MISSION.url: "Near Uptown
          Charlotte. It is where the school’s roots begin." [MISSION]
       2. `{ year: '1992' }` "The Sardis Road campus opens": "The school’s own name for the
          campus where it is today." [MISSION]. If "where it is today" can't be supported, drop
          that clause and keep the school's words only.
       3. `{ year: '1998' }` "Charlotte Preparatory School": "A middle school program is added,
          and the school takes its present name." [MISSION]
       4. `{ year: '2022' }` "Writing Our Next Chapter", `href` PLAN.url: "In January, the school
          begins the planning that produced its 2022–2027 strategic plan." [MISSION, PLAN]
       5. `{ year: '2023' }` "Campus master plan", `href` MASTER_PLAN.url: "Completed in December
          by Little Diversified Architectural Consulting, and shared with families in January
          2024." [PLAN, MASTER_PLAN]
       6. `{ year: '2024–25' }` "#OnePrepStrong", `href` IMPACT.url: "The school completes its
          first capital campaign, which helps pay for a new Lower School building." [PLAN,
          IMPACT]
       7. `{ year: '2025' }` "The new Lower School building opens", `href`
          NEW_BUILDING.url: "Teachers move in for the first day of the 2025–26 school year. The
          former dining hall becomes permanent classrooms for the Early School’s extended day."
          [PLAN, IMPACT, NEW_BUILDING]
       8. `{ year: '2025' }` "Todd Ballaban becomes Head of School": "2025–26 is his first year."
          [IMPACT, HEAD]
     - 8 entries, so it scrolls.
     - Sources: MISSION, PLAN, MASTER_PLAN, IMPACT, NEW_BUILDING, HEAD.
     - `verify`:
       - "User decision 2026-12-23: History shows only the 2025 opening. The 2023 loss of the old Lower School building (news posts of September and October 2023) and its cause (the 2024–25 annual report, a lead) are not printed anywhere in this area. Keep “rebuild” out of every line."
       - "1992: the mission page’s words, “our Sardis Road campus opened in 1992”. The address is 212 Boyce Road."
       - "2025: the strategic plan’s 2024-2025 report card says teachers moved in “in time for the first day of the 2025-2026 school year”; the Impact Report says the ribbon was cut in August. Three cottages were removed then, too (not printed)."
       - "Not printed: Joy Term (January 2025; Course Offerings covers it) and the 50th-anniversary heading on the mission page."
   - **Double-check the decision-2 wording** with `grep -n -i -E "loss|lost|fire|rebuil|modular|interim" src/data/schoolGlance/charlotte-prep.ts`.
     Hits may appear only inside `verify` strings.

5. **Register the school.**
   - `src/data/schoolGlance.ts`: import `charlottePrep` from
     `./schoolGlance/charlotte-prep.ts`. Add `'charlotte-prep': charlottePrep` to `PROGRAMS`
     (alphabetical, after `'charlotte-latin'`). Name the school and plan in the comment above
     `PROGRAMS`, noting it is the first K–8 school.
   - `src/data/schoolGlance/README.md`:
     - In the intro, add "…, and Charlotte Preparatory School on <date> (plan
       `addschoolglanceprep`), the area's first K–8 school, with no new shape".
     - In *Rules*, add a Charlotte Prep sentence: no other area restates its figures; its
       Endowment is `None` from its FY2026 Form 990; its History leaves out the 2023 loss of
       the Lower School building (user, 2026-12-23).
   - `src/data/newContent.ts`: add a line under *School at a Glance*, after Gaston Day's (~line
     77):
     `{ kind: 'area', school: 'charlotte-prep', area: 'school-at-a-glance', addedOn: '<UTC merge date>' }, // plan addschoolglanceprep`.
     Set the real UTC merge day before merging.

6. **Schema.**
   - `scripts/gen_data_schema.mjs`: extend the area's dependents paragraph (~line 1101, after
     Gaston Day's) with one sentence: "For Charlotte Prep, the area's first K–8 school, no other
     area restates its figures; its Endowment is `None` from its Form 990 for the year ending
     June 30, 2026." Then run `npm run schema` and `npm run check:schema`.
   - `.claude/docs/DATA-SCHEMA.md` must show Prep in §1's area grid, and §7's K–8 notes must
     still read right. It must also list every data point first carried here: Countries
     represented, Giving by trustees, faculty and staff, 2026–27 Prep Fund goal, #OnePrepStrong,
     The Prep Fund, Four pillars, Writing Our Next Chapter, Campus master plan, and the History
     entries. If one is missing, fix the generator, never the doc.
   - `npm run coverage:floor` before and after. Prep stays under "Excluded from the floor" (K–8),
     and the printed bar must not move.

7. **Dependents re-grep.**
   - Grep Prep's other cards (`src/data/*/charlotte-prep.ts`, the `CHARLOTTE_PREP` block of
     `src/data/financialAidReports.ts`, `src/data/courseOfferings.ts`,
     `src/data/summer/charlotte-prep.ts`) for `440`, `8:1`, `614`, `77`, `60%`, `40%`, `1971`,
     `1992`, `1998`, `Ballaban`, `Vanella`, `Wright`, `Stargell`, `Khanna`, `Keels`,
     `Ferguson`, `Mitchell`, `2,074,014`, `368,101`, `20,335,820`, `Cognia`, `SAIS`.
   - Register any rendered restatement in `scripts/data_dependents.json` (the
     `school-at-a-glance` entry and its reverse). If none, change nothing and say so in the PR.
   - Check that no Financial Aid tile or framing for Prep claims the school publishes no budget
     or revenue mix. If one does, narrow it to aid, as with Carmel Christian and Covenant Day.

8. **Checks and browser.**
   - Run `npx tsc -b`, `npm run build`, `npm run check:plain` (0 flagged in the new file),
     `npm run check:spelling`, `npm run check:consistency` and then `-- --report`,
     `npm run check:newcontent`, and `npm run check:cardlink`.
   - **Student-name check** on the data file, the ingested JSON, the docs notes, the record and
     the schema doc. Search by the patterns the record warns about: news-story titles and
     "Prep Story", class-year quotes such as "Class of 2026" followed by a name, and possessives
     in titles. No student may be named. Never repeat a name to report it.
   - **Installed Chrome, headless** (never wait on `networkidle`; the Vimeo embed hangs it),
     from `npm run build && npx vite preview`. Open every card, at 1280 light, 1280 dark and
     390. Check:
     - section order on a K–8 page: Welcome Video → School at a Glance → Latest News;
     - both tables of contents list the area in the top group;
     - tiles `440`, `8:1`, `614`, `1971`;
     - five cards, two-up when closed, with History wide;
     - NOT STATED chips 3 / 2 / 0 / 0 / 0, with the legend on the first two cards only;
     - Accreditation & Leadership under "11 entries" and History under "8 entries", in scroll
       boxes;
     - every `href` opens the right school page;
     - the light blue `#42a7c6` rules and badges legible in both themes (if a badge's text fails
       contrast, tell the user before changing the color);
     - no `verify` text and no "loss", "fire" or "rebuild" on the page;
     - 0 horizontal overflow;
     - `#school-at-a-glance/history` lands and opens;
     - the NEW flag shows on the area.
   - `npm run audit:mobile` at default scope, logged to a file. It may widen to a full sweep by
     itself because `newContent.ts` has no scope rule.

9. **Commit** explicit paths only, after `git status --short`.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

If that review finds a bug, check whether `DATA-SCHEMA.md` needs a rule for it, and say so
either way.

### Phase 2 — Every other locale

Only after the user confirms the English.
- Overlay prose only, topic `school-at-a-glance` (Prep's new units), for every locale in
  `PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar.
- No chrome key changes.
- Mechanism: `.claude/docs/prose-translation-architecture.md`.

1. **Splice, never re-extract:**
   `node scripts/i18n_splice_work.mjs --lang <code> --topic school-at-a-glance`. Expect 0
   dropped, and only Prep's units added.
2. **Translate** per the *School at a Glance* section of `src/data/overlays/NOTES.md` (~line
   154).
   - Copy figures char-for-char: `440`, `8:1`, `16`, `40%`, `77`, `614`, `60%`, `1971`, `1992`,
     `1998`, `2022`, `2023`, `2024`, `2024–25`, `2025`, `2025–26`, `2026–27`, `$20,335,820`,
     `$2,074,014`, `154`, `$368,101`, `63%`, `100%`, `$350,000`, `81%`, `65%`, `9%`, `4%`, `6%`,
     `14%`, `13%`, `8%`, `2`, `5`.
   - `PreK–8` follows each locale's rendering of another school's grade span. `None` follows
     Davidson Day's translation in that locale.
   - Keep in English: Charlotte Prep, Charlotte Preparatory School, Charlotte Latin School,
     #OnePrepStrong, The Prep Fund, Writing Our Next Chapter, Little Diversified Architectural
     Consulting, Cognia, SAIS, NAIS, NCAIS, American Montessori Society, Sardis Road, Boyce
     Road, Uptown Charlotte, every person's name and title-as-name, and People / Program /
     Potential (the plan's own goal names; a translator may gloss them once in parentheses).
   - The mission quote translates. A kept quote stays in curly quotes.
   - Use the function, never a gendered title inferred from a first name (the
     `addschoolglancegds` lesson on division heads).
   - Area names use that locale's `topics.<slug>`. Never add a bidi mark to data.
   - Parallel translators each get their own scratch folder.
3. **Build:** `node scripts/i18n_build_overlay.mjs --topic school-at-a-glance --lang <code>`.
4. **NOTES.md:** add a dated *Charlotte Prep added* paragraph under School at a Glance: the unit
   count, the keeps, the first K–8 school, and any catch.
5. **Design project** (slug `61c27c59-5840-4642-8db0-3a225d662262`).
   - Run `list_files` first. If it fails, stop and ask the user to reconnect the Claude
     artifacts connector.
   - Re-capture *Home* (area counts move) with `design:capture` → `publish_files` →
     `design:verify`, per `.claude/docs/design-sync.md`.
   - The *School at a Glance Section* page is captured from Country Day and needs no change.
     Check whether the project has a Charlotte Prep or *School Page (K-8)* page whose captured
     area list now changes, and re-capture it if so.
   - Update `design-sync.md`'s School at a Glance coverage to twelve schools, and the table's
     *Held by* counts.
6. **Commit, push, open the PR, and flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| The Glance research record; `src/content/school-at-a-glance/charlotte-prep.json`; `src/data/schools.json`; `.claude/docs/school-at-a-glance/**`; `.claude/docs/INDEX.md` | new, then ingested |
| `src/data/schoolGlance/charlotte-prep.ts` | new |
| `src/data/schoolGlance.ts`, `src/data/schoolGlance/README.md`, `src/data/newContent.ts` | registration |
| `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | dependents sentence, regenerated schema |
| `scripts/data_dependents.json` | only if Step 7 finds a restatement |
| `src/data/overlays/school-at-a-glance.<lang>.json` and their work files, `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |

## Verification

### Phase 1 — English

- [ ] Step 2's pages re-read and recorded; Fast Facts still says 440 (or the user asked)
- [ ] `npx tsc -b` and `npm run build` pass (every chained gate)
- [ ] `check:metrics` (no new finding), `check:plain`, `check:spelling`, `check:consistency`, `check:newcontent`, `check:cardlink` clean
- [ ] `DATA-SCHEMA.md` lists the school and every new data point; `coverage:floor` before and after recorded
- [ ] Student-name check clean; the decision-2 grep finds "loss / fire / rebuild / modular" only inside `verify`
- [ ] Browser check, every item in Step 8, on a K–8 page
- [ ] `audit:mobile` passes

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `python3 scripts/check_figures.py --topic school-at-a-glance`; `npm run check:sepdrift -- --lang <code>` for all nine; `npm run check:digits` reviewed
- [ ] `npm run i18n:leaks -- --lang <code>`: only documented keeps
- [ ] `node scripts/check_work_integrity.mjs` clean; hand spot-check in es and hi
- [ ] Chrome with every card open: es, hi, fa at 1280; fa and ar at 390. `8:1`, `2024–25`, `#OnePrepStrong` and the money figures in order in RTL; no English sentence left
- [ ] `audit:daterender`, `audit:moneyrender`, `audit:rtlpunct` and `audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| A line implies the 2023 loss ("rebuild", "new again") against decision 2 | Step 4's grep, Step 8's page check, and a `verify` note on History that says why |
| The light blue `#42a7c6` is too faint on a light background | Step 8 checks both themes; ask before changing the color |
| Fast Facts changes 440 or 614 before the build | Step 2 re-reads it and asks |
| A student's name leaks from the news-story titles or Impact Report quotes | The record withholds them; Step 8's name check |
| `PreK–8` or `None` renders English in a locale | Both are promoted by `WORDED_VALUES`; Phase 2's `i18n:leaks` and browser check |
| A K–8 page lays the area out differently | Step 8 checks the order and the TOC on `/school/charlotte-prep/` itself |

## Open questions

- None blocking. The user's two decisions of 2026-12-23 are recorded above.

## Implementation notes

**Phase 1 built 2026-12-23**, in the window that wrote the plan. Differences from the plan:

- **Two History lines changed after review** (pass 1, findings #4 and #5, both picked by the
  user):
  - 1992: Step 4's draft was "The school’s own name for the campus where it is today.", with a
    fallback to drop "where it is today" and keep the school's words only. The first build used
    "The school’s own name for its campus."; review pass 1 (#4) changed it to quote the school
    only, as the fallback says: "In the school’s own words, “our Sardis Road campus opened in
    1992.”" Its verify note says why.
  - 2025: "The former dining hall is renovated into classrooms for the Early School’s extended
    day." Step 4's "becomes permanent classrooms" implied there were temporary ones, against user
    decision 2.
- **Step 2 re-read in full after review** (pass 1, finding #1). The first pass re-read only Fast
  Facts and the board page, on the grounds that the record was same-day. Every page on Step 2's
  list was then re-read (Impact Report pages 3–5 byte-identical; the 990's Part I, Part IV and
  Schedule D unchanged). The record's implement re-verification note lists them.
- **The record gained two quotes** (pass 1, findings #2 and #3): the Impact Report's page-5
  sentence behind the Prep Fund cell ("Tuition covers most of what it costs … The Prep Fund
  closes that gap every year.") and the strategic plan's 2023-2024 line the header comment
  quotes ("which will fund a portion of the new lower school"). No printed text changed.
- **Ingest:** other schools' notes that changed only their rebuild date were restored, and
  `schools.json` was put back in HEAD's order (the ingest had moved Cannon's Admissions entry and
  dropped the trailing newline), leaving only Prep's two new entries.
- **Coverage floor:** Prep 9/13 → 10/13 areas, still under "Excluded from the floor" (K–8); the
  bar did not move (34/46 rows, 10/13 areas).
- **Dependents:** Step 7's re-grep found no restatement (Seher Khanna's title matches Admissions
  and Financial Aid), and no Financial Aid framing claims the school publishes no budget, so
  `scripts/data_dependents.json` is unchanged.
- **Browser check** (installed Chrome, headless, from `vite preview`, every card open, 1280
  light, 1280 dark, 390): Welcome Video (y 432) → School at a Glance (y 1138) → Latest News; the
  contents list reads Welcome Video, School at a Glance (NEW), Latest News; tiles `440`, `8:1`,
  `614`, `1971`; closed cards two-up with History full width; NOT STATED cells 3 / 2 / 0 / 0 / 0
  with the legend on the first two cards only; "11 entries" and "8 entries" scroll captions;
  every `href` right; the light blue legible in both themes; no `verify` text and no "loss",
  "fire", "rebuild" or "modular" on the page; 0 overflow at every width;
  `#school-at-a-glance/history` lands and opens.
- **Mobile audit** widened to a full sweep by itself (`newContent.ts` has no scope rule): no
  broken card and no page overflow at any width.
- **Before merging:** set the `newContent.ts` entry's `addedOn` to the real UTC merge date (it
  reads 2026-12-23 now).

### Adversarial review 2026-12-23

Commit reviewed: `be51d966`. Page dumps were made for passes 1 and 2 (the change touches `src/`);
passes 3 and 4 reviewed plan and record edits only, so they had none.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (full) | 5 | 5 | 0 | 5 | 0 |
| 2 (pass-1 fixes, `be51d966..579430f5`) | 2 | 2 | 0 | 2 | 0 |
| 3 (pass-2 fixes, `579430f5..f16012df`) | 1 | 1 | 0 | 1 | 0 |
| 4 (pass-3 fix, `f16012df..2ea8a98e`) | 0 | 0 | 0 | 0 | 0 |

- Pass 1 #1 (R1, must-fix): Step 2 re-read only two pages — **fixed** (every listed page re-read; nothing changed).
- Pass 1 #2 (R2, reported should-fix, set to minor: the cell is backed by the Impact Report's page 5): the Prep Fund cell's wording had no quote in the record — **fixed** (quote added; the cell stays).
- Pass 1 #3 (R3, minor): the header comment's strategic-plan quote was not in the record — **fixed** (quote added).
- Pass 1 #4 (R4, minor): the 1992 History line read oddly — **fixed** (quotes the school).
- Pass 1 #5 (R5, minor): "permanent classrooms" implied temporary ones, against user decision 2 — **fixed** ("is renovated into classrooms").
- Pass 2 #1 (R1, minor): no Implementation notes for the pass-1 changes — **fixed**.
- Pass 2 #2 (R2, minor): the re-read note omitted Schedule D — **fixed** (re-opened; Part V still blank).
- Pass 3 #1 (R1, minor): the 1992 note misdescribed what was replaced — **fixed**.
- Pass 4: no findings.

Fixed, not re-reviewed: none. Open: none.


### Phase 2 built 2026-12-23

The user approved the English (2026-12-23) and Phase 2 ran in the same window.

- **Splice:** School at a Glance 1103 kept, 66 added, 0 dropped per locale. Nine translators, one
  per locale in its own scratch folder; applied centrally by stamp after a figure and bidi-mark scan
  (594 units).
- **Fixed after the translators:** hi wrote the History title "Todd Ballaban becomes Head of
  School" with a stray comma that read as the appositive title; removed. Every named staff member and
  trustee is written as a function in every locale (no gendered title from a first name).
- **Checks:** build green (`check:live`, `check:runtime` all nine, `check:dates`, `check:moneytext`);
  `check_figures.py` and `check:sepdrift` clean in all nine; `check:digits` 594 units, 0 to review;
  `check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:spans` pass; `i18n:leaks` shows only the
  documented `117 acres` / `128 acres` keeps; `check_work_integrity.mjs` counts only the splice
  growth (one violation per file, as every earlier splice).
- **Browser:** real Chrome, headless, every card open: es, hi, fa, fr, te, it at 1280; fa, ar, bn, ht
  at 390 — tiles `440`, `8:1`, `614`, `1971`, five cards, translated NOT STATED chips, no verify text,
  0 overflow; `2025–26` draws in order in fa (2× zoom; LRI…PDI present).
- **Known render issue, out of scope:** in fa and ar the title `#OnePrepStrong` draws as
  `ONEPREPSTRONG#` (two titles: Finances and History). `keepLatinPunctuation()` has no rule for a
  leading `#`, and `audit:rtlpunct` (full sweep, passing) does not look for one. Fixing it is a
  render-code change; fixed in a follow-up PR the same night (user request, 2026-12-24): shape D in
  `keepLatinPunctuation()`, mirrored in `check:bidi`, measured by `audit:rtlpunct`.
- **Design project:** the plan named only *Home*, but *School Page (K-8)* is captured from Charlotte
  Prep's own page, which now holds the area, so both were re-captured at `876130aa` and verified byte
  for byte (artifact version `1798069221-4ab6`): Home 19,764 bytes (Prep at 11 areas, 613 source
  documents), School Page (K-8) 59,537 bytes. `design-sync.md` updated to twelve schools.
- **Audits** (full sweeps by themselves, `newContent.ts` has no scope rule): `audit:daterender` and
  `audit:rtlpunct` pass in every locale; `audit:moneyrender` reports one `$1,000` in Charlotte
  Catholic's live Latest News preview (never translated, by design), already on `main`, out of scope.

