// Carmel Christian School — Faith & Spiritual Life (plan cmfaithlife, 2026-11-28).
//
// Every fact is from the school's own public pages and the documents they
// link, read 2026-11-28 in two passes and re-checked against a fresh download
// the same day. The full record, the source URLs and the conflicts between the
// school's own pages are in source-material/faith-spiritual-life/carmel-christian/
//   Carmel Christian - Faith and Spiritual Life - Official Site Research.md
//   Carmel Christian - Faith and Spiritual Life - Second Pass Gap Research.md
//
// Kept out on purpose: every student's name, personal staff detail, trip
// prices and exact travel dates, every LEAD (the 2021-22 Family Handbook, which
// no page links; the image-only 2026-27 HS Profile; the superseded 2024-25
// profile; the dated international-student documents; news posts dated only
// by image folder where the date matters), and, by the site's E-for-everyone
// rule (user, 2026-11-27), article 10 of the belief statement, the passages on
// that topic inside articles 5 and 9 (user decision 2026-11-28: print the clean
// sentences either side, joined by an ellipsis), and three of the five church
// position papers.
//
// `colors`: the brand navy is the school's from src/data/brands.ts; the gold is
// the school's own accent, #facd01 in its site stylesheet (user, 2026-11-28).
//
// `church` (Sponsoring Church) is the eleventh card, approved by the user on
// 2026-11-28 and designed first in the Claude Design file
// "Faith & Spiritual Life Section - Carmel Christian".

import type { Source } from '../../components/SourceRow.tsx'
import type { FaithLifeProgram } from '../faithLife.ts'

const BASE = 'https://www.carmelchristian.org'
const page = (label: string, u: number, p?: number): Source => ({
  label: `carmelchristian.org — ${label}`,
  url: `${BASE}/apps/pages/index.jsp?uREC_ID=${u}&type=d${p ? `&pREC_ID=${p}` : ''}`,
})
const doc = (label: string, path: string): Source => ({
  label: `carmelchristian.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const WELCOME = page('Welcome', 487071)
const MISSION = page('Mission & Vision', 487075)
const BELIEVE = page('What We Believe', 503055)
const UNITY = page('Biblical Unity', 543892)
const UNITY_JUSTICE = page('Biblical Unity — Justice and the Christian Worldview', 543892, 1045159)
const UNITY_RACISM = page('Biblical Unity — Racism & Discipline', 543892, 1045152)
const UNITY_DONE = page('Biblical Unity — Accomplishments', 543892, 1045157)
const BOARD = page('School Board', 487076)
const EMPLOYMENT = page('Employment', 487074)
const ADMISSIONS = page('Admissions Process', 487079)
const GIVE = page('Give', 487077)
const ES_BIBLE = page('Bible — Elementary School', 584109)
const ES_DISC = page('Elementary — Discipleship', 587951, 1133011)
const MS_DISC = page('Middle School — Discipleship', 587913, 1133002)
const MS_BIBLE = page('Bible — Middle School', 587915)
const MS_ELECTIVES = page('Electives — Middle School', 587932)
const HS_DISC = page('High School — Discipleship', 587914, 1133090)
const HS_BIBLE = page('Bible — High School', 587916)
const HS_ELECTIVES = page('Electives — High School', 587933)
const HS_ARTS = page('Arts — High School', 587937)
const WORSHIP = page('Arts — Performance and Worship', 615425, 1185997)
const ATHLETICS = page('Athletics at Carmel Christian', 577420)
const TIMOTHY = page('The Timothy Project', 503058)
const COMMUNITY = page('Community at Carmel Christian', 503056)
const GRANDPARENTS = page('Grandparent Association', 503056, 1121930)
const ALUMNI_PARENTS = page('Alumni Parents', 487072, 1167871)
const SUMMER = page('2026 Summer Adventures', 487146, 1106980)
const CALENDAR = page('Calendar (the school’s 2026–27 calendar)', 502022)
const GRAD_REQS = doc('2027–28 High School Graduation Requirements (PDF)', '/ourpages/auto/2024/8/28/37308823/HS_Graduation_Requirements_27-28.pdf')
const MS_GUIDE = doc('2026–27 Middle School Electives Guide (PDF)', '/ourpages/auto/2026/5/11/61488797/2026-2027%20MS%20Electives%20Course%20Guide2.pdf')
const TUITION = doc('2026–27 Tuition and Enrollment Fees (PDF)', '/pdf/2026-2027%20Tuition%20and%20Enrollment%20Fees_web.pdf')
const SERVICE_FORM = doc('High School Service Hours Form (PDF)', '/pdf/Service-Hours-Form-4.pdf')
const PORTRAIT = doc('Portrait of a CCS Graduate — notes (PDF)', '/ourpages/auto/2023/1/24/48513082/Portrait%20of%20a%20CCS%20Graduate%20Notes.pdf')
const VISION_PDF = doc('Academic Vision & Philosophy of Christian Education (PDF)', '/Academic%20Vision%20_%20Philosophy%20of%20Christian%20Education.pdf')
const EXTENDED_DAY_HB = doc('2026–27 Extended Day Handbook (PDF)', '/pdf/Extended_Day%20Handbook_26-27.pdf')
const CHRISTMAS_NEWS = doc('News — Celebrating at Christmas', '/apps/news/show_news.jsp?REC_ID=999097&id=0')
const DIRECTORY = doc('Faculty & Staff', '/apps/staff/')

export const carmelChristian: FaithLifeProgram = {
  colors: { brand: '#13294b', gold: '#FACD01' },

  lead: {
    strong:
      'Carmel Christian School is “a ministry of Carmel Baptist Church”. Its statement of faith is the Baptist Faith and Message, with the church’s own position papers. Students take Bible in every grade, and chapel meets every week.',
    muted: 'Parents are interviewed about their faith. The school says “Carmel serves families who are Christ-followers.”',
  },

  stats: [
    { value: 'K–12', label: 'a Bible class in every grade', note: 'daily in elementary, a course each year in high school' },
    { value: '4', label: 'Bible credits to graduate', note: 'of 27 credits in all, one course each year' },
    { value: '20', label: 'service hours a year', note: 'in high school, plus Impact Week every year' },
    { value: '$600', label: 'discount for church members', note: 'per child, for members of Carmel Baptist Church' },
  ],

  chapel: {
    headline:
      'Chapel meets every week: elementary on Wednesdays, middle and high school on Thursdays. Student praise bands lead the worship.',
    entries: [
      {
        chip: { band: 'K–5' },
        title: 'Elementary chapel',
        text: 'Wednesday mornings in the SC Auditorium, in three groups: K–1st at 8:30, 2nd–3rd at 9:05 and 4th–5th at 9:55.',
        muted: 'Chapel has worship, teaching and “follow-up small group discussion”. The school says “Parents are always welcome to join us each week.”',
      },
      {
        chip: { band: '6–8' },
        title: 'Middle school chapel',
        text: 'Thursdays, 9:00–9:45 a.m., in the SC Auditorium. The school calls it “a time of worship and relevant, age-appropriate teaching from God’s Word.”',
      },
      {
        chip: { band: '9–12' },
        title: 'High school chapel',
        text: 'Thursdays, 10:45–11:30 a.m., in the SC Auditorium. Students worship together and hear “the gospel of God’s grace”.',
        muted: 'A student-led praise band leads the worship.',
      },
      {
        chip: { band: '6–12' },
        title: 'Ignite praise bands',
        text: 'Worship band students “have opportunities to lead worship during school chapels”. The middle school Ignite Praise Band (grades 7–8, by audition) and the high school Ignite Band lead worship for their peers.',
        muted: 'Sixth graders can take Ignite the Sound, which teaches “the basics of worship music”.',
      },
      {
        chip: { word: 'all' },
        title: 'Special services',
        text: 'The 2026–27 calendar lists See You at the Pole in September and high school worship nights in October, January and April. An all-school chapel in the Worship Center opens Imago Dei Week in February.',
        muted: 'It also lists a Baccalaureate service for seniors in the Worship Center in May.',
      },
    ],
    note: {
      strong: 'Chapel speakers.',
      text: 'Among the steps on its Biblical Unity page, the school lists: “Invited more ethnically diverse pastors and speakers to speak in chapels, classrooms, and other student settings.”',
    },
    sources: [ES_DISC, MS_DISC, HS_DISC, CALENDAR, WORSHIP, MS_ELECTIVES, HS_ARTS, UNITY_DONE],
    verify: [
      'Days, times and rooms are from the calendar on the school’s Calendar page (u502022), which embeds carmelbaptist.gofmx.com/public-event-calendar/ae37d967-…, titled "Carmel Christian School - FMX". Elementary: "Weekly on Wednesday, until May 19, 2027", "K/1st: 8:30 - 8:55am 2nd/3rd: 9:05 - 9:40am 4th/5th: 9:55 - 10:30am". MS & HS: "Weekly on Thursday, until May 13, 2027", "Middle School: 9:00 - 9:45am High School: 10:45 - 11:30am". Re-checked 2026-11-28.',
      '"SC Auditorium" is printed as the calendar names it. That it is the Student Center Auditorium is an INFERENCE (the Admissions Calendar PDF names a "Student Center Auditorium"); not printed.',
      'Three Thursdays (December 2026, February and March 2027) are "Chapel (Middle School Only)". Not printed.',
      'Whether chapel attendance is required is not on any public page; the chapel uniform is in the 2021-22 handbook only (LEAD). Both are on Ask the School, and attendance is a NOT STATED row on What It Asks of Families.',
      'No chapel page mentions an ordinance or liturgy. The belief statement names "the two ordinances of Christ".',
      'Ignite Praise Band (MS): "7th & 8th grades - AUDITION REQUIRED" (u587932). The Arts card calls the bands "Ignite (MS Praise Band)" and "Ignite Band (HS Praise Band)"; same bands.',
      'The calendar lists three "Christmas Eve Service" entries as "Information Only", with no division. Not printed.',
    ],
  },

  classes: {
    headline:
      'Bible is taught in every grade, kindergarten through 12th grade. Here is what each grade studies, and the Bible credits a high schooler needs to graduate.',
    intro: {
      text: 'In elementary school, “The Bible is not taught as simply a stand-alone class, it is the heart of who we are and is illuminated in all academic courses.”',
      muted: 'Elementary students have daily Bible lessons.',
    },
    groups: [
      {
        name: 'Elementary School',
        tally: 'Bible every day',
        rows: [
          { label: 'Kindergarten', band: 'K', detail: 'Familiar Bible truths about God’s loving care.' },
          { label: 'Grade 1', band: '1', detail: 'Familiar Bible truths about God’s relationship to people.' },
          { label: 'Grade 2', band: '2', detail: 'The character of people in the Bible, applied to students’ own lives.' },
          { label: 'Grade 3', band: '3', detail: 'The life of Christ, the early Church, and missions from the time of Paul until now.' },
          { label: 'Grade 4', band: '4', detail: 'The basic doctrines of the Church.' },
          { label: 'Grade 5', band: '5', detail: 'Old Testament studies on choices and their consequences.' },
        ],
      },
      {
        name: 'Middle School',
        tally: 'Bible every year',
        rows: [
          { label: 'Sixth Grade Bible', band: '6', detail: 'God’s larger story, picking up where 5th grade left off.' },
          { label: 'Seventh Grade Bible', band: '7', detail: 'The life of Christ. The goal is for students “to develop a personal relationship with Jesus.”' },
          { label: 'Eighth Grade Bible', band: '8', detail: 'Bridging Bible knowledge and daily life, through worldview, philosophy, ethics, history and theology.' },
        ],
      },
      {
        name: 'High School',
        tally: '4 Bible credits to graduate',
        rows: [
          { label: 'Biblical Foundations', band: '9', detail: 'The nature and authority of Scripture, the Bible as one story, and Christian living.' },
          { label: 'Apologetics', band: '10', detail: 'How to “explain and support the Christian faith with clarity and confidence.”' },
          { label: 'Introduction to Worldviews', band: '11', detail: 'The Christian worldview beside five others: secularism, Marxism, postmodernism, new spirituality and Islam.' },
          { label: 'Understanding the Culture', band: '12', detail: 'The last course in the Understanding the Times series.' },
        ],
      },
      {
        name: 'Faith electives',
        rows: [
          { label: 'Christian Leadership', band: '6–7', detail: 'A Christ-centered view of leadership in the church. Students apply, with teacher recommendations.' },
          { label: 'Young Men and Young Ladies Bible Study', band: '8', detail: 'Weekly Scripture study, discussion and prayer.' },
          { label: 'Honors Christian Thought', band: '9–12', detail: 'For students who want to go “above & beyond the scope of their core Bible class”. It does not replace it.' },
          { label: 'World Missions: History, Culture, and Future Impact', band: '9–12', detail: 'The history and practice of Christian missions, with talks from missionaries.' },
        ],
      },
    ],
    note: {
      strong: 'A Bible course every year.',
      text: 'High schoolers “will be required to take a Bible Course each year they are enrolled.” Biblical Studies is 4 of the 27 credits needed to graduate.',
      muted: 'The school does not print a credit for each course.',
    },
    sources: [ES_BIBLE, MS_BIBLE, MS_ELECTIVES, MS_GUIDE, HS_BIBLE, HS_ELECTIVES, GRAD_REQS],
    verify: [
      'HS course by year: the 2027-28 Graduation Requirements grid (unchanged from 2026-27, whose PDF now 404s; re-checked 2026-12-19) puts Biblical Foundations (Freshman), Apologetics (Sophomore), Introduction to Worldviews (Junior) and Understanding the Culture (Senior) under "Bible (4)", with "Biblical Studies 4" of "27 Credits*". One credit per course is an INFERENCE; not printed. On Ask the School with the late-joiner rule.',
      'Conflict: the older "High School Courses and Electives" page (u487133/p935891), still linked from Guidance and pointing to the 2024-2025 book, names "Old Testament", "New Testament", "Understanding the Faith & Culture" and "Understanding the Times", and "TOTAL: 26 Credits". The card follows the current Bible page and the 2027-28 PDF.',
      'Conflict: Christian Leadership is "(6th & 7th grades)" on the current Electives page (u587932) and the 2026-27 MS guide, but "(7th & 8th grades)" on the older Curriculum - Middle School page (u487132/p935888). The card prints 6–7; the conflict is on Ask the School. Start Here’s FAQ also lists "Christian Leadership" as a high school elective; the 2026-27 HS electives page has none by that name.',
      'The HS electives pages give no grade limits; the 9–12 band is the division, not a published eligibility rule.',
      'No page names a Bible translation or a curriculum publisher ("Understanding the Times Series" is named as a series only).',
      'The 2021-22 handbook (LEAD) says elementary Bible is not held on chapel day. Not printed.',
      'MS Bible page: "Bible instruction is the most-valued course offered to students." Not printed (a ranking claim).',
    ],
  },

  retreats: {
    headline:
      'Middle and high school start the year with a fall retreat at Windy Gap, a Young Life camp in the North Carolina mountains. Every student is expected to go.',
    cells: [
      {
        title: 'High school: Windy Gap',
        text: 'A retreat that “focuses on a spiritual theme featuring teaching, discussion times and team-building activities.”',
      },
      {
        title: 'Middle school: Windy Gap',
        text: 'Students start the school year together “in the mountains of North Carolina”, with worship and small groups by grade. They “develop and grow their relationship with Christ.”',
      },
      {
        title: 'Elementary and middle school: Connexion Week',
        text: '“This is a spiritual emphasis week that serves as a catalyst for spiritual growth early in the second semester.”',
      },
    ],
    note: {
      strong: 'Expected of every student.',
      text: '“All high school students are expected to attend the Windy Gap retreat unless parents have received approval from the High School Principal.”',
      muted: 'The middle school rule is the same, with the Middle School Principal. A day’s absence is counted for each day a student misses.',
    },
    sources: [HS_DISC, MS_DISC, ES_DISC, GRAD_REQS, MS_GUIDE, CALENDAR],
    verify: [
      '"a Young Life Camp" and the absence rule: "An absence for each day of the retreat will be counted for any students who do not attend." (Graduation Requirements PDF); the MS guide has the same rule with "any student who does not attend".',
      'The calendar lists the HS trip, then the MS trip, at the start of the 2026-27 year, a "Mandatory Windy Gap Parent Meeting" in August 2026 and an "HS Late Arrival (Windy Gap)" the day after. Exact dates are not printed.',
      'Cost: the Tuition PDF lists HS "Additional fees/costs may include, but are not limited to, athletics, fine arts, AP classes, Impact Week & Senior Trip." It does not name Windy Gap. Cost and leaders are on Ask the School.',
      'Conflict: the ES and MS Discipleship pages describe Connexion Week ("ConneXion Week" on the MS page); the 2026-27 calendar has no Connexion Week and lists "Imago Dei Week" (one week, February 2027) opening with an all-school chapel. Whether they are the same week is not stated; on Ask the School.',
      'The 7th-grade Fort Caswell trip, 8th-grade Trek Week and the HS Senior Trip are not described as retreats. Not printed here.',
      'No elementary retreat is published.',
    ],
  },

  groups: {
    headline:
      'Weekly small groups in middle and high school, student prayer teams, and an early-morning Bible study for high schoolers.',
    entries: [
      {
        chip: { band: '6–8' },
        title: 'House',
        text: 'Students meet “in small groups by same gender and grade level once a week to begin their Chapel Day”.',
      },
      {
        chip: { band: '9–12' },
        title: 'Crew',
        text: 'Weekly “Crew” groups build relationships between students and teachers.',
      },
      {
        chip: { band: '9–12' },
        title: 'HS Bible Study',
        text: 'The 2026–27 calendar lists it on Tuesdays and Fridays, 7:00–7:45 a.m., in room S202.',
      },
      {
        chip: { band: '9–12' },
        title: 'Prayer teams and student-led groups',
        text: 'Students meet “with prayer teams to pray for each other and the school”. They also study God’s Word in student-led groups planned by the Christian Leadership Crew.',
      },
      {
        chip: { band: '9–12' },
        title: 'ABLE',
        text: 'The high school’s discipleship model: Abiding in Christ, Building Relationships, Living out the Gospel with Everything.',
      },
    ],
    note: {
      strong: 'Coaches disciple too.',
      text: 'The athletics mission is “to disciple student-athletes in academic and athletic distinction through faith, servant leadership, and competitive excellence.”',
    },
    sources: [MS_DISC, HS_DISC, CALENDAR, ATHLETICS],
    verify: [
      'That House meets on Thursdays (the MS chapel day on the calendar) is an INFERENCE; the page says "their Chapel Day". Not printed.',
      'Who leads the HS Bible Study, how Crew groups are formed, and who is on the Christian Leadership Crew are not stated.',
      'The 8th-grade Young Men and Young Ladies Bible Studies are electives and sit on the Bible & Faith Classes card.',
      'No FCA chapter or other student faith club is published.',
      'The Timothy Project (HS mentoring) is on Service & Missions, as the Student Clubs card treats it.',
    ],
  },

  beliefs: {
    headline:
      'The school’s mission, the five traits it hopes to see in every graduate, what it says about unity, and its statement of faith, in the school’s own words.',
    mission:
      '“Carmel Christian School exists to provide an excellent education built on biblical truth which equips students to reflect Christ to the world.”',
    outcomes: [
      { name: 'Prepared', text: 'Our graduates will be equipped for the next step and for lifelong learning.' },
      { name: 'Relational', text: 'Our graduates will humbly lead others.' },
      { name: 'Responsible', text: 'Our graduates will positively transform their environments at home, at work, in the church, and in their community.' },
      { name: 'Gospel-Driven', text: 'Our graduates will live confidently in Christ: with love and without fear.' },
      { name: 'Passionate', text: 'Our graduates will surrender themselves and their resources in service to God and others.' },
    ],
    tenets: [
      'Carmel Christian School seeks to create a welcoming environment for all people with an intentional focus on welcoming and embracing those from various ethnic and racial backgrounds.',
      'We value and cherish the uniqueness and dignity of each person, believing a diverse community creates a dynamic school.',
      'Galatians 3:28 teaches that we are one family in Christ. We believe our community is enhanced by embracing the differences God has designed in all of his creation.',
      'The Christian Worldview declares that every human being has dignity, worth and value as those made in the image of God.',
      'We condemn racism in any form and teach that racial discrimination, bias, and claims of racial superiority are contrary to scripture.',
    ],
    note: {
      strong: 'The church’s statement of faith.',
      text: 'The school prints portions of the Baptist Faith and Message, then Carmel Baptist Church position papers.',
    },
    articles: [
      '“The Holy Bible was written by men divinely inspired and is God\'s revelation of Himself to man. It is a perfect treasure of divine instruction. It has God for its author, salvation for its end, and truth, without any mixture of error, for its matter.”',
      '“There is one and only one living and true God. The eternal triune God reveals Himself to us as Father, Son, and Holy Spirit, with distinct personal attributes, but without division of nature, essence, or being.”',
      '“Christ is the eternal Son of God. In His substitutionary death on the cross He made provision for the redemption of men from sin. He was raised from the dead, He ascended into heaven, and He and is now exalted at the right hand of God where He is the One Mediator, fully God, fully man, in whose Person is effected the reconciliation between God and man.”',
      '“The Holy Spirit is the Spirit of God, fully divine. Through illumination He enables men to understand truth. At the moment of regeneration He baptizes every believer into the Body of Christ. He seals the believer unto the day of final redemption. He enlightens and empowers the believer and the church in worship, evangelism, and service.”',
      '“Man is the special creation of God, made in His own image. … By his free choice man sinned against God and brought sin into the human race. Only the grace of God can bring man into His holy fellowship and enable man to fulfill the creative purpose of God. God created man in His own image; therefore, every person of every race possesses full dignity and is worthy of respect and Christian love.”',
      '“Salvation involves the redemption of the whole man, and is offered freely to all who accept Jesus Christ as Lord and Saviour, who by His own blood obtained eternal redemption for the believer. There is no salvation apart from personal faith in Jesus Christ as Lord.”',
      '“Election is the gracious purpose of God, according to which He regenerates, justifies, sanctifies, and glorifies sinners. Those whom God has accepted in Christ, and sanctified by His Spirit, will never fall away from the state of grace, but shall persevere to the end.”',
      '“A New Testament church of the Lord Jesus Christ is an autonomous local congregation of baptized believers, associated by covenant in the faith and fellowship of the gospel; observing the two ordinances of Christ, governed by His laws, exercising the gifts, rights, and privileges invested in them by His Word, and seeking to extend the gospel to the ends of the earth.”',
      '“All Christians are under obligation to seek to make the will of Christ supreme in our own lives and in human society. … We should work to provide for the orphaned, the needy, the abused, the aged, the helpless, and the sick. We should speak on behalf of the unborn and contend for the sanctity of all human life from conception to natural death.”',
      '“Biblical Worldview - A biblical worldview begins with the infallible, unchanging source of truth: the Word of God. Through the Scriptures, God chooses to reveal His nature and character to His creation – namely mankind, who God created in His own image. However, according to a biblical worldview, instead of faithfully walking with God, mankind rebelled, sinning against God. As a result, suffering and death entered the world and mankind’s fellowship with God was broken. Mankind was helpless, in their own strength, to restore this relationship with God. However, Jesus, as a perfect, spotless sacrifice, died in the place of guilty sinners and provided a way to restore that which was broken. All who trust in Him alone as their Savior and Lord now have the privilege of living for Him and eagerly awaiting His return when He will finally put an end to pain, death, and suffering. The Christian worldview is comprehensive as the Bible makes no distinction between one’s “religious” and “secular” life. In fact, it would be wrong to do so. The Christian worldview, rightly applied, will affect literally every aspect of one’s life. As an outflow of our adoption of a Christian worldview, Carmel Baptist Church believes that every human being has dignity, worth and value as those made in the image of God (Gen. 1:27; Col 1:13-15; Mk. 10:1-12). The greatest problem facing mankind is the sin nature inside of the human heart. (Matt 15:18-20; Rom. 3:10-12). It is from this sin nature that atrocities are committed against human beings. (Mk. 7:21-23; Rom. 8:7). The gospel -- the good news of the life, death, burial and resurrection of Jesus and how, through faith in Him, we can be reconciled to God -- is the only lasting solution to the challenges facing our world. (Gal. 3:25-29; Eph 2:11-22) While everyone subscribes to a worldview -- whether knowingly or unknowingly -- because God Himself created us and provided His Word to follow, the Biblical worldview is the only worldview that Carmel recognizes as accurate, truthful and valid. We, therefore, will preach, teach, encourage and live as God mandates in His Word - so that we might be to the praise of His glory (Eph. 1:12).”',
      '“Sanctity of Life - All human life is sacred and created by God in His image. Human life is of inestimable worth in all its dimensions, including pre-born babies, the aged, the physically or mentally challenged, and every other stage or condition from conception through natural death. We are therefore called to defend, protect, and value all human life.”',
    ],
    sources: [MISSION, WELCOME, PORTRAIT, UNITY, UNITY_JUSTICE, UNITY_RACISM, BELIEVE],
    verify: [
      'Articles: the "Selected portions" of the Baptist Faith and Message on u503055, in page order (The Scriptures, God, Jesus Christ, Holy Spirit, Man, Salvation, God’s Purpose of Grace, The Church, The Christian and the Social Order), then two of the five "CARMEL BAPTIST CHURCH POSITION PAPERS". Article titles are on the page and not stored, as on every shipped school. Re-checked char-for-char 2026-11-28.',
      'By the site’s E-for-everyone rule (user, 2026-11-27) the card prints nine of the ten articles and two of the five position papers. Articles 5 and 9 each have a passage left out mid-article, marked with an ellipsis (user decision 2026-11-28). Nothing about what was left out is recorded here.',
      '"He and is now exalted" (article 3) and "Saviour" (article 6) are the page’s own text.',
      'The page links the complete statement on bfm.sbc.net, a denomination site; not read and not linked. That the confession is the Southern Baptist Convention’s is an INFERENCE from the title and that link; not printed.',
      'Portrait of a Graduate: names and order from u487071 ("prepared, relational, responsible, gospel-driven and passionate"); wording from the notes PDF. The homepage tiles word two traits differently ("life-long learning"; "lead others with humility") and list them in another order; Biblical Unity calls the trait "Relational Maturity". The PDF heads one trait "Gospel-Driven (Gospel-Identity)".',
      'tenets: from the Biblical Unity page (items 1-3) and its sub-pages Justice and the Christian Worldview (4) and Racism & Discipline (5), in menu order. Each must be checked as a whole sentence at build time.',
      'No values block: ABLE and the four E’s carry no Bible references, which the values field pairs with each value.',
      'The four-paragraph vision (u487075) and the "Where Minds Engage, Lives Change, and Hearts Serve" tagline stay in the research file.',
    ],
  },

  church: {
    headline:
      'Carmel Christian is a ministry of Carmel Baptist Church. It holds to the faith statements on its What We Believe page, and church members make up the school board.',
    church: 'Carmel Baptist Church',
    relationship: '“Carmel Christian School, as a ministry of Carmel Baptist Church, holds to the following faith statements”',
    rows: [
      {
        label: 'School board',
        detail: 'A standing committee of the church, made up of twelve church members who serve four-year terms. Its purpose is “to carry out the church’s mission to make disciples of those nearest, our neighbors and the nations, through a K-12 Christian School.”',
      },
      {
        label: 'Serving on the board',
        detail: '“Parents who are members of Carmel Baptist Church may be invited to serve on the School Board.” The 2026–27 board includes an Elder Liaison.',
      },
      {
        label: 'The school’s foundation',
        detail: 'Gifts to the school go through the Carmel Educational Foundation (CEF). “The CEF is governed by a 7-person Committee appointed by Carmel Baptist Church and is separate from the CCS School Board.”',
      },
      {
        label: 'Tuition',
        detail: 'Members of Carmel Baptist Church get a $600 discount per child.',
      },
      {
        label: 'A shared campus',
        detail: 'After-school check-in is in the Worship Center, “subject to change based on school/church events”. Parents “park and walk through the Main Church Entrance”. The 2026–27 calendar puts all-school chapel, Baccalaureate and graduation in the Worship Center.',
      },
      {
        label: 'Church events',
        detail: 'Middle and high school students have performed at the church’s “A Carmel Christmas”. In summer 2026, camps paused for the church’s Vacation Bible School week.',
      },
    ],
    sources: [BELIEVE, BOARD, GIVE, TUITION, CALENDAR, EXTENDED_DAY_HB, CHRISTMAS_NEWS, SUMMER],
    verify: [
      'Board: "The Carmel Christian School Board is a standing committee of Carmel Baptist Church, comprised of twelve church members who serve four- year terms." (the space in "four- year" is the page’s). The 2026-2027 list under it has thirteen names, one marked "Elder Liaison" and one "Chair". On Ask the School.',
      'CEF = Carmel Educational Foundation. Give page (u487077), re-checked 2026-11-28: "donations to Carmel Christian School through the Carmel Educational Foundation (CEF), a 501(c)(3) established in 1998".',
      '$600: "Carmel Baptist Church Member $ 600/child" (Tuition PDF, layout spacing as printed). Not a membership requirement; no page states one.',
      'Worship Center: all-school chapel, Baccalaureate and graduation from the 2026-27 calendar; check-in "is located in the Worship Center, but subject to change based on school/church events" (Extended Day Handbook 26-27).',
      '"A Carmel Christmas": news post "Celebrating at Christmas" (posted January 2026 by its image folder, so the December it describes is 2025). VBS: "Note: June 22-25 Carmel Baptist VBS, no camps" (2026 summer page).',
      'Church events listed as "Information Only" on the school calendar (CBC Parent Summit, CBC Grandparenting Matters, Christmas Eve services) are not printed.',
      'The church’s own site (carmelbaptist.org) was not read: only the school’s pages are evidence.',
      'Card designed first in the Claude Design file "Faith & Spiritual Life Section - Carmel Christian" (2026-11-28); the design kept the proposed fields.',
    ],
  },

  families: {
    headline: 'What the school’s public pages say about faith when you apply and once you enroll, and what they leave unsaid.',
    groups: [
      {
        name: 'When you apply',
        rows: [
          { label: 'Christ-following families', status: 'published', detail: '“Carmel serves families who are Christ-followers.”' },
          { label: 'Your faith story', status: 'published', detail: 'A formal interview with both parents is scheduled. “The primary purpose of this interview is for the parents to share their personal story of their faith in Jesus.”' },
          { label: 'Pastor’s recommendation', status: 'published', detail: '“Recommendations from your family\'s pastor and student\'s teacher(s) are a required part of the admissions process.”' },
          { label: 'One parent or both', status: 'notStated', detail: 'The public pages do not say whether one parent or both must be a professing Christian.' },
          { label: 'Who writes the pastor’s letter', status: 'notStated', detail: 'The public pages do not say which pastor or church may write it, or what it asks.' },
          { label: 'The student’s own faith', status: 'notStated', detail: 'Students in grades 6–12 have a brief interview with the principal. The public pages do not say whether a student must profess faith.' },
        ],
      },
      {
        name: 'Once you enroll',
        rows: [
          { label: 'Bible class', status: 'published', detail: 'High schoolers “will be required to take a Bible Course each year they are enrolled.”' },
          { label: 'Windy Gap', status: 'published', detail: 'Every middle and high school student is expected to attend, unless the principal approves an exception.' },
          { label: 'Service and missions', status: 'published', detail: 'To graduate, high schoolers complete “20 service hours (per year that you attend CCS)”, Impact Week each year, and a mission trip.' },
          { label: 'Church membership', status: 'notStated', detail: 'The public pages do not say whether a family must belong to or attend a church.' },
          { label: 'Signing a statement', status: 'notStated', detail: 'The public pages do not say whether parents sign a statement of faith or a family agreement.' },
          { label: 'Chapel attendance', status: 'notStated', detail: 'The public pages do not say whether chapel is required.' },
        ],
      },
      {
        name: 'For staff',
        rows: [
          { label: 'Teachers and staff', status: 'published', detail: '“All faculty positions and many staff positions at Carmel Christian School require applicants to be practicing Christians and have a personal relationship with Jesus Christ.”' },
        ],
      },
    ],
    note: {
      strong: 'Partnering with parents.',
      text: '“Partnering with parents in the disciple-making education of their children is our primary focus.”',
    },
    sources: [ADMISSIONS, HS_BIBLE, GRAD_REQS, MS_GUIDE, EMPLOYMENT, WELCOME],
    verify: [
      'The application, the pastor’s and teachers’ recommendation requests and any enrollment agreement run inside Veracross and the Carmel Parent area, both behind logins. Not read.',
      'LEAD: the 2021-22 Family Handbook (loads from /pdf/carmel_parent/ but no page links it) names a "Parents’ Statement of Support" signed at enrollment. Not printed; the question is on Ask the School.',
      'LEAD: the dated international-student documents say international students need not profess faith and attend church with their homestay families. Not printed.',
      'Trustees are on the Sponsoring Church card, not here.',
      'The $600 church-member discount is on the Sponsoring Church card.',
    ],
  },

  service: {
    headline:
      'High schoolers serve 20 hours a year, spend Impact Week each year on a mission, academic or internship project, and take a mission trip before they graduate.',
    entries: [
      {
        chip: { band: 'K–5' },
        title: 'Class mission projects',
        text: '“Each class participates in a mission project during the school year.” Projects include making cards, collecting donations and partnering with local schools.',
      },
      {
        chip: { band: '6–8' },
        title: 'Middle school service',
        text: 'The 2026–27 calendar lists Operation Christmas Child for 8th grade in December and a Sudan Interior Missions (SIM) tour for 7th grade in January. Sixth and 7th grade have service days in March.',
      },
      {
        chip: { band: '9–12' },
        title: 'Impact Week',
        text: 'Each year, high schoolers choose a “Mission Experience, Academic Experience, or Internship Experience.” Mission trips can be local, national or international.',
        muted: 'The tuition sheet lists Impact Week among the costs high school families may pay beyond tuition.',
      },
      {
        chip: { band: '9–12' },
        title: 'The Timothy Project',
        text: 'High schoolers mentor children in the after-school program one hour a week, Monday to Friday, 3:30–4:30 p.m. Its goal is “to encourage and train high school students to impact the next generation for Christ.”',
        muted: 'Applications for 2026–27 are closed.',
      },
    ],
    note: {
      strong: '20 hours a year.',
      text: 'High schoolers log their hours on a Service Hours Form for the Guidance Office. The form says mission trips “typically fulfill the annual requirement”.',
    },
    sources: [ES_DISC, CALENDAR, GRAD_REQS, HS_DISC, TUITION, TIMOTHY, SERVICE_FORM],
    verify: [
      'Graduation Requirements PDF: "OTHER ● Mission Trip (local, stateside or abroad) ● Impact Week (each year that you attend CCS) ● 20 service hours (per year that you attend CCS)". How the Mission Trip requirement relates to Impact Week’s Mission Experience is not stated; on Ask the School.',
      'Conflict: the Service Hours Form says "J-Term service trips and mission trips typically fulfill the annual requirement"; every current page says Impact Week. The card quotes only "typically fulfill the annual requirement". Older pages and the 2024-25 profile say "mission experience" rather than "Mission Trip".',
      'Impact Week’s month: the 2026-27 profile (image-only, LEAD) says March; the 2024-25 profile says February; the calendar lists none. Not printed; on Ask the School.',
      'Named partners (Project 658, Mission Charlotte, Rainbow Express Ministries) and 2024-25 Impact Week projects are in dated news posts only (LEAD by image folder). Not printed.',
      'Second place: the Student Clubs Service card gives the same 20 hours ("per grade level", from the 2021-22 handbook) and the same Timothy Project schedule.',
    ],
  },

  staff: {
    headline: 'The people who lead spiritual life at Carmel Christian. The school directory gives a contact form for each, not an email address.',
    people: [
      { name: 'Lesley Volker', role: 'Executive Director of Spiritual Life' },
      { name: 'Nancy Drummond', role: 'Administrative Assistant for Spiritual Life' },
      { name: 'Michelle Campbell', role: 'Bible Teacher, Middle School' },
      { name: 'Rock Schulz', role: 'Bible Teacher, Middle School' },
      { name: 'Kim Freeman', role: 'Bible Teacher, High School' },
      { name: 'Kevin Honbarger', role: 'Bible Teacher, High School' },
      { name: 'Joel McMillon', role: 'Bible Teacher, High School' },
      { name: 'Michael Quint', role: 'Bible Teacher, High School' },
      { name: 'Bailey Jones', role: 'IMPACT Assistant, High School' },
      { name: 'Jay Hancock', role: 'Head of School' },
    ],
    note: {
      strong: 'What teachers do:',
      muted: '“We pray for and with our students, creating opportunities for them to confess Christ as their Savior and serve Him as their Lord.”',
    },
    sources: [DIRECTORY, UNITY_DONE, VISION_PDF],
    verify: [
      'Titles from /apps/staff/ (198 people, one page), re-checked 2026-11-28. Every profile checked (14) shows "Use this form to send an email" and no address, so no email is carried.',
      'No page describes the Executive Director of Spiritual Life’s role, and no chaplain title appears. On Ask the School.',
      'The Head of School is listed because the Biblical Unity page says he has spoken in chapels ("Pastor Alex Kennedy and Dr. Hancock have spoken on these in chapels…"); his directory credentials include an MDiv and a DMin. Pastor Alex Kennedy’s role is not stated, so he is not listed.',
      'The Timothy Project page publishes an email for its contact (the Assistant Director of the Extended Day Program). Not carried: the email rule is the directory only, and the role is not a faith-life role.',
      'The three principals are not listed: no page names a faith role for them beyond approving Windy Gap exceptions.',
    ],
  },

  parents: {
    headline: 'Prayer groups for parents and grandparents meet through the year, from twice-weekly prayer for dads to a parent prayer ministry.',
    entries: [
      {
        chip: { word: 'monthly' },
        title: 'CCS Prayer Ministry',
        text: '“Parents gather monthly to pray for our students, families, faculty, staff & school.” Grandparents are welcome too.',
        muted: 'The 2026–27 calendar lists its meetings on Friday mornings at 8:30 in the Carmel Room.',
      },
      {
        chip: { word: 'weekly' },
        title: 'Dads for Carmel',
        text: 'A prayer gathering on Tuesdays and Fridays, 7:15–8:15 a.m., in the Prayer Room.',
      },
      {
        chip: { word: 'weekly' },
        title: 'HS Mom’s Prayer',
        text: 'Thursdays, 8:30–8:50 a.m., online most weeks.',
      },
      {
        chip: { band: 'K–5' },
        title: 'ES Parent Book Study',
        text: 'The 2026–27 calendar lists it on Monday mornings in the Carmel Room in January and February.',
      },
      {
        chip: { word: 'yearly' },
        title: 'Grandparent prayer',
        text: 'Grandparent Prayer Walks in August and June, and Grandparent Prayer Gatherings in October, January and April.',
      },
      {
        chip: { word: 'yearly' },
        title: 'Alumni parents',
        text: 'An annual Alumni Parent Prayer Gathering and Pack N’ Pray.',
      },
      {
        chip: { word: 'all' },
        title: 'Parent University',
        text: 'The school lists Parent University: “Resources for parents to grow spiritually and to enhance parenting skills”.',
        muted: 'It does not publish what is offered.',
      },
    ],
    sources: [COMMUNITY, CALENDAR, GRANDPARENTS, ALUMNI_PARENTS],
    verify: [
      'CCS Prayer Ministry: the calendar lists "CCS Prayer Ministry - All Parents" on four Fridays (September and December 2026, March and May 2027), plus a "Prayer Walk", "Praying Over Student Names", "Praying over Faculty & Staff Names" and gatherings by grade. The card quotes the page’s "monthly".',
      'HS Mom’s Prayer: "Virtual" most weeks, twice "On Campus" in the Prayer Room. The meeting link on the calendar is not copied.',
      'Who leads Dads for Carmel, HS Mom’s Prayer and the ES book study, and the book, are not stated.',
      'Grandparent dates from u503056/p1121930 ("Grandparent Prayer Walks - August 7 and June 3"; "Grandparent Prayer Gatherings - October 23, January 15 and April 9"). Months only on the card.',
      'Parent University: named on u503056 only; no page or link. On Ask the School.',
      'Second place: the Student Clubs card called this group "Cornerstone Prayer Ministry", a name from the 2021-22 handbook only; renamed there in plan cmfaithlife (2026-11-28).',
    ],
  },

  ask: {
    headline: 'Questions the school’s public pages leave open, to bring to a tour or an interview.',
    questions: [
      'Is chapel attendance required, and is there a chapel uniform?',
      'Must one parent or both be professing Christians?',
      'Which pastors may write the pastor’s recommendation, and what does it ask?',
      'Must a student profess faith, and what does the 6th–12th grade student interview cover?',
      'Do parents sign a statement of faith or a family agreement, and must families belong to a church?',
      'How many credits does each high school Bible course carry, and what does a student who joins in 10th–12th grade take?',
      'Which Bible translation do classes use?',
      'Is Windy Gap included in tuition, and who leads it?',
      'Is Imago Dei Week this year’s Connexion Week? The school’s pages name both.',
      'When is Impact Week in 2026–27, and where do its mission trips go?',
      'Is Christian Leadership for 6th–7th grade or 7th–8th? The school’s pages give both.',
      'What does Parent University offer?',
      'What does the Executive Director of Spiritual Life lead?',
      'How many members sit on the school board? The board page says twelve and lists thirteen names.',
    ],
    asOf: 'November 28, 2026',
  },
}
