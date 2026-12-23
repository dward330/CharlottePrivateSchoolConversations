// Charlotte Preparatory School — School at a Glance. The area's first K–8 school.
//
// Every fact is from the school's own pages and documents, read 2026-12-23 in
// Claude in Chrome and re-checked the same day. charlotteprep.org reads with
// get_page_text; the Fast Facts counters and the strategic plan's collapsed
// report cards were read from textContent. The 2025-2026 Impact Report is an
// Issuu flipbook embedded on the school's own Impact Report page; its pages were
// read from their page images. Net assets and the endowment answer are from the
// school's own Form 990 (federal tax return) for the year ending June 30, 2026,
// read on ProPublica Nonprofit Explorer: the secondary source for financials the
// site does not publish (user, 2026-12-15). The full record, every quote with its
// URL (P1–P19), the facts the school states two ways and the facts it does not
// state are in
// source-material/school-at-a-glance/charlotte-prep/
//   Charlotte Preparatory School - School at a Glance - Official Site Research.md
//
// User decisions (2026-12-23):
//  1. Enrollment is the Fast Facts page's 440. The Admissions welcome page's
//     "Intentionally scaled at around 400 students" goes in a verify note only.
//  2. History shows only the 2025 opening of the new Lower School building. The
//     2023 loss of the old building is not printed anywhere in this area, and no
//     line says "rebuild" (the strategic plan's own wording is used instead: the
//     campaign helped "fund a portion of the new lower school").
//
// Kept out on purpose: every student's name (news-story titles, the Impact
// Report's quotes and photos); staff phones and emails; donor names;
// comparisons ("one of the most diverse independent schools in the Southeast",
// the plan's vision of being "Charlotte's leading educator of children", "some
// of the best-educated young people … anywhere"); "100% Parents would refer Prep
// to a friend" (a survey with no count or year); figures other areas hold
// (high-school placement, teams and titles, arts performances, tuition
// assistance); the February 2026 gala's gross; the 990's total liabilities and
// the school's bond financing (user, 2026-12-16, no-debt rule).
//
// No other area restates these figures (checked 2026-12-23), so this school adds
// nothing to scripts/data_dependents.json. Admissions names Seher Khanna with the
// same title.
//
// `colors` are the school's own navy #1d2e5e and light blue #42a7c6, from
// source-material/branding/charlotte-prep/ and the comment in src/data/brands.ts
// (the badge uses a graded #2b458c; this section uses the raw navy, as Charlotte
// Latin's does).

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://charlotteprep.org'
const src = (label: string, path: string): Source => ({
  label: `charlotteprep.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const FAST_FACTS = src('Fast Facts', '/about/fast-facts')
const MISSION = src('Mission & Vision (history and the four pillars)', '/about/mission-vision')
const HEAD = src('Head of School Welcome', '/about/welcome-from-head-of-school')
const BOARD = src('Board of Trustees', '/about/board-of-trustees')
const PLAN = src('Strategic Plan 2022-2027 (with its report cards)', '/about/strategic-plan-2022-2027')
const MASTER_PLAN = src('Campus Master Plan', '/about/strategic-plan-2022-2027/campus-master-plan')
const DEIB = src('Diversity, Equity, Inclusion, & Belonging', '/about/diversity-equity-inclusion-belonging')
const ADMISSIONS = src('Admissions Welcome', '/admissions/welcome')
const EARLY = src('Montessori Early School', '/academics/montessori-early-school')
const LOWER = src('Lower School', '/academics/lower-school')
const MIDDLE = src('Middle School', '/academics/middle-school')
const SUPPORT = src('Support Charlotte Prep', '/support/support-charlotte-prep')
const PREP_FUND = src('The Prep Fund', '/support/the-prep-fund')
const IMPACT = src('2025-2026 Impact Report', '/support/impact-report/')
const NEW_BUILDING = src(
  'The New Lower School Building Takes Shape, April 9, 2025',
  '/community/news/stories/the-new-lower-school-building-takes-shape',
)
const TAX: Source = {
  label: 'Form 990 tax filing, year ending June 30, 2026 (ProPublica Nonprofit Explorer)',
  url: 'https://projects.propublica.org/nonprofits/organizations/452588411/202613289349301061/full',
}

export const charlottePrep: SchoolGlanceProgram = {
  colors: { brand: '#1d2e5e', gold: '#42a7c6' },
  stats: [
    { value: '440', label: 'students enrolled', note: 'PreK through grade 8' },
    { value: '8:1', label: 'students per teacher', note: 'from the school’s Fast Facts page' },
    { value: '614', label: 'alumni', note: 'graduates of the school' },
    { value: '1971', label: 'year its roots began', note: 'a Montessori school near Uptown Charlotte' },
  ],

  size: {
    headline:
      'Charlotte Prep enrolls 440 students, from PreK through grade 8, on one campus in Charlotte. It has 8 students per teacher, and its average class has 16.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '440',
        text: 'PreK through grade 8, from the school’s Fast Facts page.',
      },
      {
        icon: 'users',
        title: 'Students in each division',
        status: 'notStated',
        text: 'The school does not publish enrollment for each division.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'PreK–8',
        text: 'The Early School is a Montessori program for ages 2 to 5. The Lower School runs from kindergarten through grade 4, and the Middle School grades 5–8.',
      },
      {
        icon: 'chart',
        title: 'Students per teacher',
        value: '8:1',
        text: 'From the school’s Fast Facts page. It is not the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size',
        value: '16',
        text: 'From the school’s Fast Facts page.',
      },
      {
        icon: 'users',
        title: 'Students of color',
        value: '40%',
        text: 'Their share of the student body, from the Fast Facts page.',
      },
      {
        icon: 'globe',
        title: 'Countries represented',
        value: '77',
        text: 'Countries represented in the school community, from the Fast Facts page.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        status: 'notStated',
        text: 'One campus at 212 Boyce Road in Charlotte. The school does not give its size.',
      },
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        status: 'notStated',
        text: 'The school does not publish how many students return each year.',
      },
      {
        icon: 'users',
        title: 'Alumni',
        value: '614',
        text: 'Graduates of the school, from the Fast Facts page.',
      },
    ],
    sources: [FAST_FACTS, ADMISSIONS, DEIB, EARLY, LOWER, MIDDLE, MISSION],
    verify: [
      'Enrollment: Fast Facts says 440 (user, 2026-12-23). The Admissions welcome page says “Intentionally scaled at around 400 students”; the 2024 admissions packet (a lead) says 425.',
      'Countries: Fast Facts and the DEIB page give 77 (the DEIB page: flags in the gym). The 2024 packet (a lead) gives 43 “countries from which students or teachers hail”, a different basis.',
      'The mission page says “our Sardis Road campus opened in 1992”; the address on every page is 212 Boyce Road. Campus size is not stated anywhere.',
      'Re-enrollment and enrollment by division: not on Fast Facts, the Admissions pages, the division pages or the 2025-26 Impact Report.',
    ],
  },

  faculty: {
    headline:
      '60% of Charlotte Prep’s faculty hold advanced degrees. The school does not say how many teachers it has.',
    cells: [
      {
        icon: 'cap',
        title: 'Advanced degrees',
        value: '60%',
        text: 'The share of faculty with an advanced degree, from the Fast Facts page.',
      },
      {
        icon: 'users',
        title: 'Teachers',
        status: 'notStated',
        text: 'The school does not say how many teachers it has.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not give average tenure or years of experience.',
      },
    ],
    note: {
      strong: 'In the Early School.',
      text: 'Teachers are degree-educated and Montessori certified. The school follows the guidelines of the American Montessori Society.',
    },
    sources: [FAST_FACTS, EARLY],
    verify: [
      'The faculty and staff directory is a staff list, not a count the school publishes; no count was made from it. The Form 990’s employee count is evidence for finances only.',
    ],
  },

  governance: {
    headline:
      'Cognia and SAIS accredit Charlotte Prep. Todd Ballaban has been Head of School since 2025, and Jeff Mitchell is President of the Board of Trustees.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Cognia',
            text: 'An accrediting body for schools, listed on the Fast Facts page.',
          },
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Independent Schools (SAIS)',
            text: 'Listed on the Fast Facts page and the Early School page.',
          },
          {
            chip: { word: 'member' },
            title: 'Associations',
            text: 'NAIS, NCAIS and the American Montessori Society, as listed on the Fast Facts page.',
          },
          {
            chip: { word: 'head' },
            title: 'Todd Ballaban, Head of School',
            href: HEAD.url,
            text: 'Head of School since 2025. Before that, he led Charlotte Latin School’s middle school for eight years.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division heads',
            text: 'Sharon Vanella leads the Early School, Megan Wright the Lower School and Jessica Stargell the Middle School.',
          },
          {
            chip: { word: 'leader' },
            title: 'Leadership team',
            text: 'Seher Khanna, Director of Enrollment · Katie Keels, Director of Philanthropy · Danielle S. Ferguson, Director of Equity, Belonging, & Engagement.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees',
            href: BOARD.url,
            text: 'Jeff Mitchell is President, Jade Murray Vice President, Kristen Martin Treasurer and David Reisner Secretary.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“Charlotte Preparatory School fosters lifelong learning and provides an exemplary educational experience founded on academic excellence, positive character, and leadership development in a diverse, inclusive community.”',
          },
          {
            chip: { word: 'mission' },
            title: 'Four pillars',
            text: 'Respect, treating other people as they would like to be treated. Integrity, being honest, with high values and standards. Perseverance, trying until you reach your goal. Courage, building inner strength to face life’s challenges.',
          },
          {
            chip: { word: 'plan' },
            title: 'Writing Our Next Chapter',
            href: PLAN.url,
            text: 'The school’s strategic plan for 2022 to 2027. Its three goals are People, Program and Potential.',
          },
          {
            chip: { word: 'plan' },
            title: 'Campus master plan',
            href: MASTER_PLAN.url,
            text: 'A phased plan for the campus. Its first phase was the new Lower School building.',
          },
        ],
      },
    ],
    sources: [FAST_FACTS, EARLY, HEAD, IMPACT, LOWER, MIDDLE, ADMISSIONS, SUPPORT, DEIB, BOARD, MISSION, PLAN, MASTER_PLAN],
    verify: [
      'Cognia is the current name of SACS’s accrediting commission: Fast Facts lists “Cognia Accredited”; the Early School page says the preschool is accredited by SACS and SAIS.',
      'Head of School since 2025: the 2025-2026 Impact Report (page 3) celebrates “Todd’s first year as head of school”.',
      'The board page lists the officers and 11 more names, the Head of School among them; it states no count, so none is printed.',
      'Earlier heads of school are not on the site. Chris Marblo writes as Head of School in news posts from 2023 to 2025; his start year appears only in the 2024–25 annual report (a lead).',
      'Four pillars: the mission page’s definitions, with Perseverance shortened from “Having determination and endurance to try until you reach your goal”.',
      'The strategic plan’s vision (“Charlotte’s leading educator of children”) is a comparison and is left out.',
      'Seher Khanna’s title matches the Admissions card.',
    ],
  },

  finances: {
    headline:
      'Charlotte Prep reports no endowment on its federal tax filing. Its first capital campaign raised $2,074,014, and its Prep Fund raised $368,101 in 2025–26.',
    cells: [
      {
        icon: 'bank',
        title: 'Endowment',
        value: 'None',
        text: 'An endowment is money the school invests and draws on each year. The school reports none on its federal tax filing (Form 990) for the year ending June 30, 2026.',
      },
      {
        icon: 'bank',
        title: 'Net assets',
        value: '$20,335,820',
        text: 'What the school owns minus what it owes, on June 30, 2026, from the same filing.',
      },
      {
        icon: 'bars',
        title: 'Tuition’s share of revenue',
        value: '81%',
        text: 'Tuition and fees’ share of 2025–26 revenue, from the school’s Impact Report.',
      },
      {
        icon: 'bars',
        title: 'Salaries and benefits',
        value: '65%',
        text: 'Their share of 2025–26 spending, from the same report.',
      },
      {
        icon: 'heart',
        title: '#OnePrepStrong',
        href: IMPACT.url,
        value: '$2,074,014',
        text: 'Raised from 154 donors in the school’s first capital campaign, which helped pay for the new Lower School building.',
      },
      {
        icon: 'heart',
        title: 'The Prep Fund',
        href: PREP_FUND.url,
        value: '$368,101',
        text: 'Gifts in 2025–26 to the school’s yearly fund, which pays for what tuition does not cover.',
      },
      {
        icon: 'users',
        title: 'Parent participation',
        value: '63%',
        text: 'The share of parents who gave to the Prep Fund in 2025–26.',
      },
      {
        icon: 'users',
        title: 'Giving by trustees, faculty and staff',
        value: '100%',
        text: 'Every trustee, faculty member and staff member gave to the Prep Fund in 2025–26.',
      },
      {
        icon: 'heart',
        title: '2026–27 Prep Fund goal',
        value: '$350,000',
        text: 'With a goal of 100% parent participation.',
      },
    ],
    note: {
      strong: 'The rest of 2025–26.',
      text: 'Auxiliary programs brought in 9% of revenue, fundraising and donations 4%, and other income 6%. Administrative costs took 14% of spending, facilities 13% and operations 8%. The school calls these figures unaudited.',
    },
    sources: [TAX, IMPACT, PREP_FUND, SUPPORT, PLAN],
    verify: [
      'Form 990 for July 2025 – June 2026 (TY 2025), submitted 2026-11-24, ObjectId 202613289349301061, EIN 45-2588411; read on ProPublica 2026-12-23. Part IV line 10 answers No (no endowment); Schedule D Part V is blank. Net assets: Part I line 22 ($20,051,494 at the start).',
      'Total liabilities (Part I line 21) and the tax-exempt bond financing are left out on purpose: the user’s no-debt rule (2026-12-16).',
      'Revenue ($13,264,308), expenses ($12,979,982) and total assets ($36,787,294) are recorded in the research, not printed. The mix above is the school’s own unaudited 2025-26 figure.',
      '#OnePrepStrong has no page of its own; the Impact Report page holds it. The strategic plan’s 2024-25 report card: “We completed the first capital campaign in our school’s history”; neither of its goals is stated.',
      'Not printed: the Impact Report’s “15.9% of students receive tuition assistance” (Financial Aid & Tuition’s area) and the February 2026 gala’s gross.',
      'Financial Aid & Tuition prints FY2025 990 aid; its research holds FY2025 net assets ($20,051,494). Different years, both dated.',
    ],
  },

  history: {
    headline:
      'Charlotte Prep’s roots go back to a Montessori school founded in 1971. It took its name in 1998 and opened a new Lower School building in 2025.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1971' },
            title: 'A Montessori school opens',
            href: MISSION.url,
            text: 'Near Uptown Charlotte. It is where the school’s roots begin.',
          },
          {
            chip: { year: '1992' },
            title: 'The Sardis Road campus opens',
            text: 'In the school’s own words, “our Sardis Road campus opened in 1992.”',
          },
          {
            chip: { year: '1998' },
            title: 'Charlotte Preparatory School',
            text: 'A middle school program is added, and the school takes its present name.',
          },
          {
            chip: { year: '2022' },
            title: 'Writing Our Next Chapter',
            href: PLAN.url,
            text: 'In January, the school begins the planning that produced its 2022–2027 strategic plan.',
          },
          {
            chip: { year: '2023' },
            title: 'Campus master plan',
            href: MASTER_PLAN.url,
            text: 'Completed in December by Little Diversified Architectural Consulting, and shared with families in January 2024.',
          },
          {
            chip: { year: '2024–25' },
            title: '#OnePrepStrong',
            href: IMPACT.url,
            text: 'The school completes its first capital campaign, which helps pay for a new Lower School building.',
          },
          {
            chip: { year: '2025' },
            title: 'The new Lower School building opens',
            href: NEW_BUILDING.url,
            text: 'Teachers move in for the first day of the 2025–26 school year. The former dining hall is renovated into classrooms for the Early School’s extended day.',
          },
          {
            chip: { year: '2025' },
            title: 'Todd Ballaban becomes Head of School',
            text: '2025–26 is his first year.',
          },
        ],
      },
    ],
    sources: [MISSION, PLAN, MASTER_PLAN, IMPACT, NEW_BUILDING, HEAD],
    verify: [
      'User decision 2026-12-23: History shows only the 2025 opening. The 2023 loss of the old Lower School building (news posts of September and October 2023) and its cause (the 2024–25 annual report, a lead) are not printed anywhere in this area. Keep “rebuild” out of every line.',
      '1992: the mission page’s words, “our Sardis Road campus opened in 1992”. The address is 212 Boyce Road; the entry quotes the school rather than saying the campus is where the school is today.',
      '2025: the strategic plan’s 2024-2025 report card says teachers moved in “in time for the first day of the 2025-2026 school year”; the Impact Report says the ribbon was cut in August. Three cottages were removed then, too (not printed).',
      'Not printed: Joy Term (January 2025; Course Offerings covers it) and the 50th-anniversary heading on the mission page.',
    ],
  },
}
