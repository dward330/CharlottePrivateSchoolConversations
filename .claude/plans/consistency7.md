---
name: consistency7
title: Fix the findings of the round-7 consistency rescan, with two new check:consistency rules
status: implemented
phases: 2
created: 2026-12-06
branch: fix/consistency7
prs: [566]
closing_loop: consistency-self-scan
---

# Fix the round-7 consistency findings

## Goal

The rescan of `main` at `7c1350bb` after consistency6 (PR #523) found **no** regressed or partial
row, and 34 new findings in 30 rows across 12 schools: 19 A, 3 B, 10 C, 2 D. This plan fixes all
of them as the user ruled on 2026-12-06. It adds two `check:consistency` gates, R13 (title table
vs Cup point sources) and R14 (camp day label vs its own four-day price), and stops R8 misreading
the all-levels commit row. Done means a rescan of the merged `main` shows every ID resolved, in
all ten languages, and R13 and R14 run at 0.

## Context

- **The worklist is the spec:** [`consistency7-data/findings.md`](consistency7-data/findings.md).
  Every quote in it was found in the page dumps, and its **"User rulings, 2026-12-06"** section
  is binding. Each sweep's full evidence, with URLs and what each source said on 2026-12-06, is
  in the eight `consistency7-data/rescan7-*.md` files. Where they differ, findings.md wins, and
  this plan wins over both.
- **Round 6 caused none of these.** The new findings come from work merged since: the Faith &
  Spiritual Life area (CC-W1, CC-W5, COV-W1, HG-W1, CAR-W1), the Providence Day revamp #551
  (PD-W2, W3, W5, W6), a moved live source (CCHS-W1) and fall 2026 results (CCHS-W2). The rest is
  older text no round had caught.
- **Precedent for everything mechanical:** the `## Implementation notes` of
  [`consistency6.md`](consistency6.md) (its Phase 2 method: units spliced by stamp, predecessors
  from the branch's own work files, one translator agent per locale with a brief and a validator,
  path replay, one squashed commit) and of [`consistency.md`](consistency.md) and
  [`consistency2.md`](consistency2.md) for B attribution (attributed prose plus a dev-only
  `kind: 'verify'` flag), chrome overrides and card-link aliases. The scratchpad tools are gone;
  rebuild them from those descriptions. `.claude/plans/consistency3-data/path_replay.mjs` is
  committed.
- **`check:consistency`** is `scripts/check_consistency.mjs`. R1–R7 and R9–R12 gate the build; R8
  is a report. `RULES` (~L649) lists the gated rules and `REPORT_ONLY` (~L647) is empty. R3 checks
  only that a catalog's "N of the M … listed" N equals the rows (or distinct names when it says
  "titles"); it never checks what M counts, which is why X2 slipped past it.
- **R8's institutions noun** is `NOUNS` ~L518, `/^(?:institutions?|colleges?(?: and
  universities)?|universities)\b/i`. In `r8For` (~L530) it is tested against each
  `VALUE_METRICS` label, so the Compare label "College commits (all levels)" (key
  `all-commits-2426`) joins an institutions group at all 11 high schools.
- **The title table ("Winning Record" matrix)** is `record` in each
  `src/data/sportsPrograms/<slug>.ts`: `seasonLabels: ["'23–24", "'24–25", "'25–26"]` and `rows`
  of `{ program, cells: [{ result, record?, toVerify? } ×3], note }`, `result` one of `STATE`,
  `RUNNER-UP`, `SEMIFINAL`, `NONE`. Country Day ~L126–184, Davidson Day ~L167–231, Cannon
  ~L122–180. The Cup card's `cup.pointSources` in the same file lists titles and `runnerUpYears`.
  A spring year maps to the season ending in it, a fall year to the season starting in it.
  Latin's `record` and win-% `bars` are in `src/data/sportsPrograms/charlotte-latin.ts` (~L126–230).
- **The Cup headline** is `cupHeadlineText()` in `src/components/SportsProgram.tsx` (~L149–181).
  A school that never won uses `sports.cup.headlineNever` ("Best finish: {{place}} in
  {{association}} {{classification}}, {{season}}.") with `headlineStats().bestFinish` from
  `src/lib/wellsFargoCup.ts` (~L237, ~L265: "Best place, most recent on a tie"). Other consumers
  of `bestFinish`, which must keep its meaning: `scripts/check_cup_ledger.mjs` (L168–181, L231,
  L477, the Compare `cup-best` check) and `scripts/gen_cup_episode.mjs` L602. The Compare
  `cup-best` Cannon qual already says "Also 4th in 2020–21" (`metricValues.ts` ~L3058).
  `Intl.ListFormat(lang, { type: 'conjunction' })` is already used in
  `src/components/CompareSummerRows.tsx`, `CompareClubsRows.tsx` and `CompareMatrixRows.tsx`.
- **The Clubs honors table** is `HonorsBody` in `src/components/ClubsProgram.tsx` (~L222–250). Its
  first column header is `t('tables.society')` (`en.json` `tables.society` = "Society"). The data
  type is `Honors` in `src/data/clubsProgram.ts` ~L167. Trinity and Prep already override only the
  card title (`cards`: `student-clubs.honors@trinity-episcopal` / `@charlotte-prep` =
  "Competitions & Student Leadership"). `en.json` has no `tables.program` key today.
- **The design project** is the Claude artifact <https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd>
  (slug `61c27c59-5840-4642-8db0-3a225d662262`); the procedure is
  [`.claude/docs/design-sync.md`](../docs/design-sync.md). The Clubs file is
  `project/Clubs Section Redesign.dc.html`, captured from Providence Day only (command in
  design-sync.md, "Capture commands"); the Competitions & Student Leadership card is listed as
  "covered by kind (Providence Day)". `School Page (K-8)` is captured with every card closed, so a
  table header inside a card does not appear in it.
- **Camp catalogs:** `src/data/summer/<slug>.ts`, `catalog.intro` and `catalog.camps[]` with
  `dayLabel`, `desc` and `weeks`. `dayLabel` is extracted as prose, so a changed label is
  translated in Phase 2.
- **Catholic's clubs:** `src/data/clubsPrograms/charlotte-catholic.ts` (headline ~L41, the "23 of
  the 76" sentence ~L47, header comment L3–14), plus the catalog and cluster layers in
  `src/data/clubCatalog.ts` and `src/data/clubClusters.ts`, and the Compare cell
  `us-organizations` (`metricValues.ts` ~L1805, value comment and qual). The data-dependents
  registry (`scripts/data_dependents.json`) covers `src/data/clubsPrograms/**`; run
  `npm run dependents` after editing it.

## Decisions

- **User rulings, 2026-12-06 (do not re-ask; full text in findings.md):**
  - **TRI-W2:** approved. Trinity's and Prep's honors table first column reads "Program", not
    "Society". UX-GATE and CHROME: design first, build, re-capture.
  - **CAN-W5:** option (a). The never-won Cup headline names every season tied at the best place.
  - **LAT-W1 and a standing rule:** when a third-party figure (MaxPreps, a bracket, press)
    disagrees with the school's own website, the school's live-verified figure wins, for any
    school. Latin field hockey uses clshawks.com: 2025-26 "19-5-1", 2024-25 "15-9", 2023-24
    "14-6", so 48–20–1. **All six** Latin win-% bars are re-checked against the school's own
    schedule pages, and the school's figure wins wherever it differs.
  - **PD-W3 and PD-W7, the live page wins over the school's own PDF.**
    - PD-W7: the Applicant's Edge prints the live Upper School page's "68% Teachers with advanced
      degrees". The scope was checked: it sits in "Fast Facts Upper School", and no Lower or
      Middle School Fast Facts box carries a degree figure. The profile's 81% goes in a dev-only
      flag.
    - PD-W3: the acceptance list's bold markers **and their key** follow the live College
      Acceptances page as a whole, not Stevenson alone. The live key reads "Bold letters
      indicate schools enrolling more than one member of the Classes of 2023-2026"; the
      profile's key reads "one or more". Diff the full bold set before editing (step 3).
  - **PD-W8:** drop the On3 "one five-star and seven four-stars" line.
  - **CAN-W6:** the LAT-V3 ruling covers it. Add Cannon's Girls Track & Field row.
  - **CCHS-W1:** rebuild Catholic's club catalog and every restatement from the live 2026–27
    directory (61 clubs).
  - **CAR-W1:** rebuild Carmel's Middle School electives from the 2026–27 MS guide, read in the
    user's Chrome. Use the one-clause teaser fallback only if the guide cannot be read.
  - **Rules:** build R13 and R14 as gates; make R8 skip `all-commits-2426`.
- **CAN-W5 mechanism:** add `bestFinishSeasons: string[]` to `CupHeadline` (every season at the
  best place, oldest first), leaving `bestFinish` and its "most recent on a tie" meaning alone. When
  there is more than one season, render a **new** key `sports.cup.headlineNeverTied`, "Best finish:
  {{place}} in {{association}} {{classification}}, in {{seasons}}.", where `seasons` is joined with
  `Intl.ListFormat(lang, { type: 'conjunction' })`. The key is new, not a reworded
  `headlineNever`, so each locale can phrase a list of seasons in its own grammar. Never
  concatenate fragments. Cannon reads "Best finish: 4th in NCISAA 4A, in 2020–21 and 2023–24."
  Keep the Compare `cup-best` qual as it is.
- **TRI-W2 mechanism:** an optional field on the data, not a slug test in the component. Add
  `firstColumn?: 'program'` to `Honors` (`src/data/clubsProgram.ts`), set it in
  `src/data/clubsPrograms/trinity-episcopal.ts` and `charlotte-prep.ts`, and render
  `t(data.firstColumn === 'program' ? 'tables.program' : 'tables.society')`. Add
  `tables.program` ("Program") to all ten catalogs. Literal keys keep `check:chrome` able to see
  both. The card's title and link do not change, so no `cardLinkAliases.ts` entry.
- **R14 differs from the short-week price rule turned down in `consistency3`.** That rule needed a
  per-school registry of which weeks are short. R14 reads one row at a time and holds the row to
  its own words: when `desc` says "four-day" (or "4-day"), the `dayLabel` must name a Thursday
  ending ("Mon–Thu", "Mon-Thu"). So it needs no registry. Say this in its header comment.
- **R13's mapping:** a Cup `pointSources` entry's title year or `runnerUpYears` entry that falls
  inside the matrix's `seasonLabels` (spring year → the season ending in it, fall year → the
  season starting in it, by the sport's season) needs a matrix row for that program with a `STATE`
  or `RUNNER-UP` cell in that column. Match programs by name after folding "Girls Track & Field" /
  "Girls Track", "(B & G)" and similar. Add a fold when one appears; never add a school to skip.
  Catholic's NCHSAA card lists only the published top, so R13 runs there like anywhere else and
  must come out 0.
- **Runner-up cells carry no record** unless the school's own site prints the final season
  record. A bracket prints the record going into each round, so it is never typed as the season
  record. Where the school's site prints the final record (Latin field hockey 19-5-1), use it, by
  the standing rule.
- **Re-open before typing.** Every outside value is re-opened at build. A value that has moved
  is held and reported, never typed on judgment.
- **Fetching.** Scripted fetches to providenceday.org and cannonschool.org return 403, and
  charlottechristian.com's directory 403s. Read those in the user's Chrome through the Claude in
  Chrome extension (read `textContent`; hidden tabs). **carmelchristian.org is a refused host for
  scripted fetches** (rounds 5 and 6): never curl it, never use a mirror, archive or cache. Read it
  only in the user's Chrome, as the user approved for CAR-W1.
- **settled.md gains** the Trinity camps R8 row and Catholic's moved clubs row (step 8). The
  eleven "institutions … vs all-commits" groups are **not** settled: the R8 fix removes them.

## Approvals needed

**None outstanding.** TRI-W2 (UX-GATE + CHROME) and CAN-W5 (CHROME) were approved by the user on
2026-12-06. TRI-W2 still owes its design step **before** the build (step 2), and its re-capture
after (step 11). If the Claude artifacts tools cannot list the design project's files, stop and
ask the user to reconnect the connector. Do not design in a second artifact or a scratch canvas.
CAN-W5 is a headline wording template, not a layout or component change, so it needs no design
step.

## Student names, fetching and browsers (hard rules)

- **No non-athlete student name** in data, records, the plan, a worklist, a commit, the PR, an
  agent brief or a reply (CLAUDE.md, Student-name standard). Athletes may be named only for
  athletics. Faith & Spiritual Life names no student at all. Put the rule verbatim in every
  agent's brief, and tell agents to print counts, never matched text, from any source that may
  hold names (the Catholic club directory lists student leaders: record advisors and rooms only).
- The ingest needs the local, gitignored `source-material/_name_redactions.json`. Never commit or
  print it. One of its entries equals the school slug `charlotte-latin`, so a name screen will
  report path hits there; check the context, not the match.
- **Refused hosts, do not request by script:** blumenthalarts.org, charlottelatinsummer.com,
  issuu.com, k12.ncseaa.edu, on3.com, carmelchristian.org. No other agent string, mirror, archive
  or cache. Never `curl -L` blindly: read the Location header first. Never print or copy the API
  key in Charlotte Latin's camp-feed URL.
- **No visible browser windows.** `audit:daterender`, `audit:moneyrender` and `audit:mobile` run
  headless. Run any ad-hoc Playwright check with `channel: 'chrome', headless: true`. Do not run
  `audit:cardlink` or `audit:pageviews` without warning the user first. Log every audit to a file
  and never pipe it through `tail`.
- **Never `git add -A`, `git stash`, or switch another session's branch.**
- **Never print a diff of a regenerated content chunk.**
- **Sites rated E for everyone:** never record or print any school's statement on human
  sexuality, in Faith or anywhere else.

## Source material

Already written and **uncommitted**: the folder `.claude/plans/consistency7-data/` and
`### Re-verification 2026-12-06 (plan consistency7, self-scan)` appends under `## Method` in 11
records (listed in findings.md; three gained a new `## Method` at the end). The parent's
Providence Day appends (the live Upper School page and the College Acceptances bold markers,
plus the Fast Facts scope check) are in
`source-material/college-support/providence-day/Providence Day - College Support - College Decisions 2026 and Guidance Page.md`.
Commit all of it in step 1. The ingest runs in step 9.

**Still to write (step 3):** the HG-W1 re-verification, whose sweep's write was denied. Target:
`source-material/admissions/hickory-grove-christian/Hickory Grove Christian - Admissions - Grade-by-Grade Application Plans.md`
(it has no `## Method`; add one at the end). Evidence: the live checklist
https://files.smartsites.parentsquare.com/14485/newfamilyadmissionschecklistesnodate.pdf
("Revised 11/17/25"), which lists "Student Questionnaire (4th & 5th)" under 1st–5th Grade. Linked
from hgchristian.org/admissions/admissions-process. The record's two older resource-manager
checklist URLs now return 404.

## Out of scope

| item | why |
|---|---|
| The Cannon College Pipeline card's "documented" in its headline and funnel label | Wording outside the `allcommits` plan's scope; not a value conflict |
| Country Day's "didn't win" list naming boys lacrosse twice | Wording only |
| `seniors-committed` freshness after the early signing period | An `/athlete-commits` re-run, not a conflict |
| Win-% bars at schools other than Latin | The standing rule applies where a disagreement is found; none was reported elsewhere |
| The PD seniors and students R8 groups | Tied to PD-W5; settle at the next rescan if still not a conflict |
| Deploy | The user's call, in the moment |

## Steps

### Phase 1 — English

**0. Branch.** `git fetch`, then `git switch -c fix/consistency7 origin/main`. The uncommitted
research comes along. Never stash; if the switch refuses, stop and report. Check
`git status --short .claude/plans/INDEX.md` first. If another session has uncommitted rows there,
commit only this plan's row: build that index from HEAD's copy plus the row
(`git show HEAD:.claude/plans/INDEX.md`, add the row, `git hash-object -w --stdin`,
`git update-index --cacheinfo 100644,<sha>,.claude/plans/INDEX.md`).

**1. Commit the research** by explicit path: the 11 appended records (see findings.md and
*Source material*), `consistency7-data/` and this plan.

**2. TRI-W2 design, before any build.** With the Claude artifacts tools on slug
`61c27c59-5840-4642-8db0-3a225d662262`: `list_files` (if it fails, stop and ask the user to
reconnect the Claude artifacts connector). Read `project/Clubs Section Redesign.dc.html`. Add the
Trinity/Prep variant of the honors card beside Providence Day's, with the first column headed
"Program" and the rows those schools hold (Mock Trial, Honor Council, the Science Fair, Model UN),
and a one-line caption saying it is the K–8 Competitions & Student Leadership variant. Publish it
with `publish_files` (`mode: "patch"`) and verify byte for byte (`read_file` + `design:verify`),
per design-sync.md. This is the design the build follows. Step 11 replaces it with a capture.

**3. Re-open the sources and write the missing record.** Record today's values under `## Method`
as `### Re-verification <date> (plan consistency7, implement)`:
- **Latin (LAT-W1):** the six win-% sports' clshawks.com schedule pages for '23–24 to '25–26, read
  in Chrome if curl is challenged. Write each season's overall record verbatim.
- **Providence Day (PD-W3), in Chrome:**
  - The College Acceptances page's full bold set. List every `<strong>` college name.
  - Diff that set against the `enrolling` markers on our 2023–2026 list in
    `src/data/collegeSupportPrograms/providence-day.ts`.
  - Write the counts (added, removed, unchanged) in the record and the Implementation notes. Only
    count, never paste the full list into the PR.
- **Providence Day (W1, W2, W4, W6), in Chrome:** the Upper School page, the Wayback endowment
  capture cited by the Global Exposure card, and the Course Offerings page.
- **Cannon (CAN-W4, CAN-W3, CAN-W6), in Chrome:** the Jim Baker Q&A and the Drakeford page. Also
  the 2026 NCISAA girls track results (the tfmeetpro page reset curl).
- **Catholic (CCHS-W1, CCHS-W2):**
  - The live clubs directory, https://www.charlottecatholic.org/departments/campus-ministry/clubs,
    in Chrome. Record counts per category, club names and advisor/room lines, never a student.
  - The NCHSAA 2026 championship pages for girls golf and men's soccer.
  - Find the fall 2026 tennis and football results, then recount the 2026 titles (step 4,
    CCHS-W2).
  - The faculty page for CCHS-W3.
- **Charlotte Christian:** the employee directory (CC-W1) and the Upper School page (CC-W3), in
  Chrome.
- **Carmel (CAR-W1):** the 2026–27 Middle School Electives guide, in the user's Chrome only. If it
  cannot be read, use the fallback and say so.
- **Davidson Day and Country Day (X1):** the NCISAA brackets and the 2024 D3 swim results cited in
  their rows.
- **Hickory Grove (HG-W1):** write the missing append described under *Source material*.

**4. The rows.** Wording is each findings.md row's, within these limits:

| id | files | edit |
|---|---|---|
| PD-W1 | `src/data/collegeSupportPrograms/providence-day.ts` Verdict ~L1084 | "…more than $21M in merit scholarship offers to the Class of 2026, with 82% of its seniors offered merit scholarships or academic honors." Check the tile and chip use the same basis words. |
| PD-W2 | same file, scholarship chips and Verdict | Label the Morehead-Cain, QuestBridge → Stanford, 2 ROTC and West Point chips "Class of 2025", and the Verdict's mention too. |
| PD-W3 | same file, the acceptance list's `enrolling` markers and the bold key (and the enrolled block's note) | Follow the live page as a whole (Decisions): every bold marker as the live page shows it, and the key in the live page's words, attributed ("as the school's College Acceptances page marks them"). Keep the profile's key and the diff count in the dev-only verify flag. Recount anything that restates the number of bold colleges. |
| PD-W4 | `src/data/internationalTravel/providence-day.ts` ~L815; Global Exposure Source URLs record ~L119 | Reword the ask so it names Murdock and Latchwood under Financial Assistance Beyond Tuition and Bhandari Mehta under Diversity Funds, as the capture shows. Fix the record's L119. Financial Aid stays at 2. |
| PD-W5 | `collegeSupportPrograms/providence-day.ts` Verdict ~L2580 line | Drop the "for 754 Upper Schoolers" pairing; keep the school's "about 35 students per class each". |
| PD-W6 | Global Exposure (`internationalTravel/providence-day.ts`), College Support, Compare `travel-credential` qual in `metricValues.ts` | At first mention on each card: "the Advanced Global Leadership Capstone (listed in the course catalog as Global Leadership (Advanced))", as PD-T16 was handled. |
| PD-W7 | `collegeSupportPrograms/providence-day.ts` Applicant's Edge ~L955 | "68% of Upper School teachers hold advanced degrees" (the Upper School page's figure; scope checked). Dev-only verify flag: the 2026–27 profile says 81% of the Upper School faculty. |
| PD-W8 | `src/data/sportsPrograms/providence-day.ts` (the line at page L1651) | Delete the "one five-star and seven four-stars in the 2025 football class" clause; leave the sentence grammatical. |
| LAT-W1 | `src/data/sportsPrograms/charlotte-latin.ts` :192 (matrix cell), :224 and the other five `bars`; Sports Redesign Research record | Field hockey '25–26 runner-up cell: the school's 19–5–1. Bar: 48–20–1 and its `pct`, by the formula the other bars use (read it from the code and the existing bars; state it in the notes). Re-check the other five bars against the school's pages (step 3); where the school differs, use its figures. Dev comment per bar naming the school page and the MaxPreps value replaced. Update the record's L48 and L59. |
| CAN-W2 | `src/data/sportsPrograms/cannon.ts` ~L255 | "…strongest recruiting signal is in girls basketball … Brooke Busby (’27), a current senior, has committed to Princeton." (athletes, named for athletics) |
| CAN-W3 | same file ~L467 | Kicker → "The continuity anchor · Girls Basketball, since 2015–16". |
| CAN-W4 | same file ~L451 | "A former college head coach with 500+ career wins running boys basketball, …" |
| CC-W1 | `src/data/artsPrograms/charlotte-christian.ts` :149, :262, :349, :379 and the Verdict ask | Say the arts **branch pages** name no faculty, and the school's employee directory lists a Director of Fine Arts, band and orchestra directors and theatre teachers (titles only, from step 3). Reword the ask the same way. L1268's "on either branch page" stays. |
| CC-W3 | `src/data/collegeSupportPrograms/charlotte-christian.ts` :641 | "…Winterim gives every student a week of on-campus, local or travel experiences each year…" |
| CC-W4 | `src/data/internationalTravel/charlotte-christian.ts` :784 | "The school awards the Seal of Biliteracy (7% of the Class of 2026). Is a global certificate offered?" Compare `travel-credential` stays null. |
| CC-W5 | `src/data/courseOfferings.ts` :4347 | "…Kingdom Council (grade 8)…", following the guide's course entry ("KINGDOM COUNCIL 8 Yearlong"). |
| CCHS-W1 | `src/data/clubsPrograms/charlotte-catholic.ts` (headline, catalog, Affinity, Honor Societies note, Academic & Competitive card, header comment), `src/data/clubCatalog.ts`, `src/data/clubClusters.ts`, the Catholic Applicant's Edge line ("Use the 76-club directory"), `metricValues.ts` `us-organizations` value, comment and qual | Rebuild from step 3's directory: 61 clubs, Education 16 · Service 12 · Community 7 · Culture 5 · Sports 13 · General 8 (or today's counts if they have moved). Education is now the largest block and Sports the second; Culture 5 is still the smallest. Fix every restatement, and the advisors and rooms the directory changed (Voices for Life: Mrs. Cona, Rooms 200 & 202; FCA: Gym). Mock Trial and Moot Court now go on the Academic & Competitive card. The Faith card stays. Run `npm run dependents`. |
| CCHS-W2 | `src/data/sportsPrograms/charlotte-catholic.ts` :151, :207–214; and L1373, L2291, L2299, L2313 restatements | Girls golf and boys soccer 2026 cells → `STATE`, notes naming fall 2025 and fall 2026. Recount the 2026 titles with step 3's tennis and football results, and write "N of them in 2026 alone" with that count. If tennis or football cannot be confirmed, date the clause instead ("four in winter and spring 2026, before fall titles in girls golf and boys soccer"). Keep 79 as the school's own figure. |
| CCHS-W3 | `src/data/artsPrograms/charlotte-catholic.ts` :134, :249 | Attribute: "…has led theatre at CCHS for twelve years, as his faculty page puts it". Compute no new number. |
| COV-W1 | `src/data/faithLife/covenant-day.ts` :395 (the ask), :312 (verify note) | Drop the ask (the list prints no count). Rewrite the verify note: the FAQ and process pages agree (parent interview every band; student interviewed grades 6–11). |
| CAR-W1 | `src/data/courseOfferings.ts` ~L6692–6790 (Carmel MS) | Rebuild the MS electives from the 2026–27 guide: add Ignite the Sound and the Young Men / Young Ladies Bible Study rows, recount the 46, re-date the teaser to 2026–27. Fallback only if the guide cannot be read: one teaser clause saying Christian Leadership's grades follow the 2026–27 guide. |
| HG-W1 | `src/data/admissionsPrograms/hickory-grove-christian.ts` :918 | `es: 'Report cards, at least two years · Student Questionnaire (grades 4–5) · any IEP or 504'`. |
| TRI-W1 | `src/data/afterSchoolPrograms/trinity-episcopal.ts` ~L177, ~L187, ~L195 | `gradeLabel: '—'` on the three enrichment rows, matching day and fee. Check the `grades` filter field still lets the rows show under "All". |
| TRI-W2 | `src/data/clubsProgram.ts` (`Honors.firstColumn?: 'program'`), `src/data/clubsPrograms/{trinity-episcopal,charlotte-prep}.ts`, `src/components/ClubsProgram.tsx` ~L234, `src/locales/en.json` `tables.program` | As in Decisions. English key only in Phase 1. |
| CAN-W5 | `src/lib/wellsFargoCup.ts` (`CupHeadline.bestFinishSeasons`), `src/components/SportsProgram.tsx` `cupHeadlineText`, `src/locales/en.json` `sports.cup.headlineNeverTied` | As in Decisions. Add an `eq` to `scripts/check_cup_ledger.mjs` asserting Cannon's `bestFinishSeasons` is `['2020–21', '2023–24']`, and one for a school without a tie. |

**5. The cross-school rows.**

| id | files | edit |
|---|---|---|
| X1 · CCD-W1 | `src/data/sportsPrograms/charlotte-country-day.ts` `record.rows` | Append after Boys Lacrosse: `{ program: 'Girls Lacrosse', cells: [RUNNER-UP, RUNNER-UP, NONE], note: 'Lost the 2024 final to Charlotte Latin and the 2025 final to Providence Day' }`, no records. Appending moves no overlay path. |
| X1 · DD-W1 | `src/data/sportsPrograms/davidson-day.ts` `record.rows`, `didNotWin` (:233) | Add Girls Lacrosse ('25–26 `RUNNER-UP`, note "Lost the 2026 final 9–10 to Asheville School") and Boys Swimming ('23–24 `RUNNER-UP`, note giving Davidson Day 212 behind Trinity School of Durham and Chapel Hill's 341.5). Every other cell is whatever the bracket or meet shows. Add girls lacrosse to `didNotWin`. |
| X1 · CAN-W6 | `src/data/sportsPrograms/cannon.ts` `record.rows` | Add Girls Track & Field: — / — / `RUNNER-UP` (2026), no record, note naming Durham Academy (123 to 112), from step 3's results. |
| X2 · CAN-W1 | `src/data/summer/cannon.ts` `catalog.intro` L27 | "76 of the roughly 180 camp titles are listed below…" R3 then reads "titles" and checks against distinct names; confirm it passes. |
| X2 · CCD-W2 | `src/data/summer/charlotte-country-day.ts` `catalog.intro` | Make the M a title count to match the rows, keeping the session-level sentence: "72 of the roughly 75 distinct camp titles are listed below…". |
| X3 · CC-W2 | `src/data/summer/charlotte-christian.ts` :116, :343, :382, :422, :461, :487, :735, :1062 | `dayLabel: 'Mon-Fri · Mon-Thu in Week 3'` (the file's own hyphen style). |
| X3 · CAN-W7 | `src/data/summer/cannon.ts`: Adventure Camp, Cannon Baseball, Golf, Busy Bees Active Adventures, Music Tech for Beginners | `dayLabel: 'Mon–Fri · Mon–Thu in Week 2'` (the file's en dash). Only rows whose own `desc` names the four-day week. |
| X4 · GD-W1 | `src/data/sportsPrograms/gaston-day.ts` :286 | "…not counted in the funnel, the sport bars, or the Power 4, Division I and all-levels Compare rows until the athlete signs. It is counted in Current seniors committed." |
| X4 · CAN-W8 | `src/data/sportsPrograms/cannon.ts` ~L308 | The same sentence in the plural ("these athletes sign. They are counted…"). |

**6. The rules.**

- **R13** in `scripts/check_consistency.mjs`, as Decisions describes. Add it to the header's RULES
  block, to `RULES`, and to the closing messages ("R1–R7 and R9–R14").
- **R14**, as Decisions describes, with the comment on why it is not the short-week price rule.
- **R8:** skip `all-commits-2426` in the `VALUE_METRICS` loop (a small `R8_SKIP_KEYS` set with a
  one-line comment), so the label's "College" no longer reads as a college count.
- Run `node scripts/check_consistency.mjs` on the fixed tree: R13 and R14 at 0.
- **Negative tests on a copy, each failing for its own message, then diffed back:**
  - R13: remove Country Day's new Girls Lacrosse row.
  - R14: revert one Charlotte Christian `dayLabel` to "Mon-Fri".
  - R8: run `--report` and confirm no institutions group lists an `all-commits-2426` member.
- Update `scripts/gen_data_schema.mjs` if it describes the rule list, then `npm run schema`.

**7. Restatement sweep, before any check.** Grep every changed value and its old form across that
school's fresh page dump, `metricValues.ts` (value, comment, note, qual), `financialAidReports.ts`,
the club and course modules, `artsMatrix.ts`, the faith modules and the school's records. That
covers: $21M / 82% / "honored", Morehead-Cain, Stevenson and the bold key, Bhandari Mehta, 754,
Global Leadership, 81% / 68%, five-star, 17–5 / 42–19 / .689, "underclassmen", "11 seasons",
"500-win", Best finish, "no music faculty" / "unpublished", "off campus", Seal of Biliteracy,
Kingdom Council, 76 / 23 / "largest block" / "76-club", "four of them in 2026", "twelve years",
"parents only, or the student too", "2024-25 Middle School Curriculum Guide" / 46, Student
Questionnaire, "K–8" on Trinity's enrichments, "Society", "of the 251", "of the 132", Mon-Fri /
Mon–Fri, and "on the Compare page until". Run `npm run dependents`. List each ID, with where each
new form was found and any old form left, in the Implementation notes.

**8. `.claude/skills/consistency-self-scan/settled.md`:** add to the R8 table Trinity Episcopal ·
camps · 21 / 38 / 8 / 13 / 3 / 83 · "83 is the Compare `summer-camps` cell, the sum of the five
rows". Replace Catholic's "clubs 76 / 15 / 23" row with the new category numbers, once a fresh
`--report` shows them, as "category subtotals of 61". Add no S-entry: no finding this round was
ruled "not a conflict".

**9. Ingest** the edited records through `ingest-source-material` (`/usr/bin/python3`). Restore
HEAD order in `schools.json` and put back date-only note changes, as consistency5 and 6 did. Then
`npm run schema`.

**10. Checks.** `npx tsc -b`, then `npm run build`, which stops at `check:live` until Phase 2, as
expected. Run each later gate on its own. Also run `check:consistency` (R13 and R14 at 0),
`check:cup`, `check:chrome` (`tables.program` and `sports.cup.headlineNeverTied` present in `en`,
awaiting nine), `check:cardlink`, `check:faithrows`, `check:schema`, `check:spelling`,
`check:flags` and `coverage:floor` (unchanged). Run the plain-language hook on every edited data
file.

**11. Browser (headless) and re-capture.**
- Check at 1280 and 360px, every card open:
  - Trinity's and Prep's Competitions & Student Leadership table ("Program");
  - Cannon's Cup headline;
  - the new title-table rows at Country Day, Davidson Day and Cannon;
  - Latin's Winning Record;
  - Catholic's Clubs cards and the Compare `us-organizations` cell;
  - Charlotte Christian's and Cannon's camp rows;
  - Providence Day's College Support cards and acceptance list.
- Run `npm run audit:mobile -- --all`, logged to a file.
- **Re-capture TRI-W2:** re-run `Clubs Section Redesign`'s capture command (design-sync.md) with
  `--extra charlotte-prep:student-clubs/competitions-and-student-leadership`, then
  `publish_files` → `read_file` → `design:verify` (✓ for every file).
- Update that file's capture command and its "Captured from" row in design-sync.md.

**→ STOP. `/implement` runs its adversarial review here (step 5b), then ends its turn for the
user's English review.**

### Phase 2 — Every other locale

1. **Merge `origin/main` and splice.** Splice by stamp into the nine prose work files
   (`es bn ht te fr fa it hi ar`, per `PROSE_TRANSLATED` in `src/lib/i18n.ts`). Take predecessors
   from this branch's work files only.
   - Paths move at: X1 (rows appended or inserted at three schools), CCHS-W1 (the club catalog
     and clusters rebuilt), CAR-W1 (MS electives added), COV-W1 (an ask removed), PD-W8 (a clause
     removed) and LAT-W1.
   - Run `.claude/plans/consistency3-data/path_replay.mjs` against a `git archive main` copy until
     every locale reads `TOTAL 0`, or reads only a never-extracted sport-name field, as round 6
     recorded.
2. **Translate the changed units**, per `.claude/docs/prose-translation-architecture.md` and each
   locale's rollout doc.
   - Use one agent per locale, each with the brief and validator rebuilt from consistency6's
     notes and the hard rules above.
   - Keep Latin's 48–20–1 and every record char for char. Use `←` between steps in RTL prose, and
     write money ranges in words in fa and ar.
   - Re-run the content extractor if `src/content` moved (the records edited in steps 3 and 9 do).
3. **Chrome keys:** add `tables.program` and `sports.cup.headlineNeverTied` to the nine other
   catalogs in `src/locales/` (`TRANSLATED` in `src/lib/i18n.ts`: es, bn, ht, te, fr, fa, it, hi,
   ar).
   - The tied headline must read naturally with a list of two seasons. `Intl.ListFormat` supplies
     the conjunction, so the template holds no "and".
   - Then `check:chrome` must show 0 awaiting.
4. **Ship and close.**
   - Open the PR with `--body-file`, as one squashed commit of the final tree on `origin/main`.
   - Squash-merge and move the checkout to `main`.
   - Close the plan and its INDEX row.
5. **Rescan:** `/implement` runs `consistency-self-scan` on merged `main` (its step 10). **Do not
   deploy.**

## Files touched

| File | Change |
|---|---|
| `src/data/collegeSupportPrograms/{providence-day,charlotte-christian}.ts` | PD-W1–W3, W5–W7; CC-W3 |
| `src/data/sportsPrograms/{providence-day,charlotte-latin,cannon,charlotte-catholic,charlotte-country-day,davidson-day,gaston-day}.ts` | PD-W8, LAT-W1, CAN-W2–W4, W6, W8, CCHS-W2, X1, X4 |
| `src/data/internationalTravel/{providence-day,charlotte-christian}.ts` | PD-W4, PD-W6, CC-W4 |
| `src/data/artsPrograms/{charlotte-christian,charlotte-catholic}.ts` | CC-W1, CCHS-W3 |
| `src/data/clubsPrograms/{charlotte-catholic,trinity-episcopal,charlotte-prep}.ts`, `src/data/clubCatalog.ts`, `src/data/clubClusters.ts`, `src/data/clubsProgram.ts` | CCHS-W1, TRI-W2 |
| `src/data/courseOfferings.ts` | CC-W5, CAR-W1 |
| `src/data/summer/{cannon,charlotte-country-day,charlotte-christian}.ts` | X2, X3 |
| `src/data/faithLife/covenant-day.ts`, `src/data/admissionsPrograms/hickory-grove-christian.ts`, `src/data/afterSchoolPrograms/trinity-episcopal.ts` | COV-W1, HG-W1, TRI-W1 |
| `src/data/metricValues.ts` | CCHS-W1 (`us-organizations`), PD-W6 qual |
| `src/lib/wellsFargoCup.ts`, `src/components/SportsProgram.tsx`, `src/components/ClubsProgram.tsx` | CAN-W5, TRI-W2 |
| `src/locales/*.json` (all ten) | `tables.program`, `sports.cup.headlineNeverTied` |
| `scripts/check_consistency.mjs`, `scripts/check_cup_ledger.mjs`, maybe `scripts/gen_data_schema.mjs` | R13, R14, R8 skip; `bestFinishSeasons` asserts |
| `.claude/skills/consistency-self-scan/settled.md` | two R8 rows |
| `.claude/docs/design-sync.md`; the design project's `Clubs Section Redesign.dc.html` | TRI-W2 design and re-capture |
| `source-material/**` (11 appended records, the HG append, step-3 appends), generated notes, `src/content`, `schools.json`, schema | research and ingest |
| `src/data/overlays/**` | Phase 2 |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` clean. `npm run build` passes up to the expected `check:live` stop, and each
      later gate exits 0 on its own.
- [ ] `check:consistency` 0 with R13 and R14 gated; each negative test fails for its own message
      and diffs back. `--report` shows no `all-commits-2426` member in any institutions group.
- [ ] `check:cup` (with the new `bestFinishSeasons` asserts), `check:chrome`, `check:cardlink`,
      `check:faithrows`, `check:schema`, `check:spelling`, `check:flags` all 0.
      `coverage:floor` unchanged.
- [ ] Fresh page dumps: each ID's new value shows and its old form is gone, Compare included
      (step 7's table complete).
- [ ] Plain-language hook clean on every edited file. Name screen on the diff, the records and
      `dist`: 0 real hits.
- [ ] Step 11's headless checks; `audit:mobile -- --all` 0 broken cards, 0 overflow.
- [ ] The design project's Clubs file verified ✓, and shows "Program" on the K–8 variant.

### Phase 2 — Locales

- [ ] `check:live`, `check:runtime`, `check:chrome` (0 awaiting), `check:dates`,
      `check:translations`, `check:sepdrift -- --lang <code>` for all nine, `check:digits`,
      `check_figures.py` per locale, `check:fr`, `check:hi`, `check:fa`, `check:bidi`,
      `i18n:leaks` per locale, and the path replay.
- [ ] `audit:daterender -- --all` and `audit:moneyrender -- --all --lang es --lang fr --lang it`
      (scripts and components changed, so full scope).
- [ ] A headless render probe: every changed unit on its page in all nine locales, plus Cannon's
      tied Cup headline and Trinity's and Prep's "Program" header in each locale (spot-check es
      and hi by eye).

## Risks

| Risk | Mitigation |
|---|---|
| Catholic's directory moves again, or the counts differ from the scan's 61 | Step 3 re-reads it; type today's counts and say so |
| PD's live bold set differs from ours at many colleges, not just Stevenson | Step 3 diffs it first and reports the count; the ruling covers the whole set |
| A Latin bar has no season record on the school's pages | Keep that bar's current basis, with a dev comment, and report it |
| Carmel's guide cannot be read in Chrome | The CAR-W1 fallback clause |
| R13 fires at a school no sweep reported (a ledger final the matrix lacks) | Hold it as a new finding: add the row from the official result, or report and ask |
| The tied headline reads badly in a locale | Phase 2 spot-check; the key is separate, so it can be reworded per locale |

## Open questions

- **CCHS-W2: tennis or football fall 2026 results cannot be confirmed.** **Default:** date the
  clause as the CCHS-W2 row says. Never type a count that has not been confirmed.
- **R13 on Catholic's NCHSAA card** (the published top only). **Default:** run it there; if it
  flags a row, treat it as a finding and report it rather than exempting the school.

## Implementation notes

Phase 1 built 2026-12-06 on `fix/consistency7` (commits `79de486a` research, `321a70b7` build,
`d407772d` design re-capture). Every outside value was re-opened the same day; where the scan's
own reading was from earlier the same day (Charlotte Christian's directory and Upper School
page, the Country Day and Davidson Day brackets, the PD endowment capture) it was inside the
7-day freshness window and was not fetched again.

### Deviations from the plan, and why

- **LAT-W1 moved four more bars, and the volleyball and field hockey cells.** The school's own
  schedule pages (clshawks.com, curl, HTTP 200) differ from MaxPreps on four of the six bars,
  not one: volleyball 58–17 (was 60–19), field hockey 48–20–1 (was 42–19), baseball 44–31 (was
  44–31–1; the school prints no tie), football 17–14 (was 17–15). Girls and boys basketball
  match. By the standing rule the school's figures win. The win % keeps the old formula,
  W ÷ (W + L) with ties left out (it reproduced every existing bar), and the bars stay highest
  first, so football (.548) now sits above boys basketball (.542). The volleyball '23–24 and
  '24–25 cells (12–9, 17–6), the field hockey '24–25 cell (15–9) and the volleyball season
  detail restate the same seasons, so they moved too, or the bar would no longer be the sum of
  its cells. **One caveat for the user:** the school's 2023 football page lists the Oct 27 game
  at Providence Day with no score, so its "2-7" counts nine games where MaxPreps counts ten.
  The ruling is applied as written; the bar carries a dev comment.
- **X2 · CCD-W2 says 70, not 72.** Country Day's 72 rows hold 70 distinct titles: two camps
  have a separate "· four-day week" row. So the intro reads "70 of the roughly 75 distinct camp
  titles are listed below, in 72 rows (two camps have a separate four-day-week row)". R3 now
  reads "of the roughly M" and folds a "· four-day week" row into its title, so it checks
  this (it would otherwise have matched neither intro, and the plan expected it to run).
- **X3 reached 7 more rows at Country Day.** R14 found seven Country Day camps whose own desc
  prices "the four-day weeks" ($230) under a "M–F" label (BUCS Soccer, Pickle Pros, Fun with
  Chess, Pop Vocals, Sports Spectacular, Ready Set Tumble, Kids Adventure Art). Each lists June
  15–18 or June 29–July 2, the two short weeks. They are the ruled X3 class, so they got the
  same fix, in the file's own shorthand: "M–F · M–Th in 4-day wks".
- **R14's trigger is "in the four-day …".** "In a four-day one" (Providence Day's Jewelry
  Workshop, whose only listed session is a five-day week) and "a four-day version runs …"
  (Trinity's STEM Champions, settled in round 6) describe a session the row does not list.
  Labels that already say so ("4-day wk", "4 days", "4 or 5 days") pass.
- **CCHS-W2 used the plan's default.** NCHSAA's women's tennis page last changed 2026-10-28,
  before the Oct 30–31 dual-team finals, and links only pre-tournament brackets; football's
  final is in December. So the headline dates the four: "79 state championships since 2000 —
  four in winter and spring 2026, then fall titles in girls golf and boys soccer." The two
  NCHSAA 2026 sources were added to the Winning Record card.
- **CAR-W1 read the live page, not the PDF.** The 2026–27 MS Electives guide renders in
  Chrome's viewer with no text layer. Its live HTML twin, "Electives - Middle School"
  (uREC_ID=587932), lists the same 2026–27 slate, and the standing rule prefers the live page.
  The rebuild was bigger than the plan's three rows: Pilates, Digital Photography, Dance
  Foundations, Life Skills, Sports Science, Problem Solvers, the generic STEM row, Food
  Traveler and Creative Writing are gone; Ignite the Sound, Musical Theatre, Learning CAD
  through Tinkercad, STEM - Computer Science for Innovators and Thinkers, Coding, the two Bible
  Study sections, Newspaper, STEM - Science of Technology and STEM - Medical Detectives are
  new. 46 → 47 MS courses (24 core + 23 electives). The core departments stay on the 2024-25
  guide (the live core page now links only the book), and the teaser says so. The card keeps
  one source link (the older curriculum page): `Division` has a single `sourceUrl`.
  check:matrices then failed the Compare arts claim "Digital Photography" as an MS course, so
  that MS cell went.
- **CCHS-W1 also moved the Compare clubs matrix.** check:matrices failed four Catholic club
  overrides naming clubs no longer listed; they now name the 2026–27 clubs. The catalog's 61
  notes are plain-language paraphrases of each club's own description (the hook flagged the
  school's long sentences), and the 27 clubs with no description yet say so. Affinity &
  Identity lists 7 groups (Spanish, Legacy, Morgan's Message, Alopecia and Food and Friends are
  off the directory). Mock Trial and Moot Court are a new row on Academic & Competitive.
- **PD-W6 wording.** Each card names the capstone, then says "The course catalog lists the
  capstone as Global Leadership (Advanced)." The plan's nested parenthetical made the GE
  headline and the Compare qual fail the plain-language hook.
- **PD-W3, the bold meaning (user, 2026-12-06, after the review).** Every place on Providence
  Day's College Support cards that explains the bolding now says it the live key's way: a bold
  college is one where more than one graduate from the Classes of 2023–2026, counted together,
  enrolled. That covers the headline, subhead, Ivy tile, list footer, Applicant's Edge, the
  "less selective" box, the Verdict line and the checklist ask.
- **Acceptance-list footer, all schools (user, 2026-12-06, after the review; a UX change the
  user asked for).** The word "bold" in every school's `collegesTotal` is now `**bold**`, and
  the footer renders through `RichText`, so it shows in bold (700). The live "N shown" count
  appears only while a filter or search narrows the list; unfiltered, the school's total says
  the same. Providence Day's footer dropped ", as the school's College Acceptances page marks
  it". Designed in `College Support Section Redesign.dc.html` first, built (`2a7887d7`),
  re-captured and verified ✓. **Phase 2:** each locale's `collegesTotal` translation must keep
  the `**…**` markers around its word for "bold".
- **Win-% bar periods, all schools (user, 2026-12-06, after the review; a UX change the user
  asked for).** `WinBar` gains a required `period` (`from`, `to`, `skip`, school years), so no bar
  can ship without one, and the card prints it under the sport: "2025–26 season", "2023–24 to
  2025–26 · 3 seasons", or the seasons themselves when one inside the run is left out. Tags keep
  only qualifiers (STATE, PEAK, CONFERENCE GAMES). All 38 bars at 9 schools were traced to the
  card's own cells, MaxPreps history or the school's pages (recorded under `## Method` in the
  PD, DD, Charlotte Christian and Carmel sports records). Designed in `Sports Section
  Redesign.dc.html` first, built (`47397483`), re-captured with `app-css` 2–4, all ✓. New chrome
  keys `sports.barPeriodOne`, `barPeriodSpan_*`, `barPeriodList_*` are en only until Phase 2; the
  period fields and Clubs' `honors.firstColumn` (an enum from TRI-W2 that the extractor flagged)
  are classified non-prose in `i18n_fields.mjs`. **Open for the user:** Davidson Day's five-season
  volleyball 111–33–2 includes 2025–26's 18–11, the computed figure the matrix cell dropped (MaxPreps
  lists 0-0; no school page publishes it). Providence Day's 2024–25 boys basketball is 24–7 on the
  card and 27-5 on MaxPreps. Carmel's 2020 boys soccer title (Nov 7, 2020, the 2020–21 season) sits
  in the matrix column headed "2019–20 finals".
- **Multi-season bars through 2025–26 (user, 2026-12-06).** Every bar summing more than one season
  now ends at the last full season. Two moved, from MaxPreps' per-season schedule pages read in
  Chrome (Davidson Day's own pages show only the current schedule): Davidson Day boys soccer adds
  2025–26's 8-13 (71–28–1, 2021–22 to 2025–26) and Providence Day girls soccer adds 2024–25's
  22-2-1 (64–7–3, all three seasons; that matrix cell carries 22–2–1 too). MaxPreps also prints
  Davidson Day volleyball's 2025–26 as 18-11, final included, so that figure is published after all:
  the matrix cell carries it again, cited, and the open item above about the five-season bar is
  closed. Charlotte Christian's "Football — Estep era" (2007–2022) is a coach's tenure and stays;
  the James-era bar beside it runs through 2025–26. Sports re-captured from `375d483b` ✓.
- **Three complete seasons on every bar (user, 2026-12-06).** Every sport's win-% bar at every
  school now sums at least 2023–24 to 2025–26 (Davidson Day's five-season runs end there too),
  ties counted half at every school (Latin field hockey .706 → .703). Highlight bars are kept after
  the three-season bars, each marked by a tag (STATE, PEAK) or, for the Estep era, its era name (the
  default applied, since the user did not choose):
  Davidson Day's 2019–20 peak, Carmel's 2020–21 and 2021–22 title seasons, Charlotte Christian's
  Estep era. Catholic's two single-season baseball bars merged into one; Covenant Day's softball bar
  is now overall (53–25–1), not conference-only. Sources: the school's own figure where published
  (Covenant Day's 2026 Spring Sports Highlights: softball 23-6, baseball 12-14, where MaxPreps says
  13-15), else MaxPreps history (curl) or per-season schedule pages (Chrome, for Carmel). The other
  schools' athletics sites embed only the current schedule (Carmel, Providence Day) or are not
  reachable (Cannon, Country Day and Charlotte Christian answer 403 and are not on Chrome's allowed
  list; Catholic's links no results). Every MaxPreps season that overlaps a figure on the card
  matches it, with two exceptions: Providence Day's 2024–25 boys basketball (24–7 on the card, 27-5
  on MaxPreps; the bar keeps the card's cells) and Covenant Day's 2025–26 baseball (the school's
  12–14, MaxPreps 13-15; the school's figure is used). Sports re-captured from `ac1e35ae` ✓.
- **PD-W3.** The live page's 178 bold against our 182: 1 added (Stevenson), 5 removed, 177
  unchanged. All eight Ivies and every less selective college the card names stay bold.
- **CAN-W6** went on the end of Cannon's matrix rather than mid-table, so no overlay path moves.
- **CCHS-W3 says "has taught", not "has led theatre".** The faculty page's sentence is "Mr.
  Riter has been teaching at Charlotte Catholic for 12 years", so the attributed clause keeps its
  verb: "Marcus Riter has taught at CCHS for twelve years, as his faculty page puts it."

### Restatement sweep (step 7)

Grepped in the fresh page dumps (built from the Phase 1 tree) and in `metricValues.ts`, the club
and course modules, `artsMatrix.ts`, `clubsMatrix.ts`, the faith modules and the records. "Old"
is what was searched for and is gone unless the row says otherwise.

| ID | new form found at | old form left |
|---|---|---|
| PD-W1 | College Support tile, chip, Verdict ("82% of seniors offered merit scholarships or academic honors") | none ("82% honored", "$21M+ in merit" gone) |
| PD-W2 | the four chips ("Class of 2025: …"), Verdict ("in the Class of 2025, …") | none |
| PD-W3 | header comment, headline, `collegesTotal`, the "less selective" box, verify flag; 178 `enrolling` rows | none ("one or more" only in the dev flag quoting the profile) |
| PD-W4 | Global Exposure ask; Source URLs record L119 | none |
| PD-W5 | College Support Verdict | none ("754 Upper Schoolers" gone; 754 left only in a dev flag) |
| PD-W6 | Global Exposure headline, College Support Lever 1, Compare `travel-credential` qual | none |
| PD-W7 | Applicant's Edge ("68% of Upper School teachers"), new verify flag, new source link | none ("81%" only in the dev flag) |
| PD-W8 | Sports pipeline text | none |
| LAT-W1 | matrix (19–5–1), bars (58–17, 48–20–1, 52–28, 44–31, 17–14, 45–38), volleyball detail, record L48/L59 | none (42–19, 60–19, 17–15, 44–31–1, 17–5, 13–11 gone) |
| CAN-W2/W3/W4/W8 | pipeline, coaching kicker and headline, roster note | none |
| CAN-W5 | Cup headline "Best finish: 4th in NCISAA 4A, in 2020–21 and 2023–24." | Compare `cup-best` qual unchanged by design |
| CC-W1 | Theatre, Music, Verdict headline and ask; directory source link on three cards | none ("anywhere on the school’s pages", "entirely unpublished" gone) |
| CC-W3/W4/W5 | Applicant's Edge; Global Exposure ask; MS electives teaser | none |
| CCHS-W1 | Affinity headline, subhead, umbrella, groups, three strips, count flag; Service tile (12); not-a-club flag; Club Catalog (61 rows, verdict, hint, source); clusters (Speech and Debate, STEM, new Mock Trial and Moot Court row); Applicant's Edge; Compare `us-organizations` value, comment and qual; Compare clubs matrix overrides | none ("76 clubs", "23 of the 76", "4 of 76", "76-club" gone) |
| CCHS-W2 | headline, girls golf and boys soccer 2026 cells and notes, two NCHSAA sources | none |
| CCHS-W3 | Theatre text and faculty line | none |
| COV-W1 | Faith verify note; ask removed | none |
| CAR-W1 | MS electives (three groups), teaser; Compare arts matrix (MS photography cell removed) | none ("2024-25 … Guide, which", Pilates, Dance Foundations, Food Traveler gone) |
| HG-W1 | Admissions records row | none |
| TRI-W1 | three enrichment rows ("—") | none |
| TRI-W2 | Trinity and Prep honors table header "Program"; Providence Day still "Society" | none |
| X1 | CCD Girls Lacrosse row; DD Girls Lacrosse and Boys Swimming rows and `didNotWin`; Cannon Girls Track & Field row | none |
| X2 | Cannon and Country Day camp intros | none ("76 of the 251", "72 of the 132" gone) |
| X3 | 8 Charlotte Christian, 5 Cannon and 7 Country Day day labels | none (R14 at 0) |
| X4 | Gaston Day and Cannon roster notes | none |

### Checks (Phase 1)

`npx tsc -b` clean. `npm run build` stops at `check:live`, as planned until Phase 2; every gate
before it passes (check:consistency with R13 and R14, check:cup with the two new
`bestFinishSeasons` asserts, check:matrices, check:faithrows, check:schema, check:spelling,
check:flags, check:seo), and each later gate passes on its own (check:chrome, check:runtime,
check:moneytext, check:dates, check:spans, check:news, check:photos, check:cardlink,
check:quals). `coverage:floor` unchanged (Davidson Day 34/46). Negative tests: removing
Country Day's Girls Lacrosse row fails R13 with two lines; reverting one Charlotte Christian
label fails R14; both files restored byte for byte. `--report`: no `all-commits-2426` member;
R8 48 → 41 groups. Plain-language hook clean on every edited data file. Name screen on the
diff: 0 new hits (two content-file matches are identical on `main`). Headless probe at 1280
and 360px over every changed card: all present, no overflow; `audit:mobile -- --all`: no
broken card, no overflow. Design: Clubs file designed first and re-captured from `321a70b7`,
`design:verify` ✓ both times.

check:metrics exits 1 on pre-existing findings only (news-board records, one podcast subtopic,
topic coverage gaps).

### Adversarial review 2026-12-06

Commit reviewed: `d407772d`. Closing-loop brief (`consistency-self-scan/review.md`), page dumps
from the Phase 1 build, no before-dump kept.

**Pass 1:** 8 found, 7 confirmed, 1 rejected, 7 fixed (developer picked all), 0 declined.

- #1 (R1) must-fix, Charlotte Christian Theatre: "the only theatre staff names found anywhere"
  beside a directory that lists two Theatre Teachers — fixed (attributed to the 2016 news post).
- #2 (R2) must-fix, Charlotte Catholic: "all but three list a meeting room", four don't — fixed
  ("all but four").
- #3 (R3) should-fix, Carmel: audition, PE-uniform and instrument-fitting details on the new
  electives were not in the record — fixed (the page's lines added verbatim to the record).
- #4 (R5) should-fix, R14 case-insensitive Thursday test — fixed (case-sensitive; negative test).
- #5 (R4) should-fix, Implementation notes lacked the step-7 table and the CCHS-W3 wording note —
  fixed.
- #6 (R7) should-fix, outside scope, Davidson Day volleyball '25–26 "18–11" computed from the
  bracket — fixed (no record).
- #7 (R6) minor, outside scope, Charlotte Christian "Winterim / January Term" beside a Feb–Mar
  headline — fixed differently: "January Term" is the transcript's credit name, so it is
  attributed ("Winterim (the transcript’s January Term credit)") rather than dropped.
- R8 rejected: the Latin football caveat is a code comment no parent sees, and the bars have no
  flag field.

**Pass 2** (fix diff `d407772d..eb722213`): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.

- #1 (R1) minor: R14 still read a capitalized "Through" or "The" as Thursday — fixed
  (`/\bTh(?:u|urs)?\b|\b4\b|\bfour\b/`; "Mon–Fri · Through July 2" now fails R14).
- #2 (R2) minor: the Davidson Day Cup Standings record still said the 18–11 holds — fixed (dated
  Method line).

**Fixed, not re-reviewed:** pass 2's two fixes (the R14 regex and the Davidson Day record line).
**Open:** the reviewer could not determine whether Davidson Day's five-year volleyball bar
(111–33–2) counts 2025–26 with the old 18–11; no record lists the seasons it sums, and no figure
on the page contradicts it now.

### Extra adversarial review 2026-12-06 (requested by the developer)

After the two standard passes, the developer asked for one more over everything added since
(`113c46c5..HEAD`: the bold footer, the filtered count, bar periods, bars through 2025–26 and three
seasons on every bar). One fresh reviewer, the closing-loop brief scoped to that diff, fresh dumps.
5 found, 5 confirmed, 0 rejected, 5 fixed (developer picked all), 0 declined.

- #1 (R1) must-fix, Providence Day: the girls soccer season note still said no source confirmed
  2024–25 beside the new 22–2–1 — fixed (the note now gives 22–2–1 and the 1–0 OT final).
- #2 (R2) should-fix: the research notes and this plan said every MaxPreps overlap matches; PD's
  2024–25 boys basketball and Covenant Day's 2025–26 baseball do not — fixed (both named).
- #3 (R3) should-fix, Carmel: the 2020–21 soccer bar sat beside a "2019–20 finals" column; the
  columns group finals by calendar year — fixed (re-headed "2019 & 2020 finals", "2021 & 2022
  finals", "2023 to 2026 finals").
- #4 (R4) should-fix: the new MaxPreps figures were not in Show sources at seven schools — fixed
  (20 links added, plus Covenant Day's highlights page).
- #5 (R5) minor: "kept and tagged" did not fit the untagged Estep bar — fixed (note reworded).

Open (not a finding): whether Carmel's 2021–22 26–3 is a full-season record; its season note has
called it "regular-season" since before this round. **Fixed, not re-reviewed:** all five fixes.
Sports re-captured from `cf00f499` ✓.

### Win-% bars capped at three seasons (user, 2026-12-06)

Every cumulative bar is now the last three complete seasons, 2023–24 to 2025–26, and no more:
Davidson Day volleyball 66–19–2 (.770, was 111–33–2 over five) and boys soccer 42–20 (.677, was
71–28–1 over five). Charlotte Christian's Estep-era bar (2007–2022) could not be capped, so it was
removed (his 138–42 stays on the coaching card); the James-era bar is now plain "Football", which
also closes the `bars[].program` row of CLAUDE.md's partly-open defect table. Single-season highlight
bars (Davidson Day's 2019–20 peak, Carmel's two title seasons) are not cumulative and stay. Neither
school is in the Sports design file, so no re-capture was needed. Not re-reviewed.


### Phase 2 (2026-12-06, nine locales)

**Method.** `origin/main` had not moved, so there was nothing to merge. `i18n_splice_work.mjs`
spliced a fresh extract of all 14 topics into the nine work files by stamp: per locale 16,852
units kept byte for byte, 180 new (179 translatable plus the one legitimately empty
`financial-aid-report` unit, `811c9dc5`), 193 obsolete dropped, the same set in all nine. 172 of
the 180 were paired with the reviewed translation they replace, read from this branch's committed
work files by `at` path. The other eight took sibling renderings. Nine translator agents, one per
locale, worked from a brief carrying the student-name rule and the figure, arrow, `**`, bidi and
quote rules, checked by a validator (figures and `$` amounts verbatim, `**` pairs, arrows, native
script, bidi controls, length ratio) to 0 FAIL. Each `collegesTotal` keeps its `**…**` around the
locale's word for "bold". `src/content` needed no work: `check:live` verified all 45 content blocks.
Chrome: `tables.program`, `sports.cup.headlineNeverTied`, `sports.barPeriodOne` and the
`barPeriodSpan_*` / `barPeriodList_*` plurals added to the nine catalogs (ar with all six plural
forms). The only keys still absent are the en-only `sports.cup.place_ordinal_*` plural forms, which
those languages never use.

**Deviations.**

- **ar and fa, Providence Day scholarships:** the validator forced the digits in "18th" (ar
  "رقم 18", fa "18مین"), in ar's "two … ROTC awards" ("2 من منح") and a `←` arrow. All were restored
  to the reviewed predecessor wording: الثامن عشر / هجدهمین, the ar dual منحتا, and `→`, because the
  arrow sits between two Latin names, where it displays left to right. These are five of the 14
  `check:digits` items.
- **hi, Catholic catalog:** "one-to-one friendships" had become "1:1". It now reads एक-से-एक.
- **The other nine `check:digits` items** render "sixth-grade" / "eighth-grade" as a grade number
  (fr, hi, te), the accepted rewording class.
- **The path replay prints TOTAL 16 in every locale,** not 0. All 16 are never-extracted name
  fields that the replay flags only because the same English is translated at another path:
  15 sport names in `record.bars[].program` and `record.rows[].program`, and Catholic's
  `catalog.clubs[12].name` ("Speech and Debate", translated as a cluster name). This is the
  convention round 6 recorded.

**Verified on the final tree:** `npx tsc -b` clean; `npm run build` passes every gate, `check:live`
included. `check:runtime`, `check:chrome`, `check:dates`, `check:translations`, `check:fr`,
`check:hi`, `check:fa`, `check:bidi`, `check:moneytext`, `check:currency`, `check:money`,
`check:cardlink` and `check:consistency` all 0. `check:sepdrift` 0 drifted in all nine.
`check_figures.py` intact in all nine. `check:digits` 14 to review, all explained above.
`i18n:leaks`: this round's units flag only kept names (the club-name list, "Class of 2025:
QuestBridge Scholar → Stanford" in the four locales whose shipped list keeps "Class of 2026" in
English, and fr's "13 clubs", which is French). `check_work_integrity`: only splice-shaped items
(33 per locale: row counts, re-stamped and replaced units), 0 foreign-script entries; no two
locales share a translation. `audit:moneyrender -- --all` (es, fr, it): 0. `audit:daterender --
--all` (nine locales): 0. Headless render probe: 1,605 placements found plus all 18 Compare quals
(with Catholic and Providence Day selected). The misses are all non-defects: dev-only verify flags
(absent in English too), card teasers (in the DOM, hidden while the card is open) and CSS-uppercased
kickers and headers. Cannon's tied Cup headline and Trinity's and Prep's "Program" header render in
every locale.

**For the next round (found by the translators, English left as approved).**

- Charlotte Catholic: Robotics is in room 512 (cluster and catalog), while the Collegiate Athletics
  Recruiting Society, under the same advisor, is in 517, the room Robotics used to list. Worth one
  look against the directory.
- Davidson Day's `record.rows[8].note`: "behind Trinity School of Durham and Chapel Hill’s 341.5"
  reads at first like two schools.
