# Providence Day School — website revamp (late 2026) — board move, URL map, stat tiles

## Provenance

- **Captured:** 2026-12-03, by Claude during the `/plan pdrevamp` planning pass.
- **How:** every page was read in the user's own Chrome (the Claude in Chrome extension),
  because www.providenceday.org and summer.providenceday.org now answer scripted clients
  with HTTP 403 and `cf-mitigated: challenge` — a Cloudflare managed challenge. That held for
  every `curl` request and for most uncached fetches by the news relay Worker; some relay
  fetches get through (see the re-verification note at the end of this record). Page text came from same-origin `fetch()` calls made from
  an open tab; stat-tile values were read from the rendered DOM (`.fsElementStatValue`),
  because the tiles are filled client-side and are empty in the fetched HTML.
- **Platform:** still **Finalsite** (`fsLiveMode`, theme `default_26`, `main.js?1796250334`),
  with a new theme and a new URL tree. The site-wide navigation is: Admissions · Academics
  (Lower / Middle / Upper School, Teaching Fellows) · The PD Difference (College Guidance,
  Electives and Exploration, Global Education, Innovation + Technology) · Arts (per division)
  · Community + Impact (Alumni, Community Engagement, EIB, Freedom School, Give to PD) ·
  Athletics (→ pdschargers.com) · PD Communications.
- **Why it is here:** the data-provenance standard. This file is the record of what moved,
  so a future maintainer can tell a site redesign from a parser bug, and so every citation
  in the app can be repointed from one list.

## The news board

- **New board URL:** <https://www.providenceday.org/pd-communications/news-media/>
  (title "News and Media - Providence Day School"). The old
  `/about/pd-communications/news-media` now returns **404** with no redirect, which is why
  the live Latest News section shows "Latest news is unavailable right now" for this school.
- **Structure is UNCHANGED** from the 2026-08-27 capture in
  `Providence Day - News - News Board Structure.md`: `.fsPostElement`, `data-board-id="90"`,
  10 × `article[data-post-id]`, `div.fsTitle a`, `time[datetime]` (e.g.
  `2026-11-20T15:38:00-05:00`), `img[data-image-sizes]` on every post, no summary on the
  board. The existing parser needs no change; only `boardUrl` / `indexUrl` move.
- **Post URLs:** `/pd-communications/news-media/post/~board/news-media/post/<slug>`. An old
  `/about/pd-communications/news-media/post/~board/news-media/post/<slug>` URL returns 404
  (verified on one post) and the same slug resolves under the new prefix (verified on the
  same post). So every old post citation maps by prefix swap.
- **Article page:** `.fsPageBody` and `div.fsBody` both present; `og:description` is now
  the boilerplate "News Post - Providence Day School" (was "News Post"). The parser's
  `preview()` never reads `og:description`, so the first-substantive-`<p>` path still works
  (verified on the 2026-11-11 Veterans Day post).
- `/pd-communications` itself is a client-rendered "PD News and Stories" landing (19 bytes
  of server text). It is not the board.

## The relay and the Cloudflare challenge (affects more than this school)

- The relay (`news.charlotteschoolinsights.com`) returned `{"error":"Upstream returned 403"}`
  for the new board URL in the morning probe (trailing-slash form). Later the same day the
  exact URL the app requests answered `200` from the relay's cache: the challenge blocks only
  some fetches. See the re-verification note at the end of this record. A direct `curl` of any www.providenceday.org page returns 403 with
  `cf-mitigated: challenge` and `server: cloudflare`.
- **The same challenge now answers cannonschool.org, charlottelatin.org,
  charlottechristian.com, davidsonday.org and covenantday.org** (all 403 to curl and to the
  relay on a cache MISS, 2026-12-03 ~10:05–10:30 UTC). The live Cannon section still rendered
  only because the relay answered `X-News-Cache: HIT`; the 3-hour edge cache is what keeps
  those sections alive. Finalsite-hosted sites appear to have turned on a bot challenge.
  gastondayathletics.com and the Carmel RSS feed were not re-tested here.

## Old → new URL map (every old URL probed in the browser session, 2026-12-03)

| Old | Status | New |
| --- | --- | --- |
| `/admissions/why-providence-day` | 404 | `/admissions/whats-special-about-providence-day-school` — a one-paragraph landing; the old page's stat tiles and prose are gone. The figures now sit on `/admissions` and `/academics` |
| `/admissions/tuition-and-financial-assistance` | 404 | `/admissions/tuition` |
| `/lower-school` · `/middle-school` · `/upper-school` | 404 | `/academics/lower-school` · `/academics/middle-school` · `/academics/upper-school` |
| `/the-pd-difference/academics` | 404 | `/academics` |
| `/the-pd-difference/arts` · `/lower-school/arts` · `/middle-school/arts` · `/upper-school/arts` | 404 | `/arts` · `/arts/lower-school-arts` · `/arts/middle-school-arts` · `/arts/upper-school-arts` |
| `/upper-school/college-guidance` | 404 | `/the-pd-difference/college-guidance` |
| `/fs/pages/2728` (College Acceptances) | fails | `/the-pd-difference/college-guidance/college-acceptances` |
| `/fs/pages/2727` (College Admission Representatives) | fails | `/the-pd-difference/college-guidance/college-admission-representatives` |
| `/fs/pages/2716` (= Past Performances and Awards) | fails | `/performances-and-awards` (still live) |
| `/fs/pages/1457` | fails | not resolved — find its context before replacing |
| `/about/global-education` | 404 | `/the-pd-difference/global-education` (still live) |
| `/lower-school/global-education` · `/middle-school/global-education` · `/upper-school/global-education` | 404 | `/the-pd-difference/global-education/lower-school-global-education` · `…/middle-school-global-education` · `…/upper-school-global-education` |
| `/global-studies-diploma` | 404 | `/the-pd-difference/global-education/global-studies-diploma` |
| `/upper-school/ideas` | 404 | `/the-pd-difference/innovation-technology/upper-school-ideas` (plus `/the-pd-difference/innovation-technology`, `…/ideas` for Lower School, `…/middle-school-ideas`) |
| `/middle-school/clubhouse` · `/lower-school/extended-day` | 404 | `/admissions/after-school-options/clubhouse` · `/admissions/after-school-options/extended-day-tk-5` |
| `/about/freedom-school` | 404 | `/community-impact/freedom-school-clone` |
| `/philanthropy` · `/philanthropy/endowment` · `/philanthropy/donor-recognition` | 404 | `/community-impact/give-to-pd` · `/community-impact/give-to-pd/endowment` (content reduced — see the financial-aid record) · `/community-impact/give-to-pd/donor-recognition` |
| `/the-pd-difference/leadership/strategic-framework` | 404 | `/about/leadership/strategic-framework` |
| `/the-pd-difference/equity-inclusion-and-belonging` | 404 | `/community-impact/equity-inclusion-and-belonging` |
| `/about/pd-communications/news-media` | 404 | `/pd-communications/news-media` |
| `/about/pd-communications/news-media/post/~board/news-media/post/<slug>` | 404 | `/pd-communications/news-media/post/~board/news-media/post/<slug>` |
| `/about/pd-communications/podcast-from-the-horses-mouth` | 404 | `/pd-communications/podcast-from-the-horses-mouth` |
| `/calendars` | 301 | `/calendar` |
| `/athletics` | redirect | <https://www.pdschargers.com/> (unchanged athletics site) |
| `/summer` | redirect | <https://summer.providenceday.org/> (unchanged; still the 2026 brochure and planner; session pages 404 until the 2027 edition) |
| `/academics/student-services` | 404 | none — counselors and learning specialists are now listed per division on the three `/academics/*` pages |
| `/the-pd-difference/get-involved/friends-of-the-arts` | 404 | none found |
| `/about/equity-inclusion/2022-annual-report-on-equity-inclusion-and-belonging/inclusion` | 404 | none found (the EIB page links "Annual Report 2021–2024"; targets not resolved) |
| `/switzerland-2026-ms` · `/france-2026-us` · `/iceland-2026-us` · `/japan-2026-us` | 404 | none — the trip pages are gone; the Wayback captures already in the International Travel records remain the citation |
| `/admissions/admissions-process` · `/admissions/after-school-options` (now a stub) · `/around-campus/transportation` · `/performances-and-awards` · `/the-pd-difference/global-education` · `…/global-map` · `/cf_news/view.cfm?newsid=…` · every `/uploaded/…` PDF and image · `/fs/resource-manager/view/6dd20b2d-…` (2026–27 School Profile) | 200 | unchanged |

Athletics site (pdschargers.com, not part of the revamp): 404 for
`/wellness-center-sports-weight-room/`, `/football-coaches/`,
`/teams/4490006/girls/basketball/varsity`, `/teams/3816458/boys/cross-country/varsity`,
`/providence-day-athletic-facilities/` (→ `/athletic-facilities/` is live) and
`/2025/04/17/providence-day-celebrates-11-athletes-in-the-april-signing-ceremony/`. Live:
`/more/about-pds-athletics/`, `/more/honors-hall-of-fame-wells-fargo-cup/`,
`/athletic-facilities/`, `/more/athletic-training-magnus-health/`, `/all-news/`; team pages
are now `/hs-teams/<sport>/`, `/hs-winter-teams/…`, `/hs-spring-teams/…`.

## Live stat tiles, by page (rendered values, 2026-12-03)

- `/admissions`: 8:1 student faculty ratio · $21M in merit scholarships offered to the Class
  of '26 · 30+ students awarded the Seal of Biliteracy yearly · 73 family countries of
  origin · 31 scholar-athlete collegiate signees '25-'26 · 28 nominations for high school theatre Blumey
  Awards (read from the rendered page during `/implement`, 2026-12-03)
- `/academics`: 33 National Merit Semifinalists and Commended in 2026 · 8:1 · 276 AP
  Scholars in 2026 · 375 Global Studies Diplomas awarded · 30+ AP courses offered
- `/academics/lower-school`: 109 Lower School faculty · 800 students TK-5 · 8:1 · 16-22
  average students per class · 98% annual re-enrollment · 38% students of color
- `/academics/middle-school`: 31 sports teams across the seventh and eighth grades · 11
  capstone community partners · 25 student clubs and affinity groups · 5 world languages
  offered · 65 Middle School faculty members · 508 total students
- `/academics/upper-school`: 100% of Upper School students are involved in athletics, fine
  arts, or community service · 31 AP courses offered · 82% of seniors offered merit
  scholarships or academic honors · 68% teachers with advanced degrees · 753 total students
  · 91% of students taking AP exams earned 3, 4, or 5
- `/the-pd-difference/electives-and-exploration`: 67 different Upper School electives · 39
  different Middle School electives · 29 AP courses offered · 375 Global Studies Diplomas ·
  12 Middle School capstone community partners · 20 Global Online Academy electives
- `/the-pd-difference/global-education`: 60 faculty members have the Global Ed Certificate ·
  280 Round Square schools · 73 countries of family origin · 375 GSDs awarded · 1st school in
  the nation to establish the GSD · 2007 first year of the GSD
- `/the-pd-difference/global-education/global-studies-diploma`: 375 students have received
  the GSD to date · 64 faculty have received the Global Educator Certificate · 39 GSD classes
  and electives · 20 Global Online Academy electives · 5 global languages taught on campus ·
  27% of students received the Seal of Biliteracy in the last two graduating classes
- `/community-impact/equity-inclusion-and-belonging`: 24% of faculty identify as a person of
  color · 25 affinity and alliance groups · 72 countries represented on campus · 64 faculty
  have received a Global Educator Certificate · 38% of students identify as a person of
  color · 375 Global Studies Diplomas awarded since 2007

## Method

- The school's own pages disagree with each other on four counts, all read the same day:
  AP courses offered is 30+ (`/academics`), 31 (`/academics/upper-school`) and 29
  (`/the-pd-difference/electives-and-exploration`), while the Upper School department
  breakdown sums to 30 (3+3+4+2+5+8+5) and the 2026–27 Course of Study has 30 AP headings;
  faculty with the Global Educator Certificate is 60 (`/the-pd-difference/global-education`)
  and 64 (`…/global-studies-diploma`, `/community-impact/equity-inclusion-and-belonging`);
  countries is 73 (`/admissions`, global education) and 72 (EIB); Middle School capstone
  community partners is 11 (`/academics/middle-school`) and 12 (electives page). Scholar-
  athlete signees '25-'26 is 31 on `/admissions` and the 2026–27 profile, and 30 on the
  College Decisions 2026 infographic.
- The Upper School Arts page carries a stale "Spotlight on the Arts" block whose weekday/date
  pairs are 2024 dates, a "2027 Spring Musical" audition window printed as "November 30 -
  November 2, 2026", and spring concert dates printed as 2026 beside a 2027 musical. Treat
  those lines as typos, not facts.
- Two pages quote named students (the PD Difference landing and the Upper and Middle School
  global-education pages); the Past Performances page names award winners; the global map
  names exchange students. None of those names is carried into any record.

### Re-verification 2026-12-03, later the same day (plan pdrevamp, implement)

The relay answered `200` with `X-News-Cache: HIT` for
`https://www.providenceday.org/pd-communications/news-media` (the exact URL the app requests),
and the local build rendered all ten posts with their preview lines. Uncached URLs still got
`Upstream returned 403` (the trailing-slash board URL, an older article, a cache-busting query),
and a direct request to the site still returned `cf-mitigated: challenge`. So the challenge
blocks some fetches and lets others through; a fetch that passes is cached for 3 hours. The
section renders while that copy is fresh and shows its error state if a cold fetch is challenged.
