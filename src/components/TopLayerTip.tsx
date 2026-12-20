import { useEffect, useId, useRef, type PointerEvent, type ReactNode } from 'react'

type Props = {
  /** Namespaces the popover id when the same trigger repeats across rows. */
  idPrefix: string
  /** Class for the trigger button (`qual` for a cell, `qual row-tip` for a row header). */
  className: string
  /** Accessible name for the trigger; omit to let its visible content name it. */
  ariaLabel?: string
  /** What the reader hovers or focuses. */
  trigger: ReactNode
  /** The popover's contents. */
  children: ReactNode
  /**
   * Opt in to tapping (a phone has no hover): a tap or click toggles the tip,
   * lifting a finger off the trigger does not close it, and a tap elsewhere or
   * Escape does, and an open tip follows its trigger on scroll. Off by
   * default, so the Compare tips are unchanged.
   */
  tapToggle?: boolean
}

/**
 * A hover/focus trigger with a top-layer popover — the mechanism behind
 * CellQual's per-cell provenance and the Compare row-header tips.
 *
 * The popover uses the native `popover` attribute so it renders in the browser's
 * top layer — outside `.table-wrap { overflow: auto }`, which would otherwise
 * clip a CSS-positioned tooltip on the right-hand school columns a reader has to
 * scroll to reach.
 *
 * It opens on HOVER and on keyboard FOCUS (not click). `popover="manual"` hands
 * open/close to us so a hovered-then-scrolled tooltip stays put; a short close
 * delay lets the pointer travel from the trigger onto the tooltip to scroll it.
 * With `tapToggle` it also opens on a tap (the Summer Schedule Builder's
 * also-offered badge, plan othersessions).
 */
export function TopLayerTip({ idPrefix, className, ariaLabel, trigger, children, tapToggle = false }: Props) {
  // Stable across re-renders, unique when the same trigger appears in several rows.
  const id = `${idPrefix}-${useId().replace(/[:]/g, '')}`
  const btnRef = useRef<HTMLButtonElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  // tapToggle: whether the tip was already open when this touch began, and the
  // kind of pointer behind the coming click.
  const tapWasOpen = useRef(false)
  const lastPointer = useRef('')

  const clearClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }
  // Place the top-layer tip against the trigger and clamp it into the viewport,
  // so a wide tip on an edge column can't run off-screen. Anchor positioning was
  // too unreliable for this across engines; explicit fixed coords are exact.
  const place = () => {
    const btn = btnRef.current
    const el = tipRef.current
    if (!btn || !el) return
    const M = 8 // gap + viewport margin
    const a = btn.getBoundingClientRect()
    const w = el.offsetWidth
    const h = el.offsetHeight
    const vw = document.documentElement.clientWidth
    const vh = document.documentElement.clientHeight
    // Prefer below; flip above if it would overflow the bottom and there's room.
    const below = a.bottom + M + h <= vh || a.top - M - h < 0
    const top = below ? a.bottom + M : a.top - M - h
    // Center on the trigger, then clamp to [M, vw - w - M].
    let left = a.left + a.width / 2 - w / 2
    left = Math.max(M, Math.min(left, vw - w - M))
    el.style.left = `${Math.round(left)}px`
    el.style.top = `${Math.round(top)}px`
  }
  const open = () => {
    clearClose()
    const el = tipRef.current
    if (el && !el.matches(':popover-open')) {
      el.showPopover()
      place()
    }
  }
  const isOpen = () => !!tipRef.current?.matches(':popover-open')
  const close = () => {
    clearClose()
    if (isOpen()) tipRef.current?.hidePopover()
  }
  const scheduleClose = () => {
    clearClose()
    closeTimer.current = setTimeout(() => {
      const el = tipRef.current
      if (el && el.matches(':popover-open')) el.hidePopover()
    }, 160)
  }
  // A lifted finger fires pointerleave; with tapToggle that must not close the tip.
  const onLeave = (e: PointerEvent) => {
    if (tapToggle && e.pointerType !== 'mouse') return
    scheduleClose()
  }
  const onEnter = (e: PointerEvent) => {
    if (tapToggle && e.pointerType !== 'mouse') tapWasOpen.current = isOpen()
    open()
  }
  // Every mouse or touch click starts with a pointerdown; Enter and Space do not,
  // so an empty kind at click time means the keyboard.
  const onDown = (e: PointerEvent) => {
    lastPointer.current = e.pointerType
  }
  const onClick = () => {
    if (!tapToggle) return
    const kind = lastPointer.current
    lastPointer.current = ''
    if (kind === 'mouse') return open() // hover already opened it; a click keeps it
    if (kind === '') return isOpen() ? close() : open() // keyboard Enter or Space
    if (tapWasOpen.current) close()
    else open()
  }

  // tapToggle: a tap outside the trigger and the tip, or Escape, closes it.
  useEffect(() => {
    if (!tapToggle) return
    const onOutside = (e: Event) => {
      const t = e.target as Node | null
      if (!isOpen() || !t) return
      if (btnRef.current?.contains(t) || tipRef.current?.contains(t)) return
      close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen()) close()
    }
    // An open tip follows its trigger when the page or a list scrolls under it.
    const onScroll = () => {
      if (isOpen()) place()
    }
    document.addEventListener('pointerdown', onOutside, true)
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { capture: true, passive: true })
    return () => {
      document.removeEventListener('pointerdown', onOutside, true)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll, { capture: true })
      clearClose()
    }
  }, [tapToggle])

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={className}
        aria-label={ariaLabel}
        aria-details={id}
        onPointerEnter={tapToggle ? onEnter : open}
        onPointerLeave={tapToggle ? onLeave : scheduleClose}
        onFocus={open}
        onBlur={scheduleClose}
        onPointerDown={tapToggle ? onDown : undefined}
        onClick={tapToggle ? onClick : undefined}
      >
        {trigger}
      </button>
      <div
        id={id}
        ref={tipRef}
        popover="manual"
        className="tip"
        onPointerEnter={clearClose}
        onPointerLeave={tapToggle ? onLeave : scheduleClose}
      >
        <div className="tip-scroll">{children}</div>
      </div>
    </>
  )
}
