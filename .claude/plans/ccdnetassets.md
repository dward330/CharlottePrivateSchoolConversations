---
name: ccdnetassets
title: Charlotte Country Day — add Net assets to The School's Finances from its new Form 990
status: implemented
phases: 2
created: 2026-12-23
branch: data/ccdnetassets
prs: [627]
---

# Charlotte Country Day — add Net assets to The School's Finances from its new Form 990

## Goal

Charlotte Country Day filed its Form 990 for the year ending June 30, 2026 (filed with the
IRS 2026-11-13; ProPublica alerted the user 2026-12-22). Add one cell, **Net assets
$238,926,943**, to Country Day's *The School's Finances* card in School at a Glance. Cite the
filing, and record in dev-only notes that the 990's endowment matches the figure the card
already prints. Done when the cell renders in English (then in all nine prose locales) and
every build gate is green.

## Context

- **The card today:** `finances` in `src/data/schoolGlance/charlotte-country-day.ts`
  (~line 272): a headline and six cells, all from the school's own site (Endowment $86.8
  million "as of 6/30/26", Annual fund 2025–26 $3.1 million, 5% of the budget, tuition covers
  80–85%, average gift $1,514, 78 funds). `sources: [ABOUT, SUPPORT, ENDOWMENT]`, plus two
  `verify` notes. No 990 is used for Country Day anywhere in this area yet.
- **The pattern to copy:** Cannon (`src/data/schoolGlance/cannon.ts`) and Davidson Day
  (`davidson-day.ts`) print a *Net assets* cell from their 990s, with a `TAX: Source`
  constant (Cannon ~line 89: label `'Form 990 tax filing, year ending June 30, 2025
  (ProPublica Nonprofit Explorer)'`, url = the filing's `/full` page) and verify notes
  naming the 990 line. Cannon's cell: `icon: 'bank'`, `title: 'Net assets'`,
  `text: 'What the school owns minus what it owes, on June 30, 2025, from the same filing.'`
  Charlotte Christian carries the same cell from its annual report.
- **Sourcing rule (CLAUDE.md, School at a Glance):** for a financial fact the site leaves out,
  the school's own Form 990 on ProPublica is the secondary source, dated to its fiscal year.
  Country Day's site gives no net assets. Its endowment is on the site, so the site figure
  stays and the 990 only confirms it.
- **No-debt rule (user, 2026-12-16):** no liabilities, loans, bonds or interest on any card.
  Net assets are allowed.
- **Financial Aid & Tuition** (`src/data/financialAidReports.ts` ~line 396) links Country
  Day's 990 org page in its citation line but uses no 990 figure. It does not change.
- **NEW flags:** `src/data/newContent.ts` flags areas, cards, schools and Compare cells, not
  cells inside a card. A new cell needs **no** entry. (Country Day's area entry from
  2026-12-14 is unrelated.)
- **Design project:** `.claude/docs/design-sync.md` § *School at a Glance* says the project's
  *School at a Glance Section* page is **captured from Charlotte Country Day**, unfolded.
  This change alters that capture, so it must be re-captured (see Phase 2 step 4).
- **Research record:** already updated during planning (see Source material).

## Decisions

- **One new cell, Net assets, placed second** (right after Endowment), as in Cannon and
  Davidson Day. Both are balance-sheet figures, so they sit together.
- **The endowment cell is unchanged.** The site's "$86.8 million" (as of 6/30/26) and the
  990's $86,873,919 agree. The live site wins, so the match is a verify note, not a new figure.
- **Headline unchanged.** It leads with the school's own figures. Net assets live in the cell
  only, so the headline needs no new translation.
- **Not added:** tuition's share of revenue (the 990's program service revenue, 82.3%,
  includes camps, after school and other fees, and the site already says tuition covers
  80–85% of cost); revenue and expenses (other schools leave these to Financial Aid &
  Tuition); total liabilities (no-debt rule); building book value.
- **The figure is printed in full,** `$238,926,943`, like Cannon's `$45,371,366` and Davidson
  Day's `$12,756,183`: a 990 figure is copied char-for-char.
- **No new research file.** The 990 figures were added to Country Day's existing Glance record,
  so the ingest cannot slugify a new title into an unapproved card.

## Approvals needed

None. The user said yes to this change on 2026-12-23. The standing approval for School at a
Glance (user, 2026-12-14) covers new cells, and this cell uses an existing shape (a grid cell
with a `bank` icon). Deploy stays the user's separate call.

## Source material

Already written during planning, **uncommitted**, committed in Phase 1 step 1:

- `source-material/school-at-a-glance/charlotte-country-day/Charlotte Country Day - School at a Glance - Official Site Research.md`:
  new source **T1** (the 990, with URLs), a *Form 990, year ending June 30, 2026* block under
  `## Finances` (net assets, endowment roll-forward and split, revenue mix, liabilities marked
  never-printed), and a dated `## Method` entry.

Figures (Form 990, TY 2025 = July 1, 2025 – June 30, 2026, EIN 56-0623935, object
`202643179349307294`, read 2026-12-23 in Claude in Chrome):
net assets **$238,926,943**; endowment (Sched. D Part V 1g col. a) **$86,873,919**,
board-designated 15.090%, permanent 84.910%; revenue $72,991,287; expenses $71,798,213;
liabilities $37,658,331 (never printed).
Filing: https://projects.propublica.org/nonprofits/organizations/560623935/202643179349307294/full

## Out of scope

- Any change to other schools' finance cards, or to Financial Aid & Tuition.
- The 990-T, which the filing alert also listed (unrelated business income; nothing here prints it).
- Compare rows (School at a Glance is off Compare).

## Steps

### Phase 1 — English

1. **Branch and commit the research record.** `git checkout -b data/ccdnetassets` from an
   up-to-date `main`. Stage the record above by its explicit path.

2. **Ingest.** Run the `ingest-source-material` skill for `school-at-a-glance` /
   `charlotte-country-day`. Expect only the record's note and content to change
   (`src/content/school-at-a-glance/charlotte-country-day.json`, `.claude/docs/school-at-a-glance/**`).
   If `src/data/schools.json` reorders, restore HEAD order (memory: *Two-topic ingest reorders
   the manifest*). `npm run check:metrics`: no new unmatched subtopic.

3. **Edit `src/data/schoolGlance/charlotte-country-day.ts`.**
   - Under the other source constants add:
     ```ts
     const TAX: Source = {
       label: 'Form 990 tax filing, year ending June 30, 2026 (ProPublica Nonprofit Explorer)',
       url: 'https://projects.propublica.org/nonprofits/organizations/560623935/202643179349307294/full',
     }
     ```
   - In `finances.cells`, insert after the Endowment cell:
     ```ts
     {
       icon: 'bank',
       title: 'Net assets',
       value: '$238,926,943',
       text: 'What the school owns minus what it owes, on June 30, 2026, from the school’s federal tax filing (Form 990).',
     },
     ```
     (Curly apostrophe, as elsewhere in the file. The text differs from Cannon's "from the same
     filing" because here the Endowment cell is from the site, not the 990.)
   - `finances.sources`: `[ABOUT, SUPPORT, ENDOWMENT, TAX]`.
   - `finances.verify`: add
     - `'Net assets: Form 990 for July 2025 – June 2026 (TY 2025), Part I line 22, end of year; filed 2026-11-13; read on ProPublica 2026-12-23. The site gives no figure.'`
     - `'Endowment: the same 990, Schedule D, Part V, line 1g, column (a), gives $86,873,919, which agrees with the site’s $86.8 million as of 6/30/26. The site figure is printed. Board-designated 15.090%, permanent 84.910% (not printed).'`
     - `'Left out on purpose: the 990’s total liabilities (no debt figure on any card, user 2026-12-16); revenue and expenses (left to Financial Aid & Tuition); program service revenue’s 82.3% share, which is not tuition alone.'`
   - File header comment: add one paragraph saying the Net assets cell is from the school's
     Form 990 for the year ending June 30, 2026, read on ProPublica (the secondary source for
     financials the site does not publish, user 2026-12-15), and that liabilities are left out.

4. **Regenerate the schema doc.** `npm run schema` (DATA-SCHEMA.md lists every Glance data
   point per school), then `npm run check:schema`.

5. **Checks and English review build.** Run Phase 1 Verification below, then commit (explicit
   paths), push, open the PR (`--body-file`), and **stop for the user's review of the English.**
   `check:live` is expected red until Phase 2 for the new unit only; any other stamp it names
   is a problem.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Nothing below
runs until they confirm the English.

### Phase 2 — Every other locale

Research prose only, every locale in `PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te,
fr, fa, it, hi, ar. No chrome key is added; `src/locales/*.json` do not change. Mechanism:
`.claude/docs/prose-translation-architecture.md` and the *School at a Glance* sections of
`src/data/overlays/NOTES.md` (from ~line 3766).

1. **Splice, never re-extract.** For each locale run
   `node scripts/i18n_splice_work.mjs --topic school-at-a-glance --lang <code>` (read its usage
   first). Expect every shipped unit "kept" and only the new cell's title, value and text
   "added" (the title `Net assets` likely already exists from Cannon/Davidson Day/Charlotte
   Christian and is kept by stamp). Any "dropped" unit means a wrong extract: stop.

2. **Translate** the added units. Copy the wording already shipped for Cannon's and Davidson
   Day's Net assets cells in each locale (the phrase "what the school owns minus what it
   owes", "federal tax filing (Form 990)"). `$238,926,943` and `June 30, 2026`: the figure is
   copied char-for-char (never regrouped; `hi`/`te` regroup at render); the date translates,
   its digits do not (`check:dates`). `Form 990` stays as is. RTL: no bidi mark in data.

3. **Build the overlays** `src/data/overlays/school-at-a-glance.<lang>.json` from the work
   files. Add a dated one-paragraph *Country Day net assets added* note under NOTES.md's
   School at a Glance section.

4. **Design project.** `list_files` on the project (slug
   `61c27c59-5840-4642-8db0-3a225d662262`); if it fails, stop and ask the user to reconnect the
   Claude artifacts connector. Re-capture the *School at a Glance Section* page from Country
   Day per `.claude/docs/design-sync.md` (`design:capture` with `--page
   /school/charlotte-country-day/ --area school-at-a-glance --name 'School at a Glance Section'
   --refs 'Charlotte Country Day' --cap 200000` and the merge-base `--sha`, then
   `publish_files`, then `design:verify`). Add a one-line refresh note to `design-sync.md`'s
   School at a Glance section.

5. **Commit, push, merge** (`gh pr merge --squash --delete-branch`), pull `main`, and flip the
   INDEX row to *Implemented* with the PR. Do **not** deploy.

## Files touched

| File | Change |
|---|---|
| `source-material/school-at-a-glance/charlotte-country-day/Charlotte Country Day - School at a Glance - Official Site Research.md` | written during planning: T1 source, 990 block, Method entry |
| `src/content/school-at-a-glance/charlotte-country-day.json`, `.claude/docs/school-at-a-glance/**` | regenerated by the ingest |
| `src/data/schoolGlance/charlotte-country-day.ts` | `TAX` source, Net assets cell, sources, three verify notes, header comment |
| `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `src/data/overlays/school-at-a-glance.<lang>.json` (9) and their work files | Phase 2 |
| `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status, PR, implementation notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean
- [ ] `npm run build` green except `check:live` naming only the new cell's stamps (run every gate after it in the chain on its own: `check:chrome`, `check:runtime`, `check:moneytext` sees `$238,926,943`, `check:dates`, `check:cardlink`, `check:newcontent`)
- [ ] `npm run check:schema`, `npm run check:metrics` (no new unmatched subtopic)
- [ ] `npm run check:plain` 0 flagged in the changed file; `npm run check:spelling` passes
- [ ] `npm run check:consistency` passes
- [ ] Browser (`npm run build && npx vite preview`), `/school/charlotte-country-day/#school-at-a-glance/the-schools-finances` at 1280 and 390: the card opens, Net assets sits second with `$238,926,943`, the 990 link shows under Show sources, no liabilities anywhere, verify notes visible only on the dev server
- [ ] `npm run audit:mobile` and `npm run audit:moneyrender` at default scope (data-only change)

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `npm run check:sepdrift -- --lang <code>` for all nine; `npm run check:digits` (`238,926,943`, `2026`, `990` survive in every locale)
- [ ] `npm run i18n:leaks -- --lang <code>`: nothing new in `school-at-a-glance`
- [ ] `npm run audit:moneyrender` and `npm run audit:daterender` at default scope
- [ ] Browser spot-check in `es` and `hi` (`?lang=es`, `?lang=hi`) of the same deep link; `hi` shows the figure regrouped at render, which is correct
- [ ] `design:verify` passes on the re-captured page

## Risks

| Risk | Mitigation |
|---|---|
| The ingest slugifies the record's new block into a card | The block sits under the existing `## Finances` heading of an existing record; step 2's `check:metrics` catches a new subtopic |
| A translator copies Cannon's "from the same filing" | Step 2 of Phase 2 names the difference |

## Open questions

None.

## Implementation notes

### Deviations (Phase 1, 2026-12-23)

- **`check:live` stayed green**, not red as Step 5 and the Verification list expected. It
  reports shipped overlay entries whose English moved. It does not report English that has
  no translation yet, so the new cell simply falls back to English in the nine locales until
  Phase 2. The whole `npm run build` chain passed.
- **Endowment verify note reworded** after review pass 1: the plan's text said the 990's
  $86,873,919 "agrees with" the site's $86.8 million. It now says the site figure is the 990
  figure truncated to one decimal (it would round to $86.9 million). The research record's
  endowment line was reworded to match in pass 2.
- **Header comment** opens "Every fact but Net assets is from the school's own pages…", and
  the research record's provenance header now names the Form 990 addition (review pass 1).

### Adversarial review 2026-12-23

- **Pass 1** (commit reviewed `95c17893`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined.
  - #1 (R1) should-fix: record provenance header still said nothing was from a third party — fixed.
  - #2 (R2) minor: data-file header comment contradicted the new 990 paragraph — fixed.
  - #3 (R3) minor: endowment verify note said "agrees" for a truncated figure — fixed.
- **Pass 2** (fix diff `95c17893..2fcadef8`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined.
  - #1 (R1) minor: research record line still said "Agrees with" the site's figure — fixed (record + regenerated note/content).
  - #2 (R2) minor: Method said Schedule D was read for Part V only, but the building value is Part VI — fixed ("Parts V and VI").
  - #3 (R3) minor: verify note now differs from the plan's text with no note — fixed (this section).
- **Pass 3** (fix diff `2fcadef8..c4425505`): 0 found. Every pass-2 fix checked correct, with no second-place conflict.
- **Pass 4**: skipped — nothing was fixed or changed after pass 3.
- Fixed, not re-reviewed: none. Open: none.

### Phase 2 (2026-12-23)

- **One unit per locale, not three.** The splice kept all 974 shipped units, added one
  (the cell text, stamp `ff103111`) and dropped none. `Net assets` was already a shipped title,
  and `$238,926,943` sits in a value field the extractor skips. Each translation joins that
  locale's shipped Net assets opening (Cannon) with its shipped "from the school's federal tax
  filing (Form 990)" (Providence Day's Endowment cell).
- **Checks:** `npm run build` green (`check:live`, `check:runtime`, `check:dates`,
  `check:moneytext`); `check:sepdrift` 0 drifted in all nine; `check:digits` 9 units, 0 to
  review; `check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:currency`, `check:money`,
  `check:spans` pass; `i18n:leaks` lists nothing new in `school-at-a-glance` (the acreage
  values it lists predate this plan); `audit:daterender` and `audit:moneyrender` clean at
  default scope.
- **Browser:** headless Chrome at 390, all nine locales (wider than the plan's es + hi): the
  cell's text is translated and the card does not overflow. es shows `238.926.943 US$`; hi and
  te show `$23,89,26,943`, regrouped at render as designed.
- **Design project:** *School at a Glance Section* re-captured at `1fb0b948` (38,627 bytes) and
  verified byte for byte; `design-sync.md` row updated.
