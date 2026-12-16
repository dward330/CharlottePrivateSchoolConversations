// The "High School Placement" research area — the expanded bodies of the four
// cards a PreK-8 school shows in place of College Support (see
// data/highSchoolPlacement.ts for the data and the card contract).
//
// Recreates the design's "High School Placement Section Redesign" using the
// app's own tokens (src/index.css). Each exported *Body component is the inside
// of one card; SchoolDetail owns the <details> shell, so these render only
// content.
//
// A STRUCTURAL SIBLING OF CollegeSupport.tsx, deliberately. It reuses that
// component's own `VerdictBody` unchanged for the fourth card, and its `.cs-*`
// styles throughout, so the two areas read as the same system rather than as a
// new invention. The `.hsp-*` classes are only for what genuinely has no
// College Support analogue: the denominator-bearing stat tile, the per-class
// placement table, and the destination index with its cross-links.
//
// NO COMPARE AFFORDANCE ANYWHERE. PreK-8 schools are excluded from the Compare
// page (except on Faith & Spiritual Life, plan `faithcompare`), and this area is
// never on it, so nothing here links to it or borrows its column treatment.
//
// The three things this area does that College Support does not:
//
//   1. Every percentage renders BESIDE ITS DENOMINATOR, in a slot of its own.
//      These are small cells — one student moves a 41-graduate rate by 2.4
//      points — so a bare percentage is not publishable. A figure with no
//      published denominator gets an explicit NO DENOM. chip, never a blank.
//   2. The multi-year aggregate is styled as a DIFFERENT KIND OF STATEMENT from
//      the per-class rows: dashed rather than solid, with no expandable detail,
//      because the school publishes no denominator and no series behind it. It
//      reads as the unverifiable aggregate it is, beside verifiable classes.
//   3. Destinations that have their own dossier in this app CROSS-LINK to it —
//      the app's first school-to-school link. Matched by SLUG against the
//      roster, never by name: a render-time name match would silently degrade to
//      plain text the moment a school is renamed.

import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { localizeMoneyText, stripBidiMarks } from '../lib/format.ts'
import { visibleFlags } from '../lib/toVerify.ts'
import type {
  CsFlag,
  CsFlagKind,
  CsRow,
  Destination,
  DestinationCategory,
  Destinations,
  HspStat,
  Outcomes,
  Placement,
  PlacementClass,
} from '../data/highSchoolPlacement.ts'
import { schoolBySlug } from '../lib/manifest.ts'
import { highSchoolClosure, highSchoolRank, highSchoolUrl } from '../data/highSchools.ts'
import { toSchool, useNavigate } from '../lib/router.ts'
import { SourceRow } from './SourceRow.tsx'

/* The fourth card reuses College Support's verdict treatment UNCHANGED — same
   type, same component, same styles. Every structured area in the app ends with
   one and this needs no adaptation beyond its content. Re-exported so
   SchoolDetail imports all four card bodies from one module. */
export { VerdictBody } from './CollegeSupport.tsx'

/* ------------------------------------------------------------ primitives -- */

/**
 * Locale key for the default chip wording per flag kind; `label` overrides it
 * per flag. Shares College Support's keys rather than duplicating three
 * identical strings into nine more catalogs — the chips mean the same thing.
 *
 * `kind` itself must never be translated: it is the lookup key, not display
 * text. See the note on the CollegeSupport copy for the 58-blank-chip defect
 * that taught this.
 */
const FLAG_LABEL_KEY: Record<CsFlagKind, string> = {
  verify: 'collegeSupport.flag_verify',
  discrepancy: 'collegeSupport.flag_discrepancy',
  gap: 'collegeSupport.flag_gap',
}

function Flags({ flags }: { flags: CsFlag[] }) {
  const { t } = useTranslation()
  const shown = visibleFlags('high-school-placement', flags)
  if (shown.length === 0) return null
  return (
    <>
      {shown.map((f, i) => (
        <div key={i} className="cs-flag">
          <span className="tag-neutral cs-flag-tag">
            {f.label ?? t(FLAG_LABEL_KEY[f.kind])}
          </span>
          <span className="text-muted">
            <RichText text={f.text} />
          </span>
        </div>
      ))}
    </>
  )
}

/** The lead paragraph: bold headline plus muted continuation. */
function Lead({ headline, subhead }: { headline: string; subhead?: string }) {
  return (
    <p className="cs-lead">
      <strong>{headline}</strong>
      {subhead && <span className="text-muted"> {subhead}</span>}
    </p>
  )
}

/** A section heading inside a card body, with an optional muted qualifier. */
function Heading({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <div className="cs-h">
      {typeof children === 'string' ? localizeMoneyText(children) : children}
      {hint && <span className="cs-h-hint text-muted"> {localizeMoneyText(hint)}</span>}
    </div>
  )
}

/** A label/text detail list — the design's recurring two-column row. */
function Rows({ rows }: { rows: CsRow[] }) {
  return (
    <div className="cs-rows">
      {rows.map((r) => (
        <div key={r.label} className="cs-row">
          <strong className="cs-row-label">{r.label}</strong>
          <span><RichText text={r.text} /></span>
        </div>
      ))}
    </div>
  )
}

/** A trailing note beneath a block — caveats, gaps, publication limits. */
function Note({ text, children }: { text?: string; children?: React.ReactNode }) {
  return (
    <p className="cs-note text-muted">
      {text != null ? <RichText text={text} /> : children}
    </p>
  )
}

/**
 * Render `**bold**` spans inside otherwise plain data strings, localizing
 * figures on every segment. Same parser as CollegeSupport's — see the note
 * there on why the data carries markdown and why this never uses
 * dangerouslySetInnerHTML.
 */
function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/gs)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1
          ? <strong key={i}>{localizeMoneyText(part)}</strong>
          : localizeMoneyText(part),
      )}
    </>
  )
}

/**
 * The stat strip — the one primitive that genuinely differs from College
 * Support's, because the denominator has its own slot.
 *
 * A tile with no published denominator renders an explicit NO DENOM. chip in
 * that slot rather than collapsing it. Two reasons, both deliberate: the layout
 * never has a hole in it, and an unverifiable figure never renders looking like
 * a verified one. The absence IS the finding, so it is shown.
 */
function Stats({ stats }: { stats: HspStat[] }) {
  const { t } = useTranslation()
  if (stats.length === 0) return null
  return (
    <div
      className="cs-stats hsp-stats"
      style={{ gridTemplateColumns: `repeat(${Math.min(stats.length, 4)}, 1fr)` }}
    >
      {stats.map((s) => (
        /* Order: figure, then its CAPTION, then the denominator.
           The caption completes the figure's sentence — "9 … years on one
           campus" — so it follows the number directly. The denominator moved
           below it (user, 2026-09-17) because sitting between the two split
           that sentence with an unrelated line: "9 / Kindergarten through 8th
           grade / years on one campus". It still reads as attached to the
           figure, which is what the slot is for. */
        <div key={s.caption} className="cs-stat hsp-stat">
          <div className="cs-stat-val">{localizeMoneyText(s.value)}</div>
          <div className="cs-stat-label text-muted">{s.caption}</div>
          {s.denominator ? (
            <div className="hsp-stat-denom">{localizeMoneyText(s.denominator)}</div>
          ) : (
            <div className="hsp-stat-denom hsp-no-denom">
              {t('highSchoolPlacement.noDenominator')}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

/**
 * One destination chip. Cross-links to its own dossier where the app has one.
 *
 * The affordance is a 3px brand-coloured LEFT EDGE plus a small ↗, not a filled
 * chip. Filling 12 of 56 chips with brand colour would read as "these are the
 * good ones" — the categories are the school's own groupings, not a ranking, and
 * the app must not imply one. An edge marks availability without ranking.
 *
 * `slug` is verified against the roster before it links: a data file naming a
 * school that is not in the app renders as a plain chip rather than a dead link.
 */
/**
 * A school name with every case-insensitive occurrence of `query` tinted.
 *
 * Built from segments rather than by setting innerHTML — the query is reader
 * input and the names come from research data, so neither is trusted as markup.
 */
function Marked({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>
  /* In fa and ar a name can hold render-time bidi marks ("St.<LRM> Olaf"), so
     the query matches with any of them between its characters (plan rtlpunct). */
  const needle = new RegExp(
    [...query].map((ch) => ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[\u200E\u200F\u2066-\u2069]*'),
    'gi',
  )
  const out: React.ReactNode[] = []
  let i = 0
  for (const m of text.matchAll(needle)) {
    const at = m.index
    if (at > i) out.push(text.slice(i, at))
    out.push(
      <mark key={at} className="hsp-mark">
        {m[0]}
      </mark>,
    )
    i = at + m[0].length
  }
  if (i < text.length) out.push(text.slice(i))
  return <>{out}</>
}

function DestinationChip({
  dest,
  note,
  query = '',
}: {
  dest: Destination
  note?: string
  query?: string
}) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const inApp = dest.slug ? schoolBySlug(dest.slug) : undefined
  /* The Niche rank, resolved from the single master by name. Stored as a whole
     label rather than a number because two different scales are in play — see
     the note on `rankLabel` in data/highSchools.ts. */
  const rank = highSchoolRank(dest.name)
  /* A school that has closed or merged away still belongs on the list — it is
     cumulative since 2004 and the placement was real — but a parent needs to
     know before trying to visit it. The qualifier rides beside the name rather
     than in the note slot, so it reads as part of what the school IS. */
  const closure = highSchoolClosure(dest.name)
  const closureLabel = closure
    ? t(closure === 'closed'
        ? 'highSchoolPlacement.statusClosed'
        : 'highSchoolPlacement.statusMerged')
    : undefined

  if (!inApp) {
    /* No dossier here yet, so the name links OUT to the school's own homepage
       where one could be confirmed. A school with no resolvable homepage —
       closed, merged, or a name too ambiguous to pin — renders as plain text,
       which is a confirmed result rather than a gap. */
    const href = highSchoolUrl(dest.name)
    if (href) {
      return (
        <a
          className="hsp-dest hsp-dest-out"
          href={href}
          target="_blank"
          rel="noreferrer noopener"
        >
          <span className="hsp-dest-name">
            <Marked text={dest.name} query={query} />
          </span>
          <span className="hsp-dest-arrow" aria-hidden="true"> ↗</span>
          {note && <span className="hsp-dest-note text-muted"> {note}</span>}
          {rank && <span className="hsp-dest-rank text-muted">{rank}</span>}
        </a>
      )
    }
    return (
      <span className="hsp-dest">
        <span className="hsp-dest-name">
            <Marked text={dest.name} query={query} />
          </span>
        {closureLabel && (
          <span className="hsp-dest-closed"> ({closureLabel})</span>
        )}
        {note && <span className="hsp-dest-note text-muted"> {note}</span>}
        {rank && <span className="hsp-dest-rank text-muted">{rank}</span>}
      </span>
    )
  }

  const href = toSchool(inApp.slug)
  return (
    <a
      className="hsp-dest hsp-dest-link"
      href={href}
      onClick={(e) => { e.preventDefault(); navigate(href) }}
    >
      <span className="hsp-dest-name">
            <Marked text={dest.name} query={query} />
          </span>
      <span className="hsp-dest-arrow" aria-hidden="true"> ↗</span>
      {note && <span className="hsp-dest-note text-muted"> {note}</span>}
      {rank && <span className="hsp-dest-rank text-muted">{rank}</span>}
    </a>
  )
}

/* ----------------------------------------------- 2a where graduates go ---- */

/** One class row, expanding to that class's named destinations. */
function ClassRow({ row }: { row: PlacementClass }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const expandable = row.destinations.length > 0

  return (
    <>
      <div className="hsp-class-row">
        <span className="hsp-class-year">{row.year}</span>
        <span className="hsp-class-grads">{localizeMoneyText(row.graduates)}</span>
        <span className="hsp-class-pct">
          <strong>{localizeMoneyText(row.acceptedPct)}</strong>
          <span className="hsp-class-denom text-muted">
            {' '}{localizeMoneyText(row.acceptedCount)}
          </span>
        </span>
        <span className="hsp-class-schol text-muted">
          {row.scholarshipNote ?? '—'}
        </span>
        <span className="hsp-class-toggle">
          {expandable ? (
            <button
              type="button"
              className="hsp-expand"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open
                ? t('highSchoolPlacement.collapse')
                : t('highSchoolPlacement.expand')}
            </button>
          ) : (
            '—'
          )}
        </span>
      </div>

      {open && expandable && (
        <div className="hsp-class-dests">
          <Heading>
            {t('highSchoolPlacement.classDestinations', {
              year: row.year,
              count: row.destinations.length,
            })}
          </Heading>
          <div className="hsp-dest-row">
            {row.destinations.map((d) => (
              <DestinationChip key={d.name} dest={d} />
            ))}
          </div>
        </div>
      )}
    </>
  )
}

/**
 * The headline card: does this school actually place kids well?
 *
 * No <h3> and no blueprint corners here: SchoolDetail's <summary> already draws
 * the card title and teaser, and the <details> shell already draws the four
 * registration marks. The body starts at the takeaway sentence.
 */
export function OutcomesBody({
  data,
  destinations,
}: {
  data: Outcomes
  /** Present when the school shows both cards: the destination index then
      renders inside this card instead of as Where They Land (hspCardsFor). */
  destinations?: Destinations
}) {
  const { t } = useTranslation()
  /* One sources row for the merged card, in card order, without repeats. */
  const sources = destinations
    ? [...data.sources, ...destinations.sources].filter(
        (src, i, all) => all.findIndex((o) => o.label === src.label && o.url === src.url) === i,
      )
    : data.sources
  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />
      <Stats stats={data.stats} />

      {data.classes.length > 0 && (
        <>
          <Heading>
            {data.classesTitle ?? t('highSchoolPlacement.classByClass')}
          </Heading>
          <div className="hsp-classes">
            <div className="hsp-class-row hsp-class-head">
              <span>{t('highSchoolPlacement.colClass')}</span>
              <span>{t('highSchoolPlacement.colGraduates')}</span>
              <span>{t('highSchoolPlacement.colAccepted')}</span>
              <span>{t('highSchoolPlacement.colScholarships')}</span>
              <span>{t('highSchoolPlacement.colDetail')}</span>
            </div>
            {data.classes.map((c) => (
              <ClassRow key={c.year} row={c} />
            ))}

            {/* The multi-year aggregate, styled as a different kind of
                statement on purpose: dashed rather than solid, a NO DENOM. chip
                where a count would sit, and no expandable detail. The school
                publishes no denominator and no year-by-year series behind it,
                so it reads as the unverifiable aggregate it is beside the
                verifiable classes above. */}
            {data.tenYear && (
              <div className="hsp-class-row hsp-class-agg">
                <span className="hsp-class-year">{data.tenYear.label}</span>
                <span className="hsp-class-grads">
                  {data.tenYear.denominator ? (
                    localizeMoneyText(data.tenYear.denominator)
                  ) : (
                    <span className="hsp-no-denom">
                      {t('highSchoolPlacement.noDenominator')}
                    </span>
                  )}
                </span>
                <span className="hsp-class-pct">
                  <strong>{localizeMoneyText(data.tenYear.pct)}</strong>
                </span>
                <span className="hsp-class-schol text-muted">—</span>
                <span className="hsp-class-toggle">—</span>
              </div>
            )}
          </div>
        </>
      )}

      {data.scholarships.length > 0 && (
        <>
          <Heading>
            {data.scholarshipsTitle ?? t('highSchoolPlacement.namedScholarships')}
          </Heading>
          <div className="hsp-schol-band">
            {data.scholarships.map((s) => (
              <div key={s.name} className="hsp-schol">
                <strong className="hsp-schol-name">{s.name}</strong>
                <span className="text-muted">{s.detail}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* The two standing caveats for this card. Chrome, not research: they are
          identical for every school because they describe what the STATISTIC is,
          not what any school published. A percentage here describes the school's
          own graduates, not any high school's selectivity. */}
      <Note>
        <strong>{t('highSchoolPlacement.notAnAdmitRate')}</strong>{' '}
        {t('highSchoolPlacement.notAnAdmitRateText')}
      </Note>
      {/* Dropped where the school publishes per-graduate class lists: those ARE
          matriculation, so this caveat would contradict the counts above. */}
      {!destinations?.classTallies?.length && (
        <Note>
          <strong>{t('highSchoolPlacement.acceptanceNotMatriculation')}</strong>{' '}
          {t('highSchoolPlacement.acceptanceNotMatriculationText')}
        </Note>
      )}

      {destinations && (
        <>
          <h3 className="hsp-merged-head">
            {t('cards.high-school-placement.destinations', { defaultValue: 'Where They Land' })}
          </h3>
          <DestinationsBody data={destinations} embedded />
        </>
      )}

      <Flags flags={data.flags} />
      <SourceRow sources={sources} className="cs-src" />
    </div>
  )
}


/* ------------------------------------------------ 2b the placement program -- */

/**
 * The process card — a step-ladder rather than a roster.
 *
 * A timeline because the people are unnamed: the school names a placement team
 * as a FUNCTION but publishes no members, so the process is the substance. A
 * staff-directory lookup is not a substitute, and no name is ever inferred to
 * fill the gap — `notPublished` states the absence instead.
 */
export function PlacementBody({ data }: { data: Placement }) {
  const { t } = useTranslation()
  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />
      <Stats stats={data.stats} />

      {data.steps.length > 0 && (
        <>
          <Heading>
            {data.timelineTitle ?? t('highSchoolPlacement.processInSequence')}
          </Heading>
          <div className="hsp-timeline">
            {data.steps.map((s) => (
              <div key={s.when} className="hsp-step">
                <div className="hsp-step-when">{s.when}</div>
                {s.kind && <div className="hsp-step-kind text-muted">{s.kind}</div>}
                <div className="hsp-step-text">
                  <RichText text={s.text} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="cs-split">
        {data.owns.length > 0 && (
          <div>
            <Heading>{data.ownsTitle ?? t('highSchoolPlacement.whatTheSchoolOwns')}</Heading>
            <div className="cs-lever">
              {data.owns.map((o, i) => (
                <div key={i} className="cs-lever-row">
                  <span className="cs-glyph">✓</span>
                  <span><RichText text={o} /></span>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.notPublished.length > 0 && (
          <div>
            <Heading>
              {data.notPublishedTitle ?? t('highSchoolPlacement.notPublished')}
            </Heading>
            <Rows rows={data.notPublished} />
          </div>
        )}
      </div>

      <Flags flags={data.flags} />
      <SourceRow sources={data.sources} className="cs-src" />
    </div>
  )
}

/* --------------------------------------------------- 2c where they land ---- */

/** The "All" pseudo-category key. Never a real category key in the data. */
const ALL = '__all'

/**
 * The destination index: filter chips over the school's own categories.
 *
 * RANK LABELS, added 2026-09-17. This comment previously read "NO RANK LABELS,
 * ever" — on the grounds that `rankLabelFor()` is a US News COLLEGE table with
 * no high-school analogue. That reasoning was about the absence of a SOURCE, not
 * a judgement that ranks do not belong, and the user has since supplied one:
 * Niche. Labels now resolve from `data/highSchools.ts` via `highSchoolRank()`.
 *
 * The labels stay WHOLE ("Charlotte Private #3", not "#3") because two distinct
 * scales are in play — Charlotte-metro private K-12 for the independents,
 * national boarding for the boarding schools. A bare #3 beside a bare #12 would
 * invite a comparison neither ranking supports.
 *
 * Still true, and still the rule: the categories are NOT tiers. They are kinds
 * of school, and the app invents no ranking of its own.
 */
export function DestinationsBody({
  data,
  embedded = false,
}: {
  data: Destinations
  /** Rendered inside the merged Where Graduates Go card, which owns the
      sources row — so this body skips its own. */
  embedded?: boolean
}) {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<string>(ALL)
  const [query, setQuery] = useState('')
  /* ALL = every alumnus (the school's cumulative list); otherwise a class year. */
  const [view, setView] = useState<string>(ALL)
  const listRef = useRef<HTMLDivElement>(null)

  /* Swapping the class, the category or the query replaces the list contents,
     so reset scroll — the reader should start at the top of the new result set
     rather than wherever the previous one was left. Same rule as Course
     Offerings, whose pattern this list follows. */
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = 0
  }, [view, filter, query])

  const tally = view === ALL ? undefined : data.classTallies?.find((c) => c.year === view)

  /* The categories for the current view. "All alumni" is the list as
     published. A class keeps the same categories, in the same order, holding
     only that class's schools — most graduates first — with a category the
     class did not reach dropped (zero-items rule). */
  const categories = useMemo(() => {
    if (!tally) return data.categories
    const counts = new Map(tally.schools.map((s) => [s.name, s.count]))
    return data.categories
      .map((c) => ({
        ...c,
        schools: c.schools
          .filter((s) => counts.has(s.name))
          .sort((a, b) => counts.get(b.name)! - counts.get(a.name)! || a.name.localeCompare(b.name)),
      }))
      .filter((c) => c.schools.length > 0)
  }, [data.categories, tally])

  const counts = useMemo(
    () => (tally ? new Map(tally.schools.map((s) => [s.name, s.count])) : undefined),
    [tally],
  )

  /* Trimmed for matching but NOT for the empty-state message, which echoes what
     the reader typed: a stray trailing space while typing must not empty the
     list. */
  const q = query.trim()

  const total = useMemo(
    () => categories.reduce((n, c) => n + c.schools.length, 0),
    [categories],
  )
  /* How many destinations across the whole card have a dossier here — the
     number the legend advertises. Counted from the data, never hardcoded. */
  const linked = useMemo(
    () =>
      categories.reduce(
        (n, c) => n + c.schools.filter((s) => s.slug && schoolBySlug(s.slug)).length,
        0,
      ),
    [categories],
  )

  /* Category filter first, then the name search within it. A category left with
     no match drops out entirely rather than rendering an empty heading, which
     is the zero-items rule applied to a live filter. The search matches the
     school NAME only — the notes are qualifiers ("published as …"), so matching
     them would surface rows whose visible name does not contain the term. */
  const shown = useMemo(() => {
    const needle = q.toLowerCase()
    return categories
      .filter((c) => filter === ALL || c.key === filter)
      .map((c) =>
        needle
          ? { ...c, schools: c.schools.filter((s) => stripBidiMarks(s.name).toLowerCase().includes(needle)) }
          : c,
      )
      .filter((c) => c.schools.length > 0)
  }, [categories, filter, q])

  const matched = useMemo(
    () => shown.reduce((n, c) => n + c.schools.length, 0),
    [shown],
  )

  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />

      {/* The class picker: "All alumni" is the school's cumulative list; a
          class shows where its named graduates are heading, in the same
          categories, with the count beside each school. */}
      {data.classTallies && data.classTallies.length > 0 && (
        <div className="hsp-view">
          <label className="hsp-view-label" htmlFor="hsp-view-select">
            {t('highSchoolPlacement.viewLabel')}
          </label>
          <select
            id="hsp-view-select"
            className="input hsp-view-select"
            value={view}
            onChange={(e) => {
              setView(e.target.value)
              setFilter(ALL)
            }}
          >
            <option value={ALL}>{t('highSchoolPlacement.viewAllAlumni')}</option>
            {data.classTallies.map((c) => (
              <option key={c.year} value={c.year}>
                {t('highSchoolPlacement.tallyClass', { year: c.year })}
              </option>
            ))}
          </select>
          {tally && (
            <span className="hsp-view-count text-muted">
              {t('highSchoolPlacement.tallyListed', { count: tally.listed })}
            </span>
          )}
        </div>
      )}

      <div className="hsp-filters">
        <button
          type="button"
          className={`pill ${filter === ALL ? 'on' : ''}`}
          aria-pressed={filter === ALL}
          onClick={() => setFilter(ALL)}
        >
          {t('highSchoolPlacement.filterAll')}
          <span className="hsp-filter-count"> {total}</span>
        </button>
        {categories.map((c) => (
          <button
            key={c.key}
            type="button"
            className={`pill ${filter === c.key ? 'on' : ''}`}
            aria-pressed={filter === c.key}
            onClick={() => setFilter(c.key)}
          >
            {c.label}
            <span className="hsp-filter-count"> {c.schools.length}</span>
          </button>
        ))}
      </div>

      {/* The cross-link legend sits WITH the filter chips, so the affordance is
          explained before it is met. Destinations with no dossier need no
          explanation — they are simply plain text. */}
      {linked > 0 && (
        <p className="hsp-legend text-muted">
          {/* A visual SAMPLE of the cross-link treatment, not a link. It gets
              its own class rather than borrowing .hsp-dest-link, so that
              selector keeps meaning "a real cross-link to a dossier" for
              anything that queries the page.

              THE SWATCH IS THE BLUE EDGE ALONE — no arrow (user, 2026-09-17).
              It used to show the ↗ as well, which stopped distinguishing
              anything once every school with a homepage became a link: the
              arrow now appears on 81 of 95 rows and marks "this goes
              somewhere", while the edge still marks the 10 that go to a
              dossier IN THIS APP. */}
          <span className="hsp-dest hsp-legend-swatch" aria-hidden="true" />
          {t('highSchoolPlacement.crossLinkLegend')}
        </p>
      )}
      {tally && (
        <p className="hsp-legend text-muted">
          <span className="hsp-legend-count" aria-hidden="true">#</span>
          {t('highSchoolPlacement.countLegend', { year: tally.year })}
        </p>
      )}

      {/* Name search, on the Course Offerings pattern — 99 destinations is past
          the point where scanning beats typing. */}
      <div className="hsp-search">
        <span className="hsp-search-icon" aria-hidden="true">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </span>
        <input
          type="text"
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('highSchoolPlacement.searchPlaceholder')}
          aria-label={t('highSchoolPlacement.searchAria')}
        />
        {q !== '' && (
          <span className="hsp-search-count text-muted">
            {t('highSchoolPlacement.searchCount', { count: matched, total })}
          </span>
        )}
      </div>

      {/* The scroll region: a fixed max height inside a hairline frame, so a
          98-row list does not push the sources row off the bottom of the card. */}
      <div className="hsp-destlist" ref={listRef} tabIndex={0}>
        {shown.map((cat) => (
          <CategoryBlock key={cat.key} cat={cat} query={q} counts={counts} />
        ))}
        {shown.length === 0 && (
          <p className="hsp-dest-empty text-muted">
            {t('highSchoolPlacement.searchEmpty', { query: q })}
          </p>
        )}
      </div>

      {/* The NO RANKINGS and ACCEPTANCE ≠ MATRICULATION notes were removed at
          review (user, 2026-09-16) — standing caveats about how to read the
          list rather than facts about the school, and they printed under every
          destinations card unconditionally. The keys stay in all ten catalogs
          (highSchoolPlacement.noRankings / .acceptanceNotMatriculation and their
          *Text siblings) so restoring them needs no translation work. Both
          distinctions remain in the research record. */}

      <Flags flags={data.flags} />
      {!embedded && <SourceRow sources={data.sources} className="cs-src" />}
    </div>
  )
}

/** One category's heading and its chips. */
function CategoryBlock({
  cat,
  query = '',
  counts,
}: {
  cat: DestinationCategory
  query?: string
  /** Graduates of the selected class per school; set only in a class view. */
  counts?: Map<string, number>
}) {
  const { t } = useTranslation()
  const linked = cat.schools.filter((s) => s.slug && schoolBySlug(s.slug)).length
  return (
    <div className="hsp-cat">
      <Heading
        hint={
          linked > 0
            ? t('highSchoolPlacement.categoryLinked', {
                count: cat.schools.length,
                linked,
              })
            : t('highSchoolPlacement.categoryCount', { count: cat.schools.length })
        }
      >
        {cat.label}
      </Heading>
      <div className="hsp-dest-row">
        {cat.schools.map((s) =>
          counts ? (
            <div key={s.name} className="hsp-count-row">
              <span className="hsp-count">{counts.get(s.name)}</span>
              <DestinationChip dest={s} note={cat.notes?.[stripBidiMarks(s.name)]} query={query} />
            </div>
          ) : (
            <DestinationChip
              key={s.name}
              dest={s}
              note={cat.notes?.[stripBidiMarks(s.name)]}
              query={query}
            />
          ),
        )}
      </div>
    </div>
  )
}
