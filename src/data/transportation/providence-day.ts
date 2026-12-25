// Providence Day School — Transportation & Carpool.
//
// Every fact is from the school's own pages and the documents and forms they link
// to, read and re-verified 2026-12-25 in Claude in Chrome. The full record, every
// quote with its URL, the facts the school states two ways and the facts it does
// not state are in
// source-material/transportation/providence-day/
//   Providence Day School - Transportation & Carpool - Official Site Research.md
//
// `areas`, not `groups`: each pickup area has one stop with a morning and an
// afternoon time, and the school publishes no campus time and no stop order. One
// row per area carries the times in its sentence (user, 2026-12-25). No check
// reads a time inside `text`, so compare the rows with the record by hand.
//
// Kept out on purpose: the transportation director's name and every phone number;
// the full bus conduct rules, visitor parking and Extended Day hours, which no card
// here shows; and two leads, an old fare page that is no longer live and 2024 road
// work.
//
// The bus fares and the activity bus fee are also printed by Financial Aid &
// Tuition (src/data/financialAidReports.ts), and the arrival and dismissal times by
// After School. They must match (registered in scripts/data_dependents.json).
//
// `colors` are the pair Providence Day's Learning Support section uses.

import type { Source } from '../../components/SourceRow.tsx'
import type { TransportationProgram } from '../transportation.ts'

const BASE = 'https://www.providenceday.org'
const src = (label: string, path: string): Source => ({
  label: `providenceday.org — ${label}`,
  url: `${BASE}${path}`,
})

const BUS = src('Transportation', '/around-campus/transportation')
const TUITION = src('Tuition and Financial Assistance', '/admissions/tuition')
const EXTENDED_DAY = src('Extended Day (TK–5)', '/admissions/after-school-options/extended-day-tk-5')
const SCHEDULE = src('Daily Schedule (PDF)', '/uploaded/Admissions/Daily_Schedule.pdf')
const BUS_FORM: Source = {
  label: 'Providence Day — 2026–27 bus registration form',
  url: 'https://docs.google.com/forms/d/e/1FAIpQLScdA_gkq_72VKdHqxacqH6z5IgBhCxz6mrvo-dxnNrc_4zZag/viewform',
}
const ACTIVITY_FORM: Source = {
  label: 'Providence Day — activity bus registration form',
  url: 'https://docs.google.com/forms/d/e/1FAIpQLSe6Uae2iq8xRQrtrC8yD3BNZp8HZ8buOYR7UgQ5FNLrvfb4vw/viewform',
}
const CALENDAR: Source = {
  label: 'Providence Day — 2026–27 school calendar (PDF)',
  url: 'https://resources.finalsite.net/images/v1796757156/provday/sg2qazvtz2chos8mwrur/AcademicCalendar202620271.pdf',
}

export const providenceDay: TransportationProgram = {
  colors: { brand: '#002855', gold: '#a83338' },
  lead: {
    strong:
      'Getting to school at Providence Day: buses pick up in nine areas, from Myers Park and Dilworth to Ballantyne and Blakeney. New this year, a late activity bus leaves at 5:30 pm for grades 6–12.',
    muted:
      'Families register with an online form. Some routes are already full and have a waiting list.',
  },
  stats: [
    {
      value: '8',
      label: 'bus routes',
      note: 'in nine pickup areas; the South Park and Foxcroft route is new',
    },
    {
      value: '$1,830',
      label: 'round trip, first child',
      note: 'lowest 2026–27 fare; the highest is $1,965',
    },
    {
      value: '5:30 pm',
      label: 'late activity bus',
      note: 'for grades 6–12, with two stops',
    },
    {
      value: '7:30 am',
      label: 'morning drop-off begins',
      note: 'families are asked to arrive by 7:50 am',
    },
  ],

  compare: {
    busService: { status: 'yes', routes: 8 },
    roundTripFare: {
      status: 'year',
      low: { amount: '$1,830', zone: 'Myers Park' },
      high: { amount: '$1,965', zone: 'Ballantyne' },
      schoolYear: '2026–27',
    },
    lateBus: { status: 'time', time: '5:30 pm', from: 'Dining Hall exit drive' },
    deadline: { status: 'notStated' },
  },

  routes: {
    headline:
      'Providence Day offers 8 bus routes in nine areas. Each area has its own morning pickup spot, and most have an afternoon drop-off time too.',
    areas: [
      {
        name: 'Pickup areas and times',
        rows: [
          {
            name: 'Myers Park',
            places: [
              'Myers Park Country Club',
              'Myers Park Presbyterian Church Outreach Center',
              'Freedom Park',
            ],
            text: 'Morning pickup is at the country club parking lot at 7:20 am. Afternoon drop-off is at the Outreach Center or Freedom Park, at 3:30 pm or 3:40 pm.',
          },
          {
            name: 'Dilworth',
            places: ['Covenant Presbyterian Church'],
            text: 'Pickup 7:15 am, drop-off 3:35 pm. The bus stops in the parking lot at Dilworth Road and Arosa Avenue.',
          },
          {
            name: 'Mint Museum',
            places: ['Mint Museum'],
            text: 'Morning only, on Randolph Road: pickup 7:25 am. In the afternoon, riders get off at the Myers Park Outreach Center.',
          },
          {
            name: 'Ballantyne',
            places: ['Ballantyne Country Club'],
            text: 'Pickup 7:00 am, drop-off 3:50 pm.',
          },
          {
            name: 'Carmel',
            places: ['Church of Jesus Christ of Latter-day Saints'],
            text: 'Pickup 7:15 am, drop-off 3:35 pm, at 5815 Carmel Road.',
          },
          {
            name: 'Blakeney',
            places: ['131 Main Restaurant'],
            text: 'Pickup 7:00 am, drop-off 3:50 pm, in the parking lot.',
          },
          {
            name: 'Stonecrest',
            places: ['Regal Cinemas'],
            text: 'Pickup 7:10 am, drop-off 3:40 pm.',
          },
          {
            name: 'South Park',
            places: ['South Park Christian Church'],
            text: 'Pickup 7:20 am, on Park S Dr. The sign-up form sends afternoon riders to Carmel or Foxcroft, but the school also lists an afternoon time here, so ask which is right.',
          },
          {
            name: 'Foxcroft',
            places: ['Foxcroft Swim/Racquet Club'],
            text: 'Pickup 7:30 am, drop-off 3:30 pm, on Sedley Road.',
          },
          {
            name: 'Times at school',
            status: 'notStated',
            text: 'The school does not say when buses reach campus in the morning or leave in the afternoon.',
            question:
              'What time does each bus reach school in the morning, and what time does it leave in the afternoon?',
          },
        ],
      },
    ],
    note: 'The South Park and Foxcroft route is new for 2026–27, and the school is still confirming that enough families want it.',
    sources: [BUS, BUS_FORM],
    verify: [
      'The page says eight route options and its table has nine areas. They agree when South Park and Foxcroft count as the one new route.',
      'South Park’s afternoon time is 3:40 p.m. on the Transportation page and “Morning Only” on the registration form. No afternoon time is printed, and Ask the School quotes both.',
      'The page lists two afternoon times and two places for Myers Park without matching them.',
    ],
  },

  cost: {
    headline:
      'A year of round trips costs $1,830 to $1,965 for a first child in 2026–27, depending on the area. Brothers and sisters pay less.',
    cells: [
      {
        icon: 'pin',
        title: 'Myers Park, Dilworth, Mint Museum, South Park and Foxcroft',
        value: '$1,830',
        text: 'Round trip for a first child in 2026–27. Each sibling: $1,379. One way: $1,098, or $827 for a sibling.',
      },
      {
        icon: 'pin',
        title: 'Carmel',
        value: '$1,855',
        text: 'Round trip for a first child in 2026–27. Each sibling: $1,384. One way: $1,113, or $830 for a sibling.',
      },
      {
        icon: 'pin',
        title: 'Ballantyne, Blakeney and Stonecrest',
        value: '$1,965',
        text: 'Round trip for a first child in 2026–27. Each sibling: $1,507. One way: $1,179, or $904 for a sibling.',
      },
      {
        icon: 'clock',
        title: 'Activity bus',
        value: '$450',
        text: 'For the fall or winter season in 2026–27. The spring price is not posted yet. Students already signed up for round trips are not charged this price.',
      },
      {
        icon: 'people',
        title: 'Financial aid',
        text: 'Aid may be available for some extra costs, and the bus is one of the costs the school lists.',
      },
    ],
    sources: [BUS, ACTIVITY_FORM, TUITION],
    verify: [
      'The activity bus form says $450 “unless you are currently registered as a Round-Trip bus rider” and gives no other price, so the card does not say the bus is free for those riders.',
      'The activity bus form is in Winter mode and prices Winter at $450. Its billing line still says $450 “for the Fall season”, which is where the fall price comes from. The form switches to Spring in February, so re-read the price then.',
    ],
  },

  late: {
    headline:
      'Two activity buses leave campus at 5:30 pm for students in grades 6–12. One goes to Freedom Park and one to Stonecrest.',
    entries: [
      {
        chip: { when: '5:30 pm' },
        title: 'Activity buses leave',
        text: 'Both leave from the Dining Hall exit drive.',
      },
      {
        chip: { when: '5:45 pm' },
        title: 'Freedom Park',
        text: 'About when the bus arrives. This stop is central for Myers Park and Dilworth families.',
      },
      {
        chip: { when: '6:00 pm' },
        title: 'Stonecrest',
        text: 'About when the bus reaches the Regal theater. This stop is central for Blakeney and Ballantyne families.',
      },
      {
        chip: { word: 'EACH SEASON' },
        title: 'Sign up again every season',
        text: 'Fall, winter and spring each need a new sign-up, even for students who already ride a regular route.',
      },
      {
        chip: { word: 'TRYOUTS' },
        title: 'It is fine to wait',
        text: 'Families can sign up after tryouts. If a student does not make the team, tell the school and there is no charge. If you are paying for the season, you owe the full fee even if your child stops riding.',
      },
    ],
    sources: [ACTIVITY_FORM, BUS],
    verify: [
      'The Transportation page’s opening line says bus services are “for students of all ages”. Both forms say grades 6 to 12 for the activity bus, so the card prints that and Ask the School raises it.',
    ],
  },

  signup: {
    headline:
      'Families register with an online form, and some routes are already full. The school does not give a deadline.',
    entries: [
      {
        chip: { word: 'ONLINE' },
        title: 'Where to register',
        text: 'Use the form linked from the Transportation page. You need your child’s student ID number, which is on the contact card in Charger Commons.',
      },
      {
        chip: { word: 'WAITLIST' },
        title: 'Some routes are full',
        text: 'In December 2026 the form listed Myers Park and Dilworth as full. New riders on a full route go on a waiting list.',
      },
      {
        chip: { word: 'SAME DAY' },
        title: 'Hearing back',
        text: 'Filling in the form does not hold a seat. The school will contact you about space, so get in touch if you hear nothing that day.',
      },
      {
        chip: { word: 'BILLING' },
        title: 'Pay once or monthly',
        text: 'The fee goes on your Blackbaud account. You owe the full year even if your child stops riding.',
      },
      {
        chip: { word: 'LOWER SCHOOL' },
        title: 'Walk your child to the bus',
        text: 'Bring your child to the bus door in the morning and meet them there in the afternoon. New parents and babysitters may be asked for ID.',
      },
      {
        chip: { word: 'CONTACT' },
        title: 'Who to ask about the bus',
        text: 'The transportation office, pds.transportation@providenceday.org.',
      },
    ],
    sources: [BUS, BUS_FORM],
    verify: [
      'The form was read on 2026-12-25. Its own line says many routes were full “as of 8/18/26”, and it marks Myers Park (both options) and Dilworth “(FULL)”. Re-read it when the page is next refreshed.',
    ],
  },

  carpool: {
    headline:
      'Families are asked to arrive between 7:30 am and 7:50 am. The end of the day runs from 1:00 pm to 3:10 pm, depending on the grade.',
    cells: [
      {
        icon: 'clock',
        title: 'Morning drop-off',
        value: '7:30 am',
        text: 'Families are asked to arrive between 7:30 am and 7:50 am. Class begins at 8:00 am in every division.',
      },
      {
        icon: 'clock',
        title: 'Lower School classrooms open',
        value: '7:50 am',
        text: 'Students go to their classrooms at this time.',
      },
      {
        icon: 'clock',
        title: 'Transitional Kindergarten ends',
        value: '1:00 pm',
        text: 'Extended Day is available after this for a fee.',
      },
      {
        icon: 'clock',
        title: 'Kindergarten ends',
        value: '2:00 pm',
        text: 'Extended Day is available after this for a fee.',
      },
      {
        icon: 'clock',
        title: 'Grades 1–5 end',
        value: '2:50 pm',
        text: 'On December 18, 2026, and May 25, 2027, TK through grade 5 ends at noon.',
      },
      {
        icon: 'clock',
        title: 'Grades 6–12 end',
        value: '3:10 pm',
        text: 'When the last class of the day ends.',
      },
      {
        icon: 'car',
        title: 'Carpool line',
        status: 'notStated',
        text: 'The public pages do not say where each division loads or how the line works.',
        question:
          'How does the carpool line work, where does each division load, and do we need a car tag?',
      },
      {
        icon: 'parking',
        title: 'Student drivers',
        status: 'notStated',
        text: 'The public pages do not say which grades may drive, or whether a parking permit is needed.',
        question:
          'Which grades may drive to school, and is a parking permit needed? If so, what does it cost?',
      },
    ],
    note: 'These times come from a school schedule that has no date on it, so check them before the first day.',
    sources: [SCHEDULE, CALENDAR, EXTENDED_DAY],
    verify: [
      'The Daily Schedule PDF is live, but no page read on 2026-12-25 links to it.',
      'The bus form cites a Student-Parent Handbook, which is not public. The carpool and parking rules may be in it.',
    ],
  },

  ask: {
    headline: 'Good questions to bring to a tour or an admissions call.',
    questions: [
      'Does the South Park bus run in the afternoon? The Transportation page gives a 3:40 pm time, but the sign-up form says “Morning Only” and sends afternoon riders to Carmel or Foxcroft.',
      'Is the new South Park and Foxcroft route running? The Transportation page says you are still checking for enough interest, but the form is taking sign-ups.',
      'Do round-trip riders pay anything for the activity bus? The form says it costs $450 “unless” a student is signed up for round trips.',
      'Can Lower School students ride the activity bus? The Transportation page says buses are for “students of all ages,” but the form says grades 6 to 12.',
      'In Myers Park, which afternoon time is for the Outreach Center and which is for Freedom Park?',
      'Transitional Kindergarten ends at 1:00 pm and Kindergarten at 2:00 pm. Where do those students wait for the afternoon bus, and is there a charge?',
      'When does bus registration open for next year, and is there a deadline?',
      'How long is the waiting list for Myers Park and Dilworth?',
      'Who watches students who arrive at 7:30 am, before classrooms open?',
      'How do families find out that a bus is running late?',
    ],
    asOf: 'December 25, 2026',
  },
}
