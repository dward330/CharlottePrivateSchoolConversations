#!/usr/bin/env node
// check:summerbuilder — the Summer Schedule Builder's data gate (plan schedulebuilder).
//
// The builder prices and schedules from structured camp fields (amount, gradeMin/
// gradeMax, offerings, run, girlsOnly/boysOnly) that restate the catalog's display
// fields (price, gradeLabel, hours, weeks, the name's (G)/(B)). The display fields
// are what a parent matches against the school's brochure; the structured ones are
// what the card adds up. This holds the two in step, row by row, for every school
// whose module has a `scheduleBuilder`, and holds the builder's rates to the Cost
// Planner's. One line per failure; exit 1 on any.
//
// A school matches campers by rising grade (default) or by age (`basis: 'age'`,
// plan buildershape). An age row's English label must parse to exactly its
// ageMin–ageMax; a row the school lists by grade carries no age fields and its
// label must start "Rising "; a label with two ranges ("5-8 / 9-12") fails, so
// every builder row is one brochure row. An age school must also set
// `catalog.agesNotGrades` (and a grade school must not), so the Catalog and the
// builder head the column alike; `ageAsOf` must be a real date. Lunch options are
// matched to the Cost Planner's add-ons by id, and their prices must be equal.
//
// Plan charlottechristianschedulebuilder added four school rules. Grade -1 is
// printed "TK" or "JK" by `preKLabel` (default 'TK'), and a label may print only
// its own school's word. A camp is single-sex by "(G)"/"(B)" in its name OR a
// grade label ending in " girls"/" boys" (any case; the suffix is stripped before
// the range parses, and labels and names stay as printed). `rates.completeCare`
// is optional, and needs a fee note naming it only when set. The 'bridgeCare'
// lunch rule has no options; the other two have at least one. A
// `registrationRise` needs a real `afterDate` in the season's year before its
// first camp day, an amount above the base fee, and a fee note naming that amount.
//
// Plan charlottelatinschedulebuilder added four more. An age label may carry a
// half year ("3.5–4.5y"), and the stray-space form "4 –7y" parses. A row may have
// no amount only with `priceAtVendor`, and its `price` is then the school's own
// words, never a "$" figure. `rates.afterTiers` holds each tier to the Cost
// Planner add-on with its id (the single "after" add-on is then not required):
// `afterCare` equals the last tier's price, tiers ascend by `end`, every `end`
// is after `hours.campEnd`, and the last equals `hours.careClose`;
// `completeCareWith` must name a tier and comes only with `completeCare`, as
// does `careBundleName`. 'onCampus' is a lunch rule with at least one option.
//
// It imports src/data/summer/<slug>.ts directly (types-only imports), never
// summerPrograms.ts, whose import.meta.glob cannot run under plain Node.
// `--dir <path>` points it at another folder (the tests' fixture modules).

import { readdirSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const dirArg = process.argv.indexOf('--dir')
const DIR = dirArg > 0 ? resolve(process.argv[dirArg + 1]) : join(ROOT, 'src/data/summer')

const fails = []
const fail = (slug, msg) => fails.push(`${slug}: ${msg}`)

/** 9 → "9am", 12 → "12pm", 13 → "1pm", 8.5 → "8:30am". */
function clock(h, withSuffix = true) {
  const pm = h >= 12
  const whole = Math.floor(h)
  const mins = Math.round((h - whole) * 60)
  const h12 = whole > 12 ? whole - 12 : whole === 0 ? 12 : whole
  const t = mins ? `${h12}:${String(mins).padStart(2, '0')}` : `${h12}`
  return withSuffix ? `${t}${pm ? 'pm' : 'am'}` : t
}
/** The design's English form: "9am–12pm", "1–4pm", "9am–4pm", "12–1pm". */
function range(start, end) {
  const same = (start >= 12) === (end >= 12)
  return `${clock(start, !same)}–${clock(end)}`
}
/** The `hours` string the record writes for a row's offerings. */
function expectedHours(offerings) {
  const groups = new Map()
  for (const o of offerings) {
    const k = range(o.start, o.end)
    if (!groups.has(k)) groups.set(k, [])
    if (!groups.get(k).includes(o.session)) groups.get(k).push(o.session)
  }
  if (groups.size === 1) return [...groups.keys()][0]
  return [...groups.entries()]
    .sort((a, b) => a[1][0] - b[1][0])
    .map(([k, ss]) => `${ss.map((s) => `S${s}`).join('/')}: ${k}`)
    .join('; ')
}
/** "S1, S3", "S2–S4, June 7–25" → [1, 3] / [2, 3, 4]. */
function weekSessions(weeks) {
  const out = []
  for (const m of String(weeks).matchAll(/S(\d+)(?:\s*[–-]\s*S(\d+))?/g)) {
    const a = Number(m[1])
    const b = m[2] ? Number(m[2]) : a
    for (let s = a; s <= b; s++) out.push(s)
  }
  return out
}
/** Grade -1 counts only under the school's own word (`preKLabel`), so no label prints another school's. */
const gnum = (g, preK = 'TK') => (g === preK ? -1 : g === 'K' ? 0 : /^\d+$/.test(g) ? Number(g) : NaN)
/** A grade label's single-sex suffix: "JK-3 girls", "1-5 Girls", "K-6 boys". */
const SEX_SUFFIX = /\s+(girls|boys)$/i
/** "TK-5", "TK, K", "12", "2–11", "JK-3 girls" → [min, max]. */
function gradeRange(label, preK = 'TK') {
  const parts = String(label).replace(SEX_SUFFIX, '').split(/\s*[-–,]\s*/).filter(Boolean).map((g) => gnum(g, preK))
  if (!parts.length || parts.some(Number.isNaN)) return null
  return [Math.min(...parts), Math.max(...parts)]
}
/**
 * An age label → [min, max], or null. The forms schools print, all accepted:
 * "8-12", "8–12", "9 - 12y" (Charlotte Latin), "Ages 8–12", and a single age,
 * "12" or "12y". A bound may be a half year, "3.5–4.5y" (plan
 * charlottelatinschedulebuilder). Anything else (two ranges, "12+", words) fails.
 */
function ageRange(label) {
  const m = /^(?:Ages\s+)?(\d{1,2}(?:\.5)?)(?:\s*[-–]\s*(\d{1,2}(?:\.5)?))?\s*y?$/.exec(String(label).trim())
  if (!m) return null
  const a = Number(m[1])
  const b = m[2] ? Number(m[2]) : a
  return a <= b ? [a, b] : null
}
const ISO = /^\d{4}-\d{2}-\d{2}$/
const noon = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10), 12)
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i])
const uniqSorted = (xs) => [...new Set(xs)].sort((a, b) => a - b)

let schools = 0
let rows = 0
for (const file of readdirSync(DIR).filter((f) => /^[a-z0-9-]+\.ts$/.test(f))) {
  const slug = file.replace(/\.ts$/, '')
  const mod = await import(pathToFileURL(join(DIR, file)).href)
  for (const prog of Object.values(mod)) {
    if (!prog || typeof prog !== 'object' || !prog.scheduleBuilder) continue
    schools++
    const sb = prog.scheduleBuilder
    const cat = prog.catalog
    const cp = prog.costPlanner
    const basis = sb.basis ?? 'grade'
    if (basis !== 'grade' && basis !== 'age') fail(slug, `basis "${sb.basis}" is neither 'grade' nor 'age'`)
    if (sb.ageAsOf != null) {
      if (basis !== 'age') fail(slug, `ageAsOf is set, but basis is '${basis}' (only an age school counts age on a date)`)
      // Round-trip it: Date.UTC rolls "2026-02-30" over to March 2, so a pattern match alone passes it.
      const real = ISO.test(sb.ageAsOf) && new Date(noon(sb.ageAsOf)).toISOString().slice(0, 10) === sb.ageAsOf
      if (!real) fail(slug, `ageAsOf "${sb.ageAsOf}" is not a real YYYY-MM-DD date`)
    }
    const preK = sb.preKLabel ?? 'TK'
    if (preK !== 'TK' && preK !== 'JK') fail(slug, `preKLabel "${sb.preKLabel}" is neither 'TK' nor 'JK'`)
    if (sb.registrationPer != null && !['family', 'camper', 'unstated'].includes(sb.registrationPer))
      fail(slug, `registrationPer "${sb.registrationPer}" is not 'family', 'camper' or 'unstated'`)
    if (!cat) fail(slug, 'has a scheduleBuilder but no catalog (hasScheduleBuilder would be false)')
    // The Catalog's own column switch must agree, or one school's page says "Grades" over the
    // Catalog and "Ages" over the builder just below it.
    else if ((basis === 'age') !== !!cat.agesNotGrades)
      fail(slug, `scheduleBuilder.basis is '${basis}', but catalog.agesNotGrades is ${!!cat.agesNotGrades} (the Catalog would head its column "${cat.agesNotGrades ? 'Ages' : 'Grades'}")`)
    if (!cp) fail(slug, 'has a scheduleBuilder but no costPlanner (hasScheduleBuilder would be false)')

    /* ---- the season ---- */
    const sessions = new Map()
    for (const s of sb.season?.sessions ?? []) {
      sessions.set(s.n, s)
      const d = s.dates ?? []
      if (!d.length) fail(slug, `session ${s.n}: no camp dates`)
      if (d.some((x) => !ISO.test(x))) fail(slug, `session ${s.n}: a date is not YYYY-MM-DD`)
      for (let i = 1; i < d.length; i++) if (noon(d[i]) <= noon(d[i - 1])) fail(slug, `session ${s.n}: dates are not ascending`)
      const days = d.map((x) => new Date(noon(x)).getUTCDay())
      if (days.some((w) => w === 0 || w === 6)) fail(slug, `session ${s.n}: a camp date falls on a weekend`)
      if (d.length && (noon(d[d.length - 1]) - noon(d[0])) / 86_400_000 > 4) fail(slug, `session ${s.n}: dates span more than one Monday–Friday week`)
      if (d.length && new Date(noon(d[0])).getUTCFullYear() !== sb.season.year) fail(slug, `session ${s.n}: dates are not in season.year ${sb.season.year}`)
    }

    /* ---- every camp row ---- */
    for (const [i, c] of (cat?.camps ?? []).entries()) {
      rows++
      const where = `camp ${i} "${c.name}"`
      if (c.priceAtVendor) {
        if (c.amount != null) fail(slug, `${where}: priceAtVendor, so it has no amount, but amount is ${c.amount}`)
        if (!String(c.price ?? '').trim() || /^\$/.test(String(c.price).trim()))
          fail(slug, `${where}: priceAtVendor, so price is the school's own words, never a "$" figure, but it is "${c.price}"`)
      } else if (typeof c.amount !== 'number') fail(slug, `${where}: no amount`)
      if (basis === 'grade' && (typeof c.gradeMin !== 'number' || typeof c.gradeMax !== 'number')) fail(slug, `${where}: no gradeMin/gradeMax`)
      if (!Array.isArray(c.offerings) || !c.offerings.length) {
        fail(slug, `${where}: no offerings`)
        continue
      }
      if (typeof c.amount === 'number') {
        const want = '$' + c.amount.toLocaleString('en-US')
        if (c.price !== want) fail(slug, `${where}: price "${c.price}" but amount ${c.amount} prints "${want}"`)
      }
      if (basis === 'grade') {
        const g = gradeRange(c.gradeLabel, preK)
        if (!g) fail(slug, `${where}: gradeLabel "${c.gradeLabel}" does not parse`)
        else if (g[0] !== c.gradeMin || g[1] !== c.gradeMax)
          fail(slug, `${where}: gradeLabel "${c.gradeLabel}" is ${g[0]}–${g[1]}, but gradeMin/gradeMax are ${c.gradeMin}–${c.gradeMax}`)
      } else {
        const hasMin = typeof c.ageMin === 'number'
        const hasMax = typeof c.ageMax === 'number'
        if (String(c.gradeLabel).includes('/'))
          fail(slug, `${where}: label "${c.gradeLabel}" holds two ranges; split it into one row per brochure row`)
        else if (hasMin !== hasMax) fail(slug, `${where}: has only one of ageMin/ageMax`)
        else if (hasMin) {
          const a = ageRange(c.gradeLabel)
          if (!a) fail(slug, `${where}: age label "${c.gradeLabel}" does not parse`)
          else if (a[0] !== c.ageMin || a[1] !== c.ageMax)
            fail(slug, `${where}: age label "${c.gradeLabel}" is ${a[0]}–${a[1]}, but ageMin/ageMax are ${c.ageMin}–${c.ageMax}`)
        } else if (!/^Rising /.test(c.gradeLabel))
          fail(slug, `${where}: no ageMin/ageMax, so its label must be a grade the school lists ("Rising …"), but it is "${c.gradeLabel}"`)
      }

      const offS = uniqSorted(c.offerings.map((o) => o.session))
      for (const o of c.offerings) {
        if (!sessions.has(o.session)) fail(slug, `${where}: offering in session ${o.session}, which the season does not have`)
        if (!(o.start < o.end)) fail(slug, `${where}: offering in session ${o.session} starts at or after its end`)
      }
      const wk = uniqSorted(weekSessions(c.weeks))
      if (!same(wk, offS)) fail(slug, `${where}: weeks "${c.weeks}" name sessions ${wk.join(',')}, offerings ${offS.join(',')}`)
      const hrs = expectedHours(c.offerings)
      if (c.hours !== hrs) fail(slug, `${where}: hours "${c.hours}" but its offerings print "${hrs}"`)

      if (c.run) {
        if (!same(c.run, uniqSorted(c.run)) || c.run.some((s, k) => k && s !== c.run[k - 1] + 1))
          fail(slug, `${where}: run ${c.run.join(',')} is not consecutive sessions`)
        if (!same(uniqSorted(c.run), offS)) fail(slug, `${where}: run ${c.run.join(',')} differs from its offerings ${offS.join(',')}`)
        if (c.run.some((s) => !sessions.has(s))) fail(slug, `${where}: run names a session the season does not have`)
      } else {
        const lens = new Set(offS.map((s) => sessions.get(s)?.dates.length))
        const want = lens.size === 1 ? ([...lens][0] === 4 ? '4 days' : [...lens][0] === 5 ? 'Mon–Fri' : null) : '4 or 5 days'
        if (want && c.dayLabel !== want) fail(slug, `${where}: dayLabel "${c.dayLabel}" but its sessions have ${[...lens].join('/')} camp days ("${want}")`)
      }

      const sex = SEX_SUFFIX.exec(String(c.gradeLabel))?.[1]?.toLowerCase()
      const hasG = /\(G\)/.test(c.name) || sex === 'girls'
      const hasB = /\(B\)/.test(c.name) || sex === 'boys'
      if (hasG !== !!c.girlsOnly) fail(slug, `${where}: girlsOnly must be set exactly when the name carries (G) or the grade label ends in " girls"`)
      if (hasB !== !!c.boysOnly) fail(slug, `${where}: boysOnly must be set exactly when the name carries (B) or the grade label ends in " boys"`)
    }

    /* ---- the rates restate the Cost Planner ---- */
    if (cp) {
      const addon = (id) => cp.addons.find((a) => a.id === id)?.price
      const tiers = sb.rates.afterTiers
      for (const [k, id] of tiers ? [['beforeCare', 'before']] : [['beforeCare', 'before'], ['afterCare', 'after']]) {
        if (sb.rates[k] !== addon(id)) fail(slug, `rates.${k} is ${sb.rates[k]}, but the Cost Planner's "${id}" add-on is ${addon(id)}`)
      }
      if (tiers != null) {
        if (!Array.isArray(tiers) || !tiers.length) fail(slug, 'rates.afterTiers is set but holds no tier')
        else {
          for (const t of tiers) {
            if (addon(t.id) === undefined) fail(slug, `After Care tier "${t.id}" is no Cost Planner add-on id`)
            else if (t.price !== addon(t.id)) fail(slug, `After Care tier "${t.id}" is ${t.price}, but the Cost Planner's "${t.id}" add-on is ${addon(t.id)}`)
            if (!(typeof t.end === 'number' && t.end > sb.hours.campEnd))
              fail(slug, `After Care tier "${t.id}" ends at ${t.end}, not after hours.campEnd ${sb.hours.campEnd}`)
          }
          for (let k = 1; k < tiers.length; k++)
            if (!(tiers[k].end > tiers[k - 1].end)) fail(slug, `rates.afterTiers do not ascend by end ("${tiers[k - 1].id}" ${tiers[k - 1].end}, "${tiers[k].id}" ${tiers[k].end})`)
          const lastT = tiers[tiers.length - 1]
          if (sb.rates.afterCare !== lastT.price) fail(slug, `rates.afterCare is ${sb.rates.afterCare}, but the last After Care tier "${lastT.id}" is ${lastT.price}`)
          if (sb.hours.careClose !== lastT.end) fail(slug, `hours.careClose is ${sb.hours.careClose}, but the last After Care tier "${lastT.id}" ends at ${lastT.end}`)
        }
      }
      const cw = sb.rates.completeCareWith
      if (cw != null) {
        if (sb.rates.completeCare == null) fail(slug, `rates.completeCareWith "${cw}" is set without rates.completeCare`)
        if (!tiers?.some((t) => t.id === cw)) fail(slug, `rates.completeCareWith "${cw}" names no After Care tier`)
      } else if (tiers && sb.rates.completeCare != null)
        fail(slug, 'rates.completeCare with After Care tiers needs completeCareWith, the tier the combined rate covers')
      if (sb.careBundleName != null) {
        if (typeof sb.careBundleName !== 'string' || !sb.careBundleName.trim()) fail(slug, 'careBundleName is set but empty')
        if (sb.rates.completeCare == null) fail(slug, 'careBundleName names a combined care rate, but rates.completeCare is not set')
      }
      if ('lunch' in sb.rates) fail(slug, 'rates.lunch is gone: lunch is scheduleBuilder.lunch (plan buildershape)')
      const lunch = sb.lunch
      if (!lunch) fail(slug, 'no scheduleBuilder.lunch')
      else {
        if (!['fullDayOrHalves', 'never', 'bridgeCare', 'onCampus'].includes(lunch.included))
          fail(slug, `lunch.included "${lunch.included}" is not 'fullDayOrHalves', 'never', 'bridgeCare' or 'onCampus'`)
        if (!Array.isArray(lunch.options)) fail(slug, 'lunch.options is missing')
        else if (lunch.included === 'bridgeCare' && lunch.options.length)
          fail(slug, "lunch.options is not empty under 'bridgeCare'; that rule sells no lunch")
        else if (lunch.included !== 'bridgeCare' && !lunch.options.length)
          fail(slug, `lunch.options is empty under '${lunch.included}'; that rule sells at least one lunch`)
        for (const o of lunch.options ?? []) {
          if (addon(o.id) === undefined) fail(slug, `lunch option "${o.id}" is no Cost Planner add-on id`)
          else if (o.price !== addon(o.id)) fail(slug, `lunch option "${o.id}" is ${o.price}, but the Cost Planner's "${o.id}" add-on is ${addon(o.id)}`)
        }
      }
      const reg = cp.fees.find((f) => !f.note && typeof f.amount === 'number')?.amount
      if (sb.rates.registration !== reg) fail(slug, `rates.registration is ${sb.rates.registration}, but the Cost Planner's fee is ${reg}`)
      if (sb.rates.completeCare != null) {
        const cc = '$' + sb.rates.completeCare.toLocaleString('en-US')
        if (!cp.fees.some((f) => f.note && f.label.includes(cc)))
          fail(slug, `rates.completeCare ${cc} appears in none of the Cost Planner's fee notes`)
      }
      const rise = sb.registrationRise
      if (rise != null) {
        const d = rise.afterDate
        const real = ISO.test(d) && new Date(noon(d)).toISOString().slice(0, 10) === d
        const firstDay = [...sessions.values()].flatMap((x) => x.dates ?? []).sort()[0]
        if (!real) fail(slug, `registrationRise.afterDate "${d}" is not a real YYYY-MM-DD date`)
        else if (+d.slice(0, 4) !== sb.season.year) fail(slug, `registrationRise.afterDate ${d} is not in season.year ${sb.season.year}`)
        else if (firstDay && d >= firstDay) fail(slug, `registrationRise.afterDate ${d} is not before the first camp day, ${firstDay}`)
        if (!(typeof rise.amount === 'number' && rise.amount > sb.rates.registration))
          fail(slug, `registrationRise.amount ${rise.amount} is not above rates.registration ${sb.rates.registration}`)
        else {
          const ra = '$' + rise.amount.toLocaleString('en-US')
          if (!cp.fees.some((f) => f.note && f.label.includes(ra)))
            fail(slug, `registrationRise.amount ${ra} appears in none of the Cost Planner's fee notes`)
        }
      }
    }
    const h = sb.hours
    if (!(h.careOpen < h.campStart && h.campStart < h.lunchStart && h.lunchStart < h.lunchEnd && h.lunchEnd < h.campEnd && h.campEnd < h.careClose))
      fail(slug, 'hours are not in order careOpen < campStart < lunchStart < lunchEnd < campEnd < careClose')
  }
}

if (fails.length) {
  for (const f of fails) console.log(`  ✗ ${f}`)
  console.log(`\ncheck:summerbuilder — ${fails.length} failure(s)`)
  process.exit(1)
}
console.log(`check:summerbuilder — ${schools} school(s) with a Schedule Builder, ${rows} camp rows, all consistent`)
