// DEV-ONLY harness for the Summer Schedule Builder (plan buildershape). NEVER SHIPS:
// main.tsx imports this file only behind `import.meta.env.DEV`, so `vite build`
// drops it, and it is in no route list, sitemap or link.
//
// It renders the real card on the invented fixture schools in
// scripts/fixtures/summer_schedule_fixture.mjs, the same objects the unit tests
// and check:summerbuilder's fixture module use:
//   /__dev/summer-builder/?fixture=age   an age school with two lunch options
//   /__dev/summer-builder/?fixture=pd    the design prototype's grade school
// The card sits in the same containers the school page uses, so the app's
// descendant CSS applies exactly as it does there. `?lang=` works as on any page.
// `&demo=1` (age fixture) clicks the card into the approved design's state after
// it mounts — a clash at age 7, Lunch Service and Lunch Care chosen, a camp with
// lunch in its price — so `design:capture` can record a filled card.

import { useEffect } from 'react'
import { ScheduleBuilderBody } from '../components/SummerScheduleBuilder.tsx'
import type { SummerProgram } from '../data/summerPrograms.ts'
import { AGE_PROGRAM, PD_PROGRAM } from '../../scripts/fixtures/summer_schedule_fixture.mjs'

const FIXTURES: Record<string, { program: SummerProgram; name: string; slug: string; brand: string }> = {
  age: { program: AGE_PROGRAM, name: 'Fixture Age School', slug: 'fixture-age', brand: '#1d4ed8' },
  pd: { program: PD_PROGRAM, name: 'Fixture Grade School', slug: 'fixture-pd', brand: '#be123c' },
}

/** The design's state, as the controls a parent would press, in order. */
const DEMO_STEPS = ['s2', 'p2-9', 'p1-13', 'care2lunch-lunchservice', 's3', 'p0-9', 'care3before', 'care3lunch-lunchcare', 's5', 'p5-9', 'care5after', 's2', 'a7']

export default function SummerBuilderHarness() {
  const params = new URLSearchParams(window.location.search)
  const key = params.get('fixture') ?? 'age'
  const f = FIXTURES[key] ?? FIXTURES.age
  const demo = key === 'age' && params.get('demo') === '1'
  useEffect(() => {
    if (!demo) return
    let alive = true
    void (async () => {
      for (const k of DEMO_STEPS) {
        await new Promise((r) => setTimeout(r, 40))
        if (!alive) return
        document.querySelector<HTMLElement>(`[data-fk="${k}"]`)?.click()
      }
      document.documentElement.dataset.harnessReady = '1'
    })()
    return () => {
      alive = false
    }
  }, [demo])
  return (
    <div className="app">
      <main>
        <div className="page school-page" style={{ '--brand': f.brand } as React.CSSProperties}>
          <div className="dossier-layout">
            <aside className="dossier-nav" />
            <main className="dossier-main">
              <section id="topic-summer-programs" className="topic-section">
                <div className="topic-section-head">
                  <h2>Summer Programs</h2>
                </div>
                <div className="note-cards">
                  <details
                    id="summer-programs/the-summer-schedule-builder"
                    data-card="summer-programs:scheduleBuilder"
                    className="note-card note-card-report note-card-su note-card-wide"
                    open
                  >
                    <summary>
                      <span className="note-card-head">
                        <span className="topic-title">The Summer Schedule Builder</span>
                        <span className="topic-teaser">{f.program.scheduleBuilder!.headline}</span>
                      </span>
                    </summary>
                    <div className="note-card-body">
                      <ScheduleBuilderBody program={f.program} slug={f.slug} schoolName={f.name} />
                    </div>
                  </details>
                </div>
              </section>
            </main>
          </div>
        </div>
      </main>
    </div>
  )
}
