#!/usr/bin/env node
/**
 * Rendered-page census: English punctuation drawn on the wrong side in fa and ar.
 *
 * WHY THIS EXISTS. ".", ",", '"', "“" and "”" are bidi-NEUTRAL. In a right-to-left
 * paragraph a neutral between an English letter and Farsi or Arabic text takes the
 * paragraph's direction and draws on the far side of the whole English run:
 * "Frank R. Thies, Jr." showed as ".Frank R. Thies, Jr", "4:00 p.m." as ".4:00 p.m",
 * and curly quotes faced the wrong way. keepLatinPunctuation() in src/lib/format.ts
 * fixes it at render time (plan rtlpunct, 2026-12-16), from the end of
 * isolateFigures(). Every render path that goes through the leaf transform,
 * localizeMoneyText() or isolateFigures() gets it. This audit finds the render sites
 * that do not. The same defect family came back five times (year ranges, "+",
 * short ranges, percent ranges, and this), each time found by a reader; the next one
 * is meant to be found here.
 *
 * WHAT IT MEASURES. It walks every text node outside the Latest News section
 * (`.news-*`, never translated) and measures glyph x-positions with
 * Range.getBoundingClientRect(), the method plan pctrange used:
 *   A. an abbreviation's final period ("Jr.", "p.m.", "D.C.") must draw at or right
 *      of the letter before it;
 *   B. in a paragraph with a Latin letter and no Arabic-script letter, a trailing
 *      neutral must draw right of the last Latin letter, and a leading quote or
 *      bracket left of the first;
 *   C. an English quoted span ("…" or “…”) must have its opening mark left of its
 *      first letter or digit and its closing mark right of its last; in a
 *      guillemet span («SOLD OUT!») the punctuation at the inner edge must draw
 *      right of the text (the guillemets themselves mirror correctly either way).
 *   D. a "#" that opens a Latin word ("#OnePrepStrong") must draw left of the
 *      letter after it (plan addschoolglanceprep's follow-up, 2026-12-24).
 *   E. in a digit-hyphen-letter label ("8-A", "2-D") the number must draw left of the
 *      letter (plan transportcatholic, 2026-12-27).
 * Each mark is compared with the letter or digit next to it ON THE SAME LINE: a
 * long quote wraps, and a glyph on the line above says nothing.
 * The patterns are read out of format.ts at startup, never copied, so the audit
 * cannot drift from the function it checks.
 *
 * A "paragraph" for shape B is the text's nearest ancestor that is not a plain
 * inline (a block, a table cell, an inline-block chip, a flex item), because that is
 * where the bidi algorithm starts a new paragraph.
 *
 * SCOPED BY DEFAULT, exactly like audit:daterender (scripts/audit_scope.mjs): a run
 * visits only what the branch changed since `main`, and widens to the full sweep on
 * any render-code change. `--all` forces the full sweep.
 *
 * Needs a built site being served (it is not part of `npm run build`):
 *   npm run build && npx vite preview        # serves http://localhost:4173
 *   npm run audit:rtlpunct                    # scoped, fa and ar
 *   npm run audit:rtlpunct -- --all           # full sweep
 *   npm run audit:rtlpunct -- --since <ref>   # scope against another git ref
 *   npm run audit:rtlpunct -- --lang fa --base http://localhost:4319
 *   npm run audit:rtlpunct -- --headed        # show the browser window
 * It prints one progress line per page as it goes. Do NOT pipe it into `tail`:
 * that buffers the whole run, and a slow run then looks hung.
 *
 * Real Chrome via Playwright (channel 'chrome'), headless by default so no window
 * opens over the user's own browser. Glyph positions are the same headless or not.
 * domcontentloaded plus a settle wait, never networkidle — school pages never go
 * idle. Every <details> in scope is forced open and every admissions band tab
 * clicked, because a collapsed panel renders nothing a scan can see.
 *
 * Exit 0 clean · 1 findings · 2 bad usage or the server is unreachable.
 */
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checklistBands, markRoots, planVisits, printScope, progress, resolveScope, scopeFlags, settle } from './audit_scope.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const val = (f, d) => { const i = args.indexOf(f); return i === -1 ? d : args[i + 1] }
const BASE = val('--base', 'http://localhost:4173').replace(/\/$/, '')

const RTL = ['fa', 'ar']
const LANGS = args.flatMap((a, i) => (a === '--lang' ? [args[i + 1]] : []))
if (!LANGS.length) LANGS.push(...RTL)
const bad = LANGS.filter((l) => !RTL.includes(l))
if (bad.length) {
  console.error(`✗ ${bad.join(', ')} is not a right-to-left locale (${RTL.join(', ')}). keepLatinPunctuation() is a no-op elsewhere.`)
  process.exit(2)
}

const COMPARE_TOPICS = ['financial-aid-tuition', 'admissions', 'after-school', 'summer-programs', 'college-support', 'faith-spiritual-life', 'learning-support']
const scope = await resolveScope({ ...scopeFlags(args), compareTopics: COMPARE_TOPICS })
if (printScope(scope)) process.exit(0)

try {
  const r = await fetch(`${BASE}/`)
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
} catch (e) {
  console.error(`✗ ${BASE} is unreachable (${e.message}). Run \`npm run build && npx vite preview\` first.`)
  process.exit(2)
}

// Read from src/lib/format.ts at startup, never copied, so the audit measures exactly
// the shapes keepLatinPunctuation() fixes. format.ts cannot be imported under Node
// (it pulls in i18n.ts), so each `const NAME =\n  /source/flags` is parsed out of it,
// the way check:bidi's Section 0 does. The abbreviation pattern loses its "not yet
// followed by an LRM" lookahead: here a fixed period is MEASURED, not skipped.
const FORMAT_SRC = readFileSync(join(ROOT, 'src/lib/format.ts'), 'utf8')
const live = (name) => {
  const m = FORMAT_SRC.match(new RegExp(`\\nconst ${name} =\\n\\s*\\/(.*)\\/[a-z]*\\n`))
  if (!m) {
    console.error(`✗ could not read ${name} from src/lib/format.ts`)
    process.exit(2)
  }
  return m[1]
}
const LOOKAHEAD = '(?!' + String.fromCharCode(92) + 'u200E)'
const abbr = live('ABBREVIATION_PERIOD')
if (!abbr.endsWith(LOOKAHEAD)) {
  console.error('✗ ABBREVIATION_PERIOD in src/lib/format.ts no longer ends in its LRM lookahead; update this audit')
  process.exit(2)
}
// GUILLEMET_EDGE is `^«<lead class>|<trail class>»$`; the guillemet check below needs
// its trailing class, the punctuation format.ts isolates a «…» span for.
const guillemetTail = live('GUILLEMET_EDGE').match(/\|(\[[^\]]*\])»\$$/)?.[1]
if (!guillemetTail) {
  console.error('✗ GUILLEMET_EDGE in src/lib/format.ts no longer ends in `[…]»$`; update this audit')
  process.exit(2)
}
// BIDI_MARKS must stay one bracket class: the trailing-whitespace strip in the page
// reuses its body (`[\s<body>]+$`), which an alternation would silently break.
const marks = live('BIDI_MARKS')
if (!/^\[[^\]]*\]$/.test(marks)) {
  console.error('✗ BIDI_MARKS in src/lib/format.ts is no longer a single […] class; update this audit')
  process.exit(2)
}
const PATTERNS = {
  marks,
  guillemet: `«([^»]*[A-Za-z][^»]*?)(${guillemetTail}+)»`,
  arabic: live('ARABIC_SCRIPT'),
  abbr: abbr.slice(0, -LOOKAHEAD.length),
  quote: live('QUOTED_SPAN'),
  address: live('ADDRESS'),
  trailing: live('TRAILING_NEUTRALS'),
  leading: live('LEADING_NEUTRAL'),
  // Shape D, measured rather than skipped: HASHTAG's lookbehind refuses a "#" that
  // already has its LRM, so the census takes the "#" with or without one.
  hashtag: live('HASHTAG').replace(/\(\?<!\[\^(.*?)\]\)/, (_, cls) => `(?<=^|[${cls}\\u200E])`),
  // Shape E, the same way: drop the LRM from the lookbehind so a fixed label is measured.
  digitLabel: live('DIGIT_LABEL').replace('\\u200E', ''),
}

const slugs = JSON.parse(readFileSync(join(ROOT, 'src/data/schools.json'), 'utf8')).schools.map((s) => s.slug)

const browser = await chromium.launch({ channel: 'chrome', headless: !args.includes('--headed') })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
// Never log page-views from an audit.
await page.route(/cloudflareinsights\.com/, (r) => r.abort())

// Every misdrawn mark under `rootSel`, with the classes of its nearest four
// ancestors (how a finding maps to JSX) and the card link it sits in.
const harvest = (rootSel = 'body') => page.evaluate(([P, rootSel]) => {
  const ARABIC = new RegExp(P.arabic)
  const ADDRESS = new RegExp(P.address)
  const LATIN = /[A-Za-z]/
  const MARKS = new RegExp(P.marks, 'g')
  // The same set as a class body, for the trailing-whitespace strip below.
  const TRAILING_WS = new RegExp(`[\\s${P.marks.slice(1, -1)}]+$`)
  const chainOf = (el) => {
    const chain = []
    while (el && chain.length < 4) {
      if (typeof el.className === 'string' && el.className) chain.push(el.className.split(' ')[0])
      el = el.parentElement
    }
    return chain.join(' < ')
  }
  const excluded = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const c = typeof e.className === 'string' ? e.className : ''
      if (c.split(/\s+/).some((k) => k.startsWith('news-'))) return true
    }
    return false
  }
  const linkOf = (el) => {
    const card = el.closest('[id]')
    return card ? `#${card.id}` : ''
  }
  // The x-extent of one character, or null when it is not laid out.
  const box = (node, i) => {
    const r = document.createRange()
    r.setStart(node, i)
    r.setEnd(node, i + 1)
    const b = r.getBoundingClientRect()
    return b.width || b.height ? b : null
  }
  // Two glyphs on one line. A mark is only ever compared with the letter or digit
  // next to it, but a long span can wrap, and a glyph on the line above says
  // nothing about which side the mark drew on.
  const sameLine = (a, b) => Math.abs(a.top - b.top) < Math.min(a.height, b.height) / 2
  const ALNUM = /[A-Za-z0-9]/
  const lastAlnum = (s) => s.length - 1 - [...s].reverse().join('').search(ALNUM)
  const paragraphOf = (el) => {
    for (let e = el; e; e = e.parentElement) {
      if (getComputedStyle(e).display !== 'inline') return e
    }
    return document.body
  }
  const tokenAt = (text, at) => {
    const start = text.slice(0, at).search(/\S*$/)
    const end = at + text.slice(at).search(/\s|$/)
    return text.slice(start, end)
  }
  const out = []
  const push = (list, n, shape, why) => {
    list.push({ shape, why, cls: chainOf(n.parentElement), link: linkOf(n.parentElement), text: n.nodeValue.replace(MARKS, '').trim().slice(0, 90) })
  }
  const seenParas = new Set()
  for (const root of document.querySelectorAll(rootSel)) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    for (let n; (n = w.nextNode());) {
      const v = n.nodeValue
      if (!LATIN.test(v) || excluded(n.parentElement)) continue
      // A: an abbreviation period sits at or right of the letter before it.
      for (const m of v.matchAll(new RegExp(P.abbr, 'g'))) {
        if (ADDRESS.test(tokenAt(v, m.index))) continue
        const end = m.index + m[0].length
        const dot = box(n, end - 1)
        const letter = box(n, end - 2)
        if (dot && letter && dot.left < letter.right - 1) push(out, n, 'A', `period drawn left of "${m[0]}"`)
      }
      // D: a "#" that opens a Latin word draws left of the letter after it.
      for (const m of v.matchAll(new RegExp(P.hashtag, 'g'))) {
        if (ADDRESS.test(tokenAt(v, m.index))) continue
        const hash = box(n, m.index), letter = box(n, m.index + 1)
        if (hash && letter && sameLine(hash, letter) && hash.left > letter.left + 1) push(out, n, 'D', '"#" drawn right of its word')
      }
      // E: the number of a digit-hyphen-letter label draws left of its letter.
      for (const m of v.matchAll(new RegExp(P.digitLabel, 'g'))) {
        if (ADDRESS.test(tokenAt(v, m.index))) continue
        const digit = box(n, m.index), letter = box(n, m.index + m[0].length + 1)
        if (digit && letter && sameLine(digit, letter) && digit.left > letter.left + 1) push(out, n, 'E', `label drawn as letter-number: "${v.slice(m.index, m.index + m[0].length + 2)}"`)
      }
      // C: an English quote's opening mark left of its first letter, closing mark
      // right of its last.
      for (const m of v.matchAll(new RegExp(P.quote, 'g'))) {
        // A guillemet pair mirrors in RTL, so its marks' sides prove nothing; its inner
        // punctuation is checked in the loop below.
        if (m[0][0] === '«' || !LATIN.test(m[0]) || ARABIC.test(m[0]) || ADDRESS.test(m[0])) continue
        const first = m.index + m[0].search(ALNUM)
        const last = m.index + lastAlnum(m[0])
        const open = box(n, m.index), close = box(n, m.index + m[0].length - 1)
        const a = box(n, first), z = box(n, last)
        if (!open || !close || !a || !z) continue
        if (sameLine(open, a) && open.right > a.left + 1) push(out, n, 'C', 'opening quote drawn right of its text')
        else if (sameLine(close, z) && close.left < z.right - 1) push(out, n, 'C', 'closing quote drawn left of its text')
      }
      // C, guillemets: the inner trailing punctuation sits right of the text.
      for (const m of v.matchAll(new RegExp(P.guillemet, 'g'))) {
        if (ARABIC.test(m[1]) || ADDRESS.test(m[1])) continue
        const p = box(n, m.index + 1 + m[1].length)
        const z = box(n, m.index + 1 + lastAlnum(m[1]))
        if (p && z && sameLine(p, z) && p.left < z.right - 1) push(out, n, 'C', 'punctuation inside » drawn left of its text')
      }
      // B: a whole-English paragraph keeps its edge marks with its letters.
      const para = paragraphOf(n.parentElement)
      if (seenParas.has(para)) continue
      seenParas.add(para)
      const text = para.textContent.replace(MARKS, '').trim()
      if (!LATIN.test(text) || ARABIC.test(text)) continue
      const tail = new RegExp(P.trailing).test(text) && !ADDRESS.test(text.slice(text.search(/\S*$/)))
      const head = new RegExp(P.leading).test(text)
      if (!tail && !head) continue
      // The paragraph's own text nodes, in order, skipping those in nested paragraphs.
      const nodes = []
      const pw = document.createTreeWalker(para, NodeFilter.SHOW_TEXT)
      for (let t; (t = pw.nextNode());) if (t.nodeValue.trim() && paragraphOf(t.parentElement) === para) nodes.push(t)
      if (!nodes.length) continue
      if (tail) {
        const t = nodes[nodes.length - 1]
        const s = t.nodeValue.replace(TRAILING_WS, '')
        const lastChar = lastAlnum(s)
        if (lastChar < s.length - 1 && lastChar >= 0) {
          const z = box(t, lastChar), p = box(t, s.length - 1)
          if (z && p && sameLine(z, p) && p.left < z.right - 1) push(out, t, 'B', 'trailing mark drawn left of its text')
        }
      }
      if (head) {
        const t = nodes[0]
        const lead = t.nodeValue.search(/\S/)
        const firstChar = t.nodeValue.search(ALNUM)
        if (lead >= 0 && firstChar > lead) {
          const q = box(t, lead), a = box(t, firstChar)
          if (q && a && sameLine(q, a) && q.right > a.left + 1) push(out, t, 'B', 'leading mark drawn right of its text')
        }
      }
    }
  }
  return out
}, [PATTERNS, rootSel])

const openAll = (rootSel = 'body') => page.evaluate((sel) => document.querySelectorAll(sel).forEach((r) => {
  if (r.tagName === 'DETAILS') r.open = true
  r.querySelectorAll('details').forEach((d) => { d.open = true })
}), rootSel)

async function visit(v, rows) {
  await page.goto(v.url, { waitUntil: 'domcontentloaded' })
  let sel = 'body', bands = '.adm-band'
  if (v.roots) {
    await settle(page)
    for (const note of await page.evaluate(markRoots, v.roots)) console.log(`  note: ${v.label}: ${note}`)
    sel = '[data-audit-root]'
    bands = '#topic-admissions .adm-band'
  } else {
    await page.waitForTimeout(2500)
    for (let y = 0; y < 30; y++) { await page.mouse.wheel(0, 3000); await page.waitForTimeout(60) }
  }
  await openAll(sel)
  await page.waitForTimeout(300)
  const take = async () => {
    for (const r of await harvest(sel)) rows.push({ route: v.route, ...r })
  }
  await take()
  if (!v.admissions) return
  const n = await page.locator(bands).count()
  for (let i = 0; i < n; i++) {
    await page.locator(bands).nth(i).click()
    await page.waitForTimeout(250)
    if (v.roots) await page.evaluate(markRoots, v.roots)
    await openAll(sel)
    await take()
  }
}

const bandsBySchool = await checklistBands(slugs)
const plans = LANGS.map((lang) => [lang, planVisits(scope, { base: BASE, lang, slugs, compareTopics: COMPARE_TOPICS, bands: bandsBySchool })])
const prog = progress(plans.reduce((n, [, p]) => n + p.length, 0))
let total = 0
for (const [lang, visits] of plans) {
  const rows = []
  for (const v of visits) {
    const t0 = Date.now()
    if (v.kind === 'checklist' || v.kind === 'page') {
      await page.goto(v.url, { waitUntil: 'domcontentloaded' })
      await page.waitForTimeout(1200)
      for (const r of await harvest()) rows.push({ route: v.route, ...r })
    } else {
      await visit(v, rows)
    }
    prog.step(`${lang} ${v.label}`, t0)
  }
  // A band visit repeats what an earlier band already showed; count each once.
  const key = (r) => `${r.route.split(' ')[0]}|${r.shape}|${r.cls}|${r.text}|${r.why}`
  const uniq = [...new Map(rows.map((r) => [key(r), r])).values()]
  total += uniq.length
  if (!uniq.length) { console.log(`✓ ${lang}: no English punctuation on the wrong side on any ${scope.full ? '' : 'scoped '}school, Compare or checklist page`); continue }
  const by = {}
  for (const r of uniq) (by[r.cls.split(' < ')[0]] ??= []).push(r)
  console.log(`✗ ${lang}: ${uniq.length} misdrawn mark(s) across ${Object.keys(by).length} render site(s)`)
  for (const [, rs] of Object.entries(by).sort((a, b) => b[1].length - a[1].length)) {
    console.log(`  ${String(rs.length).padStart(4)}  ${rs[0].cls}`)
    for (const r of rs.slice(0, 3)) console.log(`        [${r.shape}] ${r.route} ${r.link}  ${r.why}: ${JSON.stringify(r.text)}`)
  }
}
await browser.close()
console.log(`\n${scope.full ? 'full sweep' : 'scoped run'}: ${prog.elapsed()}`)
if (total) {
  console.log('\nA render site prints data text without isolateFigures(). Route the string through isolateFigures() (or localizeMoneyText() if it can hold money), the way nearby code does. Never add a mark to data or an overlay.')
  process.exit(1)
}
