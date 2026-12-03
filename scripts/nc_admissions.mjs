#!/usr/bin/env node
/**
 * nc_admissions — the ONE place the "Admission Rates at the Top NC Public
 * Universities" card (College Support, `ncAdmissions`) and its six Compare rows
 * are computed from the committed source-material records.
 *
 *   node scripts/nc_admissions.mjs            --check  (default; `npm run check:ncsource`, in the build)
 *   node scripts/nc_admissions.mjs --report            (old card value → derived value, per school)
 *   node scripts/nc_admissions.mjs --write             (rewrite the card blocks, the six rows, each record's Derived figures)
 *     [--school <slug>]   limit any mode to one school
 *     [--root <dir>]      run against a copy of the repo (the round-trip test)
 *
 * WHY THIS EXISTS (plan `ncrefresh`, 2026-12-01). The card holds ~400 figures
 * across 11 schools and ~90 sentences built from them, all typed by hand. A
 * yearly refresh (the UNC System dashboard publishes a new fall term each
 * autumn) meant hand-computing every one, and nothing checked the card against
 * its source: a mistyped count passed every gate as long as the Compare row
 * repeated it (check:ncrows only holds the rows to the card). Now:
 *
 *   - NO HAND ARITHMETIC, EVER. Every figure and every templated sentence is
 *     derived here from `source-material/college-support/<slug>/<School> -
 *     College Support - UNC System Admissions.md`, the same reasoning as
 *     "computed figures are never typed" on the Wells Fargo Cup card.
 *   - --check compares BYTE FOR BYTE, prose included. A hand edit to a
 *     templated sentence therefore fails the build, on purpose: a wording
 *     change goes into the template below, which moves all 11 schools at once.
 *     Fields outside the templates (`flags`, `ledgerTitle`, the other cards,
 *     each note's institutional prefix) are not checked.
 *
 * THE ROUNDING TRAP. A Compare cell is Math.round(100 * accepted / applied)
 * from the COUNTS, never the card's one-decimal `rate` re-rounded: Covenant Day
 * at UNC Charlotte is 17 / 19 = 89.47%, shown 89.5%, which re-rounds to a
 * wrong 90. The one-decimal rates round half-up in integer arithmetic, so no
 * float ever decides a digit.
 *
 * POOLED, NOT MEAN. The five-year figure is sum(admitted) / sum(applied) over
 * the five calendar terms Fall T−4 … Fall T (below), `—` (not published) cells
 * excluded rather than counted as zero. The mean of five annual rates would weight a 6-applicant year the
 * same as a 60-applicant one.
 *
 * ENROLLED, A COUNT ONLY (plan `ncenrolled`, 2026-12-03). Each university
 * carries `enrolled` (the latest term's Enrolled cell, `—` when the dashboard
 * leaves it blank, never `0`) and `fiveYearEnrolled` (the sum of the published
 * Enrolled cells over the same terms the pooled rate counts; a `—` adds nothing;
 * `—` when every cell in the window is `—`). On the dashboard a blank
 * Enrolled cell is no enrolled students: its own yield row reads 0.0% there
 * (Charlotte Catholic record, ## Method). No yield percent is derived: the
 * cells are too small. `enrolled` is written AFTER `ratePct`, never between
 * `accepted` and `rate`, because check:ncsuper's block regex expects `rate:`
 * straight after `accepted:`.
 *
 * FIVE CALENDAR TERMS, NOT FIVE COLUMNS. The window is Fall T−4 … Fall T, the
 * span the card's labels name ("Fall 2021–2025"). Where the dashboard skips a
 * term column for a pair (no applicants that fall), the window simply holds
 * fewer terms; it never reaches back past T−4 to make up five. The shipped
 * cards got this wrong at two pairs (Davidson Day and Covenant Day × UNC
 * Greensboro pooled Fall 2017 / Fall 2020), found by this check on its first
 * run and corrected in the same PR (user decision 2026-12-01).
 *
 * THE SUBHEAD FORM. "Lo" is the lowest latest-term rate (ties → the larger
 * applicant pool, the check:ncsuper rule) and "Ru" the next lowest. The gap is
 * measured on UNROUNDED rates:
 *     gap <  3 points → "… just below <Ru>’s <rate>. The other four ran a–b%."
 *     gap < 10 points → "… a little below <Ru>’s <rate>. The other four ran a–b%."
 *     otherwise       → "… against far higher rates at the less-selective universities."
 *                         when Lo is UNC-Chapel Hill, else
 *                         "… against higher rates at the other five universities."
 * The second far form exists because "the less-selective universities" files
 * UNC-Chapel Hill among them whenever another campus is the hard one (Fall 2026:
 * five cards, Latin's 42.9% beside NC State's 32.1%; review, plan nc2026). It
 * needs five other campuses with a rate, or it is refused as a wording decision.
 * Calibrated 2026-12-01 against all 11 shipped cards, whose measured gaps were
 * 1.0–2.9 (just), 4.4–6.1 (a little) and 12.7–33.6 (far higher). Moving a
 * threshold moves every card it crosses; --report shows which.
 *
 * A CAMPUS WITH NO LATEST-TERM RATE (the dashboard skips the column for the
 * pair, or Applied is 0) is written, not refused: its counts read `—`, `rate`
 * and `ratePct` are dropped from the card (which renders the publication-gap
 * row), its Compare cell and sub-line become null, and it is left out of every
 * ranking. --write adds or removes those field lines itself.
 *
 * WHAT THE TEMPLATE CANNOT WORD. A tie for the lowest rate, a tie for the
 * runner-up when it is named, a tie for most applications, fewer than four
 * rated campuses where the sentence says "the other four", fewer than two rated
 * campuses at all, or all four others at one rate: each is reported as "needs a
 * wording decision" for THAT school and fails every mode. --write then writes
 * nothing at all, for any school: Compare states one term per row, so a
 * refresh lands for every school or none. Extend the template (or decide that
 * school's sentence) first. The script never guesses a sentence.
 *
 * `latestTerm` IS DERIVED, never configured: the newest term column holding
 * any Applied value. Every school must agree, because Compare states one term
 * per row (check:ncrows).
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { spawnSync } from 'node:child_process'

/* ------------------------------------------------------------------ args -- */

const argv = process.argv.slice(2)
const KNOWN = new Set(['--check', '--report', '--write', '--school', '--root'])
for (const a of argv) {
  if (a.startsWith('--') && !KNOWN.has(a)) die(`unknown flag ${a}`)
}
function opt(name) {
  const i = argv.indexOf(name)
  if (i < 0) return null
  const v = argv[i + 1]
  if (!v || v.startsWith('--')) die(`${name} needs a value`)
  return v
}
const MODE = argv.includes('--write') ? 'write' : argv.includes('--report') ? 'report' : 'check'
const ROOT = path.resolve(opt('--root') ?? '.')
const ONLY = opt('--school')
const TAG = MODE === 'check' ? 'check:ncsource' : `nc_admissions --${MODE}`

const REC_DIR = path.join(ROOT, 'source-material/college-support')
const CARD_DIR = path.join(ROOT, 'src/data/collegeSupportPrograms')
const METRICS = path.join(ROOT, 'src/data/metricValues.ts')
const SCHOOLS = path.join(ROOT, 'src/data/schools.json')
const REC_SUFFIX = ' - College Support - UNC System Admissions.md'

function die(msg) {
  console.error(`nc_admissions — ${msg}`)
  process.exit(1)
}

/* ------------------------------------------------------------ templates -- */

const JUST_BELOW = 3 // points, unrounded
const A_LITTLE_BELOW = 10 // points, unrounded
const RU_SHORT = { 'NC State University': 'NC State' }
const NUM = { 2: 'two', 3: 'three', 4: 'four', 5: 'five' }
const STATE_LINE = 'These are UNC-system figures published by the state, not the school’s own.'

const fmt = (n) => n.toLocaleString('en-US')
/** Half-up one-decimal rate in tenths of a percent, integer arithmetic only. */
const tenthsOf = (acc, app) => Math.floor((2000 * acc + app) / (2 * app))
const pct1 = (t) => `${(t / 10).toFixed(1)}%`
const exact = (acc, app) => (100 * acc) / app

const T_ = {
  headline: (name, P, C, A) =>
    `Across the six top-ranked NC public universities, ${name}’s applicants were admitted at a pooled ${P} over the last five entering classes — ${fmt(C)} acceptances from ${fmt(A)} applications.`,
  subheadFar: (lo, T) =>
    `${lo.name} is the hard one: ${pct1(lo.tenths)} in Fall ${T} — ${fmt(lo.accepted)} of ${fmt(lo.applied)} — against far higher rates at the less-selective universities. ${STATE_LINE}`,
  subheadFarOther: (lo, T) =>
    `${lo.name} is the hard one: ${pct1(lo.tenths)} in Fall ${T} — ${fmt(lo.accepted)} of ${fmt(lo.applied)} — against higher rates at the other five universities. ${STATE_LINE}`,
  subheadNear: (lo, ru, T, word, min, max) =>
    `${lo.name} is the hard one: ${pct1(lo.tenths)} in Fall ${T} — ${fmt(lo.accepted)} of ${fmt(lo.applied)} — ${word} below ${RU_SHORT[ru.name] ?? ru.name}’s ${pct1(ru.tenths)}. The other four ran ${min}–${max}%. ${STATE_LINE}`,
  stat0: (A, W) => ({ value: fmt(A), label: `applications to the six universities, ${W}` }),
  stat1: (P, C, A) => ({ value: P, label: `pooled admit rate — ${fmt(C)} of ${fmt(A)} across those five classes` }),
  stat2: (lo, T, n) => ({
    value: pct1(lo.tenths),
    label: `at ${lo.name} — ${fmt(lo.accepted)} of ${fmt(lo.applied)} in Fall ${T}, the lowest of the ${n === 6 ? 'six' : `${NUM[n]} with a rate`} that year`,
  }),
  stat3: (most, T) => ({ value: most.name, label: `drew the most applications in Fall ${T} (${fmt(most.applied)})` }),
  // "of the six" while every campus has a latest-term rate; with a
  // publication-gap row the count says how many were ranked (review, plan ncrefresh).
  lowLabel: (T, n) => (n === 6 ? `the lowest of the six in Fall ${T}` : `the lowest of the ${NUM[n]} with a Fall ${T} rate`),
  highLabel: (T, n) => (n === 6 ? `the highest of the six in Fall ${T}` : `the highest of the ${NUM[n]} with a Fall ${T} rate`),
  methodNote: (T, W) =>
    `Read each row as a joint figure. It is the rate at which that university admitted this school’s applicants. It is not the university’s overall admit rate, and it does not measure how selective the school itself is. Applied/Accepted are the Fall ${T} entering class. The 5-yr column pools ${W} as sum(accepted)/sum(applied), so a year with many applicants counts more than a year with few. The counts sit beside every rate because several cells are in single digits.`,
  sourceLabel: (first, last) => `insight.northcarolina.edu — Applied, Admitted, Enrolled (Fall ${first}–${last})`,
  combined: (C, A, P, W) =>
    `**Combined across the six campuses, ${W} (five fall terms): ${C} admitted of ${A} applied = ${P}.**`,
}
const RANK_SUFFIX = / · the (?:lowest|highest) of the (?:six in Fall \d{4}|\w+ with a Fall \d{4} rate).*$/
const tieClause = (names) =>
  names.length === 0
    ? ''
    : names.length === 1
      ? `, tied with ${names[0]}`
      : `, tied with ${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

/* ------------------------------------------------------------- records -- */

function parseRecord(file) {
  const text = fs.readFileSync(file, 'utf8')
  const where = path.relative(ROOT, file)
  const range = text.match(/^\| Dashboard range \| Fall (\d{4}) – Fall (\d{4})\b/m)
  const sec = sectionOf(text, '## Per-term counts')
  if (!sec) throw new Error(`${where}: no "## Per-term counts" section`)
  const unis = []
  const heads = [...sec.matchAll(/^### (\d+)\. (.+)$/gm)]
  if (heads.length === 0) throw new Error(`${where}: no "### N. <University>" tables`)
  heads.forEach((h, i) => {
    const body = sec.slice(h.index, i + 1 < heads.length ? heads[i + 1].index : undefined)
    const lines = body.split('\n').filter((l) => l.startsWith('|'))
    const header = lines[0]?.split('|').slice(1, -1).map((c) => c.trim())
    if (!header || header[0] !== '' || header.length < 2) throw new Error(`${where}: ${h[2]} — table header does not parse`)
    const years = header.slice(1).map((c) => {
      const m = c.match(/^F(\d{4})$/)
      if (!m) throw new Error(`${where}: ${h[2]} — column "${c}" is not F<yyyy>`)
      return Number(m[1])
    })
    const rows = {}
    for (const l of lines.slice(2)) {
      const cells = l.split('|').slice(1, -1).map((c) => c.trim())
      rows[cells[0]] = cells.slice(1)
    }
    const terms = new Map()
    for (const [label, field] of [['Applied', 'applied'], ['Admitted', 'admitted'], ['Enrolled', 'enrolled']]) {
      const r = rows[label]
      if (!r) throw new Error(`${where}: ${h[2]} — no ${label} row`)
      if (r.length !== years.length) throw new Error(`${where}: ${h[2]} — ${label} has ${r.length} cells for ${years.length} columns`)
      r.forEach((c, j) => {
        let v
        if (c === '—') v = null
        else if (/^\d{1,3}(,\d{3})*$|^\d+$/.test(c)) v = Number(c.replace(/,/g, ''))
        else throw new Error(`${where}: ${h[2]} — ${label} F${years[j]} cell "${c}" is neither a count nor —`)
        const t = terms.get(years[j]) ?? {}
        t[field] = v
        terms.set(years[j], t)
      })
    }
    unis.push({ num: Number(h[1]), name: h[2].trim(), years, terms })
  })
  return { file, where, text, unis, range: range ? { first: Number(range[1]), last: Number(range[2]) } : null }
}

function sectionOf(text, heading) {
  const i = text.indexOf(`\n${heading}\n`)
  if (i < 0) return null
  const rest = text.slice(i + 1)
  const next = rest.indexOf('\n## ', heading.length)
  return next < 0 ? rest : rest.slice(0, next + 1)
}

/* -------------------------------------------------------------- derive -- */

/**
 * Everything the card, the Compare cells and the record's Derived figures
 * should say, from one record. `issues` are things the template cannot word.
 */
function derive(rec, schoolName, prefixes) {
  const issues = []
  let T = 0
  for (const u of rec.unis) for (const [y, t] of u.terms) if (t.applied != null && y > T) T = y
  if (!T) throw new Error(`${rec.where}: no term has an Applied value`)
  const W = `Fall ${T - 4}–${T}`
  const win = [T - 4, T - 3, T - 2, T - 1, T]

  const unis = rec.unis.map((u) => {
    const lt = u.terms.get(T) ?? {}
    const applied = lt.applied ?? null
    const accepted = lt.admitted ?? null
    const rated = applied != null && applied > 0 && accepted != null
    let poolApp = 0
    let poolAcc = 0
    let poolEnr = 0
    let enrCells = 0
    for (const y of win) {
      const t = u.terms.get(y)
      if (t && t.applied != null && t.admitted != null) {
        poolApp += t.applied
        poolAcc += t.admitted
        // Enrolled pools over the SAME terms as the rate. A `—` adds nothing
        // and is never counted as zero (plan `ncenrolled`).
        if (t.enrolled != null) {
          poolEnr += t.enrolled
          enrCells++
        }
      }
    }
    return {
      name: u.name,
      applied,
      accepted,
      enrolled: lt.enrolled ?? null,
      poolEnr,
      enrCells,
      tenths: rated ? tenthsOf(accepted, applied) : null,
      exact: rated ? exact(accepted, applied) : null,
      poolApp,
      poolAcc,
      poolTenths: poolApp > 0 ? tenthsOf(poolAcc, poolApp) : null,
    }
  })

  const C = unis.reduce((s, u) => s + u.poolAcc, 0)
  const A = unis.reduce((s, u) => s + u.poolApp, 0)
  const P = pct1(tenthsOf(C, A))

  const rated = unis.filter((u) => u.tenths != null)
  if (rated.length < 2) {
    throw new Error(`${rec.where}: needs a wording decision — only ${rated.length} campus(es) have a Fall ${T} rate, so there is no lowest, runner-up or highest to name`)
  }
  const pick = (list, better) =>
    list.reduce((a, c) => (better(c.tenths, a.tenths) ? c : c.tenths === a.tenths && c.applied > a.applied ? c : a))
  const lo = pick(rated, (x, y) => x < y)
  const hi = pick(rated, (x, y) => x > y)
  const others = rated.filter((u) => u !== lo)
  const ru = pick(others, (x, y) => x < y)
  const loTies = unis.filter((u) => u !== lo && u.tenths === lo.tenths).map((u) => u.name)
  const hiTies = unis.filter((u) => u !== hi && u.tenths === hi.tenths).map((u) => u.name)
  if (lo === hi) issues.push(`every campus is at ${pct1(lo.tenths)} in Fall ${T}: no lowest or highest to name`)
  if (loTies.length) issues.push(`${lo.name} ties ${loTies.join(', ')} for the lowest rate (${pct1(lo.tenths)}): "${lo.name} is the hard one" needs a wording decision`)

  const withApplied = unis.filter((u) => u.applied != null)
  const most = withApplied.reduce((a, c) => (c.applied > a.applied ? c : a))
  const mostTies = withApplied.filter((u) => u !== most && u.applied === most.applied)
  if (mostTies.length) issues.push(`${most.name} ties ${mostTies.map((u) => u.name).join(', ')} for most applications (${most.applied}): the fourth tile needs a wording decision`)

  const gap = ru.exact - lo.exact
  let subhead
  let form
  if (gap < A_LITTLE_BELOW) {
    form = gap < JUST_BELOW ? 'just below' : 'a little below'
    const rest = others.filter((u) => u !== ru).map((u) => Math.round(u.exact))
    if (rest.length !== 4) issues.push(`"The other four ran …" has ${rest.length} campuses with a Fall ${T} rate`)
    const min = Math.min(...rest)
    const max = Math.max(...rest)
    if (min === max) issues.push(`the other four all ran ${min}%: "ran ${min}–${max}%" needs a wording decision`)
    const ruTies = others.filter((u) => u !== ru && u.tenths === ru.tenths)
    if (ruTies.length) issues.push(`${ru.name} ties ${ruTies.map((u) => u.name).join(', ')} as runner-up (${pct1(ru.tenths)}), and the subhead names it: needs a wording decision`)
    subhead = T_.subheadNear(lo, ru, T, form === 'just below' ? 'just' : 'a little', min, max)
  } else {
    form = 'far higher'
    if (lo.name === 'UNC-Chapel Hill') {
      subhead = T_.subheadFar(lo, T)
    } else {
      if (others.length !== 5) issues.push(`"the other five universities" has ${others.length} campuses with a Fall ${T} rate: needs a wording decision`)
      subhead = T_.subheadFarOther(lo, T)
    }
  }

  // The source label states the range the dashboard publishes, from the
  // record's `Dashboard range` row. It must exist and end on the latest term:
  // a stale row would caption a Fall T card "(Fall …–T−1)" and pass.
  if (!rec.range) throw new Error(`${rec.where}: no "| Dashboard range | Fall yyyy – Fall yyyy (as of yyyy-mm-dd) |" row in ## Source`)
  if (rec.range.last !== T) throw new Error(`${rec.where}: the Dashboard range row ends at Fall ${rec.range.last}, but the newest term in the tables is Fall ${T}. Update the row.`)
  const range = rec.range

  const card = {
    headline: T_.headline(schoolName, P, C, A),
    subhead,
    stats: [T_.stat0(A, W), T_.stat1(P, C, A), T_.stat2(lo, T, rated.length), T_.stat3(most, T)],
    latestTerm: String(T),
    universities: unis.map((u, i) => {
      const prefix = prefixes?.[i] ?? ''
      let suffix = ''
      if (u === lo) suffix = ` · ${T_.lowLabel(T, rated.length)}${tieClause(loTies)}`
      else if (u === hi) suffix = ` · ${T_.highLabel(T, rated.length)}${tieClause(hiTies)}`
      const out = {
        name: u.name,
        note: prefix + suffix,
        applied: u.applied == null ? '—' : fmt(u.applied),
        accepted: u.accepted == null ? '—' : fmt(u.accepted),
      }
      if (u.tenths != null) {
        out.rate = pct1(u.tenths)
        out.ratePct = Number((u.tenths / 1000).toFixed(3))
      }
      // AFTER ratePct, never between accepted and rate: check:ncsuper's
      // block regex expects `rate:` straight after `accepted:`.
      out.enrolled = u.enrolled == null ? '—' : fmt(u.enrolled)
      if (u.poolTenths != null) {
        out.fiveYearRate = pct1(u.poolTenths)
        out.fiveYearApplied = fmt(u.poolApp)
        out.fiveYearAccepted = fmt(u.poolAcc)
        // Every Enrolled cell in the window blank → '—', never '0' and never
        // dropped (review, plan ncenrolled): the line keeps its three parts.
        out.fiveYearEnrolled = u.enrCells > 0 ? fmt(u.poolEnr) : '—'
      }
      return out
    }),
    methodNote: T_.methodNote(T, W),
    sourceLabel: T_.sourceLabel(range.first, range.last),
  }

  const compare = unis.map((u) => ({
    value: u.tenths == null ? null : `${Math.round((100 * u.accepted) / u.applied)}%`,
    sub: u.tenths == null ? null : `${u.accepted} / ${u.applied}`,
  }))

  const table = [
    '| # | University | Latest term | Applied | Admitted | Enrolled | Admit rate | 5-yr pooled | 5-yr counts | 5-yr enrolled |',
    '|---|---|---|---|---|---|---|---|---|---|',
    ...unis.map(
      (u, i) =>
        `| ${rec.unis[i].num} | ${u.name} | Fall ${T} | ${u.applied ?? '—'} | ${u.accepted ?? '—'} | ${u.enrolled ?? '—'} | ${u.tenths == null ? '—' : pct1(u.tenths)} | ${u.poolTenths == null ? '—' : pct1(u.poolTenths)} | ${u.poolTenths == null ? '—' : `${u.poolAcc} of ${u.poolApp}`} | ${u.poolTenths == null || u.enrCells === 0 ? '—' : u.poolEnr} |`,
    ),
  ]
  const combined = T_.combined(C, A, P, W)

  return { T, W, card, compare, table, combined, issues, roles: { lo: lo.name, ru: ru.name, hi: hi.name, most: most.name, form, gap } }
}

/* ------------------------------------------------------------- loading -- */

async function importFresh(file) {
  return import(`${pathToFileURL(file).href}?t=${Date.now()}${Math.random()}`)
}

async function loadCard(slug) {
  const file = path.join(CARD_DIR, `${slug}.ts`)
  if (!fs.existsSync(file)) return null
  const mod = await importFresh(file)
  const nc = Object.values(mod).find((v) => v && typeof v === 'object' && v.ncAdmissions)?.ncAdmissions
  return nc ? { file, nc } : null
}

function discoverRecords() {
  const out = new Map()
  if (!fs.existsSync(REC_DIR)) return out
  for (const dir of fs.readdirSync(REC_DIR).sort()) {
    const d = path.join(REC_DIR, dir)
    if (!fs.statSync(d).isDirectory()) continue
    const hit = fs.readdirSync(d).filter((f) => f.endsWith(REC_SUFFIX))
    if (hit.length > 1) die(`${dir}: more than one "*${REC_SUFFIX}" record`)
    if (hit.length === 1) out.set(dir, path.join(d, hit[0]))
  }
  return out
}

/* ---------------------------------------------------------------- main -- */

const schools = JSON.parse(fs.readFileSync(SCHOOLS, 'utf8')).schools
const nameOf = Object.fromEntries(schools.map((s) => [s.slug, s.name]))
const records = discoverRecords()

const cardSlugs = []
for (const f of fs.readdirSync(CARD_DIR).sort()) {
  if (!f.endsWith('.ts')) continue
  const slug = f.replace(/\.ts$/, '')
  if (fs.readFileSync(path.join(CARD_DIR, f), 'utf8').includes('ncAdmissions:')) cardSlugs.push(slug)
}

let scope
if (ONLY) {
  if (!nameOf[ONLY]) die(`no such school "${ONLY}" in src/data/schools.json`)
  if (!cardSlugs.includes(ONLY)) die(`${ONLY} has no ncAdmissions card (K–8, or never pulled). A first pull is the nc-admissions-data skill's job.`)
  if (!records.has(ONLY)) die(`${ONLY} has no "*${REC_SUFFIX}" record. A first pull is the nc-admissions-data skill's job.`)
  scope = [ONLY]
} else {
  scope = cardSlugs.filter((s) => records.has(s))
}

const findings = []
const missingRecord = ONLY ? [] : cardSlugs.filter((s) => !records.has(s))
for (const s of missingRecord) findings.push(`${s}: has an ncAdmissions card but no "*${REC_SUFFIX}" record to check it against`)

const results = []
for (const slug of scope) {
  const card = await loadCard(slug)
  let rec
  try {
    rec = parseRecord(records.get(slug))
  } catch (e) {
    findings.push(e.message)
    continue
  }
  const cu = card.nc.universities ?? []
  const names = rec.unis.map((u) => u.name).join(' | ')
  if (cu.map((u) => u.name).join(' | ') !== names) {
    findings.push(`${slug}: card universities (${cu.map((u) => u.name).join(', ')}) do not match the record's tables (${names}), in order`)
    continue
  }
  const prefixes = cu.map((u) => (u.note ?? '').replace(RANK_SUFFIX, ''))
  let d
  try {
    d = derive(rec, nameOf[slug], prefixes)
  } catch (e) {
    findings.push(e.message)
    continue
  }
  results.push({ slug, card, rec, d })
}

// One shared term (Compare states one term per row).
const terms = [...new Set(results.map((r) => r.d.T))]
if (terms.length > 1) {
  findings.push(`the records disagree on the newest term: ${results.map((r) => `${r.slug} F${r.d.T}`).join(', ')}. A school whose newest term is blank is a finding to raise, never a shorter window.`)
}
for (const r of results) for (const i of r.d.issues) findings.push(`${r.slug}: needs a wording decision — ${i}`)

const { VALUE_METRICS } = await importFresh(METRICS)
const keyOf = (name, r) => r.card.nc.universities.find((u) => u.name === name).key

/** Every [where, have, want] pair the check compares, for one school. */
function pairs(r) {
  const { nc } = r.card
  const c = r.d.card
  const out = [
    ['headline', nc.headline, c.headline],
    ['subhead', nc.subhead, c.subhead],
    ['latestTerm', nc.latestTerm, c.latestTerm],
    ['methodNote', nc.methodNote, c.methodNote],
    ['sources[0].label', nc.sources?.[0]?.label, c.sourceLabel],
  ]
  c.stats.forEach((s, i) => {
    out.push([`stats[${i}].value`, nc.stats?.[i]?.value, s.value])
    out.push([`stats[${i}].label`, nc.stats?.[i]?.label, s.label])
  })
  c.universities.forEach((u, i) => {
    const have = nc.universities[i]
    for (const f of ['note', 'applied', 'accepted', 'rate', 'ratePct', 'enrolled', 'fiveYearRate', 'fiveYearApplied', 'fiveYearAccepted', 'fiveYearEnrolled']) {
      out.push([`${have.key}.${f}`, have[f], u[f]])
    }
  })
  r.rec.unis.forEach((u, i) => {
    const row = VALUE_METRICS.find((m) => m.key === `nc-admit-${keyOf(u.name, r)}`)
    out.push([`Compare nc-admit-${keyOf(u.name, r)} value`, row?.values?.[r.slug] ?? null, r.d.compare[i].value])
    out.push([`Compare nc-admit-${keyOf(u.name, r)} sub`, row?.subs?.[r.slug] ?? null, r.d.compare[i].sub])
  })
  // The record's own Derived figures section.
  const sec = sectionOf(r.rec.text, '## Derived figures') ?? ''
  const haveTable = sec.split('\n').filter((l) => l.startsWith('|'))
  out.push(['record Derived figures table', haveTable.join('\n'), r.d.table.join('\n')])
  out.push(['record Combined line', sec.split('\n').find((l) => l.startsWith('**Combined across')) ?? null, r.d.combined])
  return out
}

const same = (a, b) => (typeof b === 'number' || typeof a === 'number' ? Number(a) === Number(b) && a != null && b != null : a === b)

/* --------------------------------------------------------------- check -- */

if (MODE === 'check') {
  let compared = 0
  for (const r of results) {
    for (const [where, have, want] of pairs(r)) {
      compared++
      if (have === undefined && want === undefined) continue
      if (!same(have, want)) findings.push(`${r.slug}: ${where}\n      card:    ${JSON.stringify(have)}\n      derived: ${JSON.stringify(want)}`)
    }
  }
  if (findings.length) {
    console.error(`check:ncsource — ${findings.length} finding(s):`)
    for (const f of findings) console.error(`  ✗ ${f}`)
    console.error('\n  Fix the record, or run `npm run nc:write` after a refresh. A wording change goes into the template in scripts/nc_admissions.mjs, never into one card.')
    process.exit(1)
  }
  console.log(
    `check:ncsource OK — ${results.length} school${results.length === 1 ? '' : 's'} (Fall ${terms[0]}): ${compared} figures and templated sentences in the ncAdmissions cards, the six Compare rows and each record's Derived figures match the source-material records.`,
  )
  process.exit(0)
}

/* -------------------------------------------------------------- report -- */

function oldRoles(nc) {
  const us = nc.universities
    .filter((u) => u.rate)
    .map((u) => {
      const applied = Number(String(u.applied).replace(/,/g, ''))
      const accepted = Number(String(u.accepted).replace(/,/g, ''))
      return { name: u.name, applied, tenths: tenthsOf(accepted, applied) }
    })
  const pick = (list, better) =>
    list.reduce((a, c) => (better(c.tenths, a.tenths) ? c : c.tenths === a.tenths && c.applied > a.applied ? c : a))
  const lo = pick(us, (x, y) => x < y)
  const form = /just below/.test(nc.subhead) ? 'just below' : /a little below/.test(nc.subhead) ? 'a little below' : 'far higher'
  return {
    lo: lo.name,
    ru: pick(us.filter((u) => u !== lo), (x, y) => x < y).name,
    hi: pick(us, (x, y) => x > y).name,
    most: us.reduce((a, c) => (c.applied > a.applied ? c : a)).name,
    form,
  }
}

if (MODE === 'report') {
  for (const f of findings) console.log(`  ✗ ${f}`)
  if (findings.length) console.log('')
  for (const r of results) {
    const changed = pairs(r).filter(([, have, want]) => !(have === undefined && want === undefined) && !same(have, want))
    const before = oldRoles(r.card.nc)
    console.log(`## ${nameOf[r.slug]} (${r.slug}) — card Fall ${r.card.nc.latestTerm} → records Fall ${r.d.T}`)
    for (const k of ['lo', 'ru', 'hi', 'most']) {
      const label = { lo: 'Lowest rate', ru: 'Runner-up', hi: 'Highest rate', most: 'Most applications' }[k]
      if (before[k] !== r.d.roles[k]) console.log(`   ${label}: ${before[k]} → ${r.d.roles[k]}`)
    }
    if (before.form !== r.d.roles.form) console.log(`   Subhead form flips: ${before.form} → ${r.d.roles.form} (gap ${r.d.roles.gap.toFixed(1)} pts)`)
    if (!changed.length) {
      console.log('   no change\n')
      continue
    }
    console.log('')
    console.log('| Field | Card now | Derived |')
    console.log('|---|---|---|')
    for (const [where, have, want] of changed) {
      const cell = (v) => (v == null ? '—' : String(v).replace(/\n/g, ' ⏎ ').replace(/\|/g, '\\|'))
      console.log(`| ${where} | ${cell(have)} | ${cell(want)} |`)
    }
    console.log('')
  }
  process.exit(0)
}

/* --------------------------------------------------------------- write -- */

if (findings.length) {
  console.error(`nc_admissions --write — refusing to write; ${findings.length} finding(s):`)
  for (const f of findings) console.error(`  ✗ ${f}`)
  process.exit(1)
}

/** Index just past the brace/bracket that closes the one opening at `open`. */
function matchClose(src, open) {
  const pairsOf = { '{': '}', '[': ']', '(': ')' }
  const stack = []
  for (let i = open; i < src.length; i++) {
    const ch = src[i]
    if (ch === "'" || ch === '"' || ch === '`') {
      i = endOfString(src, i) - 1
      continue
    }
    if (ch === '/' && src[i + 1] === '/') {
      i = src.indexOf('\n', i)
      continue
    }
    if (ch === '/' && src[i + 1] === '*') {
      i = src.indexOf('*/', i) + 1
      continue
    }
    if (pairsOf[ch]) stack.push(pairsOf[ch])
    else if (ch === '}' || ch === ']' || ch === ')') {
      if (stack.pop() !== ch) throw new Error(`unbalanced ${ch} at ${i}`)
      if (stack.length === 0) return i + 1
    }
  }
  throw new Error(`no close for the bracket at ${open}`)
}

function endOfString(src, start) {
  const q = src[start]
  for (let i = start + 1; i < src.length; i++) {
    if (src[i] === '\\') {
      i++
      continue
    }
    if (src[i] === q) return i + 1
  }
  throw new Error(`unterminated string at ${start}`)
}

const lit = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`

/** The span of the value after `field:` at or after `from`, before `to`. */
function valueSpan(src, field, from, to, kind = 'string') {
  const re = new RegExp(`(?<![\\w$])${field}:\\s*`, 'g')
  re.lastIndex = from
  const m = re.exec(src)
  if (!m || m.index >= to) throw new Error(`field ${field} not found`)
  const start = m.index + m[0].length
  if (kind === 'string') {
    if (src[start] !== "'") throw new Error(`field ${field} is not a single-quoted string`)
    return { start, end: endOfString(src, start), after: m.index }
  }
  const n = src.slice(start).match(/^-?[0-9.]+/)
  if (!n) throw new Error(`field ${field} is not a number`)
  return { start, end: start + n[0].length, after: m.index }
}

function applyEdits(src, edits, bounds) {
  edits.sort((a, b) => a.start - b.start || a.end - b.end)
  for (let i = 0; i < edits.length; i++) {
    const e = edits[i]
    if (!bounds.some(([lo, hi]) => e.start >= lo && e.end <= hi)) throw new Error(`edit at ${e.start} falls outside the allowed spans`)
    if (i && e.start < edits[i - 1].end) throw new Error(`overlapping edits at ${e.start}`)
  }
  let out = ''
  let at = 0
  for (const e of edits) {
    out += src.slice(at, e.start) + e.text
    at = e.end
  }
  out += src.slice(at)
  // Byte-compare everything outside the edited spans.
  let o = 0
  let n = 0
  for (const e of edits) {
    if (src.slice(o, e.start) !== out.slice(n, n + (e.start - o))) throw new Error('text outside an edited span changed')
    n += e.start - o + e.text.length
    o = e.end
  }
  if (src.slice(o) !== out.slice(n)) throw new Error('text after the last edited span changed')
  return out
}

const writes = []
let changedFields = 0

// 1. The card blocks.
for (const r of results) {
  const src = fs.readFileSync(r.card.file, 'utf8')
  const head = src.indexOf('ncAdmissions:')
  const open = src.indexOf('{', head)
  const close = matchClose(src, open)
  const edits = []
  const set = (span, text) => {
    if (src.slice(span.start, span.end) !== text) {
      edits.push({ ...span, text })
      changedFields++
    }
  }
  const c = r.d.card
  set(valueSpan(src, 'headline', open, close), lit(c.headline))
  set(valueSpan(src, 'subhead', open, close), lit(c.subhead))
  let cur = src.indexOf('stats:', open)
  for (const s of c.stats) {
    const v = valueSpan(src, 'value', cur, close)
    set(v, lit(s.value))
    const l = valueSpan(src, 'label', v.end, close)
    set(l, lit(s.label))
    cur = l.end
  }
  set(valueSpan(src, 'latestTerm', open, close), lit(c.latestTerm))
  const keys = r.card.nc.universities.map((u) => u.key)
  keys.forEach((key, i) => {
    const kAt = src.indexOf(`key: '${key}'`, open)
    if (kAt < 0 || kAt > close) throw new Error(`${r.slug}: university ${key} not found in the block`)
    const objOpen = src.lastIndexOf('{', kAt)
    const objClose = matchClose(src, objOpen)
    const u = c.universities[i]
    // In file order. A field the derived data drops (a campus with no
    // latest-term rate) loses its whole line; one it gains is inserted after
    // the nearest earlier field, at that line's indent.
    const FIELDS = ['note', 'applied', 'accepted', 'rate', 'ratePct', 'enrolled', 'fiveYearRate', 'fiveYearApplied', 'fiveYearAccepted', 'fiveYearEnrolled']
    const out = (f) => (f === 'ratePct' ? String(u[f]) : lit(u[f]))
    const lineOf = (f) => {
      const m = new RegExp(`\\n([ \\t]*)${f}:[^\\n]*`).exec(src.slice(objOpen, objClose))
      return m && { start: objOpen + m.index + 1, end: objOpen + m.index + m[0].length + 1, indent: m[1] }
    }
    let prev = null
    for (const f of FIELDS) {
      const line = lineOf(f)
      const want = u[f] !== undefined
      if (line && want) set(valueSpan(src, f, objOpen, objClose, f === 'ratePct' ? 'number' : 'string'), out(f))
      else if (line && !want) {
        edits.push({ start: line.start, end: line.end, text: '' })
        changedFields++
      } else if (!line && want) {
        if (!prev) throw new Error(`${r.slug}: ${key}.${f} has no earlier field to insert after`)
        edits.push({ start: prev.end, end: prev.end, text: `${prev.indent}${f}: ${out(f)},\n` })
        changedFields++
      }
      if (line) prev = line
    }
  })
  set(valueSpan(src, 'methodNote', open, close), lit(c.methodNote))
  const srcAt = src.indexOf('sources:', src.indexOf('methodNote:', open))
  set(valueSpan(src, 'label', srcAt, close), lit(c.sourceLabel))
  if (edits.length) writes.push({ file: r.card.file, text: applyEdits(src, edits, [[open, close]]) })
}

// 2. The six Compare rows (only the in-scope schools' cells).
{
  const src = fs.readFileSync(METRICS, 'utf8')
  const edits = []
  const bounds = []
  const ref = results[0]
  for (const name of ref.rec.unis.map((u) => u.name)) {
    const key = `nc-admit-${keyOf(name, ref)}`
    const kAt = src.indexOf(`key: '${key}'`)
    if (kAt < 0) throw new Error(`metricValues.ts: row ${key} not found`)
    const rowOpen = src.lastIndexOf('\n  {', kAt) + 3
    const rowClose = matchClose(src, rowOpen)
    bounds.push([rowOpen, rowClose])
    for (const [field, pick] of [['values', 'value'], ['subs', 'sub']]) {
      const fAt = src.indexOf(`${field}: {`, rowOpen)
      if (fAt < 0 || fAt > rowClose) throw new Error(`${key}: no ${field} block`)
      const bOpen = src.indexOf('{', fAt)
      const bClose = matchClose(src, bOpen)
      for (const r of results) {
        const want = r.d.compare[r.rec.unis.findIndex((u) => u.name === name)][pick]
        const re = new RegExp(`\\n\\s*(?:'${r.slug}'|${r.slug.replace(/-/g, '\\-')}):\\s*`, 'g')
        re.lastIndex = bOpen
        const m = re.exec(src)
        if (!m || m.index > bClose) throw new Error(`${key}.${field}: no cell for ${r.slug}; adding a cell is a hand edit`)
        const start = m.index + m[0].length
        let span
        if (src.startsWith('null', start)) span = { start, end: start + 4 }
        else if (src[start] === "'") span = { start, end: endOfString(src, start) }
        else throw new Error(`${key}.${field}: ${r.slug} cell is neither a string literal nor null`)
        const text = want == null ? 'null' : lit(want)
        if (src.slice(span.start, span.end) !== text) {
          edits.push({ ...span, text })
          changedFields++
        }
      }
    }
  }
  if (edits.length) writes.push({ file: METRICS, text: applyEdits(src, edits, bounds) })
}

// 3. Each record's Derived figures table and Combined line.
for (const r of results) {
  const src = r.rec.text
  const secAt = src.indexOf('\n## Derived figures\n')
  if (secAt < 0) throw new Error(`${r.rec.where}: no "## Derived figures" section`)
  const nextSec = src.indexOf('\n## ', secAt + 5)
  const end = nextSec < 0 ? src.length : nextSec
  const tStart = src.indexOf('\n| # | University |', secAt) + 1
  const cAt = src.indexOf('\n**Combined across', secAt)
  if (tStart <= 0 || tStart > end || cAt < 0 || cAt > end) throw new Error(`${r.rec.where}: Derived figures table or Combined line not found`)
  const cEnd = src.indexOf('\n', cAt + 1)
  const text = `${r.d.table.join('\n')}\n\n${r.d.combined}`
  if (src.slice(tStart, cEnd) !== text) {
    changedFields++
    writes.push({ file: r.rec.file, text: applyEdits(src, [{ start: tStart, end: cEnd, text }], [[secAt, end]]) })
  }
}

for (const w of writes) fs.writeFileSync(w.file, w.text)
console.log(`nc_admissions --write — ${changedFields} value${changedFields === 1 ? '' : 's'} changed across ${writes.length} file${writes.length === 1 ? '' : 's'}:`)
for (const w of writes) console.log(`  ${path.relative(ROOT, w.file)}`)

const check = spawnSync(
  process.execPath,
  [process.argv[1], '--check', '--root', ROOT, ...(ONLY ? ['--school', ONLY] : [])],
  { stdio: 'inherit' },
)
process.exit(check.status ?? 1)
