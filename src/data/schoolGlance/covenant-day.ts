// Covenant Day School — School at a Glance.
//
// Every fact is from the school's own pages and its own documents, read
// 2026-12-22 in Claude in Chrome and read a second time the same day before
// the build. covenantday.org is a Finalsite site, so its pages were read as
// `textContent` (the About page's history timeline sits in hidden decade
// tabs), fetched from an open covenantday.org tab. The 2026–27 High School
// Profile is an image-only PDF, read by eye. The 2025–2026 Annual Report is an
// Issuu flipbook that the school's own Lions Fund page links; its page images
// were read by eye with every printed figure zoomed. The full record, every
// quote with its URL (S1–S18), the facts the school states two ways and the
// facts it does not state are in
// source-material/school-at-a-glance/covenant-day/
//   Covenant Day School - School at a Glance - Official Site Research.md
//
// The school is a ministry of Christ Covenant Church (PCA) and files no Form
// 990: ProPublica shows the IRS treats it as a religious organization that
// need not file. The School's Finances is built from the Annual Report's own
// budget and giving pages and the Forever Covenant campaign page.
//
// Kept out on purpose: every debt figure (the Annual Report's Total Debt and
// Debt Service lines, and the campaign page's debt paragraph; user,
// 2026-12-16), so the four expense cells do not add up to the budget and no
// text may say they do; the budget's financial aid and base discounts line,
// which Financial Aid & Tuition prints (user, 2026-12-22); tuition (Financial
// Aid & Tuition); the Booster Club and Covenant Arts giving lines; the 80%
// sports participation (athletics); the gym's and theater's seats (Sports and
// The Arts); the Head of School's family; every alumni class note; and the Who
// We Are page's statement on human sexuality (site rated E for everyone).
//
// Restated from other areas, and they must match (registered in
// scripts/data_dependents.json): College Support's 350 high school students,
// its 83% of high school teachers with advanced degrees (moved from the
// profile's 74% in this plan, user 2026-12-22), the 2006 first graduating
// class, and NACCAP and NACAC; Sports' 27-acre Warner Park; and Faith &
// Spiritual Life's "a ministry of Christ Covenant Church (PCA)", the mission
// quote, the Session's appointment of the trustees and the Head of School.
//
// `colors` are the pair Covenant Day's Faith & Spiritual Life section already
// uses, navy #002855 and blue #1E7EA7.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.covenantday.org'
const src = (label: string, path: string): Source => ({
  label: `covenantday.org — ${label}`,
  url: `${BASE}${path}`,
})

const ABOUT = src('About Us', '/about-us')
const FACTS = src('Fast Facts', '/about-us/fast-facts')
const WHO = src('Who We Are', '/about-us/who-we-are')
const LEADERSHIP = src('Leadership', '/about-us/leadership')
const FAQ = src('Admissions FAQs', '/admissions/faqs')
const HIGH_SCHOOL = src('High School', '/academics/high-school')
const CAMPUS_MAP = src('Campus Map', '/about-us/campusmap')
const FOREVER = src('Forever Covenant', '/supportcds/forever-covenant')
const LIONS_FUND = src('Lions Fund (links the Annual Report)', '/supportcds/lionsfund')
const ENDOWMENTS = src('Endowments', '/supportcds/endowments')
const INTERNATIONAL = src('International Program', '/admissions/international-program')
const STAFF = src('Faculty & Staff', '/about-us/faculty-staff')
const PROFILE: Source = {
  label: 'Covenant Day — 2026–27 High School Profile (PDF)',
  url: 'https://resources.finalsite.net/images/v1788450343/covenant/xsfiowwd1hd8ooel8svi/2026-2027HSGuidanceProfile.pdf',
}
const ANNUAL_REPORT: Source = {
  label: 'Covenant Day — 2025–2026 Annual Report (Issuu, linked from the Lions Fund page)',
  url: 'https://issuu.com/covenantday/docs/annual_report_2026_pages',
}

export const covenantDay: SchoolGlanceProgram = {
  colors: { brand: '#002855', gold: '#1E7EA7' },
  stats: [
    { value: '1,052', label: 'students enrolled', note: 'junior kindergarten through grade 12, June 30, 2026' },
    { value: '6:1-11:1', label: 'students per teacher', note: 'the school’s average student-to-teacher ratio' },
    { value: '1989', label: 'year founded', note: 'the first high school opened in 2005' },
    { value: '20-22', label: 'average class size', note: 'most middle and high school classes' },
  ],

  // The school publishes a range, 6:1 to 11:1. This is its middle.
  numbers: { students: 1052, perTeacher: 8.5, perTeacherRange: { from: 6, to: 11 } },

  size: {
    headline:
      'Covenant Day had 1,052 students, from junior kindergarten through grade 12, on June 30, 2026. Its average student-to-teacher ratio is 6:1-11:1.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '1,052',
        text: 'Junior kindergarten through grade 12, on June 30, 2026, from the school’s 2025–26 Annual Report.',
      },
      {
        icon: 'users',
        title: 'High School students',
        value: '350',
        text: 'Students in grades 9–12, from the school’s 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Lower and Middle School students',
        status: 'notStated',
        text: 'The school does not publish enrollment for these grades.',
      },
      {
        icon: 'chart',
        title: 'Students per teacher',
        value: '6:1-11:1',
        text: 'The school’s average student-to-teacher ratio. This is not the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size, junior kindergarten',
        value: '12',
        text: 'From the school’s admissions questions page.',
      },
      {
        icon: 'monitor',
        title: 'Average class size, kindergarten',
        value: '15',
        text: 'From the same page.',
      },
      {
        icon: 'monitor',
        title: 'Average class size, grades 1–3',
        value: '20',
        text: 'From the same page.',
      },
      {
        icon: 'monitor',
        title: 'Average class size, grades 4–5',
        value: '22',
        text: 'From the same page.',
      },
      {
        icon: 'monitor',
        title: 'Average class size, middle and high school',
        value: '20-22',
        text: 'Most classes. Size depends on the subject and level, and many high school classes are smaller.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'JK–12',
        text: 'A Christ-centered, college-prep school and a ministry of Christ Covenant Church (PCA).',
      },
      {
        icon: 'pin',
        title: 'High school building',
        value: '54,000 square feet',
        text: 'Opened in 2016, with labs, a greenhouse, a makerspace and a college guidance suite.',
      },
      {
        icon: 'pin',
        title: 'Warner Park',
        value: '27 acres',
        text: 'Athletic fields directly across from the main campus.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        status: 'notStated',
        text: 'The school does not give the size of its main campus in Matthews.',
      },
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        status: 'notStated',
        text: 'The school does not publish how many students return each year.',
      },
      {
        icon: 'cap',
        title: 'Alumni',
        status: 'notStated',
        text: 'The school does not publish how many graduates it has.',
      },
    ],
    note: {
      strong: 'International Program.',
      text: 'High school students from Haiti, France, Germany, China, Ethiopia, Honduras and Nigeria have studied at Covenant Day, living with host families during the school year.',
    },
    sources: [ANNUAL_REPORT, PROFILE, FACTS, FAQ, WHO, CAMPUS_MAP, INTERNATIONAL, ABOUT],
    verify: [
      'Enrollment is stated four ways: 1,052 (Annual Report, as of June 30, 2026), “more than 1,050” (2026–27 profile, Aug 2026), “1,030 AVERAGE ENROLLMENT” (Fast Facts) and “approximately 1,030” (About). User decision 2026-12-22: print the dated 1,052.',
      '1,052 and the budget figures are from the 2025–26 Annual Report, read by eye from page images on Issuu.',
      '6:1-11:1 and 20-22 keep the school’s hyphen as printed.',
      'Warner Park’s 27 acres are also on the Sports card (registered dependent). The gym’s “more than 800 fans” and the Lions Theater’s 200 seats are left to Sports and The Arts.',
      'Re-enrollment and alumni counts: not found on About, Fast Facts, the FAQ, the High School page, the Lions Fund page, the profile or the Annual Report.',
    ],
  },

  faculty: {
    headline:
      'Covenant Day had 175 full-time employees on June 30, 2026. Over 83% of its high school teachers hold a degree beyond a bachelor’s.',
    cells: [
      {
        icon: 'users',
        title: 'Full-time employees',
        value: '175',
        text: 'Teachers and staff, on June 30, 2026, from the school’s 2025–26 Annual Report.',
      },
      {
        icon: 'users',
        title: 'Teachers',
        status: 'notStated',
        text: 'The school does not say how many of its employees teach.',
      },
      {
        icon: 'cap',
        title: 'High school teachers with advanced degrees',
        value: '83%',
        text: 'Teachers holding a degree beyond a bachelor’s, from the school’s High School page.',
      },
      {
        icon: 'cap',
        title: 'Lower and Middle School advanced degrees',
        status: 'notStated',
        text: 'The school gives this share for high school teachers only.',
      },
      {
        icon: 'cap',
        title: 'High school teachers’ degrees',
        value: 'All',
        text: 'Every high school teacher has a bachelor’s or master’s degree and takes training each year.',
      },
      {
        icon: 'doc',
        title: 'Teaching licenses',
        value: 'All',
        text: 'Every teacher is licensed or working toward a license in the subject they teach.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not give average tenure or years of experience.',
      },
    ],
    sources: [ANNUAL_REPORT, HIGH_SCHOOL, PROFILE, FAQ, STAFF],
    verify: [
      'High school degrees are stated two ways: the live High School page says “over 83%” hold post-baccalaureate degrees; the August 2026 profile says 74% of full-time high school faculty hold advanced degrees. User decision 2026-12-22: print the live page’s 83% here and on College Support (registered dependent).',
      '175 counts full-time employees, not only teachers. The staff directory lists everyone and states no count; no count was made from it.',
      'The July 2026 edition of the 2026–27 profile (still served, superseded by the August edition the college-guidance page links) lists “37 Teaching Faculty” for the high school. The August edition gives no count, so Teachers stays NOT STATED. College Support’s record cites the same 37.',
    ],
  },

  governance: {
    headline:
      'Christian Schools International, SACS (now AdvancED) and the National Council for Private School Accreditation accredit Covenant Day. Mark Helmer is its fourth Head of School, and a Board of Trustees appointed by Christ Covenant Church oversees it.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Christian Schools International',
            text: 'A Christian school association (CSI) that accredits schools.',
          },
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Colleges and Schools',
            text: 'SACS, which the school notes is now called AdvancED.',
          },
          {
            chip: { word: 'accredited' },
            title: 'National Council for Private School Accreditation',
            text: 'A national body (NCPSA) that accredits private schools.',
          },
          {
            chip: { word: 'member' },
            title: 'Associations',
            text: 'NCAIS, NASSP, NACCAP, NACAC and the Association of Middle Level Educators, as listed in its 2026–27 profile.',
          },
          {
            chip: { word: 'member' },
            title: 'Council on Educational Standards and Accountability',
            text: 'The school is a candidate (CESA).',
          },
          {
            chip: { word: 'head' },
            title: 'Mark Helmer, Head of School',
            text: 'The school’s fourth Head of School. In 27 years at Covenant Day he has also been associate head of school, lower school principal, a classroom teacher, assistant athletic director and a coach.',
          },
          {
            chip: { word: 'leader' },
            title: 'Jason Klohr, Associate Head of School',
          },
          {
            chip: { word: 'leader' },
            title: 'Britton Goodling, High School Interim Principal',
          },
          {
            chip: { word: 'leader' },
            title: 'Donna Deans, Middle School Principal',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees, 2026–2027',
            href: LEADERSHIP.url,
            text: 'The Session (the elders) of Christ Covenant Church appoints up to 15 trustees, each for a three-year term. The board hires only the Head of School. Drew Peterson is chairman, Brandon Ruby vice chairman, Courtney Silver secretary and Josh Grissom treasurer.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            href: WHO.url,
            text: '“The mission of Covenant Day School is to assist the Christian family by providing an education marked by a biblical worldview and academic excellence so that students are equipped to be salt and light for God’s glory.”',
          },
          {
            chip: { word: 'motto' },
            title: 'Every thought captive',
            text: '“We are taking every thought captive to the obedience of Christ.” From 2 Corinthians 10:5.',
          },
          {
            chip: { word: 'colors' },
            title: 'Navy blue',
            text: 'The school’s main color. Its mascot is the Lion.',
          },
        ],
      },
    ],
    sources: [FAQ, PROFILE, ABOUT, LEADERSHIP, STAFF, WHO, FACTS, ANNUAL_REPORT],
    verify: [
      'About lists the accreditors and NCAIS under one “Accreditations & Affiliations” heading. The FAQ and the profile name only CSI, SACS/AdvancED and NCPSA as accreditors, so NCAIS prints as a membership.',
      'The profile and FAQ call CESA a candidacy among memberships; printed as the school frames it.',
      'The profile spells the memberships out: National Association of Secondary School Principals, North American Coalition for Christian Admissions Professionals, North Carolina Association of Independent Schools, “National Association for College Admissions Counseling” (NACAC) and Association of Middle Level Educators. Printed as acronyms, as Cannon and Davidson Day do.',
      'Helmer’s bio also names his family; left out (no personal staff detail). His start date as head is not published.',
      'The Lower School principal is not named on any page read. The first three Heads of School are not named.',
      'The board’s fifteen 2026–2027 names include the Head of School, ex officio. Only the officers are printed.',
      'The school’s verse is 2 Corinthians 10:5b; the entry says 10:5 for plain reading.',
    ],
  },

  finances: {
    headline:
      'Covenant Day’s operating budget for 2025–26 was $19,045,463. Gifts that year came to $3,398,164, and its endowments held $8,384,504 on June 30, 2026.',
    cells: [
      {
        icon: 'doc',
        title: 'Operating budget',
        value: '$19,045,463',
        text: 'Income and spending for 2025–26, from the school’s Annual Report.',
      },
      {
        icon: 'bars',
        title: 'Tuition and fees',
        value: '$19,822,600',
        text: 'Gross tuition and fees in the 2025–26 budget, before financial aid and discounts.',
      },
      {
        icon: 'bars',
        title: 'Paid by tuition and school revenue',
        value: '98%',
        text: 'The share of the operating budget paid by net tuition and other school revenue.',
      },
      {
        icon: 'bars',
        title: 'Interest and endowment draw',
        value: '$280,000',
        text: 'Other income in the 2025–26 budget.',
      },
      {
        icon: 'heart',
        title: 'Support from the church',
        value: '$234,000',
        text: 'Christ Covenant Church’s direct support in the 2025–26 budget. The church also funds and keeps up some buildings students use every day.',
      },
      {
        icon: 'heart',
        title: 'Gifts to the budget',
        value: '$115,000',
        text: 'Donations that support the 2025–26 operating budget.',
      },
      {
        icon: 'bars',
        title: 'Salaries and benefits',
        value: '$14,205,437',
        text: 'Employee pay, benefits and related costs in the 2025–26 budget.',
      },
      {
        icon: 'bars',
        title: 'Classroom and operating costs',
        value: '$2,100,301',
        text: 'Curriculum, classroom needs, technology and other operating costs.',
      },
      {
        icon: 'bars',
        title: 'Buildings and facilities',
        value: '$1,419,125',
        text: 'Support for buildings and facilities in the 2025–26 budget.',
      },
      {
        icon: 'bars',
        title: 'Athletics and Warner Park',
        value: '$892,000',
        text: 'Athletics and upkeep of Warner Park in the 2025–26 budget.',
      },
      {
        icon: 'bank',
        title: 'Endowments',
        href: ENDOWMENTS.url,
        value: '$8,384,504',
        text: 'An endowment is money a school invests and draws on each year. This is the value of the school’s eight named endowments on June 30, 2026; most pay for scholarships.',
      },
      {
        icon: 'heart',
        title: 'Lions Fund',
        href: LIONS_FUND.url,
        value: '$458,110',
        text: 'The school’s annual fund, given in 2025–26. Gifts go to the school’s greatest needs.',
      },
      {
        icon: 'heart',
        title: 'All cash gifts, 2025–26',
        value: '$3,398,164',
        text: 'Every cash gift that year, including the capital campaign.',
      },
      {
        icon: 'users',
        title: 'Donors, 2025–26',
        value: '629',
        text: 'Parents, grandparents, alumni, staff, board members and friends who gave.',
      },
      {
        icon: 'heart',
        title: 'Forever Covenant campaign goal',
        href: FOREVER.url,
        value: '$10.5 million',
        text: 'A capital campaign to rebuild Warner Park with a field house, an eight-lane track and stadium seating.',
      },
      {
        icon: 'heart',
        title: 'Raised so far',
        href: FOREVER.url,
        value: '$7.5 million',
        text: 'Raised toward the goal, according to the school.',
      },
      {
        icon: 'heart',
        title: 'Warner Park gifts, 2025–26',
        href: FOREVER.url,
        value: '$2,707,136',
        text: 'Cash given to the campaign in 2025–26.',
      },
    ],
    sources: [ANNUAL_REPORT, LIONS_FUND, FOREVER, ENDOWMENTS],
    verify: [
      'The Annual Report’s Total Debt and Debt Service lines and the campaign page’s debt paragraph are left out on purpose (user, 2026-12-16: no debt on any Glance card). Do not add them back. The four expense cells therefore do not add up to the budget; no text may say they do.',
      'The budget’s “Less: Financial Aid & Base Discounts $1,406,137” line is printed in Financial Aid & Tuition, not here (user decision 2026-12-22).',
      'Church support: the budget line is $234,000; page 5 of the same report says “currently $241,000”. The budget line is printed, dated 2025–26.',
      '98% is from the Forever Covenant page (“funded 98% by net tuition and other school revenue”), undated.',
      'The school files no Form 990 (IRS religious organization, EIN 56-1656570). Net assets are not published.',
      'The eight named endowments: Cedarholm, Reeder, Rice Diversity, Faith, Excellence in Teaching, Faculty, McKnight and Roper. The page explains each; most fund need-based scholarships.',
      'Left out: the Booster Club ($92,565) and Covenant Arts ($22,700) giving lines, endowment gifts ($30,946), other gifts ($86,707) and the $691,028 non-capital total.',
    ],
  },

  history: {
    headline:
      'Covenant Day opened in 1989 with 149 students in kindergarten through grade 5. Its first high school opened in 2005, and its current high school building in 2016.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1989' },
            title: 'Covenant Day opens',
            text: 'Christ Covenant Church and a small group of men and women start the school with ten paid teachers, a handful of volunteers and 149 students in kindergarten through grade 5.',
          },
          {
            chip: { year: '1991' },
            title: 'Wilcox C Building',
            text: 'The school’s first building for its middle school.',
          },
          {
            chip: { year: '1999' },
            title: 'Warner Park',
            text: 'The first fields are built. The park is named for Anne Warner, the school’s first athletic director.',
          },
          {
            chip: { year: '2000' },
            title: 'Lions Theater',
            text: 'The theater is added to the Wilcox C Building.',
          },
          {
            chip: { year: '2004' },
            title: 'Tennis courts',
            text: 'The school builds its tennis courts.',
          },
          {
            chip: { year: '2005' },
            title: 'The first high school opens',
            text: 'It meets in what is now the middle school building.',
          },
          {
            chip: { year: '2006' },
            title: 'First graduating class',
            text: 'The first class graduates from the high school.',
          },
          {
            chip: { year: '2011' },
            title: 'New space and fields',
            text: 'The Wilcox C Building adds to its Fireplace Room and an Academic Resources suite. Warner Park gains baseball, soccer and practice fields and a tennis pavilion.',
          },
          {
            chip: { year: '2013' },
            title: 'Butterfly Garden',
            text: 'The first Butterfly Garden is planted behind the A Building.',
          },
          {
            chip: { year: '2016' },
            title: 'The current high school building',
            text: 'It opens, and the lower school gets new playground equipment.',
          },
          {
            chip: { year: '2024' },
            title: 'Covenant Field/Davis Track',
            text: 'A field and track that give middle school students an outdoor play area, more outdoor PE and a practice space for track and field.',
          },
          {
            chip: { year: '2025' },
            title: 'Worship and choir room',
            text: 'Construction begins on an addition to the Wilcox C Building.',
          },
          {
            chip: { year: '2025' },
            title: 'Forever Covenant',
            href: FOREVER.url,
            text: 'The school launches the capital campaign’s first phase, at Warner Park.',
          },
          {
            chip: { year: '2026' },
            title: 'The 1989 Society',
            text: 'The school’s giving circle, renamed from the Leadership Circle for the year the school was founded.',
          },
          {
            chip: { year: '2027' },
            title: 'Warner Park’s new facilities',
            href: FOREVER.url,
            text: 'Targeted to be ready for use by fall 2027.',
            muted: 'A target, not a finished project.',
          },
        ],
      },
    ],
    sources: [ABOUT, PROFILE, FOREVER, ANNUAL_REPORT, FACTS],
    verify: [
      '2006 is from the profile (“Since 2006, the year of its first graduating class” is College Support’s wording; registered dependent). No live page dates the first class.',
      'The timeline also notes the 2016 playground and the 2011 pavilion; both kept. No founders are named beyond Christ Covenant Church and “a small group of men and women”.',
      'The 1989 Society was formerly called the Leadership Circle (Annual Report p. 2: “introducing the 1989 Society … (formerly Leadership Circle)”), so the entry says it was renamed.',
    ],
  },
}
