// The departure board: Bus Routes & Stops for a school that publishes when each bus leaves
// its stop and when buses leave school, but no arrival times, and whose routes are mostly
// one stop each (plan `transportlatin`, Charlotte Latin first). Built to the design project
// page "Transportation & Carpool Section - Charlotte Latin"; the plan lists where the built
// card differs from the page that was approved.
//
// It has two forms and draws one at a time, from the card's own width (lib/useCardWidth.ts):
// a table with a column per time, or one block per stop on a narrow card and on paper. Both
// draw the same data, and the picked rider lives above them, so it survives a change of form.
//
// Four rules are load-bearing:
//  - A CIRCLE IS A BUS LEAVING THE STOP AND A SQUARE IS A BUS LEAVING SCHOOL, never an
//    arrival. When a bus reaches school or a stop is NOT STATED: a hatched column that the
//    line crosses dashed, and a line that fades out after the last square.
//  - COLUMNS ARE IN ORDER, NOT TO SCALE, and a line crossing an empty column is no bus.
//  - THE PICKER FADES, IT NEVER HIDES. A time with no published grades stays lit.
//  - THE LINES, MARKS AND CHIPS ARE HIDDEN FROM SCREEN READERS. Each stop's header carries
//    one sentence that says the same thing, and the picker does not change it.

import { useCallback, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { listText, localizeMoneyText } from '../lib/format.ts'
import { useCardWidth } from '../lib/useCardWidth.ts'
import { ChipPicker, NotStatedChip, NotStatedLegendItem, StopMarker } from './GlancePrimitives.tsx'
import {
  SLIM_ZONE,
  boardColumns,
  boardForm,
  boardMinWidth,
  type BoardColumns,
  type BoardForm,
} from '../data/transportationDepartures.ts'
import { clock, clockOf, minutesOf } from '../data/transportationPickups.ts'
import type {
  TransportDepartureGroup,
  TransportDepartureStop,
  TransportDepartures,
  TransportSchoolDeparture,
} from '../data/transportation.ts'

/* ----------------------------------------------------------------- icons -- */

/** Path for path from the design page. */
const ICONS = {
  sunrise: 'M3 18h18M7 18a5 5 0 0 1 10 0M12 9V3M9 6l3-3 3 3M4.5 11.5l1.5 1.2M19.5 11.5L18 12.7',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  school: 'M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5',
  walk: 'M14.6 4a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0M12 8l-1 6 3 3 1 5M11 14l-3 7M12 8l-4 2-1 3M12.5 8.5l2 3 3 1',
} as const

function BoardIcon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg
      className="dp-ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  )
}

/* ------------------------------------------------------------ primitives -- */

/** What both forms need: the columns, and which grades the reader picked. */
type BoardView = {
  columns: BoardColumns
  /** The picked rider's id, or null for All grades. */
  rider: string | null
}

const cls = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

/** Is this time one the picked rider cannot take? Never when the school gives no grades. */
const isOff = (rider: string | null, riders?: string[]) =>
  rider !== null && riders !== undefined && !riders.includes(rider)

const gradesOf = (c: TransportSchoolDeparture) => c.grades && (c.starred ? `${c.grades}*` : c.grades)

function Grades({ children }: { children?: string }) {
  if (!children) return null
  return (
    <span className="dp-grade">
      <bdi>{children}</bdi>
    </span>
  )
}

/** A circle or a square on the line, its time under it, and its grades when given. */
function Mark({ time, school, off, grades }: { time: string; school?: boolean; off: boolean; grades?: string }) {
  return (
    <span className="dp-mk" data-off={off || undefined} aria-hidden="true">
      <StopMarker campus={school} />
      {/* The span is placed, not the <bdi>: a <bdi> of digits runs left to right. */}
      <span className="rv-time">
        <bdi>{clock(time)}</bdi>
      </span>
      <Grades>{grades}</Grades>
    </span>
  )
}

function Badge({ children, walk }: { children: ReactNode; walk?: boolean }) {
  return (
    <span className={walk ? 'dp-badge is-walk' : 'dp-badge'} aria-hidden="true">
      {walk ? children : <span>{children}</span>}
    </span>
  )
}

/** When buses leave this stop, and when they leave school for it, as sentences. */
function useTimesSentence(columns: BoardColumns) {
  const { t } = useTranslation()
  // A translated time can end in "p.m.", which would double the sentence's own period. In
  // Farsi and Arabic the time already carries a direction mark after that period.
  const once = (s: string) => s.replace(/\.(\u200e?)\./g, '.$1')
  const times = (list: { time: string; grades?: string }[]) =>
    listText(
      list.map((m) =>
        m.grades ? t('transportation.departures.sr.timeFor', { time: m.time, grades: m.grades }) : m.time,
      ),
    )
  return (row: TransportDepartureStop) => {
    const leaves = [...columns.dismissals, ...columns.activities].filter((c) => row.afternoons.includes(c.id))
    return [
      row.mornings.length > 0 && t('transportation.departures.sr.leavesStop', { times: times(row.mornings) }),
      leaves.length > 0 && t('transportation.departures.sr.leavesSchool', { times: times(leaves.map((c) => ({ time: c.time, grades: gradesOf(c) }))) }),
    ]
      .filter((s) => s !== false)
      .map((s) => localizeMoneyText(once(s)))
      .join(' ')
  }
}

/** A stop's badge, name and address. `sentence` is what a screen reader hears of its times. */
function StopName({ row, sentence }: { row: TransportDepartureStop; sentence?: string }) {
  const { t } = useTranslation()
  return (
    <span className="dp-stop">
      <Badge>{row.route}</Badge>
      <span className="dp-txt">
        <span className="rv-sr">
          {t('transportation.departures.sr.stop', { route: row.route, stop: row.stop })} {sentence}
        </span>
        <span className="dp-name" aria-hidden="true">
          <bdi>{row.stop}</bdi>
        </span>
        {row.address && (
          <span className="dp-addr text-muted">
            <bdi>{row.address}</bdi>
          </span>
        )}
        {row.detail && <span className="dp-addr text-muted">{localizeMoneyText(row.detail)}</span>}
      </span>
    </span>
  )
}

/** The one line a shared group draws: a walking figure in place of a route number. */
function SharedName({ count, sentence }: { count: number; sentence: string }) {
  const { t } = useTranslation()
  return (
    <span className="dp-stop">
      <Badge walk>
        <BoardIcon name="walk" />
      </Badge>
      <span className="dp-txt">
        <span className="dp-name">{t('transportation.departures.shared', { count })}</span>
        <span className="dp-addr text-muted">{t('transportation.departures.sharedSub')}</span>
        <span className="rv-sr"> {sentence}</span>
      </span>
    </span>
  )
}

/** A shared group's stops, once each, and any group's note. */
function GroupFoot({ group }: { group: TransportDepartureGroup }) {
  return (
    <>
      {group.shared && (
        // Safari drops a list's semantics when its bullets are removed.
        <ul className="dp-tiles" role="list">
          {group.rows.map((r) => (
            <li key={`${r.route}|${r.stop}`}>
              <StopName row={r} />
            </li>
          ))}
        </ul>
      )}
      {group.note && <p className="dp-gnote">{localizeMoneyText(group.note)}</p>}
    </>
  )
}

function useTally(group: TransportDepartureGroup): string {
  const { t } = useTranslation()
  const morning = !group.shared && group.rows.some((r) => r.mornings.length)
  return t(`transportation.departures.${morning ? 'tallyMorning' : 'tally'}`, { count: group.rows.length })
}

/** The group's stops as the board draws them: a shared group is one line. */
const linesOf = (group: TransportDepartureGroup) => (group.shared ? group.rows.slice(0, 1) : group.rows)

/** One stop's cells for each half of the day. The line starts at the first circle, runs on
 *  into school, comes out of it to the last square, and fades. */
function cellsOf(row: TransportDepartureStop, { columns, rider }: BoardView, withGrades: boolean) {
  const mornings = columns.mornings.map((minute) =>
    row.mornings.find((m) => minutesOf(m.time, 'am') === minute),
  )
  const first = mornings.findIndex(Boolean)
  const leaves = [...columns.dismissals, ...columns.activities]
  const last = leaves.reduce((at, c, i) => (row.afternoons.includes(c.id) ? i : at), -1)
  return {
    am: mornings.map((m, i) => ({
      key: String(columns.mornings[i]),
      className: cls('z-am', i === 0 && 'dp-edge', first >= 0 && (i === first ? 'is-first' : i > first && 'is-through')),
      mark: m && <Mark time={m.time} off={isOff(rider, m.riders)} grades={m.grades} />,
    })),
    pm: leaves.map((c, i) => ({
      key: c.id,
      className: cls(
        c.kind === 'activity' ? 'z-act' : 'z-day',
        (i === 0 || i === columns.dismissals.length) && 'dp-edge',
        i === last ? 'is-tail' : i < last && 'is-through',
      ),
      mark: row.afternoons.includes(c.id) && (
        <Mark time={c.time} school off={isOff(rider, c.riders)} grades={withGrades ? gradesOf(c) : undefined} />
      ),
    })),
  }
}

const schoolClass = (row: TransportDepartureStop) =>
  cls('dp-school', row.mornings.length > 0 && 'in', row.afternoons.length > 0 && 'out')

/* ------------------------------------------------------------- wide form -- */

function ZoneHead({ icon, zone, span }: { icon: keyof typeof ICONS; zone: 'morning' | 'dismissal' | 'activity'; span: number }) {
  const { t } = useTranslation()
  if (!span) return null
  return (
    <th colSpan={span} scope="colgroup" className={cls(`zh-${zone}`, span < SLIM_ZONE && 'is-slim')}>
      <span className="dp-zi">
        <BoardIcon name={icon} />
        <span>
          <b>{t(`transportation.departures.${zone}`)}</b>
          <i>{t(`transportation.departures.${zone}Sub`)}</i>
        </span>
      </span>
    </th>
  )
}

/** The chip that fills a half of the day with no bus. */
function OnlyCell({ code, span, className }: { code: 'morningOnly' | 'afternoonOnly'; span: number; className: string }) {
  const { t } = useTranslation()
  if (!span) return null
  return (
    <td colSpan={span} className={cls(className, 'dp-edge dp-none')}>
      <span className="ls-code" aria-hidden="true">
        {t(`transportation.code.${code}`)}
      </span>
    </td>
  )
}

function BoardTable({ departures, view }: { departures: TransportDepartures; view: BoardView }) {
  const { t } = useTranslation()
  const { mornings, dismissals, activities } = view.columns
  const leaves = [...dismissals, ...activities]
  const sentence = useTimesSentence(view.columns)
  return (
    <table className="dp-table" aria-label={t('transportation.departures.routeAndStop')}>
      <thead>
        <tr className="dp-zones">
          <td className="dp-corner" />
          <ZoneHead icon="sunrise" zone="morning" span={mornings.length} />
          <th className="zh-sch" scope="col" rowSpan={2}>
            <BoardIcon name="school" />
            <b>{t('transportation.departures.atSchool')}</b>
          </th>
          <ZoneHead icon="sun" zone="dismissal" span={dismissals.length} />
          <ZoneHead icon="moon" zone="activity" span={activities.length} />
        </tr>
        <tr className="dp-times">
          <th scope="col" className="dp-corner">
            {t('transportation.departures.routeAndStop')}
          </th>
          {mornings.map((minute, i) => (
            <th key={minute} scope="col" className={cls('z-am', i === 0 && 'dp-edge')}>
              <bdi>{clockOf(minute)}</bdi>
            </th>
          ))}
          {leaves.map((c, i) => (
            <th
              key={c.id}
              scope="col"
              className={cls(c.kind === 'activity' ? 'z-act' : 'z-day', (i === 0 || i === dismissals.length) && 'dp-edge')}
              data-off={isOff(view.rider, c.riders) || undefined}
            >
              <bdi>{clock(c.time)}</bdi>
              <Grades>{gradesOf(c)}</Grades>
            </th>
          ))}
        </tr>
      </thead>
      {departures.groups.map((g, gi) => (
        <BoardGroup key={gi} group={g} view={view} span={mornings.length + leaves.length + 2} sentence={sentence} />
      ))}
    </table>
  )
}

function BoardGroup({
  group,
  view,
  span,
  sentence,
}: {
  group: TransportDepartureGroup
  view: BoardView
  span: number
  sentence: (row: TransportDepartureStop) => string
}) {
  const tally = useTally(group)
  const { mornings, dismissals, activities } = view.columns
  return (
    <tbody>
      <tr className="dp-group">
        <th colSpan={span} scope="rowgroup">
          <span className="dp-gh">
            <span className="ls-group-name">{localizeMoneyText(group.name)}</span>
            <span className="text-muted ls-group-tally">{tally}</span>
          </span>
        </th>
      </tr>
      {linesOf(group).map((r) => {
        const { am, pm } = cellsOf(r, view, false)
        const cells = (list: typeof am | typeof pm) =>
          list.map((c) => (
            <td key={c.key} className={c.className}>
              {c.mark}
            </td>
          ))
        return (
          <tr key={`${r.route}|${r.stop}|${r.address ?? r.detail}`} className="dp-row">
            <th scope="row">
              {group.shared ? (
                <SharedName count={group.rows.length} sentence={sentence(r)} />
              ) : (
                <StopName row={r} sentence={sentence(r)} />
              )}
            </th>
            {r.mornings.length ? cells(am) : <OnlyCell code="afternoonOnly" span={mornings.length} className="z-am" />}
            <td className={schoolClass(r)} />
            {r.afternoons.length ? (
              cells(pm)
            ) : (
              <OnlyCell code="morningOnly" span={dismissals.length + activities.length} className="z-day" />
            )}
          </tr>
        )
      })}
      {(group.shared || group.note) && (
        <tr className="dp-foot">
          <td colSpan={span}>
            <GroupFoot group={group} />
          </td>
        </tr>
      )}
    </tbody>
  )
}

/* ----------------------------------------------------------- narrow form -- */

/** One line of a block: its AM or PM code, then a column per time and a strip of school. */
function Lane({ half, row, view }: { half: 'am' | 'pm'; row: TransportDepartureStop; view: BoardView }) {
  const { t } = useTranslation()
  const cells = cellsOf(row, view, true)[half]
  const school = <span className={cls('dp-school', half === 'am' ? 'in' : 'out')} />
  return (
    <div className={`dp-lane is-${half}`} style={{ '--dp-cols': cells.length } as CSSProperties} aria-hidden="true">
      <span className="ls-code">{t(`transportation.code.${half}`)}</span>
      {half === 'pm' && school}
      {cells.map((c) => (
        <span key={c.key} className={c.className}>
          {c.mark}
        </span>
      ))}
      {half === 'am' && school}
    </div>
  )
}

function BlockGroup({ group, view }: { group: TransportDepartureGroup; view: BoardView }) {
  const tally = useTally(group)
  const sentence = useTimesSentence(view.columns)
  return (
    <div className="ls-group">
      <div className="ls-group-head">
        <span className="ls-group-name">{localizeMoneyText(group.name)}</span>
        <span className="text-muted ls-group-tally">{tally}</span>
      </div>
      <ul className="dp-blocks" role="list">
        {linesOf(group).map((r) => (
          <li key={`${r.route}|${r.stop}|${r.address ?? r.detail}`} className="dp-block">
            {group.shared ? (
              <SharedName count={group.rows.length} sentence={sentence(r)} />
            ) : (
              <StopName row={r} sentence={sentence(r)} />
            )}
            {r.mornings.length > 0 && <Lane half="am" row={r} view={view} />}
            {r.afternoons.length > 0 && <Lane half="pm" row={r} view={view} />}
          </li>
        ))}
      </ul>
      <GroupFoot group={group} />
    </div>
  )
}

/* ------------------------------------------------------------------ card -- */

/** What each mark means. A half of the day the school says nothing of has no mark to explain. */
function BoardLegend({ morning, afternoon }: { morning: boolean; afternoon: boolean }) {
  const { t } = useTranslation()
  return (
    <div className="ls-legend">
      <NotStatedLegendItem />
      {morning && (
        <span className="ls-legend-item">
          <StopMarker />
          {t('transportation.legend.leavesStop')}
        </span>
      )}
      {afternoon && (
        <span className="ls-legend-item">
          <StopMarker campus />
          {t('transportation.legend.leavesSchool')}
        </span>
      )}
      {morning && (
        <span className="ls-legend-item">
          <span className="pv-band-key" aria-hidden="true" />
          {t('transportation.legend.reachesSchool')} <NotStatedChip />
        </span>
      )}
      {afternoon && (
        <span className="ls-legend-item">
          <span className="dp-key" aria-hidden="true" />
          {t('transportation.legend.reachesStop')} <NotStatedChip />
        </span>
      )}
    </div>
  )
}

/** The picker, the legend, the board in the form that fits, then its notes. */
export function DepartureBoard({ departures }: { departures: TransportDepartures }) {
  const { t } = useTranslation()
  const strip = useRef<HTMLDivElement>(null)
  const columns = useMemo(() => boardColumns(departures), [departures])
  const min = boardMinWidth(departures)
  const read = useCallback((_: HTMLElement, width: number) => boardForm(width, min), [min])
  const form = useCardWidth<BoardForm>(strip, read, 'blocks')
  const [picked, setPicked] = useState<string | null>(null)
  const riders = departures.riders ?? []
  const hasPicker = riders.length > 1
  // This component outlives a move between schools, so a pick must be one of ours.
  const rider = hasPicker && riders.some((r) => r.id === picked) ? picked : null
  const view = { columns, rider }
  return (
    <div className="dp-card">
      {/* Zero height: its width is the card's, and a change of form never resizes it. */}
      <div ref={strip} aria-hidden="true" />
      {hasPicker && (
        <ChipPicker
          label={t('transportation.departures.yourRider')}
          all={t('transportation.departures.allGrades')}
          options={riders.map((r) => ({ id: r.id, name: localizeMoneyText(r.name) }))}
          pick={rider}
          onPick={setPicked}
        />
      )}
      <BoardLegend morning={columns.mornings.length > 0} afternoon={departures.leavesSchool.length > 0} />
      {form === 'board' ? (
        <BoardTable departures={departures} view={view} />
      ) : (
        <div className="ls-groups">
          {departures.groups.map((g, gi) => (
            <BlockGroup key={gi} group={g} view={view} />
          ))}
        </div>
      )}
      {departures.starNote && <p className="dp-gnote">{localizeMoneyText(departures.starNote)}</p>}
      <p className="dp-gnote">
        {t('transportation.departures.hint')}
      </p>
    </div>
  )
}
