// The Summer Schedule Builder's rules (plan schedulebuilder).
//
// A pure module: it imports types only, so `node --test` can load it under plain
// Node (scripts/summer_schedule.test.mjs). It returns CODES AND NUMBERS, never
// sentences. The card (components/SummerScheduleBuilder.tsx) turns each Issue
// into a `t()` call, which is what makes every conflict and note translatable.
//
// The rules are the approved design's (`Summer Schedule Builder Card.dc.html`,
// its entries(), week(), summary() and the clash check in listHtml()), with two
// changes the data required: a session's camp days are explicit dates (2027's
// short weeks are missing a Monday, not always the Friday), and one catalog row
// is one published price, so there is no per-session price override.

import type {
  BuilderHours,
  BuilderRates,
  CampCatalog,
  CampOffering,
  ScheduleBuilder,
} from '../data/summerPrograms.ts'

/* ----------------------------------------------------------------- types -- */

/** One catalog row as the builder sees it. `id` is its index in `catalog.camps`. */
export type BuilderCamp = {
  id: number
  name: string
  desc: string
  category: string
  categoryLabel: string
  gradeLabel: string
  amount: number
  gradeMin: number
  gradeMax: number
  offerings: CampOffering[]
  run?: number[]
  girlsOnly?: boolean
  boysOnly?: boolean
  audition?: boolean
}

/** A picked camp, stored under its home session (`run[0]` for a multi-week run). */
export type Pick = { id: number; start: number }

export type CareKey = 'before' | 'after' | 'lunch'
export type WeekCare = Partial<Record<CareKey, boolean>>

export type Plan = {
  /** Rising grade; TK = -1, K = 0; null = any. */
  grade: number | null
  picks: Record<number, Pick[]>
  care: Record<number, WeekCare>
}

/** Everything the rules need besides the plan. */
export type BuilderContext = {
  camps: BuilderCamp[]
  season: ScheduleBuilder['season']
  rates: BuilderRates
  hours: BuilderHours
}

/** One camp the camper is in during one session. */
export type Entry = {
  camp: BuilderCamp
  id: number
  start: number
  end: number
  /** The session the pick is stored under. */
  home: number
  /** A run's later week: billed in `home`, not here. */
  cont: boolean
}

export type Issue =
  // conflicts — the plan does not work until these are fixed
  | { kind: 'overlap'; a: number; b: number; from: number; to: number }
  | { kind: 'grade'; id: number; min: number; max: number; grade: number }
  | { kind: 'beforeGap'; first: number; hours: number }
  | { kind: 'afterGap'; last: number; hours: number }
  // notes — worth knowing, nothing to fix
  | { kind: 'beforeOverlap'; first: number }
  | { kind: 'afterOverlap'; last: number }
  | { kind: 'completeCare'; saving: number }
  | { kind: 'lunchAlreadyIncluded' }
  | { kind: 'twoHalfDays' }
  | { kind: 'shortWeek'; offDates: string[]; days: number }
  | { kind: 'audition'; id: number }
  | { kind: 'girlsOnly'; id: number }
  | { kind: 'boysOnly'; id: number }
  | { kind: 'continues'; id: number; from: number }

export type Week = {
  session: number
  /** Camp days this week: the session's dates when the week has a camp, else 0. */
  days: number
  offDates: string[]
  entries: Entry[]
  has: boolean
  care: Record<CareKey, boolean>
  lunchIncluded: boolean
  tuition: number
  careCost: number
  lunchCost: number
  total: number
  conflicts: Issue[]
  notes: Issue[]
  /** Camp ids drawn as conflicting this week. */
  badIds: Set<number>
}

export type Summary = {
  weeks: Week[]
  tuition: number
  care: number
  lunch: number
  registration: number
  total: number
  days: number
  nWeeks: number
  nCamps: number
  conflicts: number
  notes: number
  /** total / days, unrounded (0 with no camp days); the card rounds. */
  perDay: number
}

/* ------------------------------------------------------------- the camps -- */

/**
 * The catalog's rows with their builder fields. A row missing one is left out
 * rather than guessed at; check:summerbuilder fails the build on such a row, so
 * this never drops a camp on a shipped page.
 */
export function builderCamps(catalog: CampCatalog): BuilderCamp[] {
  const out: BuilderCamp[] = []
  catalog.camps.forEach((c, id) => {
    if (c.amount == null || c.gradeMin == null || c.gradeMax == null || !c.offerings?.length) return
    out.push({
      id,
      name: c.name,
      desc: c.desc,
      category: c.category,
      categoryLabel: c.categoryLabel,
      gradeLabel: c.gradeLabel,
      amount: c.amount,
      gradeMin: c.gradeMin,
      gradeMax: c.gradeMax,
      offerings: c.offerings,
      ...(c.run ? { run: c.run } : {}),
      ...(c.girlsOnly ? { girlsOnly: true } : {}),
      ...(c.boysOnly ? { boysOnly: true } : {}),
      ...(c.audition ? { audition: true } : {}),
    })
  })
  return out
}

function campById(ctx: BuilderContext, id: number): BuilderCamp | undefined {
  return ctx.camps.find((c) => c.id === id)
}

/** The sessions a camp occupies once picked from `session`: its run, or that session. */
export function campSessions(camp: BuilderCamp, session: number): number[] {
  return camp.run ?? [session]
}

/** The session a pick is stored under. */
export function homeSession(camp: BuilderCamp, session: number): number {
  return camp.run ? camp.run[0] : session
}

/** The camp's block in `session` that starts at `start` (a run keeps one block). */
function offeringAt(camp: BuilderCamp, session: number, start: number): CampOffering | undefined {
  return (
    camp.offerings.find((o) => o.session === session && o.start === start) ??
    camp.offerings.find((o) => o.start === start)
  )
}

/* ------------------------------------------------------------- the dates -- */

const DAY = 86_400_000

/** ISO date → UTC-noon timestamp, so no visitor's timezone shifts a day. */
export function isoNoon(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number)
  return Date.UTC(y, m - 1, d, 12)
}

function toIso(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10)
}

/** The Monday–Friday dates of a session's week that have no camp. */
export function offDates(session: { dates: string[] }): string[] {
  if (session.dates.length === 0) return []
  const first = isoNoon(session.dates[0])
  const dow = new Date(first).getUTCDay() // 0 = Sunday
  const monday = first - ((dow + 6) % 7) * DAY
  const week = Array.from({ length: 5 }, (_, i) => toIso(monday + i * DAY))
  return week.filter((d) => !session.dates.includes(d))
}

/** The Monday of a session's week, ISO. */
export function weekMonday(session: { dates: string[] }): string {
  const first = isoNoon(session.dates[0])
  const dow = new Date(first).getUTCDay()
  return toIso(first - ((dow + 6) % 7) * DAY)
}

/* -------------------------------------------------------------- the plan -- */

/** Every camp the camper is in during `session`, a run's later weeks included. */
export function entries(plan: Plan, ctx: BuilderContext, session: number): Entry[] {
  const out: Entry[] = []
  for (const key of Object.keys(plan.picks)) {
    const home = Number(key)
    for (const p of plan.picks[home]) {
      const camp = campById(ctx, p.id)
      if (!camp) continue
      if (!campSessions(camp, home).includes(session)) continue
      const off = offeringAt(camp, session, p.start)
      if (!off) continue
      out.push({ camp, id: p.id, start: off.start, end: off.end, home, cont: home !== session })
    }
  }
  return out.sort((a, b) => a.start - b.start || a.id - b.id)
}

/** The schedule, the bill and every issue for one session. */
export function week(plan: Plan, ctx: BuilderContext, session: number): Week {
  const { rates, hours } = ctx
  const ses = ctx.season.sessions.find((s) => s.n === session) ?? { n: session, dates: [] }
  const es = entries(plan, ctx, session)
  const wc = plan.care[session] ?? {}
  const conflicts: Issue[] = []
  const notes: Issue[] = []
  const badIds = new Set<number>()

  let tuition = 0
  for (const e of es) if (!e.cont) tuition += e.camp.amount

  for (let i = 0; i < es.length; i++) {
    for (let j = i + 1; j < es.length; j++) {
      const a = es[i]
      const b = es[j]
      if (a.start < b.end && b.start < a.end) {
        badIds.add(a.id)
        badIds.add(b.id)
        conflicts.push({ kind: 'overlap', a: a.id, b: b.id, from: Math.max(a.start, b.start), to: Math.min(a.end, b.end) })
      }
    }
  }
  if (plan.grade !== null) {
    for (const e of es) {
      if (plan.grade < e.camp.gradeMin || plan.grade > e.camp.gradeMax) {
        badIds.add(e.id)
        conflicts.push({ kind: 'grade', id: e.id, min: e.camp.gradeMin, max: e.camp.gradeMax, grade: plan.grade })
      }
    }
  }

  const has = es.length > 0
  const first = has ? Math.min(...es.map((e) => e.start)) : 0
  const last = has ? Math.max(...es.map((e) => e.end)) : 0
  const coversLunch = es.some((e) => e.start <= hours.lunchStart && e.end >= hours.lunchEnd)
  const am = es.some((e) => e.end <= hours.lunchStart)
  const pm = es.some((e) => e.start >= hours.lunchEnd)
  const lunchIncluded = has && (coversLunch || (am && pm))
  const before = has && !!wc.before
  const after = has && !!wc.after
  const lunch = has && !!wc.lunch

  if (before && first > hours.campStart) conflicts.push({ kind: 'beforeGap', first, hours: first - hours.campStart })
  if (after && last < hours.campEnd) conflicts.push({ kind: 'afterGap', last, hours: hours.campEnd - last })
  if (before && first < hours.campStart) notes.push({ kind: 'beforeOverlap', first })
  if (after && last > hours.campEnd) notes.push({ kind: 'afterOverlap', last })

  let careCost = 0
  if (before && after) {
    careCost = rates.completeCare
    notes.push({ kind: 'completeCare', saving: rates.beforeCare + rates.afterCare - rates.completeCare })
  } else if (before) careCost = rates.beforeCare
  else if (after) careCost = rates.afterCare

  let lunchCost = 0
  if (lunch && lunchIncluded) notes.push({ kind: 'lunchAlreadyIncluded' })
  else if (lunch) lunchCost = rates.lunch
  if (!lunch && am && pm && !coversLunch) notes.push({ kind: 'twoHalfDays' })

  const off = offDates(ses)
  if (has && off.length) notes.push({ kind: 'shortWeek', offDates: off, days: ses.dates.length })
  for (const e of es) {
    if (e.cont) {
      notes.push({ kind: 'continues', id: e.id, from: e.home })
      continue
    }
    if (e.camp.audition) notes.push({ kind: 'audition', id: e.id })
    if (e.camp.girlsOnly) notes.push({ kind: 'girlsOnly', id: e.id })
    if (e.camp.boysOnly) notes.push({ kind: 'boysOnly', id: e.id })
  }

  return {
    session,
    days: has ? ses.dates.length : 0,
    offDates: off,
    entries: es,
    has,
    care: { before, after, lunch },
    lunchIncluded,
    tuition,
    careCost,
    lunchCost,
    total: tuition + careCost + lunchCost,
    conflicts,
    notes,
    badIds,
  }
}

/** The whole summer. Registration is charged once, when there is any camp. */
export function summary(plan: Plan, ctx: BuilderContext): Summary {
  const weeks = ctx.season.sessions.map((s) => week(plan, ctx, s.n))
  let tuition = 0
  let care = 0
  let lunch = 0
  let days = 0
  let nWeeks = 0
  let nCamps = 0
  let conflicts = 0
  let notes = 0
  for (const k of weeks) {
    tuition += k.tuition
    care += k.careCost
    lunch += k.lunchCost
    days += k.days
    if (k.has) nWeeks++
    nCamps += k.entries.filter((e) => !e.cont).length
    conflicts += k.conflicts.length
    notes += k.notes.length
  }
  const registration = nCamps > 0 ? ctx.rates.registration : 0
  const total = tuition + care + lunch + registration
  return {
    weeks,
    tuition,
    care,
    lunch,
    registration,
    total,
    days,
    nWeeks,
    nCamps,
    conflicts,
    notes,
    perDay: days > 0 ? total / days : 0,
  }
}

/**
 * The first existing entry that a new pick would overlap, in any session the
 * camp would occupy (its whole run, or the one session). Drives "Overlaps …" and
 * "Add anyway" in the picker.
 */
export function clashFor(
  plan: Plan,
  ctx: BuilderContext,
  camp: BuilderCamp,
  offering: CampOffering,
): Entry | null {
  for (const s of campSessions(camp, offering.session)) {
    for (const e of entries(plan, ctx, s)) {
      if (e.id !== camp.id && e.start < offering.end && offering.start < e.end) return e
    }
  }
  return null
}

/**
 * The camps a session's picker lists. A camp is listed when it has an offering
 * in that session (a run lists an offering per week it covers). A camp already
 * picked stays listed even outside the camper's grade, so it can be removed.
 */
export function campsIn(
  plan: Plan,
  ctx: BuilderContext,
  session: number,
  opts: { category?: string; query?: string; norm?: (s: string) => string } = {},
): { rows: BuilderCamp[]; hiddenByGrade: number } {
  const norm = opts.norm ?? ((s: string) => s.toLowerCase())
  const q = norm((opts.query ?? '').trim())
  const picked = new Set(entries(plan, ctx, session).map((e) => e.id))
  let hiddenByGrade = 0
  const rows = ctx.camps.filter((c) => {
    if (!c.offerings.some((o) => o.session === session)) return false
    if (opts.category && opts.category !== 'All' && c.category !== opts.category) return false
    if (q && !norm(`${c.name} ${c.desc}`).includes(q)) return false
    if (plan.grade !== null && (plan.grade < c.gradeMin || plan.grade > c.gradeMax) && !picked.has(c.id)) {
      hiddenByGrade++
      return false
    }
    return true
  })
  return { rows, hiddenByGrade }
}

/** A camp name without the school's own prefixes or a trailing (G)/(B). */
export function compactName(name: string, prefixes: readonly string[] = []): string {
  let n = name
  for (const p of prefixes) if (p && n.startsWith(p)) n = n.slice(p.length)
  return n.replace(/\s*\((?:G|B)\)\s*$/, '').trim()
}

/* -------------------------------------------------------------- updates -- */
// Pure: each returns a new Plan and never mutates its input.

export function addPick(plan: Plan, ctx: BuilderContext, id: number, session: number, start: number): Plan {
  const camp = campById(ctx, id)
  if (!camp) return plan
  const home = homeSession(camp, session)
  const list = plan.picks[home] ?? []
  if (list.some((p) => p.id === id && p.start === start)) return plan
  return { ...plan, picks: { ...plan.picks, [home]: [...list, { id, start }] } }
}

export function removePick(plan: Plan, home: number, id: number): Plan {
  const left = (plan.picks[home] ?? []).filter((p) => p.id !== id)
  const picks = { ...plan.picks }
  if (left.length) picks[home] = left
  else delete picks[home]
  return { ...plan, picks }
}

export function toggleCare(plan: Plan, session: number, key: CareKey): Plan {
  const wc = plan.care[session] ?? {}
  return { ...plan, care: { ...plan.care, [session]: { ...wc, [key]: !wc[key] } } }
}

/** Turn a care option on for every week with a camp, or off when all are already on. */
export function toggleCareAll(plan: Plan, ctx: BuilderContext, key: CareKey): Plan {
  const booked = ctx.season.sessions.map((s) => s.n).filter((n) => entries(plan, ctx, n).length > 0)
  if (!booked.length) return plan
  const allOn = booked.every((n) => !!plan.care[n]?.[key])
  const care = { ...plan.care }
  for (const n of booked) care[n] = { ...(care[n] ?? {}), [key]: !allOn }
  return { ...plan, care }
}

export function clearPlan(plan: Plan): Plan {
  return { ...plan, picks: {}, care: {} }
}

/** A plan with no picks and no care: how the card opens. */
export function emptyPlan(grade: number | null = null): Plan {
  return { grade, picks: {}, care: {} }
}
