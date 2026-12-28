# SouthLake Christian Academy — News Board Structure

## Provenance

- **Captured:** 2026-12-27 by Claude (add-school-news skill), from the live board.
- **Method:** the user's own Chrome through the Claude in Chrome extension: same-origin `fetch()`
  of the board, its "Load More" addresses and all ten story pages, read with the browser's
  `DOMParser`. The parser's logic and the app's `normalizeItems` rules were run in that tab
  against the live pages.
- **Why a browser:** the site answers scripted fetches with HTTP 403, a Cloudflare challenge. A
  real browser passes. No attempt was made to get past the challenge.
- **Source URL, chosen by the user on 2026-12-27:** "For news we can use their athletic news
  section for now: https://www.southlakechristian.org/athletics". The user calls it the choice
  "for now", so a later move to the school's wider news page is theirs to make.

## URLs

| Role | URL |
|---|---|
| `boardUrl` (parsed) | https://www.southlakechristian.org/athletics |
| `extraBoardUrls` (the same board's "Load More" pages) | https://www.southlakechristian.org/fs/elements/9687?start_row=4 , `…=7` and `…=10` |
| `indexUrl` ("All athletics news") | https://www.southlakechristian.org/athletics |
| Story pages | `https://www.southlakechristian.org/news/details/~board/athletic-news/post/<slug>` |

## CMS

**Finalsite.** The board, headed "SLCA Athletic News", is
`section#fsEl_9687.fsElement.fsPostElement.fsGrid` with `data-board-id="9"`. Its first three
posts are in the raw HTML. The page has 16 `<article>` elements, and only 3 are posts.

## Field map

| Field | Selector | Notes |
|---|---|---|
| Items | `article[data-post-id]` | 3 on the page; 3, 3 and 1 on the "Load More" pages: 10 in all |
| Title | `.fsTitle a` | |
| URL | `data-slug` on `.fsTitle a` | `href` is `#`; see trap 1 |
| Date | `time[datetime]` | ISO-8601 with offset, on all 10 (2026-08-20 to 2026-10-20) |
| Photo | `[data-image-sizes]` | on a `<div>`, not an `<img>`; JSON of `{url,width}` on `resources.finalsite.net`; on all 10 |
| Summary | none | the board prints none |
| Preview (story page) | first `<p>` over 60 characters in `div.fsBody` | on all 10 |

Story pages also carry `meta[property="article:published"]`, which agrees with the board's
dates. It is not needed.

## Traps

1. **Every link is `href="#"`.** Posts open in a pop-up. Taken literally, all ten rows become one.
   The path is in `data-slug` (`athletic-news/post/<slug>`). `/news/details/~board/` plus that path
   is the page the school's own news page uses for its stories, and it opens every athletic story in
   full. `/athletics/~board/` plus the path opens the Athletics page **without** showing the
   story. Each address names itself in `rel=canonical`, so that tag does not help to choose.
2. **The photo is on a `<div>`,** so `img[data-image-sizes]` finds none.
3. **Three posts to a page.** "Load More" fetches `/fs/elements/9687?start_row=<n>` in steps of three.
4. **Boilerplate `og:description`,** the page template's own title, on every story page.
5. **A story can open with its own headline as a paragraph** (1 of 10), long enough to pass the
   length test. The parser skips a paragraph equal to the title.

## Test result (2026-12-27, in the browser)

10 parsed, 10 kept, 10 with a photo and a date. Each story page's title matched its board row, and
a photo loaded at 800 pixels wide. Ten previews, one of them the repeated headline of trap 5, which
the parser now skips.

## CORS and the relay

No `Access-Control-Allow-Origin` header, as expected. The Cloudflare challenge applies to the relay
too, as it has for every Finalsite school in the app since 2026-12-03, and the relay's 14-day
last-good copy covers refused fetches once one has succeeded. Cost per uncached visitor: 4 board
pages plus up to 10 story pages.
