// Structured data for the "Transportation & Carpool" research area — how a
// child gets to this school and home again. Six cards in a fixed order: bus
// routes and stops, what the bus costs, the shuttle and late bus, signing up,
// carpool, parking and driving, then Ask the School. Every card is optional per
// school, and a card with zero items is omitted.
//
// From the design project page "Transportation & Carpool Section" (approved by
// the user 2026-12-23, plan `transportccd`), built first for Charlotte Country
// Day. It reuses the Learning Support and School at a Glance card vocabulary
// (`ls-*`, `sg-fig`, `sg-year`); its only classes of its own are the `rv-*` routes
// graphic (plan `routelines`), the `pv-*` Day chart (plan `daychart`), the `sa-*`
// service-area map (plan `servicemap`) and the `dp-*` departure board (plan `transportlatin`).
// The section sits directly after After School. It is off Compare
// (COMPARE_DEFERRED_TOPICS) until its rows get their own plan, and out of the
// /add-school area floor (FLOOR_EXCLUDED_AREAS): a school may publish nothing on
// getting to school.
//
// The rules that shape every type below (see ./transportation/README.md):
//
//  - ONLY THE SCHOOL'S OWN LIVE PAGES ARE EVIDENCE, and documents those pages
//    link to. Local press is a lead, never a source. The one exception is a MAP
//    POSITION: a school names places and gives no location, so a public gazetteer or
//    map dataset says where each one is, and the card lists those sources apart.
//  - A GAP IS SHOWN, NEVER BLANK, AND IS ALSO A QUESTION. A cell for something
//    the pages do not state is `status: 'notStated'`, and its type requires the
//    `question` a parent would ask. askQuestions() puts those questions first in
//    Ask the School, so a gap has one copy of its question to translate.
//  - A CONTRADICTION BETWEEN THE SCHOOL'S OWN PAGES IS A QUESTION, never ours
//    to resolve. No figure is printed when two pages give two and neither is
//    clearly the specific one.
//  - A ROUTE'S STOPS ARE AN ORDERED LIST, in the order the school's schedule gives
//    them. The component draws them as a stop grid or as route lines, from the
//    card's own width (./transportationRoutes.ts). `stops` on the card lists each
//    place once; a route's stop points to it by `id` and keeps the school's own
//    spelling on that route.
//  - A STOP WITH NO PUBLISHED TIME is `status: 'notStated'`, never an estimate, and
//    its route carries the `question`.
//  - WHAT THE SCHOOL PUBLISHES PICKS THE ROUTES CARD'S SHAPE. Stops in order use
//    `groups`, each untimed stop `status: 'notStated'`. Pickup points with times but
//    no order use `pickups`, the Day chart (Providence Day). Place names with no
//    order and no times use `places`, the service-area map and its list (Cannon). Times
//    a bus LEAVES a stop or LEAVES school, with no arrival times and mostly one stop a
//    route, use `departures`, the departure board (Charlotte Latin).
//  - THE DAY CHART NEVER SHOWS A TIME AT SCHOOL OR A RIDE LENGTH, and its rows say
//    nothing about which stops share a bus.
//  - THE DEPARTURE BOARD NEVER SHOWS AN ARRIVAL: not when a morning bus reaches school,
//    not when an afternoon bus reaches a stop. Both are NOT STATED on it.
//  - A PLACE'S POSITION IS LOOKED UP, NEVER ESTIMATED. One that cannot be found, or
//    whose name could mean two places, is `unplaced`: in the list, off the map. The map
//    shows no stop, no route and no ride time.
//  - FIGURES ARE COPIED CHAR-FOR-CHAR from the school's page, and a fare always
//    states its school year.
//  - NO CROSS-SCHOOL COMPARISONS, no student and no bus driver named.
//  - RESEARCH BOOKKEEPING goes in `verify` only, which renders on the dev
//    server alone.
//  - NO STANDING APPROVAL. More or fewer routes, cells, entries and questions
//    are data. A new card, layout, icon or stat pattern is a proposal page in
//    the design project, and it waits for the user.

import type { Source } from '../components/SourceRow.tsx'

/* ------------------------------------------------------------------ types -- */

/**
 * The icon beside a grid cell's title, from the design: a map pin, an arrow, two
 * heads, a car, a lightning bolt, a parking sign, a clock. A new icon is a
 * design change: draw it in the design project first.
 */
export type TransportIcon = 'pin' | 'arrow' | 'people' | 'car' | 'bolt' | 'parking' | 'clock'

/** The section lead: a bold sentence, then a muted follow-on. */
export type TransportLead = {
  strong: string
  muted?: string
}

/** One stat tile. Its value is also printed on a card, char-for-char. */
export type TransportStat = {
  value: string
  label: string
  note?: string
}

/**
 * A place buses stop. The list on the routes card holds each place once, and its
 * order is the order of the "Your stop" picker. `name` is the picker's chip and the
 * grid's column header: a proper noun, never translated. `alsoWritten` holds any
 * other spelling a route's schedule uses ("Cornwell" for Cornwell Center).
 */
export type TransportStopPlace = {
  id: string
  name: string
  campus?: true
  alsoWritten?: string[]
}

/**
 * One stop on a route. `id` is the place's id and `stop` the name as this route's
 * schedule writes it, never translated; `time` is prose.
 */
export type TransportTimedStop = {
  id: string
  stop: string
  time: string
  status?: never
}

/** A stop the school names with no time: a NOT STATED chip where the time goes. */
export type TransportUntimedStop = {
  id: string
  stop: string
  time?: never
  status: 'notStated'
}

export type TransportStop = TransportTimedStop | TransportUntimedStop

/** One route: its name and its stops, in the order the bus makes them. */
export type TransportTimedRoute = {
  name: string
  stops: TransportTimedStop[]
  question?: never
}

/** A route with a stop that has no time. Its question opens Ask the School. */
export type TransportGapRoute = {
  name: string
  stops: TransportStop[]
  question: string
}

export type TransportRoute = TransportTimedRoute | TransportGapRoute

/**
 * A run of routes in one direction. The group name is the school's own term.
 * `columns` is the stop grid's column order: the ids of the stops this group
 * serves, in an order every route follows left to right, or null when no order
 * works for every route. check:transportation proves both.
 */
export type TransportRouteGroup = {
  name: string
  direction: 'am' | 'pm'
  columns: string[] | null
  rows: TransportRoute[]
}

/**
 * Where a place is: OURS, not the school's, from a public source and never an estimate.
 * `is` says what the point marks. `source` names the dataset and links to the record
 * itself. `lookedUp` is the ISO date it was read.
 */
export type TransportPoint = {
  lat: number
  lon: number
  is: 'address' | 'town' | 'neighborhood'
  source: Source
  lookedUp: string
}

/**
 * A place with a marker on the map. `name` is exactly as the school writes it, never
 * translated. `onRoutes`: the school lists it as an area on the bus routes. `hasStop`: it
 * lists it as a neighborhood with a stop. At least one is true, and a place on both lists
 * is one row with both. `note` is about the marker, so it shows only beside the map.
 */
export type TransportPlacedPlace = {
  name: string
  onRoutes?: true
  hasStop?: true
  at: TransportPoint
  note?: string
  unplaced?: never
}

/** A place that is not on the map: no source has it, or its name could mean two places. */
export type TransportUnplacedPlace = {
  name: string
  onRoutes?: true
  hasStop?: true
  at?: never
  note?: never
  unplaced: 'notFound' | 'ambiguous'
}

export type TransportPlace = TransportPlacedPlace | TransportUnplacedPlace

/** What the school's pages leave out: a NOT STATED box, and a question for Ask the School. */
export type TransportPlacesGap = {
  name: string
  text: string
  status: 'notStated'
  question: string
}

/** The campus: the school's name as the map prints it, and its published address. */
export type TransportCampus = {
  name: string
  at: TransportPoint
}

/**
 * The service-area map and its list. `rows` holds every place the school names, once
 * each, in alphabetical order ignoring a leading "The". `alt` is the map's text
 * alternative: the pattern it shows, in a sentence or two. `more` is the school's own
 * remark about places it does not name.
 */
export type TransportPlaces = {
  name: string
  campus: TransportCampus
  rows: TransportPlace[]
  alt: string
  more?: string
  gap: TransportPlacesGap
}

/**
 * One pickup point on the Day chart: when the bus stops there, never which bus or in
 * what order. `area` and `stop` are proper nouns, never translated; `detail` says
 * where exactly the bus stops. `pickup` is a morning time and `dropoffs` the afternoon
 * times, earliest first. `afternoon` replaces `dropoffs` when there is no plain
 * afternoon time: the stop is `morningOnly`, or the school's own pages disagree
 * (`askSchool`: type no `dropoffs`; the `note` may give the disputed time beside the
 * page that contradicts it, and Ask the School quotes both). A row with
 * `afternoon` has a `note` that explains it.
 */
export type TransportPickupRow = {
  area: string
  stop: string
  detail?: string
  pickup?: string
  dropoffs?: string[]
  afternoon?: 'morningOnly' | 'askSchool'
  note?: string
}

/**
 * When buses reach the school and leave it. No school with this layout says so: the
 * chart's middle band is NOT STATED, and the question opens Ask the School.
 */
export type TransportSchoolTimes = {
  status: 'notStated'
  question: string
}

/** The Day chart: one row per pickup point, earliest pickup first. */
export type TransportPickups = {
  name: string
  rows: TransportPickupRow[]
  schoolTimes: TransportSchoolTimes
}

/** A group of grades the "Your rider" picker offers. `name` is the button: 'Lower School, TK–5'. */
export type TransportRider = {
  id: string
  name: string
}

/**
 * One column of buses leaving school. `riders` are the picker ids that may take it, given
 * with `grades` or not at all: a column with neither stays lit for every rider. `starred`
 * puts a * by the grades, and `starNote` explains it. `grades` is never translated.
 */
export type TransportSchoolDeparture = {
  id: string
  time: string
  grades?: string
  kind: 'dismissal' | 'activity'
  riders?: string[]
  starred?: true
}

/** When a bus leaves a stop in the morning. `grades` and `riders` only when the school limits it. */
export type TransportStopDeparture = {
  time: string
  grades?: string
  riders?: string[]
}

/**
 * One stop on the departure board. `route`, `stop` and `address` are the school's own,
 * never translated. `detail` is ours: which stop it is, or where, when an address alone
 * does not say. `afternoons` holds ids from `leavesSchool`, in column order.
 */
export type TransportDepartureStop = {
  route: string
  stop: string
  address?: string
  detail?: string
  mornings: TransportStopDeparture[]
  afternoons: string[]
}

/**
 * A run of stops under one heading. `shared`: every stop has the same buses, so the board
 * draws one line and lists the stops as tiles. Its badge is a walking figure, so `shared`
 * is for walk-up stops alone; any other shared group is a design change.
 */
export type TransportDepartureGroup = {
  name: string
  shared?: true
  note?: string
  rows: TransportDepartureStop[]
}

/** When a bus reaches school, or reaches a stop. This layout exists because no page says. */
export type TransportArrivals = {
  status: 'notStated'
  question: string
}

/**
 * The departure board: when a bus leaves each stop in the morning, and when buses leave
 * school for it. `leavesSchool` runs in column order, dismissal columns first. `riders`
 * is left out by a school that publishes no grades.
 */
export type TransportDepartures = {
  riders?: TransportRider[]
  leavesSchool: TransportSchoolDeparture[]
  groups: TransportDepartureGroup[]
  starNote?: string
  arrivals: TransportArrivals
}

/** A grid cell with a published fact. `value` is the figure, when there is one. */
export type TransportFactCell = {
  icon: TransportIcon
  title: string
  value?: string
  text: string
  status?: never
  question?: never
}

/**
 * A grid cell for something the school's pages do not state. It renders a
 * dashed NOT STATED chip where the figure would be, and its question opens Ask
 * the School.
 */
export type TransportGapCell = {
  icon: TransportIcon
  title: string
  value?: never
  text: string
  status: 'notStated'
  question: string
}

/** A grid cell: a published fact, or a gap with its question. */
export type TransportCell = TransportFactCell | TransportGapCell

/** A time or date chip (`5:15 pm`, `June 5`), as the school prints it. */
export type TransportWhenChip = {
  when: string
  word?: never
}

/** A word chip in the school's own terms (`PASS`, `DELAYS`). Data, not chrome. */
export type TransportWordChip = {
  word: string
  when?: never
}

/** The chip beside an entry: a time or date, or a word. */
export type TransportChip = TransportWhenChip | TransportWordChip

/** One chip + title + text row. */
export type TransportEntry = {
  chip: TransportChip
  title: string
  text: string
}

/**
 * Every card but Ask carries `headline` (the teaser under the card title),
 * `sources` and an optional `verify` (research bookkeeping: dev server only).
 * The fields are written out on each card type, never shared through an
 * intersection: `gen_data_schema.mjs` reads `export type X = { … }` as text.
 *
 * The routes card holds one of four: `groups` (routes with their stops in order),
 * `pickups` (the Day chart, for pickup points with times and no order), `places` (the
 * service-area map, for place names alone) or `departures` (the departure board, for times
 * buses leave a stop or leave school). The check fails a card with none of them, or with
 * two. A card with `groups` also lists its `stops`, once each.
 */
export type TransportRoutesCard = {
  headline: string
  stops?: TransportStopPlace[]
  groups?: TransportRouteGroup[]
  pickups?: TransportPickups
  places?: TransportPlaces
  departures?: TransportDepartures
  note?: string
  sources: Source[]
  verify?: string[]
}

export type TransportGridCard = {
  headline: string
  cells: TransportCell[]
  note?: string
  sources: Source[]
  verify?: string[]
}

export type TransportEntriesCard = {
  headline: string
  entries: TransportEntry[]
  note?: string
  sources: Source[]
  verify?: string[]
}

/**
 * Ask the School. `questions` holds the questions that are NOT a gap cell's
 * own: contradictions and anything else the pages leave open. The page shows
 * askQuestions(program), which puts the gap questions first.
 */
export type TransportAskCard = {
  headline: string
  questions: string[]
  asOf: string
  verify?: string[]
}

/* The four Compare values. UNRENDERED ON PURPOSE: the area is off Compare until
   its rows get their own plan, and these wait for it. Never translated (pinned
   out of the prose extractor). check:transportation holds each one to a card. */

export type TransportBusYes = {
  status: 'yes'
  routes: number
}

/** `no` only when the school says so. */
export type TransportBusOther = {
  status: 'no' | 'notStated'
}

export type TransportBusService = TransportBusYes | TransportBusOther

/** A fare as printed, with its zone when the school prices by zone. */
export type TransportFare = {
  amount: string
  zone?: string
}

/** The lowest and, when zones differ, the highest full-year round-trip fare. */
export type TransportYearFare = {
  status: 'year'
  low: TransportFare
  high?: TransportFare
  schoolYear: string
}

/** A school that prices another way (per ride, per month), as published. */
export type TransportOtherFare = {
  status: 'other'
  basis: string
}

export type TransportFareNotStated = {
  status: 'notStated'
}

export type TransportRoundTripFare = TransportYearFare | TransportOtherFare | TransportFareNotStated

export type TransportLateBusTime = {
  status: 'time'
  time: string
  from: string
}

/** `none` only when the school says so. */
export type TransportLateBusOther = {
  status: 'none' | 'notStated'
}

export type TransportLateBus = TransportLateBusTime | TransportLateBusOther

export type TransportDeadlineDate = {
  status: 'date'
  date: string
  schoolYear: string
}

/** `rolling` only when the school says so. */
export type TransportDeadlineOther = {
  status: 'rolling' | 'notStated'
}

export type TransportDeadline = TransportDeadlineDate | TransportDeadlineOther

export type TransportCompare = {
  busService: TransportBusService
  roundTripFare: TransportRoundTripFare
  lateBus: TransportLateBus
  deadline: TransportDeadline
}

/** One school's Transportation & Carpool entry. */
export type TransportationProgram = {
  /**
   * The section takes the school's colors: `brand` for ink and fills, `gold`
   * (the second accent) for rules and badges only.
   */
  colors: { brand: string; gold: string }
  lead: TransportLead
  /** ≤4 tiles; the strip renders nothing when empty. */
  stats: TransportStat[]
  /** The four Compare values, typed and unrendered (see above). */
  compare: TransportCompare
  routes?: TransportRoutesCard
  cost?: TransportGridCard
  late?: TransportEntriesCard
  signup?: TransportEntriesCard
  carpool?: TransportGridCard
  ask?: TransportAskCard
}

/**
 * The card contract — order is fixed across schools, and each `key` matches the
 * optional field on TransportationProgram so SchoolDetail can filter to the
 * cards a school actually has. Titles are chrome (`cards.transportation.<key>`).
 */
export const TRANSPORTATION_CARDS = [
  { key: 'routes', title: 'Bus Routes & Stops' },
  { key: 'cost', title: 'What the Bus Costs' },
  { key: 'late', title: 'Shuttle & Late Bus' },
  { key: 'signup', title: 'Signing Up' },
  { key: 'carpool', title: 'Carpool, Parking & Driving' },
  { key: 'ask', title: 'Ask the School' },
] as const satisfies readonly {
  key: 'routes' | 'cost' | 'late' | 'signup' | 'carpool' | 'ask'
  title: string
}[]

export type TransportationCardKey = (typeof TRANSPORTATION_CARDS)[number]['key']

/** Cards that span the full grid row when closed, from the design. */
export const WIDE_TRANSPORTATION_CARDS: ReadonlySet<TransportationCardKey> = new Set([
  'routes',
  'ask',
])

/* ------------------------------------------------------------ school data -- */

/**
 * Per-school entries live in ./transportation/<slug>.ts. Charlotte Country Day
 * (plan `transportccd`) is the first, Cannon (plan `transportcannon`) the second
 * and the first with `places`, the service-area map (plan `servicemap`), Providence Day (plan
 * `transportpd`) the third and the first with `pickups`, the Day chart (plan
 * `daychart`), Charlotte Latin (plan `transportlatin`) the fourth and the first with
 * `departures`, the departure board, and Charlotte Catholic (plan `transportcatholic`) the
 * fifth and the first with route lines at every width. Gaston Day (plan `transportgaston`)
 * is the sixth, with the stop grid. SouthLake Christian (plan `transportsouthlake`) is the
 * seventh, with route lines at every width and the first whose every route has a NOT STATED
 * stop: no row gives a time at school. A school is ABSENT until researched, rather than
 * present-and-empty, and with no source-material folder the section never renders on its page.
 */
import {
  localized,
  indexOverlay,
  setOverlayIndex,
  overlayIndex,
  hasOverlay,
  type OverlayFile,
} from '../lib/localizeData.ts'
import { cannon } from './transportation/cannon.ts'
import { charlotteCatholic } from './transportation/charlotte-catholic.ts'
import { charlotteCountryDay } from './transportation/charlotte-country-day.ts'
import { charlotteLatin } from './transportation/charlotte-latin.ts'
import { gastonDay } from './transportation/gaston-day.ts'
import { providenceDay } from './transportation/providence-day.ts'
import { southlakeChristian } from './transportation/southlake-christian.ts'

const PROGRAMS: Record<string, TransportationProgram> = {
  'charlotte-country-day': charlotteCountryDay,
  cannon,
  'providence-day': providenceDay,
  'charlotte-latin': charlotteLatin,
  'charlotte-catholic': charlotteCatholic,
  'gaston-day': gastonDay,
  'southlake-christian': southlakeChristian,
}

/* ---------------------------------------------------------- translations -- */

/**
 * Locale overlays for this topic's prose, loaded on demand.
 *
 * MUST stand alone — `import.meta.glob` is a compile-time transform, and a
 * runtime guard around it survives into the output where `import.meta.glob` is
 * undefined, silently resolving every overlay to nothing. See afterSchool.ts.
 */
const overlayFiles = import.meta.glob<OverlayFile>('./overlays/transportation.*.json', {
  import: 'default',
})

/** Warms the overlay for a locale; resolves once the index is ready. */
export async function loadTransportationOverlay(lang: string): Promise<void> {
  if (hasOverlay('transportation', lang)) return
  const load = overlayFiles?.[`./overlays/transportation.${lang}.json`]
  if (!load) {
    setOverlayIndex('transportation', lang, undefined)
    return
  }
  try {
    setOverlayIndex('transportation', lang, indexOverlay(await load()))
  } catch {
    // A missing or malformed overlay must not break the page: English stands in.
    setOverlayIndex('transportation', lang, undefined)
  }
}

/**
 * The structured Transportation & Carpool entry for a school, or undefined.
 *
 * With no overlay for `lang` this returns the English object BY REFERENCE (see
 * the identity requirement in src/lib/localizeData.ts).
 */
export function transportationProgram(
  slug: string,
  lang = 'en',
): TransportationProgram | undefined {
  const en = PROGRAMS[slug]
  if (!en || lang === 'en') return en
  return localized(en, overlayIndex('transportation', lang), slug)
}
