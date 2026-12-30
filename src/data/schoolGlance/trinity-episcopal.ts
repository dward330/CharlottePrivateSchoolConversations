// Trinity Episcopal School — School at a Glance. The area's second K–8 school and
// the last roster school to get the section.
//
// Every fact is from the school's own pages and documents, read 2026-12-23 in
// Claude in Chrome and re-checked the same day. tescharlotte.org is Finalsite: the
// At a Glance counters were read from textContent. The 2026-2027 School Profile
// (linked from At a Glance) and the 2025-26 Impact Report (a Google Drive PDF
// linked from the News page) were downloaded from those links. The Voice, Fall
// 2026, is a flipbook embedded on the Alumni page. The Spring 2025 Voice article
// behind the 1997 entry is the school's own article; its file sits on the award
// organizer's server and is linked from the school's Feb 12, 2026 news post. Net
// assets are from the school's own Form 990 for the year ending June 30, 2025,
// read on ProPublica Nonprofit Explorer: the secondary source for financials the
// site does not publish (user, 2026-12-15). The full record, every quote with its
// URL, the facts the school states two ways and the facts it does not state are in
// source-material/school-at-a-glance/trinity-episcopal/
//   Trinity Episcopal School - School at a Glance - Official Site Research.md
//
// User decisions (2026-12-23):
//  1. The Spring 2025 Voice article counts as a school source ("Use it, cite the
//     post"): the 1997 History entry and the founding board chair print, cited
//     through the school's news post.
//  2. The ratio tile is the Middle School's 20:1, with the Lower School's 22:2
//     and 24:2 in its small print. The site prints no school-wide ratio.
//
// Kept out on purpose: every student's and donor's name (the Impact Report's
// donor lists, the alumni and admissions quotes, The Voice's commencement and
// alumni pages); staff emails; comparisons ("The only independent K-8 school in
// uptown Charlotte", the two "Charlotte's Best Private School Awards"); figures
// other areas hold ($2.1 million in financial support and 31%, the 10
// service-learning partners, the 16 enrichment courses); the gender split (the
// school is coed); the 990's total liabilities (user, 2026-12-16, no-debt rule),
// revenue and expenses; the earlier heads of school the 990 alone names.
//
// Facts here are also printed by five other areas, and must match them (each
// pair is registered in scripts/data_dependents.json): High School Placement's
// 1,060 graduates of the Classes of 2004–2026 and its first class of 2004;
// Student Clubs' Honor Code, adopted 2003; Faith & Spiritual Life's mission
// quote and Head Chaplain; Financial Aid & Tuition's 419 enrollment, its $11.09M
// operating budget tile (the profile's "$11.09 million", printed here as written)
// and the Mayor Vi Lyles Endowed Scholarship; and Admissions' Fé Patriciu,
// Chief Enrollment Officer, the same title the Senior Leadership Team entry gives.
//
// `colors` are the school's own primary #002d56 and its stylesheet's labeled
// secondary #006f51, from source-material/branding/trinity-episcopal/ (the badge
// uses a graded #004a8e; this section uses the raw primary, as Charlotte Prep and
// Charlotte Latin do).

import type { Source } from '../../components/SourceRow.tsx'
import type { SchoolGlanceProgram } from '../schoolGlance.ts'

const BASE = 'https://www.tescharlotte.org'
const NEWS = '/about-us/news/news-landing-page/~board/news/post'
const src = (label: string, path: string): Source => ({
  label: `tescharlotte.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const GLANCE = src('Trinity At a Glance', '/about-us/trinity-at-a-glance')
const LEADERSHIP = src('School Leadership', '/about-us/school-leadership')
const STACULTY = src('Staculty (faculty and staff directory)', '/about-us/staculty')
const MISSION = src('Our Mission & Core Values', '/about-us/our-mission-core-values')
const ALUMNI = src('Alumni', '/community/alumni')
const BEYOND = src('Beyond the Classroom', '/academics/beyondclassroom')
const FUND = src('Trinity Fund', '/give/trinity-fund')
const TRUE_NORTH = src('True North', '/give/true-north')
const WAYS = src('Ways to Give (endowed funds)', '/give/ways-to-give')
const HONOR = src('The Honor Code', '/about-us/the-honor-code')
const STATE = src(
  '“Building the Next Chapter”: Highlights from State of the School, 2026',
  `${NEWS}/building-the-next-chapter-highlights-from-state-of-the-school`,
)
const GIVING_DAY = src(
  'First-Ever Giving Day a Success, Exceeds True North Goal, 2026',
  `${NEWS}/giving-day-2026-recap`,
)
const NINE_ELEVEN = src(
  '25 Years After 9/11, Trinity’s Hands Still Touch Ground Zero, 2026',
  `${NEWS}/25-years-after-911-trinitys-hands-still-touch-ground-zero`,
)
const MAGAZINE = src(
  'Trinity Magazine Wins International Award, 2026',
  `${NEWS}/trinity-magazine-wins-international-award`,
)
const PROFILE = src(
  '2026-2027 School Profile (PDF)',
  'https://resources.finalsite.net/images/v1790266877/tescharlotteorg/jraele9yxiqjc8nohifm/26-27SchoolProfile.pdf',
)
const IMPACT = src(
  'Impact Report for 25-26 Trinity Fund and True North Campaign (PDF)',
  'https://drive.google.com/file/d/117dozl5K3V5Sn8rPanAG_RjK0cYUA8_5/view',
)
const VOICE_F26: Source = {
  label: 'The Voice, Fall 2026 (the school’s magazine, on its Alumni page)',
  url: 'https://heyzine.com/flip-book/947906b388.html',
}
const VOICE_SP25: Source = {
  label: 'The Voice, Spring 2025: “Langston Hughes Slept Here” (linked from the school’s news)',
  url: 'https://static1.squarespace.com/static/57532abf27d4bd17be970a61/t/69446d93b0d71a45495a6655/1766092179461/2025-QYCY5R-02-1-RPA3.pdf',
}
const TAX: Source = {
  label: 'Form 990 tax filing, year ending June 30, 2025 (ProPublica Nonprofit Explorer)',
  url: 'https://projects.propublica.org/nonprofits/organizations/562059568/202610559349300231/full',
}

export const trinityEpiscopal: SchoolGlanceProgram = {
  colors: { brand: '#002d56', gold: '#006f51' },
  stats: [
    { value: '419', label: 'students enrolled', note: 'kindergarten through grade 8, 2026–27' },
    { value: '20:1', label: 'Middle School students per teacher', note: 'Lower School: 22:2 and 24:2' },
    { value: '1,060', label: 'alumni', note: 'graduates since the first class in 2004' },
    { value: '2000', label: 'year founded', note: 'in First Ward, uptown Charlotte' },
  ],

  // Lower School is 22:2 and 24:2, so 12 at most per teacher. Middle School is 20:1.
  numbers: { students: 419, perTeacher: 12, perTeacherRange: { from: 11, to: 12 }, perTeacherMiddle: 20 },

  size: {
    headline:
      'Trinity enrolls 419 students in kindergarten through grade 8, on one campus in uptown Charlotte. Its Middle School has 20 students per teacher.',
    cells: [
      {
        icon: 'users',
        title: 'Students enrolled',
        value: '419',
        text: 'Kindergarten through grade 8 in 2026–27, from the school’s At a Glance page and profile.',
      },
      {
        icon: 'users',
        title: 'Students in each division',
        status: 'notStated',
        text: 'The school does not publish enrollment for the Lower and Middle Schools.',
      },
      {
        icon: 'users',
        title: 'Grades served',
        value: 'K–8',
        text: 'The Lower School runs from kindergarten through grade 5, and the Middle School grades 6–8.',
      },
      {
        icon: 'chart',
        title: 'Lower School students per teacher',
        value: '22:2 and 24:2',
        text: 'For kindergarten through grade 2, and grades 3–5, from the At a Glance page.',
      },
      {
        icon: 'chart',
        title: 'Middle School students per teacher',
        value: '20:1',
        text: 'Grades 6–8, from the At a Glance page. It is not the same as class size.',
      },
      {
        icon: 'monitor',
        title: 'Average class size',
        status: 'notStated',
        text: 'The school does not give a class size.',
      },
      {
        icon: 'pin',
        title: 'ZIP codes represented',
        value: '25',
        text: 'Where families live, from the At a Glance page.',
      },
      {
        icon: 'pin',
        title: 'Campus',
        status: 'notStated',
        text: 'One campus at 750 E. 9th Street, in First Ward. The school does not give its size.',
      },
      {
        icon: 'pin',
        title: 'Walks to ImaginOn',
        value: '200,000+',
        text: 'Steps walked to and from the ImaginOn library each year, from the At a Glance page.',
      },
      {
        icon: 'refresh',
        title: 'Re-enrollment rate',
        status: 'notStated',
        text: 'The school said in February 2026 that the share of students leaving had been cut nearly in half over the past 3 years. It does not publish the rate.',
      },
      {
        icon: 'users',
        title: 'Alumni',
        value: '1,060',
        text: 'Graduates of the Classes of 2004–2026, from the school’s profile.',
      },
      {
        icon: 'refresh',
        title: 'Class of 2026 “lifers”',
        value: '30',
        text: 'Graduates the school calls “lifers”, from its Fall 2026 magazine.',
      },
    ],
    note: {
      strong: 'Race, as the school reports it.',
      text: 'White 65%, Black or African American 18%, Two or More Races 8%, Latino or Hispanic 6%, Asian 1%, not reported 2%. From the 2026–27 profile.',
    },
    sources: [GLANCE, PROFILE, BEYOND, ALUMNI, STATE, VOICE_F26],
    verify: [
      'Alumni: GLANCE and the profile give 1,060 (Classes of 2004-2026); the Alumni page says “nearly 1,100”. The specific figure on two pages is printed.',
      'Lifers: the commencement article and The Voice Fall 2026 say “one of 30 Trinity “lifers””; the news board’s summary line says 31.',
      'No live page defines “lifer”: The Voice marks lifers with a dagger and gives no definition. The High School Placement code comment’s “students enrolled since Kindergarten” is from an older source, so no definition is printed.',
      'Steps: GLANCE says “200,000+”; Beyond the Classroom says “nearly 200,000” and calls it “the ImaginOn library”. GLANCE is printed.',
      'The 22:2 and 24:2 ratios look like two teachers in a class of 22 or 24, but no page says so, so no class size is derived.',
      'Campus size and enrollment by division: not on At a Glance, the profile, the Lower and Middle School pages or the Admissions pages.',
      'Left out: the gender split (48% / 52%; the school is coed); “The only independent K-8 school in uptown Charlotte” and the two “Charlotte’s Best Private School Awards” (comparisons).',
    ],
  },

  faculty: {
    headline:
      'Trinity has 59 faculty, 28 administrative staff and 7 Extended Day and support staff. It does not say how many hold advanced degrees.',
    cells: [
      {
        icon: 'users',
        title: 'Faculty',
        value: '59',
        text: 'Teachers in 2026–27, from the school’s profile.',
      },
      {
        icon: 'users',
        title: 'Administrative staff',
        value: '28',
        text: 'From the same profile.',
      },
      {
        icon: 'users',
        title: 'Extended Day & support staff',
        value: '7',
        text: 'From the same profile.',
      },
      {
        icon: 'cap',
        title: 'Advanced degrees',
        status: 'notStated',
        text: 'The school does not say how many teachers hold an advanced degree.',
      },
      {
        icon: 'cap',
        title: 'Staff pursuing advanced degrees',
        value: '7',
        text: 'Supported by the Trinity Fund in 2025–26, from the school’s Impact Report.',
      },
      {
        icon: 'clock',
        title: 'How long teachers stay',
        status: 'notStated',
        text: 'The school does not give average tenure or years of experience.',
      },
      {
        icon: 'clock',
        title: 'Professional development',
        value: 'More than 2,300',
        text: 'Hours for faculty and staff in 2025–26, paid for by the Trinity Fund.',
      },
    ],
    note: {
      strong: 'Staculty.',
      text: 'The school’s own word for its faculty and staff together.',
    },
    sources: [PROFILE, IMPACT, STACULTY],
    verify: [
      'The staff directory is a staff list, not a count the school publishes; no count was made from it. The Form 990’s employee count is evidence for finances only.',
      'Advanced degrees and tenure: not on At a Glance, the profile, the directory, the Academics pages, the Impact Report or The Voice Fall 2026.',
    ],
  },

  governance: {
    headline:
      'SAIS accredits Trinity. Imana Sherrill is Head of School, and Sommers Errington chairs the Board of Trustees.',
    groups: [
      {
        entries: [
          {
            chip: { word: 'accredited' },
            title: 'Southern Association of Independent Schools (SAIS)',
            text: 'The school’s accreditor.',
          },
          {
            chip: { word: 'member' },
            title: 'Associations',
            text: 'NAIS, NCAIS and the National Association of Episcopal Schools.',
          },
          {
            chip: { word: 'head' },
            title: 'Imana Sherrill, Head of School',
            href: LEADERSHIP.url,
            text: 'She is also the Interim Head of Lower School in 2026–27.',
          },
          {
            chip: { word: 'leader' },
            title: 'Tracy Onze, Head of Middle School',
          },
          {
            chip: { word: 'leader' },
            title: 'Senior Leadership Team',
            text: 'Adam Coleman, Chief Financial Officer · Stephanie Griffin, Assistant Head of School for Academics · Ayeola Elias, Assistant Head of School for Belonging and Community Engagement · The Rev. Lindsey Peery, Head Chaplain · Fé Patriciu, Chief Enrollment Officer · Dallas Schwerin, Director of Facilities · Monica Johnson, Chief of Staff to the Head of School.',
          },
          {
            chip: { word: 'board' },
            title: 'Board of Trustees',
            href: LEADERSHIP.url,
            text: 'Sommers Errington is Chair, Eugene Brown Past Chair, John Laughlin Treasurer and Sharai Lavoie Secretary. David Keesler and Angus Mcbryde are Senior Trustees.',
          },
          {
            chip: { word: 'mission' },
            title: 'The school’s mission',
            text: '“Trinity Episcopal School is committed to the breadth of the Episcopal tradition in both its unity and diversity. A student of Trinity Episcopal School is challenged to academic excellence while honored as an individual with unique potential. As faculty and families influence young lives, students themselves are affirmed as ambassadors of grace, and as citizens who live and teach an ethic of service and respect for others. A student of Trinity Episcopal School is trained in the example of Christ and toward stewardship of a healthy body, lively soul, and discerning mind.”',
          },
          {
            chip: { word: 'mission' },
            title: 'Three core values',
            href: MISSION.url,
            text: 'Creating scholars, nurturing spirituality and embracing diversity.',
          },
        ],
      },
    ],
    sources: [PROFILE, VOICE_F26, LEADERSHIP, STACULTY, MISSION],
    verify: [
      'Accreditation: the profile lists only SAIS; The Voice Fall 2026’s masthead says SAIS accredits and NAIS, NCAIS and NAES are memberships. The Feb 11, 2026 State of the School post mentions “the school’s self-study through the National Association of Episcopal Schools as part of Trinity’s accreditation”. The footer shows all four logos.',
      'Titles are the 2026-27 School Leadership page’s. The Feb 2026 post used older ones (“Director of Admission and Financial Support Fé Vivas Patriciu”, “Director of Diversity, Equity, and Belonging Ayeola Elias”).',
      'The board page lists 19 trustees and three ex officio members, but states no count, so none is printed.',
      'No live page gives the Head of School’s start year or names an earlier head besides the founder; the Form 990’s head-of-school lines are leads (a financial source only).',
      'The mission matches Faith & Spiritual Life’s quote, byte for byte (registered dependent). Admissions names Fé Patriciu with the same title.',
    ],
  },

  finances: {
    headline:
      'Trinity’s endowment is more than $25 million. Its 2026–27 operating budget is $11.09 million, and its fourth capital campaign, True North, drew $5,097,806 in pledges.',
    cells: [
      {
        icon: 'bank',
        title: 'Endowment',
        value: 'More than $25 million',
        text: 'An endowment is money the school invests and draws on each year. Reported to families in February 2026.',
      },
      {
        icon: 'bank',
        title: 'Net assets',
        value: '$43,584,727',
        text: 'What the school owns minus what it owes, on June 30, 2025, from its federal tax filing (Form 990).',
      },
      {
        icon: 'bars',
        title: 'Operating budget, 2026–27',
        value: '$11.09 million',
        text: 'From the school’s profile.',
      },
      {
        icon: 'bars',
        title: 'Tuition’s share of cost',
        value: '70%',
        text: 'The school says tuition covers only 70% of the cost of a Trinity education.',
      },
      {
        icon: 'heart',
        title: 'Trinity Fund, 2025–26',
        href: FUND.url,
        value: '$584,262',
        text: 'Raised by the school’s yearly fund, which bridges the gap between tuition and costs.',
      },
      {
        icon: 'bars',
        title: 'Share of the operating budget',
        value: '5%',
        text: 'The part of the 2025–26 budget the Trinity Fund covered.',
      },
      {
        icon: 'users',
        title: 'Family participation',
        value: '92%',
        text: 'Families who gave to the Trinity Fund in 2025–26.',
      },
      {
        icon: 'users',
        title: 'Donors',
        value: '508',
        text: 'Donors to the Trinity Fund in 2025–26, from the Impact Report.',
      },
      {
        icon: 'heart',
        title: 'True North',
        href: TRUE_NORTH.url,
        value: '$5,097,806',
        text: 'Pledged to the school’s fourth capital campaign, completed in May 2026. The school’s page rounds it to $5.1 million.',
      },
      {
        icon: 'users',
        title: 'True North family participation',
        value: '41%',
        text: 'Families who gave or pledged to the campaign.',
      },
      {
        icon: 'users',
        title: 'True North donors',
        value: '263',
        text: 'From the Impact Report.',
      },
    ],
    note: {
      strong: 'Named endowed funds.',
      text: 'Families can give to four named funds. Two are The Trinity Endowment and the Faculty and Staff Compensation and Benefits Endowment. The other two are the Mayor Vi Lyles Endowed Scholarship and the Tom Franz Outstanding Teaching and Service Endowment.',
    },
    sources: [STATE, TAX, PROFILE, FUND, IMPACT, TRUE_NORTH, GIVING_DAY, WAYS],
    verify: [
      'Form 990 for July 2024 – June 2025 (TY 2024), submitted 2026-02-24, ObjectId 202610559349300231, EIN 56-2059568; read on ProPublica 2026-12-23. Net assets: Part I line 22. Schedule D Part V line 1g gives the endowment as $22,047,100 at June 30, 2025 (12.683% board-designated, 87.317% permanent): an earlier date than the school’s February 2026 “more than $25 million”, so the two are never compared on the page.',
      'Total liabilities (Part I line 21) are left out on purpose: the user’s no-debt rule (2026-12-16).',
      'The 990’s revenue ($16,157,612) and expenses ($13,656,485) are recorded in the research, not printed: a different measure from the profile’s operating budget.',
      'Interim Trinity Fund figures in 2026 news ($525,000 and 90%; more than $531,000) are superseded by the Impact Report’s year-end figures. The report’s “The 26-27 Trinity Fund reached—and exceeded—its goal” line is a slip in a 2025-26 report.',
      'The Trinity Fund page’s “Help us reach 100% family participation in the 26-27 Trinity Fund” is a goal with no dollar figure; not printed.',
      'Not printed: the Impact Report’s and At a Glance’s $2.1 million in financial support (Financial Aid & Tuition’s area).',
      'The operating budget is the same figure as Financial Aid & Tuition’s $11.09M tile, and the Mayor Vi Lyles Endowed Scholarship is named there too (registered dependents).',
    ],
  },

  history: {
    headline:
      'Trinity opened in 2000 in Charlotte’s First Ward, after founding families sought the site in 1997. Its first eighth-grade class graduated in 2004.',
    groups: [
      {
        entries: [
          {
            chip: { year: '1997' },
            title: 'Founding families seek a site',
            href: MAGAZINE.url,
            text: 'Families hoping to open an Episcopal school ask the city to sell them the land at 9th and McDowell Streets. Ted Rast is the founding chair of the Board of Trustees.',
          },
          {
            chip: { year: '2000' },
            title: 'Trinity Episcopal School opens',
            text: 'Its founding head of school is Father “Smokey” Oats.',
          },
          {
            chip: { year: '2001' },
            title: 'Learning cottages and a banner of hope',
            href: NINE_ELEVEN.url,
            text: 'In its second year, the school still works out of learning cottages. After 9/11, students and families paint banners for St. Paul’s Chapel near Ground Zero, where one still hangs.',
          },
          {
            chip: { year: '2003' },
            title: 'The Honor Code',
            href: HONOR.url,
            text: 'Written by Middle School students and adopted that year.',
          },
          {
            chip: { year: '2004' },
            title: 'The first eighth-grade class graduates',
            text: 'In June 2004, from the school’s profile.',
          },
          {
            chip: { year: '2025' },
            title: 'True North goes public',
            href: TRUE_NORTH.url,
            text: 'In September, on the 25th anniversary of the school’s ribbon-cutting.',
          },
          {
            chip: { year: '2026' },
            title: 'The first Giving Day',
            href: GIVING_DAY.url,
            text: 'On May 1, it carries True North past its $5 million goal.',
          },
        ],
      },
    ],
    sources: [MAGAZINE, VOICE_SP25, PROFILE, GLANCE, NINE_ELEVEN, HONOR, TRUE_NORTH, GIVING_DAY, VOICE_F26],
    verify: [
      'User decision 2026-12-23: the Spring 2025 Voice article (“Langston Hughes Slept Here”) is the school’s own; its file sits on the award organizer’s server, so the 1997 entry links the school’s Feb 12, 2026 news post that links it.',
      '2000: “Founded: 2000” (profile) and “Year of Trinity’s founding” (At a Glance); “Oats, Trinity’s founding head of school” (Sep 10, 2026 news post). The ribbon-cutting’s 25th anniversary fell in September 2025.',
      'No live page dates the main school building, or names a head of school between the founder and Imana Sherrill. The Form 990’s head-of-school lines are leads.',
      'The 2003 and 2004 entries match Student Clubs (the Honor Code) and High School Placement (Classes of 2004–2026) (registered dependents).',
    ],
  },
}
