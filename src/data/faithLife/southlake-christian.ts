// SouthLake Christian Academy — Faith & Spiritual Life (plan faithsouthlake, 2026-12-27).
//
// Every fact is from the school's own public pages and the documents they
// link, read 2026-12-27 in two passes. The full record, the source URLs and
// the conflicts between the school's own pages are in
// source-material/faith-spiritual-life/southlake-christian/
//   SouthLake Christian Academy - Faith and Spiritual Life - Official Site Research.md
//   SouthLake Christian Academy - Faith and Spiritual Life - Second Pass Gap Research.md
//
// Kept out on purpose: every student's name, personal staff detail, trip
// prices and exact travel dates, and every LEAD (an unlinked copy of an old
// page, a search result that now opens a 404, and the older course guide's
// Bible course descriptions, which the 2026-2027 Courses Offered sheet has
// replaced).
//
// The mission, the vision, the church sentence, the two handbook rules, the
// employment sentence and every string in `beliefs.articles` are copied from
// the record char-for-char, with straight apostrophes set as ’.
//
// `colors` are the school's own pair, the one its Learning Support and School
// at a Glance sections use.

import type { Source } from '../../components/SourceRow.tsx'
import type { FaithLifeProgram } from '../faithLife.ts'

const BASE = 'https://www.southlakechristian.org'
const src = (label: string, path: string): Source => ({
  label: `southlakechristian.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const GROWING = src('Growing in Faith', '/campus-life/growing-in-faith')
const WHO_WE_ARE = src('Who We Are (mission, vision, core values, statement of faith)', '/about-us/mission-values')
const ABOUT = src('About Us (history and founders)', '/about-us')
const DIRECTORY = src('Faculty & Staff directory', '/about-us/faculty-staff')
const EMPLOYMENT = src('Employment', '/about-us/employment')
const CALENDAR = src('School Calendar 2026–27', '/about-us/school-calendar')
const LOWER = src('Lower School (JK–4)', '/academics/lower-school')
const MIDDLE = src('Middle School (5–8)', '/academics/middle-school')
const UPPER = src('Upper School (9–12)', '/academics/upper-school')
const COCURRICULARS = src('Upper School Co-curriculars', '/campus-life/upper-school-co-curriculars')
const VOLUNTEERS = src('Volunteers (Parent Teacher Fellowship)', '/campus-life/volunteers')
const APPLY = src('Application Process', '/admissions/apply')
const FAQ = src('Admissions FAQ (Bible curriculum)', '/admissions/frequently-asked-questions')
const MUSIC = src('Music', '/fine-arts/music')
const GUIDE = src('2026–27 New Family Guide (flipbook)', '/admissions/new-family-guide')
const HANDBOOK = src(
  'Parent-Student Handbook 2026–2027 (PDF)',
  '/fs/resource-manager/view/65868c0d-58cc-4c11-86c3-aa4a24da8950',
)
const COURSES = src(
  '2026-2027 Courses Offered (PDF)',
  '/fs/resource-manager/view/9b9c134a-1e9c-434c-8424-a576dd2628e6',
)
const PROFILE = src(
  '2025-26 School Profile (PDF)',
  '/fs/resource-manager/view/f046bf53-8a66-4bdf-a129-8c262e00a877',
)

export const southlakeChristian: FaithLifeProgram = {
  colors: { brand: '#25205a', gold: '#c2972f' },

  lead: {
    strong:
      'SouthLake Christian Academy is affiliated with SouthLake Presbyterian Church, whose members founded the school. Every student takes a Bible class each year, and every division has a weekly chapel.',
    muted: 'The school says its founders meant it to proclaim Christ while welcoming students of all faiths.',
  },

  stats: [
    {
      value: 'Weekly',
      label: 'chapel in every division',
      note: 'Wednesday mornings in the Lower School, and Wednesdays in the Upper School',
    },
    {
      value: '2',
      label: 'Bible credits to graduate',
      note: 'on all three diplomas, with each Bible course worth 0.5 credit',
    },
    {
      value: '7–12',
      label: 'grades that go to Windy Gap each fall',
      note: 'two days and nights at a retreat center in the North Carolina mountains',
    },
    {
      value: '5',
      label: 'volunteer hours a semester',
      note: 'for each member of the Student Mission Fellowship',
    },
  ],

  chapel: {
    headline:
      'Every division has chapel each week. Lower School chapel meets on Wednesday mornings, and the Upper School keeps Wednesdays for chapel. Parents are invited to Lower School chapel.',
    entries: [
      {
        chip: { band: 'JK–2' },
        title: 'Chapel for junior kindergarten to grade 2',
        text: 'Wednesday mornings. The youngest students have their own weekly session. Chapel teaches the story of the Bible through songs, scripture reading, videos and teaching.',
      },
      {
        chip: { band: '3–6' },
        title: 'Chapel for grades 3–6',
        text: 'The Lower School page describes a separate weekly session for grades 3–6.',
        muted: 'Grades 5 and 6 are part of the Middle School. The school’s pages do not say whether those students still join this session.',
      },
      {
        chip: { band: '5–8' },
        title: 'Middle School chapel',
        text: 'Middle School students have a weekly chapel service.',
        muted: 'The school’s pages do not give the day.',
      },
      {
        chip: { band: '9–12' },
        title: 'Upper School chapel',
        text: 'Wednesdays. The school calls weekly chapel the community highlight of the Upper School week. It brings together chapel speakers, the student worship band, and a time of prayer and song.',
        muted: 'The 2025-26 school profile sets Wednesdays apart for chapel. Classes run in 90-minute blocks on the other days.',
      },
      {
        chip: { band: '9–12' },
        title: 'Chapel Band',
        text: 'An Upper School course worth 0.5 credit, on the 2026-2027 course list for every grade. The student worship band is part of weekly Upper School chapel.',
        muted: 'The music page also names a Worship Band.',
      },
      {
        chip: { word: 'weekly' },
        title: 'Who speaks',
        text: 'In the Lower School, a different speaker each week gives a short message on the year’s theme. Speakers include faculty, administration, pastors, community leaders and missionaries.',
        muted: 'Classes take turns leading the pledges, prayer and worship. Upper School chapel also hears from a variety of speakers.',
      },
      {
        chip: { band: 'JK–4' },
        title: 'Parents are welcome',
        text: 'Parents are invited to attend Lower School chapel. The school calls it a favorite time of the week for students and teachers.',
      },
      {
        chip: { word: 'yearly' },
        title: 'Special chapels',
        text: 'Each spring, Missions Week brings chapel services focused on global mission work. The 2026–27 calendar also has a Christmas Mission Focus Chapel in November.',
      },
    ],
    note: {
      strong: 'A four-year path through the Bible.',
      text: 'Lower School chapel follows The Gospel Project. Students take a four-year cycle through the entire Bible, with a focus on the larger story of God’s plan.',
      muted: 'The handbook lists weekly chapel services, scripture readings, prayer sessions and Bible classes as part of the school’s program.',
    },
    sources: [GROWING, LOWER, MIDDLE, UPPER, PROFILE, HANDBOOK, GUIDE, COURSES, MUSIC, CALENDAR],
    verify: [
      'The record quotes the Lower School and Upper School chapel paragraphs without naming one page for each. The card cites Growing in Faith and the three division pages, which the record lists for chapel.',
      'Lower School Wednesday: “In Lower School chapels are held weekly on Wednesday mornings.” Upper School Wednesday: the 2025-26 profile, “90-minute blocks except Wednesdays (Chapel and other special considerations).”',
      'Middle School: the record holds only that chapel is weekly. No page of the Middle School’s own gives the day, so the card prints none. The 2024-2025 Upper School Curriculum Guide (still linked on the Upper School page) puts both chapels on Wednesdays. That guide is superseded, so neither this card nor the Arts card prints its day, and Ask the School asks for it.',
      'The school’s pages disagree on grades 5–6: the Lower School page puts grades 3-6 in one Lower School session, but the Lower School is now JK-4 and grades 5-6 are in the Middle School. The card prints the session as the page describes it; the question is on Ask the School.',
      'Not found on any page: the chapel hour in any division, the room for each session, and the year’s theme (the “2026-27 School Theme” panel on Who We Are is empty). The New Family Guide’s campus map shows a Worship Center, but no page ties a chapel session to a room.',
      '“Worship Band” (music page) and “Chapel Band” (2026-2027 Courses Offered) are treated as one group in the record only; the card names both. The Arts card uses Chapel Band. Whether they are one group is on Ask the School.',
      'The Christmas Mission Focus Chapel is a calendar title only (November 2026).',
    ],
  },

  classes: {
    headline:
      'Every student takes a Bible class each year, from junior kindergarten through grade 12. Here is what the younger grades study and which courses the Upper School offers. An Upper School student needs two Bible credits to graduate.',
    intro: {
      text: 'In its Upper School section, the handbook says: “All students must take a Bible class each year.” The school counts daily Bible classes as part of school life.',
      muted: 'Lower and Middle School classes use the Deep Roots curriculum. The school says it guides students to view all of life through a Biblical perspective.',
    },
    groups: [
      {
        name: 'Lower School',
        tally: 'daily Bible lessons',
        rows: [
          { label: 'Junior Kindergarten', band: 'JK', detail: 'Daily Bible lessons cover a survey of Old and New Testament stories.' },
          { label: 'Kindergarten', band: 'K', detail: 'An overview of the Bible: Old Testament stories, the life of Christ and biblical character traits.' },
          { label: 'Grade 1', band: '1', detail: 'Lessons in the Old Testament, from creation through Moses.' },
          { label: 'Grade 2', band: '2', detail: 'Lessons from the life of Christ.' },
          { label: 'Grade 3', band: '3', detail: 'Lessons in the Old Testament.' },
          { label: 'Grade 4', band: '4', detail: 'Lessons from the New Testament, focusing on the early church.' },
        ],
      },
      {
        name: 'Middle School',
        tally: 'Deep Roots curriculum',
        rows: [
          {
            label: 'Bible, grades 5 and 6',
            band: '5–6',
            detail: 'Students explore the Old and New Testaments: the historical context, key figures and moral lessons. They learn through discussions, projects and memorizing verses.',
          },
          {
            label: 'Bible, grades 7 and 8',
            band: '7–8',
            detail: 'The same Deep Roots study of the Old and New Testaments. Students also work through a custom curriculum written by the school’s lead Bible educator.',
          },
        ],
      },
      {
        name: 'Upper School',
        tally: '2 Bible credits to graduate',
        rows: [
          { label: 'New Testament Survey', band: '9–10', credit: '0.5', detail: 'On the 2026-2027 course list for grades 9 and 10.' },
          { label: 'Old Testament Survey', band: '9–10', credit: '0.5', detail: 'On the 2026-2027 course list for grades 9 and 10.' },
          { label: 'Systematic Theology', band: '11–12', credit: '0.5', detail: 'On the 2026-2027 course list for grades 11 and 12.' },
          {
            label: 'Apologetics',
            band: '11–12',
            credit: '0.5',
            detail: 'On the 2026-2027 course list for grades 11 and 12. Apologetics is the case for the Christian faith.',
          },
          { label: 'Theology of Religions', band: '11–12', credit: '0.5', detail: 'On the 2026-2027 course list for grades 11 and 12.' },
        ],
      },
    ],
    note: {
      strong: 'Two credits, a half credit at a time.',
      text: 'Each Upper School Bible course is worth 0.5 credit. All three diplomas (Honors, Academic and General) need 2 Bible credits. The Course Offerings section says what most of these courses cover.',
      muted: 'The school’s pages do not name the Bible translation classes use. They also do not say what a student who joins in high school must take.',
    },
    sources: [HANDBOOK, GROWING, ABOUT, LOWER, MIDDLE, FAQ, COURSES],
    verify: [
      'Lower School rows restate the Lower School page: JK “Daily bible lessons cover a survey of old and new testament stories.”; K “an overview of the bible focusing on old testament stories, the life of Christ, and biblical character traits”; grades 1-4 as quoted in the record.',
      'Deep Roots is named for the Lower School and for grades 5-8. The grades 7–8 line: “Additionally, 7th & 8th grade students engage with custom-designed curriculum crafted by the lead Bible educator.” (Growing in Faith). The record does not say who the lead Bible educator is.',
      'Upper School: the 2026-2027 Courses Offered sheet prints each course as 0.5 credit, in grades 9, 10 or 11, 12. It has no descriptions. The older course guide’s descriptions are not printed here (plan decision); the Course Offerings card condenses them. The line that apologetics is the case for the Christian faith is our gloss, the one Covenant Day’s card uses.',
      '2 Bible credits: the Handbook’s Graduation Requirements, on the Honors, Academic and General diplomas. The Course Offerings record calls the row Religious Studies, 2 credits. No page says in so many words that a student takes one half-credit course a year, so the card does not.',
      'Not found: a rule for a student who joins in high school, the Bible translation, an honors Bible course. The first two are on Ask the School.',
    ],
  },

  retreats: {
    headline:
      'Grades 7–12 spend two days and nights at Windy Gap each fall. Younger grades have a one-day retreat or day trips. The school plans these days for spiritual renewal and relationship building.',
    cells: [
      {
        title: 'Grades 7–12: Windy Gap',
        text: 'Each fall, students go to Windy Gap, a Young Life-owned retreat center in the North Carolina mountains. They spend two days and nights there. Each day has chapel in the morning and evening, friendly class competitions and free time in the afternoon. The 2026–27 calendar has separate trips for grades 7–8 and grades 9–12, both in fall 2026.',
      },
      {
        title: 'Grade 6: a one-day retreat',
        text: 'Sixth graders go to a local retreat area for an extended one-day event.',
      },
      {
        title: 'Grade 5: a day away',
        text: 'Fifth graders spend a school day at a local venue.',
      },
      {
        title: 'Lower School: day trips',
        text: 'Lower School students take a number of day trips. The school names the Billy Graham Library, the Duke Energy Exploratorium and the annual Rural Hill Amazing Maize Maze.',
      },
    ],
    note: {
      strong: 'A student leadership role.',
      text: 'A Windy Gap Leadership Committee is one of the Upper School’s student leadership roles.',
      muted: 'The school’s pages do not say whether Windy Gap is required, or whether tuition covers it.',
    },
    sources: [GROWING, GUIDE, CALENDAR, UPPER],
    verify: [
      'The school’s pages disagree: “Middle and upper school students attend Windy Gap each fall” (Growing in Faith) against the 2026-27 New Family Guide and calendar, where only grades 7-12 go (grade 5 a school day at a local venue; grade 6 “a local retreat area for an extended one day event”). The card prints the guide and calendar; the question is on Ask the School.',
      'Day trips: the page says “Lower school students in grades JK-6 embark on a number of day trips”. The Lower School is now JK-4 and the guide gives grades 5 and 6 their own days, so the cell names the Lower School and prints no grade range.',
      'Windy Gap trip dates are on the 2026-27 calendar and are not printed (season and year only).',
      'Not found: whether Windy Gap is required or included in tuition; who speaks; what the committee does. The College Support card says its members apply with essays and an interview.',
      'The two New Family Guide quotes were read with the letters f and fi restored (the flipbook’s text layer drops them).',
    ],
  },

  groups: {
    headline:
      'Where Upper School students talk about faith in smaller groups: weekly advisory, Bible studies led by teachers and by students, a discipleship club and a Friday morning fellowship.',
    entries: [
      {
        chip: { band: '9–12' },
        title: 'Advisory',
        text: 'Each high school teacher mentors a small group of students in weekly Advisory sessions. The school says the sessions build deep relationships and encourage spiritual growth.',
      },
      {
        chip: { band: '9–12' },
        title: 'Grade-level Bible studies',
        text: 'The Upper School has Bible studies for each grade level, led by teachers.',
      },
      {
        chip: { band: '9–12' },
        title: 'Bible Study club',
        text: 'A student-led club.',
      },
      {
        chip: { band: '9–12' },
        title: 'Crown & Anchor Discipleship Club',
        text: 'For Upper School girls who have a passion to follow Christ. Members discuss biblical topics, grow as disciples of Christ and learn to mentor others. The club meets every week during lunch.',
      },
      {
        chip: { band: '9–12' },
        title: 'Student Mission Fellowship',
        text: 'Upper School students meet every Friday at 7:15 a.m. in the Mezzanine. The group leads the school’s work with Caterpillar Ministries, which the Service & Missions card describes.',
      },
    ],
    note: {
      text: 'Every group on this card is in the Upper School.',
      muted: 'The school’s pages describe no small faith groups for Lower or Middle School students. The school also names Bible Journaling as an after-school program, but its public pages do not say which grades it is for.',
    },
    sources: [GROWING, UPPER, COCURRICULARS, GUIDE],
    verify: [
      'Advisory: “We also hold weekly Advisory sessions where each high school teacher mentors a small group of students, fostering deep relationships and encouraging spiritual growth.” (Growing in Faith). The College Support card says small groups from each grade meet regularly with a faculty advisor.',
      'The record prints the club as “Crown & anchor Discipleship Club”; the Student Clubs record and card print it with a capital A, from the same co-curriculars page. This card follows the Student Clubs card so the page uses one name.',
      'The club’s own text says “Upper School females”; the card says girls, as the Student Clubs card does. It also says the club requires no service hours.',
      'Not found: small groups by division below the Upper School. On Ask the School.',
      'Second place: the After School card names Bible Journaling and SouthLake Christian Sisterhood among the enrichment examples. No page gives the grades for either, or says what the second one does, so only Bible Journaling is named here.',
    ],
  },

  beliefs: {
    headline:
      'The school’s mission, what it hopes its students become, its vision and core values, and its statement of faith, in the school’s own words.',
    mission:
      '“SouthLake Christian Academy exists for the sake of God’s glory and mission to proclaim the gospel, educating and discipling the whole person in all aspects of God’s reality.”',
    outcomes: [
      {
        name: 'Faithful disciples of Christ',
        text: 'Demonstrate in word and deed a personal knowledge of Christ as Savior. Pursue ongoing spiritual formation. Possess a growing knowledge of the Bible. Exemplify biblical Christian values, particularly those of the beatitudes and the fruit of the Spirit. Reveal a commitment to spiritual disciplines. Reveal a commitment to involvement in a local church.',
      },
      {
        name: 'Influential leaders',
        text: 'Exemplify leadership in their spheres of influence. Fulfill their personal and professional responsibilities. Practice servant leadership. Reveal global competencies and cultural awareness.',
      },
      {
        name: 'Life-long learners',
        // the school's own words
        // plain-ok: grade
        text: 'Pursue continuous intellectual growth. Show the academic competence necessary for their future pursuits. Communicate effectively in verbal, written and digital forms. Persevere through adversity. Are adept at problem solving skills.',
      },
      {
        name: 'Exemplary citizens',
        text: 'Live out the requirements of Micah 6:8 to do justly, love mercy, and walk humbly with God. Demonstrate moral and spiritual integrity. Model biblical stewardship. Act responsibly in their local communities and in broader global contexts. Demonstrate the ability to relate with empathy to people from other cultures and to respect the image of God in every individual. Seek to improve the lives of others within their sphere of influence.',
      },
    ],
    note: {
      strong: 'Four kinds of graduate, four core values.',
      text: 'The school calls the four groups above its Expected Student Outcomes. The core values are Respect, Integrity, Kindness and Joy.',
      muted: 'The school’s vision: “That Christ may be preeminent in all things (Colossians 1:18).”',
    },
    articles: [
      '“We believe the Scriptures of the Old and New Testament are verbally-inspired by God, wherein He reveals Himself to humankind, and reveals His will and ways for all men and women; and which are of supreme and final authority in faith, life and standards of education. The Scriptures teach: That there is one God, the Creator of heaven and earth and all things in them, who eternally exists in three persons: Father, Son and Holy Spirit, who are the same in essence and equal in every divine perfection.”',
      '“That God has a perfect knowledge of all His works, of the final issue of every event, and of the end life condition of every intelligent creature; and consequently has a concerted plan in relation to creation, providence and grace, from eternity.”',
      '“That God created man in his own image, holy, upright, and constituted him, in regard to the moral state of his posterity, their public head and representative.”',
      '“That man fell from his state of innocence and holiness through disobedience to God’s command. That consequent upon man’s fall and apostasy from God, man lost his spiritual life, becoming dead in sin and subject to the power of the devil. This spiritual death has been transmitted to the entire human race so that every person comes into existence with a heart deceitful above all things and in a state of entire moral depravity, under God’s wrath and judgment, and needs regeneration of soul, body and mind.”',
      '“That Jesus Christ, the only begotten Son of God, is the eternal Word manifested in the flesh; He was conceived by the Holy Spirit, and born of the Virgin Mary; He is true God and true man. That for the purpose of carrying forward the work of man’s redemption, the Lord Jesus Christ has suffered and died for our sins according to the Scripture, as a representative and substitutionary sacrifice. He arose from the dead in His glorified body, ascended into heaven, and as our great High Priest and Advocate He ever lives to make intercession for us. He lives on high as Head of the Church, and shall return to earth to judge the world and reign over all.”',
      '“That all who place full faith on Christ’s name are justified on the grounds of His shed blood and receive the gift of eternal life by the grace of God, thus becoming children of God.”',
      '“That the Holy Spirit, the third person of the God-head, convicts men of sin, and regenerates believers unto a holy life; He is the Teacher of the Word of God; He is the Light of our minds, our affections, and our morals. That sanctification is a divine and progressive work of the Holy Spirit whereby God sets the believer apart and works out, in, and through him by means of a submissive will that which is well- pleasing to Himself through Jesus Christ. This work culminates in the redemption of the body. The renewed man in Christ is enabled to worship and serve God and to enjoy Him forever.”',
    ],
    sources: [WHO_WE_ARE],
    verify: [
      'Mission, vision, core values, outcomes and the statement are from Who We Are (/about-us/mission-values), in page order. The first string is the opening paragraph and the first article, joined as the page runs them. Each part was checked against the record char-for-char.',
      '“well- pleasing” (with the space) is the record’s text.',
      'The school’s pages disagree in small wording. Mission: “God’s glory and mission to proclaim the gospel” (web page) against “God’s glory and mission; proclaiming the gospel” (Handbook). Statement: “work of man’s redemption” (web page) against “work of humanity’s redemption” (Handbook). The card prints the web page, as School at a Glance does for the mission. On Ask the School.',
      'Outcomes: all four groups are the page’s own items, in its order. One word is corrected: the page prints “and to respects the image of God”.',
      'No `values` block: that field pairs each value with a Bible reference, and the school prints none. Each core value has a one-line description on the page, kept in the record.',
      'School at a Glance prints the same mission, vision and core values (Accreditation & Leadership card).',
    ],
  },

  church: {
    headline:
      'The school is affiliated with SouthLake Presbyterian Church. Members of the church founded it, and it holds to the church’s doctrine.',
    church: 'SouthLake Presbyterian Church',
    relationship:
      '“As a school affiliated with SouthLake Presbyterian Church, we affirm and embrace the fuller expression of the church’s doctrinal position as found in the Westminster Confession of Faith, the Larger Catechism, and the Shorter Catechism, which together are a reliable arbiter of doctrinal disagreement.”',
    rows: [
      {
        label: 'Doctrine',
        detail: 'The school affirms the church’s doctrinal position. It is found in the Westminster Confession of Faith, the Larger Catechism and the Shorter Catechism. The handbook calls the three together a reliable guide when people disagree about doctrine.',
      },
      {
        label: 'Founders',
        detail: 'Members of SouthLake Presbyterian Church founded the school. They meant it to prepare students for college and to proclaim Christ while welcoming students of all faiths.',
      },
      {
        label: 'First home',
        detail: 'The school opened in the fall of 1994 in rented rooms at Huntersville First Baptist Church, with 23 students and three teachers.',
      },
    ],
    note: {
      strong: 'What the pages leave out.',
      text: 'The school’s pages do not give the church a role on the Board of Trustees or a tuition discount for its members.',
      muted: 'They also do not say whether the church and the school share a campus.',
    },
    sources: [HANDBOOK, ABOUT],
    verify: [
      'The Handbook’s Statement of Faith section says “affiliated with”. LEAD only, never printed: an unlinked copy of an old page calls the school a ministry of the church and names the church’s denomination. The card never says “a ministry of”.',
      'About: the founders “were members of SouthLake Presbyterian Church who intended for SouthLake to prepare students for college and to proclaim Christ while welcoming students of all faiths”; opened in fall 1994 “with 23 students, three teachers” in “rented facilities from Huntersville First Baptist Church”. School at a Glance’s History card prints the same opening.',
      'The 2026-27 Board of Trustees includes a pastor (Pastor Ben Ressler); the page does not say which church. On Ask the School, without the name.',
      'Not found on a linked page: the church’s role on the board, a member discount, a shared campus. The church’s own site was not read: only the school’s pages are evidence.',
      'The card’s shared title says Sponsoring Church. The school’s word is “affiliated”, which the headline and the quoted sentence carry.',
    ],
  },

  families: {
    headline: 'What the school says about faith when you apply and once you enroll, and what to ask about.',
    groups: [
      {
        name: 'When you apply',
        rows: [
          {
            label: 'Students of all faiths',
            status: 'published',
            detail: 'The school says its founders meant it to proclaim Christ while welcoming students of all faiths. The handbook says the school admits students regardless of creed.',
          },
          {
            label: 'A parent’s own faith',
            status: 'notStated',
            detail: 'The public pages do not say whether a parent must be a Christian.',
          },
          {
            label: 'Pastor reference',
            status: 'notStated',
            detail: 'The published application steps ask for a teacher survey or recommendation. They do not mention a pastor.',
          },
          {
            label: 'Church attendance',
            status: 'notStated',
            detail: 'The public pages do not say whether a family must attend a church. The school does hope its students will commit to involvement in a local church.',
          },
          {
            label: 'Signing a statement of faith',
            status: 'notStated',
            detail: 'The published application steps list no statement to sign. The online application and the enrollment contract sit behind a login.',
          },
        ],
      },
      {
        name: 'Once you enroll',
        rows: [
          {
            label: 'Chapel attendance',
            status: 'notStated',
            detail: 'The school says all classes from junior kindergarten through grade 12 attend chapel. It does not say whether chapel is required.',
          },
          {
            label: 'Bible class',
            status: 'published',
            detail: 'From the handbook’s Upper School section: “All students must take a Bible class each year.”',
          },
          {
            label: 'Christian values, on and off campus',
            status: 'published',
            detail: '“Students and parents are expected to be positive and contributing members of SLCA by their adherence to the policies and procedures of SLCA and by their reflection of Christian values both on and off campus.”',
          },
          {
            label: 'Opting out',
            status: 'notStated',
            detail: 'The public pages do not say whether a family may opt a child out of chapel or Bible class.',
          },
        ],
      },
      {
        name: 'For staff',
        rows: [
          {
            label: 'Teachers and staff',
            status: 'published',
            detail: '“SouthLake Christian seeks to hire professional, qualified individuals who love Jesus Christ and teach a Biblical worldview.”',
          },
        ],
      },
    ],
    note: {
      strong: 'Faith is part of the program.',
      text: 'The handbook says: “As part of our educational program, students participate in weekly chapel services, scripture readings, prayer sessions, and Bible classes.”',
    },
    sources: [ABOUT, APPLY, HANDBOOK, GROWING, WHO_WE_ARE, EMPLOYMENT, GUIDE],
    verify: [
      'Students of all faiths: About. Creed: the Handbook’s non-discrimination policy, “The School admits students regardless of disability, race, color, creed, ethnic, or national origin”.',
      'Application steps (Apply): report card or transcript, previous year’s test results, “Teacher survey/recommendation”, a possible interview and entrance test. No faith step, pastor’s letter or signed statement is listed. The Admissions card prints the same steps.',
      'Could not be read: the online application and the enrollment contract (behind a FACTS login).',
      'Church attendance: “Reveal a commitment to involvement in a local church” is an outcome hoped for in students, not a rule.',
      'Chapel attendance: “All JK-12th grade classes attend chapel and take turns leading in pledges, prayer, and worship.” No page says “required” in so many words, and no opt-out is stated: that is the Opting out row.',
      'The Christian values sentence is from the Handbook’s Continuous Enrollment section, quoted whole. “All students must take a Bible class each year.” is from its Upper School course credits section.',
      'Staff: the Employment page lists no statement for staff to sign.',
      'The “As part of our educational program” sentence is in the Handbook and the New Family Guide.',
    ],
  },

  service: {
    headline:
      'Students serve through yearly drives, a Friday morning fellowship, Missions Week and Learn and Serve Week. Seniors take a mission trip to Puerto Rico each year.',
    entries: [
      {
        chip: { word: 'yearly' },
        title: 'Yearly partners',
        text: 'Each year the school takes part in Operation Christmas Child through Samaritan’s Purse and partners with Caterpillar Ministries. It also supports the Love Brave House and its mission.',
      },
      {
        chip: { band: '9–12' },
        title: 'Student Mission Fellowship',
        text: 'The group leads the work with Caterpillar Ministries: a toy drive for the Caterpillar Christmas Store, Happy Birthday Jesus gift bags, a Giving Tree fundraiser, tutoring and a food drive. Each member volunteers five hours per semester.',
      },
      {
        chip: { word: 'yearly' },
        title: 'Missions Week',
        text: 'Each spring the school community gathers for chapel services focused on global mission work. The school says the week inspires students to pray, give and go.',
        muted: 'It falls in spring 2027 on the 2026–27 calendar.',
      },
      {
        chip: { band: '9–12' },
        title: 'Learn and Serve Week',
        text: 'Students step out of the classroom to work directly on community projects. Freshmen serve for three days with the school’s mission partners, in small groups with faculty leaders. Sophomores work with local organizations, aiding relief efforts for Hurricane Helene victims.',
      },
      {
        chip: { band: '12' },
        title: 'Senior mission trip',
        text: 'Each year the school sends seniors on a mission trip to Puerto Rico. They serve local children and families through hands-on ministry, community outreach and school projects.',
        muted: 'The 2026–27 calendar has the trip in winter 2027. The 2025-26 school profile also lists a Sophomore Missions Trip to Appalachia.',
      },
    ],
    note: {
      strong: 'No hours for every student.',
      text: 'The school publishes no service-hour rule that applies to every student. The Student Mission Fellowship, the National Honor Society and the Beta Club each set hours for their own members.',
      muted: 'The school’s pages do not say whether the senior trip is required.',
    },
    sources: [GROWING, GUIDE, COCURRICULARS, UPPER, CALENDAR, PROFILE],
    verify: [
      'Growing in Faith: “Each year, SouthLake Christian participates in Operation Christmas Child through Samaritan’s Purse, partners with Caterpillar Ministries, sends seniors on a trip to Puerto Rico to engage with locals, and supports the Love Brave House and its mission.”',
      'The school writes “Missions Week” and “Mission Week” in one paragraph; the calendar says Missions Week, and so does the card.',
      'Learn and Serve Week by grade is from the 2026-27 New Family Guide, which the record quotes for freshmen, sophomores and seniors. The record holds nothing on juniors, so the card says nothing about them, and Ask the School asks. No page says the week is yearly, and the record names Upper School grades only, so the chip is 9–12.',
      'The school’s pages disagree on a sophomore trip: “Sophomore Missions Trip to Appalachia” is only in the 2025-26 profile; Growing in Faith and the New Family Guide name only the senior trip, and the guide has sophomores serving with local organizations. The card prints the profile’s line with its year, as the Student Clubs footnote does. On Ask the School.',
      'Second place: Student Clubs prints the same Student Mission Fellowship list, the five hours a semester, the Friday meeting and the 25-hour and six-hour rules of the Beta Club and the National Honor Society.',
      'Not found: a service-hours rule for every student; whether the senior trip is required. Trip dates and costs are not printed.',
    ],
  },

  staff: {
    headline:
      'A chaplain, the Bible department chair, three Middle School Bible teachers, the Worship Leader and the Director of Student Life. Each email shown is the one in the school directory.',
    people: [
      { name: 'Jason Piteo', role: 'Upper School Bible Teacher, Chaplain' },
      { name: 'John Nerness', role: 'Upper School Bible Teacher, Department Chair', email: 'jnerness@southlakechristian.org' },
      { name: 'Tim Dougherty', role: 'Middle School Bible Teacher', email: 'tdougherty@southlakechristian.org' },
      { name: 'Trevor Bryan', role: 'Middle School Bible and History Teacher', email: 'tbryan@southlakechristian.org' },
      { name: 'Ben Messina', role: 'Middle School Bible and History Teacher', email: 'bmessina@southlakechristian.org' },
      { name: 'Meridith Matson', role: 'Worship Leader' },
      { name: 'Emily Messina', role: 'Director of Student Life', email: 'emessina@southlakechristian.org' },
    ],
    note: {
      strong: 'Seminary training on the Bible faculty.',
      muted: 'The chaplain holds a Master of Divinity from Reformed Theological Seminary and has 15 years in pastoral ministry. The department chair holds an M.A. in Philosophy from Southern Evangelical Seminary and a Ph.D. in Missiology (the study of Christian missions) from North-West University.',
    },
    sources: [DIRECTORY, UPPER, CALENDAR],
    verify: [
      'Titles, emails and biographies are from the directory. It publishes no email for Jason Piteo or Meridith Matson, so none is carried.',
      'The school’s pages disagree on one title: Emily Messina is “Director of Student Life” in the directory and “Spiritual Life Director” on the Upper School page. The card prints the directory; the question is on Ask the School.',
      'Also in the directory: Tim Dougherty, an M.A. in Theology from Lee University, “currently pursuing a Doctor of Ministry in Leadership at Southeastern University”. Not printed: it is a status that will date.',
      'Second place: the Arts card names the Worship Leader from the same directory.',
      'The calendar names Jason Piteo as the contact for Walking With Dads (Faith Life for Parents card).',
      'No personal detail from the directory is carried.',
    ],
  },

  parents: {
    headline:
      'A monthly morning gathering for dads, a fall Prayer Walk for families, and an open invitation to Lower School chapel.',
    entries: [
      {
        chip: { word: 'monthly' },
        title: 'Walking With Dads',
        text: 'The school’s dads’ ministry. Dads gather in the Worship Center from 8:00 to 9:00 a.m., once a month from September to May on the 2026–27 calendar. All SouthLake Christian dads and their friends are welcome.',
        muted: 'The contact is Jason Piteo, the school’s chaplain.',
      },
      {
        chip: { word: 'all' },
        title: 'Prayer Walk',
        text: 'One morning in November 2026 at the Wilcox Building, open to families.',
      },
      {
        chip: { word: 'weekly' },
        title: 'Lower School chapel',
        text: 'Parents are invited to attend the weekly Lower School chapel on Wednesday mornings.',
      },
      {
        chip: { word: 'all' },
        title: 'Parent Teacher Fellowship (PTF)',
        text: 'The parent group runs events, organizes volunteers and leads staff appreciation.',
        muted: 'Its page describes no Bible study or prayer group.',
      },
    ],
    note: {
      strong: 'A request to pray.',
      text: 'In the handbook, the Head of School asks families to engage in faithful prayer for the students and for one another.',
      muted: 'The school’s pages list no mothers’ group and no parent Bible study.',
    },
    sources: [CALENDAR, GROWING, VOLUNTEERS, HANDBOOK, DIRECTORY],
    verify: [
      'INFERENCE: Walking With Dads is monthly. It is counted from calendar entries, one a month from September to May 2026-27. The calendar panel reads “SLCA Dad’s Ministry” and “All SLCA (& friends of) Dads Welcome”.',
      'The Prayer Walk is one calendar entry; no page says it is yearly, so the chip is ALL (open to families), not YEARLY. Its date is not printed.',
      'The Head of School’s handbook letter asks families “to engage in faithful prayer for our students and for one another”.',
      'Not found: a mothers’ group, a parent Bible study, chapel recaps sent home.',
    ],
  },

  ask: {
    headline: 'Good questions to bring to a tour or an interview.',
    questions: [
      'What day is Middle School chapel? What time is chapel in each division, and where does each one meet?',
      'Do fifth and sixth graders go to chapel with the Lower School or with the Middle School?',
      'What is this year’s chapel theme?',
      'Is chapel required, and may a family opt a child out of chapel or Bible class?',
      'Does a parent need to be a Christian, or attend a church, for a child to be admitted?',
      'Does the application or the enrollment contract ask for a pastor’s reference or a signed statement of faith?',
      'Which Bible courses must a student who joins in high school take, and which Bible translation do classes use?',
      'Is Windy Gap required, and does tuition cover it?',
      'Do fifth and sixth graders go to Windy Gap? One page says Middle and Upper School students go, and the New Family Guide gives grades 5 and 6 their own days.',
      'Are there small groups or Bible studies for Lower and Middle School students?',
      'Is the senior mission trip to Puerto Rico required?',
      'What do juniors do during Learn and Serve Week?',
      'Do sophomores still take a mission trip to Appalachia? The 2025-26 school profile lists one, and the New Family Guide describes sophomores serving with local organizations.',
      'What role does SouthLake Presbyterian Church play in the school today? Does it name trustees or share a campus with the school, and do its members get a tuition discount?',
      'Which church does the pastor on the 2026–27 Board of Trustees serve?',
      'Who leads spiritual life for the whole school? The directory lists a Director of Student Life, and the Upper School page calls the same person the Spiritual Life Director.',
      'The mission statement and the statement of faith read a little differently on the website and in the handbook. Which wording is current?',
      'Is the Worship Band on the music page the same group as the Chapel Band course?',
      'Is there a prayer group or Bible study for mothers, or for all parents?',
    ],
    asOf: 'December 27, 2026',
    verify: [
      'One question per gap or conflict in the two records.',
    ],
  },
}
