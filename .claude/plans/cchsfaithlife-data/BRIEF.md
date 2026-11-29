# /faith-life → /plan brief: Charlotte Catholic High School

**What to plan.** Add Charlotte Catholic High School (`charlotte-catholic`) to the Faith &
Spiritual Life research area: the fifth school. Ten cards from its own public menu pages.
There is **no `beliefs` card** (user decision, below). Two faith-related sentences in its
Student Clubs data are also corrected. Data only: no new card, field, component, CSS, chrome
key or extractor rule.

**Suggested plan name:** `cchsfaithlife` (follows `cchslearning`; `cc` is Charlotte Christian).
Ask the user as usual.

## Inputs

- Research, both uncommitted (commit them on the implement branch):
  - `source-material/faith-spiritual-life/charlotte-catholic/Charlotte Catholic - Faith and Spiritual Life - Official Site Research.md`
  - `source-material/faith-spiritual-life/charlotte-catholic/Charlotte Catholic - Faith and Spiritual Life - Second Pass Gap Research.md`
- Re-verification: **2026-11-29**. 121 quotes and figures were checked against a fresh
  download of 27 menu pages, the 2026-27 Handbook (rev1), the 2026-2027 Curriculum Guide
  and the 2026-2027 School Profile. All matched. Recorded under the first file's
  `### Re-verification 2026-11-29 (/faith-life)`.
- **The drafted data file** (copied by /plan to `.claude/plans/cchsfaithlife-data/charlotte-catholic.draft.ts`; this was its scratchpad path):
  `/private/tmp/claude-501/-Users-Derrick-Desktop-CharlottePrivateSchoolConversations/ab91cd45-cdc3-4e07-965d-d59e022fd360/scratchpad/cchs-faith/draft/charlotte-catholic.ts`.
  The scratchpad can be cleared, so **copy it into the repo beside the plan** as
  `.claude/plans/<name>-data/charlotte-catholic.draft.ts`. The precedent is
  `.claude/plans/consistency7-data/`. The plan points `/implement` at it. It holds:
  - the lead, the four tiles and all ten cards, with every quote and its source page;
  - the dev-only `verify` notes: what could not be read, how counts were made, every conflict;
  - the colors.

  It passes `check_plain_language.mjs --file` (run on a copy of `src/`, not the repo). It
  also type-checks against the live `FaithLifeProgram` type.

## Coverage and verdict (verified facts only)

| Card | Fill | Status |
|---|---|---|
| Chapel & Worship | 7 entries: All-School Mass (Wed, Gym), daily Mass, Friday Adoration, Confession, morning prayer, holy days, choirs at Mass | at standard |
| Bible & Faith Classes | 15 rows: 10 required-theology rows (8 courses taken, seniors choose 1 of 2 each semester), 2 honors electives, 2 SASP theology, 1 philosophy. Credits stated: 4.0 total, 0.5 each | at standard |
| Retreats | 4 cells: one retreat per grade per year, Camp Thunderbird, required | at standard |
| Small Groups & Discipleship | 6 entries: Peer Ministers, 9 faith clubs, St. Augustine Scholars Program | thin, stands |
| What the School Believes | mission only; no statement of faith published | **omitted** (user) |
| Sponsoring Church | Diocese of Charlotte + MACS, 6 rows | at standard |
| What It Asks of Families | 9 published, 6 not stated | at standard |
| Service & Missions | 6 entries; hours rule stated | at standard |
| Who Leads Spiritual Life | 16 people, 16 with a published email | at standard |
| Faith Life for Parents | 7 entries | at standard |
| Ask the School | 14 questions | — |

**GO.** The bar is 60% of the thinnest shipped school's card count (Hickory Grove, 9 cards),
rounded up: 6.
1. Mission page: yes.
2. Chapel, Classes and Retreats are all verified with a day, course or place.
3. 10 cards are filled, against the bar of 6.
4. The Chaplain is named with a published role.

## User decisions, 2026-11-29 (the approval record)

1. **Proceed.** The user chose "Proceed": draft the cards, then hand off to `/plan`.
2. **Beliefs card: "Omit the card."** Charlotte Catholic publishes no statement of faith of
   its own. Its handbook prints the Nicene Creed among student prayers. The user chose to
   omit What the School Believes, and **the mission moves to the lead**. The lead's mission
   quote is cited on the Sponsoring Church card (`ABOUT` in its sources), because no Beliefs
   card exists to carry it.
3. **Clubs: "Fix the 2 lines here."** Two faith-related sentences in
   `src/data/clubsPrograms/charlotte-catholic.ts` that the current pages do not support are
   fixed in this plan, in all ten locales. **The 76-club recount is left for a separate Clubs
   refresh.** The 2026-27 list shows about 61 clubs with advisors.
4. **Colors: `#3a759e` + `#75b2dd`.** The brand blue is from `src/data/brands.ts`. The second
   accent is the school's own light blue, from its theme stylesheet. The user chose it over
   the Learning Support pair (`#d7102a`). `--ls-gold` feeds tints, rules and the dark-mode ink
   (`src/index.css` ~7672–7733), so **check light and dark at 1280 and 390** for the rule
   contrast and the dark ink.

No new card was proposed. The Sponsoring Church card holds a diocese under its shared title,
as the skill directs. No belief statement exists, so nothing is printed or left out under the
E-for-everyone rule. In the research, two places on the Campus Ministry menu are marked
under that rule. Neither is carried anywhere.

## The two Clubs fixes (second place, review-lessons item 9)

In `src/data/clubsPrograms/charlotte-catholic.ts`:

1. `affinity.umbrella.detail`: drop its last two sentences. They read: "The Campus Ministry
   Club itself runs monthly formation, fellowship and faith events. The club has altar
   server, sacristan and peer ministry roles."
   - Neither is on the 2026-27 Clubs page, which no longer lists a Campus Ministry Club.
   - No committed source traces them.
   - Suggested replacement: "Campus Ministry’s team includes “student Peer Ministers who help
     coordinate opportunities for the school community to practice and explore their faith.”"
     (from /departments/campus-ministry).
   - Leave "23 of the 76 clubs" for the Clubs refresh.
2. `service.programs[1].detail`: replace "— a diocesan requirement that shapes where students
   serve, not just how much." The 2026-27 Handbook and the Student Service Hours page state
   the 5-hour parish floor but never call it diocesan. Suggested: "At least five of each
   year’s hours must be parish service. That shapes where students serve, not just how much."
   - Optional, the plan decides: re-point that row's `source` from the 2025-2026 Handbook to
     the Student Service Hours page, which states the rule today.

Each is an edit to an already-translated sentence, so it is **nine more edits**:
- re-stamp each unit in every locale's `student-clubs` work file by its `at` path;
- adjust each translation to match;
- rebuild the `student-clubs` overlays and run `check:live`.

Not changed, recorded for the Clubs refresh:
- The `clubCatalog.ts` row "Campus Ministry Club … advisor Mr. Quintero". Removing it moves
  the 76 count.
- The Service card's "March 1", which agrees with the Student Service Hours page. The
  2026-27 Handbook says April 1, and that conflict is on Ask the School.
- College Support's "Final service hours are due March 1", which also agrees with the page.

Other second places checked, needing no change:
- Course Offerings lists the same 15 theology courses under Curriculum Guide names. The
  draft reuses its descriptions verbatim, so the two areas agree.
- `metricValues.ts` `service` tip: a code comment only.

## Hard constraints (carry into the plan)

- Only the school's own public pages are evidence. No diocese, MACS or parish site; a
  discovermacs.org page is not a source. Cards cite only menu-reachable pages; LEADs are
  never printed. The LEADs are: The Catholic Daily email archive, the dated May 2025 and
  Sep 2025 letters, the image-only MACS tuition schedule (the "Participating Catholic" rate)
  and the profile's logos.
- **No student is named** anywhere: data, research, plan, commits, PR, replies. This area
  names no student at all.
- No personal staff detail. Emails are only as published on the school's pages, never built.
- No trip prices and no exact travel or retreat dates: season and year only.
- **E for everyone**: nothing on human sexuality, anywhere. The draft greps clean for
  `marriage|sexual|gender|homosexual|chastity`. The 051 course description lists vocations
  by name, so the card uses the shorter shipped Course Offerings text.
- NOT STATED is never "not required". Conflicts go to `verify` plus Ask the School; never
  pick a winner silently.
- Compare stays off (`COMPARE_DEFERRED_TOPICS`); the area stays out of the `/add-school`
  floor (`FLOOR_EXCLUDED_AREAS`).

## The plan must say

- **Two-phase.** Phase 1 is English. Phase 2 is every locale in `PROSE_TRANSLATED`, after the
  user reviews the rendered English.
- **Phase 1**:
  - write `src/data/faithLife/charlotte-catholic.ts` from the draft;
  - register it in `PROGRAMS` in `src/data/faithLife.ts`, and update the "researched"
    comment there and the school list in `src/data/faithLife/README.md`;
  - ingest the research (`ingest-source-material`);
  - make the two Clubs fixes in English;
  - add **no component, CSS, chrome key or extractor rule**;
  - `npm run i18n:report -- --residual` must still report 0 unclassified fields.
- **Design**: data-only, so there is no design step. The exception: re-capture the Claude
  Design project's *Home* file at the end of Phase 2 (research-area counts; see
  `.claude/docs/design-sync.md`).
- **Phase 2**:
  - **splice** the new school into the `faith-spiritual-life` work files; never re-extract
    the topic;
  - translate every card (there is no belief statement);
  - revise the two Clubs units in all nine locales by stamp;
  - in `fa` and `ar`, check in a browser the quote-then-period endings and the time ranges
    (`11:35 a.m.–12:35 p.m.`, `8:00 a.m. to 2:30 p.m.`) and grade bands (`11–12`, `9–12`).
- **Verification**:
  - `npx tsc -b` and `npm run build`;
  - `node scripts/check_plain_language.mjs --file src/data/faithLife/charlotte-catholic.ts`;
  - a student-name check;
  - real Chrome at 1280 light, 1280 dark and 390, with every card open;
  - `audit:mobile` for the school;
  - one faith-based school with no data (Trinity Episcopal), to confirm it shows no section;
  - `npm run check:cardlink`, since a new school adds card links;
  - `check:consistency`.
- Open review items for `/implement`'s English review:
  - whether to list David Cornwell and Thomas Costa on Who Leads (directory titles English
    and Math);
  - the "advocates for others" paraphrase on Voices for Life;
  - the Families row that quotes the second half of the communication-policy sentence (the
    whole sentence is in `verify`).
- **Never deploy** unless the user asks at that moment.
