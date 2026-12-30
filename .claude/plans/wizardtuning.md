---
name: wizardtuning
title: Start Here wizard — courses and NC public university questions, a fuller college score, fairness for K–8 schools, and softer wording
status: implemented
phases: 2
created: 2026-12-30
branch: feat/wizardtuning
prs: [684]
---

# Start Here wizard — two new questions, a fuller college score, and softer wording

## Goal

The user tested the wizard and asked for a round of changes. Parents get a question about the range of
courses at their child's own grade level (both lengths) and one about getting into North Carolina's top
public universities (Thorough), with its own list. The college score puts Ivy League acceptances first and
shows a tag for each group. High school topics stop counting against the two K–8 schools. Wording is
gentler. It works when `check:wizard` holds each rule below and the user accepts the English.

## Context

The wizard shipped in #681 and #683 (plans [`startherewizard`](startherewizard.md),
[`startshowmore`](startshowmore.md)) and has been live since 2026-12-29. Read *Start Here wizard* in
`CLAUDE.md` first: its seven rules still hold, with one exception this plan adds.

- **Questions**: `src/data/startWizard.ts`. `TOPICS`, `TOPIC_COMPARE` and `QUESTIONS` drive the steps, the
  ordering list, the tabs and the Compare links. The intro prints `questionsFor(mode).length`.
- **Facts**: `WIZARD_CELLS` in `src/lib/startSources.ts` lists the Compare cells read. Registries that use
  `import.meta.glob` come in through `RegistryReaders`, filled by `src/lib/startFactsApp.ts` in the app and
  by `scripts/check_start_wizard.mjs` in the build. `src/lib/startFacts.ts` parses, and works out `ranges`.
- **Matching**: `src/lib/startMatch.ts`. A rating counts 3 or 1, times 1.5 for the parent's first priority
  down to 0.75 for the last. A topic with no figure earns 0 and still counts in the points a school could
  have earned. The college score today is half the top 75 share and half the "Ivy Plus" share.
- **Words**: `src/components/start/words.ts` (facts, gaps), `answers.ts` (tiles, "you said"),
  `ResultsView.tsx` (the "how" line, the Compare link), and `wizard.*` in `src/locales/*.json`.
- The five college cells (`bucket-ivy`, `bucket-ivyplus`, `bucket-nu75`, `bucket-lac75`, `bucket-p4`) are
  filled for all 12 high schools, out of 8, 17, 75, 75 and 68, and null for the two K–8 schools.
- **`p4` is taken**: it is the Fact code and key for athletes who committed to Power 4 programs. The
  college fact is `power4`.
- **State admit counts** are in `ncAdmissions.universities[]` (`fiveYearApplied`, `fiveYearAccepted`) in
  `src/data/collegeSupportPrograms/<slug>.ts`, for all 12 high schools, latest term Fall 2026.
  `check:ncsource` holds them to the records. The registry is `src/data/collegeSupport.ts`, already in the
  main bundle.
- **Courses by grade level** are in `src/data/courseOfferings.ts`. Upper School rows are full catalogs, but
  most Lower and Middle School rows are subjects (`notPublished` is set). **Lower School row counts cannot be
  compared**: Covenant Day's 41 are five subjects repeated for each grade, plus specials. Middle School row counts
  are rough, and its department tabs are often ours (Cannon's "Core Academics") or grades (Covenant Day's).
- **Compare already has the Upper School departments** (`us-departments`), filled for all 12 high schools.

**All of the matching was tried in a scratch copy on 2026-12-30, and `check:wizard` passed.** Expected
results are in *Verification*.

## Decisions

**Asked for by the user on 2026-12-30.** Each was a direct request, so none needs another approval.

- **"No limit" on tuition drops the Lowest tuition list.** Skipping the question does not.
- **College order: Ivy League, Ivy Plus, top 75 national, top 75 liberal arts, Power 4**, each with a tag
  when it applies.
- **"Medium or larger"** as a size answer beside Medium.
- **A courses question in both lengths, relative to the child's grade level.** For Middle and Upper School it
  weighs three things: the number of courses, how many different subjects they cover, and the number of
  departments. For Lower School it is how diverse the subjects are.
- **An NC public university question in Thorough.** Any answer but "Not important" gives its own list, with
  the pooled rate and a tag per university with its admit rate. Few applicants must not lift a school.
- **High school topics never count against a K–8 school**: courses, top-ranked colleges, college sports and
  advanced classes. The new NC question follows the same rule.
- **Softer wording** for learning support, financial aid and the Quick card.

**Made while planning: colleges.**

- **Weights are 30 / 25 / 20 / 15 / 10 percent**, each times the share of that group on the school's list.
  The groups overlap, so one Ivy already adds far more than one other college.
- **HBCUs are not scored.** The question asks about top-ranked colleges, and an HBCU count is not a ranking.
- **A tag shows only when its count is above zero** ("if they apply"). This replaces the `startshowmore`
  default of printing "0 of the 17". The first tag that applies is the headline.

**Made while planning: courses.**

- **Middle and Upper School score: 40% number of courses, 40% different subjects, 20% departments.** Departments
  count least because each school draws those lines itself: Cannon puts computing and business in one department,
  and SouthLake Christian splits the arts into three. The number of courses is softened (`softShare`), as clubs are;
  the other two are a plain share of the largest. In the test, equal thirds and 25/50/25 kept the same top four in
  Upper School and the same first school in both.
- **Lower School scores different subjects only**, for the reason in *Context*.
- **Where each number comes from:**

  | | Courses | Different subjects | Departments |
  |---|---|---|---|
  | Upper | `us-courses` | `courseSubjects.ts` | `us-departments` |
  | Middle | rows, without the ones that are not subjects | `courseSubjects.ts` | subject areas, worked out from the subjects |
  | Lower | — | `courseSubjects.ts` | — |

- **The subjects are typed claims in a new `src/data/courseSubjects.ts`**, each citing the course row that shows it,
  as `src/data/artsMatrix.ts` does. A count worked out by a script would misread rows such as "Fine Arts electives".
- **Middle School says "subject areas", not "departments"**, because the schools do not publish departments there.
- **No grade given: Upper School courses**, and K–8 schools are not counted. Ages 4 and under use Lower School.
- **The Compare button shows only for Upper School** (or no grade), since Compare's rows are Upper School ones.
- **No list published is still a gap**: Gaston Day, Hickory Grove and Davidson Day in Lower School, and
  Davidson Day in Middle School, where it names only math.

**Made while planning: NC public universities.** The plain pooled rate cannot order this list, for two reasons.

1. **Small numbers.** Two of two is 100% and proves little.
2. **A different mix.** UNC-Chapel Hill admits about 35% of these schools' applicants and East Carolina about
   95%. Adding all six together puts Hickory Grove first (72%) and Charlotte Latin last (45%), mostly because
   of where their students applied. This is Simpson's paradox.

The answer is two standard steps:

- **Move small samples toward the average** (empirical Bayes shrinkage). For each university,
  `adjusted = (accepted + 50 × average) / (applied + 50)`, where `average` is all our schools' accepted over
  applied there. It is as if each school also had 50 applicants admitted at the average rate.
- **Use one mix for every school** (direct standardization). Weight the six adjusted rates by each
  university's share of all our schools' applications: about 29, 29, 14, 9, 15 and 4 percent.
- **50 was measured, not picked.** It is the best fit of a beta-binomial model to the 72 school-and-university
  pairs; 30 to 80 fit almost as well. The same six schools stay on top at every value from 25 to 100.
- **The effect:** a school with 2 of 2 admitted at Chapel Hill, and no other applicant, gets 56%. The typical
  figure is 56%, so it lands in the middle (7th), not first.
- **The score is centered**: `0.5 + (adjusted − typical) / 0.20`, held to 0–1. The schools run only from 52% to
  62%, so a lowest-to-highest scale would turn small gaps into 0 and 1.
- **Both figures show.** The headline is the adjusted rate that orders the list. The first tag is the plain
  pooled rate with its counts, then six tags with each university's pooled rate and counts. Every rate
  carries its counts; no bare percentage.
- **Five years pooled (Fall 2022 to 2026), never the latest year**: the samples are larger. Compare shows the
  latest fall, so its figures differ, and the "how" line names the years.
- **The list always shows when the topic is rated above "Not important"**, even outside the top three. The most
  lists on a page becomes 7.

Background: [reliability adjustment for hospitals (Dimick, Staiger, Birkmeyer)](https://sites.dartmouth.edu/dstaiger/files/2019/06/DimickStaigerBirkmeyerHSR2010.pdf),
[empirical Bayes for care quality](https://arxiv.org/pdf/2009.03058),
[direct standardization (SAS)](https://support.sas.com/documentation/cdl/en/statug/65328/HTML/default/statug_stdrate_details14.htm).

**Made while planning: the rest.**

- **How a topic stays neutral.** It adds nothing to a K–8 school's points and nothing to the points it could
  have earned. The row still shows its "Ends at grade 8" chip. A high school with a missing figure still
  scores nothing, as today.
- **A K–8 school with no counted topic and no size answer gets no fit word and goes last.** Without this, the
  area answer alone made Charlotte Prep first with a perfect score in the test.
- **STEM is unchanged.** Its score is part clubs, which a K–8 school can earn.
- **The Lowest tuition list comes back when it would be the only list**, so a page never shows no school.
- **"Medium or larger" gives full points from 600 students up** and 0.4 to a small school. That is 10 of 14
  schools, so it is a gentle push.
- **Learning support moves to the importance scale. Financial aid keeps `yes` / `maybe` / `no`** in the link and
  changes only its words. No weight moves.
- **Old links keep working**: `support=yes|maybe|no` reads as `very|some|not`. The link version stays `1`.
- **The mode stays "Thorough"**; its button becomes "Start the thorough version".
- **The label "The basics" above the first questions stays.** The user's note was about the Quick card.
- **Order**: courses after class size, NC universities after top-ranked colleges. Quick has 11 questions and
  Thorough 22. The time estimates stay. No NEW flag.

## Approvals needed

None. The user asked for these changes directly on 2026-12-30. The design step still comes first.

## Source material

No new research. `courseSubjects.ts` restates course rows the app already holds, and the admit counts come from
the existing `UNC System Admissions` records.

## Out of scope

- The other "need" questions, and the weight of any topic not named here.
- A subjects row or an adjusted admit rate on Compare or the school pages.
- Filling the Lower School course gaps for Gaston Day, Hickory Grove and Davidson Day.

## Steps

### Phase 1 — English

1. **Design it first.** In the design project (artifact slug `61c27c59-5840-4642-8db0-3a225d662262`), call
   `list_files`; if that fails, stop and ask the user to reconnect the Claude artifacts connector. Read its
   `SKILL.md`. Then, with the wording in step 8:
   - edit `Start Here Wizard - Intro`, `- Question`, `- Order` and `Start Here Wizard` (`project/*.dc.html`)
     for the new counts and wording;
   - add three pages: `Start Here Wizard - School Size`, `- Top-Ranked Colleges` (five tags) and
     `- NC Public Universities` (headline and seven tags), and list them in `project/compat.json`.

   Show light and dark, and a phone width: eight lines on one school is the tallest a row has been, and seven
   tabs is one more than before. Publish with `publish_files` and check with `read_file`.

2. **Questions** — `src/data/startWizard.ts`:
   - `TOPICS`: `courses` after `classes`, `ncPublic` after `college`. In `TOPIC_COMPARE` they open
     `'course-offerings'` and `'college-support'`.
   - `QUESTIONS`: both are `cat: 'class'`, `kind: 'rating'`, `scale: 'importance'`; `courses` has `quick: true`,
     `ncPublic` has `quick: false`. `size` becomes `['small', 'medium', 'mediumUp', 'large', 'any']`. `support`
     moves to `scale: 'importance'`.
   - `MAX_LISTS` becomes 7. Correct the comments that say 20 and 10.

3. **`src/data/courseSubjects.ts`** — new. For each school, `lower`, `middle` and `upper`: a record of subject to
   evidence, or `null` with a comment saying why (no such division, or no subject list).
   - Evidence is `{ course }`, an exact row title in that division of `courseOfferings.ts`, plus `quote`, an exact
     piece of that row's description, when the title alone does not name the subject.
   - **Lower and Middle list**: English, math, science, social studies, religion, Spanish, French, Latin, Mandarin,
     German, sign language, visual art, music, band or orchestra, theater, dance, PE, health, computing,
     engineering and design, media, leadership, public speaking, business and finance, psychology.
   - **Upper list**, finer because the catalogs are: algebra and geometry, calculus, statistics; literature, creative
     writing, public speaking; biology, chemistry, physics, environmental science, anatomy, astronomy, marine
     science, forensics, genetics, sports medicine; world history, US history, European history, government,
     economics, psychology, sociology or anthropology, geography, philosophy; religion; Spanish, French, Latin,
     Mandarin, German, Greek, sign language; drawing and painting, 3-D art, photography, graphic design, art history;
     choir, band and orchestra, music theory and technology, guitar or piano, theater, dance; film, journalism;
     computer science, engineering, robotics, architecture; business, personal finance, leadership; PE, health.
     Add a subject when two or more schools teach one that is missing. A level (Honors, AP, IB) is never a subject.
   - **`SUBJECT_AREAS`** puts each Lower and Middle subject in one area: English and speaking; math; science; social
     studies and psychology; religion; languages; visual art; performing arts; PE and health; computing and
     engineering; media; leadership and business. Middle School's areas are counted from it.
   - **Not subjects**: projects and talks (added at review), library, study hall, study skills, advisory, counseling, chapel, service, activity periods.
     List these rows by title in `NOT_COURSES`, which also takes them out of the Middle School course count. Each
     subject counts once however many rows or grades it has. Combine every row of the division, but use Charlotte
     Prep's Lower School division, not its Early School one.
   - **Draft counts from planning.** The Upper subjects came from matching words in titles and the others from a quick
     read, so recount them all from the rows. Lower subjects: Providence Day 14; Carmel, Trinity 12; Cannon, Country
     Day 11; Charlotte Christian, Latin, Covenant Day 10; Charlotte Prep 9; SouthLake 8. The rest, as courses /
     subjects / departments or areas:

     | School | Upper | Middle |
     |---|---|---|
     | Charlotte Catholic | 199 / 45 / 11 | — |
     | Providence Day | 172 / 47 / 11 | 53 / 20 / 11 |
     | Charlotte Christian | 143 / 44 / 11 | 24 / 18 / 12 |
     | Charlotte Latin | 122 / 39 / 13 | 29 / 15 / 9 |
     | Country Day | 117 / 39 / 9 | 34 / 14 / 9 |
     | Hickory Grove | 112 / 34 / 12 | 41 / 18 / 12 |
     | SouthLake | 91 / 32 / 12 | 18 / 10 / 9 |
     | Cannon | 104 / 36 / 8 | 17 / 16 / 10 |
     | Covenant Day | 89 / 33 / 9 | 32 / 14 / 11 |
     | Carmel | 90 / 31 / 9 | 46 / 15 / 12 |
     | Davidson Day | 86 / 29 / 9 | none |
     | Gaston Day | 46 / 28 / 8 | 10 / 10 / 8 |
     | Trinity | — | 27 / 14 / 10 |
     | Charlotte Prep | — | 13 / 12 / 8 |

4. **Facts** — add `bucket-ivy`, `bucket-lac75`, `bucket-p4`, `us-courses` and `us-departments` to `WIZARD_CELLS`, and a `college`
   reader to `RegistryReaders`, `startFactsApp.ts` and the check. In `startFacts.ts`:
   - `ivy`, `lac75`, `power4` (`parseShare`); `courseRange: { lower, middle, upper }`, each `{ courses, subjects,
     departments }` or `null`, with only `subjects` in Lower; and a range for each number in each division;
   - `ncPublic`: per university `{ name, applied, accepted }`, the sums, and the term; `—` counts as zero. In
     `buildFacts`, work out each university's average and weight, the typical figure, and each school's adjusted
     rate, in one exported pure function with the constant 50 and a comment on where it came from. Throw if
     the schools' latest terms differ.

5. **Matching** — `src/lib/startMatch.ts`, header comment included:
   - `TopicResult` gains `notCounted?: true`. `none(topic, true)` sets it, which covers `college`, `advanced`,
     `pipeline`, `courses` and `ncPublic`. The scoring loop then leaves the topic's weight out of `possible`.
   - With no counted topic and no size answer, a school's `score` is `null` when the list is ordered by fit.
     `byFit` puts it last, in name order, and `fitRow` gives it `fit: null` (`SchoolRow` already allows that).
   - `college`: the gap if any share is missing; otherwise the weighted sum from an exported `COLLEGE_WEIGHTS`
     in priority order. Facts follow that order without zeros. If all are zero, keep the top 75 fact.
   - `courses`: by grade level as decided above, with an exported `COURSE_WEIGHTS`. Middle and Upper show three facts:
     `courses`, `subjects` and `departments` (Upper) or `areas` (Middle). Lower shows `subjects`.
   - `ncPublic`: the centered score. Facts: `ncAdjusted`, `ncPooled`, then one `ncCampus` for each university
     with an applicant. **`SchoolRow` keys facts by `code`**, so give the six their own React keys.
   - `sizeScore`: map each answer to the range of sizes it accepts, and score the distance to it: 1, 0.4 or 0.
   - Topic lists: the first `MAX_TOPIC_LISTS` rated topics, plus `ncPublic` whenever it is rated.
   - Lowest tuition: work out `near` first. Add the list when `answers.budget !== 'any'`, or when there is no
     other list and no school in the chosen area.

6. **Links** — `src/lib/startUrl.ts`: read an old `support` answer as its new value before the
   `valuesOf(q).includes(value)` test, with a comment that such links were shared from 2026-12-29.

7. **Screen** — `ResultsView.tsx`: `compareTopic()` takes the grade and returns null for `courses` in a younger
   grade. The "how" line for `courses` depends on the grade, as tuition's does, and `ncPublic` gets its years.
   `words.ts`: the new facts. Percentages are whole numbers worked out from the counts.

8. **Words** — `src/locales/en.json`, under `wizard`.

   **Changed text** (the key exists, so Phase 2 must overwrite nine translations of each):

   | Key | English |
   |---|---|
   | `mode.quick.text` | A short set of questions to get you started. It covers your child’s age, faith, tuition and location, then class size, courses, colleges, sports, the arts and clubs. |
   | `mode.thorough.text` | Everything in Quick, plus school size, NC public universities, advanced classes, STEM, travel, and day-to-day needs like buses and after-school care. |
   | `mode.thorough.go` | Start the thorough version |
   | `q.college.help` | Based on U.S. News rankings and each high school’s list of colleges that accepted its students, or where its graduates enrolled. Ivy League colleges count the most. |
   | `topic.college.how` | Ordered by how many of the colleges below are on each school’s acceptance list, not by how many students got in. Ivy League colleges count the most, then the rest of the 17 “Ivy Plus” colleges, then the top 75 national universities. The top 75 liberal arts colleges and the 68 Power 4 universities count a little less. The top 75 lists come from the U.S. News rankings. “Ivy Plus” is the eight Ivy League schools and nine others, such as Stanford, MIT and Duke. Power 4 means the four biggest college sports conferences. Some lists cover more years than others, so they can show more colleges. A school that lists only where its graduates enrolled will show fewer. |
   | `results.fine` (the closing note; added at review) | These lists are a place to start. They are not a ranking of which school is best. They use only what each school publishes, state admission records and what we have researched so far, so a missing figure is shown as a gap. Open a school to read all of our research on it. |
   | `q.support.title` | How important is learning support to you? |
   | `q.aid.title` | Is financial aid a large factor for your family? |
   | `q.aid.opt.yes` / `maybe` / `no` | Yes, a large factor / A small factor / Not a factor |
   | `q.aid.said.yes` / `maybe` | Financial aid: a large factor / Financial aid: a small factor |

   **New keys:**

   | Key | English |
   |---|---|
   | `q.size.opt.mediumUp` | Medium or larger |
   | `q.size.sub.mediumUp` | {{from}} students or more |
   | `q.size.said.mediumUp` | Medium or larger school |
   | `q.courses.title` | How important is a wide range of courses for your child’s grade level? |
   | `q.courses.help` | For Middle and Upper School, we look at how many courses a school lists, how many different subjects they cover and how many departments there are. For Lower School, we count the different subjects. |
   | `topic.courses.short` | Range of courses |
   | `topic.courses.list` | Widest range of courses |
   | `topic.courses.how.lower` | Ordered by how many different subjects each school lists for Lower School, such as Spanish, theater or computing. Schools describe these grades in different ways. |
   | `topic.courses.how.middle` | Ordered by three things: how many Middle School courses each school lists, how many different subjects they cover, and how many subject areas. Subject areas count the least. One listed course can cover more than one subject. Schools describe these grades in different ways, and some list fewer details. |
   | `topic.courses.how.upper` | Ordered by three things: how many Upper School courses each school lists, how many different subjects they cover, and how many departments. Departments count the least, because each school groups its courses in its own way. Many schools count a course once for each level it is taught at. |
   | `fact.courses.middle_one` / `_other` | {{num}} Middle School course / {{num}} Middle School courses |
   | `fact.courses.upper_one` / `_other` | {{num}} Upper School course / {{num}} Upper School courses |
   | `fact.subjects.lower_one` / `_other` | {{num}} subject in Lower School / {{num}} different subjects in Lower School |
   | `fact.subjects.middle_one` / `_other`, and `upper` | {{num}} subject / {{num}} different subjects |
   | `fact.areas_one` / `_other` | {{num}} subject area / {{num}} subject areas |
   | `fact.departments_one` / `_other` | {{num}} department / {{num}} departments |
   | `gap.courses` | No course or subject list found for these grades |
   | `gap.endsAt8.courses` | Ends at grade 8, so no high school courses |
   | `q.ncPublic.title` | How important is getting into North Carolina’s top public universities? |
   | `q.ncPublic.help` | UNC-Chapel Hill, NC State, UNC Charlotte, East Carolina, UNC Wilmington and UNC Greensboro. Based on state records of who applied and who got in. |
   | `topic.ncPublic.short` | Top NC public universities |
   | `topic.ncPublic.list` | Best admit rates at the top NC public universities |
   | `list.howLabel` (bold, before the explanation on every ranked list; added at the user’s English review) | How we rank this list: |
   | `topic.ncPublic.lead` (before the `how` text; added at the user’s English review) | Ordered by our adjusted admit rate for six NC public universities, with Fall {{from}} to {{to}} combined. |
   | `topic.ncPublic.how` | We start with the share of applications from each school’s students that were accepted. Some of these universities are much harder to get into than others, and each school’s students apply to a different mix of them. So we use one fixed mix of the six for every school, based on where students from all our schools apply. That way, a school does not rank higher just because its students applied to the easier ones. We also move each school’s rates toward the average. The fewer the applications, the more they move. |
   | `topic.ncPublic.note` (bold, after the `how` text; added at the user’s English review) | These are not the universities’ overall admit rates. |
   | `fact.ncAdjusted` | About {{percent}} admitted, after our adjustment |
   | `fact.ncPooled` | All six together: {{percent}} ({{accepted}} of {{applied}} applications) |
   | `fact.ncCampus` | {{name}}: {{percent}} ({{accepted}} of {{applied}}) |
   | `gap.ncPublic` | NC university admit rates not in our research yet |
   | `gap.endsAt8.ncPublic` | Ends at grade 8, so no college results |
   | `fact.ivy.accepted` / `enrolled` | Accepted at {{n}} of the {{of}} Ivy League universities / Graduates enrolled at {{n}} of the {{of}} Ivy League universities |
   | `fact.lac75.accepted` / `enrolled` | Accepted at {{n}} of the top {{of}} liberal arts colleges / Graduates enrolled at {{n}} of the top {{of}} liberal arts colleges |
   | `fact.power4.accepted` / `enrolled` | Accepted at {{n}} of the {{of}} Power 4 universities / Graduates enrolled at {{n}} of the {{of}} Power 4 universities |

9. **Page description** — `src/lib/head.ts` says "Answer 10 or 20 quick questions". Build both numbers from
   `questionsFor(mode).length`, within 160 characters.

10. **`scripts/check_start_wizard.mjs`**, header comment included:
    - 11 and 22 questions; at most 7 lists.
    - Every subject claim names a row that exists in that division, and every `quote` is in its description. Every
      school has a `courseSubjects` row, and a `null` where it teaches that level is printed in the report. Every
      `NOT_COURSES` title exists. Every Middle School row is cited by a subject, listed there, or printed for review.
    - `COURSE_WEIGHTS` adds to 1. Raising any one of the three numbers never lowers a school's courses score, in Middle
      or Upper School. Print each school's three numbers.
    - The five college denominators match the `how` text (8, 17, 75, 75, 68). `COLLEGE_WEIGHTS` adds to 1 and falls
      in the user's order. No college fact is zero unless it is the row's only one.
    - NC: the weights add to 1. An invented school with 2 of 2 at Chapel Hill and nothing else stays out of the top
      five. A school whose rates all equal the averages gets the typical figure, whatever its mix. The list is there,
      or in `noList`, whenever the topic is rated above "Not important". Print the best-fitting constant beside 50,
      without failing.
    - K–8: adding any high school topic to answers with no order set leaves a K–8 school's fit unchanged (an order
      shifts every topic's boost). With nothing else rated, it has no fit and comes after every high school, with or
      without an area. In Lower and Middle School, `courses` does count for it.
    - The Lowest tuition list is there exactly when the limit is not "No limit", or when it is the only list.
    - "Medium or larger" scores a medium and a large school the same, and a small one less.
    - Old `support` links read as the new answers.
    - Prove each new rule fails on a deliberate break in a scratch copy, and read which message prints.

11. **Browser audits.** In `scripts/audit_scope.mjs`, change `support=maybe` to `support=some` in `SITE_PAGES`, and
    add four routes: `thorough&at=size&grade=lower`;
    `quick&at=results&grade=upper&budget=any&college=very&list=college`;
    `thorough&at=results&grade=upper&ncPublic=some&list=ncPublic`;
    `quick&at=results&grade=middle&courses=very&list=courses`. In `scripts/audit_page_views.mjs`, take the two `i < 9`
    loop counts from `questionsFor('quick').length - 1`.

12. **Docs and registers.**
    - `CLAUDE.md`, *Start Here wizard*: the counts, the college order, the NC method in two sentences, courses by grade
      level, the "No limit" rule, and the K–8 exception to "A fact we do not hold scores nothing".
    - `scripts/gen_data_schema.mjs`: a new school owes a `courseSubjects.ts` row. Then `npm run schema`.
    - `scripts/data_dependents.json`: under `course-offerings`, `courseSubjects.ts` (review) and `startFacts.ts`
      (`us-courses`, `us-departments`); under `college-support`, all five bucket cells and the five-year admit counts.
    - `.claude/skills/add-school/SKILL.md` (~line 759): the `courseSubjects.ts` row. **A skill edit means
      `.claude/SKILLS.md`, `.claude/docs/skills-guide.html` and the republished Skills Guide artifact in this PR.**

13. **Re-capture the design files** from the built app, per `.claude/docs/design-sync.md`: `design:capture` →
    `publish_files` → `design:verify` for the seven existing `Start Here Wizard` pages and the three new ones, plus any
    changed `app-css/` chunk. Change `support=maybe` to `support=some` in the documented routes, add the new routes and
    a log row, and list the pages in `As Built - Index.md`.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Show the intro, the new and reworded
questions, and the college, NC and courses lists, at phone and desktop width. Show the course, subject and department counts per school too.
Nothing below runs until the user confirms the wording.

### Phase 2 — Every other locale

Interface text only: no overlay work.

1. **Translate both tables in step 8** into every catalog in `TRANSLATED` (`src/lib/i18n.ts`) except `en`: es, bn, ht,
   te, fr, fa, it, hi, ar. **The changed keys are the trap**: each already has a translation of the old English, and no
   check reports it as out of date. Confirm that all nine catalogs differ from `main` on every one. The one exception
   is `mode.thorough.go`, where a catalog that already reads naturally may stay.
2. **The old claim is in all nine** `mode.quick.text` strings, along with a word for "basics". Both must go.
3. **Plurals.** Give `fact.courses.*`, `fact.subjects.*`, `fact.areas` and `fact.departments` the forms each catalog's `fact.clubsUpper` has.
4. **Keep wording steady.** Use each catalog's existing words for "Ivy Plus", Power 4, the school divisions, learning
   support and financial aid. University names stay in English. Registers are in
   `.claude/docs/prose-translation-*.md` (Italian has no such file).
5. **Right to left.** In fa and ar, check `{{name}}: 37% (101 of 276)` in a browser: a Latin name, a percentage and two
   counts in one chip is the hardest line for direction.
6. **Re-capture** only if this phase changed a component or the CSS.

## Files touched

| File | Change |
|---|---|
| `src/data/startWizard.ts` | two questions, `mediumUp`, support scale, 7 lists |
| `src/data/courseSubjects.ts` | new: subjects by division with evidence, subject areas, rows that are not courses |
| `src/lib/startSources.ts`, `startFacts.ts`, `startFactsApp.ts` | new cells, subjects, admit counts, the adjusted rate |
| `src/lib/startMatch.ts`, `startUrl.ts` | scoring, K–8 rule, lists; old support answers |
| `src/components/start/{words.ts,answers.ts,ResultsView.tsx,SchoolRow.tsx}` | facts, Compare rule, "how" lines, keys |
| `src/lib/head.ts` | question counts are derived |
| `src/locales/*.json` | changed and new keys (`en` in Phase 1, nine others in Phase 2) |
| `scripts/check_start_wizard.mjs`, `audit_scope.mjs`, `audit_page_views.mjs`, `gen_data_schema.mjs`, `data_dependents.json` | rules, routes, registers |
| `CLAUDE.md`, `.claude/SKILLS.md`, `.claude/docs/{DATA-SCHEMA.md,design-sync.md,skills-guide.html}`, `add-school/SKILL.md` | docs |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean (not `tsc --noEmit`)
- [ ] `npm run check:wizard` — OK, and each new rule was seen to fail on a deliberate break
- [ ] The orders match the scratch copy, unless a cell or count has changed since. Ages 14 to 18, one topic rated:
  - [ ] College: Providence Day 0.95, Country Day 0.94, Cannon 0.88, Latin 0.85, Catholic 0.64, Carmel 0.54, Charlotte
        Christian 0.50, Davidson Day 0.50, Gaston Day 0.43, SouthLake 0.34, Covenant Day 0.30, Hickory Grove 0.13
  - [ ] Courses, from the draft counts: Catholic 0.95, Providence Day 0.94, Charlotte Christian 0.88, Latin 0.85, Country
        Day 0.78, Hickory Grove 0.77, SouthLake 0.73, Cannon 0.72, Covenant Day 0.69, Carmel 0.67, Davidson Day 0.65,
        Gaston Day 0.55. Ages 11 to 13: Providence Day 0.98, Hickory Grove 0.91, Carmel 0.87, Charlotte Christian 0.83,
        Covenant Day 0.77, Country Day and Latin 0.75, Trinity 0.73, Cannon 0.71, SouthLake 0.58, Charlotte Prep 0.57,
        Gaston Day 0.51. The recount will move these a little.
  - [ ] NC adjusted rate: Cannon 62.4, Davidson Day 59.5, Gaston Day 58.7, Covenant Day 58.7, Hickory Grove 57.7,
        Providence Day 57.3, Charlotte Christian 53.5, Catholic 53.3, Country Day 53.0, Latin 52.9, SouthLake 52.3,
        Carmel 52.1; typical 55.7
- [ ] `npm run build` — succeeds
- [ ] With `npx vite preview` running: `npm run audit:mobile -- --site-only` and `npm run audit:pageviews` (headed
      Chrome: warn the user first). Log each to a file; never pipe one through `tail`.
- [ ] In a real browser:
  - [ ] The intro says 11 and 22, and makes no claim about what parents ask
  - [ ] "No limit" gives no Lowest tuition tab; a limit or a skip does; "No limit" alone still lists schools
  - [ ] College list: Providence Day shows five tags; Hickory Grove three and no zero; Catholic "Graduates enrolled at"
  - [ ] NC list: eight lines per school, every rate with counts, seven tabs on a phone; it shows when rated
        "somewhat" and fifth in the order
  - [ ] Courses for ages 5 to 10, 11 to 13 and 14 to 18 give three different lists, with a Compare button only
        on the last; the last two show three tags per school
  - [ ] Ages 5 to 10 with only colleges rated: Trinity and Charlotte Prep come last with no fit word
  - [ ] "Medium or larger" alone puts the four schools under 600 students last
  - [ ] An old link with `support=yes` shows "Learning support: very important"
- [ ] `design:verify` prints ✓ for every captured file

### Phase 2 — Locales

- [ ] `npm run build`, and a direct comparison showing every catalog has the `wizard.*` keys and placeholders `en` has
      (`check:chrome` does not see these keys)
- [ ] Every changed key differs from `main` in all nine catalogs, apart from the exception above
- [ ] `audit:mobile` (one `--lang` per language), `audit:rtlpunct`, `audit:moneyrender` and `audit:daterender`, each with
      `-- --site-only`
- [ ] The new questions and the three lists in Spanish, Hindi, Farsi and Arabic in a real browser

## Risks

| Risk | Mitigation |
|---|---|
| The adjusted order reads as a ranking of schools, though the gaps are small (52% to 62%) | The "how" line, both figures and every count are shown; the closing note stays |
| A parent sees 72% on Hickory Grove's tag and 58% as its headline | The headline says "after our adjustment", and the "how" line says why |
| Course and subject counts depend on how much a school writes down, most of all in Middle School | Each claim cites its row; the "how" line says schools describe these grades in different ways |
| A changed English string keeps its old translation, and every check passes | Phase 2 step 1 compares each changed key with `main` |
| Leaving topics out can lift a K–8 school when little else is rated | Accepted: its score is what it would be without those questions, and the chip shows |

## Open questions

- Is "Thorough" the name to keep? — **default:** yes. "In depth" is the best alternative; the link value stays `thorough`.
- Should the first questions keep the label "The basics"? — **default:** yes.

## Implementation notes

- **One key the plan does not list: `fact.ncBrief`.** On a list that is not about NC universities (Best overall
  fit), the first fact stands alone. "About 62% admitted, after our adjustment" and "All six together" say nothing
  there about which universities, so that list shows "Top NC public universities: 62% admitted (497 of 804
  applications)". Phase 2 translates it with the rest.
- **Subjects added to the Upper list** because two or more schools teach them: discrete math, microbiology,
  medicine or health sciences, African American studies, Latin American studies, and music history or
  appreciation.
- **The recount moved the course lists a little**, as the plan expected. Ages 14 to 18: Providence Day 0.94 is now
  just ahead of Charlotte Catholic 0.93, and Hickory Grove 0.76 ahead of Country Day 0.75. Ages 11 to 13 keep
  nearly the same order. The college and NC orders match the plan exactly.
- **`audit:pageviews` ran in its headless mode**, so no window covered the user's browser. It measured real beacon
  posts and passed.
- **The closing note (`results.fine`) also changed**, at review: it now names state admission records. It is one
  more changed key for Phase 2, and it is in the step 8 table.

### Adversarial review 2026-12-30

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 | 9 | 8 | 1 | 8 | 0 |
| 2 | 4 | 4 | 0 | 4 | 0 |
| 3 | 1 | 1 | 0 | 1 | 0 |
| 4 | 0 | 0 | 0 | 0 | 0 |

Pass 1:

1. Davidson Day's creative writing cited a course not offered this year. **Fixed**, and `check:wizard` now fails on one.
2. Charlotte Prep's speech project, talks and capstone and Gaston Day's LEAD counted as courses. **Fixed.** Hickory
   Grove's four faith and character classes stay, since it lists them as courses.
3. Trinity's Lower School leadership, Covenant Day's Lower School band and Hickory Grove's Upper School dance were units inside
   a class. **Fixed**: dropped.
4. Charlotte Latin's Lower School STEAM class did not count as engineering. **Fixed**: it does.
5. The college text no longer named U.S. News. **Fixed.**
6. The NC text said applicants where the counts are applications. **Fixed.**
7. The closing note did not name state records. **Fixed.**
8. A code comment quoted the old financial aid answers. **Fixed.**
9. Step 13 was not finished. **Rejected**: the re-capture runs after the review by design.

Pass 2:

1. Trinity's Social Issues Seminar counted though Prep's capstone did not. **Fixed**: left out.
2. Health at Charlotte Latin (Lower) and Charlotte Christian (Upper) and 3-D art at Davidson Day and Gaston Day were one
   part of a broader class. **Fixed**: dropped.
3. Prep shows more subjects than courses. **Fixed**: the Middle School text explains it.
4. The plan had an old score and rule list. **Fixed.**

Pass 3: 1. "Two subjects" understated a row that covers five. **Fixed**: "more than one subject".

Nothing is open, and nothing was fixed without a later pass reading it.

### The user's English review 2026-12-30

After the four passes, so not re-reviewed by an agent; checked in the built page by hand.

- The NC explanation says what really orders the list (our adjusted rate) and that the six universities share one
  fixed mix at every school, not equal weights. Its first sentence (`topic.ncPublic.lead`) and last sentence
  (`topic.ncPublic.note`) are new keys. Only the last one is bold: the first was too, until the bold label below came in.
- "How we rank this list:" (`list.howLabel`, a new key) is a bold label before the explanation on every list. The one
  exception is Close to home in name order, which ranks nothing. It was first tried as a prefix in the college and NC
  titles, then moved out so a title names its list. `topic.college.list` is back to its text on `main`, so its nine
  translations stand.

### Review of the list descriptions 2026-12-30

The user asked for an adversarial review of every list's title and explanation, after the four passes. One fresh agent
found 18 problems, all 18 were confirmed, and the user chose to fix all 18. The fixes were checked by hand on the data and in
the browser, not by another agent.

- Text: college sports counts only Division I and Power 4; best overall fit names location, size and missing figures;
  learning support says "no extra fee listed"; advanced classes, colleges, NC public universities (every rate moves
  toward the average), arts, travel, bus, students per teacher (tab renamed from "Small classes"), after-school care,
  clubs, summer camps, STEM, and Lower School and pre-kindergarten tuition.
- Same claim elsewhere, fixed with them: `topic.support.list` and the `fact.support` tags said the services were included in tuition.
- New: `feesIn` in `startDetails.ts` and `list.tuition.fees`, shown when a school whose price includes its fees is on the
  tuition list. `check:wizard` holds it to the Compare note, and holds the years in the trips text to the trip records.
- A list of five or fewer now uses the "Compare {{n}} of the top {{top}}" wording when Compare covers only some of them.
- The ordering step's help (`q.rank.help`) now ends "The higher a row is, the more it counts." It said "The top row counts
  the most", which a lower-rated topic at the top can disprove. The labels above and below the list (`rank.most`,
  `rank.least`) made the same claim, and now say "Most important to you" and "Least important to you".

**The full list of English keys that differ from `main`, for Phase 2.** It replaces the step 8 tables where they
disagree; the text itself is in `en.json`.

- `q.rank.help`
- `rank.most`
- `rank.least`
- `mode.quick.text`
- `mode.thorough.go`
- `mode.thorough.text`
- `q.size.opt.mediumUp` (new)
- `q.size.sub.mediumUp` (new)
- `q.size.said.mediumUp` (new)
- `q.courses.title` (new)
- `q.courses.help` (new)
- `q.college.help`
- `q.ncPublic.title` (new)
- `q.ncPublic.help` (new)
- `q.support.title`
- `q.aid.title`
- `q.aid.opt.yes`
- `q.aid.opt.maybe`
- `q.aid.opt.no`
- `q.aid.said.yes`
- `q.aid.said.maybe`
- `topic.classes.short`
- `topic.classes.how`
- `topic.courses.short` (new)
- `topic.courses.list` (new)
- `topic.courses.how.lower` (new)
- `topic.courses.how.middle` (new)
- `topic.courses.how.upper` (new)
- `topic.college.how`
- `topic.ncPublic.short` (new)
- `topic.ncPublic.list` (new)
- `topic.ncPublic.lead` (new)
- `topic.ncPublic.how` (new)
- `topic.ncPublic.note` (new)
- `topic.advanced.how`
- `topic.stem.how`
- `topic.pipeline.how`
- `topic.arts.how`
- `topic.clubs.how`
- `topic.travel.how`
- `topic.support.list`
- `topic.support.how`
- `topic.aftercare.how`
- `topic.aftercare.howAny`
- `topic.summer.how`
- `topic.bus.how`
- `results.fine`
- `list.overall.how`
- `list.tuition.how.tk`
- `list.tuition.how.lower`
- `list.tuition.fees` (new)
- `list.howLabel` (new)
- `fact.ivy.accepted` (new)
- `fact.ivy.enrolled` (new)
- `fact.lac75.accepted` (new)
- `fact.lac75.enrolled` (new)
- `fact.power4.accepted` (new)
- `fact.power4.enrolled` (new)
- `fact.courses.middle_one` (new)
- `fact.courses.middle_other` (new)
- `fact.courses.upper_one` (new)
- `fact.courses.upper_other` (new)
- `fact.subjects.lower_one` (new)
- `fact.subjects.lower_other` (new)
- `fact.subjects.middle_one` (new)
- `fact.subjects.middle_other` (new)
- `fact.subjects.upper_one` (new)
- `fact.subjects.upper_other` (new)
- `fact.areas_one` (new)
- `fact.areas_other` (new)
- `fact.departments_one` (new)
- `fact.departments_other` (new)
- `fact.ncAdjusted` (new)
- `fact.ncPooled` (new)
- `fact.ncBrief` (new)
- `fact.ncCampus` (new)
- `fact.support_one`
- `fact.support_other`
- `gap.courses` (new)
- `gap.ncPublic` (new)
- `gap.endsAt8.courses` (new)
- `gap.endsAt8.ncPublic` (new)

### Phase 2 2026-12-30

- 82 keys in nine catalogs, 35 of them replacing a translation of older English. `mode.thorough.go` stays as it was in ht, te, fr
  and it, where it already read naturally.
- No check in the build compares catalog text with the English, and `check:digits` reads only the overlay work files. A
  scratch script compared keys, placeholders, digits and script, and found no outdated translation left.
- "Liberal arts" and "Top NC public universities" follow the words each language already used on the school pages, where it had any.
- The new text has not had a native-speaker review.
- No component or CSS changed, so the translations needed no design re-capture.
- After the translations the user asked whether the NC list's first sentence should say "pooled". It now says "with Fall 2022
  to 2026 combined", in all ten languages: the same fact in plain words. Its design page was re-captured. This change was checked
  by hand and in the browser, not by a reviewer.
