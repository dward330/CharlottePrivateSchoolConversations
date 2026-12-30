// Cannon School — School at a Glance.
//
// Every fact is from the school's own pages and one of its own current
// documents, read 2026-12-16 in Claude in Chrome (the site answers a scripted
// fetch with a Cloudflare challenge, so each page was fetched same-origin inside
// a cannonschool.org tab) and re-verified the same day. The document is the
// 2026–27 Profile (revision R9, created 2026-12-09), linked from the live
// Information for College Representatives page. The homepage's fast-fact
// figures sit in the Finalsite element headings (`section.fsElement > header
// h2`), and the History timeline's years and texts were paired from the live
// accordion (`section.fsPanel`). Two figures, the endowment and the net assets,
// are from the school's own Form 990 (federal tax return), read on ProPublica
// Nonprofit Explorer: the secondary source for financials the school's site
// does not publish (user, 2026-12-15). The full record, every quote with its
// URL (K1–K26), the facts the school states two ways and the facts it does not
// state are in
// source-material/school-at-a-glance/cannon/
//   Cannon School - School at a Glance - Official Site Research.md
//
// Kept out on purpose: every student's and graduate's name (the news stories,
// the Gratitude Report's donor lists, the alumni board and the Distinguished
// Alumni Award recipients carry some), staff emails, the Gratitude story's
// comparison of alumni giving with other schools, endowed funds and a reading
// garden named for people whose role the site does not state, the 990's
// revenue and expenses (Financial Aid & Tuition's research records them), any
// debt or liability figure (user, 2026-12-16), the 990's non-financial figures
// (employees, volunteers, board size, "founded in 1968"), and the 2025–26
// "Cannon At A Glance" fact sheet, a prior-year document (its class sizes stay
// a lead; user, 2026-12-16).
//
// Restated from other areas, and they must match (registered in
// scripts/data_dependents.json): the 421 Upper School students and the SAIS
// accreditation with the ACCIS, CSEE, NAIS, NCAIS, NACAC and SACAC memberships
// (College Support); the Cindric Performing Arts Center's 2014 opening (The
// Arts); and the 65-acre campus (Summer Programs).
//
// `colors` are the pair Cannon's Learning Support section already uses, maroon
// #87212e and gold #e39e25. cannonschool.org paints the maroon, rgb(135, 33,
// 46), on its headings, its homepage fast-fact figures and its Search button,
// and the gold, rgb(227, 158, 37), on its yellow callout cards, its utility-nav
// hover and a button style in its theme CSS: read in Claude in Chrome on
// 2026-12-16. src/data/brands.ts has a close badge maroon, #8a2433.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.cannonschool.org'
const src = (label: string, path: string): Source => ({
  label: `cannonschool.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const HOME = src('Homepage (fast facts)', '/')
const ABOUT = src('About', '/about')
const HISTORY = src('Our Campus & History', '/about/history')
const LEADERSHIP = src('Leadership & Boards', '/about/leadership-and-boards')
const HEAD_MESSAGE = src('Head of School Message', '/about/head-of-school')
const NIXON = src(
  'News: Dr. Regina Nixon Named Assistant Head of School',
  '/news-and-stories/in-the-news-details/~board/cannon-news-cougar-news-internal-sources/post/dr-regina-nixon-named-assistant-head-of-school',
)
const FIRST_GRADE = src('First Grade', '/academics/lower-school/first-grade')
const SECOND_GRADE = src('Second Grade', '/academics/lower-school/second-grade')
const CANNON_FUND = src('The Cannon Fund', '/support-cannon/the-cannon-fund')
const FLOURISHING = src('A Flourishing Future', '/support-cannon/a-flourishing-future')
const GRATITUDE_STORY = src(
  'News: Gratitude Report Celebrates a Community Investing in Cannon’s Future',
  '/cannon-school-news/details/~board/cannon-news-cougar-news-internal-sources/post/gratitude-report-celebrates-a-community-investing-in-cannons-future',
)
const GRATITUDE = src('2025–26 Gratitude Report', '/support-cannon/gratitude-report')
const ENDOWMENT = src('Endowment', '/support-cannon/endowment')
const ARTS_FACILITIES = src('Arts Facilities', '/arts/facilities')
const COMPLETION = src(
  'News: Cannon School Celebrates Completion of Upper School Expansion and Renovation',
  '/cannon-school-news/details/~board/cannon-news-cougar-news-internal-sources/post/cannon-school-celebrates-completion-of-upper-school-expansion-and-renovation',
)
const CAMPAIGN_LAUNCH = src(
  'News: Cannon School Announces A Flourishing Future Capital Campaign',
  '/cannon-school-news/details/~board/cannon-news-cougar-news-internal-sources/post/cannon-school-announces-a-flourishing-future-capital-campaign',
)
const COLLEGE_REPS = src(
  'Information for College Representatives (links the profile)',
  '/academics/college-counseling/information-for-college-representatives',
)
const PROFILE: Source = {
  label: 'cannonschool.org — 2026–27 Profile (PDF)',
  url: 'https://resources.finalsite.net/images/v1796851491/cannonschoolorg/teszeousb1hhjiwgiz50/2026-2027_Student_Profile_R8_.pdf',
}
const TAX: Source = {
  label: 'Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)',
  url: 'https://projects.propublica.org/nonprofits/organizations/560935064/202611289349301221/full',
}

export const cannon: SchoolGlanceProgram = {
  colors: { brand: '#87212e', gold: '#e39e25' },
  stats: [
    { value: '1,057', label: 'students enrolled', note: 'junior kindergarten through grade 12' },
    { value: '13:1', label: 'students per instructor', note: 'the school’s student-to-instructor ratio' },
    { value: '2,000+', label: 'alumni', note: 'Cannon’s graduates' },
    { value: '1969', label: 'year founded', note: 'opened as Cabarrus Academy' },
  ],

  numbers: { students: 1057, perTeacher: 13, ratioOf: 'instructor' },

  size: {
    headline:
      'Cannon enrolls 1,057 students, from junior kindergarten through grade 12, on a 65-acre campus in Concord. It has 13 students per instructor.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '1,057',
        text: 'Junior kindergarten through grade 12, from the school’s homepage.',
      },
      {
        icon: 'users',
        title: 'Upper School students',
        value: '421',
        text: 'Students in grades 9–12, from the school’s 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Lower and Middle School students',
        status: 'notStated',
        text: 'The school does not give enrollment for junior kindergarten through grade 8.',
      },
      {
        icon: 'chart',
        title: 'Students per instructor',
        value: '13:1',
        text: 'The school’s student-to-instructor ratio, from its homepage. This is not the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size',
        status: 'notStated',
        text: 'The school’s pages do not give a class size.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'JrK–12',
        text: 'Junior kindergarten through grade 12, in a Lower, Middle and Upper School.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        value: '65 acres',
        text: 'One campus at 5801 Poplar Tent Road in Concord, its home since 1994.',
      },
      {
        icon: 'pin',
        title: 'ZIP codes',
        value: '46',
        text: 'Families come from 46 ZIP codes, from Charlotte, Concord and Salisbury to the Lake Norman towns.',
      },
      {
        icon: 'users',
        title: 'Students of color',
        value: '35.5%',
        text: 'From the school’s 2026–27 profile.',
      },
      {
        icon: 'pin',
        title: 'Bus routes',
        value: '14',
        text: 'Routes with nearly 40 hub stops, from Mooresville to south Charlotte.',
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
        value: '2,000+',
        text: 'More than 2,000 graduates, from the Head of School’s message.',
      },
    ],
    note: {
      strong: 'Two adults in early grades.',
      text: 'First and second grade homerooms have a lead teacher and a full-time assistant.',
    },
    sources: [HOME, PROFILE, COLLEGE_REPS, ABOUT, HISTORY, HEAD_MESSAGE, FIRST_GRADE, SECOND_GRADE],
    verify: [
      'Enrollment: the homepage says 1,057; the profile’s revision R9 (created 2026-12-09) says 1,055; History says “over 1,050”. Two students, not parent-facing; the live page wins.',
      'Bus routes: the homepage says 14; the Transportation page says “a dozen”.',
      '13:1 is the homepage’s “student to instructor ratio”; “instructor” is not defined.',
      'The About page’s “By the Numbers” tiles show their figures as images with no text; the homepage’s text fast facts are used.',
      'Upper School students (421) is also printed by College Support.',
    ],
  },

  faculty: {
    headline:
      'Of Cannon’s faculty, 85% hold an advanced degree. The Upper School has 59 full-time faculty, and 83% of them hold one. The school does not say how many teachers it has in all.',
    cells: [
      {
        icon: 'cap',
        title: 'Advanced degrees',
        value: '85%',
        text: 'Faculty who hold an advanced degree, from the school’s homepage.',
      },
      {
        icon: 'users',
        title: 'Full-time faculty, Upper School',
        value: '59',
        text: 'Full-time faculty in grades 9–12, from the 2026–27 profile.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees, Upper School',
        value: '83%',
        text: 'The share of those 59 with an advanced degree.',
      },
      {
        icon: 'users',
        title: 'Teachers',
        status: 'notStated',
        text: 'The school does not say how many teachers it has across all grades.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not give average tenure or years of experience.',
      },
    ],
    note: {
      strong: 'Funds for teachers.',
      text: 'Three endowed funds support teachers’ growth. One, the Helfrich Family Endowment, started the Helfrich Catalyst Fellowship for faculty innovation.',
    },
    sources: [HOME, PROFILE, COLLEGE_REPS, ENDOWMENT, GRATITUDE],
    verify: [
      'The directory’s “204 constituents” mixes faculty, staff and coaches; it is not a faculty count and is not printed.',
      '85% (homepage) does not say which faculty it counts; 83% is the profile’s share of the 59 full-time Upper School faculty.',
      'Two of the three faculty-development funds are not named on the card: one is named for a person whose role the site does not state.',
    ],
  },

  governance: {
    headline:
      'The Southern Association of Independent Schools accredits Cannon. Mike Drew has led it since July 2024, and a Board of Trustees governs it.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Independent Schools',
            text: 'An accrediting body for independent schools in the South (SAIS), named in the school’s 2026–27 profile.',
          },
          {
            chip: { word: 'member' },
            title: 'Associations',
            text: 'ACCIS, CSEE, NAIS, NCAIS, NACAC and SACAC, as listed in its 2026–27 profile.',
          },
          {
            chip: { word: 'head' },
            title: 'Mike Drew, Head of School',
            text: 'Head of School since July 1, 2024, the school’s eighth. He was Associate Head of School and Middle School Head at The Bolles School.',
          },
          {
            chip: { word: 'leader' },
            title: 'Dr. Regina Nixon, Assistant Head of School',
            text: 'A new role that supports schoolwide planning. She remains Head of Lower School, and joined Cannon in 2020.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division heads',
            text: 'Dr. Regina Nixon leads the Lower School, Joe Trojan the Middle School and Rishi Raghunathan the Upper School.',
          },
          {
            chip: { word: 'leader' },
            title: 'Leadership Team',
            text: 'Whit Brown, Chief Financial and Operations Officer · Bill Diskin, Director of Enrollment Management · Amy Hunt, Chief Advancement Officer · Nate Rogers, Director of Teaching and Learning · Chris Satterfield, Director of Athletics · Stacie Hopes, Director of Human Resources · Krista Johns, Director of Arts · Claudia Velandia, Director of Diversity, Belongingness and Engagement.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees',
            text: 'Jessica Wagner chairs the board, with Andy Wheeler and Sean Higbea as vice chairs, Jonathan Dry as secretary and Tom Schafer for finance. The board guides the school’s long-term strategy. The school lists every trustee by name.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“Cannon School nurtures relationships at the heart of learning and engages the learner in a journey of growth.”',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s vision',
            text: '“Cannon School envisions a world of wholehearted and adaptive contributors.”',
          },
        ],
      },
    ],
    sources: [PROFILE, COLLEGE_REPS, HOME, ABOUT, LEADERSHIP, NIXON, HISTORY],
    verify: [
      'SAIS is named only in the 2026–27 profile PDF; the homepage says “accredited” and About “nationally accredited” (user accepted naming SAIS, 2026-12-16, as for Charlotte Latin).',
      'The Nixon story carries no date; Leadership & Boards still lists her as Head of Lower School only. The story is the newer page.',
      'The 2025–26 Gratitude Report lists that year’s leaders and board; Leadership & Boards is current.',
      'Krista Johns: Leadership & Boards lists her as Director of Arts; The Arts card now gives the same title (fixed 2026-12-16, branch fix/cannon-arts-profile-urls) and keeps 2022 with her earlier Visual Art Director role.',
      'College Support also prints SAIS and the six memberships.',
      'History’s 1984 first accreditation names no body.',
    ],
  },

  finances: {
    headline:
      'Cannon’s endowment was $18,020,542 on June 30, 2025, from its federal tax filing. Its community gave $1,429,056 in 2025–26.',
    cells: [
      {
        icon: 'bank',
        title: 'Endowment',
        value: '$18,020,542',
        text: 'An endowment is money the school invests and draws on each year. This is its size on June 30, 2025, from the school’s federal tax filing (Form 990).',
      },
      {
        icon: 'bank',
        title: 'Net assets',
        value: '$45,371,366',
        text: 'What the school owns minus what it owes, on June 30, 2025, from the same filing.',
      },
      {
        icon: 'heart',
        title: 'Total giving, 2025–26',
        value: '$1,429,056',
        text: 'Annual giving, campaign gifts, endowment gifts, corporate partnerships and other giving.',
      },
      {
        icon: 'heart',
        title: 'Cannon Fund, 2025–26',
        href: CANNON_FUND.url,
        value: '$697,338',
        text: 'The yearly fund, which is part of the operating budget.',
      },
      {
        icon: 'heart',
        title: 'Unrestricted gifts',
        value: '$620,267',
        text: 'These gifts reached 95% of the $650,000 goal.',
      },
      {
        icon: 'users',
        title: 'Families who gave',
        value: '51%',
        text: 'Families who made a gift in 2025–26. Half gave to the Cannon Fund.',
      },
      {
        icon: 'users',
        title: 'Board giving',
        value: '100%',
        text: 'Every trustee gave in 2025–26.',
      },
      {
        icon: 'bank',
        title: 'A Flourishing Future',
        href: FLOURISHING.url,
        value: '$4.3 million',
        text: 'The original goal of the campaign for the Upper School expansion. Gifts passed it by January 9, 2026.',
      },
      {
        icon: 'bank',
        title: 'Building Bright Futures',
        href: FLOURISHING.url,
        value: '$7.4 million',
        text: 'The 2012–2014 campaign behind the Cindric Performing Arts Center and other buildings. More than 400 families paid for the arts center.',
      },
    ],
    note: {
      text: 'The school keeps each endowment gift’s principal and spends a share of the fund’s value each year, within limits the board sets.',
    },
    sources: [TAX, GRATITUDE_STORY, GRATITUDE, CANNON_FUND, FLOURISHING, ARTS_FACILITIES, ENDOWMENT],
    verify: [
      'Endowment: Form 990 for July 2024 – June 2025 (TY 2024), Schedule D, Part V, line 1g, column (a); submitted 2026-05-08; read on ProPublica 2026-12-16. Board-designated 75.890%, permanent 12.210%, term 11.900% (not printed). The site gives no size.',
      'Net assets: the same 990, Part I, line 22, end of year.',
      'Total liabilities ($12,204,998) are left out on purpose: the user’s no-debt rule (2026-12-16).',
      'Revenue and expenses are not printed; Financial Aid & Tuition’s research records them for fiscal 2022–2025 (not shown on the page).',
      'The Cannon Fund page says “Last year, 53% of families participated” without a year; the 2025–26 story says half gave to the fund and 51% gave in some way.',
      'The 990 says the school was founded in 1968; the site says 1969 everywhere. The site wins.',
    ],
  },

  history: {
    headline:
      'Cannon opened in 1969 as Cabarrus Academy, moved to its Poplar Tent Road campus in 1994 and took its present name in 1998. Its Upper School expansion opened in August 2026.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1969' },
            title: 'Cabarrus Academy opens',
            text: 'Local parents open it at 65 Union Street in Concord, with 89 students in grades 1–10.',
          },
          {
            chip: { year: '1972' },
            title: 'The first graduating class',
            text: 'Eleven seniors graduate.',
          },
          {
            chip: { year: '1975' },
            title: 'The Upper School closes',
            text: 'The academy drops its high school grades.',
          },
          { chip: { year: '1976' }, title: 'Kindergarten is added' },
          {
            chip: { year: '1984' },
            title: 'First accreditation',
            text: 'The academy is accredited for the first time.',
          },
          {
            chip: { year: '1986' },
            title: 'The Middle School closes',
            text: 'The board drops the middle grades, so the school serves kindergarten through grade 6.',
          },
          {
            chip: { year: '1994' },
            title: 'The move to Poplar Tent Road',
            text: 'A 65-acre campus at 5801 Poplar Tent Road, one mile east of Interstate 85.',
          },
          {
            chip: { year: '1997' },
            title: 'The upper grades return',
            text: 'The board votes to add back the Upper School, starting with ninth grade in 1998–99.',
          },
          {
            chip: { year: '1998' },
            title: 'A new name',
            text: 'Cabarrus Academy becomes Cannon School. Ground is broken for Lower, Middle and Upper School buildings.',
          },
          {
            chip: { year: '2002' },
            title: 'The first Cannon School graduates',
            text: 'Fourteen seniors graduate.',
          },
          {
            chip: { year: '2005' },
            title: 'The Outback',
            text: 'A building adds Middle School classrooms.',
          },
          {
            chip: { year: '2007' },
            title: 'Adaptive Expertise',
            text: 'The school adopts it as its educational philosophy.',
          },
          {
            chip: { year: '2008' },
            title: 'An Upper School addition',
            text: 'A nearly 18,000-sq. ft. addition brings eighteen classrooms and three science labs, and the track and field is modernized. Cannon joins the CISAA athletic conference and adopts “Go Beyond” as its motto.',
          },
          { chip: { year: '2011' }, title: 'A new front entrance' },
          {
            chip: { year: '2014' },
            title: 'Building Bright Futures',
            href: FLOURISHING.url,
            text: 'The campaign completes the Cindric Performing Arts Center, the Andrews Strength and Conditioning Center, the Randy Marion Family Field House, the Bryant Central Green and a larger Middle School.',
          },
          {
            chip: { year: '2015' },
            title: 'Randy Marion Field and a bigger dining hall',
            text: 'The field is finished, and the dining hall gains 175 seats.',
          },
          {
            chip: { year: '2018' },
            title: 'The Mill',
            text: 'A Middle School addition and The Mill, an Upper School technology and design studio, open through the parent-led Imagine Tomorrow campaign.',
          },
          {
            chip: { year: '2019' },
            title: 'Fifty years',
            text: 'The school passes 980 students and celebrates a half century.',
          },
          {
            chip: { year: '2019' },
            title: 'Hill Grimmett Multipurpose Athletic Center',
            text: 'A multipurpose athletic center is completed.',
          },
          {
            chip: { year: '2024' },
            title: '1050 students',
            text: 'The school reaches 1050 students as Mike Drew arrives.',
          },
          {
            chip: { year: '2024' },
            title: 'The Texas Grace Audio Lab',
            text: 'The audio lab, a new Lower School playground and campus security upgrades are completed.',
          },
          {
            chip: { year: '2025' },
            title: 'Breaking ground',
            href: FLOURISHING.url,
            text: 'Work begins in June on the Upper School expansion, part of A Flourishing Future.',
          },
          {
            chip: { year: '2026' },
            title: 'The Upper School expansion opens',
            text: 'A 12,500-square-foot expansion and renovation opens in August, with Academic Resource Centers in all three divisions.',
          },
        ],
      },
      {
        heading: 'Heads of School',
        entries: [
          { chip: { year: '1969' }, title: 'Herbert Buttrick', text: 'The first Headmaster.' },
          { chip: { year: '1972' }, title: 'John Hughes' },
          { chip: { year: '1975' }, title: 'Walter Blanchard' },
          { chip: { year: '1981' }, title: 'Charles Elbot' },
          { chip: { year: '1988' }, title: 'Richard Snyder' },
          { chip: { year: '2006' }, title: 'Matthew Gossage', text: 'The first with the title Head of School.' },
          { chip: { year: '2019' }, title: 'Christopher Jones' },
          { chip: { year: '2024' }, title: 'Mike Drew' },
        ],
      },
      {
        heading: 'Motto and core values',
        entries: [
          {
            chip: { word: 'motto' },
            title: 'Go Beyond',
            text: 'Adopted in 2008. The motto is built on the mission and six core values: Courage, Integrity, Passion, Respect, Teamwork and Kindness.',
          },
        ],
      },
    ],
    sources: [HISTORY, ABOUT, FLOURISHING, COMPLETION, CAMPAIGN_LAUNCH, ARTS_FACILITIES],
    verify: [
      'History’s years and texts pair only in the live accordion (section.fsPanel).',
      'A Flourishing Future lists “Imagine Tomorrow: 2019”; History dates the Middle School addition and The Mill to 2018 (the opening).',
      'The 990 gives 1968 as the year of formation; History’s narrative has parents meeting in 1968. The school opened in 1969.',
      'History’s narrative names one founding parent; the card says “local parents”.',
      'Left out as minor: a 2010 reading garden, the Legacy Society (2012), the Distinguished Alumni Awards (2020).',
      'Matthew Gossage as “the first with the title Head of School”: History calls the first five heads “Headmaster” and Gossage the “sixth Head of School”; the page does not say the title changed.',
      'The Cindric Performing Arts Center’s 2014 opening is also printed by The Arts.',
    ],
  },
}
