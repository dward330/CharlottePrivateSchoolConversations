/** One article from a school's news board. Only `title` and `url` are
    guaranteed — a board that publishes no photo, or an article whose preview
    fetch fails, is normal and renders without those parts rather than with an
    empty box or a stalled line. */
export type NewsItem = {
  title: string
  /** Absolute. Relative hrefs are resolved against the board URL. */
  url: string
  /** ISO-8601 when the board publishes a parseable date. */
  date: string | null
  photo?: string
  summary?: string
}

/** Everything the section needs to render one school. A slug absent from the
    registry renders no chip, no rail item and no section at all — the project's
    absence-of-data principle, not an empty shell. */
export type NewsSource = {
  /** Page the parser fetches. */
  boardUrl: string
  /**
   * OPTIONAL extra boards, fetched and merged with `boardUrl`.
   *
   * Exists for Gaston Day, whose board paginates 7 + 1, so page 2 is needed to
   * reach its eighth article; for Covenant Day, whose current athletics posts
   * appear only on a separate Lions News page; and for SouthLake Christian,
   * whose page shows three posts and loads the rest three at a time. Every other
   * school has one board and leaves this undefined.
   *
   * Each URL is fetched with the SAME `parse`, and the results concatenated
   * before `normalizeItems`, which de-duplicates by URL and enforces the
   * newest-first cap.
   */
  extraBoardUrls?: string[]
  /**
   * Additional domains THIS SCHOOL publishes on, beyond the board's own.
   *
   * Rows on these hosts are kept rather than dropped as off-site. Today only
   * Charlotte Latin needs it, for its athletics site `clshawks.com`.
   *
   * Every entry MUST also appear in ALLOWED_HOSTS in
   * `workers/news-proxy/worker.js` (and the Worker redeployed), or those rows
   * render permanently preview-less. `npm run check:news` enforces this.
   *
   * Only domains the SCHOOL ITSELF publishes belong here — never a third party
   * it merely links to (a study-abroad org, a document host, a social platform,
   * a local paper).
   */
  alsoAllowedHosts?: readonly string[]
  /** "All news & media" destination. MAY equal boardUrl — Providence Day uses
      one URL for both, per the user. */
  indexUrl: string
  /** Shown in the section header and the loading status line. */
  domain: string
  /** True only when the board carries athletics stories and nothing else
      because the school publishes no general news. It swaps the two labels that
      say "News & Media" for athletics ones. SouthLake Christian is the only
      one (user, 2026-12-27); a rare case, never a default. */
  athleticsOnly?: boolean
  parse: (html: string, boardUrl: string) => NewsItem[]
  /** Optional second pass: pull a preview sentence from one article page.
      Boards that carry their own summary do not need this. */
  preview?: (html: string) => string | undefined
  /** Optional second pass: pull the publish date from one article page.
      Only for boards that publish NO date in their list markup — Cannon's
      Finalsite board emits no <time> at all and keeps the date in an
      `article:published` meta tag on the article page. Dates arriving here
      re-sort the list, since the board's own DOM order is not chronological. */
  publishedAt?: (html: string) => string | undefined
  /** True when the board's own order tracks its article dates closely enough
      that an undated row belongs where the board put it, rather than last.

      Set this only after MEASURING the board's order against article dates. On
      a board that fails that test, trusting its order would rank a stale story
      above current ones. Measured 2026-11-01: Charlotte Latin's grid has only
      adjacent rows out of order, and Davidson Day's nine match exactly. */
  boardIsChronological?: boolean
}

/** Newest-first, capped. The board is the source of order, but a parser that
    reads a redesigned page can emit anything, so ordering is enforced here
    rather than trusted. */
export const MAX_ITEMS = 10

/** Newest first; undated items sort last rather than being dropped.
    Exported because a board that publishes no date in its list markup only
    learns its dates on the second pass, and must re-sort once they arrive. */
export function byNewestFirst(a: NewsItem, b: NewsItem): number {
  const at = a.date ? Date.parse(a.date) : NaN
  const bt = b.date ? Date.parse(b.date) : NaN
  if (Number.isNaN(at) && Number.isNaN(bt)) return 0
  if (Number.isNaN(at)) return 1
  if (Number.isNaN(bt)) return -1
  return bt - at
}

/**
 * Newest first, for a `boardIsChronological` board whose second pass may have
 * left some rows undated. `byNewestFirst` sinks those rows, and the cap then
 * removes them, so a slow article would delete a current story. Here an undated
 * row sorts with the row above it, which keeps it where the board placed it. A
 * leading undated row stays first.
 *
 * Takes the pool in BOARD order. `normalizeItems` preserves that order for a
 * dateless board, because its sort treats two undated rows as equal.
 *
 * The rows themselves are unchanged: an undated row still shows no date.
 */
export function byNewestFirstKeepingBoardOrder(items: NewsItem[]): NewsItem[] {
  let key = Infinity
  return items
    .map((item) => {
      const t = item.date ? Date.parse(item.date) : NaN
      if (!Number.isNaN(t)) key = t
      return { item, key }
    })
    .sort((a, b) => (a.key === b.key ? 0 : b.key - a.key))
    .map(({ item }) => item)
}

/**
 * HARD RULE — every row must link to a site THE SCHOOL ITSELF PUBLISHES.
 *
 * A news board may mix ordinary article posts with LINK POSTS that point
 * somewhere else entirely: Charlotte Country Day's Finalsite board flags two of
 * its twenty posts `data-opens-in="linked_url"` and sends them to
 * `instagram.com/p/…`. Those rows carry a real headline, date and photo, so
 * nothing about their appearance marks them as different.
 *
 * They are dropped, deliberately, and this is enforced HERE rather than in any
 * parser so it holds for all six schools and every school added later.
 *
 * This is an ALLOW-LIST, not a block-list on named platforms. A row survives
 * only if its host is the board's own registrable domain. That choice is the
 * point: it catches Instagram, Facebook, X, YouTube, TikTok, Substack, a local
 * paper's press mention, and whatever a school starts posting to next year —
 * with no list to maintain and no code change. A block-list of today's
 * platforms would silently pass tomorrow's.
 *
 * Three reasons this is the right treatment rather than merely a safe one:
 *
 *  - **The section promises the school's own news board.** The footer says
 *    "Pulled from the school's News & Media board" and the header cites the
 *    school's domain. A row that lands a parent on instagram.com — behind a
 *    login wall, next to unrelated content nobody here reviewed — breaks the
 *    citation surface the whole section is built to be.
 *  - **Those rows can never carry a preview.** The relay allow-lists school
 *    hosts only (correctly — it is what stops it being an open proxy), so an
 *    off-site fetch 403s and the row renders permanently preview-less among
 *    siblings that have one. It reads as a broken row rather than a link post.
 *  - **Nothing is lost.** Dropping happens BEFORE the cap, so a board with
 *    spare posts backfills to a full MAX_ITEMS. Country Day still shows ten
 *    rows — ten school articles instead of eight plus two Instagram links.
 *
 * Ordering matters: this runs before `slice(0, MAX_ITEMS)`. Dropping after the
 * cap would silently shrink the section to 8 rows while 12 posts were
 * available, and would look like a parse failure.
 */
function registrable(hostname: string): string {
  return hostname.toLowerCase().replace(/^www\./, '')
}

/** True when `url` is on `host` or a subdomain of it. Dot-anchored, so
    `school.org.evil.com` never matches `school.org`. */
function onHost(url: URL, host: string): boolean {
  const a = registrable(url.hostname)
  const b = registrable(host)
  return a === b || a.endsWith(`.${b}`)
}

/**
 * A row is kept if it is on the board's own domain OR on one of the school's
 * DECLARED additional domains (`alsoAllowedHosts`).
 *
 * The second half exists because a school's own publishing is not always on one
 * domain. Charlotte Latin runs its athletics coverage on `clshawks.com`, which
 * shares no string with `charlottelatin.org` — its pages carry
 * `og:site_name: Charlotte Latin School`. Those are the school's own articles
 * about its own teams, so they belong in the section; the user settled this
 * 2026-08-28.
 *
 * This is the ONE place the rule stops being derivable from the board URL, so
 * it is deliberately narrow:
 *
 *  - It is an explicit **per-school** list in `sources.ts`, not a heuristic on
 *    the hostname and not a global list. A pattern like /hawks|athletics/ is a
 *    block-list wearing an allow-list's clothes: it passes tomorrow's unknown
 *    host and can match a site the school does not own.
 *  - It is scoped to one school, so an entry can never widen another's section.
 *  - Third-party hosts stay dropped even when a school links to them. On these
 *    same Latin board `sya.org` (a study-abroad organisation), `issuu.com`
 *    (a document host) and social platforms are all still excluded — being
 *    linked BY the school is not the same as being published BY the school.
 *
 * A declared host must ALSO be added to ALLOWED_HOSTS in the Worker, or its rows
 * render permanently preview-less beside siblings that have one — the exact
 * failure this rule was written to prevent. The two lists are checked against
 * each other by `npm run check:news`.
 */
function isAllowedHost(url: URL, board: URL, also: readonly string[]): boolean {
  if (onHost(url, board.hostname)) return true
  return also.some((h) => onHost(url, h))
}

/**
 * Absolutize, drop the unusable, drop OFF-SITE links, de-duplicate, sort
 * newest-first, cap. Every parser routes through this so the guarantees hold
 * per-school without each parser re-implementing them.
 *
 * `cap` exists for a DATELESS board whose dates are only learned on the second
 * pass. Capping such a board at MAX_ITEMS here would choose the final ten
 * BEFORE any date is known — the fetch pass would then faithfully date and sort
 * the wrong ten, and the section would look correct while being wrong. A board
 * with no dates passes a larger cap so the date pass has a real candidate pool,
 * then caps to MAX_ITEMS once the dates are in. Boards that publish their own
 * dates pass nothing and cap at ten immediately, exactly as before.
 *
 * With every row undated the sort below changes nothing, so a dateless pool
 * leaves here in board order. `byNewestFirstKeepingBoardOrder` relies on that.
 */
export function normalizeItems(
  raw: NewsItem[],
  boardUrl: string,
  cap = MAX_ITEMS,
  alsoAllowedHosts: readonly string[] = [],
): NewsItem[] {
  const seen = new Set<string>()
  const out: NewsItem[] = []

  let board: URL | null = null
  try {
    board = new URL(boardUrl)
  } catch {
    // An unparseable board URL cannot anchor the same-site test. Fail OPEN
    // rather than dropping every row: a section that renders an off-site link
    // is a smaller failure than one that renders nothing at all.
    board = null
  }

  for (const item of raw) {
    const title = item.title?.trim()
    if (!title || !item.url) continue

    let url: string
    let parsed: URL
    try {
      parsed = new URL(item.url, boardUrl)
      url = parsed.href
    } catch {
      continue
    }

    // HARD RULE: rows the school does not publish never render. See above.
    if (board && !isAllowedHost(parsed, board, alsoAllowedHosts)) continue

    if (seen.has(url)) continue
    seen.add(url)

    let photo: string | undefined
    if (item.photo) {
      try {
        photo = new URL(item.photo, boardUrl).href
      } catch {
        photo = undefined
      }
    }

    out.push({
      title,
      url,
      date: item.date ?? null,
      ...(photo ? { photo } : {}),
      ...(item.summary ? { summary: item.summary } : {}),
    })
  }

  // Undated items sort last rather than being dropped — a board that stops
  // emitting <time> should degrade to "no date shown", not to an empty section.
  out.sort(byNewestFirst)

  return out.slice(0, cap)
}

/** Trim a body paragraph to a preview sentence on a word boundary. */
export function truncatePreview(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max)
  const space = cut.lastIndexOf(' ')
  return `${(space > 40 ? cut.slice(0, space) : cut).replace(/[,;:.\s]+$/, '')}…`
}
