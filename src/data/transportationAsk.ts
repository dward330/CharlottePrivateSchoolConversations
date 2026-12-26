// Ask the School's full question list for the Transportation & Carpool area.
//
// Its own file because ./transportation.ts calls `import.meta.glob` at module
// scope, which throws under plain Node, and scripts/check_transportation.mjs
// needs this same composition. Never add a glob or a value import of
// ./transportation.ts here.

import type { TransportationProgram } from './transportation.ts'

/**
 * The questions the page shows, in order: every gap's own question (routes with an
 * untimed stop, the service-area map's stop places and times, the Day chart's times at school,
 * the departure board's arrival times, then cost and carpool cells), then the card's other questions. A gap's question
 * lives on the gap alone, so it is written, and translated, once. Routes may share
 * one question (a school with no times at all), which is asked once.
 */
export function askQuestions(program: TransportationProgram): string[] {
  const routeGaps = new Set(
    (program.routes?.groups ?? []).flatMap((g) =>
      g.rows.flatMap((r) => (r.question !== undefined ? [r.question] : [])),
    ),
  )
  const placesGap = program.routes?.places ? [program.routes.places.gap.question] : []
  const schoolTimes = program.routes?.pickups ? [program.routes.pickups.schoolTimes.question] : []
  const arrivals = program.routes?.departures ? [program.routes.departures.arrivals.question] : []
  const cellGaps = [program.cost, program.carpool].flatMap((card) =>
    (card?.cells ?? []).flatMap((c) => (c.status === 'notStated' ? [c.question] : [])),
  )
  return [...routeGaps, ...placesGap, ...schoolTimes, ...arrivals, ...cellGaps, ...(program.ask?.questions ?? [])]
}
