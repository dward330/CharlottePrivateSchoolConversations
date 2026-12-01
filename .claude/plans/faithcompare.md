---
name: faithcompare
title: Put Faith & Spiritual Life on Compare — eleven Key-stats rows for the six faith-based schools, which are the default selection on that topic, Trinity Episcopal (K–8) included
status: implemented
phases: 2
created: 2026-11-30
branch: feat/faithcompare
prs: [547]
---

# Faith & Spiritual Life on the Compare tool

## Goal

Take Faith & Spiritual Life (slug `faith-spiritual-life`) off the Compare deferral list and
give it **eleven Key-stats rows** that answer what a parent choosing between faith-based
schools asks first: what tradition the school is and who runs it, what it asks of a family
to get in, how much worship and Bible class a student has and whether it is required, and what a
student must do (retreats, service hours, mission trips).

On this one topic, Compare opens with **the six schools that hold the area** selected:
Carmel Christian, Charlotte Catholic, Charlotte Christian, Covenant Day, Hickory Grove
Christian and Trinity Episcopal. Trinity is K–8 and is on Compare for this topic only. The
picker still lists every other Compare school, so a reader can add one.

It worked when `/compare/?topic=faith-spiritual-life` shows six columns and eleven rows with a
tooltip on every cell, the other Compare schools are offered but not selected, every other
Compare topic behaves exactly as before, and `npm run coverage:floor` still reports
Davidson Day 34/46.

## Context

### What the area holds today

Six per-school files in `src/data/faithLife/<slug>.ts`, each exporting one
`FaithLifeProgram` (types in `src/data/faithLife.ts`): `lead`, `stats` (≤4 tiles) and up to
eleven cards (`chapel`, `classes`, `retreats`, `groups`, `beliefs`, `church`, `families`,
`service`, `staff`, `parents`, `ask`). The files import only types, so they load under
plain Node (`node scripts/x.mjs` on Node 24; verified while planning). `faithLife.ts`
itself does **not** (it calls `import.meta.glob`).

The card that matters most for Compare is `families` (What It Asks of Families): rows of
`{ label, status: 'published' | 'notStated', detail }`. `notStated` means the school's
public pages do not say. It is never "not required".

Card presence per school (from the data, 2026-11-30):

| School | Cards absent |
|---|---|
| charlotte-christian | `church` |
| hickory-grove-christian | `retreats`, `church` |
| covenant-day | `church` |
| carmel-christian | none |
| charlotte-catholic | `beliefs` |
| trinity-episcopal | `church` |

### How a deferred topic joins Compare

Plan `globalcompare` (PR #376) is the precedent, and this plan follows it.

- `COMPARE_DEFERRED_TOPICS` in `src/lib/manifest.ts` (about line 119) holds
  `'learning-support'`, `'faith-spiritual-life'`, `'read-reviews'`. It filters
  `comparableTopics` (about line 143), which drives the Compare pills and `?topic=`
  validation (`src/pages/Compare.tsx`), the home "What you can compare" grid
  (`src/pages/Home.tsx`), and the Compare meta description (`src/lib/head.ts`). It also
  gates the school-page button (`src/pages/SchoolDetail.tsx`, about line 1383).
- Compare rows are `VALUE_METRICS` in `src/data/metricValues.ts` (55 rows today; the array
  closes at about line 2988). `ValueMetric` carries `values`, `subs` (second line),
  `quals` (per-cell tooltip), `noLead`, `textValues` (phrase-sized text) and
  `compareOnly`.
- The same array feeds school-page stat tiles unless a row is `compareOnly: true`. The
  faith section's strip is its own `stats`, so **every new row is `compareOnly: true`**.
- The `metric-values` overlay is keyed by array index. **Appending at the end shifts
  nothing.** A mid-array insert shifts every later path (memory:
  `metric-values-midarray-insert-shifts-paths`).
- Chrome already exists in all ten catalogs: `topics.faith-spiritual-life`,
  `school.compareOn`, and the research-coverage row label
  `metrics.faith-spiritual-life.redesign-research`.

### What is new here, and has no precedent

1. **Compare's school list is one list for every topic.** `Compare.tsx` imports
   `comparableSchools as allSchools` (line 15) and uses it for the slug allowlist, the
   toggle, the columns, the picker pills and both "N schools" counts.
   `comparableSchools` drops any school with `hasHighSchool: false` in
   `src/data/brands.ts`: Trinity Episcopal and Charlotte Prep.
2. **One default selection for every topic.** `COMPARE_DEFAULT_SCHOOLS` in
   `src/lib/metrics.ts` (six schools, two of them faith-based) is applied by
   `Compare.tsx` (a URL with no `?schools=`), by `Home.tsx:18` (grid cells) and by
   `SchoolDetail.tsx:725` (the per-topic button: this school plus the default six).
3. **Topic switching carries the selection.** `setTopic` navigates to
   `toCompare(t, selected)` with the current selection written into the URL. A reader who
   opens Compare on College Support and clicks the Faith pill would arrive with four
   non-religious columns.
4. **Two build gates assert what sits at the end of `VALUE_METRICS`.**
   `scripts/check_cup_ledger.mjs:377` requires the three `cup-*` rows to be the **last**
   three. `scripts/check_travel_compare_rows.mjs:69` (`TAIL_KEYS`) requires that only
   those three follow the travel rows. Appending faith rows fails both until they are
   updated.

### What parents ask (research, 2026-11-30)

Demand research covered DC Urban Moms, City-Data's Charlotte forum, Charlotte press and
school-choice guidance pages. **Reddit could not be read**: it blocks automated access, and
that was left alone. A forum post is a demand signal only, never a fact about a school.
The user then said to use judgment over what the forums show (2026-11-30).

Ranked by how often and how strongly each came up:

| Demand | What parents ask | Source |
|---|---|---|
| High | Who may enroll, and would a family outside the faith fit in | [DCUM 1151986](https://www.dcurbanmom.com/jforum/posts/list/1151986.page), [Catholic Education Arizona](https://catholiceducationarizona.org/articles/catholic-education-insights-on-what-parents-ask-before-enrolling/) |
| High | Chapel or Mass: how often, and must everyone attend | [DCUM 1147266](https://www.dcurbanmom.com/jforum/posts/list/1147266.page), [DCUM 854570](https://www.dcurbanmom.com/jforum/posts/list/854570.page) |
| High | Religion class: required every year, for credit, what it teaches | [DCUM 170733](https://www.dcurbanmom.com/jforum/posts/list/170733.page) |
| Medium, likely high for Charlotte's evangelical schools | Pastor's reference, a signed statement of faith, church membership | [DCUM 1241153](https://www.dcurbanmom.com/jforum/posts/list/1241153.page), [City-Data, Covenant Day thread](https://www.city-data.com/forum/charlotte/734582-covenant-day-school-matthews.html) |
| Medium | Denomination, and whether a church or diocese runs the school | [DCUM 882491](https://www.dcurbanmom.com/jforum/posts/list/25/882491.page), [City-Data 2007](https://city-data.com/forum/charlotte/38091-charlotte-area-christian-schools.html) |
| Medium | Member or parishioner tuition and admission priority | [DCUM 1151986](https://www.dcurbanmom.com/jforum/posts/list/1151986.page) |
| Low in forums | Teachers' faith, service hours, retreats, mission trips, the chaplain | [Fredericksburg Christian guide](https://fredericksburgchristian.com/blog/12-best-questions-to-ask-when-choosing-a-private-christian-school/) |

Charlotte-specific: a 2025 petition at Charlotte Catholic argued over weekly Mass and an
added required course ([Charlotte Ledger](https://www.thecharlotteledger.com/p/anger-intensifies-among-some-charlotte)),
so worship frequency and required courses are live local questions. A Barna study found
82% of current Christian-school parents call spiritual formation essential, against 26% of
prospective ones ([Barna, 2017](https://www.barna.com/research/parents-look-christian-schools/)).
The table serves families who want more faith and families who want less, so it states
neutral facts and ranks nothing.

**Judgment applied.** Teachers' faith, retreats and service hours are low in the forums but
the schools publish them clearly, and they are concrete commitments, so they are rows.
"How religious it feels", the share of students outside the faith, science teaching and
any comparison of doctrine are left out: they are subjective, or the schools do not publish
them.

## Decisions

- **The rows are appended at the very end of `VALUE_METRICS`**, after `cup-best`, in the
  order below. No overlay path shifts. Both tail assertions are updated (Step 6).
- **Every row is `compareOnly: true`, `noLead: true` and `textValues: true`.** No row has a
  "best" value: a parent who wants weekly chapel and one who wants none read the same row.
  The leader tint must never appear on this topic.
- **`values` lists exactly the six holders**, with no `null` keys for the other
  schools. `check:metrics` requires a key only for schools that hold the topic. A reader
  may add a non-holder as a column; its missing key renders "N/A", exactly as a `null`
  would.
- **"Not stated" is a cell value, not an N/A.** `null` renders "N/A", and the table
  footnote says N/A means "not in our research yet". A requirement we looked for and the
  school does not publish is the exact string `Not stated`, with a tooltip saying what the
  pages do and do not say. This follows the area's own rule: a gap is shown, never blank,
  and never "not required". An offering the school does not publish (a retreat, a
  service-hour rule) reads `None published`.
- **Every non-null cell carries a `quals` tooltip**, `kind: 'scope'`. Most cells are
  phrases, which `check:quals` flags without one.
- **No count of statement-of-faith articles appears anywhere**, in a value, sub-line, note
  or tooltip. Two schools' statements are printed with passages left out under the
  E-for-everyone rule, and the area's rule is to say nothing about what was left out. A
  count would say it. No row quotes doctrine.
- **The topic's default is derived, not typed.** A new set
  `COMPARE_HOLDER_DEFAULT_TOPICS` in `src/lib/manifest.ts` holds the one slug. For a topic
  in it, the default selection is every roster school with research for that topic
  (`docCount(topic, slug) > 0`), K–8 included. A seventh faith school joins the default
  with no code change.
- **The picker keeps every school (user, 2026-11-30).** On this topic it lists the eleven
  Compare schools plus Trinity, twelve pills, with the six holders on. A reader may add a
  non-religious school; its column reads "N/A" on every row. Charlotte Prep (K–8, no faith
  area) is not offered.
- **Trinity Episcopal joins Compare for this topic only.** Its K–8 exclusion exists because
  college and upper-school rows have no meaning for it. These rows do: chapel, Faith
  Studies, retreats and admission asks are all published for K–8. Its one inapplicable
  field, credits to graduate, is a sub-line it simply does not have. `comparableSchools`
  is unchanged, so Trinity is still absent from every other topic.
- **Selection follows the topic unless the reader changed it.** If the current selection
  equals the current topic's default, switching topic lands on the new topic's default. A
  selection the reader changed is carried, minus schools the new topic does not offer
  (Trinity, when leaving this topic). Entering this topic with a carried selection that
  holds **no** faith school lands on the six instead, since that table would be all
  "N/A". If nothing is left, the new topic's default applies.
- **No new chrome key.** A hint line under the picker was offered with the six-only picker
  and the user chose the other option, so it is not built. See *Open questions*.
- **The rows stay out of the `/add-school` floor**: `'faith-spiritual-life'` joins
  `FLOOR_EXCLUDED_TOPICS` in `scripts/coverage_floor.mjs`. The area is already out of the
  area floor, for the same reason: a non-religious candidate must not be marked down.
- **A new gate, `check:faithrows`**, ties the cells to the cards (Step 7). A card edit
  that flips a `notStated` status, or a new faith school, fails the build until the
  Compare cells follow.
- **No new source material.** Every cell restates a fact already on that school's faith
  cards, each cited in `source-material/faith-spiritual-life/<slug>/`. Nothing was fetched
  from a school site while planning, and no ingest is needed.
- **The area's standing rules bind the cells**: only the school's own public pages; no
  student named; no trip prices or exact travel dates; no statement on human sexuality;
  quotes char-for-char from the card.
- **The row set is the user's (2026-11-30).** The draft had ten rows. The user removed
  *Statement of faith*, added *Is chapel or Mass required?* directly **before** *Chapel or
  Mass*, and added *Mission trips*. That makes eleven. Mission trips sits after Service
  hours (our placement; the user named no position).
- **A fact is stated in one row.** Charlotte Catholic's Mass requirement lives in the
  "required?" row, not in Chapel or Mass. Mission trips live in their own row, not in
  Service hours tooltips.

## Approvals needed

**UX gate — GRANTED (2026-11-30).** The user asked for this in the `/plan` request ("we
should default the preselected schools to the 6 religious schools only for this
topic/research area") and settled the open points the same day:

1. **The eleven rows**, as Compare rows and metric keys. The user's words on the ten-row
   draft: "We can remove: Statement of faith. We can add: Is chapel or mass required and
   place that as the row before the 'Chapel or Mass'; Mission trips."
2. **Trinity Episcopal (K–8) on Compare for this topic only**: "Yes, six with Trinity".
3. **The picker**: "All schools, faith ones preselected". Not the six-only picker, and so
   no hint line.
4. **Taking the area off `COMPARE_DEFERRED_TOPICS`** follows from building the Compare
   experience at all. With it come the Compare pill, an eleventh home "What you can
   compare" cell and the "Compare on Faith & Spiritual Life" button on the six school
   pages. The user has not been shown these three by name: say so at the English review.

Cell wording is reviewed at the Phase 1 stop. Not needed: approval for the coverage-floor
exclusion (it keeps the bar where it is) or for the new gate.

**Deploy is not part of this plan.** Merge, then stop.

## Out of scope

- Learning Support and Read Reviews on Compare. Both stay deferred.
- A *Statement of faith* row. Drafted, then removed by the user (2026-11-30). The school
  pages keep each statement on What the School Believes.
- Any change to the faith cards, their data or their research files. If a cell cannot be
  supported by the card as shipped, leave the cell as the card supports it and report the
  gap; do not edit the card to fit.
- New research on any school. Rows "who leads spiritual life", "share of families outside
  the faith", science teaching and any comparison of doctrine.
- A dashed-chip style for "Not stated" cells. They are plain text cells with a tooltip.
- A hint line under the school picker, and any change to the "N/A" footnote wording.
- Charlotte Prep (K–8, not faith-based): it gains nothing here.
- The pre-rendered Compare page and sitemap (`scripts/seo_routes.mjs`): the indexed URL
  stays College Support with the eleven high schools.

## Steps

### Phase 1 — English

1. **Check the gate, then branch.** *Approvals needed* above records the user's
   approval (granted 2026-11-30). If that section has been changed to say otherwise, stop
   and ask. Then
   `git checkout main && git pull && git checkout -b feat/faithcompare`.

2. **Design it first in Claude Design.** Call `list_projects`. If the Claude Design MCP is
   not connected, stop and ask the user to reconnect (`/design-login`); never use an
   Artifact canvas. In project *Charlotte School Compare Website Design*
   (`5da24575-40bf-4787-8934-0fadfc56059f`), create **`Compare Schools - Faith & Spiritual
   Life.dc.html`**, modelled on the existing `Compare Schools - Sports.dc.html`. It shows:
   the topic pills with Faith & Spiritual Life active; the school picker with twelve
   pills, the six faith schools on; the eleven rows with value, sub-line and tooltip dot;
   a mostly "Not stated" row (Is chapel or Mass required? has five such cells) and one
   "None published" cell; no leader tint; the Research coverage band below; and one variant with a non-religious
   school added, its column all "N/A". Show it at 1280 px and at 390 px. Write path and limits:
   `.claude/docs/design-sync.md` and memory `claude-design-write-path`.

3. **Un-defer the topic and add the holder-default list** in `src/lib/manifest.ts`.
   - Delete `'faith-spiritual-life',` from `COMPARE_DEFERRED_TOPICS`. In the comment above
     it, replace the two Faith lines with: Faith & Spiritual Life was deferred 2026-11-26
     and moved onto Compare by plan `faithcompare`, opening on the schools that hold it.
   - Add, beside `comparableTopics`:
     - `export const COMPARE_HOLDER_DEFAULT_TOPICS: ReadonlySet<string> = new Set(['faith-spiritual-life'])`
     - `export function topicHolders(topicSlug: string): School[]` —
       `schools.filter((s) => docCount(topicSlug, s.slug) > 0)`: full roster, manifest
       order, K–8 included.
     - `export function compareSchoolsFor(topicSlug: string | null): School[]` — the
       schools the picker offers. For a holder-default topic: every roster school that is
       in `comparableSchools` **or** in `topicHolders(topicSlug)`, in manifest order
       (twelve today). Otherwise `comparableSchools`.
     - `export function compareDefaultSlugsFor(topicSlug: string | null): string[]` — for
       a holder-default topic, the `topicHolders` slugs; otherwise the `comparableSchools`
       slugs that are in `COMPARE_DEFAULT_SCHOOLS` (imported from `./metrics.ts`, which
       `manifest.ts` already imports from).
   - Extend the `comparableSchools` doc comment ("DERIVE FROM THIS, never from
     `schools`") to name `compareSchoolsFor` as the one sanctioned wider list, and why.
   - `comparableTopics` needs no change: five comparable schools hold the topic.

4. **Make Compare topic-aware** in `src/pages/Compare.tsx`.
   - Import `compareSchoolsFor`, `compareDefaultSlugsFor`, `topicHolders` and
     `COMPARE_HOLDER_DEFAULT_TOPICS`. Keep the `comparableSchools as allSchools` import
     only if something still needs it; otherwise remove it and rewrite the comment at
     lines 6–14.
   - After `activeTopic` is resolved, set `const pickable = compareSchoolsFor(activeTopic)`
     and use it everywhere `allSchools` is used today: the `selected` filter, both lines
     of `toggleSchool`, `cols`, the picker pills, and the `total` in
     `compare.schoolsLegend`.
   - Selection: `const topicDefault = compareDefaultSlugsFor(activeTopic)`. Then
     `wanted = cleared ? [] : schools.length ? schools : topicDefault`, and compute
     `selected` from `pickable`. **If `selected` is empty, `cleared` is false and
     `schools.length > 0`** (a link naming only schools this topic does not offer), fall
     back to `topicDefault`. A link that names a non-religious school on this topic is
     honored: the picker allows that column.
   - `setTopic(next)`: let `sameAsDefault` be true when `selected` and `topicDefault` hold
     the same slugs. If `sameAsDefault`, navigate to
     `toCompare(next, compareDefaultSlugsFor(next))`. Otherwise let `carried` be
     `selected` filtered to `compareSchoolsFor(next)`. Use `compareDefaultSlugsFor(next)`
     when `carried` is empty, **or** when `next` is a holder-default topic and no school
     in `carried` is in `topicHolders(next)`. Otherwise navigate with `carried`.
   - Nothing in the table body changes. The rows render through the existing
     `valueMetrics.map` with `CellQual`, and a column whose school has no key in `values`
     renders the existing "N/A" cell.

5. **Append the eleven rows** at the end of `VALUE_METRICS` in `src/data/metricValues.ts`,
   after `cup-best` and before the closing `]`. Open with a section comment: Faith &
   Spiritual Life rows, plan `faithcompare`, with the approval date; every cell restates
   `src/data/faithLife/<slug>.ts` and is held to it by `check:faithrows`; `compareOnly`
   because the section's strip is its own `stats`; `noLead` because no value is better;
   no article counts, ever.

   **Every row:** `topic: 'faith-spiritual-life'`, `compareOnly: true`, `noLead: true`,
   `textValues: true`, and `values` with exactly these six keys:
   `'carmel-christian'`, `'charlotte-catholic'`, `'charlotte-christian'`, `'covenant-day'`,
   `'hickory-grove-christian'`, `'trinity-episcopal'`.

   **Before typing each cell, open the card field named in "From" and confirm the cell
   claims nothing the card does not.** Quotes are copied char-for-char from the card,
   curly quotes included. The texts below were drafted from a summary of the cards with
   long fields cut short, so a quote may need its ending restored. They are English drafts
   for the Phase 1 review.

   School order in the tables: Charlotte Christian (CC), Hickory Grove (HG), Covenant Day
   (CD), Carmel Christian (CM), Charlotte Catholic (CCHS), Trinity Episcopal (TES).

   **Row 1: `faith-tradition`.** Label `Church tradition`. Note: *The Christian tradition
   each school belongs to. Beneath, the church or diocese that runs it, where the school
   names one.* From: `lead`, `beliefs.note`, `church`, `families`.

   | | value | sub | quals.text |
   |---|---|---|---|
   | CC | `Non-denominational` | `independent of any church` | The school says it “is not under the direction, influence or support of any particular church.” Its trustees, teachers and students come from various denominations. |
   | HG | `Baptist` | `a ministry of Hickory Grove Baptist Church` | The church started the school in 1995. Its pastors teach in chapel. |
   | CD | `Presbyterian (PCA)` | `a ministry of Christ Covenant Church` | The church is a congregation in the Presbyterian Church in America. Its elders appoint the school’s Board of Trustees. |
   | CM | `Baptist` | `a ministry of Carmel Baptist Church` | The school board is a committee of the church, made up of twelve church members. |
   | CCHS | `Catholic` | `Diocese of Charlotte` | One of the diocese’s schools in the Mecklenburg Area Catholic Schools (MACS) system. MACS handles admissions. |
   | TES | `Episcopal` | — | The school says its roots are “in the Episcopal Church”. Its pages name no sponsoring parish or diocese. |

   "Non-denominational" is our word in Charlotte Christian's `lead`. Check the research
   record in `source-material/faith-spiritual-life/charlotte-christian/` for the school's
   own word. If the school does not use it, use `Independent Christian`.

   **Row 2: `faith-family-faith`.** Label `A family’s faith at admission`. Note: *What each
   school’s public pages say about a family’s own faith when it applies. “Not stated”
   means the pages do not say. It does not mean “not required”.* From: `families`, the
   "When you apply" group.

   | | value | sub | quals.text | card row |
   |---|---|---|---|---|
   | CC | `Not stated` | — | The public pages do not say whether a parent must be a Christian or attend a church. Applicants to grades 5–12 answer written questions about their faith. | `A parent’s own faith` |
   | HG | `Not stated` | — | The public pages do not say whether a parent must be a Christian or belong to a church. The family interview covers the school’s mission and Statement of Faith. | `A parent’s own faith` |
   | CD | `One Christian parent` | `active in a local church` | The school partners with families where “at least one parent is a Christ-follower and is actively involved in a local Christian church.” Parents discuss their Christian testimony at the interview. | `A Christian parent` |
   | CM | `Christ-following families` | — | “Carmel serves families who are Christ-followers.” Both parents are interviewed about their faith. The pages do not say whether one parent or both must be Christian. | `Christ-following families` |
   | CCHS | `Not stated` | — | The public pages do not say whether a family must be Catholic to apply. The handbook says “not all our students are Catholic”. | `A family’s faith` |
   | TES | `Any faith or none` | — | The school nurtures students’ spirituality “whether they come from a certain faith tradition or no faith background”. It says “Our mission is not to convert”. | `Families of any faith` |

   **Row 3: `faith-pastor-reference`.** Label `Pastor’s reference to apply`. Note: *Whether
   the published application steps ask for a recommendation from the family’s pastor.*
   From: `families`, "When you apply".

   | | value | sub | quals.text | card row |
   |---|---|---|---|---|
   | CC | `Not stated` | — | None is listed in the published application steps or checklists. | `Pastor reference` |
   | HG | `Required` | `every grade` | Every grade’s checklist lists a recommendation form from the family’s pastor. | `Pastor reference` |
   | CD | `Required` | `grades JK–11` | If you do not know your senior pastor, another pastor, an elder, a deacon or a ministry leader who knows your family may write it. | `Pastor’s recommendation` |
   | CM | `Required` | — | “Recommendations from your family's pastor and student's teacher(s) are a required part of the admissions process.” | `Pastor’s recommendation` |
   | CCHS | `Not stated` | — | The public pages do not say whether admission asks for a pastor’s letter or proof of parish membership. | `Pastor’s letter or parish proof` |
   | TES | `Not stated` | — | The published application steps list no faith step. The online application is behind a login. | none (hand-checked against `The application steps`) |

   **Row 4: `faith-staff-faith`.** Label `Teachers must share the faith`. Note: *Whether
   the school’s public pages require teachers to hold its faith.* From: `families` (the
   staff group, or `families.note` for CC and HG).

   | | value | sub | quals.text | card row |
   |---|---|---|---|---|
   | CC | `Required` | — | “All individuals applying for employment must be willing to serve Christ in the daily performance of their duties and to fully support our statement of faith.” | `families.note` |
   | HG | `Required` | — | The job posting asks for a “Committed Christian in agreement with the school’s Statement of Faith” who is “Active in a local bible-believing church.” | `families.note` |
   | CD | `Required` | — | All staff “must subscribe to the Reformed faith and that doctrine as set forth in the Westminster Confession of Faith”. | `Staff` |
   | CM | `Required for teachers` | `and many staff roles` | “All faculty positions and many staff positions at Carmel Christian School require applicants to be practicing Christians and have a personal relationship with Jesus Christ.” | `Teachers and staff` |
   | CCHS | `Not stated` | — | The employment page describes “an immersive, accessible and authentically Catholic environment”. It does not state a faith requirement for staff. | `Teachers and staff` |
   | TES | `Not stated` | — | Job postings ask for “a commitment to our three primary values of scholarship, diversity, and spirituality”. The pages do not say whether staff must share a faith. | `Staff faith` |

   **Row 5: `faith-worship-required`.** Label `Is chapel or Mass required?`. Note:
   *Whether each school’s public pages say a student must attend. “Not stated” means the
   pages do not say. It does not mean “not required”.* From: `families`, the enrolled
   group. Added by the user (2026-11-30), placed directly before Chapel or Mass.

   | | value | sub | quals.text | card row |
   |---|---|---|---|---|
   | CC | `Not stated` | — | The public pages do not say whether chapel is required. | `Chapel attendance` |
   | HG | `Not stated` | — | The public pages do not say whether chapel is required. Students in grades 6–12 wear Honor Dress to chapel. | `Chapel attendance` |
   | CD | `Not stated` | — | The public pages do not say whether chapel is required. | `Chapel attendance` |
   | CM | `Not stated` | — | The public pages do not say whether chapel is required. | `Chapel attendance` |
   | CCHS | `Required` | `Catholic or not` | The handbook says “it is required that all students attend Mass demonstrating reverence and respect.” Juniors and seniors who miss more than two in a semester lose their exam exemptions. | `Mass` |
   | TES | `Not stated` | — | The school says “The entire Trinity Episcopal School community gathers” for Friday chapel. Its pages do not say whether a family may opt a child out. | `Opting out` |

   Five of the six cells read "Not stated". That is the honest answer and the user chose
   to show it. Each tooltip must say what the pages do and do not say, so the row never
   reads as our research being unsure.

   **Row 6: `faith-worship`.** Label `Chapel or Mass`. Note: *How often students gather
   for worship, on each school’s 2026–27 calendar.* From: `chapel`, `stats`.

   | | value | sub | quals.text |
   |---|---|---|---|
   | CC | `Weekly` | `each division has its own` | Lower School on Thursdays, Middle School on Tuesdays and Upper School on Wednesdays. The whole school gathers for four more chapels a year. |
   | HG | `10 a year` | `mostly Thursday mornings` | Eight split mornings and two all-school chapels. High schoolers also hear a devotion every Wednesday. |
   | CD | `Weekly` | `grouped by age` | Chapels have praise songs, Scripture and a message. The whole school also gathers in the church’s Worship Center. |
   | CM | `Weekly` | `Wednesdays or Thursdays` | Elementary on Wednesdays, middle and high school on Thursdays. Student praise bands lead the worship. |
   | CCHS | `Weekly Mass` | `Mass on campus 5 days a week` | All-School Mass is on Wednesdays, and Mass is said on campus the other four days. Adoration is held every Friday, and Confession is offered four days a week. |
   | TES | `Weekly` | `3 times a week in Middle School` | The whole school meets for K-8 Chapel on Fridays. Each Lower School group also has its own chapel every other week. |

   **Row 7: `faith-classes`.** Label `Bible or theology class`. Note: *How often a student
   takes a faith class. Beneath, the credits a high schooler needs to graduate.* From:
   `classes` (headline, group `tally`, note), `stats`.

   | | value | sub | quals.text |
   |---|---|---|---|
   | CC | `Every year, JK–12` | `4 credits to graduate` | “Students must complete a Bible class each year they are enrolled at Charlotte Christian School.” |
   | HG | `Every year, K–12` | `4 credits to graduate` | “Bible classes are mandatory at the elementary, middle, and high school levels”. Bible is 4 of the 27 credits needed to graduate. |
   | CD | `Every year, JK–12` | `3.5 units to graduate` | High schoolers “must be enrolled in a Bible course each year”. Bible is 3.5 of the 25 units needed to graduate. |
   | CM | `Every year, K–12` | `4 credits to graduate` | High schoolers “will be required to take a Bible Course each year they are enrolled.” Bible is 4 of the 27 credits needed to graduate. |
   | CCHS | `Every semester, 9–12` | `4.0 credits to graduate` | Eight theology courses, one each semester. Freshmen also take philosophy. |
   | TES | `Every week, K–8` | — | Faith Studies covers the Bible and world faiths. Each Middle School grade has its own course, ending with World Religions in 8th grade. |

   Hickory Grove's span follows the school's own tile ("from kindergarten through 12th
   grade"); its `verify` note records the TK conflict. Do not write TK.

   **Row 8: `faith-retreats`.** Label `Retreats`. Note: *Which students go on a faith
   retreat, as each school publishes it.* From: `retreats`, and `families` for whether it
   is expected.

   | | value | sub | quals.text |
   |---|---|---|---|
   | CC | `Every division` | `included in tuition` | Lower School has a full day on campus. Middle School goes to Carolina Point and Upper School to Windy Gap, both in the North Carolina mountains. |
   | HG | `None published` | — | The school’s pages describe no retreat. |
   | CD | `Middle and high school` | `included in tuition` | Both start each year with a retreat at Windy Gap. |
   | CM | `Middle and high school` | `every student expected` | A fall retreat at Windy Gap, a Young Life camp in the North Carolina mountains. Younger grades have a spiritual emphasis week. |
   | CCHS | `Every grade, every year` | `required` | At Camp Thunderbird. The school says “Grade level retreats are mandatory and part of the CCHS curriculum.” |
   | TES | `Middle School` | — | A 6th-grade retreat to Camp Kanuga and a one-day Middle School retreat. The school does not say what happens on either. |

   Season and year only, never a date; no price.

   **Row 9: `faith-service-hours`.** Label `Service hours required`. Note: *The service
   hours a student must complete, where the school publishes a number.* From: `service`
   (entries and note), `stats`, `families`.

   | | value | sub | quals.text |
   |---|---|---|---|
   | CC | `Encouraged` | `no number published` | “Beginning in sixth grade, students are encouraged to earn service hours each year”. The class of 2026 earned 12,556 hours in the Upper School. |
   | HG | `None published` | — | The school’s pages give no service-hour requirement. Each quarter, the whole school gives to a local ministry or cause. |
   | CD | `None published` | — | The school publishes no service-hour requirement. Middle schoolers spend two days a year serving local ministries and nonprofits. |
   | CM | `20 a year` | `in high school` | High schoolers log their hours on a form for the Guidance Office. They also spend Impact Week each year on a mission, academic or internship project. |
   | CCHS | `70 to graduate` | `at least 5 a year at a parish` | Freshmen submit 10 hours, and sophomores, juniors and seniors 20 each year. The handbook requires them of all students, “Catholic or non-Catholic”. |
   | TES | `None published` | — | The school publishes no service-hour requirement. Each grade from kindergarten to 7th works with a named community partner. |

   Charlotte Catholic's 70 must match the Student Clubs Compare cell that already states
   it (`metricValues.ts`, about line 1886).

   **Row 10: `faith-mission-trips`.** Label `Mission trips`. Note: *Mission trips the
   school runs, and whether a student must take one.* From: `service` (entries and note),
   `families`. Added by the user (2026-11-30).

   | | value | sub | quals.text |
   |---|---|---|---|
   | CC | `Offered` | `grades 9–12` | “The upper school offers various local, regional, and international mission trip opportunities throughout the year, including during Winterim.” |
   | HG | `Every senior class` | `Dominican Republic` | “Our seniors serve together annually on a mission trip to the Dominican Republic.” The rest of the high school serves locally that week. |
   | CD | `Offered` | — | Students “have been on school-sponsored mission trips to Spain, Haiti, Belize, and Pine Ridge Reservation in South Dakota.” |
   | CM | `Required to graduate` | `high school` | To graduate, a high schooler takes a mission trip. Impact Week mission trips can be local, national or international. |
   | CCHS | `Offered` | `two planned for 2027` | The Dominican Republic in spring 2027 and Kentucky in summer 2027. |
   | TES | `None published` | — | The school publishes no mission trip. 8th grade ends with an advocacy trip to Washington, D.C. |

   Season and year only, never a date; no price. Hickory Grove's value says what the
   school publishes (seniors go each year). Its pages do not call the trip required, so
   the cell must not either.

   **Row 11: `faith-church-members`.** Label `For members of the school’s church`. Note:
   *A tuition discount or an earlier application date for members of the church or
   parishes tied to the school.* From: `church` rows, `families`, `stats`.

   | | value | sub | quals.text |
   |---|---|---|---|
   | CC | `No sponsoring church` | — | No one church runs the school, so there is no member discount. |
   | HG | `Apply two weeks earlier` | — | Applications opened on November 2, 2026, for church members, Early Education Center students and siblings, and on November 16 for all new families. |
   | CD | `$400 off per student` | `grades JK–12` | For students whose parents are members of Christ Covenant Church. The family affirms its membership during enrollment. |
   | CM | `$600 off per child` | — | For members of Carmel Baptist Church. |
   | CCHS | `Parish subsidy` | — | The MACS Parish Subsidy Program “provides assistance to qualified participating Catholic parishioners with children attending MACS.” |
   | TES | `No church named` | — | The school’s pages name no sponsoring parish or diocese. Financial aid is “based on demonstrated need”. |

   The money figures are typed US-style and pass through `localizeMoneyText()` at render,
   like every other cell. Charlotte Christian's second sentence ("so there is no member
   discount") is an inference: keep it only if a school page supports it, otherwise end the
   tooltip after "No one church runs the school."

6. **Update the two tail assertions.**
   - `scripts/check_cup_ledger.mjs` (about line 377): the `cup-*` rows are no longer last.
     Assert instead that the three are contiguous, in order, and that every row after them
     has `topic === 'faith-spiritual-life'`. Update the header comment near line 25
     ("contiguous and last").
   - `scripts/check_travel_compare_rows.mjs`: the tail check (lines 181–184) compares the
     full tail with `TAIL_KEYS`. Change it to compare only the **non-faith** tail with
     `TAIL_KEYS`, and update the comment at line 67. `check:faithrows` owns the faith
     rows' placement.

7. **Add the gate `scripts/check_faith_compare_rows.mjs`**, script `check:faithrows` in
   `package.json`, chained into `build` directly after `check:travelrows`. Model it on
   `check_travel_compare_rows.mjs`. It imports `VALUE_METRICS` and each
   `src/data/faithLife/<slug>.ts` (listing the directory, skipping `README.md`; do not
   import `faithLife.ts`). It asserts:
   - the faith rows are exactly the `KEYS` list, in order, contiguous and **last** in
     `VALUE_METRICS`;
   - every row is `compareOnly`, `noLead` and `textValues`;
   - every row's `values` keys equal the set of data files in `src/data/faithLife/`, so a
     seventh faith school fails until its cells are added;
   - no cell is `null`, and every cell has a `quals` entry;
   - **status link**: for rows 2, 3, 4 and 5, a `LINKS` table maps each
     school to the `families` row label in the tables above. The linked row must exist,
     and the cell is `Not stated` **if and only if** that row's `status` is `'notStated'`.
     A school marked "none" or `families.note` in the tables is skipped by name, with a
     comment saying why;
   - `faith-retreats` is `None published` if and only if the program has no `retreats`
     card;
   - `faith-worship-required` sits directly before `faith-worship`;
   - `faith-tradition`: where the program has a `church` card, the sub-line contains
     `church.church`;
   - `faith-classes`: for the five high schools, the sub-line's leading number equals the
     `stats` tile whose label matches `/(credits|units) to graduate/`;
   - `faith-service-hours`: Carmel's and Charlotte Catholic's leading numbers equal their
     `stats` tiles for service hours;
   - no value, sub-line, note or tooltip in these rows matches `/\b(articles?|tenets?)\b/i`
     or a number followed by "points" (the no-count rule in *Decisions*).

   Prove the status link with a negative test: flip one `status` in a data file, confirm
   the message names that school and row, then `git diff` the file back to clean.

8. **Send the school-page button and the home cell to the right schools.**
   - `src/pages/SchoolDetail.tsx`: `compareSlugs` (line 725) is one list for every topic.
     Compute the link per topic: for a topic in
     `COMPARE_HOLDER_DEFAULT_TOPICS`, use `compareDefaultSlugsFor(t.slug)`; otherwise the
     existing list. Change the button
     condition (about line 1383) to
     `(comparable || COMPARE_HOLDER_DEFAULT_TOPICS.has(t.slug)) && !COMPARE_DEFERRED_TOPICS.has(t.slug)`,
     so Trinity's faith section gets the button and no other Trinity section does. Update
     the two JSX comments above it.
   - `src/pages/Home.tsx`: in the grid's `href` and `onClick` (about lines 137–140), use `compareDefaultSlugsFor(topic.slug)` for a holder-default topic and `compareSlugs`
     otherwise.

9. **No chrome change.** The topic label, `school.compareOn`, the research-coverage row
   label and `compare.qual.scope` already exist in all ten catalogs. Confirm with
   `npm run check:chrome`; do not add a key.

10. **Keep the rows out of the floor.** In `scripts/coverage_floor.mjs` add
    `'faith-spiritual-life'` to `FLOOR_EXCLUDED_TOPICS` (line 54) and extend its comment:
    only a faith-based school can hold these rows, same reason as `FLOOR_EXCLUDED_AREAS`.

11. **Register the dependency.** In `scripts/data_dependents.json` add an entry
    `faith-spiritual-life`: triggers `src/data/faithLife/**` and
    `source-material/faith-spiritual-life/**`; under `review`, the eleven `faith-*` rows in
    `src/data/metricValues.ts` (typed restatements of the cards); commands
    `npm run check:faithrows`.

12. **Check the browser audits build the right URL.** Grep `scripts/audit_*.mjs` and
    `scripts/audit_scope.mjs` for how a Compare page is opened per topic. If the URL
    carries the eleven comparable slugs, the faith topic loads with eleven columns, six of
    them all "N/A", and without Trinity. Make the faith topic open with its own six, or
    with no `?schools=`.

13. **Update the documents that say the area is off Compare.**
    - `scripts/gen_data_schema.mjs`: the comments at about lines 236–240, and the prose at
      about 1132, 1218 and 1236. Say Faith & Spiritual Life is on Compare, opening
      on the six schools that hold it, K–8 holder included, and add the cell rules
      to the faith section: "Not stated" and "None published" never N/A; no article
      counts; every cell restates a card and is gated by `check:faithrows`. Then
      `npm run schema`, and read the generated faith Compare table: if it prints a fill
      rate over eleven schools, fix the generator to use the six holders.
    - `src/data/faithLife/README.md` (opening paragraph) and the header comment of
      `src/data/faithLife.ts` (lines 12–14).
    - `CLAUDE.md`: the last sentence of the Faith & Spiritual Life section's rules
      paragraph ("It is off Compare…"), and one sentence in the `/add-school` section
      beside the Global Exposure floor exclusion.
    - `.claude/skills/faith-life/SKILL.md` (lines 77–78): replace "Compare stays off" with
      a step: a new faith school needs its eleven Compare cells, drafted in the plan from the
      cards, and `check:faithrows` fails the build until they exist.
    - `.claude/SKILLS.md`: the `faith-life` entry's "updated" line, in this same PR.

14. **Verify, review, commit, stop.** Run the Phase 1 verification. `/implement` then runs
    its adversarial review. Commit with explicit paths, push, open the PR, set the INDEX
    row to **English shipped**.

**→ STOP. `/implement` ends its turn here and waits for the user's review.** Nothing below
runs until the user confirms the English wording of the labels, notes, cells and tooltips.

### Phase 2 — Every other locale

Only after that confirmation. Mechanism: `.claude/docs/prose-translation-architecture.md`.
Precedent: `globalcompare` (new phrase rows appended to `VALUE_METRICS`) and `allcommits`
Phase 2. Prose locales are `PROSE_TRANSLATED` in `src/lib/i18n.ts`: es, bn, ht, te, fr,
fa, it, hi, ar.

1. **Splice `metric-values`** for each of the nine:
   `node scripts/i18n_splice_work.mjs --lang <l> --topic metric-values`. The rows are
   appended, so no existing path moves: expect every existing unit kept, none dropped, and
   only new units added (eleven labels, eleven notes, the cell values, sub-lines and tooltips).
   Record the counts. A dropped unit means something shifted: stop and find it.

2. **Translate the new units**, one agent per locale in its own private directory
   (memory: `parallel-locale-agents-collide`), with these rules in each brief:
   - `Not stated` takes the locale's existing wording for the NOT STATED chip in
     `src/locales/<l>.json` (the `notStated` key beside `"tally"`), in sentence case where
     the script has case. `Required` and `None published` read the same on every row
     within a locale.
   - Figures are copied char-for-char: `$400`, `$600`, `3.5`, `4.0`, `12,556`, `JK–12`,
     `K–8`, `9–12`, `JK–11`, `2026–27`. Dates translate and their digits do not
     (`November 2, 2026`; see "Dates and session labels" in `src/data/overlays/NOTES.md`).
   - Church, school and program names stay as the school prints them: `Hickory Grove
     Baptist Church`, `Christ Covenant Church`, `Carmel Baptist Church`, `Diocese of
     Charlotte`, `MACS`, `Windy Gap`, `Camp Thunderbird`, `Faith Studies`, `Westminster
     Confession`, `Baptist Faith and Message`, `PCA`. Use the spelling each locale's
     `faith-spiritual-life` work file already uses for the same name.
   - Quoted school text is translated the way the same quote already reads in that
     locale's `faith-spiritual-life` overlay. Match it; do not re-translate.
   - No student is named, and no rule of the area is relaxed in translation.

3. **Chrome: nothing to translate.** Phase 1 added no key.

4. **Build the overlays** (`node scripts/i18n_build_overlay.mjs` per locale for
   `metric-values`) and run the Phase 2 verification.

5. **Re-capture the design files from the built app** (`design:capture` → write →
   `design:verify`, per `.claude/docs/design-sync.md`), so the project shows what shipped:
   - `Compare Schools - Faith & Spiritual Life.dc.html`, from
     `/compare/?topic=faith-spiritual-life` with the six slugs in `?schools=`;
   - `Home.dc.html` (an eleventh "What you can compare" cell);
   - `Faith & Spiritual Life Section.dc.html`, `Faith & Spiritual Life Section - Covenant
     Day.dc.html` and `Faith & Spiritual Life Section - Carmel Christian.dc.html` (the
     section header gains the Compare button).
   Add the capture command for the new file to `design-sync.md` and a row to
   `As Built - Index.md`.

6. **Commit, push, merge.** `gh pr merge --squash --delete-branch`, then
   `git checkout main && git pull`. Set the INDEX row to **Implemented** with the PR link
   and add `## Implementation notes` here for anything that deviated. Then stop: "merged —
   ready to deploy whenever you want it". **Do not deploy.**

## Files touched

| File | Change |
|---|---|
| `src/lib/manifest.ts` | edit — un-defer the topic; add `COMPARE_HOLDER_DEFAULT_TOPICS`, `topicHolders`, `compareSchoolsFor`, `compareDefaultSlugsFor` |
| `src/pages/Compare.tsx` | edit — topic-aware school list, default and topic switch |
| `src/pages/SchoolDetail.tsx` | edit — per-topic compare link; button on Trinity's faith section |
| `src/pages/Home.tsx` | edit — faith cell opens on the six |
| `src/data/metricValues.ts` | edit — eleven rows appended |

| `scripts/check_faith_compare_rows.mjs` | new — the `check:faithrows` gate |
| `package.json` | edit — `check:faithrows`, chained into `build` |
| `scripts/check_cup_ledger.mjs`, `scripts/check_travel_compare_rows.mjs` | edit — tail assertions |
| `scripts/coverage_floor.mjs` | edit — `FLOOR_EXCLUDED_TOPICS` |
| `scripts/data_dependents.json` | edit — new entry |
| `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | edit, then regenerate |
| `src/data/faithLife.ts`, `src/data/faithLife/README.md` | edit — comments and README |
| `CLAUDE.md`, `.claude/skills/faith-life/SKILL.md`, `.claude/SKILLS.md` | edit |
| `src/data/overlays/metric-values.<l>.json` and the nine work files | Phase 2 |
| `.claude/docs/design-sync.md` | edit — new capture command |
| `.claude/plans/INDEX.md`, this file | status and notes |

## Verification

### Phase 1 — English

- [ ] `npx tsc -b` — clean (trust `tsc -b`, not `tsc --noEmit`).
- [ ] `npm run build` — succeeds, which runs `check:faithrows`, `check:cup`,
      `check:travelrows`, `check:schema`, `check:consistency`, `check:chrome`,
      `check:live`, `check:runtime`, `check:spelling` and `check:seo`.
- [ ] `npm run check:metrics` — no "has no entry for" line for any `faith-*` row.
- [ ] `node scripts/check_qual_coverage.mjs --strict` — exits 0.
- [ ] `npm run coverage:floor` — Davidson Day still 34/46, and the eleven keys are listed
      under "Not counted".
- [ ] The plain-language hook passed on every note and tooltip (no jargon flag, no
      sentence over 30 words).
- [ ] The `check:faithrows` negative test (Step 7) failed for the right reason and the
      data file is back to clean.
- [ ] Browser, `npm run build && npx vite preview`, at 1280 px:
  - `/compare/?topic=faith-spiritual-life` opens with six columns, Trinity among them,
    the legend reads "Schools (6 of 12)", twelve pills show with six on, and no cell is
    tinted as a leader.
  - Every cell opens its tooltip. "Not stated" and "None published" cells are text, never
    "N/A".
  - Turn Providence Day on: its column reads "N/A" on all eleven rows and on the Research
    coverage row. Turn it off again.
  - `/compare/` (College Support) is unchanged: its default six, eleven pills, no
    Trinity.
  - From an untouched College Support view, click the Faith pill: the six faith schools
    appear. Click back: the general default returns.
  - On Sports, select only Providence Day and Charlotte Latin, then click Faith: the six
    appear, not two "N/A" columns.
  - On Sports, select only Charlotte Christian and Providence Day, then click Faith: both
    carry over.
  - On Faith, turn two schools off, then switch to Sports: the remaining high schools
    carry over and Trinity is dropped.
  - `/compare/?topic=faith-spiritual-life&schools=charlotte-prep` shows the six, not the
    "select at least one school" message.
  - `/compare/?topic=sports&schools=trinity-episcopal` does not show Trinity.
  - Each of the six school pages shows "Compare on Faith & Spiritual Life" in that
    section and it opens the six. Trinity's page shows the button on that section only.
  - Home shows an eleventh "What you can compare" cell, it opens the six, and the grid has
    no stray gap at 1280 px or 390 px.
- [ ] `npm run audit:mobile` — no new overflow from this branch. (Compare already
      overflows at phone widths; memory `compare-page-overflows-at-phone-widths`. Report
      whether six columns of phrases make it worse.)
- [ ] `npm run audit:cardlink` and `npm run audit:pageviews` — a topic switch is still one
      page-view, with no extra `pushState`.

### Phase 2 — Locales

- [ ] `npm run check:live` and `npm run check:runtime` — every stamp resolves; the splice
      counts show nothing dropped.
- [ ] `python3 scripts/check_figures.py --topic metric-values` per locale, then
      `npm run check:sepdrift -- --lang <l>`, `npm run check:digits`, `npm run check:dates`,
      `npm run check:chrome`, `npm run check:bidi`.
- [ ] `node scripts/check_work_integrity.mjs` for wrong-language prose. It reports
      spliced units; confirm those by stamp (memory `comparerows-shipped`).
- [ ] `npm run audit:daterender` and `npm run audit:moneyrender`, each logged to a file,
      never piped through `tail`. Hickory Grove's two dates and the `$400` / `$600` cells
      are what they should catch.
- [ ] Browser, the faith Compare page in **fa** and **ar** (grade bands such as `JK–12`
      and `2026–27` read left to right inside the right-to-left cell), in **hi** and
      **te** (`12,556` in a tooltip stays 3-3-3 as typed), and in **es** or **fr** (the
      discounts render as localized money).
- [ ] `design:verify` passes for all five re-captured files.

## Risks

| Risk | Mitigation |
|---|---|
| A reader lands on Faith with only non-religious columns after a topic switch | The topic-switch rule in Step 4, checked by the browser walk in Phase 1 |
| A non-religious school's "N/A" column reads as a research gap, since the footnote says N/A means "not in our research yet" | The six are the default, so a reader sees this only after adding a school. Raise the footnote and a hint line at the English review (*Open questions*) |
| Trinity leaks onto another Compare topic | `compareSchoolsFor` returns `comparableSchools` for every other topic; the `?topic=sports&schools=trinity-episcopal` check proves it |
| A cell says more than its card | Each cell is re-read against its card field before typing; `check:faithrows` ties status cells to the card |
| A row hints at what a statement of faith leaves out | No counts anywhere; the gate's pattern check |
| "Not stated" makes the site sound unsure of itself | Each tooltip says what the school's pages do and do not say; this is the area's approved NOT STATED rule, moved to Compare. The user chose to show the row with five such cells (2026-11-30); judge it rendered at the English review |
| A code path still treats Compare's roster as one list | Step 12 greps the audits; `head.ts` builds its canonical from the URL and needs no change |
| The schema generator prints a wrong fill rate for six-school rows | Step 13 reads the regenerated table and fixes the generator |

## Open questions

- **Is "Non-denominational" Charlotte Christian's own word?** — **default:** check the
  research record; if it is not the school's word, use `Independent Christian`.
- **Does Hickory Grove publish a church-member tuition discount?** The faith cards hold
  only the earlier application date. — **default:** keep `Apply two weeks earlier`; if the
  Financial Aid card already states a discount, add it to the tooltip from that card.
- **Should the picker carry a one-line hint on this topic, or the "N/A" footnote be
  reworded here?** A non-religious school added by the reader shows "N/A" on every row,
  and the footnote reads "not in our research yet". — **default:** build neither; show
  the user the rendered column at the English review and ask.
- **Should "Not stated" look like the dashed chip on the school page?** — **default:** no,
  plain text with a tooltip. Raise it at the English review if the design shows it would
  read better.

## Implementation notes

### Phase 1 (2026-11-30)

Built as planned, with these deviations and defaults:

- **Defaults applied.** "Non-denominational" is Charlotte Christian's own word (2026–27
  Academic & Student Profile, in its research record), so it stays. Hickory Grove keeps
  `Apply two weeks earlier`: its Admissions card says the early window is "not a discount".
  Charlotte Christian's row-11 tooltip ends after "No one church runs the school.", since
  "so there is no member discount" was our inference.
- **Cell wording tightened against the cards.** Carmel's row-2 tooltip is two sentences, not
  three (a `quals` tooltip is at most two). Charlotte Christian's retreat tooltip says "a full
  day of Camp S.L.A.M." rather than "on campus", which the card does not say.
- **`setTopic` also resets `cleared`.** Without it, a reader who deselected every school and
  then switched topic kept an empty table, because `cleared` outlived the navigation.
- **The date and money audits now visit the faith Compare page** (`COMPARE_TOPICS` in both,
  `ALL_COMPARE` in `audit_scope.mjs`), opened with no `?schools=` so it lands on the six
  (`HOLDER_DEFAULT_COMPARE` in `audit_scope.mjs`, a mirror of the manifest set, which plain
  Node cannot import). Before, neither audit saw the topic, and its `$400` / `$600` cells and
  Hickory Grove's dates are what Phase 2's runs should catch.
- **The schema doc keeps `6/13` on the faith rows (review #2).** Every Compare row in that doc
  is counted over the whole roster (`11/13` on Course Offerings, `6/13` on Global Exposure),
  so `6/13` follows the convention and is accurate: all six holders filled. A `/6` on one table
  would read differently from every other.
- **`check_qual_coverage --strict` exits 1, for a pre-existing reason (review #12):** the
  untouched Arts cell `advanced-arts-coursework` › Carmel Christian (`1 AP + 3 Honors`). No
  faith cell is flagged.
- **`design:verify` reports a one-byte difference** on the new design file: the preview
  server's injected block sits right after `<head>`, and the check strips it leaving a newline
  this file never had. Stripping the block exactly gives a byte-identical file.
- **`audit:pageviews` has no topic-switch step.** It covers a Compare school toggle (1 view);
  `setTopic` makes exactly one `navigate()` call, the same path.
- **Results.** `npm run build` passes with every gate, `check:faithrows` included; its negative
  test (Covenant Day's Chapel attendance flipped to published) failed naming that school and
  row, and the file was restored. `coverage:floor` still gives Davidson Day 34/46. The browser
  walk passed every Phase 1 check (six columns, legend "Schools (6 of 12)", 66 cells with
  66 tooltips, 13 "Not stated" and 5 "None published" cells, no N/A, no leader tint, every
  topic-switch and URL case). At 390 px the faith page is 1240 px wide, the same as Global
  Exposure (College Support 1199): the known Compare overflow, not made worse. The Home grid
  now leaves one empty slot at 1280 px where it left two. `audit:mobile`, `audit:cardlink`
  (853 links) and `audit:pageviews` pass.
- **Four cells differ from the Step 5 tables, after the adversarial review (2026-11-30).**
  The tables above keep the draft; `metricValues.ts` holds what ships:
  - `faith-worship` › Trinity tooltip: "The whole school meets for K-8 Chapel on Fridays.
    Lower School students also have chapel “biweekly”, grades K–2 on Tuesdays and grades 3–5
    on Thursdays." ("every other week" was an inference the card does not print.)
  - `faith-retreats` › Carmel tooltip: "…Elementary and middle school also have a spiritual
    emphasis week." (was "Younger grades").
  - `faith-mission-trips` › Covenant Day: value `Has run trips`, sub `no 2026–27 trip
    listed`, tooltip adds "The school does not list the years." (was `Offered`, which read
    as current).
  - `faith-mission-trips` › Hickory Grove: value `Seniors, every year` (was `Every senior
    class`, which could read as every senior goes).

### Adversarial review 2026-11-30

- **Pass 1** (commit reviewed `23241076`): 12 found, 12 confirmed, 0 rejected; the developer
  picked all 12, all fixed in `baff1153`.
  - #1 (R1) must-fix: Trinity chapel tooltip printed the card's unprinted "every other week" inference — fixed.
  - #2 (R2) should-fix: schema doc `6/13` with no note — fixed (note above; convention kept).
  - #3 (R3) should-fix: schema K-8 table cell said "excluded entirely" — fixed.
  - #4 (R4) should-fix: CLAUDE.md K-8 gate said zero Compare rows — fixed.
  - #5 (R5) should-fix: /add-school skill lacked the faith floor exclusion and K-8 exception — fixed (outside the plan's scope; developer chose it).
  - #6 (R6) should-fix: faith-life skill Phase 2 lacked the `metric-values` splice — fixed.
  - #7 (R7) should-fix: Covenant Day "Offered" read as current — fixed.
  - #8 (R8) minor: Carmel retreat "younger grades" — fixed.
  - #9 (R9) minor: Hickory Grove "Every senior class" — fixed.
  - #10 (R10) minor: three stale comments — fixed.
  - #11 (R11) minor: CLAUDE.md dependents count, check:metrics skip note — fixed.
  - #12 (R12) minor: `check_qual_coverage --strict` pre-existing failure — fixed (recorded above).
- **Pass 2** (fix diff `23241076..baff1153`): 4 found, 4 confirmed, 0 rejected; the developer
  picked all 4, fixed in `1a1ef5ca`, **fixed, not re-reviewed**.
  - #1 (R1) should-fix: plan tables showed the four old cells — fixed (note above).
  - #2 (R2) should-fix: SKILLS.md add-school body said K-8 has zero Compare rows — fixed.
  - #3 (R3) minor: faith-life skill said "one exception" for design re-captures — fixed (two).
  - #4 (R4) minor: three more "excluded entirely" comments — fixed.
- **Pass 3** (developer request, past the two-pass cap; fix diff `baff1153..1a1ef5ca`): 1 found,
  1 confirmed, 0 rejected; the developer picked it, **fixed, not re-reviewed**.
  - #1 (R1) minor: `brands.ts` and `highSchoolPlacement.ts` comments still said K-8 is excluded
    from Compare "entirely" — fixed.
- **Pass 4** (developer's standing ask to review unreviewed changes; fix diff
  `1a1ef5ca..5f62b8cc`, the pass-3 comment fix plus the dashed chip): 1 found, 1 confirmed,
  0 rejected; the developer picked it, **fixed, not re-reviewed**.
  - #1 (R1) must-fix: `.mark-gap` kept `letter-spacing: 0.06em` in bn/te/fa/hi/ar, which cuts
    Devanagari and Bangla headstrokes and Arabic-script joins once Phase 2 translates the chip
    — fixed by adding it to the non-Latin reset list beside `.ls-code` (computed `normal` in
    all five, checked in a browser).
- **Open:** none.

### English review decisions (2026-11-30)

- **The N/A column for a non-religious school stays as is** (user): no hint line under the
  picker and no footnote change on this topic.
- **"Not stated" and "None published" cells use the dashed chip** (user: "yes, please do the
  dashed style. I like it"), reversing this plan's *Out of scope* line. Designed first: the
  Claude Design file *Compare Schools - Faith & Spiritual Life* was rewritten with the chip
  and byte-verified. Built as `GAP_VALUES` / `isGapCell()` in `src/data/metricValues.ts`
  (matched on the English value, so it holds in every locale), a `gap` class on the cell and
  `.mark-gap` in `src/index.css`, copied from `.ls-code[data-tone='ns']`. No new chrome key:
  the text is the cell's own value, uppercased by CSS. No other Compare row uses either value.

### Phase 2 (2026-11-30)

The user approved the English and asked for Phase 2 only. Built as planned, with these
deviations:

- **The extractor stopped on Trinity.** Trinity Episcopal is a Compare column for the first
  time, so `values.trinity-episcopal` and `subs.trinity-episcopal` were UNCLASSIFIED and the
  splice's extract exited 1. Phase 1 never ran the extractor, so it could not see this. Fixed in
  `scripts/i18n_fields.mjs` beside the other slugs. `quals.trinity-episcopal.kind` was added as
  a skip too: `kind` is prose globally, so without the entry the enum key would have been
  extracted silently, with no warning.
- **Splice:** 923 kept, 152 added, 0 dropped in each of the nine locales. Every kept unit's
  `t` is identical to `HEAD` by stamp. No `t` is empty, and none carries a bidi mark.
- **Translation:** nine agents, each with a private scratch folder, keyed by stamp. Two
  wordings were corrected centrally: fr `prêchent` (preach) went back to `enseignent`, to match
  the English "teach"; es "no 2026–27 trip listed" became `ningún viaje publicado para 2026–27`,
  since `ningún viaje en 2026–27` read as "no trip that year".
- **Checks:** `check:runtime` and `check:live` pass for all 9 locales. `check_figures.py`,
  `check:sepdrift`, `check:dates`, `check:chrome` and `check:bidi` are clean, and
  `check:digits` reports 0 of 1,368 to review. `i18n:leaks` shows nothing new (the one
  `metric-values` line is the older `Ivy Plus` keep). `check:work` reports "923 → 1075" on all
  nine. That is expected after a splice, and its real concern was checked by stamp as above.
  A script-identity scan of the 152 new units found no wrong-language prose once the Bangla
  danda (U+0964) is excluded. Italian keeps `high school` in English, as it does 67 times
  elsewhere. `npm run build` passes, and `audit:daterender` (full sweep, 9 locales) is clean.
- **Browser:** headless Chrome showed the faith Compare page in all nine locales with six
  columns and 14 rows, 18 dashed chips translated (`letter-spacing: normal` in bn/te/hi/fa/ar),
  no run of English, `JK–12` and `12,556` as typed, and `$400` / `$600` rendered as localized
  money. The user's own Chrome machine-translated the page back to English, so it could not be
  used.
- **Design re-capture at `d55507de`:** *Compare Schools - Faith & Spiritual Life*, *Home* and
  the three Faith & Spiritual Life section files were written and each verified byte for byte
  with `design:verify`. `app-css/` chunks 2–4 were re-written for the `.mark-gap` rule, since
  the chunk boundaries had moved; chunk 1 was unchanged. *As Built - Index.md* gained a row for
  the new file and a re-capture note on the four others. `design-sync.md` gained the capture
  command and an inventory row.
