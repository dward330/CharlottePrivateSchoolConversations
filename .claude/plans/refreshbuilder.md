---
name: refreshbuilder
title: /summer-refresh offers the Summer Schedule Builder to a school that does not have it yet
status: implemented
phases: 1
created: 2026-12-22
branch: feat/refresh-builder
prs: [621]
---

# /summer-refresh offers the Schedule Builder to a school without it

## Goal

Today `/summer-refresh` rolls or corrects a school's whole Summer Programs area. For a school
without the Summer Schedule Builder, it only *mentions* in its report that the school looks
like a candidate (`.claude/skills/summer-refresh/SKILL.md` L270–272). The user asked
(2026-12-22) for an **option to add the builder in the same run**:

- run `/summer-schedule-builder`'s go / no-go on the slate the refresh has just read;
- **on a GO**, fold the builder into the same plan brief;
- **on a NO-GO**, record why in the research record and the brief, so the next run starts from
  it.

Success: a `/summer-refresh` run on a school without the builder asks whether to assess it,
scores it by `/summer-schedule-builder`'s rules, and either hands `/plan` one brief that
carries both the refresh and the builder, or records a dated NO-GO. Every register that
describes the two skills says so: `SKILLS.md`, the Skills Guide artifact and `CLAUDE.md`.

## Context

### The two skills today

- **`.claude/skills/summer-refresh/SKILL.md`** (597 lines). Flow: Step 0 Chrome → 1 survey →
  2 read the app → 3 live pages, census and season → **4 the season question** → 5 transcribe
  or diff → 6 every surface → 7 dropped-fact walk → 8 records → 9 report then `/plan` as
  `<short slug>summerrefresh`, plus `--all`, *Special cases*, *Traps* and *Related*.
  - *Division of labor* (L50–53): "`/summer-schedule-builder` only adds the builder to a school
    that lacks it."
  - Step 4's last paragraph (L270–272) is the line this plan replaces: "For a non-builder
    school, the shape check does not apply. When a non-builder school's new season looks like
    a builder candidate (every row priced, week-long sessions), say so in the report as a
    suggestion for `/summer-schedule-builder`, and nothing more."
  - Step 5, with no differences: "say so in one line … and stop. There is nothing to plan."
  - Step 9's Phase 1 lines include "**No NEW flag** for a refresh".
  - Its front-matter `description` names neither the builder option nor the assessment.
- **`.claude/skills/summer-schedule-builder/SKILL.md`** (376 lines).
  - Step 1 gate: refuse a school with no catalog or Cost Planner; send a school that **already
    has** the builder to `/summer-refresh`.
  - Step 3: transcription rules.
  - Step 4: the eight-row shape table.
  - Step 5: score and GO / GO with engine work / NO-GO.
  - Step 6: the record.
  - Step 7: the `/plan` brief. Items 2–10 are the builder's fields, `scheduleBuilder`, the
    add-on ids, the NEW flag, `audit:summerbuilder`, engine work, checks and docs.
  - `/summer-refresh` Step 5 already transcribes by this skill's Step 3 rules, so a roll's
    record holds most of what the builder needs.
- `node --experimental-strip-types .claude/skills/summer-refresh/survey.mjs --school <slug>`
  already prints whether the school has a Cost Planner and a Schedule Builder. It needs no
  change.

### The worked example: Charlotte Prep, 2026-12-22

During `/implement prepsummerrefresh` (a roll from 2026 to 2027 with no builder), the user
asked for the builder to be included if Prep scored a GO. It scored **NO-GO**:

- **Fits:**
  - 45 of 45 priced rows have weeks, hours and a price.
  - All 7 weeks have explicit camp days.
  - Weekly care comes with a published $20 combined discount.
  - There is one camp-day frame.
- **Gaps:**
  - **Grades:** 0 of 45 grade labels fit the builder's grade model. Rising Primary sits below
    TK = −1, "MK" is not a token, and current-or-rising is unknown.
  - **Nike** is listed by age in a grade-listed slate.
  - **Care:** the $52 four-day-week care rate needs a short-week care price.
  - **Lunch** is included-only, but the engine's `'fullDayOrHalves'` rule requires an option to
    sell.
  - **Registration:** no fee is published.
  - **Ages don't help:** only starting ages are published.

The assessment is recorded as a dated Method entry in
`source-material/summer-programs/charlotte-prep/Charlotte Preparatory School - Summer
Programs - Camp Catalog.md` and in `.claude/plans/prepsummerrefresh.md`'s Implementation notes.
Both are on branch `feat/prep-summer-refresh`, which may not be merged when this plan is built.
This plan writes that pattern into the skill.

### Registers that describe the two skills

- **`.claude/SKILLS.md`:**
  - At-a-glance row L29 (`summer-refresh`) and L36 (`summer-schedule-builder`).
  - The family paragraph around L68–71.
  - The `summer-refresh` section L497–560, with its step table and *Deliberately cannot*.
  - The `summer-schedule-builder` section from L944, with its `updated` log and step table
    row 1 at L974.
  - Header "**23 active** · 0 retired · Last updated **2026-12-21**" at L10.
  - The artifact procedure, *Maintaining this index* (L1431–1460).
- **`.claude/docs/skills-guide.html`:**
  - the `/summer-refresh` entry (L140–148);
  - the `/summer-schedule-builder` entry (L253–261);
  - the footer date, "current as of December 21, 2026", at L341.

  It is republished to <https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>.
- **`CLAUDE.md`:**
  - "### Refreshing a school's summer — `/summer-refresh`" (from L524);
  - "### Summer Schedule Builder card — `/summer-schedule-builder`" (from L442; L481 reads "A
    school that already has the builder is refreshed by `/summer-refresh`.").

### Nearest precedent

`.claude/plans/summerrefresh.md` (PRs #617, #618) created `/summer-refresh` and updated the same
registers. Its step 8 is the artifact republish method (`get_artifact` → `read_artifact` →
`edit_version`, never a new artifact). Follow it.

## Decisions

- **A new "Step 4b — The builder question", not a renumbering.** — `/summer-schedule-builder`,
  `SKILLS.md` and older plans cite `/summer-refresh` Steps 6 and 9 by number.
- **When it applies:** the school has a `catalog` and a `costPlanner` but no `scheduleBuilder`
  (the survey says which). It also needs the season the cards will show after this run to be
  one the builder may be built on: the coming summer, or the newest published up to two summers
  back, the rule both skills share.
  - **So it is not offered when the user picks "Wait" while the next season is posted.**
    `/summer-schedule-builder` never builds on a past season once the coming one is posted.
    The report says the builder can be assessed when the roll happens.
  - Schools with no Cost Planner (Charlotte Catholic, Hickory Grove) never reach it.
- **It is asked, never assumed.** One `AskUserQuestion`: "Assess the Schedule Builder too
  (Recommended)" / "Skip the builder". — The user asked for an *option*. The assessment costs
  a deeper read: block hours per session, the lunch rule verbatim, the fee basis, `ageAsOf`.
- **It applies to all three outcomes.** In a season roll and a same-season correction it is
  asked after the season question. In the **no-differences** outcome it replaces "one line and
  stop":
  - the one line still prints;
  - the builder question follows;
  - on a skip or a NO-GO the run ends there, with the NO-GO recorded;
  - on an included GO, the plan is builder-only.
- **The assessment is `/summer-schedule-builder` Steps 3–5 by reference**, run on the slate
  this refresh read, with no second transcription. Step 4b lists only the extra facts the
  builder needs beyond a refresh:
  - every session's camp days and each row's block per session;
  - the lunch rule verbatim and every lunch option;
  - the registration fee and its basis;
  - short-week care rates;
  - the date age is counted on.
- **After the score:**
  - **GO:** ask "Include the builder in this plan (Recommended)" / "Leave it out".
  - **GO with engine work:** ask "Include with engine work" (it then needs the UX-design gate
    and the design project first, per `/summer-schedule-builder` Step 4) / "Leave it out".
  - **NO-GO:** no question. Record it and report it plainly.
- **A NO-GO is recorded, not only reported.** Write a dated
  `### Schedule Builder assessment <YYYY-MM-DD> (/summer-refresh): NO-GO` entry under the
  record's `## Method`. It lists what fits, each gap with its shape-table row and what would
  turn it into a GO. The brief carries it too, so the plan's notes do. — Prep's run showed
  that a reported-only verdict is lost by the next window.
- **An included GO is one plan.** The brief adds `/summer-schedule-builder` Step 7 items 2–10
  by reference. This is the shape of the Providence Day, Charlotte Christian and Charlotte
  Latin plans, which rolled the season inside a builder plan.
  - **Plan name:** `<slug>schedulebuilder` when the builder is included (that skill's
    convention), `<short slug>summerrefresh` otherwise.
  - **Two Step 9 lines change for an included builder:** the **NEW flag** (a `card` entry for
    `scheduleBuilder` in `src/data/newContent.ts` is added, the one exception to "No NEW flag
    for a refresh"), and the checks gain `test:summerbuilder`,
    `audit:summerbuilder -- --school <slug>` and a print preview.
- **`/summer-schedule-builder` stays** as the entry point when no refresh is wanted. Its Step 1
  gate is unchanged. Its intro and Step 1 gain one sentence: `/summer-refresh` also offers the
  builder during a refresh (its Step 4b).
- **No change to `survey.mjs` or `--all` mode.** — The survey already reports
  `scheduleBuilder`, and `--all` plans nothing.
- **Single-phase — adds no user-facing app text.** It changes skill docs, registers and a
  Claude artifact the user reads, not the app.

## Approvals needed

None. This is a skill-doc change. It adds no card, row or app UI.

## Out of scope

- Building the builder for any school, Charlotte Prep included (NO-GO, 2026-12-22).
- Engine changes for Prep's gaps (grade floor, short-week care, an included-only lunch rule).
- `survey.mjs` and `/summer-refresh --all`.
- The example line in `summer-refresh/SKILL.md` that quotes Prep's 2026 Financial Aid range,
  "$175 to $600 a week (2026)" (surface 7). It belongs to plan `prepsummerrefresh`'s
  follow-up. **Exception:** if `prepsummerrefresh` has merged by the time this plan is built,
  update it to "$265 to $545 a week (2027)" here, since the line would then be wrong.
- Deploying.

## Steps

Single-phase — adds no user-facing app text.

1. **Branch.** `feat/refresh-builder` already exists with this plan committed on it.
   - `git checkout feat/refresh-builder`, then `git rebase main`.
   - If `prepsummerrefresh` merged first, `.claude/plans/INDEX.md` conflicts where both
     branches appended a row: keep both rows, Prep's first.
2. **`summer-refresh/SKILL.md` — front matter `description`.** After the sentence about the
   three outcomes, add one: for a school without the Summer Schedule Builder, it offers to
   assess the builder on the same slate, folds it into the plan on a GO, and records a NO-GO
   in the research record.
3. **`summer-refresh/SKILL.md` — *Division of labor* (L50–53).** Rewrite it to say three
   things:
   - this skill also offers the builder to a school without it (Step 4b), using
     `/summer-schedule-builder` Steps 3–5 by reference;
   - `/summer-schedule-builder` remains the entry point when no refresh is wanted;
   - a school that already has the builder is refreshed here, as today.
4. **`summer-refresh/SKILL.md` — replace Step 4's last paragraph (L270–272)** with: "For a
   school without the builder, Step 4b asks whether to assess it." Keep the first sentence's
   point: the shape check of option 3 is for builder schools.
5. **`summer-refresh/SKILL.md` — add `## Step 4b — The builder question`** between Step 4 and
   Step 5, carrying the Decisions above:
   - **When it applies:** catalog + planner, no builder, an allowed season. It is not offered
     after "Wait" while the next season is posted.
   - **The ask:** assess / skip.
   - **The extra facts to read in Step 3** (or now, in Chrome, if Step 3 is already done):
     every session's camp days, block per session, lunch rule verbatim and its options, fee and
     basis, short-week care rates, `ageAsOf`.
   - **Scoring:** by `/summer-schedule-builder` Steps 4–5. Print its counts and each shape row
     fits / gap.
   - **The three outcomes:** the GO question, the GO-with-engine-work question with the UX
     gate, and NO-GO recorded with no question.
   - **The worked example:** Charlotte Prep, 2026-12-22. Name its six gaps in one sentence and
     cite plan `prepsummerrefresh`.
6. **`summer-refresh/SKILL.md` — Step 5's no-differences paragraph.** Change "and stop" to:
   "…and stop, unless Step 4b applies: then ask the builder question; skip or NO-GO ends the
   run (with the NO-GO recorded), an included GO plans the builder alone."
7. **`summer-refresh/SKILL.md` — Step 8 (Records).** Add a bullet: a builder assessment, GO or
   NO-GO, gets a dated `### Schedule Builder assessment <YYYY-MM-DD> (/summer-refresh): <verdict>`
   entry under `## Method`. On an included GO the record must also carry every builder field
   `/summer-schedule-builder` Step 6 lists, such as session days and block hours.
8. **`summer-refresh/SKILL.md` — Step 9.**
   - **Report:** add item "7. **The builder assessment**, when Step 4b ran: the counts, each
     shape row, the verdict and the user's call."
   - **Plan name:** `<slug>schedulebuilder` when the builder is included.
   - **Phase 1 lines:** when the builder is included, append `/summer-schedule-builder` Step 7
     items 2–10 by reference. Amend "**No NEW flag** for a refresh" to name the one exception
     (the builder's `card` entry in `src/data/newContent.ts`). Add `test:summerbuilder`,
     `audit:summerbuilder -- --school <slug>` and a print preview to the checks for that case.
9. **`summer-refresh/SKILL.md` — *Traps*.** Add one, from Prep (plan `prepsummerrefresh`): a
   builder verdict that is only reported is lost by the next window, so a NO-GO goes in the
   record's Method. Name its gaps in one line.
10. **`summer-refresh/SKILL.md` — *Related*.** Reword the `/summer-schedule-builder` bullet:
    this skill now offers the builder too (Step 4b), and that skill is the entry point
    without a refresh.
11. **`summer-schedule-builder/SKILL.md`.** One sentence in the intro, after the flow line, and
    one in Step 1 after the gate list: "`/summer-refresh` also offers the builder to a school
    without it during a refresh (its Step 4b), using this skill's Steps 3–5." Its `description`
    is unchanged.
12. **`.claude/SKILLS.md`:**
    - **At-a-glance row L29:** add "or the builder for a school without it" before
      "→ refresh plan".
    - **The `summer-refresh` section:**
      - add `· updated 2026-12-22 (Step 4b: offers the Schedule Builder to a school without
        it, folds a GO into the plan and records a NO-GO, plan refreshbuilder)` to its path
        line;
      - add a **4b** row to the step table;
      - add an item to the step 9 row;
      - extend "Use it when" with the builder case;
      - add "include the builder or decide a GO without the user" to *Deliberately cannot*.
    - **The `summer-schedule-builder` section:** prepend `updated 2026-12-22 (/summer-refresh
      now offers the builder during a refresh, plan refreshbuilder; earlier: …)` to its update
      log, keeping the earlier log text, and add the same sentence to step-table row 1.
    - **Header L10:** "Last updated **2026-12-22**". The counter stays 23.
13. **Skills Guide artifact:**
    - **Edit `.claude/docs/skills-guide.html`:**
      - the `/summer-refresh` entry: add a sentence to *Run it when* (it offers to add the
        Schedule Builder to a school without it) and one to *It produces* (on a go, the builder
        joins the same plan; on a no-go, the reasons go in the research record);
      - the `/summer-schedule-builder` entry: one sentence in *Run it when* saying
        `/summer-refresh` can offer it too;
      - the footer: "current as of December 22, 2026". The count stays twenty-three.
    - **Republish:**
      - `mcp__claude-artifacts__get_artifact` on
        `https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV` for the slug, the live version and
        its read mode;
      - `read_artifact`;
      - the same edits with `edit_version`, with the base version from the read and
        `shared_live` if the read mode requires it.

      Never create a new artifact. If the artifacts tools are unavailable, stop and ask the
      user to reconnect the Claude artifacts connector.
14. **`CLAUDE.md`:**
    - In "### Refreshing a school's summer — `/summer-refresh`", after the three-outcomes
      sentence, add: "For a school without the Summer Schedule Builder it offers to assess the
      builder on the same slate: a GO joins the same plan, and a NO-GO is recorded in the
      research record (Charlotte Prep, 2026-12-22)."
    - In "### Summer Schedule Builder card", extend L481: "A school that already has the
      builder is refreshed by `/summer-refresh`, which also offers the builder to a school
      without it."
15. **Cross-reference sweep.** Run `grep -n "Step 4b\|nothing more\|suggestion for"
    .claude/skills/summer-refresh/SKILL.md .claude/skills/summer-schedule-builder/SKILL.md
    .claude/SKILLS.md CLAUDE.md`. "and nothing more" must be gone. Every "Step 4b" must point
    at the new section, and every `/summer-refresh Step N` cited by the other skill must still
    name the same step.
16. **Commit, PR, merge** per the git standard: explicit paths only, `--body-file`, squash.
    Then flip this plan to `implemented` and its `INDEX.md` row to *Implemented* with the PR
    link.

## Files touched

| File | Change |
|---|---|
| `.claude/skills/summer-refresh/SKILL.md` | description, Division of labor, Step 4 tail, new Step 4b, Step 5, Step 8, Step 9, a trap, Related |
| `.claude/skills/summer-schedule-builder/SKILL.md` | one sentence in the intro, one in Step 1 |
| `.claude/SKILLS.md` | two sections, glance row, header date |
| `.claude/docs/skills-guide.html` | two entries, footer date (republished to the artifact) |
| `CLAUDE.md` | two sentences |
| `.claude/plans/refreshbuilder.md`, `.claude/plans/INDEX.md` | status and PR |

## Verification

- [ ] `grep -c "## Step 4b" .claude/skills/summer-refresh/SKILL.md` = 1, and the section sits
      between `## Step 4` and `## Step 5`.
- [ ] `grep -n "and nothing more" .claude/skills/summer-refresh/SKILL.md` finds nothing.
- [ ] `ls .claude/skills/*/SKILL.md .claude/commands/*.md | wc -l` = 23 = the SKILLS.md counter
      = "twenty-three" in the guide's lede and footer.
- [ ] `mcp__claude-artifacts__read_artifact` on the guide shows the new `/summer-refresh`
      sentences and "December 22, 2026", and its live version is the one `edit_version`
      returned.
- [ ] The step 15 cross-reference sweep is clean.
- [ ] A read-through of Step 4b against `/summer-schedule-builder` Steps 3–7. Every step
      number it cites names the right section, and its outcomes match Step 5's GO / GO with
      engine work / NO-GO definitions.
- [ ] `git diff --name-only main...HEAD` lists only the files above.

## Risks

| Risk | Mitigation |
|---|---|
| Step 4b drifts from `/summer-schedule-builder`'s rules as that skill changes | It cites Steps 3–7 by reference and restates only the extra facts to read |
| A builder offered on a season about to be replaced | Not offered after "Wait" while the next season is posted (Decisions) |
| The `INDEX.md` conflict with `prepsummerrefresh` | Step 1: keep both rows |

## Implementation notes

### Build (2026-12-22)

- **Built in the planning window**, at the user's request (`/implement refreshbuilder` right
  after `/plan`).
- **Beyond the steps:**
  - the skill's flow line names the builder question;
  - the `SKILLS.md` family paragraph (around L68), listed in Context but in no step, says
    summer-refresh offers the builder (review pass 1, #7).
- **Changed from the plan (review pass 1, #3):**
  - the builder question is asked once, in Step 4b, whatever Step 5 finds, not after the
    one line of a no-differences run;
  - the extra facts are read as part of this skill's Step 3 reading;
  - the score comes at the end of Step 5, because it counts the slate Step 5 transcribes or
    diffs.
- **Changed from the plan (review pass 1, #5):** Prep's example names five gaps plus a separate
  line on why listing by age does not help, not "six gaps". It matches Prep's record.
- **Added after review pass 2 (#4):** a no-differences run that ends with a NO-GO or "Leave it
  out" writes a record but no plan. The report names the uncommitted record, which goes in with
  the next summer plan for that school or in a records-only PR.
- **The Prep references are not on `main` yet.** Step 4b's worked example, the new trap and
  `CLAUDE.md`'s summer-refresh paragraph cite plan `prepsummerrefresh` and Prep's record Method
  entry. Both live on
  `feat/prep-summer-refresh`, unmerged when this shipped (its Phase 2 translation is pending).
  They resolve once that plan merges; nothing here depends on them.
- **Prep's Financial Aid example line** in the skill (surface 7, "$175 to $600 a week (2026)")
  was left as is: `prepsummerrefresh` had not merged (Out of scope).
- **Skills Guide artifact** updated in place with `edit_version`, from version
  `1797867713-30f8` to `1797944456-85de`.

### Adversarial review 2026-12-22

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (commit `11e30d77`) | 8 | 8 | 0 | 8 | 0 |
| 2 (fixes `11e30d77..10832bc4`) | 4 | 4 | 0 | 4 | 0 |
| 3 (fixes `10832bc4..780c57f3`) | 2 | 2 | 0 | 2 | 0 |
| 4 (fixes `780c57f3..089af215`) | 0 | 0 | 0 | 0 | 0 |

- P1 #1 (must-fix) fixed: Step 9's "one line and stop" names the builder-only exception.
- P1 #2 (should-fix) fixed: the SKILLS.md Step 5 row carries the exception.
- P1 #3 (should-fix) fixed: 4b asks once and reads the extra facts in this skill's Step 3 reading; the score moved to the end of Step 5.
- P1 #4 (minor) fixed: a note records the Prep references that are not on `main`.
- P1 #5 (minor) fixed: the example and the trap both name five gaps plus the starting-ages reason.
- P1 #6 (minor) fixed: CLAUDE.md cites `prepsummerrefresh` for Prep's example.
- P1 #7 (minor) fixed: the SKILLS.md family paragraph names the builder offer.
- P1 #8 (minor) fixed: Step 8 cites builder Step 6's sections, Step 3's block per session and the Transcription entry.
- P2 #1 (should-fix) fixed: these notes record the two changes from the plan.
- P2 #2 (minor) fixed: the SKILLS.md 4b and 5 rows match the scoring order.
- P2 #3 (minor) fixed: the unmerged-references note includes CLAUDE.md.
- P2 #4 (minor) fixed: when no plan follows, the report names the uncommitted record.
- P3 #1 (should-fix) fixed: Step 9's no-differences line gives the builder verdict and the record's path.
- P3 #2 (minor) fixed: the SKILLS.md Step 5 row says "included after a GO".
- Pass 4 noted, and did not raise, a gap that was already on `main`: a no-differences run that
  skips Step 4b can still write a Re-verification entry with no plan to commit it. That is left
  for a later change.
