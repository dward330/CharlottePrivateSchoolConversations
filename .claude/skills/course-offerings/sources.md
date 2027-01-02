# Where each school publishes its courses, and how we read them

Read by `/course-offerings` in every mode, at Step 2. One entry per school: where each level's
list lives, how it was pulled, how it is counted, and what went wrong last time. Compiled on
2027-01-02 from the research records in `source-material/course-offerings/`, the header comments
in `src/data/courseOfferings.ts` and the plans that built or refreshed each school.

**This file is a map, not evidence.** A link here may have moved and an edition may be out of
date. The live site decides, every run. When a run finds a source has moved, a new edition, a new
channel or a new trap, it updates the school's entry here, with the date.

**Every school is different.** No two schools on the roster publish the same way, and five of them
were first recorded as "not published" for a level that was published all along. Read the entry
before opening the site.

## The channels, and how each is read

| Channel | How to read it | Schools |
|---|---|---|
| **Text PDF, one column** | `curl` the file, `pdftotext -layout`. Delete U+200B, collapse runs of spaces. WebFetch reports these as binary or scanned: never use it on a PDF | Charlotte Catholic, Charlotte Christian (Upper), Gaston Day (profile), SouthLake Christian |
| **Text PDF, two columns** | `curl`, then `pdfplumber`, each page read left column then right column. `pypdf` splits capitals ("ONL Y", "T opics") | Cannon, Charlotte Country Day |
| **Text PDF, page by page** | `curl`, then `pdfplumber` page by page | Providence Day (Upper and Middle) |
| **Flipbook with a PDF behind it** (Heyzine) | Open the flipbook page in Chrome, find the backing PDF on the viewer's CDN, then `pdftotext -layout` | Hickory Grove (Upper and Middle) |
| **Flipbook with no text** (Issuu) | Download every page image, OCR with the macOS Vision framework, read table pages from the image by hand | Davidson Day |
| **Flipbook read on screen** (Calaméo) | Read every page in Chrome. The text is not machine-readable | Carmel Christian (all three) |
| **Click-to-open tiles** (Finalsite posts) | The tile text is not in the page HTML. In Chrome, open each tile and read `textContent`, or fetch `/fs/elements/<element id>?is_popup=true&post_id=<post id>&show_post=true` from a tab on the same site | Covenant Day (all three), Charlotte Latin (all three), Trinity Episcopal, Providence Day (Lower) |
| **Per-grade or division pages** | Read in Chrome. Drop navigation, staff lists and footers | Cannon, Country Day, Charlotte Christian, Davidson Day, Gaston Day, Charlotte Prep, SouthLake (Lower and Middle) |
| **A table in the school profile** | `pdftotext -layout` the profile. Used only when the school has no catalog | Gaston Day (Upper), Covenant Day (three extra High School entries) |
| **A PDF the user supplied** | Find its live home on the school's site and confirm the two files match | Carmel Christian (Lower), Hickory Grove (Middle) |

PDFs on `resources.finalsite.net`, `cdnm.heyzine.com` and a school's `wp-content/uploads` answer
`curl`. The school's own pages mostly do not (a Cloudflare challenge): read those in Chrome.
A `/fs/resource-manager/view/<id>` link is the school's own permalink. It redirects to the current
file, so a changed file there means the edition changed. **The reverse is not true**: Country Day gave
its 2026-27 catalogue a new permalink and left the old one on 2025-26, so also look for a newer link
on the school's other pages (back-to-school, counseling).

## Cannon School

- **Upper (9–12).** The *Upper School Course Catalog*, a 44-page two-column PDF on
  `resources.finalsite.net`, linked from <https://www.cannonschool.org/academics/upper-school/curriculum>.
  Edition in the app: 2026-27 (PDF created 2026-01-13). Read with `pdfplumber` by column.
- **Middle (5–8) and Lower (JrK–4).** Per-grade pages under `/academics/middle-school/` and
  `/academics/lower-school/`, plus the Academic Technology curriculum page. They list subject
  areas, so both cards carry a `notPublished` note. `/academics/<division>/curriculum` returns 404.
- **Count.** 104, from the catalog's 11 course-offering sections; 101 rows render. 14 AP and 13
  Advanced Topics (AT) courses. AT is Cannon's own advanced track and is tagged as such.
- **Traps.** That curriculum page was stale against the catalog when first read: the catalog wins.
  The per-grade pages have no click-to-open tiles.

## Carmel Christian School

- **All three guides are Calaméo flipbooks**, read on screen in Chrome: press Right to turn the page,
  then zoom each half. Every page is legible, prose included. The text cannot be copied by a script.
- **High School (9–12).** The *High School Course Description Guide*, 24 pages,
  <https://www.calameo.com/read/0032036193f3204704d93>, linked from the High School curriculum page
  (`uREC_ID=587939`). Edition: **2027–28** (user decision, 2026-12-19, plan `carmelrefresh`). Read
  again in full 2027-01-02: no change.
- **Middle (6–8).** The *Middle School Course Description Guide*, 17 pages,
  <https://www.calameo.com/read/003203619afed2d83d614>, linked from the Middle School curriculum page
  (`uREC_ID=587938`). Edition: **2026–27** (user decision, 2027-01-02, plan `carmelcourses`). The
  Electives page (`uREC_ID=587932`) carries the same electives.
- **Lower (K–5).** The *Elementary School Course Description Guide*, 12 pages,
  <https://www.calameo.com/read/003203619741f2e73179f>, linked from the Elementary curriculum page
  (`uREC_ID=587952`). Edition: 2026–27. <https://www.carmelchristian.org/academics-elementary> does not
  link it, so do not cite that page.
- **Look for a new edition here first:** <https://www.calameo.com/accounts/3203619> lists every guide
  the school has put on Calaméo, with dates.
- **Count.** High School: 90 entries, one per level (Standard, Honors and AP are three), 9
  departments, 16 AP. Pathways is a level on the p. 4 grid only. Middle School: one row per class on the
  p. 2 grid (user decision, 2027-01-02), 54 rows. Foundational Spanish is printed twice and counted once.
- **Descriptions.** One sentence from the guide's own text for each course (user decision, 2027-01-02).
  They were written from titles alone before that, on the wrong belief that the guide could not be read.
- **Traps.** The first pass said "High School only". The Middle School list was on its page all
  along. Division order is High, Middle, Lower.
  Older curriculum pages (`uREC_ID=487131`, `487132`, `487133`) stay live and link old guides: use the
  `5879xx` pages in the school's own menu. A book can change edition at the same address (the
  2026–27 Middle School book is dated March 2025), so read the cover, not the link.
  **The Middle School grid is not the whole guide**: it prints "Spanish 7", and the class page prints
  "Spanish 1-A". Read the class pages before calling a title gone.
  The December "Moving to Middle" booklet has a course grid too. It is an admissions piece, not an edition.
- **`guideYear`** is one value for the school and is not shown on the page. It follows the High School
  guide.

## Charlotte Catholic High School

- **Upper (9–12), the only level.** The *Curriculum Guide*, a 96-page text PDF on
  `resources.finalsite.net`, linked from
  <https://www.charlottecatholic.org/departments/counseling/course-selection/2026-2027-curriculum-guide>
  (the page address carries the year, so next year's page is a new address). Edition: 2026-27.
  `pdftotext -layout`; the text layer has U+200B between words and splits a lone `i`, `l` or `j`
  off the word it starts.
- **Count.** By course **header**: 199 entries (196 coded headers and 3 CPCC dual-enrollment
  courses), 26 AP, 12 sections of which 11 are teaching departments. A header with two codes is one
  entry.
- **Traps.** A one-code regex counted 195 and missed two-code headers, a code on the title line, a
  header printed with its spaces dropped and five titles that wrap to a second line. The site
  answers Chrome and refuses `curl` (since 2026-12-17); the PDF still answers `curl`. The guide has
  its own errors (recorded in the Full Descriptions record): do not carry them into the app.

## Charlotte Christian School

- **Upper (9–12).** The *US Course Curriculum Guide*, a 49-page one-column PDF. Cite the school's
  permalink `https://www.charlottechristian.com/fs/resource-manager/view/e07cd151-2d20-44e0-a7db-f0b6d50ba314`.
  Edition: 2026-27. `pdftotext -layout`.
- **Middle (5–8) and Lower (JK–4).** Two four-page curriculum brochures (PDF; keep the column
  spacing, their grade tables need it) and the hub page
  <https://www.charlottechristian.com/academics/curriculum>, which repeats them and adds short
  descriptions of enrichment classes and electives. Grade 5 is in Middle School.
- **Count.** 143, one entry per level; the card lists 129 rows ("shown here as 129 entries"). 21 AP
  course lines. The admissions FAQ's "21 Advanced Placement and college-level courses" is a
  different count.
- **Traps.** An Issuu 2011-12 guide and a 2019-20 PDF still surface in search. Neither is current.

## Charlotte Country Day School

- **Upper (9–12).** The *Upper School Academic Policies and Course Guide*, a 44-page two-column
  PDF on `resources.finalsite.net`. Edition: **2026-27** (cover 2026-27, footers March 2026; user
  decision 2027-01-02, plan `ccdcourses`). Permalink
  `https://www.charlottecountryday.org/fs/resource-manager/view/e9b6fbf5-c35e-4f7a-8b64-2c6cc747fb84`,
  SHA-256 `ead96c19…`. Read with `pdfplumber` by column, in
  `… - Curriculum Guide Full Descriptions 2026-2027.md`.
- **Where to look for a new edition.** Both `/cd-education/upper-school/us-curriculum` and
  `/bucsnet/back-to-school/upper-school`. On 2027-01-02 the first still linked 2025-26 (permalink
  `bc87ead7…`) and only the second linked 2026-27. The curriculum hub's eleven department pages have
  no year. Compared on 2027-01-02, they carry the **2026-27** text, so a change there is an early
  sign of a new edition.
- **Middle (5–8) and Lower (JK–4).** The curriculum hubs `/cd-education/middle-school/ms-curriculum`
  and `/cd-education/lower-school/ls-curriculum` and their per-grade pages. No year on any of them
  and no click-to-open tiles. **Middle School was rewritten between 2026-11-11 and 2027-01-02**: new math
  names, Language Arts and Social Studies as two courses in Grades 5 and 6, Latin I in Grades 7–8,
  and no engineering section (the user chose to drop that row). Lower School publishes ten subject
  areas and was word for word unchanged on 2027-01-02.
- **Count.** Line by line from the *Total Index of Courses by Department* (PDF p. 9–10), sub-headings
  left out; AP Music Theory is printed twice and counts twice. 2026-27: **120** lines, 125 rows,
  25 AP and 18 IB, 9 departments (2025-26: 117, 121, 23 and 18). The school offers both AP and IB,
  so IB tags are real.
- **Traps.** Each edition gets a **new permalink**, and the old one keeps opening the old file, so an
  unchanged permalink or hash does not mean there is no newer edition. The 2022-23 catalogue is still
  live at a public address. The PDF's `Subject` field reads 2023-24 in both editions; the cover and
  footers are the authority. A heading or table that spans both columns splits in extraction: read
  the qualification table (p. 8) with `pdftotext -layout`. The guide keeps leftovers of dropped
  courses (ITGS, "ECS", Honors Physics as a prerequisite). The profile says 26 AP beside the guide's
  25. General Music is on the Middle School overview and music pages only. The Grade 5 and Grade 8
  Health text has passages the E-for-everyone rule keeps out of every record. The school's pages
  answer `curl` with a 403: read them in Chrome, where a same-origin `fetch()` works.

## Charlotte Latin School

- **Upper (9–12).** <https://www.charlottelatin.org/academics/upper-school/course-offerings>: each
  course title is a click-to-open post (element `31330`). 136 posts, of which 14 are department
  introductions, so 122 courses. There is no PDF catalog.
- **Middle (6–8) and Lower (TK–5).** The division pages, with posts in elements `39840` and `43779`.
  Middle School names courses with descriptions; Lower School publishes subject areas.
- **Edition.** None. The pages carry no year, so `guideYear` is `current listing`. A refresh
  compares the post list (ids and titles) with the record, not a year.
- **Count.** 122 courses, 105 rows rendered, 13 department headings.
- **Traps.** The first pass read the page by plain fetch and recorded "titles only, no
  descriptions". Web search returns The Hockaday School's catalogs (Dallas) as Charlotte Latin
  results: discard them. `/academics/lower-school/curriculum` is an empty placeholder page.

## Charlotte Preparatory School (PreK–8)

- **No catalog or curriculum guide.** Each card lists the subjects, named programs, specials and
  electives the school itself names, under a `notPublished` note.
- **Sources.** The three division pages on `charlotteprep.org` (Montessori Early School, Lower
  School, Middle School), the Leadership page, the fall admissions packet, the school's guide to the
  Montessori three-year cycle (Issuu), its testing overview and news stories. Each fact carries its
  date. The site answers plain fetches.
- **Cards.** Three, and the first is **Montessori Early School** (ages 2–6), a card title no other
  school has. It was designed at the user's review (2026-10-19).
- **Traps.** The record also holds the school model, a day's schedule and testing. None of that is
  a course, and none of it goes on a card.

## Covenant Day School

- **All three levels** sit in click-to-open tiles on the academics pages:
  `/academics/high-school` (element `40349`, nine department tiles), `/academics/middle-school`
  (`40346`: 6th, 7th, 8th, Electives) and `/academics/lower-school` (`40062`: JK to 5th, Specials).
  The post ids are in the three division records.
- **High School extra.** The High School Profile's course matrix lists three entries the tiles do
  not. Where the tiles and the profile disagree on the list, the tiles win.
- **Count.** 89 level-qualified entries (86 on the tiles and 3 from the profile), 17 AP, 9
  departments. Lower and Middle School are per-grade subject areas, with named Specials, honors
  tracks and electives.
- **Traps.** The first build shipped High School only and called the rest a "confirmed absence":
  a plain fetch returns tile titles and no text. Division order is High, Middle, Lower.

## Davidson Day School

- **Upper (9–12).** The *Upper School Course Catalog* on Issuu (71 pages), edition 2026-2027,
  published 2026-04-02. Issuu serves no text. Download each page image from
  `image.isu.pub/<publication id>/jpg/page_N.jpg` (the id changes with every publication) and OCR
  with the macOS Vision framework. Read the table pages (graduation requirements, the math
  progression, offerings by year) from the image by hand.
- **Middle (5–8).** Only the math progression on p. 28 of that catalog. The Middle School page is
  prose.
- **Lower (age 2–4).** Nothing but prose. The card holds one row and says so.
- **Count.** 86 catalog courses; 87 rows render; 26 AP; 66 courses on that year's offerings grid.
- **Traps.** OCR reads "II" as "Il" or "11", and "5th" as "Sth". A course the school marks as not
  offered this year stays in the catalog but is not evidence of a subject. The school is not an IB
  school. Older catalogs (2023 to 2025-26) sit on the same Issuu account.

## Gaston Day School

- **Upper (9–12).** There is no course catalog. The list is the curriculum table in the
  *Academic Profile* PDF (`gastonday.org/wp-content/uploads/…`), with H, DE and AP markers.
  Edition in the app: 2025-2026, November 2025 edition. Descriptions are condensed from the
  profile's requirement wording and the Upper School page.
- **Middle (5–8).** <https://www.gastonday.org/middle-school/>: subjects by grade, electives and
  LEAD courses.
- **Lower (PS–4): no card.** <https://www.gastonday.org/early-lower-school/> describes how the
  day is built and names neither courses nor subject areas. The scope note sits on the Middle
  School teaser.
- **Count.** 46 entries, 10 AP, counted from the profile's table. A third-party page says 9 AP and
  is wrong.
- **Traps.** The profile's file name changes with each edition (September, then November 2025).
  The site answers plain fetches.

## Hickory Grove Christian School

- **Upper (9–12).** The *Course Selection Catalog* (92 pages), a Heyzine flipbook embedded at
  <https://hgchristian.org/course-selection-guide>, backed by a plain PDF on `cdnm.heyzine.com`.
  Edition: 2026-2027. `pdftotext -layout`.
- **Middle (6–8).** The *Middle School Course Selection Catalog* (17 pages), the same way, at
  <https://hgchristian.org/ms-courses>. Core headings are grade-only, so those rows are titled
  "6th Grade English" and so on.
- **Lower (TK–5): no card.** No named course list was found.
- **Count.** 177 `Course Title:` records, 117 distinct title strings, **112** real courses (five
  are spelling variants), 12 departments, 17 AP. The catalog's *Advanced Placement* section and its
  *Comprehensive List of Electives* are indexes, not departments.
- **Traps.** The first pass looked at `/academics/guidance/courses`, an empty page, and recorded
  the catalog as unreadable. The page address changed again in the site rebuild. Division order is
  Upper, Middle.

## Providence Day School

- **Upper (9–12) and Middle (6–8).** The *Upper School Course of Study* (77 pages) and *Middle
  School Course of Study* (29 pages), linked from the division pages through the permalinks
  `/fs/resource-manager/view/6a2290f0-e553-40b2-952e-58ed6892c487` and
  `/fs/resource-manager/view/0bbc43eb-cf95-4c20-ae25-eb4b1d10744b`. Edition: 2026-27 (the app moved
  from 2025-26 on 2026-11-20, plan `consistency`). `pdfplumber` page by page.
- **Lower (TK–5).** <https://www.providenceday.org/academics/lower-school> and the Lower School
  Global Education page. The 11 Special Area Classes tiles (element `27256`) hold a title and no
  description.
- **Count.** 172, one entry per level, with the F, G and S levels counted once per language; 153
  rows render; 30 AP.
- **Traps.** The site's own stat tiles say 30+, 31 and 29 AP courses on three pages. The Course of
  Study is the finer source. The site was rebuilt in late 2026 and `/upper-school` became
  `/academics/upper-school`. The school does not offer IB.

## SouthLake Christian Academy

- **Upper (9–12).** The two-page *Courses Offered* sheet, linked as "2026-27 COURSES OFFERED" on
  the Upper School page through
  `https://www.southlakechristian.org/fs/resource-manager/view/9b9c134a-1e9c-434c-8424-a576dd2628e6`.
  It has no descriptions. Where a course is also in the 2024-2025 *Curriculum Guide* (52 pages,
  still linked), the description condenses that guide. Ten courses are on the sheet alone.
- **Middle (5–8) and Lower (JK–4).** The division pages, plus the Visual Arts and Music pages.
  Neither has a course guide.
- **Count.** 91, row by row, one entry per level ("CP or H English I" is two; "Chapel Band I-IV" is
  one), 12 subject rows. The sheet shows 13 AP; the Upper School page says 15 and names 14.
- **Traps.** The pages refuse scripted fetches; the PDFs answer `curl`. Raw copies are kept,
  uncommitted, in `source-material/_raw/southlake-christian/`.

## Trinity Episcopal School (K–8)

- **No catalog or curriculum guide.** Lower (K–5) and Middle (6–8) come from click-to-open tiles
  on <https://www.tescharlotte.org/academics/lower-school> and
  <https://www.tescharlotte.org/academics/middle-school>, plus the School Profile PDF (2026-27),
  linked from the Trinity at a Glance page.
- **Traps.** Trinity Episcopal School in Richmond, Virginia is a high school with an AP catalog. It
  is a different school, and this one offers no AP course. The site was rebuilt in fall 2026 and
  every old `.cfm` page returns 404. Math placement criteria are not published.
