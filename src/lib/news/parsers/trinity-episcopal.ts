import { truncatePreview, type NewsItem } from '../types'

/**
 * Trinity Episcopal School — Finalsite post grid (board 3).
 *
 * Structure verified against the live board 2026-12-06, read through a real
 * browser because the site answers scripted fetches with a Cloudflare challenge
 * (see TRAP 5). The capture and every trap are recorded in
 * `source-material/news/trinity-episcopal/Trinity Episcopal School - News - News Board Structure.md`.
 *
 * The school's new Finalsite site (fall 2026). Isolated to this school like
 * every other parser; do not merge it with a sibling Finalsite parser.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * TRAP 1 — the posts are <li>, not <article>.
 *
 * Every other Finalsite board in the app wraps a post in
 * `article[data-post-id]`. This grid (`div.fsPostElement.fsGrid`) renders
 * `li.fsPostArticle[data-post-id]`, and the page has ZERO <article> elements.
 * A copied `article[data-post-id]` selector parses no items, and the section
 * shows its error state as if the site were down. So the selector is
 * `[data-post-id]` scoped to the post element, tag-agnostic.
 *
 * TRAP 2 — the photo is not in `src`.
 *
 * As on Providence Day: the <img> has no `src`; the URLs are in
 * `data-image-sizes`, an HTML-entity-encoded JSON array of {url,width}
 * (widths 256/512/800 here). Reading the attribute through the DOM decodes the
 * entities.
 *
 * TRAP 3 — the summary is on SOME posts only.
 *
 * 5 of the 9 posts carry a genuine `div.fsSummary`; 4 carry none. A post with
 * one keeps it, and `fetchNews` runs the `preview` pass only for rows that
 * still lack a summary, so the board's own text is never re-fetched.
 *
 * TRAP 4 — `og:description` is boilerplate.
 *
 * Every article page returns "News Landing Page - Trinity Episcopal School".
 * The preview is the first substantive paragraph of `div.fsBody`, captions
 * skipped structurally (Providence Day's TRAP 3), bylines skipped as on
 * Davidson Day.
 *
 * TRAP 5 — one post links to Google Drive, and the host challenges the relay.
 *
 * The Oct 1 2026 post opens a drive.google.com file. A document host is not
 * the school's own publishing, so `normalizeItems` drops it (the same rule that
 * drops Charlotte Latin's issuu.com rows); the board's 9 become 8 rows.
 * tescharlotte.org also serves a Cloudflare challenge to scripted clients, as
 * every Finalsite school in the app has since 2026-12-03, so the relay's
 * 14-day last-good copy is what carries the section through refused fetches.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** ~640px picks the 800 variant: sharp at 2x for the ~360px featured photo. */
const TARGET_WIDTH = 640

type Sized = { url?: string; width?: number }

function pickPhoto(img: Element | null): string | undefined {
  if (!img) return undefined
  const raw = img.getAttribute('data-image-sizes')
  if (!raw) return undefined
  try {
    const sizes = JSON.parse(raw) as Sized[]
    if (!Array.isArray(sizes)) return undefined
    const usable = sizes.filter(
      (s): s is Required<Sized> => typeof s?.url === 'string' && typeof s?.width === 'number',
    )
    if (!usable.length) return undefined
    const atLeast = usable.filter((s) => s.width >= TARGET_WIDTH)
    const chosen = atLeast.length
      ? atLeast.reduce((a, b) => (a.width <= b.width ? a : b))
      : usable.reduce((a, b) => (a.width >= b.width ? a : b))
    return chosen.url
  } catch {
    return undefined
  }
}

function clean(text: string | null | undefined): string {
  return (text ?? '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim()
}

export function parse(html: string, _boardUrl: string): NewsItem[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const items: NewsItem[] = []

  // TRAP 1: <li>, not <article>.
  for (const post of Array.from(doc.querySelectorAll('.fsPostElement [data-post-id]'))) {
    const titleLink = post.querySelector('.fsTitle a')
    const title = clean(titleLink?.textContent)
    const href =
      titleLink?.getAttribute('href') ??
      post.querySelector('a.fsPostLink[href]')?.getAttribute('href') ??
      ''
    if (!title || !href) continue

    const date = post.querySelector('time[datetime]')?.getAttribute('datetime') ?? null
    const photo = pickPhoto(post.querySelector('img[data-image-sizes]'))
    const summary = clean(post.querySelector('.fsSummary')?.textContent)

    items.push({
      title,
      url: href,
      date,
      ...(photo ? { photo } : {}),
      ...(summary ? { summary: truncatePreview(summary) } : {}),
    })
  }

  return items
}

/** A <p> that is an image caption, photo credit or byline, not article prose. */
function isNotProse(el: Element): boolean {
  if (el.closest('figure, figcaption, .fsImageCaptioned, .fsCaption, .fsAuthor')) return true
  return /^\s*(pictured|photo|above|l-r|l to r)\b[:—-]/i.test(el.textContent ?? '')
}

/** TRAP 4. Scoped to `.fsBody` and failing closed without it, so nav, footer
    or a changed template can never supply a preview. */
export function preview(html: string): string | undefined {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const body = doc.querySelector('.fsBody')
  if (!body) return undefined
  for (const p of Array.from(body.querySelectorAll('p'))) {
    if (isNotProse(p)) continue
    const text = clean(p.textContent)
    if (text.length > 60) return truncatePreview(text)
  }
  return undefined
}
