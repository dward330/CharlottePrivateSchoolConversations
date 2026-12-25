import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'

/**
 * What a card draws, chosen from its own width: the stop grid or the route lines
 * (useRoutesLayout, plan `routelines`), the service-area map or its list alone (plan
 * `servicemap`).
 *
 * `ref` is a zero-height strip as wide as the card's body, never the card: a change of
 * layout changes the card's height, and the browser reports an observer that resizes its
 * own target as a "ResizeObserver loop" error. `read` turns that strip and its width into
 * the choice. It must be stable between renders and return a string, number or null.
 *
 * `narrow` is the choice for a card nobody can see: a closed card has no width, so it holds
 * `narrow` until it opens. The observer then reports before the browser paints, and flushSync
 * puts the right layout in that same frame. Paper is narrow too, so printing always uses it,
 * and the screen's layout returns afterwards.
 */
export function useCardWidth<T extends string | number | null>(
  ref: RefObject<HTMLElement | null>,
  read: (strip: HTMLElement, width: number) => T,
  narrow: T,
): T {
  const [choice, setChoice] = useState<T>(narrow)

  useLayoutEffect(() => {
    const strip = ref.current
    const width = strip?.clientWidth
    if (strip && width) setChoice(read(strip, width))
  }, [ref, read])

  useEffect(() => {
    const strip = ref.current
    if (!strip) return
    const apply = (width: number) => {
      if (width > 0) flushSync(() => setChoice(read(strip, width)))
    }
    const observer = new ResizeObserver(([entry]) => {
      if (!window.matchMedia('print').matches) apply(entry.contentRect.width)
    })
    observer.observe(strip)
    const beforePrint = () => flushSync(() => setChoice(narrow))
    const afterPrint = () => apply(strip.clientWidth)
    window.addEventListener('beforeprint', beforePrint)
    window.addEventListener('afterprint', afterPrint)
    return () => {
      observer.disconnect()
      window.removeEventListener('beforeprint', beforePrint)
      window.removeEventListener('afterprint', afterPrint)
    }
  }, [ref, read, narrow])

  return choice
}
