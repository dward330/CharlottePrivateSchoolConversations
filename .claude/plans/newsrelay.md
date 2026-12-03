---
name: newsrelay
title: Keep Latest News alive through Finalsite's bot challenge — 6-hour relay cache plus a 14-day last-good copy in Workers KV
status: implemented
phases: 1
created: 2026-12-03
branch: feat/newsrelay
prs: [552]
---

# Keep Latest News alive through Finalsite's bot challenge — 6-hour relay cache plus a 14-day last-good copy in Workers KV

## Goal

Most roster schools' websites now put a Cloudflare bot challenge in front of every
automated request, so the news relay's cold fetches fail and a school's Latest News
section shows its error box whenever the relay's cache has no fresh copy. This plan
changes only the relay Worker (`workers/news-proxy/`). It keeps fetched pages for 6 hours
instead of 3 (user, 2026-12-03). It also stores every successful fetch as a durable
"last good copy" in Workers KV, and serves that copy, silently, for up to 14 days when a
fresh fetch is refused. It works when a school whose board fetch is being challenged still
renders its most recent headlines, and the error box appears only after 14 days without
one successful fetch (or for a school never fetched successfully).

## Context

**The relay.** [`workers/news-proxy/worker.js`](../../workers/news-proxy/worker.js) is a
Cloudflare Worker on `news.charlotteschoolinsights.com` (custom domain, because the Cache
API does nothing on `workers.dev`). Per request it checks two allow-lists
(`ALLOWED_ORIGINS`, `ALLOWED_HOSTS`). It then looks up `caches.default` under a key built
from its own origin (`/cached?url=…`) and on a hit returns `X-News-Cache: HIT`. Otherwise
it fetches upstream with a 12 s timeout, stores only a 2xx in the Cache API for
`EDGE_TTL_S = 3 * 60 * 60`, and returns `MISS`. An upstream non-2xx becomes
`deny(status, 'Upstream returned <status>')`, an abort becomes 504 and any other throw 502.
The handler signature is `fetch(request, _env, ctx)`, so no bindings are used today.
[`wrangler.toml`](../../workers/news-proxy/wrangler.toml) has no `kv_namespaces`.

**The app side needs no change.** [`src/lib/news/fetchNews.ts`](../../src/lib/news/fetchNews.ts)
calls `PROXY = 'https://news.charlotteschoolinsights.com/?url='`, and `getText()` checks
only `res.ok` and reads the body; it never reads response headers. A stale copy is a 200
with the same body shape as before, so every parser and the 30-minute `sessionStorage`
cache behave exactly as now. The user chose to show stale copies **silently**
(2026-12-03): each headline already prints its own date, so a reader can tell how recent
it is. No new UI text, so this plan is single-phase.

**What was measured while planning (2026-12-03, ~18:20 UTC).**
- Through the relay, as cached: 12 of 13 board URLs answered `200 HIT`; Davidson Day
  (`https://www.davidsonday.org/about/news-media/news`) answered
  `403 {"error":"Upstream returned 403"}`. Carmel Christian's board (not Finalsite) answered
  `200 MISS`, so non-challenged schools fetch cold fine.
- Cold, through the relay (a cache-busting query on each board URL so the Cache API
  missed): **24 of 24 fetches answered 403**. That was three rounds, 30 s apart, over
  Providence Day, Cannon, Charlotte Latin, Charlotte Christian, Davidson Day, Covenant Day,
  Charlotte Country Day and Charlotte Catholic. The challenge now covers Country Day and
  Catholic too, not only the six in memory `finalsite-cloudflare-challenge-blocks-relay`.
  The HITs prove that some fetches passed earlier the same day, but none passed in this
  window.
- So **a longer cache only delays the outage**: a section dies once its copy expires or the
  data center evicts it (Cache API copies are per data center and evictable). Durability
  needs a store that outlives both, which is Workers KV (global, persists until its own
  expiration). The `pdrevamp` plan's *Implementation notes* hold the earlier relay probes.
- **No published feed to switch to.** Providence Day's board page (read in Chrome) declares
  no RSS or Atom `<link rel="alternate">`; its only "feed" link is `/site-feedback`. The
  other Finalsite boards share the template, but step 7 checks each in a browser before
  that is written down as fact.

**Free-tier limits that shape the design** (Workers KV, free plan): 100,000 reads/day,
1,000 writes/day, 1 GB stored, values ≤ 25 MiB, keys ≤ 512 bytes. A write happens only
after a successful upstream fetch, and upstream is reached only on a Cache API miss. So
writes are bounded by successful cold fetches, which the challenge has made rare. A
throttle (step 3) keeps writes under the cap even if the challenge lifts: about 130 board
and article URLs, times a few data centers, times four refreshes a day at a 6-hour TTL,
would otherwise approach 1,000.

**Docs that state "3 hours" and must move to 6:** `worker.js` (the `EDGE_TTL_S` comment
block and the Covenant Day comment in `ALLOWED_HOSTS`, "the Worker's 3-hour edge cache"),
`workers/news-proxy/README.md` (the *Cost* section) and
`.claude/skills/add-school-news/SKILL.md` (the free-tier trap, "a 3-hour edge cache").
The README's *Health check* still uses Providence Day's old board URL
(`/about/pd-communications/news-media`, which 404s since the revamp), so it goes stale
with this change too.

**Deploying.** The Worker is a separate deploy target from `npm run deploy` (`CLAUDE.md`,
*Search-indexability* and *Publishing* standards). It needs a Cloudflare API token from
the user (procedure: `add-school-news` SKILL step 5b, "Get a credential from the user").
`npx wrangler login` fails on this machine; use `CLOUDFLARE_API_TOKEN=<token> npx wrangler …`.
Creating a KV namespace needs one more permission than a deploy: **Account → Workers KV
Storage → Edit**.

**Nearest precedent.** Plan/PR #395 moved the relay to the Cache API on its own subdomain
(memory `news-relay-cache-capped-at-5-min`). It found that `cf.cacheTtl` is silently capped
by the school's `s-maxage=300`. That is why storage must be explicit (Cache API, and now
KV) and never a fetch option.

## Decisions

- **Stale copies are served silently** (user, 2026-12-03). No header is read by the app and
  no "as of" line. So single-phase, with no UX gate and no Claude Design step.
- **Maximum stale age is 14 days** (user, 2026-12-03), counted from the last successful
  fetch. Enforced twice: KV `expirationTtl` on each write, and an age check on read
  (`fetchedAt` in metadata). The read check means a copy is never served past 14 days, even
  if KV expiry runs late.
- **Edge cache 3 h → 6 h** (user, 2026-12-03): `EDGE_TTL_S = 6 * 60 * 60`. The cost is that
  a new post can take up to 6 hours to appear. `BROWSER_TTL_S` stays 900.
- **KV, not a second Cache API entry, for the last-good copy.** The Cache API is per data
  center and evictable, so it cannot promise 14 days; KV can.
- **Order of operations per request:** Cache API hit → `HIT`. Miss → upstream fetch.
  Success → Cache API put (6 h) and throttled KV put → `MISS`. Failure (non-2xx, timeout or
  throw) → KV read → if a copy younger than 14 days exists, serve it as `STALE`, else the
  existing error. KV is read only on the failure path, so reads stay tiny.
- **A served stale copy is also put back into the Cache API for 1 hour**
  (`STALE_RECACHE_S = 3600`). Without it, every visitor during a challenge streak would
  send another refused request to the school and another KV read. This caps retries at one
  per URL per data center per hour. Being polite to a site that is signalling "no bots" is
  part of the point.
- **KV write throttle:** before a put, `getWithMetadata(key, { type: 'stream' })`, cancel
  the stream, and skip the put if `metadata.fetchedAt` is under 6 hours old. A failed put
  (including the daily-cap 429) is caught and ignored: the page was still served, and the
  previous last-good copy stays.
- **KV key = the target URL** (`dest.toString()`). Skip the KV write and read when it is
  over 512 bytes; no board or article URL today comes close.
- **New response headers:** `X-News-Cache: STALE` and `X-News-Fetched-At: <ISO time>` on
  stale responses, for diagnosis with `curl` only. `X-News-Fetched-At` also goes on `MISS`.
  Not added to `Access-Control-Expose-Headers`, since the app does not read them.
- **Binding name `NEWS_LAST_GOOD`.** The handler parameter `_env` becomes `env`. If the
  binding is missing (a deploy without it), the Worker must behave exactly as today:
  guard every KV call with `env?.NEWS_LAST_GOOD`.
- **Never get past the challenge.** No headless or Browser Rendering fetch to solve it, no
  header or fingerprint changes aimed at it, no cron or retry loop that polls until a
  request slips through. The schools put the challenge there on purpose; this plan only
  fetches less often and keeps what it already fetched legitimately. The existing
  browser-like `User-Agent` stays as it is (it predates the challenge, and the
  `add-school-news` skill records why).
- **Single-phase**: adds no user-facing text.

## Approvals needed

- **A Cloudflare API token from the user at the start of `/implement`**, with
  **Account → Workers Scripts → Edit** and **Account → Workers KV Storage → Edit**. It is
  needed to create the KV namespace (step 1) and to deploy (step 8). Ask for it first, in
  one message, so the build does not stall halfway. Remind the user to roll the token
  afterwards.
- **Creating the KV namespace** adds a resource to the user's Cloudflare account. The
  user's request for this plan covers it, but say what will be created
  (`news-proxy-NEWS_LAST_GOOD`, free tier) when asking for the token.
- **Deploying the Worker is the user's call in the moment**, like `npm run deploy`
  (`CLAUDE.md` *Publishing standard*: the Worker "is a separate deploy target with the same
  standard"). Build, test and merge, then ask before `wrangler deploy`. Never chain it after
  `gh pr merge`.

No UX approval is needed: nothing visible changes.

## Out of scope

- **Any app change** (`src/**`): no "as of" line, no new chrome keys, no locale work.
- **Getting past the challenge** by any means (see Decisions).
- **Asking the schools to allow-list the relay.** It is a reasonable human step (email each
  school's web team) and the only route to fresh copies if the challenge stays. Offer it
  in the closing report; it is not code.
- **Scheduled pre-warming** (a cron trigger fetching boards). It would raise automated
  traffic against sites that are challenging bots.
- **Changing `npm run deploy`** or the GitHub Pages site.

## Steps

Single-phase — adds no user-facing text.

1. **Get the token, then create the KV namespace.** Ask for the token (see *Approvals
   needed*). Then, in `workers/news-proxy/`:
   `CLOUDFLARE_API_TOKEN=<token> npx wrangler kv namespace create NEWS_LAST_GOOD`.
   Record the printed `id`; it is not a secret. If the user is not ready, do steps 2–6 and
   leave a placeholder `id` with a `# TODO` that `wrangler deploy` will refuse, and say so.
2. **Bind it** in `workers/news-proxy/wrangler.toml`:
   ```toml
   # Last good copy of every fetched page, served for up to 14 days when the school's
   # site refuses a fresh fetch (Cloudflare bot challenge). See STALE_MAX_S in worker.js.
   [[kv_namespaces]]
   binding = "NEWS_LAST_GOOD"
   id = "<id from step 1>"
   ```
3. **Edit `workers/news-proxy/worker.js`.**
   - `EDGE_TTL_S = 6 * 60 * 60`. Rewrite its comment: "up to six hours to appear", and
     "Only a success is stored" stays true for the Cache API on the MISS path.
   - New constants with WHY comments: `STALE_MAX_S = 14 * 24 * 60 * 60` (user, 2026-12-03;
     the stale copy is served silently because every headline prints its own date);
     `STALE_RECACHE_S = 60 * 60` (one refused retry per URL per data center per hour);
     `KV_REWRITE_AFTER_MS = EDGE_TTL_S * 1000` (the write throttle, with the free-tier
     arithmetic from *Context*).
   - `relayed(body, contentType, origin, cacheState, fetchedAt)` adds
     `X-News-Fetched-At` when `fetchedAt` is given.
   - Two small helpers, each fully `try/catch`-wrapped so that a KV error never fails a
     request: `rememberGood(env, key, body, contentType)` (throttle check, then
     `put(key, body, { expirationTtl: STALE_MAX_S, metadata: { fetchedAt: Date.now(), contentType } })`)
     and `lastGood(env, key)` (`getWithMetadata(key, { type: 'arrayBuffer' })`, returning
     `null` when absent or older than `STALE_MAX_S`).
   - In `fetch(request, env, ctx)`, after a successful upstream read, run
     `ctx.waitUntil(rememberGood(...))` beside the existing Cache API put. On every failure
     path (non-2xx, `AbortError`, other throw), call `lastGood()` first. On a hit,
     `ctx.waitUntil(caches.default.put(cacheKey, …s-maxage=STALE_RECACHE_S…))` and return
     `relayed(…, 'STALE', fetchedAt)`. When the stale copy is re-served from the Cache API
     inside that hour, it reports `HIT`; that is fine, and the README says so. Otherwise
     return the existing `deny(…)` unchanged (same status and messages, so the app's error
     state and the `add-school-news` diagnostics still read the same).
   - Fix the Covenant Day comment in `ALLOWED_HOSTS` ("the Worker's 3-hour edge cache") to
     6-hour, and mention the KV copy.
4. **Add a Node test**, `workers/news-proxy/worker.test.mjs` (`node --test`), that imports
   `worker.js` with stubbed globals: an in-memory `caches.default` (`match`/`put`), a fake
   `fetch` returning a chosen status or throwing, and a fake `NEWS_LAST_GOOD`
   (`get`/`getWithMetadata`/`put`, with metadata). Cases:
   - (a) upstream 200 → `MISS`, Cache API put and KV put with `fetchedAt`;
   - (b) upstream 403 with a 2-day-old KV copy → 200 `STALE`, the body is the stored body,
     `X-News-Fetched-At` is set, and a Cache API put with `s-maxage=3600`;
   - (c) upstream 403 with a 15-day-old copy → the existing 403 JSON error;
   - (d) upstream 403, no copy → the existing error;
   - (e) timeout (`AbortError`) with a copy → `STALE`;
   - (f) success when KV already holds a copy under 6 h old → no KV put;
   - (g) KV `put` throwing → still `MISS` 200;
   - (h) no `NEWS_LAST_GOOD` binding at all → behaves as today (MISS on success, error on 403);
   - (i) disallowed host and disallowed origin → unchanged 403s.

   Add `"test:newsrelay": "node --test workers/news-proxy/worker.test.mjs"` to
   `package.json` `scripts`. Do not chain it into `build`: the Worker is a separate deploy
   target. Do run it in *Verification*.
5. **README** (`workers/news-proxy/README.md`):
   - *Cost*: 6 hours; a new subsection *Last good copy (Workers KV)* covering what is
     stored, the 14-day limit and why it is silent, the `STALE` and `X-News-Fetched-At`
     headers, the 1-hour re-cache, the write throttle and the free-tier numbers;
   - the response states are now `HIT`, `MISS` and `STALE`;
   - *Deploy*: the `kv_namespaces` binding, the extra token permission, and the
     `CLOUDFLARE_API_TOKEN=… npx wrangler deploy` form;
   - *Health check*: change the example URL to
     `https://www.providenceday.org/pd-communications/news-media`, and say a `200` may be
     `HIT`, `MISS` or `STALE`; it is not proof the school's site is reachable.
6. **Skill text** (`.claude/skills/add-school-news/SKILL.md`):
   - the free-tier trap: "a 6-hour edge cache plus a 14-day last-good copy";
   - the token paragraph in step 5b: add that a change to `kv_namespaces` also needs
     **Workers KV Storage → Edit**;
   - the *Diagnosing a broken section* table: a row for "Section shows old headlines,
     none newer" → `curl -sI` the relay and read `X-News-Cache: STALE` /
     `X-News-Fetched-At`, which means the school's site is refusing the relay (Cloudflare
     challenge), not a parser bug;
   - the "Error state, one school" row: add that with KV in place, an error now means 14
     days of refusals or a page never fetched successfully.

   Then bump `updated` for `add-school-news` in [`.claude/SKILLS.md`](../SKILLS.md) to the
   implement date, with a one-line note of the change, in this same PR.
7. **Record the feed check.** In Chrome (Claude in Chrome extension; the school sites
   challenge every scripted client), open each Finalsite board in `src/lib/news/sources.ts`
   one at a time, ~2.5 s apart. Read `document.querySelectorAll('link[rel=alternate]')` and
   any `rss`/`atom` links. Write the result, with each board URL and the date, as a
   `## Feeds` note in `workers/news-proxy/README.md`. If a school does advertise a feed,
   note it there as a lead for a later plan; do not switch any parser here.
8. **Deploy the Worker (ask first).** After merge, ask the user for the go-ahead. Then
   `cd workers/news-proxy && CLOUDFLARE_API_TOKEN=<token> npx wrangler deploy`, and run
   the live checks in *Verification*. Remind the user to roll the token.
9. **Memory.** Update `finalsite-cloudflare-challenge-blocks-relay` (Country Day and
   Catholic are challenged too; cold pass rate 0/24 on 2026-12-03; the relay now serves a
   14-day KV copy) and `news-relay-cache-capped-at-5-min` (TTL now 6 h, plus KV). Add the
   plan's shipped line to `MEMORY.md`.

## Verification

- [ ] `npm run test:newsrelay`: all nine cases pass. Show the output.
- [ ] Negative test of the test, per repo convention: temporarily make `lastGood()` return
      `null`, confirm cases (b) and (e) fail with the expected assertion message (and only
      those), then restore and diff `worker.js` back.
- [ ] `cd workers/news-proxy && npx wrangler deploy --dry-run --outdir /tmp/<scratch>`:
      bundles cleanly with the KV binding listed. Needs no token.
- [ ] `npm run check:news` passes (the host allow-lists are unchanged).
- [ ] `npm run build` passes (no `src` change is expected; this proves it).
- [ ] After the user-approved deploy, live checks with plain `curl` against the relay
      (never against school sites directly):
  - a board known to be cached reads `200` with `X-News-Cache: HIT`;
  - the KV copy: `CLOUDFLARE_API_TOKEN=… npx wrangler kv key list --binding NEWS_LAST_GOOD --remote`
    lists the URLs fetched since deploy. A fresh namespace is empty until a successful fetch
    lands, and with the challenge in force that can take a while, so record the count
    rather than expecting a number;
  - the live `STALE` path: a cache-busting query cannot test it, because the query changes
    the KV key too. Once a board has a KV copy, request it after its Cache API copy has
    expired (or from `npx wrangler tail` while a challenged school's page loads): expect
    `200` with `X-News-Cache: STALE` and `X-News-Fetched-At`. If no stored URL has
    expired yet by the end of the session, say so; the Node test already covers the logic.
    Record what was seen in *Implementation notes*;
  - a disallowed host still answers `403 Host not allowed`.
- [ ] Browser: the built site (`npm run build && npx vite preview`) and the live site after
      deploy: Davidson Day's Latest News (challenged at planning time) renders headlines
      once its board has a KV copy, or still shows the error if it never had a successful
      fetch since deploy. Record which; the second is expected behavior, not a defect.

## Risks

| Risk | Mitigation |
|---|---|
| A fresh KV namespace starts empty, so a school challenged since before deploy keeps its error box until one fetch passes | Expected; say so in the report. The Cache API copies already live keep sections up meanwhile, and the first pass populates KV. |
| KV write cap (1,000/day) reached if the challenge lifts | The 6 h write throttle; a capped put is caught and ignored. |
| A KV error or missing binding breaks the relay for every school | Every KV call is `try/catch`-wrapped and binding-guarded; test cases (g) and (h). |
| A stale copy hides a real parser break (site redesign) for 14 days | The parser still sees the old, valid HTML, so it renders the last real headlines; a redesign shows up once a fresh fetch passes or the copy expires. The step 6 diagnostics row tells a maintainer how to spot a `STALE` answer. Accepted by the user's choice of silent stale. |
| Deploy chained after merge by momentum | Step 8 asks first; never in the same command as `gh pr merge`. |
| A token pasted into the conversation | Remind the user to roll it after step 8. |

## Implementation notes

### Build 2026-12-03

- **Step 1:** the token arrived mid-build, so steps 2–7 were built first against a placeholder
  id, then the namespace was created before any merge (review finding #2). Current `wrangler`
  (4.170.0) titles the namespace **`NEWS_LAST_GOOD`**, not `news-proxy-NEWS_LAST_GOOD` as
  *Approvals needed* expected. Id `13b1469e57e94e739c9b9757ae2d7e0d`, now in `wrangler.toml`.
- **Deviation, `STALE` is any failed fetch.** As decided, the copy is served on any non-2xx,
  timeout or throw, so a board that **moved** (a `404`, as in the Providence Day rebuild) now
  shows its last headlines for up to 14 days instead of the error state. The README, the
  `add-school-news` diagnostics and `SKILLS.md` say so and tell a maintainer to open the
  board URL in a browser (review finding #1). No extra header was added.
- **Deviation, re-cache capped.** A stale copy is re-cached for `min(STALE_RECACHE_S, time
  left before 14 days)`, not a flat hour, so the Cache API never extends a copy past 14 days
  (review finding #4). Test case (b2) covers it; ten cases in all.
- **Plan's "KV is read only on the failure path" is not quite true:** the write throttle
  reads once per successful cold fetch. The README states the real figure (finding #3).
- **`HIT` carries no `X-News-Fetched-At`** (the plan put it on `MISS` and `STALE` only), so
  the README tells a maintainer to re-check after an hour when the first answer is `HIT`.
- **Step 6:** the existing "check this first" diagnostics row said any `403` confirms a
  missing host; it now names `403 Host not allowed` and points `403 Upstream returned 403`
  at the new row, since both are 403s.
- **Steps 8 and 9 run after the merge:** the Worker deploy (asked for first) with its live
  checks, then the memory updates. Their results are recorded below once done.
- **Step 7 (feeds):** all nine Finalsite boards checked in Chrome; none declares a feed.
  Recorded in the README's `## Feeds`.

### Adversarial review 2026-12-03

**Pass 1:** 5 found, 5 confirmed, 0 rejected, 5 fixed, 0 declined.

- #1 (R1) should-fix: docs said `STALE` means the challenge; it is any failed fetch → **fixed** (docs only).
- #2 (R2) should-fix: placeholder KV id would break every deploy after merge; no notes on pending steps → **fixed** (namespace created, real id, these notes).
- #3 (R3) minor: README "KV is read only on the failure path" → **fixed**.
- #4 (R4) minor: flat 1-hour re-cache could run past 14 days → **fixed** (capped, test b2).
- #5 (R5) minor: dropped "three" from a dated measurement comment → **fixed**.

**Pass 2** (on the fix diff `bca17fbe..66ea38a2`): 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.

- #1 (R1) minor: `wrangler.toml` and the SKILL free-tier trap still said the copy is only for a refused fetch → **fixed, not re-reviewed**.
- #2 (R2) minor: notes did not say steps 8 and 9 run after merge → **fixed, not re-reviewed**.

**Pass 3** (asked for by the developer after merge, on `66ea38a2..c8f97d39`: the pass-2 fixes and
the status flip): 0 found. Nothing is left unreviewed or open.

### Deploy and live checks 2026-12-03

- **Worker deployed** on the user's go-ahead: version `ff7ad94f-c0e6-4d20-8a21-cfb9afcea9b0`,
  bound to `NEWS_LAST_GOOD` (`13b1469e57e94e739c9b9757ae2d7e0d`), on
  `news.charlotteschoolinsights.com`. Main was at 5d78277d.
- **Relay, plain `curl`:** 9 of the 10 boards in `sources.ts` answered `200 HIT`. Davidson Day
  answered `403` (no copy yet). A disallowed host still answers
  `403 {"error":"Host not allowed: example.com"}`.
- **KV write path, live:** the namespace was empty right after deploy (every answer was a
  Cache API `HIT`). One uncached Carmel Christian article fetched through the relay answered
  `200 MISS` with `X-News-Fetched-At`, and its key appeared with `expiration − fetchedAt` =
  1,209,600 s (14 days).
- **Browser, live site:** Providence Day and Davidson Day both rendered Latest News. Davidson
  Day's challenge proved **intermittent**: that page load's fresh fetches passed, and KV then
  held its board plus all 9 article pages. So Davidson Day now has a 14-day copy to fall
  back on. The plan's second outcome (error until a first success) did not occur.
- **Live `STALE` path: not observed** in this session. It needs a stored page's Cache API
  copy to expire (6 h) and a refused fetch after it. The Node tests cover the logic
  (cases b, b2, c, e).
- **Memory (step 9):** `finalsite-cloudflare-challenge-blocks-relay` and
  `news-relay-cache-capped-at-5-min` updated, with the MEMORY.md lines.
