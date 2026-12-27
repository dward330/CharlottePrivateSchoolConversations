// Charlotte Catholic High School — Transportation & Carpool (plan `transportcatholic`).
//
// Every fact is from the school's own pages, the pages of Mecklenburg Area Catholic
// Schools (MACS, which runs the buses and which the school's Transportation page sends
// families to), and the documents they link to, read 2026-12-26 in Claude in Chrome and
// re-verified the same day. The full record is in
// source-material/transportation/charlotte-catholic/
//   Charlotte Catholic - Transportation & Carpool - Official Site Research.md
//
// ROUTE ROWS: one MACS bus serves several schools, so each run is cut at Charlotte
// Catholic, the morning up to it and the afternoon from it. The rows are generated from
// the record's two route tables, never typed by hand. Two misprints in the schedule's
// morning columns are corrected to the spelling of the same bus's afternoon column.
// The card draws route lines at every width: one column order works each way, but it
// needs 18 and 19 columns, and the stop grid holds 10.
//
// Buses 9 and A-16 are headed "Holy Trinity" only on the schedule and are shown because
// they stop here (user, 2026-12-26). Ask the School asks who may ride them.
//
// Kept out on purpose: the parking sale dates (the school's pages differ), what freshmen
// may do, the lane rule at dismissal and the early-pickup note time (each stated two ways,
// so Ask the School raises them), the two businesses the school names, staff names, phone
// numbers, parking fines, visitor parking, team travel and other MACS schools' shuttle fares.
//
// The bus fares are also printed by Financial Aid & Tuition
// (src/data/financialAidReports.ts). They must match (registered in
// scripts/data_dependents.json).
//
// `colors` are the pair its Learning Support and School at a Glance sections use.

import type { Source } from '../../components/SourceRow.tsx'
import type { TransportationProgram } from '../transportation.ts'

const cchs = (label: string, path: string): Source => ({
  label: `charlottecatholic.org — ${label}`,
  url: path.startsWith('http') ? path : `https://www.charlottecatholic.org${path}`,
})
const macs = (label: string, path: string): Source => ({
  label: `discovermacs.org — ${label}`,
  url: path.startsWith('http') ? path : `https://www.discovermacs.org${path}`,
})

const TRANSPORT = cchs('Transportation', '/community/parents/parent-information-guide/transportation')
const CARPOOL = cchs('Carpool Information', '/community/parents/carpool-information')
const TRAFFIC_MAP = cchs(
  'Traffic flow map (PDF)',
  'https://resources.finalsite.net/images/v1682330715/charlottecatholicorg/o1rzd9reylwq38ogkyem/CCHSTrafficFlowMap.pdf',
)
const PARKING = cchs(
  'Student Parking Application 2026–27 (PDF)',
  'https://resources.finalsite.net/images/v1784649679/charlottecatholicorg/pfabumj0pppxrsdblbh2/2026-2027ParkingApplication.pdf',
)
const HANDBOOK = cchs(
  'Student Handbook 2026–27 (PDF)',
  'https://resources.finalsite.net/images/v1792434010/charlottecatholicorg/dyhoar9lun1tsumzcefl/Handbook2026-27-rev1.pdf',
)
const DAILY = cchs('Daily Schedule', '/community/parents/parent-information-guide/daily-schedule')
const ADMISSIONS = cchs('Admissions (Tuition & Financial Assistance)', '/about-us/admissions')
const PARKING_POST = cchs(
  'Student Parking - Please Read (November 17, 2026)',
  '/community/news/details/~board/news/post/student-parking-please-read',
)
const NEW_FAMILY = cchs('New Family Resources', '/about-us/new-family-resources')
const MACS_BUS = macs('Transportation', '/admissions/transportation')
const ROUTES = macs(
  '2026–27 MACS Transportation Routes (PDF)',
  'https://resources.finalsite.net/images/v1775825386/discovermacsorg/j0ztsakd48undztwtdys/2026-2027TransportationRoutes03312026.pdf',
)
const FORM = macs(
  'Bus Registration 2026–27 (PDF)',
  'https://resources.finalsite.net/images/v1776092495/discovermacsorg/ulx7sto3xhhdrckbcwfn/BusPackage2026-27.pdf',
)

export const charlotteCatholic: TransportationProgram = {
  colors: { brand: '#3a759e', gold: '#d7102a' },
  lead: {
    strong:
      'Getting to school at Charlotte Catholic: nine buses take students to and from school, serving Ballantyne, Matthews, Dilworth and east Charlotte. Students with a driver’s license can buy a parking pass while spots last, seniors first.',
    muted:
      'Mecklenburg Area Catholic Schools (MACS) runs the buses, and families register in its portal. For 2026–27, registration opened April 15, and a late fee applied after May 15.',
  },
  stats: [
    {
      value: '9',
      label: 'buses to and from school',
      note: 'each with a morning and an afternoon run, and a time at every stop',
    },
    {
      value: '$2,146.00',
      label: 'two-way bus rider',
      note: 'per child for 2026–27, plus a $75 registration fee',
    },
    {
      value: '3:25 pm',
      label: 'when most buses leave school',
      note: '7 of the 9; the other two leave at 3:00 pm',
    },
    {
      value: '$90',
      label: 'student parking pass',
      note: 'for 2026–27; seniors buy first',
    },
  ],

  // Unrendered: these wait for the area's Compare rows (see ../transportation.ts).
  // `routes` counts route rows: nine buses, each with a morning and an afternoon run.
  compare: {
    busService: { status: 'yes', routes: 18 },
    roundTripFare: {
      status: 'year',
      low: { amount: '$823.00', zone: 'CCHS Harris YMCA' },
      high: { amount: '$2,146.00', zone: 'Two-Way Rider' },
      schoolYear: '2026–27',
    },
    lateBus: { status: 'notStated' },
    deadline: { status: 'date', date: 'May 15', schoolYear: '2026–27' },
  },

  routes: {
    headline:
      '9 buses take students to and from Charlotte Catholic, with a time at every stop. Seven leave school at 3:25 pm and two at 3:00 pm.',
    // Each place once, in the picker’s order: alphabetical, then the campus.
    stops: [
      { id: 'arboretum', name: 'Arboretum' },
      { id: 'ballantyne-country-club', name: 'Ballantyne Country Club' },
      { id: 'ballantyne-swim-club', name: 'Ballantyne Swim Club' },
      { id: 'buggy-horse-rd', name: 'Buggy Horse Rd.' },
      { id: 'club-bridgehampton', name: 'Club Bridgehampton' },
      { id: 'firethorne-golf-club', name: 'Firethorne Golf Club' },
      { id: 'harris-ymca', name: 'Harris YMCA' },
      { id: 'holy-trinity', name: 'Holy Trinity' },
      { id: 'matthews-sola-salon', name: 'Matthews/Sola Salon' },
      { id: 'our-lady-of-the-assumption', name: 'Our Lady of the Assumption' },
      { id: 'providence-commons', name: 'Providence Commons' },
      { id: 'providence-country-club', name: 'Providence Country Club' },
      { id: 'st-ann', name: 'St. Ann' },
      { id: 'st-gabriel', name: 'St. Gabriel' },
      { id: 'st-luke', name: 'St. Luke' },
      { id: 'st-matthew', name: 'St. Matthew' },
      { id: 'st-patrick', name: 'St. Patrick' },
      { id: 'stonecrest', name: 'Stonecrest' },
      { id: 'charlotte-catholic', name: 'Charlotte Catholic', campus: true },
    ],
    groups: [
      {
        name: 'Morning routes',
        direction: 'am',
        columns: [
          'firethorne-golf-club',
          'buggy-horse-rd',
          'club-bridgehampton',
          'st-luke',
          'matthews-sola-salon',
          'ballantyne-country-club',
          'ballantyne-swim-club',
          'st-patrick',
          'st-ann',
          'harris-ymca',
          'providence-country-club',
          'providence-commons',
          'st-matthew',
          'stonecrest',
          'our-lady-of-the-assumption',
          'st-gabriel',
          'arboretum',
          'charlotte-catholic',
        ],
        rows: [
          {
            name: 'Bus 21',
            stops: [
              { id: 'st-matthew', stop: 'St. Matthew', time: '6:53 am' },
              { id: 'stonecrest', stop: 'Stonecrest', time: '7:00 am' },
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '7:10 am' },
            ],
          },
          {
            name: 'Bus 9',
            stops: [
              { id: 'firethorne-golf-club', stop: 'Firethorne Golf Club', time: '6:35 am' },
              { id: 'buggy-horse-rd', stop: 'Buggy Horse Rd.', time: '6:45 am' },
              { id: 'st-matthew', stop: 'St. Matthew', time: '6:55 am' },
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '7:10 am' },
            ],
          },
          {
            name: 'Bus 11',
            stops: [
              { id: 'club-bridgehampton', stop: 'Club Bridgehampton', time: '6:40 am' },
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '7:10 am' },
            ],
          },
          {
            name: 'Bus 5',
            stops: [
              { id: 'st-luke', stop: 'St. Luke', time: '6:20 am' },
              { id: 'matthews-sola-salon', stop: 'Matthews/Sola Salon', time: '6:32 am' },
              { id: 'arboretum', stop: 'Arboretum', time: '6:50 am' },
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '7:05 am' },
            ],
          },
          {
            name: 'Bus A-15',
            stops: [
              { id: 'st-matthew', stop: 'St. Matthew', time: '6:55 am' },
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '7:10 am' },
            ],
          },
          {
            name: 'Bus A-16',
            stops: [
              { id: 'ballantyne-country-club', stop: 'Ballantyne Country Club', time: '6:30 am' },
              { id: 'ballantyne-swim-club', stop: 'Ballantyne Swim Club', time: '6:40 am' },
              { id: 'st-matthew', stop: 'St. Matthew', time: '6:55 am' },
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '7:10 am' },
            ],
          },
          {
            name: 'Bus 8-A',
            stops: [
              { id: 'st-patrick', stop: 'St. Patrick', time: '6:30 am' },
              { id: 'st-ann', stop: 'St. Ann', time: '6:40 am' },
              { id: 'harris-ymca', stop: 'Harris YMCA', time: '6:50 am' },
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '7:05 am' },
            ],
          },
          {
            name: 'Bus 10',
            stops: [
              { id: 'providence-country-club', stop: 'Providence Country Club', time: '6:35 am' },
              { id: 'providence-commons', stop: 'Providence Commons', time: '6:46 am' },
              { id: 'st-matthew', stop: 'St. Matthew', time: '6:55 am' },
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '7:10 am' },
            ],
          },
          {
            name: 'Bus 3',
            stops: [
              { id: 'our-lady-of-the-assumption', stop: 'Our Lady of the Assumption', time: '6:15 am' },
              { id: 'st-gabriel', stop: 'St. Gabriel', time: '6:35 am' },
              { id: 'arboretum', stop: 'Arboretum', time: '6:55 am' },
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '7:15 am' },
            ],
          },
        ],
      },
      {
        name: 'Afternoon routes',
        direction: 'pm',
        columns: [
          'charlotte-catholic',
          'stonecrest',
          'club-bridgehampton',
          'arboretum',
          'matthews-sola-salon',
          'st-luke',
          'ballantyne-country-club',
          'ballantyne-swim-club',
          'st-matthew',
          'buggy-horse-rd',
          'firethorne-golf-club',
          'harris-ymca',
          'st-ann',
          'holy-trinity',
          'st-patrick',
          'providence-commons',
          'providence-country-club',
          'st-gabriel',
          'our-lady-of-the-assumption',
        ],
        rows: [
          {
            name: 'Bus 21',
            stops: [
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '3:25 pm' },
              { id: 'stonecrest', stop: 'Stonecrest', time: '3:40 pm' },
              { id: 'st-matthew', stop: 'St. Matthew', time: '3:45 pm' },
            ],
          },
          {
            name: 'Bus 9',
            stops: [
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '3:25 pm' },
              { id: 'st-matthew', stop: 'St. Matthew', time: '3:40 pm' },
              { id: 'buggy-horse-rd', stop: 'Buggy Horse Rd.', time: '3:50 pm' },
              { id: 'firethorne-golf-club', stop: 'Firethorne Golf Club', time: '4:05 pm' },
            ],
          },
          {
            name: 'Bus 11',
            stops: [
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '3:25 pm' },
              { id: 'club-bridgehampton', stop: 'Club Bridgehampton', time: '3:40 pm' },
            ],
          },
          {
            name: 'Bus 5',
            stops: [
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '3:25 pm' },
              { id: 'arboretum', stop: 'Arboretum', time: '3:40 pm' },
              { id: 'matthews-sola-salon', stop: 'Matthews/Sola Salon', time: '4:00 pm' },
              { id: 'st-luke', stop: 'St. Luke', time: '4:25 pm' },
            ],
          },
          {
            name: 'Bus A-15',
            stops: [
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '3:25 pm' },
              { id: 'st-matthew', stop: 'St. Matthew', time: '3:45 pm' },
            ],
          },
          {
            name: 'Bus A-16',
            stops: [
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '3:25 pm' },
              { id: 'ballantyne-country-club', stop: 'Ballantyne Country Club', time: '3:35 pm' },
              { id: 'ballantyne-swim-club', stop: 'Ballantyne Swim Club', time: '3:45 pm' },
              { id: 'st-matthew', stop: 'St. Matthew', time: '3:52 pm' },
            ],
          },
          {
            name: 'Bus 8-A',
            stops: [
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '3:00 pm' },
              { id: 'harris-ymca', stop: 'Harris YMCA', time: '3:07 pm' },
              { id: 'st-ann', stop: 'St. Ann', time: '3:30 pm' },
              { id: 'holy-trinity', stop: 'Holy Trinity', time: '3:40 pm' },
              { id: 'st-patrick', stop: 'St. Patrick', time: '3:50 pm' },
            ],
          },
          {
            name: 'Bus 10',
            stops: [
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '3:25 pm' },
              { id: 'st-matthew', stop: 'St. Matthew', time: '3:45 pm' },
              { id: 'providence-commons', stop: 'Providence Commons', time: '3:55 pm' },
              { id: 'providence-country-club', stop: 'Providence Country Club', time: '4:10 pm' },
            ],
          },
          {
            name: 'Bus 3',
            stops: [
              { id: 'charlotte-catholic', stop: 'Charlotte Catholic', time: '3:00 pm' },
              { id: 'arboretum', stop: 'Arboretum', time: '3:15 pm' },
              { id: 'st-gabriel', stop: 'St. Gabriel', time: '3:30 pm' },
              { id: 'our-lady-of-the-assumption', stop: 'Our Lady of the Assumption', time: '4:00 pm' },
            ],
          },
        ],
      },
    ],
    note: 'Many of these buses also serve Holy Trinity and other MACS (Mecklenburg Area Catholic Schools) campuses, so this shows only the part of each run a Charlotte Catholic student rides. MACS made this schedule in March 2026, before it knew who would ride. It planned to settle routes and times after counting riders, and a stop may move to a safer spot nearby.',
    sources: [ROUTES, MACS_BUS, FORM, TRANSPORT],
    verify: [
      'The schedule misprints two stops in its morning columns, “Arborteum” (Bus 5) and “Balllantyne Country Club” (Bus A-16). The same bus’s afternoon column spells each one right, so the card does too.',
      'The count of nine is ours. The schedule lists 16 buses for all MACS schools, and nine carry students between home and Charlotte Catholic. Bus 8-B also stops here, on its way to St. Gabriel in the morning and at the end of its afternoon run, so it is not counted.',
      'Buses 9 and A-16 are headed “Holy Trinity” only. They are shown because they stop here (user, 2026-12-26), and Ask the School asks who may ride.',
      'No page gives an address for any stop.',
    ],
  },

  cost: {
    headline:
      'A two-way seat is $2,146.00 per child for 2026–27. The short ride from Harris YMCA costs less.',
    cells: [
      {
        icon: 'bolt',
        title: 'Two-way rider',
        value: '$2,146.00',
        text: 'Morning and afternoon rides for one child in 2026–27.',
      },
      {
        icon: 'arrow',
        title: 'One-way rider',
        value: '$1,452.00',
        text: 'Morning or afternoon rides for one child in 2026–27.',
      },
      {
        icon: 'pin',
        title: 'Harris YMCA, two-way',
        value: '$823.00',
        text: 'Both rides between Harris YMCA and school in 2026–27.',
      },
      {
        icon: 'pin',
        title: 'Harris YMCA, one-way',
        value: '$485.00',
        text: 'Morning or afternoon only, in 2026–27.',
      },
      {
        icon: 'people',
        title: 'Registration fee',
        value: '$75',
        text: 'Added to the $2,146.00 and $1,452.00 fares for 2026–27, for each child. It is not refunded.',
      },
      {
        icon: 'clock',
        title: 'Late registration fee',
        status: 'notStated',
        text: 'The form charges a late fee after May 15, 2026, but does not say how much.',
        question: 'How much is the late fee for registering for the bus after the deadline?',
      },
      {
        icon: 'people',
        title: 'More than one child',
        text: 'Fares are per child. The form lists no lower price for a second child.',
      },
      {
        icon: 'bolt',
        title: 'How it is billed',
        text: 'The bus is a separate line on the tuition statement and is drafted with tuition. Families who register after billing starts in June pay the balance due before school starts.',
      },
    ],
    note: 'Tuition assistance does not cover bus fees.',
    sources: [FORM, ADMISSIONS],
    verify: [
      'The form asks for the $75 from “One Way Riders, Two Way Riders” and does not say whether that covers its Harris YMCA rows. The card does not say either way, and Ask the School raises it.',
    ],
  },

  late: {
    headline:
      'Bus 8-A stops at Harris YMCA on its way to and from school, and the short ride between the two has its own lower fare. The school does not list a late bus for its own students.',
    entries: [
      {
        chip: { when: '6:50 am' },
        title: 'Harris YMCA to school',
        text: 'Bus 8-A stops at Harris YMCA and reaches school at 7:05 am.',
      },
      {
        chip: { when: '3:00 pm' },
        title: 'School to Harris YMCA',
        text: 'Bus 8-A leaves school and reaches Harris YMCA at 3:07 pm.',
      },
    ],
    sources: [ROUTES, FORM],
    verify: [
      'The only activity bus on the MACS form is for Holy Trinity, at 5 p.m. and 7:30 p.m., for $366.00.',
    ],
  },

  signup: {
    headline:
      'Families register in the MACS (Mecklenburg Area Catholic Schools) portal. For 2026–27, registration opened April 15, and a late fee applied after May 15.',
    entries: [
      {
        chip: { when: 'April 15' },
        title: 'Registration opens',
        text: 'For 2026–27, current students could register in the MACS portal from April 15, 2026.',
      },
      {
        chip: { when: 'May 15' },
        title: 'Last day before the late fee',
        text: 'Families who registered after May 15, 2026, owed a late fee for 2026–27.',
      },
      {
        chip: { when: 'August 10' },
        title: 'Bus passes are mailed',
        text: 'The mailing date for 2026–27 passes was August 10, 2026. Students need a pass to board.',
      },
      {
        chip: { word: 'SEATS' },
        title: 'A seat is not guaranteed',
        text: 'Being enrolled at a MACS school does not guarantee a seat on a bus.',
      },
      {
        chip: { word: 'ASSIGNED' },
        title: 'One bus and one seat',
        text: 'Each student is assigned a morning bus, an afternoon bus and a seat. Students may not ride home with a friend.',
      },
      {
        chip: { word: 'RULES' },
        title: 'Sign the bus rules',
        text: 'A signed copy of the bus rules goes back with the registration form.',
      },
      {
        chip: { word: 'AT THE STOP' },
        title: 'MACS does not supervise the stops',
        text: 'Parents must stay with their children until the bus arrives, and pick them up promptly when it returns.',
      },
    ],
    sources: [MACS_BUS, FORM],
  },

  carpool: {
    headline:
      'The first bell rings at 7:35 am and the day ends at 2:35 pm. A student parking pass is $90 for 2026–27.',
    cells: [
      {
        icon: 'clock',
        title: 'First bell',
        value: '7:35 am',
        text: 'Homeroom begins at 7:40 am, and students are marked late after that.',
      },
      {
        icon: 'clock',
        title: 'End of day',
        value: '2:35 pm',
        text: 'On half days, school ends at 12:00 pm.',
      },
      {
        icon: 'clock',
        title: 'Early arrival',
        value: '7:00 am',
        text: 'The cafeteria serves breakfast and the Student Center opens at this time. Security is on campus from 5:30 am.',
      },
      {
        icon: 'clock',
        title: 'After school',
        value: '4:00 pm',
        text: 'The Student Center stays open until this time on Monday, Wednesday, Thursday and Friday.',
      },
      {
        icon: 'car',
        title: 'Morning drop-off',
        text: 'Cars enter from Pineville-Matthews Road and form two lines. Students get out near the chapel and main entrance.',
      },
      {
        icon: 'car',
        title: 'Afternoon pickup',
        text: 'Cars line up only along the right side of the front driveway. They leave behind the stadium, onto Walsh Avenue.',
      },
      {
        icon: 'car',
        title: 'Where not to drop off',
        text: 'Use only the carpool lines. The school asks families not to use the parking deck or neighboring businesses.',
      },
      {
        icon: 'parking',
        title: 'Student parking pass',
        value: '$90',
        text: 'For 2026–27. Seniors buy first, then juniors, then sophomores, while spots last.',
      },
      {
        icon: 'parking',
        title: 'Who can buy a pass',
        text: 'A student needs a valid driver’s license. A learner’s permit is not enough.',
      },
      {
        icon: 'parking',
        title: 'Parking Deck B',
        text: 'Students assigned to Deck B enter and leave from Walsh Avenue, and must turn left on the way out.',
      },
      {
        icon: 'parking',
        title: 'Little Avenue',
        text: 'In November 2026, the school warned that police are ticketing cars parked in restricted areas there.',
      },
    ],
    sources: [TRANSPORT, CARPOOL, TRAFFIC_MAP, DAILY, NEW_FAMILY, HANDBOOK, PARKING, PARKING_POST],
    verify: [
      'No parking sale date is printed. The Transportation page says passes are sold in August, but the 2026–27 application gives May 29 for seniors and July 27 for juniors. Its page 1 strikes through the May steps, and its page 2 prints them plain.',
      'The traffic map was made in March 2023 and is still the one the Carpool Information page links to.',
    ],
  },

  ask: {
    headline: 'Good questions to bring to a tour or an admissions call.',
    questions: [
      'Is there a late or activity bus for Charlotte Catholic athletes? The form lists one only for Holy Trinity.',
      'May our student ride Bus 9 or Bus A-16? Both stop at Charlotte Catholic, but the schedule lists them under Holy Trinity.',
      'School ends at 2:35 pm and most buses leave at 3:25 pm. Where do riders wait, and where do they go on Tuesdays, when the Student Center has no after-school hours?',
      'When can a new family register for the bus? The April 15 opening was for current students.',
      'Are the bus times from the March 2026 schedule still right?',
      'Where exactly does the bus stop at each place?',
      'What time do the buses run on early-dismissal days?',
      'How do families find out that a bus is late, or that weather has changed the schedule?',
      'Is there a waiting list when a bus is full?',
      'Does the $75 registration fee also apply to the Harris YMCA ride?',
      'Can a freshman get a parking spot? The Transportation page says freshmen may apply if spots are available, but the parking application lists only seniors, juniors and sophomores.',
      'Which lane should we leave open at dismissal? The Transportation page says the left lane is “for buses,” but the traffic map says it is “for leaving.”',
      'Is a note for an early pickup due before 8:00 am, as the Daily Schedule page says, or by 9:00 am, as the handbook says?',
    ],
    asOf: 'December 26, 2026',
  },
}
