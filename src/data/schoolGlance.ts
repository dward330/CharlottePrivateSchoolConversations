// Structured data for the "School at a Glance" research area — five cards in a
// fixed order: size and class size, the faculty, accreditation and
// leadership, the school's finances and its history. Every card is optional per school, and a card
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
//    specific pages, never a bare homepage. For a financial fact the site does
//    not publish, the school's own Form 990, read on ProPublica Nonprofit
//    Explorer, is the secondary source (user, 2026-12-15).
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
  /**
   * The school's OWN live page about what the title names (a plan, a vision,
   * a capital campaign). The title becomes the link (user, 2026-12-15), as on
   * an entry. Never a third-party site.
   */
  href?: string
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
  /** As on a figure cell: the school's own page about what the title names. */
  href?: string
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
  /**
   * The school's OWN page about this entry (a strategic plan, a mission page),
   * when the card names something it does not explain. The title becomes the
   * link (user, 2026-12-15). Never a third-party site.
   */
  href?: string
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

/** One school's School at a Glance entry. */
export type SchoolGlanceProgram = {
  /**
   * The section takes the school's colors: `brand` for ink and fills, `gold`
   * (the second accent) for rules and badges only.
   */
  colors: { brand: string; gold: string }
  // No section lead (user, 2026-12-15): it restated the tiles and cards.
  /** ≤4 tiles; the strip renders nothing when empty. */
  stats: GlanceStat[]
  /**
   * The size cells as plain numbers, read only by the Start Here wizard. It never
   * renders. Each one restates a cell in `size`, and `npm run check:wizard`
   * fails when they disagree. `perTeacher` is null when the school publishes no
   * ratio. When it publishes a range, `perTeacherRange` holds it and is what a
   * parent reads; `perTeacher` is then the one number used to put schools in order.
   */
  numbers: {
    students: number
    perTeacher: number | null
    perTeacherRange?: { from: number; to: number }
    perTeacherMiddle?: number
    /** Who the school counts, when its ratio is not per teacher. */
    ratioOf?: 'faculty' | 'instructor'
  }
  size?: GlanceGridCard
  faculty?: GlanceGridCard
  governance?: GlanceEntriesCard
  finances?: GlanceGridCard
  history?: GlanceEntriesCard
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
  // Families Who Stay was removed (user, 2026-12-15): its re-enrollment and
  // alumni figures are stat tiles, so the card only repeated them.
  { key: 'governance', title: 'Accreditation & Leadership' },
  { key: 'finances', title: 'The School’s Finances' },
  { key: 'history', title: 'History' },
  // Ask the School was removed (user, 2026-12-15): the section is about the
  // school, and its gaps already show as NOT STATED cells.
] as const satisfies readonly {
  key: 'size' | 'faculty' | 'governance' | 'finances' | 'history'
  title: string
}[]

export type SchoolGlanceCardKey = (typeof SCHOOL_GLANCE_CARDS)[number]['key']

/**
 * Whether a card spans the full grid row when closed. Closed cards sit two to
 * a row and the row never has a gap (user, 2026-12-15): when a school's card
 * count is odd, its last card spans the row (History, for a school with all
 * five). An open card always spans the row (`.note-card[open]`), and a phone
 * shows one column.
 */
export function glanceCardIsWide(index: number, cardCount: number): boolean {
  return cardCount % 2 === 1 && index === cardCount - 1
}

/* ------------------------------------------------------------ school data -- */

/**
 * Per-school entries live in ./schoolGlance/<slug>.ts. Charlotte Country Day
 * (plan addschoolglanceccd), Charlotte Latin (plan addschoolglancelatin),
 * Providence Day (plan addschoolglancepd), Charlotte Christian (plan
 * addschoolglancecc), Cannon (plan addschoolglancecannon), Davidson Day
 * (plan addschoolglancedd), Charlotte Catholic (plan addschoolglancecchs),
 * Carmel Christian (plan addschoolglancecm), Covenant Day (plan
 * addschoolglancecovenant), Hickory Grove Christian (plan
 * addschoolglancehg, four cards: it publishes no finances), Gaston Day
 * (plan addschoolglancegds), Charlotte Prep (plan addschoolglanceprep, the
 * area's first K–8 school) and Trinity Episcopal (plan addschoolglancetrinity,
 * the second K–8 school) are researched, and SouthLake Christian arrived with
 * the section (plan add-southlake-christian, four cards: it publishes no
 * finances), so every roster school now holds the
 * area. A school added later is ABSENT until researched, rather than
 * present-and-empty, and with no source-material folder the section never
 * renders on its page.
 */
import {
  localized,
  indexOverlay,
  setOverlayIndex,
  overlayIndex,
  hasOverlay,
  type OverlayFile,
} from '../lib/localizeData.ts'
import { cannon } from './schoolGlance/cannon.ts'
import { carmelChristian } from './schoolGlance/carmel-christian.ts'
import { charlotteCatholic } from './schoolGlance/charlotte-catholic.ts'
import { charlotteChristian } from './schoolGlance/charlotte-christian.ts'
import { charlotteCountryDay } from './schoolGlance/charlotte-country-day.ts'
import { charlotteLatin } from './schoolGlance/charlotte-latin.ts'
import { charlottePrep } from './schoolGlance/charlotte-prep.ts'
import { covenantDay } from './schoolGlance/covenant-day.ts'
import { davidsonDay } from './schoolGlance/davidson-day.ts'
import { gastonDay } from './schoolGlance/gaston-day.ts'
import { hickoryGroveChristian } from './schoolGlance/hickory-grove-christian.ts'
import { providenceDay } from './schoolGlance/providence-day.ts'
import { southlakeChristian } from './schoolGlance/southlake-christian.ts'
import { trinityEpiscopal } from './schoolGlance/trinity-episcopal.ts'

const PROGRAMS: Record<string, SchoolGlanceProgram> = {
  cannon,
  'carmel-christian': carmelChristian,
  'charlotte-catholic': charlotteCatholic,
  'charlotte-christian': charlotteChristian,
  'charlotte-country-day': charlotteCountryDay,
  'charlotte-latin': charlotteLatin,
  'charlotte-prep': charlottePrep,
  'covenant-day': covenantDay,
  'davidson-day': davidsonDay,
  'gaston-day': gastonDay,
  'hickory-grove-christian': hickoryGroveChristian,
  'providence-day': providenceDay,
  'southlake-christian': southlakeChristian,
  'trinity-episcopal': trinityEpiscopal,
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
