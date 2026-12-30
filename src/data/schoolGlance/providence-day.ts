// Providence Day School — School at a Glance.
//
// Every fact is from the school's own pages and one of its own current
// documents, read 2026-12-16 in Claude in Chrome (the site answers a scripted
// fetch with a Cloudflare challenge) and re-verified the same day: the 2026–27
// school profile PDF, linked from the live College Guidance page. The division
// Fast Facts figures sit in each tile's <h2 class="fsElementTitle"> and were
// read from the markup. Two figures, the endowment and the net assets, are from
// the school's own Form 990 (federal tax return), read on ProPublica Nonprofit
// Explorer (the net assets on 2026-12-26): the
// secondary source for financials the school's site does not publish (user,
// 2026-12-15). The full record, every quote with its URL (P1–P26), the facts
// the school states two ways and the facts it does not state are in
// source-material/school-at-a-glance/providence-day/
//   Providence Day - School at a Glance - Official Site Research.md
//
// Kept out on purpose: every student's and former student's name (two news
// posts carry some), trustees' children's class years, staff phones and
// emails, the school's comparisons with other schools ("one of just six
// schools nationwide to offer a Global Studies Diploma", "Cited for excellence
// by …"), the Lower School's Charger Code (no word chip fits it), and every
// figure another area already prints (AP courses and scores, merit
// scholarships, Global Studies Diplomas awarded, clubs, sports teams, bus
// routes, tuition and aid, and the Global Educator Certificate count). The 990's
// revenue, expenses and liabilities are left out too.
//
// Five figures are restated from other areas and must match them (registered
// in scripts/data_dependents.json): 68% of Upper School teachers with advanced
// degrees (College Support), 73 countries of origin and the Global Studies
// Diploma's first year, 2007 (Global Exposure), and the $55 million endowment
// goal and Charging Forward's more than $27.8 million (Financial Aid &
// Tuition).
//
// `colors` are the pair Providence Day's Learning Support section already
// uses: the school's own navy #002855 and red #a83338, which providenceday.org
// sets as :root --primary-color and --secondary-color. Read from the homepage's
// computed styles in Claude in Chrome on 2026-12-16: the navy paints its
// headings and banner backgrounds, the red its page titles ("HOME", "YOUR
// JOURNEY STARTS HERE") and its button tiles. src/data/brands.ts gives the
// badge #be123c, but the site paints neither that crimson nor a gold, and navy
// as the second accent would vanish in dark mode.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.providenceday.org'
const src = (label: string, path: string): Source => ({
  label: `providenceday.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const HOME = src('Homepage (Fast Facts)', '/')
const ADMISSIONS = src('Admissions (Fast Facts)', '/admissions')
const ABOUT = src('About PD: Mission and Values', '/about')
const LEADERSHIP = src('Leadership: Head of School', '/about/leadership')
const TEAM = src('School Leadership', '/about/leadership/school-leadership')
const BOARD = src('Board of Trustees', '/about/leadership/board-of-trustees')
const FRAMEWORK = src('Strategic Framework', '/about/leadership/strategic-framework')
const NEXT_HEAD = src(
  'School news: next Head of School',
  '/pd-communications/news-media/post/~board/news-media/post/providence-day-school-announces-next-head-of-school',
)
const LOWER = src('Lower School (Fast Facts)', '/academics/lower-school')
const MIDDLE = src('Middle School (Fast Facts)', '/academics/middle-school')
const UPPER = src('Upper School (Fast Facts)', '/academics/upper-school')
const BELONGING = src(
  'Equity, Inclusion and Belonging (Fast Facts)',
  '/community-impact/equity-inclusion-and-belonging',
)
const ALUMNI = src('Alumni', '/community-impact/alumni-association/welcome-alumni')
const ENDOWMENT = src('Endowment', '/community-impact/give-to-pd/endowment')
const CAPITAL = src('Capital Giving', '/community-impact/give-to-pd/capital-giving')
const DONORS = src('Donor Recognition', '/community-impact/give-to-pd/donor-recognition')
const FOUNDERS = src(
  'School news: PD’s founders',
  '/pd-communications/news-media/post/~board/news-media/post/inspired-by-pds-founders-students-imagine-schools-of-their-own',
)
const COMMENCEMENT = src(
  'School news: 50th Commencement',
  '/pd-communications/news-media/post/~board/news-media/post/pds-50th-commencement-celebrates-the-class-of-2024-and-head-of-upper-school',
)
const FELLOWS = src('Teaching Fellows', '/academics/teaching-fellows')
const EMPLOYMENT = src('Employment', '/about/employment')
const GIVE = src('Give to PD', '/community-impact/give-to-pd')
const ANNUAL_FUND = src('Annual Fund', '/community-impact/give-to-pd/annual-fund')
const GUIDANCE = src('College Guidance (links the profile)', '/the-pd-difference/college-guidance')
const PROFILE: Source = {
  label: '2026–27 school profile (PDF)',
  url: 'https://resources.finalsite.net/images/v1787160331/provday/uoyzvocbz4fm51bh8lqd/Collegeguidancecollegeprofile26-27updated.pdf',
}
const TAX: Source = {
  label: 'Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)',
  url: 'https://projects.propublica.org/nonprofits/organizations/560952382/202621269349301242/full',
}

export const providenceDay: SchoolGlanceProgram = {
  colors: { brand: '#002855', gold: '#a83338' },
  stats: [
    { value: '2,060', label: 'students enrolled', note: '2026–27, transitional kindergarten through grade 12' },
    { value: '8:1', label: 'students per teacher', note: 'the school’s student-to-teacher ratio' },
    { value: '98%', label: 're-enrollment', note: 'students who re-enroll each year' },
    { value: '4,000+', label: 'alumni', note: 'in the school’s global alumni network' },
  ],

  numbers: { students: 2060, perTeacher: 8 },

  size: {
    headline:
      'Providence Day enrolled 2,060 students for 2026–27, from transitional kindergarten through grade 12. It reports 8 students for every teacher, and Lower School classes average 16-22 students.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '2,060',
        text: 'Total enrollment for 2026–27, from the school’s profile.',
      },
      {
        icon: 'users',
        title: 'Lower School students',
        value: '800',
        text: 'Students in grades TK–5, from the Lower School page.',
      },
      {
        icon: 'users',
        title: 'Middle School students',
        value: '508',
        text: 'Students in grades 6–8, from the Middle School page.',
      },
      {
        icon: 'users',
        title: 'Upper School students',
        value: '753',
        text: 'Students in grades 9–12, from the Upper School page.',
      },
      {
        icon: 'chart',
        title: 'Students per teacher',
        value: '8:1',
        text: 'The school’s student-to-teacher ratio. It is not the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size, Lower School',
        value: '16-22',
        text: 'Average students per class in grades TK–5.',
      },
      {
        icon: 'monitor',
        title: 'Average class size, Middle and Upper School',
        status: 'notStated',
        text: 'The school gives no class size for grades 6–12.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'TK–12',
        text: 'An independent, nonsectarian day school from transitional kindergarten through grade 12.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        value: '45 acres',
        text: 'One campus in southeast Charlotte, at 5800 Sardis Road.',
      },
      {
        icon: 'users',
        title: 'Students of color',
        value: '38%',
        text: 'Share of students who identify as a person of color.',
      },
      {
        icon: 'globe',
        title: 'Countries of origin',
        value: '73',
        text: 'Countries of origin among the school’s families.',
      },
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        value: '98%',
        text: 'The school’s annual re-enrollment rate.',
      },
      {
        icon: 'globe',
        title: 'Alumni',
        value: '4,000+',
        text: 'The school counts more than 4,000 alumni. Every graduate and former student belongs to the Alumni Association.',
      },
    ],
    sources: [PROFILE, GUIDANCE, HOME, ADMISSIONS, LOWER, MIDDLE, UPPER, BELONGING, ALUMNI, EMPLOYMENT],
    verify: [
      'Enrollment: the 2026–27 profile says 2,060; the division Fast Facts (800, 508, 753) add to 2,061, one more. One student, so not parent-facing. The Employment page says “approximately 2,000”, Donor Recognition “more than 1,900” and the Teaching Fellows job page “approximately 1,829”.',
      'Upper School: the live Upper School page says 753; the 2026–27 profile says 754. The live page wins (2026-12-06 rule).',
      'Students of color: 38% on the belonging and Lower School pages; 39% in the 2026–27 profile. The live pages win.',
      'Countries: 73 on the homepage and admissions page (and in Global Exposure); 72 on the belonging page.',
      'Alumni: the alumni page says “more than 4,000”; the older Strategic Framework says “nearly 4,000”.',
      'The 45-acre campus is stated only in the 2026–27 profile; the Campus Map page lists buildings with no acreage.',
    ],
  },

  faculty: {
    headline:
      'The Lower School has 109 faculty and the Middle School 65. In the Upper School, 68% of teachers hold advanced degrees. The school does not publish an Upper School faculty count or how long teachers stay.',
    cells: [
      {
        icon: 'users',
        title: 'Lower School faculty',
        value: '109',
        text: 'Faculty in grades TK–5, from the Lower School page.',
      },
      {
        icon: 'users',
        title: 'Middle School faculty',
        value: '65',
        text: 'Faculty in grades 6–8, from the Middle School page.',
      },
      {
        icon: 'users',
        title: 'Upper School faculty',
        status: 'notStated',
        text: 'The school does not give a faculty count for grades 9–12.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees, Upper School',
        value: '68%',
        text: 'Share of Upper School teachers with advanced degrees, such as a master’s.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees, Lower and Middle School',
        status: 'notStated',
        text: 'The school publishes this figure for the Upper School only.',
      },
      {
        icon: 'cap',
        title: 'Master’s degrees',
        value: '101',
        text: 'Master’s degrees held across the faculty, from the school’s strategic framework.',
      },
      {
        icon: 'cap',
        title: 'Doctorates',
        value: '15',
        text: 'Doctorates (Ph.D.s) held across the faculty, from the school’s strategic framework.',
      },
      {
        icon: 'users',
        title: 'Faculty of color',
        value: '24%',
        text: 'Share of faculty who identify as a person of color.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not publish how many years teachers stay at PD.',
      },
    ],
    note: {
      strong: 'Teaching Fellows.',
      text: 'The school hires recent college graduates as Teaching Fellows, a one-year, full-time post from August to June. Each fellow works with an academic department and the program’s director.',
    },
    sources: [LOWER, MIDDLE, UPPER, FRAMEWORK, BELONGING, FELLOWS],
    verify: [
      'Advanced degrees: the live Upper School page says 68% (as College Support prints, plan consistency7); the 2026–27 profile says 81%.',
      'The Strategic Framework’s “101 master’s degrees and 15 Ph.Ds” has no year. The page cites 2021 merit scholarships and a “50-year history”, so it may be old. The user chose to print it, sourced to the framework (2026-12-16).',
      'The belonging page’s “64 Faculty have recieved a Global Educator Certificate” is Global Exposure material, left out.',
    ],
  },

  governance: {
    headline:
      'The Southern Association of Independent Schools and the Southern Association of Colleges and Schools accredit Providence Day. Dr. Glyn Cowlishaw has led it since 2011, and a Board of Trustees governs it.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Independent Schools',
            text: 'An accrediting body for independent schools in the South (SAIS).',
          },
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Colleges and Schools',
            text: 'A regional accrediting body for schools and colleges (SACS).',
          },
          {
            chip: { word: 'member' },
            title: 'National and state associations',
            text: 'NAIS, NCAIS, SAIS, ERB, NACAC, SACAC, ACCIS and the College Board. It is also a member of Global Online Academy, an online course network.',
          },
          {
            chip: { word: 'head' },
            title: 'Dr. Glyn Cowlishaw, Head of School',
            text: 'Head of School since 2011. Retires at the end of the 2026–27 school year.',
          },
          {
            chip: { word: 'leader' },
            title: 'Dr. Michael Magno, incoming Head of School',
            text: 'Associate Head of School since 2024. Becomes Head of School in June 2027. Joined the faculty in 2002 as a Middle School science teacher.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division heads',
            text: 'Erin Harper leads the Lower School, Lee Tappy the Middle School and Tosha Arriola the Upper School.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees, 2026–27',
            text: 'James J. Ratchford, III chairs the board, with Collin Ricks as vice chair, Tareq Amin as treasurer and Edward Henegar as secretary. The school lists every trustee by name. The board sets four fundraising priorities: the Annual Fund, the endowment, capital projects and planned giving.',
          },
          {
            chip: { word: 'board' },
            title: 'Alumni Association',
            text: 'Every graduate and former student is a member. Marcus Hughes ’05 is president of its Board of Alumni.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“Providence Day School exists to inspire in its students a passion for learning, a commitment to personal integrity, and a sense of social responsibility.”',
          },
          {
            chip: { word: 'plan' },
            title: 'The Strategic Framework',
            href: FRAMEWORK.url,
            text: 'The school’s strategic plan, which it also calls “2030 & Beyond”. It sets goals in six areas. They are leading the education field; equity, inclusion and belonging; health and well-being; faculty and staff; the campus; and resources for the future.',
          },
        ],
      },
    ],
    sources: [PROFILE, GUIDANCE, LEADERSHIP, TEAM, NEXT_HEAD, BOARD, ALUMNI, ABOUT, FRAMEWORK, CAPITAL],
    verify: [
      'SAIS and SACS are named in the 2026–27 profile (“accredited by SAIS and SACS”), linked from the live College Guidance page. The Strategic Framework also cites the SAIS accreditation committee.',
      'Next Head of School: School Leadership says “incoming Head of School (effective June 2027)”. The January 13, 2026 announcement says “Interim Head of School, effective July 2027”. The user chose the School Leadership wording (2026-12-16).',
      'The board page lists trustees’ children’s class years; not carried.',
      'The Charger Code (Lower School values) is left out: no word chip fits it.',
    ],
  },

  finances: {
    headline:
      'Providence Day’s federal tax filing puts its endowment at $28,668,134 on June 30, 2025. The school aims to grow it to $55 million by 2030. Its Charging Forward Campaign raised more than $27.8 million.',
    cells: [
      {
        icon: 'bank',
        title: 'Endowment',
        value: '$28,668,134',
        text: 'An endowment is money the school invests and draws on each year. This is its size on June 30, 2025, from the school’s federal tax filing (Form 990).',
      },
      {
        icon: 'bank',
        title: 'Net assets',
        value: '$94,927,416',
        text: 'What the school owns minus what it owes, on June 30, 2025, from the same filing.',
      },
      {
        icon: 'bars',
        title: 'Endowment goal',
        value: '$55 million',
        text: 'The school’s strategic framework sets a goal of $55 million by 2030.',
      },
      {
        icon: 'bank',
        title: 'Endowed funds',
        value: '40+',
        text: 'The school says more than forty endowed funds support teaching, student awards and staff training.',
      },
      {
        icon: 'heart',
        title: 'Annual fund raised',
        status: 'notStated',
        text: 'The Annual Fund pays for part of each year’s budget. The school does not publish how much it raises.',
      },
      {
        icon: 'doc',
        title: 'What tuition covers',
        status: 'notStated',
        text: 'The school does not say what share of its costs tuition pays.',
      },
      {
        icon: 'bank',
        title: 'Charging Forward Campaign',
        href: CAPITAL.url,
        value: '$27.8 million+',
        text: 'A capital campaign raises money for buildings and other long-term projects. This one ran from 2013 to 2018. It built the DeMayo Gateway Center, the Levine Academic Center and a parking deck, and doubled the endowment.',
      },
      {
        icon: 'heart',
        title: 'Cornerstone Society',
        value: '$40 million+',
        text: 'What donors who have each given $100,000 or more over their lifetimes have given together.',
      },
    ],
    sources: [TAX, FRAMEWORK, ENDOWMENT, GIVE, ANNUAL_FUND, CAPITAL, DONORS],
    verify: [
      'Endowment: Form 990 for tax year 2024 (July 2024 – June 2025, submitted 2026-05-06), Schedule D, Part V, line 1g, column (a), read on ProPublica 2026-12-16. The site gives no size. Not compared with the $55 million goal.',
      'Net assets: the same 990, Part I, line 22, end of year ($82,601,688 at the start); read on ProPublica 2026-12-26, when it was still the newest filing.',
      'Left out on purpose: the 990’s total liabilities (no debt figure on any card, user 2026-12-16), and its revenue and expenses, which are in Financial Aid & Tuition’s research and on no card.',
      'The $55 million goal and the $27.8 million are restated in Financial Aid & Tuition (“$55M by 2030”, “more than $27.8 million”); registered in data_dependents.json.',
    ],
  },

  history: {
    headline:
      'Providence Day opened in 1970, when 12 founders started it in just 30 days. Capital campaigns since 1987 paid for its arts center, library, athletic center and newer buildings.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1970' },
            title: 'The school opens',
            text: 'Twelve founders go from an idea to an open school in just 30 days. Parents paint classrooms, mow the lawn, serve lunch and turn a carport into a classroom.',
          },
          {
            chip: { year: '1987' },
            title: 'Soaring to the Future',
            href: CAPITAL.url,
            text: 'This campaign pays for the McMahon Fine Arts Center, which opens in 1990.',
          },
          {
            chip: { year: '1995–1997' },
            title: 'The Campaign for Providence Day School',
            href: CAPITAL.url,
            text: 'It raises $4.2 million to build the Dickson-Hemby Technology Center, with science and computer labs and a 125-seat lecture hall.',
          },
          {
            chip: { year: '1998–2003' },
            title: 'Tomorrow Begins Today',
            href: CAPITAL.url,
            text: 'It raises $15.5 million for the Thompson-Jones Library, the Mosack Athletic Center, the endowment and the Annual Fund.',
          },
          {
            chip: { year: '2005' },
            title: 'Building the Foundations for Life',
            href: CAPITAL.url,
            text: 'It raises $2.35 million to improve the Brinkley Family Dining Hall and the McMahon Fine Arts Center.',
          },
          {
            chip: { year: '2007' },
            title: 'The Global Studies Diploma',
            text: 'The school begins offering a second diploma in global studies.',
          },
          {
            chip: { year: '2011' },
            title: 'A new Head of School',
            text: 'Dr. Glyn Cowlishaw becomes Head of School.',
          },
          {
            chip: { year: '2013–2018' },
            title: 'Charging Forward',
            href: CAPITAL.url,
            text: 'The campaign ends in December 2018 with more than $27.8 million raised.',
          },
          {
            chip: { year: '2018' },
            title: 'The Levine Academic Center opens',
            text: 'Classes begin there in January 2018.',
          },
          {
            chip: { year: '2023–24' },
            title: 'Brewster Field opens',
            text: 'A lighted turf field for practices, games and school-day use.',
          },
          {
            chip: { year: '2024' },
            title: 'The 50th Commencement',
            text: 'The Class of 2024 holds the school’s 50th Commencement.',
          },
          {
            chip: { year: '2025–26' },
            title: 'Auerbach Hall opens',
            text: 'A building for the youngest students, with the enrichment program, the nurses’ station and offices.',
          },
          {
            chip: { year: '2026' },
            title: 'The next Head of School is named',
            text: 'In January, the Board of Trustees names Dr. Michael Magno to follow Dr. Cowlishaw.',
          },
          {
            chip: { year: '2027' },
            title: 'A new Head of School',
            text: 'Dr. Cowlishaw retires after the 2026–27 school year, and Dr. Magno becomes Head of School in June.',
          },
        ],
      },
    ],
    sources: [FOUNDERS, DONORS, CAPITAL, PROFILE, LEADERSHIP, TEAM, NEXT_HEAD, COMMENCEMENT],
    verify: [
      'No history page exists (/about/history is a 404). Milestones come from Capital Giving (and History of Philanthropy, which says the same), the founders and 50th Commencement news posts, the profile and the leadership pages.',
      'Founders: the December 2026 news post says “12 founders”; Donor Recognition says “beginning with 12 families”.',
      'Capital Giving prints Brewster Field as “2023-24”; the chip uses the en dash.',
      'Both news posts name students; none is carried.',
      'No list of past Heads of School is published.',
    ],
  },
}
