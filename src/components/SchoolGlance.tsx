// The "School at a Glance" research area — the section lead, its stat strip,
// and the expanded bodies of the seven cards (see data/schoolGlance.ts for the
// data and the card contract).
//
// Built to the design project page "School at a Glance Section" (approved by
// the user 2026-12-14, plan `addschoolglanceccd`, Charlotte Country Day first).
// It REUSES the Learning Support classes (`ls-*`) so the areas keep one look;
// the only classes of its own are `sg-fig` (the figure in a grid cell) and
// `sg-year` (the year chip). A long entries card scrolls in place in Learning
// Support's own scroll box (`ls-staff-scroll`, user 2026-12-14). Never use an
// `ad-` prefix, which EasyList hides.
//
// Three display rules are load-bearing:
//  - A NOT STATED chip is ALWAYS rendered in place of a figure the school's
//    pages do not state. A blank would read as "not true" or "zero".
//  - The NOT STATED legend renders ONCE, at the top of the first card (in
//    registry order) that holds a gap cell, as the design shows it.
//  - `verify` notes are research bookkeeping: dev server only.
//
// Every cell, entry, group and question is data (the standing approval of
// 2026-12-14), so a school may carry more of them than the design shows with
// no change here. A new icon, word chip or cell kind is a design change.

import { useId, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { localizeMoneyText } from '../lib/format.ts'
import { SHOW_TO_VERIFY } from '../lib/toVerify.ts'
import { SourceRow } from './SourceRow.tsx'
import {
  SCHOOL_GLANCE_CARDS,
  type GlanceAskCard,
  type GlanceChip,
  type GlanceEntriesCard,
  type GlanceGridCard,
  type GlanceIcon,
  type GlanceLead,
  type GlanceNote,
  type GlanceStat,
  type SchoolGlanceCardKey,
  type SchoolGlanceProgram,
} from '../data/schoolGlance.ts'

/* ----------------------------------------------------------------- icons -- */

/** The twelve cell icons, path for path from the design file. */
const ICON_PATHS: Record<GlanceIcon, ReactNode> = {
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  chart: <path d="M4 19V5M4 19h16M8 15l3-4 3 2 5-6" />,
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M7 22h10" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  cap: (
    <>
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c3 2 9 2 12 0v-5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  refresh: (
    <>
      <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
      <path d="M21 3v5h-5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  bars: <path d="M4 19V5M4 19h16M8 17V11M12 17V8M16 17v-4" />,
  bank: <path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6" />,
  heart: <path d="M12 21s-8-4.5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6.5-8 11-8 11z" />,
  doc: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    </>
  ),
}

function CellIcon({ icon }: { icon: GlanceIcon }) {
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
      {ICON_PATHS[icon]}
    </svg>
  )
}

/* ------------------------------------------------------------ primitives -- */

/**
 * A figure, isolated so it reads left to right inside an fa/ar paragraph. A
 * value carrying words (`117 acres`, `$86.8 million`) is translated in those
 * locales, so it takes its direction from its own text instead: forcing LTR
 * would put a Farsi unit word on the wrong side of its number.
 */
function Figure({ value }: { value: string }) {
  return <bdi dir={/\p{L}/u.test(value) ? undefined : 'ltr'}>{localizeMoneyText(value)}</bdi>
}

/** Bold lead sentence + muted follow-on, as one paragraph. */
function Lead({ lead, className }: { lead: GlanceLead; className: string }) {
  return (
    <p className={className}>
      <strong>{localizeMoneyText(lead.strong)}</strong>
      {lead.muted && (
        <>
          {' '}
          <span className="text-muted">{localizeMoneyText(lead.muted)}</span>
        </>
      )}
    </p>
  )
}

/** A note paragraph: optional bold opener, plain text, muted follow-on. */
function Note({ note }: { note: GlanceNote }) {
  return (
    <p className="ls-note">
      {note.strong && <strong>{localizeMoneyText(note.strong)}</strong>}
      {note.strong && note.text && ' '}
      {note.text && localizeMoneyText(note.text)}
      {note.muted && (
        <>
          {(note.strong || note.text) && ' '}
          <span className="text-muted">{localizeMoneyText(note.muted)}</span>
        </>
      )}
    </p>
  )
}

/** The dashed NOT STATED chip. */
function NotStatedChip() {
  const { t } = useTranslation()
  return (
    <span className="ls-code" data-tone="ns">
      {t('glance.code.notStated')}
    </span>
  )
}

/** The legend for the NOT STATED chip, rendered once per section. */
function Legend() {
  const { t } = useTranslation()
  return (
    <div className="ls-legend">
      <span className="ls-legend-item">
        <NotStatedChip />
        {t('glance.legend.notStated')}
      </span>
    </div>
  )
}

/** A year chip (a figure, authored once) or a word chip rendered from chrome. */
function Chip({ chip }: { chip: GlanceChip }) {
  const { t } = useTranslation()
  if ('year' in chip) {
    return (
      <span className="ls-code sg-year" data-tone="on">
        <bdi dir="ltr">{localizeMoneyText(chip.year)}</bdi>
      </span>
    )
  }
  return (
    <span className="ls-code" data-tone={chip.word === 'member' ? 'ref' : 'on'}>
      {t(`glance.code.${chip.word}`)}
    </span>
  )
}

/** Research bookkeeping, shown on the dev server only (see lib/toVerify.ts). */
function VerifyNotes({ notes }: { notes?: string[] }) {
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

function StatStrip({ stats }: { stats: GlanceStat[] }) {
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

/* ----------------------------------------------------------------- cards -- */

/** Size, Faculty, Families Who Stay and Finances: a grid of figure cells. */
function GridBody({ data, legend }: { data: GlanceGridCard; legend: boolean }) {
  return (
    <div className="ls-body">
      {legend && <Legend />}
      <div className="ls-grid ls-grid-eligibility">
        {data.cells.map((c, i) => (
          <div key={i} className="ls-cell">
            <div className="ls-cell-head">
              <span className="ls-icon">
                <CellIcon icon={c.icon} />
              </span>
              <span className="ls-cell-title">{localizeMoneyText(c.title)}</span>
            </div>
            <div className="sg-fig">{c.status === 'notStated' ? <NotStatedChip /> : <Figure value={c.value} />}</div>
            <p className="ls-cell-text">{localizeMoneyText(c.text)}</p>
          </div>
        ))}
      </div>
      {data.note && <Note note={data.note} />}
      <VerifyNotes notes={data.verify} />
      <SourceRow sources={data.sources} className="ls-src" />
    </div>
  )
}

/**
 * An entries card holding more than this many entries scrolls in place (user,
 * 2026-12-14: Accreditation & Leadership and History), in Learning Support's
 * scroll box with its count caption. A short card stays as it is, so the
 * caption never tells a reader to scroll a list that fits.
 */
const ENTRIES_SCROLL_MIN = 6

/** Accreditation & Leadership and History: groups of chip + title + text rows. */
function EntriesBody({ data }: { data: GlanceEntriesCard }) {
  const { t } = useTranslation()
  const captionId = useId()
  const groups = data.groups.filter((g) => g.entries.length > 0)
  const total = groups.reduce((n, g) => n + g.entries.length, 0)
  const scrollable = total > ENTRIES_SCROLL_MIN
  return (
    <div className="ls-body">
      {scrollable && (
        <p className="text-muted ls-staff-count" id={captionId}>
          {t('glance.entriesScroll', { count: total })}
        </p>
      )}
      <div
        className={scrollable ? 'ls-groups ls-staff-scroll' : 'ls-groups'}
        {...(scrollable && { role: 'region', tabIndex: 0, 'aria-labelledby': captionId })}
      >
        {groups.map((g, gi) => (
          <div key={gi}>
            {g.heading && <div className="ls-h">{localizeMoneyText(g.heading)}</div>}
            <div className="ls-entries">
              {g.entries.map((e, i) => (
                <div key={i} className="ls-entry">
                  <Chip chip={e.chip} />
                  <div className="ls-entry-main">
                    <div className="ls-entry-title">{localizeMoneyText(e.title)}</div>
                    {(e.text || e.muted) && (
                      <div className="ls-entry-text">
                        {e.text && localizeMoneyText(e.text)}
                        {e.muted && (
                          <>
                            {e.text && ' '}
                            <span className="text-muted">{localizeMoneyText(e.muted)}</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {data.note && <Note note={data.note} />}
      <VerifyNotes notes={data.verify} />
      <SourceRow sources={data.sources} className="ls-src" />
    </div>
  )
}

function AskBody({ data }: { data: GlanceAskCard }) {
  const { t } = useTranslation()
  return (
    <div className="ls-body">
      <ol className="ls-questions">
        {data.questions.map((q) => (
          <li key={q}>{localizeMoneyText(q)}</li>
        ))}
      </ol>
      <p className="text-muted ls-asof">{t('glance.asOf', { date: data.asOf })}</p>
      <VerifyNotes notes={data.verify} />
    </div>
  )
}

/* -------------------------------------------------- section-level pieces -- */

/** The section's lead line, rendered under the topic head by SchoolDetail. */
export function SchoolGlanceLead({ program }: { program: SchoolGlanceProgram }) {
  return <Lead lead={program.lead} className="ls-section-lead" />
}

/** The stat band, from the topic's OWN data (never VALUE_METRICS → Compare). */
export function SchoolGlanceStatBand({ program }: { program: SchoolGlanceProgram }) {
  return <StatStrip stats={program.stats} />
}

/* ------------------------------------------------------------- dispatcher -- */

/** The cards drawn as a grid of figure cells: the only ones that can hold a gap. */
const GRID_KEYS = ['size', 'faculty', 'stay', 'finances'] as const
type GridKey = (typeof GRID_KEYS)[number]
const isGridKey = (k: SchoolGlanceCardKey): k is GridKey =>
  (GRID_KEYS as readonly SchoolGlanceCardKey[]).includes(k)

/** The first card, in registry order, that holds a NOT STATED cell: it carries the legend. */
function legendCard(program: SchoolGlanceProgram): SchoolGlanceCardKey | undefined {
  return SCHOOL_GLANCE_CARDS.map((c) => c.key)
    .filter(isGridKey)
    .find((k) => program[k]?.cells.some((c) => c.status === 'notStated'))
}

/** Maps a card key to its body renderer — explicit dispatch, as elsewhere. */
export function SchoolGlanceCardBody({
  program,
  cardKey,
}: {
  program: SchoolGlanceProgram
  cardKey: SchoolGlanceCardKey
  /** Kept for parity with the other areas' dispatchers; no card mails the school. */
  schoolName?: string
}) {
  const legend = legendCard(program) === cardKey
  switch (cardKey) {
    case 'size':
      return <GridBody data={program.size!} legend={legend} />
    case 'faculty':
      return <GridBody data={program.faculty!} legend={legend} />
    case 'stay':
      return <GridBody data={program.stay!} legend={legend} />
    case 'governance':
      return <EntriesBody data={program.governance!} />
    case 'finances':
      return <GridBody data={program.finances!} legend={legend} />
    case 'history':
      return <EntriesBody data={program.history!} />
    case 'ask':
      return <AskBody data={program.ask!} />
  }
}
