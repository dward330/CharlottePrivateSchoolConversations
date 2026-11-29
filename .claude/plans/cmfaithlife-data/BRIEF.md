# /faith-life → /plan brief: Carmel Christian School, Faith & Spiritual Life

Written 2026-11-28 by /faith-life. The implementing window has no memory of this
conversation: everything decided is below or in the files named.

## Inputs

- Slug: `carmel-christian` (Carmel Christian School, 1145 Pineville Matthews Road, Matthews, NC 28105).
- Research files (uncommitted; `/implement` commits them on its branch):
  - `source-material/faith-spiritual-life/carmel-christian/Carmel Christian - Faith and Spiritual Life - Official Site Research.md`
  - `source-material/faith-spiritual-life/carmel-christian/Carmel Christian - Faith and Spiritual Life - Second Pass Gap Research.md`
- Re-verification: 2026-11-28, recorded under File 1 `## Method` → `### Re-verification 2026-11-28 (/faith-life)`.
- **Drafted data module**: `.claude/plans/cmfaithlife-data/carmel-christian.draft.ts` (copied from the
  scratchpad by /plan). It is the wording for the lead, the tiles and every card, with sources and dev-only
  `verify` notes. All 55 curly-quoted strings in it were found in the school's own downloads (2026-11-28).
  The repo's plain-language analysis flags 0 of 227 units (run through `scripts/check_plain_language.mjs`
  exports, since the file sat outside `src/`). beliefs.articles[9], the Biblical Worldview position paper, was
  filled in by /plan from File 1 §5 item 11: its three paragraphs, verbatim, joined by single spaces.

## Coverage and verdict (verified facts only)

| Card | Carmel can fill | Status |
|---|---|---|
| Chapel & Worship | 3 weekly services with day, time and place + 4 special services; 2 worship teams | at standard |
| Bible & Faith Classes | 13 grades or courses with a topic; 4 required credits (per course not stated); 4 faith electives | at standard |
| Retreats | 2 Windy Gap retreats (MS, HS) with an attendance rule + Connexion Week | at standard |
| Small Groups & Discipleship | 5 named groups | at standard |
| What the School Believes | mission y; values 0; articles 9 BF&M (2 with a gap) + 2 position papers; tenets 5; outcomes 5 | at standard |
| **Sponsoring Church (NEW)** | 6 rows (board, board service, foundation, tuition, shared campus, church events) | new, approved |
| What It Asks of Families | 7 published · 6 not stated (computed from rows) | at standard |
| Service & Missions | 4 entries; hours rule stated (20/yr HS) | at standard |
| Who Leads Spiritual Life | 10 named people with a faith role; 0 directory emails | fillable |
| Faith Life for Parents | 7 entries | at standard |
| Ask the School | 14 questions | — |

**GO.** Bar computed from the thinnest shipped school, Hickory Grove Christian (9 cards), so the bar is
⌈0.6 × 9⌉ = 6. Carmel fills all 10 existing cards plus the new one. (1) The mission and belief page: yes.
(2) Chapel, Bible and Retreats: all three verified. (3) 10 ≥ 6. (4) Named Executive Director of Spiritual Life.

## User decisions, 2026-11-28 (approval record, quoted from the Step 6 answers)

1. **"GO, plus a new card."** The Carmel Baptist Church relationship becomes a **new Faith & Spiritual Life
   card**. Working title "Sponsoring Church", registry key `church`, proposed position: right after
   `beliefs`. The Biblical Unity statement goes on What the School Believes as `beliefs.tenets` (not a new
   card). This approval is the UX gate for: a new card in `FAITH_LIFE_CARDS`, its chrome key, a new type, a
   component, its CSS and the card-order change. A NEW CARD IS NOT DATA-ONLY. The plan therefore carries the
   full design-first sequence from CLAUDE.md's UX-design standard:
   (a) design the card in Claude Design project `5da24575-40bf-4787-8934-0fadfc56059f`, in the Faith section
   file (`Faith & Spiritual Life Section.dc.html`, or a Carmel variant beside the Covenant Day one: the plan
   picks one and says why);
   (b) build to that design;
   (c) re-capture the changed files from the built app (`design:capture` → write → `design:verify`; see
   `.claude/docs/design-sync.md`). The *Home* file is re-captured too (research-area count).
   The Claude Design MCP was connected on 2026-11-28. If it is down at `/implement` time, stop and ask the
   user to reconnect (`/design-login`). Never substitute an Artifact canvas.
   The card title must stay neutral across schools and denominations (shared chrome). A later school
   (Covenant Day, a ministry of Christ Covenant Church) could fill it too. That is **out of scope** here: note
   it as a follow-up and do not touch `covenant-day.ts`.
2. **Belief articles with a mid-article gap**: "go with your recommendation while sticking to the
   E-for-everyone rule". The recommendation was to **print the clean sentences on both sides of the gap,
   joined by an ellipsis (…)**. Articles 5 and 9 are drafted that way. Article 10 and three of the five
   position papers are not printed at all. Nothing about the withheld text is described anywhere (research,
   verify, plan, commit, PR, reply) beyond "left out by the E-for-everyone rule".
3. **Colors**: `colors: { brand: '#13294b', gold: '#FACD01' }`. The navy is from `brands.ts`; the gold is the
   school's own, from `/shared/main.css`. Gold renders only as rules and fills on light, and as a gold-gray
   ink mix on dark (`.ls-section` rules in `src/index.css` ~7680), so browser-check both themes.
   (`brands.ts`'s comment calls Carmel "navy & red"; the site uses no red. Do not edit `brands.ts`.)
4. **Second-place fixes**: all three chosen.
   - **Student Clubs** `src/data/clubsPrograms/carmel-christian.ts`: "Cornerstone Prayer Ministry" → "CCS
     Prayer Ministry", in the service `footnote` and the `not-a-club` flag. That name appears only in the
     unlinked 2021-22 handbook (LEAD); every live page says "CCS Prayer Ministry". **Both are translated
     units**: re-stamp each by its `at` path in all 9 locale work files, adjust each translation to match,
     rebuild the topic's overlays, run `check:live`.
   - **Course Offerings** `src/data/courseOfferings.ts` (CARMEL_CHRISTIAN): MS "Christian Leadership" tag
     `Gr 7–8` → `Gr 6–7`. The current Electives page (u587932) says "(6th & 7th grades)", and so does the
     2026-27 MS Electives guide. The section's cited source (u487132/p935888) still says "(7th & 8th grades)",
     so re-cite the current page for that course or the section. Check the description against the current
     page too ("semester-long" is not re-verified). The conflict also goes on Ask the School.
   - **Course Offerings**: the HS Bible courses' tags `Gr 9–12` → `Gr 9` / `Gr 10` / `Gr 11` / `Gr 12`
     (Biblical Foundations / Apologetics / Introduction to Worldviews / Understanding the Culture), per the
     2026-27 Graduation Requirements grid. Check whether `tag` is an extracted (translated) field. If it is,
     re-stamp as above.
   Run `npm run dependents` and `check:consistency` after these.

## Build shape the plan must state

- **Two-phase** (English first, then every locale in `PROSE_TRANSLATED`). Phase 1 stops after the English
  build and the adversarial review, for the user's wording review.
- Phase 1 writes `src/data/faithLife/carmel-christian.ts` from the draft, registers it in `PROGRAMS` in
  `src/data/faithLife.ts`, ingests the research (`ingest-source-material`), and builds the new card:
  - a plain multi-line `export type ChurchCard = { … }` (the schema generator cannot read intersections or
    one-line types), the optional `church?: ChurchCard` on `FaithLifeProgram`, and a `FAITH_LIFE_CARDS`
    entry;
  - a `WIDE_FAITH_CARDS` decision, from the design;
  - the chrome key `cards.faith-spiritual-life.church` in `en.json` (Phase 2: all 10 catalogs);
  - the component and `ls-*` CSS;
  - `PATH_OVERRIDES` / classification for the new fields (`npm run i18n:report -- --residual` = 0
    unclassified). Proposed: `church` is a proper noun; `relationship` and `rows[].label/detail` are prose;
  - `scripts/card_link_names.json` via `npm run check:cardlink -- --update`. The new link is
    `#faith-and-spiritual-life/<card name>`: a new card, no alias;
  - `npm run schema` + `check:schema`.
  `scripts/data_dependents.json` already lists `src/data/faithLife/<slug>.ts` against Course Offerings.
- Phase 2 **splices** Carmel's units into the existing `faith-spiritual-life` work files; **never
  re-extract the topic**. Translate the belief statement whole (with the ellipsis kept), and the new chrome
  key in 10 catalogs. In `fa` and `ar`, check in a browser: quote-then-period endings, time ranges
  (`9:00–9:45 a.m.`) and grade ranges (`K–5`, `6–7`). Also the Clubs re-stamps from decision 4.
- Verification: `npx tsc -b`, `npm run build`, the plain-language check on the new file, a student-name check
  (none is named; keep it so), a grep of the new file for `marriage|sexual|gender|homosexual` (only the House
  "same gender and grade level" grouping line may match), and real Chrome at 1280 light, 1280 dark and 390
  with every card open (`audit:mobile` for the school, including the new card). Also a look at one
  faith-based school with no Faith data, to confirm it shows no section, and at Charlotte Christian,
  Covenant Day and Hickory Grove, to confirm they show no empty Sponsoring Church card.

## Notes the build must carry (all in the draft's `verify` arrays)

Conflicts between the school's own pages: HS Bible titles (current vs older course page); Connexion Week vs
the calendar's Imago Dei Week; Impact Week month (March, image-only 2026-27 profile, LEAD; February, 2024-25
profile); "J-Term" (Service Hours Form) vs "Impact Week"; "Mission Trip" vs "mission experience"; board of
"twelve" with thirteen names; Matthew 28:18 vs 28:19–20; Portrait of a Graduate wording (notes PDF vs
homepage tiles); Christian Leadership grades (6–7 vs 7–8) and its listing as a HS elective in the FAQ.

Calendar source: the chapel days, times and rooms come from the calendar on the school's own Calendar page
(u502022). That page embeds `carmelbaptist.gofmx.com/public-event-calendar/ae37d967-db94-4184-a60b-a26f2eb0b4d9`,
titled "Carmel Christian School - FMX". It is hosted on the church's facility system, but it is the school's
own calendar on a nav page, so it counts as official. Cite the Calendar page, never the FMX host.

## LEADs (never printed)

The 2021-22 Family Handbook (loads from /pdf/carmel_parent/ but no page links it: "Parents’ Statement of
Support", chapel uniform, "Cornerstone Prayer Ministry", a longer statement of faith). The 2026-27 HS Profile
(image-only). The 2024-25 HS Profile (superseded). The 2025-26 Homestay Handbook and the 2022 International
Student Policies. The Discipleship Strategy map (image). The search-only "Spiritual Life Program Director"
posting. News posts dated only by image folder where the date matters (Project 658, Mission Charlotte, Trek
Week 2022, 2024-25 Impact Week projects). The Calaméo flipbooks (unreadable past their covers).

## Hard constraints (from /faith-life)

Only the school's own public pages are evidence: no church, denomination (bfm.sbc.net) or third-party page.
Cards cite only pages reachable from the site's navigation. A belief statement is verbatim and whole, except
that the site is rated E for everyone: nothing on human sexuality is recorded or printed, anywhere. NOT
STATED is a finding, never "not required". **No student is named** in the data, plan, commits or PR. No
personal staff detail: no emails (the directory shows a contact form only), no family or church detail. No
trip prices and no exact travel dates (months and seasons only). LEADs are never printed. This school only:
no comparisons. Faith & Spiritual Life stays off Compare (`COMPARE_DEFERRED_TOPICS`) and out of the
`/add-school` floor (`FLOOR_EXCLUDED_AREAS`). **Never deploy** unless the user asks at that moment.
