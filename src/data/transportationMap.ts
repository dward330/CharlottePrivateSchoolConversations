// The service-area map: where each named place lies from campus, for a school that
// publishes only the names of the places its buses reach (plan `servicemap`, Cannon
// first, from the design project page "Service Area Map Draft").
//
// Everything here is DERIVED from the stored latitudes and longitudes, never typed:
// the scale, the rings, and the side of its marker each name sits on. North is up, and
// every marker has its true bearing and straight-line distance from campus on one scale.
// The map is laid out for the width it is drawn at, never shrunk, so its names are the
// same size on every card. The same inputs give the same map in every browser: name
// widths come from a table, not from the page's font.
//
// Its own file for the reason transportationAsk.ts is: check:transportation runs these
// same rules under plain Node. Never add a glob or a value import of ./transportation.ts
// here.

import type { TransportPlace, TransportPlacedPlace, TransportPlaces } from './transportation.ts'

/** A card this wide or narrower, in px, shows the list alone (user, 2026-12-25). */
export const LIST_ONLY_MAX = 760
/** The space between the map and the list, in px. */
export const MAP_GAP = 22
/** The widths, in px, at which the check proves every name fits. No map is drawn outside them. */
export const MIN_MAP = 410
export const MAX_MAP = 560
/** With fewer places than this on the map, the list alone says as much. */
export const MIN_PLACES = 3

const NAME_SIZE = 13
const CAMPUS_NAME_SIZE = 15
const RING_STEPS = [1, 2, 5, 10, 20, 25, 50, 100]
const MAX_RINGS = 5
/** The tallest map, as a multiple of its width. */
const MAX_ASPECT = 1.12
const SIDE_PAD = 20
const END_PAD = 22
/** Half the campus square's side. */
export const CAMPUS_HALF = 7
/** Room for a ring label in the longest of the ten languages. */
const RING_LABEL = { width: 48, height: 14 }
const NORTH = { width: 24, height: 40 }
/** Where a ring's label may sit, as bearings from campus: on an axis, else between them. */
const RING_BEARINGS = [0, 180, 90, 270, 15, 345, 30, 330, 45, 315, 60, 300, 75, 285, 105, 255, 120, 240, 135, 225, 150, 210, 165, 195]
const EARTH_MILES = 3958.7613
const SEARCH_LIMIT = 60_000

/** Barlow's letter widths at 1px, measured in Chrome and rounded up. The campus name is
 *  Barlow Condensed, which is narrower. */
const LETTERS: Record<string, number> = {
  '0': 0.57, '1': 0.35, '2': 0.54, '3': 0.52, '4': 0.56, '5': 0.52, '6': 0.52, '7': 0.48, '8': 0.53, '9': 0.53,
  ' ': 0.2, '!': 0.32, '"': 0.27, '#': 0.66, '&': 0.66, "'": 0.14, '(': 0.27, ')': 0.27, ',': 0.27, '-': 0.4, '.': 0.28, '/': 0.4,
  A: 0.61, B: 0.63, C: 0.61, D: 0.62, E: 0.61, F: 0.57, G: 0.62, H: 0.66, I: 0.26, J: 0.58, K: 0.62, L: 0.57, M: 0.72,
  N: 0.68, O: 0.63, P: 0.6, Q: 0.58, R: 0.62, S: 0.59, T: 0.57, U: 0.65, V: 0.59, W: 0.88, X: 0.59, Y: 0.57, Z: 0.55,
  a: 0.52, b: 0.55, c: 0.52, d: 0.55, e: 0.54, f: 0.36, g: 0.54, h: 0.54, i: 0.26, j: 0.25, k: 0.51, l: 0.23, m: 0.83,
  n: 0.54, o: 0.55, p: 0.56, q: 0.56, r: 0.37, s: 0.49, t: 0.37, u: 0.54, v: 0.48, w: 0.73, x: 0.48, y: 0.47, z: 0.45,
}

/** On the school's list of bus areas, on its list of neighborhoods with a stop, or on both. */
export type PlaceKind = 'route' | 'stop' | 'both'

type LatLon = { lat: number; lon: number }
type Box = { x0: number; y0: number; x1: number; y1: number }
type Side = 'E' | 'W' | 'N' | 'S' | 'NE' | 'SE' | 'NW' | 'SW'

/** A name on the map: where its baseline starts, ends or is centered. */
export type MapLabel = { x: number; y: number; anchor: 'start' | 'middle' | 'end'; box: Box }
export type MapMark = { name: string; kind: PlaceKind; x: number; y: number; label: MapLabel }
export type MapRing = { miles: number; r: number; label: { x: number; y: number } | null }
export type ServiceMap = {
  width: number
  height: number
  /** Pixels per mile. */
  scale: number
  campus: { x: number; y: number; label: MapLabel }
  rings: MapRing[]
  marks: MapMark[]
  /** The top left corner of the north arrow. */
  north: { x: number; y: number }
}

export const kindOf = (p: TransportPlace): PlaceKind =>
  p.onRoutes && p.hasStop ? 'both' : p.hasStop ? 'stop' : 'route'

/** The space a marker takes from its center, in px. */
const REACH: Record<PlaceKind, number> = { both: 10, stop: 7, route: 5.5 }

const placed = (p: TransportPlace): p is TransportPlacedPlace => p.at !== undefined
export const placedRows = (places: TransportPlaces): TransportPlacedPlace[] => places.rows.filter(placed)

const sortKey = (name: string) => name.replace(/^The\s+/i, '')
/** The list's order: alphabetical, ignoring a leading "The". */
export const placeOrder = (a: { name: string }, b: { name: string }): number =>
  sortKey(a.name).localeCompare(sortKey(b.name), 'en')

const rad = (deg: number) => (deg * Math.PI) / 180

/** Straight-line miles from one point to another, and the bearing in degrees from north. */
export function distanceAndBearing(from: LatLon, to: LatLon): { miles: number; bearing: number } {
  const [a, b] = [rad(from.lat), rad(to.lat)]
  const dLon = rad(to.lon - from.lon)
  const h = Math.sin((b - a) / 2) ** 2 + Math.cos(a) * Math.cos(b) * Math.sin(dLon / 2) ** 2
  const turn = Math.atan2(Math.sin(dLon) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(dLon))
  return { miles: 2 * EARTH_MILES * Math.asin(Math.sqrt(h)), bearing: ((turn * 180) / Math.PI + 360) % 360 }
}

/** The smallest round number of miles between rings that needs five rings or fewer. */
export const ringStep = (farthest: number): number =>
  RING_STEPS.find((s) => farthest / s <= MAX_RINGS) ?? RING_STEPS[RING_STEPS.length - 1]

/** The map's width in px for a card, or 0 for the list alone. `card` is the card's outer
 *  width and `inner` the room inside it, which the map and the list split 1.55 to 1. */
export function mapWidthFor(card: number, inner: number): number {
  if (card <= LIST_ONLY_MAX) return 0
  const width = Math.min(MAX_MAP, Math.floor(((inner - MAP_GAP) * 1.55) / 2.55) - 2)
  return width >= MIN_MAP ? width : 0
}

/** Accents and the direction marks a Farsi or Arabic page adds take no room. */
const textWidth = (text: string, size: number) =>
  [...text.normalize('NFD').replace(/[\p{M}\p{Cf}]/gu, '')].reduce((n, c) => n + (LETTERS[c] ?? LETTERS.W), 0) * size

const overlap = (a: Box, b: Box, gap: number) =>
  a.x0 < b.x1 + gap && b.x0 < a.x1 + gap && a.y0 < b.y1 + gap && b.y0 < a.y1 + gap

const around = (x: number, y: number, reach: number): Box => ({ x0: x - reach, y0: y - reach, x1: x + reach, y1: y + reach })

/** The name's place on one side of a marker, `reach` px from its center. */
function labelAt(side: Side, x: number, y: number, reach: number, width: number, size: number): MapLabel {
  const h = size * 1.2
  const near = reach + 4
  const diagonal = side.length === 2
  const down = side.startsWith('S')
  const up = side.startsWith('N')
  const y0 = diagonal
    ? down ? y + reach * 0.7 : y - reach * 0.7 - h
    : down ? y + near - 2 : up ? y - near - h + 2 : y - h / 2
  const dx = diagonal ? reach * 0.7 + 3 : near
  const anchor = side.endsWith('E') ? 'start' : side.endsWith('W') ? 'end' : 'middle'
  const at = anchor === 'start' ? x + dx : anchor === 'end' ? x - dx : x
  const x0 = anchor === 'start' ? at : anchor === 'end' ? at - width : at - width / 2
  return { x: at, y: y0 + size * 0.95, anchor, box: { x0, y0, x1: x0 + width, y1: y0 + h } }
}

/** A place's sides in order of preference: away from campus first. */
const sidesFor = (east: boolean): Side[] =>
  east ? ['E', 'W', 'N', 'S', 'NE', 'SE', 'NW', 'SW'] : ['W', 'E', 'N', 'S', 'NW', 'SW', 'NE', 'SE']
const CAMPUS_SIDES: Side[] = ['SE', 'E', 'S', 'NE', 'SW', 'N', 'W', 'NW']

type Item = { x: number; y: number; reach: number; width: number; size: number; sides: Side[] }
type Spot = { label: MapLabel; cost: number }

/** One side for every name, with the lowest total preference cost, or null when no
 *  combination is clear. The name with the fewest spots is settled first. */
function placeNames(items: Item[], frame: Box, blocked: Box[]): MapLabel[] | null {
  const options = items.map((it, i) =>
    it.sides.flatMap((side, cost): Spot[] => {
      const label = labelAt(side, it.x, it.y, it.reach, it.width, it.size)
      const b = label.box
      const inside = b.x0 >= frame.x0 && b.x1 <= frame.x1 && b.y0 >= frame.y0 && b.y1 <= frame.y1
      return inside && !blocked.some((o, j) => j !== i && overlap(b, o, 2)) ? [{ label, cost }] : []
    }),
  )
  if (options.some((o) => !o.length)) return null
  const order = items.map((_, i) => i).sort((a, b) => options[a].length - options[b].length || a - b)
  let best: MapLabel[] | null = null
  let bestCost = Infinity
  let steps = 0
  const chosen: MapLabel[] = []
  const settle = (depth: number, cost: number) => {
    if (cost >= bestCost || steps++ > SEARCH_LIMIT) return
    if (depth === order.length) {
      bestCost = cost
      best = [...chosen]
      return
    }
    const i = order[depth]
    for (const o of options[i]) {
      if (order.slice(0, depth).some((j) => overlap(chosen[j].box, o.label.box, 2))) continue
      chosen[i] = o.label
      settle(depth + 1, cost + o.cost)
    }
  }
  settle(0, 0)
  return best
}

/** The top left corner of a ring's label: just inside the ring, and clear of the axis line. */
function ringSpot(cx: number, cy: number, r: number, bearing: number): [number, number] {
  const { width: w, height: h } = RING_LABEL
  if (bearing === 0) return [cx + 5, cy - r + 3]
  if (bearing === 180) return [cx + 5, cy + r - h - 3]
  if (bearing === 90) return [cx + r - w - 3, cy - h - 3]
  if (bearing === 270) return [cx - r + 5, cy - h - 3]
  const [s, c] = [Math.sin(rad(bearing)), Math.cos(rad(bearing))]
  // The box's own half extent along the bearing keeps it inside the ring.
  const d = r - 4 - (Math.abs(s) * w + Math.abs(c) * h) / 2
  return [cx + d * s - w / 2, cy - d * c - h / 2]
}

const round = (n: number) => Math.round(n * 10) / 10

/**
 * The whole map at one width, or null when it cannot be drawn legibly: too few places,
 * or no scale at which every name is clear of everything else. The card then shows the
 * list alone, and check:transportation fails, because that school is a design change.
 */
export function mapLayout(places: TransportPlaces, width: number): ServiceMap | null {
  const rows = placedRows(places)
  if (rows.length < MIN_PLACES) return null
  const points = rows.map((row) => {
    const { miles, bearing } = distanceAndBearing(places.campus.at, row.at)
    const kind = kindOf(row)
    return { row, kind, miles, east: miles * Math.sin(rad(bearing)), south: -miles * Math.cos(rad(bearing)) }
  })
  const farthest = Math.max(...points.map((p) => p.miles))
  if (farthest === 0) return null
  const step = ringStep(farthest)
  const ringMiles = Array.from({ length: Math.floor(farthest / step) }, (_, i) => (i + 1) * step)
  const west = Math.min(0, ...points.map((p) => p.east))
  const top = Math.min(0, ...points.map((p) => p.south))
  const across = Math.max(0, ...points.map((p) => p.east)) - west
  const down = Math.max(0, ...points.map((p) => p.south)) - top

  let scale = Math.min(
    (width - 2 * SIDE_PAD) / Math.max(across, farthest / 2),
    (width * MAX_ASPECT - 2 * END_PAD) / Math.max(down, farthest / 2),
  )
  for (let tries = 0; tries < 30; tries++, scale *= 0.98) {
    const height = Math.round(down * scale + 2 * END_PAD)
    const spare = width - 2 * SIDE_PAD - across * scale
    for (const share of [0.5, 0.35, 0.65, 0.2, 0.8]) {
      const cx = round(SIDE_PAD + spare * share - west * scale)
      const cy = round(END_PAD - top * scale)
      const found = arrange(cx, cy, height)
      if (found) return found
    }
  }
  return null

  function arrange(cx: number, cy: number, height: number): ServiceMap | null {
    const marks = points.map((p) => ({ ...p, x: round(cx + p.east * scale), y: round(cy + p.south * scale) }))
    const boxes = [around(cx, cy, CAMPUS_HALF), ...marks.map((m) => around(m.x, m.y, REACH[m.kind]))]
    if (boxes.some((b, i) => boxes.slice(0, i).some((o) => overlap(b, o, 0)))) return null
    const items: Item[] = [
      { x: cx, y: cy, reach: CAMPUS_HALF, width: textWidth(places.campus.name, CAMPUS_NAME_SIZE), size: CAMPUS_NAME_SIZE, sides: CAMPUS_SIDES },
      ...marks.map((m) => ({
        x: m.x,
        y: m.y,
        reach: REACH[m.kind],
        width: textWidth(m.row.name, NAME_SIZE),
        size: NAME_SIZE,
        sides: sidesFor(m.x >= cx),
      })),
    ]
    const frame: Box = { x0: 4, y0: 2, x1: width - 4, y1: height - 2 }
    const right = width - NORTH.width - 10
    const low = height - NORTH.height - 8
    for (const [x, y] of [[right, 8], [10, 8], [right, low], [10, low]]) {
      const north: Box = { x0: x, y0: y, x1: x + NORTH.width, y1: y + NORTH.height }
      if (boxes.some((b) => overlap(b, north, 4))) continue
      const labels = placeNames(items, frame, [...boxes, north])
      if (!labels) continue
      const busy = [...boxes, north, ...labels.map((l) => l.box)]
      const rings = ringMiles.map((miles): MapRing => {
        const r = round(miles * scale)
        for (const bearing of RING_BEARINGS) {
          const [x0, y0] = ringSpot(cx, cy, r, bearing)
          const b: Box = { x0, y0, x1: x0 + RING_LABEL.width, y1: y0 + RING_LABEL.height }
          const inside = b.x0 >= frame.x0 && b.x1 <= frame.x1 && b.y0 >= frame.y0 && b.y1 <= frame.y1
          if (!inside || busy.some((o) => overlap(b, o, 1))) continue
          busy.push(b)
          return { miles, r, label: { x: round(x0), y: round(y0 + 11) } }
        }
        return { miles, r, label: null }
      })
      if (rings.filter((r) => r.label).length < Math.min(2, rings.length)) continue
      return {
        width,
        height,
        scale,
        campus: { x: cx, y: cy, label: labels[0] },
        rings,
        marks: marks.map((m, i) => ({ name: m.row.name, kind: m.kind, x: m.x, y: m.y, label: labels[i + 1] })),
        north: { x, y },
      }
    }
    return null
  }
}
