// The service-area map: Bus Routes & Stops for a school that publishes only the names of
// the towns and neighborhoods its buses reach (plan `servicemap`, Cannon first). Built to
// the design project page "Service Area Map Draft", for its look and layout only: the
// markers there were placed by hand, and ours come from the positions in the data file.
//
// Four rules are load-bearing:
//  - THE LIST HAS EVERY PLACE at every width, as text. The map is one picture with a text
//    alternative, so nothing is only in the picture.
//  - ON A CARD 760px WIDE OR LESS THE MAP IS NOT RENDERED, never rendered and hidden: its
//    text alternative would still be read aloud. What speaks of the map goes with it: the
//    campus key, a marker's note, "not placed on the map" and the positions' sources.
//  - THE MAP SHOWS NO STOP, NO ROUTE AND NO RIDE TIME, and its caption says so.
//  - NOTHING HERE PLACES ANYTHING. Every position is mapLayout()'s
//    (data/transportationMap.ts), which the build check runs too.

import { useMemo, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { localizeMoneyText, longDate } from '../lib/format.ts'
import { useCardWidth } from '../lib/useCardWidth.ts'
import { NotStatedChip, NotStatedLegendItem } from './GlancePrimitives.tsx'
import type { Source } from './SourceRow.tsx'
import {
  CAMPUS_HALF,
  kindOf,
  mapLayout,
  mapWidthFor,
  placedRows,
  type MapLabel,
  type PlaceKind,
  type ServiceMap,
} from '../data/transportationMap.ts'
import type { TransportPlace, TransportPlaces, TransportPoint } from '../data/transportation.ts'

/** The map's width for the card the strip sits in, or 0 for the list alone. */
const readMapWidth = (strip: HTMLElement, inner: number) =>
  mapWidthFor(strip.closest('.note-card')?.getBoundingClientRect().width ?? inner, inner)

/** A place's marker: a dot, an open circle, or a dot in a circle. They differ by shape. */
function Marker({ kind, x, y }: { kind: PlaceKind; x: number; y: number }) {
  return (
    <>
      {kind !== 'route' && <circle className="sa-stop" cx={x} cy={y} r={kind === 'both' ? 9 : 6} />}
      {kind !== 'stop' && <circle className="sa-area" cx={x} cy={y} r={kind === 'both' ? 5 : 5.5} />}
    </>
  )
}

/** The same marker beside a name in the legend or the list. */
function PlaceMarker({ kind }: { kind: PlaceKind }) {
  return (
    <svg className="sa-key" viewBox="0 0 22 22" aria-hidden="true">
      <Marker kind={kind} x={11} y={11} />
    </svg>
  )
}

const KIND_KEYS = {
  route: 'transportation.legend.onRoutes',
  stop: 'transportation.legend.withStop',
  both: 'transportation.legend.both',
} as const

/** The legend: only the markers this school has, and the campus only with the map. */
function PlacesLegend({ rows, withMap }: { rows: TransportPlace[]; withMap: boolean }) {
  const { t } = useTranslation()
  const kinds = (['route', 'stop', 'both'] as const).filter((k) => rows.some((r) => kindOf(r) === k))
  return (
    <div className="ls-legend">
      {kinds.map((k) => (
        <span key={k} className="ls-legend-item">
          <PlaceMarker kind={k} />
          {t(KIND_KEYS[k])}
        </span>
      ))}
      {withMap && (
        <span className="ls-legend-item">
          <span className="sa-school-key" aria-hidden="true" />
          {t('transportation.legend.campus')}
        </span>
      )}
      <NotStatedLegendItem />
    </div>
  )
}

function MapText({ label, className, children }: { label: MapLabel; className: string; children: string }) {
  return (
    <text className={className} x={label.x} y={label.y} textAnchor={label.anchor}>
      {children}
    </text>
  )
}

/** The map, as one image. Text in it is for the eye: the svg's label speaks for it. */
function ServiceAreaMap({ places, map }: { places: TransportPlaces; map: ServiceMap }) {
  const { t } = useTranslation()
  const { campus, north } = map
  return (
    <figure className="sa-figure">
      <svg className="sa-map" width={map.width} height={map.height} role="img" aria-label={localizeMoneyText(places.alt)}>
        {/* The label is the whole image to a screen reader, which reads the names from the list. */}
        <g aria-hidden="true">
          <line className="sa-axis" x1={campus.x} y1={0} x2={campus.x} y2={map.height} />
          <line className="sa-axis" x1={0} y1={campus.y} x2={map.width} y2={campus.y} />
          {map.rings.map((r) => (
            <circle key={r.miles} className="sa-ring" cx={campus.x} cy={campus.y} r={r.r} />
          ))}
          {map.rings.map(
            (r) =>
              r.label && (
                // Isolated, so an Arabic or Farsi unit sits on its own side of the number.
                <text key={r.miles} className="sa-ring-label" x={r.label.x} y={r.label.y}>
                  {`\u2068${t('transportation.map.miles', { count: r.miles })}\u2069`}
                </text>
              ),
          )}
          <g className="sa-north">
            <path d={`M${north.x + 4} ${north.y + 26}l8-26 8 26-8-6z`} />
            <text x={north.x + 12} y={north.y + 39} textAnchor="middle">
              {t('transportation.map.north')}
            </text>
          </g>
          {map.marks.map((m) => (
            <Marker key={m.name} kind={m.kind} x={m.x} y={m.y} />
          ))}
          <rect
            className="sa-school"
            x={campus.x - CAMPUS_HALF}
            y={campus.y - CAMPUS_HALF}
            width={CAMPUS_HALF * 2}
            height={CAMPUS_HALF * 2}
          />
          {map.marks.map((m) => (
            <MapText key={m.name} label={m.label} className="sa-label">
              {m.name}
            </MapText>
          ))}
          <MapText label={campus.label} className="sa-label sa-school-label">
            {places.campus.name}
          </MapText>
        </g>
      </svg>
      <figcaption className="text-muted">{t('transportation.map.caption')}</figcaption>
    </figure>
  )
}

/** Every place once, with its marker and what the school says of it. */
function PlaceList({ rows, withMap }: { rows: TransportPlace[]; withMap: boolean }) {
  const { t } = useTranslation()
  return (
    // Safari drops a list's semantics when its bullets are removed.
    <ul className="sa-list" role="list">
      {rows.map((r) => {
        const notes = [
          r.hasStop && t(r.onRoutes ? 'transportation.places.alsoStop' : 'transportation.places.stop'),
          withMap && (r.unplaced ? t('transportation.places.notPlaced') : r.note && localizeMoneyText(r.note)),
        ].filter(Boolean)
        return (
          <li key={r.name}>
            <PlaceMarker kind={kindOf(r)} />
            <bdi className="sa-name">{r.name}</bdi>
            {notes.length > 0 && (
              <span className="text-muted sa-notes">
                {notes.map((n, i) => (
                  <span key={i}>{n}</span>
                ))}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** The positions' sources, one line per place, campus first. */
function usePositionSources(places: TransportPlaces): Source[] {
  const { t } = useTranslation()
  const line = (place: string, at: TransportPoint): Source => ({
    label: t('transportation.map.sourceLine', {
      place,
      point: t(`transportation.map.point.${at.is}`),
      source: at.source.label,
      date: longDate(new Date(`${at.lookedUp}T12:00:00`)),
    }),
    url: at.source.url,
  })
  return [line(places.campus.name, places.campus.at), ...placedRows(places).map((r) => line(r.name, r.at))]
}

/** The legend, the heading, then the map with its list, or the list alone. `children` draws
 *  the card's note and sources, given the positions' sources while the map shows. */
export function ServiceAreaCard({
  places,
  children,
}: {
  places: TransportPlaces
  children: (positions: Source[]) => ReactNode
}) {
  const { t } = useTranslation()
  const strip = useRef<HTMLDivElement>(null)
  const width = useCardWidth(strip, readMapWidth, 0)
  const map = useMemo(() => (width ? mapLayout(places, width) : null), [places, width])
  const positions = usePositionSources(places)
  const withMap = map !== null
  return (
    <>
      <div ref={strip} aria-hidden="true" />
      <PlacesLegend rows={places.rows} withMap={withMap} />
      <div className="ls-group-head">
        <span className="ls-group-name">{localizeMoneyText(places.name)}</span>
        <span className="text-muted ls-group-tally">
          {t('transportation.places.tally', { count: places.rows.length })}
        </span>
      </div>
      <div className="sa-wrap" style={map ? { gridTemplateColumns: `${map.width + 2}px minmax(0, 1fr)` } : undefined}>
        {map && <ServiceAreaMap places={places} map={map} />}
        <div className="sa-side">
          <PlaceList rows={places.rows} withMap={withMap} />
          {places.more && <p className="text-muted sa-more">{localizeMoneyText(places.more)}</p>}
          <div className="sa-ns">
            <div className="sa-ns-head">
              <span className="sa-ns-name">{localizeMoneyText(places.gap.name)}</span>
              <NotStatedChip />
            </div>
            <p className="text-muted">{localizeMoneyText(places.gap.text)}</p>
          </div>
        </div>
      </div>
      {children(withMap ? positions : [])}
    </>
  )
}
