// Charlotte Catholic High School — Faith & Spiritual Life (plan cchsfaithlife, 2026-11-29).
//
// Every fact is from the school's own public menu pages and the documents they
// link, read 2026-11-28/29 in two passes and re-checked against a fresh
// download on 2026-11-29. The record, the source URLs and the conflicts are in
// source-material/faith-spiritual-life/charlotte-catholic/.
//
// Kept out on purpose: every student's name, personal staff detail, trip prices
// and exact travel dates, every LEAD (The Catholic Daily email archive, the
// dated letters, the image-only tuition schedule and profile logos), and the
// two places the research marks under the site's E-for-everyone rule.
//
// No `beliefs` card: the school publishes no statement of faith of its own,
// and the user chose to omit the card (2026-11-29). The mission is in the lead.
//
// `colors`: brand #3a759e from src/data/brands.ts; second accent #75b2dd, the
// school's own light blue from its theme stylesheet (user, 2026-11-29).

import type { Source } from '../../components/SourceRow.tsx'
import type { FaithLifeProgram } from '../faithLife.ts'

const BASE = 'https://www.charlottecatholic.org'
const src = (label: string, path: string): Source => ({
  label: `charlottecatholic.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})
// The one source off charlottecatholic.org: the school's admissions page says
// admissions "are handled by the Mecklenburg Area Catholic Schools (MACS)
// Office", so MACS's public Apply Now page is cited for admission facts only
// (plan cchsadmissions, review pass 1, user's pick 2026-12-19).
const MACS_APPLY: Source = {
  label: 'discovermacs.org — Apply Now (MACS handles Charlotte Catholic’s admissions)',
  url: 'https://www.discovermacs.org/admissions/apply-now',
}

const ABOUT = src('About Us', '/about-us')
const ADMISSIONS = src('Admissions', '/about-us/admissions')
const ADVISORY = src('CCHS Advisory Council', '/about-us/advisory-council')
const NEW_FAMILY = src('New Family Resources', '/about-us/new-family-resources')
const EMPLOYMENT = src('Employment', '/about-us/employment')
const SASP = src('St. Augustine Scholars Program', '/about-us/st-augustine-scholars-program')
const PROFILE = src('2026-2027 School Profile', '/about-us/school-profile')
const THEOLOGY = src('Theology', '/academics/theology')
const THEOLOGY_FAC = src('Meet the Theology Department', '/academics/theology/meet-the-faculty')
const PHILOSOPHY = src('Philosophy', '/academics/philosophy')
const PHILOSOPHY_FAC = src('Meet the Philosophy Department', '/academics/philosophy/meet-the-philosophy-department')
const ARTS = src('Visual and Performing Arts', '/academics/visual-and-performing-arts')
const GUIDE = src('2026-2027 Curriculum Guide', '/departments/counseling/curriculum-course-selection/2026-2027-curriculum-guide')
const CM = src('Campus Ministry', '/departments/campus-ministry')
const CM_STAFF = src('Meet our Campus Ministry Staff', '/departments/campus-ministry/meet-our-campus-ministry-staff')
const CM_SCHEDULE = src('Campus Ministry Schedule', '/departments/campus-ministry/campus-ministry-schedule')
const SERVICE_HOURS = src('Student Service Hours', '/departments/campus-ministry/student-service-hours')
const SERVICE_OPPS = src('Service Hour Opportunities', '/departments/campus-ministry/student-service-hours/service-hour-opportunities')
const CLUBS = src('Clubs', '/departments/campus-ministry/clubs')
const CLUB_FORM = src('Club Request Form (PDF)', '/fs/resource-manager/view/32215d98-ad20-44e2-9141-2a1a43620e2d')
const TRIPS = src('Mission Trips', '/departments/campus-ministry/mission-trips')
const TRIP_FAQ = src('International Mission Trip FAQ (PDF)', '/fs/resource-manager/view/9f348d87-ddac-476c-9085-6b531c6b2ec4')
const PARENT_INVOLVEMENT = src('Parent Involvement', '/departments/campus-ministry/parent-involvement')
const PIG_CM = src('Parent Information Guide — Campus Ministry', '/community/parents/parent-information-guide/campus-ministry')
const PIG_VOLUNTEER = src('Parent Information Guide — Parent Involvement & Volunteering', '/community/parents/parent-information-guide/parent-involvement-volunteering')
const PTO_CALENDAR = src('PTO Calendar', '/community/parents/pto/pto-calendar')
const PTO_SENIORS = src('PTO Senior Parent Information', '/community/parents/pto/pto-senior-parent-information')
const HANDBOOK = src('2026-27 Student Handbook (PDF)', '/fs/resource-manager/view/62b89b10-a516-4487-a8a4-8b21bb61a151')
const CALENDAR = src('Calendar (the school’s 2026–27 calendar)', '/calendar')
const ENDOWMENT = src('Endowment', '/supportcchs/endowment')
const TRADITION = src('MACS Fine Arts Center — Honoring The Tradition', '/community/fac/tradition')
const REGISTRATION = src('Course Registration Worksheets', '/departments/counseling/curriculum-course-selection/registration-worksheet')
const LEADERSHIP = src('Leadership', '/about-us/leadership')

export const charlotteCatholic: FaithLifeProgram = {
  colors: { brand: '#3a759e', gold: '#75b2dd' },

  lead: {
    strong:
      'Charlotte Catholic High School is a Catholic high school in the Diocese of Charlotte. Its mission: “Grounded in community, Charlotte Catholic High School forms virtuous servant leaders, united in Christ, through a Catholic education of the mind, body, and soul.”',
    muted:
      'All students, Catholic or not, are required to attend school Mass. Students take theology every semester, go on a retreat each year and complete 70 service hours.',
  },

  stats: [
    { value: '5', label: 'days a week with Mass on campus', note: 'All-School Mass on Wednesdays, daily Mass the other four days' },
    { value: '4.0', label: 'theology credits to graduate', note: 'one theology course every semester' },
    { value: '70', label: 'service hours to graduate', note: 'at least 5 of them parish service each year' },
    { value: '1', label: 'retreat a year for every grade', note: 'required, at Camp Thunderbird' },
  ],

  chapel: {
    headline:
      'Mass is said on campus every school day, with All-School Mass on Wednesdays. Adoration is held every Friday, and Confession is offered four days a week.',
    entries: [
      {
        chip: { word: 'weekly' },
        title: 'All-School Mass',
        text: 'Wednesday mornings, in the Gym. The handbook says “it is required that all students attend Mass demonstrating reverence and respect.”',
        muted:
          'Students wear the Mass Day uniform. Students who are not Catholic “may cross their arms over their chest and receive a blessing from the Eucharistic minister.”',
      },
      {
        chip: { word: 'weekly' },
        title: 'Daily Mass',
        text: 'Morning Mass on Mondays at 7:00 a.m., Mass at break on Tuesdays and Thursdays, and Mass on Fridays at 3:15 p.m.',
        muted: 'The school calls daily Mass “optional”.',
      },
      {
        chip: { word: 'weekly' },
        title: 'Eucharistic Adoration',
        text: 'Fridays, 8:00 a.m. to 2:30 p.m., before the 3:15 Mass.',
        muted: '“The opportunity to pray in the chapel is always available, along with Adoration.”',
      },
      {
        chip: { word: 'weekly' },
        title: 'Confession',
        text: 'Mondays and Thursdays, 11:35 a.m.–12:35 p.m., and Tuesdays and Fridays, 12:35–1:35 p.m. On Wednesdays and All-School Mass days, it is by appointment.',
      },
      {
        chip: { word: 'all' },
        title: 'Morning prayer',
        text: 'Each day begins in homeroom with “attendance, morning prayer, and announcements.”',
        muted: 'The student handbook prints 18 prayers, from the Our Father to the Morning Offering, including the Nicene Creed. Each month, the school spotlights a virtue.',
      },
      {
        chip: { word: 'yearly' },
        title: 'Holy days',
        text: 'The 2026–27 calendar marks the Holy Days of Obligation and Ash Wednesday. There is no school on the Solemnity of the Immaculate Conception, December 8.',
      },
      {
        chip: { band: '9–12' },
        title: 'Music at Mass',
        text: 'Students in the choral program sing through the year “in concert, school Masses, tours, and in mission/service projects throughout the Diocese of Charlotte.”',
      },
    ],
    note: {
      strong: 'Theme of 2026–27: Love.',
      text: 'Campus Ministry takes the year’s theme from Colossians 3:14: “And over all these put on love, that is, the bond of perfection.”',
    },
    sources: [CM_SCHEDULE, PIG_CM, HANDBOOK, NEW_FAMILY, CALENDAR, ARTS, CM],
    verify: [
      'All-School Mass time is not printed: the Campus Ministry Schedule says "WED - All School Mass 9:15am"; every calendar entry says "9:22 AM - 10:22 AM". On Ask the School.',
      'INFERENCE, not printed: the calendar lists 25 All-School Masses for 2026-27, 20 on Wednesdays; several school-week Wednesdays have none. "Weekly" is the Parent Information Guide’s own word ("All-school Mass will be offered weekly"), and the schedule page lists it every Wednesday. The card prints the schedule; weeks with no All-School Mass are on Ask the School.',
      '"in the Gym": the place on the Campus Ministry calendar grid. Where daily, break and Friday Masses are said is not stated; on Ask the School.',
      'Confession: the Parent Information Guide says "two hours per week"; the schedule lists four one-hour slots. The card prints the schedule; the conflict is on Ask the School.',
      '"optional": "All-school Mass will be offered weekly with the optional daily Mass offered." (Parent Information Guide).',
      '18 prayers: the handbook’s PRAYERS pages (Our Father to the Morning Offering). The monthly virtues each carry a Scripture verse; not listed.',
      'Holy days: the calendar marks the Assumption, the Immaculate Conception (no school), the Nativity and Mary, Mother of God as "Holy Day of Obligation", plus Ash Wednesday. The MACS quarterly calendar linked from /calendar also lists the Ascension (May 2027) as a no-school holy day; the school calendar and handbook do not. Not printed.',
      'Team Masses (Athletics Handbook) and the Homecoming Mass (Faith Life for Parents) are not repeated here.',
      'Who leads music at All-School Mass is not stated (no music-ministry title in the 140-entry directory); on Ask the School.',
    ],
  },

  classes: {
    headline:
      'Students take a theology course every semester, eight in all, for 4.0 credits. Freshmen also take philosophy.',
    intro: {
      text: 'The Theology department says it teaches “the Catholic Faith by fostering an understanding of Sacred Scripture, Sacred Tradition, and the Magisterium.”',
      muted: 'The Magisterium is the teaching authority of the Catholic Church.',
    },
    groups: [
      {
        name: 'Required theology',
        tally: 'one course each semester',
        rows: [
          { label: 'Faith and Revelation: Knowing God through Sacred Scripture', band: '9', credit: '0.5', detail: 'A brief orientation to philosophy and logic, then a study of how God reveals himself to people.' },
          { label: 'The Blessed Trinity and Our Christian Vocation', band: '9', credit: '0.5', detail: 'Studies the Blessed Trinity – one God in three divine Persons: Father, Son, and Holy Spirit – the central mystery of the Christian Faith.' },
          { label: 'The Mystery of Redemption and Christian Discipleship', band: '10', credit: '0.5', detail: 'Covers the meaning of redemption, Original Sin, and how the promise of salvation to the first parents is fulfilled in the life, Death, Resurrection, and Ascension of Jesus Christ.' },
          { label: 'The Church: Sacrament of Salvation', band: '10', credit: '0.5', detail: 'Studies how the Church, established by Jesus Christ and guided by the Holy Spirit, carries on Christ’s saving work as the Sacrament of Communion and the Sacrament of Salvation.' },
          { label: 'The Sacraments: Source of Our Life in Christ', band: '11', credit: '0.5', detail: 'Studies how Jesus Christ, out of his great love for humanity, instituted the Sacraments as the ordinary means of receiving salvation and entrusted them to the Church.' },
          { label: 'Our Moral Life in Christ', band: '11', credit: '0.5', detail: 'Through participation in this course students will learn how a well-formed conscience is essential to make moral decisions.' },
          { label: 'Catholic Apologetics', band: '12', credit: '0.5', detail: 'A first-semester choice. Prepares students for active dialogue with non-Catholics in public life.' },
          { label: 'Vocations and the Universal Call to Holiness', band: '12', credit: '0.5', detail: 'A first-semester choice. Explores the vocations of life that spring from Baptism, and how God calls each person to holiness on earth and to eternal life with him in heaven.' },
          { label: 'The Social Doctrine of the Catholic Church', band: '12', credit: '0.5', detail: 'A second-semester choice. Introduces the social teachings of the Catholic Church: love and family · law and justice · war and peace · wealth and poverty · rights and duties · freedom and obligation.' },
          { label: 'History of the Church', band: '12', credit: '0.5', detail: 'A second-semester choice. Covers the story from God’s definitive intervention into human history in the Person of his Son, through his Church, to the present day.' },
        ],
      },
      {
        name: 'Theology electives',
        rows: [
          { label: 'Honors Gospel and Film', band: '11–12', credit: '0.5', detail: 'Teaches students to develop a standard for analyzing what they see portrayed in movies.' },
          { label: 'Honors Ecumenical and Interreligious Studies', band: '11–12', credit: '0.5', detail: 'An overview of world religions, including Judaism, Christianity, Islam, Hinduism and Buddhism.' },
        ],
      },
      {
        name: 'St. Augustine Scholars Program',
        rows: [
          { label: 'SASP Theology 9: Sacred Scripture', band: '9', detail: 'Sacred Scripture offers students a deep encounter with the Word of God through a traditional, liberal arts lens.' },
          { label: 'SASP Theology 10: Wisdom of the Fathers', band: '10', detail: 'Immerses students in the works of the major Fathers of the Church and how they shaped its theology and understanding of Divine Revelation (Sacred Tradition and Sacred Scripture).' },
        ],
      },
      {
        name: 'Philosophy',
        rows: [
          { label: 'Introduction to Philosophy: Human Person', band: '9', credit: '0.5', detail: 'Required in the freshman year only. The department says its teaching is “Rooted in the teachings of the Church”.' },
        ],
      },
    ],
    note: {
      strong: '4.0 credits, every year.',
      text: 'The curriculum guide lists theology among the “Required classes for students each year at CCHS.” Each course is 0.5 credit and lasts a semester.',
      muted: 'Seniors choose their two theology courses on the registration worksheet.',
    },
    sources: [THEOLOGY, GUIDE, PROFILE, HANDBOOK, PHILOSOPHY, REGISTRATION],
    verify: [
      'Course titles and grades from the 2026-2027 Curriculum Guide (PDF pp. 53–58 and the web guide). Descriptions are the shipped Course Offerings descriptions (src/data/courseOfferings.ts, CHARLOTTE_CATHOLIC › Theology), so the two areas agree. Re-check each against the guide at build time.',
      'Conflict: /academics/theology uses older names ("Sacraments and Liturgy", "Life in Jesus Christ (Morality)", "Christian Vocations: Responding to the Call of Christ", "Catholic Social Doctrine", "History of the Catholic Church"); the Rising 12th registration worksheet uses a third set. The card follows the Curriculum Guide, as Course Offerings does.',
      'Credits: "Theology 4.0, one Theology class per semester" and "Theology (all courses 0.5)" (2026-2027 School Profile); "Theology (A) 4.0" with "(A) Required classes for students each year at CCHS." (Curriculum Guide); "Theology 4 credits" (Handbook).',
      'SASP theology courses are full-year; no credit is printed for them, and whether they replace the 9th- and 10th-grade required courses is not stated (INFERENCE). On Ask the School.',
      'Ethics (505) is a philosophy elective with no grade printed in the guide; not listed.',
      'Not stated: the theology rule for a student who joins after grade 9, and whether a non-Catholic student takes the same courses. Both on Ask the School and on What It Asks of Families.',
      'The 051 course text in the guide lists vocations by name; the card uses the shorter shipped Course Offerings description.',
      'Second place: Course Offerings lists the same 14 theology courses; titles match.',
    ],
  },

  retreats: {
    headline:
      'Every grade goes on a retreat every year, at Camp Thunderbird. The school says “Grade level retreats are mandatory and part of the CCHS curriculum.”',
    cells: [
      {
        title: 'Freshman and sophomore retreats',
        text: 'In fall 2026. Students leave and come back “within the school day hours”.',
      },
      {
        title: 'Junior retreat',
        text: 'In spring 2027, also within the school day.',
      },
      {
        title: 'Senior retreat',
        text: 'In spring 2027. Seniors leave from school and come back “in the evening”. The school calls it “a time for reflection, community, and spiritual growth before graduation.”',
      },
      {
        title: 'Getting there',
        text: 'The school provides transportation to and from the camp, and students may not drive themselves.',
      },
    ],
    note: {
      strong: 'Missing a retreat counts.',
      text: 'An absence on a retreat day is unexcused, except for a documented medical excuse or a serious family emergency. Juniors and seniors who miss it lose their exam exemptions.',
      muted: 'College visits are not approved on retreat days.',
    },
    sources: [HANDBOOK, PIG_CM, CALENDAR, PARENT_INVOLVEMENT],
    verify: [
      'Conflict: the Parent Involvement page (updated September 14, 2026) says "Seniors have an opportunity for an overnight retreat at Camp Thunderbird" and asks for chaperones "for the overnight portion"; the 2026-27 Handbook says seniors return "in the evening" and the calendar shows one day, 9:00 AM–5:00 PM. The card prints the Handbook; the question is on Ask the School.',
      'Seasons from the calendar (Freshmen and Sophomore Retreats in fall 2026; Senior and Junior Retreats in spring 2027). Exact dates are not printed.',
      'What happens at a retreat (talks, Mass, Reconciliation), who leads it, and whether it carries a fee are not stated on any public page. On Ask the School.',
      'The chaplain "will oversee … student retreats" is in the dated May 30, 2025 letter only; not printed.',
      'Kairos is not on any school page (site search: 0 results).',
    ],
  },

  groups: {
    headline:
      'Student Peer Ministers help run Campus Ministry, and nine faith clubs are listed for 2026–27. A four-year honors program adds faith formation.',
    entries: [
      {
        chip: { band: '9–12' },
        title: 'Peer Ministers',
        text: 'The Campus Ministry Team is the chaplain, the Campus Ministry staff, faculty and “student Peer Ministers who help coordinate opportunities for the school community to practice and explore their faith.”',
      },
      {
        chip: { band: '9–12' },
        title: 'Prayer clubs',
        text: 'The Rosary Club aims “to foster a deeper understanding and appreciation of the peaceful grace provided through the prayer of the Holy Rosary.”',
        muted: 'Daughters of Mary and Sons of St. Joseph both meet in the Chapel.',
      },
      {
        chip: { band: '9–12' },
        title: 'Faith and ideas',
        text: 'The Apologetics Club takes on “the difficult topics of Catholicism”. Beacon of Truth looks at current events “through the lens of our Catholic faith”.',
      },
      {
        chip: { band: '9–12' },
        title: 'Voices for Life',
        text: 'Educates students “on beginning and end of life issues” and works “to advocate for the voiceless through prayer, service projects, and guest speakers.”',
      },
      {
        chip: { band: '9–12' },
        title: 'Fellowship of Christian Athletes',
        text: 'Helps athletes “to know and grow in Christ and lead others to do the same through volunteering and evangelization.”',
      },
      {
        chip: { band: '9–12' },
        title: 'St. Augustine Scholars Program',
        text: 'A four-year honors pathway “focused on faith, great books, beauty, and holiness.” It began in 2025–26 with a 9th-grade class.',
        muted: 'Students complete an additional application.',
      },
    ],
    note: {
      strong: 'Nine faith clubs.',
      text: 'The other two are Roamin\' Catholic and The Soul Servants of Uplifting Lives, which publish no description. Every club “must be within the teachings of the Catholic Church.”',
    },
    sources: [CM, CLUBS, CLUB_FORM, SASP, PROFILE],
    verify: [
      'Nine: Rosary Club, Daughters of Mary, Sons of St. Joseph, Apologetics Club, Beacon of Truth, Voices for Life, Fellowship of Christian Athletes, Roamin\' Catholic, The Soul Servants of Uplifting Lives (Clubs page, "updated for the 26-27 school year"). Recount at build time.',
      'The Clubs page spells it "Fellowship of Christian Atheletes"; the card uses the spelling Student Clubs already ships.',
      'Voices for Life: "The Voices for Life exists to educate students on beginning and end of life issues and to advocate for the voiceless through prayer, service projects, and guest speakers." The card quotes the school’s own "to advocate for the voiceless" (user, 2026-11-29, at the English review).',
      'How Peer Ministers are chosen, how many there are and what they do are not stated. On Ask the School.',
      'No advisory, house or small-group discipleship structure is published.',
      'SASP: "a program that began in the 2025-2026 school year with a 9th-grade cohort" (School Profile); applicants "will complete an additional application" (SASP page). No faith requirement for SASP is stated.',
      'Second place: Student Clubs (src/data/clubsPrograms/charlotte-catholic.ts) names the umbrella Campus Ministry; its Campus Ministry Club sentences are corrected in this plan (user, 2026-11-29).',
    ],
  },

  church: {
    headline:
      'Charlotte Catholic is one of the Catholic schools of the Diocese of Charlotte, in the Mecklenburg Area Catholic Schools (MACS) system. MACS handles admissions.',
    church: 'Diocese of Charlotte',
    relationship: '“These endowments directly aid Charlotte Catholic High School and our other 18 schools in the Diocese.”',
    rows: [
      {
        label: 'Admissions',
        detail: '“Admissions for Charlotte Catholic High School are handled by the Mecklenburg Area Catholic Schools (MACS) Office.”',
      },
      {
        label: 'MACS',
        detail: 'In 1992, the Charlotte area Catholic schools joined into one system, MACS. Each school family pays a yearly MACS capital fee, first set that year.',
      },
      {
        label: 'Catholic parishioners',
        detail: 'The MACS Parish Subsidy Program “provides assistance to qualified participating Catholic parishioners with children attending MACS.”',
      },
      {
        label: 'Advisory Council',
        detail: 'The principal appointed the council “with approval from the CSO”, the Catholic Schools Office. Its members include a CSO representative and the chaplain.',
      },
      {
        label: 'Raising a concern',
        detail: 'The diocese’s guidelines set the steps: a teacher, then the principal, then the president, then the Superintendent of Schools, the Chancellor of the Diocese and, last, the Bishop.',
      },
      {
        label: 'Endowments',
        detail: 'Investment professionals at the Diocese of Charlotte Foundation manage the school’s endowment funds.',
      },
    ],
    note: {
      strong: 'A diocese, not one parish.',
      text: 'The school’s pages tie it to the Diocese of Charlotte and to MACS. They name no single sponsoring parish.',
    },
    sources: [ENDOWMENT, ADMISSIONS, TRADITION, ADVISORY, LEADERSHIP, HANDBOOK, ABOUT],
    verify: [
      'ABOUT carries the lead’s mission quote: the Beliefs card is omitted (user, 2026-11-29).',
      'MACS: "In 1992, all of the Charlotte area Catholic schools consolidated into the Mecklenburg Area Catholic Schools system…" and "MACS established a capital fee in 1992 that is paid annually by each school family." (/community/fac/tradition). The fee amount is not printed.',
      '"CSO": the Advisory Council page uses the abbreviation; the Strategic Framework spells out "Catholic Schools Office". "appointed by Mr. Telford" — the Principal (Leadership page).',
      'Concern ladder: the Handbook’s "Diocese of Charlotte Catholic Schools School Communication Guidelines" ("Effective Date: June 16, 2026"), steps 1–7, Student/Parent to Bishop. The card skips step 1 and shortens steps 2, 4 and 5.',
      'LEAD, not printed: the "Participating Catholic" and "Community" rates, read by eye from the image-only MACS 2026-2027 Tuition & Fee Schedule; the Sep 9, 2025 Superintendent letter on the President-Principal model.',
      'The diocese and MACS sites were not read for this card: only the school’s pages are evidence. (What It Asks of Families cites the MACS Apply Now page for admission facts only, since the school’s admissions page hands admissions to MACS; plan cchsadmissions.)',
      'Card title is the shared "Sponsoring Church" chrome; a diocese goes on this card per the /faith-life skill.',
    ],
  },

  families: {
    headline: 'What the school’s pages, and the MACS admissions pages it sends families to, say about faith when you apply and once you enroll, and what they leave unsaid.',
    groups: [
      {
        name: 'When you apply',
        rows: [
          { label: 'Students of other faiths', status: 'published', detail: 'The handbook says “not all our students are Catholic”.' },
          { label: 'A family’s faith', status: 'published', detail: 'MACS handles admissions. In its priority round, participating Catholics come ahead of non-participating Catholic and community families, who come last.' },
          { label: 'Pastor’s letter or parish proof', status: 'published', detail: 'For priority placement and the Catholic tuition rate, MACS asks Catholic families for a Parish Participation Voucher signed by their pastor.' },
          { label: 'Family Covenant Agreement', status: 'published', detail: 'The handbook names a Catholic School Family Covenant Agreement. Parents acknowledge the school’s communication policy “annually through the enrollment agreement.”' },
          { label: 'What the agreement says', status: 'notStated', detail: 'The agreement itself is not posted on the school’s public pages.' },
        ],
      },
      {
        name: 'Once you enroll',
        rows: [
          { label: 'Mass', status: 'published', detail: 'All students attend school Mass. Juniors and seniors who miss more than two in a semester lose their exam exemptions.' },
          { label: 'Theology', status: 'published', detail: 'A theology course every semester, 4.0 credits in all.' },
          { label: 'Retreats', status: 'published', detail: 'One a year for every grade, “mandatory and part of the CCHS curriculum.”' },
          { label: 'Service', status: 'published', detail: '“Service hours are a requirement of all students, Catholic or non-Catholic, to graduate from CCHS.”' },
          { label: 'Spiritual life', status: 'published', detail: 'Among a student’s responsibilities, the handbook lists: “Participate in activities relating to his/her own spiritual development and to the spirit of the school, including mass and retreats.”' },
          { label: 'Theology for non-Catholics', status: 'notStated', detail: 'The public pages do not say whether a non-Catholic student takes the same theology courses.' },
          { label: 'Joining after 9th grade', status: 'notStated', detail: 'The public pages do not say which theology courses a student who joins in 10th–12th grade must take.' },
        ],
      },
      {
        name: 'For parents',
        rows: [
          { label: 'Speaking about the school', status: 'published', detail: 'Under the handbook’s communication policy, families “will not disparage the Church, the school, its staff, students, or families in any public forum, including social media.”' },
          { label: 'Volunteering', status: 'published', detail: 'The school follows the Diocese of Charlotte’s volunteer policies. “All volunteers must register for a CMG Connect account and complete Safe Environment training.”' },
        ],
      },
      {
        name: 'For staff',
        rows: [
          { label: 'Teachers and staff', status: 'notStated', detail: 'The employment page describes “an immersive, accessible and authentically Catholic environment”. It does not state a faith requirement for staff.' },
        ],
      },
    ],
    sources: [HANDBOOK, ADMISSIONS, MACS_APPLY, GUIDE, PIG_VOLUNTEER, EMPLOYMENT],
    verify: [
      'The MACS online application and enrollment agreement are on discovermacs.org behind a login; not read. Any faith or parish question there is unseen.',
      'A family’s faith and Pastor’s letter: from the public MACS Apply Now page, read 2026-12-19 (source-material/admissions/charlotte-catholic/). Step 3 lists the priority classes, ending "Non-participating Catholic and Community Members", and says "To have priority placement and be eligible for the Catholic tuition rate, your Catholic pastor must sign the Parish Participation Voucher". Both rows were NOT STATED until the Admissions guide shipped beside them (plan cchsadmissions, review pass 1, user’s pick 2026-12-19).',
      'The Catholic School Family Covenant Agreement is named five times in the Handbook and linked nowhere on charlottecatholic.org.',
      'Mass absences: "Seniors and Juniors that miss more than two masses (excused or unexcused) in a semester will not be eligible for exam exemptions." and "Any student missing more than two masses will be assigned two daily masses for each Mass missed." (Handbook). The second rule is not printed.',
      'The Parish Subsidy Program is on the Sponsoring Church card, not here.',
      'Communication policy, whole sentence: "Families will communicate with teachers, administrators, staff, and fellow families with respect and discretion and will not disparage the Church, the school, its staff, students, or families in any public forum, including social media." (32 words; the card quotes its second half, review-lessons item 6). The policy also says "Communications should be informed by our Faith and Catholic teaching."',
      'Employment: the 2025-2026 Substitute Teacher posting lists no faith requirement; it is dated and not printed.',
    ],
  },

  service: {
    headline:
      'Every student serves 70 hours to graduate, with parish service each year. Campus Ministry also runs a Christmas drive with Catholic Charities and plans two mission trips in 2027.',
    entries: [
      {
        chip: { band: '9–12' },
        title: 'Service hours',
        text: 'Freshmen submit 10 hours, and sophomores, juniors and seniors 20 hours each year: 70 in all. At least 5 hours each year are parish service.',
        muted: 'Two school pages set the yearly deadline at March 1; the 2026–27 handbook says April 1. Campus Ministry helps students find service, “including parish hours for students that do not have a home parish.”',
      },
      {
        chip: { word: 'yearly' },
        title: 'Christmas with Catholic Charities',
        text: '“For over 40 years, Charlotte Catholic has partnered with Catholic Charities to help families in need during the Christmas season!”',
        muted: 'Families send new toys and gifts for refugee children.',
      },
      {
        chip: { band: '9–12' },
        title: 'Parishes and community partners',
        text: 'Students can serve at seven parishes and with the Diocese of Charlotte. Community partners include GiGi’s Playhouse Charlotte, the Humane Society of Charlotte and the Missionaries of Charity.',
      },
      {
        chip: { band: '9–12' },
        title: 'Quarterly service weeks',
        text: '“Each quarter, we will dedicate a week of giving to various organizations.” Clubs help lead them.',
      },
      {
        chip: { band: '9–12' },
        title: 'Dominican Republic mission trip',
        text: 'Planned for spring 2027 at Hogar Immanuel, a Mustard Seed Communities home near Puerto Plata. It “provides a loving home and individualized care for children and young adults with disabilities.”',
        muted: 'The chaplain, the campus minister and one more adult go with the team. Priority goes to upperclassmen. Students do not have to fundraise, and financial help is available.',
      },
      {
        chip: { band: '9–12' },
        title: 'Kentucky mission trip',
        text: 'A domestic mission trip to Kentucky is planned for summer 2027, with Glenmary Missions.',
      },
    ],
    note: {
      strong: 'Service as identity.',
      text: '“Service is at the very core of our identity as Catholics, which is why we make it a priority here at Charlotte Catholic.”',
    },
    sources: [SERVICE_HOURS, NEW_FAMILY, SERVICE_OPPS, TRIPS, TRIP_FAQ, HANDBOOK, PROFILE],
    verify: [
      'Conflict: parish hours are "at least 5" a year on the Student Service Hours page, the Handbook and New Family Resources, but the Parent Information Guide says "at least 10 of which are to be parish hours" for grades 10–12. On Ask the School.',
      'Conflict: "submitted by March 1st" (Student Service Hours page, New Family Resources) vs "submitted by April 1st" (2026-27 Handbook). The card prints both dates (user, 2026-11-29); the question is also on Ask the School.',
      'Conflict: hours go "on the google submission form" (Student Service Hours) or "on Canvas through their respective Theology classes" (Handbook). Not printed; on Ask the School.',
      'Seven parishes: St. Matthew, St. Gabriel, St. Ann, St. Vincent de Paul, St. Patrick Cathedral, St. Peter, St. Mark (Service Hour Opportunities, updated November 17, 2026).',
      'Mission trip: "Mustard Seed Ministries" in the page intro, "Mustard Seed Communities" in the FAQ and the FAQ PDF. The card uses Communities. No trip cost is published ("The final CCHS trip cost will be posted at a later time."). Exact dates are not printed.',
      'Chaperones: "Father Chinonso, CCHS Chaplain Sarah Jerome, CCHS Campus Minister One additional CCHS adult chaperone" (FAQ PDF).',
      'The Charlotte Catholic Service Award (bronze, silver and gold by hours) is not printed.',
      'Second place: Student Clubs’ Service card states the same 70 hours, 10/20/20/20 split and 5 parish hours; its "a diocesan requirement" wording is corrected in this plan (user, 2026-11-29). The Clubs Service card, the Club Catalog’s Service division, College Support’s timeline and the Compare service tip all give both deadlines, March 1 and April 1 (user, 2026-11-29).',

    ],
  },

  staff: {
    headline:
      'The chaplain and the Campus Ministry staff lead spiritual life, with the Theology and Philosophy departments. Each person here has an email on the school’s pages.',
    people: [
      { name: 'Rev. Chukwunonso Nnebe-Agumadu (Fr. Chinonso)', role: 'Chaplain', email: 'cannebe-agumadu@rcdoc.org' },
      { name: 'Sarah Jerome', role: 'Coordinator of Campus Ministry', email: 'scjerome@charlottecatholic.org' },
      { name: 'Shawna Best', role: 'Assistant to Coordinator of Campus Ministry', email: 'ssbest@charlottecatholic.org' },
      { name: 'Brian Mathews', role: 'Theology Department Head', email: 'bdmathews@charlottecatholic.org' },
      { name: 'Neil Burke', role: 'Theology teacher', email: 'nburke@charlottecatholic.org' },
      { name: 'Monica Friedman', role: 'Theology teacher', email: 'mcfriedman@charlottecatholic.org' },
      { name: 'Arnoldo Gbenyon', role: 'Theology teacher', email: 'axgbenyon@charlottecatholic.org' },
      { name: 'Zachary Goodier', role: 'Theology teacher', email: 'zmgoodier@charlottecatholic.org' },
      { name: 'Colton Hage', role: 'Theology teacher', email: 'cnhage@charlottecatholic.org' },
      { name: 'Brian Kennelly', role: 'Theology teacher', email: 'bfkennelly@charlottecatholic.org' },
      { name: 'Susan Montague', role: 'Theology teacher', email: 'slmontague@charlottecatholic.org' },
      { name: 'Matthew Sie', role: 'Theology teacher, and a seminarian for the Diocese of Charlotte', email: 'msie@charlottecatholic.org' },
      { name: 'Noe Sifuentes', role: 'Theology teacher', email: 'njsifuentes@charlottecatholic.org' },
      { name: 'William Silvey', role: 'Theology teacher', email: 'wvsilvey@charlottecatholic.org' },
      { name: 'Brian Dorrian', role: 'Philosophy Department Head; St. Augustine Scholars Program', email: 'bndorrian@charlottecatholic.org' },
      { name: 'Daniel Lee', role: 'Philosophy teacher; teaches the St. Augustine Scholars Sacred Scripture seminar', email: 'drlee@charlottecatholic.org' },
    ],
    note: {
      strong: 'Questions of faith:',
      muted: 'the handbook names the chaplain as the contact for spiritual and religious matters.',
    },
    sources: [CM_STAFF, THEOLOGY_FAC, PHILOSOPHY_FAC, HANDBOOK],
    verify: [
      'Emails from the mailto: links on the three staff pages, re-read 2026-11-29. The chaplain’s address is on rcdoc.org as published; what that domain is, is not stated (INFERENCE: the diocese).',
      'Chaplain’s name: "Chukwunonso Nnebe-Agumadu" on the staff page, Leadership and directory; the dated May 30, 2025 letter spells it "Chukwononso". Both use "Fr. Chinonso".',
      'Coordinator: also "sarah.jerome@cchsemail.org" on Student Service Hours and "CCHS Campus Minister" in the Mission Trip FAQ. The card uses the staff page.',
      'Campus Ministry staff page defect: the first letter of "ssbest@…" is a separate link to an older address. The card uses the displayed address.',
      'Silvey: "William Silvey" on the Theology page, "Vann Silvey" in the directory (same email).',
      'Not listed: David Cornwell (on the Theology page; directory title "English") and Thomas Costa (on the Philosophy page; directory title "Math"). On review, decide whether to list them.',
      'Not listed: the President and Principal. The sentence giving them a shared faith-formation role is in the dated Sep 2025 Superintendent letter only (LEAD).',
      'Handbook "Points of Contact": "Spiritual/Religious……Chaplain".',
    ],
  },

  parents: {
    headline:
      'Parents can pray at Friday Adoration, chaperone the senior retreat, help Campus Ministry, and come to Masses for moms, dads and seniors’ families.',
    entries: [
      {
        chip: { word: 'weekly' },
        title: 'Friday Adoration',
        text: '“We need a minimum of two parents per 45 minute time slot to be present with our Lord to sit, pray, and reflect.” Adoration runs 8:00 a.m. to 2:30 p.m.',
      },
      {
        chip: { band: '12' },
        title: 'Senior retreat chaperones',
        text: 'Campus Ministry asks parents to chaperone the senior retreat at Camp Thunderbird.',
      },
      {
        chip: { word: 'all' },
        title: 'Campus Ministry volunteers',
        text: 'Parents can help “with service, retreats, and other opportunities to support the spiritual life of the students and faculty at CCHS.”',
      },
      {
        chip: { word: 'yearly' },
        title: 'Moms’ Mass',
        text: 'All women in the school community are invited to an all-school Mass and fellowship on the Feast of Our Lady of Mercy. In 2026–27 it was on September 24.',
      },
      {
        chip: { word: 'yearly' },
        title: 'Dads Mass',
        text: 'The PTO calendar lists a Dads Mass in March.',
      },
      {
        chip: { word: 'yearly' },
        title: 'Baccalaureate Mass',
        text: 'The PTO hosts the end-of-year senior breakfast and the Baccalaureate Mass in May.',
      },
      {
        chip: { word: 'yearly' },
        title: 'Homecoming Mass',
        text: 'The calendar invited the school community to a Homecoming Mass with alumni in the CCHS Chapel in October 2026.',
      },
    ],
    sources: [PARENT_INVOLVEMENT, PIG_VOLUNTEER, CALENDAR, PTO_CALENDAR, PTO_SENIORS],
    verify: [
      'Volunteers quote: "Campus Ministry: Work within the CCHS faith community to help with service, retreats, and other opportunities to support the spiritual life of the students and faculty at CCHS." (Parent Information Guide). The card quotes from "with service".',
      'Senior retreat chaperones: the page asks for chaperones "for the overnight portion" (ratio "will not exceed 7:1"). The overnight conflict is on Ask the School; the card does not say overnight.',
      'Moms’ Mass: calendar pop-up, "All women in the Charlotte Catholic community are invited to join us for our all-school Mass followed by fellowship on the Feast Day of Our Lady of Mercy." PTO Calendar: "24 Moms’ Mass" (September).',
      'Dads Mass: PTO Calendar "19 Dads Mass" (March). No current page calls it a St. Joseph Mass (the dated Strategic Framework 3 does).',
      'Baccalaureate: PTO Senior Parent Information, "We will also host the end of year senior breakfast and baccalaureate mass."; PTO Calendar "25 Baccalaureate Mass" (May).',
      'No parent prayer group, Bible study or parent retreat is on any menu page. A Campus Ministry parent council is planned only (Advisory Council report, March 30, 2026).',
      'The Equipped page on the Campus Ministry menu is not carried.',
      'The Catholic Daily is an email archive (LEAD); not carried.',
    ],
  },

  ask: {
    headline: 'Questions the school’s public pages leave open, to bring to a tour or an interview.',
    questions: [
      'Beyond the parish voucher for Catholic priority, does the MACS application ask about a family’s faith?',
      'Does a non-Catholic student take the same theology courses?',
      'What does a student who joins in 10th–12th grade take in theology?',
      'What happens at each grade retreat, and is there a fee?',
      'Is the senior retreat overnight? One school page says so; the handbook says seniors return in the evening.',
      'How many parish service hours are required: 5 a year, or 10 from sophomore year? The school’s pages give both.',
      'Are service hours due March 1 or April 1, and are they logged on a Google form or on Canvas? The school’s pages give both.',
      'How many hours of Confession are offered each week? One page says two; the schedule lists four.',
      'Where is daily Mass said, and does All-School Mass start at 9:15 or 9:22? The schedule and the calendar differ.',
      'Is there an All-School Mass every Wednesday? The schedule lists one each week, but some Wednesdays on the school calendar have none.',
      'Who leads the music at All-School Mass?',
      'How are Peer Ministers chosen, and what do they do?',
      'Do St. Augustine Scholars take their program’s theology courses in place of the required ones?',
      'What does the Catholic School Family Covenant Agreement ask of families?',
      'Is there a parent prayer group or Bible study?',
    ],
    asOf: 'November 29, 2026',
  },
}
