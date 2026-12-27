# news-proxy — CORS relay for the Latest News section

School news boards send no `Access-Control-Allow-Origin` header, so a browser
`fetch()` from `charlotteschoolinsights.com` is blocked by the same-origin
policy. The site is static (GitHub Pages, no backend), so a relay is the only
runtime path. This Worker is that relay.

It replaces the public `corsproxy.io`, which **gates on User-Agent** — measured
2026-08-27, deterministic 6/6: non-browser clients get
`403 "Server-side requests are not allowed on your plan"`. A visitor hit its
failure state the day the news section shipped.

## Deploy

```bash
cd workers/news-proxy
CLOUDFLARE_API_TOKEN=<token> npx wrangler deploy
```

`npx wrangler login` fails on this machine (its browser callback lands in the wrong
browser), so deploys use a scoped API token from the user, rolled afterwards. The token
needs **Account → Workers Scripts → Edit**. Creating or changing the KV namespace in
`kv_namespaces` (see *Last good copy* below) also needs **Account → Workers KV Storage →
Edit**. The procedure is step 5b of `.claude/skills/add-school-news/SKILL.md`.

`wrangler.toml` binds one KV namespace, `NEWS_LAST_GOOD`. Its `id` is not a secret. If
the binding is ever missing, the Worker behaves exactly as it did before KV: no copies
are stored or served.

Test the cache logic locally, with no deploy and no token:

```bash
npm run test:newsrelay
```

The relay lives at `https://news.charlotteschoolinsights.com`, set in `routes` in
`wrangler.toml`. `PROXY` in `src/lib/news/fetchNews.ts` points there — **that one
constant is the only app change**, since all parsing is isolated behind
`fetchNews()`. The `workers.dev` address still answers, without caching.

## Cost

Workers free tier: **100,000 requests/day**, no credit card. The section costs
~11 requests per scrolling visitor (1 board + 10 article previews; up to 14 at
SouthLake Christian, whose board takes 4 pages), and the
app's 30-minute `sessionStorage` cache makes a repeat visit free — roughly
**9,000 visitors/day** before the cap. Over-cap requests on the free plan are
**rejected, never billed**; overage requires an explicit upgrade.

The Worker stores each page in the Cache API for 6 hours (3 until 2026-12-03), so a
visitor within that window is served without touching the school's site at all. Only
2xx responses are stored, so an upstream failure is never cached. A new post can
therefore take up to 6 hours to appear. Stored pages are per Cloudflare data
center and can be evicted early, so a visitor can still get a cold load. Every
successful response carries `X-News-Cache: HIT`, `MISS` or `STALE` (below).

**The TTL has to be enforced here, not on the fetch.** Finalsite sites sit behind
Cloudflare and send `s-maxage=300`, and a site controls its own caching, so
`cf.cacheTtl` is capped at five minutes. **The Cache API does nothing on
`workers.dev`**, which is why the relay has a custom domain.

To test a TTL, re-fetch past the limit you are testing. A fast answer after a few
seconds proves nothing about hours.

### Last good copy (Workers KV)

**Why.** Most roster schools' sites now put a Cloudflare bot challenge in front of every
automated request. On 2026-12-03, 24 of 24 cold relay fetches answered `403`. A longer
Cache API TTL only delays the outage, because that copy expires or is evicted. So every
successful fetch is also stored in Workers KV (binding `NEWS_LAST_GOOD`), which is global
and keeps it until its own expiry.

**What happens per request.**

1. Cache API hit → `HIT`.
2. Miss → fetch the school's page. Success → store it in the Cache API (6 h) and in KV →
   `MISS`.
3. Failure (non-2xx, timeout or a thrown fetch) → read KV. A copy fetched under **14 days**
   ago is served as `200` with `X-News-Cache: STALE` and `X-News-Fetched-At: <ISO time>`.
   With no copy, or an older one, the relay returns the same error as before
   (`Upstream returned 403`, `Upstream timed out`, `Upstream fetch failed`).

**`STALE` means any failed fetch, not only the challenge.** A `403` challenge is the
usual cause today, but a `404` from a board that moved (Providence Day's rebuild did
exactly this), a `5xx` or a timeout is served the same way. So a moved board no longer
shows the error state at once: it shows its last headlines, none newer, for up to 14
days. When a section stops updating, open the board URL in a browser before assuming the
challenge.

**It is silent** (user, 2026-12-03). The app reads no response header, and every
headline prints its own date, so a reader can tell how recent it is. The two headers are
for diagnosis with `curl` only. `X-News-Fetched-At` is also sent on `MISS`.

**The 14-day limit is enforced twice:** KV's `expirationTtl` on each write, and an age
check on read (`fetchedAt` in the key's metadata), so a copy is never served past 14 days
even if KV expiry runs late. The key is the target URL itself.

**A served stale copy goes back into the Cache API for 1 hour** (`STALE_RECACHE_S`), or
for the time it has left if that is shorter, so the re-cache never runs past 14 days.
Without that, every visitor during a challenge streak would send another refused request
to the school. Inside that hour the copy answers as `HIT`, not `STALE`. A browser may
still keep its own copy for up to 15 minutes (`BROWSER_TTL_S`).

**Writes are throttled.** Before a write, the Worker reads the stored copy's
`fetchedAt` and skips the write when it is under 6 hours old. A failed write (including
the daily cap's `429`) is ignored: the page was still served and the previous copy stays.

**Free-tier numbers (Workers KV):** 100,000 reads/day, 1,000 writes/day, 1 GB stored,
values ≤ 25 MiB, keys ≤ 512 bytes. KV is read on the failure path and once per
successful cold fetch (the write throttle's check), so reads stay far under the cap. Writes follow only successful cold fetches. If the challenge lifts, ~130 board and
article URLs × a few data centers × four refreshes a day would approach the write cap,
and the 6-hour throttle is what keeps it well under.

**What this does not do.** It never tries to get past the challenge: no headless browser,
no fingerprint changes, no retry loop and no scheduled pre-warming. It only keeps what
was fetched legitimately and asks less often. A school that has never had a successful
fetch since KV was added still shows the error state.

## This is NOT an open proxy

Two allow-lists, and both matter:

- `ALLOWED_ORIGINS` — who may use the relay.
- `ALLOWED_HOSTS` — **what it will fetch.** Without this, anyone could point it
  at any URL on your account's quota and reputation.

**Adding a school means adding its hostname to `ALLOWED_HOSTS` and redeploying.**
A school registered in `src/lib/news/sources.ts` but missing here will fail with
`403 Host not allowed` — which surfaces as the section's error state.

## Health check

```bash
curl -s -o /dev/null -w '%{http_code}\n' \
  "https://news.charlotteschoolinsights.com/?url=https%3A%2F%2Fwww.providenceday.org%2Fpd-communications%2Fnews-media"
```

Expect `200`. Unlike `corsproxy.io`, this relay does **not** gate on User-Agent,
so a plain `curl` is a valid health check here.

A `200` proves the relay is up and the host is allowed. **It does not prove the school's
site is reachable:** it may be `HIT`, `MISS` or `STALE`. To see which, and how old the
copy is:

```bash
curl -s -D - -o /dev/null \
  "https://news.charlotteschoolinsights.com/?url=<url-encoded board URL>" \
  | grep -i '^x-news-'
```

`STALE` means the school's site refused or failed the fresh fetch (a challenge `403`, a
`404` from a moved board, a `5xx` or a timeout), not that a parser broke. Open the board
URL in a browser to tell a moved board from the challenge. A `HIT`
carries no `X-News-Fetched-At`, and inside the 1-hour re-cache a stale copy answers as
`HIT`, so repeat the check after an hour if the first answer is `HIT`.

## Feeds

**No Finalsite board advertises an RSS or Atom feed** (checked 2026-12-03, plan
`newsrelay`, in Chrome, one board at a time). Each page was read for
`<link rel="alternate">` and for any link whose address mentions `rss`, `atom`, `feed`
or `.xml`. All nine had no `alternate` link and no feed link; Providence Day's only match
was `/site-feedback`, which is not a feed.

| School | Board |
|---|---|
| Providence Day | https://www.providenceday.org/pd-communications/news-media |
| Cannon | https://www.cannonschool.org/news-and-stories |
| Charlotte Catholic | https://www.charlottecatholic.org/community/news |
| Charlotte Christian | https://www.charlottechristian.com/about/knights-headlines |
| Charlotte Country Day | https://www.charlottecountryday.org/news-events/school-news-detailed/news-only |
| Charlotte Latin | https://www.charlottelatin.org/about/school-news |
| Covenant Day | https://www.covenantday.org/about-us/news |
| Covenant Day (athletics) | https://www.covenantday.org/athletics/lionsnews |
| Davidson Day | https://www.davidsonday.org/about/news-media/news |

Not checked, because they are not Finalsite: Carmel Christian's board already **is** an
RSS feed (`/apps/news/news_rss.jsp?id=0`), and Gaston Day's is its athletics site
(`gastondayathletics.com/News`). So switching parsers to a feed is not an escape from the
challenge for any Finalsite school today.
