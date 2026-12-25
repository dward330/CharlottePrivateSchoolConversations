import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { layoutFor, type RoutesLayout } from '../data/transportationRoutes.ts'

/**
 * The Bus Routes & Stops layout for the box in `ref`, from the box's own width
 * (plan `routelines`). `gridMin` is gridMinWidth() for the school's groups.
 *
 * A closed card has no width, so it holds the route lines until it opens; the
 * observer then reports before the browser paints, and flushSync puts the right
 * layout in that same frame. Paper is too narrow for the grid, so printing always
 * uses the route lines, and the screen's layout returns afterwards.
 */
export function useRoutesLayout(
  ref: RefObject<HTMLElement | null>,
  gridMin: number | null,
): RoutesLayout {
  const [layout, setLayout] = useState<RoutesLayout>('across')

  useLayoutEffect(() => {
    const width = ref.current?.clientWidth
    if (width) setLayout(layoutFor(width, gridMin))
  }, [ref, gridMin])

  useEffect(() => {
    const box = ref.current
    if (!box) return
    const apply = (width: number) => {
      if (width > 0) flushSync(() => setLayout(layoutFor(width, gridMin)))
    }
    const observer = new ResizeObserver(([entry]) => {
      if (!window.matchMedia('print').matches) apply(entry.contentRect.width)
    })
    observer.observe(box)
    const beforePrint = () => flushSync(() => setLayout('across'))
    const afterPrint = () => apply(box.clientWidth)
    window.addEventListener('beforeprint', beforePrint)
    window.addEventListener('afterprint', afterPrint)
    return () => {
      observer.disconnect()
      window.removeEventListener('beforeprint', beforePrint)
      window.removeEventListener('afterprint', afterPrint)
    }
  }, [ref, gridMin])

  return layout
}
