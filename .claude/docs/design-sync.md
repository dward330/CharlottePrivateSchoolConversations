# Design sync — the design project, captured from the built app

The design project **"Charlotte School Compare Website Design"** is a Claude artifact:
<https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd>, slug
`61c27c59-5840-4642-8db0-3a225d662262`, type *Migrated Design*. The user moved it there from
standalone Claude Design on 2026-12-04 (plan [`designmove`](../plans/designmove.md)); the
old Claude Design project `5da24575-40bf-4787-8934-0fadfc56059f` is read-only and is deleted
some time after 2026-12-14. Every project file sits under `project/` with its old name, and
the page list is `project/compat.json`. It holds one current-state design file per page
type, per research area and for the shared components. Each file is a **capture of the
built app**, not a redrawing: the real DOM from `npx vite preview`, styled by the app's
own compiled CSS. Plan: [`designsync`](../plans/designsync.md). This replaces the
paste-a-prompt approach in [`design-sync-urls.md`](design-sync-urls.md).

- **Captured from:** `main` at `ff5ab214`, 2026-11-20.
- **English only.** These are design references, not locale proofs.

## How to refresh

```
npm run build && npx vite preview              # serves http://localhost:4173
npm run design:capture -- --css --out <dir>    # app-css/app-1.css … app-N.css
npm run design:capture -- --page /school/providence-day/ --area sports \
  --name "Sports Section Redesign" --refs "Providence Day" --sha <build commit> --out <dir>
npm run design:capture -- --fonts --out <dir>   # fonts/barlow.css + six woff2 (latin)
npm run design:capture -- --localize '<saved design file>' … --out <dir>
npm run design:capture -- --screens <app url> [--cards closed] --name <n> --out <dir>
npm run design:verify -- --file <local file> --remote <file read_file saved> --sha <sha256> --path '<project path>'
```

Every file's exact command is under **Capture commands** below. Then, with the Claude
artifacts tools on slug `61c27c59-5840-4642-8db0-3a225d662262`:

1. **`list_files`** for the live `version` (and each file's `sha256`). If it fails, stop and
   ask the user to reconnect the Claude artifacts connector.
2. **`publish_files`** with `slug`, `base_version` = that version, `mode: "patch"` and one
   entry per file: `as: "project/<name>"`, `path: "<absolute local path>"`. The bytes go from
   disk and never pass through the model. Send a page with or after the files it loads
   (fonts, images, CSS). On a conflict, `list_files` again, re-read any page you are changing
   (the user edits pages in the editor too), redo the change, and retry once.
3. **`read_file`** with `paths` (up to 32 paths, 4 MiB a call) saves each written file whole,
   unwrapped. Run `design:verify` on each with `--remote <saved file>` and `--sha` from
   `list_files` (or `read_file`'s summary, the same stored hash). Every file must print ✓.

Never write `index.html`, `SKILL.md` or anything under `artifact-type/`: they belong to the
artifact type. A **new page** must also be added to `project/compat.json` → `pages`, keeping
its `report` key exactly as read (it is the Move report the editor shows, written at the
move and never updated); a replaced page needs no change there. The type's own notes say not
to verify unless asked: byte-for-byte verification is this project's standing workflow, so it
always counts as asked. A page's own link is the artifact URL + `#page-` + its path minus
`.dc.html`, every other character turned into `-` (`#page-School-Page--K-8-`).

What a capture does (`scripts/design_capture.mjs` has the full rules):

- **Scope.** `--area <slug>` takes one `#topic-<slug>` section with every card open,
  inside shallow copies of its ancestors so the app's descendant selectors still match,
  plus an **empty side rail** so the section sits in its real column at its real width.
  Without `--area` it takes the whole app shell. `--cards closed` closes every card and
  removes its body, because a closed card still carries its body in the DOM.
- **Loading.** Never `networkidle`. The page is scrolled end to end so every section
  renders, then **Latest News is scrolled into view** (it fetches only when visible) and
  the capture waits for its headlines and then for its preview lines, which arrive in a
  second pass, one fetch per article.
- **Cleaning,** always: scripts, comments, React ids and `aria-*` / `data-*` attributes
  go, **except the ones the built CSS selects on** (scroll fades, chip tones, active tabs,
  phone table labels; the list is read from the stylesheet). Whitespace collapses, iframes
  become a labelled box of the same size, `loading="lazy"` goes so off-screen images load
  in a static file, and closed native popovers (hover tips, `display: none` in every
  state) go.
- **Trimming, only when a file would be over 40 KB untrimmed.** In a run of more than 8
  like siblings, or of more than 8 repeated rows of up to 12 flat grid cells, the first 6
  stay and one dashed `+N more in the app` line replaces the rest. Never trimmed: cards,
  sections, table cells, SVG, and the lists a reader navigates or counts (topic chips, the
  side rail, stat strips, card grids, the Home school and topic grids, Compare's pickers,
  the admissions staff grid, checklist rows, news rows).
- **One file per page.** A `--format dc` page is always written as one file, however
  large (user, 2026-11-20: "make it just one page, like what a user would see"). Two
  things settled this the same day:
  - **Pieces don't work.** A page that pulls its later sections in from other files with
    Claude Design's `<dc-import>` renders as one page, but the editor cannot edit anything
    imported: the user could not edit from the first imported section down.
  - **Big writes do.** The whole Providence Day page, 80,941 bytes, wrote and verified in
    one call, against the 40 KB that was the largest proven before.

  The capture warns, and exits 1, above `ONE_FILE_PROVEN`: **97,882 bytes**, the largest
  file written to the artifact (with `publish_files`, from disk) and verified byte for byte,
  Providence Day on 2026-12-20 (plan `schedulebuilder`, with the Summer Schedule Builder
  card header; 97,279 on 2026-12-16, plan `addschoolglancepd`; 88,586 on 2026-12-04). It was 83,159 under Claude Design, whose write API took
  inline data through the model. The
  40 KB figure is now only the trimming threshold. `--format plain` still splits over the
  cap into standalone `<name> (k of N).dc.html` files.
- **Card links: off since the move.** Under Claude Design a school page captured with its
  cards closed gave every card header a click handler that opened that area's section file
  (user, 2026-11-20). In the artifact that cannot work (checked 2026-12-04): the page runs
  in a frame sandboxed without top navigation, and a popup it opens inherits the sandbox
  and shows a browser error page. The `#page-` link itself is right, and opens the page when
  typed into the address bar. So `--card-links` is **off by default**, `--localize` removes
  the handlers, the `openCard` function and the band sentence "Click a card to open its
  section file…", and `--card-links on` still emits them (pointed at `#page-` links) should
  the sandbox ever allow it. The area-to-file map is `AREA_FILES` in the script; with card
  links on, a new research area needs an entry there.
- **Line breaks** go only where a browser treats them as whitespace (after a CSS `}`,
  after a selector-list comma on a very long line, and inside a start tag after its name),
  so no line is too long to read and copy reliably.
- **Shared CSS.** The built stylesheet is split at top-level rule boundaries into
  `app-css/app-K.css` chunks of at most 56 KB before line breaks, written once and linked
  by every file. Every page links `app-1.css` … `app-4.css`, so the chunk count must stay
  at four: at 38 KB the stylesheet spilled into a fifth chunk on 2026-12-14 (plan
  `addschoolglanceccd`), which no page links, so the limit went up rather than a link being
  added to every page. It spilled again on 2026-12-25 (plan `daychart`) and the limit went from 44 to 48 KB,
  and on 2026-12-29 (plan `startherewizard`), from 48 to 56 KB.
  If it spills once more, raise `CSS_CHUNK_MAX` again (the artifact
  takes 88 KB files) or add the fifth link to every captured page in one publish. With the added newlines removed they reassemble byte for byte to
  `dist/assets/index-*.css`.
- **Links stay absolute** `https://charlotteschoolinsights.com/…` URLs (they are links, not
  loads). **Images and fonts are bundled**, because the artifact blocks loads from other
  sites: our own images (the logo, `facilities/`, `travel/`, `arts/`, hashed `/assets/`
  files) load from `public/<site path>`, copied from `dist/` (else `public/`) into
  `<out>/public/<site path>` to publish as `project/public/<site path>`; every page links
  `fonts/barlow.css`, written by `--fonts` (Barlow 400/500/600/700 and Barlow Condensed
  500/600, latin subset, SIL Open Font License; fetched at run time, never committed). An
  image from any other host (a school's news thumbnail) becomes a dashed `.ds-embed` box
  reading "Image from <host> — shows in the app", sized from the live DOM: we hold no
  rights to it. In a 90 px news-row thumbnail that label is clipped; the box still reads
  as a placeholder.
- **Format: editable by default.** `--format dc` (the default) writes Claude Design's
  component format, the shape its own files use: the page inside `<x-dc>`, the fonts,
  stylesheets and chrome styles in its `<helmet>`, the project's `./support.js` in the
  head, and a `DCLogic` script whose `defaultTheme` prop is the Tweaks-panel Light/Dark
  switch. Empty boolean attributes are spelled out (`open="open"`), because the runtime
  is React-based and reads `open=""` as false. `--format plain` writes ordinary HTML,
  which the preview renders but the editor treats as read-only; the first write round
  used it by mistake.
- **Chrome.** Each file opens with a small grey band: title, reference school(s), commit,
  capture date, trimmed count, what is interactive in the app, and a light/dark switch.

**Verifying.** `read_file` returns the stored bytes with nothing injected, so
`design:verify --remote` compares HTML, CSS, images and fonts exactly, and `--sha` checks the
stored hash `list_files` reports against the local file. (Claude Design's preview server
injected a `data-omelette-injected` run that the old `--url` mode stripped; that mode is gone.)

**Screenshots.** `--screens` opens every `<details>` unless given `--cards closed`; a
closed-card capture (the school pages, Shared Components) must be shot with it, or its
empty cards render as open. Use it on **app URLs** only: artifact pages need a signed-in
browser.

## Card coverage

One file per area, captured from the fewest schools that between them hold every **card
kind**. Many card names are one school's title for a shared kind (the arts "ladder", a
Global Exposure credential, a `TITLE_OVERRIDE` in Clubs); those rows say "covered by kind".
A kind the reference school lacks is captured from a school that has it and appended to
the same file, labelled with that school. Generated from `npm run audit:cardlink -- --list`
on 2026-11-20; every count was recomputed from the built pages on 2026-12-27.

### School at a Glance

Captured from **Charlotte Country Day** (plan `addschoolglanceccd`, 2026-12-14) and, since plan
`addschoolglancelatin` (2026-12-15), from **Charlotte Latin** on its own variant page, both
**unfolded** (`--cap 200000`) so every History entry and both scroll boxes show. The
Accreditation & Leadership and History cards scroll in place in Learning Support's scroll box,
in a window 30% shorter than its own, once a card holds more than six entries (Latin's
Accreditation & Leadership holds six, so it is a plain list); closed, the five cards sit two to
a row and History spans the last row. A grid cell's title may link a named plan or campaign
(Latin's Vision2020). Providence Day (plan `addschoolglancepd`, 2026-12-16) is the third
school; it uses only existing cells, entries and chips, so it has no variant page and shows in
the project on the *Providence Day School* page (cards closed). Charlotte Christian (plan `addschoolglancecc`,
2026-12-16) is the fourth; it too uses only existing shapes, and the project has no Charlotte
Christian page. Cannon (plan `addschoolglancecannon`, 2026-12-16) is the fifth, again with only
existing shapes; the project has no Cannon school page. Davidson Day (plan `addschoolglancedd`, 2026-12-16) is the sixth, with
only existing shapes; the project has no Davidson Day school page. Charlotte Catholic (plan `addschoolglancecchs`, 2026-12-17) is the seventh, with only
existing shapes; the project has no Charlotte Catholic school page. Carmel Christian (plan `addschoolglancecm`, 2026-12-22) is the eighth, with
only existing shapes; the project has no Carmel Christian school page. Covenant Day (plan `addschoolglancecovenant`, 2026-12-23) is the ninth, with
only existing shapes; the project has no Covenant Day school page. Hickory Grove Christian (plan `addschoolglancehg`, 2026-12-23) is the tenth,
with only existing shapes and **four cards**: it publishes no finances, so it has no Finances card
(user, 2026-12-23); the project has no Hickory Grove school page. Gaston Day (plan
`addschoolglancegds`, 2026-12-23) is the eleventh, with only existing shapes and all five cards; the
project has no Gaston Day school page. Charlotte Prep (plan `addschoolglanceprep`, 2026-12-23) is the twelfth
and the area's **first K–8 school**, with only existing shapes and all five cards; it shows in the
project on the *School Page (K-8)* page (cards closed), which is captured from Charlotte Prep.
Trinity Episcopal (plan `addschoolglancetrinity`, 2026-12-24) is the thirteenth and the second K–8
school, with only existing shapes and all five cards; the project has no Trinity school page, so
only *Home* was re-captured (its area counts moved). SouthLake Christian (plan
`add-southlake-christian`, 2026-12-27) is the fourteenth, with only existing shapes; the project has
no SouthLake school page. Every roster school now holds the area.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `students-and-campus` | grid | 14 | Charlotte Country Day, Charlotte Latin | https://charlotteschoolinsights.com/school/charlotte-latin/#school-at-a-glance/students-and-campus |
| `the-faculty` | grid, with a note | 14 | Charlotte Country Day, Charlotte Latin | https://charlotteschoolinsights.com/school/charlotte-latin/#school-at-a-glance/the-faculty |
| `accreditation-and-leadership` | entries (scrolling past six) | 14 | Charlotte Country Day, Charlotte Latin | https://charlotteschoolinsights.com/school/charlotte-country-day/#school-at-a-glance/accreditation-and-leadership |
| `the-schools-finances` | grid, a linked cell title | 12 | Charlotte Country Day, Charlotte Latin | https://charlotteschoolinsights.com/school/charlotte-latin/#school-at-a-glance/the-schools-finances |
| `history` | entries in groups, scrolling | 14 | Charlotte Country Day, Charlotte Latin | https://charlotteschoolinsights.com/school/charlotte-latin/#school-at-a-glance/history |

Families Who Stay and Ask the School were removed (user, 2026-12-15); their links resolve to
the area through the card-link fallback.

### Admissions

Captured from **Providence Day**. A second file, **Admissions Section - Covenant Day**
(2026-11-27, plan `cdfaithlife`), shows the contact lines with their email links (arrow at
rest, underline on hover; user request), which Providence Day's contacts do not have.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `grade-by-grade-application-guide-jk-k-1-2-4-5-12` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-christian/#admissions/grade-by-grade-application-guide-jk-k-1-2-4-5-12 |
| `grade-by-grade-application-guide-jk-k-1-4-5-12` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-country-day/#admissions/grade-by-grade-application-guide-jk-k-1-4-5-12 |
| `grade-by-grade-application-guide-tk-k-1-5-6-12` | grade-by-grade guide (title variant) | 2 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#admissions/grade-by-grade-application-guide-tk-k-1-5-6-12 |
| `grade-by-grade-application-guide-early-school-and-k-1-8` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-prep/#admissions/grade-by-grade-application-guide-early-school-and-k-1-8 |
| `grade-by-grade-application-guide-jk-k-1-5-6-11` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/covenant-day/#admissions/grade-by-grade-application-guide-jk-k-1-5-6-11 |
| `grade-by-grade-application-guide-tk-k5-1-5-6-8-9-12-international` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/hickory-grove-christian/#admissions/grade-by-grade-application-guide-tk-k5-1-5-6-8-9-12-international |
| `grade-by-grade-application-guide-k-1-8` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/trinity-episcopal/#admissions/grade-by-grade-application-guide-k-1-8 |
| `grade-by-grade-application-guide-9-12-international` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-catholic/#admissions/grade-by-grade-application-guide-9-12-international |
| `grade-by-grade-application-guide-jk-k-1-12` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/southlake-christian/#admissions/grade-by-grade-application-guide-jk-k-1-12 |
| `grade-by-grade-application-guide-jrk-k-1-12` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/cannon/#admissions/grade-by-grade-application-guide-jrk-k-1-12 |
| `grade-by-grade-application-guide-k-1-5-6-12` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/carmel-christian/#admissions/grade-by-grade-application-guide-k-1-5-6-12 |
| `grade-by-grade-application-guide-preschool-pre-k-k-4-5-8-9-12` | grade-by-grade guide (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/gaston-day/#admissions/grade-by-grade-application-guide-preschool-pre-k-k-4-5-8-9-12 |

### Course Offerings

Captured from **Providence Day**.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `lower-school-courses` | lower-school-courses | 11 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#course-offerings/lower-school-courses |
| `middle-school-courses` | middle-school-courses | 13 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#course-offerings/middle-school-courses |
| `upper-school-courses` | upper-school-courses | 10 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#course-offerings/upper-school-courses |
| `high-school-courses` | upper-school-courses (title variant) | 2 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/carmel-christian/#course-offerings/high-school-courses |
| `montessori-early-school` | division courses (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-prep/#course-offerings/montessori-early-school |

### Global Exposure

Captured from **Charlotte Country Day**, plus extra cards from Providence Day (the-global-studies-diploma).

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `where-they-go` | where-they-go | 6 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#global-exposure/where-they-go |
| `global-learning-at-each-school-level` | global-learning-at-each-school-level | 6 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#global-exposure/global-learning-at-each-school-level |
| `the-global-studies-certificate` | credential (school-specific title) | 1 | covered by kind (Charlotte Country Day) | https://charlotteschoolinsights.com/school/cannon/#global-exposure/the-global-studies-certificate |
| `the-world-affairs-council-model-un-and-the-global-education-badge` | network (school-specific title) | 1 | covered by kind (Charlotte Country Day) | https://charlotteschoolinsights.com/school/cannon/#global-exposure/the-world-affairs-council-model-un-and-the-global-education-badge |
| `verdict-and-ask-the-school` | verdict-and-ask-the-school | 6 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#global-exposure/verdict-and-ask-the-school |
| `signing-up-for-travel` | signing-up-for-travel | 3 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#global-exposure/signing-up-for-travel |
| `global-community-on-campus` | global-community-on-campus | 4 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#global-exposure/global-community-on-campus |
| `score-international-and-the-winterim-mission-partners` | network (school-specific title) | 1 | covered by kind (Charlotte Country Day) | https://charlotteschoolinsights.com/school/charlotte-christian/#global-exposure/score-international-and-the-winterim-mission-partners |
| `firsts-and-milestones` | firsts-and-milestones | 5 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#global-exposure/firsts-and-milestones |
| `exchanges-and-homestays` | exchanges-and-homestays | 3 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#global-exposure/exchanges-and-homestays |
| `model-un-worldquest-and-charlottes-global-partners` | network (school-specific title) | 1 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#global-exposure/model-un-worldquest-and-charlottes-global-partners |
| `school-year-abroad-and-the-wider-network` | network (school-specific title) | 1 | covered by kind (Charlotte Country Day) | https://charlotteschoolinsights.com/school/charlotte-latin/#global-exposure/school-year-abroad-and-the-wider-network |
| `the-global-studies-diploma-distinction` | credential (school-specific title) | 1 | covered by kind (Charlotte Country Day) | https://charlotteschoolinsights.com/school/davidson-day/#global-exposure/the-global-studies-diploma-distinction |
| `afar-and-the-archaeology-conferences` | network (school-specific title) | 1 | covered by kind (Charlotte Country Day) | https://charlotteschoolinsights.com/school/davidson-day/#global-exposure/afar-and-the-archaeology-conferences |
| `signing-up-for-travel-and-gsd` | signup (title variant) | 1 | covered by kind (Charlotte Country Day) | https://charlotteschoolinsights.com/school/providence-day/#global-exposure/signing-up-for-travel-and-gsd |
| `the-global-studies-diploma` | credential | 1 | Providence Day (extra) | https://charlotteschoolinsights.com/school/providence-day/#global-exposure/the-global-studies-diploma |
| `round-square-and-the-wider-network` | network | 1 | covered by kind (Charlotte Country Day) | https://charlotteschoolinsights.com/school/providence-day/#global-exposure/round-square-and-the-wider-network |

### Learning Support & Student Services

Captured from **Charlotte Country Day**.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `can-they-serve-my-child` | can-they-serve-my-child | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#learning-support-and-student-services/can-they-serve-my-child |
| `testing-and-evaluation` | testing-and-evaluation | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#learning-support-and-student-services/testing-and-evaluation |
| `services-at-a-glance` | services-at-a-glance | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#learning-support-and-student-services/services-at-a-glance |
| `therapy-and-related-services` | therapy-and-related-services | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#learning-support-and-student-services/therapy-and-related-services |
| `who-youll-work-with` | who-youll-work-with | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#learning-support-and-student-services/who-youll-work-with |
| `ask-the-school` | ask-the-school | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#learning-support-and-student-services/ask-the-school |

### Faith & Spiritual Life

Captured from **Hickory Grove Christian** (plan `hgfaithlife`, 2026-11-26), so the capture
shows the `tenets` and `outcomes` Beliefs blocks. Seven schools hold the area: Charlotte
Christian (added 2026-11-26, plan `faithlife`), Hickory Grove Christian, Covenant Day
(added 2026-11-27, plan `cdfaithlife`), Carmel Christian (added 2026-11-28, plan
`cmfaithlife`), Charlotte Catholic (added 2026-11-29, plan `cchsfaithlife`, the first
without a What the School Believes card) and Trinity Episcopal (added 2026-11-30, plan
`tesfaithlife`, the first K–8 school, with no Sponsoring Church card), then SouthLake Christian
(added 2026-12-28 UTC, plan `faithsouthlake`, all eleven cards). A second file, **Faith & Spiritual Life Section -
Covenant Day**, is captured from Covenant Day (2026-11-27, plan `cdfaithlife`). It shows
the statement-of-faith list under its heading "Belief statement, in the school’s own words"
(reworded 2026-11-27 with the user's approval, designed in that file first) and the Retreats
card. A third file, **Faith & Spiritual Life Section - Carmel Christian**, is the only one
that shows the eleventh card, Sponsoring Church (designed there
first, 2026-11-28, plan `cmfaithlife`, and re-captured from the built app in that plan's
Phase 2). Charlotte Catholic holds that card too, with a diocese under the shared title. The archive copy `archive/2026-11 pre-hgfaithlife/` is an older Charlotte Christian
capture. The links work once the branch is merged and published.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `chapel-and-worship` | chapel-and-worship | 7 | Hickory Grove Christian | https://charlotteschoolinsights.com/school/hickory-grove-christian/#faith-and-spiritual-life/chapel-and-worship |
| `bible-and-faith-classes` | bible-and-faith-classes | 7 | Hickory Grove Christian | https://charlotteschoolinsights.com/school/hickory-grove-christian/#faith-and-spiritual-life/bible-and-faith-classes |
| `retreats` | retreats | 6 | Covenant Day (second file) | https://charlotteschoolinsights.com/school/covenant-day/#faith-and-spiritual-life/retreats |
| `small-groups-and-discipleship` | small-groups-and-discipleship | 7 | Hickory Grove Christian | https://charlotteschoolinsights.com/school/hickory-grove-christian/#faith-and-spiritual-life/small-groups-and-discipleship |
| `what-the-school-believes` | what-the-school-believes | 6 | Hickory Grove Christian | https://charlotteschoolinsights.com/school/hickory-grove-christian/#faith-and-spiritual-life/what-the-school-believes |
| `sponsoring-church` | sponsoring-church | 3 | Carmel Christian (third file) | https://charlotteschoolinsights.com/school/carmel-christian/#faith-and-spiritual-life/sponsoring-church |
| `what-it-asks-of-families` | what-it-asks-of-families | 7 | Hickory Grove Christian | https://charlotteschoolinsights.com/school/hickory-grove-christian/#faith-and-spiritual-life/what-it-asks-of-families |
| `service-and-missions` | service-and-missions | 7 | Hickory Grove Christian | https://charlotteschoolinsights.com/school/hickory-grove-christian/#faith-and-spiritual-life/service-and-missions |
| `who-leads-spiritual-life` | who-leads-spiritual-life | 7 | Hickory Grove Christian | https://charlotteschoolinsights.com/school/hickory-grove-christian/#faith-and-spiritual-life/who-leads-spiritual-life |
| `faith-life-for-parents` | faith-life-for-parents | 7 | Hickory Grove Christian | https://charlotteschoolinsights.com/school/hickory-grove-christian/#faith-and-spiritual-life/faith-life-for-parents |
| `ask-the-school` | ask-the-school | 7 | Hickory Grove Christian | https://charlotteschoolinsights.com/school/hickory-grove-christian/#faith-and-spiritual-life/ask-the-school |

### Student Clubs

Captured from **Providence Day**, plus Charlotte Prep's Competitions & Student Leadership card
(plan `consistency7`, 2026-12-06): it is the honors kind with its first column headed "Program"
(`Honors.firstColumn`), which Providence Day's Society table cannot show. Designed in the file
first, then re-captured from `321a70b7`.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `club-catalog-and-overview` | club-catalog-and-overview | 14 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#student-clubs/club-catalog-and-overview |
| `affinity-and-identity-groups` | affinity-and-identity-groups | 6 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#student-clubs/affinity-and-identity-groups |
| `service-and-civic-engagement` | service-and-civic-engagement | 14 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#student-clubs/service-and-civic-engagement |
| `honor-societies` | honor-societies | 11 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#student-clubs/honor-societies |
| `academic-and-competitive-clubs` | academic-and-competitive-clubs | 11 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#student-clubs/academic-and-competitive-clubs |
| `global-and-cultural-groups` | affinity (TITLE_OVERRIDE) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-christian/#student-clubs/global-and-cultural-groups |
| `competitions-and-student-leadership` | honors (TITLE_OVERRIDE, "Program" column) | 2 | Charlotte Prep (extra) | https://charlotteschoolinsights.com/school/charlotte-prep/#student-clubs/competitions-and-student-leadership |

### The Arts

Captured from **Providence Day**.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `the-jrk-12-arts-ladder` | arts ladder (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/cannon/#the-arts/the-jrk-12-arts-ladder |
| `theatre-and-the-blumeys` | theatre-and-the-blumeys | 9 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#the-arts/theatre-and-the-blumeys |
| `music-and-the-honors-pipeline` | music-and-the-honors-pipeline | 14 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#the-arts/music-and-the-honors-pipeline |
| `studio-to-gallery` | studio-to-gallery | 14 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#the-arts/studio-to-gallery |
| `verdict-and-visit-checklist` | verdict-and-visit-checklist | 13 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#the-arts/verdict-and-visit-checklist |
| `the-tk-12-arts-ladder` | the-tk-12-arts-ladder | 3 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#the-arts/the-tk-12-arts-ladder |
| `the-9-12-arts-ladder` | arts ladder (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-catholic/#the-arts/the-9-12-arts-ladder |
| `the-jk-12-arts-ladder` | arts ladder (title variant) | 4 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-christian/#the-arts/the-jk-12-arts-ladder |
| `theatre-the-blumeys-and-cita` | theatre (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-christian/#the-arts/theatre-the-blumeys-and-cita |
| `the-prek-8-arts-ladder` | arts ladder (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-prep/#the-arts/the-prek-8-arts-ladder |
| `theatre-and-grade-level-productions` | theatre (title variant) | 2 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/charlotte-prep/#the-arts/theatre-and-grade-level-productions |
| `the-early-childhood-12-arts-ladder` | arts ladder (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/davidson-day/#the-arts/the-early-childhood-12-arts-ladder |
| `theatre-and-external-recognition` | theatre (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/davidson-day/#the-arts/theatre-and-external-recognition |
| `the-k-8-arts-ladder` | arts ladder (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/trinity-episcopal/#the-arts/the-k-8-arts-ladder |
| `visit-checklist` | verdict (K-8 title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/trinity-episcopal/#the-arts/visit-checklist |
| `the-k-12-arts-ladder` | arts ladder (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/carmel-christian/#the-arts/the-k-12-arts-ladder |
| `the-ps-12-arts-ladder` | arts ladder (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/gaston-day/#the-arts/the-ps-12-arts-ladder |
| `theatre-and-the-spring-musical` | theatre (title variant) | 1 | covered by kind (Providence Day) | https://charlotteschoolinsights.com/school/southlake-christian/#the-arts/theatre-and-the-spring-musical |

### Sports

Captured from **Providence Day**.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `sports-offered` | sports-offered | 14 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#sports/sports-offered |
| `wells-fargo-cup` | wells-fargo-cup | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#sports/wells-fargo-cup |
| `winning-record` | winning-record | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#sports/winning-record |
| `the-college-pipeline` | the-college-pipeline | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#sports/the-college-pipeline |
| `honors-and-pro-alumni` | honors-and-pro-alumni | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#sports/honors-and-pro-alumni |
| `coaching-pedigree-and-continuity` | coaching-pedigree-and-continuity | 13 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#sports/coaching-pedigree-and-continuity |
| `facilities-and-athlete-care` | facilities-and-athlete-care | 9 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#sports/facilities-and-athlete-care |
| `national-stage-and-nil` | national-stage-and-nil | 3 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#sports/national-stage-and-nil |

### College Support

Captured from **Providence Day**.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `where-graduates-go` | where-graduates-go | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#college-support/where-graduates-go |
| `admission-rates-at-the-top-nc-public-universities` | admission-rates-at-the-top-nc-public-universities | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#college-support/admission-rates-at-the-top-nc-public-universities |
| `whole-class-analytics` | whole-class-analytics | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#college-support/whole-class-analytics |
| `the-transcript-colleges-see` | the-transcript-colleges-see | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#college-support/the-transcript-colleges-see |
| `the-counseling-engine` | the-counseling-engine | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#college-support/the-counseling-engine |
| `the-applicants-edge` | the-applicants-edge | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#college-support/the-applicants-edge |
| `verdict-and-visit-checklist` | verdict-and-visit-checklist | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#college-support/verdict-and-visit-checklist |

### High School Placement

Captured from **Charlotte Prep**, plus extra cards from Trinity Episcopal (where-they-land).

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `where-graduates-go` | outcomes | 1 | Charlotte Prep | https://charlotteschoolinsights.com/school/charlotte-prep/#high-school-placement/where-graduates-go |
| `the-placement-program` | placement | 2 | Charlotte Prep | https://charlotteschoolinsights.com/school/charlotte-prep/#high-school-placement/the-placement-program |
| `visit-checklist` | verdict | 2 | Charlotte Prep | https://charlotteschoolinsights.com/school/charlotte-prep/#high-school-placement/visit-checklist |
| `where-they-land` | destinations | 1 | Trinity Episcopal (extra) | https://charlotteschoolinsights.com/school/trinity-episcopal/#high-school-placement/where-they-land |

### After School

Captured from **Providence Day**.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `the-coverage-map` | the-coverage-map | 13 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#after-school/the-coverage-map |
| `the-cost-planner` | the-cost-planner | 10 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#after-school/the-cost-planner |
| `a-day-inside-enrichment` | a-day-inside-enrichment | 12 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#after-school/a-day-inside-enrichment |
| `verdict-and-visit-checklist` | verdict-and-visit-checklist | 13 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#after-school/verdict-and-visit-checklist |

### Transportation & Carpool

Captured from **Charlotte Country Day** (plan `transportccd`), **unfolded** (`--cap 200000`) so
all twelve routes, twelve carpool cells and twelve questions show. The page was the approved
mock (artifact version `1798084136-3e05`) until 2026-12-24, when the built area replaced it.
**Cannon** has its own page, `Transportation & Carpool Section - Cannon` (plan
`transportcannon`), for the form of the first card that lists places in no order: since plan
`servicemap` a map beside one list, or the list alone, held with `--fit`. It replaced the
approved proposal page. **Providence Day** has its own page too, `Transportation & Carpool Section -
Providence Day` (plan `daychart`), for the Day chart. Its design, Option B, stays on *Pickup Areas
Visual Options*. The chart follows the card's width in CSS alone, so it needs no `--fit`.
**Charlotte Latin** has its own page, `Transportation & Carpool Section - Charlotte Latin` (plan
`transportlatin`), for the departure board and its narrow form of one block per stop, held with `--fit`.
It replaced the approved proposal page. **SouthLake Christian** (plan `transportsouthlake`), the
seventh school, uses route lines at every width, so it has no page of its own.

**The routes card picks its layout in script from its own width** (plan `routelines`), so the
capture needs `--fit`: it holds the stop grid, the lines across and the lines down in one page and
shows one at a time by container width. The picker is static there. *Transportation & Carpool
Section - Route States* (plan `routelines`) is drawn by hand, not captured: it shows states no
school has yet, and `/__dev/bus-routes/` on the dev server is its built counterpart.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `bus-routes-and-stops` | stop grid or route lines by the card's width, with a "Your stop" picker | 4 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#transportation-and-carpool/bus-routes-and-stops |
| `bus-routes-and-stops` | the Day chart: pickup points with times and no published order (plan `daychart`) | 1 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#transportation-and-carpool/bus-routes-and-stops |
| `bus-routes-and-stops` | the departure board: when buses leave each stop and leave school, no arrival times, with a "Your rider" picker (plan `transportlatin`) | 1 | Charlotte Latin | https://charlotteschoolinsights.com/school/charlotte-latin/#transportation-and-carpool/bus-routes-and-stops |
| `what-the-bus-costs` | grid, a NOT STATED cell | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#transportation-and-carpool/what-the-bus-costs |
| `shuttle-and-late-bus` | entries, time and word chips | 6 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#transportation-and-carpool/shuttle-and-late-bus |
| `signing-up` | entries, date and word chips | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#transportation-and-carpool/signing-up |
| `carpool-parking-and-driving` | grid, cells with and without a figure | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#transportation-and-carpool/carpool-parking-and-driving |
| `ask-the-school` | questions, gap questions first | 7 | Charlotte Country Day | https://charlotteschoolinsights.com/school/charlotte-country-day/#transportation-and-carpool/ask-the-school |
| `bus-routes-and-stops` | place groups, no published order and no times, a NOT STATED row | 1 | Cannon | https://charlotteschoolinsights.com/school/cannon/#transportation-and-carpool/bus-routes-and-stops |

### Summer Programs

Captured from **Providence Day**.

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `the-camp-catalog` | the-camp-catalog | 13 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#summer-programs/the-camp-catalog |
| `the-summer-cost-planner` | the-summer-cost-planner | 10 | Providence Day | https://charlotteschoolinsights.com/school/providence-day/#summer-programs/the-summer-cost-planner |
| `the-summer-schedule-builder` | the-summer-schedule-builder | 4 | Providence Day, Cannon, Charlotte Christian, Charlotte Latin | https://charlotteschoolinsights.com/school/providence-day/#summer-programs/the-summer-schedule-builder |

### Financial Aid & Tuition

Captured from **Cannon**, plus extra cards from Gaston Day (bus-services), Gaston Day (named-scholarships), Charlotte Catholic (fees).

| Card (link name) | Kind | Held by | Captured from | Deep link |
|---|---|--:|---|---|
| `in-depth-report` | in-depth-report | 14 | Cannon | https://charlotteschoolinsights.com/school/cannon/#financial-aid-and-tuition/in-depth-report |
| `tuition-history-and-sources` | tuition-history-and-sources | 5 | Cannon | https://charlotteschoolinsights.com/school/cannon/#financial-aid-and-tuition/tuition-history-and-sources |
| `fees` | fees | 1 | Charlotte Catholic (extra) | https://charlotteschoolinsights.com/school/charlotte-catholic/#financial-aid-and-tuition/fees |
| `bus-services` | bus-services | 1 | Gaston Day (extra) | https://charlotteschoolinsights.com/school/gaston-day/#financial-aid-and-tuition/bus-services |
| `named-scholarships` | named-scholarships | 1 | Gaston Day (extra) | https://charlotteschoolinsights.com/school/gaston-day/#financial-aid-and-tuition/named-scholarships |


## Inventory

The user confirmed this inventory on 2026-11-20: the app is primary wherever a file is
both out of date and ahead of it, and every other recommendation (keep the existing
names, Compare as its default view only, decision and spec records untouched) stands.

Every root `.dc.html` in the design project, compared on 2026-11-20 with the built app
(1280 px, light, every card open) by four read-only helpers, then classified in one pass
here. Etags are from the step-1 listing; each helper's `read_file` saw the same etag.

**Class key.** *stale*: the app renders something the file lacks or draws differently.
*ahead*: the file shows a design the app does not render. *decision record*: the file lays
out labelled options for a choice the user made. *spec record*: a handoff spec for one
component that shipped; the current state now lives in a captured file. "Retired" below
means the file shows something the app dropped on purpose (a rule or a user decision), so
it is not unbuilt work.

| Design file | Class | Evidence (abridged) | Proposed action |
|---|---|---|---|
| `Home.dc.html` | stale | Schools grid now comes before the topic grid; 13 compact school cards; "What you can compare" with 10 areas; one hero CTA. Retired: nav Compare link, per-topic chips on cards | replace |
| `Compare Schools.dc.html` | stale | 11 columns with a frozen first column; side-by-side pickers; multi-figure SAT/ACT cells; year and denominator lines; 10 topics starting with College Support. Retired: blueprint corner marks, nav Compare link | replace (2 parts) · designed then re-captured 2026-12-03 from `de39229f` (plan `ncenrolled`; one file, 73.1 KB): the six nc-admit rows, folded by the capture, are added in a labelled block from an unfolded capture of the same build, with their "Enrolled: N" lines, plus two cell tips shown open |
| `Admissions Checklist.dc.html` | stale | Site header and footer around it; inline toolbar; flat bordered sheet; two-line steps; bullet lists in the aid box | replace |
| `Providence Day School.dc.html` (606 KB) | **stale + ahead** | Stale: International Travel name, no Wells Fargo Cup, old College Support and Clubs card sets, no Global Community / Firsts / Global Learning cards, inline sources. **Ahead (unbuilt):** "The Summer Campus" photo card, and photo slots in the Arts ladder, Theatre, Studio to Gallery, Where They Go, Exchanges & Homestays and A Day Inside. Retired: tenure bars, roster link-out, TO VERIFY markers | replace (3 parts) — user, 2026-11-20: "what the app shows is the primary, it overrides what the design has". The unbuilt photo-card ideas stay in the archive copy |
| `Sports Section Redesign.dc.html` | stale | No stat strip or podcast bar; old depth chips (app ships 2c); Cup table now "every NCISAA 4A school" with dossier markers and links; 247 columns in the roster; Girls Basketball row. Retired: tenure bars (user, 2026-10-19), duotone photos, visible TO VERIFY | replace (2 parts) · designed then re-captured 2026-12-06 from `47397483`: every win-% bar names its season span under the sport (plan `consistency7`); `app-css` chunks 2–4 refreshed the same day; re-captured again from `375d483b` once the multi-season bars ran through 2025–26, and from `ac1e35ae` once every sport's bar covered 2023–24 to 2025–26, and from `cf00f499` after the extra review (Carmel's matrix headed by calendar year) |
| `College Support Section Redesign.dc.html` | stale | Nine-tile stat strip; new card order with Where Graduates Go first; renamed NC admissions card; counselor emails. Retired: parent-question subtitles, visible TO VERIFY / DISCREPANCY chips | replace (2 parts) · re-captured 2026-11-22 from `229961c8` (plan `consistency3`) · designed then re-captured 2026-12-03 from `e5231016` with the new "Where the Class of 2026 enrolled" block (plan `pdrevamp`; one file, 75.6 KB) · designed then re-captured 2026-12-03 from `92dd81f6` with the NC admit card's Enrolled column, three-part 5-yr line and Enrolled note (plan `ncenrolled`; one file, 74.6 KB) · designed then re-captured 2026-12-06 from `2a7887d7`: the acceptance-list footer bolds the word "bold" and shows the live count only while filtered (plan `consistency7`) |
| `Arts Section Redesign.dc.html` | stale | Four-tile stat strip and podcast bar; Show sources toggles; card close control. Retired: student names in the Blumey ledger (no-minor-names rule) | replace |
| `Clubs Section Redesign.dc.html` | stale | Club Catalog now first, Academic & Competitive last; stat strip; podcast bar; Faculty & Alumni strip in Affinity | replace · designed then re-captured 2026-12-03 from `94daa8a8` with source links on the Club Catalog card and the club rows, shown opened in a labelled block (plan `pdrevamp`); `app-css` chunks refreshed the same day · designed then re-captured 2026-12-06 from `321a70b7` with Charlotte Prep's Competitions & Student Leadership card appended, first column "Program" (plan `consistency7`, TRI-W2) |
| `International Travel Section Redesign.dc.html` | stale | Renamed Global Exposure; adds Global Community on Campus and Firsts & Milestones; new card order; dated sign-up list. Retired: numbered kickers (no-kicker rule) | replace (2 parts) |
| `Learning Support Section Redesign.dc.html` | stale | Testing & Evaluation moved second; RF/REQUIRED chip legend; email column. Retired: Compare button (area is off Compare), kickers. Possibly ahead: a "THIRD-PARTY · NOT CODED" chip and letter prefixes on service headers | replace |
| `High School Placement Section Redesign.dc.html` | stale (some ahead?) | Where They Land merged into Where Graduates Go at Charlotte Prep; per-class rate tiles; class selector and school search; Visit Checklist; class video. Shown in the file but not rendered: the Class by Class table (component supports it, Charlotte Prep's data has none), "Why it holds up" / "Where it is thin" in the verdict | replace (user accepted the recommendation, 2026-11-20) |
| `After School Section Redesign.dc.html` | stale | Stat strip; podcast bar; "See Summer Programs →" link; Show sources toggles. Retired: visible TO VERIFY flags | replace · re-captured 2026-11-22 from `229961c8` (plan `consistency3`) |
| `Financial Aid & Tuition.dc.html` | stale | The report now has 7 sections (new 04 "The Aid Numbers"); it lives inside the school page as an In-Depth Report card; 4 stat tiles; deposit sub-block. Retired: "CS" mock logo | replace · re-captured 2026-11-22 from `6b1b21ee` (plan `consistency3`, linked sources) |
| `Charlotte Prep Course Offerings.dc.html` | spec record | Matches the app's three division cards; small differences (Show sources, per-card notes, course-count line). Current state is in `School Page (K-8)` and `Course Offerings Section` | leave |
| `High School Placement Class Video.dc.html` | spec record | The video card shipped as specified; the surrounding cards in the file are out of date | leave |
| `More Schools Row.dc.html` | spec record | Matches the app apart from a "KEEP LOOKING" eyebrow; the row is in both school-page captures | leave |
| `Sports Compare Matrix.dc.html` | decision record | Options 1a / 1b / 1c; app shipped 1a | leave |
| `Depth Chips Redesign.dc.html` | decision record | Now / 2a / 2b / 2c / 2d; app shipped 2c | leave |
| `Academic Clubs Expand Options.dc.html` | decision record | 1a / 1b / 1c; app shipped 1c | leave |
| `Club Catalog Expand Options.dc.html` | decision record | 1a / 1b / 1c; app shipped 1b | leave |
| `Podcast Deep Dive Options.dc.html` | decision record | 1a–1d; app shipped 1b with 1d's multi-episode wording | leave |
| `Canvas.dc.html` | leave | 206-byte empty canvas | leave |
| `New Research Area Flag Options.dc.html` | spec record | The four NEW flags (area chip + side tag, card, school card, Compare cell), light and dark; built 2026-12-19 (plan `newflags`) with the app's `--nf-*` aliases. Its flagged items are stand-ins: what is new comes from `src/data/newContent.ts`. Page captures run with every flag suppressed (`__cscHideNewFlags` in `design_capture.mjs`), so no captured file carries a NEW that expires; this file stays the flag's reference, and the shipped `.nf-*` rules reach the project through the `app-css` chunks (all four refreshed 2026-12-19, artifact version `1797685566-e765`, verified byte for byte) | leave |

**Missing (no current file):** the Admissions section, Course Offerings (K–12), Summer
Programs, the K–8 school page, Latest News, Welcome Video and the language picker (handoff
`.md` files only), and the shared shell as a whole.

## Write list (as written, 2026-11-20)

Every path below was written over its expected etag (`"0"` for a new path) and then
fetched back and compared byte for byte by `design:verify` from the main thread: **29 of
29 match** (24 page files, 4 CSS chunks, the index). Each replaced file's previous
version is at `archive/2026-11 pre-designsync/<same name>`. Part 1 of a split page keeps
the existing name.

| Path(s) in the design project | Kind | Captured from | Size | Verified |
|---|---|---|--:|:-:|
| `app-css/app-1.css` … `app-4.css` | new (shared CSS) | `dist/assets/index-CdL5IWL7.css` | 38.4 / 38.5 / 38.4 / 33.1 KB | ✓ |
| `Home.dc.html` | replaced | Home page | 17.6 KB | ✓ |
| `Compare Schools.dc.html` + `Compare Schools (2 of 2).dc.html` | replaced | every high school, College Support (the default Compare topic) | 36.2 KB + 31.0 KB | ✓ |
| `Admissions Checklist.dc.html` | replaced | Providence Day | 9.9 KB | ✓ |
| `Providence Day School.dc.html` + `Providence Day School (2 of 3).dc.html` + `Providence Day School (3 of 3).dc.html` | replaced | Providence Day (K-12 school page as first seen, every card closed) | 37.0 KB + 38.5 KB + 20.3 KB | ✓ |
| `School Page (K-8).dc.html` | new | Charlotte Prep (K-8 school page as first seen, every card closed) | 35.4 KB | ✓ |
| `Shared Components.dc.html` | new | Providence Day: header, school title, topic chips, side rail, Welcome Video, Latest News (live headlines, never translated), a section head with its podcast strip and stat tiles, More Schools, footer, back to top | 28.1 KB | ✓ |
| `Admissions Section.dc.html` | new | Providence Day | 18.4 KB | ✓ |
| `Course Offerings Section.dc.html` | new | Providence Day | 18.1 KB | ✓ |
| `International Travel Section Redesign.dc.html` + `International Travel Section Redesign (2 of 2).dc.html` | replaced | Charlotte Country Day (Global Exposure standard) + Providence Day's credential card | 38.2 KB + 14.1 KB | ✓ |
| `Learning Support Section Redesign.dc.html` | replaced | Charlotte Country Day (Learning Support depth reference) | 31.1 KB | ✓ |
| `Clubs Section Redesign.dc.html` | replaced | Providence Day + Charlotte Prep's Competitions & Student Leadership card (2026-12-06) | 29.8 KB | ✓ |
| `Arts Section Redesign.dc.html` | replaced | Providence Day | 30.8 KB | ✓ |
| `Sports Section Redesign.dc.html` + `Sports Section Redesign (2 of 2).dc.html` | replaced | Providence Day | 33.1 KB + 36.4 KB | ✓ |
| `College Support Section Redesign.dc.html` + `College Support Section Redesign (2 of 2).dc.html` | replaced | Providence Day | 36.5 KB + 24.4 KB | ✓ |
| `High School Placement Section Redesign.dc.html` | replaced | Charlotte Prep + Trinity Episcopal's Where They Land card | 38.3 KB | ✓ |
| `After School Section Redesign.dc.html` | replaced | Providence Day | 35.9 KB | ✓ |
| `Summer Programs Section.dc.html` | new | Providence Day | 17.4 KB | ✓ · re-captured 2026-12-20 from `1817c795` (plan `schedulebuilder`, three cards, after its review fixes, 44.4 KB); re-captured 2026-12-20 from `e87fe56d` (plan `othersessions`: the builder's +N badges and legend, 44.7 KB, trimmed as before); re-captured 2026-12-20 from `4b75c8ca` (plan `pickermobile`: the picker's camp and grades cells gain `su-sb-camp` / `su-sb-grades` and a `data-label`, 45.0 KB); re-captured 2026-12-21 from `a854c97c` (plan `charlottelatinschedulebuilder`: Charlotte Latin's 2027 Camp Catalog in the extra, 45.1 KB) |
| `Summer Schedule Builder Card.dc.html` | replaced | Providence Day (2027) | 32.9 KB | ✓ · captured 2026-12-20 from `e6181474` (plan `schedulebuilder`, after its review fixes); the prototype is archived under `archive/2026-12 pre-schedulebuilder/`; designed again 2026-12-20 (plan `othersessions`: the also-offered mark, the count badge chosen from four drawn options) and re-captured from `e87fe56d` (16 badges and the legend in Session 1, 34.4 KB); re-captured 2026-12-20 from `4b75c8ca` (plan `pickermobile`: the picker's camp and grades cells gain `su-sb-camp` / `su-sb-grades` and a `data-label`, 35.6 KB) |
| `Summer Schedule Builder Card - Ages and Lunch Options.dc.html` | new | an invented age school with two lunch options (dev fixture, shaped like Cannon; never a school's data), clicked into the approved design's state | 20.6 KB | ✓ · designed 2026-12-20 and approved by the user, then replaced the same day by a capture of the built dev harness at `e62ea3db` (plan `buildershape`), re-captured at `b3df3451` after review pass 1 changed the clash range to the engine's own numbers ("9–12"); in `compat.json`. The Providence Day card re-captured at `e62ea3db` matched its file except the commit line, so it was not republished; designed again 2026-12-20 (plan `othersessions`: the count badge in the picker, the category tag in every By week block) and re-captured from `e87fe56d` (3 badges, 4 week-block tags, 21.4 KB); re-captured 2026-12-20 from `4b75c8ca` (plan `pickermobile`, the same cell classes, 21.6 KB) |
| `Summer Schedule Builder Card - Cannon.dc.html` | new | Cannon (its 2026 season: ages, two lunch options, a four-day Session 2) | 38.6 KB | ✓ · designed 2026-12-20 by hand (plan `cannonschedulebuilder`, with a `.ds-print-frame` print sheet showing the neutral line "Registration fee (once per season)" and the Cost Planner's "Membership fee (non-refundable)" row) and approved by the user, then replaced the same day by a capture of Cannon's built card at `24ec93e5`, re-captured at `9f9922cb` and `f253d2f1` after review passes 1 and 2 reworded the subhead; in `compat.json`. The Providence Day card, re-captured at `24ec93e5`, matched its file except the capture date, so it was not republished; re-captured 2026-12-20 from `e87fe56d` with `--cap 49152` (plan `othersessions`: 23 badges and the legend in Session 1, 40.8 KB, untrimmed), and again from `2587ffde` once four camps printed two ways got one spelling each (27 badges, 41.2 KB, artifact version 1797788784-ac27); re-captured 2026-12-20 from `4b75c8ca` with `--cap 49152` (plan `pickermobile`, the same cell classes, 42.7 KB) |
| `Summer Schedule Builder Card - Charlotte Christian.dc.html` | new | Charlotte Christian (its 2027 season: JK, every camp a half day, free Lunch/Bridge Care, no combined care rate, a registration fee that rises after May 18) | 32.5 KB | ✓ · designed 2026-12-20 by hand (plan `charlottechristianschedulebuilder`, in a picked state with a `.ds-print-frame` print sheet and a notes panel of the new English) and approved by the user, then replaced the same day by a capture of the built card at `05b4f97a`; in `compat.json` |
| `Summer Schedule Builder Card - Charlotte Latin.dc.html` | new | Charlotte Latin (its 2027 season: ages with half years, After Care in two tiers with Super Care, lunch only for a camper on campus at noon, Nike Tennis priced by its vendor, a four-day Session 3) | 37.4 KB | ✓ · designed 2026-12-20 by hand (plan `charlottelatinschedulebuilder`, in a picked state with a `.ds-print-frame` print sheet and a notes panel of the new English) and approved by the user 2026-12-21, then replaced by a capture of the built card at `a854c97c` (38,333 bytes); in `compat.json` |
| `Summer Schedule Builder Card - Phone View.dc.html` | new | the picker at 390px and 320px: Providence Day (grades), Cannon and the dev fixture (ages) | 20.9 KB | ✓ · designed 2026-12-20 (plan `pickermobile`) with two layouts side by side, A · Facts line and B · Price by the button; the user chose A. Then brought to as-built from `4b75c8ca`: **assembled, not captured**, because a design page viewed at desktop width cannot trigger the app's `max-width: 720px` rule. Its rows are copied from the fresh captures of the three builder pages (two states no capture holds, a run's later week and a two-start-time row, are drawn in the same markup and labelled), and its `<style>` holds the shipped rules from `src/index.css` with the media query removed and `.ds-phone-frame ` put in front of each selector, plus page-only rules that show every row and name each state. Re-assemble it the same way whenever that media block changes; in `compat.json`; re-assembled from `4f8296e7` after review pass 1 (right-to-left block alignment, an isolated column label), 21.0 KB |
| `Financial Aid & Tuition.dc.html` | replaced | Cannon + Gaston Day's Bus Services and Named Scholarships cards + Charlotte Catholic's Fees card | 36.6 KB | ✓ · re-captured 2026-11-22 from `6b1b21ee` (plan `consistency3`, linked sources) |
| `Start Here Wizard - Answered Question.dc.html` | new | the age question, already answered | 9.0 KB | ✓ · drawn and captured 2027-01-01 from `8dea558a` (plan `wizardreview`) |
| `Start Here Wizard - Old Link Answer.dc.html` | new | the age question with an older link's answer, which no tile matches | 9.2 KB | ✓ · drawn and captured 2027-01-01 from `8dea558a` (plan `wizardreview`, review pass 1) |
| `Start Here Wizard - Results on a Phone.dc.html` | new | the results at 390px, for one set of Thorough answers | 16.5 KB | ✓ · drawn 2027-01-01, then assembled the same day from the results captured at `8dea558a` (plan `wizardreview`) |
| `As Built - Index.md` | new | this doc's index | 5.2 KB | ✓ |

The server stores the index as `As Built - Index.md` (it normalized the em dash in the
name that was sent). Never touched: the decision records, the spec records,
`Canvas.dc.html`, `_ds/`, the rest of `archive/`, every `design_handoff_*/` folder, every
`*-handoff-instructions.md`, `uploads/`, `public/`, `support.js`, `doc-page.js`,
`image-slot.js`, `site-i18n.js`, `more-schools-row.js`, `github.md` and `.thumbnail`.

## Capture commands

Run from the repo root with the preview on `:4173`. `<out>` is any local folder. `--sha`
names the commit the served build came from. Since plan `designmove` card links are off by
default, so the `--card-links off` flags below are no longer needed; they are kept because
they are harmless. A capture now also writes `<out>/public/…` for the images it bundles,
and needs `<out>/fonts/` from `--fonts` beside it when published.

```
# Home
npm run design:capture -- '--page' '/' '--name' 'Home' '--out' <out> '--refs' 'Home page' '--sha' '4fa25106' '--card-links' 'off' '--interactive' 'the school cards, the Start Here banner and the language menu'

# Start Here Wizard (plan startherewizard: the results page for one set of Thorough answers; the route keeps its #hash, which holds the answers)
npm run design:capture -- '--page' '/start/#v=1&mode=thorough&at=results&grade=g1to5&budget=30000&area=south&size=medium&classes=very&arts=very&aftercare=yes&summer=maybe&bus=yes&aid=yes&support=some&travel=some' '--name' 'Start Here Wizard' '--out' <out> '--refs' 'the results page, for one set of Thorough answers' '--sha' '20aca39d' '--interactive' 'the answers, Back and Skip, the list tabs and the ordering list'
# Start Here Wizard - Intro / Question / Order / No School Fits: the same flags, with these routes
# and each page's own --refs text ('the tuition question', 'the ordering step', 'the school size question')
#   Intro           /start/
#   Question        /start/#v=1&mode=quick&at=budget&grade=g1to5&faith=secular
#   Order           /start/#v=1&mode=thorough&at=rank&grade=upper&college=very&stem=some&pipeline=very&arts=some&clubs=very&bus=yes
#   No School Fits  /start/#v=1&mode=quick&at=results&grade=g1to5&faith=secular&budget=20000&college=very
# Start Here Wizard - All Schools Shown (plan startshowmore): the results route above plus &list=arts&more=1.
# The arts list, because it shows every new element at once: rows past the fifth, Show fewer, the
# Compare wording and the schools the list cannot place. Best overall fit never has that last one.
# Start Here Wizard - Topic With No List (plan startshowmore), with this route:
#   /start/#v=1&mode=thorough&at=results&grade=upper&faith=secular&aftercare=yes
# Start Here Wizard - School Size / Top-Ranked Colleges / NC Public Universities (plan wizardtuning):
#   School Size             /start/#v=1&mode=thorough&at=size&grade=g1to5
#   Top-Ranked Colleges     /start/#v=1&mode=quick&at=results&grade=upper&budget=any&college=very&list=college
#   NC Public Universities  /start/#v=1&mode=thorough&at=results&grade=upper&ncPublic=some&list=ncPublic
# Start Here Wizard - Answered Question / Old Link Answer (plan wizardreview):
#   Answered Question       /start/#v=1&mode=quick&at=grade&grade=g1to5
#   Old Link Answer         /start/#v=1&mode=quick&at=grade&grade=lower&budget=25000
# Old Link Answer is the one route that keeps grade=lower: it shows an answer no tile offers now.
# Start Here Wizard - Results on a Phone (plan wizardreview): ASSEMBLED, never captured. A page viewed at desktop
# width cannot trigger the max-width: 560px rules. After capturing Start Here Wizard: copy its results markup into
# two 390px .ds-phone-frame figures (first three schools), one with the answers closed and one open. Put a
# .wz-said-toggle button above each .wz-said, since a desktop capture drops the hidden one. Copy the
# @media (width <= 560px) rules for the results, and the (width <= 760px) ones for the end of a school row (plan
# wizardexplore), from src/index.css into its <style>, without the media query and with
# `.ds-phone-frame ` before each selector.
# The interactive prototype they replaced is kept at
# project/archive/2026-12 pre-startherewizard/Start Here Wizard.dc.html (listed in compat.json).

# Compare Schools
npm run design:capture -- '--page' '/compare/?topic=college-support&schools=cannon%2Ccarmel-christian%2Ccharlotte-catholic%2Ccharlotte-christian%2Ccharlotte-country-day%2Ccharlotte-latin%2Ccovenant-day%2Cdavidson-day%2Cgaston-day%2Chickory-grove-christian%2Cprovidence-day%2Csouthlake-christian' '--name' 'Compare Schools' '--out' <out> '--refs' 'every high school, College Support (the default Compare topic)' '--sha' '4fa25106' '--card-links' 'off' '--interactive' 'the topic and school pickers, row tips and the leader tint'
# --card-links off: the page has no cards (needed before plan designmove made off the default).
# The capture folds the six nc-admit rows into
# "+11 more in the app" (unfolded the file is 95.7 KB), so
# plan ncenrolled re-ran it with '--cap' '200000' into a second folder and spliced those six
# <tr class="value-row"> rows, verbatim, into a labelled block before </main>, with the two
# NC cell tips shown open (popovers are dropped by a capture). Repeat that on a re-capture
# (done 2026-12-27 with twelve columns, when SouthLake Christian was added).

# Compare Schools - Sports (plan allcommits: the four commit rows, AT LEAST tips)
npm run design:capture -- '--page' '/compare/?topic=sports&schools=cannon%2Ccarmel-christian%2Ccharlotte-catholic%2Ccharlotte-christian%2Ccharlotte-country-day%2Ccharlotte-latin%2Ccovenant-day%2Cdavidson-day%2Cgaston-day%2Chickory-grove-christian%2Cprovidence-day%2Csouthlake-christian' '--name' 'Compare Schools - Sports' '--out' <out> '--refs' 'every high school, Sports' '--sha' '4fa25106' '--card-links' 'off' '--interactive' 'row tips and the leader tint'
# --card-links off: before plan designmove a page with no cards otherwise stopped with "found no card headers".

# Compare Schools - Faith & Spiritual Life (plan faithcompare: eleven Key-stats rows, the seven faith schools, the dashed NOT STATED chip)
npm run design:capture -- '--page' '/compare/?topic=faith-spiritual-life&schools=carmel-christian%2Ccharlotte-catholic%2Ccharlotte-christian%2Ccovenant-day%2Chickory-grove-christian%2Csouthlake-christian%2Ctrinity-episcopal' '--name' 'Compare Schools - Faith & Spiritual Life' '--out' <out> '--refs' 'the seven faith-based schools, Trinity Episcopal (K-8) included; Faith & Spiritual Life' '--sha' '4fa25106' '--card-links' 'off' '--interactive' 'row tips and the dashed NOT STATED chip'
# The project stores the name with a plain hyphen, so the capture uses one too.

# Compare Schools - Learning Support (plan lscompare: sixteen rows in five groups, the seven schools that hold the area, the included-row tint, the dashed NOT STATED chip)
npm run design:capture -- '--page' '/compare/?topic=learning-support&schools=cannon%2Ccharlotte-catholic%2Ccharlotte-country-day%2Cdavidson-day%2Chickory-grove-christian%2Cprovidence-day%2Csouthlake-christian' '--name' 'Compare Schools - Learning Support' '--out' <out> '--refs' 'the seven schools that hold Learning Support & Student Services; Learning Support' '--sha' '4fa25106' '--card-links' 'off' '--interactive' 'row tips, the group headings, the included-row tint and the dashed NOT STATED chip'

# Compare Schools - Admissions (plan admissionscompare: nineteen rows in five groups, all 14 schools, the No TK and Ends at grade 8 / Starts at grade 9 cells, the dashed NOT STATED chip)
npm run design:capture -- '--page' '/compare/?topic=admissions&schools=cannon%2Ccarmel-christian%2Ccharlotte-catholic%2Ccharlotte-christian%2Ccharlotte-country-day%2Ccharlotte-latin%2Ccharlotte-prep%2Ccovenant-day%2Cdavidson-day%2Cgaston-day%2Chickory-grove-christian%2Cprovidence-day%2Csouthlake-christian%2Ctrinity-episcopal' '--name' 'Compare Schools - Admissions' '--out' <out> '--refs' 'every school, Trinity Episcopal and Charlotte Prep (K-8) included; Admissions' '--sha' '4fa25106' '--card-links' 'off' '--cap' '200000' '--interactive' 'the school picker, row tips, the group headings, the No TK cell and the dashed NOT STATED chip'
# --cap 200000: unfolded, so all nineteen rows show (84,198 bytes with 14 schools, under the largest proven write).

# Compare Schools - Financial Aid & Tuition (plan k8compare: every school, Trinity Episcopal and Charlotte Prep (K-8) selected; the "Ends at grade 8" / "Starts at grade 9" cell and its footnote)
npm run design:capture -- '--page' '/compare/?topic=financial-aid-tuition&schools=cannon%2Ccarmel-christian%2Ccharlotte-catholic%2Ccharlotte-christian%2Ccharlotte-country-day%2Ccharlotte-latin%2Ccharlotte-prep%2Ccovenant-day%2Cdavidson-day%2Cgaston-day%2Chickory-grove-christian%2Cprovidence-day%2Csouthlake-christian%2Ctrinity-episcopal' '--name' 'Compare Schools - Financial Aid & Tuition' '--out' <out> '--refs' 'every school, Trinity Episcopal and Charlotte Prep (K-8) included; Financial Aid & Tuition' '--sha' '4fa25106' '--card-links' 'off' '--cap' '200000' '--interactive' 'the school picker, row tips and the leader tint'
# Compare Schools - Summer Programs (plan k8compare: every school, Trinity Episcopal and Charlotte Prep (K-8) selected; the K-8 Camp categories columns)
# re-captured 2026-12-20 from e6181474 (plan schedulebuilder: Providence Day's 2027 cells), 53.5 KB, verified,
# and from 9f9922cb (plan cannonschedulebuilder: Cannon's camps cell 263, its sample note gone), 53.5 KB, verified,
# and from 05b4f97a (plan charlottechristianschedulebuilder, step 17: Charlotte Christian's 144 / JK–Grade 11), 53.5 KB, verified,
# and from 1974f2e3 (the same plan, after its review pass 1 named Charlotte Christian as 2027 in two row notes), 53.6 KB, verified
npm run design:capture -- '--page' '/compare/?topic=summer-programs&schools=cannon%2Ccarmel-christian%2Ccharlotte-catholic%2Ccharlotte-christian%2Ccharlotte-country-day%2Ccharlotte-latin%2Ccharlotte-prep%2Ccovenant-day%2Cdavidson-day%2Cgaston-day%2Chickory-grove-christian%2Cprovidence-day%2Csouthlake-christian%2Ctrinity-episcopal' '--name' 'Compare Schools - Summer Programs' '--out' <out> '--refs' 'every school, Trinity Episcopal and Charlotte Prep (K-8) included; Summer Programs' '--sha' '4fa25106' '--card-links' 'off' '--cap' '200000' '--interactive' 'the school picker, row tips and the leader tint'
# Compare Schools - After School (plan k8compare: every school, Trinity Episcopal and Charlotte Prep (K-8) selected; the K-8 columns)
npm run design:capture -- '--page' '/compare/?topic=after-school&schools=cannon%2Ccarmel-christian%2Ccharlotte-catholic%2Ccharlotte-christian%2Ccharlotte-country-day%2Ccharlotte-latin%2Ccharlotte-prep%2Ccovenant-day%2Cdavidson-day%2Cgaston-day%2Chickory-grove-christian%2Cprovidence-day%2Csouthlake-christian%2Ctrinity-episcopal' '--name' 'Compare Schools - After School' '--out' <out> '--refs' 'every school, Trinity Episcopal and Charlotte Prep (K-8) included; After School' '--sha' '4fa25106' '--card-links' 'off' '--cap' '200000' '--interactive' 'the school picker, row tips and the leader tint'
# --cap 200000: unfolded, so every Key-stats row shows (the files stay under the largest proven write).

# Admissions Checklist
npm run design:capture -- '--page' '/school/providence-day/admissions-checklist/' '--name' 'Admissions Checklist' '--out' <out> '--refs' 'Providence Day' '--sha' 'ff5ab214' '--interactive' 'the band switch and Print'

# Providence Day School
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Providence Day School' '--out' <out> '--refs' 'Providence Day (K-12 school page as first seen, every card closed)' '--sha' '4fa25106' '--cards' 'closed' '--interactive' 'every card opens; chips, side rail, Latest News, video and podcast players'

# School Page (K-8)
npm run design:capture -- '--page' '/school/charlotte-prep/' '--name' 'School Page (K-8)' '--out' <out> '--refs' 'Charlotte Prep (K-8 school page as first seen, every card closed)' '--sha' '4fa25106' '--cards' 'closed' '--interactive' 'every card opens; chips, side rail, Latest News, video and podcast players'

# Shared Components
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Shared Components' '--out' <out> '--refs' 'Providence Day: header, school title, topic chips, side rail, Welcome Video, Latest News (live headlines, never translated), a section head with its podcast strip and stat tiles, More Schools, footer, back to top' '--sha' '4fa25106' '--cards' 'closed' '--card-links' 'off' '--drop' '.topic-section:not(#topic-admissions), #topic-admissions .note-cards' '--interactive' 'the language menu, theme toggle, Contact us, the video and podcast players'
# --card-links off: every card is dropped, so before plan designmove the default stopped with "found no card headers".

# Admissions Section
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Admissions Section' '--out' <out> '--refs' 'Providence Day' '--sha' 'ff5ab214' '--area' 'admissions'

# Course Offerings Section
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Course Offerings Section' '--out' <out> '--refs' 'Providence Day' '--sha' 'ff5ab214' '--area' 'course-offerings'

# International Travel Section Redesign
npm run design:capture -- '--page' '/school/charlotte-country-day/' '--name' 'International Travel Section Redesign' '--out' <out> '--refs' 'Charlotte Country Day (Global Exposure standard) + Providence Day'\''s credential card' '--sha' 'ff5ab214' '--area' 'international-travel' '--extra' 'providence-day:global-exposure/the-global-studies-diploma'

# Learning Support Section Redesign
npm run design:capture -- '--page' '/school/charlotte-country-day/' '--name' 'Learning Support Section Redesign' '--out' <out> '--refs' 'Charlotte Country Day (Learning Support depth reference)' '--sha' '16ffd94e' '--area' 'learning-support'

# Clubs Section Redesign
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Clubs Section Redesign' '--out' <out> '--refs' 'Providence Day, plus the K-8 Competitions & Student Leadership card from Charlotte Prep' '--sha' '321a70b7' '--area' 'student-clubs' '--extra' 'charlotte-prep:student-clubs/competitions-and-student-leadership'
# then append the Club Catalog footer and the DECA row with their sources opened, as a labelled
# ds-extra block before </section> (plan pdrevamp): source rows are closed by default

# Arts Section Redesign
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Arts Section Redesign' '--out' <out> '--refs' 'Providence Day + Gaston Day'\''s Theatre card (its Blumey ledger)' '--sha' 'ac5ac3bf' '--area' 'the-arts' '--extra' 'gaston-day:the-arts/theatre-and-the-blumeys'
# then relabel the extra with what it shows (plan consistency5)

# Sports Section Redesign
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Sports Section Redesign' '--out' <out> '--refs' 'Providence Day + Carmel Christian'\''s and Hickory Grove'\''s Winning Record cards (their per-school matrix headings)' '--sha' '1ba3e8f9' '--area' 'sports' '--extra' 'carmel-christian:sports/winning-record,hickory-grove-christian:sports/winning-record'
# then relabel each extra with what it shows (plan consistency4)
# then append one JUCO, one NAIA and one Other roster row (Hickory Grove, Covenant Day,
# Charlotte Latin) from the built pipeline cards as a labelled block, 247 rank cells dropped
# (plan allcommits). An --extra of a whole pipeline card does not work: the capture trims a
# roster to its first 6 rows (now the Class of 2027), and two extra cards put the file at
# 96 KB, over the largest proven write.

# College Support Section Redesign
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'College Support Section Redesign' '--out' <out> '--refs' 'Providence Day + Gaston Day'\''s and Covenant Day'\''s Transcript cards (their merit-table column headers)' '--sha' '2a7887d7' '--area' 'college-support' '--extra' 'gaston-day:college-support/the-transcript-colleges-see,covenant-day:college-support/the-transcript-colleges-see'
# then relabel each extra with what it shows (plan consistency4)

# High School Placement Section Redesign
npm run design:capture -- '--page' '/school/charlotte-prep/' '--name' 'High School Placement Section Redesign' '--out' <out> '--refs' 'Charlotte Prep + Trinity Episcopal'\''s Where They Land card' '--sha' 'ff5ab214' '--area' 'high-school-placement' '--extra' 'trinity-episcopal:high-school-placement/where-they-land'

# After School Section Redesign
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'After School Section Redesign' '--out' <out> '--refs' 'Providence Day + Charlotte Latin'\''s stat strip (tile basis line)' '--sha' '1c69873e' '--area' 'after-school'
# then append Charlotte Latin's built `.stat-strip` (from dist/school/charlotte-latin/index.html,
# #topic-after-school) as a labelled `ds-extra` section: --extra takes cards by id, and a stat strip has none

# Summer Programs Section
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Summer Programs Section' '--out' <out> '--refs' 'Providence Day + Carmel Christian'\''s Cost Planner (its short-week day divisor) + Charlotte Latin'\''s Camp Catalog (its Ages labels)' '--sha' 'a854c97c' '--area' 'summer-programs' '--extra' 'carmel-christian:summer-programs/the-summer-cost-planner,charlotte-latin:summer-programs/the-camp-catalog'
# then relabel each extra with what it shows (plans consistency4, consistency5)

# Summer Schedule Builder Card (plan schedulebuilder; the card alone, as it ships: it opens empty)
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Summer Schedule Builder Card' '--out' <out> '--refs' 'Providence Day (its 2027 season); the card opens empty, as it ships' '--sha' '4b75c8ca' '--area' 'summer-programs' '--drop' 'details[data-card="summer-programs:catalog"], details[data-card="summer-programs:costPlanner"], .stat-strip' '--interactive' 'the camper grade, session tabs, Add and Remove, care toggles, By week / By month, Print, and the also-offered count badge’s tip'
# the interactive design prototype it replaced is kept at
# project/archive/2026-12 pre-schedulebuilder/Summer Schedule Builder Card.dc.html (listed in compat.json).
# The live card itself was missing from compat.json → pages until 2026-12-20, when it was added
# beside its Ages and Lunch Options sibling (artifact version 1797774948-24c1).

# Summer Schedule Builder Card - Ages and Lunch Options (plan buildershape; the DEV-ONLY harness on
# `npm run dev`, never a shipped page: an invented age school, which &demo=1 clicks into the
# approved design's state). Pass --headless, or the capture opens a visible Chrome window.
npm run design:capture -- '--headless' '--base' 'http://localhost:5173' '--page' '/__dev/summer-builder/?fixture=age&demo=1' '--name' 'Summer Schedule Builder Card - Ages and Lunch Options' '--out' <out> '--refs' 'an invented dev fixture (an age school with two lunch options, shaped like Cannon), never any school’s data; the dev harness clicks it into the approved design’s state' '--sha' '4b75c8ca' '--area' 'summer-programs' '--interactive' 'the camper age, session tabs, Add and Remove, care and lunch chips, By week / By month, Print, and the also-offered count badge’s tip'
# the printed plan is not in the capture (it exists only on paper); audit:summerbuilder --fixture checks it

# Summer Schedule Builder Card - Cannon (plan cannonschedulebuilder; the card alone, as it ships: it opens empty)
npm run design:capture -- '--headless' '--cap' '49152' '--page' '/school/cannon/' '--name' 'Summer Schedule Builder Card - Cannon' '--out' <out> '--refs' 'Cannon (its 2026 season, ages basis, two lunch options); the card opens empty, as it ships' '--sha' '4b75c8ca' '--area' 'summer-programs' '--drop' 'details[data-card="summer-programs:catalog"], details[data-card="summer-programs:costPlanner"], .stat-strip' '--interactive' 'the camper age, session tabs, Add and Remove, care and lunch chips, By week / By month, Print, and the also-offered count badge’s tip'
# the printed plan is not in the capture; audit:summerbuilder -- --school cannon checks its fee line
# --cap 49152 (plan othersessions): with the +N badges Cannon's untrimmed card is 40.8 KB, just over
# the 40 KB default, which would trim its 38-row Session 1 picker to 6 rows; the larger cap keeps it whole

# Summer Schedule Builder Card - Charlotte Christian (plan charlottechristianschedulebuilder; the card alone, as it ships: it opens empty)
npm run design:capture -- '--headless' '--cap' '49152' '--page' '/school/charlotte-christian/' '--name' 'Summer Schedule Builder Card - Charlotte Christian' '--out' <out> '--refs' 'Charlotte Christian (its 2027 season: JK, every camp a half day, free Lunch/Bridge Care, no combined care rate, a registration fee that rises after May 18); the card opens empty, as it ships' '--sha' '05b4f97a' '--area' 'summer-programs' '--drop' 'details[data-card="summer-programs:catalog"], details[data-card="summer-programs:costPlanner"], .stat-strip' '--interactive' 'the camper grade, session tabs, Add and Remove, care toggles, By week / By month, Print, and the also-offered count badge’s tip'
# the printed plan is not in the capture; audit:summerbuilder -- --school charlotte-christian checks it
# (the bridge-care line, both care lines, the "Rises to $45 after May 18" line, one Letter page)

# Summer Schedule Builder Card - Charlotte Latin (plan charlottelatinschedulebuilder; the card alone, as it ships: it opens empty)
npm run design:capture -- '--headless' '--cap' '49152' '--page' '/school/charlotte-latin/' '--name' 'Summer Schedule Builder Card - Charlotte Latin' '--out' <out> '--refs' 'Charlotte Latin (its 2027 season: ages with half years, After Care in two tiers, Super Care, lunch only for a camper on campus at noon, Nike Tennis priced by its vendor, a four-day Session 3); the card opens empty, as it ships' '--sha' 'a854c97c' '--area' 'summer-programs' '--drop' 'details[data-card="summer-programs:catalog"], details[data-card="summer-programs:costPlanner"], .stat-strip' '--interactive' 'the camper age, session tabs, Add and Remove, care and lunch chips, By week / By month, Print, and the also-offered count badge’s tip'
# the printed plan is not in the capture; audit:summerbuilder -- --school charlotte-latin checks it
# (the Super Care line, the registration line, one Letter page)

# Summer Schedule Builder Card - Phone View (plan pickermobile): ASSEMBLED, never captured. A design page
# viewed at desktop width cannot trigger the picker's max-width: 720px rule, so after re-capturing the three
# builder pages: copy its rows from those captures, and copy the @media (max-width: 720px) picker block from
# src/index.css into its <style> with the media query removed and `.ds-phone-frame ` before each selector.
# The captures drop the table's role attributes (the app keeps them); the page does not need them to render.
# design:capture runs headed unless given --headless, so every --page or --screens capture in this file
# without it opens a visible Chrome window (--css, --fonts and --localize open none); plan pickermobile
# passed --headless to all four Summer captures.

# School at a Glance Section (plan addschoolglanceccd; unfolded, so all of History and both scroll boxes show)
npm run design:capture -- '--page' '/school/charlotte-country-day/' '--area' 'school-at-a-glance' '--name' 'School at a Glance Section' '--refs' 'Charlotte Country Day' '--sha' '16ffd94e' '--cap' '200000' '--out' <out>

# School at a Glance Section - Charlotte Latin (plan addschoolglancelatin; the linked grid-cell title)
npm run design:capture -- '--page' '/school/charlotte-latin/' '--area' 'school-at-a-glance' '--name' 'School at a Glance Section - Charlotte Latin' '--refs' 'Charlotte Latin' '--sha' '16ffd94e' '--cap' '200000' '--out' <out>

# Transportation & Carpool Section (plans transportccd, routelines; unfolded; --fit keeps all three routes layouts)
npm run design:capture -- '--headless' '--page' '/school/charlotte-country-day/' '--area' 'transportation' '--name' 'Transportation & Carpool Section' '--refs' 'Charlotte Country Day' '--sha' '4fa25106' '--cap' '200000' '--fit' '.rv-card' '--fit-views' '1280,800,390' '--fit-breaks' '760,571' '--out' <out>

# Transportation & Carpool Section - Cannon (plan servicemap; the service-area map and the list alone, unfolded; --fit keeps both, and 719px inside is a 760px card)
npm run design:capture -- '--headless' '--page' '/school/cannon/' '--area' 'transportation' '--name' 'Transportation & Carpool Section - Cannon' '--refs' 'Cannon School (the service-area map: place names with no published order and no times)' '--sha' '16ffd94e' '--cap' '200000' '--fit' '.ls-body:has(.sa-wrap)' '--fit-views' '1280,390' '--fit-breaks' '719' '--out' <out>

# Transportation & Carpool Section - Providence Day (plan daychart; the Day chart, unfolded)
npm run design:capture -- '--headless' '--page' '/school/providence-day/' '--area' 'transportation' '--name' 'Transportation & Carpool Section - Providence Day' '--refs' 'Providence Day (the Day chart: pickup areas with times and no stop order)' '--sha' '16ffd94e' '--cap' '200000' '--out' <out>

# Transportation & Carpool Section - Charlotte Latin (plan transportlatin; the departure board and its blocks, unfolded; --fit keeps both, and the board needs 800px inside)
npm run design:capture -- '--headless' '--page' '/school/charlotte-latin/' '--area' 'transportation' '--name' 'Transportation & Carpool Section - Charlotte Latin' '--refs' 'Charlotte Latin (the departure board: when buses leave each stop and leave school, with no arrival times)' '--sha' '16ffd94e' '--cap' '200000' '--fit' '.dp-card' '--fit-views' '1280,390' '--fit-breaks' '799' '--out' <out>

# Read Reviews Section (plan readreviews; the map iframe is captured as a labelled box)
npm run design:capture -- '--page' '/school/providence-day/' '--name' 'Read Reviews Section' '--out' <out> '--refs' 'Providence Day' '--sha' '7bec6bae' '--area' 'read-reviews'

# Faith & Spiritual Life Section (plan hgfaithlife; captured from Hickory Grove for the tenets and outcomes blocks)
npm run design:capture -- '--page' '/school/hickory-grove-christian/' '--name' 'Faith & Spiritual Life Section' '--out' <out> '--refs' 'Hickory Grove Christian (tenets and outcomes); Charlotte Christian holds the statement-of-faith list' '--sha' 'ae07be00' '--area' 'faith-spiritual-life'

# Faith & Spiritual Life Section - Covenant Day (plan cdfaithlife; the statement-of-faith list, its heading, and Retreats)
npm run design:capture -- '--page' '/school/covenant-day/' '--name' 'Faith & Spiritual Life Section - Covenant Day' '--out' <out> '--refs' 'Covenant Day (the statement-of-faith list, Retreats, outcomes)' '--sha' '16ffd94e' '--area' 'faith-spiritual-life'

# Faith & Spiritual Life Section - Carmel Christian (plan cmfaithlife; the Sponsoring Church card, first held by Carmel)
npm run design:capture -- '--page' '/school/carmel-christian/' '--name' 'Faith & Spiritual Life Section - Carmel Christian' '--out' <out> '--refs' 'Carmel Christian (Sponsoring Church, statement of faith with a mid-article gap)' '--sha' '16ffd94e' '--area' 'faith-spiritual-life'

# Admissions Section - Covenant Day (plan cdfaithlife; contact lines with email links)
npm run design:capture -- '--page' '/school/covenant-day/' '--name' 'Admissions Section - Covenant Day' '--out' <out> '--refs' 'Covenant Day (contact lines with email links)' '--sha' '9a256fde' '--area' 'admissions'

# Financial Aid & Tuition
npm run design:capture -- '--page' '/school/cannon/' '--name' 'Financial Aid & Tuition' '--out' <out> '--refs' 'Cannon + Gaston Day'\''s Bus Services and Named Scholarships cards + Charlotte Catholic'\''s Fees card' '--sha' '6b1b21ee' '--area' 'financial-aid-tuition' '--extra' 'gaston-day:financial-aid-and-tuition/bus-services,gaston-day:financial-aid-and-tuition/named-scholarships,charlotte-catholic:financial-aid-and-tuition/fees'
# then append two of Cannon's source lines, opened, as a labelled `ds-extra` block in the
# component's markup (captures keep source rows closed): plan consistency3, linked sources
```

The CSS chunks: `npm run design:capture -- --css --out <out>`.

## Results

**Verified.** 29 of 29 written files match their local capture byte for byte, re-checked
from the main thread after both write rounds (the helpers' own checks were not taken on
trust). The final listing against the step-1 snapshot: 116 files before, 145 after; 13
changed and 29 new, every one on the write list, under `app-css/` or under
`archive/2026-11 pre-designsync/`; nothing outside that set changed and nothing was
removed. All five decision records, the three spec records and `Canvas.dc.html` keep
their original etags.

**Visual review.** Every file was compared with the app at 1280 px light, with dark and
390 px phone width checked on the school page, Compare and Summer Programs. The review
found six defects, all in the capture rather than the app, and each was fixed in
`design_capture.mjs` before a second write round re-wrote the 13 affected files:

| Found in review | Cause | Fix |
|---|---|---|
| The pilot's section rendered in a 190 px column | an area capture kept the page grid but not its side rail, so the section fell into the rail's track | keep an empty copy of the rail |
| Scroll fades, chip tones, active tabs and phone table labels missing | `data-*` attributes the app CSS selects on were stripped | keep every `data-*` / `aria-*` attribute the built CSS names |
| Home showed 6 of 13 schools and 6 of 10 topics; Compare's pickers 6 pills; the checklist 6 of 9 steps; the admissions staff grid had a hole | the trim rule ran on files that never needed it, and on fixed-size lists | trim only a file that is over 40 KB untrimmed; never trim navigation, picker, staff, checklist or news lists (11 of 24 files now ship whole) |
| Latest News was a loading skeleton, then headlines without previews | the section fetches only when scrolled into view, and previews arrive in a second pass | scroll it into view, then wait for the preview count to settle |
| Facility and news photos grey | `loading="lazy"` never fires in a static file shot full-page | drop `loading` from captured images |
| Closed-card school pages rendered as open, empty cards | the screenshot step opens every `<details>` | shoot closed-card captures with `--cards closed` (a review-tool fix; the files were right) |

**Seen in the app, not the capture** (left as found, worth a look separately):
Gaston Day's *Named scholarships* table draws very tall rows beside a short note, on the
live page as well as in the capture.

**Editable in Claude Design (follow-up, same day).** The first two write rounds produced
plain HTML, which the editor treats as read-only. The user asked for editable files; a
test conversion of Summer Programs was confirmed editable by the user, and all 24 page
files were then rewritten in the component format (round 3) and byte-verified. Before
writing, every converted file was rendered locally beside its plain version once fonts
had loaded: identical element counts, text and height, with one exception. Compare's
pinned header copy loses its `<colgroup>` (13 elements) in the runtime, and that copy is
`visibility: hidden` until the table is scrolled, so nothing visible changes.
The user then spotted dark bands in the editor: Claude Design injects
`html,body{background:transparent}` into every page it shows, so the app's `body`
background vanished and the editor's dark canvas showed through behind headings and
plain text (cards with their own background stayed light). Screenshots never showed it,
because a browser's own canvas is white. The chrome CSS now gives `.app` the page
colours, and all 24 files were rewritten with that one line (round 4); checked against a
simulated dark canvas in light and dark before writing.

The test file, `Summer Programs Section (editable test).dc.html`, was then moved to
`archive/2026-11 pre-designsync/` at the user's request (copied, then deleted from the
root under a one-path delete approval).

**One file per page (round 5, same day).** The user asked for each split page to be one
page, like the app. The first attempt composed each page from a main file plus "piece"
files mounted with `<dc-import>`. It rendered identically to a one-file reference, but
the user could not edit from the first imported section (Global Exposure) down. Editing
stops at an import. The second attempt wrote Providence Day as one file. It verified
byte for byte, and the user confirmed that the whole page edits.

The other four pages were then rewritten the same way and verified, along with the
index note:

| Page | Size |
|---|--:|
| Providence Day School | 80,941 bytes |
| Sports | 66,777 bytes |
| College Support | 56,813 bytes (64,190 since plan `consistency3`, with Gaston Day's Transcript card) |
| Compare | 52,801 bytes |
| Global Exposure | 47,659 bytes |

Before writing, and again as Claude Design served them, each one rendered identically to
a one-file reference. The same element boxes, text and height showed in light and dark,
and the only element left out of the comparison was Compare's hidden pinned header copy.
Then eight files were deleted under a delete approval: the six `(2 of N)` files and the
two trial pieces. Each delete was checked against the file's etag, and the files had
matched their captures byte for byte just before. The final listing shows one file per
page and nothing else changed.

Trimming is unchanged: it still applies to a page over 40 KB, so no page's content moved.
Latest News headlines in Providence Day are the ones live when that page was captured.

**Plan `consistency3` (2026-11-22): two approved UX tweaks, designed here first.** The
design came first (step 0b). Both files were captured from the pre-change build. The
proposed element was patched in with a dashed outline and a "PROPOSED" label, then written
and `design:verify`'d before the app was built:

- *College Support*: Gaston Day's Transcript card was added as an extra, with its merit
  column header reading "College merit awards" (GD-S2).
- *After School*: Charlotte Latin's stat strip was added as a labelled block, with the
  ≈$930/mo tile's basis line ("TK/K · 5 days to 6:00 p.m. · $4,650 a semester") in the
  `stat-tile-sub` face, between value and label (LAT-13).

After the build (step 5b), both files were re-captured from commit `229961c8`, so they show
what shipped, and verified byte for byte. College Support is 64,190 bytes; After School is
38,285 bytes, including Latin's strip copied from the built DOM.

**Plan `consistency3`, linked sources (2026-11-22).** At the user's request, each page a
Financial Aid source line names became a link. It was designed first: Cannon's source rows,
opened, with the page names linked and outlined, were added to `Financial Aid & Tuition.dc.html`
and verified. It was then built and the file re-captured from `6b1b21ee` (39,865 bytes, byte for
byte). A capture keeps source rows closed, so the opened lines are a labelled block generated in
the component's own markup, checked against the live DOM.

**Plan `consistency4` (2026-11-22): three approved UX fixes, designed here first.** Mocks patched
into pre-change captures were written and verified, then built, then the three files were
re-captured from commit `69ff78d3` and verified byte for byte:

- *Summer Programs* (23,736 bytes): Carmel's planner, whose "per camp day" divides by the days in
  the selected week.
- *Sports* (78,272 bytes): Carmel's and Hickory Grove's matrix headings name their seasons.
- *College Support* (69,117 bytes): Covenant's merit column reads "AP results", beside Gaston
  Day's "College merit awards".

**Plan `consistency5` (2026-11-22): three approved UX changes, designed here first.** Mocks were
written and verified before the build, then the three files were re-captured from commit
`ac5ac3bf` (after the adversarial review) and verified byte for byte:

- *Summer Programs* (30,577 bytes): Charlotte Latin's catalog reads "Age" and "Ages".
- *Sports* (78,625 bytes): the heading reads "Ranked recruits", at every school.
- *Arts* (37,334 bytes): Gaston Day's theatre card shows its Blumey ledger.

The Claude Design MCP behind this loop stopped mattering on 2026-12-04, when the project
moved to a Claude artifact (see *Moved to Claude* below); standalone Claude Design closes
on **2026-12-14**, and the old project is read-only until then.

**Not represented, by design:** filters, tabs, hover tips, the photo viewer and the
podcast and video players are static (players are labelled boxes); Latest News shows
the headlines that were live at capture time.

## Index

The same table is in the design project as `As Built - Index.md`.

| File | Status |
|---|---|
| Start Here Wizard, Start Here Wizard - All Schools Shown, - Top-Ranked Colleges, - NC Public Universities, - Topic With No List and - Results on a Phone, `app-css/app-3.css`, `app-css/app-4.css`, `As Built - Index.md` | 2027-01-01 (plan `wizardexplore`): underlined names, “Explore this school →” and the whole row as the link, drawn first on two pages and approved by the user (version 1798815924-af6f), then the five results pages re-captured from the built app at `3c305857`, after two review passes, and Results on a Phone assembled from the results capture (16,220 / 17,453 / 14,907 / 15,480 / 16,164 / 18,774 bytes; `app-3.css` 57,952, `app-4.css` 43,018; chunks 1 and 2 did not change). The index page is 53,020 bytes; version 1798817555-f91d, all 9 files verified byte for byte |
| The ten Start Here Wizard pages, plus Start Here Wizard - Answered Question, - Old Link Answer and - Results on a Phone, `app-css/app-3.css`, `app-css/app-4.css`, `As Built - Index.md` | 2027-01-01 (plan `wizardreview`): the three new pages drawn first and added to `project/compat.json` (versions 1798810770-15db and 1798811738-8db0), then all thirteen replaced by captures of the built app at `8dea558a`, after four review passes; Results on a Phone is assembled from the results capture (Start Here Wizard 14,780 / All Schools Shown 15,174 / Answered Question 9,019 / Intro 7,822 / NC Public Universities 14,040 / No School Fits 10,002 / Old Link Answer 9,171 / Order 13,854 / Question 8,200 / Results on a Phone 16,524 / School Size 9,019 / Top-Ranked Colleges 13,491 / Topic With No List 14,760 bytes; `app-3.css` 57,949, `app-4.css` 41,987; chunks 1 and 2 did not change). The index page is 52,204 bytes; version 1798812841-a23d, all 17 files verified byte for byte, `compat.json` included |
| Home, Providence Day School, School Page (K-8), `As Built - Index.md` | 2027-01-01 (branch `glance-not-counted`): School at a Glance no longer counts as a research area, so every count drops by one; the three pages re-captured at `4f730331` (21,443 / 104,822 / 60,581 bytes) differ from the old ones only in those counts and the capture stamp. The index page (50,202 bytes) gained a refresh note; no CSS changed; version 1798807294-b87d, all four verified byte for byte |
| `app-css/app-1.css` to `app-4.css` | 2027-01-01 (branch `chip-row-font-match`): the school header chips wait for Barlow in a width-matched local font, so the rows do not change as the page loads; all four chunks re-written from the built app at `99970c8b` (57,914 / 58,099 / 57,936 / 41,328 bytes). Compared with the old chunks, only the two new rules differ. The finished page looks the same, so no page was re-captured; version 1798783551-1fe8, all four verified byte for byte |
| `app-css/app-1.css` | 2026-12-31 (branch `fix/new-cell-outline`): the NEW Compare cell and a focused cell sit above their neighbors, so Firefox keeps every side of the outline when zoomed out; captured at `3593bee7` (57,939 bytes); chunks 2–4 unchanged; version 1798723380-5045, verified byte for byte |
| `app-css/app-1.css` to `app-4.css` | 2026-12-31 (branch `fix/rtl-sides`): every fixed left or right side became its reading-direction form, so Farsi and Arabic pages mirror; all four chunks re-written from the built app at `c619363c` (57,919 / 58,061 / 57,809 / 40,422 bytes). English draws the same, so no page was re-captured; the saved pages lack the new `rtl-flip` class on three arrows, which does nothing in English; version 1798721364-48ce, all four verified byte for byte |
| `app-css/app-4.css` | 2026-12-30 (branch `fix/adm-step-rtl`): the Admissions step line and + marks follow the reading direction, so the chunk was re-written (39,537 bytes); chunks 1–3 unchanged; version 1798686270-46eb, verified byte for byte |
| `app-css/app-1.css` to `app-4.css` | 2026-12-30 (plan `hairlines`): the lines between grid cells use the new `--hair` width, so all four chunks were re-written from the built app at `c620ceed` (57,530 / 58,081 / 57,889 / 39,515 bytes). Compared with the old chunks, only this plan's rules differ. No page's markup changed, so none was re-captured and `As Built - Index.md` stays as it was; version 1798684646-7ebb, all 4 files verified byte for byte |
| Start Here Wizard - Question, - Order and - School Size, `app-css/app-3.css`, `app-css/app-4.css`, `As Built - Index.md` | 2026-12-30 (plan `wizardnospoilers`): the strip of schools still in the running came off the three question pages, drawn first (version 1798643025-db9f), then replaced by captures of the built app at `99a670b4` (8,194 / 13,848 / 9,013 bytes; `app-3.css` 57,953, `app-4.css` 39,120; the other two CSS chunks did not change). The index page is 48,815 bytes; version 1798643582-f27f, all 6 files verified byte for byte |
| The seven Start Here Wizard pages, plus Start Here Wizard - School Size, - Top-Ranked Colleges and - NC Public Universities, `As Built - Index.md` | 2026-12-30 (plan `wizardtuning`): the wording, the new size answer and the three new pages drawn first and added to `project/compat.json` (version 1798637926-89b6), then all ten replaced by captures of the built app at `0757bd84`, after four review passes (Start Here Wizard 13,964 / Intro 7,802 / Question 9,738 / Order 15,326 / No School Fits 9,690 / All Schools Shown 16,226 / Topic With No List 14,204 / School Size 10,519 / Top-Ranked Colleges 13,043 / NC Public Universities 13,424 bytes). No CSS changed (all four chunk hashes match). The index page (48,696 bytes) lists the three new pages; version 1798639296-9807, all 11 files verified byte for byte. Top-Ranked Colleges and NC Public Universities re-captured the same day at `97ed545f`, after the user's English review (the "How we rank this list" titles and the bold lines; 13,067 and 13,711 bytes), with the index (48,746); version 1798639926-00da, all three verified. The five pages that show a list were re-captured again the same day at `7e17ce70`, when "How we rank this list:" became a bold label on every ranked list and left the two titles (Start Here Wizard 14,004 / All Schools Shown 16,266 / Topic With No List 14,244 / Top-Ranked Colleges 13,083 / NC Public Universities 13,710 bytes; CSS unchanged), with the index (48,746); version 1798640295-8108, all six verified. The same five pages were re-captured once more at `18ebb63f`, after the review of the list descriptions (14,209 / 16,325 / 14,435 / 13,202 / 13,721 bytes; CSS unchanged), with the index (48,746); version 1798640878-97de, all six verified. Order re-captured at `e81cdbb3` (its help sentence, 15,338 bytes) and NC Public Universities at `eb5a525b` ("Top" in its title and tab, 13,737 bytes), with the index (48,746); version 1798641315-dbfb, all three verified. Order once more at `248744c5` (the labels above and below its list, 15,350 bytes), with the index (48,746); version 1798641614-9b3c, both verified. NC Public Universities once more at `6d315479` (its first sentence says the five fall terms are combined, 13,751 bytes), with the index (48,746); version 1798642575-b3d8, both verified |
| Start Here Wizard, Start Here Wizard - All Schools Shown, Start Here Wizard - Topic With No List, `app-css/app-3.css`, `As Built - Index.md` | 2026-12-30 (plan `startshowmore`): the three pages drawn first, the two new ones added to `project/compat.json` (versions 1798634343-9ab4 and 1798635260-182f), then replaced by captures of the built app at `b1c39373`, after review pass 1 (13,942 / 16,245 / 14,207 bytes; `app-3.css` 57,945). The other three CSS chunks did not change. The index page (47,613 bytes) lists both new pages; version 1798635478-add2, all 5 files verified byte for byte |
| Start Here Wizard, Start Here Wizard - Intro, Start Here Wizard - Question, Start Here Wizard - Order, Start Here Wizard - No School Fits, Home, `app-css/` | new 2026-12-29 (plan `startherewizard`): an interactive prototype designed first and approved by the user, the NEW tab on the banner added to it while building (version 1798599573-59b6), then kept at `archive/2026-12 pre-startherewizard/` and replaced by five captures of the built pages at `b6f7a8f8` (13,774 / 7,748 / 9,772 / 15,309 / 9,721 bytes), with Home (21,398, the banner) and the four CSS chunks (`CSS_CHUNK_MAX` raised to 56 KB); version 1798599987-a441, all 13 files verified byte for byte. Re-captured the same day at `20aca39d`, after four review passes (13,822 / 7,699 / 9,723 / 15,260 / 9,672 bytes, Home 21,349, `app-3.css` and `app-4.css`), which also took out a link to a fifth CSS chunk that does not exist; version 1798602013-9ad6, all 9 files verified byte for byte. Home (21,445), `app-3.css` and `app-4.css` re-captured again that day at `201fcb1b` for the banner's BETA tab, drawn in the Home file first; version 1798602251-ccd6, all 4 files verified byte for byte |
| Home, Compare Schools, Admissions Checklist, Providence Day School | captured, replaced (archive copies in `archive/2026-11 pre-designsync/`) |
| Summer Schedule Builder Card - Charlotte Latin, Compare Schools - Summer Programs, Summer Programs Section | new 2026-12-21 (plan `charlottelatinschedulebuilder`): the card page designed first (half-year age chips, After Care in two tiers, the Super Care note, Camp Victor's lunch included, lunch bought for a morning + afternoon week, the lone-morning lunch line, the Nike Tennis vendor row, the four-day Session 3, the print sheet; version 1797824590-186d) and approved by the user, then replaced by a capture of the built card at `a854c97c` (38,333 bytes); Compare Schools - Summer Programs (Latin's 240 listings and 2027 notes; 54,902 bytes) and Summer Programs Section (Latin's 2027 Camp Catalog; 46,152 bytes) re-captured at `a854c97c`; all verified byte for byte (artifact version 1797843142-4a68), with `As Built - Index.md`'s row and refresh note (1797843172-6c7e). No CSS changed. The other three builder cards re-captured and unchanged but for the commit line, so not republished; the Phone View page needs no re-assembly (the 720px block did not change) |
| Summer Schedule Builder Card - Phone View, Summer Schedule Builder Card, Summer Schedule Builder Card - Ages and Lunch Options, Summer Schedule Builder Card - Cannon, Summer Programs Section | new 2026-12-20 (plan `pickermobile`): the Phone View page designed first with two layouts for the picker below 720px; the user chose A · Facts line; then the four other pages re-captured from `4b75c8ca` (36,471 / 22,134 / 43,735 with `--cap 49152` / 46,075 bytes) with `app-css/app-3.css` (45,529) and `app-4.css` (39,949) for the row-block rules, and the Phone View page assembled as built from those captures and the shipped rules (21,419 bytes); all seven verified byte for byte (artifact version 1797793983-e1bd); added to `compat.json` (1797793154-ec6a); `As Built - Index.md` gained a refresh note (1797794043-539e); after review pass 1 (right-to-left block alignment, an isolated column label) `app-css/app-3.css` (45,567) and the Phone View page (21,483) were re-written from `4f8296e7` and verified (1797794727-2270); the other four pages' markup did not change |
| Summer Schedule Builder Card, Summer Schedule Builder Card - Ages and Lunch Options, Summer Schedule Builder Card - Cannon, Summer Programs Section | designed 2026-12-20 (plan `othersessions`): the also-offered mark drawn first as repeat arrows, which the user rejected, then as four options side by side; the user chose the `+N` count badge, drawn on the Providence Day and Ages pages with the category tag in the week blocks; then all four re-captured from the built app at `e87fe56d` after review pass 3 (35,239 / 21,924 / 41,795 with `--cap 49152` / 45,811 bytes) with `app-css/app-3.css` (44,985) and `app-4.css` (38,351) for the `su-sb-also` and `su-sb-block-tag` rules; all six verified byte for byte (artifact version 1797787870-f365); `As Built - Index.md` gained a refresh note (1797787998-b5af) |
| Summer Schedule Builder Card - Ages and Lunch Options | new 2026-12-20 (plan `buildershape`): designed first and approved by the user, then replaced by a capture of the built dev harness (`/__dev/summer-builder/?fixture=age&demo=1`) at `e62ea3db`, re-captured at `b3df3451` after review pass 1 (21,104 bytes), verified byte for byte; added to `compat.json`. Summer Schedule Builder Card (Providence Day) re-captured at `e62ea3db` and unchanged but for its commit line, so not republished |
| Summer Schedule Builder Card - Cannon | new 2026-12-20 (plan `cannonschedulebuilder`): designed first with the printed plan's neutral registration line and approved by the user, then replaced by a capture of Cannon's built card at `24ec93e5` (39,547 bytes) and re-captured at `9f9922cb` after review pass 1 and at `f253d2f1` after pass 2 (39,597 bytes), verified byte for byte; Compare Schools - Summer Programs re-captured at `9f9922cb` (Cannon's `summer-camps` 263, its sample note gone; 54,814 bytes), verified; added to `compat.json` (artifact version 1797776395-c584) and to `As Built - Index.md` with a refresh note (version 1797777483-9fb8). Summer Schedule Builder Card (Providence Day) re-captured and unchanged but for its capture date, so not republished |
| Summer Schedule Builder Card - Charlotte Christian, Compare Schools - Summer Programs, Home | new 2026-12-20 (plan `charlottechristianschedulebuilder`): the card page designed first (the JK chip, a morning + afternoon week with the bridge-care chip and note, both care blocks at $100 with no Complete Care note, a girls-only note, the After Care gap, the registration line "Rises to $45 after May 18", the print sheet; version 1797800480-edbf) and approved by the user, then replaced by a capture of the built card at `05b4f97a` (33,240 bytes); Compare Schools - Summer Programs (Charlotte Christian's `summer-camps` 144 and `summer-ages` JK–Grade 11; 54,814 bytes) and Home (608 source documents; 19,764 bytes) re-captured at `05b4f97a`, and Compare again at `1974f2e3` after review pass 1 named Charlotte Christian as 2027 in two row notes (54,874 bytes, artifact version 1797806053-c62e); `app-css/app-3.css` and `app-4.css` re-written for `.su-sb-est-cond` / `.su-sbp-cond`; all verified byte for byte (artifact version 1797803943-ec10), with `As Built - Index.md`'s row and refresh note. Summer Schedule Builder Card (Providence Day) and `- Cannon` re-captured and unchanged but for the commit line, so not republished |
| Summer Programs Section, Summer Schedule Builder Card, Compare Schools - Summer Programs, Providence Day School, Home | re-captured 2026-12-20 (plan `schedulebuilder`, after its review fixes): the card (the built card, opening empty; the prototype kept at `archive/2026-12 pre-schedulebuilder/`, in `compat.json`) and Compare Schools - Summer Programs (Providence Day's 2027 cells) at `e6181474`; the section (2027 catalog, three cards), Providence Day School (the new card header, cards closed; 97,882 bytes, the new largest verified write) and Home (607 source documents) at `1817c795`; `app-css/app-3.css` and `app-4.css` re-written for the `su-sb-` rules; all verified byte for byte; `As Built - Index.md` gained the rows and a refresh note |
| Home, Providence Day School | re-captured 2026-12-16 at `129bb493` (plan `addschoolglancepd`, after Phase 2): Home shows Providence Day at 13 research areas and 596 source documents (19,763 bytes); the Providence Day page, cards closed, now holds the School at a Glance section (97,279 bytes, the new largest verified write); both verified byte for byte. `app-css/` unchanged (all four chunk hashes match); `As Built - Index.md` gained a refresh note |
| Home | re-captured 2026-12-16 at `b97b177f` (plan `addschoolglancecc`, after Phase 2): Home shows Charlotte Christian at 13 research areas and 597 source documents (19,763 bytes), verified byte for byte. `app-css/` unchanged (all four chunk hashes match); no Glance page changes (Charlotte Christian uses only existing shapes, and the project has no Charlotte Christian page); `As Built - Index.md` gained a refresh note |
| Home, `app-css/app-1.css` | re-captured 2026-12-16 at `8c00b9c7` (plan `addschoolglancecannon`, after Phase 2): Home shows Cannon at 12 research areas and 598 source documents (19,763 bytes); `app-1.css` re-written because it was one rule behind the app (`table.compare-pin-table`, from #590), chunks 2–4 identical; both verified byte for byte. No Glance page changes (Cannon uses only existing shapes, and the project has no Cannon school page); `As Built - Index.md` gained a refresh note |
| Home | re-captured 2026-12-17 at `fa5df8f7` (plan `addschoolglancecchs`, after Phase 2): Home shows Charlotte Catholic at 11 research areas and 600 source documents (19,763 bytes), verified byte for byte. `app-css/` unchanged (all four chunk hashes match); no Glance page changes (Charlotte Catholic uses only existing shapes, and the project has no Charlotte Catholic school page); `As Built - Index.md` gained a refresh note |
| Home | re-captured 2026-12-22 at `64e63d32` (plan `addschoolglancecm`, after Phase 2): Home shows Carmel Christian at 12 research areas and 609 source documents (19,764 bytes), verified byte for byte. `app-css/` unchanged (all four chunk hashes match); no Glance page changes (Carmel Christian uses only existing shapes, and the project has no Carmel Christian school page); `As Built - Index.md` gained a refresh note |
| International Travel, Learning Support, Clubs, Arts, Sports, College Support, High School Placement, After School, Financial Aid & Tuition | captured, replaced (archive copies in `archive/2026-11 pre-designsync/`) |
| School Page (K-8), Shared Components, Admissions Section, Course Offerings Section, Summer Programs Section | captured, new |
| Sports Compare Matrix, Depth Chips Redesign, Academic Clubs Expand Options, Club Catalog Expand Options, Podcast Deep Dive Options | decision records, untouched |
| Charlotte Prep Course Offerings, High School Placement Class Video, More Schools Row | spec records, untouched |
| Canvas | empty, untouched |
| Transportation & Carpool Section, Home | designed 2026-12-23 and approved, then replaced 2026-12-24 by a capture of Country Day's built English section at `32d952f3` (plan `transportccd`; 30,069 bytes, unfolded; its `compat.json` page entry already existed); Home shows 16 areas, 615 source documents and Charlotte Country Day at 14 research areas (19,764 bytes); both verified byte for byte (artifact version `1798112266-4008`). `app-css/` unchanged (all four chunk hashes match); `As Built - Index.md` gained a row and a refresh note |
| Transportation & Carpool Section, Transportation & Carpool Section - Cannon, Home | re-captured 2026-12-24 at `afba6aab` (plan `transportcannon`, English phase): the outlined stop pills drawn on Country Day's page the same day are now the built ones (32,966 bytes); Cannon's page is new (26,234 bytes, unfolded; re-captured at `97aed272` after the review, with 15 questions, 26,439 bytes) and replaced the approved `… - Proposal - Cannon` page, which was removed, with its `compat.json` entry renamed; Home shows Cannon at 14 research areas and 616 source documents (19,764 bytes); all verified byte for byte (artifact versions `1798119923-8099` and `1798121086-a4c8`). `app-css/app-4.css` re-written (40,027 → 40,547 bytes) for the `tr-*` rules; chunks 1–3 unchanged; `As Built - Index.md` gained a row and a refresh note |
| Transportation & Carpool Section, Transportation & Carpool Section - Route States, `app-css/app-4.css` | the stop grid and route lines were designed on the section page and approved 2026-12-25 (plan `routelines`), then replaced the same day by a capture of the built English section at `4104f716` with `--fit` (58,068 bytes, all three layouts, unfolded). Compared with the proposal at 1280, 800 and 390px light and 1280px dark: the same 269 or 243 visible texts, none moved; the picker is static, and five lines on other cards carry the wording `main` already had. Route States is new and drawn by hand (26,028 bytes; `compat.json` gained its entry). `app-4.css` was rewritten (44,734 bytes, with the Phase 2 stop-name font rule), chunks 1–3 identical; all verified byte for byte. `As Built - Index.md` gained a row and a refresh note |
| Home, Providence Day School, After School Section Redesign | re-captured 2026-12-25 at `1c69873e` (plan `transportpd`, English phase): Home shows Providence Day at 14 research areas and 617 source documents (19,771 bytes); the Providence Day page, cards closed, holds the Transportation & Carpool section (103,656 bytes, the largest verified write so far, past the capture script's warning line, which is a warning and not a limit); After School had not been captured since 2026-11-22, so it also catches up on the wording changes since, with Charlotte Latin's stat strip appended (37,978 bytes). No new page: Cannon's page already shows the area-row layout. `app-css/` unchanged (all four chunk hashes match); `As Built - Index.md` gained a refresh note; all verified byte for byte (artifact version `1798224465-b1cd`) |
| Transportation & Carpool Section - Providence Day, Providence Day School, `app-css/` | captured 2026-12-25 at `c3eebad2` (plan `daychart`): the first page is new (36,752 bytes, unfolded; `compat.json` gained its entry) and holds the built Day chart. Compared with Option B on `Pickup Areas Visual Options` at 1280 and 390px light and 1280px dark: the same 65 visible texts, fonts and colors; the differences are listed in the plan. The school page (cards closed, 103,656 bytes) moved only its commit line. All four chunks were rewritten at the 48 KB limit (49,646, 49,729, 49,594 and 35,461 bytes) and reassemble to the built stylesheet. `Home` was captured and is unchanged, so it was not republished. `As Built - Index.md` gained a row and a refresh note; all verified byte for byte (artifact version `1798229624-16df`) |
| Transportation & Carpool Section - Cannon, Home, `app-css/app-4.css` | re-captured 2026-12-25 at `9658fb62` (plan `servicemap`): the Cannon page holds both layouts of the routes card through `--fit`, the service-area map with its list and the list alone (36,773 bytes, unfolded). The page's visible text equals the live card's at 1280 and 390px, except the NEW tab, which a capture never carries. Compared with `Service Area Map Draft`: the same text at 390px, and at 1280px the differences listed in the plan. Home shows 618 source documents (19,771 bytes). `app-4.css` gained the `sa-*` rules (37,361 bytes); chunks 1 to 3 are unchanged. `As Built - Index.md` gained a refresh note; all verified byte for byte (artifact version `1798234981-2530`) |
| Transportation & Carpool Section - Charlotte Latin, Home, `app-css/app-4.css` | captured 2026-12-25 at `1aa9b78a` (plan `transportlatin`, English phase): the Charlotte Latin page is new (79,801 bytes, unfolded) and holds both layouts of the routes card through `--fit`, the departure board and one block per stop. It replaced the approved `… - Proposal - Charlotte Latin` page, which was removed, and its `compat.json` entry was renamed. The page's visible text equals the live card's at 1280px in light and dark and at 390px, except the NEW tab. The differences from the proposal are listed in the plan. Home shows Charlotte Latin at 13 research areas and 619 source documents (19,771 bytes). `app-4.css` gained the `dp-*` rules (44,842 bytes); chunks 1 to 3 are unchanged. `As Built - Index.md` gained a row and a refresh note; all verified byte for byte (artifact version `1798245530-37bb`). **2026-12-26, Phase 2:** `app-4.css` was updated again (45,368 bytes, verified byte for byte, artifact version `1798251919-f7b7`) for the AM and PM codes that sit above the band in bn, te, hi, fa and ar; the English pages are unchanged, so none was re-captured |
| Transportation & Carpool Section (Country Day, Cannon, Providence Day, Charlotte Latin), School at a Glance Section (Country Day, Charlotte Latin), Learning Support Section Redesign, Faith & Spiritual Life Section - Covenant Day, - Carmel Christian, `app-css/app-4.css` | re-captured 2026-12-25 at `16ffd94e` (cell title underlines): every title in a row of the shared cell grid (`.ls-grid-eligibility`) takes the same height, so the underlines line up when one wraps. Approved on the page `Cell Title Underlines - Proposal`, which was then removed with its `compat.json` entry. **Every page holding these cells must be re-captured together with `app-4.css`:** the rule needs the `ls-cell-body` wrapper, and without it the figure draws over the text. The four Transportation pages changed only in that wrapper; the other five also picked up wording merged since their last capture. `app-4.css` is 45,723 bytes; chunks 1 to 3 are unchanged. `As Built - Index.md` gained a refresh note; all twelve files verified byte for byte (artifact version `1798254955-4a2b`) |
| Transportation & Carpool Section, Home | re-captured 2026-12-26 at `6b31cbbd` (plan `transportcatholic`, English phase): Charlotte Catholic is the fifth school and uses the route lines already on the section page, at every width (18 and 19 stop columns, and the grid holds 10), so it has no page of its own. The section page changed only in its capture stamp (58,580 bytes); Home shows Charlotte Catholic at 13 research areas and 620 source documents (19,771 bytes). Both verified byte for byte. `app-css/` unchanged (all four chunk hashes match) |
| Transportation & Carpool Section, Home | re-captured 2026-12-26 at `d3d81705` (plan `transportgaston`, English phase): Gaston Day is the sixth school and uses the stop grid and route lines already on the section page, so it has no page of its own. The section page changed only in its capture stamp (58,580 bytes); Home shows Gaston Day at 12 research areas and 621 source documents (19,771 bytes). Both verified byte for byte (artifact version `1798336922-5885`). `app-css/` untouched: no CSS changed |
| Home, Compare Schools, Compare Schools - Sports, - Faith & Spiritual Life, - Learning Support, - Admissions, - Financial Aid & Tuition, - Summer Programs, - After School, Transportation & Carpool Section, Providence Day School, School Page (K-8), Shared Components | re-captured 2026-12-27 at `4fa25106` (`main`, plan `add-southlake-christian` and its follow-ups): SouthLake Christian Academy is the 14th school. Home shows 14 schools, 640 source documents and SouthLake at 14 research areas (20,268 bytes); each Compare page gains its column; the three school-page files gain it in More Schools. The spliced NC admit-rate block on Compare Schools was rebuilt with twelve columns (77,761 bytes). Providence Day School is 104,104 bytes, the largest verified write so far. All thirteen, and `As Built - Index.md` with its refresh note, verified byte for byte (artifact version `1798416434-96f8`). SouthLake uses only shapes already drawn (route lines at every width), so it has no page of its own. `app-css/` unchanged (all four chunk hashes match) |
| Home, Providence Day School, School Page (K-8) | re-captured 2026-12-31 at `02a645ba` (Read Reviews no longer counts as a research area): Home shows 15 areas, 10 to 13 per school (21,445 bytes); Providence Day School shows 13 (104,291 bytes, the largest verified write so far) and School Page (K-8) shows 10 (60,051 bytes). The two school pages also pick up the `rtl-flip` arrow class from #688. `app-css/` unchanged (all four chunk hashes match); `As Built - Index.md` gained a refresh note; all verified byte for byte (artifact version `1798764297-cae3`) |
| Providence Day School, School Page (K-8), `app-css/app-1.css` to `app-3.css` | designed on Providence Day School, then built and re-captured 2026-12-31 at `a384ccff`: the side contents list closes the research areas with a line and puts Read Reviews below it, with its icon, and the chip row's Read Reviews gains the icon (104,822 bytes, the largest verified write so far, and 60,582 bytes). All four `app-css/` chunks were re-written again at `98ae145c`, after the user's review, for the list's spacing and its fit to the window (57,964, 58,037, 57,828 and 40,982 bytes); `As Built - Index.md` gained a refresh note; all verified byte for byte |
| `app-css/app-1.css` | re-written 2026-12-27 from `804a7d80` (`main`, PR #675): a Welcome Video that is a file, not a YouTube or Vimeo page, now shows a player that waits for the play button, and `.welcome-embed video` sizes it like the frame it replaced (49,667 bytes). Checked against the built file by sha256 (artifact version `1798418594-6192`). No page shows such a video, so no page was re-captured |
| Sports Section Redesign, `app-css/app-2.css` | designed on the page first, then re-captured 2026-12-27 at `489c8e8b`: the Wells Fargo Cup card's line above "Sports that count" reads "**Highlighted:** sports where Providence Day won a state title or finished second", its first word in the highlighted sports' blue, bold (`.cup-key-word`). User, 2026-12-27; it replaced "Outlined: … main point sources". The page (80,349 bytes) had last been captured 2026-12-06, so it also catches up on the wording and records merged since. The two extra-card labels and the hand-spliced roster rows were carried over. `app-2.css` is 49,784 bytes; the other chunks are unchanged. `As Built - Index.md` gained a refresh note; all verified byte for byte (artifact version `1798419848-4a5d`) |
| Sports Section Redesign | designed on the page first, then re-captured 2027-01-02 at `1ba3e8f9` (plan `consistency11`): the Wells Fargo Cup line reads "sports where Providence Day won a state title, or finished second more than once, from 2020–21 to 2025–26", sixteen sports are on the Cup list and eight rows join the Winning Record (81,098 bytes). Both lists are now long enough for the capture to trim them. The two extra-card labels and the hand-spliced roster rows were carried over. `app-css/` unchanged (all four chunk hashes match); `As Built - Index.md` gained a refresh note; both verified byte for byte (artifact version `1798905915-e9bf`) |
| Read Reviews Section | captured, replaced 2026-11-25 (plan `readreviews`; the planning mock is gone) |
| Faith & Spiritual Life Section | captured, replaced 2026-11-26 (plan `faithlife`, English phase; the planning mock is gone); re-captured from Hickory Grove 2026-11-26 (plan `hgfaithlife`) |
| Faith & Spiritual Life Section - Covenant Day | new 2026-11-27 (plan `cdfaithlife`): designed first with the reworded belief-list heading, then re-captured from the built app at `aad0553a` and verified byte for byte; designed again for the staff email arrow, re-captured at `866dc3c4` |
| Faith & Spiritual Life Section - Carmel Christian | new 2026-11-28 (plan `cmfaithlife`): designed first for the Sponsoring Church card, before the build; re-captured from the built app in that plan's Phase 2 |
| Compare Schools - Faith & Spiritual Life | new 2026-11-30 (plan `faithcompare`): designed first, then given the dashed NOT STATED chip at the English review; re-captured from the built app at `d55507de` with Home and the three Faith & Spiritual Life section files (the section header's Compare button), and `app-css/` chunks 2–4 for the `.mark-gap` rule |
| Compare Schools - Learning Support | designed 2026-12-07 (plan `lscompare`), then re-captured from the built app at `261c6a46` after Phase 2 (40,702 bytes; all sixteen rows and six group headings, nothing folded), with Home (the Learning Support cell) and Learning Support Section Redesign (the section header's Compare button); all three verified byte for byte; `app-css/` chunks unchanged; designed again 2026-12-19 (plan `lsentrance`: the Entrance testing row reads Part of admissions / the ADMISSIONS chip and its legend line) and re-captured at `f40f57f3`, verified byte for byte |
| Compare Schools - Admissions | designed 2026-12-08 (plan `admissionscompare`), then re-captured from the built app at `67712037` after Phase 2 (77,850 bytes; all nineteen rows and five group headings, nothing folded), with Home (Admissions second in the grid); both verified byte for byte; `app-css/` chunks unchanged · Home re-captured the same day from `c946a0ce`, once Admissions opened on the six default schools like College Support (user) |
| Compare Schools - Financial Aid & Tuition, Compare Schools - Summer Programs, Compare Schools - After School | new 2026-12-06 (plan `k8compare`): designed first on captures of `92ca09d6` with the Trinity Episcopal and Charlotte Prep columns, the "Ends at grade 8" / "Starts at grade 9" cell and its footnote drawn in (the user accepted the look), then re-captured from the built app at `cd51b5ba` with every school selected, unfolded (`--cap 200000`), verified byte for byte; Compare Schools - Summer Programs re-captured 2026-12-20 at `e6181474` (plan `schedulebuilder`) and at `9f9922cb` (plan `cannonschedulebuilder`), and at `05b4f97a` and `1974f2e3` (plan `charlottechristianschedulebuilder`) |
| School Page (K-8) | designed 2026-12-06 (plan `k8compare`) with the Compare buttons and stat tiles on After School, Summer Programs and Financial Aid & Tuition, then re-captured from the built app at `cd51b5ba` (53,931 bytes), verified byte for byte; `app-css/` chunks 2–4 re-written the same day for `.mark-span-na` |
| School at a Glance Section - Charlotte Latin | added 2026-12-15 (plan `addschoolglancelatin`): a school variant page. The linked grid-cell title (Latin's "Vision2020 campaign", and the "Vision2020 ends" entry) was drawn on it first, from a capture at `67e2423c`, then built and re-captured at `06b92d16` (35,774 bytes, unfolded), with its `compat.json` page entry; verified byte for byte. After Phase 2, *Home* was re-captured at `00cc6293` (Charlotte Latin 12 research areas, 595 source documents) and verified byte for byte; both Glance pages re-captured byte-identical, so they were not re-written; `As Built - Index.md` gained this page's row and a refresh note. |
| Home, School Page (K-8) | re-captured 2026-12-23 at `876130aa` (plan `addschoolglanceprep`, after Phase 2): Home shows Charlotte Prep at 11 research areas and 613 source documents (19,764 bytes); the School Page (K-8), cards closed, now holds Charlotte Prep's School at a Glance section (59,537 bytes); both verified byte for byte (artifact version `1798069221-4ab6`). `app-css/` unchanged (no CSS change). The *School at a Glance Section* page is captured from Country Day and unchanged |
| School at a Glance Section | re-captured 2026-12-23 at `1fb0b948` (38,627 bytes, plan `ccdnetassets`): Country Day's finances card gains the Net assets cell ($238,926,943, from its 2026 Form 990), second after Endowment, an existing cell shape; verified byte for byte. `app-css/` unchanged (no CSS change). Earlier: re-captured 2026-12-15 at `06b92d16` (38,069 bytes, plan `addschoolglancelatin`): Country Day's "Annual report" cell removed (user); verified byte for byte. Earlier: designed 2026-12-14 (plan `addschoolglanceccd`) and approved; the scroll boxes, two-up closed layout and shorter scroll windows designed at the English review; re-captured from the built app at `329a8dc5` (41,644 bytes, unfolded), with Home (15 areas); `app-css/` re-written as four 44 KB chunks; all verified byte for byte. Providence Day School and School Page (K-8) unchanged: neither school holds the area. Designed again and re-captured at `13476c7e` (41,973 bytes): the first card retitled Students & Campus and the NOT STATED legend in every card with a gap; re-captured after the review at `7fb3f316` (41,989 bytes); the section lead removed (user, 2026-12-15), edited out of the page first, then re-captured at `e5acdc5f` (41,602 bytes) and verified byte for byte; the same day (plan-free review session, user 2026-12-15) drawn again without Families Who Stay and Ask the School, with the alumni tile and the linked Bold Visionary Plan, then re-captured at `36139407` (38,903 bytes, five cards) with `app-css/app-4.css` (21,454 bytes, adds `.sg-entry-link`), both verified byte for byte |
| Learning Support Section Redesign | designed 2026-12-14 (plan `addschoolglanceccd`, user request): a legend on the Therapy & Related Services card for the codes its chips use; re-captured from the built app at `13476c7e` (33,409 bytes), verified byte for byte; designed again for the Services at a Glance legend (the codes its rows use, REQUIRED included) and re-captured at `7fb3f316` (33,519 bytes); designed again 2026-12-19 (plan `lsentrance`: the Entrance testing row reads Part of admissions / the ADMISSIONS chip and its legend line) and re-captured at `f40f57f3`, verified byte for byte |
| Admissions Section - Covenant Day | new 2026-11-27 (plan `cdfaithlife`): designed first for the contact email links, re-captured at `9a256fde`, verified byte for byte |
| `app-css/app-4.css` | re-written 2026-11-27 (36,652 → 37,172 bytes) for the email-link rules, verified byte for byte; chunks 1–3 unchanged |

All captured files: `main` at `ff5ab214`, captured 2026-11-20.

**Plan `allcommits` (2026-11-23): two approved UX changes, designed here first.** A new file,
*Compare Schools - Sports*, mocked the College commits (all levels) row and the AT LEAST tip
heading, and *Sports Section Redesign* mocked JUCO and Other roster rows and, after the user
asked for it mid-build, the newest-class-first roster order. Both files were then
re-captured from commit `7511268d` (after the adversarial review) and verified byte for
byte: Compare Schools - Sports (72,010 bytes) and Sports Section Redesign (79,839 bytes).

**Plan `readreviews` (2026-11-25): a new research area, designed here first.** *Read Reviews
Section* was mocked at planning (Options A and B; the user chose A, the school-colored name
plate). After Phase 2 it was re-captured from commit `9ad7239f` with `--area read-reviews`
(7,535 bytes; the Google map iframe is a labelled box), and *Providence Day School*
(87,704 bytes) and *School Page (K-8)* (42,888 bytes) were re-captured too, since both gain
the area and its side-rail entry. `app-css/app-4.css` was re-written (33,945 → 36,281 bytes):
the stylesheet's new `.review-*` rules sit at its end, and `app-1.css` to `app-3.css` were
checked byte-identical to the project's copies first, so no other file's styling moved.
All four writes verified byte for byte, and Providence Day at **87,704 bytes is now the
largest write proven** (the capture still warns above 83,159). The same three files were then
re-captured from `fd22a339` (main after PR #527) once the capture script learned to label a
Google Maps iframe "Embedded map (…) — loads in the app" instead of the generic "Embedded
player (…) — plays in the app"; video embeds keep the player label. Only the commit and that
label changed (7,532 / 87,701 / 42,885 bytes), each verified byte for byte again. One
lesson: a section capture is unstyled in the project until the `app-css` chunk holding its
rules is written, so write the CSS first next time.

**Read Reviews follow-up (2026-11-25): designed here first, then built.** At the user's
request, each box's subheading now says who wrote its reviews ("Reviews from parents and
students" / "Reviews from parents"), SchoolDigger's link reads "Read reviews on
SchoolDigger" like the others, and the lead runs the full section width (`.reviews-lead`
lost its `max-width: 72ch`). *Read Reviews Section* was first patched as a mock (a labelled
`PROPOSED` style block and band note) and verified; after the build, it, *Providence Day
School* and *School Page (K-8)* were re-captured from `25074406` and `app-css/app-4.css` was
re-written (36,266 bytes; `app-1.css` to `app-3.css` unchanged), each verified byte for byte.

**Read Reviews box order (2026-11-25): Niche first, designed here first.** *Read Reviews
Section* was patched as a mock (the boxes reordered, a `Proposed` band note) and verified;
after the build, it, *Providence Day School* and *School Page (K-8)* were re-captured from
`7bec6bae` (the stylesheet did not change) and verified byte for byte.

**Plan `faithlife` (2026-11-26): a new research area, designed here first.** *Faith &
Spiritual Life Section* was drawn as a mock at planning (design v2, ten cards, Charlotte
Christian's data). After the English build and its adversarial review it was re-captured
from branch commit `81748e40` (42,865 bytes) and `app-css/app-4.css` was re-written
(36,429 bytes, the two new `fl-` rules; `app-1.css` to `app-3.css` kept their sizes and
were not re-written). Both were verified byte for byte. The capture trims the ten-article
statement of faith and the ten questions to their first six; the app shows all ten. Neither
school-page capture changed, because Providence Day and Charlotte Prep do not hold the
area. It was re-captured again from `e0bd378b` (42,867 bytes, verified byte for byte) after
the third review pass and the choice of a light-blue second accent (`#60a5fa`). Re-capture
once more if Phase 2 or the English review changes the section.

**Plan `hgfaithlife` (2026-11-26): two new Beliefs blocks, designed here first.** A
Hickory Grove view of What the School Believes (the `tenets` list with a gold rule, the
`outcomes` cells) was added to *Faith & Spiritual Life Section* after Charlotte Christian's
Beliefs card and approved by the user. After the English build the file was copied to
`archive/2026-11 pre-hgfaithlife/Faith & Spiritual Life Section (Charlotte Christian +
Hickory Grove design).dc.html`, then re-captured from Hickory Grove at branch commit
`ae07be00` (37,559 bytes, 9 cards, verified byte for byte). `app-css/app-4.css` was
re-written (36,429 → 36,652 bytes, the three new `fl-` rules; `app-1.css` to `app-3.css`
were byte-identical and not re-written). Charlotte Christian's statement-of-faith list and
Retreats card now live only in the archive copy.

**Drift closed 2026-11-27 (plan `hgfaithlife` Phase 2):** *Home* had been captured on
2026-11-20, before Read Reviews and Faith & Spiritual Life, so its research-area counts
were behind the app. It was re-captured from branch commit `a99df2f7` (18,732 bytes,
verified byte for byte): 14 research areas, 574 source documents, and 12 areas each for
Charlotte Christian and Hickory Grove. `app-css/` was unchanged and not re-written. The
Home capture needed `--card-links off`, since the page has no cards; the command below
carries it (off is the default since plan `designmove`).

**Drift closed again 2026-11-27 (plan `cdfaithlife` Phase 2):** Covenant Day gained Faith &
Spiritual Life, so *Home* was re-captured from branch commit `b0bd3adb` once the section's
translations landed (18,732 bytes, verified byte for byte): Covenant Day now counts 11 research
areas and the site 576 source documents. `app-css/` matched the build and was not re-written.
`As Built - Index.md` gained rows for the two new Covenant Day files and a refresh note.

**Drift closed again 2026-11-29 (plan `cchsfaithlife` Phase 2):** Charlotte Catholic gained
Faith & Spiritual Life (ten cards, no What the School Believes), so *Home* was re-captured from
branch commit `2f90ba9a` once the section's translations landed (18,734 bytes, verified byte
for byte): Charlotte Catholic now counts 10 research areas and the site 580 source documents.
No CSS or component changed on the branch, so `app-css/` was not re-written, and the three
Faith & Spiritual Life section files were not re-captured. `As Built - Index.md` gained a
refresh note, and its Carmel row now says Sponsoring Church was "first held by Carmel".

**Drift closed again 2026-11-30 (plan `tesfaithlife` Phase 2):** Trinity Episcopal gained
Faith & Spiritual Life (ten cards, no Sponsoring Church, no belief statement), so *Home* was
re-captured from branch commit `7de13800` once the section's translations landed (18,734 bytes,
verified byte for byte): Trinity Episcopal now counts 11 research areas and the site 582 source
documents. No CSS or component changed on the branch, so `app-css/` was not re-written, and the
three Faith & Spiritual Life section files were not re-captured. `As Built - Index.md` gained a
refresh note.

**Drift closed again 2026-12-03 (plan `ncenrolled` Phase 1):** the NC admit card gained an
Enrolled column, a three-part 5-yr line and an Enrolled note, and the six nc-admit Compare
cells an "Enrolled: N" line and a third tip line. Both files were designed in the project
before the build, then re-captured: *College Support Section Redesign* from `92dd81f6`
(76,370 bytes) and *Compare Schools* from `de39229f` with the spliced nc-admit block
(73,107 bytes), each verified byte for byte. `app-css/` chunks 2–4 were re-written for the
new rules (chunk 1 matched; chunk 4 carries two U+00A0 no-break spaces before `↗` in
`content:` rules, which a copy can silently turn into plain spaces). `As Built - Index.md`
gained a refresh note.

**Drift closed 2026-12-03 (plan `nologos`):** the app no longer shows any school's own logo
(rights not held). Designed first: the crest link and `<img>` were cut from the dossier header
of *Providence Day School*, *School Page (K-8)* and *Shared Components*, and the one school-logo
asset in the project, `public/logos/providence-day.png`, was deleted. The older copies under
`archive/` and `design_handoff_*/` still point at it and now show a broken image; they are
history and were left alone. After the build, all three files were re-captured from branch
commit `e5a65c9a` (87,418 / 42,566 / 29,233 bytes). The four `app-css/` chunks were re-written
too, since the crest rules left the stylesheet and every chunk boundary moved (39,351 / 39,302 /
39,364 / 38,743 bytes). All seven were verified byte for byte.

## Moved to Claude (2026-12-04, plan `designmove`)

The user moved the project into a Claude artifact on 2026-12-04
(<https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd>). The move report in
`project/compat.json` listed **64 pages: 49 ok and 15 partial**, every partial one for
content from other websites the artifact does not load. Ten of the fifteen were current
captured pages, and this plan made them self-contained **in place** with `--localize`
rather than re-capturing them, because a fresh capture would have dropped the hand splices
recorded under *Capture commands* (the Compare nc-admit block, the Sports JUCO/NAIA/Other
rows, relabelled extras, the Clubs footer) and pulled in unrelated app drift:

| Page | Images bundled | Images boxed | Font tags swapped | Card links removed | Bytes |
|---|--:|--:|--:|--:|--:|
| Home | 1 | 0 | 3 | 0 | 19,318 → 19,058 |
| Admissions Checklist | 1 | 0 | 3 | 0 | 10,911 → 10,651 |
| Compare Schools | 1 | 0 | 3 | 0 | 73,107 → 72,847 |
| Compare Schools - Sports | 1 | 0 | 3 | 0 | 72,010 → 71,750 |
| Compare Schools - Faith & Spiritual Life | 1 | 0 | 3 | 0 | 32,569 → 32,309 |
| Providence Day School | 1 | 10 | 3 | 45 | 87,418 → 84,789 |
| School Page (K-8) | 1 | 0 | 3 | 25 | 42,566 → 40,369 |
| Shared Components | 1 | 10 | 3 | 0 | 29,233 → 29,041 |
| Sports Section Redesign | 3 | 0 | 3 | 0 | 79,839 → 79,521 |
| International Travel Section Redesign | 2 | 0 | 3 | 0 | 47,659 → 47,370 |

Also written: `project/fonts/barlow.css` and its six woff2 files (14,680–15,832 bytes each),
and `project/public/travel/charlotte-country-day-{southampton,quebec}-exchange.jpg`. The logo
and the three facility photos were already in the project with the same sha256. A second run
of `--localize` on its own output changed nothing.

**Verified:** all 19 files of the first write matched byte for byte and by listed sha256;
Providence Day School at 88,586 bytes (with card links rewritten to `#page-` links) became the
largest proven write. The browser check then showed the card-header click could not open a
page (see *Card links*), so the two school pages were localized again with the links removed
and re-written (84,788 / 40,369 bytes), and both verified ✓. After the adversarial review,
`--localize` also adds the boxed images to the band's "embed(s) shown as boxes" count, so
*Providence Day School* (12 boxes, 84,789 bytes) and *Shared Components* (11 boxes, 29,041
bytes) were written once more and verified ✓; the other eight were unchanged. In the browser all ten pages
showed the logo, Barlow Condensed headings, the three Sports facility photos and the two
Country Day travel photos, with Providence Day's news thumbnails as dashed labelled boxes. The
artifact's page frame could not be read by the browser's request log, so a scan of the
published files stood in: no `src`, `poster`, `url()` or stylesheet link points off the
project.

**Left alone:** the five other partial pages (a YouTube embed in three archive and handoff
Providence Day copies, the Vimeo player in *High School Placement Class Video*, the logo in the
handoff copies), every other page, `project/compat.json` (its Move report still lists 15
partial pages; it is never updated) and the artifact's sharing, now `owner` only where the old
project was org-wide. Only the user can re-share it, from the artifact page.
