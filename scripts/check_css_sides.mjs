#!/usr/bin/env node
/**
 * check:sides — nothing in the app's styling names a fixed left or right side,
 * so every layout mirrors on the Farsi and Arabic pages.
 *
 * WHY THIS EXISTS. `margin-left` stays on the left when the page runs right to
 * left. English looks the same either way, so no reader here saw it: on
 * 2026-12-31 about 90 rules drew on the wrong side in fa and ar, and the After
 * School chart put 40 of its 47 bars under the wrong hours.
 *
 * Flags, in src/index.css:
 *   - left / right, margin-, padding- and border- left/right, the four physical
 *     corner radii, and text-align / float / clear with left or right;
 *   - a four-value margin, padding, inset or border-* whose sides differ, and a
 *     border-radius whose left and right corners differ;
 *   - a horizontal gradient (to left, to right, 90deg, 270deg);
 * and, in src/**\/*.tsx, the same properties in an inline style.
 *
 * Passes:
 *   - left and right set to the SAME value in one rule (it is symmetric);
 *   - a rule scoped to a direction ([dir='rtl']), and @keyframes;
 *   - a gradient whose selector also has a :root[dir='rtl'] rule;
 *   - a rule with a `side-ok: <reason>` comment directly above it or inside it,
 *     or an inline style with one on its line or the line above.
 *
 * It reads source only. `npm run audit:rtlpunct` covers where TEXT draws.
 * SIDES_ROOT overrides the repo root, for a negative test.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'

const ROOT = process.env.SIDES_ROOT ?? fileURLToPath(new URL('..', import.meta.url))
const cssPath = join(ROOT, 'src/index.css')
const css = readFileSync(cssPath, 'utf8')
const problems = []

const okAt = (lines, n) => /side-ok:\s*\S/.test(`${lines[n - 2] ?? ''}\n${lines[n - 1]}`)

const ruleOk = (rule) =>
  [rule.prev(), ...rule.nodes].some((n) => n?.type === 'comment' && /^side-ok:\s*\S/.test(n.text))

const LOGICAL = {
  left: 'inset-inline-start',
  right: 'inset-inline-end',
  'text-align': 'start / end',
}
const SIDE = /^(left|right|(margin|padding|border)-(left|right)(-\w+)?|border-(top|bottom)-(left|right)-radius)$/
const swap = (p) => p.replace(/left|right/, (m) => (m === 'left' ? 'right' : 'left'))

const root = postcss.parse(css, { from: cssPath })
const strip = (s) => s.replace(/\s+/g, ' ').replace(/['"]/g, "'").trim()
const mirrored = new Set()
root.walkRules((r) => {
  for (const s of r.selectors) {
    const m = /^:root\[dir='rtl'\] (.+)$/.exec(strip(s))
    if (m) mirrored.add(m[1])
  }
})

let seen = 0
root.walkDecls((d) => {
  const rule = d.parent
  if (rule.type !== 'rule' || rule.parent?.name?.endsWith('keyframes')) return
  if (/\[dir=/.test(rule.selector)) return
  seen++
  const { prop, value } = d
  const parts = postcss.list.space(value)
  let fix = null
  if (SIDE.test(prop)) {
    const twin = rule.nodes.find((n) => n.type === 'decl' && n.prop === swap(prop))
    if (twin?.value !== value) {
      fix = LOGICAL[prop] ?? prop.replace('left', 'inline-start').replace('right', 'inline-end')
      if (prop.endsWith('radius')) fix = 'border-start-start-radius and its siblings'
    }
  } else if (/^(text-align|float|clear)$/.test(prop) && /^(left|right)$/.test(value)) {
    fix = prop === 'text-align' ? `text-align: ${value === 'left' ? 'start' : 'end'}` : `inline-${value === 'left' ? 'start' : 'end'}`
  } else if (/^(margin|padding|inset|border-(width|color|style))$/.test(prop) && parts.length === 4 && parts[1] !== parts[3]) {
    fix = `a three-value ${prop} plus ${prop}-inline-start`
  } else if (prop === 'border-radius' && !value.includes('/')) {
    const [a, b = a, c = a, e = b] = parts
    if (a !== b || c !== e) fix = 'border-start-end-radius and its siblings'
  } else if (/gradient\(/.test(value) && /\bto (left|right)\b|\b(90|270)deg\b/.test(value)) {
    if (!rule.selectors.every((s) => mirrored.has(strip(s)))) fix = "a :root[dir='rtl'] twin of this rule"
  }
  if (!fix || ruleOk(rule)) return
  problems.push(`src/index.css:${d.source.start.line}  ${strip(rule.selector).slice(0, 70)} { ${prop}: ${strip(value).slice(0, 60)} }\n      use ${fix}`)
})

// Inline styles. Comments are skipped; `left:` counts only inside a style object.
const tsx = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? tsx(join(dir, e.name)) : e.name.endsWith('.tsx') ? [join(dir, e.name)] : [])
const INLINE = /\b((?:margin|padding|border)(?:Left|Right)\w*|left|right)\s*:|textAlign:\s*['"](?:left|right)['"]/g
const files = tsx(join(ROOT, 'src'))
let styles = 0
for (const f of files) {
  const src = readFileSync(f, 'utf8')
  const lines = src.split('\n')
  for (const m of src.matchAll(/style=\{\{?/g)) {
    styles++
    let depth = 0
    let end = m.index + 6
    do {
      if (src[end] === '{') depth++
      if (src[end] === '}') depth--
      end++
    } while (depth > 0 && end < src.length)
    const body = src.slice(m.index, end)
    for (const hit of body.matchAll(INLINE)) {
      const line = src.slice(0, m.index + hit.index).split('\n').length
      if (okAt(lines, line)) continue
      problems.push(`${relative(ROOT, f)}:${line}  inline style { ${hit[0]} }\n      use insetInlineStart, marginInlineStart, textAlign 'start' …`)
    }
  }
}

if (seen < 1000 || styles < 10) {
  console.error(`check:sides read only ${seen} declarations and ${styles} inline styles, so it checked nothing. Fix the parser.`)
  process.exit(1)
}
if (problems.length) {
  console.error(`check:sides: ${problems.length} place(s) name a fixed side, so they draw on the wrong side in Farsi and Arabic.\n`)
  for (const p of problems) console.error(`  ${p}`)
  console.error('\nIf a side is right in every language, say why just above the rule: /* side-ok: <reason> */')
  process.exit(1)
}
console.log(`check:sides: ${seen} declarations and ${styles} inline styles, none tied to a fixed side.`)
