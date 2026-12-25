// Providence Day School — Learning Support & Student Services.
//
// Every fact is from the school's own live pages, fetched 2026-12-07 in the
// user's Chrome through the Claude in Chrome extension: providenceday.org
// answers scripted fetches with a Cloudflare challenge. Official live pages
// only. The full verbatim record, the staff tables with each page's own mailto
// address and the corrections this forced on the deep-research dossier are in
// source-material/learning-support/providence-day/
//   Providence Day - Learning Support - Official Site Research.md
//
// The Student Services page (/around-campus/student-services) is new in the
// late-2026 site rebuild. Its three tiles (Student Counselors, Learning
// Specialist, Additional Support Resources) are pop-up posts whose text loads
// only when a tile is clicked.
//
// Speech-language and occupational therapy and the PD Tutoring Program are
// coded IH_FEE: the school lists them as its own Student Services offerings,
// delivered on campus, and parents pay the therapist, clinician or tutor
// directly. No rate is published for any of them. This follows Davidson Day's
// contracted on-campus providers.
//
// The 2024 Lower School Learning Specialist job description (a filled vacancy
// the Employment page no longer links) and the school's other dated documents
// are deliberately unused: live pages only. The school's pages never use the
// terms 504 or IEP, so no glossary marker appears here.

import type { Source } from '../../components/SourceRow.tsx'
import type { LearningSupportProgram } from '../learningSupport.ts'

const SS: Source = {
  label: 'providenceday.org — Student Services',
  url: 'https://www.providenceday.org/around-campus/student-services',
}
const LS: Source = {
  label: 'providenceday.org — Lower School',
  url: 'https://www.providenceday.org/academics/lower-school',
}
const MS: Source = {
  label: 'providenceday.org — Middle School',
  url: 'https://www.providenceday.org/academics/middle-school',
}
const US: Source = {
  label: 'providenceday.org — Upper School',
  url: 'https://www.providenceday.org/academics/upper-school',
}
const HEALTH: Source = {
  label: 'providenceday.org — Health and Wellness',
  url: 'https://www.providenceday.org/around-campus/health-and-wellness',
}
const ADMIT: Source = {
  label: 'providenceday.org — Admissions Process',
  url: 'https://www.providenceday.org/admissions/admissions-process',
}
const TUITION: Source = {
  label: 'providenceday.org — Tuition and Financial Assistance',
  url: 'https://www.providenceday.org/admissions/tuition',
}
const COS: Source = {
  label: 'providenceday.org — 2026–2027 Upper School Course of Study (PDF)',
  url: 'https://resources.finalsite.net/images/v1788362356/provday/lefyqhx5ttu0r4ajnpha/2026-2027UpperSchoolCourseofStudy.pdf',
}

export const providenceDay: LearningSupportProgram = {
  // Chargers — the school's own navy and red (providenceday.org :root
  // --primary-color / --secondary-color).
  colors: { brand: '#002855', gold: '#a83338' },
  lead: {
    strong:
      'Providence Day’s Student Services Department has a Learning Specialist in every division and two school counselors in each. Learning Specialists work with students who have a diagnosed learning difference. They also work with students going through a psychoeducational evaluation (testing of how a child learns).',
    muted: 'Speech and occupational therapy for Lower School students, and one-on-one tutoring at every grade, are paid to the provider. No rates are published.',
  },
  stats: [
    { value: '4', label: 'Learning Specialists', note: 'one each in the Lower and Middle School, two in the Upper School' },
    { value: '6', label: 'school counselors', note: 'two in each division' },
    { value: '2', label: 'contracted speech and language therapists', note: 'on campus for Lower School students; parents pay the clinician' },
    { value: 'TK–12', label: 'grades Student Services serves', note: 'from Transitional Kindergarten through 12th grade' },
  ],

  eligibility: {
    headline:
      'Learning support is for students with a diagnosed learning difference or an evaluation under way. Families ask the Learning Specialists for accommodations.',
    eligible:
      'Services are for students who have been diagnosed with learning differences and for those going through psychoeducational evaluations. Teachers may also consult a Learning Specialist about a student who seems to be struggling.',
    plan:
      'The school does not say how it handles a 504 plan or IEP from another school. Families may ask the Learning Specialists for accommodations in the classroom and on standardized tests.',
    scope:
      'If a student needs more specialized services, the Learning Specialists will work with parents and school staff to find the right outside services when necessary.',
    sources: [SS],
  },

  services: {
    headline:
      'Every service the school describes, grouped and marked by who delivers it. Learning Specialist support has no published fee; tutoring and therapy are paid to the provider. Pick your child’s need to see what applies.',
    verdicts: {
      read: {
        head: 'Learning Specialists and paid one-on-one tutoring. The school does not name a reading intervention.',
        body: 'Lower School literacy is built on structured literacy principles. The PD Tutoring Program offers one-on-one tutoring in most subject areas and at all grade levels.',
      },
      attn: {
        head: 'Accommodations through the Learning Specialists; the school does not mention executive-function coaching.',
        body: 'Their main role, the school says, is to help students become successful learners and self-advocates. Families can request accommodations for classroom and standardized tests through them.',
      },
      math: {
        head: 'The school does not name a math intervention.',
        body: 'Kindergarten through fifth grade use Singapore Math. One-on-one tutoring is available at every grade, paid to the tutor.',
      },
      speech: {
        head: 'Speech-language therapy on campus for Lower School students, paid to the clinician.',
        body: 'Providence Day currently contracts with two speech and language therapists. The school does not say whether Middle or Upper School students can be seen.',
      },
      motor: {
        head: 'Occupational therapy on campus for Lower School students; no physical therapy is listed.',
        body: 'OT covers handwriting, sensory regulation and motor skills. It takes place on campus, and parents pay the therapist directly.',
      },
      social: {
        head: 'Two school counselors in each division.',
        body: 'The counseling program has three parts. It gives direct counseling, indirect support, and programs in social-emotional learning (handling feelings and friendships) for all students. Counselors also work with families, therapists and others who treat a child.',
      },
      gifted: {
        head: 'The school does not describe a gifted program.',
        body: 'The school does not mention gifted identification or services.',
      },
    },
    groups: [
      {
        name: 'Learning & academic support',
        rows: [
          {
            service: 'Specialized teachers',
            code: 'IH',
            detail: 'Four Learning Specialists: one each in the Lower and Middle School and two in the Upper School. The school says they help students become successful learners and self-advocates.',
            needs: ['read', 'attn', 'math'],
          },
          {
            service: 'Reading intervention',
            code: 'NS',
            detail: 'The school does not name a reading intervention. Lower School literacy is built on structured literacy principles.',
            needs: ['read'],
          },
          {
            service: 'Math intervention',
            code: 'NS',
            detail: 'The school does not name a math intervention. Kindergarten through fifth grade use Singapore Math.',
            needs: ['math'],
          },
          {
            service: '1:1 / small-group instruction',
            code: 'IH_FEE',
            detail: 'The PD Tutoring Program offers one-on-one tutoring in most subject areas and at all grade levels, before and after school. Parents pay the tutor weekly or monthly; no rate is published.',
            needs: ['read', 'attn', 'math'],
          },
          { service: 'Executive-function coaching', code: 'NS', detail: 'Not listed by the school.', needs: ['attn'] },
          { service: 'Learning-support class', code: 'NS', detail: 'Not listed by the school.', needs: ['read', 'attn', 'math'] },
          {
            service: 'Accommodations & learning plan',
            code: 'IH',
            detail: 'Families may ask the Learning Specialists for accommodations in the classroom and on standardized tests.',
            needs: ['read', 'attn', 'math'],
          },
          { service: 'Specially designed instruction', code: 'NS', detail: 'Not listed by the school.', needs: ['read', 'math'] },
          { service: 'Self-contained / separate program', code: 'NS', detail: 'Not listed by the school.', needs: ['social'] },
          { service: 'Gifted / advanced', code: 'NS', detail: 'Not listed by the school.', needs: ['gifted'] },
          {
            service: 'Eligibility documentation',
            code: 'NS',
            detail: 'Services are for students with a diagnosis or an evaluation under way, but the school does not say what to submit or when.',
            needs: ['read', 'attn', 'math'],
          },
        ],
      },
      {
        name: 'Therapy & related services',
        rows: [
          {
            service: 'Speech-language therapy',
            code: 'IH_FEE',
            detail: 'Providence Day currently contracts with two speech and language therapists. Sessions are on campus for Lower School students, and parents pay the clinician directly.',
            needs: ['speech'],
          },
          {
            service: 'Occupational therapy',
            code: 'IH_FEE',
            detail: 'For Lower School students, on campus. Parents pay the therapist directly.',
            needs: ['motor'],
          },
          { service: 'Physical therapy', code: 'NS', detail: 'Not listed by the school.', needs: ['motor'] },
        ],
      },
      {
        name: 'Assessment',
        rows: [
          {
            service: 'Early identification',
            code: 'IH',
            detail: 'Teachers may also consult the Learning Specialist when a learning difference may be holding a student back. Counselors work with teachers and parents to spot needs early and step in. The school does not describe a screening program.',
            needs: ['read', 'attn', 'math'],
          },
          {
            service: 'Testing accommodations',
            code: 'IH',
            detail: 'Requested through the Learning Specialists, for classroom tests and standardized tests. The school does not say who files College Board and ACT requests.',
            needs: ['read', 'attn'],
          },
          {
            service: 'Entrance testing',
            code: 'ADM',
            detail: 'TK and K: the WPPSI-IV and a School Readiness Screening. Rising 1st grade: the WPPSI-IV. Grades 2–4: the WISC-V. Grade 5 and grades 6–12: the ISEE. International applicants whose primary language is not English also send TOEFL scores.',
            needs: [],
          },
          {
            service: 'Psychoeducational evaluation',
            code: 'NS',
            detail: 'The school serves students going through psychoeducational evaluations, but it does not say who carries them out.',
            needs: ['read', 'attn', 'math'],
          },
        ],
      },
      {
        name: 'Wellness & health',
        rows: [
          {
            service: 'Counseling & emotional support',
            code: 'IH',
            detail: 'Two school counselors in each division offer direct counseling, and Middle and Upper School students meet in small Advisory groups.',
            needs: ['social'],
          },
          { service: 'Emotional & behavioral intervention', code: 'NS', detail: 'Not listed by the school.', needs: ['social'] },
          {
            service: 'Crisis resources',
            code: 'NS',
            detail: 'The school does not list crisis lines. School counselors are trained in crisis prevention and intervention.',
            needs: ['social'],
          },
          { service: 'School psychologist', code: 'NS', detail: 'None named.', needs: ['social'] },
          {
            service: 'School nurse',
            code: 'IH',
            detail: 'Health Room nurses are available 7:45 a.m. to 3:45 p.m., Monday through Friday, and Extended Day has its own nurse.',
            needs: [],
          },
        ],
      },
      {
        name: 'Language',
        rows: [
          { service: 'ESL / English-language support', code: 'NS', detail: 'The school does not describe this.', needs: [] },
        ],
      },
    ],
    sources: [SS, LS, MS, US, HEALTH, ADMIT, TUITION],
  },

  therapy: {
    headline:
      'Speech-language and occupational therapy happen on campus for Lower School students, paid to the provider. Physical therapy is not listed.',
    items: [
      { name: 'Speech-language', code: 'IH_FEE', detail: 'Two contracted therapists, on campus, for Lower School students. No rate is published.' },
      { name: 'Occupational', code: 'IH_FEE', detail: 'On campus, for Lower School students. No rate is published.' },
      { name: 'Physical', code: 'NS' },
    ],
    people: [
      { name: 'Joyce Harris', role: 'Tutoring and Related Services Coordinator', email: 'joyce.harris@providenceday.org' },
    ],
    note: 'The school does not name the therapists. When a student needs more specialized help, the Learning Specialists work with parents to find outside services.',
    sources: [SS],
  },

  testing: {
    headline:
      'Teachers and counselors flag a possible learning need, and the Learning Specialists arrange accommodations. The school does not say who does evaluations.',
    entries: [
      {
        code: 'IH',
        title: 'Teacher consultation',
        text: 'Teachers may also consult the Learning Specialist when a possible learning difference may be getting in the way of a student’s progress in class.',
      },
      {
        code: 'IH',
        title: 'Counselors’ early identification',
        text: 'School counselors work with teachers and parents to spot a child’s academic, social and emotional needs early and step in.',
      },
      {
        code: 'IH',
        title: 'Accommodations',
        text: 'Families may ask the Learning Specialists for accommodations in the classroom and on standardized tests.',
        muted: 'The school does not say who files College Board and ACT requests.',
      },
      {
        code: 'NS',
        title: 'Psychoeducational evaluation',
        text: 'Services cover students going through psychoeducational evaluations. The school does not say who carries them out or whether it keeps a list of evaluators.',
      },
      {
        code: 'NS',
        title: 'Documents for an existing plan',
        text: 'The school does not say what a family should send about an earlier diagnosis, 504 plan or IEP, or when.',
      },
    ],
    sources: [SS],
  },

  staff: {
    headline:
      'Fifteen named staff: the four Learning Specialists, six school counselors, the Student Services Liaison, the Tutoring and Related Services Coordinator and three nurses.',
    people: [
      { name: 'Lisa Bernard', role: 'Middle School Counselor and Student Services Department Chair', email: 'lisa.bernard@providenceday.org' },
      { name: 'Tom Pittard', role: 'Lower School Learning Specialist', email: 'tom.pittard@providenceday.org' },
      { name: 'Margot Brinley', role: 'Lower School Counselor', email: 'margot.brinley@providenceday.org' },
      { name: 'Jenny Gould', role: 'Lower School Counselor', email: 'jenny.gould@providenceday.org' },
      { name: 'Julie Hill', role: 'Middle School Learning Specialist', email: 'julie.hill@providenceday.org' },
      { name: 'Stephanie Davis', role: 'Middle School Counselor', email: 'stephanie.davis@providenceday.org' },
      { name: 'Sarah Ramsden', role: 'Upper School Learning Specialist', email: 'sarah.ramsden@providenceday.org' },
      { name: 'Emily Young', role: 'Upper School Learning Specialist', email: 'emily.young@providenceday.org' },
      { name: 'Michele Mobley', role: 'Upper School Counselor', email: 'michele.mobley@providenceday.org' },
      { name: 'Marissa Kohn', role: 'Upper School Counselor', email: 'marissa.kohn@providenceday.org' },
      { name: 'Ryan Harper', role: 'Student Services Liaison', email: 'ryan.harper@providenceday.org' },
      { name: 'Joyce Harris', role: 'Tutoring and Related Services Coordinator', email: 'joyce.harris@providenceday.org' },
      { name: 'Anne Worgan', role: 'Health Room nurse (RN)', email: 'anne.worgan@providenceday.org' },
      { name: 'Irene Lucia', role: 'Health Room nurse (RN)', email: 'irene.lucia@providenceday.org' },
      { name: 'Lisa O’Neal', role: 'Extended Day nurse', email: 'lisa.oneal@providenceday.org' },
    ],
    note: {
      strong: 'To begin, contact your child’s division Learning Specialist.',
      muted: 'Summer tutorials can be arranged through the Tutoring and Related Services Coordinator.',
    },
    sources: [SS, MS, LS, US, HEALTH, COS],
  },

  ask: {
    headline:
      'Twelve questions to take on the tour, covering what the school’s website does not say: prior plans, evaluations, costs, therapy beyond Lower School and support during the school day.',
    questions: [
      'How do you handle a 504 plan or IEP from a previous school, and who decides what support my child gets?',
      'What documents should we send about a diagnosis or evaluation, and should they come with the application or after enrollment?',
      'Who does psychoeducational evaluations? Do you keep a list of outside evaluators?',
      'What does the PD Tutoring Program cost, and what do speech and occupational therapy sessions cost?',
      'Can Middle and Upper School students see the speech or occupational therapist on campus?',
      'Is there a reading or math intervention beyond the classroom curriculum?',
      'Is executive-function coaching or a support period available during the school day?',
      'Who files College Board and ACT accommodation requests?',
      'Is there a school psychologist?',
      'Which crisis resources do you share with families?',
      'Is any English-language (ESL) support offered?',
      'Is there support for gifted learners?',
    ],
    asOf: 'December 7, 2026',
  },
}
