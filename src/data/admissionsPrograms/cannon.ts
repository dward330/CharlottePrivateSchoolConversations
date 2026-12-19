// Cannon School — Admissions.
//
// Transcribed from the committed research file
// source-material/admissions/cannon/Cannon - Admissions - Grade-by-Grade
// Application Plans.md, which carries the provenance header, the verbatim
// quotes, the source URLs and the not-published register behind every fact
// below. Every page was read in Claude in Chrome on 2026-12-19 (plan
// `cannonadmissions`, from `/admissions-refresh cannon` in build mode).
// cannonschool.org answers scripted fetches with HTTP 403, so re-check it in a
// browser. The school is in Concord, NC, and runs Junior Kindergarten (JrK)
// through Grade 12.
//
// CYCLE: 2027–28. The Admission Calendar on the Request Information page prints
// the year: "Jan 9 2027 — Open House", "Jan 15 2027 — Enrollment applications
// due for first round decisions" and "Jan 15 2027 — Financial Aid Applications
// Due". The Financial Aid page says "Financial Aid Applications due January 15,
// 2027." The label matches ADMISSIONS_COMPARE_CYCLE.
//
// ONLY JAN 9 AND JAN 15 CARRY A PUBLISHED YEAR. The Timeline and Application
// Procedures pages print Feb 15 (supplemental materials), March 1 (decision
// letters), March 15 (enrollment contracts) and March 16 (rolling admission)
// with NO year. They sit on the same pages as the January 15 deadline the
// calendar dates 2027, so their year is inferred as 2027 — here only. The card
// prints them without a year, and never prints a year the page does not.
//
// TWO BANDS, JrK/K · 1–12 (user, 2026-12-19). Cannon publishes ONE calendar and
// ONE per-applicant checklist for every grade, with no grade-specific deadline,
// decision date, test or form. The only grade-specific rule is the JrK/K age
// cutoff (JrK 4 and K 5 "by the first day of school") and the bathroom
// requirement. So both bands carry the same four tiles, the same nine steps and
// the same checklist, and the JrK/K band adds the age rule. Cannon calls the
// grade before K "Junior Kindergarten (JrK)", hence the TITLE_OVERRIDES entry.
//
// EVALUATIONS ARE NEVER MAPPED TO GRADES. The Procedures page says the
// applicant's checklist "may include" a Readiness Evaluation and an Entrance
// Evaluation. No page says which grades take which, names the test, or says it
// is the school's own. Every band says the same thing. Do not assign the
// readiness evaluation to JrK/K.
//
// THE DEPOSITS ARE 2026–27 FIGURES, AND ARE LABELED THAT WAY. $2,000, or $650
// for a family applying for aid, sit under "Tuition and Expenses: 2026-2027".
// Cannon had not posted 2027–28 tuition on 2026-12-19. Never present them as
// 2027–28; when the school posts the new year, the guide and the `adm-deposit`
// Compare cell move together.
//
// AID: Clarity Tuition, due January 15, 2027. Cannon's pages state no
// aid-platform fee, so none is stated. Grant ranges by grade, the technology
// policies and the NC Opportunity Scholarship paragraph are Financial Aid facts
// (and the last is state-funding content), so they are left out of this card.
//
// VERIFY (dev note, 2026-12-19): the office phone has TWO published values.
//   - 704-721-7199: the Admission FAQ ("please contact the Admission Office at
//     704-721-7199"), twice, and the Admission Assistant's profile.
//     https://www.cannonschool.org/admission/admission-faqs
//   - 704-786-8171: the Visit page's "Call Admission Office" button
//     (tel:7047868171); the footer gives it as the school's main line.
//     https://www.cannonschool.org/admission/visit-cannon
// The card prints 704-721-7199 (user, 2026-12-19).
//
// THE STAT STRIP CARRIES NO BAND-COUNT TILE (user, 2026-08-31, PR #259; see the
// header of hickory-grove-christian.ts).
//
// WATCH-OUTS ARE `[]` IN BOTH BANDS, BY DECISION, following the endpoint the
// reviewed cards reached (Charlotte Christian, Charlotte Latin, Covenant Day,
// Hickory Grove, Carmel Christian). Every fact they could carry is in a step,
// a rule or the checklist callout: rolling admission from March 16, the
// confirm-space request after March 16, the complete-file rule, the age cutoff.
// Do not read them as unresearched.
//
// NOT PUBLISHED, each stated where a parent would look for it:
//   - the name of the readiness or entrance test, and which grades take which;
//   - a testing fee;
//   - how many teacher recommendations;
//   - whether the Visit Day is required, and for which grades;
//   - any grade-specific deadline, decision date or checklist;
//   - sibling, legacy or current-family priority;
//   - a fall open-house date (the Visit page says "biannual open houses"; only
//     January 9, 2027 is posted);
//   - 2027–28 tuition and deposit figures;
//   - a phone or email for one Associate Director, and a phone for the other.
//
// NOTE FOR EDITORS: `rules[].text` is rendered RAW — `<strong>{title}</strong>
// {text}` in AdmissionsProgram.tsx — so it is the one prose field on this card
// with NO markdown support. A `**bold**` span here ships as literal asterisks.
// `Emphasized` covers steps[].detail, watchOuts[].text and aid.text, but not
// this, and not deadlines[].value/label.
//
// CONTACTS: names and roles from the Admission hub's "Meet the Admission Team";
// email and phone from each profile on the Request Information page. Name,
// role, email and phone only; biographies were not recorded.

import type { AdmissionsProgram } from '../admissionsPrograms.ts'

const VISIT_DETAIL =
  'Book a **campus tour** through the school’s website. Or come to the **Open House on Saturday, January 9, 2027**, from 10:00 a.m. to 12:00 p.m. The school says the program runs **a full two hours**, which can be hard for small children. Children who apply are **invited to campus later** for their own visit, planned for their age. The school holds open houses twice a year, and only the January date is posted.'

const CHECKLIST_DETAIL =
  'After the Admission Office gets your application, a **custom checklist** for your child appears in the **Application Portal**. The school says it "may include" a **Student Questionnaire** and an evaluation. It may also list school records, teacher recommendations, a Visit Day, a Dean Meeting or a writing sample.'

const EVALUATION_DETAIL =
  'Your checklist may include a **Readiness Evaluation** or an **Entrance Evaluation**. Entrance testing results count in the decision. The school does not name the test, say which grades take which, or publish a testing fee.'

const RECORDS_DETAIL =
  'Your checklist may include **school records** and **teacher recommendations**. Both count in the decision. The school does not say how many recommendations it needs.'

const VISIT_DAY_DETAIL =
  'Your checklist may also include a **Visit Day**, a **Dean Meeting** and a **writing sample**. The school does not say whether the Visit Day is required, or for which grades. Separately, a **student interview** is one of the things the decision rests on, along with academic records, teacher recommendations, entrance testing results and writing samples.'

const MATERIALS_DETAIL =
  'Supplemental application materials are **due February 15**. Your child’s file goes to the **Admission Committee** only when the **whole application process is complete**.'

const DECISION_DETAIL =
  'The first round of admission decision letters is **mailed on March 1**. It covers the applications received by January 15.'

const CONTRACT_DETAIL =
  'New-student **enrollment contracts are due March 15**, submitted online. On the school’s **2026–27** tuition page, a **non-refundable tuition deposit of $2,000** is required upon acceptance to reserve a place, and it counts toward tuition. Families applying for financial aid pay a **$650** deposit instead. The 2027–28 figures are not posted yet.'

const DEADLINES = [
  { value: 'Jan 15, 2027', label: 'application deadline for first-round decisions' },
  { value: 'Feb 15', label: 'supplemental application materials due' },
  { value: 'Mar 1', label: 'first-round decision letters mailed' },
  { value: 'Mar 15', label: 'new-student enrollment contract due, online' },
]

export const cannon: AdmissionsProgram = {
  guide: {
    headline:
      "Pick your child's entry point and the guide personalizes: the steps in order, the 2027–28 deadlines, and a printable checklist to take with you. Cannon runs one calendar for every grade, with first-round applications due January 15, 2027. Junior Kindergarten and Kindergarten add an age requirement.",
    cycle: '2027–28 entry cycle',

    stats: [
      // No band-count tile, by decision (user, 2026-08-31) — not a data gap.
      { value: 'Jan 15, 2027', label: 'application deadline for first-round decisions, every grade' },
      { value: 'Mar 1', label: 'first-round decision letters mailed' },
      { value: '$95', label: 'application fee — non-refundable' },
    ],

    rules: [
      {
        title: 'One calendar for every grade.',
        text: 'Every date below is the 2027–28 cycle, and it is the same from Junior Kindergarten to Grade 12. Only the age requirement for Junior Kindergarten and Kindergarten differs.',
      },
      {
        title: 'After January 15, rolling admission.',
        text: 'Applications received after January 15 are processed on a rolling basis beginning March 16, space permitting. Before you apply after March 16, contact the Admission Office to confirm a space is open.',
      },
    ],

    spineNote:
      'Both bands follow the same steps. First: visit → apply online with the $95 fee by January 15 → your checklist appears in the Application Portal. Next: a readiness or entrance evaluation → school records and teacher recommendations → the Visit Day, Dean Meeting and writing sample your checklist may include, plus a student interview. Last: supplemental materials by February 15 → decision letters on March 1 → the enrollment contract by March 15. Only the Junior Kindergarten and Kindergarten age requirement differs.',

    bands: [
      {
        // KEY `jkk`, already registered in PATH_OVERRIDES (scripts/i18n_fields.mjs).
        key: 'jkk',
        label: 'JrK / Kindergarten',
        sublabel: 'Same calendar · age requirement',
        title: 'Junior Kindergarten and Kindergarten',
        deadlines: DEADLINES,
        steps: [
          { title: 'Visit the school', tag: 'before applying', tagKind: 'outline', detail: VISIT_DETAIL },
          {
            title: 'Apply online and pay the $95 fee',
            tag: 'by Jan 15',
            tagKind: 'accent',
            detail:
              'Submit the **online application** with the **$95 non-refundable application fee**. Apply by **January 15, 2027** to be part of **first-round decisions**. After that, the school reviews applications as they come in, **starting March 16**, if space allows. Junior Kindergarten students must be **4 years old by the first day of school**, and Kindergarten students **5 years old by the first day of school**. Children must be able to **use the bathroom independently** before enrolling.',
          },
          { title: 'Watch for your custom checklist', tag: 'after processing', tagKind: 'outline', detail: CHECKLIST_DETAIL },
          { title: 'A readiness or entrance evaluation', tag: 'if on your checklist', tagKind: 'outline', detail: EVALUATION_DETAIL },
          { title: 'School records and teacher recommendations', tag: 'if on your checklist', tagKind: 'outline', detail: RECORDS_DETAIL },
          { title: 'Visit Day, Dean Meeting and writing sample', tag: 'if on your checklist', tagKind: 'outline', detail: VISIT_DAY_DETAIL },
          { title: 'Finish your file', tag: 'by Feb 15', tagKind: 'accent', detail: MATERIALS_DETAIL },
          { title: 'First-round decision letters', tag: 'Mar 1', tagKind: 'accent', detail: DECISION_DETAIL },
          { title: 'Sign the enrollment contract and pay the deposit', tag: 'by Mar 15', tagKind: 'accent', detail: CONTRACT_DETAIL },
        ],
        watchOuts: [],
        checklistCallout: {
          lead: 'Your deadline is Jan 15, 2027.',
          text: 'Junior Kindergarten students must be 4, and Kindergarten students 5, by the first day of school. Supplemental materials are due Feb 15, decision letters are mailed Mar 1, and the enrollment contract is due Mar 15. After Jan 15, applications roll from Mar 16, space permitting.',
        },
        checklistRows: [
          { action: 'Visit the school', detail: 'A campus tour, or the Open House on Saturday, January 9, 2027, from 10:00 a.m. to 12:00 p.m.', due: 'Before applying' },
          { action: 'Check the age requirement', detail: 'JrK: 4 by the first day of school. K: 5 by the first day of school. Able to use the bathroom independently.', due: 'Before applying' },
          { action: 'Apply online and pay the $95 application fee', detail: 'Non-refundable. On time for first-round decisions.', due: 'Jan 15, 2027' },
          { action: 'Open your custom checklist', detail: 'It appears in the Application Portal once your application is processed.', due: 'After processing' },
          { action: 'Complete the Student Questionnaire', detail: 'If your checklist includes one.', due: 'If on your checklist' },
          { action: 'Complete the readiness or entrance evaluation', detail: 'If your checklist includes one. The school does not name the test.', due: 'If on your checklist' },
          { action: 'Send school records and teacher recommendations', detail: 'If your checklist includes them.', due: 'If on your checklist' },
          { action: 'Visit Day, Dean Meeting and writing sample', detail: 'Whichever your checklist includes. A student interview also counts in the decision.', due: 'If on your checklist' },
          { action: 'Send supplemental materials', detail: 'The file goes to the Admission Committee only when it is complete.', due: 'Feb 15' },
          { action: 'Watch for the decision letter', detail: 'First round, for applications received by January 15.', due: 'Mar 1' },
          { action: 'Submit the enrollment contract online and pay the deposit', detail: '$2,000, or $650 if you applied for aid (2026–27 figures).', due: 'Mar 15' },
        ],
      },
      {
        // KEY `g112`, new with this guide; registered in PATH_OVERRIDES.
        key: 'g112',
        label: 'Grades 1–12',
        sublabel: 'Same calendar · no age rule',
        title: 'Grades 1–12',
        deadlines: DEADLINES,
        steps: [
          { title: 'Visit the school', tag: 'before applying', tagKind: 'outline', detail: VISIT_DETAIL },
          {
            title: 'Apply online and pay the $95 fee',
            tag: 'by Jan 15',
            tagKind: 'accent',
            detail:
              'Submit the **online application** with the **$95 non-refundable application fee**. Apply by **January 15, 2027** to be part of **first-round decisions**. After that, the school reviews applications as they come in, **starting March 16**, if space allows.',
          },
          { title: 'Watch for your custom checklist', tag: 'after processing', tagKind: 'outline', detail: CHECKLIST_DETAIL },
          { title: 'A readiness or entrance evaluation', tag: 'if on your checklist', tagKind: 'outline', detail: EVALUATION_DETAIL },
          { title: 'School records and teacher recommendations', tag: 'if on your checklist', tagKind: 'outline', detail: RECORDS_DETAIL },
          { title: 'Visit Day, Dean Meeting and writing sample', tag: 'if on your checklist', tagKind: 'outline', detail: VISIT_DAY_DETAIL },
          { title: 'Finish your file', tag: 'by Feb 15', tagKind: 'accent', detail: MATERIALS_DETAIL },
          { title: 'First-round decision letters', tag: 'Mar 1', tagKind: 'accent', detail: DECISION_DETAIL },
          { title: 'Sign the enrollment contract and pay the deposit', tag: 'by Mar 15', tagKind: 'accent', detail: CONTRACT_DETAIL },
        ],
        watchOuts: [],
        checklistCallout: {
          lead: 'Your deadline is Jan 15, 2027.',
          text: 'Supplemental materials are due Feb 15, decision letters are mailed Mar 1, and the enrollment contract is due Mar 15. After Jan 15, applications roll from Mar 16, space permitting.',
        },
        checklistRows: [
          { action: 'Visit the school', detail: 'A campus tour, or the Open House on Saturday, January 9, 2027, from 10:00 a.m. to 12:00 p.m.', due: 'Before applying' },
          { action: 'Apply online and pay the $95 application fee', detail: 'Non-refundable. On time for first-round decisions.', due: 'Jan 15, 2027' },
          { action: 'Open your custom checklist', detail: 'It appears in the Application Portal once your application is processed.', due: 'After processing' },
          { action: 'Complete the Student Questionnaire', detail: 'If your checklist includes one.', due: 'If on your checklist' },
          { action: 'Complete the readiness or entrance evaluation', detail: 'If your checklist includes one. The school does not name the test.', due: 'If on your checklist' },
          { action: 'Send school records and teacher recommendations', detail: 'If your checklist includes them.', due: 'If on your checklist' },
          { action: 'Visit Day, Dean Meeting and writing sample', detail: 'Whichever your checklist includes. A student interview also counts in the decision.', due: 'If on your checklist' },
          { action: 'Send supplemental materials', detail: 'The file goes to the Admission Committee only when it is complete.', due: 'Feb 15' },
          { action: 'Watch for the decision letter', detail: 'First round, for applications received by January 15.', due: 'Mar 1' },
          { action: 'Submit the enrollment contract online and pay the deposit', detail: '$2,000, or $650 if you applied for aid (2026–27 figures).', due: 'Mar 15' },
        ],
      },
    ],

    aid: {
      title: 'Running in parallel: the financial-aid clock',
      text: 'Cannon processes every aid application through **Clarity Tuition**. Aid applications are **due January 15, 2027**, the same day as the first-round admission deadline. Applying on time puts a family in the **first round of aid offers, made in March**. Admission decisions are made **completely separately** from aid applications, and families **reapply each year**.',
      button: 'Financial Aid & Tuition',
    },

    comparison: {
      kicker: 'CROSS-BAND',
      title: 'Exactly what changes between bands',
      rows: [
        {
          label: 'Application deadline',
          cells: { all: 'Jan 15, 2027 for first-round decisions · rolling from Mar 16, space permitting' },
        },
        { label: 'Supplemental materials', cells: { all: 'Feb 15' } },
        { label: 'Decision letters', cells: { all: 'Mar 1, first round' } },
        { label: 'Enrollment contract', cells: { all: 'Mar 15, online' } },
        {
          label: 'Age requirement',
          cells: {
            jkk: 'JrK: 4 by the first day of school · K: 5 by the first day of school · able to use the bathroom independently',
            g112: 'None stated',
          },
        },
        {
          label: 'Evaluation',
          cells: { all: 'A readiness or entrance evaluation, if your checklist includes one · the test is not named' },
        },
        {
          label: 'Records and recommendations',
          cells: { all: 'School records and teacher recommendations · number of recommendations not stated' },
        },
        {
          label: 'Visit and interview',
          cells: { all: 'Visit Day, Dean Meeting and writing sample, if on your checklist · a student interview' },
        },
        {
          label: 'Fees',
          cells: {
            all: '$95 application fee, non-refundable · no testing fee published · $2,000 deposit, or $650 for aid applicants (2026–27)',
          },
        },
      ],
    },

    contacts: {
      kicker: 'CONTACTS',
      title: 'The admission office',
      address: '5801 Poplar Tent Road, Concord, NC 28027 · admission@cannonschool.org · 704-721-7199',
      people: [
        { name: 'Admission Office', detail: '704-721-7199 · admission@cannonschool.org' },
        {
          name: 'Bill Diskin',
          detail: 'Director of Enrollment Management · wdiskin@cannonschool.org · 704-721-7164',
        },
        { name: 'Molly Garvey', detail: 'Associate Director of Admission · mgarvey@cannonschool.org' },
        { name: 'Amanda Connell', detail: 'Associate Director of Admission' },
        { name: 'Shelly Edwards', detail: 'Admission Assistant · sedwards@cannonschool.org · 704-721-7199' },
      ],
    },

    checklist: {
      portalNote:
        'Apply: the online application at cannonschool.org · your custom checklist then appears in the Application Portal',
      aidPanel: {
        kicker: 'In parallel — the financial aid clock',
        items: [
          'Apply for financial aid through Clarity Tuition.',
          'Aid applications are due January 15, 2027, for the first round of aid offers in March.',
          'Admission decisions are made separately from aid, and families reapply each year.',
        ],
      },
      contactPanel: {
        kicker: 'Questions — admission office',
        lines: [
          'Admission — 704-721-7199 · admission@cannonschool.org',
          '5801 Poplar Tent Road, Concord, NC 28027',
          'Bill Diskin, Director of Enrollment Management',
        ],
      },
      disclaimer:
        'Dates are the 2027–28 entry cycle as published on cannonschool.org, retrieved December 19, 2026, from the school’s application procedures page, admission timeline and admission calendar. The $2,000 and $650 deposits are from the 2026–27 tuition page. Cycle dates shift year to year, so check the live site before acting. Compiled by Charlotte School Compare; not affiliated with Cannon School.',
    },

    sources: [
      {
        label:
          'cannonschool.org — Apply to Cannon: the January 15 first-round deadline, rolling admission from March 16, the $95 fee, the applicant checklist and the criteria for enrollment',
        url: 'https://www.cannonschool.org/admission/application-procedures',
      },
      {
        label:
          'cannonschool.org — Admission Timeline: supplemental materials Feb 15, decision letters Mar 1, enrollment contracts Mar 15 and rolling admission from Mar 16',
        url: 'https://www.cannonschool.org/timeline',
      },
      {
        label:
          'cannonschool.org — Request Information: the Admission Calendar (Open House Jan 9, 2027; applications and aid due Jan 15, 2027) and the admission team’s emails and phones',
        url: 'https://www.cannonschool.org/admission/request-information',
      },
      {
        label: 'cannonschool.org — Open House: Saturday, January 9, the two-hour program and the separate visit for applicant children',
        url: 'https://www.cannonschool.org/open-house',
      },
      {
        label: 'cannonschool.org — Visit Cannon: campus tours and open houses twice a year',
        url: 'https://www.cannonschool.org/admission/visit-cannon',
      },
      {
        label:
          'cannonschool.org — Admission FAQs: the Junior Kindergarten and Kindergarten age requirements and the admission office phone',
        url: 'https://www.cannonschool.org/admission/admission-faqs',
      },
      {
        label: 'cannonschool.org — Early Childhood (JrK/K): requirements for admission',
        url: 'https://www.cannonschool.org/academics/lower-school/early-childhood-jrkk',
      },
      {
        label: 'cannonschool.org — Tuition and Expenses, 2026–2027: the $2,000 deposit and the $650 deposit for aid applicants',
        url: 'https://www.cannonschool.org/admission/tuition-and-fees',
      },
      {
        label:
          'cannonschool.org — Financial Aid: Clarity Tuition, aid due January 15, 2027, and admission decided separately from aid',
        url: 'https://www.cannonschool.org/admission/financial-aid',
      },
      {
        label: 'cannonschool.org — Admission: the admission team’s names and roles',
        url: 'https://www.cannonschool.org/admission',
      },
    ],
  },
}
