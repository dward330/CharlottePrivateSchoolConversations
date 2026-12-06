# Trinity Episcopal School — News Board Structure

## Provenance

- **Captured:** 2026-12-06 by Claude (add-school-news skill), from the live board.
- **Method:** the user's own Chrome through the Claude in Chrome extension: a same-origin
  `fetch()` of the board and of article pages (spaced ~2.6 s apart), parsed with the
  browser's `DOMParser`. The parser itself (bundled with the app's `normalizeItems`) was run
  in that tab against the live board and article pages.
- **Why a browser:** `curl` with a desktop User-Agent got HTTP 403, a Cloudflare
  "Just a moment..." challenge (`server: cloudflare`), on both `www.tescharlotte.org` and
  the apex. A real browser passes. No attempt was made to get past the challenge.
- **Source URL — USER-SUPPLIED 2026-12-06** (not derived, per the skill's step 1):
  `https://www.tescharlotte.org/about-us/news`

## URLs

| Role | URL |
|---|---|
| `boardUrl` (parsed) | `https://www.tescharlotte.org/about-us/news` |
| `indexUrl` ("All news & media") | `https://www.tescharlotte.org/about-us/news` |

Article URLs are on the same host, under
`/about-us/news/news-landing-page/~board/news/post/<slug>`.

## CMS

**Finalsite** (the school's new site, fall 2026). The board is
`div#fsEl_2816.fsElement.fsPostElement.fsGrid` with `data-board-id="3"`, server-rendered
(32 KB of the 73 KB page).

## Field map

| Field | Selector | Notes |
|---|---|---|
| Items | `.fsPostElement [data-post-id]` | **`li.fsPostArticle`, not `<article>`**; 9 present |
| URL | `.fsTitle a[href]`, else `a.fsPostLink[href]` | absolute URLs |
| Title | `.fsTitle a` | |
| Date | `time[datetime]` | ISO-8601 with offset, e.g. `2026-11-16T15:18:00-05:00`; on all 9 |
| Photo | `img[data-image-sizes]` | no `src`; HTML-entity-encoded JSON `{url,width}`, widths 256/512/800, on `resources.finalsite.net`; on all 9 |
| Summary | `div.fsSummary` | genuine prose (92–147 chars) on **5 of 9**; absent on 4 |
| Preview (article page) | first `<p>` over 60 chars in `div.fsBody` | captions, figures and `.fsAuthor` skipped |

Article pages: `og:description` is the boilerplate
"News Landing Page - Trinity Episcopal School" on every page checked. They also carry
`meta[property="article:published"]`, which agrees with the board's `<time>`; it is not
needed, since the board dates every post.

## Traps

1. **`<li>`, not `<article>`.** The page has no `<article>` elements, so the
   `article[data-post-id]` selector every sibling Finalsite parser uses finds nothing.
2. **Photo in `data-image-sizes`**, not `src` (as on Providence Day).
3. **Summary on some posts only.** The `preview` pass runs only for the 4 without one.
4. **Boilerplate `og:description`.** The preview comes from the article body instead.
5. **A Google Drive post.** The Oct 1 2026 post opens a `drive.google.com` file. A document
   host is not the school's own publishing, so the app's same-site rule drops it, leaving
   8 rows.
6. **"Load More Posts".** The board shows 9 posts; older ones load through a Stimulus
   button (`post-list-load-more-button#handleLoadMore`) with no page URL to fetch. The
   section shows this first page only.

## Test result (2026-12-06, in the browser)

9 parsed, 8 kept, 8 with photos and dates, 8 with a preview (5 from the board's summary,
3 from article pages). Every preview was real opening prose, not a caption or byline.

## CORS and the relay

No `Access-Control-Allow-Origin` header, as expected. The Cloudflare challenge that blocks
`curl` applies to the relay too, intermittently, as it has for every Finalsite school in the
app since 2026-12-03. The relay's 14-day KV last-good copy carries the section through
refused fetches once one fetch has succeeded. Cost per uncached visitor: 1 board + up to 4
article fetches.
