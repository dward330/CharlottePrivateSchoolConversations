---
name: newssouthlake
title: Latest News for SouthLake Christian Academy
status: implemented
phases: 1
created: 2026-12-27
branch: feat/southlake-news
prs: [668]
---

# Latest News for SouthLake Christian Academy

## Goal

SouthLake's page shows the school's own athletic headlines, live, like the other schools' pages.

## Context

- The board is the user's choice (2026-12-27): "For news we can use their athletic news section for now:
  https://www.southlakechristian.org/athletics".
- Everything about its markup is in `source-material/news/southlake-christian/SouthLake Christian Academy -
  News - News Board Structure.md`. Read it first.

## Decisions

- **Single-phase.** Headlines are never translated, and the section's own labels already exist in every language.
- **Story links use `/news/details/~board/<data-slug>`.** The board prints `href="#"`, and the other
  address, `/athletics/~board/<data-slug>`, opens the Athletics page without the story.
- **Four board addresses:** the Athletics page plus "Load More" rows 4, 7 and 10. That covers the section's ten.
- **No `publishedAt`:** the board dates every post. **No `alsoAllowedHosts`:** every story is on the school's site.
- **Auto-run terms** (user, 2026-12-27, SouthLake only): confirmed review findings are fixed and the PR is merged.
  The Worker deploy and the site deploy are the user's.

## Steps

1. Add `src/lib/news/parsers/southlake-christian.ts`.
2. Register `southlake-christian` in `src/lib/news/sources.ts`.
3. Add `www.southlakechristian.org` and `southlakechristian.org` to `ALLOWED_HOSTS` in
   `workers/news-proxy/worker.js`.
4. Commit the board record under `source-material/news/southlake-christian/`.
5. `npm run schema` if `check:schema` asks for it.

## Out of scope

The school's wider news page, a news filter for student names (the section's standing exception), and both deploys.

## Verification

- `npx tsc -b`, `npm run check:news`, `npm run build`, `npm run lint` on the changed files.
- The section in a browser with the relay answered from captured pages, because the live relay refuses the host
  until the Worker is deployed: ten rows, newest first, photos, previews, each link opening its story.
- With no relay: the error state, with a working link to the board.
- After the user's Worker deploy: `curl` the relay for the board and confirm it is not `Host not allowed`.

## Implementation notes

- **The relay is not redeployed yet.** `workers/news-proxy/worker.js` allows the two hosts in this PR. Until the user deploys the
  Worker, SouthLake's section shows its error state, so the Worker goes out before the site.
- **A shared cache rule changed.** A list missing an extra board page is now cached for 2 minutes on every board, not only on boards
  that publish no date (review pass 1).
- **The Summer Schedule Builder was scored in the same PR: NO-GO.** 0 of 53 camps have a published price. It is in the summer record.
- **`ArtsProgram.tsx`** got a unique React key per season entry, because SouthLake has two spring entries.
- **Labels, settled 2026-12-27:** the shared labels say "News & Media", and this board is athletics only. The user approved athletics wording
  for SouthLake alone ("a rare situation where they dont have general news"). `athleticsOnly` in `sources.ts` turns it on, in all ten languages.
- **Review:** pass 1, 9 findings (8 fixed, 1 held); pass 2, 4 (all fixed); pass 3, 1 (fixed).
