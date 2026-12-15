---
name: addschoolglancelatin
title: Add Charlotte Latin School to School at a Glance (four tiles, five cards), English first
status: implemented
phases: 2
created: 2026-12-15
branch: feat/addschoolglancelatin
prs: [585]
---

# Add Charlotte Latin School to School at a Glance

## Goal

Give Charlotte Latin's page the School at a Glance section that Charlotte Country Day already
has: four stat tiles and five cards (Students & Campus, The Faculty, Accreditation &
Leadership, The School's Finances, History), drawn only from Latin's own pages and its own
current documents. It is the area's second school. It works when the section renders on
`/school/charlotte-latin/` between the Welcome Video and Latest News, with every figure
matching the research record, and then in all nine prose locales.

## Context

- **The area is built** (plan `addschoolglanceccd`, PR #582, then #583 and #584). Contract:
  `src/data/schoolGlance.ts` (types, `SCHOOL_GLANCE_CARDS`, `PROGRAMS`, the overlay loader,
  `glanceCardIsWide`). Data rules: `src/data/schoolGlance/README.md`. Renderer:
  `src/components/SchoolGlance.tsx`. Model file: `src/data/schoolGlance/charlotte-country-day.ts`.
  Method and constraints: `.claude/skills/school-at-a-glance/SKILL.md` (*Layout and order*,
  *Hard constraints*).
- **Two gates** turn the section on (README *Two gates*): the research record under
  `source-material/school-at-a-glance/charlotte-latin/`, and the data file registered in
  `PROGRAMS`.
- **Ingest:** `RULES['school-at-a-glance']` in `src/lib/metrics.ts` (line ~134) is already a
  catch-all onto `redesign-research`, so the new record cannot slugify into an unapproved card.
- **Translation fields** are already classified in `scripts/i18n_fields.mjs` (~line 999 on).
  Year chips and word chips are skipped (figures and enum keys). A grid-cell `value` with a
  unit word (`128 acres`, `$31.8 million`, `TK–12`) is promoted to prose by `WORDED_VALUES`,
  so Phase 2 translates the word and keeps the figure. A pure figure (`1,555`, `9:1`, `5,000+`)
  is skipped.
- **Scroll threshold:** an entries card with more than six entries scrolls
  (`ENTRIES_SCROLL_MIN` in `SchoolGlance.tsx`). Latin's Accreditation & Leadership has six
  entries, so it renders as a plain list. History has 7 + 6 + 21 + 1 = 35, so it scrolls.
- **Card count is odd (5)**, so History spans the last row when closed (`glanceCardIsWide`).
- **Where Latin's other areas say the same thing.** Only one restatement reaches a parent:
  Sports prints "128-acre campus" (`src/data/sportsPrograms/charlotte-latin.ts` lines ~31 and
  ~556). College Support's research record has a "Fast facts" block (1,555; 589; 100; 60%;
  100%), but it lives in `src/content/college-support/charlotte-latin.json`, and that topic
  renders structured cards, not prose (memory: *ProseContent renders on NO school page*).
  Latin's College Support data file prints none of those figures; its one mention (`589`) is
  a dev-only `verify` flag. Sports' prose "founded in 1970" is likewise unrendered.
- **Dependents registry:** `scripts/data_dependents.json` has a `school-at-a-glance` entry
  (its review list names College Support, written for Country Day) and a `college-support`
  entry. It has no `sports` entry.

## Decisions

- **Source:** the research record
  `source-material/school-at-a-glance/charlotte-latin/Charlotte Latin - School at a Glance - Official Site Research.md`
  (read and re-verified 2026-12-15). Every printed fact traces to it.
- **SAIS is named only in the 2026–27 Upper School Profile PDF**, linked from the live College
  Counseling page; the homepage says "accredited" without naming a body. The user accepted the
  PDF as a source (2026-12-15, "Proceed to /plan"), as Country Day's section uses its profile.
- **1,555 for enrollment**, not the homepage's "1500 +": they agree, and the profile gives the
  year (2026–27).
- **128 acres**, not 129: four live pages and Sports say 128. Two sources say 129 (the Latin
  Fund page and the Gratitude Report letter). One acre is a dev-only `verify` note (the
  Country Day precedent for a trivial gap, user 2026-12-14).
- **Tiles:** enrollment, ratio, then the year founded in re-enrollment's slot (Latin
  publishes no re-enrollment rate), then alumni. The alumni value is `5,000+` for the alumni
  page's "more than 5,000". The homepage writes its own counts this way ("1500 +", "50 +").
- **The Faculty figures are Upper School figures:** the profile prints 100, 60% and 100% under
  its "UPPER SCHOOL FACULTY" heading.
- **Board chair:** John Comly is chair for 2026–27 (the slate). Rael K. Gorelick's term prints
  `2024–26`, from the Gratitude Report's "2024–26 Chair". The Board Chairs list's open-ended
  "2024 -" is superseded by the page's own slate.
- **No 1980s History entry.** Year chips are never translated, so a `1980s` chip would show
  English "1980s" in every locale. The Endowment cell carries "began its endowment in the
  1980s" in translatable prose instead. (The cell was NOT STATED when this plan was written.
  It now prints the Form 990 figure: see *Implementation notes*.)
- **"Thies Auditorium" entry, not "opens".** The source says "Since 1986, Thies Auditorium has
  hosted…", which dates its use, not an opening.
- **No MEMBER chip for NAIS.** The board "endorses and subscribes to" NAIS's Principles of Good
  Practice "for its member schools", which never states membership outright.
- **No Board of Visitors entry:** the page lists it but never explains it.
- **The design project is not redrawn.** Adding a school to an existing area is data (CLAUDE.md:
  adding a school needs no UX approval), and every cell, entry, group, icon and word chip below
  exists. Phase 2 re-captures *Home*, whose area counts move (Step P2-5). The *School at a
  Glance Section* page shows Country Day, so it does not change. (Superseded during the build:
  Country Day lost a cell and cells gained links, so both Glance pages were re-captured in
  Phase 1. See *Implementation notes*.)
- **Pronouns:** never use one for a named person. Use the name or the role.

## Approvals needed

None. The user approved the GO on 2026-12-15. No new card, cell kind, icon or tile shape is
added (standing approval for data points, user 2026-12-14).

## Source material

- `source-material/school-at-a-glance/charlotte-latin/Charlotte Latin - School at a Glance - Official Site Research.md`:
  written by `/school-at-a-glance` on 2026-12-15, **uncommitted**. `/implement` commits it on
  the branch and ingests it (Step 3).

## Out of scope

- **College Support's Fast facts labels.** The College Support profile record prints "100
  faculty and administrative teaching staff" and "60% of faculty hold advanced degrees" without
  the profile's "UPPER SCHOOL FACULTY" heading. That block never renders, and re-ingesting
  College Support alongside this topic would churn `schools.json` (memory: *Two-topic ingest
  reorders the manifest*). Leave it to the next College Support pass. Do not fix it here.
- Compare rows (the area is in `COMPARE_DEFERRED_TOPICS`).
- Any other school, any component, CSS or chrome key.
- Figures other areas own: homepage "66 Athletic Teams", "50 + Student Clubs", "$15 Million In
  College Scholarships", "1 of 66 Certified K-12 Fab Labs", the 151-senior class, the Class of
  2026 count, the strategic plan's 2021–22 financial aid figures.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancelatin`.

2. **Freshness gate.** If the build day is not 2026-12-15, re-open in Claude in Chrome (the site
   answers scripted fetches with a Cloudflare 403): the homepage strip (`9:1 Student/Teacher
   Ratio`, `1500 + Students`, `128 Acres`), the School Leadership slate (`John Comly, Board
   Chair`) and Heads of School list, and the profile PDF's Fast Facts (1,555; 589; 100; 60%;
   100%). Add a `### Re-verification <date> (/implement)` under the record's `## Method`. If a
   value moved, the live page wins and this plan's wording follows it.

3. **Commit and ingest the research record.** Stage only the record (`git add` the explicit
   path). Run the `ingest-source-material` skill for topic `school-at-a-glance`, school
   `charlotte-latin`. Expect a new `src/content/school-at-a-glance/charlotte-latin.json`, a
   `charlotte-latin` entry under the topic in `src/data/schools.json`, and its
   `.claude/docs/school-at-a-glance/` note. If `schools.json` shows a large reorder, restore
   HEAD's order (memory: *Two-topic ingest reorders the manifest*). `npm run check:metrics`
   must show no new unmatched subtopic. The catch-all `RULES` key maps the record's title to
   `redesign-research`.

4. **Pick `colors.gold`.** `colors.brand` is `#12294f` (Latin navy, `src/data/brands.ts`). For
   `gold` (rules and badges only), read Latin's own second accent from its live site CSS in
   Claude in Chrome. Use the computed colors of the site's accent elements, such as the light
   blue in its headings or buttons. Record the value and where it came from in the data file's
   header comment. Never invent one. Check that it reads on both light and dark in Step 11.

5. **Write `src/data/schoolGlance/charlotte-latin.ts`**, exporting `charlotteLatin:
   SchoolGlanceProgram`. Mirror Country Day's file: a header comment (sources, what is kept
   out on purpose, the restated 128 acres, the colors' origin), a `src()` helper with labels
   `charlottelatin.org — <label>`, and cards in registry order. Wording below is the approved
   draft. Keep it unless the plain-language hook or the research record forces a change, and
   record any change in *Implementation notes*.

   **Sources:**
   - `HOME` `/` "Homepage (stat strip)"
   - `ABOUT` `/about` "About Latin"
   - `LEADERSHIP` `/about/school-leadership` "School Leadership"
   - `MISSION` `/about/mission-and-core-values` "Core Values and Mission"
   - `CAMPUS` `/campus-map` "Campus Map"
   - `ALUMNI` `/support/alumni` "Alumni"
   - `LATINFUND` `/support/latin-fund` "Latin Fund"
   - `ENDOWED` `/support/endowed-gifts` "Endowed Gifts"
   - `CAPITAL` `/support/capital-gift` "Capital Gifts"
   - `ADMISSIONS` `/admissions` "Admissions"
   - `COUNSELING` `/academics/college-counseling` "College Counseling (links the profile)"
   - `NEST` `/student-life/nest` "The Nest"
   - `HAWK` `/about/school-news/news-details/~board/news/post/charlotte-latin-unveils-new-hawk-logo` "School news: the Hawks"
   - `PROFILE` `https://resources.finalsite.net/images/v1794922992/charlottelatin/mfhyykzvh2qript0b4yr/UpperSchoolProfileforADM2026.pdf`, full label `2026–27 Upper School Profile (PDF)`
   - `GRATITUDE` `https://issuu.com/charlottelatinschool/docs/charlotte_latin_school_gratitude_report_2025_26`, full label `2025–26 Gratitude Report`
   - `PLAN` `https://round-guppy-2m47.squarespace.com/`, full label `Latin Leads strategic plan`

   The plan site is the school's own strategic-plan site on another domain, linked as
   "Strategic Plan" from `/about`. Say so in the header comment.

   **`stats`** (four, in this order):
   1. `1,555` · "students enrolled" · note "2026–27, transitional kindergarten through grade 12"
   2. `9:1` · "students per teacher" · note "the school’s student/teacher ratio"
   3. `1970` · "year founded" · note "started by a 13-member board of trustees"
   4. `5,000+` · "alumni" · note "across the country"

   **`size`** (Students & Campus). Headline: "Charlotte Latin enrolled 1,555 students for
   2026–27, 589 of them in the Upper School. It reports 9 students for every teacher, but it
   does not publish an average class size." Cells, in order:
   - `users` · Students enrolled · `1,555` · "Total enrollment for 2026–27, from the school’s Upper School profile."
   - `users` · Upper School students · `589` · "Students in grades 9–12, from the 2026–27 profile."
   - `users` · Lower and Middle School students · notStated · "The school does not give a count for grades TK–8."
   - `chart` · Students per teacher · `9:1` · "The school’s “Student/Teacher Ratio.” It is not the same as class size."
   - `monitor` · Average class size · notStated · "The school’s pages give no class size for any grade."
   - `users` · Grades served · `TK–12` · "A non-sectarian day school from transitional kindergarten through grade 12. Most new students join in TK, kindergarten, grade 6 or grade 9."
   - `pin` · Campus · `128 acres` · "One campus of 128 connected acres on Providence Road, with woods, gardens, playgrounds, athletic fields and a lake."
   - `refresh` · Re-enrollment rate · notStated · "The school does not publish how many students return each year."
   - `globe` · Alumni · `5,000+` · "“More than 5,000 alumni across the country,” from the school’s alumni page."

   Sources: HOME, PROFILE, COUNSELING, MISSION, CAMPUS, ADMISSIONS, ALUMNI. `verify` notes:
   - "128 acres on the homepage, School Leadership, Mission and Campus Map pages and in Sports; 129 on the Latin Fund page and in the Gratitude Report letter. One acre, so not parent-facing."
   - "The homepage says “1500 + Students” and “more than 1,500”; the 2026–27 profile’s 1,555 agrees."
   - "The 5,000+ value follows the homepage’s own “1500 +” style for the alumni page’s “more than 5,000”."
   - "Campus Map’s “largest, greenest campus of any Charlotte independent school” is a comparison, left out."

   **`faculty`** (The Faculty). Headline: "In the Upper School, 100 faculty and administrative
   teaching staff work with students, and 60% of faculty hold advanced degrees. The school does
   not publish these figures for the Lower or Middle School, or how long teachers stay." Cells:
   - `users` · Faculty and staff, whole school · notStated · "The school does not give a count of teachers for all grades."
   - `users` · Upper School faculty and staff · `100` · "“Faculty and administrative teaching staff” in grades 9–12, from the 2026–27 profile."
   - `cap` · Advanced degrees, Upper School · `60%` · "Share of Upper School faculty who hold advanced degrees, such as a master’s."
   - `cap` · Advanced degrees, Lower and Middle School · notStated · "The school publishes this figure for the Upper School only."
   - `cap` · Professional development, Upper School · `100%` · "Share of Upper School faculty and staff who take part in professional development each year."
   - `clock` · How long teachers stay · notStated · "The school does not publish average years of teaching at Latin."

   `note`: strong "Child care for staff." · text "The Nest is an on-campus child care center for
   children from six weeks to five years old. It has four classrooms and about 60 children,
   and its youngest classrooms are kept for children of Latin employees." Sources: PROFILE,
   COUNSELING, NEST. `verify` notes:
   - "All three figures sit under the profile’s “UPPER SCHOOL FACULTY” heading."
   - "The Nest page says six weeks to five years; the Employment page says six weeks to four years old. The Nest’s own page is printed."
   - "The Employment page’s “first facility of its kind at a Charlotte-area independent school” is a comparison, left out."

   **`governance`** (Accreditation & Leadership). Headline: "The Southern Association of
   Independent Schools accredits Charlotte Latin. A Head of School runs it, and a volunteer
   Board of Trustees governs it." One group, no heading:
   - `accredited` · "Southern Association of Independent Schools" · "An accrediting body for independent schools in the South. An independent school is governed by its own board of trustees."
   - `head` · "Chuck Baldecchi, Head of School" · "Charles D. “Chuck” Baldecchi has led the school since 2019."
   - `leader` · "Division heads" · "Casey Martin leads the Lower School, Louisa Polos the Middle School and Tracey Vanneste the Upper School. Sonja Taylor is Associate Head of School, and Greg Miles is Chief Financial and Operations Officer."
   - `board` · "Board of Trustees, 2026–27" · "John Comly chairs the board, with Ed McMahan as vice chair. The trustees are volunteers. They set the school’s policies, oversee its strategic plan and are responsible for its annual budget. The school lists all 19 trustees by name. The board follows the Principles of Good Practice of the National Association of Independent Schools (NAIS)."
   - `mission` · "The school’s mission" · "“Our mission is to encourage individual development and civility in our students by inspiring them to learn, by encouraging them to serve others, and by offering them many growth-promoting opportunities.”"
   - `plan` · "Latin Leads: The Five Goals" · `href: PLAN.url` · "The school’s strategic plan came out of a year-long planning process in 2021–22. Its five goals are the Latin Leader, teaching and learning, community wellness, a community of purpose and belonging, and access and affordability."

   Sources: PROFILE, HOME, LEADERSHIP, MISSION, PLAN. `verify` notes:
   - "SAIS is named only in the 2026–27 profile PDF. The homepage says “accredited” without naming a body (user accepted, 2026-12-15)."
   - "No MEMBER chip: the board endorses NAIS’s principles “for its member schools”, which never states membership."
   - "School Leadership also lists a 2025–26 Board of Visitors (chair Lynn G. Crutchfield) that no page explains; left out."

   **`finances`** (The School’s Finances). Headline: "Charlotte Latin raised $4,391,938 in
   gifts in 2025–26, including $2,804,607 for the Latin Fund. The school says tuition pays for
   only 83% of the cost of a Latin education. It does not publish the size of its endowment."
   Cells, in order. The three parts follow the total; they sum exactly (2,804,607 + 886,372 +
   700,959 = 4,391,938):
   - `heart` · Total raised, 2025–26 · `$4,391,938` · "All gifts to the school in 2025–26, from its Gratitude Report."
   - `heart` · Latin Fund, 2025–26 · `$2,804,607` · "The Latin Fund is the school’s annual fund: gifts it can spend each year where they are needed most."
   - `heart` · Operating support, 2025–26 · `$886,372` · "Gifts the report lists as “operating support.”"
   - `bank` · Gifts to the endowment, 2025–26 · `$700,959` · "An endowment is money the school invests and draws on each year. This is what donors added to it in 2025–26."
   - `bank` · Endowment · notStated · "The school does not publish the size of its endowment, which it began in the 1980s."
   - `users` · Latin Fund donors · `2,020` · "People who gave to the Latin Fund in 2025–26."
   - `bars` · Parent participation · `75%` · "The share of parents who gave in 2025–26."
   - `globe` · Alumni donors · `902` · "Alumni who gave in 2025–26."
   - `doc` · What tuition covers · `83%` · "The school says “tuition pays for only 83% of the cost of a Charlotte Latin education.” Gifts fill the gap."
   - `bank` · Vision2020 campaign · `$31.8 million` · "A capital campaign raises money for buildings and other long-term projects. Vision2020, the school’s largest, ended in June 2021. It paid for the Inlustrate Orbem Building and the Howard Levine Athletic Campus, among others, plus financial aid and a fund for faculty."
   - `doc` · Financial report · notStated · "The school does not publish its income, spending or debt. Financial aid totals are in Financial Aid & Tuition."

   Sources: GRATITUDE, LATINFUND, ENDOWED, CAPITAL. `verify` notes:
   - "Gratitude Report (an Issuu flipbook) read from its page images: report pages 3, 8 and 9. The three parts sum to the total."
   - "The Honor and Glory and Thies campaigns publish no goal or total."

   **`history`** (History). Headline: "Charlotte Latin opened in 1970. The school lists every
   Head of School and every board chair since then." Groups:
   - *(no heading)*
     - `1970` · "The school opens" · "Thirteen founding trustees, led by Frank R. Thies, Jr., start a school where “academic excellence is encouraged, leadership is cultivated, liberal arts are valued, and phonics-based reading is essential.”"
     - `1970` · "The Hawks" · "The teams take their name from the red-tailed hawks builders saw around the first buildings."
     - `1986` · "Thies Auditorium" · "It has hosted graduations, concerts and plays since 1986."
     - `2019` · "A new Head of School" · "Chuck Baldecchi becomes Head of School."
     - `2021` · "Vision2020 ends" · "The capital campaign closes in June with $31.8 million raised."
     - `2021–22` · "A new strategic plan" · `href: PLAN.url` · "A year-long process, with 124 interviews, leads to Latin Leads: The Five Goals."
     - `2024` · "Thies Auditorium renovated" · "Its first major renovation, in summer 2024. It reopens for the 2024–25 school year."
   - heading **"Heads of School"**: `1970–1973` Jeremiah M. Splaine · `1973–1974` G. Leslie
     Browne (text "Acting Headmaster.") · `1974–1976` Eric B. Moore · `1976–2001` Edward J.
     Fox, Jr. · `2001–2019` Arch N. McIntosh, Jr. · `2019–` Charles D. Baldecchi
   - heading **"Board Chairs"**: `1970–1976` Frank Thies · `1976–1979` Frank Skinner ·
     `1979–1982` Hugh McColl · `1982–1983` Ed Crutchfield · `1983–1985` Perrin Anderson ·
     `1985–1987` Jim Thompson · `1987–1995` John Fennebresque · `1995–1997` John Robison ·
     `1997–2003` Jim Barnhardt · `2003–2005` Dave Singer · `2005–2007` John Barry ·
     `2008–2009` Ben Williams · `2009–2011` Ernie Reigel · `2011–2013` Kevin Henry ·
     `2013–2015` Eric Lloyd · `2015–2018` Jean Davis · `2018–2020` Thad M. Sharrett ·
     `2020–2022` Denny S. O'Leary · `2022–2024` Michael D. Freno · `2024–26` Rael K. Gorelick ·
     `2026–` John Comly
   - heading **"Motto and core values"**: `motto` · "Honor Above All" · "The words are above the door of every classroom, and everyone at Latin must follow the Honor Code. It is the first of six core values, with Commitment to Excellence, Leadership, Respect for Oneself and Others, Personal Responsibility and Moral Courage."

   Sources: LEADERSHIP, PROFILE, HAWK, ENDOWED, CAPITAL, PLAN, GRATITUDE, MISSION. `verify`
   notes:
   - "No history page exists (/about/history is a 404). Milestones come from School Leadership, the profile, the Hawks news post, Capital Gifts and the strategic-plan site."
   - "The Board Chairs list prints “Rael K. Gorelick 2024 -”. The Gratitude Report signs Gorelick “2024–26 Chair”, and the 2026–27 slate names John Comly chair."
   - "The gap between John Barry (2005–2007) and Ben Williams (2008–2009) is as printed."
   - "The endowment began in “the 1980s”: a decade, so it sits in the Endowment cell, not as a year chip."
   - "The Thies Campaign post’s arts endowment honors a former student: not carried."
   - "No school colors are stated on the site."

   Before keeping each History entry, confirm no other Latin card dates it differently. Sports
   dates the Inlustrate Orbem Building 2019, which History does not print, and The Arts names
   Thies Auditorium with no year. Both were checked 2026-12-15 with no conflict. Re-check if
   either file changed since.

6. **Register the school.** In `src/data/schoolGlance.ts`, import `charlotteLatin` and add
   `'charlotte-latin': charlotteLatin` to `PROGRAMS`. Update the comment above it ("Charlotte
   Country Day is researched; every other school is ABSENT") to name both schools. In
   `src/data/schoolGlance/README.md`, add one line under the intro saying Charlotte Latin
   followed on 2026-12-15 (this plan).

7. **Dependents registry** (`scripts/data_dependents.json`):
   - In the `school-at-a-glance` entry, add a review item for
     `src/data/sportsPrograms/<slug>.ts`. Field: "campus acreage (for Charlotte Latin: the
     128-acre campus, in the Sports Offered intro and the facilities card)". Why: "School at
     a Glance's Campus cell prints the same figure (plan addschoolglancelatin)".
   - Add a new `sports` entry. Triggers: `src/data/sportsPrograms/**`. `auto: []` (pass 1 of
     the Country Day review found that a missing `auto` crashed the notifier). Review item:
     `src/data/schoolGlance/<slug>.ts` Campus cell. Command:
     `npm run check:consistency -- --report`.
   - Run `npm run dependents` and confirm both entries print.

8. **Schema.** `npm run schema`, then `npm run check:schema`. The regenerated
   `.claude/docs/DATA-SCHEMA.md` must show:
   - Latin in the §1 grid row for the area;
   - "Schools with data: 2/13";
   - Latin's column in every per-card table, including the data points Country Day lacks:
     Grades served, Campus (Latin's title), Re-enrollment rate (not stated), Faculty and
     staff, whole school (not stated), the Faculty note, the eleven finance cells, the
     History "Board Chairs" (21 entries) and "Motto and core values" groups.

   If a data point is missing, fix `scripts/gen_data_schema.mjs`, never the doc.

9. **Card links and the floor.**
   - `npm run check:cardlink`. Glance card titles are shared chrome, so no rename is expected;
     if it asks for `-- --update` because Latin gains links, run it.
   - `npm run coverage:floor`: Latin gains one area. Record before and after in *Implementation
     notes*. The derived gate should not move, since Davidson Day stays the floor.

10. **Checks.** Run:
    - `npx tsc -b`
    - `npm run build` (every chained gate)
    - `npm run check:plain`: 0 flagged in the new file. The hook runs on each edit; rewrite
      anything above grade 12 and aim for 8–10.
    - `npm run check:spelling`
    - `npm run check:consistency`, and `-- --report` to confirm no new R8 pair conflicts with
      Sports' 128.
    - **Student-name check:** grep the new data file, the ingested content JSON, the docs note
      and the schema doc for any name that is not an adult in an adult role. Do not paste
      names into the plan, the commit or the PR to report it.

11. **Browser check** (real Chrome, headless, never `networkidle`), on
    `npm run build && npx vite preview`, at `/school/charlotte-latin/` with every card open, at
    1280 light, 1280 dark and 390. Check:
    - the order: Welcome Video → School at a Glance → Latest News;
    - four tiles; five cards, two-up when closed with History across the last row;
    - NOT STATED chips 3 / 3 / 0 / 2 / 0, with the legend in Students & Campus, The Faculty and
      Finances only;
    - Accreditation & Leadership as a plain list of six;
    - History in its scroll box under "35 entries";
    - both PLAN links open the strategic-plan site;
    - `colors.gold` legible in light and dark;
    - 0 horizontal overflow;
    - the top group in the chips and the rail;
    - `#school-at-a-glance/history` lands and opens;
    - Country Day's section unchanged.

12. **Mobile audit.** `npm run audit:mobile` at its default scope (no render code changes, so
    no `--all`; it widens by itself if a render file changed). Log to a file; never pipe it
    through `tail`.

13. **Commit and push** (explicit paths only), open the PR with `--body-file`. Flip the
    `INDEX.md` row to *English shipped* with the PR link.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**
(The adversarial review runs at the end of Phase 1 as usual; it is not a step here.)

### Phase 2 — Every other locale

Only after the user confirms the English. Research prose only, for every locale in
`PROSE_TRANSLATED` (`src/lib/i18n.ts`: es, bn, ht, te, fr, fa, it, hi, ar). No chrome key is
added, so `src/locales/*.json` do not change.

1. **Splice, never re-extract.** For each locale, add Latin's strings to the existing
   `school-at-a-glance` work files with `node scripts/i18n_splice_work.mjs --lang <code>`
   (scoped to the topic if the script supports it; read its usage). Expect "kept" for Country
   Day's strings and "added" for Latin's. A "dropped" count above zero means a misconfigured
   extract: stop and find out why.

2. **Translate** the added units per `.claude/docs/prose-translation-architecture.md` and the
   *School at a Glance — Phase 2* section of `src/data/overlays/NOTES.md`. Follow its keeps.
   Points specific to this school:
   - Figures are char-for-char. `TK–12` stays as written (promoted only for its letters). For
     `128 acres` and `$31.8 million`, translate the word and keep the figure.
   - Course-like and proper names stay in English: Latin Fund, Vision2020, Thies Auditorium,
     Inlustrate Orbem Building, Howard Levine Athletic Campus, The Nest, Honor Above All, Latin
     Leads: The Five Goals, and the core values when quoted as names.
   - A mention of another research area ("Financial Aid & Tuition") uses that locale's
     `topics.<slug>` value, never English (memory: *Phase 2 translator brief gaps*). Grep the
     work files for every `en.json` topic name afterward.
   - If translators run in parallel, give each its own scratch directory (memory: *Parallel
     locale agents collide*).

3. **Build the overlays** `src/data/overlays/school-at-a-glance.<lang>.json` from the work
   files, applied by stamp.

4. **NOTES.md.** Add a dated paragraph under the existing *School at a Glance — Phase 2*
   section: Latin's string count and keeps.

5. **Design project.** Check the project with the artifact tools' `list_files` (slug
   `61c27c59-5840-4642-8db0-3a225d662262`); if that fails, stop and ask the user to reconnect
   the Claude artifacts connector. Re-capture *Home* if its area counts moved, per
   `.claude/docs/design-sync.md` (`design:capture` → `publish_files` → `design:verify`). If the
   project holds a Charlotte Latin school page, re-capture it too. Both Glance pages were
   re-captured in Phase 1 at `06b92d16`; re-capture them again only if the build changed
   them since. Run `design:verify` on each and say so.

6. **Commit, push, flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| `source-material/school-at-a-glance/charlotte-latin/Charlotte Latin - School at a Glance - Official Site Research.md` | new (written 2026-12-15, committed in Step 3) |
| `src/content/school-at-a-glance/charlotte-latin.json`, `src/data/schools.json`, `.claude/docs/school-at-a-glance/**`, `.claude/docs/INDEX.md` | regenerated by the ingest |
| `src/data/schoolGlance/charlotte-latin.ts` | new: the data file |
| `src/data/schoolGlance.ts` | edit: import, `PROGRAMS`, comment |
| `src/data/schoolGlance/README.md` | edit: one line |
| `scripts/data_dependents.json` | edit: a review item, a new `sports` entry |
| `.claude/docs/DATA-SCHEMA.md` | regenerated (`npm run schema`) |
| `scripts/card_link_names.json` | only if `check:cardlink` asks for `--update` |
| `src/data/overlays/school-at-a-glance.<lang>.json` (9) and their work files | Phase 2 |
| `src/data/overlays/NOTES.md` | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean
- [ ] `npm run build` green (every chained gate, `check:schema` and `check:cardlink` included)
- [ ] `npm run check:metrics`: no new unmatched subtopic
- [ ] `npm run check:plain`: 0 flagged in the area; `npm run check:spelling` passes
- [ ] `npm run check:consistency` passes; `-- --report` shows no conflict on 128
- [ ] `DATA-SCHEMA.md` lists Latin and every data point in Step 8
- [ ] `npm run dependents` prints the new entries
- [ ] Student-name check on every new and generated file: clean
- [ ] Browser check, Step 11, all items
- [ ] `npm run audit:mobile` (default scope) passes
- [ ] `npm run coverage:floor` before and after, recorded

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `python3 scripts/check_figures.py --topic school-at-a-glance` (per its usage) and
      `npm run check:sepdrift -- --lang <code>` for all nine
- [ ] `npm run check:digits`: review every finding
- [ ] `npm run i18n:leaks -- --lang <code>`: nothing left in the area but documented keeps
- [ ] `node scripts/check_work_integrity.mjs` after committing the work files (it compares
      against HEAD); plus a script scan that each work file holds its own script
- [ ] Hand spot-check in es and hi
- [ ] Real Chrome, every card open: es, hi, fa at 1280; fa and ar at 390. Check year spans
      (`2024–26`, `2021–22`) in order in RTL, no English sentence, 0 overflow
- [ ] `npm run audit:daterender` and `npm run audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| Sports' 128-acre and this area's Campus cell drift apart | The new `sports` dependents entry and the review item, both directions |
| The 2026–27 profile PDF moves (Finalsite resource URLs are versioned) | The College Counseling page links it; `/site-recheck` catches a dead link; the `COUNSELING` source sits beside it |
| `colors.gold` too light on white or too dark on dark | Step 11 checks both modes; pick a different Latin site accent if it fails |
| A History entry restates another card differently | Step 5's cross-check |

## Open questions

- None open. If the build day's re-verification (Step 2) finds a moved figure, the live page
  wins, and the change goes in *Implementation notes*.

## Implementation notes

### Phase 1 — 2026-12-15

- **Freshness gate (Step 2):** the build day was the research day (2026-12-15), so no
  re-fetch was needed.
- **Ingest (Step 3):** clean. One new manifest entry was added in place with no reorder.
  The only unmatched subtopic `check:metrics` reports (a Sports podcast episode) was already
  on `main`. Country Day's note changed only its rebuild date, so it was reverted.
- **`colors.gold` (Step 4):** `#9BDDFF`, the light blue that charlottelatin.org paints on its
  decorative rules (`.top-border .animate-border`) and its buttons, read from the homepage's
  computed styles in Claude in Chrome. The site's other accent, a gold `#F5A92A`, marks its
  section kickers. Legible in light and dark (Step 11). Recorded in the data file's header.
- **Deviation: `ABOUT` is cited.** The plan lists the About Latin source but gives it to no
  card, and `tsc -b` rejects an unused constant. About Latin is the page that says "grades
  TK through 12", so it joins Students & Campus's sources instead of being dropped.
- **Deviation: the endowment is printed (user, 2026-12-15).** Mid-build, the user named
  ProPublica Nonprofit Explorer a reputable source for the schools' tax filings and asked
  for Latin's endowment ("add it now"). The Endowment cell went from NOT STATED to
  **$60,947,874** (June 30, 2025; Form 990 for tax year 2024, Schedule D, Part V, line 1g,
  filed 2026-05-05), cited to the filing. The Finances headline now ends on the endowment.
  The Financial report cell now says the school's *site* posts no annual report. Finances'
  NOT STATED cells drop from 2 to 1, so the chips read 3 / 3 / 0 / 1 / 0. The research
  record has the full Part V table and a Method entry.
- **Skill change (user, 2026-12-15):** "Schools live website is primary source and this will
  be secondary source." `/school-at-a-glance` gains Step 2b (reading a school's 990 on
  ProPublica), a hard-constraint line and an exception under *Deliberately cannot*. The same
  rule went into the README, the contract comment in `schoolGlance.ts` and CLAUDE.md.
  `SKILLS.md` and `.claude/docs/skills-guide.html` were updated, and the Skills Guide
  artifact was republished (version `1797317405-22c7`).
- **Coverage floor (Step 9):** Charlotte Latin went from 10/13 to 11/13 areas. The floor is
  unchanged: Davidson Day, 34/46 rows, 9/13 areas.
- **Plan Step 13 vs `/implement`:** the PR is opened after the user's review of the English,
  per `/implement` step 6, not at the end of Phase 1.
- **Review rewordings (pass 1, user-picked):** three cells changed from the draft in Step 5:
  - Grades served now reads "It grows most at TK, kindergarten, grade 6 and grade 9, and takes
    applications for every grade." The school "naturally expand[s]" at those grades.
  - The board entry now reads "The school lists every trustee by name." The page's 19 are
    the trustee list alone, without the officers or ex-officio members.
  - Thies Auditorium now reads "It has hosted big moments for Latin families since 1986." The
    record's quote does not name graduations, concerts or plays.

  Pass 2 dropped "latest" from the Endowment cell's "federal tax filing", since the date
  dates it. The step text above keeps the draft wording as the record of what was planned.
- **"Financial report" cell removed, both schools (user, 2026-12-15).** At the user's request
  the Finances card no longer carries a cell about whether a school posts an annual report:
  Latin's "Financial report" and Country Day's "Annual report" (its last Finances cell) were
  removed, and the skill (checklist row, NOT STATED examples), README, `SKILLS.md` and the
  Skills Guide say so (artifact version `1797317883-b97e`). Removing Country Day's cell
  orphaned its two overlay units (stamps `4f248f4c`, `54d49855`), and `check:live` failed in
  all nine locales. They were deleted from the nine overlays and nine work files, which is a
  deletion with no translation (143 → 141 units each). `check:runtime` and `check:live` pass.
  Both schools' Finances cards now have no NOT STATED cell, so neither shows the legend.
  Latin's chips read 3 / 3 / 0 / 0 / 0.
- **Linked cell titles (user, 2026-12-15).** "When you talk about a plan/vision/capital
  campaign and you have a live web link on the school's website to more information on it,
  turn the name we display into a clickable hyperlink." This applies to both schools and the
  skill. A grid cell now takes an optional `href`, as entries did (`GlanceFigureCell` /
  `GlanceGapCell` in `schoolGlance.ts`; `SchoolGlance.tsx` renders the title as
  `sg-entry-link`), and `href` was already a skipped translation field. Latin's "Vision2020
  campaign" cell and "Vision2020 ends" entry link to Capital Gifts: the Vision2020 tile
  there opens a pop-up with no URL of its own. Country Day has nothing new to link: both of
  its Bold Visionary Plan mentions were already links, and it prints no other named plan or
  campaign. Design first: the new variant page *School at a Glance Section - Charlotte Latin*
  was captured at `67e2423c`, and the links were drawn on it and published before the build.
  After the build, it and *School at a Glance Section* (Country Day, which also drops the
  "Annual report" cell, pass-3 #2) were re-captured at `06b92d16` and verified byte for
  byte, with the `compat.json` page entry. The skill, README, `SKILLS.md` and the Skills Guide
  (artifact version `1797318381-4b16`) state the rule. `audit:mobile` ran the full sweep,
  because the component changed, and passed. The date and money audits were skipped: the
  change wraps an existing title in a link, and its text still goes through
  `localizeMoneyText`.
- **Browser check (Step 11):** run in headless Chrome at 1280 light, 1280 dark and 390, all
  items passing. The DOM counts one more NOT STATED chip per card than there are gap cells,
  because each legend draws a sample chip.

### Phase 2 — 2026-12-15

- **The user approved the English** and asked for Phase 2 in a fresh window ("deploy when
  finished"). Phase 2 is not reviewed (`/implement` step 5b).
- **Splice (P2-1):** `i18n_splice_work.mjs --topic school-at-a-glance`, per locale: 141 kept,
  105 added (997 words), 0 dropped.
- **Translate (P2-2):** one translator per locale, each in its own scratch folder, wrote a
  stamp→translation map for the 77 prose units; the maps and the 28 kept units (27 name-only
  Heads of School and Board Chairs titles, and `TK–12`) were applied centrally by `of`. Forms
  fixed in the brief so the nine agree: the motto as `Honor Above All (<translation>)`, the
  team title as `Hawks (<word>)`, the core values translated. Bare "Latin" became "Charlotte
  Latin" wherever it could read as the language (all but te and ar).
- **Caught at apply:** te, fa and hi first wrote Grades served as "most new students join
  at…", the overclaim pass 1 removed from the English (R1). All three now say student numbers
  grow most at those grades.
- **Overlays (P2-3)** rebuilt for all nine. **NOTES.md (P2-4):** a dated *Charlotte Latin
  added* paragraph with the keeps and soft spots.
- **Design project (P2-5):** *Home* moved (Latin 12 areas, 595 source documents), so it was
  re-captured at `00cc6293`, published and verified byte for byte. Both Glance pages
  re-captured byte-identical to the project's copies, so they were not re-written. The
  project's `As Built - Index.md` had no row for the Latin page from Phase 1; it gained one
  and a refresh note. `design-sync.md`'s School at a Glance coverage table still listed one
  school and the two removed cards; it now lists the five cards, both schools.
- **Checks:** `npm run build` green (all chained gates, `check:live` and `check:runtime` across
  9 locales included); `check:digits` 945 units, 0 to review; `check_figures.py` and
  `check:sepdrift` clean ×9; `check:dates` 0; `i18n:leaks` only `128 acres` in es and fr, a
  KEEP. A script scan found each locale in its own script (bn's danda only).
  `check_work_integrity.mjs` is clean at HEAD but cannot compare across a splice (with
  `--base HEAD~1` it counts 141 → 246 strings as a violation in every locale); the script scan
  and a read of the four Latin-script locales stood in for it. Hand spot-check in es and hi.
- **Browser (headless Chrome, every card open):** es, hi, fa at 1280; fa and ar at 390. Five
  cards, 0 overflow, no English sentence, `2024–26` / `2021–22` in order in RTL.
  `audit:daterender` and `audit:mobile` (en, plus ar, fa, te) ran scoped with
  `--since 22a6a6f5`, the end of Phase 1: the branch's own scope is the full sweep because
  of Phase 1's component change, which Phase 1 already swept for mobile; Phase 2 changed
  only Latin's overlays. Both passed.
- **Found, not fixed (pre-existing, outside scope):** in fa and ar the period after "Jr."
  renders on the far side of the name ("Frank R. Thies, Jr.", "Edward J. Fox, Jr.", "Arch N.
  McIntosh, Jr.", and Country Day's shipped "Ronald E. Eliasek, Jr."). A bidi-neutral period
  at the edge of a Latin-script run takes the paragraph's RTL direction. The fix is render
  code (isolating Latin-script names), which this plan excludes; offered as a follow-up.

### Adversarial review 2026-12-15

Four passes (the cap, raised from three by the user on 2026-12-15, during this build). Pass 1 reviewed `f2603d0a`. Pass 2 reviewed `f2603d0a..7df3fc8f`: the
pass-1 fixes plus the user-directed Form 990 endowment and the skill change. Pass 3 reviewed
`7df3fc8f..67e2423c`: the pass-2 fixes plus the user-directed removal of the Financial report
cell. Pass 4 reviewed `67e2423c..2605e5d0`: the pass-3 fixes, the linked cell titles, the design
records and the four-pass rule itself.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 | 8 | 7 | 1 | 7 | 0 |
| 2 | 4 | 4 | 0 | 3 | 1 |
| 3 | 3 | 3 | 0 | 3 | 0 |
| 4 | 7 | 7 | 0 | 7 | 0 |

Pass 1:
- R3 (must-fix): History's Thies entry named "graduations, concerts and plays", which the
  record does not hold. Fixed: "big moments for Latin families".
- R1 (should-fix): Grades served overclaimed "Most new students join…". Fixed.
- R2 (should-fix): "all 19 trustees" read as the board's size. Fixed: "every trustee".
- R5 (should-fix): Implementation notes were missing. Fixed.
- R4 (minor): the Providence Road address was not in this area's record. Fixed: the address
  was added from the profile.
- R6 (minor): the schema generator and the README named only Country Day's dependents.
  Fixed.
- R7 (minor): Arts restates the enrollment and was not registered. Fixed: a review item was
  added.
- R8: rejected. Each school's cell title follows its own published wording, so unifying the
  titles would misstate one school.

Pass 2:
- R1 (should-fix): the schema doc lacked the Form 990 rule. Fixed.
- R2 (should-fix): the skill says a 990 fills revenue and spending, while Latin's Financial
  report cell stayed NOT STATED. Declined by the developer, and then moot: the user removed
  that cell.
- R3 (minor): "latest" in the 990 wording would go stale. Fixed.
- R4 (minor): the plan's step text and Decision were stale. Fixed in the notes.

Pass 3 (each fix then read by pass 4):
- R1 (should-fix): the skill's NOT STATED example said "an endowment", against its own 990
  rule. Fixed: "a re-enrollment rate".
- R2 (should-fix): the design page still drew Country Day's removed cell. Fixed:
  re-captured at `06b92d16`.
- R3 (minor): the `NOTES.md` ledger example named the removed cell in the present tense.
  Fixed.

Pass 4 also read the user-directed linked cell titles (`583f2c31`, `06b92d16`, `0dc1e563`) and
the four-pass rule (`2605e5d0`), and found both correct apart from the items below.

Pass 4 (fixed, not re-reviewed):
- R1 (should-fix): `SKILLS.md`'s `/implement` step table still said "capped at three". Fixed.
- R2 (should-fix): the pass-4 trigger (a change after pass 3) contradicted its skip rule
  ("nothing fixed"), and the short summaries left the trigger out. Fixed: pass 4 now skips
  only when nothing was fixed or changed after pass 3, and CLAUDE.md, `SKILLS.md`, both briefs
  and the plan and scan skills name the trigger.
- R3 (should-fix): this record still said three passes. Fixed here.
- R4 (minor): sub-step 10's "step 10 rescan" read as pointing at itself. Fixed.
- R5 (minor): the `i18n_fields.mjs` and `index.css` comments said only an entry title links.
  Fixed.
- R6 (minor): the index row still said "No new shape". Fixed.
- R7 (minor): the Skills Guide republish for the cap change was not recorded. Fixed: version
  `1797318941-ab93` (the pass-4 fixes did not change the guide).
