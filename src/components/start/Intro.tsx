import type { RefObject } from 'react'
import { questionsFor, type Mode } from '../../data/startWizard.ts'
import { Icon } from './icons.tsx'
import type { StartWords } from './words.ts'

type Props = {
  words: StartWords
  schoolCount: number
  headingRef: RefObject<HTMLHeadingElement | null>
  onStart: (mode: Mode) => void
}

/** The first screen: pick Quick or Thorough. This is what search engines read. */
export function Intro({ words: { w }, schoolCount, headingRef, onStart }: Props) {
  const modes = [
    { mode: 'quick', color: 'wz-c-basics' },
    { mode: 'thorough', color: 'wz-c-beyond' },
  ] as const
  return (
    <div className="wz">
      <p className="eyebrow">{w('eyebrow')}</p>
      <h1 className="wz-h1" ref={headingRef} tabIndex={-1}>{w('title')}</h1>
      <p className="wz-lede">{w('lede', { count: schoolCount })}</p>
      <div className="wz-modes">
        {modes.map(({ mode, color }) => {
          const count = questionsFor(mode).length
          return (
            <button key={mode} type="button" className={`wz-mode ${color}`} onClick={() => onStart(mode)}>
              <span className="wz-mode-kicker">{w(`mode.${mode}.name`)}</span>
              <span className="wz-mode-count">
                <span className="wz-mode-n">{count}</span>
                <span className="wz-mode-unit">{w('questionUnit', { count })}</span>
              </span>
              <span className="wz-mode-time">{w(`mode.${mode}.time`)}</span>
              <span className="wz-mode-desc">{w(`mode.${mode}.text`)}</span>
              <span className="wz-mode-go">{w(`mode.${mode}.go`)}<Icon name="arrow" /></span>
            </button>
          )
        })}
      </div>
      <ul className="wz-promises">
        {(['choice', 'skip', 'private'] as const).map((k) => (
          <li key={k}><Icon name="check" />{w(`promise.${k}`)}</li>
        ))}
      </ul>
    </div>
  )
}
