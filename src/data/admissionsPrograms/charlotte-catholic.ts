// Charlotte Catholic High School — Admissions.
//
// Transcribed from the committed research file
// source-material/admissions/charlotte-catholic/Charlotte Catholic - Admissions -
// Grade-by-Grade Application Plans.md, which carries the provenance header, the
// verbatim quotes, the source URLs and the not-published register behind every
// fact below. Every page was read in Claude in Chrome on 2026-12-19 (plan
// `cchsadmissions`, from `/admissions-refresh charlotte catholic school` in
// build mode), and every printed value was re-read before it was typed.
// charlottecatholic.org and discovermacs.org answer scripted fetches with HTTP
// 403, so re-check them in a browser. The school is in Charlotte, NC, grades 9–12.
//
// MACS RUNS ADMISSIONS. The school's admissions page says "Admissions for
// Charlotte Catholic High School are handled by the Mecklenburg Area Catholic
// Schools (MACS) Office" and sends families to discovermacs.org. MACS is the
// Diocese of Charlotte's school system, so its pages are the school's own
// official source here, as the Financial Aid report already treats them. The
// MACS application portal, Clarity and ABC Educational Services are linked but
// are not used as evidence of any fact.
//
// CYCLE: 2027–28. The Apply Now page heads Step 2 "Priority Admissions Round
// Deadlines for the 2027-2028 School Year". The label matches
// ADMISSIONS_COMPARE_CYCLE.
//
// DATES ARE PRINTED AS THE PAGES STATE THEM. The inferred calendar dates below
// are recorded here only and are NEVER printed on the card:
//   - "last day in February 2027" is February 28, 2027 (2027 is not a leap
//     year). The card prints "End of Feb 2027" on tiles and "the last day in
//     February 2027" in prose.
//   - "Applications available on last Monday in October" was October 26, 2026
//     for this cycle. The card prints "Last Mon. in Oct." and "the last Monday
//     in October".
//   - "Notifications via email: March 15th" belongs to the 2027 priority round.
//     The card prints "Mar 15" / "March 15" with NO year beside it; where a year
//     is needed it says "the 2027 priority round", as the Compare sub does.
//   - Enrollment opens "3/16/27" (Tuition & Affordability, Important Dates):
//     printed "Mar 16, 2027".
//   - HS Placement Test "Feb 20 2027" (school calendar popup): printed
//     "Feb 20, 2027".
//
// TWO BANDS (user, 2026-12-19, "go with your recommendation"). MACS runs ONE
// process for grades 1–12: one deadline, one decision date, one checklist.
// Recommendations are required "for all 6th - 12th" and ABC testing applies to
// "PK4-8th" only, so nothing in the admission process changes between grade 9
// and grades 10–12. International applicants follow their own path: grades 9
// and 10 only, their own documents (English test, I-20, visa papers,
// translations) and tuition paid in full. That is the Hickory Grove precedent
// for a non-grade International band. One band and three bands (Grade 9 /
// 10–12 / International) were offered and not chosen. Band key `g912` is new
// with this guide and registered in PATH_OVERRIDES (scripts/i18n_fields.mjs);
// `intl` already was.
//
// THE HS PLACEMENT TEST IS COURSE PLACEMENT, NEVER AN ADMISSION REQUIREMENT
// (user, 2026-12-19). The school calendar lists "HS Placement Test" on February
// 20, 2027, all day, "Time TBA", "Link to school store TBA". The Curriculum &
// Course Selection page says "Course placement for 9th graders is based on the
// middle school grades, High School Placement test results and any other
// records from middle school". It ships as an outline step on the 9–12 band,
// stated as 9th-grade course placement. The page says neither who must sit it
// nor what it costs, so the card says neither. Compare's `adm-test-9` stays
// "None".
//
// NO INTERNATIONAL DATE IS PUBLISHED: no deadline, no decision date, no payment
// date. The International band never borrows a date from the 9–12 band, and the
// comparison table's deadline, decision and aid rows are per-band for that
// reason (the plan drafted them as `{ all }` rows, which would have spanned the
// International column too).
//
// VERIFY (dev note, 2026-12-19): the school's and MACS's pages disagree in four
// places. None of this is parent-facing.
//   - Aid processor. The school page says aid results are "processed by FACTS
//     on a monthly basis" (undated). MACS assesses need through Clarity, with
//     2027-28 dates, and names FACTS only as its payment processor. The card
//     follows MACS, as the Financial Aid report does ("Platform — Clarity, not
//     FACTS").
//     https://www.charlottecatholic.org/about-us/admissions
//     https://www.discovermacs.org/admissions/tuitionandaffordability
//   - Continuous Enrollment Fee. The web page reads "$150 per new student $150
//     per returning student $75 per PK student"; the 2026-27 PDF swaps the PK
//     and returning lines. Both say $150 per new student, the only figure the
//     card prints.
//   - The admissions title. The school page says "Admissions Coordinator" at
//     704-370-3273; MACS names Sissie Kilby, Director of Admissions, on the same
//     line. The card follows MACS.
//   - Jane Carano's email is printed with a `.com` domain
//     (jscarano@charlottecatholic.com), where the school's site and other staff
//     use `.org`. The card prints it as published.
//
// FEES ARE 2026–27. MACS posts the 2027–28 fees and tuition when enrollment
// opens on March 16, 2027 ("Tuition rates for the upcoming year are generally
// published on the date that enrollment opens"). Then the $150 enrollment fee,
// the $23,562 international tuition and Compare's `adm-deposit` move together.
// The FAQ's "Enrollment for the 2026-27 school year will open on March 23, 2026"
// is last cycle's and is not carried.
//
// NOT CARRIED (record only): the MACS open-house tile "Information Session
// October 15th 9:00 am" (no year, past); the New Family Resources 2026 dates
// (prior cycle); the homepage's "Class of 2028 Application" Google Form (for
// current students, not admissions); NC Opportunity Scholarship and ESA+
// content (no guide's aid strip carries state funding, and the Financial Aid
// card covers it).
//
// NOT PUBLISHED, each stated where a parent would look for it:
//   - an interview;
//   - a shadow day;
//   - an entrance test for grades 9–12;
//   - a testing fee;
//   - a future open-house or information-session date;
//   - any international deadline, decision date or payment date;
//   - whether need-based aid reaches international students;
//   - 2027–28 fees and tuition.
//
// THE BAPTISMAL CERTIFICATE is listed as MACS lists it, with no comment: the
// page states no exception for non-Catholic applicants, and the card adds none.
//
// THE STAT STRIP CARRIES NO BAND-COUNT TILE (user, 2026-08-31, PR #259; see the
// header of hickory-grove-christian.ts).
//
// WATCH-OUTS, per the plan's defaults (the user may trim them at review). Each
// states one published fact and none compares Charlotte Catholic with another
// school. The Options page's misspellings are not repeated: the watch-out
// paraphrases it.
//
// NOTE FOR EDITORS: `rules[].text` is rendered RAW — `<strong>{title}</strong>
// {text}` in AdmissionsProgram.tsx — so it is the one prose field on this card
// with NO markdown support. A `**bold**` span here ships as literal asterisks.
// `Emphasized` covers steps[].detail, watchOuts[].text and aid.text, but not
// this, and not deadlines[].value/label.
//
// CONTACTS: name, role, email and phone only, in the house phone form (hyphens,
// digits kept). No student is named, and no testimonial is used.

import type { AdmissionsProgram } from '../admissionsPrograms.ts'

const PRIORITY_TAG = 'End of Feb 2027'

const DECISION_TYPES =
  'An offer can be an **acceptance**, a **provisional acceptance** (for a student not yet current on vaccines) or a **conditional acceptance**, with the **Academic Achievement Program** for support. A qualified student may instead get a place in the **wait pool**, which does not carry over to the next year.'

export const charlotteCatholic: AdmissionsProgram = {
  guide: {
    headline:
      "Pick your child's entry point and the guide personalizes: the steps in order, the 2027–28 deadlines, and a printable checklist to take with you. Mecklenburg Area Catholic Schools (MACS) runs admissions for Charlotte Catholic. Applications for grades 9–12 are due by the last day in February 2027 for the priority round. International students apply for grades 9 and 10 only.",
    cycle: '2027–28 entry cycle',

    stats: [
      // No band-count tile, by decision (user, 2026-08-31) — not a data gap.
      { value: 'End of Feb 2027', label: 'priority deadline: application and checklist complete' },
      { value: 'Mar 15', label: 'priority-round decisions by email' },
      { value: '$120', label: 'application fee, per student' },
    ],

    rules: [
      {
        title: 'MACS runs admissions.',
        text: 'Mecklenburg Area Catholic Schools handles every application, and a file is complete only when every checklist item, recommendation and record is in.',
      },
      {
        title: 'A priority round, then rolling.',
        text: 'The priority round closes the last day in February 2027. After that, admission is rolling while seats remain.',
      },
    ],

    spineNote:
      'Grades 9–12 follow one process. Tour the school, then start the online application with the $120 fee. Your MACS portal then shows a checklist: records, forms, a parish voucher if you are Catholic, and two recommendations. All of it is due by the last day in February 2027. Decisions arrive by email on March 15, and enrollment opens March 16, 2027. For 9th graders, course placement also uses the HS Placement Test. International students follow their own path, for grades 9 and 10 only.',

    bands: [
      {
        // KEY `g912`, new with this guide; registered in PATH_OVERRIDES.
        key: 'g912',
        label: 'Grades 9–12',
        sublabel: 'MACS priority round',
        title: 'Grades 9–12 — Application Plan',
        deadlines: [
          { value: 'Last Mon. in Oct.', label: '2027–28 applications open' },
          { value: 'End of Feb 2027', label: 'priority deadline: application and checklist complete' },
          { value: 'Mar 15', label: 'priority-round decisions by email' },
          { value: 'Mar 16, 2027', label: 'enrollment opens for accepted students' },
        ],
        steps: [
          {
            title: 'Tour the school',
            tag: 'any time',
            tagKind: 'outline',
            detail:
              'The school recommends a **family tour** of Charlotte Catholic. To set one up, contact **Jane Carano** at **jscarano@charlottecatholic.com** or **704-543-1127**. MACS schools hold **open houses each fall**. No upcoming date is posted, so ask to join the MACS email list that announces them.',
          },
          {
            title: 'Start the online application',
            tag: 'Last Mon. in Oct.',
            tagKind: 'outline',
            detail:
              'Applications open on **the last Monday in October**. Apply online through MACS and pay the **$120 application fee** per student. Then log back in to your **MACS portal** to see the **checklist** of items to upload. The application moves forward only once every checklist item is done.',
          },
          {
            title: 'Upload the parish voucher',
            tag: PRIORITY_TAG,
            tagKind: 'accent',
            detail:
              'For **priority placement** and the **participating-Catholic tuition rate**, your pastor signs the **Parish Participation Voucher**, found on the checklist. Upload it **by the priority deadline**. If a sibling at a MACS school already has a voucher on file, you need no new one. A Catholic family moving to Charlotte may use the voucher or a **letter from its current pastor**.',
          },
          {
            title: 'Complete the checklist',
            tag: PRIORITY_TAG,
            tagKind: 'accent',
            detail:
              'Upload the **birth certificate**, **baptismal certificate**, **immunization record** and the **diocesan health form**, completed and signed by a physician. Add **current and prior year report cards** and **standardized test scores**. If you do not have those records, a **Student Record Release Request** lets your child’s current school upload them. Include an **IEP** if one applies.',
          },
          {
            title: 'Request two recommendations',
            tag: PRIORITY_TAG,
            tagKind: 'accent',
            detail:
              'A **principal recommendation**, completed by the principal, assistant principal or counselor. And a **teacher recommendation**, from one of your child’s current teachers. Both are sent through the link in your portal.',
          },
          {
            title: 'Meet the priority deadline',
            tag: PRIORITY_TAG,
            tagKind: 'accent',
            detail:
              'The application and checklist must be **complete by the last day in February 2027** to be in the **priority round**. After that, admission is **rolling**: applications are reviewed while seats remain. Call **704-370-3273** to ask about space.',
          },
          {
            title: 'HS Placement Test (9th grade)',
            tag: 'Feb 20, 2027',
            tagKind: 'outline',
            detail:
              'The school calendar lists the **HS Placement Test** on **February 20, 2027**, all day, with the time to be announced. It is for **course placement**: classes for 9th graders are based on **middle school grades**, these **test results** and other middle school records.',
          },
          {
            title: 'Decisions by email',
            tag: 'Mar 15',
            tagKind: 'accent',
            detail: `Priority-round decisions arrive **by email on March 15**. Applications in the rolling round get a decision by email as they are reviewed. ${DECISION_TYPES}`,
          },
          {
            title: 'Secure the seat',
            tag: 'Mar 16, 2027',
            tagKind: 'accent',
            detail:
              'Enrollment opens **March 16, 2027** for accepted students. Finish the enrollment steps **by the date you are given**, with a **non-refundable enrollment deposit**. For 2026–27, the Continuous Enrollment Fee was **$150 per new student**. A seat not secured in time may go to a student in the wait pool, or carry a late fee. **Tuition payments begin in June**, with several payment plans.',
          },
        ],
        watchOuts: [
          {
            kicker: 'The order of priority',
            text: 'In the priority round, places go first to **siblings of current MACS students**, then **children of MACS staff**. Next come **participating Catholics**: first of the school’s parish or a parish without a school, then of a parish with its own school who apply to another school. Participating Catholics from outside Mecklenburg County and nearby areas follow. **Non-participating Catholic and community families** come last.',
          },
          {
            kicker: 'Offers depend on this school year',
            text: 'Every offer depends on your child **finishing the current school year** successfully. MACS states that **offers may be rescinded**.',
          },
          {
            kicker: 'Options at Charlotte Catholic',
            text: 'Options is an **individualized, modified academic program**. A student new to MACS may be considered for it if the school finds it can **meet the student’s needs**. A **current assessment** (neuropsychological, psychological or educational, from the past 3 years) is required.',
          },
        ],
        checklistCallout: {
          lead: 'Complete everything by the last day in February 2027.',
          text: 'That is the priority deadline for the application, the checklist and both recommendations. Decisions come by email on Mar 15, and enrollment opens Mar 16, 2027. After the deadline, admission is rolling while seats remain.',
        },
        checklistRows: [
          {
            action: 'Book a family tour',
            detail: 'Jane Carano — jscarano@charlottecatholic.com · 704-543-1127.',
            due: 'Any time',
          },
          {
            action: 'Apply online and pay the $120 application fee',
            detail: 'Then log back in to your MACS portal to see your checklist.',
            due: 'Last Mon. in Oct.',
          },
          {
            action: 'Catholic families: upload the Parish Participation Voucher',
            detail: 'Signed by your pastor, for priority placement and the Catholic tuition rate.',
            due: 'End of Feb 2027',
          },
          {
            action: 'Upload the checklist documents',
            detail: 'Birth and baptismal certificates, immunizations, the diocesan health form, report cards and test scores (current and prior year), any IEP.',
            due: 'End of Feb 2027',
          },
          {
            action: 'Request the principal and teacher recommendations',
            detail: 'Sent through the link in your MACS portal.',
            due: 'End of Feb 2027',
          },
          {
            action: '9th grade: the HS Placement Test',
            detail: 'For course placement. All day; the time is to be announced.',
            due: 'Feb 20, 2027',
          },
          {
            action: 'Watch for the decision email',
            detail: 'Priority round. Rolling applications hear back as they are reviewed.',
            due: 'Mar 15',
          },
          {
            action: 'Enroll and pay the enrollment deposit',
            detail: 'Non-refundable. $150 per new student in 2026–27. Finish by the date you are given.',
            due: 'Mar 16, 2027',
          },
        ],
      },
      {
        // KEY `intl`, already registered in PATH_OVERRIDES (Hickory Grove).
        key: 'intl',
        label: 'International · Grades 9–10',
        sublabel: 'F-1 visa · English test',
        title: 'International Students — Grades 9–10',
        deadlines: [
          { value: 'Grades 9–10', label: 'the only grades open to international students' },
          { value: 'TOEFL iBT 87', label: 'minimum score · iTEP Slate and TOEFL Junior also accepted' },
          { value: 'Paid in full', label: 'international tuition · no due date published' },
        ],
        steps: [
          {
            title: 'Apply and send the documents',
            tag: 'with the application',
            tagKind: 'accent',
            detail:
              'Send the **application** with copies of the **baptismal and birth certificates**. Add the **health form** and **immunizations**. Send **test results** from the last two years, this year and last. Add **principal and teacher recommendations** and **transcripts**.',
          },
          {
            title: 'Send an English test score',
            tag: 'with the application',
            tagKind: 'accent',
            detail:
              'MACS accepts **iTEP Slate**, **TOEFL Junior** or **TOEFL iBT**. The minimum TOEFL iBT score is **87**. No minimum is stated for the other two.',
          },
          {
            title: 'Translate every document into English',
            tag: 'with the application',
            tagKind: 'accent',
            detail: 'Every required document must be **translated into English**.',
          },
          {
            title: 'Send the visa papers',
            tag: 'with the application',
            tagKind: 'accent',
            detail:
              'Send the **Info Sheet for the I-20** (the form a student needs to get an **F-1 student visa**) and a **Guardianship Appointment Letter**. Add copies of the **passport**, **student visa** and **I-94**, and **proof of health insurance**.',
          },
          {
            title: 'The decision',
            tag: 'no date published',
            tagKind: 'outline',
            detail:
              'International applicants are part of the **MACS admissions review**. No separate international deadline or decision date is published, so ask the admissions office.',
          },
          {
            title: 'Pay tuition in full',
            tag: 'Paid in full',
            tagKind: 'accent',
            detail:
              'International tuition is **paid in full**. For 2026–27 it was **$23,562**. MACS publishes the 2027–28 rates when enrollment opens. No due date for the payment is published.',
          },
        ],
        watchOuts: [
          {
            kicker: 'Grades 9 and 10 only',
            text: 'Charlotte Catholic accepts international applications for **9th and 10th grade only**.',
          },
        ],
        checklistCallout: {
          lead: 'Grades 9 and 10 only, with tuition paid in full.',
          text: 'International students send an English test score and visa papers. Every document must be in English. No international deadline, decision date or payment date is published. Ask the MACS admissions office.',
        },
        checklistRows: [
          {
            action: 'Send the application and documents',
            detail: 'Baptismal and birth certificates, health form and immunizations, two years of test results, recommendations and transcripts.',
            due: 'With the application',
          },
          {
            action: 'Send an English test score',
            detail: 'iTEP Slate, TOEFL Junior or TOEFL iBT (minimum 87).',
            due: 'With the application',
          },
          {
            action: 'Have every document translated into English',
            detail: 'Every required document.',
            due: 'With the application',
          },
          {
            action: 'Send the visa papers',
            detail: 'Info Sheet for the I-20, Guardianship Appointment Letter, passport, student visa, I-94 and proof of health insurance.',
            due: 'With the application',
          },
          {
            action: 'Watch for the decision',
            detail: 'No separate international decision date is published.',
            due: 'Not published',
          },
          {
            action: 'Pay tuition in full',
            detail: '$23,562 for 2026–27. No due date is published.',
            due: 'Not published',
          },
        ],
      },
    ],

    aid: {
      title: 'Running in parallel: the financial-aid clock',
      text: 'MACS offers need-based **Family Individualized Tuition (FIT)**, assessed through **Clarity**, which charges **$65** to submit. 2027–28 FIT applications **opened in November 2026**. A FIT application **complete by March 1, 2027** gets its result **by email on March 16, 2027**. New families are encouraged to apply for aid **at the same time as they apply for admission**. Admission decisions are made **without regard to aid** or financial need. Questions go to the **MACS Business Office**, 704-370-3265, macsbilling@rcdoc.org.',
      button: 'Financial Aid & Tuition',
    },

    comparison: {
      kicker: 'CROSS-BAND',
      title: 'Exactly what changes between bands',
      rows: [
        {
          label: 'Application deadline',
          cells: {
            g912: 'End of Feb 2027 for the priority round · rolling after, while seats remain',
            intl: 'No separate international deadline is published',
          },
        },
        {
          label: 'Decision',
          cells: {
            g912: 'By email on Mar 15 for the priority round · rolling applications as reviewed',
            intl: 'No separate international decision date is published',
          },
        },
        { label: 'Entry grades', cells: { g912: 'Grades 9–12', intl: 'Grades 9–10 only' } },
        {
          label: 'English test',
          cells: { g912: 'None', intl: 'TOEFL iBT (minimum 87), iTEP Slate or TOEFL Junior' },
        },
        {
          label: 'Records',
          cells: {
            g912: 'Report cards and standardized test scores, current and prior year',
            intl: 'Test results from the two most recent years and transcripts, translated into English',
          },
        },
        { label: 'Recommendations', cells: { all: 'A principal and a teacher' } },
        {
          label: 'Other documents',
          cells: {
            g912: 'Birth and baptismal certificates, immunizations, the diocesan health form · a parish voucher for Catholic priority',
            intl: 'Birth and baptismal certificates, health form and immunizations · I-20 info sheet, guardianship letter, passport, student visa, I-94 and health insurance',
          },
        },
        { label: 'Interview or shadow day', cells: { all: 'Not stated' } },
        { label: 'Application fee', cells: { all: '$120 per student' } },
        { label: 'Testing fee', cells: { all: 'Not stated · no entrance test for grades 9–12' } },
        {
          label: 'Enrollment deposit',
          cells: { all: '$150 per new student (2026–27 Continuous Enrollment Fee), non-refundable' },
        },
        {
          label: 'Paying tuition',
          cells: {
            g912: 'Payment plans, with payments from June',
            intl: 'Paid in full · $23,562 for 2026–27',
          },
        },
        {
          label: 'Financial aid',
          cells: {
            g912: 'Need-based FIT through Clarity ($65) · complete by March 1, 2027 for a result on March 16, 2027',
            intl: 'Not stated for international students',
          },
        },
      ],
    },

    contacts: {
      kicker: 'CONTACTS',
      title: 'The admissions office',
      address:
        'Charlotte Catholic High School, 7702 Pineville Matthews Rd, Charlotte, NC 28226 · 704-543-1127. Admissions are handled by the MACS office, 1123 S. Church Street, Charlotte, NC 28203.',
      people: [
        {
          name: 'Sissie Kilby',
          detail: 'Director of Admissions (MACS) · slkilby@rcdoc.org · 704-370-3273',
        },
        {
          name: 'Martha Platarote',
          detail: 'Administrative Assistant & Latino Liaison (MACS) · mhplatarote@rcdoc.org · 704-370-3265',
        },
        {
          name: 'Jane Carano',
          detail: 'Campus tours, Charlotte Catholic · jscarano@charlottecatholic.com · 704-543-1127',
        },
        {
          name: 'MACS Business Office',
          detail: 'Tuition, payment plans and financial aid · macsbilling@rcdoc.org · 704-370-3265',
        },
      ],
    },

    checklist: {
      portalNote:
        'Apply: the online application at discovermacs.org · your checklist, parish voucher and recommendation requests then appear in your MACS portal',
      aidPanel: {
        kicker: 'In parallel — the financial aid clock',
        items: [
          'Need-based Family Individualized Tuition (FIT) is assessed through Clarity, which charges $65 to submit.',
          'Complete the FIT application by March 1, 2027 to get your result by email on March 16, 2027.',
          'Apply for aid at the same time as you apply for admission. Admission decisions are made without regard to aid.',
          'MACS Business Office — 704-370-3265 · macsbilling@rcdoc.org',
        ],
      },
      contactPanel: {
        kicker: 'Questions — admissions office',
        lines: [
          'Sissie Kilby, Director of Admissions (MACS) — 704-370-3273 · slkilby@rcdoc.org',
          'Martha Platarote, Administrative Assistant & Latino Liaison (MACS) — 704-370-3265 · mhplatarote@rcdoc.org',
          'Campus tours: Jane Carano — 704-543-1127 · jscarano@charlottecatholic.com',
          'MACS office, 1123 S. Church Street, Charlotte, NC 28203',
        ],
      },
      disclaimer:
        'This is the 2027–28 entry cycle as published by Mecklenburg Area Catholic Schools (MACS), which runs admissions for Charlotte Catholic. It was retrieved December 19, 2026, from the MACS admissions, Apply Now, tuition and support-program pages. It also draws on charlottecatholic.org’s admissions, calendar and course-selection pages. Fees are the 2026–27 figures; 2027–28 fees are published when enrollment opens. Check the live sites before acting. Compiled by Charlotte School Compare; not affiliated with Charlotte Catholic High School or MACS.',
    },

    sources: [
      {
        label:
          'charlottecatholic.org — Admissions: admissions handled by the MACS office, and family tours with Jane Carano',
        url: 'https://www.charlottecatholic.org/about-us/admissions',
      },
      {
        label: 'discovermacs.org — Admissions: the admissions team, Sissie Kilby and Martha Platarote',
        url: 'https://www.discovermacs.org/admissions',
      },
      {
        label:
          'discovermacs.org — Apply Now: the eight steps, the 2027-2028 priority deadlines and March 15 decisions, priority placement and the parish voucher, the checklist items, decision types, securing the seat, and international students',
        url: 'https://www.discovermacs.org/admissions/apply-now',
      },
      {
        label:
          'discovermacs.org — Tuition & Affordability: the $120 application fee, the $150 enrollment fee per new student, 2026–2027 tuition including international, FIT through Clarity ($65), and the 2027-28 important dates',
        url: 'https://www.discovermacs.org/admissions/tuitionandaffordability',
      },
      {
        label: 'discovermacs.org — 2026-27 Tuition & Fee Schedule (PDF): the non-refundable enrollment fee',
        url: 'https://resources.finalsite.net/images/v1775826351/discovermacsorg/heihrfkpcgs5pbyg7peb/2026-27Tuition.pdf',
      },
      {
        label: 'discovermacs.org — Fall Open House Dates: each MACS school’s fall event',
        url: 'https://www.discovermacs.org/admissions/fall-open-house-dates',
      },
      {
        label: 'discovermacs.org — Parish Voucher: the Parish Participation Voucher',
        url: 'https://www.discovermacs.org/admissions/parish-voucher',
      },
      {
        label: 'discovermacs.org — Educational Support Programs: admission to Options at Charlotte Catholic',
        url: 'https://www.discovermacs.org/admissions/educationalsupportprograms',
      },
      {
        label: 'discovermacs.org — Contact Us: the Director of Admissions line and the MACS office address',
        url: 'https://www.discovermacs.org/about-us/contact-us',
      },
      {
        label: 'charlottecatholic.org — Calendar: the HS Placement Test on February 20, 2027',
        url: 'https://www.charlottecatholic.org/calendar',
      },
      {
        label:
          'charlottecatholic.org — Curriculum & Course Selection: 9th-grade course placement from middle school grades and the placement test',
        url: 'https://www.charlottecatholic.org/departments/counseling/curriculum-course-selection',
      },
      {
        label: 'charlottecatholic.org — Contact Us: the school’s address and phone',
        url: 'https://www.charlottecatholic.org/about-us/contact-us',
      },
    ],
  },
}
