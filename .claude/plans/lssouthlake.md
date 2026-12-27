---
name: lssouthlake
title: Learning Support & Student Services for SouthLake Christian Academy
status: implemented
phases: 2
created: 2026-12-27
branch: feat/southlake-learning-support
prs: [670]
---

# Learning Support & Student Services for SouthLake Christian Academy

## Goal

Add the Learning Support & Student Services section to SouthLake's page, all six cards, and its sixteen
Compare cells. A parent can then see what the Academic Development Center does, what each program costs
and who to email. SouthLake becomes the seventh school with the area.

## Context

- The research is done: `source-material/learning-support/southlake-christian/SouthLake Christian Academy -
  Learning Support - Official Site Research.md`. Read it whole. It is the only evidence for this section.
- The rules are in `src/data/learningSupport/README.md`, the types and registry in
  `src/data/learningSupport.ts`. **Charlotte Country Day** is the depth and fee-row model;
  **Hickory Grove** is the model for the `[[504|…]]` and `[[iep|…]]` markers, which SouthLake needs because it
  names both plans.
- `/learning-support` GO, 2026-12-27: eligibility 2 of 3 cells published (the third is a stated gap);
  **15 published service rows of 24**, against a bar of 5; six named staff, all with published emails; a full
  2026–27 fee schedule.

## Decisions

- **Auto-run terms** (user, 2026-12-27, SouthLake only): no English-review stop, every confirmed review finding
  is fixed, own PRs are merged. Deploys and UX changes still wait for the user.
- **`IH_FEE` for every ADC program, both therapies and SEARCH.** The school says center programs are "not covered
  by general tuition". The therapists are contracted; the README rule makes a contracted provider the family pays
  `IH_FEE`. No page states a therapy price, who bills, or where sessions happen, so the cards say so and Ask the
  School asks.
- **`IH` for accommodations, testing accommodations, counseling and the nurse.** No page attaches a fee to them.
- **Entrance testing is `ADM`,** as for every school.
- **Psychoeducational evaluation is `NS`.** The pages use evaluation results and never say who tests.
- **The director is "Iva Bas"**, the name on the center's own page.
- **The counselor's email is the directory's** (the counseling page prints another). Dev-only comment, no card text.
- **Search and Teach grades conflict** (JK–1 on the page, JK–2nd Grade on the fee schedule). The card says the pages
  differ in Ask the School; elsewhere it says "young learners" or "from JK".
- **Staff list is the six people** in the research table. College counselors, deans and the athletic trainer sit on
  other cards. The two contracted therapists go in `therapy.people` with no email.
- **Colors** reuse SouthLake's School at a Glance pair: `#25205a` and `#c2972f`.
- **Empty panels** (Tutoring, Parent Referral Form, FAQs) are a `Method` fact. The card says only what the school
  publishes on tutoring: it costs extra and depends on need.

## Approvals needed

None. The six cards and the Compare rows exist.

## Out of scope

Any new card, row, tile pattern or component; the state scholarship; other schools' cards; a deploy.

## Steps

### Phase 1 — English

1. **Ingest** the new record with the `ingest-source-material` skill. Keep only SouthLake's changes: restore
   `schools.json` order and any other school's re-stamped note (memory `two-topic-ingest-reorders-manifest`).
2. **Write `src/data/learningSupport/southlake-christian.ts`** exporting `southlakeChristian`, and register it in
   `PROGRAMS`. Update the comment there that lists the researched schools, and the README's opening list.
   - `lead`: who the center helps, and that programs cost extra.
   - `stats`, four: `8` programs with a published price; `$2,700–$5,800` what a program costs in 2026–27 (authored so
     that fa and ar do not reverse it: "$2,700 to $5,800"); `4` Academic Development Center staff, a director and three
     teachers; `1` licensed school counselor. The label is "licensed school
     counselor". `check_ls_compare_rows.mjs` finds the counselor tile with `/counselors/i`, so widen that one pattern to
     `/counselors?/i` (it then also reads a single counselor, which makes the check stricter), and update its header
     comment and the README line that quote the plural. The Compare cell is `1`.
   - `eligibility`, `services` (seven verdicts, 24 rows), `therapy` (three items, two people), `testing`, `staff`, `ask`.
   - **Service rows**, in Country Day's order and groups:

     | Row | Code | Say |
     |---|---|---|
     | Specialized teachers | IH_FEE | A director and three teachers; NILD, reading and special-education training from their profiles |
     | Reading intervention | IH_FEE | Wilson ($3,375), Rx for Discovery Reading, Language Enrichment (grades 1–6), NILD |
     | Math intervention | IH_FEE | Rx 4 Discovery Math, Math Enrichment (grades 1–6) |
     | 1:1 / small-group instruction | IH_FEE | Mostly one-on-one, 45 minutes twice a week; Rx groups of 2 to 4 |
     | Executive-function coaching | IH_FEE | Tutorial Study Hall, middle and upper school, documented conditions; $3,000 individual, $2,700 group |
     | Learning-support class | IH_FEE | Tutorial Study Hall again: twice a week, one-on-one if a teacher is available |
     | Accommodations & learning plan | IH | The Educational Plan of Action (EPA) |
     | Specially designed instruction | NS | |
     | Self-contained / separate program | NS | |
     | Gifted / advanced | NS | |
     | Eligibility documentation | REQUIRED | Documentation for an EPA; evaluation results and teacher recommendations for a program |
     | Speech-language therapy | IH_FEE | Contracted pathologist, no price |
     | Occupational therapy | IH_FEE | Contracted therapist, no price |
     | Physical therapy | NS | |
     | Early identification (JK–2) | IH_FEE | SEARCH, a 20-minute one-on-one check of reading readiness; MAP benchmarks for everyone from kindergarten |
     | Testing accommodations | IH | In the classroom and during testing; who files College Board and ACT requests is not stated |
     | Entrance testing | ADM | May be required in any grade; no test named |
     | Psychoeducational evaluation | NS | |
     | Counseling & emotional support | IH | JK–12; one licensed school counselor; one-on-one, small group and classroom in the Lower School |
     | Emotional & behavioral intervention | NS | |
     | Crisis resources | NS | The counseling page lists books for parents and no crisis line |
     | School psychologist | NS | |
     | School nurse | IH | The Eagle Clinic, one nurse |
     | ESL / English-language support | NS | |

   - **Testing entries:** MAP benchmarks three times a year, K–8 (IH); SEARCH (IH_FEE); testing before NILD (code by
     what the pages say: a battery of testing, no price and no tester named, so NS with that text); psychoeducational
     evaluation (NS); how a program place is decided (IH: evaluation results, teacher recommendations, the director).
     No admission test.
   - **Ask:** one question per gap or conflict: what documentation and how recent; when to send an IEP or 504; which
     accommodations; whether the EPA costs anything; therapy price, place and billing; NILD 1 against NILD 2; whether
     prices are for the full year; Search and Teach grades; who evaluates; College Board and ACT requests; how a parent
     asks for help, since no form is posted; tutoring price; a need the school cannot serve; ESL. `asOf`
     December 27, 2026.
3. **Compare:** add `southlake-christian` to all sixteen `ls-*` rows in `src/data/metricValues.ts`, with a `sub` where
   others have one and a `qual` on each. **No dollar amount anywhere.** `npm run check:lsrows`.
4. **NEW flag:** `{ kind: 'area', school: 'southlake-christian', area: 'learning-support', addedOn: <UTC merge date> }`
   in `src/data/newContent.ts`.
5. **Second places:** `node scripts/coverage_floor.mjs` moves (11 of 13 areas); grep the other SouthLake cards for the
   ADC, counselor counts, MAP grades and fees, and make them agree. `npm run schema`.

### Phase 2 — Every other locale

1. Splice `learning-support` and `metric-values` with `node scripts/i18n_splice_work.mjs --lang <L>` for es bn ht te fr
   fa it hi ar, plus the content layer if the ingest adds blocks a page renders.
2. Translate, three translators at a time. Keep program names, the `[[504|…]]` markers and figures. Read the six shipped
   schools' translations of the same row for wording. `node scripts/i18n_build_overlay.mjs --topic <t> --lang <L>`.
3. Note keeps and soft spots in `src/data/overlays/NOTES.md`.

## Verification

- `npm run build` (in Phase 1 only `check:live` may fail, and only on shared notes this plan re-worded; expect none).
- `npm run check:lsrows`, `check:consistency`, `check:newcontent`, `check:plain` on the new file.
- Every price against the fee schedule; every quote against the record.
- Browser, every card open, at 1280 and 390, light and dark: six cards in order, no blank code cell, the need filter, the
  mailto links, the Compare topic with SouthLake in it.
- Phase 2: `check:digits`, `check:sepdrift`, `check_figures.py`, `i18n:leaks`, and the four scoped browser audits.

## Risks

- **The range "$2,700 to $5,800"** must stay in words: a dash range reverses in Farsi and Arabic.
- **An overlay path shift** if a row is inserted mid-array. Add keys to existing rows only.

## Implementation notes

- **Build:** English by a Fable agent, translations and checks in the planning session, one continuous run approved by the user (2026-12-27), so there was no stop between the phases.
- **Review:** pass 1, 11 findings; pass 2, 4; pass 3, none. All fixed. Pass 4 was not needed.
- **Contracted speech and occupational therapy are coded as an extra fee.** The center says its programs are not covered by tuition. No price is published.
- **School counseling is coded as included.** The center also lists mental health counseling among its services, without saying who gives it or what it costs. That became a question.
- **`check:lsrows` accepts a singular "school counselor" label,** because this school lists one.
- **Found in the browser, after the reviews:** the cost tile read "$2,700 to $5,800", and `stats[].value` is never extracted, so every language showed an English "to". It is now "$2,700–$5,800". The README says a tile value holds no words.
