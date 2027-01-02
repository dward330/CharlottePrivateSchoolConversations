#!/usr/bin/env node
/**
 * Generate `.claude/docs/DATA-SCHEMA.md` — the standing catalog of every level and
 * category of school data the app presents.
 *
 * WHY THIS IS GENERATED, NOT WRITTEN
 *
 * A hand-written schema doc is stale the first time someone adds a metric, and
 * nothing tells you it went stale — the doc keeps reading as authoritative while
 * describing an app that no longer exists. So this reads the same modules the app
 * imports at runtime and derives the doc from them. Every number, key, and label
 * below is observed from live code; none is transcribed.
 *
 * The five layers it reads, in the order the doc presents them:
 *
 *   1. Manifest      src/data/schools.json — schools x topics x documents
 *   2. Prose metrics src/lib/metrics.ts    — the subtopic -> card key rules
 *   3. Structured    src/data/<topic>Program.ts — the typed cards per topic
 *   4. Compare       src/data/metricValues.ts   — the quantitative rows
 *   5. Standalone    course offerings, financial-aid reports, catalogs, podcast,
 *                    review links, news boards, college links, NEW flags
 *
 * WHAT IT CANNOT SEE
 *
 * TypeScript field shapes are read as text (a regex over `export type` blocks),
 * not through the compiler. That is deliberate — it keeps this script dependency
 * -free and fast — but it means a type expressed unusually may render oddly. The
 * field lists are documentation, not a validator; `tsc -b` remains the authority
 * on shape.
 *
 * Usage:
 *   node scripts/gen_data_schema.mjs           # write the doc
 *   node scripts/gen_data_schema.mjs --check   # exit 1 if the doc is out of date
 *
 * Exit codes: 0 = written / up to date, 1 = drift (--check only), 2 = setup error.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const CHECK = process.argv.includes('--check')
const url = (p) => new URL(p, import.meta.url)
const path = (p) => fileURLToPath(url(p))
const read = (p) => readFileSync(url(p), 'utf8')

const OUT = '../.claude/docs/DATA-SCHEMA.md'

/* ------------------------------------------------------------------ helpers -- */

/**
 * Pull the field names out of an `export type Name = { … }` block.
 *
 * Brace-counted rather than regex-terminated so nested object literals inside a
 * field (`aside?: { title: string }`) do not end the block early. Only
 * depth-1 fields are collected — those are the ones worth documenting.
 */
function typeFields(src, name) {
  const decl = `export type ${name} =`
  const start = src.indexOf(decl)
  if (start === -1) return null
  const open = src.indexOf('{', start)
  if (open === -1) return null
  // A union or alias (`export type Level = 'V' | 'JV'`) has no object body of its
  // own, so the next `{` belongs to a LATER declaration and would report that
  // type's fields under this name. Anything but whitespace between the `=` and
  // the brace means this is not an object type.
  const between = src.slice(start + decl.length, open)
  if (between.trim() !== '') return null
  let depth = 0
  let end = open
  for (let i = open; i < src.length; i++) {
    if (src[i] === '{') depth++
    else if (src[i] === '}') {
      depth--
      if (depth === 0) {
        end = i
        break
      }
    }
  }
  const body = src.slice(open + 1, end)
  const fields = []
  let d = 0
  for (const raw of body.split('\n')) {
    const line = raw.trim()
    // Track nesting so we only read the top level of the type.
    const before = d
    d += (line.match(/\{/g) ?? []).length - (line.match(/\}/g) ?? []).length
    if (before !== 0) continue
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)(\??):\s*(.+?),?$/)
    if (m) fields.push({ name: m[1], optional: m[2] === '?', type: m[3].replace(/,$/, '') })
  }
  return fields
}

/**
 * Read a string-literal union (`export type CommitLevel = 'P4' | 'D1' | …`).
 *
 * These are schema worth documenting — they are the closed vocabularies (flag
 * kinds, division levels, confidence states) a value is allowed to take.
 * Returns null for anything that is not a pure union of quoted literals.
 */
function unionValues(src, name) {
  const decl = `export type ${name} =`
  const start = src.indexOf(decl)
  if (start === -1) return null
  // Union members may wrap across lines; stop at the first line that starts a
  // new top-level declaration.
  const rest = src.slice(start + decl.length)
  const end = rest.search(/\n(?:export |const |function |\/\*)/)
  const body = (end === -1 ? rest : rest.slice(0, end)).trim()
  if (!body || body.includes('{')) return null
  const parts = body.split('|').map((p) => p.trim()).filter(Boolean)
  if (parts.length < 2) return null
  const vals = []
  for (const p of parts) {
    const m = p.match(/^(['"`])((?:\\.|(?!\1).)*)\1$/)
    if (!m) return null // not a pure literal union
    vals.push(m[2])
  }
  return vals
}

/**
 * Read a union of named types (`export type GlanceCell = GlanceFigureCell |
 * GlanceGapCell`). Neither `unionValues` (quoted literals only) nor `typeFields`
 * (object bodies only) reads one, so without this the type vanished from its
 * area's type list (plan `addschoolglanceccd`). Returns null for anything else.
 */
function unionNames(src, name) {
  const decl = `export type ${name} =`
  const start = src.indexOf(decl)
  if (start === -1) return null
  const rest = src.slice(start + decl.length)
  const end = rest.search(/\n(?:export |const |function |\/\*)/)
  const body = (end === -1 ? rest : rest.slice(0, end)).trim()
  if (!body || body.includes('{')) return null
  const parts = body.split('|').map((p) => p.trim()).filter(Boolean)
  if (parts.length < 2 || !parts.every((p) => /^[A-Z][A-Za-z0-9_]*$/.test(p))) return null
  return parts
}

/** All `export type X =` names declared in a source file, in source order. */
function exportedTypes(src) {
  return [...src.matchAll(/^export type ([A-Za-z0-9_]+)\s*=/gm)].map((m) => m[1])
}

/**
 * Read a `export const NAME = [ … ] as const` card registry out of source text.
 *
 * These modules CANNOT be imported here: each one calls `import.meta.glob` at
 * module scope to load its locale overlays, which is a Vite compile-time
 * transform and throws under plain Node. The modules deliberately do not guard
 * it (a runtime guard survives into the bundle and silently kills every
 * overlay — see the comments in artsProgram.ts), so the guard has to live on
 * this side instead.
 *
 * The registries are flat literals of string fields, so a scoped parse is exact
 * for the shape they actually have. If a registry ever gains a computed value,
 * this returns nothing for it and the doc loses that topic's card table — loud
 * enough to notice, since the section renders empty.
 */
function parseCardRegistry(src, name) {
  const start = src.indexOf(`export const ${name} = [`)
  if (start === -1) return null
  const open = src.indexOf('[', start)
  let depth = 0
  let end = open
  for (let i = open; i < src.length; i++) {
    if (src[i] === '[') depth++
    else if (src[i] === ']') {
      depth--
      if (depth === 0) {
        end = i
        break
      }
    }
  }
  const body = src.slice(open + 1, end)
  const cards = []
  // Each card is a `{ … }` object; fields are `key: 'value'` with quoted strings.
  for (const m of body.matchAll(/\{([^{}]*)\}/g)) {
    const obj = {}
    for (const f of m[1].matchAll(/([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(['"`])((?:\\.|(?!\2).)*)\2/g)) {
      obj[f[1]] = f[3].replace(/\\(['"`])/g, '$1')
    }
    if (obj.key) cards.push(obj)
  }
  return cards.length ? cards : null
}

/** Collapse a type expression to something readable in a table cell. */
function tidyType(t) {
  const s = t.replace(/\s+/g, ' ').trim()
  return s.length > 68 ? s.slice(0, 65) + '…' : s
}

const esc = (s) => String(s).replace(/\|/g, '\\|')

/* --------------------------------------------------------------- 1. manifest -- */

const manifest = JSON.parse(read('../src/data/schools.json'))
const schools = manifest.schools ?? []
const topics = manifest.topics ?? []
const documents = manifest.documents ?? []
if (!schools.length || !topics.length) {
  console.error('error: src/data/schools.json has no schools/topics — run the ingest first.')
  process.exit(2)
}

const docCount = new Map() // "topic|school" -> count
for (const c of manifest.matrix ?? []) docCount.set(`${c.topic_slug}|${c.school_slug}`, c.doc_count)

/* ------------------------------------------------------ 2. prose metric layer -- */

const { normalizeMetric, resolveMetric, orderTopicSlugs, orderMetricKeys } = await import('../src/lib/metrics.ts')

// Resolve every ingested document to its card key, exactly as the app does.
// Hidden subtopics (NotebookLM prompts, "Sources referenced") resolve to null and
// are excluded here for the same reason they are excluded on screen.
const metricsByTopic = new Map() // topic -> Map(key -> {label, schools:Set, subtopics:Set})
for (const d of documents) {
  const m = normalizeMetric(d.topic_slug, d.subtopic)
  if (!m) continue
  if (!metricsByTopic.has(d.topic_slug)) metricsByTopic.set(d.topic_slug, new Map())
  const byKey = metricsByTopic.get(d.topic_slug)
  if (!byKey.has(m.key)) byKey.set(m.key, { label: m.label, schools: new Set(), subtopics: new Set(), fellthrough: false })
  const e = byKey.get(m.key)
  e.schools.add(d.school_slug)
  e.subtopics.add(d.subtopic)
  // A key nothing in RULES matched is a card that appeared by accident — it
  // renders identically to a designed one, so the doc marks it rather than
  // presenting it as intentional. `check:metrics` reports the same thing.
  const r = resolveMetric(d.topic_slug, d.subtopic)
  if (r.status === 'fellthrough' || r.status === 'no-topic-rules') e.fellthrough = true
}

/* ----------------------------------------------- 3. structured card registries -- */

// Each entry: the module that owns a topic's typed cards, and the registry inside it.
// `cards` is read from the live module so a renamed card title updates the doc.
const STRUCTURED = [
  { topic: 'sports', file: 'sportsProgram.ts', reg: 'SPORTS_CARDS', root: 'SportsProgram', dir: 'sportsPrograms' },
  { topic: 'the-arts', file: 'artsProgram.ts', reg: 'ARTS_CARDS', root: 'ArtsProgram', dir: 'artsPrograms' },
  { topic: 'student-clubs', file: 'clubsProgram.ts', reg: 'CLUBS_CARDS', root: 'ClubsProgram', dir: 'clubsPrograms' },
  { topic: 'college-support', file: 'collegeSupport.ts', reg: 'COLLEGE_SUPPORT_CARDS', root: 'CollegeSupportProgram', dir: 'collegeSupportPrograms' },
  { topic: 'after-school', file: 'afterSchool.ts', reg: 'AFTER_SCHOOL_CARDS', root: 'AfterSchoolProgram', dir: 'afterSchoolPrograms' },
  { topic: 'summer-programs', file: 'summerPrograms.ts', reg: 'SUMMER_CARDS', root: 'SummerProgram', dir: 'summer' },
  // On Compare since 2026-12-08 (plan `admissionscompare`) through nineteen
  // compareOnly `adm-*` rows in five groups for all 14 schools, opening on the six
  // default schools like College Support, K-8 schools offered (COMPARE_K8_TOPICS),
  // gated by check:admrows. Rows out of the row floor; the area stays in the area floor.
  { topic: 'admissions', file: 'admissionsPrograms.ts', reg: 'ADMISSIONS_CARDS', root: 'AdmissionsProgram', dir: 'admissionsPrograms' },
  // The K-8 analogue of college-support, and the ONLY area a K-8 school has
  // that a K-12 school does not. Trinity Episcopal is its first occupant; see
  // the K-8 school shape section (§7) for what a K-8 page carries overall.
  { topic: 'high-school-placement', file: 'highSchoolPlacement.ts', reg: 'HIGH_SCHOOL_PLACEMENT_CARDS', root: 'HighSchoolPlacementProgram', dir: 'highSchoolPlacementPrograms' },
  // On Compare since 2026-10-26 through five compareOnly `travel-*` rows; its
  // stat strip is still the topic's own data, never VALUE_METRICS.
  { topic: 'international-travel', file: 'internationalTravel.ts', reg: 'INTERNATIONAL_TRAVEL_CARDS', root: 'InternationalTravelProgram', dir: 'internationalTravel' },
  // On Compare since 2026-12-07 (plan `lscompare`) through sixteen compareOnly
  // `ls-*` rows in five groups, opening on the schools that hold the area
  // (COMPARE_HOLDER_DEFAULT_TOPICS), no fee amounts, gated by check:lsrows. Its
  // rows are out of the /add-school row floor (FLOOR_EXCLUDED_TOPICS); the area
  // stays in the area floor.
  { topic: 'learning-support', file: 'learningSupport.ts', reg: 'LEARNING_SUPPORT_CARDS', root: 'LearningSupportProgram', dir: 'learningSupport' },
  // On Compare since 2026-11-30 (plan `faithcompare`) through eleven
  // compareOnly `faith-*` rows, opening on the schools that hold the area
  // (COMPARE_HOLDER_DEFAULT_TOPICS), K-8 holder included (COMPARE_K8_TOPICS). Out of the
  // /add-school area floor (FLOOR_EXCLUDED_AREAS) and its rows out of the row
  // floor (FLOOR_EXCLUDED_TOPICS): only a faith-based school can hold it.
  { topic: 'faith-spiritual-life', file: 'faithLife.ts', reg: 'FAITH_LIFE_CARDS', root: 'FaithLifeProgram', dir: 'faithLife' },
  // Added 2026-12-14 (plan `addschoolglanceccd`), Charlotte Country Day first.
  // The first research area on the page, above Latest News. Off Compare
  // (COMPARE_DEFERRED_TOPICS) until its rows get their own plan; counted in the
  // /add-school area floor (user, 2026-12-14). Its per-school files import
  // under Node (no glob), so §3 lists every data point each school carries.
  { topic: 'school-at-a-glance', file: 'schoolGlance.ts', reg: 'SCHOOL_GLANCE_CARDS', root: 'SchoolGlanceProgram', dir: 'schoolGlance' },
  // Added 2026-12-23 (plan `transportccd`), Charlotte Country Day first, directly
  // after After School. Off Compare (COMPARE_DEFERRED_TOPICS) until its rows get
  // their own plan, and out of the /add-school area floor (FLOOR_EXCLUDED_AREAS).
  // Its per-school files import under Node, so §3 lists each school's data points.
  { topic: 'transportation', file: 'transportation.ts', reg: 'TRANSPORTATION_CARDS', root: 'TransportationProgram', dir: 'transportation' },
]

for (const s of STRUCTURED) {
  s.src = read(`../src/data/${s.file}`)
  s.cards = parseCardRegistry(s.src, s.reg)
  if (!s.cards) {
    console.error(`error: could not read ${s.reg} from ${s.file} — has the registry shape changed?`)
    process.exit(2)
  }
  s.types = exportedTypes(s.src)
  // Which schools actually have a file in the per-school directory.
  const dirPath = path(`../src/data/${s.dir}`)
  s.schools = existsSync(dirPath)
    ? readdirSync(dirPath).filter((f) => f.endsWith('.ts')).map((f) => f.replace(/\.ts$/, '')).sort()
    : []
}

/* --------------------------------------------------------- 4. Compare metrics -- */

const { VALUE_METRICS } = await import('../src/data/metricValues.ts')

/* ------------------------------------------------------- 5. standalone layers -- */

const STANDALONE = [
  { file: 'courseOfferings.ts', root: 'CourseOfferings', title: 'Course offerings', note: 'Per-division course catalogs, transcribed from each school’s own curriculum guide.' },
  { file: 'financialAidReports.ts', root: 'FinancialAidReport', title: 'Financial-aid deep-dive report', note: 'The structured tuition/aid card. Requires BOTH an `in-depth-report` metric key and a REPORTS entry. A `ScholarshipRung`\'s `share` is the share of TUITION that gift covers, drawn as a bar and printed as a bold percentage. Leave it off when the school publishes no such share, and the rung renders with its label and text only. Never type a placeholder bar width, and never use a different measure such as the share of students aided (Trinity Episcopal and Gaston Day review, 2026-11-14).' },
  { file: 'clubCatalog.ts', root: 'ClubCatalog', title: 'Club catalog', note: 'The full expandable club list behind the Student Clubs cards.' },
  { file: 'clubClusters.ts', root: 'ClubClusters', title: 'Club clusters', note: 'Hand-maintained rows for the Academic & Competitive Clubs card.' },
  { file: 'wellsFargoCup.ts', root: 'CupRecord', title: 'Wells Fargo Cup ledger', note: 'Official association standings shared by every Cup card, because one school’s table needs other schools’ rows. `CUP_DIVISION_LEADERS` holds places 1–2 in every division, on or off the roster.' },
  { file: 'podcastEpisodes.ts', root: 'PodcastEpisode', title: 'Podcast episodes', note: 'One episode per school × topic; the episode table is the single source of truth.' },
  { file: 'brands.ts', root: 'Brand', title: 'School brands', note: 'Per-school colors and marks used by the page chrome.' },
]

for (const s of STANDALONE) {
  s.src = read(`../src/data/${s.file}`)
  s.fields = typeFields(s.src, s.root)
  s.types = exportedTypes(s.src)
}

/* ------------------------------------------------------------------- render -- */

const L = []
const w = (s = '') => L.push(s)

w('<!-- GENERATED FILE — DO NOT EDIT BY HAND.')
w('     Produced by scripts/gen_data_schema.mjs from the live data modules.')
w('     Regenerate: npm run schema        Verify:  npm run check:schema -->')
w()
w('# School data schema')
w()
w('Every level and category of school data this app presents, derived from the code that')
w('defines it. This is the answer to "what do we hold on a school, and where does it live?"')
w()
w(`**${schools.length} schools × ${topics.length} research areas**, ${documents.length} ingested research documents.`)
w()
w('This file is **generated**. Adding a research area, a card, or a Compare row updates it')
w('on the next `npm run schema`; `npm run check:schema` fails the build if it has drifted,')
w('so it cannot silently fall out of date. Edit the data modules, never this file.')
w()

// ---- contents
w('## Contents')
w()
w('| Layer | What it holds | Source of truth |')
w('|---|---|---|')
w('| [1. Schools & research areas](#1-schools--research-areas) | The top-level grid | `src/data/schools.json` (generated by ingest) |')
w('| [2. Research-area sections](#2-research-area-sections-prose-layer) | Prose cards per area | `src/lib/metrics.ts` (hand-maintained rules) |')
w('| [3. Structured cards](#3-structured-cards-typed-layer) | Typed, interactive cards | `src/data/<topic>Program.ts` + per-school files |')
w('| [4. Compare rows](#4-compare-rows-quantitative-layer) | Cross-school numbers | `src/data/metricValues.ts` (hand-maintained) |')
w('| [5. Standalone layers](#5-standalone-layers) | Catalogs & reports | individual `src/data/*.ts` |')
w('| [6. Adding to the schema](#6-adding-to-the-schema) | How each layer grows | — |')
w('| [7. The K-8 school shape](#7-the-k-8-school-shape) | What a school that ends at 8th grade carries | `hasHighSchool` in `src/data/brands.ts` |')
w()

// ---- 1. schools & topics
w('## 1. Schools & research areas')
w()
w('The grid every other layer hangs off. Both lists are generated by the ingest pipeline')
w('from `source-material/<topic>/<school>/`, so a new folder becomes a new row or column')
w('automatically — and automatically gains a pre-rendered SEO page.')
w()
w('### Schools')
w()
w('| Slug | Name |')
w('|---|---|')
for (const s of schools) w(`| \`${s.slug}\` | ${esc(s.name)} |`)
w()
w('### Research areas (topics)')
w()
w('Listed in the order they appear on a school page (`TOPIC_ORDER` in `src/lib/metrics.ts`);')
w('the count is ingested documents for that school × topic. A blank cell means no research')
w('exists yet and **the section does not render at all** for that school.')
w()
const orderedTopics = orderTopicSlugs(topics.map((t) => t.slug))
const topicName = new Map(topics.map((t) => [t.slug, t.name]))
w(`| Research area | Slug | ${schools.map((s) => esc(s.name.replace(/ School$/, ''))).join(' | ')} |`)
w(`|---|---|${schools.map(() => '--:').join('|')}|`)
for (const t of orderedTopics) {
  const cells = schools.map((s) => docCount.get(`${t}|${s.slug}`) ?? '—')
  w(`| ${esc(topicName.get(t) ?? t)} | \`${t}\` | ${cells.join(' | ')} |`)
}
w()

// ---- 2. prose layer
w('## 2. Research-area sections (prose layer)')
w()
w('Within a research area, each ingested document carries a **subtopic** string, which')
w('`normalizeMetric()` canonicalizes to a stable card key. This is what stops "Theater" and')
w('"Theatre" becoming two different cards. A subtopic matching no rule **silently becomes')
w('its own card** — which is a UX change, and needs approval.')
w()
w('Keys below are the ones live documents actually resolve to today, with the schools that')
w('have material for each. `redesign-research` / `in-depth-report` keys are where a whole')
w('research dossier folds in behind a structured card.')
w()
for (const t of orderedTopics) {
  const byKey = metricsByTopic.get(t)
  if (!byKey || byKey.size === 0) continue
  w(`### ${esc(topicName.get(t) ?? t)} \`${t}\``)
  w()
  w('| Card key | Label | Schools | Distinct subtopic phrasings |')
  w('|---|---|--:|--:|')
  for (const key of orderMetricKeys(t, [...byKey.keys()])) {
    const e = byKey.get(key)
    const mark = e.fellthrough ? ' ⚠️' : ''
    w(`| \`${key}\`${mark} | ${esc(e.label)} | ${e.schools.size}/${schools.length} | ${e.subtopics.size} |`)
  }
  w()
}

const fellthroughKeys = []
for (const [t, byKey] of metricsByTopic) {
  for (const [key, e] of byKey) if (e.fellthrough) fellthroughKeys.push({ topic: t, key, e })
}
if (fellthroughKeys.length) {
  w('> ⚠️ **Unmatched subtopics.** These keys were not produced by a `RULES` entry — they')
  w('> were slugified from a raw subtopic that matched no rule, so each is effectively an')
  w('> **unapproved card**. Either fold the phrasing onto an existing key in')
  w('> `src/lib/metrics.ts`, or get the new card approved. `npm run check:metrics` reports')
  w('> the same finding.')
  w('>')
  for (const f of fellthroughKeys) {
    w(`> - \`${f.topic}\` :: \`${f.key}\` — ${[...f.e.subtopics].map((s) => `"${esc(s)}"`).join(', ')}` +
      ` (${f.e.schools.size}/${schools.length} schools)`)
  }
  w()
}

// ---- 3. structured layer
w('## 3. Structured cards (typed layer)')
w()
w(`${STRUCTURED.length} research areas render as **typed, interactive cards** rather than ingested prose.`)
w('For these, the prose above folds onto one dossier key and the card registry below is what')
w('a parent actually sees. Each card is one optional field on the topic\'s root type: a school')
w('missing that field simply does not render the card.')
w()
w('Per-school data lives one file per school so each school\'s research stays reviewable on')
w('its own, and is merged with locale overlays at render time.')
w()
// Standing rule added 2026-11-13 with card deep links (plan cardlink).
w('**Every card has a shareable link, `#<area name>/<card name>`**, built from the English names')
w('the page shows by `linkName()` in `src/lib/cardLink.ts` (`#sports/the-college-pipeline`). A')
w('renamed card or area keeps its old link through `src/lib/cardLinkAliases.ts`; `check:cardlink`')
w('fails the build until it does.')
w()
// Standing rule added 2026-10-09 with the photo viewer (plan photolightbox).
w('**Every research photo opens in the shared click-to-enlarge viewer.** The three photo')
w('fields — Sports `facilities.photos`, The Arts card `photo`, Summer Programs `photos` — are')
w('wired to it inside their components, so adding photo DATA to them needs no extra work. A')
w('NEW card or surface that renders photos must wrap each `<img>` in `PhotoZoomButton` and')
w('render a `PhotoViewer` (`src/components/PhotoViewer.tsx`; `FacilitiesBody` is the worked')
w('example). `npm run check:photos`, chained into the build, fails on any `<img>` that does')
w('neither and is not on its short, reasoned exemption list (the site logo, off-site news')
w('thumbnails). The viewer adds no prose: it reuses the photo\'s own caption, credit and alt.')
w()
// Standing note added 2026-08-19: content-hash sharing has now caused confusion
// twice (the PR #150 triage, and a follow-up that mis-described convention keeps
// as leaks). See .claude/plans/shared-role-labels.md.
w('**Locale overlay entries are keyed by CONTENT HASH, not by school — one entry may serve')
w('several schools.** Any two schools whose English text is identical at a translated field')
w('share a single overlay entry listing every path it covers, so editing that entry changes')
w('every school on the list at once. `Athletic Director` is one entry spanning four paths')
w('across three schools. Two consequences: a single-school translation brief cannot safely')
w('fix a shared string (the fix is cross-school by construction, and needs a decision at')
w('that scope), and a translation judged against one school\'s conventions is applied to all')
w('of them. Splitting a hash by editing one school\'s English to make it differ corrupts')
w('data to work around a storage detail — decide the wording once, for every school sharing')
w('it.')
w()
for (const s of STRUCTURED) {
  w(`### ${esc(topicName.get(s.topic) ?? s.topic)} \`${s.topic}\``)
  w()
  w(`Root type \`${s.root}\` · registry \`${s.reg}\` · \`src/data/${s.file}\` · per-school \`src/data/${s.dir}/<slug>.ts\``)
  w()
  w('| Card key | Title | Parent question / kicker |')
  w('|---|---|---|')
  for (const c of s.cards) w(`| \`${c.key}\` | ${esc(c.title)} | ${esc(c.kicker ?? '—')} |`)
  w()
  if (s.topic === 'sports') {
    // Standing rules set 2026-10-31 with the Cup card (plan wellsfargocup). The
    // design's figures came from an AI report that matched 10 of 60 official
    // cells, so a new school's /wells-fargo-cup pass needs these up front.
    w('**`cup` is a data-driven card: the ledger is shared, and `cup` only switches it on.**')
    w('Results live in `src/data/wellsFargoCup.ts`, because one school\'s table needs other')
    w('schools\' rows. The `cup` key in a school\'s module holds its point sources and citations,')
    w('and its presence is what renders the card, always second, after `offered`. Add a school')
    w('with `/wells-fargo-cup`, which also refreshes the ledger and the links against the')
    w('associations\' live tables. These rules travel with it:')
    w()
    w('- **Official association tables only.** An AI report is a lead to check, never a source.')
    w('- **Computed headline numbers are never hard-coded.** Headlines, tiles and rows all come')
    w('  from `src/lib/wellsFargoCup.ts`.')
    w('- **Same-division rows only.** A school sharing the association and class in at least')
    w('  one season gets a row; a year in another class reads "In 3A".')
    w('- **A card\'s table holds its whole division,** on or off the roster, because its heading')
    w('  says "every". `check:cup` fails on a gap, so a school in a new division brings that')
    w('  division\'s field into `CUP_RECORDS`.')
    w('- **An NCHSAA table holds the published top, not a whole division,** because the association')
    w('  prints only the top 10 per class, or top 5. Its heading says so and a dash means not listed.')
    w('- **The NCHSAA adds five participation points per playoff sport,** so the card\'s scoring')
    w('  sentences differ by association.')
    w('- **NCHSAA schools never appear in an NCISAA table.** Their scores are not comparable.')
    w('- **A non-roster rival goes in `CUP_DIVISION_LEADERS`,** which holds places 1–2 in each')
    w('  division a card shows.')
    w('- **A missing year is an em dash,** never an estimate of what the school scored.')
    w('- **Every `~` wears TO VERIFY.** `isEstimate` prints the `~`, and the tag follows it.')
    w('- **Places are copied as published,** including out-of-order rows; `tied: true` prints')
    w('  `T14th`. A row published with no place stays out of the ledger and shows an em dash, and a')
    w('  row that does not sum keeps its total and drops its splits.')
    w('- **A title count must fit the published term totals.** A school\'s list can over-claim and an')
    w('  earlier research pass can undercount, so a count stands only once the fall, winter and')
    w('  spring totals are accounted for, and a press-only result must fit its total exactly.')
    w('- **A bracket loser earns the average of the places its round shares,** so a quarterfinal')
    w('  loser is 22.5 in an eight-team bracket, 25 in seven and 27.5 in six.')
    w('- **Every `pointSources` year has a citable page.** Anything unconfirmed is dropped, and a')
    w('  list of zero omits that panel. `npm run check:cup` guards the ledger and the logic.')
    w('- **The table\'s last row is the school\'s lead over the next-placed school, every season.**')
    w('  `leadOverNext` subtracts the place directly below the school, whatever place it finished,')
    w('  so the row holds for winners and never-won schools alike. It passes over a school marked')
    w('  tied, not one the table merely prints on the same place,')
    w('  and shows an em dash in last place or a season with no record.')
    w('- **Every school name on the table links, except the selected school\'s.** A roster school')
    w('  links to its page and carries the brand edge explained by the legend above the table.')
    w('  Any other school links to its homepage with the arrow alone. The URL lives only in the')
    w('  `HIGH_SCHOOLS` master (`src/data/highSchools.ts`), and `CUP_HIGH_SCHOOLS` maps a Cup slug to')
    w('  that record. `check:cup` fails on an off-roster name with no homepage, so a school in a new')
    w('  division adds its record to the master and to `High School Destinations.md`. A closed school')
    w('  in the master passes with no link.')
    w('- **The race bars compare a school with the place right above it, or 2nd if it won.**')
    w('  `nearestRival` passes over a tied school and a skipped place. The gap tile is separate:')
    w('  it always reads the winner, through `seasonRival`.')
    w('- **Three Compare rows read the ledger.** `cup-finish`, `cup-titles` and `cup-best` are typed in')
    w('  `metricValues.ts` for every high school, card or not, and `check:cup` fails until they')
    w('  match. A new season or a ledger correction moves them.')
    w('- **Finished seasons only, six at a time.** A new season goes in only when both associations')
    w('  have posted their final tables, and the oldest one then drops. An unfinished season never')
    w('  enters the ledger. A season\'s source link is its own page, or `current-champions/` only')
    w('  while it has none.')
    w()
    // Standing rule set 2026-10-26 with the 247 rank columns (plan recruitranks).
    // Lives here so a new school's /add-school pass knows the field exists and
    // how it is matched — a name + class match alone attached a rank to the
    // wrong school once (Carmel Christian's Bryce Slay).
    w('**`pipeline.roster[].rank247` holds the 247Sports Composite rank, and nothing else.**')
    w('It renders as the 247 Nat\'l / 247 State columns of the commitment roster; the columns')
    w('appear only when at least one roster row carries a rank. Five rules travel with it:')
    w()
    w('- **Composite only** — never the 247 in-house rating, which the source file records for')
    w('  audit and the app never renders.')
    w('- **A rank is set only when name + class + 247\'s listed high school all match.** A')
    w('  name + class match at another school is held back and recorded in the source file,')
    w('  not shipped.')
    w('- **Football and basketball only** — 247 ranks no other sport.')
    w('- **No rank means the field is omitted**, never a placeholder; `national` alone is')
    w('  omitted when 247 shows "NA".')
    w('- **Fetch it with `npm run fetch:247 -- --slug <slug>`** and persist the result to')
    w('  `source-material/sports/<slug>/<School> - Sports - 247Sports Recruiting Rankings.md`,')
    w('  with every `##` heading containing "Recruiting" so it folds onto `sports :: recruiting`')
    w('  rather than slugifying into a new card.')
    w()
    // Standing rule set 2026-11-22 with the all-levels Compare row (plan allcommits).
    w('**Counted means listed: every commitment in the College Pipeline funnel is a roster row.**')
    w('There is no off-roster count, so a parent can count the names behind every total. Level')
    w('`JUCO` = a junior college (NJCAA); `Other` = a college team outside any association')
    w('(dance, cheer). Both count in the funnel\'s all stage and the `all-commits-2426` Compare row')
    w('only, never D1/P4 or the sport bars; neither is ever filed as D3. `Other` renders through')
    w('the chrome key `cardLabels.levelOther`, because `level` is never extracted for translation.')
    w('An `Other` row needs the school to field that sport at varsity, so the signee is an athlete')
    w('who may be named. A signee in a sport the school does not field is recorded in the source')
    w('file with the name withheld, and is neither listed nor counted (Carmel Christian\'s dance signee).')
    w()
  }
  if (s.topic === 'college-support') {
    // Standing rule set 2026-08-19 with the ncAdmissions card. Lives here
    // because this doc is what /add-school reads first: a new school needs to
    // know this card exists, that it has a skill that populates it, and that
    // the dashboard is worth checking BEFORE writing off college outcomes as
    // unpublished.
    w('**`ncAdmissions` is the area\'s SECOND card, after `outcomes`, and its figures are')
    w('government-published rather than school-published.** It is')
    w('populated by the [`nc-admissions-data`](../skills/nc-admissions-data/SKILL.md) skill')
    w('from the UNC system\'s Insight Tableau dashboard, which carries Applied / Admitted /')
    w('Enrolled per NC high school × per UNC campus. **Check it before concluding a school\'s')
    w('college outcomes are "not published"** — it covers every NC high school, private ones')
    w('included. Do not improvise the scrape: the dashboard is canvas-rendered and every')
    w('cheap export path is blocked server-side while still returning HTTP 200, so an')
    w('improvised attempt yields a plausible-but-wrong table.')
    w()
    w('Six rules travel with that data, and all six are load-bearing:')
    w()
    w('- **The target set is the standing Top 6 NC publics, as EXACT dashboard strings** —')
    w('  `UNC-Chapel Hill`, `NC State University`, `UNC Charlotte`, `East Carolina')
    w('  University`, `UNC Wilmington`, `UNC Greensboro`. Hyphenation is inconsistent in the')
    w('  dashboard\'s own house style and it is **East**, not "Eastern"; an exact-match filter')
    w('  fails **silently** on either slip. Settled 2026-08-19 — do not re-derive it.')
    w('- **Every rate carries its denominator.** These are small cells (one school had 11')
    w('  applicants at a campus in a year), so a bare percentage off a single-digit base is')
    w('  not publishable. Same discipline as `/add-school`\'s rule about printing counts')
    w('  beside an area percentage.')
    w('- **The figure is a joint property of school × university** — the rate at which that')
    w('  university admitted that high school\'s applicants — not either institution\'s own')
    w('  admit rate. Label it that way; the card\'s `methodNote` says so on every school.')
    w('- **The rendered term is the dashboard\'s latest, never a fixed year, and every')
    w('  school shares it.** `latestTerm` is derived from the records (the newest term column')
    w('  holding any Applied value), and `check:ncrows` / `check:ncsource` fail unless all')
    w('  cards agree, because Compare states one term per row. A campus with no column in the')
    w('  latest term is a publication-gap row (`—` counts, no `rate`, a null Compare cell),')
    w('  never a school on an older term.')
    w('- **The five-year figure is POOLED over five CALENDAR terms, Fall T−4 … Fall T** —')
    w('  `sum(admitted) / sum(applied)`, never the mean of five annual rates, which would')
    w('  weight a 6-applicant year equally with a 60-applicant one. Where the dashboard skips')
    w('  a term column for a pair, the pool simply holds fewer terms: it never reaches back')
    w('  past T−4 to make up five. (Two pairs did, Davidson Day and Covenant Day × UNC')
    w('  Greensboro, until `check:ncsource` caught it on 2026-12-01.)')
    w('- **Enrolled is a count only, never a percent** (plan `ncenrolled`, 2026-12-03). Each')
    w('  university shows the latest term\'s Enrolled count in its own column and the')
    w('  five-year pooled Enrolled in the 5-yr line (`enrolled`, `fiveYearEnrolled`, derived')
    w('  by `nc:write` and held by `check:ncsource`). No yield percent is shown: the cells are')
    w('  too small. A blank dashboard cell prints `—`, **never `0`**, and a note under the table')
    w('  says what the dash means. (On the dashboard a blank Enrolled cell is no enrolled')
    w('  students: its own yield row reads 0.0% there.) A `—` adds nothing to the pool.')
    w()
    w('This card is **not a matriculation list** and must never be described as one: the')
    w('dashboard covers the 16 public UNC campuses and nothing else, so it says nothing')
    w('about private or out-of-state outcomes. A school with no dashboard data omits the')
    w('card entirely rather than shipping an empty shell.')
    w()
    w('**That scope limit is an EDITORIAL rule, not an on-card caveat.** The card shipped')
    w('with a `gap` flag spelling it out beneath the ledger; it was removed 2026-08-19 at')
    w('the user\'s request as footer clutter. So the rule binds how the card is described')
    w('in prose, headings and any future summary — it no longer describes what the card')
    w('renders. `methodNote` still carries the joint-figure caveat, which is a different')
    w('point. Do not re-add the flag on the assumption the doc requires it.')
    w()
    // Standing rule added 2026-08-20, after a user review of Providence Day
    // found the card calling UNC-Chapel Hill "the most selective of the six"
    // while NC State had the lower rate for that school.
    w('**A RANKING label on this card must sit on the university that earns it FOR THAT')
    w('SCHOOL.** A rate here is a joint property of school \u00d7 university, so the campus that')
    w('is "the most selective of the six" differs per school and is not a fixed descriptor')
    w('of any campus. The card originally pinned both ranking labels into the shared')
    w('per-row `note` field -- `the most selective of the six` on UNC-Chapel Hill and')
    w('`largest admit rates of the six` on East Carolina. Across the 11 schools then')
    w('shipped, the first was false on 5 and the second on 6; only 2 were right on both.')
    w()
    w('The labels are worth keeping -- they tell a parent which campus is the hard one --')
    w('so they MOVE rather than being deleted. How the field is built:')
    w()
    w('- **Each `universities[].note` opens with an institutional half** (geography or')
    w('  role: `Flagship \u00b7 Chapel Hill`, `Hometown campus`, `Piedmont Triad`), and the')
    w('  earning campus gets the ranking half appended after a ` \u00b7 `.')
    w('- **Anchor both labels on the LATEST-TERM rate** -- the `Admit rate from this')
    w('  school` column a reader actually scans -- and quote the same term in the subhead')
    w('  and third stat tile, so the whole card speaks in one column. Ties break on the')
    w('  larger denominator: 25 of 25 outranks 8 of 8.')
    w('- **This anchor is a deliberate trade, settled 2026-08-20 on a review of Cannon.**')
    w('  The two columns can disagree: UNC Greensboro led Cannon\'s pooled five-year rate')
    w('  at 100% off 24 applicants, while UNC Charlotte showed 100% off 25 in Fall 2025,')
    w('  and the label on the thinner row read as simply wrong beside a column showing')
    w('  three campuses at 100.0%. The cost is that a label can now rest on very few')
    w('  applicants -- Charlotte Christian\'s was 3 of 3 in Fall 2025 -- which the')
    w('  denominator tiebreak limits but does not remove. Legibility beside the quoted')
    w('  column won.')
    w('- **`subhead` and the third stat tile name the same hard campus**, on the same')
    w('  anchor.')
    // Dated forms required since 2026-11-23 (plan consistency6, X1): undated labels read
    // as facts about the university, and the five-year column can disagree with them.
    w('- **Both labels name their term, and a tie is named.** The exact forms are')
    w('  `the lowest of the six in Fall <latest term>` and `the highest of the six in')
    w('  Fall <latest term>` (e.g. `Fall 2025`), the term being the cards\' shared')
    w('  `latestTerm`. When another campus has the same latest-term rate, the label adds')
    w('  `, tied with <campus>` (`… and <campus>` for two), using the row names as shown.')
    w('  The undated `the most selective of the six` and `largest admit rates of the six`')
    w('  are retired (2026-11-23). When the dashboard adds a term, every label moves to it.')
    w('- **`npm run check:ncsuper` enforces all of it** and is chained into')
    w('  `npm run build`: each label must appear exactly once, on the campus holding the')
    w('  lowest (resp. highest) latest-term rate, in its dated form, naming exactly the')
    w('  campuses tied with it. It reads the term from `latestTerm`, so a refresh needs')
    w('  no edit to the check.')
    w('- **Every figure and templated sentence on the card is derived, never typed.**')
    w('  `scripts/nc_admissions.mjs` computes them from the `source-material` records;')
    w('  `npm run check:ncsource` (in the build) holds the card, the six Compare rows and')
    w('  each record\'s Derived figures to those records byte for byte, and')
    w('  `npm run nc:write` rewrites them. A yearly refresh is `/nc-admissions-refresh`.')
    w()
    w('Note this makes `note` a PER-SCHOOL string. Identical English still collapses to')
    w('one overlay entry by content hash, so the four purely institutional notes remain')
    w('shared while the two carrying a ranking half now differ per school -- which is')
    w('correct, and is what the translation layer must carry.')
    w()
    // Standing rule set 2026-08-16, after Covenant Day first shipped its
    // acceptance list without rank labels: the rule lives here because this
    // doc is what /add-school and a new-school build read first.
    w('**The `outcomes.colleges` list is the school\'s FULL published acceptance list.** Each')
    w('entry carries only `{ name, cats }` (plus `enrolling: true` for bold/matriculated')
    w('names) — it does NOT store a rank label. The US News rank shown on the card resolves')
    w('at render time from the single-source master `COLLEGE_RANKINGS` table')
    w('(`src/data/collegeRankings.ts`) via `rankLabelFor(name)`, so a rank lives in exactly')
    w('one place and every school reflects a change at once. **Any** college holding a US News')
    w('National or National-Liberal-Arts rank shows its label, at any rank or band, not just')
    w('the top-75 buckets. A newly-fetched college is added as ONE row to the master (and its')
    w('source to the human-readable companion')
    w('`source-material/college-support/_shared/US News 2027 - Rank Labels.md`), then reused everywhere. The list\'s bucket tallies must equal the')
    w('school\'s six Compare bucket cells. `npm run check:ranks`')
    w('(`scripts/check_rank_labels.mjs`, chained into `npm run build`) verifies every')
    w('ranked-bucket college resolves in the master and that the master agrees with the doc.')
    w()
    // Plan pdrevamp (2026-12-03): the first school-published matriculation list.
    w('**An optional `outcomes.enrolled` block holds the school\'s own matriculation list** —')
    w('where one named class enrolled, college by college, with counts, grouped by region in')
    w('the school\'s own order (`{ classLabel, headline, groups: [{ region, items: [{ name,')
    w('count }] }], note }`). It renders between the acceptance list and the scholarship band,')
    w('under the chrome heading `sections.whereClassEnrolled` ("Where the {{classLabel}}')
    w('enrolled"). It is **never described as the acceptance list**: the heading says')
    w('"enrolled" and `note` states the basis. Counts are copied as the school prints them and')
    w('must sum to the class size the headline states. A school without such a published list')
    w('omits the field. Providence Day (Class of 2026, from its College Decisions infographic)')
    w('is the first.')
    w()
    w('**Every `cats` bucket is derived from a master, never hand-judged — and two build')
    w('gates enforce it.** `cats` is hand-typed per college per school, and hand-typing')
    w('drifts: a college tagged `nu75` while the rank printed beside it read `#127` shipped')
    w('past a green build, and 10 colleges carried `p4` in some schools but not others.')
    w('When adding a school, tag from the masters rather than judging membership by eye —')
    w('the checkers will tell you either way, but the reasoning belongs in the master.')
    w()
    w('- `nu75` / `lac75` — National / Liberal rank **≤75**, inclusive, from the rank label')
    w('  the master resolves. A band (`National Rank #382-422`) never qualifies.')
    w('  `npm run check:buckets` (`scripts/check_selectivity_buckets.mjs`) gates both the')
    w('  tags AND the printed counts.')
    w('- `p4` / `hbcu` — membership in `src/data/collegeMemberships.ts` (`POWER_FOUR`, 68')
    w('  institutions incl. Notre Dame; `HBCUS`). Sourced in')
    w('  `source-material/college-support/_shared/`. `npm run check:memberships`')
    w('  (`scripts/check_memberships.mjs`).')
    w('- `ivy` / `ivyplus` — deliberately UNCHECKED. `ivy` is self-evident (the 8), and')
    w('  `ivyplus` is an editorial grouping with no settled definition to check against.')
    w()
    w('**A membership violation is a question, not a verdict.** The first run of')
    w('`check:memberships` reported 12 `hbcu` over-inclusions and all twelve were genuine')
    w('HBCUs missing from the roster — the tags were right and the table was wrong. Confirm')
    w('which side is actually wrong before editing either; "fixing" the data would have')
    w('deleted 12 correct tags and every check would then have reported clean.')
    w()
    w('**The bucket counts are INSTITUTIONS, not tagged rows, and they live on four')
    w('surfaces.** A school listing both Arizona State campuses has two rows and one')
    w('institution, so counts derive through `canonicalMember()` (`p4`/`hbcu`) or')
    w('`canonicalRanked()` (`nu75`/`lac75`). The same figure appears in')
    w('the `buckets` row, sometimes a stat tile, `src/data/metricValues.ts` for the')
    w('Compare table, and the qual sentence that spells it out (`"61 of the 68 …"`); all')
    w('four must move together. `check:memberships` gates all four — the Compare copy was')
    w('found only by opening the page, which rendered `65 / 68` and `57 / 68` at once while')
    w('every automated check passed, and the qual sentence was gated only on 2026-10-25,')
    w('after six schools were found printing a stale `n of the 68` / `n of the 107`.')
    w()
    w('**`CAMPUS_TAGS` are matched AFTER `normName()`**, so a tag must be written in')
    w('normalized form: `normName` turns "College" into "coll", and a `\'college park\'`')
    w('tag never matched — "University of Maryland-College Park" went uncounted as Power')
    w('Four until it was rewritten `\'coll park\'` (2026-10-25).')
    w()
    w('`canonicalRanked()` must resolve every spelling `rankLabelFor()` does, including the')
    w('rank master’s `RANK_ALIAS` variants. Until 2026-10-25 it did not, so')
    w('`Rensselaer Polytechnic Institute`, `University of the South` and `Washington & Lee`')
    w('rendered a top-75 label and carried the tag while being left out of the printed')
    w('count, which understated seven schools by one in a bucket.')
    w()
    w('**Every bucket cell on Compare shows its acceptance window as a second line**')
    w('(`ACCEPTANCE_WINDOWS` in `metricValues.ts`, e.g. `(2022–2026)`), because the')
    w('schools’ windows differ. It mirrors the years in each school’s `collegesTitle`;')
    w('`check:buckets` fails when they disagree, so changing a list’s window means')
    w('changing both. A title with no years renders `(years not published)`. The same')
    w('`subs` line renders under the **College Support stat tiles on each school page**')
    w('(`SchoolDetail.tsx`, scoped to `college-support` so other areas\' `subs` stay')
    w('Compare-only). The **AP scoring 3+** row uses it for the exam session each figure')
    w('covers (`(2026)`, `(2024–25)`) — exam years, not graduating classes, because that is')
    w('how every school reports AP results.')
    w()
    w('**The acceptance window is the widest the school\'s own lists genuinely support.**')
    w('2023–2026 is the target, not a requirement: a pre-2023 block that cannot be split by')
    w('class may be kept (Davidson Day 2021–2026, Gaston Day 2019–2025, Cannon 2022–2026).')
    w('When a window combines two published lists, each institution appears ONCE, and where')
    w('the lists spell one institution differently the row carries the institution\'s')
    w('**official name** (Cannon: "University of North Carolina at Charlotte", "Penn State')
    w('University Park"), with any `enrolling` marker carried onto it. A name with no')
    w('counterpart on the other list keeps its printed spelling. Two distinct institutions')
    w('that merely look alike stay separate (College of Charleston / University of')
    w('Charleston; Columbia University / Columbia College).')
    w()
    w('**A later edition\'s acceptance list is MERGED into the one already shipped, never')
    w('swapped for it** (user rule, 2026-11-04, for every school). The window widens to')
    w('span both lists, each institution appears once under the rule above, and a college')
    w('the newer list does not reprint stays on the page: it is still a published')
    w('acceptance. Replacing a list needs the user\'s explicit say-so for that school. The')
    w('merge can only add institutions, so no bucket count can fall; a count that drops is')
    w('a name-resolution bug (a renamed row lost its master match). The older list needs its')
    w('own citation, because profiles are often overwritten at the same URL: cite an')
    w('archived copy (Davidson Day\'s 2025–26 profile survives as a Wayback capture),')
    w('never the live URL that now serves the newer edition.')
    w()
    w('**A class year with no published list stays visible as a gap in the window.**')
    w('Hickory Grove has lists for 2023, 2025 and 2026 but none for 2024, so its window is')
    w('`2023 + 2025–2026`, never `2023–2026`. `collegesTitle` and `ACCEPTANCE_WINDOWS` carry')
    w('the same multi-part form, and `check:buckets` reads every part of it (its year regex')
    w('took only one separator until 2026-11-04, and read that window as `2023 + 2025`).')
    w()
    w('**Bold in a merged window may come from the newer list only, and `collegesTotal`')
    w('says which years it covers.** The window and the bold need not span the same years:')
    w('Charlotte Latin\'s rows cover 2023–2026, but bold is the 2024–26 asterisk alone, so it')
    w('shows the latest class data the school publishes (user decision, 2026-11-03), and')
    w('reads "bold = at least one student enrolled, 2024–26". An older list\'s marker is then')
    w('dropped deliberately, and a comment above `colleges` says so. Whichever lists the bold')
    w('is drawn from, `collegesTotal` names their years, so a reader never takes it for the')
    w('whole window.')
    w()
    w('**Read bold markers from the source\'s formatting — `<strong>`/`<b>` in HTML, the bold')
    w('font face in a PDF (`pdftohtml -xml`) — never from a text-layer or markdown')
    w('transcription, and record the bold count in the source file.** A transcription loses')
    w('or invents bold silently: Country Day\'s list carried a Yale marker the PDF\'s font runs')
    w('never supported, and its planning table dropped Northeastern\'s bold that the final')
    w('edition\'s font run keeps (fixed in `ccdprofile`, 2026-11-07); Providence Day\'s list')
    w('marked 107 rows, every "University of …" row among them, where the profile\'s bold face')
    w('marks 182 (fixed in `pdprofile`). Assert the count of `enrolling: true` against the')
    w('recorded bold count after every edit.')
    w()
    w('**`counseling.roster[].email` is the school\'s own published address, never a')
    w('guess.** It comes from the counseling page, a staff pop-up or the school directory')
    w('(Finalsite renders it through `FS.util.insertEmail(el, "<domain reversed>",')
    w('"<local reversed>")`) and is checked to sit beside the named person; a profile that')
    w('publishes none gets none. It renders as a `mailto:` link with the "<School> Inquiry"')
    w('subject, is never translated, and its provenance goes in a section appended to an')
    w('existing research file — a new file would ingest as a new research section.')
    w()
    w('**⚠️ UPDATING THE US NEWS EDITION MOVES THE TOP-75 COUNTS — they are derived, and')
    w('they are easy to forget.** A new edition rewrites `collegeRankings.ts`, which')
    w('silently changes how many institutions fall inside `nu75`/`lac75` for every school.')
    w('`check:buckets` only verified the *tags* until 2026-09-22, so the 2027 refresh')
    w('landed with all 11 schools still printing their 2026 counts (Cannon `46 / 75` when')
    w('66 qualified). It now also gates **four** printed surfaces — the `buckets` row, a')
    w('stat tile, the `metricValues.ts` Compare cell, and the qual sentence that spells')
    w('the number out in prose (`"58 of the top 75 …"`), a number that drifts exactly as')
    w('easily as one in a cell.')
    w()
    w('**A school profile can overwrite its predecessor at the SAME URL — re-check every')
    w('citation to it when a new edition lands.** Cannon’s 2026–27 profile was published')
    w('at the same Finalsite asset id and filename as the 2025–26 edition (only the')
    w('version segment changed), and both version URLs then served the new file. Every')
    w('claim cited to "2025–26 School Profile" silently opened a document contradicting it')
    w('(plan `cannonprofile`, 2026-10-25). When a new edition appears, a claim the new')
    w('edition dropped is re-sourced to a live page or removed — never left citing a link')
    w('that no longer supports it.')
    w()
    w('Two rules the counts follow. They are **clamped at the published denominator**:')
    w('ties put 79 National and 77 Liberal institutions inside the top-75 band, so a')
    w('saturated school reads `75 / 75` rather than `77 / 75`. And the prose that dates')
    w('the edition (`"matched against the 2027 U.S. News tables"`) must be re-dated in the')
    w('same pass — `Redesign Research 2026` is a dossier filename, not an edition, and')
    w('stays.')
    w()
    w('**`wholeClass` score tables carry a percentile header only when the rows genuinely')
    w('hold percentiles.** A school that publishes averages or tier counts instead of')
    w('distributions sets `noPercentiles: true` on that `ScoreTable` — otherwise the')
    w('10th–90th/mean header files a class average under a percentile it is not, reading as')
    w('a wrong low score. Card rule set 2026-08-16; the six-value percentile shape keeps the')
    w('header, everything else suppresses it.')
    w()
  }
  if (s.topic === 'student-clubs') {
    // Standing rule set 2026-08-18, after the Gaston Day review found the whole
    // general club roster on the affinity card AND the two roster cards missing
    // entirely. The rule lives here because this doc is what /add-school and a
    // new-school build read first.
    w('**`affinity` is for IDENTITY groups only — not the general club roster.** It holds')
    w('identity-based groups (Black Student Union, gender/sexuality alliance, multiracial,')
    w('Jewish/Asian/Latine affinity, interfaith) and the DEI structure around them. Chess,')
    w('Yearbook, Science Olympiad, robotics and language/cultural-interest clubs belong on')
    w('the **Club Catalog & Overview** card (`src/data/clubCatalog.ts`) and the **Academic &')
    w('Competitive Clubs** card (`src/data/clubClusters.ts`). A school with no named identity')
    w('groups never gets a roster of interest clubs standing in for them: it either ships')
    w('`groups: []` with a gap flag (Cannon, which at least publishes a sentence confirming')
    w('affinity groups exist) or **omits the card entirely** (Gaston Day — user call,')
    w('2026-08-18). Prefer omission where the school publishes nothing at all and the card')
    w('would be only gap flags: that is the no-empty-cards rule, and a section of absences')
    w('reads worse than no section.')
    w()
    w('**Those two roster cards are PROSE-metric cards, so they render only when the ingest')
    w('produces their metric key.** `clubCatalog.ts` attaches to the `catalog` key and')
    w('`clubClusters.ts` to `academic-clubs`; a correctly-written entry in either module')
    w('renders NOTHING if no subtopic resolved to its key. Name the source-material files')
    w('to the roster convention (`… - Student Clubs - Club Catalog and Overview.md`,')
    w('`… - Academic and Competitive Clubs.md`) rather than relying on one combined file —')
    w('a single file whose name matches an earlier `RULES` pattern (e.g. `/honor societ/i`)')
    w('silently claims the whole topic and leaves the area rendering "No readable notes for')
    w('this area yet". `check:metrics` cannot catch this: every subtopic DID match a rule.')
    w()
  }
  if (s.topic === 'learning-support') {
    // Standing rules set 2026-10-25 at the Davidson Day review (plan ddlearning),
    // after three shipped schools had admission tests on their Testing card. They
    // live here because this doc is what /add-school and a new-school build read
    // first; the full wording is in src/data/learningSupport/README.md.
    w('**`testing` is about how a learning need is identified, not admission.** Its entries')
    w('cover screening, psychoeducational evaluation (in-house, referral or family-supplied),')
    w('documentation asked for at admission (an existing IEP, 504 or evaluation), the intake')
    w('that decides what support a child gets, and testing accommodations for a student with')
    w('a plan (College Board / ACT). Entrance tests (ISEE, Gesell, readiness visits) go in the')
    w('Services "Entrance testing" row, never on this card. When a school publishes nothing')
    w('on identification, the card says so with `NS` entries rather than filling up with')
    w('admission tests.')
    w()
    w('**The Services "Entrance testing" row is always `ADM`** (plan `lsentrance`, 2026-12-19):')
    w('the chip ADMISSIONS, "a step in applying to the school, not a learning-support service",')
    w('`Part of admissions` on Compare. No school\'s pages say its own staff give the entrance')
    w('test at no extra cost, so `IH` is never used there. `ADM` goes on that row only, for every')
    w('school, and `check:lsrows` fails on any other placement.')
    w()
    w('**Every person a card names gets their published email.** Who You\'ll Work With')
    w('(`staff.people`) and the Therapy card (`therapy.people`, for a pathologist or')
    w('therapist the school names) render the same name / role / mailto row. The `email`')
    w('comes only from the school\'s own directory, never from a name pattern. A person on')
    w('the Therapy card goes in `therapy.people`, not only in `therapy.note`.')
    w()
    w('**A contracted provider on campus whom the family pays is `IH_FEE`, never `RF`**')
    w('(2026-12-08, the `lscompare` review): therapy or tutoring the school arranges on campus')
    w('during the school day costs extra whether the school bills it or the provider does, so it')
    w('reads `Extra fee` on Compare. `RF` is only a service the family gets elsewhere (an outside')
    w('evaluator, a provider list, crisis lines).')
    w()
    w('**On Compare (plan `lscompare`, 2026-12-07), the topic opens on the schools that hold')
    w('the area** (`COMPARE_HOLDER_DEFAULT_TOPICS` in `src/lib/manifest.ts`); the picker still')
    w('offers every high school. Its sixteen `ls-*` rows are `compareOnly` and sit under five')
    w('headings (Key stats, then the `group` values `academicSupport`, `testingEvaluation`,')
    w('`therapy`, `wellnessHealth`). Every cell restates a card: a service row is the card')
    w('code as a word (IH `Included`, IH_FEE `Extra fee`, RF `Referred out`, REQUIRED')
    w('`Family provides`, NS `Not stated`, EXCLUDED `Not offered`, ADM `Part of')
    w('admissions`), Named staff is')
    w('`staff.people.length`, School counselors is the `/counselors?/i` stat tile, and the fee')
    w('row is `Yes` iff any service, therapy item or testing entry is IH_FEE. **No fee amount')
    w('ever reaches a Compare cell, sub-line or tooltip**: amounts stay on the school page.')
    w('The two count rows tint the highest value; the service rows (`compareAs: \'included\'`)')
    w('tint `Included` where a row mixes it with `Extra fee`. A new school needs its sixteen')
    w('cells, and `npm run check:lsrows` (in the build) fails until they exist. The rows are out')
    w('of the `/add-school` row floor (`FLOOR_EXCLUDED_TOPICS`); the area still counts. The')
    w('area\'s "this school only" rule governs the school page, which never compares.')
    w()
  }
  if (s.topic === 'admissions') {
    // Plan `admissionscompare` (2026-12-08, user-approved design).
    w('**On Compare (plan `admissionscompare`, 2026-12-08), the topic has cells for all 14 schools**')
    w('and opens on the six default schools, like College Support (user, 2026-12-08). The picker')
    w('offers all 14, K-8 schools included (`COMPARE_K8_TOPICS`). Its nineteen `adm-*` rows are `compareOnly`, `textValues` and')
    w('`noLead`, and sit under five headings with no Key stats heading: Key dates · <cycle> entry')
    w('(`keyDates`: deadline and decision for TK/JK, K, 6th and 9th grade), What it costs to apply')
    w('(`applyCosts`), Testing (`admTesting`), Visit, interview and references (`visitReferences`)')
    w('and Priority (`priority`). The cycle is `ADMISSIONS_COMPARE_CYCLE` in')
    w('`src/data/metricValues.ts`; the heading is chrome. **Every school Compare can show has a cell in every row.**')
    w('For a school with an Admissions guide the cell restates `src/data/admissionsPrograms/<slug>.ts`;')
    w('for a school with no Admissions area it restates its live-page record in')
    w('`source-material/admissions/_compare/<School> - Admissions - Compare Row Research.md`, a')
    w('folder the ingest pipeline skips (`_` prefix), so that school never grows an Admissions')
    w('section. An unpublished answer is `Not stated` (the dashed chip). A row the school\'s grades')
    w('cannot have is `null` and renders from `needsDivisions` + BRANDS: "Ends at grade 8",')
    w('"Starts at grade 9", or **"No TK"** (`needsDivisions: [\'lower\', \'tk\']` and `hasTk: false`')
    w('for a school whose youngest grade is kindergarten). Every other cell carries a tooltip of')
    w('kind `school` ("What the school says"): at most two sentences of 30 words or fewer, the')
    w('school\'s deciding phrase quoted, no word about our own research. **A new school owes its')
    w('nineteen cells**, and `npm run check:admrows` (in the build) fails until they exist; it also')
    w('ties every date and fee in a cell, sub-line or tooltip to the source above, so a refreshed')
    w('guide or a new cycle fails until Compare follows. The rows are out of the `/add-school` row')
    w('floor (`FLOOR_EXCLUDED_TOPICS`); the area still counts.')
    w()
  }
  if (s.topic === 'faith-spiritual-life') {
    // Standing rules from plan `faithlife` (2026-11-26, Charlotte Christian
    // first). The full wording is in src/data/faithLife/README.md.
    w('**Only a faith-based school holds this area, and only its own public pages are')
    w('evidence.** No third-party page and no church site. The area and its Compare rows')
    w('are out of the `/add-school` floor, so a non-religious school is never marked down')
    w('for lacking it.')
    w()
    w('**On Compare (plan `faithcompare`, 2026-11-30), the topic opens on the schools that')
    w('hold the area**, K-8 holder included (`COMPARE_HOLDER_DEFAULT_TOPICS`, `COMPARE_K8_TOPICS`')
    w('and `compareSchoolsFor` in `src/lib/manifest.ts`): the default is derived from the research,')
    w('so a new faith school joins it with no code change. The picker still offers every high')
    w('school. Its eleven `faith-*` rows are `compareOnly`, `noLead` and `textValues`, and')
    w('`values` lists exactly the schools that hold the area. Every cell restates a card. A')
    w('requirement the pages do not state is the value `Not stated` and an offering they do')
    w('not publish is `None published`, never `null` (which renders N/A, "not in our research')
    w('yet"). Compare draws those two values as the dashed NOT STATED chip of the')
    w('`families` card (`GAP_VALUES` in `src/data/metricValues.ts`, user 2026-11-30), so the')
    w('published answers read first. Every cell has a tooltip. No row carries a count of statement-of-faith')
    w('articles. `npm run check:faithrows` (in the build) ties the requirement cells to the')
    w('`families` rows\' status and fails until a new faith school has all eleven cells.')
    w()
    w('**Belief statements are verbatim and whole.** `beliefs.articles` holds the statement')
    w('of faith one article per string, char-for-char, with no summary and no comment.')
    w('One exception: the site is rated E for everyone (user, 2026-11-27), so a school\'s')
    w('statement on human sexuality is never recorded or printed, even inside a statement')
    w('otherwise quoted whole. When that passage sits inside an article, the card prints')
    w('the clean sentences on both sides joined by `…` and says nothing about the gap')
    w('(user, 2026-11-28).')
    w('`beliefs.tenets` is a list of beliefs the school gives in its own words and is never')
    w('a statement of faith: one whole verbatim item per string, rendered unnumbered.')
    w('`beliefs.outcomes` holds the outcomes a school hopes for, each a name and its line.')
    w('A school that publishes no statement of faith of its own may omit `beliefs`; a creed')
    w('printed among student prayers is not the school\'s statement, and the mission then')
    w('goes in the lead (Charlotte Catholic, user decision 2026-11-29).')
    w()
    w('**`church` (Sponsoring Church) holds only what the school\'s own pages say about its')
    w('sponsoring church**: board, appointments, a member discount, shared buildings, church')
    w('events, never the church\'s site. Added with Carmel Christian (plan `cmfaithlife`,')
    w('2026-11-28). A fact on it is not repeated on `families`.')
    w()
    w('**An unpublished requirement is `status: \'notStated\'`, never a blank** and never')
    w('"not required". The `families` tallies are computed from the rows. When the school\'s')
    w('own pages disagree, the card prints the published fact a parent can check and `ask`')
    w('carries the question.')
    w()
    w('**No student is named, and no personal staff detail is carried.** A student who')
    w('spoke in chapel is "an Upper School student leader". `staff.people[].email` comes')
    w('only from the school\'s own directory. Trip prices and exact travel dates stay out')
    w('(season and year only), and a dated or third-hand document is a lead, never a fact.')
    w()
  }
  if (s.topic === 'school-at-a-glance') {
    // Standing rules from plan `addschoolglanceccd` (2026-12-14, Charlotte
    // Country Day first). The full wording is in src/data/schoolGlance/README.md.
    w('**Every school can hold this area, and every new school gets it through `/add-school`.**')
    w('It holds a school\'s basic facts: size and class size, the faculty, who stays,')
    w('accreditation and leadership, finances and history. Only the school\'s own live pages')
    w('are evidence; a school PDF counts, but when it disagrees with a live page, the live page')
    w('wins. For a financial fact the site does not publish (an endowment, say), the school\'s own')
    w('Form 990 on ProPublica Nonprofit Explorer is the secondary source, dated to its fiscal year')
    w('(user, 2026-12-15; Step 2b of `/school-at-a-glance`). The section sits first on the school page, after the Welcome Video and before')
    w('Latest News, and heads the top group of both tables of contents, above the "Research')
    w('areas" label. It is **off Compare** (`COMPARE_DEFERRED_TOPICS`) until its rows get their')
    w('own plan, and it is **counted in the `/add-school` area floor** (user, 2026-12-14).')
    w()
    w('**Standing approval (user, 2026-12-14): cells, entries, groups and questions are data.**')
    w('A school carries every basic fact it publishes, not just the cells the design or another')
    w('school shows, with no per-school approval. A new card, cell kind, icon or tile shape is')
    w('drawn in the design project first. Read the tables below to see what each school carries.')
    w()
    w('**A gap is a `notStated` cell, never a blank.** It renders a dashed NOT STATED chip in')
    w('place of the figure. A cell has exactly one of `value` or `status: \'notStated\'`')
    w('(`GlanceCell`). The NOT STATED legend renders at the top of every card that holds a gap')
    w('(user, 2026-12-14): each card opens on its own, so no chip sits unexplained.')
    w()
    w('**Layout and order (user, 2026-12-14, revised 2026-12-15).** The section opens on four stat')
    w('tiles (no lead sentence), each backed by a card cell that cites its page. Five cards: there is')
    w('no Families Who Stay and no Ask the School card. Closed, the cards sit two to a row, and when a')
    w('school\'s card count is odd its last card spans the row (`glanceCardIsWide`). An Accreditation & Leadership or History')
    w('card with more than six entries scrolls in place under a count caption, in a window 30%')
    w('shorter than Learning Support\'s staff list, and prints in full, so a school\'s history and')
    w('leadership lists are carried whole, never trimmed. Within a grid card, related cells sit side')
    w('by side (the annual fund\'s share of the budget right after the annual fund).')
    w()
    w('**No cross-school comparisons, no student named, no personal staff detail, and no figure')
    w('another area prints**, except the dependents registered in `scripts/data_dependents.json`')
    w('(for Country Day, five figures College Support also prints: the 536 Upper School students,')
    w('the 330-acre farm, and the Upper School\'s 83 staff, 82% with advanced degrees and 100% in')
    w('professional development; for Charlotte Latin, the 128-acre campus Sports also prints; for')
    w('Providence Day, five figures: 68% of Upper School teachers with advanced degrees from College')
    w('Support, 73 countries of origin and the Global Studies Diploma\'s first year, 2007, from Global')
    w('Exposure, and the $55 million endowment goal and Charging Forward\'s more than $27.8 million')
    w('from Financial Aid & Tuition; for Charlotte Christian, three opening dates in History: the')
    w('Center for Worship and Performing Arts\' Fall 2017 from The Arts, and the November 2022')
    w('athletic complex and the Saleh Athletic Center from Sports; the more than 130 churches and')
    w('"independent and non-denominational" from Faith & Spiritual Life; and net assets of $63.6')
    w('million, matching the 990\'s $63,603,101 recorded in Financial Aid & Tuition\'s research,')
    w('which is not shown on the page; for Cannon, four: the 421 Upper School students and the SAIS')
    w('accreditation with its ACCIS, CSEE, NAIS, NCAIS, NACAC and SACAC memberships from College')
    w('Support, the Cindric Performing Arts Center\'s 2014 opening from The Arts, and the 65-acre')
    w('campus from Summer Programs; for Davidson Day, four: the 184 Upper School students and the')
    w('SACS and SAIS accreditation with its NAIS, NCAIS, NCISAA, ERB, College Board, NACAC, SACAC and')
    w('ACCIS memberships from College Support, the fifteen-acre campus and the 565 enrollment from')
    w('Sports, History\'s 2024 NCISAA 2A Wells Fargo Cup and seven state titles from the Cup ledger')
    w('and Sports, and History\'s 2008 gym and auditorium, today Yates Gymnasium and Gordon Theater,')
    w('from The Arts; for Charlotte Catholic, three: the 336 seniors in the Class of 2027 from College')
    w('Support, History\'s 2022 MACS Fine Arts Center with its 650 seats from The Arts and Sports, and')
    w('four facts Faith & Spiritual Life prints: the mission quote, the 1992 start of MACS, the')
    w('Advisory Council\'s appointment with the Catholic Schools Office\'s approval, and the Diocese of')
    w('Charlotte Foundation\'s management of the school\'s endowment funds; for Carmel Christian, facts')
    w('Faith & Spiritual Life prints: a ministry of Carmel Baptist Church, the School Board of twelve')
    w('church members with four-year terms and an Elder Liaison, the Carmel Educational Foundation\'s')
    w('7-person committee, the Head of School, the Executive Director of Spiritual Life and the')
    w('mission; for Covenant Day, four groups: the 350 high school students, the 83% of high school')
    w('teachers with advanced degrees, the 2006 first graduating class and NACCAP and NACAC from')
    w('College Support, Warner Park\'s 27 acres from Sports, and four facts Faith & Spiritual Life')
    w('prints: a ministry of Christ Covenant Church (PCA), the mission quote, the Session\'s')
    w('appointment of the Board of Trustees and the Head of School; for Hickory Grove, five groups:')
    w('the 287 high school students from College Support; a ministry of Hickory Grove Baptist Church')
    w('that the church started in 1995, the Cognia and ACSI dual accreditation, the vision and')
    w('mission quotes and Clint Pressley as Senior Pastor and Advisory Board member from Faith &')
    w('Spiritual Life; the NCISAA and Metrolina Athletic Conference from Sports; Dr. Mildred')
    w('Similton, Administrator for Student Services, from Learning Support; and the International')
    w('Student Program\'s 2013 start from an Admissions source label). Davidson Day\'s Endowment')
    w('cell is the first whose value is `None`: its 990 answers "No" on Part IV, line 10, and leaves')
    w('Schedule D, Part V blank. Charlotte Catholic\'s enrollment, ratio and faculty figures come from')
    w('its 2025 capital campaign booklet (its Case Statement), printed with the year (user,')
    w('2026-12-17: "Use them, dated"); it files no Form 990 of its own, so its Endowment cell is NOT')
    w('STATED and the CCHS Foundation\'s separate filing is not used (user, 2026-12-17). Carmel')
    w('Christian, a church ministry, files none either: its budget and its Endowment cell (the Legacy')
    w('Fund\'s balance) come from its own Impact Report. Covenant Day, also a church ministry, files')
    w('none: its budget, endowments and giving come from its own 2025–2026 Annual Report, and the')
    w('budget\'s "Financial Aid & Base Discounts" line prints only in Financial Aid & Tuition\'s')
    w('*Aid in Numbers*, never on the Finances card (user, 2026-12-22). Hickory Grove is the first')
    w('school with **no Finances card** (user, 2026-12-23, "Omit the card"): a church ministry, it')
    w('files no Form 990, and its site publishes no budget, endowment, annual fund or giving total.')
    w('Its enrollment and MAP tiles read `~850` and `68`, because a tile value is translated only')
    w('when it is one whole word (`WORDED_VALUES`), so a word in it would stay English.')
    w('For Gaston Day, three groups: the 510 enrollment, the Class of 2026\'s 35 seniors, the Cognia')
    w('(SACS CASI) accreditation with its NAIS, SAIS, NCAIS, NACAC and ACCIS memberships and Peter')
    w('Gangemi from College Support; the arts center The Arts calls larger than the school\'s entire')
    w('enrollment; and Sports\' Facilities card, which names the venues on the school\'s campus map and')
    w('prints no acreage (Private School Review\'s 60 acres was removed in the same plan, so the Campus')
    w('cell is NOT STATED for size). Gaston Day\'s enrollment, ratio and faculty count are its 2025–26')
    w('profile\'s 510, 8:1 and 68 full-time faculty, printed with the year, over the older figures on')
    w('its live Fast Facts and Welcome pages (user, 2026-12-23, "Profile, dated").')
    w('For Charlotte Prep, the area\'s first K–8 school, no other area restates its figures; its')
    w('Endowment is `None` from its Form 990 for the year ending June 30, 2026. Its History shows only')
    w('the 2025 opening of the new Lower School building, never the 2023 loss of the old one (user,')
    w('2026-12-23).')
    w('For Trinity Episcopal, the second K–8 school and the last roster school, five groups:')
    w('High School Placement\'s 1,060 graduates of the Classes of 2004–2026 and first class of 2004,')
    w('Student Clubs\' Honor Code (2003), Faith & Spiritual Life\'s mission quote and Head Chaplain,')
    w('Financial Aid & Tuition\'s 419 enrollment, operating budget and Mayor Vi Lyles Endowed')
    w('Scholarship, and Admissions\' Chief Enrollment Officer. Its Endowment cell is the school\'s own')
    w('"More than $25 million" (February 2026) over its Form 990\'s earlier Schedule D figure.')
    w('**No debt figure, ever** (user, 2026-12-16): no total debt, loan, bond, refinancing,')
    w('interest rate or 990 liabilities, for any school, as it may read more negatively than')
    w('intended. A `verify` note records it was left out. Net assets stay.')
    w('Research bookkeeping goes in a card\'s `verify` list, dev server only.')
    w()
    // Every data point each school carries, read from the per-school files
    // themselves (they import under Node: no glob), so a school added with
    // more or different cells shows here with no generator change.
    const progs = []
    for (const slug of s.schools) {
      const mod = await import(url(`../src/data/${s.dir}/${slug}.ts`).href)
      const prog = Object.values(mod).find((v) => v && typeof v === 'object' && !Array.isArray(v))
      if (prog) progs.push([slug, prog])
    }
    const nameOf = (slug) => (schools.find((x) => x.slug === slug)?.name ?? slug).replace(/ School$/, '')
    const table = (rows) => {
      w(`| Data point | ${progs.map(([sl]) => esc(nameOf(sl))).join(' | ')} |`)
      w(`|---|${progs.map(() => ':-:').join('|')}|`)
      for (const [label, by] of rows) w(`| ${esc(label)} | ${progs.map(([sl]) => by.get(sl) ?? '—').join(' | ')} |`)
      w()
    }
    const rowsOf = () => {
      const rows = new Map()
      return [rows, (label, slug, mark) => {
        if (!rows.has(label)) rows.set(label, new Map())
        rows.get(label).set(slug, mark)
      }]
    }
    w('#### Data points per school')
    w()
    w('Read from each school\'s own file. A grid cell shows ✓ for a published figure or "not')
    w('stated" for a NOT STATED chip; an entry shows its chip and title; a headed group shows')
    w('its entry count; — means the school does not carry that data point.')
    w()
    {
      const [rows, add] = rowsOf()
      for (const [slug, prog] of progs) for (const st of prog.stats ?? []) add(st.label, slug, '✓')
      if (rows.size) {
        w('**Stat tiles**')
        w()
        table(rows)
      }
    }
    for (const c of s.cards) {
      const [rows, add] = rowsOf()
      for (const [slug, prog] of progs) {
        const card = prog[c.key]
        if (!card) continue
        for (const cell of card.cells ?? []) add(cell.title, slug, cell.status === 'notStated' ? 'not stated' : '✓')
        if (card.note) add('*Note paragraph*', slug, '✓')
        for (const g of card.groups ?? []) {
          if (g.heading) {
            add(`Group: ${g.heading}`, slug, `${g.entries.length} entries`)
            continue
          }
          for (const e of g.entries) {
            const chip = 'year' in e.chip ? e.chip.year : e.chip.word.toUpperCase()
            add(`${chip} · ${e.title}`, slug, '✓')
          }
        }
        if (card.questions) add('Questions', slug, String(card.questions.length))
      }
      if (!rows.size) continue
      w(`**${esc(c.title)}** \`${c.key}\``)
      w()
      table(rows)
    }
  }
  if (s.topic === 'transportation') {
    // Standing rules from plan `transportccd` (2026-12-23, Charlotte Country Day
    // first). The full wording is in src/data/transportation/README.md.
    w('**How a child gets to school and home again**: bus routes and stops, the fare, the')
    w('shuttle and late bus, signing up, carpool, parking and driving, then Ask the School. It')
    w('sits directly after After School. It is **off Compare** (`COMPARE_DEFERRED_TOPICS`) until')
    w('its rows get their own plan, and **out of the `/add-school` area floor**')
    w('(`FLOOR_EXCLUDED_AREAS`): a school may publish nothing on getting to school. A school is')
    w('added with `/transportation-and-carpool`, and refreshed with it once it has the area.')
    w()
    w('**Only the school\'s own live pages, and documents those pages link to, are evidence.**')
    w('Local press is a lead. Figures are copied char-for-char, and **a fare always states its')
    w('school year**. Raw handbooks and route sheets go in')
    w('`source-material/transportation/_raw/<slug>/`, never the school\'s own folder: the ingest')
    w('reads every file there, and a handbook would ship in `src/content/`.')
    w()
    w('**A gap is also a question.** A `notStated` cell renders the dashed NOT STATED chip, and')
    w('its type requires the `question` a parent would ask (`TransportGapCell`). Ask the School is')
    w('composed by `askQuestions()` (`src/data/transportationAsk.ts`): the gaps\' questions')
    w('first (routes, places, times at school, arrival times, cost, carpool), then `ask.questions`. Never type a gap\'s question twice. The NOT')
    w('STATED legend renders on every card that holds a gap.')
    w()
    w('**A contradiction between the school\'s own pages is a question, never ours to resolve.**')
    w('When two pages give two figures and neither is clearly the specific one, no figure is')
    w('printed: Country Day\'s bus billing dates (three versions) and the time of its morning')
    w('shuttle from Bissell (two) are quoted in Ask the School only.')
    w()
    w('**A route\'s stops are an ordered `{ id, stop, time }` list** (plan `routelines`). `id` points')
    w('to `routes.stops`, which lists each place once, in the "Your stop" picker\'s order, with')
    w('`campus: true` on a campus and `alsoWritten` for a second spelling. `stop` is the name as that')
    w('route writes it: a proper noun, never translated. `time` is prose, so each locale writes its')
    w('own am/pm and keeps the digits. **A stop with no published time is `status: \'notStated\'`,')
    w('never an estimate**, and its route carries the `question` (`TransportGapRoute`).')
    w()
    w('**The card draws a stop grid or route lines from its own width.** Each group\'s `columns` is')
    w('the grid\'s column order: the stops it serves, in an order every route follows left to right,')
    w('or `null` when none works. The grid needs 132px plus 78px a column and at most 10 columns')
    w('(`src/data/transportationRoutes.ts`); otherwise the card draws route lines. The check proves')
    w('both `columns` and `null`. A loop route, a split route, day-by-day schedules and door-to-door')
    w('service fit neither layout and are design changes. **A bus shared with other schools is cut at')
    w('this school\'s campus** (Charlotte Catholic, plan `transportcatholic`): the morning run ends there')
    w('and the afternoon run starts there, and another school on the way is an ordinary stop.')
    w()
    w('**What the school publishes picks the card\'s shape**: `groups` for stops in order, `pickups` for')
    w('pickup points with times and no order, `departures` for times buses leave with no arrival times,')
    w('`places` for place names with neither.')
    w()
    w('**Pickup points with times but no order are the Day chart, `pickups`** (Providence Day first, plan')
    w('`daychart`): one row per stop on one time scale, earliest pickup first, ties in alphabetical')
    w('order. `area` and `stop` are proper nouns, never translated; `pickup` and `dropoffs` are prose,')
    w('like a route\'s `time`. With no plain afternoon time a row carries `afternoon`: `morningOnly`, or')
    w('`askSchool` when the school\'s own pages disagree (the disputed time is never charted: only the')
    w('note may give it, and Ask the School quotes both), and a `note` that explains it. **The time at school is always NOT STATED**, with one')
    w('question in `schoolTimes`: no arrival, departure or ride length is ever shown. The scale is')
    w('derived from the times (`src/data/transportationPickups.ts`), never typed. A silent morning or')
    w('afternoon, an area with no time, two drop-offs too close to label, and a morning or afternoon')
    w('window so short beside the other that its zone is under 20% of the line are design changes.')
    w()
    w('**Times a bus leaves a stop, or leaves school, with no arrival times and mostly one stop a route,')
    w('are the departure board, `departures`** (Charlotte Latin first, plan `transportlatin`): one row per')
    w('stop, a circle when a bus leaves the stop and a square when a bus leaves school, with a "Your')
    w('rider" picker by grade that fades and never hides. Use it instead of the grid when the grid would')
    w('have a NOT STATED chip at one end of nearly every route. An afternoon time that is a drop-off at')
    w('the stop belongs to the Day chart; one that is a departure from school belongs here. `route`, `stop`,')
    w('`address` and `grades` never translate; times are prose. `leavesSchool` types each afternoon column')
    w('once, dismissal before activity, and a stop\'s `afternoons` names them by id; morning columns are')
    w('derived. `grades` and `riders` come together, and a time with neither stays lit for every rider.')
    w('Stops run earliest bus first, ties by name. A `shared` group is walk-up stops with the same buses:')
    w('one line, then a tile per stop. **Neither arrival is ever shown**: `arrivals` is NOT STATED with one')
    w('question. The table needs 216 + 74 + 42px a column, or 63px a column when a zone has only one or two')
    w('(`src/data/transportationDepartures.ts`); a')
    w('narrower card and paper get a block per stop. More than six times in a half, different times on')
    w('different days, arrival times for some stops, and a shared group that is not walk-up are design')
    w('changes. The route count is the distinct routes on the board.')
    w()
    w('**A school that names places but publishes no stop order and no times gets the service-area map,')
    w('`places`** (Cannon first, plan `servicemap`): every place once in one alphabetical list (a leading')
    w('"The" does not count), and beside it, on a card wider than 760px, a map of where each lies from')
    w('campus. On a narrower card and on paper the map is not rendered, and the list stands alone. A place')
    w('is a proper noun, exactly as the school writes it. `onRoutes` and `hasStop` say which of the')
    w('school\'s lists it is on, and a place on both is one row with both. A school that gives the order')
    w('but not the times stays in `groups`, each untimed stop `status: \'notStated\'`.')
    w()
    w('**A position is ours, not the school\'s, and is looked up, never estimated.** `at` holds the')
    w('latitude, the longitude, what the point is (`town`, `neighborhood` or `address`), its source with')
    w('a link to the record, and the date read; the research folder records how it was found. Towns come from')
    w('the USGS gazetteer and neighborhoods from county GIS or OpenStreetMap. A place no source has, or')
    w('whose name could mean two places, is `unplaced`: in the list, off the map. The sources show under')
    w('their own heading, apart from the school\'s pages. The scale, the mile rings and the side each')
    w('name sits on are derived (`src/data/transportationMap.ts`), never typed. `alt` says in words what')
    w('pattern the map shows. The `gap` (stop places and times) opens Ask the School.')
    w()
    w('**With no route rows to count, the card itself must print the route count** ("14 bus routes") that')
    w('the tile and `compare` restate. That holds for the map, the Day chart and the departure board.')
    w()
    w('**Group names, route names, chips and cell titles are data**, in the school\'s own terms, so')
    w('a school may carry more or fewer of each with no component change. **There is no standing')
    w('approval** for anything else: a new card, layout, icon or stat pattern is a proposal page in')
    w('the design project and waits for the user. A card with nothing to show is omitted, and so is')
    w('a grid card whose cells would all be gaps.')
    w()
    w('**`compare` holds four values, typed and unrendered** (bus service, round-trip fare, late')
    w('bus, registration deadline), waiting for the Compare rows. `npm run check:transportation`')
    w('(in the build) holds them and the stat tiles to the cards, checks that every route\'s times')
    w('rise in order and every route follows its `columns`, reads every time on a Day chart, holds every')
    w('map position to the research record, and fails on a gap with no question.')
    w()
    w('**No student and no bus driver is named**, no phone number is carried, and no school is')
    w('compared with another. A staff contact appears only in a work role, with the published work')
    w('email. Figures other areas also print are registered in `scripts/data_dependents.json`: the')
    w('bus fares (Financial Aid & Tuition), the dismissal and arrival times (After School) and the')
    w('route count (School at a Glance).')
    w()
    // Every data point each school carries, read from the per-school files
    // themselves, as for School at a Glance above. Its own reader, because the
    // shapes differ: route groups, plain `entries`, `when` / `word` chips, and
    // gap cells that carry a question.
    const { askQuestions } = await import('../src/data/transportationAsk.ts')
    const progs = []
    for (const slug of s.schools) {
      const mod = await import(url(`../src/data/${s.dir}/${slug}.ts`).href)
      const prog = Object.values(mod).find((v) => v && typeof v === 'object' && !Array.isArray(v))
      if (prog) progs.push([slug, prog])
    }
    const nameOf = (slug) => (schools.find((x) => x.slug === slug)?.name ?? slug).replace(/ School$/, '')
    const section = (heading, fill) => {
      const rows = new Map()
      const add = (label, slug, mark) => {
        if (!rows.has(label)) rows.set(label, new Map())
        rows.get(label).set(slug, mark)
      }
      for (const [slug, prog] of progs) fill(prog, (label, mark) => add(label, slug, mark))
      if (!rows.size) return
      w(heading)
      w()
      w(`| Data point | ${progs.map(([sl]) => esc(nameOf(sl))).join(' | ')} |`)
      w(`|---|${progs.map(() => ':-:').join('|')}|`)
      for (const [label, by] of rows) w(`| ${esc(label)} | ${progs.map(([sl]) => esc(by.get(sl) ?? '—')).join(' | ')} |`)
      w()
    }
    w('#### Data points per school')
    w()
    w('Read from each school\'s own file. A route group shows its routes and timed stops; a service-area')
    w('map shows how many places it lists; a Day chart row shows its times; a departure board stop shows when buses leave it / leave school; a grid cell shows its figure, ✓ for a fact with no figure,')
    w('or "not stated"; an entry shows its chip and title; — means the school does not carry that')
    w('data point.')
    w()
    section('**Stat tiles**', (prog, add) => {
      for (const st of prog.stats ?? []) add(st.label, st.value)
    })
    for (const c of s.cards) {
      section(`**${esc(c.title)}** \`${c.key}\``, (prog, add) => {
        const card = prog[c.key]
        if (!card) return
        for (const g of card.groups ?? [])
          add(g.name, `${g.rows.length} routes, ${g.rows.reduce((n, r) => n + r.stops.length, 0)} stops`)
        if (card.places) {
          const { name, rows, gap } = card.places
          add(name, `${rows.length} places, ${rows.filter((r) => r.at).length} on the map`)
          add(gap.name, 'not stated')
        }
        for (const r of card.pickups?.rows ?? []) {
          const code = { morningOnly: 'morning only', askSchool: 'ask the school' }[r.afternoon]
          const what = r.stop === r.area ? r.area : `${r.area} · ${r.stop}`
          add(what, [r.pickup, r.dropoffs?.join(' or ') ?? code].filter(Boolean).join(' / '))
        }
        if (card.pickups) add('Times at school', 'not stated')
        if (card.departures) {
          const stops = card.departures.groups.flatMap((g) => g.rows)
          const timeOf = new Map(card.departures.leavesSchool.map((c) => [c.id, c.time]))
          for (const r of stops) {
            // Two stops can share a route and a name, one each way.
            const twin = stops.filter((x) => x.route === r.route && x.stop === r.stop).length > 1
            const what = `Route ${r.route} · ${r.stop}${twin ? (r.mornings.length ? ' (morning)' : ' (afternoon)') : ''}`
            add(what, [r.mornings.map((m) => m.time).join(', '), r.afternoons.map((id) => timeOf.get(id)).join(', ')].map((x) => x || '—').join(' / '))
          }
          add('Arrival times', 'not stated')
        }
        for (const cell of card.cells ?? [])
          add(cell.title, cell.status === 'notStated' ? 'not stated' : (cell.value ?? '✓'))
        for (const e of card.entries ?? []) add(`${e.chip.when ?? e.chip.word} · ${e.title}`, '✓')
        if (card.note) add('*Note paragraph*', '✓')
        if (card.questions) {
          const all = askQuestions(prog).length
          add('Questions', `${all} (${all - card.questions.length} from gaps)`)
        }
      })
    }
    section('**Compare values** `compare` (unrendered)', (prog, add) => {
      const { busService, roundTripFare: f, lateBus, deadline } = prog.compare
      const gap = (status) => (status === 'notStated' ? 'not stated' : status)
      add('Bus service', busService.status === 'yes' ? `yes, ${busService.routes} routes` : gap(busService.status))
      add('Round-trip fare, first child', f.status === 'year'
        ? `${f.low.amount}${f.high ? ` to ${f.high.amount}` : ''}, ${f.schoolYear}`
        : f.status === 'other' ? f.basis : gap(f.status))
      add('Activity or late bus', lateBus.status === 'time' ? `${lateBus.time}, ${lateBus.from}` : gap(lateBus.status))
      add('Registration deadline', deadline.status === 'date' ? `${deadline.date}, ${deadline.schoolYear}` : gap(deadline.status))
    })
  }
  const missing = schools.map((x) => x.slug).filter((x) => !s.schools.includes(x))
  w(`**Schools with data:** ${s.schools.length}/${schools.length}` +
    (missing.length ? ` — absent: ${missing.map((m) => `\`${m}\``).join(', ')}` : ''))
  w()
  w(`<details><summary>Types defined in <code>${s.file}</code> (${s.types.length})</summary>`)
  w()
  for (const tn of s.types) {
    const vals = unionValues(s.src, tn)
    if (vals) {
      w(`\`${tn}\` *(union)* — ${vals.map((v) => `\`${esc(v)}\``).join(' \\| ')}`)
      w()
      continue
    }
    const names = unionNames(s.src, tn)
    if (names) {
      w(`\`${tn}\` *(one of)* — ${names.map((v) => `\`${v}\``).join(' \\| ')}`)
      w()
      continue
    }
    const fields = typeFields(s.src, tn)
    if (!fields || !fields.length) continue
    w(`\`${tn}\` — ${fields.map((f) => `\`${f.name}${f.optional ? '?' : ''}\``).join(', ')}`)
    w()
  }
  w('</details>')
  w()
}

// ---- 4. compare
w('## 4. Compare rows (quantitative layer)')
w()
w('`VALUE_METRICS` powers both the Compare table and the stat tiles on a school page (a')
w('`compareOnly` row skips the tiles). It is')
w('**hand-maintained** — the ingest never writes it, so a newly ingested school renders N/A')
w('here until someone backfills it. `null` is a deliberate "not located"; a missing key is an')
w('oversight. `npm run check:metrics` tells the two apart.')
w()
w('Legend: **↓** lower value is the leader · **–** no leader tint (e.g. cost rows, where the')
w('highest number is not the best) · **Q** carries per-cell provenance tooltips · **C** Compare')
w('only, no school-page stat tile (the school page shows the figures in a structured card) ·')
w('**S** stacked score lines (`scores`: Median / Average / Middle 50%, a dash where unpublished;')
w('`values` mirrors the first published line, guarded by `check:scores`) · **D** needs a')
w('school division (`needsDivisions`).')
w()
w('**A row a school\'s grades cannot have is never N/A** (plan `k8compare`, user 2026-12-06).')
w('A row that needs a division carries `needsDivisions` (`lower`, `middle`, `upper`; today only')
w('the six tuition rows). A school that lacks one has a `null` cell with no sub-line and no')
w('qual, and Compare renders it **"Ends at grade 8"** (no `upper`: `hasHighSchool: false`) or')
w('**"Starts at grade 9"** (no `lower`/`middle`: `hasLowerGrades: false`), both in')
w('`src/data/brands.ts`, through `missingDivisions` in `src/lib/manifest.ts`. N/A would tell a')
w('parent the figure is not researched yet. A new school that ends at 8 or starts at 9 sets')
w('the brand flag; `check:tuition` holds both flags to the school\'s tuition bands.')
w()
const vmByTopic = new Map()
for (const vm of VALUE_METRICS) {
  if (!vmByTopic.has(vm.topic)) vmByTopic.set(vm.topic, [])
  vmByTopic.get(vm.topic).push(vm)
}
for (const t of orderTopicSlugs([...vmByTopic.keys()])) {
  w(`### ${esc(topicName.get(t) ?? t)} \`${t}\``)
  w()
  w('| Row key | Label | Coverage | Flags |')
  w('|---|---|--:|---|')
  for (const vm of vmByTopic.get(t)) {
    const have = schools.filter((s) => vm.values?.[s.slug] != null).length
    const flags = [
      vm.lowerIsBetter ? '↓' : '',
      vm.noLead ? '–' : '',
      vm.quals ? 'Q' : '',
      vm.compareOnly ? 'C' : '',
      vm.subs ? 'sub' : '',
      vm.scores ? 'S' : '',
      vm.needsDivisions ? 'D' : '',
    ].filter(Boolean).join(' ')
    w(`| \`${vm.key}\` | ${esc(vm.label)} | ${have}/${schools.length} | ${flags || ''} |`)
  }
  w()
}
w(`**Total:** ${VALUE_METRICS.length} Compare rows across ${vmByTopic.size} research areas.`)
w()
w('<details><summary>ValueMetric shape</summary>')
w()
const vmSrc = read('../src/data/metricValues.ts')
for (const tn of ['ValueMetric', 'CellQual']) {
  const fields = typeFields(vmSrc, tn)
  if (!fields) continue
  w(`**\`${tn}\`**`)
  w()
  w('| Field | Type | Required |')
  w('|---|---|---|')
  for (const f of fields) w(`| \`${f.name}\` | \`${esc(tidyType(f.type))}\` | ${f.optional ? '' : 'yes'} |`)
  w()
}
w('</details>')
w()

// ---- 4b. computed compare groups
{
  const { loadComparableOffered } = await import('./check_sports_matrix.mjs')
  const { buildSportsMatrix } = await import('../src/lib/sportsMatrix.ts')
  const { slugs, offered } = await loadComparableOffered()
  const sm = buildSportsMatrix(offered)
  w('### Computed Compare groups')
  w()
  w('Rows rendered on Compare that are **not** in `VALUE_METRICS`. They are computed at render')
  w('from data a structured card already holds, so they cannot drift from the school pages.')
  w('They have no overlay entries, no school-page stat tiles, and **no effect on')
  w('`coverage:floor`** or the Compare-row totals above.')
  w()
  w(`**Sports offered** (Sports topic, \`src/lib/sportsMatrix.ts\` → \`CompareSportsRows.tsx\`):`)
  w(`${sm.rows.length} rows, one per sport recorded for any of the ${slugs.length} comparable schools,`)
  w("computed from each school's `offered.seasons[].sports[]`. A cell is Yes (with its V / JV / MS")
  w('levels and B / G / Co-ed only where the school states the gender), No, or N/A (no `offered`).')
  w()
  w('| Sport key | Schools | Seasons |')
  w('|---|--:|---|')
  for (const r of sm.rows) w(`| \`${r.key}\` | ${r.count}/${slugs.length} | ${r.seasons.join(' · ')} |`)
  w()
  w('**Rule for a new school:** every raw sport name on its Sports Offered card must be in')
  w('`SPORT_ALIASES` (`src/lib/sportsMatrix.ts`), or the sport silently drops from Compare —')
  w('`npm run check:sportsmatrix` (chained into the build) fails on it. A genuinely new sport')
  w('also needs a `SportKey` and a `sports.cup.sport_<key>` key in all 10 locale catalogs (the')
  w("vocabulary is shared with the Wells Fargo Cup card). Gender is never inferred: an entry")
  w('without "(Boys)" / "(Girls)" / "(B & G)" / "(Co-ed)" gets no letter.')
  w()

  // The four "offered" matrices (plan `comparerows`, 2026-11-07), built exactly
  // as the components build them, through the checker's loader.
  const { loadComparableMatrices } = await import('./check_compare_matrices.mjs')
  const mx = await loadComparableMatrices()
  // The summer matrix also holds the PreK-8 schools that research Summer
  // Programs (plan `k8compare`), so it is counted over its own schools.
  const count = (rows, total) => rows.map((r) => `${r.count}/${total}`)
  const rowTable = (rows, label, total = mx.slugs.length) => {
    w(`| ${label} | Schools |`)
    w('|---|--:|')
    rows.forEach((r, i) => w(`| \`${r.key}\` | ${count(rows, total)[i]} |`))
    w()
  }
  w('**The four "offered" matrices** (`src/components/CompareMatrixRows.tsx` and one thin')
  w('component per topic) share one renderer and one rule set: a cell is **Yes**, **Not listed**')
  w('or **N/A**, never "No", because each source is a curated list or a school\'s own taxonomy,')
  w('not a roster. The Arts and Course Offerings add **LS · MS · US** division chips, shown only')
  w("where the school's own text names the item for that division. `npm run check:matrices`")
  w('(chained into the build) fails on an unmapped raw string, a broken arts cite, a missing')
  w('`en.json` label or a summer override naming a camp the catalog lacks.')
  w()
  w(`**Arts offered** (The Arts topic, \`src/lib/artsMatrix.ts\` → \`CompareArtsRows.tsx\`): ${mx.arts.matrix.groups.reduce((n, g) => n + g.rows.length, 0)} rows`)
  w('in three bands. **Every Yes is a typed claim** in `src/data/artsMatrix.ts` whose value is a')
  w("verbatim fragment of that school's `src/data/artsPrograms/<slug>.ts` or an exact course title in")
  w("that division of `courseOfferings.ts`, because the arts modules are prose and ensemble names, not")
  w('a roster — a derived "No" would say Hickory Grove teaches no painting. The check asserts every')
  w('fragment is still a substring of the file and every course title still exists. A division the')
  w('school publishes nothing for (`ARTS_UNKNOWN_DIVISIONS`) gets no chips and says so in the tooltip.')
  w()
  for (const g of mx.arts.matrix.groups) rowTable(g.rows, `Arts row (${g.key})`)
  w(`**Subjects by division** and **World languages** (Course Offerings topic, \`src/lib/courseMatrix.ts\` →`)
  w(`\`CompareCourseRows.tsx\`): ${mx.courses.matrix.subjects.length} subject rows and ${mx.courses.matrix.languages.length} language rows. Department names map through`)
  w('`DEPARTMENT_ALIASES` (name → rows, or null for a bundle such as `Core Academics` or `Specials`,')
  w('whose course titles are then matched through `TITLE_ALIASES`; an unmatched title is reported,')
  w('never guessed). Languages match course titles inside language and bundle departments only. A')
  w('division with `notPublished` adds a line to every tooltip, so an absent chip reads as "not named".')
  w()
  rowTable(mx.courses.matrix.subjects, 'Subject row')
  rowTable(mx.courses.matrix.languages, 'Language row')
  w(`**Club categories** (Student Clubs topic, \`src/lib/clubsMatrix.ts\` → \`CompareClubsRows.tsx\`):`)
  w(`${mx.clubs.matrix.rows.length} rows. Each school's \`categories[].full\` label maps through \`CLUB_CATEGORY_ALIASES\` to one or`)
  w("more rows; a Yes shows the school's own label(s) beneath, localized by category index. No club")
  w('counts (a label mapping to two rows cannot attribute its clubs; `us-organizations` carries totals).')
  w()
  rowTable(mx.clubs.matrix.rows, 'Club row')
  w(`**Camp categories** (Summer Programs topic, \`src/lib/summerMatrix.ts\` → \`CompareSummerRows.tsx\`):`)
  w(`${mx.summer.matrix.rows.length} rows. Each school's \`catalog.categoryFilters[].label\` maps through \`SUMMER_CATEGORY_ALIASES\``)
  w('(generic buckets → null); a row a school\'s filters do not carry but a named camp plainly is comes from')
  w('`SUMMER_OVERRIDES`, a camp name per row that the check asserts exists. Every tooltip ends with the')
  w("catalog's `intro`, where the archive / sports-only caveats live. A school with no summer module is N/A.")
  w('The PreK-8 schools that hold Summer Programs have columns here too (plan `k8compare`), so its')
  w('counts are over the high schools plus those schools.')
  w()
  rowTable(mx.summer.matrix.rows, 'Camp row', mx.summerSlugs.length)
  w('**Rule for a new school:** every department name, club category label and summer filter label')
  w('must be in its alias table or `check:matrices` fails; its arts claims are typed into')
  w('`src/data/artsMatrix.ts` with a verbatim cite each. A genuinely new row needs a key in the')
  w('builder and a `compare.<part>.row_<key>` label in all 10 locale catalogs.')
  w()
}

// ---- 5. standalone
w('## 5. Standalone layers')
w()
w('Data that does not fit the topic-card pattern — catalogs, reports, and page chrome.')
w()
for (const s of STANDALONE) {
  if (!s.fields) continue
  w(`### ${esc(s.title)}`)
  w()
  w(`\`src/data/${s.file}\` · root type \`${s.root}\``)
  w()
  w(s.note)
  w()
  w('| Field | Type | Required |')
  w('|---|---|---|')
  for (const f of s.fields) w(`| \`${f.name}\` | \`${esc(tidyType(f.type))}\` | ${f.optional ? '' : 'yes'} |`)
  w()
  if (s.file === 'courseOfferings.ts') {
    // Standing rule set 2026-08-17, after Covenant Day shipped High-School-only
    // for months because a plain page fetch of its JK-8 academics pages returned
    // tile titles and zero course text. The rule lives here because this doc is
    // what /add-school and a new-school build read first.
    w('**A division absent because research could not RETRIEVE it is not the same as a')
    w('division the school does not PUBLISH — and the two are indistinguishable from a plain')
    w('page fetch.** Modern school sites (Finalsite especially) render curriculum as click-to-')
    w('open tiles whose bodies are fetched separately and are **not in the page HTML**, so')
    w('`curl` of an academics page returns tile *titles* and no course text at all. Covenant')
    w('Day shipped a High-School-only card for exactly this reason, with a code comment')
    w('asserting the absence was by design. Before writing `notPublished` — or omitting a')
    w('division — fetch the tile bodies (for Finalsite:')
    w('`/fs/elements/<element_id>?is_popup=true&post_id=<post_id>&show_post=true`) and record')
    w('the element/post ids in `source-material/` so the data is refreshable. A confirmed')
    w('absence must come from a retrieval that could have succeeded.')
    w()
    w('**Division ORDER is load-bearing and append-only for an existing school.** Locale')
    w('overlays key on index paths (`<slug>:divisions[0].departments[2].courses[5].title`) and')
    w('`SchoolDetail` renders `divisions` in array order with no sort, so inserting a division')
    w('at the front shifts every existing path and silently orphans that school\'s overlay')
    w('entries in every locale — the runtime falls back to English with no error and no')
    w('coverage change. Append new divisions at the END (Covenant Day and Carmel Christian')
    w('both ship High → Middle → Lower for this reason). Order only matters within a school;')
    w('a brand-new school is free to use grade order.')
    w()
    // Set 2026-11-05 (catholicprofile): Charlotte Catholic's guide was extracted
    // with a one-code header regex and shipped 195 courses for months; a re-census
    // by header found 199.
    w('**Census a curriculum guide by course HEADER, not by a one-code regex.** A regex')
    w('keyed on "title, then one course code" silently misses a header carrying two codes')
    w('(`508, 509`; `953/954`), a code printed on the title line with a single space, and a')
    w('header the PDF text layer printed with its spaces dropped')
    w('(`DualEnrollment:ArtAppreciation CPCCART111`). It also truncates a title that wraps')
    w('onto a second line (`Advanced Placement Spanish V:` for *… V: Language and Culture*).')
    w('Charlotte Catholic shipped 195 courses and 24 AP until a re-census found 199 and 26.')
    w('Count each header as one entry even when it has two codes, rejoin wrapped titles, and')
    w('cross-check the total against the guide\'s own department lists.')
    w()
  }
  const others = s.types.filter((t) => t !== s.root)
  if (others.length) {
    w(`Supporting types: ${others.map((t) => `\`${t}\``).join(', ')}`)
    w()
  }
  for (const tn of s.types) {
    const vals = unionValues(s.src, tn)
    if (vals) w(`Allowed \`${tn}\` values: ${vals.map((v) => `\`${esc(v)}\``).join(', ')}`)
  }
  if (s.types.some((t) => unionValues(s.src, t))) w()
}

// Read Reviews (plan `readreviews`, 2026-11-25): a research area with no cards
// and no prose, only links out. Counts come from the live module.
{
  const { REVIEW_SITES, REVIEW_LINKS, SCHOOL_MAPS } = await import('../src/data/reviewSites.ts')
  const nLinks = Object.values(REVIEW_LINKS).reduce((n, l) => n + Object.keys(l).length, 0)
  w('### Review links (the Read Reviews area)')
  w()
  w('`src/data/reviewSites.ts` · `REVIEW_SITES`, `REVIEW_LINKS`, `REVIEW_AUDIENCE`, `SCHOOL_MAPS` · rendered by `src/components/ReadReviews.tsx`')
  w()
  w(`Read Reviews (slug \`read-reviews\`) is the last section on every school page. It holds`)
  w('no cards and no research prose: one box per review site, each opening **that school\'s own')
  w('page** on the site in a new tab, then a decorative Google map (Google\'s keyless embed,')
  w('mounted only when the section nears the viewport).')
  w()
  w('**It is never counted as a research area on the site** (user, 2026-12-31): every "N research')
  w('areas" figure (Home, the school page header, the meta descriptions) comes from')
  w('`researchAreaCount()` / `projectStats()` in `src/lib/manifest.ts`, which leave out Read')
  w('Reviews and School at a Glance (user, 2027-01-01), the two sections the side contents list')
  w('shows outside its "Research areas" label: School at a Glance above it, Read Reviews below')
  w('a line after it. The grid and totals in this document list every topic folder, so they')
  w('include both, and the `/add-school` area floor still counts School at a Glance.')
  w()
  w(`Sites: ${REVIEW_SITES.map((x) => x.name).join(', ')}. Today: ${nLinks} links across ${Object.keys(REVIEW_LINKS).length} schools, ${Object.keys(SCHOOL_MAPS).length} maps.`)
  w()
  w('- **Links only.** The page shows nothing from the sites but their names, and the repo')
  w('  stores no rating, grade, review text or reviewer name.')
  w('- **Text plates, not logos.** Each box shows the site\'s name in our own type on the')
  w('  school\'s own color. A logo file ships only with a `logoBasis` (the site\'s published')
  w('  terms allowing it, or the user\'s written permission).')
  w('- **Off Compare** (`COMPARE_DEFERRED_TOPICS`) and **out of the `/add-school` area floor**')
  w('  (`FLOOR_EXCLUDED_AREAS` in `scripts/coverage_floor.mjs`): every school gets it for free.')
  w('- **Each link is checked by name and city** (Niche and SchoolDigger in a browser,')
  w('  GreatSchools by fetch) and recorded in')
  w('  `source-material/read-reviews/<school>/`; a box with no verified URL is omitted.')
  w('  `npm run check:reviewlinks` (in the build) fails on a link missing from that record, a')
  w('  wrong host, a duplicate, or a logo with no basis.')
  w('- **Each box\'s subheading says who wrote its reviews** ("Reviews from parents", "…from')
  w('  parents and students", "…from students"): `REVIEW_AUDIENCE`, read from each site\'s own')
  w('  reviewer labels and recorded in the research file as `<site>: <audience>` with the')
  w('  counts by role. An alum counts as a student; teachers, staff and community members do')
  w('  not change the label; a SchoolDigger page with no reviews says "parents" (user,')
  w('  2026-11-25). `check:reviewlinks` fails on a link with no audience or an unrecorded one.')
  w()
}

// Latest News boards: fetched live, never stored, so this lists the wiring and
// not the articles. sources.ts imports its parsers without extensions, which plain
// Node cannot resolve, so the slugs are parsed out of source (as check:news does).
{
  const src = read('../src/lib/news/sources.ts')
  const start = src.indexOf('export const NEWS_SOURCES')
  const slugs = new Set(schools.map((x) => x.slug))
  const boards = start === -1 ? [] : src.slice(start).split(/\n(?=  (?:'[a-z0-9-]+'|[a-z0-9]+): \{\n)/).slice(1).map((b) => {
    const at = b.replace(/^\s*\/\/.*$/gm, '')
    return { slug: at.match(/^\s*'?([a-z0-9-]+)'?:/)?.[1], url: at.match(/\n\s*boardUrl:\s*'([^']+)'/)?.[1] }
  })
  const bad = boards.filter((b) => !slugs.has(b.slug) || !b.url)
  if (!boards.length || bad.length) {
    console.error(`error: could not read NEWS_SOURCES from sources.ts (${boards.length} boards, unreadable: ${bad.map((b) => b.slug).join(', ') || 'none'}) — has its shape changed?`)
    process.exit(2)
  }
  const bySlug = new Map(boards.map((b) => [b.slug, b.url]))
  const without = schools.filter((x) => !bySlug.has(x.slug))
  w('### Latest News boards')
  w()
  w('`src/lib/news/sources.ts` · `NEWS_SOURCES` · one parser per school in `src/lib/news/parsers/<slug>.ts` · relay allow-list `ALLOWED_HOSTS` in `workers/news-proxy/worker.js`')
  w()
  w("The Latest News section shows a school's own headlines, **fetched live** from its news")
  w('board when the page loads. It is not a research area: no headline is stored here, none is')
  w('ever translated, and it is not on Compare or in the `/add-school` area count. The research')
  w("folder `source-material/news/<school>/` records only the board's structure. A school with no")
  w('entry shows no section.')
  w()
  w('Added with `/add-school-news`, which asks the user for the board URL and redeploys the relay')
  w('with their Cloudflare token. `npm run check:news` (in the build) fails on a board whose host')
  w('the relay does not allow.')
  w()
  w(`**Schools with a board:** ${boards.length}/${schools.length}${without.length ? ` — absent: ${without.map((x) => `\`${x.slug}\``).join(', ')}` : ''}`)
  w()
  w('| School | Board read |')
  w('|---|---|')
  for (const x of schools) if (bySlug.has(x.slug)) w(`| \`${x.slug}\` | ${bySlug.get(x.slug)} |`)
  w()
}

// College homepage links: a lookup table with no root type, so STANDALONE's
// field table does not fit it.
{
  const { COLLEGE_URLS } = await import('../src/data/collegeUrls.ts')
  w('### College homepage links')
  w()
  w('`src/data/collegeUrls.ts` · `COLLEGE_URLS` · looked up with `urlFor(name)`')
  w()
  w(`The one list of college homepages: ${Object.keys(COLLEGE_URLS).length} names today. Every college on a Where Graduates Go`)
  w('list, and each university on the Top NC Public Universities card, links through it. A')
  w("school's own file carries only the name, never a URL.")
  w()
  w('- **Keys are the names as the school lists spell them**, so one college can have several rows.')
  w('- **A college with no row renders as plain text.** Never guess a URL to fill one.')
  w('- The companion record is `source-material/college-support/_shared/College Homepages 2026.md`;')
  w('  `npm run check:collegeurls` (in the build) keeps the two in step. It reports how many names')
  w('  have no link and does not fail on them.')
  w()
}

// The Start Here wizard (plan `startherewizard`). Everything here is read from its
// modules, so the doc cannot fall behind a question or a school's STEM row.
{
  const { CATEGORIES, QUESTIONS, TOPICS, questionsFor } = await import('../src/data/startWizard.ts')
  const { STEM_PROGRAMS } = await import('../src/data/stemPrograms.ts')
  const { WIZARD_CELLS } = await import('../src/lib/startSources.ts')
  const schoolsBySlug = Object.fromEntries(manifest.schools.map((s) => [s.slug, s.name]))
  w('### Start Here wizard')
  w()
  w('`src/data/startWizard.ts` (questions) · `src/data/stemPrograms.ts` (STEM counts) · `src/data/startDetails.ts` (what a Compare cell says only in its note) · `src/data/courseSubjects.ts` (the subjects each course list covers) · `src/lib/startFacts.ts`, `startSources.ts`, `startMatch.ts` (facts and matching) · `src/pages/StartHere.tsx`')
  w()
  w('A page at `/start/` that asks a parent multiple-choice questions and lists the schools')
  w(`to look at first: **${questionsFor('quick').length} questions in Quick, ${questionsFor('thorough').length} in Thorough**, in ${CATEGORIES.length} groups, rating ${TOPICS.length} topics.`)
  w('It holds no research of its own except the STEM counts and the subject claims, which cite the')
  w('course rows. **Every other fact is read from')
  w('data the app already shows**, and a school enters the wizard by being in the app.')
  w()
  w('**What a new school owes it**, beyond its normal cells and cards. `tsc -b` or')
  w('`npm run check:wizard` (in the build) fails until each is there:')
  w()
  w('| Fact | Where | Rule |')
  w('|---|---|---|')
  w('| `area`, `gradeSpan` | `src/data/brands.ts` | the part of the Charlotte area it is in; the youngest and oldest grade it teaches |')
  w('| `numbers` | `src/data/schoolGlance/<slug>.ts` | total students, and students per teacher: exact, or `perTeacherRange` when the school prints a range, `null` when it publishes none. `ratioOf` when the school counts faculty or instructors |')
  w('| `serves`, `onlyFor`, `halfDay` | the tuition bands in `src/data/financialAidReports.ts` | marks a TK, kindergarten or grade 5 price, a price only some families pay, and a half-day program. **The kindergarten mark decides what a kindergarten family is shown**: it is the price their tuition limit is held to, while grades 1 to 5 are held to the Lower School price. A school with one Lower School price for kindergarten too needs no mark. A price for kindergarten alone with no mark fails `check:wizard` |')
  w('| a details row | `src/data/startDetails.ts` | after-school hours for each age group, or `none` where the school\'s care does not cover it; `friday` for an earlier Friday close; `aidFrom` when aid starts only at kindergarten; `aidOf` when the share on aid is of families; `colleges` when the college list is where graduates enrolled; `oldCamps` when the only camp list is from a past summer; `feesIn` when the listed price includes required fees; `busFrom` for a bus known only from a fee list. Each restates a card or a Compare note, and `check:wizard` compares them |')
  w('| a STEM row | `src/data/stemPrograms.ts` | counts from `source-material/student-clubs/_stem/<slug>.md`: a robotics team, its STEM clubs, and its AP, IB and other college-level science, math and computer science courses. The school\'s own live pages only, and no student named |')
  w('| a subjects row | `src/data/courseSubjects.ts` | the different subjects taught in Lower, Middle and Upper School. Each cites a course row by its exact title, plus an exact quote from its description when the title does not name the subject. A subject counts once; a level (Honors, AP, IB) and a unit inside a course never do. `null` for a division the school does not teach or publishes no subject list for. Middle School rows that are not subjects (study hall, advisory) go in `NOT_COURSES` |')
  w('| `ncAdmissions` with `latestTerm` | `src/data/collegeSupportPrograms/<slug>.ts` | a high school\'s five-year applied and accepted counts at the six NC universities, which order the *NC public universities* list. Every school must end in the same fall term. A school without the card shows a gap chip |')
  w('| Compare cells | `src/data/metricValues.ts` | ' + WIZARD_CELLS.map((c) => `\`${c}\``).join(', ') + '. **A cell the wizard cannot read fails the build**: write a figure the way the other schools do |')
  w()
  w('A fact the app does not hold scores no points and shows as a dashed "not in our research')
  w('yet" chip, never as "does not offer". A topic about high school results does not count for or')
  w('against a school that ends at grade 8. The answers live only in the page\'s URL hash.')
  w()
  w('| School | Robotics | STEM clubs | College-level STEM courses | Read |')
  w('|---|---|---|---|---|')
  for (const [slug, s] of Object.entries(STEM_PROGRAMS)) {
    w(`| ${esc(schoolsBySlug[slug] ?? slug)} | ${s.robotics ? 'yes' : 'not found'} | ${s.clubs} | ${s.courses ?? 'ends at grade 8'} | ${s.asOf} |`)
  }
  w()
  w('Questions: ' + QUESTIONS.map((q) => `\`${q.id}\`${q.quick ? '' : ' (Thorough only)'}`).join(', ') + '.')
  w()
}

// New-content flags (plan `newflags`): the NEW tabs on school pages and the home
// page. Lists every registry entry with no live/expired status, so this doc
// stays deterministic; `npm run check:newcontent` reports which are live.
{
  const { NEW_CONTENT } = await import('../src/data/newContent.ts')
  const { NEW_FLAG_DAYS } = await import('../src/lib/newContent.ts')
  w('### New-content flags')
  w()
  w('`src/data/newContent.ts` · `NEW_CONTENT` · lookups in `src/lib/newContent.ts` · rendered by `src/components/NewFlag.tsx`')
  w()
  w('A NEW flag marks what was added recently in five places: a research area on a school')
  w('page (a tab on its header chip and a tag in the side contents list), a card inside an')
  w('area, a school card on the home page ("New school"), a cell in the home page\'s')
  w('"What you can compare" grid, and the home page\'s Start Here banner (kind `page`).')
  w('Every card of a new area is flagged with it (user,')
  w(`2026-12-19). Each flag shows for ${NEW_FLAG_DAYS} days from its entry's \`addedOn\`, the UTC`)
  w('date of the merge commit on `main` (day 1), and disappears in the visitor\'s browser')
  w('from 00:00 UTC on day 31 with no redeploy. The pre-render and the design capture')
  w('suppress every flag, so no static page or design file carries one.')
  w()
  w(`Entries today: ${NEW_CONTENT.length}. \`npm run check:newcontent\` (in the build) fails on a bad`)
  w('date, an unknown school, an area the school does not hold, a card key that is not')
  w('that area\'s, a Compare cell that does not exist, or a duplicate; it lists expired')
  w('entries as safe to delete and suggests school, area and Compare-cell entries for')
  w('additions that have none (never a card entry: add those by hand).')
  w()
  w('| Kind | School | Area | Card or page | addedOn |')
  w('|---|---|---|---|---|')
  for (const e of NEW_CONTENT) {
    w(`| ${e.kind}${e.show === false ? ' (not shown)' : ''} | ${e.school ? '`' + e.school + '`' : '—'} | ${e.area ? '`' + e.area + '`' : '—'} | ${e.card || e.page ? '`' + (e.card ?? e.page) + '`' : '—'} | ${e.addedOn} |`)
  }
  w()
}

// ---- 6. how to extend
w('## 6. Adding to the schema')
w()
w('What to touch when the data grows. The UX-approval gate in `CLAUDE.md` applies to')
w('everything in the second column that adds a card, section, row, or research area.')
w()
w('| You are adding | Touch | Approval needed |')
w('|---|---|---|')
w('| A **school** | drop files in `source-material/<topic>/<school>/`, re-ingest, then the hand-kept layers `/add-school` lists | no — automatic everywhere |')
w('| **Documents** for an existing school × area | `source-material/…`, re-ingest | no |')
w('| A **subtopic phrasing** onto an existing card | a `RULES` entry in `src/lib/metrics.ts` | no — this is the preferred fix |')
w('| A **new prose card** | a new `RULES` key + `SECTION_ORDER` | **yes** — it is a new card |')
w('| A **new research area** | `RULES[topic]`, `TOPIC_ORDER`, `LOCALES`/routes | **yes** — new section on every page |')
w('| A **Compare row** | `VALUE_METRICS` in `src/data/metricValues.ts` | **yes** — new row |')
w('| A **structured card** | the topic\'s root type + `*_CARDS` registry | **yes** — new card |')
w('| A **school\'s structured data** | `src/data/<dir>/<slug>.ts` | no — backfilling an existing card |')
w('| A school\'s **review links** (Read Reviews) | `REVIEW_LINKS`, `REVIEW_AUDIENCE` (and `SCHOOL_MAPS`) in `src/data/reviewSites.ts`, plus `source-material/read-reviews/<school>/` recording each link and its reviewer roles, checked by name and city (Niche and SchoolDigger in a browser, GreatSchools by fetch) | no — every new school needs them; `npm run check:reviewlinks` |')
w('| A **school**, a **research area for a school**, a **card** in an area the school already has, or a **Compare cell** — its NEW flag | a `NEW_CONTENT` entry in `src/data/newContent.ts` dated the UTC date of the merge (cards of a new area need none: they are flagged with it) | no — `npm run check:newcontent` suggests missing school, area and Compare-cell entries on every build (never a card entry: add those by hand) |')
w('| A school\'s **Start Here wizard** facts | `area` and `gradeSpan` in `src/data/brands.ts`, `numbers` in its School at a Glance file, the TK, kindergarten, grade 5 and half-day markers on its tuition bands, a row in `src/data/startDetails.ts`, a row in `src/data/courseSubjects.ts`, and a STEM row with its record in `source-material/student-clubs/_stem/` (§5, *Start Here wizard*) | no — `tsc -b` and `npm run check:wizard` fail without them |')
w('| A school\'s **Latest News** board | `NEWS_SOURCES` in `src/lib/news/sources.ts`, a parser, and the relay\'s `ALLOWED_HOSTS`, through `/add-school-news` | no — but the board URL and the Cloudflare token come from the user |')
w('| A school\'s **acceptance list** (College Support) | `outcomes.colleges` (name + cats only); ranks resolve from the master `src/data/collegeRankings.ts` | no — but every ranked college needs a row in the master (see §3, `npm run check:ranks`) |')
w()
w('After any of these, run `npm run schema` to refresh this doc (and `npm run check:metrics`,')
w('which catches unmatched subtopics and Compare gaps; `npm run check:ranks` guards the')
w('acceptance-list rank labels and is chained into the build).')
w()
w('### Research notes a parent should never see')
w()
w('Rendered text speaks to parents about the **school**. Anything about **our research**')
w('belongs to the developer and renders on the dev server only (user, 2026-11-05):')
w()
w('- **Dev-only**: what our searches returned, what we could not open, confirm or recover,')
w('  how two of the school\'s figures were reconciled, how a figure was derived, which field')
w('  or marker we set, and why we left something out. Put it in a `kind: \'verify\'` flag')
w('  (College Support, High School Placement, After School, Summer), which')
w('  `visibleFlags()` in `src/lib/toVerify.ts` drops in production, or in `toVerify` on a')
w('  Sports cell. Never write it into prose, a note or a deep-dive box, which have no dev filter.')
w('- **Parent-facing**: what the school does not publish, a figure that is old or estimated,')
w('  a source that is third-party. These keep `gap` / `stale` / `estimate`, because a parent')
w('  reading the figure needs them.')
w('- **Never point prose at a dev-only marker.** "Marked TO VERIFY above" reads as nonsense in')
w('  production, where the marker is hidden.')
w()
w('### Keeping this doc honest')
w()
w('- `npm run schema` — regenerate.')
w('- `npm run check:schema` — fail if it drifted. Chained into `npm run build`.')
w('- The generator reads live modules, so it cannot describe a card that no longer exists.')
w()

/* ------------------------------------------------- 7. the K-8 school shape -- */
// Derived live: which schools are K-8 comes from `hasHighSchool: false` in
// brands.ts, and the per-card figures from each school's own data file. The
// RULES below are judgment, settled with the user while building Trinity
// Episcopal (2026-09-16/17), and are what /add-school needs before it starts.
{
  const brandsSrc = read('../src/data/brands.ts')
  // Each brand block is `'<slug>': { … }`; a K-8 school carries hasHighSchool: false.
  const k8 = []
  for (const m of brandsSrc.matchAll(/'([a-z0-9-]+)':\s*\{([\s\S]*?)\n  \}/g)) {
    if (/hasHighSchool:\s*false/.test(m[2])) k8.push(m[1])
  }

  w('## 7. The K-8 school shape')
  w()
  w('A school that ends at 8th grade does NOT get a thinner version of the K-12 page —')
  w('it gets a different one. This section is what `/add-school` needs before it assesses')
  w('a K-8 candidate, so that the areas and cards a K-8 school cannot have are never')
  w('counted as gaps in its coverage.')
  w()
  w('**The flag is `hasHighSchool: false`** in `src/data/brands.ts`. It drives the')
  w('Compare exclusion (`comparableSchools` in `src/lib/manifest.ts`) and, through it,')
  w('the Compare topic list (`comparableTopics`, same file; it also drops the editorially')
  w('deferred `COMPARE_DEFERRED_TOPICS`, today Read Reviews, School at a Glance and')
  w('Transportation & Carpool) — and nothing else')
  w('automatically. Every rule below is a research and authoring decision.')
  w()
  w('**One widening:** on a topic in `COMPARE_K8_TOPICS` (Faith & Spiritual Life, plan')
  w('`faithcompare`; Summer Programs, After School and Financial Aid & Tuition, plan')
  w('`k8compare`, user 2026-12-06; Admissions, plan `admissionscompare`, 2026-12-08) a K-8')
  w('school that holds the area is a Compare column, and on')
  w('no other topic (`compareSchoolsFor` in `src/lib/manifest.ts`). Those rows (chapel, camps,')
  w('after-school care, tuition, aid, deadlines and tests) have meaning for a K-8 school. It is')
  w('offered in the picker but is not in the default selection, except on Faith, which opens on')
  w('its holders (`COMPARE_HOLDER_DEFAULT_TOPICS`; Learning Support opens on its holders too, all')
  w('high schools). Its own page shows a "Compare on …" button on each of these topics it holds,')
  w('opening the six default schools plus itself (on Faith, that topic\'s own default).')
  w()
  w('**A K-8 school holding Summer, After School or Financial Aid fills those rows** in')
  w('`src/data/metricValues.ts`, the same as any school (the values also become its stat tiles).')
  w('Its four tuition rows that need grades 9-12 (`tuition-upper`, `run-prek12`, `run-ms12`,')
  w('`run-912`) stay `null` and render **"Ends at grade 8"** (`needsDivisions`, §4), and it')
  w('gets a `GRADE_BANDS` entry in `scripts/check_tuition_rows.mjs`. **None of these cells counts')
  w('toward the `/add-school` floor:** a K-8 candidate is still gated on areas alone.')
  w()
  w('**A K-8 school that holds the Admissions area owes its nineteen Admissions cells** (plan')
  w('`admissionscompare`), from its own pages; one without the area is never a column and owes')
  w('none. Its 9th-grade, visit, interview and recommendation rows stay `null` and render "Ends')
  w('at grade 8", and its TK rows render "No TK" if it starts at kindergarten (`hasTk: false`).')
  w('`npm run check:admrows` fails the build until they exist.')
  w()
  w(k8.length
    ? `**K-8 schools today (${k8.length}):** ${k8.map((x) => `\`${x}\``).join(', ')}`
    : '**No K-8 school currently ships.**')
  w()
  w('**Every school, K-8 included, gets School at a Glance through `/add-school`** (plan')
  w('`addschoolglanceccd`, 2026-12-14). A school\'s size, faculty, accreditation, finances and')
  w('history do not depend on the grades it serves, so the area counts toward a K-8 school\'s')
  w('area floor like any other.')
  w()
  w('**Any school, K-8 included, can hold Transportation & Carpool** (plan `transportccd`,')
  w('2026-12-23), but the floor does not count it: a school may publish nothing on getting to')
  w('school. Its own skill, `/transportation-and-carpool`, adds it later, never `/add-school`.')
  w()
  w('### What changes, and why')
  w()
  // Card counts come from the live registries, so a renamed or added card
  // cannot leave this table quietly wrong.
  const nCards = (topic) => (STRUCTURED.find((x) => x.topic === topic)?.cards ?? []).length
  const K8_SPORTS_DROPPED = ['cup', 'pipeline', 'honors', 'facilities', 'national']
  const sportsAll = nCards('sports')
  w('| Layer | K-12 school | K-8 school |')
  w('|---|---|---|')
  w(`| Research areas | up to ${topics.length - 1} of ${topics.length}, or ${topics.length - 2} for a school that is not faith-based (only a faith-based school holds Faith & Spiritual Life) | **up to ${topics.length - 1} of ${topics.length}, or ${topics.length - 2} if not faith-based** — the same ceiling, but College Support swaps for High School Placement |`)
  w('| Compare page | a column | **excluded**, with five exceptions — no button, no column and no `metricValues.ts` rows on every topic but Faith & Spiritual Life, Summer Programs, After School, Financial Aid & Tuition and Admissions (`COMPARE_K8_TOPICS`), where a K-8 school that holds the area is a column with its own button and cells (plans `faithcompare`, `k8compare`, `admissionscompare`) |')
  w('| Compare topics | every area it researches | an area held **only** by K-8 schools (today High School Placement) gets **no Compare topic pill and no home "What you can compare" cell** — derived by `comparableTopics` in `src/lib/manifest.ts`, never a hardcoded slug. Read Reviews, School at a Glance and Transportation & Carpool are likewise off Compare for every school, but as an editorial deferral (`COMPARE_DEFERRED_TOPICS`; International Travel left the list when it joined Compare 2026-10-26, Faith & Spiritual Life on 2026-11-30, Learning Support on 2026-12-07), not a data absence. A K-8 school that holds Faith & Spiritual Life, Summer Programs, After School, Financial Aid & Tuition or Admissions **is** a column on that topic |')
  w(`| Sports cards | up to ${sportsAll} | **up to ${sportsAll - K8_SPORTS_DROPPED.length}** — the ${K8_SPORTS_DROPPED.length} college-bound ones do not apply |`)
  w(`| College Support | ${nCards('college-support')} cards | **none** |`)
  w(`| High School Placement | none | **up to ${nCards('high-school-placement')} cards** |`)
  w()
  w('### ⛔ No college card on a K-8 school — settled, not deferred')
  w()
  w('A K-8 school may publish an impressive college list: Trinity names 160 institutions')
  w('across the Classes of 2004-2022, including Harvard, Stanford, MIT and Duke, plus two')
  w('Morehead-Cain Scholars. **It still gets no college card** (user, 2026-09-16).')
  w()
  w('Those alumni reached those colleges after four years at a DIFFERENT high school.')
  w('Crediting the K-8 school with that outcome is the same error as reading a cumulative')
  w('placement split as a per-class rate. The list stays in `source-material/` and renders')
  w('nowhere. Do not re-raise this as a fifth High School Placement card.')
  w()
  w(`### Sports — the ${K8_SPORTS_DROPPED.length} cards that do not apply`)
  w()
  w(`${K8_SPORTS_DROPPED.map((k) => `\`${k}\``).join(', ')} are college-recruiting and`)
  w('state-championship surfaces. A middle-school programme has no analogue, so their')
  w('absence is **a property of the school, not a research gap**. `record` needs its own')
  w('judgment: the `TitleResult` vocabulary is NCISAA STATE titles, so marking a')
  w('middle-school conference championship `STATE` prints a false claim in ten locales —')
  w('carry such results as prose on `offered`/`coaching` instead.')
  w()
  w('### High School Placement — four cards, and when to drop one')
  w()
  w('`outcomes` · `placement` · `destinations` · `verdict`. The area is the K-8 analogue')
  w('of College Support and reuses its verdict treatment unchanged.')
  w()
  w('Two traps, both hit on the first occupant:')
  w()
  w('- **`PlacementClass` requires `acceptedPct` + `acceptedCount`**, rendered under a')
  w('  chrome header reading "Accepted to a top-two choice" in all ten locales. A school')
  w('  that publishes no such figure must leave `classes: []` rather than substitute a')
  w('  different rate — otherwise the page states something false in ten languages.')
  w('- **A cumulative split is not a per-class rate.** Trinity\'s 31/57/12 is across 1,060')
  w('  graduates since 2004. Label it that way or omit it.')
  w()
  w('**A school with BOTH `outcomes` and `destinations` shows them as ONE card** (user,')
  w('2026-10-19): the destination index renders inside Where Graduates Go and the separate')
  w('Where They Land card is dropped — `hspCardsFor()` in `src/data/highSchoolPlacement.ts`.')
  w('A school with only one of the two (Trinity) is unchanged. So such a school shows three')
  w('cards, not four.')
  w()
  w('**`destinations.classTallies`** carries per-class destination counts where the school')
  w('publishes a NAMED list for each class (Charlotte Prep, 2023–2026). It adds a class')
  w('picker above the filter chips. "All alumni" shows the cumulative list as published,')
  w('and a class reshapes the same list, in the same categories and with the same ranks,')
  w('to that class\'s schools, with the graduate count to the left of each row and a')
  w('legend line explaining it. The count is ours, from the names. Every tally name must')
  w('appear in `categories`. Normalise names to the master\'s canonical spelling, and keep')
  w('the exact spellings in source-material. Where tallies are present, the ACCEPTANCE ≠')
  w('MATRICULATION caveat is dropped, because those lists ARE matriculation. Check any')
  w('"most graduates" headline against EVERY class: two of Charlotte Prep\'s four classes')
  w('were ties at the top.')
  w()
  w('### Destination metadata lives in one master')
  w()
  w('Every high school named on a placement list resolves its homepage, kind and rank')
  w('from `src/data/highSchools.ts` via `highSchoolFor(name)`. Per-school placement files')
  w('carry only `{ name, slug? }` — never an inline url or rank.')
  w()
  w('Rank labels are stored WHOLE because four scales share one column')
  w('(`Charlotte Private K-12 Niche Rank #5`, `US News National HS Rank #475`, …): a bare')
  w('`#5` beside a bare `#475` reads as one ranking. The card groups destinations by the')
  w('master\'s `kind`, which is what each institution ACTUALLY is — not always how the')
  w('listing school files it.')
  w()
  // What the first occupant ACTUALLY shipped, read from its own data files.
  // This is the realistic target for the next K-8 school — the registries above
  // say what is POSSIBLE, and the gap between the two is the point.
  if (k8.length) {
    w('### What the first occupant actually shipped')
    w()
    w('Registry counts above are what a card set CAN hold. This is what a real K-8')
    w('school filled, and it is the more useful benchmark — a K-8 page is legitimately')
    w('sparser in the college-facing areas and no thinner anywhere else.')
    w()
    w('| Area | Cards shipped | Of possible |')
    w('|---|---|--:|')
    for (const st of STRUCTURED) {
      const f = `../src/data/${st.dir}/${k8[0]}.ts`
      let shipped = []
      try {
        const body = read(f)
        const i = body.indexOf('= {')
        if (i > 0) shipped = [...body.slice(i).matchAll(/^  (\w+): \{/gm)].map((m) => m[1])
      } catch { /* no file for this area — the school does not carry it */ }
      // Count only registry cards. A module can hold other top-level objects
      // (Faith & Spiritual Life's `colors` and `lead`), which are not cards and
      // would otherwise read as "12/11" (plan tesfaithlife).
      const cardKeys = new Set((st.cards ?? []).map((c) => c.key))
      if (cardKeys.size) shipped = shipped.filter((k) => cardKeys.has(k))
      const possible = (st.cards ?? []).length
      const cell = shipped.length
        ? shipped.map((k) => `\`${k}\``).join(', ')
        : '—'
      w(`| ${st.topic} | ${cell} | ${shipped.length}/${possible} |`)
    }
    w()
    w(`Read from \`${k8[0]}\`'s own data files, so it tracks the real page rather than a`)
    w('plan. An area at 0 is not necessarily a failure — College Support is 0 by design.')
    w()
  }

  w('### What a K-8 page does NOT need approval for')
  w()
  w('Adding a K-8 school is covered by the §6 "A **school**" row — automatic everywhere.')
  w('The shape itself (the area, the Compare exclusion, the dropped Sports cards) was')
  w('approved 2026-09-15 and the fourth destination category on 2026-09-17. Material that')
  w('fits **no existing card** is still a new card and still needs approval.')
  w()
}


const body = L.join('\n')

/* -------------------------------------------------------------------- write -- */

const existing = existsSync(path(OUT)) ? read(OUT) : null

if (CHECK) {
  if (existing === body) {
    console.log('check:schema — .claude/docs/DATA-SCHEMA.md is up to date.')
    process.exit(0)
  }
  console.error('check:schema — .claude/docs/DATA-SCHEMA.md is OUT OF DATE.\n')
  console.error(existing === null
    ? '  The file is missing.'
    : '  The data layers have changed since it was last generated.')
  console.error('\n  Fix: npm run schema\n')
  process.exit(1)
}

writeFileSync(path(OUT), body)
console.log(`wrote .claude/docs/DATA-SCHEMA.md — ${schools.length} schools, ${topics.length} research areas, ` +
  `${STRUCTURED.reduce((n, s) => n + s.cards.length, 0)} structured cards, ${VALUE_METRICS.length} Compare rows.`)
