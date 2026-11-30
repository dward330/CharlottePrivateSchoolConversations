// Trinity Episcopal School — Faith & Spiritual Life (plan tesfaithlife, 2026-11-30).
//
// Every fact is from the school's own public pages and the documents they
// link, read 2026-11-29 and 2026-11-30 in two passes and re-checked against
// the live pages on 2026-11-30. The full record, the source URLs and the
// conflicts between the school's own pages are in
// source-material/faith-spiritual-life/trinity-episcopal/
//   Trinity Episcopal School - Faith and Spiritual Life - Official Site Research.md
//   Trinity Episcopal School - Faith and Spiritual Life - Second Pass Gap Research.md
//
// Kept out on purpose: every student's name, personal staff detail, trip
// prices and exact travel dates, and every LEAD (the old pre-2026 site read
// through the Wayback Machine, unlinked pages in the site search, the 2025-26
// news on a Lower School chaplain who is not on the 2026-27 pages, and the
// Impact Report donor lists). No Sponsoring Church card: no school page names
// a sponsoring parish or diocese. No belief-statement block: the school
// publishes no statement of faith (user decision 2026-11-30).
//
// `colors`: the brand blue is the school's from src/data/brands.ts; the green
// is the school's own --secondary-color (#006F51), declared on every page of
// its site (user decision 2026-11-30).

import type { Source } from '../../components/SourceRow.tsx'
import type { FaithLifeProgram } from '../faithLife.ts'

const BASE = 'https://www.tescharlotte.org'
const src = (label: string, path: string): Source => ({
  label: `tescharlotte.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const SPIRITUALITY = src('Spirituality', '/spirituality')
const IDENTITY = src('Our Episcopal Identity', '/spirituality/our-episcopal-identity')
const CHAPEL = src('Chapel', '/spirituality/chapel')
const FAITH_STUDIES = src('Faith Studies', '/spirituality/faith-studies')
const SERVICE = src('Service Learning', '/spirituality/service-learning')
const MISSION = src('Our Mission & Core Values', '/about-us/our-mission-core-values')
const HONOR = src('The Honor Code', '/about-us/the-honor-code')
const LEADERSHIP = src('School Leadership', '/about-us/school-leadership')
const DIRECTORY = src('Faculty & Staff Directory', '/about-us/staculty')
const GLANCE = src('Trinity At a Glance', '/about-us/trinity-at-a-glance')
const CAREERS = src('Career Opportunities', '/about-us/career-opportunities')
const CALENDAR = src('Calendar 2026–27', '/about-us/calendar')
const PROFILE = src('2026-2027 School Profile (PDF)', '/fs/resource-manager/view/580132e3-7a1d-4fe7-b44e-a086ea994817')
const LS = src('Lower School', '/academics/lower-school')
const MS = src('Middle School', '/academics/middle-school')
const BEYOND = src('Beyond the Classroom', '/academics/beyondclassroom')
const APPLYING = src('Applying to Trinity', '/admissions/applying-to-trinity')
const TUITION = src('Tuition & Financial Support', '/admissions/tuition-financial-support')
const K8 = src('The K-8 Advantage', '/admissions/the-k-8-advantage')
const BELONGING = src('Belonging', '/belonging')
const ADMISSION_EVENTS = src('Admission Events & Tours (the CCA)', '/admissions/admission-events-tours')
const PA = src('Parents’ Association', '/community/parents-association')

export const trinityEpiscopal: FaithLifeProgram = {
  colors: { brand: '#004a8e', gold: '#006f51' },

  lead: {
    strong:
      'Trinity Episcopal School says it “welcomes all to our community.” Every grade has Faith Studies each week, and the whole school meets for chapel on Fridays.',
    muted:
      'Its roots are “in the Episcopal Church”. The school says “Our mission is not to convert” and publishes no statement of faith.',
  },

  stats: [
    { value: 'K–8', label: 'Faith Studies in every grade', note: 'taught in class each week' },
    { value: '3', label: 'school chaplains', note: 'a head chaplain and one for each division' },
    { value: '3', label: 'worship times a week in Middle School', note: 'Monday, Wednesday and Friday' },
    { value: '10', label: 'service-learning partners', note: 'with a partner for each grade from K to 7' },
  ],

  chapel: {
    headline:
      'The whole school meets for chapel on Fridays. Each division also has its own chapel, and the week starts with Greet the Week on Mondays.',
    entries: [
      {
        chip: { word: 'weekly' },
        title: 'K-8 Chapel',
        text: '“The entire Trinity Episcopal School community gathers in the Gym every Friday for K-8 Chapel”. It has music, Scripture and a message from the chaplains, staff or visiting clergy “from the Episcopal Church and other faiths.”',
        muted: 'Most weeks on the 2026–27 calendar, it runs from 8:05 to 8:45 a.m.',
      },
      {
        chip: { band: '6–8' },
        title: 'Middle School chapel',
        text: 'Middle schoolers have chapel every Wednesday, 8:05 to 8:30 a.m., in the CCA (the Center for Community and the Arts). With Greet the Week and K-8 Chapel, they worship “three times a week”.',
      },
      {
        chip: { band: 'K–5' },
        title: 'Lower School chapel',
        text: 'Lower School students also have chapel “biweekly”. On the 2026–27 calendar, grades K–2 meet on Tuesdays and grades 3–5 on Thursdays, 8:05 to 8:30 a.m.',
      },
      {
        chip: { word: 'weekly' },
        title: 'Greet the Week',
        text: 'On Monday mornings “the school gathers as a community to begin the week with songs, Bible verses, the Lord’s Prayer and announcements.”',
        muted: 'The 2026–27 calendar places it in the Courtyard, 8:05 to 8:30 a.m.',
      },
      {
        chip: { word: 'all' },
        title: 'The church year and other faiths',
        text: 'Special chapels follow “the Episcopal Church\'s liturgical calendar”. The 2026–27 calendar has two K-8 chapels with Eucharist (Holy Communion), in September and on All Saints’ Day. Others include Advent, Lessons and Carols, Ash Wednesday, Palm Sunday and Easter.',
        muted: 'Other chapels include Hispanic Heritage Month, Black History Month, the Jewish High Holy Days and Diwali.',
      },
      {
        chip: { word: 'all' },
        title: 'Students lead',
        text: '“Students are active participants in Chapel, leading us in prayers, reading scripture, and music.” The school says students lead “grade-level and schoolwide services”.',
      },
    ],
    note: {
      strong: 'Prayer-book worship.',
      text: 'In the Middle School, worship is guided by the “Book of Common Prayer” (the Episcopal prayer book) and the Revised Common Lectionary (a shared calendar of Bible readings).',
      muted: 'Guest preachers come from “a variety of religious traditions and expressions”.',
    },
    sources: [CHAPEL, MS, K8, PROFILE, CALENDAR, ADMISSION_EVENTS],
    verify: [
      'Days, times and rooms are from the 2026-27 online calendar (element 2820) and its event pop-ups, read 2026-11-29 and 2026-11-30. K-8 Chapel: 30 entries, 28 on Fridays, "8:05 AM - 8:45 AM", "Gym". Two fall on Wednesdays ("K-8 Freedom Fete Chapel", Jan 27; "K-8 Chapel (Ash Wednesday)", Feb 10, in the CCA), Blessing of the Pets (Oct 2) is on "Trinity Field" and Palm Sunday (Mar 19) in the "Courtyard and Gym". The card says "every Friday" only in the school’s own words.',
      'Times: most K-8 chapels are "8:05 AM - 8:45 AM", so the card says "most weeks". Exceptions on the calendar: All Saints Day with Eucharist (Oct 30, "8:05 AM - 9:00 AM"), Lessons and Carols (Dec 18, "10:00 AM - 11:00 AM") and Grandfriends\' Day (May 7 2027, "10:30 AM - 11:15 AM", shown on Faith Life for Parents); a few others end at 8:30 or 8:35.',
      'Middle School Chapel: 31 calendar entries, all Wednesdays, "8:05 AM - 8:30 AM", "CCA" (pop-up). CCA is spelled out on /admissions/admission-events-tours. The room rests on one pop-up (Sep 2 2026), the only Middle School Chapel pop-up read; it is printed because the chapel page and the calendar agree on Wednesdays, the Profile says "6-8 Weekly Chapel", and nothing gives another room. The Lower School room is held back because no page states it (next line).',
      'Lower School: K-2 Chapel on 13 Tuesdays and 3-5 Chapel on 11 Thursdays, "8:05 AM - 8:30 AM". "Biweekly" is quoted, not glossed; the calendar pattern is about every other week (INFERENCE). Six pop-ups give the room as "CCA" and none of the K-2 or 3-5 pop-ups another, but no page says so; not printed. The one other room is a K-5 chapel in the Gym (Feb 5 2027), so a K-5 chapel can be in either room.',
      'Eucharist appears only in two calendar titles: "K-8 Chapel (Service Learning and Eucharist)", Sep 4 2026, and "K-8 Chapel (All Saints Day with Eucharist)", Oct 30 2026. Who may receive communion is not stated: on Ask the School.',
      'The other-faith list is the chapel page’s ("Hispanic Heritage Month, Black History Month, the Jewish High Holy Days, and others"); Diwali is from the calendar ("K-8 Chapel (Diwali)", Nov 6 2026).',
      'The Academic Calendar PDF (updated 7/31/2026) lists "25 - Maundy Thursday Chapel / Half Day" in March 2027; the online calendar shows only a half-day dismissal that day. Not printed; on Ask the School.',
      'Whether chapel attendance is required, or a family may opt out, is not on any public page. NOT STATED row on What It Asks of Families.',
      'The prayer book, the Lectionary and the guest preachers are from the Middle School Faith Studies tile on /academics/middle-school (element 4985, post 57). No Lower School page names them, so the note says "In the Middle School".',
      'Greet the Week text: 2026-2027 School Profile, which spells it "Greet The Week"; the calendar spells it "Greet the Week". The card uses the calendar form.',
    ],
  },

  classes: {
    headline:
      'Faith Studies is taught in every grade, every week. Lower School classes study Bible stories and other faiths, and each Middle School grade has its own course.',
    intro: {
      text: '“All Trinity students in every grade receive instruction in Faith Studies in the classroom each week.”',
      muted: 'It covers the Bible and world faiths, and also “practices, experiences, and relationships that develop and strengthen their faith in God.”',
    },
    groups: [
      {
        name: 'Lower School',
        tally: 'every grade, every week',
        rows: [
          {
            label: 'Kindergarten to Grade 5',
            band: 'K–5',
            detail: 'Classes “hear and discuss the stories of the Bible”. Students connect them to their own stories and to “stories from other faith traditions.” There is also time to reflect on service learning and on diversity.',
          },
        ],
      },
      {
        name: 'Middle School',
        tally: 'a course in each grade',
        rows: [
          { label: 'Hebrew Scriptures', band: '6', detail: 'The 6th-grade Faith Studies course. The school publishes its name only.' },
          { label: 'Christian Narratives', band: '7', detail: 'The 7th-grade Faith Studies course. The school publishes its name only.' },
          { label: 'World Religions', band: '8', detail: 'The 8th-grade Faith Studies course. The school publishes its name only.' },
        ],
      },
    ],
    note: {
      strong: 'Faith across subjects.',
      text: '“The School’s chaplains work in concert with faculty to integrate faith coursework and service to the community into other subjects.”',
    },
    sources: [FAITH_STUDIES, LS, MS, PROFILE],
    verify: [
      'The three Middle School course names are from the 2026-2027 School Profile, "Weekly Enrichments": "Hebrew Scriptures (6), Christian Narratives (7), World Religions (8)". No page describes them. Course Offerings lists the same three as weekly enrichments.',
      'INFERENCE: that the three are the Middle School grades\' Faith Studies courses. No page calls them that. The Profile lists them under Middle School "Weekly Enrichments" with no separate Faith Studies entry, and /spirituality/faith-studies says every grade has Faith Studies each week.',
      'The Lower School row paraphrases the Faith Studies tile on /academics/lower-school (element 4329, post 36).',
      'Who teaches Faith Studies in each grade is not stated, and no directory title names it. The Head of Lower School job posting has that leader "Collaborate with the Chaplains" on "chapel services, faith studies, and service learning". An old-site page (LEAD, 2018) said the classes were "led by our Chaplains". Not printed; on Ask the School.',
      'Minutes a week, texts, the Bible translation and any opt-out are not stated. Credits do not apply to a K-8 school.',
    ],
  },

  retreats: {
    headline:
      'Two retreats are published: a 6th-grade retreat to Camp Kanuga and a one-day Middle School Koinonia retreat. The school does not say what happens on either.',
    cells: [
      {
        title: '6th grade: Camp Kanuga',
        text: 'The school’s Beyond the Classroom page shows a “6th Grade retreat to Camp Kanuga in Hendersonville”.',
      },
      {
        title: 'Middle School: Koinonia retreat',
        text: 'The 2026–27 calendar listed a one-day “Middle School Koinonia Community Builder Retreat” at Crowders Mountain in summer 2026.',
      },
    ],
    note: {
      strong: 'Not described.',
      text: 'The school’s pages do not say what the retreats include, whether every student goes, or whether they are part of tuition.',
    },
    sources: [BEYOND, CALENDAR],
    verify: [
      'Kanuga is a photo caption on /academics/beyondclassroom only. No calendar entry or text describes it, and whether it is overnight is not stated.',
      'The Koinonia retreat is a calendar event pop-up: "8:30 AM - 3:00 PM", "Crowders Mountain", August 2026 (the card gives the season only, by the no-travel-dates rule). That it is for the whole Middle School is an INFERENCE from its title; not printed. An old-site page (LEAD, 2005-06) described an overnight version.',
      'Neither page states any faith content, and the card claims none.',
      'No K-5 retreat is published. RISE (5th grade) is a PE and Wellness leadership program with no faith element stated; not on this card.',
    ],
  },

  groups: {
    headline:
      'Students meet in groups led by adults: mixed-grade Tribes in grades 3–5 and Koinonia advisory groups in Middle School.',
    entries: [
      {
        chip: { band: '3–5' },
        title: '12 Tribes of Trinity',
        text: '“Based on the Biblical 12 Tribes of Israel, Trinity Tribes are co-ed groups of students in grades 3-5”. Students from different grades get to know one another. “Each Tribe is led by 2 adult staculty members.”',
        muted: 'The school calls its faculty and staff “staculty”.',
      },
      {
        chip: { band: '6–8' },
        title: 'Koinonia advisory groups',
        text: 'Middle schoolers build “deeper relationships with peers and teachers in their Koinonia advisory groups.”',
        muted: 'The 2026–27 School Profile lists Koinonia Representatives among the Middle School clubs and groups.',
      },
      {
        chip: { band: '6–8' },
        title: 'Spirituality and Chapel Music',
        text: 'A Middle School club on the 2026–27 School Profile’s list. No 2026–27 page describes it.',
      },
    ],
    sources: [LS, MS, PROFILE, CAREERS],
    verify: [
      'Koinonia: how groups are formed, how often they meet and whether they include prayer are not on a live page. The old Middle School Enrichments page (Wayback, LEAD) described 10-12 students and one adult leader meeting every morning; not printed. The Fall 2026 Voice shows one teacher leading a group.',
      'Spirituality and Chapel Music is a name only, on the Profile club list. The Feb 2026 news (dated) mentions a new "Chapel Music Affinity Group" in Middle School, possibly the same group. The Student Clubs catalog row for this club quotes that announcement, so the card says no 2026–27 page describes the club. On Ask the School.',
      'The Spirituality Award (8th grade, nominated by classmates; June 2026 commencement) is not on the card: no page says what it recognizes. On Ask the School.',
      'No student Bible study, student vestry or student chaplain role is published.',
      '"staculty": /about-us/career-opportunities defines it as "an inclusive reflection of our shared work".',
    ],
  },

  beliefs: {
    headline:
      'Trinity’s mission, its Episcopal identity and the beliefs behind its work on belonging, in the school’s own words. It publishes no statement of faith or creed.',
    mission:
      '“Trinity Episcopal School is committed to the breadth of the Episcopal tradition in both its unity and diversity. A student of Trinity Episcopal School is challenged to academic excellence while honored as an individual with unique potential. As faculty and families influence young lives, students themselves are affirmed as ambassadors of grace, and as citizens who live and teach an ethic of service and respect for others. A student of Trinity Episcopal School is trained in the example of Christ and toward stewardship of a healthy body, lively soul, and discerning mind.”',
    tenets: [
      'Identity is the dignity provided to all and is about treating everyone as a child of God',
      'Diversity is about the variety of people and perspectives from different backgrounds',
      'Belonging is about creating a welcoming community where all people feel they belong',
      'Equity is about fairness and supporting each person in the manner that he or she need',
    ],
    outcomes: [
      { name: 'Who am I?', text: 'I am a child of God.' },
      { name: 'Who are you?', text: 'I recognize your differences and your gifts.' },
      { name: 'Who are we together?', text: 'We care for each other as one people.' },
      { name: 'What are we called to do?', text: 'As God’s servants, our purpose is to seek justice, practice kindness and walk humbly.' },
    ],
    note: {
      strong: 'Nurturing Spirituality.',
      text: 'One of three core values, with creating scholars and embracing diversity: “We observe the cherished rites of the Episcopal Church, including its tradition of reason, openness, and acceptance.”',
      muted: '“Trinity Episcopal School was founded upon the teachings and example of Jesus, and the rich educational tradition of the Episcopal Church.”',
    },
    sources: [MISSION, IDENTITY, BELONGING, FAITH_STUDIES],
    verify: [
      'No statement of faith, creed or articles of belief is published on any page, so the card has no belief-statement block (user decision 2026-11-30). The Book of Common Prayer is named only as the Middle School worship format.',
      'The mission is the four paragraphs on /about-us/our-mission-core-values, joined in page order. The 2026-2027 School Profile prints a different wording ("As faculty and families together influence young lives, students themselves will be affirmed…"). The card quotes the web page.',
      'The four tenets follow "In our work of embracing diversity at Trinity, we believe:" on /belonging, as printed: no final periods, and the fourth reads "he or she need".',
      'The outcomes are the four "formation questions" on /spirituality/faith-studies, which a student should be able to answer "By the time a Trinity Episcopal School student completes 8th Grade". The page prints the third a second time with "(Belonging)" after it; shown once here. The quotation marks around each question are left off the name (the page’s second question mixes a curly and a straight mark).',
      'The core values have no Bible verse on the page, so the values block (value + verse) is not used.',
      'No school page names a sponsoring church or diocese, so there is no Sponsoring Church card. An old-site page (LEAD, 2021) said "no bishop or diocese established formal links to the national denomination of The Episcopal Church". On Ask the School.',
      'Memberships: the footer shows NAES, NCAIS, SAIS and NAIS; the Fall 2026 Voice says SAIS accredits and NAES is a membership. Not printed.',
    ],
  },

  families: {
    headline:
      'What the school’s public pages say about faith when you apply and once you enroll, and what they leave unsaid.',
    groups: [
      {
        name: 'When you apply',
        rows: [
          {
            label: 'Families of any faith',
            status: 'published',
            detail: 'The school nurtures students’ spirituality “whether they come from a certain faith tradition or no faith background”.',
          },
          {
            label: 'Not to convert',
            status: 'published',
            detail: '“Formation is exploration, not indoctrination. Our mission is not to convert but rather to expand students\' horizons and embolden them to think deeply, welcome broadly, and live nobly.”',
          },
          {
            label: 'Religion and admission',
            status: 'published',
            detail: 'The school “admits students of any race, color, religion, national and ethnic origin”, according to its 2026–27 School Profile.',
          },
          {
            label: 'The application steps',
            status: 'published',
            detail: 'An online application with a $100 fee, an assessment, teacher recommendations, transcripts for grades 1–8, a visit and a follow-up conference. No faith step is listed.',
          },
          {
            label: 'Faith questions on the application',
            status: 'notStated',
            detail: 'The online application is behind a login. The public pages do not say whether it asks about religion.',
          },
          {
            label: 'Financial aid',
            status: 'published',
            detail: 'Awards are “based on demonstrated need”, and applying “has no bearing on admission.” No faith condition is stated.',
          },
        ],
      },
      {
        name: 'Once you enroll',
        rows: [
          { label: 'Faith Studies', status: 'published', detail: 'Every grade has Faith Studies each week.' },
          { label: 'Chapel', status: 'published', detail: '“The entire Trinity Episcopal School community gathers” for K-8 Chapel on Fridays.' },
          {
            label: 'Opting out',
            status: 'notStated',
            detail: 'The public pages do not say whether a family may opt a child out of chapel or Faith Studies.',
          },
          {
            label: 'The Honor Code',
            status: 'published',
            detail: 'Students learn it from kindergarten. The Middle School Pledge reads: “As a child of God, I pledge that I have not cheated by giving or receiving help on this work, including plagiarizing. Moreover, I am unaware of any violation of this pledge by other students.”',
          },
          {
            label: 'A family agreement',
            status: 'notStated',
            detail: 'No family handbook, enrollment contract or parent agreement is on the school’s public pages.',
          },
        ],
      },
      {
        name: 'For staff and trustees',
        rows: [
          {
            label: 'Staff values',
            status: 'published',
            detail: 'Job postings ask for “a commitment to our three primary values of scholarship, diversity, and spirituality”.',
          },
          {
            label: 'Staff faith',
            status: 'notStated',
            detail: 'The public pages do not say whether staff must share a faith.',
          },
          {
            label: 'Trustees',
            status: 'notStated',
            detail: 'The public pages do not say whether trustees must share a faith or how they are chosen. One trustee is a member of the clergy.',
          },
        ],
      },
    ],
    note: {
      strong: 'Religious affiliation.',
      text: 'The 2026–27 School Profile lists 75% Christian, including 14% Episcopalian, and 4% none.',
      muted: '16% are listed as not reported.',
    },
    sources: [SPIRITUALITY, IDENTITY, PROFILE, APPLYING, TUITION, FAITH_STUDIES, CHAPEL, HONOR, CAREERS, LEADERSHIP],
    verify: [
      'Application steps, from /admissions/applying-to-trinity: application and $100 fee; an assessment (WPPSI-IV K-1, WISC-V 2-4, ISEE 5-8); "Teacher recommendations are required for all K-8 applicants."; transcripts for grades 1-8; a visit day or observation; a follow-up conference. No clergy reference, statement of faith or church membership appears.',
      'The FACTS application and the Family Portal are behind a login and were not read.',
      'Staff: eight Paycom postings read 2026-11-30 (embedded on /about-us/career-opportunities). Four carry the values clause, and none asks for a faith, church membership or denomination. One posting still names the 2025-26 academic year. The mission page words the same values as "creating scholars, nurturing spirituality, and embracing diversity".',
      'Trustee: "The Rev. Joshua Case" on the 2026-27 Board of Trustees (/about-us/school-leadership). No page says which church he serves.',
      'The religious-affiliation figures are listed in the Profile among student demographics. It does not say whether they count students or families, so the note says only what the Profile lists. "Christian- 75%", "Christian, Episcopalian- 14%", "None- 4%", "Not Reported- 16%".',
      'The nondiscrimination sentence is from the 2026-2027 School Profile. The Honor Code was "Written by a group of Middle School students and adopted in 2003" (/about-us/the-honor-code).',
    ],
  },

  service: {
    headline:
      'Every grade from kindergarten to 7th works with a named community partner, 10 in all, and 8th grade ends with an advocacy trip to Washington, D.C.',
    entries: [
      { chip: { band: 'K' }, title: 'Nourish Up', text: 'Kindergartners deliver meals each week through the Meals on Wheels program.' },
      {
        chip: { band: '1' },
        title: 'Nourish Up',
        text: 'First graders help stock the Nourish Up Food Pantry at First Presbyterian Church, and they lead the school’s food drive in November.',
      },
      {
        chip: { band: '2' },
        title: 'InReach',
        text: 'Second graders build friendships with adults with disabilities in a self-advocacy class. InReach visitors come to Trinity once a month.',
      },
      {
        chip: { band: '3' },
        title: 'Roof Above',
        text: 'Each month, third graders “walk a mile to the Urban Ministry Center where they work with our homeless neighbors in Charlotte.”',
      },
      {
        chip: { band: '4' },
        title: 'Children of the World Learning Center',
        text: 'Fourth graders learn how preschoolers grow and how bilingual education works.',
      },
      {
        chip: { band: '5' },
        title: 'Galilee Ministries of East Charlotte',
        text: 'It serves refugees, immigrants, migrants and neighbors in East Charlotte. The school calls it “a special mission of the Episcopal Diocese of North Carolina”.',
      },
      {
        chip: { band: '6' },
        title: 'Feeding Our Neighbors',
        text: 'Partners: 8th Street Friendship Garden, Charlotte Community ToolBank and Nourish Up.',
      },
      {
        chip: { band: '7' },
        title: 'Understanding Our Neighbors',
        text: 'Partners: Crisis Assistance Ministry, Hope Haven and First Ward Child Development Center.',
      },
      {
        chip: { band: '8' },
        title: 'Advocacy and Social Action',
        text: 'A year of advocacy work, “culminating in a capstone advocacy trip to Washington, DC.”',
        muted: 'The trip is in the spring.',
      },
    ],
    note: {
      strong: 'Service as a calling.',
      text: '“Our responsibility as children of God affirms our commitment to outreach and service to others.”',
      muted: 'The school publishes no service-hour requirement.',
    },
    sources: [SERVICE, MISSION, GLANCE, MS],
    verify: [
      'Partners and themes are from the nine grade tabs on /spirituality/service-learning (hidden panels, read from the HTML). "10" is from /about-us/trinity-at-a-glance. The tabs name exactly ten distinct organizations, counting Nourish Up once and Roof Above once; that these are "the ten" is an INFERENCE.',
      'Spelling: "Nourish Up" on the K and 1st-grade tabs, "NourishUp" on the 6th-grade tab. The card uses "Nourish Up" throughout. The Student Clubs Service card reproduces both spellings as published.',
      '3rd grade: the tab heading says "Roof Above"; its text says "Urban Ministry of Charlotte" and "Urban Ministry Center". The card names the partner Roof Above and quotes the walk, as the Clubs card does.',
      'The 4th-grade tab has a partner and a theme line only; the card paraphrases the theme.',
      'The 8th-grade trip: "in May" on the Social Issues Seminar tile (/academics/middle-school); the card gives the season only.',
      'Calendar tie-ins, not printed: "K-8 Chapel (Service Learning and Eucharist)", Sep 4 2026, and "K-8 Chapel (Blessing of the Cans)", Nov 20 2026.',
      'No mission trip, service-hour rule or school-wide service day is published.',
    ],
  },

  staff: {
    headline:
      'Trinity’s three chaplains and its chapel music assistant, each with the email the school directory lists.',
    people: [
      { name: 'The Rev. Lindsey Peery', role: 'Head Chaplain', email: 'lpeery@tescharlotte.org' },
      { name: 'The Rev. Matt Moorman', role: 'Middle School and Music Chaplain', email: 'mmoorman@tescharlotte.org' },
      { name: 'Sarah Barton Thomas', role: 'Lower School Chaplain and Dean of Community Life', email: 'sthomas@tescharlotte.org' },
      { name: 'Sarah Sauder', role: 'Lower School Chapel Music Assistant and 4th Grade Instructional Assistant', email: 'ssauder@tescharlotte.org' },
    ],
    note: {
      strong: 'On the senior team.',
      muted: 'The Head Chaplain is one of the school’s senior leaders.',
    },
    sources: [SPIRITUALITY, DIRECTORY, LEADERSHIP],
    verify: [
      'Titles: /spirituality gives "Middle School and Music Chaplain" and "Lower School Chaplain and Dean of Community Life"; the directory gives "Middle School Chaplain, Music Chaplain" and "Lower School Chaplain, Lower School Dean of Community Life"; a Jun 2026 news post says "Middle School and Musical Chaplain". The card uses /spirituality’s. The Arts card and the Student Clubs catalog row (Spirituality and Chapel Music) both say "Middle School Chaplain and Music Chaplain". Sarah Sauder’s directory title is "4th Grade Instructional Assistant, Lower School Chapel Music Assistant".',
      'Emails are from the directory profile pop-ups (FS.util.insertEmail, reversed), re-read 2026-11-30. On /spirituality all three chaplains’ email icons link to lpeery@; not followed.',
      'A Lower School chaplain named in Feb and Jun 2026 news is not on the 2026-27 pages or the directory (LEAD). Sarah Barton Thomas is the Lower School Chaplain on both.',
      'No chaplain bio is published (only Sarah Barton Thomas’s profile lists degrees). No Faith Studies teacher or service-learning coordinator title is in the directory.',
      'Also published, not on the card: one clergy trustee (on What It Asks of Families) and a visiting chaplain in a Sep 2026 news post.',
    ],
  },

  parents: {
    headline:
      'The school publishes no parent Bible study or prayer group. These are the faith-related moments on its pages that include families.',
    entries: [
      {
        chip: { word: 'all' },
        title: 'Coffee with the bishop',
        text: 'The 2026–27 calendar listed a “Parent Coffee with Bishop Sam Rodman” on October 30, after that morning’s All Saints’ Day chapel with Eucharist.',
      },
      {
        chip: { word: 'yearly' },
        title: 'Grandfriends’ Day chapel',
        text: 'Grandfriends visit “each May”. The 2026–27 calendar has a K-8 Chapel for Grandfriends’ Day on May 7, 2027, at 10:30 a.m. in the Gym.',
      },
      {
        chip: { band: '1' },
        title: 'Serving with first graders',
        text: 'First graders “and their parents will have the opportunity to deliver groceries to our neighbors who are unable to obtain food because of age or infirmity.”',
      },
      {
        chip: { word: 'all' },
        title: 'Driving to service partners',
        text: 'Parents volunteer, “including driving students to their service-learning partners.”',
      },
    ],
    sources: [CALENDAR, PA, SERVICE],
    verify: [
      'The bishop’s coffee: calendar event pop-up "Parent Coffee with Bishop Sam Rodman", Oct 30 2026, "9:00 AM - 9:30 AM", no place or description. The school does not say which diocese he serves, and the card does not either.',
      'Grandfriends’ Day: chapel pop-up "10:30 AM - 11:15 AM", "Gym"; the Academic Calendar PDF marks the day "Grandfriends\' Day / Half Day". "each May" is from /community/parents-association. Grandparents’ Coffee (Nov 13 2026) is a separate event with no faith content; not printed.',
      'No parent Bible study, prayer group, parent worship or invitation to chapel is on a live page. An old-site page (LEAD, 2018) said parents joined the Friday chapel; not printed. On Ask the School.',
      'The weekly "Good News" parent email has no public archive.',
    ],
  },

  ask: {
    headline: 'Questions to ask on a tour or at the follow-up conference, from what the school’s public pages leave open.',
    questions: [
      'Is chapel required for every student? Can a family opt a child out of chapel or Faith Studies?',
      'Does the online application or the follow-up conference ask about our faith or church?',
      'Who teaches Faith Studies in each grade, and how long does it meet each week?',
      'What do Hebrew Scriptures, Christian Narratives and World Religions cover in grades 6, 7 and 8?',
      'How often is the Eucharist celebrated at school, and who may receive communion?',
      'Are parents welcome at Friday chapel?',
      'What happens on the 6th-grade retreat to Camp Kanuga? Does every 6th grader go, and is it part of tuition?',
      'Is the Koinonia retreat for the whole Middle School? Do Koinonia groups pray or talk about faith?',
      'Is Trinity tied to a parish or to an Episcopal diocese, for example through its board?',
      'What does the Spirituality Award recognize?',
      'What is the Spirituality and Chapel Music club, and who can join?',
      'Is there a prayer group, Bible study or other faith program for parents?',
      'Your printable calendar lists a Maundy Thursday chapel on March 25, 2027, but the online calendar does not. Is it on?',
    ],
    asOf: 'November 30, 2026',
    verify: ['Each question is a gap or a conflict recorded in the two research files.'],
  },
}
