// audit:hairlines — is every hairline between grid cells actually drawn?
// A 1px line is under one screen pixel when a page is zoomed out on a standard
// screen, and Firefox can round it to nothing (plan hairlines). It is a pixel
// check: no source check can see it. Needs `npm run build && npx vite preview`.
// Firefox is the gate. Playwright's WebKit draws a faint line at a pixel ratio below 1, and
// Safari may not lower its ratio when it zooms, so read a WebKit finding by eye.
//   node scripts/audit_hairlines.mjs [--base http://localhost:4173] [--browser firefox] [--css file]
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'
const require = createRequire(process.cwd() + '/package.json')
const pw = require('playwright')
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d }
const BASE = arg('base', 'http://localhost:4173')
const CSS = arg('css', '') && readFileSync(arg('css'), 'utf8')
const PATHS = ['/', '/?lang=fa', '/school/providence-day/', '/school/providence-day/?lang=ar']
const SCALES = [1, 0.8955, 0.8, 0.6667] // 100%, and Firefox's real ratios at 90 / 80 / 67%
// Grids with no gap to recognize them by: their lines are shadows, or a gradient (.adm-people).
const UNGAPPED = '.hairline-grid,.stat-strip,.fa-contents,.cs-roster,.cs-timeline,.adm-deadlines,.adm-people'

// 8-bit RGB/RGBA, non-interlaced: what every Playwright screenshot is.
function decode(buf) {
  let p = 8, w, h, ct; const idat = []
  while (p < buf.length) {
    const n = buf.readUInt32BE(p), t = buf.toString('ascii', p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + n)
    if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9] }
    if (t === 'IDAT') idat.push(d)
    p += 12 + n
  }
  const bpp = ct === 6 ? 4 : 3, raw = inflateSync(Buffer.concat(idat)), st = w * bpp, out = Buffer.alloc(st * h)
  for (let y = 0; y < h; y++) for (let x = 0, f = raw[y * (st + 1)]; x < st; x++) {
    const a = x >= bpp ? out[y * st + x - bpp] : 0, b = y ? out[(y - 1) * st + x] : 0, c = x >= bpp && y ? out[(y - 1) * st + x - bpp] : 0
    const e = a + b - c, pa = Math.abs(e - a), pb = Math.abs(e - b), pc = Math.abs(e - c)
    const q = f === 1 ? a : f === 2 ? b : f === 3 ? (a + b) >> 1 : f === 4 ? (pa <= pb && pa <= pc ? a : pb <= pc ? b : c) : 0
    out[y * st + x] = (raw[y * (st + 1) + 1 + x] + q) & 255
  }
  return (x, y) => { const i = Math.min(h - 1, Math.max(0, y)) * st + Math.min(w - 1, Math.max(0, x)) * bpp; return out[i] + out[i + 1] + out[i + 2] }
}

// One grid: how many shared edges it has, and how many of them have no line.
async function checkGrid(page, i, dpr) {
  const grid = page.locator(`[data-hairline="${i}"]`)
  const g = await grid.evaluate((el) => {
    const r = el.getBoundingClientRect()
    return { name: '.' + [...el.classList].join('.'), w: r.width, h: r.height, rtl: getComputedStyle(el).direction === 'rtl',
      cells: [...el.children].map((c) => c.getBoundingClientRect()).filter((q) => q.width > 8 && q.height > 8)
        .map((q) => ({ l: q.left - r.left, t: q.top - r.top, r: q.right - r.left, b: q.bottom - r.top })) }
  })
  const out = { name: g.name, lines: 0, missing: 0, skipped: false }
  if (g.w < 20 || g.h < 20) return out
  let at
  try { at = decode(await grid.screenshot({ timeout: 8000, animations: 'disabled' })) } catch { return { ...out, skipped: true } }
  const px = (n) => Math.round(n * dpr)
  // A line is a pixel within 2 of the boundary that differs from both cells beside it. The cells
  // are read 5 pixels out, or 4 if something else (a title's underline) happens to sit at 5.
  const drawn = (f) => [5, 4].some((n) => [-2, -1, 0, 1, 2].some((d) => Math.abs(f(d) - f(-n)) > 20 && Math.abs(f(d) - f(n)) > 20))
  for (const c of g.cells) {
    const side = g.rtl ? c.r : c.l // the inline-start edge: the one shared with the cell before it
    const edges = []
    if (g.rtl ? side < g.w - 8 : side > 8) edges.push((s) => (d) => at(px(side) + d, px(c.t + (c.b - c.t) * s)))
    if (c.t > 8) edges.push((s) => (d) => at(px(c.l + (c.r - c.l) * s), px(c.t) + d))
    for (const e of edges) { out.lines++; if ([0.2, 0.4, 0.6, 0.8].filter((s) => drawn(e(s))).length < 2) out.missing++ }
  }
  return out
}

async function audit(browser, path, dpr) {
  const page = await (await browser.newContext({ deviceScaleFactor: dpr, viewport: { width: 1217, height: 900 } })).newPage()
  await page.route('**/*', (r) => (r.request().url().startsWith(BASE) ? r.continue() : r.abort()))
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector(path.startsWith('/school') ? 'details.note-card' : '.topic-grid')
  // Wait until the page stops growing: a locale's text arrives late, and a half-built page
  // would pass on the few grids it has.
  for (let last = -1, same = 0, n = 0; same < 3 && n < 60; n++) {
    await page.waitForTimeout(500)
    const size = await page.evaluate(() => document.querySelectorAll('*').length)
    same = size === last ? same + 1 : 0
    last = size
  }
  if (CSS) await page.addStyleTag({ content: CSS })
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true }))
  await page.waitForTimeout(400)
  const count = await page.evaluate((sel) => {
    let i = 0
    for (const e of document.querySelectorAll('body *')) {
      const c = getComputedStyle(e)
      if (c.display !== 'grid' || e.children.length < 2 || !e.offsetWidth) continue
      const gapped = parseFloat(c.columnGap) > 0 && parseFloat(c.columnGap) <= 4 && parseFloat(c.rowGap) <= 4 && c.backgroundColor !== 'rgba(0, 0, 0, 0)'
      if (gapped || e.matches(sel)) e.dataset.hairline = String(i++)
    }
    return i
  }, UNGAPPED)
  const results = []
  for (let i = 0; i < count; i++) results.push(await checkGrid(page, i, dpr))
  // Late content can move the page between the measurement and the screenshot, which then
  // shows something else. A rounded-away line is there every time, so a miss must repeat.
  for (let n = 0; n < 2 && results.some((r) => r.missing || r.skipped); n++) {
    await page.waitForTimeout(400)
    for (let i = 0; i < count; i++) if (results[i].missing || results[i].skipped) results[i] = await checkGrid(page, i, dpr)
  }
  const missing = new Map()
  for (const r of results) if (r.missing) missing.set(r.name, (missing.get(r.name) ?? 0) + r.missing)
  const lines = results.reduce((a, r) => a + r.lines, 0)
  const skipped = results.filter((r) => r.skipped).map((r) => r.name)
  const bad = [...missing.values()].reduce((a, b) => a + b, 0)
  console.log(`${bad || !lines || skipped.length ? '✗' : '✓'} ${path} at ${Math.round(dpr * 100)}%: ${bad} of ${lines} lines missing in ${count} grids`)
  for (const [k, n] of missing) console.log(`    ${n} × ${k}`)
  if (skipped.length) console.log(`    not checked: ${skipped.join(', ')}`)
  return { failed: bad || !lines || skipped.length ? 1 : 0, lines }
}

const browser = await pw[arg('browser', 'firefox')].launch()
const jobs = PATHS.flatMap((p) => SCALES.map((s) => [p, s]))
const counted = new Map(PATHS.map((p) => [p, new Set()]))
let failed = 0
await Promise.all(Array.from({ length: 8 }, async () => {
  while (jobs.length) {
    const [p, s] = jobs.shift()
    const r = await audit(browser, p, s) // awaited first: `failed += await …` loses counts
    failed += r.failed
    counted.get(p).add(r.lines)
  }
}))
await browser.close()
// Zoom never changes how many lines a page has, so a different count means one was half-built.
for (const [p, set] of counted) if (set.size > 1) { failed++; console.log(`✗ ${p}: measured ${[...set].join(' and ')} lines at different zoom levels`) }
process.exit(failed ? 1 : 0)
