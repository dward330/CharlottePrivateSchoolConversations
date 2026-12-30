// Hickory Grove Christian School — School at a Glance.
//
// Every fact is from the school's own pages and its 2026–27 High School
// Profile, read 2026-12-23 in Claude in Chrome and re-verified the same day
// (52 exact strings on 19 pages). The full record, every quote with its URL
// (H1–H25), the facts the school states two ways and the facts it does not
// state are in
// source-material/school-at-a-glance/hickory-grove-christian/
//   Hickory Grove Christian - School at a Glance - Official Site Research.md
//
// The site reads cleanly in Chrome with get_page_text; the Early Education
// Center pages hold their facts in accordion panels (read textContent).
//
// NO FINANCES CARD (user, 2026-12-23, "Omit the card"). The school is a
// ministry of Hickory Grove Baptist Church, which files no Form 990
// (ProPublica finds none), and the site publishes no budget, endowment, annual
// fund or giving total. Its only finance figure, the $10,000 Legacy
// Sponsorship, is a sponsorship price, not the school's finances. Hickory
// Grove is the first school with four cards. Do not add the card back unless
// the school publishes its finances.
//
// Two tiles are authored without words, because a tile value is translated
// only when it is one whole word (WORDED_VALUES in scripts/i18n_fields.mjs):
// "approximately 850" is `~850`, and "68th" is `68` with "percentile" in the
// label. Their backing cells use the same figures.
//
// Kept out on purpose: every student's and graduate's name (the Alumni pages
// list graduates on staff); the AP course count and pass rate, scholarship
// offers and college acceptances (College Support and Course Offerings); team,
// sport and title counts (Sports); the federal tax credit, the Scholarship
// Fund and tuition (Financial Aid & Tuition, Admissions); Bible-verse,
// Bible-year and chapel counts (Faith & Spiritual Life); the Early Education
// Center's tuition and hours; the AAA Booster Club board; and the Legacy
// Sponsorship.
//
// Restated from other areas, and they must match (registered in
// scripts/data_dependents.json): College Support's 287 high school students;
// Faith & Spiritual Life's "a ministry of Hickory Grove Baptist Church" that
// the church started in 1995, the Cognia and ACSI dual accreditation, the
// vision and mission quotes, and Clint Pressley as Senior Pastor and Advisory
// Board member; Sports' NCISAA and Metrolina Athletic Conference; Learning
// Support's Dr. Mildred Similton, Administrator for Student Services; and
// Admissions' 2013 start of the International Student Program (a source
// label).
//
// `colors` are the pair Hickory Grove's Faith & Spiritual Life section already
// uses: the brand navy #14396e (src/data/brands.ts) and gold #c5b358.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.hgchristian.org'
const src = (label: string, path: string): Source => ({
  label: `hgchristian.org — ${label}`,
  url: `${BASE}${path}`,
})

const HOME = src('Home', '/')
const ABOUT = src('About Us (Head of School welcome)', '/about-us-home')
const ACCREDITATION = src('Accreditation', '/accreditation')
const ADVISORY = src('Advisory Board', '/advisory-board')
const EMPLOYMENT = src('Employment Opportunities', '/employment-opportunities')
const ADMISSIONS = src('Admissions', '/admissions-home')
const BELIEFS = src('Our Beliefs', '/our-beliefs')
const ESOS = src('Expected Student Outcomes', '/esos')
const ELEMENTARY = src('Elementary School', '/elementary-school-home')
const MIDDLE = src('Middle School', '/middle-school-home')
const HIGH = src('High School (links the profile)', '/high-school-home')
const EEC = src('Early Education Center', '/early-education-center-home')
const HARRIS_EEC = src('Early Education Center, Harris Campus', '/harris-campus-home')
const MALLARD_EEC = src('Early Education Center, Mallard Creek Campus', '/mallard-creek-campus')
const CONTACT = src('Contact Us/Location', '/contact-us-location')
const ISP = src('International Student Program', '/international-program-home')
const ATHLETICS = src('Athletics', '/athletics-home')
const STAFF = src('Our Staff', '/our-staff')
const PROFILE: Source = {
  label: 'hgchristian.org — 2026–27 High School Profile (PDF, linked from the High School page)',
  url: 'https://resources.finalsite.net/images/v1790771210/hgchristianorg/l6paia83bjrvwh9kpm20/2026-2027SchoolProfile.pdf',
}

export const hickoryGroveChristian: SchoolGlanceProgram = {
  colors: { brand: '#14396e', gold: '#c5b358' },
  stats: [
    { value: '~850', label: 'students enrolled', note: 'an approximate count from the school' },
    { value: '1995', label: 'year founded', note: 'started by Hickory Grove Baptist Church' },
    { value: '16-18', label: 'students per class', note: 'the Middle School average' },
    { value: '68', label: 'percentile in MAP math', note: 'the school’s average on the MAP math test' },
  ],

  // The school publishes no student-to-teacher ratio.
  numbers: { students: 850, perTeacher: null },

  size: {
    headline:
      'Hickory Grove has about 850 students and teaches transitional kindergarten through grade 12. It also runs an Early Education Center on two campuses.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '~850',
        text: 'An approximate count, from the school’s employment page.',
      },
      {
        icon: 'users',
        title: 'High School students',
        value: '287',
        text: 'Students in grades 9–12, from the school’s 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Middle School students',
        value: '204',
        text: 'From the Middle School page.',
      },
      {
        icon: 'users',
        title: 'Elementary School students',
        status: 'notStated',
        text: 'The school does not publish enrollment for transitional kindergarten through grade 5.',
      },
      {
        icon: 'chart',
        title: 'Students per teacher',
        status: 'notStated',
        text: 'The school does not publish a student-to-teacher ratio.',
      },
      {
        icon: 'monitor',
        title: 'Middle School class size',
        value: '16-18',
        text: 'Students per class on average, from the Middle School page.',
      },
      {
        icon: 'monitor',
        title: 'Elementary and High School class size',
        status: 'notStated',
        text: 'The school gives no class size for these grades.',
      },
      {
        icon: 'bars',
        title: 'MAP math percentile',
        value: '68',
        text: 'The school’s average in math on MAP, a standardized test, from its home page.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'TK–12',
        text: 'A ministry of Hickory Grove Baptist Church since 1995.',
      },
      {
        icon: 'pin',
        title: 'Early Education Center',
        value: '2 campuses',
        text: 'Full-day childcare from infants at the Harris Campus, and a half-day preschool for 2s to 4s at Mallard Creek. The state licenses the center.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        status: 'notStated',
        text: 'The main campus is at 7200 E. WT Harris Blvd. in Charlotte. The school does not give its size.',
      },
      {
        icon: 'users',
        title: 'Students of color',
        value: '60%',
        text: 'Their share of high school students, from the 2026–27 profile.',
      },
      {
        icon: 'globe',
        title: 'International students',
        value: '3',
        text: 'High school students from Myanmar, South Korea and Vietnam, from the 2026–27 profile.',
      },
      {
        icon: 'globe',
        title: 'Bilingual students',
        value: '152',
        text: 'Students from kindergarten through grade 10, from the home page.',
      },
      {
        icon: 'globe',
        title: 'Elementary bilingual students',
        value: '110',
        text: 'From the Elementary School page.',
      },
      {
        icon: 'globe',
        title: 'Middle School bilingual students',
        value: '31',
        text: 'Students in the Middle School’s Spanish Immersion program.',
      },
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        status: 'notStated',
        text: 'The school does not publish how many students return each year.',
      },
    ],
    sources: [
      EMPLOYMENT,
      PROFILE,
      HIGH,
      MIDDLE,
      ELEMENTARY,
      HOME,
      ADMISSIONS,
      ABOUT,
      EEC,
      HARRIS_EEC,
      MALLARD_EEC,
      CONTACT,
    ],
    verify: [
      'No Finances card (user, 2026-12-23): the site publishes no budget, endowment, annual fund or giving total, and the church ministry files no Form 990 (ProPublica finds none). Its only finance figure, the $10,000 Legacy Sponsorship, is a sponsorship price. Do not add the card back unless the school publishes its finances.',
      'The Employment page says “approximately 850 students” with no year and no grade span; written ~850 so the tile reads the same in every locale. TK-12 comes from the same page’s line about teaching positions, so the count is not tied to a span, and the page does not say whether Early Education Center children are counted.',
      'The home page prints “68th / Percentile MAP math average, well above national benchmarks.” Written 68 with “percentile” in the label; the benchmark claim is left out.',
      'The 152 runs from kindergarten through grade 10, so it is more than the 110 + 31 shown for the two lower divisions; no total is computed.',
      'The Middle School page gives no grade span, so none is printed. The home page says only “Small classes”.',
      'The staff directory says “118 results available”; that counts every staff listing, not teachers.',
      'The license sentence is on the Harris Campus page: “Hickory Grove Early Education Center is licensed by the North Carolina Division of Child Development and Early Education.”',
    ],
  },

  faculty: {
    headline: 'The Middle School has 20 teachers, and its classes average 16-18 students.',
    cells: [
      {
        icon: 'users',
        title: 'Middle School teachers',
        value: '20',
        text: 'From the Middle School page.',
      },
      {
        icon: 'users',
        title: 'Faculty',
        status: 'notStated',
        text: 'The school does not publish how many teachers it has in all.',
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
    sources: [MIDDLE, EMPLOYMENT, STAFF],
    verify: [
      'The Alumni at HG page lists graduates who work at the school, with no count; none was made (a count would be ours, not the school’s).',
    ],
  },

  governance: {
    headline:
      'Cognia and the Association of Christian Schools International accredit Hickory Grove. Dr. Jimmie Quesinberry is Head of School, and an Advisory Board counsels the school and the church’s Senior Pastor.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Cognia',
            text: 'Accredits the elementary, middle and high schools.',
          },
          {
            chip: { word: 'accredited' },
            title: 'Association of Christian Schools International',
            text: 'ACSI, a Christian school association that also accredits schools. The school holds both accreditations.',
          },
          {
            chip: { word: 'member' },
            title: 'NCISAA and the Metrolina Athletic Conference',
            text: 'The athletic associations its middle and high school teams belong to.',
          },
          {
            chip: { word: 'leader' },
            title: 'Clint Pressley, Senior Pastor, Hickory Grove Baptist Church',
            text: 'The school is a ministry of the church, which started it in 1995.',
          },
          {
            chip: { word: 'head' },
            title: 'Dr. Jimmie Quesinberry, Head of School',
            text: 'Also a member of the Advisory Board.',
          },
          {
            chip: { word: 'board' },
            title: 'Advisory Board',
            href: ADVISORY.url,
            text: 'Advises the school and the church’s Senior Pastor, and reviews the school’s vision and values against its mission. Members: Clint Pressley, Steve Adams, Richard Jennings, Brooke Hunter, Dr. Paul Kim, Tiffany Morrison, Kyle Scarlett and Dr. Jimmie Quesinberry.',
            muted: 'Associate members: René Toadvine, Tommy Abernathy, Jay Manning and Craig Duet.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division principals',
            text: 'Lori Cheuvront leads the Elementary School, Amy Weddine the Middle School and Adam Hamilton the High School.',
          },
          {
            chip: { word: 'leader' },
            title: 'Directors',
            text: 'Tracey Bennett leads Counseling, Dr. Mildred Similton Student Services, Sheila Chaney Admissions and the International Student Program, and Jim Rhodes Athletics.',
          },
          {
            chip: { word: 'leader' },
            title: 'Early Education Center',
            text: 'Brittany Balser and Shannon Wagner co-direct the Harris Campus, and Kayla Jaynes directs Mallard Creek.',
          },
          {
            chip: { word: 'mission' },
            title: 'Vision',
            href: BELIEFS.url,
            text: '“To know Christ and to make Him known through Christian education.”',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“Hickory Grove Christian School disciples students through a biblical worldview, forming them in academics, athletics, and arts to be committed to God, connected to the mission, and wise in Christ, that they may know Him and make Him known.”',
          },
          {
            chip: { word: 'mission' },
            title: 'Expected Student Outcomes',
            href: ESOS.url,
            text: 'Committed to God, Connected to the Mission and Wise in Christ.',
          },
        ],
      },
    ],
    sources: [
      ACCREDITATION,
      ATHLETICS,
      PROFILE,
      ABOUT,
      ADVISORY,
      ELEMENTARY,
      MIDDLE,
      HIGH,
      ADMISSIONS,
      EEC,
      BELIEFS,
      ESOS,
    ],
    verify: [
      'The Head of School’s start date is not published, and no past heads are named.',
      'The mission is printed in three wordings (see Faith & Spiritual Life’s verify note); this card uses the /our-beliefs wording, as Faith does.',
      'Directors’ titles are from the 2026–27 profile masthead: Director of Counseling; Administrator for Student Services; Director of Admissions & International Student Program; Director of Athletics.',
    ],
  },

  history: {
    headline:
      'Hickory Grove Baptist Church started the school in 1995 with three grades. Its International Student Program began in 2013.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1995' },
            title: 'The school opens',
            text: 'Hickory Grove Baptist Church starts it for kindergarten, 1st and 2nd grades. It now serves transitional kindergarten through grade 12.',
          },
          {
            chip: { year: '2013' },
            title: 'International Student Program',
            href: ISP.url,
            text: 'It begins with students from China. Students have since come from Vietnam, South Korea, France, the Ivory Coast, Ecuador, Brazil, Myanmar, England, Congo, Bosnia, Jamaica, the Bahamas and Germany.',
          },
        ],
      },
    ],
    sources: [ADMISSIONS, PROFILE, ISP, HOME, EEC],
    verify: [
      'The site has no history page; a sweep of every site-map page found no other dated milestone about the school. The first graduating class, the high school’s opening year and the Early Education Center’s start are not published.',
      '“For 30 years” (home) and “over 30 years” (Early Education Center) agree with 1995.',
      'The countries are listed, not counted; no count is printed.',
    ],
  },
}
