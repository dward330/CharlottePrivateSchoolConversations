// Gaston Day School — Admissions.
//
// Transcribed from the committed research file
// source-material/admissions/gaston-day/Gaston Day - Admissions - Grade-by-Grade
// Application Plans.md, which carries the provenance header, the verbatim
// quotes, the source URLs and the not-published register behind every fact
// below. Every page was read in Claude in Chrome on 2026-12-19 (plan
// `gastondayadmissions`, from `/admissions-refresh gaston day school` in build
// mode). gastonday.org answers scripted fetches with HTTP 403, so re-check it in
// a browser. The school is in Gastonia, NC, and runs Preschool through Grade 12.
//
// CYCLE: 2027–28. The Admission Events page is headed "27-28 Applications Open",
// and the Cost & Financial Aid page says "The 2027-2028 tuition will be set in
// January 2027." The label matches ADMISSIONS_COMPARE_CYCLE.
//
// NO PAGE DATES ANY DEADLINE. Review is rolling ("on a rolling basis, depending
// on available space"), and the only date is the FAQ's standing recommendation,
// printed with no year: "we recommend that parents submit their student's
// application by February 15." So February 15 prints with NO YEAR everywhere
// ("Feb 15" on tiles and rows, "February 15" in prose), is always called
// recommended, and its step tag is `outline`. There is no `accent` tag on this
// card: Gaston Day publishes no hard deadline. Never add 2027 beside it. The age
// cutoff "August 15th" is a rule, not a cycle date. No decision date is
// published either: "notification of admission will be sent by mail."
//
// FOUR BANDS, THE SCHOOL'S OWN DIVISIONS (user, 2026-12-19): Early School
// (Preschool and Pre-K), Lower School K–4, Middle School 5–8 and Upper School
// 9–12. The admission page has one process tab per division, and the process
// changes at each. Inside Lower School, Kindergarten (a one-on-one readiness
// assessment) and Grades 1–4 (a full day with an admissions assessment) are
// screened differently; that lives in the Lower School screening step, not in a
// fifth band. Band key `pspk` is new with this guide and registered in
// PATH_OVERRIDES (scripts/i18n_fields.mjs); `ls`, `ms` and `us` already were.
//
// VERIFY (dev note, 2026-12-19): the Director of Admissions has TWO published
// phone numbers.
//   - 704.864.7744 ext. 414: the Admission Events, Visit and Cost & Financial
//     Aid pages.
//     https://www.gastonday.org/events/
//     https://www.gastonday.org/visit/
//     https://www.gastonday.org/cost-and-financial-aid/
//   - 704.898.8050: the header line of the admission page.
//     https://www.gastonday.org/gdsadmission/
// The card prints 704-864-7744 ext. 414 (user, 2026-12-19), the number on three
// pages including the newest (27-28) one. Never print the other.
//
// THE DEPOSIT IS NOT A NEW-STUDENT DEPOSIT. The 2026–2027 Schedule of Tuition
// and Fees lists RE-ENROLLING deposits only: $1,150 by February 13, 2026 for
// K–Fourth, Fifth–Eighth and Ninth–Twelfth alike (page 2, read in Chrome
// 2026-12-19); Pre-School and Pre-K $800 (page 1). No deposit for a newly
// admitted student is stated. The comparison row says so and cites $1,150 as a
// 2026–2027 re-enrolling figure. When 2027–28 fees post (January 2027), the row
// and the `adm-deposit` Compare cell move together.
//
// AID: Clarity, with a $65 Clarity application fee; rolling, with funds that
// "may become limited or unavailable towards the beginning of the new school
// year (August)". Up to 80%, for K–12 only; not offered for Preschool or Pre-K.
// The NC Opportunity Scholarship window and tuition figures are left out: this
// card carries no state-funding content.
//
// FEE WAIVER LEFT OUT (user, 2026-12-19): the "Visit campus between October 2026
// – December 2026" waiver expires before this guide can ship.
//
// THE STAT STRIP CARRIES NO BAND-COUNT TILE (user, 2026-08-31, PR #259; see the
// header of hickory-grove-christian.ts).
//
// WATCH-OUTS, per the plan's defaults (the user may trim them at review; the
// reviewed guides mostly ship `[]`). Each states one published fact:
//   - Early School: the teacher form is needed only for a child in daycare or
//     another school; Preschool and Pre-K get no financial aid.
//   - Lower School: Kindergarten and Grades 1–4 are screened differently.
//   - Middle School: the merit-scholarship review of admitted applicants in
//     grades 5–11 (https://www.gastonday.org/scholarships/).
//   - Upper School: the same merit review, and the international route through
//     ABC Education Group (https://www.gastonday.org/international/).
// The Kimbrell awards' tuition amounts are deliberately not on this card.
//
// STEPS: every band opens with a visit step (one-on-one tour, phone call or
// Zoom, from https://www.gastonday.org/visit/ and the admission page's FAQ) and
// closes with the Admissions Committee's review and a decision by mail (FAQ).
// The school's own steps sit between them: 3, 4, 4 and 5 (16), plus two per
// band, so 24 in all. The visit is tagged "any time": the FAQ encourages a visit
// "any time", best while school is in session, and makes it no requirement. The
// visit step says no upcoming open-house date is posted (the only one on the
// school calendar, October 13, 2026, has passed).
//
// THE UPPER SCHOOL VISIT: the page reads "spend a partial at the school", with
// "day" missing. The card restates it as part of a day and never quotes it.
//
// NOT PUBLISHED, each stated where a parent would look for it:
//   - a dated application deadline, for any grade;
//   - a decision date;
//   - a testing fee;
//   - a deposit for a newly admitted student;
//   - a Middle School entrance test;
//   - an Upper School interview;
//   - sibling, legacy or current-family admission priority;
//   - a future open-house date (the school calendar shows only October 13,
//     2026, which has passed);
//   - 2027–28 tuition.
//
// NOTE FOR EDITORS: `rules[].text` is rendered RAW — `<strong>{title}</strong>
// {text}` in AdmissionsProgram.tsx — so it is the one prose field on this card
// with NO markdown support. A `**bold**` span here ships as literal asterisks.
// `Emphasized` covers steps[].detail, watchOuts[].text and aid.text, but not
// this, and not deadlines[].value/label.
//
// CONTACTS: name, role, email and phone only, from the Visit and Admission
// Events pages. Testimonials on the school's pages are not used.

import type { AdmissionsProgram } from '../admissionsPrograms.ts'

const FEE_TILE = { value: '$75', label: 'application fee, every division' }
const RECOMMENDED_TILE = { value: 'Feb 15', label: 'recommended date to apply — not a cutoff' }
const ROLLING_TILE = { value: 'Rolling', label: 'applications reviewed while space lasts' }
const BY_MAIL_TILE = { value: 'By mail', label: 'decision letter — no date published' }

const APPLY_TAG = 'Feb 15 recommended'

const VISIT_STEP = {
  title: 'Visit or meet the admissions team',
  tag: 'any time',
  tagKind: 'outline' as const,
  detail:
    'Book a **one-on-one campus tour**, a **phone call** or a **Zoom meeting** with the admissions team through the school’s website. The school suggests visiting **while school is in session**. A visit includes a **campus tour** and a chance to **watch classes and teachers**. No upcoming open-house date is posted.',
}

const VISIT_ROW = {
  action: 'Visit or meet the admissions team',
  detail: 'A one-on-one campus tour, phone call or Zoom meeting. Best while school is in session.',
  due: 'Any time',
}

const APPLY_DETAIL =
  'Submit the **online application** with the **$75 application fee**. The school reviews applications **on a rolling basis**, while space lasts, and **recommends applying by February 15**.'

const RECORDS_DETAIL =
  'Gaston Day needs **all of your child’s school records**: classes and grades, standardized test scores, immunizations and any disciplinary reports. You can make the request in your **Admissions portal**, or ask the school official to email the records to Gaston Day.'

const TWO_TEACHER_FORMS_DETAIL =
  'After you apply, you can **email the forms to your child’s current English and math teachers** from your **Admissions portal**.'

const DECISION_DETAIL =
  'Once your child’s file is **complete**, the **Admissions Committee** reviews it. The decision is **sent by mail**. The school does not publish a decision date.'

const DECISION_STEP = {
  title: 'Admissions Committee review and decision',
  tag: 'by mail',
  tagKind: 'outline' as const,
  detail: DECISION_DETAIL,
}

const MERIT_WATCH_OUT = {
  kicker: 'Merit scholarships for admitted students',
  text: '**Every admitted applicant in grades 5–11** is reviewed by the **Scholarship Committee** for merit scholarships. Students who are nominated may be asked to send **extra materials** and to come to campus for an **interview**.',
}

const APPLY_ROW = {
  action: 'Apply online and pay the $75 application fee',
  detail: 'Reviewed on a rolling basis while space lasts.',
  due: 'Feb 15 (recommended)',
}

const RECORDS_ROW = {
  action: 'Request your child’s school records',
  detail: 'Classes and grades, test scores, immunizations and any disciplinary reports.',
  due: 'After applying',
}

const DECISION_ROW = {
  action: 'Watch for the decision letter',
  detail: 'Sent by mail once the Admissions Committee reviews the complete file.',
  due: 'By mail',
}

export const gastonDay: AdmissionsProgram = {
  guide: {
    headline:
      "Pick your child's entry point and the guide personalizes: the steps in order, what each division asks for, and a printable checklist to take with you. Gaston Day reviews applications on a rolling basis while space lasts, and recommends applying by February 15.",
    cycle: '2027–28 entry cycle',

    stats: [
      // No band-count tile, by decision (user, 2026-08-31) — not a data gap.
      { value: 'Rolling', label: 'applications reviewed while space lasts, every grade' },
      { value: 'Feb 15', label: 'recommended date to apply — not a cutoff' },
      { value: '$75', label: 'application fee, every division' },
    ],

    rules: [
      {
        title: 'Rolling review, with a recommended date.',
        text: 'Gaston Day reviews applications throughout the year, while space lasts. It recommends applying by February 15. That is a suggested date, not a cutoff.',
      },
      {
        title: 'Only a complete file is reviewed.',
        text: 'The Admissions Committee reviews a file once it is complete, and the decision is sent by mail. The school does not publish a decision date.',
      },
    ],

    spineNote:
      'A family can visit or meet the admissions team at any time. Every division then starts the same way: apply online with the $75 fee, ideally by February 15. From Kindergarten up, teacher forms and records requests then go out from your Admissions portal. Early School sends a teacher form only for a child in daycare or another school, and has no records request. What changes is the screening. Preschool, Pre-K and Kindergarten have a readiness assessment. Grades 1–4 spend a full day at school, and Grades 5–12 part of a day. Upper School also sends a test score. Every division ends with the Admissions Committee’s review and a decision by mail.',

    bands: [
      {
        // KEY `pspk`, new with this guide; registered in PATH_OVERRIDES.
        key: 'pspk',
        label: 'Early School',
        sublabel: 'Preschool & Pre-K · readiness assessment',
        title: 'Early School: Preschool and Pre-K',
        deadlines: [
          RECOMMENDED_TILE,
          FEE_TILE,
          ROLLING_TILE,
          { value: 'Aug 15', label: 'age cutoff: 3 for Preschool, 4 for Pre-K' },
        ],
        steps: [
          VISIT_STEP,
          {
            title: 'Apply online and pay the $75 fee',
            tag: APPLY_TAG,
            tagKind: 'outline',
            detail: `${APPLY_DETAIL} Preschool children should be **3 years old by August 15** of the year they start. Pre-K children should be **4 years old by August 15**.`,
          },
          {
            title: 'Teacher recommendation form, if your child is in care now',
            tag: 'after applying',
            tagKind: 'outline',
            detail:
              'This form is needed **only if your child is in daycare or another school** now. After you apply, you can **email it to your child’s teacher** from your **Admissions portal**.',
          },
          {
            title: 'An on-campus readiness assessment',
            tag: 'scheduled by the school',
            tagKind: 'outline',
            detail:
              'The school **contacts you to schedule** an on-campus assessment of your child’s **readiness for Preschool or Pre-K**. It is a **one-on-one, interactive evaluation** with one of the **Lower School administrators**.',
          },
          DECISION_STEP,
        ],
        watchOuts: [
          {
            kicker: 'The teacher form is only for children in care',
            text: 'If your child is **not in daycare or another school** now, there is **no teacher recommendation form** to send.',
          },
          {
            kicker: 'No financial aid for Preschool or Pre-K',
            text: 'Gaston Day’s **financial aid** covers **Kindergarten through Grade 12**. It is **not offered for Preschool or Pre-K**, half day or full day.',
          },
        ],
        checklistCallout: {
          lead: 'Apply by Feb 15, the recommended date.',
          text: 'Review is rolling while space lasts. Preschool children should be 3, and Pre-K children 4, by Aug 15 of the year they start. The decision comes by mail.',
        },
        checklistRows: [
          VISIT_ROW,
          {
            action: 'Check the age requirement',
            detail: 'Preschool: 3 by August 15. Pre-K: 4 by August 15, of the year your child starts.',
            due: 'Before applying',
          },
          APPLY_ROW,
          {
            action: 'Send the teacher recommendation form',
            detail: 'Only if your child is in daycare or another school. Email it from your Admissions portal.',
            due: 'After applying',
          },
          {
            action: 'Bring your child for the readiness assessment',
            detail: 'One-on-one with a Lower School administrator, on campus. The school contacts you to schedule it.',
            due: 'Scheduled by the school',
          },
          DECISION_ROW,
        ],
      },
      {
        // KEY `ls`, already registered in PATH_OVERRIDES.
        key: 'ls',
        label: 'Lower School',
        sublabel: 'K–4 · readiness or full day',
        title: 'Lower School: Kindergarten – Grade 4',
        deadlines: [
          RECOMMENDED_TILE,
          FEE_TILE,
          ROLLING_TILE,
          { value: 'Aug 15', label: 'age cutoff: 5 for Kindergarten' },
        ],
        steps: [
          VISIT_STEP,
          {
            title: 'Apply online and pay the $75 fee',
            tag: APPLY_TAG,
            tagKind: 'outline',
            detail: `${APPLY_DETAIL} Kindergarten children should be **5 years old by August 15** of the year they start.`,
          },
          {
            title: 'Teacher recommendation form',
            tag: 'after applying',
            tagKind: 'outline',
            detail:
              'After you apply, you can **email the form to your child’s teacher** from your **Admissions portal**.',
          },
          { title: 'School records', tag: 'after applying', tagKind: 'outline', detail: RECORDS_DETAIL },
          {
            title: 'A readiness assessment or a day at school',
            tag: 'scheduled by the school',
            tagKind: 'outline',
            detail:
              '**Kindergarten:** the school contacts you to schedule an on-campus **readiness assessment**. It is a **one-on-one, interactive evaluation** with one of the **Lower School administrators**. **Grades 1–4:** your child spends **a full day at school**, attending class, meeting students and talking with teachers. An **admissions assessment** is part of that day.',
          },
          DECISION_STEP,
        ],
        watchOuts: [
          {
            kicker: 'Kindergarten and Grades 1–4 are screened differently',
            text: 'A Kindergarten applicant has a **one-on-one readiness assessment**. A child entering **Grades 1–4** spends **a full day at school** instead, with an **admissions assessment** as part of the day.',
          },
        ],
        checklistCallout: {
          lead: 'Apply by Feb 15, the recommended date.',
          text: 'Review is rolling while space lasts. Kindergarten children should be 5 by Aug 15 of the year they start. Kindergarten has a readiness assessment; Grades 1–4 spend a full day at school. The decision comes by mail.',
        },
        checklistRows: [
          VISIT_ROW,
          {
            action: 'Check the age requirement',
            detail: 'Kindergarten: 5 by August 15 of the year your child starts.',
            due: 'Before applying',
          },
          APPLY_ROW,
          {
            action: 'Send the teacher recommendation form',
            detail: 'Email it to your child’s teacher from your Admissions portal.',
            due: 'After applying',
          },
          RECORDS_ROW,
          {
            action: 'Kindergarten: the readiness assessment',
            detail: 'One-on-one with a Lower School administrator, on campus.',
            due: 'Scheduled by the school',
          },
          {
            action: 'Grades 1–4: a full day at school',
            detail: 'Class, students and teachers, with an admissions assessment during the day.',
            due: 'Scheduled by the school',
          },
          DECISION_ROW,
        ],
      },
      {
        // KEY `ms`, already registered in PATH_OVERRIDES.
        key: 'ms',
        label: 'Middle School',
        sublabel: 'Grades 5–8 · part of a day',
        title: 'Middle School: Grades 5–8',
        deadlines: [RECOMMENDED_TILE, FEE_TILE, ROLLING_TILE, BY_MAIL_TILE],
        steps: [
          VISIT_STEP,
          { title: 'Apply online and pay the $75 fee', tag: APPLY_TAG, tagKind: 'outline', detail: APPLY_DETAIL },
          {
            title: 'English and math teacher recommendation forms',
            tag: 'after applying',
            tagKind: 'outline',
            detail: TWO_TEACHER_FORMS_DETAIL,
          },
          { title: 'School records', tag: 'after applying', tagKind: 'outline', detail: RECORDS_DETAIL },
          {
            title: 'Part of a day at school',
            tag: 'scheduled by the school',
            tagKind: 'outline',
            detail:
              'Your child spends **part of a day at school**, attending class, meeting students and talking with teachers. During the visit, your child does some **grade-level work**, which helps the school find the right placement. The school makes **special arrangements for families who are moving** and cannot schedule a visit. No entrance test is named for Middle School.',
          },
          DECISION_STEP,
        ],
        watchOuts: [MERIT_WATCH_OUT],
        checklistCallout: {
          lead: 'Apply by Feb 15, the recommended date.',
          text: 'Review is rolling while space lasts. Two teacher forms (English and math), school records and part of a day at school complete the file. The decision comes by mail.',
        },
        checklistRows: [
          VISIT_ROW,
          APPLY_ROW,
          {
            action: 'Send the English and math teacher forms',
            detail: 'Email them to your child’s current teachers from your Admissions portal.',
            due: 'After applying',
          },
          RECORDS_ROW,
          {
            action: 'Part of a day at school',
            detail: 'Class, students and teachers, plus some grade-level work for placement.',
            due: 'Scheduled by the school',
          },
          DECISION_ROW,
        ],
      },
      {
        // KEY `us`, already registered in PATH_OVERRIDES.
        key: 'us',
        label: 'Upper School',
        sublabel: 'Grades 9–12 · test score · part of a day',
        title: 'Upper School: Grades 9–12',
        deadlines: [RECOMMENDED_TILE, FEE_TILE, ROLLING_TILE, BY_MAIL_TILE],
        steps: [
          VISIT_STEP,
          { title: 'Apply online and pay the $75 fee', tag: APPLY_TAG, tagKind: 'outline', detail: APPLY_DETAIL },
          {
            title: 'English and math teacher recommendation forms',
            tag: 'after applying',
            tagKind: 'outline',
            detail: TWO_TEACHER_FORMS_DETAIL,
          },
          { title: 'School records', tag: 'after applying', tagKind: 'outline', detail: RECORDS_DETAIL },
          {
            title: 'A standardized test score',
            tag: 'after applying',
            tagKind: 'outline',
            detail:
              'Send a score from **one standardized test**. The school accepts the **ISEE, PSAT, SAT, PACT, ACT or SSAT**.',
          },
          {
            title: 'Part of a day at school',
            tag: 'scheduled by the school',
            tagKind: 'outline',
            detail:
              'Your child spends **part of a day at school**, attending class, meeting students and talking with teachers. The school does not describe a separate admission interview.',
          },
          DECISION_STEP,
        ],
        watchOuts: [
          MERIT_WATCH_OUT,
          {
            kicker: 'International students apply through a partner',
            text: 'International students apply to Gaston Day through the school’s **exclusive agency partner, ABC Education Group**.',
          },
        ],
        checklistCallout: {
          lead: 'Apply by Feb 15, the recommended date.',
          text: 'Review is rolling while space lasts. Two teacher forms (English and math), school records, one test score and part of a day at school complete the file. The decision comes by mail.',
        },
        checklistRows: [
          VISIT_ROW,
          APPLY_ROW,
          {
            action: 'Send the English and math teacher forms',
            detail: 'Email them to your child’s current teachers from your Admissions portal.',
            due: 'After applying',
          },
          RECORDS_ROW,
          {
            action: 'Send one standardized test score',
            detail: 'ISEE, PSAT, SAT, PACT, ACT or SSAT.',
            due: 'After applying',
          },
          {
            action: 'Part of a day at school',
            detail: 'Class, students and teachers.',
            due: 'Scheduled by the school',
          },
          DECISION_ROW,
        ],
      },
    ],

    aid: {
      title: 'Running in parallel: the financial-aid clock',
      text: 'Gaston Day handles aid applications through **Clarity**, which charges a **$65 application fee**. The admission and aid processes **can run at the same time**. The aid deadline is **rolling**, but funds may become **limited or unavailable toward the start of the new school year (August)**. Aid of **up to 80%** is offered for **Kindergarten through Grade 12**, not for Preschool or Pre-K.',
      button: 'Financial Aid & Tuition',
    },

    comparison: {
      kicker: 'CROSS-BAND',
      title: 'Exactly what changes between bands',
      rows: [
        { label: 'Application deadline', cells: { all: 'Rolling, while space lasts · Feb 15 recommended' } },
        { label: 'Decision', cells: { all: 'By mail, after the Admissions Committee reviews a complete file · no date published' } },
        {
          label: 'Age requirement',
          cells: {
            pspk: 'Preschool: 3 by Aug 15 · Pre-K: 4 by Aug 15',
            ls: 'Kindergarten: 5 by Aug 15 · Grades 1–4: none stated',
            ms: 'None stated',
            us: 'None stated',
          },
        },
        {
          label: 'Teacher recommendations',
          cells: {
            pspk: 'One form, only if your child is in daycare or another school',
            ls: 'One teacher form',
            ms: 'English and math teachers',
            us: 'English and math teachers',
          },
        },
        {
          label: 'School records',
          cells: {
            pspk: 'Not listed',
            ls: 'Grades, test scores, immunizations and any disciplinary reports',
            ms: 'Grades, test scores, immunizations and any disciplinary reports',
            us: 'Grades, test scores, immunizations and any disciplinary reports',
          },
        },
        {
          label: 'Screening and visit',
          cells: {
            pspk: 'One-on-one readiness assessment',
            ls: 'Kindergarten: one-on-one readiness assessment · Grades 1–4: a full day at school with an admissions assessment',
            ms: 'Part of a day at school, with grade-level work',
            us: 'Part of a day at school',
          },
        },
        {
          label: 'Entrance test',
          cells: {
            pspk: 'No named test · one-on-one readiness assessment',
            ls: 'No named test · readiness assessment (K) or admissions assessment (Grades 1–4)',
            ms: 'None named',
            us: 'A score from the ISEE, PSAT, SAT, PACT, ACT or SSAT',
          },
        },
        { label: 'Application fee', cells: { all: '$75' } },
        { label: 'Testing fee', cells: { all: 'Not stated' } },
        {
          label: 'New-student deposit',
          cells: {
            all: 'Not stated · the 2026–2027 schedule lists only re-enrolling deposits, such as $1,150 for K–4',
          },
        },
        {
          label: 'Financial aid',
          cells: { all: 'Rolling, through Clarity ($65 fee) · up to 80%, Kindergarten through Grade 12 only' },
        },
      ],
    },

    contacts: {
      kicker: 'CONTACTS',
      title: 'The admissions office',
      address: '2001 Gaston Day School Rd., Gastonia, NC 28056 · 704-864-7744 ext. 414',
      people: [
        {
          name: 'Kevin Napp',
          detail: 'Director of Admissions · knapp@gastonday.org · 704-864-7744 ext. 414',
        },
        {
          name: 'Susan Gibson',
          detail: 'Associate Director of Admissions · sgibson@gastonday.org · 704-864-7744 ext. 412',
        },
      ],
    },

    checklist: {
      portalNote:
        'Apply: the online application at gastonday.org · teacher forms (and, from Kindergarten up, records requests) then go out from your Admissions portal',
      aidPanel: {
        kicker: 'In parallel — the financial aid clock',
        items: [
          'Apply for financial aid through Clarity, which charges a $65 application fee.',
          'The aid deadline is rolling, but funds may run short toward the start of the school year (August).',
          'Aid of up to 80% is offered for Kindergarten through Grade 12, not for Preschool or Pre-K.',
        ],
      },
      contactPanel: {
        kicker: 'Questions — admissions office',
        lines: [
          'Kevin Napp, Director of Admissions — 704-864-7744 ext. 414 · knapp@gastonday.org',
          'Susan Gibson, Associate Director of Admissions — 704-864-7744 ext. 412 · sgibson@gastonday.org',
          '2001 Gaston Day School Rd., Gastonia, NC 28056',
        ],
      },
      disclaimer:
        'This is the 2027–28 entry cycle as published on gastonday.org, retrieved December 19, 2026, from the school’s admission, events, visit, cost and financial aid, scholarships and international pages and its 2026–2027 fee schedule. Gaston Day reviews applications on a rolling basis and recommends applying by February 15; it publishes no dated deadline. Check the live site before acting. Compiled by Charlotte School Compare; not affiliated with Gaston Day School.',
    },

    sources: [
      {
        label:
          'gastonday.org — Admission: the process for each division, the $75 fee, age requirements, teacher forms, records, test scores and shadow days, and the rolling review with February 15 recommended',
        url: 'https://www.gastonday.org/gdsadmission/',
      },
      {
        label: 'gastonday.org — Admission Events: 27-28 applications open, and the Director of Admissions’ phone',
        url: 'https://www.gastonday.org/events/',
      },
      {
        label: 'gastonday.org — Visit: tours, phone calls and Zoom meetings, and the admissions team’s emails and phones',
        url: 'https://www.gastonday.org/visit/',
      },
      {
        label:
          'gastonday.org — Cost & Financial Aid: Clarity, the $65 Clarity fee, the rolling aid deadline and aid of up to 80% for K–12',
        url: 'https://www.gastonday.org/cost-and-financial-aid/',
      },
      {
        label: 'gastonday.org — Schedule of Tuition and Fees, 2026–2027: re-enrolling deposits only',
        url: 'https://www.gastonday.org/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf',
      },
      {
        label: 'gastonday.org — Scholarships: merit review of admitted applicants in grades 5–11',
        url: 'https://www.gastonday.org/scholarships/',
      },
      {
        label: 'gastonday.org — International: applying through ABC Education Group',
        url: 'https://www.gastonday.org/international/',
      },
    ],
  },
}
