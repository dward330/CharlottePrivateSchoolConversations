// Ask the School's full question list for the Transportation & Carpool area.
//
// Its own file because ./transportation.ts calls `import.meta.glob` at module
// scope, which throws under plain Node, and scripts/check_transportation.mjs
// needs this same composition. Never add a glob or a value import of
// ./transportation.ts here.

import type { TransportationProgram } from './transportation.ts'

/**
 * The questions the page shows, in order: every NOT STATED cell's own question
 * (cost, then carpool), then the card's other questions. A gap's question lives
 * on the gap cell alone, so it is written, and translated, once.
 */
export function askQuestions(program: TransportationProgram): string[] {
  const gaps = [program.cost, program.carpool].flatMap((card) =>
    (card?.cells ?? []).flatMap((c) => (c.status === 'notStated' ? [c.question] : [])),
  )
  return [...gaps, ...(program.ask?.questions ?? [])]
}
