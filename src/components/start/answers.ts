// The words on each answer tile, and the short form shown back on the results.

import { SCALES, SIZE_LIMITS, valuesOf, type Question } from '../../data/startWizard.ts'
import { money, number } from '../../lib/format.ts'
import type { WizardFacts } from '../../lib/startFacts.ts'
import type { StartWords } from './words.ts'

export type AnswerTile = {
  value: string
  label: string
  sub: string | null
  /** Filled bars of the three-bar meter, on a rating question only. */
  bars: number | null
}

export function answerTiles(q: Question, { w }: StartWords, facts: WizardFacts): AnswerTile[] {
  const tile = (value: string, label: string, sub: string | null = null): AnswerTile => ({ value, label, sub, bars: null })
  if (q.kind === 'rank') return []
  if (q.kind === 'rating') {
    return SCALES[q.scale].map((s) => ({
      value: s.value,
      // Financial aid is asked in its own words ("Yes, a large factor").
      label: w(q.id === 'aid' ? `q.aid.opt.${s.value}` : `answer.${q.scale}.${s.value}`),
      sub: null,
      bars: s.bars,
    }))
  }
  switch (q.id) {
    case 'grade':
      return valuesOf(q).map((v) => tile(v, w(`q.grade.opt.${v}`), w(`q.grade.sub.${v}`)))
    case 'faith':
      return valuesOf(q).map((v) => tile(v, w(`q.faith.opt.${v}`)))
    case 'budget':
      return valuesOf(q).map((v) =>
        tile(v, v === 'any' ? w('q.budget.noLimit') : w('q.budget.upTo', { amount: money(Number(v)) })))
    case 'area':
      return valuesOf(q).map((v) => {
        const count = facts.schools.filter((s) => s.area === v).length
        return tile(v, w(`q.area.opt.${v}`), v === 'any' ? null : w('q.area.schools', { count }))
      })
    case 'size': {
      const limits = { from: number(SIZE_LIMITS.mediumFrom), to: number(SIZE_LIMITS.mediumTo) }
      return valuesOf(q).map((v) => tile(v, w(`q.size.opt.${v}`), v === 'any' ? null : w(`q.size.sub.${v}`, limits)))
    }
  }
}

/** What the parent answered, in a few words, or null for "not important". */
export function saidText(q: Question, value: string, { w }: StartWords): string | null {
  if (q.kind === 'rank') return null
  if (q.kind === 'rating') {
    if (!SCALES[q.scale].find((s) => s.value === value)?.weight) return null
    if (q.id === 'aid') return w(`q.aid.said.${value}`)
    return w(`said.${value}`, { topic: w(`topic.${q.id}.short`) })
  }
  switch (q.id) {
    case 'grade':
      return w(`q.grade.opt.${value}`)
    case 'faith':
    case 'size':
      return w(`q.${q.id}.said.${value}`)
    case 'budget':
      return value === 'any' ? w('q.budget.saidNoLimit') : w('q.budget.saidUpTo', { amount: money(Number(value)) })
    case 'area':
      return value === 'any' ? w('q.area.saidAny') : w(`q.area.opt.${value}`)
  }
}

export function helpText(q: Question, { w }: StartWords, facts: WizardFacts): string {
  if (q.id === 'faith') {
    const faith = facts.schools.filter((s) => s.faithBased).length
    return w('q.faith.help', { faith, secular: facts.schools.length - faith })
  }
  if (q.id === 'bus') return w('q.bus.help', { count: facts.schools.filter((s) => s.bus).length })
  return w(`q.${q.id}.help`)
}
