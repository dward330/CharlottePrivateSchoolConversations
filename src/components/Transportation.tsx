// The "Transportation & Carpool" research area — the section lead, its stat
// strip, and the expanded bodies of the six cards (see data/transportation.ts
// for the data and the card contract).
//
// Built to the design project page "Transportation & Carpool Section" (approved
// by the user 2026-12-23, plan `transportccd`, Charlotte Country Day first). It
// REUSES the Learning Support classes (`ls-*`) and School at a Glance's `sg-fig`
// and `sg-year`. Its only classes of its own are the `rv-*` routes graphic (plan
// `routelines`) and the `tr-*` place pills (plan `transportcannon`). Never add a parallel class, and never use an `ad-` prefix,
// which EasyList hides.
//
// Five display rules are load-bearing:
//  - A NOT STATED chip is ALWAYS rendered in place of a fact the school's pages
//    do not state, and its legend heads EVERY card that holds one: each card
//    opens on its own.
//  - Ask the School shows askQuestions(program): the gap cells' own questions
//    first, then the card's. The list is composed, never typed twice.
//  - TIMED ROUTES are a graphic with two forms, a stop grid and route lines, and
//    one is rendered at a time from the card's own width (lib/useRoutesLayout.ts).
//    Both print every stop and time from the same data. The picked stop lives above
//    them, so it survives a change of form.
//  - PLACES WITHOUT TIMES (`areas`) are pills in a plain list: no AM or PM chip, no
//    line and no grid, because their order on the route is not published.
//  - `verify` notes are research bookkeeping: dev server only.
//
// Every route, cell, entry and question is data, so a school may carry more or
// fewer with no change here. A new icon, card or layout is a design change, and
// this area has no standing approval for one.

import { useId, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { localizeMoneyText } from '../lib/format.ts'
import { useRoutesLayout } from '../lib/useRoutesLayout.ts'
import { CellSvg, Figure, StatStrip, VerifyNotes } from './GlancePrimitives.tsx'
import { SourceRow } from './SourceRow.tsx'
import { askQuestions } from '../data/transportationAsk.ts'
import { LONG_ROUTE, gridMinWidth } from '../data/transportationRoutes.ts'
import {
  type TransportAreaRow,
  type TransportAskCard,
  type TransportChip,
  type TransportEntriesCard,
  type TransportGridCard,
  type TransportIcon,
  type TransportRoute,
  type TransportRouteGroup,
  type TransportRoutesCard,
  type TransportStop,
  type TransportStopPlace,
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

/** A stop's marker: a circle for a neighborhood stop, a square for a campus. */
function StopMarker({ campus }: { campus?: boolean }) {
  return <span className={campus ? 'rv-dot is-campus' : 'rv-dot'} aria-hidden="true" />
}

/** A stop's time, or the NOT STATED chip in the time's place. */
function StopTime({ stop }: { stop: TransportStop }) {
  if (stop.status === 'notStated') {
    return (
      <span className="rv-time">
        <NotStatedChip />
      </span>
    )
  }
  return <bdi className="rv-time">{localizeMoneyText(stop.time)}</bdi>
}

function RouteHead({ name, direction }: { name: string; direction: 'am' | 'pm' }) {
  return (
    <span className="rv-route-head">
      <span className="rv-route-name">{localizeMoneyText(name)}</span>
      <DirectionChip direction={direction} />
    </span>
  )
}

/** The class list from the names whose condition holds, or no attribute at all. */
const classes = (names: Record<string, boolean | undefined>): string | undefined =>
  Object.keys(names)
    .filter((n) => names[n])
    .join(' ') || undefined

type RoutesViewProps = {
  group: TransportRouteGroup
  places: Map<string, TransportStopPlace>
  /** The picked stop's id, or null for All. */
  pick: string | null
}

/** Does the route stop at the picked stop? Every route does while none is picked. */
const serves = (route: TransportRoute, pick: string | null) =>
  pick === null || route.stops.some((s) => s.id === pick)

/** The wide form: one column per stop, one row per route. */
function StopGrid({
  group,
  columns,
  places,
  pick,
  labelledBy,
}: RoutesViewProps & { columns: string[]; labelledBy: string }) {
  const { t } = useTranslation()
  return (
    <table className="rv-grid" aria-labelledby={labelledBy}>
      <thead>
        <tr>
          <th scope="col">
            <span className="rv-sr">{t('transportation.grid.route')}</span>
          </th>
          {columns.map((id) => (
            <th
              key={id}
              scope="col"
              className={classes({ 'is-campus': places.get(id)?.campus, 'is-pick': pick === id })}
            >
              <bdi>{places.get(id)?.name}</bdi>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {group.rows.map((r, ri) => {
          const first = columns.indexOf(r.stops[0].id)
          const last = columns.indexOf(r.stops[r.stops.length - 1].id)
          return (
            <tr key={ri} data-match={serves(r, pick)}>
              <th scope="row">
                <RouteHead name={r.name} direction={group.direction} />
              </th>
              {columns.map((id, ci) => {
                const stop = r.stops.find((s) => s.id === id)
                const through = ci > first && ci < last
                return (
                  <td
                    key={id}
                    className={classes({
                      'is-first': ci === first,
                      'is-through': through,
                      'is-last': ci === last,
                      'is-pick': pick === id,
                    })}
                  >
                    {stop ? (
                      <>
                        <StopMarker campus={places.get(id)?.campus} />
                        <StopTime stop={stop} />
                      </>
                    ) : (
                      <span className="rv-sr">
                        {t(through ? 'transportation.grid.noStop' : 'transportation.grid.notOnRoute')}
                      </span>
                    )}
                  </td>
                )
              })}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

/** The narrow form: one line per route, its stops in driving order. The list keeps
 *  `role="list"`: Safari drops a list's semantics when its bullets are removed. */
function RouteLines({ group, places, pick, down }: RoutesViewProps & { down: boolean }) {
  return (
    <>
      {group.rows.map((r, ri) => (
        <div
          key={ri}
          className={classes({
            'rv-route': true,
            'is-narrow': down,
            'is-down': down || r.stops.length > LONG_ROUTE,
          })}
          data-match={serves(r, pick)}
        >
          <RouteHead name={r.name} direction={group.direction} />
          <ol className="rv-line" role="list">
            {r.stops.map((s) => (
              <li
                key={s.id}
                className={classes({
                  'rv-stop': true,
                  'is-campus': places.get(s.id)?.campus,
                  'is-pick': pick === s.id,
                })}
              >
                <span className="rv-stop-name">
                  <bdi>{s.stop}</bdi>
                </span>
                <StopMarker campus={places.get(s.id)?.campus} />
                <StopTime stop={s} />
              </li>
            ))}
          </ol>
        </div>
      ))}
    </>
  )
}

/** The "Your stop" chips: All, then each neighborhood stop once. */
function StopPicker({
  stops,
  pick,
  onPick,
}: {
  stops: TransportStopPlace[]
  pick: string | null
  onPick: (id: string | null) => void
}) {
  const { t } = useTranslation()
  const labelId = useId()
  const chip = (id: string | null, label: ReactNode) => (
    <button
      key={id ?? 'all'}
      type="button"
      className={pick === id ? 'as-filter is-active' : 'as-filter'}
      aria-pressed={pick === id}
      onClick={() => onPick(id)}
    >
      {label}
    </button>
  )
  return (
    <div className="as-filters rv-pick" role="group" aria-labelledby={labelId}>
      <span id={labelId} className="as-filters-label text-muted">
        {t('transportation.yourStop')}
      </span>
      {chip(null, t('cardLabels.filterAll'))}
      {stops.map((s) => chip(s.id, <bdi>{s.name}</bdi>))}
    </div>
  )
}

/** The legend: only the codes and markers this card holds. */
function RoutesLegend({ data }: { data: TransportRoutesCard }) {
  const { t } = useTranslation()
  const groups = data.groups ?? []
  const directions = (['am', 'pm'] as const).filter((d) => groups.some((g) => g.direction === d))
  const stops = groups.length ? (data.stops ?? []) : []
  const hasGap =
    (data.areas ?? []).some((g) => g.rows.some((r) => r.status === 'notStated')) ||
    groups.some((g) => g.rows.some((r) => r.stops.some((s) => s.status === 'notStated')))
  if (!directions.length && !hasGap) return null
  return (
    <div className="ls-legend">
      {directions.map((d) => (
        <span key={d} className="ls-legend-item">
          <DirectionChip direction={d} />
          {t(`transportation.legend.${d}`)}
        </span>
      ))}
      {stops.some((s) => !s.campus) && (
        <span className="ls-legend-item">
          <StopMarker />
          {t('transportation.legend.neighborhood')}
        </span>
      )}
      {stops.some((s) => s.campus) && (
        <span className="ls-legend-item">
          <StopMarker campus />
          {t('transportation.legend.campus')}
        </span>
      )}
      {hasGap && <NotStatedLegendItem />}
    </div>
  )
}

/** The timed routes: picker, legend, then each group as a stop grid or as route
 *  lines. `children` are the card's place groups, which follow in the same run. */
function TimedRoutes({
  data,
  groups,
  children,
}: {
  data: TransportRoutesCard
  groups: TransportRouteGroup[]
  children: ReactNode
}) {
  const { t } = useTranslation()
  const ruler = useRef<HTMLDivElement>(null)
  const layout = useRoutesLayout(ruler, gridMinWidth(groups))
  const [picked, setPicked] = useState<string | null>(null)
  const headId = useId()
  const places = new Map((data.stops ?? []).map((s) => [s.id, s]))
  const neighborhood = (data.stops ?? []).filter((s) => !s.campus)
  const routeCount = groups.reduce((n, g) => n + g.rows.length, 0)
  const hasPicker = routeCount > 1 && neighborhood.length > 1
  // This component outlives a move between schools, so a pick must be one of ours.
  const place = hasPicker ? neighborhood.find((s) => s.id === picked) : undefined
  const pick = place?.id ?? null
  return (
    <div className="rv-card">
      {/* Zero height: its width is the card's, and a change of layout never resizes it. */}
      <div ref={ruler} aria-hidden="true" />
      {hasPicker && <StopPicker stops={neighborhood} pick={pick} onPick={setPicked} />}
      <RoutesLegend data={data} />
      {layout === 'grid' && (
        <p className="text-muted rv-grid-note">{t('transportation.gridHint')}</p>
      )}
      <div className="ls-groups">
        {groups.map((g, gi) => {
          const total = g.rows.length
          return (
            <div key={gi} className="ls-group">
              <div className="ls-group-head">
                <span id={`${headId}-${gi}`} className="ls-group-name">
                  {localizeMoneyText(g.name)}
                </span>
                <span className="text-muted ls-group-tally" aria-live="polite">
                  {place && total > 1
                    ? t('transportation.stopTally', {
                        count: g.rows.filter((r) => serves(r, pick)).length,
                        total,
                        stop: place.name,
                      })
                    : t('transportation.routes', { count: total })}
                </span>
              </div>
              {layout === 'grid' && g.columns ? (
                <StopGrid
                  group={g}
                  columns={g.columns}
                  places={places}
                  pick={pick}
                  labelledBy={`${headId}-${gi}`}
                />
              ) : (
                <RouteLines group={g} places={places} pick={pick} down={layout === 'down'} />
              )}
            </div>
          )
        })}
        {children}
      </div>
    </div>
  )
}

/** Bus Routes & Stops: the routes as a graphic, then groups of place rows for a
 *  school that publishes no stop order. */
function RoutesBody({ data }: { data: TransportRoutesCard }) {
  const groups = data.groups ?? []
  const areas = (data.areas ?? []).map((g, gi) => (
    <div key={`area-${gi}`} className="ls-group">
      <div className="ls-group-head">
        <span className="ls-group-name">{localizeMoneyText(g.name)}</span>
      </div>
      {g.rows.map((r, ri) => (
        <AreaRow key={ri} row={r} />
      ))}
    </div>
  ))
  return (
    <div className="ls-body">
      {groups.length > 0 ? (
        <TimedRoutes data={data} groups={groups}>
          {areas}
        </TimedRoutes>
      ) : (
        <>
          <RoutesLegend data={data} />
          <div className="ls-groups">{areas}</div>
        </>
      )}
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
