// Unit tests for the Summer Schedule Builder's rule engine, src/lib/summerSchedule.ts
// (plan schedulebuilder). Run: npm run test:summerbuilder
//
// The engine is a pure module that imports types only, so Node loads the .ts
// directly (type stripping). Every test builds its own plan, so each asserts one
// rule in isolation. The fixture is the design prototype's own 2026 rows and
// rates, never the app's live data: see scripts/fixtures/summer_schedule_fixture.mjs.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  addPick,
  ageRange,
  builderCamps,
  campsIn,
  clashFor,
  clearPlan,
  compactName,
  dropIneligibleLunch,
  emptyPlan,
  offDates,
  otherSessions,
  removePick,
  setAfterTier,
  setAfterTierAll,
  setLunch,
  setLunchAll,
  summary,
  toggleCare,
  toggleCareAll,
  week,
} from '../src/lib/summerSchedule.ts'
import {
  CATALOG,
  SEASON,
  RATES,
  LUNCH,
  HOURS,
  examplePlan,
  AGE_CATALOG,
  AGE_SEASON,
  AGE_LUNCH,
  AGE_RATES,
  AGE_AS_OF,
  AGE_PROGRAM,
  JK_PROGRAM,
  JK_CAMPS,
  JK_RATES,
  JK_LUNCH,
  JK_HOURS,
  TIER_PROGRAM,
} from './fixtures/summer_schedule_fixture.mjs'
import { providenceDay } from '../src/data/summer/providence-day.ts'
import { cannon } from '../src/data/summer/cannon.ts'
import { charlotteChristian } from '../src/data/summer/charlotte-christian.ts'

const ctx = { camps: builderCamps(CATALOG), season: SEASON, rates: RATES, lunch: LUNCH, hours: HOURS }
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
  const half = week(plan({ 2: [{ id: 1, start: 9 }] }, { 2: { lunch: 'lunch' } }), ctx, 2)
  assert.equal(half.lunchCost, 75)
  assert.equal(half.lunchIncluded, false)

  const two = week(plan({ 2: [{ id: 1, start: 9 }, { id: 2, start: 13 }] }, { 2: { lunch: 'lunch' } }), ctx, 2)
  assert.equal(two.lunchCost, 0)
  assert.equal(two.lunchIncluded, true)
  assert.ok(kinds(two.notes).includes('lunchAlreadyIncluded'))

  const full = week(plan({ 1: [{ id: 0, start: 9 }] }, { 1: { lunch: 'lunch' } }), ctx, 1)
  assert.equal(full.lunchCost, 0)
  assert.equal(full.lunchIncluded, true)

  const none = week(plan({}, { 5: { before: true, after: true, lunch: 'lunch' } }), ctx, 5)
  assert.equal(none.total, 0)
  assert.equal(none.has, false)
  assert.equal(summary(plan({}, { 5: { lunch: 'lunch' } }), ctx).total, 0)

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
  const { rows, hiddenByCamper } = campsIn(plan({}, {}, 2), ctx, 4)
  assert.equal(hiddenByCamper, 2)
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

/* ---------------------------------------------------------------------------
   Ages and lunch options (plan buildershape). The age school is the invented
   one in the fixture: ages 4–17, two camps listed by grade ("Rising K",
   "Rising 12th"), Swim and Splash (5) with lunch in its price, and two
   alternative lunch options under the 'never' rule.
   ------------------------------------------------------------------------- */

const actx = { camps: builderCamps(AGE_CATALOG, 'age'), season: AGE_SEASON, rates: AGE_RATES, lunch: AGE_LUNCH, hours: HOURS, basis: 'age' }
const aplan = (picks, care = {}, age = null) => ({ grade: null, age, picks, care })

test('ages a. the age filter hides out-of-range camps but keeps a picked one; chips span the rows', () => {
  assert.equal(actx.camps.length, 10) // an age school needs no grade fields on any row
  assert.deepEqual(ageRange(actx.camps), [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17])
  // Age 7 in S2: Robotics (9–12), Mini Chefs (4–6) and Teen Leadership (13–17) are out of range.
  const { rows, hiddenByCamper } = campsIn(aplan({}, {}, 7), actx, 2)
  assert.equal(hiddenByCamper, 3)
  assert.deepEqual(rows.map((c) => c.id).sort(), [0, 1, 3, 4])
  const picked = campsIn(aplan({ 2: [{ id: 2, start: 9 }] }, {}, 7), actx, 2)
  assert.ok(picked.rows.some((c) => c.id === 2))
  assert.equal(picked.hiddenByCamper, 2)
  assert.equal(campsIn(aplan({}), actx, 2).hiddenByCamper, 0) // no age chosen
})

test('ages b. an age clash is a conflict naming the camp’s ages and the camper’s age', () => {
  const w = week(aplan({ 2: [{ id: 2, start: 9 }] }, {}, 7), actx, 2)
  assert.deepEqual(w.conflicts, [{ kind: 'age', id: 2, min: 9, max: 12, age: 7 }])
  assert.ok(w.badIds.has(2))
  assert.deepEqual(week(aplan({ 2: [{ id: 2, start: 9 }] }, {}, 10), actx, 2).conflicts, [])
  // An age school never reads the grade, even if one is set.
  assert.deepEqual(week({ grade: 12, age: null, picks: { 2: [{ id: 2, start: 9 }] }, care: {} }, actx, 2).conflicts, [])
})

test('ages c. a camp listed by grade is never hidden or flagged, at any age', () => {
  for (let age = 4; age <= 17; age++) {
    const ids = campsIn(aplan({}, {}, age), actx, 2).rows.map((c) => c.id)
    assert.ok(ids.includes(3) && ids.includes(4), `age ${age}`)
    assert.deepEqual(week(aplan({ 2: [{ id: 3, start: 9 }] }, {}, age), actx, 2).conflicts, [], `age ${age}`)
  }
})

test('ages d. the never rule charges the chosen option on a full day and on a morning + an afternoon', () => {
  const full = week(aplan({ 2: [{ id: 0, start: 9 }] }, { 2: { lunch: 'lunchcare' } }), actx, 2)
  assert.equal(full.lunchIncluded, false)
  assert.equal(full.lunchCost, 25)
  assert.equal(full.total, 450)
  assert.equal(full.care.lunch, 'lunchcare')
  const halves = week(aplan({ 2: [{ id: 2, start: 9 }, { id: 1, start: 13 }] }, { 2: { lunch: 'lunchservice' } }), actx, 2)
  assert.equal(halves.lunchCost, 35)
  assert.equal(halves.total, 300 + 280 + 35)
  assert.equal(week(aplan({ 2: [{ id: 0, start: 9 }] }, { 2: { lunch: 'nosuch' } }), actx, 2).lunchCost, 0)
})

test('ages e. choosing the second option replaces the first: one charge of $35, not $60', () => {
  let p = setLunch(aplan({ 2: [{ id: 0, start: 9 }] }), 2, 'lunchcare')
  p = setLunch(p, 2, 'lunchservice')
  assert.deepEqual(p.care[2], { lunch: 'lunchservice' })
  assert.equal(week(p, actx, 2).lunchCost, 35)
  assert.equal(summary(p, actx).lunch, 35)
  const off = setLunch(setLunch(aplan({}, { 2: { before: true } }), 2, 'lunchcare'), 2, null)
  assert.deepEqual(off.care[2], { before: true })
})

test('ages f. setLunchAll sets one option on every booked week, then clears it; never an empty week', () => {
  const base = aplan({ 2: [{ id: 0, start: 9 }], 3: [{ id: 0, start: 9 }] }, { 3: { lunch: 'lunchservice' } })
  const on = setLunchAll(base, actx, 'lunchcare')
  assert.equal(on.care[2].lunch, 'lunchcare')
  assert.equal(on.care[3].lunch, 'lunchcare') // replaces the other option
  assert.equal(on.care[4], undefined)
  const off = setLunchAll(on, actx, 'lunchcare')
  assert.equal(off.care[2].lunch, undefined)
  assert.equal(off.care[3].lunch, undefined)
  assert.equal(setLunchAll(aplan({}), actx, 'lunchcare').care[1], undefined)
})

test('ages g. a camp whose price includes lunch makes lunch included under both rules; the note carries the price', () => {
  const w = week(aplan({ 5: [{ id: 5, start: 9 }] }, { 5: { lunch: 'lunchservice' } }), actx, 5)
  assert.equal(w.lunchIncluded, true)
  assert.equal(w.lunchCost, 0)
  assert.deepEqual(w.notes.filter((n) => n.kind === 'lunchAlreadyIncluded'), [{ kind: 'lunchAlreadyIncluded', price: 35 }])
  // The same camp under the fullDayOrHalves rule, in a half-day slot that would otherwise pay.
  const halfCamps = builderCamps({ camps: [{ ...AGE_CATALOG.camps[5], offerings: [{ session: 5, start: 9, end: 12 }], gradeMin: 1, gradeMax: 4 }] })
  const hctx = { camps: halfCamps, season: AGE_SEASON, rates: AGE_RATES, lunch: LUNCH, hours: HOURS }
  const h = week({ grade: null, picks: { 5: [{ id: 0, start: 9 }] }, care: { 5: { lunch: 'lunch' } } }, hctx, 5)
  assert.equal(h.lunchIncluded, true)
  assert.equal(h.lunchCost, 0)
  assert.deepEqual(h.notes.filter((n) => n.kind === 'lunchAlreadyIncluded'), [{ kind: 'lunchAlreadyIncluded', price: 75 }])
})

test('ages h. the two-half-days note appears only under fullDayOrHalves', () => {
  const halves = { 2: [{ id: 2, start: 9 }, { id: 1, start: 13 }] }
  assert.ok(!kinds(week(aplan(halves), actx, 2).notes).includes('twoHalfDays'))
  assert.ok(kinds(week(aplan(halves), { ...actx, lunch: { ...AGE_LUNCH, included: 'fullDayOrHalves' } }, 2).notes).includes('twoHalfDays'))
  assert.equal(AGE_AS_OF, '2026-08-01')
})

test('ages i. Providence Day: every baseline plan gives byte-identical totals under the new engine', () => {
  const base = JSON.parse(readFileSync(new URL('./fixtures/pd_builder_baseline.json', import.meta.url), 'utf8'))
  const sb = providenceDay.scheduleBuilder
  const pctx = { camps: builderCamps(providenceDay.catalog), season: sb.season, rates: sb.rates, lunch: sb.lunch, hours: sb.hours, basis: sb.basis }
  const names = Object.keys(base.plans)
  assert.equal(names.length, 12)
  for (const name of names) {
    const { plan: p, totals } = base.plans[name]
    // The baseline stores the one lunch option as 'on'; that option's id is 'lunch'.
    const care = Object.fromEntries(Object.entries(p.care).map(([k, v]) => [k, { ...v, ...(v.lunch === 'on' ? { lunch: 'lunch' } : {}) }]))
    const s = summary({ ...p, care }, pctx)
    const got = {
      tuition: s.tuition, care: s.care, lunch: s.lunch, registration: s.registration, total: s.total,
      days: s.days, nWeeks: s.nWeeks, nCamps: s.nCamps, conflicts: s.conflicts, notes: s.notes, perDay: s.perDay,
      weeks: s.weeks.filter((w) => w.has).map((w) => ({
        session: w.session, tuition: w.tuition, careCost: w.careCost, lunchCost: w.lunchCost, total: w.total,
        lunchIncluded: w.lunchIncluded, conflicts: w.conflicts.map((i) => i.kind), notes: w.notes.map((i) => i.kind),
      })),
    }
    assert.equal(JSON.stringify(got), JSON.stringify(totals), name)
  }
})

/* ---- also offered in another session (plan othersessions) ---- */

test('also a. Chess: row 4 in S3 counts the other Chess row and its own S5, never S3', () => {
  assert.deepEqual(otherSessions(plan({}), ctx, ctx.camps[4], 3), [4, 5, 6, 7, 8, 9])
  assert.deepEqual(otherSessions(plan({}), ctx, ctx.camps[5], 4), [3, 5, 6, 7, 8, 9])
})

test('also b. Camp Spirit: two rows of one name join up; a single-session camp gets none', () => {
  assert.deepEqual(otherSessions(plan({}), ctx, ctx.camps[12], 3), [4, 5, 7])
  assert.deepEqual(otherSessions(plan({}), ctx, ctx.camps[2], 2), []) // Tiny Uke Tunes, S2 only
  assert.deepEqual(otherSessions(plan({}), ctx, ctx.camps[9], 6), []) // a different name never counts
})

test('also c. a run never counts its own later weeks', () => {
  for (const s of [2, 3, 4]) assert.deepEqual(otherSessions(plan({}), ctx, ctx.camps[11], s), [])
})

test('also d. grade fit: a camper must fit the other row; with no camper the ranges must overlap', () => {
  const c = (id, gradeMin, gradeMax, session) => ({
    id, name: 'Same Camp', desc: '', category: 't', categoryLabel: 'T', gradeLabel: '', amount: 1,
    gradeMin, gradeMax, offerings: [{ session, start: 9, end: 12 }],
  })
  const two = { ...ctx, camps: [c(0, 0, 2, 1), c(1, 3, 5, 2)] }
  assert.deepEqual(otherSessions(plan({}, {}, 1), two, two.camps[0], 1), []) // grade 1 does not fit 3–5
  assert.deepEqual(otherSessions(plan({}), two, two.camps[0], 1), []) // K–2 and 3–5 do not overlap
  const three = { ...ctx, camps: [...two.camps, c(2, 0, 5, 3)] }
  assert.deepEqual(otherSessions(plan({}), three, three.camps[0], 1), [3])
  assert.deepEqual(otherSessions(plan({}, {}, 4), three, three.camps[1], 2), [3]) // grade 4 fits K–5
})

test('also e. ages: Discovery Day Camp in S2; an age camper must fit; a grade-listed row overlaps every age', () => {
  assert.deepEqual(otherSessions(aplan({}), actx, actx.camps[0], 2), [1, 3, 6])
  assert.deepEqual(otherSessions(aplan({}, {}, 7), actx, actx.camps[2], 2), []) // Robotics is 9–12
  assert.deepEqual(otherSessions(aplan({}), actx, actx.camps[2], 2), [7])
  const c = (id, extra, session) => ({
    id, name: 'Same Camp', desc: '', category: 't', categoryLabel: 'T', gradeLabel: '', amount: 1,
    ...extra, offerings: [{ session, start: 9, end: 12 }],
  })
  const pair = { ...actx, camps: [c(0, { ageMin: 4, ageMax: 6 }, 1), c(1, { ageMin: 9, ageMax: 12 }, 2), c(2, {}, 3)] }
  assert.deepEqual(otherSessions(aplan({}), pair, pair.camps[0], 1), [3]) // 9–12 does not overlap 4–6
  assert.deepEqual(otherSessions(aplan({}, {}, 10), pair, pair.camps[1], 2), [3])
  assert.deepEqual(otherSessions(aplan({}), pair, pair.camps[2], 3), [1, 2])
})

/* ---- check:summerbuilder on fixture modules (never live data) ---- */

const CHECK = new URL('./check_summer_builder.mjs', import.meta.url).pathname
const FIXTURE = new URL('./fixtures/summer_schedule_fixture.mjs', import.meta.url).pathname
const runCheck = (dir) => spawnSync(process.execPath, [CHECK, '--dir', dir], { encoding: 'utf8' })

/** A temp folder holding one module: a fixture program (the age one by default), cloned, then changed by `mutate` (JS source). */
function corrupted(mutate, program = 'AGE_PROGRAM') {
  const dir = mkdtempSync(join(tmpdir(), 'sbcheck-'))
  writeFileSync(
    join(dir, 'bad.ts'),
    `import { ${program} } from ${JSON.stringify(FIXTURE)}\nconst p = structuredClone(${program})\n${mutate}\nexport const bad = p\n`,
  )
  return dir
}

test('check a. the clean fixture modules pass (the age school, the JK bridge-care school and the tiered school)', () => {
  const r = runCheck(new URL('./fixtures/summer_builder_check', import.meta.url).pathname)
  assert.equal(r.status, 0, r.stdout + r.stderr)
  assert.match(r.stdout, /3 school\(s\) with a Schedule Builder, 21 camp rows, all consistent/)
  assert.equal(AGE_PROGRAM.scheduleBuilder.basis, 'age')
  assert.equal(JK_PROGRAM.scheduleBuilder.preKLabel, 'JK')
})

test('check c. registrationPer: \'unstated\' passes (the school does not say who pays; plan cannonschedulebuilder)', () => {
  const dir = corrupted("p.scheduleBuilder.registrationPer = 'unstated'")
  const r = runCheck(dir)
  rmSync(dir, { recursive: true })
  assert.equal(r.status, 0, r.stdout + r.stderr)
})

test('check b. every age label form passes when it agrees with ageMin/ageMax', () => {
  for (const [label, min, max] of [['8-12', 8, 12], ['8–12', 8, 12], ['9 - 12y', 9, 12], ['Ages 8–12', 8, 12], ['12', 12, 12], ['12y', 12, 12]]) {
    const dir = corrupted(`Object.assign(p.catalog.camps[2], { gradeLabel: ${JSON.stringify(label)}, ageMin: ${min}, ageMax: ${max} })`)
    const r = runCheck(dir)
    rmSync(dir, { recursive: true })
    assert.equal(r.status, 0, `${label}: ${r.stdout}`)
  }
})

for (const [name, mutate, message] of [
  ['an age label disagreeing with ageMin/ageMax', 'p.catalog.camps[2].ageMax = 13', /age label "9-12" is 9–12, but ageMin\/ageMax are 9–13/],
  ['a two-range label', "p.catalog.camps[2].gradeLabel = '5-8 / 9-12'", /holds two ranges; split it into one row per brochure row/],
  ['a row without ages whose label is not "Rising …"', "p.catalog.camps[3].gradeLabel = 'K'", /no ageMin\/ageMax, so its label must be a grade the school lists/],
  ['ageAsOf on a grade school', "p.scheduleBuilder.basis = 'grade'; delete p.catalog.agesNotGrades; for (const c of p.catalog.camps) { c.gradeMin = 1; c.gradeMax = 1; c.gradeLabel = '1' }", /ageAsOf is set, but basis is 'grade'/],
  ['a lunch option id missing from the Cost Planner', "p.scheduleBuilder.lunch.options[1].id = 'hotlunch'", /lunch option "hotlunch" is no Cost Planner add-on id/],
  ['a lunch option price differing from its add-on', 'p.scheduleBuilder.lunch.options[0].price = 30', /lunch option "lunchcare" is 30, but the Cost Planner's "lunchcare" add-on is 25/],
  ['an ageAsOf that is no real date', "p.scheduleBuilder.ageAsOf = '2026-02-30'", /ageAsOf "2026-02-30" is not a real YYYY-MM-DD date/],
  ['a registrationPer that is none of the three', "p.scheduleBuilder.registrationPer = 'perhaps'", /registrationPer "perhaps" is not 'family', 'camper' or 'unstated'/],
  ['an age builder whose Catalog heads its column Grades', 'delete p.catalog.agesNotGrades', /scheduleBuilder.basis is 'age', but catalog.agesNotGrades is false/],
]) {
  test(`check fails: ${name}`, () => {
    const dir = corrupted(mutate)
    const r = runCheck(dir)
    rmSync(dir, { recursive: true })
    assert.equal(r.status, 1, r.stdout)
    assert.match(r.stdout, message)
    assert.match(r.stdout, /check:summerbuilder — 1 failure\(s\)/)
  })
}

/* ---- plan charlottechristianschedulebuilder: JK, no combined rate, bridge care, a rising fee ---- */

const jctx = { camps: builderCamps(JK_PROGRAM.catalog), season: JK_PROGRAM.scheduleBuilder.season, rates: JK_RATES, lunch: JK_LUNCH, hours: JK_HOURS }

test('ccs a. no combined rate: both care blocks cost Before + After, with no Complete Care note', () => {
  const w = week(plan({ 1: [{ id: 0, start: 9 }, { id: 1, start: 13 }] }, { 1: { before: true, after: true } }), jctx, 1)
  assert.equal(w.careCost, 100)
  assert.equal(w.total, 500)
  assert.ok(!kinds(w.notes).includes('completeCare'))
  assert.equal(week(plan({ 1: [{ id: 0, start: 9 }, { id: 1, start: 13 }] }, { 1: { before: true } }), jctx, 1).careCost, 50)
})

test('ccs b. bridge care: a morning + an afternoon camp is bridgeCare with a note and $0 lunch; a lone morning has neither', () => {
  const both = week(plan({ 1: [{ id: 0, start: 9 }, { id: 1, start: 13 }] }), jctx, 1)
  assert.equal(both.bridgeCare, true)
  assert.equal(both.lunchIncluded, false)
  assert.equal(both.lunchCost, 0)
  assert.deepEqual(kinds(both.notes), ['bridgeCare'])
  const lone = week(plan({ 1: [{ id: 0, start: 9 }] }), jctx, 1)
  assert.equal(lone.bridgeCare, false)
  assert.ok(!kinds(lone.notes).includes('bridgeCare'))
  assert.ok(!kinds(lone.notes).includes('twoHalfDays'))
  assert.equal(week(plan({}), jctx, 1).bridgeCare, false)
  // A lone morning with After Care is still the existing gap conflict.
  assert.deepEqual(kinds(week(plan({ 1: [{ id: 0, start: 9 }] }, { 1: { after: true } }), jctx, 1).conflicts), ['afterGap'])
})

test('ccs c. single-sex from the grade label: the engine notes girls-only and boys-only rows', () => {
  assert.deepEqual(kinds(week(plan({ 2: [{ id: 3, start: 13 }] }), jctx, 2).notes), ['girlsOnly'])
  assert.deepEqual(kinds(week(plan({ 3: [{ id: 2, start: 9 }] }), jctx, 3).notes), ['boysOnly'])
})

test('ccs d. summary counts the base registration fee once; the rise is wording only', () => {
  const s = summary(plan({ 1: [{ id: 0, start: 9 }], 2: [{ id: 0, start: 9 }] }), jctx)
  assert.equal(s.registration, 35)
  assert.equal(s.total, 435)
})

test('ccs e. JK: a JK school passes with JK labels; a TK school printing JK fails', () => {
  const dir = corrupted("p.scheduleBuilder.preKLabel = 'TK'", 'JK_PROGRAM')
  const r = runCheck(dir)
  rmSync(dir, { recursive: true })
  assert.equal(r.status, 1, r.stdout)
  assert.match(r.stdout, /camp 0 "Slime Lab": gradeLabel "JK-6" does not parse/)
  const dir2 = corrupted("p.scheduleBuilder.preKLabel = 'JK'; p.catalog.camps[2].gradeLabel = 'TK-6 boys'; p.catalog.camps[2].gradeMin = -1", 'JK_PROGRAM')
  const r2 = runCheck(dir2)
  rmSync(dir2, { recursive: true })
  assert.match(r2.stdout, /gradeLabel "TK-6 boys" does not parse/)
})

for (const [name, mutate, message] of [
  ['a boys label without boysOnly', 'delete p.catalog.camps[2].boysOnly', /camp 2 "Flag Football": boysOnly must be set exactly when the name carries \(B\) or the grade label ends in " boys"/],
  ['a capital-G Girls label without girlsOnly', 'delete p.catalog.camps[3].girlsOnly', /camp 3 "Spa Day": girlsOnly must be set exactly when the name carries \(G\) or the grade label ends in " girls"/],
  ['girlsOnly with no (G) and no girls label', 'p.catalog.camps[0].girlsOnly = true', /camp 0 "Slime Lab": girlsOnly must be set exactly/],
  ['a rise not above the base fee', 'p.scheduleBuilder.registrationRise.amount = 35', /registrationRise.amount 35 is not above rates.registration 35/],
  ['a rise date outside the season year', "p.scheduleBuilder.registrationRise.afterDate = '2026-05-18'", /registrationRise.afterDate 2026-05-18 is not in season.year 2027/],
  ['a rise date on or after the first camp day', "p.scheduleBuilder.registrationRise.afterDate = '2027-06-07'", /registrationRise.afterDate 2027-06-07 is not before the first camp day, 2027-06-07/],
  ['a rise date that is no real date', "p.scheduleBuilder.registrationRise.afterDate = '2027-02-30'", /registrationRise.afterDate "2027-02-30" is not a real YYYY-MM-DD date/],
  ['a rise no fee note names', 'p.costPlanner.fees.pop()', /registrationRise.amount \$45 appears in none of the Cost Planner's fee notes/],
  ['bridgeCare with a lunch option', "p.scheduleBuilder.lunch.options = [{ id: 'before', price: 50 }]", /lunch.options is not empty under 'bridgeCare'; that rule sells no lunch/],
  ['a preKLabel that is neither TK nor JK', "p.scheduleBuilder.preKLabel = 'PK'", /preKLabel "PK" is neither 'TK' nor 'JK'/],
]) {
  test(`check fails (JK school): ${name}`, () => {
    const dir = corrupted(mutate, 'JK_PROGRAM')
    const r = runCheck(dir)
    rmSync(dir, { recursive: true })
    assert.equal(r.status, 1, r.stdout)
    assert.match(r.stdout, message)
  })
}

test("check fails: 'never' with no lunch option", () => {
  const dir = corrupted('p.scheduleBuilder.lunch.options = []')
  const r = runCheck(dir)
  rmSync(dir, { recursive: true })
  assert.equal(r.status, 1, r.stdout)
  assert.match(r.stdout, /lunch.options is empty under 'never'; that rule sells at least one lunch/)
  assert.match(r.stdout, /check:summerbuilder — 1 failure\(s\)/)
})

test('check: a set completeCare still needs its fee note; an absent one needs none', () => {
  const dir = corrupted('p.scheduleBuilder.rates.completeCare = 95', 'JK_PROGRAM')
  const r = runCheck(dir)
  rmSync(dir, { recursive: true })
  assert.match(r.stdout, /rates.completeCare \$95 appears in none of the Cost Planner's fee notes/)
  assert.equal(JK_PROGRAM.scheduleBuilder.rates.completeCare, undefined)
})

test('ccs i. Cannon: every baseline plan gives byte-identical totals under the new engine', () => {
  const base = JSON.parse(readFileSync(new URL('./fixtures/cannon_builder_baseline.json', import.meta.url), 'utf8'))
  const sb = cannon.scheduleBuilder
  const cctx = { camps: builderCamps(cannon.catalog, sb.basis), season: sb.season, rates: sb.rates, lunch: sb.lunch, hours: sb.hours, basis: sb.basis }
  const names = Object.keys(base.plans)
  assert.equal(names.length, 12)
  for (const name of names) {
    const { plan: p, totals } = base.plans[name]
    const s = summary(p, cctx)
    const got = {
      tuition: s.tuition, care: s.care, lunch: s.lunch, registration: s.registration, total: s.total,
      days: s.days, nWeeks: s.nWeeks, nCamps: s.nCamps, conflicts: s.conflicts, notes: s.notes, perDay: s.perDay,
      weeks: s.weeks.filter((w) => w.has).map((w) => ({
        session: w.session, tuition: w.tuition, careCost: w.careCost, lunchCost: w.lunchCost, total: w.total,
        lunchIncluded: w.lunchIncluded, conflicts: w.conflicts.map((i) => i.kind), notes: w.notes.map((i) => i.kind),
      })),
    }
    assert.equal(JSON.stringify(got), JSON.stringify(totals), name)
  }
})

/* ---- plan charlottelatinschedulebuilder: After Care tiers, a named bundle, 'onCampus' lunch, half ages, vendor rows ---- */

const tsb = TIER_PROGRAM.scheduleBuilder
const tctx = { camps: builderCamps(TIER_PROGRAM.catalog, 'age'), season: tsb.season, rates: tsb.rates, lunch: tsb.lunch, hours: tsb.hours, basis: 'age' }
const tplan = (picks, care = {}, age = null) => ({ grade: null, age, picks, care })

test('lat a. tiers: Before + the bundle tier costs the combined rate and notes the $25 saving', () => {
  const k = week(tplan({ 1: [{ id: 2, start: 8.5 }, { id: 3, start: 12.5 }] }, { 1: { before: true, after: 'after2' } }), tctx, 1)
  assert.equal(k.careCost, 210)
  assert.deepEqual(k.notes.filter((n) => n.kind === 'completeCare'), [{ kind: 'completeCare', saving: 25 }])
  assert.equal(k.care.after, 'after2')
})

test('lat b. tiers: Before + the shorter tier is the two prices added, with no bundle note', () => {
  const k = week(tplan({ 1: [{ id: 2, start: 8.5 }, { id: 3, start: 12.5 }] }, { 1: { before: true, after: 'after1' } }), tctx, 1)
  assert.equal(k.careCost, 170)
  assert.ok(!kinds(k.notes).includes('completeCare'))
})

test('lat c. tiers: one tier alone costs its own price; an unknown id is no After Care', () => {
  const p = tplan({ 1: [{ id: 2, start: 8.5 }, { id: 3, start: 12.5 }] })
  assert.equal(week(setAfterTier(p, 1, 'after1'), tctx, 1).careCost, 95)
  assert.equal(week(setAfterTier(p, 1, 'after2'), tctx, 1).careCost, 160)
  const bogus = week(tplan(p.picks, { 1: { after: 'after9' } }), tctx, 1)
  assert.equal(bogus.careCost, 0)
  assert.equal(bogus.care.after, false)
  assert.equal(week(setAfterTier(setAfterTier(p, 1, 'after1'), 1, null), tctx, 1).careCost, 0)
})

test('lat d. tiers: setAfterTierAll sets one tier on every booked week, replaces another, then clears', () => {
  const p = tplan({ 1: [{ id: 2, start: 8.5 }], 2: [{ id: 3, start: 12.5 }] }, { 1: { after: 'after1' } })
  const on = setAfterTierAll(p, tctx, 'after2')
  assert.equal(on.care[1].after, 'after2')
  assert.equal(on.care[2].after, 'after2')
  const off = setAfterTierAll(on, tctx, 'after2')
  assert.equal(off.care[1].after, undefined)
  assert.equal(off.care[2].after, undefined)
})

test('lat e. a tierless school is unchanged: true/false After Care at afterCare, Complete Care on both', () => {
  const k = week(plan({ 1: [{ id: 0, start: 9 }] }, { 1: { before: true, after: true } }), ctx, 1)
  assert.equal(k.careCost, RATES.completeCare)
  assert.equal(k.care.after, true)
})

test('lat f. onCampus lunch: a full day and a morning + an afternoon may buy it; a lone morning may not, even with a stored choice', () => {
  const full = week(tplan({ 2: [{ id: 5, start: 8.5 }] }, { 2: { lunch: 'lunch' } }), tctx, 2)
  assert.equal(full.lunchEligible, true)
  assert.equal(full.lunchCost, 70)
  assert.equal(full.lunchIncluded, false)
  const halves = week(tplan({ 1: [{ id: 2, start: 8.5 }, { id: 3, start: 12.5 }] }, { 1: { lunch: 'lunch' } }), tctx, 1)
  assert.equal(halves.lunchEligible, true)
  assert.equal(halves.lunchCost, 70)
  assert.ok(!kinds(halves.notes).includes('twoHalfDays'))
  const lone = week(tplan({ 1: [{ id: 2, start: 8.5 }] }, { 1: { lunch: 'lunch' } }), tctx, 1)
  assert.equal(lone.lunchEligible, false)
  assert.equal(lone.lunchCost, 0)
  assert.equal(lone.care.lunch, null)
  assert.deepEqual(lone.notes, [])
})

test('lat g. onCampus lunch: a camp whose price includes lunch gives lunchAlreadyIncluded', () => {
  const k = week(tplan({ 1: [{ id: 1, start: 8.5 }] }, { 1: { lunch: 'lunch' } }), tctx, 1)
  assert.equal(k.lunchIncluded, true)
  assert.equal(k.lunchCost, 0)
  assert.deepEqual(k.notes.filter((n) => n.kind === 'lunchAlreadyIncluded'), [{ kind: 'lunchAlreadyIncluded', price: 70 }])
})

test('lat h. onCampus lunch: setLunchAll skips a lone-morning week; dropIneligibleLunch clears a stale choice', () => {
  const p = tplan({ 1: [{ id: 2, start: 8.5 }], 2: [{ id: 5, start: 8.5 }] })
  const on = setLunchAll(p, tctx, 'lunch')
  assert.equal(on.care[1]?.lunch, undefined)
  assert.equal(on.care[2].lunch, 'lunch')
  assert.equal(setLunchAll(on, tctx, 'lunch').care[2].lunch, undefined)
  const stale = tplan({ 1: [{ id: 2, start: 8.5 }] }, { 1: { lunch: 'lunch', before: true } })
  assert.deepEqual(dropIneligibleLunch(stale, tctx).care[1], { before: true })
  assert.equal(dropIneligibleLunch(on, tctx), on)
  // Any other rule: the plan comes back as it went in.
  const pd = plan({ 1: [{ id: 0, start: 9 }] }, { 1: { lunch: 'lunch' } })
  assert.equal(dropIneligibleLunch(pd, ctx), pd)
})

test('lat i. half ages: the chips add each half-year bound and start at the youngest age a camp takes', () => {
  assert.deepEqual(ageRange(tctx.camps), [3.5, 4, 4.5, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16])
  const camp = tctx.camps.find((c) => c.id === 0)
  const fits = (age) => campsIn(tplan({}, {}, age), tctx, 1).rows.includes(camp)
  assert.ok(fits(3.5))
  assert.ok(fits(4))
  assert.ok(fits(4.5))
  assert.ok(!fits(5))
  const clash = week(tplan({ 1: [{ id: 2, start: 8.5 }] }, {}, 3.5), tctx, 1)
  assert.deepEqual(clash.conflicts, [{ kind: 'age', id: 2, min: 5, max: 10, age: 3.5 }])
})

test('lat j. a vendor-priced row is listed and counted in other sessions, but never added', () => {
  const vendor = tctx.camps.find((c) => c.id === 4)
  assert.equal(vendor.vendorPriced, true)
  assert.equal(vendor.amount, 0)
  assert.ok(campsIn(tplan({}), tctx, 1).rows.includes(vendor))
  const p = tplan({})
  assert.equal(addPick(p, tctx, 4, 1, 8.5), p)
  assert.deepEqual(otherSessions(p, tctx, vendor, 1), [2])
})

for (const [name, mutate, message] of [
  ['a tier price differing from its add-on', 'p.scheduleBuilder.rates.afterTiers[0].price = 90', /After Care tier "after1" is 90, but the Cost Planner's "after1" add-on is 95/],
  ['afterCare differing from the last tier', 'p.scheduleBuilder.rates.afterCare = 95', /rates.afterCare is 95, but the last After Care tier "after2" is 160/],
  ['completeCareWith naming no tier', "p.scheduleBuilder.rates.completeCareWith = 'after9'", /rates.completeCareWith "after9" names no After Care tier/],
  ['a careBundleName with no combined rate', "delete p.scheduleBuilder.rates.completeCare; delete p.scheduleBuilder.rates.completeCareWith", /careBundleName names a combined care rate, but rates.completeCare is not set/],
  ['tiers out of order', 'p.scheduleBuilder.rates.afterTiers.reverse(); p.scheduleBuilder.rates.afterCare = 95; p.scheduleBuilder.hours.careClose = 16.5', /rates.afterTiers do not ascend by end/],
  ['a priceAtVendor row with a $ price', "p.catalog.camps[4].price = '$300'", /priceAtVendor, so price is the school's own words, never a "\$" figure, but it is "\$300"/],
  ['an amount-less row without priceAtVendor', 'delete p.catalog.camps[4].priceAtVendor', /camp 4 "Tennis Co.": no amount/],
  ['onCampus with no lunch option', 'p.scheduleBuilder.lunch.options = []', /lunch.options is empty under 'onCampus'/],
]) {
  test(`lat check fails: ${name}`, () => {
    const dir = corrupted(mutate, 'TIER_PROGRAM')
    const r = runCheck(dir)
    rmSync(dir, { recursive: true })
    assert.equal(r.status, 1, r.stdout)
    assert.match(r.stdout, message)
  })
}

test('lat check passes: a half-year label and the stray-space form "4 –7y"', () => {
  for (const [label, min, max] of [['3.5–4.5y', 3.5, 4.5], ['4 –7y', 4, 7], ['3.5-5y', 3.5, 5]]) {
    const dir = corrupted(`Object.assign(p.catalog.camps[0], { gradeLabel: ${JSON.stringify(label)}, ageMin: ${min}, ageMax: ${max} })`, 'TIER_PROGRAM')
    const r = runCheck(dir)
    rmSync(dir, { recursive: true })
    assert.equal(r.status, 0, `${label}: ${r.stdout}`)
  }
})

test('lat k. Charlotte Christian: every baseline plan gives byte-identical totals under the new engine', () => {
  const base = JSON.parse(readFileSync(new URL('./fixtures/christian_builder_baseline.json', import.meta.url), 'utf8'))
  const sb = charlotteChristian.scheduleBuilder
  const cctx = { camps: builderCamps(charlotteChristian.catalog, sb.basis), season: sb.season, rates: sb.rates, lunch: sb.lunch, hours: sb.hours, basis: sb.basis }
  const names = Object.keys(base.plans)
  assert.equal(names.length, 10)
  for (const name of names) {
    const { plan: p, totals } = base.plans[name]
    const s = summary(p, cctx)
    const got = {
      tuition: s.tuition, care: s.care, lunch: s.lunch, registration: s.registration, total: s.total,
      days: s.days, nWeeks: s.nWeeks, nCamps: s.nCamps, conflicts: s.conflicts, notes: s.notes, perDay: s.perDay,
      weeks: s.weeks.filter((w) => w.has).map((w) => ({
        session: w.session, tuition: w.tuition, careCost: w.careCost, lunchCost: w.lunchCost, total: w.total,
        lunchIncluded: w.lunchIncluded, conflicts: w.conflicts.map((i) => i.kind), notes: w.notes.map((i) => i.kind),
      })),
    }
    assert.equal(JSON.stringify(got), JSON.stringify(totals), name)
  }
})
