import { truncatePreview, type NewsItem } from '../types'

/**
 * SouthLake Christian Academy — Finalsite post grid (board 9, "SLCA Athletic News").
 *
 * Structure verified against the live board 2026-12-27, read through a real
 * browser because the site answers scripted fetches with a Cloudflare challenge.
 * The capture and every trap are recorded in
 * `source-material/news/southlake-christian/SouthLake Christian Academy - News - News Board Structure.md`.
 *
 * This is the school's ATHLETICS board, chosen by the user. Isolated to this
 * school like every other parser; do not merge it with a sibling Finalsite parser.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * TRAP 1 — every link is `href="#"`.
 *
 * Posts open in a pop-up on the board, so no anchor carries an address. Read
 * literally, all rows resolve to the board page itself and `normalizeItems`
 * de-duplicates them to ONE. The post's path is in `data-slug`
 * (`athletic-news/post/<slug>`), and the site's own story page,
 * `/news/details/~board/<data-slug>`, opens each one in full (10 of 10 checked).
 *
 * Do not use `/athletics/~board/<data-slug>`: it opens the Athletics page without
 * showing the story. (Each address names itself canonical, so that tag does not
 * help to choose.)
 *
 * TRAP 2 — the photo is on a <div>, not an <img>.
 *
 * `data-image-sizes` (JSON of {url,width}) sits on `div.fsCroppedImage`, so an
 * `img[data-image-sizes]` selector copied from a sibling finds no photos and the
 * section looks like a board that publishes none. The selector is tag-agnostic.
 *
 * TRAP 3 — the board shows 3 posts.
 *
 * The rest load through a "Load More" button, three at a time, from
 * `/fs/elements/9687?start_row=<n>`. Those addresses return the same markup, so
 * `extraBoardUrls` in sources.ts reads the next three pages with this `parse`.
 *
 * TRAP 4 — `og:description` is the template's own title on every story page.
 *
 * The preview is the first real paragraph of `div.fsBody` instead.
 *
 * TRAP 5 — a story can open with its own headline as a paragraph.
 *
 * One of the ten did, and at 61 characters it passed the length test, so the row
 * would have shown its headline twice. A paragraph equal to the title is skipped.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** ~640px is sharp at 2x for the ~360px featured photo. */
const TARGET_WIDTH = 640

/** The site's story page. See TRAP 1. */
const STORY_PATH = '/news/details/~board/'

type Sized = { url?: string; width?: number }

function pickPhoto(el: Element | null): string | undefined {
  const raw = el?.getAttribute('data-image-sizes')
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
  return (text ?? '').replace(/\s+/g, ' ').trim()
}

/** A real `href` wins, so a post the school later opens as a page or links
    elsewhere keeps its own address. See TRAP 1. */
function storyUrl(link: Element | null): string | undefined {
  const href = link?.getAttribute('href')?.trim()
  if (href && !href.endsWith('#') && !/^(#|javascript:)/i.test(href)) return href
  const slug = link?.getAttribute('data-slug')?.trim().replace(/^\/+/, '')
  return slug ? `${STORY_PATH}${slug}` : undefined
}

export function parse(html: string, _boardUrl: string): NewsItem[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const items: NewsItem[] = []

  // The Athletics page has 13 other <article> elements; only posts carry the id.
  for (const post of Array.from(doc.querySelectorAll('article[data-post-id]'))) {
    const titleLink = post.querySelector('.fsTitle a')
    const title = clean(titleLink?.textContent)
    const url = storyUrl(titleLink)
    if (!title || !url) continue

    const date = post.querySelector('time[datetime]')?.getAttribute('datetime') ?? null
    const photo = pickPhoto(post.querySelector('[data-image-sizes]'))

    items.push({ title, url, date, ...(photo ? { photo } : {}) })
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
  const title = clean(doc.querySelector('.fsTitle')?.textContent).toLowerCase()
  for (const p of Array.from(body.querySelectorAll('p'))) {
    if (isNotProse(p)) continue
    const text = clean(p.textContent)
    // TRAP 5
    if (title && text.toLowerCase() === title) continue
    if (text.length > 60) return truncatePreview(text)
  }
  return undefined
}
