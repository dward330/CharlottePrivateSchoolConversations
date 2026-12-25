// Cannon School — Transportation & Carpool.
//
// Every fact is from the school's own pages and the documents they link to,
// read and re-verified 2026-12-24 in Claude in Chrome. The full record, every
// quote with its URL, the facts the school states two ways and the facts it does
// not state are in
// source-material/transportation/cannon/
//   Cannon School - Transportation & Carpool - Official Site Research.md
//
// The first school with `places`, the service-area map (plan `servicemap`): Cannon's
// public pages name the towns and some neighborhoods its buses serve, but keep stop
// places and times behind the My Cannon Portal login. The school gives no location for
// any of them, so each position is ours, from a public source. They are recorded, with
// how each was found, in
//   Cannon School - Transportation & Carpool - Place Locations.md
//
// User decisions, 2026-12-25: "Concord East/West" is one marker at Concord's town
// center, and Birkdale and The Point are the ones on the Lake Norman side.
//
// User decisions, 2026-12-24: print 14 bus routes (the homepage's figure, as
// School at a Glance does) and quote the Transportation page's "a dozen" in Ask
// the School; print the car-line rules with a note that their page was written
// for 2025–26, during construction, and leave out its temporary bus unloading
// spot.
//
// Kept out on purpose: the bus driver the Transportation page names, phone
// numbers, the bus and driving rules for visiting international students, driving
// directions, the drivers' license line, last year's fares and bus email address,
// and last year's handbooks. The one exception is the 2025–26 Middle School
// handbook's 3:15 rule, which Ask the School names with its year and asks about
// (user, 2026-12-24).
//
// The bus fares are also printed by Financial Aid & Tuition
// (src/data/financialAidReports.ts), the route count by School at a Glance, and
// the arrival and dismissal times by After School. They must match (registered in
// scripts/data_dependents.json).
//
// `colors` are the pair Cannon's Learning Support and School at a Glance sections
// use.

import type { Source } from '../../components/SourceRow.tsx'
import type { TransportPoint, TransportationProgram } from '../transportation.ts'

const BASE = 'https://www.cannonschool.org'
const src = (label: string, path: string): Source => ({
  label: `cannonschool.org — ${label}`,
  url: `${BASE}${path}`,
})

const BUS = src('Transportation', '/cannon-life/transportation')
const HOME = src('Homepage (fast facts)', '/')
const FAQ = src('Admission FAQs', '/admission/admission-faqs')
const TUITION = src('Tuition & Affordability (Bus Service)', '/admission/tuition-and-fees')
const AID = src('Financial Aid', '/admission/financial-aid')
const CONTACT = src('Contact Us', '/contact-us')
const HOURS = src('School Hours', '/academics/back-to-school-center/school-hours')
const CAR_LINE = src(
  'Morning Drop-off & Afternoon Dismissal',
  '/academics/back-to-school-center/morning-drop-off-afternoon-dismissal',
)
const WEATHER = src('Dismissal During Severe Weather', '/weather')

/* Where each place is: not the school's facts, so never in a card's own `sources`. */
const usgs = (id: number): Source => ({
  label: 'U.S. Geological Survey',
  url: `https://edits.nationalmap.gov/apps/gaz-domestic/public/summary/${id}`,
})
const meck = (name: string): Source => ({
  label: 'Mecklenburg County GIS',
  url: `https://meckgis.mecklenburgcountync.gov/server/rest/services/Subdivisions/MapServer/0/query?where=name%3D%27${encodeURIComponent(name)}%27&outFields=name%2Cunit_cnt&returnGeometry=false&f=html`,
})
const IREDELL: Source = {
  label: 'Iredell County GIS',
  url: 'https://maps.iredellcountync.gov/server/rest/services/Planning/Development_Activity_Countywide/MapServer/1/query?where=SD_Name%20LIKE%20%27THE%20POINT%25%27&outFields=SD_Name&returnDistinctValues=true&returnGeometry=false&f=html',
}
const CABARRUS: Source = {
  label: 'Cabarrus County GIS',
  url: 'https://location.cabarruscounty.us/arcgisservices/rest/services/opendata/MapServer/42/query?where=BusinessName%3D%27CANNON%20SCHOOL%27&outFields=con_cat_full%2CBusinessName&returnGeometry=false&f=html',
}
const OSM: Source = {
  label: '© OpenStreetMap contributors',
  url: 'https://www.openstreetmap.org/way/845811225',
}
const point = (lat: number, lon: number, is: TransportPoint['is'], source: Source): TransportPoint => ({
  lat,
  lon,
  is,
  source,
  lookedUp: '2026-12-25',
})

export const cannon: TransportationProgram = {
  colors: { brand: '#87212e', gold: '#e39e25' },
  lead: {
    strong:
      'Getting to school at Cannon: buses cover four counties and pick up at group stops called hubs, from Mooresville and Salisbury to Charlotte. An activity bus runs in each sports season.',
    muted:
      'Families register in the My Cannon Portal, and seats depend on space. The public pages give no deadline.',
  },
  stats: [
    {
      value: '14',
      label: 'bus routes',
      note: 'with nearly 40 hub stops',
    },
    {
      value: '$1,990',
      label: 'round trip, first child',
      note: '2026–27 fee; the school lists one price, with no zones',
    },
    {
      value: '$290',
      label: 'activity bus',
      note: 'per athletic season in 2026–27',
    },
    {
      value: '3:00 pm',
      label: 'pickup begins',
      note: 'for every division; 11:45 am on early-dismissal days',
    },
  ],

  compare: {
    busService: { status: 'yes', routes: 14 },
    roundTripFare: {
      status: 'year',
      low: { amount: '$1,990' },
      schoolYear: '2026–27',
    },
    lateBus: { status: 'notStated' },
    deadline: { status: 'notStated' },
  },

  routes: {
    headline:
      'Cannon runs 14 bus routes with nearly 40 group stops, called hubs. The public pages name the areas and some neighborhoods, but not the stop times.',
    places: {
      name: 'Where the buses go',
      campus: { name: 'Cannon School', at: point(35.40462, -80.67201, 'address', CABARRUS) },
      rows: [
        { name: 'Birkdale', onRoutes: true, at: point(35.43604, -80.88613, 'neighborhood', meck('BIRKDALE')) },
        { name: 'Charlotte', onRoutes: true, at: point(35.22709, -80.84313, 'town', usgs(1019610)) },
        { name: 'Concord East/West', onRoutes: true, at: point(35.40875, -80.57951, 'town', usgs(983424)), note: 'one marker, at the center of Concord' },
        { name: 'Davidson', onRoutes: true, at: point(35.4993, -80.84868, 'town', usgs(1019914)) },
        { name: 'Harrisburg', onRoutes: true, at: point(35.32375, -80.6559, 'town', usgs(1020631)) },
        { name: 'Highland Creek', onRoutes: true, hasStop: true, at: point(35.38551, -80.75749, 'neighborhood', OSM) },
        { name: 'Huntersville', onRoutes: true, at: point(35.41069, -80.84285, 'town', usgs(987260)) },
        { name: 'Mooresville', onRoutes: true, at: point(35.58486, -80.81007, 'town', usgs(990209)) },
        { name: 'North Stone', hasStop: true, at: point(35.43081, -80.824, 'neighborhood', meck('NORTHSTONE')) },
        { name: 'The Peninsula', onRoutes: true, hasStop: true, at: point(35.46956, -80.92015, 'neighborhood', meck('THE PENINSULA')) },
        { name: 'The Point', hasStop: true, at: point(35.53225, -80.92359, 'neighborhood', IREDELL) },
        { name: 'River Run', onRoutes: true, hasStop: true, at: point(35.4664, -80.79618, 'neighborhood', meck('RIVER RUN')) },
        { name: 'Salisbury', onRoutes: true, at: point(35.67097, -80.47423, 'town', usgs(994186)) },
        { name: 'Skybrook', hasStop: true, at: point(35.40746, -80.76784, 'neighborhood', meck('SKYBROOK')) },
      ],
      alt: 'Map of the places Cannon School’s bus routes reach. Most lie west and northwest of campus, toward Lake Norman. Salisbury is the farthest, to the northeast. Charlotte is to the southwest. The list with this map names every place.',
      more: 'The school also mentions stops in numerous other neighborhoods.',
      gap: {
        name: 'Stop places and times',
        status: 'notStated',
        text: 'Families see the hub stops after they log in to the My Cannon Portal.',
        question: 'Where are the hub stops, and what time does the bus reach each one?',
      },
    },
    note: 'A hub is a group stop. The school says hubs cut ride times and improve on-time arrivals.',
    sources: [BUS, HOME, FAQ],
    verify: [
      'The homepage says 14 bus routes; the Transportation page says “a dozen”. 14 is printed (user, 2026-12-24) and Ask the School quotes both.',
      'The map image on the Transportation page has eleven labels and includes Cornelius, which the page’s own list lacks. The FAQ names Cornelius as a pick-up area too.',
      'The FAQ also names University City as a pick-up area. The card follows the Transportation page’s list for areas, so neither is on the map.',
    ],
  },

  cost: {
    headline:
      'A round trip costs $1,990 for a first child and $1,890 for each sibling in 2026–27. Families who ride now and then pay $12.00 a ride, plus a $200 registration fee.',
    cells: [
      {
        icon: 'arrow',
        title: 'Round trip, first child',
        value: '$1,990',
        text: 'For 2026–27.',
      },
      {
        icon: 'people',
        title: 'Round trip, each sibling',
        value: '$1,890',
        text: 'For 2026–27.',
      },
      {
        icon: 'arrow',
        title: 'One way, first child',
        value: '$1,270',
        text: 'For 2026–27.',
      },
      {
        icon: 'people',
        title: 'One way, each sibling',
        value: '$1,200',
        text: 'For 2026–27.',
      },
      {
        icon: 'clock',
        title: 'Single drop-in ride',
        value: '$12.00',
        text: 'One way, in 2026–27, for students without a bus contract.',
      },
      {
        icon: 'people',
        title: 'Drop-in registration',
        value: '$200',
        text: 'New in 2026–27 for families who ride now and then. It holds a seat and is non-refundable.',
      },
      {
        icon: 'clock',
        title: 'Activity bus',
        value: '$290',
        text: 'Per athletic season in 2026–27: fall, winter or spring.',
      },
      {
        icon: 'people',
        title: 'Financial aid',
        text: 'Cannon’s financial aid does not cover the bus.',
      },
    ],
    sources: [BUS, TUITION, AID],
    verify: [
      'The fee table prints the $200 as a “one=time annual fee” (its own typing slip), so it reads as both one-time and yearly. Ask the School asks which.',
    ],
  },

  late: {
    headline:
      'An activity bus runs in the fall, winter and spring sports seasons for $290 a season. The public pages do not give its times or stops.',
    entries: [
      {
        chip: { word: 'ACTIVITY BUS' },
        title: 'Sold by the season',
        text: 'Fall, winter or spring, at $290 per athletic season in 2026–27.',
      },
      {
        chip: { word: 'MIDDLE SCHOOL' },
        title: 'Built around team practice',
        text: 'The activity bus is timed around Middle School sports practices.',
      },
    ],
    sources: [BUS, FAQ],
  },

  signup: {
    headline:
      'Families register for the bus in the My Cannon Portal, and seats depend on space. Bus contracts are billed in September and January.',
    entries: [
      {
        chip: { word: 'PORTAL' },
        title: 'Where to register',
        text: 'Log in to the My Cannon Portal to sign up, see the hub stops and read the bus policies.',
      },
      {
        chip: { word: 'SPACE' },
        title: 'Seats are limited',
        text: 'Bus seats are offered as space allows.',
      },
      {
        chip: { word: 'DROP-IN' },
        title: 'For families who ride now and then',
        text: 'Register and pay the $200 fee, which holds a seat. Each ride is then $12.00 one way.',
      },
      {
        chip: { word: 'NO CONTRACT' },
        title: 'Riding home with a friend',
        text: 'A student who rides without a contract is billed the drop-in rate.',
      },
      {
        chip: { when: 'September' },
        title: 'The first bus bill',
        text: 'Contracts are billed twice a year, in September and January. Drop-in rides go on the monthly statement.',
      },
      {
        chip: { word: 'CONTACT' },
        title: 'Who to ask about the bus',
        text: 'The Admission Office, admission@cannonschool.org. The school does not list a separate contact for the bus.',
      },
    ],
    sources: [BUS, TUITION, FAQ, CONTACT],
    verify: [
      'The Transportation page’s contact box reads “There are no constituents to display”, and the Careers page advertises for a Director of Transportation (2026-12-24). The FAQ sends families to the Admission Office.',
    ],
  },

  carpool: {
    headline:
      'Students may arrive from 7:30 am, and pickup begins at 3:00 pm. Parents who drive use the car line and stay in their cars.',
    cells: [
      {
        icon: 'clock',
        title: 'Earliest drop-off',
        value: '7:30 am',
        text: 'For every division.',
      },
      {
        icon: 'clock',
        title: 'When a student is late',
        text: 'From 8:10 am in Lower School, 8:05 am in Middle School and 8:11 am in Upper School.',
      },
      {
        icon: 'clock',
        title: 'Pickup',
        value: '3:00 pm',
        text: 'For every division. On early-dismissal days, pickup is at 11:45 am.',
      },
      {
        icon: 'clock',
        title: 'Joining the afternoon line',
        value: '2:30 pm',
        text: 'The school asks parents to arrive no earlier than this.',
      },
      {
        icon: 'car',
        title: 'Morning car line',
        text: 'Pull as far forward as staff direct and stay in the car. Children get out on the right side, and staff help those who need it.',
      },
      {
        icon: 'car',
        title: 'Afternoon car line',
        text: 'Put your name placard on the dashboard, then the green sheet on top once your children are in. Parents may not park and wait. Staff walk Lower School students to the car.',
      },
      {
        icon: 'pin',
        title: 'Finding the bus',
        text: 'Buses line up in a different order each day. Drivers stand outside to help students find the right one.',
      },
      {
        icon: 'people',
        title: 'Walking to Kings Crossing',
        text: 'Students are supervised at the crosswalk.',
      },
      {
        icon: 'bolt',
        title: 'Lightning hold',
        text: 'Dismissal stops during a lightning alert. The school tells families by email, phone and text. If traffic backs up, wait at the Dorton Park lot.',
      },
      {
        icon: 'parking',
        title: 'Student drivers',
        status: 'notStated',
        text: 'The public pages do not say which grades may drive, or whether a parking permit is needed.',
        question: 'Which grades may drive to school, and is a parking permit needed? If so, what does it cost?',
      },
    ],
    note: 'The car-line rules come from a page written for 2025–26, during construction that has since finished. Ask whether anything has changed.',
    sources: [HOURS, CAR_LINE, WEATHER, FAQ],
    verify: [
      'The drop-off page is live but its map and placard date from August 2025. It also gives a temporary bus unloading spot for the construction, which is left out here (user, 2026-12-24); Ask the School asks where buses unload now.',
      'The drop-off map prints 7:00–8:30 a.m. for morning drop-off; the School Hours page and the FAQ say 7:30 a.m.',
    ],
  },

  ask: {
    headline:
      'Good questions to bring to a tour or an admissions call.',
    questions: [
      'Your homepage says 14 bus routes, and your Transportation page says “a dozen.” How many run this year?',
      'Which hub is closest to south Charlotte? The homepage says stops reach “South Charlotte,” but the route list says only “Charlotte.”',
      'Is there a hub in Cornelius? The FAQ lists it as a pick-up area, but the Transportation page’s list does not.',
      'Is the $200 drop-in registration paid once or every year, and is it per child or per family?',
      'If my child rides home with a friend once, do we owe the $200 as well as the $12.00 ride?',
      'When does bus registration open and close, and is there a waitlist when a route is full?',
      'When does the activity bus leave, where does it stop, and may Upper School athletes ride it?',
      'Where do buses unload in the morning now that construction is finished? Has the car line changed too?',
      'How early can students be dropped off? The School Hours page says 7:30 am, and the drop-off map says 7:00 am.',
      'What time does the day start? The FAQ says 8:05 am. The School Hours page says 8:00 am for Lower and Middle School and 8:10 am for Upper School.',
      'The 2025–26 Middle School handbook says students are supervised until 3:15 pm, then sent to After School Care. Is that still the rule, is there a charge, and is it the same in every division?',
      'Who runs the bus program this year? The Transportation page lists no contact.',
      'How do families find out that a bus is running late?',
    ],
    asOf: 'December 24, 2026',
  },
}
