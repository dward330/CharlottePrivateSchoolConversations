import { useMemo, useRef, type KeyboardEvent, type RefObject } from 'react'
import { TOPIC_COMPARE, questionsFor, type TopicId } from '../../data/startWizard.ts'
import { isRtl } from '../../lib/format.ts'
import { brandOf, comparableTopics, compareSchoolsFor } from '../../lib/manifest.ts'
import { toCompare, toSchool } from '../../lib/router.ts'
import type { WizardFacts } from '../../lib/startFacts.ts'
import { matchSchools, type ListId, type ResultList } from '../../lib/startMatch.ts'
import type { RunState } from '../../lib/startUrl.ts'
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
  onChange: () => void
  onRestart: () => void
}

/** The research area a list opens on Compare. */
function compareTopic(id: ListId): string | null {
  if (id === 'overall') return 'college-support'
  if (id === 'tuition') return 'financial-aid-tuition'
  if (id === 'near') return null
  return TOPIC_COMPARE[id]
}

/** A Compare link for a list, when Compare covers the topic for two or more of its schools. */
function compareHref(list: ResultList): string | null {
  const topic = compareTopic(list.id)
  if (!topic || !comparableTopics.some((t) => t.slug === topic)) return null
  const allowed = new Set(compareSchoolsFor(topic).map((s) => s.slug))
  const slugs = list.rows.map((r) => r.school.slug).filter((s) => allowed.has(s))
  return slugs.length > 1 ? toCompare(topic, slugs) : null
}

export function ResultsView({ words, facts, state, headingRef, onList, onChange, onRestart }: Props) {
  const { w } = words
  const { answers } = state
  const results = useMemo(() => matchSchools(facts, state), [facts, state])
  const { lists } = results
  const open = lists.find((l) => l.id === state.list) ?? lists[0]
  const tabs = useRef<HTMLDivElement>(null)

  const asked = questionsFor(state.mode)
  const said = asked.flatMap((q) => {
    const value = answers[q.id]
    const text = value === undefined ? null : saidText(q, value, words)
    return text === null ? [] : [{ id: q.id, cat: q.cat, text }]
  })

  const tabText = (id: ListId) =>
    id === 'overall' || id === 'tuition' || id === 'near' ? w(`list.${id}.tab`) : w(`topic.${id}.short`)
  const show = (list: ResultList) => onList(list === lists[0] ? null : list.id)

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
    tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[to]?.focus()
  }

  return (
    <div className="wz-res-wrap">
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
        <ul className="wz-said" aria-label={w('results.answersAria')}>
          {said.map((x) => <li key={x.id} className={`wz-c-${x.cat}`}>{x.text}</li>)}
        </ul>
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
            <OpenList words={words} list={open} state={state} ordered={!results.noRatings} />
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

      {results.leftOut.length > 0 && (
        <details className="wz-out" open={results.noFits}>
          <summary>{w('results.out', { count: results.leftOut.length })}</summary>
          <ul>
            {results.leftOut.map(({ school, reason }) => (
              <li key={school.slug}>
                <span className="wz-b is-out" aria-hidden="true">{brandOf(school.slug).initials}</span>
                <a href={toSchool(school.slug)}>{school.name}</a>
                <span className="wz-out-why">{words.reason(reason, school)}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <p className="wz-fine">{w('results.fine')}</p>
    </div>
  )
}

function OpenList({ words, list, state, ordered }: { words: StartWords; list: ResultList; state: RunState; ordered: boolean }) {
  const { w } = words
  const { grade, area } = state.answers
  const { id } = list
  const [title, how, compare] =
    id === 'overall'
      ? [w('list.overall.title'), w('list.overall.how'), w('list.overall.compare')]
      : id === 'tuition'
        ? [w('list.tuition.title'), w(`list.tuition.how.${grade ?? 'any'}`), w('list.tuition.compare')]
        : id === 'near'
          ? [w('list.near.title'), w(ordered ? 'list.near.howFit' : 'list.near.howName', { area: w(`q.area.opt.${area}`) }), '']
          : [w(`topic.${id satisfies TopicId}.list`), w(id === 'aftercare' && !grade ? 'topic.aftercare.howAny' : `topic.${id}.how`), w('list.compareTopic')]
  const href = compareHref(list)
  return (
    <>
      <h2 className="wz-list-title">{title}</h2>
      <p className="wz-list-how">{how}</p>
      <ol className="wz-res-list">
        {list.rows.map((row, i) => (
          <SchoolRow key={row.school.slug} words={words} row={row} place={i + 1} priceLeads={id === 'tuition'} />
        ))}
      </ol>
      {href && <a className="wz-compare" href={href}>{compare}<Icon name="arrow" /></a>}
    </>
  )
}
