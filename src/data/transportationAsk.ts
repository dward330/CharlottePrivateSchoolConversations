// Ask the School's full question list for the Transportation & Carpool area.
//
// Its own file because ./transportation.ts calls `import.meta.glob` at module
// scope, which throws under plain Node, and scripts/check_transportation.mjs
// needs this same composition. Never add a glob or a value import of
// ./transportation.ts here.

import type { TransportationProgram } from './transportation.ts'

/**
 * The questions the page shows, in order: every gap's own question (the routes
 * card's NOT STATED rows, then cost and carpool cells), then the card's other
 * questions. A gap's question lives on the gap alone, so it is written, and
 * translated, once.
 */
export function askQuestions(program: TransportationProgram): string[] {
  const rowGaps = (program.routes?.areas ?? []).flatMap((g) =>
    g.rows.flatMap((r) => (r.status === 'notStated' ? [r.question] : [])),
  )
  const cellGaps = [program.cost, program.carpool].flatMap((card) =>
    (card?.cells ?? []).flatMap((c) => (c.status === 'notStated' ? [c.question] : [])),
  )
  return [...rowGaps, ...cellGaps, ...(program.ask?.questions ?? [])]
}
