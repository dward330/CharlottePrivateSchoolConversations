---
name: wizardnospoilers
title: Start Here wizard — no hint of the results while a parent is answering
status: implemented
phases: 1
created: 2026-12-30
branch: feat/wizardnospoilers
prs: [685]
---

# Start Here wizard — no hint of the results while a parent is answering

## Goal

Every question screen of the wizard ends with a strip: "13 of 14 schools fit your must-haves so far",
beside a badge for each school, crossed out once an answer rules it out. The user wants it gone (2026-12-30):
it spoils the results early, and it lets a parent change answers to get a school they already have in mind.
It works when no question screen, in any language, shows anything that depends on the answers so far except
the parent's own answers.

## Context

The wizard is at `/start/` (plans [`startherewizard`](startherewizard.md),
[`startshowmore`](startshowmore.md), [`wizardtuning`](wizardtuning.md), all merged). Read *Start Here wizard*
in `CLAUDE.md` first.

- **The strip** is the `Running` component at the bottom of `src/components/start/QuestionStep.tsx`
  (line 109 on), rendered once, after the question `<section>`. All 11 or 22 questions use `QuestionStep`,
  the ordering step included, so one removal clears every screen.
- **Only `Running` uses these in that file:** the `mustHaves` and `brandOf` imports. `ratedTopics`, from the
  same import line as `mustHaves`, is still needed. After the removal `mustHaves` is called only inside
  `src/lib/startMatch.ts` (line 430).
- **CSS**, in `src/index.css` from line 7519: the comment `/* schools still in the running */`, then
  `.wz-running`, `.wz-running-text`, `.wz-strip`, `.wz-b` and `.wz-b.is-out`. **`.wz-b` and `.wz-b.is-out` stay**:
  `ResultsView.tsx` line 184 draws the badges of the left-out schools with them. (`.wz-stripe` near line 7201
  is the home page banner and is unrelated.)
- **Text**: the `wizard.running` block (`all_*`, `some`, `badgeOut`) in each of the ten `src/locales/*.json`
  files. No other code reads it. Plural forms differ by language, so remove the whole block, not named keys.
- **No script looks at the strip.** `check:wizard`, `audit:pageviews` and `audit:mobile` never query `.wz-running`.

## Decisions

- **The strip goes completely**, count and badges. A count with no badges still lets someone test answers.
- **It stays gone after "Change my answers"** on the results page. One rule for every question screen.
- **Counts over the whole roster stay**: the schools per area on the area question, the faith and non-faith
  counts, and the number of schools with bus routes. They are the same whatever the parent answered, so they
  reveal nothing about the results.
- **The results page does not change.** It still names every school left out, with the reason.
- **No new live region for screen readers.** The strip's sentence had `role="status"`, but `StartHere.tsx`
  already moves focus to each new question's heading.
- **No build check.** A line in `CLAUDE.md` holds the rule. A check could only look for this one component by name.
- **Single phase**: it adds no user-facing text. It only deletes text, from all ten languages at once.

## Approvals needed

**None.** The user asked for this change directly. The merge needs no approval, but the deploy is the user's call.

## Out of scope

- Hiding the answers in the page address. They live in the hash by design ("We do not save your answers"), so
  someone can still finish the quiz, read the results and answer again.
- The questions, the matching, the scoring and the results page.
- Older plans that describe the strip. They are the record of what shipped then.

## Steps

*Single-phase: adds no user-facing text.*

1. **Design it first.** Run the Claude artifacts tools' `list_files` on the design project (slug
   `61c27c59-5840-4642-8db0-3a225d662262`). If that fails, stop and ask the user to reconnect the Claude artifacts
   connector. Then take the strip out of the three pages that show a question: *Start Here Wizard - Question*,
   *- Order* and *- School Size*. Leave the prototype in `archive/` alone.
2. **Remove the component** in `src/components/start/QuestionStep.tsx`: the `<Running … />` line, the `Running`
   function and its comment, the `brandOf` import, and `mustHaves` from the `startMatch.ts` import. Change the
   comment above `QuestionStep` ("…and the schools still in the running") to say it shows the progress and the
   answers, and nothing about the results, because that would spoil them and make the quiz easy to game.
3. **Stop exporting `mustHaves`** in `src/lib/startMatch.ts`, since only that file calls it now.
4. **Remove the CSS** in `src/index.css`: `.wz-running`, `.wz-running-text` and `.wz-strip`. Keep `.wz-b` and
   `.wz-b.is-out`, and change the comment above them to `/* a school's badge on the results */`.
5. **Remove `wizard.running`** from all ten files in `src/locales/` (`ar bn en es fa fr hi ht it te`). Every file
   survives a `json.load` and `json.dumps(ensure_ascii=False, indent=2)` round trip plus a final newline
   unchanged (tested 2026-12-30), so a short Python script gives a clean diff.
6. **Record the rule in `CLAUDE.md`**, under *Start Here wizard*. "Seven rules travel with it" becomes "Eight
   rules", and this joins the paragraph: "**No question screen hints at the results** (user, 2026-12-30, plan
   `wizardnospoilers`): no count of schools that still fit, no badges, nothing that changes with the answers so
   far. A count over the whole roster is fine."
7. **Verify** (below).
8. **Re-capture the three design pages** from the built app, after `/implement`'s review, with the routes in
   `.claude/docs/design-sync.md` (*Start Here Wizard - Question / Order / School Size*): `design:capture`, then
   `publish_files`, then `design:verify`. The CSS chunks change this time, so publish each `app-css/` chunk
   whose hash moved. Update `As Built - Index.md` in the project and the *Index* table in `design-sync.md`.

No skill or command changes, so `SKILLS.md` and the Skills Guide stay as they are.

## Files touched

| File | Change |
|---|---|
| `src/components/start/QuestionStep.tsx` | edit: remove `Running` and its two imports |
| `src/lib/startMatch.ts` | edit: `mustHaves` is no longer exported |
| `src/index.css` | edit: remove three rules, keep the badge rules |
| `src/locales/*.json` (10 files) | edit: remove `wizard.running` |
| `CLAUDE.md` | edit: the eighth wizard rule |
| `.claude/docs/design-sync.md` | edit: the re-capture record |

## Verification

- [ ] `npx tsc -b`: clean
- [ ] `grep -rnE "wz-running|wz-strip\b|running\.(all|some|badgeOut)" src`: nothing
- [ ] `grep -c '"running": {' src/locales/*.json`: 0 in all ten
- [ ] `npm run build`: passes, `check:wizard` and `check:chrome` included
- [ ] With `npx vite preview` running, `npm run audit:mobile -- --site-only`: passes. The CSS and component edits
      would otherwise widen it to every school page, and only the wizard's code changed.
- [ ] `npm run audit:pageviews`: passes
- [ ] In a real browser, in English and in one right-to-left language (`?lang=ar`), wide and at 390px:
  - [ ] Quick, from the first question to the results: nothing below the answer card on any question, including
        after the age, faith and tuition answers
  - [ ] Thorough, the ordering step: the same
  - [ ] "Change my answers" from the results: the same
  - [ ] Results with a school left out
        (`/start/#v=1&mode=quick&at=results&grade=lower&faith=secular&budget=30000`): the crossed-out badges in
        the left-out list look as they did before

## Risks

| Risk | Mitigation |
|---|---|
| Removing `.wz-b` with the strip breaks the badges on the results page | Step 4 keeps it, and the last browser check looks at them |

## Open questions

None.

## Implementation notes

Built as planned on 2026-12-30, with one change of wording. Step 6 gives the rule as "nothing that changes with
the answers so far". `CLAUDE.md` says "nothing else that changes with the answers so far, except the parent's own
answers shown back to them", because the chosen tile, the progress bar and the ordering step do show the parent's
own answers, as the Goal allows.

Verification: `tsc -b` and `npm run build` pass, the two greps are clean, `audit:mobile -- --site-only` and
`audit:pageviews` pass, and a real Chrome walk-through in English and Arabic at 1280 and 390px found nothing below
the answer card on any Quick question, the size question, the ordering step or after "Change my answers". The
left-out badges on the results page look as they did.

`design-sync.md` also says now that each wizard page has its own `--refs` caption, which "the same flags" had hidden.

### Adversarial review 2026-12-30

- **Pass 1** (at `99a670b4`): 1 found, 1 confirmed, 0 rejected, 1 fixed, 0 declined.
  - #1, minor: the new `CLAUDE.md` rule had no exception for the parent's own answers. Fixed.
- **Pass 2** (on the pass-1 fix): 1 found, 0 confirmed, 1 rejected.
  - #1, minor: the plan did not yet record the changed wording. Rejected: this section is where it is recorded, and
    it is written after the last pass.
- **Pass 3**: skipped, because pass 2 led to no fix.
