---
name: cmfaithlife
title: Add Carmel Christian School to Faith & Spiritual Life, with a new Sponsoring Church card
status: implemented
phases: 2
created: 2026-11-28
branch: feat/cmfaithlife
prs: [544]
---

# Add Carmel Christian School to Faith & Spiritual Life

## Goal

Carmel Christian School's page gains the Faith & Spiritual Life section, built from its own public pages
only. It is the fourth school, after Charlotte Christian, Hickory Grove Christian and Covenant Day. All ten
existing cards are filled. A new card, **Sponsoring Church**, joins the registry: Carmel is "a ministry of
Carmel Baptist Church", and the church sets its statement of faith, its board and a tuition discount. Three
facts that Carmel's other areas state differently are corrected in the same PR.

It worked when four things are true:
- Carmel's page shows eleven cards in registry order, in English, then in every prose locale.
- The other three faith schools look unchanged and show no empty Sponsoring Church card.
- A faith-based school with no data (Charlotte Catholic) still shows no section.
- The Claude Design project holds the new card's design, re-captured from what shipped.

## Context

- **Handoff.** `/faith-life` ran on 2026-11-28 and scored **GO** (bar 6 cards, from the thinnest school,
  Hickory Grove at 9; Carmel fills 10 of 10 plus the new one). Its full brief is
  [`cmfaithlife-data/BRIEF.md`](cmfaithlife-data/BRIEF.md). That brief is binding: read it in full before
  step 1. It holds the coverage table, the user's four decisions, the conflicts, the LEADs and the hard
  constraints.
- **Drafted data.** [`cmfaithlife-data/carmel-christian.draft.ts`](cmfaithlife-data/carmel-christian.draft.ts)
  is the complete module: colors, lead, four tiles, every card's wording, sources and dev-only `verify`
  notes. All 56 curly-quoted strings were matched against the school's own downloads (2026-11-28), and the
  plain-language analysis flags 0 of 227 units. Its `church` card is a **proposal** until the design step.
- **Research files** (written during planning, uncommitted):
  `source-material/faith-spiritual-life/carmel-christian/Carmel Christian - Faith and Spiritual Life - Official Site Research.md`
  and `… - Second Pass Gap Research.md`. File 1's `## Method` has `### Re-verification 2026-11-28 (/faith-life)`.
- **The area today.** Types, registry and overlay loader: `src/data/faithLife.ts`
  (`FAITH_LIFE_CARDS`, `WIDE_FAITH_CARDS`, `FaithLifeProgram`, `PROGRAMS`). Renderer:
  `src/components/FaithLife.tsx` (`FaithLifeCardBody` switch, one `*Body` per card, `ls-*` / `fl-*`
  classes). Mounting: `src/pages/SchoolDetail.tsx` ~1167. It filters
  `FAITH_LIFE_CARDS.filter((c) => flEntry[c.key] != null)`, so an optional `church` field shows only where
  a school has it. Card titles are chrome: `cards.faith-spiritual-life.<key>` in `src/locales/en.json`.
  Rules: `src/data/faithLife/README.md`.
- **Extractor.** Faith paths are classified in `PATH_OVERRIDES` in `scripts/i18n_fields.mjs` (~878–940).
  Measured 2026-11-28: `church.church` and `church.relationship` come back **unclassified** by default;
  `church.rows[].label` / `.detail` are prose. New overrides are needed.
- **Nearest precedent.** `.claude/plans/cdfaithlife.md` (Covenant Day, 2026-11-27): same Phase 1 and Phase 2
  mechanics. Its Implementation notes record three traps that apply here:
  - `check:live` is red in Phase 1 by design when a translated unit's English changes.
  - `scripts/build_site_content.py` regenerates the `src/content` chunks (`build_docs.py` does not).
  - `i18n_restamp.mjs` carries **spelling-only** changes, so a reworded unit is spliced and re-translated by
    hand.
- **Course Offerings tags are translated units, shared by text.** `Gr 6–7`, `Gr 9`, `Gr 10`, `Gr 11` and
  `Gr 12` already exist with translations in all nine `course-offerings` work files (checked 2026-11-28),
  so the tag fixes need a splice, not new translation.
- **Claude Design.** Project `5da24575-40bf-4787-8934-0fadfc56059f` was connected on 2026-11-28. It holds
  `Faith & Spiritual Life Section.dc.html` (captured from Hickory Grove) and
  `Faith & Spiritual Life Section - Covenant Day.dc.html`. Procedure: `.claude/docs/design-sync.md`.

## Decisions

From the user (2026-11-28, `/faith-life` Step 6; this is the approval record):

1. **GO, plus a new card.** The user chose "GO, plus a new card" over folding the church facts into existing
   cards. The card holds the Carmel Baptist Church relationship. The Biblical Unity statement goes on What
   the School Believes as `beliefs.tenets`, not on the new card.
2. **Mid-article gaps.** Answer: "go with your recommendation while sticking to the E-for-everyone rule".
   Articles 5 and 9 print the clean sentences on **both sides** of the left-out passage, joined by `…`.
   Article 10 and three of the five church position papers are not printed. Nothing describes what was left
   out, anywhere.
3. **Colors** `{ brand: '#13294b', gold: '#FACD01' }`. The gold is the school's own (`/shared/main.css`).
4. **All three second-place fixes** (Clubs prayer-ministry name; Course Offerings Christian Leadership
   grades; HS Bible courses by year).

Made at planning:

5. **Card key `church`, chrome title "Sponsoring Church", placed right after `beliefs`, and wide** (in
   `WIDE_FAITH_CARDS`). The statement of faith on Beliefs is the church's, so the two read together. Beliefs
   and Families on either side are wide, so a half-width card would sit alone. The title is neutral across
   denominations: a later school's sponsoring parish, diocese or church fits it. The design step may change
   the layout. A title change goes to the user at the English review.
6. **Proposed type**, final once designed. Write it as a plain multi-line `export type` (the schema
   generator cannot read intersections or one-line types):
   ```ts
   export type ChurchCard = {
     headline: string
     /** The church's name as the school prints it. */
     church: string
     /** The school's own sentence naming the relationship, quoted. */
     relationship: string
     rows: { label: string; detail: string }[]
     note?: FaithNote
     sources: Source[]
     verify?: string[]
   }
   ```
7. **A new Claude Design file, `Faith & Spiritual Life Section - Carmel Christian.dc.html`.** Carmel is the
   only school with the card, so the generic file (Hickory Grove) cannot show it. This follows Covenant Day's
   second file.
8. **The re-captures run at the start of Phase 2**, after the user approves the English. The design file
   then shows the approved wording, not a draft the review may change. The design-first step stays in
   Phase 1, before the build.
9. **Trustees go on the Sponsoring Church card only.** Families keeps a staff row, and its "For staff" group
   has no trustee row, so one fact is not stated twice (review-lessons 9–10).
10. **The $600 discount** goes on the Sponsoring Church card and the stat tile, not on Families.
11. **Course Offerings, Christian Leadership:** change only the tag, and add a one-line code comment citing
    the current Electives page (u587932) and the 2026-27 MS guide. The section's single `source` (u487132)
    stays, because the rest of that list comes from it.
12. **Covenant Day could fill the new card** (it is a ministry of Christ Covenant Church). That is a
    follow-up, not this plan.

## Approvals needed

- **The new card: approved by the user on 2026-11-28** (decision 1). It is designed in Claude Design before
  any build step (Phase 1, step 2). If the Claude Design MCP is not connected then, **stop and ask the user to
  reconnect it (`/design-login`)**. Never substitute an Artifact canvas, and never build the card undesigned.
  Data-only steps (1, 3–6) may go ahead meanwhile.
- **Deploy:** not part of this plan. Never run `npm run deploy` unless the user asks at that moment.

## Source material

- `source-material/faith-spiritual-life/carmel-christian/Carmel Christian - Faith and Spiritual Life - Official Site Research.md`
- `source-material/faith-spiritual-life/carmel-christian/Carmel Christian - Faith and Spiritual Life - Second Pass Gap Research.md`

Both are from the school's own pages (base `https://www.carmelchristian.org`), read 2026-11-28.
`/implement` ingests them in Phase 1, step 5, and commits them.

## Out of scope

- Adding the Sponsoring Church card to Covenant Day, Charlotte Christian or Hickory Grove.
- Editing `src/data/brands.ts` (its "navy & red" comment), or Carmel's other areas beyond the three fixes.
- Rewriting `source-material/student-clubs/carmel-christian/*` (it is a dated research record that names
  "Cornerstone"; the app text is corrected instead).
- Anything printed from a LEAD (brief, "LEADs"), the church's own site, or bfm.sbc.net.
- Compare: the area stays in `COMPARE_DEFERRED_TOPICS`, and out of `FLOOR_EXCLUDED_AREAS` changes.

## Steps

### Phase 1 — English

1. **Branch.** Run `git status --short`, then
   `git checkout main && git pull && git checkout -b feat/cmfaithlife`. Stage explicit paths only. Never
   `git add -A` and never `git stash`. The user's tree has unrelated modified `source-material` files: leave
   them alone.
2. **Design the new card first** (UX-design standard; decision 1).
   1. Check the MCP with `mcp__claude-design__list_projects`. If it fails, stop and ask the user to reconnect
      (`/design-login`).
   2. Read `Faith & Spiritual Life Section - Covenant Day.dc.html` from the project as the base.
   3. Write a new file, `Faith & Spiritual Life Section - Carmel Christian.dc.html`. It shows Carmel's
      section with the **Sponsoring Church** card open, right after What the School Believes. Use Carmel's
      colors (`--brand: #13294b`, `--ls-gold: #FACD01`) and the draft's `church` wording. Use the existing
      `ls-*` vocabulary:
      - a top note carrying the church name and the quoted relationship sentence (like `ls-note-top`);
      - two-column label/detail rows (like Families' `ls-row`, without the status-chip column);
      - the source row.
      Keep the file's light/dark Tweaks switch working, and check the card in both themes.
   4. Write with `write_files`, passing `if_match` etags. Check it with `render_preview` at desktop and
      phone widths. Keep the screenshots for the Phase 1 hand-back.
   5. If the design settles a different field set from decision 6, the design wins. Update the type and the
      draft to match, and note it under `## Implementation notes`.
3. **Re-check the research files.** Read both in full. Confirm there is:
   - no student name (never print one back; do not rely on word boundaries alone);
   - no personal staff detail;
   - every internal note under `## Method`.
   Then run
   `git grep -n -i -E "marriage|sexual|gender|homosexual" -- 'source-material/faith-spiritual-life/carmel-christian/**' '.claude/plans/cmfaithlife-data/**'`.
   The only allowed hits are logistics lines about small groups by "same gender and grade level". Never print
   a match back.
4. **Re-verify, if building after 2026-11-28.** Fetch fresh copies (`curl -sL` with a desktop browser user
   agent; a bare curl gets HTTP 503) and re-check against the draft:
   - the nine printed BF&M articles and two position papers on u503055, char-for-char;
   - the chapel days, times and rooms (the FMX calendar month JSON embedded on u502022);
   - the HS Bible grid and "Biblical Studies 4" / "27 Credits" (Graduation Requirements PDF);
   - the staff titles on `/apps/staff/`;
   - "Carmel Baptist Church Member $ 600/child" (Tuition PDF);
   - every curly-quoted span in the draft.
   If a value moved, the live page wins: build from it and record the change under File 1's `## Method`.
   On the same day, skip this step.
5. **Ingest.** Run `python .claude/skills/ingest-source-material/build_docs.py faith-spiritual-life`, then
   `python scripts/build_site_content.py`.
   - Read the generated Carmel note under `.claude/docs/faith-spiritual-life/` for student names and the
     excluded text.
   - Run the step-3 grep over `.claude/docs/faith-spiritual-life/` and `src/content/faith-spiritual-life/`.
     Only Charlotte Christian's SHOW KINDNESS line and Carmel's House grouping lines may match.
   - If `src/data/schools.json` shows a large reorder, restore HEAD order and keep only the new entry (memory
     `two-topic-ingest-reorders-manifest`).
6. **Write `src/data/faithLife/carmel-christian.ts`** from the draft, exporting
   `carmelChristian: FaithLifeProgram`. Copy it field for field: quotes with their curly marks and
   apostrophes, figures US-style, every `verify` note. Drop the `DRAFT` and `NEW CARD` header lines, and
   keep the provenance and kept-out comment. The PostToolUse plain-language hook runs on write; it passed at
   planning.
7. **Build the card.**
   - `src/data/faithLife.ts`:
     - add the `ChurchCard` type (decision 6, or as designed) and `church?: ChurchCard` on `FaithLifeProgram`,
       after `beliefs`;
     - insert `{ key: 'church', title: 'Sponsoring Church' }` after `beliefs` in `FAITH_LIFE_CARDS`, and
       `'church'` in its `satisfies` key union;
     - add `'church'` to `WIDE_FAITH_CARDS` (unless the design puts it two-up);
     - update the header comment ("ten cards" → eleven, naming the new card);
     - import `carmelChristian` and add `'carmel-christian': carmelChristian` to `PROGRAMS`;
     - update the comment above `PROGRAMS` to name the four schools.
   - `src/components/FaithLife.tsx`: add `ChurchBody` to match the design, and `case 'church':` in
     `FaithLifeCardBody`. **Run every row `detail` through `localizeMoneyText`** (it carries `$600`), as
     `FamiliesBody` does. Use `VerifyNotes` and `SourceRow` as the other bodies do.
   - CSS in `src/index.css`, in the Faith block:
     - rows as a grid with `minmax(0, 1fr)` tracks, and flex children with `min-width: 0`;
     - logical properties, for `fa` / `ar`;
     - no new color: derive from `--ls-ink` / `--ls-100` / `--ls-300`;
     - no class prefixed `ad-` (memory `never-use-ad-class-prefix`).
   - `src/locales/en.json`: add `"faith-spiritual-life.church": "Sponsoring Church"` under `cards`, beside
     the other ten. No other new chrome key unless the design needs a heading (then
     `faith.<name>`, and say so in the hand-back).
   - `scripts/i18n_fields.mjs`, faith block of `PATH_OVERRIDES`:
     - `['church.church', false]` (a proper noun) and `['church.relationship', true]`;
     - `['church.note.strong', true]` and `['church.note.muted', true]`, if the type keeps `note`;
     - an entry for any other field the design adds.
     Then `npm run i18n:report -- --residual` must report **0 unclassified**.
8. **Second-place fixes** (decision 4).
   - `src/data/clubsPrograms/carmel-christian.ts`: in `service.footnote` and in the `not-a-club` flag text,
     replace `Cornerstone Prayer Ministry` with `CCS Prayer Ministry`. Change nothing else in those strings.
   - `src/data/courseOfferings.ts`, `CARMEL_CHRISTIAN`:
     - MS `Christian Leadership`: change `tag: 'Gr 7–8'` → `tag: 'Gr 6–7'`. Add the comment
       `// 6th & 7th grades: Electives - Middle School (uREC_ID=587932) and the 2026-27 MS Electives guide; the
       older page cited above says 7th & 8th.`
     - HS Bible: change `Biblical Foundations` → `'Gr 9'`, `Apologetics` → `'Gr 10'`,
       `Introduction to Worldviews` → `'Gr 11'`, and `Understanding the Culture` → `'Gr 12'` (the 2026-27
       Graduation Requirements grid).
   - Run `npm run dependents` and `npm run check:consistency`. Fix any finding in the data.
9. **Docs and skill** (same PR; the skill changes materially, so `.claude/SKILLS.md` is updated too).
   - `src/data/faithLife/README.md`: Carmel as the fourth school (2026-11-28, plan `cmfaithlife`);
     "Ten cards" → "Eleven cards", with `church` after `beliefs`; a rule that `church` holds only what the
     school's own pages say about its sponsoring church (never the church's site); and the mid-article rule.
     When the left-out passage sits inside an article, print the clean sentences on both sides joined by `…`.
     Say nothing about what was left out (user, 2026-11-28).
   - `.claude/skills/faith-life/SKILL.md`:
     - the frontmatter description and body counts ("ten" → eleven);
     - a **Sponsoring Church** row in Step 5's table ("named facts about the church tie: board, governance,
       discount, shared campus: n");
     - Step 6's "material that fits no card" bullet: a sponsoring church now has its own card;
     - the mid-article ellipsis rule under the E-for-everyone hard constraint.
   - `.claude/skills/faith-life/research-brief.md`, Part A Findings §5: add "the sponsoring church's tie to
     the school (board, appointments, discounts, shared buildings), from the school's pages only".
   - `.claude/skills/faith-life/review-lessons.md`: add item 20, a mid-article gap is printed on both sides
     with `…`, and the research file records the clean sentences after its marker.
   - `.claude/SKILLS.md`, the `faith-life` section: eleven cards, and the new card's rule.
   - `CLAUDE.md`, the Faith & Spiritual Life paragraph:
     - "ten-card" → eleven-card, with "the church that sponsors it" after "what the school believes" in the
       card list;
     - the `/faith-life` paragraph's "scores the ten cards" → eleven, and its "material that fits none of them"
       sentence.
   - `scripts/gen_data_schema.mjs`, the faith rules block (~838): one line on the Sponsoring Church card and
     one on the mid-article ellipsis.
   - `.claude/docs/design-sync.md`, "### Faith & Spiritual Life":
     - name the four schools and the new Carmel file;
     - every "Held by" +1;
     - a `sponsoring-church` row (held by 1, captured from Carmel Christian, deep link
       `https://charlotteschoolinsights.com/school/carmel-christian/#faith-and-spiritual-life/sponsoring-church`);
     - under **Capture commands**, a new entry:
       `npm run design:capture -- '--page' '/school/carmel-christian/' '--name' 'Faith & Spiritual Life Section - Carmel Christian' '--out' <out> '--refs' 'Carmel Christian (Sponsoring Church, statement of faith with a mid-article gap)' '--sha' '<build commit>' '--area' 'faith-spiritual-life'`.
10. **Regenerate.** Run `npm run schema`: `DATA-SCHEMA.md` gains Carmel under the area, the `ChurchCard`
    type and the `church` card. Then `npm run check:cardlink -- --update` (a new card, no alias). Confirm the
    snapshot diff adds only the new card and Carmel's rows.
11. **Verify Phase 1** (below).
12. **Commit and push.** Commit with explicit paths:
    - the two research files and the ingest outputs (`src/data/schools.json` only if changed,
      `.claude/docs/faith-spiritual-life/**`, `.claude/docs/INDEX.md`, `src/content/faith-spiritual-life/**`);
    - the new data file, `faithLife.ts`, `FaithLife.tsx`, `src/index.css`, `en.json` and `i18n_fields.mjs`;
    - the Clubs file and `courseOfferings.ts`;
    - the README, the three skill files, `SKILLS.md`, `CLAUDE.md` and `gen_data_schema.mjs`;
    - `DATA-SCHEMA.md`, `scripts/card_link_names.json` and `design-sync.md`;
    - this plan, `cmfaithlife-data/` and `INDEX.md`.
    The commit message names no student and does not describe the excluded text. Push, then confirm
    `git rev-parse HEAD` equals `git ls-remote origin feat/cmfaithlife`. Set the INDEX row to
    `English shipped`. `/implement` runs its adversarial review here.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English section.** In the
hand-back:
- include the Claude Design screenshots of the new card (step 2.4) and a real-Chrome screenshot of the built
  card;
- list the Open questions below;
- name the three second-place edits, and say that their translations follow in Phase 2.

Nothing below runs until the user confirms the English.

### Phase 2 — Every other locale

Scope:
- the `faith-spiritual-life` prose overlay in every `PROSE_TRANSLATED` locale (read the list from
  `src/lib/i18n.ts`; today `es bn ht te fr fa it hi ar`);
- the two re-worded `student-clubs` units;
- the one re-worded `financial-aid-report` unit (Carmel's "A related entity" box, stamp `e4944c58` in
  `check:live`; added at the Phase 1 review, see Implementation notes);
- the `course-offerings` tag paths;
- the new chrome keys `cards.faith-spiritual-life.church` and `faith.churchName` (`"{{church}}."`, the
  church-name opener on the Sponsoring Church card; added in Phase 1, see Implementation notes) in the nine
  other `src/locales/*.json` catalogs (`TRANSLATED`).

Mechanism: `.claude/docs/prose-translation-architecture.md` and `src/data/overlays/NOTES.md`.

1. **Re-capture the Claude Design files** (decision 8), from the approved English build.
   - Run `npm run build && npx vite preview`.
   - Run the step-9 capture command for *Faith & Spiritual Life Section - Carmel Christian*, then the `# Home`
     command in `design-sync.md` (Carmel's research-area count goes up by one). Use `--sha <build commit>`
     for both.
   - Write each with `write_files` (with `if_match`), then `npm run design:verify` for each.
   - Update `As Built - Index.md` (the new file and the refresh note).
2. **Splice faith, never re-extract.** For each locale, run
   `node scripts/i18n_splice_work.mjs --lang <code> --topic faith-spiritual-life --dry-run`.
   Expect **0 dropped**, every other school's unit kept, and Carmel's units added. Units whose text an
   existing unit already has are kept with their translation and gain a Carmel `at`. Any dropped unit means a
   misconfigured extract: stop and investigate. Then run it without `--dry-run`.
3. **Translate every added unit** in `src/data/overlays/work/faith-spiritual-life.<lang>.json`. Fill only
   empty `t`.
   - The belief articles and both position papers are translated **whole**, one unit each, with the `…`
     kept where it stands.
   - **Keep as published:**
     - names: Carmel Baptist Church, Baptist Faith and Message, Carmel Educational Foundation (CEF), Windy
       Gap, Young Life, SC Auditorium, Worship Center, Carmel Room, Prayer Room, S202, See You at the Pole,
       Imago Dei Week, Connexion Week, House, Crew, Christian Leadership Crew, the acronym ABLE (translate
       its four phrases), Ignite Praise Band, Ignite Band, Ignite the Sound, Impact Week, The Timothy Project,
       Operation Christmas Child, Sudan Interior Missions (SIM), CCS Prayer Ministry, Dads for Carmel, HS
       Mom’s Prayer, ES Parent Book Study, Parent University, Pack N’ Pray, “A Carmel Christmas”;
     - course names: Biblical Foundations, Apologetics, Introduction to Worldviews, Understanding the
       Culture, Understanding the Times, Honors Christian Thought, World Missions: History, Culture, and
       Future Impact, Christian Leadership, Young Men and Young Ladies Bible Study;
     - staff names;
     - Bible references (`Eph. 1:12`, `Gen. 1:27` …).
   - Reuse each locale's existing renderings for shared words (chapel, discipleship, NOT STATED, the Families
     group names).
   - Copy figures char-for-char (`4`, `27`, `20`, `$600`, `2026–27`, times). No regrouping, no conversion.
     Dates follow NOTES.md's "Dates and session labels".
   - Use **one translator per locale, each writing only its own file** (memory
     `parallel-locale-agents-collide`), or a stamp→translation map applied centrally by stamp. Give each the
     Student-name rule and the E-for-everyone rule.
4. **Clubs units.** For each locale:
   - Splice `--topic student-clubs`; expect exactly **2 dropped and 2 added**, the `service.footnote` and the
     `not-a-club` flag.
   - Re-translate each from that locale's old rendering (`git show main:src/data/overlays/work/student-clubs.<lang>.json`),
     changing only the group's name to `CCS Prayer Ministry`.
4b. **Financial Aid.** For each locale:
   - Splice `--topic financial-aid-report`; expect exactly **1 dropped and 1 added**, Carmel's
     `boxes[1].body` ("A related nonprofit, the **Carmel Educational Foundation** …").
   - Re-translate it from that locale's old rendering (`git show main:src/data/overlays/work/financial-aid-report.<lang>.json`),
     changing only the last two sentences to match the new English: "The school's Give page says gifts to
     the school go through the Foundation. But the return gives no school-level aid figure, and this report
     does not present one." (The box's `source` line also gained the Give page; `source` is not extracted.) Every figure stays char-for-char; `**` bold marks stay where English has them.
5. **Course Offerings.** For each locale:
   - Splice `--topic course-offerings`; expect **0 added and 0 dropped**. Carmel's tag paths join the existing
     `Gr 6–7` / `Gr 9` … `Gr 12` units, and `Gr 7–8` / `Gr 9–12` stay for other schools.
   - Anything else means stop and investigate.
6. **Chrome.** Translate `cards.faith-spiritual-life.church` in the nine catalogs. Keep it short (a card
   title), and reuse each locale's word for "church" if one is already used. Also add `faith.churchName`
   to each: keep `{{church}}` untouched (the name is never translated) and give it the locale's sentence-end
   mark (`।` in `hi`, `.` elsewhere unless the locale's catalog already uses another after a bold opener,
   as `faith.mission` does). `check:chrome` does NOT report a key missing from a catalog, so confirm both
   keys by grepping all ten files.
7. **Build overlays** for each locale:
   `node scripts/i18n_build_overlay.mjs --topic <topic> --lang <code>` for `faith-spiritual-life`,
   `student-clubs`, `financial-aid-report` and `course-offerings`. `check_work_integrity` cannot validate a new-school splice, so
   assert by stamp:
   - 0 changed `t` on the other three faith schools;
   - every new unit is non-empty;
   - none is byte-identical to its English except agreed keeps.
8. **Checks and browser passes** (below). In `fa` and `ar`, in a browser:
   - **Quotes that close before the period:** “follow-up small group discussion”. · “the gospel of God’s
     grace”. · “have opportunities to lead worship during school chapels”. · “the basics of worship music”. ·
     “in the mountains of North Carolina” · “…to begin their Chapel Day”. · “with prayer teams to pray for
     each other and the school”. · “above & beyond the scope of their core Bible class”. · “typically fulfill
     the annual requirement”. · “Resources for parents to grow spiritually and to enhance parenting skills”.
     · “A Carmel Christmas”. · “subject to change based on school/church events”. · “park and walk through
     the Main Church Entrance”.
   - **Ranges:** `K–5`, `6–7`, `6–8`, `6–12`, `9–12`, `K–12`, `K–1st`, `2nd–3rd`, `4th–5th`, `6th–12th`,
     `10th–12th`, `2026–27`, `K-12` (inside the board quote), `9:00–9:45 a.m.`, `10:45–11:30 a.m.`,
     `7:00–7:45 a.m.`, `7:15–8:15 a.m.`, `8:30–8:50 a.m.`, `3:30–4:30 p.m.`. Reword any that reverses, and
     record it in NOTES.md.
   - **The two `…` gaps** in articles 5 and 9 sit where English has them.
9. **Ship.**
   - Add a rollout note to `src/data/overlays/NOTES.md`.
   - Open the PR with `--body-file`; it names no student and does not describe the excluded text.
   - Merge with `gh pr merge --squash --delete-branch`, then check out `main` and pull.
   - Flip the INDEX row to `Implemented` with the PR link, and add `## Implementation notes` here.
   - Say "merged — ready to deploy whenever you want it" and stop. **Do not deploy.**

## Files touched

| File | Change |
|---|---|
| `source-material/faith-spiritual-life/carmel-christian/*.md` (2) | written at planning; committed in step 12 |
| `.claude/docs/faith-spiritual-life/**`, `.claude/docs/INDEX.md`, `src/content/faith-spiritual-life/**`, `src/data/schools.json` | regenerated by the ingest |
| `src/data/faithLife/carmel-christian.ts` | new |
| `src/data/faithLife.ts` | `ChurchCard` type, `church?` field, registry entry, wide set, `PROGRAMS`, comments |
| `src/components/FaithLife.tsx` | `ChurchBody`, `case 'church'` |
| `src/index.css` | the new card's rules |
| `src/locales/en.json` | `cards.faith-spiritual-life.church` |
| `src/locales/*.json` (9 others) | Phase 2: that key translated |
| `scripts/i18n_fields.mjs` | `PATH_OVERRIDES` for the new fields |
| `src/data/clubsPrograms/carmel-christian.ts` | "CCS Prayer Ministry" in two strings |
| `src/data/courseOfferings.ts` | five Carmel tags, one comment |
| `src/data/faithLife/README.md`, `.claude/skills/faith-life/{SKILL,research-brief,review-lessons}.md`, `.claude/SKILLS.md`, `CLAUDE.md`, `scripts/gen_data_schema.mjs` | eleventh card, mid-article rule, fourth school |
| `.claude/docs/DATA-SCHEMA.md`, `scripts/card_link_names.json` | regenerated |
| `.claude/docs/design-sync.md` | Faith section, capture command |
| `src/data/overlays/work/{faith-spiritual-life,student-clubs,course-offerings}.<lang>.json` and their built overlays (9 locales each) | Phase 2 |
| `src/data/overlays/NOTES.md` | Phase 2 rollout note |
| Claude Design: `Faith & Spiritual Life Section - Carmel Christian.dc.html` (new), `Home.dc.html`, `As Built - Index.md` | designed in step 2, re-captured in Phase 2 step 1 |
| `.claude/plans/cmfaithlife.md`, `cmfaithlife-data/`, `INDEX.md` | plan, status, notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` is clean (trust `tsc -b`, not `tsc --noEmit`).
- [ ] `npm run i18n:report -- --residual` reports **0 unclassified**.
- [ ] `npm run build` runs through `vite build` and the prerender. **`check:live` is expected red** in
      Phase 1, on the 2 re-worded Clubs units per locale (and any Carmel course-tag path it reports). Every
      such stamp is listed in the hand-back and cleared by Phase 2. Run each chained check after it on its
      own, and each must pass: `check:chrome` (exit 0; it audits skipped fields only and does not list new
      en-only keys, so the two new keys are confirmed by grep in Phase 2),
      `check:runtime`, `check:moneytext`, `check:dates`, `check:cardlink`, `check:schema`, `check:seo`,
      `check:flags`, `check:spelling` and `check:consistency`.
- [ ] `node scripts/check_plain_language.mjs --file src/data/faithLife/carmel-christian.ts` is clean. Run it
      on `src/data/clubsPrograms/carmel-christian.ts` too.
- [ ] `npm run coverage:floor`: the floor is unchanged.
- [ ] **Name and topic check** on the new data file, both research files, the generated note and the chunks.
      No student name and no personal staff detail. The step-3 grep matches only the allowed lines.
- [ ] **Real Chrome** (Playwright `channel: 'chrome'`, headless, never `networkidle`) on
      `/school/carmel-christian/`, every card open, at 1280 light, 1280 dark and 390:
  - [ ] **Eleven** cards in registry order, with Sponsoring Church right after What the School Believes,
        matching its Claude Design file.
  - [ ] Four tiles: `K–12`, `4`, `20`, `$600`.
  - [ ] Chapel has 5 entries; Classes has 4 groups (6 + 3 + 4 + 4 rows); Retreats has 3 cells; Groups has
        5 entries.
  - [ ] Beliefs shows the mission, 5 listed beliefs, 5 outcomes (no values block), the note, and **11**
        numbered articles, with `…` inside articles 5 and 9.
  - [ ] Sponsoring Church shows the church name, the quote and **6** rows, with `$600` rendered.
  - [ ] Families shows **7 PUBLISHED and 6 NOT STATED** (3+3 · 3+3 · 1+0) in three groups.
  - [ ] Service has 4 entries; Staff lists **10** people with no email; Parents has 7 entries; Ask has
        **14** questions and "Research current as of November 28, 2026".
  - [ ] Navy `#13294b` and gold `#FACD01` are readable in both themes: gold only as rules and fills on
        light, and the dark-theme ink legible.
  - [ ] No kicker, no Compare button, and page overflow 0.
- [ ] `#faith-and-spiritual-life/sponsoring-church` on Carmel's page scrolls to the card and opens it.
- [ ] Charlotte Christian (10 cards), Hickory Grove (9) and Covenant Day (10) look unchanged, with **no**
      Sponsoring Church card. Charlotte Catholic and Cannon show no Faith & Spiritual Life section, chip or
      side-rail entry.
- [ ] Carmel's Student Clubs Service card says "CCS Prayer Ministry". Its Course Offerings shows Christian
      Leadership `Gr 6–7` and the four HS Bible courses at `Gr 9` … `Gr 12`.
- [ ] `npm run audit:mobile` for Carmel at 320/360/390 finds no overflow and no clipped card. Log to a
      file; never pipe it through `tail`.

### Phase 2 — Locales

- [ ] The splices report as expected in all nine locales: faith 0 dropped; Clubs exactly 2 and 2;
      Financial Aid exactly 1 and 1; Course Offerings 0 and 0. The by-stamp assertions in step 7 pass.
- [ ] `npm run build` is fully green, including `check:live`, `check:runtime`, `check:chrome`, `check:dates`
      and `check:moneytext`. Both new chrome keys are in all ten catalogs (grep; `check:chrome` cannot see
      a missing key).
- [ ] `check:fr`, `check:bidi`, `check:fa` and `check:hi` pass.
- [ ] `check_figures.py --topic faith-spiritual-life` and `npm run check:sepdrift -- --lang <code>` pass for
      all nine. `npm run check:digits` lists only deliberate rewordings. `npm run i18n:leaks -- --lang <code>`
      shows no new hit in the area.
- [ ] **Browser**, every card open: `es`, `fa` and `hi` at 1280, and `fa` and `ar` at 390, on Carmel. All
      prose is translated (the new card's title too). Ranges, quote endings and the two `…` are not
      reversed in RTL, and overflow is 0.
- [ ] Run `npm run audit:daterender` and `npm run audit:moneyrender` on the changed cards (after
      `npm run build && npx vite preview`).
- [ ] `design:verify` passes for the Carmel section file and *Home*.

## Risks

| Risk | Mitigation |
|---|---|
| The design changes the card's fields | Step 2.5: the design wins; the type, overrides and data follow; the residual report stays 0. |
| `$600` renders raw in `es`/`fr` | `localizeMoneyText` on row details (step 7); `audit:moneyrender` in Phase 2. |
| Gold `#FACD01` is too light as a rule on white | Checked at 1280 light. If it fails, raise it with the user rather than pick another hex. |
| Excluded text slips into a file, chunk, commit or PR | Steps 3 and 5 grep; the header comment names the decision only. |
| A faith splice drops other schools' translations | `--dry-run` first; 0 dropped is required. |
| A student name leaks | Research files withhold them; Phase 1 name check; commits and PR name no student. |
| Ingest reorders `schools.json` | Restore HEAD order (step 5). |
| A wide card breaks the phone grid | `audit:mobile` and the 390 check with every card open. |
| The school's pages move before the build | Step 4 re-verifies; the live page wins. |

## Open questions

For the user at the English review. Each has a default.

- **The card's title.** "Sponsoring Church" is shared chrome, so every later school uses it. **Default:**
  keep it.
- **The Head of School on the Staff card.** He is listed because the Biblical Unity page says he has spoken
  in chapels. The page names no other faith role for him. **Default:** keep him.
- **"SC Auditorium"** is printed as the calendar writes it. That it means the Student Center Auditorium is
  an inference. **Default:** print it as written.
- **Covenant Day's Sponsoring Church card.** It qualifies (a ministry of Christ Covenant Church). **Default:**
  a follow-up plan, if the user wants one.

## Implementation notes

### Phase 1 (2026-11-28)

Built on the research day, so step 4 (re-verify) was skipped as the plan allows. The design step kept the
proposed `ChurchCard` fields (decision 6), the key `church`, the title and the wide placement. Deviations:

- **A second new chrome key, `faith.churchName` (`"{{church}}."`).** The card's top note opens with the
  church's name in bold followed by a period. Appending `.` in code would ship one punctuation mark to
  every locale (Hindi ends a sentence with `।`), so the opener goes through a key, as `faith.mission`
  ("Mission.") already does. It is not a heading, which step 7 allowed; it is added to Phase 2's scope and
  step 6 above.
- **`check:chrome` does not report en-only keys.** The plan expected it to list the new key as awaiting
  translation; it audits skipped fields only (exit 0, neither key mentioned). The Phase 1 and Phase 2
  verification lines are corrected above: the keys are confirmed by grep.
- **Plain-language check on the new data file: 3 flags, all inside one verbatim quote.**
  `beliefs.articles[9]` (the church's Biblical Worldview position paper) has sentences of 32, 37 and 37
  words. The checker's quote exemption (`/“[^”]*”/g`, `scripts/check_plain_language.mjs:291`) stops at the
  first closing mark, and this paper nests “religious” and “secular” inside its own quote, so everything
  after them is graded as our prose. The text is the school's, printed whole; it is not reworded. The
  plan's "0 of 227 units" was measured before /plan filled in that article. A nested-quote-aware exemption
  is a possible follow-up. The Clubs file is clean.
- **Removed an unused source constant** (`DISCIPLESHIP`, the Discipleship page) from the draft: `tsc -b`
  failed on it (TS6133). Nothing cited it.
- **Two `verify` notes updated** from the draft: the church card's "proposal until the Claude Design step"
  now names the design file, and the parents card's "the plan renames it there" is now past tense.
- **The 2026-11-28 design screenshots and the built-card screenshots** are in the session scratchpad
  (`design-church-*.png`, `built-church-*.png`), not committed.

### Adversarial review 2026-11-28

Commit reviewed: `7b7ced62`.

**Pass 1:** 9 found, 8 confirmed, 1 rejected, 8 fixed, 0 declined.

- #1 (R1) should-fix, plain-language flags in the verbatim position paper unrecorded: **fixed** (recorded
  above; the quote is unchanged).
- #2 (R2) should-fix, `faith.churchName` unplanned and missing from Phase 2: **fixed** (note above; Phase 2
  scope, step 6 and both verification lines updated).
- #3 (R3) should-fix, the research file named a left-out article by its heading: **fixed** (number and
  marker only; note and chunk regenerated).
- #4 (R4) should-fix, "CEF" never spelled out: **fixed** ("Gifts to the school go through the Carmel
  Educational Foundation (CEF)." before the quote, from the Give page, re-checked 2026-11-28).
- #5 (R5) minor, the VBS line read as a standing rule: **fixed** ("In summer 2026, camps paused…").
- #6 (R6) minor, Ignite band names read against Course Offerings: **fixed** ("The middle school Ignite
  Praise Band…").
- #7 (R7) minor, Christian Leadership's description missing from the research: **fixed** (the u587932
  course description, re-fetched 2026-11-28, added to File 1 §2).
- #8 (R8) minor, HS Bible tags uncited: **fixed** (a comment citing the 2026-27 Graduation Requirements PDF).
- R9 minor, INDEX still "In progress": **rejected**: /implement flips it to English shipped at the
  English stop, after the review.

**Pass 2** (fix diff `7b7ced62..f79f3b01`): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined. Fixed,
not re-reviewed (the review stops at two passes):

- P2-R1 must-fix, a new second place from fix #4: Carmel's Financial Aid card said the Foundation's link
  to the school was "probable but not explicitly stated", while the Give page states it and the Sponsoring
  Church card now says so. **Fixed** (outside the plan's original scope, chosen by the user): the
  `financialAidReports.ts` box now says "The school's Give page says gifts to the school go through the
  Foundation. But the return gives no school-level aid figure, and this report does not present one."
  (wording as revised in pass 3) The Deep Dive Report gains a dated correction with the Give-page quotes; its note
  and chunk regenerated (`schools.json` restored to HEAD after the two-topic ingest reordered it). The unit
  is translated, so Phase 2 step 4b re-translates it.
- P2-R2 minor, the Give-page sentence behind the new CEF line was in no research file: **fixed** (both
  Give-page sentences added to File 1 under Denomination, governance and memberships).

**Pass 3, requested by the developer** after the pass-2 fixes (fix diff `f79f3b01..202e5f8a`; the skill
caps reviews at two, and the developer asked for this one): 2 found, 2 confirmed, 0 rejected, 2 fixed,
0 declined. Fixed, not re-reviewed:

- P3-R1 should-fix, the Financial Aid box relied on the Give page but cited only ProPublica: **fixed** (the
  box's `source` line adds carmelchristian.org — Give, with its URL, retrieved 28 Nov 2026).
- P3-R2 minor, "so the link is stated … still" read as the site correcting itself: **fixed** (now "The
  school's Give page says gifts to the school go through the Foundation. But the return gives no
  school-level aid figure, and this report does not present one."; Phase 2 step 4b updated).

**Pass 4, requested by the developer** (fix diff `202e5f8a..52b8062f`): 0 found. Both pass-3 fixes
confirmed; nothing fixed after this pass, so nothing is left un-reviewed. Open: none.


**English approved by the user, 2026-11-28** (the `/implement cmfaithlife — Phase 2` request:
"The English page is approved"). Phase 2 started in a fresh window.

### Phase 2 (2026-11-28)

Run in a fresh window from the plan alone. Two deviations, below.

- **Claude Design (step 1):** `Faith & Spiritual Life Section - Carmel Christian` (11 cards,
  44,970 bytes) and `Home` (Carmel 10 research areas, 578 source documents) re-captured at
  `ebbe7628`. `app-css/app-4.css` was re-written for the new card's rules (37,172 → 37,412
  bytes); `app-1.css` to `app-3.css` were already identical. All four files written and
  verified byte for byte with `design:verify`. `As Built - Index.md` gained the Carmel row,
  Home's new commit and a refresh note. `design-sync.md`'s two capture commands now name
  `ebbe7628`.
- **Splices:** faith 523 kept, 196 added, 0 dropped; Clubs 1009/2/2; Financial Aid 994/1/1;
  Course Offerings 3208/0/0, in all nine locales, exactly as planned.
- **Translation:** one translator per locale wrote a stamp→translation map in the
  scratchpad, applied centrally by stamp and asserted against `main`: per locale 196 faith,
  2 Clubs and 1 Financial Aid units filled, 0 other `t` changed, 0 empty. The 21 faith units
  identical to English are all kept names.
- **Chrome:** both keys in all ten catalogs (grep). `faith.churchName` ends in `।` in `bn`
  and `hi`, as `faith.mission` does there.
- **Deviation 1, ar card title:** the translator's *الكنيسة الراعية* was replaced centrally
  by its own longer alternative, *الكنيسة الراعية للمدرسة*, because *راعي* also means
  "pastor" in this area.
- **Deviation 2, fa RTL fix found in the browser:** the card's bold Latin church name, its
  period and a quote opening in Latin formed one left-to-right run, drawing the opening
  `«` inside it. The fa quote now opens with *مدرسهٔ*, as ar's opens with an Arabic word.
  Re-measured in Chrome: fixed. Recorded in NOTES.md as a shape to watch.
- **Checks:** `npm run build` green, including `check:live` (red in Phase 1, by design),
  `check:runtime`, `check:chrome`, `check:dates` and `check:moneytext`. `check:fr`,
  `check:bidi`, `check:fa`, `check:hi` pass; `check_figures.py` and `check:sepdrift` pass for
  all nine; `check:digits` 1,791 new units, 0 flagged; `i18n:leaks` area hits are only the
  three recorded keeps.
- **Browser (real Chrome, headless, every card open):** Carmel in es, fa and hi at 1280 and
  fa, ar and es at 390: 11 cards, the new title translated, 11 articles with both `…`
  mid-article, no Carmel English sentence left on the page, overflow 0, and in fa/ar 50
  ranges with 0 drawn reversed.
- **Audits (full sweep, since components and catalogs changed):** `audit:daterender` clean in
  all nine locales (1,339 s); `audit:moneyrender` clean in es and fr (297 s).
- **Phase 2 is not reviewed** (per `/implement`). The rollout note in NOTES.md lists the
  soft spots for a native reviewer.
