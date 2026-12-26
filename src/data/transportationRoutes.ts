// How the Bus Routes & Stops card chooses its layout, for the Transportation &
// Carpool area (plan `routelines`, from the design project page "Transportation &
// Carpool Section").
//
// The card draws one of three layouts from its OWN width, never the screen's:
//   grid    a table, one column per stop and one row per route;
//   across  route lines, left to right (a route with more than LONG_ROUTE stops
//           still runs down the page);
//   down    route lines, every route running down the page.
//
// The grid needs room for every column, at most MAX_COLUMNS of them, and one
// left-to-right order that every route follows. If one group fails, no group uses
// it, so the card stays consistent.
//
// Its own file for the reason transportationAsk.ts is: check:transportation runs
// these same rules under plain Node. Never add a glob or a value import of
// ./transportation.ts here.

import type { TransportRoute, TransportRouteGroup } from './transportation.ts'

export type RoutesLayout = 'grid' | 'across' | 'down'

/** The most stop columns a group may have in the grid. */
export const MAX_COLUMNS = 10
/** A route with more stops than this runs down the page at every width. */
export const LONG_ROUTE = 5
/** Route lines longer than this many routes, all groups together, scroll in place. */
export const SCROLL_MIN = 12
/** The width of the route column, and the least a stop column may have, in px. */
const ROUTE_COLUMN = 132
const STOP_COLUMN = 78
/** At this card width or less, every route runs down the page. The design drew 560;
 *  from 561 to 563 a picked stop's bold name split mid-word. */
const DOWN_MAX = 570

/**
 * The narrowest card that can hold the grid, in px, or null when this school never
 * gets one. Rounded up to the next 10: the design draws 8 columns from 760px.
 */
export function gridMinWidth(groups: TransportRouteGroup[]): number | null {
  if (!groups.length || groups.some((g) => !g.columns || g.columns.length > MAX_COLUMNS)) return null
  const most = Math.max(...groups.map((g) => g.columns!.length))
  return Math.ceil((ROUTE_COLUMN + STOP_COLUMN * most) / 10) * 10
}

/** The layout for a card `width` px wide. */
export function layoutFor(width: number, gridMin: number | null): RoutesLayout {
  if (gridMin !== null && width >= gridMin) return 'grid'
  return width <= DOWN_MAX ? 'down' : 'across'
}

/**
 * Does the list of routes scroll in place? Only route lines in a wide card do (user,
 * 2026-12-26): a phone shows every route in full, and a grid's column names have to stay
 * above its rows.
 */
export function scrollsInPlace(layout: RoutesLayout, routeCount: number): boolean {
  return layout === 'across' && routeCount > SCROLL_MIN
}

/**
 * One order of the stops that every route follows, or null when there is none (two
 * routes pass two stops in opposite orders, or a chain of routes loops back). The
 * check uses it to prove a `columns: null`.
 */
export function orderFor(rows: TransportRoute[]): string[] | null {
  const after = new Map<string, Set<string>>()
  for (const r of rows)
    r.stops.forEach((s, i) => {
      if (!after.has(s.id)) after.set(s.id, new Set())
      if (i > 0) after.get(r.stops[i - 1].id)!.add(s.id)
    })
  const order: string[] = []
  while (after.size) {
    const next = [...after.keys()].find((id) => ![...after.values()].some((later) => later.has(id)))
    if (next === undefined) return null
    order.push(next)
    after.delete(next)
  }
  return order
}
