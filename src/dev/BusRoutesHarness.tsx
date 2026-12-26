// DEV-ONLY harness for the Bus Routes & Stops card (plan routelines). NEVER SHIPS:
// main.tsx imports this file only behind `import.meta.env.DEV`, so `vite build`
// drops it, and it is in no route list, sitemap or link.
//
// It renders the real card, with Ask the School under it, on invented schools whose
// routes no real school has yet:
//   /__dev/bus-routes/?fixture=edge      a six-stop route, a two-stop route, a stop
//                                        with no time, long names; the grid fits
//   /__dev/bus-routes/?fixture=no-order  two morning routes pass two stops in
//                                        opposite orders: route lines in both groups
//   /__dev/bus-routes/?fixture=eleven    11 stop columns: route lines
//   /__dev/bus-routes/?fixture=single    one route: no picker
//   /__dev/bus-routes/?fixture=small     one neighborhood stop and one campus: the
//                                        grid fits a phone, and there is no picker
// and the Day chart (plan daychart):
//   ?fixture=pickups            all four kinds of row, long names, and an area with
//                               two drop-off times
//   ?fixture=pickups-am         morning times only: one zone, the band on its right
//   ?fixture=pickups-pm         afternoon times only: one zone, the band on its left
//   ?fixture=pickups-long       two-hour windows: fewer times under the lines
//   ?fixture=pickups-two-stops  an area with two stops: two rows, counted once
// and the service-area map (plan servicemap):
//   ?fixture=places           all three marker kinds, long names, a place no source has
//                             and a name that could mean two places
//   ?fixture=places-one-kind  areas only: the legend has one marker
//   ?fixture=places-near      every place within 3 miles
//   ?fixture=places-far       one place 60 miles out
//   ?fixture=places-crowded   places too close for one scale: the list alone
// and the departure board (plan transportlatin):
//   ?fixture=departures            all row kinds, a shared group, a starred column, long
//                                  names, and an address in no form
//   ?fixture=departures-am         morning buses only: no line out of school
//   ?fixture=departures-pm         afternoon buses only: no line into school
//   ?fixture=departures-full       six times in each half, with 40-character stop names
//   ?fixture=departures-no-riders  no grades published: no picker
//   ?fixture=departures-few        two times in each half: the board fits a narrower card
// The card sits in the same containers the school page uses. `?lang=` works as on any
// page. Every name and time is made up.

import { TransportationCardBody } from '../components/Transportation.tsx'
import type {
  TransportDepartures,
  TransportPickupRow,
  TransportPlace,
  TransportPoint,
  TransportRoute,
  TransportRouteGroup,
  TransportRoutesCard,
  TransportStop,
  TransportStopPlace,
  TransportationProgram,
} from '../data/transportation.ts'

const PLACES: TransportStopPlace[] = [
  { id: 'maple', name: 'Maple Street Library' },
  { id: 'church', name: 'St. Example Presbyterian Church on Long Parkway Road' },
  { id: 'oak', name: 'Oak Park' },
  { id: 'river', name: 'River Road', alsoWritten: ['River Rd.'] },
  { id: 'north', name: 'North Campus', campus: true },
  { id: 'south', name: 'South Campus', campus: true },
]

/** `'oak'` is a stop with no published time; `'oak 7:05 am'` has one. */
function stop(text: string, places: TransportStopPlace[]): TransportStop {
  const [id, ...time] = text.split(' ')
  const name = places.find((p) => p.id === id)!.name
  return time.length ? { id, stop: name, time: time.join(' ') } : { id, stop: name, status: 'notStated' }
}

function route(name: string, stops: string[], places = PLACES): TransportRoute {
  return {
    name,
    stops: stops.map((s) => stop(s, places)),
    question: stops.some((s) => !s.includes(' ')) ? `What time does ${name} reach each stop?` : undefined,
  } as TransportRoute
}

const AM: TransportRouteGroup = {
  name: 'Morning routes',
  direction: 'am',
  columns: ['maple', 'church', 'oak', 'river', 'north', 'south'],
  rows: [
    route('Long Parkway and River Road express', [
      'maple 6:45 am',
      'church 7:00 am',
      'oak',
      'river 7:15 am',
      'north 7:35 am',
      'south 7:50 am',
    ]),
    route('Route B', ['river 7:20 am', 'south 7:50 am']),
    route('Route C', ['church 7:05 am', 'oak', 'north 7:40 am']),
  ],
}
const PM: TransportRouteGroup = {
  name: 'Afternoon routes',
  direction: 'pm',
  columns: ['south', 'river', 'maple'],
  rows: [route('Route D', ['south 3:20 pm', 'river 3:40 pm', 'maple 4:05 pm'])],
}

const ELEVEN: TransportStopPlace[] = [
  ...Array.from({ length: 10 }, (_, i) => ({ id: `s${i + 1}`, name: `Stop ${i + 1}` })),
  { id: 'main', name: 'Main Campus', campus: true },
]
const SMALL: TransportStopPlace[] = [PLACES[2], PLACES[4]]

const FIXTURES: Record<string, { stops: TransportStopPlace[]; groups: TransportRouteGroup[] }> = {
  edge: { stops: PLACES, groups: [AM, PM] },
  'no-order': {
    stops: PLACES,
    groups: [
      {
        ...AM,
        columns: null,
        rows: [
          route('Route A', ['maple 6:50 am', 'oak 7:05 am', 'north 7:30 am']),
          route('Route B', ['oak 6:55 am', 'maple 7:10 am', 'south 7:40 am']),
        ],
      },
      PM,
    ],
  },
  eleven: {
    stops: ELEVEN,
    groups: [
      {
        ...AM,
        columns: ELEVEN.map((p) => p.id),
        rows: [
          route('Route A', ['s1 6:30 am', 's2 6:35 am', 's3 6:40 am', 's4 6:45 am', 's5 6:50 am', 'main 7:30 am'], ELEVEN),
          route('Route B', ['s6 6:30 am', 's7 6:35 am', 's8 6:40 am', 's9 6:45 am', 's10 6:50 am', 'main 7:35 am'], ELEVEN),
        ],
      },
    ],
  },
  single: { stops: PLACES, groups: [{ ...AM, columns: ['river', 'south'], rows: [AM.rows[1]] }] },
  small: {
    stops: SMALL,
    groups: [
      {
        ...AM,
        columns: ['oak', 'north'],
        rows: [route('Route A', ['oak 7:05 am', 'north 7:40 am']), route('Route B', ['oak 7:25 am', 'north 7:55 am'])],
      },
    ],
  },
}

const PICKUP_ROWS: Record<string, TransportPickupRow[]> = {
  pickups: [
    { area: 'Oak Park', stop: 'Oak Park Library', pickup: '6:40 am', dropoffs: ['4:00 pm'] },
    {
      area: 'North Example and Upper Long Parkway',
      stop: 'St. Example Presbyterian Church and Community Center on Long Parkway Road',
      detail: 'Behind the building, at the corner of Long Parkway Road and Second Example Avenue.',
      pickup: '6:50 am',
      dropoffs: ['3:40 pm', '3:55 pm'],
      note: 'The first time is for the church and the second is for the community center.',
    },
    {
      area: 'River Road',
      stop: 'River Road Market',
      pickup: '6:55 am',
      afternoon: 'askSchool',
      note: 'The sign-up form and the bus page give two answers.',
    },
    {
      area: 'Maple',
      stop: 'Maple Street Pool',
      detail: 'By the gate.',
      pickup: '7:05 am',
      afternoon: 'morningOnly',
      note: 'In the afternoon, riders get off at Oak Park.',
    },
  ],
  'pickups-am': [
    { area: 'Oak Park', stop: 'Oak Park Library', pickup: '6:50 am' },
    { area: 'Maple', stop: 'Maple Street Pool', detail: 'By the gate.', pickup: '7:15 am' },
  ],
  'pickups-pm': [
    { area: 'Oak Park', stop: 'Oak Park Library', dropoffs: ['3:20 pm'] },
    { area: 'Maple', stop: 'Maple Street Pool', detail: 'By the gate.', dropoffs: ['3:30 pm', '3:45 pm'] },
  ],
  'pickups-long': [
    { area: 'Oak Park', stop: 'Oak Park Library', pickup: '6:00 am', dropoffs: ['3:15 pm'] },
    { area: 'Maple', stop: 'Maple Street Pool', pickup: '7:05 am', dropoffs: ['3:30 pm', '4:20 pm'] },
    { area: 'River Road', stop: 'River Road Market', pickup: '8:00 am', dropoffs: ['5:15 pm'] },
  ],
  'pickups-two-stops': [
    { area: 'Maple', stop: 'Maple Street Pool', pickup: '7:00 am', dropoffs: ['3:50 pm'] },
    { area: 'Maple', stop: 'Second Maple Church', pickup: '7:10 am', dropoffs: ['3:40 pm'] },
    { area: 'Oak Park', stop: 'Oak Park Library', pickup: '7:20 am', dropoffs: ['3:30 pm'] },
  ],
}

const CAMPUS = { lat: 35.2, lon: -80.8 }
/** A point so many miles east and north of the invented campus. */
const at = (east: number, north: number, is: TransportPoint['is'] = 'town'): TransportPoint => ({
  lat: CAMPUS.lat + north / 69.09,
  lon: CAMPUS.lon + east / (69.09 * Math.cos((CAMPUS.lat * Math.PI) / 180)),
  is,
  source: { label: 'An invented gazetteer', url: 'https://example.com/' },
  lookedUp: '2026-12-01',
})
const PLACE_ROWS: Record<string, TransportPlace[]> = {
  places: [
    { name: 'Alder Creek', onRoutes: true, hasStop: true, at: at(-6, 2, 'neighborhood') },
    { name: 'Birch', onRoutes: true, at: at(-9, 7), note: 'one marker, at the center of Birch' },
    { name: 'Cedar and Upper Example Crossing', onRoutes: true, at: at(7, 9) },
    { name: 'The Dogwoods', hasStop: true, unplaced: 'notFound' },
    { name: 'Elm Park', onRoutes: true, hasStop: true, unplaced: 'ambiguous' },
    { name: 'Fir', onRoutes: true, at: at(3, -5) },
    { name: 'The Glen at Example Lake', hasStop: true, at: at(-7, -8, 'neighborhood') },
    { name: 'Hazel', hasStop: true, at: at(-5, 4.4, 'neighborhood') },
  ],
  'places-one-kind': [
    { name: 'Alder Creek', onRoutes: true, at: at(-6, 2) },
    { name: 'Birch', onRoutes: true, at: at(4, 7) },
    { name: 'Cedar', onRoutes: true, at: at(5, -6) },
  ],
  'places-near': [
    { name: 'Alder Creek', onRoutes: true, at: at(-2, 0.6) },
    { name: 'Birch', onRoutes: true, at: at(1.4, 2.6) },
    { name: 'Cedar', hasStop: true, at: at(0.7, -1.9, 'neighborhood') },
    { name: 'Dogwood Hills', onRoutes: true, hasStop: true, at: at(-1.2, 1.6, 'neighborhood') },
  ],
  'places-far': [
    { name: 'Alder Creek', onRoutes: true, at: at(-9, 3) },
    { name: 'Birch', onRoutes: true, at: at(12, 58.8) },
    { name: 'Cedar', hasStop: true, at: at(8, -9, 'neighborhood') },
    { name: 'Dogwood Hills', onRoutes: true, hasStop: true, at: at(-11, 14, 'neighborhood') },
  ],
  'places-crowded': [
    { name: 'Alder Creek', onRoutes: true, at: at(-9, 3) },
    { name: 'Birch', onRoutes: true, at: at(12, 58.8) },
    { name: 'Cedar', onRoutes: true, at: at(-9.2, 3) },
  ],
}

const ARRIVALS: TransportDepartures['arrivals'] = {
  status: 'notStated',
  question: 'What time does each bus reach school, and what time does it reach each stop?',
}
const RIDERS = [
  { id: 'lower', name: 'Lower School, K–5' },
  { id: 'upper', name: 'Upper School, 6–12' },
]
const FULL_AM = ['6:30 am', '6:40 am', '6:50 am', '7:00 am', '7:10 am', '7:20 am']
const FULL_PM = ['1:30 pm', '3:05 pm', '3:20 pm', '4:30 pm', '5:30 pm', '6:00 pm']
const DEPARTURES: Record<string, TransportDepartures> = {
  departures: {
    riders: RIDERS,
    leavesSchool: [
      { id: 'd1', time: '2:50 pm', grades: 'K–5', kind: 'dismissal', riders: ['lower'] },
      { id: 'd2', time: '3:10 pm', grades: 'K–5', kind: 'dismissal', riders: ['lower'] },
      { id: 'd3', time: '3:25 pm', grades: '6–12', kind: 'dismissal', riders: ['lower', 'upper'], starred: true },
      { id: 'a1', time: '4:40 pm', grades: 'K–5', kind: 'activity', riders: ['lower'] },
      { id: 'a2', time: '5:40 pm', grades: '6–12', kind: 'activity', riders: ['upper'] },
      { id: 'a3', time: '6:10 pm', grades: '6–12', kind: 'activity', riders: ['upper'] },
    ],
    groups: [
      {
        name: 'Stops with a morning bus',
        note: 'A note can sit under any group.',
        rows: [
          { route: '7', stop: 'Oak Park', address: '100 Oak Park Dr.', mornings: [{ time: '6:50 am' }], afternoons: ['d1', 'd2', 'd3', 'a1', 'a2', 'a3'] },
          {
            route: '112',
            stop: 'St. Example Presbyterian Church and Community Center on Long Parkway',
            address: '12345 Long Example Parkway Road Extension, Suite 200, Exampleville',
            mornings: [
              { time: '7:00 am', grades: 'K–5', riders: ['lower'] },
              { time: '7:20 am', grades: '6–12', riders: ['upper'] },
            ],
            afternoons: ['d3'],
          },
          { route: '3', stop: 'River Road', detail: 'Morning stop. The school gives no address.', mornings: [{ time: '7:10 am' }], afternoons: [] },
        ],
      },
      {
        name: 'Afternoon-only stops',
        rows: [{ route: '3', stop: 'River Road', address: '20 River Rd.', detail: 'Afternoon stop', mornings: [], afternoons: ['a1', 'a2'] }],
      },
      {
        name: 'Walk-up stops',
        shared: true,
        note: 'Drivers may not stop here.',
        rows: [
          { route: '8', stop: 'Maple', address: '1 Maple St.', mornings: [], afternoons: ['d2', 'd3'] },
          { route: '9', stop: 'Birch', address: '2 Birch St.', mornings: [], afternoons: ['d2', 'd3'] },
        ],
      },
    ],
    starNote: '* The 3:25 pm buses also take Lower School riders who wait for a sibling.',
    arrivals: ARRIVALS,
  },
  'departures-am': {
    riders: RIDERS,
    leavesSchool: [],
    groups: [
      {
        name: 'Morning stops',
        rows: [
          { route: '1', stop: 'Oak Park', address: '100 Oak Park Dr.', mornings: [{ time: '6:50 am', grades: 'K–5', riders: ['lower'] }], afternoons: [] },
          { route: '2', stop: 'Maple', address: '1 Maple St.', mornings: [{ time: '7:05 am', grades: '6–12', riders: ['upper'] }], afternoons: [] },
          { route: '3', stop: 'River Road', address: '20 River Rd.', mornings: [{ time: '7:20 am' }], afternoons: [] },
        ],
      },
    ],
    arrivals: ARRIVALS,
  },
  'departures-pm': {
    riders: RIDERS,
    leavesSchool: [
      { id: 'd1', time: '2:50 pm', grades: 'K–5', kind: 'dismissal', riders: ['lower'] },
      { id: 'd2', time: '3:10 pm', kind: 'dismissal' },
      { id: 'd3', time: '3:25 pm', grades: '6–12', kind: 'dismissal', riders: ['upper'] },
    ],
    groups: [
      {
        name: 'Afternoon stops',
        rows: [
          { route: '1', stop: 'Oak Park', address: '100 Oak Park Dr.', mornings: [], afternoons: ['d1', 'd2'] },
          { route: '2', stop: 'Maple', address: '1 Maple St.', mornings: [], afternoons: ['d2', 'd3'] },
        ],
      },
    ],
    arrivals: ARRIVALS,
  },
  'departures-full': {
    riders: RIDERS,
    leavesSchool: FULL_PM.map((time, i) => ({
      id: `p${i}`,
      time,
      grades: i % 2 ? '6–12' : 'K–5',
      kind: i < 3 ? 'dismissal' : 'activity',
      riders: [i % 2 ? 'upper' : 'lower'],
    })),
    groups: [
      {
        name: 'Every bus',
        rows: ['Aaaaa Example Methodist Church on Oak St.', 'Bbbbb Example Community Center Pool Gate'].map((stop, r) => ({
          route: String(r + 1),
          stop,
          address: `${r + 1} Example Rd.`,
          mornings: FULL_AM.map((time, i) => ({ time, grades: i % 2 ? '6–12' : 'K–5', riders: [i % 2 ? 'upper' : 'lower'] })),
          afternoons: FULL_PM.map((_, i) => `p${i}`),
        })),
      },
    ],
    arrivals: ARRIVALS,
  },
  'departures-no-riders': {
    leavesSchool: [
      { id: 'd1', time: '3:10 pm', kind: 'dismissal' },
      { id: 'd2', time: '3:25 pm', kind: 'dismissal' },
      { id: 'd3', time: '3:40 pm', kind: 'dismissal' },
    ],
    groups: [
      {
        name: 'Stops',
        rows: [
          { route: '1', stop: 'Oak Park', address: '100 Oak Park Dr.', mornings: [{ time: '6:50 am' }], afternoons: ['d1'] },
          { route: '2', stop: 'Maple', address: '1 Maple St.', mornings: [{ time: '7:05 am' }], afternoons: ['d2'] },
          { route: '3', stop: 'River Road', address: '20 River Rd.', mornings: [{ time: '7:20 am' }], afternoons: ['d3'] },
        ],
      },
    ],
    arrivals: ARRIVALS,
  },
  'departures-few': {
    riders: RIDERS,
    leavesSchool: [
      { id: 'd1', time: '3:10 pm', grades: 'K–12', kind: 'dismissal', riders: ['lower', 'upper'] },
      { id: 'a1', time: '5:30 pm', grades: '6–12', kind: 'activity', riders: ['upper'] },
    ],
    groups: [
      {
        name: 'Stops',
        rows: [
          { route: '1', stop: 'Oak Park', address: '100 Oak Park Dr.', mornings: [{ time: '6:50 am' }], afternoons: ['d1', 'a1'] },
          { route: '2', stop: 'Maple', address: '1 Maple St.', mornings: [{ time: '7:05 am' }], afternoons: ['d1'] },
        ],
      },
    ],
    arrivals: ARRIVALS,
  },
}

const routesOf = (key: string): Partial<TransportRoutesCard> => {
  if (DEPARTURES[key]) return { departures: DEPARTURES[key] }
  if (PLACE_ROWS[key]) return placesOf(PLACE_ROWS[key])
  return PICKUP_ROWS[key]
    ? {
        pickups: {
          name: 'Pickup areas and times',
          rows: PICKUP_ROWS[key],
          schoolTimes: { status: 'notStated', question: 'When does each bus reach school, and when does it leave?' },
        },
      }
    : (FIXTURES[key] ?? FIXTURES.edge)
}

const placesOf = (rows: TransportPlace[]): Partial<TransportRoutesCard> => ({
  places: {
    name: 'Where the buses go',
    campus: { name: 'Example Preparatory School', at: { ...at(0, 0), is: 'address' } },
    rows,
    alt: 'Map of invented places around an invented campus. The list with this map names every place.',
    more: 'The school also mentions stops in other neighborhoods.',
    gap: {
      name: 'Stop places and times',
      status: 'notStated',
      text: 'Families see the stops after they log in.',
      question: 'Where are the stops, and what time does the bus reach each one?',
    },
  },
})

const program = (routes: Partial<TransportRoutesCard>): TransportationProgram => ({
  colors: { brand: '#1d4ed8', gold: '#f59e0b' },
  lead: { strong: '' },
  stats: [],
  compare: {
    busService: { status: 'notStated' },
    roundTripFare: { status: 'notStated' },
    lateBus: { status: 'notStated' },
    deadline: { status: 'notStated' },
  },
  routes: { headline: '', ...routes, note: 'Every name and time here is an invented example.', sources: [{ label: 'An invented school page', url: 'https://example.com/school' }] },
  ask: { headline: '', questions: ['An ordinary question comes after the gaps.'], asOf: 'today' },
})

export default function BusRoutesHarness() {
  const key = new URLSearchParams(window.location.search).get('fixture') ?? 'edge'
  const p = program(routesOf(key))
  const vars = { '--brand': p.colors.brand, '--ls-gold': p.colors.gold } as React.CSSProperties
  return (
    <div className="app">
      <main>
        <div className="page school-page" style={vars}>
          <div className="dossier-layout">
            <aside className="dossier-nav" />
            <main className="dossier-main">
              <section id="topic-transportation" className="topic-section ls-section" style={vars}>
                <div className="note-cards">
                  {(['routes', 'ask'] as const).map((k) => (
                    <details
                      key={k}
                      open
                      data-card={`transportation:${k}`}
                      className="note-card note-card-report note-card-ls note-card-wide"
                    >
                      <summary>
                        <span className="note-card-head">
                          <span className="topic-title">{k}</span>
                        </span>
                      </summary>
                      <div className="note-card-body">
                        <TransportationCardBody program={p} cardKey={k} />
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            </main>
          </div>
        </div>
      </main>
    </div>
  )
}
