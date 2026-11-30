---
name: tesfaithlife
title: Add Trinity Episcopal School to Faith & Spiritual Life (ten cards, no Sponsoring Church, no belief statement)
status: implemented
phases: 2
created: 2026-11-30
branch: feat/tesfaithlife
prs: [546]
---

# Add Trinity Episcopal School to Faith & Spiritual Life

## Goal

Trinity Episcopal School's page gains the Faith & Spiritual Life section, built only from the school's
own public menu pages. It is the sixth school in the area, and the first Episcopal and first K–8 one. It
shows **ten cards**: every card except Sponsoring Church, which is left off because no school page names a
sponsoring parish or diocese. Its What the School Believes card has no belief-statement block, because
Trinity publishes no statement of faith.

It worked when six things are true:
- The page shows ten cards in registry order, first in English, then in every prose locale.
- Sponsoring Church is absent, with no empty shell.
- Beliefs shows the mission, the "What the school says it believes" list and the "Who the school hopes
  students become" list, and no belief statement.
- The five shipped faith schools look unchanged.
- A school with no faith data (Cannon, Providence Day) still shows no section.
- The Claude Design *Home* file shows Trinity's new research-area count.

## Context

- **Handoff.** `/faith-life` ran on 2026-11-29/30 and scored **GO**: Trinity fills 10 cards against a bar
  of 6. The bar is 60% of the thinnest shipped school, Hickory Grove at 9 cards, rounded up. The brief is
  [`tesfaithlife-data/BRIEF.md`](tesfaithlife-data/BRIEF.md). **It is binding: read it in full before
  step 1.** It holds:
  - the coverage table and the user's four decisions;
  - the LEADs and inferences, which are never printed;
  - the seven conflicts between the school's own pages;
  - the second-place findings and the shape notes.
- **Drafted data.** [`tesfaithlife-data/trinity-episcopal.draft.ts`](tesfaithlife-data/trinity-episcopal.draft.ts)
  is the complete module: header comment, `src` helper, 22 source constants, colors, lead, four tiles,
  and ten cards with `sources` and dev-only `verify`. At planning it passed four checks:
  - `tsc --strict --noUnusedLocals` against the live `FaithLifeProgram` type;
  - the real plain-language checker (167 units, 0 flagged);
  - the E-rule grep (0 hits);
  - all 43 curly-quoted passages matched against a fresh download on 2026-11-30.
- **Research files** (written during planning, uncommitted):
  - `source-material/faith-spiritual-life/trinity-episcopal/Trinity Episcopal School - Faith and Spiritual Life - Official Site Research.md`
  - `source-material/faith-spiritual-life/trinity-episcopal/Trinity Episcopal School - Faith and Spiritual Life - Second Pass Gap Research.md`

  File 1's `## Method` ends with `### Re-verification 2026-11-30 (/faith-life)`.
- **The area today.**
  - Types, the card registry and the overlay loader: `src/data/faithLife.ts`. That holds
    `FAITH_LIFE_CARDS` and `PROGRAMS`, plus the "researched" comment above `PROGRAMS` (~line 270), which
    names five schools.
  - The renderer is `src/components/FaithLife.tsx`. It is mounted in `src/pages/SchoolDetail.tsx`, which
    filters `FAITH_LIFE_CARDS` to the keys the school's object holds. Leaving `church` off the object
    removes that card with no code change, as Charlotte Christian, Hickory Grove and Covenant Day show
    today. Beliefs with no `articles` renders without the statement block, as Hickory Grove shows.
  - The rules are in `src/data/faithLife/README.md`. Its first paragraph names the five schools and their
    plans.
- **Colors.** The section takes `colors.brand` and `colors.gold` on its `<section>`. `--ls-gold` feeds:
  - the tints `--ls-100` and `--ls-300`;
  - the rules (`border-bottom` and the inset top line);
  - the dark-mode ink (`src/index.css` ~7672–7733).

  `#006f51` is a dark green, the first dark accent in this area; the others are light blues (`#60a5fa`,
  `#75b2dd`) or gold. Check it in light **and** dark mode.
- **Nearest precedent.** `.claude/plans/cchsfaithlife.md` (Charlotte Catholic, 2026-11-29). It covers the
  `-data` folder, the ingest commands, the splice and the by-stamp assertions, and its Implementation notes
  record the traps. `.claude/plans/cdfaithlife.md` records three more:
  - `check:live` is red in Phase 1 only when a translated unit's English changes. This plan changes no
    translated unit, so it should stay green.
  - The ingest is `build_docs.py`, then `scripts/build_site_content.py`.
  - `i18n_restamp.mjs` carries spelling-only changes.
- **Locales.** `PROSE_TRANSLATED` in `src/lib/i18n.ts` (line 183): `es bn ht te fr fa it hi ar`. Each has
  a work file `src/data/overlays/work/faith-spiritual-life.<lang>.json`.
- **Second places, already checked** (brief): Student Clubs, Course Offerings, The Arts and Admissions all
  agree with the new cards. No other area's file is edited.

## Decisions

From the user, 2026-11-30 (`/faith-life` Step 6; this is the approval record):

1. **Proceed** on the GO.
2. **What the School Believes: keep it, with no articles.** It holds:
   - the mission, quoted whole;
   - the four Belonging "we believe" items as `tenets`;
   - the four formation questions as `outcomes`;
   - Nurturing Spirituality and the Episcopal identity line in the note.
3. **Retreats: a short card with two cells.** What happens, who goes and whether it is in tuition go on
   Ask the School.
4. **Colors: `{ brand: '#004a8e', gold: '#006f51' }`.** The green is the school's own declared
   `--secondary-color`.

Made at planning:

5. **Sponsoring Church is omitted** because it has zero items. That follows the no-empty-cards rule and
   needs no new rule.
6. **No `values` block.** Trinity's core values have no Bible verse, and the block pairs each value with
   one. The value text goes in the note.
7. **Use /spirituality's chaplain titles.** The Arts card's "Middle School Chaplain and Music Chaplain" is
   another of the school's own forms, so it is **not** edited (a translated unit, nine more edits for no
   gain). The difference is in `verify`.
8. **Data-only: no design step**, except the *Home* re-capture at the end of Phase 2. Nothing new is added:
   no card, field, component, CSS, chrome key, extractor rule, skill change or `SKILLS.md` change.
9. **The no-data check moves to a secular school.** Every faith-based school on the roster now has data,
   so the "a faith-based school with no data" check from earlier plans becomes Cannon and Providence Day.

## Approvals needed

None outstanding. The user's decisions above are the approval record. The plan adds no card, field, tile
type or chrome key, so the UX-design gate is not triggered.

## Source material

Both research files are written and uncommitted (paths in Context). `/implement` re-checks them (step 2),
ingests them (step 4) and commits them on the branch. Their sources are Trinity's own menu pages and the
documents those pages link:
- /spirituality and its four subpages (Our Episcopal Identity, Chapel, Faith Studies, Service Learning);
- Our Mission & Core Values, The Honor Code, School Leadership, the directory and the calendar;
- the Lower School, Middle School and Beyond the Classroom pages, the admissions pages and Belonging;
- the Parents' Association page and the careers page's job board;
- the 2026-2027 School Profile and the 2026-27 Academic Calendar (PDFs).

The URLs are in each file's `## Source URLs`.

## Out of scope

- A Sponsoring Church card in any form (decision 5).
- Any edit to another area's data, including the Arts title variant (decision 7).
- Any change to the five shipped faith schools.
- Compare (`COMPARE_DEFERRED_TOPICS`) and the `/add-school` floor (`FLOOR_EXCLUDED_AREAS`).
- Deploying. **Never run `npm run deploy`** unless the user asks at that moment.

## Steps

### Phase 1 — English

1. **Branch.** Run `git status --short` first. The tree is shared and has unrelated user edits (sports,
   after-school and travel research files, `.claude/plans/consistency7-data/`); leave them alone. Then run
   `git checkout main && git pull && git checkout -b feat/tesfaithlife`. Stage explicit paths only. Never
   `git add -A`, and never `git stash`.
2. **Re-check the research files.** Read both in full and confirm:
   - no student name, including first names, initials and slugs;
   - no personal staff detail;
   - every internal note under a `## Method` heading;
   - no hand-off lines.

   Grep both for `marriage|sexual|gender|homosexual`; expect 0. Never print a match back in a reply,
   commit or PR.
3. **Re-verify, if building later than 2026-11-30.** On the same day, skip this step.
   - Fetch fresh copies. Use Playwright with `waitUntil: 'domcontentloaded'` plus a short wait (never
     `networkidle`), or `curl -sL` with a desktop user agent. **Pace at least 5 seconds apart**: the site
     rate-limits, and a 429 is not a missing page.
   - Re-check every curly-quoted span in the draft against the stripped text with whitespace normalized.
   - Re-check the chapel days, times and rooms on the 2026-27 calendar (Finalsite element 2820, event
     pop-ups `/fs/elements/2820?occur_id=<id>&show_event=true`).
   - Re-check the four staff emails in the directory profile pop-ups (`/fs/elements/2822?const_id=<id>&show_profile=true`;
     the address is `FS.util.insertEmail(…)` with domain and local part reversed). The ids are 2996
     (Peery), 2986 (Moorman), 3010 (Thomas) and 3005 (Sauder).
   - If a value moved, the live page wins. Build from it and record the change under File 1's
     `## Method`.
4. **Ingest.** Run `python .claude/skills/ingest-source-material/build_docs.py faith-spiritual-life`,
   then `python scripts/build_site_content.py`.
   - Read the new note under `.claude/docs/faith-spiritual-life/` and the new
     `src/content/faith-spiritual-life/trinity-episcopal.json` chunk for student names and E-rule text.
     Run step 2's grep over both.
   - If `src/data/schools.json` shows a large reorder, restore the HEAD order and keep only the new
     entries (memory `two-topic-ingest-reorders-manifest`).
5. **Write `src/data/faithLife/trinity-episcopal.ts`** from the draft, exporting
   `trinityEpiscopal: FaithLifeProgram`.
   - Copy it **field for field**: the header comment, the `src` helper, the source constants, `colors`,
     `lead`, the four `stats` and the ten cards with their `sources` and `verify` exactly as written.
     Put `(plan tesfaithlife)` in the header's first line.
   - Keep every curly quote and apostrophe as written. Keep the school's straight apostrophes inside
     quotes, which are escaped in the source: `Church\'s` in the chapel entry and `students\' horizons`
     in Families.
   - Figures stay US-style. There is no `church` key and no `beliefs.articles` or `beliefs.values`.
6. **Register it** in `src/data/faithLife.ts`:
   - add `import { trinityEpiscopal } from './faithLife/trinity-episcopal.ts'` after the Hickory Grove
     import;
   - add `'trinity-episcopal': trinityEpiscopal` as the last entry in `PROGRAMS`;
   - rewrite the "researched" comment above `PROGRAMS` to name all six schools.
7. **README.** In `src/data/faithLife/README.md`'s first paragraph, name Trinity Episcopal School as the
   sixth school (2026-11-30, plan `tesfaithlife`). It is the first Episcopal and first K–8 school, and it
   has no Sponsoring Church card and no statement of faith. In "Eleven cards, fixed order", the sentence
   naming who holds `church` stays true; leave it.
8. **Regenerate.**
   - `npm run schema`. `DATA-SCHEMA.md` gains Trinity under the area, with no new type.
   - `npm run check:cardlink`. The card titles are shared, so no alias is needed. If it asks for a
     snapshot update, run `npm run check:cardlink -- --update` and confirm the diff adds only Trinity
     rows.
9. **Docs.** In `.claude/docs/design-sync.md`, "### Faith & Spiritual Life":
   - say six schools hold the area, adding Trinity Episcopal (2026-11-30, plan `tesfaithlife`; the first
     K–8 school, with no Sponsoring Church card);
   - raise "Held by" by one on every row except `sponsoring-church`, which stays 2. That gives
     chapel-and-worship 6, bible-and-faith-classes 6, retreats 5, small-groups-and-discipleship 6,
     what-the-school-believes 5, what-it-asks-of-families 6, service-and-missions 6,
     who-leads-spiritual-life 6, faith-life-for-parents 6 and ask-the-school 6.
10. **Verify Phase 1** (below).
11. **Commit and push.**
    - Commit with explicit paths:
      - the two research files and the ingest outputs (`src/data/schools.json` only if changed, the new
        note, `.claude/docs/INDEX.md` if changed, the new chunk);
      - `src/data/faithLife/trinity-episcopal.ts`, `src/data/faithLife.ts` and the README;
      - `.claude/docs/DATA-SCHEMA.md`, `scripts/card_link_names.json` (if updated) and `design-sync.md`;
      - this plan, `tesfaithlife-data/` and `INDEX.md`.
    - The commit message names no student and describes no E-rule text.
    - Push, then confirm it landed: compare `git rev-parse HEAD` with
      `git ls-remote origin feat/tesfaithlife`.
    - `/implement` runs its adversarial review here.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English section.** In
the hand-back, list the Open questions below. Nothing below runs until the user confirms the English.

### Phase 2 — Every other locale

The scope is the `faith-spiritual-life` prose overlay in every `PROSE_TRANSLATED` locale. No chrome key
changes, and no other topic changes unless the English review adds one. For the mechanism, see
`.claude/docs/prose-translation-architecture.md` and `src/data/overlays/NOTES.md`.

1. **Splice, never re-extract.** For each locale, run
   `node scripts/i18n_splice_work.mjs --lang <code> --topic faith-spiritual-life --dry-run`.
   - Expect **0 dropped**, every other school's unit kept, and the Trinity units added.
   - A unit whose text another school already has keeps its translation and gains a Trinity `at`.
   - Any dropped unit means a misconfigured extract: stop and investigate.
   - Then run it without `--dry-run`.
2. **Translate every added unit** in `src/data/overlays/work/faith-spiritual-life.<lang>.json`. Fill only
   empty `t`.
   - Translate every quoted school sentence whole, as the other schools' were, and the mission as one
     piece.
   - **Course and program names: start from that locale's existing rendering** in
     `src/data/overlays/work/course-offerings.<lang>.json`, matched by English text (never by index), so
     the two areas agree. That covers Faith Studies, Hebrew Scriptures, Christian Narratives, World
     Religions, Koinonia and Chapel.
   - **Partner names: start from** `student-clubs.<lang>.json`, Trinity's Service card.
   - **Keep as published:**
     - partner and place names: Nourish Up, Meals on Wheels, First Presbyterian Church, InReach, Roof
       Above, Urban Ministry Center, Children of the World Learning Center, Galilee Ministries of East
       Charlotte, 8th Street Friendship Garden, Charlotte Community ToolBank, Crisis Assistance Ministry,
       Hope Haven, First Ward Child Development Center, Camp Kanuga, Hendersonville, Crowders Mountain;
     - school program names: 12 Tribes of Trinity, Koinonia, Greet the Week, Spirituality and Chapel Music,
       Koinonia Representatives;
     - the room code `CCA` (translate its gloss, "the Center for Community and the Arts", only if the
       locale translated room glosses for other schools);
     - staff names, titles as the locale renders a title, emails, `The Rev.`, and Bishop Sam Rodman;
     - `staculty` (the school's coined word: keep it, and translate the gloss around it).
   - Translate the liturgical terms with each locale's standard Episcopal or Anglican vocabulary: Eucharist
     (Holy Communion), Book of Common Prayer, Revised Common Lectionary, Advent, Lessons and Carols, Ash
     Wednesday, Palm Sunday, Easter, All Saints' Day, Jewish High Holy Days, Diwali, Hispanic Heritage
     Month, Black History Month, Maundy Thursday. Reuse each locale's existing words for chapel, retreat,
     NOT STATED and the Families group names.
   - Copy figures char-for-char: `K–8`, `K–5`, `3–5`, `6–8`, `1–8`, `10`, `3`, `$100`, `75%`, `14%`,
     `4%`, `16%`, `2026–27` and the times. No regrouping and no conversion. Dates (`October 30`,
     `May 7, 2027`, `March 25, 2027`, `August 2026`) follow NOTES.md's "Dates and session labels".
   - Use **one translator per locale, each writing only its own file** (memory
     `parallel-locale-agents-collide`), or a stamp→translation map applied centrally by stamp. Give each
     the Student-name rule and the E-for-everyone rule.
3. **Build the overlays.** For each locale, run
   `node scripts/i18n_build_overlay.mjs --topic faith-spiritual-life --lang <code>`. Then assert by stamp,
   as NOTES.md describes (`check_work_integrity` cannot validate a new-school splice):
   - 0 lost;
   - 0 changed `t` on the other five faith schools;
   - every new unit non-empty;
   - none byte-identical to its English except the agreed keeps (names, program names, emails).
4. **RTL and range checks in a browser.** In `fa` and `ar`, at 1280 and 390, with every card open, check:
   - **quotes that close before the period or comma:**
     - “…every Friday for K-8 Chapel”.
     - “three times a week”.
     - “biweekly”.
     - “the Episcopal Church's liturgical calendar”.
     - “grade-level and schoolwide services”.
     - “a variety of religious traditions and expressions”.
     - “hear and discuss the stories of the Bible”.
     - “6th Grade retreat to Camp Kanuga in Hendersonville”.
     - “…co-ed groups of students in grades 3-5”.
     - “in the Episcopal Church”.
     - “Our mission is not to convert”
     - “…or no faith background”.
     - “…national and ethnic origin”,
     - “based on demonstrated need”,
     - “…scholarship, diversity, and spirituality”.
     - “each May”.
     - “a special mission of the Episcopal Diocese of North Carolina”.
   - **ranges and times:** `8:05 to 8:45 a.m.`, `8:05 to 8:30 a.m.`, `10:30 a.m.`, `K–8`, `K–5`,
     `K–2`, `3–5`, `6–8`, `1–8`, `2026–27`, and "from K to 7".

   Reword any that reverses, and record it in NOTES.md.
5. **Re-capture the Claude Design *Home* file.** It shows each school's research-area count.
   - Check the MCP with `mcp__claude-design__list_projects`. If it is not connected, stop and ask the user
     to reconnect it (`/design-login`).
   - Run `npm run build && npx vite preview`.
   - Run the `# Home` command in `design-sync.md` with `--sha <build commit>`.
   - Write the capture with `write_files`, passing the current etag as `if_match`.
   - Run `npm run design:verify`.
   - Update `As Built - Index.md` with Home's new commit and a refresh note.
   - The three *Faith & Spiritual Life Section* files are not re-captured: the section's design is
     unchanged.
6. **Ship.**
   - Open the PR with `--body-file`. The PR names no student and describes no E-rule text.
   - Merge with `gh pr merge --squash --delete-branch`, then check out `main` and pull.
   - Flip the INDEX row to `Implemented` with the PR link, and add `## Implementation notes` to this plan.
   - Say "merged — ready to deploy whenever you want it" and stop. **Do not deploy.**

## Files touched

| File | Change |
|---|---|
| `source-material/faith-spiritual-life/trinity-episcopal/*.md` (2) | written at planning; committed in step 11 |
| `src/data/schools.json`, `.claude/docs/faith-spiritual-life/**`, `.claude/docs/INDEX.md`, `src/content/faith-spiritual-life/trinity-episcopal.json` | regenerated by the ingest |
| `src/data/faithLife/trinity-episcopal.ts` | new, from the draft |
| `src/data/faithLife.ts` | edit: import, `PROGRAMS` entry, comment |
| `src/data/faithLife/README.md` | edit: sixth school |
| `.claude/docs/DATA-SCHEMA.md`, `scripts/card_link_names.json` (if asked) | regenerated |
| `.claude/docs/design-sync.md` | edit: school list and Held-by counts; Home note in Phase 2 |
| `src/data/overlays/work/faith-spiritual-life.<lang>.json`, `src/data/overlays/faith-spiritual-life.<lang>.json` (9 + 9) | Phase 2: spliced, translated, rebuilt |
| `src/data/overlays/NOTES.md` | Phase 2: rollout note, plus any RTL rewording |
| Claude Design: `Home.dc.html`, `As Built - Index.md` | re-captured in Phase 2 |
| `.claude/plans/INDEX.md`, this plan, `tesfaithlife-data/` | status and notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` is clean. Trust `tsc -b`, not `tsc --noEmit`.
- [ ] `npm run i18n:report -- --residual` reports **0 unclassified** fields.
- [ ] `npm run build` runs through `vite build` and the prerender, and every chained check is green,
      including `check:schema`, `check:cardlink`, `check:seo`, `check:flags`, `check:spelling`,
      `check:consistency`, `check:runtime`, `check:live`, `check:moneytext` and `check:dates`. The new
      Trinity units are untranslated, which `check:live` does not flag; no translated unit changes.
- [ ] `node scripts/check_plain_language.mjs --file src/data/faithLife/trinity-episcopal.ts` reports
      clean.
- [ ] `npm run coverage:floor`: the floor is unchanged, since the area is excluded and Trinity is K–8.
- [ ] **Name check** on the new data file, both research files, the new note and the new chunk: no student
      name and no personal staff detail. Don't rely on word boundaries alone, and never print a found name
      back. Step 2's E-rule grep finds nothing.
- [ ] **Real Chrome** (Playwright, `channel: 'chrome'`, headless, never `networkidle`) on
      `/school/trinity-episcopal/`, every card open, at 1280 light, 1280 dark and 390:
      - [ ] Ten cards in registry order: Chapel & Worship, Bible & Faith Classes, Retreats, Small Groups &
            Discipleship, What the School Believes, What It Asks of Families, Service & Missions, Who Leads
            Spiritual Life, Faith Life for Parents, Ask the School. **No Sponsoring Church**, and no empty
            shell.
      - [ ] The lead reads "Trinity Episcopal School says it “welcomes all to our community.” …". There
            are four tiles: `K–8`, `3`, `3`, `10`.
      - [ ] Chapel: six entries with chips WEEKLY, `6–8`, `K–5`, WEEKLY, ALL, ALL, plus the
            prayer-book note.
      - [ ] Classes: two groups. Lower School has one `K–5` row; Middle School has rows `6`, `7` and `8`
            with **no** CREDIT on any chip.
      - [ ] Beliefs: the mission, four tenets under "What the school says it believes", four outcomes
            under "Who the school hopes students become", the note, **no** belief-statement heading and no
            core-values block.
      - [ ] Families: **9 PUBLISHED and 5 NOT STATED**, computed, in three groups, with the legend.
      - [ ] Service: nine entries, `K` to `8`. Staff: four people, all with mailto links to
            `@tescharlotte.org`. Parents: four entries.
      - [ ] Ask: thirteen questions, and "Research current as of November 30, 2026".
      - [ ] `#004a8e` with `#006f51`: the green rule under the heading and the card top line are visible
            on light, and the dark-mode ink reads clearly. If either fails, raise it with the user rather
            than picking another hex.
      - [ ] No kicker, no Compare button, page overflow 0.
- [ ] Carmel Christian (11 cards), Charlotte Catholic (10), Charlotte Christian (10), Covenant Day (10) and
      Hickory Grove (9) look unchanged.
- [ ] **Cannon** and **Providence Day** (no faith data) show **no** Faith & Spiritual Life section, chip or
      side-rail entry.
- [ ] On the Trinity page, `#faith-and-spiritual-life/what-the-school-believes` scrolls to its card and
      opens it. `#faith-and-spiritual-life/sponsoring-church`, a card the school lacks, lands on the area's
      section.
- [ ] `npm run audit:mobile` for Trinity Episcopal at 320/360/390 finds no overflow and no clipped card.
      Log each audit to a file; never pipe it through `tail`.

### Phase 2 — Locales

- [ ] The splice reports 0 dropped in all nine locales, and the step-3 by-stamp assertions pass.
- [ ] `npm run build` is green, including `check:live`, `check:runtime`, `check:dates` and
      `check:moneytext`.
- [ ] `check:fr`, `check:bidi`, `check:fa` and `check:hi` pass.
- [ ] `check_figures.py --topic faith-spiritual-life` and `npm run check:sepdrift -- --lang <code>` pass for
      all nine. `npm run check:digits` on the new units lists only deliberate rewordings.
      `npm run i18n:leaks -- --lang <code>` shows no new hit in the area beyond the agreed keeps.
- [ ] **Browser**, every card open: `es`, `fa` and `hi` at 1280, and `fa` and `ar` at 390. All prose is
      translated, the step-4 quote endings and ranges are not reversed in RTL, and overflow is 0. Run
      `npm run audit:daterender` and `npm run audit:moneyrender` on the changed cards (after
      `npm run build && npx vite preview`).
- [ ] `design:verify` passes for the re-captured *Home*.

## Risks

| Risk | Mitigation |
|---|---|
| The school's pages change before the build | Step 3 re-verifies; the live page wins and the research file records it. |
| A same-name school's facts creep in (Richmond VA, Austin, New Orleans, Galveston) | Only `tescharlotte.org` was used; re-verification uses it only. |
| A student name leaks from an award list, alumni quote or the magazine | The research files withhold them; the Phase 1 name check; commits and the PR name no student. |
| A splice re-extract blanks another school's translations | `--dry-run` first; 0 dropped is required. |
| `#006f51` reads too dark in dark mode | Checked at 1280 dark; raise it with the user rather than choosing a new hex. |
| Course names drift from Course Offerings in a locale | Phase 2 starts from that locale's `course-offerings` rendering, matched by English text. |
| Ingest reorders `schools.json` | Restore the HEAD order (step 4). |
| The site rate-limits a re-verify | Pace at least 5 seconds apart; treat a 429 as "slow down", not "missing". |

## Open questions

For the user at the English review. Each has a default.

- **The religious-affiliation note** (Families) prints the Profile's 75% Christian, 14% Episcopalian and
  4% none. The Profile lists these among student demographics without saying whether they count students
  or families. **Default:** keep it, worded as "The 2026–27 School Profile lists…".
- **The Retreats card** has no faith content: the school describes neither retreat. **Default:** keep it
  (user decision 3); drop it if the English reads too thin.
- **Sarah Sauder** is on Who Leads as Lower School Chapel Music Assistant (also a 4th Grade Instructional
  Assistant). **Default:** keep her; she is the only staff member besides the chaplains with a chapel
  title.
- **The clergy trustee** is mentioned only as "One trustee is a member of the clergy" on Families, and
  not named on Who Leads. **Default:** keep it so.

## Implementation notes

### Phase 1 deviations (2026-11-30)

- **Step 3 skipped** by its own rule: built the same day as the re-verification (2026-11-30).
- **Step 4, date-only note rebuilds reverted.** The ingest also re-stamped the five shipped faith
  notes with a new "Rebuilt" date and changed nothing else; those five were restored to `main`, so
  the diff holds only Trinity. `schools.json` gained only Trinity's entries (no reorder).
- **Step 8, a generator fix.** `npm run schema` printed Trinity's faith row in §7's "What the first
  occupant actually shipped" table as `12/11`: the table counted every top-level object in the
  module, so `colors` and `lead` read as cards. `scripts/gen_data_schema.mjs` now counts only keys
  in the area's card registry, and the row reads `10/11`. Every other row in that table is
  unchanged. `check:schema` passes.
- **Step 8, `check:cardlink`** passed with no snapshot update (titles are shared).
- **Verification.** `tsc -b`, the residual report (0 unclassified), plain language (clean), the
  floor (unchanged, 34/46) and `npm run build` with every chained check, `check:live` included,
  are green. The browser pass (Playwright, real Chrome, headless) asserted 72 of 72 items at 1280
  light, 1280 dark and 390, the five other faith schools' card counts, Cannon and Providence Day,
  and both deep links. `audit:mobile` (six faith pages × 320/360/390) found no overflow.
- **Colors, raised for the English review.** In dark mode the `#006f51`-derived ink measures
  **4.03:1** on the 11px chips and 4.45:1 on the stat-tile figures, against WCAG AA's 4.5:1 for
  small text (Covenant Day's chips: 4.82:1; Charlotte Catholic's: 7.10:1). Light mode is clear.
  Per the plan, no other hex was picked.

### Adversarial review 2026-11-30

Commit reviewed: `3d27c0e1`. Fixes: `24726390` (pass 1) and the plan-record commit after it (pass 2).

**Pass 1:** 8 found, 8 confirmed, 0 rejected, 8 fixed, 0 declined.
- #1 (R1), should-fix: Small Groups said the Spirituality and Chapel Music club is not described,
  while the Student Clubs catalog row on the same page quotes the Feb 2026 announcement. **Fixed**:
  "No 2026–27 page describes it.", and the `verify` note names the Clubs row.
- #2 (R2), should-fix: the Small Groups headline called both groups "small mixed-age"; no live
  page gives a size, and only Tribes are stated mixed-grade. **Fixed**: "Students meet in groups
  led by adults: mixed-grade Tribes in grades 3–5 and Koinonia advisory groups in Middle School."
- #3 (R3), should-fix: the K-8 Chapel "runs from 8:05 to 8:45 a.m.", but the Parents card shows a
  10:30 a.m. K-8 Chapel and the calendar has other off-time chapels. **Fixed**: "Most weeks on the
  2026–27 calendar, …", with the exceptions in `verify`.
- #4 (R4), minor: the Middle School chapel room rested on one pop-up while the Lower School room was
  held back. **Fixed**: the basis is recorded in `verify`.
- #5 (R5), minor: "4% none. For 16%, none is reported." used "none" two ways. **Fixed**: "16% are
  listed as not reported."
- #6 (R6), minor: calling the three Middle School courses "Faith Studies course" had no `verify`
  line. **Fixed**: an INFERENCE line.
- #7 (R7), minor: the chaplain-title `verify` note named only the Arts card. **Fixed**: it names the
  Student Clubs catalog row too.
- #8 (R8), minor: the Koinonia retreat gave "August 2026" against the README's season-and-year
  rule. **Fixed**: "summer 2026".

**Pass 2** (fix diff `3d27c0e1..24726390`): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.
All eight pass-1 fixes confirmed right; no new second place.
- #1 (P2-R1), minor: the new Middle School room `verify` line gave a wrong reason for holding back
  the Lower School room and contradicted the line below it. **Fixed** (fixed; re-reviewed in pass 3):
  the reason is that no page states the room, and the line below names the one K-5 Gym pop-up.
- #2 (P2-R2), minor: the same line said the Profile agrees on the day; it gives none. **Fixed**
  (fixed; re-reviewed in pass 3): "the chapel page and the calendar agree on Wednesdays, the Profile
  says "6-8 Weekly Chapel"".

**Pass 3** (requested by the developer, beyond the usual two-pass cap; fix diff
`24726390..255a9903 -- src`): 0 found. Both pass-2 fixes confirmed right, with no new second
place.

The planning `BRIEF.md` and `trinity-episcopal.draft.ts` stay as planning snapshots; the data
file now differs from the draft at the lines above.

Open: none.

### Phase 2 (2026-11-30)

- **Splice:** 924 kept, 156 added, 0 dropped in all nine locales. One translator per locale wrote
  a stamp→translation map in the scratchpad, applied centrally by stamp: 156 filled, 0 other `t`
  changed, 0 empty, every shipped overlay pair kept.
- **Three corrections after the first pass, all by stamp:**
  - es moved the period outside the closing quote (`”.`, 21 units), matching the 238 shipped
    es faith closings. The translator brief had said to keep the English position.
  - The Families row label "Chapel" had taken Course Offerings' Latin rendering in te, fr, it,
    hi and ar; it now uses each locale's chapel word, as "Chapel attendance" does.
  - bn's three grade 6–8 service-theme titles now carry a Bangla gloss, as the other locales
    do. Both were `i18n:leaks` findings.
- **Checks:** `npm run build` green (`check:live`, `check:runtime`, `check:dates`,
  `check:moneytext` included); `check:fr`, `check:bidi`, `check:fa`, `check:hi` pass;
  `check_figures.py` and `check:sepdrift` pass for all nine; `check:digits` compared 1,404 new
  units and flagged 0; `i18n:leaks` shows nothing new in the area after the fixes.
- **Browser** (Playwright, real Chrome, headless, every card open): es, fa, hi at 1280; fa, ar,
  es at 390. Ten cards, none of the 156 English strings left (fa and hi keep "Head Chaplain"
  only as a gloss), overflow 0, 30 ranges and every quote closing in order in fa and ar, and
  every RTL time pair in order. No rewording was needed.
- **Audits** (scoped to the six faith pages): `audit:daterender` 54 loads in 114 s, clean;
  `audit:moneyrender` 12 loads in 25 s, clean.
- **Claude Design:** *Home* re-captured at `7de13800` (Trinity 10 → 11 research areas, 580 →
  582 source documents) and verified byte for byte; `As Built - Index.md` gained a refresh note.
  The section files were not re-captured.
- **Soft spots for a native reviewer** are in `src/data/overlays/NOTES.md` (Trinity section).
