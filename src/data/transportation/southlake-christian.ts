// SouthLake Christian Academy — Transportation & Carpool (plan `transportsouthlake`).
//
// Every fact is from the school's own pages and the documents they link to, read
// 2026-12-27 in Claude in Chrome and re-verified the same day. The full record, every
// quote with its URL, the facts the school states two ways and the facts it does not
// state are in
// source-material/transportation/southlake-christian/
//   SouthLake Christian Academy - Transportation & Carpool - Official Site Research.md
//
// ROUTE ROWS are generated from the record's route table, never typed by hand. The
// school lists five color routes, each with a morning pick-up list and an afternoon
// drop-off list: ten rows. No row gives a time at school, so the campus is NOT STATED
// at the school end of every row, and one afternoon stop has no time either. The card
// draws route lines at every width: one column order works each way, but it needs 20
// and 22 columns, and the stop grid holds 10.
//
// The two stops with CVS in the name are different places. The picker adds the town
// to each; a route line keeps the name as the school writes it.
//
// No Shuttle & Late Bus card: the school's pages say nothing about either, and Ask the
// School asks.
//
// Kept out on purpose: each stop's street address (a stop has a name and a time; the
// note points to the school's page), the time JK–grade 4 drop-off moves to Hampton
// Hall and the arrival window for grades 6–12 (each stated two ways, so Ask the School
// raises them), the page's undated "service resumes Wednesday, August 12" banner, the
// after-school care color cards (After School prints them), team-travel rules from the
// Athletic Handbook, and phone numbers.
//
// The bus fares are also printed by Financial Aid & Tuition
// (src/data/financialAidReports.ts), and the dismissal times and the 3:25 pm rule by
// After School. School at a Glance prints the dismissal times and the 8:00 start too. They
// must match (registered in scripts/data_dependents.json).
//
// `colors` are the pair its School at a Glance section uses.

import type { Source } from '../../components/SourceRow.tsx'
import type { TransportationProgram } from '../transportation.ts'

const src = (label: string, path: string): Source => ({
  label: `southlakechristian.org — ${label}`,
  url: `https://www.southlakechristian.org${path}`,
})

const TRANSPORT = src('Transportation', '/campus-life/transportation')
const HANDBOOK = src(
  'Parent-Student Handbook 2026–2027 (PDF)',
  '/fs/resource-manager/view/65868c0d-58cc-4c11-86c3-aa4a24da8950',
)
const NEW_FAMILY = src('New Family Guide 2026–27', '/admissions/new-family-guide')
const LOWER = src('Lower School (Arrival/Dismissal Information)', '/academics/lower-school')
const TUITION = src('Tuition and Fees', '/admissions/tuition-fees')
const LEADERSHIP = src('Leadership Team', '/about-us/executive-administration-team')
const BUSRIGHT: Source = {
  label: 'parents.busright.com — 2026-27 Bus Registration (the form the school’s Transportation page links to)',
  url: 'https://parents.busright.com/6pe_ki09bl/registration',
}

// Every row has the campus with no time, so every row asks. Nine rows share the first
// question, and askQuestions() shows it once.
const SCHOOL_TIMES_QUESTION =
  'What time do the morning buses reach school, and what time do they leave in the afternoon?'
const GREEN_PM_QUESTION =
  'What time does the afternoon Green Route reach Foreleigh Rd / Wanton Way?'

export const southlakeChristian: TransportationProgram = {
  colors: { brand: '#25205a', gold: '#c2972f' },
  lead: {
    strong:
      'Getting to school at SouthLake Christian: five buses, each named for a color, pick up in Huntersville, Cornelius, Davidson, Mooresville, Denver, Terrell and Charlotte. Any student may ride, from junior kindergarten (JK) through grade 12.',
    muted:
      'Families register each student through BusRight, the school’s bus-tracking service. Registration for 2026–27 is closed, and the school’s pages do not say when it opens for next year.',
  },
  stats: [
    {
      value: '5',
      label: 'buses, each named for a color',
      note: 'each with a morning and an afternoon run',
    },
    {
      value: '$1,200',
      label: 'round-trip bus fare',
      note: 'for 2026–27, one price for every stop; one way is $900',
    },
    {
      value: '7:15 am',
      label: 'when school buildings open',
      note: 'school starts at 8:00 am in every grade',
    },
    {
      value: '3:10 pm',
      label: 'dismissal for grades 6–12',
      note: 'JK–grade 2 at 2:30 pm, and grades 3–5 at 2:45 pm',
    },
  ],

  // Unrendered: these wait for the area's Compare rows (see ../transportation.ts).
  // `routes` counts route rows: five buses, each with a morning and an afternoon run.
  compare: {
    busService: { status: 'yes', routes: 10 },
    roundTripFare: {
      status: 'year',
      low: { amount: '$1,200' },
      schoolYear: '2026–27',
    },
    lateBus: { status: 'notStated' },
    deadline: { status: 'notStated' },
  },

  routes: {
    headline:
      '5 buses, each named for a color, run every morning and afternoon. Every stop but one has a time. The school does not say when the buses reach campus or leave it.',
    // Each place once, in the picker's order: alphabetical, then the campus.
    stops: [
      { id: 'beckett', name: 'Beckett Neighborhood' },
      { id: 'cvs-denver', name: 'CVS (Denver)', alsoWritten: ['CVS'] },
      { id: 'discovery-place-kids', name: 'Discovery Place Kids' },
      { id: 'dutchmans', name: 'Dutchman’s' },
      { id: 'food-lion', name: 'Food Lion' },
      { id: 'foreleigh-wanton', name: 'Foreleigh Rd / Wanton Way' },
      { id: 'hamptons', name: 'Hamptons' },
      { id: 'harris-teeter', name: 'Harris Teeter' },
      { id: 'hopewell-baptist', name: 'Hopewell Baptist Church' },
      { id: 'lowes-foods', name: 'Lowes Foods Parking Lot' },
      { id: 'olmsted-clubhouse', name: 'Olmsted Clubhouse' },
      { id: 'peninsula-baptist', name: 'Peninsula Baptist Church' },
      { id: 'pool-house', name: 'Pool House' },
      { id: 'primrose', name: 'Primrose Academy / Primrose School' },
      { id: 'raymer-cvs', name: 'Raymer Funeral Home / CVS (Huntersville)', alsoWritten: ['Raymer Funeral Home / CVS'] },
      { id: 'renaissance-square', name: 'Renaissance Square' },
      { id: 'richard-barry-park', name: 'Richard Barry Memorial Park' },
      { id: 'robbins-park', name: 'Robbins Park' },
      { id: 'state-employees-credit-union', name: 'State Employees Credit Union' },
      { id: 'terrell-baptist', name: 'Terrell Baptist Church' },
      { id: 'unity-presbyterian', name: 'Unity Presbyterian Church' },
      { id: 'walgreens-jasons-deli', name: 'Walgreens / Jason’s Deli' },
      { id: 'southlake', name: 'SouthLake Christian Academy', campus: true },
    ],
    groups: [
      {
        name: 'Morning Pick-Up',
        direction: 'am',
        columns: [
          'food-lion',
          'peninsula-baptist',
          'dutchmans',
          'robbins-park',
          'olmsted-clubhouse',
          'renaissance-square',
          'hopewell-baptist',
          'raymer-cvs',
          'terrell-baptist',
          'cvs-denver',
          'unity-presbyterian',
          'state-employees-credit-union',
          'discovery-place-kids',
          'lowes-foods',
          'richard-barry-park',
          'beckett',
          'harris-teeter',
          'hamptons',
          'walgreens-jasons-deli',
          'southlake',
        ],
        rows: [
          {
            name: 'Red Route: Lake Norman / Cornelius',
            stops: [
              { id: 'food-lion', stop: 'Food Lion', time: '7:00 am' },
              { id: 'peninsula-baptist', stop: 'Peninsula Baptist Church', time: '7:08 am' },
              { id: 'dutchmans', stop: 'Dutchman’s', time: '7:20 am' },
              { id: 'robbins-park', stop: 'Robbins Park', time: '7:26 am' },
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
            ],
            question: SCHOOL_TIMES_QUESTION,
          },
          {
            name: 'White Route: Highway 73 / East Corridor',
            stops: [
              { id: 'olmsted-clubhouse', stop: 'Olmsted Clubhouse', time: '6:55 am' },
              { id: 'renaissance-square', stop: 'Renaissance Square', time: '7:08 am' },
              { id: 'hopewell-baptist', stop: 'Hopewell Baptist Church', time: '7:16 am' },
              { id: 'raymer-cvs', stop: 'Raymer Funeral Home / CVS', time: '7:23 am' },
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
            ],
            question: SCHOOL_TIMES_QUESTION,
          },
          {
            name: 'Blue Route: Mountain Island / Hamptons / Birkdale',
            stops: [
              { id: 'harris-teeter', stop: 'Harris Teeter', time: '7:00 am' },
              { id: 'hamptons', stop: 'Hamptons', time: '7:25 am' },
              { id: 'walgreens-jasons-deli', stop: 'Walgreens / Jason’s Deli', time: '7:35 am' },
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
            ],
            question: SCHOOL_TIMES_QUESTION,
          },
          {
            name: 'Yellow Route: Business Hwy 16 / Hwy 73',
            stops: [
              { id: 'terrell-baptist', stop: 'Terrell Baptist Church', time: '7:00 am' },
              { id: 'cvs-denver', stop: 'CVS', time: '7:07 am' },
              { id: 'unity-presbyterian', stop: 'Unity Presbyterian Church', time: '7:18 am' },
              { id: 'state-employees-credit-union', stop: 'State Employees Credit Union', time: '7:26 am' },
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
            ],
            question: SCHOOL_TIMES_QUESTION,
          },
          {
            name: 'Green Route: Gilead Rd. / Beatties Ford',
            stops: [
              { id: 'discovery-place-kids', stop: 'Discovery Place Kids', time: '7:07 am' },
              { id: 'lowes-foods', stop: 'Lowes Foods Parking Lot', time: '7:13 am' },
              { id: 'richard-barry-park', stop: 'Richard Barry Memorial Park', time: '7:23 am' },
              { id: 'beckett', stop: 'Beckett Neighborhood', time: '7:27 am' },
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
            ],
            question: SCHOOL_TIMES_QUESTION,
          },
        ],
      },
      {
        name: 'Afternoon Drop-Off',
        direction: 'pm',
        columns: [
          'southlake',
          'robbins-park',
          'dutchmans',
          'peninsula-baptist',
          'food-lion',
          'raymer-cvs',
          'hopewell-baptist',
          'renaissance-square',
          'olmsted-clubhouse',
          'state-employees-credit-union',
          'unity-presbyterian',
          'cvs-denver',
          'terrell-baptist',
          'beckett',
          'richard-barry-park',
          'pool-house',
          'foreleigh-wanton',
          'primrose',
          'discovery-place-kids',
          'walgreens-jasons-deli',
          'hamptons',
          'harris-teeter',
        ],
        rows: [
          {
            name: 'Red Route',
            stops: [
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
              { id: 'robbins-park', stop: 'Robbins Park', time: '3:30 pm' },
              { id: 'dutchmans', stop: 'Dutchman’s', time: '3:40 pm' },
              { id: 'peninsula-baptist', stop: 'Peninsula Baptist Church', time: '4:00 pm' },
              { id: 'food-lion', stop: 'Food Lion', time: '4:03 pm' },
            ],
            question: SCHOOL_TIMES_QUESTION,
          },
          {
            name: 'White Route',
            stops: [
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
              { id: 'raymer-cvs', stop: 'Raymer Funeral Home / CVS', time: '3:33 pm' },
              { id: 'hopewell-baptist', stop: 'Hopewell Baptist Church', time: '3:41 pm' },
              { id: 'renaissance-square', stop: 'Renaissance Square', time: '3:50 pm' },
              { id: 'olmsted-clubhouse', stop: 'Olmsted Clubhouse', time: '4:04 pm' },
            ],
            question: SCHOOL_TIMES_QUESTION,
          },
          {
            name: 'Blue Route',
            stops: [
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
              { id: 'walgreens-jasons-deli', stop: 'Walgreens / Jason’s Deli', time: '3:29 pm' },
              { id: 'hamptons', stop: 'Hamptons', time: '3:35 pm' },
              { id: 'harris-teeter', stop: 'Harris Teeter', time: '3:55 pm' },
            ],
            question: SCHOOL_TIMES_QUESTION,
          },
          {
            name: 'Yellow Route',
            stops: [
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
              { id: 'state-employees-credit-union', stop: 'State Employees Credit Union', time: '3:28 pm' },
              { id: 'unity-presbyterian', stop: 'Unity Presbyterian Church', time: '3:40 pm' },
              { id: 'cvs-denver', stop: 'CVS', time: '3:52 pm' },
              { id: 'terrell-baptist', stop: 'Terrell Baptist Church', time: '4:00 pm' },
            ],
            question: SCHOOL_TIMES_QUESTION,
          },
          {
            name: 'Green Route',
            stops: [
              { id: 'southlake', stop: 'SouthLake Christian Academy', status: 'notStated' },
              { id: 'beckett', stop: 'Beckett Neighborhood', time: '3:26 pm' },
              { id: 'richard-barry-park', stop: 'Richard Barry Memorial Park', time: '3:32 pm' },
              { id: 'pool-house', stop: 'Pool House', time: '3:36 pm' },
              { id: 'foreleigh-wanton', stop: 'Foreleigh Rd / Wanton Way', status: 'notStated' },
              { id: 'primrose', stop: 'Primrose Academy / Primrose School', time: '3:51 pm' },
              { id: 'discovery-place-kids', stop: 'Discovery Place Kids', time: '3:56 pm' },
            ],
            question: GREEN_PM_QUESTION,
          },
        ],
      },
    ],
    note: 'Morning times are pickups, and afternoon times are drop-offs. In the afternoon, the Raymer Funeral Home / CVS stop is at CVS, and the Walgreens / Jason’s Deli stop is at Jason’s Deli. The school marks Lowes Foods Parking Lot as morning only, and Pool House and Primrose Academy / Primrose School as afternoon only. The CVS on the Yellow Route is in Denver, and Raymer Funeral Home / CVS is in Huntersville. The school’s Transportation page gives the address of most stops.',
    sources: [TRANSPORT],
    verify: [
      'The count of five buses is ours. The Transportation page lists five color routes, each with a “Morning Pick-Up” and an “Afternoon Drop-Off” list: the ten rows here. It also says the school added three new buses, and gives no fleet size.',
      'No row gives a time at school. Foreleigh Rd / Wanton Way sits between Pool House and Primrose Academy / Primrose School with no time.',
      'The picker adds the town to the two stops with CVS in the name. The route lines keep the school’s spelling.',
      'The page’s banner still reads “Summer Schedule: regular bus service resumes Wednesday, August 12” with no year, so no card prints it.',
      'The Admissions FAQ says buses serve “Charlotte/Huntersville areas.” The schedule also reaches Mooresville, Cornelius, Davidson, Denver and Terrell, and it is the specific page.',
      'An old “2024-25 Transportation Schedule” picture is still in the page’s image list. It is a lead only.',
    ],
  },

  cost: {
    headline:
      'A round trip costs $1,200 for 2026–27, and one way costs $900. A single day costs $20, when there is space.',
    cells: [
      {
        icon: 'arrow',
        title: 'Round trip',
        value: '$1,200',
        text: 'Morning and afternoon rides in 2026–27.',
      },
      {
        icon: 'arrow',
        title: 'One way',
        value: '$900',
        text: 'Morning or afternoon rides in 2026–27.',
      },
      {
        icon: 'clock',
        title: 'Daily rate',
        value: '$20',
        text: 'For one day in 2026–27, round trip or one way. Daily service depends on space. To ask for it, email the Director of Transportation with your dates.',
      },
      {
        icon: 'clock',
        title: 'Deposit for daily riders',
        value: '$200',
        text: 'Due in 2026–27 before a student is added to the daily bus list.',
      },
      {
        icon: 'clock',
        title: 'Round trip, monthly',
        value: '$90',
        text: 'The school also lists a monthly round-trip price beside its 2026–27 fares. Ask whether it is a payment plan or the price of one month.',
      },
      {
        icon: 'people',
        title: 'A second child',
        status: 'notStated',
        text: 'The school does not mention a lower price for a brother or sister.',
        question: 'Is there a lower bus fee for a second child?',
      },
      {
        icon: 'bolt',
        title: 'How it is billed',
        text: 'The Business Office adds the bus charge to your FACTS account, where the school bills families. For 2026–27, the school planned to add it at the end of August 2026. The charge matches the service you chose when you registered.',
      },
    ],
    note: 'The school says it added three new buses and real-time bus tracking, and that its bus fees changed as a result.',
    sources: [TRANSPORT, TUITION],
    verify: [
      'The Tuition and Fees page lists “Bus Service $0-$1,100”. The Transportation page is the specific one and carries the year, so the card prints its fares and Ask the School raises the difference. Financial Aid & Tuition prints both figures too.',
      'The fee table at the foot of the Transportation page prints “$1200 Roundtrip (Yearly)”, “$900 One Way (Yearly)”, “$90 Roundtrip (Monthly)”, “$20 Roundtrip (Daily)” and “$20 One Way (Daily)”. The table itself carries no year. The card’s $1,200 and the year are from the line above it, “2026-27 Roundtrip: $1,200 One-way: $900”.',
      'Not found: whether financial aid covers the bus, and a refund rule. Ask the School asks.',
    ],
  },

  signup: {
    headline:
      'Families register each student through BusRight. Registration for 2026–27 is closed, and the school’s pages do not say when it opens again.',
    entries: [
      {
        chip: { word: 'CLOSED' },
        title: 'Registration for 2026–27',
        text: 'Bus registration is closed for this school year. The school has not posted dates for next year.',
      },
      {
        chip: { word: 'EACH STUDENT' },
        title: 'One registration per student',
        text: 'Each student must be registered on their own.',
      },
      {
        chip: { word: 'BOTH WAYS' },
        title: 'Choose a morning stop and an afternoon stop',
        text: 'Choose both, even if your student rides one way. For the other direction, pick No Service Needed. The two stops may be on different routes.',
      },
      {
        chip: { word: 'TRACKING' },
        title: 'Follow the bus in BusRight',
        text: 'After you register, BusRight emails an invitation. It explains how to open your account and track your student’s bus in real time.',
      },
      {
        chip: { word: 'CONTACT' },
        title: 'Who to ask about the bus',
        text: 'Brelend Wiggins, Director of Transportation, bwiggins@southlakechristian.org.',
      },
      {
        chip: { word: 'DELAYS' },
        title: 'When weather delays or closes school',
        text: 'The school announces it by text alert, email, social media and its website. One thing it weighs is whether roads are safe for buses and cars.',
      },
    ],
    sources: [TRANSPORT, BUSRIGHT, LEADERSHIP, HANDBOOK, NEW_FAMILY],
  },

  carpool: {
    headline:
      'School buildings open at 7:15 am, and school starts at 8:00 am. Dismissal is at 2:30, 2:45 or 3:10 pm, by grade. Students in grades 11–12 may drive.',
    cells: [
      {
        icon: 'clock',
        title: 'Buildings open',
        value: '7:15 am',
        text: 'Students may not be dropped off before this time. School starts at 8:00 am in every grade.',
      },
      {
        icon: 'car',
        title: 'Morning drop-off, JK–grade 4',
        text: 'Drop off at the Upper School main entrance, by the flagpole. Children wait in the gym. Later in the morning, drop-off moves to the covered entrance at Hampton Hall.',
      },
      {
        icon: 'car',
        title: 'Morning drop-off, grades 5–12',
        text: 'Drop off at the Upper School main entrance. For grades 5–8, drop-off moves to the covered entrance at Hampton Hall after 7:50 am.',
      },
      {
        icon: 'clock',
        title: 'White group, JK–grade 2',
        value: '2:30 pm',
        text: 'Dismissal for junior kindergarten through grade 2. The colors name grade groups, not bus routes.',
      },
      {
        icon: 'clock',
        title: 'Gold group, grades 3–5',
        value: '2:45 pm',
        text: 'Dismissal for grades 3–5.',
      },
      {
        icon: 'clock',
        title: 'Blue group, grades 6–12',
        value: '3:10 pm',
        text: 'Dismissal for grades 6–12.',
      },
      {
        icon: 'people',
        title: 'Late Wait',
        text: 'In JK–grade 5, children who ride the bus, or who leave later with a parent or a sibling who drives, wait in their classrooms until they are dismissed. The school calls this Late Wait.',
      },
      {
        icon: 'car',
        title: 'Morning drop-off from Denver',
        text: 'In the morning, heading east on Highway 73, turn left into the first school entrance after the stadium, the Denver entrance. You may also turn left onto Hagers Ferry Road, then left into the third driveway, labeled Main Entrance. When you leave, you may not turn left onto Highway 73 from the Denver entrance.',
      },
      {
        icon: 'car',
        title: 'Coming from Huntersville',
        text: 'Heading west on Highway 73, turn right onto Hagers Ferry Road. Then turn left into the third driveway, labeled Main Entrance, and line up around the Upper School. This is the way in for both drop-off and pickup.',
      },
      {
        icon: 'pin',
        title: 'Denver pickup at 3:10 pm',
        text: 'At the 3:10 pm dismissal only, Denver car riders are picked up at the Denver entrance. Take the same Hagers Ferry Road turn, then leave the line near the football field.',
      },
      {
        icon: 'clock',
        title: 'Late pickup',
        value: '3:25 pm',
        text: 'JK–grade 6 students who are not picked up by this time go to After School Care. Students in grades 7–12 may wait in the pavilion.',
      },
      {
        icon: 'clock',
        title: 'Early pickup',
        value: '2:20 pm',
        text: 'The school asks parents not to request an early dismissal after this time, so it does not get in the way of the car line.',
      },
      {
        icon: 'car',
        title: 'Student drivers',
        text: 'Students in grades 11–12 may drive and park on campus. Each needs a valid North Carolina driver’s license, car insurance, a completed parking application and a parent’s permission on file.',
      },
      {
        icon: 'parking',
        title: 'Student parking rules',
        text: 'Students park only in their assigned spaces. They need the office’s permission to go to their cars during school hours. Breaking a rule may cost a week of parking, and repeated violations may end it for good.',
      },
      {
        icon: 'parking',
        title: 'Student parking fee',
        status: 'notStated',
        text: 'The handbook asks for a parking application. It does not mention a fee.',
        question: 'Does a student parking space cost anything?',
      },
      {
        icon: 'car',
        title: 'On campus',
        text: 'Do not park in the car line to pick up children. Drivers may not use cell phones while driving on campus. Visitors park in visitor spaces and check in at the building they are visiting.',
      },
    ],
    sources: [HANDBOOK, NEW_FAMILY, LOWER],
    verify: [
      'The handbook says JK–4 drop-off moves to Hampton Hall after 7:40 a.m., and the New Family Guide says after 7:30 a.m. The card prints no time, and Ask the School gives both.',
      'The handbook opens buildings “to all students at 7:15 a.m.” and has grades 5–8 arrive from 7:15. The Lower School page lists “Middle/Upper School (6-12) 7:45–8:00 AM”. The card prints 7:15 am as when buildings open and no arrival window for grades 5–12, and Ask the School gives both.',
      'The Middle School and Upper School pages give no arrival or dismissal directions (read 2026-12-27).',
      'After School prints the same three dismissal times and the 3:25 p.m. rule, and School at a Glance prints the times and the 8:00 start. Its cards also hold the after-school care pickup color cards, which are not repeated here.',
    ],
  },

  ask: {
    headline: 'Good questions to bring to a tour or an admissions call.',
    // The four NOT STATED questions come first (askQuestions()): the two about bus times,
    // then the second child and the student parking fee.
    questions: [
      'Is a round trip $1,200 for 2026–27, as the Transportation page says? The Tuition and Fees page lists Bus Service at $0 to $1,100.',
      'What is the $90 monthly round-trip price? Is it a way to pay the yearly fare, or the price of one month?',
      'When does bus registration open for next year? Is there a deadline, or a waitlist when a bus is full?',
      'Is there a late bus for students who stay after school for sports or activities?',
      'When does JK–grade 4 drop-off move to Hampton Hall? The handbook says after 7:40 am, and the New Family Guide says after 7:30 am.',
      'Which way should Denver families come in for the 2:30 pm and 2:45 pm dismissals?',
      'When may students in grades 6–12 arrive? The handbook says buildings open to all students at 7:15 am, but the Lower School page lists 7:45 to 8:00 am for grades 6–12.',
      'Where exactly does the Green Route stop at Discovery Place Kids and in the Beckett neighborhood?',
      'In the morning, do riders wait at Raymer Funeral Home or at CVS, and at Walgreens or at Jason’s Deli?',
      'Where do buses load and unload on campus, and who walks younger children to them?',
      'Do the buses run on early-dismissal days, and at what times?',
      'Can financial aid help with the bus fare? Is there a refund if a student stops riding, and is the $200 daily-rider deposit returned?',
      'What rules do riders follow on the bus?',
    ],
    asOf: 'December 27, 2026',
  },
}
