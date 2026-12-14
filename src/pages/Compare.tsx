import { isolateFigures, keepSeasonsWhole, localizeMoneyText } from '../lib/format.ts'
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type Ref } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { topicLabel, metricLabel } from '../lib/labels.ts'
import {
  /* Every school on this page comes from `compareSchoolsFor(activeTopic)`,
     read once as `pickable`, not from the full roster. On every topic but a
     COMPARE_K8_TOPICS one that is exactly the COMPARABLE list: a PreK-8 school has
     no grades 9-12, so most rows have no referent and `0 / 8` on the Ivy row
     would read as a result rather than an absence (see `comparableSchools` in
     lib/manifest.ts). On a COMPARE_K8_TOPICS topic it adds the PreK-8 schools
     that hold it: Faith & Spiritual Life (plan `faithcompare`), and Summer
     Programs, After School and Financial Aid & Tuition (plan `k8compare`). A
     tuition row a school's grades cannot have renders "Ends at grade 8" or
     "Starts at grade 9" (`missingDivisions`), never N/A.

     `pickable` feeds all six uses (the slug allowlist, toggleSchool, the
     columns, the picker pills, and BOTH visible "N schools" counts), so the
     columns and the counts cannot drift apart. Do not re-import the unfiltered
     `schools` here. */
  compareSchoolsFor,
  compareDefaultSlugsFor,
  topicHolders,
  COMPARE_HOLDER_DEFAULT_TOPICS,
  missingDivisions,
  hasHighSchool,
  /* Topics likewise come from the COMPARABLE list: an area only PreK-8 schools
     research has no column to fill once they are excluded. See
     `comparableTopics` in lib/manifest.ts. */
  comparableTopics,
  topicBySlug,
  brandOf,
  metricsForTopic,
  schoolHasMetric,
} from '../lib/manifest.ts'
import { SchoolBadge } from '../components/SchoolBadge.tsx'
import { CellQual } from '../components/CellQual.tsx'
import { TopLayerTip } from '../components/TopLayerTip.tsx'
import { CompareSportsRows } from '../components/CompareSportsRows.tsx'
import { CompareArtsRows } from '../components/CompareArtsRows.tsx'
import { CompareCourseRows } from '../components/CompareCourseRows.tsx'
import { CompareClubsRows } from '../components/CompareClubsRows.tsx'
import { CompareSummerRows } from '../components/CompareSummerRows.tsx'
import { useDragPan } from '../lib/useDragPan.ts'
import { collegeSupportProgram } from '../data/collegeSupport.ts'
import { toCompare, toSchool, toHome, useNavigate } from '../lib/router.ts'
import {
  valueMetricsForTopic,
  loadMetricValuesOverlay,
  englishValueOf,
  isGapCell,
  ADMISSIONS_COMPARE_CYCLE,
  type ValueMetric,
  type CellQual as CellQualData,
} from '../data/metricValues.ts'
import { COMPARE_DEFAULT_TOPIC } from '../lib/metrics.ts'

type Props = { topic: string | null; schools: string[] }

/**
 * Topics with a computed "offered" group between Key stats and Research
 * coverage: Sports (CompareSportsRows) and the four matrices in
 * CompareMatrixRows.tsx. The coverage band renders whenever either a Key-stats
 * row or one of these groups precedes it.
 */
const COMPUTED_GROUP_TOPICS = new Set(['sports', 'the-arts', 'course-offerings', 'student-clubs', 'summer-programs'])
const hasComputedGroup = (topic: string | null) => topic != null && COMPUTED_GROUP_TOPICS.has(topic)

const SCORE_LINES = ['median', 'mean', 'mid50'] as const

/**
 * The score lines a row shows: a line that NO school in the row publishes is
 * dropped from every cell (no school publishes an ACT median, so the ACT row has
 * no Median line), so a column of dashes never stands in for a whole statistic.
 */
function scoreLinesFor(vm: ValueMetric) {
  const all = Object.values(vm.scores ?? {})
  return SCORE_LINES.filter((k) => all.some((sc) => sc[k] != null))
}

/**
 * A SAT / ACT cell: Median, Average and Middle 50% as labelled lines, a dash for
 * a line the school does not publish. The qual dot, if any, sits on the first
 * published line — the one `values[slug]` mirrors (check:scores).
 */
function ScoreStack({
  sc,
  lines,
  qual,
  school,
  metricKey,
}: {
  sc: NonNullable<ValueMetric['scores']>[string]
  lines: readonly (typeof SCORE_LINES)[number][]
  qual: CellQualData | undefined
  school: string
  metricKey: string
}) {
  const { t } = useTranslation()
  const first = SCORE_LINES.find((k) => sc[k] != null)
  return (
    <span className="score-stack">
      {lines.map((k) => {
        const fig = sc[k]
        return (
          <span key={k} className="score-line">
            <span className="score-label">{t(`compare.score.${k}`)}</span>
            {fig == null ? (
              <span className="score-fig score-none" title={t('compare.notAvailable')}>
                —
              </span>
            ) : qual && k === first ? (
              <CellQual
                value={localizeMoneyText(fig)}
                qual={qual}
                school={school}
                metricKey={metricKey}
                valueClassName="score-fig"
              />
            ) : (
              <span className="score-fig">{localizeMoneyText(fig)}</span>
            )}
          </span>
        )
      })}
    </span>
  )
}

/**
 * What an `ncAdmit` row's tooltips say for one school, read from its
 * ncAdmissions card — the same `latestTerm` the school-page card captions its
 * ledger with, and the same counts the cell's `admitted / applied` line shows.
 * A dashboard refresh therefore moves the tips' year with the card instead of
 * leaving a typed "Fall 2025" behind.
 */
function ncAdmitFor(vm: ValueMetric, slug: string) {
  const nc = collegeSupportProgram(slug)?.ncAdmissions
  const u = nc?.universities.find((x) => `nc-admit-${x.key}` === vm.key)
  if (!nc?.latestTerm || !u) return null
  return { term: nc.latestTerm, university: u.name, applied: u.applied, admitted: u.accepted, enrolled: u.enrolled }
}

/** The row-header tip. `check:ncrows` holds every school to one shared term,
    so the first selected school with a card speaks for the row. */
function ncAdmitTip(vm: ValueMetric, slugs: string[]): { term: string; university: string } | null {
  for (const slug of slugs) {
    const f = ncAdmitFor(vm, slug)
    if (f) return { term: f.term, university: f.university }
  }
  return null
}

/**
 * The sub-heading for a value-row group (plan `lscompare`). One literal `t()`
 * call per key, so a grep for the key finds its render site.
 */
function groupLabel(t: TFunction, group: NonNullable<ValueMetric['group']>): string {
  switch (group) {
    case 'academicSupport':
      return t('compare.groups.academicSupport')
    case 'testingEvaluation':
      return t('compare.groups.testingEvaluation')
    case 'therapy':
      return t('compare.groups.therapy')
    case 'wellnessHealth':
      return t('compare.groups.wellnessHealth')
    // Admissions (plan `admissionscompare`). The cycle year is data, the
    // heading chrome, so a new cycle never touches the catalogs.
    case 'keyDates':
      return t('compare.groups.keyDates', { cycle: isolateFigures(ADMISSIONS_COMPARE_CYCLE) })
    case 'applyCosts':
      return t('compare.groups.applyCosts')
    case 'admTesting':
      return t('compare.groups.admTesting')
    case 'visitReferences':
      return t('compare.groups.visitReferences')
    case 'priority':
      return t('compare.groups.priority')
  }
}

/** The entry year before ADMISSIONS_COMPARE_CYCLE ('2027–28' → '2026–27'). */
function priorCycle(cycle: string): string {
  const m = /^(\d{4})–(\d{2})$/.exec(cycle)
  if (!m) return cycle
  const start = Number(m[1]) - 1
  return `${start}–${String((start + 1) % 100).padStart(2, '0')}`
}

function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}

/* Numeric reading of a display value ("17" -> 17, "6:00 PM" -> 6, null -> null)
   used only to pick the row's standout cell. */
function numericOf(v: string | null | undefined, ratio = false): number | null {
  if (v == null) return null
  // A ratio ("28:1", "~47:1") compares on its LEFT side. Stripping the colon
  // instead would concatenate the digits — "28:1" reads 281, which happens to
  // order correctly only while every value is two digits over 1, and would rank
  // "~100:1" (1001) as lighter than "~23:1" (231).
  const text = ratio ? (v.split(':')[0] ?? v) : v
  const n = parseFloat(text.replace(/[^0-9.-]/g, ''))
  if (!Number.isFinite(n)) return null
  // A magnitude suffix on the leading figure ("$477K" beside "$9.4M") scales
  // it, so a thousands figure is not ranked as 477 against 9.4 (plan
  // `k8compare`, Charlotte Prep's aid total). Only a suffix directly after the
  // first number counts.
  const mag = /^[^0-9]*\d[\d.,]*\s*([KMB])\b/.exec(text)?.[1]
  return mag ? n * ({ K: 1e3, M: 1e6, B: 1e9 } as const)[mag as 'K' | 'M' | 'B'] : n
}

/* "7:00 AM" -> 420 (minutes past midnight). Returns null on anything that is
   not a 12-hour clock reading, so a malformed value drops out of the ranking
   rather than scoring zero and winning a lowerIsBetter row. */
function minutesOf(clock: string): number | null {
  const m = /^\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)\s*$/i.exec(clock)
  if (!m) return null
  const h = Number(m[1])
  const min = m[2] ? Number(m[2]) : 0
  if (h < 1 || h > 12 || min > 59) return null
  const pm = m[3].toUpperCase() === 'PM'
  // 12 AM is midnight (0) and 12 PM is noon (720) — the one hour where the
  // printed number is not the number of hours elapsed.
  const h24 = h === 12 ? (pm ? 12 : 0) : pm ? h + 12 : h
  return h24 * 60 + min
}

/* Length in minutes of a clock RANGE ("7:00 AM–6:00 PM" -> 660), used to rank a
   `compareAs: 'span'` row on duration rather than on either endpoint.

   Split on the en-dash the data uses; a hyphen is accepted too so a future
   value typed with one still ranks instead of silently dropping out. */
function spanMinutesOf(v: string | null | undefined): number | null {
  if (v == null) return null
  const parts = v.split(/[–—-]/)
  if (parts.length !== 2) return null
  const start = minutesOf(parts[0])
  const end = minutesOf(parts[1])
  if (start == null || end == null) return null
  const len = end - start
  return len > 0 ? len : null
}

/* Total of a COMPOUND count ("23 AP + 18 IB" -> 41, "28 AP" -> 28). Sums every
   number in the string, so a single-component value still ranks. */
function sumOf(v: string | null | undefined): number | null {
  if (v == null) return null
  const nums = v.match(/\d+(?:\.\d+)?/g)
  if (!nums) return null
  return nums.reduce((a, n) => a + Number(n), 0)
}

/* Quotient of "43 / 68" -> 0.632. Returns null on a zero or missing
   denominator rather than Infinity/NaN, which would sort as a bogus winner. */
function fractionOf(v: string | null | undefined): number | null {
  if (v == null) return null
  const m = /(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/.exec(v)
  if (!m) return null
  const den = Number(m[2])
  return den > 0 ? Number(m[1]) / den : null
}

/**
 * The chrome key for a null cell on a row this school's grades cannot have
 * (plan `k8compare`): `endsAtGrade8` when the row needs an Upper School the
 * school lacks, `startsAtGrade9` when it needs a Lower or Middle School. Null
 * when the row needs nothing the school lacks, so the cell stays N/A.
 */
function spanNaKey(
  slug: string,
  needs: ValueMetric['needsDivisions'],
): 'endsAtGrade8' | 'startsAtGrade9' | 'noTk' | null {
  const missing = missingDivisions(slug, needs)
  if (missing.length === 0) return null
  // Precedence upper → lower/middle → tk: a school that starts at grade 9 also
  // lacks `tk`, and reads "Starts at grade 9" (plan `admissionscompare`).
  if (missing.includes('upper')) return 'endsAtGrade8'
  if (missing.includes('lower') || missing.includes('middle')) return 'startsAtGrade9'
  return 'noTk'
}

/* The two ends of a numeric range, in comparable units.

   Grade bands and ages are mixed in the same column — "4–18" is in years while
   "JK–Grade 12" is in grades — so grade tokens are mapped onto the age a child
   in that grade turns. Without this the two kinds cannot be ranked against each
   other at all, which is why the old reading scored "JK–Grade 12" as 12 and
   "4–18" as 418. */
function agePointOf(part: string): number | null {
  const t = part.trim()
  // Named early-years bands, in the spellings the data actually uses.
  if (/^(age\s*)?2$/i.test(t)) return 2
  if (/\bps\b|preschool/i.test(t)) return 3 // preschool, ~3
  if (/\bpk\b/i.test(t)) return 4 // pre-K — the existing pre-?k misses "PK"
  if (/\b(tk|jrk|jk|pre-?k)\b/i.test(t)) return 4
  if (/\bk(indergarten)?\b/i.test(t) && !/grade/i.test(t)) return 5
  const g = /\b(?:gr(?:ade)?\.?\s*)(\d{1,2})\b/i.exec(t)
  if (g) return Number(g[1]) + 5 // a Grade 12 student is ~17–18
  const plain = /(\d{1,2}(?:\.\d)?)/.exec(t)
  return plain ? Number(plain[1]) : null
}

function rangeEndsOf(v: string | null | undefined): [number, number] | null {
  if (v == null) return null
  const parts = v.split(/[–—]|(?<=\d)\s*-\s*(?=\d)/)
  if (parts.length !== 2) return null
  const a = agePointOf(parts[0])
  const b = agePointOf(parts[1])
  if (a == null || b == null) return null
  return [a, b]
}

/**
 * The number the leader tint ranks this cell on.
 *
 * A `compareAs` row reads the ENGLISH source rather than the rendered cell: the
 * display string is translated prose whose shape is not stable across locales
 * (the wrap-around row alone ships `7:00 AM`, `7:00 a.m.` and `7:00 صباحًا`), so
 * parsing what the reader sees would rank correctly in English and arbitrarily
 * everywhere else. Plain rows keep reading `vm.values`, which is already the
 * localized-or-English string and holds a bare number either way.
 *
 * `range-start` is negated so that EARLIER wins under the same `Math.max` the
 * caller applies to every other row — the row's own flag, not a caller branch.
 */
function rankValueOf(vm: ValueMetric, slug: string): number | null {
  if (!vm.compareAs) return numericOf(vm.values[slug], vm.lowerIsBetter)
  const en = englishValueOf(vm.key, slug)
  switch (vm.compareAs) {
    case 'span':
      return spanMinutesOf(en)
    case 'sum':
      return sumOf(en)
    case 'fraction':
      return fractionOf(en)
    case 'range-width': {
      const ends = rangeEndsOf(en)
      return ends ? ends[1] - ends[0] : null
    }
    case 'range-start': {
      const ends = rangeEndsOf(en)
      return ends ? -ends[0] : null
    }
    case 'range-mid': {
      const ends = rangeEndsOf(en)
      if (ends) return (ends[0] + ends[1]) / 2
      // A plain count in a range-mid row ("77") is not a range — rank it as-is
      // so it still competes against the school that published a band.
      return numericOf(en)
    }
    case 'included':
      return en == null ? null : (INCLUDED_RANK[en] ?? null)
  }
}

/**
 * `compareAs: 'included'` (plan `lscompare`): a service that comes with
 * tuition outranks one billed beyond it. Every other value is unranked.
 */
const INCLUDED_RANK: Record<string, number> = { Included: 1, 'None listed': 1, 'Extra fee': 0, Yes: 0 }

/**
 * The Compare table's header row — the active topic in the corner and one
 * badge-and-name cell per school. Rendered TWICE: once as the real `<thead>`,
 * and once in the pinned copy that stays under the site nav while the table
 * scrolls (see `.compare-pin` in index.css for why the real thead's own sticky
 * is inert). One component for both so the two copies cannot drift.
 *
 * `pinned` takes the copy's links out of the tab order; its wrapper is
 * aria-hidden, so screen readers and keyboard users get the real thead only,
 * while a mouse or touch click on a pinned school name still opens its page.
 */
function CompareHead({
  cols,
  activeTopic,
  pinned = false,
  theadRef,
}: {
  cols: { slug: string; name: string }[]
  activeTopic: string | null
  pinned?: boolean
  theadRef?: Ref<HTMLTableSectionElement>
}) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <thead ref={theadRef}>
      <tr>
        <th className="corner" scope="col">
          <span className="corner-label">{topicLabel(t, activeTopic ?? '', topicBySlug(activeTopic ?? '')?.name ?? '')}</span>
          <span className="corner-sub">{t('compare.researchMetric')}</span>
        </th>
        {cols.map((s) => (
          <th
            key={s.slug}
            scope="col"
            className="col-school"
            style={{ ['--brand' as string]: brandOf(s.slug).color }}
          >
            <a
              href={toSchool(s.slug)}
              onClick={(e) => { e.preventDefault(); navigate(toSchool(s.slug)) }}
              className="col-school-link"
              tabIndex={pinned ? -1 : undefined}
            >
              <SchoolBadge slug={s.slug} name={s.name} size={40} />
              <span className="col-school-name">{s.name}</span>
            </a>
          </th>
        ))}
      </tr>
    </thead>
  )
}

export function Compare({ topic, schools }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage ?? 'en'
  // Warm the stat-tile overlay; a re-render follows when it lands, and English
  // stands in until then.
  const [, setOverlayReady] = useState(0)
  useEffect(() => {
    let alive = true
    void loadMetricValuesOverlay(lang).then(() => alive && setOverlayReady((n) => n + 1))
    return () => {
      alive = false
    }
  }, [lang])
  const navigate = useNavigate()
  /* With no ?topic= in the URL, open on COMPARE_DEFAULT_TOPIC rather than the
     first topic in reading order — see that constant for why the two differ.
     It still falls back to the first comparable topic if the named default is
     ever absent, so a mis-set constant degrades rather than blanking the page.
     A ?topic= that is not comparable (e.g. high-school-placement, held only by
     PreK-8 schools) falls back to the default the same way an unknown slug does,
     so an old or shared link never renders an all-"n/a" table. */
  const isComparable = (slug: string) => comparableTopics.some((x) => x.slug === slug)
  const defaultTopic = isComparable(COMPARE_DEFAULT_TOPIC)
    ? COMPARE_DEFAULT_TOPIC
    : comparableTopics[0]?.slug ?? null
  const activeTopic = topic && isComparable(topic) ? topic : defaultTopic

  /* `schools` is [] both when the URL carries no ?schools= at all and when the
     reader has toggled every pill off. Only the FIRST should fall back to the
     default — re-applying it on a deliberate deselection would make the pills
     feel broken. toggleSchool() below always navigates with an explicit
     (possibly empty) selection, so `cleared` tells the two apart. */
  const [cleared, setCleared] = useState(false)
  /* The schools this topic offers, and its default selection. The picker adds
     the PreK-8 schools that hold a COMPARE_K8_TOPICS topic (plans
     `faithcompare`, `k8compare`, `admissionscompare`); the default is the
     general one on every topic but a holder-default one (Faith & Spiritual
     Life, Learning Support), which opens on the schools that hold it.
     Admissions opens on the general default, like College Support. */
  const pickable = compareSchoolsFor(activeTopic)
  const topicDefault = compareDefaultSlugsFor(activeTopic)
  const wanted = cleared ? [] : schools.length ? schools : topicDefault
  // Keep selection to known slugs, preserving manifest order for stable columns.
  const inPickable = (list: string[]) => pickable.map((s) => s.slug).filter((slug) => list.includes(slug))
  const named = inPickable(wanted)
  /* A link naming only schools this topic does not offer (Charlotte Prep on
     Faith, Trinity on Sports) falls back to the topic's default rather than
     the "select at least one school" message. A deliberate deselection
     (`cleared`) still shows the message. */
  const selected = named.length === 0 && !cleared && schools.length > 0 ? inPickable(topicDefault) : named

  /* Switching topic: an untouched selection (still this topic's default)
     lands on the next topic's default. A selection the reader changed is
     carried, minus schools the next topic does not offer. Entering a
     holder-default topic with no holder left would show an all-"N/A" table,
     so it lands on that topic's default instead, as does an empty carry. */
  const setTopic = (next: string) => {
    const sameAsDefault =
      selected.length === topicDefault.length && selected.every((s) => topicDefault.includes(s))
    const nextDefault = compareDefaultSlugsFor(next)
    // Every branch below navigates with a non-empty selection.
    setCleared(false)
    if (sameAsDefault) {
      navigate(toCompare(next, nextDefault))
      return
    }
    const nextOffered = new Set(compareSchoolsFor(next).map((s) => s.slug))
    const carried = selected.filter((s) => nextOffered.has(s))
    const holders = new Set(topicHolders(next).map((s) => s.slug))
    const noHolder = COMPARE_HOLDER_DEFAULT_TOPICS.has(next) && !carried.some((s) => holders.has(s))
    navigate(toCompare(next, carried.length === 0 || noHolder ? nextDefault : carried))
  }
  const toggleSchool = (slug: string) => {
    const set = new Set(selected)
    if (set.has(slug)) set.delete(slug)
    else set.add(slug)
    const next = pickable.map((s) => s.slug).filter((s) => set.has(s))
    setCleared(next.length === 0)
    navigate(toCompare(activeTopic, next))
  }

  /* Compare leads with College Support (the topic the page opens on — see
     COMPARE_DEFAULT_TOPIC), so the leftmost pill is the one already active on
     arrival. Done HERE and not in TOPIC_ORDER: that array is the reading order
     of a school DOSSIER, where School at a Glance and Admissions lead deliberately, and reordering it
     would move College Support to the top of all eleven school pages and of the
     home topic grid. */
  const compareTopics = [
    ...comparableTopics.filter((x) => x.slug === COMPARE_DEFAULT_TOPIC),
    ...comparableTopics.filter((x) => x.slug !== COMPARE_DEFAULT_TOPIC),
  ]

  const metrics = activeTopic ? metricsForTopic(activeTopic) : []
  const valueMetrics = activeTopic ? valueMetricsForTopic(activeTopic, lang) : []
  const cols = pickable.filter((s) => selected.includes(s.slug))

  /* The pinned header copy. Vertical pinning is native `position: sticky` on
     .compare-pin; the effects below only measure the nav, copy the real
     header's column widths, mirror the table's sideways scroll, and decide
     when the copy is visible. */
  const wrapRef = useRef<HTMLDivElement>(null)
  const realTheadRef = useRef<HTMLTableSectionElement>(null)
  const pinScrollRef = useRef<HTMLDivElement>(null)
  const [navH, setNavH] = useState(0)
  const [colWidths, setColWidths] = useState<number[]>([])
  const [tableW, setTableW] = useState<number | undefined>(undefined)
  const [pinShown, setPinShown] = useState(false)
  const colKey = `${activeTopic}|${cols.map((s) => s.slug).join(',')}`
  const hasCols = cols.length > 0

  // The nav's height varies by viewport and locale, so it is measured, never assumed.
  useEffect(() => {
    const nav = document.querySelector('.topnav')
    if (!nav) return
    const measure = () => setNavH(nav.getBoundingClientRect().height)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(nav)
    return () => ro.disconnect()
  }, [])

  /* Column widths come from the real header, re-measured whenever the table
     reflows (font swap, locale, selection, window size). Fractional widths via
     getBoundingClientRect — offsetWidth rounds, and the rounding accumulates
     into a visible drift across eleven columns. */
  useEffect(() => {
    const thead = realTheadRef.current
    const table = thead?.parentElement
    if (!thead || !table) return
    const measure = () => {
      const cells = Array.from(thead.rows[0]?.cells ?? [])
      setColWidths(cells.map((c) => c.getBoundingClientRect().width))
      setTableW(table.getBoundingClientRect().width)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(table)
    return () => ro.disconnect()
  }, [colKey, hasCols])

  // Sideways scroll: the copy is its own (overflow: hidden) scroll container,
  // so mirroring scrollLeft keeps .corner's left-sticky working inside it.
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const sync = () => {
      if (pinScrollRef.current) pinScrollRef.current.scrollLeft = wrap.scrollLeft
    }
    wrap.addEventListener('scroll', sync, { passive: true })
    return () => wrap.removeEventListener('scroll', sync)
  }, [hasCols])

  // Click-and-drag sideways panning (mouse only); the pinned copy follows via sync above.
  useDragPan(wrapRef, hasCols)

  /* Show the copy once the real header has passed under the nav, and hide it
     again before it would hang past the last row over the footnote. */
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const thead = realTheadRef.current
      const table = thead?.parentElement
      if (!thead || !table) {
        setPinShown(false)
        return
      }
      const headBottom = thead.getBoundingClientRect().bottom
      const tableBottom = table.getBoundingClientRect().bottom
      // The copy's own height — on phones it is the compact row, shorter than the real one.
      const pinH = pinScrollRef.current?.offsetHeight || thead.offsetHeight
      setPinShown(headBottom <= navH && tableBottom > navH + pinH)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [navH, colKey, hasCols])

  // The copy may have been hidden while the table scrolled sideways.
  useLayoutEffect(() => {
    if (pinShown && pinScrollRef.current && wrapRef.current) {
      pinScrollRef.current.scrollLeft = wrapRef.current.scrollLeft
    }
  }, [pinShown, colWidths, tableW])

  return (
    <div className="page compare-page">
      <a className="back" href={toHome()} onClick={(e) => { e.preventDefault(); navigate(toHome()) }}>
        {t('compare.backHome')}
      </a>
      <h1 className="compare-title">{t('compare.title')}</h1>
      <p className="compare-sub">{t('compare.sub', { count: pickable.length })}</p>

      <div className="controls">
        <fieldset className="control">
          <legend>{t('compare.topicLegend')}</legend>
          <div className="pill-row">
            {compareTopics.map((topic) => (
              <button
                key={topic.slug}
                type="button"
                className={`pill ${topic.slug === activeTopic ? 'on' : ''}`}
                aria-pressed={topic.slug === activeTopic}
                onClick={() => setTopic(topic.slug)}
              >
                {topicLabel(t, topic.slug, topic.name)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="control">
          <legend>{t('compare.schoolsLegend', { selected: selected.length, total: pickable.length })}</legend>
          <div className="pill-row">
            {pickable.map((s) => {
              const on = selected.includes(s.slug)
              return (
                <button
                  key={s.slug}
                  type="button"
                  className={`pill school ${on ? 'on' : ''}`}
                  aria-pressed={on}
                  onClick={() => toggleSchool(s.slug)}
                  style={{ ['--brand' as string]: brandOf(s.slug).color }}
                >
                  <span className="dot" /> {s.name}
                </button>
              )
            })}
          </div>
          <p className="control-hint">{t('compare.schoolsHint')}</p>
        </fieldset>
      </div>

      {cols.length === 0 ? (
        <p className="empty">{t('compare.empty')}</p>
      ) : (
        <div className="table-frame">
          <div className="compare-pin" style={{ top: navH }} aria-hidden="true">
            <div className={`compare-pin-inner${pinShown ? ' on' : ''}`} ref={pinScrollRef}>
              <table className="compare compare-pin-table" style={{ width: tableW }}>
                <colgroup>
                  {colWidths.map((w, i) => <col key={i} style={{ width: w }} />)}
                </colgroup>
                <CompareHead cols={cols} activeTopic={activeTopic} pinned />
              </table>
            </div>
          </div>
          <div className="table-wrap compare-pan" ref={wrapRef} role="region" aria-label={t('compare.tableAria')} tabIndex={0}>
            <table className="compare">
              <CompareHead cols={cols} activeTopic={activeTopic} theadRef={realTheadRef} />
              {valueMetrics.length > 0 && (
                <tbody>
                  {/* A topic whose first row has a group opens on that group's
                      heading instead (Admissions opens on Key dates, plan
                      `admissionscompare`); every other topic is unchanged. */}
                  {valueMetrics[0]?.group == null && (
                    <tr className="group-row">
                      <td className="group-label" colSpan={cols.length + 1}><span className="group-label-text">{t('compare.keyStats')}</span></td>
                    </tr>
                  )}
                  {valueMetrics.map((vm, vmIndex) => {
                    // Highlight the best value only when there's a real spread.
                    // `noLead` rows opt out entirely — on a cost row the highest
                    // value is the worst one, so tinting it would read as a win —
                    // and `lowerIsBetter` rows invert which end wins.
                    //
                    // A `compareAs: 'span'` row ranks on the DURATION of a clock
                    // range, read from the English source rather than the cell
                    // being rendered: the localized string spells its meridiem
                    // differently per language (`a.m.` in French, `صباحًا` in
                    // Arabic), so parsing what the reader sees would rank the row
                    // correctly in English and arbitrarily elsewhere.
                    // A PreK-8 column (on a COMPARE_K8_TOPICS topic) is shown but never
                    // tinted (plan `k8compare`): the tint ranks the high-school peers
                    // the row was written for, as the accepted design draws it.
                    const nums = cols.map((s) => (hasHighSchool(s.slug) ? rankValueOf(vm, s.slug) : null))
                    const present = nums.filter((n): n is number => n != null)
                    const best =
                      !vm.noLead && cols.length > 1 && present.length > 1 && Math.min(...present) !== Math.max(...present)
                        ? (vm.lowerIsBetter ? Math.min(...present) : Math.max(...present))
                        : null
                    const tip = vm.rowTip === 'ncAdmit' ? ncAdmitTip(vm, cols.map((s) => s.slug)) : null
                    // A sub-heading wherever the row's group changes (plan `lscompare`).
                    // A topic whose rows carry no group renders no extra row.
                    const groupStarts = vm.group != null && vm.group !== valueMetrics[vmIndex - 1]?.group
                    return (
                      <Fragment key={vm.key}>
                      {groupStarts && (
                        <tr className="group-row">
                          <td className="group-label" colSpan={cols.length + 1}><span className="group-label-text">{groupLabel(t, vm.group!)}</span></td>
                        </tr>
                      )}
                      <tr className="value-row">
                        <th scope="row" className="row-metric">
                          {tip ? (
                            <TopLayerTip
                              idPrefix={`rowtip-${vm.key}`}
                              className="qual row-tip"
                              trigger={
                                <>
                                  {/* The year sits in the label, composed from the cards'
                                      latestTerm like the tips, so it is never typed. */}
                                  <span className="row-metric-label">
                                    {t('compare.ncAdmitLabel', tip)}
                                    <span className="qual-dot" aria-hidden="true" />
                                  </span>
                                </>
                              }
                            >
                              <span className="tip-kind">{t('compare.ncAdmitTipKind', tip)}</span>
                              <span className="tip-body">{t('compare.ncAdmitTip', tip)}</span>
                            </TopLayerTip>
                          ) : vm.rowTip === 'cup' ? (
                            <TopLayerTip
                              idPrefix={`rowtip-${vm.key}`}
                              className="qual row-tip"
                              trigger={
                                <>
                                  <span className="row-metric-label">
                                    {keepSeasonsWhole(isolateFigures(vm.label))}
                                    <span className="qual-dot" aria-hidden="true" />
                                  </span>
                                </>
                              }
                            >
                              <span className="tip-kind">{t('compare.cupTipKind')}</span>
                              <span className="tip-body">{t('sports.cup.what1')}</span>
                              <span className="tip-body">{t('sports.cup.what3')}</span>
                            </TopLayerTip>
                          ) : (
                            <span className="row-metric-label">{isolateFigures(vm.label)}</span>
                          )}
                          {vm.note && <span className="row-metric-note">{isolateFigures(vm.note)}</span>}
                        </th>
                        {cols.map((s, i) => {
                          const v = vm.values[s.slug] ?? null
                          const sub = vm.subs?.[s.slug] ?? null
                          const lead = best != null && nums[i] === best
                          const cellTip = tip && v != null ? ncAdmitFor(vm, s.slug) : null
                          // A gap marker ("Not stated", "None published") is drawn as the
                          // dashed chip, never in the brand face (plan `faithcompare`).
                          const gap = v != null && isGapCell(vm.key, s.slug)
                          const spanNa = v == null ? spanNaKey(s.slug, vm.needsDivisions) : null
                          return (
                            <td
                              key={s.slug}
                              className={v != null ? `cell val${lead ? ' lead' : ''}${vm.textValues ? ' val-text' : ''}${gap ? ' gap' : ''}` : spanNa ? 'cell span-na' : 'cell no'}
                              style={{ ['--brand' as string]: brandOf(s.slug).color }}
                            >
                              {v != null ? (
                                <>
                                  {cellTip ? (
                                    <TopLayerTip
                                      idPrefix={`celltip-${vm.key}`}
                                      className="qual"
                                      ariaLabel={t('compare.qualAria', { value: localizeMoneyText(v), school: s.name })}
                                      trigger={
                                        <>
                                          <span className="mark-val">{localizeMoneyText(v)}</span>
                                          <span className="qual-dot" aria-hidden="true" />
                                        </>
                                      }
                                    >
                                      <span className="tip-kind">{t('compare.ncAdmitCellKind', cellTip)}</span>
                                      {/* Admitted first, matching the `admitted / applied` figure printed under the rate. */}
                                      <span className="tip-body">
                                        {t('compare.ncAdmitCellAdmitted', {
                                          ...cellTip,
                                          admitted: localizeMoneyText(cellTip.admitted),
                                          school: s.name,
                                        })}
                                      </span>
                                      <span className="tip-body">
                                        {t('compare.ncAdmitCellApplied', {
                                          ...cellTip,
                                          applied: localizeMoneyText(cellTip.applied),
                                          school: s.name,
                                        })}
                                      </span>
                                      {/* Enrolled (plan `ncenrolled`): a count only, and left out
                                          when the dashboard shows none ('—'), so the tip never
                                          prints a dash or a zero. The cell's value and its
                                          `admitted / applied` line do not change. */}
                                      {cellTip.enrolled && cellTip.enrolled !== '—' && (
                                        <span className="tip-body">
                                          {t('compare.ncAdmitCellEnrolled', {
                                            ...cellTip,
                                            enrolled: localizeMoneyText(cellTip.enrolled),
                                            school: s.name,
                                          })}
                                        </span>
                                      )}
                                    </TopLayerTip>
                                  ) : vm.scores?.[s.slug] ? (
                                    <ScoreStack
                                      sc={vm.scores[s.slug]}
                                      lines={scoreLinesFor(vm)}
                                      qual={vm.quals?.[s.slug]}
                                      school={s.name}
                                      metricKey={vm.key}
                                    />
                                  ) : vm.quals?.[s.slug] ? (
                                    <CellQual
                                      value={localizeMoneyText(v)}
                                      qual={vm.quals[s.slug]}
                                      school={s.name}
                                      metricKey={vm.key}
                                      valueClassName={gap ? 'mark-gap' : undefined}
                                    />
                                  ) : (
                                    <span className={gap ? 'mark-gap' : 'mark-val'}>{localizeMoneyText(v)}</span>
                                  )}
                                  {sub && <span className="mark-sub">{localizeMoneyText(sub)}</span>}
                                  {/* NC admit rows: the Enrolled count on its own labelled line
                                      under `admitted / applied` (user, 2026-12-03, plan
                                      `ncenrolled`), so it is never read as a third number in the
                                      fraction. A blank dashboard cell is '—', never 0. Read from
                                      the card, like the tip. */}
                                  {cellTip?.enrolled && (
                                    <span className="mark-sub mark-sub-enrolled">
                                      {t('compare.ncAdmitCellEnrolledLine', {
                                        enrolled: localizeMoneyText(cellTip.enrolled),
                                      })}
                                    </span>
                                  )}
                                </>
                              ) : spanNa ? (
                                /* A row this school's grades cannot have (plan `k8compare`):
                                   a fact about the school, so neither N/A ("not researched
                                   yet") nor the dashed NOT STATED chip. Derived from the
                                   row's `needsDivisions` and the brand flags, never typed. */
                                <span className="mark-span-na" title={t(`compare.${spanNa}Tip`, { school: s.name })}>
                                  {t(`compare.${spanNa}`)}
                                </span>
                              ) : (
                                <span className="mark-na" title={t('compare.notAvailable')}>{t('compare.na')}</span>
                              )}
                            </td>
                          )
                        })}
                      </tr>
                      </Fragment>
                    )
                  })}
                </tbody>
              )}
              {/* Computed from each school's Sports Offered card, not VALUE_METRICS
                  (see lib/sportsMatrix.ts). Sits between Key stats and Research coverage. */}
              {activeTopic === 'sports' && <CompareSportsRows cols={cols} />}
              {/* The four "offered" matrices (plan `comparerows`), same slot. */}
              {activeTopic === 'the-arts' && <CompareArtsRows cols={cols} />}
              {activeTopic === 'course-offerings' && <CompareCourseRows cols={cols} />}
              {activeTopic === 'student-clubs' && <CompareClubsRows cols={cols} />}
              {activeTopic === 'summer-programs' && <CompareSummerRows cols={cols} />}
              <tbody>
                {(valueMetrics.length > 0 || hasComputedGroup(activeTopic)) && (
                  <tr className="group-row">
                    <td className="group-label" colSpan={cols.length + 1}><span className="group-label-text">{t('compare.researchCoverage')}</span></td>
                  </tr>
                )}
                {metrics.map((m) => (
                  <tr key={m.metric.key}>
                    <th scope="row" className="row-metric">
                      <span className="row-metric-label">{metricLabel(t, m.metric.key, m.metric.label, activeTopic!)}</span>
                      <span className="row-metric-cov">{t('compare.coverage', { count: cols.filter((s) => m.schools.has(s.slug)).length, total: cols.length })}</span>
                    </th>
                    {cols.map((s) => {
                      const has = schoolHasMetric(activeTopic!, s.slug, m.metric.key)
                      return (
                        <td key={s.slug} className={has ? 'cell yes' : 'cell no'}>
                          {has ? (
                            <span className="mark-check" title={t('compare.researched')}><CheckIcon /></span>
                          ) : (
                            <span className="mark-na" title={t('compare.notAvailable')}>{t('compare.na')}</span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {cols.length > 0 && (
        <p className="table-note">
          <span className="mark-check"><CheckIcon /></span> {t('compare.footnote')}{' '}
          <span className="mark-na">{t('compare.na')}</span> {t('compare.footnoteRest')}
        </p>
      )}
      {/* The Learning Support key (plan `lscompare`): what each cell word means,
          and what the tint on the service rows does and does not say. */}
      {cols.length > 0 && activeTopic === 'learning-support' && (
        <p className="table-note">
          <Trans
            i18nKey="compare.lsKeyCodes"
            components={{ b: <strong />, gap: <span className="mark-gap" /> }}
          />{' '}
          <Trans i18nKey="compare.lsKeyTint" components={{ b: <strong /> }} />
        </p>
      )}
      {/* The Admissions key (plan `admissionscompare`): what Not stated means,
          which cycle the dates describe, and the two acronyms the cells use. */}
      {cols.length > 0 && activeTopic === 'admissions' && (
        <p className="table-note">
          <Trans
            i18nKey="compare.admKeyGap"
            values={{
              cycle: isolateFigures(ADMISSIONS_COMPARE_CYCLE),
              prior: isolateFigures(priorCycle(ADMISSIONS_COMPARE_CYCLE)),
            }}
            components={{ b: <strong />, gap: <span className="mark-gap" /> }}
          />{' '}
          <Trans i18nKey="compare.admKeyTerms" components={{ b: <strong /> }} />
        </p>
      )}
      {/* Only when a visible Key-stats cell rendered "Ends at grade 8" or
          "Starts at grade 9" (plan `k8compare`). */}
      {valueMetrics.some((vm) =>
        cols.some((s) => {
          if ((vm.values[s.slug] ?? null) != null) return false
          const k = spanNaKey(s.slug, vm.needsDivisions)
          return k === 'endsAtGrade8' || k === 'startsAtGrade9'
        }),
      ) && <p className="table-note">{t('compare.footnoteDivisions')}</p>}
      {/* Only when a visible cell rendered "No TK" (plan `admissionscompare`). */}
      {valueMetrics.some((vm) =>
        cols.some((s) => (vm.values[s.slug] ?? null) == null && spanNaKey(s.slug, vm.needsDivisions) === 'noTk'),
      ) && <p className="table-note">{t('compare.footnoteNoTk')}</p>}
    </div>
  )
}
