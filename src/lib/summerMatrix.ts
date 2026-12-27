// Compare › Summer Programs, "Camp categories" group: one row per canonical
// category, one cell per school, computed from each school's published camp
// taxonomy (`catalog.categoryFilters[].label` in src/data/summer/<slug>.ts).
//
// Each school's filter labels are its own, so an explicit alias table maps the
// English label to one or more rows; generic buckets ("Premium", "Enrichment",
// a time of day) map to null and are skipped. A category a school's filters do
// not carry but a named camp plainly is comes from SUMMER_OVERRIDES — a camp
// NAME in its catalog per row, which check:matrices asserts exists. One
// catalog is an archive and one is sports camps only; the catalog's `intro`
// already says so in translated prose, and every cell tooltip ends with it.
//
// Types only, so this loads under plain Node.

import type { SummerProgram } from '../data/summerPrograms.ts'
import type { BuiltCell } from './compareMatrix.ts'

export type SummerRowKey =
  | 'dayCamp' | 'sports' | 'stem' | 'visualArts' | 'performingArts' | 'culinary' | 'academic'
  | 'nature' | 'games' | 'faith'

export const SUMMER_ROW_KEYS: SummerRowKey[] = [
  'dayCamp', 'sports', 'stem', 'visualArts', 'performingArts', 'culinary', 'academic', 'nature', 'games', 'faith',
]

/** Filter tokens that are not categories (the implicit "all" chip). */
export const SUMMER_SKIP_TOKENS = new Set(['All', 'all'])

/** Every `categoryFilters[].label` on a school the Summer Programs picker offers → rows, or null for a generic bucket. */
export const SUMMER_CATEGORY_ALIASES: Record<string, SummerRowKey[] | null> = {
  // Cannon
  'STEM & Academics': ['stem', 'academic'],
  'Visual Arts': ['visualArts'],
  'Performance Arts': ['performingArts'],
  'Culinary': ['culinary'],
  'Sports & Games': ['sports', 'games'],
  // Carmel Christian
  'Athletics': ['sports'],
  'Arts & Crafts': ['visualArts'],
  'STEM & Engineering': ['stem'],
  'Cooking': ['culinary'],
  'Faith': ['faith'],
  'General enrichment': null,
  // Charlotte Catholic / shared
  'Sports': ['sports'],
  // Charlotte Christian
  'STEM': ['stem'],
  'Arts & crafts': ['visualArts'],
  'Themed': ['dayCamp'],
  'Academic': ['academic'],
  'Nature': ['nature'],
  'Games': ['games'],
  'Premium': null,
  // Charlotte Country Day (its eleven 2027 categories, plan ccdsummerrefresh)
  'Classic Camp, Life Skills, and Adventure': ['dayCamp'],
  'Science, STEM, and Discovery': ['stem'],
  'Engineering, Robotics, and Space': ['stem'],
  'Games and Strategy': ['games'],
  'Art and Creativity': ['visualArts'],
  'Drama, Music, and Movement': ['performingArts'],
  'Reading, Writing, and Learning': ['academic'],
  'Active Adventures': ['sports'],
  'Individual Sports': ['sports'],
  'Team Sports': ['sports'],
  'Summer at Our Farm': ['nature'],
  // Charlotte Latin
  'STEM premium': ['stem'],
  'Dance & theatre': ['performingArts'],
  // Covenant Day
  'Day Camps': ['dayCamp'],
  'Arts & Theater': ['visualArts', 'performingArts'],
  // Gaston Day
  'Day camp': ['dayCamp'],
  'Enrichment': null,
  'Arts & theatre': ['visualArts', 'performingArts'],
  'Dance': ['performingArts'],
  'Tutoring': ['academic'],
  // Hickory Grove (Summer 2023 archive). "Arts" holds one painting camp,
  // "Beyond the Brush", so it reads as visual arts.
  'Reading & Fluency': ['academic'],
  'Math': ['academic'],
  'Spanish Immersion': ['academic'],
  'Arts': ['visualArts'],
  'College Prep': ['academic'],
  // Providence Day
  'Traditional day camp': ['dayCamp'],
  'The Arts': ['visualArts'],
  'Music & theater': ['performingArts'],
  'Games & hobbies': ['games'],
  'Academic enrichment': ['academic'],
  // Trinity Episcopal (PreK-8, plan k8compare)
  'STEM & coding': ['stem'],
  'Arts & making': ['visualArts'],
  'Sports & outdoors': ['sports'],
  'TES Academy': ['academic'],
  'Games & enrichment': ['games'],
  'Performing arts': ['performingArts'],
  // Charlotte Prep, summer 2027 (plan prepsummerrefresh): the school's own three
  // headings, plus Nike Soccer Camp, which it lists apart from them. "Half-Day
  // Specialty Camps" mixes sports, STEM, art, cooking, nature and games, so it is
  // a generic bucket and those rows come from named camps (SUMMER_OVERRIDES).
  'Traditional Camps': ['dayCamp'],
  'Early School Camps': ['dayCamp'],
  'Half-Day Specialty Camps': null,
  'Nike Soccer Camp': ['sports'],
  // SouthLake Christian, summer 2026 (plan add-southlake-christian). Its camp
  // calendar has no categories, so the filters are ours. Eight reuse labels
  // above ('Sports', 'Arts & crafts', 'Performing arts', 'STEM', 'Cooking',
  // 'Academic', 'Games', 'Day camp'). "Themed & more" holds the camps whose
  // names do not say what they do (Disney, Barbie, JEFFA …): a generic bucket.
  'Themed & more': null,
}

/** Row → a camp NAME in that school's catalog, for a school whose filters are not activities. */
export const SUMMER_OVERRIDES: Record<string, Partial<Record<SummerRowKey, string>>> = {
  // A category the school's filters do not carry but a named camp plainly is.
  cannon: { dayCamp: 'Classic Summer Fun', nature: 'Farm Camp' },
  'charlotte-christian': { performingArts: 'Super Star Dance Camp' },
  'carmel-christian': {
    dayCamp: 'Carmel Castle',
    performingArts: 'Broadway Bound',
    academic: '2nd & 3rd Grade Bootcamp',
    nature: 'Ocean Explorers',
    games: 'Amazing Race',
  },
  'covenant-day': { culinary: 'The Great Covenant Day Bake Off' },
  'gaston-day': { culinary: 'Ice Cream and Popsicles — FULL, waitlist' },
  'providence-day': { culinary: 'Ice Cream Camp', nature: 'Ocean Critters Adventure' },
  'charlotte-latin': { games: 'Junior Master Chess Camp' },
  // A cooking camp filed under "Games & enrichment" (plan k8compare).
  'trinity-episcopal': { culinary: 'Farm to Fork' },
  // Prep's half-day specialty camps, one per row (plan prepsummerrefresh, 2027 slate).
  'charlotte-prep': {
    sports: 'Soccer Skills Camp',
    stem: 'Innovation & Design Camp',
    visualArts: 'Messy Art Camp',
    culinary: 'Little Chefs Cooking Camp',
    nature: 'Nature & Exploration Camp',
    games: 'Chess & Board Games Camp',
  },
  // A cooking camp filed under "Classic Camp, Life Skills, and Adventure".
  'charlotte-country-day': { culinary: 'Cooking Around the World with Ms. Alfano' },
  // A worship dance camp, filed under "Performing arts" (plan add-southlake-christian).
  'southlake-christian': { faith: 'Lyrical Worship Dance Camp' },
}

/**
 * The one caveat a parent needs under a summer cell, keyed per school and rendered
 * from a chrome key (`compare.summer.note_<kind>`): our list is a SAMPLE of the
 * school's full catalog (so an absent category may still be offered), it is the
 * school's 2023 catalog (the last one published openly), or the slate is sports
 * camps only. Schools not listed here get the default note.
 */
export type SummerCatalogNote = 'sample' | 'archive' | 'sportsOnly'
export const SUMMER_CATALOG_NOTES: Record<string, SummerCatalogNote> = {
  'hickory-grove-christian': 'archive',
  'charlotte-catholic': 'sportsOnly',
}

/** A Yes carries the matching filter indexes and/or the override camp names. */
export type SummerCell = BuiltCell & { filterIndexes?: number[]; camps?: string[] }
export type SummerMatrixRow = { key: SummerRowKey; count: number; cells: Record<string, SummerCell> }
export type SummerMatrix = {
  rows: SummerMatrixRow[]
  unmapped: { slug: string; label: string }[]
  /** Override camp names not found in the school's catalog. */
  missingOverrides: { slug: string; key: SummerRowKey; name: string }[]
  unusedAliases: string[]
}

export function buildSummerMatrix(programs: Record<string, SummerProgram | undefined>): SummerMatrix {
  const slugs = Object.keys(programs)
  const unmapped: SummerMatrix['unmapped'] = []
  const missingOverrides: SummerMatrix['missingOverrides'] = []
  const used = new Set<string>()
  const rows: SummerMatrixRow[] = SUMMER_ROW_KEYS.map((key) => ({ key, count: 0, cells: {} }))
  for (const slug of slugs) {
    const cat = programs[slug]?.catalog
    if (!cat) {
      for (const r of rows) r.cells[slug] = { state: 'na' }
      continue
    }
    const hits = new Map<SummerRowKey, number[]>()
    cat.categoryFilters.forEach((f, i) => {
      if (SUMMER_SKIP_TOKENS.has(f.token)) return
      if (!(f.label in SUMMER_CATEGORY_ALIASES)) {
        unmapped.push({ slug, label: f.label })
        return
      }
      used.add(f.label)
      for (const k of SUMMER_CATEGORY_ALIASES[f.label] ?? []) hits.set(k, [...(hits.get(k) ?? []), i])
    })
    const overrides = SUMMER_OVERRIDES[slug] ?? {}
    const names = new Set(cat.camps.map((c) => c.name))
    for (const r of rows) {
      const idx = hits.get(r.key)
      const camp = overrides[r.key]
      if (camp && !names.has(camp)) missingOverrides.push({ slug, key: r.key, name: camp })
      const camps = camp && names.has(camp) ? [camp] : undefined
      if (idx || camps) {
        r.count++
        r.cells[slug] = { state: 'yes', ...(idx ? { filterIndexes: idx } : {}), ...(camps ? { camps } : {}) }
      } else r.cells[slug] = { state: 'notListed' }
    }
  }
  return {
    rows,
    unmapped,
    missingOverrides,
    unusedAliases: Object.keys(SUMMER_CATEGORY_ALIASES).filter((l) => !used.has(l)),
  }
}
