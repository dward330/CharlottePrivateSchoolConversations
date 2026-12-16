// Charlotte Christian School — School at a Glance.
//
// Every fact is from the school's own pages and its own current documents,
// read 2026-12-16 in Claude in Chrome (the site answers a scripted fetch with
// a Cloudflare challenge) and re-verified the same day: the 2026–27 Academic &
// Student Profile PDF, linked from the live College Counseling page, and the
// 2024–25 Annual Report PDF, linked from the live Annual Report page. One
// figure, the endowment, is from the school's own Form 990 (federal tax
// return), read on ProPublica Nonprofit Explorer: the secondary source for
// financials the school's site does not publish (user, 2026-12-15). The full
// record, every quote with its URL (C1–C18), the facts the school states two
// ways and the facts it does not state are in
// source-material/school-at-a-glance/charlotte-christian/
//   Charlotte Christian - School at a Glance - Official Site Research.md
//
// Kept out on purpose: every student's and graduate's name (the homepage
// quotes named graduates), the Head of School's family and church details,
// staff emails, the school's comparison with other schools ("first school in
// the state of North Carolina to partner with BluePoint Alert Solutions"),
// founders' names and a list of past heads (neither is published), and every
// figure another area already prints (AP and honors counts, scholarship
// totals, state championships, sports and arts details, tuition and aid, the
// annual report's Financial Assistance contributions row, the 990's revenue
// and expenses, and the core values).
//
// Restated from other areas, and they must match (registered in
// scripts/data_dependents.json): the Center for Worship and Performing Arts'
// Fall 2017 opening (The Arts); the November 2022 opening of the Harvick Field
// House, Guy Field and the tennis courts, and the Saleh Athletic Center
// (Sports); and the net assets, which match the same year's Form 990 that
// Financial Aid & Tuition's prose prints.
//
// `colors` are the pair Charlotte Christian's Faith & Spiritual Life section
// already uses, royal blue #1e40af (the badge color in src/data/brands.ts) and
// light blue #60a5fa. charlottechristian.com paints one blue, rgb(0, 50, 160)
// (#0032a0), on its headings, its Visit / Inquire / Apply buttons and its
// division tiles, and no second accent: read from the homepage's computed
// styles in Claude in Chrome on 2026-12-16. #1e40af is the same royal blue
// family, and a light-blue second accent stays visible in dark mode, where a
// second dark blue would vanish.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.charlottechristian.com'
const src = (label: string, path: string): Source => ({
  label: `charlottechristian.com — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const HISTORY = src('Mission & History', '/about/mission-history')
const ABOUT = src('About: Accreditation and memberships', '/about')
const LEADERSHIP = src('Leadership and Board of Trustees', '/about/leadership')
const FAQ = src('Admissions FAQs', '/admissions/faqs')
const CAMPUS_PLAN = src('Master Campus Plan', '/about/master-campus-plan')
const CAPITAL = src('Capital Giving', '/support-christian/capital-giving')
const ANNUAL_FUND = src('Annual Fund', '/support-christian/annual-fund')
const REPORT_PAGE = src('Annual Report (links the report)', '/support-christian/annual-report')
const ENDOWMENT = src('Endowment & Planned Giving', '/support-christian/endowment-planned-giving')
const GIVING_DAY = src('Giving Day Challenge', '/support-christian/24-hour-giving-challenge')
const COUNSELING = src('College Counseling (links the profile)', '/academics/college-counseling')
const APPLE = src('Apple Distinguished School', '/academics/apple-distinguished-school')
const EMPLOYMENT = src('Careers at Christian (staff benefits)', '/about/employment')
const REPORT: Source = {
  label: 'charlottechristian.com — 2024–25 Annual Report (PDF)',
  url: 'https://resources.finalsite.net/images/v1768875054/charlotte/charlotte/charlotte/charlotte/qz5ejjvxrr9esc8ziod3/2024-25_AnnualReport.pdf',
}
const PROFILE: Source = {
  label: 'charlottechristian.com — 2026–27 Academic & Student Profile (PDF)',
  url: 'https://resources.finalsite.net/images/v1793150802/charlotte/b12msqpqbmeqjqgszan1/2026_USprofile_admiss.pdf',
}
const TAX: Source = {
  label: 'Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)',
  url: 'https://projects.propublica.org/nonprofits/organizations/560750913/202600919349301755/full',
}

export const charlotteChristian: SchoolGlanceProgram = {
  colors: { brand: '#1e40af', gold: '#60a5fa' },
  stats: [
    { value: '1,334', label: 'students enrolled', note: '2026–27, junior kindergarten through grade 12' },
    { value: '95%', label: 'retention', note: 'the school’s retention rate for 2024–25' },
    { value: '1950', label: 'year founded', note: 'opened as Calvary Christian Day School' },
    { value: '18 - 24', label: 'students per class', note: 'the range of class sizes, JK–12' },
  ],

  size: {
    headline:
      'Charlotte Christian enrolled 1,334 students for 2026–27, from junior kindergarten through grade 12. Classes range from 18 to 24 students, and its retention rate was 95% in 2024–25.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '1,334',
        text: 'Total enrollment through Aug. 31, 2026, from the school’s 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Lower School students',
        value: '486',
        text: 'Students in grades JK–4.',
      },
      {
        icon: 'users',
        title: 'Middle School students',
        value: '406',
        text: 'Students in grades 5–8.',
      },
      {
        icon: 'users',
        title: 'Upper School students',
        value: '442',
        text: 'Students in grades 9–12.',
      },
      {
        icon: 'chart',
        title: 'Enrollment, 2022–23',
        value: '1,183',
        text: 'Total enrollment in 2022–23. It was 1,239 in 2023–24 and 1,278 in 2024–25, from the school’s annual report.',
      },
      {
        icon: 'chart',
        title: 'Students per teacher',
        status: 'notStated',
        text: 'The school gives no student-to-teacher ratio.',
      },
      {
        icon: 'monitor',
        title: 'Class size',
        value: '18 - 24',
        text: 'Students per class, JK–12. Upper School AP and honors classes may have as few as five.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'JK–12',
        text: 'A Christ-centered, non-denominational, college-prep day school.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        value: '50+ acres',
        text: 'One campus at 7301 Sardis Road in Charlotte.',
      },
      {
        icon: 'heart',
        title: 'Churches',
        value: '130+',
        text: 'Families belong to more than 130 different Christian churches.',
      },
      {
        icon: 'refresh',
        title: 'Retention rate',
        value: '95%',
        text: 'The school’s retention rate for 2024–25, from its annual report. It was 94% in 2022–23 and 96% in 2023–24.',
      },
    ],
    note: {
      strong: 'Two adults in the youngest classes.',
      text: 'Every JK through grade 4 class has a full-time teacher and a teacher’s assistant.',
    },
    sources: [PROFILE, COUNSELING, REPORT, REPORT_PAGE, FAQ, CAPITAL, HISTORY],
    verify: [
      'Enrollment: the 2026–27 profile says 1334 (through Aug. 31, 2026); Mission & History and Leadership say “more than 1,300”. The annual report’s 1,278 is 2024–25.',
      'Division counts are the profile’s (486, 406, 442 add to 1,334). College Support names 442 only in a verify flag.',
      'Retention: the annual report does not define the term. Read as students returning; not printed as a definition.',
      'The FAQ states a student-to-teacher ratio goal but no figure.',
    ],
  },

  faculty: {
    headline:
      'Charlotte Christian has more than 200 employees. Of its faculty, 56% have or are working toward an advanced degree, and teachers stay an average of 10 years. The school does not say how many of its employees teach.',
    cells: [
      {
        icon: 'users',
        title: 'Employees',
        value: '200+',
        text: 'Faculty and staff together, from the Head of School’s page.',
      },
      {
        icon: 'users',
        title: 'Teachers',
        status: 'notStated',
        text: 'The school does not say how many of its employees teach.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees',
        value: '56%',
        text: 'Faculty who have or are working toward a master’s or Ph.D.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        value: '10 years',
        text: 'Average faculty tenure, from the admissions FAQ.',
      },
    ],
    note: {
      strong: 'Support for teachers.',
      text: 'The school lists professional development, a mentoring program and help toward an advanced degree among its staff benefits.',
    },
    sources: [FAQ, LEADERSHIP, EMPLOYMENT],
    verify: [
      '200-plus employees (Leadership) counts all staff. No teacher count is published on the FAQ, Leadership, Employment, profile or annual report.',
      'The 56% includes faculty still working toward a degree; never print it as “hold”.',
    ],
  },

  governance: {
    headline:
      'The Southern Association of Independent Schools, the Southern Association of Colleges and Schools and the North Carolina Department of Public Instruction accredit Charlotte Christian. Barry Giller has led it since June 2010, and a Board of Trustees governs it.',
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
            text: 'A regional accrediting body (SACS), through its division Cognia. The school first earned it in 1982.',
          },
          {
            chip: { word: 'accredited' },
            title: 'North Carolina Department of Public Instruction',
            text: 'The state’s education agency (NCDPI) also accredits the school.',
          },
          {
            chip: { word: 'member' },
            title: 'Associations',
            text: 'CESA, which serves Christian schools and reviews each member’s leadership, academics and programs; NCAIS; CAIS; and the NCISAA. It also belongs to NACCAP, SACAC and NACAC, three college admission groups.',
          },
          {
            chip: { word: 'head' },
            title: 'Barry Giller, Head of School',
            text: 'Head of School since June 2010. Also president of the North Carolina Independent Schools Athletic Association.',
          },
          {
            chip: { word: 'leader' },
            title: 'Associate Heads of School',
            text: 'Dr. Theresa Kasay and Shonn Brown.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division principals',
            text: 'Brandon Henderson leads the Lower School, Danielle Record the Middle School and Dr. Phil Masters the Upper School.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees',
            text: 'Mark Collins chairs the board, with Clint Maddox as chair-elect, Pier Scott as chaplain, Robert McLean as treasurer and Leslie Kincheloe as secretary. The school lists every trustee by name. The board meets seven times a year and hires the head of school. The school is independent and non-denominational.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“Charlotte Christian School is a Christ-centered, college preparatory school, equipping and developing students to effectively integrate Biblical truth and learning into their daily lives and to impact the culture for Christ.”',
          },
          {
            chip: { word: 'plan' },
            title: 'The Master Campus Plan',
            href: CAMPUS_PLAN.url,
            text: 'It adds outdoor athletic facilities, a new athletic center and new middle and upper school buildings. The athletic center is its last building.',
          },
        ],
      },
    ],
    sources: [ABOUT, PROFILE, COUNSELING, HISTORY, LEADERSHIP, CAMPUS_PLAN, CAPITAL],
    verify: [
      'Mission & History calls SACS-CASI a division of AdvancED; the About page says Cognia (AdvancED’s later name). About is used.',
      'NACCAP, SACAC and NACAC are listed in the 2026–27 profile; the rest on the About page’s memberships list.',
      'The Head of School bio’s family and church details are personal and not carried. Sports also names him NCISAA president.',
    ],
  },

  finances: {
    headline:
      'Charlotte Christian’s annual report puts its net assets at $63.6 million and its debt at $18.6 million on June 30, 2025. Its federal tax filing puts the endowment at $1,217,140. Tuition brought in 92.1% of 2024–25 operating revenue.',
    cells: [
      {
        icon: 'bank',
        title: 'Endowment',
        value: '$1,217,140',
        text: 'An endowment is money the school invests and draws on each year. This is its size on June 30, 2025, from the school’s federal tax filing (Form 990).',
      },
      {
        icon: 'bank',
        title: 'Net assets',
        value: '$63.6 million',
        text: 'What the school owns minus what it owes, on June 30, 2025, from its annual report. It was $43.1 million in 2022–23.',
      },
      {
        icon: 'bars',
        title: 'Total debt',
        value: '$18.6 million',
        text: 'Debt still owed on June 30, 2025, down from $19.7 million in 2022–23. In December 2019 the school took out a $20 million long-term loan at an average rate of 2.7%.',
      },
      {
        icon: 'doc',
        title: 'Tuition’s share of revenue',
        value: '92.1%',
        text: 'Net tuition’s share of 2024–25 operating revenue, from the annual report.',
      },
      {
        icon: 'heart',
        title: 'Gifts’ share of revenue',
        value: '5.5%',
        text: 'Gifts’ share of 2024–25 operating revenue.',
      },
      {
        icon: 'bars',
        title: 'Salaries and benefits',
        value: '66.4%',
        text: 'Their share of 2024–25 operating spending. Buildings and operations took 24.4%.',
      },
      {
        icon: 'heart',
        title: 'Annual Fund, 2024–25',
        value: '$683,930',
        text: 'Gifts to the yearly fund for day-to-day needs, from the annual report.',
      },
      {
        icon: 'heart',
        title: 'Annual Fund goal',
        value: '$700,000',
        text: 'The school’s goal for this year’s Annual Fund.',
      },
      {
        icon: 'bank',
        title: 'Capital gifts, 2024–25',
        value: '$4,579,036',
        text: 'Gifts for buildings and campus projects, from the annual report.',
      },
      {
        icon: 'heart',
        title: 'Giving Day',
        value: '$95,450',
        text: 'Raised from 181 donors on March 11, 2025, for a new Lower School classroom, workroom and bookroom. Seven Giving Days have raised close to $500,000.',
      },
    ],
    note: {
      text: 'An outside firm audits the school’s finances every year and reports to the board of trustees.',
    },
    sources: [TAX, REPORT, REPORT_PAGE, ENDOWMENT, ANNUAL_FUND, GIVING_DAY],
    verify: [
      'Endowment: Form 990 for tax year 2024 (July 2024 – June 2025), Schedule D, Part V, line 1g, column (a), read on ProPublica 2026-12-16. ProPublica shows no submission date (PDF stamp 2026072824435547). The site gives no size. Board-designated 56.490%, permanent 43.510% (not printed).',
      'Net assets: the annual report’s $63.6 million agrees with the same year’s 990 ($63,603,101), which Financial Aid’s prose prints. Revenue and expenses stay there.',
      'The annual report’s Financial Assistance contributions row belongs to Financial Aid & Tuition; not printed.',
      'Percentages are printed with the report’s decimal (user, 2026-12-16).',
    ],
  },

  history: {
    headline:
      'Charlotte Christian opened in 1950 as Calvary Christian Day School, moved to Sardis Road in 1972 and took its present name in 1976. New Middle and Upper School buildings opened in 2022 and 2023.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1950' },
            title: 'The school opens',
            text: 'Calvary Christian Day School opens for kindergarten through grade 6.',
          },
          {
            chip: { year: '1960' },
            title: 'Christian High School is founded',
            text: 'A group of local businessmen organizes a Christian high school.',
          },
          {
            chip: { year: '1964' },
            title: 'The first graduating class',
            text: 'Christian High School graduates its first class, seven seniors.',
          },
          {
            chip: { year: '1969' },
            title: 'The two schools merge',
            text: 'They become Christian School Association of Charlotte, Inc., one school from kindergarten through grade 12.',
          },
          {
            chip: { year: '1972' },
            title: 'The move to Sardis Road',
            text: 'The school moves to its present campus.',
          },
          {
            chip: { year: '1976' },
            title: 'A new name',
            text: 'The school is renamed Charlotte Christian School.',
          },
          {
            chip: { year: '1982' },
            title: 'SACS accreditation',
            text: 'The school earns accreditation from the Southern Association of Colleges and Schools.',
          },
          {
            chip: { year: '1997' },
            title: 'The Early Education Building',
            text: 'A building for the youngest students opens.',
          },
          {
            chip: { year: '2010' },
            title: 'A new Head of School',
            text: 'Barry Giller becomes Head of School in June.',
          },
          {
            chip: { year: '2012' },
            title: 'Warner Field House and the Guy Gym',
            text: 'Work begins in May on a 7,800-square-foot field house and a larger gym.',
          },
          {
            chip: { year: '2013–14' },
            title: 'All-inclusive dining',
            text: 'Lunch for every student becomes part of tuition.',
          },
          {
            chip: { year: '2014' },
            title: 'The Hendrick Center for Arts and Science',
            text: 'It opens for the 2014–15 school year, with space for every grade level.',
          },
          {
            chip: { year: '2015' },
            title: 'A new media center, field and track',
            text: 'The renovated Bryte Little Efird Media Center opens, and the athletic field and track are rebuilt.',
          },
          {
            chip: { year: '2017' },
            title: 'The Center for Worship and Performing Arts',
            href: CAMPUS_PLAN.url,
            text: 'It opens in the fall as Phase 1 of the Master Campus Plan.',
          },
          {
            chip: { year: '2022' },
            title: 'The Middle School Building',
            text: 'It opens in August and doubles the middle school’s space.',
          },
          {
            chip: { year: '2022' },
            title: 'A new athletic complex',
            text: 'In November, Phase 2 of the Master Campus Plan opens the Harvick Field House, Guy Field and eight tennis courts.',
          },
          {
            chip: { year: '2022–2026' },
            title: 'Apple Distinguished School',
            href: APPLE.url,
            text: 'Apple recognizes the school for how it uses Apple products in teaching.',
          },
          {
            chip: { year: '2023' },
            title: 'The Upper School Building',
            text: 'It opens in August, with 15 classrooms and four science labs.',
          },
          {
            chip: { year: '2024' },
            title: 'A renovated dining hall',
            text: 'It opens in August, with the Campus Cup coffee shop.',
          },
          {
            chip: { year: '2025' },
            title: 'The Efird Administration Building',
            text: 'Its renovated third floor opens in August.',
          },
          {
            chip: { year: '2026' },
            title: 'The 75th year',
            text: 'The school begins its 75th year with its largest enrollment, more than 1,300 students.',
          },
          {
            chip: { year: '2027' },
            title: 'The Saleh Athletic Center',
            href: CAMPUS_PLAN.url,
            text: 'The last building in the Master Campus Plan is due to open in January 2027, with the school’s main gym.',
          },
        ],
      },
    ],
    sources: [HISTORY, LEADERSHIP, CAMPUS_PLAN, CAPITAL, APPLE, FAQ],
    verify: [
      'Hendrick Center: Mission & History and Leadership say 2013; the Master Campus Plan says “completed in July 2014 for the opening of the 2014-15 school year”. The user chose 2014 (2026-12-16).',
      'Phase 2 athletic complex: Leadership says 2020; the Master Campus Plan says November 2022, as Sports prints.',
      'Leadership spells it “Selah Athletic Center” (opening January 2027); the Master Campus Plan and Sports spell it Saleh.',
      'Dining program: Leadership’s “(2013-14)”; the chip keeps the en dash house style.',
      'No list of past Heads of School and no founders’ names are published.',
      'The homepage quotes named graduates; none is carried.',
    ],
  },
}
