// Unit tests for the Summer Schedule Builder's rule engine, src/lib/summerSchedule.ts
// (plan schedulebuilder). Run: npm run test:summerbuilder
//
// The engine is a pure module that imports types only, so Node loads the .ts
// directly (type stripping). Every test builds its own plan, so each asserts one
// rule in isolation. The fixture is the design prototype's own 2026 rows and
// rates, never the app's live data: see scripts/fixtures/summer_schedule_fixture.mjs.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  addPick,
  builderCamps,
  campsIn,
  clashFor,
  clearPlan,
  compactName,
  emptyPlan,
  offDates,
  removePick,
  summary,
  toggleCare,
  toggleCareAll,
  week,
} from '../src/lib/summerSchedule.ts'
import { CATALOG, SEASON, RATES, HOURS, examplePlan } from './fixtures/summer_schedule_fixture.mjs'

const ctx = { camps: builderCamps(CATALOG), season: SEASON, rates: RATES, hours: HOURS }
const kinds = (issues) => issues.map((i) => i.kind)
const plan = (picks, care = {}, grade = null) => ({ grade, picks, care })

test('1. the design example: $4,425 with 2 conflicts, then $3,855 with 0', () => {
  const p = examplePlan()
  const s = summary(p, ctx)
  assert.equal(s.tuition, 3915)
  assert.equal(s.care, 460)
  assert.equal(s.lunch, 0)
  assert.equal(s.registration, 50)
  assert.equal(s.total, 4425)
  assert.equal(s.conflicts, 2)
  assert.deepEqual(kinds(s.weeks[3].conflicts), ['overlap']) // S4: Rockets and All Star Baseball
  assert.deepEqual(kinds(s.weeks[6].conflicts), ['afterGap']) // S7: After Care, camp ends at 12
  assert.equal(s.days, 29) // 5 + 5 + 4 + 5 + 5 + 5
  assert.equal(s.nCamps, 10)
  assert.equal(s.nWeeks, 6)

  const fixed = toggleCare(removePick(p, 4, 6), 7, 'after')
  const f = summary(fixed, ctx)
  assert.equal(f.total, 3855)
  assert.equal(f.conflicts, 0)
  assert.equal(f.days, 29)
  assert.equal(f.perDay, 3855 / 29)
})

test('2. overlap: two morning camps clash 9–12; a morning and an afternoon do not', () => {
  const w = week(plan({ 2: [{ id: 1, start: 9 }, { id: 10, start: 9 }] }), ctx, 2)
  assert.deepEqual(w.conflicts, [{ kind: 'overlap', a: 1, b: 10, from: 9, to: 12 }])
  assert.deepEqual([...w.badIds].sort(), [1, 10])
  const ok = week(plan({ 2: [{ id: 1, start: 9 }, { id: 2, start: 13 }] }), ctx, 2)
  assert.deepEqual(ok.conflicts, [])
})

test('3. grade: a 2–3 camp for a rising 5th grader is a conflict; no grade set, none', () => {
  const picks = { 4: [{ id: 6, start: 9 }] }
  const w = week(plan(picks, {}, 5), ctx, 4)
  assert.deepEqual(w.conflicts, [{ kind: 'grade', id: 6, min: 2, max: 3, grade: 5 }])
  assert.deepEqual(week(plan(picks), ctx, 4).conflicts, [])
})

test('4. Before Care gap: afternoon-only week with Before Care; full day has none', () => {
  const w = week(plan({ 2: [{ id: 2, start: 13 }] }, { 2: { before: true } }), ctx, 2)
  assert.deepEqual(w.conflicts, [{ kind: 'beforeGap', first: 13, hours: 4 }])
  const full = week(plan({ 1: [{ id: 0, start: 9 }] }, { 1: { before: true } }), ctx, 1)
  assert.deepEqual(full.conflicts, [])
})

test('5. After Care gap: morning-only week with After Care; full day has none', () => {
  const w = week(plan({ 2: [{ id: 1, start: 9 }] }, { 2: { after: true } }), ctx, 2)
  assert.deepEqual(w.conflicts, [{ kind: 'afterGap', last: 12, hours: 4 }])
  const full = week(plan({ 1: [{ id: 0, start: 9 }] }, { 1: { after: true } }), ctx, 1)
  assert.deepEqual(full.conflicts, [])
})

test('6. Complete Care: both on costs the bundled rate and notes the $20 saving', () => {
  const w = week(plan({ 1: [{ id: 0, start: 9 }] }, { 1: { before: true, after: true } }), ctx, 1)
  assert.equal(w.careCost, 220)
  assert.deepEqual(w.notes.filter((n) => n.kind === 'completeCare'), [{ kind: 'completeCare', saving: 20 }])
})

test('7. lunch: charged for one half-day camp; included for AM + PM or a full day; free in an empty week', () => {
  const half = week(plan({ 2: [{ id: 1, start: 9 }] }, { 2: { lunch: true } }), ctx, 2)
  assert.equal(half.lunchCost, 75)
  assert.equal(half.lunchIncluded, false)

  const two = week(plan({ 2: [{ id: 1, start: 9 }, { id: 2, start: 13 }] }, { 2: { lunch: true } }), ctx, 2)
  assert.equal(two.lunchCost, 0)
  assert.equal(two.lunchIncluded, true)
  assert.ok(kinds(two.notes).includes('lunchAlreadyIncluded'))

  const full = week(plan({ 1: [{ id: 0, start: 9 }] }, { 1: { lunch: true } }), ctx, 1)
  assert.equal(full.lunchCost, 0)
  assert.equal(full.lunchIncluded, true)

  const none = week(plan({}, { 5: { before: true, after: true, lunch: true } }), ctx, 5)
  assert.equal(none.total, 0)
  assert.equal(none.has, false)
  assert.equal(summary(plan({}, { 5: { lunch: true } }), ctx).total, 0)

  const twoNoLunch = week(plan({ 2: [{ id: 1, start: 9 }, { id: 2, start: 13 }] }), ctx, 2)
  assert.ok(kinds(twoNoLunch.notes).includes('twoHalfDays'))
})

test('8. production: picked from S3, stored under S2, billed once, continues in S3 and S4', () => {
  let p = addPick(emptyPlan(), ctx, 11, 3, 9)
  assert.deepEqual(p.picks, { 2: [{ id: 11, start: 9 }] })
  const s = summary(p, ctx)
  assert.equal(s.weeks[1].tuition, 1275)
  assert.equal(s.weeks[2].tuition, 0)
  assert.equal(s.weeks[3].tuition, 0)
  assert.equal(s.tuition, 1275)
  assert.equal(s.nCamps, 1)
  assert.ok(kinds(s.weeks[1].notes).includes('audition'))
  assert.deepEqual(s.weeks[2].notes.filter((n) => n.kind === 'continues'), [{ kind: 'continues', id: 11, from: 2 }])
  assert.deepEqual(s.weeks[3].notes.filter((n) => n.kind === 'continues'), [{ kind: 'continues', id: 11, from: 2 }])
  assert.ok(!kinds(s.weeks[2].notes).includes('audition'))

  p = addPick(p, ctx, 12, 3, 9) // Camp Spirit, S3 full day
  assert.deepEqual(kinds(week(p, ctx, 3).conflicts), ['overlap'])
})

test('9. four-day pricing: the $255 Chess row in S3, a short-week note for June 19, 4 days', () => {
  const s = summary(plan({ 3: [{ id: 4, start: 13 }] }), ctx)
  const w = s.weeks[2]
  assert.equal(w.tuition, 255)
  assert.deepEqual(w.offDates, ['2026-06-19'])
  assert.deepEqual(w.notes.filter((n) => n.kind === 'shortWeek'), [{ kind: 'shortWeek', offDates: ['2026-06-19'], days: 4 }])
  assert.equal(w.days, 4)
  assert.equal(s.days, 4)
})

test('10. an off day that is not a Friday: a Tue–Fri session reports its Monday', () => {
  // 2027's Session 1: Monday, May 31 is Memorial Day.
  assert.deepEqual(offDates({ n: 1, dates: ['2027-06-01', '2027-06-02', '2027-06-03', '2027-06-04'] }), ['2027-05-31'])
  assert.deepEqual(offDates({ n: 2, dates: ['2027-06-07', '2027-06-08', '2027-06-09', '2027-06-10', '2027-06-11'] }), [])
})

test('11. extended hours: an 8am–5pm camp makes care overlap notes, never a gap conflict', () => {
  const b = week(plan({ 1: [{ id: 15, start: 8 }] }, { 1: { before: true } }), ctx, 1)
  assert.deepEqual(b.conflicts, [])
  assert.deepEqual(b.notes.filter((n) => n.kind === 'beforeOverlap'), [{ kind: 'beforeOverlap', first: 8 }])
  const a = week(plan({ 1: [{ id: 15, start: 8 }] }, { 1: { after: true } }), ctx, 1)
  assert.deepEqual(a.conflicts, [])
  assert.deepEqual(a.notes.filter((n) => n.kind === 'afterOverlap'), [{ kind: 'afterOverlap', last: 17 }])
})

test('12. totals: registration once across several weeks; perDay = total / days', () => {
  const p = plan({ 1: [{ id: 0, start: 9 }], 2: [{ id: 0, start: 9 }], 8: [{ id: 0, start: 9 }] })
  const s = summary(p, ctx)
  assert.equal(s.registration, 50)
  assert.equal(s.total, 540 * 3 + 50)
  assert.equal(s.days, 15)
  assert.equal(s.perDay, s.total / 15)
  assert.equal(summary(emptyPlan(), ctx).registration, 0)
  assert.equal(summary(emptyPlan(), ctx).perDay, 0)
})

test('13. clashFor: finds the pick a new camp would overlap, across a whole run', () => {
  const p = plan({ 2: [{ id: 1, start: 9 }] })
  const snick = ctx.camps[10]
  assert.equal(clashFor(p, ctx, snick, { session: 2, start: 9, end: 12 })?.id, 1)
  assert.equal(clashFor(p, ctx, ctx.camps[2], { session: 2, start: 13, end: 16 }), null)

  const rockets = plan({ 4: [{ id: 6, start: 9 }] })
  const mad = ctx.camps[11]
  assert.equal(clashFor(rockets, ctx, mad, { session: 2, start: 9, end: 16 })?.id, 6)
})

test('14. bulk care: on for every booked week, off again when all are on, never on an empty week', () => {
  const p = plan({ 1: [{ id: 0, start: 9 }], 3: [{ id: 4, start: 13 }] })
  const on = toggleCareAll(p, ctx, 'after')
  assert.deepEqual(on.care, { 1: { after: true }, 3: { after: true } })
  const off = toggleCareAll(on, ctx, 'after')
  assert.deepEqual(off.care, { 1: { after: false }, 3: { after: false } })
  const partial = toggleCareAll(toggleCare(p, 1, 'after'), ctx, 'after')
  assert.deepEqual(partial.care, { 1: { after: true }, 3: { after: true } })
  assert.equal(toggleCareAll(emptyPlan(), ctx, 'after').care[1], undefined)
})

test('the picker list: grade hides out-of-range camps but keeps a picked one; clear and compact names', () => {
  // Rising grade 2 in S4: Wizarding Minecraft (3–5) and Stones, Bones (4–8) are out of range.
  const { rows, hiddenByGrade } = campsIn(plan({}, {}, 2), ctx, 4)
  assert.equal(hiddenByGrade, 2)
  assert.ok(!rows.some((c) => c.id === 8 || c.id === 14))
  assert.ok(rows.some((c) => c.id === 11)) // a run lists in every week it covers
  // Rising grade 5: Rockets (2–3) is hidden, unless it is already picked.
  assert.ok(!campsIn(plan({}, {}, 5), ctx, 4).rows.some((c) => c.id === 6))
  assert.ok(campsIn(plan({ 4: [{ id: 6, start: 9 }] }, {}, 5), ctx, 4).rows.some((c) => c.id === 6))
  assert.equal(campsIn(plan({}), ctx, 4, { query: 'stones' }).rows.length, 1)
  assert.deepEqual(clearPlan(examplePlan()).picks, {})
  assert.equal(clearPlan(examplePlan()).grade, 3)
  assert.equal(compactName('IDEAS - Rockets and Design', ['IDEAS - ', "CK's "]), 'Rockets and Design')
  assert.equal(compactName('All Star Baseball Academy (B)'), 'All Star Baseball Academy')
})
