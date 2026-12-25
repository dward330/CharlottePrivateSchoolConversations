import { useCallback, type RefObject } from 'react'
import { layoutFor, type RoutesLayout } from '../data/transportationRoutes.ts'
import { useCardWidth } from './useCardWidth.ts'

/**
 * The Bus Routes & Stops layout for timed routes, from the width of the strip in `ref`
 * (see useCardWidth). `gridMin` is gridMinWidth() for the school's groups. A closed card
 * and a printed page use the route lines.
 */
export function useRoutesLayout(
  ref: RefObject<HTMLElement | null>,
  gridMin: number | null,
): RoutesLayout {
  const read = useCallback((_: HTMLElement, width: number) => layoutFor(width, gridMin), [gridMin])
  return useCardWidth<RoutesLayout>(ref, read, 'across')
}
