---
name: addschoolglanceccd
title: Build the School at a Glance research area, with Charlotte Country Day first — seven data-driven cards above Latest News, in the table of contents' top group, off Compare, counted in the area floor
status: implemented
phases: 2
created: 2026-12-14
branch: feat/addschoolglanceccd
prs: [582]
---

# School at a Glance research area — Charlotte Country Day first

## Goal

Add **School at a Glance** (slug `school-at-a-glance`), a new research area that answers a
parent's first questions: how big the school is, how big a class is, who teaches, how many
families stay, who accredits and runs it, how it is funded, and where it came from.
Charlotte Country Day is the first school. The section sits **after the Welcome Video and
before Latest News**, and in both tables of contents it joins the top group (Welcome Video →
School at a Glance → Latest News). It is built so that every card's cells, tiles and entries
are **lists in the school's data file**, so later schools can carry more or different data
points with no component change. It works when Country Day's page shows the seven cards in
the approved design's look, with every published figure and a dashed NOT STATED chip for
every gap, and when every build gate, card link and audit stays green.

## Context

**The approved design.** `project/School at a Glance Section.dc.html` in the design project
(Claude artifact slug `61c27c59-5840-4642-8db0-3a225d662262`,
https://claude.ai/artifact/D5AVGBQ3UNbK1AgznrDZcd#page-School-at-a-Glance-Section, version
`1797237095-7ab6` on 2026-12-14). The user approved it on 2026-12-14 ("I love the design"). It is
built entirely from Learning Support classes: `ls-section`, `ls-section-lead`, `stat-strip
ls-stats`, `ls-stat-label`, `ls-stat-note`, `note-card note-card-report note-card-ls
note-card-wide`, `ls-body`, `ls-legend`, `ls-grid ls-grid-eligibility`, `ls-cell`,
`ls-cell-head`, `ls-icon`, `ls-cell-title`, `ls-cell-text`, `ls-entries`, `ls-entry`,
`ls-entry-main`, `ls-entry-title`, `ls-entry-text`, `ls-code` with `data-tone="on" | "ref" |
"ns"`, `ls-questions`, `ls-asof`, `ls-src srcrow` ("Show sources"). It adds two classes,
inline in its `<helmet>` `<style>`:

```css
.sg-fig{font-family:'Barlow Condensed',var(--font-display,sans-serif);font-weight:600;font-size:30px;line-height:1.1;color:var(--brand);margin:2px 0 6px}
.sg-year{min-width:3.4em;text-align:center}
```

The section glyph is a building:
`<path d="M3 21h18"/><path d="M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5"/><path d="M12 9v2"/>`.
Each grid cell carries one of these icons (copy the paths from the design file): users (two
heads), chart (`M4 19V5M4 19h16M8 15l3-4 3 2 5-6`), monitor (rect + stand), map pin,
graduation cap, clock, refresh arrow, globe, bar chart, bank columns, heart, document. The
design's header band is capture chrome, not app UI. It says "Proposed place: … before
Admissions", which is out of date (see Placement below).

**The nearest analogous feature: Faith & Spiritual Life** (plan `faithlife`, the
`.claude/plans/faithlife.md` steps and Implementation notes are worth reading first). It is a
full structured substitution built on the same `ls-*` classes:
- `src/data/faithLife.ts` holds the types, the `FAITH_LIFE_CARDS` registry, `WIDE_FAITH_CARDS`,
  `PROGRAMS`, and an unguarded module-scope `import.meta.glob` overlay loader with
  `loadFaithLifeOverlay` / `faithLifeProgram(slug, lang)`.
- Per-school files live in `src/data/faithLife/<slug>.ts`, with `src/data/faithLife/README.md`.
- `src/components/FaithLife.tsx` holds `FaithLifeLead`, `FaithLifeStatBand` and
  `FaithLifeCardBody`, plus the `VerifyNotes` helper (dev only, through `SHOW_TO_VERIFY` from
  `src/lib/toVerify.ts`), `SourceRow` and `localizeMoneyText`.
- `RULES['faith-spiritual-life']` in `src/lib/metrics.ts` is a catch-all `{ match: /.*/,
  key: 'redesign-research', label: … }`, so the ingested research never slugifies into an
  orphan prose card.

**How the school page renders areas.** `src/pages/SchoolDetail.tsx` (1,991 lines):
- `covered = topicsForSchool(slug)` (manifest order, `TOPIC_ORDER` in `src/lib/metrics.ts`).
- The header chips (~line 799) and the side rail (~line 843) list Welcome Video (`PlayIcon`) and
  Latest News (`NewspaperIcon`) first. The rail then shows the
  `<div className="dossier-nav-label">{tr('school.researchAreas')}</div>` label, then
  `covered.map(...)`.
- In `<main>` (~line 926): `<WelcomeVideo>`, then `<LatestNews>`, then **one long
  `covered.map((t) => { … })` callback (~lines 930–1900) that renders every research area**,
  including the `ls-section` class and colors (~1320), the Lead and stat band (~1446–1466) and
  the card grids (~1836–1890).
- `initialKey` (~line 460) seeds the active TOC entry: welcome → news → `covered[0]`.
- The active highlight is click-driven (deliberately not a scroll-spy). Opening a card sets
  `activeKey` from its section id `topic-<slug>` (~line 692).
- `openFromHash` receives `areas = covered.map(...)` (~line 621).
- The overlay loaders sit in a `Promise.all` whose destructuring has **one leading hole per
  loader** (~line 596, fourteen today). Adding a loader without a hole breaks it, and
  `tsc -b` catches that.
- The per-area "Compare on …" button is already hidden for any `COMPARE_DEFERRED_TOPICS` slug
  (~line 1370).

**Registration points a new structured area touches** (all confirmed):
- `src/lib/metrics.ts`: `TOPIC_ORDER` (line 393) and `RULES`.
- `src/lib/manifest.ts`: `COMPARE_DEFERRED_TOPICS` (line 135, today only `'read-reviews'`).
- `src/components/TopicGlyph.tsx`: `PATHS`, and `TopicGlyph({ slug, size })`.
- `src/lib/head.ts`: `SHORT_TOPIC_NAMES` (line 80, only if `check:seo` fails the 160-char budget).
- `.claude/skills/ingest-source-material/build_docs.py`: `TOPIC_NAMES` (line 28).
- `scripts/i18n_topics.mjs`: `TOPICS`, the single source of truth; never re-declare.
- `scripts/i18n_fields.mjs`: `PATH_OVERRIDES`. Paths are relative to the school object and
  **shared across areas**: `ask.asOf` (prose), `colors.brand` / `colors.gold` (skip) already
  exist and suit this area.
- `scripts/gen_data_schema.mjs`: `STRUCTURED` (line 221), plus §1, §3 and §7.
- `scripts/check_card_link.mjs`: `REGISTRIES` (line 88).
- `scripts/audit_scope.mjs`: `LOADERS` (line 108).
- `scripts/check_consistency.mjs`: `DIRS` (line ~165).
- `scripts/design_capture.mjs`: `AREA_FILES` (line ~886).
- `scripts/coverage_floor.mjs`: `FLOOR_EXCLUDED_AREAS` (line 90); this plan does **not** add
  to it.
- `scripts/data_dependents.json`.
- `scripts/card_link_names.json`, regenerated by `npm run check:cardlink -- --update`.

**Locale catalogs.** Card titles are flat keys inside `cards`
(`"faith-spiritual-life.chapel": "Chapel & Worship"`). Area names are in `topics`. Each
structured area has its own chrome namespace (`learning`, `faith`). `TRANSLATED` in
`src/lib/i18n.ts` is `en` plus `es bn ht te fr fa it hi ar`. `PROSE_TRANSLATED` covers the
same nine.

**The schema generator can import per-school files.** The `*Program.ts`-style area modules
cannot be imported under Node (module-scope `import.meta.glob`), so the generator parses them
as text. Per-school files under `src/data/<dir>/<slug>.ts` hold no glob and import under
Node 24: `scripts/check_faith_compare_rows.mjs` already does
`await import(path.resolve(DIR, file))`.

**Country Day page facts.**
- `src/data/brands.ts`: `color: '#107a43'`, a `welcomeVideoUrl`, and a news source in
  `src/lib/news/sources.ts`.
- Its Learning Support section already uses `colors: { brand: '#00664A', gold: '#FFC757' }`,
  the same pair the design uses.
- College Support already prints the **536** Upper School enrollment
  (`src/data/collegeSupportPrograms/charlotte-country-day.ts:643`) and the **330-acre** farm
  (line 808).
- Financial Aid & Tuition holds the aid totals and the scholarship-endowment ladder
  (`src/data/financialAidReports.ts` ~line 300).

**The research is done and recorded.**
`source-material/school-at-a-glance/charlotte-country-day/Charlotte Country Day - School at a Glance - Official Site Research.md`
was read on 2026-12-14 in Claude in Chrome, plus the school's own 2026–27 School Profile PDF.
It carries every quote with its URL, a *Stated two ways* list, a *Not found* list, LEADs and a
`## Method` with a re-verification. **Build every figure from that record**, not from this plan
alone. This plan only drafts the wording.

## Decisions

- **Module names: `src/data/schoolGlance.ts`, the per-school folder `src/data/schoolGlance/`,
  and `src/components/SchoolGlance.tsx`.** The `/school-at-a-glance` skill's Step 0 detects
  the area by the `src/data/schoolGlance*` glob. Registry `SCHOOL_GLANCE_CARDS`, root type
  `SchoolGlanceProgram`, loader `loadSchoolGlanceOverlay`, accessor `schoolGlanceProgram`,
  i18n dir `schoolGlance`, chrome namespace `glance`.
- **Cards** in registry order, titled as in the design: `size` "Size & Class Size", `faculty`
  "The Faculty", `stay` "Families Who Stay", `governance` "Accreditation & Leadership",
  `finances` "The School’s Finances", `history` "History", `ask` "Ask the School". All seven
  are wide (`note-card-wide`), as in the design. Card links:
  `#school-at-a-glance/size-and-class-size`, `/the-faculty`, `/families-who-stay`,
  `/accreditation-and-leadership`, `/the-schools-finances`, `/history`, `/ask-the-school`.
- **Data model: every card's contents are lists** (standing approval below). Three card shapes:
  - **Grid cards** (`size`, `faculty`, `stay`, `finances`):
    `{ headline, cells: GlanceCell[], note?: GlanceNote, sources, verify? }`.
    A cell is `{ icon: GlanceIcon, title, value?: string, status?: 'notStated', text }`, where
    `value` is a figure authored once and `status: 'notStated'` renders the dashed chip in
    place of the figure. Type it so a cell has exactly one of `value` or
    `status: 'notStated'`.
  - **Entries cards** (`governance`, `history`):
    `{ headline, groups: { heading?: string; entries: GlanceEntry[] }[], note?, sources, verify? }`.
    An entry is `{ chip: { year: string } | { word: GlanceWord }, title, text?, muted? }`.
  - **Ask card**: `{ headline, questions: string[], asOf: string, verify? }`.

  `GlanceIcon` is a closed union of the twelve design icons: `users`, `chart`, `monitor`, `pin`,
  `cap`, `clock`, `refresh`, `globe`, `bars`, `bank`, `heart`, `doc`. `GlanceWord` is
  `accredited | member | head | leader | board | mission | plan | motto | colors | seal`, each
  rendered from chrome `glance.code.<word>`. Write each type as its own plain
  `export type X = { … }` block, never an intersection or a one-line union of object types: the
  generator reads them as text, and faith's `FaithChip` lost its second shape that way.
- **No new visual shape.** Every added data point is an `ls-cell` in a grid or an `ls-entry` in
  a list, both drawn in the design. Two elements come from Learning Support's existing classes
  rather than this design file: the card `note` paragraph (`ls-note`, for the faculty
  distinctions) and the in-card group heading (`ls-h`, for "Heads of School" and the identity
  group in History). The Step 1 design check is therefore a read, not a drawing; Phase 1's
  re-capture records the result in the project.
- **The NOT STATED legend renders once**, at the top of the first card (in registry order) that
  holds a `notStated` cell, as the design shows on Size & Class Size. Its text reuses
  Learning Support's wording through a `glance.legend.notStated` key: "not found on the
  school's site — not the same as not true".
- **Group headings are data, not chrome.** `groups[].heading` is per-school (one school may
  group its history differently), so it is research prose extracted to the overlay, not a
  locale key.
- **Placement** (user, 2026-12-14):
  - On the page, after `<WelcomeVideo>` and before `<LatestNews>`. In both tables of contents
    it sits between them, with `<TopicGlyph slug="school-at-a-glance" size={10 | 13} />`, the
    `chip` / `dossier-nav-welcome` classes and an `is-active` state, above the "Research
    areas" label.
  - It is never listed under that label. The user waived a design drawing for the listing.
  - `TOPIC_ORDER` puts `'school-at-a-glance'` **first**, so `covered` matches the page.
- **Section and colors**: `ls-section` with Country Day's `colors: { brand: '#00664A', gold:
  '#FFC757' }` (as its Learning Support section and the design use).
- **Off Compare in this build** (user, 2026-12-14: "Later, its own plan"). Add the slug to
  `COMPARE_DEFERRED_TOPICS`, which also removes the design's "Compare on School at a Glance"
  button.
- **Counted in the `/add-school` area floor now** (user, 2026-12-14: "Count it now"). Do NOT add
  it to `FLOOR_EXCLUDED_AREAS`. Leave a comment there recording the decision.
- **One enrollment figure, 1,745**: the live About page wins over the school's PDF (1,746), per
  the standing rule (2026-12-06, school PDF vs its live page → live page wins). The difference
  goes in a dev-only `verify` note and an Ask the School question.
- **No figure from another area is restated** except the two Country Day figures College
  Support already prints and that must match: 536 and the 330-acre farm. Register them in
  `scripts/data_dependents.json`.
- **Ingested research folds onto one key**: `RULES['school-at-a-glance'] = [{ match: /.*/,
  key: 'redesign-research', label: 'School at a Glance Research (2026)' }]`, mirroring faith.

## Approvals needed

None outstanding. On record:

- the design (user, 2026-12-14, "I love the design");
- the standing approval to add different or more data points to this area (user, 2026-12-14:
  "you are full in your approval to add different or more data points you want to touch on.
  Don't just confirm to what the design has");
- the placement and the table-of-contents listing, with no new drawing (user, 2026-12-14);
- off Compare for now, counted in the floor (user, 2026-12-14, `/school-at-a-glance` Step 6).

`audit:cardlink` and `audit:pageviews` run **headed**: warn the user before running either
(standing rule: audits run headless; these two are the headed exceptions).

## Source material

- `source-material/school-at-a-glance/charlotte-country-day/Charlotte Country Day - School at a Glance - Official Site Research.md`
  was written during planning (2026-12-14) and is **uncommitted**. `/implement` commits it on
  its branch and ingests it (Step 4).
- Pages it cites:
  - P1 About https://www.charlottecountryday.org/about
  - P2 History https://www.charlottecountryday.org/about/history
  - P3 Heads of School https://www.charlottecountryday.org/about/history/news-details-page-history/~board/general-timeline-board/post/first-head-of-school
  - P4 Leadership https://www.charlottecountryday.org/about/our-leadership
  - P5 Mission https://www.charlottecountryday.org/about/mission-and-values
  - P6 Campuses https://www.charlottecountryday.org/admissions/our-campuses
  - P7 Upper School https://www.charlottecountryday.org/cd-education/upper-school
  - P8 Support https://www.charlottecountryday.org/about/support
  - P9 Endowment https://www.charlottecountryday.org/about/support/endowment-capital
  - P11 DEIB https://www.charlottecountryday.org/about/deib
  - P12 Plan https://www.charlottecountryday.org/about/bold-and-visionary-plan
  - P15 2026–27 Profile https://resources.finalsite.net/images/v1790254021/charlottecds/qo26oegmsg1nwpis3l9b/CCDSCollegeProfile2026-FNA.pdf
    (linked from https://www.charlottecountryday.org/cd-education/college-counseling)
- Read Country Day's pages in **Claude in Chrome** (Finalsite answers scripted fetches with a
  Cloudflare challenge). Read `textContent`: the Accreditation list sits in a hidden About tab,
  and `/about/fast-facts` redirects to `/about`.

## Out of scope

- **Compare rows.** The five proposed rows (enrollment, student-to-faculty ratio, average class
  size, faculty with advanced degrees, year founded) go to a later plan, which first draws
  *Compare Schools - School at a Glance*. No `metricValues.ts` rows, no `COMPARE_K8_TOPICS` or
  holder-default change.
- **Any other school's section.** `/school-at-a-glance <school>` handles each one.
- Facts other areas hold:
  - aid totals ($10.1 million to 347 students; $9.4 million to 341), the scholarship ladder and
    "35 endowments" (Financial Aid & Tuition);
  - 72 sports teams (Sports);
  - 70 performances (Arts);
  - 25 after-school programs and 7 bus stops (After School);
  - 150 summer programs (Summer Programs);
  - $14.7 million in scholarships and the IB pass rate (College Support);
  - course counts (Course Offerings);
  - 22 affinity groups and the honor societies (Student Clubs).
- Construction plans and facility tours (news, not basic facts).

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglanceccd`.
   Run `git status --short` first. The tree is shared, so stage explicit paths only, never
   `git add -A`.

2. **Check the design project** with the Claude artifacts tools: `list_files` on slug
   `61c27c59-5840-4642-8db0-3a225d662262`. If that fails, **stop and ask the user to reconnect
   the Claude artifacts connector**. There is no fallback. Read
   `project/School at a Glance Section.dc.html` in full. If its version is no longer
   `1797237095-7ab6`, the user edited it: build to what is there now. Nothing is drawn: this
   plan adds no new shape (Decisions).

3. **Re-verify the facts the cards print** against the live pages, in Claude in Chrome, if the
   build day is after 2026-12-14. Check 1,745 / 8:1 / 98% / 350 / 8,027 / $86.8 million /
   $3.1 million / 82% / 536 / 7:1 / 22% / 16% / 19% / 80–85% / 5% / $1,514 / 78 / both
   accreditors / Dr. Kinsey / the board co-chairs. Record the pass under the record's
   `## Method` as `### Re-verification <date> (/implement)`. If a value moved, the live page
   wins and the record says what changed.

4. **Ingest.**
   - Add `"school-at-a-glance": "School at a Glance"` to `TOPIC_NAMES` in
     `.claude/skills/ingest-source-material/build_docs.py`.
   - Add `RULES['school-at-a-glance']` (Decisions) to `src/lib/metrics.ts` **before** running
     the ingest.
   - Run the `ingest-source-material` skill for this topic. If `src/data/schools.json` shows a
     large reorder, restore the HEAD order (known trap).
   - Read the generated `.claude/docs/school-at-a-glance/` note for any student name (there
     should be none).

5. **Topic wiring.**
   - `src/lib/metrics.ts`: put `'school-at-a-glance'` first in `TOPIC_ORDER`, with a comment
     (user, 2026-12-14: after the Welcome Video and before Latest News, the one area above the
     news).
   - `src/lib/manifest.ts`: add it to `COMPARE_DEFERRED_TOPICS`, with a comment (Compare rows
     later, their own plan, user 2026-12-14).
   - `src/components/TopicGlyph.tsx`: add the building glyph (Context).
   - `scripts/coverage_floor.mjs`: run `npm run coverage:floor` **before** this step and save
     the output. Do not add the slug to `FLOOR_EXCLUDED_AREAS`. Add a comment beside that set:
     School at a Glance is counted (user, 2026-12-14). Every school gets this section through
     `/add-school`.

6. **Data module `src/data/schoolGlance.ts`**, modeled on `src/data/faithLife.ts`:
   - the types in Decisions, written as plain blocks;
   - `SchoolGlanceProgram = { colors, lead: { strong, muted? }, stats: GlanceStat[] (≤4),
     size?, faculty?, stay?, governance?, finances?, history?, ask? }`;
   - `SCHOOL_GLANCE_CARDS` (`as const satisfies …`, like faith);
   - `WIDE_GLANCE_CARDS` (all seven);
   - `PROGRAMS`;
   - the overlay glob `./overlays/school-at-a-glance.*.json`, standing alone at module scope and
     unguarded;
   - `loadSchoolGlanceOverlay` and `schoolGlanceProgram(slug, lang)`, which returns the English
     object **by reference** when `lang === 'en'`.

   The header comment states the rules:
   - official school sources only, live pages only;
   - NOT STATED, never a blank;
   - figures char-for-char;
   - no cross-school comparisons;
   - no student named;
   - no personal staff detail;
   - no other area's figures, except registered dependents;
   - research bookkeeping in `verify` only;
   - and the standing approval (cells are data, so any school may carry more).

7. **Country Day's data `src/data/schoolGlance/charlotte-country-day.ts`.** Transcribe from the
   research record. Each card's `sources` lists the specific pages (Px URLs above), never a
   bare homepage. Register it in `PROGRAMS`. Drafted content (rewrite for the plain-language
   hook as needed; figures stay char-for-char):

   - **lead**: strong: "Charlotte Country Day is a junior kindergarten through grade 12
     school that opened in 1941. It enrolled 1,745 students for 2026–27 and reports 8 students
     for every faculty member." muted: "Two bodies accredit it: the Southern Association of
     Colleges and Schools and the Southern Association of Independent Schools."

   - **stats**, as in the design:
     - `1,745` / students enrolled / "2026–27, junior kindergarten through grade 12";
     - `8:1` / students per faculty member / "the school’s average; it publishes no class
       size";
     - `98%` / re-enrollment rate / "students returning the next year; the school does not
       say which year";
     - `1941` / year founded / "opened September 22, 1941".

   - **size**. headline: "Country Day enrolled 1,745 students for 2026–27, 536 of them in the
     Upper School. It reports 8 students for every faculty member, but it does not publish an
     average class size." Cells:
     1. users · Students enrolled · `1,745` · "“Students enrolled for 2026-27 school year,” in
        junior kindergarten through grade 12. Country Day is a coeducational day school."
        (P1, footer)
     2. users · Upper School students · `536` · "Students in grades 9–12, from the school’s
        2026–27 profile." (P15)
     3. users · Lower and Middle School students · NOT STATED · "The school does not give a
        count for grades JK–8."
     4. chart · Students per faculty member · `8:1` · the design's text (P1)
     5. chart · Students per faculty member, Upper School · `7:1` · "From the school’s 2026–27
        profile." (P15)
     6. monitor · Average class size · NOT STATED · "The school’s pages give no class size for
        any grade."
     7. pin · Where families live · `50` · the design's quote (P1)
     8. pin · Campuses · `117 acres` · "The Cannon Campus (grades JK–4 and 9–12) and the
        Bissell Campus (grades 5–8) are four miles apart in south Charlotte. Together they
        cover about 117 acres. Our Farm, a 330-acre outdoor learning lab near Weddington, is
        the third campus." (P6)
     9. users · Students of color · `22%` · "From the school’s 2026–27 profile. Its DEIB page
        gives the same figure." (P15, P11)
     10. globe · International students · `16%` · "From the school’s 2026–27 profile, which
         does not say how it counts them." (P15)

     verify: "About page 1,745 vs 2026–27 profile 1,746 (both 2026–27); live page wins
     (2026-12-06 rule)." · "Homepage says two campuses, campuses page three; it counts Our
     Farm."

   - **faculty**. headline: "Country Day has 350 full-time faculty and staff. In the Upper
     School, 82% of faculty hold advanced degrees. The school does not publish that figure for
     the Lower or Middle School, or how long teachers stay." Cells:
     1. users · Faculty and staff · `350` · the design's text (P1)
     2. users · Upper School administrative and teaching staff · `83` · "From the school’s
        2026–27 profile." (P15)
     3. cap · Advanced degrees, Upper School · `82%` · the design's text. Paraphrase: P7 prints
        "facultly", so never quote it. (P7, P15)
     4. cap · Advanced degrees, Lower and Middle School · NOT STATED · the design's text
     5. cap · Professional development, Upper School · `100%` · "Share of Upper School faculty
        who take part in professional development each year." (P15)
     6. users · Faculty of color · `19%` · "Faculty who identify as people of color, from the
        school’s DEIB page." (P11)
     7. clock · How long teachers stay · NOT STATED · the design's text

     note: "The 2026–27 profile lists Upper School faculty distinctions: AP exam readers,
     Klingenstein Fellows (a leadership program for independent school teachers), National
     Board graders, National Board Certified teachers, and Arts and Science and World Affairs
     Council grant winners." (P15)

   - **stay**: as in the design (98% · 8,027 · by division NOT STATED), P1.

   - **governance**. headline as in the design. One group, entries:
     1. accredited · Southern Association of Colleges and Schools (design text) (P1)
     2. accredited · Southern Association of Independent Schools (design text) (P1)
     3. member · National and state associations · "Among its “selected memberships” the
        school lists the National Association of Independent Schools, the North Carolina
        Association of Independent Schools, the Council for Advancement and Support of
        Education (CASE), the College Board and the International Baccalaureate Diploma
        Program." muted: "Membership is not accreditation." (P1)
     4. head · Dr. Tara Christie Kinsey, Head of School · "She became Country Day’s 13th Head
        of School on July 1, 2025." (P3, P4)
     5. leader · Division heads · "Nidhi McVicar leads the Upper School, Michael Rinehart the
        Middle School and Warren Sepkowitz the Lower School. Dr. Jeremy Moore is Assistant Head
        of School." (P4; work roles only, no phones or emails)
     6. board · Board of Trustees, 2026–27 (design text) (P4)
     7. mission · The school’s mission · the quote, whole and verbatim: "Through excellence in
        education, Charlotte Country Day School develops the potential of each student by
        fostering intellectual curiosity, principled character, ethical leadership, and a
        responsibility to serve." (P5)
     8. plan · The Bold Visionary Plan · "In 2026 the Board of Trustees unanimously approved
        the Bold Visionary Plan. It rests on four strategic pillars and looks five to ten years
        ahead." (P12)

   - **finances**. headline: "Country Day reports an $86.8 million endowment as of June 30,
     2026. It raised $3.1 million for its annual fund in 2025–26, and says tuition covers only
     80–85% of the cost per student." Cells:
     1. bank · Endowment · `$86.8 million` · the design's text, **without** the school's
        "largest among independent schools in NC" (P1, P8)
     2. heart · Annual fund, 2025–26 · `$3.1 million` · the design's text (P1)
     3. doc · What tuition covers · `80–85%` · "“Tuition covers only 80–85% of the cost per
        student each year,” the school says." (P8)
     4. bars · Annual fund’s share of the budget · `5%` · "The share of the operating budget
        that comes from the Country Day Fund." (P8)
     5. heart · Average gift · `$1,514` · "The average gift to the Country Day Fund." (P8)
     6. bank · Endowment and scholarship funds · `78` · "Restricted and unrestricted endowment
        and scholarship funds." (P8, P9)
     7. doc · Annual report · NOT STATED · the design's text, with its pointer to Financial Aid
        & Tuition

   - **history**. headline: "Country Day opened on September 22, 1941, with 18 students. These
     are the moves and firsts the school marks on its own timeline." Group 1, no heading, year
     chips, chronological (P2 unless noted). No entry names a student. No "first in the
     region / area / NC" claim. Leave out 1959's mascot, and the 1950 and 1973 posts whose
     dates disagree with their own text.
     - 1941 · The school opens · "Country Day opens on September 22, 1941, with 18 students in
       a home on Morehead St. Founding headmaster Dr. Thomas Burton leads it until 1945."
     - 1951 · A financial aid commitment (the design's text)
     - 1951 · French from the start · "French is offered from preschool through grade nine."
     - 1960 · The Cannon Campus opens (the design's text)
     - 1962 · The first graduating class (the design's text)
     - 1968 · The campus doubles · "The school buys 30 more acres and adds buildings from 1972
       to 1992."
     - 1980 · Merger with Carmel Academy (the design's text)
     - 1980 · The Buccaneers · "After the merger, the school takes the Buccaneers as its
       mascot, in green and gold."
     - 1980 · Before- and after-school care begins
     - 1982 · English as a Second Language · "The program draws 75 international students in
       its first two years."
     - 1987 · Sports medicine on campus
     - 1988 · The International Studies Program begins
     - 1992 · The IB Diploma Program begins (the design's text)
     - 2009 · A new Head of School · "Mark Reed becomes the 11th Head of School and serves until
       2021. During his tenure the school raised $92.5 million over five years, added 72,000
       square feet in five new buildings, and grew its endowment to more than $50 million."
       (P3)
     - 2018 · Two new buildings · "The Purdy Center for Science and Mathematics and the Hance
       Lower School Learning Center open."
     - 2020 · The Belk Upper School Learning Center opens
     - 2021 · Klein Aquatic Center and Harris Performance Gym open
     - 2022 · Our Farm becomes an outdoor learning lab
     - 2025 · A new Head of School (the design's text)
     - 2026 · The Bold Visionary Plan · "In its 85th year, the Board of Trustees approves a new
       plan for the next five to ten years." (P12)

     Group 2, heading "Heads of School", year-span chips, title = name, P3 (16 entries):
     - 1941–45 Thomas C. Burton
     - 1945–48 Nar Warren Taylor, text "Led a school of 56 students."
     - 1948–50 Thomas Stapleton
     - 1950–1955 Robert Booker
     - 1955–1969 David Howe
     - 1969–1973 Emerson Johnson
     - 1973–1977 William Pfeifer
     - 1977–1978 Mark Hagerman, interim
     - 1978–1986 Horton Reed
     - 1986–1992 Robert Johnston
     - 1992–2009 Margaret Gragg
     - 2009–2021 Mark Reed
     - 2021–2022 David Mancos, interim
     - 2022–2023 Marcel Gauthier
     - 2023–2025 David Mancos, interim
     - 2025– Dr. Tara Christie Kinsey

     Copy each chip char-for-char from P3 (it prints both `1941–45` and `1950–1955`
     forms).

     Group 3, heading "Seal, motto and colors", word chips (P1, P2):
     - motto · “Fortitudine Ac Pietate” · "Latin for “With Courage and Reverence.”"
     - colors · Green and gold · "The mascot is the Buccaneer (Bucs)."
     - seal · The acorn · "The school seal, first adopted in 1960, has always kept an acorn. The
       school says it stands for patience and hard work over a long time."

   - **ask**. headline as in the design. questions:
     1. Who counts as faculty in the 8:1 ratio: classroom teachers only, or all teaching
        staff?
     2. What is the average class size in the Lower, Middle and Upper School?
     3. How many students are in the Lower School and the Middle School?
     4. The About page says 1,745 students for 2026–27, and the school profile says 1,746.
        Which is current?
     5. What share of Lower and Middle School faculty hold advanced degrees?
     6. How many years has the average teacher taught at Country Day?
     7. Which year does the 98% re-enrollment rate cover, and is it the same in every
        division?
     8. What does the school profile count as an “international student”?
     9. When were the school’s two accreditations last renewed?
     10. Does the school publish an annual report with its income and spending?

     asOf: "December 14, 2026" (or the Step 3 date).

8. **README `src/data/schoolGlance/README.md`.** Cover:
   - the two gates: a `source-material/school-at-a-glance/<slug>/` folder, and a data file
     registered in `PROGRAMS`;
   - the rules from the module header;
   - **the standing approval**: a cell, entry, group or question is data, added per school
     without asking. A new card, a new cell kind, a new icon or a new tile shape is drawn in
     the design project first;
   - the icon and word vocabularies;
   - the legend rule;
   - that `/school-at-a-glance` is the way to add a school.

9. **Component `src/components/SchoolGlance.tsx`.**
   - Exports: `SchoolGlanceLead`, `SchoolGlanceStatBand`, `SchoolGlanceCardBody({ program,
     cardKey, schoolName })`.
   - Markup follows the design file element by element: `ls-grid ls-grid-eligibility` /
     `ls-cell` / `ls-cell-head` / `ls-icon` / `ls-cell-title` / `sg-fig` / `ls-cell-text`;
     `ls-entries` / `ls-entry` / `ls-code` (`sg-year` on year chips, `data-tone="on"` for
     chips, `data-tone="ref"` for `member`, `data-tone="ns"` for NOT STATED); `ls-questions`;
     `ls-asof`.
   - Figures: every `value`, chip and stat go through `localizeMoneyText()` inside
     `<bdi dir="ltr">`, as `LearningSupport.tsx:119` does.
   - Prose goes through `localizeMoneyText` too (it carries `$` figures).
   - `ls-note` for `note`, `ls-h` for a group heading.
   - `<SourceRow sources={…} className="ls-src" />` and `VerifyNotes` (copy faith's helper:
     dev only via `SHOW_TO_VERIFY`).
   - No hardcoded user-facing string.
   - Add `.sg-fig` and `.sg-year` to `src/index.css` beside the `ls-*` rules, exactly as in
     Context. Add no other CSS unless the browser check shows a real gap.
   - Never use an `ad-` class prefix.

10. **Page wiring in `src/pages/SchoolDetail.tsx`.**
    - Imports; `loadSchoolGlanceOverlay(lang)` in the `Promise.all`, **plus one more leading
      hole** (fifteen), and add "School at a Glance made it fifteen" to the comment.
    - Inside the per-topic callback, mirror faith:
      - `sgEntry` / `sgCards` / `glance` (present-but-empty guard);
      - add `glance` to `sectionColors` (`learning ?? faith ?? glance`), to `cardCount`, to
        the `proseGroups` substitution list, to the Lead + stat band block, and to a card-grid
        block with `cardLinkId(areaEn, cardTitle(enT, 'school-at-a-glance', card.key,
        card.title))`, `data-card="school-at-a-glance:<key>"` and `note-card-wide`.
    - **Placement.** Cut the `covered.map((t) => { … })` callback out of the JSX into a
      `const renderTopic = (t: Topic) => { … }` defined just before `return`. This is a
      mechanical move: no logic change. Then:
      - `const glanceTopic = covered.find((t) => t.slug === 'school-at-a-glance')`;
      - `const researchTopics = covered.filter((t) => t.slug !== 'school-at-a-glance')`;
      - render `{glanceTopic && renderTopic(glanceTopic)}` between `<WelcomeVideo>` and
        `<LatestNews>`, and `{researchTopics.map(renderTopic)}` after it.
    - Header chips and side rail: insert a School at a Glance entry between Welcome Video and
      Latest News when `glanceTopic` exists:
      - same classes, href `#${areaLink(glanceTopic)}`;
      - `onClick` → `setActiveKey('school-at-a-glance'); scrollToTopic(e, slug);
        showLink(areaLink(glanceTopic))`;
      - label `topicLabel(tr, …)`;
      - icon `TopicGlyph` at `size={10}` for chips and `13` for the rail.
      - Iterate `researchTopics`, not `covered`, under the "Research areas" label and in the
        chip row.
      - Keep the DEV-only count in the rail entry only if it fits the top-group style. If not,
        drop it for this entry.
    - `initialKey`: welcome → `glanceTopic` → news → `researchTopics[0]`.
    - Leave `areas` for `openFromHash` built from `covered`, which still includes the area.
    - The card-toggle handler already sets `activeKey` from `topic-school-at-a-glance`.
      Confirm the top-group entry lights up.

11. **English chrome in `src/locales/en.json`.**
    - `topics["school-at-a-glance"]` = "School at a Glance".
    - The `metrics` entry for `school-at-a-glance` / `redesign-research` ("School at a Glance
      Research (2026)"), in the same shape as faith's.
    - Seven flat `cards` keys: `"school-at-a-glance.size"`: "Size & Class Size", … `.ask`:
      "Ask the School".
    - A `glance` block:
      - `code.{accredited, member, head, leader, board, mission, plan, motto, colors, seal,
        notStated}` = ACCREDITED, MEMBER, HEAD, LEADER, BOARD, MISSION, PLAN, MOTTO, COLORS,
        SEAL, NOT STATED;
      - `legend.notStated`;
      - `asOf` = "Research current as of {{date}}".
    - Nothing else in Phase 1: the other nine catalogs are Phase 2.

12. **Scripts.**
    - `scripts/i18n_topics.mjs`: `'school-at-a-glance': 'schoolGlance'`, with the
      "registered from the start" comment.
    - `scripts/i18n_fields.mjs`: classify every new path so the extractor's residual run
      reports **0 unclassified** for the topic.
      - skip: `*.cells[].icon`, `*.cells[].value`, `*.cells[].status`,
        `*.groups[].entries[].chip.year`, `*.groups[].entries[].chip.word`, `*.verify[]`,
        `stats[].value` (if not already skipped globally; promote only a worded value);
      - prose: titles, `text`, `muted`, `note.*`, `groups[].heading`, `headline`, `lead.*`,
        `stats[].label` / `note`, `questions[]`, `ask.asOf` (already prose).
      - Name each path relative to the school object, as the faith block does. Read the
        existing global defaults first and add only what differs.
    - `scripts/check_card_link.mjs`: add `['../src/data/schoolGlance.ts', 'SCHOOL_GLANCE_CARDS',
      'school-at-a-glance']` to `REGISTRIES`.
    - `scripts/audit_scope.mjs`: `'src/data/schoolGlance.ts': 'school-at-a-glance'` in
      `LOADERS`. Check the per-school folder maps the same way faith's does.
    - `scripts/check_consistency.mjs`: add `'schoolGlance'` to `DIRS` (read `loadDir` first).
    - `scripts/design_capture.mjs`: `AREA_FILES['school-at-a-glance'] = 'School at a Glance
      Section.dc.html'`.
    - `scripts/data_dependents.json`: a new entry `school-at-a-glance`.
      - Triggers: `src/data/schoolGlance/**` and `source-material/school-at-a-glance/**`.
      - Review, with why: `src/data/collegeSupportPrograms/<slug>.ts` (Upper School enrollment
        and the farm acreage restated by both areas, 536 and 330-acre for Country Day) and
        `src/data/overlays/school-at-a-glance.<lang>.json` (re-splice by stamp).
      - Also add a review line to an existing or new College Support trigger so an edit there
        names the glance cells. Read `notify_dependents.mjs` to pick the right form.

13. **Data schema (`scripts/gen_data_schema.mjs`, never the doc).**
    - Add a `STRUCTURED` entry `{ topic: 'school-at-a-glance', file: 'schoolGlance.ts', reg:
      'SCHOOL_GLANCE_CARDS', root: 'SchoolGlanceProgram', dir: 'schoolGlance' }`, with a
      comment: off Compare (`COMPARE_DEFERRED_TOPICS`), counted in the area floor, first above
      Latest News.
    - **Teach it the data points per school** (PR #581). Under the area's §3 section, add a
      table per card: *Data point* (a cell or entry title, or a group heading) | *Schools
      holding it* (✓, or "not stated" for a `notStated` cell). Build it by
      `await import()`-ing each `src/data/schoolGlance/<slug>.ts` (Node 24 strips types, as
      `check_faith_compare_rows.mjs` does), never by regex. This is what `/add-school` and
      `/school-at-a-glance` Step 1 read to see what other schools carry.
    - Add a short rules paragraph: the standing approval; NOT STATED; the legend; off Compare;
      counted in the floor.
    - §7 (K-8 shape): a line that every school, K-8 included, gets this section through
      `/add-school`.
    - Check any "area ceiling" text the generator computes (faith's review R5 found one). With
      this area counted and held by one school, say so accurately. Never transcribe a number.
    - Run `npm run schema`, then `npm run check:schema`. **Confirm the regenerated
      `DATA-SCHEMA.md` shows Country Day in the §1 grid for the area and lists every data
      point added beyond the design**:
      - the 536, 7:1, Lower and Middle School NS, campuses, 22% and 16% cells;
      - the 83, 100% and 19% cells and the note;
      - the member, leader, mission and plan entries;
      - the tuition-share, budget-share, average-gift and 78-funds cells;
      - the added milestones, the Heads of School group and the identity group.

      A missing one is a generator fix.

14. **Card links.** `npm run check:cardlink -- --update`, then confirm
    `scripts/card_link_names.json` gained `area:school-at-a-glance` and the seven cards with
    the ids in Decisions.

15. **Docs and skills.**
    - `CLAUDE.md`: rewrite the *School at a Glance research area* section to the area as built:
      - module paths;
      - first above Latest News and in the TOC top group;
      - off Compare until its own plan;
      - counted in the area floor (user, 2026-12-14);
      - the standing approval;
      - Country Day first.

      Do not transcribe any floor number.
    - `.claude/skills/school-at-a-glance/SKILL.md`: replace Step 0's
      `src/data/schoolGlance*` and Step 1's generic paths with the real ones
      (`src/data/schoolGlance.ts`, `src/data/schoolGlance/<slug>.ts`, `README.md`,
      `src/locales/en.json` → `cards["school-at-a-glance.*"]` and `glance.*`). Mark the
      first-build checklist as done (keep it, as history).
    - `.claude/skills/ingest-source-material/SKILL.md`: add the area to the app-layer checklist
      where faith and Learning Support are listed (full substitution, catch-all RULES key).
    - Confirm `.claude/skills/add-school/SKILL.md`'s coverage table reads the area from
      `DATA-SCHEMA.md` §1 (its bullet at ~line 635 already says so once the area exists). No
      `FLOOR_EXCLUDED_AREAS` entry is needed, because the area is counted.
    - Because two skills changed, update `.claude/SKILLS.md` (per its *Maintaining this index*
      section) and `.claude/docs/skills-guide.html`. Then republish that file to the Skills
      Guide artifact https://claude.ai/artifact/12e54aoCPJaaWMctRFnkEV through the Claude
      artifacts connector, in this PR (standing rule, user 2026-12-03).
    - `.claude/docs/design-sync.md`: a *School at a Glance* card-coverage section and inventory
      rows, plus its capture command.

16. **Verify Phase 1** (below), then **re-capture the design project from the built app**
    (`.claude/docs/design-sync.md`, *How to refresh*):
    - `npm run build && npx vite preview`, then
      `npm run design:capture -- --page /school/charlotte-country-day/ --area school-at-a-glance --name "School at a Glance Section" --refs "Charlotte Country Day" --sha <build commit> --out <dir>`.
    - **Home** (its area count moves): the Home command under *Capture commands*.
    - **app-css** (`--css`), because `index.css` gained `.sg-fig` / `.sg-year`, and **fonts**
      only if the capture needs them beside it.
    - *Providence Day School* and *School Page (K-8)* do **not** change: neither school holds
      the area, and their rails are unchanged. Say so in the notes rather than re-capturing.
    - `list_files` for the live version, then `publish_files` (`mode: "patch"`, from disk).
      Then `read_file` with `paths`, and `npm run design:verify` on every written file (each
      must print ✓).
    - The section page already exists, so `project/compat.json` needs no change. Update
      `project/As Built - Index.md`.

17. **Commit** with explicit paths, including the research record. Push and verify the
    remote SHA (`git rev-parse HEAD` vs `git ls-remote origin feat/addschoolglanceccd`). Set
    the INDEX row to `English shipped`.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the rendered
English section** (and runs its adversarial review at the end of Phase 1, as always). Nothing
below runs until the user confirms the wording.

**Review bug → schema check** (the review-bug rule in `CLAUDE.md`, and `/school-at-a-glance`
Step 8). When the user's review surfaces a bug and its fix is verified, check whether
`DATA-SCHEMA.md` needs a rule for it, so the next school is protected. The update goes in
`scripts/gen_data_schema.mjs`, then `npm run schema` and `npm run check:schema`. If no rule is
needed, say so explicitly in the reply and in this plan's *Implementation notes*.

### Phase 2 — Every other locale

1. **Chrome.** Add every Phase 1 key to the nine other catalogs in `TRANSLATED` (`es bn ht te
   fr fa it hi ar`): `topics`, `metrics`, the seven `cards` keys and the `glance` block. Match
   the existing renderings of `learning.code.NS`, `learning.legend.NS` and `faith.asOf` where
   the English is the same. Key sets must equal `en` (`npm run check:chrome`).
2. **Prose.** Build `src/data/overlays/school-at-a-glance.<lang>.json` for each
   `PROSE_TRANSLATED` locale, by stamp from a fresh extract, per
   `.claude/docs/prose-translation-architecture.md` and `src/data/overlays/NOTES.md`. Never
   re-extract another topic. Specifics:
   - The mission statement is translated whole like every quoted school text. The motto stays
     in Latin, with its English gloss translated.
   - Names of people, buildings and programs stay as published: Purdy Center, Hance, Belk,
     Klein, Harris, Our Farm, Country Day Fund, Bold Visionary Plan; NAIS / NCAIS / CASE /
     College Board / IB in their usual form.
   - Figures are char-for-char, with no unit conversion (`117 acres`, `330-acre`,
     `72,000 square feet` stay).
   - Dates follow the "Dates and session labels" rules (`as of 6/30/26`, `July 1, 2025`,
     `December 14, 2026`).
   - `hi`/`te` lakh grouping happens at render only, never in the data.
   - In `fa`/`ar`, check year-span chips (`1941–45`) and `80–85%` in a browser and reword if a
     range reverses (known: `$a–$b` reverses in RTL).
   - If an `sg-*` class is caps-tracked, add it to the non-Latin `letter-spacing: 0` list.
3. **Checks and browser passes** (below). Then re-capture *School at a Glance Section* only if
   Phase 2 changed shared CSS. Open the PR with `--body-file`, merge
   (`gh pr merge --squash --delete-branch`), check out `main` and pull, and flip the INDEX row to
   `Implemented` with the PR link. **Do not deploy.** Say "merged — ready to deploy whenever
   you want it" and stop.

## Files touched

| File | Change |
|---|---|
| `source-material/school-at-a-glance/charlotte-country-day/…Official Site Research.md` | written at planning; Method re-verification added if rebuilt later |
| `.claude/skills/ingest-source-material/build_docs.py` | edit — `TOPIC_NAMES` |
| `src/data/schools.json`, `.claude/docs/school-at-a-glance/**`, `.claude/docs/INDEX.md`, `src/content/school-at-a-glance/**` | regenerated by the ingest |
| `src/data/schoolGlance.ts`, `src/data/schoolGlance/charlotte-country-day.ts`, `src/data/schoolGlance/README.md` | new |
| `src/components/SchoolGlance.tsx` | new |
| `src/pages/SchoolDetail.tsx` | edit — `renderTopic` extraction, placement, TOC top group, wiring |
| `src/lib/metrics.ts`, `src/lib/manifest.ts`, `src/components/TopicGlyph.tsx`, `src/lib/head.ts` (only if `check:seo` needs it) | edit |
| `src/index.css` | edit — `.sg-fig`, `.sg-year` |
| `src/locales/en.json` (Phase 1); `es bn ht te fr fa it hi ar` `.json` (Phase 2) | edit |
| `src/data/overlays/school-at-a-glance.<lang>.json` (9) | new, Phase 2 |
| `scripts/i18n_topics.mjs`, `scripts/i18n_fields.mjs`, `scripts/gen_data_schema.mjs`, `scripts/check_card_link.mjs`, `scripts/audit_scope.mjs`, `scripts/check_consistency.mjs`, `scripts/design_capture.mjs`, `scripts/coverage_floor.mjs` (comment only), `scripts/data_dependents.json` | edit |
| `scripts/card_link_names.json`, `.claude/docs/DATA-SCHEMA.md` | regenerated |
| `CLAUDE.md`, `.claude/skills/school-at-a-glance/SKILL.md`, `.claude/skills/ingest-source-material/SKILL.md`, `.claude/SKILLS.md`, `.claude/docs/skills-guide.html`, `.claude/docs/design-sync.md`, `.claude/plans/INDEX.md`, this plan | edit |
| Skills Guide artifact (12e54aoCPJaaWMctRFnkEV) | republished |
| Design project: `School at a Glance Section.dc.html`, `Home.dc.html`, `app-css/*`, `As Built - Index.md` | re-captured after the build |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b`: clean (trust `tsc -b`, not `tsc --noEmit`).
- [ ] The extractor's residual run reports **0 unclassified** paths for `school-at-a-glance`.
- [ ] `npm run build`: green with every chained check (`check:schema`, `check:cardlink`,
      `check:seo`, `check:flags`, `check:spelling`, `check:consistency`, `check:live`,
      `check:runtime`, `check:moneytext`, …). If `check:seo` reports a description over 160
      characters, add `'school-at-a-glance': '<short form>'` to `SHORT_TOPIC_NAMES`.
- [ ] `npm run check:metrics`: no **new** unmatched subtopic (a pre-existing Sports one may
      still exit 1; compare with `main`).
- [ ] `npm run coverage:floor` after Step 5: the area total grew by one and the area is
      **not** in the excluded list. Report the before and after outputs, and how the derived
      gate moved (or that it did not), in the Implementation notes.
- [ ] `npm run check:plain` and the plain-language hook: no jargon, no sentence over 30 words
      outside the verbatim mission quote.
- [ ] Name check on every new and generated file (data file, README, research record,
      `.claude/docs/school-at-a-glance/**`, `src/content/school-at-a-glance/**`): no student
      name, no personal staff detail (no phone, no email, no family). Do not rely on word
      boundaries alone.
- [ ] `DATA-SCHEMA.md` shows Country Day for the area and every added data point (Step 13).
- [ ] Real Chrome (Playwright, `channel: 'chrome'`, headless, never `networkidle`) on
      `/school/charlotte-country-day/` at 1280 light, 1280 dark and 390, with every card open:
      - order: Welcome Video → School at a Glance → Latest News → Admissions …;
      - seven cards in registry order; four tiles;
      - NOT STATED chips:
        - 2 in Size (Lower and Middle School enrollment, average class size);
        - 2 in Faculty;
        - 1 in Stay;
        - 1 in Finances;
      - one legend;
      - the History card's three groups, with 16 Heads of School;
      - no Compare button; no kicker; page overflow 0;
      - chips and rail show School at a Glance between Welcome Video and Latest News, above
        "Research areas", and never under it;
      - opening a glance card highlights its TOC entry.
- [ ] Another school's page (Providence Day; Charlotte Prep as K-8) shows **no** School at a
      Glance section, chip or rail entry, and its TOC is unchanged. `dist/compare/` and the
      Home grid show no new Compare cell.
- [ ] `#school-at-a-glance/the-faculty` scrolls to and opens the card. `#topic-school-at-a-glance`
      lands on the section.
- [ ] `npm run audit:cardlink` (headed: warn the user) and `npm run audit:pageviews` (headed:
      1 beacon per load, 0 per card/chip click, including the new top-group entry). Log each
      audit to a file; never pipe through `tail`.
- [ ] `npm run audit:mobile` at its default scope (it goes full by itself on a render-code
      change).
- [ ] `npm run audit:daterender -- --all` and `npm run audit:moneyrender -- --all`. Both are
      justified: this is a new render site.
- [ ] `design:verify` prints ✓ for every re-captured file.

### Phase 2 — Locales

- [ ] `npm run build`: green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`).
- [ ] `npm run check:chrome`; `check:fr`, `check:bidi`, `check:fa`, `check:hi`.
- [ ] `check_figures.py` and `npm run check:sepdrift -- --lang <code>` for all nine;
      `npm run check:digits` on the new units; `npm run i18n:leaks -- --lang <code>` shows no
      unexplained hit in the area.
- [ ] Browser: `es` and `hi` (the standing spot-check pair) plus `fa` at 1280, and `fa`/`ar` at
      390, every card open: prose and chips translated, the mission whole, year spans and
      `80–85%` not reversed in RTL, 0 overflow. `audit:daterender` and `audit:mobile` at
      their default scope.

## Risks

| Risk | Mitigation |
|---|---|
| Extracting `renderTopic` changes behavior for every area | A cut-and-paste with no logic edit. Run the full Chrome check on two other schools and `audit:cardlink` across every school. |
| The top-group entry breaks the active highlight or `openFromHash` | `areas` still uses `covered`. The Phase 1 browser check clicks the entry, opens a card, and loads `#school-at-a-glance/…` and `#topic-school-at-a-glance`. |
| A loader added without a `Promise.all` hole silently corrupts `loaded` | `tsc -b` catches it. The plan names the fifteenth hole. |
| The generator misses a data point (the schema doc goes stale) | Step 13's explicit check list; fix the generator, never the doc. |
| School pages change before the build | Step 3 re-verifies on build day; the live page wins and is recorded. |
| The 536 or 330-acre figure drifts between College Support and this area | `data_dependents.json` entry, plus `check:consistency` R8 report visibility via `DIRS`. |
| Long area name pushes a meta description over 160 characters | `check:seo` in the build; `SHORT_TOPIC_NAMES` if needed. |
| A former student's name leaks from the timeline or DEIB page | The research record already omits them; the plan omits the 1976 entry; name check. |

## Open questions

- **Rail count badge for the top-group entry** (DEV only). **Default:** omit it there, since
  Welcome Video and Latest News carry none. The area's documents still count in the header
  total.
- **History length** (about 21 milestones, 16 heads and 3 identity entries in one card).
  **Default:** ship it whole, since the card is closed by default. If the user finds it long at
  the English review, trim milestones there.

## Implementation notes

### Phase 1 build, 2026-12-14

**Gates.** No approval outstanding. The design project answered `list_files` at version
`1797237095-7ab6`, the version this plan names, so Step 2 was a read. Step 3's re-verification
did not apply: the build day is the research day (2026-12-14). Open-question defaults applied:
no DEV count on the top-group rail entry; History shipped whole (it now scrolls, below).

**Changes the user asked for at the English review, while the build ran (2026-12-14).** Each UX
change was drawn in the design project first (`School at a Glance Section`, versions
`1797239867-a653` → `1797239950-7600`), then built, then re-captured:

- *History* and *Accreditation & Leadership* scroll in place. An entries card with more than six
  entries (`ENTRIES_SCROLL_MIN` in `SchoolGlance.tsx`) renders in Learning Support's own scroll
  box (`ls-staff-scroll`) under a count caption, new chrome keys `glance.entriesScroll_one` /
  `_other`. Its window is 30% shorter than that box's `min(32rem, 70vh)`:
  `[data-card^='school-at-a-glance:'] .ls-staff-scroll { max-height: min(22.4rem, 49vh) }`, with
  a print override, because the selector outranks `.ls-staff-scroll`'s own print rule.
- Closed, six cards sit two to a row and Ask the School spans the row (`WIDE_GLANCE_CARDS` is
  `{'ask'}`). Decisions said all seven were wide.
- *The School's Finances*: "Annual fund’s share of the budget" moved to sit after "Annual fund,
  2025–26".
- *Ask the School*: four of the ten drafted questions removed: the 1,745 vs 1,746 enrollment
  question ("its only off by 1 person count"), the profile's definition of an international
  student, the accreditation renewal dates, and whether the school publishes an annual report.
  Six remain. The 1,745 / 1,746 difference stays a dev-only `verify` note.
- The NOT STATED legend renders at the top of **every** card that holds a gap, not once on
  the first one as Decisions said: each card opens on its own ("I see it missing on the
  Families who stay card"). Four cards carry it for Country Day. Designed first (version
  `1797242011-1dff`). The `legendCard` lookup was removed.
- **Outside this plan's scope, at the user's request (2026-12-14):** a scan of every card on
  every school page for chips a legend explains, in a card with no legend of its own, found
  Learning Support's *Therapy & Related Services* card at all six schools that
  hold the area (IH · FEE, RF and NOT STATED chips, explained only on the Testing and Services
  cards). Therapy now shows the legend for the codes it uses, under its intro note
  (`LearningSupport.tsx`, the shared `LEGEND_ORDER`), and `CodeLegend` renders nothing when it
  has no codes. The wording is the existing `learning.legend.*` keys, already in all ten
  catalogs, so Phase 2 gains nothing. Designed first on *Learning Support Section Redesign*
  (version `1797242349-a809`), which is re-captured with this plan. Recorded in
  `src/data/learningSupport/README.md`. Review pass 2 then found a case the scan could not see
  (it checked that a card had a legend, not that the legend covered every chip): *Services at
  a Glance* used a fixed IH / IH · FEE / RF / NOT STATED key, so a REQUIRED row went
  unexplained at Country Day and Charlotte Catholic. Its legend is now built from the codes
  its rows use, like Testing and Therapy (designed first, version `1797243271-058a`).
- The first card is retitled **"Students & Campus"** (was "Size & Class Size": "I dont like
  that we have size twice"). The key stays `size`; the link is
  `#school-at-a-glance/students-and-campus`. The old name never reached `main` or the live
  site, so the card-link snapshot was regenerated from `main`'s baseline and no
  `cardLinkAliases.ts` entry was added. Designed first (design project version
  `1797241904-f46a`).
- "Save these updates that make sense for future schools to the skill": the layout and scroll
  rules, related cells side by side, trivial two-way figures as verify notes only, and Ask the
  School as tour questions only, are written into `/school-at-a-glance` (a new *Layout and
  order* section and Step 3), `src/data/schoolGlance/README.md`, the generated `DATA-SCHEMA.md`
  (through `gen_data_schema.mjs`), `CLAUDE.md`, `.claude/SKILLS.md` and the Skills Guide.

**Deviations from the steps, with reasons.**

- `.sg-fig` uses `color: var(--ls-ink)`, not the design's `var(--brand)`. It is the same color in
  light mode; in dark mode `--brand` (#00664A) rendered dark green on near-black, while
  `--ls-ink` is the area's gold-on-dark ink that the stat tiles already use. Found in the Phase 1
  browser check.
- A cell `value` carrying a unit word (`117 acres`, `$86.8 million`, `$3.1 million`) is promoted to
  prose by `WORDED_VALUES` in `i18n_fields.mjs` for the four grid cards, so Phase 2 translates
  the word and keeps the figure. Such a value renders in `<bdi>` with automatic direction rather
  than `dir="ltr"`, so a Farsi or Arabic unit word sits on the correct side of its number; a
  pure figure keeps `dir="ltr"`.
- `glanceTopic` / `researchTopics` are computed next to `covered`, not just before `return`,
  because `initialKey` needs them before the hooks run.
- `SchoolGlanceCardBody`'s `schoolName` is optional and unused (no card mails the school), kept
  for parity with the other dispatchers.
- Wording against the plan's draft, from the research record or the plain-language standard:
  - Students enrolled: "Country Day calls itself an independent, coeducational school: boys and
    girls learn together" (the site footer), not "a coeducational day school". "Day school" is
    not in the record.
  - "DEIB page" became "diversity page" (jargon).
  - The 83 cell is titled "Upper School staff", with "Administrative and teaching staff" quoted in
    its text.
  - 1951 "French from preschool" (not "French from the start", which reads as since the founding).
  - The acorn "stands for the patience needed to reach goals over a long time", the source's own
    idea, not "patience and hard work".
  - "The school becomes the Buccaneers": the source does not tie the mascot to the merger.
  - Heads of School: interim terms carry "Interim Head of School."; Dr. Kinsey's chip is `2025–`
    with "Since July 1, 2025."
  - The memberships entry and the faculty-distinctions note were split into shorter sentences.
    The faculty note now measures under grade 10. The memberships entry measures 10.5, all of it
    from the five organization names, which stay as the school prints them. Both are under the
    hook's floor of 12.
  - `verify` notes were added for the "facultly" typo, the hidden Accreditation tab and the
    honor-society memberships left to Student Clubs, the endowment comparison left out, the
    missing participation rate, and the timeline entries left out.
- `gen_data_schema.mjs` also renders a union of named types (`unionNames`: `GlanceCell`,
  `GlanceChip`), which no reader handled before. §3's intro count is computed
  (`${STRUCTURED.length}`) in place of the stale hard-coded "Six".
- `ingest-source-material/SKILL.md` names no full-substitution area anywhere, so the area went
  into a new paragraph in its §1 (unmatched subtopics), listing every catch-all area (seven,
  Admissions among them, after the two review passes).
- `data_dependents.json`: no College Support trigger entry existed, so a new `college-support`
  entry names the glance cells that restate it.
- Design re-capture: the section was captured unfolded (`--cap 200000`), so every History entry
  and both scroll boxes show. The stylesheet had outgrown four 38 KB chunks; a fifth chunk would
  have cut Read Reviews' phone rules off every page that links only `app-1` … `app-4`. So
  `CSS_CHUNK_MAX` in `design_capture.mjs` went from 38 KB to 44 KB (the artifact takes 88 KB
  files), and all four chunks were re-written.

**Coverage floor** (`npm run coverage:floor`). Before: 12 research areas. The gate was ≥34/46
Compare rows and ≥9/12 areas, from Davidson Day. After: 13 areas, School at a Glance not
excluded. Country Day counts 12/13; every other school's count is unchanged. The derived gate is
≥34/46 rows and ≥9/13 areas: Davidson Day stays the floor at 9, and the total grew by one.

### Adversarial review 2026-12-14

Three passes, each a fresh agent; the developer picked every fix. Reviewer numbers in
parentheses where the findings were renumbered by severity.

- **Pass 1** (`c074163e`, the whole change): 12 found, 10 confirmed, 2 rejected, 10 fixed,
  0 declined.
  - #1 (R1) fixed: History's 2021 Klein Aquatic Center / Harris Performance Gym entry contradicted
    Sports' 2022 on the same page; entry cut, conflict recorded.
  - #2 (R2) fixed: the new `college-support` dependents entry crashed the notifier (no `auto`).
  - #3 (R3) fixed: three more College Support figures (83, 82%, 100%) restated but unregistered.
  - #4 (R4) fixed: DATA-SCHEMA §7 said Read Reviews was the only Compare-deferred topic.
  - #5 (R5) fixed: an unsourced annual-fund sentence carried over from the design mock.
  - #6 (R6) fixed: the annual-report gap text described our search.
  - #7 (R7) fixed: the catch-all-area list was incomplete.
  - #8 (R8) fixed: four stale comments.
  - #9 (R9) fixed: two stale research-record lines.
  - #10 (R12) fixed: future tense about the area in the add-school skill, SKILLS.md and the guide.
  - R10 rejected: R8 report-only pairs, no conflict. R11 rejected: the push and index flip
    belong to the English stop.
- **Pass 2** (`c074163e..13476c7e`, the fixes plus the rename and the two legend changes the user
  asked for): 8 found, 8 confirmed, 0 rejected, 7 fixed, 1 declined.
  - #1 fixed: Services at a Glance's fixed legend left a REQUIRED row unexplained (Country Day,
    Charlotte Catholic); now built from the rows.
  - #2 fixed: the annual-fund definition was too broad for the page.
  - #3, #5, #6, #7, #8 fixed: the skill lead-in, Admissions in the catch-all list, one future
    tense, the index row title, the notifier's empty heading.
  - #4 declined by the developer: the "39 entries" caption example (the page shows 38).
- **Pass 3** (`13476c7e..7fb3f316`, the pass-2 fixes and the skill-lesson commits): 3 found,
  2 confirmed, 1 rejected, 2 fixed, 0 declined.
  - #1 fixed: the new "trace to the record" rule is limited to facts about the school, with
    plain definitions excepted.
  - #2 fixed: the accreditation-renewal example corrected.
  - #3 rejected: the re-capture publish was queued until after the pass (done at `7fb3f316`).

**Fixed, not re-reviewed:** pass 3 #1 and #2 (skill, README and Skills Guide wording only).
**Open:** pass 2 #4, the "39 entries" caption example in the README and skill (declined).

### Phase 1 verification, 2026-12-14

- `npx tsc -b` clean; `npm run build` green with every chained gate, last at `7fb3f316`.
- Extractor residual: 0 unclassified paths for the area. `check:metrics` exits 1 only on the
  existing Sports subtopic, as on `main`.
- `check:plain`: 0 flagged in the area. One passage above the grade-10 target (the memberships
  entry, 10.5, from the five organization names), under the hook's 12.
- Name check on every new and generated file: no student named, no phone, email or family.
- `DATA-SCHEMA.md` shows Country Day for the area and every added data point.
- Real Chrome (headless, never `networkidle`) at 1280 light, 1280 dark and 390, every card
  open:
  - order Welcome Video → School at a Glance → Latest News → Admissions;
  - seven cards (two-up when closed, Ask the School across the row); four tiles;
  - NOT STATED 2/2/1/1 with a legend in each of the four cards;
  - History 19 + 16 + 3 = 38 entries in its scroll box, Accreditation & Leadership 8;
  - six questions; no Compare button; no kicker; 0 overflow;
  - the top group in the chips and the rail, and the active highlight on a card click;
  - deep links and `#topic-` land; print shows every entry;
  - Providence Day and Charlotte Prep unchanged.
- Legend scan of every card on all 13 school pages: no chip without its legend.
- `audit:cardlink` ✓, 870 links on 13 schools, 0 `pushState`.
- `audit:pageviews` ✓. The same beacon method run on Country Day: 1 page-view, and 0 for the
  School at a Glance chip, its rail entry, and opening or closing a glance card.
- `audit:mobile` ✓ (full sweep, run twice); `audit:moneyrender -- --all` ✓.
- `audit:daterender -- --all`: 7 English dates per locale, all School at a Glance text awaiting
  Phase 2. Nothing outside the area.
- `design:verify` ✓ on every written design file. The design project is at `1797245750-5d3a`.

### Phase 2 build, 2026-12-14

The user approved the English ("The English page is approved") and asked for Phase 2 only.

- **Chrome:** 25 keys per locale in all nine catalogs (`topics`, `metrics`, the seven `cards`,
  the `glance` block), inserted where `en.json` holds them. `NOT STATED`, `Ask the School` and
  `asOf` reuse `learning.code.NS`, `cards.faith-spiritual-life.ask` and `faith.asOf`. The glance
  legend says "not the same as not true", so it was worded fresh rather than copied from
  Learning Support's "not offered". Plural forms follow each catalog's existing
  `learning.staffScroll_*` (es/fr/it add `_many`, ar all six). Key sets equal `en` in all nine.
- **Prose:** `school-at-a-glance.<lang>.json` work files and overlays for all nine
  `PROSE_TRANSLATED` locales, 157 strings each, applied by stamp. Details, keeps and soft spots
  are in `src/data/overlays/NOTES.md` (*School at a Glance — Phase 2*).
- **Fixed after the first pass:** seven locales left "Financial Aid & Tuition" in English (now
  each catalog's own area name); fr and te left the `as of 6/30/26` quote in English; it and hi
  kept two titles English that seven locales translated (`i18n:leaks`).
- **Outside the plan's file list, one line:** `check:money` flagged the two `<Figure value=…>`
  sites in `SchoolGlance.tsx` (Phase 1 code), which localize inside `Figure`. `SAFE_LINE` in
  `scripts/check_money_render_paths.mjs` now names `<Figure value=`, the narrower fix than
  allowlisting the generic `s.value` / `c.value`.
- **No `sg-*` class is caps-tracked** beyond the shared `ls-*` rules, which already carry the
  non-Latin `letter-spacing: 0` overrides, so no CSS changed. Phase 2 changed no shared CSS, so
  the design project needs no re-capture.

### Phase 2 verification, 2026-12-14

- `npm run build` green with every chained gate (`check:live`, `check:runtime`, `check:dates`,
  `check:moneytext`, …).
- `check:chrome`, `check:fr`, `check:bidi`, `check:fa`, `check:hi`, `check:currency`,
  `check:money`, `check:translations`, `check:hashes`: pass.
- `check_figures.py --topic school-at-a-glance` and `check:sepdrift`: pass for all nine.
- `check:digits`: 2 to review, both "grade nine" → `9` (es, fr), kept as deliberate.
- `i18n:leaks`: nothing left in the area but `117 acres` in es/fr (same word, a keep).
- Script scan: every work file holds its own script; Latin locales read side by side.
- Hand spot-check (es and hi): lead, tiles, gap texts, mission, finances, history and questions.
- Real Chrome, headless, every card open: es, hi, fa at 1280; fa, ar at 390. Seven cards,
  translated headings, no English sentence, overflow 0; fa/ar year spans and `80–85%` in order
  at 2× zoom.
- `audit:daterender` (full sweep by itself, since Phase 1 changed render code): ✓ in all nine
  locales. Phase 1's 7 English dates per locale, all in this area, are gone.
- `audit:mobile` (full sweep): ✓, no broken card and 0 page overflow at 320/360/390.
