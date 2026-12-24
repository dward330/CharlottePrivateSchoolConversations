#!/usr/bin/env node
/**
 * Apply one voicepass batch of approved rewrites to the English sources.
 *
 *   node .claude/plans/voicepass-data/apply.mjs --batch 1 [--keep V123,V456a] [--dry-run]
 *
 * Reads rewrites.json (one row per change: id, batch, file, text, old, new).
 * `text` is the whole passage as it stood on 2026-12-24 and is the key: a string
 * literal is edited only when its VALUE equals `text` exactly, so a passage that
 * has changed since is reported, never guessed at. Keyed by text, never by path or
 * line. Every literal with that value is edited, wherever it sits, so a sentence
 * shared by two cards (or a card and a Compare tooltip) cannot diverge.
 *
 * UI chrome (rows whose file is src/locales/en.json) is edited in en.json ONLY. The data
 * files hold the same English as `sources[].label`, and src/lib/labels.ts matches that
 * wording to find the key: rewording the data too would print English in every locale.
 *
 * Exit 1 if any passage could not be placed; the rest are still written. Those are
 * passages built by code (templates, concatenation) or edited since: do them by hand.
 */
import ts from 'typescript'
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '../../..')
const arg = (f) => { const i = process.argv.indexOf(f); return i === -1 ? null : process.argv[i + 1] }
const batch = Number(arg('--batch'))
const dry = process.argv.includes('--dry-run')
const keep = new Set((arg('--keep') ?? '').split(/[,\s]+/).filter(Boolean))
if (!batch) { console.error('usage: apply.mjs --batch <n> [--keep ids] [--dry-run]'); process.exit(2) }

const rows = JSON.parse(readFileSync(join(HERE, 'rewrites.json'), 'utf8'))
const ids = new Set(rows.map((r) => r.id))
for (const k of keep) if (!ids.has(k)) { console.error(`--keep: no such line ${k}`); process.exit(2) }
const mine = rows.filter((r) => r.batch === batch && !keep.has(r.id))
const CHROME = 'src/locales/en.json'
const edits = new Map() // whole passage -> { after, ids, files }
for (const r of mine) {
  const e = edits.get(r.text) ?? { after: r.text, ids: [], files: new Set() }
  if (e.after.split(r.old).length !== 2) { console.error(`${r.id}: old text is not in the passage exactly once`); process.exit(2) }
  e.after = e.after.replace(r.old, () => r.new)
  e.ids.push(r.id)
  e.files.add(r.file)
  edits.set(r.text, e)
}

const placed = new Map()
const note = (text, where) => placed.set(text, [...(placed.get(text) ?? []), where])
const quote = (value, raw) => {
  const q = raw[0]
  const body = value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').split(q).join(`\\${q}`)
  return q + (q === '`' ? body.replace(/\$\{/g, '\\${') : body) + q
}
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (e.name === 'overlays' ? [] : walk(join(d, e.name))) : e.name.endsWith('.ts') ? [join(d, e.name)] : [])

for (const file of walk(join(ROOT, 'src/data'))) {
  const src = readFileSync(file, 'utf8')
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true)
  const cuts = []
  const visit = (n) => {
    if ((ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) && edits.has(n.text) && !edits.get(n.text).files.has(CHROME)) {
      cuts.push([n.getStart(sf), n.getEnd(), quote(edits.get(n.text).after, n.getText(sf))])
      note(n.text, `${file.slice(ROOT.length + 1)}:${sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1}`)
    }
    ts.forEachChild(n, visit)
  }
  visit(sf)
  if (!cuts.length || dry) continue
  let out = src
  for (const [a, b, s] of cuts.sort((x, y) => y[0] - x[0])) out = out.slice(0, a) + s + out.slice(b)
  writeFileSync(file, out)
}

// UI chrome: values of en.json, edited in place so key order and layout survive.
{
  const file = join(ROOT, CHROME)
  let out = readFileSync(file, 'utf8')
  for (const [text, e] of edits) {
    if (!e.files.has(CHROME)) continue
    const a = JSON.stringify(text)
    if (out.includes(`: ${a}`)) { out = out.split(`: ${a}`).join(`: ${JSON.stringify(e.after)}`); note(text, CHROME) }
  }
  if (!dry) writeFileSync(file, out)
}

const missing = [...edits].filter(([t]) => !placed.has(t))
const extra = [...placed].filter(([, w]) => w.length > 1)
console.log(`batch ${batch}: ${mine.length} changes in ${edits.size} passages; ${placed.size} placed${dry ? ' (dry run)' : ''}, ${missing.length} not placed`)
if (extra.length) console.log(`${extra.length} passages occur more than once and were edited everywhere:`)
for (const [t, w] of extra) console.log(`  ${edits.get(t).ids.join(',')}  ${w.join('  ')}`)
for (const [t, e] of missing) console.log(`  NOT PLACED ${e.ids.join(',')} (${[...e.files].join(', ')}): ${t.slice(0, 90).replace(/\n/g, ' ')}`)
process.exit(missing.length ? 1 : 0)
