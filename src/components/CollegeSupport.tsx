// The "College Support" research area — the expanded bodies of the six
// redesigned cards on the school detail page (see data/collegeSupport.ts for the
// data and the card contract).
//
// Recreates the design's "College Support Section Redesign" using the app's own
// tokens (src/index.css). Each exported *Body component is the inside of one
// card; SchoolDetail owns the <details> shell, so these render only content.
//
// This area is data-forward, not photo-driven: the argument is built out of stat
// strips, tables, ledgers, and timelines rather than imagery.
//
// Every card ends in a SOURCE row built by <SourceRow>, which linkifies any
// citation carrying a URL — the project's citation standard.
//
// Every sub-block is individually optional. A school that publishes no quintile
// table simply has an empty `quintiles` array and the block is not drawn; a
// school with no data for a whole card is absent from its program entry and the
// card never renders. Nothing here fills a gap with placeholder content.

import { useMemo, useState } from 'react'
import { localizeMoneyText, stripBidiMarks } from '../lib/format.ts'
import { SHOW_TO_VERIFY, visibleFlags } from '../lib/toVerify.ts'
import { schoolInquiryMailto } from '../lib/contact.ts'
import type {
  Counseling,
  CsFlag,
  CsFlagKind,
  CsRow,
  CsStat,
  Edge,
  EnrolledList,
  NcAdmissions,
  Outcomes,
  Transcript,
  Verdict,
  WholeClass,
} from '../data/collegeSupport.ts'
import { COLLEGE_FILTERS } from '../data/collegeSupport.ts'
import { rankLabelFor } from '../data/collegeRankings.ts'
import { urlFor } from '../data/collegeUrls.ts'
import { useTranslation } from 'react-i18next'
import { SourceRow } from './SourceRow.tsx'

/* ------------------------------------------------------------ primitives -- */


/**
 * Locale key for the default chip wording per flag kind; `label` overrides it
 * per flag.
 *
 * These are CHROME — one fixed word per kind, identical for every school — so
 * they live in the locale files rather than the prose overlay, exactly as
 * `afterSchool.flag_*` does. A per-flag `label` in the data IS research and is
 * translated by the overlay, which is why the two layers disagree by design.
 *
 * `kind` itself must never be translated: it is the lookup key, not display
 * text. The Spanish rollout classified it as prose, so `f.kind` arrived as
 * "discrepancia" and every chip on this card rendered blank — 58 of them across
 * six schools. `*.flags[].kind` is now pinned false in PATH_OVERRIDES.
 */
const FLAG_LABEL_KEY: Record<CsFlagKind, string> = {
  verify: 'collegeSupport.flag_verify',
  discrepancy: 'collegeSupport.flag_discrepancy',
  gap: 'collegeSupport.flag_gap',
}

/**
 * Evidence qualifiers: TO VERIFY / DISCREPANCY / PUBLICATION GAP.
 *
 * Unlike the Student Clubs cards — where GAP and COUNT flags are hidden as
 * research bookkeeping (`HIDDEN_FLAG_KINDS` in `lib/flagVisibility.ts`) — these
 * render, except TO VERIFY, which is dev-only (see `lib/toVerify.ts`). In College Support the
 * qualifier IS the parent-facing content: whether a school publishes its
 * counseling guarantees, and whether its own sources agree on a National Merit
 * count, is exactly the kind of thing a parent is deciding on. The handoff makes
 * this explicit: show both conflicting figures and flag them rather than
 * silently picking one.
 */
function Flags({ flags }: { flags: CsFlag[] }) {
  const { t } = useTranslation()
  const shown = visibleFlags('college-support', flags)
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
      <strong>{localizeMoneyText(headline)}</strong>
      {subhead && <span className="text-muted"> {localizeMoneyText(subhead)}</span>}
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

/** The hairline stat strip that leads most cards. */
function Stats({ stats }: { stats: CsStat[] }) {
  if (stats.length === 0) return null
  return (
    <div
      className="cs-stats"
      style={{ gridTemplateColumns: `repeat(${Math.min(stats.length, 4)}, 1fr)` }}
    >
      {stats.map((s) => (
        <div key={s.label} className="cs-stat">
          <div className="cs-stat-val">{localizeMoneyText(s.value)}</div>
          <div className="cs-stat-label text-muted">{localizeMoneyText(s.label)}</div>
        </div>
      ))}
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

/**
 * A trailing note beneath a block — modeling caveats, gaps, discrepancies.
 *
 * Takes `text` rather than children so every note gets `**bold**` handling from
 * one place; the caveat in 1c passes children instead, because it prepends its
 * own bold label.
 */
function Note({ text, children }: { text?: string; children?: React.ReactNode }) {
  return (
    <p className="cs-note text-muted">
      {text != null ? <RichText text={text} /> : children}
    </p>
  )
}

/**
 * Render `**bold**` spans inside otherwise plain data strings.
 *
 * The design leads several list rows with an emphasized figure — "**~150**
 * college reps visit campus annually", "**Global Studies Diploma** — the first
 * of its kind". Carrying that as markdown keeps the per-school data files
 * readable and diffable against the research notes they are transcribed from,
 * and this parser is the one place it turns into <strong>. Split on the
 * delimiter rather than injecting HTML: the data is ours, but nothing here
 * needs dangerouslySetInnerHTML, so it does not get it.
 */
function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/gs)
  return (
    <>
      {parts.map((part, i) =>
        // Odd indices are the captured groups — i.e. what was inside the **…**.
        // localizeMoneyText on every segment — see the note on the AfterSchool
        // copy of this component. Prose carries baked figures ("$13M+ in merit
        // offers") that must localize the same way the stat tiles beside them do.
        i % 2 === 1
          ? <strong key={i}>{localizeMoneyText(part)}</strong>
          : localizeMoneyText(part),
      )}
    </>
  )
}

/* ---------------------- admissions rate for top nc public universities ---- */

/**
 * A university name on the NC ledger, linked to its homepage when the master
 * resolves one. Forks exactly as the acceptance list does, so the two surfaces
 * in this area carry the same affordance: the ↗ is the at-rest signal, the
 * underline is hover-only.
 *
 * The names here are the UNC dashboard's own short forms, which normName() does
 * not bridge to the acceptance lists' spelled-out keys — the master carries both
 * (see its header). A name that does not resolve renders as plain text, which is
 * also what every row did before the links existed.
 */
function UniName({ name }: { name: string }) {
  const href = urlFor(name)
  if (!href) return <>{name}</>
  return (
    <a className="cs-uni-link" href={href} target="_blank" rel="noreferrer noopener">
      {name} <span className="cs-college-arrow" aria-hidden="true">↗</span>
    </a>
  )
}

/**
 * The area's SECOND card, after Where Graduates Go: how this school's own
 * applicants fared at the six top-ranked NC public universities.
 *
 * The figures are government-published (the UNC system's Insight dashboard, via
 * the `nc-admissions-data` skill) rather than school-published, unlike every
 * other card in the area.
 *
 * No <h3> and no blueprint corners here: SchoolDetail's <summary> already draws
 * the card title and teaser, and the <details> shell already draws the four
 * registration marks. The body starts at the takeaway sentence.
 */
export function NcAdmissionsBody({
  data,
  schoolName,
}: {
  data: NcAdmissions
  /** For the rate column's header, "Admit rate from <School name>" — names the
      school because each row is a university, so "this school" was ambiguous. */
  schoolName: string
}) {
  const { t } = useTranslation()
  const rateLabel = t('tables.ncAdmitRate', { school: schoolName })
  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />
      <Stats stats={data.stats} />

      {/* Composed from the school's OWN latestTerm, so a school whose newest
          dashboard term is older is never captioned with a year its figures do
          not support. Falls back to the bare heading when the term is absent. */}
      <Heading>
        {data.ledgerTitle
          ?? (data.latestTerm
            ? t('sections.ncLedgerTerm', { term: data.latestTerm })
            : t('sections.ncLedger'))}
      </Heading>
      <div className="cs-ledger-wrap">
        {/* At ≤600px this table stacks into one block per university (CSS
            only — see .cs-nc-ledger in the breakpoint block), with each figure
            labelled from its own data-label. `display: block` on table parts
            strips table semantics in some browsers, so the roles are explicit
            and a screen reader still pairs every figure with its header. */}
        <table className="cs-ledger cs-nc-ledger" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader" className="cs-th cs-th-rank">{t('tables.ncRank')}</th>
              <th scope="col" role="columnheader" className="cs-th">{t('tables.ncUniversity')}</th>
              <th scope="col" role="columnheader" className="cs-th cs-th-count">{t('tables.ncApplied')}</th>
              <th scope="col" role="columnheader" className="cs-th cs-th-count">{t('tables.ncAccepted')}</th>
              <th scope="col" role="columnheader" className="cs-th cs-th-count">{t('tables.ncEnrolled')}</th>
              <th scope="col" role="columnheader" className="cs-th cs-th-rate">{rateLabel}</th>
              <th scope="col" role="columnheader" className="cs-th cs-th-5yr">{t('tables.ncFiveYear')}</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {data.universities.map((u) => (
              <tr key={u.key} role="row">
                <td role="cell" className="cs-td cs-td-rank">#{u.rank}</td>
                <td role="cell" className="cs-td cs-td-uni">
                  {/* Linked to the university's homepage from the same master
                      the acceptance list below uses, so the two surfaces behave
                      identically. The name stays inside <strong> so the link
                      inherits the bold rather than replacing it. */}
                  <strong className="cs-uni-name">
                    <UniName name={u.name} />
                  </strong>
                  {u.note && <span className="cs-uni-note text-muted">{u.note}</span>}
                </td>
                <td role="cell" className="cs-td cs-td-count" data-label={t('tables.ncApplied')}>{u.applied}</td>
                <td role="cell" className="cs-td cs-td-count" data-label={t('tables.ncAccepted')}>{u.accepted}</td>
                {/* Enrolled is a COUNT only — never a percent (small cells). A blank
                    dashboard cell is '—', drawn muted like the rate column's gap,
                    never '0'; the note under the table says what the dash means. */}
                <td role="cell" className="cs-td cs-td-count" data-label={t('tables.ncEnrolled')}>
                  {u.enrolled == null || u.enrolled === '—' ? (
                    <span className="text-muted">—</span>
                  ) : (
                    u.enrolled
                  )}
                </td>
                <td role="cell" className="cs-td cs-td-rate" data-label={rateLabel}>
                  {/* A row with no `ratePct` is the PUBLICATION GAP case: it
                      renders its counts and NO bar at all. A zero-width bar
                      would read as a 0% admit rate, which is a different and
                      wrong claim. */}
                  {u.rate != null ? (
                    <span className="cs-rate">
                      <span className="cs-rate-val">{u.rate}</span>
                      {u.ratePct != null && (
                        <span className="cs-bar-track">
                          <span
                            className="cs-bar-fill"
                            style={{ width: `${Math.round(u.ratePct * 100)}%` }}
                          />
                        </span>
                      )}
                    </span>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
                <td role="cell" className="cs-td cs-td-5yr" data-label={t('tables.ncFiveYear')}>
                  {u.fiveYearRate && <span className="cs-5yr-val">{u.fiveYearRate}</span>}
                  {/* The denominator line is composed from a chrome key rather
                      than stored as one string, so "applied"/"in" translate
                      while the two figures interpolate through untouched. Word
                      order is the locale's to choose. */}
                  {u.fiveYearApplied && u.fiveYearAccepted && (
                    <span className="cs-5yr-note text-muted">
                      {u.fiveYearEnrolled
                        ? t('tables.ncFiveYearCountsEnrolled', {
                            applied: u.fiveYearApplied,
                            accepted: u.fiveYearAccepted,
                            enrolled: u.fiveYearEnrolled,
                          })
                        : t('tables.ncFiveYearCounts', {
                            applied: u.fiveYearApplied,
                            accepted: u.fiveYearAccepted,
                          })}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data.methodNote && <Note text={data.methodNote} />}
      {/* Chrome, not prose: one shared sentence, so it lives in the locale
          catalogs rather than in eleven methodNotes (plan `ncenrolled`). */}
      {data.latestTerm && data.universities.some((u) => u.enrolled != null) && (
        <Note text={t('tables.ncEnrolledNote', { term: data.latestTerm })} />
      )}

      <Flags flags={data.flags} />
      <SourceRow sources={data.sources} className="cs-src" />
    </div>
  )
}

/* ------------------------------------ 1a · the transcript colleges see ---- */

export function TranscriptBody({ data }: { data: Transcript }) {
  const { t: tr } = useTranslation()
  const { t } = useTranslation()
  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />
      <Stats stats={data.stats} />

      {/* The merit ledger and the post-AP depth list sit side by side. Either
          may be absent: a school publishing no National Merit record keeps the
          card and drops the ledger. */}
      <div className="cs-split">
        {data.merit.length > 0 && (
          <div>
            <Heading>{data.meritTitle ?? t('sections.nationalMeritLedger')}</Heading>
            <div className="cs-ledger-wrap">
              <table className="cs-ledger">
                <thead>
                  <tr>
                    <th scope="col" className="cs-th cs-th-year">{tr('tables.classLabel')}</th>
                    <th scope="col" className="cs-th">
                      {tr(
                        data.meritApResults
                          ? 'cardLabels.apResults'
                          : data.meritCollegeAwards
                            ? 'cardLabels.collegeMeritAwards'
                            : 'cardLabels.nationalMerit',
                      )}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {/* Keyed on year + detail, not year alone: a class can carry
                      more than one honor — Charlotte Christian's 2025 lists both
                      a National Merit Commended Scholar and its College Board
                      National Recognition awards — so the year is a label, not
                      an identity. */}
                  {data.merit.map((m) => (
                    <tr key={`${m.year}-${m.detail}`}>
                      <td className="cs-td cs-td-year">{m.year}</td>
                      <td className="cs-td">
                        <RichText text={m.detail} />
                        {m.unconfirmed && SHOW_TO_VERIFY && (
                          <span className="tag-neutral cs-inline-tag">{tr('cardLabels.toVerify')}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.meritNote && <Note text={data.meritNote} />}
          </div>
        )}

        {data.depth.length > 0 && (
          <div>
            <Heading>{data.depthTitle ?? t('sections.depthPastAp')}</Heading>
            <Rows rows={data.depth} />
          </div>
        )}
      </div>

      {/* "How the grade is engineered to be trusted" — the filled band that
          carries weighting, the rank stand-in, and the course-load norms. */}
      {data.trust.length > 0 && (
        <div className="cs-band">
          <Heading>{data.trustTitle ?? t('sections.gradeTrusted')}</Heading>
          <div
            className="cs-band-grid"
            style={{
              gridTemplateColumns: `repeat(${Math.min(data.trust.length, 3)}, 1fr)`,
            }}
          >
            {data.trust.map((t) => (
              <div key={t.label} className="cs-band-cell">
                <strong className="cs-band-label">{t.label}</strong>
                <span><RichText text={t.text} /></span>
              </div>
            ))}
          </div>
        </div>
      )}

      <Flags flags={data.flags} />
      <SourceRow sources={data.sources} className="cs-src" />
    </div>
  )
}

/* ------------------------------------ 1b · the counseling engine ---------- */

export function CounselingBody({
  data,
  schoolName,
}: {
  data: Counseling
  /** For a roster email's mailto subject, "<School name> Inquiry". */
  schoolName: string
}) {
  const { t: tr } = useTranslation()
  const { t } = useTranslation()
  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />
      <Stats stats={data.stats} />

      {/* "Who's in the room" — the named team. A school that names no one keeps
          the card and drops this block rather than showing an empty roster. */}
      {data.roster.length > 0 && (
        <>
          <Heading>{data.rosterTitle ?? t('sections.whosInTheRoom')}</Heading>
          {/* Column count is left to the grid rather than pinned to
              min(roster.length, 5): a 7-person roster forced 5 columns too
              narrow for an email address, which then wrapped mid-word while
              the 2-cell second row sat half empty. `auto-fit` with a minimum
              wide enough for the longest address packs as many equal columns
              as fit and fills each row. */}
          <div className="cs-roster">
            {data.roster.map((c) => (
              <div key={c.name} className="cs-counselor">
                <div className="cs-counselor-role text-muted">{c.role}</div>
                <div className="cs-counselor-name">{c.name}</div>
                {c.detail && (
                  <div className="cs-counselor-detail text-muted">{localizeMoneyText(c.detail)}</div>
                )}
                {c.email && (
                  <a className="cs-counselor-email" href={schoolInquiryMailto(c.email, schoolName)}>
                    <bdi dir="ltr">{c.email}</bdi>
                  </a>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* The four-year timeline — the answer to "when does individualized
          support actually begin?", which is the question behind the ratio. */}
      {data.timeline.length > 0 && (
        <>
          <Heading>
            {data.timelineTitle ?? tr('cardLabels.fourYearTimeline')}
          </Heading>
          <div
            className="cs-timeline"
            style={{
              gridTemplateColumns: `repeat(${Math.min(data.timeline.length, 4)}, 1fr)`,
            }}
          >
            {data.timeline.map((y) => (
              <div key={y.grade} className="cs-year">
                <div className="cs-year-head">
                  <span className="cs-year-num">{y.grade}</span>
                  <span className="cs-year-intensity text-muted">{y.intensity}</span>
                </div>
                <div className="cs-year-items">
                  {y.items.map((it, i) => (
                    <span key={i}><RichText text={it} /></span>
                  ))}
                  {y.note && <span className="text-muted">{y.note}</span>}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* The mechanics the office owns, beside its reach and tooling. */}
      <div className="cs-split cs-split-wide">
        {data.mechanics.length > 0 && (
          <div>
            <Heading>{data.mechanicsTitle ?? tr('cardLabels.mechanicsOwned')}</Heading>
            <div className="cs-mechanics hairline-grid">
              {data.mechanics.map((m) => (
                <div key={m} className="cs-mechanic">
                  <span className="cs-check">✓</span>
                  <span className="cs-mechanic-name">{m}</span>
                </div>
              ))}
            </div>
            {data.mechanicsNote && <Note text={data.mechanicsNote} />}
          </div>
        )}

        {data.reach.length > 0 && (
          <div>
            <Heading>{data.reachTitle ?? t('sections.reachAndTools')}</Heading>
            <div className="cs-reach">
              {data.reach.map((r, i) => (
                <div key={i} className="cs-reach-row">
                  <RichText text={r} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Flags flags={data.flags} />
      <SourceRow sources={data.sources} className="cs-src" />
    </div>
  )
}

/* ------------------------------------ 1c · where graduates go ------------- */

/**
 * The acceptance list: filter chips by selectivity bucket plus a free-text
 * search. Both are local state — this is a browsing aid over data already on the
 * page, so it needs no router or persistence.
 */
function CollegeList({ data }: { data: Outcomes }) {
  const { t: tr } = useTranslation()
  const { t } = useTranslation()
  const [filter, setFilter] = useState<string>('all')
  const [query, setQuery] = useState('')

  /* Only offer a chip for a bucket some college on THIS school's list actually
     belongs to, so a school with no liberal-arts acceptances doesn't show a
     filter that can only ever return nothing. */
  const available = useMemo(() => {
    const present = new Set(data.colleges.flatMap((c) => c.cats))
    return COLLEGE_FILTERS.filter((f) => f.key === 'all' || present.has(f.key))
  }, [data.colleges])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return data.colleges.filter(
      (c) =>
        (filter === 'all' || c.cats.includes(filter)) &&
        (q === '' || stripBidiMarks(c.name).toLowerCase().includes(q)),
    )
  }, [data.colleges, filter, query])

  return (
    <div>
      <Heading hint={t('collegeSupport.hintFilter')}>
        {data.collegesTitle ?? tr('cardLabels.everyAcceptance')}
      </Heading>

      {available.length > 1 && (
        <div className="cs-filters">
          {available.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`cs-filter${filter === f.key ? ' is-active' : ''}`}
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <input
        type="text"
        className="cs-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('collegeSupport.filterPlaceholder')}
        aria-label={t('collegeSupport.filterAria')}
      />

      {/* The live "N shown" count appears only while a filter or search narrows the
          list; unfiltered, the school's own total says the same thing (user,
          2026-12-06). The total runs through RichText so its **bold** key word
          renders bold, the same weight as the enrolling names it explains. */}
      <div className="cs-count text-muted">
        {(() => {
          const filtered = shown.length !== data.colleges.length
          const count = filtered || !data.collegesTotal ? t('tables.shown', { count: shown.length }) : null
          return (
            <>
              {count}
              {count && data.collegesTotal && ' · '}
              {data.collegesTotal && <RichText text={data.collegesTotal} />}
            </>
          )
        })()}
      </div>

      <div className="cs-college-list">
        {shown.map((c) => {
          const rankLabel = rankLabelFor(c.name)
          /* The institution's homepage, resolved from the single master by name.
             A college with no resolvable homepage renders exactly as it did
             before the links existed — a plain <span>, no arrow. */
          const href = urlFor(c.name)
          const nameCls = c.enrolling ? 'cs-college-name is-enrolling' : 'cs-college-name'
          return (
            <div key={c.name} className="cs-college">
              {href ? (
                <a className={nameCls} href={href} target="_blank" rel="noreferrer noopener">
                  {c.name} <span className="cs-college-arrow" aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className={nameCls}>{c.name}</span>
              )}
              {rankLabel && (
                <span className="cs-college-rank text-muted">{rankLabel}</span>
              )}
            </div>
          )
        })}
        {shown.length === 0 && (
          <div className="cs-college-empty text-muted">
            No colleges match that filter.
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Where one named class ENROLLED, college by college (plan pdrevamp). Regions
 * read in the school's own order; the heading is chrome with the class label
 * interpolated, and the note states the basis so the block is never read as
 * the acceptance list above it. College names stay as the school prints them.
 */
function EnrolledBlock({ data }: { data: EnrolledList }) {
  const { t } = useTranslation()
  return (
    <div className="cs-enrolled">
      <Heading>{t('sections.whereClassEnrolled', { classLabel: data.classLabel })}</Heading>
      <p className="cs-enrolled-headline">{data.headline}</p>
      <div className="cs-enrolled-grid">
        {data.groups.map((g) => (
          <div key={g.region} className="cs-enrolled-region">
            <div className="cs-enrolled-region-name">{g.region}</div>
            <ul className="cs-enrolled-list">
              {g.items.map((c) => (
                <li key={c.name} className="cs-enrolled-item">
                  <span className="cs-enrolled-name">{c.name}</span>
                  <span className="cs-enrolled-count">{c.count}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {data.note && <Note text={data.note} />}
    </div>
  )
}

export function OutcomesBody({ data }: { data: Outcomes }) {
  const { t: tr } = useTranslation()
  const { t } = useTranslation()
  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />
      <Stats stats={data.stats} />

      <div className="cs-split">
        {data.buckets.length > 0 && (
          <div>
            <Heading>{data.bucketsTitle ?? t('sections.selectivityBuckets')}</Heading>
            <div className="cs-ledger-wrap">
              <table className="cs-ledger">
                <thead>
                  <tr>
                    <th scope="col" className="cs-th">{tr('cardLabels.tier')}</th>
                    <th scope="col" className="cs-th cs-th-count">{tr('tables.onList')}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.buckets.map((b) => (
                    <tr key={b.tier}>
                      <td className="cs-td">
                        {b.tier}
                        {b.note && (
                          <span className="cs-bucket-note text-muted"> {b.note}</span>
                        )}
                      </td>
                      <td className="cs-td cs-td-count">{b.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.bucketsNote && <Note text={data.bucketsNote} />}
          </div>
        )}

        {data.colleges.length > 0 && <CollegeList data={data} />}
      </div>

      {data.enrolled && <EnrolledBlock data={data.enrolled} />}

      {data.scholarships.length > 0 && (
        <div className="cs-band">
          <Heading>
            {data.scholarshipsTitle ?? t('sections.scholarshipHeadline')}
          </Heading>
          <div className="cs-chips">
            {data.scholarships.map((s, i) => (
              <span key={s} className={i === 0 ? 'tag-accent' : 'tag-neutral'}>
                {localizeMoneyText(s)}
              </span>
            ))}
          </div>
          {data.scholarshipsNote && <Note text={data.scholarshipsNote} />}
        </div>
      )}

      {/* The acceptance-vs-matriculation caveat. An acceptance list is not a
          matriculation list, and conflating the two is the single most common
          way these numbers mislead — so it renders as emphasized body copy
          rather than a quiet footnote. */}
      {data.caveat && (
        <p className="cs-note text-muted">
          <strong className="cs-note-strong">{tr('cardLabels.honestCaveat')}</strong>{' '}
          <RichText text={data.caveat} />
        </p>
      )}

      <Flags flags={data.flags} />
      <SourceRow sources={data.sources} className="cs-src" />
    </div>
  )
}

/* ------------------------------------ 1d · the applicant's edge ----------- */

export function EdgeBody({ data }: { data: Edge }) {
  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />

      <div
        className="cs-split"
        style={{
          gridTemplateColumns: `repeat(${Math.min(data.levers.length, 2)}, 1fr)`,
        }}
      >
        {data.levers.map((l) => (
          <div key={l.title}>
            <Heading hint={l.hint}>{l.title}</Heading>
            <div className="cs-lever">
              {l.items.map((it, i) => (
                <div key={i} className="cs-lever-row">
                  <span className="cs-glyph">{l.glyph}</span>
                  <span><RichText text={it} /></span>
                </div>
              ))}
            </div>
            {l.note && <Note text={l.note} />}
          </div>
        ))}
      </div>

      <Flags flags={data.flags} />
      <SourceRow sources={data.sources} className="cs-src" />
    </div>
  )
}

/* ------------------------------------ 1e · whole class analytics ---------- */

/** The percentile column headers, fixed across every score table. */
const PERCENTILE_COLS = [
  'tables.pct10',
  'tables.pct25',
  'tables.pct50',
  'tables.pct75',
  'tables.pct90',
  'tables.mean',
]

export function WholeClassBody({
  data,
  hasLearningSupport = false,
}: {
  data: WholeClass
  hasLearningSupport?: boolean
}) {
  const { t: tr } = useTranslation()
  const { t } = useTranslation()
  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />

      {/* SAT / ACT percentile tables. The 50th and mean columns are emphasized
          because those are the two figures a parent actually benchmarks against. */}
      {data.scoreTables.map((t) => (
        <div key={t.title} className="cs-scoreblock">
          <Heading hint={t.hint}>{t.title}</Heading>
          <div className="cs-ledger-wrap">
            <table className="cs-scores">
              {/* Schools that publish no percentiles (averages / tier counts
                  only) set `noPercentiles`: the percentile header would file
                  an average under "10th", reading as a wrong low score. */}
              {!t.noPercentiles && (
                <thead>
                  <tr>
                    <th scope="col" className="cs-th cs-th-metric">{tr('tables.percentile')}</th>
                    {PERCENTILE_COLS.map((c) => (
                      <th key={c} scope="col" className="cs-th cs-th-pct">
                        {tr(c)}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {t.rows.map((r) => (
                  <tr key={r.label}>
                    <td className="cs-td cs-td-metric">{r.label}</td>
                    {r.values.map((v, i) => (
                      <td
                        key={i}
                        className={`cs-td cs-td-pct${
                          !t.noPercentiles && i === 2 ? ' is-median' : !t.noPercentiles && i === 5 ? ' is-mean' : ''
                        }`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {t.note && <Note text={t.note} />}
        </div>
      ))}

      {/* The GPA quintile strip — the no-rank mechanism made visible. */}
      {data.quintiles.length > 0 && (
        <>
          <Heading hint={data.gpaHint}>{data.gpaTitle ?? tr('cardLabels.gpaPercentiles')}</Heading>
          <div
            className="cs-quintiles"
            style={{
              gridTemplateColumns: `repeat(${Math.min(data.quintiles.length, 5)}, 1fr)`,
            }}
          >
            {data.quintiles.map((q) => (
              <div key={q.label} className="cs-quintile">
                <div className="cs-quintile-label text-muted">{q.label}</div>
                {/* A GPA band ("4.08–4.28") is digit–dash–digit, which an RTL
                    paragraph lays out reversed ("4.28–4.08"). It is a figure,
                    never prose, so it is always isolated left-to-right. */}
                <div className="cs-quintile-gpa"><bdi dir="ltr">{q.gpa}</bdi></div>
                {q.detail && (
                  <div className="cs-quintile-detail text-muted">{q.detail}</div>
                )}
              </div>
            ))}
          </div>
          {data.gpaNote && <Note text={data.gpaNote} />}
        </>
      )}

      <div className="cs-split">
        {data.support.length > 0 && (
          <div>
            <Heading>
              {data.supportTitle ?? t('sections.learningDifferences')}
            </Heading>
            <Rows rows={data.support} />
            {hasLearningSupport && (
              <p className="cs-ls-link-row">
                {/* A button-like anchor that scrolls in place: the hash router
                    owns location.hash, so a raw "#topic-…" href would be read
                    as a route (the same reason SchoolDetail's sidebar does this). */}
                <a
                  className="cs-ls-link"
                  href="#topic-learning-support"
                  onClick={(e) => {
                    e.preventDefault()
                    document
                      .getElementById('topic-learning-support')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                >
                  {t('collegeSupport.seeLearningSupport')}
                </a>
              </p>
            )}
            {data.supportNote && <Note text={data.supportNote} />}
          </div>
        )}

        {data.middle.length > 0 && (
          <div>
            <Heading>{data.middleTitle ?? t('sections.middlePath')}</Heading>
            <Rows rows={data.middle} />
          </div>
        )}
      </div>

      <Flags flags={data.flags} />
      <SourceRow sources={data.sources} className="cs-src" />
    </div>
  )
}

/* ------------------------------------ 1f · verdict & visit checklist ------ */

export function VerdictBody({ data }: { data: Verdict }) {
  const { t } = useTranslation()
  return (
    <div className="cs-body">
      <Lead headline={data.headline} subhead={data.subhead} />

      <div className="cs-split">
        {data.points.length > 0 && (
          <div>
            <Heading>{data.verdictTitle ?? t('sections.whyItHoldsUp')}</Heading>
            <div className="cs-lever">
              {data.points.map((p) => (
                <div key={p.label} className="cs-lever-row">
                  <span className="cs-glyph">✓</span>
                  <span>
                    <strong>{p.label}</strong> — <RichText text={p.text} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* The tour checklist. Real checkboxes, deliberately uncontrolled: a
            parent ticks these off on a phone during a visit, and the state is
            worth nothing after the tour ends. */}
        {data.checklist.length > 0 && (
          <div>
            <Heading hint={t('sections.hintTickAsYouGo')}>
              {data.checklistTitle ?? t('sections.askOnTour')}
            </Heading>
            <div className="cs-checklist">
              {data.checklist.map((q, i) => (
                <label key={i} className="cs-check-row">
                  <input type="checkbox" className="cs-checkbox" />
                  <span>{localizeMoneyText(q)}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      <Flags flags={data.flags} />
      <SourceRow sources={data.sources} className="cs-src" />
    </div>
  )
}
