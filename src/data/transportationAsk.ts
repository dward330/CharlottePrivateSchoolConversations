// Ask the School's full question list for the Transportation & Carpool area.
//
// Its own file because ./transportation.ts calls `import.meta.glob` at module
// scope, which throws under plain Node, and scripts/check_transportation.mjs
// needs this same composition. Never add a glob or a value import of
// ./transportation.ts here.

import type { TransportationProgram } from './transportation.ts'

/**
 * The questions the page shows, in order: every gap's own question (routes with an
 * untimed stop, the routes card's NOT STATED rows, the Day chart's times at school,
 * then cost and carpool cells), then the card's other questions. A gap's question
 * lives on the gap alone, so it is written, and translated, once. Routes may share
 * one question (a school with no times at all), which is asked once.
 */
export function askQuestions(program: TransportationProgram): string[] {
  const routeGaps = new Set(
    (program.routes?.groups ?? []).flatMap((g) =>
      g.rows.flatMap((r) => (r.question !== undefined ? [r.question] : [])),
    ),
  )
  const rowGaps = (program.routes?.areas ?? []).flatMap((g) =>
    g.rows.flatMap((r) => (r.status === 'notStated' ? [r.question] : [])),
  )
  const schoolTimes = program.routes?.pickups ? [program.routes.pickups.schoolTimes.question] : []
  const cellGaps = [program.cost, program.carpool].flatMap((card) =>
    (card?.cells ?? []).flatMap((c) => (c.status === 'notStated' ? [c.question] : [])),
  )
  return [...routeGaps, ...rowGaps, ...schoolTimes, ...cellGaps, ...(program.ask?.questions ?? [])]
}
