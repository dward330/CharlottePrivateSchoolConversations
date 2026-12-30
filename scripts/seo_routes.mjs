#!/usr/bin/env node
/**
 * The one list of routes that get a pre-rendered, indexable page — derived from
 * the generated manifest so it cannot go stale when a school is added.
 *
 * Three consumers share it deliberately: scripts/prerender.mjs (writes the
 * files), scripts/gen_seo_files.mjs (lists them in sitemap.xml), and
 * scripts/check_seo.mjs (asserts every one exists on disk). If they each
 * derived their own list, a school could be pre-rendered but missing from the
 * sitemap — or listed in the sitemap but 404 on the site — and nothing would
 * notice.
 *
 * ENGLISH ONLY, by decision (.claude/plans/seo.md). The other nine locales keep
 * working exactly as before, via ?lang= plus client rendering; they are
 * advertised on each page with hreflang rather than given their own URLs.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
// The Compare page's own default topic, imported rather than re-derived: the
// manifest's topic array is folder order and TOPIC_ORDER is dossier reading
// order, and the Compare landing matches NEITHER (see COMPARE_DEFAULT_TOPIC).
// Importing the one constant both sides read keeps the pre-rendered canonical
// URL and the page a reader actually lands on from drifting apart.
import { COMPARE_DEFAULT_TOPIC } from '../src/lib/metrics.ts'
import { BRANDS } from '../src/data/brands.ts'

const here = dirname(fileURLToPath(import.meta.url))
export const REPO_ROOT = resolve(here, '..')

/** Public origin — matches public/CNAME and SITE_ORIGIN in src/lib/head.ts. */
export const SITE_ORIGIN = 'https://charlotteschoolinsights.com'

const manifest = JSON.parse(
  readFileSync(resolve(REPO_ROOT, 'src/data/schools.json'), 'utf8'),
)

/**
 * The schools the Compare page can actually render, mirroring `comparableSchools`
 * in src/lib/manifest.ts — a PreK-8 school is excluded from Compare (user
 * decision, 2026-09-15; the exceptions are the COMPARE_K8_TOPICS, plans
 * `faithcompare` and `k8compare`, which this indexed College Support page never
 * shows), so naming
 * one in ?schools= advertises a column the app will never draw.
 *
 * This reads BRANDS rather than re-listing slugs because that is where the
 * `hasHighSchool` flag lives, and it deliberately does NOT filter the per-school
 * routes below: a PreK-8 school still gets its own indexable dossier page. Only
 * the Compare selection is filtered.
 *
 * Getting this wrong is invisible in the app and visible only to crawlers: the
 * canonical, the hreflang alternates and the sitemap would all advertise a
 * Compare URL carrying a slug that produces no column.
 */
const comparableSlugs = manifest.schools
  .map((s) => s.slug)
  .filter((slug) => BRANDS[slug]?.hasHighSchool !== false)

/**
 * Every indexable route, as root-relative paths in trailing-slash directory
 * form — the form a static host serves natively as `<path>index.html` with a
 * 200, which is the entire point of pre-rendering (see the plan: the 404.html
 * SPA trick serves a real 404 status and Google won't index it).
 *
 * `changefreq`/`priority` are advisory hints only; search engines largely
 * ignore them, but they cost nothing and make the sitemap self-documenting.
 *
 * DELIBERATELY ABSENT: `/school/<slug>/admissions-checklist/`. It is a print
 * utility keyed by a `?band=` query parameter, its content is already on the
 * school page it exports from, and listing it would multiply the sitemap by
 * school × band for pages nobody should land on from search. `check:seo` cannot
 * fail on a route it was never told about, so this is an omission by choice
 * rather than an oversight — hence this note.
 *
 * KNOWN CONSEQUENCE, accepted 2026-08-30: because this repo has **no
 * `404.html`** (there never has been one — every reachable route is
 * pre-rendered instead), "absent from ROUTES" also means "**deep links to it
 * 404 in production**". GitHub Pages serves its own error page and the SPA
 * never boots. Clicking "Export checklist" from the school page works
 * perfectly — verified live in all nine locales — so only a pasted or shared
 * URL fails. That was judged acceptable for a print utility nobody should
 * reach from search, and the fix was deliberately NOT taken.
 *
 * Anyone reconsidering should know the three measured obstacles, so they are
 * not rediscovered:
 *
 *   1. The sheet renders **14.4–14.9 KB**, under the 20 KB `MIN_BYTES` floor
 *      in both prerender.mjs and check_seo.mjs — pre-rendering it as-is fails
 *      the build, the same failure class as commit a868754.
 *   2. `src/lib/head.ts` has **no branch for this route** (only `school` and
 *      `compare`), so it falls back to the site-default title and a canonical
 *      pointing at `/` — which check_seo.mjs rejects independently of the byte
 *      floor, on both counts.
 *   3. Reachability and indexability are **separate concerns**. A `404.html`
 *      fallback would fix reachability alone and leave this sitemap decision
 *      intact; adding the route here fixes both but reverses the rationale
 *      above and forces a school × band fan-out decision.
 */
export const ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  // The Start Here wizard's first screen (plan `startherewizard`). It is a short
  // page by design, so it has its own byte floor and a sentence that must be there.
  // The floor for every other page is unchanged.
  {
    path: '/start/',
    changefreq: 'monthly',
    priority: '0.9',
    minBytes: 11_400,
    mustContain: 'Find the schools to look at first',
  },
  {
    path: '/compare/',
    changefreq: 'weekly',
    priority: '0.9',
    // Compare renders the schools named in ?schools=, and a BARE /compare/ has
    // NONE — the table draws zero columns, so the page pre-renders as an 8 KB
    // shell of empty controls with nothing to index. (Compare.tsx has no
    // all-schools default, and giving it one is out of scope for this plan.)
    //
    // So the indexable compare URL carries the same selection the in-app
    // "Compare" nav link uses: every school, first topic. `query` is appended
    // to `path` for the visit, for the canonical link, AND for the sitemap —
    // all three agree deliberately. Pointing canonical at the bare /compare/
    // instead would advertise a URL that renders an empty table, and a reader
    // arriving there would watch the six-school table they saw in the search
    // result blank out the moment JavaScript booted.
    // Built with URLSearchParams, exactly as toCompare() in src/lib/router.ts
    // and metaForRoute() in src/lib/head.ts build it — so the comma separating
    // the slugs is percent-encoded (%2C) in all three. Hand-writing the query
    // with a literal comma here would produce a canonical URL that differs
    // from the one the page itself declares, which check:seo rejects.
    query:
      '?' +
      new URLSearchParams({
        topic: COMPARE_DEFAULT_TOPIC,
        schools: comparableSlugs.join(','),
      }).toString(),
  },
  ...manifest.schools.map((s) => ({
    path: `/school/${s.slug}/`,
    changefreq: 'monthly',
    priority: '0.8',
    school: s,
  })),
]

/**
 * Locales the app can render, for the sitemap's hreflang alternates. Mirrors
 * TRANSLATED in src/lib/i18n.ts. Kept as a literal rather than imported because
 * these scripts run on a plain Node parse of the repo, and check_seo.mjs
 * asserts the two lists still agree — so drift fails loudly instead of quietly
 * under-advertising a shipped language.
 */
export const LOCALES = ['en', 'es', 'bn', 'ht', 'te', 'fr', 'fa', 'it', 'hi', 'ar']

/**
 * Absolute canonical URL for a route, optionally pinned to a locale via ?lang=.
 * Takes the ROUTE (not a bare path) so a route carrying its own query — compare
 * — is canonicalised WITH it, and the ?lang= param is joined with '&' rather
 * than a second '?'.
 */
export function urlFor(route, lang) {
  const query = route.query ?? ''
  const base = SITE_ORIGIN + route.path + query
  // English is the default and clears the param (see syncUrl() in i18n.ts), so
  // the English URL is the bare one — and the canonical one.
  if (!lang || lang === 'en') return base
  return `${base}${query ? '&' : '?'}lang=${lang}`
}
