---
name: ccdcourses
title: Charlotte Country Day's course cards move to the 2026–27 Upper School guide and the rewritten Middle School pages
status: implemented
phases: 2
created: 2027-01-02
branch: fix/ccdcourses
prs: [705]
---

# Charlotte Country Day: 2026–27 courses

## Goal

Charlotte Country Day's Upper School card is built from the 2025–26 course guide, and its Middle
School card from pages the school has since rewritten. Move both to what the school publishes now,
with everything that restates them (Compare, the Start Here wizard, College Support, The Arts).

**Done when** the school's Upper card shows 125 entries from the 2026–27 guide, its Middle card
matches the live grade pages, Compare reads **120** courses and **25 AP + 18 IB**, all ten locales
agree, and `npm run build` exits 0.

## Context

Written from a `/course-offerings charlotte-country-day` refresh on 2027-01-02. **The research record
holds the school's own text for every row**; this plan says what to change. Line numbers are from
`main` at `2611e078`: re-check them.

- `src/data/courseOfferings.ts`, `CHARLOTTE_COUNTRY_DAY` (comment L2260, block L2267–3222):
  `divisions[0]` Lower (10 rows), `[1]` Middle (38 rows), `[2]` Upper (121 rows).
- `src/data/metricValues.ts`: `us-courses` L239, `advanced-courses` L299 and its qual L327–330,
  `us-departments` L365 (stays `'9'`).
- `src/data/courseSubjects.ts`: `NOT_COURSES` L79, the school's row L217–249. Every claim cites a
  course by exact title, so a renamed or removed row breaks `check:wizard`.
- `src/lib/courseMatrix.ts`: `Non-Departmental` is a bundle (`null`), so its titles need no alias
  (an unmatched title there is a note, not a failure). `Science` already has a department alias.
- `scripts/data_dependents.json`, entry `course-offerings`, lists every restatement.

### What the census found

| Level | Result |
|---|---|
| Upper | New edition. Guide index 117 → 120 lines; AP 23 → 25; IB 18 → 18; departments 9 → 9; rendered rows 121 → 125. 8 added, 4 dropped, 1 renamed |
| Middle | Rewritten pages. 38 → 38 rows: math 9 → 8, English and social studies 6 → 8, science 5 → 4, the rest the same count |
| Lower | No differences. **Do not edit `divisions[0]`** |

## Decisions

- **Move to 2026–27** — user, 2027-01-02. The Back-to-School page links it and the school's own
  department pages carry its text, though the curriculum page still links 2025–26.
- **Remove the Middle School Engineering row** — user, 2027-01-02. Its section is gone from the
  school's pages. The Grade 5, 6 and 7 Science rows mention the engineering design process instead,
  and the wizard stops counting engineering as a Middle School subject here.
- **Counting rule unchanged** — line by line from the *Total Index of Courses by Department*,
  sub-headings left out, AP Music Theory counted twice because it is printed twice.
- **Architectural Design Studio and II are two rows**, like Improvisation I and II — each has its own
  entry and prerequisite.
- **AP Physics C prints no physics grade** — the guide's table and text name courses that no longer
  have an entry, and the profile names AP Physics 1. We do not pick.
- **General Music stays** — the grade pages leave it out, but the live Middle School overview page and
  music page both name it.
- **Grade 5 and Grade 8 Health lose the wording about reproduction** — the site is rated E for everyone.
- **The profile's 26 AP stays in College Support** beside the guide's 25 — two school figures, both
  shown with their source.
- **No NEW flag** — no card is new.

## Approvals needed

None. Both user calls are made, and no card, row, field or layout is added.

## Source material

Written, uncommitted, **stage by explicit path**:

- `source-material/course-offerings/charlotte-country-day/Charlotte Country Day - Course Offerings - Curriculum Guide Full Descriptions 2026-2027.md` (new: sources, method, counts, index of app rows, the school's text)
- `… - Curriculum Guide Full Descriptions 2025-2026.md` and `… - Curriculum Guide.md` (a "Superseded" line; health wording withheld)
- `source-material/course-offerings/_shared/Charlotte Country Day - Course Offerings - Curriculum Edition Check 2027-01.md` (a pointer line)
- `.claude/skills/course-offerings/sources.md` (this school's entry; data, not a skill change, so no `SKILLS.md` or Skills Guide edit)

The raw PDF is at `source-material/_raw/charlotte-country-day/2026-27CourseCatalogueFinal2_1.pdf` (gitignored).

## Out of scope

- The Lower School card, and any Compare row, card or component change.
- Global Exposure's line naming the electives World Religions and International Relations and AP
  Comparative Government (`internationalTravel/charlotte-country-day.ts:497`). Neither guide lists
  them, but the school's live International Studies page still does.
- Learning Support's ESL rows: they cite other live pages.
- `src/data/stemPrograms.ts`: its 19 courses all match the new guide.

## Steps

### Phase 1 — English

1. **Branch, and confirm the edition.** In Claude in Chrome, open
   `https://www.charlottecountryday.org/bucsnet/back-to-school/upper-school` and
   `https://www.charlottecountryday.org/cd-education/upper-school/us-curriculum`. Confirm the newest
   linked guide is 2026–27, SHA-256 `ead96c19…` (record, *Method*). If a 2027–28 guide is up, stop and
   ask the user. The school's pages answer `curl` with a 403.

2. **Header comment, `guideYear`, Upper School source.** In `courseOfferings.ts`:
   - the comment: 2026-27 guide, 120 index lines, 25 AP titles, 18 IB; Middle School is subjects by
     grade, with named courses mostly in math;
   - `guideYear: '2026-27'`;
   - Upper `source`: `Country Day Upper School Course Guide '26–27`; `sourceUrl`:
     `https://www.charlottecountryday.org/fs/resource-manager/view/e9b6fbf5-c35e-4f7a-8b64-2c6cc747fb84`;
   - Upper `teaser`: "120 course lines across 9 departments in the guide’s index — 25 AP courses AND 18
     IB courses plus the full IB Diploma core. That is the 2026–27 guide; the 2026–27 profile counts 26
     AP courses. Shown here as 125 entries, including four courses the guide describes but does not
     index."

3. **Upper School rows removed:** `Intermediate & Advanced ESL` (English), `Honors Physics I`
   (Sciences), `Exploring Computer Science` and `Advanced Topics in Computer Science` (Technology).

4. **Upper School rows added**, in guide order. Titles verbatim:

   | Department, position | Title | Tag | Description |
   |---|---|---|---|
   | Sciences, after Physics I | AP Physics 1 | AP | College-level physics covering motion, forces, energy, momentum, rotation and fluids, with lab work; for grades 11–12, or Grade 10 with department approval. |
   | History & Social Studies, after African American History | Honors Topics in Advanced Economics | Honors | A one-semester, college-level course in microeconomics and macroeconomics, taught through lectures, discussion and case studies; for grades 11–12. |
   | Fine Arts, after Supersonic | Chime Ensemble | Semester | Students play hand chimes as a group while learning to read music; no musical training is needed. |
   | Fine Arts, after Architectural Design Studio | Architectural Design Studio II | Gr 11–12 | Building materials, construction methods and three-dimensional design, with hands-on Maker Space projects; follows the first studio. |
   | Technology, first | Intro to Python & Logic | Semester | Writing and debugging code in Python, for grades 9–12; no coding experience is needed. |
   | Technology, second | AP Computer Science Principles | AP | How the internet works, how data is used and protected, and how algorithms shape decisions, with programming projects; requires 90 in Geometry or 85 in Honors Geometry, and no coding experience. |
   | Technology, after AP Computer Science A | Buccaneer Software Studio – Honors | Honors | Students who have finished AP Computer Science A work as a software team to build apps, web platforms and other large programs. |
   | Non-Departmental, after 9th Grade Seminar | Ethical Leadership in Practice: Centering Student Voice | Gr 10–12 | Students study leadership theories and apply them to real questions at the school, then make recommendations to school leaders; taught by the Head of School. |

   Add to AP Physics 1 its grades if the sentence stays under 30 words: 90 in Chemistry or 87 in Honors
   Chemistry, with Precalculus already taken or alongside.

5. **Upper School rows edited** (change only what is named):

   | Row | Change |
   |---|---|
   | Public Speaking and Professional Communication | title → `Public Speaking`; "Students write their own talks and presentations, practice in front of a small class, and learn from recordings and feedback." |
   | Honors Algebra II | drop "plus trigonometry and rational functions": "Much of the same material as Algebra II in much greater depth, with unfamiliar, non-routine problems; requires 90 in Geometry or 83 in Honors Geometry, plus teacher recommendation." |
   | Honors Chemistry I | math "(83 in Honors)" → "(85 in Honors)" |
   | AP Chemistry | "85 in Honors Chemistry" → "87 in Honors Chemistry" |
   | Organic Chemistry | "83 in AP or IB Chemistry" → "87 in AP or IB Chemistry" |
   | AP Physics C: Mechanics, E&M | "Calculus-based college physics in mechanics and electricity and magnetism, taken after a first physics course; requires AP or IB Calculus or higher, taken alongside." No physics grade |
   | Honors Chinese I–V | entry "90 in a current French, Spanish, or Latin class, or 85 in a current Honors class" |
   | Honors French II, III, IV | "85 in current Honors" → "87 in current Honors" |
   | AP French Language & Culture | "requires 87" → "requires 90 in Level 4 Honors" |
   | Marine Biology | "an expected overnight Charleston … trip" → "a required overnight data-collection trip to Charleston" |
   | Acting/Directing II | "Advanced acting and directing in a workshop, where students create original work and apply techniques to scripts across a range of genres." |
   | Improvisation I | "An in-depth introduction to responding spontaneously to ideas and situations, building ensemble skills, nonverbal communication and risk-taking." |
   | Improvisation II | "Refines performance skills and original work, and looks at the history of improvisational theater." |
   | IB Digital Society | keep the entry rule; lead with what it studies: "How digital systems such as AI, data and algorithms shape society; …" |

   Leave every other Upper row as it is.

6. **Middle School card.** `teaser`: "Eight math courses, up to Honors Geometry in Grade 8, plus
   grade-level subjects in five other areas." `notPublished`: "Country Day describes its Middle School
   grade by grade, mostly as subjects rather than named courses, except in math. It publishes no Middle
   School course catalog." `grades`, `source` and `sourceUrl` stay. Department `Science & Engineering`
   becomes `Science`. Rows, in this order (38):

   | Department | Title | Tag | Description |
   |---|---|---|---|
   | Mathematics | Mathematics | Gr 5 | Whole numbers, decimals, fractions, percents, polygons and the coordinate plane, applied to multi-step, real-world problems. |
   | | Mathematics | Gr 6 | Number operations, algebraic expressions and equations, ratios, data, statistics and probability. |
   | | Honors Pre-Algebra | Honors · Gr 6–7 | The Pre-Algebra topics in greater depth and at a faster pace. |
   | | Pre-Algebra | Gr 7 | Fractions, exponents, inequalities, proportions, percents, geometry, probability and statistics, leading to solving and graphing linear equations. |
   | | Honors Algebra | Honors · Gr 7–8 | The Algebra topics in greater depth and at a faster pace. |
   | | Honors Geometry | Honors · Gr 8 | Proofs, congruent and similar figures, right triangles, trigonometry, circles, area and volume, and coordinate geometry. |
   | | Algebra 8A | Gr 8 | Core algebra topics at a deliberate pace, from equations to introductory quadratics, preparing students for Algebra 1. |
   | | Algebra | Gr 8 | Linear equations and functions, systems, exponents, polynomials, factoring, quadratic equations, radicals and data analysis. |
   | English & Social Studies | Language Arts | Gr 5 | Nonfiction, fiction and poetry, with writing workshop, independent reading, grammar and vocabulary. |
   | | Social Studies | Gr 5 | U.S. history from Indigenous peoples and the Age of Exploration through the Civil War and Reconstruction, using primary and secondary sources. |
   | | Language Arts | Gr 6 | Literature and poetry on leadership, culture and the human experience, with memoir and other writing. |
   | | Social Studies | Gr 6 | Ancient civilizations, including Mesopotamia, Egypt, India, Greece, Rome, Mesoamerica and West African empires. |
   | | English | Gr 7 | Novels, short stories and poetry on identity, responsibility, technology and society, with analytical and creative writing. |
   | | World Geography | Gr 7 | The five themes of geography applied to regions of the world, with an introduction to global organizations such as the United Nations. |
   | | English | Gr 8 | Close reading of challenging texts, and analytical and creative writing with careful revision. |
   | | History | Gr 8 | How the United States has changed, from Reconstruction and immigration through World War II, the Civil Rights Movement and Watergate. |
   | Science | Science | Gr 5 | Hands-on investigations of the water cycle, matter, electricity, living things and flight, using the engineering design process. |
   | | Science | Gr 6 | Astronomy and geology, using the scientific method and the engineering design process. |
   | | Science | Gr 7 | Life and physical science through the human body, including cells, genetics, energy, chemistry and waves, with the engineering design process. |
   | | Science | Gr 8 | Environmental science, including biodiversity, water and air pollution, waste, climate change and population ecology. |
   | Modern & Classical Languages | Spanish | Gr 5–8 | Listening, speaking, reading and writing through conversation, stories, authentic materials and projects. |
   | | French | Gr 5–8 | the same, worded differently |
   | | Latin I | Gr 7–8 | A two-year course in Latin language and culture; students switch from French or Spanish, or qualify to take both. |
   | Fine Arts | Visual Art | Gr 5–8 | A year-long course in Grades 5 and 6, and one of five arts students may choose for Grades 7 and 8. |
   | | Band | Gr 5–8 | All fifth graders try it for a trimester; students may then choose it in Grade 6, and again for Grades 7 and 8. |
   | | Choir, Orchestra | Gr 5–8 | the same facts as Band, each in its own sentence |
   | | Drama | Gr 5–8 | the same facts as Visual Art, in its own sentence |
   | | General Music | Gr 5 | keep "Gr 5"; "Students sing and play melodies, rhythms and chords on a variety of instruments." (music page) |
   | PE, Health & Advisory | Physical Education | Daily | Daily classes in fitness and a variety of sports; eighth graders choose activities that fit their interests. |
   | | Health | Gr 5 | Human growth and development, and healthy relationships with friends and trusted adults. |
   | | Health | Gr 6 | Nutrition and how the body uses energy from food, with team-building activities in the spring. |
   | | Health | Gr 7 | Identity, stress management, coping skills, mental well-being and responsible decision-making. |
   | | Health | Gr 8 | Human growth and development, and responsible decision-making. |
   | | Counseling | Gr 5 | Monthly classes on naming emotions, setting goals, managing stress and solving conflicts. |
   | | Counseling | Gr 6 | Monthly classes on healthy choices, resisting peer pressure, goal setting and clear communication. |
   | | Library Program | Gr 5–8 | Independent reading, research and digital literacy, taught with classroom teachers. |
   | | The Advisory Program | Gr 5–8 | A small group that meets daily with an advisor, who mentors each student and keeps in touch with the family. |

   The health sentences above are the whole of what may be printed. Never add back the withheld text.

7. **Compare**, `metricValues.ts`: `us-courses` `'117'` → `'120'`, comment "… Total Index of Courses by
   Department, 2026-27 guide, PDF p. 9–10, counted 2027-01-02"; `advanced-courses` → `'25 AP + 18 IB'`;
   its qual → "… The 25 AP count is from the 2026–27 guide; the 2026–27 profile counts 26."
   `us-departments` stays `'9'`.

8. **Start Here wizard**, `courseSubjects.ts`:
   - `NOT_COURSES`: `['Counseling', 'Library Program', 'The Advisory Program']`;
   - middle: `math: c('Mathematics')`, `latin: c('Latin I')`, delete `engineering`;
   - upper: `publicSpeaking: c('Public Speaking')`, `computing: c('Intro to Python & Logic')`; add
     `economics: c('Honors Topics in Advanced Economics')` and
     `leadership: c('Ethical Leadership in Practice: Centering Student Voice')`.

9. **College Support**, `collegeSupportPrograms/charlotte-country-day.ts`:
   - L587: the guide now has AP Computer Science Principles (from 10th grade) and AP Computer Science A,
     then **Buccaneer Software Studio**, an honors semester after AP Computer Science A. Keep that the
     profile lists no post-AP CS course;
   - L627 (`verify`): the catalogue is now 2026–27 and holds 25; it has no AP Comparative Government;
   - L631 (`verify`): post-AP computer science is answered by the 2026–27 guide;
   - L961 checklist: delete "Does Advanced Topics in Computer Science still run?".
   L583 (AP Physics 1 before AP Physics C) is the profile's own statement and stays.

10. **The Arts**, `artsPrograms/charlotte-country-day.ts`: add `'Chime Ensemble'` to the entry-level
    Upper School list (L240) and to the L84 line; `boardNote` L256 "15 groups and classes" → 16, and
    "Percussion Ensemble needs no musical experience" → Percussion Ensemble and Chime Ensemble need none.
    "Eight ensembles" is the school's own figure: leave it. Then see whether the Arts row in
    `artsMatrix.ts` L67 needs anything (none expected).

11. **Sweep.** `npm run dependents`, then `grep -rn` the old titles and values (`117`, `23 AP`,
    `Honors Physics`, `Exploring Computer Science`, `Advanced Topics in Computer`, `Too Good For Drugs`,
    `Information Literacy`, `bc87ead7`) over `src/data`, `src/lib` and `scripts`, excluding
    `src/data/overlays`, and fix what is this school's.

12. **STEM record**, `source-material/student-clubs/_stem/charlotte-country-day.md`: its Method note says
    the app's list lacks AP Physics 1 and AP Computer Science Principles. Add a dated line: it now has both.

13. **Ingest** with the `ingest-source-material` skill, for `course-offerings`. If more than one topic is
    rebuilt, put `documents` in `src/data/schools.json` back in `HEAD` order. Then confirm
    `src/content/course-offerings/charlotte-country-day.json` and
    `.claude/docs/course-offerings/charlotte-country-day.md` no longer match
    `grep -iE "sexual|puberty|reproductive system"`. The shipped copy does today. Then `npm run schema`.

**→ STOP. `/implement` ends its turn here and waits for the user's review.**

### Phase 2 — Every other locale

Research prose only: the nine `PROSE_TRANSLATED` locales (es, bn, ht, te, fr, fa, it, hi, ar). No
`src/locales/*.json` key is added. Mechanism: `.claude/docs/prose-translation-architecture.md`.

1. **Splice** `course-offerings`, `metric-values`, `college-support` and `the-arts` in every locale with
   `scripts/i18n_splice_work.mjs`. It joins by the stamp of the English text. **Never re-extract a real
   work file.** Read the dropped count: it should be this plan's edits and nothing else.
2. **Translate** the added units. Course titles and `source` labels stay in English. Grades, scores and
   dates follow `src/data/overlays/NOTES.md`; figures are copied char-for-char.
3. **Build** the overlays with `scripts/i18n_build_overlay.mjs`, per topic and locale.

## Files touched

| File | Change |
|---|---|
| `src/data/courseOfferings.ts` | Country Day Middle and Upper cards |
| `src/data/metricValues.ts` | two cells, comments, one qual |
| `src/data/courseSubjects.ts` | subject claims and `NOT_COURSES` |
| `src/data/collegeSupportPrograms/charlotte-country-day.ts` | four lines |
| `src/data/artsPrograms/charlotte-country-day.ts` | Chime Ensemble, board count |
| `source-material/student-clubs/_stem/charlotte-country-day.md` | dated line |
| `src/content/…`, `.claude/docs/…`, `src/data/schools.json`, `DATA-SCHEMA.md` | regenerated |
| `src/data/overlays/**` | Phase 2 |
| the five files under *Source material* | commit as staged |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean
- [ ] `node .claude/skills/course-offerings/survey.mjs --school charlotte-country-day` — `guideYear` 2026-27; rows 10 / 38 / 125; teaser, rows and Compare agree
- [ ] Count rows tagged exactly `AP` in the Upper card: 25
- [ ] `npm run check:consistency`, `check:matrices`, `check:wizard`, `check:schema`, `check:cardlink`, `check:metrics`, `check:spelling` — pass
- [ ] `node scripts/plain_review.mjs --topic course-offerings --courses-markers` — nothing open on the new rows
- [ ] `npm run check:live` — fails in Phase 1 by design, and only for this school's changed strings
- [ ] Browser: `/school/charlotte-country-day/#course-offerings`, every panel open, and Compare › Course Offerings. The Upper source link opens the 2026-27 guide

### Phase 2 — Locales

- [ ] `npm run build` — exits 0 (`check:live`, `check:runtime` included)
- [ ] `node scripts/check_work_integrity.mjs`, `npm run check:digits`, `check:sepdrift -- --lang <code>` for each locale, `check:fr`, `i18n:leaks -- --lang <code>`
- [ ] `npm run build && npx vite preview`, then `audit:daterender`, `audit:mobile` and `audit:rtlpunct` at their default scope (no render code changes)
- [ ] Spot-check es and hi by eye

**Merging is not publishing.** Never deploy. Suggest a `/consistency-self-scan charlotte-country-day`
once this is live, because a course count is restated in four other areas.

## Risks

| Risk | Mitigation |
|---|---|
| A new row shifts overlay paths and puts a translation on the wrong course | Splice by stamp; `check:live` and `check:runtime` |
| Two rows with the same title (Mathematics, Language Arts, Social Studies, Health, Counseling) | Tags carry the grade; English, Science and Health already repeat this way |
| `check:wizard` fails after the subject edits | It means a claim's title is not an exact row title: fix the claim |

## Open questions

- Does the school update its curriculum page to the 2026–27 link before this ships? **Default:** no effect; the app cites the new permalink.

## Implementation notes

### Phase 1, 2027-01-02

- **Edition confirmed.** The Back-to-School page still links the 2026–27 guide and the permalink returns
  SHA-256 `ead96c19…`. The curriculum page still links 2025–26. No 2027–28 guide.
- **AP Physics C.** The plan said calculus is "taken alongside". The guide's p. 8 table says previous or
  concurrent, so the row says "already taken or alongside".
- **AP Physics 1.** The row carries the whole entry rule from the p. 8 table: the plan's short form left out
  the 87 in math and the Physics I route.
- **Honors Topics in Advanced Economics.** The p. 8 table also asks for Precalculus and 87 in Algebra II (85 in
  Honors). Added to the research record, and since review pass 1 the row carries the whole rule.
- **Other changes from the plan, all picked at review pass 1.** General Music is tagged "From Gr 5" (step 6
  said keep "Gr 5"): the music page says "starting in fifth grade". College Support's AP Physics C line now
  credits the 2026–27 profile (step 9 said it stays). Grade limits were added to AP Computer Science
  Principles, Chime Ensemble and Buccaneer Software Studio, with the last one's permission route.
- `check:metrics` exits 1 on old advisories (raw files, `_stem` records), none about this change.
- `/add-school` reread: nothing to change.
- **Compare's innovation and design row.** Renaming the Middle School department to `Science` also takes this
  school's Middle School mark off that row (`["LS","MS"]` → `["LS"]`). It follows from removing the Engineering
  row. The `'Science & Engineering'` alias in `courseMatrix.ts` matched nothing afterward and is gone.

### Adversarial review 2027-01-02

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (`7c06f283`) | 10 | 9 | 1 | 9 | 0 |
| 2 (`e0ce0792`) | 2 | 2 | 0 | 2 | 0 |
| 3 (`0a11f335`) | 1 | 1 | 0 | 1 | 0 |

Pass 1:
- R1 General Music evidence and tag: fixed (music page quoted in the record, tag "From Gr 5").
- R2 Economics entry rule: fixed (the whole p. 8 rule is on the row).
- R3 AP Physics 1 before AP Physics C: fixed (credited to the profile; outside the plan's scope, picked by the developer).
- R4 College Support's computer science text had no guide link: fixed (the course guide is in that card's sources).
- R5 stale clause in the skill's `sources.md`: fixed.
- R6 25 AP beside 26 AP with no reason: fixed (the Upper School teaser and the Compare note now end
  "adding AP Comparative Government", which is longer than the text in steps 2 and 7).
- R7 grade limits on three rows, and the Software Studio's permission route: fixed.
- R8 "early grades" in the French row: fixed.
- R9 Compare's innovation and design row: fixed (noted above, unused alias removed).
- R10 "23 AP + 18 IB" in code comments: rejected, an example of how a compound value is added up.

Pass 2:
- 1 Implementation notes out of date: fixed.
- 2 permission route and Chime Ensemble grades missing from the record and a dev-only flag: fixed.

Pass 3:
- 1 notes left out the R4 and R6 wording changes: fixed by the R4 and R6 lines above.

Pass 4 skipped: the only change after pass 3 is this record.

**For Phase 2.** `src/lib/courseMatrix.ts` lost one unused line, so the browser audits may widen to a full
sweep by themselves. That line cannot change a page beyond this school's Compare column.

### Phase 2, 2027-01-02

- Spliced by stamp: 89 strings added and 84 dropped per locale (course-offerings 79/74, metric-values 3/3,
  college-support 5/5, the-arts 2/2). Every dropped string is one of this plan's edits, and no carried translation changed.
- **Spanish course titles.** Step 2 said course titles stay in English. Spanish already translates descriptive
  titles (the rule in `src/data/overlays/NOTES.md`), so its eight new descriptive titles are translated, such as
  "Taller de diseño arquitectónico II" under the existing "Taller de diseño arquitectónico". Bangla and Hindi
  translate only World Geography, as they do World History. Everything else stays in English.
- `check_work_integrity.mjs` reports 189 positional findings (21 per locale). It compares row N with row N, and a
  splice moves rows. Checked by stamp instead: 0 carried rows changed.
- The date, mobile and right-to-left audits ran as full sweeps, split by locale and in parallel. All pass.
