---
name: startherewizard
title: The "Start Here" wizard, a multiple-choice school finder on its own page, opened from a home page banner
status: implemented
phases: 2
created: 2026-12-29
branch: feat/startherewizard
prs: [681]
---

# The "Start Here" wizard

## Goal

A parent who does not know where to begin answers 10 or 20 multiple-choice questions and gets a few
short lists of schools to look at first, with the reasons. It opens from a banner on the home page
and lives at `/start/`. It works when a new visitor can finish it on a phone, share the results link,
and see the same schools the app's own data supports, and when a school added later appears in it with
no change to wizard code.

## Context

**The design is done and approved.** It is the page `project/Start Here Wizard.dc.html` in the design
project artifact <https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd> (slug
`61c27c59-5840-4642-8db0-3a225d662262`). **Read the whole file first, including its script**
(`read_file`, about 84 KB): the markup and CSS (`wz-*`), the exact question wording (`QUESTIONS`), the
topic wording (`TOPICS`), the colors and the matching logic are all in it. Build to it. Two warnings:

- Its `SCHOOLS` array is a copy of site figures from 2026-12-29. **Never copy a figure from it.**
- Its section 3 explains the rules. Where this plan and the page differ, this plan wins (the
  differences are the user's answers of 2026-12-29, below).

**Router and pages.** `src/lib/router.ts` holds the `Route` union, `parsePath()` and the `to*()`
helpers. `src/App.tsx` renders by `route.name`. The nearest page to copy is
`src/pages/AdmissionsChecklist.tsx`, but that route is deliberately not indexed and `/start/` is.
`#/…` is the legacy hash router, so a wizard hash must never start with `#/`.

**URL writes and page views.** `src/lib/analytics.ts`: every `replaceState` after startup goes through
`quietReplaceUrl()`, which the inline `<head>` guard in `index.html` hides from the Cloudflare beacon.
Cloudflare's free tier counts page views only; `trackEvent()` is a no-op. Measured while planning
against the real `beacon.min.js`, with every POST intercepted (Chrome, Navigation API):

| Action | Page views logged |
|---|---|
| Load `/start/#…answers…` | 1, as `/start/`. The hash is **never** in the payload |
| `pushState('/start/quick/')` then a quiet replace to `/start/#…` | 1, as `/start/quick/` |
| A **quiet `pushState`** (guard flag set) for each question step | 0 |
| Browser Back between two `/start/` entries, today's guard | 1 each, a false view |
| The same, with a guard that also stops a same-path `traverse` on `/start/` | 0 |
| Browser Back from a school page to the results | 1, as `/start/`. Correct |

**Search surface.** `scripts/seo_routes.mjs` `ROUTES` feeds the prerender, the sitemap, the social
images (`scripts/gen_og_images.mjs`) and `check:seo`. `metaForRoute()` in `src/lib/head.ts` branches
only for school and Compare, so a new route would get the default title and a canonical of `/`, which
`check:seo` rejects. `MIN_BYTES = 20_000` is set separately in `scripts/prerender.mjs` and
`scripts/check_seo.mjs`; the intro screen is small and may land under it (the checklist page is
14–15 KB).

**Home.** `src/pages/Home.tsx` hero: eyebrow, `h1`, `.lede`, `.hero-actions`, stat strip.

**NEW flags.** `src/data/newContent.ts` (kinds `school`, `area`, `card`, `compare`),
`src/lib/newContent.ts` (index and lookups), `src/components/NewFlag.tsx`,
`scripts/check_new_content.mjs`, `scripts/audit_new_content.mjs`. No kind covers a banner.

**Where the facts live.**

| Fact | Source |
|---|---|
| Ends at 8, starts at 9, no TK | `hasHighSchool`, `hasLowerGrades`, `hasTk` in `src/data/brands.ts` |
| Church tradition; a value means faith-based | Compare cell `faith-tradition` |
| Tuition by division | Compare cells `tuition-lower`, `tuition-middle`, `tuition-upper` |
| TK and kindergarten price | `financialAidReport(slug)` → section `fa-tuition` → `bands` (label + `amount` only) |
| Enrollment, students per teacher | `src/data/schoolGlance/<slug>.ts` → `size.cells`, as display text |
| Top 75, Ivy Plus | Compare cells `bucket-nu75` ("n / 75"), `bucket-ivyplus` ("n / 17") |
| Advanced courses | Compare cell `advanced-courses` ("14 AP + 13 AT") |
| D-I and Power 4 commits | Compare cells `d1-commits-2426`, `p4-commits-2426` |
| Sports | `offered` in `src/data/sportsPrograms/<slug>.ts`, `SPORT_ALIASES` in `src/lib/sportsMatrix.ts` |
| Art forms | keys with a claim in `src/data/artsMatrix.ts` |
| Clubs | Compare cell `us-organizations`; a K–8 school has none, so its `clubCatalog(slug)` count |
| Countries, pickup, camps, aid | Compare cells `travel-countries`, `latest-pickup`, `summer-camps`, `pct-aid` |
| Learning support | how many of the school's `ls-*` Compare cells read "Included" |
| Bus | `transportationProgram(slug).compare.busService.status === 'yes'` |

Read a Compare cell with `englishValueOf(key, slug)` in `src/data/metricValues.ts`. Those values and
the design's were compared for all 14 schools and agree. The "Included" count gives the design's
support numbers exactly (Cannon 7, Charlotte Catholic 8, Country Day 5, Davidson Day 4, Hickory Grove
2, Providence Day 5, SouthLake 4); the raw count of `IH` rows in the Services card does **not**.

**What Node can import.** Registries that call `import.meta.glob` (`schoolGlance.ts`,
`learningSupport.ts`, `transportation.ts`, `sportsProgram.ts`, …) do not load in plain Node. Their
per-school files, `metricValues.ts`, `financialAidReports.ts`, `clubCatalog.ts`, `brands.ts`,
`data/artsMatrix.ts`, `lib/sportsMatrix.ts` and `lib/artsMatrix.ts` do. So the matching code takes
facts as input and never imports a registry. `scripts/check_compare_matrices.mjs` is the pattern for a
check that loads per-school files directly.

## Decisions

**From the user's brief (2026-12-29). Do not ask again.**

- Must-haves are grade, faith and tuition limit; area only moves schools up.
- Fit is shown in words (Strong ≥ 0.75, Good ≥ 0.5, Partial ≥ 0.25, else Slight) with a five-step
  meter, never a percent.
- No figure means no points and a dashed gap chip.
- Weights: top answer 3, middle 1, last or skipped 0. The drag order multiplies from 1.5 (top row)
  evenly down to 0.75 (bottom row).
- Pre-K, TK and JK use the school's own price for that year, or the Lower School price with a note.
- Drag by touch, plus arrows. The arrows are also the keyboard and screen-reader path.
- Answers live only in the page and its URL. No server storage, and no `localStorage` either.

**From the user's answers (2026-12-29).**

- **Cheerleading and dance both count as sports.** One count per different sport: boys and girls
  teams are one, and indoor and outdoor track are one. This gives Charlotte Catholic 19, Providence
  Day 16, Charlotte Latin 16 and Charlotte Christian 15, the figures shown to the user when asked.
- **The banner wears the NEW flag for 30 days.** The approved banner has none drawn, so it is designed
  first (step 1).
- **Analytics records Quick or Thorough, and that someone finished.** Never an answer.
- **Kindergarten rule.** For ages 5 to 10, if the Lower School price is over the limit but the school's
  own kindergarten price fits, the school stays in, with a note on its card. Today this matters at
  Cannon, Country Day, Charlotte Latin and Providence Day.

**Made while planning.**

- Route is `/start/`, a real pre-rendered, indexed page — it fits the path router, and a new parent may
  well arrive from search.
- **Answers go in the hash, never the query** — a fragment is never sent to any server or in a
  referrer, and it survives a language switch. That is what keeps "We do not save your answers" true.
- **Each question is a browser history step**, written with a quiet `pushState` — the phone's Back
  gesture should go back one question, not lose the wizard. Card links never push, and that rule stays.
- **Made-up addresses** are `/start/quick/`, `/start/thorough/`, `/start/quick/finished/` and
  `/start/thorough/finished/` — still one view per event, and the finish rate shows per length.
- **Scales come from the roster, never typed.** The design divides by 39 commits, 79 clubs and so on,
  which are today's smallest and largest values. Computing them gives the same scores now and keeps a
  new, larger school from scoring past 1.
- **Every count in the text is computed** ("Seven of our schools…", "8 schools", "14").
- **Charlotte Catholic follows the kindergarten rule too.** It lists $21,562, and $15,041 for families
  of participating Catholic parishes. With a $20,000 limit it stays in, with a note naming who pays the
  lower price. This is the same mistake the user chose to avoid, one case over.
- STEM rule: AP, IB and other college-level **science, math and computer science** courses count, one
  per course title. AP Psychology does not (College Board files it under social science).
- Compare links use `compareSchoolsFor(topic)`, so a K–8 school is included on the topics that allow
  it, and appear only for a topic in `comparableTopics` with two or more schools.

## Approvals needed

**None before starting.** The design is approved, and the user approved the NEW flag on 2026-12-29. The
user sees the flagged banner at the English review. Deploying is the user's call, as always.

## Source material

**New research, not done yet: a STEM record for each of the 14 schools** (step 3). Nothing was fetched
while planning. The app already holds much of it with sources (course lists for all 14, club lists for
all 14), so this is mostly a check against live pages plus the robotics question.

Files: `source-material/student-clubs/_stem/<slug>.md`. The leading underscore keeps the ingest from
reading them, so they cannot become a card on a school page.

## Out of scope

- A pop-up, saved results, accounts, email, or printing the results.
- A STEM card or Compare row on school pages. The table feeds the wizard only.
- Any new analytics vendor or custom events.
- Changing what any school page or Compare cell says.
- Rewording the design's questions, beyond making counts computed.

## Steps

### Phase 1 — English

1. **Design the NEW flag on the banner.** Check the design project with `list_files`; if it fails, stop
   and ask the user to reconnect the Claude artifacts connector. In `Start Here Wizard.dc.html`
   section 1, add the flag to the banner's top edge, at the start side, in the position of
   `.nf-tab-card`. The normal fill is dark blue and would vanish on the navy banner, so use a white
   fill with navy text, clear of the five-color stripe. Show it in light and dark. Publish with
   `publish_files` and verify.

2. **Add the typed facts the wizard cannot read today.** Each is required, so `tsc -b` stops a new
   school that lacks it, and each sits beside the text it restates.
   - `src/data/brands.ts`: `area: 'south' | 'central' | 'north' | 'west'` and
     `gradeSpan: { from: …; to: 8 | 12 }`, where `from` is a short code (`age2`, `preschool`, `prek`,
     `jrk`, `jk`, `tk`, `k`, `9`) rendered from locale keys. Areas: south = Carmel, Charlotte
     Catholic, Charlotte Christian, Country Day, Latin, Charlotte Prep, Covenant Day, Providence Day;
     central = Hickory Grove, Trinity; north = Cannon, Davidson Day, SouthLake; west = Gaston Day.
     Take grade spans from each school's "Grades served" cell (Country Day has none: JK–12).
   - `src/data/schoolGlance.ts` and the 14 files: `numbers: { students: number; perTeacher: number |
     null; perTeacherMiddle?: number }`. Covenant Day publishes 6:1 to 11:1, so use the middle, 8.5.
     Trinity's Lower School is 22:2 and 24:2, so 12, and its Middle School is 20. Charlotte Christian
     and Hickory Grove publish none, so `null`.
   - `TuitionBand` in `src/data/financialAidReports.ts`: optional `serves?: 'tk' | 'k' | 'tk-k'` and
     `onlyFor?: 'catholic-parish'`. Mark the TK and kindergarten bands, and Charlotte Catholic's
     Participating Catholic band. For Gaston Day mark the **full-day** Pre-K price ($11,340). For
     Charlotte Prep mark Transitional K ($23,900), not the half-day programs. Hickory Grove's TK–5
     band is one price for all.
   - These are not text a parent reads. Confirm the extractor skips them (`npm run check:live`
     unchanged).

3. **Research the STEM record.** For each school, read its own live club, academics and course pages in
   Claude in Chrome (most block scripted fetches; if the extension is off, ask the user to turn it on).
   Record, with the URL and read date for each: is there a robotics team or club; the names of its STEM
   clubs; the titles of its AP, IB or college-level science, math and computer science courses. Start
   from what the app holds: a name search finds no STEM club at Carmel, Covenant Day, Davidson Day,
   Hickory Grove or Charlotte Prep, so look hardest there. Rules: the school's own live pages only;
   **no student names**, which robotics and competition pages often print; "not found" is recorded as
   not found, never as "none". If a live page contradicts a club or course list already in the app,
   list it for the user and do not change it here.

4. **Write `src/data/stemPrograms.ts`** from those records: per school `{ robotics: boolean, clubs:
   number, courses: number | null, asOf }`, with `courses: null` for a school that ends at grade 8.
   Counts only; the names stay in the records.

5. **Write the question module, `src/data/startWizard.ts`.** The five categories, the 20 questions in
   the design's order with `quick` and `must` flags and answer values, the tuition limits, the size
   limits, the two answer scales and the 14 topics. Ids and numbers only: no text, no school name, no
   component import.

6. **Write the facts module, `src/lib/startFacts.ts`.** A pure `buildFacts(sources)` that returns one
   typed record per school plus the roster ranges. Include one tested parser for cell text ("≥21",
   "~45–50", "14 AP + 13 AT", "~20%", "6:00 PM") that returns a number and how it was qualified, so the
   page can say "21 or more" or "about 20%" in any language. Text it cannot read must throw, never
   become 0. Add the K–8 sport names that `SPORT_ALIASES` does not cover ("Cross-Country – Coed",
   "Soccer – Boys", …), so Charlotte Prep counts 6 and Trinity 7. Put the app's loader in a separate
   file, `src/lib/startFactsApp.ts`, since it uses the registries.

7. **Write the matching module, `src/lib/startMatch.ts`.** Pure functions from answers and facts to
   lists, following the design's script:
   - Must-haves, each returning a reason code and values, never a sentence. Include the kindergarten
     and Catholic-parish rules, and return their note.
   - Topic scores as in the design's `TOPICS`, over roster ranges. After-school care: 6:00 PM scores 1
     and each half hour earlier loses 0.25. STEM: 0.4 for clubs (square root, like the Clubs topic),
     0.4 for courses, 0.2 for robotics; a school that ends at grade 8 gets no course points and the
     chip "Ends at grade 8, so no AP or IB courses".
   - Weights; area adds weight 2; size adds 1.5 (exact 1, next size 0.4, else 0).
   - Lists: best overall fit, one per top three rated topics, lowest tuition, close to home. At most 5
     schools a list and 6 lists. Ties break by fit, then name.
   - Up to three reason facts per school, the size and area facts, and the heaviest gap.
   - The `noRatings` and `noFits` states.

8. **Write the URL module, `src/lib/startUrl.ts`.** Encode and decode the whole state in the hash with
   readable names and a version, for example `#v=1&mode=quick&at=results&grade=upper&…&order=…`. An
   unknown key or value is dropped; a broken link opens the intro. It never starts with `#/`.

9. **Route, head and search files.**
   - `src/lib/router.ts`: `{ name: 'start' }`, matching `start` with anything after it, and
     `toStart()`. `src/App.tsx`: render `src/pages/StartHere.tsx`.
   - `src/lib/head.ts`: a `start` branch with its own title, a description of 160 characters or less,
     the path `/start/` and its social image. `scripts/gen_og_images.mjs`: that image.
   - `scripts/seo_routes.mjs`: add `/start/`. If the page is under 20 KB, give the route its own
     `minBytes` (about 70% of its measured size) and a `mustContain` string from the intro, both read
     by `prerender.mjs` and `check_seo.mjs`. Do not lower the floor for other pages.
   - A shared results link must not flash the pre-rendered intro first. Extend the pre-paint hiding in
     `index.html`, which already does this for other languages, to `/start/` with a hash.

10. **Analytics.** In `src/lib/analytics.ts` add `quietPushUrl()` beside `quietReplaceUrl()`, and
    `countStartStep(step)`, which pushes one of the four made-up addresses and quietly replaces it with
    the real URL, keeping `?lang=`. Where `window.navigation` does not exist, a push cannot be hidden
    from the beacon, so `quietPushUrl()` replaces instead. In the `index.html` guard, also stop a
    `traverse` when both paths are `/start/`. Count a finish once per run: not on a shared link, a
    reload, or a return after "Change my answers". Extend `scripts/audit_page_views.mjs` with every row
    of the table in Context, and fail if any payload contains an answer.

11. **Build the page.** `src/pages/StartHere.tsx` with parts in `src/components/start/` (intro,
    question, rank, results, school row), and `StartBanner.tsx` in `Home.tsx` between `.lede` and
    `.hero-actions`. Every string is a `wizard.*` or `home.start*` key in `src/locales/en.json`, with
    whole sentences, `{{count}}` plurals, and `money()` / `localizeMoneyText()` / `isolateFigures()`
    for figures. Beyond the design:
    - Drag with pointer events, one code path for mouse and touch, with `touch-action: none` on the
      grip only, so the page still scrolls. An arrow move is announced in a live region and keeps focus.
    - Moving to a question puts focus on its heading. Tabs follow `CourseOfferings.tsx`
      (`role="tablist"`) plus arrow keys. Tap targets are 44px.
    - Call `syncCanonicalHash()` after each URL write, so a phone's share sheet carries the results.
    - The "no school fits" advice suggests only answers the parent actually gave.

12. **Colors.** In `src/index.css` add the five category colors as tokens with fill, ink and bright
    values, for light and for both dark blocks (`prefers-color-scheme` and `[data-theme='dark']`),
    copied from the design. White text on every fill is at least 4.5:1. Keep the `wz-` prefix (checked
    against EasyList, no match).

13. **NEW flag.** Add a kind `{ kind: 'page'; page: 'start'; addedOn }`, the lookup `isPageNew()`, a
    `NewFlag` variant for the banner, and support in `check_new_content.mjs` and
    `audit_new_content.mjs`. Add the entry, with `addedOn` set to the UTC merge date.

14. **The build check, `scripts/check_start_wizard.mjs` (`npm run check:wizard`), added to
    `npm run build`.** Keep it well under a minute. It fails unless:
    - Quick has exactly 10 questions and Thorough exactly 20, ending with the ordering step;
    - every school appears on at least one list, in each mode, for some set of answers (seeded random
      sets plus one targeted set per school, naming any school never reached);
    - no list has more than 5 schools and no result more than 6 lists;
    - every score is from 0 to 1, and no school is both listed and left out;
    - every school has a STEM row, and its counts equal its record in `_stem/`;
    - each `numbers` value agrees with its card's text, each `gradeSpan` with the `has*` flags, and each
      `serves` / `onlyFor` marker with its band label;
    - the five fill colors clear 4.5:1 against white, read from `src/index.css`;
    - answers survive an encode and decode, and garbage opens the intro;
    - an invented fifteenth school, passed in as facts only, gets into a list.

    It also prints, without failing, the sports counts and every school whose price crosses a tuition
    limit within one grade band.

15. **Teach the rest of the repo.**
    - `scripts/gen_data_schema.mjs`: the new modules and fields, then `npm run schema`.
    - `.claude/skills/add-school/SKILL.md`: a new school's area, grade span, numbers, tuition markers
      and STEM record. Same PR: `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` and the Skills
      Guide artifact (<https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV>).
    - `scripts/data_dependents.json`: the wizard's facts as a consumer of each registered source it
      reads, and the STEM record as a restatement of the club and course lists.
    - `scripts/audit_scope.mjs` and the mobile, money, date and RTL audits: visit `/` and `/start/`
      (intro, a question, the ordering step, results, no school fits) on a full sweep. Each state is a
      hash link, so this is a list of URLs.
    - `CLAUDE.md`: a short section on the wizard and its rules.

16. **Re-capture the design files.** Copy the approved prototype to the project's `archive/` first: it
    is the record of the rules. Then capture from the built app (`design:capture` → `publish_files` →
    `design:verify`, per `.claude/docs/design-sync.md`) `Home.dc.html` and `Start Here Wizard.dc.html`
    (the results screen), plus new pages for the intro, a question, the ordering step and no school
    fits. Add new pages to `project/compat.json`, and the commands to `design-sync.md`. The capture
    hides NEW flags, so the archived page is the record of the flagged banner.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Show the user the English
wizard on a phone width and a desktop width, and the STEM table. Nothing below runs until they confirm
the wording.

### Phase 2 — Every other locale

1. **Translate the keys.** Add every new `wizard.*`, `home.start*` and `newFlag.*` key to each catalog in
   `TRANSLATED` other than `en` (es, bn, ht, te, fr, fa, it, hi, ar today). This is interface text only:
   no overlay work. Key each translation by its English text, never by position. Use each catalog's
   existing `topics.<slug>` names for research areas, and the register in that language's
   `.claude/docs/prose-translation-*.md`.
2. **Check plurals and order.** Arabic needs all six plural forms. "Question 3 of 10", the reasons and
   the counts must read naturally in each language.
3. **Check right-to-left** in fa and ar: the progress bar fills from the right, "next" arrows flip, the
   up and down arrows do not, and grade spans and prices do not reverse.
4. **Re-capture** only if Phase 2 changed a component or the CSS.

## Files touched

| File | Change |
|---|---|
| `src/data/startWizard.ts` | new: questions, categories, topics, limits |
| `src/data/stemPrograms.ts` | new: STEM counts per school |
| `src/lib/startFacts.ts`, `startFactsApp.ts`, `startMatch.ts`, `startUrl.ts` | new: facts, loader, matching, URL |
| `src/pages/StartHere.tsx`, `src/components/start/*` | new: the page and banner |
| `src/pages/Home.tsx`, `src/App.tsx`, `src/lib/router.ts`, `src/lib/head.ts` | banner, route, metadata |
| `src/lib/analytics.ts`, `index.html` | quiet push, counted steps, guard, pre-paint hiding |
| `src/index.css` | color tokens and `wz-*` styles |
| `src/data/brands.ts`, `schoolGlance.ts`, `schoolGlance/*.ts`, `financialAidReports.ts` | typed facts |
| `src/lib/sportsMatrix.ts` | K–8 sport names |
| `src/data/newContent.ts`, `src/lib/newContent.ts`, `src/components/NewFlag.tsx` | the `page` kind |
| `src/locales/*.json` | en in Phase 1, the rest in Phase 2 |
| `scripts/check_start_wizard.mjs`, `package.json` | new check, in the build |
| `scripts/seo_routes.mjs`, `prerender.mjs`, `check_seo.mjs`, `gen_og_images.mjs` | the new route |
| `scripts/check_new_content.mjs`, `audit_*.mjs`, `gen_data_schema.mjs`, `data_dependents.json` | support |
| `source-material/student-clubs/_stem/*.md` | new: 14 STEM records |
| `.claude/skills/add-school/SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/*`, `CLAUDE.md` | docs |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean (not `--noEmit`, which misses project references)
- [ ] `npm run build` — succeeds, `check:wizard`, `check:seo`, `check:addschool`, `check:schema` and
      `check:newcontent` included
- [ ] Negative tests for `check:wizard`, each on its own and each failing with **its own** message: an
      11th Quick question, a list of 6, a school with no STEM row, a wrong `numbers.students`
- [ ] Sports counts print as Charlotte Catholic 19, Providence Day 16, Latin 16, Charlotte Christian 15
- [ ] The Compare sports grid is unchanged by the new K–8 aliases (`npm run check:sportsmatrix`)
- [ ] `npm run check:plain` — nothing new flagged in `en.json`
- [ ] With `npx vite preview` running: `npm run audit:pageviews` (warn the user first, it opens a
      window), `audit:mobile`, `audit:moneyrender`, `audit:daterender`, `audit:newcontent` and
      `audit:cardlink`. This changes render code, so the scoped audits widen by themselves. Run them
      side by side, each to its own log file.
- [ ] In a real browser, light and dark, at 360px and desktop:
  - [ ] Quick and Thorough end to end by mouse, by touch and by keyboard alone
  - [ ] Browser Back goes one question at a time, and Back from a school page returns to the results
  - [ ] A copied results link opens the same results in a new window, with no flash of the intro
  - [ ] Ages 5 to 10 with a $25,000 limit keeps Cannon, with its kindergarten note
  - [ ] Ages 14 to 18 with a $20,000 limit keeps Charlotte Catholic, with its parish note
  - [ ] Faith "no", ages 5 to 10, $20,000 shows "No school fits", with a reason for every school
  - [ ] Skipping everything shows the no-ratings note, not an empty page
- [ ] `design:verify` prints ✓ for every captured file

### Phase 2 — Locales

- [x] `npm run build` — `check:chrome` reports no key awaiting translation
- [x] `npm run audit:moneyrender`, `audit:daterender`, `audit:rtlpunct`, `audit:mobile`
- [x] A finished run in a real browser in Spanish, Hindi, Farsi and Arabic; no English left on the page
      apart from school names
- [x] `?lang=` stays in the URL from the banner through to the results

## Risks

| Risk | Mitigation |
|---|---|
| The results read as a ranking of "best" schools | Keep the design's closing note, fit in words, and gap chips |
| A gap in our research looks like a gap in the school | The chip says "Not in our research yet", never "does not offer" |
| A new spelling in a Compare cell is misread as 0 | The parser throws, and `check:wizard` names the cell |
| The STEM research finds the app's club lists out of date | Report it to the user; do not widen this plan |
| Browsers without the Navigation API count extra views | `quietPushUrl()` replaces there, so Back leaves the question flow in those browsers only |
| The build slows down | `check:wizard` uses a fixed number of seeded sets and imports data once |

## Open questions

- Should Charlotte Catholic stay in under a $20,000 limit because participating Catholic families pay
  $15,041? — **default:** yes, with a note saying who pays that price.
- STEM weights are clubs 40%, courses 40%, robotics 20%. — **default:** use these, and show the user the
  resulting order at the English review.

## Implementation notes

Phase 1 was built on 2026-12-29. What differs from the steps above:

- **`src/lib/startSources.ts` is an extra file.** It gathers one school's facts from the data
  modules. The page and `check:wizard` both use it, so the check tests what the page shows.
- **`perTeacherRange` is an extra optional field** on `numbers`, for a school that publishes a
  range instead of one ratio.
- **The banner's NEW tab hangs under the colored stripe** and does not straddle the top edge.
  The tab is white, and on the light page a white tab outside the banner would not be seen. It
  was drawn in the design file after the CSS was written, not before.
- **The banner has a BETA tab beside NEW** (user, 2026-12-29, at the English review), in the same
  style. NEW leaves after 30 days. BETA has no end date: it stays until the user asks for it to
  come off. It is `home.startBeta`, so Phase 2 translates it or keeps it, per locale. It was added
  after review pass 4, so no review pass has read it.
- **"Faith-based: Baptist"** is the wording on a school row, not "Faith-based (Baptist)". It
  avoids brackets inside brackets for "Presbyterian (PCA)".
- **The ordering rows are tighter at 560px and below**, so each row fits a phone.
- **The browser audits visit the wizard.** `scripts/audit_scope.mjs` lists seven site pages, and
  `--site-only` visits those alone.
- **`CSS_CHUNK_MAX` in `scripts/design_capture.mjs` went from 48 to 56 KB**, because the new styles
  spilled into a fifth chunk that no design page links.

- **`src/data/startDetails.ts` is a second extra file**, added after review pass 1. It types what a
  Compare cell says only in its note: after-school hours for each age group, whose share the aid
  figure is, whether aid starts only at kindergarten, whether a college list is of acceptances, a
  camp list from a past summer, and a bus known only from a fee list. The wizard no longer reads the `latest-pickup` cell.
- **A school stays on the list on a half-day price**, with a note, where step 5 used only the
  full-day price (user, at review pass 1).

### Adversarial review 2026-12-29

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1, the whole of Phase 1 | 16 | 16 | 0 | 16 | 0 |
| 2, the pass-1 fixes | 11 | 11 | 0 | 11 | 0 |
| 3, the pass-2 fixes | 1 | 1 | 0 | 1 | 0 |
| 4, the pass-3 fix | 0 | 0 | 0 | 0 | 0 |

Nothing is open, and every fix was reviewed. The BETA tab came after pass 4 and was not reviewed.

Pass 1, all fixed:

1. After-school care ignored the child's age. It now has hours for each age group.
2. The share on aid said "students" at two schools that publish a share of families.
3. A tuition limit passed Charlotte Prep, whose grade 5 costs more. It stays in, with a note.
4. "Lowest tuition" was not the lowest at three schools. It now says full-day, with notes for half-day and parish prices.
5. A school whose half-day price fits the limit was left out. It stays in, with a note (user).
6. Camp counts read as separate camps, and Hickory Grove's 2023 list read as current.
7. Davidson Day's pickup time came from a page saved in 2020.
8. Every ratio said "teacher". It now uses each school's own word.
9. Charlotte Catholic's college counts are of graduates who enrolled, and the wizard called them acceptances.
10. Country Day's Robotics club is now counted (user). The evidence is a 2022 student profile.
11. "No STEM club found" read as a finding. It is now a gap chip.
12. Hickory Grove's bus, known from its fee list, was missing.
13. High schools' club counts cover the Upper School only, and the wizard did not say so.
14. A comment in `brands.ts` named a key that does not exist.
15. Some links were less than 44px tall.
16. `check:wizard` could not catch these errors. It now compares each typed value with its card.

Pass 2, all fixed:

1. The aid share showed for a child too young for kindergarten at Gaston Day and Charlotte Prep, which give no aid at that age.
2. SouthLake Christian's earlier Friday close was missing.
3. `check:wizard` passed six wrong care hours or grades. It now reads each age group from the After School card's coverage rows.
4. Charlotte Catholic's parish price showed only under a tuition limit.
5. The half-day note did not say it is for children too young for kindergarten.
6. The Lower School price did not say that some schools charge their Middle School price from grade 5. The check now prints each grade 5 limit crossing.
7. "Listings" for camps clashed with Compare's own count for Cannon. The word is now "choices".
8. The line saying schools count clubs and camps in different ways had been dropped.
9. The college question said every school lists acceptances.
10. Davidson Day showed "no current hours" for ages 14 to 18, where its care stops at grade 8.
11. The `/add-school` list of wizard facts left out `busFrom`.

Pass 3, fixed: with no age given, the two schools in pass 2's item 1 showed an aid share beside a preschool price. The line now ends "(none before kindergarten)".

Known, not changed here:

- `audit:rtlpunct` reported two lines on the Farsi and Arabic home pages: the banner's two
  sentences, still English then. Phase 2 translated them, and the audit is clean.
- `audit:newcontent` reports six findings in SouthLake Christian's side contents list, where a NEW
  tag makes a long area name wrap. `main` reports the same six.
- Carmel Christian's site asked for a captcha partway through the STEM research, so its STEM
  record says it is incomplete.

### Phase 2 — Every other locale (2026-12-29)

All `wizard.*` and `home.start*` keys are in the nine other catalogs. No component or CSS changed, so
the design project was not captured again. Choices worth knowing before editing these strings:

- **Faith-based schools read "École chrétienne" (fr) and "Scuola cristiana" (it).** "École religieuse :
  Non confessionnelle" contradicts itself, and all seven faith-based schools are Christian. A school of
  another faith needs new wording there.
- **"Small classes" is not translated word for word** in French, Bangla or Telugu, where the literal
  phrase means the lower grades. Those catalogs say "fewer students in a class".
- **Arabic writes "about 2 minutes" as نحو دقيقتين**, the dual form, so that line has no digit.
- **Farsi grade spans start with از ("from")**, as Arabic's start with من. Without it, "Charlotte · JK"
  joined into one left-to-right run and the city drew on the wrong side of the grades.
  `audit:rtlpunct` does not see this. It was found in a screenshot, then measured: 33 of 100 pairs
  were out of order before the change and 0 after, in both Farsi and Arabic.
- **The BETA tab** is Beta (es, ht, it), Bêta (fr), বিটা, బీటా, बीटा, بتا (fa) and بيتا (ar).

Results: every step of `npm run build` passed. The four audits were clean on the home page and the
wizard (`--site-only`: only locale files changed, and no school page draws these keys). About 135
wizard states per language at 360px showed no raw key, no sideways scroll, and no English beyond names,
grade codes and terms such as STEM and AP. A click-through from the banner to the results kept `?lang=`
in all nine. No native speaker has read these new strings yet.
