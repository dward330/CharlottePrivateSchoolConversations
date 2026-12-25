// Charlotte Country Day School — Transportation & Carpool.
//
// Every fact is from the school's own pages and the documents they link to,
// read 2026-12-23 in Claude in Chrome and re-verified the same day. The full
// record, every quote with its URL, the facts the school states two ways and
// the facts it does not state are in
// source-material/transportation/charlotte-country-day/
//   Charlotte Country Day - Transportation & Carpool - Official Site Research.md
//
// Kept out on purpose: the bus billing dates (the school's pages give three
// versions, so Ask the School quotes them; user, 2026-12-23) and the time of the
// morning shuttle from Bissell (the bus page gives two). Also out: the swim-lesson
// transport fees (movement within the after-school day, not a way to school), the
// 2022 school post about its buses and drivers, the 2018–19 schedule PDF, phone
// numbers, and the no-idling, no-phone and visitor-parking rules.
//
// The bus fares are also printed by Financial Aid & Tuition
// (src/data/financialAidReports.ts), and the dismissal times and morning care by
// After School. They must match (registered in scripts/data_dependents.json).
//
// `colors` are the pair Country Day's Learning Support and School at a Glance
// sections use, and the pair the approved design shows.

import type { Source } from '../../components/SourceRow.tsx'
import type { TransportationProgram } from '../transportation.ts'

const BASE = 'https://www.charlottecountryday.org'
const src = (label: string, path: string): Source => ({
  label: `charlottecountryday.org — ${label}`,
  url: path.startsWith('http') ? path : `${BASE}${path}`,
})

const BUS = src('Bus Transportation Services', '/bucsnet/bus')
const QUICK = src('Parent Quick Reference Guide', '/bucsnet/quick-reference')
const BILL = src('Understanding Your Bill', '/bucsnet/student-bill')
const LOWER = src('Lower School Back-to-School Essentials (Carpool)', '/bucsnet/back-to-school/lower-school')
const MIDDLE = src(
  'Middle School Back-to-School Essentials (Pickup and Drop Off)',
  '/bucsnet/back-to-school/middle-school',
)
const UPPER = src(
  'Upper School Back-to-School Essentials (Parking Stickers)',
  '/bucsnet/back-to-school/upper-school',
)
const LOWER_HANDBOOK = src(
  '2026–27 Lower School Family Handbook (PDF)',
  'https://resources.finalsite.net/images/v1785331533/charlottecds/d5sorrl30mf9d9lvqlso/LowerSchoolFamilyHandbook-2026-27.pdf',
)
const MIDDLE_HANDBOOK = src(
  '2026–27 Middle School Family Handbook (PDF)',
  'https://resources.finalsite.net/images/v1787152342/charlottecds/b3je6eeheym7vwmifbno/2026-27MiddleSchoolStudentHandbook.pdf',
)
const UPPER_HANDBOOK = src(
  '2026–27 Upper School Family Handbook (PDF)',
  'https://resources.finalsite.net/images/v1784734066/charlottecds/nptt0pun00h0idphgr63/2026-27UpperSchoolStudentHandbook.pdf',
)
const BISSELL_MAP = src(
  'Bissell Campus Carpool Map (PDF)',
  'https://resources.finalsite.net/images/v1785246313/charlottecds/wu2phmhva6hqoorsmzaw/CarpoolmapforHandbook.pdf',
)
const END_OF_DAY = src(
  'End of Day Transportation form (Lower School)',
  '/bucsnet/lower-school/forms/end-of-day-transportation',
)
const FIFTH = src('Guide to Fifth Grade', '/bucsnet/middle-school/guide-to-5th-grade')
const FORM: Source = {
  label: 'Transportation Registration 2026-27 (the form the school’s bus page links to)',
  url: 'https://events.veracross.com/charlottecountryday/162-bus',
}

export const charlotteCountryDay: TransportationProgram = {
  colors: { brand: '#00664A', gold: '#FFC757' },
  lead: {
    strong:
      'Getting to school at Charlotte Country Day: buses run from Myers Park, Charlotte Country Club and Sugar Creek, and a shuttle links the Cannon and Bissell campuses. A late activity bus leaves at 5:15 pm.',
    muted:
      'Registration opens online in May, and the deadline for 2026–27 was June 5. Seats on neighborhood routes go first come, first served.',
  },
  stats: [
    {
      value: '12',
      label: 'bus routes on the schedule',
      note: '6 morning and 6 afternoon, each with a time at every stop',
    },
    {
      value: '$1,670',
      label: 'round trip from Myers Park/Cornwell',
      note: '2026–27 fee for a full year of morning and afternoon rides',
    },
    {
      value: '5:15 pm',
      label: 'late activity bus',
      note: 'leaves Bissell Campus, reaching Cornwell Center at 5:55 pm',
    },
    {
      value: 'June 5',
      label: 'registration deadline',
      note: 'for 2026–27; online registration opens in May',
    },
  ],

  // Unrendered: these wait for the area's Compare rows (see ../transportation.ts).
  compare: {
    busService: { status: 'yes', routes: 12 },
    roundTripFare: {
      status: 'year',
      low: { amount: '$1,670', zone: 'Myers Park/Cornwell' },
      high: { amount: '$1,785', zone: 'Charlotte Country Club' },
      schoolYear: '2026–27',
    },
    lateBus: { status: 'time', time: '5:15 pm', from: 'Bissell Campus' },
    deadline: { status: 'date', date: 'June 5', schoolYear: '2026–27' },
  },

  routes: {
    headline:
      'All 12 routes, six in the morning and six in the afternoon, with the time at every stop. Buses serve Myers Park, Charlotte Country Club and Sugar Creek, and stop at both campuses.',
    // Each place once, in the picker's order: neighborhood stops, then the campuses.
    stops: [
      { id: 'sugar-creek', name: 'Sugar Creek' },
      { id: 'charlotte-country-club', name: 'Charlotte Country Club' },
      { id: 'little-church', name: 'Little Church' },
      { id: 'covenant-presbyterian', name: 'Covenant Presbyterian' },
      { id: 'westminster', name: 'Westminster' },
      { id: 'cornwell-center', name: 'Cornwell Center', alsoWritten: ['Cornwell'] },
      { id: 'cannon-campus', name: 'Cannon Campus', campus: true },
      { id: 'bissell-campus', name: 'Bissell Campus', campus: true },
    ],
    groups: [
      {
        name: 'Morning routes',
        direction: 'am',
        columns: [
          'sugar-creek',
          'charlotte-country-club',
          'little-church',
          'covenant-presbyterian',
          'westminster',
          'cornwell-center',
          'cannon-campus',
          'bissell-campus',
        ],
        rows: [
          {
            name: 'Route #1',
            stops: [
              { id: 'westminster', stop: 'Westminster', time: '7:20 am' },
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '7:50 am' },
            ],
          },
          {
            name: 'Route #2',
            stops: [
              { id: 'covenant-presbyterian', stop: 'Covenant Presbyterian', time: '7:05 am' },
              { id: 'cornwell-center', stop: 'Cornwell Center', time: '7:20 am' },
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '7:35 am' },
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '7:50 am' },
            ],
          },
          {
            name: 'Route #3',
            stops: [
              { id: 'covenant-presbyterian', stop: 'Covenant Presbyterian', time: '7:10 am' },
              { id: 'cornwell-center', stop: 'Cornwell Center', time: '7:25 am' },
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '7:45 am' },
            ],
          },
          {
            name: 'Route #4',
            stops: [
              { id: 'westminster', stop: 'Westminster', time: '7:25 am' },
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '7:45 am' },
            ],
          },
          {
            name: 'Route #5',
            stops: [
              { id: 'sugar-creek', stop: 'Sugar Creek', time: '6:45 am' },
              { id: 'charlotte-country-club', stop: 'Charlotte Country Club', time: '7:00 am' },
              { id: 'little-church', stop: 'Little Church', time: '7:20 am' },
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '7:35 am' },
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '7:50 am' },
            ],
          },
          {
            name: 'Route #6',
            stops: [
              { id: 'cornwell-center', stop: 'Cornwell', time: '7:15 am' },
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '7:30 am' },
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '7:45 am' },
            ],
          },
        ],
      },
      {
        name: 'Afternoon routes',
        direction: 'pm',
        // No afternoon route serves Little Church, so it has no column.
        columns: [
          'bissell-campus',
          'cannon-campus',
          'cornwell-center',
          'westminster',
          'covenant-presbyterian',
          'charlotte-country-club',
          'sugar-creek',
        ],
        rows: [
          {
            name: 'Route #7',
            stops: [
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '3:00 pm' },
              { id: 'cornwell-center', stop: 'Cornwell Center', time: '3:15 pm' },
              { id: 'westminster', stop: 'Westminster', time: '3:25 pm' },
              { id: 'covenant-presbyterian', stop: 'Covenant Presbyterian', time: '3:40 pm' },
            ],
          },
          {
            name: 'Route #8',
            stops: [
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '3:20 pm' },
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '3:30 pm' },
              { id: 'cornwell-center', stop: 'Cornwell Center', time: '3:45 pm' },
              { id: 'covenant-presbyterian', stop: 'Covenant Presbyterian', time: '3:55 pm' },
            ],
          },
          {
            name: 'Route #9',
            stops: [
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '3:20 pm' },
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '3:30 pm' },
              { id: 'cornwell-center', stop: 'Cornwell Center', time: '3:45 pm' },
            ],
          },
          {
            name: 'Route #10',
            stops: [
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '3:20 pm' },
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '3:30 pm' },
              { id: 'westminster', stop: 'Westminster', time: '3:50 pm' },
              { id: 'charlotte-country-club', stop: 'Charlotte Country Club', time: '4:05 pm' },
              { id: 'sugar-creek', stop: 'Sugar Creek', time: '4:15 pm' },
            ],
          },
          {
            name: 'Route #11',
            stops: [
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '3:20 pm' },
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '3:30 pm' },
              { id: 'westminster', stop: 'Westminster', time: '3:50 pm' },
            ],
          },
          {
            name: 'Route #12',
            stops: [
              { id: 'bissell-campus', stop: 'Bissell Campus', time: '3:20 pm' },
              { id: 'cannon-campus', stop: 'Cannon Campus', time: '3:30 pm' },
              { id: 'cornwell-center', stop: 'Cornwell Center', time: '3:45 pm' },
            ],
          },
        ],
      },
    ],
    note: 'Morning times are departure times. The school asks riders to be ready at least five minutes early. Traffic can move any time by five to ten minutes either way.',
    sources: [BUS],
    verify: [
      'The page writes “Cornwell” on Route #6, and we read it as Cornwell Center. The route lines keep “Cornwell”; the stop grid shows it under Cornwell Center.',
      'The counts (12 routes, 6 morning and 6 afternoon) are ours, from the schedule on the bus page.',
    ],
  },

  cost: {
    headline:
      'A full year of round trips costs $1,670 from Myers Park/Cornwell and $1,785 from Charlotte Country Club in 2026–27. The campus shuttle is $715.',
    cells: [
      {
        icon: 'pin',
        title: 'Myers Park/Cornwell',
        value: '$1,670',
        text: 'Round trip for the 2026–27 year. One way: $955.',
      },
      {
        icon: 'pin',
        title: 'Charlotte Country Club',
        value: '$1,785',
        text: 'Round trip for the 2026–27 year. One way: $1005.',
      },
      {
        icon: 'arrow',
        title: 'Campus shuttle',
        value: '$715',
        text: 'Round trip between the Cannon and Bissell campuses for 2026–27. One way: $400.',
      },
      {
        icon: 'people',
        title: 'A second child',
        status: 'notStated',
        text: 'The school gives one price per rider and does not publish a sibling price.',
        question: 'Is there a lower bus fee for a second child?',
      },
    ],
    note: 'Nothing is due when you register. The school’s pages give different dates for the bus bill, so ask when it will come.',
    sources: [BUS, QUICK, BILL],
    verify: [
      'The bus page prints “$1005” with no comma, and the data keeps it that way. The page shows $1,005, because the money formatter groups every figure, as it does on Financial Aid & Tuition.',
      'Three billing versions, none printed on this card (user, 2026-12-23): the bus page says half in August and half in January; Understanding Your Bill says September 15 and December 15; the Quick Reference Guide says monthly. Ask the School quotes all three.',
    ],
  },

  late: {
    headline:
      'Shuttles run between the two campuses morning and afternoon. A late activity bus leaves Bissell Campus at 5:15 pm for students who stay after school.',
    entries: [
      {
        chip: { when: '7:20 am' },
        title: 'Morning shuttles',
        text: 'Shuttles leave Cannon Campus as they fill, starting at 7:20 am. The last one leaves at 7:40 am. One shuttle also leaves Bissell Campus in the morning.',
      },
      {
        chip: { when: '3:05 pm' },
        title: 'Afternoon shuttles',
        text: 'From Cannon Campus at 3:05 pm and 3:30 pm. From Bissell Campus at 3:20 pm, 3:50 pm and 5:15 pm.',
      },
      {
        chip: { when: '5:15 pm' },
        title: 'Late activity bus',
        text: 'Leaves Bissell Campus at 5:15 pm, stops at Cannon Campus at 5:30 pm and reaches Cornwell Center at 5:55 pm.',
      },
      {
        chip: { word: 'PASS' },
        title: 'Who can ride the late bus to Cornwell',
        text: 'Only students with an annual neighborhood pass. Seasonal passes are not sold for this bus.',
      },
      {
        chip: { word: 'EXTENDED DAY' },
        title: 'Middle School students in Extended Day',
        text: 'The after-school program is on Cannon Campus, so these students take the shuttle over from Bissell.',
      },
    ],
    sources: [BUS, FIFTH],
    verify: [
      'The bus page gives two times for the morning shuttle from Bissell: 7:35 am in the text and 7:20 am in the table beside it. No time is printed here; Ask the School quotes both.',
    ],
  },

  signup: {
    headline:
      'Registration opens online in May. The deadline for 2026–27 was June 5, and registration is now closed. Seats on neighborhood routes are limited and go first come, first served.',
    entries: [
      {
        chip: { when: 'May' },
        title: 'Registration opens',
        text: 'Online, for the next school year. The school asks families to register early, because routes fill quickly.',
      },
      {
        chip: { when: 'June 5' },
        title: 'Deadline for 2026–27',
        text: 'A bus contract received after June 5 waits until the first week of September. No changes are made between June 5 and then. Online registration is now closed.',
      },
      {
        chip: { when: 'August' },
        title: 'Passes arrive',
        text: 'With them come directions for each parking lot: where buses park, where to drop students off, and how to enter and leave.',
      },
      {
        chip: { word: 'SHUTTLE' },
        title: 'The campus shuttle has room for everyone',
        text: 'There is no limit on shuttle seats, but riders still need to register.',
      },
      {
        chip: { word: 'DELAYS' },
        title: 'If a bus runs late',
        text: 'Families are told by email or voice message, so the phone numbers on file need to be current.',
      },
      {
        chip: { word: 'CONTACT' },
        title: 'Who to ask about the bus',
        text: 'Lynette Harris in the Business Office, lynette.harris@charlottecountryday.org.',
      },
    ],
    sources: [BUS, FORM, BILL],
    verify: [
      'The 2026–27 form now reads “Registration Closed”, and adds that “All events have reached capacity”. That reads like the form tool’s stock wording, so the card prints only that registration is closed.',
      'The bus page’s email link is mistyped (no dot before “org”). The address here is the working form on Understanding Your Bill.',
    ],
  },

  carpool: {
    headline:
      'Lower School carpool runs on set times by grade, at two entrances. Students in grades 10–12 may drive with a $10 parking sticker, but ninth graders may not.',
    cells: [
      {
        icon: 'clock',
        title: 'Lower School morning drop-off',
        value: '7:45–8:00 am',
        text: 'On Cannon Campus. JK and kindergarten, with their older siblings, use the back entrance on Buccaneer Blvd, off Fairview Road. Grades 1–4 use the front entrance on Carmel Road.',
      },
      {
        icon: 'clock',
        title: 'Early drop-off',
        value: '7:15–7:45 am',
        text: 'Supervised Morning Wait is free for Lower School students who arrive early. Drop off at the curb in front of the Lower School Office.',
      },
      {
        icon: 'pin',
        title: 'Afternoon pickup at Fairview Road',
        text: 'JK at 1:15 pm, kindergarten at 2:00 pm, grade 1 at 2:50 pm and grade 3 at 3:05 pm.',
      },
      {
        icon: 'pin',
        title: 'Afternoon pickup at Carmel Road',
        text: 'Grade 2 at 2:50 pm and grade 4 at 3:05 pm, in front of the Lower School Office.',
      },
      {
        icon: 'people',
        title: 'Carpools with more than one grade',
        text: 'Younger children are walked to the oldest child’s pickup spot and picked up there.',
      },
      {
        icon: 'clock',
        title: 'If you are running late',
        text: 'A Lower School child not picked up within 10 minutes goes to Extended Day, which charges a fee.',
      },
      {
        icon: 'people',
        title: 'Waiting for a Middle School sibling',
        value: '3:30 pm',
        text: 'Late Wait Carpool is for grades 1–4 with a sibling riding the bus over from Bissell Campus. Pickup is in front of the Claudia Belk building.',
      },
      {
        icon: 'parking',
        title: 'Middle School drop-off and pickup',
        text: 'On Bissell Campus, use the areas behind the gym and the Dowd Science Building. The front lot is for buses and for families who also have a Lower School student, and for quick stops such as appointments.',
      },
      {
        icon: 'clock',
        title: 'Middle and Upper School carpool times',
        status: 'notStated',
        text: 'The school does not publish a carpool window for these grades. Middle School runs 8 am–3:10 pm, and Upper School runs 8 am–3:15 pm.',
        question:
          'How early can Middle and Upper School students be dropped off, how late can they be picked up, and where is the Upper School carpool line?',
      },
      {
        icon: 'car',
        title: 'Student drivers',
        value: '$10',
        text: 'For a parking sticker, cash only. Licensed students in grades 10–12 get a numbered, assigned spot. Breaking a parking or driving rule brings a $25 fine.',
      },
      {
        icon: 'bolt',
        title: 'Lightning hold',
        text: 'When the lightning alarm sounds, students do not get in or out of cars in carpool until the all-clear signal.',
      },
      {
        icon: 'car',
        title: 'Uber and Lyft',
        text: 'Students under 18 may not use them to get to or from school unless the account holder, who must be over 18, rides along.',
      },
    ],
    sources: [
      QUICK,
      LOWER,
      MIDDLE,
      UPPER,
      LOWER_HANDBOOK,
      MIDDLE_HANDBOOK,
      UPPER_HANDBOOK,
      BISSELL_MAP,
      END_OF_DAY,
    ],
    verify: [
      'The Lower School handbook’s gate table shows the Fairview Road gate closed 1:35–2:30 pm and 3:05–4:00 pm, which covers the kindergarten and grade 3 pickup times it also prints. Ask the School carries it.',
      'Late Wait is described two ways: the back-to-school page limits it to grades 1–4 with a Middle School sibling on the bus; the End of Day form also names children who carpool on the shuttle or ride a late bus. The card prints the page’s narrower rule.',
      'The second afternoon carpool map’s file name says grades 2–4, but the map says 2nd and 4th grade.',
    ],
  },

  ask: {
    headline:
      'Good questions to bring to a tour or an admissions call.',
    // The two NOT STATED cells' own questions come first (askQuestions()).
    questions: [
      'What does a rider from Sugar Creek pay? The fee table lists Myers Park/Cornwell, Charlotte Country Club and the shuttle only.',
      'When is the bus bill due? One page says half in August and half in January. Another says September 15 and December 15. A third says monthly.',
      'Your About page says “7 bus stops.” The route schedule names six neighborhood stops. Which is the seventh?',
      'Does the morning shuttle leave Bissell Campus at 7:35 am or 7:20 am? The bus page gives both.',
      'The Lower School handbook shows the Fairview Road gate closed at 2:00 pm and 3:05 pm. How do kindergarten and third-grade families get in for pickup then?',
      'Is a daily or seasonal bus pass sold, and what does it cost?',
      'Your endowment page says extra support for scholarship families “might include” transportation. Can financial aid help with bus fees?',
      'Where do JK and kindergarten bus riders wait? Their day ends before the first afternoon bus leaves at 3:00 pm.',
      'The bus form for 2026–27 says registration is closed. Is there a waitlist for a seat?',
      'Is there a bus for students who stay later than 5:15 pm for practices or rehearsals?',
    ],
    asOf: 'December 23, 2026',
  },
}
