---
name: pdrevamp
title: Providence Day website revamp — repoint every citation, fix the moved news board, refresh every card the new site changed
status: implemented
phases: 2
created: 2026-12-03
branch: feat/pdrevamp
prs: [551]
---

# Providence Day website revamp — repoint every citation, fix the moved news board, refresh every card the new site changed

## Goal

Providence Day rebuilt its website in late 2026 (still Finalsite, a new theme and a new URL
tree). This plan brings the app back in line with that site: the Latest News board URL
(the live section currently shows "Latest news is unavailable right now"), 33 page URLs we
cite that now 404, five facts the new site states differently, a dozen facts the new site no
longer publishes (kept, year-tagged, with a verify flag), the 2027–28 admissions cycle,
2026–27 arts season and Global Studies Diploma rules the new pages carry, and one approved
addition: where the Class of 2026 enrolled, college by college, from the school's own
infographic. It works when every
Providence Day citation in `src/data` resolves on the new site, the research records say
what moved, the English cards read true against the pages as read on 2026-12-03, and the
nine prose locales follow.

## Context

**The scan.** Every page was read on 2026-12-03 in the user's Chrome (the Claude in Chrome
extension), because `www.providenceday.org` and `summer.providenceday.org` now answer every
scripted client — `curl`, and the news relay Worker — with HTTP 403 and
`cf-mitigated: challenge` (a Cloudflare managed challenge). Page text came from same-origin
`fetch()` calls in an open tab; stat-tile values were read from the rendered DOM
(`.fsElementStatValue`), because the tiles are filled client-side. **`/implement` must
confirm every URL and every quoted sentence in a browser, never by fetch.** Load the Chrome
tools with one `ToolSearch` call (`select:mcp__claude-in-chrome__tabs_context_mcp,…navigate,
…javascript_tool,…get_page_text,…tabs_create_mcp,…tabs_close_mcp`), open a tab on the
school's site, and read pages with `fetch()` from that tab or by navigating to them. Keep
requests ~2.5 s apart: four parallel fetches hit a 429 "Just a moment" page within 20 requests.

**The record of the scan is staged, uncommitted, in the working tree** (nine new
`source-material` files, listed under *Source material*). `/implement` carries them onto its
branch and ingests them (step 7). **Other files are also modified in the working tree and
are NOT part of this plan** — leave them alone and stage explicit paths only:
`source-material/after-school/charlotte-prep/…Program Overview.md`,
`source-material/after-school/gaston-day/…Rates 2026.md`,
`source-material/international-travel/davidson-day/…Source URLs.md`,
`source-material/sports/{cannon,carmel-christian,charlotte-country-day,charlotte-latin,providence-day}/…`
and `.claude/plans/consistency7-data/` belong to another session's consistency round.

**What moved** (full map with statuses in
`source-material/news/providence-day/Providence Day - News - Website Revamp and URL Map 2026-12.md`;
`/implement` reads it first):

| Old | New |
| --- | --- |
| `/about/pd-communications/news-media` (the news board) | `/pd-communications/news-media` — same Finalsite structure (board 90, `article[data-post-id]`, `time[datetime]`, `img[data-image-sizes]`) |
| `/about/pd-communications/news-media/post/~board/news-media/post/<slug>` | `/pd-communications/news-media/post/~board/news-media/post/<slug>` (same slug, no redirect) |
| `/about/pd-communications/podcast-from-the-horses-mouth` | `/pd-communications/podcast-from-the-horses-mouth` |
| `/admissions/tuition-and-financial-assistance` | `/admissions/tuition` |
| `/admissions/why-providence-day` | `/admissions/whats-special-about-providence-day-school` — **content gone** (one paragraph; the figures it carried are not on the new site) |
| `/lower-school` · `/middle-school` · `/upper-school` | `/academics/lower-school` · `/academics/middle-school` · `/academics/upper-school` |
| `/the-pd-difference/academics` | `/academics` (PD Passport now has its own page, `/the-pd-difference/global-education/pd-passport`) |
| `/the-pd-difference/arts` · `/<division>/arts` | `/arts` · `/arts/lower-school-arts` · `/arts/middle-school-arts` · `/arts/upper-school-arts` |
| `/upper-school/college-guidance` · `/fs/pages/2728` · `/fs/pages/2727` | `/the-pd-difference/college-guidance` · `…/college-guidance/college-acceptances` · `…/college-guidance/college-admission-representatives` |
| `/global-studies-diploma` · `/<division>/global-education` · `/about/global-education` | `/the-pd-difference/global-education/global-studies-diploma` · `…/global-education/{lower,middle,upper}-school-global-education` · `/the-pd-difference/global-education` |
| `/upper-school/ideas` | `/the-pd-difference/innovation-technology/upper-school-ideas` |
| `/lower-school/extended-day` · `/middle-school/clubhouse` | `/admissions/after-school-options/extended-day-tk-5` · `/admissions/after-school-options/clubhouse` |
| `/about/freedom-school` | `/community-impact/freedom-school-clone` |
| `/philanthropy` · `/philanthropy/endowment` · `/philanthropy/donor-recognition` | `/community-impact/give-to-pd` · `…/give-to-pd/endowment` (**content reduced**: no total, no named funds) · `…/give-to-pd/donor-recognition` |
| `/the-pd-difference/leadership/strategic-framework` · `/the-pd-difference/equity-inclusion-and-belonging` | `/about/leadership/strategic-framework` · `/community-impact/equity-inclusion-and-belonging` |
| `/calendars` | `/calendar` |
| `/academics/student-services` · `/the-pd-difference/get-involved/friends-of-the-arts` · `/switzerland-2026-ms` · `/france-2026-us` · `/iceland-2026-us` · `/japan-2026-us` · `/about/equity-inclusion/2022-annual-report…` | **gone, no replacement** |
| pdschargers.com `/wellness-center-sports-weight-room/`, `/football-coaches/`, `/teams/…`, `/providence-day-athletic-facilities/`, `/2025/04/17/…signing-ceremony/` | 404 on the (unchanged) athletics site; `/athletic-facilities/` is live |

Still live and unchanged: `/admissions`, `/admissions/admissions-process`,
`/around-campus/transportation`, `/performances-and-awards`,
`/the-pd-difference/global-education` (rebuilt), `…/global-map`, every `/uploaded/…` PDF,
`/cf_news/view.cfm?newsid=…`, the 2026–27 School Profile resource id `6dd20b2d-…`,
`summer.providenceday.org` (still the 2026 brochure and planner; session pages 404 until the
2027 edition the brochure promised for December), `www.pdschargers.com` (not part of the
revamp) and `https://www.providenceday.org/` itself (`brands.ts` homepage, welcome video).

**Wayback captures for pages that are gone** (HTTP 200, CDX, 2026-12-03), for citations that
must keep an archived source:
`/upper-school/college-guidance` 20260209234545 · 20260421195455 · 20260609115820 ·
`/lower-school/extended-day` 20260813064238 (and 20260119, 20260316, 20260421) ·
`/upper-school/arts` 20260721164234 · `/philanthropy/endowment` 20260516134136 (and
20260421204801, 20260119123258) · `/the-pd-difference/get-involved/friends-of-the-arts`
20260721163632 · `/iceland-2026-us` 20261006012436 · `/france-2026-us` 20261006012638 ·
`/about/pd-communications/news-media` 20250517163542. **None exist** for `/japan-2026-us`,
`/switzerland-2026-ms`, or any 2026 state of `/admissions/why-providence-day` (its last capture
is 20250517165337, before the Class of 2025 figures). Form:
`https://web.archive.org/web/<timestamp>/https://www.providenceday.org/<path>`.

**The news relay is a separate, bigger problem.** The Worker gets `Upstream returned 403`
for the new board. The same challenge now answers cannonschool.org, charlottelatin.org,
charlottechristian.com, davidsonday.org and covenantday.org (403 to curl and to the relay on
a cache MISS, 2026-12-03); Cannon's live section rendered only because the relay answered
`X-News-Cache: HIT`. The 3-hour edge cache is what keeps those sections alive. Step 2 fixes
Providence Day's URL (the parser needs no change: structure verified identical, and
`preview()` reads the first substantive `<p>`, not the now-boilerplate `og:description`), but
the section cannot render until the relay can pass the challenge. That is **out of scope**
here and needs its own plan (suggested name `newsrelay`); see *Out of scope*.

**Where the five comparison reports live.** The scan compared the new pages against every
Providence Day data file, area by area; the findings are folded into the steps below with
`file:line` references, which `/implement` re-greps (lines drift). The site's own pages
disagree with each other on four counts — AP courses offered (30+ / 31 / 29; department tallies
and the 2026–27 Course of Study say 30), faculty with the Global Educator Certificate (60 vs
64), countries of family origin (73 vs the EIB page's 72), Middle School capstone partners
(11 vs 12) — and the 2026 College Decisions infographic says 30 athletic commitments where
the profile and the admissions tile say 31. Those are recorded as verify flags, never
reconciled.

**Nearest precedents.** `pdprofile` (PR #442) for a Providence Day College Support refresh
carried to nine locales by figure substitution; `citeurls` for URL-only citation work;
`ncrefresh` *Implementation notes* for the Phase 2 figure-substitution method;
`.claude/skills/add-school-news/SKILL.md` for the news-board diagnosis path.

## Decisions

- **URL fields are link targets, not prose.** `url`/`sourceUrl` strings are classified "link
  target" by `scripts/i18n_fields.mjs`, so a URL swap touches no overlay. Only the prose
  edits in steps 4–6 need Phase 2.
- **Research records keep their dated rows; each affected `.md` gets a `## Method`
  re-verification entry dated 2026-12-03** listing old → new, rather than a silent rewrite —
  except plain "Sources & Where to Verify" lists, which are updated in place (they are what a
  reader follows). `src/content` chunks regenerate from the records on ingest; the six
  PDF-derived chunks (after-school, the-arts) keep old URLs because their PDFs are gitignored —
  accepted, and generic prose is suppressed on every school page but financial-aid anyway.
- **A figure the school no longer publishes stays, year-tagged, with a verify flag** (the
  ~21% of families on aid; the endowment total, named aid funds, $13,695 average grant from the
  still-live Report on Philanthropy PDFs). Parent-facing text says what the school
  *published* and when; the dev-only flag says the page is gone. Nothing is nulled on Compare.
  **The one exception (user, 2026-12-03): the Class of 2025 "249 colleges / 39 states / 6
  countries" and "$23M+ merit offers" figures are removed**, from the tile, the subhead, the
  scholarships chip and the research-record restatements that feed the chunks — no live or
  archived page carries them. The 2025–26 profile's own "over $20 million in scholarships"
  may stand in for the chip if a dated scholarship line for the Class of 2025 is wanted.
- **The school's own page beats our computation (user, 2026-12-03).** The counselor ratio
  becomes the school's "approximately 35 students per graduating class" (`~35:1`) on the
  card and on Compare, with our computed ~36 (179 ÷ 5) kept only in the verify flag and the
  qualifier's second sentence.
- **Countries of family origin: 73**, citing `/admissions` and the Global Education page; the
  EIB tile's 72 ("countries represented on campus") goes in a verify flag. GSD recipients:
  `375` flat (every live page agrees; the tilde carried a conflict that no longer exists).
- **One approved UX change (user, 2026-12-03): a "Where the Class of 2026 enrolled" block**
  on the Where Graduates Go card, from the 2026 College Decisions infographic — the per-college
  matriculation list with counts, grouped the way the school groups it (North Carolina ·
  Southeast · Northeast / Mid-Atlantic · Midwest · Southwest / West · International), with the
  class size (176) and "77 colleges in 24 states" as its header line. Per the hard rule it is
  designed in Claude Design first (step 5c-ii), built to that design, and re-captured after
  (step 9b). It is an optional field on the existing `Outcomes` type, so every other school
  omits it and renders exactly as today. Nothing else adds a tile, card, row or section: "218
  colleges offering acceptances · Class of 2026" replaces the removed "249" tile
  like-for-like, and "70% of Early Decision applicants accepted" goes into the subhead.
- **"Mamma Mia!"** is printed with the show's real title; the page's "Mama Mia" spelling goes in
  a verify flag. The page's audition window ("November 30 - November 2, 2026") is a typo and is
  not copied.
- **The club count blends two of the school's own pages (user, 2026-12-03).** `77` came from
  the official 2025–26 Upper School Club List; the rebuilt site's Upper School IDEAS page is a
  live page that names two clubs the list does not (LEGO League, Females in Finance). Both are
  added with that page as their source, and every place that states the count or its category
  breakdown is updated together so `check:consistency` and a reader see one figure: 79.
- **Student names.** The Past Performances page and the global map name students. The staged
  records withhold every one; the plan, commits, PR and any browser transcript carry none.
- **The relay challenge is not solved here**, and the Providence Day URL fix ships even though
  the live section will stay in its error state until it is. Fixing the URL is still right.
- **Summer Programs: no change.** Re-check `summer.providenceday.org/dates-rates` later in
  December for the 2027 brochure; the 2027 session slugs (`session-1-june-1-4` … `session-9-
  july-26-30`) are already linked but 404.
- Single-word name `pdrevamp`; branch `feat/pdrevamp`.

## Approvals needed

- **Given (user, 2026-12-03):** the "Where the Class of 2026 enrolled" block on the Where
  Graduates Go card is UX-approved. The Claude Design step before the build and the re-capture
  after it are written into the steps and are not optional. If the Claude Design MCP is not
  connected when `/implement` reaches step 5c-ii, stop and ask the user to reconnect
  (`/design-login`); the data-only steps may go ahead meanwhile.
- **Decided (user, 2026-12-03):** counselor ratio `~35:1` (the school's figure); the Class of
  2025 "249 colleges / $23M" figures are removed.
- **Decided (user, 2026-12-03):** LEGO League and Females in Finance join the club catalog,
  because a live school page names them — the Upper School IDEAS page
  (<https://www.providenceday.org/the-pd-difference/innovation-technology/upper-school-ideas>,
  club table with advisors, read 2026-12-03). The Compare count moves 77 → 79 and its
  qualifier names both sources. **None pending.**

## Source material

Written during planning, **uncommitted**, ingested in step 7 (`ingest-source-material`):

- `source-material/news/providence-day/Providence Day - News - Website Revamp and URL Map 2026-12.md` — the board move, parser verification, relay diagnosis, the full URL map, every stat tile by page, the school's internal inconsistencies (not rendered: `news` is not a topic).
- `source-material/admissions/providence-day/Providence Day - Admissions - Process Page 2027-28 Cycle.md` — 2027–28 deadlines per band, assessments, team, deposit, tiles.
- `source-material/financial-aid-tuition/providence-day/Providence Day - Financial Aid and Tuition - Tuition and Endowment Pages 2026-12.md` — tuition page, Clarity, endowment page (reduced), giving history, donor levels, transportation re-read. **Everything sits under `## Method` on purpose**, so it renders no new card in the financial-aid area (the one area whose generic prose still renders).
- `source-material/after-school/providence-day/Providence Day - After School - Extended Day and Clubhouse Pages 2026-12.md` — both pages and the 2026–27 fee sheet (Google Doc, same id as before).
- `source-material/college-support/providence-day/Providence Day - College Support - College Decisions 2026 and Guidance Page.md` — guidance page, grade-by-grade program, acceptances page key (178 bold, same list), the infographic transcription (176 members, 77 colleges, 24 states, 218 acceptances, 70% ED, 30 commitments, 106 AP Scholars, 66 lifers, 23 GSDs, 82%; most-represented strip; matriculation list with counts).
- `source-material/the-arts/providence-day/Providence Day - The Arts - 2026-27 Season and Awards Page.md` — landing claims, 2026–27 season, staff, Blumey/NCTC tables with names withheld.
- `source-material/international-travel/providence-day/Providence Day - International Travel - Global Studies Diploma and Global Map 2026-12.md` — GSD page (eligibility, credits, 2025 guidelines, competencies, tiles), PD Passport, the global map by category with no names.
- `source-material/student-clubs/providence-day/Providence Day - Clubs - IDEAS Clubs and Division Pages 2026-12.md` — IDEAS club table, DES, certifications, Build a Boat, LS/MS clubs and tiles.
- `source-material/course-offerings/providence-day/Providence Day - Course Offerings - Department Course Counts 2026-27 Site.md` — the eight department tallies (AP sum 30) and the three AP tiles.

Sources: the school's own pages, all listed with URLs inside each record. No third-party
source was used for a school fact.

## Out of scope

- **The Cloudflare challenge on the news relay** — a site-wide outage in the making for every
  Finalsite school (Providence Day, Cannon, Latin, Christian, Davidson Day, Covenant Day, and
  presumably Country Day, Catholic, Gaston Day's athletics site — the last three not re-tested).
  Needs its own plan (`newsrelay`): options to evaluate there are Finalsite RSS/feed endpoints,
  a Cloudflare Browser Rendering fetch from the Worker, and a longer edge cache with
  stale-while-error. Header spoofing is not an option (the harness refused it; the sites' bot
  policy is theirs to set).
- Other schools' citations; the Summer Programs 2027 brochure; reading the four EIB division
  sub-pages for affinity-group names (a lead, recorded); the Learning Support area (Providence
  Day is a NO-GO there); Sports beyond the six dead athletics-site links; the podcast
  episode table.

## Steps

### Phase 1 — English

1. **Branch and carry the staged research.** `git checkout -b feat/pdrevamp` from a fresh
   `main`. `git add` the nine files under *Source material* by explicit path. Confirm with
   `git status --short` that none of the other session's modified files is staged.

2. **Fix the Latest News source.** In `src/lib/news/sources.ts` set both `boardUrl` and
   `indexUrl` for `'providence-day'` to `https://www.providenceday.org/pd-communications/news-media`
   and rewrite the comment (user-confirmed 2026-08-27 URL; moved by the school's late-2026
   rebuild, re-verified 2026-12-03; structure unchanged). The parser
   `src/lib/news/parsers/providence-day.ts` stays as is; update its header comment's
   "verified" line and TRAP 2 to say `og:description` is now "News Post - Providence Day
   School" (still boilerplate, still unread). Append a `## Re-verification 2026-12-03` section
   to `source-material/news/providence-day/Providence Day - News - News Board Structure.md`
   pointing at the revamp record. In `.claude/skills/add-school-news/SKILL.md` (the model URL
   near line 347) update the Providence Day board URL and add one line that a school's
   rebuild can move the board without changing its markup. Verify in Chrome (not by fetch):
   open the new board URL, run in the tab
   `document.querySelectorAll('article[data-post-id]').length` → 10, and
   `article.querySelector('time[datetime]')` present on the first article. Then probe the relay
   with `curl 'https://news.charlotteschoolinsights.com/?url=https%3A%2F%2Fwww.providenceday.org%2Fpd-communications%2Fnews-media%2F'`
   and record the answer in the PR: `200` means the section will render; `Upstream returned 403`
   means the challenge still stands and the section keeps its error state by design.

3. **Repoint every dead citation in `src/data` (URL-only; no overlay impact).** Use the map
   above. Constants first, then the inline URLs:
   - `src/data/admissionsPrograms/providence-day.ts:501` tuition URL.
   - `src/data/afterSchoolPrograms/providence-day.ts:123,234,430` (Extended Day), `:127,238,434`
     (Clubhouse), `:242` (tuition). `:119,482` (After School Options landing) stay — the page is
     live, now a stub whose only children are the two program pages.
   - `src/data/financialAidReports.ts:1720,1760,1809,1851,1928,1967` (tuition), `:1760,1967`
     (Extended Day, Clubhouse), `:1888,1967` (endowment → `/community-impact/give-to-pd/endowment`;
     donor recognition → `…/give-to-pd/donor-recognition`), `:1967` (strategic framework).
   - `src/data/collegeSupportPrograms/providence-day.ts:426` `GUIDANCE`, `:427` `ACCEPTANCES`,
     `:428` `REPS`, `:429–430` `ROAD_AHEAD` (drop `/about`), `:817` IDEAS page, `:901` Student
     Services → `{ label: 'Upper School — counselors and learning specialists (staff list)', url: 'https://www.providenceday.org/academics/upper-school' }`,
     `:780` Why Providence Day → see step 5c.
   - `src/data/artsPrograms/providence-day.ts:23–26` `PD_ARTS`/`PD_US`/`PD_MS`/`PD_LS`; `:265,:320`
     news posts (drop `/about`); `:28–29` `PD_FOTA` → the Wayback capture
     `https://web.archive.org/web/20260721163632/https://www.providenceday.org/the-pd-difference/get-involved/friends-of-the-arts`
     labelled "Friends of the Arts (Wayback, Jul 2026 — page removed in the 2026 rebuild)".
   - `src/data/clubsPrograms/providence-day.ts:28` `EIB`, `:33–48` the four news-post constants
     (drop `/about`), `:35` `FREEDOM_SCHOOL`, `:41` `WHY_PD` → see step 5h.
   - `src/data/courseOfferings.ts:103` `sourceUrl` → `/academics/lower-school`.
   - `src/data/internationalTravel/providence-day.ts:26–28` `LS`/`MS`/`US`, `:29` `ADM` (see 5i),
     `:30` `ACAD` → `/academics` plus a new `PASSPORT` constant (`…/global-education/pd-passport`)
     cited for the PD Passport sentence, `:31` `GSD`, `:36` `ENDOW` → keep the name but point at
     `https://web.archive.org/web/20260516134136/https://www.providenceday.org/philanthropy/endowment`
     labelled "Endowment (Wayback, May 2026 — the rebuilt page lists no funds by name)", `:37`
     `STRATEGY`, `:38` `CALENDAR` → `/calendar`, `:40–47` `LS_NEWS`/`PD_NEWS` prefixes (drop
     `/about`; the derived constants follow), `:48` `PODCAST`, `:49` `UPPER`, `:59–62` the four
     trip pages → Iceland and France to their Wayback captures (`20261006012436`,
     `20261006012638`, labelled "… (Wayback, Oct 2026)"); Japan and Switzerland keep their labels
     with " (page taken down after registration closed; transcribed 2026-10-12/18)" appended and
     no live URL — cite the research record date in the label, the way the module's README allows
     for a page that is gone.
   - `src/data/sportsPrograms/providence-day.ts:619` wellness-center link: replace with
     `https://www.pdschargers.com/athletic-facilities/` if that page carries the weight-room
     facts (read it in a browser); otherwise keep the label with "(page removed)" and the Wayback
     capture if one exists.
   - `src/data/metricValues.ts` has no Providence Day URL to change (checked).
   Then `grep -rn -F -f <dead-url list> src/data src/lib` must return only `web.archive.org` lines.

4. **Research records: Method entries and source lists.** For each file below, append a
   `## Method` (or extend the existing one) entry headed `Re-verification 2026-12-03` listing
   old → new for the URLs that file cites, and update the plain "Sources & Where to Verify"
   lines in place: admissions `Grade-by-Grade Application Plans.md:30`, `Live Process Page
   Refresh.md:36`; after-school `Pricing.md:29–33` (and relabel line 30 to "Official 2026-27
   Extended Day Schedule and Monthly Fees (Google Doc)" so it no longer starts with a digit —
   `scripts/build_site_content.py` `_URL_WRAP` (lines ~50–70) glues a URL to a following line
   that starts with a digit, which is why the rendered Pricing chunk shows
   `…/extended-day2026-27 Extended Day…`), `Redesign Research 2026.md:305–311`; financial-aid
   `Transportation 2026-27.md:36`; college-support `Redesign Research 2026.md` (lines 21–23,
   220–224, 341–345, 586–590, 722–728, 870–875, 974–980, 1003, 1011, 1037) and `School Profile
   2026-2027.md:14,34,715`; the-arts `Arts Redesign Deep Research.md` (its Sources list, lines
   602–611, in place; the inline cites via the Method entry); student-clubs `Clubs Redesign Deep
   Research.md:83,116,127,140,175–177,231` and `Middle School Clubs Web Check 2026.md:5`;
   course-offerings `Curriculum Guide.md:24–28,336` and both `Full Descriptions` files
   (`2026-2027.md:12–13,29–30`; `2025-2026.md:32–33`); international-travel `Source URLs.md`
   (lines 27–51, 157–159, 190–195, 224–249, 288) plus the two 2027 trip records (one line each:
   the live page is gone; the transcription is the record); summer `Camp Catalog.md` Method
   (site unchanged 2026-12-03; 2027 edition not yet posted; the 2027 session slugs are linked but
   404). Keep every student-name withholding as it is.

5. **Card edits — facts the new site changed or dropped.** (Prose; Phase 2 applies.)
   a. **Admissions** (`src/data/admissionsPrograms/providence-day.ts`): add the Grades 1–12
      contracts deadline — deadline rows `:200,:301` gain `{ value: 'Apr 16, 2027', label: 'contracts due at noon' }`
      (or fold into the decision row), checklist `due` `:288,:389` `'After Apr 9, 2027'` →
      `'Apr 16, 2027'` with "Due at noon; the deposit is credited toward tuition", comparison
      cells `:433–434` → `'Apr 9, 2027, 4:00 p.m. → contracts Apr 16, noon'`. TK/K Classroom
      Visit step `:115–120` and checklist `:174–178`: "held on the calendar's two Classroom Visit
      mornings — Jan 23 and Jan 30, 2027, 8:00 a.m.–12:00 p.m." Financial-aid deadline: the
      rebuilt tuition page prints no date — `:397` and `:477` "by **Jan 22**" → "by the school's
      financial-aid deadline (the rebuilt tuition page no longer prints it; confirm with the
      business office, 704-887-7023)", plus a `kind: 'verify'` flag recording the last-published
      dates (Sep 2026 page: Jan 22, 2027 new / Nov 13, 2026 current; Jul 2026 page: Jan 23 / Nov 1).
      The TK/K sequencing quote `:112` ("Application MUST be submitted prior to scheduling the
      Readiness Screening") and its echoes `:92,:141,:171`: confirm on the live TK–K tab in a
      browser; if absent, reword to the published facts (three assessments due by Feb 1; apply by
      Jan 2 to be scheduled for the Jan 23/30 visits) with a verify flag. Provenance strings
      `:490,:496,:509` → "checked against the live site Dec 2026", "live admissions calendar for
      the 2027–28 application cycle", "Retrieved Aug 2026, re-verified Dec 2026".
   b. **Financial aid** (`src/data/financialAidReports.ts`, Providence Day block ~1671–1975):
      the ~21% stat `:1823` and box `:1839` → "the school's tuition page, as last published Nov
      2026 — no year and no denominator stated; not on the rebuilt page", same wording in the
      Compare qualifier `src/data/metricValues.ts:1385–1388`, plus a verify flag; `~21%` stays
      at `metricValues.ts:1370`. fa-merit `:1864–1886`: cite the live Report on Philanthropy PDFs
      for the named aid funds and the $13,695 / $3,683,971 figures (they always came from
      there), add a verify flag that the rebuilt endowment page names no fund, add the
      endowment page's "more than forty endowed funds" and "Student Aid Fund starts at $250,000"
      to the existing stat labels (no new tile). fa-trend box `:1947`: append "The school's
      giving history says the Charging Forward Campaign (concluded December 2018, more than
      $27.8 million) 'doubled the school's endowment.'" Beyond Tuition grid `:1736`: add
      `{ label: 'Activity (late) bus, new fall 2026 · no rate', status: 'unpriced' }` and update
      `componentsTitle` / `componentsAside` / `componentsNote` (`:1727–1728,:1752`) to 21
      components, 11 unpriced (52%) together — `check:consistency` R-rules gate these; append to
      `componentsNote` "The school says financial assistance 'may be available for some of these
      additional costs.'"; add "What does the Fall 2026 activity bus cost?" to `questions`
      (`:1952–1963`). Optional: Clarity support line and Spanish guides in the fa-engine box `:1793`.
   c. **College Support** (`src/data/collegeSupportPrograms/providence-day.ts`): counselor
      ratio — `metricValues.ts:1059` `'~35:1'` with comment "SCHOOL-PUBLISHED — College
      Guidance page, 2026-12-03: 'approximately 35 students per graduating class'; 179 ÷ 5
      computes to ~36", qualifier `:1081` → "About 35 students per college counselor in each
      graduating class, the school's own figure. Its 179 seniors over five counselors computes
      to about 36. A lower ratio means more counselor time per student."; `:632` headline and
      `:636` tile (`'~35:1'`, "students per counselor per graduating class — the school's
      figure"), `:922`, `:941`, verify flag `:719` (keeps the ~151:1 all-grades note as ours). The "six mechanics"
      list `:700–710` is no longer on the page: drop "the school's own published list, verbatim"
      and present the page's Programs list instead, citing the 2026-06-09 Wayback capture of the
      old guidance page for the six-item wording if it is kept. `:685` 10th grade → `'PreACT in
      October (from 2025). Optional 1:1s begin.'` (the page lists no 10th-grade PSAT); `:678` →
      "assigned after January's First Year Focus". `:851` "class of about 178" → "class of 176
      (the school's Class of 2026 count)", 84% SAT and 97% ACT. `:868` "Claire Bell" → "Michele
      Mobley" (Upper School counselor, 2026–27 page). Outcomes `:741–760`: replace the `'249'`
      tile with `{ value: '218', label: 'colleges and universities offering acceptances to the Class of 2026' }`;
      **delete** the subhead sentence "The Class of 2025 was accepted at a school-record 249
      colleges across 39 states, DC and 6 countries" and the scholarships chip `'$23M+ merit
      offers · Class of 2025'`, and the `:780` Why Providence Day source line (user decision; no
      live or archived page carries them — also strike the restatements in `Redesign Research
      2026.md:358,368–369,435,588,725,977,1009` by a Method note, so the regenerated chunk stops
      repeating them); the subhead becomes "The Class of 2026 — 176 graduates — enrolled at 77
      colleges in 24 states, and 70% of its Early Decision applicants were accepted. The profile
      says 100% of graduates attend four-year colleges, yet its 2023–2026 list bolds Central
      Piedmont Community College as enrolling. Here the 383-institution list is scored against
      current U.S. News tiers." Verify flags: 30 vs 31 athletic commitments (`:798`), 753 / 91% / 31 AP
      live tiles vs the profile's 754 / 94% / 30 (transcript card), Stevenson University (extend
      `:770`). Enrich within existing fields: `reach` `:711–715` "almost 100 years of combined
      experience" and "more than 50 campuses" as the Director's statement; `mechanicsNote`
      `:709–710` the extra programs (grade-level coffees, PSAT-scores program, Senior Application
      Workshop, Gap Year Fair in winter); edge lever `:796` "industry certifications (Stratasys
      3D printing; LEED) and an entrepreneurship micro-credential the school says is coming";
      `:795` "Global Leadership" → "Advanced Global Leadership Capstone". Role prose `:868–876`
      from the dead Student Services page: keep with a verify flag or trim to names and titles.
   c-i. **"Where the Class of 2026 enrolled" — the data.** Add to `Outcomes` in
      `src/data/collegeSupport.ts` an optional, documented field:
      `enrolled?: { classLabel: string; headline: string; groups: { region: string; items: { name: string; count: number }[] }[]; note?: string }`
      (new exported types `EnrolledGroup` / `EnrolledList`, declared *before* any non-exported
      type so `gen_data_schema.mjs` does not swallow them — memory
      `schema-gen-bare-type-swallows-union`). Fill it for Providence Day from the staged record
      `Providence Day - College Support - College Decisions 2026 and Guidance Page.md`
      (`classLabel: 'Class of 2026'`, `headline: '176 graduates enrolled at 77 colleges and universities in 24 states'`,
      six groups in the school's order with every college and count as printed, `note`: "From
      the school's College Decisions 2026 infographic; counts are where graduates enrolled, not
      acceptances. The most-represented destinations are UNC Chapel Hill (18), Clemson (11) and
      NC State (8)."). Re-read every count from the image in a browser before typing it — the
      record was transcribed from screenshots — and assert the counts sum to 176. No student is
      named. Update `scripts/gen_data_schema.mjs` so DATA-SCHEMA documents the field (the
      `outcomes` card paragraph near line 646: "an optional `enrolled` block holds the school's
      own matriculation list with counts for one named class; it is never described as the
      acceptance list"), then `npm run schema && npm run check:schema`.
   c-ii. **Design it first in Claude Design.** Call `list_projects`. If the Claude Design MCP is
      not connected, stop and ask the user to reconnect (`/design-login`); never use an Artifact
      canvas. In project *Charlotte School Compare Website Design*
      (`5da24575-40bf-4787-8934-0fadfc56059f`), edit **`College Support Section Redesign.dc.html`**
      (the Where Graduates Go card): add the enrolled block **after the acceptance list and before
      the scholarship band**, with a section heading (chrome: "Where the Class of 2026 enrolled",
      the class label interpolated), the headline line, six region columns that wrap to two then
      one at phone width, each college with its count as a small figure, and the note beneath in
      the card's existing note style. Show 1280 px and 390 px. Keep every other card untouched.
      Write path and limits: `.claude/docs/design-sync.md` and memory `claude-design-write-path`.
   c-iii. **Build it.** In `src/components/CollegeSupport.tsx` render `data.enrolled` between
      `<CollegeList>` (`:681`) and the scholarships band (`:684`), only when present. The heading
      is chrome: add `sections.whereClassEnrolled` ("Where the {{classLabel}} enrolled") to
      `src/locales/en.json` (and in Phase 2 to the nine other catalogs). `check:chrome` cannot see a
      new chrome key (see Implementation notes); check it directly in all ten catalogs. Region names and the note are data
      (prose, Phase 2 overlay); college names are identifiers (kept English, like the acceptance
      list). The block gets no card deep link of its own (it is inside Where Graduates Go, so
      `check:cardlink` is unaffected) and no kicker. Grid tracks use `minmax(0, 1fr)`.
   d. **After School** (`src/data/afterSchoolPrograms/providence-day.ts`): `:280` → "A drop-in
      spot for every registered Middle Schooler, every school day, with no daily sign-up. Once
      registered, students may **sign themselves in and out** for practices, games, music lessons
      and rehearsals." (`Redesign Research 2026.md:168` likewise). "Nationally recognized"
      (`:27`, `:441`) is not on the rebuilt Extended Day page: reword to the page's own words
      ("an enriching experience … nurturing relationships, flexible scheduling") or keep with a
      verify flag citing the 2026-08-13 Wayback capture. Every fee, hour, location, staff name
      and policy was confirmed; nothing else changes.
   e. **The Arts** (`src/data/artsPrograms/providence-day.ts`): season to 2026–27 — `:116`
      "2026-27: The Women of Lockerbie (Oct 23–25, 2026) — the fall one-act doubles as the NCTC
      one-act entry. Recent: The Crucible (2025), Psycho Beach Party (2024), Radium Girls (2023).";
      `:122` "2026-27: Mamma Mia! (Apr 15–17, 2027), auditions the prior December. Recent: Sweet
      Charity (2026), Peter Pan (2025), Freaky Friday (2024), Once Upon a Mattress (2023), Xanadu
      (2022)." + verify flag on the page's spelling; `:52` LS musical "2026-27: "Jungle Book",
      Oct 2–3, 2026"; `:60` MS musical "2026-27: "Footloose: Youth Edition", Feb 5–6, 2027".
      Friends of the Arts (`:36,:88–90,:128`): keep, with a verify flag that the page was removed
      in the 2026 rebuild. `:298–301` "month-long run": verify flag (the page now says "Coming
      Soon"). Optional: the 2026–27 festival calendar in `:250`. Blumey ledger, NCTC list,
      landing claims, staff, `3 AP arts`, `6 ensembles` all confirmed — no change.
   f. **Student Clubs** (`src/data/clubsPrograms/providence-day.ts`, `clubCatalog.ts`,
      `clubClusters.ts`): `:148,:158` delete the "over 30 student-run service clubs" sentence and
      its Why Providence Day source (no live page repeats it); `:57–59` Tyrone Jean →
      "Assistant Head of School for Community & Belonging" and restate the EIB staffing from the
      live page (read the full staff block in a browser; the capture truncated after Ashli
      Summerville, one associate director visible, "Chief Diversity Officer" gone); `:81–85`
      Lower School affinity spans → grades 3–5 (founding years stay from the archive); gap flag
      `:98–101` (dev-only) → the EIB tile now counts "25 affinity and alliance groups", names
      still unpublished on the landing. `clubCatalog.ts:243–247` Lower School → the four named
      clubs (Kaleidoscope 3–5, Affinity Groups 3–5, Science Olympiad 4–5, Battle of the Books 5)
      plus Extended Day enrichment, tag `School-reported`; `clubCatalog.ts:239–242` Middle School
      → "the school counts 25 Middle School clubs and affinity groups (2026–27 tile); no roster is
      published". `clubClusters.ts:78–84` STEM note → Build a Boat "won the overall title at the
      Whitewater Center's Build Your Own Boat Festival two years running (undated on the page,
      read Dec 2026)". **LEGO League and Females in Finance join the catalog** (`src/data/clubCatalog.ts`, the
      Providence Day block ~135–250): `{ name: 'LEGO League', cat: 'comp', note: 'Robotics-league team run through IDEAS' }`
      in the competitive group and `{ name: 'Females in Finance', cat: 'interest', note: 'Finance club for girls, advised by the IDEAS finance teacher' }`
      in the interest group, each with the IDEAS page as source. Then every count moves
      together: the header comment `:136` and intro `:143` ("77 Upper School clubs in scope" →
      "79 … — 77 from the official 25–26 list plus two named on the Upper School IDEAS page"),
      the source line `:251` ("82 organizations − 5 arts = 77 … 39 interest + 16 competitive …"
      → add "+ 2 from the Upper School IDEAS page (Dec 2026) = 79 in scope (40 interest + 17
      competitive + 9 affinity + 6 recreational + 4 election-based + 3 media)" with the page URL),
      `metricValues.ts:1760` `'79'` with the comment "official 25–26 US list (77, 5 arts clubs
      excluded) + 2 clubs named on the Upper School IDEAS page, 2026-12-03", and its qualifier
      `:1788–1791` rewritten to say both sources and the Dec 2026 date. Check the clubs card
      (`clubsPrograms/providence-day.ts`) and the research record for any other "77" and move
      them the same way; `check:consistency` R8 (`-- --report`) lists any left behind. The
      staged record `… - Clubs - IDEAS Clubs and Division Pages 2026-12.md` already holds the
      table; add a Method line that the two were adopted into the count.
   g. **Course Offerings** (`src/data/metricValues.ts:250,278–281`): keep `'30 AP'`; add the
      three-tile disagreement to the qualifier or a verify flag, and a Method note in the 2026–27
      record. Nothing else changes (department tallies, 172, 11, GOA 20 all confirmed).
   h. **Global Exposure** (`src/data/internationalTravel/providence-day.ts`, `metricValues.ts`
      rows ~2545–2831): `:641,:643,:648,:675` countries → 73 "countries of family origin" (cite
      `/admissions` and the Global Education page; verify flag for the EIB 72); `:454` `'~375'`
      → `'375'`; credential `:445,:457–473` → the GSD page's requirements with credits (Global
      Civics 9th, 1 credit · World History or AP World History, 1 credit · Comparative Government
      & Politics, ½ credit · two Global Studies designated courses, 1 credit · four years of a
      single world language · 2.5 credits of GSD electives · Advanced Global Leadership Capstone,
      12th grade, ½ credit) and the 2025 guidelines in `beyond` (digital portfolio in a Mastery
      Learning Record rated Emerging → Developing → Established; 5 of 7 competencies, named;
      ~6 reflection posts a year; speakers, dialogues, cultural events, conferences, Model UN and
      affinity groups count; an optional Global Ambassador Pathway declared by junior year);
      eligibility by entry grade in `intro.muted` `:450`; `metricValues.ts:2719–2722` qualifier
      likewise ("Advanced Global Leadership Capstone"; drop "travel or hosting" unless the GSD
      Google site still lists it — read `sites.google.com/providenceday.org/gsd-homepage` in a
      browser first; if it does, keep with a verify flag naming both sources). `:453` `'~20'` and
      `:455` `'B−'` (Google-site figures): verify flag, or `'23'` for the Class of 2026 if the
      user prefers providenceday.org-only evidence. Signing Up card `:550–626`: past tense for the
      Oct 16–Nov 2, 2026 window; replace the two past GSD events with the current calendar (GSD
      Help Session Dec 1, GSD Student Leadership Board Dec 2 then every other Wednesday Jan 6–Jun
      23, 2027, 1:15–2:00 p.m.; IGL Student Dialogue Dec 3; Tastes of Togetherness Dec 8). Faculty
      travel row `:529–530`: add England (Oxford), Wales, Iceland; "Italy" is confirmed. Verify
      flag on the 2026–27 ledger row `:106–140` and `metricValues.ts:2545,2552` that the four
      trip pages came down after the Nov 2 deadline (figures from the transcriptions). Browser
      tick-off for facts whose only source was an old caption (London performing-arts trip
      `:282–284`, Hawaii `:287,:343`, Dubai 2025 `:145–151,:505`, division themes `:328,:340,:350`,
      TK Goes Global list `:330`, Markham College `:334`, language steps `:363–364`, "two to four
      weeks" `:354,:387,:391`, IGL "member" `:534`): confirmed stays; absent → the existing
      LS/US Wayback constants or a new GE/MS Wayback constant; else dropped per the module's rule.
   i. **Why Providence Day everywhere it is cited for a fact** (`collegeSupportPrograms:780`,
      `clubsPrograms:41`, `internationalTravel:29`): the replacement landing carries none of the
      cited facts. Countries → `/admissions`; the SAIS 2019 quote, the GEC "two countries" rule and
      "faculty-led spring break and summer" (`internationalTravel:501,:732–735,:530,:352`): check
      the 2025-05-17 Wayback capture; cite it where the text is there, otherwise drop per the
      module's rule and say so in the PR.

6. **Student-name and plain-language checks on the edited files.** The hook runs on every
   edit; keep sentences under 30 words (the GSD `beyond` items especially). `grep` the diff for
   any surname that is not a staff member's.

7. **Ingest.** Run the `ingest-source-material` skill for the nine new records (and the Method
   edits). Expect new `documents` rows and regenerated `src/content/*/providence-day.json`
   chunks and `.claude/docs/*/providence-day.md`. Restore `schools.json` key order if the ingest
   reorders it (memory: a two-topic ingest once produced a 6,000-line diff). Confirm the
   financial-aid chunk count for Providence Day is unchanged (the new record renders nothing).
   `npm run schema && npm run check:schema`.

8. **Build and gates.** `npm run build` (includes `check:consistency` — the Beyond Tuition
   counts, `check:cardlink`, `check:dates`, `check:moneytext`, `check:live`, `check:runtime`,
   `check:plain`-hook results, `check:schema`, `check:seo`). Fix findings in the data.

9. **Browser verification** (Claude in Chrome): (a) every replacement URL from step 3 opens the
   page named in its label; (b) the step-5 tick-off list; (c) the four EIB sub-pages and the
   full EIB staff block; (d) the `/admissions` Blumey-nominations tile value (record it in the
   revamp record); (e) `/admissions/tuition` still says aid "may be available for some of these
   additional costs"; (f) the GSD Google site. Then the dev server: Providence Day's page in
   English, every edited card opened by deep link (`/school/providence-day/#<area>/<card>`),
   Compare with Providence Day selected on the counselor-ratio, pct-aid, countries, AP rows.
   `npm run audit:daterender` and `npm run audit:moneyrender` (scoped to the branch by default;
   need `npm run build && npx vite preview`).

9b. **Re-capture the changed design file from the built app** (`design:capture` → write →
    `design:verify`, per `.claude/docs/design-sync.md`): `College Support Section Redesign.dc.html`
    (its two parts) from `/school/providence-day/` with the Where Graduates Go card open, using
    the capture command recorded in `design-sync.md` (near line 458) with the new SHA; update
    its row in `design-sync.md` and in the project's `As Built - Index.md`. `Providence Day
    School.dc.html` is not re-captured here (design-sync: the app overrides it; replacing it is
    a separate job).

10. **Commit** with explicit paths; open the PR with `--body-file`; the PR names no student
    and says plainly whether the relay answered 200 or 403 in step 2.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Nothing below
runs until they confirm the English version is what they want.

### Phase 2 — Every other locale

Two layers. **Chrome:** the one new key `sections.whereClassEnrolled` in every other
`src/locales/<lang>.json` listed in `TRANSLATED` (`src/lib/i18n.ts`). `check:chrome` cannot see a
new chrome key (see Implementation notes), so check it directly: every catalog must carry a
non-empty `sections.whereClassEnrolled` that keeps the `{{classLabel}}` placeholder. **Research prose:** the overlay layer, per
`PROSE_TRANSLATED`, for the topics touched — `admissions`, `financial-aid-report` (the
`financialAidReports.ts` topic name in `scripts/i18n_topics.mjs`), `college-support`,
`after-school`, `the-arts`, `student-clubs`, `course-offerings`, `international-travel`, and
`metricValues` qualifiers. Mechanism: `.claude/docs/prose-translation-architecture.md`;
method: `ncrefresh` and `pdprofile` *Implementation notes*.

1. **Splice, never re-extract.** Per locale and topic,
   `node scripts/i18n_splice_work.mjs --lang <code> --topic <topic> --dry-run`: every unchanged
   unit kept, the edited units added with `t: ''`, 0 dropped beyond the predecessors of edited
   units. Then without `--dry-run`.
2. **Figure-only units by substitution.** Pair each new stamp with the dropped stamp at the same
   `at` path; where the non-figure skeleton is identical (e.g. `~36:1` → `~35:1`, `72` → `73`,
   `~375` → `375`, `178` → `176`, dates), substitute the tokens into each locale's old `t`, in
   the work file and the shipped overlay; assert the replacement count; match bare variants.
3. **Reworded units get real translation** in all nine locales (the GSD requirement list, the
   season lines, the admissions deadline sentence, the outcomes subhead, the enrolled block's
   headline, region names and note, the Clubhouse sentence, the fa-merit labels), following each locale's register notes in `src/data/overlays/NOTES.md`.
   Figures and course names copied char-for-char; dates translated with digits intact; `%`
   unspaced; `fa`/`ar` ranges written so the isolate holds (memory: a `$a–$b` range still
   reverses — write it in words).
4. **Rebuild and check:** `npm run build` with `check:runtime`, `check:live`, `check:dates`,
   `check:sepdrift -- --lang <code>` per locale, `npm run check:digits`, `check:moneytext`,
   `check:work` integrity (assert by stamp where the splice makes it fail by design).
5. **Browser pass** in `es`, `fa` and `hi` on the edited cards (deep links), the counselor-ratio
   and countries Compare cells, and the Signing Up card's dates; `npm run audit:daterender`
   and `audit:moneyrender` on the branch scope.
6. Commit, push to the same PR, merge (`gh pr merge --squash --delete-branch`), pull `main`,
   flip the INDEX row. **Do not deploy.**

## Files touched

| File | Change |
|---|---|
| `src/lib/news/sources.ts` | edit — Providence Day `boardUrl`/`indexUrl` to the new board; comment |
| `src/lib/news/parsers/providence-day.ts` | comment only — re-verification date, new `og:description` boilerplate |
| `.claude/skills/add-school-news/SKILL.md` | edit — the model board URL; one line on boards that move |
| `src/data/admissionsPrograms/providence-day.ts` | edit — tuition URL; Apr 16 contracts; Jan 23/30 visits; aid deadline wording + flag; provenance strings; sequencing quote (browser-dependent) |
| `src/data/financialAidReports.ts` | edit — seven URLs; ~21% labels + flag; fa-merit citations and labels; fa-trend sentence; activity bus component + counts + question |
| `src/data/collegeSupportPrograms/providence-day.ts` | edit — six URLs; ratio; mechanics; PreACT; 176; counselor name; outcomes tile/subhead; 249/$23M removed; the `enrolled` block; flags; enrichments |
| `src/data/collegeSupport.ts` | edit — optional `enrolled` field on `Outcomes` (exported types) |
| `src/components/CollegeSupport.tsx` | edit — render the enrolled block between the acceptance list and the scholarship band |
| `src/locales/en.json` (Phase 1), the other `TRANSLATED` catalogs (Phase 2) | edit — `sections.whereClassEnrolled` |
| `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | edit / regenerated — the `enrolled` field documented |
| Claude Design `College Support Section Redesign.dc.html` (2 parts) | designed before the build; re-captured after |
| `.claude/docs/design-sync.md`, project `As Built - Index.md` | edit — the re-capture row |
| `src/data/afterSchoolPrograms/providence-day.ts` | edit — seven URLs; Clubhouse sentence; "nationally recognized" |
| `src/data/artsPrograms/providence-day.ts` | edit — four page constants, two posts, FOTA Wayback; 2026–27 season; flags |
| `src/data/clubsPrograms/providence-day.ts`, `src/data/clubCatalog.ts`, `src/data/clubClusters.ts` | edit — eight URLs; service-clubs sentence; EIB title/staff; LS spans; LS/MS division text; Build a Boat; LEGO League and Females in Finance added, 77 → 79 everywhere |
| `src/data/courseOfferings.ts` | edit — one `sourceUrl` |
| `src/data/internationalTravel/providence-day.ts` | edit — fourteen constants (two Wayback, two taken-down labels); 73; 375; GSD rules; Signing Up; faculty travel; flags |
| `src/data/sportsPrograms/providence-day.ts` | edit — one athletics-site URL |
| `src/data/metricValues.ts` | edit — `counselor-ratio` value/comment/qualifier; pct-aid qualifier; AP qualifier; club count `77` → `79` and qualifier; travel-credential qualifier; travel-trips flag |
| `source-material/**/providence-day/*.md` (nine new; ~14 existing records' Method entries and source lists) | new / edit |
| `src/content/*/providence-day.json`, `.claude/docs/*/providence-day.md`, `src/data/schools.json` | regenerated by ingest |
| `src/data/overlays/work/*.<lang>.json`, `src/data/overlays/*.<lang>.json` | Phase 2 — spliced, substituted, translated, rebuilt |
| `.claude/plans/INDEX.md`, this plan | status and notes |

## Verification

### Phase 1 — English

- [ ] `grep -rn -F -f <the dead-URL list from the revamp record> src/data src/lib` returns only `web.archive.org` lines.
- [ ] In Chrome: the new board URL has 10 `article[data-post-id]`, each with `time[datetime]` and `img[data-image-sizes]`; the relay probe's answer is recorded in the PR.
- [ ] Every replacement URL opens the page its label names (browser, not fetch).
- [ ] `npm run build` — green, including `check:consistency` (Beyond Tuition counts), `check:dates` (Apr 16, Jan 23/30, Oct 23–25, Apr 15–17, Feb 5–6, Oct 2–3), `check:cardlink`, `check:schema`, `check:live`, `check:runtime`, `check:moneytext`, `check:seo`.
- [ ] `npm run check:plain` and the edit hook: no new jargon, no sentence over 30 words.
- [ ] No student name in the diff, commits or PR (`git diff main...HEAD | grep` for surnames from the Past Performances page is the wrong tool — do not repeat names; check the withholding markers are intact instead).
- [ ] `design:verify` passes for the re-captured `College Support Section Redesign.dc.html`; `sections.whereClassEnrolled` is in `en.json` (checked directly; `check:chrome` cannot see a new chrome key).
- [ ] Club count: `79` on Compare and in every catalog line (`grep -n "77" src/data/clubCatalog.ts src/data/clubsPrograms/providence-day.ts src/data/metricValues.ts` shows only the "77 from the official list" phrasing); `check:consistency -- --report` has no stray 77.
- [ ] The enrolled block: counts sum to 176; `npm run audit:mobile` (branch scope) shows no overflow at 320/360/390 with Where Graduates Go open.
- [ ] Dev server: Providence Day page in English with every edited card opened by deep link; Compare rows `counselor-ratio`, `pct-aid`, the AP row, `travel-credential`, `travel-trips` with Providence Day selected.
- [ ] `npm run audit:daterender` and `npm run audit:moneyrender` on the branch scope (after `npm run build && npx vite preview`).

### Phase 2 — Locales

- [ ] Splice dry runs: 0 unexpected drops per locale and topic.
- [ ] `npm run check:runtime` — every stamp resolves; `npm run check:live` — 0 stale.
- [ ] `npm run check:dates`, `npm run check:digits` (scoped to the branch), `check:sepdrift -- --lang <code>` for all nine, `check:moneytext`.
- [ ] `sections.whereClassEnrolled` present, non-empty and keeping `{{classLabel}}` in all ten `src/locales/*.json` (checked directly; `check:chrome` cannot see it).
- [ ] Browser pass in `es`, `fa`, `hi` on the edited cards (the enrolled block's heading and region names included) and the Compare cells; `audit:daterender` / `audit:moneyrender` on scope.

## Risks

| Risk | Mitigation |
|---|---|
| The relay still answers 403 after the URL fix, and the PR reads as "news still broken" | Step 2 records the probe result; the plan says up front the section cannot render until `newsrelay` lands; the fix is still correct. |
| A fetch-based check of the school's site "passes" on the challenge page (HTTP 200 with "Just a moment…") | Every URL check is in a real browser; the 429/challenge pages are titled "Just a moment..." — treat that title as a failure. |
| Staging sweeps in the other session's modified `source-material` files | Explicit paths only; `git status --short` before each commit (`never-git-add-all-blindly`). |
| `check:consistency` fails on the Beyond Tuition count after adding the activity bus | Change title, aside and note together (21 / 11 / 52%). |
| The hook refuses a GSD `beyond` item over 30 words | Write each requirement as its own short item. |
| A student name slips in from the Past Performances page or the global map | The records withhold them; browser transcripts are not pasted into files; the PR body is written by hand. |
| The ingest reorders `schools.json` | Restore HEAD order (memory `two-topic-ingest-reorders-manifest`). |
| Phase 2 substitution mis-pairs a unit whose `at` path shifted | Pair by `at` path and assert skeleton equality; never by index. |
| The Claude Design MCP is not connected at step 5c-ii | Stop and ask for `/design-login`; data-only steps continue; never build the block undesigned. |
| The enrolled block is mistaken for the acceptance list | Its heading names the class and says "enrolled"; the note states the basis; the schema text forbids describing it as acceptances. |

## Open questions

- LEGO League and Females in Finance in the club catalog — **default:** a verify note; `77` unchanged.
- The TK/K sequencing quote and the old-caption Global Exposure facts — **default:** confirmed in a browser stays; absent moves to a Wayback citation; otherwise dropped and listed in the PR.
- Whether the "most represented" strip should also render as its own list — **default:** no; the three leaders are named in the block's note.
- (Resolved 2026-12-03: counselor ratio, the 249/$23M figures, the enrolled block, the two IDEAS clubs — see Decisions.)

## Implementation notes

### Phase 1 (English), 2026-12-03

Built on `feat/pdrevamp`. The relay probe for the new board (trailing-slash form) answered
`{"error":"Upstream returned 403"}` (HTTP 403) in the morning. Later the same day the local
build's Latest News section rendered all ten posts with their previews: the relay answered
`200` with `X-News-Cache: HIT` for the exact board URL the app requests, while uncached URLs
still got 403. The Cloudflare challenge does not block every request, so some relay fetches
pass and are cached for 3 hours. The section therefore renders whenever the relay holds a
fresh copy and shows its error state when a cold fetch is challenged; `newsrelay` is about
making that reliable, not about an outage. The board itself was verified in Chrome:
10 `article[data-post-id]`, each with `time[datetime]` and `img[data-image-sizes]`.

Deviations from the steps, each deliberate:

- **Verify flags.** The Admissions, Financial Aid, Arts and Global Exposure modules have no
  `kind: 'verify'` field, so their "verify flags" are `// VERIFY (dev note, 2026-12-03)`
  comments in the data files. College Support and Clubs use real `verify` flags.
- **Admissions.** The Grades 1–12 contracts deadline is folded into the existing `$2,500`
  deadline tile (`Apr 16, 2027 · contracts + $2,500 deposit due at noon`), keeping four tiles
  per band like TK/K. The TK/K sequencing quote is gone from the live process page, so the
  step and checklist now state the published facts only.
- **Arts.** "Auditions the prior fall", not "the prior December": the page prints the window
  as "November 30 - November 2" and the calendar shows auditions on December 2, so only the
  season is safe. "Last season the fall show doubled as the NCTC one-act entry" rather than
  saying this season's does: no page says *The Women of Lockerbie* is the NCTC entry.
- **Ingest rules.** Five new subtopics would have slugified into new metric keys. Each now
  folds onto an existing key through a `RULES` entry in `src/lib/metrics.ts` (not in *Files
  touched*): college-support `^college decisions \d{4}` → `redesign-research`;
  course-offerings `department course counts` → `curriculum`; financial-aid
  `^tuition and endowment pages` → `in-depth-report`; student-clubs
  `^ideas clubs and division pages` → `catalog`; the-arts `season and awards page` →
  `in-depth-report`. The Financial Aid chunk for Providence Day therefore went from 2
  sections to 3 (the plan expected "unchanged"); the new section is the record's title and
  provenance only, it folds into the In-Depth Report group like the Transportation record,
  and the page shows no new card (confirmed in the page dump).
- **Enrolled list order.** The block follows the infographic's own order. The staged record
  had Virginia Tech third in the Southeast list; the image prints it after Auburn and Emory,
  and the record now says so. The image's own two lists disagree on TCU (strip 4, full list
  3); the block prints the full list, which sums to 176, and a verify flag records the
  conflict.
- **Dropped facts.** Hawaii (Middle School trips) and the London performing-arts trip appear
  on no live or archived page that could be reached (live division pages, the Global Map,
  the April and August 2026 captures), so both were removed from Global Exposure. The Signing
  Up card's Leadership Board line says "every other Wednesday" without the January 6 – June
  23 range, which could not be confirmed.
- **Weight room link.** pdschargers.com removed the Wellness Center page and the Wayback
  Machine has no capture, so the Sports source row names it as removed, with no link.
- **`check:live` is red in Phase 1, by design.** The build stops there with 97 stale overlay
  entries per locale, because the English changed and the overlays still carry the old
  stamps. Every gate after it was run on its own and passed (`check:chrome`,
  `check:runtime`, `check:moneytext`, `check:dates`, `check:spans`, `check:news`,
  `check:photos`, `check:cardlink`). Phase 2's re-splice clears it.
- **`check:chrome` cannot see a new chrome key.** It audits skip-field promises, not the
  catalogs, so it says nothing about `sections.whereClassEnrolled` either way. Phase 2 must
  check that key in all ten catalogs directly (e.g. a `node -e` over `src/locales/*.json`).
- **Extra scope approved mid-build (user, 2026-12-03):** source links on the Club Catalog card
  and the Academic & Competitive Clubs rows, which until now could hold only a plain-text
  source line. Designed in `Clubs Section Redesign.dc.html` first, then built, then
  re-captured.
- **Pipeline-card move notes removed, all schools (user, 2026-12-03).** The College Pipeline
  card's roster note no longer reports athletes who changed colleges after committing, or a
  school list that names a different college from the one shown. Removed from Providence Day,
  Cannon, Charlotte Catholic and Covenant Day roster notes, with the four source rows that
  existed only to back them (three Providence Day, one Covenant Day); review pass 2 found two
  more places, Cannon's funnel note and Carmel Christian's funnel and ranked-recruits text,
  which now name only the college each athlete committed to out of high school, and review
  pass 3 one more, a Davidson Day roster-note sentence about an athlete's freshman season,
  dropped at the user's call.
  Each roster still shows the college the athlete went to out of high school. Other cards
  (Covenant Day's spotlight "Louisville → Virginia" path) were left as they are.
- **Club headline 16 → 17.** Review fix #6 put LEGO League on the STEM row, so the Academic &
  Competitive Clubs headline now reads "Seventeen clubs compete, in five clusters".
- **Club source links sized 12px** to match every other sources row (`.catalog-src` and
  `.clubrow-src` set the size only on their text span).

### Adversarial review 2026-12-03

**Pass 1** (commit reviewed `a5644f00`): 14 found, 14 confirmed, 0 rejected, 14 fixed, 0
declined. Reviewer severities: 4 should-fix, 10 minor.

- #1 (R1) should-fix — December Signing Up events had no record; two Global Education events
  sat under a "Global Studies Diploma" heading: **fixed** (calendar record; group retitled).
- #2 (R2) should-fix — glued fee-document URL in the After School Redesign Research record's
  chunk: **fixed**.
- #3 (R3) should-fix — `check:chrome` cannot see the new chrome key: **fixed** (Implementation
  notes; Phase 2 step and checkbox repointed in pass 2).
- #4 (R4) should-fix — deviations not written down: **fixed** (Implementation notes).
- #5 (R5) minor — counseling subhead "names" vs note: **fixed** ("has named").
- #6 (R6) minor — STEM row omitted LEGO League: **fixed** (six programs; headline 16 → 17).
- #7 (R7) minor — "business micro-credential": **fixed** ("entrepreneurship").
- #8 (R8) minor — README `~375`: **fixed**.
- #9 (R9) minor — College Decisions record "about 176": **fixed** (re-read recorded).
- #10 (R10) minor — Method URLs with trailing punctuation: **fixed**.
- #11 (R11) minor — INDEX row "six athletics-site links": **fixed**.
- #12 (R12) minor — SKILLS.md not updated: **fixed**.
- #13 (R13) minor — financial-aid chunk count 2 → 3: **fixed** (Implementation notes).
- #14 (R14) minor — "travel or hosting" source note: **fixed**.

Two user requests landed in the same fix diff and were reviewed in pass 2: source links on
the Club Catalog and the club rows (UX-approved), and removing athlete college-move notes from
every College Pipeline card.

**Pass 2** (fix diff `a5644f00..f439a271`): 8 found, 8 confirmed, 0 rejected, 8 fixed, 0
declined. Severities: 1 must-fix, 2 should-fix, 5 minor.

- #1 (R1) must-fix — Cannon's funnel note still carried a college move: **fixed**.
- #2 (R2) should-fix — Carmel Christian's funnel and ranked-recruits text carried three college
  moves: **fixed** (each now names only the college committed to out of Carmel).
- #3 (R4) should-fix — DECA and HOSA news links in no record: **fixed** (Method entry in the
  IDEAS clubs record; both opened in a browser).
- #4 (R3) minor — Charlotte Catholic "based on his commitment": **fixed**.
- #5 (R5) minor — Business row link label over-claimed: **fixed** ("(DECA)").
- #6 (R6) minor — "Upper School ·" on the mixed GSD & Global Education group: **fixed**.
- #7 (R7) minor — record list order vs its Method line: **fixed**.
- #8 (R8) minor — plan Phase 2 still named `check:chrome`: **fixed**.

**Fixed, not re-reviewed:** all eight pass-2 fixes (commit `94daa8a8`). **Open:** none.

**Pass 3** (requested by the developer, beyond the two-pass cap; fix diff `f439a271..70ce70d0`):
4 found, 4 confirmed, 0 rejected, 4 fixed, 0 declined, all minor. The eight pass-2 fixes and
the two doc-only commits were found sound.

- #1 (R1) minor — the plan's Phase 1 step and checkbox still named `check:chrome` for the new
  key: **fixed**.
- #2 (R2) minor — the URL-map record's earlier relay line was unqualified: **fixed** (marked as
  the morning's trailing-slash probe, pointing to the later note).
- #3 (R3) minor — the IDEAS record's link entry omitted the Health & esports row and the post
  dates: **fixed** (HOSA post November 9, 2023; DECA post March 5, 2026, read from each post).
- #4 (R4) minor — Davidson Day's pipeline note said an athlete "played his freshman season" at
  his college, reading as a move note: **dropped** (user's call); his roster row already shows
  the college.

**Pass 4** (requested by the developer; fix diff `70ce70d0..3c10d7d1`): 2 found, 2 confirmed,
0 rejected, 2 fixed, 0 declined, both minor and doc-only. The four pass-3 fixes were found
correct.

- #1 (R1) minor — the URL-map record's Provenance block still said the relay always gets 403:
  **fixed** (most uncached fetches; points to the re-verification note).
- #2 (R2) minor — this plan's note on removed move notes omitted the Davidson Day sentence:
  **fixed**.

**Pass 5** (requested by the developer; fix diff `3c10d7d1..eff19100`): 1 found, 1 confirmed,
0 rejected, 0 fixed, 1 declined. Both pass-4 doc fixes were found correct.

- #1 (R1) minor — the Context section's planning-time line that the relay always gets 403:
  **declined by the developer** — the plan's planning-time sections stay as written, and the
  dated Implementation note is the correction, as for the four other planning-time relay lines.

**Fixed, not re-reviewed:** none. **Open:** the declined pass-5 note above (documentation only).

### Phase 2 (locales), 2026-12-03

Run in a fresh window on `feat/pdrevamp`, after the user approved the English.

- **Two new field paths classified first.** The splice's extract stopped on
  `outcomes.enrolled.classLabel` and `outcomes.enrolled.groups[].region`, both unclassified.
  Both are prose and are now pinned as `PATH_OVERRIDES` in `scripts/i18n_fields.mjs` (path-scoped,
  so no other module's `region` changes class). `classLabel` has to translate because it fills
  `{{classLabel}}` in the translated heading. "Class of 2026" was already a translated unit, so
  it came through as kept, not added.
- **Splice:** 16,873 kept, 136 added, 108 dropped per locale, the same in all nine; the drops are
  the edited units' predecessors. The `src/content` overlay needed nothing: 45 live blocks, 45
  shipped, all verified by `check:live` gate 2.
- **7 units carried by figure substitution** (paired by `at` path, skeleton-equal, each token
  replaced exactly once): `~36:1`→`~35:1` (card and Compare), `249`→`218`, `50%`→`52%`, `72`→`73`,
  `77`→`79`, grades `4–5`→`3–5`.
- **129 units translated** per locale (one agent per locale, each writing its own output file
  from the unit's new English, old English and reviewed old translation; applied by stamp).
  Adjusted on review: `$27.8 million` follows each locale's shipped form (fr and ar had
  drifted from it); Italian keeps "activity bus" in English like the rest of its Financial Aid
  report; three Signing Up strings that ht/te/it left in English (`GSD & Global Education`,
  `GSD Help Session`, the IGL dialogue line) were translated to the consensus pattern found by
  `i18n:leaks`.
- **Chrome:** `sections.whereClassEnrolled` added to the nine catalogs, worded to fit each
  locale's existing "Class of 2026" (article gender in es/fr/it/ar); all ten carry the
  `{{classLabel}}` slot (checked directly).
- **Kept as is:** `check:digits` reports 5 units, all deliberate wording carried from reviewed
  translations (ninth grade as a word in fa/it, "1:1s" as "individual meetings" in fr/it,
  "3D" as a word in fa). The fa translations write `~` as حدود, the reviewed Farsi convention.
- **Checks:** `npm run build` green (incl. `check:live` 0 stale, `check:runtime`, `check:schema`,
  `check:cardlink`); `check:dates`, `check:moneytext`, `check:money`, `check:currency`,
  `check:bidi`, `check:fa`, `check:hi`, `check:fr`, `check:chrome` pass; `check:sepdrift` clean in
  all nine. `check:work` fails by design after a splice; verified by stamp against HEAD instead:
  0 blank, 0 English changed, 0 kept translations altered, 1,224 new units.
- **Browser (headless Chrome, built site):** the Providence Day page in es, fa and hi with every
  card open shows no new unit's English, and the enrolled heading renders with the translated class
  label (es/fr/ar checked by `textContent`, since `innerText` follows the CSS uppercase). Compare:
  the five new qualifiers render translated in es, fa and hi, with no English.
- **Render audits (full sweep, since locale catalogs changed):** `audit:daterender` — no
  English-form date on any school, Compare or checklist page in all nine locales;
  `audit:moneyrender` — no unlocalized `$` figure in es or fr.
