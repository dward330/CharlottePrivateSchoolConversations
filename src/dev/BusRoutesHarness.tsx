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
// The card sits in the same containers the school page uses. `?lang=` works as on any
// page. Every name and time is made up.

import { TransportationCardBody } from '../components/Transportation.tsx'
import type {
  TransportPickupRow,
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

const routesOf = (key: string): Partial<TransportRoutesCard> =>
  PICKUP_ROWS[key]
    ? {
        pickups: {
          name: 'Pickup areas and times',
          rows: PICKUP_ROWS[key],
          schoolTimes: { status: 'notStated', question: 'When does each bus reach school, and when does it leave?' },
        },
      }
    : (FIXTURES[key] ?? FIXTURES.edge)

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
  routes: { headline: '', ...routes, note: 'Every name and time here is an invented example.', sources: [] },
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
