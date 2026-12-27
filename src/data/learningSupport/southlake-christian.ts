// SouthLake Christian Academy — Learning Support & Student Services.
//
// Every fact is from the school's own pages and the PDFs they link, read
// 2026-12-27. The full record, the 2026–27 fee schedule in full, the staff
// table with each published email and the conflicts between the school's own
// pages are in
// source-material/learning-support/southlake-christian/
//   SouthLake Christian Academy - Learning Support - Official Site Research.md
//
// The program is the Academic Development Center (ADC). Its page says center
// programs are "not covered by general tuition", so every center program is
// IH_FEE on the 2026–27 fee schedule's prices. Speech and occupational therapy
// are listed with the center and come from two contracted therapists: a
// contracted provider the family pays is IH_FEE (README rule). No page gives a
// therapy price, says who bills or says where sessions happen, so the cards
// say that and Ask the School asks. Accommodations, testing accommodations,
// the school counselor and the nurse are IH: no page attaches a fee to them.
// The center also lists mental health counseling, with no provider or price
// stated, so the counseling row says so and Ask the School asks.
//
// The school names both the IEP and the 504 plan, so the eligibility card
// carries the `[[iep|…]]` and `[[504|…]]` glossary markers (Hickory Grove is
// the model). Keep the markers intact in translation; only the visible text
// after the bar moves.
//
// Decisions recorded in the plan (lssouthlake):
//  - The director is "Iva Bas", the name on the center's own page. The staff
//    directory prints a longer first name for the same person and address.
//  - The counselor's email is the staff directory's. The School Counseling
//    page prints a different address; the directory wins, as for every school.
//  - Search and Teach: the center's page and the fee schedule give different
//    top grades. No card resolves it. The cards say "young learners" and Ask
//    the School carries the question. ("Early identification (JK–2)" is the
//    area's fixed row name, not a claim about this school's grades.)
//  - The fee schedule does not explain NILD 1 and NILD 2, or say whether a
//    price is for the full year. Both are questions.
//  - Tutoring: the tuition page says only that it costs extra. That is all the
//    card says.
//  - Excluded by the area's rules and absent here: the state scholarship
//    content on several pages and the public-district evaluation route.

import type { Source } from '../../components/SourceRow.tsx'
import type { LearningSupportProgram } from '../learningSupport.ts'

const SITE = 'https://www.southlakechristian.org'
const FILE = `${SITE}/fs/resource-manager/view`

const ADC: Source = {
  label: 'southlakechristian.org — Academic Development Center',
  url: `${SITE}/academics/academic-development-center`,
}
const FEES: Source = {
  label: 'southlakechristian.org — Academic Development Center 2026–27 Fee Schedule (PDF)',
  url: `${FILE}/ff90c3b5-833c-44dd-a353-eb183c5e77c3`,
}
const COUNSELING: Source = {
  label: 'southlakechristian.org — School Counseling',
  url: `${SITE}/campus-life/school-counseling`,
}
const CLINIC: Source = {
  label: 'southlakechristian.org — Eagle Clinic',
  url: `${SITE}/campus-life/eagle-clinic`,
}
const FAQ: Source = {
  label: 'southlakechristian.org — Frequently Asked Questions',
  url: `${SITE}/admissions/frequently-asked-questions`,
}
const APPLY: Source = {
  label: 'southlakechristian.org — Application Process',
  url: `${SITE}/admissions/apply`,
}
const HANDBOOK: Source = {
  label: 'southlakechristian.org — Parent-Student Handbook 2026–2027 (PDF)',
  url: `${FILE}/65868c0d-58cc-4c11-86c3-aa4a24da8950`,
}
const DIRECTORY: Source = {
  label: 'southlakechristian.org — Faculty & Staff directory',
  url: `${SITE}/about-us/faculty-staff`,
}
const TUITION: Source = {
  label: 'southlakechristian.org — Tuition and Fees',
  url: `${SITE}/admissions/tuition-fees`,
}
const LOWER: Source = {
  label: 'southlakechristian.org — Lower School',
  url: `${SITE}/academics/lower-school`,
}
const GUIDE: Source = {
  label: 'southlakechristian.org — 2026–27 New Family Guide',
  url: `${SITE}/admissions/new-family-guide`,
}
const QUICK_FACTS: Source = {
  label: 'southlakechristian.org — Upper School Quick Facts (PDF)',
  url: `${FILE}/8bf0f52a-c6b9-4a7d-854c-47503468bd19`,
}

export const southlakeChristian: LearningSupportProgram = {
  // Eagles — the school's own theme colors, the pair School at a Glance uses.
  colors: { brand: '#25205a', gold: '#c2972f' },
  lead: {
    strong:
      'SouthLake’s Academic Development Center (ADC) helps students who need extra help in school. It also serves students with a documented learning disability and students who need classroom accommodations. The center runs reading and math programs, a coached study hall, and speech and occupational therapy.',
    muted: 'Center programs are not covered by tuition. The eight on its 2026–27 fee schedule cost $2,700 to $5,800. No price is published for therapy.',
  },
  stats: [
    { value: '8', label: 'programs with a published price', note: 'on the center’s 2026–27 fee schedule' },
    { value: '$2,700 to $5,800', label: 'what a program costs in 2026–27', note: 'by program, and not covered by tuition' },
    { value: '4', label: 'Academic Development Center staff', note: 'a director and three teachers' },
    { value: '1', label: 'licensed school counselor', note: 'school counseling covers junior kindergarten through grade 12' },
  ],

  eligibility: {
    headline:
      'The Academic Development Center serves students with documented learning disabilities and students who need accommodations. With documentation, a student who had an IEP or a 504 plan at a public school can get the school’s own written plan.',
    eligible:
      'The center is for students who need extra help, have a documented learning disability or need classroom accommodations. A place in a center program depends on things like evaluation results and teacher recommendations, and the program director decides who is accepted. The school does not say what documentation it accepts or how recent it must be.',
    plan:
      '“With appropriate documentation, SouthLake Christian can provide an Educational Plan of Action (EPA) for students who qualify for academic accommodations or who have received an [[iep|IEP]] or [[504|504 plan]] in a public school setting.” The school receives no federal funding. It says it gives accommodations out of a commitment to help all students succeed, not because the law requires them.',
    scope:
      'The school’s pages do not name a need the center cannot serve. The center’s team also offers referrals to outside support services and consults with those services.',
    note: 'The center’s specialists attend parent–teacher conferences, check in informally, and meet regularly with counselors and division heads.',
    sources: [ADC, HANDBOOK, FAQ],
  },

  services: {
    headline:
      'Every service the school describes, grouped by type and marked by who delivers it, with the 2026–27 price where the school publishes one. Center programs cost extra. Accommodations, the school counselor and the nurse carry no listed fee. Pick your child’s need to see what applies.',
    verdicts: {
      read: {
        head: 'Five programs that build reading skills, each for an extra fee.',
        body: 'The Wilson Reading System is an Orton-Gillingham program taught one-on-one. The others are Rx for Discovery Reading, Language Enrichment, NILD Educational Therapy and, for young learners, Search and Teach. Prices run from $2,750 to $5,800.',
      },
      attn: {
        head: 'Tutorial Study Hall for middle and upper school students, and a written accommodations plan.',
        body: 'Tutorial Study Hall teaches study skills, time management, test-taking strategies and organization. It is for students with documented conditions that affect their learning. It costs $3,000 one-on-one or $2,700 in a group.',
      },
      math: {
        head: 'Two math programs, each for an extra fee.',
        body: 'Rx 4 Discovery Math is for students whose basic math skills are below expected standards. Math Enrichment serves grades 1–6. Prices run from $2,750 to $3,375.',
      },
      speech: {
        head: 'A contracted speech-language pathologist. No price is published.',
        body: 'The center lists speech therapy among its services, and its programs are not covered by tuition. Ask what sessions cost, where they happen and who bills.',
      },
      motor: {
        head: 'A contracted occupational therapist. No physical therapy is listed.',
        body: 'The center lists occupational therapy among its services, and its programs are not covered by tuition. No price is published.',
      },
      social: {
        head: 'One licensed school counselor, with counseling from junior kindergarten through grade 12.',
        body: 'Lower School counseling is one-on-one, in small groups and in the classroom. There, the counselor also refers families to outside professionals when needed. The Academic Development Center lists mental health counseling too, but no provider or price. The school’s pages list no crisis line.',
      },
      gifted: {
        head: 'No gifted or advanced-learner program is described.',
        body: 'The center’s page describes support for students who need extra help. Ask what is available for advanced learners.',
      },
    },
    groups: [
      {
        name: 'Learning & academic support',
        rows: [
          {
            service: 'Specialized teachers',
            code: 'IH_FEE',
            detail: 'A director and three Academic Development Center teachers. Their staff profiles list training in NILD educational therapy, reading and special education. The school says its learning specialists come at an additional cost.',
            needs: ['read', 'attn', 'math'],
          },
          {
            service: 'Reading intervention',
            code: 'IH_FEE',
            detail: 'The Wilson Reading System, an Orton-Gillingham program, costs $3,375. Rx for Discovery Reading costs $3,375 one-on-one or $3,000 in a group. Language Enrichment, for grades 1–6, costs $2,750. NILD Educational Therapy, 90 minutes a week with a trained educational therapist, is listed at $5,800 (NILD 1) and $4,100 (NILD 2).',
            needs: ['read'],
          },
          {
            service: 'Math intervention',
            code: 'IH_FEE',
            detail: 'Rx 4 Discovery Math is for students whose basic math skills are below expected standards. It costs $3,375 one-on-one or $3,000 in a group. Math Enrichment, for grades 1–6, costs $2,750.',
            needs: ['math'],
          },
          {
            service: '1:1 / small-group instruction',
            code: 'IH_FEE',
            detail: 'On the fee schedule, most programs are one-on-one, and six of the eight meet twice a week for 45 minutes. Rx for Discovery Reading, Rx 4 Discovery Math and Tutorial Study Hall also have a group price. The two Rx groups take 2 to 4 students. The tuition page adds that tutoring costs extra.',
            needs: ['read', 'attn', 'math'],
          },
          {
            service: 'Executive-function coaching',
            code: 'IH_FEE',
            detail: 'Tutorial Study Hall gives middle and upper school students directed help with study skills, time management, test-taking strategies and organization. It is for students with documented conditions that affect their learning. It costs $3,000 one-on-one or $2,700 in a group.',
            needs: ['attn'],
          },
          {
            service: 'Learning-support class',
            code: 'IH_FEE',
            detail: 'Tutorial Study Hall meets twice a week for 45 minutes with a trained educational coach. The one-on-one option depends on whether a teacher is available.',
            needs: ['read', 'attn', 'math'],
          },
          {
            service: 'Accommodations & learning plan',
            code: 'IH',
            detail: 'With documentation, the school can write an Educational Plan of Action (EPA) for a student who qualifies for academic accommodations. Accommodations apply in the classroom and during testing. No fee is listed for the plan.',
            needs: ['read', 'attn', 'math', 'speech', 'motor'],
          },
          {
            service: 'Specially designed instruction',
            code: 'NS',
            detail: 'Not described by the school.',
            needs: ['read', 'attn', 'math'],
          },
          {
            service: 'Self-contained / separate program',
            code: 'NS',
            detail: 'No separate program described.',
            needs: [],
          },
          {
            service: 'Gifted / advanced',
            code: 'NS',
            detail: 'No gifted or advanced-learner program is described.',
            needs: ['gifted'],
          },
          {
            service: 'Eligibility documentation',
            code: 'REQUIRED',
            detail: 'The school asks for documentation before it writes an Educational Plan of Action. A place in a center program depends on things like evaluation results and teacher recommendations. The school does not say what documentation it accepts.',
            needs: ['read', 'attn', 'math', 'speech', 'motor', 'social'],
          },
        ],
      },
      {
        name: 'Therapy & related services',
        rows: [
          {
            service: 'Speech-language therapy',
            code: 'IH_FEE',
            detail: 'A contracted speech-language pathologist, who also owns a private practice. The center lists speech therapy among its services, and its programs are not covered by tuition. No price is published.',
            needs: ['speech'],
          },
          {
            service: 'Occupational therapy',
            code: 'IH_FEE',
            detail: 'A contracted occupational therapist, who also owns a private practice. The center lists occupational therapy among its services, and its programs are not covered by tuition. No price is published.',
            needs: ['motor'],
          },
          { service: 'Physical therapy', code: 'NS', detail: 'Not listed by the school.', needs: ['motor'] },
        ],
      },
      {
        name: 'Assessment',
        rows: [
          {
            service: 'Early identification (JK–2)',
            code: 'IH_FEE',
            detail: 'SEARCH is a 20-minute one-on-one check of the readiness skills a young learner needs for reading. The fee schedule lists Search and Teach at $3,725. Students also take reading, language and math benchmarks from kindergarten to 8th grade.',
            needs: ['read', 'attn', 'math', 'speech'],
          },
          {
            service: 'Testing accommodations',
            code: 'IH',
            detail: 'The center works with teachers to give reasonable accommodations in the classroom and during testing. The school does not say who files College Board and ACT requests.',
            needs: ['read', 'attn', 'math'],
          },
          {
            service: 'Entrance testing',
            code: 'ADM',
            detail: 'The school says entrance testing may be required for any grade. It names no test.',
            needs: [],
          },
          {
            service: 'Psychoeducational evaluation',
            code: 'NS',
            detail: 'Center programs use evaluation results, and NILD follows a set of tests. The school does not say who does the testing.',
            needs: ['read', 'attn', 'math', 'speech', 'motor'],
          },
        ],
      },
      {
        name: 'Wellness & health',
        rows: [
          {
            service: 'Counseling & emotional support',
            code: 'IH',
            detail: 'School counseling covers junior kindergarten through grade 12. The school lists one licensed school counselor. In the Lower School, the counselor works one-on-one, with small groups and in classrooms. Topics include character, social skills, bullying prevention and safety. The Academic Development Center also lists mental health counseling. The school does not say who gives it or whether it costs extra.',
            needs: ['social'],
          },
          {
            service: 'Emotional & behavioral intervention',
            code: 'NS',
            detail: 'No program is described beyond counseling and referral.',
            needs: ['social'],
          },
          {
            service: 'Crisis resources',
            code: 'NS',
            detail: 'The counseling page lists books for parents by division. It lists no crisis line.',
            needs: ['social'],
          },
          { service: 'School psychologist', code: 'NS', detail: 'None named.', needs: ['social'] },
          {
            service: 'School nurse',
            code: 'IH',
            detail: 'The Eagle Clinic has one nurse. It handles everything from minor injuries to more serious health concerns.',
            needs: [],
          },
        ],
      },
      {
        name: 'Language',
        rows: [
          {
            service: 'ESL / English-language support',
            code: 'NS',
            detail: 'No English-language support is described.',
            needs: [],
          },
        ],
      },
    ],
    sources: [ADC, FEES, QUICK_FACTS, HANDBOOK, TUITION, LOWER, APPLY, COUNSELING, CLINIC, DIRECTORY],
  },

  therapy: {
    headline:
      'Speech and occupational therapy come from two contracted therapists. The school publishes no price, and does not say where sessions happen or who bills. Physical therapy is not listed.',
    items: [
      { name: 'Speech-language', code: 'IH_FEE', detail: 'A contracted speech-language pathologist. No price is published.' },
      { name: 'Occupational', code: 'IH_FEE', detail: 'A contracted occupational therapist. No price is published.' },
      { name: 'Physical', code: 'NS' },
    ],
    people: [
      { name: 'Natasha Kearney, M.A., CCC-SLP', role: 'Contracted Speech-Language Pathologist' },
      { name: 'Cindy Utzinger, OTR/L', role: 'Contracted Occupational Therapist' },
    ],
    note: 'Both therapists own their own practices. The school lists both therapies with the Academic Development Center, whose programs are not covered by tuition. It publishes no email address for either therapist.',
    sources: [ADC],
  },

  testing: {
    headline:
      'Students in kindergarten through 8th grade take MAP Growth benchmarks three times a year. The center looks at things like evaluation results and teacher recommendations when it fills its programs. The school does not say who does a learning evaluation.',
    entries: [
      {
        code: 'IH',
        title: 'MAP Growth benchmarks (K–8)',
        text: 'Students from kindergarten to 8th grade take NWEA MAP Growth benchmarks in Reading, Language Usage and Math. They are given at the beginning, middle and end of the year.',
      },
      {
        code: 'IH_FEE',
        title: 'SEARCH readiness check',
        text: 'SEARCH is a 20-minute one-on-one assessment for young learners. It finds a child’s strengths and weaknesses in the readiness skills needed for reading success.',
        muted: 'TEACH, the program that follows, has 55 learning activities. The fee schedule lists Search and Teach at $3,725, with three 30-minute sessions a week.',
      },
      {
        code: 'NS',
        title: 'Testing before NILD',
        text: 'NILD Educational Therapy is offered only to students who qualify after a set of tests. The school does not say who gives the tests or what they cost.',
      },
      {
        code: 'NS',
        title: 'Psychoeducational evaluation',
        text: 'The school’s pages do not say who does a psychoeducational evaluation (testing of how a child learns) or what one costs. They name no outside evaluators.',
      },
      {
        code: 'IH',
        title: 'How a program place is decided',
        text: 'Enrollment in a center program depends on things like evaluation results and teacher recommendations. The program director decides who is accepted.',
      },
    ],
    sources: [HANDBOOK, LOWER, ADC, FEES],
  },

  staff: {
    headline:
      'Six named staff: the Academic Development Center’s director and three teachers, the school counselor and the school nurse.',
    people: [
      { name: 'Iva Bas', role: 'Director of Academic Development', email: 'ibas@southlakechristian.org' },
      { name: 'April Belcher', role: 'ADC Teacher', email: 'abelcher@southlakechristian.org' },
      { name: 'Lynn Moore', role: 'ADC Teacher', email: 'lmoore@southlakechristian.org' },
      { name: 'Esther Patton', role: 'ADC Teacher', email: 'epatton@southlakechristian.org' },
      { name: 'Caroline Conklin-Ortiz', role: 'School Counselor', email: 'cconklinortiz@southlakechristian.org' },
      { name: 'Elizabeth Metzger', role: 'Nurse', email: 'emetzger@southlakechristian.org' },
    ],
    note: {
      strong: 'The center asks families to contact its specialists directly.',
      muted: 'The school also lists office phone numbers: the Academic Development Center at (704) 949-2247, the School Counselor at (704) 949-2223 and the School Nurse at (704) 949-2222. The clinic has a shared inbox, nurse@southlakechristian.org.',
    },
    sources: [ADC, DIRECTORY, COUNSELING, CLINIC, GUIDE],
  },

  ask: {
    headline:
      'Seventeen questions to take on the tour, on documentation, accommodations, prices, therapy, counseling, testing and what the school can serve.',
    questions: [
      'What documentation do you accept for an Educational Plan of Action, and how recent must it be?',
      'When should a family send an IEP or a 504 plan: with the application, or after enrolling?',
      'Which accommodations do you give in the classroom and during testing?',
      'Is there a fee for an Educational Plan of Action?',
      'What do speech and occupational therapy cost, where do sessions happen, and who bills the family?',
      'The Academic Development Center lists mental health counseling. Who gives it, and does it cost extra?',
      'The fee schedule lists NILD 1 at $5,800 and NILD 2 at $4,100. What is the difference between them?',
      'Are the prices on the 2026–27 fee schedule for the full school year?',
      'The center’s page gives Search and Teach for JK-1, and the fee schedule says JK-2nd Grade. Which grades can take it?',
      'The center’s page describes math and language enrichment groups, and the fee schedule lists both as one-on-one. Which is it?',
      'Who does the testing a child needs for a center program or for NILD, and what does it cost?',
      'Who files College Board and ACT accommodation requests?',
      'How does a parent ask the center for help? Is there a referral form?',
      'What does tutoring cost, and who gives it?',
      'What do you offer students who are ahead of their grade?',
      'Is there a learning need the school cannot serve?',
      'Do you offer English-language (ESL) support?',
    ],
    asOf: 'December 27, 2026',
  },
}
