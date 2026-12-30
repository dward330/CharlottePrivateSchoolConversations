// Gaston Day School — School at a Glance.
//
// Every fact is from the school's own pages and documents, read 2026-12-23 in
// Claude in Chrome and re-verified the same day. gastonday.org is a WordPress
// site; its Fast Facts page is images with no text or alt text, so each figure
// there was read from the image (uploads from 2016 and 2019). The strategic plan
// lives on the school's own subdomain, future.gastonday.org, whose Progress
// figures are animated counters (read from each counter's target value). The
// 2024–2025 Annual Report is a Yumpu flipbook the Support page links as the
// school's own; its pages were read by eye. The Academic Profile 2025-2026
// (November edition) and the Campus Map (September 2025) are PDFs on
// gastonday.org. The endowment and net assets are from the school's own Form 990
// (federal tax return), read on ProPublica Nonprofit Explorer: the secondary
// source for financials the site does not publish (user, 2026-12-15). The full
// record, every quote with its URL (G1–G20), the facts the school states two
// ways and the facts it does not state are in
// source-material/school-at-a-glance/gaston-day/
//   Gaston Day School - School at a Glance - Official Site Research.md
//
// User decision (2026-12-23, "Profile, dated"): enrollment, the ratio and the
// faculty count are the 2025–26 profile's 510, 8:1 and 68 full-time faculty,
// each dated, over the live pages' older "500 approximate" and 10:1 (Fast Facts
// images) and "approximately 500 students and 65 full and part-time faculty and
// staff" (Welcome page). This overrides the usual live-page-wins rule for these
// three figures. The ratio cell names the Fast Facts' 10:1 because a parent
// would notice the gap.
//
// Kept out on purpose: every student's and graduate's name (the annual report's
// alumni spotlight, its athletics page and photos); staff phones and emails;
// comparisons ("the area's leading independent … school", "SAT scores …
// consistently Gaston County's highest", "the top half of the nation's
// independent schools", "the finest independent day school in the Southeastern
// U.S."); the 990's total liabilities (user, 2026-12-16, no-debt rule); the
// 990's revenue, expenses, board size, employees and volunteers; the vision (its
// only wording has a typo); donor names; figures other areas hold (the AP pass
// rate, college rates, tuition and the 26% tuition assistance, teams and titles,
// arts awards, service hours); and the Progress page's "500 students impacted".
//
// Restated from other areas, and they must match (registered in
// scripts/data_dependents.json): the 510 enrollment, the Class of 2026's 35
// seniors, the Cognia (SACS CASI) accreditation and the NAIS, SAIS, NCAIS, NACAC
// and ACCIS memberships, and Peter Gangemi's role (College Support); the arts
// center that The Arts calls larger than the school's entire enrollment; and
// Sports' Facilities card, which names the campus map's venues and prints no
// acreage (plan addschoolglancegds removed Private School Review's 60 acres).
//
// `colors` are the navy and gold src/data/brands.ts sampled from the school's
// wordmark (gaston-day-logo-blue-gold-01.png): navy #00263f, gold #c8a058. The
// school's pages do not name its colors in words.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.gastonday.org'
const src = (label: string, path: string): Source => ({
  label: `gastonday.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})
const PLAN_BASE = 'https://future.gastonday.org'
const plan = (label: string, path: string): Source => ({
  label: `future.gastonday.org — ${label}`,
  url: `${PLAN_BASE}${path}`,
})

const HOME = src('Home', '/')
const FAST_FACTS = src('Fast Facts', '/fast-facts/')
const WELCOME = src('Welcome (history, mission and values)', '/welcome/')
const DIRECTORY = src('Faculty/Staff Directory', '/faculty-directory/')
const LOWER = src('Early / Lower School', '/early-lower-school/')
const MIDDLE = src('Middle School', '/middle-school/')
const UPPER = src('Upper School', '/upper-school/')
const SHANGDE = src('Gaston Day School Shanghai Shangde', '/shangde/')
const SUPPORT = src('Support (Gaston Day School Fund)', '/support/')
const CAMPAIGN = src('2025 Capital Campaign', '/capital-campaign/')
const COUNSELING = src('College Counseling (links the profile)', '/collegecounseling/')
const PLAN_HOME = plan('Lead the Way', '/')
const LETTERS = plan('Letters from Leadership', '/letters-from-leadership/')
const PLAN = plan('Strategic Plan', '/strategic-plan/')
const PROGRESS = plan('Evidence of Progress', '/progress/')
const PROFILE: Source = {
  label: 'gastonday.org — Academic Profile 2025-2026 (PDF, linked from College Counseling)',
  url: 'https://www.gastonday.org/wp-content/uploads/2025/11/25-26-GDS-Profile-1.pdf',
}
const MAP: Source = {
  label: 'gastonday.org — Campus Map, September 2025 (PDF)',
  url: 'https://www.gastonday.org/wp-content/uploads/2025/09/MAP-Flyers.pdf',
}
const ANNUAL_REPORT: Source = {
  label: 'Gaston Day School — 2024–2025 Annual Report (flipbook, linked from Support)',
  url: 'https://www.yumpu.com/en/document/view/70764348/gds-annual-report-2024-25',
}
const TAX: Source = {
  label: 'Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)',
  url: 'https://projects.propublica.org/nonprofits/organizations/566076613/202621279349302087/full',
}

export const gastonDay: SchoolGlanceProgram = {
  colors: { brand: '#00263f', gold: '#c8a058' },
  stats: [
    { value: '510', label: 'students enrolled', note: 'preschool through grade 12, in 2025–26' },
    { value: '8:1', label: 'students per faculty member', note: 'from the school’s 2025–26 profile' },
    { value: '1967', label: 'year founded', note: 'opened in Belmont, North Carolina' },
    { value: '15', label: 'average class size', note: 'students in a typical class' },
  ],

  // The cell leads with 8:1 per faculty member. The 10:1 in its text is per teacher,
  // which is what the other schools publish.
  numbers: { students: 510, perTeacher: 10 },

  size: {
    headline:
      'Gaston Day enrolls 510 students, from preschool through grade 12, on one campus in Gastonia. It has 8 students per faculty member, and its average class has 15.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '510',
        text: 'Preschool through grade 12, from the school’s 2025–26 profile.',
      },
      {
        icon: 'users',
        title: 'Students in each division',
        status: 'notStated',
        text: 'The school does not publish enrollment for each division.',
      },
      {
        icon: 'users',
        title: 'Seniors, Class of 2026',
        value: '35',
        text: 'From the 2025–26 profile.',
      },
      {
        icon: 'chart',
        title: 'Students per faculty member',
        value: '8:1',
        text: 'From the 2025–26 profile. The school’s Fast Facts page shows 10:1 students per teacher. Neither is the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size',
        value: '15',
        text: 'From the school’s Fast Facts page.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'Preschool–12',
        text: 'Ages 3 to 18. The Lower School runs through grade 4, the Middle School grades 5–8 and the Upper School grades 9–12.',
      },
      {
        icon: 'pin',
        title: 'Where families live',
        value: '5 counties',
        text: 'Gaston, Mecklenburg, Lincoln, Cleveland and York.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        status: 'notStated',
        text: 'One campus at 2001 Gaston Day School Rd. in Gastonia. The school does not give its size.',
      },
      {
        icon: 'pin',
        title: 'Rankin Hall',
        value: '25,000 square feet',
        text: 'The Upper School’s building since fall 2025, with 13 classrooms and a lecture hall.',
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
        status: 'notStated',
        text: 'The school does not publish how many graduates it has.',
      },
    ],
    note: {
      strong: 'On campus.',
      text: 'The school’s campus map names the William S. Henry Family Academic Building, Rankin Hall and the Kimbrell Learning Center. It also names the Pamela Kimbrell Warlick Visual & Performing Arts Center. The James Heyward Henry Student Activity Center holds the gym and the dining hall.',
    },
    sources: [
      PROFILE,
      COUNSELING,
      FAST_FACTS,
      WELCOME,
      LOWER,
      MIDDLE,
      UPPER,
      MAP,
      ANNUAL_REPORT,
      CAMPAIGN,
    ],
    verify: [
      'Enrollment, ratio and faculty are from the 2025–26 profile (user, 2026-12-23: “Profile, dated”). The Fast Facts page’s images (2016 and 2019 uploads) say “500 approximate” and 10:1; the Welcome page says “approximately 500 students”.',
      'Campus size: the school’s pages give none. Private School Review’s 60 acres is third-party and was removed from Sports in the same plan (user, 2026-12-23).',
      'Rankin Hall: the 2024–25 annual report (published 2025-09-19) says “This fall, Gaston Day School proudly opened Rankin Hall”; the capital campaign page gives the same 25,000 square feet and 13 classrooms.',
      'The Class of 2026’s 35 and the 510 are also printed by College Support; the Arts card says its 550-seat center is larger than the enrollment.',
    ],
  },

  faculty: {
    headline:
      'Gaston Day has 68 full-time faculty members. The school does not say how many hold advanced degrees.',
    cells: [
      {
        icon: 'users',
        title: 'Full-time faculty',
        value: '68',
        text: 'From the school’s 2025–26 profile.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees',
        status: 'notStated',
        text: 'The school does not give the share of teachers with an advanced degree.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not give average tenure or years of experience.',
      },
    ],
    note: {
      strong: 'Investing in teachers.',
      text: 'The school’s strategic plan commits to competitive pay and benefits, innovation grants and more professional development for its teachers.',
    },
    sources: [PROFILE, COUNSELING, PLAN],
    verify: [
      'The Welcome page says “65 full and part-time faculty and staff” with no year; the 2025–26 profile’s 68 full-time faculty is printed (user, 2026-12-23).',
      'The faculty directory is a staff list, not a count the school publishes; no count was made from it.',
    ],
  },

  governance: {
    headline:
      'Cognia accredits Gaston Day. Davidson R. Hobson is Head of School, and LeeAnn Harris chairs the Board of Trustees.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Cognia',
            text: 'An accrediting body for schools. The school’s profile names its commission for the Southern Association of Colleges and Schools (SACS CASI).',
          },
          {
            chip: { word: 'member' },
            title: 'Associations',
            text: 'NAIS, SAIS, NCAIS, NACAC and ACCIS, as listed in the 2025–26 profile.',
          },
          {
            chip: { word: 'member' },
            title: 'North Carolina Department of Education',
            text: 'The school says the department approves it.',
          },
          {
            chip: { word: 'head' },
            title: 'Davidson R. Hobson, Head of School',
            text: 'He is also the contact for the Middle School.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division leaders',
            text: 'Julie Dellibovi is Head of Lower School. Carolyn Senter is Head of Upper School and Director of International Programs. Jenny Uible is Middle School Coordinator and Dean of Students.',
          },
          {
            chip: { word: 'leader' },
            title: 'Leadership team',
            text: 'Vann Noblett, Director of Finance and Operations · Kevin Napp, Director of Admissions · David Ibsen, Director of Development · Lulu Brase, Director of Athletics · Peter Gangemi, Director of College Counseling · Ben Tipton, Director of Campus Operations · James Buie, Director of Security.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees',
            text: 'LeeAnn Harris chairs the board.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“To educate our students and prepare them for academic success and responsible, productive lives.”',
          },
          {
            chip: { word: 'mission' },
            title: 'Community values',
            text: 'Integrity; Excellence; Curiosity and Creativity; Service and Generosity; Responsibility and Self-Discipline; Confidence and Courage; and Respect for Self and Others.',
          },
          {
            chip: { word: 'mission' },
            title: 'Core beliefs',
            text: 'Student Centered, Teaching Excellence, Challenging and Relevant Curriculum, and a Safe and Nurturing Community.',
          },
          {
            chip: { word: 'plan' },
            title: 'Lead the Way',
            href: PLAN.url,
            text: 'The school’s strategic plan. Its four priorities are the school’s identity, the academic and student experience, an engaged community, and financial sustainability.',
          },
        ],
      },
    ],
    sources: [
      PROFILE,
      COUNSELING,
      WELCOME,
      DIRECTORY,
      LOWER,
      MIDDLE,
      UPPER,
      LETTERS,
      ANNUAL_REPORT,
      PLAN_HOME,
      PLAN,
    ],
    verify: [
      'The Welcome page says “accredited by the Southern Association of Colleges and Schools”; the profile names Cognia’s SACS CASI. The same accreditor under its current name.',
      'The Head of School’s start date is not published.',
      'The directory spells the Head of Lower School “Julieann Dellibovi”; her Lower School page, After School and Summer say “Julie”.',
      'The site publishes no trustee list. The Form 990 reports 12 voting board members; not printed (the 990 is evidence for finances only).',
      'The vision (“Gaston Day will be a Recognized as a Leading Independent School…”) is left out.',
      'College Support also prints the accreditor and memberships, and names Peter Gangemi.',
    ],
  },

  finances: {
    headline:
      'Gaston Day’s endowment was $9,873,819 on June 30, 2025, from its federal tax filing. Its school fund raised $265,224 in 2024–25.',
    cells: [
      {
        icon: 'bank',
        title: 'Endowment',
        value: '$9,873,819',
        text: 'An endowment is money the school invests and draws on each year. This was its balance on June 30, 2025, from its federal tax filing (Form 990).',
      },
      {
        icon: 'bank',
        title: 'Net assets',
        value: '$35,080,935',
        text: 'What the school owns minus what it owes, on June 30, 2025, from the same filing.',
      },
      {
        icon: 'heart',
        title: 'Gaston Day School Fund',
        href: SUPPORT.url,
        value: '$265,224',
        text: 'Gifts in 2024–25 to the school’s yearly fund, which pays for daily costs that tuition does not cover.',
      },
      {
        icon: 'heart',
        title: 'Unrestricted gifts',
        value: '$250,215',
        text: 'The part of that fund the school can spend where the need is greatest.',
      },
      {
        icon: 'users',
        title: 'Giving by faculty, staff and trustees',
        value: '100%',
        text: 'Every faculty and staff member and every trustee gave to the fund in 2024–25.',
      },
      {
        icon: 'bars',
        title: 'Raised for new academic spaces',
        href: PROGRESS.url,
        value: '10M',
        text: 'From the school’s strategic plan site.',
      },
    ],
    note: {
      strong: 'Together We Build Tomorrow.',
      text: 'The school’s 2025 capital campaign pays for the Upper School building, shared spaces such as the Quad and the Library, and the endowment.',
    },
    sources: [TAX, SUPPORT, ANNUAL_REPORT, PROGRESS, CAMPAIGN],
    verify: [
      'Form 990 for July 2024 – June 2025 (TY 2024), submitted 2026-05-07, ObjectId 202621279349302087, EIN 56-6076613; read on ProPublica 2026-12-23. Endowment: Schedule D, Part V, line 1g, column (a). Net assets: Part I, line 22 ($33,729,244 at the start).',
      'Total liabilities ($7,837,920, Part I line 21) are left out on purpose: the user’s no-debt rule (2026-12-16).',
      'Revenue ($12,247,016) and expenses ($11,878,676), Part I lines 12 and 18, are recorded in the research, not printed.',
      'The 2024–25 fund also lists Athletic Club ($7,083) and Theater Guild ($7,925) gifts; not printed. The fund was formerly called the Annual Fund (Support page).',
      '10M: the Progress page’s counter, “Raised for new academic spaces”, suffix M, no $ printed. The campaign’s goal and total are not published.',
      'Financial Aid & Tuition’s unrendered research text quotes Private School Review’s “Endowment: $8.5 million”; the 990’s $9,873,819 is the school’s own figure.',
    ],
  },

  history: {
    headline:
      'Gaston Day opened in Belmont in 1967 with 131 students. Rankin Hall, its first new building in nearly 20 years, opened in fall 2025.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1967' },
            title: 'Gaston Day opens',
            href: WELCOME.url,
            text: 'In Belmont, North Carolina, with 131 students in grades 1 through 9. J.B. “Bill” Davis is its headmaster.',
          },
          {
            chip: { year: '2019' },
            title: 'Gaston Day School Shanghai Shangde',
            href: SHANGDE.url,
            text: 'A joint program with Shanghai Shangde Experimental School in China begins in February. It teaches a US high school curriculum.',
          },
          {
            chip: { year: '2024–25' },
            title: 'A strategic plan begins',
            text: 'Parents, students, alumni and faculty share their views through surveys and focus groups.',
          },
          {
            chip: { year: '2025' },
            title: 'Together We Build Tomorrow',
            href: CAMPAIGN.url,
            text: 'The school’s capital campaign begins.',
          },
          {
            chip: { year: '2025' },
            title: 'Rankin Hall opens',
            text: 'In the fall, the Upper School moves into its new building, the first on campus in nearly 20 years. It is named for Dr. Richard Rankin, a former long-time Head of School.',
          },
          {
            chip: { year: '2025–26' },
            title: 'New Lower School classrooms',
            text: 'Three new classrooms open.',
          },
          {
            chip: { year: '2026–27' },
            title: 'Larger Middle School classrooms',
            text: 'Four classrooms are expanded.',
          },
        ],
      },
    ],
    sources: [WELCOME, SHANGDE, ANNUAL_REPORT, LETTERS, CAMPAIGN, PROGRESS, HOME],
    verify: [
      'When the school moved from Belmont to Gastonia, Dr. Rankin’s years and the other past heads are not published.',
      'The 2024–25 report’s Head of School letter (page 3): “we launched a strategic planning process … Hundreds of you—parents, students, alumni, and faculty—shared your thoughts through surveys and focus groups”; the plan site’s letters: “Over the past year our strategic planning process brought together voices…”.',
      'Campaign: the page is headed “2025 Capital Campaign”; the 2024–25 report says its official launch is “this fall” (2025).',
      'The Welcome page’s “enrollment continues to top 500 students” is undated and not used.',
    ],
  },
}
