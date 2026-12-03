// Tests for the news relay's cache layers: the Cache API (6 h) and the
// last-good copy in Workers KV (served for up to 14 days when upstream refuses).
//
//   npm run test:newsrelay
//
// worker.js runs on Cloudflare, so its runtime globals (caches.default, fetch)
// are stubbed here. Request, Response and TextEncoder are Node's own.

import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'

const RELAY = 'https://news.charlotteschoolinsights.com/'
const BOARD = 'https://www.davidsonday.org/about/news-media/news'
const ORIGIN = 'https://charlotteschoolinsights.com'
const DAY_MS = 24 * 60 * 60 * 1000
const HOUR_MS = 60 * 60 * 1000

// ---- stubs ---------------------------------------------------------------

/** In-memory caches.default. Records each put with its Cache-Control. */
function makeCache() {
  const store = new Map()
  const puts = []
  return {
    store,
    puts,
    async match(req) {
      const hit = store.get(req.url)
      return hit ? hit.clone() : undefined
    },
    async put(req, res) {
      puts.push({ url: req.url, cacheControl: res.headers.get('Cache-Control') })
      store.set(req.url, res)
    },
  }
}

/** Fake NEWS_LAST_GOOD with get/getWithMetadata/put and metadata. */
function makeKv({ throwOnPut = false } = {}) {
  const store = new Map()
  const puts = []
  return {
    store,
    puts,
    seed(key, text, fetchedAt, contentType = 'text/html; charset=utf-8') {
      store.set(key, { value: new TextEncoder().encode(text).buffer, metadata: { fetchedAt, contentType } })
    },
    async get(key, opts) {
      const got = await this.getWithMetadata(key, opts)
      return got.value
    },
    async getWithMetadata(key, opts = {}) {
      const e = store.get(key)
      if (!e) return { value: null, metadata: null }
      const type = typeof opts === 'string' ? opts : opts.type
      let value = e.value
      if (type === 'stream') value = new Response(e.value.slice(0)).body
      else if (type === 'text') value = new TextDecoder().decode(e.value)
      else value = e.value.slice(0)
      return { value, metadata: e.metadata }
    },
    async put(key, value, opts = {}) {
      puts.push({ key, opts })
      if (throwOnPut) throw new Error('KV put failed: 429 Too Many Requests')
      const buf = value instanceof ArrayBuffer ? value : new TextEncoder().encode(String(value)).buffer
      store.set(key, { value: buf, metadata: opts.metadata })
    },
  }
}

/** Fake fetch: a status with a body, or a thrown error. Counts calls. */
function setUpstream(behaviour) {
  globalThis.__upstreamCalls = 0
  globalThis.fetch = async () => {
    globalThis.__upstreamCalls++
    if (behaviour.throw) throw behaviour.throw
    return new Response(behaviour.body ?? '', {
      status: behaviour.status,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    })
  }
}

function makeCtx() {
  const pending = []
  return {
    pending,
    waitUntil(p) {
      pending.push(p)
    },
    settle: () => Promise.all(pending),
  }
}

function relayRequest(target = BOARD, origin = ORIGIN) {
  const headers = origin ? { Origin: origin } : {}
  return new Request(`${RELAY}?url=${encodeURIComponent(target)}`, { headers })
}

function abortError() {
  const e = new Error('The operation was aborted')
  e.name = 'AbortError'
  return e
}

let cache
let worker

beforeEach(async () => {
  cache = makeCache()
  globalThis.caches = { default: cache }
  worker ??= (await import('./worker.js')).default
})

// ---- cases ---------------------------------------------------------------

test('(a) upstream 200 → MISS, Cache API put for 6 h and KV put with fetchedAt', async () => {
  const kv = makeKv()
  const ctx = makeCtx()
  setUpstream({ status: 200, body: '<html>fresh</html>' })
  const before = Date.now()
  const res = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, ctx)
  await ctx.settle()

  assert.equal(res.status, 200)
  assert.equal(res.headers.get('X-News-Cache'), 'MISS')
  assert.ok(res.headers.get('X-News-Fetched-At'), 'MISS carries X-News-Fetched-At')
  assert.equal(await res.text(), '<html>fresh</html>')

  assert.equal(cache.puts.length, 1)
  assert.equal(cache.puts[0].cacheControl, 'public, s-maxage=21600')

  assert.equal(kv.puts.length, 1, 'one KV put')
  const { key, opts } = kv.puts[0]
  assert.equal(key, BOARD)
  assert.equal(opts.expirationTtl, 14 * 24 * 60 * 60)
  assert.ok(opts.metadata.fetchedAt >= before, 'fetchedAt is the fetch time')
  assert.equal(opts.metadata.contentType, 'text/html; charset=utf-8')
  assert.equal(new TextDecoder().decode(kv.store.get(BOARD).value), '<html>fresh</html>')
})

test('(b) upstream 403 with a 2-day-old KV copy → 200 STALE, re-cached for 1 h', async () => {
  const kv = makeKv()
  const fetchedAt = Date.now() - 2 * DAY_MS
  kv.seed(BOARD, '<html>last good</html>', fetchedAt)
  const ctx = makeCtx()
  setUpstream({ status: 403, body: 'challenge' })
  const res = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, ctx)
  await ctx.settle()

  assert.equal(res.status, 200, 'stale copy served as 200')
  assert.equal(res.headers.get('X-News-Cache'), 'STALE')
  assert.equal(res.headers.get('X-News-Fetched-At'), new Date(fetchedAt).toISOString())
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), ORIGIN)
  assert.equal(await res.text(), '<html>last good</html>')

  assert.equal(cache.puts.length, 1, 'stale copy put back in the Cache API')
  assert.equal(cache.puts[0].cacheControl, 'public, s-maxage=3600')
  assert.equal(kv.puts.length, 0, 'a refused fetch writes nothing to KV')

  // Inside that hour the copy is answered from the Cache API, with no new
  // upstream request.
  setUpstream({ status: 403 })
  const again = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, makeCtx())
  assert.equal(again.headers.get('X-News-Cache'), 'HIT')
  assert.equal(globalThis.__upstreamCalls, 0)
  assert.equal(await again.text(), '<html>last good</html>')
})

test('(b2) a copy near its 14 days is re-cached only for the time it has left', async () => {
  const kv = makeKv()
  kv.seed(BOARD, '<html>nearly expired</html>', Date.now() - 14 * DAY_MS + 10 * 60 * 1000)
  const ctx = makeCtx()
  setUpstream({ status: 403 })
  const res = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, ctx)
  await ctx.settle()

  assert.equal(res.headers.get('X-News-Cache'), 'STALE')
  const m = /s-maxage=(\d+)/.exec(cache.puts[0].cacheControl)
  assert.ok(m, 're-cached with an s-maxage')
  const s = Number(m[1])
  assert.ok(s > 590 && s <= 600, `re-cache capped at the ~600 s left, got ${s}`)
})

test('(c) upstream 403 with a 15-day-old copy → the existing 403 JSON error', async () => {
  const kv = makeKv()
  kv.seed(BOARD, '<html>too old</html>', Date.now() - 15 * DAY_MS)
  const ctx = makeCtx()
  setUpstream({ status: 403 })
  const res = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, ctx)
  await ctx.settle()

  assert.equal(res.status, 403)
  assert.deepEqual(await res.json(), { error: 'Upstream returned 403' })
  assert.equal(cache.puts.length, 0)
})

test('(d) upstream 403, no copy → the existing error', async () => {
  const kv = makeKv()
  const ctx = makeCtx()
  setUpstream({ status: 403 })
  const res = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, ctx)
  await ctx.settle()

  assert.equal(res.status, 403)
  assert.deepEqual(await res.json(), { error: 'Upstream returned 403' })
  assert.equal(res.headers.get('X-News-Cache'), null)
  assert.equal(cache.puts.length, 0)
})

test('(e) timeout (AbortError) with a copy → STALE; without one → 504', async () => {
  const kv = makeKv()
  kv.seed(BOARD, '<html>kept</html>', Date.now() - 3 * DAY_MS)
  setUpstream({ throw: abortError() })
  const ctx = makeCtx()
  const res = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, ctx)
  await ctx.settle()
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('X-News-Cache'), 'STALE')
  assert.equal(await res.text(), '<html>kept</html>')

  globalThis.caches = { default: makeCache() }
  const bare = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: makeKv() }, makeCtx())
  assert.equal(bare.status, 504)
  assert.deepEqual(await bare.json(), { error: 'Upstream timed out' })

  setUpstream({ throw: new TypeError('network down') })
  const thrown = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: makeKv() }, makeCtx())
  assert.equal(thrown.status, 502)
  assert.deepEqual(await thrown.json(), { error: 'Upstream fetch failed' })
})

test('(f) success when KV already holds a copy under 6 h old → no KV put', async () => {
  const kv = makeKv()
  const fetchedAt = Date.now() - 2 * HOUR_MS
  kv.seed(BOARD, '<html>recent</html>', fetchedAt)
  const ctx = makeCtx()
  setUpstream({ status: 200, body: '<html>fresh</html>' })
  const res = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, ctx)
  await ctx.settle()

  assert.equal(res.headers.get('X-News-Cache'), 'MISS')
  assert.equal(kv.puts.length, 0, 'throttled')
  assert.equal(kv.store.get(BOARD).metadata.fetchedAt, fetchedAt, 'prior copy kept')

  // Past the throttle, the copy is rewritten.
  kv.seed(BOARD, '<html>older</html>', Date.now() - 7 * HOUR_MS)
  globalThis.caches = { default: makeCache() }
  const ctx2 = makeCtx()
  await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, ctx2)
  await ctx2.settle()
  assert.equal(kv.puts.length, 1, 'rewritten after 6 h')
})

test('(g) KV put throwing → still MISS 200', async () => {
  const kv = makeKv({ throwOnPut: true })
  const ctx = makeCtx()
  setUpstream({ status: 200, body: '<html>fresh</html>' })
  const res = await worker.fetch(relayRequest(), { NEWS_LAST_GOOD: kv }, ctx)
  await ctx.settle() // a rejected waitUntil would throw here

  assert.equal(res.status, 200)
  assert.equal(res.headers.get('X-News-Cache'), 'MISS')
  assert.equal(await res.text(), '<html>fresh</html>')
  assert.equal(kv.puts.length, 1, 'the put was attempted')
})

test('(h) no NEWS_LAST_GOOD binding → behaves as before KV', async () => {
  for (const env of [{}, undefined]) {
    globalThis.caches = { default: makeCache() }
    setUpstream({ status: 200, body: '<html>fresh</html>' })
    const ctx = makeCtx()
    const ok = await worker.fetch(relayRequest(), env, ctx)
    await ctx.settle()
    assert.equal(ok.status, 200)
    assert.equal(ok.headers.get('X-News-Cache'), 'MISS')

    globalThis.caches = { default: makeCache() }
    setUpstream({ status: 403 })
    const refused = await worker.fetch(relayRequest(), env, makeCtx())
    assert.equal(refused.status, 403)
    assert.deepEqual(await refused.json(), { error: 'Upstream returned 403' })
  }
})

test('(i) disallowed host and disallowed origin → unchanged 403s', async () => {
  const kv = makeKv()
  kv.seed('https://example.com/', '<html>x</html>', Date.now())
  setUpstream({ status: 200, body: 'never' })

  const host = await worker.fetch(relayRequest('https://example.com/'), { NEWS_LAST_GOOD: kv }, makeCtx())
  assert.equal(host.status, 403)
  assert.deepEqual(await host.json(), { error: 'Host not allowed: example.com' })

  const origin = await worker.fetch(relayRequest(BOARD, 'https://evil.example'), { NEWS_LAST_GOOD: kv }, makeCtx())
  assert.equal(origin.status, 403)
  assert.deepEqual(await origin.json(), { error: 'Origin not allowed' })

  assert.equal(globalThis.__upstreamCalls, 0, 'neither request reached upstream')
  assert.equal(kv.puts.length, 0)
})
