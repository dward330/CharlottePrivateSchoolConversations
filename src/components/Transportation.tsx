// The "Transportation & Carpool" research area — the section lead, its stat
// strip, and the expanded bodies of the six cards (see data/transportation.ts
// for the data and the card contract).
//
// Built to the design project page "Transportation & Carpool Section" (approved
// by the user 2026-12-23, plan `transportccd`, Charlotte Country Day first). It
// REUSES the Learning Support classes (`ls-*`) and School at a Glance's `sg-fig`
// and `sg-year`. Its only classes of its own are the `tr-*` stop pills (plan
// `transportcannon`). Never add a parallel class, and never use an `ad-` prefix,
// which EasyList hides.
//
// Five display rules are load-bearing:
//  - A NOT STATED chip is ALWAYS rendered in place of a fact the school's pages
//    do not state, and its legend heads EVERY card that holds one: each card
//    opens on its own.
//  - Ask the School shows askQuestions(program): the gap cells' own questions
//    first, then the card's. The list is composed, never typed twice.
//  - The ARROW between two stops is drawn here, never in the data: `→` left to
//    right, `←` right to left, so the first stop always leads. It wraps with the
//    stop it points to, never left alone at a line end.
//  - PLACES WITHOUT TIMES (`areas`) are pills in a plain list: no AM or PM chip
//    and no arrow, because their order on the route is not published.
//  - `verify` notes are research bookkeeping: dev server only.
//
// Every route, cell, entry and question is data, so a school may carry more or
// fewer with no change here. A new icon, card or layout is a design change, and
// this area has no standing approval for one.

import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { isRtl, localizeMoneyText } from '../lib/format.ts'
import { CellSvg, Figure, StatStrip, VerifyNotes } from './GlancePrimitives.tsx'
import { SourceRow } from './SourceRow.tsx'
import { askQuestions } from '../data/transportationAsk.ts'
import {
  type TransportAreaRow,
  type TransportAskCard,
  type TransportChip,
  type TransportEntriesCard,
  type TransportGridCard,
  type TransportIcon,
  type TransportRoutesCard,
  type TransportStop,
  type TransportationCardKey,
  type TransportationProgram,
} from '../data/transportation.ts'

/* ----------------------------------------------------------------- icons -- */

/** The seven cell icons, path for path from the design file. */
const ICON_PATHS: Record<TransportIcon, ReactNode> = {
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
  people: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  car: (
    <>
      <path d="M5 17h14l-1.5-6.5A2 2 0 0 0 15.6 9H8.4a2 2 0 0 0-1.9 1.5L5 17z" />
      <circle cx="8" cy="18" r="1.5" />
      <circle cx="16" cy="18" r="1.5" />
    </>
  ),
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />,
  parking: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 16V8h4a2.5 2.5 0 0 1 0 5H9" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
}

/* ------------------------------------------------------------ primitives -- */

/** The dashed NOT STATED chip. */
function NotStatedChip() {
  const { t } = useTranslation()
  return (
    <span className="ls-code" data-tone="ns">
      {t('transportation.code.notStated')}
    </span>
  )
}

/** The NOT STATED chip with its meaning, for a card's legend. */
function NotStatedLegendItem() {
  const { t } = useTranslation()
  return (
    <span className="ls-legend-item">
      <NotStatedChip />
      {t('transportation.legend.notStated')}
    </span>
  )
}

/** The legend for the NOT STATED chip, at the top of every grid card that holds one. */
function NotStatedLegend() {
  return (
    <div className="ls-legend">
      <NotStatedLegendItem />
    </div>
  )
}

/** The AM or PM chip beside a route. */
function DirectionChip({ direction }: { direction: 'am' | 'pm' }) {
  const { t } = useTranslation()
  return (
    <span className="ls-code" data-tone={direction === 'am' ? 'on' : 'ref'}>
      {t(`transportation.code.${direction}`)}
    </span>
  )
}

/** A time or date chip, or a word chip in the school's own terms. */
function Chip({ chip }: { chip: TransportChip }) {
  if (chip.when !== undefined) {
    return (
      <span className="ls-code sg-year" data-tone="on">
        <bdi>{localizeMoneyText(chip.when)}</bdi>
      </span>
    )
  }
  return (
    <span className="ls-code" data-tone="ref">
      {localizeMoneyText(chip.word)}
    </span>
  )
}

function CardNote({ note }: { note?: string }) {
  if (!note) return null
  return <p className="text-muted ls-note">{localizeMoneyText(note)}</p>
}

/** A route's stops in order, each a pill, with the arrow drawn between.
 *  Each pill is set right to left in fa/ar: a Latin stop name would otherwise make
 *  it left to right and put the Arabic "am" word ahead of the name. */
function Stops({ stops }: { stops: TransportStop[] }) {
  const arrow = isRtl() ? '←' : '→'
  return (
    <>
      {stops.map((s, i) => {
        const pill = (
          <bdi key={i} className="tr-stop" dir={isRtl() ? 'rtl' : undefined}>
            {s.stop} <bdi>{localizeMoneyText(s.time)}</bdi>
          </bdi>
        )
        return i === 0 ? (
          pill
        ) : (
          <span key={i} className="tr-leg">
            <span className="tr-arrow">{` ${arrow} `}</span>
            {pill}
          </span>
        )
      })}
    </>
  )
}

/** One `areas` row: place names as pills, or a gap with its NOT STATED chip. */
function AreaRow({ row }: { row: TransportAreaRow }) {
  return (
    <div className="ls-row">
      <div className="ls-row-service">{localizeMoneyText(row.name)}</div>
      <div className="ls-row-code">{row.status === 'notStated' && <NotStatedChip />}</div>
      <div className="ls-row-detail">
        {row.status === 'notStated' ? (
          localizeMoneyText(row.text)
        ) : (
          <>
            <ul className="tr-stops tr-stops-list">
              {row.places.map((p) => (
                <li key={p}>
                  <bdi className="tr-stop">{p}</bdi>
                </li>
              ))}
            </ul>
            {row.text && (
              <div className="text-muted tr-stops-more">{localizeMoneyText(row.text)}</div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------- cards -- */

/** Bus Routes & Stops: groups of timed route rows under an AM / PM legend, then
 *  groups of place rows for a school that publishes no times. */
function RoutesBody({ data }: { data: TransportRoutesCard }) {
  const { t } = useTranslation()
  const groups = data.groups ?? []
  const areas = data.areas ?? []
  const directions = (['am', 'pm'] as const).filter((d) => groups.some((g) => g.direction === d))
  const hasGap = areas.some((g) => g.rows.some((r) => r.status === 'notStated'))
  return (
    <div className="ls-body">
      {(directions.length > 0 || hasGap) && (
        <div className="ls-legend">
          {directions.map((d) => (
            <span key={d} className="ls-legend-item">
              <DirectionChip direction={d} />
              {t(`transportation.legend.${d}`)}
            </span>
          ))}
          {hasGap && <NotStatedLegendItem />}
        </div>
      )}
      <div className="ls-groups">
        {groups.map((g, gi) => (
          <div key={gi} className="ls-group">
            <div className="ls-group-head">
              <span className="ls-group-name">{localizeMoneyText(g.name)}</span>
              <span className="text-muted ls-group-tally">
                {t('transportation.routes', { count: g.rows.length })}
              </span>
            </div>
            {g.rows.map((r, ri) => (
              <div key={ri} className="ls-row">
                <div className="ls-row-service">{localizeMoneyText(r.name)}</div>
                <div className="ls-row-code">
                  <DirectionChip direction={g.direction} />
                </div>
                <div className="ls-row-detail tr-stops">
                  <Stops stops={r.stops} />
                </div>
              </div>
            ))}
          </div>
        ))}
        {areas.map((g, gi) => (
          <div key={`area-${gi}`} className="ls-group">
            <div className="ls-group-head">
              <span className="ls-group-name">{localizeMoneyText(g.name)}</span>
            </div>
            {g.rows.map((r, ri) => (
              <AreaRow key={ri} row={r} />
            ))}
          </div>
        ))}
      </div>
      <CardNote note={data.note} />
      <VerifyNotes notes={data.verify} />
      <SourceRow sources={data.sources} className="ls-src" />
    </div>
  )
}

/** What the Bus Costs, and Carpool, Parking & Driving: a grid of cells. */
function GridBody({ data }: { data: TransportGridCard }) {
  return (
    <div className="ls-body">
      {data.cells.some((c) => c.status === 'notStated') && <NotStatedLegend />}
      <div className="ls-grid ls-grid-eligibility">
        {data.cells.map((c, i) => (
          <div key={i} className="ls-cell">
            <div className="ls-cell-head">
              <span className="ls-icon">
                <CellSvg>{ICON_PATHS[c.icon]}</CellSvg>
              </span>
              <span className="ls-cell-title">{localizeMoneyText(c.title)}</span>
            </div>
            {c.status === 'notStated' ? (
              <div className="sg-fig">
                <NotStatedChip />
              </div>
            ) : (
              c.value !== undefined && (
                <div className="sg-fig">
                  <Figure value={c.value} />
                </div>
              )
            )}
            <p className="ls-cell-text">{localizeMoneyText(c.text)}</p>
          </div>
        ))}
      </div>
      <CardNote note={data.note} />
      <VerifyNotes notes={data.verify} />
      <SourceRow sources={data.sources} className="ls-src" />
    </div>
  )
}

/** Shuttle & Late Bus, and Signing Up: chip + title + text rows. */
function EntriesBody({ data }: { data: TransportEntriesCard }) {
  return (
    <div className="ls-body">
      <div className="ls-entries">
        {data.entries.map((e, i) => (
          <div key={i} className="ls-entry">
            <Chip chip={e.chip} />
            <div className="ls-entry-main">
              <div className="ls-entry-title">{localizeMoneyText(e.title)}</div>
              <div className="ls-entry-text">{localizeMoneyText(e.text)}</div>
            </div>
          </div>
        ))}
      </div>
      <CardNote note={data.note} />
      <VerifyNotes notes={data.verify} />
      <SourceRow sources={data.sources} className="ls-src" />
    </div>
  )
}

/** Ask the School: the composed question list, then the as-of line. */
function AskBody({ data, questions }: { data: TransportAskCard; questions: string[] }) {
  const { t } = useTranslation()
  return (
    <div className="ls-body">
      <ol className="ls-questions">
        {questions.map((q, i) => (
          <li key={i}>{localizeMoneyText(q)}</li>
        ))}
      </ol>
      <p className="text-muted ls-asof">{t('transportation.asOf', { date: data.asOf })}</p>
      <VerifyNotes notes={data.verify} />
    </div>
  )
}

/* -------------------------------------------------- section-level pieces -- */

/** The section lead: how children get here, then how families sign up. */
export function TransportationLead({ program }: { program: TransportationProgram }) {
  const { lead } = program
  return (
    <p className="ls-section-lead">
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

/** The stat band, from the topic's OWN data (never VALUE_METRICS → Compare). */
export function TransportationStatBand({ program }: { program: TransportationProgram }) {
  return <StatStrip stats={program.stats} />
}

/* ------------------------------------------------------------- dispatcher -- */

/** Maps a card key to its body renderer — explicit dispatch, as elsewhere. */
export function TransportationCardBody({
  program,
  cardKey,
}: {
  program: TransportationProgram
  cardKey: TransportationCardKey
}) {
  switch (cardKey) {
    case 'routes':
      return <RoutesBody data={program.routes!} />
    case 'cost':
      return <GridBody data={program.cost!} />
    case 'late':
      return <EntriesBody data={program.late!} />
    case 'signup':
      return <EntriesBody data={program.signup!} />
    case 'carpool':
      return <GridBody data={program.carpool!} />
    case 'ask':
      return <AskBody data={program.ask!} questions={askQuestions(program)} />
  }
}
