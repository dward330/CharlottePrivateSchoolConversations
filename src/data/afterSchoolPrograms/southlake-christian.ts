// SouthLake Christian Academy — After School research area.
//
// Every figure is traceable to source-material/after-school/southlake-christian/
// "SouthLake Christian Academy - After School - Program Hours and Rates 2026.md"
// (pages A1–A8, read 2026-12-27 in Claude in Chrome; the site answers a scripted
// fetch with HTTP 403).
//
// THE PROGRAM: After School Care (ASC) for JK–6, to 6:00 p.m. Monday to Thursday
// and 5:30 p.m. on Friday, plus Student Enrichment Programs that meet 3:30–5:00.
// Grades 7–12 have no published care.
//
// WHERE THE RATES COME FROM. The program's own live page (After the Academics)
// prints the hours, the late fee and the registration steps, and NO rate: it
// prices care by "enrollment plan" (a Flexible Plan and a Semester Commitment
// Plan are named) on a form in the FACTS Family Portal. The only per-unit rates
// the school publishes are in its 2026–27 New Family Guide, p. 37: $10 an hour
// or $20 a day, with 10% off for siblings. The Cost Planner is built on those
// two rates and says so. The tuition page's "$0-$420" has no period and is
// printed as the school prints it, in words ("$0 to $420": a "$a–$b" range
// reverses in the right-to-left locales).
//
// ALL FOUR CARDS RENDER. `dayInside` has no rhythm strip (the school publishes no
// clock schedule for the afternoon) and no class catalog (the enrichment
// programs, with their days and fees, are listed only on the portal form); the
// catalog intro says what the school does publish.
//
// LIFTED HEADINGS ARE NOT SET (rhythmTitle, wordsTitle, catalogTitle,
// strengthsTitle, watchoutsTitle, checklistTitle): the shared chrome renders.

import type { AfterSchoolProgram } from '../afterSchool.ts'

const PAGE = 'https://www.southlakechristian.org/campus-life/after-the-academics'
const GUIDE = 'https://www.southlakechristian.org/admissions/new-family-guide'
const TUITION = 'https://www.southlakechristian.org/admissions/tuition-fees'
const FAQ = 'https://www.southlakechristian.org/admissions/frequently-asked-questions'
const FACTS = 'https://www.southlakechristian.org/about-us/fast-facts'
const HANDBOOK =
  'https://www.southlakechristian.org/fs/resource-manager/view/65868c0d-58cc-4c11-86c3-aa4a24da8950'

export const southlakeChristian: AfterSchoolProgram = {
  /* --------------------------------------------------------- 4a coverage -- */
  coverage: {
    headline:
      'After School Care covers junior kindergarten through 6th grade. It runs until 6:00 p.m. Monday to Thursday and 5:30 p.m. on Friday.',
    subhead:
      'Children join at their own dismissal: 2:30 for JK–2, 2:45 for grades 3–5 and 3:10 for grade 6.',
    hours: ['2:30', '3 pm', '3:30', '4 pm', '4:30', '5 pm', '5:30', '6 pm'],
    basisNote:
      'The rates shown are from the school’s 2026–27 New Family Guide. The program’s own page prices care by enrollment plan and prints no figure.',
    rows: [
      {
        division: 'JK–Grade 2',
        dismissal: 'dismissal 2:30',
        startFrac: 0,
        endFrac: 1,
        tiers: [],
        flatLabel: 'After School Care · $10 an hour or $20 a day',
      },
      {
        division: 'Grades 3–5',
        dismissal: 'dismissal 2:45',
        startFrac: 0.07,
        endFrac: 1,
        tiers: [],
        flatLabel: 'After School Care · $10 an hour or $20 a day',
      },
      {
        division: 'Grade 6',
        dismissal: 'dismissal 3:10',
        startFrac: 0.19,
        endFrac: 1,
        tiers: [],
        flatLabel: 'After School Care · $10 an hour or $20 a day',
      },
      {
        division: 'Grades 7–12',
        dismissal: 'dismissal 3:10',
        startFrac: 0.19,
        endFrac: 1,
        tiers: [],
        uncovered: true,
      },
    ],
    summer: {
      season: 'JUN–JUL',
      text: 'Summer is a separate program: half-day camps for eight weeks, with two extra hours of care, from 8 to 9 a.m. and from 4 to 5 p.m. See the Summer Programs area.',
    },
    facts: [
      {
        label: 'Fridays',
        text: 'Care ends at **5:30 p.m. on Friday**, half an hour earlier than the other four days.',
      },
      {
        label: 'Where',
        text: 'Children check in between 2:30 and 3:10 p.m., by grade, in the **lower level of Hampton Hall**. A color card outside the hall shows where to pick up: the Hampton Hall basement, the playground, the Wilcox gym or the athletic field.',
      },
      {
        label: 'Late pickup',
        text: '**$25 per student** for a pickup after the 6:00 p.m. close. From the **third** late pickup, the fee is **$50** each time.',
      },
      {
        label: 'Registration',
        text: 'Through the After School Care form in the **FACTS Family Portal**. Families pick an enrollment plan and the days they expect to use. Registration stays open all year, and enrollment continues until a family sends in the withdrawal form.',
      },
      {
        label: 'Changing days',
        text: 'Email the director **at least 5 days ahead**. Changes depend on space. Chosen days cannot be traded, and the school gives no refund or credit for a missed day, sick days included.',
      },
      {
        label: 'School breaks',
        text: 'Care runs on school days only. It is closed on teacher workdays and during fall, Christmas and Easter breaks. Child care for a teacher workday is offered through the school calendar when it is scheduled.',
      },
      {
        label: 'Not picked up at carline',
        text: 'A JK–6 student still waiting at **3:25 p.m.** is taken to After School Care. Students in grades 7–12 may wait in the pavilion.',
      },
      {
        label: 'Contact',
        text: '**Katy Manson**, Director of After-School & Enrichment Programs: (704) 200-5745, kmanson@southlakechristian.org.',
      },
      {
        label: 'No care for grades 7–12',
        text: 'The program covers **junior kindergarten through 6th grade only**. The school publishes no after-school care for grades 7–12.',
      },
    ],
    flags: [],
    sources: [
      {
        label:
          'southlakechristian.org — After the Academics (grades, hours, check-in, pickup places, late fee, registration, school breaks, director)',
        url: PAGE,
      },
      {
        label: 'southlakechristian.org — 2026–27 New Family Guide (hours, hourly and daily rates, sibling discount)',
        url: GUIDE,
      },
      { label: 'southlakechristian.org — Fast Facts (school hours by grade)', url: FACTS },
      {
        label: 'southlakechristian.org — Parent-Student Handbook 2026–2027 (PDF: dismissal table, the 3:25 p.m. rule)',
        url: HANDBOOK,
      },
    ],
  },

  /* ------------------------------------------------------------- 4b cost -- */
  cost: {
    headline: 'After School Care costs $10 an hour or $20 a day, with 10% off for siblings.',
    subhead:
      'Five afternoons at the daily rate come to $100 a week. The school publishes no weekly, monthly or yearly price.',
    basis: 'weekly',
    periods: 36,
    periodsLabel: '36 school weeks',
    columnsVerified: [true, true, true, true, true],
    rows: [
      {
        id: 'daily',
        label: 'Daily rate · JK–6',
        panelLabel: 'Daily rate · JK–6 · $20 a day',
        prices: [20, 40, 60, 80, 100],
      },
      {
        id: 'hour1',
        label: 'Hourly rate · one hour a day',
        panelLabel: 'Hourly rate · JK–6 · one hour a day at $10',
        prices: [10, 20, 30, 40, 50],
      },
    ],
    defaultRow: 'daily',
    defaultDays: 5,
    aside: {
      title: 'Which rate costs less depends on pickup time',
      text: 'At $10 an hour, two hours cost the same as the $20 daily rate. A child picked up within the first hour pays less by the hour. A child who stays longer than two hours pays less by the day. The school does not say how part of an hour is billed.',
    },
    fees: [
      { label: 'Daily rate', value: '$20/day' },
      { label: 'Hourly rate, per student', value: '$10/hour' },
      { label: 'Sibling discount, all after care programs', value: '10%' },
      { label: 'Late pickup after 6:00 p.m., per student', value: '$25' },
      { label: 'Late pickup, from the third time', value: '$50' },
      {
        label:
          'This page assumes a 36-week school year so schools can be compared. SouthLake does not publish that figure. Its tuition page lists the After School Program at $0 to $420 and does not say what period that covers. The program’s page names a Flexible Plan and a Semester Commitment Plan, and their prices are on the registration form in the Family Portal. Registration is not eligible for a refund.',
        note: true,
      },
    ],
    flags: [
      {
        kind: 'verify',
        text: 'Read 2026-12-27. $10 an hour and $20 a day are from the 2026–27 New Family Guide (published Aug 10, 2026), p. 37; the live After the Academics page prints no rate. The 36-week multiplier is our assumption. The tuition page’s $420 has no period.',
      },
      {
        kind: 'gap',
        text: 'The school does not publish the price of its Flexible Plan or its Semester Commitment Plan, a weekly or yearly total, or how part of an hour is billed.',
      },
    ],
    sources: [
      {
        label: 'southlakechristian.org — 2026–27 New Family Guide (hourly rate, daily rate, sibling discount)',
        url: GUIDE,
      },
      {
        label: 'southlakechristian.org — After the Academics (enrollment plans, late fee, sibling discount, refunds)',
        url: PAGE,
      },
      {
        label: 'southlakechristian.org — Tuition and Fees (the After School Program line in Estimated Non-Tuition Expenses)',
        url: TUITION,
      },
    ],
  },

  /* -------------------------------------------------------- 4c dayInside -- */
  dayInside: {
    headline: 'A snack, homework time on some days, then games, activities and free play until pickup.',
    subhead: 'The school describes the afternoon and publishes no clock schedule for it.',
    rhythm: [],
    words: ['snack', 'homework time', 'games and activities', 'free play', 'sports', 'home-like atmosphere'],
    wordsText:
      'Part-time and full-time staff supervise the children. Every child gets a snack, and there is a set time for homework on designated days, with materials and a quiet setting. The rest of the afternoon is games, sports, activities and free play. The school says its goal is a warm, home-like place for every child.',
    catalogIntro:
      'The school also runs **Student Enrichment Programs** after school, led by its own faculty and staff. Unless a program says otherwise, each meets from **3:30 to 5:00 p.m.** on its own day. The school’s examples include Jr. Eagle Flag Football, Bible Journaling, SouthLake Christian Sisterhood and Musical Theatre. Families sign up on a separate form in the FACTS Family Portal, during sign-up periods through the year. That form lists each program’s grades, days, instructor and fee. Program fees are not refunded once a family registers.',
    dayFilters: [],
    gradeFilters: [],
    classes: [],
    flags: [
      {
        kind: 'gap',
        text: 'The school names a few enrichment programs but posts no public list of them, with their days, grades or fees. That list is on the registration form in the Family Portal, so there is no catalog here.',
      },
      {
        kind: 'gap',
        text: 'The school does not publish a clock schedule for the afternoon, a staff-to-child ratio or how many children the program takes.',
      },
    ],
    sources: [
      {
        label:
          'southlakechristian.org — After the Academics (supervision, snack, homework, Student Enrichment Programs and their registration)',
        url: PAGE,
      },
      {
        label: 'southlakechristian.org — 2026–27 New Family Guide (the afternoon, enrichment examples)',
        url: GUIDE,
      },
    ],
  },

  /* ---------------------------------------------------------- 4d verdict -- */
  verdict: {
    headline: 'Care to 6:00 p.m. for JK through 6th grade, with simple hourly and daily rates.',
    subhead: 'Ask what each enrollment plan costs, and plan for the earlier Friday close.',
    strengths: [
      '**Care runs to 6:00 p.m.** Monday to Thursday, for junior kindergarten through 6th grade.',
      '**It starts at each grade’s own dismissal**, from 2:30 p.m. for JK–2, so there is no gap to cover.',
      '**The school gives two simple rates**: $10 an hour or $20 a day, with 10% off for siblings.',
      '**Registration stays open all year.** A family can join, or change its days, at any point.',
      '**Homework has a set time** on designated days, and every child gets a snack.',
      '**Enrichment programs run beside care**, led by the school’s own faculty and staff.',
    ],
    watchouts: [
      '**Friday pickup is by 5:30 p.m.**, half an hour earlier than the other days.',
      '**The plan prices are not public.** The program page names a Flexible Plan and a Semester Commitment Plan, with prices on the Family Portal form.',
      '**Late fees climb.** $25 per student after closing, then $50 each time from the third late pickup.',
      '**No refunds or credits for missed days**, sick days included, and chosen days cannot be traded.',
      '**No care on school breaks or teacher workdays**, unless the school schedules a child care day.',
      '**No care for grades 7–12.** The program ends at 6th grade.',
    ],
    checklist: [
      'What do the Flexible Plan and the Semester Commitment Plan each cost?',
      'Are $10 an hour and $20 a day still the rates, and how do you bill part of an hour?',
      'Your tuition page lists the After School Program at $0 to $420. Is that per month, per semester or per year?',
      'Does care end at 5:30 p.m. every Friday? Your admissions FAQ says 6:00 p.m. Monday through Friday.',
      'Does the late fee start at 5:30 p.m. on a Friday?',
      'How many children does one adult supervise, and how many children are usually there at 5:30?',
      'Which enrichment programs run this semester, on which days, and what does each cost?',
      'Can a child move between After School Care and an enrichment program on the same afternoon?',
      'On which teacher workdays will you offer child care, and what does it cost?',
    ],
    flags: [],
    sources: [
      { label: 'Verdict synthesized by the researcher from the sources cited on the cards above' },
      { label: 'southlakechristian.org — Admissions FAQ (extended care hours)', url: FAQ },
    ],
  },
}
