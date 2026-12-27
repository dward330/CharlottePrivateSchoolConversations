// SouthLake Christian Academy — Admissions.
//
// Transcribed from the committed research file
// source-material/admissions/southlake-christian/SouthLake Christian Academy -
// Admissions - Grade-by-Grade Application Plans.md, which carries the provenance
// header, the verbatim quotes, the source URLs and the not-published register
// behind every fact below. Every page was read in Claude in Chrome on
// 2026-12-27 (plan `add-southlake-christian`). southlakechristian.org answers
// scripted fetches with HTTP 403, so re-check it in a browser. The school is in
// Huntersville, NC, and runs Junior Kindergarten (JK) through Grade 12.
//
// CYCLE: 2027–28. The Application Process page heads its table "2027-2028
// Important Dates & Deadlines" and prints the year on every date. The label
// matches ADMISSIONS_COMPARE_CYCLE.
//
// TWO BANDS, JK/K · 1–12. The calendar breaks exactly there: JK and
// Kindergarten apply by December 31, 2026 and hear by January 31, 2027; Grades
// 1–12 apply by January 31, 2027 and hear by February 19, 2027. The page's Step
// 4 names the same split. Nothing else on the pages differs by grade (one fee,
// one list of required items, one testing sentence), so Grades 1–12 stays one
// band. Never borrow another school's bands.
//
// THE TEST IS NOT NAMED. The page says "Interviews may be required and entrance
// testing is for all grades may be required". No page names the test, says who
// is interviewed or lists a testing fee. Do not name one.
//
// FEBRUARY 1, 2027 AND JK/K. The calendar lists "Supporting Documentation and
// Assessments Completed for Priority Applicants" on February 1, 2027, the day
// AFTER JK and Kindergarten decisions. The page does not say which grades that
// line covers. The JK/K band prints the date and tells the family to ask; we do
// not resolve it.
//
// THE $500 ENROLLMENT FEE IS A 2026–27 FIGURE, AND IS LABELED THAT WAY. It is on
// the 2026–27 Tuition Schedule & Financial Contract ("The enrollment fee for
// students NEW to SouthLake Christian Academy is $500.00"). The school says
// 2027–28 tuition and enrollment information comes early in the new year. When
// it posts, the guide and the `adm-deposit` Compare cell move together.
//
// AID: FACTS, need-based, asked for by January 20, 2027, with first-round
// decisions by March 15. Every family must apply for the NC Opportunity
// Scholarship to be considered: the aid strip says so, as Covenant Day's does,
// because it is a step the school requires. Aid shares, the 70% ceiling and the
// state programs themselves are Financial Aid & Tuition facts.
//
// THE STAT STRIP CARRIES NO BAND-COUNT TILE (user, 2026-08-31, PR #259).
//
// WATCH-OUTS ARE `[]` IN BOTH BANDS, BY DECISION, following the endpoint the
// reviewed cards reached. Every fact they could carry is in a step, a rule or
// the checklist callout. Do not read them as unresearched.
//
// NOT PUBLISHED, each stated where a parent would look for it:
//   - the entrance test's name, which grades take it, and a testing fee;
//   - an age or birthday cutoff for JK or Kindergarten;
//   - how many teacher recommendations;
//   - who is interviewed;
//   - a shadow day, a student visit day or an open house date;
//   - priority for siblings or any other group of new applicants;
//   - when the enrollment fee is due after a decision;
//   - 2027–28 tuition and enrollment fee.
//
// NOTE FOR EDITORS: `rules[].text` is rendered RAW, so it takes no markdown.
//
// CONTACTS: the Admissions Office phone and email are on the Application
// Process and Visit pages; the Admissions Director's name and role are in the
// Faculty & Staff directory. Name and role only.

import type { AdmissionsProgram } from '../admissionsPrograms.ts'

const INQUIRE_DETAIL =
  'Send the school’s **Inquiry Form** to say you are interested. Then create your **Admissions Portal** account. It holds a checklist made for your child, with the forms and documents the school needs.'

const VISIT_DETAIL =
  'Book a **personal campus tour** through the inquiry form. A member of the school’s team walks you through the classrooms, gym, cafeteria, worship center and weight room, and talks about classes, schedules and chapel. A tour lasts **about 30 to 45 minutes**. The Admissions Office is at the back of the Wilcox Building.'

const ASSESS_DETAIL =
  'The school says an **interview may be required**. **Entrance testing may be required** too, at any grade. The Admissions Office schedules both with you. The school does not name the test, say who is interviewed or list a testing fee.'

const ENROLL_DETAIL =
  'To take the place, a new family pays the **enrollment fee**. On the school’s **2026–27** tuition schedule it is **$500** for a new student, and it is not refundable. It must be paid in full and cannot be added to a tuition payment plan. The school shares 2027–28 tuition and fees early in the new year. It does not say how soon after a decision the fee is due.'

export const southlakeChristian: AdmissionsProgram = {
  guide: {
    headline:
      "Pick your child's entry point and the guide personalizes: the steps in order, the 2027–28 deadlines, and a printable checklist to take with you. SouthLake Christian runs two priority calendars. JK and Kindergarten apply by December 31, 2026, and Grades 1–12 by January 31, 2027.",
    cycle: '2027–28 entry cycle',

    stats: [
      // No band-count tile, by decision (user, 2026-08-31) — not a data gap.
      { value: 'Dec 31, 2026', label: 'JK and Kindergarten priority application deadline' },
      { value: 'Jan 31, 2027', label: 'Grades 1–12 priority application deadline' },
      { value: 'Feb 19, 2027', label: 'Grades 1–12 priority decisions made' },
      { value: '$100', label: 'application fee — not refundable' },
    ],

    rules: [
      {
        title: 'Two priority calendars.',
        text: 'Every date below is the 2027–28 cycle. JK and Kindergarten run a month ahead: they apply by December 31, 2026 and hear by January 31, 2027. Grades 1–12 apply by January 31, 2027 and hear by February 19, 2027.',
      },
      {
        title: 'After the priority dates, rolling admission.',
        text: 'From February 20 to August 31, 2027, the school takes applications on a rolling basis, as space allows. Applications opened on September 28, 2026.',
      },
    ],

    spineNote:
      'Both bands follow the same steps. First: send an inquiry and open your Admissions Portal → tour the campus → apply online with the $100 fee. Next: send your child’s records and a teacher survey or recommendation → an interview and entrance testing, if the school asks. Last: the decision → the enrollment fee. Only the dates differ.',

    bands: [
      {
        // KEY `jkk`, already registered in PATH_OVERRIDES (scripts/i18n_fields.mjs).
        key: 'jkk',
        label: 'JK / Kindergarten',
        sublabel: 'Earlier calendar · decisions Jan 31',
        title: 'Junior Kindergarten and Kindergarten',
        deadlines: [
          { value: 'Sep 28, 2026', label: 'applications opened for 2027–28' },
          { value: 'Dec 31, 2026', label: 'priority application deadline' },
          { value: 'Jan 31, 2027', label: 'priority decisions made' },
          { value: 'Feb 20, 2027', label: 'rolling admission begins, to August 31, 2027' },
        ],
        steps: [
          { title: 'Inquire and open your Admissions Portal', tag: 'first step', tagKind: 'outline', detail: INQUIRE_DETAIL },
          { title: 'Tour the campus', tag: 'any time', tagKind: 'outline', detail: VISIT_DETAIL },
          {
            title: 'Apply online and pay the $100 fee',
            tag: 'by Dec 31',
            tagKind: 'accent',
            detail:
              'Complete the **online application** in your Admissions Portal, with the **$100 application fee**. The fee is not refundable. For **priority consideration**, JK and Kindergarten families apply by **December 31, 2026**. The school’s admissions pages give no birthday cutoff for either grade, so ask if your child is young for the year.',
          },
          {
            title: 'Send records and a teacher survey',
            tag: 'after you apply',
            tagKind: 'outline',
            detail:
              'The school asks for an **unofficial report card**, last year’s **standardized test results** if your child has any, and a **teacher survey or recommendation**. Your portal checklist shows where each one goes. The school’s calendar lists **February 1, 2027** for priority applicants’ documents and assessments. That is the day after JK and Kindergarten decisions, so ask the Admissions Office when your child’s file is due.',
          },
          { title: 'Interview and entrance testing', tag: 'if required', tagKind: 'outline', detail: ASSESS_DETAIL },
          {
            title: 'Priority decisions',
            tag: 'Jan 31',
            tagKind: 'accent',
            detail:
              'Priority decisions for JK and Kindergarten are made by **January 31, 2027**. The school says these two grades follow a separate enrollment process that begins December 31, and the Admissions Office emails families the details.',
          },
          { title: 'Enroll and pay the enrollment fee', tag: 'after acceptance', tagKind: 'accent', detail: ENROLL_DETAIL },
        ],
        watchOuts: [],
        checklistCallout: {
          lead: 'Your priority deadline is Dec 31, 2026.',
          text: 'JK and Kindergarten priority decisions are made by Jan 31, 2027. After the priority round, the school takes applications on a rolling basis from Feb 20 to Aug 31, 2027, as space allows.',
        },
        checklistRows: [
          { action: 'Send the Inquiry Form', detail: 'It tells the school you are interested.', due: 'First step' },
          { action: 'Create your Admissions Portal account', detail: 'Your child’s checklist appears there.', due: 'First step' },
          { action: 'Tour the campus', detail: 'A personal tour of about 30 to 45 minutes, booked through the inquiry form.', due: 'Any time' },
          { action: 'Apply online and pay the $100 application fee', detail: 'Not refundable. On time for priority consideration.', due: 'Dec 31, 2026' },
          { action: 'Send an unofficial report card', detail: 'And last year’s standardized test results, if your child has any.', due: 'Ask the office' },
          { action: 'Ask a teacher for the survey or recommendation', detail: 'The school does not say how many it needs.', due: 'Ask the office' },
          { action: 'Interview and entrance testing', detail: 'If the school asks. The Admissions Office schedules both. The test is not named.', due: 'If required' },
          { action: 'Watch for the decision', detail: 'Priority decisions for JK and Kindergarten.', due: 'Jan 31, 2027' },
          { action: 'Pay the enrollment fee', detail: '$500 for a new student, not refundable (2026–27 figure).', due: 'After acceptance' },
        ],
      },
      {
        // KEY `g112`, already registered in PATH_OVERRIDES (Cannon's second band).
        key: 'g112',
        label: 'Grades 1–12',
        sublabel: 'Later calendar · decisions Feb 19',
        title: 'Grades 1–12',
        deadlines: [
          { value: 'Sep 28, 2026', label: 'applications opened for 2027–28' },
          { value: 'Jan 31, 2027', label: 'priority application deadline' },
          { value: 'Feb 1, 2027', label: 'supporting documents and assessments complete' },
          { value: 'Feb 19, 2027', label: 'priority decisions made' },
        ],
        steps: [
          { title: 'Inquire and open your Admissions Portal', tag: 'first step', tagKind: 'outline', detail: INQUIRE_DETAIL },
          { title: 'Tour the campus', tag: 'any time', tagKind: 'outline', detail: VISIT_DETAIL },
          {
            title: 'Apply online and pay the $100 fee',
            tag: 'by Jan 31',
            tagKind: 'accent',
            detail:
              'Complete the **online application** in your Admissions Portal, with the **$100 application fee**. The fee is not refundable. For **priority consideration**, Grades 1–12 apply by **January 31, 2027**. After the priority round, the school takes applications from February 20 to August 31, 2027, as space allows.',
          },
          {
            title: 'Send records and a teacher survey',
            tag: 'by Feb 1',
            tagKind: 'accent',
            detail:
              'The school asks for an **unofficial report card or transcript**, last year’s **standardized test results** if your child has any, and a **teacher survey or recommendation**. For priority applicants, supporting documents and assessments are to be complete by **February 1, 2027**. The school does not say how many teachers must write.',
          },
          { title: 'Interview and entrance testing', tag: 'if required', tagKind: 'outline', detail: ASSESS_DETAIL },
          {
            title: 'Priority decisions',
            tag: 'Feb 19',
            tagKind: 'accent',
            detail:
              'Priority decisions for Grades 1–12 are made by **February 19, 2027**. The school says enrollment for these grades begins January 31, and the Admissions Office emails families with next steps.',
          },
          { title: 'Enroll and pay the enrollment fee', tag: 'after acceptance', tagKind: 'accent', detail: ENROLL_DETAIL },
        ],
        watchOuts: [],
        checklistCallout: {
          lead: 'Your priority deadline is Jan 31, 2027.',
          text: 'Supporting documents and assessments are to be complete by Feb 1, 2027, and priority decisions are made by Feb 19, 2027. From Feb 20 to Aug 31, 2027, the school takes applications on a rolling basis, as space allows.',
        },
        checklistRows: [
          { action: 'Send the Inquiry Form', detail: 'It tells the school you are interested.', due: 'First step' },
          { action: 'Create your Admissions Portal account', detail: 'Your child’s checklist appears there.', due: 'First step' },
          { action: 'Tour the campus', detail: 'A personal tour of about 30 to 45 minutes, booked through the inquiry form.', due: 'Any time' },
          { action: 'Apply online and pay the $100 application fee', detail: 'Not refundable. On time for priority consideration.', due: 'Jan 31, 2027' },
          { action: 'Send an unofficial report card or transcript', detail: 'And last year’s standardized test results, if your child has any.', due: 'Feb 1, 2027' },
          { action: 'Ask a teacher for the survey or recommendation', detail: 'The school does not say how many it needs.', due: 'Feb 1, 2027' },
          { action: 'Interview and entrance testing', detail: 'If the school asks. The Admissions Office schedules both. The test is not named.', due: 'If required' },
          { action: 'Watch for the decision', detail: 'Priority decisions for Grades 1–12.', due: 'Feb 19, 2027' },
          { action: 'Pay the enrollment fee', detail: '$500 for a new student, not refundable (2026–27 figure).', due: 'After acceptance' },
        ],
      },
    ],

    aid: {
      title: 'Running in parallel: the financial-aid clock',
      text: 'Aid is **need-based** and runs through **FACTS**. You can send an aid application only **after you finish your SouthLake Christian application**, and the school asks for it by **January 20, 2027**. The **first round of aid decisions is released by March 15**. Later applications are reviewed as funds remain. One step comes first: every family must **apply for the NC Opportunity Scholarship** to be considered for the school’s aid.',
      button: 'Financial Aid & Tuition',
    },

    comparison: {
      kicker: 'CROSS-BAND',
      title: 'Exactly what changes between bands',
      rows: [
        { label: 'Priority application deadline', cells: { jkk: 'Dec 31, 2026', g112: 'Jan 31, 2027' } },
        { label: 'Priority decisions made', cells: { jkk: 'Jan 31, 2027', g112: 'Feb 19, 2027' } },
        {
          label: 'Supporting documents and assessments',
          cells: {
            jkk: 'Feb 1, 2027 on the school’s calendar, the day after decisions · ask when your file is due',
            g112: 'Feb 1, 2027, for priority applicants',
          },
        },
        {
          label: 'Enrolling after a decision',
          cells: {
            jkk: 'A separate JK/K process that begins December 31 · details by email',
            g112: 'Begins January 31 · details by email',
          },
        },
        { label: 'Rolling admission', cells: { all: 'Feb 20 to Aug 31, 2027, as space allows' } },
        {
          label: 'Records',
          cells: {
            all: 'Unofficial report card or transcript · last year’s standardized test results, if any · a teacher survey or recommendation',
          },
        },
        {
          label: 'Interview and testing',
          cells: { all: 'An interview may be required · testing may be required at any grade · the test is not named' },
        },
        {
          label: 'Fees',
          cells: {
            all: '$100 application fee, not refundable · no testing fee published · $500 enrollment fee for a new student (2026–27)',
          },
        },
        {
          label: 'Current families',
          cells: { all: 'Priority re-enrollment period January 1–31, 2027' },
        },
      ],
    },

    contacts: {
      kicker: 'CONTACTS',
      title: 'The admissions office',
      address: '13820 Hagers Ferry Road, Huntersville, NC 28078 · admissions@southlakechristian.org · 704-949-2216',
      people: [
        {
          name: 'Admissions Office',
          detail: '704-949-2216 · admissions@southlakechristian.org · at the back of the Wilcox Building',
        },
        { name: 'Lorie Lee', detail: 'Admissions Director' },
        {
          name: 'Business Office',
          detail: 'Financial aid and tuition · 704-949-2221 · businessoffice@southlakechristian.org',
        },
      ],
    },

    checklist: {
      portalNote:
        'Apply: the online application in your Admissions Portal, reached from southlakechristian.org · your checklist appears in the portal',
      aidPanel: {
        kicker: 'In parallel — the financial aid clock',
        items: [
          'Apply for financial aid through FACTS, after your SouthLake Christian application is complete.',
          'The school asks for aid applications by January 20, 2027. First-round decisions are released by March 15.',
          'Apply for the NC Opportunity Scholarship too. The school requires it before it considers a family for aid.',
        ],
      },
      contactPanel: {
        kicker: 'Questions — admissions office',
        lines: [
          'Admissions — 704-949-2216 · admissions@southlakechristian.org',
          '13820 Hagers Ferry Road, Huntersville, NC 28078',
          'Lorie Lee, Admissions Director',
        ],
      },
      disclaimer:
        'Dates are the 2027–28 entry cycle as published on southlakechristian.org, retrieved December 27, 2026, from the school’s Application Process page. The $500 enrollment fee is from the 2026–27 tuition schedule. Cycle dates shift year to year, so check the live site before acting. Compiled by Charlotte School Compare; not affiliated with SouthLake Christian Academy.',
    },

    sources: [
      {
        label:
          'southlakechristian.org — Application Process: the four steps, the $100 fee, the required items and the 2027-2028 Important Dates & Deadlines',
        url: 'https://www.southlakechristian.org/admissions/apply',
      },
      {
        label: 'southlakechristian.org — Visit SLCA: the personal campus tour and how to book it',
        url: 'https://www.southlakechristian.org/admissions/visit',
      },
      {
        label: 'southlakechristian.org — Admissions FAQ: where the Admissions Office is, and the financial aid answer',
        url: 'https://www.southlakechristian.org/admissions/frequently-asked-questions',
      },
      {
        label: 'southlakechristian.org — Tuition and Fees: the application fee and the first round of aid decisions by March 15',
        url: 'https://www.southlakechristian.org/admissions/tuition-fees',
      },
      {
        label:
          'southlakechristian.org — 2026–27 Tuition Schedule & Financial Contract (PDF): the $500 enrollment fee for a new student',
        url: 'https://www.southlakechristian.org/fs/resource-manager/view/4a3f37b3-23f8-46a8-933c-0e12c94638ac',
      },
      {
        label:
          'southlakechristian.org — Scholarships & Financial Aid: FACTS, the January 20, 2027 date and aid after the school application is complete',
        url: 'https://www.southlakechristian.org/admissions/scholarships-financial-aid',
      },
      {
        label: 'southlakechristian.org — NC Scholarship Opportunities: the NC Opportunity Scholarship step',
        url: 'https://www.southlakechristian.org/admissions/scholarships-financial-aid/nc-state-scholarships',
      },
      {
        label: 'southlakechristian.org — Faculty & Staff: the Admissions Director',
        url: 'https://www.southlakechristian.org/about-us/faculty-staff',
      },
    ],
  },
}
