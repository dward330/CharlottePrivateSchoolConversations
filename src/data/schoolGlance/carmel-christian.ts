// Carmel Christian School — School at a Glance.
//
// Every fact is from the school's own pages and its own documents, read
// 2026-12-22 and read a second time the same day in Claude in Chrome, one page
// at a time. The website pages are plain text. The 2026–27 High School Profile
// is an image-only PDF, read by eye. The 2025–26 Impact Report and the
// five-year strategic plan are page-image booklets on calameo.com that the
// school's own pages link, read by eye with every printed figure zoomed. The
// full record, every quote with its URL (M1–M16), the facts the school states
// two ways and the facts it does not state are in
// source-material/school-at-a-glance/carmel-christian/
//   Carmel Christian - School at a Glance - Official Site Research.md
//
// The site answers a fast scan with a captcha. Open its pages one at a time.
//
// The school is a ministry of Carmel Baptist Church and files no Form 990, so
// The School's Finances is built from the Impact Report's own budget page. The
// Carmel Educational Foundation (CEF) is a separate nonprofit that receives
// the gifts; its own Form 990 is in Financial Aid & Tuition and is not
// repeated here.
//
// Kept out on purpose: every student's and graduate's name (the Impact Report
// carries many); any debt figure (user, 2026-12-16); the CEF's $106,500
// allocation, which mixes financial aid with other uses; the CEF's Form 990;
// team and AP counts (Sports and College Support hold those); the 2021–22
// handbook's school colors and seal meaning (a prior-year document); and the
// first graduating class's year, which the school does not state.
//
// Restated from Faith & Spiritual Life, and they must match (registered in
// scripts/data_dependents.json): a ministry of Carmel Baptist Church; the
// School Board as a standing committee of twelve church members with four-year
// terms and an Elder Liaison; the CEF's 7-person committee; the Head of School
// and the Executive Director of Spiritual Life; and the mission quote.
//
// `colors` are the pair Carmel Christian's Faith & Spiritual Life section
// already uses, navy #13294b and gold #FACD01.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.carmelchristian.org'
const src = (label: string, path: string): Source => ({
  label: `carmelchristian.org — ${label}`,
  url: `${BASE}${path}`,
})
const page = (label: string, id: number, sub?: number): Source =>
  src(label, `/apps/pages/index.jsp?uREC_ID=${id}&type=d${sub ? `&pREC_ID=${sub}` : ''}`)

const FAQ = page('Start Here (Admissions FAQ)', 503153)
const BELIEVE = page('What We Believe', 503055)
const WELCOME = page('Welcome', 487071)
const MISSION = page('Mission & Vision', 487075)
const BOARD = page('School Board', 487076)
const STAFF = src('Faculty & Staff', '/apps/staff/')
const EMPLOYMENT = page('Employment', 487074)
const GUIDANCE = page('Guidance (links the profile)', 487135)
const PROFILE = src(
  '2026–27 High School Profile (PDF)',
  '/pdf/Carmel%20Christian%20School%20High%20School%20Profile%2026-27.pdf',
)
const GIVE = page('Give (the Carmel Educational Foundation)', 487077)
const LEGACY = page('The Legacy Fund', 487090, 1121831)
const CARMEL_FUND = page('The Carmel Fund', 487090, 1145138)
const IMPACT_PAGE = page('Impact Report (links the report)', 487094)
const IMPACT: Source = {
  label: 'Carmel Christian — 2025–26 Impact Report (Calaméo, linked from the Impact Report page)',
  url: 'https://www.calameo.com/read/0032036194a225924f3d5',
}
const PLAN: Source = {
  label: 'Carmel Christian — Five-Year Strategic Plan (Calaméo, linked from Mission & Vision)',
  url: 'https://www.calameo.com/read/0032036195410f68452cd',
}

export const carmelChristian: SchoolGlanceProgram = {
  colors: { brand: '#13294b', gold: '#FACD01' },
  stats: [
    { value: '1124', label: 'students enrolled', note: '2026–27, kindergarten through grade 12' },
    { value: '11:1', label: 'students per teacher', note: 'the school’s student-to-teacher ratio' },
    { value: '1993', label: 'year founded', note: 'the high school opened in 2010' },
    { value: '18', label: 'average class size', note: 'from the school’s 2026–27 profile' },
  ],

  numbers: { students: 1124, perTeacher: 11 },

  size: {
    headline:
      'Carmel Christian enrolled 1124 students for 2026–27, from kindergarten through grade 12. It has 11 students for each teacher, and the average class has 18.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '1124',
        text: 'Kindergarten through grade 12, for the 2026–27 school year.',
      },
      {
        icon: 'users',
        title: 'High School students',
        value: '328',
        text: 'Students in grades 9–12, from the school’s 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Elementary and Middle School students',
        status: 'notStated',
        text: 'The school does not publish enrollment for these grades.',
      },
      {
        icon: 'chart',
        title: 'Students per teacher',
        value: '11:1',
        text: 'The school’s student-to-teacher ratio. This is not the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size',
        value: '18',
        text: 'From the school’s 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'K–12',
        text: 'A Christian, college-prep school and a ministry of Carmel Baptist Church.',
      },
      {
        icon: 'heart',
        title: 'Families',
        value: '720',
        text: 'Families with children at the school in 2025–26.',
      },
      {
        icon: 'clock',
        title: 'Hours of school',
        value: '1,260+',
        text: 'School hours in the 2025–26 year.',
      },
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        status: 'notStated',
        text: 'The school does not publish how many students return each year.',
      },
      {
        icon: 'cap',
        title: 'Seniors who started in kindergarten',
        value: '25',
        text: 'Members of the Class of 2026 who attended from kindergarten through grade 12.',
      },
      {
        icon: 'globe',
        title: 'Graduating classes',
        value: '13',
        text: 'The number of classes that have graduated, through the Class of 2026.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        status: 'notStated',
        text: 'The campus is at 1145 Pineville-Matthews Road in Matthews. The school does not give its size.',
      },
    ],
    sources: [FAQ, PROFILE, GUIDANCE, IMPACT, IMPACT_PAGE, EMPLOYMENT, BELIEVE],
    verify: [
      'Enrollment is stated three ways: 1124 for 2026-2027 (Start Here FAQ), 1118 (2026–27 profile, dated Aug. 2026) and 1140 (Employment, no year). The FAQ is a live page and the only one that names the year. The gap is small, so the page does not mention it.',
      'The FAQ prints “1124” with no comma; copied as printed.',
      '720 families, 1,260+ school hours, the 25 seniors and the 13 classes are from the 2025–26 Impact Report (pp. 3, 16, 17), read by eye from page images.',
      'The report’s “1,131 Students Prayed for by Name” is not an enrollment figure and is not used.',
      'The first graduating class is not named by the school, so no year is printed.',
      '“A ministry of Carmel Baptist Church” is from What We Believe; Faith & Spiritual Life prints it too.',
    ],
  },

  faculty: {
    headline:
      'Carmel Christian counts 124 full- and part-time faculty. Every classroom from kindergarten through grade 5 has its own teaching assistant.',
    cells: [
      {
        icon: 'users',
        title: 'Faculty',
        value: '124',
        text: 'Full-time and part-time faculty in 2025–26, from the school’s Impact Report.',
      },
      {
        icon: 'users',
        title: 'Teaching assistants',
        value: 'K–5',
        text: 'Each classroom in these grades has its own teaching assistant.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees',
        status: 'notStated',
        text: 'The school does not say what share of its teachers hold one.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not give average tenure or years of experience.',
      },
    ],
    sources: [IMPACT, IMPACT_PAGE, EMPLOYMENT, STAFF],
    verify: [
      'The Academic Vision PDF says “Many of our teachers hold advanced degrees”. The staff directory lists each person’s degrees; no count was made from it (a count would be ours, not the school’s).',
    ],
  },

  governance: {
    headline:
      'Cognia and the Association of Christian Schools International accredit Carmel Christian. Dr. Jay Hancock is Head of School, and a School Board made up of Carmel Baptist Church members oversees it.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Cognia',
            text: 'A body that accredits schools across the country.',
          },
          {
            chip: { word: 'accredited' },
            title: 'Association of Christian Schools International',
            text: 'A Christian school association (ACSI) that also accredits schools.',
          },
          {
            chip: { word: 'member' },
            title: 'Associations',
            text: 'The North Carolina Association of Independent Schools (NCAIS), the North American Coalition for Christian Admissions Professionals (NACCAP) and Southern Baptist Association Christian Schools.',
          },
          {
            chip: { word: 'head' },
            title: 'Dr. Jay Hancock, Head of School',
            text: 'The School Board appoints the Head of School, who hires the staff and runs the school day to day.',
          },
          {
            chip: { word: 'leader' },
            title: 'Dr. Chris Fryar, Associate Head of School',
            text: 'A member of the school’s seven-person Executive Leadership Team.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division principals',
            text: 'Lori Deason leads the Elementary School, Wendy Grace the Middle School and Sheila Nelson the High School.',
          },
          {
            chip: { word: 'leader' },
            title: 'Executive directors',
            text: 'Gwen Bennett leads Advancement, and Lesley Volker leads Spiritual Life.',
          },
          {
            chip: { word: 'board' },
            title: 'School Board, 2026–27',
            href: BOARD.url,
            text: 'A standing committee of Carmel Baptist Church, made up of twelve church members who serve four-year terms. It approves the yearly budget. Daniel Sanders is chair, and Patrick McCrory is the Elder Liaison.',
          },
          {
            chip: { word: 'board' },
            title: 'Carmel Educational Foundation',
            href: GIVE.url,
            text: 'A nonprofit started in 1998 that receives gifts to the school. Carmel Baptist Church appoints its 7-person committee, which is separate from the School Board.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            href: MISSION.url,
            text: '“Carmel Christian School exists to provide an excellent education built on biblical truth which equips students to reflect Christ to the world.”',
          },
          {
            chip: { word: 'mission' },
            title: 'Core values',
            text: 'Centered on Christ, grounded in God’s Word, excelling in education, driven by discipleship and partnered with families.',
          },
          {
            chip: { word: 'plan' },
            title: 'Five-Year Strategic Plan, 2022–2027',
            href: PLAN.url,
            text: 'Five goals: student discipleship, strong academics, keeping good teachers and staff, a united and diverse community, and planning for money and buildings.',
          },
          {
            chip: { word: 'motto' },
            title: 'Scientia et Sapientia in Christo',
            text: 'The Latin motto on the school seal. It means knowledge and wisdom in Christ.',
          },
        ],
      },
    ],
    sources: [WELCOME, PROFILE, GUIDANCE, STAFF, BOARD, GIVE, MISSION, PLAN, IMPACT, IMPACT_PAGE],
    verify: [
      'The Welcome page lists Cognia and ACSI under ACCREDITATIONS and NCAIS under AFFILIATIONS. The profile puts AdvancEd/Cognia, ACSI, NCAIS, NACCAP and Southern Baptist Association Christian Schools under one “ACCREDITATIONS/AFFILIATIONS” heading, so NACCAP and the Southern Baptist association print as memberships.',
      'The board page says twelve members and lists thirteen names, one of them the Elder Liaison. Faith & Spiritual Life prints twelve too.',
      'The motto’s English is a plain translation. The school’s own gloss (“truth and knowledge in Christ”) is only in its 2021–22 handbook, a prior-year document.',
      'The Head of School’s start date is not published.',
    ],
  },

  finances: {
    headline:
      'Carmel Christian budgeted $18,200,382 for 2025–26, with 93.5% coming from tuition and fees. Gifts to its foundation came to $787,088.',
    cells: [
      {
        icon: 'doc',
        title: 'Yearly budget',
        value: '$18,200,382',
        text: 'Planned income and spending for 2025–26, from the school’s Impact Report.',
      },
      {
        icon: 'bars',
        title: 'Tuition’s share of income',
        value: '93.5%',
        text: 'Tuition and fees in the 2025–26 budget. Other income made up 6.5%.',
      },
      {
        icon: 'bars',
        title: 'Salaries and benefits',
        value: '74%',
        text: 'Their share of planned 2025–26 spending.',
      },
      {
        icon: 'bars',
        title: 'Operations',
        value: '14.5%',
        text: 'Share of the same budget. Student activities took 5%, academics and administration 4%, and advancement (fundraising and outreach) 2.5%.',
      },
      {
        icon: 'heart',
        title: 'Gifts, 2025–26',
        value: '$787,088',
        text: 'Received by the Carmel Educational Foundation from parents, grandparents, alumni, businesses and friends.',
      },
      {
        icon: 'heart',
        title: 'Carmel Fund campaign',
        href: CARMEL_FUND.url,
        value: '$395,315',
        text: 'The largest part of those gifts. More than 400 families gave in the two-week fall campaign. The fund pays for campus upgrades, classroom ideas and financial aid.',
      },
      {
        icon: 'heart',
        title: 'Set aside for classrooms',
        value: '$270,000',
        text: 'Foundation money for 2026–27: music room updates, a new computer lab, STEM, discipleship and teacher programs.',
      },
      {
        icon: 'heart',
        title: 'Set aside for campus',
        value: '$160,500',
        text: 'Foundation money for 2026–27: the auxiliary gym, sound systems, display cases, a utility vehicle and a study of athletic facilities.',
      },
      {
        icon: 'bank',
        title: 'Endowment',
        href: LEGACY.url,
        value: '$323,235',
        text: 'An endowment is money a school invests and draws on each year. This is the balance of the Legacy Fund, started in 2024, from the school’s 2025–26 Impact Report.',
      },
      {
        icon: 'bank',
        title: 'Legacy Fund goal',
        href: LEGACY.url,
        value: '$1.5 million',
        text: 'The first amount the school hopes to raise for the fund.',
      },
    ],
    sources: [IMPACT, IMPACT_PAGE, GIVE, CARMEL_FUND, LEGACY],
    verify: [
      'The Impact Report also has a “Regarding Debt” paragraph. It is left out on purpose (user, 2026-12-16: no debt on any Glance card). Do not add it back.',
      'Budget figures are budgeted, not actual (“Budgeted Income and Expenses 2025-2026”, pp. 20–21). Percentages keep the report’s decimal, as Charlotte Christian’s do.',
      'Endowment: the report calls the Legacy Fund an “unrestricted, quasi-endowment”, held by the Carmel Educational Foundation. The school files no Form 990; the foundation’s own filing is in Financial Aid & Tuition.',
      'The foundation also set aside $106,500 for financial aid, conferences and a teacher benevolence fund; left out because it mixes in aid.',
      '$395,315 is the campaign’s total in the report’s 2025–26 gifts table. The report does not say all of it came in the two weeks, so the text does not either.',
    ],
  },

  history: {
    headline:
      'Carmel Christian was founded in 1993 and opened its high school in fall 2010. Thirteen classes have graduated.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1993' },
            title: 'The school is founded',
            text: 'The year on the school’s seal.',
          },
          {
            chip: { year: '1998' },
            title: 'Carmel Educational Foundation',
            href: GIVE.url,
            text: 'The nonprofit that receives gifts to the school is set up.',
          },
          {
            chip: { year: '2000' },
            title: 'The Cougar',
            text: 'The school picks the Cougar as its mascot.',
          },
          {
            chip: { year: '2010' },
            title: 'The high school opens',
            text: 'It starts in the fall.',
          },
          {
            chip: { year: '2017' },
            title: 'Student Center and gym',
            text: 'A Student Center and an addition to the gym are built.',
          },
          {
            chip: { year: '2021' },
            title: 'Mission Forward',
            text: 'A one-year plan made during the pandemic.',
          },
          {
            chip: { year: '2022–2027' },
            title: 'Five-Year Strategic Plan',
            href: PLAN.url,
            text: 'Five goals guide the school through 2027.',
          },
          {
            chip: { year: '2024' },
            title: 'The Legacy Fund',
            href: LEGACY.url,
            text: 'To mark the school’s 30th anniversary, the Carmel Educational Foundation sets out in the spring to start an endowment.',
          },
          {
            chip: { year: '2025–26' },
            title: 'A graduate’s child enrolls',
            text: 'For the first time, the child of a graduate starts kindergarten.',
          },
          {
            chip: { year: '2026' },
            title: 'Thirteen graduating classes',
            text: 'The Class of 2026 is the thirteenth to graduate.',
          },
        ],
      },
    ],
    sources: [PROFILE, GUIDANCE, IMPACT, IMPACT_PAGE, GIVE, MISSION, PLAN, LEGACY],
    verify: [
      'No page read says who founded the school, so the 1993 entry does not say the church did. No past heads and no first graduating class are published either.',
      '2017 is from the Impact Report’s debt paragraph (“the 2017 construction of the Student Center and Gym addition”); its cost and debt figures are left out on purpose (user, 2026-12-16).',
      'The plan booklet was developed in 2023; the Mission & Vision page dates its goals 2022-2027.',
      'The 2025–26 kindergarten entry names no one; the report names the graduate and the child.',
    ],
  },
}
