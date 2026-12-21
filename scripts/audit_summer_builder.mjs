#!/usr/bin/env node
// audit:summerbuilder — the Summer Schedule Builder in a real browser (plan schedulebuilder).
//
//   npm run build && npx vite preview          # http://localhost:4173
//   npm run audit:summerbuilder                # en and ar, headless
//   npm run audit:summerbuilder -- --lang es,hi,ar --headed
//   npm run audit:summerbuilder -- --school cannon --lang en,ar
//
// Log it to a file; never pipe it through `tail`. It drives one school's card
// (`--school <slug>`, default providence-day; plan cannonschedulebuilder) with its
// live data and asserts, per locale:
//   - the card opens EMPTY: neutral banner, print disabled with the "add a camp" reason;
//   - a plan built through the UI, chosen BY RULE from that school's own rows (a
//     full-day camp in the first session that has one, two overlapping morning
//     camps in the next session with two, and a lone morning camp with After Care
//     in a later session), shows the total the engine's summary() computes for the
//     same picks, a
//     role="alert" banner with 2 items each carrying the Conflict tag, and print
//     disabled with the conflicts reason;
//   - fixing both conflicts gives the ok banner and an enabled print button;
//   - focus stays on the control used after Add, Remove, a care toggle and a grade chip;
//   - Print calls window.print once (stubbed), marks <html>, and under print media
//     shows #su-sb-print alone, whose registration line matches the school's
//     registrationPer; the PDF is ONE Letter page; in dark theme the sheet
//     is still black on white; afterprint removes the class and the sheet;
//   - print media WITHOUT the button (Ctrl+P) shows the dossier and no sheet;
//   - also offered (plan othersessions): in the first session with no camper, the
//     count badges equal the rows otherSessions() marks, each reads +N for its row's
//     N, the legend shows exactly when a badge does, focusing a badge opens a tip
//     whose text is its aria-label and names the engine's sessions, a tap opens the
//     tip and it is still open 500 ms later while a tap elsewhere closes it, and an
//     added camp's By week block carries the same category tag as its picker row;
//   - phone view (plan pickermobile): at 390px and 320px (touch) the picker has no
//     sideways scroll, every button and price lies inside its box, and the page is
//     no wider than the screen; at 390px the clipped <thead> is still rendered
//     (never display: none), above 0 and at most 1px tall, and the grades or ages
//     cell prints the locale's column name before its value; at 1280px the first
//     picker row is still a table row.
//
// A school with NO full-day camp (Charlotte Christian; plan
// charlottechristianschedulebuilder) gets its "full day" from a morning and an
// afternoon camp in one session instead, picked by the same rule. The run then
// also asserts each rule the school's data turns on:
//   - 'bridgeCare' lunch: that week shows the bridge-care chip and note, and no
//     lunch button;
//   - no `completeCare`: Before + After Care in that week cost both rates added,
//     and no Complete Care note appears;
//   - `registrationRise`: its line sits under the registration fee in the summary
//     and on the printed plan;
//   - `preKLabel: 'JK'`: the grade -1 chip reads the locale's JK label.
// Providence Day and Cannon have full-day camps, so their runs are unchanged.
//
// Plan charlottelatinschedulebuilder (Charlotte Latin) adds the rules its data
// turns on, each skipped for a school without it:
//   - `rates.afterTiers`: the plan's After Care uses the shortest tier's chip
//     (`care<n>after-<id>`); with Before + the `completeCareWith` tier the week
//     shows the combined note (named by `careBundleName` when set) and costs
//     `completeCare`; Before + the shorter tier costs both prices added, no note;
//     the bulk row offers one After Care button per tier;
//   - a full-day camp with `lunchIncluded` shows "Lunch included" in its week;
//   - 'onCampus' lunch: a morning + an afternoon week buys lunch and its total
//     equals week(); a lone-morning week shows no lunch button and the
//     lunchOnlyFullDay line;
//   - `priceAtVendor`: the row shows the vendor text and no Add button;
//   - half-year ages: a half-year chip exists, and choosing the youngest hides
//     a camp whose ages start above it;
//   - the printed plan carries the shorter tier's own After Care line (and no
//     bundle line), then the named bundle line, and the registration line.
//
// `--fixture` (plan buildershape) drives the DEV-ONLY harness instead, on the
// invented age school with two lunch options, so it needs `npm run dev`
// (default base http://localhost:5173):
//   npm run audit:summerbuilder -- --fixture [--lang es,hi,ar]
// It asserts the age chips and the "Age on …" line; that choosing an age hides an
// out-of-range camp and never a camp listed by grade; that an age clash shows the
// Conflict tag; that choosing Lunch Service after Lunch Care leaves one chosen and
// the week total equals the engine's; that the summary total equals summary();
// and that the printed plan (camper age, per-camper registration) is one Letter
// page in light and dark.
// It also loads the harness's picked state (`&demo=1`, with added and clash rows)
// at 320px and asserts the picker has no sideways scroll and every button and
// price lies inside its box (plan pickermobile).

import { chromium } from 'playwright'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { builderCamps, campsIn, otherSessions, summary, week } from '../src/lib/summerSchedule.ts'
import { AGE_PROGRAM } from './fixtures/summer_schedule_fixture.mjs'
import { settle } from './audit_scope.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const args = process.argv.slice(2)
const val = (f, d) => { const i = args.indexOf(f); return i === -1 ? d : args[i + 1] }
const FIXTURE = args.includes('--fixture')
const BASE = val('--base', FIXTURE ? 'http://localhost:5173' : 'http://localhost:4173').replace(/\/$/, '')
const HEADLESS = !args.includes('--headed')
const LANGS = val('--lang', 'en,ar').split(',')
const SHOTS = val('--shots', join(tmpdir(), 'audit-summerbuilder'))
mkdirSync(SHOTS, { recursive: true })

const SCHOOL = val('--school', 'providence-day')
const CARD = 'details[data-card="summer-programs:scheduleBuilder"]'
const PATH = `/school/${SCHOOL}/`
const HASH = '#summer-programs/the-summer-schedule-builder'

/* ---- the plan, chosen by rule from the school's own rows ---- */
const mod = FIXTURE ? {} : await import(new URL(`../src/data/summer/${SCHOOL}.ts`, import.meta.url).href)
const prog = Object.values(mod).find((x) => x?.scheduleBuilder)
if (!FIXTURE && !prog) {
  console.error(`✗ src/data/summer/${SCHOOL}.ts has no scheduleBuilder`)
  process.exit(2)
}
const sb = prog?.scheduleBuilder
const BASIS = sb?.basis ?? 'grade'
const ctx = prog ? { camps: builderCamps(prog.catalog, BASIS), season: sb.season, rates: sb.rates, lunch: sb.lunch, hours: sb.hours, basis: BASIS } : null
// No camper grade or age is set, so the plan holds only the conflicts built into it.
const NO_CAMPER = BASIS === 'age' ? { grade: null, age: null } : { grade: null }
let FULL, AM1, AM2, HALF, S_FULL, S_CLASH, S_GAP, S_EMPTY
// The full day's picks: one full-day camp, or (no full-day camp at all) a morning + an afternoon camp.
let FULL_PICKS = []
let HALVES = false
if (ctx) {
  const h = sb.hours
  // Single-session rows only: a multi-week run would bill and block other weeks.
  const at = (s, start, end) => ctx.camps.filter((c) => !c.run && !c.vendorPriced && c.offerings.some((o) => o.session === s && o.start === start && o.end === end))
  const ns = sb.season.sessions.map((x) => x.n)
  S_FULL = ns.find((s) => at(s, h.campStart, h.campEnd).length)
  if (S_FULL == null) {
    HALVES = true
    S_FULL = ns.find((s) => at(s, h.campStart, h.lunchStart).length && at(s, h.lunchEnd, h.campEnd).length)
  }
  S_CLASH = ns.find((s) => s > S_FULL && at(s, h.campStart, h.lunchStart).length >= 2)
  S_GAP = ns.find((s) => s > S_CLASH && at(s, h.campStart, h.lunchStart).length)
  S_EMPTY = [...ns].reverse().find((s) => ![S_FULL, S_CLASH, S_GAP].includes(s))
  if ([S_FULL, S_CLASH, S_GAP, S_EMPTY].some((x) => x == null)) {
    console.error(`✗ ${SCHOOL}: no sessions fit the audit's plan (full ${S_FULL}, clash ${S_CLASH}, gap ${S_GAP}, empty ${S_EMPTY})`)
    process.exit(2)
  }
  if (HALVES) {
    FULL = at(S_FULL, h.campStart, h.lunchStart)[0].id
    FULL_PICKS = [{ id: FULL, start: h.campStart }, { id: at(S_FULL, h.lunchEnd, h.campEnd)[0].id, start: h.lunchEnd }]
  } else {
    FULL = at(S_FULL, h.campStart, h.campEnd)[0].id
    FULL_PICKS = [{ id: FULL, start: h.campStart }]
  }
  ;[AM1, AM2] = at(S_CLASH, h.campStart, h.lunchStart).map((c) => c.id)
  HALF = at(S_GAP, h.campStart, h.lunchStart)[0].id
}
const name = (id) => ctx.camps.find((c) => c.id === id).name
const ST = sb?.hours.campStart
// After Care: one toggle, or with tiers (plan charlottelatinschedulebuilder) the
// shortest tier for the gap and the combined rate's tier for "both care on".
const TIERS = sb?.rates.afterTiers
const AFTER = TIERS ? TIERS[0].id : true
const AFTER_FK = TIERS ? `after-${TIERS[0].id}` : 'after'
const BUNDLE = TIERS ? sb.rates.completeCareWith ?? TIERS[TIERS.length - 1].id : true
const BUNDLE_FK = TIERS ? `after-${BUNDLE}` : 'after'
const planBad = ctx && { ...NO_CAMPER, picks: { [S_FULL]: FULL_PICKS, [S_CLASH]: [{ id: AM1, start: ST }, { id: AM2, start: ST }], [S_GAP]: [{ id: HALF, start: ST }] }, care: { [S_GAP]: { after: AFTER } } }
const planOk = ctx && { ...NO_CAMPER, picks: { [S_FULL]: FULL_PICKS, [S_CLASH]: [{ id: AM1, start: ST }], [S_GAP]: [{ id: HALF, start: ST }] }, care: { [S_GAP]: { after: false } } }
const want = ctx && { bad: summary(planBad, ctx), ok: summary(planOk, ctx) }
// The fixed plan with Before and After Care both on in the full-day week.
const planBoth = ctx && { ...planOk, care: { ...planOk.care, [S_FULL]: { before: true, after: BUNDLE } } }
const wantBoth = ctx && summary(planBoth, ctx)
/** A chrome template's longest literal stretch, to find its rendered text whatever the values. */
const lit = (tpl) => tpl.split(/\{\{[^}]+\}\}/).map((x) => x.trim()).sort((a, b) => b.length - a.length)[0]
// Weekdays of a session's Monday–Friday week with no camp: the month view's hatched days.
// The view draws only months that hold a camp day, so an off day in another month (PD's
// Monday, May 31) is outside it. Providence Day 2027: 2 (June 18, July 5); Cannon 2026: 1 (June 19).
const CAMP_MONTHS = new Set((sb?.season.sessions ?? []).flatMap((s) => s.dates.map((d) => d.slice(0, 7))))
const OFF_DAYS = (sb?.season.sessions ?? []).reduce((n, s) => {
  const first = Date.UTC(+s.dates[0].slice(0, 4), +s.dates[0].slice(5, 7) - 1, +s.dates[0].slice(8, 10), 12)
  const mon = first - (new Date(first).getUTCDay() - 1) * 86_400_000
  const week = Array.from({ length: 5 }, (_, i) => new Date(mon + i * 86_400_000).toISOString().slice(0, 10))
  return n + week.filter((d) => !s.dates.includes(d) && CAMP_MONTHS.has(d.slice(0, 7))).length
}, 0)
const REG_KEY = sb?.registrationPer === 'unstated' ? 'sheetRegistrationSeason' : sb?.registrationPer === 'camper' ? 'sheetRegistrationCamper' : 'sheetRegistration'

/* ---- chrome strings, with English as the fallback the app itself uses ---- */
const EN = JSON.parse(readFileSync(join(ROOT, 'src/locales/en.json'), 'utf8'))
const cat = (lang) => JSON.parse(readFileSync(join(ROOT, `src/locales/${lang}.json`), 'utf8'))
const B = (c, k) => c.summerPrograms?.builder?.[k] ?? EN.summerPrograms.builder[k]

const ARABIC_DIGITS = /[٠-٩۰-۹]/g
const digitsOf = (s) => Number(String(s).replace(ARABIC_DIGITS, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d) >= 0 ? '٠١٢٣٤٥٦٧٨٩'.indexOf(d) : '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[^0-9]/g, ''))

const fails = []
const check = (lang, ok, msg) => {
  console.log(`  ${ok ? '✓' : '✗'} [${lang}] ${msg}`)
  if (!ok) fails.push(`[${lang}] ${msg}`)
}

let browser
try {
  browser = await chromium.launch({ channel: 'chrome', headless: HEADLESS })
} catch {
  browser = await chromium.launch({ headless: HEADLESS })
}
try {
  await fetch(BASE + '/')
} catch (e) {
  console.error(`✗ ${BASE} is unreachable (${e.message}). Start ${FIXTURE ? 'npm run dev' : 'npm run build && npx vite preview'} first.`)
  process.exit(2)
}

async function openCard(context, lang) {
  const page = await context.newPage()
  await page.addInitScript(() => {
    window.__printCalls = 0
    window.print = () => { window.__printCalls++ }
  })
  await page.goto(`${BASE}${PATH}${lang === 'en' ? '' : `?lang=${lang}`}${HASH}`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector(`${CARD}[open]`, { timeout: 30_000 })
  await settle(page, 800)
  return page
}
const fk = (k) => `${CARD} [data-fk="${k}"]`
const activeFk = (page) => page.evaluate(() => document.activeElement?.getAttribute('data-fk') ?? document.activeElement?.tagName)
/** Click by keyboard, so focus starts on the control the way a keyboard user's does. */
async function press(page, key) {
  await page.focus(fk(key))
  await page.keyboard.press('Enter')
  await page.waitForTimeout(150)
}

/* ---- the phone view (plan pickermobile): below 720px the picker is row blocks ---- */
const colName = (c, byAge) => (byAge ? c.tables?.ages ?? EN.tables.ages : c.tables?.grades ?? EN.tables.grades)
/** No sideways scroll in any picker box or the page, and every button and price inside its box. */
async function phoneFits(page, lang, w) {
  const r = await page.evaluate((card) => {
    const boxes = [...document.querySelectorAll(`${card} .su-sb-scroll`)]
    const out = []
    for (const box of boxes) {
      const b = box.getBoundingClientRect()
      for (const el of box.querySelectorAll('.su-sb-btn, .as-td-fee')) {
        const e = el.getBoundingClientRect()
        if (e.left < b.left - 1 || e.right > b.right + 1) out.push(el.textContent.trim())
      }
    }
    return {
      n: boxes.length,
      scroll: boxes.map((x) => [x.scrollWidth, x.clientWidth]),
      outside: out,
      page: [document.documentElement.scrollWidth, window.innerWidth],
    }
  }, CARD)
  check(lang, r.n > 0 && r.scroll.every(([sw, cw]) => sw <= cw + 1), `${w}px: the picker has no sideways scroll (${r.scroll.map((x) => x.join('/')).join(', ') || 'no picker'})`)
  check(lang, r.outside.length === 0, `${w}px: every button and price lies inside the picker${r.outside.length ? ` (outside: ${r.outside.slice(0, 5).join('; ')})` : ''}`)
  check(lang, r.page[0] <= r.page[1], `${w}px: the page is no wider than the screen (${r.page.join('/')})`)
}

/* ---- plan charlottelatinschedulebuilder: tiers, onCampus lunch, vendor rows, half ages ---- */
async function latinRules(lang, c) {
  const h = sb.hours
  const at = (s, start, end) => ctx.camps.filter((x) => !x.run && !x.vendorPriced && x.offerings.some((o) => o.session === s && o.start === start && o.end === end))
  const ns = sb.season.sessions.map((x) => x.n)
  // A morning + an afternoon week and a lone-morning week, picked by rule from the school's rows.
  const sH = ns.find((s) => at(s, h.campStart, h.lunchStart).length && at(s, h.lunchEnd, h.campEnd).length)
  const sL = ns.find((s) => s !== sH && at(s, h.campStart, h.lunchStart).length)
  const am = at(sH, h.campStart, h.lunchStart)[0].id
  const pm = at(sH, h.lunchEnd, h.campEnd)[0].id
  const lone = at(sL, h.campStart, h.lunchStart)[0].id
  console.log(`  rules plan: S${sH} ${name(am)} + ${name(pm)}; S${sL} ${name(lone)} alone`)
  const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } })
  const page = await openCard(context, lang)
  await press(page, `s${sH}`)
  await press(page, `p${am}-${h.campStart}`)
  await press(page, `p${pm}-${h.lunchEnd}`)
  await press(page, `s${sL}`)
  await press(page, `p${lone}-${h.campStart}`)
  const wkTotal = async (s, id) => digitsOf(await page.locator(`${CARD} .su-sb-week:has([data-fk="x${s}-${id}"]) .su-sb-week-total`).innerText())
  const care = {}
  const engine = (s) => week({ ...NO_CAMPER, picks: { [sH]: [{ id: am, start: h.campStart }, { id: pm, start: h.lunchEnd }], [sL]: [{ id: lone, start: h.campStart }] }, care }, ctx, s)
  if (sb.lunch.included === 'onCampus') {
    const opt = sb.lunch.options[0].id
    const lfk = sb.lunch.options.length === 1 ? `care${sH}lunch` : `care${sH}lunch-${opt}`
    await press(page, lfk)
    care[sH] = { lunch: opt }
    check(lang, (await wkTotal(sH, am)) === engine(sH).total, `S${sH} morning + afternoon with lunch: the week total equals the engine's $${engine(sH).total}`)
    const loneWk = page.locator(`${CARD} .su-sb-week:has([data-fk="x${sL}-${lone}"])`)
    check(lang, (await loneWk.locator(`[data-fk^="care${sL}lunch"]`).count()) === 0, `S${sL} lone morning: no lunch button`)
    check(lang, (await loneWk.locator('.su-sb-lunch-off').allTextContents()).includes(B(c, 'lunchOnlyFullDay')), `and the line "${B(c, 'lunchOnlyFullDay')}"`)
  }
  if (TIERS) {
    const short = TIERS[0]
    await press(page, `care${sH}before`)
    await press(page, `care${sH}after-${BUNDLE}`)
    care[sH] = { ...care[sH], before: true, after: BUNDLE }
    const k1 = engine(sH)
    check(lang, (await wkTotal(sH, am)) === k1.total && k1.careCost === sb.rates.completeCare, `Before + the ${BUNDLE} tier: the week total equals the engine's $${k1.total} (care $${k1.careCost})`)
    const named = lit(B(c, sb.careBundleName ? 'note_completeCareNamed' : 'note_completeCare'))
    const wkMsgs = () => page.locator(`${CARD} .su-sb-week:has([data-fk="x${sH}-${am}"]) .su-sb-msg`).allTextContents()
    check(lang, (await wkMsgs()).some((t) => t.includes(named) && (!sb.careBundleName || t.includes(sb.careBundleName))), `and the ${sb.careBundleName ?? 'Complete Care'} note shows`)
    await press(page, `care${sH}after-${short.id}`)
    care[sH] = { ...care[sH], after: short.id }
    const k2 = engine(sH)
    check(lang, (await wkTotal(sH, am)) === k2.total && k2.careCost === sb.rates.beforeCare + short.price, `Before + the ${short.id} tier: care $${k2.careCost} is both prices added, total $${k2.total}`)
    check(lang, !(await wkMsgs()).some((t) => t.includes(named)), 'and no combined-rate note')
    const bulk = await page.locator(`${CARD} [data-fk^="allafter-"]`).count()
    check(lang, bulk === TIERS.length, `the bulk row offers ${TIERS.length} After Care buttons (${bulk})`)
    /* the printed plan with the shorter tier: its own After Care line, no bundle line */
    await page.locator(fk('print')).click()
    await page.waitForTimeout(300)
    await page.emulateMedia({ media: 'print' })
    const shortSheet = await page.locator('#su-sb-print').textContent()
    const enClock = (x, sfx) => { const w = Math.floor(x); const m = Math.round((x - w) * 60); return `${w > 12 ? w - 12 : w}${m ? `:${String(m).padStart(2, '0')}` : ''}${sfx ? (x >= 12 ? 'pm' : 'am') : ''}` }
    const shortLine = lang === 'en'
      ? `After Care ${enClock(h.campEnd, (h.campEnd >= 12) !== (short.end >= 12))}–${enClock(short.end, true)} · $${short.price}`
      : lit(B(c, 'sheetAfter'))
    check(lang, shortSheet.includes(shortLine), `the sheet carries the ${short.id} tier's own line ("${shortLine}")`)
    if (sb.careBundleName) check(lang, !shortSheet.includes(sb.careBundleName), `and no ${sb.careBundleName} line`)
    await page.emulateMedia({ media: 'screen' })
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')))
    await page.waitForTimeout(200)
    await press(page, `care${sH}after-${BUNDLE}`)
  }

  /* the printed plan: the bundle line and the registration line */
  await page.locator(fk('print')).click()
  await page.waitForTimeout(300)
  await page.emulateMedia({ media: 'print' })
  const sheet = await page.locator('#su-sb-print').textContent()
  if (TIERS && sb.careBundleName) check(lang, sheet.includes(sb.careBundleName) && sheet.includes(lit(B(c, 'sheetCompleteNamed'))), `the sheet carries the ${sb.careBundleName} line`)
  check(lang, sheet.includes(B(c, REG_KEY)), `the sheet's registration line is ${REG_KEY}`)
  await page.emulateMedia({ media: 'screen' })
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')))
  await page.waitForTimeout(200)
  /* a vendor-priced row: listed, with its text, and no Add button */
  const vendor = ctx.camps.find((x) => x.vendorPriced)
  if (vendor) {
    const vs = vendor.offerings[0].session
    await press(page, `s${vs}`)
    const rows = page.locator(`${CARD} .su-catalog tbody tr`).filter({ has: page.locator('.as-class-name', { hasText: vendor.name }) })
    const n = await rows.count()
    check(lang, n === 1, `S${vs} lists ${vendor.name} (${n})`)
    if (n === 1) {
      const text = await rows.textContent()
      check(lang, (await rows.locator('.su-sb-btn').count()) === 0 && text.includes(B(c, 'vendorPrice')) && text.includes(B(c, 'vendorNotAdded')), `${vendor.name}: no Add button, and the vendor price and "not in totals" text`)
    }
  }
  /* half-year ages */
  const halves = [...new Set(ctx.camps.flatMap((x) => [x.ageMin, x.ageMax]).filter((x) => x != null && !Number.isInteger(x)))].sort((a, b) => a - b)
  if (BASIS === 'age' && halves.length) {
    const young = halves[0]
    check(lang, (await page.locator(fk(`a${young}`)).count()) === 1, `a half-year age chip a${young} exists`)
    const above = ctx.camps.find((x) => x.ageMin != null && x.ageMin > young && x.offerings.some((o) => o.session === 1) && !x.vendorPriced && !x.run)
    await press(page, 's1')
    await press(page, `a${young}`)
    const off = above.offerings.find((o) => o.session === 1)
    check(lang, (await page.locator(fk(`p${above.id}-${off.start}`)).count()) === 0, `age ${young} hides ${above.name} (${above.gradeLabel})`)
    await press(page, 'aany')
  }
  await page.screenshot({ path: join(SHOTS, `${lang}-latin-rules.png`), fullPage: false })
  await context.close()
}

/* ---- --fixture: the dev harness's invented age school ---- */

if (FIXTURE) {
  const asb = AGE_PROGRAM.scheduleBuilder
  const actx = { camps: builderCamps(AGE_PROGRAM.catalog, 'age'), season: asb.season, rates: asb.rates, lunch: asb.lunch, hours: asb.hours, basis: 'age' }
  // Age 7: Paintbrush Explorers (id 1, 5–8) afternoons in Session 2, with Lunch Service.
  const aplan = { grade: null, age: 7, picks: { 2: [{ id: 1, start: 13 }] }, care: { 2: { lunch: 'lunchservice' } } }
  const aWeek = week(aplan, actx, 2).total
  const aSum = summary(aplan, actx).total
  console.log(`audit:summerbuilder --fixture — ${BASE}, ${LANGS.join(', ')}; engine: Session 2 $${aWeek}, summer $${aSum}`)
  const open = async (context, lang) => {
    const page = await context.newPage()
    await page.addInitScript(() => {
      window.__printCalls = 0
      window.print = () => { window.__printCalls++ }
    })
    await page.goto(`${BASE}/__dev/summer-builder/?fixture=age${lang === 'en' ? '' : `&lang=${lang}`}`, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector(`${CARD}[open] .su-sb`, { timeout: 30_000 })
    await settle(page, 800)
    return page
  }
  const pageCount = (pdf) => (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length
  for (const lang of LANGS) {
    const c = cat(lang)
    console.log(`\n── ${lang} (fixture)`)
    const phone = await browser.newContext({ viewport: { width: 320, height: 800 }, hasTouch: true, isMobile: true })
    const pp = await phone.newPage()
    await pp.goto(`${BASE}/__dev/summer-builder/?fixture=age&demo=1${lang === 'en' ? '' : `&lang=${lang}`}`, { waitUntil: 'domcontentloaded' })
    await pp.waitForSelector(`${CARD}[open] .su-sb-scroll`, { timeout: 30_000 })
    await settle(pp, 800)
    const states = await pp.evaluate((card) => ({ sel: document.querySelectorAll(`${card} .su-catalog tr.is-selected`).length, clash: document.querySelectorAll(`${card} .su-catalog .su-sb-clash`).length }), CARD)
    check(lang, states.sel > 0 && states.clash > 0, `the picked state shows added (${states.sel}) and clash (${states.clash}) rows`)
    await phoneFits(pp, lang, 320)
    await pp.screenshot({ path: join(SHOTS, `${lang}-fixture-phone-320.png`), fullPage: false })
    await phone.close()
    const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } })
    const page = await open(context, lang)
    const chips = await page.locator(`${CARD} .su-sb-camper [data-fk^="a"]`).count()
    check(lang, chips === 15, `age chips: Any and 4–17 (${chips})`)
    const asOf = (await page.locator(`${CARD} .su-sb-asof`).innerText()).trim()
    check(lang, asOf.length > 0 && !/Invalid/i.test(asOf), `the "Age on …" line renders ("${asOf}")`)
    if (lang === 'en') check(lang, asOf === 'Age on August 1, 2026', 'and reads "Age on August 1, 2026"')

    await press(page, 'a7')
    check(lang, (await activeFk(page)) === 'a7', 'focus stays on an age chip')
    await press(page, 's2')
    check(lang, await page.locator(fk('p2-9')).count() === 0, 'age 7 hides Junior Robotics Lab (9–12)')
    check(lang, await page.locator(fk('p3-9')).count() === 1 && await page.locator(fk('p4-9')).count() === 1, 'age 7 still lists both camps the school lists by grade')
    await press(page, 'a17')
    check(lang, await page.locator(fk('p3-9')).count() === 1 && await page.locator(fk('p4-9')).count() === 1, 'so does age 17')
    await press(page, 'a7')

    await press(page, 'p1-13')
    await press(page, 'care2lunch-lunchcare')
    check(lang, (await activeFk(page)) === 'care2lunch-lunchcare', 'focus stays on a lunch option chip')
    await press(page, 'care2lunch-lunchservice')
    const onChips = await page.locator(`${CARD} .su-sb-week.is-current .su-sb-chip.is-on`).count()
    const serviceOn = await page.locator(`${fk('care2lunch-lunchservice')}.is-on`).count()
    check(lang, onChips === 1 && serviceOn === 1, `choosing Lunch Service after Lunch Care leaves one chosen (${onChips} on)`)
    const wk = await page.locator(`${CARD} .su-sb-week.is-current .su-sb-week-total`).innerText()
    check(lang, digitsOf(wk) === aWeek, `the Session 2 total ${wk.trim()} equals the engine's $${aWeek}`)
    const tot = await page.locator(`${CARD} .as-estimate-val`).innerText()
    check(lang, digitsOf(tot) === aSum, `the summer total ${tot.trim()} equals summary()'s $${aSum}`)

    await press(page, 'a10')
    const items = await page.locator(`${CARD} .su-sb-banner.is-bad[role="alert"] li`).allTextContents()
    check(lang, items.length === 1 && items[0].includes(B(c, 'tagConflict')), `age 10 makes Paintbrush Explorers (5–8) a tagged conflict (${items.length})`)
    await press(page, 'a7')
    check(lang, await page.locator(`${CARD} .su-sb-banner.is-ok`).count() === 1, 'age 7 clears it')
    await page.screenshot({ path: join(SHOTS, `${lang}-fixture.png`), fullPage: true })

    await page.locator(fk('print')).click()
    await page.waitForTimeout(300)
    await page.emulateMedia({ media: 'print' })
    const sheet = await page.locator('#su-sb-print').textContent()
    const camper = B(c, 'sheetCamperAge').replace('{{age}}', '7')
    check(lang, sheet.includes(camper), `the sheet names the camper by age ("${camper}")`)
    check(lang, sheet.includes(B(c, 'sheetRegistrationCamper')), 'the sheet says registration is per camper')
    const pdf = await page.pdf({ format: 'Letter', preferCSSPageSize: true })
    writeFileSync(join(SHOTS, `${lang}-fixture-plan.pdf`), pdf)
    check(lang, pageCount(pdf) === 1, `the printed plan is one Letter page (${pageCount(pdf)})`)
    await context.close()

    const dark = await browser.newContext({ viewport: { width: 1280, height: 1000 }, colorScheme: 'dark' })
    await dark.addInitScript(() => localStorage.setItem('cs-theme', 'dark'))
    const dp = await open(dark, lang)
    await press(dp, 'a7')
    await press(dp, 's2')
    await press(dp, 'p1-13')
    await dp.locator(fk('print')).click()
    await dp.waitForTimeout(300)
    await dp.emulateMedia({ media: 'print' })
    const colors = await dp.evaluate(() => {
      const el = document.getElementById('su-sb-print')
      return el ? { bg: getComputedStyle(el).backgroundColor, fg: getComputedStyle(el).color } : null
    })
    check(lang, colors?.bg === 'rgb(255, 255, 255)' && colors?.fg === 'rgb(29, 31, 32)', `the dark-theme sheet prints black on white (${colors?.fg} on ${colors?.bg})`)
    const dpdf = await dp.pdf({ format: 'Letter', preferCSSPageSize: true })
    writeFileSync(join(SHOTS, `${lang}-fixture-plan-dark.pdf`), dpdf)
    check(lang, pageCount(dpdf) === 1, `the dark-theme plan is one Letter page (${pageCount(dpdf)})`)
    await dark.close()
  }
  await browser.close()
  console.log(`\nScreenshots and PDFs: ${SHOTS}`)
  if (fails.length) {
    console.log(`audit:summerbuilder --fixture — ${fails.length} failure(s)`)
    process.exit(1)
  }
  console.log('audit:summerbuilder --fixture — all checks pass')
  process.exit(0)
}


console.log(`audit:summerbuilder — ${SCHOOL} (${BASIS}), ${BASE}, ${LANGS.join(', ')}; engine: bad plan $${want.bad.total} with ${want.bad.conflicts} conflicts, fixed $${want.ok.total} with ${want.ok.conflicts}`)
console.log(`  plan: S${S_FULL} ${FULL_PICKS.map((p) => name(p.id)).join(' + ')} (full day${HALVES ? ', a morning + an afternoon camp' : ''}); S${S_CLASH} ${name(AM1)} + ${name(AM2)} (clash); S${S_GAP} ${name(HALF)} + After Care (gap); S${S_EMPTY} empty`)

for (const lang of LANGS) {
  const c = cat(lang)
  console.log(`\n── ${lang}`)
  const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } })
  const page = await openCard(context, lang)

  /* empty */
  check(lang, await page.locator(`${CARD} .su-sb-banner.is-empty[role="status"]`).count() === 1, 'opens empty with a neutral status banner')
  check(lang, await page.locator(fk('print')).isDisabled(), 'print is disabled with no camps')
  check(lang, (await page.locator(`${CARD} #su-sb-print-why`).innerText()).trim() === B(c, 'printWhyEmpty'), 'the print reason says to add a camp')
  check(lang, await page.locator(`${CARD} [data-fk="clear"]`).count() === 0, 'no Clear plan button on an empty plan')

  /* also offered in another session (plan othersessions) */
  const s1 = Number((await page.locator(`${CARD} .su-sb-tab.is-active`).getAttribute('data-fk')).slice(1))
  const blank = { ...NO_CAMPER, picks: {}, care: {} }
  const marked = new Map(campsIn(blank, ctx, s1).rows.map((r) => [r.id, otherSessions(blank, ctx, r, s1)]).filter(([, l]) => l.length))
  const badges = page.locator(`${CARD} button.su-sb-also`)
  check(lang, (await badges.count()) === marked.size, `Session ${s1}: ${await badges.count()} count badges, the engine marks ${marked.size} rows`)
  check(lang, (await page.locator(`${CARD} .su-sb-also-legend`).count()) === (marked.size ? 1 : 0), `the legend shows ${marked.size ? 'once' : 'not at all'}`)
  const ids = await badges.evaluateAll((els) => els.map((b) => ({ id: Number(b.getAttribute('aria-details').split('-')[3]), n: b.textContent, label: b.getAttribute('aria-label') })))
  const wrong = ids.filter((b) => !marked.has(b.id) || digitsOf(b.n) !== marked.get(b.id).length || !marked.get(b.id).every((x) => b.label.includes(String(x))))
  check(lang, wrong.length === 0, `each badge reads +N and its label names the engine's sessions${wrong.length ? ` (wrong: ${wrong.map((b) => name(b.id)).join('; ')})` : ''}`)
  if (lang === 'en' && ids.length) {
    const b = ids[0]
    const list = marked.get(b.id)
    const want = `Also offered in Session${list.length > 1 ? 's' : ''} ${new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(list.map(String))}.`
    check(lang, b.label === want && b.n === `+${list.length}`, `"${name(b.id)}": "${b.n}" and "${b.label}"`)
  }
  if (ids.length) {
    const first = badges.first()
    await first.focus()
    await page.waitForTimeout(150)
    const tip = await page.evaluate((id) => { const el = document.getElementById(id); return { open: el?.matches(':popover-open'), text: el?.textContent } }, await first.getAttribute('aria-details'))
    check(lang, tip.open && tip.text === ids[0].label, `focusing a badge opens its tip, which reads its aria-label ("${tip.text}")`)
    await page.locator(`${CARD} .as-search`).focus()

    const touch = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
    const tp = await openCard(touch, lang)
    const tb = tp.locator(`${CARD} button.su-sb-also`).first()
    await tb.scrollIntoViewIfNeeded()
    const tid = await tb.getAttribute('aria-details')
    const isOpen = () => tp.evaluate((id) => !!document.getElementById(id)?.matches(':popover-open'), tid)
    await tb.tap()
    await tp.waitForTimeout(500)
    check(lang, await isOpen(), 'a tap opens the tip and it is still open 500 ms later')
    await tp.locator(`${CARD} .as-count`).tap()
    await tp.waitForTimeout(250)
    check(lang, !(await isOpen()), 'a tap elsewhere closes it')
    await tb.tap()
    await tp.waitForTimeout(250)
    const reopened = await isOpen()
    await tb.tap()
    await tp.waitForTimeout(250)
    check(lang, reopened && !(await isOpen()), 'a second tap on the badge closes it')
    await tp.screenshot({ path: join(SHOTS, `${lang}-also-phone.png`), fullPage: false })
    await touch.close()
  }

  /* phone view (plan pickermobile) */
  check(lang, await page.locator(`${CARD} .su-catalog tbody tr`).first().evaluate((tr) => getComputedStyle(tr).display) === 'table-row', '1280px: the picker is still a table (its first row is a table row)')
  {
    const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
    const pp = await openCard(phone, lang)
    await pp.locator(`${CARD} .su-sb-scroll`).scrollIntoViewIfNeeded()
    await phoneFits(pp, lang, 390)
    const head = await pp.evaluate((card) => { const h = document.querySelector(`${card} .su-catalog thead`); return h ? { h: h.getBoundingClientRect().height, d: getComputedStyle(h).display } : null }, CARD)
    // Clipped, never display: none, which would also measure 0px tall and hide the headers from a screen reader.
    check(lang, head !== null && head.d !== 'none' && head.h > 0 && head.h <= 1, `390px: the column headers are still rendered, clipped to ${head?.h}px (display ${head?.d})`)
    const label = await pp.locator(`${CARD} .su-sb-grades`).first().evaluate((el) => getComputedStyle(el, '::before').content)
    const wantLabel = colName(c, BASIS === 'age')
    check(lang, label === JSON.stringify(wantLabel), `390px: the ${BASIS === 'age' ? 'ages' : 'grades'} cell is labelled ${label} (want "${wantLabel}")`)
    await pp.screenshot({ path: join(SHOTS, `${lang}-picker-390.png`), fullPage: false })
    await pp.setViewportSize({ width: 320, height: 800 })
    await pp.waitForTimeout(300)
    await phoneFits(pp, lang, 320)
    await pp.screenshot({ path: join(SHOTS, `${lang}-picker-320.png`), fullPage: false })
    await phone.close()
  }

  /* the school's word for grade -1 */
  if (BASIS === 'grade' && sb.preKLabel === 'JK') {
    const jk = (await page.locator(fk('g-1')).textContent())?.trim()
    check(lang, jk === B(c, 'gradeJK'), `the grade -1 chip reads "${jk}" (want "${B(c, 'gradeJK')}")`)
  }

  /* grade or age chip keeps focus */
  const chip = BASIS === 'age' ? 'a7' : 'g3'
  await press(page, chip)
  check(lang, (await activeFk(page)) === chip, `focus stays on ${BASIS === 'age' ? 'an age' : 'a grade'} chip`)
  await press(page, BASIS === 'age' ? 'aany' : 'gany')

  /* build the plan */
  await press(page, `s${S_FULL}`)
  await press(page, `p${FULL}-${ST}`)
  check(lang, (await activeFk(page)) === `p${FULL}r`, 'after Add, focus moves to the same row’s Remove')
  const rowTag = await page.locator(`${CARD} tr:has([data-fk="p${FULL}r"]) .su-cat-tag`).first().textContent()
  const blockTag = await page.locator(`${CARD} .su-sb-block:has([data-fk="x${S_FULL}-${FULL}"]) .su-cat-tag`).textContent().catch(() => null)
  check(lang, blockTag !== null && blockTag === rowTag, `the By week block carries the row's category tag ("${blockTag}")`)
  for (const p of FULL_PICKS.slice(1)) await press(page, `p${p.id}-${p.start}`)
  if (sb.lunch.included === 'bridgeCare') {
    const wk = page.locator(`${CARD} .su-sb-week:has([data-fk="x${S_FULL}-${FULL}"])`)
    const chips = await wk.locator('.su-sb-chip.is-info').allTextContents()
    check(lang, chips.includes(B(c, 'bridgeCare')), `the morning + afternoon week shows the bridge-care chip ("${B(c, 'bridgeCare')}"; got ${JSON.stringify(chips)})`)
    check(lang, (await wk.locator(`[data-fk^="care${S_FULL}lunch"]`).count()) === 0, 'and no lunch button (the school sells no lunch)')
    const note = lit(B(c, 'note_bridgeCare'))
    check(lang, (await wk.locator('.su-sb-msg').allTextContents()).some((t) => t.includes(note)), `and the bridge-care note ("${note}")`)
  }
  await press(page, `s${S_CLASH}`)
  await press(page, `p${AM1}-${ST}`)
  await press(page, `p${AM2}-${ST}`)
  await press(page, `s${S_GAP}`)
  await press(page, `p${HALF}-${ST}`)
  await press(page, `care${S_GAP}${AFTER_FK}`)
  check(lang, (await activeFk(page)) === `care${S_GAP}${AFTER_FK}`, 'focus stays on a care toggle')

  const total = await page.locator(`${CARD} .as-estimate-val`).innerText()
  check(lang, digitsOf(total) === want.bad.total, `the shown total ${total.trim()} equals the engine's $${want.bad.total}`)
  const alert = page.locator(`${CARD} .su-sb-banner.is-bad[role="alert"]`)
  check(lang, await alert.count() === 1, 'the conflicts banner is role="alert"')
  // textContent, not innerText: the tag is uppercased by CSS, and innerText returns the transformed case.
  const items = await alert.locator('li').allTextContents()
  const tag = B(c, 'tagConflict')
  check(lang, items.length === 2 && items.every((t) => t.includes(tag)), `the banner lists 2 conflicts, each tagged "${tag}" (got ${items.length})`)
  check(lang, await page.locator(fk('print')).isDisabled(), 'print is disabled while conflicts remain')
  const reasonBad = (await page.locator(`${CARD} #su-sb-print-why`).innerText()).trim()
  /* The plural form for 2 comes from the locale's own catalog. Arabic's dual (`_two`)
     absorbs the numeral ("التعارضَين"), so where that form carries no {{count}} the
     reason must equal the form itself rather than contain a 2. */
  const twoForm = B(c, `printWhyConflicts_${new Intl.PluralRules(lang).select(2)}`) ?? B(c, 'printWhyConflicts_other')
  const twoOk = twoForm.includes('{{count}}') ? digitsOf(reasonBad) === 2 : reasonBad === twoForm.trim()
  check(lang, twoOk, `the print reason names the 2 conflicts ("${reasonBad}")`)
  await page.screenshot({ path: join(SHOTS, `${lang}-conflicts.png`), fullPage: false })

  /* a goto lands on that session's tab, though the control used stays mounted */
  await press(page, `goto${S_CLASH}-0`)
  check(lang, (await activeFk(page)) === `s${S_CLASH}`, `the banner's session link moves focus to the Session ${S_CLASH} tab (${await activeFk(page)})`)
  await press(page, `add${S_EMPTY}morning`)
  check(lang, (await activeFk(page)) === `s${S_EMPTY}`, `an empty "+ Add morning" slot moves focus to the Session ${S_EMPTY} tab (${await activeFk(page)})`)
  check(lang, (await page.locator(`${CARD} .su-sb-tab.is-active`).getAttribute('data-fk')) === `s${S_EMPTY}`, `and opens Session ${S_EMPTY} in the picker`)

  /* fix both */
  await page.locator(`${CARD} [data-fk="x${S_CLASH}-${AM2}"]`).focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(150)
  const afterRemove = await page.evaluate((sel) => document.querySelector(sel)?.contains(document.activeElement) ?? false, CARD)
  check(lang, afterRemove, `after removing a block, focus stays in the card (on ${await activeFk(page)})`)
  await press(page, `care${S_GAP}${AFTER_FK}`)
  const totalOk = await page.locator(`${CARD} .as-estimate-val`).innerText()
  check(lang, digitsOf(totalOk) === want.ok.total, `the fixed total ${totalOk.trim()} equals the engine's $${want.ok.total}`)
  check(lang, await page.locator(`${CARD} .su-sb-banner.is-ok[role="status"]`).count() === 1, 'the ok banner shows once the conflicts are fixed')
  check(lang, !(await page.locator(fk('print')).isDisabled()), 'print is enabled once the plan is clean')
  await page.screenshot({ path: join(SHOTS, `${lang}-clean.png`), fullPage: false })

  /* both care blocks in the full-day week: the combined rate, or each rate added */
  await press(page, `care${S_FULL}before`)
  await press(page, `care${S_FULL}${BUNDLE_FK}`)
  const totalBoth = await page.locator(`${CARD} .as-estimate-val`).innerText()
  check(lang, digitsOf(totalBoth) === wantBoth.total, `with both care blocks on, the total ${totalBoth.trim()} equals the engine's $${wantBoth.total}`)
  const ccNote = lit(B(c, sb.careBundleName ? 'note_completeCareNamed' : 'note_completeCare'))
  const ccShown = (await page.locator(`${CARD} .su-sb-msg`).allTextContents()).some((t) => t.includes(ccNote) && (!sb.careBundleName || t.includes(sb.careBundleName)))
  check(lang, ccShown === (sb.rates.completeCare != null), sb.rates.completeCare != null ? `the ${sb.careBundleName ?? 'Complete Care'} note shows` : 'no Complete Care note (the school publishes no combined rate)')
  if (FULL_PICKS.length === 1 && ctx.camps.find((x) => x.id === FULL).lunchIncluded) {
    const wk = page.locator(`${CARD} .su-sb-week:has([data-fk="x${S_FULL}-${FULL}"])`)
    check(lang, (await wk.locator('.su-sb-chip.is-info').allTextContents()).includes(B(c, 'lunchIncluded')), `the ${name(FULL)} week shows "${B(c, 'lunchIncluded')}" (its price includes lunch)`)
  }
  await press(page, `care${S_FULL}before`)
  await press(page, `care${S_FULL}${BUNDLE_FK}`)

  /* a registration fee that rises after a date */
  if (sb.registrationRise) {
    const cond = await page.locator(`${CARD} .su-sb-est-cond`).allTextContents()
    check(lang, cond.length === 1 && cond[0].includes(lit(B(c, 'registrationRise'))), `the summary prints the rise under the registration fee (${JSON.stringify(cond)})`)
  }

  if (TIERS || sb.lunch.included === 'onCampus') await latinRules(lang, c)

  /* month view renders and goes back */
  await press(page, 'vmonth')
  check(lang, await page.locator(`${CARD} table.su-sb-cal`).count() >= 2, 'the month view draws a table per month (June, July)')
  const offShown = await page.locator(`${CARD} .su-sb-day.is-off`).count()
  check(lang, offShown === OFF_DAYS, `the month view hatches the ${OFF_DAYS} no-camp weekday(s) inside session weeks (${offShown})`)
  await press(page, 'vweek')

  /* print, light theme */
  await page.locator(fk('print')).click()
  await page.waitForTimeout(300)
  check(lang, await page.evaluate(() => window.__printCalls) === 1, 'Print calls window.print once')
  check(lang, await page.evaluate(() => document.documentElement.classList.contains('su-sb-printing')), '<html> carries su-sb-printing while printing')
  await page.emulateMedia({ media: 'print' })
  const vis = await page.evaluate(() => {
    const sheet = document.getElementById('su-sb-print')
    const others = [...document.body.children].filter((el) => el !== sheet)
    return {
      sheet: sheet ? getComputedStyle(sheet).display : 'missing',
      othersHidden: others.every((el) => getComputedStyle(el).display === 'none'),
    }
  })
  check(lang, vis.sheet === 'block', `under print media the sheet is displayed (${vis.sheet})`)
  check(lang, vis.othersHidden, 'under print media every other body child is display: none')
  const sheetText = await page.locator('#su-sb-print').textContent()
  check(lang, sheetText.includes(B(c, REG_KEY)), `the sheet's registration line is ${REG_KEY} ("${B(c, REG_KEY)}")`)
  if (sb.registrationRise) {
    const cond = await page.locator('#su-sb-print .su-sbp-cond').allTextContents()
    check(lang, cond.length === 1 && cond[0].includes(lit(B(c, 'registrationRise'))), `the sheet prints the rise under the registration line (${JSON.stringify(cond)})`)
  }
  if (sb.lunch.included === 'bridgeCare') {
    const line = lit(B(c, 'sheetBridgeCare'))
    check(lang, sheetText.includes(line), `the sheet's care column carries the bridge-care line ("${line}")`)
  }
  const pdf = await page.pdf({ format: 'Letter', preferCSSPageSize: true })
  writeFileSync(join(SHOTS, `${lang}-plan.pdf`), pdf)
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length
  check(lang, pages === 1, `the printed plan is one Letter page (${pages})`)
  await page.emulateMedia({ media: 'screen' })
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')))
  await page.waitForTimeout(200)
  const after = await page.evaluate(() => ({ cls: document.documentElement.classList.contains('su-sb-printing'), sheet: !!document.getElementById('su-sb-print') }))
  check(lang, !after.cls && !after.sheet, 'afterprint removes the class and the sheet')

  /* Ctrl+P: print media, no button */
  await page.emulateMedia({ media: 'print' })
  const ctrlP = await page.evaluate(() => ({
    sheet: !!document.getElementById('su-sb-print'),
    root: getComputedStyle(document.getElementById('root')).display,
  }))
  check(lang, !ctrlP.sheet && ctrlP.root !== 'none', 'Ctrl+P prints the dossier, with no plan sheet')
  await page.emulateMedia({ media: 'screen' })
  await context.close()

  /* print, dark theme */
  const dark = await browser.newContext({ viewport: { width: 1280, height: 1000 }, colorScheme: 'dark' })
  await dark.addInitScript(() => localStorage.setItem('cs-theme', 'dark'))
  const dp = await openCard(dark, lang)
  await press(dp, `s${S_FULL}`)
  for (const p of FULL_PICKS) await press(dp, `p${p.id}-${p.start}`)
  await dp.locator(fk('print')).click()
  await dp.waitForTimeout(300)
  await dp.emulateMedia({ media: 'print' })
  const colors = await dp.evaluate(() => {
    const s = document.getElementById('su-sb-print')
    return s ? { bg: getComputedStyle(s).backgroundColor, fg: getComputedStyle(s).color, theme: document.documentElement.dataset.theme } : null
  })
  check(lang, colors?.theme === 'dark', `the page is in dark theme (${colors?.theme})`)
  check(lang, colors?.bg === 'rgb(255, 255, 255)' && colors?.fg === 'rgb(29, 31, 32)', `the dark-theme sheet prints black on white (${colors?.fg} on ${colors?.bg})`)
  const dpdf = await dp.pdf({ format: 'Letter', preferCSSPageSize: true })
  writeFileSync(join(SHOTS, `${lang}-plan-dark.pdf`), dpdf)
  const dpages = (dpdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length
  check(lang, dpages === 1, `the dark-theme plan is one Letter page (${dpages})`)
  await dark.close()
}
await browser.close()

console.log(`\nScreenshots and PDFs: ${SHOTS}`)
if (fails.length) {
  console.log(`audit:summerbuilder — ${fails.length} failure(s)`)
  process.exit(1)
}
console.log('audit:summerbuilder — all checks pass')
