// SouthLake Christian Academy — School at a Glance.
//
// Every fact is from the school's own live pages and its own current documents,
// read 2026-12-27 in Claude in Chrome (the site answers a scripted fetch with
// HTTP 403) and re-opened the same day. The documents are the 2026–27 New
// Family Guide (a flipbook on the school's New Family Guide page, published
// Aug 10, 2026) and the Parent-Student Handbook 2026–2027. The full record,
// every quote with its URL (G1–G17), the facts the school states two ways and
// the facts it does not state are in
// source-material/school-at-a-glance/southlake-christian/
//   SouthLake Christian Academy - School at a Glance - Official Site Research.md
//
// FOUR CARDS, NOT FIVE. There is no Finances card: the site publishes no
// endowment, budget, annual-fund total or giving figure, and the school files
// no Form 990 (ProPublica: "not required to submit tax filings because the IRS
// designates it as a religious organization"; EIN 37-2081154). A card whose
// cells would all be NOT STATED is omitted. Do not add it back unless the
// school publishes its finances.
//
// THE 2025–26 SCHOOL PROFILE IS LAST YEAR'S DOCUMENT. Its 711 students, 235
// Upper School students, 15:1 ratio, 40 acres and six counties are not printed
// as current figures. It also names Becky Makla as Acting Head; the live
// Leadership Team page names Scott Dillon, and the live page wins.
//
// Kept out on purpose: every student's and graduate's name (the Alumni page),
// the Head of School's family details, the statement of faith (it belongs to
// the Faith & Spiritual Life follow-up and was not read into the record), the
// bank details on the Giving page, any dress-code text, and the school's 2010
// volleyball state title (a Sports matter).
//
// HIDDEN PAGE TEXT IS NOT A SOURCE. The Lower, Middle and Upper School pages each
// carry a block of older text their own stylesheet never displays (`.nav-sub`).
// `textContent` reads it, a visitor cannot. Two facts that sat only there were
// taken off this file on 2026-12-27: an Upper School average class of 18 with
// math classes of 12, and a count of ten in the first graduating class. The year
// of that class stays: the New Family Guide says “by 2003”.
//
// Restated from other areas, and they must match: the school-day end times
// (2:30, 2:45 and 3:10 p.m.) that After School's Coverage Map prints, and the
// 225+ Upper School students if College Support prints an enrollment, and the
// two Upper School class-section ceilings (18 on the Upper School page, 24 in
// the Admissions FAQ) that College Support also prints.
//
// `colors` are the school's own theme colors: southlakechristian.org's
// stylesheet sets --primary-color #25205a (navy) and --secondary-color #c2972f
// (gold), read in Claude in Chrome on 2026-12-27. Its third color, a red
// (#b61f26), is not used here.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.southlakechristian.org'
const src = (label: string, path: string): Source => ({
  label: `southlakechristian.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const FAST_FACTS = src('Fast Facts', '/about-us/fast-facts')
const ABOUT = src('About Us (history, student population, total staff)', '/about-us')
const HOME = src('Homepage (By the Numbers)', '/')
const LEADERSHIP = src('Leadership Team', '/about-us/executive-administration-team')
const HEAD_WELCOME = src('Head of School Welcome', '/about-us/head-of-school-welcome')
const WHO_WE_ARE = src('Who We Are (mission, vision, core values)', '/about-us/mission-values')
const FAQ = src('Admissions FAQ', '/admissions/frequently-asked-questions')
const LOWER = src('Lower School (JK–4)', '/academics/lower-school')
const MIDDLE = src('Middle School (5–8)', '/academics/middle-school')
const UPPER = src('Upper School (9–12)', '/academics/upper-school')
const VISIT = src('Visit SLCA (address)', '/admissions/visit')
const GUIDE = src('2026–27 New Family Guide (flipbook)', '/admissions/new-family-guide')
const PROFILE = src(
  '2025–26 School Profile (PDF, linked from Fast Facts)',
  '/fs/resource-manager/view/ea5adcc7-d366-41d7-bbcb-82b83731c16e',
)
const HANDBOOK = src(
  'Parent-Student Handbook 2026–2027 (PDF)',
  '/fs/resource-manager/view/65868c0d-58cc-4c11-86c3-aa4a24da8950',
)
const US_GUIDE = src(
  '2024–25 Upper School Curriculum Guide (PDF, linked from the Upper School page)',
  '/fs/resource-manager/view/d3394354-5232-473c-a5cf-9386cabc5860',
)
const QUICK_FACTS = src(
  'Upper School Quick Facts (PDF, linked from the Upper School page)',
  '/fs/resource-manager/view/8bf0f52a-c6b9-4a7d-854c-47503468bd19',
)

export const southlakeChristian: SchoolGlanceProgram = {
  colors: { brand: '#25205a', gold: '#c2972f' },
  stats: [
    { value: '705', label: 'students enrolled', note: 'junior kindergarten through grade 12' },
    { value: '9:1', label: 'students per teacher', note: 'the school’s average student-to-teacher ratio' },
    { value: '93%', label: 're-enrollment rate', note: 'eligible students who return each year' },
    { value: '1994', label: 'year founded', note: 'opened with 23 students' },
  ],

  numbers: { students: 705, perTeacher: 9 },

  size: {
    headline:
      'SouthLake Christian enrolls 705 students, from junior kindergarten through grade 12, on a 30-acre campus in Huntersville. It gives an average of 9 students per teacher.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '705',
        text: 'From junior kindergarten through grade 12.',
      },
      {
        icon: 'users',
        title: 'Lower School students',
        value: '225+',
        text: 'Students in junior kindergarten through grade 4.',
      },
      {
        icon: 'users',
        title: 'Middle School students',
        value: '195+',
        text: 'Students in grades 5–8.',
      },
      {
        icon: 'users',
        title: 'Upper School students',
        value: '225+',
        text: 'Students in grades 9–12.',
      },
      {
        icon: 'chart',
        title: 'Students per teacher',
        value: '9:1',
        text: 'The school’s average, from its Fast Facts page. Its homepage says 8:1, and its 2025–26 profile says 15:1.',
      },
      {
        icon: 'monitor',
        title: 'Junior kindergarten class size',
        value: '16',
        text: 'Two classes, each limited to 16 children. The school’s admissions FAQ says 14.',
      },
      {
        icon: 'monitor',
        title: 'Kindergarten–grade 4 class size',
        value: '18',
        text: 'Up to 18 in kindergarten, and a target of 18 in grades 1–4. The admissions FAQ says 21 per class.',
      },
      {
        icon: 'monitor',
        title: 'Middle School class size',
        value: '18-20',
        text: 'Most classes average 18-20 students.',
      },
      {
        icon: 'monitor',
        title: 'Upper School class size',
        value: '18',
        text: 'The most students in a class section, from the Upper School page. The school’s admissions FAQ says 24. Both pages say most classes are smaller, and the Upper School Quick Facts sheet gives an average of 14.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'JK–12',
        text: 'A Lower School (JK–4), a Middle School (5–8) and an Upper School (9–12).',
      },
      {
        icon: 'clock',
        title: 'School day',
        value: '8:00–3:10',
        text: 'Grades 6–12. Grades 3–5 finish at 2:45 p.m., and junior kindergarten through grade 2 at 2:30 p.m.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        value: '30 acres',
        text: 'One campus at 13820 Hagers Ferry Road in Huntersville, with three academic buildings, a gym, a field house and a turf field.',
      },
      {
        icon: 'pin',
        title: 'Counties',
        value: '7',
        text: 'Students come from seven counties in the Lake Norman, Denver and Charlotte area.',
      },
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        value: '93%',
        text: 'Eligible students who come back each year.',
      },
      {
        icon: 'globe',
        title: 'Alumni',
        status: 'notStated',
        text: 'The school does not publish how many graduates it has.',
      },
    ],
    note: {
      strong: 'Two adults in the early grades.',
      text: 'Junior kindergarten, kindergarten and grades 1–2 have a teacher and an assistant in each classroom.',
    },
    sources: [FAST_FACTS, ABOUT, HOME, FAQ, LOWER, MIDDLE, UPPER, QUICK_FACTS, GUIDE, PROFILE, VISIT],
    verify: [
      'Enrollment: Fast Facts says 705; About and the homepage say 700+; About’s history paragraph says “more than 650”; the 2025–26 profile says 711. The live Fast Facts figure is printed.',
      'Ratio: 9:1 (Fast Facts), 8:1 (homepage, under a caption about college applications), 15:1 (2025–26 profile). All three are named in the cell because the gap matters to a parent.',
      'Upper School: About says 225+; the 2025–26 profile says 235. If College Support prints an Upper School enrollment, it must agree with this cell or name its own year.',
      'Lower School class sizes: the Lower School page gives 16 (JK), up to 18 (K) and a target of 18 (grades 1–4); the FAQ gives 14 for JK, 21 for K–4 and “limited to 15-20”. Both are in the cells.',
      'Upper School class size: the Upper School page’s own FAQ says the maximum in a class section is 18; the Admissions FAQ says 24; both add “although most classes are smaller”. The Quick Facts sheet says “Average class size is 14 students”. The Upper School page is the more specific one, so 18 is the value and the cell names the other two. College Support prints the same two ceilings.',
      'Not used: a paragraph giving an Upper School average class of 18, math classes of 12 and “as few as 7” in honors and AP. It sits in a block the Lower and Middle School pages never display (older template text, hidden by the site’s own stylesheet). Corrected 2026-12-27 at integration; the cell first printed it.',
      'Campus: the 2026–27 New Family Guide and the live Summer Camps page say 30 acres; the 2025–26 profile says 40. Counties: the guide says seven; the profile says six.',
      'Assistants: the Lower School page says grades 3–4 share one assistant per grade; the FAQ says each 1st–3rd grade class has one. The note stops at grade 2, where both agree.',
      'The school-day end times (2:30, 2:45, 3:10) are also printed by After School’s Coverage Map.',
      'No alumni count is on the Alumni page, the homepage or the guide.',
    ],
  },

  faculty: {
    headline:
      'SouthLake Christian has 150 faculty and staff. Its Lower School page says all teachers are certified through the Association of Christian Schools International.',
    cells: [
      {
        icon: 'users',
        title: 'Faculty and staff',
        value: '150',
        text: 'Teachers and staff together.',
      },
      {
        icon: 'users',
        title: 'Teachers',
        status: 'notStated',
        text: 'The school does not say how many of the 150 are teachers.',
      },
      {
        icon: 'cap',
        title: 'Teacher certification',
        value: 'ACSI',
        text: 'The Lower School page says all teachers are certified through the Association of Christian Schools International (ACSI).',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees',
        status: 'notStated',
        text: 'The school does not publish the share of teachers with an advanced degree.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        value: '12+ years',
        text: 'The average for faculty and staff. The figure comes from the 2024–25 Upper School Curriculum Guide.',
      },
    ],
    sources: [ABOUT, LOWER, PROFILE, US_GUIDE],
    verify: [
      'About: “Total faculty and staff is 150.” The 2025–26 profile: “more than 150 full- and part-time faculty and staff”.',
      'Tenure: the 2024–25 Upper School Curriculum Guide says faculty and staff have “an average tenure of more than 12 years”. It is two years old and the newest edition the school links. The same sentence says “over 100+” faculty and staff, where the About page says 150.',
      'The ACSI sentence sits on the Lower School page (“All of our teachers hold are certified through …”); the page does not say whether it means every division.',
      'The Faculty & Staff directory lists 144 people, with teachers, staff and coaches mixed; it is not a faculty count and is not printed.',
    ],
  },

  governance: {
    headline:
      'Cognia and the Association of Christian Schools International accredit SouthLake Christian. Scott Dillon is Head of School, and the school lists a ten-member Board of Trustees.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Cognia',
            text: 'The school’s 2026–27 New Family Guide describes Cognia as a K–12 division of the Southern Association of Colleges and Schools.',
          },
          {
            chip: { word: 'accredited' },
            title: 'Association of Christian Schools International',
            text: 'A second accreditor (ACSI), named in the same guide.',
          },
          {
            chip: { word: 'member' },
            title: 'Associations',
            text: 'The school belongs to the North Carolina Association of Independent Schools. It also belongs to NACAC and SACAC, two groups for college-admission counselors.',
          },
          {
            chip: { word: 'head' },
            title: 'Scott Dillon, Head of School',
            text: 'He was Head of School at Westminster Catawba Christian School for over 11 years. Before that he spent 19 years at Covenant Day School, as Upper School Principal and founding High School Principal.',
          },
          {
            chip: { word: 'leader' },
            title: 'Chris Jones, Associate Head of School',
          },
          {
            chip: { word: 'leader' },
            title: 'Principals',
            text: 'Dr. Mark Apgar leads the Lower School, Kristin Vance the Middle School and Becky Makla the Upper School.',
          },
          {
            chip: { word: 'leader' },
            title: 'Department leadership',
            text: 'Farrell Boone, Director of Academics & Curriculum · Katy Manson, Director of After the Academics · Joe Haney, Director of Athletics · Danielle Handlogten, Director of Development · MaryAnn Foltz, Director of Fine Arts · Jennifer Ramos, Director of Human Resources · Lisa McConnell, Director of Marketing & Communications · David Bullock, Director of Technology · Brelend Wiggins, Director of Transportation.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees, 2026–27',
            text: 'Tadd Morganti chairs the board, and Ashley Neal is vice chair. The school lists eight more trustees by name.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“SouthLake Christian Academy exists for the sake of God’s glory and mission to proclaim the gospel, educating and discipling the whole person in all aspects of God’s reality.”',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s vision',
            text: '“That Christ may be preeminent in all things (Colossians 1:18).”',
          },
          {
            chip: { word: 'mission' },
            title: 'Core values',
            text: 'Respect, Integrity, Kindness and Joy.',
          },
        ],
      },
    ],
    note: {
      strong: 'Church ties.',
      text: 'Members of SouthLake Presbyterian Church founded the school, and its handbook describes it as affiliated with that church.',
    },
    sources: [GUIDE, PROFILE, FAST_FACTS, LEADERSHIP, HEAD_WELCOME, WHO_WE_ARE, ABOUT, HANDBOOK],
    verify: [
      'Accreditation is named in the 2026–27 New Family Guide (p. 54) and the 2025–26 profile. The live Fast Facts page has an “Accreditation/Affiliation:” line with nothing after it.',
      'The Head of School’s start date is on no page read. The 2025–26 profile names Becky Makla as Acting Head of School; the live Leadership Team page, the Head’s welcome, the guide and the 2026–27 handbook all name Scott Dillon.',
      'Scott Dillon’s earlier posts are from the New Family Guide (p. 5). Its family details are left out.',
      'The Leadership Team page also lists Melissa York under Department Leadership with “FACTS - Student Information Systems”, which is a system and not a title, so that entry is left out.',
      'Mission wording: Who We Are says “… mission to proclaim the gospel, educating …”; the Head’s welcome, the guide and the handbook say “… mission; proclaiming the gospel, educating …”. The mission page’s wording is printed.',
      'The statement of faith on Who We Are was not read into the record; it belongs to the Faith & Spiritual Life follow-up.',
      'If College Support prints the school’s memberships, they must match this entry (Cognia, ACSI, NACAC, SACAC from the profile; NCAIS from the guide).',
    ],
  },

  history: {
    headline:
      'SouthLake Christian opened in the fall of 1994 with 23 students and three teachers, in rented rooms at a Huntersville church. It added grade levels through the late 1990s and early 2000s.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1994' },
            title: 'The school opens',
            text: 'Members of SouthLake Presbyterian Church found it. It opens in the fall in rented rooms at Huntersville First Baptist Church, with 23 students and three teachers. Classes are combined from kindergarten through fourth grade, and Debbie Hix is the volunteer principal.',
          },
        ],
      },
      {
        entries: [
          {
            chip: { year: '2003' },
            title: 'The first graduates',
            text: 'By 2003 the school has graduated its first senior class.',
          },
        ],
      },
      {
        heading: 'Colors and mascot',
        entries: [
          {
            chip: { word: 'colors' },
            title: 'Navy and gold',
            text: 'The mascot is Eddie the Eagle.',
          },
        ],
      },
    ],
    note: {
      strong: 'The growth years.',
      text: 'Through the late 1990s and early 2000s the school added grade levels and built the Wilcox Center. It also started football, volleyball and cheerleading, and formed its Parent-Teacher Fellowship.',
    },
    sources: [ABOUT, GUIDE, FAST_FACTS],
    verify: [
      'About: “opened in the fall of 1994 with 23 students, three teachers in combined classes that included kindergarten through fourth grade and a voluntary principal, Debbie Hix”. The New Family Guide (p. 8) tells the same story and adds the growth years; it gives no year for the Wilcox Center or the move to Hagers Ferry Road.',
      'Not printed: “Class of 2003, 10 students, became the first to graduate”. The line sits only in a block the Upper School page never displays (older template text), so the class size of ten is a lead. The year rests on the New Family Guide (p. 8): “By 2003, SouthLake Christian graduated its first senior class”.',
      'The guide dates the school’s first state title (volleyball) to 2010. Sports prints it as the school’s own claim, because the NCISAA’s online archive starts in 2015–16.',
      'The guide also mentions mission work in Peru, with no date; left out.',
    ],
  },
}
