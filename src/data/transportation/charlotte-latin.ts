// Charlotte Latin School — Transportation & Carpool.
//
// Every fact is from the school's own pages and the documents they link to, read and
// re-verified 2026-12-25 in Claude in Chrome. The full record, every quote with its URL,
// the facts the school states two ways and the facts it does not state are in
// source-material/transportation/charlotte-latin/
//   Charlotte Latin - Transportation & Carpool - Official Site Research.md
//
// `departures`, the departure board: the school says when each bus leaves its stop and when
// buses leave school, never when one arrives, and 19 of its 21 routes have one stop (user,
// 2026-12-25, plan `transportlatin`). A stop grid would need 13 morning columns, and the
// Day chart draws drop-off times, which Latin does not publish.
//
// The user settled two facts the pages state two ways (2026-12-25): registration closed on
// June 5, and the Lower School activity bus leaves at 4:30 pm. Ask the School quotes the
// other answer for each. Freedom Park's morning stop prints no address, for the same reason.
//
// Kept out on purpose: every driver's name and phone number; the conduct rules, the bus
// cameras, the permission-to-walk form, the Remind codes, lost and found and the summer camp
// bus, which no card here shows; and the leads, a 2022–23 parent-portal page, an undated
// carpool document and old handbooks.
//
// The bus fares are also printed by Financial Aid & Tuition (src/data/financialAidReports.ts),
// and the dismissal and activity bus times by After School. They must match (registered in
// scripts/data_dependents.json).
//
// `colors` are the pair Charlotte Latin's Learning Support section uses.

import type { Source } from '../../components/SourceRow.tsx'
import type { TransportStopDeparture, TransportationProgram } from '../transportation.ts'

const src = (label: string, path: string): Source => ({
  label: `charlottelatin.org — ${label}`,
  url: `https://www.charlottelatin.org${path}`,
})

const BUS = src('Transportation', '/student-life/transportation')
const TUITION = src('Tuition & Financial Assistance', '/admissions/tuition-financial-assistance')
const HAWKS = src('Hawks’ Club', '/after-school/hawks-club')
const LIBRARY = src('Library', '/academics/library')
const GUIDE = src('Community Guide', '/community-guide')
const FAQ: Source = {
  label: 'Charlotte Latin — 2026–27 Bus Transportation FAQ',
  url: 'https://docs.google.com/document/d/1DLx7g_B7DqGH-lMyDokHUxp1h72Oq861/edit',
}
const SIGN_UP: Source = {
  label: 'Charlotte Latin — bus registration page',
  url: 'https://transportation.campbrainregistration.com/',
}
const ATHLETIC_MAP: Source = {
  label: 'Charlotte Latin — Athletic Campus Map (PDF)',
  url: 'https://resources.finalsite.net/images/v1756465390/charlottelatin/tectfmr87vuqpl4smwmo/CampusMapAthletics.pdf',
}
const CAMPUS_MAP: Source = {
  label: 'Charlotte Latin — General Campus Map (PDF)',
  url: 'https://resources.finalsite.net/images/v1756464570/charlottelatin/r3orcgt84vul5jf67kbf/CLSCampusMap.pdf',
}

/** A stop with one morning time for TK–5 and a later one for grades 6–12. */
const byGrade = (lower: string, upper: string): TransportStopDeparture[] => [
  { time: lower, grades: 'TK–5', riders: ['ls'] },
  { time: upper, grades: '6–12', riders: ['us'] },
]

export const charlotteLatin: TransportationProgram = {
  colors: { brand: '#12294f', gold: '#9BDDFF' },
  lead: {
    strong:
      'Getting to school at Charlotte Latin: 21 bus routes serve stops from Charlotte Country Club to Ballantyne and Waxhaw. Activity buses leave school at 4:30 pm, 5:30 pm and 6:00 pm.',
    muted:
      'Families sign up online every year, first come, first served. Registration for 2026–27 closed on June 5.',
  },
  stats: [
    {
      value: '21',
      label: 'bus routes',
      note: '20 run at the start or end of the school day; one is for activity buses only',
    },
    {
      value: '$1,900',
      label: 'round trip, each rider',
      note: '2026–27, the same at every stop; one way is $950',
    },
    {
      value: '5:30 pm',
      label: 'activity bus, grades 6–12',
      note: 'another leaves at 6:00 pm; the Lower School one leaves at 4:30 pm',
    },
    {
      value: 'June 5',
      label: 'deadline to register for 2026–27',
      note: 'registration opened May 18',
    },
  ],

  compare: {
    busService: { status: 'yes', routes: 21 },
    roundTripFare: { status: 'year', low: { amount: '$1,900' }, schoolYear: '2026–27' },
    lateBus: { status: 'time', time: '5:30 pm', from: 'campus' },
    deadline: { status: 'date', date: 'June 5', schoolYear: '2026–27' },
  },

  routes: {
    headline:
      'Charlotte Latin runs 21 bus routes. Find your stop to see when the bus leaves it in the morning and when buses leave school for it in the afternoon.',
    departures: {
      riders: [
        { id: 'ls', name: 'Lower School, TK–5' },
        { id: 'us', name: 'Middle and Upper School, 6–12' },
      ],
      leavesSchool: [
        { id: 'd130', time: '1:30 pm', grades: 'TK–K', kind: 'dismissal', riders: ['ls'] },
        { id: 'd305', time: '3:05 pm', grades: 'TK–5', kind: 'dismissal', riders: ['ls'] },
        { id: 'd320', time: '3:20 pm', grades: '6–12', kind: 'dismissal', riders: ['ls', 'us'], starred: true },
        { id: 'a430', time: '4:30 pm', grades: 'TK–5', kind: 'activity', riders: ['ls'] },
        { id: 'a530', time: '5:30 pm', grades: '6–12', kind: 'activity', riders: ['us'] },
        { id: 'a600', time: '6:00 pm', grades: '6–12', kind: 'activity', riders: ['us'] },
      ],
      groups: [
        {
          name: 'Stops with a morning bus',
          rows: [
            {
              route: '21',
              stop: 'Charlotte Country Club',
              address: '2465 Mecklenburg Ave.',
              mornings: [{ time: '6:45 am' }],
              afternoons: ['d320'],
            },
            {
              route: '10',
              stop: 'Ballantyne Country Club',
              address: '11120 Ballantyne Crossing Ave.',
              mornings: [{ time: '7:05 am' }],
              afternoons: ['d305', 'd320'],
            },
            {
              route: '3',
              stop: 'Freedom Park',
              detail: 'Morning stop. Ask the school which address.',
              mornings: [{ time: '7:05 am' }],
              afternoons: [],
            },
            {
              route: '2',
              stop: 'Westminster Presbyterian',
              address: '101 Colville Rd.',
              mornings: byGrade('7:05 am', '7:25 am'),
              afternoons: ['d130', 'd305', 'd320'],
            },
            {
              route: '6',
              stop: 'Myers Park Country Club',
              address: '2415 Roswell Ave.',
              mornings: [{ time: '7:10 am' }],
              afternoons: [],
            },
            {
              route: '4',
              stop: 'Myers Park Methodist – Pembroke',
              address: '2300 Pembroke Ave.',
              mornings: byGrade('7:10 am', '7:25 am'),
              afternoons: [],
            },
            {
              route: '1',
              stop: 'Christ Church',
              address: '1412 Providence Rd.',
              mornings: [{ time: '7:15 am' }],
              afternoons: [],
            },
            {
              route: '9',
              stop: 'Harris YMCA',
              address: '5900 Quail Hollow Rd.',
              mornings: [{ time: '7:15 am' }],
              afternoons: ['d320'],
            },
            {
              route: '7',
              stop: 'Providence United Methodist',
              address: '2810 Providence Rd.',
              mornings: byGrade('7:20 am', '7:25 am'),
              afternoons: ['d305', 'd320'],
            },
            {
              route: '5',
              stop: 'Trinity Presbyterian',
              address: '3115 Providence Rd.',
              mornings: byGrade('7:20 am', '7:25 am'),
              afternoons: ['d130', 'd305', 'd320', 'a430', 'a530', 'a600'],
            },
            {
              route: '8',
              stop: 'Carmel Presbyterian',
              address: '2048 Carmel Rd.',
              mornings: [{ time: '7:25 am' }],
              afternoons: ['d305', 'd320'],
            },
            {
              route: '17',
              stop: 'JCC',
              address: '5007 Providence Rd.',
              mornings: [{ time: '7:25 am' }],
              afternoons: ['d305', 'd320'],
            },
            {
              route: '10',
              stop: 'Kohl’s',
              address: '601 Sherman Pl, Waxhaw',
              mornings: [{ time: '7:25 am' }],
              afternoons: ['d305', 'd320'],
            },
          ],
        },
        {
          name: 'Afternoon-only stops',
          rows: [
            {
              route: '3',
              stop: 'Freedom Park',
              address: '1908 East Blvd',
              detail: 'Afternoon stop',
              mornings: [],
              afternoons: ['d130', 'd305', 'd320'],
            },
            {
              route: '13',
              stop: 'Cornwell Center',
              address: '2001 Roswell Ave.',
              mornings: [],
              afternoons: ['d305', 'd320', 'a430', 'a530', 'a600'],
            },
            {
              route: '16',
              stop: 'Museum Place',
              detail: 'Beside the Mint Museum, off Hempstead Pl.',
              mornings: [],
              afternoons: ['a430', 'a530'],
            },
          ],
        },
        {
          name: 'Walk-Up Only stops',
          shared: true,
          note: 'You may not drive to these stops to pick up a rider, and an adult must walk Lower School riders home.',
          rows: [
            { route: '11', stop: 'Sherwood', address: '2601 Sherwood Ave.', mornings: [], afternoons: ['d305', 'd320'] },
            { route: '12', stop: 'Hampton', address: '2515 Hampton Ave.', mornings: [], afternoons: ['d305', 'd320'] },
            { route: '14', stop: 'Scotland', address: '1417 Scotland Ave.', mornings: [], afternoons: ['d305', 'd320'] },
            { route: '15', stop: 'Hertford', address: '1626 Hertford Rd.', mornings: [], afternoons: ['d305', 'd320'] },
            {
              route: '18',
              stop: 'Silver Bell',
              detail: 'On Arbor Way at Silver Bell Dr.',
              mornings: [],
              afternoons: ['d305', 'd320'],
            },
            { route: '19', stop: 'Beresford', address: '4010 Beresford Rd.', mornings: [], afternoons: ['d305', 'd320'] },
            { route: '20', stop: 'Lemon Tree', address: '2515 Lemon Tree Ln.', mornings: [], afternoons: ['d305', 'd320'] },
          ],
        },
      ],
      starNote:
        '* The 3:20 pm buses also take Lower School riders who wait in Fly Zone for an older brother or sister. Fly Zone is free, and Lower School teachers supervise it.',
      arrivals: {
        status: 'notStated',
        question:
          'What time does each bus reach school in the morning, and what time does it reach each stop in the afternoon?',
      },
    },
    note: 'Routes and times can change. Each one needs at least 14 riders, and some may be combined or canceled. Morning riders must be in their seats five minutes before the bus leaves. The school says it cannot guarantee afternoon arrival times.',
    sources: [FAQ, BUS],
    verify: [
      '23 rows and 21 route numbers: Route 3 has a different stop each way, and Route 10 has two stops.',
      'The Transportation page says morning buses leave from 7:00 a.m., but the bus FAQ has Charlotte Country Club at 6:45.',
      'The Transportation page’s Cornwell line still says “2:55 p.m. and 3:33 p.m. only”, and the Hawks’ Club page mentions a 2:55 bus. The bus FAQ says 3:05 and 3:20.',
      'The bus FAQ is linked from the registration page, not from the Transportation page.',
      'Freedom Park’s morning address differs between the bus FAQ (1332 Maryland Ave) and the Transportation page (1600 East Blvd.), so none is printed.',
    ],
  },

  cost: {
    headline:
      'A year of round trips costs $1,900 in 2026–27, whichever stop you use. One way costs $950.',
    cells: [
      {
        icon: 'arrow',
        title: 'Round trip',
        value: '$1,900',
        text: 'For each rider in 2026–27. The price is the same at every stop.',
      },
      {
        icon: 'arrow',
        title: 'One way',
        value: '$950',
        text: 'For each rider in 2026–27.',
      },
      {
        icon: 'clock',
        title: 'Sports activity bus',
        value: '$550',
        text: 'Each sports season in 2026–27, for Middle and Upper School students without a round-trip seat. The school gives two answers for one-way afternoon riders, so ask.',
      },
      {
        icon: 'clock',
        title: 'Talons or enrichment bus',
        value: '$80',
        text: 'Each session in 2026–27, for students without a round-trip seat.',
      },
      {
        icon: 'clock',
        title: 'Play practice bus',
        value: '$80',
        text: 'Each Upper School or Lower School play in 2026–27, for students without a round-trip seat. A Middle School play is $160.',
      },
      {
        icon: 'people',
        title: 'Brothers and sisters',
        text: 'The bus pages give one price for each rider and do not mention a lower one for a second child.',
        status: 'notStated',
        question: 'Is there a lower bus fare for a second child?',
      },
      {
        icon: 'people',
        title: 'Financial aid',
        text: 'The school lists the bus with its optional costs. It does not say whether financial aid can help pay for it.',
        status: 'notStated',
        question: 'Can financial aid help pay for the bus?',
      },
    ],
    note: 'The full bus fee is due by credit card when you register. If your Upper School student will get a driver’s license before January 2027, register for the full year. You can then ask for a half-year refund.',
    sources: [BUS, FAQ, TUITION],
    verify: [
      'The Admissions Transportation page still shows the 2025–26 fees ($1,800, $900 and $450), so it is not cited.',
    ],
  },

  late: {
    headline:
      'Activity buses leave school at 4:30 pm for Lower School, and at 5:30 pm and 6:00 pm for grades 6–12.',
    entries: [
      {
        chip: { when: '4:30 pm' },
        title: 'Lower School activity bus',
        text: 'For TK through grade 5. It stops at Trinity Presbyterian, the Cornwell Center and Museum Place, beside the Mint Museum.',
      },
      {
        chip: { when: '5:30 pm' },
        title: 'Middle and Upper School',
        text: 'Three buses leave at this time, one for each of those three stops. Seats may be limited, so some riders may need the 6:00 pm bus.',
      },
      {
        chip: { when: '6:00 pm' },
        title: 'Middle and Upper School, last bus',
        text: 'One bus stops at Trinity Presbyterian first and then the Cornwell Center. It does not go to Museum Place.',
      },
      {
        chip: { word: 'WHO RIDES' },
        title: 'Any student in an after-school activity',
        text: 'Students can sign up even if they do not ride a regular route. Hawks’ Club counts.',
      },
      {
        chip: { word: 'SPORTS' },
        title: 'Sign up every season',
        text: 'Middle and Upper School athletes register again for each sports season. Sign-up for the fall buses began August 1.',
      },
      {
        chip: { word: 'PRIORITY' },
        title: 'Regular afternoon riders choose first',
        text: 'Students who have already paid for an afternoon route get first choice of activity bus route and time.',
      },
    ],
    sources: [FAQ, SIGN_UP, HAWKS],
    verify: [
      'The Transportation page says the Lower School activity bus leaves at 4:45 p.m. The bus FAQ and the Hawks’ Club page say 4:30. The user chose 4:30 on 2026-12-25.',
    ],
  },

  signup: {
    headline:
      'Registration for 2026–27 closed on June 5. Seats went first come, first served, and families sign up again every year.',
    entries: [
      {
        chip: { when: 'May 18' },
        title: 'Registration opened',
        text: 'Online, at 8:00 pm.',
      },
      {
        chip: { when: 'June 5' },
        title: 'Registration closed',
        text: 'At 5:00 pm, for the 2026–27 school year.',
      },
      {
        chip: { word: 'FULL YEAR' },
        title: 'Five days a week, all year',
        text: 'Sign-ups for 2026–27 were only for Monday to Friday, for the full year.',
      },
      {
        chip: { word: 'WAITLIST' },
        title: 'If your route is full',
        text: 'Register for your second choice, and join the waiting list for your first.',
      },
      {
        chip: { word: 'ALERTS' },
        title: 'Join the Remind app',
        text: 'Bus parents must sign up for Remind, the app the school uses to send bus alerts.',
      },
      {
        chip: { word: 'LATE BUS' },
        title: 'A late bus is excused',
        text: 'A student who gets to school late because the bus was late is excused.',
      },
      {
        chip: { word: 'CONTACT' },
        title: 'Who to ask about the bus',
        text: 'CLS Transportation, transportation@charlottelatin.org.',
      },
    ],
    sources: [FAQ, SIGN_UP],
    verify: [
      'The registration page says May 28 to June 20 and gives no year. The bus FAQ is titled 2026-27, and May 18, 2026 was a Monday, as it says. The user chose June 5 on 2026-12-25.',
      'The email link on the registration page is mistyped (“trasnportation@”).',
    ],
  },

  carpool: {
    headline:
      'Lower School starts at 7:55 am, and Middle and Upper School at 8:15 am. The day ends between 1:30 pm and 3:10 pm, depending on the grade.',
    cells: [
      {
        icon: 'clock',
        title: 'Library opens',
        value: '7:30 am',
        text: 'It is open to students in every division.',
      },
      {
        icon: 'clock',
        title: 'Lower School starts',
        value: '7:55 am',
        text: 'TK through grade 5.',
      },
      {
        icon: 'clock',
        title: 'Middle and Upper School start',
        value: '8:15 am',
        text: 'Grades 6–12.',
      },
      {
        icon: 'clock',
        title: 'TK and Kindergarten end',
        value: '1:30 pm',
        text: 'The first afternoon buses leave at the same time.',
      },
      {
        icon: 'clock',
        title: 'Grades 1–5 end',
        value: '2:55 pm',
        text: 'Their buses leave at 3:05 pm.',
      },
      {
        icon: 'clock',
        title: 'Middle and Upper School end',
        value: '3:10 pm',
        text: 'Their buses leave at 3:20 pm.',
      },
      {
        icon: 'people',
        title: 'Waiting for an older brother or sister',
        text: 'Lower School bus riders can wait in Fly Zone, free of charge, and ride home together on the 3:20 pm bus.',
      },
      {
        icon: 'people',
        title: 'Finding a carpool',
        text: 'The Family Directory on the Parent Portal shows which families live near you.',
      },
      {
        icon: 'parking',
        title: 'Student parking',
        text: 'The campus map marks lots P3–P4 for seniors, P5–P6 for juniors and P7 for sophomores. Seniors share theirs with staff and visitors.',
      },
      {
        icon: 'parking',
        title: 'Visitor parking',
        text: 'The campus map marks lot P4 for admissions and other visitors.',
      },
      {
        icon: 'car',
        title: 'Carpool line',
        text: 'The public pages mention a front carpool, but not where each division loads or how the line works.',
        status: 'notStated',
        question:
          'Where does each division load for carpool, how does the line work, and do we need a car tag?',
      },
      {
        icon: 'car',
        title: 'Student drivers',
        text: 'The public pages do not say whether ninth graders may drive, or whether students need a permit.',
        status: 'notStated',
        question:
          'May ninth graders drive to school? Do student drivers need a parking permit, and what does it cost?',
      },
    ],
    note: 'The school says dismissal times can change.',
    sources: [FAQ, HAWKS, LIBRARY, GUIDE, ATHLETIC_MAP, CAMPUS_MAP],
    verify: [
      'The Athletic Campus Map, which marks the student lots, is titled 2020-21 but is still linked from the Campus Map page. An older map page that is still live agrees on P4–P7.',
      'The current Family Handbook is not public.',
    ],
  },

  ask: {
    headline: 'Good questions to bring to a tour or an admissions call.',
    questions: [
      'When does bus registration open and close? The bus FAQ says May 18 to June 5, but the sign-up site says May 28 to June 20.',
      'Does the Lower School activity bus leave at 4:30 pm or 4:45 pm? The bus FAQ says 4:30, and the Transportation page says 4:45.',
      'Is there still a 2:55 pm bus? The Hawks’ Club page mentions one, but the bus FAQ says 3:05.',
      'Where is the Freedom Park morning stop? The bus FAQ says 1332 Maryland Ave, and the Transportation page says 1600 East Blvd.',
      'Do one-way afternoon riders pay for the activity bus? The bus FAQ says they do not, but the Transportation page lists a fee for anyone without a round-trip ride.',
      'Which grades can take each morning bus? The school limits some times by grade.',
      'Can a new family still sign up for the bus after registration closes?',
      'When does bus registration open for 2027–28?',
      'If our route does not reach 14 riders, what are our choices, and do we get our money back?',
      'Where do Middle School bus riders wait if they arrive before their building opens?',
    ],
    asOf: 'December 25, 2026',
  },
}
