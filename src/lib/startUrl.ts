// The Start Here wizard's whole state, written in the URL's hash (plan
// `startherewizard`):
//
//   /start/                                        the intro
//   /start/#v=1&mode=quick&at=budget&grade=upper   a question
//   /start/#v=1&mode=quick&at=results&grade=…      the results
//
// WHY THE HASH. A fragment is never sent to a server or in a referrer, so a
// parent's answers stay in their own browser and in the links they choose to share.
// Never move them to the query string: "We do not save your answers" depends on it.
//
// It must never start with `#/`, which is the legacy router's form (router.ts).
// Anything unknown is dropped, and a link we cannot read opens the intro.

import {
  QUESTIONS, RANK_DONE, TOPICS, questionsFor, valuesOf,
  type Mode, type QuestionId, type TopicId,
} from '../data/startWizard.ts'
import { ratedTopics, type Answers, type ListId } from './startMatch.ts'

export type WizardState =
  | { at: 'intro' }
  | {
      at: 'question' | 'results'
      mode: Mode
      /** The question on screen. Null on the results. */
      question: QuestionId | null
      answers: Answers
      skipped: QuestionId[]
      /** The parent's own order for the topics they rated, first counts most. */
      order: TopicId[]
      /** The open result list, when it is not the first one. */
      list: ListId | null
      /** The open list shows every school, not only the first TOP_ROWS. Results only. */
      more: boolean
    }
export type RunState = Exclude<WizardState, { at: 'intro' }>

const VERSION = '1'
export const INTRO: WizardState = { at: 'intro' }

const LISTS: readonly string[] = ['overall', 'tuition', 'near', ...TOPICS]

export function encodeStart(state: WizardState): string {
  if (state.at === 'intro') return ''
  const parts: [string, string][] = [
    ['v', VERSION],
    ['mode', state.mode],
    ['at', state.at === 'results' ? 'results' : state.question!],
  ]
  for (const q of questionsFor(state.mode)) {
    const answer = state.answers[q.id]
    if (answer !== undefined) parts.push([q.id, answer])
  }
  if (state.skipped.length) parts.push(['skip', state.skipped.join('.')])
  if (state.order.length) parts.push(['order', state.order.join('.')])
  if (state.at === 'results' && state.list) parts.push(['list', state.list])
  if (state.at === 'results' && state.more) parts.push(['more', '1'])
  return '#' + parts.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
}

/** The learning support answers before 2026-12-30, as they are now. Links with the old ones
 *  have been shared since 2026-12-29, so they keep working. */
const OLD_SUPPORT: Record<string, string> = { yes: 'very', maybe: 'some', no: 'not' }

export function decodeStart(hash: string): WizardState {
  const text = hash.replace(/^#/, '')
  if (!text || text.startsWith('/')) return INTRO
  const params = new URLSearchParams(text)
  const mode = params.get('mode')
  if (params.get('v') !== VERSION || (mode !== 'quick' && mode !== 'thorough')) return INTRO

  const asked = questionsFor(mode)
  const at = params.get('at')
  const question = at === 'results' ? null : asked.find((q) => q.id === at)?.id
  if (question === undefined) return INTRO

  const answers: Answers = {}
  for (const q of asked) {
    const written = params.get(q.id)
    const value = q.id === 'support' && written !== null ? (OLD_SUPPORT[written] ?? written) : written
    if (value === null) continue
    const old = q.kind === 'choice' ? (q.old ?? []) : []
    if (valuesOf(q).includes(value) || old.includes(value)) answers[q.id] = value
  }
  const named = (key: string) => [...new Set((params.get(key) ?? '').split('.'))]
  const skipped = named('skip').flatMap((id) => {
    const q = asked.find((x) => x.id === id)
    return q && answers[q.id] === undefined ? [q.id] : []
  })
  const rated = new Set(ratedTopics({ mode, answers, order: [] }).map((t) => t.id))
  const order = named('order').filter((id): id is TopicId => rated.has(id as TopicId))
  const list = params.get('list')
  return {
    at: question === null ? 'results' : 'question',
    mode,
    question,
    answers,
    skipped,
    order,
    list: question === null && list !== null && LISTS.includes(list) ? (list as ListId) : null,
    more: question === null && params.get('more') === '1',
  }
}

/* --------------------------------------------------- moving between steps -- */

export function startRun(mode: Mode): RunState {
  return { at: 'question', mode, question: QUESTIONS[0].id, answers: {}, skipped: [], order: [], list: null, more: false }
}

export function stepIndex(state: RunState): number {
  const asked = questionsFor(state.mode)
  return state.question === null ? asked.length : asked.findIndex((q) => q.id === state.question)
}

/** Past the last question is the results; before the first is the intro. */
export function goTo(state: RunState, index: number): WizardState {
  const asked = questionsFor(state.mode)
  if (index < 0) return INTRO
  if (index >= asked.length) return { ...state, at: 'results', question: null, list: null, more: false }
  return { ...state, at: 'question', question: asked[index].id, list: null, more: false }
}

export function answerQuestion(state: RunState, id: QuestionId, value: string): WizardState {
  const next: RunState = {
    ...state,
    answers: { ...state.answers, [id]: value },
    skipped: state.skipped.filter((x) => x !== id),
  }
  return goTo(next, stepIndex(state) + 1)
}

/** Take an answer back and stay on the question. That is not a skip: the parent may still answer. */
export function clearAnswer(state: RunState, id: QuestionId): RunState {
  const answers = { ...state.answers }
  delete answers[id]
  return { ...state, answers, order: state.order.filter((t) => t !== id) }
}

/** Only a question with no answer shows Skip, the ordering step aside: that one can drop an order. */
export function skipQuestion(state: RunState, id: QuestionId): WizardState {
  const answers = { ...state.answers }
  delete answers[id]
  return goTo(
    {
      ...state,
      answers,
      skipped: [...state.skipped.filter((x) => x !== id), id],
      // Skipping the ordering step means "no order": every rating counts as given.
      order: id === 'rank' ? [] : state.order.filter((t) => t !== id),
    },
    stepIndex(state) + 1,
  )
}

export function setOrder(state: RunState, order: TopicId[]): RunState {
  return { ...state, order }
}

export { RANK_DONE }
