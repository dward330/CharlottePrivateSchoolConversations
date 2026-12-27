/**
 * News board CORS relay for charlotteschoolinsights.com.
 *
 * WHY THIS EXISTS. School news boards send no `Access-Control-Allow-Origin`
 * header, so a browser fetch from the site is blocked by the same-origin policy
 * — for every school, for every visitor. The app is a static site on GitHub
 * Pages with no backend, so a relay is the only runtime path.
 *
 * This replaces the public relay `corsproxy.io`, which was measured on
 * 2026-08-27 to gate on USER-AGENT (non-browser clients get HTTP 403
 * "Server-side requests are not allowed on your plan") and which can change its
 * rules without notice. A visitor hit that failure the day the section shipped.
 *
 * Deliberately minimal: it forwards one GET to an allow-listed school domain and
 * returns the body with a CORS header. It is not a general-purpose open proxy —
 * see ALLOWED_HOSTS.
 */

/**
 * Origins allowed to USE this relay. Anything else is refused.
 *
 * Localhost is included so `npm run dev` can exercise the real relay — without
 * it the section renders its ERROR STATE locally while production is perfectly
 * healthy, which reads as a broken feature and costs an afternoon to chase.
 * A dev origin cannot reach anything the public site cannot; ALLOWED_HOSTS is
 * what actually bounds this Worker.
 */
const ALLOWED_ORIGINS = [
  'https://charlotteschoolinsights.com',
  'https://www.charlotteschoolinsights.com',
  'https://dward330.github.io',
]

/** Vite dev server, any port. */
function isDevOrigin(origin) {
  return /^http:\/\/localhost:\d+$/.test(origin) || /^http:\/\/127\.0\.0\.1:\d+$/.test(origin)
}

/**
 * Hosts this relay is willing to FETCH. Without this the Worker would be an open
 * proxy that anyone could point at any URL — including internal addresses — on
 * your account's quota and reputation. Add a host here when adding a school.
 */
const ALLOWED_HOSTS = [
  'www.providenceday.org',
  'providenceday.org',
  'www.cannonschool.org',
  'cannonschool.org',
  'www.carmelchristian.org',
  'carmelchristian.org',
  // Apex 302s to www (verified 2026-08-28); both forms are listed because a
  // redirect between them is invisible until it 403s.
  'www.charlottecatholic.org',
  'charlottecatholic.org',
  // Apex 302s to www (verified 2026-08-28); both forms are listed because a
  // redirect between them is invisible until it 403s.
  'www.charlottechristian.com',
  'charlottechristian.com',
  // Apex 301s to www (verified 2026-08-28); both forms are listed because a
  // redirect between them is invisible until it 403s.
  //
  // NOTE: two of this board's posts link OFF-SITE to instagram.com. That host
  // is deliberately NOT listed — this allow-list is what keeps the relay from
  // being an open proxy, and it is scoped to school domains. The parser's
  // `preview` fails closed on any non-school page, so nothing asks the relay to
  // fetch Instagram. See TRAP 3 in parsers/charlotte-country-day.ts.
  'www.charlottecountryday.org',
  'charlottecountryday.org',
  // Apex 301s to www (verified 2026-08-28); both forms are listed because a
  // redirect between them is invisible until it 403s.
  //
  'www.charlottelatin.org',
  'charlottelatin.org',
  // Charlotte Latin publishes its ATHLETICS coverage on a separate domain
  // (`og:site_name: Charlotte Latin School`). The user confirmed 2026-08-28 that
  // a school's own athletics site is legitimate news, so those rows are kept by
  // `alsoAllowedHosts` in sources.ts — and they need this entry too, or their
  // preview fetch 403s and they render permanently preview-less.
  //
  // www.clshawks.com is a CNAME alias that 301s to the apex (verified
  // 2026-08-28); both forms are listed because a redirect between them is
  // invisible until it 403s.
  //
  // Still deliberately NOT listed, for this board or any other: sya.org and
  // issuu.com (third parties the school merely links to) and instagram.com.
  // Being linked BY a school is not being published BY the school.
  'clshawks.com',
  'www.clshawks.com',
  // Apex 301s to www (verified 2026-08-28); both forms are listed because a
  // redirect between them is invisible until it 403s.
  //
  // Covenant Day's boards publish NO date, so each of its 18 candidates gets an
  // article-page fetch through this relay before the section can be ordered
  // — a wider second pass than most schools' ten. Both cache layers (the
  // Worker's 6-hour edge cache and the app's 30-minute sessionStorage cache)
  // sit in front of it, so only the first uncached visitor in a window pays it.
  // Each article page also gets a 14-day last-good copy in KV (STALE_MAX_S), so
  // a refused fetch still serves the page's date and preview.
  'www.covenantday.org',
  'covenantday.org',
  // Apex 301s to www (verified 2026-08-28); both forms are listed because a
  // redirect between them is invisible until it 403s.
  //
  // Davidson Day's board publishes NO date and NO summary, so each of its 9
  // posts gets one article-page fetch through this relay for both
  // (1 board + 9 articles = 10 requests per uncached visitor).
  'www.davidsonday.org',
  'davidsonday.org',
  // Trinity Episcopal School (Charlotte). Both forms listed by convention; the
  // apex answered only a Cloudflare challenge to curl on 2026-12-06, so its
  // redirect could not be confirmed. Like the other Finalsite schools it
  // challenges this relay intermittently, and the KV last-good copy covers that.
  // The board carries summaries on 5 of 9 posts, so an uncached visitor costs
  // 1 board + up to 4 article fetches.
  'www.tescharlotte.org',
  'tescharlotte.org',
  // SouthLake Christian Academy. Both forms are listed by convention. Like the
  // other Finalsite schools it challenges this relay intermittently, and the KV
  // last-good copy covers that. The board has no summaries and shows three posts
  // a page, so an uncached visitor costs 4 board + up to 10 story fetches.
  'www.southlakechristian.org',
  'southlakechristian.org',
  // Gaston Day School's news board is on its OWN ATHLETICS DOMAIN, not on
  // gastonday.org. Ownership was verified from the site itself, not assumed
  // from the domain name: it serves `<title>News - Gaston Day School</title>`
  // and links to gastonday.org for the official athletics handbook.
  //
  // Unlike Charlotte Latin's clshawks.com above, this needs no
  // `alsoAllowedHosts` in sources.ts — the athletics site IS the board here, so
  // every row is same-site by construction rather than an allowed exception.
  //
  // Apex and www BOTH serve 200 directly with no redirect between them
  // (verified 2026-08-28); both forms are listed anyway, per the convention
  // above, so a future redirect cannot silently 403.
  //
  // The board publishes NO date and NO summary, so each of its 8 posts gets one
  // article-page fetch through this relay for its date and preview (2 board
  // pages + 8 articles = 10 requests per uncached visitor). The date pass is
  // load-bearing: the board's DOM order is not chronological until it lands.
  'gastondayathletics.com',
  'www.gastondayathletics.com',
  // Charlotte Preparatory School. www 301s to the apex (verified 2026-12-06);
  // both forms are listed because a redirect between them is invisible until
  // it 403s. The board carries its own dates and summaries, so this school
  // costs ONE relay request per uncached visitor, no article fetches.
  'charlotteprep.org',
  'www.charlotteprep.org',
]

const TIMEOUT_MS = 12_000
/**
 * How long this Worker keeps a fetched page, so repeat visitors never reach the
 * school's site.
 *
 * An article page takes seconds to fetch cold but a fraction of a second cached,
 * and Covenant Day's cold loads hit the app's 12-second limit and dropped
 * stories. The cost is that a new post can take up to six hours to appear,
 * which suits boards that change every few days. Six hours (user, 2026-12-03,
 * up from three) also halves how often the relay asks a school's site at all,
 * which matters now that most of them challenge automated requests.
 *
 * ⚠️ `cf.cacheTtl` CANNOT DO THIS. Finalsite schools sit behind Cloudflare and
 * send `s-maxage=300`, and a site controls its own caching, so a TTL on the
 * fetch was silently capped at five minutes (measured 2026-11-01: cached at 4
 * minutes, cold at 6, with three hours configured). Pages are stored in the
 * Cache API instead.
 *
 * ⚠️ THE CACHE API DOES NOTHING ON `workers.dev`. That is why this relay is on
 * `news.charlotteschoolinsights.com`. The old address still works, uncached.
 *
 * Only a success is stored. At six hours, one stored upstream failure would
 * break a school's section for the rest of the window. Stored pages are per data
 * center and Cloudflare may evict them early, so a miss is normal.
 */
const EDGE_TTL_S = 6 * 60 * 60
/** A browser keeps its copy for less, so the two caches do not add up. */
const BROWSER_TTL_S = 900

/**
 * How long a LAST GOOD COPY may be served when a fresh fetch is refused.
 *
 * WHY. Most roster schools' sites now put a Cloudflare bot challenge in front of
 * every automated request (measured 2026-12-03: 24 of 24 cold relay fetches
 * answered 403). A longer edge cache only delays the outage, because the Cache
 * API copy expires or is evicted. So every successful fetch is also written to
 * Workers KV (binding NEWS_LAST_GOOD), which is global and keeps it until its
 * own expiry. When upstream refuses (non-2xx, timeout or throw), that copy is
 * served instead of the error, for up to 14 days from the fetch (user,
 * 2026-12-03).
 *
 * It is served SILENTLY (user, 2026-12-03): every headline prints its own date,
 * so a reader can tell how recent it is. The X-News-Cache: STALE and
 * X-News-Fetched-At headers are for diagnosis with curl only; the app reads no
 * header.
 *
 * Enforced twice: KV's expirationTtl on each write, and an age check on read,
 * so a copy is never served past 14 days even if KV expiry runs late.
 *
 * This never tries to get past the challenge. It only keeps what was already
 * fetched legitimately, and asks less often.
 */
const STALE_MAX_S = 14 * 24 * 60 * 60
/**
 * A served stale copy is put back into the Cache API for one hour. Without it,
 * every visitor during a challenge streak would send another refused request to
 * the school and another KV read. This caps retries at one per URL per data
 * center per hour, which is also the polite answer to a site signalling "no
 * bots". Inside that hour the copy is answered as HIT. The re-cache never runs
 * past the copy's 14 days: a copy near its limit is re-cached only for the time
 * it has left.
 */
const STALE_RECACHE_S = 60 * 60
/**
 * KV write throttle: skip the write when the stored copy is younger than this.
 *
 * WHY. The free tier allows 1,000 KV writes a day. A write follows only a
 * successful upstream fetch, which the challenge has made rare, but if it lifts:
 * ~130 board and article URLs × a few data centers × four refreshes a day at a
 * 6-hour edge TTL would approach that cap. One write per URL per six hours,
 * globally, stays well under it. A capped (429) or failed write is ignored: the
 * page was still served, and the previous copy stays.
 */
const KV_REWRITE_AFTER_MS = EDGE_TTL_S * 1000
/** KV keys are limited to 512 bytes. No board or article URL comes close. */
const KV_MAX_KEY_BYTES = 512

function cors(origin) {
  const ok = ALLOWED_ORIGINS.includes(origin) || isDevOrigin(origin)
  const allow = ok ? origin : ALLOWED_ORIGINS[0]
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

function deny(status, message, origin) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { 'Content-Type': 'application/json', ...cors(origin) },
  })
}

function relayed(body, contentType, origin, cacheState, fetchedAt) {
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': `public, max-age=${BROWSER_TTL_S}`,
    'X-News-Cache': cacheState,
    ...cors(origin),
  }
  if (fetchedAt) headers['X-News-Fetched-At'] = new Date(fetchedAt).toISOString()
  return new Response(body, { status: 200, headers })
}

/** The KV namespace, or null when the binding is absent (behave as before KV). */
function lastGoodStore(env, key) {
  const kv = env && env.NEWS_LAST_GOOD
  if (!kv) return null
  if (new TextEncoder().encode(key).length > KV_MAX_KEY_BYTES) return null
  return kv
}

/**
 * Store a successful fetch as the last good copy. Throttled (KV_REWRITE_AFTER_MS)
 * and fully guarded: a KV error never fails a request.
 */
async function rememberGood(env, key, body, contentType, fetchedAt) {
  const kv = lastGoodStore(env, key)
  if (!kv) return
  try {
    const prior = await kv.getWithMetadata(key, { type: 'stream' })
    if (prior && prior.value) {
      try {
        await prior.value.cancel()
      } catch {
        // The body is never read; a failed cancel changes nothing.
      }
    }
    const priorAt = prior && prior.metadata && prior.metadata.fetchedAt
    if (typeof priorAt === 'number' && fetchedAt - priorAt < KV_REWRITE_AFTER_MS) return
    await kv.put(key, body, {
      expirationTtl: STALE_MAX_S,
      metadata: { fetchedAt, contentType },
    })
  } catch {
    // Includes the free tier's daily write cap (429). The previous copy stays.
  }
}

/**
 * The last good copy of `key`, or null when there is none, it is older than
 * STALE_MAX_S, or KV fails.
 */
async function lastGood(env, key) {
  const kv = lastGoodStore(env, key)
  if (!kv) return null
  try {
    const got = await kv.getWithMetadata(key, { type: 'arrayBuffer' })
    if (!got || got.value == null) return null
    const fetchedAt = got.metadata && got.metadata.fetchedAt
    if (typeof fetchedAt !== 'number') return null
    if (Date.now() - fetchedAt > STALE_MAX_S * 1000) return null
    return {
      body: got.value,
      contentType: (got.metadata && got.metadata.contentType) || 'text/html; charset=utf-8',
      fetchedAt,
    }
  } catch {
    return null
  }
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') ?? ''

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors(origin) })
    }
    if (request.method !== 'GET') {
      return deny(405, 'Method not allowed', origin)
    }
    // A browser sends Origin on cross-origin fetches. Allow a missing Origin so
    // curl-style health checks still work — the ALLOWED_HOSTS check below is
    // what actually keeps this from being an open proxy.
    if (origin && !ALLOWED_ORIGINS.includes(origin) && !isDevOrigin(origin)) {
      return deny(403, 'Origin not allowed', origin)
    }

    const target = new URL(request.url).searchParams.get('url')
    if (!target) return deny(400, 'Missing ?url=', origin)

    let dest
    try {
      dest = new URL(target)
    } catch {
      return deny(400, 'Malformed url parameter', origin)
    }
    if (dest.protocol !== 'https:') return deny(400, 'Only https is supported', origin)
    if (!ALLOWED_HOSTS.includes(dest.hostname)) {
      return deny(403, `Host not allowed: ${dest.hostname}`, origin)
    }

    // The key is built from this Worker's own host, because the Cache API serves
    // the zone handling the request. It carries no Origin, so one stored page
    // serves every allowed caller, and CORS is added per response below.
    const cacheKey = new Request(
      `${new URL(request.url).origin}/cached?url=${encodeURIComponent(dest.toString())}`,
    )
    const hit = await caches.default.match(cacheKey)
    if (hit) return relayed(hit.body, hit.headers.get('Content-Type'), origin, 'HIT')

    // The last good copy is keyed by the target URL alone, so it serves every
    // data center and every caller.
    const kvKey = dest.toString()

    // Upstream refused or failed: serve the last good copy if one is young
    // enough, and otherwise the same error as before KV existed (same status
    // and message, so the app's error state and the add-school-news
    // diagnostics read the same).
    const staleOr = async (status, message) => {
      const copy = await lastGood(env, kvKey)
      if (!copy) return deny(status, message, origin)
      const leftS = Math.floor((copy.fetchedAt + STALE_MAX_S * 1000 - Date.now()) / 1000)
      const recacheS = Math.max(0, Math.min(STALE_RECACHE_S, leftS))
      ctx.waitUntil(
        caches.default.put(
          cacheKey,
          new Response(copy.body.slice(0), {
            headers: {
              'Content-Type': copy.contentType,
              'Cache-Control': `public, s-maxage=${recacheS}`,
            },
          }),
        ),
      )
      return relayed(copy.body, copy.contentType, origin, 'STALE', copy.fetchedAt)
    }

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    try {
      const upstream = await fetch(dest.toString(), {
        signal: controller.signal,
        redirect: 'follow',
        headers: {
          // Some CMSes serve a stripped page to unknown agents.
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
            '(KHTML, like Gecko) Chrome/126 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml',
          'Accept-Language': 'en-US,en;q=0.9',
        },
      })

      if (!upstream.ok) {
        return await staleOr(upstream.status, `Upstream returned ${upstream.status}`)
      }

      const contentType = upstream.headers.get('Content-Type') ?? 'text/html; charset=utf-8'
      // Read in full here, so the timeout above covers a stalled body and only a
      // complete page is ever stored.
      const body = await upstream.arrayBuffer()
      const fetchedAt = Date.now()
      ctx.waitUntil(
        caches.default.put(
          cacheKey,
          new Response(body.slice(0), {
            headers: {
              'Content-Type': contentType,
              'Cache-Control': `public, s-maxage=${EDGE_TTL_S}`,
            },
          }),
        ),
      )
      ctx.waitUntil(rememberGood(env, kvKey, body.slice(0), contentType, fetchedAt))
      return relayed(body, contentType, origin, 'MISS', fetchedAt)
    } catch (err) {
      const timedOut = err && err.name === 'AbortError'
      return await staleOr(
        timedOut ? 504 : 502,
        timedOut ? 'Upstream timed out' : 'Upstream fetch failed',
      )
    } finally {
      clearTimeout(timer)
    }
  },
}
