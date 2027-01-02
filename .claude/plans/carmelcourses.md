---
name: carmelcourses
title: Carmel Christian's Middle School card moves to the 2026–27 guide, and its High School and Middle School courses get real descriptions
status: implemented
phases: 2
created: 2027-01-02
branch: fix/carmelcourses
prs: [709]
---

# Carmel Christian: 2026–27 Middle School courses and real descriptions

## Goal

Carmel Christian's Middle School card takes its core classes from a 2024–25 guide the school has
replaced. Most of its Middle and High School descriptions only repeat the course title ("The grade-6
science course."), because we believed the school's guides could not be read. They can. Move the Middle
School card to the 2026–27 guide, and say what each course covers.

**Done when** the Middle School card shows 54 rows from the 2026–27 guide, all 54 Middle and 90 High
School rows carry the descriptions in `carmelcourses-data/rows.txt`, the Elementary links open the
guide, all ten locales agree, and `npm run build` exits 0. Compare stays at **90 courses, 16 AP, 9
departments**.

## Context

Written from a `/course-offerings carmel-christian` refresh on 2027-01-02. Line numbers are from `main`
at `eef63d7c`: re-check them.

- `src/data/courseOfferings.ts`, `CARMEL_CHRISTIAN` (comment L6562, block L6573–6870):
  `divisions[0]` High (90 rows), `[1]` Middle (47), `[2]` Lower (11).
- `src/data/courseSubjects.ts`: `NOT_COURSES` L78, the school's row L130–157. Each claim cites a course
  by exact title, so a renamed row breaks `check:wizard`.
- `src/data/metricValues.ts`: `us-courses` L242, `us-departments` L368. Both are right as they stand.
- `src/data/artsPrograms/carmel-christian.ts` L47: `CC_GUIDE_ES`, the same wrong Elementary link.
- `src/lib/courseMatrix.ts`: every department name used here already has an alias, `'6th Grade': null`
  included. No edit.

### What the census found

| Level | Result |
|---|---|
| High | Same 2027–28 guide. All 90 titles, tags and departments match. Descriptions are thin, and `Educational Internship` is misleading: it is for students who want to become teachers |
| Middle | New edition. 47 → 54 rows. Language Arts 5 → 9, Math 7 → 9, one new required class. Bible, Spanish, Science, Social Studies and all 23 electives keep their titles and grades |
| Lower | Same guide, all 11 rows match. **Only the link is wrong** |

## Decisions

- **Move Middle School to 2026–27** — user, 2027-01-02.
- **One row per class on the guide's grid (p. 2)** for Language Arts and Math — user, 2027-01-02. It
  matches how the High School card is counted.
- **Rewrite both levels' descriptions from the guide** — user, 2027-01-02.
- **Name the five online languages, do not count them** in the Start Here wizard — user, 2027-01-02.
  French, German, Latin, Mandarin and American Sign Language come through a virtual program, for a fee.
  The Upper School subject count stays 31. Compare's language grid reads titles only, so it does not move.
- **Spanish 1-A and Spanish I-B keep their names** — the grid says "Spanish 7" and "Spanish 8", but the
  class page (p. 7) prints these. Same for the two full World Studies titles.
- **`Advanced Studies 8th Grade` has no "ELA"** — that is how the grid prints it.
- **The tag is `Advanced · Gr N`, not `Pathways`** — High School uses `Pathways` for a different level.
- **Cougar Community Time goes in `NOT_COURSES`** — it is closest to advisory and study skills, which the
  wizard never counts as a subject.
- **The eight High School Pathways rows say only that the level is offered** — the guide lists Pathways on
  its p. 4 grid and describes it nowhere. Do not invent a description.
- **No NEW flag** — no card, area or Compare cell is added.

## Approvals needed

None. No new card, field, tile or Compare row.

## Source material

Staged and uncommitted. Commit them as they are, by explicit path:

- `source-material/course-offerings/carmel-christian/Carmel Christian - Course Offerings - Curriculum Guide Full Descriptions Middle School 2026-2027.md` (new)
- `source-material/course-offerings/carmel-christian/Carmel Christian - Course Offerings - Curriculum Guide Full Descriptions High School 2027-2028.md` (new)
- `source-material/course-offerings/carmel-christian/Carmel Christian - Course Offerings - Curriculum Guide.md` (superseded note)
- `source-material/course-offerings/carmel-christian/Carmel Christian - Course Offerings - Elementary Curriculum Guide.md` (re-verification)
- `source-material/course-offerings/_shared/Carmel Christian - Course Offerings - Curriculum Edition Check 2027-01.md`
- `.claude/skills/course-offerings/sources.md` (the school's entry; a data update, so `SKILLS.md` does not change)
- `.claude/plans/carmelcourses.md`, `.claude/plans/carmelcourses-data/rows.txt`, `.claude/plans/INDEX.md`

The records hold condensed notes, not the guide's own sentences. Check a doubtful description against the
guide itself.

## Out of scope

- High School titles, tags, order and counts; the Lower School rows, teaser and note.
- The five online languages as wizard subjects or Compare chips.

## Steps

### Phase 1 — English

1. **Branch, and confirm the editions.** In Claude in Chrome, open
   `https://www.calameo.com/accounts/3203619`. Confirm no 2027–28 Middle School or Elementary guide has been
   added since 2027-01-02, and that the cover of `https://www.calameo.com/read/003203619afed2d83d614` still
   says 2026-2027. If a newer guide is up, stop and ask the user.

2. **Header comment and `guideYear`** in `courseOfferings.ts`. Rewrite the L6562 comment: it still says Lower
   and Middle School have no card and that the guides cannot be read. Say instead: High School from the
   2027–28 guide, one entry per level; Middle School from the 2026–27 guide, one row per class on its p. 2
   grid; Lower School from the 2026–27 guide, subjects by grade; all three are Calaméo flipbooks, read on
   screen. Set `guideYear: '2027-28'` (it follows the High School guide and is not shown on the page). In the
   `divisions[0]` comment, replace "Descriptions come from the guide's titles only."

3. **High School descriptions.** Replace the 90 `description` values in `divisions[0]` with the `#### HIGH`
   block of `carmelcourses-data/rows.txt`. Titles, tags and order there are already identical to the file.
   Join on department + title + tag, never on title alone (`Biology` appears twice) or on index.

4. **Middle School card**, `divisions[1]`:
   - `teaser`: "54 classes and electives from the 2026–27 Middle School guide. Math and language arts each
     come at three levels: grade level, honors and Advanced Studies."
   - `source`: `Carmel Christian 2026-27 Middle School Course Description Guide`; `sourceUrl`:
     `https://www.calameo.com/read/003203619afed2d83d614`
   - departments and rows: the `#### MIDDLE` block of `rows.txt`, in that order. The new department
     `6th Grade` (the guide's own heading) sits after Social Studies and holds Cougar Community Time.
   - replace the comment above the electives: core and electives now come from one guide, and the Electives
     page (`uREC_ID=587932`) matches it.

5. **Elementary link.** `divisions[2].sourceUrl` and `CC_GUIDE_ES` in `artsPrograms/carmel-christian.ts` both
   become `https://www.calameo.com/read/003203619741f2e73179f`.

6. **Start Here wizard**, `courseSubjects.ts`: `NOT_COURSES` → `['Study Hall', 'Cougar Community Time']`;
   middle `english: c('6th Grade ELA')`, `math: c('6th Grade Math')`. Add no subject. Expect Middle
   46 / 15 / 12 → **52** / 15 / 12, with Upper staying 90 / 31 / 9 and Lower 11.

7. **STEM record**, `source-material/student-clubs/_stem/carmel-christian.md`: the class is now "Intro to
   Engineering" (two places). The count of 5 does not change.

8. **Sweep.** `npm run dependents`, then `grep -rn` over `src/data`, `src/lib` and `scripts`, leaving out
   `src/data/overlays`, for `academics-elementary`, `uREC_ID=487132`, `Advanced Seminar`, `Language Arts 6`
   and `2024-25 Middle School Curriculum Guide`. Fix what is this school's. The College Support AP count
   (16), the Arts card's course names and the Faith card's Bible classes were checked on 2027-01-02 and
   already match.

9. **Ingest** with the `ingest-source-material` skill, for `course-offerings`. If more than one topic is
   rebuilt, put `documents` in `src/data/schools.json` back in `HEAD` order. The two new records must fold
   into the existing `curriculum` card. Then `npm run schema`.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** List the 54 Middle School rows
and a sample of the High School ones in the message, so the wording can be read without opening the site.

### Phase 2 — Every other locale

Research prose only: the nine `PROSE_TRANSLATED` locales (es, bn, ht, te, fr, fa, it, hi, ar). No
`src/locales/*.json` key is added. Mechanism: `.claude/docs/prose-translation-architecture.md`.

1. **Splice** `course-offerings` in every locale with `scripts/i18n_splice_work.mjs`. It joins by the stamp
   of the English text. **Never re-extract a real work file.** Run `--dry-run` first and read the dropped
   count: it should be this school's replaced strings and nothing else. Splice `the-arts` only if step 8
   changed prose there.
2. **Translate** about 150 added units per locale: 144 descriptions, the teaser, and the new tags
   (`Advanced · Gr 6`, `Honors · Gr 6` and so on; follow how each locale wrote `Honors · Gr 6–7`).
   Course titles and `source` labels stay in English. Keep `4,000–5,000`, `3D`, `AP`, `DSLR`, `MLA` and every
   figure char-for-char. Key the map by English text, never by index.
3. **Build** the overlays with `scripts/i18n_build_overlay.mjs`, per locale.

## Files touched

| File | Change |
|---|---|
| `src/data/courseOfferings.ts` | Carmel: comment, `guideYear`, 90 High School descriptions, Middle School card, Elementary link |
| `src/data/artsPrograms/carmel-christian.ts` | one link constant |
| `src/data/courseSubjects.ts` | two claims, one `NOT_COURSES` entry |
| `source-material/student-clubs/_stem/carmel-christian.md` | course name |
| `src/content/…`, `.claude/docs/…`, `src/data/schools.json`, `DATA-SCHEMA.md` | regenerated |
| `src/data/overlays/**` | Phase 2 |
| the files under *Source material* | commit as staged |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean
- [ ] `node .claude/skills/course-offerings/survey.mjs --school carmel-christian` — rows 90 / 54 / 11, 16 AP, teaser and Compare agree
- [ ] Every row in `courseOfferings.ts` equals its line in `rows.txt` (department, title, tag, description)
- [ ] `npm run check:consistency`, `check:matrices`, `check:wizard`, `check:schema`, `check:cardlink`, `check:metrics`, `check:spelling` — pass
- [ ] `node scripts/plain_review.mjs --topic course-offerings --courses-markers --slugs carmel-christian --worklist <file>` — nothing open on this school's rows
- [ ] `npm run check:live` — fails in Phase 1 by design, and only for this school's changed strings
- [ ] Browser: `/school/carmel-christian/#course-offerings`, every panel open; the Middle School and Elementary source links open the right guide; the Arts card's Elementary link too

### Phase 2 — Locales

- [ ] `npm run build` — exits 0 (`check:live`, `check:runtime` included)
- [ ] `node scripts/check_work_integrity.mjs`, `npm run check:digits`, `check:sepdrift -- --lang <code>` for each locale, `check:fr`, `i18n:leaks -- --lang <code>`
- [ ] `npm run build && npx vite preview`, then `audit:daterender`, `audit:mobile` and `audit:rtlpunct` at their default scope (no render code changes)
- [ ] Spot-check es and hi by eye

**Merging is not publishing.** Stop after the merge; the user decides when to deploy.

## Risks

| Risk | Mitigation |
|---|---|
| A description says more than the guide does | `rows.txt` was written from the pages. The adversarial review should compare a sample with the guide on screen |
| The 2027–28 Middle School guide is posted before this ships (the 2023–24 and 2024–25 ones are dated May) | Step 1 checks first |
| The same High School title carries several levels | Join on department + title + tag |

## Open questions

- "Pathways" is not explained on either card. The school's booklet calls Pathways a program with individual
  service plans, specialized instruction, advanced studies, speech and language services and tutoring, but the
  High School guide never says what the level is — **default:** leave it unexplained on the card, as today.

## Implementation notes

**Phase 1 built 2027-01-02, English only, on `fix/carmelcourses`.** Every step landed as written.

- Step 1: no newer guide on the school's Calaméo account; both covers still read 2026-2027.
- All 144 descriptions were also read beside the class text in both guides, on screen.
- `rows.txt` was updated with the review's fixes, so it still equals the app.
- The `plain_review.mjs` command under Verification had no mode option and only printed its usage. Corrected.
- `check:metrics` exits 1 as it did before this plan: none of its findings is about these files.
- `check:live` fails in Phase 1 as expected: 136 stale entries per locale, all from this school's old text.
- **For Phase 2:** `courseSubjects.ts` has no scope rule in `audit_scope.mjs`, so the browser audits widen to
  the full sweep. That file feeds only the Start Here wizard, so limit them with `--only carmel-christian`.
- **Phase 2 built 2027-01-02.** 166 units in each of the nine locales. All 157 course descriptions, notes and
  teasers were found translated on the rendered page in every locale; es, hi and ar were also spot-checked on screen.
- `check_work_integrity.mjs` exits 1 on any splice, because the string count changes (3,426 to 3,456). A direct
  comparison with `main` shows all 3,290 kept translations unchanged.
- The Phase 2 audits ran with `--since HEAD` before the overlays were committed, which limits them to the strings
  Phase 2 changed. Only `audit:mobile` has an `--only` flag.
- `/add-school` was considered: no area, card, skill or data module changed, so nothing in it needed to.

### Adversarial review 2027-01-02

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 | 13, plus 1 by the implementer | 8 in full or in part, plus R13 | 5 | 8, and R13 in this plan | 0 |
| 2 | 1 | 1 | 0 | 1 | 0 |
| 3 | 0 | 0 | 0 | 0 | 0 |

Pass 4 skipped: nothing was fixed after pass 3. Nothing is open or unreviewed.

- R1 AP 2-D Art & Design, "final exam" — rejected: the guide says it (p. 19)
- R2 US History, textbooks and current events — rejected: the guide says it (p. 14)
- R3 Honors Art IV, individual interests — rejected: the guide says it (p. 19)
- R4 Science of Technology, everyday technology — rejected: the guide says it (Middle School p. 16)
- R5 AP World History, historical arguments — rejected: the guide says it (p. 13)
- R6 Arts Appreciation left out worship — fixed
- R7 Musical Theatre, Broadway history attached to the scenes — fixed
- R8 Honors Christian Thought did not say what it covers — fixed
- R9 six unsupported phrases — two fixed (Honors Art III, Honors US History); the guide supports the other four
- R10 Advanced Studies rows left out the ability criterion — fixed, six rows
- R11 Art II portfolio approval, Spanish I-B credit timing — fixed; listing every prerequisite rejected as style
- R12 notes about our own app shipped in `src/content` — fixed, moved under `## Method`
- R13 the plan's wording command had no mode option — corrected above
- Implementer's own: Digital Photography I, "their own access" — fixed
- Pass 2, #1: three record notes thinner than the rows they support — fixed
