// SouthLake Christian Academy — Student Clubs research area.
//
// Every fact comes from the school's own pages and documents, read 2026-12-27:
// the Upper School Co-curriculars page, the Clubs tabs on the Upper School page,
// the 2025-26 School Profile and the 2026-2027 Parent-Student Handbook. See
// source-material/student-clubs/southlake-christian/.
//
// TWO of three cards render. `affinity` (Affinity & Identity Groups) is OMITTED
// ENTIRELY: the school names no identity or affinity groups, and a card with
// zero items is omitted rather than shipped as a shell.
//
// `service` carries the three groups that publish a service-hour rule (Student
// Mission Fellowship, National Beta Club, National Honor Society) and the two
// mission trips the profile lists. `honors` carries the two national societies
// and the school's own graduation honors. The full club roster lives in the
// Club Catalog card (src/data/clubCatalog.ts).

import type { ClubsProgram } from '../clubsProgram.ts'

const SITE = 'https://www.southlakechristian.org'
const COCURRICULARS = `${SITE}/campus-life/upper-school-co-curriculars`
const UPPER = `${SITE}/academics/upper-school`
const MIDDLE = `${SITE}/academics/middle-school`
const PROFILE = `${SITE}/fs/resource-manager/view/f046bf53-8a66-4bdf-a129-8c262e00a877`
const HANDBOOK = `${SITE}/fs/resource-manager/view/65868c0d-58cc-4c11-86c3-aa4a24da8950`

export const southlakeChristian: ClubsProgram = {
  /* ---------------------------------------------------------- 3b service -- */
  service: {
    headline:
      'Service here runs through three student groups, and each one sets its own service-hour rule.',
    subhead:
      'Student Mission Fellowship leads the school’s giving drives. Sophomores and seniors also go on mission trips.',
    programs: [
      {
        value: '5 hrs',
        valueLabel: 'per semester, each member',
        name: 'Student Mission Fellowship',
        detail:
          'SMF leads the school’s work with Caterpillar Ministries in Huntersville. That includes a toy drive for its Christmas store, birthday gift bags, a Giving Tree fundraiser, tutoring and a food drive. It also supports Operation Christmas Child. Upper School members meet on Friday mornings.',
        source: { label: 'southlakechristian.org — Upper School Co-curriculars', url: COCURRICULARS },
      },
      {
        value: '25 hrs',
        valueLabel: 'per year, each member',
        name: 'National Beta Club',
        detail:
          'The chapter serves the school and the community. Members keep a 3.30 GPA and complete 25 service hours each year. The club holds no regular meetings; its officers meet to plan service projects.',
        source: { label: 'southlakechristian.org — Upper School (Clubs)', url: UPPER },
      },
      {
        value: '6 hrs',
        valueLabel: 'per semester, each member',
        name: 'National Honor Society',
        detail:
          'Members complete at least six service hours each semester. Service is one of the four pillars a student writes about when applying.',
        source: { label: 'southlakechristian.org — Upper School (Clubs)', url: UPPER },
      },
    ],
    footnoteTitle: 'Mission trips and younger students',
    footnote:
      'The school’s 2025-26 profile lists a Sophomore Missions Trip to Appalachia and a Senior Missions Trip to Puerto Rico. Middle School students may volunteer for service projects the school sponsors.',
    flags: [
      {
        kind: 'gap',
        text: 'The school does not publish a total of hours served, or a service-hour rule that applies to every student.',
      },
    ],
    sources: [
      { label: 'southlakechristian.org — Upper School Co-curriculars (Student Mission Fellowship, Caterpillar Ministries)', url: COCURRICULARS },
      { label: 'southlakechristian.org — Upper School (Clubs: service hours for NHS, Beta Club and SMF)', url: UPPER },
      { label: 'southlakechristian.org — 2025-26 School Profile (mission trips)', url: PROFILE },
      { label: 'southlakechristian.org — Middle School (service projects)', url: MIDDLE },
    ],
  },

  /* ----------------------------------------------------------- 3c honors -- */
  honors: {
    headline:
      'Two national honor groups have chapters here, and the school publishes the entry rules for both.',
    subhead:
      'National Honor Society and National Beta Club each set a GPA floor and a service-hour rule.',
    societies: [
      {
        name: 'National Honor Society',
        division: 'Upper School',
        recognizes:
          'Scholarship, character, service and leadership. Juniors and seniors with a 3.94 weighted GPA and two straight semesters at the school may apply. They send an application, a resume, an essay and a letter of recommendation.',
        feedsFrom: 'the classroom',
      },
      {
        name: 'National Beta Club',
        division: 'Upper School',
        recognizes:
          'Achievement, character, leadership and service. A student may join after one year of Upper School with a 3.30 GPA.',
        feedsFrom: 'the classroom and service',
      },
    ],
    adjacent: [
      {
        label: 'Junior Marshals',
        text: 'Ten juniors are chosen each spring to guide graduation events. A junior needs five high school semesters at the school and a weighted GPA of at least 3.75. The application includes a short essay, a service and leadership resume and a letter of recommendation.',
      },
      {
        label: 'Valedictorian and Salutatorian',
        text: 'The school does not rank students for college admissions. It does name a valedictorian and a salutatorian at graduation, from seniors earning the Honors Diploma.',
      },
      {
        label: 'Graduation with Distinction',
        text: 'Honors Diploma graduates can earn Distinction (a GPA of 3.60 to 3.99), High Distinction (4.00 to 4.39) or Highest Distinction (4.40 and above).',
      },
      {
        label: 'AP Scholar awards',
        text: '37 students earned an AP Scholar designation in May 2025.',
      },
    ],
    flags: [
      {
        kind: 'gap',
        text: 'The school does not publish how many students belong to either society, or when new members are inducted.',
      },
    ],
    sources: [
      { label: 'southlakechristian.org — Upper School (Clubs: NHS and Beta Club rules, graduation distinctions)', url: UPPER },
      { label: 'southlakechristian.org — Upper School Co-curriculars (NHS and Beta Club)', url: COCURRICULARS },
      { label: 'southlakechristian.org — Parent-Student Handbook 2026-2027 (Junior Marshals, valedictorian and salutatorian)', url: HANDBOOK },
      { label: 'southlakechristian.org — 2025-26 School Profile (AP Scholars)', url: PROFILE },
    ],
  },
}
