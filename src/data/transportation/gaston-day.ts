// Gaston Day School — Transportation & Carpool (plan `transportgaston`).
//
// Every fact is from the school's own pages and the documents they link to,
// read 2026-12-26 and re-verified the same day. The full record, every quote with
// its URL, the facts the school states two ways and the facts it does not state are in
// source-material/transportation/gaston-day/
//   Gaston Day School - Transportation & Carpool - Official Site Research.md
//
// ROUTE ROWS are generated from the record's route table, never typed by hand. Every
// neighborhood time is when the bus LEAVES the stop, both ways. The Palisades bus also
// has a published arrival at its stop, 6:25 am, which is in the card's note.
//
// Kept out on purpose: each stop's street address (a stop has a name and a time; the
// note points to the school's bus sheet), the 2020 "Bus Routes!" flyer the Cost page
// still links to (Ask the School raises it), what the PM Shuttle is for (not stated),
// phone numbers, the text-alert number, gate hours, and visitor and staff parking.
//
// The bus fares are also printed by Financial Aid & Tuition
// (src/data/financialAidReports.ts), and the two after-care pickup places by After
// School. They must match (registered in scripts/data_dependents.json).
//
// `colors` are the pair its School at a Glance section uses.

import type { Source } from '../../components/SourceRow.tsx'
import type { TransportationProgram } from '../transportation.ts'

const src = (label: string, path: string): Source => ({
  label: `gastonday.org — ${label}`,
  url: `https://www.gastonday.org${path}`,
})

const BUS = src(
  'Bus Routes 2026-2027 and rider rules (PDF)',
  '/wp-content/uploads/2026/07/Bus-information-26.27-FINAL-1.pdf',
)
const FEES = src(
  'Schedule of Tuition and Fees 2026-2027 (PDF)',
  '/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf',
)
const CARPOOL_GUIDE = src(
  'Lower School Carpool Guide 2026-2027 (PDF)',
  '/wp-content/uploads/2026/06/carpool-guide-booklet-2627-1-1.pdf',
)
const TRAFFIC_MAP = src('Traffic map 2026-27', '/wp-content/uploads/2026/06/2627-TRAFFIC-MAP.png')
const COMMUNICATIONS = src(
  'Communications Guide 2026-2027 (PDF)',
  '/wp-content/uploads/2026/06/communication-guide-2627-Booklet-bb.pdf',
)
const RESOURCES = src('Resources (Inclement Weather Policy)', '/resources/')
const HANDBOOK: Source = {
  label: 'Gaston Day School Family Handbook 2026-2027 (the school’s public Google Doc)',
  url: 'https://docs.google.com/document/d/1iz6wVMp5YjsrSYmnewv96DUpi7wCfgeroaLvAEqmFJA/edit?usp=sharing',
}

export const gastonDay: TransportationProgram = {
  colors: { brand: '#00263f', gold: '#c8a058' },
  lead: {
    strong:
      'Getting to school at Gaston Day: buses run morning and afternoon from the Palisades and the Sanctuary in Charlotte, Lake Wylie, Belmont and Cramerton. The afternoon buses leave school at 3:25 pm.',
    muted:
      'The bus is optional and costs extra. The 2026–27 fee was due July 1, and the school’s pages do not say how to sign up.',
  },
  stats: [
    {
      value: '3',
      label: 'areas with a bus',
      note: 'each with a morning and an afternoon run, and a time at every stop',
    },
    {
      value: '$2,500',
      label: 'round-trip bus fee',
      note: 'for 2026–27, one price for every stop; one way is $1,630',
    },
    {
      value: '3:25 pm',
      label: 'when the afternoon buses leave school',
      note: 'the bus schedule lists no later bus',
    },
    {
      value: '7:30 am',
      label: 'earliest drop-off',
      note: 'school starts at 8:00 am in every grade',
    },
  ],

  // Unrendered: these wait for the area's Compare rows (see ../transportation.ts).
  compare: {
    busService: { status: 'yes', routes: 6 },
    roundTripFare: {
      status: 'year',
      low: { amount: '$2,500' },
      schoolYear: '2026–27',
    },
    lateBus: { status: 'notStated' },
    deadline: { status: 'notStated' },
  },

  routes: {
    headline:
      'Buses serve 3 areas, morning and afternoon: the Palisades, the Sanctuary and Lake Wylie, and Belmont and Cramerton. Each stop has a time.',
    // Each place once, in the picker's order: neighborhood stops, then the campus.
    stops: [
      { id: 'timberlake', name: 'Timberlake subdivision' },
      { id: 'belmont-medical-plaza', name: 'Belmont Medical Plaza' },
      { id: 'cramer-mountain', name: 'Cramer Mountain Country Club' },
      { id: 'the-sanctuary', name: 'The Sanctuary' },
      { id: 'river-hills', name: 'River Hills Community Church', alsoWritten: ['River Hills'] },
      { id: 'publix', name: 'Publix' },
      { id: 'lake-wylie-baptist', name: 'Lake Wylie Baptist Church' },
      { id: 'gaston-day', name: 'Gaston Day School', campus: true },
    ],
    // No two routes share a stop except the campus, so each route's columns sit
    // side by side, the longest morning run first.
    groups: [
      {
        name: 'Morning routes',
        direction: 'am',
        columns: [
          'timberlake',
          'belmont-medical-plaza',
          'cramer-mountain',
          'the-sanctuary',
          'river-hills',
          'publix',
          'lake-wylie-baptist',
          'gaston-day',
        ],
        rows: [
          {
            name: 'The Palisades',
            stops: [
              { id: 'lake-wylie-baptist', stop: 'Lake Wylie Baptist Church', time: '7:00 am' },
              { id: 'gaston-day', stop: 'Gaston Day School', time: '7:30 am' },
            ],
          },
          {
            name: 'The Sanctuary/Lake Wylie',
            stops: [
              { id: 'the-sanctuary', stop: 'The Sanctuary', time: '6:45 am' },
              { id: 'river-hills', stop: 'River Hills Community Church', time: '7:05 am' },
              { id: 'publix', stop: 'Publix', time: '7:15 am' },
              { id: 'gaston-day', stop: 'Gaston Day School', time: '7:35 am' },
            ],
          },
          {
            name: 'Belmont/Cramerton',
            stops: [
              { id: 'timberlake', stop: 'Timberlake subdivision', time: '6:40 am' },
              { id: 'belmont-medical-plaza', stop: 'Belmont Medical Plaza', time: '6:55 am' },
              { id: 'cramer-mountain', stop: 'Cramer Mountain Country Club', time: '7:15 am' },
              { id: 'gaston-day', stop: 'Gaston Day School', time: '7:40 am' },
            ],
          },
        ],
      },
      {
        name: 'Afternoon routes',
        direction: 'pm',
        columns: [
          'gaston-day',
          'lake-wylie-baptist',
          'publix',
          'river-hills',
          'the-sanctuary',
          'cramer-mountain',
          'belmont-medical-plaza',
          'timberlake',
        ],
        rows: [
          {
            name: 'The Palisades',
            stops: [
              { id: 'gaston-day', stop: 'Gaston Day School', time: '3:25 pm' },
              { id: 'lake-wylie-baptist', stop: 'Lake Wylie Baptist Church', time: '3:55 pm' },
            ],
          },
          {
            name: 'The Sanctuary/Lake Wylie',
            stops: [
              { id: 'gaston-day', stop: 'Gaston Day School', time: '3:25 pm' },
              { id: 'publix', stop: 'Publix', time: '3:40 pm' },
              { id: 'river-hills', stop: 'River Hills', time: '3:45 pm' },
              { id: 'the-sanctuary', stop: 'The Sanctuary', time: '4:05 pm' },
            ],
          },
          {
            name: 'Belmont/Cramerton',
            stops: [
              { id: 'gaston-day', stop: 'Gaston Day School', time: '3:25 pm' },
              { id: 'cramer-mountain', stop: 'Cramer Mountain Country Club', time: '3:45 pm' },
              { id: 'belmont-medical-plaza', stop: 'Belmont Medical Plaza', time: '4:00 pm' },
              { id: 'timberlake', stop: 'Timberlake subdivision', time: '4:15 pm' },
            ],
          },
        ],
      },
    ],
    note: 'Times at a neighborhood stop are when the bus leaves it. The Palisades bus reaches its stop at 6:25 am and waits until 7:00 am. The school says times are approximate because of traffic, and routes can change with enrollment. Its bus sheet gives the address of every stop. There is no Shelby/Kings Mountain route in 2026–27.',
    sources: [BUS],
    verify: [
      'The bus sheet writes the campus as “GDS”. It names three routes; the six rows here are each route’s morning and afternoon run.',
      'The “Bus Routes” button on the Cost & Financial Aid page still opens a flyer from 2020 with other areas. This year’s sheet is the specific page, so the card prints it and Ask the School raises the difference.',
    ],
  },

  cost: {
    headline:
      'A round trip costs $2,500 for 2026–27, and one way costs $1,630. The school lists one price for every stop.',
    cells: [
      {
        icon: 'arrow',
        title: 'Round trip',
        value: '$2,500',
        text: 'Morning and afternoon rides in 2026–27.',
      },
      {
        icon: 'arrow',
        title: 'One way',
        value: '$1,630',
        text: 'Morning or afternoon rides in 2026–27.',
      },
      {
        icon: 'clock',
        title: 'Per trip',
        value: '$18',
        text: 'The price of a single trip in 2026–27.',
      },
      {
        icon: 'clock',
        title: 'PM Shuttle',
        value: '$600',
        text: 'August 15 through November 15 in 2026–27.',
      },
      {
        icon: 'clock',
        title: 'When it is due',
        value: 'July 1',
        text: 'Bus fees for 2026–27 were due July 1, 2026.',
      },
      {
        icon: 'people',
        title: 'A second child',
        status: 'notStated',
        text: 'The school lists one price and does not mention a sibling price.',
        question: 'Is there a lower bus fee for a second child?',
      },
    ],
    sources: [FEES],
    verify: [
      'The fee schedule prints “$ 600” and “$ 18” with a space after the dollar sign. “Per Trip Fee” is its whole wording for the $18 price.',
    ],
  },

  late: {
    headline:
      'The afternoon buses all leave school at 3:25 pm. The school also sells a PM Shuttle from August 15 through November 15, but its pages do not say where it goes.',
    entries: [
      {
        chip: { when: '3:25 pm' },
        title: 'When the afternoon buses leave school',
        text: 'The 2026–27 schedule lists no later bus for students who stay for sports or after-school care.',
      },
      {
        chip: { word: 'PM SHUTTLE' },
        title: 'August 15 through November 15',
        text: 'It costs $600 for 2026–27. Ask the school where it goes and who may ride.',
      },
    ],
    sources: [BUS, FEES],
    verify: [
      'One line of the fee schedule is the only mention of the PM Shuttle in the 177 public pages and the documents searched. Do not say what it is for.',
    ],
  },

  signup: {
    headline:
      'The school’s pages do not say how to sign up for the bus, so start with the Director of Campus Operations. Fees for 2026–27 were due July 1.',
    entries: [
      {
        chip: { when: 'July 1' },
        title: 'Bus fees are due',
        text: 'For 2026–27. The bus is one of the school’s optional services.',
      },
      {
        chip: { word: 'CONTACT' },
        title: 'Who to ask about the bus',
        text: 'Ben Tipton, Director of Campus Operations, btipton@gastonday.org.',
      },
      {
        chip: { word: 'CHANGES' },
        title: 'Routes can change',
        text: 'The school may change routes and times based on enrollment.',
      },
      {
        chip: { word: 'ON TIME' },
        title: 'Be ready at the stop',
        text: 'The driver has a schedule to keep and cannot wait for a late student.',
      },
      {
        chip: { word: 'SEATS' },
        title: 'Seats are assigned',
        text: 'The driver or an administrator assigns each seat. Riders may not eat or drink on the bus.',
      },
      {
        chip: { word: 'DELAYS' },
        title: 'When school opens late',
        text: 'The bus comes later by the same amount of time. With a one-hour delay, a 7:00 am pickup moves to 8:00 am.',
      },
    ],
    sources: [BUS, FEES, COMMUNICATIONS, RESOURCES],
  },

  carpool: {
    headline:
      'Drop-off opens at 7:30 am and school starts at 8:00 am. Middle and Upper School share a morning drop-off spot, and each division has its own afternoon pickup spot. Students in grades 10–12 may drive.',
    cells: [
      {
        icon: 'clock',
        title: 'Earliest drop-off',
        value: '7:30 am',
        text: 'Lower School students stay in the car until staff open the main door.',
      },
      {
        icon: 'clock',
        title: 'School starts',
        value: '8:00 am',
        text: 'In every grade.',
      },
      {
        icon: 'clock',
        title: 'End of day',
        text: 'Kindergarten–grade 4 at 3:05 pm, grades 5–8 at 3:10 pm and grades 9–12 at 3:15 pm. Full-day preschool and pre-K end at 3:00 pm, and half-day at 12:15 pm.',
      },
      {
        icon: 'car',
        title: 'Lower School carpool',
        text: 'Drop off and pick up at the awning in front of the Academic Building. Stay in your car while you are in line, and show your child’s name placard in the afternoon. In the morning, you may also park at the Visual and Performing Arts Center and walk your child to the front door. In the afternoon, you may park there and meet your child on the sidewalk.',
      },
      {
        icon: 'car',
        title: 'Middle School carpool',
        text: 'In the morning, use the left lane from J.B. Davis Drive and drop off at the side of the Visual and Performing Arts Center, the spot Upper School also uses. In the afternoon, use the right lane and pick up behind the Henry Center.',
      },
      {
        icon: 'car',
        title: 'Upper School carpool',
        text: 'Drop off and pick up at the side entrance of the Visual and Performing Arts Center.',
      },
      {
        icon: 'people',
        title: 'Children in more than one division',
        text: 'In the morning, drop everyone off at the youngest child’s spot. In the afternoon, pick each child up at the spot for their own grade.',
      },
      {
        icon: 'clock',
        title: 'Early pickup ends',
        value: '2:00 pm',
        text: 'After this time, Lower School students stay in class until the end of the day.',
      },
      {
        icon: 'clock',
        title: 'Staying after school',
        text: 'Lower School students still on campus after 3:05 pm, and Middle School students after 3:15 pm, must go to after-school care, which has a fee. Upper School students may stay until 5:30 pm, but they are not supervised.',
      },
      {
        icon: 'car',
        title: 'Student drivers',
        text: 'Licensed students in grades 10–12 may drive. They register with the Dean of Students and get a numbered space. A ninth grader who can drive needs special permission.',
      },
      {
        icon: 'parking',
        title: 'Student parking fee',
        status: 'notStated',
        text: 'The handbook says each driver gets a numbered space. It does not mention a fee.',
        question: 'Does a student parking space cost anything?',
      },
      {
        icon: 'car',
        title: 'On campus',
        text: 'The speed limit is 10 mph, and cell phone use is not allowed during carpool.',
      },
    ],
    sources: [CARPOOL_GUIDE, HANDBOOK, TRAFFIC_MAP],
    verify: [
      'The carpool guide and the handbook disagree on morning help from staff and on when Lower School pickup starts (3 pm against a 3:05 pm end of day). Ask the School carries both.',
      'They also describe the way in to the Lower School line differently: J.B. Davis Drive in one, the middle gate in the other. The guide says either works, so the card names neither.',
    ],
  },

  ask: {
    headline: 'Good questions to bring to a tour or an admissions call.',
    // The two NOT STATED cells' own questions come first (askQuestions()).
    questions: [
      'How do we sign up for the bus? Is there a deadline, or a waitlist when a bus is full?',
      'Where does the PM Shuttle go, when does it leave and who may ride it?',
      'Is there a way home for students who stay for sports or after-school care? The schedule lists no bus after 3:25 pm.',
      'Do buses still go to Rock Hill, Mt. Holly or Steele Creek? The “Bus Routes” link on your Cost & Financial Aid page shows them, but this year’s bus sheet does not.',
      'Which grades may ride the bus, and is there a youngest age?',
      'Do the buses run early on noon-dismissal days?',
      'Where do buses load and unload, and who walks younger children to them?',
      'How do families find out that a bus is running late?',
      'Can financial aid help with bus fees?',
      'Will staff help my Lower School child out of the car in the morning? The carpool guide says staff are “happy to assist with opening doors.” The handbook says to be ready to do it “without assistance from GDS staff.”',
      'When should we join the Lower School pickup line? The carpool guide says pickup is at 3 pm, and the handbook says the K–4 day ends at 3:05 pm.',
      'Where do we pick up from after-school care? Your website says the carpool line at the front of the school, and this year’s care sheets say the Lower School playground.',
    ],
    asOf: 'December 26, 2026',
  },
}
