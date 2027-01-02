---
name: wells-fargo-cup
description: >
  Add a school to the Sports area's Wells Fargo Cup card, or refresh the Cup data the app
  already shows. The repo picks the mode. A school without the card gets ADD mode: its rows in
  the shared ledger are re-verified against the association's own published tables, its "where
  the points come from" list is built from citable pages, and it gets a GO / NO-GO with the
  computed headline, tiles and table rows. A school that has the card, or no school named, gets
  REFRESH mode: a read-only script compares every ledger row and every cited link with the
  association's live tables, and the run ends in a correction, the yearly roll to a new finished
  season (always the user's call), or nothing to change. Use when the user types
  /wells-fargo-cup, or asks to "add the Wells Fargo Cup for <school>", "add the next school to
  the Cup card", "refresh the Wells Fargo Cup", "is the Cup data current", "are the 2026–27 Cup
  standings final", "roll the Cup to the new season". This skill writes ONLY source-material and
  the plan (via /plan), never app code.
---

# /wells-fargo-cup — add a Cup card, or refresh the ones we have

| Mode | The flow |
|---|---|
| **Add** | school → ledger re-verified → point sources confirmed → GO / NO-GO → source-material → `/plan` → `/implement` |
| **Refresh** | live tables against the ledger and the links → season roll, correction or nothing to change → source-material → `/plan` → `/implement` |

Add mode is the repeatable version of what built Providence Day's card
(`.claude/plans/wellsfargocup.md`, 2026-10-31). Refresh mode came on 2027-01-01 (plan
`cuprefresh`), once every high school in the app had the card.

The ledger (`src/data/wellsFargoCup.ts`) is **shared by every school**: it holds rows for every
covered school and the whole 4A field, and the card computes everything from it. So a new school
normally needs **data, not component changes**: a `cup` block in its module, plus any ledger
corrections this skill finds. And one standings refresh covers every school at once. Only the
point sources are per school.

## Hard constraints

- **This skill writes no app code.** In add mode its outputs are one
  `source-material/sports/<slug>/*.md` file and a `/plan` handoff. In refresh mode they are the
  records named in R7 and a `/plan` handoff.
- **Figures come only from the association's own published tables.** An AI research report
  is a lead to check, never a source. The report behind the original design matched 10 of
  60 official cells, and all ten were the most recent year: earlier seasons looked just as
  confident and were wrong.
- **Never type a computed figure.** Headlines, tiles and rows come from
  `src/lib/wellsFargoCup.ts`; run those functions rather than working one out.
- **Never write "recurring point source".** A sport appears only with a confirmed title or
  runner-up year.
- **No deploy.**

## Step 1 — Which mode

Read `src/data/schools.json`, the school's `src/data/sportsPrograms/<slug>.ts` and its
`src/data/brands.ts` entry. **The repo decides, so never ask the user which mode they want.**

| What was asked | What to do |
|---|---|
| A school in the app **without** a `cup` block | **Add mode** |
| A school in the app **with** a `cup` block | **Refresh mode**, plus a check of that school's point sources (R4) |
| No school named | **Refresh mode** for the whole Cup, and say so. If R1 names a high school with no Cup card, pass that on and offer add mode for it |
| A K–8 school (`hasHighSchool: false` in `brands.ts`) | **Stop.** A K–8 school has no Cup |
| A school that is not in `schools.json` | **Stop.** Run `/add-school` first |
| A name that could be two schools, or that matches none | Ask which school |

# Add mode

## Add mode, Step 2 — Re-verify the ledger

Run the script, which fetches **every season** and compares every NCISAA row, the division
leaders and the field sizes with the ledger. Never compare the tables by eye.

```bash
node --experimental-strip-types .claude/skills/wells-fargo-cup/standings.mjs
```

It reports a school that is placed on a page and missing from the ledger, which is how a new
school's rows show up. Add `--rows <season>` to print ledger-ready lines for 2A, 3A and 4A, and for
the 1A schools the ledger already names. So **a new 1A school's tables are read by hand**. Exit 2
means a page could not be read, and then nothing it printed counts as clean.

The tables are plain HTML, so `curl` with a browser user agent works for a look at one page.

**URL traps** (under `https://www.ncisaa.org/recognition/wells-fargo-cup/`):

| Season | Path |
|---|---|
| Newest season, **finished or not** | `current-champions/` |
| 2025–26 | `past-champions-2025-2026/` |
| 2024–25 | `past-champions-2024-2025/` |
| 2023–24 | `pastchampions2023-2024/` |
| Older | `past-champions/past-champions-2022-2023/`, and the same shape for earlier years |

**`current-champions/` moves on in the middle of a season.** It showed the final 2025–26 table on
2026-11-06 and an unfinished 2026–27 table, fall points only, on 2027-01-01. The finished season
moves to its own page, which the site's menu links. **Cite a finished season at its own page.**
A `current-champions/` link keeps working and opens the wrong year, as it did on 11 school pages.
Use it only while the finished season has no page of its own, and run refresh mode again in January
to change it.
**Every page prints its class and season in the text above each table**, so read that before
trusting a table.

**Parsing traps:**

- **Header cells inside a table are unreliable.** The 2025–26 3A table prints "26" where "PLACE"
  should be. Take the class from the line above the table. The four tables run 1A, 2A, 3A, 4A in
  order, one per class.
- A blank cell means 0.
- Places are copied **as published**, even when out of order. Two are already known: in
  2022–23 4A, Carmel Christian is 14th with 142.5, below Wesleyan's 14th with 147.5, and
  2024–25 3A runs T7, T7, 8 with Hickory Grove at 12.
- A `T` place is a tie: `tied: true`.
- Assert fall + winter + spring equals the total on every row you read. If it does not,
  you have misread the table.
- **A row published with a blank place stays out of the ledger.** `CupRecord.place` is a
  required number, so inventing one would break "copied as published". The cell shows an em
  dash, and the source file lists each such row. A school with no placed season is not on
  the card.

**The table claims the whole division.** Its heading says "every NCISAA 3A school", and
`check:cup` fails on a gap. So a school outside 4A brings every school in its division, for
every season it played there, into the brief, on or off the roster. A school that moved
class needs its rows in the other class too, or those cells read as an em dash rather than
"In 3A". Two rows elsewhere do not sum as published (2021–22 1A Victory Christian Center
and 2A Westminster Catawba Christian). Such a row keeps its total and drops its splits, and
the source file records the published cells.

**A school outside 4A whose division is already in the ledger may need only a row or two,**
because a school that moved class left that division short. Gaston Day needed one row,
Berean Baptist's 2024–25, since Davidson Day had moved to 3A by then.

**If the script shows a newer season that looks finished,** that is a season roll, which moves
every school's card. Follow [refresh mode](#refresh-mode) from R2 first, and keep the new school's
card out of that decision.

### NCHSAA branch (Charlotte Catholic)

The public-school association is a different source. The ledger holds all six Charlotte
Catholic seasons, so a later NCHSAA school starts from the same pages:

| Season | Final standings |
|---|---|
| 2020–21 | `https://www.nchsaa.org/2020-2021-wells-fargo-state-cup-winners-recognized/` |
| 2021–22 | `https://www.nchsaa.org/wells-fargo-state-cup-competition-winners-2021-22-announced/` |
| 2022–23 | `https://www.nchsaa.org/nchsaa-announces-2022-2023-wells-fargo-cup-and-conference-cup-champions/` |
| 2023–24 | `https://www.nchsaa.org/2023-24-wells-fargo-cup-winners/` |
| 2024–25 | `https://www.nchsaa.org/wells-fargo-state-cup-standings-update-2/` |
| 2025–26 | `https://www.nchsaa.org/2025-2026-wells-fargo-cup-champions/` |

- **Only the top is published:** the top 10 per class, and the top 5 in 2025–26. No page holds
  a whole division, so the table says "top finishers, as published" and a dash means not
  listed. Never chase a full field or invent one.
- **There are no splits.** No final season has fall, winter or spring totals, so the bars and
  the best-season tile hide. That is expected.
- **Points can change after announcement, and a dated page can carry later figures.** The
  2024–25 page is dated March 2025 and prints the August correction. Check a second report
  and record any disagreement in the source file.
- **A season that stays unverified is left out** and shows an em dash, **never an estimate**.
- **The sport evidence** lives in `https://www.nchsaa.org/record-books/`, whose record-book
  pages are HTML tables, in per-sport PDFs, and in the site's search API
  (`https://www.nchsaa.org/wp-json/wp/v2/`).
- **A recap can omit a runner-up** that the meet's own team rankings show, so read the
  rankings before dropping a year.
- **The wrestling question is answered.** The association runs men's and women's individual
  championships under one Wrestling entry, so `CUP_SPORTS.NCHSAA` keeps one `both` chip.
- **Division leaders are added with the card.** `CUP_DIVISION_LEADERS` holds each division a
  card shows, so a new NCHSAA division brings its places 1 and 2.

## Add mode, Step 3 — Build the point sources

The `record` card covers only three seasons while the table covers six, so the card cannot
be the starting point. Start from
`https://archives.ncisaa.org/index.php?sport=<id>&years=<yyyy-yyyy>` (a bracket for each team
sport) and the school's own title list, then confirm each title or runner-up year against a
citable page. Every entry needs a sport key that exists in `CUP_SPORTS[association]` for
that season, or `npm run check:cup` fails.

Archive traps:

- **2020–21 brackets are mirrored, and so are 2021–22 brackets in most sports**, so read them
  by team name rather than by side. A mirrored page prints the two finalists and the score but
  no winner. The published fall, winter and spring totals settle it: a scored finish must fit
  them.
- **Swimming team scores are in the PDFs on `admin.ncisaa.org`**, and cross country is in the
  timing pages the archive links, not in brackets.
- **`ncisaa.shotstat.com` may not resolve**, in which case golf rests on the school's list.
- **A school's own title list can be wrong as well as stale.** Davidson Day's over-claims two
  titles (boys soccer 2022, boys cross country 2022) and misses one (boys tennis 2026). The
  brackets and the term totals win.
- **A bracket prints each team's record by round, so the winner's record rises by one after
  the final.** That names the winner on most mirrored pages.
- **An earlier research pass or a news round-up can undercount as badly as a school's list
  over-claims.** Gaston Day's eight titles were 14. Fit every term total before trusting a
  count.
- **Where a golf or track result rests on press, the term total must fit it exactly.**
- **A bracket loser earns the average of the places its round shares,** so a quarterfinal loser
  is 22.5 in an eight-team bracket, 25 in seven and 27.5 in six. That matters in football,
  whose brackets vary in size, when fitting a term total.
- **A school's title list can stop early as well as over-claim.** Hickory Grove's omits
  softball's 2022 and 2023 finals and its 2025 boys track team title.

Years are calendar years of the event, not season labels: a fall 2025 title is `2025`.

Drop anything unconfirmed. A list of zero is valid and omits that panel, and the "Highlighted"
sentence with it.

**Check the list against the points before using it.** The card lists these sports under "Where
<school>'s points come from". Add up what each confirmed final earned and compare it with the semifinals and
quarterfinals. If one sport that never reached a final earned more than every sport on the list put
together, leave the list empty. SouthLake Christian (plan `southlakecup`) had one baseball runner-up,
45 points, against 225 from six boys lacrosse semifinals. Never fill the list with a sport that has
no title or runner-up.

## Add mode, Step 4 — Report GO / NO-GO

**GO needs at least one verified season for the school.** Print, so the user sees the
result before any build:

- verified seasons, and any ledger corrections found;
- the point sources kept, and the ones dropped with the reason;
- what the school would show, computed by a throwaway Node script importing
  `src/lib/wellsFargoCup.ts`: `headlineStats`, `divisionRows`, `cell` per season,
  `leadOverNext`, and `nearestRival`. The strings are `sports.cup.*` in
  `src/locales/en.json`.

Call out the never-won state (best-finish headline) and any "In 3A" cells where
they apply. Write that script to the scratchpad, not the repo.

**A school outside 4A brings dozens of homepages** into the master, one per off-roster school
on its table. Guessed domains often belong to another school, and an HTTP 200 proves nothing:
Davidson Day's table hit four parked domains that redirect by script, and four sites that were
some other school entirely. Load each page in a browser and confirm the name and the location.

## Add mode, Step 5 — Persist on a GO

Save `source-material/sports/<slug>/<School> - Sports - Wells Fargo Cup Standings 2020-2026.md`,
copying the shape of Providence Day's file:

- a `## Method` section with the retrieval date, every URL, and any disagreement with an
  earlier source;
- **every other `##` heading contains "Wells Fargo Cup"**, which folds it onto the sports
  research key rather than slugifying into a new card.

Leave it uningested. `/implement` runs the ingest on a branch.

## Add mode, Step 6 — Hand off to `/plan`

Invoke `/plan` with the name `<slug>cup` and this scope:

- ledger corrections, if any, and the rest of the school's division;
- the `cup` block in `src/data/sportsPrograms/<slug>.ts`;
- any `cup-finish`, `cup-titles` or `cup-best` cells on Compare that a ledger change moves;
- new `sports.cup.*` keys only if a sport or string is new.

No component changes are expected. **A needed one means the shared logic has a gap, so say
so** rather than special-casing the school. The plan is two-phase only if it adds a new
`sports.cup.*` string: source labels are skipped by i18n (`*.sources[].label`), so a
data-only school is single-phase.

# Refresh mode

| Step | What it does |
|---|---|
| **R1** | Run `standings.mjs`: links, rows, newest season |
| **R2** | Read the NCHSAA by hand, against Charlotte Catholic's rows |
| **R3** | Name the outcome: **season roll**, **correction** or **nothing to change** |
| **R4** | Check the point sources: the named school's, or every school's on a season roll |
| **R5** | Find every sentence that restates the Cup |
| **R6** | Report, and ask |
| **R7** | Save the records and hand off to `/plan` |

## R1 — Run the script

```bash
node --experimental-strip-types .claude/skills/wells-fargo-cup/standings.mjs
```

It reads the URLs from every school's own `cup.sources`, fetches each once plus
`current-champions/`, and prints three blocks. It writes nothing.

- **LINKS:** a cited page that prints a different season from its label. A moved link is a
  correction, even when every figure is right.
- **ROWS:** every NCISAA ledger row, the division leaders and the field sizes against the pages,
  and any school we hold that is placed in a class without a row, 1A included.
  "NOT COMPARED" means no page it read shows that season, so those rows are unchecked, not right.
  Two published rows that do not add up are known and print as notes, not findings.
- **NEWEST SEASON:** `IN PROGRESS` or `ALL THREE TERMS POSTED`, and where our schools stand.

**Exit 2 means the report is incomplete.** Say which page failed, and never call the Cup current
on that run. If the association changed its page layout, the script needs a fix, which is app
work for `/plan`.

## R2 — Read the NCHSAA by hand

The script does not cover the NCHSAA, because each season is a news post in its own format. Ask
its site search for the newest posts:

```bash
curl -s -A "Mozilla/5.0" "https://www.nchsaa.org/wp-json/wp/v2/posts?search=wells%20fargo%20cup&per_page=20&_fields=date,modified,link,title"
```

- Read by `modified` as well as `date`. The 2024–25 post went up in March 2025 and was still being
  changed in April 2026.
- A **"Conference Cup"** post is a different award. So is a regional-meeting award post.
- Compare each season's post with Charlotte Catholic's `CUP_RECORDS` rows, the other NCHSAA rows
  from the same post, and its `CUP_DIVISION_LEADERS`. The pages are in *NCHSAA branch* above.
- Note whether a final post for the newest season exists. A "Fall Standings" post is not one.

## R3 — Name the outcome

| Outcome | When |
|---|---|
| **Season roll** | A season newer than the ledger is **final in both associations** |
| **Correction** | A link, a row, a leader, a field size, a point source or a restated sentence is wrong for a season we already show |
| **Nothing to change** | Neither |

A correction never waits for a roll. If both apply, the roll's plan carries the correction too,
unless the user wants the correction now.

**When a season is final.** All three must be true:

1. all three terms are posted for all four NCISAA classes;
2. it is June or later;
3. the NCHSAA has posted its own final.

A filled spring column alone is not proof, because spring championships post over several weeks.
If anything is in doubt, ask the user.

**Both associations roll together,** because `CUP_SEASONS` is shared. If the NCISAA rolled first,
Charlotte Catholic would hold five of six seasons, and `check:cup` would require all three of its
Compare cells to be empty. Wait for both, unless the user decides otherwise with that cost stated.

**The card shows finished seasons only.** Fall-only points would look like a collapse for every
school. An unfinished table goes in the reply, marked unfinished, and no further.

**Nothing to change ends the run.** Print the newest standings for our schools, marked
unfinished, say what was not checked, and **write no files**. `/cup-episode` saves an unfinished
table when an episode needs one.

## R4 — Point sources

Use the method in *Add mode, Step 3*, its traps and its check against the points included.

- **A school was named:** check every title and runner-up year in its `cup.pointSources`, and look
  for finals the list misses.
- **A season roll:** do it for every school with a card, for the new season, and drop the years
  that leave the window.
- **Otherwise:** do not check them, and say in the report that they were not checked.

**Title years are calendar years, so sort them by term when the oldest season drops.** A fall year
Y belongs to season Y–(Y+1). A winter or spring year Y belongs to season (Y−1)–Y. So when 2020–21
leaves, a fall 2020 title goes, a winter or spring 2021 title goes, and a fall 2021 title stays.
**Exception:** the NCHSAA played some fall 2020 sports in spring 2021, so check Charlotte
Catholic's 2021 entries against its research record, not against this rule.

## R5 — Sentences that restate the Cup

Search `src/data/` for "Wells Fargo Cup" and "Wells Fargo Cups" every time. The list below is a
start, not a census. `scripts/data_dependents.json` (entry `wells-fargo-cup`) carries the same one.

| School | Where | What it says |
|---|---|---|
| Davidson Day | Sports: `record.seasonDetail` and `honors` | the 2023–24 Cup; Cups in 2019–20 and 2023–24 |
| Davidson Day | School at a Glance: History, 2024 | the 2A Cup and seven titles |
| Charlotte Catholic | Sports: the `offered` stat tile and `honors` | 10 Cups |
| Charlotte Catholic | College Support: twice | 10 Cups |
| Charlotte Latin | Sports: `honors` | eighteen Cups, most recently in 2019 |
| Charlotte Country Day | Sports: `honors` | won ten times, most recently 2021–22 |

**The counts are all-time figures from the school or the association.** Update one only from that
source, never by adding one to it. **Published podcast episodes are never changed.**

## R6 — Report, and ask

Always print:

- the outcome, and the script's own counts ("407 of 407 rows match");
- each finding as old value, new value and URL;
- the newest season's standings for our schools, marked unfinished when they are;
- what was not checked.

**A season roll is the user's decision, every time.** The window stays six seasons, because a
seventh column is a layout change that needs its own approval. So a new season pushes the oldest
one out, and a title can leave with it: Providence Day won in 2020–21, so it goes from 5 of 6 to 4
of 6 unless it wins 2026–27. Before asking, show for every school with a card:

- its place and class in the new season;
- Cups won and best finish, **before and after**;
- any title that leaves the window, by name.

Compute those with a throwaway script in the scratchpad, never by hand. `headlineStats` and the
other functions in `src/lib/wellsFargoCup.ts` take a ledger (`{ seasons, records, leaders }`) as
their last argument, so the new season can be tried without editing the app. Then ask whether to
roll now.

## R7 — Save the records and hand off

**Records.** One file per standings holder, not one per school: Providence Day (4A), Davidson Day
(3A and 2A) and Charlotte Catholic (NCHSAA).

- **Season roll:** a new `<School> - Sports - Wells Fargo Cup Standings <season>.md` in each
  holder's folder, in the shape of add mode's Step 5. If an `In Progress` file exists for that
  season, rename it with `git mv` and rewrite it. Never keep both.
- The 2020–2026 files stay as they are, as the record of the season that dropped.
- **Correction:** a dated entry under `## Method` in the file that holds the row. For a moved link,
  that is every file whose source list carries it.

Leave them uningested, as in add mode.

**Handoff.** Invoke `/plan`:

| Outcome | Plan name | Phases |
|---|---|---|
| Season roll | `cuproll<yy>`, such as `cuproll27` | **Two:** the Compare labels, notes and tooltips are translated |
| Correction | `cupfix<mon><yy>`, such as `cupfixjan27` | One when it moves no Compare text and no other sentence on a page. Two when it does |

### Season roll checklist

Hand `/plan` this table, filled in.

| What moves | Where |
|---|---|
| `CUP_SEASONS`: add the new season, drop the oldest | `src/data/wellsFargoCup.ts` |
| Rows and leaders: add the new season from `--rows <season>`, and remove the dropped one. `check:cup` fails on a leftover row, but only `standings.mjs` reports a leftover leader. The NCHSAA rows are typed from its post | same |
| **The 1A rows it prints**, for schools already in the ledger that now play 1A. Without them their cells read as a dash instead of "In 1A" | same |
| **Earlier 1A rows for a school new to the ledger.** Once its short name is in, the script reports each season it played 1A, and `--rows <season>` prints the line. Add the seasons still in the window | same |
| `CUP_FIELD_SIZES`, for 2A, 3A and 4A | same |
| Schools new to a table: a short name, and a homepage confirmed by name and city in a browser | same, `src/data/highSchools.ts` and `High School Destinations.md` |
| `CUP_SPORTS`, if an association added or dropped a sport (`https://www.ncisaa.org/sports/`). A new sport needs a `sports.cup.sport_*` key in all 10 language files | same |
| Point sources, and the season's citation link, for every school with a card | `src/data/sportsPrograms/*.ts` |
| The three Compare rows: labels, notes, values, sub-lines and tooltips | `src/data/metricValues.ts` |
| The expected figures, **worked out from the association's tables**. Never paste in what the code prints: that makes the check agree with itself | `scripts/check_cup_ledger.mjs` |
| The same file's 4A field-size rule. It expects every 4A school listed to have a ledger row, and fails if one finishes with no place | same |
| Sentences that restate the Cup | R5 |

**In June or July the finished table is probably still on `current-champions/`,** with no page of its
own. Cite it there, say in the plan that the link will move, and run this skill again in January.

### Known for the 2026–27 roll

From the fall tables, read 2027-01-01. Delete this section once that roll ships.

- Greensboro Day and Gaston Christian are in 4A. Forsyth Country Day is not.
- Four schools have no name or homepage in the app: Liberty Christian Academy (3A), and Cape Fear
  Christian Academy, Southeastern Christian and North Hills Christian School (2A). The three 2A
  schools played 1A before, so they also need 11 earlier rows, 2021–22 to 2025–26: Cape Fear
  Christian 5, North Hills 4 and Southeastern 2.
- **Salem Christian School (2A) is not new.** It is Salem Baptist Christian School under its new name
  (the note on that record in `src/data/highSchools.ts`), and the ledger holds it as
  `salem-baptist`. The script lists it as having no name. If it has a place in the final table, keep
  the slug and change its short name to Salem Christian in the roll itself, not before: the 2020–21
  page prints "Salem Baptist", so an earlier change breaks that match.
- Five schools already in the ledger are in 1A: Wayne Country Day, Statesville Christian, The
  O'Neal School, The Burlington School and Friendship Christian.
- Three 4A schools have no place yet: Gaston Christian, Saint Mary's and Carmel Christian. A school
  still unplaced in the final table gets no ledger row, and its `cup-finish` cell is empty. For
  Carmel Christian that also empties `cup-titles` and `cup-best`, which need all six seasons, so
  tell the user before the roll.

## When to run refresh mode

- **Late June or July**, once both associations have posted their finals. This is the roll.
- **September**, for late corrections.
- **January**, when the NCISAA page moves on and last season's link changes.
