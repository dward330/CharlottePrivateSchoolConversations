#!/usr/bin/env node
/**
 * audit:newcontent — the NEW flags (plan `newflags`) in a real browser, with
 * the clock pinned by Playwright so day 1, day 30 and day 31 can be tested on
 * any day.
 *
 * For each target page it loads the page at a pinned time and asserts that the
 * flagged set in the DOM is EXACTLY the set the registry says is live at that
 * time (src/data/newContent.ts through src/lib/newContent.ts's isNewAt):
 *   school page — header chips (.nf-tabbed + .nf-tab), side-list tags (.nf-tag),
 *                 note cards (data-card; every card of a new area is flagged too)
 *   home        — school cards and "What you can compare" cells
 * and that no other .nf-tab / .nf-tag / .nf-tabbed exists on the page. So day 1
 * and the last second of day 30 must show the target's flag, and day 31 must not.
 *
 * Per flagged element it also checks:
 *   - nothing moves: the element's size and its children's offsets within it
 *     are identical (±0.5px) on day 1 and day 31;
 *   - the tab sits inside its box on the inline-end side, at its
 *     inset-inline-start from the inline-start edge (so in ar it hangs from the
 *     RIGHT edge), on one line, and a chip's tab touches no other chip;
 *   - colors: tab fill = :root --accent-800, flagged border/outline = :root
 *     --accent-700, tab text #fff (light) / #161819 (dark) — including the cards
 *     inside an .ls-section, which re-points --accent-700 to the school color;
 *   - letter-spacing is 0px in hi and ar.
 * Screenshots of every flagged place go to --shots (default: a temp folder).
 *
 * Targets come from the registry: the newest `area` entry, the newest area
 * entry inside an .ls-section area (School at a Glance, Learning Support,
 * Faith), and the home page anchored on the newest `compare`/`school` entry.
 *
 * Needs a built site being served (not part of `npm run build`):
 *   npm run build && npx vite preview          # http://localhost:4173
 *   npm run audit:newcontent > <log> 2>&1      # never pipe it through tail
 *   npm run audit:newcontent -- --headed --shots <dir>
 * --fixture runs against the dev server with the dev fixture switched on, for
 * the two kinds the registry has no real entry for today (a school card and a
 * card in an area the school already had):
 *   VITE_NEW_FLAGS_FIXTURE=1 npx vite           # http://localhost:5173
 *   npm run audit:newcontent -- --fixture
 * --langs en,ar,hi (default) picks the locales; Phase 2 adds more.
 * A locale whose catalog has no `newFlag` key yet renders the English label
 * (i18next falls back); that is printed as "awaiting translation", not failed,
 * so an English-first Phase 1 runs clean. --require-translations makes it a
 * finding: Phase 2 runs with it. A key that IS in the catalog must render
 * exactly as written there.
 *
 * Exit 0 clean · 1 findings · 2 bad usage or the server is unreachable.
 */
import { chromium } from 'playwright'
import { mkdirSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { NEW_CONTENT, newContentFixture } from '../src/data/newContent.ts'
import { NEW_FLAG_DAYS, isNewAt, utcDayStart } from '../src/lib/newContent.ts'
import { linkName } from '../src/lib/cardLink.ts'
import { settle } from './audit_scope.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const args = process.argv.slice(2)
const val = (f, d) => { const i = args.indexOf(f); return i === -1 ? d : args[i + 1] }
const FIXTURE = args.includes('--fixture')
const BASE = val('--base', FIXTURE ? 'http://localhost:5173' : 'http://localhost:4173').replace(/\/$/, '')
const HEADLESS = !args.includes('--headed')
const SHOTS = val('--shots', join(tmpdir(), 'audit-newcontent'))
const LANGS = val('--langs', 'en,ar,hi').split(',')
mkdirSync(SHOTS, { recursive: true })

const DAY = 86_400_000
const manifest = JSON.parse(readFileSync(join(ROOT, 'src/data/schools.json'), 'utf8'))
const catalog = (lang) => JSON.parse(readFileSync(join(ROOT, `src/locales/${lang}.json`), 'utf8'))
const EN = catalog('en')
const REQUIRE_TRANSLATIONS = args.includes('--require-translations')
const untranslated = new Set()
const label = (lang, key) => {
  const own = catalog(lang).newFlag?.[key]
  if (own !== undefined || lang === 'en') return own ?? EN.newFlag[key]
  untranslated.add(`${lang} newFlag.${key}`)
  return EN.newFlag[key]
}
const areaHref = (slug) =>
  '#' + linkName(EN.topics?.[slug] ?? manifest.topics.find((t) => t.slug === slug)?.name ?? slug)

/* --------------------------------------------------------- expectations */

const entriesAt = (t) => [
  ...NEW_CONTENT,
  ...(FIXTURE ? newContentFixture(new Date(t).toISOString().slice(0, 10)) : []),
]
const live = (t) => entriesAt(t).filter((e) => e.show !== false && isNewAt(e.addedOn, t))

function expectSchool(slug, t) {
  const L = live(t)
  const areas = new Set(L.filter((e) => e.kind === 'area' && e.school === slug).map((e) => e.area))
  const cards = new Set(
    L.filter((e) => e.kind === 'card' && e.school === slug).map((e) => `${e.area}:${e.card}`),
  )
  return { areas, cards }
}
function expectHome(t) {
  const L = live(t)
  return {
    schools: new Set(L.filter((e) => e.kind === 'school').map((e) => e.school)),
    compare: new Set(L.filter((e) => e.kind === 'compare').map((e) => e.area)),
    banner: L.some((e) => e.kind === 'page' && e.page === 'start'),
  }
}

/* -------------------------------------------------------------- targets */

const newest = (list) => [...list].sort((a, b) => (a.addedOn < b.addedOn ? 1 : -1))[0]
const LS_AREAS = new Set(['school-at-a-glance', 'learning-support', 'faith-spiritual-life', 'transportation'])
const todayStart = utcDayStart(new Date().toISOString().slice(0, 10))
const targets = []
if (FIXTURE) {
  targets.push({ kind: 'school', slug: 'providence-day', anchor: todayStart, why: 'fixture: sports:cup card in an existing area' })
  targets.push({ kind: 'home', anchor: todayStart, why: 'fixture: Davidson Day school card + After School cell' })
} else {
  const a = newest(NEW_CONTENT.filter((e) => e.kind === 'area'))
  if (a) targets.push({ kind: 'school', slug: a.school, anchor: utcDayStart(a.addedOn), why: `newest area: ${a.school} ${a.area}` })
  const ls = newest(NEW_CONTENT.filter((e) => e.kind === 'area' && LS_AREAS.has(e.area)))
  if (ls && ls.school !== a?.school) targets.push({ kind: 'school', slug: ls.school, anchor: utcDayStart(ls.addedOn), why: `newest .ls-section area: ${ls.school} ${ls.area}` })
  const h = newest(NEW_CONTENT.filter((e) => ['compare', 'school', 'page'].includes(e.kind)))
  if (h) targets.push({ kind: 'home', anchor: utcDayStart(h.addedOn), why: `newest home entry: ${h.kind} ${h.school ?? h.area ?? h.page}` })
}
if (!targets.length) {
  console.log('audit:newcontent — the registry has no entries; nothing to audit.')
  process.exit(0)
}

// [lang, theme, width, times]. Day 30's last second is checked once, in en.
const LAST = NEW_FLAG_DAYS * DAY - 1000
const CONFIGS = [
  ['en', 'light', 1280, [0, LAST, NEW_FLAG_DAYS * DAY]],
  ['en', 'dark', 1280, [0, NEW_FLAG_DAYS * DAY]],
  ['en', 'light', 390, [0, NEW_FLAG_DAYS * DAY]],
  ['en', 'light', 360, [0, NEW_FLAG_DAYS * DAY]],
  ['ar', 'light', 1280, [0, NEW_FLAG_DAYS * DAY]],
  ['ar', 'dark', 390, [0, NEW_FLAG_DAYS * DAY]],
  ['hi', 'light', 1280, [0, NEW_FLAG_DAYS * DAY]],
].filter(([l]) => LANGS.includes(l))
for (const l of LANGS) if (!CONFIGS.some(([c]) => c === l)) CONFIGS.push([l, 'light', 1280, [0, NEW_FLAG_DAYS * DAY]])
// The fixture moves with the clock, so day 31 means nothing there.
if (FIXTURE) for (const c of CONFIGS) c[3] = [0]

/* ------------------------------------------------------------- browser */

/** Runs in the page: the flagged set, plus geometry and styles of each flaggable element. */
function collect() {
  const R = (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, l: r.left, r: r.right, t: r.top, b: r.bottom } }
  const rel = (box, el) => { const a = R(box), b = R(el); return { x: b.x - a.x, y: b.y - a.y, w: b.w, h: b.h } }
  const textRect = (a) => {
    const tn = [...a.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim())
    if (!tn) return null
    const rg = document.createRange(); rg.selectNodeContents(tn)
    const r = rg.getBoundingClientRect(); const b = a.getBoundingClientRect()
    return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }
  }
  const probe = (v) => {
    const d = document.createElement('div'); d.style.color = `var(${v})`; document.body.appendChild(d)
    const c = getComputedStyle(d).color; d.remove(); return c
  }
  const tabInfo = (tab) => {
    if (!tab) return null
    const cs = getComputedStyle(tab)
    const cb = tab.offsetParent
    const cbcs = cb ? getComputedStyle(cb) : null
    return {
      text: tab.textContent, rect: R(tab), cb: cb ? R(cb) : null,
      cbBorderL: cbcs ? parseFloat(cbcs.borderLeftWidth) : 0, cbBorderR: cbcs ? parseFloat(cbcs.borderRightWidth) : 0,
      bg: cs.backgroundColor, color: cs.color, ls: cs.letterSpacing, inset: parseFloat(cs.insetInlineStart),
      fontSize: parseFloat(cs.fontSize), padT: parseFloat(cs.paddingTop), padB: parseFloat(cs.paddingBottom),
      lineHeight: cs.lineHeight, ws: cs.whiteSpace, display: cs.display,
    }
  }
  const item = (el, id, tabSel, kidSels) => {
    const cs = getComputedStyle(el)
    const kids = {}
    for (const s of kidSels) { const k = el.querySelector(s); if (k) kids[s] = rel(el, k) }
    const tr = el.matches('a') ? textRect(el) : null
    if (tr) kids['#text'] = tr
    return {
      id, flagged: el.classList.contains('nf-tabbed'), active: el.classList.contains('is-active'), visible: el.getClientRects().length > 0,
      box: R(el), kids, tab: tabInfo(el.querySelector(tabSel)),
      border: cs.borderTopColor, outline: cs.outlineColor, outlineW: cs.outlineWidth,
      inLs: !!el.closest('.ls-section'),
    }
  }
  const row = document.querySelector('.school-header-topics')
  return {
    rtl: document.documentElement.dir === 'rtl',
    accent800: probe('--accent-800'), accent700: probe('--accent-700'),
    row: row ? R(row) : null,
    chips: [...document.querySelectorAll('.school-header-topics a.chip')].map((a) =>
      item(a, a.getAttribute('href'), ':scope > .nf-tab', ['svg'])),
    nav: [...document.querySelectorAll('.dossier-nav a')].map((a) =>
      item(a, a.getAttribute('href'), ':scope > .nf-tag', ['svg', '.count'])),
    cards: [...document.querySelectorAll('[data-card]')].map((d) =>
      item(d, d.dataset.card, ':scope > summary > .nf-tab', [':scope > summary', ':scope > summary .note-card-head', ':scope > summary .topic-title', ':scope > summary .topic-teaser', ':scope > summary .plusmark'])),
    schools: [...document.querySelectorAll('a.school-card')].map((a) =>
      item(a, a.getAttribute('href').replace(/\/$/, '').split('/').pop(), ':scope > .nf-tab', ['.school-card-head', '.badge', '.school-card-name'])),
    cells: [...document.querySelectorAll('a.topic-cell')].map((a) =>
      item(a, new URL(a.href).searchParams.get('topic'), ':scope > .nf-tab', ['.topic-cell-icon', '.topic-name', '.topic-cta'])),
    /* The Start Here banner: navy, with a stripe along its top edge. */
    banners: [...document.querySelectorAll('a.wz-entry')].map((a) => ({
      ...item(a, 'start-banner', '.wz-flags > .nf-tab:not(.wz-beta)', ['.wz-entry-icon', '.wz-entry-title', '.wz-entry-go']),
      stripe: R(a.querySelector('.wz-stripe')), fill: getComputedStyle(a).backgroundColor,
      beta: tabInfo(a.querySelector('.wz-beta')),
    })),
    counts: {
      tab: document.querySelectorAll('.nf-tab:not(.wz-beta)').length,
      tag: document.querySelectorAll('.nf-tag').length,
      tabbed: document.querySelectorAll('.nf-tabbed').length,
    },
  }
}

const findings = []
const notes = []
const bad = (ctx, msg) => { findings.push(`${ctx}: ${msg}`); console.log(`  ✗ ${msg}`) }
const near = (a, b, tol = 0.6) => Math.abs(a - b) <= tol
const ON_FILL = { light: 'rgb(255, 255, 255)', dark: 'rgb(22, 24, 25)' }

function checkTab(ctx, it, snap, theme, lang, expectText) {
  const tab = it.tab
  if (!tab) return bad(ctx, `${it.id}: flagged but no tab/tag element`)
  if (tab.text !== expectText) bad(ctx, `${it.id}: label "${tab.text}", expected "${expectText}"`)
  if (tab.bg !== snap.accent800) bad(ctx, `${it.id}: fill ${tab.bg} ≠ :root --accent-800 ${snap.accent800}`)
  if (tab.color !== ON_FILL[theme]) bad(ctx, `${it.id}: text ${tab.color} ≠ ${ON_FILL[theme]}`)
  if (tab.ws !== 'nowrap') bad(ctx, `${it.id}: white-space ${tab.ws}`)
  if (['hi', 'ar', 'bn', 'te', 'fa'].includes(lang) && tab.ls !== '0px' && tab.ls !== 'normal') bad(ctx, `${it.id}: letter-spacing ${tab.ls} in ${lang}`)
  if (!it.visible || tab.rect.w === 0) return // hidden at this width (the side list below 900px)
  // One line: no taller than one line box plus padding.
  const oneLine = (tab.lineHeight === 'normal' ? tab.fontSize * 1.4 : parseFloat(tab.lineHeight)) + tab.padT + tab.padB + 1
  if (tab.rect.h > oneLine) bad(ctx, `${it.id}: tab ${tab.rect.h.toFixed(1)}px tall, wrapped? (one line ≤ ${oneLine.toFixed(1)})`)
}

function checkGeometry(ctx, kind, it, snap) {
  const tab = it.tab
  if (!tab || !it.visible || tab.rect.w === 0) return
  const box = it.box
  if (kind === 'nav') {
    if (tab.rect.l < box.l - 0.5 || tab.rect.r > box.r + 0.5) bad(ctx, `${it.id}: tag spills out of its row`)
    return
  }
  // Inline-end edge stays inside the box.
  if (!snap.rtl && tab.rect.r > box.r + 0.5) bad(ctx, `${it.id}: tab's right edge ${tab.rect.r.toFixed(1)} past the box ${box.r.toFixed(1)}`)
  if (snap.rtl && tab.rect.l < box.l - 0.5) bad(ctx, `${it.id}: tab's left edge ${tab.rect.l.toFixed(1)} past the box ${box.l.toFixed(1)} (RTL)`)
  // Inset from the inline-start edge of the containing block's padding box.
  const cb = tab.cb
  if (cb) {
    const off = snap.rtl ? cb.r - tab.cbBorderR - tab.rect.r : tab.rect.l - (cb.l + tab.cbBorderL)
    if (!near(off, tab.inset)) bad(ctx, `${it.id}: tab sits ${off.toFixed(1)}px from the ${snap.rtl ? 'right' : 'left'} edge, inset-inline-start is ${tab.inset}px`)
  }
  if (kind === 'cell') {
    if (tab.rect.t < box.t - 0.5 || tab.rect.b > box.b + 0.5 || tab.rect.l < box.l - 0.5 || tab.rect.r > box.r + 0.5) bad(ctx, `${it.id}: cell tab not inside its cell`)
  }
  if (kind === 'chip') {
    if (snap.row && tab.rect.t < snap.row.t - 0.5) bad(ctx, `${it.id}: tab above the chip row (${tab.rect.t.toFixed(1)} < ${snap.row.t.toFixed(1)})`)
    for (const o of snap.chips) {
      if (o.id === it.id || !o.visible) continue
      const b = o.box
      if (tab.rect.l < b.r && tab.rect.r > b.l && tab.rect.t < b.b && tab.rect.b > b.t) bad(ctx, `${it.id}: tab overlaps the ${o.id} chip`)
    }
  }
}

function checkBorder(ctx, kind, it, snap) {
  if (kind === 'nav') return
  if (kind === 'cell') {
    if (it.outline !== snap.accent700) bad(ctx, `${it.id}: outline ${it.outline} ≠ :root --accent-700 ${snap.accent700}${it.inLs ? ' (inside .ls-section)' : ''}`)
    return
  }
  if (kind === 'chip' && it.active) return // active wins: the chip keeps the school color
  if (it.border !== snap.accent700) bad(ctx, `${it.id}: border ${it.border} ≠ :root --accent-700 ${snap.accent700}${it.inLs ? ' (inside .ls-section)' : ''}`)
}

/** The banner's tab: white with the banner's own navy as its text, in both themes,
 *  under the stripe and clear of everything in the banner. */
function checkBanner(ctx, it, snap, lang, expectText) {
  const tab = it.tab
  if (tab.text !== expectText) bad(ctx, `banner: label "${tab.text}", expected "${expectText}"`)
  if (tab.bg !== 'rgb(255, 255, 255)') bad(ctx, `banner: fill ${tab.bg}, expected white`)
  if (tab.color !== it.fill) bad(ctx, `banner: text ${tab.color} is not the banner's navy ${it.fill}`)
  if (['hi', 'ar', 'bn', 'te', 'fa'].includes(lang) && tab.ls !== '0px' && tab.ls !== 'normal') bad(ctx, `banner: letter-spacing ${tab.ls} in ${lang}`)
  if (tab.rect.t < it.stripe.b - 0.5) bad(ctx, `banner: the tab covers the stripe (${tab.rect.t.toFixed(1)} < ${it.stripe.b.toFixed(1)})`)
  for (const [sel, k] of Object.entries(it.kids)) {
    if (tab.rect.b - it.box.t > k.y + 0.5 && tab.rect.l - it.box.l < k.x + k.w && tab.rect.r - it.box.l > k.x) bad(ctx, `banner: the tab overlaps ${sel}`)
  }
  checkGeometry(ctx, 'banner', it, snap)
}

function compareSets(ctx, what, got, want) {
  const g = [...got].sort(), w = [...want].sort()
  if (g.join('|') !== w.join('|')) bad(ctx, `${what}: flagged [${g.join(', ')}], registry says [${w.join(', ')}]`)
}

async function load(browser, url, { theme, width, time }) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 })
  await ctx.route(/cloudflareinsights\.com/, (r) => r.abort())
  await ctx.addInitScript((t) => { try { localStorage.setItem('cs-theme', t) } catch {} }, theme)
  const page = await ctx.newPage()
  await page.clock.setFixedTime(new Date(time))
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60_000 })
  // React must have mounted, or a day-31 "no flags" would pass on the static snapshot.
  await page.waitForFunction(
    () => Object.keys(document.getElementById('root') ?? {}).some((k) => k.startsWith('__reactContainer')),
    null, { timeout: 30_000 },
  )
  await settle(page)
  return { ctx, page }
}

const KINDS = { chip: 'chips', nav: 'nav', card: 'cards', school: 'schools', cell: 'cells' }

let browser
try {
  browser = await chromium.launch({ channel: 'chrome', headless: HEADLESS })
} catch {
  browser = await chromium.launch({ headless: HEADLESS })
}
try {
  const res = await fetch(BASE + '/')
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
} catch (e) {
  console.error(`✗ ${BASE} is unreachable (${e.message}). Start ${FIXTURE ? 'VITE_NEW_FLAGS_FIXTURE=1 npx vite' : 'npm run build && npx vite preview'} first.`)
  await browser.close()
  process.exit(2)
}

console.log(`audit:newcontent — ${BASE}${FIXTURE ? ' (fixture)' : ''}, screenshots → ${SHOTS}`)
for (const t of targets) console.log(`  target: ${t.kind === 'home' ? 'home' : t.slug} — ${t.why}, day 1 = ${new Date(t.anchor).toISOString().slice(0, 10)}`)

const total = targets.reduce((n) => n + CONFIGS.reduce((m, c) => m + c[3].length, 0), 0)
let step = 0
for (const tg of targets) {
  for (const [lang, theme, width, offsets] of CONFIGS) {
    const snaps = []
    for (const off of offsets) {
      const time = tg.anchor + off
      const day = Math.floor(off / DAY) + 1
      const path = tg.kind === 'home' ? '/' : `/school/${tg.slug}/`
      const url = `${BASE}${path}${lang === 'en' ? '' : `?lang=${lang}`}`
      const ctxName = `${tg.kind === 'home' ? 'home' : tg.slug} ${lang} ${theme} ${width} day${day}${off === LAST ? '-end' : ''}`
      const t0 = Date.now()
      const { ctx, page } = await load(browser, url, { theme, width, time })
      const snap = await page.evaluate(collect)
      step++
      console.log(`[${step}/${total}] ${ctxName} ${((Date.now() - t0) / 1000).toFixed(1)}s`)
      const flagged = (list) => new Set(list.filter((x) => x.flagged || x.tab).map((x) => x.id))
      if (tg.kind === 'school') {
        const ex = expectSchool(tg.slug, time)
        const wantChips = new Set([...ex.areas].map(areaHref))
        compareSets(ctxName, 'header chips', flagged(snap.chips), wantChips)
        compareSets(ctxName, 'side-list tags', new Set(snap.nav.filter((x) => x.tab).map((x) => x.id)), wantChips)
        const wantCards = new Set(snap.cards.filter((c) => ex.areas.has(c.id.split(':')[0]) || ex.cards.has(c.id)).map((c) => c.id))
        compareSets(ctxName, 'cards', flagged(snap.cards), wantCards)
        for (const c of ex.cards) if (!snap.cards.some((x) => x.id === c)) bad(ctxName, `registry card ${c} is not on the page`)
        const n = wantChips.size * 2 + wantCards.size
        if (snap.counts.tab + snap.counts.tag !== n) bad(ctxName, `${snap.counts.tab + snap.counts.tag} flags on the page, expected ${n}`)
        if (snap.counts.tabbed !== wantChips.size + wantCards.size) bad(ctxName, `${snap.counts.tabbed} .nf-tabbed elements, expected ${wantChips.size + wantCards.size}`)
        if (off === offsets[0] && !FIXTURE && wantChips.size === 0) bad(ctxName, 'the target area is not flagged on day 1')
      } else {
        const ex = expectHome(time)
        compareSets(ctxName, 'school cards', flagged(snap.schools), ex.schools)
        compareSets(ctxName, 'compare cells', flagged(snap.cells), ex.compare)
        const n = ex.schools.size + ex.compare.size
        const tabs = n + (ex.banner ? 1 : 0) // the banner's tab changes no border, so it is no .nf-tabbed
        if (snap.counts.tab + snap.counts.tag !== tabs || snap.counts.tabbed !== n) bad(ctxName, `${snap.counts.tab} tabs / ${snap.counts.tabbed} .nf-tabbed on the page, expected ${tabs} / ${n}`)
        const banner = snap.banners[0]
        if (!banner) bad(ctxName, 'no Start Here banner on the home page')
        else if (!!banner.tab !== ex.banner) bad(ctxName, `the Start Here banner is ${banner.tab ? '' : 'not '}flagged, the registry says ${ex.banner}`)
        else {
          if (banner.tab) checkBanner(ctxName, banner, snap, lang, label(lang, 'new'))
          // BETA has no end date, so it is there on day 1 and on day 31, in the same style.
          if (!banner.beta) bad(ctxName, 'the Start Here banner has no BETA tab')
          else {
            checkBanner(ctxName, { ...banner, id: 'BETA', tab: { ...banner.beta, cb: null } }, snap, lang, banner.beta.text)
            const [n, b] = [banner.tab, banner.beta]
            if (n && (n.rect.t !== b.rect.t || n.rect.h !== b.rect.h || n.fontSize !== b.fontSize)) bad(ctxName, 'BETA and NEW do not line up')
            if (n && (snap.rtl ? b.rect.r > n.rect.l : b.rect.l < n.rect.r)) bad(ctxName, 'BETA overlaps NEW')
          }
        }
      }
      for (const [kind, key] of Object.entries(KINDS)) {
        for (const it of snap[key]) {
          if (!it.tab) continue
          checkTab(ctxName, it, snap, theme, lang, label(lang, kind === 'school' ? 'newSchool' : 'new'))
          checkGeometry(ctxName, kind, it, snap)
          checkBorder(ctxName, kind, it, snap)
        }
      }
      if (off === 0) {
        const base = join(SHOTS, `${tg.kind === 'home' ? 'home' : tg.slug}-${lang}-${theme}-${width}`)
        const shoot = async (sel, name) => {
          const el = page.locator(sel).first()
          if ((await el.count()) && (await el.isVisible())) await el.screenshot({ path: `${base}-${name}.png` }).catch(() => {})
        }
        if (tg.kind === 'school') {
          await shoot('.school-header-topics', 'chips')
          await shoot('.dossier-nav', 'side-list')
          const cards = page.locator('details.note-card.nf-tabbed')
          const n = await cards.count()
          if (n) await cards.first().scrollIntoViewIfNeeded().catch(() => {})
          await shoot('details.note-card.nf-tabbed', 'card')
          await shoot('.ls-section details.note-card.nf-tabbed', 'card-ls')
        } else {
          await shoot('a.wz-entry', 'banner')
          await shoot('.school-grid', 'schools')
          await shoot('.topic-grid', 'compare')
        }
      }
      snaps.push({ off, snap })
      await ctx.close()
    }
    // Nothing moves: every element flagged on day 1 keeps its size and its children's offsets on the last day measured.
    // The side-list tag is the one flag that is not absolutely positioned (the
    // design puts it after the title, in the row). A long translated label plus
    // the tag can wrap and make the row taller. That is a layout SHIFT only in
    // English, where the pre-rendered English snapshot paints first and React
    // adds the tag after it. A non-English reader sees nothing until React's
    // first paint (html[data-i18n-pending], index.html + src/main.tsx), which
    // already holds the tag, so there a taller row is a note, not a finding.
    const first = snaps[0], last = snaps[snaps.length - 1]
    if (first && last && first !== last) {
      const ctxName = `${tg.kind === 'home' ? 'home' : tg.slug} ${lang} ${theme} ${width} day1→day${Math.floor(last.off / DAY) + 1}`
      const report = (key, msg) =>
        key === 'nav' && lang !== 'en'
          ? (notes.push(`${ctxName}: ${msg}`), console.log(`  · note (no shift: first paint is React's) ${msg}`))
          : bad(ctxName, msg)
      for (const key of [...Object.values(KINDS), 'banners']) {
        for (const a of first.snap[key]) {
          if (!a.tab || !a.visible) continue
          const b = last.snap[key].find((x) => x.id === a.id)
          if (!b) { bad(ctxName, `${a.id} is missing on the later load`); continue }
          if (!near(a.box.w, b.box.w) || !near(a.box.h, b.box.h)) report(key, `${a.id}: box ${a.box.w.toFixed(1)}×${a.box.h.toFixed(1)} → ${b.box.w.toFixed(1)}×${b.box.h.toFixed(1)}`)
          for (const [k, ra] of Object.entries(a.kids)) {
            const rb = b.kids[k]
            if (!rb) continue
            if (!near(ra.x, rb.x) || !near(ra.y, rb.y) || !near(ra.w, rb.w) || !near(ra.h, rb.h)) report(key, `${a.id} ${k}: moved (${ra.x.toFixed(1)},${ra.y.toFixed(1)} ${ra.w.toFixed(1)}×${ra.h.toFixed(1)}) → (${rb.x.toFixed(1)},${rb.y.toFixed(1)} ${rb.w.toFixed(1)}×${rb.h.toFixed(1)})`)
          }
        }
      }
    }
  }
}
await browser.close()

if (untranslated.size) {
  const msg = `newFlag key(s) not in the catalog, rendered in English: ${[...untranslated].sort().join(', ')}`
  if (REQUIRE_TRANSLATIONS) { findings.push(msg); console.log(`\n✗ ${msg}`) }
  else console.log(`\nAwaiting translation (Phase 2): ${[...untranslated].sort().join(', ')}`)
}
if (notes.length) console.log(`\n${notes.length} note(s): a side-list row changes shape with its tag in a non-English locale (no layout shift).`)
console.log(`\n${findings.length ? `✗ ${findings.length} finding(s)` : '✓ clean'} — screenshots in ${SHOTS}`)
process.exit(findings.length ? 1 : 0)
