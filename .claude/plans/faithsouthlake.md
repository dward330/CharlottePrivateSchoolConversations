---
name: faithsouthlake
title: Faith & Spiritual Life for SouthLake Christian Academy
status: implemented
phases: 2
created: 2026-12-27
branch: feat/southlake-faith-life
prs: [671]
---

# Faith & Spiritual Life for SouthLake Christian Academy

## Goal

Add the Faith & Spiritual Life section to SouthLake's page (all eleven cards) and its eleven `faith-*` Compare
cells. SouthLake becomes the seventh school with the area, and the first Presbyterian one whose church tie is an
affiliation rather than a ministry.

## Context

- The research is done, in two files under `source-material/faith-spiritual-life/southlake-christian/`
  (Official Site Research; Second Pass Gap Research). Read both whole. They are the only evidence.
- Rules: `src/data/faithLife/README.md`, types in `src/data/faithLife.ts`. **Charlotte Christian** is the model for
  shape and depth, **Carmel Christian** for the Sponsoring Church card, **Covenant Day** for a Presbyterian school.
- Check the draft against `.claude/skills/faith-life/review-lessons.md`, all twenty items, before handing over.
- `/faith-life` GO, 2026-12-27: 11 of 11 cards fillable against a bar of 6; six named people.

## Decisions

- **Auto-run terms** (user, 2026-12-27, SouthLake only): no English-review stop, every confirmed review finding is
  fixed, own PRs are merged. Deploys and UX changes still wait for the user.
- **Statement of faith:** printed from /about-us/mission-values as the record holds it, char-for-char. The opening
  paragraph and the first article are one string, because the school's list starts at that article.
- **Vision and core values** go in `beliefs.note`: the four values by name in `text`, the vision quoted in `muted`.
  The `values` field pairs each value with a Bible reference, and the school prints none, so it stays unset.
- **`outcomes`:** the four groups of the school's Expected Student Outcomes, each `text` made of that group's own
  items in page order.
- **Church card:** `church: 'SouthLake Presbyterian Church'`, `relationship` = the Handbook sentence, quoted. Rows:
  doctrine (Westminster Confession, Larger and Shorter Catechisms); founders; the first home in rented rooms at
  Huntersville First Baptist Church. Never "a ministry of" (that wording is only on an unlinked page). The board's
  "Pastor Ben Ressler" goes to Ask the School only as "which church does the board's pastor serve?".
- **Families card.** Published: students of other faiths ("welcoming students of all faiths"); chapel attendance
  ("All JK-12th grade classes attend chapel"); Bible class ("All students must take a Bible class each year");
  Christian values on and off campus (Handbook, Continuous Enrollment); teachers and staff (employment page). Not
  stated: a parent's own faith; pastor reference; church attendance; a statement of faith to sign; opting out.
- **Emily Messina** prints as "Director of Student Life" (the directory). The Upper School page's title goes in
  `verify` and on Ask the School.
- **Chapel day:** Wednesday for the Lower School (its page) and the Upper School (the profile). The Middle School's
  day is on no page of its own; the Arts card already says Middle and Upper School chapel is on Wednesdays, so check
  that card's source and make the two agree.
- **Retreats:** grades 7–12 go to Windy Gap in fall 2026 (guide and calendar); grade 6 has a one-day retreat; grade 5
  a day at a local venue; JK–4 day trips. Two days and nights. No exact dates.
- **The Upper School 2024-2025 Curriculum Guide is superseded.** No course description from it is printed.
- **Colors** reuse SouthLake's pair: `#25205a` and `#c2972f`.

## Approvals needed

None. The eleven cards and the Compare rows exist.

## Out of scope

A new card, row, tile pattern or component; other schools' cards; a deploy.

## Steps

### Phase 1 — English

1. **Ingest** the two records (`ingest-source-material`). Keep only SouthLake's changes: restore `schools.json`
   order and any other school's re-stamped note.
2. **Write `src/data/faithLife/southlake-christian.ts`** exporting `southlakeChristian`; register it in `PROGRAMS`;
   update the comment there and the README's opening list (seventh school).
   - `stats`, four: `Weekly` chapel, in every division; `2` "Bible credits to graduate" (a half credit each year, on
     all three diplomas); `7–12` grades that go to Windy Gap each fall; `5` hours each Student Mission Fellowship member
     volunteers a semester.
   - `chapel`: JK–2 session, 3–6 session (as the page says), Upper School, Middle School, Chapel Band, who speaks,
     parents welcome. The Gospel Project's four-year cycle.
   - `classes`: JK, K, 1, 2, 3, 4, 5–6, 7–8, then the five Upper School courses with `credit: '.5'` as the sheet
     prints it (0.5).
   - `retreats`, `groups` (Advisory, grade-level Bible studies, student-led Bible Study, Crown & anchor Discipleship
     Club, morning SMF meeting), `beliefs`, `church`, `families`, `service`, `staff` (six people), `parents` (Walking
     With Dads, Prayer Walk, chapel visits, PTF), `ask`, `asOf` December 27, 2026.
   - `ask`: one question per gap or conflict in the records.
3. **Compare:** the eleven cells in `src/data/metricValues.ts`, each with a `qual`; `LINKS` entries in
   `scripts/check_faith_compare_rows.mjs`.

   | Row | Value | Sub |
   |---|---|---|
   | faith-tradition | Presbyterian | affiliated with SouthLake Presbyterian Church |
   | faith-family-faith | All faiths welcome | a parent’s own faith is not stated |
   | faith-pastor-reference | Not stated | |
   | faith-staff-faith | Sought in hiring | |
   | faith-worship-required | All grades attend | |
   | faith-worship | Weekly | Wednesdays in Lower and Upper School |
   | faith-classes | Every year, JK–12 | 2 credits to graduate |
   | faith-retreats | Grades 7–12 | Windy Gap, each fall |
   | faith-service-hours | None published | |
   | faith-mission-trips | Seniors, every year | Puerto Rico |
   | faith-church-members | None published | |

4. **NEW flag:** `{ kind: 'area', school: 'southlake-christian', area: 'faith-spiritual-life', addedOn: <UTC merge date> }`.
5. **Second places:** Student Clubs (SMF, mission trips, Bible clubs), The Arts (Chapel Band, chapel day), Course
   Offerings (Bible courses, credits), School at a Glance (founding, first home), College Support (Windy Gap
   committee). Make them agree. An edit to an already-translated sentence is nine more edits: list each one.
   `npm run schema`.

### Phase 2 — Every other locale

1. Splice `faith-spiritual-life` and `metric-values` with `node scripts/i18n_splice_work.mjs --lang <L>` for es bn ht
   te fr fa it hi ar, and the content layer if the ingest adds blocks a page renders.
2. Translate, three translators at a time. The statement of faith is translated whole. Reuse each locale's shipped
   wording for the same terms. Build overlays per topic.
3. Notes in `src/data/overlays/NOTES.md`.
4. Re-capture *Home* and *Compare Schools - Faith & Spiritual Life* in the design project
   (`.claude/docs/design-sync.md`). One capture at the end of the whole SouthLake run covers every section.

## Verification

- `npm run build`; `check:faithrows`, `check:consistency`, `check:newcontent`, `check:plain` on the new file.
- Every article and quote char-for-char against the records. Run every review-lessons check.
- Browser: eleven cards in order, every card open, at 1280 and 390, light and dark; the Compare topic with SouthLake in
  it; Gaston Day (no data) shows no section.
- Phase 2: `check:digits`, `check:sepdrift`, `check_figures.py`, `i18n:leaks`, the four scoped browser audits, and
  quote-then-period endings and grade ranges read in fa and ar.

## Implementation notes

- **Build:** English by a Fable agent, everything else in the planning session, in one run (user, 2026-12-27).
- **The Middle School chapel day is not printed.** Only the superseded 2024-2025 guide gives it, so the Arts line lost its day too, and Ask the School asks.
- **Chapel attendance is NOT STATED.** The school says every grade attends, never that chapel is required. The Compare cell says the same.
- **The credits tile note** leaves out "a half credit each year", because no page says it that way.
- **The day-trips cell** gives no grade range, because the page still counts grades 5 and 6 in the Lower School.
- **Two answers changed in review:** the family-faith Compare cell reads "Students of all faiths", and the Worship Leader makes seven people on the staff card.
- **`scripts/data_dependents.json`** was updated outside the steps, to name this file.
- **The Clubs subhead** no longer says sophomores go on a mission trip. Only the 2025-26 profile lists that trip, and the footnote and Ask the School carry it.
- **Review:** pass 1, 17 findings; pass 2, 5; pass 3, 2; pass 4, none. All fixed.
- **Phase 2:** 201 distinct strings in nine locales, notes in `src/data/overlays/NOTES.md`. Puerto Rico on the Clubs footnote now matches the Faith card's spelling in te, hi and ar.

## Risks

- A quote's opening or closing mark claiming more of the sentence than was quoted.
- The word "Sponsoring" in the card's shared title is stronger than "affiliated": the card's own text carries the
  school's word.
