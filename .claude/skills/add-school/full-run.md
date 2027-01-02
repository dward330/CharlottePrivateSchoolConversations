# The full run: a school and all its sections, start to finish

`/add-school` step 5d offers this. The first was SouthLake Christian Academy on 2026-12-27:
seven PRs (#667 to #673), about ten hours by the clock, three of them waiting for a usage limit
to reset.

## What the user agrees to

Ask, in one message, and wait for the answer. **An agreement covers one school.** It never
carries to the next one, and an earlier run is not permission.

| Without stopping | Always stops for the user |
|---|---|
| Fixing every confirmed finding in all four review passes | Any deploy: the site, and the news Worker |
| Translating before the user has read the English | Any UX change. Hold that piece, build the rest |
| Merging each PR | A sign-in, a token, or a site that refuses Chrome |
| Taking the cautious reading on a judgment call | |

Say what it costs them: they will not see the English before it is translated, so a wording
change afterwards is redone in every language. Keep the computer awake, with the session and
Chrome open.

Write the agreement into the plan, in the user's words with the date. A summary of a long
conversation can lose it.

## Order

1. The school page (`/plan`, then `/implement`), merged first. Its plan includes Global Exposure when
   the area is in (scored likely GO, or kept by the user in step 5). Every other skill stops on a
   school that is not in the app.
2. Wells Fargo Cup, Latest News and the Summer Schedule Builder decision. They hold little or no
   new prose, so they are quick.
3. Learning Support, Faith & Spiritual Life, Transportation & Carpool. Each is English, reviews,
   translation, merge. Research for one can go on while another is translated.
4. One pass over the design project for everything together: *Home*, every Compare page that
   shows all the schools, and the pages that carry the More Schools row.
5. One report, then stop. The Worker deploy comes before the site deploy.

**The list is step 5c, not this page.** A section or skill added there since the first run is part
of the run too: quick data-only cards go with item 2, sections with new prose with item 3.

A section whose skill says NO-GO is skipped, and the report says why.

## Reporting

- **After each merge, give the percentage of the whole run,** with what is merged and what is
  left. On the first run the user had to ask four times, and once got the figure for one section.
- **At the end,** list the judgment calls made, what was skipped, what waits for the user, and
  anything about the shared cards of other schools that a review turned up.
- **Finish with the exact next steps for the user,** in order, with who does each.

## What went wrong the first time

- **Nine translators at once hit the 5-hour usage limit** and all stopped partway. Run three at a
  time.
- **A script that filled translations by matching the English text overwrote approved translations
  on two other schools' pages.** Fill only blank units, by stamp, and diff the other schools'
  entries before committing.
- **Ingest one topic at a time** and check that the order of `src/data/schools.json` holds.
- **A new worktree has none of the gitignored source files.** Copy them in before an ingest, or
  the ingest drops the documents it cannot see.
- **Never rebuild `dist` while an audit or a capture is reading it.**
- **`audit:cardlink -- --list` opens a visible browser and takes many minutes.** Count card ids in
  `dist/school/*/index.html` instead.
- **Look at the finished page in a browser in at least one right-to-left language.** That is where
  the first run found labels broken on every school, which no check had seen.
