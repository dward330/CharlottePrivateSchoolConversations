# Faith & Spiritual Life — per-school data

One file per school, `<slug>.ts`, exporting a `FaithLifeProgram` (types and the card
registry are in [`../faithLife.ts`](../faithLife.ts)). Charlotte Christian School was the
first school (2026-11-26, plan `faithlife`). Hickory Grove Christian School is the
second (2026-11-26, plan `hgfaithlife`), Covenant Day School the third (2026-11-27,
plan `cdfaithlife`), Carmel Christian School the fourth (2026-11-28, plan
`cmfaithlife`), Charlotte Catholic High School the fifth (2026-11-29, plan
`cchsfaithlife`), Trinity Episcopal School the sixth (2026-11-30, plan
`tesfaithlife`) and SouthLake Christian Academy the seventh (2026-12-28, plan
`faithsouthlake`). Trinity is the first Episcopal and the first K–8 school in the area.
It has no Sponsoring Church card, because no school page names a sponsoring parish or
diocese, and no statement of faith, because the school publishes none. SouthLake is the
first school whose church tie is an affiliation rather than a ministry: its Sponsoring
Church card carries the school's own word, "affiliated". The area is for
faith-based schools only. It
is on Compare (plan `faithcompare`, 2026-11-30) through eleven `faith-*` rows in
`src/data/metricValues.ts`, and Compare opens that topic on the schools that hold the
area, Trinity (K–8) included. Every cell restates a card here, and `npm run
check:faithrows` (in the build) fails until a new school has its eleven cells and its
requirement cells agree with its What It Asks of Families rows. The area and its rows
are out of the `/add-school` floor (`FLOOR_EXCLUDED_AREAS`, `FLOOR_EXCLUDED_TOPICS`).

## Two gates

The section renders on a school's page only when **both** exist:

1. `source-material/faith-spiritual-life/<slug>/*.md` — the research record (provenance,
   source URLs, verbatim text). Without it the topic never reaches the school's page.
2. This data file, registered in `PROGRAMS` in `../faithLife.ts`.

## Eleven cards, fixed order

`chapel`, `classes`, `retreats`, `groups`, `beliefs`, `church`, `families`, `service`,
`staff`, `parents`, `ask`. Every card is optional. `church` (Sponsoring Church) was added
with Carmel Christian (plan `cmfaithlife`, 2026-11-28); Charlotte Catholic (a diocese) and
SouthLake Christian (an affiliated church) have it too, and the other schools do not. **A card with zero items is left off entirely**,
never shipped empty.

## Rules

- **Only the school's own public pages are evidence.** No third-party page and no church
  site. Every card's `sources` lists the specific pages, never a bare homepage. One
  recorded exception, for one school only: Charlotte Catholic's What It Asks of Families
  cites the MACS Apply Now page for two admission facts (the parish voucher and the
  priority order), because the school's own admissions page hands admissions to MACS and
  the Admissions guide beside it prints both (plan `cchsadmissions`, review pass 1, the
  developer's pick, 2026-12-19). It is not a general rule for other schools.
- **Belief statements are verbatim and whole.** `beliefs.articles` holds the statement of
  faith one article per string, char-for-char, in page order, with no summary and no
  comment. Nothing is softened or left out, with one exception: the site is rated E for
  everyone (user, 2026-11-27), so a school's statement on human sexuality is never
  recorded or printed, even inside a statement otherwise quoted whole. Charlotte
  Christian's card shows nine of its ten articles for this reason.
- **When the left-out passage sits inside an article, print the clean sentences on both
  sides, joined by `…`** (user, 2026-11-28; Carmel Christian's articles 5 and 9). Say
  nothing about what was left out: not in the card, a `verify` note, a commit or a PR.
- **`church` holds only what the school's own pages say about its sponsoring church**:
  the board, appointments, a member discount, shared buildings, church events the school
  takes part in. Never the church's own site. `church.church` is the name as the school
  prints it; `church.relationship` is the school's own sentence naming the tie, quoted.
  A fact on this card is not repeated on What It Asks of Families.
- **Cards cite only pages a visitor can reach from the site's own navigation.** An
  unlinked page or an email archive is a lead, never cited (user, 2026-11-27, for every
  school added from Covenant Day on). Charlotte Christian's shipped cards (2026-11-26) still
  cite its email archive and four school emails: a recorded exception, not a precedent.
- **`beliefs.tenets` is a list the school gives in its own words, never a statement of
  faith.** One whole verbatim item per string, in page order, never a summary. It renders
  under its own heading, unnumbered, so a parent never reads it as doctrine.
- **`beliefs.outcomes` holds the outcomes a school hopes for**, each a name and its
  one-line description in the school's words. It is not `values`, which pairs each value
  with a Bible reference.
- **A dated governing document about employees is not a statement to families.** It stays
  in the research file (Charlotte Christian's 2014 bylaws are the first case).
- **A statement linked only from an employment application is not a statement to families
  either.** It stays in the research file (Hickory Grove, user decision 2026-11-26).
- **A school that publishes no statement of faith of its own may omit What the School
  Believes.** A creed printed among student prayers is not the school's statement (Charlotte
  Catholic, user decision 2026-11-29). The mission then goes in the lead, cited on another
  card.
- **An unpublished requirement is `status: 'notStated'`**, which renders a dashed NOT
  STATED chip. Never leave it blank and never write "not required": the legend says the
  two are different. The published / not stated tallies are computed from the rows.
- **When the school's pages disagree, print the published fact a parent can check** and
  put the question on the Ask the School card. Do not pick a winner silently.
- **No student is ever named.** A student who spoke in chapel is "an Upper School student
  leader". This area names no student at all, athlete or not.
- **No personal staff detail.** Directory pop-ups can print a personal email address and
  a staff member's children. None of it is carried, here or in the research file.
- **Staff `email` only where the school's own directory publishes it**, never built from
  a name pattern. A person with no published address still renders. The link's subject
  is "<School name> Inquiry" (`schoolInquiryMailto`).
- **No trip prices and no exact travel dates.** Season and year only ("fall 2026").
- **A LEAD is never a fact.** An old enrollment packet, an old magazine, a preview-host
  page or anything read by eye from an image supports no parent-facing statement.
- **Quotes are char-for-char** from the live page, and figures are authored US-style and
  never pre-localized.
- **Research bookkeeping goes in `verify`**, which renders on the dev server only: what
  could not be read, how a pattern was counted, where the school's pages conflict.
  Parent text says what the school publishes or does not.
- **Chips.** `chip: { band: 'JK–4' }` is a grade band, authored once and never
  translated. `chip: { word: 'all' | 'weekly' | 'monthly' | 'yearly' }` renders from
  chrome (`faith.code.*`). On Bible classes, `band` is the grade and `credit` the credits
  as the school prints them (`.5`).
- **Colors.** `colors.brand` / `colors.gold` are the school's own, as in Learning
  Support. The section reuses the `ls-*` classes, so a change to one of those rules must
  be browser-checked on both areas.
