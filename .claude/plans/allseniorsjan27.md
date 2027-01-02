---
name: allseniorsjan27
title: Every high school's current seniors (Class of 2027) brought up to date after the fall signing period — 24 → 107 public commitments across twelve College Pipeline cards and the "Current seniors committed" Compare row
status: implemented
phases: 2
created: 2027-01-02
branch: feat/allseniors-jan27
prs: [701]
---

# Current seniors, all twelve high schools, after the fall 2026 signing period

## Goal

Parents see every public college-athletics commitment we could confirm for this year's seniors.
Each school's College Pipeline card gains its Class of 2027 rows, and the *Current seniors
committed* Compare row shows the matching count. The app holds 24 such rows today. The
`/athlete-commits --all` run of 2027-01-01/02 confirmed 107. It is done when all twelve cells equal
their roster blocks, the text no longer calls signed athletes "verbal", and `npm run build` is green
in every locale.

## Context

- The rows are data: `pipeline.roster[]` in `src/data/sportsPrograms/<slug>.ts`, rendered by
  `src/components/SportsProgram.tsx`, which sorts by class and then level. New rows are appended.
- `CURRENT_SENIOR_CLASS = "'27"` (`src/lib/pipeline.ts:20`) keeps the class out of the funnel, the
  bars and the three window rows. **Window check: no roll is due** (the window is 2024–2026 and the
  latest graduated class is 2026). **Class guard: the code's class matches.**
- `check:consistency` R1b holds each `seniors-committed` cell to the roster block.
- **The whole English data change is already written and tested:**
  [`allseniorsjan27.patch`](allseniorsjan27.patch), 14 files, made against `main` at `18df546e`. In a
  scratch copy, with it applied: `check:consistency` clean, `tsc -b` clean, `check:spelling` 0, no new
  plain-language flag in the files it changes. Every value in it comes from the class files below.

| School | Before → after | New rows | Other changes |
|---|---|---|---|
| cannon | 6 → 14 (10 D1, 1 D2, 3 D3) | 8 | Kingston Davis: Furman → **Georgetown**, Patriot |
| carmel-christian | 0 → 3 (1 D1, 2 D2) | 3 | first senior rows |
| charlotte-catholic | 5 → 30 (5 P4, 9 D1, 6 D2, 10 D3) | 25 | Emmett Drensek: soccer → **lacrosse**; the soccer roundup source is removed |
| charlotte-christian | 1 → 11 (3 P4, 3 D1, 2 D2, 3 D3) | 10 | |
| charlotte-country-day | 0 → 4 (3 D1, 1 D3) | 4 | first senior rows |
| charlotte-latin | 1 → 9 (3 P4, 5 D1, 1 D3) | 8 | |
| covenant-day | 0 → 4 (1 D2, 3 D3) | 4 | first senior rows |
| davidson-day | 0 → 2 (2 D3) | 2 | first senior rows |
| gaston-day | 1 → 2 (1 P4, 1 D1) | 1 | |
| hickory-grove-christian | 0 → 3 (3 D2) | 3 | first senior rows |
| providence-day | 10 → 20 (8 P4, 9 D1, 1 D2, 2 D3) | 10 | Brennan Drummond: Nebraska → **North Carolina**, ACC; Cooper Hodson's conference CAA → **CUSA** |
| southlake-christian | 0 → 5 (1 D1, 2 D2, 1 NAIA, 1 JUCO) | 5 | first senior rows |
| **Total** | **24 → 107** | **83** | no row removed |

Everything else in the patch:

- **One `rosterNote` sentence set for all twelve schools**, true for a verbal and a signed athlete, so
  it does not go stale when somebody signs: "The Class of 2027 rows are current seniors with a public
  commitment, verbal or signed. These rows are not counted in the funnel, the sport bars, or the Power
  4, Division I and all-levels Compare rows until the class graduates. They are counted in Current
  seniors committed." The code comments and the Compare row's note and tooltip change the same way.
- **Sentences the new rows made wrong.** Cannon's `subhead` counts and names its seniors. Gaston Day's
  `realityCheck` said the school posts no signing-day announcements; it does. "Every row is from the
  college's own roster" (or a signing article) now says 2024–26 at Charlotte Catholic, Covenant Day,
  Davidson Day, Gaston Day, Hickory Grove, Providence Day and SouthLake.
- **"Publishes no signing list" → "no full signing list"** for Cannon, Gaston Day and SouthLake (their
  cards and five Compare tooltips), because those cards now cite the school's own signing post.
- **Providence Day's Power 4 definition adds "plus Notre Dame"** (funnel hint and `rosterNote`): its
  first Notre Dame row is Maddie McDermott.
- **73 citations** added to the cards' `sources[]`.
- **R12 in `scripts/check_consistency.mjs`** gets two more sport groups, lacrosse and swimming &
  diving. Three correct rows fail without it.

## Decisions

- **R12 gains groups, not exceptions.** Air Force lacrosse (ASUN), Furman women's lacrosse (Big South)
  and Howard swimming (NEC) really play outside their college's main conference, as football and
  wrestling already do. The rule still compares every row within each group. No school is skipped.
- **Labels follow each card's own vocabulary**, so the sport bars match when the window rolls: Charlotte
  Catholic uses `Lacrosse`, `Soccer`, `Swim & dive` and full college names; Charlotte Christian uses
  `Lacrosse`; Covenant Day's men's volleyball signee is `Volleyball`, as Everett Macurda ('25) already
  is. Only two labels are new: `Acrobatics & Tumbling` (Carmel) and `Beach Volleyball` (Gaston Day).
- **Cards do not mark each athlete verbal or signed.** That would be a new column, which needs UX
  approval. The class files hold it.
- **SouthLake's cycling signee is not listed.** The school fields no cycling team, so under the
  Student-name standard the name is withheld, as with Carmel's college dance signee.
- **No NEW flag.** No card, area or Compare cell is added.

## Approvals needed

**None.** Every change fills fields that exist. Do not deploy.

## Source material

Written during the run, uncommitted, one per high school, each with its sources, leads, ruled-out
athletes and a dated sweep entry:

`source-material/sports/<slug>/<School> - Sports - College Commitments Class of 2027.md`

for cannon, carmel-christian, charlotte-catholic, charlotte-christian, charlotte-country-day,
charlotte-latin, covenant-day, davidson-day, gaston-day, hickory-grove-christian, providence-day and
southlake-christian. These are the per-athlete verification tables: read them for how any row was
confirmed.

**Leads: never add these as rows without a second source.** Cannon: Underwood, T. Smith, Townsend.
Country Day: Bianchi, Brown, Patterson, Mileham. Latin: Rhodes. Davidson Day: Stockinger. Providence
Day: Peavy, Cherry.

**Unchecked:** spring 2027 rosters are not posted yet, so spring teams were checked from 2025–26
rosters; a few sports have no roster with class years; three team Instagram accounts are private.
SigningDayIQ is unchecked for ten schools: its `robots.txt` bars this tool, so do not fetch it.

## Out of scope

- The window roll, the 2024–2026 rows and any graduate.
- Covenant Day's Sports Offered card does not list boys volleyball, though MaxPreps has a 2025–26 team
  and a senior signed for it. The school's own team pages do not list the sport. Mention it to the user.
- The next pass, after the February and late April signing periods: `/athlete-commits --all`.

## Steps

### Phase 1 — English

1. **Branch and commit the record.** `git checkout -b feat/allseniors-jan27` from an up-to-date `main`.
   Stage by explicit path the twelve class files, this plan, the patch and `INDEX.md`. Confirm with
   `git status --short` that nothing else is staged.
2. **Ingest** the twelve files with the `ingest-source-material` skill. They fold onto `matriculation`.
   Check that no new card key appears (`npm run check:metrics`) and that the order of `schools.json`
   does not change (restore `HEAD`'s order if the diff runs to thousands of lines).
3. **Apply the data change:** `git apply --3way .claude/plans/allseniorsjan27.patch`. If a hunk does not
   apply because `main` moved, make that hunk by hand from the patch text. Then read the full diff
   against the class files once: names, colleges, conferences, levels.
4. **Spot-check the new links** in Chrome, one per school at least. An Instagram link that loads is
   enough. Only look: never follow, like, comment or open a student's own account.
5. **Carry the existing translations across the new order**, for all nine prose locales (`es bn ht te fr
   fa it hi ar`) and both topics:
   `node scripts/i18n_splice_work.mjs --lang <code> --topic sports`, then `--topic metric-values`, then
   `node scripts/i18n_build_overlay.mjs --lang <code> --topic <topic>` for each. Expected per locale:
   `sports` 25 added, 22–23 dropped; `metric-values` 8 added, 6 dropped. The new units show in English
   until Phase 2. Without this step `check:live` fails the build.
6. **`npm run schema`**, if `check:schema` reports drift.
7. **Update the skill with what this run learned.**
   - `.claude/skills/athlete-commits/SKILL.md`, *The current-senior pass*: (a) search one name at a time
     in `extended` mode. A search for several names at once silently drops some: it missed four real
     commitments here, and `standard` mode missed them too. (b) Read whole lists before searching names.
     (c) Read every school's own team pages for class years. (d) Re-read the Observer's pages for every
     "commit" mention, not only the table. (e) Say in Step 3 that lacrosse and swimming are their own R12
     groups.
   - `.claude/skills/athlete-commits/signing-sources.md`: a new **Whole lists, read once per run** section:
     LaxNumbers, all recruits, men and women, by class and state
     (<https://www.laxnumbers.com/recruits.php>, Chrome); Charlotte Style, girls lacrosse
     (<https://www.stylelacrosse.com/commitments>); Team 91 Charlotte
     (<https://charlotte.team91lacrosse.com/commitments/>); Charlotte Soccer Academy
     (<https://charlottesocceracademy.com/commitments-and-alumni/>); Perfect Game by class and state
     (<https://www.perfectgame.org/College/CollegeCommitments.aspx>, Chrome, set the class and NC); Prep
     Baseball Report's college pages (`prepbaseballreport.com/schools/<college>`, which print the high
     school); MAX Field Hockey (`maxfh.longstreth.com/college-commitments/?view=grid&class=<year>&state=NC`);
     the Observer's fall signing list (second week of November), football signing list (early December) and
     All-Observer teams (December), all on Yahoo; Track & XC Portal (<https://trackxcportal.com/commitments>).
     No statewide softball list was found.
   - Same file, a **Rosters with class years** section: MileSplit ids for
     `https://nc.milesplit.com/teams/<id>/roster` (SouthLake 13911, Carmel 15562, Davidson Day 15951,
     Providence Day 7271, Country Day 7273, Latin 7274, Charlotte Christian 7275, Charlotte Catholic 7289,
     Cannon 7291, Hickory Grove 7305, Covenant 7346, Gaston 7354), and which school sites print class years
     (Charlotte Christian, Country Day, Covenant, Davidson Day, SouthLake, Providence Day, Latin and
     Cannon), print rosters without them (Charlotte Catholic) or post none (Hickory Grove, Gaston).
   - Same file, corrections. **Cannon:** the website does post signings, cite the November–December 2026
     post. **SouthLake:** its athletics account is
     [slca_athletics](https://www.instagram.com/slca_athletics/); replace "No athletics account in use was
     found". **Providence Day:** pdschargers.com posts signing ceremonies. **Latin:** each athlete's bio on
     clshawks.com can say "<college> commit" before any signing post. **How to read Instagram:** opening many
     `/p/` links quickly is refused (HTTP 429); load the profile and click posts from its grid, a few seconds
     apart, and stop at the first refusal and ask the user.
   - Same file, **Do not fetch** `signingdayiq.com`: its `robots.txt` bars this tool.
   - Date the changes in the skill's section of `.claude/SKILLS.md`. Update the `/athlete-commits` entry in
     `.claude/docs/skills-guide.html`, republish it to
     <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV> through the Claude artifacts connector, and commit it
     in the same PR.
8. **Run the Phase 1 checks** below and open the PR.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

### Phase 2 — Every other locale

Research prose only: the overlay layer, for the nine `PROSE_TRANSLATED` locales. No
`src/locales/*.json` change. Mechanism: `.claude/docs/prose-translation-architecture.md`, plus each
locale's rollout doc.

1. **Translate the added units**: 25 in `sports` and 8 in `metric-values` per locale, in
   `src/data/overlays/work/<topic>.<lang>.json`. Most are an existing paragraph with one changed
   sentence, so start from the previous translation (in `git show main:src/data/overlays/work/…`) and
   change only that sentence. Keep college names, conference codes, `P4`/`D1`, `NAIA`, `JUCO` and quoted
   names in Latin letters. Copy every figure char-for-char. The two bare values (`14`, `30`) follow how
   that locale's file writes other bare counts.
2. **Keep the shared wording identical.** The Class of 2027 sentences appear in all twelve
   `rosterNote` strings: translate them once per locale and reuse that text. "Current seniors committed" must
   match that locale's own Compare row label.
3. **Rebuild** both overlays per locale with `i18n_build_overlay.mjs`, and run the Phase 2 checks.

## Files touched

| File | Change |
|---|---|
| `source-material/sports/*/… Class of 2027.md` (12) | commit, already written |
| `.claude/docs/` notes, `src/content/sports/*.json`, `src/data/schools.json` | ingest output |
| `src/data/sportsPrograms/<slug>.ts` (12) | rows, sources, sentences (patch) |
| `src/data/metricValues.ts` | twelve cells and comments, the row note and tooltip, five tooltips (patch) |
| `scripts/check_consistency.mjs` | R12 sport groups and its comment (patch) |
| `src/data/overlays/{sports,metric-values}.<lang>.json` and `work/` (9 locales) | splice, then translate |
| `.claude/skills/athlete-commits/{SKILL,signing-sources}.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` | step 7 |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean
- [ ] `npm run check:consistency` — clean, R1b and R12 included
- [ ] `npm run build` — green
- [ ] Negative test for R12: in a scratch edit, set Jason Leonard's `conf` to `'ACC'` beside a second Air
      Force lacrosse row with `'ASUN'`; R12 must fail on the lacrosse group. Revert and diff.
- [ ] Browser (`npx vite preview`): on Charlotte Catholic, Providence Day, Country Day and SouthLake, open
      `/school/<slug>/#sports/the-college-pipeline`. The '27 rows lead the table and the level tabs filter
      them. The funnel, headline and bars are the same as on the live site.
- [ ] Compare › Sports: the row reads 14, 3, 30, 11, 4, 9, 4, 2, 2, 3, 20 and 5 (in the order of the
      Context table), and its tooltip says "verbal or signed".
- [ ] `npm run audit:mobile` at its default scope

### Phase 2 — Locales

- [ ] `npm run check:live` and `npm run check:runtime` — clean
- [ ] `node scripts/check_work_integrity.mjs`, `npm run check:digits`, and `check:sepdrift -- --lang <code>` for each locale — nothing
      new; `npm run check:fr`
- [ ] `npm run build` — green
- [ ] Browser: the same card on Charlotte Catholic and Gaston Day in es, hi and ar. No English sentence, and
      the sport column is translated on every '27 row.
- [ ] `npm run audit:rtlpunct` at its default scope

## Risks

| Risk | Mitigation |
|---|---|
| A commitment changes before the PR merges | The class files are dated 2027-01-02. A change after that belongs to the next pass |
| An athlete in two places (a lead here, a row at another school) | The run checked names across schools. R12 and R1b run in the build |
| An appended row shows its sport in English | Step 5's splice refreshes every row's position. The Phase 2 browser check looks for it |
| A sport label on Carmel's Gannon row | The name card says cheer and the shirt says Acrobatics & Tumbling. Check Gannon's 2027–28 roster at the window roll |

## Open questions

None that block the build.

## Implementation notes

- **2027-01-02, Phase 1.** Built as planned. The patch applied cleanly and all 107 rows match the class
  files. The single-topic ingest reordered `schools.json`; `HEAD`'s order was restored.
- **Link check (step 4).** 29 of the 43 links that are not Instagram answer a script. The other 14 are
  on five sites that refuse scripts, and one link per site opened in Chrome. Instagram refused the first
  post link, so no Instagram link was opened again. Each was read during the research run of 2027-01-01/02.
- **Extra skill fixes.** The Step 3 "Any" row now says grouped searches are for graduates only, and the
  Bucknell example in Step 4 says how the school's own post settled it.
- **Six more units per locale in Phase 2.** Review pass 1's fixes changed six sentences the patch had not
  touched, so `sports` has 31 units to translate per locale, not 25 (39 in all with `metric-values`).

### Adversarial review 2027-01-02

**Pass 1:** 8 found, 8 confirmed, 0 rejected, 8 fixed, 0 declined.

1. Charlotte Catholic: "13 of the 54 athletes listed here" beside a table of 84. Fixed.
2. Charlotte Latin: football and swimming Division I counts gave no years. Fixed.
3. Covenant Day: "span ten sports" gave no years. Fixed.
4. `/athlete-commits` described card wording this plan removed. Fixed.
5. Country Day, Charlotte Christian and Gaston Day: three counts gave no years. Fixed.
6. Code comments called signed seniors "verbal". Fixed.
7. Cannon's 2024-2026 record held a superseded senior table with no note. Fixed.
8. The skill's roster list left out Carmel Christian. Fixed.

**Pass 2, on the pass-1 fixes:** 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined. Both in
`.claude/skills/athlete-commits/SKILL.md`; none on a page.

1. The shared `rosterNote` wording is three sentences, not four. Fixed.
2. The Cannon example still counted six seniors. Fixed, with no number in it.

**Pass 3, on the pass-2 fixes:** 0 found. **Pass 4:** not run, because nothing was fixed or changed
after pass 3. Nothing is open, and nothing was fixed without a re-review.

**Where Phase 2 starts:** the splices are done on this branch. Each locale has 31 units in `sports` and 8
in `metric-values` with English text and no translation. Run the splices one locale at a time if they are
needed again: `i18n_splice_work.mjs` uses one shared scratch file, and two at once break each other.

### Phase 2, 2027-01-02

- All 39 units (31 `sports`, 8 `metric-values`) are translated in the nine prose locales. Each starts from
  the approved translation on `main`; only the sentences whose English changed were rewritten. The three
  shared Class of 2027 sentences use one text per locale, and the Compare row is named by that locale's own
  label. Italian, Haitian Creole and Hindi had left that name in English on the Gaston Day card.
- **The two new sport labels follow each locale's sport column.** Hindi and Farsi keep most sport names in
  English there (`Volleyball`, `Swimming`), so `Beach Volleyball` and `Acrobatics & Tumbling` stay English in
  those two. The other seven translate both. Existing English keeps, such as `Swimming` in Spanish, were not
  changed.
- Browser check (es, hi, ar): all twelve Compare counts, the College Pipeline card on Charlotte Catholic and
  Gaston Day, and the roster rows on Carmel Christian.
