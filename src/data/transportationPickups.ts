// The time scale of the Day chart, for a school that publishes when a bus stops in
// each pickup area but not which stops share a bus or in what order (plan `daychart`,
// Option B of the design project page "Pickup Areas Visual Options").
//
// The chart has up to three parts side by side: a morning zone, a band for the time
// at school, and an afternoon zone. Everything here is DERIVED from the school's own
// times, never typed. The band is not to scale, because no school with this layout
// says when a bus reaches school or leaves it. The two zones share one scale, so a
// minute is as wide in the morning as in the afternoon.
//
// Its own file for the reason transportationAsk.ts is: check:transportation runs
// these same rules under plain Node. Never add a glob or a value import of
// ./transportation.ts here.

import type { TransportPickupRow } from './transportation.ts'

export type HalfDay = 'am' | 'pm'

export type DayZone = {
  half: HalfDay
  /** Minutes after midnight at the zone's two ends. */
  from: number
  to: number
  /** Where the zone starts and how wide it is, in percent of the track. */
  start: number
  width: number
}

export type DayTick = {
  half: HalfDay
  minute: number
  /** Percent of the track from its start. */
  at: number
  /** `7:10`, or null for a line with no time over it. */
  label: string | null
}

export type DayScale = {
  zones: DayZone[]
  band: { start: number; width: number }
  ticks: DayTick[]
  /** Percent of the track per minute, the same in every zone. */
  perMinute: number
  /** Where a minute sits on the track, in percent. */
  at: (half: HalfDay, minute: number) => number
}

/** The band's width, in percent of the track. */
const BAND = 16
/** The least space between two times, in percent: 10 minutes at Providence Day. Closer
 *  than this, two times touch on a 320px phone. */
export const MIN_LABEL_GAP = 12
/** The least space between a time and the end of its zone, in percent. */
const MIN_EDGE = 5
/** Room for rounding, so 10 minutes at exactly 12% still counts as 12%. */
const EPSILON = 1e-6

/** The clock digits of a time in any language: '7:20 am' → '7:20'. */
export const clock = (text: string): string => /\d{1,2}:\d{2}/.exec(text)?.[0] ?? text

/** A time as minutes after midnight, or null when it holds no clock time. The half of
 *  the day comes from the field, because a translated time has no `am` to read. */
export function minutesOf(text: string, half: HalfDay): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(clock(text))
  if (!m) return null
  const [h, min] = [Number(m[1]), Number(m[2])]
  if (h < 1 || h > 12 || min > 59) return null
  return ((h % 12) + (half === 'pm' ? 12 : 0)) * 60 + min
}

const isMinute = (n: number | null): n is number => n !== null

/** Minutes after midnight as clock digits: 440 → '7:20'. */
export const clockOf = (minute: number) =>
  `${Math.floor(minute / 60) % 12 || 12}:${String(minute % 60).padStart(2, '0')}`

/** The scale for these rows. A half of the day with no published time has no zone. */
export function dayScale(rows: TransportPickupRow[]): DayScale {
  const minutes = {
    am: rows.map((r) => (r.pickup ? minutesOf(r.pickup, 'am') : null)).filter(isMinute),
    pm: rows.flatMap((r) => (r.dropoffs ?? []).map((d) => minutesOf(d, 'pm'))).filter(isMinute),
  }
  const halves = (['am', 'pm'] as const).filter((h) => minutes[h].length)
  // Each zone runs a little past its first and last time, out to a 5-minute mark. Five
  // minutes is enough until a long window makes five minutes too narrow for a label.
  const spans = (pad: number) =>
    halves.map((half) => ({
      half,
      from: Math.floor((Math.min(...minutes[half]) - pad) / 5) * 5,
      to: Math.ceil((Math.max(...minutes[half]) + pad) / 5) * 5,
    }))
  const perMinuteOf = (s: { from: number; to: number }[]) =>
    (100 - BAND) / s.reduce((n, z) => n + z.to - z.from, 0)
  let pad = 5
  while (pad < 60 && pad * perMinuteOf(spans(pad)) < MIN_EDGE - EPSILON) pad += 5
  const ends = spans(pad)
  const perMinute = halves.length ? perMinuteOf(ends) : 0

  const zones: DayZone[] = []
  const band = { start: 0, width: BAND }
  let x = 0
  const addBand = () => {
    band.start = x
    x += BAND
  }
  if (halves[0] === 'pm') addBand()
  for (const z of ends) {
    const width = (z.to - z.from) * perMinute
    zones.push({ ...z, start: x, width })
    x += width
    if (z.half === 'am') addBand()
  }

  const at = (half: HalfDay, minute: number) => {
    const z = zones.find((k) => k.half === half)
    return z ? z.start + (minute - z.from) * perMinute : 0
  }
  // A line every 10 minutes, and a time over each one that has room for it: far enough
  // from the next time, and from the end of its zone.
  const step = [10, 20, 30].find((s) => s * perMinute >= MIN_LABEL_GAP - EPSILON) ?? 60
  const ticks: DayTick[] = []
  for (const z of zones)
    for (let m = Math.floor(z.from / 10) * 10 + 10; m < z.to; m += 10) {
      const edge = Math.min(m - z.from, z.to - m) * perMinute
      const fits = m % step === 0 && edge >= MIN_EDGE - EPSILON
      ticks.push({ half: z.half, minute: m, at: at(z.half, m), label: fits ? clockOf(m) : null })
    }
  return { zones, band, ticks, perMinute, at }
}

/** How many areas the rows cover: an area with two stops has two rows. */
export const areaCount = (rows: TransportPickupRow[]): number => new Set(rows.map((r) => r.area)).size
