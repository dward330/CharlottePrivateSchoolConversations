import type { RefObject } from 'react'
import { RANK_DONE, questionsFor, type Question, type TopicId } from '../../data/startWizard.ts'
import { brandOf } from '../../lib/manifest.ts'
import type { WizardFacts } from '../../lib/startFacts.ts'
import { mustHaves, ratedTopics } from '../../lib/startMatch.ts'
import { stepIndex, type RunState } from '../../lib/startUrl.ts'
import { answerTiles, helpText } from './answers.ts'
import { Icon } from './icons.tsx'
import { RankList } from './RankList.tsx'
import type { StartWords } from './words.ts'

type Props = {
  words: StartWords
  facts: WizardFacts
  state: RunState
  question: Question
  headingRef: RefObject<HTMLHeadingElement | null>
  onAnswer: (value: string) => void
  onSkip: () => void
  onBack: () => void
  onRestart: () => void
  onOrder: (order: TopicId[]) => void
}

/** One question: progress, the answers, and the schools still in the running. */
export function QuestionStep(props: Props) {
  const { words, facts, state, question: q, headingRef, onAnswer, onSkip, onBack, onRestart, onOrder } = props
  const { w } = words
  const asked = questionsFor(state.mode)
  const at = stepIndex(state)
  const rated = ratedTopics(state)
  const tiles = answerTiles(q, words, facts)
  const answerText = (topic: { id: TopicId; value: string }) => {
    const question = asked.find((x) => x.id === topic.id)!
    return answerTiles(question, words, facts).find((x) => x.value === topic.value)!.label
  }

  return (
    <div className="wz">
      <div className="wz-top-row">
        <span className="wz-step">{w('step', { n: at + 1, total: asked.length })}</span>
        <span className="wz-pill">{w(`mode.${state.mode}.name`)}</span>
        <button type="button" className="wz-link" onClick={onRestart}>{w('startOver')}</button>
      </div>
      <div className="wz-bar" aria-hidden="true">
        {asked.map((x, i) => {
          const done = state.answers[x.id] !== undefined ? ' is-done' : state.skipped.includes(x.id) ? ' is-skip' : ''
          return <i key={x.id} className={`wz-seg wz-c-${x.cat}${done}${i === at ? ' is-now' : ''}`} />
        })}
      </div>

      <section className={`wz-q wz-c-${q.cat}`} aria-labelledby="wz-q-title">
        <div className="wz-q-head">
          <span className="wz-kicker">{w(`category.${q.cat}`)}</span>
          {q.kind === 'choice' && q.must && <span className="wz-must">{w('mustHave')}</span>}
        </div>
        <h1 className="wz-q-title" id="wz-q-title" ref={headingRef} tabIndex={-1}>{w(`q.${q.id}.title`)}</h1>
        <p className="wz-q-help">{helpText(q, words, facts)}</p>

        {q.kind !== 'rank' && (
          <div className="wz-tiles">
            {tiles.map((o) => {
              const on = state.answers[q.id] === o.value
              return (
                <button
                  key={o.value}
                  type="button"
                  className={on ? 'wz-tile is-on' : 'wz-tile'}
                  aria-pressed={on}
                  onClick={() => onAnswer(o.value)}
                >
                  <span className="wz-mark" aria-hidden="true"><Icon name="check" size={14} stroke={3.5} /></span>
                  <span className="wz-tile-text">
                    <span className="wz-tile-label">{o.label}</span>
                    {o.sub && <span className="wz-tile-sub">{o.sub}</span>}
                  </span>
                  {o.bars !== null && (
                    <span className="wz-meter" aria-hidden="true">
                      {[1, 2, 3].map((n) => <i key={n} className={n <= o.bars! ? 'is-full' : undefined} />)}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        )}
        {q.kind === 'rank' &&
          (rated.length > 1
            ? <RankList words={words} rated={rated} answerText={answerText} onOrder={onOrder} />
            : <p className="wz-note">{w('rank.nothing')}</p>)}

        <div className="wz-q-foot">
          <button type="button" className="wz-btn" onClick={onBack}><Icon name="back" />{w('back')}</button>
          <div className="wz-q-foot-right">
            <button type="button" className="wz-btn wz-btn-skip" onClick={onSkip}>{w('skip')}</button>
            {q.kind === 'rank' && (
              <button type="button" className="wz-btn wz-btn-go" onClick={() => onAnswer(RANK_DONE)}>
                {w('seeResults')}<Icon name="arrow" />
              </button>
            )}
          </div>
        </div>
      </section>

      <Running words={words} facts={facts} state={state} />
    </div>
  )
}

/** Every school's badge, crossed out once a must-have leaves it out. */
function Running({ words, facts, state }: Pick<Props, 'words' | 'facts' | 'state'>) {
  const { w } = words
  const { grade, faith, budget } = state.answers
  const narrowed = grade !== undefined || (faith ?? 'any') !== 'any' || (budget ?? 'any') !== 'any'
  const schools = facts.schools.map((s) => ({ s, out: mustHaves(s, state.answers).out }))
  const total = schools.length
  return (
    <div className="wz-running">
      <span className="wz-running-text" role="status">
        {narrowed
          ? w('running.some', { fit: schools.filter((x) => !x.out).length, total })
          : w('running.all', { count: total })}
      </span>
      {/* The badges repeat the sentence beside them. The results name every school left out, and why. */}
      <div className="wz-strip" aria-hidden="true">
        {schools.map(({ s, out }) => {
          const { color, initials } = brandOf(s.slug)
          return (
            <span
              key={s.slug}
              className={out ? 'wz-b is-out' : 'wz-b'}
              style={out ? undefined : { background: color }}
              title={out ? w('running.badgeOut', { school: s.name, reason: words.reason(out, s) }) : s.name}
            >
              {initials}
            </span>
          )
        })}
      </div>
    </div>
  )
}
