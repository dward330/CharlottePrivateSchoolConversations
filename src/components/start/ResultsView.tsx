import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { TOPIC_COMPARE, TOP_ROWS, questionsFor, type TopicId } from '../../data/startWizard.ts'
import { isRtl } from '../../lib/format.ts'
import { brandOf, comparableTopics, compareSchoolsFor } from '../../lib/manifest.ts'
import { toCompare, toSchool } from '../../lib/router.ts'
import type { SchoolFacts, WizardFacts } from '../../lib/startFacts.ts'
import { bandOf, courseLevel, matchSchools, type Band, type ListId, type ResultList } from '../../lib/startMatch.ts'
import type { RunState } from '../../lib/startUrl.ts'
import { useScrollEdges } from '../../lib/useScrollEdges.ts'
import { saidText } from './answers.ts'
import { Icon } from './icons.tsx'
import { SchoolRow } from './SchoolRow.tsx'
import type { StartWords } from './words.ts'

type Props = {
  words: StartWords
  facts: WizardFacts
  state: RunState
  headingRef: RefObject<HTMLHeadingElement | null>
  onList: (id: ListId | null) => void
  /** Open the whole list, or go back to its first TOP_ROWS. */
  onMore: (more: boolean) => void
  onChange: () => void
  onRestart: () => void
}

/** The research area a list opens on Compare. Its course rows are Upper School ones, so a
 *  list of younger children's courses opens nothing. */
function compareTopic(id: ListId, grade: Band | null): string | null {
  if (id === 'courses' && courseLevel(grade) !== 'upper') return null
  if (id === 'overall') return 'college-support'
  if (id === 'tuition') return 'financial-aid-tuition'
  if (id === 'near') return null
  return TOPIC_COMPARE[id]
}

/** A Compare link for a list's first TOP_ROWS, open or not, and how many of them it opens:
 *  Compare may not cover them all. Null when it covers fewer than two. */
function compareLink(list: ResultList, grade: Band | null): { href: string; n: number } | null {
  const topic = compareTopic(list.id, grade)
  if (!topic || !comparableTopics.some((t) => t.slug === topic)) return null
  const allowed = new Set(compareSchoolsFor(topic).map((s) => s.slug))
  const slugs = list.rows.slice(0, TOP_ROWS).map((r) => r.school.slug).filter((s) => allowed.has(s))
  return slugs.length > 1 ? { href: toCompare(topic, slugs), n: slugs.length } : null
}

export function ResultsView({ words, facts, state, headingRef, onList, onMore, onChange, onRestart }: Props) {
  const { w } = words
  const { answers } = state
  const results = useMemo(() => matchSchools(facts, state), [facts, state])
  const { lists } = results
  const open = lists.find((l) => l.id === state.list) ?? lists[0]
  const page = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLDivElement>(null)
  // On a phone the answers are folded, so the schools start higher up. Wider pages always show them.
  const [showSaid, setShowSaid] = useState(false)

  // On a phone the tabs are one row that scrolls sideways. Fade the side where tabs are hidden.
  useScrollEdges(page)
  // Keep the open tab in view. Only the row itself moves: scrollIntoView could move the page.
  const openId = open?.id
  useLayoutEffect(() => {
    const row = tabs.current
    const tab = row?.querySelector('[aria-selected="true"]')
    if (!row || !tab) return
    // Clear of the faded edge as well. The browser stops at either end of the row.
    const fade = 32
    const outer = row.getBoundingClientRect()
    const inner = tab.getBoundingClientRect()
    if (inner.left < outer.left + fade) row.scrollLeft += inner.left - outer.left - fade
    else if (inner.right > outer.right - fade) row.scrollLeft += inner.right - outer.right + fade
  }, [openId, words])

  const asked = questionsFor(state.mode)
  const said = asked.flatMap((q) => {
    const value = answers[q.id]
    const text = value === undefined ? null : saidText(q, value, words)
    return text === null ? [] : [{ id: q.id, cat: q.cat, text }]
  })

  const tabText = (id: ListId) =>
    id === 'overall' || id === 'tuition' || id === 'near' ? w(`list.${id}.tab`) : w(`topic.${id}.short`)
  /** Open another list, which starts at its first schools again. The open one stays as it is. */
  const show = (list: ResultList) => {
    if (list !== open) onList(list === lists[0] ? null : list.id)
  }

  /** Arrow keys, Home and End move between tabs, as a tab list should. */
  const onKeyDown = (e: KeyboardEvent) => {
    const i = lists.indexOf(open)
    const forward = isRtl() ? 'ArrowLeft' : 'ArrowRight'
    const back = isRtl() ? 'ArrowRight' : 'ArrowLeft'
    const n = lists.length
    const to = { [forward]: (i + 1) % n, [back]: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    show(lists[to])
    tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[to]?.focus({ preventScroll: true })
  }

  return (
    <div className="wz-res-wrap" ref={page}>
      <p className="eyebrow">{w('results.eyebrow')}</p>
      <h1 className="wz-h1" ref={headingRef} tabIndex={-1}>{w('results.title')}</h1>
      <p className="wz-lede">
        {w('results.summary', {
          fit: results.fits.length,
          total: facts.schools.length,
          answered: asked.filter((q) => answers[q.id] !== undefined).length,
          asked: asked.length,
        })}
      </p>
      {said.length > 0 && (
        <>
          <button
            type="button"
            className="wz-said-toggle"
            aria-expanded={showSaid}
            aria-controls="wz-said"
            onClick={() => setShowSaid(!showSaid)}
          >
            {w('results.answersAria')}<span className="wz-tab-n">{said.length}</span><Icon name="unfold" />
          </button>
          <ul className={showSaid ? 'wz-said is-open' : 'wz-said'} id="wz-said" aria-label={w('results.answersAria')}>
            {said.map((x) => <li key={x.id} className={`wz-c-${x.cat}`}>{x.text}</li>)}
          </ul>
        </>
      )}
      <div className="wz-actions">
        <button type="button" className="wz-btn" onClick={onChange}>{w('results.change')}</button>
        <button type="button" className="wz-btn" onClick={onRestart}>{w('startOver')}</button>
      </div>

      {results.noRatings && <p className="wz-note wz-note-gap">{w('results.noRatings')}</p>}

      {open && (
        <>
          <div className="wz-tabs" role="tablist" aria-label={w('results.listsAria')} ref={tabs} onKeyDown={onKeyDown}>
            {lists.map((l) => (
              <button
                key={l.id}
                type="button"
                role="tab"
                id={`wz-tab-${l.id}`}
                aria-controls="wz-list"
                aria-selected={l === open}
                tabIndex={l === open ? 0 : -1}
                className={`wz-tab wz-c-${l.cat}${l === open ? ' is-on' : ''}`}
                onClick={() => show(l)}
              >
                {tabText(l.id)}<span className="wz-tab-n">{l.rows.length}</span>
              </button>
            ))}
          </div>
          <section
            className={`wz-list wz-c-${open.cat}`}
            id="wz-list"
            role="tabpanel"
            aria-labelledby={`wz-tab-${open.id}`}
          >
            <OpenList key={open.id} words={words} facts={facts} list={open} state={state} ordered={!results.noRatings} onMore={onMore} />
          </section>
        </>
      )}

      {results.noFits && (
        <div className="wz-empty">
          <h2>{w('none.title')}</h2>
          <p>{w('none.text')}</p>
          {/* Only what this parent can change: a limit or a faith answer they gave. */}
          <ul>
            {(answers.budget ?? 'any') !== 'any' && <li>{w('none.tryBudget')}</li>}
            {(answers.faith ?? 'any') !== 'any' && <li>{w('none.tryFaith')}</li>}
          </ul>
          <button type="button" className="wz-btn" onClick={onChange}>{w('results.change')}</button>
        </div>
      )}

      {results.noList.map(({ topic, missing }) => (
        <SchoolsWithWhy
          key={topic}
          title={w('results.noList', { topic: w(`topic.${topic}.short`) })}
          schools={missing.map(({ school, gap }) => ({ school, why: words.gap(gap) }))}
        />
      ))}

      {results.leftOut.length > 0 && (
        <SchoolsWithWhy
          title={w('results.out', { count: results.leftOut.length })}
          schools={results.leftOut.map(({ school, reason }) => ({ school, why: words.reason(reason, school) }))}
          ruledOut
          open={results.noFits}
        />
      )}

      <p className="wz-fine">{w('results.fine')}</p>
    </div>
  )
}

/** Schools that are not on a list, each with the reason. A school ruled out by a must-have
 *  has its badge struck through; one that fits does not. */
function SchoolsWithWhy({ title, schools, ruledOut = false, open }: {
  title: string
  schools: { school: SchoolFacts; why: string }[]
  ruledOut?: boolean
  open?: boolean
}) {
  return (
    <details className="wz-out" open={open}>
      <summary>{title}</summary>
      <ul>
        {schools.map(({ school, why }) => (
          <li key={school.slug}>
            <span className={ruledOut ? 'wz-b is-out' : 'wz-b'} aria-hidden="true">{brandOf(school.slug).initials}</span>
            <a href={toSchool(school.slug)}>{school.name}</a>
            <span className="wz-out-why">{why}</span>
          </li>
        ))}
      </ul>
    </details>
  )
}

function OpenList({ words, facts, list, state, ordered, onMore }: {
  words: StartWords
  facts: WizardFacts
  list: ResultList
  state: RunState
  ordered: boolean
  onMore: (more: boolean) => void
}) {
  const { w } = words
  const { area } = state.answers
  const grade = bandOf(state.answers)
  const { id, rows, missing } = list
  const extra = rows.length - TOP_ROWS
  const link = compareLink(list, grade)
  // The Compare button always opens the first TOP_ROWS. A longer list has to say so, and any
  // list has to say when Compare covers only some of them.
  const shown = Math.min(rows.length, TOP_ROWS)
  const some = link !== null && link.n < shown
  const top = extra <= 0 && !some ? null : { top: shown, n: link?.n ?? 0 }
  const topicHow = (topic: TopicId) => {
    if (topic === 'aftercare' && !grade) return w('topic.aftercare.howAny')
    if (topic === 'courses') return w(`topic.courses.how.${courseLevel(grade)}`)
    return w(`topic.${topic}.how`)
  }
  const [title, how, compare] =
    id === 'overall'
      ? [
          w('list.overall.title'),
          w('list.overall.how'),
          top ? w(some ? 'list.overall.compareSome' : 'list.overall.compareTop', top) : w('list.overall.compare'),
        ]
      : id === 'tuition'
        ? [
            w('list.tuition.title'),
            w(`list.tuition.how.${grade ?? 'any'}`),
            top ? w('list.tuition.compareTop', top) : w('list.tuition.compare'),
          ]
        : id === 'near'
          ? [w('list.near.title'), w(ordered ? 'list.near.howFit' : 'list.near.howName', { area: w(`q.area.opt.${area}`) }), '']
          : [
              w(`topic.${id satisfies TopicId}.list`),
              topicHow(id),
              top ? w(some ? 'list.compareTopicSome' : 'list.compareTopicTop', top) : w('list.compareTopic'),
            ]

  // Opening the list puts a keyboard or screen-reader user at the first new school. Closing
  // it keeps them on the button, which has just moved up the page. Neither happens when the
  // page loads with the list already open.
  const { more } = state
  const listRef = useRef<HTMLOListElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const pressed = useRef(false)
  useEffect(() => {
    if (!pressed.current) return
    pressed.current = false
    if (more) listRef.current?.querySelectorAll<HTMLElement>('.wz-res-name')[TOP_ROWS]?.focus({ preventScroll: true })
    else buttonRef.current?.scrollIntoView({ block: 'nearest' })
  }, [more])

  return (
    <>
      <h2 className="wz-list-title">{title}</h2>
      <p className="wz-list-how">
        {/* Not on a list in name order, which ranks nothing. */}
        {(id !== 'near' || ordered) && <><strong>{w('list.howLabel')}</strong> </>}
        {id === 'ncPublic' && facts.ncPublic && (
          <>{w('topic.ncPublic.lead', { from: String(facts.ncPublic.from), to: String(facts.ncPublic.to) })} </>
        )}
        {how}
        {id === 'tuition' && rows.filter((r) => r.school.priceWithFees).map((r) => (
          <Fragment key={r.school.slug}> {w('list.tuition.fees', { school: r.school.name })}</Fragment>
        ))}
        {id === 'ncPublic' && <> <strong>{w('topic.ncPublic.note')}</strong></>}
      </p>
      <ol className="wz-res-list" id="wz-rows" ref={listRef}>
        {(more ? rows : rows.slice(0, TOP_ROWS)).map((row, i) => (
          <SchoolRow key={row.school.slug} words={words} row={row} place={i + 1} priceLeads={id === 'tuition'} />
        ))}
      </ol>
      {extra > 0 && (
        <button
          type="button"
          className="wz-btn wz-more"
          ref={buttonRef}
          aria-expanded={more}
          aria-controls="wz-rows"
          onClick={() => {
            pressed.current = true
            onMore(!more)
          }}
        >
          {more ? w('list.fewer') : w('list.more', { count: extra })}
        </button>
      )}
      {link && <a className="wz-compare" href={link.href}>{compare}<Icon name="arrow" /></a>}
      {missing.length > 0 && (
        <SchoolsWithWhy
          title={w('list.missing', { count: missing.length })}
          schools={missing.map(({ school, gap }) => ({ school, why: words.gap(gap) }))}
        />
      )}
    </>
  )
}
