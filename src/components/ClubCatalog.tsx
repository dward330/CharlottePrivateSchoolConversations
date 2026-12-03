// The "Club Catalog & Overview" interest index — the expanded body of the
// Club Catalog card on the school detail page, replacing the generic prose
// renderer for schools with a structured entry (see data/clubCatalog.ts).
//
// Unlike the Academic Clubs layered read (ClubClusters), the club NAMES are the
// content here, so the whole roster stays visible and single-select filter chips
// narrow it. Recreates the design's "2a — Finalized" section using the app's own
// tokens (src/index.css): single-select chips ("Category · count", "All"
// default, accent fill when active), a live "Showing N of M" counter, a
// two-column club grid, honest division-note rows, and a SOURCES footer with a
// hide-sources toggle. Filter + hide-sources state reset whenever the card
// collapses (driven by the `open` prop from SchoolDetail).

import { useEffect, useRef, useState } from 'react'
import type { ClubCatalog } from '../data/clubCatalog.ts'
import { useTranslation } from 'react-i18next'
import { SourceRowRaw } from './SourceRow.tsx'
import { localizeMoneyText } from '../lib/format.ts'

const ALL = 'all'

export function ClubCatalogBody({ catalog }: { catalog: ClubCatalog }) {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<string>(ALL)
  const rootRef = useRef<HTMLDivElement>(null)

  // The card is an uncontrolled <details> owned by SchoolDetail; there is no
  // React open-state to prop-drill. Listen to the ancestor's native `toggle`
  // event and reset the filter whenever it collapses, so re-opening always
  // starts from "All" with sources shown — matching the design's default read.
  useEffect(() => {
    const details = rootRef.current?.closest('details')
    if (!details) return
    const onToggle = () => {
      if (!details.open) {
        setFilter(ALL)
      }
    }
    details.addEventListener('toggle', onToggle)
    return () => details.removeEventListener('toggle', onToggle)
  }, [])

  const total = catalog.clubs.length
  const noun = catalog.countNoun ?? t('cardLabels.clubs')
  const counts: Record<string, number> = {}
  for (const c of catalog.clubs) counts[c.cat] = (counts[c.cat] ?? 0) + 1

  const shown =
    filter === ALL ? catalog.clubs : catalog.clubs.filter((c) => c.cat === filter)
  const catFull = (key: string) =>
    catalog.categories.find((c) => c.key === key)?.full ?? key

  return (
    <div className="club-catalog" ref={rootRef}>
      <p className="club-verdict">
        <strong>{catalog.verdict}</strong>{' '}
        <span className="text-muted">{catalog.verdictHint}</span>
      </p>

      {/* Single-select filter chips — real buttons, accent fill when active. */}
      <div className="catalog-filters" role="group" aria-label={t('tables.filterClubsAria')}>
        <button
          type="button"
          className={filter === ALL ? 'catalog-chip is-active' : 'catalog-chip'}
          aria-pressed={filter === ALL}
          onClick={() => setFilter(ALL)}
        >
          {t('cardLabels.filterAllCount', { count: total })}
        </button>
        {catalog.categories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            className={filter === cat.key ? 'catalog-chip is-active' : 'catalog-chip'}
            aria-pressed={filter === cat.key}
            onClick={() => setFilter(cat.key)}
          >
            {cat.short} · {counts[cat.key] ?? 0}
          </button>
        ))}
        <span className="catalog-count" aria-live="polite">
          {t('cardLabels.showingCount', { shown: shown.length, total, noun })}
        </span>
      </div>

      {/* Two-column club grid inside a capped scroll frame, matching the
          Course Offerings pattern. A full roster runs long — 76 clubs is
          ~3,500px, about nine screens — which buries the division notes and
          sources below it. The filter chips above narrow the list; this caps
          whatever is left. */}
      <div className="catalog-scroll">
        <div className="catalog-grid">
          {shown.map((club) => (
            <div key={club.name} className="catalog-club">
              <div className="catalog-club-head">
                <span className="catalog-club-name">{club.name}</span>
                <span className="catalog-club-cat">{catFull(club.cat)}</span>
              </div>
              <div className="catalog-club-note text-muted">{club.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Division / honest-gap notes — younger divisions and login-gated rosters.
          Optional: a school that publishes none omits the block entirely rather
          than shipping an empty bordered container (the zero-items rule). */}
      {catalog.divisions && catalog.divisions.length > 0 && (
        <div className="catalog-divisions">
          {catalog.divisions.map((div) => (
            <div key={div.label} className="catalog-division">
              <span className="catalog-division-label">{div.label}</span>
              <span className="catalog-division-text">{localizeMoneyText(div.text)}</span>
              <span className="tag-outline catalog-division-tag">{div.tag}</span>
            </div>
          ))}
        </div>
      )}

      {/* The toggle now lives inside SourceRowRaw, which every area shares. */}
      <div className="catalog-foot">
        <SourceRowRaw className="catalog-src">
          <span className="catalog-src-text text-muted">{catalog.source}</span>
          {/* The pages behind the source line, as links (plan pdrevamp). */}
          {catalog.sourceLinks?.map((l) => (
            <a
              key={l.url}
              className="srcrow-item"
              href={l.url}
              target="_blank"
              rel="noreferrer noopener"
            >
              {l.label} ↗
            </a>
          ))}
        </SourceRowRaw>
      </div>
    </div>
  )
}
