---
name: school-at-a-glance
description: >
  Build a school's School at a Glance research area (slug `school-at-a-glance`) from the
  school's OWN live website: how big it is, class size, the faculty, who stays, who
  accredits and runs it, its finances and its history. Asks which school if not given and
  refuses a school that is not in the app. Reads every page that carries basic facts (in
  Claude in Chrome, since most roster sites block scripted fetches), records every fact a
  parent could check, re-verifies what the cards would print, scores a go / no-go and
  hands off to /plan. The area is built (Charlotte Country Day first, plan
  addschoolglanceccd, 2026-12-14), so each run adds one school to it. The
  user gave STANDING approval (2026-12-14) to add different or more data points per school:
  the skill adds whatever the school publishes, never just the design's cells. Use when the
  user types /school-at-a-glance, or asks to "add School at a Glance for <school>", "do the
  glance section for <school>", "add the next school to School at a Glance". This skill
  writes ONLY source-material, a design page when a new shape is needed, and the plan (via
  /plan), never app code.
---

# /school-at-a-glance — from a school's own website to a School at a Glance plan

The first facts a parent asks for: how big the school is, how big a class is, who
teaches, how many families come back, who accredits and runs it, how it is funded, and where
it came from. The flow is **read the school's own site → record every basic fact → fold
and re-verify → score → go / no-go → design any new shape → `/plan` → `/implement`**.

**The approved design** is the design project page
[*School at a Glance Section*](https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-School-at-a-Glance-Section)
(`project/School at a Glance Section.dc.html`, published and byte-verified 2026-12-14,
Charlotte Country Day). The user approved it the same day: "I love the design."

## ⭐ The standing approval: more data points, not the design's data points

The user, 2026-12-14: **"you are full in your approval to add different or more data
points you want to touch on. Don't just confirm to what the design has."**

So the design shows what Country Day publishes. It is **not** a template every school must
fit, and it is **not** a ceiling. For every school:

- **Hunt for every basic fact the school publishes**, using the checklist in Step 2 as a
  starting point, never as the limit. Cannon prints its acreage, Gaston Day its founding
  year, Charlotte Prep its share of faculty with advanced degrees, Hickory Grove a MAP
  percentile, Charlotte Christian its net assets by year. Each of those goes in (but never
  debt; see *Hard constraints*).
- **Add a cell, a stat tile, an entry or a whole card** for a data point the design has no
  slot for, **without asking the user per school.** Say in the report what was added and
  why a parent would want it.
- **Design-first still applies** (the user's own HARD rule in `CLAUDE.md`). A new cell in
  an existing card is data, because the cards draw their cells from the data file. A
  **new card, a new kind of cell or a new tile shape** is drawn first in the design project
  (Step 7) and built to that design. The approval removes the question, not the design step.
- The approval covers **this area only**.

## ⭐ Placement (user, 2026-12-14)

School at a Glance sits **after the Welcome Video and before Latest News**, above every
other research area. It is the one research area above the news.

**The table of contents follows the page (user, 2026-12-14).** In both the side rail and the
header chip row, School at a Glance joins the top group with its own icon, styled like the
two entries around it, in page order: **Welcome Video → School at a Glance → Latest News**,
then the "Research areas" label and the other areas. It is never listed first under
"Research areas", because the list would then disagree with the page. It stays a research
area everywhere else (card links, translations, meta descriptions, Compare). The user
waived a new design drawing for this listing change ("no need to redraw design").

The first build did that work (plan `addschoolglanceccd`, 2026-12-14): the section renders
through `renderTopic` in `src/pages/SchoolDetail.tsx` between `<WelcomeVideo>` and
`<LatestNews>`, and both tables of contents list it from `glanceTopic`. A later school needs
nothing for this.

## ⭐ Layout and order (user, 2026-12-14, at Country Day's build)

Settled while the user reviewed the first section. The two-up layout, the scroll box and
the legend are built into the component, so a later school gets them with no plan step; the
cell order is drafted in each plan.

- **No section lead (user, 2026-12-15).** The section opens on its heading and the stat
  tiles, with no summary sentence above them. Country Day's lead ("…a junior kindergarten
  through grade 12 school that opened in 1941. It enrolled 1,745 students…") was removed
  because the tiles and the cards already say all of it. The data contract has no `lead`
  field, so never draft one in a plan. Put an overview fact in a tile or a card.
- **No Families Who Stay card (user, 2026-12-15).** It held Country Day's re-enrollment rate
  and alumni count, and both are stat tiles, so the card only repeated them. The card is
  gone from the registry. Re-enrollment and alumni figures go in the tile row **and** as a
  pair of cells at the end of Students & Campus, which cites their page. Any other "who
  stays" fact a school publishes (families with more than one generation, say) is a cell
  there too. **Do not look for re-enrollment by division**: schools almost
  never publish it, so it is no longer a data point or a NOT STATED cell.
- **The tile row holds four tiles, never more** (it fits four at desktop width; the user
  chose four over a fifth, narrower tile, 2026-12-15). Pick them in this order from what the
  school publishes: total enrollment, the student-to-teacher ratio, the re-enrollment rate,
  the alumni count. When one is not published, fill its place from the next headline
  figure: the year founded, then average class size, then the share of faculty with
  advanced degrees.
- **Every tile is backed by a card cell that cites its page** (user, 2026-12-15). Tiles
  carry no sources, so a figure that lived only in a tile had no "Show sources" link.
  Enrollment, ratio, re-enrollment, alumni and class size are Students & Campus cells; a
  year-founded tile is backed by History's first entry; an advanced-degrees tile by The
  Faculty. The figure is copied char-for-char in both places, and the card's `sources`
  must include the page it came from. Keep the card's closed summary to its own lead
  figures; do not list every tile in it.
- **No Ask the School card (user, 2026-12-15):** "Not needed in a section that is suppose
  to be about just the school at a glance." The section holds facts about the school, not a
  to-do list for the parent. A gap a parent would ask about already shows as its NOT STATED
  cell. Never draft questions for this area. (Learning Support and Faith & Spiritual Life
  keep their own Ask cards.)
- **A cell's text is one short line about the figure** (user, 2026-12-15, trimming Country
  Day's Students & Campus): what it counts and where it comes from ("From the school's
  2026–27 profile."). Leave out:
  - **caveats about what the school does not say** ("does not say which year", "does not say
    how it counts them"). Keep one only when it changes how a parent reads the figure:
    Country Day's 8:1 "is not the same as class size" stays. A missing fact a parent wants
    is its own NOT STATED cell, never a hedge inside another cell;
  - **corroboration** ("Its diversity page gives the same figure"). Two pages agreeing is
    research, and it goes in the research record;
  - **the obvious self-description** ("an independent, coeducational school: boys and girls
    learn together"). Say coed or single-sex only when the school is single-sex.
  The same goes for a tile's small print: it says what the figure is ("students returning
  the next year"), never what the school left out.
- **Link a named thing the card does not explain** (user, 2026-12-15). When an entry or a
  grid cell names a plan, a vision, a capital campaign, a program or a document the school
  explains on its own live page (Country Day's Bold Visionary Plan, Latin's Vision2020
  campaign), give the entry or cell `href` with that page, and its title becomes the link,
  in every card that names it, Finances cells included. Record each page's URL in the
  research record, and when the school's page opens the item in a pop-up with no URL of its
  own (Latin's Capital Gifts posts), link the page that holds it. Only the school's
  own pages: never an accreditor's, a church's or any third-party site. The page also goes
  in the card's `sources`. A title that needs no explanation gets no link.
- **Closed, the cards sit two to a row and the row never has a gap** (user, 2026-12-15).
  With all five cards: Students & Campus | Faculty, Accreditation & Leadership | Finances,
  then History across the full row. When a school's card count is odd, its last card spans
  the row (`glanceCardIsWide`); when it is even, every card pairs up. An open card always
  spans the row, and a phone shows one column.
- **A long entries card scrolls in place.** An Accreditation & Leadership or History card
  with more than six entries renders in Learning Support's scroll box under a count caption
  ("39 entries. Scroll the list to see them all."), in a window 30% shorter than that box's
  own, and prints in full. **So never trim a school's history, heads of school or leadership
  list to keep a card short:** carry every milestone the school marks; the scroll handles
  length.
- **Every card with a NOT STATED chip carries the legend** that explains it. Built in: a card
  shows it whenever one of its cells is a gap (the first design showed it once).
- **Related cells sit side by side.** Order each grid card's cells so a figure sits next to
  the one it qualifies or splits: the annual fund's share of the budget right after the
  annual fund (the user moved Country Day's), the Upper School ratio after the school-wide
  ratio, a division's NOT STATED cell after the division figure that is published. Draft
  the order in the plan; reordering cells is data, never a design step.

## Hard constraints

- **This skill writes no app code.** Its outputs are research records under
  `source-material/school-at-a-glance/<slug>/`, a design page when Step 7 needs one, and a
  `/plan` handoff.
- **Official school sources only.** The school's own domain, and documents its own site
  links as its own (a profile PDF, an annual report, a handbook, a Google Doc). A school run
  by a larger body (a diocese, a church) may count that body's page when the school's site
  links to it; say so. Niche, GreatSchools, Private School Review, Wikipedia, press and
  forums are never evidence. A search snippet is never evidence either: a snippet showed
  Davidson Day at 545 students and 13 per class while its live page said 565 and 14.
- **Financials: the school's live site first, its Form 990 second** (user, 2026-12-15).
  When the site does not publish a financial fact (endowment, revenue, spending, net
  assets), read the school's own federal tax return on ProPublica Nonprofit Explorer
  (Step 2b). It is the school's own filing, so it counts as evidence for The School's
  Finances only. The live site always wins where both give a figure; the 990 fills a gap.
- **Never carry a school's debt** (user, 2026-12-16, standing rule for every school: "it may
  come off more negative than anticipated to the viewers"). No debt cell, tile, headline
  clause or History entry: no total debt, loans, bonds, refinancing or interest rate, and
  not the 990’s liabilities. Record the figure in the research record, and add a dev-only
  `verify` note saying it was left out on purpose, so a later re-check does not add it back.
  Net assets stay: they are what a school owns minus what it owes, not a debt figure.
- **Live pages only.** A Wayback copy or a prior-year document is a LEAD. Record it as
  LEAD and print nothing from it.
- **NOT STATED is a finding.** A basic fact the school does not publish (class size,
  faculty degrees, tenure, a re-enrollment rate) is a dashed NOT STATED chip on the card,
  never a blank, a guess or a figure from elsewhere. The cell is the whole treatment: there
  is no Ask the School card to send it to (removed 2026-12-15). Record only gaps a parent
  would care about (class size, division enrollment, how long teachers stay); an administrative detail the pages leave open (an accreditation's renewal date)
  gets no cell.
- **Copy every figure char-for-char,** with its page. Never round, total or convert. A
  school's own typo inside a quote stays, or the figure is paraphrased without quotes.
- **No comparisons with other schools.** A school page says what this school does. A
  school's own "largest endowment among independent schools in NC" or "first NC school to
  offer the IB" is printed without the comparison ("an $86.8 million endowment", "began
  offering the IB in 1992").
- **No student is named,** anywhere: research records, the plan, a commit, a reply. A
  history timeline that names a former student (Country Day's 1976 milestone) is left out
  or described by role only. Staff and trustees are adults in adult roles and may be named.
- **No personal staff detail.** A leader's published bio is fine; a staff member's family,
  home or personal email is never recorded.
- **The site is rated E for everyone** (user, 2026-11-27). Handbooks hold policy sections
  this area never carries.
- **Do not restate another area's figures.** Tuition and financial aid totals live in
  Financial Aid & Tuition, test scores and college lists in College Support, bus routes,
  fares and carpool in Transportation & Carpool (once a school holds that area; see
  `/transportation-and-carpool`), course counts in Course Offerings. Link to the area instead. If a figure
  must appear in both, it must match, and the plan registers **every** such figure in
  `scripts/data_dependents.json` (Country Day's first review found three restated College
  Support figures that had not been registered).
- **Check the school's other cards before printing a fact they also state.** A history
  milestone, an opening year or a campus figure may already be on Sports, The Arts or
  College Support. If that card says it differently, leave it out of this area or reconcile
  it, and record the conflict under *Stated two ways*. Country Day's timeline dated its
  aquatic center and gym 2021 while its Sports card said 2022; the History entry was cut
  (2026-12-14).
- **The design page's wording is a draft, not a source.** Every fact about the school that a
  card prints must trace to the research record. A line carried over from a design mock
  ("Families and alumni give to this fund each year") is cut or rewritten from the record
  (2026-12-14). The one exception is a plain definition of a general term ("An endowment is
  money the school invests and draws on each year"), which the plain-language standard asks
  for and no record holds.
- **Research bookkeeping is dev-only.** What a search returned, what could not be read,
  how a count was made: `verify` notes, never parent-facing text.
- **Plain language** (8th–10th grade), American spelling, whole-number percentages as the
  school prints them.

## Step 0 — which school, and which mode

1. **Ask which school** if the user did not say. If it is not in `src/data/schools.json`,
   adding the school is `/add-school`'s job; say so and stop.
2. **Confirm the school by name and city** on its own pages. Same-name schools exist in
   other states (Trinity Episcopal in Richmond is a high school).
3. **The mode is next-school.** The area is built: `src/data/schoolGlance.ts` exists, with
   Charlotte Country Day first (plan `addschoolglanceccd`, 2026-12-14). Read its live
   contract in Step 1. (First-school mode, which built the area when no
   `src/data/schoolGlance*` module existed, is kept in Step 8 as history.)
4. **A brand-new school** comes through `/add-school`, whose plan brief carries this
   skill's method for the section. Run this skill on its own for a
   school already in the app.
5. If the school already holds the area, say so and ask whether this is a refresh. If
   `.claude/plans/INDEX.md` already has a plan for it, say so.

## Step 1 — read the live contract (next-school mode)

Read these every run. Never list cards, fields or keys from memory.

- `src/data/schoolGlance.ts` (the card registry `SCHOOL_GLANCE_CARDS`, the types, the icon
  and word vocabularies `GlanceIcon` / `GlanceWord`) and `src/data/schoolGlance/README.md`
  (the data rules, the legend rule, the standing approval).
- **Every shipped school's data file**, `src/data/schoolGlance/<slug>.ts`. Note each one's
  card count and cell count; Step 5 needs them.
- `src/locales/en.json` → `cards["school-at-a-glance.*"]` (card titles) and `glance.*` (word
  chips `glance.code.*`, the NOT STATED legend, the as-of line). A new word chip or icon is a
  design change, plus a chrome key in all ten catalogs.
- `.claude/docs/DATA-SCHEMA.md` for the area's section and any Compare rows, **including the
  data points each shipped school carries in each card.** A data point another school already
  carries is a prompt to look for it here (and a sign of what the label should be).
- The design project page above, and any school variant page beside it.

## Step 2 — read the school's site

**Use Claude in Chrome.** Ten of fourteen roster sites (every Finalsite school) answer a
scripted fetch with a Cloudflare challenge, so WebFetch and fetch agents come back empty.
Load the Chrome tools in one `ToolSearch` call, open a new tab, and close it at the end.
Three habits from the first read:

- Read **`textContent`**, not `innerText`: "By the Numbers" tabs, accordions and pop-up
  tiles hold their figures in hidden markup (Country Day's enrollment sits in a hidden tab).
- Strip URLs and `?=&` from what a script returns; the extension blocks a result holding a
  query string. Keep each batch to one or two pages; a four-site batch timed out.
- `charlottecatholic.org` is not allowed in the extension. Read Charlotte Catholic's own
  PDFs (handbook, profile), which its Student Handbook page links, by fetch.

**Map the site first:** the main navigation, the footer, `/sitemap.xml`, the About section
and its children, the admissions FAQ, each division page, the leadership or trustees page,
the history page, the giving or annual report page, and any "Fast Facts", "At a Glance" or
"By the Numbers" block (often on the homepage or About page). Follow the school's own links
to its profile PDF, annual report and handbook.

**The checklist: start here, never stop here.**

| Theme | Look for |
|---|---|
| Size | total enrollment and its year; enrollment by division; grades served; single-sex (print only if so); day or boarding; ZIP codes, counties or countries families come from |
| Class size | student-to-teacher or student-to-faculty ratio (and what it counts); average class size, by division if given; class size ranges; caps |
| Faculty | faculty count (and whether staff are included); share with advanced degrees, by division; doctorates; average tenure or years of experience; faculty from abroad |
| Who stays | re-enrollment or retention rate and its year; alumni count (each a tile AND a Students & Campus cell); families with more than one generation (a Students & Campus cell). Not re-enrollment by division (dropped 2026-12-15) |
| Accreditation & governance | accrediting bodies; memberships (kept apart from accreditation); how it is governed (own board, church ministry, diocese); Head of School and start date; board size and chairs; advisory boards |
| Finances | endowment and its date; annual fund raised; capital campaign goal and total; net assets, revenue and spending mix if an annual report gives them (never debt: *Hard constraints*). **No "Financial report" or "Annual report" cell** (removed 2026-12-15, user): never record whether the school posts an annual report as a data point, or a NOT STATED cell for one. What the site leaves out, look up in the school's Form 990 (Step 2b) |
| History | founding date and founders; moves, campuses opened, mergers, name changes; first graduating class; heads of school; milestones the school marks itself |
| Campus basics | acreage, number of campuses, address; not construction plans, which are news |
| Other headline figures | any figure the school leads with on its own homepage or At a Glance block that no other area holds (an academic percentile, a languages-spoken count, faculty awards) |

Anything else the school publishes about itself as a basic fact goes in too. When a theme
is not found, write what was looked at. "Not found in this read" is not "not published":
before recording NOT STATED, check the About section, the FAQ, every division page and the
profile PDF.

## Step 2b — financials the site does not publish: the Form 990

Run this for any Finances fact the school's site leaves out, most often the endowment. The
site is the primary source and this is the secondary one (user, 2026-12-15), so never let a
990 figure replace one the school's live pages print. In Claude in Chrome:

1. Find the school on **ProPublica Nonprofit Explorer**: the search box at the top right, or
   `https://projects.propublica.org/nonprofits/search?q=<school name>`. A "Just a moment…"
   screen clears by itself; never click through a challenge. **Match the name AND the
   city**: "Providence Day School" also returns Providence Country Day in Rhode Island. The
   organization page is `/nonprofits/organizations/<EIN without the dash>`.
2. Take the **latest fiscal year** and its **View Filing** button beside the 990.
3. Each schedule renders in a cross-origin frame, so neither the filing page's text nor a
   `fetch()` (403) reaches it. Navigate the tab to the frame's own URL,
   `/nonprofits/full_text/<object id>/IRS990ScheduleD` (or `IRS990` for Part I), and read
   that page. Its title names the tax year: "TY 2024" is the fiscal year ending June 2025.
4. **Endowment: Schedule D, Part V, line 1g, column (a)**, the end-of-year balance. Lines
   2a–2c split it into board-designated, permanent and term endowment, and columns (b)–(e)
   give four earlier years. Revenue and expenses are in Part I of the 990 itself (lines 12
   and 18): read them there, never from ProPublica's summary panel.

Record it in the research record as its own source: the filing URL, the fiscal year, the
filing date and the schedule, part and line. Copy every figure char-for-char. The card
prints the figure with its date ("on June 30, 2025, from the school's federal tax
filing (Form 990)"), because a 990 runs a year or more behind. A 990 figure and a
school-page figure from different years are never compared on the page. Charlotte Latin's
endowment ($60,947,874, June 30, 2025) was the first one (plan `addschoolglancelatin`).

## Step 3 — the research records

Write `source-material/school-at-a-glance/<slug>/<School> - School at a Glance - Official Site Research.md`:

- a provenance header (who, when, how: "read in Claude in Chrome on <date>");
- per theme, every fact as a quote copied char-for-char, with its page URL;
- **"Stated two ways"**: every figure the school prints differently on two of its pages
  (Charlotte Prep: 440, 425 and "around 400" students; Covenant Day: 1,030 and "more than
  1,050"; Cannon: "a dozen" and "14" bus routes). The live page that is most current wins,
  and the disagreement becomes a dev-only `verify` note. **Only when the gap would matter to
  a parent**, the cell's text also says what the school prints on each page ("The About page
  says 440 students; the admissions page says 425"), which is a fact about the school, not
  about our research. A trivial one stays a `verify` note alone
  (user, 2026-12-14: Country Day's 1,745 against 1,746 students, "its only off by 1 person
  count");
- **"Not found"** per theme, with the pages checked;
- **LEADs** (prior-year documents, snippets, flipbooks that would not read), marked not
  to be printed;
- internal notes under `## Method`.

If a gap is worth one more look (a handbook, the profile PDF, a flipbook), do one targeted
pass and record it as `### Second pass <date>` under `## Method`.

## Step 4 — re-verify what the cards would print

Re-open each page behind a printed figure (enrollment, ratio, class size, faculty figures,
re-enrollment, endowment, founding date, Head of School) and confirm it still reads the
same. Record it under `## Method` as `### Re-verification <date> (/school-at-a-glance)`.
If a value moved, the live page wins and the record says what changed.

## Step 5 — score the coverage: the go / no-go

Map the verified facts onto the cards. Print this table, **always with counts**:

| Card | What this school can fill (verified only) | Status |
|---|---|---|
| Tile row | tiles: n of 4 (enrollment, ratio, re-enrollment, alumni, then fill-ins) | — |
| Students & Campus | figures: n; not stated: m | at standard / thin / omitted |
| The Faculty | figures: n; not stated: m | … |
| Accreditation & Leadership | accreditors: n; leaders with a published role: n | … |
| The School's Finances | figures: n; not stated: m | … |
| History | dated milestones: n | … |
| *Added for this school* | each new cell, tile or card, with its figures | new |

**A card whose cells would all be NOT STATED is omitted**, never shipped as a row of
chips. Its gaps are reported to the user in Step 5, not printed.

**GO** when all four hold:

1. a total enrollment, or a student-to-teacher ratio, is published on a live page;
2. at least one accrediting body is named on a live page;
3. at least **three of the five** content cards hold at least one published figure or entry
   (four of six before Families Who Stay was removed, 2026-12-15);
4. **next-school mode only:** the school fills at least **60% of the thinnest shipped
   school's card count**, rounded up. Count it from the data files every run; never carry
   a number forward.

**NO-GO** otherwise. Say which test failed, with counts. **Before a NO-GO, offer one deeper
pass** (the profile PDF, the handbook, the annual report, every division page). A deep pass
that confirms the gaps is a useful result. Never soften a no-go.

## Step 6 — ask only what is the user's to decide (one round)

- **Proceed?** Show the GO / NO-GO with the table, and list every data point added beyond
  the design (no approval needed, but the user sees what is coming).
- **Figures stated two ways** where neither page is clearly more current: which to print.
- *(First school only, done 2026-12-14: the open questions in Step 8's first-build list.)*

Do not ask whether to add a data point. The user already said yes.

## Step 7 — design any new shape

If the school needs a **new card, a new kind of cell or a new tile shape** (not just more
cells in an existing grid card):

1. `list_files` on the design project (slug `61c27c59-5840-4642-8db0-3a225d662262`). If it
   fails, stop and ask the user to reconnect the Claude artifacts connector.
2. Read `project/School at a Glance Section.dc.html` (and the type's `SKILL.md` once per
   session), copy it, and draw the school's section with the new shape, using the app's own
   classes (`ls-grid`, `ls-cell`, `ls-entries`, `ls-code` and the dashed `data-tone="ns"`
   chip) and this school's own figures. Never use another school's numbers as filler.
3. Publish it as `project/School at a Glance Section - <School>.dc.html` with
   `publish_files` (mode `patch`), add it to `project/compat.json` → `pages` by inserting
   one entry into the raw file (keep `report` exactly as read), then `read_file` and
   `npm run design:verify` both files. See `.claude/docs/design-sync.md`.
4. Give the user the page's `#page-` link in the report.

More cells in an existing card or more history entries need no design
step.

## Step 8 — hand off to `/plan`

Invoke the `plan` skill with a brief carrying everything a fresh window needs:

- the slug, the research record and its re-verification date;
- the coverage table, the GO verdict with its counts, and every data point added beyond
  the design, with its source;
- the drafted wording for the tiles and every card (no section lead), each figure with its page;
- the dev-only `verify` notes (figures stated two ways, what could not be read);
- the LEADs, marked not to be printed;
- the design page(s): the approved section page, and any variant from Step 7;
- the user's decisions from Step 6, quoted with their date;
- the hard constraints above.

**Every plan, first or next school, must keep the data schema current.** `DATA-SCHEMA.md`
is generated, never hand-edited. The plan runs `npm run schema` after the data lands, then
`npm run check:schema` (also inside `npm run build`), and checks that the regenerated doc
shows the school in the area grid and **every data point added beyond the design** in the
area's section. A data point missing from the doc means the generator does not read it: fix
`scripts/gen_data_schema.mjs` in the same plan, never the doc. When the user's review of
the new school finds a bug and the fix is verified, check whether the doc needs a rule for
it (the review-bug rule in `CLAUDE.md`), and say so explicitly if it does not.

**Next-school plans must say:** two-phase (English first, then every locale in
`PROSE_TRANSLATED`); Phase 1 writes the school's data file and registers it, ingests the
research, adds the school's Compare cells if the area is on Compare, and adds no component
or CSS unless Step 7 drew a new shape; each grid card's cells are drafted in the order the
*Layout and order* section above sets (related figures side by side), and long history and
leadership lists are carried whole (they scroll); Phase 2 splices the school into the work files and
never re-extracts the topic, and re-captures the design project's section page (and
*Home*, whose document count moves; its area counts leave this section out). Verification: `npx tsc -b`, `npm run build`, the
plain-language check, a name check, real Chrome at 1280 light, 1280 dark and 390 with
every card open, and `audit:mobile` for the school.

**The first-build plan (Charlotte Country Day) had to cover the list below. DONE: plan
`addschoolglanceccd` (2026-12-14) built all of it; the user decided the area counts toward
the `/add-school` floor now and stays off Compare until its own plan. Kept as history, and
as the checklist for anyone rebuilding the area.**

- **The area itself:** topic slug `school-at-a-glance`, display name "School at a Glance",
  the card registry (`size`, `faculty`, `stay` (removed 2026-12-15), `governance`, `finances`, `history`, `ask` (removed 2026-12-15),
  titled as in the design), the types, and a data model where **a card's cells, tiles and
  entries are lists in the data file**, so a school can carry more or different data
  points without a component change. That is what makes the standing approval cheap.
- **Placement:** after the Welcome Video and before Latest News (user, 2026-12-14). In the
  side rail and the header chips it joins the top group with its own icon, between Welcome
  Video and Latest News, above the "Research areas" label (user, 2026-12-14; no new design
  drawing needed for this). Card deep links, `openFromHash`, `check:cardlink`, the active
  highlight while scrolling and the page-view guard must all still be correct.
  `audit:cardlink` and `audit:pageviews` must pass.
- **The NOT STATED chip** reused from Learning Support, and the `.sg-fig` figure style from
  the design page.
- **Chrome strings** in all ten locale catalogs (English-first, then Phase 2), card names
  in `en.json`, `scripts/card_link_names.json` updated.
- **Open decisions to put to the user at planning time:** whether the area counts toward
  the `/add-school` floor (`FLOOR_EXCLUDED_AREAS`) while only one school holds it; and
  whether and when it goes on Compare. The design band proposed five rows: enrollment,
  student-to-faculty ratio, average class size, faculty with advanced degrees, year
  founded. Compare rows are covered by the standing approval but need their own design
  page (*Compare Schools - School at a Glance*) first, and would put a K–8 school's column
  on Compare too (`COMPARE_K8_TOPICS`).
- **DATA-SCHEMA.md**, through `scripts/gen_data_schema.mjs`: the area in the §1 grid and
  §2–§3 card tables, its Compare rows in §4 if any, and its K–8 shape in §7. Because schools
  carry different data points under the standing approval, the generator must list **each
  card's data points per school** (label and which schools hold it, like the card-key
  tables), not only the card keys. That list is what `/add-school` and this skill's Step 1
  read to see what other schools carry. Then `npm run schema` and `npm run check:schema`.
- The `ingest-source-material` rules and this skill's Step 1 paths, updated to the area as
  built. `/add-school` already gives every new school this section once the area exists
  (its Step 6 brief); the first build confirms that its coverage table reads the area from
  `DATA-SCHEMA.md` and records the floor decision in `FLOOR_EXCLUDED_AREAS` if excluded.
- The full design-first loop's last step: re-capture *School at a Glance Section* (and
  *Home*, *Providence Day School*, *School Page (K-8)* if the page shape moved) from the
  built app.

`/plan` asks for the plan name and ends with the `/implement <name>` handoff. **Do not
commit** the research records; `/implement` commits them on its branch.

## Step 9 — `/implement`

The normal flow, with its adversarial review at the end of Phase 1. **Never deploy**
unless the user asks at that moment.

## Deliberately cannot

- Edit `src/**`, a locale catalog or any generated file.
- Use a third-party page, a search snippet or an archived page as evidence. The one
  exception is the school's own Form 990 read on ProPublica, for financials its site does
  not publish (Step 2b).
- Print a fact the research record marks LEAD or not found.
- Name a student, or carry a staff member's personal detail.
- Compare the school with another school on its own page.
- Build a new card shape without drawing it in the design project first.
- Limit a school to the design's cells: the user asked for more, not less.
