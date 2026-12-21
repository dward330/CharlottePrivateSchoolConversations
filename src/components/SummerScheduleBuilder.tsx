// The Summer Schedule Builder — the third Summer Programs card (plan schedulebuilder).
//
// Built from the approved design, `Summer Schedule Builder Card.dc.html` in the
// design project. The prototype built HTML strings; this is the same card in
// React. A parent sets the camper's rising grade, picks real catalog camps
// session by session, and the card lays the picks out by week and by month, adds
// up tuition, care, lunch and the registration fee, marks every clash with the
// word "Conflict", and prints a one-page plan once nothing clashes.
//
// All rules live in lib/summerSchedule.ts, a pure module that returns codes and
// numbers; this file only turns them into words (`t()`), money (`money()`), times
// (`hourRange()`) and dates (`sessionDates()`), so every sentence translates.
//
// Since plan buildershape a school may match campers by AGE instead (chips from
// its own age range, an "Age on …" line, camps it lists by grade shown at every
// age) and sell lunch as one or more alternative options under its own rule. A
// one-option Providence Day-style school keeps the original lunch wording.
//
// Three deliberate departures from the prototype, each recorded in the plan:
//  - The card opens EMPTY. No example plan, no "Load example".
//  - The plan is component state only. No URL, no storage; a reload clears it.
//  - The printed sheet is a portal mounted only while printing from this card,
//    so Ctrl+P on the page still prints the whole dossier exactly as before.

import { useEffect, useLayoutEffect, useMemo, useReducer, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import {
  dayDateLabel,
  dayOfMonth,
  hourLabel,
  hourRange,
  localizeMoneyText,
  longDate,
  money,
  monthDayLabel,
  monthLabel,
  sessionDates,
  stripBidiMarks,
  weekdayShort,
} from '../lib/format.ts'
import {
  addPick,
  afterTierOf,
  ageRange,
  builderCamps,
  campsIn,
  clashFor,
  clearPlan,
  compactName,
  dropIneligibleLunch,
  emptyPlan,
  otherSessions,
  removePick,
  setAfterTier,
  setAfterTierAll,
  setLunch,
  setLunchAll,
  summary,
  toggleCare,
  toggleCareAll,
  weekMonday,
  type BuilderCamp,
  type BuilderContext,
  type CareKey,
  type Entry,
  type Issue,
  type Plan,
  type Summary,
  type Week,
} from '../lib/summerSchedule.ts'
import type { SummerProgram } from '../data/summerPrograms.ts'
import { Flags, Lead, RichText, highlight } from './SummerPrograms.tsx'
import { SourceRow } from './SourceRow.tsx'
import { TopLayerTip } from './TopLayerTip.tsx'

/* ----------------------------------------------------------------- state -- */

type View = 'week' | 'month'

type State = {
  plan: Plan
  session: number
  category: string
  query: string
  view: View
  printing: boolean
  /** Controls to try, in order, if focus fell out of the card after this action. */
  /** `force`: move focus even when it is still inside the card (a goto lands on the tab). */
  focus: { keys: string[]; n: number; force?: boolean }
  /** Bumped when an action should bring the picker into view. */
  reveal: number
}

type Action =
  | { type: 'grade'; grade: number | null; fk: string }
  | { type: 'age'; age: number | null; fk: string }
  | { type: 'session'; session: number; fk: string }
  | { type: 'goto'; session: number; fk: string }
  | { type: 'category'; category: string; fk: string }
  | { type: 'query'; query: string }
  | { type: 'view'; view: View; fk: string }
  | { type: 'plan'; plan: Plan; focus: string[] }
  | { type: 'print' }
  | { type: 'printed' }

function reducer(s: State, a: Action): State {
  const focus = (keys: string[], force = false) => ({ keys, n: s.focus.n + 1, force })
  switch (a.type) {
    case 'grade':
      return { ...s, plan: { ...s.plan, grade: a.grade }, focus: focus([a.fk]) }
    case 'age':
      return { ...s, plan: { ...s.plan, age: a.age }, focus: focus([a.fk]) }
    case 'session':
      return { ...s, session: a.session, focus: focus([a.fk]) }
    case 'goto':
      // A link from the banner, an empty slot or the calendar: open that session
      // in the picker and hand focus to its tab, where the parent can carry on.
      return { ...s, session: a.session, view: 'week', focus: focus([`s${a.session}`], true), reveal: s.reveal + 1 }
    case 'category':
      return { ...s, category: a.category, focus: focus([a.fk]) }
    case 'query':
      return { ...s, query: a.query }
    case 'view':
      return { ...s, view: a.view, focus: focus([a.fk]) }
    case 'plan':
      return { ...s, plan: a.plan, focus: focus(a.focus) }
    case 'print':
      return { ...s, printing: true }
    case 'printed':
      return { ...s, printing: false }
  }
}

const initial = (): State => ({
  plan: emptyPlan(),
  session: 1,
  category: 'All',
  query: '',
  view: 'week',
  printing: false,
  focus: { keys: [], n: 0 },
  reveal: 0,
})

const GRADES: (number | null)[] = [null, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

/* --------------------------------------------------------------- helpers -- */

const B = 'summerPrograms.builder.'

/** What the school calls grade -1: TK (default) or JK (plan charlottechristianschedulebuilder). */
type PreK = 'TK' | 'JK'

function gradeName(t: TFunction, g: number | null, preK: PreK = 'TK'): string {
  if (g === null) return t(`${B}gradeAny`)
  return g === -1 ? t(`${B}grade${preK}`) : g === 0 ? t(`${B}gradeK`) : String(g)
}

function gradeLong(t: TFunction, g: number, preK: PreK = 'TK'): string {
  return g === -1 ? t(`${B}gradeLong${preK}`) : g === 0 ? t(`${B}gradeLongK`) : t(`${B}gradeLongN`, { n: g })
}

/** 'YYYY-MM-DD' → that day at local noon, so longDate() shows it in every timezone. */
function localNoon(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d, 12)
}

/**
 * How the card words lunch. A school with one option under the full-day-or-two-
 * halves rule (Providence Day) keeps the original wording ("Lunch", "(half-day
 * campers)"), as does one option under 'onCampus' (Charlotte Latin: "Lunch", and
 * "(full-day weeks)" on the bulk button); any other school names each option by
 * its Cost Planner add-on label.
 */
type LunchWords = {
  classic: boolean
  label: (id: string | null) => string
}

/** The listed weekdays of a plan, joined the locale's way: "Monday, May 31". */
function listJoin(lang: string, items: string[]): string {
  try {
    return new Intl.ListFormat(lang, { style: 'long', type: 'conjunction' }).format(items)
  } catch {
    return items.join(', ')
  }
}

/**
 * The also-offered count badge (plan othersessions): `+N`, N being how many
 * other sessions offer the same camp. Its button's aria-label carries the tip.
 */
function AlsoBadge({ n }: { n: number }) {
  const { t } = useTranslation()
  return <span className="su-sb-also-n" aria-hidden="true">{t(`${B}alsoBadge`, { n })}</span>
}

/* ----------------------------------------------------------- the card body -- */

export function ScheduleBuilderBody({
  program,
  slug,
  schoolName,
}: {
  program: SummerProgram
  slug?: string
  schoolName?: string
}) {
  const { t, i18n } = useTranslation()
  const sb = program.scheduleBuilder!
  const catalog = program.catalog!
  const basis = sb.basis ?? 'grade'
  const ctx: BuilderContext = useMemo(
    () => ({ camps: builderCamps(catalog, basis), season: sb.season, rates: sb.rates, lunch: sb.lunch, hours: sb.hours, basis }),
    [catalog, sb, basis],
  )
  const addons = program.costPlanner?.addons
  const lunchWords: LunchWords = useMemo(
    () => ({
      classic: (sb.lunch.included === 'fullDayOrHalves' || sb.lunch.included === 'onCampus') && sb.lunch.options.length === 1,
      label: (id) => addons?.find((a) => a.id === id)?.label ?? id ?? '',
    }),
    [sb.lunch, addons],
  )
  const ages = useMemo(() => (basis === 'age' ? ageRange(ctx.camps) : []), [basis, ctx.camps])
  const [st, dispatch] = useReducer(reducer, undefined, initial)
  const sum = useMemo(() => summary(st.plan, ctx), [st.plan, ctx])
  const rootRef = useRef<HTMLDivElement>(null)
  const pickRef = useRef<HTMLHeadingElement>(null)

  const short = (id: number) => compactName(ctx.camps.find((c) => c.id === id)?.name ?? '', sb.compactPrefixes)
  const sesDates = (n: number) => sessionDates(sb.season.sessions.find((s) => s.n === n)?.dates ?? [])
  const nSessions = sb.season.sessions.length

  /* Focus stays on the control the parent used. A control that re-renders in
     place keeps focus on its own; one that unmounts (Add becomes Remove, a
     removed block disappears) drops focus to <body>, and this hands it to the
     next control the action named. */
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || st.focus.n === 0) return
    const active = document.activeElement
    // A goto (empty slot, banner or calendar link) always lands on the session's tab,
    // even though the control used stays mounted (review pass 1, #1).
    if (!st.focus.force && active && active !== document.body && root.contains(active)) return
    for (const key of st.focus.keys) {
      const el = key.endsWith('*')
        ? root.querySelector<HTMLElement>(`[data-fk^="${key.slice(0, -1)}"]`)
        : root.querySelector<HTMLElement>(`[data-fk="${key}"]`)
      if (el) {
        el.focus()
        return
      }
    }
  }, [st.focus])

  useEffect(() => {
    if (st.reveal && pickRef.current?.scrollIntoView) pickRef.current.scrollIntoView({ block: 'nearest' })
  }, [st.reveal])

  /* Print: mount the sheet, mark <html>, print, and undo both on afterprint.
     Safari returns from window.print() before printing, so nothing is undone on
     return — only on afterprint, or when the card unmounts. */
  useEffect(() => {
    if (!st.printing) return
    const html = document.documentElement
    html.classList.add('su-sb-printing')
    const done = () => dispatch({ type: 'printed' })
    window.addEventListener('afterprint', done, { once: true })
    window.print()
    return () => {
      html.classList.remove('su-sb-printing')
      window.removeEventListener('afterprint', done)
    }
  }, [st.printing])

  // Under 'onCampus' a lunch choice goes when its week stops covering lunch (plan charlottelatinschedulebuilder).
  const setPlan = (plan: Plan, focus: string[]) => dispatch({ type: 'plan', plan: dropIneligibleLunch(plan, ctx), focus })
  // A registration fee that rises after a date: printed under the base fee the totals count.
  const rise = sb.registrationRise
  const riseText = rise ? t(`${B}registrationRise`, { amount: money(rise.amount), date: monthDayLabel(rise.afterDate) }) : undefined
  const canPrint = sum.nCamps > 0 && sum.conflicts === 0
  const print = () => {
    if (canPrint) dispatch({ type: 'print' })
  }

  // The After Care the combined rate covers: the named tier ("After Care to 5:30pm"), or After Care.
  const bundleTier = afterTierOf(sb.rates, sb.rates.completeCareWith)
  const bundleAfter = bundleTier ? t(`${B}afterTier`, { time: hourLabel(bundleTier.end) }) : t(`${B}afterCare`)

  /* Every issue code becomes one translated sentence. */
  const issueText = (issue: Issue): string => {
    const r = sb.rates
    const h = sb.hours
    switch (issue.kind) {
      case 'overlap':
        return t(`${B}conflict_overlap`, { a: short(issue.a), b: short(issue.b), hours: hourRange(issue.from, issue.to) })
      case 'grade': {
        const c = ctx.camps.find((x) => x.id === issue.id)
        return t(`${B}conflict_grade`, { camp: short(issue.id), grades: c?.gradeLabel ?? '', grade: gradeLong(t, issue.grade, sb.preKLabel) })
      }
      case 'age':
        // From the clash's own numbers, never the printed label: a school may print
        // "Ages 8–12" or "9 - 12y", and "is for ages Ages 8–12" would read wrong.
        return t(`${B}conflict_age`, {
          camp: short(issue.id),
          ages: issue.min === issue.max ? String(issue.min) : `${issue.min}–${issue.max}`,
          age: issue.age,
        })
      case 'beforeGap':
        return t(`${B}conflict_beforeGap`, { count: issue.hours, end: hourLabel(h.campStart), start: hourLabel(issue.first) })
      case 'afterGap':
        return t(`${B}conflict_afterGap`, { count: issue.hours, start: hourLabel(h.campEnd), end: hourLabel(issue.last) })
      case 'beforeOverlap':
        return t(`${B}note_beforeOverlap`, { start: hourLabel(issue.first), range: hourRange(h.careOpen, issue.first), price: money(r.beforeCare) })
      case 'afterOverlap': {
        const tier = afterTierOf(r, issue.tier)
        return t(`${B}note_afterOverlap`, {
          end: hourLabel(issue.last),
          range: hourRange(issue.last, tier ? tier.end : h.careClose),
          price: money(tier ? tier.price : r.afterCare),
        })
      }
      case 'completeCare': // only emitted when the school publishes completeCare
        // A school's own name for the bundle ("Super Care") names the After Care it covers.
        return sb.careBundleName
          ? t(`${B}note_completeCareNamed`, {
              name: sb.careBundleName,
              price: money(r.completeCare ?? 0),
              after: bundleAfter,
              saving: money(issue.saving),
            })
          : t(`${B}note_completeCare`, { price: money(r.completeCare ?? 0), saving: money(issue.saving) })
      case 'lunchAlreadyIncluded':
        return t(`${B}note_lunchAlreadyIncluded`, { price: money(issue.price) })
      case 'twoHalfDays':
        return t(`${B}note_twoHalfDays`, { hours: hourRange(h.lunchStart, h.lunchEnd) })
      case 'bridgeCare':
        return t(`${B}note_bridgeCare`, { hours: hourRange(h.lunchStart, h.lunchEnd) })
      case 'shortWeek':
        return t(`${B}note_shortWeek`, { count: issue.days, days: listJoin(i18n.language, issue.offDates.map(dayDateLabel)) })
      case 'audition':
        return t(`${B}note_audition`, { camp: short(issue.id) })
      case 'girlsOnly':
        return t(`${B}note_girlsOnly`, { camp: short(issue.id) })
      case 'boysOnly':
        return t(`${B}note_boysOnly`, { camp: short(issue.id) })
      case 'continues': {
        const c = ctx.camps.find((x) => x.id === issue.id)
        return t(`${B}note_continues`, { camp: short(issue.id), n: issue.from, price: money(c?.amount ?? 0) })
      }
    }
  }

  const sessionLink = (n: number) => t(`${B}sessionLink`, { n, dates: sesDates(n) })
  const hasPicks = Object.keys(st.plan.picks).length > 0

  return (
    <div className="as-body su-sb" ref={rootRef}>
      <Lead headline={sb.headline} subhead={sb.subhead} />

      {/* ---- the camper's rising grade, or age ---- */}
      <div className="su-sb-camper">
        {basis === 'age' ? (
          <div className="as-filters">
            <span className="as-filters-label text-muted">{t(`${B}camperAge`)}</span>
            {[null, ...ages].map((a) => {
              const on = (st.plan.age ?? null) === a
              const fk = `a${a ?? 'any'}`
              return (
                <button
                  key={fk}
                  type="button"
                  className={`as-filter${on ? ' is-active' : ''}`}
                  aria-pressed={on}
                  data-fk={fk}
                  onClick={() => dispatch({ type: 'age', age: a, fk })}
                >
                  {a === null ? t(`${B}ageAny`) : String(a)}
                </button>
              )
            })}
          </div>
        ) : (
          <div className="as-filters">
            <span className="as-filters-label text-muted">{t(`${B}camperGrade`)}</span>
            {GRADES.map((g) => {
              const on = st.plan.grade === g
              const fk = `g${g ?? 'any'}`
              return (
                <button
                  key={fk}
                  type="button"
                  className={`as-filter${on ? ' is-active' : ''}`}
                  aria-pressed={on}
                  data-fk={fk}
                  onClick={() => dispatch({ type: 'grade', grade: g, fk })}
                >
                  {gradeName(t, g, sb.preKLabel)}
                </button>
              )
            })}
          </div>
        )}
        {hasPicks && (
          <div className="su-sb-tools">
            <button
              type="button"
              className="catalog-src-toggle"
              data-fk="clear"
              onClick={() =>
                setPlan(clearPlan(st.plan), [basis === 'age' ? 'a' + (st.plan.age ?? 'any') : 'g' + (st.plan.grade ?? 'any')])
              }
            >
              {t(`${B}clearPlan`)}
            </button>
          </div>
        )}
      </div>
      {basis === 'age' && (
        <p className="as-note text-muted su-sb-asof">
          {sb.ageAsOf ? t(`${B}ageAsOf`, { date: longDate(localNoon(sb.ageAsOf)) }) : t(`${B}ageAsOfNotStated`)}
        </p>
      )}

      <StatusBanner sum={sum} t={t} issueText={issueText} sessionLink={sessionLink} onGoto={(n, fk) => dispatch({ type: 'goto', session: n, fk })} onPrint={print} />

      {/* ---- the picker ---- */}
      <h3 className="as-h" id={`su-sb-pick-${slug ?? 'school'}`} ref={pickRef}>
        {t(`${B}pickCamps`)} <span className="as-h-hint text-muted">· {t(`${B}pickHint`)}</span>
      </h3>
      <div className="su-sb-tabs">
        {sum.weeks.map((k) => {
          const on = k.session === st.session
          const ses = sb.season.sessions.find((s) => s.n === k.session)!
          const bad = k.conflicts.length > 0
          const n = k.entries.length
          return (
            <button
              key={k.session}
              type="button"
              className={`su-sb-tab${on ? ' is-active' : ''}${bad ? ' is-bad' : ''}`}
              aria-pressed={on}
              data-fk={`s${k.session}`}
              onClick={() => dispatch({ type: 'session', session: k.session, fk: `s${k.session}` })}
            >
              <span className="su-sb-tab-n">{t(`${B}sessionN`, { n: k.session })}</span>
              <span className="su-sb-tab-d">{sesDates(k.session)}</span>
              <span className="su-sb-tab-c">
                {bad
                  ? t(`${B}tabConflict`)
                  : n
                    ? t(`${B}tabPicked`, { count: n })
                    : ses.dates.length < 5
                      ? t(`${B}tabShortWeek`, { count: ses.dates.length })
                      : ' '}
              </span>
            </button>
          )
        })}
      </div>
      <SessionPicker st={st} ctx={ctx} sb={sb} catalog={catalog} sum={sum} dispatch={dispatch} setPlan={setPlan} short={short} sesDates={sesDates} />

      {/* ---- the schedule and the bill ---- */}
      <div className="as-cost su-sb-plan">
        <div className="as-cost-matrix">
          <div className="su-sb-sched-head">
            <h3 className="as-h">{t(`${B}yourSummer`)}</h3>
            <div className="as-filters">
              {(['week', 'month'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`as-filter${st.view === v ? ' is-active' : ''}`}
                  aria-pressed={st.view === v}
                  data-fk={`v${v}`}
                  onClick={() => dispatch({ type: 'view', view: v, fk: `v${v}` })}
                >
                  {t(v === 'week' ? `${B}byWeek` : `${B}byMonth`)}
                </button>
              ))}
            </div>
          </div>
          {st.view === 'week' ? (
            <WeekView st={st} ctx={ctx} sb={sb} sum={sum} dispatch={dispatch} setPlan={setPlan} short={short} sesDates={sesDates} issueText={issueText} lunchWords={lunchWords} />
          ) : (
            <MonthView sb={sb} sum={sum} dispatch={dispatch} short={short} />
          )}
        </div>

        <div className="as-cost-side">
          <EstimatePanel sum={sum} t={t} nSessions={nSessions} sessionLink={sessionLink} canPrint={canPrint} onPrint={print} riseText={riseText} />

          {sb.aside && (
            <div className="as-aside">
              <strong>{sb.aside.title}</strong> <RichText text={sb.aside.text} />
            </div>
          )}

          {/* The design puts the evidence flags inside "How this is priced". */}
          {sb.fees.length > 0 ? (
            <div className="as-fees">
              <div className="as-fees-kicker text-muted">{t(`${B}howPriced`)}</div>
              {sb.fees.map((f) => (
                <p key={f.label} className="as-fee-note text-muted">
                  <RichText text={f.label} />
                </p>
              ))}
              <Flags flags={sb.flags} />
            </div>
          ) : (
            <Flags flags={sb.flags} />
          )}
        </div>
      </div>

      <SourceRow sources={sb.sources} className="as-src" />

      {st.printing && (
        <PrintSheet sum={sum} st={st} sb={sb} t={t} sesDates={sesDates} issueText={issueText} schoolName={schoolName ?? ''} slug={slug ?? ''} nSessions={nSessions} lunchWords={lunchWords} riseText={riseText} />
      )}
    </div>
  )
}

/* ---------------------------------------------------------------- banner -- */

function StatusBanner({
  sum,
  t,
  issueText,
  sessionLink,
  onGoto,
  onPrint,
}: {
  sum: Summary
  t: TFunction
  issueText: (i: Issue) => string
  sessionLink: (n: number) => string
  onGoto: (n: number, fk: string) => void
  onPrint: () => void
}) {
  if (!sum.nCamps) {
    return (
      <div className="su-sb-banner is-empty" role="status">
        <strong>{t(`${B}emptyTitle`)}</strong> {t(`${B}emptyText`)}
      </div>
    )
  }
  if (!sum.conflicts) {
    return (
      <div className="su-sb-banner is-ok" role="status">
        <span className="su-sb-banner-mark" aria-hidden="true">✓</span>
        <div>
          <strong>{t(`${B}okTitle`)}</strong>{' '}
          {t(`${B}okText`, {
            camps: t(`${B}campsCount`, { count: sum.nCamps }),
            weeks: t(`${B}weeksCount`, { count: sum.nWeeks }),
          })}
        </div>
        <button type="button" className="btn primary small su-sb-banner-print" data-fk="print-top" onClick={onPrint}>
          {t(`${B}print`)}
        </button>
      </div>
    )
  }
  return (
    <div className="su-sb-banner is-bad" role="alert">
      <span className="su-sb-banner-mark" aria-hidden="true">!</span>
      <div>
        <strong>{t(`${B}badTitle`, { count: sum.conflicts })}</strong>
        <ul>
          {sum.weeks.flatMap((k) =>
            k.conflicts.map((c, i) => {
              const fk = `goto${k.session}-${i}`
              return (
                <li key={fk}>
                  <span className="su-sb-msg-tag">{t(`${B}tagConflict`)}</span>{' '}
                  <button type="button" className="su-sb-banner-link" data-fk={fk} onClick={() => onGoto(k.session, fk)}>
                    {sessionLink(k.session)}
                  </button>{' '}
                  {issueText(c)}
                </li>
              )
            }),
          )}
        </ul>
        <p className="su-sb-banner-lock">{t(`${B}badLock`)}</p>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- picker -- */

function SessionPicker({
  st,
  ctx,
  sb,
  catalog,
  sum,
  dispatch,
  setPlan,
  short,
  sesDates,
}: {
  st: State
  ctx: BuilderContext
  sb: NonNullable<SummerProgram['scheduleBuilder']>
  catalog: NonNullable<SummerProgram['catalog']>
  sum: Summary
  dispatch: (a: Action) => void
  setPlan: (p: Plan, focus: string[]) => void
  short: (id: number) => string
  sesDates: (n: number) => string
}) {
  const { t, i18n } = useTranslation()
  const w = st.session
  const ses = sb.season.sessions.find((s) => s.n === w)!
  const norm = (s: string) => stripBidiMarks(s).toLowerCase()
  const { rows, hiddenByCamper } = campsIn(st.plan, ctx, w, { category: st.category, query: st.query, norm })
  const byAge = ctx.basis === 'age'
  const gradesCol = t(byAge ? 'tables.ages' : 'tables.grades')
  const age = st.plan.age ?? null
  const here = new Map<number, Entry>(sum.weeks.find((k) => k.session === w)?.entries.map((e) => [e.id, e]) ?? [])
  const q = st.query.trim()
  const searchId = `su-sb-q-${w}`
  // The other sessions offering each listed camp to this camper (plan othersessions).
  const also = new Map(rows.map((c) => [c.id, otherSessions(st.plan, ctx, c, w)]))
  const anyAlso = rows.some((c) => (also.get(c.id)?.length ?? 0) > 0)

  const when = (c: BuilderCamp) =>
    c.run
      ? t(`${B}whenRun`, { count: c.run.length })
      : ses.dates.length < 5
        ? t(`${B}daysCount`, { count: ses.dates.length })
        : t(`${B}whenFull`)

  return (
    <>
      <div className="as-filters">
        {catalog.categoryFilters.map((c) => {
          const on = st.category === c.token
          const fk = `c${c.token}`
          return (
            <button
              key={c.token}
              type="button"
              className={`as-filter${on ? ' is-active' : ''}`}
              aria-pressed={on}
              data-fk={fk}
              onClick={() => dispatch({ type: 'category', category: c.token, fk })}
            >
              {c.token === 'All' ? t('summerPrograms.categoryFilterAll') : c.label}
            </button>
          )
        })}
      </div>
      <label className="sr-only" htmlFor={searchId}>{t(`${B}searchLabel`)}</label>
      <input
        id={searchId}
        className="as-search"
        type="search"
        value={st.query}
        placeholder={t(`${B}searchPlaceholder`)}
        onChange={(e) => dispatch({ type: 'query', query: e.target.value })}
      />
      <div className="as-count text-muted">
        {byAge
          ? age === null
            ? t(`${B}countLine`, { count: rows.length, n: w, dates: sesDates(w) })
            : t(`${B}countLineAge`, { count: rows.length, n: w, dates: sesDates(w), age })
          : st.plan.grade === null
            ? t(`${B}countLine`, { count: rows.length, n: w, dates: sesDates(w) })
            : t(`${B}countLineGrade`, { count: rows.length, n: w, dates: sesDates(w), grade: gradeName(t, st.plan.grade, sb.preKLabel) })}
        {hiddenByCamper > 0 && <> · {t(byAge ? `${B}countHiddenAge` : `${B}countHidden`, { count: hiddenByCamper })}</>}
      </div>
      {rows.length > 0 && anyAlso && (
        <p className="as-note text-muted su-sb-also-legend">
          <AlsoBadge n={2} /> {t(`${B}alsoLegend`)}
        </p>
      )}
      {rows.length === 0 ? (
        <div className="su-sb-none text-muted">{t(byAge ? `${B}noMatchAge` : `${B}noMatch`)}</div>
      ) : (
        <div className="as-scroll su-sb-scroll">
          {/* Below 720px this table stacks into one block per camp (CSS only, plan
              pickermobile): the camp, then a line with its price, days and hours,
              and grades or ages, then Add / Remove. The roles keep it a table for a
              screen reader once its parts are no longer laid out as one, and the
              grades cell's data-label prints its column name in the block. */}
          <table className="as-table as-catalog su-catalog" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col" className="as-th">{t('summerPrograms.colCamp')}</th>
                <th role="columnheader" scope="col" className="as-th">{t('summerPrograms.colWhen')}</th>
                <th role="columnheader" scope="col" className="as-th">{gradesCol}</th>
                <th role="columnheader" scope="col" className="as-th as-th-fee">{t('summerPrograms.colPrice')}</th>
                <th role="columnheader" scope="col" className="as-th as-th-fee"><span className="sr-only">{t(`${B}colAction`)}</span></th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {rows.map((c) => {
                const mine = here.get(c.id)
                const offs = c.offerings.filter((o) => o.session === w)
                const firstFk = `p${c.id}-${offs[0]?.start ?? 0}`
                let action: React.ReactNode
                if (c.vendorPriced) {
                  // Priced by the camp's own company: listed, never added (plan charlottelatinschedulebuilder).
                  action = (
                    <span className="su-sb-act-one">
                      <span className="text-muted su-sb-vendor">{t(`${B}vendorNotAdded`)}</span>
                    </span>
                  )
                } else if (mine && mine.cont) {
                  action = <span className="text-muted su-sb-added">{t(`${B}runningSince`, { n: mine.home })}</span>
                } else if (mine) {
                  action = (
                    <>
                      <span className="su-sb-added">{t(`${B}added`)}</span>
                      <button
                        type="button"
                        className="su-sb-btn"
                        data-fk={`p${c.id}r`}
                        onClick={() => setPlan(removePick(st.plan, mine.home, c.id), [firstFk])}
                      >
                        {t(`${B}remove`)}
                      </button>
                    </>
                  )
                } else {
                  action = offs.map((o) => {
                    const clash = clashFor(st.plan, ctx, c, o)
                    const hours = hourRange(o.start, o.end)
                    const label = clash
                      ? offs.length > 1 ? t(`${B}addAnywayAt`, { hours }) : t(`${B}addAnyway`)
                      : offs.length > 1 ? t(`${B}addAt`, { hours }) : t(`${B}add`)
                    return (
                      <span key={o.start} className="su-sb-act-one">
                        {clash && <span className="su-sb-clash">{t(`${B}overlaps`, { camp: short(clash.id) })}</span>}
                        <button
                          type="button"
                          className={`su-sb-btn${clash ? '' : ' is-primary'}`}
                          data-fk={`p${c.id}-${o.start}`}
                          onClick={() => setPlan(addPick(st.plan, ctx, c.id, w, o.start), [`p${c.id}r`])}
                        >
                          {label}
                        </button>
                      </span>
                    )
                  })
                }
                const other = also.get(c.id) ?? []
                const tip = other.length
                  ? t(`${B}alsoTip`, { count: other.length, sessions: listJoin(i18n.language, other.map(String)) })
                  : ''
                return (
                  <tr key={c.id} role="row" className={mine ? 'is-selected' : undefined}>
                    <td role="cell" className="as-td su-sb-camp">
                      <strong className="as-class-name">{highlight(c.name, q)}</strong>
                      {other.length > 0 && (
                        <TopLayerTip
                          idPrefix={`su-sb-also-${c.id}`}
                          className="su-sb-also"
                          ariaLabel={tip}
                          tapToggle
                          trigger={<AlsoBadge n={other.length} />}
                        >
                          {tip}
                        </TopLayerTip>
                      )}{' '}
                      <span className="su-cat-tag tag-neutral">{c.categoryLabel}</span>
                      <br />
                      <span className="text-muted as-class-desc">{highlight(localizeMoneyText(c.desc), q)}</span>
                    </td>
                    <td role="cell" className="as-td su-sb-when">
                      <span>{when(c)}</span>
                      <br />
                      <span className="text-muted">{offs.map((o) => hourRange(o.start, o.end)).join(' · ')}</span>
                    </td>
                    <td role="cell" className="as-td su-sb-grades" data-label={gradesCol}>{c.gradeLabel}</td>
                    <td role="cell" className="as-td as-td-fee">
                      {c.vendorPriced ? <span className="text-muted">{t(`${B}vendorPrice`)}</span> : money(c.amount)}
                    </td>
                    <td role="cell" className="as-td su-sb-act">{action}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

/* ------------------------------------------------------------- week view -- */

function WeekView({
  st,
  ctx,
  sb,
  sum,
  dispatch,
  setPlan,
  short,
  sesDates,
  issueText,
  lunchWords,
}: {
  st: State
  ctx: BuilderContext
  sb: NonNullable<SummerProgram['scheduleBuilder']>
  sum: Summary
  dispatch: (a: Action) => void
  setPlan: (p: Plan, focus: string[]) => void
  short: (id: number) => string
  sesDates: (n: number) => string
  issueText: (i: Issue) => string
  lunchWords: LunchWords
}) {
  const { t } = useTranslation()
  const h = sb.hours
  const r = sb.rates
  const booked = sum.weeks.filter((k) => k.has)
  const lunchHours = hourRange(h.lunchStart, h.lunchEnd)
  // One button each. Care toggles; a lunch button sets its option on every booked
  // week (replacing another option), or clears it when every week already has it.
  const tiers = r.afterTiers
  const onCampus = sb.lunch.included === 'onCampus'
  // Under 'onCampus' a bulk lunch button covers only the weeks that can buy lunch.
  const lunchWeeks = booked.filter((k) => k.lunchEligible)
  const bulk: { fk: string; label: string; on: boolean; apply: () => Plan }[] = [
    ...((tiers ? ['before'] : ['before', 'after']) as CareKey[]).map((key) => ({
      fk: `all${key}`,
      label:
        key === 'before'
          ? t(`${B}bulkBefore`, { hours: hourRange(h.careOpen, h.campStart), price: money(r.beforeCare) })
          : t(`${B}bulkAfter`, { hours: hourRange(h.campEnd, h.careClose), price: money(r.afterCare) }),
      on: booked.length > 0 && booked.every((k) => k.care[key]),
      apply: () => toggleCareAll(st.plan, ctx, key),
    })),
    // After Care tiers: one button each, a tier replacing another on every booked week.
    ...(tiers ?? []).map((tier) => ({
      fk: `allafter-${tier.id}`,
      label: t(`${B}bulkAfter`, { hours: hourRange(h.campEnd, tier.end), price: money(tier.price) }),
      on: booked.length > 0 && booked.every((k) => k.care.after === tier.id),
      apply: () => setAfterTierAll(st.plan, ctx, tier.id),
    })),
    ...sb.lunch.options.map((o) => ({
      fk: lunchWords.classic ? 'alllunch' : `alllunch-${o.id}`,
      label: lunchWords.classic
        ? t(onCampus ? `${B}bulkLunchFullDay` : `${B}bulkLunch`, { hours: lunchHours, price: money(o.price) })
        : t(`${B}bulkLunchOption`, { label: lunchWords.label(o.id), hours: lunchHours, price: money(o.price) }),
      on: lunchWeeks.length > 0 && lunchWeeks.every((k) => k.care.lunch === o.id),
      apply: () => setLunchAll(st.plan, ctx, o.id),
    })),
  ]

  const block = (k: Week, e: Entry) => {
    const bad = k.badIds.has(e.id)
    const fk = `x${k.session}-${e.id}`
    return (
      <div key={`${e.id}-${e.start}`} className={`su-sb-block${bad ? ' is-bad' : ''}${e.cont ? ' is-cont' : ''}`}>
        <div className="su-sb-block-top">
          <strong>{short(e.id)}</strong>
          <button
            type="button"
            className="su-sb-x"
            aria-label={t(`${B}removeAria`, { camp: e.camp.name })}
            data-fk={fk}
            onClick={() =>
              setPlan(removePick(st.plan, e.home, e.id), [`x${k.session}-*`, `add${k.session}morning`, `add${k.session}afternoon`, `s${k.session}`])
            }
          >
            ×
          </button>
        </div>
        <div className="su-sb-block-tag">
          <span className="su-cat-tag tag-neutral">{e.camp.categoryLabel}</span>
        </div>
        <div className="su-sb-block-meta">
          {hourRange(e.start, e.end)} · {e.cont ? t(`${B}paidIn`, { n: e.home }) : money(e.camp.amount)}
        </div>
        {bad && <div className="su-sb-block-flag">{t(`${B}tagConflict`)}</div>}
      </div>
    )
  }
  const addBtn = (k: Week, which: 'morning' | 'afternoon') => (
    <button
      type="button"
      className="su-sb-add"
      data-fk={`add${k.session}${which}`}
      onClick={() => dispatch({ type: 'goto', session: k.session, fk: `add${k.session}${which}` })}
    >
      {t(which === 'morning' ? `${B}addMorning` : `${B}addAfternoon`)}
    </button>
  )

  return (
    <>
      <div className="su-addons su-sb-bulk">
        <div className="as-filters-label text-muted">{t(`${B}bulkLabel`)}</div>
        <div className="as-filters">
          {bulk.map((b) => (
            <button
              key={b.fk}
              type="button"
              className={`as-filter${b.on ? ' is-active' : ''}`}
              aria-pressed={b.on}
              data-fk={b.fk}
              onClick={() => setPlan(b.apply(), [b.fk])}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>
      <div className="su-sb-weeks">
        <div className="su-sb-week su-sb-week-head">
          <div>{t(`${B}colWeek`)}</div>
          <div className="su-sb-week-slots">
            <div>{t(`${B}morning`, { hours: hourRange(h.campStart, h.lunchStart) })}</div>
            <div>{t(`${B}afternoon`, { hours: hourRange(h.lunchEnd, h.campEnd) })}</div>
          </div>
          <div className="su-sb-week-total">{t(`${B}colWeek`)}</div>
        </div>
        {sum.weeks.map((k) => {
          const ses = sb.season.sessions.find((s) => s.n === k.session)!
          const full = k.entries.filter((e) => e.start < h.lunchEnd && e.end > h.lunchStart)
          const am = k.entries.filter((e) => e.end <= h.lunchStart)
          const pm = k.entries.filter((e) => e.start >= h.lunchEnd)
          const chip = (key: CareKey, label: string) => (
            <button
              type="button"
              className={`su-sb-chip${k.care[key] ? ' is-on' : ''}`}
              aria-pressed={!!k.care[key]}
              data-fk={`care${k.session}${key}`}
              onClick={() => setPlan(toggleCare(st.plan, k.session, key), [`care${k.session}${key}`])}
            >
              {label}
            </button>
          )
          // After Care tiers are alternatives: choosing one replaces another, choosing it again clears it.
          const tierChip = (tier: { id: string; end: number }) => {
            const on = k.care.after === tier.id
            const fk = `care${k.session}after-${tier.id}`
            return (
              <button
                key={tier.id}
                type="button"
                className={`su-sb-chip${on ? ' is-on' : ''}`}
                aria-pressed={on}
                data-fk={fk}
                onClick={() => setPlan(setAfterTier(st.plan, k.session, on ? null : tier.id), [fk])}
              >
                {t(`${B}afterTier`, { time: hourLabel(tier.end) })}
              </button>
            )
          }
          const extra = k.careCost + k.lunchCost
          return (
            <div
              key={k.session}
              className={`su-sb-week${k.conflicts.length ? ' is-bad' : ''}${k.has ? '' : ' is-empty'}${st.session === k.session ? ' is-current' : ''}`}
            >
              <div className="su-sb-week-label">
                <strong>{t(`${B}sessionN`, { n: k.session })}</strong>
                <span className="text-muted">{sesDates(k.session)}</span>
                {ses.dates.length < 5 && <span className="tag-neutral su-sb-days-tag">{t(`${B}daysCount`, { count: ses.dates.length })}</span>}
              </div>
              <div className="su-sb-week-slots">
                {full.length ? (
                  <div className="su-sb-slot is-full">{[...full, ...am, ...pm].map((e) => block(k, e))}</div>
                ) : (
                  <>
                    <div className="su-sb-slot">{am.length ? am.map((e) => block(k, e)) : addBtn(k, 'morning')}</div>
                    <div className="su-sb-slot">{pm.length ? pm.map((e) => block(k, e)) : addBtn(k, 'afternoon')}</div>
                  </>
                )}
              </div>
              <div className="su-sb-week-total">
                {k.has ? <strong>{money(k.total)}</strong> : <span className="text-muted">—</span>}
              </div>
              {(k.has || k.conflicts.length > 0 || k.notes.length > 0) && (
                <div className="su-sb-week-more">
                  {k.has && (
                    <div className="su-sb-care">
                      {chip('before', t(`${B}beforeCare`))}
                      {tiers ? tiers.map(tierChip) : chip('after', t(`${B}afterCare`))}
                      {k.lunchIncluded ? (
                        <span className="su-sb-chip is-info">{t(`${B}lunchIncluded`)}</span>
                      ) : k.bridgeCare ? (
                        <span className="su-sb-chip is-info">{t(`${B}bridgeCare`)}</span>
                      ) : !k.lunchEligible ? (
                        <span className="text-muted su-sb-lunch-off">{t(`${B}lunchOnlyFullDay`)}</span>
                      ) : (
                        sb.lunch.options.map((o) => {
                          const on = k.care.lunch === o.id
                          const fk = lunchWords.classic ? `care${k.session}lunch` : `care${k.session}lunch-${o.id}`
                          return (
                            <button
                              key={o.id}
                              type="button"
                              className={`su-sb-chip${on ? ' is-on' : ''}`}
                              aria-pressed={on}
                              data-fk={fk}
                              onClick={() => setPlan(setLunch(st.plan, k.session, on ? null : o.id), [fk])}
                            >
                              {lunchWords.classic ? t(`${B}lunch`) : lunchWords.label(o.id)}
                            </button>
                          )
                        })
                      )}
                      {extra > 0 && <span className="text-muted su-sb-care-sum">+{money(extra)}</span>}
                    </div>
                  )}
                  {k.conflicts.map((c, i) => (
                    <p key={`c${i}`} className="su-sb-msg is-bad">
                      <span className="su-sb-msg-tag">{t(`${B}tagConflict`)}</span>
                      <span>{issueText(c)}</span>
                    </p>
                  ))}
                  {k.notes.map((n, i) => (
                    <p key={`n${i}`} className="su-sb-msg">
                      <span className="su-sb-msg-tag">{t(`${B}tagNote`)}</span>
                      <span>{issueText(n)}</span>
                    </p>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}

/* ------------------------------------------------------------ month view -- */

const DAY_MS = 86_400_000
const isoOf = (ms: number) => new Date(ms).toISOString().slice(0, 10)
const noonOf = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return Date.UTC(y, m - 1, d, 12)
}

function MonthView({
  sb,
  sum,
  dispatch,
  short,
}: {
  sb: NonNullable<SummerProgram['scheduleBuilder']>
  sum: Summary
  dispatch: (a: Action) => void
  short: (id: number) => string
}) {
  const { t } = useTranslation()
  const h = sb.hours
  const tierOf = (k: Week) => afterTierOf(sb.rates, k.care.after)
  // One table per month that holds a camp day, in order.
  const months: [number, number][] = []
  for (const s of sb.season.sessions)
    for (const d of s.dates) {
      const ym: [number, number] = [Number(d.slice(0, 4)), Number(d.slice(5, 7))]
      if (!months.some(([y, m]) => y === ym[0] && m === ym[1])) months.push(ym)
    }

  return (
    <>
      {months.map(([year, month]) => {
        const rows = sum.weeks.map((k) => {
          const ses = sb.season.sessions.find((s) => s.n === k.session)!
          const mon = noonOf(weekMonday(ses))
          const days = Array.from({ length: 5 }, (_, i) => isoOf(mon + i * DAY_MS))
          if (!days.some((d) => Number(d.slice(5, 7)) === month && Number(d.slice(0, 4)) === year)) return null
          const bad = k.conflicts.length > 0
          return (
            <tr key={k.session}>
              <th scope="row" className="su-sb-cal-w">
                <button
                  type="button"
                  className="su-sb-banner-link"
                  data-fk={`cal${month}-${k.session}`}
                  aria-label={t(`${B}sessionN`, { n: k.session })}
                  onClick={() => dispatch({ type: 'goto', session: k.session, fk: `cal${month}-${k.session}` })}
                >
                  {t(`${B}calSessionShort`, { n: k.session })}
                </button>
                {bad && <span className="su-sb-cal-bad">{t(`${B}tagConflict`)}</span>}
              </th>
              {days.map((d) => {
                if (Number(d.slice(5, 7)) !== month) return <td key={d} className="su-sb-day is-out" />
                const off = !ses.dates.includes(d)
                return (
                  <td key={d} className={`su-sb-day${off ? ' is-off' : ''}${bad && !off ? ' is-bad' : ''}`}>
                    <span className="su-sb-day-n">{dayOfMonth(d)}</span>
                    {off ? (
                      <span className="su-sb-day-off">{t(`${B}noCamp`)}</span>
                    ) : (
                      k.has && (
                        <>
                          {k.care.before && <span className="su-sb-bar is-care">{t(`${B}calBefore`, { time: hourLabel(h.careOpen) })}</span>}
                          {k.entries.map((e) => (
                            <span
                              key={`${e.id}-${e.start}`}
                              className={`su-sb-bar${k.badIds.has(e.id) ? ' is-bad' : ''}${e.start < h.lunchEnd && e.end > h.lunchStart ? ' is-full' : ''}`}
                            >
                              {hourLabel(e.start)} {short(e.id)}
                            </span>
                          ))}
                          {k.care.after && (
                            <span className="su-sb-bar is-care">
                              {/* With tiers, the chosen tier's own hours (3:30–4:30pm or 3:30–5:30pm). */}
                              {t(`${B}calAfter`, { time: tierOf(k) ? hourRange(h.campEnd, tierOf(k)!.end) : hourLabel(h.campEnd) })}
                            </span>
                          )}
                        </>
                      )
                    )}
                  </td>
                )
              })}
            </tr>
          )
        })
        return (
          <table key={`${year}-${month}`} className="su-sb-cal">
            <caption>{monthLabel(year, month)}</caption>
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">{t(`${B}calSession`)}</span></th>
                {[0, 1, 2, 3, 4].map((i) => (
                  <th key={i} scope="col">{weekdayShort(i)}</th>
                ))}
              </tr>
            </thead>
            <tbody>{rows}</tbody>
          </table>
        )
      })}
      <p className="as-note text-muted">{t(`${B}calNote`)}</p>
    </>
  )
}

/* -------------------------------------------------------------- estimate -- */

function EstimatePanel({
  sum,
  t,
  nSessions,
  sessionLink,
  canPrint,
  onPrint,
  riseText,
}: {
  sum: Summary
  t: TFunction
  nSessions: number
  sessionLink: (n: number) => string
  canPrint: boolean
  onPrint: () => void
  riseText?: string
}) {
  const why = !sum.nCamps
    ? t(`${B}printWhyEmpty`)
    : sum.conflicts
      ? t(`${B}printWhyConflicts`, { count: sum.conflicts })
      : t(`${B}printWhyReady`)
  const printBox = (
    <div className="su-sb-print">
      <button
        type="button"
        className={`btn ${canPrint ? 'primary' : 'ghost'} su-sb-print-btn`}
        data-fk="print"
        aria-describedby="su-sb-print-why"
        disabled={!canPrint}
        onClick={onPrint}
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9V3h12v6" />
          <path d="M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2" />
          <path d="M6 14h12v7H6z" />
        </svg>
        {t(`${B}print`)}
      </button>
      <p id="su-sb-print-why" className={`su-sb-print-why${sum.conflicts ? ' is-bad' : ''}`}>{why}</p>
    </div>
  )
  const line = (label: string, val: string, cond?: string) => (
    <div key={label}>
      <span className="text-muted">
        {label}
        {cond && <span className="su-sb-est-cond">{cond}</span>}
      </span>
      <strong>{val}</strong>
    </div>
  )
  return (
    <div className={`as-estimate${sum.conflicts ? ' su-sb-est-bad' : ''}`}>
      <p className="sr-only" role="status">{t(`${B}srStatus`, { count: sum.conflicts, total: money(sum.total) })}</p>
      <div className="as-estimate-kicker text-muted">{t(`${B}yourSummer`)}</div>
      {!sum.nCamps ? (
        <>
          <div className="as-estimate-row">{t(`${B}noCampsYet`)}</div>
          <div className="as-estimate-days text-muted">{t(`${B}addToSeeBill`)}</div>
          {printBox}
        </>
      ) : (
        <>
          <div className="as-estimate-row">
            {t(`${B}campsWeeks`, {
              camps: t(`${B}campsCount`, { count: sum.nCamps }),
              weeks: t(`${B}weeksOf`, { count: sum.nWeeks, total: nSessions }),
            })}
          </div>
          <div className="as-estimate-days text-muted">{t(`${B}campDays`, { count: sum.days })}</div>
          <div className="as-estimate-big">
            <span className="as-estimate-val">{money(sum.total)}</span>
            <span className="text-muted">{t(`${B}forSummer`)}</span>
          </div>
          {sum.conflicts > 0 && (
            <p className="su-sb-est-warn">
              <span className="su-sb-msg-tag">{t(`${B}tagConflict`)}</span>
              {t(`${B}stillCounts`, { count: sum.conflicts })}
            </p>
          )}
          {printBox}
          <div className="as-estimate-lines">
            {line(t(`${B}tuition`), money(sum.tuition))}
            {sum.care > 0 && line(t(`${B}care`), money(sum.care))}
            {sum.lunch > 0 && line(t(`${B}lunchLine`), money(sum.lunch))}
            {line(t(`${B}registrationOnce`), money(sum.registration), riseText)}
            {line(t(`${B}perCampDay`), money(Math.round(sum.perDay)))}
          </div>
          <div className="as-estimate-lines su-sb-est-weeks">
            {sum.weeks.filter((k) => k.has).map((k) => line(sessionLink(k.session), money(k.total)))}
          </div>
        </>
      )}
    </div>
  )
}

/* ------------------------------------------------------------ print sheet -- */

/**
 * The one-page printed plan. Mounted on <body> only while printing from this
 * card; the `su-sb-printing` class on <html> hides everything else on paper.
 * Fixed black-on-white colors (index.css), whatever the screen theme.
 */
function PrintSheet({
  sum,
  st,
  sb,
  t,
  sesDates,
  issueText,
  schoolName,
  slug,
  nSessions,
  lunchWords,
  riseText,
}: {
  sum: Summary
  st: State
  sb: NonNullable<SummerProgram['scheduleBuilder']>
  t: TFunction
  sesDates: (n: number) => string
  issueText: (i: Issue) => string
  schoolName: string
  slug: string
  nSessions: number
  lunchWords: LunchWords
  riseText?: string
}) {
  const { i18n } = useTranslation()
  const h = sb.hours
  const dir = document.documentElement.getAttribute('dir') ?? 'ltr'
  const sub = [
    sb.basis === 'age'
      ? st.plan.age == null
        ? t(`${B}sheetCamperAny`)
        : t(`${B}sheetCamperAge`, { age: st.plan.age })
      : st.plan.grade === null
        ? t(`${B}sheetCamperAny`)
        : t(`${B}sheetCamper`, { grade: gradeLong(t, st.plan.grade, sb.preKLabel) }),
    t(`${B}campsCount`, { count: sum.nCamps }),
    t(`${B}weeksOf`, { count: sum.nWeeks, total: nSessions }),
    t(`${B}campDays`, { count: sum.days }),
  ].join(' · ')
  const sumLine = (label: string, val: string, cls?: string, cond?: string) => (
    <tr key={label} className={cls}>
      <th scope="row">
        {label}
        {cond && <span className="su-sbp-cond">{cond}</span>}
      </th>
      <td className="su-sbp-num">{val}</td>
    </tr>
  )
  return createPortal(
    <div id="su-sb-print" className="su-sbp" dir={dir} lang={i18n.language}>
      <div className="su-sbp-head">
        <div>
          <p className="su-sbp-kicker">{t(`${B}sheetKicker`)}</p>
          <h1>{t(`${B}sheetTitle`, { school: schoolName, year: sb.season.year })}</h1>
          <p className="su-sbp-sub">{sub}</p>
        </div>
        <div className="su-sbp-total">
          <span>{t(`${B}sheetTotal`)}</span>
          <strong>{money(sum.total)}</strong>
        </div>
      </div>
      <table className="su-sbp-table">
        <thead>
          <tr>
            <th scope="col">{t(`${B}sheetColWeek`)}</th>
            <th scope="col">{t(`${B}sheetColCamps`)}</th>
            <th scope="col">{t(`${B}sheetColCare`)}</th>
            <th scope="col" className="su-sbp-num">{t(`${B}sheetColTotal`)}</th>
          </tr>
        </thead>
        <tbody>
          {sum.weeks.filter((k) => k.has).map((k) => {
            const ses = sb.season.sessions.find((s) => s.n === k.session)!
            const extras: string[] = []
            // Complete Care prints as one line only where the school publishes a combined
            // rate; otherwise each block prints with its own price (plan charlottechristianschedulebuilder).
            // The chosen tier's hours and price, or the one After Care block's.
            const tier = afterTierOf(sb.rates, k.care.after)
            const afterEnd = tier ? tier.end : h.careClose
            const afterPrice = tier ? tier.price : sb.rates.afterCare
            if (k.notes.some((n) => n.kind === 'completeCare'))
              extras.push(
                sb.careBundleName
                  ? t(`${B}sheetCompleteNamed`, { name: sb.careBundleName, before: hourRange(h.careOpen, h.campStart), after: hourRange(h.campEnd, afterEnd), price: money(k.careCost) })
                  : t(`${B}sheetComplete`, { before: hourRange(h.careOpen, h.campStart), after: hourRange(h.campEnd, afterEnd), price: money(k.careCost) }),
              )
            else {
              if (k.care.before) extras.push(t(`${B}sheetBefore`, { hours: hourRange(h.careOpen, h.campStart), price: money(sb.rates.beforeCare) }))
              if (k.care.after) extras.push(t(`${B}sheetAfter`, { hours: hourRange(h.campEnd, afterEnd), price: money(afterPrice) }))
            }
            if (k.lunchIncluded) extras.push(t(`${B}sheetLunchIncluded`))
            else if (k.bridgeCare) extras.push(t(`${B}sheetBridgeCare`, { hours: hourRange(h.lunchStart, h.lunchEnd) }))
            else if (k.lunchCost)
              extras.push(
                lunchWords.classic
                  ? t(`${B}sheetLunch`, { hours: hourRange(h.lunchStart, h.lunchEnd), price: money(k.lunchCost) })
                  : t(`${B}sheetLunchOption`, { label: lunchWords.label(k.care.lunch), hours: hourRange(h.lunchStart, h.lunchEnd), price: money(k.lunchCost) }),
              )
            const notes = k.notes.filter((n) => n.kind !== 'completeCare' && n.kind !== 'twoHalfDays' && n.kind !== 'bridgeCare')
            return (
              <tr key={k.session}>
                <th scope="row">
                  {t(`${B}sessionN`, { n: k.session })}
                  <span>
                    {sesDates(k.session)}
                    {ses.dates.length < 5 && <> · {t(`${B}daysCount`, { count: ses.dates.length })}</>}
                  </span>
                </th>
                <td>
                  {k.entries.map((e) => (
                    <div key={`${e.id}-${e.start}`} className="su-sbp-camp">
                      <strong>{e.camp.name}</strong>
                      <span>
                        {hourRange(e.start, e.end)} · {e.cont ? t(`${B}sheetContinues`, { n: e.home }) : money(e.camp.amount)}
                      </span>
                    </div>
                  ))}
                  {notes.length > 0 && <p className="su-sbp-note">{notes.map(issueText).join(' ')}</p>}
                </td>
                <td>
                  {extras.length
                    ? extras.map((x, i) => (
                        <span key={i} className="su-sbp-extra">{x}</span>
                      ))
                    : '—'}
                </td>
                <td className="su-sbp-num">{money(k.total)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <table className="su-sbp-sum">
        <tbody>
          {sumLine(t(`${B}tuition`), money(sum.tuition))}
          {sum.care > 0 && sumLine(t(`${B}care`), money(sum.care))}
          {sum.lunch > 0 && sumLine(t(`${B}lunchLine`), money(sum.lunch))}
          {sumLine(
            t(
              sb.registrationPer === 'unstated'
                ? `${B}sheetRegistrationSeason`
                : sb.registrationPer === 'camper'
                  ? `${B}sheetRegistrationCamper`
                  : `${B}sheetRegistration`,
            ),
            money(sum.registration),
            undefined,
            riseText,
          )}
          {sumLine(t(`${B}sheetGrand`), money(sum.total), 'is-total')}
          {sumLine(t(`${B}sheetPerDay`), money(Math.round(sum.perDay)))}
        </tbody>
      </table>
      <p className="su-sbp-foot">
        {sb.aside && (
          <>
            <strong>{sb.aside.title}</strong> <RichText text={sb.aside.text} />{' '}
          </>
        )}
        {t(`${B}sheetDisclaimer`, { school: schoolName, year: sb.season.year })}
      </p>
      <p className="su-sbp-foot">
        {t(`${B}sheetPrinted`, { date: longDate(new Date()), url: `charlotteschoolinsights.com/school/${slug}` })}
      </p>
    </div>,
    document.body,
  )
}
