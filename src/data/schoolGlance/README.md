# School at a Glance — per-school data

One file per school, `<slug>.ts`, exporting a `SchoolGlanceProgram` (types and the card
registry are in [`../schoolGlance.ts`](../schoolGlance.ts)). Charlotte Country Day School
was the first school (2026-12-14, plan `addschoolglanceccd`), built to the design project
page *School at a Glance Section*, which the user approved the same day. Charlotte Latin
School followed on 2026-12-15 (plan `addschoolglancelatin`), with no new card or cell shape,
Providence Day School on 2026-12-16 (plan `addschoolglancepd`), likewise, Charlotte
Christian School the same day (plan `addschoolglancecc`), likewise, Cannon School the
same day (plan `addschoolglancecannon`), likewise, Davidson Day School the same day
(plan `addschoolglancedd`), likewise, Charlotte Catholic High School on 2026-12-17 (plan
`addschoolglancecchs`), likewise, Carmel Christian School on 2026-12-22 (plan
`addschoolglancecm`), likewise, Covenant Day School the same day (plan
`addschoolglancecovenant`), likewise, Hickory Grove Christian School on 2026-12-23 (plan
`addschoolglancehg`), with four cards: it publishes no finances, Gaston Day School the same
day (plan `addschoolglancegds`), with no new shape, Charlotte Preparatory School the same day
(plan `addschoolglanceprep`), the area's first K–8 school, with no new shape, and Trinity
Episcopal School on 2026-12-24 (plan `addschoolglancetrinity`), the second K–8 school and the
last roster school, with no new shape. Every roster school now holds the area.

The area answers a parent's first questions about a school: how big it is, how big a
class is, who teaches, how many families come back, who accredits and runs it, how it is
funded, and where it came from. It sits **after the Welcome Video and before Latest News**
on the school page, the one research area above the news, and it heads the top group of
both tables of contents (Welcome Video → School at a Glance → Latest News), above the
"Research areas" label (user, 2026-12-14).

It is **off Compare** (`COMPARE_DEFERRED_TOPICS` in `src/lib/manifest.ts`) until its rows
get their own plan, which first draws *Compare Schools - School at a Glance* (user,
2026-12-14). It is **counted in the `/add-school` area floor** (user, 2026-12-14, "Count it
now"): every school can publish its basic facts, and every new school gets the section
through `/add-school`. It is **not counted in the "N research areas" figures on the site**
(user, 2027-01-01), because it sits outside the "Research areas" label: `NOT_COUNTED_AREAS` in
`src/lib/manifest.ts`.

**Add a school with `/school-at-a-glance <school>`.** It reads the school's own pages in
Claude in Chrome, scores a go / no-go and hands off to `/plan`.

## Two gates

The section renders on a school's page only when **both** exist:

1. `source-material/school-at-a-glance/<slug>/*.md` — the research record (provenance,
   source URLs, every quote). Without it the topic never reaches the school's page.
2. This data file, registered in `PROGRAMS` in `../schoolGlance.ts`.

## Standing approval: data points are data

The user gave standing approval on 2026-12-14: "you are full in your approval to add
different or more data points you want to touch on. Don't just confirm to what the design
has." So a **cell, entry, group or question is data**, added per school without asking.
Each school's section carries every basic fact that school publishes, never just the
cells the design or another school shows.

What still needs a drawing in the design project first: **a new card, a new cell kind, a
new icon or a new tile shape.** The approval covers this area only.

## Five cards, fixed order

| Key | Title | Shape |
|---|---|---|
| `size` | Students & Campus | grid |
| `faculty` | The Faculty | grid |
| `governance` | Accreditation & Leadership | entries |
| `finances` | The School’s Finances | grid |
| `history` | History | entries |

Closed, the cards sit two to a row and the row never has a gap: when a school's card count
is odd, its last card spans the row (`glanceCardIsWide`, user 2026-12-15); an open card
always spans the row.

**No Ask the School card** (removed 2026-12-15): the section holds facts about the school, and
a gap shows as its NOT STATED cell. Learning Support and Faith & Spiritual Life keep theirs.

**No Financial report cell** (removed 2026-12-15, user). The School's Finances card never
carries a cell, figure or NOT STATED, about whether a school publishes an annual report.
Country Day's "Annual report" and Latin's "Financial report" cells were removed.

**No Families Who Stay card** (removed 2026-12-15). A school's re-enrollment rate and alumni
count are stat tiles and also a pair of cells at the end of Students & Campus; another "who
stays" fact is a Students & Campus cell. Re-enrollment by division is not a data point.

**Four tiles, never more**, in this order when published: total enrollment, the
student-to-teacher ratio, the re-enrollment rate, the alumni count; a missing one is filled
from the year founded, then average class size, then the share of faculty with advanced
degrees. **Every tile is backed by a card cell that cites its page** (tiles carry no
sources): Students & Campus for enrollment, ratio, re-enrollment, alumni and class size,
History for the year founded, The Faculty for advanced degrees.

A card a school has no data for is left off its file, and the page omits it. A card with
zero items is never shipped empty.

**No section lead.** The section opens on its heading and up to four stat tiles (`stats`),
with no summary sentence above them (user, 2026-12-15): Country Day's lead restated what the
tiles and cards already said. `SchoolGlanceProgram` has no `lead` field; an overview fact
goes in a tile or a card.

**A long entries card scrolls in place.** An Accreditation & Leadership or History card with
more than six entries renders in Learning Support's scroll box (`ls-staff-scroll`), under a
count caption ("39 entries. Scroll the list to see them all."), in a window 30% shorter than
that box's own (`min(22.4rem, 49vh)`), and prints in full (user, 2026-12-14). A shorter
one renders as a plain list.

**Related cells sit side by side.** Order a grid card's cells so a figure sits next to the
one it qualifies or splits: the annual fund's share of the budget right after the annual
fund (user, 2026-12-14), the Upper School ratio after the school-wide one, a division's NOT
STATED cell after the division figure that is published. Never trim a history or leadership
list to keep a card short: a long one scrolls.

**A cell's text is one short line about the figure** (user, 2026-12-15): what it counts and
where it comes from. No caveat about what the school does not say unless it changes how a
parent reads the figure (8:1 "is not the same as class size" stays); no corroboration ("its
diversity page gives the same figure"); no obvious self-description (coeducational; say
single-sex only when it is).

- **Grid cards** hold `cells`. A cell is an icon, a title, then **exactly one of** a
  `value` (the figure, authored once, char-for-char) or `status: 'notStated'` (the dashed
  NOT STATED chip), then a line of `text`. An optional `note` paragraph follows the grid.
  A cell takes an optional `href` too: when its title names a plan, a vision or a capital
  campaign the school explains on its own live page, the title becomes a link to that page
  (user, 2026-12-15; Latin's "Vision2020 campaign").
- **Entries cards** hold `groups`, each an optional `heading` (research prose, not chrome:
  one school may group its history differently) and a list of `entries`. An entry is a
  chip, a title and optional `text` and `muted` lines, plus an optional `href`: the
  school's own page about it (a strategic plan), which turns the title into a link
  (user, 2026-12-15). Never a third-party site. The chip is a year (`1941`,
  `1941–45`, copied as the school prints it) or a word.

## Vocabularies

- **Icons** (`GlanceIcon`): `users` (two heads), `chart` (a line chart), `monitor`, `pin`
  (a map pin), `cap` (a graduation cap), `clock`, `refresh` (a circular arrow), `globe`,
  `bars` (a bar chart), `bank` (columns), `heart`, `doc` (a document). A new icon is
  drawn in the design project first.
- **Word chips** (`GlanceWord`, rendered from chrome `glance.code.<word>`): `accredited`,
  `member`, `head`, `leader`, `board`, `mission`, `plan`, `motto`, `colors`, `seal`.
  `member` draws in the reference tone, every other word in the "on" tone. A new word is
  a new chrome key in all ten locale catalogs.

## The NOT STATED legend

The legend ("NOT STATED — not found on the school's site — not the same as not true")
renders at the top of **every card that holds a `notStated` cell** (user, 2026-12-14). Each
card opens on its own, so a reader who opens only one card must never meet a chip with
nothing explaining it. A card with no gap shows no legend. (The approved design drew it once,
on the first card; that changed at the English review.)

## Rules

- **Only the school's own live pages are evidence.** No third-party page. A school PDF
  counts, but when it disagrees with a live page, the live page wins (2026-12-06 rule); the
  difference goes in a `verify` note, and the cell's text names both figures and their pages
  only when it is big enough to matter to a parent. Country Day's 1,745 against 1,746 students is not (user,
  2026-12-14: "its only off by 1 person count").
- **Financials: the live site first, the school's Form 990 second** (user, 2026-12-15).
  When the site does not publish a financial fact, the school's own federal tax return,
  read on ProPublica Nonprofit Explorer, may fill the cell, dated to its fiscal year and
  cited to the filing. It never replaces a figure the site prints. Method: Step 2b of the
  `/school-at-a-glance` skill. Charlotte Latin's endowment is the first. Davidson Day's
  Endowment cell is the first whose value is `None`: its 990 answers "No" on Part IV, line 10
  (no endowment held) and leaves Schedule D, Part V blank (user, 2026-12-16).
- **A gap is shown, never blank.** A basic fact the pages do not state is a `notStated`
  cell. That is not the same claim as "not true".
- **Figures are copied char-for-char**, authored once, never converted (`117 acres`,
  `330-acre` stay).
- **No cross-school comparisons.** "Largest among independent schools in NC", "first in
  the area", "first NC school" are left out. The page says what this school does.
- **No debt figure, ever** (user, 2026-12-16, every school): no total debt, loan, bond,
  refinancing, interest rate or 990 liabilities on any card, tile or headline, because it may
  read more negatively than intended. A `verify` note records the figure was left out on
  purpose. Net assets stay.
- **No student is named**, now or as a former student. **No personal staff detail**: staff
  and trustees are named in their work roles only, with no phone, email or family.
- **No figure another area holds is restated** (aid totals, sports teams, performances,
  after-school and summer programs, scholarships, course counts, affinity groups), except
  the registered dependents in `scripts/data_dependents.json`. For Country Day those are
  five figures College Support also prints: the 536 Upper School students, the 330-acre
  farm, and the Upper School's 83 staff, 82% with advanced degrees and 100% in professional
  development. For Charlotte Latin it is the 128-acre campus, which Sports also prints. For
  Providence Day there are five: 68% of Upper School teachers with advanced degrees (College
  Support), 73 countries of origin and the Global Studies Diploma's first year, 2007 (Global
  Exposure), and the $55 million endowment goal and Charging Forward's more than $27.8 million
  (Financial Aid & Tuition). For Charlotte Christian there are three opening dates in
  History: the Center for Worship and Performing Arts, Fall 2017 (The Arts), and the
  November 2022 athletic complex (Harvick Field House, Guy Field and the tennis courts) and
  the Saleh Athletic Center (Sports). It also restates two facts Faith & Spiritual Life
  prints: families from more than 130 different Christian churches, and that the school is
  independent and non-denominational. Its net assets ($63.6 million) match the same year's
  Form 990 ($63,603,101), recorded in Financial Aid & Tuition's research (not shown on the
  page). For Cannon there are four: the 421 Upper School students and the SAIS accreditation
  with its ACCIS, CSEE, NAIS, NCAIS, NACAC and SACAC memberships (College Support), the
  Cindric Performing Arts Center's 2014 opening (The Arts), and the 65-acre campus (Summer
  Programs). For Davidson Day there are four: the 184 Upper School students and the SACS and
  SAIS accreditation with its NAIS, NCAIS, NCISAA, ERB, College Board, NACAC, SACAC and ACCIS
  memberships (College Support), the fifteen-acre campus and the 565 enrollment (Sports),
  History's 2024 NCISAA 2A Wells Fargo Cup and seven state titles (the Cup ledger in
  `src/data/wellsFargoCup.ts` and Sports), and History's 2008 gym and auditorium, today Yates
  Gymnasium and Gordon Theater (The Arts). For Charlotte Catholic there are three: the 336 seniors in the
  Class of 2027 (College Support), History's 2022 MACS Fine Arts Center with its 650 seats (The
  Arts and Sports), and four facts Faith & Spiritual Life prints: the mission quote, the 1992
  start of MACS, the Advisory Council's appointment with the Catholic Schools Office's approval,
  and the Diocese of Charlotte Foundation's management of the school's endowment funds.
  Charlotte Catholic is the first school whose enrollment, ratio and faculty figures come from a
  capital campaign booklet, its 2025 Case Statement, printed with the year (user, 2026-12-17:
  "Use them, dated"), and the first with no Form 990 of its own: it is a diocesan school, so its
  Endowment cell is NOT STATED and the CCHS Foundation's separate filing is not used (user,
  2026-12-17). For Carmel Christian there are six facts Faith & Spiritual Life
  prints: the school is a ministry of Carmel Baptist Church; its School Board is a standing
  committee of twelve church members with four-year terms and an Elder Liaison; the Carmel
  Educational Foundation's 7-person committee; the Head of School; the Executive
  Director of Spiritual Life; and the mission. A church ministry, it files no Form 990, so its
  finances come from its own Impact Report, and its Endowment cell is the Legacy Fund's
  published balance. Financial Aid & Tuition's "Not published" tile for the school must stay
  limited to aid, because the yearly budget is printed here. For Covenant Day there are
  four groups. College Support prints the 350 high school students, the 83% of high school
  teachers with advanced degrees (moved there from the profile's 74% in the same plan, user
  2026-12-22, because the live High School page says "over 83%"), the 2006 first graduating
  class, and its NACCAP and NACAC memberships. Sports prints Warner Park's 27 acres. Faith &
  Spiritual Life prints that the school is a ministry of Christ Covenant Church (PCA), the
  mission quote, the Session's appointment of the Board of Trustees and the Head of School.
  Also a church ministry, Covenant Day files no Form 990 (the IRS treats it as a religious
  organization), so its finances come from its own 2025–2026 Annual Report. The Finances card
  prints the operating budget without its "Financial Aid & Base Discounts" line, which
  Financial Aid & Tuition prints in *Aid in Numbers* instead, labeled as aid plus discounts
  (user, 2026-12-22); that card's "Not published" tile stays limited to aid. For Hickory Grove
  Christian there are five groups. College Support prints the 287 high school students. Faith &
  Spiritual Life prints that the school is a ministry of Hickory Grove Baptist Church, which
  started it in 1995, its Cognia and ACSI dual accreditation, the vision and mission quotes, and
  Clint Pressley as the church's Senior Pastor and an Advisory Board member. Sports prints the
  NCISAA and the Metrolina Athletic Conference. Learning Support names Dr. Mildred Similton,
  Administrator for Student Services. Admissions dates the International Student Program to 2013
  in a source label. Hickory Grove is the **first school with no Finances card** (user,
  2026-12-23, "Omit the card"): a ministry of the church, it files no Form 990, and its site
  publishes no budget, endowment, annual fund or giving total. Its one finance figure, the
  $10,000 Legacy Sponsorship, is a sponsorship price, so it is not carried. Its enrollment and
  MAP tiles read `~850` and `68`, never "About 850" or "68th": a tile value is translated only
  when it is one whole word (`WORDED_VALUES` in `scripts/i18n_fields.mjs`), so a word in it
  would stay English in every locale. For Gaston Day there are three groups. College Support prints
  the 510 enrollment, the Class of 2026's 35 seniors, the Cognia (SACS CASI) accreditation with its
  NAIS, SAIS, NCAIS, NACAC and ACCIS memberships, and Peter Gangemi as Director of College
  Counseling. The Arts says the 550-seat arts center is larger than the school's entire enrollment.
  Sports' Facilities card names the venues on the school's own campus map and prints no acreage: the
  same plan removed Private School Review's 60 acres from it (user, 2026-12-23), so the Campus cell
  here is NOT STATED for size. Gaston Day's enrollment, ratio and faculty count are its 2025–26
  profile's 510, 8:1 and 68 full-time faculty, printed with the year, over the older "500
  approximate", 10:1 and "65 full and part-time faculty and staff" on its live Fast Facts and
  Welcome pages (user, 2026-12-23, "Profile, dated"); the ratio cell names the 10:1.
  For Charlotte Prep, the area's first K–8 school, no other area restates its figures (Admissions
  names Seher Khanna with the same title). Its Endowment cell is `None`: its Form 990 for the year
  ending June 30, 2026 answers "No" on Part IV, line 10. Its enrollment is the Fast Facts page's
  440 over the Admissions page's "around 400" (user, 2026-12-23). Its History shows only the 2025
  opening of the new Lower School building and never the 2023 loss of the old one, and no line
  says "rebuild" (user, 2026-12-23).
  For Trinity Episcopal there are five groups. High School Placement prints the 1,060 graduates
  of the Classes of 2004–2026 and the first class of 2004. Student Clubs prints the Honor Code,
  adopted 2003. Faith & Spiritual Life prints the mission, quoted whole, and the Head Chaplain.
  Financial Aid & Tuition prints the 419 enrollment, the operating budget (its `$11.09M` tile;
  this area prints the profile's "$11.09 million") and the Mayor Vi Lyles Endowed Scholarship.
  Admissions names Fé Patriciu, Chief Enrollment Officer, as the Senior Leadership Team entry does.
  Its Endowment cell is the school's own "More than $25 million" (February 2026), over its Form
  990's earlier Schedule D figure. Its 1997 History entry comes from the school's own Spring 2025
  magazine article, linked from its news (user, 2026-12-23).
- **Check the school's other cards first.** A fact another area also states (an opening
  year, a campus figure) must agree with it or stay out of this area; the conflict goes
  under *Stated two ways* in the research record.
- **Design wording is a draft, not a source.** Every fact about the school that a card
  prints traces to the research record. A plain definition of a general term (endowment,
  annual fund) is the one exception.
- **Research bookkeeping is dev-only**: it goes in a card's `verify` list, which renders on
  the dev server alone, never in prose.
- **Every card's `sources` lists the specific pages**, never a bare homepage.
