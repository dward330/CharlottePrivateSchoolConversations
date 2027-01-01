// The Start Here wizard (plan `startherewizard`): 11 or 22 multiple-choice questions,
// then lists of schools to look at first.
//
// THE URL IS THE STATE. Every answer lives in the hash (src/lib/startUrl.ts) and
// nowhere else: no server, no localStorage. So a results link can be shared, a reload
// keeps the parent's place, and "We do not save your answers" is true.
//
// Each question is its own history entry, so Back goes back one question. The
// entries are written with quietPushUrl(), and only two moments are counted: a run
// started, and a run finished (countStartStep in src/lib/analytics.ts).

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useTranslation } from 'react-i18next'
import { loadMetricValuesOverlay } from '../data/metricValues.ts'
import { questionsFor, type Mode } from '../data/startWizard.ts'
import { Intro } from '../components/start/Intro.tsx'
import { QuestionStep } from '../components/start/QuestionStep.tsx'
import { ResultsView } from '../components/start/ResultsView.tsx'
import { useStartWords } from '../components/start/words.ts'
import { carryOverParams, countStartStep, quietPushUrl, quietReplaceUrl } from '../lib/analytics.ts'
import { syncCanonicalHash } from '../lib/canonicalHash.ts'
import { toStart } from '../lib/router.ts'
import { wizardFacts } from '../lib/startFactsApp.ts'
import {
  INTRO, answerQuestion, clearAnswer, decodeStart, encodeStart, goTo, setOrder, skipQuestion, startRun, stepIndex,
  type WizardState,
} from '../lib/startUrl.ts'

/** Our own signal that the hash was rewritten: pushState and replaceState fire none. */
const MOVED = 'csc:start'

function subscribe(cb: () => void): () => void {
  const events = ['popstate', 'hashchange', MOVED]
  for (const e of events) window.addEventListener(e, cb)
  return () => {
    for (const e of events) window.removeEventListener(e, cb)
  }
}

const urlOf = (state: WizardState) => carryOverParams(toStart()) + encodeStart(state)

/**
 * The run started on this page and not finished yet. A finish is counted only for
 * one of these, so a shared results link, a reload, and a second look after "Change
 * my answers" never add one. Module scope: it outlives a trip to a school page.
 */
let openRun: Mode | null = null

export function StartHere() {
  const { i18n } = useTranslation()
  const lang = i18n.language
  const words = useStartWords()
  const facts = wizardFacts()

  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => '')
  const state = useMemo(() => decodeStart(hash), [hash])

  // Church traditions come from Compare's research text, which has its own
  // translations. Wait for them, or the page would show a frame of English.
  const [readyLang, setReadyLang] = useState('en')
  useEffect(() => {
    let live = true
    void loadMetricValuesOverlay(lang).then(() => {
      if (live) setReadyLang(lang)
    })
    return () => {
      live = false
    }
  }, [lang])
  const ready = lang === 'en' || readyLang === lang

  // A new screen puts the reader at its heading. Not on the first one: the page
  // has only just opened, and moving focus then would skip the site's header.
  const heading = useRef<HTMLHeadingElement>(null)
  const screen = state.at === 'intro' ? 'intro' : `${state.at}:${state.question}`
  const shown = useRef(screen)
  useEffect(() => {
    if (shown.current === screen) return
    shown.current = screen
    heading.current?.focus({ preventScroll: true })
  }, [screen])

  const write = useCallback((next: WizardState, how: 'step' | 'inPlace' | { count: Parameters<typeof countStartStep>[0] }) => {
    const url = urlOf(next)
    try {
      if (how === 'inPlace') quietReplaceUrl(url)
      else if (how === 'step') quietPushUrl(url)
      else countStartStep(how.count, url)
    } catch {
      // A browser that refuses the History API still gets the next question.
      window.location.hash = encodeStart(next)
    }
    syncCanonicalHash()
    window.dispatchEvent(new Event(MOVED))
    if (how !== 'inPlace') window.scrollTo({ top: 0 })
  }, [])

  const begin = (mode: Mode) => {
    openRun = mode
    write(startRun(mode), { count: mode })
  }

  if (!ready) return <div className="page wz-page" />

  if (state.at === 'intro') {
    return (
      <div className="page wz-page">
        <Intro words={words} schoolCount={facts.schools.length} headingRef={heading} onStart={begin} />
      </div>
    )
  }

  /** Go on to the next question, or to the results. */
  const advance = (next: WizardState) => {
    if (next.at === 'results' && openRun === next.mode) {
      openRun = null
      write(next, { count: `${next.mode}/finished` })
    } else {
      write(next, 'step')
    }
  }
  const restart = () => write(INTRO, 'step')

  if (state.at === 'results') {
    return (
      <div className="page wz-page">
        <ResultsView
          words={words}
          facts={facts}
          state={state}
          headingRef={heading}
          onList={(list) => write({ ...state, list, more: false }, 'inPlace')}
          onMore={(more) => write({ ...state, more }, 'inPlace')}
          onChange={() => write(goTo(state, 0), 'step')}
          onRestart={restart}
        />
      </div>
    )
  }

  const question = questionsFor(state.mode)[stepIndex(state)]
  return (
    <div className="page wz-page">
      <QuestionStep
        words={words}
        facts={facts}
        state={state}
        question={question}
        headingRef={heading}
        onAnswer={(value) => advance(answerQuestion(state, question.id, value))}
        onSkip={() => advance(skipQuestion(state, question.id))}
        onNext={() => advance(goTo(state, stepIndex(state) + 1))}
        onClear={() => write(clearAnswer(state, question.id), 'inPlace')}
        onBack={() => write(goTo(state, stepIndex(state) - 1), 'step')}
        onRestart={restart}
        onOrder={(order) => write(setOrder(state, order), 'inPlace')}
      />
    </div>
  )
}
