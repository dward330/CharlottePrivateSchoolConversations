// Small pieces shared by the two areas built on the `ls-*` + `sg-*` vocabulary:
// School at a Glance and Transportation & Carpool. Moved out of
// SchoolGlance.tsx unchanged (plan `transportccd`), so both render them the
// same way.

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
