---
name: pdlearning
title: Add Providence Day School to Learning Support & Student Services
status: implemented
phases: 2
created: 2026-12-07
branch: feat/pdlearning
prs: [571]
---

# Add Providence Day School to Learning Support & Student Services

## Goal

Give Providence Day School (slug `providence-day`) the six-card Learning Support & Student
Services section that Hickory Grove, Cannon, Davidson Day, Charlotte Country Day and
Charlotte Catholic already have. It is built only from Providence Day's **live** pages,
chiefly the new Student Services page the late-2026 rebuild added
(`/around-campus/student-services`) and its three pop-up posts. The section has 24
rendered service rows (10 published, 14 NOT STATED), 5 Testing entries, 15 named staff
with published emails and 12 questions. Two stale lines in Providence Day's College Support
card are corrected so the two areas agree. Success: the section renders on
`/school/providence-day/` in all ten locales, and the five existing schools are unchanged.

## Context

- **History.** Providence Day was a NO-GO on 2026-10-26. Its research (PR #378) was deleted
  in PR #380 because the live site had dropped its Student Services page; the content
  survived only on a 2025-02 Wayback copy. The rebuild (plan `pdrevamp`, PR #551) put a new
  page back. The 2026-12-07 `/learning-support` run verified it and the user ruled GO.
- **Area contract:** `src/data/learningSupport.ts` holds the types, `LearningCode`,
  `LEARNING_NEEDS`, `LEARNING_SUPPORT_CARDS` (order: eligibility → testing → services →
  therapy → staff → ask) and `PROGRAMS` (L202–208: `cannon`, `'charlotte-catholic'`,
  `'charlotte-country-day'`, `'davidson-day'`, `'hickory-grove-christian'`; imports
  L197–201). The rules are in `src/data/learningSupport/README.md`.
- **Nearest precedent: `.claude/plans/cchslearning.md` (PR #372).** It is the step,
  verification and Phase 2 template, including the College Support correction pattern.
  Read its *Implementation notes* first: the ingest sweep, the `head.ts` meta-description
  fit, the quote-check method, and the Phase 2 scope measurement all apply here.
  `src/data/learningSupport/charlotte-country-day.ts` is the depth reference.
  `src/data/learningSupport/davidson-day.ts` is the precedent for **contracted on-campus
  therapy coded `IH_FEE`**, and for a therapist who appears in both `therapy.people` and the
  staff list.
- **Renderer:** `src/components/LearningSupport.tsx`. Code chips render `IH`, `IH · FEE`,
  `RF`, `REQUIRED`, `NOT STATED` (`learning.code.*`). `StaffPerson` has no phone field, so
  phone numbers are never rendered. The staff list scrolls only above 20 people; 15 do not
  scroll. The mailto subject is `"Providence Day School Inquiry"` (`schools.json` name).
  **This plan adds no chrome keys.**
- **College Support link turns on by itself.** `WholeClassBody`
  (`src/components/CollegeSupport.tsx` L836, L926) shows "See Learning Support & Student
  Services →" under the `support` rows once the school has the topic. Two strings in
  `src/data/collegeSupportPrograms/providence-day.ts` go stale when this section ships:
  - `wholeClass.support[2].text` (≈L1034) ends "On-site occupational therapy exists, but
    speech-language services are not published." Speech-language therapy **is** now
    published: "Providence Day currently contracts with two speech and language
    therapists."
  - `wholeClass.flags[0].text` (≈L1054, `kind: 'verify'`, dev-only but extracted) says the
    role wording came "from the Student Services page, which the 2026 site rebuild removed
    with no replacement." The page is back.
- **i18n:** `staff.people[].role` and `therapy.people[].role` are promoted in
  `PATH_OVERRIDES` (`scripts/i18n_fields.mjs`). Names and emails are not extracted.
  `PROSE_TRANSLATED` in `src/lib/i18n.ts` is `es, bn, ht, te, fr, fa, it, hi, ar` (confirm).
  `scripts/i18n_topics.mjs` L68 is a comment listing the learning-support schools.
- **Ingest:** Providence Day already has other topics, so ingest adds
  `src/content/learning-support/providence-day.json` and `learning-support` to its
  `schools.json` entry. That lengthens its meta description. Since cchslearning,
  `src/lib/head.ts` composes it to fit, and `check:seo` keeps it ≤160.
- **The site blocks scripts.** providenceday.org answers `curl` with a Cloudflare challenge
  (HTTP 403 "Just a moment..."). Any re-read of a PD page uses the Claude in Chrome
  extension. The Student Services pop-ups load their text **only on click** (Finalsite
  `a.fsReadMoreLink[data-slug="student-services-new-2026/post/…"]`, then read
  `.fsDialog.custom-post-popup`). The Finalsite CDN PDFs answer `curl` normally.
- **Skill docs that name the thinnest school.** `.claude/skills/learning-support/SKILL.md`
  L162–164 ("As of 2026-10-25 the thinnest is Hickory Grove, 14 published of 23 rendered
  rows…") and `.claude/SKILLS.md` L498–499 ("Hickory Grove today, 14 published rows"). With
  10 published rows, Providence Day becomes the thinnest, and the bar falls from 7 to 5.
  `.claude/docs/skills-guide.html` states no figure (L203 says only "the thinnest shipped
  school"), so the Skills Guide artifact needs **no** republish. Record that in the PR.

## Decisions

**User decisions** (2026-12-07, AskUserQuestion in the `/learning-support` session). This is
the approval record:

- **"Proceed to /plan (Recommended)"** on the GO. The bar is computed from the thinnest
  shipped school, Hickory Grove (14 published rows), so test 3 needs ≥7. Providence Day
  passes all four tests:
  1. an official page exists (Student Services, S1);
  2. 2 of 3 eligibility cells are verified (who is eligible, and scope);
  3. 10 published rows (the research handoff said 9 firm plus 2 judgment calls; this plan
     settles them at 10, see below);
  4. 15 named staff, all with published emails.
- **Colors "Navy + red from site CSS (Recommended)":** `{ brand: '#002855', gold:
  '#a83338' }`. These are providenceday.org's `:root` `--primary-color` and
  `--secondary-color`. (The app's PD badge red in `brands.ts` is `#be123c`; it is left
  alone.)
- **No new card.** The six cards were approved by the Hickory Grove handoff.

**Planning decisions:**

- **Live pages only.** The 2024 Lower School Learning Specialist job description (S12) is a
  filled vacancy that the Employment page no longer links. It is a lead, never a row (memory
  `no-sections-from-non-current-data`). So: no "Tier 3", no "Student Services Team, which
  meets weekly", no ERB extended-time process, no "academic support plan". The same goes
  for the 2015 magazine, the 2019–20 CAIS brochure, the 2022 nurse posting, the
  `cf_directory` profile and the podcast page.
- **Therapy is `IH_FEE`, following Davidson Day.** The school lists OT and speech as its own
  Student Services offerings, on campus, and "currently contracts with" the two speech
  therapists. The family pays the provider directly. Charlotte Country Day coded a similar
  setup `RF`; Davidson Day's contracted on-campus providers are the closer match.
- **"Early identification" is `IH`**, without CCD's "(JK–2)" band. Two live sentences
  support it: teachers "may also consult with the Learning Specialist" (S1b), and counselors
  work on "early identification and intervention" (S1a). No universal screening is published,
  and the row must not imply one.
- **"Crisis resources" is `NS`.** No crisis line is published live. The dossier's hotlines
  came from a stale search index of the Calendars page. The detail line may say counselors
  are trained in "crisis prevention and intervention".
- **"Emotional & behavioral intervention" is `NS`.** The counseling program's general
  "education, prevention, and intervention activities" names no separate service.
- **"Eligibility documentation" is `NS`.** S1b says who is served, but no page says what to
  submit or when, and the Admissions Process page asks for none.
- **Extended Day's "We do not offer one-on-one academic assistance" is not used.** It is
  about after-school care, not learning support, and in the scope cell it would read as a
  learning-support exclusion. Nothing is `EXCLUDED`.
- **Staff: the 12-person Student Services team plus the 3 Health Room staff, 15 in all**,
  as Charlotte Catholic included its health staff. Roles come from the Student Services
  page (S1). One exception: Lisa Bernard keeps the fuller Student Services role from the
  Middle School page, "Middle School Counselor and Student Services Department Chair".
  Ryan Harper's "and Head of Tennis Program" is dropped as not a Student Services role, and
  Margot Brinley is "Lower School Counselor" as on S1. The Lower School page's "Fifth Grade
  Counselor" is consistent with that and is not raised. Order: the department chair first,
  then by division (Lower, Middle, Upper), then the all-school coordinators, then health.
- **Joyce Harris is in `therapy.people` as well as the staff list.** Her title is "Tutoring
  and Related Services Coordinator", and S1c publishes her as the contact. The two
  therapists are unnamed. Davidson Day lists its therapists in both places.
- **No glossary markers.** PD's pages never say 504 or IEP. The `plan` cell says
  "504 plan or IEP" in plain words, as Charlotte Catholic does.
- **College Support:** reword `wholeClass.support[2].text` and `wholeClass.flags[0].text`
  **in place** (step 4). Neither is removed, so no sibling `at` path shifts. Add the Student
  Services page to that card's `sources`.
- **Shared strings are reused verbatim** where an existing school already has the same
  English, so they share stamps: group names, service names, `'Not listed by the school.'`,
  `'None named.'`, `'Not described on the school’s pages.'`, `'Speech-language'`,
  `'Occupational'`, `'Physical'`.

## Approvals needed

**None outstanding.** The GO and the colors were approved 2026-12-07. The six cards were
approved by the Hickory Grove handoff. Adding a school needs no UX approval, so there is no
design-project step. Deploying is out of scope.

## Source material

Written during `/learning-support` on 2026-12-07. Both files are **uncommitted**; step 1
commits them:

- `source-material/learning-support/providence-day/Providence Day - Learning Support - Official Site Research.md`
  holds:
  - provenance and the Source URL table S1–S13;
  - verbatim text of S1 and its three pop-ups (S1a counselors, S1b Learning Specialist,
    S1c OT / speech / tutoring);
  - the staff tables with each page's `mailto:`;
  - Lower School, Health and Wellness, Admissions Process, tuition and Extended Day
    excerpts;
  - the "Not found" list and **14 corrections to the dossier**.

  **Every quote in the data file comes from this file.**
- `source-material/learning-support/providence-day/Providence Day - Learning Support - Deep Research.md`
  is the AI lead sheet. It is **not a source**.

## Out of scope

- Compare (the area stays in `COMPARE_DEFERRED_TOPICS`).
- Any change to the other five schools' learning-support files.
- `src/data/brands.ts` PD color.
- The rest of PD's College Support card, and every other PD area.
- The Learning Support episode for PD (a later `/learning-support-episode`).
- Deploying.

## Steps

### Phase 1 — English

1. **Branch and stage the research.** From an up-to-date `main`, run
   `git checkout -b feat/pdlearning`, then `git status --short`. The two
   `source-material/learning-support/providence-day/*.md` files are this plan's. Never use
   `git add -A`.

2. **Ingest.** Run the `ingest-source-material` skill for the new folder. Expect:
   - `src/content/learning-support/providence-day.json` (new);
   - the PD learning-support note under `.claude/docs/` and its `.claude/docs/INDEX.md`
     line;
   - `learning-support` added to the `providence-day` entry in `src/data/schools.json`.

   Revert anything else the ingest touches: earlier ingests re-stamped other schools' note
   dates and reordered the manifest (memory `two-topic-ingest-reorders-manifest`).

3. **Write `src/data/learningSupport/providence-day.ts`**, exporting
   `providenceDay: LearningSupportProgram`. Follow `charlotte-country-day.ts` and
   `charlotte-catholic.ts` for layout and style.

   **Header comment:**
   - fetched 2026-12-07 in Chrome (Cloudflare blocks scripts), official live pages only;
     the research file path;
   - the Student Services page is new in the late-2026 rebuild; the pop-ups load on click;
   - IH_FEE basis: on-campus therapy and tutoring paid by parents to the provider; no rate
     is published;
   - the 2024 job description and other dated documents are deliberately unused;
   - no 504/IEP terms on the school's pages, hence no glossary markers.

   Use typographic `“ ” ’` in authored prose. Every `“…”` fragment is char-for-char from
   the research file, and no quote cuts a word at its edge (cchslearning's quote review).

   **Sources** — `Source` constants labeled `'providenceday.org — <page>'`:

   | const | label suffix | url |
   |---|---|---|
   | `SS` | `Student Services` | https://www.providenceday.org/around-campus/student-services |
   | `LS` | `Lower School` | https://www.providenceday.org/academics/lower-school |
   | `MS` | `Middle School` | https://www.providenceday.org/academics/middle-school |
   | `US` | `Upper School` | https://www.providenceday.org/academics/upper-school |
   | `HEALTH` | `Health and Wellness` | https://www.providenceday.org/around-campus/health-and-wellness |
   | `ADMIT` | `Admissions Process` | https://www.providenceday.org/admissions/admissions-process |
   | `TUITION` | `Tuition and Financial Assistance` | https://www.providenceday.org/admissions/tuition |
   | `COS` | `2026–2027 Upper School Course of Study (PDF)` | https://resources.finalsite.net/images/v1788362356/provday/lefyqhx5ttu0r4ajnpha/2026-2027UpperSchoolCourseofStudy.pdf |

   **`colors`:** `{ brand: '#002855', gold: '#a83338' }`, comment "Chargers — the school's
   own navy and red (providenceday.org :root --primary-color / --secondary-color)".

   **`lead`** (draft, plain-language hook applies):
   - strong: `'Providence Day’s Student Services Department has a Learning Specialist in every division and two school counselors in each. Its services are for students “diagnosed with learning differences as well as those undergoing psychoeducational evaluations.”'`
   - muted: `'Speech and occupational therapy and one-on-one tutoring happen on campus, paid to the provider. No rates are published.'`

   **`stats`** (4):
   - `{ value: '4', label: 'Learning Specialists', note: 'one each in the Lower and Middle School, two in the Upper School' }`
   - `{ value: '6', label: 'school counselors', note: 'two in each division' }`
   - `{ value: '2', label: 'contracted speech and language therapists', note: 'on campus for Lower School students; parents pay the clinician' }`
   - `{ value: 'TK–12', label: 'grades Student Services serves', note: 'from Transitional Kindergarten through 12th grade' }`

   **`eligibility`** — sources `[SS]`. No `intro`.
   - headline: `'Learning support is for students with a diagnosed learning difference or an evaluation under way. Families ask the Learning Specialists for accommodations.'`
   - eligible: `'“Services are available to students who have been diagnosed with learning differences as well as those undergoing psychoeducational evaluations.” Teachers may also consult a Learning Specialist about a student who seems to be struggling.'`
   - plan: `'The school’s pages do not say how a 504 plan or IEP from another school is handled. Families “may seek classroom and standardized testing accommodations through the Learning Specialists.”'`
   - scope: `'“In the event students require more specialized services, the Learning Specialists will work with parents and school personnel to identify appropriate outside services when necessary.”'`

   **`services`** — headline:
   `'Every service the school’s pages describe, grouped and coded by who delivers it. Learning Specialist support has no published fee; tutoring and therapy are paid to the provider. Pick your child’s need to see what applies.'`

   **`verdicts`** (drafts; quotes are exact substrings of S1a–S1c and S2):
   - `read`: head `'Learning Specialists and paid one-on-one tutoring, but no named reading intervention.'`; body `'Lower School literacy is built on “structured literacy principles” in every classroom. The PD Tutoring Program offers “one-on-one tutoring in most subject areas and at all grade levels.”'`
   - `attn`: head `'Accommodations through the Learning Specialists; no executive-function coaching is named.'`; body `'Their “primary role” is to “help students become successful learners and self-advocates.” Families can request accommodations for classroom and standardized tests through them.'`
   - `math`: head `'No math intervention is named.'`; body `'Kindergarten through fifth grade use Singapore Math. One-on-one tutoring is available at every grade, paid to the tutor.'`
   - `speech`: head `'Speech-language therapy on campus for Lower School students, paid to the clinician.'`; body `'“Providence Day currently contracts with two speech and language therapists.” The pages do not say whether Middle or Upper School students can be seen.'`
   - `motor`: head `'Occupational therapy on campus for Lower School students; no physical therapy is listed.'`; body `'OT covers handwriting, sensory regulation and motor skills, “on the school campus with payment from the student’s parents directly to the therapist.”'`
   - `social`: head `'Two school counselors in each division.'`; body `'The counseling program has three parts: “direct counseling services, indirect support services, and creating social-emotional programming for all students.” Counselors also “partner with families, therapists, and other treatment providers.”'`
   - `gifted`: head `'No gifted program is described.'`; body `'The school’s pages describe no gifted identification or services.'`

   **`groups`** — group names exactly as CCD's.

   *Learning & academic support*
   | service | code | needs | detail |
   |---|---|---|---|
   | Specialized teachers | IH | read, attn, math | `'Four Learning Specialists: one each in the Lower and Middle School and two in the Upper School. They help students “become successful learners and self-advocates.”'` |
   | Reading intervention | NS | read | `'No reading intervention is named. Lower School literacy is built on “structured literacy principles” in every classroom.'` |
   | Math intervention | NS | math | `'No math intervention is named. Kindergarten through fifth grade use Singapore Math.'` |
   | 1:1 / small-group instruction | IH_FEE | read, attn, math | `'The PD Tutoring Program offers “one-on-one tutoring in most subject areas and at all grade levels,” before and after school. Parents pay the tutor weekly or monthly; no rate is published.'` |
   | Executive-function coaching | NS | attn | `'Not listed by the school.'` |
   | Learning-support class | NS | read, attn, math | `'Not listed by the school.'` |
   | Accommodations & learning plan | IH | read, attn, math | `'Families “may seek classroom and standardized testing accommodations through the Learning Specialists.”'` |
   | Specially designed instruction | NS | read, math | `'Not listed by the school.'` |
   | Self-contained / separate program | NS | social | `'Not listed by the school.'` |
   | Gifted / advanced | NS | gifted | `'Not listed by the school.'` |
   | Eligibility documentation | NS | read, attn, math | `'Services are for students with a diagnosis or an evaluation under way, but the pages do not say what to submit or when.'` |

   *Therapy & related services*
   - `Speech-language therapy`, IH_FEE [speech]: `'“Providence Day currently contracts with two speech and language therapists.” Sessions are on campus for Lower School students, and parents pay the clinician directly.'`
   - `Occupational therapy`, IH_FEE [motor]: `'For Lower School students, on campus, “with payment from the student’s parents directly to the therapist.”'`
   - `Physical therapy`, NS [motor]: `'Not listed by the school.'`

   *Assessment*
   - `Early identification`, IH [read, attn, math]: `'Teachers “may also consult with the Learning Specialist” when a learning difference may be holding a student back. Counselors work with teachers and parents on “early identification and intervention.” No screening program is described.'`
   - `Testing accommodations`, IH [read, attn]: `'Requested through the Learning Specialists, for classroom tests and standardized tests. Who files College Board and ACT requests is not stated.'`
   - `Entrance testing`, IH []: `'TK and K: the WPPSI-IV and a School Readiness Screening. Rising 1st grade: the WPPSI-IV. Grades 2–4: the WISC-V. Grade 5 and grades 6–12: the ISEE. International applicants whose primary language is not English also send TOEFL scores.'`
   - `Psychoeducational evaluation`, NS [read, attn, math]: `'The school serves students “undergoing psychoeducational evaluations” but does not say who carries them out.'`

   *Wellness & health*
   - `Counseling & emotional support`, IH [social]: `'Two school counselors in each division offer “direct counseling services,” and Middle and Upper School students meet in small Advisory groups.'`
   - `Emotional & behavioral intervention`, NS [social]: `'Not listed by the school.'`
   - `Crisis resources`, NS [social]: `'No crisis lines are listed. School counselors are trained in “crisis prevention and intervention.”'`
   - `School psychologist`, NS [social]: `'None named.'`
   - `School nurse`, IH []: `'Health Room nurses are available 7:45 a.m. to 3:45 p.m., Monday through Friday, and Extended Day has its own nurse.'`

   *Language*
   - `ESL / English-language support`, NS []: `'Not described on the school’s pages.'`

   **Expected totals: 24 rows.**
   - IH **7**: Specialized teachers, Accommodations, Early identification, Testing
     accommodations, Entrance testing, Counseling, School nurse.
   - IH_FEE **3**: 1:1 / small-group instruction, Speech-language therapy, Occupational
     therapy.
   - NS **14**: Reading, Math, EF coaching, Learning-support class, SDI, Self-contained,
     Gifted, Eligibility documentation, PT, Psychoeducational evaluation, Emotional &
     behavioral, Crisis, School psychologist, ESL.

   **10 published, 14 NS, 0 EXCLUDED.** Count with a node one-liner after writing. Any
   other total is a mapping error. Before writing a NS detail, grep the five shipped files
   for the shared string and copy it exactly.

   `services.sources`: `[SS, LS, MS, US, HEALTH, ADMIT, TUITION]`.

   **`therapy`** — sources `[SS]`:
   - headline: `'Speech-language and occupational therapy happen on campus for Lower School students, paid to the provider. Physical therapy is not listed.'`
   - items: `{ name: 'Speech-language', code: 'IH_FEE', detail: 'Two contracted therapists; on campus; Lower School.' }`, `{ name: 'Occupational', code: 'IH_FEE', detail: 'On campus; Lower School.' }`, `{ name: 'Physical', code: 'NS' }`. Check the `detail` style against `davidson-day.ts`'s items and match it.
   - people: `[{ name: 'Joyce Harris', role: 'Tutoring and Related Services Coordinator', email: 'joyce.harris@providenceday.org' }]`
   - note: `'The therapists are not named. When a student needs more specialized help, the Learning Specialists work with parents to find outside services.'`

   **`testing`** — sources `[SS]`. Identification only; the admission tests stay in the
   Services "Entrance testing" row.
   - headline: `'Teachers and counselors flag a possible learning need, and the Learning Specialists arrange accommodations. The school does not say who does evaluations.'`
   - Entries:
     1. `IH`, `'Teacher consultation'`: `'Teachers “may also consult with the Learning Specialist when a potential learning difference may be interfering with a student’s academic progress.”'`
     2. `IH`, `'Counselors’ early identification'`: `'School counselors “collaborate with teachers and parents on early identification and intervention of children’s academic and social-emotional needs.”'`
     3. `IH`, `'Accommodations'`: `'Families “may seek classroom and standardized testing accommodations through the Learning Specialists.”'` muted: `'Who files College Board and ACT requests is not stated.'`
     4. `NS`, `'Psychoeducational evaluation'`: `'Services cover students “undergoing psychoeducational evaluations,” but the pages do not say who carries them out or whether the school keeps a list of evaluators.'`
     5. `NS`, `'Documents for an existing plan'`: `'The pages do not say what a family should send about an earlier diagnosis, 504 plan or IEP, or when.'`

   **`staff`** — sources `[SS, MS, LS, US, HEALTH, COS]`.
   - headline: `'Fifteen named staff: the four Learning Specialists, six school counselors, the Student Services Liaison, the Tutoring and Related Services Coordinator and three nurses.'`
   - people, in this order. Every address is copied from the research file's staff tables,
     never built from a pattern:
     1. Lisa Bernard — Middle School Counselor and Student Services Department Chair — lisa.bernard@providenceday.org
     2. Tom Pittard — Lower School Learning Specialist — tom.pittard@providenceday.org
     3. Margot Brinley — Lower School Counselor — margot.brinley@providenceday.org
     4. Jenny Gould — Lower School Counselor — jenny.gould@providenceday.org
     5. Julie Hill — Middle School Learning Specialist — julie.hill@providenceday.org
     6. Stephanie Davis — Middle School Counselor — stephanie.davis@providenceday.org
     7. Sarah Ramsden — Upper School Learning Specialist — sarah.ramsden@providenceday.org
     8. Emily Young — Upper School Learning Specialist — emily.young@providenceday.org
     9. Michele Mobley — Upper School Counselor — michele.mobley@providenceday.org
     10. Marissa Kohn — Upper School Counselor — marissa.kohn@providenceday.org
     11. Ryan Harper — Student Services Liaison — ryan.harper@providenceday.org
     12. Joyce Harris — Tutoring and Related Services Coordinator — joyce.harris@providenceday.org
     13. Anne Worgan — Health Room nurse (RN) — anne.worgan@providenceday.org
     14. Irene Lucia — Health Room nurse (RN) — irene.lucia@providenceday.org
     15. Lisa O’Neal — Extended Day nurse — lisa.oneal@providenceday.org *(typographic ’ in the name)*
   - note: `{ strong: 'To begin, contact your child’s division Learning Specialist.', muted: 'Tutoring, including summer tutorials, is arranged through the Tutoring and Related Services Coordinator.' }`

   **`ask`:**
   - headline: `'Twelve questions to take on the tour, covering what the school’s site leaves unanswered: prior plans, evaluations, costs, therapy beyond Lower School and support during the school day.'`
   - questions:
     1. `'How do you handle a 504 plan or IEP from a previous school, and who decides what support my child gets?'`
     2. `'What documents should we send about a diagnosis or evaluation, and should they come with the application or after enrollment?'`
     3. `'Who does psychoeducational evaluations? Do you keep a list of outside evaluators?'`
     4. `'What does the PD Tutoring Program cost, and what do speech and occupational therapy sessions cost?'`
     5. `'Can Middle and Upper School students see the speech or occupational therapist on campus?'`
     6. `'Is there a reading or math intervention beyond the classroom curriculum?'`
     7. `'Is executive-function coaching or a support period available during the school day?'`
     8. `'Who files College Board and ACT accommodation requests?'`
     9. `'Is there a school psychologist?'`
     10. `'Which crisis resources do you share with families?'`
     11. `'Is any English-language (ESL) support offered?'`
     12. `'Is there support for gifted learners?'`
   - asOf: `'December 7, 2026'`

   **Before moving on, re-read S1b and S1c in Chrome** (click each pop-up; see Context).
   A pop-up reworded since 2026-12-07 means its quotes are re-copied from the live text, and
   the research file gets a dated `## Method` note.

4. **College Support correction** in `src/data/collegeSupportPrograms/providence-day.ts`.
   - **`wholeClass.support[2].text`**, replaced whole (keep the bold):
     `'This is a **consultative** model. It is not a set program for students with learning differences. No LD track, resource room or accommodations course is published. Speech-language and occupational therapy run on campus for Lower School students, paid to the provider.'`
   - **`wholeClass.flags[0].text`** (`verify`, dev-only), replaced whole:
     `'The Upper School page (read 2026-12-03) names the counselors and learning specialists. The role wording (“successful learners and self-advocates”, “resource consultant”) is on the Student Services page, which the 2026 rebuild moved to /around-campus/student-services (re-read 2026-12-07).'`
   - **`sources`:** add, after the Upper School entry:
     `{ label: 'Student Services — Learning Specialists and therapy', url: 'https://www.providenceday.org/around-campus/student-services' }`.
   - Grep afterwards:
     `grep -n "speech-language services are not published\|removed with no replacement" src/data/collegeSupportPrograms/providence-day.ts`
     should give 0 hits.
   - **Provenance:** append a dated entry under `## Method` in
     `source-material/college-support/providence-day/Providence Day - College Support - Redesign Research 2026.md`.
     Its L1034 says `/academics/student-services` is "gone, no replacement". The entry
     records that the page returned at `/around-campus/student-services`, citing the
     learning-support research file. If the record has no `## Method` heading, add one at
     the end (memory `research-prose-renders-to-parents`).

5. **Register and update the school lists.**
   - `src/data/learningSupport.ts`: add
     `import { providenceDay } from './learningSupport/providence-day.ts'` after the
     hickory-grove-christian import, and add `'providence-day': providenceDay` as the last
     `PROGRAMS` entry, keeping the alphabetical order: `cannon`, `charlotte-catholic`,
     `charlotte-country-day`, `davidson-day`, `hickory-grove-christian`, `providence-day`.
   - `src/data/learningSupport/README.md` L4–7: "…then Charlotte Catholic (2026-10-26),
     then Providence Day (2026-12-07)."
   - `scripts/i18n_topics.mjs` L68 comment: add "Providence Day (2026-12-07)".

6. **Skill docs: the thinnest school moves.**
   - `.claude/skills/learning-support/SKILL.md` L162–164: "As of 2026-12-07 the thinnest
     is Providence Day, 10 published of 24 rendered rows, 15 staff; the richest is
     Charlotte Country Day, 18 of 24, 40 staff. So test 3 needs 5." Keep the sentence
     that says not to trust a number written there.
   - `.claude/SKILLS.md` L498–499: "(Providence Day today, 10 published rows)".
   - `.claude/docs/skills-guide.html` holds no figure. **No artifact republish**; say so in
     the PR body, per the CLAUDE.md rule that the guide and `SKILLS.md` move together.

7. **Regenerate and compile.**
   - `npm run schema`. Only PD's learning-support cells and the document count should
     change in `.claude/docs/DATA-SCHEMA.md`.
   - `npx tsc -b`, then `npm run build`. `check:live` is **expected red** in Phase 1 on the
     3 retired college-support stamps × 9 locales only (2 from step 4, 1 from the review's
     checklist fix; see Implementation notes). The source label is not extracted (measured). If it blocks the browser
     build, use `npx vite build && npm run prerender`.

8. **Browser check** (see Verification). Then commit with **explicit paths** after
   `git status --short`, push, verify the push (`git rev-parse HEAD` vs
   `git ls-remote origin feat/pdlearning`), and flip this plan to `english-done` and the
   INDEX row to `English shipped`.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** The stop
message should include:
- the row tally (24 / 10 / 14), and that PD is now the thinnest shipped section;
- the three `IH_FEE` rows and that no rate is published;
- the 15-person staff list and the title choices (Bernard, Harper, Brinley);
- the College Support rewording and the new source;
- the judgment calls: Early identification `IH`, Crisis `NS`.

### Phase 2 — Every other locale

Scope: `PROSE_TRANSLATED` (`es, bn, ht, te, fr, fa, it, hi, ar`; confirm in
`src/lib/i18n.ts`), topics `learning-support` and `college-support`. No chrome keys. The
mechanism is in `.claude/docs/prose-translation-architecture.md`. Follow Telugu's or Bangla's
rollout docs for method, never Italian's. cchslearning's Phase 2 notes are the nearest
precedent.

9. **Measure scope from a fresh extract.** For each topic, run
   `node scripts/i18n_extract.mjs --topic <topic> --lang __verify --out <scratch>` and diff
   its stamps against `src/data/overlays/work/<topic>.es.json`. Expected:
   - `learning-support`: roughly 70–100 **added** (PD) and **0 dropped**. Shared strings
     only gain `at` paths.
   - `college-support`: exactly **3 retired** (`support[2]`, `flags[0]` and the `checklist`
     question the review reworded; see Implementation notes) and 3 new. The source label is
     not extracted.

   Investigate any other drop before writing.

10. **Splice** with `node scripts/i18n_splice_work.mjs --lang <code> --topic <topic>`
    (`--dry-run` first), × 9 locales × 2 topics. Translate the added entries as
    stamp→translation maps, applied by stamp, **never by index** (memories
    `splice-not-reextract-for-new-school`, `parallel-locale-agents-collide`). Rules:
    - **Quotes** become translated quotations inside quote marks, as each locale already
      does for the other five schools.
    - **Figures are copied char-for-char:** `4`, `6`, `2`, `TK–12`, `2–4`, `6–12`, `5`,
      `7:45 a.m.`, `3:45 p.m.`, `1st`; for `hi`/`te`, store the English form. Times and
      ordinals follow each locale's existing renderings in this topic (`check:digits` is the
      report).
    - **Dates translate:** `December 7, 2026`.
    - **`fa`/`ar`:** store no bidi isolates (memory `rtl-overlays-store-no-bidi-isolate`).
    - **These stay Latin:** personal names, `PD Tutoring Program`, `Student Services`
      where it is the department's name, `WPPSI-IV`, `WISC-V`, `ISEE`, `TOEFL`, `SAT`,
      `ACT`, `College Board`, `TK`, `K`, `IEP`. Generic nouns around them translate.
    - **Staff `role` strings translate.** Never infer gender from a name: use the
      role-referent forms the earlier schools used.
    - **French:** run `check:fr` for identifiers.

11. **Rebuild overlays:** `npm run i18n:build -- --topic <topic> --lang <code>` × 9 × 2.

12. **Phase 2 verification** (below). Then:
    - commit with explicit paths, push and verify;
    - open the PR with `--body-file`. The body records the user decisions (GO, colors), the
      reversal of the 2026-10-26 NO-GO and why, the 14 dossier corrections in summary, and
      that the Skills Guide needed no republish;
    - `gh pr merge --squash --delete-branch`, then `git checkout main && git pull`;
    - flip the plan to `implemented` and the INDEX row to *Implemented* with the PR link;
    - add `## Implementation notes` for any deviation, and update memory
      `pd-learning-support-no-go` to "shipped".

    **Do not deploy.** End with "merged — ready to deploy whenever you want it".

## Files touched

| File | Change |
|---|---|
| `source-material/learning-support/providence-day/*.md` (2) | commit (written in planning) |
| `source-material/college-support/providence-day/Providence Day - College Support - Redesign Research 2026.md` | `## Method` entry: the Student Services page returned |
| `src/content/learning-support/providence-day.json` | new (ingest) |
| `.claude/docs/…` PD learning-support note, `.claude/docs/INDEX.md` | ingest output |
| `src/data/schools.json` | PD gains `learning-support` (ingest) |
| `src/data/learningSupport/providence-day.ts` | **new**: the data file |
| `src/data/learningSupport.ts` | import + `PROGRAMS` entry |
| `src/data/learningSupport/README.md` | school list |
| `scripts/i18n_topics.mjs` | comment only |
| `src/data/collegeSupportPrograms/providence-day.ts` | reword `wholeClass.support[2].text` and `flags[0].text`, and the `verdict.checklist[4]` question (review pass 1); add a source |
| `.claude/skills/learning-support/SKILL.md`, `.claude/SKILLS.md` | thinnest school → Providence Day |
| `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `src/data/overlays/work/{learning-support,college-support}.<lang>.json` ×9 | splice (Phase 2) |
| `src/data/overlays/{learning-support,college-support}.<lang>.json` ×9 | rebuilt (Phase 2) |
| `.claude/plans/pdlearning.md`, `.claude/plans/INDEX.md` | status |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`: clean (memory `trust-tsc-b-not-tsc-noemit`).
- [ ] `npm run build`: **exits 1 on `check:live` only**, with findings limited to the
      3 retired college-support stamps × 9 locales. Run every check chained after it
      separately; each must pass. Also run `check:seo` (PD meta description ≤160),
      `check:schema`, `check:spelling` and `check:cardlink`.
- [ ] **Row count:** a node one-liner over the `services` block prints
      `{ IH: 7, IH_FEE: 3, NS: 14 }`, i.e. 24 rows, 10 published.
- [ ] **Quote check:** every `“…”` fragment in the new file, the two College Support
      strings and the verdicts appears **case-sensitively** in the research file. Use
      cchslearning's method: strip `> ` prefixes and `**`, collapse whitespace, and ignore a
      single trailing `,` or `.` inside the closing quote. 0 misses.
- [ ] **Email check:** all 15 staff emails and the therapy contact's appear verbatim in the
      research file.
- [ ] **Negative greps on the new file:** 0 hits for `Tier 3`, `ERB`, `Heacock`, `988`,
      `Warmline`, `Responsive Classroom`, `Zones`, `Mikszan`, `Claire Bell`, `Director of
      Student Services`, `OT Fun`.
- [ ] **Browser check (required).** `npx vite preview`, real Chrome via Playwright
      (`channel: 'chrome'`, `domcontentloaded`, **not** `networkidle`), **every
      `<details>` forced open**, on `/school/providence-day/`:
  - six cards in order (eligibility, testing, services, therapy, staff, ask), no kickers,
    no Compare button;
  - navy/red colors, red only on rules and badges; dark-theme ink readable;
  - four tiles: `4`, `6`, `2`, `TK–12`;
  - **NOT STATED chips:** 14 in Services, 1 in the therapy strip, 2 in Testing, so 17 data
    chips (count legend samples separately). No blank code cells. The tally reads
    "10 published · 14 not stated";
  - the Speech and Motor filters show their verdicts;
  - Testing has 5 entries, none an admission test;
  - Therapy shows Joyce Harris with a mailto;
  - Staff: 15 rows, no scroll region, 15 mailto links with subject "Providence Day School
    Inquiry";
  - Ask has 12 questions and "December 7, 2026";
  - **College Support → Whole Class:** the reworded "Where it stops" row renders; the
    "See Learning Support & Student Services →" link is present and lands on the section;
    the new source shows under Show sources; the verify flag shows on the dev server only;
  - the other five schools' rows unchanged: HG 24 (incl. EXCLUDED, 23 rendered), Cannon 25,
    DD 27, CCD 24, CCHS 24;
  - overflow 0 at 1280 light, 1280 dark and 390 light;
  - every card deep link for the area opens its card
    (`/school/providence-day/#learning-support-and-student-services/<card>`; take the
    exact ids from `npm run audit:cardlink -- --list`);
  - `npm run audit:mobile` (scoped default): 0 overflow, 0 broken cards.

### Phase 2 — Locales

- [ ] `npm run build` exits **0**: `check:live` green, `check:runtime` resolves all nine.
- [ ] The splice drops nothing in learning-support and exactly the 3 expected
      college-support stamps.
- [ ] `npm run check:sepdrift -- --lang <code>` ×9: 0 drifted.
- [ ] `check_figures.py --topic learning-support` and `--topic college-support` ×9: no new
      findings versus `main`.
- [ ] `check:fr`, `check:bidi`, `check:fa`, `check:hi`, `check:script`, `check:dates`,
      `check:money`, `check:moneytext`, `check:currency`: clean. `check:digits` (report):
      triage anything it lists for the new units.
- [ ] `node scripts/check_work_integrity.mjs --base <Phase 1 commit>`: findings limited to
      the splice growth and the College Support swaps.
- [ ] `npm run i18n:leaks -- --lang <code>` ×9, diffed against a `main` baseline: no new
      hits.
- [ ] **Browser:** `es`, `hi`, `fa` and `ar` at 1280 (`?lang=<code>`), every card open, on
      `/school/providence-day/`: 0 English sentences in Learning Support or the edited
      College Support row; figures match English; in `fa`/`ar`, no range draws reversed
      (glyph-x scan of `TK–12`, `2–4`, `6–12`, `7:45 a.m. to 3:45 p.m.`).
- [ ] `npm run audit:mobile` scoped default, per locale as cchslearning ran it: 0 overflow,
      0 broken. No `--all`: this plan changes no render code (memory
      `browser-audit-scope-judgment`).
- [ ] `npm run audit:daterender` scoped default: no English date in the new cards.

## Risks

| Risk | Mitigation |
|---|---|
| A dated-document fact leaks in (Tier 3, ERB, hotlines, Heacock as specialist) | Live pages only; negative greps in Phase 1 |
| A pop-up changes between planning and build | Step 3 re-reads S1b and S1c in Chrome before moving on |
| `curl` reports PD's pages down (Cloudflare) | Use the Chrome extension for every PD page |
| On-campus therapy reads as included in tuition | Every therapy line says parents pay the provider; tiles say so |
| "Early identification" reads as a screening program | The row says "No screening program is described" |
| Ingest reorders `schools.json` or re-stamps other notes | Step 2 reverts everything outside PD learning-support |
| PD meta description passes 160 characters | `head.ts` composes to fit since cchslearning; `check:seo` confirms |
| Gendered role translations | Role-referent forms; never inferred from names |

## Open questions

- **Health staff in the list** (3 nurses). **Default:** include, as Charlotte Catholic
  did; raise at the Phase 1 stop.
- **Fourth tile** (`TK–12`) could instead be "3:40 p.m." (when MS/US tutorials start) or
  dropped to three tiles. **Default:** `TK–12`; raise at the Phase 1 stop.

## Implementation notes

### Phase 1 (English) — 2026-12-07

- **Built as planned**, with the review rewordings below. 24 service rows
  `{ IH: 7, IH_FEE: 3, NS: 14 }`, 10 published; 5 Testing entries, 15 staff, 12 questions.
  All quoted fragments match the research file case-sensitively (0 misses, 0 word cut at a
  quote's edge); all 16 emails appear verbatim; 0 hits on the negative-grep list.
- **Step 3 re-read:** S1a, S1b and S1c were opened in Chrome on 2026-12-07 and every quoted
  fragment the cards use was found word for word in the live pop-up text. No pop-up had
  changed, so no `## Method` note was added to the learning-support research file.
- **Therapy `items[].detail`** are written as short sentences ("Two contracted therapists,
  on campus, for Lower School students. No rate is published.") rather than the plan's
  semicolon fragments, matching Davidson Day's sentence style.
- **Ingest:** the single-topic rebuild appended every learning-support document to the end of
  `schools.json`; the manifest was restored to `main`'s order with only PD's two documents and
  matrix row added. The re-stamped notes of the other schools were reverted. The College
  Support research record's new `## Method` entry and markers reach no generated note or
  content chunk (only the notes' date stamps moved, reverted).
- **Review rewordings (developer's picks, pass 1):** lead strong now "Learning Specialist
  services are for students “…”"; lead muted now "Speech and occupational therapy for Lower
  School students, and one-on-one tutoring at every grade, are paid to the provider. No rates
  are published."; "in every classroom" dropped from the reading verdict and the Reading
  intervention row; staff note muted now "Summer tutorials can be arranged through the
  Tutoring and Related Services Coordinator."
- **Deviation: a third College Support string.** The Whole Class `checklist` question about
  testing accommodations ended "…and is occupational therapy billed directly to families?",
  which the reworded "Where it stops" row now answers. It now ends "…and how many Upper School
  students hold them?" (review pass 1, developer's pick; outside the plan's original scope).
  So `check:live` lists **3** retired college-support stamps × 9 locales in Phase 1
  (`dfa377e3`, `e8351d03`, `718bb2b3`), and Phase 2 translates 3 replacements.
- `npm run build` exits 1 on `check:live` only, with exactly those 3 stamps × 9 locales.
  Every check chained before it passed inside the build (`check:seo`, `check:schema`,
  `check:spelling`, `check:consistency` …); every check after it passed when run separately
  (`check:chrome`, `check:runtime`, `check:moneytext`, `check:dates`, `check:spans`,
  `check:news`, `check:photos`, `check:cardlink`). `npx tsc -b` clean. PD's meta description
  is 153 characters. The schema diff is the PD learning-support cells and the document count.
- **Browser (headless real Chrome, Playwright, every `<details>` open):** six cards in order
  with no kickers and no Compare button; `--brand #002855`, `--ls-gold #a83338`, chip ink
  navy; tiles `4 / 6 / 2 / TK–12`; 24 rows, 0 blank code cells; NOT STATED chips 14 Services +
  1 therapy + 2 Testing (plus 2 legend samples); group tallies sum to 10 published · 14 not
  stated; the Speech and Motor filters show their verdicts; Testing's 5 entries hold no
  admission test; Therapy shows Joyce Harris with a mailto; 15 staff, no scroll region, 15
  mailto links all with subject "Providence Day School Inquiry"; 12 questions and "December
  7, 2026"; College Support's reworded row renders, the "See Learning Support & Student
  Services →" link lands the section at 79px, the new source shows under Show sources, and
  the verify flag shows on the dev server only; other schools' rows HG 23, Cannon 25, DD 27,
  CCD 24, CCHS 24; overflow 0 at 1280 light, 1280 dark and 390; all six card deep links open
  their card at 80px. `audit:mobile` (scoped): 0 broken cards, 0 page overflow.

### Adversarial review 2026-12-07

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 | 8 | 6 | 2 | 6 | 0 |
| 2 | 2 | 2 | 0 | 2 | 0 |
| 3 | 1 | 1 | 0 | 1 | 0 |
| 4 (developer's request) | 0 | 0 | 0 | 0 | 0 |

Pass 1 (renumbered by severity; reviewer's number in brackets):
- #1 (R1) should-fix — College Support checklist question asked what the reworded row answers: **fixed** (OT clause dropped).
- #2 (R2) should-fix — lead credited the Learning Specialist eligibility sentence to the whole department: **fixed**.
- #3 (R3) should-fix — lead muted line dropped "Lower School" and called tutoring "on campus": **fixed**.
- #4 (R4) minor — "in every classroom" was our inference: **fixed** (dropped in two places).
- #5 (R5) minor — staff note widened "summer tutorials" to all tutoring: **fixed**.
- #6 (R7) minor — College Support research body still said speech not published: **fixed** (three lines marked superseded).
- R6 — `counselors: 5 vs 6` R8 pair: **rejected**, college counselors vs school counselors, a legitimate difference.
- R8 — status not yet flipped: **rejected**, the flip happens at the English stop by design.

Pass 2:
- #1 should-fix — the plan still expected 2 retired college-support stamps and showed the pre-review wording: **fixed** (counts in steps 7 and 9 and Verification; Implementation notes).
- #2 minor — the Method entry did not cover occupational therapy though a marker pointed to it: **fixed** (S1c sentence quoted; `TO VERIFY` marked confirmed).

Pass 3:
- #1 minor — *Files touched* still listed two College Support strings: **fixed** (the checklist question added), and re-reviewed in pass 4.

Pass 4 (outside the three-pass cap, run at the developer's request, 2026-12-07): checked
the pass-3 fix, this review record and the status flip. No findings.

Fixed, not re-reviewed: none.

Open: none.

### Phase 2 (locales) — 2026-12-07

- **Scope matched the plan, in all nine locales.** Splice: learning-support 490 kept, 79
  added, 0 dropped (569); college-support 1791 kept, 3 added, exactly the 3 expected dropped
  (`dfa377e3`, `e8351d03`, `718bb2b3`).
- **Translated by nine parallel agents, one per locale, each in a private scratch folder**,
  writing only a stamp→translation map (memory `parallel-locale-agents-collide`). The maps were
  applied centrally by stamp, to blank `t` only, refusing any map with a missing, extra, empty
  or bidi-control value. All nine hit the 5-hour usage limit mid-run and were resumed after
  the reset; none had written a map before stopping.
- **Integrity:** matched by stamp, 0 existing translations changed in any locale.
  `check_work_integrity --base af19b01b` compares by position, so it reports only the three
  College Support swaps and the Learning Support growth per locale (7 per locale, 63 total),
  the shape cchslearning recorded. A stopword census confirms each Latin-script locale holds
  its own language; bn/te/hi/ar new strings are 79/79 in their script, and fa's 9 without a
  Persian-only letter were read and are Persian.
- **Renderings the agents chose where no earlier entry existed:** "Health Room" kept in
  English in es/it/ht/te/bn/fa/ar, translated in fr ("infirmerie") and hi (हेल्थ रूम);
  "Advisory" follows each locale's existing treatment; fa/ar write grade numbers as digits
  (`پایهٔ 12`, `الصف 12`) so the digits match the English; it keeps "disturbi
  dell’apprendimento" for "learning differences", as its other schools' entries do.
- **Verification:** `npm run build` exits 0 (`check:live` green, `check:runtime` resolves all
  nine). `check:sepdrift` 0 drifted ×9. `check:fr/bidi/fa/hi/script/dates/money/moneytext/
  currency` clean. `check:digits`: 738 new units, 0 to review. `check_figures` ×9 × 2 topics
  and `i18n:leaks` ×9 identical to `main` apart from the string count. Real Chrome at 1280,
  every card open, es/hi/fa/ar: 0 English sentences in Learning Support, the old College
  Support English gone, tiles `4 / 6 / 2 / TK–12`, dates translated, 0 overflow; fa/ar ranges
  draw left to right (`2–4`, `6–12`). In ar at exactly 1280px `2–4` wraps across a line
  break; at 1100 and 900 it sits on one line in order. `audit:daterender` (scoped): clean in
  all nine. `audit:mobile` (scoped, ×9): 0 broken cards; 5 locales (bn, te, fa, hi, ar) show
  Charlotte Catholic overflowing 3–5px at 320px, caused by its Financial Aid & Tuition fee
  table (untouched by this plan, pre-existing).
