# Charlotte Preparatory School — News Board Structure

## Provenance

- **Captured:** 2026-12-06 by Claude (add-school-news skill), from the live board.
- **Method:** `curl` with a desktop User-Agent (HTTP 200, 32,312 bytes), then the parser
  run in real Chromium through Playwright against that capture, in four time zones
  (New York, Los Angeles, Honolulu, Kolkata).
- **Source URL — USER-SUPPLIED 2026-12-06** (not derived, per the skill's step 1):
  `https://charlotteprep.org/community/news`

## URLs

| Role | URL |
|---|---|
| `boardUrl` (parsed) | `https://charlotteprep.org/community/news` |
| `indexUrl` ("All news & media") | `https://charlotteprep.org/community/news` |

The user gave one URL, and it serves as both. The board page's own "More School Stories"
button leads to a longer story archive on the same site. It was not adopted as `indexUrl`,
because the user did not supply it.

`https://www.charlotteprep.org/…` 301s to the apex, so the relay allow-lists both forms.

## CMS

**SoSimpleCMS** (assets from `clients2.sosimplecms.com`; page grid built from
`ss-section-wrap` / `ss-content-block`). The site sits behind Cloudflare
(`server: cloudflare`), but a plain desktop-UA fetch got HTTP 200 with no challenge on
2026-12-06. This is the first SoSimpleCMS board in the app.

## Field map

All server-rendered in the board HTML. No article-page fetch is needed.

| Field | Selector | Notes |
|---|---|---|
| Items | `ul.content-box-list.blog > li > a[href]` | 16 present, newest first |
| URL | the `<a href>` | relative (`/community/news/stories/<slug>`), all on charlotteprep.org |
| Title | `span.title` | plain text |
| Date | `span.date[data-unix-date]` | Unix seconds at **midnight New York time**; see Trap 1 |
| Photo | `span.thumbnail > img[src]` | 15 of 16; relative and absolute `src` both occur |
| Summary | `span.abstract` | genuine per-story prose, 150–480 chars; see Trap 2 |

**Present:** every field. **Absent:** a photo on 1 of 16 posts (the item has no
`span.thumbnail` at all, so the row correctly renders without one).

## Traps

1. **Midnight-Eastern timestamps.** `data-unix-date="1796274000"` is 2026-12-03 00:00 in
   New York, 05:00 UTC. The section formats dates in the reader's own zone, so passing it
   through would show the previous day to anyone west of Eastern time. The parser reads
   the calendar day in `America/New_York` and emits noon UTC on that day. In the
   Playwright run, all 16 dates rendered identically in all four zones. The visible label
   (`Dec<strong>3</strong>`) has no year, so the timestamp is the source.
2. **Long abstracts.** Distinct per story (all 16 differ), so not the boilerplate trap.
   But they run two to three times the ~160-character preview the other schools carry and
   the row CSS does not clamp, so the parser trims them with `truncatePreview`. They sit in
   several `<p>`s (one sometimes a lone `&nbsp;`) with stray empty `<strong>`s, so NBSP
   and whitespace are flattened first.
3. **Mixed photo paths.** `/uploads/application/images/500/…` and
   `https://charlotteprep.org/uploads/images/News/…` appear on the same board. Both
   resolve (HTTP 200 checked). No lazy-load data attribute is used.

The abstracts include first-person student stories. That is live Latest News content, which
the Student-name standard exempts as rendered. No headline or abstract text is copied into
this record or any other tracked file.

## CORS

No `Access-Control-Allow-Origin` header on the board, as expected, so it goes through the
relay. Cost: one relay request per uncached visitor (the board), no article fetches.
