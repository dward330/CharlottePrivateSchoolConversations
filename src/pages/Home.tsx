import { useTranslation } from 'react-i18next'
import { topicLabel } from '../lib/labels.ts'
import {
  schools,
  topics,
  comparableTopics,
  topicsForSchool,
  researchDocCount,
  projectStats,
  generated,
  brandOf,
  hasTopicDefault,
  compareDefaultSlugsFor,
} from '../lib/manifest.ts'
import { SchoolBadge } from '../components/SchoolBadge.tsx'
import { NewFlag } from '../components/NewFlag.tsx'
import { StartBanner } from '../components/start/StartBanner.tsx'
import { isCompareNew, isSchoolNew } from '../lib/newContent.ts'
import { TopicGlyph } from '../components/TopicGlyph.tsx'
import { toSchool, toCompare, useNavigate } from '../lib/router.ts'
import { COMPARE_DEFAULT_TOPIC, COMPARE_DEFAULT_SCHOOLS } from '../lib/metrics.ts'

export function Home() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const stats = projectStats()
  /* The grid's cells open Compare on the standing default peer set rather than
     all eleven columns, matching what a bare /compare/ and a school page's
     compare link already open on (COMPARE_DEFAULT_SCHOOLS). Filtered through the
     manifest so column order stays stable and an unknown slug drops a column
     rather than crashing. */
  const compareSlugs = schools.map((s) => s.slug).filter((s) => COMPARE_DEFAULT_SCHOOLS.includes(s))
  /* A topic with its own default opens on it instead: a holder-default topic
     (Faith & Spiritual Life, plan `faithcompare`) on the schools that hold it.
     Admissions opens on the six, like College Support. */
  const cellSlugs = (topicSlug: string) =>
    hasTopicDefault(topicSlug) ? compareDefaultSlugsFor(topicSlug) : compareSlugs
  /* Every cell in this grid links into Compare, so it leads with the same topic
     Compare itself leads with (see COMPARE_DEFAULT_TOPIC and the matching
     ordering in Compare.tsx). Everything after keeps TOPIC_ORDER. (Admissions
     used to sit last, as the topic with no Compare value rows; plan
     `admissionscompare` gave it nineteen.)

     Done HERE and not in TOPIC_ORDER: that array is the reading order of a
     school DOSSIER, and reordering it would move College Support to the top
     of every school page.

     Built from `comparableTopics`, not `topics`: the grid is a Compare entry
     point, so it lists Compare's topics rather than every research area. */
  const homeTopics = [
    ...comparableTopics.filter((x) => x.slug === COMPARE_DEFAULT_TOPIC),
    ...comparableTopics.filter((x) => x.slug !== COMPARE_DEFAULT_TOPIC),
  ]

  return (
    <div className="page home">
      <header className="hero">
        <p className="eyebrow">{t('home.eyebrow')}</p>
        <h1>{t('home.title')}</h1>
        <p className="lede">
          {t('home.lede', {
            schools: stats.schools,
            topics: stats.topics,
            documents: stats.documents,
          })}
        </p>
        <StartBanner />
        <div className="hero-actions">
          <span className="cta-frame">
            <a
              className="btn primary"
              href="#schools"
              onClick={(e) => {
                // The hash router owns location.hash — scroll in place instead.
                e.preventDefault()
                document.getElementById('schools')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            >
              {t('home.ctaBrowse')}
            </a>
          </span>
          <span className="freshness">{t('home.freshness', { date: generated })}</span>
        </div>
        <div className="stat-strip hero-stats">
          <div className="stat-tile">
            <div className="stat-tile-val">{stats.schools}</div>
            <div className="stat-tile-label">
              {t('home.stats.schools', { count: stats.schools })}
            </div>
          </div>
          <div className="stat-tile">
            <div className="stat-tile-val">{stats.topics}</div>
            <div className="stat-tile-label">
              {t('home.stats.topics', { count: stats.topics })}
            </div>
          </div>
          <div className="stat-tile">
            <div className="stat-tile-val">{stats.documents}</div>
            <div className="stat-tile-label">
              {t('home.stats.documents', { count: stats.documents })}
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="schools-h" className="block" id="schools">
        <h2 id="schools-h">{t('home.schoolsHeading')}</h2>
        <div className="school-grid">
          {schools.map((s) => {
            const covered = topicsForSchool(s.slug)
            const docs = topics.reduce((sum, topic) => sum + researchDocCount(topic.slug, s.slug), 0)
            return (
              <a
                key={s.slug}
                className={isSchoolNew(s.slug) ? 'school-card nf-tabbed' : 'school-card'}
                href={toSchool(s.slug)}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(toSchool(s.slug))
                }}
                style={{ ['--brand' as string]: brandOf(s.slug).color }}
              >
                {isSchoolNew(s.slug) && <NewFlag variant="card" school />}
                <div className="school-card-head">
                  <SchoolBadge slug={s.slug} name={s.name} size={44} />
                  <div className="school-card-body">
                    <span className="school-card-name">{s.name}</span>
                    <span className="school-card-meta">
                      {/* The distilled-document count is a local-testing-only
                          corpus statistic, not information about the school, so
                          it NEVER ships to production. Dev keeps the combined
                          key; production shows only the area count through
                          `home.schoolCardAreas` ("9 Research Areas"). Not
                          `school.topics`: that key counts the cards inside one
                          area on the school page, and said "9 topics" here. Do
                          not remove the DEV guard or `docs` — both are live in dev. */}
                      {import.meta.env.DEV
                        ? t('home.schoolCardMeta', { topics: covered.length, documents: docs })
                        : t('home.schoolCardAreas', { count: covered.length })}
                    </span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="topics-h" className="block">
        <h2 id="topics-h">{t('home.topicsHeading')}</h2>
        <div className="topic-grid hairline-grid">
          {homeTopics.map((topic) => (
            <a
              key={topic.slug}
              className={isCompareNew(topic.slug) ? 'topic-cell nf-tabbed' : 'topic-cell'}
              href={toCompare(topic.slug, cellSlugs(topic.slug))}
              onClick={(e) => {
                e.preventDefault()
                navigate(toCompare(topic.slug, cellSlugs(topic.slug)))
              }}
            >
              {isCompareNew(topic.slug) && <NewFlag variant="cell" />}
              <span className="topic-cell-icon"><TopicGlyph slug={topic.slug} size={20} /></span>
              <span className="topic-name">{topicLabel(t, topic.slug, topic.name)}</span>
              <span className="topic-cta">{t('home.compareAll')}</span>
            </a>
          ))}
        </div>
      </section>

    </div>
  )
}
