// The Day chart: Bus Routes & Stops for a school that publishes when a bus stops in
// each pickup area, but not which stops share a bus or in what order (plan `daychart`,
// Providence Day first). Built to Option B of the design project page "Pickup Areas
// Visual Options"; the plan lists where the built card differs from it.
//
// One row per pickup point, on one time scale: a circle at the morning pickup, a
// circle at each afternoon drop-off, and between them a hatched band for the time at
// school, which the school does not state. The scale is derived from the times
// (data/transportationPickups.ts). The layout is CSS only: it follows the card's own
// width through a container query.
//
// Three rules are load-bearing:
//  - NO TIME AT SCHOOL AND NO RIDE LENGTH is drawn, printed or implied. The band is
//    not to scale, and the line across it is dashed.
//  - A `morningOnly` or `askSchool` row prints its code in place of an afternoon time,
//    and its note says why. An `askSchool` row never draws a time the school's
//    pages disagree about: only its note may give it, beside what contradicts it.
//  - THE TRACK IS HIDDEN FROM SCREEN READERS. Each row carries one sentence that says
//    the same thing, so nobody hears a bare "7:00" and then hears it again.

import { useTranslation } from 'react-i18next'
import { localizeMoneyText } from '../lib/format.ts'
import { NotStatedChip, NotStatedLegendItem, StopMarker } from './GlancePrimitives.tsx'
import {
  areaCount,
  clock,
  dayScale,
  minutesOf,
  type DayScale,
  type HalfDay,
} from '../data/transportationPickups.ts'
import type { TransportPickupRow, TransportPickups } from '../data/transportation.ts'

/** A code sits this far inside the afternoon zone, in percent. */
const CODE_INSET = 2

const pct = (n: number) => `${Number(n.toFixed(3))}%`

/** What each mark on the chart means. */
function DayLegend() {
  const { t } = useTranslation()
  return (
    <div className="ls-legend">
      <NotStatedLegendItem />
      <span className="ls-legend-item">
        <StopMarker />
        {t('transportation.legend.stopTime')}
      </span>
      <span className="ls-legend-item">
        <span className="pv-band-key" aria-hidden="true" />
        {t('transportation.legend.atSchool')} <NotStatedChip />
      </span>
    </div>
  )
}

function Band({ scale }: { scale: DayScale }) {
  return (
    <span
      className="pv-band"
      style={{ insetInlineStart: pct(scale.band.start), width: pct(scale.band.width) }}
    />
  )
}

/** The zone names and the clock times, above the rows. */
function DayAxis({ scale }: { scale: DayScale }) {
  const { t } = useTranslation()
  const parts = [
    ...scale.zones.map((z) => ({
      start: z.start,
      width: z.width,
      className: 'pv-win-label',
      label: t(z.half === 'am' ? 'transportation.pickups.morning' : 'transportation.pickups.afternoon'),
    })),
    { ...scale.band, className: 'pv-band-label', label: t('transportation.pickups.atSchool') },
  ].sort((a, b) => a.start - b.start)
  return (
    <div className="pv-drow pv-axis" aria-hidden="true">
      <div />
      <div className="pv-track" style={{ gridTemplateColumns: parts.map((p) => pct(p.width)).join(' ') }}>
        <Band scale={scale} />
        {parts.map((p) => (
          <span key={p.start} className={p.className}>
            {p.label}
          </span>
        ))}
        {scale.ticks.map(
          (k) =>
            k.label && (
              // The span is placed, not the <bdi>: a <bdi> of digits runs left to right,
              // so its own inline start would be the wrong side in Farsi and Arabic.
              <span
                key={`${k.half}${k.minute}`}
                className="pv-tick-label"
                style={{ insetInlineStart: pct(k.at) }}
              >
                <bdi>{k.label}</bdi>
              </span>
            ),
        )}
      </div>
    </div>
  )
}

/** A circle on the line, with its time above it. */
function Point({ at, time }: { at: number; time: string }) {
  return (
    <span className="pv-pt" style={{ insetInlineStart: pct(at) }}>
      <bdi className="pv-pt-time">{clock(time)}</bdi>
      <StopMarker />
    </span>
  )
}

/** One stretch of line, solid or dashed. */
function Segment({ from, to, dashed }: { from: number; to: number; dashed?: boolean }) {
  return (
    <span
      className={dashed ? 'pv-seg is-dash' : 'pv-seg'}
      style={{ insetInlineStart: pct(from), width: pct(to - from) }}
    />
  )
}

/** One row's line across the day. */
function DayTrack({ row, scale }: { row: TransportPickupRow; scale: DayScale }) {
  const { t } = useTranslation()
  const place = (half: HalfDay, times: string[]) =>
    times.flatMap((time) => {
      const minute = minutesOf(time, half)
      return minute === null ? [] : [{ time, at: scale.at(half, minute) }]
    })
  const pickups = place('am', row.pickup ? [row.pickup] : [])
  const dropoffs = place('pm', row.dropoffs ?? [])
  const bandStart = scale.band.start
  const bandEnd = bandStart + scale.band.width
  // The dashes join two halves of a day, so a chart with one zone has none.
  const crosses = pickups.length > 0 && (dropoffs.length > 0 || row.afternoon === 'askSchool')
  return (
    <div className="pv-track" aria-hidden="true">
      <Band scale={scale} />
      {scale.ticks.map((k) => (
        <span key={`${k.half}${k.minute}`} className="pv-tick" style={{ insetInlineStart: pct(k.at) }} />
      ))}
      {pickups.length > 0 && <Segment from={pickups[0].at} to={bandStart} />}
      {crosses && <Segment from={bandStart} to={bandEnd} dashed />}
      {dropoffs.length > 0 && <Segment from={bandEnd} to={dropoffs[dropoffs.length - 1].at} />}
      {[...pickups, ...dropoffs].map((p) => (
        <Point key={p.at} at={p.at} time={p.time} />
      ))}
      {row.afternoon && (
        <span className="pv-pt-code" style={{ insetInlineStart: pct(bandEnd + CODE_INSET) }}>
          <span className="ls-code" data-tone={row.afternoon === 'askSchool' ? 'ns' : 'ref'}>
            {t(`transportation.code.${row.afternoon}`)}
          </span>
        </span>
      )}
    </div>
  )
}

/** One pickup point: its names, its line, and the same facts as a sentence. */
function PickupRow({ row, scale }: { row: TransportPickupRow; scale: DayScale }) {
  const { t } = useTranslation()
  const { pickup } = row
  const dropoff = row.dropoffs?.reduce((a, b) => t('transportation.pickups.or', { a, b }))
  // A translated time can end in "p.m.", which would double the sentence's own period. In
  // Farsi and Arabic the time already carries a direction mark after that period.
  const once = (s: string) => s.replace(/\.(\u200e?)\./g, '.$1')
  const kind = row.afternoon ?? (pickup && dropoff ? 'both' : pickup ? 'pickup' : 'dropoff')
  return (
    <li className="pv-drow">
      <div className="pv-area">
        {/* The <bdi> sits inside, so a long name that wraps stays on its own side in RTL. */}
        <span className="pv-area-name">
          <bdi>{row.area}</bdi>
        </span>
        <span className="pv-place-sm">
          <bdi>{row.stop}</bdi>
        </span>
        {row.detail && (
          <span className="text-muted pv-where-sm">{localizeMoneyText(row.detail)}</span>
        )}
        <span className="rv-sr">
          {localizeMoneyText(once(t(`transportation.pickups.sr.${kind}`, { pickup, dropoff })))}
        </span>
      </div>
      <DayTrack row={row} scale={scale} />
      {row.note && <p className="text-muted pv-drow-note">{localizeMoneyText(row.note)}</p>}
    </li>
  )
}

/** The legend, the heading, then the chart. */
export function PickupDayChart({ pickups }: { pickups: TransportPickups }) {
  const { t } = useTranslation()
  const scale = dayScale(pickups.rows)
  const morning = scale.zones.some((z) => z.half === 'am')
  return (
    <>
      <DayLegend />
      <div className="ls-group-head">
        <span className="ls-group-name">{localizeMoneyText(pickups.name)}</span>
        <span className="text-muted ls-group-tally">
          {t(morning ? 'transportation.pickups.tally' : 'transportation.pickups.tallyAfternoon', {
            count: areaCount(pickups.rows),
          })}
        </span>
      </div>
      <div className="pv-day">
        <DayAxis scale={scale} />
        {/* Safari drops a list's semantics when its bullets are removed. */}
        <ul className="pv-rows" role="list">
          {pickups.rows.map((r) => (
            <PickupRow key={`${r.area}|${r.stop}`} row={r} scale={scale} />
          ))}
        </ul>
      </div>
    </>
  )
}
