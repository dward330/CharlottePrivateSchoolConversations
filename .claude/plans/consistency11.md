---
name: consistency11
title: Fix the Charlotte Country Day consistency scan (round 11) and the Cup list it exposed at Providence Day
status: implemented
phases: 2
created: 2027-01-02
branch: fix/consistency11
prs: [706, 707]
closing_loop: consistency-self-scan
---

# Fix the round-11 consistency findings

## Goal

A scan of the Charlotte Country Day page (`main` at `de664a6a`, 2027-01-02) found seven places where the page
contradicts itself, and one at Providence Day. This plan fixes all eight and adds a build check for the Cup
one. Done means a rescan of the merged `main` is clean for these items and the new check is at zero.

## Context

- **The worklist is the spec:** [`consistency11-data/findings.md`](consistency11-data/findings.md). The agent's
  raw notes are in `rescan11-ccd.md` beside it. Where they differ, findings.md wins, and this plan wins over both.
- **Round 10 is not part of this.** Its five findings (PD-Z1, CAR-Z1, GD-Z1, LAT-Z1, TRI-Z1) were held off by the
  user on 2026-12-07 and stay held off.
- **The Cup sentence** is `sports.cup.sportsHint` and `sports.cup.sportsHintNchsaa` in `src/locales/*.json`, drawn
  by `src/components/SportsProgram.tsx` (~L580). It was last reworded in PR #676, which changed the design page
  first and re-captured it after. `sportsHintPlain` (SouthLake Christian) does not change.
- **The highlight list rule** is recorded in each school's Cup record: a sport is listed with at least one title or
  at least two runner-up years. So a one-time runner-up is left off on purpose, and the sentence is what is wrong.
- **R13** in `scripts/check_consistency.mjs` (L697–760) checks the Cup list against the Winning Record table. Nothing
  checks the other direction. R13's helpers `canonSport()` and `parseProgram()` do the matching.
- **Precedents:** the Implementation notes of `consistency.md`, `consistency2.md` and `consistency9.md`. The Phase 2
  method is in `ccdcourses.md` → *Phase 2, 2027-01-02*.

| ID | File and line (at `de664a6a`) |
|---|---|
| CCD-AA1 | `src/data/financialAidReports.ts` L219 |
| CCD-AA2, biochemistry | `src/data/collegeSupportPrograms/charlotte-country-day.ts` L591, L583 |
| CCD-AA4, CCD-AA8 | same file L809; `src/data/schoolGlance/charlotte-country-day.ts` L133 |
| CCD-AA5 | `src/data/sportsPrograms/charlotte-country-day.ts` L82 |
| CCD-AA6 | same file L572–573 |
| CCD-AA7 | `src/locales/en.json` L576, L578 |
| PD-AA1 | `src/data/sportsPrograms/providence-day.ts` L99–105 |

## Decisions

- **The farm trail is eight miles** (user, 2027-01-02). The live farm page says eight and the 2026–27 profile PDF
  says ten. The standing rule is that a live page beats the school's own PDF.
- **The Cup sentence changes; the highlighting does not.** Highlighting every runner-up would be a UX change.
- **The new check is R17** and compares presence only: does the sport have an entry at all? It does not compare
  years, because Carmel's column labels ("2019 & 2020 finals") and Charlotte Catholic's fall 2026 titles sit outside
  the Cup window, and a year check would report both.
- **"S&C staff" becomes "Sports performance"**, the school's own name for the program. The old label is jargon.
- **No person is named in the new Sports performance row.** The school's count is the fact the card needs.
- **Country Day's Summer text does not change.** "Our Farm, Waxhaw" is right: 1509 Crane Road, Waxhaw.
- **CCD-AA3 (choir grades) was dropped** as not a conflict. Make no edit.
- **Browser audits run at default scope.** No render code changes. An `en.json` edit can widen them by itself; read
  the scope header, and skip a full date or money sweep that this change cannot affect.

## Approvals needed

None outstanding. The user approved all three on 2027-01-02 ("lets go with your recommendations, yes"): the Cup
sentence in all ten catalogs (CHROME), eight miles, and the new check.

## Source material

Four `### Re-verification 2027-01-02 (plan consistency11, self-scan)` notes, written and uncommitted, each under
`## Method`:

- `source-material/sports/charlotte-country-day/Charlotte Country Day - Sports - Redesign Research 2026.md`
- `source-material/school-at-a-glance/charlotte-country-day/Charlotte Country Day - School at a Glance - Official Site Research.md`
- `source-material/the-arts/charlotte-country-day/CCD - The Arts - Arts Redesign Deep Research.md`
- `source-material/sports/providence-day/Providence Day - Sports - Redesign Research 2026.md`

If more than 7 days pass before the build, re-open the school pages those notes cite, in Claude in Chrome
(charlottecountryday.org answers curl with 403).

## Out of scope

- Round 10's five held-off findings.
- Country Day's "nearly 50" clubs (kept by plan `ccdprofile` D17) and "9th Grade Seminar" vs "Freshman Seminar".
- Any change to which Cup sports are highlighted, other than Providence Day's girls basketball.

## Steps

### Phase 1 — English

**1. Branch and commit the scan material.** `git checkout -b fix/consistency11` from `main`. Commit
`.claude/plans/consistency11-data/`, this plan, its INDEX row and the four records above. Stage explicit paths only.

**2. Design first.** With the Claude artifacts tools on slug `61c27c59-5840-4642-8db0-3a225d662262`, call
`list_files`. If it fails, stop and ask the user to reconnect the Claude artifacts connector. In
`project/Sports Section Redesign.dc.html` (it shows Providence Day), change the sentence above the sport chips to
step 3's wording and highlight the girls Basketball chip under Winter. Publish with `mode: "patch"` and verify per
[`design-sync.md`](../docs/design-sync.md).

**3. CCD-AA7, the Cup sentence.** In `src/locales/en.json`:
- `sportsHint`: "Every sport below can add points. <b>Highlighted:</b> sports where {{school}} won a state title, or
  finished second more than once. Football divisions each score separately."
- `sportsHintNchsaa`: the same without its last sentence.

Before typing it, check that it is true at all 11 schools that have a list: every `pointSources` entry has at least
one title year or two runner-up years. Report any entry that has neither and do not change it on your own.

**4. PD-AA1, girls basketball.**
- `src/data/sportsPrograms/providence-day.ts`, after the boys basketball entry:
  `{ sport: 'basketball', gender: 'girls', season: 'winter', titleYears: [], runnerUpYears: [2024, 2026] },`
- In the card's `sources`, add `{ label: 'NCISAA playoff results archive', url: 'https://archives.ncisaa.org/' }`,
  the same line Cannon's card has.
- In `Providence Day - Sports - Wells Fargo Cup Standings 2020-2026.md`, *Wells Fargo Cup point sources for Providence
  Day*, add `| Basketball | Girls | — | 2024, 2026 |` after the boys row.
- Grep Providence Day's page for any sentence that counts or lists its Cup sports, and fix it if it now disagrees.

**5. R17 in `scripts/check_consistency.mjs`.**
- After the R13 block, loop over `data.sportsPrograms`. Skip a school with no `cup` or no `record.rows`. Treat a missing
  `pointSources` as an empty list.
- For each Winning Record row, take `parseProgram(r.program)`. Count cells whose `result` starts `STATE`, and cells that
  start `RUNNER-UP`. With one or more titles, or two or more runner-up cells, at least one `pointSources` entry must
  match by `canonSport` and gender (`*` matches either; "(B & G)" needs one of the two).
- Add `'R17'` to `RULES`, and a header paragraph after R16's in the same style. It says: presence only, never years;
  fix the data; never add a school to skip.
- Prototyped on 2027-01-02 against `de664a6a`: exactly one finding, Providence Day's girls basketball. So it is zero
  after step 4. **Negative test:** remove the new entry, confirm R17 names it and exits 1, then restore the entry and
  diff the file.

**6. CCD-AA1.** `financialAidReports.ts` L219 → `'An international-student rate — 16% of students are international, per
the 2026–27 profile'`.

**7. CCD-AA2 and the biochemistry line** (`collegeSupportPrograms/charlotte-country-day.ts`).
- L591 → "The ceiling is AP or IB HL in French, Spanish and Latin. In Chinese it is IB Chinese, at the IB’s beginner
  level (ab initio). No post-AP language seminar is listed, and German has dropped out of the roster since 2015–16."
- L583, first two sentences → "**Organic Chemistry** and **Physical Computational Biochemistry** are one-semester
  electives. Organic Chemistry is for students who have finished AP or IB Chemistry. Physical Computational Biochemistry
  follows Organic Chemistry, or an AP or IB HL science or computer science course taken before it or at the same time."
  Keep the two AP Physics sentences. The guide record (L3100–3104) gives the list: AP Physics, AP Computer Science, AP
  Biology, IB HL Biology or HL Chemistry. Check the wording against it.

**8. CCD-AA4 and CCD-AA8, the farm.**
- `collegeSupportPrograms/charlotte-country-day.ts` L809 → "**Our Farm** (also called Weddington Farm) — a **330-acre
  living classroom** with crops, farm animals, beekeeping, mushroom farming and an eight-mile trail system." Keep the
  last sentence.
- Add to that card's `sources`: `{ label: 'Our Farm', url:
  'https://www.charlottecountryday.org/cd-experience/beyond-the-classroom/weddington-farm' }`.
- `schoolGlance/charlotte-country-day.ts` L133, last sentence → "Our Farm, a 330-acre outdoor learning lab in Waxhaw,
  near Weddington, is the third campus." Add a source for the Waxhaw address
  (`https://www.charlottecountryday.org/summer/farm-details`) the way that file builds its others (`src(…)`, ~L53).

**9. CCD-AA5 and CCD-AA6** (`sportsPrograms/charlotte-country-day.ts`).
- L82: "Country Day runs two campuses:" → "Country Day’s teams are based on two campuses:".
- L572–573: `label: 'Sports performance'`, `text: 'A Director of Sports Performance, with dedicated centers in both
  Harris Performance Gym and Bruton Smith. The school counts 6 performance and sports-medicine specialists in all.'`
- Add to that card's `sources`: `{ label: 'charlottecountryday.org — Sports Performance', url:
  'https://www.charlottecountryday.org/cd-experience/athletics/sports-performance' }`. Cite the athletics page
  (`ATHLETICS`) too if the card does not already, because it prints the 6.

**10. The scan's own records.**
- `settled.md`, R8 table, Country Day `students`: add 1745 and 56, with the reasons "enrollment" and "1945–48 school
  size in the history card". Its numbers cell then matches `consistency11-data/r8.txt`.
- Say **R9–R17** in place of R9–R16 in `CLAUDE.md` (the `check:consistency` bullet), the skill's `SKILL.md` (~L33) and
  `.claude/docs/skills-guide.html` (L178), with a short clause for R17: a sport with a title, or two runner-up
  seasons, in the Winning Record must be on the Cup list. In `brief.md` (L88) update the rule range too.
- Update the skill's entry in `.claude/SKILLS.md` (L1466). Republish the Skills Guide to
  <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV> from `skills-guide.html`, per *Maintaining this index*.

**11. Ingest and schema.** Run `ingest-source-material` for the edited records with `/usr/bin/python3`. Restore HEAD
order in `schools.json` and put back date-only note changes. Confirm no `## Method` text reached `src/content/`. Then
`npm run schema`.

**12. Verify** (Phase 1 list below), including the restatement sweep.

**→ STOP. `/implement` runs its adversarial review here (step 5b), then ends its turn for the user's English review.**

### Phase 2 — Every other locale

1. **Splice.** `node scripts/i18n_splice_work.mjs --lang <code>` for each of `es bn ht te fr fa it hi ar`
   (`PROSE_TRANSLATED` in `src/lib/i18n.ts`). Expect about 8 strings per locale, in `financial-aid-report`,
   `college-support`, `school-at-a-glance` and `sports`. Never re-extract a real work file.
2. **Translate** from the reviewed predecessors, in the main window. Keep `330`, `16%`, `2026–27`, `2015–16` and `6`
   character for character. "Eight-mile" is a word in English: keep the style the predecessor used for "ten-mile", and never
   convert it to kilometers. "Our Farm", "Weddington Farm", "AP", "IB HL" and "ab initio" stay as they are.
3. **Catalogs (chrome).** `sportsHint` and `sportsHintNchsaa` in the nine other `src/locales/*.json` files. Change only the
   "finished second" clause, and keep the `<b>` and `{{school}}` exactly.
4. **Build** the overlays with `scripts/i18n_build_overlay.mjs`, per topic and locale.
5. **Re-capture the design page.** From the built English app, run the *Sports Section Redesign* command in
   `design-sync.md` (L659) with the build's SHA. Then `publish_files`, `read_file` and `design:verify`, and update the
   page's row in `design-sync.md`.
6. **Ship and close.** PR with `--body-file`, squash-merge, pull `main`, close this plan and its INDEX row.
   `/implement` then runs the rescan (its step 10), scoped to `charlotte-country-day`. **Never deploy** unless the
   user asks in that moment.

## Files touched

| File | Change |
|---|---|
| `src/locales/*.json` | two keys, English in Phase 1 and nine others in Phase 2 |
| `src/data/financialAidReports.ts` | one bullet |
| `src/data/collegeSupportPrograms/charlotte-country-day.ts` | three strings, one source |
| `src/data/schoolGlance/charlotte-country-day.ts` | one sentence, one source |
| `src/data/sportsPrograms/charlotte-country-day.ts` | footnote, one care row, sources |
| `src/data/sportsPrograms/providence-day.ts` | one Cup entry, one source |
| `scripts/check_consistency.mjs` | R17 |
| `.claude/skills/consistency-self-scan/{SKILL,brief,settled}.md`, `CLAUDE.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` | R17 and the R8 row |
| `source-material/**` | four Method notes, one Cup table row |
| `src/data/overlays/**` | Phase 2 |
| `.claude/docs/design-sync.md`, `DATA-SCHEMA.md`, generated notes | re-capture row, regenerated files |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean
- [ ] `npm run build` — stops at `check:live` until Phase 2, as expected. Run each later gate on its own.
- [ ] `npm run check:consistency` — 0, with R17 in the rule list; step 5's negative test done
- [ ] `npm run check:cup`, `check:schema`, `check:spelling`, `check:flags`, `check:cardlink`, `check:chrome`,
      `check:addschool`, `check:wizard` — pass
- [ ] **Restatement sweep.** Dump the pages (`python3 -I .claude/skills/consistency-self-scan/dump_pages.py dist/school
      <scratch>/pages`). On Country Day's, these are gone: "14% of students", "across Chinese", "ten-mile", "2 full-time
      coaches", "runs two campuses". On every page, "or finished second." is gone. The new wording is there, and Compare agrees.
- [ ] Browser, headless, 1280px and 360px: the Cup card at Providence Day (girls Basketball highlighted), Country Day and
      Charlotte Catholic (the NCHSAA sentence); Country Day's Facilities & Athlete Care card and its Glance campus cell
- [ ] `npm run audit:mobile` at default scope, logged to a file

### Phase 2 — Locales

- [ ] `npm run build` — exit 0, all gates
- [ ] `npm run check:runtime`, `check:live`, `check:digits` (0 to fix), `check:sepdrift`, `check:bidi`, `check:fa`,
      `check:hi`, `check:fr`
- [ ] `npm run i18n:leaks -- --lang <code>` for each locale
- [ ] `npm run audit:rtlpunct` at default scope, logged to a file
- [ ] Spanish and Hindi read by eye on the Cup card and the changed Country Day cards
- [ ] `design:verify` prints ✓ for the Sports page

## Risks

| Risk | Mitigation |
|---|---|
| The fix lands in one card and another still shows the old value | The restatement sweep, then the rescan |
| A highlighted sport has only one runner-up year, so the new sentence is false there | Step 3's check before typing it |

## Open questions

None.

## Implementation notes

### Phase 1, 2027-01-02

- **Step 3 check:** every Cup list entry at all 11 schools has at least one title year or two runner-up years, so the
  new sentence is true everywhere.
- **Step 7, biochemistry line: worded differently from the plan.** The plan's "an AP or IB HL science or computer
  science course" is wider than the guide (record L3102–3104), which names five courses and not AP Chemistry, for one.
  The line now names the guide's own list.
- **Step 2:** the design page also gained the Girls Basketball row in "Where Providence Day's points come from", since
  the same data entry draws it.
- **Step 11:** the Country Day arts Method note is past the generated note's 45,000-character cap, so that note did not
  change. Date-only notes and the reordered `schools.json` were put back.
- **`/add-school` reread:** nothing needed to change. No area, card, Compare row or skill was added.

### Adversarial review 2027-01-02

**Pass 1** (commit `1ef51a5d`): 4 found, 4 confirmed, 0 rejected, 4 fixed, 0 declined.

- #1 (must-fix, outside the plan's scope, user picked it): the new Cup sentence was false at Providence Day, whose list had never had the all-sports, six-season read the other schools' lists had. Fixed: every NCISAA sport and season from 2020–21 to 2025–26 was read from the association's archive, official timing and press, except some golf seasons and boys swimming 2026, which the Cup points show cannot change the list. Ten sports were added and three more gained years (16 in all), girls swimming 2024–25 became a runner-up, and eight Winning Record rows were added so rule R13 holds. The research record's line saying track and cross country had no source was wrong and is corrected.
- #2 (should-fix, outside scope, picked): the sentence did not say which years it covers. Fixed: both keys now end "from {{first}} to {{last}}", filled from `CUP_SEASONS` as the tile label is.
- #3 (minor, picked): R17 accepted one gender's entry for a "(B & G)" row whose cell is `STATE x2`. Fixed: both are needed. Negative test: with Davidson Day's girls cross country entry removed, R17 named it and exited 1; the file was restored byte for byte.
- #4 (minor, picked): the 16% figure named the profile without a link. Fixed: the section's source line links it.

**Pass 2** (commit `4557be4c`): 3 found, 3 confirmed, 0 rejected, 3 fixed, 0 declined. Two more were seen while checking (S1, S2) and put to the user in the same question; both fixed.

- S1 (must-fix, outside scope, picked): Providence Day's page said the 2026 girls swimming title was won "by 88" beside 420 to 328, which is 92. The source story makes the same slip. Fixed in the row note and the season detail: the scores stay and the margin goes.
- R1 (should-fix, outside scope, picked): Charlotte Latin tied for second in wrestling in 2022 and its Cup list left the year out. Fixed, list and record.
- S2 (should-fix, outside scope, picked): Country Day was second in girls cross country in 2022 and its Cup list left the year out. Fixed, list and record.
- R3 (minor, record only, picked): the golf caveat was looser than the evidence. Fixed: the Cup points show no girls golf year and no boys golf entry is missing. The line resting on the 2023 girls golf story is gone, because that story's body is scrambled for non-subscribers and should not have been read around.
- R2 (minor, record only, picked): "two reports disagree" was one story disagreeing with itself. Reworded.

**Pass 3** (commit `51f15ecc`): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined. Both are in research records only.

- R1 (minor, picked): the fall 2022 golf bound of 42.5 equals a tie for second, so it ruled nothing out. Fixed: the lost volleyball quarterfinal takes it to 20, and the record now gives the tie's score.
- R2 (minor, picked): Country Day's record said Providence Day's file still repeats the 88. Fixed: it was corrected in this round.

**Pass 4** (commit `033a286d`): 1 found, 1 confirmed, 0 rejected, 1 fixed, 0 declined.

- R1 (minor, record only, picked): two golf limits (fall 2021 and spring 2022) were looser than the method the record describes; both are zero. Fixed, and re-reviewed in pass 5.

**Pass 5** (commit `897f0381`, run after the merge because the user asked for the pass 4 fix to be re-reviewed, past the usual cap of four): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined. The pass 4 fix holds.

- R1 (minor, record only, picked): the record left spring 2025 boys golf open as a possible runner-up year. The Cup points rule it out too, so boys golf has no runner-up season. Fixed.
- R2 (minor, record only, picked): the two boys golf results pages the record relies on (2021 and 2026) were not in its source list. Added.

**Pass 6** (commit `3223fbce`, the pass 5 fixes, also at the user's request): 0 found. It worked out spring 2025 again sport by sport from the brackets and the track results: the other sports add up to the published 252.5, so nothing is left for golf. Both new links open and support the record.

Open: none.

### What Phase 2 has to translate, beyond the plan's list

The review fixes added English the Phase 2 steps do not mention:

- **Catalogs.** `sportsHint` and `sportsHintNchsaa` now end "from {{first}} to {{last}}". Each locale needs both variables, kept exactly. Use the span wording its own `tileCups` already has. Until then the nine pages show the old, wrong sentence.
- **`sports`, Providence Day.** Eight new Winning Record row notes (Boys and Girls Track & Field, Boys and Girls Cross Country, Girls Tennis, Boys Tennis, Boys Lacrosse, Girls Golf), and the girls swimming note and season detail without the "by 88".
- **`financial-aid-report`, Country Day.** The source line gained a link; check whether the extractor reads it.
- **Design page.** The Cup and Winning Record cards were hand-edited ahead of the build (version `1798904714-0881`), so the Phase 2 re-capture replaces that text with the built page.

### Phase 2, 2027-01-02

- **Spliced by stamp:** 17 strings per locale (sports 13, college-support 3, school-at-a-glance 1, financial-aid-report 1, less
  one the extractor reports as empty). Every dropped string is one of this plan's edits, and no carried translation changed.
  The `financial-aid-report` source line is not extracted, so its new link needed nothing.
- **Outside the plan: the splice could not run.** The extractor stops on a field it cannot classify, and three Start Here
  wizard codes (`ratioOf`, `serves`, `onlyFor`, from #681) had never been classified. They are skip fields now, in
  `scripts/i18n_fields.mjs`.
- **Kreyòl, the farm line:** "330 kawo tè" became "330 akr". A kawo is a different, larger unit, and the School at a Glance
  card already said "akr".
- **`check:digits`:** one item, left as it is. Arabic writes "2 of 11 events" with its dual form, as the reviewed line did.
- **Audits:** `audit:rtlpunct` ran as a full sweep (`SportsProgram.tsx` and the catalogs changed), and `audit:mobile` on the
  three schools the new text touches, in Telugu, French and Hindi. The date and money sweeps were skipped: the new text
  holds no date and no money, and `check:dates` and `check:moneytext` pass.
