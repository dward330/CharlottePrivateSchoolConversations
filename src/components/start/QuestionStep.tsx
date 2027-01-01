import type { RefObject } from 'react'
import { RANK_DONE, questionsFor, type Question, type TopicId } from '../../data/startWizard.ts'
import type { WizardFacts } from '../../lib/startFacts.ts'
import { ratedTopics } from '../../lib/startMatch.ts'
import { stepIndex, type RunState } from '../../lib/startUrl.ts'
import { answerTiles, helpText, saidText } from './answers.ts'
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
  /** Go on and keep the answer this question already has. */
  onNext: () => void
  /** Take the answer back and stay here. */
  onClear: () => void
  onBack: () => void
  onRestart: () => void
  onOrder: (order: TopicId[]) => void
}

/**
 * One question: the progress and the answers. It shows nothing about the results: a hint here would
 * spoil them, and let a parent change answers to get a school they already have in mind.
 */
export function QuestionStep(props: Props) {
  const { words, facts, state, question: q, headingRef, onAnswer, onSkip, onNext, onClear, onBack, onRestart, onOrder } = props
  const { w } = words
  const asked = questionsFor(state.mode)
  const at = stepIndex(state)
  const rated = ratedTopics(state)
  const tiles = answerTiles(q, words, facts)
  const saved = state.answers[q.id]
  /** An answer from an older link that no tile offers now, so it is shown in words. */
  const unlisted = q.kind !== 'rank' && saved !== undefined && !tiles.some((o) => o.value === saved) ? saidText(q, saved, words) : null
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

        {unlisted !== null && <p className="wz-note wz-note-gap">{w('savedAnswer', { answer: unlisted })}</p>}
        {q.kind !== 'rank' && (
          <div className="wz-tiles">
            {tiles.map((o) => {
              const on = saved === o.value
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
            {q.kind !== 'rank' && saved !== undefined ? (
              // Skip would delete a saved answer, so an answered question offers Next in its place.
              <>
                <button
                  type="button"
                  className="wz-link"
                  onClick={() => {
                    onClear()
                    // This button is about to go, and focus must not go with it.
                    headingRef.current?.focus({ preventScroll: true })
                  }}
                >
                  {w('clearAnswer')}
                </button>
                <button type="button" className="wz-btn wz-btn-go" onClick={onNext}>{w('next')}<Icon name="arrow" /></button>
              </>
            ) : (
              <button type="button" className="wz-btn wz-btn-skip" onClick={onSkip}>{w('skip')}</button>
            )}
            {q.kind === 'rank' && (
              <button type="button" className="wz-btn wz-btn-go" onClick={() => onAnswer(RANK_DONE)}>
                {w('seeResults')}<Icon name="arrow" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
