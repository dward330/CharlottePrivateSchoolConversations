// Charlotte Latin School — School at a Glance.
//
// Every fact is from the school's own pages and two of its own current
// documents, read 2026-12-15 in Claude in Chrome (the site answers a scripted
// fetch with a Cloudflare 403) and re-verified the same day: the 2026–27 Upper
// School Profile PDF, linked from the live College Counseling page, and the
// 2025–26 Gratitude Report, an Issuu flipbook linked from the live Latin Fund
// page. The strategic plan "Latin Leads" lives on the school's own
// strategic-plan site on another domain (round-guppy-2m47.squarespace.com),
// linked as "Strategic Plan" from the school's About page. Two figures, the
// endowment and the net assets (added 2026-12-26), are from the school's own
// Form 990 (federal tax return), read on
// ProPublica Nonprofit Explorer: the secondary source for financials the
// school's site does not publish (user, 2026-12-15). The full record,
// every quote with its URL, the facts the school states two ways and the facts
// it does not state are in
// source-material/school-at-a-glance/charlotte-latin/
//   Charlotte Latin - School at a Glance - Official Site Research.md
//
// Kept out on purpose: every student's and former student's name (the social
// feed, the news board, the Gratitude Report's stories and a memorial endowment
// carry some), staff phones and emails, the school's comparisons with other
// schools ("largest, greenest campus of any Charlotte independent school",
// "first facility of its kind"), the Board of Visitors (no page explains it),
// and every figure another area already prints (the homepage's athletic teams,
// student clubs, college scholarships and Fab Lab count, the senior class, and
// the strategic plan's 2021–22 financial aid figures).
//
// One figure is restated from Sports and must match it: the 128-acre campus
// (registered in scripts/data_dependents.json). Two of the school's sources
// say 129; one acre is a dev-only verify note.
//
// `colors`: `brand` is Latin's navy from src/data/brands.ts (#12294f, its badge
// color). `gold` is the light blue #9BDDFF (rgb 155, 221, 255) that
// charlottelatin.org itself paints on its decorative rules (`.top-border
// .animate-border`) and its buttons ("Apply", "Our Academics"), read from the
// homepage's computed styles in Claude in Chrome on 2026-12-15. The site's other
// accent, a gold #F5A92A, marks its section kickers and the "Visit" button.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.charlottelatin.org'
const src = (label: string, path: string): Source => ({
  label: `charlottelatin.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const HOME = src('Homepage (stat strip)', '/')
const ABOUT = src('About Latin', '/about')
const LEADERSHIP = src('School Leadership', '/about/school-leadership')
const MISSION = src('Core Values and Mission', '/about/mission-and-core-values')
const CAMPUS = src('Campus Map', '/campus-map')
const ALUMNI = src('Alumni', '/support/alumni')
const LATINFUND = src('Latin Fund', '/support/latin-fund')
const ENDOWED = src('Endowed Gifts', '/support/endowed-gifts')
const CAPITAL = src('Capital Gifts', '/support/capital-gift')
const ADMISSIONS = src('Admissions', '/admissions')
const COUNSELING = src('College Counseling (links the profile)', '/academics/college-counseling')
const NEST = src('The Nest', '/student-life/nest')
const HAWK = src(
  'School news: the Hawks',
  '/about/school-news/news-details/~board/news/post/charlotte-latin-unveils-new-hawk-logo',
)
const PROFILE: Source = {
  label: '2026–27 Upper School Profile (PDF)',
  url: 'https://resources.finalsite.net/images/v1794922992/charlottelatin/mfhyykzvh2qript0b4yr/UpperSchoolProfileforADM2026.pdf',
}
const GRATITUDE: Source = {
  label: '2025–26 Gratitude Report',
  url: 'https://issuu.com/charlottelatinschool/docs/charlotte_latin_school_gratitude_report_2025_26',
}
const TAX: Source = {
  label: 'Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)',
  url: 'https://projects.propublica.org/nonprofits/organizations/560944449/202631259349302363/full',
}
const PLAN: Source = {
  label: 'Latin Leads strategic plan',
  url: 'https://round-guppy-2m47.squarespace.com/',
}

export const charlotteLatin: SchoolGlanceProgram = {
  colors: { brand: '#12294f', gold: '#9BDDFF' },
  stats: [
    { value: '1,555', label: 'students enrolled', note: '2026–27, transitional kindergarten through grade 12' },
    { value: '9:1', label: 'students per teacher', note: 'the school’s student/teacher ratio' },
    { value: '1970', label: 'year founded', note: 'started by a 13-member board of trustees' },
    { value: '5,000+', label: 'alumni', note: 'across the country' },
  ],

  numbers: { students: 1555, perTeacher: 9 },

  size: {
    headline:
      'Charlotte Latin enrolled 1,555 students for 2026–27, 589 of them in the Upper School. It reports 9 students for every teacher, but it does not publish an average class size.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '1,555',
        text: 'Total enrollment for 2026–27, from the school’s Upper School profile.',
      },
      {
        icon: 'users',
        title: 'Upper School students',
        value: '589',
        text: 'Students in grades 9–12, from the 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Lower and Middle School students',
        status: 'notStated',
        text: 'The school does not give a count for grades TK–8.',
      },
      {
        icon: 'chart',
        title: 'Students per teacher',
        value: '9:1',
        text: 'The school’s student-to-teacher ratio. It is not the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size',
        status: 'notStated',
        text: 'The school does not publish a class size for any grade.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'TK–12',
        text: 'A non-sectarian day school from transitional kindergarten through grade 12. It grows most at TK, kindergarten, grade 6 and grade 9, and takes applications for every grade.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        value: '128 acres',
        text: 'One campus of 128 connected acres on Providence Road, with woods, gardens, playgrounds, athletic fields and a lake.',
      },
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        status: 'notStated',
        text: 'The school does not publish how many students return each year.',
      },
      {
        icon: 'globe',
        title: 'Alumni',
        value: '5,000+',
        text: 'The school says it has more than 5,000 alumni across the country.',
      },
    ],
    sources: [HOME, ABOUT, PROFILE, COUNSELING, MISSION, CAMPUS, ADMISSIONS, ALUMNI],
    verify: [
      '128 acres on the homepage, School Leadership, Mission and Campus Map pages and in Sports; 129 on the Latin Fund page and in the Gratitude Report letter. One acre, so not parent-facing.',
      'The homepage says “1500 + Students” and “more than 1,500”; the 2026–27 profile’s 1,555 agrees.',
      'The 5,000+ value follows the homepage’s own “1500 +” style for the alumni page’s “more than 5,000”.',
      'Campus Map’s “largest, greenest campus of any Charlotte independent school” is a comparison, left out.',
    ],
  },

  faculty: {
    headline:
      'In the Upper School, 100 faculty and administrative teaching staff work with students, and 60% of faculty hold advanced degrees. The school does not publish these figures for the Lower or Middle School, or how long teachers stay.',
    cells: [
      {
        icon: 'users',
        title: 'Faculty and staff, whole school',
        status: 'notStated',
        text: 'The school does not give a count of teachers for all grades.',
      },
      {
        icon: 'users',
        title: 'Upper School faculty and staff',
        value: '100',
        text: 'Faculty and administrative teaching staff in grades 9–12, from the 2026–27 profile.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees, Upper School',
        value: '60%',
        text: 'Share of Upper School faculty who hold advanced degrees, such as a master’s.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees, Lower and Middle School',
        status: 'notStated',
        text: 'The school publishes this figure for the Upper School only.',
      },
      {
        icon: 'cap',
        title: 'Professional development, Upper School',
        value: '100%',
        text: 'Share of Upper School faculty and staff who take part in professional development each year.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not publish average years of teaching at Latin.',
      },
    ],
    note: {
      strong: 'Child care for staff.',
      text: 'The Nest is an on-campus child care center for children from six weeks to five years old. It has four classrooms and about 60 children, and its youngest classrooms are kept for children of Latin employees.',
    },
    sources: [PROFILE, COUNSELING, NEST],
    verify: [
      'All three figures sit under the profile’s “UPPER SCHOOL FACULTY” heading.',
      'The Nest page says six weeks to five years; the Employment page says six weeks to four years old. The Nest’s own page is printed.',
      'The Employment page’s “first facility of its kind at a Charlotte-area independent school” is a comparison, left out.',
    ],
  },

  governance: {
    headline:
      'The Southern Association of Independent Schools accredits Charlotte Latin. A Head of School runs it, and a volunteer Board of Trustees governs it.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Independent Schools',
            text: 'An accrediting body for independent schools in the South. An independent school is governed by its own board of trustees.',
          },
          {
            chip: { word: 'head' },
            title: 'Chuck Baldecchi, Head of School',
            text: 'Charles D. “Chuck” Baldecchi has led the school since 2019.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division heads',
            text: 'Casey Martin leads the Lower School, Louisa Polos the Middle School and Tracey Vanneste the Upper School. Sonja Taylor is Associate Head of School, and Greg Miles is Chief Financial and Operations Officer.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees, 2026–27',
            text: 'John Comly chairs the board, with Ed McMahan as vice chair. The trustees are volunteers. They set the school’s policies, oversee its strategic plan and are responsible for its annual budget. The school lists every trustee by name. The board follows the Principles of Good Practice of the National Association of Independent Schools (NAIS).',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“Our mission is to encourage individual development and civility in our students by inspiring them to learn, by encouraging them to serve others, and by offering them many growth-promoting opportunities.”',
          },
          {
            chip: { word: 'plan' },
            title: 'Latin Leads: The Five Goals',
            href: PLAN.url,
            text: 'The school’s strategic plan came out of a year-long planning process in 2021–22. Its five goals are the Latin Leader, teaching and learning, community wellness, a community of purpose and belonging, and access and affordability.',
          },
        ],
      },
    ],
    sources: [PROFILE, HOME, LEADERSHIP, MISSION, PLAN],
    verify: [
      'SAIS is named only in the 2026–27 profile PDF. The homepage says “accredited” without naming a body (user accepted, 2026-12-15).',
      'No MEMBER chip: the board endorses NAIS’s principles “for its member schools”, which never states membership.',
      'School Leadership also lists a 2025–26 Board of Visitors (chair Lynn G. Crutchfield) that no page explains; left out.',
    ],
  },

  finances: {
    headline:
      'Charlotte Latin raised $4,391,938 in gifts in 2025–26, including $2,804,607 for the Latin Fund. The school says tuition pays for only 83% of the cost of a Latin education. Its federal tax filing puts its endowment at $60,947,874 on June 30, 2025.',
    cells: [
      {
        icon: 'heart',
        title: 'Total raised, 2025–26',
        value: '$4,391,938',
        text: 'All gifts to the school in 2025–26, from its Gratitude Report.',
      },
      {
        icon: 'heart',
        title: 'Latin Fund, 2025–26',
        value: '$2,804,607',
        text: 'The Latin Fund is the school’s annual fund: gifts it can spend each year where they are needed most.',
      },
      {
        icon: 'heart',
        title: 'Operating support, 2025–26',
        value: '$886,372',
        text: 'Gifts that support the school’s operations.',
      },
      {
        icon: 'bank',
        title: 'Gifts to the endowment, 2025–26',
        value: '$700,959',
        text: 'An endowment is money the school invests and draws on each year. This is what donors added to it in 2025–26.',
      },
      {
        icon: 'bank',
        title: 'Endowment',
        value: '$60,947,874',
        text: 'Its size on June 30, 2025, from the school’s federal tax filing (Form 990). The school began its endowment in the 1980s.',
      },
      {
        icon: 'bank',
        title: 'Net assets',
        value: '$116,650,864',
        text: 'What the school owns minus what it owes, on June 30, 2025, from the same filing.',
      },
      {
        icon: 'users',
        title: 'Latin Fund donors',
        value: '2,020',
        text: 'People who gave to the Latin Fund in 2025–26.',
      },
      {
        icon: 'bars',
        title: 'Parent participation',
        value: '75%',
        text: 'The share of parents who gave in 2025–26.',
      },
      {
        icon: 'globe',
        title: 'Alumni donors',
        value: '902',
        text: 'Alumni who gave in 2025–26.',
      },
      {
        icon: 'doc',
        title: 'What tuition covers',
        value: '83%',
        text: 'The school says tuition pays for only 83% of the cost of a Charlotte Latin education. Gifts fill the gap.',
      },
      {
        icon: 'bank',
        title: 'Vision2020 campaign',
        href: CAPITAL.url,
        value: '$31.8 million',
        text: 'A capital campaign raises money for buildings and other long-term projects. Vision2020, the school’s largest, ended in June 2021. It paid for the Inlustrate Orbem Building and the Howard Levine Athletic Campus, among others, plus financial aid and a fund for faculty.',
      },
    ],
    sources: [GRATITUDE, LATINFUND, ENDOWED, CAPITAL, TAX],
    verify: [
      'Endowment: Form 990 for tax year 2024 (July 2024 – June 2025, filed 2026-05-05), Schedule D, Part V, line 1g, read on ProPublica 2026-12-15. The school’s site gives no size. The 990 runs a year behind the Gratitude Report’s 2025–26 gifts, so the two are not compared.',
      'Net assets: the same 990, Part I, line 22, end of year ($102,053,606 at the start); read on ProPublica 2026-12-26, when it was still the newest filing. Its total liabilities are left out on purpose (no debt figure on any card, user 2026-12-16).',
      'Gratitude Report (an Issuu flipbook) read from its page images: report pages 3, 8 and 9. The three parts sum to the total.',
      'The Honor and Glory and Thies campaigns publish no goal or total.',
    ],
  },

  history: {
    headline:
      'Charlotte Latin opened in 1970. The school lists every Head of School and every board chair since then.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1970' },
            title: 'The school opens',
            text: 'Thirteen founding trustees, led by Frank R. Thies, Jr., start a school that encourages academic excellence, cultivates leadership, values the liberal arts and treats phonics-based reading as essential.',
          },
          {
            chip: { year: '1970' },
            title: 'The Hawks',
            text: 'The teams take their name from the red-tailed hawks builders saw around the first buildings.',
          },
          {
            chip: { year: '1986' },
            title: 'Thies Auditorium',
            text: 'It has hosted big moments for Latin families since 1986.',
          },
          {
            chip: { year: '2019' },
            title: 'A new Head of School',
            text: 'Chuck Baldecchi becomes Head of School.',
          },
          {
            chip: { year: '2021' },
            title: 'Vision2020 ends',
            href: CAPITAL.url,
            text: 'The capital campaign closes in June with $31.8 million raised.',
          },
          {
            chip: { year: '2021–22' },
            title: 'A new strategic plan',
            href: PLAN.url,
            text: 'A year-long process, with 124 interviews, leads to Latin Leads: The Five Goals.',
          },
          {
            chip: { year: '2024' },
            title: 'Thies Auditorium renovated',
            text: 'Its first major renovation, in summer 2024. It reopens for the 2024–25 school year.',
          },
        ],
      },
      {
        heading: 'Heads of School',
        entries: [
          { chip: { year: '1970–1973' }, title: 'Jeremiah M. Splaine' },
          { chip: { year: '1973–1974' }, title: 'G. Leslie Browne', text: 'Acting Headmaster.' },
          { chip: { year: '1974–1976' }, title: 'Eric B. Moore' },
          { chip: { year: '1976–2001' }, title: 'Edward J. Fox, Jr.' },
          { chip: { year: '2001–2019' }, title: 'Arch N. McIntosh, Jr.' },
          { chip: { year: '2019–' }, title: 'Charles D. Baldecchi' },
        ],
      },
      {
        heading: 'Board Chairs',
        entries: [
          { chip: { year: '1970–1976' }, title: 'Frank Thies' },
          { chip: { year: '1976–1979' }, title: 'Frank Skinner' },
          { chip: { year: '1979–1982' }, title: 'Hugh McColl' },
          { chip: { year: '1982–1983' }, title: 'Ed Crutchfield' },
          { chip: { year: '1983–1985' }, title: 'Perrin Anderson' },
          { chip: { year: '1985–1987' }, title: 'Jim Thompson' },
          { chip: { year: '1987–1995' }, title: 'John Fennebresque' },
          { chip: { year: '1995–1997' }, title: 'John Robison' },
          { chip: { year: '1997–2003' }, title: 'Jim Barnhardt' },
          { chip: { year: '2003–2005' }, title: 'Dave Singer' },
          { chip: { year: '2005–2007' }, title: 'John Barry' },
          { chip: { year: '2008–2009' }, title: 'Ben Williams' },
          { chip: { year: '2009–2011' }, title: 'Ernie Reigel' },
          { chip: { year: '2011–2013' }, title: 'Kevin Henry' },
          { chip: { year: '2013–2015' }, title: 'Eric Lloyd' },
          { chip: { year: '2015–2018' }, title: 'Jean Davis' },
          { chip: { year: '2018–2020' }, title: 'Thad M. Sharrett' },
          { chip: { year: '2020–2022' }, title: "Denny S. O'Leary" },
          { chip: { year: '2022–2024' }, title: 'Michael D. Freno' },
          { chip: { year: '2024–26' }, title: 'Rael K. Gorelick' },
          { chip: { year: '2026–' }, title: 'John Comly' },
        ],
      },
      {
        heading: 'Motto and core values',
        entries: [
          {
            chip: { word: 'motto' },
            title: 'Honor Above All',
            text: 'The words are above the door of every classroom, and everyone at Latin must follow the Honor Code. It is the first of six core values, with Commitment to Excellence, Leadership, Respect for Oneself and Others, Personal Responsibility and Moral Courage.',
          },
        ],
      },
    ],
    sources: [LEADERSHIP, PROFILE, HAWK, ENDOWED, CAPITAL, PLAN, GRATITUDE, MISSION],
    verify: [
      'No history page exists (/about/history is a 404). Milestones come from School Leadership, the profile, the Hawks news post, Capital Gifts and the strategic-plan site.',
      'The Board Chairs list prints “Rael K. Gorelick 2024 -”. The Gratitude Report signs Gorelick “2024–26 Chair”, and the 2026–27 slate names John Comly chair.',
      'The gap between John Barry (2005–2007) and Ben Williams (2008–2009) is as printed.',
      'The endowment began in “the 1980s”: a decade, so it sits in the Endowment cell, not as a year chip.',
      'The Thies Campaign post’s arts endowment honors a former student: not carried.',
      'No school colors are stated on the site.',
    ],
  },
}
