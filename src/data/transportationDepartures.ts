// The departure board's columns and its two forms, for a school that publishes when each
// bus leaves its stop and when buses leave school, but no arrival times (plan
// `transportlatin`, Charlotte Latin first).
//
// Morning columns are DERIVED from the times the stops use. The columns of buses leaving
// school are typed in the data, because each has its own grades. Columns are in clock
// order, never to scale.
//
// Its own file for the reason transportationAsk.ts is: check:transportation runs these
// same rules under plain Node. Never add a glob or a value import of ./transportation.ts
// here.

import { minutesOf } from './transportationPickups.ts'
import type {
  TransportDepartureStop,
  TransportDepartures,
  TransportSchoolDeparture,
} from './transportation.ts'

export type BoardForm = 'board' | 'blocks'

export type BoardColumns = {
  /** Morning times as minutes after midnight, earliest first. A translated time still
   *  matches its column, because only its digits are read. */
  mornings: number[]
  dismissals: TransportSchoolDeparture[]
  activities: TransportSchoolDeparture[]
}

/** The most times either half of the day may have: more is unreadable on a 320px phone. */
export const MAX_HALF = 6
/** The stop column, the school column and one time column, in pixels. */
const STOP_WIDTH = 216
const SCHOOL_WIDTH = 74
const TIME_WIDTH = 42
/** A zone of one or two columns needs wider ones, or its name has no room. */
export const SLIM_ZONE = 3
const SLIM_TIME_WIDTH = 63

const isMinute = (n: number | null): n is number => n !== null

/** A stop's morning times as minutes, in the order the data lists them. */
export const morningMinutes = (row: TransportDepartureStop): number[] =>
  row.mornings.map((m) => minutesOf(m.time, 'am')).filter(isMinute)

export function boardColumns(departures: TransportDepartures): BoardColumns {
  const rows = departures.groups.flatMap((g) => g.rows)
  return {
    mornings: [...new Set(rows.flatMap(morningMinutes))].sort((a, b) => a - b),
    dismissals: departures.leavesSchool.filter((c) => c.kind === 'dismissal'),
    activities: departures.leavesSchool.filter((c) => c.kind === 'activity'),
  }
}

/** The narrowest card body the wide form fits. */
export function boardMinWidth(departures: TransportDepartures): number {
  const { mornings, dismissals, activities } = boardColumns(departures)
  const zones = [mornings.length, dismissals.length, activities.length].filter((n) => n > 0)
  const time = zones.some((n) => n < SLIM_ZONE) ? SLIM_TIME_WIDTH : TIME_WIDTH
  const columns = zones.reduce((a, b) => a + b, 0)
  return Math.ceil((STOP_WIDTH + SCHOOL_WIDTH + time * columns) / 10) * 10
}

export const boardForm = (width: number, min: number): BoardForm => (width >= min ? 'board' : 'blocks')

/** The distinct route names on the board: a route with two stops has two rows. */
export const routeNumbers = (departures: TransportDepartures): string[] => [
  ...new Set(departures.groups.flatMap((g) => g.rows.map((r) => r.route))),
]
