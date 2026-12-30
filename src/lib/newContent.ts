/**
 * NEW flags that expire on their own (plan `newflags`).
 *
 * Every lookup reads `Date.now()` in the browser at render time, so a flag
 * appears for NEW_FLAG_DAYS from its entry's `addedOn` and then disappears
 * with no redeploy. Static output never carries one: the pre-render pass
 * (scripts/prerender.mjs) and the design capture (scripts/design_capture.mjs)
 * set `window.__cscHideNewFlags = true` before the app loads, and every lookup
 * returns false while it is set. A pre-rendered page served months after its
 * build, or a crawler snippet, therefore cannot show a stale NEW.
 *
 * Imports cleanly under plain Node (no import.meta.glob), so
 * scripts/check_new_content.mjs can test it.
 */
import { NEW_CONTENT, newContentFixture, type NewContentEntry } from '../data/newContent.ts'

/** How many days a NEW flag shows, counting its `addedOn` as day 1. */
export const NEW_FLAG_DAYS = 30

const DAY_MS = 86_400_000

declare global {
  interface Window {
    /** Set by prerender and design capture: no NEW flag renders while true. */
    __cscHideNewFlags?: boolean
  }
}

/** Epoch ms of 00:00 UTC on a 'YYYY-MM-DD' date, or null when it is not a real date. */
export function utcDayStart(addedOn: string | undefined): number | null {
  if (typeof addedOn !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(addedOn)) return null
  const [y, m, d] = addedOn.split('-').map(Number)
  const start = Date.UTC(y, m - 1, d)
  const back = new Date(start)
  // Date.UTC rolls '2026-02-30' over to March 2; reject anything that rolled.
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== m - 1 || back.getUTCDate() !== d) return null
  return start
}

/**
 * True while `now` falls in [addedOn 00:00 UTC, + NEW_FLAG_DAYS days). False
 * for a malformed or impossible date, and before the date (a future-dated
 * entry waits). Both sides are UTC epoch ms, so the visitor's timezone never
 * enters; only their clock does.
 */
export function isNewAt(addedOn: string | undefined, now: number): boolean {
  const start = utcDayStart(addedOn)
  if (start === null) return false
  return start <= now && now < start + NEW_FLAG_DAYS * DAY_MS
}

function fixtureEnabled(): boolean {
  return import.meta.env?.DEV === true && import.meta.env?.VITE_NEW_FLAGS_FIXTURE === '1'
}

/** The registry, plus the dev fixture when it is switched on. */
export function newContentEntries(): readonly NewContentEntry[] {
  if (!fixtureEnabled()) return NEW_CONTENT
  return [...NEW_CONTENT, ...newContentFixture(new Date().toISOString().slice(0, 10))]
}

type Index = {
  school: Map<string, string[]>
  area: Map<string, string[]>
  card: Map<string, string[]>
  compare: Map<string, string[]>
  page: Map<string, string[]>
}

function buildIndex(entries: readonly NewContentEntry[]): Index {
  const idx: Index = { school: new Map(), area: new Map(), card: new Map(), compare: new Map(), page: new Map() }
  const add = (m: Map<string, string[]>, k: string, d: string) => {
    const list = m.get(k)
    if (list) list.push(d)
    else m.set(k, [d])
  }
  for (const e of entries) {
    if (e.show === false) continue
    if (e.kind === 'school') add(idx.school, e.school, e.addedOn)
    else if (e.kind === 'area') add(idx.area, `${e.school}|${e.area}`, e.addedOn)
    else if (e.kind === 'card') add(idx.card, `${e.school}|${e.area}|${e.card}`, e.addedOn)
    else if (e.kind === 'compare') add(idx.compare, e.area, e.addedOn)
    else if (e.kind === 'page') add(idx.page, e.page, e.addedOn)
  }
  return idx
}

const INDEX = buildIndex(newContentEntries())

function flagsHidden(): boolean {
  return typeof window !== 'undefined' && window.__cscHideNewFlags === true
}

function anyNew(dates: string[] | undefined): boolean {
  if (!dates || flagsHidden()) return false
  const now = Date.now()
  return dates.some((d) => isNewAt(d, now))
}

/** A school card on the home page. */
export function isSchoolNew(school: string): boolean {
  return anyNew(INDEX.school.get(school))
}

/** A research area on that school's page (header chip + side contents list). */
export function isAreaNew(school: string, area: string): boolean {
  return anyNew(INDEX.area.get(`${school}|${area}`))
}

/**
 * A card inside a research area: true while its whole area is new for that
 * school (user, 2026-12-19: the cards of a new area are flagged too), or while
 * its own `card` entry is new.
 */
export function isCardNew(school: string, area: string, card: string): boolean {
  return isAreaNew(school, area) || anyNew(INDEX.card.get(`${school}|${area}|${card}`))
}

/** A cell in the home page's "What you can compare" grid. */
export function isCompareNew(area: string): boolean {
  return anyNew(INDEX.compare.get(area))
}

/** A page of its own that the home page links to: the Start Here wizard's banner. */
export function isPageNew(page: string): boolean {
  return anyNew(INDEX.page.get(page))
}
