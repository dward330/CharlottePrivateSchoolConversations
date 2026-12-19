// Carmel Christian School — Admissions.
//
// Transcribed from the committed research file
// source-material/admissions/carmel-christian/Carmel Christian - Admissions -
// Grade-by-Grade Application Plans.md, which carries the provenance header, the
// verbatim quotes, the source URLs and the not-published register behind every
// fact below. Every page was read in Claude in Chrome on 2026-12-18 (plan
// `cmadmissions`, from `/admissions-refresh carmel-christian` in build mode).
// The school is in Matthews, NC, and runs Kindergarten through Grade 12.
//
// CYCLE: 2027–28. The calendar PDF is titled "2027 - 2028 ADMISSIONS CALENDAR"
// (Last-Modified 9 Jul 2026) and runs from October 2026 to March 2027. The
// Tuition & Financial Aid page says "Apply for the 2027-2028 school year
// through FACTS". The label matches ADMISSIONS_COMPARE_CYCLE.
//
// THREE BANDS, DRAWN WHERE THE PROCESS CHANGES (user, 2026-12-18: "K · 1–5 ·
// 6–12"). Kindergarten has its own deadline, an early deadline with a $100
// discount, the Saturday Kindergarten Experience, earlier decisions and an age
// cutoff. Grades 1–5 may request a shadow visit. Grades 6–12 must spend a day
// on campus and have a brief student interview with the principal. Grades 6–8
// and 9–12 follow one process (only tuition differs), so they are one band.
// There is no TK, JK or preschool: the calendar says "Applications for Grades
// K-12". Hence the TITLE_OVERRIDES entry "K · 1–5 · 6–12".
//
// PAST DATES OF THIS CYCLE. On 2026-12-18 the two open houses (Oct 16, 2026,
// 9:30 a.m.; Nov 17, 2026, 6:30 p.m.) and the early Kindergarten deadline
// (Dec 2, 2026) had already passed. They are still this cycle's published
// dates, so they ship as dates of the 2027–28 cycle, never as "upcoming". The
// early-K tile keeps its date with the $100 discount.
//
// THE $500 FEE IS FROM THE 2026–27 FEE SHEET, AND IS LABELED THAT WAY. The
// sheet is dated December 5, 2025. The tuition page says fees "are for the
// current year and are updated in February for the following school year", so
// the 2027–28 amount is not out yet. Kindergarten calls it an "Enrollment Fee";
// grades 1–12 a "Re-enrollment Fee"; both are $500, non-refundable, paid in
// full at enrollment. Never present it as the 2027–28 figure. Tuition and the
// church-member and multi-child discounts belong to Financial Aid & Tuition and
// are left out of this card.
//
// THE PARENT INTERVIEW IS A FAITH REQUIREMENT, QUOTED AS THE SCHOOL STATES IT:
// "Carmel serves families who are Christ-followers. The primary purpose of this
// interview is for the parents to share their personal story of their faith in
// Jesus." Nothing is added to or inferred from it. (Unlike Hickory Grove, whose
// header records no published professing-Christian requirement, Carmel states
// one, so its card says so.)
//
// THE INTERNATIONAL STUDENT PROGRAM (grades 9–12) IS NOT A BAND, ON PURPOSE.
// It has its own procedures PDF, which was not read, and its own fees. The
// card names it once, in the Grades 6–12 apply step, with no fees or details.
//
// NC OPPORTUNITY SCHOLARSHIP: the aid page describes it; it is state-funding
// content and is deliberately left out of this card. No aid-platform fee is
// published on Carmel's own pages, so none is stated.
//
// THE STAT STRIP CARRIES NO BAND-COUNT TILE (user, 2026-08-31, PR #259; see the
// header of hickory-grove-christian.ts). The plan suggested one; it was left out.
//
// WATCH-OUTS ARE `[]` IN ALL THREE BANDS, BY DECISION, following the endpoint
// the reviewed cards reached (Charlotte Christian, Charlotte Latin, Covenant
// Day, Hickory Grove). Every fact they could carry is in `steps[].detail` and
// each band's `checklistCallout`: the date-of-submission rule for
// Kindergarten, rolling admission after the deadlines, the files-complete-by
// dates, the required campus day for 6–12. Do not read them as unresearched.
//
// NOT PUBLISHED, each stated where a parent would look for it:
//   - the name of the entrance test ("testing … on our campus" only);
//   - how many teacher recommendations ("teacher(s)");
//   - any sibling, legacy, church-member or current-family admission priority;
//   - an enrollment-contract or deposit due date after the decision;
//   - a time of day for decisions ("notified by email").
//
// NOTE FOR EDITORS: `rules[].text` is rendered RAW — `<strong>{title}</strong>
// {text}` in AdmissionsProgram.tsx — so it is the one prose field on this card
// with NO markdown support. A `**bold**` span here ships as literal asterisks.
// `Emphasized` covers steps[].detail, watchOuts[].text and aid.text, but not
// this, and not deadlines[].value/label.
//
// CONTACTS: the process page gives the office email and phone. The Faculty &
// Staff directory names the Director of Admissions and three Admissions
// Assistants. No individual email was read, so only the office email ships.

import type { AdmissionsProgram } from '../admissionsPrograms.ts'

export const carmelChristian: AdmissionsProgram = {
  guide: {
    headline:
      "Pick your child's entry point and the guide personalizes: the steps in order, the 2027–28 deadlines, and the campus visit for that band. You also get a printable checklist to take with you. Kindergarten runs on its own, earlier calendar. From grade 6, a day on campus and a student interview with the principal are required.",
    cycle: '2027–28 entry cycle',

    stats: [
      // No band-count tile, by decision (user, 2026-08-31) — not a data gap.
      {
        value: 'Jan 6, 2027',
        label: 'Kindergarten application deadline — four weeks ahead of grades 1–12',
      },
      { value: 'Feb 3, 2027', label: 'Grades 1–12 application deadline' },
      { value: '$250', label: 'application fee — non-refundable, on-campus testing included' },
    ],

    rules: [
      {
        title: 'One online application.',
        text: 'Apply online with the fee. The application system then emails your pastor and teacher for their recommendations.',
      },
      {
        title: 'Deadlines first, then rolling admission.',
        text: 'Every date below is the 2027–28 cycle. After the deadlines the school still accepts applications on a continuing basis, as space allows.',
      },
    ],

    spineNote:
      'Every band follows the same main steps. First: tour the school → apply online with the $250 fee → send academic records. Next: pastor and teacher recommendations → the on-campus assessment → a formal interview with both parents. Last: the band’s campus visit → the decision by email → the $500 enrollment fee. What changes between bands is the deadline, the decision date and the campus visit. Grades 6–12 also add a student interview.',

    bands: [
      {
        // KEY `k`, shared with Trinity Episcopal and already registered in
        // PATH_OVERRIDES (scripts/i18n_fields.mjs).
        key: 'k',
        label: 'Kindergarten',
        sublabel: 'Kindergarten Experience · earliest deadline',
        title: 'Kindergarten',
        deadlines: [
          { value: 'Dec 2, 2026', label: 'early application — $100 off the application fee' },
          { value: 'Jan 6, 2027', label: 'application deadline' },
          { value: 'Jan 9, 2027', label: 'Kindergarten Experience — a Saturday morning on campus' },
          { value: 'Feb 23, 2027', label: 'decisions begin — for files complete by Feb 2, 2027' },
        ],
        steps: [
          {
            title: 'Tour the school',
            tag: 'before applying',
            tagKind: 'outline',
            detail:
              'Tours for grades K–12 are offered on campus **throughout the week**, and you book one through the school’s website. This cycle’s two open houses were held on **Oct 16, 2026 at 9:30 a.m.** and **Nov 17, 2026 at 6:30 p.m.**, in the Student Center Auditorium.',
          },
          {
            title: 'Apply online and pay the $250 fee',
            tag: 'by Jan 6',
            tagKind: 'accent',
            detail:
              'Every application is submitted online with a **non-refundable $250 application fee**, which includes on-campus admissions testing. The Kindergarten deadline is **January 6, 2027**. Applications sent by the early deadline, **December 2, 2026**, received **$100 off the fee**. Your child **must be five by July 31st** of the school year. Openings are limited each year, so the school says the date you apply **can affect your child’s chance of admission**. If you applied to Carmel before, contact the Admissions Office before you apply again.',
          },
          {
            title: 'Send academic records and the birth certificate',
            tag: 'with the file',
            tagKind: 'outline',
            detail:
              'Official copies of your child’s records are required: report cards, transcripts, standardized testing, any earlier academic or developmental testing, and a **birth certificate**.',
          },
          {
            title: 'Pastor and teacher recommendations',
            tag: 'sent for you',
            tagKind: 'outline',
            detail:
              'Recommendations from **your family’s pastor** and **your child’s teacher(s)** are required. You enter their email addresses in the application, and the system **sends the requests and collects the replies** for you. The school does not say how many teacher recommendations it needs.',
          },
          {
            title: 'The on-campus assessment',
            tag: 'scheduled by the office',
            tagKind: 'outline',
            detail:
              'Every applicant is **educationally assessed** on campus. The **Admissions Office schedules** the testing, and it costs **nothing extra**, since the application fee covers it. The school does not name the test it uses.',
          },
          {
            title: 'Interview with both parents',
            tag: 'scheduled by the office',
            tagKind: 'accent',
            detail:
              'The school schedules **a formal interview with both parents**. In its words: "Carmel serves families who are Christ-followers. The primary purpose of this interview is for the parents to share their personal story of their faith in Jesus."',
          },
          {
            title: 'The Kindergarten Experience',
            tag: 'Jan 9',
            tagKind: 'accent',
            detail:
              'Kindergarten applicants spend **a Saturday morning on campus** as part of admissions. This cycle it is **Saturday, January 9, 2027**.',
          },
          {
            title: 'The decision, by email',
            tag: 'from Feb 23',
            tagKind: 'accent',
            detail:
              'Once every step is done, the **Admissions Committee** makes a final review and emails the family its decision. Kindergarten decisions **begin February 23, 2027**, for applicants whose files are **complete by February 2, 2027**. No time of day is published.',
          },
          {
            title: 'Enroll and pay the enrollment fee',
            tag: 'at enrollment',
            tagKind: 'outline',
            detail:
              'On the school’s **2026–27 fee schedule**, Kindergarten has a **non-refundable $500 Enrollment Fee**, paid in full at enrollment. The school updates its fees **each February** for the next school year, so check the 2027–28 amount then. No due date for enrolling after a decision is published.',
          },
        ],
        watchOuts: [],
        checklistCallout: {
          lead: 'Your deadline is Jan 6, 2027.',
          text: 'Decisions begin Feb 23, 2027, for files complete by Feb 2, 2027. Kindergarten openings are limited, and the school says the date you apply can affect admission. After the deadline, applications are still accepted on a continuing basis, as space allows.',
        },
        checklistRows: [
          {
            action: 'Tour the school',
            detail: 'Tours run throughout the week; book one on the school’s website.',
            due: 'Before applying',
          },
          {
            action: 'Check the age cutoff',
            detail: 'Your child must be five by July 31st of the school year.',
            due: 'Before applying',
          },
          {
            action: 'Apply online and pay the $250 application fee',
            detail: 'Non-refundable; covers on-campus testing. The $100 early discount ended Dec 2, 2026.',
            due: 'Jan 6, 2027',
          },
          {
            action: 'Send official records and the birth certificate',
            detail: 'Report cards, transcripts, standardized testing and any earlier testing. Decisions begin Feb 23 for files complete by this date.',
            due: 'Feb 2, 2027',
          },
          {
            action: 'Enter your pastor’s and teacher’s email addresses',
            detail: 'The application system sends each recommendation request and collects the reply.',
            due: 'With the application',
          },
          {
            action: 'Complete the on-campus assessment',
            detail: 'Scheduled by the Admissions Office, at no extra charge.',
            due: 'When scheduled',
          },
          {
            action: 'Attend the interview with both parents',
            detail: 'A chance for parents to share their personal story of their faith in Jesus.',
            due: 'When scheduled',
          },
          {
            action: 'Bring your child to the Kindergarten Experience',
            detail: 'A Saturday morning on campus.',
            due: 'Jan 9, 2027',
          },
          {
            action: 'Watch for the decision email',
            detail: 'For files complete by Feb 2, 2027.',
            due: 'From Feb 23, 2027',
          },
          {
            action: 'Enroll and pay the $500 Enrollment Fee',
            detail: 'Non-refundable, on the 2026–27 fee schedule; fees are updated each February.',
            due: 'At enrollment',
          },
        ],
      },
      {
        // KEY `g15`, shared with Providence Day and Covenant Day.
        key: 'g15',
        label: 'Grades 1–5',
        sublabel: 'Shadow visit on request',
        title: 'Grades 1–5',
        deadlines: [
          { value: 'Feb 3, 2027', label: 'application deadline' },
          { value: 'Feb 5, 2027', label: 'financial aid application deadline' },
          { value: 'Mar 16, 2027', label: 'decisions begin — for files complete by Mar 2, 2027' },
        ],
        steps: [
          {
            title: 'Tour the school',
            tag: 'before applying',
            tagKind: 'outline',
            detail:
              'Tours for grades K–12 are offered on campus **throughout the week**, and you book one through the school’s website. This cycle’s two open houses were held on **Oct 16, 2026 at 9:30 a.m.** and **Nov 17, 2026 at 6:30 p.m.**, in the Student Center Auditorium.',
          },
          {
            title: 'Apply online and pay the $250 fee',
            tag: 'by Feb 3',
            tagKind: 'accent',
            detail:
              'Every application is submitted online with a **non-refundable $250 application fee**, which includes on-campus admissions testing. The deadline for grades 1–12 is **February 3, 2027**. If you applied to Carmel before, contact the Admissions Office before you apply again.',
          },
          {
            title: 'Send official academic records',
            tag: 'with the file',
            tagKind: 'outline',
            detail:
              'Official copies of your child’s records are required, **including the first quarter of the 2026–27 school year**. Send report cards, transcripts, standardized testing, any earlier academic or developmental testing, and a **birth certificate**.',
          },
          {
            title: 'Pastor and teacher recommendations',
            tag: 'sent for you',
            tagKind: 'outline',
            detail:
              'Recommendations from **your family’s pastor** and **your child’s teacher(s)** are required. You enter their email addresses in the application, and the system **sends the requests and collects the replies** for you. The school does not say how many teacher recommendations it needs.',
          },
          {
            title: 'The on-campus assessment',
            tag: 'scheduled by the office',
            tagKind: 'outline',
            detail:
              'Every applicant is **educationally assessed** on campus. The **Admissions Office schedules** the testing, and it costs **nothing extra**, since the application fee covers it. The school does not name the test it uses.',
          },
          {
            title: 'Interview with both parents',
            tag: 'scheduled by the office',
            tagKind: 'accent',
            detail:
              'The school schedules **a formal interview with both parents**. In its words: "Carmel serves families who are Christ-followers. The primary purpose of this interview is for the parents to share their personal story of their faith in Jesus."',
          },
          {
            title: 'A shadow visit, if you ask for one',
            tag: 'optional',
            tagKind: 'outline',
            detail:
              'Students applying for grades 1–5 **may request a shadow visit**. It is **not required** in this band. Ask the Admissions Office to arrange one.',
          },
          {
            title: 'The decision, by email',
            tag: 'from Mar 16',
            tagKind: 'accent',
            detail:
              'Once every step is done, the **Admissions Committee** makes a final review and emails the family its decision. Decisions for grades 1–12 **begin March 16, 2027**, for applicants whose files are **complete by March 2, 2027**. No time of day is published.',
          },
          {
            title: 'Enroll and pay the enrollment fee',
            tag: 'at enrollment',
            tagKind: 'outline',
            detail:
              'On the school’s **2026–27 fee schedule**, grades 1–5 carry a **non-refundable $500 fee**, paid in full at enrollment. The schedule calls it a Re-enrollment Fee. The school updates its fees **each February** for the next school year, so check the 2027–28 amount then. No due date for enrolling after a decision is published.',
          },
        ],
        watchOuts: [],
        checklistCallout: {
          lead: 'Your deadline is Feb 3, 2027.',
          text: 'Decisions begin Mar 16, 2027, for files complete by Mar 2, 2027. Records must include the first quarter of the 2026–27 school year. After the deadline, applications are still accepted on a continuing basis, as space allows.',
        },
        checklistRows: [
          {
            action: 'Tour the school',
            detail: 'Tours run throughout the week; book one on the school’s website.',
            due: 'Before applying',
          },
          {
            action: 'Apply online and pay the $250 application fee',
            detail: 'Non-refundable; covers on-campus testing.',
            due: 'Feb 3, 2027',
          },
          {
            action: 'Send official academic records',
            detail: 'Include the first quarter of 2026–27 and a birth certificate. Decisions begin Mar 16 for files complete by this date.',
            due: 'Mar 2, 2027',
          },
          {
            action: 'Enter your pastor’s and teacher’s email addresses',
            detail: 'The application system sends each recommendation request and collects the reply.',
            due: 'With the application',
          },
          {
            action: 'Complete the on-campus assessment',
            detail: 'Scheduled by the Admissions Office, at no extra charge.',
            due: 'When scheduled',
          },
          {
            action: 'Attend the interview with both parents',
            detail: 'A chance for parents to share their personal story of their faith in Jesus.',
            due: 'When scheduled',
          },
          {
            action: 'Request a shadow visit, if you want one',
            detail: 'Optional for grades 1–5.',
            due: 'Optional',
          },
          {
            action: 'Watch for the decision email',
            detail: 'For files complete by Mar 2, 2027.',
            due: 'From Mar 16, 2027',
          },
          {
            action: 'Enroll and pay the $500 fee',
            detail: 'Non-refundable, on the 2026–27 fee schedule; fees are updated each February.',
            due: 'At enrollment',
          },
        ],
      },
      {
        // KEY `g612`, shared with Providence Day. Grades 6–8 and 9–12 follow
        // one process, so they are one band.
        key: 'g612',
        label: 'Grades 6–12',
        sublabel: 'Required campus day + student interview',
        title: 'Grades 6–12',
        deadlines: [
          { value: 'Feb 3, 2027', label: 'application deadline' },
          { value: 'Feb 5, 2027', label: 'financial aid application deadline' },
          { value: 'Mar 16, 2027', label: 'decisions begin — for files complete by Mar 2, 2027' },
        ],
        steps: [
          {
            title: 'Tour the school',
            tag: 'before applying',
            tagKind: 'outline',
            detail:
              'Tours for grades K–12 are offered on campus **throughout the week**, and you book one through the school’s website. This cycle’s two open houses were held on **Oct 16, 2026 at 9:30 a.m.** and **Nov 17, 2026 at 6:30 p.m.**, in the Student Center Auditorium.',
          },
          {
            title: 'Apply online and pay the $250 fee',
            tag: 'by Feb 3',
            tagKind: 'accent',
            detail:
              'Every application is submitted online with a **non-refundable $250 application fee**, which includes on-campus admissions testing. The deadline for grades 1–12 is **February 3, 2027**. If you applied to Carmel before, contact the Admissions Office before you apply again. International students in grades 9–12 apply through the school’s separate **International Student Program**, which has its own procedures.',
          },
          {
            title: 'Send official academic records',
            tag: 'with the file',
            tagKind: 'outline',
            detail:
              'Official copies of your child’s records are required, **including the first quarter of the 2026–27 school year**. Send report cards, transcripts, standardized testing, any earlier academic or developmental testing, and a **birth certificate**.',
          },
          {
            title: 'Pastor and teacher recommendations',
            tag: 'sent for you',
            tagKind: 'outline',
            detail:
              'Recommendations from **your family’s pastor** and **your child’s teacher(s)** are required. You enter their email addresses in the application, and the system **sends the requests and collects the replies** for you. The school does not say how many teacher recommendations it needs.',
          },
          {
            title: 'The on-campus assessment',
            tag: 'scheduled by the office',
            tagKind: 'outline',
            detail:
              'Every applicant is **educationally assessed** on campus. The **Admissions Office schedules** the testing, and it costs **nothing extra**, since the application fee covers it. The school does not name the test it uses.',
          },
          {
            title: 'Parent interview and a student interview',
            tag: 'scheduled by the office',
            tagKind: 'accent',
            detail:
              'The school schedules **a formal interview with both parents**. In its words: "Carmel serves families who are Christ-followers. The primary purpose of this interview is for the parents to share their personal story of their faith in Jesus." Applicants for grades 6–12 also have **a brief interview with the principal**.',
          },
          {
            title: 'A required day on campus',
            tag: 'required',
            tagKind: 'accent',
            detail:
              'Applicants for grades 6–12 **spend a day on campus** to get "a taste of student life at Carmel Christian." The school says: "This visit is a requirement for 6th-12th grade students."',
          },
          {
            title: 'The decision, by email',
            tag: 'from Mar 16',
            tagKind: 'accent',
            detail:
              'Once every step is done, the **Admissions Committee** makes a final review and emails the family its decision. Decisions for grades 1–12 **begin March 16, 2027**, for applicants whose files are **complete by March 2, 2027**. No time of day is published.',
          },
          {
            title: 'Enroll and pay the enrollment fee',
            tag: 'at enrollment',
            tagKind: 'outline',
            detail:
              'On the school’s **2026–27 fee schedule**, grades 6–12 carry a **non-refundable $500 fee**, paid in full at enrollment. The schedule calls it a Re-enrollment Fee. The school updates its fees **each February** for the next school year, so check the 2027–28 amount then. No due date for enrolling after a decision is published.',
          },
        ],
        watchOuts: [],
        checklistCallout: {
          lead: 'Your deadline is Feb 3, 2027.',
          text: 'Decisions begin Mar 16, 2027, for files complete by Mar 2, 2027. The day on campus is required in this band, and your child also meets briefly with the principal. After the deadline, applications are still accepted on a continuing basis, as space allows.',
        },
        checklistRows: [
          {
            action: 'Tour the school',
            detail: 'Tours run throughout the week; book one on the school’s website.',
            due: 'Before applying',
          },
          {
            action: 'Apply online and pay the $250 application fee',
            detail: 'Non-refundable; covers on-campus testing. International students in grades 9–12 apply through a separate program.',
            due: 'Feb 3, 2027',
          },
          {
            action: 'Send official academic records',
            detail: 'Include the first quarter of 2026–27 and a birth certificate. Decisions begin Mar 16 for files complete by this date.',
            due: 'Mar 2, 2027',
          },
          {
            action: 'Enter your pastor’s and teacher’s email addresses',
            detail: 'The application system sends each recommendation request and collects the reply.',
            due: 'With the application',
          },
          {
            action: 'Complete the on-campus assessment',
            detail: 'Scheduled by the Admissions Office, at no extra charge.',
            due: 'When scheduled',
          },
          {
            action: 'Attend the interview with both parents',
            detail: 'A chance for parents to share their personal story of their faith in Jesus.',
            due: 'When scheduled',
          },
          {
            action: 'Student interview with the principal',
            detail: 'A brief interview, required for grades 6–12.',
            due: 'When scheduled',
          },
          {
            action: 'Spend the required day on campus',
            detail: 'A taste of student life; required for grades 6–12.',
            due: 'When scheduled',
          },
          {
            action: 'Watch for the decision email',
            detail: 'For files complete by Mar 2, 2027.',
            due: 'From Mar 16, 2027',
          },
          {
            action: 'Enroll and pay the $500 fee',
            detail: 'Non-refundable, on the 2026–27 fee schedule; fees are updated each February.',
            due: 'At enrollment',
          },
        ],
      },
    ],

    aid: {
      title: 'Running in parallel: the financial-aid clock',
      text: 'Tuition assistance is awarded each year to families who show **verified financial need**. Apply through **FACTS**, the school’s tuition management company. Aid applications are **due February 5, 2027**, two days after the grades 1–12 application deadline. The **Carmel Christian Financial Aid Committee** decides every award.',
      button: 'Financial Aid & Tuition',
    },

    comparison: {
      kicker: 'CROSS-BAND',
      title: 'Exactly what changes between bands',
      rows: [
        {
          label: 'Application deadline',
          cells: {
            k: 'Jan 6, 2027',
            g15: 'Feb 3, 2027',
            g612: 'Feb 3, 2027',
          },
        },
        {
          label: 'Early application',
          cells: {
            k: 'Dec 2, 2026 — $100 off the application fee',
            g15: 'None published',
            g612: 'None published',
          },
        },
        {
          label: 'Age cutoff',
          cells: {
            k: 'Five by July 31st of the school year',
            g15: '—',
            g612: '—',
          },
        },
        {
          label: 'Records',
          cells: {
            k: 'Official records and a birth certificate',
            g15: 'Official records, including the first quarter of 2026–27',
            g612: 'Official records, including the first quarter of 2026–27',
          },
        },
        {
          label: 'Campus visit',
          cells: {
            k: 'Kindergarten Experience — Saturday, Jan 9, 2027',
            g15: 'Shadow visit — optional, on request',
            g612: 'A day on campus — required',
          },
        },
        {
          label: 'Interviews',
          cells: {
            k: 'Both parents',
            g15: 'Both parents',
            g612: 'Both parents + a brief student interview with the principal',
          },
        },
        {
          label: 'Decisions begin',
          cells: {
            k: 'Feb 23, 2027 — files complete by Feb 2, 2027',
            g15: 'Mar 16, 2027 — files complete by Mar 2, 2027',
            g612: 'Mar 16, 2027 — files complete by Mar 2, 2027',
          },
        },
        {
          label: 'Constant in every band',
          cells: {
            all: 'A non-refundable $250 application fee that includes on-campus testing · pastor and teacher recommendations, requested by the application system · an on-campus assessment the school schedules and does not name · a formal interview with both parents about their faith in Jesus · a decision by email after the Admissions Committee’s final review · a non-refundable $500 fee at enrollment on the 2026–27 fee schedule · applications accepted on a continuing basis after the deadlines, as space allows',
          },
        },
      ],
    },

    contacts: {
      kicker: 'CONTACTS',
      title: 'The admissions office',
      address:
        '1145 Pineville-Matthews Road, Matthews, NC 28105 · admissions 704-849-9723, option 2 · admissions@carmelchristian.org',
      people: [
        {
          name: 'Admissions Office',
          detail: '704-849-9723, option 2 · admissions@carmelchristian.org',
        },
        { name: 'Debbie Blankenburg', detail: 'Director of Admissions' },
        { name: 'Keisha Akers', detail: 'Admissions Assistant' },
        { name: 'Dawn Hamilton', detail: 'Admissions Assistant' },
        { name: 'Holly Hawley', detail: 'Admissions Assistant' },
      ],
    },

    checklist: {
      portalNote:
        'Apply: the online application at carmelchristian.org · it sends your pastor and teacher recommendation requests for you',
      aidPanel: {
        kicker: 'In parallel — the financial aid clock',
        items: [
          'Apply for tuition assistance through FACTS, the school’s tuition management company.',
          'Aid applications are due February 5, 2027.',
          'Aid goes to families who show verified financial need, and the Carmel Christian Financial Aid Committee decides every award.',
        ],
      },
      contactPanel: {
        kicker: 'Questions — admissions office',
        lines: [
          'Admissions — 704-849-9723, option 2 · admissions@carmelchristian.org',
          '1145 Pineville-Matthews Road, Matthews, NC 28105',
          'Debbie Blankenburg, Director of Admissions',
        ],
      },
      disclaimer:
        'Dates are the 2027–28 entry cycle as published on carmelchristian.org, retrieved December 18, 2026, from the school’s admissions process page and its 2027–2028 Admissions Calendar. The $500 enrollment fee is from the 2026–27 fee schedule; the school updates its fees each February. Cycle dates shift year to year, so check the live site before acting. Compiled by Charlotte School Compare; not affiliated with Carmel Christian School.',
    },

    sources: [
      {
        label:
          'carmelchristian.org — Admissions Process: the online application and $250 fee with testing included, the Kindergarten age cutoff, academic records, pastor and teacher recommendations, the parent and student interviews, the campus visit for each band, the decision by email, the Feb 5, 2027 aid deadline and the office contact',
        url: 'https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=487079&type=d',
      },
      {
        label:
          'carmelchristian.org — 2027–2028 Admissions Calendar: the open houses, the Dec 2, 2026 early Kindergarten deadline and $100 discount, the Jan 6 and Feb 3, 2027 deadlines, the Jan 9 Kindergarten Experience, the aid deadline and the Feb 23 and Mar 16 decision dates',
        url: 'https://www.carmelchristian.org/2026-2027/2027-2028%20Admissions%20Calendar.pdf',
      },
      {
        label:
          'carmelchristian.org — Tuition & Financial Aid: FACTS, the Feb 5, 2027 aid deadline, the Financial Aid Committee, and fees updated each February',
        url: 'https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=503176&type=d',
      },
      {
        label:
          'carmelchristian.org — 2026–27 tuition and enrollment fees: the $500 non-refundable Enrollment and Re-enrollment Fee, paid in full at enrollment',
        url: 'https://www.carmelchristian.org/pdf/2026-2027%20Tuition%20and%20Enrollment%20Fees_web.pdf',
      },
      {
        label: 'carmelchristian.org — Start Here: the admissions home page and its FAQ',
        url: 'https://www.carmelchristian.org/admissions',
      },
      {
        label:
          'carmelchristian.org — International Student Program: a separate admissions program for grades 9–12',
        url: 'https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=487080&type=d',
      },
      {
        label:
          'carmelchristian.org — Faculty & Staff directory: the Director of Admissions and the three Admissions Assistants',
        url: 'https://www.carmelchristian.org/apps/staff/',
      },
    ],
  },
}
