// Small pieces shared by the two areas built on the `ls-*` + `sg-*` vocabulary:
// School at a Glance and Transportation & Carpool. Moved out of
// SchoolGlance.tsx unchanged (plan `transportccd`), so both render them the
// same way. The NOT STATED chip and the stop marker are Transportation & Carpool's
// own, kept here because two of its files draw them (plan `daychart`). So is the picker, which the
// stop grid and the departure board share (plan `transportlatin`).

import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import type { ReactNode } from 'react'
import { localizeMoneyText } from '../lib/format.ts'
import { SHOW_TO_VERIFY } from '../lib/toVerify.ts'

/** The 16px stroke icon beside a grid cell's title. */
export function CellSvg({ children }: { children: ReactNode }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

/**
 * A figure, isolated so it reads left to right inside an fa/ar paragraph. A
 * value carrying words (`117 acres`, `$86.8 million`) is translated in those
 * locales, so it takes its direction from its own text instead: forcing LTR
 * would put a Farsi unit word on the wrong side of its number.
 */
export function Figure({ value }: { value: string }) {
  return <bdi dir={/\p{L}/u.test(value) ? undefined : 'ltr'}>{localizeMoneyText(value)}</bdi>
}

/** Research bookkeeping, shown on the dev server only (see lib/toVerify.ts). */
export function VerifyNotes({ notes }: { notes?: string[] }) {
  const { t } = useTranslation()
  if (!SHOW_TO_VERIFY || !notes || notes.length === 0) return null
  return (
    <div className="ls-note text-muted">
      <span className="tag-neutral">{t('cardLabels.toVerify')}</span>
      <ul>
        {notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  )
}

/** The stat band: up to four tiles, each a value, a label and a small note. */
export function StatStrip({ stats }: { stats: { value: string; label: string; note?: string }[] }) {
  if (stats.length === 0) return null
  return (
    <div className="stat-strip ls-stats">
      {stats.map((s) => (
        <div key={s.label} className="stat-tile">
          <div className="stat-tile-val">
            <Figure value={s.value} />
          </div>
          <div className="ls-stat-label">{localizeMoneyText(s.label)}</div>
          {s.note && <div className="ls-stat-note text-muted">{localizeMoneyText(s.note)}</div>}
        </div>
      ))}
    </div>
  )
}

/** The dashed NOT STATED chip. */
export function NotStatedChip() {
  const { t } = useTranslation()
  return (
    <span className="ls-code" data-tone="ns">
      {t('transportation.code.notStated')}
    </span>
  )
}

/** The NOT STATED chip with its meaning, for a card's legend. */
export function NotStatedLegendItem() {
  const { t } = useTranslation()
  return (
    <span className="ls-legend-item">
      <NotStatedChip />
      {t('transportation.legend.notStated')}
    </span>
  )
}

/** A stop's marker: a circle for a neighborhood stop, a square for a campus. */
export function StopMarker({ campus }: { campus?: boolean }) {
  return <span className={campus ? 'rv-dot is-campus' : 'rv-dot'} aria-hidden="true" />
}

/** A labelled row of chips that picks one thing: "All" first, then each option once. */
export function ChipPicker({
  label,
  all,
  options,
  pick,
  onPick,
}: {
  label: string
  all: string
  options: { id: string; name: ReactNode }[]
  /** The picked option's id, or null for All. */
  pick: string | null
  onPick: (id: string | null) => void
}) {
  const labelId = useId()
  const chip = (id: string | null, text: ReactNode) => (
    <button
      key={id ?? 'all'}
      type="button"
      className={pick === id ? 'as-filter is-active' : 'as-filter'}
      aria-pressed={pick === id}
      onClick={() => onPick(id)}
    >
      {text}
    </button>
  )
  return (
    <div className="as-filters rv-pick" role="group" aria-labelledby={labelId}>
      <span id={labelId} className="as-filters-label text-muted">
        {label}
      </span>
      {chip(null, all)}
      {options.map((o) => chip(o.id, o.name))}
    </div>
  )
}
