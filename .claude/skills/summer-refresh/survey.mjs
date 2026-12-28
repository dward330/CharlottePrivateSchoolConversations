#!/usr/bin/env node
/**
 * survey.mjs — a read-only report on every school's summer surfaces, for
 * /summer-refresh Step 1 and its --all sweep (plan `summerrefresh`, 2026-12-21).
 *
 *   node --experimental-strip-types .claude/skills/summer-refresh/survey.mjs
 *   node --experimental-strip-types .claude/skills/summer-refresh/survey.mjs --school <slug>
 *   node --experimental-strip-types .claude/skills/summer-refresh/survey.mjs --bar
 *
 * A school in the app with no summer cards is reported as BUILD MODE. `--bar` prints the
 * numbers build mode scores against: per school, the camps that count (at least two of
 * grades or ages, price, hours, weeks), then the GO bar and the smallest section shipped.
 *
 * Per school it prints:
 *   - the Camp Catalog: rows, priced rows, rows with `weeks`, distinct names
 *     (after stripping ' · four-day week', the split-row convention R3 reads);
 *   - the years named in the Catalog and Cost Planner headline/subhead;
 *   - whether a Cost Planner and a Schedule Builder exist (with `season.year`);
 *   - its SUMMER_CATALOG_NOTES entry, every SUMMER_OVERRIDES camp missing from
 *     the catalog and every category filter label missing from
 *     SUMMER_CATEGORY_ALIASES (both from buildSummerMatrix(), the same code
 *     check:matrices runs, so the two cannot disagree);
 *   - the four Compare cells (summer-weeks, summer-camps, summer-ages,
 *     summer-care-span);
 *   - the season year in each summer record's H1;
 *   - After School's summer box (`coverage.summer`): the season chip and the
 *     first 100 characters of its text.
 *
 * "Priced" means the price holds a dollar figure, matched by /\$\s?\d/ because
 * Country Day writes '$ 600.00' (a /\$\d/ survey called 70 of its 72 priced rows
 * unpriced on 2026-12-21), or the row is `priceAtVendor`.
 *
 * Every module it imports loads under plain Node: src/data/summer/*.ts and
 * src/lib/summerMatrix.ts import types only, src/data/metricValues.ts loads
 * under Node (CLAUDE.md), and src/data/afterSchoolPrograms/*.ts import types only.
 * It writes nothing and always exits 0: it is a report, never a gate.
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const at = (...p) => join(ROOT, ...p)
const imp = (rel) => import(pathToFileURL(at(rel)).href)

const args = process.argv.slice(2)
const only = args.includes('--school') ? args[args.indexOf('--school') + 1] : null

/** A field the school published: not empty, not a dash, not "not published". */
const HAS = (v) => Boolean(v) && !/^\s*(?:[—–-]|n\/a|not (?:published|listed|stated)\b.*)\s*$/i.test(v)
const SPLIT = ' · four-day week'
const PRICED = /\$\s?\d/
const YEAR = /\b20\d\d\b/g
const COMPARE_KEYS = ['summer-weeks', 'summer-camps', 'summer-ages', 'summer-care-span']

/** The module's first export carrying a catalog or a cost planner (the summer program object). */
const firstSummer = (mod) => Object.values(mod).find((v) => v && typeof v === 'object' && ('catalog' in v || 'costPlanner' in v))
/** The After School module's program object: the first export with a `coverage` timeline (its summer box is `coverage.summer`). */
const firstAfterSchool = (mod) => Object.values(mod).find((v) => v && typeof v === 'object' && 'coverage' in v)
const years = (...texts) => [...new Set(texts.filter(Boolean).join(' ').match(YEAR) ?? [])].sort()

/** The camps that count, per school, and the two numbers build mode scores against. */
function printBar(programs, names, notes) {
  const rows = Object.entries(programs).filter(([, p]) => p?.catalog).map(([slug, p]) => {
    const camps = new Map()
    for (const c of p.catalog.camps) {
      const n = [c.gradeLabel, c.price, c.hours, c.weeks].filter(HAS).length
      const name = c.name.replace(SPLIT, '')
      camps.set(name, Math.max(n, camps.get(name) ?? 0))
    }
    return { slug, named: camps.size, count: [...camps.values()].filter((n) => n >= 2).length, note: notes[slug] }
  }).sort((a, b) => a.count - b.count)
  for (const r of rows) {
    console.log(`${(names[r.slug] ?? r.slug).padEnd(32)}${String(r.count).padStart(4)} camps that count, of ${r.named} named${r.note ? `  (${r.note})` : ''}`)
  }
  // An archive or a sports-only list is a deliberate exception, not a full catalog.
  const full = rows.find((r) => r.note !== 'archive' && r.note !== 'sportsOnly')
  const least = rows[0]
  const bar = (r) => Math.ceil(r.count * 0.6)
  console.log(`\nGO bar: ${bar(full)} camps that count (60% of ${names[full.slug]}'s ${full.count}, rounded up)`)
  console.log(`THIN, the user decides: ${least.count} to ${bar(full) - 1} (the smallest section shipped is ${names[least.slug]}'s ${least.count}). Below ${least.count}: NO-GO`)
}

async function main() {
  const manifest = JSON.parse(readFileSync(at('src/data/schools.json'), 'utf8'))
  const names = Object.fromEntries(manifest.schools.map((s) => [s.slug, s.name]))

  const files = readdirSync(at('src/data/summer')).filter((f) => f.endsWith('.ts')).sort()
  let slugs = files.map((f) => f.replace(/\.ts$/, ''))

  const programs = {}
  for (const s of files.map((f) => f.replace(/\.ts$/, ''))) programs[s] = firstSummer(await imp(`src/data/summer/${s}.ts`))

  const hasCards = (s) => Boolean(programs[s]?.catalog || programs[s]?.costPlanner)
  const noSection = manifest.schools.map((s) => s.slug).filter((s) => !hasCards(s))
  if (only) {
    if (!names[only]) {
      console.log(`"${only}" is not in src/data/schools.json. A new school is /add-school's job. Schools: ${Object.keys(names).join(', ')}`)
      return
    }
    if (!hasCards(only)) {
      console.log(`■ ${names[only]} (${only})\n  BUILD MODE: no Camp Catalog and no Cost Planner. Go to "Build mode" in the skill.`)
      return
    }
    slugs = [only]
  }

  const { buildSummerMatrix, SUMMER_CATALOG_NOTES } = await imp('src/lib/summerMatrix.ts')
  if (args.includes('--bar')) return printBar(programs, names, SUMMER_CATALOG_NOTES)
  const matrix = buildSummerMatrix(programs)
  const { VALUE_METRICS } = await imp('src/data/metricValues.ts')
  const cells = Object.fromEntries(COMPARE_KEYS.map((k) => [k, VALUE_METRICS.find((m) => m.key === k)]))

  console.log(`Summer survey — ${slugs.length} school${slugs.length === 1 ? '' : 's'} (read-only)\n`)
  for (const slug of slugs) {
    const p = programs[slug]
    const cat = p?.catalog
    const cp = p?.costPlanner
    const sb = p?.scheduleBuilder
    console.log(`■ ${names[slug] ?? slug} (${slug})`)

    if (cat) {
      const rows = cat.camps
      const priced = rows.filter((c) => c.priceAtVendor || PRICED.test(c.price ?? '')).length
      const withWeeks = rows.filter((c) => c.weeks).length
      const distinct = new Set(rows.map((c) => c.name.replace(SPLIT, ''))).size
      console.log(`  Catalog       ${rows.length} rows · ${priced} priced · ${withWeeks} with weeks · ${distinct} distinct names` +
        `${cat.agesNotGrades ? ' · ages' : ''}`)
      console.log(`  Catalog years ${years(cat.headline, cat.subhead).join(', ') || '—'}  (headline + subhead)`)
    } else console.log('  Catalog       —')

    console.log(`  Cost Planner  ${cp ? `yes · ${cp.tiers.length} tiers · ${cp.addons.length} add-ons · years ${years(cp.headline, cp.subhead).join(', ') || '—'}` : '—'}`)
    console.log(`  Builder       ${sb ? `yes · season.year ${sb.season?.year ?? '?'} · ${sb.season?.sessions?.length ?? '?'} sessions · basis ${sb.basis ?? 'grade'}` : '—'}`)

    const lacking = [!cat && 'Camp Catalog', !cp && 'Cost Planner', !sb && 'Schedule Builder'].filter(Boolean)
    console.log(`  Missing cards ${lacking.join(', ') || 'none'}`)

    const note = SUMMER_CATALOG_NOTES[slug]
    const missing = matrix.missingOverrides.filter((m) => m.slug === slug)
    const unmapped = matrix.unmapped.filter((u) => u.slug === slug)
    console.log(`  Compare note  ${note ?? '— (default)'}`)
    console.log(`  Overrides     ${missing.length ? `MISSING from catalog: ${missing.map((m) => `${m.key} "${m.name}"`).join('; ')}` : 'all found'}`)
    console.log(`  Aliases       ${unmapped.length ? `NOT ALIASED: ${unmapped.map((u) => `"${u.label}"`).join(', ')}` : cat ? 'every filter label aliased' : '—'}`)

    for (const k of COMPARE_KEYS) {
      const m = cells[k]
      const v = m?.values?.[slug]
      const q = m?.quals?.[slug] ? ` [quals: ${m.quals[slug].kind}]` : ''
      console.log(`  ${k.padEnd(17)}${v === undefined ? '(no cell)' : v === null ? 'N/A' : `'${v}'`}${q}`)
    }

    const recDir = at('source-material/summer-programs', slug)
    if (existsSync(recDir)) {
      for (const f of readdirSync(recDir).filter((f) => f.endsWith('.md')).sort()) {
        const h1 = (readFileSync(join(recDir, f), 'utf8').match(/^# .*$/m) ?? [''])[0]
        console.log(`  Record        ${f} :: H1 years ${years(h1).join(', ') || '—'}`)
      }
    } else console.log('  Record        — (no source-material/summer-programs folder)')

    const asFile = `src/data/afterSchoolPrograms/${slug}.ts`
    if (existsSync(at(asFile))) {
      const as = firstAfterSchool(await imp(asFile))
      const box = as?.coverage?.summer
      console.log(`  After School  ${box ? `summer.season '${box.season ?? ''}' · ${JSON.stringify((box.text ?? '').slice(0, 100))}…` : 'no summer box'}`)
    } else console.log('  After School  — (no afterSchoolPrograms module)')
    console.log('')
  }

  if (!only) {
    console.log(`Both row notes below name the schools on a newer season; a season roll updates them.`)
    console.log(`Note on summer-weeks: ${cells['summer-weeks']?.note ?? '—'}`)
    console.log(`Note on summer-camps: ${cells['summer-camps']?.note ?? '—'}`)
    console.log(`No Summer section (build mode): ${noSection.map((s) => names[s]).join(', ') || 'none'}`)
    if (matrix.unusedAliases.length) console.log(`Aliases no school uses: ${matrix.unusedAliases.map((a) => `"${a}"`).join(', ')}`)
  }
}

main().catch((e) => {
  console.log(`survey failed: ${e?.stack ?? e}`)
}).finally(() => process.exit(0))
