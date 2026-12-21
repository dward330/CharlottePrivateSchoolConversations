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
//
// Three things that differ by school are data, not code (plan buildershape):
// how campers are matched to camps (`basis`: rising grade or age), how lunch is
// sold (`lunch.included` and its `options`), and whether registration is per
// family or per camper (the card's wording only; one camper is planned either
// way). Providence Day's rules are one setting of each. A school that differs in
// some other way still needs an engine change, never bent data.
//
// Four more are data since plan charlottechristianschedulebuilder: what grade -1
// is called (`preKLabel`, the card's wording only), whether the school publishes
// a combined care rate (`rates.completeCare`; absent = Before + After are added),
// the 'bridgeCare' lunch rule (no lunch sold; a morning + an afternoon camp gets
// the lunch hour free, lunch packed, noted as `bridgeCare`), and a registration
// fee that rises after a date (`registrationRise`, the card's wording only: the
// totals count the base fee).
//
// Four more since plan charlottelatinschedulebuilder: After Care sold in tiers
// that end at different hours (`rates.afterTiers`; `WeekCare.after` then holds
// the tier id), with the combined rate applying to Before + one named tier
// (`rates.completeCareWith`); half-year ages (an `ageMin` of 3.5, and the chips
// that offer it); the 'onCampus' lunch rule (sold, never included, and offered
// only in a week whose camps cover lunch: `Week.lunchEligible`); and a camp
// priced by its vendor (`Camp.priceAtVendor`), listed but never added.

import type {
  BuilderCareTier,
  BuilderHours,
  BuilderLunch,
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
  /** Present on every camp of a grade school. */
  gradeMin?: number
  gradeMax?: number
  /** An age school's age-listed camp. A grade-listed camp there has neither. */
  ageMin?: number
  ageMax?: number
  offerings: CampOffering[]
  run?: number[]
  girlsOnly?: boolean
  boysOnly?: boolean
  audition?: boolean
  /** The camp's own price includes lunch. */
  lunchIncluded?: boolean
  /** Priced by an outside vendor: listed in the picker, never added (amount 0). */
  vendorPriced?: boolean
}

/** A picked camp, stored under its home session (`run[0]` for a multi-week run). */
export type Pick = { id: number; start: number }

export type Basis = 'grade' | 'age'

/** The care toggles. Lunch is not one: it is a choice of option (`WeekCare.lunch`). */
export type CareKey = 'before' | 'after'
export type WeekCare = {
  before?: boolean
  /** On/off; with `rates.afterTiers`, the chosen tier's id (absent = none). */
  after?: boolean | string
  /** The chosen lunch option's id; absent = no lunch bought. */
  lunch?: string
}

export type Plan = {
  /** Rising grade; TK = -1, K = 0; null = any. Read in a grade school. */
  grade: number | null
  /** Age in years; null or absent = any. Read in an age school. */
  age?: number | null
  picks: Record<number, Pick[]>
  care: Record<number, WeekCare>
}

/** Everything the rules need besides the plan. */
export type BuilderContext = {
  camps: BuilderCamp[]
  season: ScheduleBuilder['season']
  rates: BuilderRates
  lunch: BuilderLunch
  hours: BuilderHours
  /** Absent = 'grade'. */
  basis?: Basis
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
  | { kind: 'age'; id: number; min: number; max: number; age: number }
  | { kind: 'beforeGap'; first: number; hours: number }
  | { kind: 'afterGap'; last: number; hours: number }
  // notes — worth knowing, nothing to fix
  | { kind: 'beforeOverlap'; first: number }
  /** `tier`: the chosen After Care tier's id, under `rates.afterTiers`. */
  | { kind: 'afterOverlap'; last: number; tier?: string }
  | { kind: 'completeCare'; saving: number }
  | { kind: 'lunchAlreadyIncluded'; price: number }
  | { kind: 'twoHalfDays' }
  | { kind: 'bridgeCare' }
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
  /**
   * `lunch` is the chosen option's id, or null. `after` is true/false, or with
   * `rates.afterTiers` the chosen tier's id (false = none).
   */
  care: { before: boolean; after: boolean | string; lunch: string | null }
  lunchIncluded: boolean
  /**
   * A lunch option may be bought this week: any booked week, except under
   * 'onCampus', where the camps must cover lunch (a full day, or a morning + an
   * afternoon).
   */
  lunchEligible: boolean
  /** Under the 'bridgeCare' rule: a morning and an afternoon camp, so the lunch hour is free supervision. */
  bridgeCare: boolean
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
 * this never drops a camp on a shipped page. A grade school needs grade fields
 * on every row; an age school needs none (a row without age fields is one the
 * school lists by grade, shown to every camper). A `priceAtVendor` row has no
 * amount and is kept as `vendorPriced`, amount 0, which `addPick` refuses.
 */
export function builderCamps(catalog: CampCatalog, basis: Basis = 'grade'): BuilderCamp[] {
  const out: BuilderCamp[] = []
  catalog.camps.forEach((c, id) => {
    if ((c.amount == null && !c.priceAtVendor) || !c.offerings?.length) return
    if (basis === 'grade' && (c.gradeMin == null || c.gradeMax == null)) return
    out.push({
      id,
      name: c.name,
      desc: c.desc,
      category: c.category,
      categoryLabel: c.categoryLabel,
      gradeLabel: c.gradeLabel,
      amount: c.priceAtVendor ? 0 : (c.amount as number),
      ...(c.gradeMin != null && c.gradeMax != null ? { gradeMin: c.gradeMin, gradeMax: c.gradeMax } : {}),
      ...(c.ageMin != null && c.ageMax != null ? { ageMin: c.ageMin, ageMax: c.ageMax } : {}),
      offerings: c.offerings,
      ...(c.run ? { run: c.run } : {}),
      ...(c.girlsOnly ? { girlsOnly: true } : {}),
      ...(c.boysOnly ? { boysOnly: true } : {}),
      ...(c.audition ? { audition: true } : {}),
      ...(c.lunchIncluded ? { lunchIncluded: true } : {}),
      ...(c.priceAtVendor ? { vendorPriced: true } : {}),
    })
  })
  return out
}

/**
 * Why a camp does not fit the camper, or null. Grade school: the rising grade
 * against the camp's grades. Age school: the age against an age-listed camp; a
 * grade-listed camp there never mismatches (user, 2026-12-20).
 */
export function camperMismatch(plan: Plan, ctx: BuilderContext, camp: BuilderCamp): Issue | null {
  if ((ctx.basis ?? 'grade') === 'age') {
    const age = plan.age ?? null
    if (age === null || camp.ageMin == null || camp.ageMax == null) return null
    if (age >= camp.ageMin && age <= camp.ageMax) return null
    return { kind: 'age', id: camp.id, min: camp.ageMin, max: camp.ageMax, age }
  }
  if (plan.grade === null || camp.gradeMin == null || camp.gradeMax == null) return null
  if (plan.grade >= camp.gradeMin && plan.grade <= camp.gradeMax) return null
  return { kind: 'grade', id: camp.id, min: camp.gradeMin, max: camp.gradeMax, grade: plan.grade }
}

/**
 * The ages an age school's chips offer: every whole age across its age-listed
 * camps, plus every half-year bound a camp uses (3.5, 4.5), sorted. The whole
 * ages run from the youngest bound rounded up to the oldest rounded down, so no
 * chip offers an age no camp takes (plan charlottelatinschedulebuilder).
 */
export function ageRange(camps: BuilderCamp[]): number[] {
  let lo = Infinity
  let hi = -Infinity
  const halves = new Set<number>()
  for (const c of camps) {
    if (c.ageMin == null || c.ageMax == null) continue
    lo = Math.min(lo, c.ageMin)
    hi = Math.max(hi, c.ageMax)
    for (const b of [c.ageMin, c.ageMax]) if (!Number.isInteger(b)) halves.add(b)
  }
  if (lo > hi) return []
  const out = new Set<number>(halves)
  for (let a = Math.ceil(lo); a <= Math.floor(hi); a++) out.add(a)
  return [...out].sort((a, b) => a - b)
}

/** The tier a week's After Care choice names, under `rates.afterTiers`. */
export function afterTierOf(rates: BuilderRates, after: WeekCare['after']): BuilderCareTier | undefined {
  if (!rates.afterTiers || typeof after !== 'string') return undefined
  return rates.afterTiers.find((t) => t.id === after)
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
  for (const e of es) {
    const miss = camperMismatch(plan, ctx, e.camp)
    if (miss) {
      badIds.add(e.id)
      conflicts.push(miss)
    }
  }

  const has = es.length > 0
  const first = has ? Math.min(...es.map((e) => e.start)) : 0
  const last = has ? Math.max(...es.map((e) => e.end)) : 0
  const coversLunch = es.some((e) => e.start <= hours.lunchStart && e.end >= hours.lunchEnd)
  const am = es.some((e) => e.end <= hours.lunchStart)
  const pm = es.some((e) => e.start >= hours.lunchEnd)
  const halves = ctx.lunch.included === 'fullDayOrHalves'
  const bridgeCare = has && ctx.lunch.included === 'bridgeCare' && am && pm
  const lunchIncluded = has && (es.some((e) => e.camp.lunchIncluded) || (halves && (coversLunch || (am && pm))))
  const lunchEligible = has && (ctx.lunch.included !== 'onCampus' || coversLunch || (am && pm))
  const before = has && !!wc.before
  // With tiers, After Care is on only when its stored id names a tier.
  const tier = rates.afterTiers ? afterTierOf(rates, wc.after) : undefined
  const after = has && (rates.afterTiers ? !!tier : !!wc.after)
  const afterPrice = tier ? tier.price : rates.afterCare
  const option =
    lunchEligible && wc.lunch != null ? ctx.lunch.options.find((o) => o.id === wc.lunch) : undefined

  if (before && first > hours.campStart) conflicts.push({ kind: 'beforeGap', first, hours: first - hours.campStart })
  if (after && last < hours.campEnd) conflicts.push({ kind: 'afterGap', last, hours: hours.campEnd - last })
  if (before && first < hours.campStart) notes.push({ kind: 'beforeOverlap', first })
  if (after && last > hours.campEnd) notes.push(tier ? { kind: 'afterOverlap', last, tier: tier.id } : { kind: 'afterOverlap', last })

  // The combined rate applies to Before + After, or with tiers to Before + the named tier only.
  const bundle =
    before && after && typeof rates.completeCare === 'number' && (!rates.afterTiers || tier?.id === rates.completeCareWith)
  let careCost = 0
  if (bundle) {
    careCost = rates.completeCare as number
    notes.push({ kind: 'completeCare', saving: rates.beforeCare + afterPrice - careCost })
  } else if (before && after) careCost = rates.beforeCare + afterPrice
  else if (before) careCost = rates.beforeCare
  else if (after) careCost = afterPrice

  let lunchCost = 0
  if (option && lunchIncluded) notes.push({ kind: 'lunchAlreadyIncluded', price: option.price })
  else if (option) lunchCost = option.price
  if (halves && !option && am && pm && !coversLunch) notes.push({ kind: 'twoHalfDays' })
  if (bridgeCare) notes.push({ kind: 'bridgeCare' })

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
    care: { before, after: after && tier ? tier.id : after, lunch: option ? option.id : null },
    lunchIncluded,
    lunchEligible,
    bridgeCare,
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
 * picked stays listed even outside the camper's grade or age, so it can be
 * removed. `hiddenByCamper` counts the camps hidden for grade or age.
 */
export function campsIn(
  plan: Plan,
  ctx: BuilderContext,
  session: number,
  opts: { category?: string; query?: string; norm?: (s: string) => string } = {},
): { rows: BuilderCamp[]; hiddenByCamper: number } {
  const norm = opts.norm ?? ((s: string) => s.toLowerCase())
  const q = norm((opts.query ?? '').trim())
  const picked = new Set(entries(plan, ctx, session).map((e) => e.id))
  let hiddenByCamper = 0
  const rows = ctx.camps.filter((c) => {
    if (!c.offerings.some((o) => o.session === session)) return false
    if (opts.category && opts.category !== 'All' && c.category !== opts.category) return false
    if (q && !norm(`${c.name} ${c.desc}`).includes(q)) return false
    if (!picked.has(c.id) && camperMismatch(plan, ctx, c)) {
      hiddenByCamper++
      return false
    }
    return true
  })
  return { rows, hiddenByCamper }
}

/** Two ranges overlap; a range with a missing end overlaps everything. */
function overlaps(aMin?: number, aMax?: number, bMin?: number, bMax?: number): boolean {
  if (aMin == null || aMax == null || bMin == null || bMax == null) return true
  return aMin <= bMax && bMin <= aMax
}

/**
 * The other sessions that offer this same camp to this camper (plan
 * `othersessions`): the count badge on a picker row and its tip.
 *
 * Candidates are every row with exactly the same `name`, the row itself
 * included, so a `(G)` variant is a different camp. A run candidate counts only
 * by its first week, where a parent picks it, and the row's own run never
 * counts: its later weeks are the same booking. `session` itself never counts,
 * since a same-session row at another time is already in that list. With a
 * camper chosen a candidate must fit them (`camperMismatch`); with none its
 * grades or ages must overlap this row's, and a row without an age range (an
 * age school's grade-listed camp) overlaps every age.
 *
 * The three data cases this was measured on (2026-12-20): Providence Day's
 * Junior Masters Chess runs at two times in most sessions; Camp Spirit lists
 * one row per age band; CK's Madagascar is a two-week run.
 */
export function otherSessions(plan: Plan, ctx: BuilderContext, camp: BuilderCamp, session: number): number[] {
  const age = (ctx.basis ?? 'grade') === 'age'
  const chosen = age ? plan.age != null : plan.grade !== null
  const own = new Set(camp.run ?? [])
  const out = new Set<number>()
  for (const c of ctx.camps) {
    if (c.name !== camp.name) continue
    if (chosen) {
      if (camperMismatch(plan, ctx, c)) continue
    } else if (
      age
        ? !overlaps(c.ageMin, c.ageMax, camp.ageMin, camp.ageMax)
        : !overlaps(c.gradeMin, c.gradeMax, camp.gradeMin, camp.gradeMax)
    ) {
      continue
    }
    const sessions = c.run ? [c.run[0]] : c.offerings.map((o) => o.session)
    for (const s of sessions) if (s !== session && !own.has(s)) out.add(s)
  }
  return [...out].sort((a, b) => a - b)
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
  if (!camp || camp.vendorPriced) return plan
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

/** Choose an After Care tier for one week, or none (null). Tiers are alternatives. */
export function setAfterTier(plan: Plan, session: number, id: string | null): Plan {
  const { after: _drop, ...rest } = plan.care[session] ?? {}
  const wc: WeekCare = id === null ? rest : { ...rest, after: id }
  return { ...plan, care: { ...plan.care, [session]: wc } }
}

/** Set one After Care tier on every week with a camp, or clear it when all already have it. */
export function setAfterTierAll(plan: Plan, ctx: BuilderContext, id: string): Plan {
  const booked = ctx.season.sessions.map((s) => s.n).filter((n) => entries(plan, ctx, n).length > 0)
  if (!booked.length) return plan
  const allOn = booked.every((n) => plan.care[n]?.after === id)
  let next = plan
  for (const n of booked) next = setAfterTier(next, n, allOn ? null : id)
  return next
}

/** Choose a lunch option for one week, or none (null). Options are alternatives. */
export function setLunch(plan: Plan, session: number, id: string | null): Plan {
  const { lunch: _drop, ...rest } = plan.care[session] ?? {}
  const wc: WeekCare = id === null ? rest : { ...rest, lunch: id }
  return { ...plan, care: { ...plan.care, [session]: wc } }
}

/**
 * Set one lunch option on every week where lunch can be bought, or clear it when
 * all already have it. Under 'onCampus' that skips a week whose camps do not
 * cover lunch; elsewhere it is every week with a camp.
 */
export function setLunchAll(plan: Plan, ctx: BuilderContext, id: string): Plan {
  const booked = ctx.season.sessions.map((s) => s.n).filter((n) => week(plan, ctx, n).lunchEligible)
  if (!booked.length) return plan
  const allOn = booked.every((n) => plan.care[n]?.lunch === id)
  let next = plan
  for (const n of booked) next = setLunch(next, n, allOn ? null : id)
  return next
}

/**
 * Under 'onCampus', drop the lunch choice of every week whose camps no longer
 * cover lunch (a camp was removed), so it does not come back when another camp
 * is added later. Any other rule: the plan unchanged.
 */
export function dropIneligibleLunch(plan: Plan, ctx: BuilderContext): Plan {
  if (ctx.lunch.included !== 'onCampus') return plan
  let next = plan
  for (const key of Object.keys(plan.care)) {
    const n = Number(key)
    if (plan.care[n]?.lunch != null && !week(plan, ctx, n).lunchEligible) next = setLunch(next, n, null)
  }
  return next
}

export function clearPlan(plan: Plan): Plan {
  return { ...plan, picks: {}, care: {} }
}

/** A plan with no picks and no care: how the card opens. */
export function emptyPlan(grade: number | null = null, age: number | null = null): Plan {
  return { grade, age, picks: {}, care: {} }
}
