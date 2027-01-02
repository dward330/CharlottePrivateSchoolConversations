// Structured Financial Aid & Tuition deep-dive reports.
//
// These power the expanded card on the school detail page (see
// components/FinancialAidReport.tsx), replacing the generic prose renderer for
// this one topic. Every figure here is transcribed from the school's own
// deep-dive report in source-material/ (the same text that ships as
// src/content/financial-aid-tuition/<school>.json) — nothing is inferred,
// averaged, or carried across schools.
//
// The schools' reports do NOT share a structure, because the schools
// themselves publish different things. Charlotte Country Day publishes two
// consecutive years of rates and an endowed-scholarship gift ladder; Cannon and
// Davidson Day explicitly state their tuition history could not be retrieved;
// Providence Day's aid detail lives in its Report on Philanthropy, not on the
// tuition page. So every block below is optional and a school renders only the
// blocks its source actually supports. Adding an empty block to "fill out" a
// school would invent data — don't.
//
// Schools with no entry here fall back to the standard prose card.

/** A tuition band. `prior` is only set where the school publishes last year's rate. */
import {
  localized,
  indexOverlay,
  setOverlayIndex,
  overlayIndex,
  hasOverlay,
  type OverlayFile,
} from '../lib/localizeData.ts'

export type TuitionBand = {
  label: string
  /** Current-year tuition in dollars. */
  amount: number
  /** Prior-year tuition, where published. Drives the ghost comparison bar. */
  prior?: number
  /** Year-over-year change, pre-computed as published (e.g. '+5.0%'). */
  delta?: string
  /**
   * This band is the price for the year before kindergarten (`tk`), for
   * kindergarten (`k`) or for both (`tk-k`). Read by the Start Here wizard,
   * never rendered. One band per year: the full-day price when there are two.
   * `grade5` marks the band that holds grade 5 when Lower School ends at grade 4.
   */
  serves?: 'tk' | 'k' | 'tk-k' | 'grade5'
  /** Only these families pay this price. Read by the wizard, never rendered. */
  onlyFor?: 'catholic-parish'
  /** A half-day program for the years before kindergarten. */
  halfDay?: true
}

/** A published min–max range on a common scale (beyond-tuition estimates). */
export type RangeRow = {
  label: string
  min: number
  max: number
}

/** Pricing status of one confirmed cost component. */
export type ComponentStatus = 'priced' | 'range' | 'unpriced'

export type CostComponent = {
  label: string
  status: ComponentStatus
}

export type TimelineNode = {
  /** Short date or label, e.g. '1 Nov' or 'Every year'. */
  when: string
  detail: string
  /** Solid (rather than outlined) node — the decision point. */
  emphasis?: boolean
}

/** A gift level on the endowed-scholarship ladder. */
export type ScholarshipRung = {
  gift: string
  /** Share of tuition the gift is designed to cover, 0–100. Leave it off when
   *  the school publishes no such share: the rung then renders with no bar and
   *  no percentage. Never put a placeholder or a different measure here (a share
   *  of students is not a share of tuition). */
  share?: number
  detail: string
}

export type PaymentPlan = {
  /** Big condensed figure, e.g. '10%', '1×', '10×'. */
  figure: string
  label: string
  detail: string
  // No highlight flag: every option renders alike. A highlighted card read as
  // the recommended plan, which no school says (removed 2026-11-10).
}

export type InfoBox = {
  title?: string
  /** Outline tag rendered above the body, e.g. 'NOT PUBLISHED'. */
  tag?: string
  body: string
}

export type StatCell = {
  value: string
  label: string
}

/** One numbered section of the report. Every figure block is optional. */
export type ReportSection = {
  id: string
  /** Display title, e.g. 'The Tuition Table — Price by Band'. */
  title: string
  /** Short title for the contents nav. */
  navTitle: string
  /** Disclosure completeness, 0–100. Shown as the nav meter. */
  confidence: number
  /** Optional note beside the section heading. */
  note?: string
  /** Optional accent tag beside the heading, e.g. 'ALL AID IS NEED-BASED'. */
  tag?: string
  /** Figure caption for whichever chart this section renders. */
  figureCaption?: string
  /** Small print under the figure. */
  figureNote?: string
  /** Second note under the figure, where the source needs two. */
  figureNote2?: string

  // --- figure blocks (all optional; render only what exists) ---
  bands?: TuitionBand[]
  ranges?: RangeRow[]
  /** Upper bound of the range scale, e.g. 700 for a $0–700 axis. */
  rangeMax?: number
  components?: CostComponent[]
  /** Header line for the component grid, e.g. the all-in-estimate verdict. */
  componentsTitle?: string
  componentsNote?: string
  componentsAside?: string
  timeline?: TimelineNode[]
  ladder?: ScholarshipRung[]
  plans?: PaymentPlan[]
  stats?: StatCell[]
  questions?: string[]
  questionsTitle?: string
  questionsNote?: string

  /** Side/below callout boxes. */
  boxes?: InfoBox[]
  /** Bulleted list rendered in the first box, where the source gives one. */
  bullets?: string[]
  /**
   * Per-section citation (hidden when 'show sources' is off). Each page it names
   * is a markdown link, `[Financial Aid FAQs](https://…)`, rendered as that name
   * with ↗. The domain prefix, "(PDF)" and the retrieval date stay plain text.
   * Citation text is never extracted for translation, so the link text stays
   * English in every locale: a parent matches it against the page it opens
   * (plan consistency3, 2026-11-22).
   */
  source?: string
}

export type FinancialAidReport = {
  title: string
  /** e.g. '2026–27 school year · figures as of 23 Jul 2026'. */
  meta: string
  /** The three framing rules at the top of the card. */
  framing: { icon: 'info' | 'clock' | 'book'; title: string; body: string }[]
  sections: ReportSection[]
  /** Run-on citation list in the card footer. Same `[name](url)` links as `source`. */
  sources: string
}

const COUNTRY_DAY: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 23 Jul 2026; enrichment fees 20 Nov, bus, tutoring and Extended Day registration fees 22 Nov, Extended Day late and contract-change fees 23 Nov 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'Every dollar figure carries the school year it applies to. When the school gives no year for a figure, we say so.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'The college scholarship totals in the School Profile ($13M for the Class of 2025) are university money — excluded throughout. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'The Tuition Table',
      title: 'The Tuition Table — Price by Band',
      confidence: 95,
      figureCaption: 'Published tuition by band',
      // 2025–26 rates are the school's own published figures, recovered from
      // Wayback snapshots of the tuition page (see "… - Tuition History.md" in
      // source-material). They are deliberately NOT 2026–27 ÷ 1.05: the school
      // rounds each band, so the derived figures would be off by a few dollars
      // in three of five bands.
      bands: [
        { label: 'Junior K', amount: 24515, prior: 23350, delta: '+5.0%', serves: 'tk' },
        { label: 'Kindergarten', amount: 25725, prior: 24500, delta: '+5.0%', serves: 'k' },
        { label: 'Grades 1–4', amount: 30375, prior: 28930, delta: '+5.0%' },
        { label: 'Grades 5–8', amount: 32700, prior: 31145, delta: '+5.0%', serves: 'grade5' },
        { label: 'Grades 9–12', amount: 34075, prior: 32450, delta: '+5.0%' },
      ],
      figureNote:
        'Five price bands cover all 14 grades, so there is no separate price for each grade. The school says tuition covers the core educational experience, including technology. The 2025–26 rates are the school\'s own, from archived copies of its tuition page.',
      boxes: [
        { tag: 'NOT PUBLISHED', title: 'Four tuition-table specifics', body: '' },
      ],
      bullets: [
        'New-student vs returning-student rates',
        'Half-day or part-week Junior K variants',
        'Whether lunch is included (billing list suggests it is billed separately)',
        'An international-student rate — 16% of students are international, per the 2026–27 profile',
      ],
      source:
        'charlottecountryday.org — [Tuition & Financial Aid](https://www.charlottecountryday.org/admissions/tuition-financial-aid), retrieved 23 Jul 2026 · [2026–27 College Profile](https://resources.finalsite.net/images/v1790254021/charlottecds/qo26oegmsg1nwpis3l9b/CCDSCollegeProfile2026-FNA.pdf)',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Beyond Tuition',
      title: 'Beyond Tuition — The Real Cost of Attendance',
      confidence: 64,
      figureCaption: 'Estimated additional expenses, 2026–27',
      ranges: [
        { label: 'Lower School', min: 100, max: 200 },
        { label: 'Middle School', min: 200, max: 400 },
        { label: 'Upper School', min: 200, max: 700 },
      ],
      rangeMax: 700,
      figureNote:
        'Scale $0–700. The school gives an estimated range for each division, not a price for each fee. It covers textbooks & supplies (gr. 5–12), activity fees, and athletic fees. Enrollment deposit: 10% of tuition, credited toward tuition due.',
      componentsTitle: 'Fourteen costs to plan for — 3 have no published price',
      componentsAside: 'No all-in estimate: 21% of the costs have no published price, and another 21% have only a range',
      components: [
        { label: 'Tuition — five bands, priced', status: 'priced' },
        { label: 'Textbooks & supplies · in range only', status: 'range' },
        { label: 'Activity fee · in range only', status: 'range' },
        { label: 'Athletic / sports fee · in range only', status: 'range' },
        { label: 'Extended Day · $60–$900/mo, or $19/hr drop-in', status: 'priced' },
        { label: 'Enrichment classes · $260 full / $225 mini session (standard 2026–27 fee)', status: 'priced' },
        { label: 'Bus transportation · $1,670–$1,785 round trip, $955–$1005 one way; campus shuttle $715 / $400 (2026–27)', status: 'priced' },
        { label: 'Learning-support tutoring · $82 Lower School / $85 Middle School a session; Upper School coaching $85', status: 'priced' },
        { label: 'Dining hall · no rate', status: 'unpriced' },
        { label: 'MS PE uniforms · no rate', status: 'unpriced' },
        { label: 'Extended Day registration · $80 contract, $40 drop-in', status: 'priced' },
        { label: 'Extended Day late pickup · $10 per 10-minute interval after 6:00 p.m.', status: 'priced' },
        { label: 'Extended Day contract change (beyond the first) · $50', status: 'priced' },
        { label: 'Extended Day conference days · no rate', status: 'unpriced' },
      ],
      componentsNote:
        "Three of the fourteen items have no published price: the dining hall, Middle School PE uniforms and Extended Day conference days. The first two are on the school's monthly billing list. Three more are priced only as a range. So 6 of the 14 have no set price, and this report does not add the items into one total.",
      source:
        'charlottecountryday.org — [Parent Quick Reference](https://www.charlottecountryday.org/bucsnet/quick-reference); [Extended Day](https://www.charlottecountryday.org/bucsnet/after-school/extended-day); [Bus Transportation](https://www.charlottecountryday.org/bucsnet/bus); Educational Resource Program pages for [Lower](https://www.charlottecountryday.org/bucsnet/lower-school/erp), [Middle](https://www.charlottecountryday.org/bucsnet/middle-school/erp) and [Upper School](https://www.charlottecountryday.org/bucsnet/upper-school/erp), retrieved 22 Nov 2026; Extended Day late and contract-change fees 23 Nov 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'The Aid Engine — Process, Forms & Timeline',
      confidence: 90,
      note: 'the part the school explains most fully',
      timeline: [
        {
          when: '1 Nov',
          detail: 'Deadline for **current families** — application + documents via Clarity',
        },
        { when: '15 Jan', detail: 'Deadline for **prospective families**' },
        {
          when: 'With contracts',
          detail:
            'Award decisions released with enrollment contracts — admission is decided separately',
          emphasis: true,
        },
        {
          when: 'Every year',
          detail:
            'Awards run one year; families re-apply annually. Awards normally stay at a similar level if income does not change',
        },
      ],
      boxes: [
        {
          title: 'Platform & cost to apply',
          body: '**Clarity** · $65 fee at submission · under an hour, mobile-friendly, fully translated into Spanish. Docs: 1040, W2s, recent pay stub — tax records pull in automatically.',
        },
        {
          title: 'Divorced or separated parents',
          body: 'Both custodial and non-custodial parents must file through Clarity regardless of legal settlements; missing information from either parent may prevent an award.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'Ask the school about an appeals process, and about a policy for a mid-year change in a family\'s situation. **Good to know:** one portal page mentions the older SSS platform. Apply through Clarity, as the admissions page says.',
        },
      ],
      source:
        'charlottecountryday.org — [Tuition & Financial Aid](https://www.charlottecountryday.org/admissions/tuition-financial-aid); [Admissions FAQs](https://www.charlottecountryday.org/admissions/frequently-asked-questions), retrieved 23 Jul 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Merit & Scholarships',
      title: 'Merit, Discounts & Special Programs',
      confidence: 82,
      tag: 'ALL AID IS NEED-BASED',
      figureCaption: 'What an endowed scholarship is designed to cover',
      figureNote2:
        'The school’s donor gift levels and what each is expected to pay out a year. These are goals for each fund, not awards already given.',
      ladder: [
        { gift: '$220K', share: 25, detail: 'of tuition · $9,900/yr' },
        { gift: '$440K', share: 50, detail: 'of tuition · $19,800/yr' },
        { gift: '$660K', share: 75, detail: 'of tuition · $29,700/yr' },
        { gift: '$880K', share: 100, detail: 'of tuition · $39,600/yr' },
      ],
      figureNote:
        "Donor gift level → intended share of a student's tuition. Roughly $6,000/yr more can be attached for ancillaries (extra costs beyond tuition). Awarded on demonstrated need via Clarity.",
      boxes: [
        {
          title: 'No merit track',
          body: 'A family cannot apply for an academic, arts or athletic scholarship, because the school does not offer one. Individual endowed funds have published criteria. Examples: full tuition plus ancillaries (extra costs) for a student\'s entire time at the school · four years for a scholar-athlete · K–4 full tuition.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'Sibling discounts · employee tuition remission · clergy/military/first-responder discounts · indexed or sliding-scale tuition · how many named scholarships are granted each year, and at what size.',
        },
      ],
      // CCD-R8 (plan consistency3): the ladder and the endowed-fund examples are on
      // the school's live Endowment & Capital Giving page, re-checked 22 Nov 2026 and
      // matching word for word. Kept by the user's ruling (settled.md S7).
      source:
        'charlottecountryday.org — [Endowment & Capital Giving](https://www.charlottecountryday.org/about/support/endowment-capital) (retrieved 22 Nov 2026)',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Paying the Balance — Plans & Contract Terms',
      confidence: 66,
      plans: [
        {
          figure: '10%',
          label: 'Enrollment deposit',
          detail:
            "Credited toward tuition — a timing obligation, not an extra charge. Aid applicants pay a **reduced, refundable** deposit if the award isn't enough to attend (amount not published).",
        },
        {
          figure: '1×',
          label: 'Paid in full',
          detail: 'Due by 15 July. No prepayment discount published.',
        },
        {
          figure: '2×',
          label: 'Two installments',
          detail: 'Equal payments in July and January. No fee published.',
        },
        {
          figure: '10×',
          label: 'Ten-month plan',
          detail:
            'Automatic bank draft. The school does not say whether it carries a fee or interest, so ask before you choose it.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED — CONTRACT TERMS',
          body: 'Late-payment policy · mid-year withdrawal obligation · plan fees or interest · third-party lenders · tuition refund insurance — these live in the enrollment contract, which is not public.',
        },
      ],
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'Trend, Reach & the Questions to Ask',
      confidence: 52,
      stats: [
        {
          value: '$438,840',
          label:
            "full JK–12 run at today's published rates — our own sum, not a forecast",
        },
        { value: '$136,300', label: 'a Grades 9–12 run at 2026–27 rates' },
      ],
      boxes: [
        {
          title: 'Four years of documented rates',
          body: 'Every band rose about **4.7–4.8%** from 2023–24 to 2024–25, then **5.1–5.3%**, then **5.0%** to 2026–27 (see the tuition history on this page). That is about 5% a year, three years running. **We can\'t compare aid growth with tuition growth:** the school gives a year for its tuition but not for its aid figures.',
        },
        {
          tag: 'THE MIDDLE-INCOME QUESTION',
          body: 'Nothing is published for families above the typical aid threshold who would still find full tuition hard to pay. No sliding scale is published, and no indexed tuition (a price set by family income).',
        },
      ],
      questionsNote:
        'The school does not publish these answers, and each one affects what a family pays or receives.',
      questions: [
        'Which school year does each published aid figure describe: $9.4M to 341 students, or $10.1M to 347? And which enrollment is the ~20% share measured against?',
        'What are this year\'s average and median awards, the range — and does any award cover full tuition?',
        'What are the dollar rates for the dining hall, MS PE uniforms and Extended Day conference days?',
        'Does the ten-month plan carry a fee or interest, and is there a discount for paying in full?',
        'What is the withdrawal obligation mid-year, the late-payment policy, and is refund insurance offered?',
        'Is there a sibling discount or employee remission — and what is the reduced deposit for aid applicants?',
      ],
    },
  ],
  sources:
    'charlottecountryday.org — [Tuition & Financial Aid](https://www.charlottecountryday.org/admissions/tuition-financial-aid), [Admissions](https://www.charlottecountryday.org/admissions), [FAQs](https://www.charlottecountryday.org/admissions/frequently-asked-questions), [Parent Quick Reference](https://www.charlottecountryday.org/bucsnet/quick-reference) (all 23 Jul 2026) · [Endowment & Capital Giving](https://www.charlottecountryday.org/about/support/endowment-capital) (retrieved 22 Nov 2026) · [Enrichment fees](https://www.charlottecountryday.org/cd-experience/after-school/program-directors) (20 Nov 2026) · [Bus Transportation](https://www.charlottecountryday.org/bucsnet/bus), [Lower School](https://www.charlottecountryday.org/bucsnet/lower-school/erp), [Middle School](https://www.charlottecountryday.org/bucsnet/middle-school/erp) and [Upper School](https://www.charlottecountryday.org/bucsnet/upper-school/erp) learning-support fees, and [Fast Facts](https://www.charlottecountryday.org/about) (22 Nov 2026) · [School Profiles 2024–25](https://resources.finalsite.net/images/v1726775598/charlottecds/enzt08thdabvh3uxiz0i/2024-2025CCDSSchoolProfile.pdf) & [2025–26](https://resources.finalsite.net/images/v1759320688/charlottecds/dn5vss9ud5xxwzyt70ah/CCDSSchoolProfile2025-2026-FINAL.pdf) · [IRS Form 990](https://projects.propublica.org/nonprofits/organizations/560623935), EIN 56-0623935 · [Axios Charlotte](https://web.archive.org/web/20260517193931/https://www.axios.com/local/charlotte/2024/03/20/private-school-vouchers-north-carolina), 20 Mar 2024. Third-party tuition aggregators checked and excluded — none matched the school\'s own table. The school did not commission, review or approve this report.',
}

const CANNON: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 23 Jul 2026; aid deadline and aid-offer month 19 Dec 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'Every dollar figure carries the school year it applies to. When the school gives no year for a figure, we say so.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance while enrolled — not college aid. Not financial advice. Published sources answer roughly 81% of the questions in this series.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'The Tuition Table',
      title: 'The Tuition Table — Price by Band',
      confidence: 92,
      figureCaption: 'Published tuition by band',
      // The school's own 2025–26 rates, recovered from Wayback snapshots of the
      // tuition page (see "… - Tuition History.md" in source-material). The
      // deep-dive report predates that retrieval and says the trend could not be
      // reached; it can, and five prior years are now on file.
      bands: [
        { label: 'Junior K', amount: 21450, prior: 20530, delta: '+4.5%', serves: 'tk' },
        { label: 'Kindergarten', amount: 22300, prior: 21340, delta: '+4.5%', serves: 'k' },
        { label: 'Grades 1–4', amount: 26080, prior: 24960, delta: '+4.5%' },
        { label: 'Grades 5–8', amount: 29870, prior: 28580, delta: '+4.5%', serves: 'grade5' },
        { label: 'Grades 9–12', amount: 32070, prior: 30690, delta: '+4.5%' },
      ],
      figureNote:
        'Five bands, priced by band rather than by individual grade. The school does not say what tuition includes. The live site publishes only current rates, but archived copies of the tuition page carry 2021–22 through 2025–26 — every band rose about 4.5% into 2026–27.',
      boxes: [{ tag: 'NOT PUBLISHED', title: 'Tuition-table specifics', body: '' }],
      bullets: [
        'New-student vs returning-student rates',
        'Half-day, part-week or partial-enrollment variants for JrK or K',
        'What tuition includes',
        'Past years\' tuition rates (ours come from archived copies of its page)',
      ],
      source:
        'cannonschool.org — [Tuition & Affordability](https://www.cannonschool.org/admission/tuition-and-fees), retrieved 23 Jul 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Beyond Tuition',
      title: 'Beyond Tuition — The Real Cost of Attendance',
      confidence: 84,
      // Cannon publishes a grade-by-grade fee schedule rather than per-division
      // ranges, so this section renders the component grid only.
      componentsTitle: 'Ten costs for a Grade 9 student — 4 have no published price',
      componentsAside: 'No all-in estimate: 40% of the costs have no published price, and our limit is 33%',
      components: [
        { label: 'Tuition — five bands, priced', status: 'priced' },
        { label: 'Required class trip · $400 (gr. 9)', status: 'priced' },
        { label: 'Student books · $300–$500', status: 'priced' },
        { label: 'Personal device · $600–1,200', status: 'priced' },
        { label: 'Winterm course · $0–500', status: 'priced' },
        { label: 'Bus service · $1,990 round-trip', status: 'priced' },
        { label: 'Annual dining figure · no rate', status: 'unpriced' },
        { label: 'Athletic team packs & equipment · no rate', status: 'unpriced' },
        { label: 'Arts supplies & instrument rental · no rate', status: 'unpriced' },
        { label: 'Tuition Refund Plan · no rate', status: 'unpriced' },
      ],
      componentsNote:
        'Four of the ten items have no published price. The estimate is built only where at least two-thirds can be priced, so none is shown. There is no Lower School estimate either, because the 2026–27 fee list names the costs without prices. The 2024–25 list did give prices.',
      boxes: [
        {
          title: 'Deposit, 2026–27',
          body: '**$2,000**, or **$650** for families applying for aid — both non-refundable, both applied toward tuition. Because both are credited against the bill, the deposit is not an additional cost; it is the first installment.',
        },
        {
          title: 'Bus tariff, 2026–27',
          body: 'Round-trip $1,990 first child · $1,890 each sibling. One-way $1,270 · $1,200. Activity bus $290 per athletic season. Drop-in $12.00 daily one-way, plus a new $200 one-time annual registration fee.',
        },
      ],
      source:
        'cannonschool.org — [Non-Tuition Fees and Expenses 2026–27](https://resources.finalsite.net/images/v1769013407/cannonschoolorg/b5mo6ysxt5kn7i3xfxi4/AllSchool26-27Non-TuitionFeesExpenses.pdf) (PDF); [Transportation](https://www.cannonschool.org/cannon-life/transportation) page, retrieved 23 Jul 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'The Aid Engine — Process, Forms & Timeline',
      confidence: 90,
      timeline: [
        {
          when: '15 Jan 2027',
          detail: 'Single deadline for the 2027–28 year — application via **Clarity**',
        },
        {
          when: '1 Mar',
          detail:
            'First-round **admission** decisions for applications received by 15 Jan — aid decisions are decided separately',
        },
        {
          when: 'March',
          detail:
            'First-round **aid offers** are made in March for applications in by the deadline. No exact date is published, and the school does not say whether aid arrives before, with or after the admission decision',
          emphasis: true,
        },
        {
          when: 'Every year',
          detail:
            'Grants determined annually; families reapply each year through Clarity so awards reflect changed circumstances',
        },
      ],
      boxes: [
        {
          title: 'Platform & cost to apply',
          body: '**Clarity Tuition** · $65 per household, non-refundable, charged by the platform · fee waived automatically for qualifying incomes. The fee is the same no matter how many children or schools. Aid is decided by a committee: the director of financial aid, the director of business and finance, and an associate director of admission.',
        },
        {
          title: 'Divorced or separated parents',
          body: 'Both custodial and non-custodial parents must each complete a Clarity application. Remarriage creates a new family unit. A step-parent\'s income and assets are taken into account, though duties to a new family are also weighed. Cannon will not split a grant proportionally between two households.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'Ask the school about these: a process to appeal or ask for a second look · a policy for a mid-year change in a family\'s situation · the exact release date for aid decisions (the school says only that first-round offers come in March). **Good to know:** the total awarded is only in the Student Profile, which the school writes for college admissions offices. It is not on the financial aid page.',
        },
      ],
      source:
        'cannonschool.org — [Financial Aid](https://www.cannonschool.org/admission/financial-aid); [Financial Aid FAQs](https://www.cannonschool.org/admission/financial-aid/financial-aid-faqs); [Apply to Cannon](https://www.cannonschool.org/admission/application-procedures), retrieved 23 Jul 2026 · the 15 Jan 2027 deadline from [Financial Aid](https://www.cannonschool.org/admission/financial-aid) and the March aid offers from the [Admission Timeline](https://www.cannonschool.org/timeline), retrieved 19 Dec 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Merit & Scholarships',
      title: 'Merit, Discounts & Special Programs',
      confidence: 82,
      tag: 'ALL AID IS NEED-BASED',
      // No endowed-scholarship gift ladder is published; the section renders as
      // callout boxes plus the published grant ranges.
      figureCaption: 'Published grant ranges by band, 2026–27',
      ranges: [
        { label: 'JrK–Grade 4', min: 1000, max: 8000 },
        { label: 'Grades 5–8', min: 1000, max: 11000 },
        { label: 'Grades 9–12', min: 1000, max: 26000 },
      ],
      rangeMax: 26000,
      figureNote:
        'Scale $0–26,000. No grant covers full tuition. The school also says families with the largest grants pay $3,000 per student per year. But a $26,000 grant toward $32,070 Grades 9–12 tuition would leave $6,070, not $3,000. Ask the school how the two fit together.',
      boxes: [
        {
          title: 'No merit track',
          body: 'Cannon does not offer merit scholarships, and that includes academic, arts and athletics scholarships. All grants are strictly need-based. A grant is not a loan: it does not have to be paid back to the school.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not mention any of these, so it is worth asking: a sibling tuition discount · employee remission · a clergy, military or first-responder discount · indexed or variable tuition. A sibling rate *is* published for bus service ($1,890 vs $1,990 round-trip).',
        },
        {
          title: 'State program ending',
          body: 'North Carolina Opportunity Scholarship participation concludes after 2025–26. Recipients ran 11 ($45,000) in 2020–21 to 149 ($654,168) in 2024–25; a 2025–26 figure is not published.',
        },
      ],
      source:
        'cannonschool.org — [Financial Aid](https://www.cannonschool.org/admission/financial-aid); [Admission FAQs](https://www.cannonschool.org/admission/admission-faqs), retrieved 23 Jul 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Paying the Balance — Plans & Contract Terms',
      confidence: 79,
      plans: [
        {
          figure: '1×',
          label: 'Annual',
          detail: 'Tuition minus deposit, due 1 June. No fee published.',
        },
        {
          figure: '2×',
          label: 'Bi-annual',
          detail: 'Two equal payments due 1 June and 1 November. No fee published.',
        },
        {
          figure: '10×',
          label: 'Ten-month bank draft',
          detail:
            'Ten equal monthly payments drafted on the 5th or the 15th, June through March. **No administrative fee.**',
        },
        {
          figure: '10×',
          label: 'Ten-month by check',
          detail:
            'Ten equal monthly payments due on the 1st, June through March. **$200** administrative fee for 2026–27, due 1 June.',
        },
      ],
      boxes: [
        {
          title: 'Card payments',
          body: 'Accepted for any plan except the ten-month bank draft. American Express, Discover, MasterCard and VISA — VISA credit cards only, no VISA debit. **3.5% convenience fee** on all card transactions.',
        },
        {
          tag: 'NOT PUBLISHED — CONTRACT TERMS',
          body: 'What a family owes on withdrawal before the year begins · what is owed on mid-year departure · whether any tuition is refundable and on what schedule · late-payment consequences · arrears and enrollment. No prepayment discount and no third-party lender is named. The Tuition Refund Plan\'s cost, and whether it is required, are in a document that is not open to the public.',
        },
      ],
      source: 'cannonschool.org — [Tuition & Affordability](https://www.cannonschool.org/admission/tuition-and-fees), retrieved 23 Jul 2026',
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'Trend, Reach & the Questions to Ask',
      confidence: 68,
      stats: [
        {
          value: '$395,830',
          label:
            'full JrK–12 run at 2026–27 rates — our arithmetic, tuition only, not a projection',
        },
        { value: '$128,280', label: 'a Grades 9–12 run at 2026–27 rates' },
      ],
      boxes: [
        {
          title: 'Aid trend — two years',
          body: 'Awarded aid moved **$2,700,000 to 23% of students (2024–25)** to **$3,000,000 to 24% (2025–26)**. That is about 11% more aid, while tuition rose 3–5% over the same span.',
        },
        {
          tag: 'SIX YEARS OF RATES, FROM THE ARCHIVE',
          body: 'The live site publishes only the current year, but archived copies show 2021–22 onward. In 2023–24 and 2024–25 the upper three bands rose 5.5–8.5% a year, and **Grades 5–8 rose the most: 8.5% and then 7.5%**. The two youngest bands rose 2–4.5%. That is worth asking about if your child is entering middle school.',
        },
        {
          tag: 'FEE TREND, 2024–25 → 2026–27',
          body: 'Senior trip $2,000 → $2,300 · sophomore trip $1,000 → $1,300 · Washington D.C. trip $1,100 → $1,200 · Grade 9 trip $500 → **$400 (down)** · AP exam, marine science trip, Chromebook fee and Grade 5 trip all unchanged.',
        },
      ],
      questionsNote:
        'The school does not publish these answers, and each one affects what a family pays or receives.',
      questions: [
        'Which figure governs the largest grants — the published $26,000 Grades 9–12 ceiling, or the statement that maximum-grant families pay $3,000 per student per year?',
        'What is the average grant, and the median? How many students or families receive aid?',
        'When is a financial aid decision released relative to the admission decision?',
        'Is there a process for appealing an award, and what happens if our circumstances change mid-year?',
        'What does the Tuition Refund Plan cost, and is it required?',
        'What should we budget for dining, athletic team packs, and arts supplies or instrument rental?',
        'What do Lower School activities cost? The current fee document names them without pricing them.',
      ],
    },
  ],
  sources:
    'cannonschool.org — [Tuition & Affordability](https://www.cannonschool.org/admission/tuition-and-fees), [Financial Aid](https://www.cannonschool.org/admission/financial-aid), [Financial Aid FAQs](https://www.cannonschool.org/admission/financial-aid/financial-aid-faqs), [Admission FAQs](https://www.cannonschool.org/admission/admission-faqs), [Apply to Cannon](https://www.cannonschool.org/admission/application-procedures), [Transportation](https://www.cannonschool.org/cannon-life/transportation) (all 23 Jul 2026; Financial Aid re-read 19 Dec 2026) · [Admission Timeline](https://www.cannonschool.org/timeline) (19 Dec 2026) · [Non-Tuition Fees and Expenses 2026–27](https://resources.finalsite.net/images/v1769013407/cannonschoolorg/b5mo6ysxt5kn7i3xfxi4/AllSchool26-27Non-TuitionFeesExpenses.pdf) and [2024–25](https://resources.finalsite.net/images/v1705528025/cannonschoolorg/nisncbajgzs0ptdrj7qn/AllSchool24-25Non-TuitionFeesExpenses.pdf) editions (PDF) · [Student Profiles 2024–25](https://resources.finalsite.net/images/v1727105974/cannonschoolorg/q6vdhpxfxelejegmx4n8/2024-2025_StudentProfile_87212e_webemail.pdf) & [2025–26](https://web.archive.org/web/20260313013811/https://resources.finalsite.net/images/v1757349467/cannonschoolorg/i5lqf0krxcb4uejss6ul/Cannon_2526_Profile.pdf) · [Gratitude Report 2024–25](https://web.archive.org/web/20260717015803/https://www.cannonschool.org/support-cannon/gratitude-report) · [IRS Form 990](https://projects.propublica.org/nonprofits/organizations/560935064), EIN 56-0935064, via ProPublica · NC State Education Assistance Authority reports · Clarity Tuition help documentation. Third-party aggregators (figures from ~$10,900 to ~$30,700) checked and excluded. The school did not commission, review or approve this report.',
}

const CHARLOTTE_CHRISTIAN: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 23 Jul 2026; aid dates, requirement, aid application fee and Bridge Care 22 Nov 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'Every dollar figure carries the school year it applies to. The contract terms below are from 2023–24, three years before the tuition table.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Scholarships won by graduating seniors are college money — excluded entirely. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'Tuition by Band',
      title: 'Tuition by Price Band',
      confidence: 97,
      figureCaption: 'Published tuition by division',
      // Four consecutive years are published; the ghost bar shows 2025–26 and the
      // delta is the flat dollar increase, which lands as a different percentage
      // on each band.
      bands: [
        { label: 'Early Ed (JK–K)', amount: 21300, prior: 20350, delta: '+$950', serves: 'tk-k' },
        { label: 'Lower (1–4)', amount: 23295, prior: 22345, delta: '+$950' },
        { label: 'Middle (5–8)', amount: 24575, prior: 23625, delta: '+$950', serves: 'grade5' },
        { label: 'Upper (9–12)', amount: 27055, prior: 26105, delta: '+$950' },
      ],
      figureNote:
        'Every band rose by the same flat $950 into 2026–27 — a dollar increase, not a percentage, so the same rise lands harder on the lowest band. Over three transitions ($850, $1,500, $950) every band rose exactly $3,300: 18.33% at Early Education against 13.89% at Upper School.',
      figureNote2:
        'Caveat: in 2023–24 the school grouped grades 1–5 and 6–8; from 2024–25 it groups 1–4 and 5–8. Grade five moved bands, so those two rows are not strictly like-for-like across that boundary.',
      boxes: [
        {
          title: 'What tuition includes',
          body: 'The school says tuition covers: daily lunch by a contracted food service · textbooks and language arts novels · instructional technology support and an assigned device (iPad gr. 5–8, MacBook Air for Upper School) · the middle and upper school two-day spiritual life retreat and field trips · caps and gowns for seniors.',
        },
      ],
      source:
        'charlottechristian.com — [2026–27 Tuition & Fees chart](https://resources.finalsite.net/images/v1787800765/charlotte/wam30s6cqq5mgpzpxkan/2026-27tuitionchart.pdf) (PDF), retrieved 23 Jul 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Fees & Added Costs',
      title: 'Fees and Additional Costs',
      confidence: 93,
      // The only school of the four whose all-in estimate could be built: all 16
      // confirmed components carry a published price.
      componentsTitle: 'Sixteen parts to the full cost — all 16 priced',
      componentsAside: 'Enough is priced for an all-in estimate, well inside our 33% threshold',
      components: [
        { label: 'Tuition — four bands, priced', status: 'priced' },
        { label: 'Enrollment fee · $1,500 per student', status: 'priced' },
        { label: 'New family fee · $1,250 per family', status: 'priced' },
        { label: 'International student fee · $2,000/yr', status: 'priced' },
        { label: 'Tuition Protection Program · $250/yr', status: 'priced' },
        { label: 'Installment fee · $300/yr', status: 'priced' },
        { label: 'Application fee · $100 per child', status: 'priced' },
        { label: 'Extended day, 5 days · $325/mo', status: 'priced' },
        { label: 'Extended day, 3 days · $245/mo', status: 'priced' },
        { label: 'Extended day, 1 day · $125/mo', status: 'priced' },
        { label: 'Bridge care, JK–4 · $125/mo', status: 'priced' },
        { label: 'Daily drop-in · $50 per day', status: 'priced' },
        { label: 'Half-day early dismissal · $25 per day', status: 'priced' },
        { label: 'Late pickup · $25 per quarter hour', status: 'priced' },
        { label: 'Middle school extended day · $8 per hour, 3:00–5:00 p.m.', status: 'priced' },
        { label: 'Clarity aid application fee · $65', status: 'priced' },
      ],
      componentsNote:
        'The enrollment fee of $1,500 per student is non-refundable but applied to the tuition balance. The $300 installment fee includes the required $250 Tuition Protection Program, which leaves a $50 difference. The school does not publish an athletics participation fee or a fine arts schedule, so ask whether there are costs for either.',
      stats: [
        { value: '$21,600', label: 'Early Education all-in, common case (JK–K)' },
        { value: '$27,355', label: 'Upper School all-in, common case (gr. 9–12)' },
      ],
      source:
        'charlottechristian.com — [2026–27 Tuition & Fees chart](https://resources.finalsite.net/images/v1787800765/charlotte/wam30s6cqq5mgpzpxkan/2026-27tuitionchart.pdf) (PDF); [Apply](https://www.charlottechristian.com/admissions/apply) page, retrieved 23 Jul 2026; [Tuition](https://www.charlottechristian.com/admissions/tuition) page and [Extended Day packet](https://resources.finalsite.net/images/v1780338464/charlotte/ahr13amhtgtsrxgzpuwt/ExtendedDayPacket.pdf), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'Applying for Aid',
      title: 'Applying for Assistance — Process & Timeline',
      confidence: 96,
      timeline: [
        {
          when: '27 Feb 2026',
          detail:
            'New JK and kindergarten applicants notified of awards by this date (2026–27 cycle)',
        },
        {
          when: '2 Mar 2026',
          detail: 'Priority deadline for new applicants, **grades 1–12** (2026–27 cycle)',
          emphasis: true,
        },
        {
          when: '2 Apr 2026',
          detail:
            'New grades 1–12 applicants notified by this date (2026–27 cycle). Later applications still accepted, but awards are limited to funds available at each grade level',
        },
        {
          when: '2 Nov 2026',
          detail: 'Priority deadline for **current families** — via Clarity. Awards are sent at re-enrollment in February',
        },
        {
          when: '22 Jan 2027',
          detail: 'Priority deadline for **prospective families** — via Clarity. Awards are sent at acceptance, with the enrollment contract',
        },
      ],
      boxes: [
        {
          title: 'An unusual requirement',
          body: 'Every family applying for aid must **also apply to the North Carolina Opportunity Scholarship Program**. Applications for that state program open 1 Feb 2027.',
        },
        {
          tag: 'THE INSTRUCTIONS GIVE TWO VERSIONS',
          body: 'The 2026–27 instruction sheet gives the documentation requirement **twice, and the two versions differ**. One asks for the 2024 return, plus the 2025 return when available and a 2025 W-2. The other asks for the 2025 return, or the 2024 return with 2025 W-2s. Ask the school which one to follow.',
        },
        {
          title: 'Renewal & conditions',
          body: 'Families reapply each year. An award may be larger or smaller than the year before, as circumstances and the aid pool change. Awards are granted only after a student is accepted. The school belongs to the state independent schools athletic association, so no student may receive assistance of any form in exchange for playing a sport.',
        },
      ],
      source:
        'charlottechristian.com — [2026–27 Financial Assistance How to Apply / Due Dates](https://resources.finalsite.net/images/v1769003003/charlotte/nf0yf6xdi9fanpkianbz/2026-27financialaid.pdf) (PDF), retrieved 23 Jul 2026; Clarity platform, the 2 Nov 2026 / 22 Jan 2027 due dates, award timing and the state-scholarship requirement from the live [Tuition & Financial Assistance](https://www.charlottechristian.com/admissions/tuition) page, retrieved 22 Nov 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Discounts & Ceiling',
      title: 'Discounts, Remissions & the Award Ceiling',
      confidence: 80,
      tag: 'AID CAPPED AT 50% OF TUITION',
      figureCaption: 'The published 50% ceiling, by band',
      figureNote2:
        "The school states grants will not exceed 50% of tuition, so that aid reaches as many families as possible. We worked out the figures below from that cap. They show the largest grant one student could receive, not a typical award.",
      ladder: [
        { gift: 'Early Ed', share: 50, detail: 'ceiling · $10,650/yr' },
        { gift: 'Lower', share: 50, detail: 'ceiling · $11,647.50/yr' },
        { gift: 'Middle', share: 50, detail: 'ceiling · $12,287.50/yr' },
        { gift: 'Upper', share: 50, detail: 'ceiling · $13,527.50/yr' },
      ],
      figureNote:
        'Parents remain responsible for the balance of tuition and for all fees. The school does not publish an average or median award, or how many families receive aid. The ceiling is the only award figure it gives.',
      boxes: [
        {
          title: 'Family Fellowship — a published discount',
          body: 'A **$1,500 tuition credit** for the third, fourth or fifth student enrolled from the same household. Extended day carries a separate 25% sibling rate, applied to the third student against that family\'s lowest rate.',
        },
        {
          tag: 'WITHDRAWN',
          body: 'The 2024–25 chart carried a **$200 payment-in-full credit** for new students paying within two weeks of acceptance. It is not on the 2026–27 chart, and the school does not say why.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'Fundraising materials name clergy, faculty and partner-school support. They are not listed as programs a family can apply to. The school does not publish whether each is a separate tuition remission (lower tuition for that group) or money set aside within the main need-based program. No academic or general merit scholarship exists. The school rules out athletic awards.',
        },
      ],
      source:
        'charlottechristian.com — [Tuition & Financial Assistance](https://www.charlottechristian.com/admissions/tuition) page; [2026–27 Financial Assistance instruction sheet](https://resources.finalsite.net/images/v1769003003/charlotte/nf0yf6xdi9fanpkianbz/2026-27financialaid.pdf) (PDF), retrieved 23 Jul 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying & Contract',
      title: 'Paying, and the Contract',
      confidence: 92,
      plans: [
        {
          figure: '$1,500',
          label: 'Enrollment deposit',
          detail:
            'Per student, due at initial enrollment or re-enrollment. **Non-refundable**, and applied to the tuition balance.',
        },
        {
          figure: '1×',
          label: 'Paid in full',
          detail:
            'Encouraged by the school. There is no prepayment discount for 2026–27; the earlier $200 credit is no longer offered.',
        },
        {
          figure: '10×',
          label: 'Ten-month plan',
          detail:
            'Payments begin in June. **$300** per student per year installment fee, which includes the required Tuition Protection Program. No interest rate is stated.',
        },
        {
          figure: '$250',
          label: 'Tuition Protection',
          detail:
            'Per student per year, recommended for families paying in full. It governs refund eligibility — and per the 2023–24 terms it is the only route to any refund at all.',
        },
      ],
      boxes: [
        {
          tag: 'PLEASE CHECK — THESE CONTRACT TERMS ARE FROM 2023–24',
          body: 'These terms come from the 2023–24 enrollment packet, three years before the tuition table above. Ask the school whether they are still current. As published then, the terms allow **no tuition refund for any reason** without the Tuition Protection Program. With it, 90% of unused tuition is refunded on withdrawal before 1 May, and there is **no refund after 30 April**. Withdrawal begins with written notice to the division principal.',
        },
        {
          tag: 'LATE PAYMENTS, FROM THE SAME 2023–24 PACKET',
          body: 'A missed payment counts as a default (a failure to pay as agreed). The school may then make all tuition and fees due at once. If an account is more than sixty days past due, the school may revoke enrollment and refer the account to a collection agency. The responsible party then pays the court and legal costs.',
        },
      ],
      source:
        'charlottechristian.com — 2023–24 enrollment packet [research tier]; [2026–27 Tuition & Fees chart](https://resources.finalsite.net/images/v1787800765/charlotte/wam30s6cqq5mgpzpxkan/2026-27tuitionchart.pdf) (PDF)',
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'Trend, Reach & the Questions to Ask',
      confidence: 88,
      stats: [
        {
          value: '$342,300',
          label:
            'full JK–12 run at 2026–27 rates — our arithmetic, tuition only, not a projection',
        },
        { value: '$108,220', label: 'a Grades 9–12 run at 2026–27 rates' },
      ],
      boxes: [
        {
          title: 'Four consecutive years recovered',
          body: 'Every band rose **$850** into 2024–25, **$1,500** into 2025–26 and **$950** into 2026–27 — a flat dollar increment each time, totaling **+$3,300** per band, or 18.33% at the lowest band against 13.89% at the highest.',
        },
        {
          tag: 'THE REACH GAP',
          body: 'Section 4 cannot show how far aid reaches or how large awards are. The school publishes its 50% ceiling, but not the total awarded, the share of students, the average or the median. It does publish the gifts its assistance fund received: $48,422 in 2020–21, falling to $23,798 in 2024–25. That is money given to the fund, not money awarded to families.',
        },
      ],
      questionsNote:
        'Ordered by how much the answer would change a family\'s picture.',
      questions: [
        'What was the total tuition assistance awarded last year, and to how many families?',
        'What share of students receives assistance — and measured against which enrollment figure?',
        'What is the average award, and what is the median? Which of the two is the school quoting?',
        'Where does the assistance range realistically begin and end for a family in the middle?',
        'Are the 2023–24 contract terms still current, particularly the rule that the Tuition Protection Program is the only route to a refund?',
        'Are there athletics or fine arts participation costs, and what are the amounts?',
      ],
    },
  ],
  sources:
    'charlottechristian.com — [2026–27](https://resources.finalsite.net/images/v1787800765/charlotte/wam30s6cqq5mgpzpxkan/2026-27tuitionchart.pdf) and [2024–25](https://resources.finalsite.net/images/v1725556600/charlotte/domyev1ywikmbxfkpml9/2024-25tuitionchart.pdf) Tuition & Fees charts (PDF), [Tuition & Financial Assistance](https://www.charlottechristian.com/admissions/tuition), [2026–27 Financial Assistance How to Apply / Due Dates](https://resources.finalsite.net/images/v1769003003/charlotte/nf0yf6xdi9fanpkianbz/2026-27financialaid.pdf) (PDF), [Apply](https://www.charlottechristian.com/admissions/apply) page, [Endowment & Planned Giving](https://www.charlottechristian.com/support-christian/endowment-planned-giving), [Admissions FAQ](https://www.charlottechristian.com/admissions/faqs) (all 23 Jul 2026; Tuition & Financial Assistance re-read 22 Nov 2026) · 2023–24 enrollment packet, [2025–26 fees chart](https://resources.finalsite.net/images/v1753121155/charlotte/opclzyaqrt3clu4v2ud7/2025-26tuitionchart.pdf), [annual reports 2022–23](https://resources.finalsite.net/images/v1705021810/charlotte/qnnbankkqvph5w0svmyb/CurrentAnnualReport.pdf) & [2024–25](https://resources.finalsite.net/images/v1768875054/charlotte/charlotte/charlotte/charlotte/qz5ejjvxrr9esc8ziod3/2024-25_AnnualReport.pdf), [lower school extended day packet](https://resources.finalsite.net/images/v1780338464/charlotte/ahr13amhtgtsrxgzpuwt/ExtendedDayPacket.pdf), [IRS Forms 990](https://projects.propublica.org/nonprofits/organizations/560750913) via ProPublica, [MinistryWatch entry](https://db.ministrywatch.com/ministry.php?ein=560750913) [all research tier]. Aggregators (figures ~$17,200 to $26,105) checked and excluded. The school did not commission, review or approve this report.',
}

/* ── Covenant Day ── transcribed from the school's tuition page (2026-27), the
   2026-2027 Tuition Payment Terms and Conditions and financial-aid packet PDFs,
   and the 2025-2026 terms for last year's rates only — see
   source-material/financial-aid-tuition/covenant-day/. The structural fact
   shaping the whole aid-numbers section: as a ministry of Christ Covenant
   Church (PCA), the school is IRS-exempt from filing Form 990, so no aid
   totals exist anywhere to find — a first for this roster. */
const COVENANT_DAY: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 15 Aug 2026; aid fee and dates 22 Nov 2026; budget line 22 Dec 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'Tuition and payment terms are for 2026–27. The 2025–26 terms supply last year’s rates only. The aid dates are from the 2026–27 cycle, which has closed.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance while enrolled — not college aid. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'Tuition by Band',
      title: 'Tuition by Grade Level',
      confidence: 95,
      figureCaption: 'Published tuition by grade band',
      bands: [
        { label: 'JK & K', amount: 15490, prior: 14290, delta: '+8.4%', serves: 'tk-k' },
        { label: 'Grades 1–5', amount: 17790, prior: 16590, delta: '+7.2%' },
        { label: 'Grades 6–8', amount: 20490, prior: 19290, delta: '+6.2%' },
        { label: 'Grades 9–12', amount: 22790, prior: 21590, delta: '+5.6%' },
      ],
      figureNote:
        'Four bands from junior kindergarten through grade 12, a $7,300 spread. The rise from 2025–26 was a flat $1,200 at every band — a dollar increase, not a percentage one, which is why the youngest band shows the steepest percent change.',
      figureNote2:
        'The school says tuition includes: on-campus computers/iPads · technology expenses · school retreats and required field trips · science lab and elective fees · most athletic expenses.',
      source:
        'covenantday.org — [Tuition & Financial Aid](https://www.covenantday.org/admissions/tuition-financial-aid) (2026-27 table); [2026-2027 Tuition Payment Terms and Conditions](https://resources.finalsite.net/images/v1768486957/covenant/gmuysnpyrcfzpsnlxnnc/2026-2027TuitionPaymentTermsandConditions.pdf) PDF; [2025-2026 Tuition Payment Terms and Conditions](https://resources.finalsite.net/images/v1754326613/covenant/bhpp1ljaepvofjcqlxnh/2025-2026TuitionPaymentTermsandConditions.pdf) PDF (prior-year rates), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Fees & Added Costs',
      title: 'Fees and Additional Costs',
      confidence: 85,
      componentsTitle: 'A short, mostly-priced list',
      components: [
        { label: 'Enrollment deposit · $1,000, credited to tuition', status: 'priced' },
        { label: 'FACTS monthly-plan fee · $50/yr', status: 'priced' },
        { label: 'Card-processing fee · 3.05% of payment', status: 'priced' },
        { label: 'Extended Day (JK–8) · $58–$248/mo per session', status: 'priced' },
        { label: 'Laptop, grades 9–12 · bring your own', status: 'unpriced' },
        { label: 'Tutoring / special testing beyond classroom help', status: 'unpriced' },
        { label: 'Uniform (JK–8) / HS dress code', status: 'unpriced' },
        { label: 'FACTS aid application fee · $45', status: 'priced' },
      ],
      componentsNote:
        'Tuition covers a lot here: retreats, required field trips, lab and elective fees, and most athletic expenses. So there are few extras to pay for. Grades 9–12 must supply a laptop meeting the school’s specs.',
      boxes: [
        {
          title: 'The deposit is aid-aware',
          body: 'The $1,000 per-student deposit is non-refundable and credited to tuition. Families who send in a completed aid application before they enroll may ask the Business Office to **halve it** while the application is reviewed. But if you wait for an aid decision and do not pay the deposit, no seat is held.',
        },
      ],
      source:
        '[2026-2027 Tuition Payment Terms and Conditions](https://resources.finalsite.net/images/v1768486957/covenant/gmuysnpyrcfzpsnlxnnc/2026-2027TuitionPaymentTermsandConditions.pdf) PDF; [Financial Aid Information Packet 2026-2027](https://resources.finalsite.net/images/v1768487046/covenant/i3e3yxqehr2pidswgeyq/FinancialAidatCovenantDay-2026-27.pdf) (PDF); covenantday.org — [Tuition & Financial Aid](https://www.covenantday.org/admissions/tuition-financial-aid), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'Aid Process and Timeline',
      confidence: 80,
      timeline: [
        {
          when: 'With admission',
          detail: 'Families submit the aid application **concurrently with the admissions application**, through FACTS — the same platform that runs tuition billing',
        },
        {
          when: 'Prerequisite',
          detail: 'Proof of application for the **NC Opportunity Scholarship** is mandatory before any CDS aid is considered',
          emphasis: true,
        },
        {
          when: 'On completion',
          detail: 'Decisions are communicated only once an application is complete, including all supporting documentation',
        },
        {
          when: 'Every year',
          detail: 'No multi-year award — families submit a new application each year',
        },
        {
          when: 'By Feb 10, 2026',
          detail: '2026–27 cycle: new families who finish the aid application by this date get a decision with their offer letter. Current families contact the Business Office by this date for the half deposit, ahead of Feb 17 re-enrollment',
        },
        {
          when: 'By Mar 10, 2026',
          detail: '2026–27 cycle: current families send all tax documents by this date to be in the first round',
        },
      ],
      boxes: [
        {
          title: 'Platform & scope',
          body: '**FACTS** runs the confidential need assessment and charges **$45** for the application. Aid is need-based only, and only the party responsible for paying tuition may apply. Contact: Christen Marshall, Student Accounts Coordinator, 704-708-6102.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not publish an appeals process or a limit on awards.',
        },
      ],
      source:
        'covenantday.org — [Tuition & Financial Aid](https://www.covenantday.org/admissions/tuition-financial-aid); [2026-2027 Tuition Payment Terms](https://resources.finalsite.net/images/v1768486957/covenant/gmuysnpyrcfzpsnlxnnc/2026-2027TuitionPaymentTermsandConditions.pdf) §6; [Financial Aid Information Packet 2026-2027](https://resources.finalsite.net/images/v1768487046/covenant/i3e3yxqehr2pidswgeyq/FinancialAidatCovenantDay-2026-27.pdf) (PDF), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-numbers',
      navTitle: 'Aid in Numbers',
      title: 'What the Numbers Disclose',
      confidence: 25,
      stats: [
        { value: 'No 990', label: 'church ministry — IRS-exempt from filing' },
        { value: 'Not published', label: 'aid alone, averages, or share on aid' },
      ],
      figureNote:
        'The school publishes no share of students on aid and no average award. Its 2025–26 budget gives financial aid and base discounts as one figure.',
      boxes: [
        {
          tag: 'PUBLISHED — AID AND DISCOUNTS AS ONE FIGURE',
          body: 'The school’s 2025–26 Annual Report lists **$1,406,137** for “Financial Aid & Base Discounts” in its operating budget. It counts aid and discounts together, so it is not an aid total by itself.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'Covenant Day is a ministry of Christ Covenant Church (PCA), and the IRS designates it a **religious organization not required to file Form 990** (EIN 56-1656570, exempt since 1989). When a school files a Form 990, you can check its aid totals there. Covenant Day has **no filing to check**, because of how the school is set up. For aid totals, ask the school directly.',
        },
      ],
      source:
        'projects.propublica.org — [Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/561656570), EIN 56-1656570, retrieved 15 Aug 2026; [2025–2026 Annual Report](https://issuu.com/covenantday/docs/annual_report_2026_pages), p. 4, read 22 Dec 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Discounts & State Aid',
      title: 'Merit, Discounts & State Scholarships',
      confidence: 88,
      tag: 'ALL SCHOOL AID IS NEED-BASED',
      plans: [
        {
          figure: '$1,500',
          label: 'Multi-child discount',
          detail: 'Off tuition for the **third and each additional student** from the same household, applied to the children in the lowest grades. The discount does not apply to families with two children.',
        },
        {
          figure: '$400',
          label: 'Christ Covenant Church member discount',
          detail: 'Per enrolled student, for members of the sponsoring church — membership affirmed during online enrollment, with a February 1 cutoff for full-year eligibility.',
        },
        {
          figure: 'NC',
          label: 'Opportunity Scholarship + ESA+',
          detail: 'The school accepts both NCSEAA-administered programs — and applying for the Opportunity Scholarship is a **prerequisite** for CDS aid, so state aid is the designed first layer of every package.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not list merit scholarships; its aid is need-based only. It does not publish a sibling discount before the third child, a military or clergy discount, or an employee-remission policy.',
        },
      ],
      source:
        '[2026-2027 Tuition Payment Terms](https://resources.finalsite.net/images/v1768486957/covenant/gmuysnpyrcfzpsnlxnnc/2026-2027TuitionPaymentTermsandConditions.pdf) §3; covenantday.org — [Tuition & Financial Aid](https://www.covenantday.org/admissions/tuition-financial-aid), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Payment Plans & Contract Terms',
      confidence: 92,
      plans: [
        {
          figure: '1×',
          label: 'Annual plan',
          detail: 'The full balance due by **May 1** preceding the school year. No prepayment discount is published.',
        },
        {
          figure: '9×',
          label: 'Monthly plan (FACTS)',
          detail: 'Nine equal installments, **May through January**, autopaying on the 5th or 20th — plus a $50/year FACTS fee. Note the season: payments start four months before school does.',
        },
        {
          figure: '3.05%',
          label: 'Card surcharge',
          detail: 'Debit/credit payments incur a 3.05% processor fee; bank drafts avoid it. On a $22,790 tuition that is roughly $695.',
        },
        {
          figure: '10th',
          label: 'Withdrawal cutoff',
          detail: 'Withdrawals must be official by the 10th of the month to skip that month’s installment; refunds equal installments whose due date has not passed. Monthly-plan families current on payments get no refund and owe no more.',
        },
      ],
      boxes: [
        {
          title: 'Non-current accounts',
          body: 'Accounts more than 30 days past due can suspend re-enrollment, report cards, transcript release — and class access. Under a standard force-majeure clause, families still owe tuition during closures.',
        },
      ],
      source: '[2026-2027 Tuition Payment Terms](https://resources.finalsite.net/images/v1768486957/covenant/gmuysnpyrcfzpsnlxnnc/2026-2027TuitionPaymentTermsandConditions.pdf) §§1–2, 7–8, retrieved 22 Nov 2026',
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'The Trend, and What to Ask',
      confidence: 60,
      stats: [
        { value: '+$1,200', label: 'flat increase at every band, 2025–26 → 2026–27' },
        { value: '$22,790', label: 'top band' },
        { value: '2 yrs', label: 'of published rates (2025–26 and 2026–27 terms PDFs)' },
      ],
      questionsTitle: 'Questions to ask the school',
      questions: [
        'What share of families receive aid, and what is the average award?',
        'What are the 2027–28 aid deadlines and decision dates? The published packet covers 2026–27.',
        'How does the mandatory NC Opportunity Scholarship application interact with CDS aid now that the state program has no income cap and pays by income tier?',
        'Is there an appeals or mid-year change-of-circumstance process?',
        'Was the flat-$1,200 increase a one-year choice or the standing pattern?',
      ],
      source: 'Synthesis of the sources cited on the sections above',
    },
  ],
  sources:
    'covenantday.org — [Tuition & Financial Aid](https://www.covenantday.org/admissions/tuition-financial-aid) · [2026-2027 Tuition Payment Terms and Conditions](https://resources.finalsite.net/images/v1768486957/covenant/gmuysnpyrcfzpsnlxnnc/2026-2027TuitionPaymentTermsandConditions.pdf) (PDF) · [Financial Aid Information Packet 2026-2027](https://resources.finalsite.net/images/v1768487046/covenant/i3e3yxqehr2pidswgeyq/FinancialAidatCovenantDay-2026-27.pdf) (PDF), both retrieved 22 Nov 2026 · [2025-2026 Tuition Payment Terms and Conditions](https://resources.finalsite.net/images/v1754326613/covenant/bhpp1ljaepvofjcqlxnh/2025-2026TuitionPaymentTermsandConditions.pdf) (PDF, prior-year rates) · [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/561656570) (EIN 56-1656570) — retrieved 15 Aug 2026',
}

const DAVIDSON_DAY: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 22 Jul 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'The school replaces its tuition table each year. Rates back to 2022–23 come from saved copies. If a figure has no date, we say so.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance while enrolled — not college aid. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'Tuition by Division',
      title: 'Tuition by Grade Level',
      confidence: 90,
      figureCaption: 'Published tuition by division',
      // 2025–26 rates recovered from Wayback (see "… - Tuition History.md" in
      // source-material). The Early Childhood prior-year figure is the FULL-TIME
      // price: through 2023–24 the band had six labeled options (half-day from
      // $12,290 in 2022–23); by 2025–26 only full-time rows remained, and for
      // 2026–27 it is a single row. Charting the current
      // row against the discontinued half-day price would invent an ~84% rise.
      bands: [
        { label: 'Early Childhood', amount: 22590, prior: 21620, delta: '+4.5%', serves: 'tk' },
        { label: 'Lower (K–4)', amount: 25010, prior: 23930, delta: '+4.5%' },
        { label: 'Middle (5–8)', amount: 26320, prior: 25190, delta: '+4.5%', serves: 'grade5' },
        { label: 'Upper (9–12)', amount: 26910, prior: 25750, delta: '+4.5%' },
      ],
      figureNote:
        'Four division bands covering ages two through 12th grade, a $4,320 spread from lowest to highest. The school does not publish rate history, but archived copies of the tuition page carry 2022–23 onward — every division has risen about 4.5% a year since 2023–24. The school does not publish half-day options, separate rates for new and returning families, or what tuition includes.',
      figureNote2:
        'The Early Childhood bar compares full-time rates only. Through 2023–24 the band had six labeled options (half-day from $12,290 in 2022–23). By 2025–26 only full-time rows remained, and for 2026–27 it is one row, so the full-time figure is the only fair one to compare.',
      source:
        'davidsonday.org — [Tuition and Affordability](https://www.davidsonday.org/admission/tuition-and-affordability) (published 9 Apr 2026), retrieved 22 Jul 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Fees & Added Costs',
      title: 'Fees and Additional Costs',
      confidence: 70,
      componentsTitle: 'Roughly a dozen costs — 6 have a published price',
      componentsAside: 'No all-in estimate: too few of the costs have a published price',
      components: [
        { label: 'Refund Plan fee · 2.8% of tuition', status: 'priced' },
        { label: 'Yearbook · $75', status: 'priced' },
        { label: 'Technology, gr. 7–12 · $500', status: 'priced' },
        { label: 'Field Experience, gr. 4–12 · $500–$1,000', status: 'range' },
        { label: 'Textbooks, gr. 7–12 · $300–$1,000', status: 'range' },
        { label: 'Extended care · no rate', status: 'unpriced' },
        { label: 'Lunch · no rate on the public site', status: 'unpriced' },
        { label: 'Athletics team packs & equipment · no rate', status: 'unpriced' },
        { label: 'Arts supplies & instruments · no rate', status: 'unpriced' },
        { label: 'Summer programs · no rate', status: 'unpriced' },
        { label: 'Admission application fee · $100', status: 'priced' },
        { label: 'Current enrollment deposit · no amount', status: 'unpriced' },
      ],
      componentsNote:
        'Too many prices are missing to give a fair range, so we do not show one. Extended care, athletics and arts are the main gaps. Financial aid does not cover any of the three, so a family pays for them on top of an award.',
      boxes: [
        {
          tag: 'NOT PUBLISHED — THE DEPOSIT',
          body: 'The deposit was **$2,400 per student for 2022–23**. The current amount is not published, and neither is whether it can be refunded. The school says each family will see the deposit in its Enrollment Tuition Contract, inside the family portal. It is drafted by bank transfer as soon as the contract is signed.',
        },
        {
          title: 'Uniforms & transportation',
          body: 'Uniforms are required (Early Preschool exempt). Families buy them from regular stores, and a local vendor adds the logo. So clothing prices are set by those sellers, and the school does not publish them as a fee. The school does not list a bus or transportation charge, most likely because it does not offer a bus.',
        },
      ],
      source:
        'davidsonday.org — [Tuition and Affordability](https://www.davidsonday.org/admission/tuition-and-affordability); deposit, [enrollment](https://www.davidsonday.org/enrollment-instructions) and [back-to-school](https://web.archive.org/web/20260810043917/https://www.davidsonday.org/back-to-school-site) pages, retrieved 22 Jul 2026; application fee, [Admission Process](https://www.davidsonday.org/admission/admission-process), retrieved 8 Dec 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'Aid Process and Timeline',
      confidence: 85,
      timeline: [
        {
          when: '15 Feb',
          detail:
            'Single deadline, recurring every year — application via **Clarity**, with a Form 4506c so tax returns pull in directly',
        },
        {
          when: 'Early Mar',
          detail:
            'A Financial Aid Committee meets, then on a rolling basis, working from qualification guidance supplied by Clarity',
        },
        {
          when: 'With contracts',
          detail:
            'The award appears inside the Enrollment Tuition Contract — families review and sign within two weeks of receipt',
          emphasis: true,
        },
        {
          when: 'Every year',
          detail:
            'There is no multi-year award; families reapply annually and the 15 February deadline recurs',
        },
      ],
      boxes: [
        {
          title: 'Platform & cost to apply',
          body: '**Clarity Financial Aid** · **$60** charged on submission (2025–26 cycle guide). Families create a new Clarity account the first time they use the system. Aid is an award, not a loan — it is not repaid. Late applications are processed if funds remain.',
        },
        {
          title: 'Divorced or separated parents',
          body: 'Each parent is expected to complete a Clarity application and send tax returns. The only stated exception is a divorce agreement that makes one parent alone responsible for school costs.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'Ask the school about these: a process to appeal or ask for a second look · a policy for a mid-year change in a family\'s situation · whether admission is need-blind (decided without looking at ability to pay) or need-aware (ability to pay can count) · who sits on the committee. **Good to know:** older aid pages still come up in searches. They describe Acclaim as being for rising 8th-graders and Wolter for rising 9th-graders in 2025–26. The school’s page now says Class of 2030 and Upper School applicants.',
        },
      ],
      source:
        'davidsonday.org — [Tuition and Affordability](https://www.davidsonday.org/admission/tuition-and-affordability); [Clarity family application guide](https://bbk12e1-cdn.myschoolcdn.com/ftpimages/660/misc/misc_231824.pdf) (2025–26), retrieved 22 Jul 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Scholarships',
      title: 'Merit, Scholarships & Discounts',
      confidence: 78,
      tag: 'BOTH SCHOLARSHIPS REQUIRE NEED',
      // Davidson Day is the only school of the four with named scholarships
      // carrying a published share of tuition, so the ladder is repurposed to
      // show coverage rather than donor gift levels.
      figureCaption: 'What each named scholarship covers',
      figureNote2:
        'Neither is a pure merit award sitting on top of a need-based package — qualifying for need-based assistance is a precondition for each.',
      ladder: [
        {
          gift: 'Acclaim',
          share: 90,
          detail: 'of tuition through graduation · Class of 2030',
        },
        {
          gift: 'Wolter',
          share: 98,
          detail: 'all but $500 of annual tuition · Upper School',
        },
      ],
      figureNote:
        'Acclaim Scholars marks the school\'s 25th anniversary. It expects a strong academic record and excellent character. The Wolter Family Foundation Scholarship is paid for by a family foundation based in Cornelius, not by the school. It asks for strong recommendations and significant demonstrated need. Both depend on the student staying in good standing.',
      // B (plan consistency4, DD-T3, re-read 2026-11-22): the same page prints "$3,000 per
      // year, per student", Acclaim "90% of tuition" and Wolter "all but $500". Both named
      // awards exceed the implied ceiling. No winner picked; the report carries the question.
      boxes: [
        {
          tag: 'NOT PUBLISHED — THE LARGEST AWARD',
          body: 'The school states no award covers full tuition and that maximum-award families pay **$3,000 per year, per student** (2026–27). Against published tuition that implies ceilings of $19,590 (Early Childhood) to $23,910 (Upper School) — our arithmetic, not a school figure. The school’s two named scholarships state larger awards, so ask whether the $3,000 minimum applies to them. The school does not publish the share of students on aid, its total aid budget, or the average or median award.',
        },
        {
          tag: 'NOT PUBLISHED — DISCOUNTS',
          body: 'No sibling, military or clergy discount is published. No indexed tuition (a price set by family income) or sliding scale is published either. Employee parents have a separate enrollment process. But the school does not say whether employees get any tuition remission (reduced tuition for employees). The school also does not publish how many scholarships it gives each year, or what it takes to renew them beyond staying in good standing.',
        },
      ],
      source:
        'davidsonday.org — [Tuition and Affordability](https://www.davidsonday.org/admission/tuition-and-affordability) (published 9 Apr 2026), retrieved 22 Jul 2026 · [Enrollment Instructions for Employees](https://www.davidsonday.org/enrollment-instructions-for-employees), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Payment Plans & Contract Terms',
      confidence: 55,
      plans: [
        {
          figure: '2.8%',
          label: 'Refund Plan fee',
          detail:
            'Of tuition, 2026–27. The school does not say whether it is required or optional. On Upper School tuition of $26,910 that is a meaningful sum, so it is worth asking.',
        },
        {
          figure: '2 wk',
          label: 'Contract signing window',
          detail:
            'Both parents log into the family portal under their own email addresses, select a payment option, initial to authorize drafting, and sign. The deposit is drafted immediately once submitted.',
        },
        {
          figure: '—',
          label: 'Full menu not published',
          detail:
            'Each family\'s contract, not a public page, shows whether annual, semi-annual and monthly plans are all offered, and on what terms. No prepayment discount or outside tuition lender is named, and billing is handled in-house.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED — CONTRACT TERMS',
          body: 'Deposit refundability · what a family owes if it withdraws or leaves mid-year. These terms are in the Enrollment Tuition Contract. Enrolling families get it through the portal, and it is not publicly available.',
        },
      ],
      source:
        'davidsonday.org — [enrollment instructions](https://www.davidsonday.org/enrollment-instructions) and deposit instructions, retrieved 22 Jul 2026',
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'Trend, Reach & the Questions to Ask',
      confidence: 50,
      stats: [
        {
          value: '$337,970',
          label:
            'full K–12 run at 2026–27 rates — our arithmetic, tuition only, not a projection',
        },
        { value: '$107,640', label: 'a Grades 9–12 run at 2026–27 rates' },
      ],
      boxes: [
        {
          tag: 'FOUR YEARS, FROM THE ARCHIVE',
          body: 'The school publishes no rate history, because each year\'s table replaces the one before. But archived copies show 2022–23 onward. Every division has risen a near-flat **~4.5% a year** since 2023–24. Early Childhood years are left out of the run above, because the number of years a child spends in that band varies.',
        },
        {
          tag: 'A COMPARISON TRAP IN THE EARLY YEARS',
          body: 'The Early Childhood band was **restructured**, not merely repriced: six labeled options through 2023–24 (half-day from $12,290 in 2022–23) became a single row for 2026–27. Comparing the current row against the 2022–23 half-day price would suggest an ~84% increase that never happened. The Section 01 chart compares full-time rates only.',
        },
      ],
      questionsNote:
        'The school does not publish these answers, and each one affects what a family pays or receives.',
      questions: [
        'What share of students receive tuition assistance, and is that share of total enrollment or of families who applied?',
        'What is the total aid budget this year, and what is the average award?',
        'Is the 2.8% Refund Plan fee required, or can we decline it?',
        'What is the current enrollment deposit, and under what conditions is it refundable?',
        'What do we owe if we withdraw mid-year?',
        'What do extended care, lunch, athletics team packs and arts materials cost per year?',
        'Are admission decisions made with or without reference to our aid application?',
        'What tuition increase do you expect for next year?',
        'Does the $3,000 minimum payment apply to Acclaim and Wolter scholars?',
      ],
    },
  ],
  sources:
    'davidsonday.org — [Tuition and Affordability](https://www.davidsonday.org/admission/tuition-and-affordability) (published 9 Apr 2026), [enrollment instructions](https://www.davidsonday.org/enrollment-instructions), deposit instructions and [back-to-school](https://web.archive.org/web/20260810043917/https://www.davidsonday.org/back-to-school-site) pages (all 22 Jul 2026) · [Enrollment Instructions for Employees](https://www.davidsonday.org/enrollment-instructions-for-employees) (22 Nov 2026) · [Clarity Financial Aid family application guide](https://bbk12e1-cdn.myschoolcdn.com/ftpimages/660/misc/misc_231824.pdf), 2025–26 cycle · [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/111976223), EIN 11-1976223, Form 990 FY2019–FY2025. Third-party listing sites disagree with one another on both tuition and enrollment and are not the source of any figure here. The school did not commission, review or approve this report.',
}

const CHARLOTTE_LATIN: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 24 Jul 2026 · bus, Talons and testing fees as of 22 Nov 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'Every dollar figure carries the school year it applies to. The Student Life Transportation page gives 2026–27 bus fees. The Admissions Transportation page still gives 2025–26 fees.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance toward attending this school — not the FAFSA, CSS Profile or college merit money. Not financial advice. Published sources answer roughly 75% of the questions in this series.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'The Tuition Table',
      title: 'The Tuition Table — Price by Band',
      confidence: 95,
      figureCaption: 'Published tuition by band, 2026–27',
      // No `prior` on any band: unlike Country Day, Cannon and Davidson Day,
      // no tuition-history file exists for Latin. The deep-dive states the web
      // archive could not be reached across repeated attempts, so there are no
      // school-published 2022–23 through 2025–26 rates to ghost against. Third-
      // party summaries of past tuition exist but disagree with one another and
      // are deliberately not used. See the Section 07 note.
      bands: [
        { label: 'TK & Kindergarten', amount: 27600, serves: 'tk-k' },
        { label: 'Grades 1–5', amount: 32600 },
        { label: 'Grades 6–8', amount: 35200 },
        { label: 'Grades 9–12', amount: 36500 },
      ],
      figureNote:
        'Four price bands cover every grade, Transitional Kindergarten through Grade 12. The fees are for the 2026-27 school year. Tuition includes most course and laboratory fees. Textbooks are included in TK–5. In grades 6–12 they are an additional expense, and that amount is not published.',
      figureNote2:
        'Enrollment context: 1,555 students total, 586 in the Upper School (2025–26 Upper School Profile).',
      source:
        'charlottelatin.org — [Tuition & Financial Assistance](https://www.charlottelatin.org/admissions/tuition-financial-assistance); [Upper School Profile 2025–26](https://resources.finalsite.net/images/v1760637579/charlottelatin/qzxflgjmybf7ydg71xab/USProfile-2.pdf), retrieved 24 Jul 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Beyond Tuition',
      title: 'Beyond Tuition — The Real Cost of Attendance',
      confidence: 72,
      componentsTitle: 'Fourteen costs for a 2026–27 family — 6 with no published price',
      componentsAside: 'No all-in estimate: 43% of the costs have no published price, and our limit is 33%',
      components: [
        { label: 'Tuition — four bands, priced', status: 'priced' },
        { label: 'Enrollment deposit · $2,500, non-refundable', status: 'priced' },
        { label: 'Class trip advance · up to $710 (gr. 5–8, 12)', status: 'priced' },
        { label: 'Student accident insurance · $75, optional', status: 'priced' },
        { label: 'Tuition Refund Plan · 0.53% of tuition, optional', status: 'priced' },
        { label: "Hawks' Club extended day · priced, TK–5 only", status: 'priced' },
        { label: 'Bus service · $1,900 round trip, $950 one way', status: 'priced' },
        { label: 'Textbooks, grades 6–12 · no rate', status: 'unpriced' },
        { label: 'Meals · no price list', status: 'unpriced' },
        { label: 'Athletics participation · no rate', status: 'unpriced' },
        { label: 'School trips beyond the class-trip advance · no rate', status: 'unpriced' },
        { label: 'Enrichment programs · no rate', status: 'unpriced' },
        { label: 'Talons youth sports · $195–$375 for the winter and spring programs priced so far', status: 'priced' },
        { label: 'Lower School uniforms · supplier purchase, no amount', status: 'unpriced' },
      ],
      componentsNote:
        'Eight components are priced at 2026–27. The other six have no published rate. In its strategic plan, the school says families often arrive with tuition assistance but are unprepared for extra costs, such as athletics, school trips and other activities.',
      boxes: [
        {
          title: 'Bus service — two pages, two school years',
          body: 'The Student Life Transportation page lists 2026–27 fees: round trip **$1,900** and one way **$950**. Students without a round-trip plan pay by activity. The Middle and Upper School sports activity bus costs **$550** per season. The Talons and enrichment buses cost **$80** per session. Play-practice buses cost **$80** per play, or **$160** in Middle School. The Admissions Transportation page still lists 2025–26 fees: **$1,800** round trip, **$900** one way and **$450** per season for the activity bus.',
        },
        {
          title: "Hawks' Club — two rows break their own pattern",
          body: 'Per-semester, TK–5, 2026–27. Three of five rows scale exactly with their own one-day rate; two do not. TK/K 1:30–4:30 p.m.: $635 a semester for one day a week implies $2,540 for four days and $3,175 for five. The table prints **$2300** and **$2,540**. Grades 1–5 2:55–4:30 p.m.: $295 a semester for one day a week implies $1,180 for four days. The table prints **$1,880**. We show both rows as the school published them, so confirm the prices with the business office.',
        },
        {
          tag: 'NOT LISTED, SO NOT COUNTED AS A CHARGE',
          body: 'General activity, technology, facilities, new-family and graduation fees · arts, instrument or production fees · a required device purchase · a costed summer coursework requirement. A fee that is not listed most likely does not apply, but check with the school. Admissions testing is a separate charge: the CAIS brochure gives $300 for the WPPSI or WISC-V, paid to the psychologist.',
        },
        {
          tag: 'THE SCHOOL INTENDS TO ANSWER THIS ITSELF',
          body: 'The school plans to study this itself. Goal 5.1 of its strategic plan is a comprehensive audit of the full costs of a Latin education. It would cover tuition, trips, extracurricular programs and out-of-school experiences. So these are questions the school already wants to answer.',
        },
      ],
      source:
        'charlottelatin.org — [Tuition & Financial Assistance](https://www.charlottelatin.org/admissions/tuition-financial-assistance); [Transportation, Admissions page](https://www.charlottelatin.org/admissions/transportation); [Hawks\' Club](https://www.charlottelatin.org/after-school/hawks-club); [CAIS 2027-2028 brochure](https://resources.finalsite.net/images/v1786969110/charlottelatin/zqmzmbmo4bnhaqcddhl6/CAIS2027-2028Upload.pdf) (testing fee, retrieved 22 Nov 2026); [Dining](https://www.charlottelatin.org/student-life/dining); [Charlotte Latin Strategic Plan, "Access and Affordability"](https://www.charlottelatinleads.org/access-and-affordability), retrieved 24 Jul 2026 · [Transportation, Student Life page](https://www.charlottelatin.org/student-life/transportation); [Talons Sports Program](https://www.charlottelatin.org/after-school/youth-sports-recreation-program), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'The Aid Engine — Process, Forms & Timeline',
      confidence: 86,
      note: 'platform, dates, method and decision-maker are all published',
      timeline: [
        { when: '15 Sep', detail: 'Financial aid application process **opens**' },
        {
          when: '15 Nov',
          detail:
            'Returning families apply again each year: all financial aid materials are due by **15 November** for the award to appear on the annual enrollment contract',
        },
        {
          when: '15 Jan',
          detail:
            'Priority round deadline: **15 January 2027** for the next cycle. Applications in by this date are considered for priority decisions',
          emphasis: true,
        },
        {
          when: '26 Feb · 9 Apr',
          detail:
            'Award decisions are communicated on notification day: 26 February 2027 for TK and K, 9 April 2027 for Grades 1–11. The school\'s financial aid FAQ says an award is written on the enrollment contract, which is published at acceptance. So a family sees its award in the contract itself',
        },
      ],
      boxes: [
        {
          title: 'Platform & how a family applies',
          body: '**Clarity.** One application covers all children in a family. It is designed for a phone, and the school says it takes **30 minutes or less**. You can save your progress and come back. Federal 1040 and W2 documents transfer automatically from the IRS after a verification step. The family application guide and platform quick-reference are published in **English and Spanish**.',
        },
        {
          title: 'How need is determined, and who decides',
          body: 'The school defines need as the difference between tuition and what the family is able to pay. It says it strives to cover 100% of the need it identifies. That is a goal, not a guarantee of any particular award. A **Financial Aid Committee** conducts the review and decision.',
        },
        {
          title: 'Need-blind (admission decided without looking at ability to pay)',
          body: 'The school says an applying family can expect a decision that is **need-blind**. In other words, applying for aid does not affect the admission decision.', // plain-ok: need-blind
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'What it costs a family to apply (aid platforms often charge a fee, and the pages do not say whether one applies here) · the confidentiality policy: who inside the school sees a family\'s financial information, and how long it is kept.',
        },
      ],
      source:
        'charlottelatin.org — [Tuition & Financial Assistance](https://www.charlottelatin.org/admissions/tuition-financial-assistance); [Policies, Procedures and Documents](https://www.charlottelatin.org/admissions/tuition-financial-assistance/policies-procedures-and-documents), retrieved 24 Jul 2026 · [Application Process](https://www.charlottelatin.org/admissions/application-process) (award dates), retrieved 20 Nov 2026 · "[Commonly Asked Questions about Financial Aid](https://docs.google.com/document/d/1t1sFQuFUKNG3-39FrDofWJDkbe_MOtRs/edit)" and "[How to Apply for Financial Aid](https://docs.google.com/document/d/1q7BaP7wBPIi4y5bFFqotfPQzl79bpzhd/edit)" (full text, 22 Nov 2026)',
    },
    {
      id: 'fa-numbers',
      navTitle: 'The Aid Numbers',
      title: 'The Aid Numbers — How Much, To Whom, How Far',
      confidence: 80,
      note: 'the school shares an unusual amount of detail here',
      stats: [
        { value: '$3.25M', label: 'total financial aid awarded (2024–25)' },
        { value: '6%', label: 'of the total operational budget (2024–25)' },
        { value: '$17,900', label: 'average award (2024–25) — an average, not a median' },
        { value: '14%', label: 'of students receiving some funding — no year stated' },
        { value: '36', label: 'students holding awards from 17 endowed scholarships (2024–25)' },
      ],
      boxes: [
        {
          title: 'What is published, and where',
          body: 'The tuition page gives four 2024–25 figures: total awarded **$3.25M** · aid as **6%** of operational budget · average award **$17,900** · **36 students across 17 endowed scholarships**. The school also gives two other totals: **$3.125M** offered in 2021–22 (strategic plan) and over three million dollars, with no year (policies page). These come from different years, so do not add them together or read them as a trend.',
        },
        {
          tag: 'THE SHARE OF STUDENTS WITH AID HAS NO YEAR',
          body: 'The measure most families look for first **is** published. On its strategic-plan site, the school says 14% of students receive some funding. That is a share of all **students**, not of applicants or families who filed for aid, where the share usually looks larger. The school does not give a year for it. The figure next to it is from 2021–22, but this one may not be.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'The **median** award — the published $17,900 is an average, so a typical or middle award may differ · the award range, smallest to largest · whether any need-based award covers full tuition · how many students or families receive need-based aid overall (the count of 36 is endowed scholarships only).',
        },
        {
          title: 'Supplemental support',
          body: 'Beyond tuition aid, the school says it also covers extra help with school basics, **including lunch**, for its **highest-need families**. Its financial aid FAQ adds that students who earn a named endowed scholarship may also have extra school costs covered. Families learn at acceptance, from the school\'s stewardship and scholarship administrator, whether they qualify and what is covered. The school\'s Plus Fund helps families on substantial aid with costs beyond tuition. The examples it names are lunch, books, rentals, sports fees, travel and learning resources. The school does not publish how much need makes a family eligible.',
        },
        {
          tag: 'HOW TO READ THE 990 FIGURE',
          body: 'Charlotte Latin Schools Inc, EIN 56-0944449 (federal tax ID number), FY ending June 2024: grants to domestic individuals **$3.0M** · total revenue $55.7M · total expenses $55.1M. These are whole-school accounts filed with the IRS, not a school statement about its aid program. They run one to two years behind the current school year. Their definition of a grant may also not match what the school counts as tuition assistance. Use this as background only; it does not answer the open questions above.',
        },
      ],
      source:
        'charlottelatin.org — [Tuition & Financial Assistance](https://www.charlottelatin.org/admissions/tuition-financial-assistance); [Policies, Procedures and Documents](https://www.charlottelatin.org/admissions/tuition-financial-assistance/policies-procedures-and-documents); [Charlotte Latin Strategic Plan, "Access and Affordability"](https://www.charlottelatinleads.org/access-and-affordability); [IRS Form 990 via ProPublica](https://projects.propublica.org/nonprofits/organizations/560944449), retrieved 24 Jul 2026 · "[Commonly Asked Questions about Financial Aid](https://docs.google.com/document/d/1t1sFQuFUKNG3-39FrDofWJDkbe_MOtRs/edit)" (full text, 22 Nov 2026) · [Alumni Giving](https://www.charlottelatin.org/support/alumni/alumni-giving) (the Plus Fund), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Merit & Scholarships',
      title: 'Merit, Discounts & Special Programs',
      confidence: 78,
      tag: "NORTH CAROLINA'S ONLY MALONE SCHOLARS SCHOOL",
      boxes: [
        {
          title: 'The Malone Scholars program',
          body: 'Charlotte Latin says it is the **only Malone Scholars School in North Carolina**. It says the Malone Family Foundation endowed the school to provide scholarships to highly capable students. The foundation has fifty partner schools across the country. Its published criteria for choosing them are: academic quality · quality of staff · support for gifted and talented students · strong Advanced Placement and enrichment programs · attention to each student\'s needs · a student body that is diverse economically, culturally, ethnically and socially.',
        },
        {
          title: 'Named funds that reach beyond tuition',
          body: 'The scholarships document says the **Malone, Sunny, Thrive, Wall and Kearney** scholarships cover school expenses **beyond tuition**. They are Middle and Upper School awards, made **at the time of acceptance**. There is **no separate application**: the financial aid application is enough. Every accepted Middle or Upper School student with demonstrated financial need is eligible for a named scholarship. That matters, because a scholarship that pays for costs beyond tuition is aimed at exactly the gap Section 02 describes.',
        },
        {
          tag: 'NOT PUBLISHED — SIZES, SELECTION AND STACKING',
          body: 'The school does not publish each named fund’s award amount or how many are given in a year. Nor does it say whether a scholarship can be held alongside need-based aid. It does say that **36 students held awards from 17 endowed scholarships in 2024–25**. That shows how many students the funds reach, not how large an award is. Ask which scholarships an applicant would be considered for, and whether an award reduces need-based aid.',
        },
        {
          tag: 'NOT PUBLISHED — DISCOUNTS',
          body: 'Sibling discounts · employee tuition remission · clergy, military or first-responder discounts · an indexed or variable tuition program · whether merit awards may be held together with need-based aid. The school does not publish these, which does not mean it does not offer them.',
        },
      ],
      source:
        'charlottelatin.org — "[Scholarships](https://docs.google.com/document/d/1utWb3PNI0U_PR6NowrtZOzifRjMQNry0/edit)" document (full text, 22 Nov 2026); [Upper School Profile 2025–26](https://resources.finalsite.net/images/v1760637579/charlottelatin/qzxflgjmybf7ydg71xab/USProfile-2.pdf); [Endowed Gifts](https://www.charlottelatin.org/support/endowed-gifts), retrieved 24 Jul 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Paying the Balance — Plans & Contract Terms',
      confidence: 68,
      plans: [
        {
          figure: '$2.5K',
          label: 'Enrollment deposit',
          detail:
            'Non-refundable, **deducted from the second tuition payment**. No student can be enrolled or re-enrolled without it (2026–27).',
        },
        {
          figure: '2×',
          label: 'Two Payment Plan',
          detail:
            'Half of tuition due **31 May**; the balance, less the $2,500 deposit, due **30 November**.',
        },
        {
          figure: '8×',
          label: 'Monthly Payment Plan',
          detail:
            'The $2,500 deposit at enrollment, then monthly payments **May through December**. The school says there is **no fee or service charge** if payments are made on time.',
        },
      ],
      boxes: [
        {
          title: 'Late payments and overdue balances',
          body: 'A service charge of **1.5% per month**, which the school states as **18% annual**, is added to tuition charges not received or postmarked by their due date and to any unpaid balance. All tuition must be paid before students may attend classes following the respective due dates. Miscellaneous charges must be paid before re-enrollment is offered, report cards issued, diplomas awarded or transcripts released.',
        },
        {
          title: 'Extended-day billing',
          body: "Hawks' Club fees are billed per semester rather than with tuition: the first-semester fee (August–December) on **23 September 2026**, the second (January–May) on **20 January 2027**.",
        },
        {
          tag: 'NOT PUBLISHED — THE WITHDRAWAL OBLIGATION',
          body: 'The public pages do not say what a family owes if it withdraws or leaves mid-year. They give no refund schedule, and they do not say when the full year\'s tuition is owed whether or not the student attends. The optional Tuition Refund Plan, at 0.53% of tuition, suggests a family still owes something after a withdrawal, since that is what such plans exist to cover. But the school does not publish the terms themselves. **Ask what you would owe if you withdraw. It is the most important question before you enroll,** and read the contract carefully before signing.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'Third-party tuition lenders or financing partners · any prepayment or single-payment discount · any prepaid multi-year or tuition-lock program.',
        },
      ],
      source:
        "charlottelatin.org — [Tuition & Financial Assistance](https://www.charlottelatin.org/admissions/tuition-financial-assistance); [Hawks' Club](https://www.charlottelatin.org/after-school/hawks-club), retrieved 24 Jul 2026",
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'Trend, Reach & the Questions to Ask',
      confidence: 45,
      stats: [
        {
          value: '$469,800',
          label:
            "full TK–12 run (14 years) at 2026–27 rates — our arithmetic, tuition only, not a projection",
        },
        { value: '$146,000', label: 'a Grades 9–12 run at 2026–27 rates' },
      ],
      boxes: [
        {
          title: 'Aid figures across years — two points, not a trend',
          body: '**$3.125M** offered in 2021–22 and **$3.25M** awarded in 2024–25. These are three years apart, with nothing published in between, and the school may not have counted them the same way. Two figures do not make a trend.',
        },
        {
          tag: 'THESE TOTALS ARE SIMPLE MATH, NOT A FORECAST',
          body: 'The totals above apply 2026–27 bands across a full run (2 years at $27,600; 5 at $32,600; 3 at $35,200; 4 at $36,500). They assume today\'s prices hold every year, which they will not: published tuition is reset every year and has risen in the past. They are tuition only, before any aid. They include the deposit, which comes off tuition. They exclude trips, insurance, transport, extended day, Talons, meals, books and every unpriced item in Section 02. They exist only to give a sense of scale.',
        },
        {
          tag: 'THE MIDDLE-INCOME QUESTION',
          body: 'The school says it aims to meet up to 100% of demonstrated need, and it gives the share of students receiving some funding. It does not publish guidance for families above the aid threshold who would still find full tuition hard to pay. It does not mention indexed tuition (a price set by family income), a middle-income program or where the threshold falls. That is no reflection on who the school serves, so ask the financial aid office.',
        },
        {
          tag: 'TWO THINGS TO CHECK',
          body: '**Check the deadline on the school\'s own tuition page.** It gives the aid deadline as 15 January 2027. Search engines may still show older text from that page that says 15 January 2026. **Use the email address on the tuition page.** The one in the school\'s "How to Apply for Financial Aid" document has two letters swapped.',
        },
      ],
      questionsNote:
        'The school does not publish these answers, and each one affects what a family pays or receives.',
      questions: [
        'What is the withdrawal and mid-year departure obligation, and is there a refund schedule?',
        'What does a year of school meals cost, by division, and what do textbooks cost in grades 6, 9 and 12?',
        'What are the participation costs for school athletics and activities, beyond the Talons fees already published?',
        'What is the current share of students receiving tuition assistance, and for which year?',
        'What is the median award, what is the range from smallest to largest, and does any award reach full tuition?',
        'For each named scholarship: the amount, how many are awarded, how recipients are chosen among eligible students, and whether it can be held alongside need-based aid?',
        'Do awards typically renew at a consistent level from year to year, and is there an appeals or change-of-circumstance process?',
        "Please confirm the four-day and five-day Hawks' Club rates in the two rows flagged in Section 02.",
      ],
    },
  ],
  sources:
    'charlottelatin.org — [Tuition & Financial Assistance](https://www.charlottelatin.org/admissions/tuition-financial-assistance); [Policies, Procedures and Documents](https://www.charlottelatin.org/admissions/tuition-financial-assistance/policies-procedures-and-documents); [Transportation, Admissions page](https://www.charlottelatin.org/admissions/transportation); [Hawks\' Club](https://www.charlottelatin.org/after-school/hawks-club); [Dining](https://www.charlottelatin.org/student-life/dining); [Upper School Profile 2025–26](https://resources.finalsite.net/images/v1760637579/charlottelatin/qzxflgjmybf7ydg71xab/USProfile-2.pdf); [Endowed Gifts](https://www.charlottelatin.org/support/endowed-gifts) (all 24 Jul 2026) · [Transportation, Student Life page](https://www.charlottelatin.org/student-life/transportation); [Talons Sports Program](https://www.charlottelatin.org/after-school/youth-sports-recreation-program); [Alumni Giving](https://www.charlottelatin.org/support/alumni/alumni-giving) (all 22 Nov 2026) · charlottelatinleads.org — [Strategic Plan, "Access and Affordability"](https://www.charlottelatinleads.org/access-and-affordability) (24 Jul 2026) · "[Scholarships](https://docs.google.com/document/d/1utWb3PNI0U_PR6NowrtZOzifRjMQNry0/edit)" and "[Commonly Asked Questions about Financial Aid](https://docs.google.com/document/d/1t1sFQuFUKNG3-39FrDofWJDkbe_MOtRs/edit)" and "[How to Apply for Financial Aid](https://docs.google.com/document/d/1q7BaP7wBPIi4y5bFFqotfPQzl79bpzhd/edit)" (full text retrieved 22 Nov 2026) · [2024–2025 financial aid process presentation](https://www.charlottelatin.org/uploaded/Admissions/2024_2025_Financial_Aid_Process_Presentation.pdf) · IRS Form 990, Charlotte Latin Schools Inc, EIN 56-0944449, FY ending June 2024, via [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/560944449). Commercial school-directory sites publish tuition figures that disagree with one another and with the school\'s own page; none is the source of any figure here. The school did not commission, review or approve this report.',
}

const PROVIDENCE_DAY: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 24 Jul 2026; bus fares and Extended Day registration 22 Nov, Extended Day late and adjustment fees 23 Nov, activity bus fee 25 Dec 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school does not share that detail publicly. It never means the aid program is small or unwelcoming. The school shares more than its tuition page suggests, and the detailed figures are in its Report on Philanthropy.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'Every dollar figure carries the school year it applies to. Tuition and the bus fares here are both for 2026–27.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance while enrolled — not the FAFSA, CSS Profile or college merit money the school publishes for its graduates. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'The Tuition Table',
      title: 'The Tuition Table — Price by Band',
      confidence: 95,
      figureCaption: 'Published tuition by band, 2026–27',
      // No `prior` on any band: the deep-dive states prior-year rate cards were
      // not retrieved, so there are no school-published earlier rates to ghost
      // against. Third-party listings disagree with one another and are
      // deliberately not used — see the Section 7 navigation-hazard note.
      bands: [
        { label: 'Transitional Kindergarten', amount: 25510, serves: 'tk' },
        { label: 'Kindergarten', amount: 28010, serves: 'k' },
        { label: 'Grades 1–5', amount: 32960 },
        { label: 'Grades 6–12', amount: 36325 },
      ],
      figureNote:
        'Four bands cover all fourteen grade levels from TK through Grade 12, with no gap and no overlap. TK and Kindergarten each have their own price, Grades 1–5 share one rate, and Grades 6–12 share another. The school lists what tuition includes: student iPads and all technology · all textbooks (including A.P. textbooks) · A.P. exam fees · most class field trips · all Lower School student supplies.',
      figureNote2:
        'Tuition is subject to change for 2027–28.',
      boxes: [{ tag: 'NOT PUBLISHED', title: 'Tuition-table specifics', body: '' }],
      bullets: [
        'A per-grade breakdown within the Grades 1–5 and Grades 6–12 bands',
        'A separate rate for new versus returning students, if one exists',
        'Half-day, part-week or other Transitional Kindergarten variants',
        'A sibling-based variation on the published rate',
      ],
      source:
        'providenceday.org — [Tuition and Financial Assistance](https://www.providenceday.org/admissions/tuition), retrieved 24 Jul 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Beyond Tuition',
      title: 'Beyond Tuition — The Real Cost of Attendance',
      confidence: 60,
      componentsTitle: 'Twenty-one costs for a 2026–27 family to plan for — 10 without a published price',
      componentsAside: 'No all-in estimate: 48% of the costs have no published price, and our limit is 33%',
      components: [
        { label: 'Tuition — four bands, priced', status: 'priced' },
        { label: 'Enrollment deposit · $2,500, non-refundable', status: 'priced' },
        { label: 'Clubhouse registration · $100/student/yr (MS)', status: 'priced' },
        { label: 'Extended Day late pick-up · $1/min after 6 p.m.', status: 'priced' },
        { label: 'Extended Day adjustment rate · $30/hr', status: 'priced' },
        { label: 'Extended Day program fee · $100–$750/mo', status: 'priced' },
        { label: 'Bus transportation · $1,830–$1,965 round trip per student, 2026–27 (siblings $1,379–$1,507)', status: 'priced' },
        { label: 'FLIK Dining participation · no rate', status: 'unpriced' },
        { label: 'Extended Day enrichment classes · $200 or $220 a class, by grade and program', status: 'priced' },
        { label: 'Enrichment withdrawal, after 1 class · $25', status: 'priced' },
        { label: '8th grade field trip · no rate', status: 'unpriced' },
        { label: '12th grade field trip · no rate', status: 'unpriced' },
        { label: 'Club travel · no rate', status: 'unpriced' },
        { label: 'Arts competition travel · no rate', status: 'unpriced' },
        { label: 'Athletic tournament travel · no rate', status: 'unpriced' },
        { label: 'P.E. uniforms · no rate', status: 'unpriced' },
        { label: 'Graphing calculators · no rate', status: 'unpriced' },
        { label: 'Tutoring services · no rate', status: 'unpriced' },
        { label: 'Extended Day registration · $80/yr', status: 'priced' },
        { label: 'Extended Day Activity Days · no rate', status: 'unpriced' },
        { label: 'Activity (late) bus, new fall 2026 · $450 for the fall or winter season, 2026–27', status: 'priced' },
      ],
      componentsNote:
        'Of these twenty-one costs, eleven have a published price and ten do not. That leaves 48% without a price. We give an all-in estimate only when one-third of the items or fewer are missing a price, so there is none here. Two endowed funds (Section 5) help pay for costs above and beyond tuition. The school also says financial assistance may be available for some of these additional costs.',
      boxes: [
        {
          title: 'The deposit, 2026–27',
          body: 'A **$2,500** non-refundable deposit, with a signed agreement, secures a place for an accepted student. It is credited toward the total tuition cost. So it changes when you pay, not how much: it is the first installment, not an extra cost added to the published rate.',
        },
      ],
      source:
        'providenceday.org — [Tuition and Financial Assistance](https://www.providenceday.org/admissions/tuition); [Extended Day](https://www.providenceday.org/admissions/after-school-options/extended-day-tk-5) (Lower School); [Clubhouse](https://www.providenceday.org/admissions/after-school-options/clubhouse) (Middle School); [Transportation](https://www.providenceday.org/around-campus/transportation), all retrieved 24 Jul 2026 and re-read 3 Dec 2026 (the activity bus); 2026–27 bus fares and the [Extended Day fee document](https://docs.google.com/document/d/1_5u6M_MQtSRbLpKPYFjKqSXZB2pAV3McqIaD2TFhJWE) retrieved 22 Nov 2026 and re-read 23 Nov 2026; the activity bus fee from the school’s [activity bus registration form](https://docs.google.com/forms/d/e/1FAIpQLSe6Uae2iq8xRQrtrC8yD3BNZp8HZ8buOYR7UgQ5FNLrvfb4vw/viewform), read 25 Dec 2026; the enrichment withdrawal fee from the school’s Fall 2026 enrichment packet',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'The Aid Engine — Process, Forms & Timeline',
      confidence: 88,
      note: 'dates shown are for the 2026–27 aid cycle',
      timeline: [
        {
          when: '1 Nov 2025',
          detail:
            'Information due for **current families** re-applying — application via **Clarity**',
        },
        {
          when: '23 Jan 2026',
          detail: 'Information due for **prospective families** — same Clarity application',
        },
        {
          when: 'With the agreement',
          detail:
            'The assistance decision arrives **with the enrollment or re-enrollment agreement** — a family learns the award and the enrollment commitment at the same moment',
          emphasis: true,
        },
        {
          when: 'Every year',
          detail:
            'Assistance is granted annually; parents must reapply each year to be considered for continued assistance',
        },
      ],
      boxes: [
        {
          title: 'Platform & cost to apply',
          body: 'Providence Day partners with **Clarity** to assess need · **$65** application fee, paid by the family (2026–27). The school says the application takes under an hour and works well on a phone. It also runs family webinars where Clarity walks through the application and the tax-verification step. Need is assessed on gross income, assets, liabilities, family size, and the number of children in tuition-based schools. Assistance does not exceed demonstrated need, and it depends on how much school money is available.',
        },
        {
          title: 'Documents & divorced or separated parents',
          body: 'The documents are a 1040 return, W-2s and the most recent pay stub. Tax records are sent automatically from the I.R.S. once the verification step is done. Parents who work for themselves also provide business returns and 1099s. Documents are required from **both custodial and non-custodial parents**, whether divorced, separated or never married. The school says missing details from either parent may affect whether the family qualifies.',
        },
        {
          title: 'Aid and admission are separate',
          body: 'The school says applying for assistance does **not** affect whether a candidate is admitted. It also says separate committees decide admission and assistance. The school does not use the terms "need-blind" or "need-aware," so we don\'t use them here either.', // plain-ok: quoted
        },
        {
          tag: 'NOT PUBLISHED — FIVE PROCESS QUESTIONS',
          body: 'The school does not publish a way to appeal or ask for a second look, or a policy for a mid-year change in a family\'s situation. It does not say whether awards typically renew at the same level (the real question behind reapplying each year). It also does not say who inside the school sees a family\'s file, or who sits on the assistance committee.',
        },
      ],
      source:
        'providenceday.org — [Tuition and Financial Assistance](https://www.providenceday.org/admissions/tuition), Application Process and the five published FAQs, retrieved 24 Jul 2026',
    },
    {
      id: 'fa-numbers',
      navTitle: 'The Aid Numbers',
      title: 'The Aid Numbers — How Much, To Whom, How Far',
      confidence: 65,
      tag: 'DETAIL LIVES IN THE PHILANTHROPY REPORT',
      // The school's own historical aid figures, published in the Report on
      // Philanthropy "Enrollment at a Glance" pages rather than on the tuition
      // page. The `note` on RangeRow is not available, so the year and figures
      // are carried in the stats + boxes. No current-year detail is published.
      // VERIFY (dev note, 2026-12-03): the undated "≈21% of families" was last
      // printed on the old tuition page (Nov 2026). The rebuilt
      // /admissions/tuition page carries no aid figure at all. Kept, dated.
      stats: [
        { value: '≈21%', label: 'of families receive some assistance — from the school\'s tuition page as last published, Nov 2026; it did not say which year or which families it counted' },
        { value: '$3,683,971', label: 'total aid awarded, 2017–18 — the most recent detailed year published' },
        { value: '$13,695', label: 'average grant, 2017–18 (the school\'s own term; not a median)' },
        { value: '16%', label: 'of students assisted, 2017–18 — and also 2012–13' },
      ],
      boxes: [
        {
          title: 'Where the detailed figures live',
          body: 'The tuition page does not give an aid figure now; until Nov 2026 it gave one, the ≈21% of families. The numbers are in the school\'s annual **Report on Philanthropy**, "Enrollment at a Glance." Published editions: **2012–13** $3,105,191 awarded, avg $12,273, 16% of students · **2013–14** $3,013,928, avg $12,664 · **2017–18** $3,683,971, avg $13,695, 16%. The newest comparable figures here are from 2017–18. These numbers are easy to miss if you read only the tuition page.',
        },
        {
          tag: 'AVERAGE IS NOT MEDIAN',
          body: 'Every award figure the school publishes is an **average grant**. That is not the same as a typical award. A few large awards pull an average up, so it is usually higher than what a typical recipient receives. The school does not publish a median (the middle award), so a family cannot tell how much higher.',
        },
        {
          tag: 'TWO DIFFERENT WAYS OF COUNTING',
          body: 'The older reports count **students** receiving aid (16%). The tuition page, as last published in Nov 2026, counted **families** receiving assistance (≈21%). Because those are different groups, 16% → 21% does not tell you that aid now reaches more people. The change may come from the new way of counting, from real growth, or from both.',
        },
        {
          title: 'Two aid figures for the same year',
          body: 'The 2012–13 Report on Philanthropy gives two figures. Its enrollment page shows **$3,105,191** as total aid awarded. Its expense breakdown, a page later, shows **$3,092,165** for financial aid. The likeliest reason for the **$13,026** difference is two ways of accounting, but the school does not say, so we show both.',
        },
        {
          tag: 'HOW AID IS FUNDED',
          body: 'Assistance draws on both operating funds and endowment income. 2017–18: financial aid and discounts were **9.7%** of expenses against a stated $40.6M budget, and 5% of Annual Fund gifts were designated to Student Financial Assistance. 2012–13: a $3,092,165 aid line within a $33,320,795 expense total — a 9.3% share (our arithmetic on the school\'s two figures).',
        },
      ],
      source:
        'providenceday.org — [Tuition and Financial Assistance](https://www.providenceday.org/admissions/tuition); [Report on Philanthropy 2012–13](https://www.providenceday.org/uploaded/Giving/ROP_12-13.pdf), [2013–14](https://www.providenceday.org/uploaded/Giving/ROP_13-14.pdf) and [2017–18](https://www.providenceday.org/uploaded/Giving/ROP_2018-19_Web.pdf). I.R.S. Form 990, EIN 56-0952382, via [ProPublica](https://projects.propublica.org/nonprofits/organizations/560952382). Retrieved 24 Jul 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Merit & Scholarships',
      title: 'Merit, Discounts & Special Programs',
      confidence: 72,
      tag: 'ALL AID IS NEED-BASED',
      // The school publishes at least eleven named endowed funds. There is no
      // gift-ladder to establish a fund at graded levels (that ladder shape is
      // Country Day's), so this renders as boxes + a stats strip rather than a
      // `ladder`. Fund market values are as of 30 Jun 2018, the most recent
      // edition located, and are historical.
      // VERIFY (dev note, 2026-12-03): the rebuilt endowment page names no fund;
      // the named funds and their values come from the Report on Philanthropy
      // PDFs, which are still live.
      stats: [
        { value: '11+', label: 'named endowed funds supporting financial aid or tuition assistance, out of more than forty endowed funds in all' },
        { value: '2', label: 'funds specifically for costs above and beyond tuition (Murdock, Latchwood)' },
        { value: '$100,000', label: 'minimum gift to establish a named endowment fund (raised from $50,000 in 2013); a Student Aid Fund starts at $250,000' },
      ],
      boxes: [
        {
          title: 'Need-based, no general merit track',
          body: 'Assistance is need-based. **No general academic, arts, athletic or leadership merit scholarship program is published.** At least eleven named permanent funds support aid. Examples are the Paula C. Freeman Financial Aid Endowment ($511,383 in Jun 2018), the Rob Eck Memorial Scholarship, the Edward E. Ford Minority Scholarship, and diversity-focused funds (Brinkley, McGee Family). Fund values are as of 30 June 2018, from the most recent edition found, so they are not current.',
        },
        {
          title: 'Two funds for the costs outside tuition',
          body: 'The **Gilmer L. Murdock, Jr. Endowment** and **The Latchwood Endowment** exist specifically to help students with demonstrated need pay for costs above and beyond tuition. Their published descriptions name tutoring, review classes, calculators, class trips, sports equipment, team camps, tournaments, dining and activity fees. These are the same kinds of costs that appear without a price in Section 2, so plan for them.',
        },
        {
          title: 'Children of faculty and staff',
          body: 'The **Kristina C. Brockmeier Endowment for Financial Aid** gives aid each year to children of current faculty and staff who demonstrate need. It is a need-based award from an endowment. It is not a tuition-remission benefit (lower tuition for every employee). The school does not publish whether it also gives employees a set percentage off tuition.',
        },
        {
          tag: 'NOT PUBLISHED — SIX ITEMS',
          body: 'Ask the school about these: indexed or variable tuition · a sibling tuition discount (the bus has lower sibling fares) · a clergy, military or first-responder discount · a general merit program · how many awards any named fund makes in a year, or what a typical award is worth · whether a named-fund award adds to a need-based grant or replaces it. It may offer some of them, since several are commonly handled case by case.',
        },
      ],
      source:
        '[Report on Philanthropy 2017–18](https://www.providenceday.org/uploaded/Giving/ROP_2018-19_Web.pdf) and [2012–13](https://www.providenceday.org/uploaded/Giving/ROP_12-13.pdf), Endowments sections (the named funds and their values), retrieved 24 Jul 2026 · providenceday.org — [Endowment page](https://www.providenceday.org/community-impact/give-to-pd/endowment) (more than forty funds; gift levels) and [Donor Recognition](https://www.providenceday.org/community-impact/give-to-pd/donor-recognition), re-read 3 Dec 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Paying the Balance — Plans & Contract Terms',
      confidence: 55,
      plans: [
        {
          figure: '1×',
          label: 'In full',
          detail: 'Tuition paid in a single payment. Whether paying in full earns a discount is not published.',
        },
        {
          figure: '3×',
          label: 'Three installments',
          detail: 'The school publishes how the plan is set up, but not its terms, fee or interest.',
        },
        {
          figure: '10×',
          label: 'Ten installments',
          detail: 'The school publishes how the plan is set up, but not its terms, fee or interest.',
        },
        {
          figure: '12×',
          label: 'Twelve installments',
          detail: 'The school publishes how the plan is set up, but not its terms, fee or interest.',
        },
      ],
      boxes: [
        {
          title: 'The deposit as a contract term',
          body: 'The **$2,500** deposit is non-refundable. It secures a place for an accepted student and is credited to the overall tuition cost. It is not returned if a family withdraws after signing. The school does not say what more, if anything, a family owes if it withdraws later in the year.',
        },
        {
          tag: 'NOT PUBLISHED — SEVEN CONTRACT & PAYMENT QUESTIONS',
          body: 'Whether the 3/10/12-installment plans carry a service fee or interest · whether paying in full earns a discount · which third-party lender, if any, the school partners with · whether a tuition refund or insurance plan is offered, mandatory, and what it costs · the withdrawal and mid-year departure obligation beyond the deposit · the late-payment and arrears policy · whether any prepaid multi-year or tuition-lock option exists. These details are in the enrollment contract, which is not public. That is normal.',
        },
      ],
      source:
        'providenceday.org — [Tuition and Financial Assistance](https://www.providenceday.org/admissions/tuition), "Are tuition payment plans available?" Retrieved 24 Jul 2026',
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'Trend, Reach & the Questions to Ask',
      confidence: 60,
      stats: [
        {
          value: '$472,595',
          label:
            'a full TK–12 run at 2026–27 rates — our arithmetic, tuition only, not a projection',
        },
        { value: '$254,275', label: 'a Grades 6–12 run at 2026–27 rates ($36,325 × 7)' },
        { value: '$145,300', label: 'a Grades 9–12 run at 2026–27 rates ($36,325 × 4)' },
      ],
      boxes: [
        {
          title: 'The aid trend in the school\'s reports',
          body: 'Total aid awarded rose from **$3,105,191 (2012–13)** to **$3,683,971 (2017–18)**, with a $3,013,928 dip in 2013–14 between. The average grant rose $12,273 → $13,695; the share of students at 16% at both ends. Enrollment grew 1,552 → 1,627 students over the window. The newest comparable figures here are from 2017–18. Endowment market value grew $6,486,512 (Jun 2013) → $14,029,707 (Jun 2018); the school\'s strategic framework targets $55M by 2030. The school says its Charging Forward Campaign (concluded December 2018, more than $27.8 million) doubled the endowment.',
        },
      ],
      questionsNote:
        'Each question covers something this report could not answer. The ones likely to change a family\'s total the most come first.',
      questions: [
        'What do the 8th and 12th grade field trips cost, and when are those charges billed?',
        'Do round-trip bus riders pay anything for the activity bus?',
        'What is the current cost of FLIK Dining participation, and is it charged per meal or per term?',
        'Do the 3-, 10- or 12-installment plans carry a fee or interest, and is there a discount for paying in full?',
        'What are the current-year figures for total assistance awarded, the average grant, and the number of students or families assisted?',
        'Is the ≈21% figure a share of all enrolled families, or of families who applied?',
        'What is the range of awards, and does any award cover full tuition?',
        'If we receive an award, what has typically happened to award levels on reapplication in following years?',
        'Is there an appeals process, and what happens if our circumstances change mid-year?',
        'What obligation do we carry if a student withdraws after the school year begins?',
        'Do you offer a sibling, employee, clergy, military or first-responder tuition accommodation?',
      ],
    },
  ],
  sources:
    'providenceday.org — [Tuition and Financial Assistance](https://www.providenceday.org/admissions/tuition), [Extended Day](https://www.providenceday.org/admissions/after-school-options/extended-day-tk-5) (Lower School), [Clubhouse](https://www.providenceday.org/admissions/after-school-options/clubhouse) (Middle School), [Transportation](https://www.providenceday.org/around-campus/transportation), [Endowment](https://www.providenceday.org/community-impact/give-to-pd/endowment), [Donor Recognition](https://www.providenceday.org/community-impact/give-to-pd/donor-recognition) and [Give to PD](https://www.providenceday.org/community-impact/give-to-pd), [Strategic Framework](https://www.providenceday.org/about/leadership/strategic-framework) (all 24 Jul 2026, re-read 3 Dec 2026 after the school\'s site rebuild; 2026–27 bus fares and [Extended Day fee document](https://docs.google.com/document/d/1_5u6M_MQtSRbLpKPYFjKqSXZB2pAV3McqIaD2TFhJWE) 22 Nov 2026) · [Report on Philanthropy 2012–13](https://www.providenceday.org/uploaded/Giving/ROP_12-13.pdf), [2013–14](https://www.providenceday.org/uploaded/Giving/ROP_13-14.pdf) and [2017–18](https://www.providenceday.org/uploaded/Giving/ROP_2018-19_Web.pdf), "Enrollment at a Glance" and Endowments · I.R.S. Form 990 filings for Providence Day School, Inc., EIN 56-0952382, via [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/560952382). Commercial tuition aggregators are the source of no figure here. Every figure was anchored to EIN 56-0952382, the 5800 Sardis Road address, or CEEB 340687 before use. The school did not commission, review or approve this report.',
}

/* ── Carmel Christian ── transcribed from the school's own 2026-2027 Tuition
   and Enrollment Fees PDF (dated 5 Dec 2025) and its aid landing page — see
   source-material/financial-aid-tuition/carmel-christian/. Two structural
   facts shape the report: the school is a church-exempt ministry of Carmel
   Baptist Church and files NO Form 990 (like Covenant Day), so no aid totals
   exist to find; and the school publishes no participation figure (a
   third-party ~20% on aid was removed 2026-11-10: official sources only). No prior-year
   tuition was recovered, so no band carries a `prior`. */
const CARMEL_CHRISTIAN: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 16 Aug 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'Every dollar figure carries the school year it applies to. The tuition table is the school\'s own 2026–27 PDF, dated 5 December 2025; when the school gives no year for a figure, we say so.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance while enrolled — not college aid. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'Tuition by Band',
      title: 'Tuition by Grade Level',
      confidence: 95,
      figureCaption: 'Published tuition by grade band, 2026–27',
      // No `prior` on any band: no prior-year rate card was recovered, so there
      // is no school-published earlier figure to ghost against.
      bands: [
        { label: 'Kindergarten', amount: 12500, serves: 'k' },
        { label: 'Grades 1–5', amount: 14400 },
        { label: 'Grades 6–8', amount: 17100 },
        { label: 'Grades 9–12', amount: 18750 },
      ],
      figureNote:
        'Four bands from kindergarten through grade 12, a $6,250 spread from lowest to highest. Figures are the school\'s own 2026–27 Tuition and Enrollment Fees PDF, dated 5 December 2025. The school does not publish past rates, so we do not compare with earlier years.',
      figureNote2:
        'The school has a separate "2026-2027 International Student Tuition" PDF. Those rates are not shown here, so ask the school for them.',
      source:
        'carmelchristian.org — [2026-2027 Tuition and Enrollment Fees](https://www.carmelchristian.org/pdf/2026-2027%20Tuition%20and%20Enrollment%20Fees_web.pdf) (PDF, dated 5 Dec 2025), retrieved 16 Aug 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Fees & Added Costs',
      title: 'Fees and Additional Costs',
      confidence: 80,
      componentsTitle: 'A short priced list, with grade-specific add-ons',
      components: [
        { label: 'Enrollment / re-enrollment fee · $500, non-refundable', status: 'priced' },
        { label: 'Technology (Chromebook + insurance), grade 9 only · $550', status: 'priced' },
        { label: 'Senior fee, grade 12 · $200', status: 'priced' },
        { label: 'Athletics · no rate', status: 'unpriced' },
        { label: 'Fine arts · no rate', status: 'unpriced' },
        { label: 'AP classes (grades 9–12) · no rate', status: 'unpriced' },
        { label: 'Impact Week (grades 9–12) · no rate', status: 'unpriced' },
        { label: 'Senior Trip (grade 12) · no rate', status: 'unpriced' },
      ],
      componentsNote:
        'The $500 enrollment (or re-enrollment) fee is non-refundable. The school says it must be paid in full at the time of enrollment. The grade-9 technology fee and the $200 senior fee are the only other priced add-ons. Athletics, fine arts, AP classes, Impact Week and the Senior Trip also cost extra, but the school does not publish the amounts.',
      source:
        'carmelchristian.org — [2026-2027 Tuition and Enrollment Fees](https://www.carmelchristian.org/pdf/2026-2027%20Tuition%20and%20Enrollment%20Fees_web.pdf) (PDF), retrieved 16 Aug 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'Aid Process and Timeline',
      confidence: 65,
      timeline: [
        {
          when: '5 Feb 2027',
          detail:
            'Financial Aid Application Deadline for the **2027–28** year, via **FACTS**',
          emphasis: true,
        },
        {
          when: 'Prerequisite',
          detail:
            'Families are also directed to the **NC Opportunity Scholarship** — income caps have been removed and the program now includes currently-enrolled private-school students; new applicants apply in February',
        },
        {
          when: 'How it works',
          detail:
            'Aid is need-based and assessed through FACTS, the same platform that runs tuition billing',
        },
      ],
      boxes: [
        {
          title: 'Platform',
          body: '**FACTS** runs the need assessment and the monthly tuition draft. The school also points families to the NC Opportunity Scholarship (a state voucher).',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not publish a decision timeline, an appeals process or a limit on awards. It also does not say whether FACTS charges an application fee, or whether families must reapply for aid each year. It does not mention an ESA+ or other named partnership.',
        },
      ],
      source:
        'carmelchristian.org — [Financial Aid landing page](https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=503176&type=d); ncseaa.edu — [NC Opportunity Scholarship](https://k12.ncseaa.edu/opportunity-scholarship/), retrieved 16 Aug 2026',
    },
    {
      id: 'fa-numbers',
      navTitle: 'Aid in Numbers',
      title: 'What the Numbers Disclose',
      confidence: 20,
      stats: [
        { value: 'No 990', label: 'church ministry — IRS-exempt from filing' },
        { value: 'Not published', label: 'aid totals, averages, or aid budgets' },
      ],
      figureNote:
        'The school publishes no share of students on aid, no total awarded and no average award.',
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'Carmel Christian is a ministry of Carmel Baptist Church. As a church-affiliated organization, it is **not required to file Form 990**, the yearly tax return many nonprofits make public. A Form 990 can show a school’s aid totals, but here there is **no filing to look at**. That is simply how the school is set up.',
        },
        {
          tag: 'A RELATED ENTITY — NOT SCHOOL AID',
          body: 'A related nonprofit, the **Carmel Educational Foundation** (EIN 56-2107877), does file. For FY2025 (year ending 31 July): total revenue **$1,068,745** · total expenses **$618,023** · net assets **$1,894,088** · contributions ~93.6% of revenue. The school says gifts to it go through the Foundation. The return has **no separate scholarship or grant line**, so it does not show how much aid the school gives.',
        },
      ],
      source:
        'projects.propublica.org — [Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/562107877) (school files none; Carmel Educational Foundation EIN 56-2107877), retrieved 16 Aug 2026; carmelchristian.org — [Give](https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=487077&type=d), retrieved 28 Nov 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Discounts & State Aid',
      title: 'Merit, Discounts & State Scholarships',
      confidence: 85,
      tag: 'ALL SCHOOL AID IS NEED-BASED',
      plans: [
        {
          figure: '$600',
          label: 'Carmel Baptist Church member discount',
          detail: 'Per child, for members of the sponsoring church.',
        },
        {
          figure: '$600',
          label: 'Multi-child discount',
          detail: 'Per child, applied **beginning with the 3rd child enrolled** from the same household. It does not apply to families with two children.',
        },
        {
          figure: 'NC',
          label: 'Opportunity Scholarship',
          detail: 'The school points families to the state voucher. Its income caps have been removed, and students already in private school can now apply.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not list merit scholarships; its aid is need-based only. It does not publish a sibling discount before the third child, a military or clergy discount, or an employee-remission policy. It does not mention an ESA+ or other named state partnership.',
        },
      ],
      source:
        'carmelchristian.org — [2026-2027 Tuition and Enrollment Fees](https://www.carmelchristian.org/pdf/2026-2027%20Tuition%20and%20Enrollment%20Fees_web.pdf) (PDF); [Financial Aid landing page](https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=503176&type=d), retrieved 16 Aug 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Payment Plans & Contract Terms',
      confidence: 45,
      plans: [
        {
          figure: '$500',
          label: 'Enrollment fee',
          detail: 'Per child, **non-refundable**, and — per the school — must be paid in full at the time of enrollment.',
        },
        {
          figure: 'FACTS',
          label: 'Monthly auto-draft',
          detail: 'Tuition is paid through **FACTS** by automatic monthly draft. The number of installments and any plan fee are set inside the FACTS portal.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not publish the **number of monthly installments** or any FACTS plan fee. Families can see them in their FACTS portal. The school also does not publish an annual or paid-in-full option, a prepayment discount, or late-payment and withdrawal terms.',
        },
      ],
      source:
        'carmelchristian.org — [Financial Aid landing page](https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=503176&type=d) (FACTS), retrieved 16 Aug 2026',
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'The Trend, and What to Ask',
      confidence: 40,
      stats: [
        { value: '$18,750', label: 'top band (grades 9–12), 2026–27' },
        { value: '1 yr', label: 'of published rates — the school does not publish past years' },
      ],
      questionsTitle: 'Questions to ask the school',
      questions: [
        'What share of families receive aid, and what is the average award?',
        'How many monthly installments does the FACTS plan run, and does it carry a fee?',
        'Is there an appeals or mid-year change-of-circumstance process, and when are decisions released relative to enrollment?',
        'What do athletics, fine arts, AP classes, Impact Week and the Senior Trip actually cost?',
        'What are the 2026–27 international-student tuition rates?',
        'How does the NC Opportunity Scholarship interact with any school aid for families above the former income cap?',
      ],
      source: 'Synthesis of the sources cited on the sections above',
    },
  ],
  sources:
    'carmelchristian.org — [2026-2027 Tuition and Enrollment Fees](https://www.carmelchristian.org/pdf/2026-2027%20Tuition%20and%20Enrollment%20Fees_web.pdf) (PDF, dated 5 Dec 2025), [Financial Aid landing page](https://www.carmelchristian.org/apps/pages/index.jsp?uREC_ID=503176&type=d) · ncseaa.edu — [NC Opportunity Scholarship](https://k12.ncseaa.edu/opportunity-scholarship/) · projects.propublica.org — [Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/562107877) (school files no Form 990; Carmel Educational Foundation, EIN 56-2107877). Retrieved 16 Aug 2026. The school did not commission, review or approve this report.',
}

/* ── Hickory Grove Christian ── the tuition bands are the school's own 2026–27
   yearly rates, read from its Tuition and Fees page in a real browser on
   2026-11-10 (they replaced older bands that had come from two third-party
   mirrors; official sources only, user 2026-11-10). Aid mechanisms are from the school's own
   scholarships page. Like Carmel Christian and Covenant Day, the school is a
   ministry of a church — Hickory Grove Baptist Church — that is IRS 990-exempt
   and files no Form 990, so no aid totals, rates or averages exist to find; that
   is a structural gap, not a page waiting to be located. No prior-year tuition
   was recovered (the portal-rendered page leaves no archived band figures), so
   no band carries a `prior`. The NCSEAA per-school voucher line (224 recipients /
   $1,441,873 / ≈$6,437 avg, 2023–24) is state-voucher money, NOT institutional
   aid, and is deliberately kept out of the aid-outcome sections. */
const HICKORY_GROVE_CHRISTIAN: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 tuition · figures as of 10 Nov 2026; scholarships and policies 22 Nov 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'Every dollar figure carries the school year it applies to. When the school gives no year for a figure, we say so.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance while enrolled — not college aid. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'Tuition by Band',
      title: 'Tuition by Grade Level',
      confidence: 80,
      figureCaption: 'Published tuition by grade band',
      bands: [
        { label: 'TK–5 (Elementary)', amount: 11900, serves: 'tk-k' },
        { label: 'Grades 6–8 (Middle)', amount: 12900 },
        { label: 'Grades 9–12 (High)', amount: 14100 },
      ],
      figureNote:
        'Three bands run from transitional kindergarten through grade 12, with a $2,200 spread from lowest to highest. These are the school\'s own 2026–27 yearly rates, from its Tuition and Fees page.',
      figureNote2:
        'The same page lists a $700 add-on for K–8 Spanish Immersion. Optional services are added to the family\'s payment plan: bus transportation from the Mallard Creek campus ($1,000 a year) and after-school childcare ($2,600 a year for TK–5, $1,300 for grades 6–12).',
      source:
        'hgchristian.org — [Tuition and Fees](https://www.hgchristian.org/tuition-and-fees) (2026-2027 Tuition and Fees table), retrieved 10 Nov 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'Aid Process and Timeline',
      confidence: 70,
      timeline: [
        {
          when: 'From Feb 1',
          detail:
            'The **NCSEAA Opportunity Scholarship** application opens **February 1**; anyone can apply — there is no income cap on applying — and the award scales with household income',
          emphasis: true,
        },
        {
          when: 'By May 31',
          detail:
            'A **5% discount** applies when the whole school year\'s tuition is paid by **May 31**',
        },
        {
          when: 'Every year',
          detail:
            'The school\'s own need-based aid runs through **FACTS Grant & Aid** ($40 application fee); funds are awarded until depleted',
        },
      ],
      boxes: [
        {
          title: 'Platform',
          body: '**FACTS** runs the school\'s need assessment (Grant & Aid) and the monthly tuition draft. The school also points families to the **NCSEAA Opportunity Scholarship** (a state voucher) and **ESA+** (for children with disabilities).',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not publish a decision timeline, an appeals process or a limit on awards. For the FACTS payment plan, the number of payments and any plan fee are set in the portal. The school says it does **not provide automatic discounts**, such as multi-child or pastor discounts.',
        },
      ],
      source:
        'hgchristian.org — [Scholarships](https://www.hgchristian.org/scholarships) (NCSEAA tiers, ESA+, FACTS Grant & Aid, 5% early-pay), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-numbers',
      navTitle: 'Aid in Numbers',
      title: 'What the Numbers Disclose',
      confidence: 20,
      stats: [
        { value: 'No 990', label: 'church ministry — IRS-exempt from filing' },
        { value: 'Not published', label: 'aid totals, averages, or rates' },
        { value: '990-exempt', label: 'no public financial report to work from' },
      ],
      figureNote:
        'The school does not publish the percentage of students on aid, the total awarded or the average award. We cannot work them out either, because there is no public financial report to use.',
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'Hickory Grove Christian is a ministry of **Hickory Grove Baptist Church**. As a church-affiliated organization, it is **not required to file Form 990**, and ProPublica, which posts those filings, has none for the church as a school operator. When a school files a Form 990, parents can look up its aid totals there. Here there is **no filing to check**, because of how the school is set up.',
        },
        {
          tag: 'STATE VOUCHERS — NOT SCHOOL AID',
          body: 'The NC Opportunity Scholarship 2023-24 annual report lists **224 recipients / $1,441,873 / ≈$6,437 average** going to HGCS families. That is **state-voucher money paid to families, not institutional need-based aid**. We show it only for reference. It is not the school\'s aid rate, total or average.',
        },
      ],
      source:
        'projects.propublica.org — Nonprofit Explorer (church files no Form 990); ncleg.gov — [NC Opportunity Scholarship 2023-24 Annual Report](https://webservices.ncleg.gov/ViewDocSiteFile/91108) (voucher line), retrieved 17 Aug 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Discounts & State Aid',
      title: 'Merit, Discounts & State Scholarships',
      confidence: 80,
      tag: 'SCHOOL AID IS NEED-BASED',
      plans: [
        {
          figure: '5%',
          label: 'Early-payment discount',
          detail: 'Off tuition if the whole school year is paid by **May 31**.',
        },
        {
          figure: 'NCSEAA',
          label: 'Opportunity Scholarship',
          detail: 'Four income tiers — **$7,942 (100%)**, $7,148 (90%), $4,766 (60%), $3,574 (45%); no income cap to apply, and the award scales with household income.',
        },
        {
          figure: 'ESA+',
          label: 'Education Student Accounts Plus',
          detail: 'State accounts for qualified expenses for children with disabilities in eligible non-public settings.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not list any merit scholarships. Its own aid (FACTS Grant & Aid) is need-based only. The school says it does not provide automatic discounts, such as multi-child or pastor discounts. The 5% early-payment discount still applies.',
        },
      ],
      source:
        'hgchristian.org — [Scholarships](https://www.hgchristian.org/scholarships) (NCSEAA tiers, ESA+, 5% early-pay, no automatic discounts), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Payment Plans & Contract Terms',
      confidence: 55,
      plans: [
        {
          figure: '$40',
          label: 'FACTS Grant & Aid application fee',
          detail: 'The fee to apply for the school\'s need-based aid through FACTS.',
        },
        {
          figure: 'FACTS',
          label: 'Annual billing, monthly draft',
          detail: 'Tuition is billed annually and divided into equal payments based on the plan you select, drafted monthly through **FACTS**. The number of installments and any plan fee are set inside the portal.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'The **number of monthly installments** and any FACTS plan fee are not stated on the public pages. They are found inside the family\'s FACTS portal. No paid-in-full option beyond the 5% early-pay discount is published, and no late fee is named.',
        },
        {
          title: 'Withdrawal and overdue accounts',
          body: 'A family must give **written notice at least two weeks before withdrawing**. Without it, the child counts as enrolled for the whole school year. If a child is withdrawn over unpaid bills, the school holds grades and records until the account is paid. A child with an overdue balance at year-end cannot re-enroll.',
        },
      ],
      source:
        'hgchristian.org — [Tuition and Fees](https://www.hgchristian.org/tuition-and-fees) / [Scholarships](https://www.hgchristian.org/scholarships) (FACTS billing, financial policies, 5% early-pay); [Educational Support Services Fees](https://files.smartsites.parentsquare.com/14485/edsupportservicesfees26-27.pdf) (PDF), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'The Trend, and What to Ask',
      confidence: 40,
      stats: [
        { value: '$14,100', label: 'top band (grades 9–12)' },
        { value: '1 yr', label: 'of published rates — the school does not publish past years' },
      ],
      questionsTitle: 'Questions to ask the school',
      questions: [
        'What share of families receive the school\'s own FACTS-based aid, and what is the average award? (No figure is published, and the church files no 990.)',
        'How many monthly installments does the FACTS plan run, and does it carry a fee?',
        'What do lunch, athletic and graduation fees cost? Learning Support lists the Educational Support Services fees.',
        'How does the NCSEAA Opportunity Scholarship interact with the school\'s own FACTS Grant & Aid for a given family?',
        'Is there any appeals or mid-year change-of-circumstance process for need-based aid?',
      ],
      source: 'Synthesis of the sources cited on the sections above',
    },
  ],
  sources:
    'hgchristian.org — [Tuition and Fees](https://www.hgchristian.org/tuition-and-fees) (2026-2027 table, retrieved 10 Nov 2026) and [Scholarships](https://www.hgchristian.org/scholarships) (NCSEAA Opportunity Scholarship tiers, ESA+, FACTS Grant & Aid, 5% early-pay, retrieved 22 Nov 2026) · projects.propublica.org — Nonprofit Explorer (Hickory Grove Baptist Church files no Form 990) · ncleg.gov — [NC Opportunity Scholarship 2023-24 Annual Report](https://webservices.ncleg.gov/ViewDocSiteFile/91108) (state-voucher line, not institutional aid). Retrieved 17 Aug 2026. The school did not commission, review or approve this report.',
}

/* ── Gaston Day ── transcribed from the school's own SCHEDULE OF TUITION AND
   FEES 2026-2027 PDF (pdftotext -layout; 2025-2026 is the prior year), the Cost &
   Financial Aid page and the Scholarships page — see source-material/financial-aid-tuition/gaston-day/.
   Two things shape this report: Gaston Day publishes tuition and fees as
   SEPARATE columns plus an explicit combined total, which no other school here
   does; and it runs THREE distinct assistance channels (need-based aid, merit
   scholarships, and the NC Opportunity Scholarship) whose overlap is almost
   certainly why the school's own 26% aid share and a third-party figure
   diverge so widely. */
const GASTON_DAY: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 22 Nov 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Tuition and fees are listed separately.',
      body: 'Gaston Day publishes a tuition column, a fees column and a combined total. The all-in total is the like-for-like figure against other schools, and is what this report leads with.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance while enrolled — not college aid. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'Tuition by Band',
      title: 'Tuition by Grade Level',
      confidence: 98,
      figureCaption: 'Published all-in totals by grade band, 2026–27 against 2025–26 — tuition plus fees',
      bands: [
        { label: 'Preschool/Pre-K half-day', amount: 9145, prior: 8775, delta: '+4%', halfDay: true },
        { label: 'Preschool/Pre-K full day', amount: 11340, prior: 10890, delta: '+4%', serves: 'tk' },
        { label: 'Kindergarten–4th', amount: 20300, prior: 19500, delta: '+4%' },
        { label: '5th–8th', amount: 22300, prior: 21425, delta: '+4%', serves: 'grade5' },
        { label: '9th–12th', amount: 23310, prior: 22390, delta: '+4%' },
      ],
      figureNote:
        'Five bands run from half-day preschool to grade 12. The amounts above are the school’s own published totals. The top band is $21,025 tuition + $2,285 fees = $23,310. Fees rise with the band, from $945 at half-day preschool to $2,285 in the Upper School.',
      figureNote2:
        'Every band rose about 4% from 2025–26. The top band went from $22,390 to $23,310. The school says it will set 2027–28 tuition in January 2027.',
      source:
        'gastonday.org — [Schedule of Tuition and Fees 2026-2027](https://www.gastonday.org/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf) (PDF); [Schedule of Tuition and Fees 2025-2026](https://www.gastonday.org/wp-content/uploads/2025/01/SCHEDULE-OF-TUITION-FEES-2025-2026.pdf) (PDF, prior year); [Cost and Financial Aid](https://www.gastonday.org/cost-and-financial-aid/) page, retrieved 22 Nov 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Fees & Added Costs',
      title: 'Fees and Additional Costs',
      confidence: 92,
      componentsTitle: 'What sits outside the published total',
      components: [
        { label: 'Bus — round trip · $2,500/yr', status: 'priced' },
        { label: 'Bus — one way · $1,630/yr', status: 'priced' },
        { label: 'Bus — per trip · $18', status: 'priced' },
        { label: 'After school care, Lower School · $100/week or $30/day', status: 'priced' },
        { label: 'After school care, Middle School · $60/week or $15/day', status: 'priced' },
        { label: 'Extended Day drop-in fee · $25 ($120/week for half-day preschool)', status: 'priced' },
        { label: 'Music lessons · $35 per 30-minute lesson', status: 'priced' },
        { label: 'Summer camps · $140–$300/week, plus wrap-around care', status: 'priced' },
        { label: 'Financial aid application fee (Clarity) · $65', status: 'priced' },
        { label: 'Lunch — Sparty’s Dining Service', status: 'unpriced' },
        { label: 'Uniforms / dress code', status: 'unpriced' },
        { label: 'Athletics participation costs', status: 'unpriced' },
        { label: 'Bus — PM shuttle, Aug 15 to Nov 15 · $600', status: 'priced' },
        { label: 'Student Services Program & Learning Academy', status: 'unpriced' },
      ],
      componentsNote:
        'Most add-ons on this list have a price. Transport, aftercare, music lessons and summer camp are all priced in dollars on the fee schedule or the camp catalog. For Student Services and the Learning Academy, the schedule sends families to the school for details and fees. The school does not say whether lab fees, retreats and field trips are included in tuition or fees.',
      componentsAside:
        'The schedule says the fees include security, technology and textbooks. It does not split the $2,285 Upper School fee among them.',
      source:
        'gastonday.org — [Schedule of Tuition and Fees 2026-2027](https://www.gastonday.org/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf) (PDF); [After School Program](https://www.gastonday.org/afterschoolprogram/) page; [2026 Summer Camps Catalog](https://docs.google.com/document/d/1_6aE8KD3zpXlr5pQL1D3efBdSAImDMuY-f92oosFNKk/edit?usp=sharing), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'Aid Process and Timeline',
      confidence: 85,
      timeline: [
        {
          when: 'Step 1',
          detail: 'Create an account with **Clarity**, not FACTS or SSS. Clarity is a widely used aid platform.',
        },
        {
          when: 'Step 2',
          detail: 'Add Gaston Day School to the applicant entry',
        },
        {
          when: 'Step 3',
          detail: 'Complete the application and pay the **$65 application fee**',
        },
        {
          when: 'Step 4',
          detail: 'Complete **tax verification** — by IRS transfer or through Clarity’s own option',
        },
        {
          when: 'Step 5',
          detail: 'Submit, then monitor the dashboard for document requests',
        },
        {
          when: 'Deadline',
          detail: 'The aid deadline is **rolling** — but the school warns that funds may become limited or unavailable toward the beginning of the new school year (August)',
          emphasis: true,
        },
      ],
      boxes: [
        {
          title: 'A rolling deadline is a soft deadline',
          body: 'Rolling can sound relaxed, but no date protects a late applicant, and the school warns that money may run out by August. So apply early. Contact: **Kevin Napp**, Director of Admissions, 704.864.7744 ext. 414.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not publish a decision timeline, an appeals process or a route for a mid-year change of circumstance. It also does not say whether awards renew automatically or require a fresh application each year.',
        },
      ],
      source:
        'gastonday.org — [Cost and Financial Aid](https://www.gastonday.org/cost-and-financial-aid/) (Clarity five-step process), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-numbers',
      navTitle: 'Aid in Numbers',
      title: 'What the Numbers Disclose',
      confidence: 45,
      stats: [
        { value: '26%', label: 'of the student body on tuition assistance — the school’s own figure' },
        { value: 'up to 80%', label: 'of tuition — the published discount ceiling, K–12' },
        { value: 'Not published', label: 'aid budget, total awarded, or average award' },
      ],
      figureNote:
        'The 26% comes from the school’s own 2025-26 Academic Profile, where "tuition assistance" means need-based aid. At Gaston Day, need-based aid, merit awards and the NC Opportunity Scholarship are three separate channels.',
      boxes: [
        {
          title: 'The 80% ceiling is the most useful published number',
          body: 'The school states aid of **up to 80% of tuition** for Kindergarten through grade 12. That is a real ceiling a family can plan against.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not publish its total aid budget in dollars, the average or median award, or how many families receive aid. It also does not break aid down by grade band or by channel.',
        },
        {
          tag: 'ENROLLMENT ALSO DIVERGES',
          body: 'The school reports **510** students, and the federal NCES survey (2023-24) says **448**. This site uses the school’s own current figure throughout. Any per-student figure worked out from the NCES count will differ from one worked out from the school’s.',
        },
      ],
      source:
        'gastonday.org — [Academic Profile 2025-2026](https://www.gastonday.org/wp-content/uploads/2025/09/New-GDS-Profile-25-26.pdf); [Cost and Financial Aid](https://www.gastonday.org/cost-and-financial-aid/); nces.ed.gov [PSS 2023-24](https://nces.ed.gov/surveys/pss/privateschoolsearch/school_detail.asp?ID=01011099), retrieved 18 Aug 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Merit & State Aid',
      title: 'Merit Scholarships & State Programs',
      confidence: 90,
      tag: 'ONE MERIT AWARD COVERS FULL TUITION',
      ladder: [
        {
          gift: 'Top merit',
          share: 100,
          detail: '**The W. Duke Kimbrell Scholarship** — the school’s highest honor, covering **100% of tuition**, for grades 8–11. It is awarded by invitation to qualified applicants. The school looks at five things: academic excellence · high moral character · family involvement · leadership · shown participation in the community or a hobby.',
        },
        {
          gift: 'Merit',
          detail: '**The Kimbrell Family Scholarship** — grades 5–11, for students with nationally normed test scores at the **90th percentile or higher** and/or an unweighted **GPA of 3.5 or higher**. Every admitted applicant is reviewed for it automatically. Nominated students may add extra materials and interview on campus. The award amount is not published.',
        },
        {
          gift: 'State',
          detail: '**NC Opportunity Scholarship** — approximately **$3,000 to $7,000**, K–12, based on household income. The state window is **February 1 to March 1**; later applicants are waitlisted.',
        },
      ],
      boxes: [
        {
          title: 'Three channels, not one',
          body: 'Gaston Day runs need-based **Financial Aid**, **Merit Scholarships** and the **NC Opportunity Scholarship** as separate routes. Need-based aid uses an **Indexed Tuition** plan: the school charges a range of tuitions based on a family’s financial need. A family can get both aid and the Opportunity Scholarship. The school subtracts the state award from the cost, and what is left is the possible need. How the Kimbrell awards combine with the other two is not published.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not publish an amount for the Kimbrell Family Scholarship. For the two Kimbrell awards, it does not give deadlines, the number of recipients or renewal terms. It also does not list a sibling, military, clergy or employee discount.',
        },
      ],
      source:
        'gastonday.org — [Scholarships](https://www.gastonday.org/scholarships/) page; [Cost and Financial Aid](https://www.gastonday.org/cost-and-financial-aid/), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Payment Plans & Terms',
      confidence: 80,
      plans: [
        {
          figure: '1×',
          label: 'Plan A: single payment',
          detail: 'Due July 1, 2026. After the deposit it is $19,150 for K–4, $21,150 for 5–8 and $22,160 for 9–12. Preschool and Pre-K pay $8,345 for half day or $10,540 for full day.',
        },
        {
          figure: '2×',
          label: 'Plan B: two payments',
          detail: 'Due July 1 and December 1, 2026. Each payment is $10,054 for K–4, $11,104 for 5–8 and $11,634 for 9–12. For Preschool and Pre-K it is $4,382 for half day or $5,534 for full day.',
        },
        {
          figure: '9×',
          label: 'Plan C: nine payments',
          detail: 'Monthly from May 1, 2026 to January 1, 2027. Each payment is $2,234 for K–4, $2,468 for 5–8 and $2,585 for 9–12. For Preschool and Pre-K it is $974 for half day or $1,230 for full day.',
        },
        {
          figure: '$1,150',
          label: 'Re-enrollment deposit, K–12',
          detail: 'For returning students who re-enrolled by February 13, 2026. After that it was $1,250. Preschool and Pre-K pay $800, or $900 if late. Every plan amount already takes the on-time deposit off.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'The schedule gives no late fee for missed tuition payments and no withdrawal terms. It does not say what the Tuition Refund Program covers. It also gives no deposit amount for a family new to the school.',
        },
        {
          title: 'What Plans B and C add',
          body: 'Both plans require the **Tuition Refund Program** and add a payment surcharge. Each of the two charges is $479 for K–4, $529 for 5–8 and $554 for 9–12. For Preschool and Pre-K, each is $209 for half day or $264 for full day. On every plan, paying by card adds a **4% processing fee**. A returned payment costs **$100**.',
        },
      ],
      source:
        'gastonday.org — [Schedule of Tuition and Fees 2026-2027](https://www.gastonday.org/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf) (PDF), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'The Trend, and What to Ask',
      confidence: 55,
      stats: [
        { value: '$23,310', label: 'top band all-in, 2026–27 (tuition $21,025 + fees $2,285)' },
        { value: '+4%', label: 'approximate increase in every band since 2025–26' },
        { value: '3 yrs', label: 'of fee schedules posted on the school’s site (2024–25 to 2026–27)' },
      ],
      questionsTitle: 'Questions to ask the school',
      questions: [
        'What is the total aid budget, the average award, and how many families receive aid?',
        'What does the Tuition Refund Program cover, and what happens if a family withdraws or pays late?',
        'What deposit does a new family pay, and is it refundable?',
        'Are lab fees, retreats and field trips included in tuition or fees?',
        'How do the Kimbrell awards combine with need-based aid and the NC Opportunity Scholarship?',
        'What is the amount of the Kimbrell Family Scholarship, and when are both Kimbrell awards decided?',
        'Given the rolling deadline and the August funds warning, by what date should a family realistically apply?',
      ],
      source: 'Synthesis of the sources cited on the sections above',
    },
  ],
  sources:
    'gastonday.org — [Schedule of Tuition and Fees 2026-2027](https://www.gastonday.org/wp-content/uploads/2026/01/2627-GDS-Tuition-and-Fees.pdf) (PDF) · [Schedule of Tuition and Fees 2025-2026](https://www.gastonday.org/wp-content/uploads/2025/01/SCHEDULE-OF-TUITION-FEES-2025-2026.pdf) (PDF, prior year) · [Schedule of Tuition and Fees 2024-2025](https://www.gastonday.org/wp-content/uploads/2024/06/2425-tuition-fees-ALL.pdf) (PDF) · [Cost and Financial Aid](https://www.gastonday.org/cost-and-financial-aid/) · [Scholarships](https://www.gastonday.org/scholarships/) · [After School Program](https://www.gastonday.org/afterschoolprogram/), retrieved 22 Nov 2026 · [Academic Profile 2025-2026](https://www.gastonday.org/wp-content/uploads/2025/09/New-GDS-Profile-25-26.pdf) (PDF) · [2026 Summer Camps Catalog](https://docs.google.com/document/d/1_6aE8KD3zpXlr5pQL1D3efBdSAImDMuY-f92oosFNKk/edit?usp=sharing) · nces.ed.gov [PSS](https://nces.ed.gov/surveys/pss/privateschoolsearch/school_detail.asp?ID=01011099), retrieved 18 Aug 2026',
}

const CHARLOTTE_CATHOLIC: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 18 Aug 2026; fees, plans and aid dates 22 Nov 2026; bus fares 26 Dec 2026',
  framing: [
    {
      icon: 'info',
      title: 'Tuition is set by the diocese, not the school.',
      body: 'Charlotte Catholic publishes no tuition of its own. Mecklenburg Area Catholic Schools sets and publishes one high-school schedule covering grades 9–12 for every MACS high school, so the figures here come from discovermacs.org rather than the school site.',
    },
    {
      icon: 'clock',
      title: 'Only the current year is published.',
      body: 'MACS publishes the 2026-27 schedule and no tuition history, so this report shows no tuition trend.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance while enrolled — not the $17,242,184 in college scholarships the Class of 2025 earned, which is university money and excluded throughout. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'The Tuition Table',
      title: 'Tuition by Family Status — Not by Grade',
      confidence: 95,
      tag: 'STRUCTURALLY DIFFERENT',
      figureCaption: 'Published 2026-27 tuition, grades 9–12',
      bands: [
        { label: 'Participating Catholic', amount: 15041, onlyFor: 'catholic-parish' },
        { label: 'Community', amount: 21562 },
        { label: 'High International', amount: 23562 },
      ],
      figureNote:
        '**Price depends on parish participation, not on grade level or financial need**. A participating Catholic family pays **$15,041**, and a community family pays **$21,562**, for the same seat in the same classroom. That is a **$6,521 difference, roughly 30%**. CCHS is a 9–12 school, so there is no ladder of grade bands at all. These three rows are the standard high-school schedule. The Options Program at CCHS has its own rates: **$24,077** (community) and **$18,345** (participating Catholic).',
      figureNote2:
        'The International rate applies to students requiring an I-20. The **$21,562** community rate is the figure to compare against other schools\' published tuition, since it is the price to a family with no parish affiliation.',
      source: 'discovermacs.org — [Tuition & Affordability](https://www.discovermacs.org/admissions/tuitionandaffordability), retrieved 18 Aug 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Beyond Tuition',
      title: 'What Else a Family Pays',
      confidence: 90,
      componentsTitle: 'Published fees',
      components: [
        { label: 'Capital fee — $1,995 per FAMILY', status: 'priced' },
        { label: 'Application fee — $120 per student', status: 'priced' },
        // B (plan consistency4, CCHS-T1): for a returning student the MACS web page says
        // $150 and the MACS PDF schedule says $75. Both agree on $150 for a new student.
        // Show both; do not pick one.
        { label: 'Continuous enrollment fee — $150 per new student; $150 (web page) or $75 (PDF schedule) per returning student', status: 'priced' },
        { label: 'FACTS payment plan fee — $15–$45 per family', status: 'range' },
        { label: 'Clarity aid application fee — $65', status: 'priced' },
        { label: 'Books, technology and course fees', status: 'unpriced' },
        { label: 'Athletics participation and spirit-pack costs', status: 'unpriced' },
        { label: 'Band travel — the Dublin parade trip runs quadrennially', status: 'unpriced' },
        { label: 'Bus service — $2,146.00 two-way or $1,452.00 one-way per child, plus a $75 registration fee (2026–27)', status: 'priced' },
      ],
      componentsNote:
        'The **capital fee is charged per family rather than per student**, so unlike the application and enrollment fees it does not scale with the number of children enrolled.',
      componentsAside:
        'A first-year community-rate family with one student pays $21,562 + $1,995 + $120 + $150 = **$23,827**. That is before the FACTS plan fee, the bus, books, activities or athletics.',
      source: 'discovermacs.org — [Tuition & Affordability](https://www.discovermacs.org/admissions/tuitionandaffordability); [2026-2027 Tuition and Fee Schedule](https://resources.finalsite.net/images/v1783870190/charlottecatholicorg/noikdbslslpxnkvxqrcc/2026-2027TuitionandFeeScheduleUPDATED.pdf) (PDF), retrieved 22 Nov 2026; [Bus Registration 2026-2027](https://resources.finalsite.net/images/v1776092495/discovermacsorg/ulx7sto3xhhdrckbcwfn/BusPackage2026-27.pdf) (PDF), retrieved 26 Dec 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'How Aid Is Assessed and When',
      confidence: 85,
      timeline: [
        {
          when: 'February',
          detail:
            'The **NCSEAA** application window opens for the following school year — covering the **Opportunity Scholarship** and **ESA+**',
        },
        {
          when: 'March 23, 2026',
          detail: '**2026-27 enrollment opens**',
          emphasis: true,
        },
        {
          when: 'By May 15',
          detail:
            '**Family Individualized Tuition (FIT) deadline for returning students.** New families are encouraged to apply alongside the admission application',
          emphasis: true,
        },
        {
          when: 'By March 1, 2027',
          detail:
            '**2027-28 FIT applications** completed by this date get a decision by email on March 16, 2027',
        },
      ],
      boxes: [
        {
          title: 'Platform — Clarity, not FACTS',
          body: 'Need is assessed through the **Clarity** application (**$65** fee). **FACTS appears in this system only as the payment processor**, not as the tool that assesses need. That is an easy mix-up with real consequences, because some schools use FACTS Grant & Aid to assess need. **TADS is not used.**',
        },
        {
          title: 'Family Individualized Tuition (FIT)',
          body: 'The diocese\'s need-based program. Awards vary by family circumstance and by fund availability, so an award in one year does not guarantee the same in the next.',
        },
        {
          title: 'Multi-child discounts — participating Catholic families only',
          body: 'Second child **10%**, third **25%**, fourth **50%**, fifth and beyond **100%**. Note these apply to the participating Catholic rate only, compounding the parish-status advantage for larger families.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'MACS does not publish an appeals process or a limit on awards. It does not say whether FIT awards are renewed automatically when a family re-applies.',
        },
      ],
      source: 'discovermacs.org — [Tuition & Affordability](https://www.discovermacs.org/admissions/tuitionandaffordability)',
    },
    {
      id: 'fa-numbers',
      navTitle: 'The Aid Numbers',
      title: 'What the Aid Program Actually Awards',
      confidence: 30,
      tag: 'DIOCESE-WIDE ONLY',
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          title: 'Aid figures are for the whole diocese',
          body: 'MACS publishes aid data **diocese-wide only, never per school**. There is no published percentage of CCHS students receiving aid, no total aid awarded at CCHS, and no average award. MACS reports for the diocese as a whole, so these figures are not published for this school on its own.',
        },
      ],
      source: 'discovermacs.org — [Tuition & Affordability](https://www.discovermacs.org/admissions/tuitionandaffordability)',
    },
    {
      id: 'fa-merit',
      navTitle: 'State Funding',
      title: 'State Scholarships and Vouchers',
      confidence: 85,
      ladder: [
        {
          gift: 'ESA+',
          detail: '**$9,000 or $17,000** yearly for students with qualifying disabilities — the largest single funding layer available here',
        },
        {
          gift: 'Opportunity Scholarship',
          detail: 'Up to **$7,000+** annually, and — since the 2024 expansion — **with no income cap**, so families previously excluded now qualify',
        },
      ],
      note:
        'These are **North Carolina state** programs administered by NCSEAA, not CCHS awards. They stack with FIT rather than replacing it, and the diocese actively points families toward them.',
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'CCHS and MACS **do not list any merit scholarships** of their own, whether academic, athletic or arts. Aid here is need-based (FIT), based on parish status (the Catholic rate and multi-child discounts), or state-funded.',
        },
      ],
      source:
        'discovermacs.org; catholicnewsherald.com — [Opportunity Scholarship coverage](https://catholicnewsherald.com/schools/94-news/schools/11321-apply-now-for-2025-26-opportunity-scholarships)',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Payment Mechanics',
      confidence: 75,
      plans: [
        {
          figure: 'FACTS',
          label: 'Payment processor',
          detail: 'Runs the tuition draft on the 20th of the month. Plans are annual (June), semi-annual (June and December), quarterly (June, September, December and March), monthly, or ten-month. The ten-month plan skips December and May. The semi-annual, quarterly and ten-month plans require enrollment before June 10. Plan fee **$15–$45 per family**, and card payments add a **2.95%** fee.',
        },
        {
          figure: '$150',
          label: 'Continuous enrollment, new student',
          detail: 'Holds the seat each year: $150 per new student. For a returning student, the web page says $150 and the PDF schedule says $75.',
        },
        {
          figure: 'May 15',
          label: 'FIT deadline',
          detail: 'Returning families must apply by this date to be considered.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'No pay-in-full discount, late-payment policy or withdrawal policy is published.',
        },
      ],
      source: 'discovermacs.org — [Tuition & Affordability](https://www.discovermacs.org/admissions/tuitionandaffordability); [2026-2027 Tuition and Fee Schedule](https://resources.finalsite.net/images/v1783870190/charlottecatholicorg/noikdbslslpxnkvxqrcc/2026-2027TuitionandFeeScheduleUPDATED.pdf) (PDF), retrieved 22 Nov 2026',
    },
    {
      id: 'fa-trend',
      navTitle: 'What to Ask',
      title: 'What to Ask',
      confidence: 60,
      questionsTitle: 'Ask the admissions office',
      questions: [
        'What does our parish ask for, beyond the published minimums, to approve the "participating Catholic" rate?',
        'If our parish participation changes mid-enrollment, does our tuition rate change with it?',
        'What did FIT actually award families at our income level last year — even as a range?',
        'Are FIT awards renewed automatically on re-application, or reassessed from scratch each year?',
        'Do the multi-child discounts apply before or after a FIT award is calculated?',
        'Is the continuous enrollment fee for a returning student $150, as the web page says, or $75, as the PDF schedule says?',
        'Is there a discount for paying in full, and what are the late-payment and withdrawal terms?',
        'What should we budget beyond tuition for books, athletics and the band\'s Dublin trip?',
      ],
      source: 'discovermacs.org; charlottecatholic.org',
    },
  ],
  sources:
    'discovermacs.org — [Tuition & Affordability](https://www.discovermacs.org/admissions/tuitionandaffordability) (2026-27 schedule, fees, FIT, Clarity, multi-child discounts, OSP and ESA+, deadlines), retrieved 18 Aug 2026, with fees, payment plans and FIT dates re-read 22 Nov 2026; [2026-2027 Tuition and Fee Schedule](https://resources.finalsite.net/images/v1783870190/charlottecatholicorg/noikdbslslpxnkvxqrcc/2026-2027TuitionandFeeScheduleUPDATED.pdf) (PDF), retrieved 22 Nov 2026; catholicnewsherald.com — [Opportunity Scholarship coverage](https://catholicnewsherald.com/schools/94-news/schools/11321-apply-now-for-2025-26-opportunity-scholarships); [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/561779865) — MACS EIN 56-1779865 (religious-organization filing exemption); charlottecatholic.org — [School Profile 2025-2026](https://resources.finalsite.net/images/v1756128027/charlottecatholicorg/f5yfsecttu3cgmmtsh3f/CCHSSchoolProfile25-26FinalforOnline.pdf) (PDF)',
}

/* Trinity Episcopal School — a K–8 school, so two tuition bands rather than
   five.

   LIVE-SITE RECHECK, 2026-11-14 (plan `trinitysite`). Trinity moved to a new
   Finalsite site and every old page this entry cited now 404s. The live site
   overrides the old research wherever they differ (user, 2026-11-14):
   · The tuition page ("Tuition & Financial Support") now prints the full
     per-grade cost table, the Extended Day (TED) rates and the FLIK lunch
     plans. The "Cost of Attendance for 2026-27" Google Doc still opens but no
     page links it, so it is no longer cited. The one figure that differs is the
     Kindergarten activity fee: $215 live, $210 in the doc. The live page wins.
   · TED is one monthly rate now ($380, $355 each additional sibling). The doc's
     income bands, the $11.50 per-lunch price and the "FLIK is not reduced"
     line are unlinked-doc only, so they are gone from the card.
   · The multi-year history (the 26% / 29% aid series, the 25-26 profile's
     28.9%, and the 2023-24 → 2025-26 tuition history) came from pages that no
     longer exist, so it comes OUT, along with the prior-year bars. The Wayback
     copies stay in source-material as the record and are never cited here.
   · The Opportunity Scholarship is now REQUIRED for aid applicants, and the
     giving page names a Mayor Vi Lyles Endowed Scholarship. The old "no named
     endowed scholarship" and "an additional option" lines are rewritten.
   · The $100 application fee is now published.

   The aid deadlines still differ by family type by two months: 1 Dec 2026 for
   returning families, 1 Feb 2027 for prospective ones. A returning family
   working from the prospective date is two months late, so both are stated
   explicitly rather than summarized as "the deadline".

   The books row reads "no charge listed" rather than "books are included": the
   tuition page lists tuition and an activity fee per grade and never mentions
   books, and it never writes "included", so neither does this. */
const TRINITY_EPISCOPAL: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 14 Nov 2026',
  framing: [
        {
      icon: 'clock',
      title: 'Two deadlines, two months apart.',
      body: 'Returning families apply for support by **1 Dec 2026**; families starting in fall 2027 have until **1 Feb 2027**. Using the wrong one misses the date by two months.',
    },
    {
      icon: 'book',
      title: 'K–8 aid only.',
      body: 'Trinity is a K–8 school with no upper division, so every figure here is elementary and middle school tuition assistance. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'The Tuition Table',
      title: 'The Tuition Table — Two Bands, Moving in Lockstep',
      confidence: 98,
      figureCaption: 'Published tuition by band, 2026-27',
      bands: [
        { label: 'Grades K–5', amount: 26670 },
        { label: 'Grades 6–8', amount: 28690 },
      ],
      figureNote:
        'Two bands cover all nine grades: **$26,670** for Kindergarten through 5th Grade and **$28,690** for 6th through 8th Grade in 2026-27. The school\'s 2026-27 School Profile gives the same two figures.',
      figureNote2:
        'The tuition page prints the full cost table for each grade: tuition, the activity fee, the Extended Day (TED) rates and the FLIK lunch plans.',
            bullets: [
        'New-student versus returning-student rates',
        'What tuition itself includes',
        'Any multi-child or sibling tuition discount',
      ],
      source:
        'tescharlotte.org — [Tuition & Financial Support](https://www.tescharlotte.org/admissions/tuition-financial-support); [2026-27 School Profile](https://resources.finalsite.net/images/v1790266877/tescharlotteorg/jraele9yxiqjc8nohifm/26-27SchoolProfile.pdf) (PDF), checked 14 Nov 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Fees & Added Costs',
      title: 'Beyond Tuition — The Real Cost of Attendance',
      confidence: 80,
      figureCaption: 'Activity fee by grade, 2026-27',
      bands: [
        { label: 'Kindergarten', amount: 215 },
        { label: 'Grade 1', amount: 225 },
        { label: 'Grade 2', amount: 225 },
        { label: 'Grade 3', amount: 305 },
        { label: 'Grade 4', amount: 545 },
        { label: 'Grade 5', amount: 735 },
        { label: 'Grade 6', amount: 965 },
        { label: 'Grade 7', amount: 965 },
        { label: 'Grade 8', amount: 1045 },
      ],
      figureNote:
        'Trinity prices the activity fee **per grade**. It runs from **$215** in Kindergarten to **$1,045** in 8th grade, and it holds steady only from grade 1 to grade 2 (**$225**) and from grade 6 to grade 7 (**$965**). The school does not say what the fee covers.',
      componentsTitle: 'What sits outside tuition',
      components: [
        { label: 'Activity fee — per grade · $215 to $1,045', status: 'priced' },
        { label: 'Lunch — annual plan, Lower School · $1,375', status: 'priced' },
        { label: 'Lunch — annual plan, Middle School · $1,520', status: 'priced' },
        { label: 'Lunch — 20-meal plan · $195 LS / $210 MS', status: 'priced' },
        { label: 'Trinity Extended Day — monthly · $380 ($355 each additional sibling)', status: 'priced' },
        { label: 'Extended Day drop-in · $31/day ($25 with support)', status: 'priced' },
        { label: 'Extended Day half-day · $51/day ($30 with support; free for monthly students)', status: 'priced' },
        { label: 'Extended Day full day, during conferences · $72/day ($45 first sibling / $40 each additional with support)', status: 'priced' },
        { label: 'Summer camp — Wildcat Summer Camp, 2026 season · $225–$785 per camp', status: 'range' },
        { label: 'Books — no charge listed for any grade', status: 'priced' },
        { label: 'Tuition refund insurance (A.W.G. Dewar)', status: 'unpriced' },
        { label: 'Extended Day enrichments — an additional fee, no amount listed', status: 'unpriced' },
        { label: 'Application fee · $100', status: 'priced' },
        { label: 'Clarity financial support application · $65', status: 'priced' },
        { label: 'Enrollment deposit', status: 'unpriced' },
      ],
      componentsNote:
        'The tuition page lists tuition and an activity fee for each grade, and no charge for books. It does not say whether books are included, so ask the school. The summer camp prices are for the 2026 season. The camp page says to check back in January 2027 for the next registration.',
      componentsAside:
        'The school uses the **Tuition Refund Plan** from **A.W.G. Dewar, Inc.**, which it says is used at more than 1,200 independent schools. It links the 2026-2027 plan brochure but publishes no price for the plan.',
      source:
        'tescharlotte.org — [Tuition & Financial Support](https://www.tescharlotte.org/admissions/tuition-financial-support); [Applying to Trinity](https://www.tescharlotte.org/admissions/applying-to-trinity); [2027-28 Clarity Family Application Guide](https://drive.google.com/file/d/1DgVzX9VYJtoFMZiw8IWnYkPnhj5g2M22/preview); [Wildcat Summer Camp 2026 camp grid](https://docs.google.com/spreadsheets/d/1KkkMI4t7nInLLNfDj1yhNgRo_Ajl7B99I_TZAaJpfHk/edit?gid=0#gid=0) (the school\'s own document), checked 14 Nov 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'Aid Process and Timeline',
      confidence: 85,
      tag: 'ALL AID IS NEED-BASED',
      timeline: [
        {
          when: 'Platform',
          detail: 'All qualified families apply through **Clarity** at app.clarityapp.com, which takes about 20 minutes. The school links a "2027-28 Clarity Family Application Guide". New families applying for support should contact the Admission Office before they submit the admission application',
        },
        {
          when: '1 Dec 2026',
          detail: '**Returning families** — deadline for support for 2027-28. This includes families already receiving support and those who will seek it for the first time',
          emphasis: true,
        },
        {
          when: '2 Jan 2027',
          detail: 'Kindergarten admission applications for 2027-28 are due. Grades 1–8 are due 15 Jan 2027',
        },
        {
          when: '1 Feb 2027',
          detail: '**Prospective families** — support application deadline for a child beginning at Trinity in fall 2027',
          emphasis: true,
        },
        {
          when: 'Feb 2027',
          detail: 'NC Opportunity Scholarship applications for 2027-28 open on the first Monday of February 2027. Families seeking Trinity support must apply for one too',
        },
        {
          when: '26 Feb 2027',
          detail: 'Grades 1–8 materials due (Kindergarten: 1 Feb); Kindergarten decisions emailed',
        },
        {
          when: '9 Apr 2027',
          detail: 'Later admission decisions',
        },
        {
          when: 'From Apr 2027',
          detail: 'Opportunity Scholarship award notices begin',
        },
      ],
      boxes: [
        {
          title: 'Returning families are due two months earlier',
          body: 'This is the most important date here, and it is easy to get wrong, because the two deadlines sit near each other on the tuition page. A returning family that works from the **1 Feb** prospective-family date is **two months late**. The school says awards are based on **demonstrated need**, as assessed by Clarity, and that **applying for financial support has no bearing on admission**.',
        },
                      ],
      source:
        'tescharlotte.org — [Tuition & Financial Support](https://www.tescharlotte.org/admissions/tuition-financial-support); [Applying to Trinity](https://www.tescharlotte.org/admissions/applying-to-trinity), checked 14 Nov 2026',
    },
    {
      id: 'fa-numbers',
      navTitle: 'Aid in Numbers',
      title: 'What the Numbers Disclose',
      confidence: 75,
      stats: [
        { value: '31%', label: 'of students receive financial support, 2026-27 (excludes Tuition Remission)' },
        { value: '$2,139,114', label: 'total financial support awarded, 2026-27' },
        { value: '419', label: 'students enrolled' },
        { value: '$11.09M', label: 'operating budget, 2026-27' },
      ],
      figureNote:
        'These 2026-27 figures come from the school\'s 2026-27 School Profile. They **do not include Tuition Remission**, so employee tuition benefits are not counted. The school\'s Trinity At a Glance page rounds the total to $2.1 million in financial support awarded for 2026-27.',
      figureNote2:
        'Reported aid is school-wide only — there is no split by grade band, and no separate figure for K–5 against 6–8.',
      // No boxes (user, 2026-09-17). All three were apparatus about the
      // RESEARCH rather than the aid program. The multi-year aid series that
      // once sat in figureNote came from archived pages that no longer exist,
      // and was removed at the 2026-11-14 live-site recheck. Both stay in
      // source-material/financial-aid-tuition/trinity-episcopal/.
      source:
        'tescharlotte.org — [2026-27 School Profile](https://resources.finalsite.net/images/v1790266877/tescharlotteorg/jraele9yxiqjc8nohifm/26-27SchoolProfile.pdf) (PDF); [Trinity At a Glance](https://www.tescharlotte.org/about-us/trinity-at-a-glance), checked 14 Nov 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'State Funding',
      title: 'A Second Route — the NC Opportunity Scholarship',
      confidence: 60,
      ladder: [
        {
          gift: 'State',
          detail: '**NC Opportunity Scholarship** — a state program. Trinity says it has accepted the Opportunity Scholarship since the program began in 2014, and **families seeking financial support from Trinity are required to also apply for one**. Applications for 2027-28 open on the first Monday of February 2027, and award notices begin in April 2027. The school does not state an amount or an eligibility threshold.',
        },
        {
          gift: 'Need',
          detail: '**Trinity\'s own financial support** — need-based, assessed by Clarity, reaching 31% of students with $2,139,114 awarded in 2026-27. This is the school\'s primary channel and the only one it publishes numbers for.',
        },
      ],
      boxes: [
        {
          title: 'Two sources of aid, and no merit scholarships listed',
          body: 'Every dollar of the school\'s own aid is need-based, and the school does not list any merit scholarships. A family that applies for Trinity support must also apply for an Opportunity Scholarship. The school does not say how a state award changes a Trinity award. There is also the **Mayor Vi Lyles Endowed Scholarship**. The school says it was created to help families from all socioeconomic backgrounds experience a Trinity education. It does not publish the amount, criteria or number of awards.',
        },
              ],
      source:
        'tescharlotte.org — [Tuition & Financial Support](https://www.tescharlotte.org/admissions/tuition-financial-support); [Ways to Give](https://www.tescharlotte.org/give/ways-to-give); [2026-27 School Profile](https://resources.finalsite.net/images/v1790266877/tescharlotteorg/jraele9yxiqjc8nohifm/26-27SchoolProfile.pdf) (PDF), checked 14 Nov 2026',
    },
          ],
  sources:
    'tescharlotte.org — [Tuition & Financial Support](https://www.tescharlotte.org/admissions/tuition-financial-support) · [Applying to Trinity](https://www.tescharlotte.org/admissions/applying-to-trinity) · [Trinity At a Glance](https://www.tescharlotte.org/about-us/trinity-at-a-glance) · [Ways to Give](https://www.tescharlotte.org/give/ways-to-give) · [2026-27 School Profile](https://resources.finalsite.net/images/v1790266877/tescharlotteorg/jraele9yxiqjc8nohifm/26-27SchoolProfile.pdf) (PDF) · [2027-28 Clarity Family Application Guide](https://drive.google.com/file/d/1DgVzX9VYJtoFMZiw8IWnYkPnhj5g2M22/preview) · [Wildcat Summer Camp 2026 camp grid](https://docs.google.com/spreadsheets/d/1KkkMI4t7nInLLNfDj1yhNgRo_Ajl7B99I_TZAaJpfHk/edit?gid=0#gid=0) · [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/562059568), EIN 56-2059568 — checked 14 Nov 2026',
}

/* Charlotte Preparatory School — PreK–8. Transcribed from
   source-material/financial-aid-tuition/charlotte-prep/ (Tuition and Fees,
   Financial Support, Form 990, Tuition History).

   Three things worth knowing:

   First, 2025-26 is MISSING from the tuition history — every archived capture
   of the tuition page from September 2025 to August 2026 is an HTTP 520 — so
   the comparison year on the tuition table is 2024-25 and the change is
   labelled as two years, never presented as one year's rise.

   Second, the aid totals come from the school's IRS Form 990 filings
   (Schedule I, "Reduction in tuition base"), not from the school. They are
   labelled that way everywhere. The school's own statistic is a share of
   FAMILIES ("10% of Charlotte Prep families received tuition assistance",
   2024-25), not of students, and the two are never combined into a rate.

   Third, the aid page contradicts itself on the deadline — January 2 in its
   body, January 15 in its FAQ — so both are stated and the reader is told to
   confirm. Neither is picked. */
const CHARLOTTE_PREP: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 19 Oct 2026',
  framing: [
    {
      icon: 'clock',
      title: 'Two aid deadlines to check.',
      body: 'The school\'s aid page mentions **January 2** and, in its FAQ, **January 15**. Please confirm the date with the Director of Enrollment before relying on either.',
    },
    {
      icon: 'book',
      title: 'Aid covers K–8 only.',
      body: 'Tuition assistance is offered for **Kindergarten through 8th grade**; the Early School\'s Pre-Primary, Primary and TK programs are not eligible. Aid totals below are from the school\'s federal tax filings and are labeled so. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'The Tuition Table',
      title: 'The Tuition Table — Seven Programs, Two Grade Bands',
      confidence: 95,
      figureCaption: 'Published tuition, 2026-27 against 2024-25',
      bands: [
        { label: 'Pre-Primary (8:30–12:00)', amount: 17700, prior: 15400, delta: '+15% (2 yrs)', halfDay: true },
        { label: 'Primary (8:30–12:00)', amount: 18500, prior: 16100, delta: '+15% (2 yrs)', halfDay: true },
        { label: 'Transitional K (8:30–2:30)', amount: 23900, prior: 20750, delta: '+15% (2 yrs)', serves: 'tk' },
        { label: 'Montessori K', amount: 25800, prior: 22400, delta: '+15% (2 yrs)' },
        { label: 'Kindergarten', amount: 25800, prior: 22400, delta: '+15% (2 yrs)', serves: 'k' },
        { label: 'Grades 1–4', amount: 28800, prior: 25000, delta: '+15% (2 yrs)' },
        { label: 'Grades 5–8', amount: 30200, prior: 26250, delta: '+15% (2 yrs)', serves: 'grade5' },
      ],
      figureNote:
        'The comparison is with **2024-25**, the most recent earlier year available. The 2025-26 rates are not available, so each change covers **two years**, about 7% a year. The school **folded its athletics, fine arts and technology fees into tuition** in 2024-25, so both years in this comparison include them. The school says its board aims to keep tuition **at or below the median of peer schools**.',
      figureNote2:
        'A **3% discount** applies for younger siblings of current students.',
      source:
        'charlotteprep.org — [Tuition & Fees 2026-27](https://charlotteprep.org/admissions/tuition-fees); archived tuition pages (Wayback, 2015 to 2024); [Strategic Plan 2022-2027](https://charlotteprep.org/about/strategic-plan-2022-2027), retrieved 19 Oct 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Fees & Added Costs',
      title: 'Beyond Tuition — The Real Cost of Attendance',
      confidence: 85,
      componentsTitle: 'What sits outside tuition',
      components: [
        { label: 'Down payment — $2,000, credited to tuition', status: 'priced' },
        { label: 'New Family Commitment Fee — $1,000, one time', status: 'priced' },
        { label: 'Parents\' Association — $150 per student per year', status: 'priced' },
        { label: 'Tuition Refund Plan — approximately 1.45% of tuition', status: 'priced' },
        { label: 'After School Program, K–8 — $4,500 a year', status: 'priced' },
        { label: 'Drop-in after school — $20 an hour', status: 'priced' },
        { label: 'Early School Extended Day — $2,700 (TK) to $5,900 (Pre-Primary/Primary)', status: 'range' },
        { label: 'Summer camp — $265 to $545 a week (2027)', status: 'range' },
        { label: 'Lunch through FLIK — billed separately', status: 'unpriced' },
        { label: 'After School Studios — a fee for each class', status: 'unpriced' },
        { label: 'Field trips — there may be a charge', status: 'unpriced' },
      ],
      componentsNote:
        'The **Tuition Refund Plan is required unless the full annual fees are paid by May 1**, in which case it is optional. At about 1.45%, it would add roughly $418 to Grades 1–4 tuition — our estimate, since the school gives a percentage and no dollar figure.',
      source: 'charlotteprep.org — [Tuition & Fees 2026-27](https://charlotteprep.org/admissions/tuition-fees); [Tuition Refund Plan pamphlet 2026-2027](https://charlotteprep.org/uploads/files/Admissions/Tuition-Assistance/trp_20pamphlet_202026-2027.pdf), retrieved 19 Oct 2026; [Summer Camp 2027](https://charlotteprep.org/community/summer-camp), retrieved 22 Dec 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'Aid Process and Timeline',
      confidence: 80,
      tag: 'NEED, MERIT AND FIT',
      timeline: [
        {
          when: 'Step 1',
          detail: 'Request tuition assistance from the **Director of Enrollment**, Seher Khanna',
        },
        {
          when: 'Platform',
          detail: 'Apply through **Clarity**; awards consider financial need, academic merit and the student\'s fit',
        },
        {
          when: 'Jan 2 or Jan 15',
          detail: '**The aid deadline** — the school\'s aid page mentions both January 2 and January 15, so confirm which applies',
          emphasis: true,
        },
        {
          when: 'Jan 15, 2027',
          detail: 'Grades 1–8 admission application deadline (Early School & K: January 2)',
        },
      ],
      boxes: [
        {
          title: 'Aid stops below Kindergarten',
          body: 'Assistance is offered in grades K-8, so a family entering at **Pre-Primary, Primary or TK** pays full tuition until Kindergarten. Plan to pay full price for those years.',
        },
      ],
      source: 'charlotteprep.org — [Tuition Assistance](https://charlotteprep.org/admissions/tuition-fees#financial); [Tuition & Fees 2026-27](https://charlotteprep.org/admissions/tuition-fees), retrieved 19 Oct 2026',
    },
    {
      id: 'fa-numbers',
      navTitle: 'Aid in Numbers',
      title: 'What the Numbers Disclose',
      confidence: 80,
      stats: [
        { value: '10%', label: 'of families received tuition assistance, 2024-25 — the school\'s own figure' },
        { value: '$476,679', label: 'tuition assistance, fiscal year ending June 2025 — per the Form 990' },
        { value: '49', label: 'students aided, fiscal year ending June 2025 — per the Form 990' },
      ],
      figureNote:
        'The school\'s federal tax filings give eight years of tuition assistance, reported as "Reduction in tuition base": **$374,330 to 51 students (FY2018)** · $448,646 to 61 (FY2019) · $502,105 to 68 (FY2020) · $516,135 to 58 (FY2021) · $363,160 to 48 (FY2022) · $368,575 to 47 (FY2023) · $457,393 to 50 (FY2024) · **$476,679 to 49 (FY2025)**. Fiscal years end in June.',
      figureNote2:
        'The school\'s 10% is a share of **families**, and the 990 counts **students**, so the two are not combined into a rate.',
      source:
        '[Charlotte Prep 2024-2025 Prep Fund results](https://charlotteprep.org/support/the-prep-fund); IRS Form 990 filings, EIN 45-2588411, FY2018–FY2025 ([IRS TEOS e-file data](https://www.irs.gov/charities-non-profits/form-990-series-downloads)), retrieved 19 Oct 2026',
    },
  ],
  sources:
    'charlotteprep.org — [Tuition & Fees 2026-27](https://charlotteprep.org/admissions/tuition-fees) · [Tuition Assistance](https://charlotteprep.org/admissions/tuition-fees#financial) · [Strategic Plan 2022-2027](https://charlotteprep.org/about/strategic-plan-2022-2027) · [Tuition Refund Plan pamphlet 2026-2027](https://charlotteprep.org/uploads/files/Admissions/Tuition-Assistance/trp_20pamphlet_202026-2027.pdf) · archived tuition pages via the Wayback Machine (2015 to 2024) · IRS Form 990 filings, EIN 45-2588411 (FY2018–FY2025) · [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/452588411) — retrieved 19 Oct 2026 · [Summer Camp 2027](https://charlotteprep.org/community/summer-camp) — retrieved 22 Dec 2026',
}

// SouthLake Christian Academy (Huntersville, NC; JK–12). Transcribed from
// source-material/financial-aid-tuition/southlake-christian/SouthLake Christian
// Academy - Financial Aid & Tuition - Deep Dive Report.md (pages F1–F13, read
// 2026-12-27 in Claude in Chrome; the site answers a scripted fetch with 403).
// Official sources only. ONE year of rates is on the live site, so there is no
// prior-year bar and no tuition-history card. Three things the school states
// two ways are printed as it states them, each with a question: the bus (the
// tuition page's "$0-$1,100" against the Transportation page's $1,200 round
// trip), the aid deadline (January 20, 2027 on the aid page; August 1 in the
// handbook) and the share on aid (nearly 10% of students receiving it in
// 2025–26; about 20% of families qualifying, on average; and a third figure,
// 14% of students in 2025–26, on the Upper School Quick Facts sheet). A "$a–$b" range
// reverses in the right-to-left locales, so ranges are written "$a to $b".
// The Academic Development Center's 2026–27 fee schedule (the "2026-27 FEES"
// link on its page) supplies that row's range only; its programs and their
// individual prices belong to the Learning Support follow-up.
const SOUTHLAKE_CHRISTIAN: FinancialAidReport = {
  title: 'Tuition & Financial Aid — Deep Dive Report',
  meta: '2026–27 school year · figures as of 27 Dec 2026',
  framing: [
    {
      icon: 'info',
      title: 'Unpublished ≠ deficient.',
      body: '"Not published" only means the school has not posted the answer. It is never a judgment that the aid program is small or unwelcoming.',
    },
    {
      icon: 'clock',
      title: 'Published ≠ current.',
      body: 'Tuition and payment terms are for 2026–27. The school says it shares the next year’s tuition in January. The aid dates are for the 2027–28 school year.',
    },
    {
      icon: 'book',
      title: 'K–12 aid only.',
      body: 'Tuition assistance while enrolled — not college aid. Not financial advice.',
    },
  ],
  sections: [
    {
      id: 'fa-tuition',
      navTitle: 'Tuition by Band',
      title: 'Tuition by Grade Level',
      confidence: 92,
      figureCaption: 'Published tuition by grade band, 2026–27',
      bands: [
        { label: 'Junior Kindergarten', amount: 11900, serves: 'tk' },
        { label: 'Kindergarten', amount: 13800, serves: 'k' },
        { label: 'Grades 1–4', amount: 15000 },
        { label: 'Grades 5–6', amount: 15750, serves: 'grade5' },
        { label: 'Grades 7–8', amount: 16500 },
        { label: 'Grades 9–12', amount: 17900 },
      ],
      figureNote:
        'Six bands run from junior kindergarten through grade 12, a $6,000 spread. The Middle School is grades 5–8, so it crosses two bands: grades 5–6 and grades 7–8.',
      figureNote2:
        'The school says tuition does not cover uniforms, lunch, bus transportation, after-school care, athletic team fees, certain school supplies or trips.',
      source:
        'southlakechristian.org — [Tuition and Fees](https://www.southlakechristian.org/admissions/tuition-fees) (2026-2027 table); [2026-27 Tuition Schedule & Financial Contract](https://www.southlakechristian.org/fs/resource-manager/view/4a3f37b3-23f8-46a8-933c-0e12c94638ac) (PDF), retrieved 27 Dec 2026',
    },
    {
      id: 'fa-beyond',
      navTitle: 'Fees & Added Costs',
      title: 'Fees and Additional Costs',
      confidence: 78,
      componentsTitle: 'What sits outside tuition',
      components: [
        { label: 'Application fee · $100, not refundable', status: 'priced' },
        { label: 'Enrollment fee, new student · $500, not refundable', status: 'priced' },
        { label: 'Enrollment fee, returning student · $500, then $600, then $700', status: 'priced' },
        { label: 'Bus · $1,200 round trip, $900 one way or $20 a day', status: 'priced' },
        { label: 'After School Care (JK–6) · $10 an hour or $20 a day', status: 'priced' },
        { label: 'Lunch · $0 to $8.00 a day', status: 'range' },
        { label: 'School events · $5 to $75 each', status: 'range' },
        { label: 'Academic Development Center · $2,700 to $5,800 in 2026–27, by program', status: 'range' },
        { label: 'Returned payment · $35', status: 'priced' },
        { label: 'Tutoring · based on needs', status: 'unpriced' },
        { label: 'Uniforms (required) · Lands’ End, the school store or the uniform exchange', status: 'unpriced' },
        { label: 'School supplies · vary by grade', status: 'unpriced' },
        { label: 'Middle and Upper School athletics · team fees and accessories', status: 'unpriced' },
        { label: 'Trips · by destination', status: 'unpriced' },
        { label: 'Summer camps · priced per camp', status: 'unpriced' },
        { label: 'FACTS aid application · a small fee', status: 'unpriced' },
      ],
      componentsNote:
        'The school’s tuition page lists these costs and gives a range for some. The bus fares are from its Transportation page, and the after-school rates are from its 2026–27 New Family Guide. The Academic Development Center’s range is from that center’s own 2026–27 fee schedule. Optional trips for competitions are extra.',
      boxes: [
        {
          title: 'Two figures for the bus',
          body: 'The tuition page lists Bus Service at $0 to $1,100. The Transportation page gives 2026–27 fares of **$1,200** for a round trip and **$900** one way. Daily riders pay $20 a day, after a $200 deposit. Ask the Business Office which figure applies to your family.',
        },
        {
          title: 'The returning-family fee rises in the spring',
          body: 'A returning family pays **$500** at first, then $600, then **$700 from April 1**. The tuition page raises it to $600 on March 1, and the tuition contract says March 16. If the fee is not paid by March 2, the school may cancel a child’s continuous enrollment and offer the seat to a wait-listed student.',
        },
        {
          title: 'After-school care has a second figure too',
          body: 'The tuition page lists the After School Program at $0 to $420 and does not say what period that covers. The care program’s own page prices it by enrollment plan, on a form in the Family Portal.',
        },
      ],
      source:
        'southlakechristian.org — [Tuition and Fees](https://www.southlakechristian.org/admissions/tuition-fees) (Estimated Non-Tuition Expenses, fees); [2026-27 Tuition Schedule & Financial Contract](https://www.southlakechristian.org/fs/resource-manager/view/4a3f37b3-23f8-46a8-933c-0e12c94638ac) (PDF); [Transportation](https://www.southlakechristian.org/campus-life/transportation); [2026–27 New Family Guide](https://www.southlakechristian.org/admissions/new-family-guide); [After the Academics](https://www.southlakechristian.org/campus-life/after-the-academics); [Academic Development Center 2026–27 Fee Schedule](https://www.southlakechristian.org/fs/resource-manager/view/ff90c3b5-833c-44dd-a353-eb183c5e77c3) (PDF); [Parent-Student Handbook 2026–2027](https://www.southlakechristian.org/fs/resource-manager/view/65868c0d-58cc-4c11-86c3-aa4a24da8950) (PDF), retrieved 27 Dec 2026',
    },
    {
      id: 'fa-engine',
      navTitle: 'The Aid Engine',
      title: 'Aid Process and Timeline',
      confidence: 80,
      timeline: [
        {
          when: 'Dec 4, 2026',
          detail: 'Financial aid opens for currently enrolled families, for the 2027–28 school year',
        },
        {
          when: 'Prerequisite',
          detail: 'Every family must **apply for the NC Opportunity Scholarship** to be considered for the school’s aid',
          emphasis: true,
        },
        {
          when: 'After applying',
          detail: 'A new family can send an aid application only once its SouthLake Christian application is complete',
        },
        {
          when: 'By Jan 20, 2027',
          detail: 'The school asks for aid applications, through **FACTS**, by this date',
        },
        {
          when: 'Feb 1, 2027',
          detail: 'The state’s Opportunity Scholarship application opens for 2027–28',
        },
        {
          when: 'By Mar 15',
          detail: 'The first round of aid decisions is released. Later applications are reviewed as funds remain',
        },
        {
          when: 'Every year',
          detail: 'A family that received aid before must apply again',
        },
      ],
      boxes: [
        {
          title: 'Platform & scope',
          body: 'Aid is **need-based**. **FACTS** reviews each family’s income and expenses and sends a recommendation to the school’s Financial Aid Committee. The handbook says there is a small fee to apply, paid to FACTS. The largest award a family may receive is **70%**. Awards may shrink as classes fill, and once a grade is full the school gives no more aid for it. Contact: the Business Office, 704-949-2221, businessoffice@southlakechristian.org.',
        },
        {
          tag: 'TWO DEADLINES',
          body: 'The school’s aid page asks for applications by **January 20, 2027**. Its 2026–27 handbook says the deadline to apply and send every document is **August 1**. Ask the Business Office which date applies to you. Either way, the handbook says it helps to apply early.',
        },
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not publish an appeals process or the amount of the FACTS fee.',
        },
      ],
      source:
        'southlakechristian.org — [Scholarships & Financial Aid](https://www.southlakechristian.org/admissions/scholarships-financial-aid); [NC Scholarship Opportunities](https://www.southlakechristian.org/admissions/scholarships-financial-aid/nc-state-scholarships); [Tuition and Fees](https://www.southlakechristian.org/admissions/tuition-fees); [Admissions FAQ](https://www.southlakechristian.org/admissions/frequently-asked-questions); [Parent-Student Handbook 2026–2027](https://www.southlakechristian.org/fs/resource-manager/view/65868c0d-58cc-4c11-86c3-aa4a24da8950) (PDF), retrieved 27 Dec 2026',
    },
    {
      id: 'fa-numbers',
      navTitle: 'Aid in Numbers',
      title: 'What the Numbers Disclose',
      confidence: 35,
      stats: [
        { value: 'nearly 10%', label: 'of students receiving aid, 2025–26' },
        { value: '~20%', label: 'of families qualify for aid, on average' },
        { value: '70%', label: 'the largest award a family may receive' },
        { value: 'No 990', label: 'a religious organization, not required to file' },
      ],
      figureNote:
        'The two shares count different things. The school’s 2025–26 profile says nearly 10% of students were receiving aid that year. Its 2026–27 handbook says about 20% of families qualify, on average. A third document, the Upper School Quick Facts sheet, says 14% of students received financial assistance in 2025–26.',
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'The school does not publish its total aid budget, an average award or a median award.',
        },
        {
          tag: 'NO TAX FILING TO CHECK',
          body: 'When a school files a Form 990, a parent can check its aid totals there. The IRS lists SouthLake Christian Academy as a **religious organization that is not required to file** one (EIN 37-2081154). So there is no filing to check. For aid totals, ask the school.',
        },
      ],
      source:
        'southlakechristian.org — [2025-26 School Profile](https://www.southlakechristian.org/fs/resource-manager/view/ea5adcc7-d366-41d7-bbcb-82b83731c16e) (PDF, linked from [Fast Facts](https://www.southlakechristian.org/about-us/fast-facts)); [Parent-Student Handbook 2026–2027](https://www.southlakechristian.org/fs/resource-manager/view/65868c0d-58cc-4c11-86c3-aa4a24da8950) (PDF); [Upper School Quick Facts](https://www.southlakechristian.org/fs/resource-manager/view/8bf0f52a-c6b9-4a7d-854c-47503468bd19) (PDF); projects.propublica.org — [Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/372081154), EIN 37-2081154, retrieved 27 Dec 2026',
    },
    {
      id: 'fa-merit',
      navTitle: 'Discounts & State Aid',
      title: 'Merit, Discounts & State Scholarships',
      confidence: 80,
      tag: 'ALL SCHOOL AID IS NEED-BASED',
      plans: [
        {
          figure: '2%',
          label: 'Paid-in-full discount',
          detail: 'Off **tuition only**, when the year’s tuition is paid in full by May 15.',
        },
        {
          figure: '10%',
          label: 'Sibling discount on after-school care',
          detail: 'For all after care programs. The school publishes no sibling discount on tuition.',
        },
        {
          figure: 'NC',
          label: 'Opportunity Scholarship + ESA+',
          detail: 'The school takes part in both state programs. Applying for the Opportunity Scholarship is a **required first step** for the school’s own aid. ESA+ helps families of students with disabilities pay qualified expenses.',
        },
        {
          figure: '$1,700',
          label: 'Federal tax-credit scholarships',
          detail: 'New in 2027. The school says a federal program lets a taxpayer redirect up to $1,700 of federal taxes owed toward K–12 scholarships, or $3,400 for a married couple filing jointly. It says families may be eligible to receive them.',
        },
      ],
      boxes: [
        {
          tag: 'NOT PUBLISHED',
          body: 'The school lists no merit scholarship for enrolled students. It publishes no multi-child, church-member or employee discount on tuition.',
        },
      ],
      source:
        'southlakechristian.org — [Tuition and Fees](https://www.southlakechristian.org/admissions/tuition-fees); [Scholarships & Financial Aid](https://www.southlakechristian.org/admissions/scholarships-financial-aid); [NC Scholarship Opportunities](https://www.southlakechristian.org/admissions/scholarships-financial-aid/nc-state-scholarships); [After the Academics](https://www.southlakechristian.org/campus-life/after-the-academics), retrieved 27 Dec 2026',
    },
    {
      id: 'fa-paying',
      navTitle: 'Paying the Balance',
      title: 'Payment Plans & Contract Terms',
      confidence: 90,
      plans: [
        {
          figure: '1×',
          label: 'One payment',
          detail: 'Billed in April and paid in full by **May 15**, with **2% off tuition**. For 2026–27 that date was May 15, 2026.',
        },
        {
          figure: '2×',
          label: 'Two payments',
          detail: 'Half is due by **June** and half by **December**.',
        },
        {
          figure: '12×',
          label: 'Twelve payments',
          detail: 'Automatic monthly payments through FACTS, from **June through May**.',
        },
        {
          figure: 'Apr 1',
          label: 'Commitment date',
          detail: 'From April 1 a family owes tuition even if the child leaves. The share owed starts at **20%** and rises 10 points on the first of each month. It reaches **100% on December 1**, and there is no adjustment after that.',
        },
      ],
      boxes: [
        {
          title: 'Late accounts',
          body: 'When an account is behind, the school suspends re-enrollment, report cards and transcripts. It may block FACTS access after 60 days and remove a student from class after 90 days. All tuition owed is due in full when a family gives notice of withdrawal. A returned check or payment costs $35.',
        },
        {
          title: 'Enrollment fees stand apart',
          body: 'The tuition contract says enrollment fees must be paid in full and cannot be rolled into a payment plan. The tuition page says qualifying families may pay them in installments. Ask the Business Office which applies to you.',
        },
      ],
      source:
        'southlakechristian.org — [Tuition and Fees](https://www.southlakechristian.org/admissions/tuition-fees) (FACTS Payment Plans); [2026-27 Tuition Schedule & Financial Contract](https://www.southlakechristian.org/fs/resource-manager/view/4a3f37b3-23f8-46a8-933c-0e12c94638ac) (PDF), retrieved 27 Dec 2026',
    },
    {
      id: 'fa-trend',
      navTitle: 'Trend & Questions',
      title: 'The Trend, and What to Ask',
      confidence: 45,
      stats: [
        { value: '$17,900', label: 'top band, grades 9–12' },
        { value: '1 yr', label: 'of published rates (2026–27)' },
        { value: 'January', label: 'when the school shares the next year’s tuition' },
      ],
      questionsTitle: 'Questions to ask the school',
      questions: [
        'What will 2027–28 tuition and the enrollment fee be?',
        'The Quick Facts sheet lists $17,900 under 2025–26, the same as this year’s rate for grades 9–12. Was that last year’s rate, and did tuition rise this year?',
        'Is the aid deadline for a new family January 20, 2027, or August 1?',
        'What share of students receive aid, and what is the average award?',
        'Is the 70% ceiling a share of tuition, and does a state Opportunity Scholarship count toward it?',
        'Is the bus $1,200 for a round trip, as the Transportation page says, or up to $1,100, as the tuition page says?',
        'What do the after-school enrollment plans cost, and what period does the $0 to $420 on the tuition page cover?',
        'May a family pay the enrollment fee in installments?',
        'Is there an appeals process if our finances change during the year?',
      ],
      source: 'Synthesis of the sources cited on the sections above',
    },
  ],
  sources:
    'southlakechristian.org — [Tuition and Fees](https://www.southlakechristian.org/admissions/tuition-fees) · [2026-27 Tuition Schedule & Financial Contract](https://www.southlakechristian.org/fs/resource-manager/view/4a3f37b3-23f8-46a8-933c-0e12c94638ac) (PDF) · [Scholarships & Financial Aid](https://www.southlakechristian.org/admissions/scholarships-financial-aid) · [NC Scholarship Opportunities](https://www.southlakechristian.org/admissions/scholarships-financial-aid/nc-state-scholarships) · [Admissions FAQ](https://www.southlakechristian.org/admissions/frequently-asked-questions) · [Parent-Student Handbook 2026–2027](https://www.southlakechristian.org/fs/resource-manager/view/65868c0d-58cc-4c11-86c3-aa4a24da8950) (PDF) · [2025-26 School Profile](https://www.southlakechristian.org/fs/resource-manager/view/ea5adcc7-d366-41d7-bbcb-82b83731c16e) (PDF) · [Transportation](https://www.southlakechristian.org/campus-life/transportation) · [2026–27 New Family Guide](https://www.southlakechristian.org/admissions/new-family-guide) · [After the Academics](https://www.southlakechristian.org/campus-life/after-the-academics) · [Upper School Quick Facts](https://www.southlakechristian.org/fs/resource-manager/view/8bf0f52a-c6b9-4a7d-854c-47503468bd19) (PDF) · [Academic Development Center 2026–27 Fee Schedule](https://www.southlakechristian.org/fs/resource-manager/view/ff90c3b5-833c-44dd-a353-eb183c5e77c3) (PDF) · [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/372081154) (EIN 37-2081154) — retrieved 27 Dec 2026',
}

const REPORTS: Record<string, FinancialAidReport> = {
  'charlotte-catholic': CHARLOTTE_CATHOLIC,
  'charlotte-country-day': COUNTRY_DAY,
  cannon: CANNON,
  'charlotte-christian': CHARLOTTE_CHRISTIAN,
  'covenant-day': COVENANT_DAY,
  'davidson-day': DAVIDSON_DAY,
  'charlotte-latin': CHARLOTTE_LATIN,
  'providence-day': PROVIDENCE_DAY,
  'carmel-christian': CARMEL_CHRISTIAN,
  'hickory-grove-christian': HICKORY_GROVE_CHRISTIAN,
  'gaston-day': GASTON_DAY,
  'trinity-episcopal': TRINITY_EPISCOPAL,
  'charlotte-prep': CHARLOTTE_PREP,
  'southlake-christian': SOUTHLAKE_CHRISTIAN,
}

/* ---------------------------------------------------------- translations -- */

/*
 * DEFERRED behind a function — `import.meta.glob` cannot be parsed by plain
 * Node, and the build-time checkers import this module directly. At module
 * scope it makes check_translations.mjs report an empty topic. See
 * courseOfferings.ts for the same treatment and the reasoning.
 */
function overlayFiles() {
  return import.meta.glob<OverlayFile>('./overlays/financial-aid-report.*.json', {
    import: 'default',
  })
}

/** Warms the overlay for a locale; resolves once the index is ready. */
export async function loadFinancialAidReportOverlay(lang: string): Promise<void> {
  if (hasOverlay('financial-aid-report', lang)) return
  const load = overlayFiles()?.[`./overlays/financial-aid-report.${lang}.json`]
  if (!load) {
    setOverlayIndex('financial-aid-report', lang, undefined)
    return
  }
  try {
    setOverlayIndex('financial-aid-report', lang, indexOverlay(await load()))
  } catch {
    // A missing or malformed overlay must not break the page: English stands in.
    setOverlayIndex('financial-aid-report', lang, undefined)
  }
}

/**
 * The structured deep-dive for a school, or undefined to fall back to prose.
 *
 * With no overlay for `lang` this returns the English object BY REFERENCE (see
 * the identity requirement in src/lib/localizeData.ts).
 */
export function financialAidReport(
  schoolSlug: string,
  lang = 'en',
): FinancialAidReport | undefined {
  const en = REPORTS[schoolSlug]
  if (!en || lang === 'en') return en
  return localized(en, overlayIndex('financial-aid-report', lang), schoolSlug)
}
