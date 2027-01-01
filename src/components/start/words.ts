// Turns the matching code's reasons, gaps and notes into sentences (src/lib/startMatch.ts
// returns codes and values only). One place, so a fact reads the same wherever it shows.

import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { valueMetricsForTopic } from '../../data/metricValues.ts'
import { hourLabel, isolateFigures, money, number } from '../../lib/format.ts'
import type { Quantity, SchoolFacts } from '../../lib/startFacts.ts'
import type { Fact, FitNote, Gap, LeftOutReason, Price } from '../../lib/startMatch.ts'

export type StartWords = {
  /** A `wizard.*` string, with its figures kept in order on a right-to-left page. */
  w: (key: string, values?: Record<string, string | number>) => string
  fact: (f: Fact) => string
  gap: (g: Gap) => string
  note: (n: FitNote) => string
  reason: (r: LeftOutReason, school: SchoolFacts) => string
  price: (p: Price) => string
  /** "Concord", "JrK–12", "No religious tie" */
  about: (school: SchoolFacts) => string[]
}

export function useStartWords(): StartWords {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  return useMemo(() => {
    const w: StartWords['w'] = (key, values) => isolateFigures(t(`wizard.${key}`, values ?? {}))

    /** "21 or more", "about 45 to 50", "about 20%" */
    const quantity = (q: Quantity, percent = false): string => {
      const show = (n: number) => (percent ? `${number(n)}%` : number(n))
      if (q.to !== undefined) {
        return t(q.how === 'about' ? 'wizard.num.aboutRange' : 'wizard.num.range', { from: show(q.n), to: show(q.to) })
      }
      return q.how === 'exact' ? show(q.n) : t(`wizard.num.${q.how}`, { n: show(q.n) })
    }
    /** 0.6236 → "62%" */
    const percent = (rate: number) => `${number(Math.round(rate * 100))}%`
    const counted = (code: string, n: number) => w(`fact.${code}`, { count: n, num: number(n) })
    const measured = (code: string, q: Quantity) => w(`fact.${code}`, { count: q.to ?? q.n, num: quantity(q) })

    // The same words Compare shows for each school's church tradition.
    const tradition = (school: SchoolFacts) =>
      valueMetricsForTopic('faith-spiritual-life', lang).find((m) => m.key === 'faith-tradition')?.values[school.slug] ?? ''

    const fact = (f: Fact): string => {
      switch (f.code) {
        case 'ratio':
          return w(`fact.ratio.${f.per}`, { num: quantity(f.q) })
        case 'ivy':
        case 'ivyPlus':
        case 'top75':
        case 'lac75':
        case 'power4':
          return w(`fact.${f.code}.${f.list}`, { n: number(f.n), of: number(f.of) })
        case 'courses':
        case 'subjects':
          return counted(`${f.code}.${f.level}`, f.n)
        case 'ncAdjusted':
          return w('fact.ncAdjusted', { percent: percent(f.rate) })
        case 'ncPooled':
        case 'ncBrief':
        case 'ncCampus':
          return w(`fact.${f.code}`, {
            percent: percent(f.accepted / f.applied),
            accepted: number(f.accepted),
            applied: number(f.applied),
            ...(f.code === 'ncCampus' ? { name: f.name } : {}),
          })
        case 'advanced': {
          const [a, b] = f.parts
          const type = (x: string) => t(`wizard.courseType.${x}`)
          return b
            ? w('fact.advancedTwo', { n1: number(a.n), type1: type(a.type), n2: number(b.n), type2: type(b.type) })
            : w('fact.advancedOne', { n: number(a.n), type: type(a.type) })
        }
        case 'areas':
        case 'departments':
        case 'stemClubs':
        case 'stemCourses':
        case 'd1':
        case 'p4':
        case 'arts':
        case 'support':
        case 'students':
          return counted(f.code, f.n)
        case 'sports':
          return counted(f.later ? 'sportsLater' : 'sports', f.n)
        case 'clubs':
          return measured(f.later ? 'clubsLater' : f.upperOnly ? 'clubsUpper' : 'clubs', f.q)
        case 'countries':
        case 'camps':
          return measured(f.code, f.q)
        case 'aid':
          return w(`fact.aid.${f.of}${f.fromK ? 'FromK' : ''}`, { num: quantity(f.q, true) })
        case 'pickup': {
          const until = hourLabel(f.until / 60)
          const time = f.friday === null ? until : t('wizard.num.withFriday', { time: until, friday: hourLabel(f.friday / 60) })
          if (f.lowerSchool) return w('fact.pickup.lowerSchool', { time })
          if (f.through === null) return w('fact.pickup.all', { time })
          const grade = number(f.through)
          return f.then === null
            ? w('fact.pickup.through', { time, grade })
            : w('fact.pickup.then', { time, grade, later: hourLabel(f.then / 60) })
        }
        case 'inCity':
          return w('fact.inCity', { city: f.city })
        case 'bus':
          return f.from ? w('fact.bus.from', { place: f.from }) : w('fact.bus.routes')
        case 'robotics':
          return w('fact.robotics')
      }
    }

    return {
      w,
      fact,
      gap: (g) => w(g.why === 'unknown' ? `gap.${g.topic}` : `gap.${g.why}.${g.topic}`),
      note: (n) =>
        n.code === 'lowerPriceForTk'
          ? w('note.lowerPriceForTk')
          : w(`note.${n.code}`, { amount: money(n.amount), ...('limit' in n ? { limit: money(n.limit) } : {}) }),
      reason: (r, school) =>
        r.code === 'overLimit'
          ? w('reason.overLimit', { amount: money(r.amount), limit: money(r.limit) })
          : w(`reason.${r.code}`, r.code === 'faithBased' ? { tradition: tradition(school) } : {}),
      price: (p) => w(`price.${p.band ?? 'lowest'}`, { amount: money(p.amount) }),
      about: (school) => [
        school.city,
        w(`span.${school.gradeSpan.from}`, { to: school.gradeSpan.to }),
        school.faithBased ? w('faithTie', { tradition: tradition(school) }) : w('noTie'),
      ],
    }
  }, [t, lang])
}
