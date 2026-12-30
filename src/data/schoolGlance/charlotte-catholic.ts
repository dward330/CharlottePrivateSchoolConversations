// Charlotte Catholic High School — School at a Glance.
//
// Every fact is from the school's own pages and its own documents, read
// 2026-12-17 in Claude in Chrome and re-verified the same day.
// charlottecatholic.org answers a scripted fetch with a Cloudflare 403, so each
// page was fetched same-origin inside a charlottecatholic.org tab and parsed
// for its `#fsPageContent` text. The documents are the 2026-2027 School
// Profile and the Strategic Framework PDFs, linked from live pages and read
// with pdftotext, and the 2025 capital campaign Case Statement, an Issuu
// flipbook of images embedded on the live campaign page and read by eye, one
// spread at a time. The Mecklenburg Area Catholic Schools (MACS) office site,
// which the school's footer and Admissions page link, was read the same way.
// The full record, every quote with its URL (S1–S23), the facts the school
// states two ways and the facts it does not state are in
// source-material/school-at-a-glance/charlotte-catholic/
//   Charlotte Catholic - School at a Glance - Official Site Research.md
//
// User decisions, 2026-12-17: the 2025 Case Statement's figures print, dated
// ("Use them, dated"): 1270 students, 14:1, 142 faculty and staff and 64% of
// faculty with an advanced degree. The school publishes no enrollment, ratio
// or faculty figure anywhere else. Parent-facing text calls it the school's
// "capital campaign booklet". The endowment is NOT STATED: the school files no
// Form 990 of its own, and the CCHS Foundation's filing is not the school's.
//
// Kept out on purpose: every student's name (news posts, the Cougars of the
// Month post and the Advisory Council page carry some); staff bio detail
// (spouses, children, parishes, class years, emails); the Alumni Association
// board and the campaign volunteers (their listings carry class years); the
// Case Statement's 74 state championships and its "Head of School" title for
// the Principal; the profile's "nine" Wells Fargo Cups; the homepage's "Pope
// Piux XI"; the MACS-wide figures (more than 5,000 students, more than $67
// million in capital fees since 1992); the Diocese-wide "approximately $15
// million" across 75 school endowments; the 2019 Fine Arts case statement; the
// CCHS Foundation's Form 990; and any debt figure (none was found; user,
// 2026-12-16).
//
// Restated from other areas, and they must match (registered in
// scripts/data_dependents.json): the 336 seniors in the Class of 2027 (College
// Support); History's 2022 MACS Fine Arts Center, 650 seats (The Arts and
// Sports); and the mission quote, 1992 MACS, the Advisory Council's
// appointment with the Catholic Schools Office's approval and the Diocese of
// Charlotte Foundation's management of the endowment funds (Faith & Spiritual
// Life).
//
// `colors` are the pair Charlotte Catholic's Learning Support section already
// uses, blue #3a759e and red #d7102a. charlottecatholic.org paints the red,
// rgb(215, 16, 42), on its h1 and h2 headings (h2.fsElementTitle), its buttons,
// its nav links and its search form: read in Claude in Chrome on 2026-12-17.
// Its light blue, #75b2dd, sits in the theme stylesheet's hover and
// button-block rules (the Branding record); #3a759e is that hue deepened for
// contrast, as src/data/brands.ts explains. The school's colors are light
// blue, white and red.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.charlottecatholic.org'
const src = (label: string, path: string): Source => ({
  label: `charlottecatholic.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const HOME = src('homepage (accreditation seal)', '/')
const ABOUT = src('About Us', '/about-us')
const LEADERSHIP = src('Leadership', '/about-us/leadership')
const ADMINISTRATORS = src('Administration', '/about-us/administrators')
const ADVISORY = src('CCHS Advisory Council', '/about-us/advisory-council')
const STRATEGIC = src('CCHS Strategic Framework', '/about-us/strategic-framework')
const ACCOMPLISHMENTS = src(
  'Recent Accomplishments & Key Focus Areas',
  '/about-us/recent-accomplishments',
)
const SUPPORT = src('Support CCHS', '/supportcchs')
const FUND = src('CCHS Annual Fund', '/supportcchs/cchs-annual-fund')
const CAMPAIGN = src('Capital Campaign', '/supportcchs/capital-campaign')
const ENDOWMENT = src('Endowment Funds', '/supportcchs/endowment')
const FOUNDATION = src('Foundation', '/supportcchs/foundation')
const FOUNDATION_POST = src(
  'News: The CCHS Foundation is seeking new board members',
  '/community/news/details/~board/news/post/the-cchs-foundation-is-seeking-new-board-members',
)
const TRADITION = src('Honoring The Tradition', '/community/fac/tradition')
const FAC_LEADERSHIP = src('Campaign Leadership', '/community/fac/campaign-leadership')
const ALUMNI = src('Alumni', '/community/alumni')
const ALUMNI_ABOUT = src('Alumni Association: About Us', '/community/alumni/about-us')
const STUDENT_LIFE_CENTER = src('Student Life Center', '/departments/studentlifecenter')
const TECHNOLOGY = src('Technology', '/departments/technology')
const PROFILE: Source = {
  label: 'charlottecatholic.org — 2026-2027 School Profile (PDF)',
  url: 'https://resources.finalsite.net/images/v1787830297/charlottecatholicorg/ihsker6gva69wmhq5agy/2026-2027CCHSSchoolProfile.pdf',
}
const CASE: Source = {
  label: 'Charlotte Catholic — 2025 capital campaign Case Statement (Issuu, linked from the campaign page)',
  url: 'https://issuu.com/charlottecatholic/docs/mini_case_statement_',
}
const MACS: Source = {
  label: 'discovermacs.org — About MACS',
  url: 'https://www.discovermacs.org/about-us',
}

export const charlotteCatholic: SchoolGlanceProgram = {
  colors: { brand: '#3a759e', gold: '#d7102a' },
  stats: [
    {
      value: '1270',
      label: 'students enrolled',
      note: 'grades 9–12, from the school’s 2025 campaign booklet',
    },
    {
      value: '14:1',
      label: 'students per faculty member',
      note: 'from the same 2025 campaign booklet',
    },
    { value: '10,000+', label: 'alumni', note: 'the school’s graduates' },
    {
      value: '1887',
      label: 'year its roots began',
      note: 'named Charlotte Catholic High School in 1955',
    },
  ],

  numbers: { students: 1270, perTeacher: 14, ratioOf: 'faculty' },

  size: {
    headline:
      'Charlotte Catholic is a Catholic high school for grades 9–12. It has 1270 students and 14 students per faculty member, according to its 2025 capital campaign booklet.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '1270',
        text: 'Students in grades 9–12, from the school’s 2025 capital campaign booklet.',
      },
      {
        icon: 'chart',
        title: 'Students per faculty member',
        value: '14:1',
        text: 'From the same 2025 booklet. This is not the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size',
        status: 'notStated',
        text: 'The school does not publish its class sizes.',
      },
      {
        icon: 'users',
        title: 'Seniors',
        value: '336',
        text: 'Students in the Class of 2027, from the school’s 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: '9–12',
        text: 'A Catholic high school in the Mecklenburg Area Catholic Schools (MACS) system of the Diocese of Charlotte.',
      },
      {
        icon: 'pin',
        title: 'On this campus since',
        value: '1995',
        text: 'At 7702 Pineville-Matthews Road (Highway 51) in Charlotte.',
      },
      {
        icon: 'monitor',
        title: 'A laptop for every student',
        value: '1:1',
        text: 'Each student gets a school MacBook Air for daily work.',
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
        value: '10,000+',
        text: 'The school says it has more than 10,000 graduates.',
      },
    ],
    sources: [CASE, CAMPAIGN, PROFILE, ABOUT, TRADITION, MACS, TECHNOLOGY, ALUMNI],
    verify: [
      '1270 students, 14:1, 142 and 64% are only in the 2025 capital campaign Case Statement (Issuu, embedded on the live campaign page; dated by its own “138 years of Catholic Education” and “Class of 2025”). User, 2026-12-17: “Use them, dated.” No live page gives enrollment or a ratio (212 of 213 site pages searched).',
      'The case statement prints “1270” with no comma; copied as printed.',
      'An older enrollment figure (“~1,171”) in two project records has no traceable source and is not used.',
      '336 seniors is also printed by College Support.',
      'No acreage is published; no cell, by choice.',
    ],
  },

  faculty: {
    headline:
      'The school counts 142 faculty and staff, and 64% of its faculty hold an advanced degree, from its 2025 capital campaign booklet.',
    cells: [
      {
        icon: 'users',
        title: 'Faculty and staff',
        value: '142',
        text: 'Teachers and staff together, from the school’s 2025 capital campaign booklet.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees',
        value: '64%',
        text: 'Share of faculty with an advanced degree, from the same booklet.',
      },
      {
        icon: 'users',
        title: 'Teachers',
        status: 'notStated',
        text: 'The school does not say how many of its staff teach.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not give average tenure or years of experience.',
      },
    ],
    note: {
      strong: 'Support for new teachers.',
      text: 'The school has set up a mentor program for new teachers.',
    },
    sources: [CASE, CAMPAIGN, ACCOMPLISHMENTS],
    verify: [
      '142 and 64% are from the 2025 Case Statement (user, 2026-12-17). A coarse zoom misread 64% as 84%; the close zoom reads 64%.',
      'Faculty bios list individual degrees; no count was made from them (a count would be ours, not the school’s).',
      'The note is from Recent Accomplishments (StrategicFramework3.pdf): “Established mentor program for new faculty members.”',
    ],
  },

  governance: {
    headline:
      'Lumen Accreditation, from The Catholic University of America, accredits the school. A president and a principal lead it, within the Mecklenburg Area Catholic Schools system.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Lumen Accreditation',
            text: 'From The Catholic University of America. The school says it is fully accredited, and it shows its accreditation seal on every page of its website.',
          },
          {
            chip: { word: 'head' },
            title: 'Michael Seeley, President',
            text: 'President since 2026. He led the Lafayette Catholic School System in Indiana and held leadership roles at the University of Notre Dame, Phillips Exeter Academy and Culver Academies.',
          },
          {
            chip: { word: 'leader' },
            title: 'Kurt Telford, Principal',
            text: 'An administrator at the school since 2014, and a school principal since 1993.',
          },
          {
            chip: { word: 'leader' },
            title: 'Assistant principals and deans',
            text: 'Dr. Alicia Reid and Steven Knight are assistant principals. Sarah Danser and Gary Hoilett are deans of students.',
          },
          {
            chip: { word: 'leader' },
            title: 'Leadership team',
            text: 'Rev. Chukwunonso Nnebe-Agumadu, Chaplain · Sally McArdle, Director of Advancement · Kevin Christmas, Athletic Director · Stephanie Hogg, Director of Business Operations · Beth Acitelli, Director of Information Technology.',
          },
          {
            chip: { word: 'board' },
            title: 'Advisory Council',
            href: ADVISORY.url,
            text: 'Formed in 2022–23, a volunteer group that helps school leaders plan and reach their goals. The principal appointed its current members, with the approval of the diocese’s Catholic Schools Office. In 2025–26 it had two chairs, 13 members and six committees.',
          },
          {
            chip: { word: 'board' },
            title: 'Mecklenburg Area Catholic Schools',
            href: MACS.url,
            text: 'Charlotte Catholic is one of nine MACS schools. The Superintendent of Catholic Schools leads MACS, and the MACS office handles admissions.',
          },
          {
            chip: { word: 'board' },
            title: 'CCHS Foundation',
            href: FOUNDATION.url,
            text: 'A nonprofit started by parents and supporters in 1974, separate from the annual fund. It oversees long-term gifts for tuition aid, scholarships and teachers.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            href: ABOUT.url,
            text: '“Grounded in community, Charlotte Catholic High School forms virtuous servant leaders, united in Christ, through a Catholic education of the mind, body, and soul.”',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s vision',
            href: ABOUT.url,
            text: '“Charlotte Catholic High School will be recognized for its tradition of Christ-centered academic excellence and holistic approach to supporting students along their journey to adulthood; creating generations of alumni who uphold faith, lead with conviction, and serve the Church and greater community with charity.”',
          },
          {
            chip: { word: 'plan' },
            title: 'Strategic Framework',
            href: STRATEGIC.url,
            text: 'The school’s seven priorities, from its Catholic identity and academics to enrollment, giving, staff, leadership and facilities.',
          },
        ],
      },
    ],
    sources: [
      HOME,
      ABOUT,
      LEADERSHIP,
      ADMINISTRATORS,
      PROFILE,
      ADVISORY,
      MACS,
      FOUNDATION,
      FOUNDATION_POST,
      STRATEGIC,
    ],
    verify: [
      'Lumen Accreditation is named by the footer seal on every page (image text “THE CATHOLIC UNIVERSITY OF AMERICA · LUMEN · ACCREDITATION”, alt “Logo emblem for Lumen Accreditation”); it links itce.catholic.edu, a third-party page, so no href. The profile’s Accreditation and Institutional Memberships sections are logos only (NCAIS, NCEA and others, read by eye in the Faith record): a LEAD, so no member entry.',
      'The 2025 Case Statement calls Kurt Telford “Head of School”; the live Leadership page and the 2026-27 profile list Michael Seeley as President (since 2026) and Telford as Principal. The live pages win.',
      'Seeley: “previous experience includes roles as the President of the Lafayette Catholic School System (IN), and leadership positions at the University of Notre Dame, Phillips Exeter Academy, and Culver Academies.” Telford: “has served the role of Principal at various schools since 1993.” (Leadership, read 2026-12-17.)',
      'Advisory Council: “assists the CCHS administration with the identification, planning, and execution of … goals”; “The current board was appointed by Mr. Telford, with approval from the CSO”. 13 members besides the two chairs, two CSO representatives, the Principal, the Chaplain, the Advancement Director and two faculty representatives.',
      'MACS (nine schools, the Superintendent) is from discovermacs.org, the school system Charlotte Catholic belongs to, which the school’s footer and Admissions page link; MACS runs the school’s admissions.',
      'CCHS Foundation: “Separate from the Annual Fund, The CCHS Foundation focuses on the oversight of long-term gifts …”; its priorities are “Need-Based Tuition Assistance, Post-Graduate Merit Scholarships, Teacher Impact Fund, and other CCHS Strategic Priorities” (news post, Nov 11 2026).',
      'Strategic Framework priorities (StrategicFramework1.pdf): Live the Mission; an Excellent Catholic Education; Optimal Enrollment; Engage the Community and Inspire Philanthropic Support; Talented Administrators, Faculty and Staff; Lead Purposefully and Strategically; Exceptional Facilities.',
      'Staff bios carry spouses, children, parishes and class years; none is carried. The Alumni Association board and campaign volunteers are not named (class years).',
      'Faith & Spiritual Life also prints the mission and the Advisory Council’s appointment.',
    ],
  },

  finances: {
    headline:
      'A $10.5 million campaign to expand and renovate the campus ran until June 30, 2026. The school publishes no endowment total.',
    cells: [
      {
        icon: 'bank',
        title: 'Grounded in Tradition, Focused on the Future',
        href: CAMPAIGN.url,
        value: '$10.5 million',
        text: 'The school’s capital campaign to expand and renovate its campus, its third in 32 years. It ran until June 30, 2026.',
      },
      {
        icon: 'bank',
        title: 'Raised so far',
        value: 'Approaching $5 million',
        text: 'Toward the $10.5 million total, from the Advisory Council’s 2025–26 report. The school has posted no final total.',
      },
      {
        icon: 'bank',
        title: 'Campaign goal',
        value: '$8.5 million',
        text: 'A $2 million share of the MACS capital fee brings the total to $10.5 million, from the 2025 capital campaign booklet.',
      },
      {
        icon: 'bank',
        title: 'First phase',
        value: '$6.8 million',
        text: 'Turf for the field, a renovated Student Life Center, and renovating a building bought in 2024 for a Computer, Technology and Engineering Innovation Center.',
      },
      {
        icon: 'bank',
        title: 'Second phase',
        value: '$3.7 million',
        text: 'The estimated cost of a new field house.',
      },
      {
        icon: 'heart',
        title: 'Annual fund',
        href: FUND.url,
        value: 'Just under $267,000',
        text: 'Raised toward a $275,000 goal, from the Advisory Council’s 2025–26 report. The annual fund supports students and teachers in the current year.',
      },
      {
        icon: 'heart',
        title: 'Gala',
        value: 'More than $230,000',
        text: 'Raised at the school’s Gala for annual giving, from the same report.',
      },
      {
        icon: 'bank',
        title: 'Endowment',
        status: 'notStated',
        text: 'An endowment is money a school invests and draws on each year. The Diocese of Charlotte Foundation manages the school’s endowment funds, and the school publishes no total.',
      },
    ],
    sources: [CAMPAIGN, CASE, ADVISORY, FUND, SUPPORT, ENDOWMENT],
    verify: [
      'Campaign: “set to conclude on June 30, 2026” (Capital Campaign page). No final total was posted as of 2026-12-17; “approaching $5 million raised toward the $10.5 million goal” is from the Advisory Council page’s open-meeting notes of March 30, 2026 (Advancement and Communications subcommittee).',
      'The council’s report measures “approaching $5 million” against the $10.5 million total, while the Case Statement calls $8.5 million the Campaign Goal and $2 million the MACS Capital Fee contribution. Whether the $2 million is inside the “approaching $5 million” is not stated, so the Raised so far cell names the $10.5 million it was measured against.',
      'Goal split and phases are from the 2025 Case Statement: “Combined with the MACS Capital Fee contribution of $2 million, reaching the $8.5 million Campaign Goal will provide a total investment of $10.5 million”; Phase 1 “Total cost: $6.8 million”; Phase 2 “Estimated cost: $3.7 million”.',
      'Endowment NOT STATED (user, 2026-12-17). The school files no Form 990. The CCHS Foundation (EIN 23-7411591) files its own; it is not the school’s filing and is not used. The endowment page’s “approximately $15 million” covers 75 school endowments across the Diocese’s schools, not this school.',
      'No debt figure was found; none would be printed (user, 2026-12-16).',
      'Faith & Spiritual Life also says the Diocese of Charlotte Foundation manages the school’s endowment funds.',
    ],
  },

  history: {
    headline:
      'Charlotte Catholic traces its roots to 1887. It took its name in 1955 and moved to its campus on Pineville-Matthews Road in 1995.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1887' },
            title: 'St. Mary’s Seminary',
            href: TRADITION.url,
            text: 'Catholic schooling begins in uptown Charlotte, beside St. Peter’s Catholic Church, led by the Sisters of Mercy. Its growth later led to the O’Donoghue School.',
          },
          {
            chip: { year: '1955' },
            title: 'Charlotte Catholic High School',
            text: 'Grades 9–12 move to a new campus on Park Road, today Holy Trinity Catholic Middle School. The Sisters of Mercy name it Charlotte Catholic High School.',
          },
          {
            chip: { year: '1961' },
            title: 'Our Lady of Mercy',
            text: 'An all-girls school opens.',
          },
          {
            chip: { year: '1968' },
            title: 'One school again',
            text: 'The boys’ and girls’ schools join again as Charlotte Catholic High School, led by the Sisters of Mercy.',
          },
          {
            chip: { year: '1974' },
            title: 'The CCHS Foundation',
            href: FOUNDATION.url,
            text: 'Parents and supporters start it at a time when the school might not have stayed open for lack of money.',
          },
          {
            chip: { year: '1980–2000' },
            title: 'Sister Paulette Williams, RSM',
            text: 'Principal for 20 years.',
          },
          {
            chip: { year: '1989' },
            title: 'The Alumni Association',
            text: 'Since then it has raised more than $300,000 for the school.',
          },
          {
            chip: { year: '1992' },
            title: 'MACS',
            text: 'The Charlotte-area Catholic schools join into one system, the Mecklenburg Area Catholic Schools. A yearly capital fee for each school family begins.',
          },
          {
            chip: { year: '1994' },
            title: 'Building Faith through Education',
            text: 'A campaign to help pay for a new high school on Highway 51.',
          },
          {
            chip: { year: '1995' },
            title: 'Pineville-Matthews Road',
            text: 'The school moves to a new, larger campus on Highway 51.',
          },
          {
            chip: { year: '2001–03' },
            title: 'Sixteen classrooms and a chapel',
            text: 'Added to the campus.',
          },
          {
            chip: { year: '2014' },
            title: 'A parking deck',
            text: 'Built on campus.',
          },
          {
            chip: { year: '2015' },
            title: 'Stadium improvements',
          },
          {
            chip: { year: '2016' },
            title: 'The Teacher Impact Fund',
            text: 'Started to help keep and reward teachers.',
          },
          {
            chip: { year: '2021–22' },
            title: 'The CCHS Annual Fund',
            text: 'The school begins raising its own annual gifts. All of it stays at the school.',
          },
          {
            chip: { year: '2022' },
            title: 'MACS Fine Arts Center',
            text: 'Dedicated on the campus, with a 650-seat auditorium.',
          },
          {
            chip: { year: '2022–23' },
            title: 'The Advisory Council',
            text: 'Formed to help school leaders plan.',
          },
          {
            chip: { year: '2024' },
            title: 'A building for engineering and technology',
            text: 'The school buys a building for its Computer, Technology and Engineering Innovation Center.',
          },
          {
            chip: { year: '2025–26' },
            title: 'St. Augustine Scholars Program',
            text: 'A four-year program in faith, great books and the Catholic intellectual tradition begins with its first ninth-grade class.',
          },
          {
            chip: { year: '2026' },
            title: 'Michael Seeley, President',
            text: 'He becomes the school’s President.',
          },
          {
            chip: { year: '2026' },
            title: 'Campus renovation',
            href: STUDENT_LIFE_CENTER.url,
            text: 'The former library and media center reopens as the Student Life Center, part of the campaign’s campus work.',
          },
        ],
      },
    ],
    sources: [
      ABOUT,
      TRADITION,
      FOUNDATION,
      ALUMNI_ABOUT,
      FAC_LEADERSHIP,
      CAMPAIGN,
      CASE,
      SUPPORT,
      PROFILE,
      ADVISORY,
      LEADERSHIP,
      STUDENT_LIFE_CENTER,
    ],
    verify: [
      '2001–03, 2014 and 2015 are from the 2025 Case Statement’s timeline (printed “2001-03”). The 2019 Fine Arts case statement (a LEAD) dates the parking deck’s approval to 2013 and its opening to 2015.',
      'The O’Donoghue School is undated on Honoring The Tradition; it is folded into the 1887 entry.',
      'MACS dates its consolidation to an announcement in July 1991, effective for 1992-93; the school says 1992 (as Faith & Spiritual Life prints).',
      'Sister Paulette Williams, RSM, “CCHS Principal 1980-2000”: Campaign Leadership page and the Case Statement.',
      'The 2022 Fine Arts Center is also printed by The Arts and Sports.',
      'The St. Augustine Scholars Program text is from the 2026-27 profile (“focused on faith, great books, beauty, and holiness”).',
    ],
  },
}
