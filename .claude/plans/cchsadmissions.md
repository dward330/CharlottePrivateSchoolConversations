---
name: cchsadmissions
title: Add the Admissions research area for Charlotte Catholic High School (Grades 9–12 · International)
status: implemented
phases: 2
created: 2026-12-19
branch: feat/cchsadmissions
prs: [604]
---

# Add the Admissions research area for Charlotte Catholic High School

## Goal

Ship the Admissions research area for **Charlotte Catholic High School** (Charlotte, NC,
grades 9–12). It becomes the twelfth school with a guide. The guide has two bands: **Grades 9–12** and
**International · Grades 9–10**. Charlotte Catholic moves out of `COMPARE_ONLY`, so its
nineteen `adm-*` Compare cells restate the new guide instead of the `_compare/` record.

Done when:
- `/school/charlotte-catholic/` renders an Admissions section with a working two-band selector;
- `/school/charlotte-catholic/admissions-checklist/?band=g912` and `?band=intl` each print a
  clean sheet;
- `npm run build` passes with `check:admrows` reading the guide.

## Context

This plan comes from `/admissions-refresh charlotte catholic school`, run in **build mode** on
2026-12-19. Charlotte Catholic had no guide in `src/data/admissionsPrograms/`, only a
`_compare/` record.

**Admissions are run by MACS** (Mecklenburg Area Catholic Schools, the Diocese of Charlotte's
school system). The school's own admissions page (https://www.charlottecatholic.org/about-us/admissions)
says "Admissions for Charlotte Catholic High School are handled by the Mecklenburg Area
Catholic Schools (MACS) Office" and sends families to discovermacs.org. So MACS pages are the
school's own official source here, exactly as the Financial Aid report already treats them.

**The go / no-go bar**, counted over the eleven shipped guides on 2026-12-19 (published
deadline tiles plus steps, summed over bands):

| Guide | Bands | Tiles + steps |
|---|---|---|
| Charlotte Prep | 2 | 8 + 12 = 20 |
| Trinity Episcopal | 2 | 8 + 12 = 20 |
| Cannon | 2 | 8 + 18 = 26 |
| Providence Day | 3 | 12 + 17 = 29 |
| Covenant Day | 3 | 12 + 18 = 30 |
| Charlotte Country Day | 3 | 12 + 24 = 36 |
| Carmel Christian | 3 | 10 + 27 = 37 |
| Gaston Day | 4 | 16 + 24 = 40 |
| Charlotte Latin | 4 | 17 + 27 = 44 |
| Charlotte Christian | 4 | 16 + 31 = 47 |
| Hickory Grove | 5 | 14 + 34 = 48 |

The bar is 60% of 20 (the two-band K–8 guides), rounded up: **12**. Charlotte Catholic drafts
7 tiles + 15 steps = **22: GO.** Test 1 is met by the dated 2027-2028 priority deadline, test
2 by MACS's eight-step Apply Now page. **The user said proceed (2026-12-19).** Hickory Grove
is the depth model and also the precedent for an International band.

What exists today:

- **`src/data/admissionsPrograms.ts`**:
  - the types (`AdmissionsGuide`, `AdBand`, `AdDeadline`, `AdStep`, `AdChecklistRow`,
    `AdComparisonRow`, `AdContact`), lines ~41–197;
  - `TITLE_OVERRIDES` (line 245); the last entry is `'gaston-day'` (~line 310), and
    `'hickory-grove-christian'` (~line 270) has the comment explaining a non-grade
    International band;
  - imports ending `import { gastonDay } from './admissionsPrograms/gaston-day.ts'` (~line 352);
  - the comment above `PROGRAMS` (~lines 354–371): "ELEVEN schools, not thirteen. **The other
    two are deliberately absent.**", naming eleven schools and "The other two (Charlotte
    Catholic and Davidson Day)";
  - `PROGRAMS` (~line 380), eleven entries ending `'gaston-day': gastonDay,`.
- **Guide files**, each exporting `<camelName>: AdmissionsProgram = { guide: { … } }`:
  - **Depth model and International precedent:** `hickory-grove-christian.ts`, band
    `key: 'intl'` (~line 758): tiles that are not dates (`'TOEFL 80'`, `'Aug 1'`), steps for the
    application, English proficiency, translated records, I-20, arrival and payment in full.
  - **Freshest conventions:** `gaston-day.ts` and its plan, `.claude/plans/gastondayadmissions.md`.
    Read its *Implementation notes*: closing decision step per band, visit step, house phone
    form (hyphens, digits kept), commits split for audit scope, the ingest re-stamping other
    schools' notes and reordering `schools.json`, the Phase 2 splice-and-map method.
- **Band keys in `comparison.rows[].cells`** must be in `PATH_OVERRIDES` in
  `scripts/i18n_fields.mjs` (lines ~710–770). An unregistered key is **excluded from
  extraction**, so it ships English to every locale with coverage still at 100%. **`intl` is
  registered (line 741); `g912` is not.**
- **`check:admrows`** (`scripts/check_admissions_compare_rows.mjs`, in the build) checks for a
  guide file before `COMPARE_ONLY`. Once the guide exists, every date token (`Mon D`, months
  normalized, ordinals dropped) and money token in Charlotte Catholic's cell values, subs and
  quals must occur in the guide file's raw text, comments included. The school's high-school
  cells today (low-grade cells are structural nulls):

  | Key | Value | Sub | Tokens the guide must hold |
  |---|---|---|---|
  | `adm-deadline-9` | End of Feb 2027 | priority round for all MACS schools; rolling after | none (`Feb 2027` is not a token) |
  | `adm-decision-9` | Mar 15 | by email, 2027 priority round | `Mar 15` / `March 15` |
  | `adm-app-fee` | $120 | per student | `$120` |
  | `adm-testing-fee` | Not stated | — | — |
  | `adm-deposit` | $150 | enrollment fee · 2026–27 | `$150` |
  | `adm-test-9` | None | send recent test scores | — (qual already says a placement test is used later only for 9th-grade course placement) |
  | `adm-visit-9` | Not stated | a family tour is suggested | — |
  | `adm-interview-9` | Not stated | — | — |
  | `adm-recs-9` | Principal + teacher | — | — |
  | `adm-priority` | Siblings, staff children, participating Catholics | in that order | — |

  No qual cites the `_compare/` record by name, so no qual needs re-pointing. Print the cells
  with `node --experimental-strip-types` over `VALUE_METRICS` (`topic === 'admissions'`,
  `.values/.subs/.quals['charlotte-catholic']`) to confirm before step 8.
- **The Financial Aid card**, `src/data/financialAidReports.ts`, `CHARLOTTE_CATHOLIC` (line
  2643). Its `fa-engine` rows "By March 1, 2027" and "March 16, 2027" agree with the live MACS
  page as read 2026-12-19, and it already says "Platform — Clarity, not FACTS". Its "March 23,
  2026 — 2026-27 enrollment opens" row is last cycle's date. **No aid-card change is planned.**
- **Places that state "two Compare-only / eleven guides"**, all going stale:
  - the comment above `PROGRAMS` in `src/data/admissionsPrograms.ts`;
  - `scripts/check_admissions_compare_rows.mjs` header (lines 6–13: "the eleven schools",
    "the two with no Admissions area", "those two") and the `COMPARE_ONLY` comment and object
    (lines ~49–60);
  - `scripts/data_dependents.json:122`, title "… and the two _compare/ live-page records";
  - `scripts/coverage_floor.mjs:64–68` ("two of 13 … three until Gaston Day's");
  - `src/data/metricValues.ts:4439–4441` ("the eleven guide schools … the other two");
  - `CLAUDE.md:132` ("two of 13 schools hold no Admissions area").
- **NEW flags:** `src/data/newContent.ts`, `NEW_CONTENT`, lines 76–78: the Carmel, Cannon and
  Gaston Day admissions area entries are the model.
- **The title key:** `src/locales/en.json:693–701` holds `admissions.guide@<slug>`, ending with
  `@gaston-day` (line 701). The nine other catalogs hold the same keys.

## Decisions

- **Bands: two** (user, 2026-12-19, "go with your recommendation"). MACS runs one process for
  grades 1–12, so nothing in the admission process changes between grade 9 and 10–12.
  International applicants have their own path: grades 9 and 10 only, different documents and
  tuition paid in full. One band (International as a watch-out) and three bands (Grade 9 /
  10–12 / International) were offered and not chosen.

  | key | label | sublabel (default) | title |
  |---|---|---|---|
  | `g912` | Grades 9–12 | MACS priority round | Grades 9–12 — Application Plan |
  | `intl` | International · Grades 9–10 | F-1 visa · English test | International Students — Grades 9–10 |

  Register **`['comparison.rows[].cells.g912', true]`** in `PATH_OVERRIDES` with a one-line
  comment (Charlotte Catholic, Grades 9–12). `intl` is already registered.
- **Card title** via `TITLE_OVERRIDES`: `'Grade-by-Grade Application Guide — 9–12 ·
  International'`, with a comment: a 9–12 school, one MACS process for every grade, plus an
  International band as Hickory Grove ships one.
- **Cycle: `'2027–28 entry cycle'`.** It matches `ADMISSIONS_COMPARE_CYCLE`
  (`src/data/metricValues.ts:6019`). The Apply Now page heads Step 2 "Priority Admissions Round
  Deadlines for the 2027-2028 School Year".
- **Dates as printed, inferred years only in the header comment:**
  - priority deadline "last day in February 2027": tile value `End of Feb 2027` (the Compare
    cell's wording), prose "the last day in February 2027". **Never print Feb 28.**
  - decisions "March 15th": `Mar 15` on tiles and rows, "March 15" in prose, **no year**
    (the round is 2027; say "the 2027 priority round" where a year is needed, as Compare's sub
    does). Inferred year goes in the header comment only.
  - applications open "last Monday in October": tile `Last Mon. in Oct.`, prose "the last
    Monday in October". The inferred October 26, 2026 goes in the header comment only.
  - enrollment opens `Mar 16, 2027` (tuition page Important Dates "3/16/27").
  - HS Placement Test `Feb 20, 2027` (school calendar popup "Feb 20 2027").
- **Deadline tiles, `g912` (4, in calendar order, none `unpublished`):** `Last Mon. in Oct.`
  (2027–28 applications open) · `End of Feb 2027` (priority deadline: application and
  checklist complete) · `Mar 15` (priority-round decisions by email) · `Mar 16, 2027`
  (enrollment opens for accepted students).
- **Deadline tiles, `intl` (3):** `Grades 9–10` (the only entry grades open to international
  students) · `TOEFL iBT 87` (minimum; iTEP Slate and TOEFL Junior are also accepted, with no
  minimum stated for them) · `Paid in full` (international tuition, before enrollment; the
  2026–27 rate is $23,562). **No international deadline, decision date or payment date is
  published.** Say so in a step or the spine note; never borrow the domestic deadline onto an
  `intl` tile. (Hickory Grove's `intl` band also has fewer tiles than its grade bands.)
- **Steps, `g912` (9)**, full sentences, from the record:
  1. **Tour the school** (outline, "any time"): the school recommends a family tour, arranged
     with Jane Carano (role not stated), jscarano@charlottecatholic.com, 704-543-1127. MACS
     schools hold open houses each fall; no upcoming date is posted.
  2. **Start the online application** (outline, `Last Mon. in Oct.`): applications open on the
     last Monday in October; the $120 application fee per student unlocks the MACS portal
     checklist.
  3. **Upload the parish voucher** (accent, `End of Feb 2027`): for priority placement and
     the participating-Catholic tuition rate, the family's pastor signs the Parish
     Participation Voucher, uploaded to the checklist by the deadline. Siblings with a voucher
     already on file need no new one; a family moving to Charlotte may use its former
     parish's voucher or a pastor's letter.
  4. **Complete the checklist** (accent, `End of Feb 2027`): birth certificate, baptismal
     certificate, immunization record, the diocesan health form signed by a physician,
     current and prior year report cards and standardized test scores (or a Student Record
     Release Request so the current school's registrar uploads them), and an IEP if one
     applies. List the baptismal certificate as MACS lists it, with no comment.
  5. **Request recommendations** (accent, `End of Feb 2027`): a principal recommendation
     (principal, assistant principal or counselor) and a teacher recommendation, sent through
     the portal link.
  6. **Meet the priority deadline** (accent, `End of Feb 2027`): the application and
     checklist must be complete by the last day in February 2027. After that, admission is
     rolling while seats remain; call 704-370-3273 to ask about space.
  7. **HS Placement Test (9th grade)** (outline, `Feb 20, 2027`): the school calendar lists the
     HS Placement Test on February 20, 2027, all day, time to be announced. Course placement
     for 9th graders uses its results along with middle-school grades. **State it as course
     placement, never as an admission requirement.** Do not say who must sit it or what it
     costs: the page states neither. (User call 2026-12-19.)
  8. **Decisions by email** (accent, `Mar 15`): priority-round decisions arrive by email on
     March 15; rolling applications get a decision as reviewed. Offers can be an acceptance,
     a provisional acceptance (for missing vaccines), a conditional acceptance (with the
     Academic Achievement Program) or a place in the wait pool, which does not carry over
     to the next year.
  9. **Secure the seat** (accent, `Mar 16, 2027`): enrollment opens March 16, 2027 for
     accepted students; complete it by the date given, with a non-refundable enrollment
     deposit (the 2026–27 Continuous Enrollment Fee is $150 per new student). A seat not
     secured in time may go to the wait pool or carry a late fee. Tuition payments begin in
     June.
- **Steps, `intl` (6):**
  1. **Apply and send the documents** (accent): the application, baptismal and birth
     certificates, the health form and immunizations, the two most recent years of
     standardized test results, principal and teacher recommendations, and transcripts.
  2. **English proficiency** (accent): iTEP Slate, TOEFL Junior or TOEFL iBT (minimum 87).
  3. **Translate every document into English** (accent).
  4. **Visa papers** (accent): the Info Sheet for the I-20 (needed for an F-1 visa), a
     Guardianship Appointment Letter, and copies of the passport, student visa and I-94, plus
     proof of health insurance.
  5. **Decision** (outline): international applicants are part of the MACS review; no separate
     international decision date is published.
  6. **Pay tuition in full** (accent, `Paid in full`): international tuition is paid in full
     ($23,562 for 2026–27; 2027–28 rates publish when enrollment opens). No due date is
     published.
- **Watch-outs.** `g912`: (a) the priority order in the priority round: siblings of current
  MACS students, children of MACS staff, participating Catholics of the school's parish or a
  parish without a school, participating Catholics of a parish with its own school, those
  outside Mecklenburg County and surrounding areas, then non-participating Catholic and
  community members; (b) every offer depends on finishing the current school year, and offers
  may be rescinded; (c) Options at Charlotte Catholic: a student new to MACS may be considered
  if the school finds it can meet the student's needs, and a current (past 3 years)
  neuropsychological, psychological or educational assessment is required. Paraphrase; never
  copy the page's misspellings. `intl`: grades 9 and 10 only. Each states a fact; none
  compares Charlotte Catholic with another school. The user can trim them at review.
- **Stat tiles (3):** `End of Feb 2027` (priority deadline) · `Mar 15` (decisions by email) ·
  `$120` (application fee). No band-count tile.
- **Rules (2), no markdown in `rules[].text`:** MACS runs admissions for Charlotte Catholic,
  and the file is complete only when every checklist item, recommendation and record is in;
  the priority round closes the last day in February 2027, then admission is rolling while
  seats remain.
- **Aid strip:** need-based Family Individualized Tuition (FIT) through Clarity, $65 to
  submit; 2027–28 FIT applications opened in November 2026; a FIT application complete by
  March 1, 2027 gets its determination by email on March 16, 2027; new families are encouraged
  to apply at the same time as the admission application; admission decisions are made without
  regard to aid. Contact the MACS Business Office, 704-370-3265, macsbilling@rcdoc.org.
  `button: 'Financial Aid & Tuition'`. **No NC Opportunity Scholarship or ESA+ content**: no
  shipped guide's aid strip carries state funding (the Gaston Day decision), and the Financial
  Aid card already covers it.
- **Comparison rows:** `{ all }` for the priority deadline, decisions, application fee
  ($120), testing fee (not stated; no admission test), enrollment deposit ($150 per new
  student, 2026–27), aid (Clarity, FIT by March 1, 2027). Per-band cells keyed `g912 / intl`
  for: entry grades (9–12 / 9–10), English test (none / TOEFL iBT 87 or iTEP Slate or TOEFL
  Junior), records (report cards and test scores, current and prior year / two most recent
  years of test results and transcripts, translated), recommendations (principal and teacher,
  both), extra documents (baptismal and birth certificates, health form / plus I-20 info,
  guardianship, passport, visa, I-94, insurance), tuition payment (payment plans from June /
  paid in full).
- **Contacts:** Sissie Kilby, Director of Admissions (MACS), slkilby@rcdoc.org, 704-370-3273 ·
  Martha Platarote, Administrative Assistant & Latino Liaison (MACS), mhplatarote@rcdoc.org,
  704-370-3265 · Jane Carano, campus tours, jscarano@charlottecatholic.com, 704-543-1127.
  Address: Charlotte Catholic High School, 7702 Pineville Matthews Rd, Charlotte, NC 28226;
  admissions office (MACS), 1123 S. Church Street, Charlotte, NC 28203. House phone form
  (hyphens), digits kept.
- **Disagreeing pages: `// VERIFY (dev note, 2026-12-19)` in the header comment, never
  parent-facing:**
  - aid processor: the school page says results are "processed by FACTS on a monthly basis"
    (undated); MACS assesses need through Clarity (dated 2027-28). Print MACS.
  - Continuous Enrollment Fee: the web page and the PDF swap the PK and returning-student
    lines; both say $150 per new student, the only figure printed.
  - the school page's "Admissions Coordinator" vs MACS's "Director of Admissions", same
    phone. Follow MACS.
  - Jane Carano's email domain is `.com` as printed, where the school's other staff use
    `.org`. Print as published.
- **Not carried** (in the record only): the MACS open-house tile "Information Session October
  15th 9:00 am" (no year, past); the New Family Resources 2026 dates (prior cycle); the
  "Class of 2028 Application" Google Form (not admissions).
- **Not published** (stated as such where a card holds it, never blank): an interview; a
  shadow day; an entrance test for grades 9–12; a testing fee; a future open-house or
  information-session date; any international deadline, decision date or payment date;
  2027–28 fees and tuition.
- **Structural depth:** mirror Hickory Grove. Fill `headline`, `cycle`, `stats`, `rules`,
  `spineNote`, each band's `deadlines` / `steps` / `watchOuts` / `checklistCallout` /
  `checklistRows`, `aid`, `comparison.rows`, `contacts`, `checklist` (`portalNote`,
  `aidPanel`, `contactPanel`, `disclaimer`) and `sources` (the 13 live URLs in the record's
  Source URLs table, minus the contact form page if it adds nothing). Shared text in module
  constants, as Cannon and Gaston Day do.
- **Compare cells: expected unchanged.** All nineteen were re-verified 2026-12-19. They change
  only if `check:admrows` forces it, and then the fix belongs in the guide.

## Approvals needed

**None.** Adding a school to an existing area is automatic (CLAUDE.md, §6 of
`DATA-SCHEMA.md`). An International band is a shipped shape (Hickory Grove). No new card,
field, component or style, so no design-project step. If the build finds a field no shipped
guide has, stop and ask. This is not a deploy authorization.

## Source material

Both files are staged and **uncommitted**:

- `source-material/admissions/charlotte-catholic/Charlotte Catholic - Admissions - Grade-by-Grade Application Plans.md`
  (new). Read in Claude in Chrome on 2026-12-19. Every verbatim quote, the band decision, the
  placement-test decision, fees, aid, contacts, the three disagreements, the score, 13 live
  Source URLs and `## Method`.
- `source-material/admissions/_compare/Charlotte Catholic - Admissions - Compare Row Research.md`
  (edited): a dated `### Re-verification 2026-12-19 (/admissions-refresh)` entry saying it is
  superseded once the guide ships. Keep the file.

Stage explicit paths only.

**Source freshness:** charlottecatholic.org and discovermacs.org answer scripted fetches with
HTTP 403, so re-check in Claude in Chrome. **Confirm every quoted value in Chrome before
typing it.** If more than 7 days have passed since 2026-12-19, re-open each page first and
record a `### Re-verification <date> (plan cchsadmissions, implement)` entry under the
record's `## Method`. Watch for: 2027–28 fees and tuition (MACS posts them when enrollment
opens, 3/16/27 — the deposit row, the `intl` tuition and `adm-deposit` then move together);
an international deadline; the HS Placement Test event changing date or gaining a time.

## Out of scope

- Davidson Day (the last Compare-only school) and `ADMISSIONS_COMPARE_CYCLE`.
- The Financial Aid card, including its last-cycle "March 23, 2026" row.
- NC state scholarships on the Admissions card.
- A Grade 9 / 10–12 split.
- The Learning Support "Entrance testing" row for Charlotte Catholic.
- Rewording shipped Compare quals that `check:admrows` does not force.

## Steps

### Phase 1 — English

1. **Branch:** `git checkout main && git pull && git checkout -b feat/cchsadmissions`. Commit
   the two staged source-material files, staging those two paths only.

2. **Ingest.** Run the `ingest-source-material` skill over
   `source-material/admissions/charlotte-catholic/`. Confirm `src/data/schools.json` gives
   `charlotte-catholic` an `admissions` doc_count, the record folds onto `RULES.admissions`
   in `src/lib/metrics.ts`, and `npm run check:metrics` shows no new unmatched subtopic. If the
   ingest re-stamps other schools' admissions notes with only a new date, or reorders
   `schools.json` widely, revert those and restore HEAD order (memory
   `two-topic-ingest-reorders-manifest`; Gaston Day's notes).

3. **Confirm values in Chrome** (Claude in Chrome): the Apply Now and Tuition & Affordability
   pages and the February 2027 school calendar event, for every date, fee and quoted phrase
   the guide prints. If any differs, stop and ask.

4. **Write `src/data/admissionsPrograms/charlotte-catholic.ts`**, exporting `charlotteCatholic:
   AdmissionsProgram = { guide: { … } }` (check the name shadows no import). Every fact comes
   from the record, per *Decisions*.

   **Header comment:** the record's path; MACS runs admissions and why its pages count; the
   cycle and the inferred years (Oct 26, 2026 open; Feb 28, 2027 deadline; March 15 in 2027)
   with "never printed"; the two-band decision and why; the placement-test decision; the four
   `// VERIFY (dev note, 2026-12-19)` disagreements; the not-published list; that
   `rules[].text` renders raw.

   **Traps:** no `**` in `rules[].text`; never "the page says…": state the fact; never Feb 28
   or a year beside March 15; the placement test is never an admission requirement; no
   international date borrowed from the domestic band; no comparison with another school; no
   student named; staff carry name, role, email and phone only; nothing on human sexuality
   (none on these pages); plain language, grade 8–10.

5. **Register the school** in `src/data/admissionsPrograms.ts`: import the guide; add
   `'charlotte-catholic': charlotteCatholic` to `PROGRAMS`; rewrite the comment above
   `PROGRAMS` to "TWELVE schools, not thirteen. The other one (Davidson Day)", naming all
   twelve; add the `TITLE_OVERRIDES` entry with its comment.

6. **Title key:** add `"admissions.guide@charlotte-catholic": "Grade-by-Grade Application Guide —
   9–12 · International"` to `src/locales/en.json`, after `@gaston-day` (line 701).

7. **Register the band key:** add `['comparison.rows[].cells.g912', true]` to
   `PATH_OVERRIDES` in `scripts/i18n_fields.mjs`, after `pspk` (line 769), with a one-line
   comment.

8. **Move Charlotte Catholic off `COMPARE_ONLY`** in
   `scripts/check_admissions_compare_rows.mjs` (leaving `'davidson-day'`), then run
   `npm run check:admrows`. A finding is a date or amount in a Catholic cell the guide does not
   state: fix the guide to state it truthfully (`March 15`, `$120`, `$150`). Change a cell only
   if the guide cannot state it, and record why. Negative test: change the guide's `$120` to
   `$121`, confirm Charlotte Catholic `adm-app-fee` findings, restore byte for byte (`cmp`).

9. **Update the stale counts** to "one Compare-only / twelve guides" in each place listed in
   *Context*: the check's header and `COMPARE_ONLY` comment (add "and Charlotte Catholic left
   it when its guide shipped (plan `cchsadmissions`)"); the `data_dependents.json` title
   ("the one _compare/ live-page record", or name Davidson Day's); the `coverage_floor.mjs`
   comment ("one of 13 … two until Charlotte Catholic's, plan `cchsadmissions`"); the
   `metricValues.ts` Admissions comment; `CLAUDE.md:132` ("one of 13 schools holds no
   Admissions area"). Grep `two` and `eleven` in each before editing so only the Admissions
   count changes.

10. **NEW flag:** add `{ kind: 'area', school: 'charlotte-catholic', area: 'admissions',
    addedOn: '<merge date>' }, // plan cchsadmissions; date and sha/PR set at merge` to
    `NEW_CONTENT` in `src/data/newContent.ts`, after Gaston Day's admissions entry. Correct
    `addedOn` after merging if the UTC merge date differs.

11. **Card link:** `npm run check:cardlink`. A new title is a new name, not a rename; run
    `npm run check:cardlink -- --update` when it asks.

12. **Schema:** `npm run schema`, then `npm run check:schema`. Charlotte Catholic gains the
    Admissions area and leaves the Compare-only list. If the generator hard-codes the old
    count, fix `scripts/gen_data_schema.mjs`, never the doc.

13. **Build and check** (Verification, Phase 1), then the browser check. Commit the `en.json`
    key and the `newContent.ts` entry in their own commits so the audits can be scoped past
    them.

**→ STOP. `/implement` ends its turn after its adversarial review and waits for the user's
review of the English.**

### Phase 2 — Every other locale

Research prose goes into the **overlay layer**: `PROSE_TRANSLATED` in `src/lib/i18n.ts` (es,
bn, ht, te, fr, fa, it, hi, ar), topic `admissions` (plus `metric-values` only if step 8 or
the review changed a cell). **One chrome key** goes into the nine other `TRANSLATED`
catalogs: `admissions.guide@charlotte-catholic`.

Mechanism: `.claude/docs/prose-translation-architecture.md`; worked example: Phase 2 of
`gastondayadmissions.md` (*Implementation notes*).

1. `node scripts/i18n_extract.mjs --report --residual`: no unclassified admissions path
   (step 7 registered `g912`).
2. **Splice** the new units into `src/data/overlays/work/admissions.<lang>.json` with
   `scripts/i18n_splice_work.mjs`, per locale. **Never re-extract a real work file**: the
   extractor writes `t: ''` with no carry-over. Key by English text, never by index. Append,
   never insert.
3. **Translate** (nine translators, each writing an `of → t` map; one script applies them,
   asserting stamps, English, empty prior `t`, `**` count and digit runs). Keep as-is:
   `MACS`, `Clarity`, `FACTS`, `FIT`, `TOEFL iBT`, `TOEFL Junior`, `iTEP Slate`, `I-20`,
   `F-1`, `I-94`, `IEP`, `HS Placement Test` if the corpus keeps it, emails, phones; figures
   char-for-char (`$120`, `$150`, `$65`, `$23,562`, `87`). Dates translate per locale
   (`check:dates`). Staff titles take each language's generic form, never a gender read from
   a first name.
4. **Rebuild** the overlays for the touched topics.
5. **Measure the corpus** for how each locale already renders "Grades 9–12", "International",
   "priority round", "parish voucher", "participating Catholic" and "Director of Admissions"
   (Charlotte Catholic's Financial Aid and Faith overlays use several). Align to it.
6. **Add `"admissions.guide@charlotte-catholic"`** to the nine other `src/locales/*.json`
   catalogs beside each one's `@gaston-day`, from that locale's Hickory Grove title, changing
   only the band span. Commit it alone.
7. Run the Phase 2 checks, then commit into the same PR.

## Files touched

| File | Change |
|---|---|
| `source-material/admissions/charlotte-catholic/Charlotte Catholic - Admissions - Grade-by-Grade Application Plans.md` | new, staged during planning |
| `source-material/admissions/_compare/Charlotte Catholic - Admissions - Compare Row Research.md` | edit, staged: re-verification entry |
| `src/data/admissionsPrograms/charlotte-catholic.ts` | new: the guide |
| `src/data/admissionsPrograms.ts` | import, `PROGRAMS`, comment, `TITLE_OVERRIDES` |
| `src/locales/en.json` | `admissions.guide@charlotte-catholic` (Phase 1) |
| `src/locales/<9>.json` | the same key, translated (Phase 2) |
| `scripts/i18n_fields.mjs` | register `comparison.rows[].cells.g912` |
| `scripts/check_admissions_compare_rows.mjs` | remove from `COMPARE_ONLY`; counts in comments |
| `src/data/metricValues.ts` | Admissions comment (cells only if `check:admrows` forces) |
| `scripts/data_dependents.json`, `scripts/coverage_floor.mjs`, `CLAUDE.md` | count wording |
| `src/data/newContent.ts` | Charlotte Catholic admissions area entry |
| `src/data/schools.json`, `.claude/docs/*` | regenerated by ingest |
| `.claude/docs/DATA-SCHEMA.md` | regenerated by `npm run schema` |
| `scripts/card_link_names.json` | `check:cardlink -- --update` |
| `src/data/overlays/work/admissions.<9>.json` and their overlays | Phase 2 |
| `.claude/plans/INDEX.md`, this plan | status and PR |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`, then `npm run build`; read the exit code (`check:admrows`,
      `check:schema`, `check:cardlink`, `check:newcontent`, `check:spelling`,
      `check:consistency`, `check:live` are chained in).
- [ ] `npm run check:admrows`: green, reading the guide; the step-8 negative test fails for
      Charlotte Catholic and passes once restored.
- [ ] `npm run check:metrics`: no new unmatched subtopic.
- [ ] `npm run coverage:floor`: Charlotte Catholic's area count rose by one.
- [ ] `node scripts/check_plain_language.mjs --file src/data/admissionsPrograms/charlotte-catholic.ts`.
- [ ] `grep -n '\*\*' src/data/admissionsPrograms/charlotte-catholic.ts`: none in `rules` or
      `deadlines`.
- [ ] `grep -n 'Feb 28\|February 28\|Oct 26\|October 26' src/data/admissionsPrograms/charlotte-catholic.ts`:
      header comment only.
- [ ] `grep -n -i 'placement' …/charlotte-catholic.ts`: every hit says course placement, none
      says it decides admission.
- [ ] Browser check (`npm run build && npx vite preview`; Playwright with `domcontentloaded`,
      never `networkidle`) at `/school/charlotte-catholic/`: the Admissions section renders
      with its teaser; two band buttons swap tiles, steps and watch-outs; the title reads
      "9–12 · International"; `{ all }` rows span both columns; every source links; the card
      link from `npm run audit:cardlink -- --list` opens the card.
- [ ] Both checklists, `/school/charlotte-catholic/admissions-checklist/?band=g912|intl`:
      title, rows, aid and contact panels, and a print preview of one.
- [ ] Compare, Admissions view: Charlotte Catholic's nineteen cells unchanged; tooltips render.
- [ ] `npm run audit:mobile` at default scope, scoped past the `en.json` and `newContent.ts`
      commits. No `--all`: no render code changes.

### Phase 2 — Locales

- [ ] `node scripts/i18n_extract.mjs --report --residual`: clean.
- [ ] `npm run check:runtime`, `npm run check:live`.
- [ ] `npm run check:digits`, `npm run check:dates`.
- [ ] `npm run check:sepdrift -- --lang <each>`.
- [ ] `npm run check:money`, `npm run check:currency`, `npm run check:fr`, `npm run check:chrome`.
- [ ] `npm run i18n:leaks -- --lang <each>`.
- [ ] `npm run check:work` (a count change in the admissions work files is expected, as for
      Gaston Day; hand-scan the new units' script per locale).
- [ ] `npm run build`.
- [ ] `npm run audit:daterender` and `npm run audit:moneyrender` at default scope, scoped past
      the catalog commit.
- [ ] Browser spot-check in `es` and `hi`, plus `fa` or `ar`: the card, one checklist, and
      Compare's Charlotte Catholic cells.

## Risks

- **The placement test read as an admission test.** Every mention says course placement; the
  Compare `adm-test-9` cell stays "None", and its qual already says so.
- **An international date invented from the domestic band.** No `intl` tile or step carries a
  date; the band says none is published.
- **`g912` missing from `PATH_OVERRIDES`** ships English silently: step 7 plus `--residual`.
- **Last cycle's fees read as this cycle's.** Every fee says 2026–27; 2027–28 fees publish
  when enrollment opens on March 16, 2027.

## Open questions

- **International tuition figure on the card ($23,562, 2026–27):** **default:** carry it in
  the `intl` pay-in-full step, labelled 2026–27, since paying in full is the band's defining
  step and the figure is published; the user may drop it at the English review.
- **The `watchOuts` set:** defaults in *Decisions*; the user can trim at review.

## Implementation notes

### Phase 1 build, 2026-12-19

- **Source freshness / step 3:** every value was read on 2026-12-19, the build date. Step 3
  re-read them in Claude in Chrome before typing: Apply Now (26 strings), Tuition &
  Affordability (13, including the International $23,562 row under "2026-2027 Tuition
  Rates"), the MACS admissions team, the school's admissions page, the February 2027 school
  calendar (HS Placement Test, Saturday February 20, all day) and the Curriculum & Course
  Selection sentence. All unchanged; recorded as `### Re-verification 2026-12-19 (plan
  cchsadmissions, implement)` in the record. The ingest was re-run after that entry so the
  generated note carries it.
- **Ingest:** as for Gaston Day, both runs re-stamped the nine other schools' admissions notes
  with a date only and reordered `schools.json`. The notes were reverted and the manifest kept
  in HEAD order plus one document and one matrix row. `check:metrics`: no admissions
  subtopic unmatched (its one unmatched subtopic is Charlotte Christian's pre-existing sports
  podcast file).
- **Deviation — three comparison rows are per-band, not `{ all }`.** *Decisions* lists the
  priority deadline, decisions and aid as `{ all }` rows. An `{ all }` cell spans every
  column, so it would have put the domestic deadline, decision date and Clarity FIT dates on
  the International band, which the plan's own traps forbid ("no international date borrowed
  from the domestic band"). They are keyed `g912 / intl`, with the International cell saying
  no separate deadline or decision date is published, and aid "Not stated for international
  students" (the MACS pages do not say whether FIT reaches international students). The
  Hickory Grove precedent is the same (`intl: 'No separate international deadline is
  published'`). The recommendations, interview or shadow day (added in review pass 1),
  application fee, testing fee and enrollment deposit rows are `{ all }` (five); the table
  has 13 rows.
- **Sources: 12, not 13.** New Family Resources is left off the card's source row: it holds
  only 2026 dates, none of which the card carries. The Parish Voucher page is kept (it backs
  the voucher step). The school Contact Us page is kept for the school address.
- **Placement-test wording:** the spine note says "For 9th graders, course placement also
  uses the HS Placement Test" and the checklist row reads "9th grade: the HS Placement Test",
  so no line says who must sit it (a first draft said rising 9th graders "sit" it).
- **Phone form:** house hyphen form throughout (704-370-3273, 704-370-3265, 704-543-1127);
  MACS's `704.370.3273` and `(704)370-3265` appear only in the record.
- **`check:admrows`** passed on the first run with Charlotte Catholic off `COMPARE_ONLY` (220
  cells); no cell changed. **Negative test:** `$120` → `$121` in the guide gave exit 1 with
  two `adm-app-fee charlotte-catholic` findings; restored byte for byte (`cmp`), it passed.
- **Commits split for audit scope:** the `en.json` title key (`54c458a9`) and the
  `newContent.ts` entry (`414e357f`). `check:newcontent` reports the window on 2026-12-20
  UTC, so the entry's `addedOn` is corrected at merge if the merge lands on the 20th (UTC).
- **Checks:** `npx tsc -b` 0; `npm run build` 0 (every chained gate); `check:admrows` green;
  `check:cardlink -- --update` (1 new name); `npm run schema` + `check:schema` (Admissions
  12/13, Davidson Day the only absent school; no hard-coded count in the generator);
  `coverage:floor` Charlotte Catholic 10/13 areas (9 before); plain language clean; no `**`
  in `rules` or `deadlines`; `Feb 28` / `Oct 26` only in the header comment; every
  `placement` hit says course placement.
- **Browser check** (headless Chrome, `vite preview`): the card link
  `#admissions/grade-by-grade-application-guide-9-12-international` opens the card in view;
  the title reads "… — 9–12 · International"; two band buttons, each swapping tiles (4 / 3),
  steps (9 / 6) and watch-outs (3 / 1); the four `{ all }` rows span both columns; all 12
  sources link; both `?band=g912|intl` checklists render title, rows, aid and contact panels
  and the disclaimer, and a print PDF of the 9–12 sheet is clean; Compare (Admissions) shows
  Charlotte Catholic's cells unchanged; no page errors. `audit:mobile --since 414e357f`: no
  broken card and no page overflow at 320/360/390px; the comparison table scrolls inside its
  card (+130px), as Gaston Day's does.

### Faith & Spiritual Life changed too (review pass 1, #1, developer's pick; outside the plan's scope)

The new guide contradicted Charlotte Catholic's Faith card on the same page: What It Asks of
Families said the pages do not say whether admission asks for a pastor's letter, or whether a
family must be Catholic, while the guide prints MACS's pastor-signed Parish Participation
Voucher and its priority order (ending with community families). The developer chose to fix
it in this PR:
- `src/data/faithLife/charlotte-catholic.ts`: "A family's faith" and "Pastor's letter or
  parish proof" are now `published`, restating the MACS Apply Now page (a `MACS_APPLY`
  source); the Families headline names the MACS admissions pages; the Ask the School
  question now asks what the MACS application asks beyond the voucher; verify notes record
  the source and why.
- `src/data/metricValues.ts`: `faith-family-faith` → "Catholic priority",
  `faith-pastor-reference` → "For Catholic priority", with new tooltips (`check:faithrows`
  requires a non-`Not stated` cell once the row is published).
- `src/data/faithLife/README.md`: the "school's own pages only" rule records this as a
  one-school exception for two admission facts, not a general rule (pass 2, #3). No skill or
  `CLAUDE.md` rule changed.

**So `npm run build` stops at `check:live` in Phase 1, by design:** 5 stale stamps per
locale (three in `faith-spiritual-life`: the two row details and the Ask question; two in
`metric-values`: the two tooltips). Every gate before it passed, and every gate after it
(`check:chrome`, `check:runtime`, `check:moneytext`, `check:dates`, `check:spans`,
`check:news`, `check:photos`, `check:cardlink`, `check:newcontent`) passed on its own.
**Phase 2 must splice and translate `faith-spiritual-life` and `metric-values` too**, not
only `admissions`: the five reworded strings, the new Families headline (its old wording is
shared with other schools' cards, so it is a new unit rather than a stale one) and the two
new cell values ("Catholic priority", "For Catholic priority").

### Adversarial review 2026-12-19

Three passes, each by a fresh agent on `.claude/skills/implement/review.md`. Reviewed commit
`9f048b5c` (pass 1), then each pass's fix diff.

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (whole branch) | 9 | 8 | 1 | 8 | 0 |
| 2 (`9f048b5c..def056f5`) | 6 | 6 | 0 | 6 | 0 |
| 3 (`def056f5..2884f4d9`) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: pass 3 found nothing and nothing changed after it | | | | |

Pass 1:
- #1 (R1) must-fix, fixed (developer's pick, outside the plan's scope): the Faith card's two
  NOT STATED admission rows contradicted the guide; see the section above.
- #2 (R2) must-fix, fixed: the International "Paid in full" tile said "before enrollment"
  and its checklist row "Before enrolling"; MACS gives no timing. Now "no due date published"
  / "Not published".
- #3 (R3) should-fix, fixed: the Testing fee row said "no admission test" across both bands,
  while International requires an English test (final wording: pass 2, #4).
- #4 (R4) should-fix, fixed: the checklist's voucher row now reads "Catholic families: …".
- #5 (R5) minor, fixed: a comparison row "Interview or shadow day: Not stated".
- #6 (R6) minor, fixed: the stale "Six of the eleven schools" comment in
  `admissionsPrograms.ts` (final wording: pass 2, #6).
- #7 (R7) minor, fixed: "that course" had no referent (final wording: pass 2, #5).
- #8 (R8) minor, fixed: the priority watch-out keeps MACS's "applying to another school" and
  "Participating" qualifiers.
- R9 rejected: the international path is Step 4 of MACS's own Apply Now process, and the
  plan's Decisions use that wording.

Pass 2:
- #1 must-fix, fixed: `faith-family-faith` "Catholics first" contradicted the priority order
  (siblings and staff children come first); now "Catholic priority".
- #2 should-fix, fixed: the Families headline names the MACS admissions pages.
- #3 should-fix, fixed: the README exception is a recorded one-school exception.
- #4 minor, fixed: the Testing fee row is plain "Not stated", so it no longer adds a third
  "no entrance test" statement beside the Learning Support row (out of scope).
- #5 minor, fixed: "completed by a teacher" (the live sentence names no course and no
  "current").
- #6 minor, fixed: the comment says Davidson Day has no guide and its research feeds Compare
  only.

Pass 3: no findings. The International band and checklist, which the dumps cannot show, were
checked in the browser after pass 3: the three tiles, "no due date published", the
"Not published" due date, and Compare's two faith cells.

Fixed, not re-reviewed: none. Open: none.

**Left as found (the plan's *Out of scope*), noted by pass 1:** the Learning Support
"Entrance testing" row files the HS Placement Test under the ADMISSIONS chip; Compare
`adm-test-9`'s tooltip says the placement test is used "later"; the Financial Aid card's
March 23, 2026 row.

### Phase 2, 2026-12-19/20

English approved by the user. Phase 2 only; Phase 1 was not rebuilt.

- **Residual:** `i18n_extract.mjs --report --residual` clean (`g912` resolved).
- **Splice:** `i18n_splice_work.mjs` per locale, three topics, as the Faith note above
  required: admissions 1,517 kept / 132 added / 0 dropped; faith-spiritual-life 1,076 / 4 / 3
  (the two row details, the Ask question; plus the new Families headline); metric-values
  1,679 / 4 / 2 (the two tooltips; plus "Catholic priority" and "For Catholic priority").
  140 new units per locale. The dropped units' shipped translations went to the translators,
  who reused their wording (the handbook quote is the shipped rendering in every locale).
- **Translation:** nine parallel translators, each writing only an `of → t` map in a private
  scratch folder, from a per-locale glossary measured from the corpus (step 5: Grades 9–12,
  International, priority round, participating Catholic, Director of Admissions, placement
  test, fees, shadow day, Not stated / Not published, MACS, Clarity/FACTS/FIT, TOEFL/I-20).
  One script applied them all-or-nothing, asserting every stamp, matching English, an empty
  prior `t`, the `**` count, every digit run and no bidi mark.
- **Term calls:** MACS program and form names stay English as the corpus keeps them
  (Parish Participation Voucher, HS Placement Test, Info Sheet for the I-20, Guardianship
  Appointment Letter, Student Record Release Request, Continuous Enrollment Fee, Academic
  Achievement Program, Options, FIT); a lowercase "parish voucher" is translated. Staff titles
  take each language's generic form (es uses the office form "Dirección de Admisiones"). fr
  renders "pastor" as `curé` (Catholic priest), not `pasteur`. The placement test reads as
  course placement only in every locale.
- **Step 6:** `admissions.guide@charlotte-catholic` added to the nine catalogs from each
  locale's Hickory Grove title with only the band span changed; committed alone (`ac32efa1`).
- **Checks:** `check:runtime` and `check:live` resolve in all 9 (`check:live` had stopped
  Phase 1 at 5 stale stamps per locale); `check:digits` 0 of 1,260 units to review;
  `check:dates`, `check:money`, `check:currency`, `check:fr`, `check:chrome` pass;
  `check:sepdrift` exit 0 in all 9; `i18n:leaks` flags none of the 140 new units in any
  locale (its Charlotte Catholic hits are older units in other areas); `npm run build` exit 0.
- **`check_work_integrity.mjs`** reports the count changes (admissions 1,517 → 1,649,
  faith 1,079 → 1,080, metric-values 1,681 → 1,683) per locale and skips those files'
  language scan, as for Gaston Day. A scan of the 140 new units stood in: own script in
  bn/te/hi/fa/ar, no other Indic or Arabic-script letters, no Arabic ي/ك in `fa`, no
  Persian-only letters in `ar`; the only strings identical to English are `$120`,
  `TOEFL iBT 87` and two contact lines (name, email, phone).
- **Browser audits** scoped `--since ac32efa1` (Charlotte Catholic Admissions and Faith cards,
  Compare Admissions and Faith, the three checklists): `audit:daterender` clean in all 9,
  `audit:moneyrender` clean in es and fr.
- **Spot-check** in headless Chrome, es / hi / fa: the translated title renders; no English
  sentence from the new units on the school page (cards opened), both checklists or Compare
  (the two prefix hits were the kept address and the kept I-20 form names, the rest
  translated); none of the five replaced English strings appears; fa renders RTL; no page
  errors.
- **`newContent.ts`:** `addedOn` set to 2026-12-20, the merge date in UTC.
