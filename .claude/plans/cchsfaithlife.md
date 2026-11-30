---
name: cchsfaithlife
title: Add Charlotte Catholic High School to Faith & Spiritual Life (ten cards, no Beliefs card), and fix two Clubs sentences
status: implemented
phases: 2
created: 2026-11-29
branch: feat/cchsfaithlife
prs: [545]
---

# Add Charlotte Catholic High School to Faith & Spiritual Life

## Goal

Charlotte Catholic High School's page gains the Faith & Spiritual Life section, built from its own public
menu pages only. It is the fifth school, after Charlotte Christian, Hickory Grove Christian, Covenant Day
and Carmel Christian, and the first Catholic one. It shows **ten cards**: every card except *What the
School Believes*, which is omitted because the school publishes no statement of faith of its own. Its
Sponsoring Church card holds the Diocese of Charlotte and the MACS school system. Two faith-related
sentences on its Student Clubs page that the current pages do not support are corrected in the same PR.

It worked when five things are true:
- The page shows ten cards in registry order, in English, then in every prose locale.
- Beliefs is absent, with no empty shell.
- The other four faith schools look unchanged.
- A faith-based school with no data (Trinity Episcopal) still shows no section.
- The Claude Design *Home* file shows the new research-area count.

## Context

- **Handoff.** `/faith-life` ran on 2026-11-28/29 and scored **GO**. The bar is 6 cards (60% of the
  thinnest shipped school, Hickory Grove at 9, rounded up); Charlotte Catholic fills 10. The full brief is
  [`cchsfaithlife-data/BRIEF.md`](cchsfaithlife-data/BRIEF.md). **It is binding: read it in full before
  step 1.** It holds:
  - the coverage table and the user's four decisions;
  - the two Clubs fixes and the second-place findings;
  - the LEADs and the hard constraints.
- **Drafted data.** [`cchsfaithlife-data/charlotte-catholic.draft.ts`](cchsfaithlife-data/charlotte-catholic.draft.ts)
  is the complete module: header comment, source constants, colors, lead, four tiles, all ten cards with
  `sources` and dev-only `verify` notes.
  - At planning it passed `check_plain_language.mjs --file` (run against a copy of `src/` holding it).
  - It type-checked against the live `FaithLifeProgram` type.
  - It greps clean for `marriage|sexual|gender|homosexual|chastity`.
  - Its 121 quotes and figures were matched against a fresh download on 2026-11-29.
- **Research files** (written during planning, uncommitted):
  - `source-material/faith-spiritual-life/charlotte-catholic/Charlotte Catholic - Faith and Spiritual Life - Official Site Research.md`
  - `source-material/faith-spiritual-life/charlotte-catholic/Charlotte Catholic - Faith and Spiritual Life - Second Pass Gap Research.md`

  File 1's `## Method` ends with `### Re-verification 2026-11-29 (/faith-life)`.
- **The area today.**
  - Types, registry and overlay loader: `src/data/faithLife.ts` (`FAITH_LIFE_CARDS`, `PROGRAMS`, the
    "researched" comment above it).
  - Renderer: `src/components/FaithLife.tsx`.
  - Mounting: `src/pages/SchoolDetail.tsx`. It filters
    `FAITH_LIFE_CARDS.filter((c) => flEntry[c.key] != null)`, so leaving `beliefs` off the object removes
    the card with no code change.
  - Card titles are chrome (`cards.faith-spiritual-life.<key>`); the Sponsoring Church title is shared.
  - Rules: `src/data/faithLife/README.md`.
- **The section's colors** come from `colors.brand` / `colors.gold` on the `<section>`.
  - `--ls-gold` feeds the tints `--ls-100` / `--ls-300`, the rules (`border-bottom`, the inset top line)
    and the dark-mode ink (`src/index.css` ~7672–7733).
  - `#75b2dd` is a light blue, like Charlotte Christian's `#60a5fa`, so light and dark both need a look.
- **Nearest precedents.**
  - `.claude/plans/cmfaithlife.md` (Carmel, 2026-11-28): the `-data` folder, the splice counts, and
    "one translator per locale or a stamp→translation map applied centrally".
  - `.claude/plans/cdfaithlife.md` (Covenant Day, 2026-11-27): a data-only add. Its Implementation notes
    record three traps:
    - `check:live` is red in Phase 1 by design when a translated unit's English changes. Here that is
      the two Clubs units.
    - Ingest is `build_docs.py`, then `scripts/build_site_content.py` for the `src/content` chunks.
    - `i18n_restamp.mjs` carries **spelling-only** changes. A reworded unit is spliced and re-translated
      by hand.
- **Clubs source.** `src/data/clubsPrograms/charlotte-catholic.ts`:
  - `affinity.umbrella.detail` (~line 44) ends "The Campus Ministry Club itself runs monthly formation,
    fellowship and faith events. The club has altar server, sacristan and peer ministry roles."
  - `service.programs[1].detail` (~line 114) reads "At least five of each year’s hours must be parish
    service specifically — a diocesan requirement that shapes where students serve, not just how much."
  - Both units are translated in all nine locales.
- **Course Offerings** (`src/data/courseOfferings.ts`, `CHARLOTTE_CATHOLIC` › `Theology`) already holds the
  same theology courses under the Curriculum Guide names. The draft reuses its descriptions **verbatim**,
  so the two areas agree and those texts may already carry translations in `course-offerings` (a different
  topic, so they still need translating in `faith-spiritual-life`).
- **Locales.** `PROSE_TRANSLATED` in `src/lib/i18n.ts`; today `es bn ht te fr fa it hi ar`.

## Decisions

From the user, 2026-11-29 (`/faith-life` Step 6; this is the approval record):

1. **Proceed.** The user chose "Proceed (Recommended)" on the GO.
2. **Beliefs card: "Omit the card."** The school publishes no statement of faith of its own. Its handbook
   prints the Nicene Creed among student prayers, which is not the school's own statement. The **mission
   moves to the lead**, and it is cited on the Sponsoring Church card (`ABOUT` in its `sources`), because
   no Beliefs card exists to carry it.
3. **Clubs: "Fix the 2 lines here (Recommended)."** The two sentences above are corrected in this plan,
   in all ten locales. **The 76-club recount is left for a separate Clubs refresh**: the 2026-27 list
   shows about 61 clubs with advisors.
4. **Colors: `{ brand: '#3a759e', gold: '#75b2dd' }`.** The brand blue is `src/data/brands.ts`. The
   second accent is the school's own light blue from its theme stylesheet. The user chose it over the
   Learning Support pair (`#d7102a`).

Made at planning:

5. **A diocese goes on Sponsoring Church**, under the shared title, as the `/faith-life` skill directs.
   `church.church` is `'Diocese of Charlotte'`. No chrome key and no title variant.
6. **No-statement rule written down.** A school that publishes no statement of faith of its own may omit
   What the School Believes, and a creed printed among student prayers is not the school's statement. It
   goes into the faith README, the schema generator's faith block, the skill's Step 6 and `SKILLS.md`, so
   the next Catholic school does not re-ask.
7. **The 76-club Clubs text, the `clubCatalog.ts` "Campus Ministry Club … Mr. Quintero" row, and the
   Clubs Service card's 2025-26 Handbook citations are left alone.** Changing the catalog row moves the
   76 count, which decision 3 defers.
8. **Data-only: no design step**, except the *Home* re-capture at the end of Phase 2. No new card, field,
   component, CSS, chrome key or extractor rule.

## Approvals needed

None outstanding. The user's four decisions above are the approval record. This plan adds no card, field,
tile type or chrome key, so the UX-design gate is not triggered.

## Source material

Both research files are written and uncommitted (paths in Context). `/implement` re-checks them (step 2),
ingests them (step 4) and commits them on the branch. Their sources are Charlotte Catholic's own menu
pages and the documents they link. The main ones:
- the Campus Ministry pages: staff, schedule, service hours, opportunities, clubs, mission trips, parent
  involvement;
- the 2026-27 Student Handbook (rev1), the 2026-2027 Curriculum Guide and the 2026-2027 School Profile;
- the Theology and Philosophy pages, the PTO pages and the calendar.

The URLs are in each file's `## Source URLs`.

## Out of scope

- The 76-club recount and every other Clubs refresh item (decision 3, 7).
- A Beliefs card in any form, including printing the Nicene Creed (decision 2).
- Any change to the four shipped faith schools.
- Compare (the area is in `COMPARE_DEFERRED_TOPICS`) and the `/add-school` floor (`FLOOR_EXCLUDED_AREAS`).
- Deploying. **Never run `npm run deploy`** unless the user asks at that moment.

## Steps

### Phase 1 — English

1. **Branch.** Run `git status --short` first. The tree is shared and has unrelated user edits; leave them
   alone. Then `git checkout main && git pull && git checkout -b feat/cchsfaithlife`. Stage explicit
   paths only. Never `git add -A`, and never `git stash`.
2. **Re-check the research files.** Read both in full. Confirm:
   - no student name, including first names, initials and slugs;
   - no personal staff detail;
   - every internal note under a `## Method` heading;
   - no hand-off lines.

   Grep both for `marriage|sexual|gender|homosexual|chastity`. The one allowed hit is the 051 course line
   in File 1 §2, which lists vocations by name. Never print a match back in a reply, commit or PR.
3. **Re-verify, if building later than 2026-11-29.**
   - Fetch fresh copies (`curl -sL` with a desktop user agent, about one request every 2 seconds).
   - Re-check every curly-quoted span in the draft, the weekly Mass, Adoration and Confession schedule
     (`/departments/campus-ministry/campus-ministry-schedule`), the theology credits (School Profile,
     Curriculum Guide), the 16 staff emails (`mailto:` links on the Campus Ministry staff, Theology faculty
     and Philosophy pages) and the 9-club faith list (`/departments/campus-ministry/clubs`).
   - The 2026-11-29 run's quote list is reproduced by the draft's quotes; check each against the stripped
     page text with whitespace removed.
   - If a value moved, the live page wins: build from it and record the change under File 1's `## Method`.

   On the same day, skip this step.
4. **Ingest.** Run `python .claude/skills/ingest-source-material/build_docs.py faith-spiritual-life`, then
   `python scripts/build_site_content.py`.
   - Read the new note under `.claude/docs/faith-spiritual-life/` and the new
     `src/content/faith-spiritual-life/` chunk for student names and for any E-rule text. Run step 2's
     grep over both.
   - If `src/data/schools.json` shows a large reorder, restore the HEAD order and keep only the new entry
     (memory `two-topic-ingest-reorders-manifest`).
5. **Write `src/data/faithLife/charlotte-catholic.ts`** from the draft, exporting
   `charlotteCatholic: FaithLifeProgram`.
   - Copy it **field for field**: header comment (drop the first two "DRAFT" lines and put the plan name
     in the title line), the `src` helper, the source constants, `colors`, `lead`, the four `stats` and
     the ten cards with their `sources` and `verify` exactly as written.
   - Keep every curly quote and apostrophe as written, and the school's straight apostrophe in
     `Roamin' Catholic`.
   - Figures stay US-style. No `beliefs` key.
   - `tsc -b` fails on an unused constant (TS6133, a Carmel trap): delete any source constant no card cites.
6. **Register it** in `src/data/faithLife.ts`:
   - `import { charlotteCatholic } from './faithLife/charlotte-catholic.ts'`, in alphabetical order.
   - Add `'charlotte-catholic': charlotteCatholic` to `PROGRAMS`, also alphabetical.
   - Rewrite the "researched" comment above `PROGRAMS` to name all five schools.
7. **Clubs fixes** in `src/data/clubsPrograms/charlotte-catholic.ts` (decision 3):
   - `affinity.umbrella.detail`: delete its last two sentences ("The Campus Ministry Club itself runs
     monthly formation, fellowship and faith events. The club has altar server, sacristan and peer
     ministry roles.") and append: `Campus Ministry’s team includes “student Peer Ministers who help coordinate opportunities for the school community to practice and explore their faith.”`
     Leave "23 of the 76 clubs" as it is.
   - `service.programs[1].detail`: replace the whole value with
     `At least five of each year’s hours must be parish service. That shapes where students serve, not just how much.`
     Leave its `source` as it is (decision 7).
   - Run `node scripts/check_plain_language.mjs --file src/data/clubsPrograms/charlotte-catholic.ts`.
8. **Write the no-statement rule down** (decision 6):
   - `src/data/faithLife/README.md`:
     - name Charlotte Catholic High School as the fifth school (2026-11-29, plan `cchsfaithlife`);
     - add one Rules bullet: "**A school that publishes no statement of faith of its own may omit What
       the School Believes.** A creed printed among student prayers is not the school's statement (Charlotte
       Catholic, user decision 2026-11-29). The mission then goes in the lead, cited on another card."
   - `scripts/gen_data_schema.mjs`, the faith rules block (~838–860): one line with the same rule.
   - `.claude/skills/faith-life/SKILL.md`, Step 6: add a bullet, "**No statement of faith.** Some schools
     (Charlotte Catholic) publish none of their own. Offer: omit What the School Believes and move the
     mission to the lead (the user's choice, 2026-11-29). A creed printed as a prayer is not the school's
     statement."
   - `.claude/SKILLS.md`, the `faith-life` section: one line naming the same rule and its date. This is
     required because the skill changed (CLAUDE.md, the living index).
9. **Regenerate.**
   - `npm run schema`. `DATA-SCHEMA.md` gains Charlotte Catholic under the area and the new rule line,
     with no new type.
   - `npm run check:cardlink`. The card titles are shared, so no alias is needed. If it asks for a
     snapshot update, run `npm run check:cardlink -- --update` and confirm the diff adds only Charlotte
     Catholic rows.
10. **Docs.** In `.claude/docs/design-sync.md`, "### Faith & Spiritual Life":
    - name the five schools (Charlotte Catholic added 2026-11-29, plan `cchsfaithlife`, the first without
      a Beliefs card);
    - raise "Held by" by one for every card except `what-the-school-believes` (stays 4). That makes
      `retreats` 3 → 4 and `sponsoring-church` 1 → 2.
11. **Verify Phase 1** (below).
12. **Commit and push.**
    - Commit with explicit paths:
      - the two research files and the ingest outputs (`src/data/schools.json` only if changed, the new
        note, `.claude/docs/INDEX.md` if changed, the new chunk);
      - `src/data/faithLife/charlotte-catholic.ts`, `src/data/faithLife.ts` and the Clubs file;
      - the README, `gen_data_schema.mjs`, `SKILL.md` and `SKILLS.md`;
      - `DATA-SCHEMA.md`, `scripts/card_link_names.json` (if updated) and `design-sync.md`;
      - this plan, `cchsfaithlife-data/` and `INDEX.md`.
    - The commit message names no student and describes no E-rule text.
    - Push, then confirm it landed: `git rev-parse HEAD` against
      `git ls-remote origin feat/cchsfaithlife`.
    - `/implement` runs its adversarial review here.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English section.** In
the hand-back, list the Open questions below. Nothing below runs until the user confirms the English.

### Phase 2 — Every other locale

Scope:
- the `faith-spiritual-life` prose overlay in every `PROSE_TRANSLATED` locale;
- seven re-worded `student-clubs` units, two `college-support` units and one `metric-values`
  unit (the two planned Clubs units, plus eight from the English review's service-deadline
  fix and its re-review, 2026-11-29; see Implementation notes).

No chrome key changes. For the mechanism, see `.claude/docs/prose-translation-architecture.md` and
`src/data/overlays/NOTES.md`.

1. **Splice faith, never re-extract.** For each locale, run
   `node scripts/i18n_splice_work.mjs --lang <code> --topic faith-spiritual-life --dry-run`.
   - Expect **0 dropped**, every other school's unit kept, and the Charlotte Catholic units added.
   - Units whose text an existing unit already has are kept with their translation and gain a Charlotte
     Catholic `at`.
   - Any dropped unit means a misconfigured extract: stop and investigate.
   - Then run it without `--dry-run`.
2. **Translate every added unit** in `src/data/overlays/work/faith-spiritual-life.<lang>.json`. Fill only
   empty `t`.
   - For the theology course descriptions, start from that locale's existing rendering of the same English
     in `src/data/overlays/work/course-offerings.<lang>.json` (matched by English text, never by index),
     so the two areas agree.
   - Every quoted school sentence is translated, as the other schools' were.
   - **Keep as published:**
     - names: Diocese of Charlotte, Mecklenburg Area Catholic Schools (MACS), Parish Subsidy Program,
       Catholic Schools Office (CSO), Diocese of Charlotte Foundation, Catholic Charities, Camp
       Thunderbird, Hogar Immanuel, Mustard Seed Communities, Puerto Plata, Glenmary Missions, GiGi’s
       Playhouse Charlotte, Humane Society of Charlotte, Missionaries of Charity, CMG Connect, Safe
       Environment training (translate "training" if the locale did for other schools), Canvas;
     - club names: Rosary Club, Daughters of Mary, Sons of St. Joseph, Apologetics Club, Beacon of Truth,
       Voices for Life, Fellowship of Christian Athletes, Roamin' Catholic, The Soul Servants of Uplifting
       Lives, Peer Ministers;
     - St. Augustine Scholars Program (SASP), Catholic School Family Covenant Agreement;
     - every course title (`Faith and Revelation: Knowing God through Sacred Scripture` …, `SASP Theology 9: Sacred Scripture`);
     - staff names, titles and emails, and `Rev.` / `Fr. Chinonso`;
     - Bible references (`Colossians 3:14`).
   - Translate the liturgical terms with each locale's standard Catholic vocabulary (Mass, Eucharistic
     Adoration, Confession, Holy Days of Obligation, Solemnity of the Immaculate Conception, Ash Wednesday,
     Baccalaureate Mass, Nicene Creed, Magisterium). Reuse each locale's existing words for chapel, retreat,
     NOT STATED and the Families group names.
   - Copy figures char-for-char (`5`, `4.0`, `0.5`, `70`, `10`, `20`, `18`, `40`, `2026–27`, the times).
     No regrouping and no conversion. Dates follow NOTES.md's "Dates and session labels".
   - Use **one translator per locale, each writing only its own file** (memory
     `parallel-locale-agents-collide`), or a stamp→translation map applied centrally by stamp. Give each the
     Student-name rule and the E-for-everyone rule.
3. **Clubs, College Support and Compare units.** For each locale:
   - Splice `--topic student-clubs`. Expect exactly **7 dropped and 7 added** (measured with
     `--dry-run` on `es`, 2026-11-29): `charlotte-catholic:affinity.umbrella.detail`,
     `service.programs[1].detail`, `service.subhead`, `service.programs[4].valueLabel`,
     `service.programs[4].detail`, `service.footnote`, and the Club Catalog's Service division
     (`charlotte-catholic:catalog.divisions[1].text`, from `src/data/clubCatalog.ts`).
   - Splice `--topic college-support`. Expect exactly **2 dropped and 2 added**: the grade-9 and
     grade-12 timeline lines that now give March 1 and the handbook's April 1.
   - Splice `--topic metric-values`. Expect exactly **1 dropped and 1 added**: Charlotte Catholic's
     service-row tip (`quals.charlotte-catholic.text`), now four short sentences.
   - Re-translate each from that locale's old rendering
     (`git show main:src/data/overlays/work/<topic>.<lang>.json`). Change only what the English
     changed. The two planned Clubs sentences become the Peer Ministers quote, and the "diocesan
     requirement" clause goes. The other eight now give both deadlines (March 1 on two school
     pages, April 1 in the 2026–27 handbook), and the Clubs deadline row also gives both places hours are
     logged (Canvas or a Google form). Dates follow NOTES.md's "Dates and session labels".
4. **Build the overlays.** For each locale, run
   `node scripts/i18n_build_overlay.mjs --topic faith-spiritual-life --lang <code>` and
   `node scripts/i18n_build_overlay.mjs --topic student-clubs --lang <code>`, and the same for
   `--topic college-support` and `--topic metric-values`. Then assert by stamp (as
   NOTES.md describes, since `check_work_integrity` cannot validate a new-school splice):
   - 0 lost;
   - 0 changed `t` on the other four faith schools;
   - only the expected units changed: 7 in Clubs, 2 in College Support, 1 in metric-values;
   - every new unit non-empty;
   - none byte-identical to its English except agreed keeps (names and course titles).
5. **RTL and range checks in a browser.** In `fa` and `ar`, at 1280 and 390, every card open, check:
   - **quotes that close before the period:**
     - “optional”.
     - “within the school day hours”.
     - “in the evening”.
     - “Rooted in the teachings of the Church”.
     - “the difficult topics of Catholicism”.
     - “through the lens of our Catholic faith”.
     - “with approval from the CSO”,
     - “not all our students are Catholic”.
     - “an immersive, accessible and authentically Catholic environment”.
   - **ranges and times:** `11:35 a.m.–12:35 p.m.`, `12:35–1:35 p.m.`, `8:00 a.m. to 2:30 p.m.`,
     `9–12`, `11–12`, `10th–12th`, `2026–27`, `2025–26`.

   Reword any that reverses, and record it in NOTES.md.
6. **Re-capture the Claude Design *Home* file** (it shows each school's research-area count).
   - Check the MCP with `mcp__claude-design__list_projects`. If it is not connected, stop and ask the user
     to reconnect it (`/design-login`).
   - Run `npm run build && npx vite preview`.
   - Run the `# Home` command in `design-sync.md` with `--sha <build commit>`.
   - Write the capture with `write_files`, passing the current etag as `if_match`.
   - Run `npm run design:verify`.
   - Update `As Built - Index.md` (Home's new commit and a refresh note).
   - The three *Faith & Spiritual Life Section* files are not re-captured: the section's design is
     unchanged.
7. **Ship.**
   - Open the PR with `--body-file`. The PR names no student and describes no E-rule text.
   - Merge with `gh pr merge --squash --delete-branch`, check out `main` and pull.
   - Flip the INDEX row to `Implemented` with the PR link, and add `## Implementation notes` to this plan.
   - Say "merged — ready to deploy whenever you want it" and stop. **Do not deploy.**

## Files touched

| File | Change |
|---|---|
| `source-material/faith-spiritual-life/charlotte-catholic/*.md` (2) | written at planning; committed in step 12 |
| `src/data/schools.json`, `.claude/docs/faith-spiritual-life/**`, `.claude/docs/INDEX.md`, `src/content/faith-spiritual-life/**` | regenerated by the ingest |
| `src/data/faithLife/charlotte-catholic.ts` | new, from the draft |
| `src/data/faithLife.ts` | edit: import, `PROGRAMS` entry, comment |
| `src/data/clubsPrograms/charlotte-catholic.ts` | edit: two sentences (step 7) |
| `src/data/faithLife/README.md` | edit: fifth school, no-statement rule |
| `scripts/gen_data_schema.mjs` | edit: one rule line in the faith block |
| `.claude/skills/faith-life/SKILL.md`, `.claude/SKILLS.md` | edit: no-statement rule |
| `.claude/docs/DATA-SCHEMA.md`, `scripts/card_link_names.json` (if asked) | regenerated |
| `.claude/docs/design-sync.md` | edit: school names, Held-by counts; Home note (Phase 2) |
| `src/data/overlays/work/faith-spiritual-life.<lang>.json`, `src/data/overlays/faith-spiritual-life.<lang>.json` (9 + 9) | Phase 2: spliced, translated, rebuilt |
| `src/data/overlays/work/student-clubs.<lang>.json`, `src/data/overlays/student-clubs.<lang>.json` (9 + 9) | Phase 2: 7 units re-translated, rebuilt |
| `src/data/overlays/work/college-support.<lang>.json` + overlay, `metric-values.<lang>.json` + overlay (9 + 9 each) | Phase 2: 2 and 1 units re-translated, rebuilt (English-review addition) |
| `src/data/overlays/NOTES.md` | Phase 2: rollout note, plus any RTL rewording |
| Claude Design: `Home.dc.html`, `As Built - Index.md` | re-captured in Phase 2 |
| `.claude/plans/INDEX.md`, this plan, `cchsfaithlife-data/` | status and notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` is clean. Trust `tsc -b`, not `tsc --noEmit`.
- [ ] `npm run i18n:report -- --residual` reports **0 unclassified** fields.
- [ ] `npm run build` runs through `vite build` and the prerender. **`check:live` is expected red** in
      Phase 1 on the 2 re-worded Clubs units per locale. Every other chained check is green, including
      `check:schema`, `check:cardlink`, `check:seo`, `check:flags`, `check:spelling`, `check:consistency`,
      `check:runtime`, `check:moneytext` and `check:dates`.
- [ ] `node scripts/check_plain_language.mjs --file src/data/faithLife/charlotte-catholic.ts` and the same
      on `src/data/clubsPrograms/charlotte-catholic.ts` report clean.
- [ ] `npm run coverage:floor`: the floor is unchanged (the area is excluded).
- [ ] **Name check** on the new data file, both research files, the new note and the new chunk: no student
      name and no personal staff detail. Don't rely on word boundaries alone, and never print a found name
      back. Step 2's E-rule grep finds only the allowed research line.
- [ ] **Real Chrome** (Playwright, `channel: 'chrome'`, headless, never `networkidle`) on
      `/school/charlotte-catholic/`, every card open, at 1280 light, 1280 dark and 390:
      - [ ] Ten cards in registry order: Chapel & Worship, Bible & Faith Classes, Retreats, Small Groups &
            Discipleship, Sponsoring Church, What It Asks of Families, Service & Missions, Who Leads
            Spiritual Life, Faith Life for Parents, Ask the School. **No What the School Believes**, and no
            empty shell.
      - [ ] The lead carries the mission quote. Four tiles: `5`, `4.0`, `70`, `1`.
      - [ ] Classes: four groups (10 + 2 + 2 + 1 rows), chips like `9 · 0.5 CREDIT`, and no credit on the
            two SASP rows.
      - [ ] Sponsoring Church shows "Diocese of Charlotte." and six rows.
      - [ ] Families shows **9 PUBLISHED and 6 NOT STATED**, computed, in four groups, with the legend.
      - [ ] Sixteen people, all with mailto links. The chaplain's goes to `rcdoc.org`.
      - [ ] Fifteen questions (fourteen as planned, plus one added at review), and "Research current as of November 29, 2026".
      - [ ] `#3a759e` with `#75b2dd`: the gold rule under the heading and the card top line are visible
            on light, and the dark-mode ink (75% gold) reads clearly. If either fails, raise it with the
            user rather than picking another hex.
      - [ ] No kicker, no Compare button, page overflow 0.
- [ ] Charlotte Christian (10 cards), Hickory Grove (9), Covenant Day (10) and Carmel Christian (11) look
      unchanged.
- [ ] **Trinity Episcopal** (faith-based, no faith data) and Cannon show **no** Faith & Spiritual Life
      section, chip or side-rail entry.
- [ ] Charlotte Catholic's Student Clubs page shows the two corrected sentences.
- [ ] `#faith-and-spiritual-life/sponsoring-church` and `#faith-and-spiritual-life/what-the-school-believes`
      on the Charlotte Catholic page: the first scrolls to its card and opens it; the second, a card the
      school lacks, lands on the area's section.
- [ ] `npm run audit:mobile` for Charlotte Catholic at 320/360/390 finds no overflow and no clipped card.
      Log each audit to a file; never pipe it through `tail`.

### Phase 2 — Locales

- [ ] The faith splice reports 0 dropped in all nine locales. The splices report exactly 7/7 for
      Clubs, 2/2 for College Support and 1/1 for metric-values. The step-4 by-stamp assertions pass.
- [ ] `npm run build` is green, including `check:live` (now green), `check:runtime`, `check:dates` and
      `check:moneytext`.
- [ ] `check:fr`, `check:bidi`, `check:fa` and `check:hi` pass.
- [ ] `check_figures.py --topic faith-spiritual-life` and `npm run check:sepdrift -- --lang <code>` pass for
      all nine. `npm run check:digits` on the new units lists only deliberate rewordings.
      `npm run i18n:leaks -- --lang <code>` shows no new hit in the area beyond the agreed keeps.
- [ ] **Browser**, every card open: `es`, `fa` and `hi` at 1280, and `fa` and `ar` at 390. All prose is
      translated, the step-5 quote endings and ranges are not reversed in RTL, and overflow is 0. Run
      `npm run audit:daterender` and `npm run audit:moneyrender` on the changed cards (with
      `npm run build && npx vite preview`).
- [ ] The seven Clubs units, the two College Support timeline lines and the Compare service tip
      render translated in `es` and `fa`, with both deadlines.
- [ ] `design:verify` passes for the re-captured *Home*.

## Risks

| Risk | Mitigation |
|---|---|
| The school's pages change before the build | Step 3 re-verifies; the live page wins and the research file records it. |
| A student name leaks from a news post, award list or retreat page | The research files withhold them; the Phase 1 name check; the commits and PR name no student. |
| E-rule text slips into a file, chunk or PR | Step 2 and step 4 greps; the research marks both places and records nothing of them. |
| A splice re-extract blanks another school's translations | `--dry-run` first; 0 dropped is required. |
| `#75b2dd` reads too faint on light | Checked at 1280 light; raise it with the user rather than choosing a new hex. |
| Theology descriptions drift from Course Offerings | They are copied verbatim from `courseOfferings.ts`; Phase 2 starts from the same locale rendering. |
| Ingest reorders `schools.json` | Restore HEAD order (step 4). |
| A Clubs re-translation is lost in one locale | `check:live` fails on a stale stamp; step 4 asserts per locale. |

## Open questions

For the user at the English review. Each has a default.

- **David Cornwell and Thomas Costa** are on the Theology and Philosophy faculty pages, but the directory
  titles them "English" and "Math". **Default:** not listed on Who Leads.
- **ANSWERED 2026-11-29: use the school's words** (see Implementation notes). **Voices for Life paraphrase.** The card says "advocates for others", for the school's "advocate for the
  voiceless". **Default:** keep it; switch to the school's words if the user prefers.
- **The communication-policy row** quotes the second half of a 32-word sentence (the whole sentence is in
  `verify`). **Default:** keep the half-quote.
- **ANSWERED 2026-11-29: re-cited to current pages** (see Implementation notes). **The Clubs Service card** still cites the 2025-2026 Handbook for rules the 2026-27 Handbook restates
  (one with a different deadline). **Default:** leave it for the Clubs refresh (decision 7).

## Implementation notes

### Phase 1 deviations (2026-11-29)

- **Step 2, a name withheld in the research.** File 1's service-club list named one club for a
  person, and no school page says whether that person is an adult. Under the Student-name
  standard it is now `[name withheld]` in the research file. The same club is already in the
  shipped Clubs catalog (`src/data/clubCatalog.ts`); that row is outside this plan and is left
  for the user's call.
- **Step 4, date-only note rebuilds reverted.** The ingest also re-stamped the four shipped
  faith notes with a new "Rebuilt" date and changed nothing else; those four were restored to
  `main` so the diff holds only Charlotte Catholic.
- **Step 8, one more README sentence.** The "Eleven cards" paragraph said no school but
  Carmel holds Sponsoring Church, which this school makes false; it now names Charlotte
  Catholic too. The same sentence in `design-sync.md` ("which only Carmel holds") was fixed in
  step 10, and a second copy in its capture-command heading at review (pass 1, #4).
- **Step 3 skipped** by its own rule: built the same day as the re-verification (2026-11-29).
- **Step 11, `check:live`** is red only on the two re-worded Clubs stamps × 9 locales, as the
  plan expects. The build chain stops there, so the eight checks after it were run by hand:
  `check:chrome`, `check:runtime`, `check:moneytext`, `check:dates`, `check:spans`,
  `check:news`, `check:photos`, `check:cardlink`, all green.

### Adversarial review 2026-11-29

Commit reviewed: `0db804b4`. Fixes: `ef8795e0` (pass 1) and the plan-record commit after it
(pass 2).

**Pass 1:** 6 found, 6 confirmed, 0 rejected, 6 fixed, 0 declined.
- #1 (R1), must-fix: Morning prayer gave the handbook's 18 prayers as running "to the Nicene
  Creed"; the list ends with the Morning Offering. **Fixed**: "…from the Our Father to the
  Morning Offering, including the Nicene Creed."
- #2 (R2), should-fix: "every school day" and the `5` tile follow the weekly schedule, but the
  school calendar has school-week Wednesdays with no All-School Mass. **Fixed**: the schedule's
  facts stay; Ask the School gains a 15th question on weeks with no All-School Mass, and the
  `verify` note says so.
- #3 (R3), should-fix: the `/faith-life` skill's GO test 1 required a page that can fill What
  the School Believes, against the new no-statement rule. **Fixed**: "or the lead when that card
  is omitted (see Step 6, No statement of faith)".
- #4 (R4), minor: a second "only Carmel holds it" in the `design-sync.md` capture heading.
  **Fixed**: "first held by Carmel".
- #5 (R5), minor: a dev-only `verify` note said Course Offerings has 15 theology courses plus
  World Religions. **Fixed**: 14, no World Religions.
- #6 (R6), minor: a dev-only `verify` note said the concern ladder shortens steps 2 and 4.
  **Fixed**: 2, 4 and 5.

**Pass 2** (fix diff `0db804b4..ef8795e0`): 1 found, 1 confirmed, 0 rejected, 1 fixed, 0
declined. All six pass-1 fixes confirmed right.
- #1 (P2-R1), minor: this plan's checklist still said fourteen questions. **Fixed** (fixed, not
  re-reviewed): the checklist line above now says fifteen. The planning `BRIEF.md` and
  `charlotte-catholic.draft.ts` stay as planning snapshots; the data file now differs from the
  draft at the prayer line and the Ask the School list.

Open: none.

### English review changes (user, 2026-11-29)

The user answered two of the Open questions. The other three keep their defaults: Cornwell
and Costa not listed, the half-quoted communication-policy row kept, and the shipped Clubs
catalog row raised in Phase 1 left as it is.

- **Voices for Life: the school's words.** The card now says the club works "to advocate for
  the voiceless through prayer, service projects, and guest speakers." The paraphrase
  "advocates for others" is gone. This is a new-school unit, so it adds no Phase 2 work beyond
  the plan.
- **Clubs Service card re-cited (this reverses decision 7 for the citations only).** Its three
  rows citing the 2025-2026 Handbook (70 hours, the parish floor, the March 1 deadline) now
  cite New Family Resources. That page states every fact in them today: the 10/20 split, the
  adjusted total, at least 5 parish hours, March 1st, Canvas and "pictures may be included".
  The card's source list now gives New Family Resources and Student Service Hours. The unused
  `HANDBOOK` constant is removed. The pages still disagree with each other: Student Service
  Hours says "the google submission form", and the 2026-27 Handbook says "April 1st" and Canvas
  through Theology classes. That conflict is recorded in a code comment beside the row, not in a
  `verify` flag, because a flag would be extracted and add an unplanned unit to the Phase 2
  Clubs splice. Source labels are not extracted (`*.source.label` and `*.sources[].label` are
  skip fields), so the citations alone add no Clubs unit. *(Superseded: the deadline fix and its re-review below bring the Clubs splice to 7 dropped and 7 added.)* The re-read is
  recorded under File 1's `### Re-verification 2026-11-29 (plan cchsfaithlife, implement)`.
- Checks after these changes: `tsc -b` and plain language on both files are clean. The rebuild
  is red only on `check:live`'s same two Clubs stamps × 9 locales. The eight checks after it, plus
  `check:consistency`, `check:schema`, `check:seo` and `check:matrices`, pass. Both changes show
  in the rebuilt page dump.
- These two changes are **not** adversarially re-reviewed (the two-pass cap is spent). *(Superseded: the developer asked for a third pass, recorded below, which confirmed both.)*

### Service deadline: both dates shown (user, 2026-11-29)

The user asked for the school's pages' disagreement on the service-hour deadline and logging to
be fixed. Charlotte Catholic's pages can't be changed, so every place on its page that stated one
side as settled now gives both:
- **Clubs Service card:** the subhead, the deadline row and the footnote.
- **Club Catalog & Overview:** the Service (grades 9–12) division, split into three short
  sentences (added at the re-review, finding #1).
  - The row's label is now "deadline on two school pages", and its detail gives March 1 (New
    Family Resources, Student Service Hours), April 1 (the 2026-27 Handbook), and both places
    hours are logged (Canvas, or a Google form).
  - The figure stays `March 1`. `value` is a figure field, so "March 1 or April 1" there would
    render untranslated "or".
  - The card's sources add the 2026-27 Handbook.
- **College Support:** the grade-9 and grade-12 timeline lines. The counseling card's sources add
  New Family Resources and the 2026-27 Handbook.
- **Faith Service & Missions:** the muted line now gives both dates. Ask the School keeps its
  question.
- **Compare:** the service-row tip in `metricValues.ts`, rewritten into four short sentences so it
  passes plain language.

All four files pass plain language and `tsc -b` is clean. Phase 2 grows by eight units: five
more in Clubs (7/7 in all, with the catalog line from the re-review), two in College Support
and one in metric-values. These counts were
measured with `i18n_splice_work.mjs --dry-run` on `es`, and the Phase 2 steps above are updated to
match. Not adversarially re-reviewed at the time *(superseded: the developer-requested third pass
below reviewed it)*. The other disagreements
(parish hours, senior retreat, Confession hours, the Mass start time) stay as the faith area's rule
has them: the card prints the published fact and Ask the School carries the question.

### Re-review 2026-11-29 (developer-requested third pass)

The developer asked for a review of the changes made after pass 2, overriding the two-pass cap.
Scope: `git diff ef8795e0..50c7ad9c` (Voices for Life, the Clubs re-citation and the deadline
fix). 5 found, 5 confirmed, 0 rejected, 5 fixed, 0 declined. D1 (Voices for Life) and D2 (the
citations) were confirmed right.
- #1, must-fix: the Club Catalog's Service division still gave March 1 alone, above the Service
  card that gives both dates. **Fixed**: "Hours are due by March 1 (April 1 in the 2026–27
  handbook).", split into three sentences for plain language. Clubs splice 7/7.
- #2, should-fix: the faith Service card said "two school pages" without citing New Family
  Resources. **Fixed**: `NEW_FAMILY` added to its sources.
- #3, minor: a dev-only `verify` note said Clubs and College Support give March 1 alone.
  **Fixed**.
- #4, minor: the Clubs research record still gave March 1 from the 2025-26 Handbook.
  **Fixed**: a dated update with the three current pages, their URLs and verbatim lines.
- #5, minor: this plan said "still exactly 2 dropped and 2 added" and listed two answered Open
  questions as open. **Fixed**.

These fixes were reviewed by the fourth pass below. Open: none.

### Re-review 2026-11-29 (developer-requested fourth pass)

Scope: `git diff 50c7ad9c..4a01bbc4`, the third pass's fixes. All five confirmed right. 3 found,
3 confirmed, 0 rejected, 3 fixed, 0 declined.
- #1, minor: the Clubs research note was edited without re-running the ingest, so the generated
  note and `src/content` chunk still gave March 1 alone. **Fixed**: `build_docs.py student-clubs`
  and `build_site_content.py`. Only Charlotte Catholic's note and chunk are kept. The twelve
  date-only note rebuilds and a `schools.json` reorder (no document was added) were restored.
- #2, minor: two notes in this plan still said these changes were never re-reviewed. **Fixed**:
  marked superseded.
- #3, minor: the Club Catalog's source line cited neither the 2026-27 Handbook nor a page giving
  March 1. **Fixed**: it adds "New Family Resources; 2026-27 Student Handbook (PDF)". The line is
  not extracted, so the Phase 2 counts are unchanged.

These fixes are not re-reviewed (fixed, not re-reviewed). Open: none.

### Phase 2 (2026-11-29)

**English approved by the user, 2026-11-29** (the `/implement cchsfaithlife — Phase 2` request:
"The English page is approved"). Run in a fresh window from the plan alone.

- **Splices:** faith 719 kept, 205 added, 0 dropped; Clubs 1004/7/7; College Support 1781/2/2;
  metric-values 922/1/1, in all nine locales, exactly as planned (dry-run first).
- **Translation:** one translator per locale wrote a stamp→translation map in the scratchpad,
  applied centrally by stamp. Asserted by stamp against the pre-splice work files and built
  overlays: per locale 205 faith, 7 Clubs, 2 College Support and 1 metric-values units filled,
  0 other `t` changed, 0 empty, 0 lost. 20–24 faith units per locale are identical to English,
  all kept names and course titles, plus three French words spelled like the English.
- **Deviation 1, grades as digits:** in the Club Catalog Service line and the Compare tip, the
  bn, fa, it and ar translators wrote "9th" and "10th–12th" as digits where the old rendering
  spelled them as words. Kept: the figures now match the English.
- **Deviation 2, two labels off the Course Offerings rendering:** ht "Theology" is *Teyoloji*
  (the locale's majority spelling, and the card's prose) rather than Course Offerings'
  *Teoloji*; ar translates "Philosophy" and "Theology" on this card, where its Course Offerings
  keeps department names Latin. Both recorded in NOTES.md.
- **Checks:** `npm run build` green, including `check:live` (red in Phase 1 by design),
  `check:runtime`, `check:chrome`, `check:dates` and `check:moneytext`. `check:fr`,
  `check:bidi`, `check:fa`, `check:hi` pass; `check_figures.py` (four topics) and
  `check:sepdrift` pass for all nine; `check:digits` compared 1,935 new units and flagged 0;
  `i18n:leaks` area hits are the three fr keeps and the recorded es/it keeps.
- **Browser (real Chrome, headless, every card open):** es, fa, hi at 1280; fa, ar, es at 390.
  Ten cards in registry order, no English left from the 205 units, the ten re-worded units
  translated, overflow 0. In fa and ar, 21 ranges per page, 0 reversed by glyph position, and a
  2× close-up confirms `2026–27` and the `9–12` chip. The step-5 quote endings draw correctly.
  The Compare service tip renders translated in es and fa.
- **Audits (branch scope, all five faith pages plus Compare College Support):**
  `audit:daterender` clean in all nine locales (141 s); `audit:moneyrender` clean in es and fr
  (31 s). The scope left out Compare Student Clubs, so a direct probe checked Charlotte
  Catholic's page and that Compare view in all nine locales: 0 English-form `March 1` /
  `April 1` on either.
- **Claude Design (step 6):** `Home` re-captured at `2f90ba9a` (18,734 bytes; Charlotte
  Catholic 10 research areas, the site 580 source documents), written with `finalize_plan` +
  `write_files` and verified byte for byte with `design:verify`. `As Built - Index.md` gained
  Home's new commit and a refresh note, and its Carmel row's "only Carmel holds it" now reads
  "first held by Carmel" (the same fix Phase 1 made in `design-sync.md`); also verified byte
  for byte. `design-sync.md`'s Home command names `2f90ba9a` and gains a drift-closed note.
  No CSS or component changed, so `app-css/` was not re-written.
- **Phase 2 is not reviewed** (per `/implement`). The rollout note in NOTES.md lists the soft
  spots for a native reviewer.
