---
name: ccdsummerrefresh
title: Charlotte Country Day's Summer Programs roll from 2026 to 2027 (Catalog, Cost Planner, Compare cells and wiring, After School's summer box), without the Schedule Builder
status: implemented
phases: 2
created: 2026-12-21
branch: feat/ccd-summer-refresh
prs: [620]
---

# Charlotte Country Day: summer 2026 → 2027 (`/summer-refresh`)

## Goal

Country Day's Summer Programs area still shows summer **2026**: a 72-row sample of a 2026
PDF, 2026 rates and two dead links. The school has posted summer **2027** on four live pages
(registration opens January 5, 2027 at 8 pm on CampDoc). This plan rolls every summer surface
Country Day has to 2027:
- the Camp Catalog, which becomes the **full slate**;
- the Summer Cost Planner;
- the four summer Compare cells and both row notes;
- the Compare summer category wiring;
- After School's summer box and the summer sentences around it.

Success: every figure on those surfaces matches the school's live 2027 pages, no dead or
2026-only link is cited, and every check in the build passes.

**The user decided this roll on 2026-12-21** ("Roll now", `/summer-refresh
charlotte-country-day`). This plan replaces `ccdsummer2027` (abandoned), which was written
against a morning read of the pages. The pages gained three camps and two weeks that same
afternoon, so **every count in `ccdsummer2027` is superseded** by the counts here.

**No Summer Schedule Builder.** `/summer-schedule-builder` scored Country Day NO-GO on
2026-12-21 (block tuition only, unplaceable rows, "Age 4" rows, three engine gaps; the record's
Method says why). Do **not** add `scheduleBuilder` or any builder field (`amount`, `gradeMin`,
`gradeMax`, `offerings`, `run`, …).

## Context

### The record (read it first)

`source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md`
is **uncommitted** in the working tree. It is the 2027 transcription (morning of 2026-12-21),
re-verified that afternoon by `/summer-refresh`. Its Method entry "Re-verification 2026-12-21
(/summer-refresh)" holds the diff, the census and the user's calls. The 2026 tables are in git
at commit `a021aaa7`. It holds:

- **Season.** Cannon Campus runs 11 one-week sessions, June 1 – August 13, 2027. The record
  numbers them S1–S11; the school numbers none.
  - Four-day weeks: S1 Tue June 1 – Fri June 4; S3 Mon June 14 – Thu June 17; S6 Tue July 6 –
    Fri July 9.
  - Our Farm runs ten sessions, S1–S10 (June 1 – August 6), 9 am–4 pm.
- **Camp table.** 79 Cannon rows: 52 Summer Programs + 27 Summer Sports. Each row gives the
  school category, block (Morning 8:30 am–12:30 pm / Afternoon 1–4 pm / Full Day 8:30 am–4 pm),
  grades and weeks verbatim, our session numbers, and the block tuition. Plus 3 farm programs:
  - Wild & Rooted: Grow Through Adventure, Rising grades 2–8, $560;
  - Leaders in Training (LIT), Rising grades 9–10, "$400 per session", weeks not published;
  - Cast & Explore: The Art of Fishing, Rising grades 5–9, June 1–4, July 12–16 or Aug 2–6,
    "$560 per session".
- **Counts (by script, 2026-12-21).**
  - 79 Cannon rows, **75 distinct names**, **157 camp-week offerings** (156 placed in a
    session; Newton's Playground is not).
  - **13 rows** run in both a four-day and a five-day week.
  - A priced catalog is therefore **92 Cannon rows + 3 farm rows = 95 rows, 78 distinct
    names**.
  - Compare camp-week count: 157 + 10 Wild & Rooted weeks + 3 Cast & Explore weeks =
    **170**. LIT is uncounted because it publishes no weeks.
  - **Recompute every count by script in step 3. Never copy these by hand.** If the script
    disagrees, trust the script and fix the prose.
- **Tuition (family pages).** Five-day weeks: Morning $310, Afternoon $250, Full day $560.
  Four-day weeks (June 14–17 and July 6–9): $250 / $200 / $450. The pages name no rate for
  the four-day S1.
- **Care, "Beyond the Voyage" (Cannon only).** Each option has a five-day and a four-day rate:

  | Option | Hours | Five-day week | Four-day week |
  |---|---|---|---|
  | Morning Mateys | 7:30–8:30 am | $80 | $65 |
  | Sunset Sailors | 4–5:30 pm | $120 | $95 |
  | Captain's Crew (both) | | $170 | $135 |

  No late pick-up fee is published.
- **Lunch.** None is sold, and campers bring their own. Lunch is supervised in morning and
  full-day camps. A camper in a morning and an afternoon camp is supervised over lunch "at no
  additional cost".
- **Registration.** A one-time, non-refundable $15 fee "for the 2027 summer season". The
  pages do **not** say whether it is per camper or per family.
- **Registration policy.**
  - Registration opens January 5 at 8 pm on CampDoc, first come, first served.
  - It closes at noon the Tuesday before each camp.
  - When a spot opens from a waitlist, the family has 24 hours to confirm and pay.
- **Cancellation.** No fee from January 5 to February 28, 2027; $50 per camp in March; $75 per
  camp in April; no refunds from May 1, 2027.
- **TO VERIFY 1–13 and NOT PUBLISHED.**

The after-school record,
`source-material/after-school/charlotte-country-day/CCD - After School - Redesign Research 2026.md`,
has a new uncommitted Method entry "Re-verification 2026-12-21 (/summer-refresh)". It records
what the after-school page, the summer home and the summer financial-aid page say today.

### The app today (line numbers as of `main` at `a0a431ad`; re-grep each one)

**`src/data/summer/charlotte-country-day.ts`** (1,134 lines, export `charlotteCountryDay`):

- **Header comment, lines 1–19.** It describes the 2026 PDF, Camp Ready and Swim Camps, and
  ends with a cross-school claim: "the only farm campus among these six schools". CLAUDE.md
  forbids cross-school comparisons, so rewrite the comment.
- **`catalog` (24–1021).**
  - `headline` 25–26: "132 priced camps …".
  - `subhead` 27–28: 2026 dates.
  - `intro` 29–30: sample wording, "70 of the roughly 75".
  - `categoryFilters` 31–39 is a time-of-day taxonomy: Full day / Farm campus / Morning /
    Afternoon / Swim / Premium academic.
  - `dayFilters: []`.
  - `gradeFilters` 41–48: `jk` "Age 4–JK", `k2`, `g35`, `g68`, `g912`. Keep them.
  - `camps`: 72 rows with 2026 prices written `'$ 560.00'`. A row in both a four-day and a
    five-day week is split into `'<Camp> · four-day week'`, with dayLabel `'4-day wk'` or
    `'M–F · M–Th in 4-day wk'`.
  - `flags` 993–1002: two 2026 `verify` flags.
  - `sources` 1003–1020: the 2026 PDF, /summer, /summer/camp-ready (404) and
    /cd-experience/athletics/swim-programs/camps-clinics (404).
- **`costPlanner` (1023–1133).**
  - `headline` 1024–1025: "unusually clean …", a judgment.
  - `maxWeeks: 8`, `defaultWeeks: 4`, `defaultTier: 'fullday'`.
  - Seven 2026 tiers: `halfday4` $230, `halfday` $280, `swim` $250, `premium` $410, `swimfull`
    $425, `fullday` $560, `farm` $600.
  - Add-ons: `morning` $105, `lunch` $30, `afternoon` $85.
  - Fees: "Annual registration fee (per camper)" $15, plus notes on Super Care $160, the
    $1/minute late fee and Lunch Care.
  - `aside`: "Registration began 1/20/26."
  - Three 2026 flags and two sources.
- Types are in `src/data/summerPrograms.ts`: `Camp` (from line ~75), `PlannerTier` (198,
  with `daysPerWeek`), `PlannerAddon` (219), `PlannerFee` (233, with `note` and `amount`).
  `weeks` is optional on a camp.

**`src/data/metricValues.ts`** (the four summer rows, from line 2199):

- **`summer-weeks`.**
  - `note` 2203: "… summer 2026 … Providence Day’s, Charlotte Christian’s and Charlotte
    Latin’s figures are from summer 2027."
  - Country Day 2208 `'8'`.
  - `quals` 2225–2228: the 2026 "Pre-Camp" text.
- **`summer-camps`.**
  - `note` 2250 has the same closing sentence.
  - Country Day 2255 `'132'`.
  - `quals` 2288–2291.
  - The block comment above `summer-weeks` (~2190–2198) says Country Day counts camp weeks:
    "Country Day the same". **Keep the camp-week basis.**
- **`summer-ages`.** Country Day 2320 `'Age 4–Grade 12'`; `quals` 2349–2352.
- **`summer-care-span`.** Country Day 2389 `'7:30 AM–5:00 PM'`; `quals` 2429–2432 ($105,
  $85, Super Care $160, $1/minute late fee).

**`src/lib/summerMatrix.ts`:**

- Header comment 1–12 describes Country Day's time-of-day taxonomy.
- `SUMMER_CATEGORY_ALIASES` 55–61 holds six Country Day-only labels: 'Full day', 'Farm
  campus', 'Morning', 'Afternoon', 'Swim' and 'Premium academic'.
  - Grep on 2026-12-21: no other school's `categoryFilters` uses any of the six.
  - Charlotte Christian's `'Premium academic'` is a Cost Planner **tier** label, not a filter.
- `SUMMER_OVERRIDES['charlotte-country-day']` 129–139 names nine 2026 camps. 'CAMMP: Robotics
  & Coding', 'Kids Adventure Art', 'Musical Theatre', 'Fun with Phonics' and 'Farm Camp' are
  gone in 2027.
- `SUMMER_CATALOG_NOTES['charlotte-country-day'] = 'sample'` at 151.
- `check:matrices` (`scripts/check_compare_matrices.mjs`) **exits 1** on an override naming a
  camp the catalog lacks, and on a filter label with no alias.

**`src/data/afterSchoolPrograms/charlotte-country-day.ts`:**

- **The summer box, 86–89.**
  - `season: 'JUN–JUL'`.
  - Its `text` is 2026: "to 24 July 2026", 132 sessions, $105/$85 care, "A **separate summer
    financial-aid application** exists".
  - That card's flags are at 102–115 and its sources at 116–134. The sources cite /summer.
- **Gap flag at 248–249:** "… Summer programs, by contrast, do have their own aid application."
- **Watchout at 382:** the same summer-aid sentence.
- **Watchout at 387:** "**Three portals, three logins** — Extended Day on Veracross,
  enrichment and summer on UltraCamp, swim on Jackrabbit."
- **Gap flag at 105:** "Morning care exists only for summer camps." It is still true. Leave it.
- **Header comment at line 10:** names UltraCamp for enrichment. Leave it.

### Checks that hold these surfaces

- **`check:consistency`** (`scripts/check_consistency.mjs`) runs three rules on summer rows:
  - **R3:** a count before "camps" in `intro` or `headline` must equal the row count or the
    distinct-name count. Names are counted after stripping `' · four-day week'`.
  - **R14:** a row whose desc places it "in the four-day …" week needs a four-day dayLabel.
  - **R15:** a row whose `weeks` lists a four-day dated range ("June 14–17", "July 6–9",
    "June 1–4") must not have a dayLabel claiming Friday unless it also says "4-day" or a
    Thursday token.
- **`check:matrices`:** the override and alias rules above.
- **`check:summerbuilder`:** Country Day must stay absent.
- **`check:live`** fails after any English data change until Phase 2 re-splices it. This is
  expected: every summer plan's Implementation notes record it.
- Flag kinds:
  - `verify` is **dev-only** (`src/lib/flagVisibility.ts`).
  - `gap` and `stale` reach parents.
  - Research bookkeeping goes in `verify`, never in prose (CLAUDE.md).

### Nearest precedent

- Part A of `.claude/plans/charlottelatinschedulebuilder.md` (PR #616) and of
  `charlottechristianschedulebuilder.md` (PR #614), minus their builder parts.
- `ccdsummer2027.md`: the same roll's first draft. Its Decisions and Steps are the shape
  followed here.

## Decisions

- **The Catalog becomes the full slate** (95 rows). Drop the sample wording and
  `SUMMER_CATALOG_NOTES['charlotte-country-day']`. — The live pages list every camp, and the
  standing rule is to mirror the fullest record.
- **One row is one camp in one block at one price.**
  - A camp listed under Morning and Afternoon is two rows: Camp Summer Fest, Writing College
    Application Essays.
  - A camp in both four-day and five-day weeks is a five-day row plus a `'<Camp> · four-day
    week'` row. There are 13 such pairs, Flag Football Camp and Forensic Science Detectives
    ("July 6–9" with no asterisk) among them.
  - Each row's `weeks` lists only that row's weeks, verbatim.
  - — R3 already understands the suffix. The split keeps prices exact.
- **The price on a Cannon row is its block's published weekly rate**, written as the pages
  print it:
  - five-day: `'$310'`, `'$250'`, `'$560'`;
  - four-day: `'$250'`, `'$200'`, `'$450'`.

  The intro and a parent-facing `gap` flag say the school prices by block, not per camp, and
  that per-camp prices may appear on CampDoc after January 5. — It is the school's own
  published rate. Never present it as a figure printed for that camp alone.
- **Day labels.**
  - Five-day rows: `'M–F'`.
  - Four-day rows: `'4-day wk'`. S1 and S6 run Tuesday–Friday, so `'M–Th'` would be wrong.
  - Farm rows:
    - Wild & Rooted: `'M–F · 4-day wk in holiday weeks'`.
    - Cast & Explore: `'M–F · 4-day wk June 1–4'`. Its "June 1–4" is a four-day range R15
      reads.
    - LIT: `'M–F'`.

  `days: []` everywhere, as today. — R15 needs "4-day" on any row listing a four-day range.
- **Hours.** `'8:30 am–12:30 pm'`, `'1–4 pm'` and `'8:30 am–4 pm'` at Cannon; `'9 am–4 pm'` at
  the farm, as printed.
- **Categories.**
  - `categoryFilters` becomes `All` plus the school's 11 categories, verbatim without "(N
    camps)":
    - Classic Camp, Life Skills, and Adventure
    - Science, STEM, and Discovery
    - Engineering, Robotics, and Space
    - Games and Strategy
    - Art and Creativity
    - Drama, Music, and Movement
    - Reading, Writing, and Learning
    - Active Adventures
    - Individual Sports
    - Team Sports
    - Summer at Our Farm
  - Tokens: `classic`, `science`, `engineering`, `games`, `art`, `drama`, `reading`,
    `active`, `individual`, `team`, `farm`.
  - Each row's `categoryLabel` is its school category.
  - — The school now organizes by activity, so Compare reads activities from aliases rather
    than overriding names.
- **Grade tokens**: the band tokens a row's range overlaps.
  - `jk` covers Age 4 and JK. `k2` covers K–2, `g35` 3–5, `g68` 6–8 and `g912` 9–12.
  - Examples: "Grades JK–4" → `jk`, `k2`, `g35`. "Grade 12" → `g912`. "Rising grades 9–10" →
    `g912`.
  - `gradeLabel` is verbatim ("Age 4–JK", "Grades JK–K", "Rising grades 2–8").
- **Descriptions**: one short plain sentence per camp, in our own words, from its page
  description. Write at grade 8–10 and name no student.
  - Adults may stay where the school names them in the camp's title ("… with Ms. Ellis").
  - Keep partner names where the page names them: Mad Science, Kodely, Coloring On Canvas,
    Charlotte Ballet Academy, Carolina Soccer Factory, the Fly Shop of Jesse Brown's.
  - Bucs Girls’ Soccer Camp and Bucs Girls' Middle School Soccer Camp are "girls-only": say
    so in their desc. Country Day is not a builder school, so no `girlsOnly` field.
- **No 2027 swim camp.** Drop the swim rows and tiers. No summer page lists one, and the 2026
  swim page is a 404.
- **The user's calls (2026-12-21), applied as follows:**
  1. **Roll now.**
  2. **Saturday dates: keep both rows verbatim.**
     - Shipwrecked with Bucky's "June 1–5*" sits on its four-day row with "July 6–9*", at
       `'$450'`. A parent-facing `gap` flag says the school names no rate for the June 1–4
       week. A `verify` flag records that we read "June 1–5*" as June 1–4, the farm page's
       dating, because June 5, 2027 is a Saturday.
     - Newton’s Playground keeps `weeks: 'June 12–16'` and `'$250'`. A parent-facing `gap`
       flag says its listed week starts on a Saturday, so the family should confirm it at
       registration. A `verify` flag records that it fits no session.
  3. **Summer financial aid: keep it.** Cite https://www.charlottecountryday.org/summer/financial-aid
     and narrow it to "current students already in the school's financial aid process". A
     dev-only `verify` flag says the form still lists 2026 weeks and 2026 care names, and that
     no 2027 page links it.
  4. **Late pick-up fee ($1/minute): removed.**
- **Other open items keep `ccdsummer2027`'s defaults**:
  - Family-page tuition over the Camp Leaders page's $300 / $240 and $240 / $195. That page
    is written for camp directors; a `verify` flag names its figures.
  - Writing College Application Essays stays two rows (Morning $310, Afternoon $250). A
    `verify` flag says it is listed under both blocks, and that 2026 priced it above the
    half-day rate.
- **Disagreements recorded, never resolved** (one `verify` flag each, or grouped):
  - the summer home's "June 7–August 13" against the program pages' "June 1–August 13";
  - registration closing at noon (summer home) against 5 pm (Camp Leaders);
  - heading counts against the camps listed: Science "(8 camps)" lists 7, and Team Sports
    "(14 camps)" lists 17;
  - the age floor: the summer pages and Camp Leaders say 4, the after-school page "ages 3–18".
- **Cost Planner.**
  - `maxWeeks: 11`, `defaultWeeks: 4`, `defaultTier: 'fullday'`.
  - Tiers:
    - `morning` $310, `afternoon` $250, `fullday` $560;
    - `morning4` $250, `afternoon4` $200, `fullday4` $450, each with `daysPerWeek: 4` and a
      detail "June 14–17 and July 6–9";
    - `farm` $560 (Wild & Rooted and Cast & Explore, 9 am–4 pm at Our Farm, Waxhaw);
    - `lit` $400 (Leaders in Training, rising grades 9–10).
  - Add-ons: `before` 'Morning Mateys 7:30–8:30 am' $80; `after` 'Sunset Sailors 4–5:30 pm'
    $120. Add-ons carry one weekly price.
  - The fee row is `{ label: 'One-time registration fee, 2027 season', value: '$15', amount:
    15 }`. **Never** write "per camper" or "per family".
  - Fee notes, figures char-for-char:
    - Captain's Crew (both) is $170, or $135 in a four-day week, $30 or $25 less than the two
      bought separately.
    - Four-day care is $65 and $95.
    - Lunch: none is sold and campers bring their own. It is supervised in morning and
      full-day camps, and free between a morning and an afternoon camp.
    - Farm campers bring lunch. Care is offered at Cannon only; the farm shuttle leaves Cannon
      at 8:15 am.
  - Rewrite `headline` without the "unusually clean" judgment: state the three block rates.
- **Compare cells.**
  - `summer-weeks` → `'11'`. quals: June 1 – August 13, 2027; S1, S3 and S6 are four-day
    weeks; the farm runs ten weeks to August 6.
  - `summer-camps` → `'170'`, on the camp-week basis Country Day has always used. quals: 157
    camp-week offerings at Cannon from 75 camp names, plus 10 Wild & Rooted and 3 Cast &
    Explore weeks at Our Farm; Leaders in Training is not counted because its weeks are not
    published. Also: the school describes "more than 150 classes and sports camps".
  - `summer-ages` stays `'Age 4–Grade 12'`. New comment and quals: camps run from age 4 to
    rising grade 8, plus a college-essay program for rising 12th graders; the farm takes
    rising grades 2–10; the after-school page says 3–18.
  - `summer-care-span` → `'7:30 AM–5:30 PM'`. quals: a ten-hour span. Morning Mateys from
    7:30 am ($80/week) and Sunset Sailors to 5:30 pm ($120/week), or $170 for both
    (Captain's Crew). Four-day weeks are $65 / $95 / $135. Care is at Cannon only.
  - Both row notes: "Providence Day’s, Charlotte Christian’s, Charlotte Latin’s and Charlotte
    Country Day’s figures are from summer 2027." Four of twelve, so the base stays 2026.
  - Update each cell's `//` comment.
- **Matrix wiring:**
  - Add 11 aliases:
    - Classic Camp, Life Skills, and Adventure → `['dayCamp']`
    - Science, STEM, and Discovery → `['stem']`
    - Engineering, Robotics, and Space → `['stem']`
    - Games and Strategy → `['games']`
    - Art and Creativity → `['visualArts']`
    - Drama, Music, and Movement → `['performingArts']`
    - Reading, Writing, and Learning → `['academic']`
    - Active Adventures, Individual Sports and Team Sports → `['sports']`
    - Summer at Our Farm → `['nature']`
  - Delete the six Country Day-only aliases. Grep once more first.
  - Overrides → `{ culinary: 'Cooking Around the World with Ms. Alfano' }`, copied from the
    generated row.
  - Delete the `'sample'` note.
  - Rewrite the header comment.
  - — Data mappings onto existing rows: no UX approval.
- **After School.**
  - Summer box `season: 'JUN–AUG'`, with new `text` (step 7).
  - The portals watchout becomes "**Four portals, four logins** — Extended Day on Veracross,
    enrichment on UltraCamp, summer on CampDoc, swim on Jackrabbit". This holds only if step
    7's Chrome check still finds enrichment on UltraCamp; otherwise change only the summer
    half and count again.
  - The two summer-aid sentences (248–249, 382) narrow to "Summer programs, by contrast, do
    have their own aid application, for current students already in the school's aid
    process."
  - The card gets `/summer/financial-aid` in its `sources` and the `verify` flag from call 3.
- **No NEW flag.** — A data refresh of existing cards. `check:newcontent` confirms.
- **The Camp Leaders page stays out of the Catalog's sources.** It is cited only on the Cost
  Planner, as the `verify` flag's evidence. — It is written for camp directors, not parents.

## Approvals needed

None. The season roll and the four data calls were made by the user on 2026-12-21 (above).
No card, tile, Compare row, metric key or component changes, so the UX-design gate does not
apply.

## Source material

- `source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md`
  — rewritten to 2027 and re-verified, **uncommitted**. Sources:
  - https://www.charlottecountryday.org/summer
  - https://www.charlottecountryday.org/summer/program-details
  - https://www.charlottecountryday.org/summer/sports-details
  - https://www.charlottecountryday.org/summer/farm-details
  - https://www.charlottecountryday.org/summer/camp-leaders
  - https://www.charlottecountryday.org/summer/financial-aid

  All were read in Claude in Chrome on 2026-12-21. The site answers scripted fetches with a
  Cloudflare challenge, so never re-check it with `curl` or WebFetch.
- `source-material/after-school/charlotte-country-day/CCD - After School - Redesign Research 2026.md`
  — a new Method entry, **uncommitted**.

`/implement` commits both and ingests them first.

## Out of scope

- The Summer Schedule Builder and its engine work. Re-run `/summer-schedule-builder` after
  CampDoc opens on January 5, 2027.
- Per-camp prices from CampDoc (not public yet).
- The enrichment, Extended Day and swim halves of After School, beyond the portals sentence.
- Any component, chrome key, CSS or Compare row change.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch.** From an up-to-date `main`, run `git checkout -b feat/ccd-summer-refresh`.
   - The two uncommitted records come along.
   - `git status --short` must show only those two `source-material` files. If anything else
     is there, it is the user's: never stage it.
   - Commit the two records first, by explicit path.
2. **Ingest.** Run the `ingest-source-material` skill for `summer-programs/charlotte-country-day`
   (and `after-school/charlotte-country-day`, whose record changed).
   - Summer Programs is a full-substitution area. `npm run check:metrics` must show **no new**
     unmatched subtopic against `main`.
   - If the two-topic ingest reorders `src/data/schools.json`, restore HEAD order.
3. **Generate the catalog rows by script.** Write a throwaway script in the session
   scratchpad. It reads the record's `## Camp Catalog` table and the farm table, and emits
   the `camps:` array per the Decisions:
   - splits;
   - tokens and labels;
   - day labels, hours and weeks;
   - prices;
   - a `desc` placeholder that you then write by hand from each camp's page description in
     the record.

   It prints the counts: rows (expect 95), distinct names after the suffix strip (expect 78),
   rows per category, camp-week offerings (expect 157 + 13 = 170) and the split pairs (expect
   13). Review the output against the record row by row, then paste it in. Never type rows.
4. **Rewrite the Catalog** in `src/data/summer/charlotte-country-day.ts`:
   - **Header comment.** 2027, the four live pages, the block pricing, the CampDoc move, the
     NO-GO builder. No cross-school claim.
   - **`headline`.** Country Day's three 2027 programs, Summer Programs, Summer Sports and
     Summer at Our Farm. Any number before "camp" must be the row count or the distinct-name
     count (R3).
   - **`subhead`:**
     - June 1 – August 13, 2027;
     - the three four-day weeks, by date;
     - the farm June 1 – August 6;
     - block tuition $310 / $250 / $560, and four-day $250 / $200 / $450.
   - **`intro`.** A complete-slate intro with no "N of the M listed" sentence. It explains:
     - a camp offered morning and afternoon is two rows;
     - a four-day week is its own row;
     - prices are the block rate;
     - the school describes "more than 150 classes and sports camps" (its words, never "150+
       camps").
   - `categoryFilters` per the Decisions. `gradeFilters` and `dayFilters` unchanged. `camps`
     from step 3.
   - **`flags`.** Remove both 2026 flags, then add:
     - `gap`: prices are by block; per-camp prices may appear on CampDoc after January 5.
     - `gap`: the June 1–4 week's rate is not stated (Shipwrecked).
     - `gap`: Newton’s Playground's listed week starts on a Saturday; confirm it at
       registration.
     - `verify`: Shipwrecked's "June 1–5*" read as June 1–4.
     - `verify`: Newton’s fits no session.
     - `verify`: Writing College Application Essays is listed under both blocks.
     - `verify`: the season start (June 7 against June 1).
     - `verify`: the heading counts (Science 8 / 7, Team Sports 14 / 17).
     - `verify`: the age floor (4 against 3).
   - **`sources`.** The four live family pages. Remove the 2026 PDF, Camp Ready and Swim Camps.
5. **Rewrite the Cost Planner** in the same file, per the Decisions:
   - `headline` and `subhead` for 2027;
   - tiers, add-ons, the fee and the fee notes;
   - **`aside`.** Title "Registration opens January 5 at 8 pm." Text: CampDoc; first come,
     first served; closes at noon the Tuesday before each camp; the 24-hour waitlist rule; the
     cancellation schedule, verbatim dates and amounts.
   - **`flags`.** Remove all three 2026 flags, then add:
     - `gap`: no sibling or multi-week discount is published for 2027;
     - `gap`: the registration fee's basis (camper or family) is not stated;
     - `gap`: the June 1–4 week's tuition and the farm's four-day prices are not stated;
     - `verify`: the Camp Leaders page's $300 / $240 and $240 / $195;
     - `verify`: closes at noon against 5 pm.
   - **`sources`.** /summer, /summer/program-details, /summer/sports-details,
     /summer/farm-details and /summer/camp-leaders, the last labelled as written for camp
     directors.
6. **Compare matrix wiring** in `src/lib/summerMatrix.ts`, per the Decisions:
   - the 11 aliases;
   - delete the six old aliases (grep `src/data/summer/*.ts` for each label first);
   - the cut override;
   - delete the `'sample'` note line;
   - rewrite the header comment.

   Run `npm run check:matrices`. It must exit 0 with no new unused alias.
7. **After School**, in `src/data/afterSchoolPrograms/charlotte-country-day.ts`:
   - **Open in Claude in Chrome first.** Visit
     https://www.charlottecountryday.org/bucsnet/after-school and its enrichment page, to see
     whether enrichment still registers on UltraCamp before rewriting watchout 387.
   - **`summer.season`** → `'JUN–AUG'`.
   - **`summer.text`.** Keep the file's day-first date style and the bold lead. Draft:
     > **Country Day Summer Programs**, Summer Sports and Summer at Our Farm — camps from
     > age 4 to rising grade 8, plus a college-essay program for rising 12th graders; the
     > farm takes rising grades 2–10 (the after-school page says ages 3–18). Cannon camps run
     > 1 June – 13 August 2027, the farm 1 June – 6 August. Before-camp care (Morning Mateys)
     > 7:30–8:30 a.m. at $80/wk; after-camp care (Sunset Sailors) to 5:30 p.m. at $120/wk.
     > Registration opens 5 January on CampDoc. Current students already in the school's
     > aid process can apply for **summer financial aid**.

     Tighten for the plain-language hook if it flags a sentence.
   - **The card's `flags` (102–115).** Add the summer-aid `verify` flag (call 3).
   - **The card's `sources` (116–134).** Add `{ label: 'charlottecountryday.org — Summer
     Programs Financial Aid', url: 'https://www.charlottecountryday.org/summer/financial-aid' }`.
   - **248–249 and 382.** Narrow the summer-aid sentence as decided.
   - **387.** Apply the portals watchout per the Decisions and the Chrome check.
   - Append to the after-school record's Method entry what the Chrome check found.
8. **Compare cells** in `src/data/metricValues.ts`: the four values, their `//` comments, the
   four `quals` entries and the two row notes, as decided. Take 170 and 157 from step 3's
   script output.
9. **Docs and schema.** Run `npm run schema`, then `npm run check:schema`.
   `scripts/data_dependents.json` needs no new entry; confirm Country Day adds no new
   consumer.
10. **Checks (English).**
    - `npm run check:consistency`: R3, R14 and R15 clean for `charlotte-country-day`. Fix in
      the data, never by allowlist.
    - `npm run check:matrices`, `npm run check:metrics`, `npm run check:newcontent`,
      `npm run check:cardlink`.
    - `npm run check:summerbuilder`: passes, and Country Day is not a builder school.
    - `npm run check:spelling`.
    - `npm run check:plain`: a report. The hook gates each edit.
    - `npx tsc -b`.
    - `npm run build`: expected to stop at `check:live` on `summer-programs`,
      `metric-values` and `after-school`. Run every later check in the build chain on its
      own and record each result in Implementation notes.
11. **Browser check.** Run `npm run build && npx vite preview` (or the dev server for the
    walk), then:
    - Run `npm run audit:mobile` and `npm run audit:moneyrender` at **default scope**. This is
      data only, so no `--all`. Log each run to a file; never pipe it through `tail`.
    - Open `/school/charlotte-country-day/#summer-programs`:
      - every category chip filters to its rows;
      - the 12-chip row wraps cleanly at 390px;
      - the Saturday `gap` notes read plainly.
    - Check the Cost Planner: 4 full-day weeks with both care add-ons totals
      $560×4 + $200×4 + $15 = **$3,055**.
    - Check Compare › Summer Programs:
      - Country Day's four new cells;
      - its category Yes cells (`dayCamp`, `stem`, `games`, `visualArts`, `performingArts`,
        `culinary`, `academic`, `sports`, `nature`);
      - no "sample" note under any Country Day cell.
    - Check After School's summer box shows `JUN–AUG` and the new text.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

### Phase 2 — Every other locale

Research prose only, through the overlay layer: `PROSE_TRANSLATED` in `src/lib/i18n.ts` (es,
bn, ht, te, fr, fa, it, hi, ar). No chrome key changes. Mechanism:
`.claude/docs/prose-translation-architecture.md`.

1. **Splice every topic the diff touches.**
   - List them with `git diff --name-only main...HEAD -- src/data`. Expect `summer-programs`,
     `metric-values` and `after-school`.
   - For each topic and locale, run `node scripts/i18n_splice_work.mjs --lang <L> --topic
     <topic>`.
   - **Never re-extract a real work file.** The extractor writes `t: ''` with no carry-over.
   - A large "dropped" count on `summer-programs` is the 2026 rows, which is expected.
2. **Translate only the blank units, by their `of` stamp.**
   - Parallel translators each get a private scratch folder and write one output file. Apply
     centrally by stamp.
   - Give each translator:
     - the locale's shipped summer glossary (grade labels, category names, care names);
     - the retired 2026 strings' translations, as terminology memory;
     - the student-name rule.
   - **Copy as-is:** session dates' digits, grade ranges, prices and clock times.
   - **Keep:** proper names (Morning Mateys, Sunset Sailors, Captain's Crew, Beyond the
     Voyage, CampDoc, Wild & Rooted, Mad Science, Kodely), per each locale's
     `src/data/overlays/NOTES.md` practice. Category names translate.
   - **On apply:** reject U+200B, U+200E/F, U+202A–202E, U+2066–2069 and U+FEFF. Allow U+200C
     and U+200D.
3. **Rebuild the overlays** with `node scripts/i18n_build_overlay.mjs` for each topic and
   locale.
4. **Integrity and figure checks.**
   - `check_work_integrity.mjs` reports a string-count "violation" on every spliced file. That
     is expected. Run its language-identity test by hand on the new strings, excluding
     U+0964/0965.
   - In `check:digits`, Arabic duals are deliberate. Keep them.
   - Kreyòl dates come from `HT_MONTHS` in `format.ts`.

## Files touched

| File | Change |
|---|---|
| `source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md` | already rewritten to 2027 and re-verified (commit it) |
| `source-material/after-school/charlotte-country-day/CCD - After School - Redesign Research 2026.md` | new Method entry (commit it; step 7 appends) |
| `.claude/docs/…`, `src/data/schools.json` | regenerated by the ingest |
| `src/data/summer/charlotte-country-day.ts` | edit — 2027 Catalog (95 rows) and Cost Planner |
| `src/lib/summerMatrix.ts` | edit — aliases, override, sample note, header comment |
| `src/data/metricValues.ts` | edit — four Country Day summer cells and quals, two row notes |
| `src/data/afterSchoolPrograms/charlotte-country-day.ts` | edit — summer box, aid sentences, portals watchout, a flag and a source |
| `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `src/data/overlays/{summer-programs,metric-values,after-school}.<L>.json` + work files | Phase 2 |

## Verification

### Phase 1 — English

- [x] `npm run check:metrics`: no new unmatched subtopic.
- [x] `npm run check:consistency`: R3, R14 and R15 clean for `charlotte-country-day`.
- [x] `npm run check:matrices`: exits 0, with no override naming a missing camp and every
      Country Day label aliased.
- [x] `npm run check:summerbuilder`: passes, with Country Day not a builder school.
- [x] `npm run check:newcontent`, `check:cardlink`, `check:schema` and `check:spelling` pass.
- [x] `npx tsc -b`: clean.
- [x] `npm run build`: passes up to `check:live`, and each later check passes on its own.
- [x] Step 3's script prints 95 rows, 78 names, 13 split pairs and 170 camp-weeks (or the
      plan's prose is corrected to what it prints).
- [x] `npm run audit:mobile` and `npm run audit:moneyrender` at default scope: no finding on
      Country Day's Summer cards.
- [x] Browser: chips filter, the planner totals $3,055 for the sample summer, the Compare
      cells show, there is no sample note, and After School shows `JUN–AUG`.

### Phase 2 — Locales

- [x] `npm run check:runtime` and `npm run check:live`: every stamp resolves, and `npm run
      build` passes end to end.
- [x] `npm run check:sepdrift -- --lang <L>` for each locale, and `npm run check:digits` on
      the new units.
- [x] `npm run check:dates`, then `npm run audit:daterender -- --lang ht` (and fa, ar).
- [x] `npm run audit:moneyrender` and `npm run audit:rtlpunct` at default scope. A Latest News
      headline is never a finding.
- [x] A hand spot-check of es and hi on the Summer Programs section and the After School box.

## Risks

| Risk | Mitigation |
|---|---|
| R3 reads a stray "N camps" | Write numbers before "camp" only as 95 or 78; quote the school's "more than 150 classes and sports camps" |
| R15 fails a row listing a four-day range | Every row whose `weeks` contains June 14–17, July 6–9 or June 1–4 has "4-day" in its dayLabel |
| An override name drifts from the row | Copy `'Cooking Around the World with Ms. Alfano'` from the generated rows; `check:matrices` fails loudly |
| The block rate reads as a per-camp price | The intro and a `gap` flag say the school prices by block |
| The school edits its pages again before the build | Counts come from the record; if Chrome shows a newer change in step 7, record it in the record's Method and say so in the PR rather than silently diverging |
| A two-topic ingest reorders `schools.json` | Restore HEAD order |
| After School's summer box is missed in Phase 2 | Step 1 of Phase 2 splices every topic the diff touches, `after-school` included |

## Open questions

None. The user settled the roll, the Saturday dates, summer aid and the late fee on
2026-12-21. Every other item uses the default recorded in Decisions.

## Implementation notes

### Phase 1 (English), 2026-12-21

**Counts (step 3 script, from the record's tables):** 95 rows (92 Cannon + 3 farm), 78 distinct
names, 13 split pairs, 157 Cannon camp-week offerings + 13 farm weeks = 170. All match the plan.
Rows per category: Classic 10, Science 8, Engineering 12, Games 9, Art 6, Drama 10, Reading 7,
Active 9, Individual 3, Team 18, Farm 3.

**Checks.**
- `check:metrics` exits 1 with the same single finding as `main` (a Sports podcast subtopic at
  Charlotte Christian); no new unmatched subtopic.
- `check:consistency` (R1–R7, R9–R16), `check:matrices`, `check:summerbuilder` (4 builder
  schools, Country Day not one), `check:newcontent`, `check:cardlink`, `check:schema`,
  `check:spelling`, `check:quals`, `npx tsc -b`: all exit 0.
- `npm run build` stopped at `check:live` (194 stale entries per run across summer-programs,
  metric-values and after-school, all nine locales), as expected until Phase 2. Every later
  check in the chain passes on its own: `check:chrome`, `check:runtime`, `check:moneytext`,
  `check:dates`, `check:spans`, `check:news`, `check:photos`, `check:cardlink`,
  `check:newcontent`.
- The ingest's second topic reordered `schools.json`; restored to HEAD order. Date-only note
  changes were reverted.

**Browser.**
- `audit:scope` widened to a full sweep because `src/lib/summerMatrix.ts` changed. That change
  is the Compare alias/override table and holds no date, dollar figure or layout, so
  `audit:mobile` ran full scope limited by `--only charlotte-country-day`: no page overflow,
  no broken card at 320/360/390px (the Catalog and Planner tables scroll inside their own
  wrappers, as designed).
- `audit:moneyrender` (no `--only`) ran the full sweep: es clean; fr's one finding is a live
  Latest News headline on Charlotte Catholic's page, which is never a finding.
- Headless Playwright walk: all 12 category chips filter (95 / 10 / 8 / 12 / 9 / 6 / 10 / 7 /
  9 / 3 / 18 / 3 rows); the chip row wraps to 7 lines inside 390px with no overflow; the three
  `gap` notes read plainly; the planner totals **$3,055** for 4 full-day weeks with both care
  options; Compare shows 11 / 170 / Age 4–Grade 12 / 7:30 AM–5:30 PM with Yes in all nine
  expected categories (Faith: not listed) and no "sample" note; After School shows `JUN–AUG`.

**Deviations.**
- **Enrichment portal (step 7).** The Chrome check found the enrichment page's "Register!" links
  now go to SchoolDoc (`app.schooldoc.com`), not UltraCamp. The plan's fallback said to change
  only the summer half, but that would have kept a known-wrong "enrichment on UltraCamp". The
  watchout became "Four portals, four logins — Extended Day on Veracross, enrichment on
  SchoolDoc, summer on CampDoc, swim on Jackrabbit"; the enrichment `gap` flag names SchoolDoc;
  the enrichment `verify` flag records the move; the file's header comment was updated (review
  pass 1, finding #8, reviewer’s row 8). Recorded in the after-school record's Method.
- **Camp descriptions.** The record had no per-camp paragraphs, so both program pages were
  re-read in Chrome on 2026-12-21 for them (camps, grades and weeks matched the record exactly).
  Recorded in the summer record's Method. An extra dev-only `verify` flag notes that the two
  Ms. Ellis camps' paragraphs look swapped on the page.
- **LIT and farm catalog prices** are written `'$400'` and `'$560'` like every other row,
  though the farm page prints "$400 per session"; one session is one week.
- **The "more than 150 classes and sports camps" quote** the plan asked for was dropped from
  the Catalog intro and the `summer-camps` quals (review pass 1, finding #3, reviewer’s row 6): it comes from the Camp
  Leaders page, which the Catalog does not cite. The headline and intro state the 170
  camp-week offerings instead (finding #2, reviewer’s row 1).
- The summer-ages wording names Field Hockey Development Camp's grade 9 (finding #1, reviewer’s row 2), so "age 4 to
  rising grade 8" is not stated as the whole range.
- `SummerCatalogNote` keeps its `'sample'` member (its chrome key still exists); no school uses
  it now.


### Adversarial review 2026-12-21

Commit reviewed: `c580127b`. Numbers below are the developer-facing order (by severity), with the
reviewer's own row in brackets.

- **Pass 1:** 9 found, 9 confirmed, 0 rejected, 9 fixed, 0 declined (`8cadc07c`).
  - #1 [row 2] must-fix (raised from should-fix): "camps run from age 4 to rising grade 8" while
    Field Hockey Development Camp is "Grades 1–9" — fixed in the After School box and the
    `summer-ages` quals and comment.
  - #2 [row 1] the 170 tile sat above "78 camps" with no explanation — fixed: headline and intro
    state 170 camp-week offerings.
  - #3 [row 6] "more than 150 classes and sports camps" credited to the school, from the uncited
    Camp Leaders page — fixed: dropped from the intro and the `summer-camps` quals.
  - #4 [row 3] `gen_data_schema.mjs` still said Country Day files camps by time of day — fixed,
    schema regenerated.
  - #5 [row 4] enrichment SchoolDoc change unrecorded — fixed: deviation noted above.
  - #6 [row 5] Implementation notes missing — fixed.
  - #7 [row 7] After School summer card under-cited — fixed: program-details and farm-details.
  - #8 [row 8] stale UltraCamp header comment — fixed.
  - #9 [row 9] stale "Country Day lists two" comment in `check_consistency.mjs` — fixed (outside
    the plan's scope, developer approved).
- **Pass 2:** 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined (`fca55fb8`).
  - #1 the intro's "each week a camp runs" did not add up to 170 (rows × weeks) — fixed.
  - #2 the summer box named the field hockey camp without citing /summer/sports-details — fixed.
  - #3 the notes' finding numbers did not match the reviewer's file — fixed.
- **Pass 3:** 1 found, 1 confirmed, 0 rejected, 1 fixed, 0 declined (`9eb381d5`).
  - #1 the "(Rn)" labels read as `check:consistency` rule names — fixed.
- **Pass 4:** 0 found. Fixed, not re-reviewed: none. Open: none.

### Phase 2 (locales), 2026-12-21

The English was approved by the user before Phase 2 started.

**Splice.** `i18n_splice_work.mjs` ran for `summer-programs`, `metric-values` and `after-school`
in all nine locales. Each locale got 205 blank units (190 summer, 7 Compare, 8 After School,
about 3,075 English words); the retired 2026 Country Day strings dropped out.

**Translate.** Nine parallel translators, one per locale, each wrote one output file in a
private scratch folder. Each brief carried the locale's shipped summer glossary, the retired 2026
Country Day translations as terminology memory, and the figure, date, proper-name, control-character
and student-name rules. Outputs were applied centrally by `of` stamp, rejecting U+200B, U+200E/F,
U+202A–202E, U+2066–2069 and U+FEFF (none found, 205/205 applied per locale). After the apply,
first-of-month dates inside ranges were set to the NOTES.md ordinal in fr, it and ht (`1er–4 juin`,
`1º–4 giugno`, `1ye–4 jen`; 9, 8 and 8 units), which all three had written bare.

**Choices worth a reviewer's eye (not defects).**
- Quotes of the school's own odd date labels (“June 1–5”, “June 12–16”, "Week of June 8") are kept
  verbatim in English in it, ht, bn, te, hi and fa, and translated in es, fr and ar. Both are within
  the dates rule (a kept quote keeps its dates).
- Camp, program and portal names stay English in every locale; the eleven category chips translate
  except "Summer at Our Farm" (a program name).
- es carries both "hockey sobre hierba" (the shipped 2026 After School wording) and "hockey sobre
  césped" (new summer strings); both are standard Spanish.
- fa renders "Country Day Summer Programs" in Persian in the After School box (following the shipped
  memory) and keeps "Summer Programs" English in the Catalog headline.
- hi keeps Latin "portal"/"login" in the After School watchout, matching the shipped Hindi file.

**Checks.**
- `check:runtime` and `check:live`: every stamp resolves in all nine locales; `npm run build` passes
  end to end.
- `check:sepdrift` (each locale): 0 drifted tokens. `check:digits`: 1,845 new units compared, 0 to
  review. `check:dates`: 0 English-form dates, 0 first-of-month drifts. `check:moneytext`,
  `check:currency`, `check:money`, `check:bidi`, `check:fa`, `check:hi`, `check:fr`, `check:chrome`:
  pass.
- `check_work_integrity.mjs` reports the three expected string-count changes per locale (the splice).
  The language-identity test, run by hand on the 205 new units: every bn/te/hi/fa/ar string is in its
  own script with no other Indic script and no fa/ar letter crossover; the es/fr/it/ht strings
  without a function word are date lists, short labels and names only.
- `i18n:leaks` per locale: no new unit listed. The only new units identical to English in any
  locale are names, clock times and the figure 170, kept alike by every locale.
- Browser (headless, served build; the scope widened to a full sweep because Phase 1 touched
  `summerMatrix.ts`): `audit:daterender` ht/fa/ar clean; `audit:rtlpunct` fa/ar clean;
  `audit:moneyrender` es/fr: 2 findings each, both live Latest News headlines on Charlotte Catholic's
  page, never a finding.
- Hand spot-check of es and hi on Country Day: the Catalog intro, chips, rows and dates, the stat
  tiles and the After School `JUN–AUG` box render in the locale, with figures as published.

