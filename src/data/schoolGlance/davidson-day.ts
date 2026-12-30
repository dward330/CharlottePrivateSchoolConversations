// Davidson Day School — School at a Glance.
//
// Every fact is from the school's own pages and one of its own current
// documents, read 2026-12-16 in Claude in Chrome (davidsonday.org is a
// Finalsite site, so each page was fetched same-origin inside a davidsonday.org
// tab and parsed for its text) and re-verified the same day. The About page's
// Fast Facts split each figure and its label into separate elements, so they
// were read from the parsed text, not the raw HTML. The Our History page's
// timeline is twelve image slides with no text, alt text or captions
// (`HistoryDates-1` … `-11` and `2HistoryDates`); each slide's year and
// sentence were read from the image. The document is the School Profile
// 2026–2027 (created 2026-09-29), linked from the live College Counseling
// page. Two figures, the endowment answer and the net assets, are from the
// school's own Form 990 (federal tax return), read on ProPublica Nonprofit
// Explorer: the secondary source for financials the school's site does not
// publish (user, 2026-12-15). The full record, every quote with its URL
// (K1–K58, S1–S31), the facts the school states two ways and the facts it does
// not state are in
// source-material/school-at-a-glance/davidson-day/
//   Davidson Day School - School at a Glance - Official Site Research.md
//
// Kept out on purpose: every student's name (the 2003 History slide prints a
// yearbook page, the homepage's Hall of Fame post names athletes, the 2020
// slide shows a video-call grid); staff families (a news post describes the
// new assistant heads' families) and staff emails; any debt or liability
// figure, and the strategic plan's "responsible debt management" (user,
// 2026-12-16); the 990's non-financial counts, revenue and expenses; a
// 2026–27 tactic about a Mecklenburg Highway property the site does not
// explain; the homepage's team, sport, title and AP course counts (other
// areas); a third-party ranking of the town; the Early Childhood page's
// "only independent school in Lake Norman …" (a comparison); and the welcome
// letter's 545 students and 80 faculty and staff (an older figure, and a lead
// that shares its sentence; user, 2026-12-16); and the "approximate" 920
// graduates a teacher gave at the 25th-anniversary celebration (unclear what it
// counts and over what period; removed at the user's review, 2026-12-16).
//
// Restated from other areas, and they must match (registered in
// scripts/data_dependents.json): the 184 Upper School students and the SACS
// and SAIS accreditation with the NAIS, NCAIS, NCISAA, ERB, College Board,
// NACAC, SACAC and ACCIS memberships (College Support); the fifteen-acre
// campus and the 565 enrollment (Sports); History's 2024 NCISAA 2A Wells Fargo
// Cup and seven state titles (the Cup ledger in src/data/wellsFargoCup.ts and
// Sports' Cup point sources); and History's 2008 gym and auditorium, today
// Yates Gymnasium and Gordon Theater (The Arts).
//
// `colors` are the pair Davidson Day's Learning Support section already uses,
// navy #062042 and red #C41A3B. davidsonday.org paints the navy, rgb(6, 32,
// 66), on its section headings (h2.fsElementTitle) and some content panels,
// and the red, rgb(196, 26, 59), on its search buttons and its solid primary
// buttons: read in Claude in Chrome on 2026-12-16. The school's Fast Facts
// give its colors as red, white and navy. src/data/brands.ts has a badge blue,
// #1e5fd1.

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.davidsonday.org'
const src = (label: string, path: string): Source => ({
  label: `davidsonday.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const NEWS = '/p/~board/all-school-news/post'

const ABOUT = src('About Davidson Day (Fast Facts)', '/about/about-davidson-day')
const HISTORY = src('Our History', '/about/our-history')
const CAMPUSES = src('Our Campuses', '/about/our-campuses')
const GATEWAY = src('Gateway Campus', '/about/our-campuses/gateway-campus')
const LEADERSHIP = src('Our Leadership', '/about/leadership')
const HEAD = src('Head of School', '/about/head-of-school')
const MISSION = src('Mission and Core Values', '/about/mission-and-core-values')
const PLAN = src('Strategic Plan', '/about/strategic-plan')
const PLAN_PROCESS = src(
  'Strategic Plan: A Collaborative Process',
  '/about/strategic-plan/a-collaborative-process',
)
const ACADEMICS = src('Academics at Davidson Day', '/academics/academics-at-davidson-day')
const EARLY_CHILDHOOD = src('Early Childhood', '/academics/early-childhood')
const COUNSELING = src(
  'College Counseling (links the profile)',
  '/academics/college-counseling',
)
const PEOPLE = src('Our People', '/about/our-people')
const FUND = src('Davidson Day Fund', '/get-involved/davidson-day-fund')
const WELCOME = src('Welcome to Davidson Day', '/admission/welcome-to-davidson-day')
const NEW_HEAD = src(
  'News: Davidson Day Welcomes New Head of School',
  `${NEWS}/davidson-day-welcomes-new-head-of-school`,
)
const LEADERSHIP_26 = src(
  'News: Davidson Day Announces Leadership Changes for 26-27 School Year',
  `${NEWS}/davidson-day-announces-leadership-changes-for-26-27-school-year`,
)
const ASSISTANT_HEADS = src(
  'News: Davidson Day Announces New Middle & Upper School Assistant Division Heads',
  `${NEWS}/davidson-day-announces-new-middle-upper-school-assistant-division-heads`,
)
const NEW_MISSION = src(
  'News: Davidson Day Announces New Mission Statement and Core Values',
  `${NEWS}/davidson-day-announces-new-mission-statement-and-core-values`,
)
const NEW_CAMPUS = src(
  'News: Davidson Day Announces New Campus',
  `${NEWS}/davidson-day-announces-new-campus`,
)
const PROFILE: Source = {
  label: 'davidsonday.org — School Profile 2026–2027 (PDF)',
  url: 'https://resources.finalsite.net/images/v1790855129/davidsondayorg/nlxzlvymosnampuadraw/2526CollegeProfile.pdf',
}
const TAX: Source = {
  label: 'Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)',
  url: 'https://projects.propublica.org/nonprofits/organizations/111976223/202611339349303721/full',
}

export const davidsonDay: SchoolGlanceProgram = {
  colors: { brand: '#062042', gold: '#C41A3B' },
  stats: [
    { value: '565', label: 'students enrolled', note: 'age 2 through grade 12' },
    { value: '8:1', label: 'students per teacher', note: 'the school’s student-to-teacher ratio' },
    { value: '1999', label: 'year founded', note: 'opened as Acclaim Academy of Davidson' },
    { value: '14', label: 'average class size', note: 'students in a typical class' },
  ],

  numbers: { students: 565, perTeacher: 8 },

  size: {
    headline:
      'Davidson Day enrolls 565 students, from age 2 through grade 12, on a 15-acre campus in Davidson. It has 8 students per teacher, and its average class has 14.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '565',
        text: 'Age 2 through grade 12, from the school’s About page and its 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Upper School students',
        value: '184',
        text: 'Students in grades 9–12, from the 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Lower and Middle School students',
        status: 'notStated',
        text: 'The school does not give enrollment below grade 9.',
      },
      {
        icon: 'chart',
        title: 'Students per teacher',
        value: '8:1',
        text: 'The school’s student-to-teacher ratio, from its About page. This is not the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size',
        value: '14',
        text: 'From the school’s About page.',
      },
      {
        icon: 'monitor',
        title: 'Average class size, Upper School',
        value: '12',
        text: 'From the 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'Age 2–grade 12',
        text: 'Early Childhood, Lower, Middle and Upper School.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        value: '15 acres',
        text: 'One campus at 750 Jetton Street in Davidson, its home since 2007. Eight acres are fields, playgrounds and woods by Lake Davidson.',
      },
      {
        icon: 'pin',
        title: 'Gateway Campus',
        href: GATEWAY.url,
        value: '38,000 square feet',
        text: 'A second campus across the street at 131 Davidson Gateway Drive, expected in fall 2028. It will hold Upper School labs and the Diploma Distinctions program.',
      },
      {
        icon: 'pin',
        title: 'Where families live',
        value: 'Mecklenburg and Iredell',
        text: 'Families come from towns in these two counties, from the Head of School’s welcome letter.',
      },
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        status: 'notStated',
        text: 'The school does not publish how many students return each year.',
      },
    ],
    sources: [
      ABOUT,
      PROFILE,
      COUNSELING,
      CAMPUSES,
      GATEWAY,
      ACADEMICS,
      EARLY_CHILDHOOD,
      WELCOME,
    ],
    verify: [
      'Enrollment: the About page and the 2026–27 profile say 565; the Head of School’s welcome letter (not in the site’s menus) says 545. The live page wins.',
      'Ratio: four live pages say 8:1; the 2026–27 profile prints “6:1 STUDENT-FACULTY RATIO” with no division named (user, 2026-12-16: 8:1 only).',
      'Average class size 14 (About) and 12 (profile, Upper School) are different scopes, not a conflict.',
      'No alumni or graduate count is carried (user, 2026-12-16). The only figure, a teacher’s “approximate number” of 920 graduates at the March 2025 25th-anniversary celebration (news page), was removed as unclear in what it counts and over what period. Do not add it back.',
      'Upper School students (184) is also printed by College Support; the fifteen acres and 565 by Sports.',
      'Gateway Campus: the Gateway page says “approximately 38,000 square feet”; Our Campuses says “38,000 square feet”.',
    ],
  },

  faculty: {
    headline:
      'The Upper School has 30 teachers. The school does not say how many teach in all, or how many hold advanced degrees.',
    cells: [
      {
        icon: 'users',
        title: 'Teaching faculty, Upper School',
        value: '30',
        text: 'Upper School teachers, from the 2026–27 profile.',
      },
      {
        icon: 'users',
        title: 'Teachers',
        status: 'notStated',
        text: 'The school does not say how many teachers it has across all grades.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees',
        status: 'notStated',
        text: 'The school does not give the share of teachers with an advanced degree.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not give average tenure or years of experience.',
      },
    ],
    note: {
      strong: 'Teachers’ credentials.',
      text: 'Some teachers are certified in gifted education or hold National Board Certification. Some have been named Outstanding Teachers of the Year, and some hold or are working toward master’s degrees and PhDs.',
    },
    sources: [PROFILE, COUNSELING, PEOPLE],
    verify: [
      'The directory’s “117 constituents” mixes faculty and staff; it is not a faculty count and is not printed.',
      'The welcome letter’s “80 faculty and staff” is a LEAD (user, 2026-12-16): it shares a sentence with the superseded 545.',
      'Our People gives no share of teachers with advanced degrees, only that some “hold or are pursuing” them.',
    ],
  },

  governance: {
    headline:
      'SACS and SAIS accredit Davidson Day. Andrew R. Bishop has led it since July 2024, and a volunteer Board of Trustees governs it.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Colleges and Schools',
            text: 'A regional accrediting body for schools and colleges (SACS), named in the school’s 2026–27 profile.',
          },
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Independent Schools',
            text: 'An accrediting body for independent schools in the South (SAIS), named in the 2026–27 profile.',
          },
          {
            chip: { word: 'member' },
            title: 'Associations',
            text: 'NAIS, NCAIS, NCISAA, ERB, College Board, NACAC, SACAC and ACCIS, as listed in its 2026–27 profile.',
          },
          {
            chip: { word: 'head' },
            title: 'Andrew R. Bishop, Head of School',
            href: HEAD.url,
            text: 'Head of School since July 1, 2024. The board chose him unanimously after a seven-month search. He held leadership roles at The Alexander Dawson School, Berwick Academy and Gould Academy.',
          },
          {
            chip: { word: 'leader' },
            title: 'Division heads',
            text: 'Liz McAlister leads Early Childhood and the Lower School. Andrew Griffith leads the Middle and Upper School.',
          },
          {
            chip: { word: 'leader' },
            title: 'Assistant division heads',
            text: 'Jeff Haddock, Assistant Head of Middle School, and Luke Diamond, Assistant Head of Upper School, began on July 1, 2026.',
          },
          {
            chip: { word: 'leader' },
            title: 'Leadership Team',
            text: 'Trent Brown, Director of Enrollment Management · Susan Cangianelli, Director of Human Resources · Megan Gray, Chief of Staff · Tia Hill, Director of College Counseling · Chuck LaRusso, Director of Learning Services · Jeremy Randazza, Director of Facilities · Chris Turner, Director of Athletics · Michael Smith, Director of Donor and Alumni Relations.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees',
            text: 'A volunteer board of parents, alumni and community members governs the school. Paul Thompson chairs it, Melissa Nelson Tate is the immediate past chair and Mike Sass is treasurer. The school lists every trustee by name.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            href: MISSION.url,
            text: '“Together, we empower students to embrace challenge, live with character, and lead with purpose.” Announced in 2025 with four CORE values: Courage, Ownership, Resilience and Empathy.',
          },
          {
            chip: { word: 'plan' },
            title: 'Moving Forward, Together',
            href: PLAN.url,
            text: 'The school’s five-year strategic plan, written during 2025–26. Its three pillars are Learning with Purpose, Growing with Character and Investing for the Future.',
          },
        ],
      },
    ],
    sources: [
      PROFILE,
      COUNSELING,
      LEADERSHIP,
      EARLY_CHILDHOOD,
      HEAD,
      NEW_HEAD,
      LEADERSHIP_26,
      ASSISTANT_HEADS,
      MISSION,
      NEW_MISSION,
      PLAN,
      PLAN_PROCESS,
    ],
    verify: [
      'SACS and SAIS are named only in the 2026–27 profile PDF, which the live College Counseling page links; no HTML page names an accreditor (as for Cannon and Charlotte Latin, user-accepted).',
      'The profile (created 2026-09-29) still calls Andrew Griffith “Head of Upper School”; the Leadership page and the 26-27 leadership news post say Head of Middle and Upper School from July 1, 2026.',
      'Liz McAlister: the Leadership page says “Head of Lower School”; the Early Childhood page says “Head of Early Childhood & Lower School” (read 2026-12-16).',
      'Michael Smith’s role is from the 26-27 leadership post and the Supporting Davidson Day page; he is not on the Leadership page’s team list.',
      'The board photo caption and the Board Membership list spell one trustee’s first name differently; no trustee list is printed, so nothing to reconcile.',
      'The “Finance & Capital Allocation Committee Chair” heading carries no name.',
      'The assistant heads’ news post describes their families; nothing about any family is carried.',
      'College Support also prints SACS, SAIS and the memberships.',
    ],
  },

  finances: {
    headline:
      'Davidson Day’s net assets were $12,756,183 on June 30, 2025, from its federal tax filing. The same filing reports no endowment.',
    cells: [
      {
        icon: 'bank',
        title: 'Endowment',
        value: 'None',
        text: 'An endowment is money the school invests and draws on each year. The school reports none on its federal tax filing (Form 990) for the year ending June 30, 2025.',
      },
      {
        icon: 'bank',
        title: 'Net assets',
        value: '$12,756,183',
        text: 'What the school owns minus what it owes, on June 30, 2025, from the same filing.',
      },
      {
        icon: 'heart',
        title: 'Davidson Day Fund',
        href: FUND.url,
        status: 'notStated',
        text: 'The school’s annual fund, which supports daily operations and programs. The school does not say how much it raises.',
      },
    ],
    note: {
      strong: 'A second campus at no building cost.',
      text: 'Haversack Corporation, a company owned by a Davidson Day family, is paying to build and outfit Gateway Campus. The school pays no construction costs.',
    },
    sources: [TAX, FUND, GATEWAY, NEW_CAMPUS],
    verify: [
      'Endowment: Form 990 for July 2024 – June 2025 (TY 2024), submitted 2026-05-13, ObjectId 202611339349303721, EIN 11-1976223; Part IV, line 10 answered “No”; Schedule D, Part V blank. Read on ProPublica 2026-12-16 (user, 2026-12-16: print “None”).',
      'Net assets: the same 990, Part I, line 22, end of year ($11,763,938 at the start).',
      'Total liabilities ($9,583,408, Part I line 21) are left out on purpose: the user’s no-debt rule (2026-12-16). So is the strategic plan’s “responsible debt management”.',
      'Revenue ($14,700,360) and expenses ($13,997,930), Part I lines 12 and 18, are recorded in the research, not printed.',
      'The 990’s 518 students, 177 employees, 70 volunteers and 15 board members are non-financial and not printed.',
      'The fund’s giving levels (Visionaries Council $25,000 and above … Patriots Circle up to $499) are on its page and not printed.',
    ],
  },

  history: {
    headline:
      'Davidson Day opened in 1999 as Acclaim Academy of Davidson, took its present name in 2001 and moved to Jetton Street in 2007. A second campus is expected in fall 2028.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1999' },
            title: 'Acclaim Academy of Davidson opens',
            href: HISTORY.url,
            text: 'On August 16, 1999, 54 students and ten teachers begin classes at 412 Armour Street, in a converted factory. Lake Norman families founded the school.',
          },
          {
            chip: { year: '2000' },
            title: 'A new name',
            text: 'The board approves the name Davidson Day School, and the school is incorporated.',
          },
          {
            chip: { year: '2001' },
            title: 'Davidson Day School',
            text: 'Acclaim Academy is officially renamed. Ninety-five students are enrolled, from pre-kindergarten through eighth grade.',
          },
          {
            chip: { year: '2003' },
            title: 'The Upper School opens',
            text: 'Its first ninth-grade class begins.',
          },
          {
            chip: { year: '2004' },
            title: 'Breaking ground on Jetton Street',
            text: 'Work starts on the new campus at 750 Jetton Street.',
          },
          {
            chip: { year: '2007' },
            title: 'The move to Jetton Street',
            text: 'The new campus opens for 2007–2008 with 330 students, from pre-kindergarten through 11th grade.',
          },
          {
            chip: { year: '2008' },
            title: 'A gym and an auditorium',
            text: 'They open for student use. Today they are Yates Gymnasium and Gordon Theater.',
          },
          {
            chip: { year: '2009' },
            title: 'The first graduates',
            text: 'Ten seniors graduate.',
          },
          {
            chip: { year: '2011' },
            title: 'The first team state championship',
            text: 'Girls’ varsity soccer wins it, then the next two state titles.',
          },
          {
            chip: { year: '2020' },
            title: 'Learning from home',
            text: 'In March the school moves to virtual learning for COVID-19. Classes return to campus in August.',
          },
          {
            chip: { year: '2024' },
            title: 'The 2A Wells Fargo Cup',
            text: 'The school wins the NCISAA 2A Wells Fargo Cup and seven state championships.',
          },
          {
            chip: { year: '2024' },
            title: 'Andrew R. Bishop arrives',
            text: 'He begins on July 1, in the school’s 25th-anniversary year.',
          },
          {
            chip: { year: '2025' },
            title: 'A new mission and CORE values',
            href: MISSION.url,
            text: 'Courage, Ownership, Resilience and Empathy.',
          },
          {
            chip: { year: '2025–26' },
            title: 'Moving Forward, Together',
            href: PLAN.url,
            text: 'The school community writes a five-year strategic plan.',
          },
          {
            chip: { year: '2026' },
            title: 'A new leadership structure',
            text: 'The Middle and Upper School come under one head, with two new assistant heads and the school’s first Director of Donor and Alumni Relations.',
          },
          {
            chip: { year: '2028' },
            title: 'Gateway Campus',
            href: GATEWAY.url,
            text: 'A second campus is expected to open in the fall, across the street at 131 Davidson Gateway Drive. Construction is planned to begin in early 2027.',
          },
        ],
      },
      {
        heading: 'Colors and mascot',
        entries: [
          {
            chip: { word: 'colors' },
            title: 'Red, white and navy',
            text: 'The teams are the Patriots, and the mascot is Normy the Eagle.',
          },
        ],
      },
    ],
    sources: [
      HISTORY,
      ABOUT,
      CAMPUSES,
      GATEWAY,
      NEW_HEAD,
      LEADERSHIP_26,
      ASSISTANT_HEADS,
      NEW_MISSION,
      PLAN_PROCESS,
      NEW_CAMPUS,
      PROFILE,
    ],
    verify: [
      'The History page’s timeline is twelve image slides with no text, alt text or captions; each year and sentence was read from the image.',
      'The 2003 slide prints a yearbook page of student names; none is carried.',
      'The 2024 slide says “seven state champsionships” [sic]; the entry paraphrases. It matches the Cup ledger (2A, 2023–24, place 1) and Sports’ seven 2023–24 titles.',
      'The 2011–13 girls’ soccer titles predate the Cup ledger (2020–21 on) and were not checked against the NCISAA archive.',
      'The founding factory is the “repurposed Liburdi Dimetrics Factory” (About, History text); the 1999 slide gives 412 Armour Street.',
      'No list of past heads of school, and no founder’s name, is published.',
      'Yates Gymnasium and Gordon Theater are named on Our Campuses; the 2008 slide says only “gym and auditorium”.',
      'Gateway Campus, read 2026-12-16: Haversack “plans to break ground … in late November or early December 2026, with construction beginning in earnest in early 2027”. The dated groundbreaking is left out because it may pass before the next check; the 2027 start and fall 2028 opening are printed.',
    ],
  },
}
