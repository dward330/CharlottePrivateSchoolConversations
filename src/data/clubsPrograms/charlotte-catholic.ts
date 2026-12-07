// Charlotte Catholic High School — the three Student Clubs cards.
//
// The clubs directory is unusually enumerable for this roster: 61 clubs across
// six named categories in its 2026–27 edition ("updated for the 26-27 school
// year"), every one with a staff advisor and nearly all with a meeting room. Read
// in Chrome 2026-12-06 and counted from the rendered title blocks, leaving out
// the page furniture and the six category headings (plan consistency7, CCHS-W1).
// It replaces the 2025–26 directory's 76, compiled 2026-08-18 from raw HTML.
//
// Worth knowing: the 2025-26 school PROFILE says CCHS "offers over 50 club
// opportunities each year" — a conservative round number in prose. The 2026-27
// edition does not reprint the figure, so the quote stays cited to 2025-26. The
// directory is the countable source and it enumerates 61, which is what the
// Compare row uses.
//
// ⚠️ Service is a GRADUATION REQUIREMENT here, not a voluntary programme:
// 70 approved hours over four years, at least 5 of them parish service each
// year, due March 1 on two school pages and April 1 in the 2026-27 Handbook
// (the card says both). That is why the school can claim 100%
// participation — it is structurally true rather than a survey result.
//
// See source-material/student-clubs/charlotte-catholic/ for the hard data.

import type { ClubsProgram } from '../clubsProgram.ts'

const CLUBS = 'https://www.charlottecatholic.org/departments/campus-ministry/clubs'
const NEW_FAMILY = 'https://www.charlottecatholic.org/about-us/new-family-resources'
const SERVICE_HOURS = 'https://www.charlottecatholic.org/departments/campus-ministry/student-service-hours'
const HANDBOOK_2627 =
  'https://resources.finalsite.net/images/v1792434010/charlottecatholicorg/dyhoar9lun1tsumzcefl/Handbook2026-27-rev1.pdf'
const PROFILE_2627 =
  'https://resources.finalsite.net/images/v1787830297/charlottecatholicorg/ihsker6gva69wmhq5agy/2026-2027CCHSSchoolProfile.pdf'
const PROFILE_2526 =
  'https://resources.finalsite.net/images/v1756128027/charlottecatholicorg/f5yfsecttu3cgmmtsh3f/CCHSSchoolProfile25-26FinalforOnline.pdf'
const GUIDE =
  'https://resources.finalsite.net/images/v1771958102/charlottecatholicorg/ggbqwr7ecdypclivyab5/2026-2027CurriculumGuideedited.pdf'

export const charlotteCatholic: ClubsProgram = {
  affinity: {
    headline: '61 clubs in six categories, every one with a named advisor and nearly all with a room.',
    subhead:
      'The directory is unusually transparent. Every entry names a staff advisor, nearly all say where the club meets, and 34 of the 61 already publish a written purpose.',
    umbrella: {
      name: 'Campus Ministry',
      detail:
        'The clubs directory sits under Campus Ministry, not student activities, and that shapes the mix. Education is the largest block, with 16 of the 61 clubs, then Sports with 13 and Service with 12. Several clubs have a faith focus. Campus Ministry’s team includes “student Peer Ministers who help coordinate opportunities for the school community to practice and explore their faith.”',
    },
    groups: [
      // Rebuilt from the 2026–27 directory (plan consistency7, CCHS-W1). Spanish Club,
      // Legacy Club, Morgan’s Message, Alopecia and Food and Friends are not on it.
      { name: 'Achievers Club', detail: 'Creates an intentional space for sharing among Black students. Advisor Dr. Sigwald, Room 225.' },
      { name: 'Asian American Pacific Islander Awareness Club', detail: 'For students who share or are interested in an Asian-American and Pacific Islander background. Advisor Mr. Pham, SLC.' },
      { name: 'Bilingual Buddies', detail: 'Listed in the Culture category, with no description yet. Advisor Mrs. Garmilla, Room 202.' },
      { name: 'German Club', detail: 'Promotes German language and culture. Advisor Mrs. Schmid-Rankin.' },
      { name: 'Traditional Spanish Music & Culture Club', detail: 'Listed in the Culture category, with no description yet. Advisor Mrs. Davaz, Room 205.' },
      { name: 'Voices for All Club (ASL)', detail: 'Promotes awareness and understanding of sign language. Advisor Mrs. Montione, Room 313.' },
      { name: 'Mental Health Awareness Club', detail: 'Raises awareness of mental health in the school community. Advisor Mrs. Clementi, SLC.' },
    ],
    strips: [
      {
        title: 'The six categories',
        hint: 'as the school groups them',
        text: 'Education 16 · Service 12 · Community 7 · Culture 5 · Sports 13 · General Interest 8. Education is the largest block and Sports the second, in the 2026–27 directory.',
      },
      {
        title: 'Culture is the smallest category',
        hint: '5 of 61',
        text: 'Achievers, Asian American Pacific Islander Awareness, Bilingual Buddies, German, and Traditional Spanish Music & Culture. For a school of 1,330 (2023–24, NCES) in a diverse metro area, five identity-and-culture groups is a short list next to the 16 education clubs. That balance is worth asking about on a visit.',
      },
      {
        title: 'Sports clubs are a real second tier',
        hint: '13 clubs',
        text: 'Figure skating · fishing · pickleball · ping pong · sailing · Gloves Up · Running for a Reason, plus clubs about sport: Fellowship of Christian Athletes, athletic recruiting, Sports Medicine, Sports Debate, Fueling Success in Sports and Women’s Varsity Athletics. A student who does not make a 6A varsity team still has somewhere to play.',
      },
      {
        title: 'Advisors are named, rooms are published',
        text: 'Every one of the 61 entries lists a staff advisor, and all but three list a meeting room. That is an unusual amount of published detail about how clubs run. The list also gives a family a practical way to ask who actually runs a group.',
      },
    ],
    leadership:
      'The school profile says CCHS "encourages all students to participate in school-sponsored clubs". The directory publishes advisors and rooms but no application process, no membership caps and no meeting schedule. So the school does not say how selective any club is, if at all.',
    flags: [
      {
        kind: 'count',
        text: 'The 2025-26 school profile says "over 50 club opportunities"; the 2026–27 clubs directory enumerates 61. Both are the school’s own figures. The directory is the countable one and is what this app reports.',
      },
      {
        kind: 'gap',
        text: 'No membership numbers are published for any club, so size and selectivity cannot be judged from the directory.',
      },
    ],
    sources: [
      { label: 'charlottecatholic.org — Clubs directory', url: CLUBS },
      { label: 'charlottecatholic.org — School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
      { label: 'charlottecatholic.org — School Profile 2025-2026 (PDF)', url: PROFILE_2526 },
    ],
  },

  service: {
    headline: 'Service is not encouraged here — it is required to graduate.',
    subhead:
      '70 approved hours over four years, at least 5 of them parish service every year. The school’s pages give the yearly deadline as March 1 or April 1.',
    programs: [
      {
        value: '70',
        valueLabel: 'hours to graduate',
        name: 'The four-year requirement',
        detail:
          'Freshmen submit 10 hours; sophomores, juniors and seniors submit 20 each year. The total is adjusted where a student is enrolled fewer than four years. Service hours are a stated condition of graduation from CCHS.',
        source: { label: 'New Family Resources', url: NEW_FAMILY },
      },
      {
        value: '≥5',
        valueLabel: 'parish hours a year',
        name: 'The parish-service floor',
        detail:
          'At least five of each year’s hours must be parish service. That shapes where students serve, not just how much.',
        source: { label: 'New Family Resources', url: NEW_FAMILY },
      },
      {
        value: '100%',
        valueLabel: 'participation',
        name: 'Whole-cohort by construction',
        detail:
          'The school profile reports 100% community-service participation. Because service is a graduation requirement rather than an opt-in program, that figure is structurally true — it is not a measure of enthusiasm.',
        source: { label: 'School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
      },
      {
        value: '12',
        valueLabel: 'service clubs',
        name: 'The service block',
        detail:
          'The third-largest of the six club categories in the 2026–27 directory, after Education (16) and Sports (13). Its clubs include Best Buddies · Habitat for Humanity · Alex’s Lemonade Stand · Change Lives Together · Environmental Club · Letters to Little Buddies · Live Like Bryant · Random Acts of Kindness · Holy Angels · Daughters of Mary · Sons of St. Joseph · the U.S. Service Academy Club. Habitat meets at the ReStore or a construction site, and Holy Angels meets at Holy Angels.',
        source: { label: 'Clubs directory', url: CLUBS },
      },
      // The school's current pages disagree, and the row says so (user,
      // 2026-11-29, plan cchsfaithlife). New Family Resources: March 1st, on
      // Canvas, "pictures may be included". Student Service Hours: March 1st,
      // on "the google submission form". 2026-27 Handbook: "April 1st", on
      // Canvas through Theology classes. All re-read 2026-11-29.
      {
        value: 'March 1',
        valueLabel: 'deadline on two school pages',
        name: 'How hours are logged',
        detail:
          'Two school pages set the yearly deadline at March 1. The 2026–27 student handbook says April 1. The pages also differ on where hours are logged: on Canvas (the handbook and New Family Resources) or on a Google form (the Student Service Hours page). Pictures may be included. Campus Ministry helps students find qualifying service.',
        source: { label: 'New Family Resources', url: NEW_FAMILY },
      },
    ],
    footnoteTitle: 'What this means for a family',
    footnote:
      'Every graduate completes 70 hours. So service hours do not set one CCHS applicant apart from another. What sets students apart for a college reader is the parish requirement and the leadership roles behind the hours. A family should also note the practical load: 20 hours a year from sophomore year, on top of a seven-class schedule. Ask Campus Ministry which deadline applies, since the school’s pages give both March 1 and April 1.',
    flags: [],
    sources: [
      { label: 'charlottecatholic.org — New Family Resources', url: NEW_FAMILY },
      { label: 'charlottecatholic.org — Student Service Hours', url: SERVICE_HOURS },
      { label: 'charlottecatholic.org — Student Handbook 2026-27 (PDF)', url: HANDBOOK_2627 },
      { label: 'charlottecatholic.org — Clubs directory', url: CLUBS },
    ],
  },

  honors: {
    headline: 'Ten honor societies, and published GPA thresholds for the academic ones.',
    subhead:
      'Four of the ten are world-language societies, which follows from a curriculum requiring two units of the same language and running four languages to AP.',
    societies: [
      { name: 'National Honor Society', division: 'Grades 9–12', recognizes: 'Scholarship, leadership, service and character — reported 3.9 GPA threshold', feedsFrom: 'the classroom' },
      { name: 'Mu Alpha Theta Math Honor Society', division: 'Grades 9–12', recognizes: 'Mathematics — reported 4.5 GPA threshold in mathematics, the highest bar of any society here', feedsFrom: 'Mathematics' },
      { name: 'Science National Honor Society', division: 'Grades 9–12', recognizes: 'Science — reported 4.25 science GPA with a 4.0 overall', feedsFrom: 'Science' },
      { name: 'Rho Kappa National Social Studies Honor Society', division: 'Grades 9–12', recognizes: 'Social studies — reported 3.75 GPA threshold', feedsFrom: 'Social Studies' },
      { name: 'International Thespian Honor Society', division: 'Grades 9–12', recognizes: 'Theatre — reported 3.0 GPA plus 60 accumulated thespian points', feedsFrom: 'The Arts' },
      { name: 'National Art Honor Society', division: 'Grades 9–12', recognizes: 'Visual art', feedsFrom: 'The Arts' },
      { name: 'Spanish Honor Society', division: 'Grades 9–12', recognizes: 'Spanish language study', feedsFrom: 'World Languages' },
      { name: 'French Honor Society', division: 'Grades 9–12', recognizes: 'French language study', feedsFrom: 'World Languages' },
      { name: 'German Honor Society', division: 'Grades 9–12', recognizes: 'German language study', feedsFrom: 'World Languages' },
      { name: 'Latin Honor Society', division: 'Grades 9–12', recognizes: 'Latin language study', feedsFrom: 'World Languages' },
    ],
    adjacent: [
      { label: 'National Merit', text: '2 Finalists and 11 Commended Students in 2025.' },
      { label: 'Service academies', text: 'Three US Naval Academy appointments in 2025, plus an Army ROTC scholarship at Cornell.' },
      { label: 'The decile chart', text: 'CCHS does not rank students, so there is no valedictorian or class-rank distinction — a 10-decile GPA chart stands in its place.' },
      { label: 'St. Augustine Scholars Program', text: 'A selective four-year classical pathway, begun in 2025-26 with a group of 9th graders. It is a program, not a society. But it is the school’s most selective academic designation.' },
      { label: 'Blumey finalists', text: 'Five finalists in each of 2024, 2025 and 2026, with no win in 2025 or 2026.' },
    ],
    flags: [
      {
        kind: 'gap',
        text: 'Induction criteria are published for five of the ten societies. The four world-language societies and the National Art Honor Society are named on the school profile without a stated GPA or points threshold, and no society publishes its membership count.',
      },
      {
        kind: 'not-a-club',
        text: 'CCHS runs a school newspaper, a literary magazine, a yearbook and a podcast. But they run as ENGLISH COURSES (Journalism 234 and Yearbook 235), not as clubs, which is why none appears in the 61-club directory. Both are year-long electives for grades 10–12. Each requires a B average in English and a teacher recommendation. Yearbook also requires an application and an interview.',
      },
    ],
    sources: [
      { label: 'charlottecatholic.org — School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
      { label: 'charlottecatholic.org — Clubs directory', url: CLUBS },
      { label: 'charlottecatholic.org — Curriculum Guide 2026-2027 (PDF)', url: GUIDE },
    ],
  },
}
