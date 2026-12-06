import { type NewsItem, truncatePreview } from '../types'

/**
 * Charlotte Preparatory School — SoSimpleCMS HTML board.
 *
 * Structure verified against the live board 2026-12-06; the capture and every
 * trap are recorded in
 * `source-material/news/charlotte-prep/Charlotte Preparatory School - News - News Board Structure.md`.
 *
 * The app's first SoSimpleCMS board (`clients2.sosimplecms.com` assets, an
 * `ss-section-wrap` page grid). Isolated to this school like every other
 * parser; do not generalize it.
 *
 * Every field the section renders is in the board markup, server-rendered:
 *
 *   ul.content-box-list.blog > li > a[href]      one story per <li>
 *     span.thumbnail > img[src]                  photo (absent on some posts)
 *     span.date[data-unix-date]                  Unix seconds — see TRAP 1
 *     span.title                                 headline
 *     span.abstract                              genuine per-story summary
 *
 * So this school needs NO second per-article pass: no `preview` and no
 * `publishedAt`. The board lists 16 stories newest-first; `normalizeItems`
 * still sorts and caps rather than trusting that.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * TRAP 1 — the date is a MIDNIGHT-EASTERN timestamp, and the section formats
 * dates in the READER's time zone.
 *
 * `data-unix-date="1796274000"` is 2026-12-03 00:00 in New York (05:00 UTC).
 * Passed through as-is, a reader anywhere west of Eastern time sees "Dec 2" for
 * a story the school dates Dec 3, because `LatestNews` formats with the
 * browser's own zone. So the timestamp is read as a calendar day IN NEW YORK
 * (the school's zone, and the one its own "Dec 3" label uses) and emitted as
 * noon UTC on that day, which renders as the same day from UTC−11 to UTC+11.
 *
 * The visible label (`Dec<strong>3</strong>`) carries no year, so it is not
 * used as the source; the timestamp is.
 *
 * TRAP 2 — the abstract is real, but long.
 *
 * Unlike the Finalsite boilerplate trap (Providence Day's "News Post"), each
 * `span.abstract` is distinct per-story prose, eyeballed on all 16 posts. But
 * they run 150–480 characters, two to three times the ~160-character preview
 * every other school's row carries, and the row CSS does not clamp. So the
 * abstract is trimmed with the shared `truncatePreview`. It is often wrapped in
 * several <p>s, one of them a lone `&nbsp;`, and contains empty <strong>s, so
 * whitespace and NBSP are flattened first.
 *
 * TRAP 3 — photo `src` is sometimes RELATIVE and sometimes ABSOLUTE.
 *
 * Both `/uploads/application/images/500/…` and
 * `https://charlotteprep.org/uploads/images/News/…` appear on the same board.
 * `normalizeItems` resolves either against the board URL. The photos ARE in
 * `src` here (no lazy-load data attribute), so the Finalsite decoder has no
 * place in this parser.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** The calendar day a Unix timestamp falls on in New York, as noon UTC that
    day. See TRAP 1. An unreadable value becomes `null`, so the row renders
    undated and sorts last, the documented degradation. */
function toIso(raw: string | null | undefined): string | null {
  const secs = Number(raw?.trim())
  if (!raw || !Number.isFinite(secs) || secs <= 0) return null
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date(secs * 1000))
    const get = (t: string) => parts.find((p) => p.type === t)?.value
    const y = get('year')
    const m = get('month')
    const d = get('day')
    if (!y || !m || !d) return null
    return `${y}-${m}-${d}T12:00:00Z`
  } catch {
    return null
  }
}

function text(el: Element | null): string {
  return (el?.textContent ?? '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim()
}

export function parse(html: string, _boardUrl: string): NewsItem[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const items: NewsItem[] = []

  for (const link of Array.from(
    doc.querySelectorAll<HTMLAnchorElement>('ul.content-box-list > li > a[href]'),
  )) {
    const title = text(link.querySelector('.title'))
    // Read the attribute, never `link.href`: a DOMParser document has no base
    // URL, so the property would resolve against the app's own origin.
    const url = link.getAttribute('href')?.trim()
    if (!title || !url) continue

    const photo = link.querySelector('.thumbnail img')?.getAttribute('src')?.trim()
    const abstract = text(link.querySelector('.abstract'))

    items.push({
      title,
      url,
      date: toIso(link.querySelector('.date')?.getAttribute('data-unix-date')),
      ...(photo ? { photo } : {}),
      ...(abstract ? { summary: truncatePreview(abstract) } : {}),
    })
  }

  return items
}
