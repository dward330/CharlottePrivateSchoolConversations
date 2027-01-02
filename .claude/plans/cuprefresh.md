---
name: cuprefresh
title: /wells-fargo-cup refreshes the Cup for schools that already have the card, and the 11 moved 2025–26 standings links are fixed
status: implemented
phases: 1
created: 2027-01-01
branch: feat/cup-refresh
prs: [698]
---

# `/wells-fargo-cup` gets a refresh mode

## Goal

`/wells-fargo-cup` can only add a card to a school that lacks one. All 12 high schools in the app
now have it, so today the command stops for every one of them. Give it a **refresh mode** that
checks the Cup data we already show against the associations' own tables, and plans the yearly roll
to a new finished season. Also fix the one thing a refresh would find today: on 11 school pages the
"2025–26 standings" source link now opens the 2026–27 table.

Done when `/wells-fargo-cup` and `/wells-fargo-cup <school with a card>` are written out step by
step, a read-only script beside the skill reports the ledger and the links as clean, and the build
passes.

## Context

**Single-phase: it adds no user-facing text.** It edits a skill, a script, documentation, 11 URLs
and research records. Citation labels do not change.

### The dead end today

`.claude/skills/wells-fargo-cup/SKILL.md` Step 1 stops when "the school already has a `cup` block".
Three places send ledger fixes to this skill anyway: `/cup-episode` Steps 2 and 3, the error text in
`scripts/gen_cup_episode.mjs` (~line 449), and `/site-recheck`'s Related list. Its Step 2 has one
paragraph on a newer season, which a run can reach only while adding a school.

### How the data fits together

- `src/data/wellsFargoCup.ts` is **one ledger shared by every school**: `CUP_SEASONS` (six seasons,
  2020–21 to 2025–26), `CUP_RECORDS`, `CUP_DIVISION_LEADERS`, `CUP_FIELD_SIZES` (latest season only),
  `CUP_SHORT_NAMES`, `CUP_HIGH_SCHOOLS`, `CUP_SPORTS`. So a standings refresh covers all schools at
  once. Only the point sources are per school.
- `src/lib/wellsFargoCup.ts` and `src/components/SportsProgram.tsx` compute everything on the card
  from it, `CUP_SEASONS.length` included. A new season needs no component change.
- Each school's `cup` block in `src/data/sportsPrograms/<slug>.ts` holds `pointSources` and `sources`.
- Three typed Compare rows in `src/data/metricValues.ts`: `cup-finish`, `cup-titles`, `cup-best`.
- `scripts/check_cup_ledger.mjs` (`npm run check:cup`, in the build) checks the ledger against
  itself and the Compare rows. It never reads the associations' sites, so it cannot see a moved link
  or a corrected score. It also holds about 35 hand-typed expected figures.

### What the live sites showed on 2027-01-01

- NCISAA `current-champions/` now shows **2026–27 with the fall column only**. Winter and spring are
  blank in all four classes. It still showed 2025–26 on 2026-11-06.
- 2025–26 moved to `https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions-2025-2026/`
  (HTTP 200, all four tables).
- The figures are right: a throwaway script compared all six seasons, and **all 407 NCISAA rows in
  the ledger match** on class, place, tie, splits and total.
- The NCHSAA posted its 2025–26 final on **June 25, 2026** and the fall standings on December 18,
  2025. A search of its site found no 2026–27 standings. Its 2024–25 post was corrected months
  after it first appeared.

### The wrong link

`` url: `${CUP_BASE}current-champions/` `` under the label "NCISAA Wells Fargo Cup standings, 2025–26"
in 11 files: `cannon`, `carmel-christian`, `charlotte-christian`, `charlotte-country-day`,
`charlotte-latin`, `covenant-day`, `davidson-day`, `gaston-day`, `hickory-grove-christian`,
`providence-day`, `southlake-christian` (all `src/data/sportsPrograms/<slug>.ts`). Charlotte
Catholic cites the NCHSAA and is not affected.

### Pattern to follow

`/transportation-and-carpool` (the repo picks add or refresh by looking for the school's data) and
`/summer-refresh` (a read-only `survey.mjs` beside the skill, three outcomes, and a season roll that
is always the user's call).

## Decisions

- **The repo picks the mode, never the user.** A named school without a `cup` block → add mode, as
  today. A named school with one → refresh, plus a check of that school's point sources. **No school
  named → refresh the whole Cup**, and say so; if a high school in the app lacks the card, name it.
- **The card keeps showing finished seasons only.** Fall-only points would look like a collapse for
  every school. An unfinished table is reported in the reply and goes no further.
- **The window stays six seasons.** When 2026–27 is final, 2020–21 drops off. A seventh column would
  be a layout change, which needs its own approval. Dropping a season can take away a title: Providence
  Day won in 2020–21, so it goes from 5 of 6 to 4 of 6 unless it wins 2026–27. So the report shows each
  school's before and after, and **the roll is the user's call every time.**
- **Both associations roll together.** `CUP_SEASONS` is shared. If the NCISAA rolled first, Charlotte
  Catholic would hold five of six seasons and `check:cup` would require all three of its Compare cells
  to be empty. Wait for both, unless the user decides otherwise with that cost stated.
- **A script does the comparing** (`standings.mjs`, read-only). Comparing 407 rows by eye is where a
  wrong cell gets through, and the prototype already works. It reads the URLs from the app's own
  `cup.sources`, so there is no second list, and it checks that each page prints the season its label
  names. That check is what catches a moved link.
- **The script covers the NCISAA only.** The NCHSAA publishes a news post with a handful of names, in
  a different form each year, so it is read by hand.
- **The script is not in the build.** It reads another site, so an outage there would fail our build.
- **No Chrome needed.** Both associations answer a plain fetch. Chrome is only for confirming the
  homepage of a school new to a table.
- **The link fix ships here**, because it is the first thing the new mode finds and a small data fix.
- **`/cup-episode` keeps its URL.** It uses `current-champions/` to mean the current standings, which
  is right, and it finds the finished season through `cup.sources`, which this plan corrects.

## Approvals needed

None. No card, row, tile or layout changes. Republishing the private Skills Guide artifact is a
standing rule.

## Source material

Written while planning, **uncommitted and not ingested**. Step 3 commits and ingests them:

- `source-material/sports/providence-day/Providence Day - Sports - Wells Fargo Cup Standings 2026-27 In Progress.md` (4A)
- `source-material/sports/davidson-day/Davidson Day - Sports - Wells Fargo Cup Standings 2026-27 In Progress.md` (3A and 2A)

Source: `https://www.ncisaa.org/recognition/wells-fargo-cup/current-champions/`, read 2027-01-01. The
names follow `/cup-episode` Step 3b. Every data heading contains "Wells Fargo Cup", so the ingest folds
them onto the existing sports key and no new card appears.

## Out of scope

- Adding 2026–27 to the ledger, the card or Compare. That is the first season roll, in summer 2027.
- Showing an unfinished season anywhere in the app.
- Any change under `src/lib/` or `src/components/`.
- Checking the 12 schools' point sources again. The refresh mode will do that for a named school.

## Steps

1. **Branch** `feat/cup-refresh` from a freshly pulled `main`. Carry over this plan, its `INDEX.md`
   row and the two source files above. Check `git status --short` first: another session was working in
   this tree on `seniorsonly` when this was written, and it edits `SKILLS.md`, `skills-guide.html` and
   `INDEX.md` too.

2. **Fix the 11 links.** In each of the 11 files listed above, change the 2025–26 entry's URL to
   `` `${CUP_BASE}past-champions-2025-2026/` ``. Leave the label alone.

3. **Fix the records and ingest.** Replace `current-champions/` with `past-champions-2025-2026/` on the
   2025–26 **source-list line** only, in the 11 `… Wells Fargo Cup Standings 2020-2026.md` files and in
   Providence Day's `… Division Sizes 2025-26.md`. In each, add one dated sentence under `## Method`: the
   association moved the 2025–26 table to its own page, seen 2027-01-01, and all its rows still match
   the ledger. Leave every Method sentence that says what the old URL showed on an earlier date, the
   three `Points 2026-27 Season.md` files, and "Current Standings" in `History and Scoring.md`: all are
   still true. Then run `ingest-source-material` for `sports`. If `src/data/schools.json` comes back
   reordered, restore the order from `HEAD`.

4. **Write `.claude/skills/wells-fargo-cup/standings.mjs`**, run with
   `node --experimental-strip-types`. Model the header comment on `summer-refresh/survey.mjs`. The
   parser that worked is in the appendix. It must:
   - collect every NCISAA standings entry from every school's `cup.sources` (label matches
     `/^NCISAA Wells Fargo Cup standings, (\d{4}–\d{2})$/`), and report any season where schools cite
     different URLs, or a season in `CUP_SEASONS` with no citation;
   - fetch each distinct URL once, plus `current-champions/`, about one second apart with a 20-second
     limit per page (the whole run should take well under a minute);
   - **links:** read the season the page prints ("4A Wells Fargo Cup Totals For 2025-2026") and report
     a page whose season is not the one in the label;
   - **rows:** compare each ledger row with its page on class, place, tie, splits and total, and report
     a ledger row missing from the page and a placed school missing from the ledger in a class it
     covers that season. Compare `CUP_DIVISION_LEADERS` and `CUP_FIELD_SIZES` too;
   - **newest season:** say which terms are posted (a term counts only when some school in every class
     has a figure for it) and print `IN PROGRESS` or `ALL THREE TERMS POSTED`;
   - with `--rows <season>`: print ledger-ready `CUP_RECORDS` lines for 2A, 3A and 4A, the places 1–2
     leader lines, the field sizes, and every school with no `CUP_SHORT_NAMES` entry;
   - with `--from <dir>`: read saved HTML instead of fetching, for the tests below;
   - exit 0 for a completed report, findings or not, and **exit 2 when a page cannot be fetched, prints
     no season, or does not give exactly four classes**. A page it could not read must never look clean.

   It prints 1A schools as a count only, since no school in the app plays there. Two published rows do
   not add up and are known: 2021–22 1A Victory Christian Center and 2A Westminster Catawba Christian.

5. **Rewrite `SKILL.md`** around two modes, keeping all of the add-mode content and traps:
   - **Front matter:** describe both modes. Add the triggers "refresh the Wells Fargo Cup", "is the Cup
     data current", "are the 2026–27 Cup standings final", "roll the Cup to the new season".
   - **Step 1, which mode:** the rule in Decisions. Delete "the school already has a `cup` block" from
     the stop list. K–8 schools and schools not in the app still stop. Rename the existing steps as
     *Add mode*.
   - **Step 2's URL table:** 2025–26 is `past-champions-2025-2026/`; `current-champions/` is the newest
     season, finished or not. Replace the sentence about a season rolling off the page with what
     happened: the page moved on between 2026-11-06 and 2027-01-01, in the middle of a season. Say that
     every page prints its season in the text above each table, and have add mode run `standings.mjs` in
     place of a hand comparison.
   - **Step 2's "If a newer season has been published" paragraph:** replace it with a pointer to the
     season roll.
   - **New section `## Refresh mode`**, with these steps:

     | Step | What it does |
     |---|---|
     | **R1** | Run `standings.mjs`: links, rows, newest season |
     | **R2** | Read the NCHSAA by hand: its site search API (`/wp-json/wp/v2/posts?search=wells%20fargo%20cup`), newest first, by `modified` date as well as `date`, against Charlotte Catholic's rows. A "Conference Cup" post is a different award |
     | **R3** | Name the outcome: **season roll**, **correction** or **nothing to change** |
     | **R4** | Point sources, by Step 3's method: for the named school, or for every school on a season roll. Otherwise say they were not checked |
     | **R5** | Find every sentence that restates the Cup |
     | **R6** | Report, and ask |
     | **R7** | Save the records and hand off to `/plan` |

   Write out these rules in full under the table:
   - **When a season is final.** All three terms are posted for all four classes, it is June or later,
     and the NCHSAA has posted its own final. A filled spring column alone is not proof, because spring
     championships post over several weeks. If anything is in doubt, ask the user.
   - **Nothing to change** ends the run. Print the newest standings for the roster schools, marked
     unfinished, and write no files. `/cup-episode` saves an unfinished table when an episode needs one.
   - **The roll is the user's decision.** Show each school's place, class, Cups won and best finish
     before and after, and name any title that leaves the window. Then ask.
   - **Title years are calendar years, so sort them by term when the oldest season drops.** A fall year
     Y belongs to season Y–(Y+1). A winter or spring year Y belongs to (Y−1)–Y. So when 2020–21
     leaves, a fall 2020 title and a winter or spring 2021 title go, and a fall 2021 title stays.
     **Exception:** the NCHSAA played some fall 2020 sports in spring 2021, so Charlotte Catholic's 2021
     entries are checked against its record, not the rule.
   - **What restates the Cup**, as a list to start from, always confirmed with a search for "Wells
     Fargo Cup" across `src/data/`: Davidson Day's Sports card (`seasonDetail` and `honors`) and School
     at a Glance history; Charlotte Catholic's "10 Cups" in Sports (twice) and College Support (twice);
     Charlotte Latin's "Eighteen … most recently in 2019"; Charlotte Country Day's "Won ten times … most
     recently 2021–22". Those are all-time counts from the school or the association, so update one only
     from that source, never by adding one to it.
   - **Published podcast episodes are never changed.**

   Add a **season roll checklist** for the brief R7 hands over:

     | What moves | Where |
     |---|---|
     | `CUP_SEASONS`: add the new season, drop the oldest | `src/data/wellsFargoCup.ts` |
     | Rows and leaders: add the new season from `--rows`, remove the dropped one (`check:cup` fails on a season not in the list) | same |
     | `CUP_FIELD_SIZES`, for 2A, 3A and 4A | same |
     | Schools new to a table: short name, homepage confirmed by name and city in a browser | same, `src/data/highSchools.ts`, `High School Destinations.md` |
     | `CUP_SPORTS`, if an association added or dropped a sport (`https://www.ncisaa.org/sports/`). A new sport needs a `sports.cup.sport_*` key in all 10 language files | same |
     | Point sources and the season's citation link, for all 12 schools | `src/data/sportsPrograms/*.ts` |
     | Three Compare rows: labels, notes, values, sub-lines and tooltips | `src/data/metricValues.ts` |
     | The expected figures in the check, worked out from the association's tables. Never paste in what the code prints: that makes the check agree with itself | `scripts/check_cup_ledger.mjs` |
     | Sentences that restate the Cup | R5 |

   - **Records.** One new file per standings holder, not twelve: Providence Day (4A), Davidson Day (3A
     and 2A) and Charlotte Catholic (NCHSAA), named `<School> - Sports - Wells Fargo Cup Standings
     <season>.md`. An `In Progress` file for that season is renamed with `git mv` and rewritten, never
     kept beside it. The 2020–2026 files stay as they are, as the record of the dropped season. A
     correction adds a dated Method entry to the file that holds the row.
   - **Handoff.** `/plan` as `cuproll<yy>` (`cuproll27`) for a roll, or `cupfix<mon><yy>` for a
     correction. A roll is **two-phase**, because the Compare labels, notes and tooltips are translated.
     A change to links, title years or ledger rows that moves no Compare text is single-phase.
   - **When to run it:** late June or July, once both associations have posted; again in September for
     late corrections; and in January, when the NCISAA page moves on and last season's link changes.
   - **Known for the 2026–27 roll**, from the fall tables: Greensboro Day and Gaston Christian are in
     4A, and Forsyth Country Day is not. Five schools need names and homepages: Liberty Christian
     Academy (3A), Cape Fear Christian Academy, Southeastern Christian, North Hills Christian School and
     Salem Christian School (2A). The last may be Salem Baptist Christian School, already in the
     ledger, under a new name: check before adding it twice. Three 4A schools have no place yet,
     Carmel Christian among them. A school still unplaced in the final table gets no row, and its
     `cup-finish` cell is empty.

   Keep the hard constraints as they are. The only change is that the outputs now include the refresh
   records above.

6. **`scripts/data_dependents.json`**, entry `wells-fargo-cup`: add `review` items for the
   restatements listed in Step 5 that it lacks. Today it names only School at a Glance. Use the existing
   item's shape (`file`, `field`, `why`).

7. **`scripts/gen_data_schema.mjs`** (~lines 485–535): say `/wells-fargo-cup` adds a school *and*
   refreshes the ledger, and add one rule: a new season goes in only when both associations have posted
   their final tables, the window stays six seasons, and an unfinished season never enters the ledger.
   Change "Fifteen rules travel with it" to "These rules travel with it": there are already 18. Then
   `npm run schema`.

8. **Documentation, same PR:**
   - `CLAUDE.md`, *Wells Fargo Cup card*: two or three sentences on refresh mode, final seasons only,
     both associations together, and `standings.mjs`.
   - `.claude/SKILLS.md`: the At-a-glance row, the `wells-fargo-cup` section (modes, R1–R7, the script on
     the path line, updated date, "Use it when"), and its phrase in the "feed research into that road"
     paragraph. The count stays at 24.
   - `.claude/skills/cup-episode/SKILL.md` Step 2: say the fix goes through `/wells-fargo-cup`'s
     *refresh mode*.
   - `.claude/docs/skills-guide.html`: update the full entry under *Adding coverage*, add a short pointer
     entry under *Site maintenance* as `/transportation-and-carpool` has, and update the footer date.
     Republish it to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV> through the Claude artifacts
     connector (`SKILLS.md`, *Maintaining this index*).

## Files touched

| File | Change |
|---|---|
| `.claude/skills/wells-fargo-cup/SKILL.md` | edit — two modes |
| `.claude/skills/wells-fargo-cup/standings.mjs` | new — read-only comparison script |
| `src/data/sportsPrograms/*.ts` (11) | edit — one URL each |
| `source-material/sports/**` (12 edited, 2 new) | edit, new — source links, fall tables |
| `.claude/docs/sports/*`, `src/content/sports/*`, `src/data/schools.json` | regenerated by the ingest |
| `scripts/data_dependents.json`, `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | edit, regenerated |
| `CLAUDE.md`, `.claude/SKILLS.md`, `.claude/skills/cup-episode/SKILL.md`, `.claude/docs/skills-guide.html` | edit |

## Verification

- [ ] `node --experimental-strip-types .claude/skills/wells-fargo-cup/standings.mjs`: six seasons
      read, **407 of 407** NCISAA rows match, every link's season matches its label, and 2026–27 is
      `IN PROGRESS`, fall posted. If winter has posted by then, that is expected.
- [ ] **The link check works:** run the script before step 2, or with one link put back. It must name
      that school and 2025–26, and nothing else.
- [ ] **The row check works:** save the pages, change one total in a copy, run `--from`. It must report
      that school and season only. Restore the copy and it is clean again.
- [ ] **A bad page is not clean:** empty one saved page and run `--from`. It must exit 2.
- [ ] `--rows 2026–27` prints 4A lines matching the In Progress record, skips the unplaced schools, and
      lists the five schools with no name entry.
- [ ] `grep -rn "current-champions" src/data` finds nothing.
- [ ] `npm run build` passes (it includes `check:cup`, `check:schema`, `check:addschool` and
      `check:live`).
- [ ] `git diff --stat` shows no change under `src/lib`, `src/components` or `src/locales`.
- [ ] In a browser, on `npx vite preview`: open `/school/providence-day/#sports/wells-fargo-cup`, show
      sources, and follow the 2025–26 link. The page shows 2025–26 with Providence Day first at 692.5.
- [ ] Read `SKILL.md` once as each case: a school without a card, a school with one, no school, a K–8
      school. Each has one clear path.
- [ ] The live Skills Guide shows the new text.

## Risks

| Risk | Mitigation |
|---|---|
| Another session's `seniorsonly` branch edits the same documentation files | Branch after it merges. If `INDEX.md` conflicts, keep both rows |
| A roll is done with one association missing | The rule in Step 5, and `check:cup` fails on Charlotte Catholic's cells |
| The association changes its page layout | The script exits 2 unless it finds four classes and a printed season |
| The roll's expected figures are copied from our own code's output | Called out in the checklist. The review should look for it |

## Open questions

- Should a past season older than the window stay visible anywhere once it drops? **Default:** no. It
  stays in the research records.

## Appendix: the parser that matched 407 of 407

Each page has four tables, 1A to 4A in order, and the line above each prints its season. Header cells
are unreliable: the 3A table on the 2025–26 page prints "26" and the 4A table prints nothing where
"PLACE" should be. So skip a row by its school cell, and start a new class where the places restart at 1.

```js
const dec = (s) => s.replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
// Matches a published name to CUP_SHORT_NAMES, then to CUP_HIGH_SCHOOLS.
const norm = (s) => s.toLowerCase().replace(/[’'.]/g, '')
  .replace(/\b(the|school|academy|high|hs|catholic|of|and)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim()

let cls = 0, prev = 0
for (const tb of html.split('<table').slice(1).map((x) => x.split('</table>')[0])) {
  for (const tr of tb.split('<tr').slice(1)) {
    const c = tr.split(/<t[dh]\b/).slice(1).map((x) => dec('<td' + x))
    if (c.length < 6 || !c[1] || /^school$/i.test(c[1])) continue
    const pl = /^(T?)(\d+)$/.exec(c[0])            // no match = published with a blank place
    if (pl) { const n = +pl[2]; if (cls === 0 || (n === 1 && prev !== 1)) cls++; prev = n }
    rows.push({ cls: `${cls}A`, place: pl ? +pl[2] : null, tied: !!pl?.[1], name: c[1],
                v: c.slice(2, 6).map((x) => (x === '' ? null : +x)) })   // fall, winter, spring, total
  }
}
```

A blank term cell means 0 in a finished season. A term blank in **every** row means it is not posted.
A ledger row with no splits is compared on class, place, tie and total only. A "T1" in both of the first
two rows would not start a second class, because the restart needs the previous place not to be 1.

Use plain string splitting for the page text, as above. A `grep -E` with a long alternation over these
pages hung for two minutes on macOS.

## Implementation notes

Built 2027-01-01. Differences from the plan:

- **The script reads each table's class from the line above it**, not from where the places restart,
  because every page prints "4A Wells Fargo Cup Totals For …". It exits 2 if the four classes are
  not there, if a row cannot be read, or if one page prints two seasons.
- **`--rows` prints some 1A rows** (review R2). The plan asked for 1A as a count only, but schools
  that changed class need their 1A rows for the "In 1A" cells, and the ledger holds 12. It prints
  and checks 1A for schools the ledger already names.
- **Four schools are new for 2026–27, not five.** Salem Christian is Salem Baptist renamed, as
  `src/data/highSchools.ts` already said.
- **An unplaced school loses all three Compare cells in a roll**, not only `cup-finish`, because
  `cup-titles` and `cup-best` need all six seasons. The skill says so for Carmel Christian.
- **The roll checklist also names `check:cup`'s 4A field-size rule**, which fails if a listed 4A
  school ends with no place.
- `/add-school` was reread and needed no change.

Verified: 407 of 407 rows and all six links clean on the live site, and 2026–27 in progress with fall
posted. Before the link fix the script named exactly the 11 schools and 2025–26. A changed total, a
dropped row, a renamed school, an emptied page and a lost heading were each caught. `npm run build`
passed, and the 2025–26 link was right on all 12 school pages in Chrome.

### Adversarial review 2027-01-01

| Pass | Found | Confirmed | Fixed | Declined | Rejected |
|---|---|---|---|---|---|
| 1 | 7 | 6 | 6 | 0 | 1 |
| 2 | 2 | 2 | 2 | 0 | 0 |
| 3 | 0 | 0 | 0 | 0 | 0 |

Pass 4 was skipped because nothing changed after pass 3.

- Pass 1, R1, Skills Guide not republished: rejected, that step was queued for after the fixes.
- Pass 1, R2, a roll would lose 1A rows: fixed.
- Pass 1, R3, two rules for the `current-champions/` link: fixed, one rule everywhere.
- Pass 1, R4, Salem Christian left as an open question: fixed.
- Pass 1, R5, `check:cup` said to catch a leftover leader: fixed, and the script reports one.
- Pass 1, R6, a failed count printed beside CLEAN: fixed.
- Pass 1, R7, one card's missing season link not reported: fixed.
- Pass 2, R1, leftover NCHSAA leaders not reported: fixed.
- Pass 2, R2, earlier 1A seasons of schools new to the ledger: fixed.
