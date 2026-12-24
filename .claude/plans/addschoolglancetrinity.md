---
name: addschoolglancetrinity
title: Add Trinity Episcopal School to School at a Glance (four tiles, five cards), the area's second K–8 school and its last roster school, English first
status: implemented
phases: 2
created: 2026-12-23
branch: feat/addschoolglancetrinity
prs: [635]
---

# Add Trinity Episcopal School to School at a Glance

## Goal

Give Trinity Episcopal's page the School at a Glance section that twelve schools already have:
four stat tiles and all five cards. It is the area's thirteenth school, its second K–8 school,
and the last roster school without it. It works when the section renders on
`/school/trinity-episcopal/` between the Welcome Video and Latest News, every figure matches its
cited page, nothing contradicts Trinity's other cards, and all nine prose locales carry it.

## Context

- **The area is built, so a new school is data only.** The registry, types and overlay loader
  are in `src/data/schoolGlance.ts` (`SCHOOL_GLANCE_CARDS`, `GlanceIcon`, `GlanceWord`,
  `PROGRAMS`, `glanceCardIsWide`). There is one file per school in
  `src/data/schoolGlance/<slug>.ts`, and the rules are in `src/data/schoolGlance/README.md`.
  Placement, the contents lists, scroll boxes (more than six entries), the two-up layout and the
  NOT STATED legend are built in. With five cards the count is odd, so History spans the last row.
- **Mirror `src/data/schoolGlance/charlotte-prep.ts`**, the other K–8 school and the newest
  reviewed file: its header comment, `src()` helper, source constants, `TAX` source and `verify`
  style. Read `.claude/plans/addschoolglanceprep.md`, including its *Implementation notes*, for
  the step mechanics and traps: two-topic ingest reordering `schools.json`; `newContent.ts`
  widening the browser audits to a full sweep; the plain-language hook on long notes; translators
  writing a person as a function, never a gendered title.
- **K–8 needs no code change.** The section is found by topic in `src/pages/SchoolDetail.tsx`
  (`glanceTopic`), not by grade span. The area is off Compare (`COMPARE_DEFERRED_TOPICS`), so
  there are no Compare cells. `npm run coverage:floor` lists Trinity under "Excluded from the
  floor" at 9/13 areas today. It should read 10/13 after the build, and the printed bar must not
  move.
- **Research record** (2026-12-23, uncommitted):
  `source-material/school-at-a-glance/trinity-episcopal/Trinity Episcopal School - School at a Glance - Official Site Research.md`.
  Its Sources table keys every page (GLANCE, PROFILE, LEADERSHIP, STACULTY, MISSION, ALUMNI, FUND,
  TRUE_NORTH, WAYS, IMPACT, STATE, GIVING_DAY, NINE_ELEVEN, MAGAZINE, VOICE_SP25, VOICE_F26,
  HONOR, TAX) with its URL. The record also holds every quote, *User decisions*, *Stated two
  ways*, *Not found*, *LEADs* and a same-day re-verification. **Every printed figure must trace to
  it.** The keys below refer to its Sources table.
- **How to read the sources.** tescharlotte.org is Finalsite and rate-limits: read it in Claude
  in Chrome, a few seconds between pages. GLANCE's counters need `textContent`. The site search
  is `/search-results?q=`, and it does not index news posts. The extension cuts each returned
  string at 1,000 characters (use `get_page_text` for long pages). It also blocks results that
  hold `?`, `=` or `&`. The two PDFs are linked from live pages:
  - PROFILE, from GLANCE's "School Profile" button, which redirects to the `resources.finalsite.net` file.
  - IMPACT, a Google Drive file linked from `/about-us/news`. It downloads with
    `curl -sL "https://drive.google.com/uc?export=download&id=117dozl5K3V5Sn8rPanAG_RjK0cYUA8_5"`.

  *The Voice* Fall 2026 is a heyzine flipbook embedded on ALUMNI; its PDF is on the heyzine CDN
  (URL in the record). A ProPublica schedule redirects to `pp-990-rendered.s3.us-east-1.amazonaws.com`;
  read it there.
- **Form 990** (TAX): Trinity Episcopal School, EIN 56-2059568. Tax year 2024 (July 1, 2024 – June
  30, 2025), ObjectId 202610559349300231, submitted 2026-02-24. Net assets are $43,584,727
  (Part I line 22). The Schedule D Part V endowment is $22,047,100. The site's newer "more than
  $25 million" (STATE, Feb 2026) is what prints.
- **Trinity's other cards already print five of these facts** (checked 2026-12-23). The data
  files must agree, and Step 7 registers each pair in `scripts/data_dependents.json`:
  - **High School Placement** (`src/data/highSchoolPlacementPrograms/trinity-episcopal.ts`):
    "Classes of 2004–2026", "graduates since 2004". The 1,060 appears in its comments.
  - **Student Clubs** (`src/data/clubsPrograms/trinity-episcopal.ts` ~line 242): the Honor Code,
    "Written by students, adopted 2003".
  - **Faith & Spiritual Life** (`src/data/faithLife/trinity-episcopal.ts` ~line 235): the mission,
    quoted whole, in the live page's wording, which matches MISSION exactly. Also "The Rev.
    Lindsey Peery", "Head Chaplain" (~line 431).
  - **Financial Aid & Tuition** (`TRINITY_EPISCOPAL` in `src/data/financialAidReports.ts`
    ~line 3020). Its stat tiles are `419` "students enrolled" and `$11.09M` "operating budget,
    2026-27". Its framing names the **Mayor Vi Lyles Endowed Scholarship** (~line 3058).
  - **Admissions** names "Fé Patriciu", "Chief Enrollment Officer", which is the same title.
- **No `data_dependents.json` entry covers High School Placement.** The `school-at-a-glance`
  entry's `review` list has lines for `faithLife` and `financialAidReports`, but none for
  `highSchoolPlacementPrograms` or `clubsPrograms`. Step 7 adds them.
- **Translation of values.** In `scripts/i18n_fields.mjs`, `WORDED_VALUES` (~line 1111) promotes a
  Glance cell value only when it has two letters in a row. So `22:2 and 24:2`, `More than $25
  million` and `More than 2,300` are promoted and translated. `K–8`, `419`, `20:1`, `1,060`,
  `2000`, `25`, `200,000+` and the money figures are not. Tile values are bare figures.

## Decisions

- **GO** (`/school-at-a-glance`, 2026-12-23). Tiles are 4/4, and all 5 cards hold published content.
  The bar was 3 cards: 60% of Hickory Grove's four, rounded up.
- **User decision 1 (2026-12-23): the Spring 2025 *Voice* article counts as a school source**
  ("Use it, cite the post"). The 1997 History entry and Ted Rast, founding board chairman, print.
  They are cited to MAGAZINE, the school's news post that links the article, with VOICE_SP25
  beside it. The PDF sits on the award organizer's server, so a `verify` note says that.
- **User decision 2 (2026-12-23): the ratio tile is the Middle School's `20:1`**, labeled "Middle
  School students per teacher", with note "Lower School: 22:2 and 24:2". The site prints no
  school-wide ratio.
- **Tiles: `419` · `20:1` · `1,060` · `2000`.** No re-enrollment rate is published, so the
  year founded fills its slot. Each tile is backed by a cited cell: enrollment, the Middle School
  ratio and alumni in Students & Campus, and `2000` in History's 2000 entry.
- **No class size is derived from the ratios.** `22:2` and `24:2` look like two teachers in a
  class of 22 or 24, but no page says so. Average class size is NOT STATED, and a `verify` note
  says why.
- **Colors: `{ brand: '#002d56', gold: '#006f51' }`.** They are the school's own primary and its
  stylesheet's labeled secondary (`source-material/branding/trinity-episcopal/`). The badge's
  graded `#004a8e` (`src/data/brands.ts`) is not used: Glance schools use their raw color, as
  Prep and Latin do. The green is for rules and badges only; Step 8 checks its contrast in both
  themes.
- **The budget prints as the profile writes it, `$11.09 million`.** Financial Aid's tile shows the
  same figure as `$11.09M`, its tile convention. It is one figure in two formats, not a conflict.
  Both are registered as dependents. Neither is changed.
- **True North prints the exact pledged figure, `$5,097,806`** (IMPACT). Its text gives the
  campaign page's "$5.1 million" beside it, so a parent can match either page.
- **`More than $25 million` and `More than 2,300` are values.** They are the school's own wording
  ("more than $25 million", "more than 2,300 hours"), capitalized as a cell value. They are never
  rounded or turned into `$25M+`.
- **No count is made from a list.** The board page lists 19 trustees but states no count, so the
  Board entry names the officers only. The staff directory is not a faculty count. The faculty
  figures are PROFILE's 59 / 28 / 7.
- **No start year for the Head of School, and no earlier heads beyond the founder.** Only the Form
  990 gives "From 7/1/22" (Sherrill) and "thru 6/30/22" (Tom Franz), and the 990 is evidence for
  finances only. Both are LEADs. The founder, Father "Smokey" Oats, comes from NINE_ELEVEN.
- **SAIS is `accredited`; NAIS, NCAIS and NAES are `member`.** PROFILE lists SAIS as the
  accreditor. VOICE_F26's masthead calls the other three memberships. STATE's "self-study through
  the National Association of Episcopal Schools as part of Trinity’s accreditation" goes in a
  `verify` note.
- **The Class of 2026 "lifers" cell prints 30**, from the commencement article and VOICE_F26. The
  news board's summary line says 31, which goes in a `verify` note. No student is named.
- **Reuse existing labels** so `DATA-SCHEMA.md` lines up across schools: "Students enrolled",
  "Students in each division", "Grades served", "Average class size", "Campus", "Re-enrollment
  rate", "Alumni", "Advanced degrees", "How long teachers stay", "Endowment", "Net assets",
  "Parent participation" → here **"Family participation"** (the school's own term), "Board of
  Trustees", "Head of School".
- **Left out** (record, *Not printed* and *Kept out*):
  - comparisons: "The only independent K-8 school in uptown Charlotte"; the two "Charlotte's Best
    Private School Awards";
  - other areas' figures: $2.1 million / $2,139,114 in financial support and 31%; 10
    service-learning partners; 16 enrichment courses;
  - the 990's liabilities (no-debt rule, user 2026-12-16), revenue and expenses (recorded only);
  - interim Trinity Fund figures ($525,000 / 90%, $531,000);
  - the race and ethnicity table goes in as a note, but the gender split (48% / 52%) does not:
    the school is coed, and the rule prints the split only for a single-sex school;
  - every student's and donor's name, and staff emails and phones.
- **No new card, cell kind, icon or tile shape**, so there is no design step before the build.
  Phase 2 re-captures *Home*.
- **Plan name `addschoolglancetrinity`**, as the `/school-at-a-glance` handoff suggested.

## Approvals needed

None.
- The area's design and its standing approval for each school's data points date from 2026-12-14.
- No new shape needs a drawing.
- The user's two decisions of 2026-12-23 are recorded above.

## Source material

- The research record above is new and **uncommitted**. Step 3 commits and ingests it.

## Out of scope

- Compare rows, and any component, CSS or chrome-key change.
- Trinity's other cards, except the dependents registry (Step 7).
- A Financial Aid & Tuition refresh from the newer Form 990.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancetrinity`.

2. **Re-read the live pages (the `/implement` freshness rule).**
   - In Claude in Chrome, re-open GLANCE (`textContent`), LEADERSHIP, STACULTY (the Head of
     School's line only), MISSION, ALUMNI, FUND, TRUE_NORTH, WAYS, STATE, GIVING_DAY, NINE_ELEVEN
     and MAGAZINE (its "click here" link).
   - Re-download PROFILE and compare its MD5 with the record's
     (`b7cf633a2dcddad91ad9bde51c783d6b`). Re-download IMPACT and check its summary figures.
   - Re-open TAX's Part I and Schedule D.
   - If a figure moved, tell the user the old value, the new one and the URL before writing it.
     If GLANCE no longer shows 419 or 20:1, stop and ask.
   - Add `### Re-verification <date> (plan addschoolglancetrinity, implement)` under the record's
     `## Method`, listing every page re-read.

3. **Commit and ingest the record.**
   - Run `git status --short` and stage the record by its explicit path.
   - Run the `ingest-source-material` skill for topic `school-at-a-glance`, school
     `trinity-episcopal`. It writes `src/content/school-at-a-glance/trinity-episcopal.json` and
     the docs notes under `.claude/docs/school-at-a-glance/`. It also updates
     `src/data/schools.json` and `.claude/docs/INDEX.md`.
   - Restore any other school's note that changed only its rebuild date. If the ingest reorders
     `schools.json`, put it back in HEAD's order, keeping only Trinity's new entry.
   - Run `npm run check:metrics`: no new unmatched subtopic.
   - Read the generated note for any student's or donor's name (the record withholds them).
     Never repeat one to report it.

4. **Write `src/data/schoolGlance/trinity-episcopal.ts`**, exporting
   `trinityEpiscopal: SchoolGlanceProgram`, shaped like `charlotte-prep.ts`.
   - **Header comment** covers:
     - what was read and how (Chrome on 2026-12-23; GLANCE with `textContent`; the PDFs linked
       from live pages; the 990 on ProPublica);
     - the record's path;
     - **both user decisions**;
     - what is left out (*Decisions*), including the liabilities;
     - the five facts other areas also print (*Context*);
     - that this is the area's second K–8 school and its last roster school;
     - where the colors come from.
   - **Source constants.** Use `const BASE = 'https://www.tescharlotte.org'` and
     `src(label, path)`, giving `tescharlotte.org — <label>`.
     - GLANCE `/about-us/trinity-at-a-glance` "Trinity At a Glance"
     - LEADERSHIP `/about-us/school-leadership` "School Leadership"
     - STACULTY `/about-us/staculty` "Staculty (faculty and staff directory)"
     - MISSION `/about-us/our-mission-core-values` "Our Mission & Core Values"
     - ALUMNI `/community/alumni` "Alumni"
     - FUND `/give/trinity-fund` "Trinity Fund"
     - TRUE_NORTH `/give/true-north` "True North"
     - WAYS `/give/ways-to-give` "Ways to Give (endowed funds)"
     - HONOR `/about-us/the-honor-code` "The Honor Code"
     - The four news posts use the full `…/about-us/news/news-landing-page/~board/news/post/<slug>`
       paths in the record, labeled with their titles and dates:
       - STATE: "“Building the Next Chapter”: Highlights from State of the School, Feb 11, 2026"
       - GIVING_DAY: "First-Ever Giving Day a Success, Exceeds True North Goal, May 5, 2026"
       - NINE_ELEVEN: "25 Years After 9/11, Trinity's Hands Still Touch Ground Zero, Sep 10, 2026"
       - MAGAZINE: "Trinity Magazine Wins International Award, Feb 12, 2026"
     - Full-URL `Source` objects:
       - PROFILE: the `resources.finalsite.net` URL, "tescharlotte.org — 2026-2027 School Profile (PDF)".
       - IMPACT: the Drive URL, "tescharlotte.org — Impact Report for 25-26 Trinity Fund and True North Campaign (PDF)".
       - VOICE_F26: the heyzine URL, "The Voice, Fall 2026 (the school's magazine, on its Alumni page)".
       - VOICE_SP25: the squarespace URL, "The Voice, Spring 2025: “Langston Hughes Slept Here” (linked from the school's news)".
       - TAX: `https://projects.propublica.org/nonprofits/organizations/562059568/202610559349300231/full`,
         "Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)".
     - Rendered source labels carry a year at most, never a month (the `trinitysite` lesson:
       `audit:daterender` flags a rendered "Month YYYY"). A label that renders must therefore
       drop the month, for example "…, 2026". Check how `sources` render, and trim the labels above
       if they do.
   - **`colors: { brand: '#002d56', gold: '#006f51' }`**.
   - **`stats`**: exactly four, in this order.
     - `{ value: '419', label: 'students enrolled', note: 'kindergarten through grade 8, 2026–27' }`
     - `{ value: '20:1', label: 'Middle School students per teacher', note: 'Lower School: 22:2 and 24:2' }`
     - `{ value: '1,060', label: 'alumni', note: 'graduates since the first class in 2004' }`
     - `{ value: '2000', label: 'year founded', note: 'in First Ward, uptown Charlotte' }`
   - **`size`** (Students & Campus). Headline: "Trinity enrolls 419 students in kindergarten
     through grade 8, on one campus in uptown Charlotte. Its Middle School has 20 students per
     teacher." Cells, in this order:
     1. `users` Students enrolled · `419` · "Kindergarten through grade 8 in 2026–27, from the school’s At a Glance page and profile."
     2. `users` Students in each division · NOT STATED · "The school does not publish enrollment for the Lower and Middle Schools."
     3. `users` Grades served · `K–8` · "The Lower School runs from kindergarten through grade 5, and the Middle School grades 6–8." (PROFILE's ratio bands and tuition bands K-5 / 6-8.)
     4. `chart` Lower School students per teacher · `22:2 and 24:2` · "For kindergarten through grade 2, and grades 3–5, from the At a Glance page."
     5. `chart` Middle School students per teacher · `20:1` · "Grades 6–8, from the At a Glance page. It is not the same as class size."
     6. `monitor` Average class size · NOT STATED · "The school does not give a class size."
     7. `pin` ZIP codes represented · `25` · "Where families live, from the At a Glance page."
     8. `pin` Campus · NOT STATED · "One campus at 750 E. 9th Street, in First Ward. The school does not give its size."
     9. `pin` Walks to ImaginOn · `200,000+` · "Steps walked to and from ImaginOn, the nearby library, each year." **Check the "library" gloss** against a school page in Step 2 (ImaginOn is a public library and children's theater). If no school page says what it is, drop the gloss: "Steps the school counts walking to and from ImaginOn each year."
     10. `refresh` Re-enrollment rate · NOT STATED · "The school said in February 2026 that attrition “has been cut nearly in half over the past 3 years,” but gives no rate."
     11. `users` Alumni · `1,060` · "Graduates of the Classes of 2004–2026, from the school’s profile."
     12. `refresh` Class of 2026 “lifers” · `30` · "Graduates the school calls “lifers”, from its Fall 2026 magazine."

     **Note** after the grid: `strong` "Race, as the school reports it." `text` "White 65%, Black or African American 18%, Two or More Races 8%, Latino or Hispanic 6%, Asian 1%, not reported 2%. From the 2026–27 profile." Keep every percent char-for-char from the record.
     Sources: GLANCE, PROFILE, ALUMNI, STATE, VOICE_F26.
     `verify`:
     - ALUMNI's "nearly 1,100" vs 1,060;
     - lifers 30 vs the news summary's 31;
     - the ratios are not read as class size;
     - campus size not found (pages checked);
     - the gender split left out (coed);
     - "The only independent K-8 school in uptown Charlotte" and the two awards left out as
       comparisons.
   - **`faculty`** (The Faculty). Headline: "Trinity has 59 faculty, 28 administrative staff and 7
     Extended Day and support staff. It does not say how many hold advanced degrees." Cells:
     1. `users` Faculty · `59` · "Teachers in 2026–27, from the school’s profile."
     2. `users` Administrative staff · `28` · "From the same profile."
     3. `users` Extended Day & support staff · `7` · "From the same profile."
     4. `cap` Advanced degrees · NOT STATED · "The school does not say how many teachers hold an advanced degree."
     5. `cap` Staff pursuing advanced degrees · `7` · "Paid for by the Trinity Fund in 2025–26, from the school’s Impact Report."
     6. `clock` How long teachers stay · NOT STATED · "The school does not give average tenure or years of experience."
     7. `clock` Professional development · `More than 2,300` · "Hours for faculty and staff in 2025–26, paid for by the Trinity Fund."

     Cells 4 and 5 sit side by side, as do 6 and 7. **Note:** `strong` "Staculty." `text`
     "The school’s own word for its faculty and staff together." Sources: PROFILE, IMPACT,
     STACULTY. `verify`: no count was made from the directory; the 990's employee count is
     evidence for finances only.
   - **`governance`** (Accreditation & Leadership). Headline: "SAIS accredits Trinity. Imana
     Sherrill is Head of School, and Sommers Errington chairs the Board of Trustees." One group, entries:
     1. `accredited` Southern Association of Independent Schools (SAIS) · "Named as the school’s accreditor in its profile and its magazine."
     2. `member` Associations · "NAIS, NCAIS and the National Association of Episcopal Schools."
     3. `head` Imana Sherrill, Head of School · href LEADERSHIP · "She is also the Interim Head of Lower School in 2026–27."
     4. `leader` Tracy Onze, Head of Middle School
     5. `leader` Senior Leadership Team · "Adam Coleman, Chief Financial Officer · Stephanie Griffin, Assistant Head of School for Academics · Ayeola Elias, Assistant Head of School for Belonging and Community Engagement · The Rev. Lindsey Peery, Head Chaplain · Fé Patriciu, Chief Enrollment Officer · Dallas Schwerin, Director of Facilities · Monica Johnson, Chief of Staff to the Head of School." (2026-27 titles exactly as LEADERSHIP prints them.)
     6. `board` Board of Trustees · href LEADERSHIP · "Sommers Errington is Chair, Eugene Brown Past Chair, John Laughlin Treasurer and Sharai Lavoie Secretary. David Keesler and Angus Mcbryde are Senior Trustees."
     7. `mission` The school’s mission · the four mission sentences, quoted whole in curly quotes, **byte-identical to `faithLife/trinity-episcopal.ts`'s `mission`** (which matches MISSION today).
     8. `mission` Three core values · href MISSION · "Creating scholars, nurturing spirituality and embracing diversity."

     Sources: PROFILE, VOICE_F26, LEADERSHIP, STACULTY, MISSION. `verify`:
     - the NAES self-study line from STATE, and that VOICE_F26 calls NAES a membership;
     - titles that moved since Feb 2026 (record, *Stated two ways* §8);
     - the board lists 19 trustees and three ex officio members, but states no count, so none is
       printed;
     - earlier heads appear only in the 990 (LEAD);
     - the mission matches Faith & Spiritual Life (dependent).
     If the plain-language hook flags entry 5's length, split it into two `leader` entries
     (finance and operations; academics, belonging, faith and enrollment). Never shorten a title.
   - **`finances`** (The School’s Finances). Headline: "Trinity’s endowment is more than $25
     million. Its 2026–27 operating budget is $11.09 million, and its fourth capital campaign,
     True North, drew $5,097,806 in pledges." Cells, in this order:
     1. `bank` Endowment · `More than $25 million` · "An endowment is money the school invests and draws on each year. Reported to families in February 2026."
     2. `bank` Net assets · `$43,584,727` · "What the school owns minus what it owes, on June 30, 2025, from its federal tax filing (Form 990)."
     3. `bars` Operating budget, 2026–27 · `$11.09 million` · "From the school’s profile."
     4. `bars` Tuition’s share of cost · `70%` · "The school says tuition covers only 70% of the cost of a Trinity education."
     5. `heart` Trinity Fund, 2025–26 · href FUND · `$584,262` · "Raised by the school’s yearly fund, which bridges the gap between tuition and costs."
     6. `bars` Share of the operating budget · `5%` · "The part of the 2025–26 budget the Trinity Fund covered."
     7. `users` Family participation · `92%` · "Families who gave to the Trinity Fund in 2025–26."
     8. `users` Donors · `508` · "Donors to the Trinity Fund in 2025–26, from the Impact Report."
     9. `heart` True North · href TRUE_NORTH · `$5,097,806` · "Pledged to the school’s fourth capital campaign, completed in May 2026. The school’s page rounds it to $5.1 million."
     10. `users` True North family participation · `41%` · "Families who gave or pledged to the campaign."
     11. `users` True North donors · `263` · "From the Impact Report."

     **Note:** `strong` "Named endowed funds." `text` "The Trinity Endowment, the Faculty and
     Staff Compensation and Benefits Endowment, the Mayor Vi Lyles Endowed Scholarship and the
     Tom Franz Outstanding Teaching and Service Endowment, from the school’s Ways to Give page."
     Sources: STATE, TAX, PROFILE, FUND, IMPACT, TRUE_NORTH, GIVING_DAY, WAYS. `verify`:
     - the 990 TY 2024 details (ObjectId, submitted 2026-02-24, EIN 56-2059568, read 2026-12-23);
       Schedule D's $22,047,100 at June 30, 2025 (12.683% board-designated, 87.317% permanent), an
       earlier date than STATE's, so never compared on the page;
     - Part I line 21 total liabilities left out on purpose (no-debt rule, user 2026-12-16);
     - 990 revenue $16,157,612 and expenses $13,656,485 recorded, not printed: a different
       measure from the operating budget;
     - interim Trinity Fund figures superseded by the year-end report; the Impact Report's
       "26-27 Trinity Fund" line is a slip;
     - the $2.1 million in financial support left to Financial Aid & Tuition;
     - FUND's "100% family participation in the 26-27 Trinity Fund" is a goal with no dollar
       figure, so it is not printed;
     - the budget is the same figure as Financial Aid's `$11.09M` tile (dependent).
   - **`history`** (History). Headline: "Trinity opened in 2000 in Charlotte’s First Ward, after
     founding families sought the site in 1997. Its first eighth-grade class graduated in 2004."
     One group, seven entries:
     1. `1997` · Founding families seek a site · href MAGAZINE · "Families hoping to open an Episcopal school ask the city to buy the land at 9th and McDowell Streets. Ted Rast is the founding chair of the Board of Trustees."
     2. `2000` · Trinity Episcopal School opens · "Its founding head of school is Father “Smokey” Oats." (Backs the `2000` tile; cite PROFILE and GLANCE in `sources`.)
     3. `2001` · Learning cottages and a banner of hope · href NINE_ELEVEN · "In its second year, the school still works out of “learning cottages.” After 9/11, students and families paint banners for St. Paul’s Chapel near Ground Zero, where one still hangs."
     4. `2003` · The Honor Code · href HONOR · "Written by Middle School students and adopted that year." (Same year as Student Clubs.)
     5. `2004` · The first eighth-grade class graduates · "In June 2004, from the school’s profile."
     6. `2025` · True North goes public · href TRUE_NORTH · "In September, on the 25th anniversary of the school’s ribbon-cutting."
     7. `2026` · The first Giving Day · href GIVING_DAY · "On May 1, it carries True North past its $5 million goal."

     Sources: MAGAZINE, VOICE_SP25, PROFILE, GLANCE, NINE_ELEVEN, HONOR, TRUE_NORTH, GIVING_DAY, VOICE_F26.
     `verify`:
     - user decision 1 (VOICE_SP25 is the school's own article; its file sits on the award
       organizer's server; cited through MAGAZINE);
     - no live page dates the main school building, or names a head between Oats and Sherrill;
     - the 990's head-of-school lines are LEADs;
     - the 2003 and 2004 entries match Student Clubs and High School Placement (dependents).
   - **Check after writing:** no `lead`; ≤4 tiles; each tile figure appears char-for-char in its
     backing cell; no student or donor name; no debt word (`liabilit`, `debt`, `loan`, `bond`)
     outside `verify`; American spelling.

5. **Register the school.**
   - `src/data/schoolGlance.ts`: import `trinityEpiscopal` from
     `./schoolGlance/trinity-episcopal.ts`. Add `'trinity-episcopal': trinityEpiscopal` to
     `PROGRAMS` (alphabetical, last, after `'providence-day'`). Name the school and plan in the
     comment above `PROGRAMS`, noting it is the second K–8 school and that every roster school now
     holds the area.
   - `src/data/schoolGlance/README.md`:
     - In the intro, add "…, and Trinity Episcopal School on <date> (plan
       `addschoolglancetrinity`), the second K–8 school and the last roster school, with no new
       shape".
     - In *Rules*, add a Trinity sentence. It names the five restated facts (1,060 and 2004 with
       High School Placement; 2003 with Student Clubs; the mission and Head Chaplain with Faith &
       Spiritual Life; 419, the $11.09 million budget and the Mayor Vi Lyles Endowed Scholarship
       with Financial Aid & Tuition). It says the endowment is the site's own "more than $25
       million" over the 990's earlier Schedule D figure. It also says the 1997 entry comes from
       the school's own magazine article (user, 2026-12-23).
   - `src/data/newContent.ts`: add after Charlotte Prep's line (~line 78):
     `{ kind: 'area', school: 'trinity-episcopal', area: 'school-at-a-glance', addedOn: '<UTC merge date>' }, // plan addschoolglancetrinity`.
     Set the real UTC merge day before merging.

6. **Schema.**
   - `scripts/gen_data_schema.mjs`: after Charlotte Prep's sentence (~line 1112), add one
     sentence for Trinity that mirrors the README *Rules* sentence (short form). Then run `npm run
     schema` and `npm run check:schema`.
   - `.claude/docs/DATA-SCHEMA.md` must show Trinity in §1's area grid, and §7's K–8 notes must
     still read right. It must also list every data point first carried here: Lower School and
     Middle School students per teacher, ZIP codes represented, Walks to ImaginOn, Class of 2026
     “lifers”, Administrative staff, Extended Day & support staff, Staff pursuing advanced degrees,
     Professional development, Senior Leadership Team, Three core values, Operating budget,
     Tuition’s share of cost, Trinity Fund, Share of the operating budget, Family participation,
     Donors, True North and its two cells, and the History entries. If one is missing, fix the
     generator, never the doc.
   - Run `npm run coverage:floor` before and after. Trinity moves 9/13 → 10/13 and stays under
     "Excluded from the floor". The bar must not move.

7. **Dependents.** `scripts/data_dependents.json` must still parse after every edit.
   - In the `school-at-a-glance` entry's `review` list:
     - append a Trinity clause to the `faithLife` line ("for Trinity Episcopal: the mission quote
       and the Head Chaplain's title"; plan addschoolglancetrinity);
     - append a Trinity clause to the `financialAidReports` line ("for Trinity Episcopal: the 419
       enrollment, the $11.09M operating budget and the Mayor Vi Lyles Endowed Scholarship");
     - add a line for `src/data/highSchoolPlacementPrograms/<slug>.ts` ("the graduate count and
       the first class's year (for Trinity Episcopal: 1,060 graduates of the Classes of 2004–2026;
       the first eighth-grade class, June 2004)");
     - add a line for `src/data/clubsPrograms/<slug>.ts` ("the Honor Code's year (for Trinity
       Episcopal: adopted 2003)").
   - Reverse entries:
     - add a Trinity clause to the `schoolGlance` review line in `faith-spiritual-life` and in
       `financial-aid-tuition`;
     - add a `schoolGlance` review line to `honor-societies` (its triggers already cover
       `src/data/clubsPrograms/**`): "History's Honor Code entry (for Trinity Episcopal: 2003)";
     - add a new entry `high-school-placement` (triggers `src/data/highSchoolPlacementPrograms/**`,
       `source-material/high-school-placement/**`) with one `schoolGlance` review line and the
       command `npm run check:consistency -- --report`.
   - Re-grep Trinity's other cards (`src/data/*/trinity-episcopal.ts`, the `TRINITY_EPISCOPAL`
     block, `src/data/courseOfferings.ts`, `src/data/summer/trinity-episcopal.ts`) for the
     figures this plan prints: `419`, `20:1`, `22:2`, `1,060`, `2000`, `25 ZIP`, `ImaginOn`, `59`,
     `11.09`, `70%`, `584,262`, `5,097,806`, `5.1 million`, `25 million`, `43,584,727`, `True
     North`, `Trinity Fund`, `Oats`, `Rast`, `Sherrill`, `Onze`, `Errington`, `SAIS`. Register any
     other rendered restatement. Check that no other card contradicts one (say, a "does not
     publish its endowment" line).
   - Run `npm run dependents` to confirm the hook prints the new lines.

8. **Checks and browser.**
   - Run `npx tsc -b`, `npm run build`, `npm run check:plain` (0 flagged in the new file),
     `npm run check:spelling`, `npm run check:consistency` and then `-- --report`,
     `npm run check:newcontent` and `npm run check:cardlink`.
   - **Name check** on the data file, the ingested JSON, the docs notes, the record, the schema
     doc and the plan: no student and no donor is named. Search by shape (class-year marks such
     as `'25`, `TES '`, `Class of 2026` followed by a name, possessives in titles), never by a
     list of names. Never repeat a name to report it.
   - **Installed Chrome, headless** (never wait on `networkidle`), from
     `npm run build && npx vite preview`. Open every card, at 1280 light, 1280 dark and 390.
     Check:
     - section order on the K–8 page: Welcome Video → School at a Glance → Latest News;
     - both tables of contents list the area in the top group with its NEW flag;
     - tiles `419`, `20:1`, `1,060`, `2000`, with their small print;
     - five cards, two-up when closed, with History wide;
     - NOT STATED chips 4 / 2 / 0 / 0 / 0, with the legend on the first two cards only;
     - Accreditation & Leadership under "8 entries" and History under "7 entries", in scroll
       boxes;
     - every `href` opens the right page (MAGAZINE, not the squarespace file, on 1997);
     - the green `#006f51` rules and badges legible in both themes (if a badge fails contrast,
       tell the user before changing the color);
     - `$5,097,806`, `$43,584,727` and `More than $25 million` render as written in English;
     - no `verify` text, and no "liabilit", "debt" or "loan" on the page;
     - 0 horizontal overflow;
     - `#school-at-a-glance/history` lands and opens.
   - `npm run audit:mobile` at default scope, logged to a file (never piped through `tail`). It
     may widen to a full sweep by itself because `newContent.ts` has no scope rule.

9. **Commit** explicit paths only, after `git status --short`.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

If that review finds a bug, check whether `DATA-SCHEMA.md` needs a rule for it, and say so
either way.

### Phase 2 — Every other locale

Only after the user confirms the English.
- Overlay prose only, topic `school-at-a-glance` (Trinity's new units), for every locale in
  `PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar.
- No chrome key changes.
- Mechanism: `.claude/docs/prose-translation-architecture.md`.

1. **Splice, never re-extract:**
   `node scripts/i18n_splice_work.mjs --lang <code> --topic school-at-a-glance`. Expect 0 dropped,
   and only Trinity's units added.
2. **Translate** per the *School at a Glance* section of `src/data/overlays/NOTES.md` (~line 3766
   onward, with each later school's paragraph).
   - Copy figures char-for-char: `419`, `20:1`, `22:2`, `24:2`, `1,060`, `2000`, `25`,
     `200,000+`, `30`, `59`, `28`, `7`, `2,300`, `$25 million`, `$43,584,727`, `$11.09 million`,
     `70%`, `$584,262`, `5%`, `92%`, `508`, `$5,097,806`, `$5.1 million`, `$5 million`, `41%`,
     `263`, `65%`, `18%`, `8%`, `6%`, `1%`, `2%`, and the years `1997`, `2000`, `2001`, `2003`,
     `2004`, `2025`, `2026`, `2004–2026`, `2025–26`, `2026–27`. Also `9th`, `June 30, 2025`,
     `May 1` and `September` (dates translate; their digits do not: `check:dates`).
   - `K–8` stays as is. `22:2 and 24:2` translates only its "and". `More than $25 million` and
     `More than 2,300` translate their words, with the figure unchanged.
   - Keep in English: Trinity, Trinity Episcopal School, True North, Trinity Fund, Giving Day,
     ImaginOn, First Ward, St. Paul’s Chapel, SAIS, NAIS, NCAIS, National Association of Episcopal
     Schools, Southern Association of Independent Schools, every endowed fund's name, every
     person's name and title-as-name, "Father “Smokey” Oats", and "HOPE" if quoted.
   - "staculty" stays as the school's coined word, glossed once in each locale.
   - Quoted school words ("learning cottages", "lifers", the attrition line, the mission)
     translate, kept in curly quotes. The mission must follow Faith & Spiritual Life's existing
     translation of the same sentences in that locale: copy it from
     `src/data/overlays/faith-spiritual-life.<lang>.json`, so the two areas agree.
   - Write each person as a function, never a gendered title inferred from a first name.
   - Area names use that locale's `topics.<slug>`. Never add a bidi mark to data.
   - Parallel translators each get their own scratch folder.
3. **Build:** `node scripts/i18n_build_overlay.mjs --topic school-at-a-glance --lang <code>`.
4. **NOTES.md:** add a dated *Trinity Episcopal added* paragraph under School at a Glance. Give
   the unit count, the keeps, the mission copied from Faith & Spiritual Life, and any catch.
5. **Design project** (slug `61c27c59-5840-4642-8db0-3a225d662262`).
   - Run `list_files` first. If it fails, stop and ask the user to reconnect the Claude artifacts
     connector.
   - Re-capture *Home* (area counts move) with `design:capture` → `publish_files` →
     `design:verify`, per `.claude/docs/design-sync.md`.
   - *School at a Glance Section* is captured from Country Day and *School Page (K-8)* from
     Charlotte Prep, so neither changes. Check whether any page is captured from Trinity's own
     page with its area list (the High School Placement page uses only its Where They Land card).
     Re-capture one only if its captured content changes.
   - Update `design-sync.md`'s School at a Glance coverage to all thirteen schools, and the
     table's *Held by* counts.
6. **Commit, push, open the PR, and flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| The Glance research record; `src/content/school-at-a-glance/trinity-episcopal.json`; `src/data/schools.json`; `.claude/docs/school-at-a-glance/**`; `.claude/docs/INDEX.md` | new, then ingested |
| `src/data/schoolGlance/trinity-episcopal.ts` | new |
| `src/data/schoolGlance.ts`, `src/data/schoolGlance/README.md`, `src/data/newContent.ts` | registration |
| `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | Trinity sentence, regenerated schema |
| `scripts/data_dependents.json` | Trinity clauses, two new review lines, a new `high-school-placement` entry |
| `src/data/overlays/school-at-a-glance.<lang>.json` and their work files, `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |

## Verification

### Phase 1 — English

- [ ] Step 2's pages re-read and recorded; GLANCE still shows 419 and 20:1 (or the user was asked)
- [ ] `npx tsc -b` and `npm run build` pass (every chained gate)
- [ ] `check:metrics` (no new finding), `check:plain`, `check:spelling`, `check:consistency`, `check:newcontent`, `check:cardlink` clean
- [ ] `DATA-SCHEMA.md` lists the school and every new data point; `coverage:floor` before and after recorded (Trinity 10/13, bar unchanged)
- [ ] `scripts/data_dependents.json` parses; `npm run dependents` prints the new Trinity lines
- [ ] Name check clean (no student or donor); no debt word outside `verify`
- [ ] Browser check, every item in Step 8, on the K–8 page
- [ ] `audit:mobile` passes

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `python3 scripts/check_figures.py --topic school-at-a-glance`; `npm run check:sepdrift -- --lang <code>` for all nine; `npm run check:digits` reviewed
- [ ] `npm run i18n:leaks -- --lang <code>`: only documented keeps
- [ ] `node scripts/check_work_integrity.mjs` clean apart from splice growth; hand spot-check in es and hi
- [ ] The mission reads the same in Glance and Faith & Spiritual Life in every locale
- [ ] Chrome with every card open: es, hi, fa at 1280; fa and ar at 390. Check that `22:2`, `20:1`, `2004–2026`, `2025–26` and the money figures draw in order in RTL, and that no English sentence is left
- [ ] `audit:daterender`, `audit:moneyrender`, `audit:rtlpunct` and `audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| A student's or donor's name leaks from *The Voice* or the Impact Report | The record withholds them; Step 3 reads the generated note; Step 8's name check |
| The Glance mission drifts from Faith & Spiritual Life's (English or a locale) | Step 4 copies it byte-for-byte; Step 7 registers it; Phase 2 copies the faith overlay's translation |
| GLANCE's counters change before the build (the fall of a new school year) | Step 2 re-reads and asks |
| `22:2` or `20:1` reverses in fa/ar | Phase 2's RTL browser check; route through `isolateFigures()` if it does (a render-site fix is out of scope: report it) |
| The green `#006f51` is too faint in dark mode | Step 8 checks both themes; ask before changing the color |
| The Drive-hosted Impact Report moves | The record keeps every figure with its quote; Step 2 re-downloads it |
| The squarespace-hosted 1997 article disappears | The 1997 entry links MAGAZINE, the school's own post; the record keeps the quote |

## Open questions

- None blocking. The user's two decisions of 2026-12-23 are recorded above.
- The ImaginOn gloss ("the nearby library") — **default:** keep it only if a school page says what
  ImaginOn is; otherwise use the fallback wording in Step 4.

## Implementation notes

**Phase 1 built 2026-12-23/24** (UTC midnight passed during the build), in the window that
wrote the plan. Differences from the plan:

- **A new source, BEYOND** (`/academics/beyondclassroom`). The Step 2 re-read searched the site
  for "ImaginOn" and found it. It calls ImaginOn "the ImaginOn library", which settles the plan's
  open question: the gloss stays. It also says "nearly 200,000" steps where At a Glance says
  "200,000+". That difference is too small to matter to a parent, so At a Glance's figure prints
  and a `verify` note records the other. BEYOND joins Students & Campus's `sources` and the
  record's Sources table (*Stated two ways* 5a).
- **The ImaginOn cell wording** is "Steps walked to and from the ImaginOn library each year, from
  the At a Glance page." (plan: "…ImaginOn, the nearby library, each year.").
- **The endowed-funds note was rewritten** to keep each sentence under the hook's 30 words. The
  plan's single sentence was 33 words. After review finding #5 it reads: "The school’s Ways to
  Give page names four funds. Two are … The other two are …".
- **`newContent.ts` `addedOn` is `2026-12-24`**, the UTC date at build time. Set it to the real
  UTC merge day before merging.
- **Manifest:** the ingest reordered `schools.json` (it moved Cannon's Admissions entry and
  dropped the trailing newline), as in `addschoolglanceprep`. It was rebuilt in HEAD's order with
  only Trinity's two new entries. The other schools' notes, which changed only their rebuild date,
  were restored.
- **`check:metrics` exits 1, as on `main`.** A worktree run of `main` gives the same findings,
  plus one local gitignored PNG the worktree lacks. None involves School at a Glance.
- **Coverage floor:** Trinity 9/13 → 10/13 areas (measured on `main` in a worktree, because the
  ingest had already run). It stays under "Excluded from the floor", and the bar did not move.
- **Dependents:** the plan's four pairs, plus Admissions (review finding #2: Fé Patriciu, Chief
  Enrollment Officer, both ways). So the header comment, the README rule and the schema sentence
  say five groups. The re-grep found no other restatement. The Clubs card mentions "the ImaginOn
  library" with no step count, and the summer catalog's Sherrill is a camp coach.
- **Browser check** (installed Chrome, headless, from `vite preview`, every card open, 1280
  light, 1280 dark, 390):
  - Welcome Video (y 432) → School at a Glance (y 1138) → Latest News (y 4533). Both contents
    lists put the area in the top group with its NEW flag.
  - Tiles `419`, `20:1`, `1,060`, `2000`, each with its small print.
  - Five cards, two-up when closed (473 px), with History full width (966 px); one column at 390.
  - NOT STATED cells 4 / 2 / 0 / 0 / 0, with the legend on the first two cards only. The DOM
    count reads 5 / 3, because the legend holds one sample chip.
  - Scroll captions "8 entries" and "7 entries".
  - Every `href` right, with 1997 linking MAGAZINE.
  - Every listed figure renders as written. No `verify` text and no debt word on the page.
  - 0 overflow. `#school-at-a-glance/history` lands at the top of the viewport and opens.
- **Open for the user: dark-mode contrast.** The year chips, drawn from `gold` `#006f51`, measure
  **4.03:1** in dark mode, against 4.82 (Covenant Day) to 9.03 (Charlotte Latin) for the other
  schools measured. Light mode is 10.05:1. The plan says to ask before changing a school's color,
  so the color is unchanged.
- **`audit:mobile`** widened to a full sweep by itself (`newContent.ts` has no scope rule): no
  broken card and no page overflow at any width. None of Trinity's Glance cards scrolls sideways.

### Adversarial review 2026-12-24

Commit reviewed: `d8f68f06`. Page dumps were made for passes 1 and 2 (the change touches `src/`).
Pass 3 reviewed a registry-only fix, so it needed no new dump.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (full) | 8 | 8 | 0 | 8 | 0 |
| 2 (pass-1 fixes, `d8f68f06..f5a5e736`) | 1 | 1 | 0 | 1 | 0 |
| 3 (pass-2 fix, `f5a5e736..3b4c7b72`) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: nothing fixed or changed after pass 3 | | | | |

- Pass 1 #1 (R1, must-fix): the 1997 entry said families asked the city "to buy" the land; the source says they asked to purchase it from the city — **fixed** ("ask the city to sell them the land").
- Pass 1 #2 (R2, should-fix): Admissions prints the same Chief Enrollment Officer, unregistered — **fixed** (both directions; five groups in the header, README and schema).
- Pass 1 #3 (R3, minor): plan deviations had no Implementation notes — **fixed**.
- Pass 1 #4 (R4, minor): two dependents strings ran together — **fixed** ("; for Trinity Episcopal:").
- Pass 1 #5 (R5, minor): "names four:" then listed two — **fixed**.
- Pass 1 #6 (R6, minor): unquoted "attrition" — **fixed** ("the share of students leaving").
- Pass 1 #7 (R7, minor): "lifers" undefined, and no live page defines it — **fixed** (a `verify` note; no page text).
- Pass 1 #8 (R8, minor): "Paid for by" overstated "Enabled" — **fixed** ("Supported by").
- Pass 2 #1 (R1, minor): the reverse Admissions line's `why` lacked the Trinity reason — **fixed**.
- Pass 3: no findings.

Fixed, not re-reviewed: none. Open: none (the dark-mode chip contrast above is a question for the
user, not a review finding).

### Phase 2 built 2026-12-24

The user approved the English (2026-12-24), leaving the dark-mode chip contrast unanswered, so the
school's green `#006f51` stays. Phase 2 ran in the same window.

- **Splice:** School at a Glance 1169 kept, 90 added, 0 dropped per locale.
- **Copied by stamp:** the mission, plus the History title "The Honor Code", were copied from each
  locale's Trinity Faith & Spiritual Life translation, so the two areas agree.
- **Translation:** nine translators, one per locale, each in its own scratch folder. Their maps
  were applied centrally by `of` after a scan (every English figure present; no empty value; no
  bidi mark). 88 units per locale.
- **Fixed centrally:**
  - Outside glosses on Ground Zero were removed in ht, te, fa and ar.
  - fr and it now read "11 septembre (9/11)" / "l’11 settembre (9/11)".
  - In fa and ar, "Father “Smokey” Oats" is written in Latin. In the browser its quote marks had
    drawn on the wrong side (fa `«Smokey «Oats`): a data fix, with no mark added.
- **Checks:**
  - build green;
  - `check:runtime` all nine resolve; `check:live`, `check:dates` and `check:moneytext` pass;
  - `check_figures.py` and `check:sepdrift` clean in all nine;
  - `check:digits`: 810 units, 3 to review, all the deliberate "11 September (9/11)" (KEEP);
  - `check:fr`, `check:fa`, `check:hi`, `check:bidi` and `check:spans` pass;
  - `i18n:leaks`: the only Glance hit is "Trinity Fund, 2025–26" kept as a name (KEEP; the other
    Trinity hits are older Course Offerings strings);
  - `check_work_integrity.mjs`: only the splice growth, 1169 → 1259, one per locale as every
    splice;
  - hand spot-check in es and hi.
- **Browser** (real Chrome, headless, every Glance card open):
  - es, hi, fa, fr, te and it at 1280; fa, ar, bn and ht at 390;
  - the four tiles as written, five cards, no English sentence left, no verify text, 0 overflow;
  - the RTL History cards read in order after the fix (fa and ar screenshots checked).
- **Audits** (all full sweeps by themselves, because `newContent.ts` has no scope rule):
  - `audit:rtlpunct` passes in fa and ar.
  - `audit:daterender` passes in all nine.
  - `audit:moneyrender` reports only `$1,000` in Charlotte Catholic's live Latest News headline
    and preview (es and fr). That section is never translated, the finding was already on `main`
    (Prep's Phase 2 notes it), and it is out of scope. Trinity has no finding.
- **Design project:**
  - *Home* re-captured at `7a6bafaa` and verified byte for byte (19,764 bytes, artifact version
    `1798081010-1d7a`).
  - No page is captured from Trinity's area list (*School at a Glance Section* is Country Day,
    *School Page (K-8)* is Prep).
  - `design-sync.md` now covers thirteen schools. Its *Held by* counts were stale (11 / 10, from
    before Prep); they are corrected to 13, with 12 for Finances.
