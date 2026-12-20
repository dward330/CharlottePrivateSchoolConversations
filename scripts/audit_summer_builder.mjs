#!/usr/bin/env node
// audit:summerbuilder — the Summer Schedule Builder in a real browser (plan schedulebuilder).
//
//   npm run build && npx vite preview          # http://localhost:4173
//   npm run audit:summerbuilder                # en and ar, headless
//   npm run audit:summerbuilder -- --lang es,hi,ar --headed
//
// Log it to a file; never pipe it through `tail`. It drives Providence Day's card
// with the live 2027 data and asserts, per locale:
//   - the card opens EMPTY: neutral banner, print disabled with the "add a camp" reason;
//   - a plan built through the UI (a full-day camp in Session 2, two overlapping
//     morning camps in Session 4, After Care on a morning-only week in Session 8)
//     shows the total the engine's summary() computes for the same picks, a
//     role="alert" banner with 2 items each carrying the Conflict tag, and print
//     disabled with the conflicts reason;
//   - fixing both conflicts gives the ok banner and an enabled print button;
//   - focus stays on the control used after Add, Remove, a care toggle and a grade chip;
//   - Print calls window.print once (stubbed), marks <html>, and under print media
//     shows #su-sb-print alone; the PDF is ONE Letter page; in dark theme the sheet
//     is still black on white; afterprint removes the class and the sheet;
//   - print media WITHOUT the button (Ctrl+P) shows the dossier and no sheet.

import { chromium } from 'playwright'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { providenceDay } from '../src/data/summer/providence-day.ts'
import { builderCamps, summary } from '../src/lib/summerSchedule.ts'
import { settle } from './audit_scope.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const args = process.argv.slice(2)
const val = (f, d) => { const i = args.indexOf(f); return i === -1 ? d : args[i + 1] }
const BASE = val('--base', 'http://localhost:4173').replace(/\/$/, '')
const HEADLESS = !args.includes('--headed')
const LANGS = val('--lang', 'en,ar').split(',')
const SHOTS = val('--shots', join(tmpdir(), 'audit-summerbuilder'))
mkdirSync(SHOTS, { recursive: true })

const CARD = 'details[data-card="summer-programs:scheduleBuilder"]'
const PATH = '/school/providence-day/'
const HASH = '#summer-programs/the-summer-schedule-builder'

/* ---- the plan, from the live data ---- */
const sb = providenceDay.scheduleBuilder
const ctx = { camps: builderCamps(providenceDay.catalog), season: sb.season, rates: sb.rates, hours: sb.hours }
const find = (name, session, start, price) => {
  const c = ctx.camps.find((x) => x.name === name && (price == null || x.amount === price) && x.offerings.some((o) => o.session === session && o.start === start))
  if (!c) throw new Error(`no camp "${name}" in S${session} at ${start}`)
  return c.id
}
const FULL = find('Charger Chill Day Camp', 2, 9, 550)
const AM1 = find('Adventures in Coding (Grades 1-3)', 4, 9)
const AM2 = find('All Star Baseball Academy (B)', 4, 9, 325)
const HALF = find('Field Hockey Camp', 8, 9)
const planBad = { grade: null, picks: { 2: [{ id: FULL, start: 9 }], 4: [{ id: AM1, start: 9 }, { id: AM2, start: 9 }], 8: [{ id: HALF, start: 9 }] }, care: { 8: { after: true } } }
const planOk = { grade: null, picks: { 2: [{ id: FULL, start: 9 }], 4: [{ id: AM1, start: 9 }], 8: [{ id: HALF, start: 9 }] }, care: { 8: { after: false } } }
const want = { bad: summary(planBad, ctx), ok: summary(planOk, ctx) }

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
  console.error(`✗ ${BASE} is unreachable (${e.message}). Start npm run build && npx vite preview first.`)
  process.exit(2)
}
console.log(`audit:summerbuilder — ${BASE}, ${LANGS.join(', ')}; engine: bad plan $${want.bad.total} with ${want.bad.conflicts} conflicts, fixed $${want.ok.total} with ${want.ok.conflicts}`)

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

  /* grade chip keeps focus */
  await press(page, 'g3')
  check(lang, (await activeFk(page)) === 'g3', 'focus stays on a grade chip')
  await press(page, 'gany')

  /* build the plan */
  await press(page, 's2')
  await press(page, `p${FULL}-9`)
  check(lang, (await activeFk(page)) === `p${FULL}r`, 'after Add, focus moves to the same row’s Remove')
  await press(page, 's4')
  await press(page, `p${AM1}-9`)
  await press(page, `p${AM2}-9`)
  await press(page, 's8')
  await press(page, `p${HALF}-9`)
  await press(page, 'care8after')
  check(lang, (await activeFk(page)) === 'care8after', 'focus stays on a care toggle')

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
  await press(page, 'goto4-0')
  check(lang, (await activeFk(page)) === 's4', `the banner's session link moves focus to the Session 4 tab (${await activeFk(page)})`)
  await press(page, 'add9morning')
  check(lang, (await activeFk(page)) === 's9', `an empty "+ Add morning" slot moves focus to the Session 9 tab (${await activeFk(page)})`)
  check(lang, (await page.locator(`${CARD} .su-sb-tab.is-active`).getAttribute('data-fk')) === 's9', 'and opens Session 9 in the picker')

  /* fix both */
  await page.locator(`${CARD} [data-fk="x4-${AM2}"]`).focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(150)
  const afterRemove = await page.evaluate((sel) => document.querySelector(sel)?.contains(document.activeElement) ?? false, CARD)
  check(lang, afterRemove, `after removing a block, focus stays in the card (on ${await activeFk(page)})`)
  await press(page, 'care8after')
  const totalOk = await page.locator(`${CARD} .as-estimate-val`).innerText()
  check(lang, digitsOf(totalOk) === want.ok.total, `the fixed total ${totalOk.trim()} equals the engine's $${want.ok.total}`)
  check(lang, await page.locator(`${CARD} .su-sb-banner.is-ok[role="status"]`).count() === 1, 'the ok banner shows once the conflicts are fixed')
  check(lang, !(await page.locator(fk('print')).isDisabled()), 'print is enabled once the plan is clean')
  await page.screenshot({ path: join(SHOTS, `${lang}-clean.png`), fullPage: false })

  /* month view renders and goes back */
  await press(page, 'vmonth')
  check(lang, await page.locator(`${CARD} table.su-sb-cal`).count() >= 2, 'the month view draws a table per month (June, July)')
  check(lang, await page.locator(`${CARD} .su-sb-day.is-off`).count() >= 2, 'the month view hatches the no-camp days')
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
  await press(dp, 's2')
  await press(dp, `p${FULL}-9`)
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
