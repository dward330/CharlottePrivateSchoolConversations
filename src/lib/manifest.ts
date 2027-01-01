// Typed access + derived views over the generated research manifest.
// Everything here is data-driven: new topics/schools that appear in schools.json
// (and new metrics via metrics.ts) flow through with no code changes.

import raw from '../data/schools.json'
import { BRANDS, brandFor, type Brand } from '../data/brands.ts'
import { COMPARE_DEFAULT_SCHOOLS, normalizeMetric, orderTopicSlugs, type Metric } from './metrics.ts'
import type { Manifest, School, Topic } from './types.ts'
import type { Division } from '../data/metricValues.ts'

const manifest = raw as Manifest

export const schools: School[] = manifest.schools

/**
 * Whether a school teaches grades 9-12. Everything defaults to true: only a
 * PreK-8 school carries `hasHighSchool: false` in BRANDS (data/brands.ts, which
 * explains why the flag lives there and not in the generated manifest).
 */
export function hasHighSchool(slug: string): boolean {
  return BRANDS[slug]?.hasHighSchool !== false
}

/**
 * The schools the Compare page is allowed to show — every school that teaches
 * grades 9-12.
 *
 * A PreK-8 school is excluded from Compare (user decision, 2026-09-15; the
 * exceptions, through `compareSchoolsFor` below, are plans `faithcompare` and
 * `k8compare`), because 14 of the 30 Compare rows structurally require a high
 * school to exist: the Upper School course and department counts, AP courses,
 * Upper School organizations, the two recruiting-commit rows, and all eight
 * College Support rows. Those are not gaps a research pass could fill — an 8th
 * grader applies to high school, not college.
 *
 * `0 / 8` on the Ivy League row is the sharpest illustration: it reads as "zero
 * Ivies from this school's graduates", when the truth is that no class from
 * this school has ever applied to a college. A null is unhelpful; a zero is
 * actively false.
 *
 * DERIVE FROM THIS, never from `schools`, anywhere Compare is the subject.
 * Compare.tsx reads it through `compareSchoolsFor(topic)` (below) once as
 * `pickable`, which feeds all six of its uses —
 * the slug allowlist, the toggle, the columns, the picker pills AND the two
 * visible "N schools" counts — so the columns and the counts cannot drift out
 * of step with each other later.
 *
 * Deliberately NOT used by the "More schools" navigation row on a school page
 * (SchoolDetail.tsx): that row is how a reader reaches a dossier, not a Compare
 * surface, and a PreK-8 school belongs in it.
 *
 * Its topic-axis sibling is `comparableTopics` below: excluding these schools
 * also leaves any area only they research with nothing to compare.
 *
 * The one sanctioned wider list is `compareSchoolsFor(topic)` below, which
 * Compare.tsx reads instead of this. For a topic in COMPARE_K8_TOPICS it adds
 * the PreK-8 schools that HOLD that topic: Trinity Episcopal on Faith &
 * Spiritual Life (plan `faithcompare`), and Trinity and Charlotte Prep on
 * Summer Programs, After School and Financial Aid & Tuition (plan
 * `k8compare`, user 2026-12-06) and Admissions (plan `admissionscompare`,
 * 2026-12-08), because those rows have meaning for a K-8 school. On every
 * other topic it is exactly this list.
 */
export const comparableSchools: School[] = schools.filter((s) => hasHighSchool(s.slug))

// Topic section headers render in the explicit TOPIC_ORDER (metrics.ts), so the
// top-level order is config-driven rather than tied to manifest/folder order.
export const topics: Topic[] = orderBySlug(manifest.topics)
export const generated = manifest.generated

function orderBySlug(list: Topic[]): Topic[] {
  const bySlug = new Map(list.map((t) => [t.slug, t]))
  return orderTopicSlugs(list.map((t) => t.slug)).map((s) => bySlug.get(s)!)
}

export function schoolBySlug(slug: string): School | undefined {
  return schools.find((s) => s.slug === slug)
}

export function topicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug)
}

export function brandOf(slug: string): Brand {
  return brandFor(slug, schoolBySlug(slug)?.name ?? slug)
}

/** Total distilled documents backing a school × topic (0 if none). */
export function docCount(topicSlug: string, schoolSlug: string): number {
  return (
    manifest.matrix.find(
      (m) => m.topic_slug === topicSlug && m.school_slug === schoolSlug,
    )?.doc_count ?? 0
  )
}

/**
 * Areas whose source files are link records, not research. Read Reviews' one
 * file per school lists its review-site links (plan `readreviews`), so it must
 * not inflate the "distilled from N source documents" figures. `docCount` still
 * counts it, because a non-zero docCount is what makes the area render.
 */
const NOT_RESEARCH_DOCS: ReadonlySet<string> = new Set(['read-reviews'])

/** `docCount`, minus link-record areas — for the "N source documents" figures. */
export function researchDocCount(topicSlug: string, schoolSlug: string): number {
  return NOT_RESEARCH_DOCS.has(topicSlug) ? 0 : docCount(topicSlug, schoolSlug)
}

/** Topics that actually have research for a given school, in manifest order. */
export function topicsForSchool(schoolSlug: string): Topic[] {
  return topics.filter((t) => docCount(t.slug, schoolSlug) > 0)
}

/**
 * Sections that render like an area but are never COUNTED as one, because the
 * side contents list shows them outside its "Research areas" label and the figure
 * must equal what a parent counts there. Read Reviews (user, 2026-12-31) sits
 * below the list and is links out, not research. School at a Glance (user,
 * 2027-01-01) sits above it, between the Welcome Video and Latest News. The one
 * definition behind every "N research areas" figure: Home's stat tile and school
 * cards, the school page header and the meta descriptions. The sections
 * themselves still render and keep their places in the contents list, which read
 * `topicsForSchool`. The `/add-school` area floor is separate and does count
 * School at a Glance.
 */
const NOT_COUNTED_AREAS: ReadonlySet<string> = new Set(['read-reviews', 'school-at-a-glance'])

const isCountedArea = (t: Topic): boolean => !NOT_COUNTED_AREAS.has(t.slug)

/** How many research areas a school has, for every figure that states it. */
export function researchAreaCount(schoolSlug: string): number {
  return topicsForSchool(schoolSlug).filter(isCountedArea).length
}

/**
 * Research areas deliberately kept OFF Compare even though a comparable school
 * holds them — an EDITORIAL deferral, distinct from the derived PreK-8
 * exclusion below. Learning Support & Student Services joined 2026-10-20
 * (Hickory Grove only) and the user deferred Compare for it ("lets not include
 * the compare tool/button just yet"). It is filtered out of `comparableTopics`
 * (pills, home grid, Compare meta description) and gates the dossier's
 * "Compare on …" button. When Compare is wanted, delete the entry.
 *
 * Read Reviews joined 2026-11-25 (plan `readreviews`): it is links out to
 * review sites, with nothing to compare, so it stays off Compare for good.
 */
// International Travel was deferred the same way 2026-10-11 and moved onto
// Compare 2026-10-26 (plan `globalcompare`).
// Faith & Spiritual Life was deferred 2026-11-26 and moved onto Compare by plan
// `faithcompare` (2026-11-30), opening on the schools that hold it (see
// COMPARE_HOLDER_DEFAULT_TOPICS below).
// Learning Support & Student Services moved onto Compare 2026-12-07 (plan
// `lscompare`), also opening on the schools that hold it.
// School at a Glance joined 2026-12-14 (plan `addschoolglanceccd`): its Compare
// rows come later, in their own plan (user, 2026-12-14), so the area is off
// Compare until then.
// Transportation & Carpool joined 2026-12-23 (plan `transportccd`), the same way:
// each school's four Compare values wait, typed and unrendered, in its data file.
export const COMPARE_DEFERRED_TOPICS: ReadonlySet<string> = new Set([
  'read-reviews',
  'school-at-a-glance',
  'transportation',
])

/**
 * The topics the Compare page is allowed to offer — every research area that at
 * least one COMPARABLE school has research for.
 *
 * `comparableSchools` filters Compare's columns; this filters its topics, and the
 * two must agree. A topic only PreK-8 schools research would otherwise survive
 * as a pill whose table is all-"n/a" columns, because every school holding it
 * has been excluded. Today that removes exactly `high-school-placement`, which
 * only Trinity Episcopal (PreK-8) holds. It is derived rather than a hardcoded
 * slug, so a second PreK-8-only area drops off with no code change — absence of
 * data, not a conditional. It also drops every COMPARE_DEFERRED_TOPICS entry.
 *
 * DERIVE FROM THIS, never from `topics`, anywhere Compare is the subject.
 * Compare.tsx reads it for its pills, its default topic and its `?topic=`
 * validation; Home.tsx reads it for the "What you can compare" grid, whose every
 * cell links into Compare. `topics` itself is untouched — the area is real, keeps
 * its slot on a dossier, and still counts in the home lede's area total.
 */
export const comparableTopics: Topic[] = topics.filter(
  (t) =>
    !COMPARE_DEFERRED_TOPICS.has(t.slug) &&
    comparableSchools.some((s) => docCount(t.slug, s.slug) > 0),
)

/**
 * Compare topics that open on THE SCHOOLS THAT HOLD THEM rather than on
 * COMPARE_DEFAULT_SCHOOLS (plan `faithcompare`, user 2026-11-30). Faith &
 * Spiritual Life is held only by faith-based schools, so the general default
 * would open on columns that are all "N/A". The default is derived from the
 * research, never typed: a seventh faith school joins it with no code change.
 *
 * Learning Support & Student Services joined 2026-12-07 (plan `lscompare`):
 * seven of the twelve Compare high schools hold it (SouthLake since 2026-12-27),
 * so it opens on those seven.
 */
export const COMPARE_HOLDER_DEFAULT_TOPICS: ReadonlySet<string> = new Set([
  'faith-spiritual-life',
  'learning-support',
])

/**
 * Compare topics on which a PreK-8 school that holds the topic joins the
 * picker (plan `k8compare`, user 2026-12-06; Faith first, plan `faithcompare`).
 * Every row on these topics means the same thing for a school that ends at
 * grade 8: camps, after-school care, tuition and aid. The tuition rows that
 * need a high school render "Ends at grade 8" (`missingDivisions` below).
 *
 * The other topics stay closed to K-8 schools: Course Offerings, Clubs and
 * Arts have rows written around the Upper School, and Sports and College
 * Support do not apply to a school that ends at grade 8.
 *
 * Separate from COMPARE_HOLDER_DEFAULT_TOPICS, which decides only the DEFAULT
 * selection. Every roster school holds Summer, After School and Financial Aid,
 * so making them holder-default would open those topics on all 14 columns.
 */
export const COMPARE_K8_TOPICS: ReadonlySet<string> = new Set([
  'faith-spiritual-life',
  'summer-programs',
  'after-school',
  'financial-aid-tuition',
  // Admissions (plan `admissionscompare`, 2026-12-08): deadlines, fees, tests
  // and priority mean the same for a K-8 school; its 9th-grade, visit,
  // interview and recommendation rows read "Ends at grade 8".
  'admissions',
])

/**
 * Does this topic have its own default selection (its holders)? Admissions
 * does not: it opens on the six default schools, the same as College Support
 * (user, 2026-12-08, replacing the all-schools default plan `admissionscompare`
 * shipped with). Its picker still offers all 14 (COMPARE_K8_TOPICS).
 * A link into such a topic passes `compareDefaultSlugsFor(topic)` rather than
 * the standing six-school peer set.
 */
export function hasTopicDefault(topicSlug: string): boolean {
  return COMPARE_HOLDER_DEFAULT_TOPICS.has(topicSlug)
}

export type { Division }

/**
 * The divisions a row needs that this school does not teach. `upper` is
 * missing for a PreK-8 school (`hasHighSchool: false`), and `lower` and
 * `middle` for a school that starts at grade 9 (`hasLowerGrades: false` in
 * BRANDS). `tk`, the year before kindergarten, is missing for that same
 * school and for one whose youngest grade is kindergarten (`hasTk: false`,
 * plan `admissionscompare`). A non-empty answer means the cell is null by
 * structure, and Compare renders "Ends at grade 8" / "Starts at grade 9" /
 * "No TK" rather than N/A, which would read as research not done yet (plan
 * `k8compare`). Derived, never typed: no sentinel string goes in the data.
 * `scripts/check_tuition_rows.mjs` and `check_admissions_compare_rows.mjs`
 * mirror it; keep all three identical.
 */
export function missingDivisions(slug: string, needs: readonly Division[] = []): Division[] {
  return needs.filter((d) => {
    if (d === 'upper') return !hasHighSchool(slug)
    if (d === 'tk') return BRANDS[slug]?.hasLowerGrades === false || BRANDS[slug]?.hasTk === false
    return BRANDS[slug]?.hasLowerGrades === false
  })
}

/** Every roster school with research for a topic, in manifest order, PreK-8 included. */
export function topicHolders(topicSlug: string): School[] {
  return schools.filter((s) => docCount(topicSlug, s.slug) > 0)
}

/**
 * The schools Compare's picker offers on a topic. For a COMPARE_K8_TOPICS
 * topic, every comparable school PLUS any holder that `comparableSchools`
 * excludes (Trinity Episcopal and Charlotte Prep, PreK-8), in manifest order:
 * those rows have meaning for a K-8 school, so it is offered there and on no
 * other topic. Otherwise exactly `comparableSchools`.
 */
export function compareSchoolsFor(topicSlug: string | null): School[] {
  if (!topicSlug || !COMPARE_K8_TOPICS.has(topicSlug)) return comparableSchools
  const holders = new Set(topicHolders(topicSlug).map((s) => s.slug))
  return schools.filter((s) => holders.has(s.slug) || comparableSchools.includes(s))
}

/**
 * The default selection on a topic: its holders for a holder-default topic,
 * otherwise the comparable schools named in COMPARE_DEFAULT_SCHOOLS.
 */
export function compareDefaultSlugsFor(topicSlug: string | null): string[] {
  if (topicSlug && COMPARE_HOLDER_DEFAULT_TOPICS.has(topicSlug)) {
    return topicHolders(topicSlug).map((s) => s.slug)
  }
  return comparableSchools.map((s) => s.slug).filter((s) => COMPARE_DEFAULT_SCHOOLS.includes(s))
}

export type MetricCoverage = {
  metric: Metric
  /** Schools (slugs) with at least one document for this metric. */
  schools: Set<string>
  /** Total schools covering — used for ordering. */
  coverage: number
}

/**
 * The canonical metric axis for a topic: every distinct metric any school has
 * research on, ordered by how many schools cover it (broadest first) then label.
 */
export function metricsForTopic(topicSlug: string): MetricCoverage[] {
  const byKey = new Map<string, MetricCoverage>()
  for (const doc of manifest.documents) {
    if (doc.topic_slug !== topicSlug) continue
    const metric = normalizeMetric(topicSlug, doc.subtopic)
    if (!metric) continue
    let entry = byKey.get(metric.key)
    if (!entry) {
      entry = { metric, schools: new Set(), coverage: 0 }
      byKey.set(metric.key, entry)
    }
    entry.schools.add(doc.school_slug)
  }
  const list = [...byKey.values()]
  for (const e of list) e.coverage = e.schools.size
  list.sort(
    (a, b) => b.coverage - a.coverage || a.metric.label.localeCompare(b.metric.label),
  )
  return list
}

/** Does this school have research on this metric within the topic? */
export function schoolHasMetric(
  topicSlug: string,
  schoolSlug: string,
  metricKey: string,
): boolean {
  return manifest.documents.some(
    (d) =>
      d.topic_slug === topicSlug &&
      d.school_slug === schoolSlug &&
      normalizeMetric(topicSlug, d.subtopic)?.key === metricKey,
  )
}

/** Parent-facing metric labels a school covers within a topic (for detail chips). */
export function schoolMetricsInTopic(topicSlug: string, schoolSlug: string): Metric[] {
  const seen = new Set<string>()
  const out: Metric[] = []
  for (const doc of manifest.documents) {
    if (doc.topic_slug !== topicSlug || doc.school_slug !== schoolSlug) continue
    const metric = normalizeMetric(topicSlug, doc.subtopic)
    if (!metric || seen.has(metric.key)) continue
    seen.add(metric.key)
    out.push(metric)
  }
  return out
}

export type ProjectStats = {
  schools: number
  topics: number
  documents: number
}

export function projectStats(): ProjectStats {
  return {
    schools: schools.length,
    topics: topics.filter(isCountedArea).length,
    documents: manifest.documents.filter((d) => !NOT_RESEARCH_DOCS.has(d.topic_slug)).length,
  }
}
