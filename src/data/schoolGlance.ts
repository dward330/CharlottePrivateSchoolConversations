// Structured data for the "School at a Glance" research area — seven cards in a
// fixed order: size and class size, the faculty, the families who stay,
// accreditation and leadership, the school's finances, its history, and the
// questions to ask on the tour. Every card is optional per school, and a card
// with zero items is omitted.
//
// From the design project page "School at a Glance Section" (approved by the
// user 2026-12-14, plan `addschoolglanceccd`), built first for Charlotte
// Country Day. It reuses the Learning Support card vocabulary (`ls-*` classes)
// on purpose, and adds only `sg-fig` (the figure in a grid cell) and `sg-year`
// (the year chip). The section sits after the Welcome Video and before Latest
// News, the one research area above the news. It is off Compare
// (COMPARE_DEFERRED_TOPICS) until its rows get their own plan, and it is
// counted in the /add-school area floor (user, 2026-12-14).
//
// The rules that shape every type below (see ./schoolGlance/README.md):
//
//  - ONLY THE SCHOOL'S OWN LIVE PAGES ARE EVIDENCE. No third-party page. A
//    school PDF is a source too, but when it disagrees with a live page, the
//    live page wins (2026-12-06 rule). Every card's `sources` lists the
//    specific pages, never a bare homepage.
//  - A GAP IS SHOWN, NEVER BLANK. A basic fact the school's pages do not state
//    is a cell with `status: 'notStated'`, which renders a dashed NOT STATED
//    chip in place of the figure. That is not the same claim as "not true".
//  - FIGURES ARE COPIED CHAR-FOR-CHAR from the school's page, authored once.
//  - NO CROSS-SCHOOL COMPARISONS. A school's "largest in NC" or "first in the
//    area" is left out: the page says what THIS school does.
//  - NO STUDENT IS NAMED, and no personal staff detail (phone, email, family)
//    is carried. Staff and trustees are named in their work roles only.
//  - NO FIGURE FROM ANOTHER AREA is restated (aid totals, sports teams, course
//    counts …), except the registered dependents in
//    scripts/data_dependents.json, which must match the area that also prints
//    them.
//  - RESEARCH BOOKKEEPING goes in `verify` only, which renders on the dev
//    server alone.
//  - STANDING APPROVAL (user, 2026-12-14): cells, entries, groups and questions
//    are data, so any school may carry more or different data points than the
//    design or another school shows, with no component change and no
//    per-school approval. A new card, a new cell kind, a new icon or a new tile
//    shape is drawn in the design project first.

import type { Source } from '../components/SourceRow.tsx'

/* ------------------------------------------------------------------ types -- */

/** A bold lead sentence with an optional muted follow-on. */
export type GlanceLead = {
  strong: string
  muted?: string
}

/** One stat tile. `note` is the small line under the label. */
export type GlanceStat = {
  value: string
  label: string
  note?: string
}

/** A note paragraph: optional bold opener, plain text, muted follow-on. */
export type GlanceNote = {
  strong?: string
  text?: string
  muted?: string
}

/**
 * The icon beside a grid cell's title, from the design: two heads, a line
 * chart, a monitor, a map pin, a graduation cap, a clock, a refresh arrow, a
 * globe, a bar chart, bank columns, a heart, a document. A new icon is a design
 * change: draw it in the design project first.
 */
export type GlanceIcon =
  | 'users'
  | 'chart'
  | 'monitor'
  | 'pin'
  | 'cap'
  | 'clock'
  | 'refresh'
  | 'globe'
  | 'bars'
  | 'bank'
  | 'heart'
  | 'doc'

/** Word chips beside an entry. Labels are chrome (`glance.code.<word>`). */
export type GlanceWord =
  | 'accredited'
  | 'member'
  | 'head'
  | 'leader'
  | 'board'
  | 'mission'
  | 'plan'
  | 'motto'
  | 'colors'
  | 'seal'

/**
 * A grid cell with a published figure. `value` is the figure as the school
 * prints it, authored once and never re-typed per locale.
 */
export type GlanceFigureCell = {
  icon: GlanceIcon
  title: string
  value: string
  status?: never
  text: string
}

/**
 * A grid cell for a basic fact the school's pages do not state. It renders a
 * dashed NOT STATED chip where the figure would be, never a blank.
 */
export type GlanceGapCell = {
  icon: GlanceIcon
  title: string
  value?: never
  status: 'notStated'
  text: string
}

/** A grid cell has exactly one of a figure (`value`) or `status: 'notStated'`. */
export type GlanceCell = GlanceFigureCell | GlanceGapCell

/** A year or a span of years (`1941`, `1941–45`), authored as a figure. */
export type GlanceYearChip = {
  year: string
}

/** A word chip, rendered from chrome. */
export type GlanceWordChip = {
  word: GlanceWord
}

/** The chip beside an entry: a year chip or a word chip. */
export type GlanceChip = GlanceYearChip | GlanceWordChip

/** One chip + title + optional text row. */
export type GlanceEntry = {
  chip: GlanceChip
  title: string
  text?: string
  muted?: string
}

/**
 * A run of entries, with an optional small heading ("Heads of School"). The
 * heading is research prose, not chrome: one school may group its history
 * differently from another.
 */
export type GlanceGroup = {
  heading?: string
  entries: GlanceEntry[]
}

/**
 * Every card carries `headline` (the teaser under the card title), `sources`
 * and an optional `verify` (research bookkeeping: dev server only). The fields
 * are written out on each card type, never shared through an intersection:
 * `gen_data_schema.mjs` reads `export type X = { … }` blocks as text.
 */
export type GlanceGridCard = {
  headline: string
  cells: GlanceCell[]
  note?: GlanceNote
  sources: Source[]
  verify?: string[]
}

export type GlanceEntriesCard = {
  headline: string
  groups: GlanceGroup[]
  note?: GlanceNote
  sources: Source[]
  verify?: string[]
}

export type GlanceAskCard = {
  headline: string
  questions: string[]
  /** "December 14, 2026" — the date the research was checked, as prose. */
  asOf: string
  verify?: string[]
}

/** One school's School at a Glance entry. */
export type SchoolGlanceProgram = {
  /**
   * The section takes the school's colors: `brand` for ink and fills, `gold`
   * (the second accent) for rules and badges only.
   */
  colors: { brand: string; gold: string }
  lead: GlanceLead
  /** ≤4 tiles; the strip renders nothing when empty. */
  stats: GlanceStat[]
  size?: GlanceGridCard
  faculty?: GlanceGridCard
  stay?: GlanceGridCard
  governance?: GlanceEntriesCard
  finances?: GlanceGridCard
  history?: GlanceEntriesCard
  ask?: GlanceAskCard
}

/**
 * The card contract — order is fixed across schools, and each `key` matches
 * the optional field on SchoolGlanceProgram so SchoolDetail can filter to the
 * cards a school actually has. Titles are chrome
 * (`cards.school-at-a-glance.<key>`).
 */
export const SCHOOL_GLANCE_CARDS = [
  // Retitled from "Size & Class Size" before it shipped (user, 2026-12-14), so it
  // carries no former-name link alias.
  { key: 'size', title: 'Students & Campus' },
  { key: 'faculty', title: 'The Faculty' },
  { key: 'stay', title: 'Families Who Stay' },
  { key: 'governance', title: 'Accreditation & Leadership' },
  { key: 'finances', title: 'The School’s Finances' },
  { key: 'history', title: 'History' },
  { key: 'ask', title: 'Ask the School' },
] as const satisfies readonly {
  key: 'size' | 'faculty' | 'stay' | 'governance' | 'finances' | 'history' | 'ask'
  title: string
}[]

export type SchoolGlanceCardKey = (typeof SCHOOL_GLANCE_CARDS)[number]['key']

/**
 * Cards that span the full grid row even when closed. Closed, the six content
 * cards sit two to a row (Students & Campus | Faculty, Families Who Stay | Accreditation &
 * Leadership, Finances | History) and Ask the School spans the row, as it does
 * in Learning Support and Faith & Spiritual Life (user, 2026-12-14). An open
 * card always spans the row (`.note-card[open]`), and a phone shows one column.
 */
export const WIDE_GLANCE_CARDS: ReadonlySet<SchoolGlanceCardKey> = new Set(['ask'])

/* ------------------------------------------------------------ school data -- */

/**
 * Per-school entries live in ./schoolGlance/<slug>.ts. Charlotte Country Day is
 * researched; every other school is ABSENT rather than present-and-empty, and
 * with no source-material folder the section never renders on its page.
 */
import {
  localized,
  indexOverlay,
  setOverlayIndex,
  overlayIndex,
  hasOverlay,
  type OverlayFile,
} from '../lib/localizeData.ts'
import { charlotteCountryDay } from './schoolGlance/charlotte-country-day.ts'

const PROGRAMS: Record<string, SchoolGlanceProgram> = {
  'charlotte-country-day': charlotteCountryDay,
}

/* ---------------------------------------------------------- translations -- */

/**
 * Locale overlays for this topic's prose, loaded on demand.
 *
 * MUST stand alone — `import.meta.glob` is a compile-time transform, and a
 * runtime guard around it survives into the output where `import.meta.glob` is
 * undefined, silently resolving every overlay to nothing. See afterSchool.ts.
 */
const overlayFiles = import.meta.glob<OverlayFile>('./overlays/school-at-a-glance.*.json', {
  import: 'default',
})

/** Warms the overlay for a locale; resolves once the index is ready. */
export async function loadSchoolGlanceOverlay(lang: string): Promise<void> {
  if (hasOverlay('school-at-a-glance', lang)) return
  const load = overlayFiles?.[`./overlays/school-at-a-glance.${lang}.json`]
  if (!load) {
    setOverlayIndex('school-at-a-glance', lang, undefined)
    return
  }
  try {
    setOverlayIndex('school-at-a-glance', lang, indexOverlay(await load()))
  } catch {
    // A missing or malformed overlay must not break the page: English stands in.
    setOverlayIndex('school-at-a-glance', lang, undefined)
  }
}

/**
 * The structured School at a Glance entry for a school, or undefined.
 *
 * With no overlay for `lang` this returns the English object BY REFERENCE (see
 * the identity requirement in src/lib/localizeData.ts).
 */
export function schoolGlanceProgram(slug: string, lang = 'en'): SchoolGlanceProgram | undefined {
  const en = PROGRAMS[slug]
  if (!en || lang === 'en') return en
  return localized(en, overlayIndex('school-at-a-glance', lang), slug)
}
