---
name: seniorsonly
title: /athlete-commits gets a `--seniors-only` flag that checks the current senior class alone and skips the three past seasons
status: implemented
phases: 1
created: 2027-01-01
branch: feat/athlete-commits-seniors-only
prs: [697]
---

# `/athlete-commits <school> --seniors-only`

## Goal

Let the user run `/athlete-commits <school> --seniors-only` to refresh only the current senior
class's college commitments: the `'27` rows on the school's College Pipeline card and its
*Current seniors committed* Compare cell. The run does not pull the three past seasons or
re-check any graduate. Without the flag the skill works exactly as it does today. Done when the
skill says, step by step, what the flag changes, and the two skill indexes describe it.

## Context

Single-phase: it edits a skill and its documentation. It adds no user-facing text.

- The skill is one file, `.claude/skills/athlete-commits/SKILL.md` (372 lines, no scripts). It
  has no flags today.
- **The content mostly exists.** Step 3 has a subsection, *The current-senior pass (feeds
  `seniors-committed`)*, with timing, source order and evidence grading from the 2026-11-08
  sweep (plan `seniorsrow`). Step 0 already says a pass can be one or the other ("Say which pass
  you are running"). What is missing is a way to ask for that pass alone, and what every other
  step does when it is. Steps 2, 5, 6 and 7 are written only for the full run: three past seasons
  of MaxPreps, funnel deltas, rebuilding the window file, the five prose fields.
- **Flag precedents:** `/site-recheck --links-only` (a *Mode* bullet in its Step 1 plus a
  *Links-only mode* section), `/admissions-refresh --all` and `/summer-refresh --all`. Follow that
  shape: a mode bullet in Step 1 and one section for the mode. No skill uses `argument-hint`.
- **The data a seniors run moves**, per school:
  - `source-material/sports/<slug>/<School> - Sports - College Commitments Class of 2027.md`, which
    exists for all 12 high schools. Its *Leads* table is where the next run starts.
  - the `'27` rows in `pipeline.roster[]` of `src/data/sportsPrograms/<slug>.ts`. In all six schools
    that have any (Cannon, Providence Day, Charlotte Catholic, Charlotte Christian, Charlotte
    Latin, Gaston Day) they are the **last** block of the array.
  - the `seniors-committed` cell in `src/data/metricValues.ts`. `check:consistency` R1b fails the
    build unless it equals the number of `'27` rows.
- **Trap 1: the class year is hardcoded.** `CURRENT_SENIOR_CLASS = "'27"` in `src/lib/pipeline.ts`
  is the only class kept out of the funnel, the bars and the three window rows, and
  `scripts/check_consistency.mjs` (rule R2) repeats the literal `"'27"`. The skill's own formula
  (month ≥ 7 → year + 1) makes the senior class 2028 from July 2027. A `'28` row added before the
  window rolls would be counted as a graduate everywhere. The skill's window-roll instructions do
  not mention either place.
- **Trap 2: "until they sign" goes wrong after a signing day.** The `rosterNote` on the cards says
  the `'27` rows are "public verbal commitments" that are not counted "until those athletes sign".
  The code leaves them out by class, so they stay out until the class graduates and the window
  rolls. A seniors run after a signing wave is exactly when a listed athlete has signed and that
  sentence becomes false.
- **Two stale lines in the same file:** Step 1 says Gaston Day has no `pipeline` card (it has one
  since plan `gastondaycommits`), and Step 7 says current seniors' rows lead the data. They are
  last in every file; the card does the sorting.

## Decisions

- **The flag is `--seniors-only`**, accepted before or after the school. It matches
  `--links-only`, and it says what is left out.
- **One school per run, as today.** With no school the skill asks. The statewide lists name every
  school at once, so the report may mention another school's name hit, but the run records and
  plans only the one asked for.
- **The flag is never assumed.** "Check this year's seniors at Cannon" in plain words counts as
  the flag. A plain `/athlete-commits cannon` is the full run.
- **Existing rows and leads are checked first, then new names.** Athletes change their minds, so a
  seniors run can lower the count as well as raise it.
- **Chrome is still asked for, but the run can go on without it.** Many of the schools' own sites
  refuse scripted fetches, and those hold the signing-day posts. LaxNumbers needs Chrome too. If
  the user declines, each blocked source is listed as **unchecked**, never as "none found".
- **Graduates found by accident are leads, not work.** Name them in the report, suggest a full
  run, and leave the window rows alone.
- **A run that finds nothing still leaves a dated sweep entry**, and hands over a one-phase,
  record-only plan, because the record is tracked and ingested and must land through a PR.
- **The plan it hands off is named `<slug>seniors`**, so it cannot overwrite a `<slug>commits`
  plan. If that name is taken, add the month: `<slug>seniorsapr`.
- **No change to `/add-school`.** A new school needs the full run. `CLAUDE.md` does not describe
  this skill's steps, so it does not change either.

## Approvals needed

None for the skill. The Skills Guide artifact is private and its update is a standing rule.

## Out of scope

- Running the skill on any school, and any edit under `src/` or `source-material/`.
- An `--all` sweep of every school's seniors.
- Rolling the window to 2025–2027. It is due from 1 June 2027 as its own plan.
- Rewording the live `rosterNote` sentences. The next seniors run does it where an athlete has signed.

## Steps

1. **Branch** `feat/athlete-commits-seniors-only` from a freshly pulled `main`. Carry over the
   uncommitted `.claude/plans/seniorsonly.md` and `INDEX.md`.

2. **Description** (`SKILL.md` front matter). Add one sentence: "`--seniors-only` checks just the
   current senior class (the card's current-senior rows and the `seniors-committed` Compare row)
   and skips the three past seasons." Add trigger phrases: "check this year's seniors at
   <school>", "have any <school> seniors committed".
   Keep the existing phrases.

3. **Step 0.** Replace the paragraph that begins "Chrome is required for a graduate refresh and
   optional for the current-senior pass" with the Chrome decision above: ask for it in both modes;
   required for the full run; with `--seniors-only`, continue without it if the user says so and
   list each blocked source as unchecked. Keep the fact that current seniors have no college roster.

4. **Step 1.** Add a **Mode** paragraph after the school question: `--seniors-only` runs the
   *Seniors-only mode* section; otherwise the full run; say which one is running. Then, in the
   same step:
   - replace "(Gaston Day today)" with wording that names no school;
   - in the window-roll instructions, add `CURRENT_SENIOR_CLASS` in `src/lib/pipeline.ts` and the
     `"'27"` literal in `scripts/check_consistency.mjs` to the list of things the roll changes.

5. **Step 7.** Correct the row order: current seniors are the last block of `roster[]`, and the
   card sorts newest class first. Graduates stay P4 → … → Other within a class.

6. **New section `## Seniors-only mode`**, after Step 7 and before *Wording for row notes and
   cell tips* (which becomes `##` so it still reads as applying to both modes). Open with the
   command, one sentence on what it is for, and when to run it: after each signing wave
   (mid-November, early February, late April). Then this table, each row pointing to the full
   step instead of repeating it:

   | Step | With `--seniors-only` |
   |---|---|
   | 0 | Ask for Chrome; may continue without it |
   | 1 | Same school checks. Read only the class file, the card's current-senior rows, `rosterNote` and the `seniors-committed` cell. Run the window check and the **class guard** |
   | 2 | **Current season only**, every varsity sport: the school's own team pages, then MaxPreps' current-season roster. Pull no past season. The roster proves the athlete is a senior there this year |
   | 3 | Re-check every listed row and every lead first. Then run *The current-senior pass*: statewide lists, then the school's own signing posts. Skip college rosters and the RealGM graduate list |
   | 4 | Same vocabulary |
   | 5 | Report new, changed (verbal → signed, switched college), removed, leads, none found and unchecked, and `seniors-committed` before → after. No funnel or window deltas: they cannot move |
   | 6 | Extend only the `College Commitments Class of <year>.md` file, with a dated sweep entry. Do not rebuild the 2024–2026 file, the roster cross-reference or the dossier note |
   | 7 | `/plan` as `<slug>seniors` with the narrower brief below |

   Below the table, write these rules in full:
   - **Class guard.** Work out the senior class with Step 1's formula and compare it with
     `CURRENT_SENIOR_CLASS`. If they differ, the window has not rolled: save the record, tell the
     user the roll comes first, and do not hand off a card change, because the new rows would count
     as graduates. From 1 June to 30 June the two match but the class has graduated, so say the
     roll is due.
   - **What replaces the graduate test.** The athlete is on the school's current roster as a
     senior. A junior is left out. An athlete who has left the school comes off the card.
   - **A changed mind.** If an athlete decommits or switches, the row is changed or removed, the
     count follows, and the old entry stays in the class file with the date and source.
   - **Signed is still uncounted.** A signed senior stays in the current-senior block until the
     window rolls. If any listed athlete has signed, the brief rewrites the `rosterNote` sentence
     to say the rows are public commitments, not counted until the class graduates. That changes
     prose, so that plan is two-phase.
   - **Graduates found by accident**, and **a run that finds nothing**: as in Decisions.
   - **The brief to `/plan`:** the verification table; the exact rows, added at the end of
     `roster[]` so no other row's translation path moves; any row removed; `sources[]` additions;
     the `seniors-committed` value and its trailing comment; the ingest step; and the window
     check's result. It states that the funnel, the bars, `headline`, `subhead`, `funnelNote`,
     `realityCheck` and the three window cells do not change. It is two-phase only if prose or a
     new sport or conference string changes.

7. **Re-read the whole `SKILL.md`** once for contradictions between the two modes. In particular,
   the *Hard constraints* and Step 2's "three past seasons" must read as the full run's, and the
   student-name rules must still bind both.

8. **`.claude/SKILLS.md`**, section `athlete-commits`: add the `updated` entry (date, plan
   `seniorsonly`), a short **`--seniors-only`** paragraph after the step table, and the new trigger
   under *Use it when*. Update the At-a-glance row's text to mention the flag. The counter does not
   change.

9. **`.claude/docs/skills-guide.html`**, the `/athlete-commits` card (about line 193): show the
   command as `/athlete-commits &lt;school&gt; [--seniors-only]`, say in the job line or *Run it
   when* that the flag checks only this year's seniors and suits the weeks after each signing wave,
   and update the footer date. The count stays twenty-four.

10. **Republish the Skills Guide** to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV> by the
    procedure in `SKILLS.md` under *Maintaining this index*: read the live page, apply the same
    edits with `edit_version`, and never create a new artifact. On 2027-01-01 its slug was
    `003a96c7-eb36-4e35-b148-8abf375cdf42`, shared with the owner only; read the version fresh.

11. **Verify, commit, PR.** Stage explicit paths, use `--body-file`, squash-merge, pull `main`, and
    flip this plan and its index row. Do not deploy; nothing here reaches the site.

## Files touched

| File | Change |
|---|---|
| `.claude/skills/athlete-commits/SKILL.md` | flag, mode section, Chrome paragraph, three corrections |
| `.claude/SKILLS.md` | section and At-a-glance row |
| `.claude/docs/skills-guide.html` | the skill's card and the footer date; republished |
| `.claude/plans/seniorsonly.md`, `.claude/plans/INDEX.md` | status |

## Verification

- [x] `git diff --stat main` lists only the files above.
- [x] `grep -n -- "--seniors-only" .claude/skills/athlete-commits/SKILL.md .claude/SKILLS.md .claude/docs/skills-guide.html`
      hits all three files.
- [x] `grep -n "Gaston Day today" .claude/skills/athlete-commits/SKILL.md` finds nothing.
- [x] `npm run check:addschool` passes (it reads every skill folder).
- [x] Dry read, no web requests: follow the skill for `/athlete-commits cannon --seniors-only`. It
      must lead to the Class of 2027 file, six `'27` rows, a cell of `6`, only current-season
      rosters, one file to write and the plan name `cannonseniors`. Repeat it with a pretend date of
      15 August 2027: the class guard must stop the card change.
- [x] Dry read for `/athlete-commits cannon` with no flag: same steps as before this plan.
- [x] The live Skills Guide shows the new text after republishing.

A full `npm run build` is not needed: no file it reads changes, apart from what
`check:addschool` covers.

## Open questions

- Should a later version sweep every school's seniors at once? **Default:** no; add it if the
  one-school runs prove repetitive.

## Implementation notes

Built as planned, with two corrections to the brief in step 6, both found while building:

- **The card's prose can change.** The plan had the brief state that `headline`, `subhead`,
  `funnelNote` and `realityCheck` do not change. Cannon's `subhead` counts its current seniors and
  names their colleges, and a second Cannon Sports card names one of them. The brief now lists every
  sentence on the school's page that restates the seniors. A school's first current-senior row also
  needs a `rosterNote` sentence, which six schools do not have today.
- **One phase still means overlay work.** Each row's `sport` and each Compare value is a
  translation unit looked up by position, so even a run with no new wording splices and rebuilds
  `sports` and `metric-values` in all nine locales.

Also changed for consistency: the hard constraint on verbal commitments no longer says a row stays
uncounted "until they sign".

### Adversarial review 2027-01-01

Pass 1: 8 found, 7 confirmed, 7 fixed, 0 declined, 1 rejected. Pass 2, on those fixes: 2 found,
2 confirmed, 2 fixed. Pass 3, on the pass-2 fixes: nothing found. Pass 4 skipped: nothing changed
after pass 3. Nothing is open.

- Pass 1 #1 (must-fix), `SKILLS.md` called Chrome both required and optional: fixed.
- Pass 1 #2, the mode never sent a run to LaxNumbers or SwimSwam: fixed.
- Pass 1 #3, the class guard was wrong in June after a roll: fixed, the guard now has three cases.
- Pass 1 #4, the senior pass said to search and write files for every school: fixed.
- Pass 1 #5, the live Skills Guide was not republished: rejected, it was waiting for final wording.
  Republished and read back the same day.
- Pass 1 #6, both guides left out the card sentences that can change: fixed.
- Pass 1 #7, "extend" the class file when a new class has none: fixed, "write or extend".
- Pass 1 #8, the "not yet signed" code comment goes stale on a signing: fixed, in the brief.
- Pass 2 #1, `SKILLS.md` still said the pass searches for every school: fixed.
- Pass 2 #2, `SKILLS.md` left out the guard's June case: fixed.
