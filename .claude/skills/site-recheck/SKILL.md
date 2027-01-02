---
name: site-recheck
description: >
  Re-check one school's own website against everything the web app says about that school:
  every URL the app cites for it (card sources, Show sources links, the news board, the
  homepage, the welcome video, PDFs and the athletics and summer sites), whether the Latest
  News board still parses, every fact each card prints against the page it cites, which cards
  lack a working Show sources button, and which Compare rows move. Asks which school if not
  given and refuses a school that is not in the web app. Tells the developer to turn on the
  Claude in Chrome extension first, because several roster sites now answer every scripted
  fetch with a Cloudflare challenge. Classes each URL as live, redirected, moved, reduced or
  gone (with a Wayback capture for the gone ones), writes the old-to-new URL map when a site
  was rebuilt, walks every dropped fact with the user (keep year-tagged, or remove), records
  everything in source-material with dated Method entries, and hands a two-phase brief to
  /plan. Also has a cheap links-only mode across every school, to find which school needs the
  full pass. Use when the user types /site-recheck, or asks to "re-check <school>'s website",
  "did <school> redesign their site", "are <school>'s source links still working", "is the
  app still right about <school>", "which schools' links are broken". This skill writes ONLY
  source-material and the plan (via /plan), never app code.
---

# /site-recheck — from a school's live website to a refresh plan

The repeatable version of `pdrevamp` (`.claude/plans/pdrevamp.md`, PR #551, 2026-12-03).
Providence Day rebuilt its website in late 2026 on a new URL tree. The first symptom was the
Latest News section showing its error state; behind it sat 33 cited pages that now 404'd,
five facts the new site stated differently, a dozen facts it no longer published, the next
admissions cycle, a new arts season, and an infographic worth a new block. None of that was
visible from inside the app, because every build gate checks the app against itself, never
against the school. The flow is **school → citation census → every URL checked in a browser →
URL map → news board → every card against its page → Show sources audit → Compare rows →
dropped-fact walk → source-material → `/plan` → `/implement`**.

This skill checks **the app against the school's site**. `/consistency-self-scan` checks
**the app against itself**. Run this one when a site may have moved; run that one after a
batch of refreshes. They do not overlap: a fact the school changed is invisible to the
self-scan until a second card happens to disagree.

## Hard constraints

- **Only schools in the web app.** The slug must be in `src/data/schools.json`. For a new
  school, run `/add-school`.
- **This skill writes no app code.** Its outputs are `source-material/**/*.md` records and a
  `/plan` handoff. Repointing a URL, editing a card or fixing the news source is `/implement`'s
  job, from the plan.
- **Only the school's own official pages are evidence** of what the school publishes. A
  third-party page can confirm that a page is gone, never what replaces it.
- **Every URL and every quoted sentence is confirmed in a browser, never by fetch.**
  `www.providenceday.org`, `summer.providenceday.org`, `cannonschool.org`,
  `charlottelatin.org`, `charlottechristian.com`, `davidsonday.org` and `covenantday.org` all
  answered `curl` and the news relay with HTTP 403 and `cf-mitigated: challenge` on
  2026-12-03. A scripted check reports those sites as down while every page is up.
- **Figures are copied char-for-char** from the page as read today, percentages whole. A
  stat tile is read from the rendered DOM (Finalsite's `.fsElementStatValue`), because the
  fetched HTML carries the labels and no values.
- **A fact the school no longer publishes is the user's call, per fact** (step 9). This skill
  never decides on its own whether a dropped figure stays year-tagged or goes.
- **Pages that disagree with each other are recorded, never reconciled.** Both values, both
  URLs, a verify flag in the plan and a question for the Ask the School card.
- **Student names.** The Student-name standard in `CLAUDE.md` binds every record this skill
  writes and every subagent it briefs: athletes for athletics only, every other student as
  recognition and role. Put the rule in every brief. A news post, an infographic and an
  awards page all name students; the record carries `[name withheld]`.
- **Research bookkeeping is dev-only.** What this skill found, could not open or could not
  confirm goes under a `## Method` heading in a record and into a `kind: 'verify'` flag in
  the plan, never into a parent-facing sentence.
- **Never deploy**, and never touch the relay Worker. A news fix is a plan step for
  `/implement`, and a Worker redeploy is the user's credential and the user's call.

## Step 0 — Claude in Chrome is required

Tell the developer to turn on the Claude in Chrome extension before anything else. Then load
the browser tools in **one** `ToolSearch` call:

```
select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__tabs_close_mcp
```

Open one tab on the school's homepage and keep it. Read pages either by navigating to them or
with a same-origin `fetch()` run from that tab through `javascript_tool`; both carry the
browser's challenge cookie. A long script times out: run it async, park results on
`window.__recheck`, and read them back in a second call. Some outputs trip the extension's
"cookie or query string" filter; when a result comes back blocked, read the page source
instead of the response body.

**Pace: about 2.5 seconds between requests to one host.** Four parallel fetches earned a
429 "Just a moment" page within 20 requests. One host, one agent, serially. A subagent may
cover a *different* host (the athletics site, the summer site) at the same time.

## Step 1 — Which school, what scope, which mode

Ask which school if not given. Resolve it to a slug in `src/data/schools.json`; a miss means
`/add-school`, not this skill. Then:

- **Scope.** Default is every research area the school holds. The user may name one area
  (`/site-recheck providence-day college-support`), which limits steps 6–8 to that area but
  never step 3: the citation census and link check are always whole-school, because a
  rebuilt site moves every area at once.
- **Mode.** `--links-only` runs steps 2–4 and step 5's URL probe for **every school in the
  app**, with no content cross-reference, and reports per school: cited, live, redirected,
  moved, gone. It is the cheap way to find which school needs the full pass, and the thing to
  run when any Latest News section shows its error state, which is the canary of a
  redesign. It still runs in the browser, serially per host, so budget ten to fifteen minutes.

Read what the app holds for the school before touching the site: every
`src/data/<dir>/<slug>.ts` module, its block in `src/data/financialAidReports.ts`, its cells
and trailing comments in `src/data/metricValues.ts`, its Club Catalog and cluster rows, its
`src/content/<topic>/<slug>.json` chunks, and the research records under
`source-material/*/<slug>/`. The schema doc `.claude/docs/DATA-SCHEMA.md` lists which areas
and cards the school has.

## Step 2 — The citation census

Build the list of every URL the app cites for the school, with where each one lives. Grep
`https?://` in:

| Where | What is there |
|---|---|
| `src/data/<dir>/<slug>.ts` (every area module) | card `sources`, `sourceUrl`, `url`, `sourceLinks`, citation strings inside prose |
| `src/data/financialAidReports.ts`, the school's block | report footer sources, box citations |
| `src/data/metricValues.ts` | per-school comments carrying the provenance of each Compare cell |
| `src/data/brands.ts` | `homepageUrl` and `welcomeVideoUrl` |
| `src/lib/news/sources.ts` | `boardUrl` and `indexUrl` (checked in step 5) |
| `src/data/wellsFargoCup.ts`, `src/data/highSchools.ts` | the school's own entries, if any |
| `source-material/*/<slug>/*.md` | the Sources and Where to Verify lists a reader follows |
| `src/content/<topic>/<slug>.json` | citations carried from PDF-derived records |

Count them and print the count: the report needs a denominator (Providence Day's eight
`src/data` modules alone held 139 URL-bearing lines, 53 of them in Sports). Group by host: the school's main site, its athletics
site, its summer site, its PDF store (Finalsite `/fs/resource-manager/view/<id>` and
`/uploaded/…`), third-party hosts (association tables, Wayback captures). A Wayback URL is
checked for the capture still resolving, never repointed. `src/data/reviewSites.ts` is out of
scope here: `check:reviewlinks` and its own record cover those links.

## Step 3 — Every URL, in the browser

Open each URL in the tab, about 2.5 s apart, and record the final URL, the HTTP status and
the page title. Class each one:

| Class | Meaning | What `/implement` does with it |
|---|---|---|
| **live** | same URL, same page | nothing |
| **redirected** | the server sends the old URL to a new one | repoint to the new URL (a redirect can be dropped later) |
| **moved** | old URL 404s, same content found at a new URL | repoint; the new URL goes in the map |
| **reduced** | the page exists but no longer carries the fact the card cites | the fact becomes a step-9 dropped fact; the citation moves to a Wayback capture |
| **gone** | 404 and no replacement found on the site | citation moves to a Wayback capture, or the source row names it as removed with no link |

For a **moved** page, find the replacement from the site's own navigation and search, never
by guessing a path. For a **gone** or **reduced** page, look the old URL up in the Wayback
CDX index (`https://web.archive.org/cdx/search/cdx?url=<old url>&output=json&limit=-5`) and
record the newest capture that returns 200 as
`https://web.archive.org/web/<timestamp>/<old url>`. **"No capture exists" is a result and is
recorded**, with the date it was looked up; it decides whether a citation can keep an
archived source or must be marked as removed.

Three traps, each of which bit once:

- **An HTTP 200 proves nothing on its own.** A parked domain and a same-name school both
  answer 200. Confirm the page title and one sentence of content, not the status.
- **A redirect can land on the homepage.** Some rebuilt sites send every old URL to `/`.
  That is **gone**, not **redirected**: compare the final URL to the homepage.
- **An athletics site is a separate site.** `pdschargers.com` did not change when
  `providenceday.org` did, but it had quietly removed five pages of its own.

Every check is written to the record in step 10 as a dated row. It is a **dated record, not a
build gate**, for the reason `check_schoolurls.mjs` gives at its top: a gate that fetches
fails on someone else's outage.

## Step 4 — Was the site rebuilt? The URL map

If more than a handful of the school's own URLs are **moved** or **gone**, the site was
rebuilt. Then:

1. Read the site's current navigation (the header and footer menus, and `/sitemap.xml` if it
   answers) and record the new top-level tree.
2. Note the platform and theme (Finalsite's `fsLiveMode` and theme name, a WordPress
   generator tag, Blackbaud's `/page.aspx`): a platform change means the news parser needs
   rewriting, a theme change usually does not.
3. Write the **old → new URL map** as one table, one row per old path, with the class from
   step 3, into `source-material/news/<slug>/<School> - News - Website Revamp and URL Map
   <YYYY-MM>.md` (the Providence Day one is the model). Post URLs usually map by prefix swap;
   verify one post both ways (old URL 404s, same slug resolves under the new prefix) before
   claiming the rule.
4. List what is **still live and unchanged**, by URL, so the plan does not re-verify it.

The map is what makes `/implement`'s repointing a mechanical step. Without it, every
citation is re-researched one at a time, and the same path gets looked up eleven times.

## Step 5 — The Latest News board

Check this separately from the other citations, because its failure looks like a parser bug
and usually is not.

1. **The board URL** in `src/lib/news/sources.ts`: open it. A 404 with the same board found
   at a new path is the common case (Providence Day: `/about/pd-communications/news-media` →
   `/pd-communications/news-media`).
2. **The markup** against the parser in `src/lib/news/parsers/<slug>.ts` and the structure
   record in `source-material/news/<slug>/`: count the post elements, confirm the date
   element and the image attribute the parser reads, and read one article page for the
   preview path. Unchanged markup means the fix is the URL alone; changed markup means
   `/add-school-news`'s parser work, which the plan names as a step.
3. **The relay**, which is what the live site actually calls:
   `https://news.charlotteschoolinsights.com/?url=<board url, exactly as the app requests it>`.
   Read the status and the `X-News-Cache` header. **A 403 here is not an outage.** The
   challenge is intermittent: on 2026-12-03 the relay answered 403 to a cold fetch in the
   morning and `200` with `X-News-Cache: HIT` for the same board in the afternoon, and the
   section rendered. Record what the relay said, when, and whether the copy was cached. The
   relay holds a 6-hour cache and a 14-day last-good copy (plan `newsrelay`, PR #552), so a
   moved board can keep showing **old** headlines for two weeks: a section that renders is
   not proof the board URL is right. Compare the newest headline on the board to the newest
   one the section shows.
4. **The cache key is the exact URL.** A trailing slash is a different cache entry; probe the
   form the app requests, from `sources.ts`, not a tidier one.

## Step 6 — Every card against its page

This is the expensive part, and the point. For each area in scope, for each card, read the
page the card cites (or the page that replaced it) and compare it to what the card prints:

- **Changed**: the page states the fact differently now. Record old (the card) and new (the
  page, char-for-char), with the URL and the date.
- **Dropped**: the page no longer states it. Goes to the step-9 walk.
- **New**: the page states something the card does not hold, in a field the card already
  has (a new admissions deadline, a new season, a new trip, a new tile value).
- **Disagreeing**: two of the school's own pages state the fact two ways. Record both; never
  pick one.

Cover the things a page-text read misses:

- **Stat tiles** filled client-side: read them from the rendered DOM. Record the sixth tile
  even when five were expected; Providence Day's admissions page gained a Blumey tile.
- **Linked PDFs and infographics**: the school profile, the course of study, a "college
  decisions" image. Open each at full size and transcribe its figures; the Providence Day
  infographic's two lists disagreed with each other on one count, which only a full-size
  read showed.
- **The other domains**: the athletics site (facilities, coaches, signing posts), the summer
  site (the next year's brochure often appears in December), a giving or foundation site.
- **Calendars**: a signup or events card goes stale by date. Read the calendar category the
  card draws on and record the next events, with no audience tag the calendar does not give.
- **Trips and events by season only**: no prices, no exact travel dates, per the Global
  Exposure rule.

A whole area's set of pages is one brief for one `general-purpose` subagent, **one agent per
host at a time** (step 0's pacing), with the Student-name rule, the char-for-char rule and
the "record, never reconcile" rule written into the brief. Verify every quoted value the
agent returns against the page yourself before it reaches the report: an agent's mistake
reads as confidently as its finding.

## Step 7 — The Show sources audit

For every card the school has, record one of three states:

| State | Example | Outcome |
|---|---|---|
| **linked** | a Show sources button whose rows are links that open | nothing, once step 3 says they resolve |
| **label-only** | a sources row that names a page with no URL, or a plain-text source line | a plan step: add the URL (the `cite the URL, not the name` rule) |
| **no field** | the card's data type has no `sources` / `sourceLinks` field at all | a **UX gate**: a new field and its rendering need the user's approval, Claude Design first, then build, then re-capture (`CLAUDE.md`, UX-design standard) |

The Club Catalog and the Academic & Competitive Clubs rows were the third kind until
2026-12-03: their sources could only be a plain-text line, and the user approved
`sourceLinks` on both mid-build. Check the type, not just the data: a module whose type has
the field but whose data omits it is the second state, not the third.

Also note the **verify-flag gap**: the Admissions, Financial Aid, Arts and Global Exposure
modules have no `kind: 'verify'` field (College Support, Clubs, After School and Summer do),
so a dev-only note there is a `// VERIFY (dev note, <date>)` comment in the data file rather
than a flag. Record it as such in the plan; a field for those four modules is a small
follow-up plan of its own, not a step in this one.

## Step 8 — Compare rows

List every Compare row the school's facts feed (`src/data/metricValues.ts`, the school's
cells and their comments; `DATA-SCHEMA.md` §Compare for the row list) and mark each as
**unchanged**, **moves** (with old → new) or **qualifier changes** (the value stands but the
source page or year behind it moved, so the `quals` tip or the comment needs the new URL
or year). The derived rows (Cup, NC admit rates, commits, faith) have their own skills and
their own checks; note them as out of scope here unless step 6 found the school's own page
contradicting one.

## Step 9 — The dropped-fact walk

For each **dropped** or **reduced** fact from step 6, ask the user one question with the two
outcomes `pdrevamp` settled on, and record the answer:

- **Keep, year-tagged, with a verify flag.** Parent-facing text says what the school
  *published* and when; the dev-only flag says the page is gone. Nothing is nulled on
  Compare. (The ~21% of families on aid; the endowment total.)
- **Remove.** From the tile, the subhead, the chip and every research-record restatement
  that feeds a chunk. Chosen when no live or archived page carries the figure any more.
  (The Class of 2025 "249 colleges / 39 states / 6 countries" and "$23M+ merit offers".)

One question per fact, batched four to a call, never one decision applied to the lot: the
two Providence Day outcomes sat side by side in one area. A fact with a Wayback capture
usually keeps; a fact with no capture and no live page usually goes, and the question says
which it has.

**Disagreeing pages** are not asked about. They are recorded as a verify flag plus an Ask
the School question in the plan, both values attributed to their URLs.

## Step 10 — Records

Everything found is written to `source-material/` before the report, so the plan has
evidence to cite and the repo keeps the hard data (the data-provenance standard):

- **The URL map record** (step 4) when the site was rebuilt; otherwise a **link-check
  record**, `<School> - News - Site Link Check <YYYY-MM>.md` in `source-material/news/<slug>/`,
  with the dated per-URL table from step 3 and the relay probe from step 5.
- **One record per area with findings**, `<School> - <Topic> - <Pages> <YYYY-MM>.md`, holding
  the facts as read (changed, new, disagreeing), the stat tiles, the transcribed PDF or
  infographic, and a `## Method` section with what could not be opened or confirmed.
- **A dated `## Method` re-verification entry** in each existing record whose Sources list
  changed, listing old → new, rather than a silent rewrite; a plain "Sources & Where to
  Verify" list is updated in place, because it is what a reader follows.

**Check every new record's title against `RULES` in `src/lib/metrics.ts` before writing
it.** The ingest slugifies an unmatched subtopic into a **new card**, which is an unapproved
UX change. Five of `pdrevamp`'s nine records would have done that. Either title the record
with a phrasing an existing rule matches, or list the `RULES` entry the plan must add (old
phrasing → existing key) under the plan's Files touched. Never leave it for `/implement` to
discover in the page dump.

Records name no student outside athletics. Method entries carry bare URLs with no trailing
punctuation (a `calendars,` broke a link once).

## Step 11 — Report, then `/plan`

Print the report, in this order:

1. **The census**: cited N · live · redirected · moved · reduced · gone, by host.
2. **The news board**: URL state, markup state, relay state with the cache header and time.
3. **Per area**: changed facts (old → new, URL), dropped facts with the user's call, new
   facts, disagreeing pairs, Show sources state per card, Compare rows that move.
4. **New material the site publishes that the app has no card for**, as a list with URLs
   and no action: it is a suggestion for `/research-area-ideas` or a user-approved new card,
   and this skill never starts either.
5. **Approvals the plan will need**: any step-7 "no field" card, any new block from new
   material the user wants, each with the Claude Design file it would touch.

Then invoke `/plan` with the name `<slug>revamp` (or `<slug>recheck` when nothing was
rebuilt) and a brief that carries: the records' paths, the URL map, the per-area findings
with their `file:line` references (which `/implement` re-greps), the dropped-fact calls, the
`RULES` entries, the approvals, and these standing lines:

- **Two-phase.** URL swaps touch no overlay (`url` and `sourceUrl` are classified "link
  target" by `scripts/i18n_fields.mjs`), so Phase 2 is only the prose edits; a figure-only
  edit carries by token substitution (the `ncrefresh` and `pdprofile` method).
- **`/implement` confirms every URL and every quoted sentence in a browser**, with the
  Chrome tool line from step 0 and the pacing rule.
- **The Latest News fix is the URL (or the parser), never the Worker.** If the relay needs a
  change, that is a separate plan and a separate deploy.
- **The staged records are uncommitted in the working tree**, and other files may be too:
  stage explicit paths only.

The skill ends there. It opens no branch, edits no app code, and never deploys.

## Links-only mode

`/site-recheck --links-only` runs steps 2 and 3 for every school in `schools.json`, plus the
step-5 board URL and relay probe, and prints one row per school: cited · live · redirected ·
moved · gone · news board (ok / moved / challenged). It writes one record,
`source-material/news/_shared/All Schools - News - Site Link Check <YYYY-MM>.md`, with the
per-URL tables, and ends by naming the schools whose counts say a full pass is due. It asks
nothing and plans nothing. Run it on a cadence (quarterly is enough; Finalsite schools
redesign on a summer or December release), and whenever a Latest News section shows its
error state on the live site.

## Traps, each from a real run

> **A 403 to curl is not an outage, and a rendered section is not a working board.** The
> challenge is intermittent and the relay keeps a last-good copy for 14 days. Probe the
> relay, read its cache header, and compare the newest headline on the board to the one the
> section shows.

> **A rebuilt site keeps old PDFs.** Every `/uploaded/…` and `/fs/resource-manager/view/<id>`
> link on Providence Day survived the rebuild while every page moved. Check them, but expect
> them to pass, and do not read a passing PDF as proof the pages are fine.

> **A page can keep its URL and lose its facts.** `/admissions/why-providence-day` became one
> paragraph. "Live" in step 3 is not "unchanged" in step 6; every cited fact is still read.

> **The site's own pages disagree.** AP courses offered (30+ / 31 / 29), faculty with a
> certificate (60 / 64), countries of origin (73 / 72), an infographic strip against its own
> list (4 / 3). Record every pair. The card prints the published fact the plan picks with a
> verify flag; the Ask the School card carries the question.

> **Four parallel fetches get a 429 within 20 requests.** One host, one agent, 2.5 seconds.

> **A new record title is a new card unless a rule matches it.** Check `RULES` before
> writing the file.

> **A dropped fact is two different decisions.** Keep year-tagged or remove: the user picks,
> per fact, and the two outcomes sat in the same area on the first run.

> **A card's sources can be label-only without being wrong.** The audit in step 7 checks the
> type and the data separately; the Clubs card's type could not hold a link at all.

> **Student names are everywhere on a school site.** News posts, awards pages, signing
> infographics. The brief to every agent carries the rule, and every record is read for names
> before it is written.

## Related

- `/add-school-news` — the parser work, when step 5 finds changed markup or a new platform.
- `/consistency-self-scan` — the app against itself; run it after the refresh ships.
- `/admissions-refresh` — the Admissions-only pass, with the entry-cycle question and the
  school's nineteen `adm-*` Compare cells. Use it when only admissions dates may have moved.
- `/transportation-and-carpool` — refreshes the Transportation & Carpool area alone, for a school
  that has it. Use it when only bus routes, fares or carpool rules may have moved.
- `/global-exposure` — refreshes the Global Exposure area alone: trips, exchanges, sign-up dates and
  its six `travel-*` Compare cells. Use it when a school may have posted next year's trips. A trip
  page that came down after sign-up closed is normal there, never a dropped fact.
- `/athlete-commits`, `/wells-fargo-cup`, `/nc-admissions-refresh` — the derived cards this
  skill leaves alone.
- `.claude/plans/pdrevamp.md` — the run this skill was distilled from, with its
  Implementation notes and five review passes.
- `source-material/news/providence-day/Providence Day - News - Website Revamp and URL Map
  2026-12.md` — the model URL map record.
