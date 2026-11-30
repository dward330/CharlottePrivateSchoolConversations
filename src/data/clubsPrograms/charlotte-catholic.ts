// Charlotte Catholic High School — the three Student Clubs cards.
//
// The clubs directory is unusually enumerable for this roster: 76 clubs across
// six named categories, most carrying a staff advisor, a meeting room and a
// written purpose. That count was established by parsing the page's RAW HTML,
// not by reading a summary — a page-summarizer pass over the same page returned
// 106 clubs, an overcount produced by renumbering within categories. The raw
// parse yields 78 title blocks, two of which ("Links & Resources", "Stay
// Connected") are sidebar furniture rather than clubs, giving 76.
//
// Worth knowing: the 2025-26 school PROFILE says CCHS "offers over 50 club
// opportunities each year" — a conservative round number in prose. The 2026-27
// edition does not reprint the figure, so the quote stays cited to 2025-26. The
// directory is the countable source and it enumerates 76, which is what the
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
    headline: '76 clubs in six categories, nearly all with a named advisor and a room.',
    subhead:
      'The directory is unusually transparent: most entries publish a written purpose, a staff advisor and where the club actually meets.',
    umbrella: {
      name: 'Campus Ministry',
      detail:
        'The clubs directory sits under Campus Ministry, not student activities, and that shapes the mix. Service is the largest block, with 23 of the 76 clubs, and several clubs in other categories have a faith focus. Campus Ministry’s team includes “student Peer Ministers who help coordinate opportunities for the school community to practice and explore their faith.”',
    },
    groups: [
      { name: 'Achievers Club', detail: 'Creates an intentional space for sharing among Black students. Advisor Dr. Sigwald, Room 225.' },
      { name: 'Asian American Pacific Islander Club', detail: 'For students who share or are interested in an Asian-American and Pacific Islander background. Advisor Mr. Pham, Library.' },
      { name: 'German Club', detail: 'Promotes German language and culture. Advisor Mrs. Schmid-Rankin, Room 527.' },
      { name: 'Spanish Club', detail: 'Shares the experiences of Spanish-speaking communities. Advisor Ms. Palomino, Room 204.' },
      { name: 'Voices for All Club', detail: 'Promotes awareness and understanding of sign language. Advisor Mrs. Bick, Room 318.' },
      { name: 'Legacy Club', detail: 'Brings together students whose parents graduated from CCHS. Advisors Mrs. Clementi and Mr. Morgan, Room 218.' },
      { name: 'Mental Health Club', detail: 'Raises awareness of mental health in the school community. Advisor Mrs. Clementi, Counseling.' },
      { name: 'Morgan’s Message Club', detail: 'Normalizes conversations about mental and physical challenges among student-athletes. Advisor Mr. Christmas, Gym.' },
      { name: 'Alopecia Club', detail: 'Supports students affected by alopecia. Advisor Mrs. Best, Campus Ministry.' },
      { name: 'Food and Friends', detail: 'Food-allergy awareness, with food-drive service. Advisor Ms. Davaz, Room 205.' },
    ],
    strips: [
      {
        title: 'The six categories',
        hint: 'as the school groups them',
        text: 'Education 16 · Service 23 · Community 9 · Culture 4 · Sports 15 · General Interest 9. Service is the single largest block, which follows from a school where service is a graduation requirement.',
      },
      {
        title: 'Culture is the smallest category',
        hint: '4 of 76',
        text: 'Achievers, Asian American Pacific Islander, German and Spanish clubs. For a school of 1,330 (2023–24, NCES) in a diverse metro area, four identity-and-culture groups is a short list next to the 23 service clubs. That balance is worth asking about on a visit.',
      },
      {
        title: 'Sports clubs are a real second tier',
        hint: '15 clubs',
        text: 'Climbing · figure skating · girls’ rugby · men’s rugby · golf · lacrosse · pickleball · ping pong · sailing · skateboarding · soccer · wakeboarding and more. Several meet off campus, at Inner Peaks, Davie Park, Renaissance Skate Park and the Carolina Sports Complex. A student who does not make a 6A varsity team still has somewhere to play.',
      },
      {
        title: 'Advisors are named, rooms are published',
        text: 'Almost every one of the 76 entries lists a staff advisor and a meeting room. That is an unusual amount of published detail about how clubs run. The list also gives a family a practical way to ask who actually runs a group.',
      },
    ],
    leadership:
      'The school profile says CCHS "encourages all students to participate in school-sponsored clubs". The directory publishes advisors and rooms but no application process, no membership caps and no meeting schedule. So the school does not say how selective any club is, if at all.',
    flags: [
      {
        kind: 'count',
        text: 'The 2025-26 school profile says "over 50 club opportunities"; the clubs directory enumerates 76. Both are the school’s own figures. The directory is the countable one and is what this app reports.',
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
        value: '23',
        valueLabel: 'service clubs',
        name: 'The service block',
        detail:
          'The largest of the six club categories. Its clubs include Best Buddies · Habitat for Humanity · Red Cross · Ronald McDonald House · Caritas · Mel’s Diner · Muffin Ministry · Beds for Kids · Helping Moms in Need · Golden Hearts · Live Like Bryant · Wayfinders Ambassadors · the U.S. Service Academy Club. Several meet off campus, at the Habitat ReStore and at St. Matthew’s Parish Center.',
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
        text: 'CCHS runs a school newspaper, a literary magazine, a yearbook and a podcast. But they run as ENGLISH COURSES (Journalism 234 and Yearbook 235), not as clubs, which is why none appears in the 76-club directory. Both are year-long electives for grades 10–12. Each requires a B average in English and a teacher recommendation. Yearbook also requires an application and an interview.',
      },
    ],
    sources: [
      { label: 'charlottecatholic.org — School Profile 2026-2027 (PDF)', url: PROFILE_2627 },
      { label: 'charlottecatholic.org — Clubs directory', url: CLUBS },
      { label: 'charlottecatholic.org — Curriculum Guide 2026-2027 (PDF)', url: GUIDE },
    ],
  },
}
