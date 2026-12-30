// The Start Here wizard's matching: answers plus facts in, ordered lists out (plan
// `startherewizard`; the approved rules are section 3 of the design page). A list holds
// every school it can place, and names the ones that fit but that it cannot; the page
// shows the first TOP_ROWS and opens the rest on request (plan `startshowmore`).
//
// PURE. No text: every reason, gap and note is a code with its values, which
// src/components/start/ turns into words, so the same result reads in any language.
//
// THE RULES
//   Must-haves (grade, faith, tuition limit) leave a school out. Nothing else does.
//   A rated topic scores 0 to 1 against the roster's own smallest and largest values.
//   A school we hold no figure for scores nothing on that topic and shows a gap chip.
//   Weight = the answer (3 or 1) times a boost from the parent's order (1.5 down to 0.75).
//   Area adds weight 2 and size 1.5. They move schools up and never leave one out.

import {
  MAX_LISTS, MAX_TOPIC_LISTS, RANK_DONE, SCALES, SIZE_LIMITS, questionsFor,
  type CategoryId, type Mode, type QuestionId, type TopicId,
} from '../data/startWizard.ts'
import type { CourseCount, Quantity, Range, SchoolFacts, WizardFacts } from './startFacts.ts'

export type Answers = Partial<Record<QuestionId, string>>
export type Band = 'tk' | 'lower' | 'middle' | 'upper'

export type MatchInput = { mode: Mode; answers: Answers; order: readonly TopicId[] }

/** Why a must-have left a school out. */
export type LeftOutReason =
  | { code: 'endsAt8' }
  | { code: 'startsAt9' }
  | { code: 'startsAtK' }
  | { code: 'notFaith' }
  | { code: 'faithBased' }
  | { code: 'overLimit'; amount: number; limit: number }

/** Something a parent should know about a school that did fit. */
export type FitNote =
  /** Over the limit from grade 1, but kindergarten fits. */
  | { code: 'kindergartenFits'; amount: number; limit: number }
  /** Over the limit, except for families of participating Catholic parishes. */
  | { code: 'parishPrice'; amount: number; limit: number }
  /** Within the limit, or no limit set: participating Catholic parishes still pay less. */
  | { code: 'parishLower'; amount: number }
  /** The full day is over the limit, but a half-day program fits. */
  | { code: 'halfDayFits'; amount: number; limit: number }
  /** Within the limit until grade 5, which this school prices with Middle School. */
  | { code: 'grade5Over'; amount: number; limit: number }
  /** We hold no price for the year before kindergarten, so this is the Lower School one. */
  | { code: 'lowerPriceForTk' }

export type Fact =
  | { code: 'ratio'; q: Quantity; per: SchoolFacts['ratioOf'] }
  | { code: 'top75' | 'ivyPlus'; n: number; of: number; list: SchoolFacts['collegeList'] }
  | { code: 'advanced'; parts: CourseCount[] }
  | { code: 'stemCourses'; n: number }
  | { code: 'stemClubs'; n: number }
  | { code: 'robotics' }
  | { code: 'd1'; n: number }
  | { code: 'p4'; n: number }
  | { code: 'sports'; n: number }
  | { code: 'arts'; n: number }
  | { code: 'clubs'; q: Quantity; upperOnly: boolean }
  | { code: 'countries'; q: Quantity }
  | { code: 'support'; n: number }
  /** `through` and `then` are set when care does not run equally late for the whole age group. */
  | { code: 'pickup'; until: number; through: number | null; then: number | null; friday: number | null; lowerSchool: boolean }
  | { code: 'camps'; q: Quantity }
  | { code: 'bus'; from: string | null }
  /** `fromK`: no age was given, and the school gives no aid before kindergarten. */
  | { code: 'aid'; q: Quantity; of: SchoolFacts['aidOf']; fromK: boolean }
  | { code: 'students'; n: number }
  | { code: 'inCity'; city: string }

/** A figure we cannot show: we hold none, the school's grades rule it out, its care or aid
 *  does not cover the child's age, or no STEM club was found. */
export type Gap = { topic: TopicId; why: 'unknown' | 'endsAt8' | 'notAtAge' | 'noneFound' }

export type FitWord = 'strong' | 'good' | 'partial' | 'slight'

export type Price = { amount: number; band: Band | null }

export type Row = {
  school: SchoolFacts
  price: Price | null
  note: FitNote | null
  /** The figure the list is ordered by. Null on a list ordered by overall fit. */
  headline: Fact | null
  facts: Fact[]
  gap: Gap | null
  /** Set on a list ordered by overall fit. */
  fit: { score: number; word: FitWord; bars: number } | null
}

export type ListId = 'overall' | 'tuition' | 'near' | TopicId
/** Schools that fit but that a topic cannot place, by name, and why. */
export type Missing = { school: SchoolFacts; gap: Gap }[]
export type ResultList = {
  id: ListId
  cat: CategoryId
  rows: Row[]
  /** Empty on every list that is not a topic's. */
  missing: Missing
}

export type Results = {
  lists: ResultList[]
  /** Topics that would have a list of their own, but that can place no school that fits. */
  noList: { topic: TopicId; missing: Missing }[]
  fits: SchoolFacts[]
  leftOut: { school: SchoolFacts; reason: LeftOutReason }[]
  /** Schools fit, but nothing was rated, so there is no order of fit to show. */
  noRatings: boolean
  /** No school fits the must-haves. */
  noFits: boolean
}

const clamp = (v: number) => Math.max(0, Math.min(1, v))
/** Where `v` sits between the roster's smallest and largest value. */
const between = (v: number, r: Range) => (r.max === r.min ? 1 : clamp((v - r.min) / (r.max - r.min)))
/** `v` as a share of the roster's largest value. */
const share = (v: number, r: Range) => (r.max === 0 ? 0 : clamp(v / r.max))
/** The same, softened: schools count clubs and camps in different ways. */
const softShare = (v: number, r: Range) => Math.sqrt(share(v, r))

const bandOf = (answers: Answers) => (answers.grade as Band | undefined) ?? null

/* ---------------------------------------------------------------- topics -- */

type TopicResult = {
  /** 0 to 1, or null when we hold no figure. */
  score: number | null
  /** What earned the score, the ordering figure first. */
  facts: Fact[]
  gap: Gap | null
  /** Nothing of this kind was found, so the school is not on this topic's own list. */
  nothing?: true
}

const none = (topic: TopicId, endsAt8 = false): TopicResult => ({
  score: null, facts: [], gap: { topic, why: endsAt8 ? 'endsAt8' : 'unknown' },
})
const known = (score: number, ...facts: Fact[]): TopicResult => ({ score: clamp(score), facts, gap: null })

const SIX_PM = 18 * 60
/** 6:00 PM or later is full marks; each half hour earlier loses a quarter. */
const hourScore = (minutes: number) => clamp(1 - 0.25 * ((SIX_PM - minutes) / 30))
/** The grades in each age group of the first question; kindergarten is 0. */
const GRADES = { tk: [-1, -1], lower: [0, 5], middle: [6, 8], upper: [9, 12] } as const

/** The school offers this, but not at the child's age. */
const notAtAge = (topic: TopicId): TopicResult => ({ score: 0, facts: [], gap: { topic, why: 'notAtAge' }, nothing: true })
/** Gives aid, but not before kindergarten. */
const noAidYet = (s: SchoolFacts, band: Band | null) => band === 'tk' && s.aidFromK
const aidFact = (s: SchoolFacts, q: Quantity, band: Band | null): Fact => ({ code: 'aid', q, of: s.aidOf, fromK: !band && s.aidFromK })

function aftercare(s: SchoolFacts, band: Band | null): TopicResult {
  const topic = 'aftercare'
  // With no age given, Lower School is the hour every school publishes.
  const care = s.care[band ?? 'lower']
  if (care === null) return none(topic)
  if (care === 'none') return notAtAge(topic)
  const { until, friday } = care
  // One day in five may end earlier.
  const week = friday === null ? hourScore(until) : 0.8 * hourScore(until) + 0.2 * hourScore(friday)
  if (!band) return known(week, { code: 'pickup', until, through: null, then: null, friday, lowerSchool: true })
  const [from, to] = GRADES[band]
  const covered = care.through === null ? 1 : (care.through - from + 1) / (to - from + 1)
  const later = care.then === null ? 0 : hourScore(care.then)
  return known(covered * week + (1 - covered) * later, { code: 'pickup', ...care, lowerSchool: false })
}

export function scoreTopic(topic: TopicId, s: SchoolFacts, { ranges }: WizardFacts, band: Band | null): TopicResult {
  switch (topic) {
    case 'classes': {
      const middle = band === 'middle' && s.perTeacherMiddle != null
      const n = middle ? s.perTeacherMiddle : s.perTeacher
      if (n == null) return none(topic)
      const range = middle ? null : s.perTeacherRange
      const q: Quantity = range ? { how: 'exact', n: range.from, to: range.to } : { how: 'exact', n }
      // Fewer students per teacher is better, so the scale runs down.
      return known(1 - between(n, ranges.perTeacher), { code: 'ratio', q, per: s.ratioOf })
    }
    case 'college': {
      if (!s.hasHighSchool) return none(topic, true)
      if (!s.top75 || !s.ivyPlus) return none(topic)
      return known(
        0.5 * (s.top75.n / s.top75.of) + 0.5 * (s.ivyPlus.n / s.ivyPlus.of),
        { code: 'top75', ...s.top75, list: s.collegeList },
        { code: 'ivyPlus', ...s.ivyPlus, list: s.collegeList },
      )
    }
    case 'advanced': {
      if (!s.hasHighSchool) return none(topic, true)
      if (!s.advanced) return none(topic)
      return known(between(s.advanced.total, ranges.advanced), { code: 'advanced', parts: s.advanced.parts })
    }
    case 'stem': {
      const { clubs, courses, robotics } = s.stem
      const score =
        0.4 * softShare(clubs, ranges.stemClubs) +
        0.4 * (courses == null ? 0 : share(courses, ranges.stemCourses)) +
        (robotics ? 0.2 : 0)
      const facts: Fact[] = []
      if (courses != null) facts.push({ code: 'stemCourses', n: courses })
      if (clubs > 0) facts.push({ code: 'stemClubs', n: clubs })
      if (robotics) facts.push({ code: 'robotics' })
      const gap: Gap | null =
        clubs === 0 && !robotics ? { topic, why: 'noneFound' } : courses == null ? { topic, why: 'endsAt8' } : null
      return { ...known(score, ...facts), gap, ...(score === 0 ? { nothing: true } : {}) }
    }
    case 'pipeline': {
      if (!s.hasHighSchool) return none(topic, true)
      if (s.d1 == null || s.p4 == null) return none(topic)
      return known(
        0.6 * share(s.d1, ranges.d1) + 0.4 * share(s.p4, ranges.p4),
        { code: 'd1', n: s.d1 },
        { code: 'p4', n: s.p4 },
      )
    }
    case 'sportsChoice':
      return s.sports == null ? none(topic) : known(between(s.sports, ranges.sports), { code: 'sports', n: s.sports })
    case 'arts':
      return s.arts == null ? none(topic) : known(between(s.arts, ranges.arts), { code: 'arts', n: s.arts })
    case 'clubs':
      return s.clubs == null ? none(topic) : known(softShare(s.clubs.n, ranges.clubs), { code: 'clubs', q: s.clubs, upperOnly: s.clubsUpperOnly })
    case 'travel':
      return s.countries == null
        ? none(topic)
        : known(share(s.countries.n, ranges.countries), { code: 'countries', q: s.countries })
    case 'support':
      return s.support == null ? none(topic) : known(share(s.support, ranges.support), { code: 'support', n: s.support })
    case 'aftercare':
      return aftercare(s, band)
    case 'summer':
      return s.camps == null ? none(topic) : known(softShare(s.camps.n, ranges.camps), { code: 'camps', q: s.camps })
    case 'bus':
      // A bus we know only from the fee list, with no routes to check, earns half.
      return s.bus || s.busFrom ? known(s.bus ? 1 : 0.5, { code: 'bus', from: s.bus ? null : s.busFrom }) : none(topic)
    case 'aid':
      if (noAidYet(s, band)) return notAtAge(topic)
      return s.aid == null ? none(topic) : known(share(s.aid.n, ranges.aid), aidFact(s, s.aid, band))
  }
}

/* ------------------------------------------------------------ must-haves -- */

/** The listed price for the child's grades, or the lowest full-day price when no grade was given. */
export function priceFor(s: SchoolFacts, band: Band | null): Price | null {
  if (band === 'tk') {
    if (s.price.tk != null) return { amount: s.price.tk, band }
    return s.price.lower == null ? null : { amount: s.price.lower, band: 'lower' }
  }
  if (band) {
    const amount = s.price[band]
    return amount == null ? null : { amount, band }
  }
  const all = Object.values(s.price).filter((v): v is number => v != null)
  return all.length ? { amount: Math.min(...all), band: null } : null
}

/** Whether a school fits the must-haves: the reason it does not, or a note on how it does. */
export function mustHaves(s: SchoolFacts, answers: Answers): { out: LeftOutReason | null; note: FitNote | null } {
  const out = (reason: LeftOutReason) => ({ out: reason, note: null })
  const band = bandOf(answers)
  if (band === 'upper' && !s.hasHighSchool) return out({ code: 'endsAt8' })
  if (band && band !== 'upper' && !s.hasLowerGrades) return out({ code: 'startsAt9' })
  if (band === 'tk' && !s.hasTk) return out({ code: 'startsAtK' })
  if (answers.faith === 'faith' && !s.faithBased) return out({ code: 'notFaith' })
  if (answers.faith === 'secular' && s.faithBased) return out({ code: 'faithBased' })

  const price = priceFor(s, band)
  const usesLower: FitNote | null = band === 'tk' && price?.band === 'lower' ? { code: 'lowerPriceForTk' } : null
  const parish: FitNote | null = s.restricted ? { code: 'parishLower', amount: s.restricted.amount } : null
  const limit = answers.budget && answers.budget !== 'any' ? Number(answers.budget) : null
  if (limit != null && price && price.amount > limit) {
    // Lower School is listed at its last grade. A kindergartner may still fit.
    if (band === 'lower' && s.price.k != null && s.price.k <= limit) {
      return { out: null, note: { code: 'kindergartenFits', amount: s.price.k, limit } }
    }
    if ((band === 'tk' || !band) && s.halfDay != null && s.halfDay <= limit) {
      return { out: null, note: { code: 'halfDayFits', amount: s.halfDay, limit } }
    }
    if (s.restricted?.who === 'catholic-parish' && s.restricted.amount <= limit) {
      return { out: null, note: { code: 'parishPrice', amount: s.restricted.amount, limit } }
    }
    return out({ code: 'overLimit', amount: price.amount, limit })
  }
  // Ages 5 to 10 include grade 5, which some schools price with Middle School.
  if (limit != null && band === 'lower' && s.grade5 != null && s.grade5 > limit) {
    return { out: null, note: { code: 'grade5Over', amount: s.grade5, limit } }
  }
  return { out: null, note: usesLower ?? parish }
}

/* --------------------------------------------------------------- weights -- */

export type RatedTopic = { id: TopicId; cat: CategoryId; value: string; weight: number }

/** The topics a parent rated above "not important", in their order if they set one. */
export function ratedTopics({ mode, answers, order }: MatchInput): RatedTopic[] {
  const rated: RatedTopic[] = []
  for (const q of questionsFor(mode)) {
    if (q.kind !== 'rating') continue
    const step = SCALES[q.scale].find((x) => x.value === answers[q.id])
    if (step && step.weight > 0) rated.push({ id: q.id, cat: q.cat, value: step.value, weight: step.weight })
  }
  // Array.sort is stable, so equal weights keep the order the questions were asked in.
  rated.sort((a, b) => b.weight - a.weight)
  if (order.length) {
    const at = (id: TopicId) => (order.includes(id) ? order.indexOf(id) : order.length)
    rated.sort((a, b) => at(a.id) - at(b.id))
  }
  return rated
}

/** The top row counts 1.5 times its rating and the bottom row 0.75, evenly in between. */
export function weightsOf(rated: readonly RatedTopic[], ranked: boolean): Map<TopicId, number> {
  return new Map(
    rated.map((t, i) => {
      const boost = !ranked || rated.length < 2 ? 1 : 1.5 - (0.75 * i) / (rated.length - 1)
      return [t.id, t.weight * boost]
    }),
  )
}

const AREA_WEIGHT = 2
const SIZE_WEIGHT = 1.5
const SIZES = ['small', 'medium', 'large'] as const

function sizeScore(s: SchoolFacts, want: string): number {
  const have = s.students < SIZE_LIMITS.mediumFrom ? 0 : s.students <= SIZE_LIMITS.mediumTo ? 1 : 2
  const apart = Math.abs(have - (SIZES as readonly string[]).indexOf(want))
  return apart === 0 ? 1 : apart === 1 ? 0.4 : 0
}

export function fitWord(score: number): FitWord {
  return score >= 0.75 ? 'strong' : score >= 0.5 ? 'good' : score >= 0.25 ? 'partial' : 'slight'
}

/* --------------------------------------------------------------- results -- */

export function matchSchools(facts: WizardFacts, input: MatchInput): Results {
  const { answers } = input
  const asked = new Set(questionsFor(input.mode).map((q) => q.id))
  const band = bandOf(answers)
  const area = answers.area && answers.area !== 'any' ? answers.area : null
  const size = asked.has('size') && answers.size && answers.size !== 'any' ? answers.size : null

  const rated = ratedTopics(input)
  const weights = weightsOf(rated, answers.rank === RANK_DONE)
  // Area alone cannot order schools: it says where, not how well.
  const hasFit = rated.length > 0 || size != null

  const fits: SchoolFacts[] = []
  const notes = new Map<string, FitNote>()
  const leftOut: Results['leftOut'] = []
  for (const s of facts.schools) {
    const { out, note } = mustHaves(s, answers)
    if (out) {
      leftOut.push({ school: s, reason: out })
      continue
    }
    fits.push(s)
    if (note) notes.set(s.slug, note)
  }

  type Scored = { score: number; topics: { id: TopicId; points: number; result: TopicResult }[] }
  const scored = new Map<string, Scored>()
  for (const s of fits) {
    let got = 0
    let possible = 0
    const topics: Scored['topics'] = []
    for (const [id, weight] of weights) {
      const result = scoreTopic(id, s, facts, band)
      const points = weight * (result.score ?? 0)
      possible += weight
      got += points
      topics.push({ id, points, result })
    }
    if (area) {
      possible += AREA_WEIGHT
      if (s.area === area) got += AREA_WEIGHT
    }
    if (size) {
      possible += SIZE_WEIGHT
      got += SIZE_WEIGHT * sizeScore(s, size)
    }
    scored.set(s.slug, { score: possible ? got / possible : 0, topics })
  }
  const fitOf = (s: SchoolFacts) => scored.get(s.slug)!
  const byFit = (a: SchoolFacts, b: SchoolFacts) => fitOf(b).score - fitOf(a).score || (a.name < b.name ? -1 : 1)

  const row = (school: SchoolFacts, extra: Partial<Row>): Row => ({
    school,
    price: priceFor(school, band),
    note: notes.get(school.slug) ?? null,
    headline: null,
    facts: [],
    gap: null,
    fit: null,
    ...extra,
  })

  /** A row that shows how well the school fits, and the facts that earned it. */
  const fitRow = (school: SchoolFacts): Row => {
    const { score, topics } = fitOf(school)
    const earned = topics.filter((x) => x.result.score != null).sort((a, b) => b.points - a.points)
    const strong = earned.filter((x) => x.result.score! >= 0.5).slice(0, 3)
    const shown = (strong.length ? strong : earned.filter((x) => !x.result.nothing).slice(0, 1)).map((x) => x.result.facts[0])
    if (size && sizeScore(school, size) === 1) shown.push({ code: 'students', n: school.students })
    if (area && school.area === area) shown.push({ code: 'inCity', city: school.city })
    const gaps = topics.filter((x) => x.result.gap).sort((a, b) => weights.get(b.id)! - weights.get(a.id)!)
    return row(school, {
      facts: shown,
      gap: gaps[0]?.result.gap ?? null,
      fit: { score, word: fitWord(score), bars: Math.max(1, Math.round(score * 5)) },
    })
  }

  const lists: ResultList[] = []
  const add = (id: ListId, cat: CategoryId, rows: Row[], missing: Missing = []) => {
    if (rows.length && lists.length < MAX_LISTS) lists.push({ id, cat, rows, missing })
  }

  if (hasFit) add('overall', 'rank', [...fits].sort(byFit).map(fitRow))

  const noList: Results['noList'] = []
  for (const topic of rated.slice(0, MAX_TOPIC_LISTS)) {
    const result = new Map(fits.map((s) => [s.slug, scoreTopic(topic.id, s, facts, band)]))
    const score = (s: SchoolFacts) => result.get(s.slug)!.score
    const placed = (s: SchoolFacts) => score(s) != null && !result.get(s.slug)!.nothing
    const missing = fits
      .filter((s) => !placed(s))
      .sort((a, b) => (a.name < b.name ? -1 : 1))
      .map((school) => ({ school, gap: result.get(school.slug)!.gap! }))
    if (fits.length > 0 && missing.length === fits.length) noList.push({ topic: topic.id, missing })
    add(
      topic.id,
      topic.cat,
      fits
        .filter(placed)
        .sort((a, b) => score(b)! - score(a)! || byFit(a, b))
        .map((s) => {
          const { facts: [headline, ...rest], gap } = result.get(s.slug)!
          return row(s, { headline, facts: rest, gap })
        }),
      missing,
    )
  }

  add(
    'tuition',
    'basics',
    fits
      .filter((s) => priceFor(s, band))
      .sort((a, b) => priceFor(a, band)!.amount - priceFor(b, band)!.amount || byFit(a, b))
      .map((s) =>
        noAidYet(s, band)
          ? row(s, { gap: { topic: 'aid', why: 'notAtAge' } })
          : row(s, { facts: s.aid ? [aidFact(s, s.aid, band)] : [] }),
      ),
  )

  if (area) {
    const near = fits.filter((s) => s.area === area).sort(byFit)
    add('near', 'basics', near.map((s) => (hasFit ? fitRow(s) : row(s, { facts: [{ code: 'inCity', city: s.city }] }))))
  }

  return {
    lists,
    noList,
    fits,
    leftOut,
    noRatings: fits.length > 0 && !hasFit,
    noFits: fits.length === 0,
  }
}
