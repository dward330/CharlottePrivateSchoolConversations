// Charlotte Country Day School — School at a Glance.
//
// Every fact is from the school's own pages and its 2026–27 School Profile
// PDF, read 2026-12-14 in Claude in Chrome and re-verified against the live
// pages the same day. The full record, every quote with its URL, the facts the
// school states two ways and the facts it does not state are in
// source-material/school-at-a-glance/charlotte-country-day/
//   Charlotte Country Day - School at a Glance - Official Site Research.md
//
// Kept out on purpose: every student's name (the timeline and the diversity
// page name some), staff phones and emails, the school's comparisons with
// other schools ("largest among independent schools in NC", "first independent
// school in the area", "first NC school" to offer the IB Diploma), the 1959
// mascot, the 1950 and 1973 timeline posts whose dates disagree with their own
// text, and every figure another area already prints (aid totals, sports
// teams, performances, after-school programs, summer programs, scholarships,
// course counts, affinity groups). Five figures College Support also prints are
// restated here and must match it: the 536 Upper School enrollment, the 330-acre
// farm, and the Upper School's 83 staff, 82% with advanced degrees and 100% in
// professional development (registered in scripts/data_dependents.json).
//
// One enrollment figure, 1,745: the live About page wins over the profile PDF's
// 1,746 (standing rule, 2026-12-06). The difference is a dev-only verify note.
// It is not an Ask the School question: one student is too small a difference
// to send a parent to ask about (user, 2026-12-14).
//
// `colors` are the pair Country Day's Learning Support section already uses,
// and the pair the approved design shows.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.charlottecountryday.org'
const src = (label: string, path: string): Source => ({
  label: `charlottecountryday.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const ABOUT = src('About (Fast Facts, Accreditation, Memberships)', '/about')
const HISTORY = src('Our History', '/about/history')
const HEADS = src(
  'Heads of School',
  '/about/history/news-details-page-history/~board/general-timeline-board/post/first-head-of-school',
)
const LEADERSHIP = src('Our Leadership', '/about/our-leadership')
const MISSION = src('Mission and Values', '/about/mission-and-values')
const CAMPUSES = src('Our Campuses', '/admissions/our-campuses')
const UPPER = src('Upper School', '/cd-education/upper-school')
const SUPPORT = src('Support', '/about/support')
const ENDOWMENT = src('Endowment & Capital Giving', '/about/support/endowment-capital')
const DEIB = src('Diversity, Equity, Inclusion and Belonging', '/about/deib')
const PLAN = src('A Bold Visionary Plan', '/about/bold-and-visionary-plan')
const PROFILE = src(
  '2026–27 School Profile (PDF)',
  'https://resources.finalsite.net/images/v1790254021/charlottecds/qo26oegmsg1nwpis3l9b/CCDSCollegeProfile2026-FNA.pdf',
)

export const charlotteCountryDay: SchoolGlanceProgram = {
  colors: { brand: '#00664A', gold: '#FFC757' },
  lead: {
    strong:
      'Charlotte Country Day is a junior kindergarten through grade 12 school that opened in 1941. It enrolled 1,745 students for 2026–27 and reports 8 students for every faculty member.',
    muted:
      'Two bodies accredit it: the Southern Association of Colleges and Schools and the Southern Association of Independent Schools.',
  },
  stats: [
    { value: '1,745', label: 'students enrolled', note: '2026–27, junior kindergarten through grade 12' },
    { value: '8:1', label: 'students per faculty member', note: 'the school’s average; it publishes no class size' },
    {
      value: '98%',
      label: 're-enrollment rate',
      note: 'students returning the next year; the school does not say which year',
    },
    { value: '1941', label: 'year founded', note: 'opened September 22, 1941' },
  ],

  size: {
    headline:
      'Country Day enrolled 1,745 students for 2026–27, 536 of them in the Upper School. It reports 8 students for every faculty member, but it does not publish an average class size.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '1,745',
        text: '“Students enrolled for 2026-27 school year,” in junior kindergarten through grade 12. Country Day calls itself an independent, coeducational school: boys and girls learn together.',
      },
      {
        icon: 'users',
        title: 'Upper School students',
        value: '536',
        text: 'Students in grades 9–12, from the school’s 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Lower and Middle School students',
        status: 'notStated',
        text: 'The school does not give a count for grades JK–8.',
      },
      {
        icon: 'chart',
        title: 'Students per faculty member',
        value: '8:1',
        text: 'The school’s “Average student/faculty ratio.” It does not say which staff count as faculty, so this is not the same as class size.',
      },
      {
        icon: 'chart',
        title: 'Students per faculty member, Upper School',
        value: '7:1',
        text: 'Grades 9–12 only, from the school’s 2026–27 profile.',
      },
      {
        icon: 'monitor',
        title: 'Average class size',
        status: 'notStated',
        text: 'The school’s pages give no class size for any grade.',
      },
      {
        icon: 'pin',
        title: 'Where families live',
        value: '50',
        text: '“Mecklenburg County ZIP codes represented, with families also coming from Union, Cabarrus, Iredell, Stanly, Gaston, and York counties.”',
      },
      {
        icon: 'pin',
        title: 'Campuses',
        value: '117 acres',
        text: 'The Cannon Campus (grades JK–4 and 9–12) and the Bissell Campus (grades 5–8) are four miles apart in south Charlotte. Together they cover about 117 acres. Our Farm, a 330-acre outdoor learning lab near Weddington, is the third campus.',
      },
      {
        icon: 'users',
        title: 'Students of color',
        value: '22%',
        text: 'From the school’s 2026–27 profile. Its diversity page gives the same figure.',
      },
      {
        icon: 'globe',
        title: 'International students',
        value: '16%',
        text: 'From the school’s 2026–27 profile, which does not say how it counts them.',
      },
    ],
    sources: [ABOUT, CAMPUSES, PROFILE, DEIB],
    verify: [
      'About page 1,745 vs 2026–27 profile 1,746 (both 2026–27); live page wins (2026-12-06 rule).',
      'Homepage says two campuses, campuses page three; it counts Our Farm.',
    ],
  },

  faculty: {
    headline:
      'Country Day has 350 full-time faculty and staff. In the Upper School, 82% of faculty hold advanced degrees. The school does not publish that figure for the Lower or Middle School, or how long teachers stay.',
    cells: [
      {
        icon: 'users',
        title: 'Faculty and staff',
        value: '350',
        text: '“full-time faculty and staff.” The school does not give a separate count of teachers for the whole school.',
      },
      {
        icon: 'users',
        title: 'Upper School staff',
        value: '83',
        text: '“Administrative and teaching staff” in grades 9–12, from the school’s 2026–27 profile.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees, Upper School',
        value: '82%',
        text: 'Share of Upper School faculty (grades 9–12) who hold advanced degrees, such as a master’s.',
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
        text: 'Share of Upper School faculty who take part in professional development each year.',
      },
      {
        icon: 'users',
        title: 'Faculty of color',
        value: '19%',
        text: 'Faculty who identify as people of color, from the school’s diversity page.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not publish average years of teaching at Country Day.',
      },
    ],
    note: {
      strong: 'Upper School faculty distinctions.',
      text: 'The 2026–27 profile lists them. Some teachers are AP exam readers or National Board graders, and some are National Board Certified. Some are Klingenstein Fellows (a leadership program for independent school teachers). Others won Arts and Science or World Affairs Council grants.',
    },
    sources: [ABOUT, UPPER, PROFILE, DEIB],
    verify: [
      'The Upper School page prints “82% Upper School facultly hold advanced degrees” (the school’s typo), so the cell paraphrases rather than quotes. The profile gives 82% too.',
    ],
  },

  stay: {
    headline: '98% of students re-enroll, Country Day says. Its alumni network counts 8,027 people worldwide.',
    cells: [
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        value: '98%',
        text: 'The share of students who come back the next year. The school does not say which year the rate covers.',
      },
      {
        icon: 'globe',
        title: 'Alumni network',
        value: '8,027',
        text: '“Total number of alumni network worldwide.”',
      },
      {
        icon: 'bars',
        title: 'Re-enrollment by division',
        status: 'notStated',
        text: 'The school gives one rate for the whole school.',
      },
    ],
    sources: [ABOUT],
  },

  governance: {
    headline:
      'Two outside bodies accredit Country Day. A Head of School runs it, and a Board of Trustees governs it.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Colleges and Schools',
            text: 'A regional accrediting body that reviews schools against set standards.',
          },
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Independent Schools',
            text: 'An accrediting body for independent schools in the South. An independent school is governed by its own board of trustees.',
          },
          {
            chip: { word: 'member' },
            title: 'National and state associations',
            text: 'The school lists these among its “selected memberships.” Two are groups of independent schools: the National Association of Independent Schools and the North Carolina Association of Independent Schools. The others are the Council for Advancement and Support of Education (CASE), the College Board and the International Baccalaureate Diploma Program.',
            muted: 'Membership is not accreditation.',
          },
          {
            chip: { word: 'head' },
            title: 'Dr. Tara Christie Kinsey, Head of School',
            text: 'She became Country Day’s 13th Head of School on July 1, 2025.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division heads',
            text: 'Nidhi McVicar leads the Upper School, Michael Rinehart the Middle School and Warren Sepkowitz the Lower School. Dr. Jeremy Moore is Assistant Head of School.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees, 2026–27',
            text: 'Co-chairs Dr. Lauren I. Browne and Ronald E. Eliasek, Jr. lead the board. The school lists every trustee by name. The Head of School serves on the board because of her role.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“Through excellence in education, Charlotte Country Day School develops the potential of each student by fostering intellectual curiosity, principled character, ethical leadership, and a responsibility to serve.”',
          },
          {
            chip: { word: 'plan' },
            title: 'The Bold Visionary Plan',
            text: 'In 2026 the Board of Trustees unanimously approved the Bold Visionary Plan. It rests on four strategic pillars and looks five to ten years ahead.',
          },
        ],
      },
    ],
    sources: [ABOUT, HEADS, LEADERSHIP, MISSION, PLAN],
    verify: [
      'The Accreditation list sits in a hidden tab on the About page; read through textContent.',
      'The memberships list also names The Cum Laude Society and four honor societies; those belong to Student Clubs (honor-societies), so this card carries only the institutional bodies.',
    ],
  },

  finances: {
    headline:
      'Country Day reports an $86.8 million endowment as of June 30, 2026. It raised $3.1 million for its annual fund in 2025–26, and says tuition covers only 80–85% of the cost per student.',
    cells: [
      {
        icon: 'bank',
        title: 'Endowment',
        value: '$86.8 million',
        text: 'An endowment is money the school invests and draws on each year. Figure “as of 6/30/26.”',
      },
      {
        icon: 'heart',
        title: 'Annual fund, 2025–26',
        value: '$3.1 million',
        text: 'Raised “for the Country Day Fund in 2025-26, our top fundraising priority.” An annual fund collects gifts each year toward the school’s day-to-day costs.',
      },
      {
        icon: 'bars',
        title: 'Annual fund’s share of the budget',
        value: '5%',
        text: 'The share of the operating budget that comes from the Country Day Fund.',
      },
      {
        icon: 'doc',
        title: 'What tuition covers',
        value: '80–85%',
        text: 'The school says “tuition covers only 80–85% of the cost per student each year.”',
      },
      {
        icon: 'heart',
        title: 'Average gift',
        value: '$1,514',
        text: 'The average gift to the Country Day Fund.',
      },
      {
        icon: 'bank',
        title: 'Endowment and scholarship funds',
        value: '78',
        text: 'The school has 78 “restricted and unrestricted endowment and scholarship funds.” A restricted fund can be spent only on the purpose its donor chose.',
      },
      {
        icon: 'doc',
        title: 'Annual report',
        status: 'notStated',
        text: 'The school’s site does not publish an annual report with income, spending or debt. Financial aid totals are in Financial Aid & Tuition.',
      },
    ],
    sources: [ABOUT, SUPPORT, ENDOWMENT],
    verify: [
      'The About page adds “Our endowment is the largest among independent schools in NC”: a comparison, left out.',
      'Annual fund participation rate: not found on the Country Day Fund page (/about/support/country-day-fund).',
    ],
  },

  history: {
    headline:
      'Country Day opened on September 22, 1941, with 18 students. These are the moves and firsts the school marks on its own timeline.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1941' },
            title: 'The school opens',
            text: 'Country Day opens on September 22, 1941, with 18 students in a home on Morehead St. Founding headmaster Dr. Thomas Burton leads it until 1945.',
          },
          {
            chip: { year: '1951' },
            title: 'A financial aid commitment',
            text: 'The school announces plans “to offer financial aid to at least 20 percent of its students.”',
          },
          {
            chip: { year: '1951' },
            title: 'French from preschool',
            text: 'French is offered from preschool through grade nine.',
          },
          {
            chip: { year: '1960' },
            title: 'The Cannon Campus opens',
            text: 'The school moves to its current Cannon Campus on Carmel Road, with six buildings.',
          },
          {
            chip: { year: '1962' },
            title: 'The first graduating class',
            text: 'Country Day graduates its first seniors, “a class of just 15 students.”',
          },
          {
            chip: { year: '1968' },
            title: 'The campus doubles',
            text: 'The school buys 30 more acres and adds buildings from 1972 to 1992.',
          },
          {
            chip: { year: '1980' },
            title: 'Merger with Carmel Academy',
            text: 'The merger adds the Green Rea campus and its teachers to the Middle School.',
          },
          {
            chip: { year: '1980' },
            title: 'The Buccaneers',
            text: 'The school becomes the Buccaneers, in green and gold.',
          },
          { chip: { year: '1980' }, title: 'Before- and after-school care begins' },
          {
            chip: { year: '1982' },
            title: 'English as a Second Language',
            text: 'The program draws 75 international students in its first two years.',
          },
          { chip: { year: '1987' }, title: 'Sports medicine on campus' },
          { chip: { year: '1988' }, title: 'The International Studies Program begins' },
          {
            chip: { year: '1992' },
            title: 'The IB Diploma Program begins',
            text: 'Country Day starts offering the International Baccalaureate (IB) Diploma Program, a two-year course of study for grades 11 and 12.',
          },
          {
            chip: { year: '2009' },
            title: 'A new Head of School',
            text: 'Mark Reed becomes the 11th Head of School and serves until 2021. During his tenure the school raised $92.5 million over five years, added 72,000 square feet in five new buildings, and grew its endowment to more than $50 million.',
          },
          {
            chip: { year: '2018' },
            title: 'Two new buildings',
            text: 'The Purdy Center for Science and Mathematics and the Hance Lower School Learning Center open.',
          },
          { chip: { year: '2020' }, title: 'The Belk Upper School Learning Center opens' },
          { chip: { year: '2022' }, title: 'Our Farm becomes an outdoor learning lab' },
          {
            chip: { year: '2025' },
            title: 'A new Head of School',
            text: 'Dr. Tara Christie Kinsey becomes the school’s 13th Head of School.',
          },
          {
            chip: { year: '2026' },
            title: 'The Bold Visionary Plan',
            text: 'In its 85th year, the Board of Trustees approves a new plan for the next five to ten years.',
          },
        ],
      },
      {
        heading: 'Heads of School',
        entries: [
          { chip: { year: '1941–45' }, title: 'Thomas C. Burton' },
          { chip: { year: '1945–48' }, title: 'Nar Warren Taylor', text: 'Led a school of 56 students.' },
          { chip: { year: '1948–50' }, title: 'Thomas Stapleton' },
          { chip: { year: '1950–1955' }, title: 'Robert Booker' },
          { chip: { year: '1955–1969' }, title: 'David Howe' },
          { chip: { year: '1969–1973' }, title: 'Emerson Johnson' },
          { chip: { year: '1973–1977' }, title: 'William Pfeifer' },
          { chip: { year: '1977–1978' }, title: 'Mark Hagerman', text: 'Interim Head of School.' },
          { chip: { year: '1978–1986' }, title: 'Horton Reed' },
          { chip: { year: '1986–1992' }, title: 'Robert Johnston' },
          { chip: { year: '1992–2009' }, title: 'Margaret Gragg' },
          { chip: { year: '2009–2021' }, title: 'Mark Reed' },
          { chip: { year: '2021–2022' }, title: 'David Mancos', text: 'Interim Head of School.' },
          { chip: { year: '2022–2023' }, title: 'Marcel Gauthier' },
          { chip: { year: '2023–2025' }, title: 'David Mancos', text: 'Interim Head of School.' },
          { chip: { year: '2025–' }, title: 'Dr. Tara Christie Kinsey', text: 'Since July 1, 2025.' },
        ],
      },
      {
        heading: 'Seal, motto and colors',
        entries: [
          {
            chip: { word: 'motto' },
            title: '“Fortitudine Ac Pietate”',
            text: 'Latin for “With Courage and Reverence.”',
          },
          {
            chip: { word: 'colors' },
            title: 'Green and gold',
            text: 'The mascot is the Buccaneer (Bucs).',
          },
          {
            chip: { word: 'seal' },
            title: 'The acorn',
            text: 'The school seal, first adopted in 1960, has always kept an acorn. The school says it stands for the patience needed to reach goals over a long time.',
          },
        ],
      },
    ],
    sources: [HISTORY, HEADS, PLAN, ABOUT],
    verify: [
      'Timeline entries naming a student or former student are left out. So are the 1959 mascot and the 1950 and 1973 posts, whose dates disagree with their own text.',
      'Klein Aquatic Center and Harris Performance Gym: the school timeline dates them 2021, while the Sports card prints 2022 (its research has October 2022 as better attested). Left out of History so the page states one year; Sports covers the build.',
      'Heads of School: 13 heads plus three interim terms (two by the same person); chips copied as P3 prints them (both 1941–45 and 1950–1955 forms).',
    ],
  },

  ask: {
    headline: 'Questions the school’s own pages leave open, to bring to a tour or an admissions call.',
    questions: [
      'Who counts as faculty in the 8:1 ratio: classroom teachers only, or all teaching staff?',
      'What is the average class size in the Lower, Middle and Upper School?',
      'How many students are in the Lower School and the Middle School?',
      'What share of Lower and Middle School faculty hold advanced degrees?',
      'How many years has the average teacher taught at Country Day?',
      'Which year does the 98% re-enrollment rate cover, and is it the same in every division?',
    ],
    asOf: 'December 14, 2026',
  },
}
