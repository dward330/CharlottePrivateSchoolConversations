---
name: consistency8
title: Fix the round-8 consistency rescan of consistency7, with two new check:consistency rules
status: implemented
phases: 2
created: 2026-12-07
branch: fix/consistency8
prs: [567]
closing_loop: consistency-self-scan
---

# Fix the round-8 consistency findings

## Goal

The rescan of `main` at `63f1ca31` after consistency7 (PR #566) found **every round-7 row resolved
and nothing regressed**, plus 8 new findings at 8 schools: 6 A (one record-only, one a decision) and
2 C. Five of the eight were left behind by round 7's late win-% bar changes. This plan fixes all
eight as the user ruled on 2026-12-06. It also removes Trinity's three cross-school comparisons,
adds Latin's 2024–25 softball runner-up row, and adds two `check:consistency` gates: R15
(short-week day labels from the date range) and R16 (a win-% bar equals the sum of its matrix
cells). Done means a rescan of the merged `main` is clean in all ten languages, with R15 and R16 at 0.

## Context

- **The worklist is the spec:** [`consistency8-data/findings.md`](consistency8-data/findings.md).
  Its **"User rulings, 2026-12-06"** section is binding. Each sweep's evidence is in the eight
  `consistency8-data/rescan8-*.md` files. Where they differ, findings.md wins, and this plan
  wins over both.
- **Precedent for everything mechanical:** the `## Implementation notes` of
  [`consistency7.md`](consistency7.md). Its "Phase 2 (2026-12-06, nine locales)" section is the
  method to copy: `scripts/i18n_splice_work.mjs --lang <code>` for all nine; jobs built from the
  blank units with predecessors read from this branch's committed work files by `at` path; one
  translator agent per locale with a brief and a validator; `scripts/i18n_build_overlay.mjs
  --topic <t> --lang <code>` for every topic; then the checks. Its scratchpad tools are gone, so
  rebuild them from that description. **Keep reviewed wording over the validator**: the reviewed
  ar/fa ordinal for "18th" and an `→` that sits between two Latin names were restored there.
  `.claude/plans/consistency3-data/path_replay.mjs` is committed.
- **`check:consistency`** is `scripts/check_consistency.mjs`. The docblock (L13–L100) lists the
  rules. R13 is at ~L668 and R14 at ~L732; `REPORT_ONLY` (~L750) is empty; `RULES` (~L752) lists
  the gated rules; the summary strings (~L780) name the range "R1–R7 and R9–R14". `data.summer`
  and `data.sportsPrograms` are already loaded (R13 and R14 use them). R13's `parseProgram()` and
  `columnFor()` are reusable for R16.
- **The win-% bars** are `record.bars` in each `src/data/sportsPrograms/<slug>.ts`:
  `{ program, record, pct, period: { from, to, skip? }, tag? }`. They render **in data order**
  (`SportsProgram.tsx` ~L720 maps them unsorted), and every file keeps them highest-pct first, so
  a changed pct can mean moving the entry. `pct` counts ties as half.
- **The matrix** is `record.seasonLabels` + `record.rows[] = { program, cells: [{ result, record?,
  toVerify? }], note }`. `program` and `bars[].program` are never extracted for translation;
  `note`, `seasonDetail[].text`, `didNotWin` and the summer `desc`/`dayLabel` are.

### Where each finding sits (confirmed 2026-12-07)

| ID | File | Where |
|---|---|---|
| CCD-X1 | `src/data/summer/charlotte-country-day.ts` | La Finca Farm Camp (~L91, `dayLabel: 'M–F'` ~L98) and Camp Buccaneer (~L118, desc ~L119, `dayLabel` ~L125); both `weeks: 'June 8-12; June 15-18; June 22-26'` |
| CCHS-X1 | `src/data/sportsPrograms/charlotte-catholic.ts` | `seasonDetail` Football text ~L241; Football row `note` ~L195 |
| CAR-X1 | `src/data/sportsPrograms/carmel-christian.ts` | `seasonDetail` text ~L171 ("Regular-season records: 2021–22 26–3, 2022–23 28–4, 2016–17 21–6, 2015–16 22–8.") |
| PD-X1 | `src/data/sportsPrograms/providence-day.ts` | cell ~L169 `{ result: 'SEMIFINAL', record: '24–7' }`; bar ~L195 `72–23`, `0.758`; `seasonDetail` ~L204 "'24–25 24–7 (semifinal)"; `record.sources` ~L215–240 |
| TRI-X1 | `src/data/financialAidReports.ts` | ~L2936 |
| TRI comparisons | `src/data/financialAidReports.ts` ~L2936 ("which few schools do"); `src/data/afterSchoolPrograms/trinity-episcopal.ts` ~L231 ("where several peers charge a premium") and ~L234 ("which several peers do not address at all") |
| LAT-X1 | `source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md` | L61 ".706"; L45–46 (girls lacrosse '24–25 "RUNNER-UP", boys swimming '25–26 "2nd") |
| CAN-X1 | `src/data/sportsPrograms/cannon.ts` | Boys Basketball `note` ~L167; Football `note` ~L176 |
| DD-X1 | `src/data/sportsPrograms/davidson-day.ts` | Brad Laatsch coaching stat ~L516 `{ value: '63–15–1', label: 'boys record across four title-era seasons' }` |
| Latin softball | `src/data/sportsPrograms/charlotte-latin.ts` | `record.rows` ends with Boys Tennis (~L223–227); `record.sources` ~L107–120 |

## Decisions

- **Trinity's comparisons: only the three the user ruled on.** A grep for comparison phrases
  ("few schools", "several peers", "other schools", …) finds ~56 hits in 25 data files, including
  Charlotte Christian's identical "which few schools do" (`afterSchoolPrograms/charlotte-christian.ts`
  ~L210). Many are probably legitimate (Compare notes, quotes, comments), and a sitewide sweep is its
  own plan. It is recorded as a follow-up in the hand-back, not built here.
- **CAR-X1 wording depends on the two older seasons.** MaxPreps confirmed 26–3 and 28–4 include the
  state finals; nobody checked 2015–16 and 2016–17. Step 3 reads those two schedule pages. If both
  are overall records, one label covers all four. Otherwise the sentence is split (see step 3).
- **R15 is not the turned-down short-week price rule** (`settled.md`, consistency3). That rule
  needed a per-school list of short weeks. R15 derives the short week from the row's own date
  range, the way R14 holds a row to its own words. Cannon and Charlotte Christian list weeks as
  "Week N" with no dates, so R15 does not see them; R14 already covers them.
- **R16 compares only what it can read.** It skips a bar unless every season in its period maps to a
  matrix column and that program's cell carries a W–L or W–L–T record. That covers PD-X1's shape
  and skips Carmel (calendar-year columns) and five-season bars that reach past the matrix.
- **Both rules gate only if they read 0 on the fixed tree.** If either still finds something after
  this plan's fixes, investigate. A real conflict is fixed in this plan if it is a one-line data fix;
  otherwise the rule goes in `REPORT_ONLY` and the finding is reported in the hand-back.
- **Latin's softball row is a data row in an existing matrix.** CLAUDE.md's UX standard allows
  "adding, correcting, and extending the data behind cards"; round 7 (X1) appended matrix rows the
  same way. No approval needed. Appended **after Boys Tennis** so no overlay path moves.
- **PD's bar moves** above Girls Lacrosse (.781 > .758). Bars carry no extracted field, so the
  move changes no overlay path that holds a translation.
- **The settled.md additions** (two R8 rows) go in this plan's PR, as the scan skill requires.

## Approvals needed

**None.** The user ruled on every decision on 2026-12-06 (findings.md). Every fix is data text in
existing cards; no new card, tile, Compare row, metric key or chrome key.

## Student names, fetching and browsers (hard rules)

Copy round 7's section verbatim into every agent brief. In short: no non-athlete student name in
data, records, the plan, commits, the PR, a brief or a reply; athletes only for athletics. The
ingest needs the gitignored `source-material/_name_redactions.json`: never commit or print it.
Refused hosts are listed in consistency7.md ("Student names, fetching and browsers"). Audits run
headless and are logged to a file, never piped through `tail`. Never `git add -A` or `git stash`.
Never print a diff of a regenerated content chunk. Never record a school's statement on human sexuality.

## Source material

Already written by the scan on 2026-12-06, **uncommitted** in the working tree on `main`. Carry
them onto the branch and commit them as the first commit:

- `source-material/sports/carmel-christian/Carmel Christian - Sports - Redesign Research 2026.md` (CAR-X1, MaxPreps 21-22 and 22-23)
- `source-material/sports/charlotte-catholic/Charlotte Catholic - Sports - Program Championships and College Commitments.md` (CCHS-X1, MaxPreps 25-26)
- `source-material/sports/charlotte-latin/Charlotte Latin - Sports - Redesign Research 2026.md` (girls lacrosse schedules; the NCISAA 2024-25 softball bracket)
- `source-material/sports/providence-day/Providence Day - Sports - Redesign Research 2026.md` (PD-X1, MaxPreps history and 24-25 schedule)
- `source-material/student-clubs/charlotte-catholic/Charlotte Catholic - Student Clubs - Club Catalog and Overview.md` (Robotics room: not a finding)
- `source-material/summer-programs/charlotte-country-day/CCD - Summer Programs - Camp Catalog.md` (CCD-X1, the 2026 listing PDF)

Plus `.claude/plans/consistency8-data/` (findings.md, r8.txt, eight `rescan8-*.md`), also uncommitted.

Values were read 2026-12-06. Under `/implement`'s 7-day rule they need no re-fetch before
2026-12-13. New fetches in steps 3 and 9 are recorded under each record's `## Method` as
`### Re-verification <date> (plan consistency8, implement)`.

## Out of scope

- A sitewide sweep of cross-school comparisons (see Decisions). Suggest it as a follow-up plan.
- Changing any Wells Fargo Cup point source; Latin's softball 2025 stays off the Cup point list by
  its documented listing rule.
- Deploying. The user's call, in the moment.

## Steps

### Phase 1 — English

**0. Branch.** From `main` at or after `63f1ca31`, create `fix/consistency8`. Commit the six
source-material records and `.claude/plans/consistency8-data/` (explicit paths) as the first commit.

**1. CCD-X1** (`summer/charlotte-country-day.ts`). Set both rows' `dayLabel` to
`'M–F · M–Th in 4-day wk'` (singular: one short week; the seven half-day rows keep their plural
"wks"). Change Camp Buccaneer's `desc` to: "The school’s traditional full-day camp, offered in three
weeks here, one of them the shortened Juneteenth week, plus the shortened July 3 week (listed
separately)." Leave La Finca's desc. Prices stay $560 (the listing PDF charges the full rate).

**2. CCHS-X1** (`sportsPrograms/charlotte-catholic.ts`).
- `seasonDetail` Football: "7–5 overall and 3–3 in the Southern Carolina 6A/7A conference across
  twelve games, playoffs included: a 27–0 opening-round win over A.C. Reynolds, then a 27–19
  second-round loss at Watauga. The team scored 235 points and allowed 198."
- Football `note`: "… The 2025 season finished 7–5 (3–3 conference): a 27–0 opening-round playoff
  win over A.C. Reynolds, then a second-round loss at Watauga."
- Leave the coaching line (~L440) and the rivalry line (~L499): neither implies a thirteenth game.

**3. CAR-X1** (`sportsPrograms/carmel-christian.ts` ~L171). First read MaxPreps
`…/carmel-christian-cougars/basketball/15-16/schedule/` and `…/16-17/schedule/` (curl; read the
`Location` header before following any redirect; record the header line under the Carmel Sports
record's `## Method`).
- If both print "Overall 22-8" and "Overall 21-6" with the season's playoff games inside: replace
  "Regular-season records:" with "Season records, state playoffs included (MaxPreps):".
- If not, write: "Season records, state finals included (MaxPreps): 2021–22 26–3, 2022–23 28–4."
  Keep the older two after it under the label the pages support, and report which in the notes.
- Cite the MaxPreps history page in `record.sources` if it is not already there.

**4. PD-X1** (`sportsPrograms/providence-day.ts`), as ruled.
- Cell ~L169: `{ result: 'SEMIFINAL', record: '27–5' }`, with a comment citing MaxPreps 24-25
  ("Overall 27-5", read 2026-12-06) and the ruling.
- `seasonDetail`: "'24–25 27–5 (semifinal)".
- Bar: `{ program: 'Boys Basketball', record: '75–21', pct: 0.781, … }` (25–9 + 27–5 + 23–7;
  75 ÷ 96 = .78125). Move it to sit after Girls Soccer, above Girls Lacrosse, with a sum comment
  like its neighbors'.
- `record.sources`: add `{ label: 'MaxPreps — Providence Day boys basketball history', url:
  'https://www.maxpreps.com/nc/charlotte/providence-day-chargers/basketball/history/' }`.
- Grep `src/data`, `src/content` and the PD Sports records for `24–7` and `72–23`. Change any
  rendered restatement. A research record keeps its dated text and gets a Method note.

**5. TRI-X1 and the comparisons** (Trinity).
- `financialAidReports.ts` ~L2936: "Trinity prices the activity fee **per grade**. It runs from
  **$215** in Kindergarten to **$1,045** in 8th grade, and it holds steady only from grade 1 to
  grade 2 (**$225**) and from grade 6 to grade 7 (**$965**). What the fee buys is not stated." The
  table above it (same report, ~L2925–2933) reads K 215, 1–2 225, 3 305, 4 545, 5 735, 6–7 965,
  8 1045 (checked 2026-12-07). The sweep's suggested wording ("rises each year from grade 3") would
  have missed the K→1 step, so do not use it.
- `afterSchoolPrograms/trinity-episcopal.ts` ~L231: drop "and where several peers charge a premium";
  the sentence ends "…where care is hardest to arrange."
- ~L234: drop ", which several peers do not address at all".

**6. CAN-X1** (`sportsPrograms/cannon.ts`). Prefix both notes with "2025–26: ": "2025–26: second
in CISAA at 8–2; lost the 4A quarterfinal at Carmel Christian" and "2025–26: playoff 2nd round;
beat Charlotte Latin 40–21, lost to Providence Day". Confirm both against the Cannon Sports record
(L46–47) first.

**7. DD-X1** (`sportsPrograms/davidson-day.ts` ~L516). Label: "boys record, 2021–22 to 2024–25".
Value unchanged.

**8. Latin softball row** (`sportsPrograms/charlotte-latin.ts`). First read the NCISAA brackets for
2023-24 and 2025-26 (`archives.ncisaa.org/index.php?sport=21&years=2023-2024` and `…2025-2026`)
to fill the two other cells (STATE, RUNNER-UP, SEMIFINAL or NONE). Record what each says under the
Latin Sports record's `## Method`. Append after Boys Tennis:
```ts
{
  program: 'Softball',
  // NCISAA Division I bracket, 2024-25: lost the final series to Charlotte Christian (2–3, 1–3).
  cells: [{ result: '<2023-24>' }, { result: 'RUNNER-UP' }, { result: '<2025-26>' }],
  note: 'Lost the 2025 final series to Charlotte Christian',
},
```
No record in the runner-up cell (bracket rows carry none, per the comment above Girls Soccer). Add
the 2024-25 softball bracket to `record.sources`. Check that `didNotWin` and the Cup card still
agree (softball 2025–26 went to Covenant Day).

**9. LAT-X1** (the research record only). In the Latin Sports record: L61 ".706" → ".703"; L45–46
girls lacrosse '24–25 → "SEMIFINAL 12–8" and boys swimming '25–26 → "—", matching the card. Add a
dated Method line saying so.

**10. R15** in `scripts/check_consistency.mjs`, after R14. For each `data.summer[slug].catalog.camps`
row with a `weeks` string, parse each "Month D-D" or "Month D-Month D" range. A range that spans
exactly four days (Monday to Thursday) is a short week. If the row lists one and its `dayLabel`
claims a full week (contains "F" or "Fri", and no Thursday token by R14's regex `/\bTh(?:u|urs)?\b/`,
"4-day" or "4 days"), add `R15`. Docblock entry beside R14's, saying why it is not the turned-down
rule. Negative test: revert one CCD-X1 label → R15 fires with its own message; restore byte for byte.

**11. R16** in the same file. For each `sportsPrograms[slug].record`, map each bar's `period`
(`from`..`to`, minus `skip`) to matrix columns with `columnFor()`, and find the row with the same
sport and gender via `parseProgram()`. If every season maps and every cell has a `W–L` or `W–L–T`
record, the summed record must equal `bar.record`, and `round3((W + T/2) ÷ (W + L + T))` must equal
`bar.pct`. Otherwise skip. Add `R15` and `R16` to `RULES`, update the summary strings to
"R1–R7 and R9–R16", and add docblock entries. Negative test: set PD's bar back to `72–23` → R16 fires
with its own message; restore.

**12. Calibrate.** `node scripts/check_consistency.mjs` must exit 0 with R15 and R16 gated. If either
reports a finding this plan did not foresee, follow the Decisions rule.

**13. settled.md** (`.claude/skills/consistency-self-scan/settled.md`, R8 table). Replace the PD
seniors row `36 / 1 / 179` with `179 / 35` (reason: "179 ÷ 5 = 35.8; the 35 is the school's own
per-class figure"). Replace the PD institutions row `13 / 8 / 150 / 383 / 249` with
`13 / 8 / 150 / 77` (reason: "Different facts; 383 left the group when R8 stopped reading the
all-levels commit row (plan consistency7)"). Add a "Rule candidates" note only if R15 or R16 is
turned down in step 12.

**14. CLAUDE.md.** Testing conventions, the `check:consistency` bullet (~L1446) says "R1–R7 and
R9–R12". Make it "R1–R7 and R9–R16", and add R13–R16 to its list of what the gate checks (title
table vs Cup point sources, camp day label vs its own four-day price, short-week day labels from the
date range, win-% bars vs their cells). Keep the sentence style; add a clause, not a paragraph.

**15. Ingest** the edited records through `ingest-source-material` (`/usr/bin/python3`). Restore HEAD
order in `schools.json` and put back date-only note changes, as rounds 5–7 did. Then `npm run schema`.

**16. Checks.** `npx tsc -b`; `npm run build`, which stops at `check:live` until Phase 2, as
expected; run each later gate on its own. Also `check:consistency` (R15 and R16 at 0, both negative
tests), `check:cup`, `check:matrices`, `check:schema`, `check:spelling`, `check:flags`,
`check:cardlink`, `coverage:floor` (unchanged). Run the plain-language hook on every edited data file.

**17. Restatement sweep.** Rebuild, dump the pages
(`python3 -I .claude/skills/consistency-self-scan/dump_pages.py dist/school <scratch>/pages`) and,
for each ID, confirm the new form appears and the old form is gone, Compare included. Put the table
in Implementation notes, as round 7 did.

**18. Browser (headless).** At 1280 and 360px, every card open: CCD's two camp rows; Catholic's and
Carmel's season details; PD's Winning Record (bar order, 27–5, the new source link); Trinity's
Financial Aid Section 02 and After School Verdict; Cannon's matrix notes; DD's coaching tile; Latin's
matrix with the Softball row. Then `npm run audit:mobile` (changed cards; no render code changed),
logged to a file.

**→ STOP. `/implement` runs its adversarial review here (step 5b), then ends its turn for the
user's English review.**

### Phase 2 — Every other locale

1. **Merge `origin/main` and splice.** `node scripts/i18n_splice_work.mjs --lang <code>` for each of
   `es bn ht te fr fa it hi ar` (`PROSE_TRANSLATED` in `src/lib/i18n.ts`). Expect roughly 15 changed
   units per locale: CCD's two `dayLabel`s and Buccaneer's `desc`, Catholic's season detail and
   note, Carmel's season detail, PD's season detail, Trinity's Financial Aid sentence and two After
   School points, Cannon's two notes, DD's tile label, Latin's softball note. Take predecessors from
   this branch's committed work files by `at` path.
2. **Translate** with one agent per locale, from round 7's brief and validator (rebuild both).
   - Keep reviewed wording over the validator where they conflict (round 7's ar/fa lesson).
   - Copy every record char for char (`27–5`, `75–21`, `27–19`, `63–15–1`, `8–2`, `40–21`).
   - The day label follows each locale's shipped "M–F · M–Th in 4-day wks" rendering, made singular.
   - Money in Trinity's sentence: copy `**$305**` etc. verbatim. No money range is written as
     "$a–$b", so fa/ar need no words.
   - Re-run the content extractor only if `check:live` reports a content block (the record edits
     in steps 3, 8 and 9 regenerate chunks that are not rendered today).
3. **Build overlays** for every topic × locale (`scripts/i18n_build_overlay.mjs`).
4. **Ship and close.** PR via `--body-file`, squash-merge, move to `main`, close the plan and its
   INDEX row. `/implement` then runs the rescan (its step 10). **Do not deploy** unless the user asks
   in that moment.

## Files touched

| File | Change |
|---|---|
| `src/data/summer/charlotte-country-day.ts` | CCD-X1 |
| `src/data/sportsPrograms/{charlotte-catholic,carmel-christian,providence-day,cannon,davidson-day,charlotte-latin}.ts` | CCHS-X1, CAR-X1, PD-X1, CAN-X1, DD-X1, softball row |
| `src/data/financialAidReports.ts`, `src/data/afterSchoolPrograms/trinity-episcopal.ts` | TRI-X1, three comparisons |
| `scripts/check_consistency.mjs` | R15, R16 |
| `.claude/skills/consistency-self-scan/settled.md` | two R8 rows |
| `CLAUDE.md` | the `check:consistency` bullet |
| `source-material/**` (six scan appends, steps 3, 8, 9), generated notes, `src/content`, `schools.json`, schema | research and ingest |
| `src/data/overlays/**` | Phase 2 |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean. `npm run build` passes up to the expected `check:live` stop, and each
      later gate exits 0 on its own.
- [ ] `check:consistency` 0 with R15 and R16 gated; each negative test fails for its own message and
      diffs back.
- [ ] `check:cup`, `check:matrices`, `check:schema`, `check:spelling`, `check:flags`, `check:cardlink`
      all 0. `coverage:floor` unchanged (Davidson Day 34/46).
- [ ] Restatement table complete: each ID's new form present, old form gone (`24–7`, `72–23`,
      "Regular-season records", "twelve-game season, then", "few schools do" and "several peers" at
      Trinity, the undated Cannon notes, "four title-era seasons").
- [ ] Plain-language hook clean on every edited file. Name screen on the diff and the records: 0
      real hits.
- [ ] Step 18's headless checks; `audit:mobile` 0 broken cards, 0 overflow.

### Phase 2 — Locales

- [ ] `check:live`, `check:runtime`, `check:chrome`, `check:dates`, `check:translations`,
      `check:sepdrift -- --lang <code>` for all nine, `check:digits`, `python3
      scripts/check_figures.py --lang <code>` for all nine, `check:fr`, `check:hi`, `check:fa`,
      `check:bidi`, `i18n:leaks -- --lang <code>` for all nine, and the path replay (TOTAL equal to
      round 7's never-extracted name fields, plus PD's moved bar and Latin's new `program`, if any).
- [ ] `audit:daterender -- --all` and `audit:moneyrender -- --all --lang es --lang fr --lang it`
      (a script changed, so full scope).
- [ ] A headless render probe: every changed unit on its page in all nine locales (the PD bar and
      the Latin row included; compare case-insensitively, since kickers and headers are uppercased by
      CSS).

## Risks

| Risk | Mitigation |
|---|---|
| R16 finds a bar at another school whose cells do not sum | Decisions rule: fix if one-line and sourced, else REPORT_ONLY and report |
| R15 flags a row whose "F" label is right (a camp that skips the short week but lists it) | Read the listing; the date range is the school's own, so the label is the fix |
| The 2015–16/2016–17 MaxPreps pages are unreachable | Use step 3's split wording and keep the older two attributed as they are |
| A softball bracket for 2023-24 or 2025-26 is missing | Leave that cell `NONE` with `toVerify: true`, as Latin's girls cross country does |

## Open questions

None open. The user ruled on PD-X1, the Trinity comparisons and the Latin softball row on 2026-12-06.

## Implementation notes

### Phase 1 (2026-12-07, English)

Commits `51a6a0a2` (scan material), `c362ad60` (Phase 1, the commit reviewed), `1323349c` (pass-1
fixes) and the pass-2 fix commit on `fix/consistency8`.

- **Step 3, CAR-X1 took the split branch.** MaxPreps 15-16 and 16-17 (city path `matthews`, not
  `charlotte`: the latter 404s) print "Overall 22-8" and "Overall 21-6" but list no playoff game.
  So the sentence reads "Season records, state finals included (MaxPreps): 2021–22 26–3,
  2022–23 28–4. MaxPreps season records for earlier years: 2016–17 21–6, 2015–16 22–8." The
  history page was added to the Winning Record sources (it was only under the Pipeline's).
- **Step 8, Latin softball.** The 2023-24 and 2025-26 brackets both show a first-round win and a
  quarterfinal loss, so both cells are `NONE` (matching the user's "— / RUNNER-UP / —"). The
  plan's "`record.sources` ~L107–120" is the Cup's source list; the bracket went into the
  Winning Record's own `sources` (~L264).
- **Step 4, PD-X1: the scan's premise was incomplete.** findings.md said no source cites 24–7.
  `Providence Day - Sports - Win-Loss Records.pdf` does ("HighSchoolOT NCISAA 2025 brackets
  (24–7, semifinal loss)"). It cannot be a pre-game bracket record (7 losses against MaxPreps'
  5), so the two sources disagree. The user's ruling (MaxPreps) stands; the comment and the
  records now say it this way (review passes 1 and 2).
- **Step 10/11 deviations from review.** R15 reads every dated range anywhere in `weeks`
  ("Week 3 — June 15-18", "Jun 5–8 & Jun 12–15, 2023"), with month names whole or three-letter.
  It now reads ~40 more four-day rows (Trinity, Hickory Grove, Gaston Day), all labelled
  correctly. R16 skips any matrix with a 4-digit calendar-year column (Catholic, Gaston Day,
  Hickory Grove), since a bar's period cannot place fall and spring seasons there. R16 compares
  9 bars at 5 schools, all equal. Both gate at 0. Negative tests: PD bar back to 72–23 → R16;
  a CCD label back to "M–F" and a Gaston Day "Mon–Thu" → "Mon–Fri" → R15; each restored byte
  for byte.
- **Step 15, ingest.** A full rebuild; 131 date-only notes restored and `schools.json` restored
  (date-only change). Kept: the edited records' notes, plus catch-up notes for Cannon, CCD,
  Covenant Day and Charlotte Christian, whose round-7 record text had never been regenerated.
  Only four content chunks changed (Method sections are not chunked).
- **Outside the plan, picked in review:** Cannon's softball note dated "2025–26: " (one more
  unit for Phase 2: 12 per locale, not 11); the six other Sports records' round-7 "24–7 on the
  card" note superseded by a dated Method line; `consistency-self-scan/SKILL.md`, SKILLS.md and
  the Skills Guide (republished, version `1796634038-2bce`) name R1–R16.
- **`check:live`** stops the build on 12 changed units per locale (Trinity's two After School
  points and fee sentence, CCD's Buccaneer desc, PD's season detail, Catholic's season detail
  and note, Cannon's three notes, DD's tile label, Carmel's season detail). The two CCD
  `dayLabel`s and Latin's new softball note are not stale entries; Phase 2's splice picks them up
  as blanks. Every later gate (`check:chrome`, `check:runtime`, `check:moneytext`, `check:dates`,
  `check:spans`, `check:news`, `check:photos`, `check:cardlink`) exits 0 on its own.

#### Restatement sweep (after-dumps, every card expanded)

| ID | New form present | Old form gone |
|---|---|---|
| CCD-X1 | "M–F · M–Th in 4-day wk" ×2 rows; "one of them the shortened Juneteenth week" | — |
| CCHS-X1 | "across twelve games, playoffs included"; "second-round loss at Watauga" ×2 | "twelve-game season, then" 0 |
| CAR-X1 | "Season records, state finals included" | "Regular-season records" 0 |
| PD-X1 | "27–5" ×2, "75–21" (.781), bar order .895 · .885 · .781 · .758; history link under Show sources | "24–7" 0, "72–23" 0 (Compare 0) |
| TRI-X1 + comparisons | "holds steady only from grade 1 to grade 2" | "few schools do" 0, "several peers" 0 |
| CAN-X1 | "2025–26: second in CISAA", "2025–26: playoff 2nd round" (+ softball) | undated notes 0 |
| DD-X1 | "boys record, 2021–22 to 2024–25" | "four title-era seasons" 0 |
| Latin softball | row "Softball — / RUNNER-UP / —", note; bracket under Show sources | — |
| LAT-X1 | record .703, SEMIFINAL 12–8, swimming — | .706 0 |

Headless Playwright at 1280 and 360 px, every `<details>` open: all new forms present, old forms
absent, 0 overflow; the PD, Latin and Carmel source links render after Show sources.
`audit:mobile` (scoped, 9 pages): 0 broken cards, 0 page overflow. Plain-language check clean on
every edited data file. Name screen: no student name added (the only names in new text are
schools).

### Adversarial review 2026-12-07

- **Pass 1:** 7 found, 6 confirmed, 1 rejected, 6 fixed, 0 declined.
  - #1 (R1) must-fix, PD comment/record said 24–7 unsourced — fixed.
  - #2 (R2) R16 did not skip calendar-year columns — fixed.
  - #3 (R3) R15 parser narrower than its docblock — fixed (widened).
  - #4 (R4) Cannon softball note undated — fixed.
  - #5 (R6) six records' round-7 "24–7 on the card" note — fixed (Method lines).
  - #6 (R7) SKILL.md said R1–R12 — fixed (+ SKILLS.md, Skills Guide).
  - (R5) Implementation notes empty — rejected: written at hand-back, not yet due.
- **Pass 2 (fix diff `c362ad60..1323349c`):** 1 found, 1 confirmed, 0 rejected, 1 fixed,
  0 declined. #1 the pass-1 fix explained 24–7 as a pre-game bracket record, which its 7 losses
  rule out — fixed in all eight places (comment + seven records).
- **Pass 3 (user request, 2026-12-07; fix diff `1323349c..a4ae4123`, src and source-material):**
  0 found. The pass-2 rewording is right and restated nowhere else.
- **Fixed, not re-reviewed:** none. **Open:** none.

**Review cap raised to three passes** (user, 2026-12-07, standing). The user asked for a
re-review of the pass-2 fix and for three passes from now on. This plan's PR carries that skill
change, outside its own scope: implement/SKILL.md (new pass 3, cap three), both `review.md`
briefs, plan/SKILL.md, consistency-self-scan/SKILL.md, CLAUDE.md, SKILLS.md and the Skills
Guide (republished, version `1796634444-fa6d`).

### Phase 2 (2026-12-07, nine locales)

**Method.** `origin/main` had not moved. `i18n_splice_work.mjs` per locale: 17,019 kept, 14 added,
12 dropped (sports 9/8, after-school 2/2, summer-programs 2/1, financial-aid-report 1/1), the
same set in all nine. 13 of the 14 were paired with their reviewed predecessor by `at` path from
the committed work files and edited in place; Latin's new softball note took the locale's shipped
"lost the … to" wording. The day label is each locale's shipped "M–F · M–Th in 4-day wks" made
singular. Translated in the main window (126 units, too few for nine agents), checked by a
validator: figures and `$` amounts verbatim, `**` pairs, length ratio. Overlays rebuilt for all
14 topics × 9 locales. No content block or chrome key needed work.

**Kept over the validator:** Cannon's "playoff 2nd round" is an ordinal word in es, ht, hi, fa
and ar, as in each locale's reviewed predecessor. These are `check:digits`' 5 items.

**Verified:** `npx tsc -b` clean; `npm run build` passes every gate, `check:live` included.
`check:runtime`, `check:chrome`, `check:dates`, `check:translations`, `check:fr`, `check:hi`,
`check:fa`, `check:bidi`, `check:moneytext`, `check:currency`, `check:money`,
`check:consistency`, `check:cardlink` all 0. `check:sepdrift` and `check_figures.py` 0 in all
nine. `i18n:leaks`: none of this round's strings flagged in any locale. Path replay: TOTAL 3 per
locale, exactly the plan's expected set (PD's two reordered `bars[].program` names and Latin's
new `rows[10].program`, never-extracted name fields). `audit:moneyrender -- --all` (es, fr, it)
0. `audit:daterender` 0 at its default branch scope, not `--all`: the only script change is
`check_consistency.mjs`, a build check, so the plan's "full scope" was more than needed (user
asked, 2026-12-07). Headless render probe, every `<details>` open: 135/135 placements in nine
locales (fa/ar after stripping render-time bidi isolates).
