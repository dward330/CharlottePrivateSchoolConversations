---
name: hairlines
title: Grid lines that vanish: draw every hairline at any zoom level, and on Farsi and Arabic pages
status: implemented
phases: 1
created: 2026-12-30
branch: fix/hairlines
prs: [686]
---

# Grid lines that vanish

## Goal

Every thin line between cells in the app's grids shows, in every browser, at every zoom level
and in both reading directions. Today a column or row of lines can disappear in Firefox when
the page is zoomed out, and Farsi and Arabic pages lose most of their vertical lines at 100%.
It worked when `npm run audit:hairlines` (new in this plan) reports 0 missing lines.

## Context

The user reported it on 2026-12-30 with a Firefox screenshot of Home's *What you can compare*
grid: the whole line between columns 2 and 3 was missing. The grid in the screenshot is 988px
wide against 1104px in CSS, so the page was at 90% zoom on a standard (1x) screen. That picture
was reproduced in Playwright Firefox at 90%.

There are **two separate causes**, both in `src/index.css`.

**1. A 1px line is less than one screen pixel when zoomed out.** At 90% on a 1x screen a CSS
pixel is 0.8955 of a screen pixel. Whether the line survives rounding depends on where the grid
lands, so it comes and goes with window width. A `border` is never rounded to nothing, which is
why the outer box always shows. The app's inner lines are not borders. They use two techniques,
and both fail:

- **Shadow grids (9 rules).** Each cell draws `box-shadow: -1px 0 0, 0 -1px 0, 0 1px 0`.
- **Gap grids (15 rules).** `gap: 1px` over `background: var(--border)`.

**2. The shadow grids draw the vertical line on the physical left.** In RTL the next cell sits on
the left and is painted later, so its opaque background covers the line. This happens in every
browser at 100%.

Measured on the current build, 1217px wide, all cards open (missing / total lines):

| Page, Firefox | 100% | 90% | 80% | 67% |
|---|---|---|---|---|
| `/` | 0/19 | 3/19 | 5/19 | 2/19 |
| `/?lang=fa` | 7/19 | 7/19 | 9/19 | 7/19 |
| `/school/providence-day/` | 0/227 | 23/227 | 34/227 | 60/227 |
| `/school/providence-day/?lang=ar` | 85/227 | 85/227 | 95/227 | 103/227 |

With the CSS below injected into that same build, all 16 cells were **0**. Shifting Home's grid
in 0.1px steps at real 90% and 80% Firefox zoom also gave 0 missing at all 12 positions, against
up to 7 before. Chromium and WebKit drop a few lines when zoomed out too.

## Decisions

- **One `--hair` token that is never thinner than one screen pixel**, set by `max-resolution`
  media queries and used by both techniques. It leaves layout alone, and at 100% and above it is
  exactly `1px`, so an English page there does not change.
- **Not real borders on the cells.** Tested: `border` plus a `-1px` margin still lost up to 15
  lines at a width on Home, because the neighbour's background covers them.
- **Direction through `--hair-start` / `--hair-end`**, because `box-shadow` has no logical offsets.
- **Do not raise the NEW cell with `z-index`.** Tested: it covers its neighbour's line at 67%.
  Leave the `.topic-cell.nf-tabbed` rules as they are.
- **No design step.** This restores the lines the design already shows and adds nothing. The
  design project's CSS copy is still refreshed (step 6).
- **The pixel audit is not in the build**, like the other browser audits: it needs a preview server.

## Approvals needed

None. This is a rendering fix, not a UX change.

## Out of scope

- Anything drawn with a real `border`, and table rules. They already hold.
- The colors, thickness at 100%, or layout of any grid.

## Steps

Single-phase: adds no user-facing text.

1. **Add the tokens.** In `src/index.css`, directly after the first `:root { … }` block (the one
   that defines `--border`), add:

   ```css
   /* Hairlines between grid cells. Zoomed out on a 1x screen, 1px is less than one screen
      pixel and Firefox can round it to nothing, so a whole column of lines vanishes. --hair is
      never thinner than one screen pixel. Use it for any line drawn by a gap, a box-shadow or a
      1px-wide box; a real border never vanishes and needs none of this. box-shadow has no
      logical offsets, so --hair-start / --hair-end carry the direction: a line drawn on the
      wrong side is covered by the next cell. `npm run audit:hairlines` checks both. */
   :root {
     --hair: 1px;
     --hair-start: calc(-1 * var(--hair));
     --hair-end: var(--hair);
   }
   :root[dir='rtl'] {
     --hair-start: var(--hair);
     --hair-end: calc(-1 * var(--hair));
   }
   @media (max-resolution: 0.999dppx) { :root { --hair: 1.13px; } }
   @media (max-resolution: 0.889dppx) { :root { --hair: 1.27px; } }
   @media (max-resolution: 0.789dppx) { :root { --hair: 1.52px; } }
   @media (max-resolution: 0.659dppx) { :root { --hair: 2.01px; } }
   @media (max-resolution: 0.499dppx) { :root { --hair: 3.4px; } }
   ```

   Keep that order: the later, narrower query must win. Each value times the lowest ratio in its
   band is just over 1. Firefox reports 0.8955 at 90%, not 0.9, so do not round the limits.
   `dir` is set on `<html>` in `src/lib/i18n.ts`.

2. **Convert the 9 shadow rules** in `src/index.css`:
   `.topic-grid > .topic-cell:nth-last-child(-n + 4):not(:last-child)`,
   `.topic-grid > .topic-cell:last-child`, `.hairline-grid > *`, `.stat-tile`,
   `.fa-contents a`, `.clubs-roster::after`, `.cs-roster > *, .cs-timeline > *`,
   `.adm-deadline` and `.ls-stats .stat-tile`. In each `box-shadow`:

   | Now | Becomes |
   |---|---|
   | `-1px 0 0 var(--border)` | `var(--hair-start) 0 0 var(--border)` |
   | `1px 0 0 var(--border)` (only `.topic-cell:last-child`) | `var(--hair-end) 0 0 var(--border)` |
   | `0 -1px 0 var(--border)` | `0 calc(-1 * var(--hair)) 0 var(--border)` |
   | `0 1px 0 var(--border)` | `0 var(--hair) 0 var(--border)` |

   Keep `.ls-stats .stat-tile`'s `inset 0 3px 0 var(--ls-gold)`. Where a nearby comment says
   "left" for the vertical rule, say "start".

3. **Convert the 15 gap rules** in `src/index.css`, `gap: 1px` → `gap: var(--hair)`:
   `.sports-board`, `.sports-coaches`, `.cup-sports`, `.cup-panels`, `.arts-divisions`,
   `.arts-season`, `.arts-media`, `.arts-exhibits`, `.clubs-strips`, `.clubs-programs`,
   `.cs-stats`, `.cs-quintiles`, `.as-rhythm`, `.it-grid`, `.ls-grid`.
   Leave `.source-chip`, `.hsp-schol`, `.su-sb-tab` and `.wz-tile-text`: their 1px gap is
   spacing between lines of text, not a line.

4. **Convert the 4 lines drawn as a 1px box**, which can vanish the same way:
   `.fa-timeline-rule` (`height`), `.sports-tl-line` (`width`), `.adm-step::before` (`width`) and
   `.pv-tick` (`width`), each `1px` → `var(--hair)`. The planning runs did not cover these four,
   so look at them by eye (Verification). Leave the visually-hidden 1px boxes (`clip: rect(…)`).

5. **Add the audit.** Create `scripts/audit_hairlines.mjs` with exactly the script in the appendix.
   Add `"audit:hairlines": "node scripts/audit_hairlines.mjs"` to `package.json` beside
   `audit:rtlpunct`. In `CLAUDE.md`, under *Testing and verification conventions*, add one bullet:
   a line between cells uses `--hair` (never a bare `1px` gap or shadow), and
   `npm run audit:hairlines` checks it in Firefox at four zoom levels, needing
   `npm run build && npx vite preview`.

6. **Refresh the design project's CSS**, per `.claude/docs/design-sync.md`: run
   `npm run design:capture -- --css --out <dir>`, compare with the live `app-css/` files, publish
   the chunks that changed with `publish_files`, then `design:verify` each. The pages link that
   CSS, so none needs a new capture unless its markup changed. Add a row to the doc's refresh
   notes. If the artifact tools cannot list the files, ask the user to reconnect the connector.

## Files touched

| File | Change |
|---|---|
| `src/index.css` | new `--hair` tokens; 9 shadow, 15 gap, 4 box and 2 gradient rules use them |
| `scripts/audit_hairlines.mjs` | new: the pixel check |
| `package.json` | `audit:hairlines` script |
| `CLAUDE.md` | one bullet under *Testing and verification conventions* |
| `.claude/docs/design-sync.md` | refresh note |

## Verification

- [ ] `npm run build` succeeds.
- [ ] `grep -nE "gap: 1px|[^0-9.]-?1px 0 0 var\(--border\)|0 -?1px 0 var\(--border\)" src/index.css`
      prints only the four text-spacing rules named in step 3, and comments.
- [ ] With `npx vite preview` running, `npm run audit:hairlines` prints 16 ✓ lines and exits 0
      (about 35 seconds). Before the fix, 14 of the 16 fail. If Firefox is missing:
      `npx playwright install firefox`.
- [ ] `npm run audit:hairlines -- --browser chromium` and `-- --browser webkit`. Read any finding
      by eye before acting: the planning runs left one false alarm in Chromium (the Admissions
      stat strip in Arabic, whose lines are plainly drawn) and one unexamined line in WebKit at
      80% (`.ls-grid-eligibility`).
- [ ] By eye in Firefox at 100%, 90% and 67%: Home's *What you can compare* in English and Farsi,
      and the step 4 lines (Financial Aid timeline, Sports timeline, Admissions steps, Providence
      Day's bus Day chart).
- [ ] An English page at 100% looks the same as before.
- [ ] `npm run audit:mobile`. The CSS edit widens it to the full sweep by itself.
- [ ] Skip `audit:daterender`, `audit:moneyrender` and `audit:rtlpunct`: no text or text
      direction changes, so they cannot find anything here.

## Risks

| Risk | Mitigation |
|---|---|
| Two neighbouring lines differ by one screen pixel at an odd zoom | Accepted: a slightly thick line beats a missing one. 100% and above is exactly 1px |
| A browser without `resolution` queries | It keeps `1px`, which is today's behavior |
| A later grid is written with a bare `gap: 1px` | The token's comment, the `CLAUDE.md` bullet and the audit |

## Open questions

None.

## Implementation notes

- **The direction tokens are also reset in `:root[dir='rtl'][data-prose='en'] main`**, the rule that
  turns `main` left-to-right for a right-to-left locale whose prose is still English. No locale is in
  that state today; without the reset the next one would lose its vertical lines.
- **The shipped audit differs from the appendix**, which had four faults:
  - `failed += await audit(…)` read `failed` before the await, so parallel pages overwrote each
    other's count and a run with a missing line could exit 0.
  - Late content could move the page between measuring a grid and shooting it, a false miss (the
    planning runs' Admissions strip in Arabic was one). A miss is now measured again and must repeat.
  - It could measure a page that had not finished rendering, and pass it on 28 of 227 lines. It now
    waits until the page stops growing, and fails when zoom levels give different line counts.
  - It runs 8 pages at once, not 4.
- **Two lines drawn as gradient stops also use `--hair`**, which the plan did not list: the
  Admissions contacts grid (`.adm-people`) and the After School hour lines (`.as-tl-track`). Both
  vanished in Firefox the same way (review pass 1). The audit now checks `.adm-people` too, so
  Providence Day's page has 239 lines, and it reads the cells at two distances so an underline cannot cause a
  false miss.
- **Known limit: Safari zoomed out on a standard (1x) screen is probably not fixed.** Safari is
  understood not to change its pixel ratio when it zooms, so the `resolution` queries would not fire
  and `--hair` would stay `1px`. Not tested in Safari itself. Playwright WebKit with CSS `zoom` on the
  page, an approximation, lost the same number of lines with and without the fix at 85% (30 of 227 lines),
  and 70 against 71 at 75%. The right-to-left fix does apply there.
- Playwright's WebKit at a pixel ratio below 1 also draws some lines too faintly for the audit to
  count (up to 30 of 227), so Firefox is the gate and WebKit is read by eye.

### Adversarial review 2026-12-30

Pass 1: 6 found, 5 confirmed, 1 rejected, 4 fixed, 1 declined.

- Contacts grid lines still vanish when zoomed out (must-fix): fixed.
- After School hour lines vanish the same way (should-fix): fixed.
- The audit could not see the contacts grid (should-fix): fixed.
- `CLAUDE.md` and the `--hair` comment do not mention gradients or the two pages the audit reads
  (should-fix): declined by developer.
- The audit could report a false miss beside a title underline (minor): fixed.
- The design CSS refresh was not done (should-fix): rejected, it runs once after the CSS is final.

Pass 2 (on the pass-1 fixes): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined. Nothing in the app.

- The plan index and the *Files touched* table counted 28 rules, not 30 (minor): fixed.
- A note gave Providence Day's 239 lines as every school page's count (minor): fixed.

Pass 3 (on the pass-2 fixes): no findings. Pass 4: skipped, nothing changed after pass 3.

## Appendix: `scripts/audit_hairlines.mjs` (as planned; the shipped script differs, see above)

Run as written during planning (with `--css` injecting the fix): it failed 14 of 16 on the current
build and passed 16 of 16 with the fix.

```js
// audit:hairlines — is every hairline between grid cells actually drawn?
// A 1px line is under one screen pixel when a page is zoomed out on a standard
// screen, and Firefox can round it to nothing (plan hairlines). It is a pixel
// check: no source check can see it. Needs `npm run build && npx vite preview`.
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
const SHADOW = '.hairline-grid,.stat-strip,.fa-contents,.cs-roster,.cs-timeline,.adm-deadlines'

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

async function audit(browser, path, dpr) {
  const page = await (await browser.newContext({ deviceScaleFactor: dpr, viewport: { width: 1217, height: 900 } })).newPage()
  await page.route('**/*', (r) => (r.request().url().startsWith(BASE) ? r.continue() : r.abort()))
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector(path.startsWith('/school') ? 'details.note-card' : '.topic-grid')
  await page.waitForTimeout(1500)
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
  }, SHADOW)
  let lines = 0; const missing = new Map(); const skipped = []
  for (let i = 0; i < count; i++) {
    const grid = page.locator(`[data-hairline="${i}"]`)
    const g = await grid.evaluate((el) => {
      const r = el.getBoundingClientRect()
      return { name: '.' + [...el.classList].join('.'), w: r.width, h: r.height, rtl: getComputedStyle(el).direction === 'rtl',
        cells: [...el.children].map((c) => c.getBoundingClientRect()).filter((q) => q.width > 8 && q.height > 8)
          .map((q) => ({ l: q.left - r.left, t: q.top - r.top, r: q.right - r.left, b: q.bottom - r.top })) }
    })
    if (g.w < 20 || g.h < 20) continue
    let at
    try { at = decode(await grid.screenshot({ timeout: 8000, animations: 'disabled' })) } catch { skipped.push(g.name); continue }
    const px = (n) => Math.round(n * dpr)
    // A line is a pixel within 2 of the boundary that differs from both cells beside it.
    const drawn = (f) => { const a = f(-5), z = f(5); return [-2, -1, 0, 1, 2].some((d) => Math.abs(f(d) - a) > 20 && Math.abs(f(d) - z) > 20) }
    for (const c of g.cells) {
      const side = g.rtl ? c.r : c.l // the inline-start edge: the one shared with the cell before it
      const edges = []
      if (g.rtl ? side < g.w - 8 : side > 8) edges.push((s) => (d) => at(px(side) + d, px(c.t + (c.b - c.t) * s)))
      if (c.t > 8) edges.push((s) => (d) => at(px(c.l + (c.r - c.l) * s), px(c.t) + d))
      for (const e of edges) { lines++; if ([0.2, 0.4, 0.6, 0.8].filter((s) => drawn(e(s))).length < 2) missing.set(g.name, (missing.get(g.name) ?? 0) + 1) }
    }
  }
  const bad = [...missing.values()].reduce((a, b) => a + b, 0)
  console.log(`${bad || !lines || skipped.length ? '✗' : '✓'} ${path} at ${Math.round(dpr * 100)}%: ${bad} of ${lines} lines missing in ${count} grids`)
  for (const [k, n] of missing) console.log(`    ${n} × ${k}`)
  if (skipped.length) console.log(`    not checked: ${skipped.join(', ')}`)
  return bad || !lines || skipped.length ? 1 : 0
}

const browser = await pw[arg('browser', 'firefox')].launch()
const jobs = PATHS.flatMap((p) => SCALES.map((s) => [p, s])); let failed = 0
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) { const [p, s] = jobs.shift(); failed += await audit(browser, p, s) } }))
await browser.close()
process.exit(failed ? 1 : 0)
```
