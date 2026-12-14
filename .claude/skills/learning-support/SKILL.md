---
name: learning-support
description: >
  Build a school's Learning Support & Student Services research area (slug
  `learning-support`) from the school's OWN live website. Asks which school if not given,
  then researches the school's pages itself in two passes (a broad sweep, then a targeted
  pass on what the first could not find), counts only what is live on the school's site
  today, scores how much of the six-card section could be filled, and says plainly whether
  there is enough for a healthy section (go / no-go). On a go it hands off to /plan;
  /implement follows as usual. There is no deep-research prompt and no PDF (retired
  2026-12-14). Use when the user types /learning-support, or asks for "a learning support
  section for <school>", "research <school>'s learning support", "add <school> to Learning
  Support", or attaches a learning-support research PDF (read as a list of leads only).
  Charlotte Country Day is the depth reference; the go/no-go bar is computed from the
  thinnest school already shipped. This skill writes ONLY source-material and the plan
  (via /plan), never app code.
---

# /learning-support — from the school's own site to a Learning Support plan

The repeatable version of what built Hickory Grove Christian's section
(`.claude/plans/learningsupport.md`, 2026-10-20). The flow is **ask the school → first
pass over its live site → second pass on the gaps → research file + go/no-go → `/plan` →
`/implement`**.

**No deep-research PDF** (user, 2026-12-14: "lets update the skill then to skip the pdf
part going forward"). Until then, step 1 handed the user a prompt for Claude deep research
and step 2 verified the PDF that came back. Every PDF fact had to be re-checked against the
live site anyway, and the PDFs' mistakes cost a round of corrections each time. The skill
now does the research itself, the way `/faith-life` always has. If the user attaches a PDF
anyway, treat it as a list of leads for the first pass, never as a source.

**Two references, each for what it shows best** (user decision, 2026-10-25; in force
since Charlotte Country Day shipped in PR #368, replacing the 2026-10-24 Cannon split).
Their shape, tone and depth are the model; their facts are not.

- **Charlotte Country Day (`src/data/learningSupport/charlotte-country-day.ts`) is the
  depth reference**, the section a new build should match. It is the fullest section:
  24 rendered service rows (18 published), four stat tiles, six testing entries, 40 staff
  with directory emails, 13 questions, and a written eligibility policy quoted in all
  three cells. **It is also the fee-row reference**: `IH_FEE` rows built from published
  per-session rates ($82 for a 45-minute Lower School session, $85 a session above).
  **Caveat:** its counts reflect how much that school publishes. The rule is *fill every
  field the school publishes*, never "match CCD's counts"; a school with 9 published staff
  lists 9.
- **Hickory Grove Christian (`src/data/learningSupport/hickory-grove-christian.ts`) is
  the reference for one pattern CCD lacks**: the `[[504|…]]` / `[[iep|…]]` glossary
  markers for a school that names those plans (CCD's pages use neither term). Copy those
  from Hickory Grove when the new school has them.
- **The GO/NO-GO bar is neither of them by name.** It is computed from the *thinnest*
  shipped school (step 5), the same way `/add-school` calibrates its floor. Build to the
  richest school and gate on the thinnest.

## Hard constraints

- **This skill writes no app code.** Its outputs are one
  `source-material/learning-support/<slug>/<School> - Learning Support - Official Site Research.md`
  file and a `/plan` handoff.
- **Official school sources only** (user rule, 2026-10-20). A fact reaches the app only
  when it is confirmed on the school's own site, a PDF that site hosts or links, or its own
  job posting. **No third-party evidence**, even tagged: the Charlotte Speech and Hearing
  Center screening listing in the original design was dropped for exactly this reason.
- **Live pages decide; archives are leads** (user, 2026-10-26). Charlotte Latin's first
  build (plan `latinlearning`) drew its detail from Wayback copies of removed pages and a
  superseded handbook, and the user dropped it: "if this data is not current and just from
  2023 lets remove this for latin". A parent reads the section as current policy. So a
  Wayback copy, a removed page or a superseded document is an `ARCHIVE-ONLY` lead: it can
  point you to where a fact lives now, but it never counts toward the go/no-go and never
  becomes a row.
- **This school only.** No cohort comparisons, no state-funding content (ESA+,
  Opportunity Scholarship), no public-district evaluation route (`src/data/learningSupport/README.md`).
- **NOT STATED is a finding, not a failure.** An unmentioned service renders a dashed
  NOT STATED chip. "Not offered" is written only when the school says so, and then the
  row is `EXCLUDED` and stays out of the matrix.
- **No student is named**, including in research files. Staff are named as the school
  names them.
- **Compare: a new school owes its sixteen cells** (plan `lscompare`, 2026-12-07). The
  area is on Compare as sixteen `ls-*` rows. The plan this skill hands to `/plan` must
  draft the new school's sixteen cells from its cards: each service cell is the card code
  as a word, Named staff is the staff count, School counselors is the counselors tile, and
  the fee row is Yes or None listed. **No fee amount, ever**, in a cell, sub-line or
  tooltip. `npm run check:lsrows` fails the build until the cells exist and match, and
  Phase 2 re-splices `metric-values` for the new units. "This school only" governs the
  school page; Compare is the one side-by-side view.

## Step 0 — which school

1. **If no school was given, ask**, with its city and state, in one message. If it is not
   in `src/data/schools.json`, adding the school is `/add-school`'s job; offer to run it
   first. If `src/data/learningSupport/<slug>.ts` already exists, say so and ask whether
   this is a refresh.
2. **Check `.claude/plans/INDEX.md` for an earlier plan for this school**, including an
   abandoned one, and read why it ended. Charlotte Latin's `latinlearning` was abandoned on
   currency, with its build kept on `feat/latinlearning`: a re-run must say what has
   changed on the live site since.
3. **Confirm the domain** from `homepageUrl` in `src/data/brands.ts` and by opening the
   home page. **If curl gets a 403**, it is usually a Cloudflare challenge: the pages must
   be read in the user's Chrome through the Claude in Chrome extension. If the extension is
   not connected, ask the user to turn it on before starting (memory
   `use-chrome-extension-for-site-checks`).

## Step 1 — read the live contract

- `src/data/learningSupport.ts`: the **live** `LEARNING_SUPPORT_CARDS`, the types,
  `LearningCode`, `LEARNING_NEEDS`. Never list cards from memory.
- `src/data/learningSupport/README.md`: the data rules.
- **Every file in `src/data/learningSupport/`** (the shipped schools, keyed in
  `PROGRAMS`): Charlotte Country Day for depth, fee rows and the standard service-row
  set, Hickory Grove for glossary markers. Both use source labels in the form `'<domain> — <page>'`.
- `src/locales/en.json` → `cards.learning-support.*` and `learning.*`: look for chrome
  that names one school. It must stay neutral.

## Step 2 — first pass: the broad sweep

Follow Part A of [`research-brief.md`](research-brief.md). Read it fresh every run. It
holds the rules for both passes, how to fetch (curl, Chrome for challenged sites, PDFs
rendered as images, Finalsite directory emails), the pages to cover and the record format.

The pass may be given to a subagent. If it is, paste the brief's "Rules for both passes"
and "How to fetch" into its prompt, including the student-name rule: the agent has no
other context. Check what it brings back against the raw downloads yourself.

What matters most here:

- **Check the site's own navigation for a renamed program.** A 404 is a reason to look for
  the new page, never a finding.
- **Download every fee-schedule PDF** the program page links, `pdftotext -layout` it, *and*
  render it (`pdftoppm -png`) and look at it.
- **Every named person's email as the school's own directory publishes it**, on Who
  You'll Work With and on the Therapy card (`therapy.people`) alike (user rule,
  2026-10-25). Never build an address from a name pattern.

## Step 3 — second pass: the gaps

Follow Part B of the brief. Take every "Not found", "Could not read", `INFERENCE:` and
`ARCHIVE-ONLY` item from the first pass and try to close it from **live** official pages.
Append the results, with a verdict per gap and a corrections list, to the same file. Then
re-check at least twelve quotes against the raw downloads.

## Step 4 — map the findings onto the cards

Map the verified facts onto the six cards and the Services-at-a-Glance rows. Start from
Charlotte Country Day's 24-row set, which is Hickory Grove's plus "Early identification
(JK–2)"; Cannon's extra "Academic Labs (9–12)" is a program only it runs. Add a row only
for a service the school genuinely offers that none of the shipped files names. Give each
row its code, need tags, the exact quoted wording and its source id.

## Step 5 — score the coverage: the go / no-go

Print this table in the conversation, **always with counts beside percentages**. Count
**live** facts only; `ARCHIVE-ONLY` items appear in a separate line, never in a count:

| Card | What this school can fill (verified only) | Status |
|---|---|---|
| Can They Serve My Child? | eligible / plan / scope cells verified: n of 3 | at standard / below / omitted |
| Services at a Glance | **published rows** (any code except NS): n of N; NS rows: m | … |
| Therapy & Related Services | always renders (the gap is the finding) | — |
| Testing & Evaluation | entries about **identifying a need** (screening, evaluation, intake): n. Admission tests do not count | … |
| Who You'll Work With | named staff: n | … |
| Ask the School | questions: one per gap or inconsistency | — |

**The bar is the thinnest shipped school, computed rather than remembered.** At run
time, count the published service rows (any rendered code except `NS`; `EXCLUDED` is not
rendered) in **every** file in `src/data/learningSupport/`, and take the **lowest**. Name
that school in the verdict. Do not trust a number written here. As of 2026-12-07 the
thinnest is Providence Day, 10 published of 24 rendered rows, 15 staff; the
richest is Charlotte Country Day, 18 of 24, 40 staff. So test 3 needs 5. The bar does not rise just because a richer
school ships, and it falls if a thinner one does.
The verdict:

- **GO** when *all four* hold:
  1. the school has a **live** official page naming a learning-support program or service;
  2. at least **2 of the 3** eligibility cells are verified, one of them being who is
     eligible or how a 504/IEP is handled;
  3. published service rows are **at least half of the thinnest shipped school's count**
     (rounded up);
  4. at least **one named staff member** or one published fee.
- **NO-GO** otherwise. Say which test failed, with counts. A thin section would be a
  page of NOT STATED chips, and that is worse than no section. If archive-only material
  would have cleared the bar, say so plainly: it does not count, but it tells the user
  what to watch for if the school republishes.
- **Before a NO-GO, offer one deeper pass** if the two passes left a likely place unread
  (a handbook PDF behind a hub tile, the course catalog, the careers archive, a renamed
  page found through its archived copy). A deep pass that confirms the gaps is a useful
  result: report it and stop. Never soften a no-go.

The NOT STATED rule still holds on a GO: a gap renders as a chip, never as a blank.

## Step 6 — ask only what is the user's to decide (one AskUserQuestion round)

- **Proceed?** Present GO/NO-GO with the table. On a GO the default is to proceed.
- **Material that fits no card.** Propose a new shared card: what it holds, how much
  verified data supports it, and why no existing card fits. **A new card needs the
  user's explicit approval** (CLAUDE.md UX standard), and is designed in the design
  project before it is built.
- **The section colours.** Default: the school's own two brand colours from its official
  site or logo, as `colors.brand` (the darker; it carries ink and fills) and
  `colors.gold` (the accent; rules and badges only). Confirm the hex values with the
  user.

## Step 7 — hand off to `/plan`

On a GO, invoke the `plan` skill with a brief carrying everything a fresh window needs:
- the slug and the research file;
- the coverage table from step 5 and the GO verdict with its counts;
- the user's decisions, quoted with their date as the approval record;
- the service-row mapping, with each row's code, need tags and the exact quoted wording;
- the colours;
- every item from the second pass's corrections list and every conflict between the
  school's own pages;
- the hard constraints above.

The plan must be **two-phase** (English first, then the nine locales), must splice work
files for the new school rather than re-extracting (memory
`splice-not-reextract-for-new-school`), and needs no UX approval for the six existing
cards (the Hickory Grove handoff approved them). `/plan` asks for the plan name and ends
with the `/implement <name>` handoff. **Do not commit** the source files; `/implement`
commits them on its branch.

## Step 8 — `/implement`

The normal flow: branch, ingest, write `src/data/learningSupport/<slug>.ts`, register it
in `PROGRAMS`, build, browser-check at desktop and 390px with every card open, stop for
the English review, translate, PR, merge. **Never deploy** unless the user asks at that
moment.

## Deliberately cannot

- Count a Wayback copy, a removed page or a superseded document toward the go/no-go.
- Edit `src/**`, locale catalogs or any generated file.
- Render a fact the research file does not mark live.
- Use a third-party page as evidence of a school service.
- Add a card without the user's approval in step 6.
