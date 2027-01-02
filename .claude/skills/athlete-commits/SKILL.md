---
name: athlete-commits
description: >
  Refresh one roster school's College Pipeline card (Sports) and its four Compare commit rows
  by cross-referencing the school's varsity rosters — every varsity sport the school fields,
  from the school's own team pages and MaxPreps for the last three seasons plus the current
  one — against the HighSchoolOT per-sport recruiting trackers, college rosters, 247Sports,
  RealGM, LaxNumbers, SwimSwam, PrepVolleyball, Prep Girls Hoops and the NC Football News
  trackers, to find college commitments the card does not have. Asks which school if not
  given and refuses any school that is not in the web app. Tells the developer to turn on the
  Claude in Chrome extension first, because RealGM (every basketball graduate's college) and
  LaxNumbers (every lacrosse commit) block every scripted fetch. Reports new, changed and ruled-out
  athletes with the funnel and Compare deltas, saves the verified record to
  source-material, and hands off to /plan. `--seniors-only` checks just the current senior
  class (the card's current-senior rows and the `seniors-committed` Compare row) and skips the
  three past seasons. `--all` runs that same seniors pass, at full depth, for every high
  school in the app: it saves after each sport, picks up where it stopped, and ends in one plan.
  Use when the user types /athlete-commits, or asks to "find new college commits for <school>", "cross-reference <school>'s rosters",
  "refresh <school>'s college pipeline", "are there athletes we're missing for <school>",
  "check this year's seniors at <school>", "have any <school> seniors committed",
  "check every school's seniors".
  This skill writes ONLY source-material and the plan (via /plan), never app code.
---

# /athlete-commits — from a school's varsity rosters to a College Pipeline plan

The repeatable version of what rebuilt Cannon's card (`.claude/plans/cannoncommits.md`,
2026-11-08): a shallow web search had found six commitments in three years; reading the
rosters and following each senior to a college roster found **fourteen**, two of them Power 4
signees the card had never heard of. A second pass over the sports the first one had
skipped (`cannoncommits2`) found nine more — a third Power 4, five Division I and three
Division III, eight of them in lacrosse — which is why the scope below is **every varsity
sport the school fields**, not a shortlist. The flow is **school → rosters → each senior cross-referenced →
graduate test → report → source-material → `/plan` → `/implement`**.

The card is data-driven (`pipeline` in `src/data/sportsPrograms/<slug>.ts`, rendered by
`src/components/SportsProgram.tsx`), and the four Compare commit rows are typed in
`src/data/metricValues.ts`: `p4-commits-2426`, `d1-commits-2426`, `all-commits-2426` and
`seniors-committed`. `all-commits-2426` (*College commits (all levels)*, plan `allcommits`)
equals the funnel's `pipelineCounts().all`, every window roster row at any level, so the rows
nest P4 ⊆ D1 ⊆ all. `check:consistency` R1b fails the build on any of the four that disagrees
with the roster. So a refresh needs **data, not component changes**.

Steps 0–7 describe the **full run**. `/athlete-commits <school> --seniors-only` checks the
current senior class alone; what it changes in each step is under
[Seniors-only mode](#seniors-only-mode). `/athlete-commits --all` runs the seniors-only steps for
every high school: [All-schools seniors mode](#all-schools-seniors-mode---all). The hard constraints
bind every mode.

## Hard constraints

- **Only schools in the web app.** The slug must be in `src/data/schools.json`. This skill
  never researches a school the app does not cover; for that, run `/add-school`.
- **This skill writes no app code.** Its outputs are `source-material/sports/<slug>/*.md`
  files and a `/plan` handoff.
- **Every athlete is confirmed on the college's own roster or signing release, or on two
  independent published sources.** The school's own post, on its site or on an official Instagram
  account in [`signing-sources.md`](signing-sources.md), also confirms one alone. A recruiting database's college column is a lead, not a
  confirmation: RealGM listed Jake Baker at Western Carolina (where he transferred), not East
  Carolina (where he signed).
- **The graduate test.** An athlete counts for the school only if they finished high school
  there. Check the school's roster for the athlete's senior season, and read the college
  roster's "Last School" line. Three Cannon leads failed it — one spent his senior year at
  Overtime Elite, one left after his junior year, and a Dartmouth faceoff commit every
  lacrosse database files under Cannon is listed by Dartmouth with a Connecticut prep school
  as his last school — and each would have inflated the count. A current senior has not
  graduated yet, so a different test stands in for this one (*Seniors-only mode*).
- **Verbal commitments are listed, never counted in the window.** A current senior with a
  public commitment goes on the roster (the Brooke Busby precedent) and stays out of the
  funnel, the sport bars and the window rows (P4, D1, all levels) until the window rolls,
  signed or not. They **are** the value of the `seniors-committed` Compare row (plan `seniorsrow`),
  which counts the current senior class at any level, verbal or signed.
- **Counted means listed** (user, 2026-11-22, plan `allcommits`). Every commitment a funnel
  total counts is a roster row with a name, at every school, so a parent can count the names.
  A college team in a sport outside the college athletics divisions (dance, cheer) gets
  `level: 'Other'` and `conf: '—'`. It counts in the funnel's all stage and on the all-levels
  Compare row, never in D1/P4 or the sport bars. Whether the sport offers scholarships is not
  the test: Division III offers none, and its athletes are listed. There is no off-roster
  count (`offRosterCommits` was removed); never add one back.
  An `Other` row needs the school to field that sport at varsity (it is on the school's
  Sports Offered card), because only then is the signee an athlete who may be named under
  the Student-name standard. A signee in a sport the school does not field (Carmel
  Christian's college dance signee: Carmel has no varsity dance team) is recorded in the
  source file with `[name withheld]`, and is neither listed nor counted.
- **The current senior class's commitments are always retained in their own file**,
  `<School> - Sports - College Commitments Class of <year>.md`, so that when the window
  rolls the class can be promoted into the counts without re-research. That file is never
  deleted; the roll merges its confirmed rows into the window file and leaves it in place.
- **No student is named in the record unless they have a documented commitment or were a
  lead that was ruled out.** Current students without a commitment are recorded as counts
  per sport. The rosters you pull are full of minors.
- **"Scholarship" is never claimed.** The card counts documented commitments to college
  athletics at any level: walk-ons count (Nick Arnold, Duke; Hayes Galloway, Clemson), D3
  counts, junior college counts.
- **No deploy.**

## Step 0 — Turn on Claude in Chrome

Tell the developer, before anything else:

> Make sure the **Claude in Chrome** extension is enabled and Chrome is open. Two sources
> return 403 to curl and to WebFetch and can only be read through the browser: RealGM's
> school page (every basketball graduate with the college they went to) and LaxNumbers'
> team recruits page (every lacrosse commit by class). On the Cannon passes they surfaced
> five of the eight basketball names and all eight lacrosse names.

Then load the browser tools in **one** `ToolSearch` call:

```
select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__browser_batch,mcp__claude-in-chrome__tabs_close_mcp
```

Call `tabs_context_mcp` with `createIfEmpty: true`, work in that tab, and close it at the
end. If the extension is not connected on a **full run**, stop and say so rather than skipping
RealGM — a pass without it will report basketball as "nothing found" when the answer was one
page away. On3's and SwimCloud's domains are **not permitted** in the extension (and both are
Cloudflare-blocked to curl); their data reaches you only through search snippets, so do not
spend a turn on either.

**Ask for Chrome in every mode. The full run requires it; `--seniors-only` can go on without
it if the user says so.** Current seniors have no college roster yet, so much of their evidence
is in commitment trackers and club lists that answer curl. But many of the schools' own sites
refuse scripted fetches, and those hold the signing-day posts; LaxNumbers and Instagram need Chrome
too, and Instagram needs the user signed in there.
List each source a run without Chrome could not open as **unchecked**, never as "none found".

## Step 1 — Which school

If the user did not name one, ask, unless they typed `--all`, which covers every high school.
Then read `src/data/schools.json` and `src/data/brands.ts` and **stop** on either of these:

- the slug is not in `schools.json` — "this skill only runs for schools in the web app; run
  `/add-school` first";
- `hasHighSchool: false` in `brands.ts` (Charlotte Prep, Trinity Episcopal) — a K-8 school
  has no College Pipeline card and no Compare rows.

**Mode.** `--seniors-only`, before or after the school, runs the steps as
[Seniors-only mode](#seniors-only-mode) changes them. Asking for it in plain words ("check
this year's seniors at Cannon") is the same as typing the flag. `--all`, or "check every
school's seniors", runs [All-schools seniors mode](#all-schools-seniors-mode---all). Anything else is
the full run: never assume a flag. Say which mode is running before you research.

If the school's `src/data/sportsPrograms/<slug>.ts` has **no `pipeline` card**, say so:
the sweep can still run, but a card the school never had is a **new card** under the UX-design
gate, and the handoff must say the user's approval is needed before `/implement`. A school with
a card needs no approval — every change fills existing fields.

Read before researching, and write down what the card holds today: `roster[]` (names,
classes, levels), `funnel[]` counts, `sportBars[]`, the four Compare values
(`p4-commits-2426`, `d1-commits-2426`, `all-commits-2426`, `seniors-committed`) and their
`quals.<slug>.text`,
and the existing provenance files `source-material/sports/<slug>/<School> - Sports - College
Commitments 2024-2026.md` and `… - College Commitments Class of <year>.md`. The report in
step 5 is a diff against this.

**The window check — run it every time, and say the result.** The Power 4 and Division I
rows cover a three-class window; its last year is in the keys (`…-2426` → 2026). Work out
the current senior class (the school year's end: month ≥ 7 → year + 1, else year) and the
most recently graduated class (current − 1; a class counts as graduated from 1 June). If
the most recently graduated class is **later than the window's last year, tell the user it
is time to roll the window by one**, and that the roll is its own plan, not part of this
school's refresh: rename the three window keys (`…-2426` → `…-2527`) and their labels and notes, recount
every school from the retained `College Commitments Class of <year>.md` files (promoting
that class's confirmed rows into each school's window file), move the `seniors-committed`
row and the roster's verbal block to the new senior class, change the class year that the code
leaves out of the counts (`CURRENT_SENIOR_CLASS` in `src/lib/pipeline.ts`, and the same
`"'27"` typed in rule R2 of `scripts/check_consistency.mjs`), and update the floor paragraph in
`CLAUDE.md`. Never roll the window inside one school's refresh — the rows are comparable
only if every school rolls together. (Set 2026-11-08 with the user; Cannon's 2027 verbals
are the first class waiting on it.)

## Step 2 — Pull the rosters

Scope is **every varsity sport the school fields.** The first Cannon pass covered six
"major" sports and missed eight lacrosse commits, five of them Division I and one Power 4;
across the roster schools, lacrosse, track and swimming each produce more commitments than
volleyball, and Davidson Day's Power 4 list includes an equestrian. The roster pull is
cheap once MaxPreps answers, so pull them all. Depth is tiered in step 3: full per-name
cross-reference wherever a sport has a commitment database, grouped searches plus a
college-roster check where it does not (cheer, equestrian, crew). Say in the record which
tier each sport got.

**The school's own site first.** Find the team pages. A Finalsite athletics site (Cannon:
`athletics.<school>.org/teams/team-details/~athletics-team-id/<id>`) server-renders the
roster with class years, so `curl` works; other platforms differ, so look before assuming.
Two traps: out-of-season teams show an empty roster ("No players were found"), and the roster
is **cleared between seasons**, so last year's seniors are not there and Wayback usually has
no snapshot. The school's site gives you the current classes; it rarely gives you the
graduates.

**MaxPreps for the past seasons.** `https://www.maxpreps.com/nc/<city>/<school>-<mascot>/<sport>/<yy-yy>/roster/`
answers `curl` with a browser user agent and server-renders a `<tr>` table of name, grade and
position. Use the **path form** for a past season (`/basketball/24-25/roster/`); the
`?season=` query form silently returns the current season. Pull the last three seasons and the
current one for each sport. Sport slugs that are not obvious: girls soccer is
`/soccer/girls/spring/`, girls tennis `/tennis/girls/fall/`, girls golf `/golf/girls/fall/`,
cross country `/cross-country/`, and `/track-and-field/` and `/swimming/` 404 for Cannon in
every season. Golf and wrestling pages often exist with an empty table. A sport that 404s or
is empty for every season is recorded as **unchecked**, not as a null. Football may live
under a second MaxPreps school slug (Cannon's is `cannon-cannon-concord-academy-cougars`);
search "MaxPreps <school> football roster" to find it.

From each roster, list the seniors (`Sr.`) by season — those are the graduating classes in
the 2024–26 window — and the current seniors, who are the verbal-commitment candidates.

## Step 3 — Cross-reference every senior

**Start with the HighSchoolOT recruiting trackers — one page per sport, statewide, and
they answer curl.** The hub is
`https://www.highschoolot.com/story/recruiting-tracker-see-where-nc-s-high-school-athletes-are-committed-to-play/21296096/`;
it links 17 trackers (baseball, softball, boys and girls basketball, boys and girls
lacrosse, boys and girls soccer, boys and girls swimming & diving, boys and girls tennis,
boys and girls golf, volleyball, wrestling, football via NC Football News). Fetch every one
and grep the school's name; each hit prints `<name>, <school> — <college>` under a division
and class heading. On Cannon this surfaced a girls basketball commit no other source had
(confirmed on Elon's roster), the sport behind a "Not published" row (confirmed on the
college's volleyball roster) and a tennis lead the college's roster did not confirm. The
trackers are reader-submitted and run a class or two behind, so they are the map, not the
confirmation.

Then work sport by sport, in this order of sources; stop at the first confirmation and
record it.

| Sport | Best first source | Then |
|---|---|---|
| Basketball (both) | **RealGM school page** in Chrome: `basketball.realgm.com/highschool/teams/<id>/<School>` — HS grad year and College column for every player it knows | the college's roster page; Prep Girls Hoops player pages (girls; show "Committed"); Phenom Hoop Report |
| Football | **NC Football News commitment tracker** per class (`/2026-north-carolina-high-school-football-college-commits/`, `/2027-…`; the 2024 and 2025 slugs differ — search) | 247Sports player page via WebFetch (rating, Composite ranks, "Hard Commit"); the college's roster page |
| Lacrosse (both) | **LaxNumbers team recruits page** in Chrome: `laxnumbers.com/team_info.php?y=<year>&t=<id>&s=2` (boys; find the id by search), one page per season, columns Name · Class · Club · Pos · Div · College | the college's roster page; Inside Lacrosse; the Charlotte Observer's All-Observer lacrosse teams (June, via Yahoo) name commits |
| Volleyball | **PrepVolleyball school page** (`/high-school-volleyball-details/women/<school>/hsid-<id>`) lists every commitment it tracks | the college's season preview or roster |
| Soccer | TopDrawerSoccer team profile (user-submitted — a commitment there is a lead) | the college's roster |
| Baseball / softball | Perfect Game and Prep Baseball Report via search | the college's roster |
| Swimming | SwimSwam and Swimming World via search ("<name> commits"); the Charlotte Observer's preseason swimming preview names verbals | the college's roster (SwimCloud is blocked both ways) |
| Tennis | TennisRecruiting.net commitment lists via search | the college's roster |
| Track / XC | MileSplit NC signing coverage via search | the college's roster |
| Golf | Junior Golf Scoreboard commitments via search | the college's roster |
| Field hockey | MAX Field Hockey commitments via search | the college's roster |
| Wrestling | InterMat / FloWrestling commit lists via search | the college's roster |
| Any | Grouped OR-searches of 4–6 names + "commit OR roster OR college" (graduates only; a current senior is searched one name at a time, see below) | the Charlotte Observer preseason previews (via Yahoo), which print "committed to …" for every school in one article: swimming and girls/boys basketball in early November, lacrosse and baseball/softball in February–March, the All-Observer teams each June |

### The current-senior pass (feeds `seniors-committed`)

The yearly refresh of the *Current seniors committed* row is a different job from a
graduate refresh, and the eleven-school sweep of 2026-11-08 (plan `seniorsrow`) set its rules:

- **Time it to the signing waves.** Schools publish their named signing-day posts in three
  waves — mid-November (early period opens the second Wednesday), early February and late
  April — and the HighSchoolOT trackers fill in after each. A sweep run before mid-November
  read `'0'` for five of eleven schools whose posts were simply not up yet. Run the pass after
  each wave; a value taken earlier is provisional and the file must say so.
- **Run it roster-wide first.** The strongest sources list every school at once, so read each
  once and grep every school you are covering: the NC Football News class tracker, 247Sports' NC class
  rankings pages (football and basketball), Team 91 Charlotte's "The Scoop — The
  Commitments" and Ultimate Lacrosse Charlotte's and Team 91 Carolina's commitment pages,
  Prep Baseball Report's NC class rankings, PrepVolleyball's class watchlist, and the
  Observer previews above. [`signing-sources.md`](signing-sources.md), *Whole lists*, has the rest,
  with links. Read each list whole **before** searching for any name: on 2027-01-02 the lists
  named commits that no name search had found. Only then go school by school for the schools' own posts.
- **Read the Observer's articles in full, not only their lists.** Its previews and All-Observer
  teams also say "has committed to …" and "signed with …" in the running text. Search each article
  for every "commit" and "sign", and for each school's name.
- **Then search one name at a time, with the search tool's `extended` mode.** A search for several
  names at once drops some of them without saying so, and `standard` mode is too shallow. In the
  twelve-school run (plan `allseniorsjan27`) grouped and `standard` searches missed four real commitments.
- **The school's own posts are on its website and its official Instagram accounts, and
  [`signing-sources.md`](signing-sources.md) lists both for every school.** Read every place in
  the school's section, in every mode, the way that file says; do not search for them again. A
  post there that names the athlete and the college is the school speaking, so it confirms the
  commitment alone. **Official accounts only** (user, 2027-01-01): an account that calls itself
  unaffiliated or student-run is not used, even as a lead. Read only: never follow, like or
  message. An account that will not open is **unchecked**. In the first test (2027-01-01) Covenant
  Day's account named three fall signees while the app still showed 0.
- **Confirm the class year on the school's roster before counting.** Read every team page on the
  school's own site, not only MaxPreps. [`signing-sources.md`](signing-sources.md), *Rosters with
  class years*, says which sites print the class. The previews mix
  juniors and seniors in one list: two Providence Day swimmers committed to Florida and UNC
  were juniors (Class of 2028) and would have inflated the row.
- **Grade the evidence.** A club's own newsletter about its own players counts as a source
  (Team 91's Scoop confirmed a LaxNumbers-only lead). A tracker and a roundup from the same
  publisher count once (two NC Football News items left two Charlotte Catholic commits as
  leads). An athletic director quoted on the record in a newspaper is the school speaking
  (Gaston Day's Stanford swimmer). Prep Baseball Report and Perfect Game are independent of
  each other. A self-reported profile (SportsRecruits, a TopDrawerSoccer team page) is a
  lead; TopDrawerSoccer's editorial recruiting roundups are a source.
- **Write the per-class file for every school you are covering, including the zeros**, and carry the leads
  in it so the next wave's pass starts from them (Step 6).

**A user-submitted database alone is a lead, not a row.** LaxNumbers listed three Cannon
Class-of-2027 verbals that no second source confirmed; they stay in the record as leads. A
lead confirmed by a second reader-submitted list (HighSchoolOT + SportsRecruits) but absent
from the college's published roster for the entry year is also **not** a row — one Cannon
girls lacrosse commit was missing from the college's roster for the season she should have
joined, which reads as a decommit until the college says otherwise.

**The confirmation is the college's own page.** Sidearm roster pages (`goheels.com`,
`ecupirates.com`, `hscathletics.com`, `generalssports.com`, `athletics.hamilton.edu`,
`region10sports.com` for NJCAA Region 10, …) all answer `curl` and print
"Hometown / High School", which is also your graduate-test evidence. A signing release
("<College> signs <name>") is as good. A tracker, a fan forum or an athlete's own social bio
is a second source, never the only one. The school's own official account is different: it is the
school's announcement.

**Transfers.** A player's current team is often not the one they signed with out of high
school (Swartz Miami → Creighton; Baker East Carolina → Western Carolina; Galloway North
Carolina → Clemson). The card shows the **college committed to out of the school**; the
move goes in one `rosterNote` sentence and in the record.

**Name forms.** Use the school's own roster spelling (`Marcus Sales`, not the recruiting
sites' `Marcus Sales Jr.`), unless the school's roster prints a legal name nobody publishes
under (`Gary Cooler` → `Tripp Cooler`, which the school's own preview to the Observer uses).
Record the choice.

## Step 4 — Classify

- **Power 4 = SEC / Big Ten / ACC / Big 12, plus Notre Dame in every sport** (user, 2026-11-22,
  settled S8). A Notre Dame row is always `level: 'P4'`. Its `conf` is the real one: `FBS Ind.`
  for football, `ACC` for the sports it plays there. A card with a Notre Dame row says "plus
  Notre Dame" where it defines Power 4.
- **Level and conference strings reuse the existing vocabulary** — grep
  `src/data/sportsPrograms/*.ts` for `level:` and `conf:` before writing a new one. The
  American Athletic Conference is `'American'` (5 uses) not `'AAC'` (3); Furman is
  `'Southern'` where the school's own file already uses it. A new string is a new translation
  unit in nine locales.
- **Junior college** (NJCAA) is `level: 'JUCO'`, with `conf: 'NJCAA'`. A college team outside
  any association (dance, cheer) is `level: 'Other'`, with `conf: '—'`. Never file either one
  as `'D3'` (plan `allcommits`). Take a college's association from that college's own
  athletics site for the current season, never from RealGM or memory. A `rosterNote` that
  uses JUCO explains it once: "JUCO = junior college, a two-year college." An `Other` row is
  explained in the `rosterNote` too ("Other marks …").
- **`rank247`** only when 247Sports publishes a Composite rank (football and basketball);
  omit the field otherwise, never a placeholder. Read the live page before typing the numbers
  — a September rank and the final Composite differ.
- **Sport labels** reuse existing units: `'Boys Basketball'`, `'Girls Basketball'`,
  `'Football'`, `'Volleyball'`, `'Swimming'`, `'Track & Field'`, `'Boys Lacrosse'`,
  `'Girls Lacrosse'`, `'Boys Tennis'`, `'Girls Soccer'`. A sport that no source publishes
  stays `'Not published'` — and a tracker for a different sport may be what fills it (the
  volleyball tracker named the sport behind Cannon's "William Smith" row).
- **When sources disagree on the sport**, follow the editorial source, record the
  disagreement in the per-class file, and re-check the college's roster when it is
  published. The school's own post settles it: a Charlotte Catholic Bucknell commit was a soccer
  forward to TopDrawerSoccer and a lacrosse midfielder to his club, and the school's signing post
  said lacrosse.
- **One college, one conference, within a sport group** (`check:consistency` R12). Football,
  wrestling, lacrosse, and swimming and diving are each their own group, because a college can play
  those outside its main conference: Air Force lacrosse is in the ASUN. Take the conference from
  that sport's own page. If another correct row fails R12, add a group to the check, never a school
  to skip.

## Step 5 — Report

Print, before any persistence, so the user sees the result:

- **New athletes** in the 2024–26 window, each with college, conference, level and the
  confirming URL; **changed rows** (a sport filled, a conference corrected); **verbals** for
  the current class, marked as uncounted.
- **Ruled out**, each with the reason (graduate test, offer-not-commit, mislabelled school,
  unverified).
- **The deltas**: funnel before → after (committed / D1 / P4), by-sport counts, and the
  three window Compare values (P4, D1, all levels) and `seniors-committed`, before → after.
- **Nulls** (what was searched and found empty, as counts per sport and class) and
  **unchecked** (rosters that could not be retrieved) — kept apart, because a null is a
  finding and an unchecked gap is not.

A pass that finds nothing new is a useful result: it converts "almost certainly
undercounted" into a confirmed floor, and the record says so.

## Step 6 — Persist

Write, uningested (`/implement` runs the ingest on a branch):

1. **Rebuild** `source-material/sports/<slug>/<School> - Sports - College Commitments 2024-2026.md`
   — keep the filename, which already folds onto the `matriculation` key in
   `src/lib/metrics.ts`. Shape it like Cannon's: provenance header with the standard applied
   and the graduate test, a Sources list with every URL, one table per class with a
   *Confirmed by* column, totals → app metric values, a Class-of-<current> verbal appendix,
   and an *Excluded* list.
2. **New** `source-material/sports/<slug>/<School> - Sports - Varsity Roster Cross-Reference <year>.md`
   — scope, which rosters were pulled and from where, which sources were reachable, the
   nulls and the unchecked gaps, the leads ruled out. Names only for committed or ruled-out
   athletes. The `/roster cross-reference/i` rule folds it onto the research dossier; if that
   rule is not yet in `src/lib/metrics.ts` (it ships with plan `cannoncommits`), the plan
   must add it.
3. **One superseded note** in the school's `… - Sports - Redesign Research 2026.md` (or
   whatever its sports dossier is called) above the section the old pipeline table sits in,
   pointing at the two files.
4. **Write or extend** `source-material/sports/<slug>/<School> - Sports - College Commitments Class of <year>.md`
   for the current senior class — every public commitment found (verbal or signed, any
   level), each with its sources and a *Confirmed by* column, plus the leads that failed the
   two-source rule. It folds onto `matriculation` via the `/college commitments/i` rule. This
   file is the value of the `seniors-committed` Compare row and the data the window roll
   promotes, so it is written **even when the class has zero commitments** (the sweep itself
   is the finding) and is **never deleted**.

## Step 7 — Hand off to `/plan`

Invoke `/plan` with the name `<slug>commits` and a brief that mirrors
`.claude/plans/cannoncommits.md`: the per-athlete verification table, the exact roster
rows in the card's conventions (in `roster[]` the graduates come first, P4 → D1 → D2 → D3 →
NAIA → JUCO → Other within a class (plan `allcommits`), and the current seniors are the last
block; the card does the sorting, newest class first; roster `cls` is an apostrophe plus two digits (`"'26"`), matching
Providence Day, and `tsc -b` rejects any other form), the funnel counts and widths, the sport bars, the five prose fields to
rewrite (`headline`, `subhead`, `funnelNote`, `realityCheck`, `rosterNote` — never say what
was searched or could not be found; say what the school does or does not publish), the
`sources[]` additions, the four Compare values — the three window rows (P4, D1, all levels)
and `seniors-committed` (the count of the per-class file's confirmed rows, any level) — and
the shared `quals` text, the `metrics.ts` rule if needed, and the Phase 2 unit forecast (five
`sports` prose units, plus one `metric-values` unit per changed qual string, plus the
value-only cells, which carry by token substitution; new roster rows attach to
existing identifier units; roster indexes shift, so the splice matches by stamp, never by
path). Two-phase, as every card change with prose is. Say whether the UX gate applies (no
`pipeline` card today → yes), and repeat the window check's result so the plan records it.

## Seniors-only mode

`/athlete-commits <school> --seniors-only` refreshes one school's current senior class: the
last block of rows on its College Pipeline card and its *Current seniors committed* Compare
cell. It pulls no past season and re-checks no graduate. Run it after each signing wave
(mid-November, early February, late April). It covers **one school per run**: the
statewide lists name every school at once, so the report may mention another school's hit, but
only the school asked for is recorded and planned. For every school, use
[`--all`](#all-schools-seniors-mode---all).

| Step | With `--seniors-only` |
|---|---|
| **0** | Ask for Chrome; may continue without it. |
| **1** | Same school checks. Read only the `College Commitments Class of <year>.md` file (its *Leads* are where this run starts), the card's current-senior rows, `rosterNote` and the `seniors-committed` cell. Run the window check and the **class guard** below. |
| **2** | **The current season only**, every varsity sport: the school's own team pages, then MaxPreps' current-season roster. Pull no past season. |
| **3** | Re-check every listed row and every lead first. Then run *The current-senior pass* for this one school: the statewide lists (the HighSchoolOT trackers included), then each sport's commitment sources in the Step 3 table for the current class (LaxNumbers, SwimSwam, PrepVolleyball and the rest), then the school's own signing posts: every place in its section of [`signing-sources.md`](signing-sources.md). Skip that table's college-roster checks and the RealGM graduate list. |
| **4** | Same vocabulary. |
| **5** | Report new, changed (verbal → signed, switched college), removed, leads, none found and unchecked, then `seniors-committed` before → after. No funnel or window deltas: they cannot move. |
| **6** | Write or extend only the `College Commitments Class of <year>.md` file, with a dated sweep entry. Do not rebuild the 2024–2026 file, the roster cross-reference or the dossier note. |
| **7** | `/plan` as `<slug>seniors`, with the brief at the end of this section. If that name is taken, add the month (`<slug>seniorsapr`). |

**Class guard.** Work out the current senior class with Step 1's formula and compare it with
`CURRENT_SENIOR_CLASS` in `src/lib/pipeline.ts`. That constant is the only class the card keeps
out of its counts.

- **The code's class is earlier** (from 1 July, until the window rolls): a row for the new class
  would count as a graduate everywhere. Save the record, tell the user the window roll comes
  first, and hand off no card or Compare change. The record still lands through a record-only
  plan.
- **The code's class is later** (June, after the window has rolled): the class that just
  graduated is already in the counts, and the next one is not in its senior year yet. Say so and
  stop; run again from 1 July.
- **They match, but it is June:** the class has graduated. Say the roll is due.

**What replaces the graduate test.** The athlete is on the school's current roster as a senior.
A junior is left out. An athlete who has left the school comes off the card. A team whose
season has not started may have no roster yet: confirm the class year from the school's own
post or another source that prints it, and say in the record which one. If nothing does, the
athlete is a lead.

**A changed mind.** A seniors run can lower the count as well as raise it. If an athlete
decommits or switches college, change or remove the row and let the count follow. Keep the old
entry in the class file, with the date and the source.

**Signed is still uncounted.** A signed senior stays in the current-senior block until the
window rolls, because the code leaves the class out, not the signature. Every card's
`rosterNote` carries the same three sentences about these rows (plan `allseniorsjan27`): current
seniors with a public commitment, "verbal or signed", not counted "until the class graduates". They
stay true when somebody signs, so leave them alone, and copy them word for word to a school that gets
its first current-senior row. What does need a change is any sentence that counts or names the
seniors, or that gives a 2024–26 count without its years now that more rows sit in the table below it.

**Graduates found by accident are leads, not work.** Name them in the report, suggest a full
run, and leave the window rows alone.

**A run that finds nothing still leaves a record.** Write the dated sweep entry and hand over a
one-phase, record-only plan: the file is tracked and ingested, so it lands through a PR.

**The brief to `/plan`** carries:

- the per-athlete verification table;
- the exact rows, added at the end of `roster[]` so no other row's translation path moves, and
  any row removed;
- the `sources[]` additions;
- the `seniors-committed` value and its trailing comment;
- **every sentence on the school's page that counts or names its current seniors.** Grep the
  school's `src/data` modules for the athletes, "current senior" and the class year. Cannon's
  `subhead` counts its seniors and names their Division I colleges, and another of its Sports cards
  names one of them. A school's first current-senior row needs the shared `rosterNote` sentences, and its last one
  leaving takes those sentences away;
- the ingest step;
- the window check's result and the class guard's.

It states that the funnel, the bars, `headline`, `funnelNote`, `realityCheck` and the three
window cells do not change, unless one of them restates the seniors.

**Phases.** Two-phase when a sentence or a sport label new to the app changes. Otherwise one
phase, but **a changed row or cell is never English-only work**: each row's `sport` and each
Compare value is looked up by its position in the nine overlays. The plan splices and rebuilds
`sports` and `metric-values` for every locale (`i18n_splice_work.mjs`, then `i18n:build`), or the
new row's sport shows in English everywhere. A splice that adds untranslated units means
the plan is two-phase after all.

## All-schools seniors mode (`--all`)

`/athlete-commits --all` runs *Seniors-only mode* for **every high school in the app**, one school
after another, and hands over one plan. It is for the weeks after a signing wave. It covers
current seniors only: `--all` and `--all --seniors-only` are the same run, and no run covers every
school's past seasons.

**⛔ Every school gets the full single-school pass** (user, 2027-01-01: "--all needs to keep the
thorough methodology"). A school's result must be the one `/athlete-commits <school>
--seniors-only` would have given on the same day. That means every varsity sport's current roster,
every row and lead re-checked, every sport's commitment sources, and the school's own signing
posts. This is not a light sweep like `/admissions-refresh --all`. **When time or tokens run
short, cover fewer schools in the sitting, never less of a school.** Do not skip a school or a
sport because the statewide lists had no hit for it, or because its last run found nothing.

**Which schools.** Every slug in `schools.json` whose entry in `brands.ts` does not say
`hasHighSchool: false`, in `schools.json` order. Work the list out on each run, and never type a
count. `--all` with a school named contradicts itself: ask which one the user meant.

**Before the first school:**

1. **Chrome** (Step 0). If it drops out partway, stop and ask the user to reconnect it. An earlier
   "go on without it" covers only the school it was said for.
2. **The window check and the class guard**, once for the whole run. In June, or when the code's
   class is later, stop here. When the code's class is earlier, tell the user the run can save
   records only, and ask before spending the time.
3. **Open plans.** Read `.claude/plans/INDEX.md` for an unimplemented plan that changes any
   school's current-senior rows (`<slug>seniors`, `<slug>commits`, an earlier `allseniors…`). Name
   it and ask, or two plans will edit the same rows.
4. **The progress file**, `reports/athlete-commits/all-seniors/PROGRESS.md` (gitignored). If one
   is there for the same class, this run **continues** it. If a signing wave has opened since it
   started, or it is over 14 days old, ask whether to continue or start again, because the schools
   already done may be out of date.

**The statewide lists are read once, in full, and used for every school.** They are the same pages
whichever school is being checked, so this loses nothing. Save each page's text in
`reports/athlete-commits/all-seniors/statewide/` with its URL and read date, then search it for
each school by every name that school goes by ("Charlotte Latin", "Latin", "CLS"). A list read
more than 3 days ago is read again before the next school. Everything that is about one school is
read for that school, in its turn: rosters, LaxNumbers' and PrepVolleyball's school pages, name
searches, and its signing posts.

**Then, one school at a time, finish Steps 1 to 6 before opening the next:**

1. Re-read *Seniors-only mode* and *The current-senior pass* in this file. By the sixth school the
   start of the conversation has been summarized, and a method worked from memory gets thinner.
2. Run the pass.
3. Fill in the school's **coverage table** in the progress file: one row per varsity sport on its
   Sports Offered card, with the roster read (its URL, or unchecked and why), the number of
   seniors, the commitment sources tried, and the result. Write each commitment or lead found
   there with its URLs as you find it, so a run cut off mid-school does not lose it. Add a line for
   each place in the school's section of [`signing-sources.md`](signing-sources.md) (the website and
   every Instagram account, with the date it was read back to) and one for the rows and leads
   re-checked. Every other student is a count,
   never a name.
4. Write the school's class file (Step 6), a zero included.
5. Mark the school **done**, with its `seniors-committed` before → after, and print its short report.

**A school is done only when every sport has a row and every row has its sources.** A source that
would not open is tried again at the end of the run. If it still will not open, the school is
**done, with unchecked sources**, each one named in the final report.

**Stopping and picking up again.** A whole run can use more than one 5-hour limit, and that is
expected. Write the progress file after every sport, not only after every school, so a run cut off
by the limit loses one sport at most. Typing `/athlete-commits --all` again continues from the
first sport without a row. Before continuing, check that each done school's class file still
holds this run's dated entry: the files are uncommitted, and the working tree is shared. A fresh
window costs less than a long one, because the long one re-reads its whole conversation at every
step. So when a run stops at a limit, tell the user to continue it in a new window.

**The report.** One table, a row per school: `seniors-committed` before → after, new, changed,
removed, leads, and unchecked. Then Step 5's detail for each school where something moved. Say how
many of the schools are done. **Never report an unfinished run as finished**, and never list a
school not yet reached as "no change".

**One plan for all of it.** When every school is done, invoke `/plan` once, as
`allseniors<mon><yy>` (`allseniorsfeb27`), with a section per school that carries the whole
*Seniors-only mode* brief. One plan means one ingest, one splice and rebuild of `sports` and
`metric-values` per locale, and one review. A school where nothing moved contributes its record
only. The plan is two-phase if any school's part is. If the user wants the finished schools shipped
before the rest, hand those over, mark them **handed off** in the progress file, and use a
different plan name for the others. Delete `reports/athlete-commits/all-seniors/` once the plan
covering the last school is written: everything that lasts is in the class files.

## Wording for row notes and cell tips

Never write "documented minimum" (the plain-language hook flags it). Say what the school
publishes, then "so the real count may be higher", or end "The real count may be higher." when
the school's publishing is already described. A school that names every signee (Charlotte
Latin) gets no "may be higher" clause. No research bookkeeping: never "confirmed on",
"sweep" or "we found" (CLAUDE.md, "Research bookkeeping is dev-only"). Set by plan
`allcommits` (2026-11-22).
