// Quantitative "value" metrics for the Compare view — hand-maintained, NOT produced
// by the ingest pipeline. Coverage metrics (from metrics.ts) answer "did we research
// this?" with ✓ / N/A; value metrics answer "what is the number?" with an actual value
// per school (or null = N/A when unknown / not applicable).
//
// Keep values as short display strings. `null` renders as N/A. `note` shows as small
// print under the row label (definition, time window, source caveat).
//
// Coded cells (fraction, floor, ratio, range, magnitude, phrase) get a `quals`
// tooltip; run `npm run check:quals` after editing (also fires as a local hook).

import {
  localized,
  indexOverlay,
  setOverlayIndex,
  overlayIndex,
  hasOverlay,
  type OverlayFile,
} from '../lib/localizeData.ts'

/**
 * Per-cell provenance shown in a top-layer popover (see components/CellQual.tsx).
 * Only cells needing a caveat carry one — a plain exact count has no entry, and
 * the absence of the marker is itself the signal.
 */
export type CellQual = {
  /**
   * Short uppercase kicker key — one of the `compare.qual.*` locale keys.
   * `school` ("What the school says") restates the school's own page; the
   * Admissions rows use it on every cell (plan `admissionscompare`).
   */
  kind: 'minimum' | 'range' | 'official' | 'scope' | 'school'
  /** At most two sentences. Reader-facing prose, not maintainer shorthand. */
  text: string
}

/**
 * A school division a Compare row can need (`needsDivisions` below). Defined
 * here, not in lib/manifest.ts, so this module still loads under plain Node.
 */
export type Division = 'lower' | 'middle' | 'upper' | 'tk'
// `tk` is the year before kindergarten (TK, JK or Pre-K; plan `admissionscompare`).
// A school lacks it when it has no lower grades or `hasTk: false` in brands.ts.

export type ValueMetric = {
  topic: string // topic slug
  key: string
  label: string
  note?: string
  values: Record<string, string | null> // school slug -> display value | null (N/A)
  /**
   * Optional second display line, shown under the value in a smaller, quieter
   * face. For a cost row this is the same money in the other billing period —
   * the row leads with a monthly figure and restates it annualized beneath, so
   * the column scans in one unit without hiding the school's own published one.
   *
   * Like `values`, these are display strings and go through `localizeMoneyText()`
   * at render. A cell with no entry simply renders one line.
   */
  subs?: Record<string, string>
  /**
   * Optional per-school basis line on the SCHOOL-PAGE stat tile only, under the
   * value: what the figure buys, where the value alone cannot say it (Latin's
   * ≈$930/mo is derived from a semester price for one tier). Compare never shows
   * it — its cells carry the same facts in the qual tooltip. A tile with no entry
   * renders exactly as before. Prose, through `localizeMoneyText()` at render
   * (plan consistency3, LAT-13).
   */
  tileBasis?: Record<string, string>
  /**
   * Suppress the leader highlight on this row.
   *
   * Compare tints `Math.max` as the standout, which is right for a row where
   * more is better (courses catalogued, acceptances) and WRONG for a cost row,
   * where it would mark the most expensive school as the winner. Set this on any
   * metric whose highest value is not its best value.
   */
  noLead?: boolean
  /**
   * Tint the LOWEST value as the leader instead of the highest.
   *
   * For a row where less is better — seniors per counselor, where the note
   * itself says "a lower ratio means more counselor time per student". Ignored
   * when `noLead` is set, since that suppresses the tint entirely.
   */
  lowerIsBetter?: boolean
  /**
   * Render this row's coloured values at a smaller size than a figure.
   *
   * For a row whose values are PHRASES ('Middle School', 'Global Studies
   * Diploma Distinction') rather than numbers. At the figure size a phrase
   * carries far more ink than a '7' and reads as a larger font. Display only;
   * the leader tint and every checker are unaffected.
   */
  textValues?: boolean
  /**
   * How this row's display strings become the numbers the leader tint ranks.
   * Omitted means the default: read the leading number off the string.
   *
   * `'span'` is for a clock RANGE ("7:00 AM–6:00 PM"), where the thing worth
   * ranking is the DURATION and neither end of the printed value is it. The
   * default reading is not merely imprecise here, it inverts the order — it
   * strips the punctuation and parses the digit soup "800500", so the narrowest
   * span (Charlotte Christian's nine hours) outranks the widest (Providence
   * Day's eleven) purely because its drop-off hour starts with an 8.
   *
   * `'sum'` is for a COMPOUND count ("23 AP + 18 IB"), where the row asks for a
   * total and the default reading concatenates instead — "23 AP + 18 IB" parses
   * as 2318, beating every school that publishes one plain number.
   *
   * `'fraction'` is for "43 / 68", ranked as the real quotient. The default
   * reading (4368) happens to order these rows correctly ONLY while every
   * denominator in the row is identical, which is luck rather than logic.
   *
   * `'range-width'` is for a numeric range ("4–18", "~45–50"), ranked on how
   * WIDE it is. The default concatenates the ends into 418 / 4550.
   *
   * `'range-start'` is for a range ranked on where it BEGINS — an arts program
   * running from age 2 starts earlier than one starting at TK, and lower wins.
   *
   * `'range-mid'` is for a single imprecise COUNT written as a range ("~45–50"),
   * ranked on its midpoint so it competes against the plain numbers beside it
   * instead of concatenating into 4550.
   *
   * `'included'` ranks a service row by WHO PAYS (plan `lscompare`, user
   * 2026-12-07): `Included` and `None listed` rank 1, `Extra fee` and `Yes`
   * rank 0, and every other value (`Referred out`, `Family provides`,
   * `Not stated`, `Not offered`) is unranked. So only a row that mixes the two
   * tints, and it tints the cells where the service comes with tuition. It
   * shows cost, not program quality.
   *
   * All of these rank on the English source, never the rendered cell — see
   * `englishValueOf` for why.
   */
  compareAs?: 'span' | 'sum' | 'fraction' | 'range-width' | 'range-start' | 'range-mid' | 'included'
  /**
   * The sub-heading this row sits under on Compare (plan `lscompare`). A row
   * with no group sits under Key stats, so every topic whose rows carry none
   * renders exactly one Key stats heading, as before. A new heading starts
   * wherever the group changes. A topic whose first value row has no group
   * opens on Key stats; a topic whose first row HAS a group opens on that
   * group's heading instead, with no Key stats heading (Admissions opens on
   * Key dates, plan `admissionscompare`). The label is chrome
   * (`compare.groups.*`), never data.
   */
  group?:
    | 'academicSupport'
    | 'testingEvaluation'
    | 'therapy'
    | 'wellnessHealth'
    | 'keyDates'
    | 'applyCosts'
    | 'admTesting'
    | 'visitReferences'
    | 'priority'
  /** Optional per-school provenance. Only cells needing a caveat appear here. */
  quals?: Record<string, CellQual>
  /**
   * Stacked test-score lines (SAT / ACT rows): each school's published median, average
   * and middle-50% range, rendered as labelled lines with `subs` (the class) beneath.
   * `values[slug]` mirrors the first non-null line (median → mean → mid50) so the
   * floor, schema doc and N/A logic read the row like any other; check:scores enforces it.
   * A null line renders a dash. Figures are copied verbatim from the school's card.
   */
  scores?: Record<string, { median: string | null; mean: string | null; mid50: string | null }>
  /**
   * Keep this row off the school-page stat-tile strip (SchoolDetail.tsx) and
   * show it on Compare only. For a row whose figures the school page already
   * presents in a structured card, where a tile would repeat them directly
   * above that card. First user: the six Top 6 NC admit-rate rows, which
   * restate the ncAdmissions card.
   */
  compareOnly?: boolean
  /**
   * A hover/focus tip on the Compare row header, composed at render time from
   * chrome strings plus live data rather than stored here as prose. `ncAdmit`:
   * names the university and the term, read from the selected schools'
   * `ncAdmissions.latestTerm` — the same field the school-page card captions
   * its ledger with — so a dashboard refresh moves the tip's year with the card.
   * `cup`: explains the Wells Fargo Cup, reusing the Cup card's own strings,
   * because Compare is the only place the term appears for a school with no card.
   */
  rowTip?: 'ncAdmit' | 'cup'
  /**
   * The school divisions this row needs (plan `k8compare`, user 2026-12-06).
   * A school that lacks one (`missingDivisions` in lib/manifest.ts: a PreK-8
   * school has no `upper`, Charlotte Catholic no `lower` or `middle`) has a
   * `null` cell with no sub-line and no qual, and Compare renders it "Ends at
   * grade 8" or "Starts at grade 9", never N/A: N/A means research not done
   * yet. A school with no TK/JK grade lacks `tk` and renders "No TK". The six
   * tuition rows (`check:tuition`) and the Admissions rows (`check:admrows`)
   * carry it, and those gates assert the lists.
   */
  needsDivisions?: Division[]
}

/**
 * The acceptance-list window behind every selectivity-bucket cell, shown as the
 * cell's second line so a reader sees what span each fraction counts. Mirrors
 * each school's `outcomes.collegesTitle` in src/data/collegeSupportPrograms/ —
 * check:buckets fails if the two disagree. Carmel Christian publishes no years.
 */
const ACCEPTANCE_WINDOWS: Record<string, string> = {
  cannon: '(2022–2026)',
  'carmel-christian': '(years not published)',
  'charlotte-catholic': '(2023–2026)',
  'charlotte-christian': '(2023–2026)',
  'charlotte-country-day': '(2023–2026)',
  'charlotte-latin': '(2023–2026)',
  'covenant-day': '(2023–2026)',
  'davidson-day': '(2021–2026)',
  'gaston-day': '(2019–2025)',
  'hickory-grove-christian': '(2023 + 2025–2026)',
  'providence-day': '(2023–2026)',
  'southlake-christian': '(years not published)',
}

/** One shared tooltip for every school on the `seniors-committed` row — identical strings share one translation unit. */
const SENIORS_QUAL =
  'Public commitments by the current senior class, counted at any level and verbal until signed. The count grows through the spring signing period, and not every school publishes a full signing list, so the real count may be higher. Names are on the school’s College Pipeline card.'

export const VALUE_METRICS: ValueMetric[] = [
  // =========================== Course Offerings ============================
  // Transcribed from each school's OWN published curriculum guide (see
  // source-material/course-offerings/<school>/). Guide vintages differ by
  // school — Cannon, Charlotte Christian, Davidson Day and Providence Day
  // publish 2026-27; Country Day publishes 2025-26; Charlotte Latin publishes
  // an undated live course list. Where a school's own documents disagree, the
  // per-school research file records the discrepancy and which figure was used.
  {
    topic: 'course-offerings',
    key: 'us-courses',
    label: 'Upper School courses catalogued',
    note: 'Distinct Upper School course entries in the school’s own current curriculum guide. Counting conventions differ — Country Day’s index bundles language levels onto one line, so its true course count is higher than the line count shown.',
    values: {
      cannon: '104', // counted from the 11 course-offering sections of the 2026-27 catalog
      'charlotte-christian': '143', // per-level count from the full 2026-27 guide: 129 listed rows + 5 French + 3 Latin + 5 Spanish levels + Yearbook Honors (plan consistency CC-4)
      'charlotte-catholic': '199', // counted from the 2026-2027 Curriculum Guide by course HEADER — 196 coded headers + 3 CPCC dual-enrollment (Academic Skills 508/509 and AP Micro & Macro 953/954 are one header each); prior-year guide had 183
      'charlotte-country-day': '117', // line-by-line count of the Total Index of Courses by Department (p.8), re-read 2026-11-20; 119 had counted two sub-headings
      'charlotte-latin': '122', // 136 live posts on the Upper School course-offerings page minus 14 department intros (re-counted 2026-11-20)
      'covenant-day': '89', // level-qualified entries: 86 on the 9 /academics/high-school tiles + 3 only in the Aug 2026 profile (plan consistency4, COV-T4)
      'carmel-christian': '90', // the 2027-28 HS Course Description Guide, 9 depts, one entry per level = 90 rows; 67 distinct titles, 16 AP (plan carmelrefresh)
      'davidson-day': '86', // 86 catalog courses (recounted 2026-11-20, plan consistency DD-2); 66 on the 2026-27 offerings grid
      'hickory-grove-christian': '112', // real courses in the 2026-2027 Course Selection Catalog; 117 distinct title strings, 5 of them spelling variants
      'gaston-day': '46', // counted from the Academic Profile 2025-2026 curriculum table — the school publishes no separate course catalog
      'providence-day': '172', // 2026-27 Course of Study, one entry per level; F/G/S levels once per language (school's World Language tally of 38); 153 rows rendered
      'southlake-christian': '91', // counted row by row from the 2026-2027 Courses Offered sheet, one entry per level ("CP or H" = 2); 12 subject rows; Quick Facts says "over 90 classes"
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'Counted by course entry from the 2026-2027 Curriculum Guide: 196 coded entries plus 3 CPCC dual-enrollment entries. An entry listed under two codes (Academic Skills, 508 and 509; AP Microeconomics & Macroeconomics, 953/954) counts once, while the two AP English 12 courses carry their own codes (243, 244) and count as the two entries they are; the prior-year guide listed 183.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Counted from the full 2026–27 curriculum guide, one entry per course level, as Covenant Day and Hickory Grove are counted. The school page lists 129, with the French, Latin and Spanish sequences and Yearbook each on one row.',
      },
      'covenant-day': {
        kind: 'scope',
        text: '89 entries: 86 on the nine department tiles of the school’s High School academics page, plus three that only its 2026–27 profile lists. A title offered at CP, Honors and AP counts once per level, matching how the other schools’ catalogs list courses. The profile’s own course matrix shows 79.',
      },
      'davidson-day': {
        kind: 'scope',
        text: '86 courses in the 2026–27 catalog; the catalog’s own offerings grid on p. 70 shows 66.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Counted from the 2026–27 Course of Study, one entry per course level; French, German and Spanish levels count once per language, matching the school’s own World Language tally of 38.',
      },
      'carmel-christian': {
        kind: 'scope',
        text: 'Counted from the 2027–28 high school Course Description Guide, one entry per course level, as Covenant Day and Hickory Grove are counted. A subject taught at Pathways, Standard and Honors counts three times, so the 90 entries come from 67 distinct titles.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Counted from the school’s own 92-page 2026-2027 Course Selection Catalog. A subject taught at College Preparatory, Honors and AP counts once per level, matching how the catalog lists them and how the other schools here are counted. The catalog holds 177 course records and 117 titles. Its Comprehensive List of Electives repeats courses from their home departments, five of them spelled a little differently. We count each course once, for 112.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Counted from the school’s 2026–27 Courses Offered sheet, one entry per course level. A subject offered at College Prep and Honors counts twice, and a sequence the sheet prints on one line, such as Chapel Band I–IV, counts once.',
      },
    },
  },
  {
    topic: 'course-offerings',
    key: 'advanced-courses',
    label: 'AP / advanced courses',
    note: 'The school’s own count of college-level courses. Country Day offers both AP and the IB Diploma; Cannon adds 13 faculty-designed Advanced Topics courses carrying the same weight as an AP.',
    // Compound values ("23 AP + 18 IB") are TOTALLED, since the row asks how
    // many college-level courses a school offers and the note already explains
    // that AT and IB sit alongside AP. The default reading concatenated them,
    // so 2318 and 1413 outranked every school publishing one plain number.
    compareAs: 'sum',
    values: {
      cannon: '14 AP + 13 AT', // 2026-27 catalog count; the 2026-27 profile gives the same 27 split 15 AP + 12 AT
      'charlotte-christian': '21 AP', // the guide's 21-line AP roster. The admissions FAQ's “21 … AP and college-level courses” is the profile's 20 AP + Calculus III, and Mission & History's “22” is this roster + Calculus III (re-read 2026-12-16)
      'charlotte-catholic': '26 AP', // 26 AP + 43 Honors + 18 Advanced = 87 advanced entries, counted from the 2026-2027 guide; AP entry is competitive and requires a per-course application
      'charlotte-country-day': '23 AP + 18 IB', // plus the IB core (Theory of Knowledge, Extended Essay, CAS)
      'charlotte-latin': '24 AP subjects', // the 2026–27 Upper School Profile; the course-offerings page lists 23 AP courses
      'covenant-day': '17 AP', // AP-tagged courses on the /academics/high-school department tiles; the 2026-27 Profile matrix listed 15
      'carmel-christian': '16 AP', // 16 AP courses in the 2027-28 guide, the landing page and the 2026-27 profile all say 16
      'davidson-day': '26 AP', // the catalog's explicit AP list (p.11)
      'hickory-grove-christian': '17 AP', // the 2026-2027 catalog's Advanced Placement section, counted title by title
      'gaston-day': '10 AP', // counted from the profile's own course table; PSR says 9 and omits Chemistry, which the profile marks (H)(AP)
      'providence-day': '30 AP', // 30 AP headings in the 2026-27 Upper School Course of Study (adds AP Business with Personal Finance and AP German)
      'southlake-christian': '14 AP', // the 14 the Upper School page and the 2025-26 profile name; the page says 15; the 2026-27 sheet shows 13 (no AP Calculus AB)
    },
    // A school-page tile has no tooltip, and SouthLake's course card says 13.
    tileBasis: {
      'southlake-christian': 'named by the school; its 2026–27 course list shows 13',
    },
    quals: {
      'charlotte-christian': {
        kind: 'scope',
        text: 'The curriculum guide’s AP list has 21 courses. The 2026–27 profile lists 20 AP courses plus Calculus III (college level), and the guide also describes AP Spanish Literature, which its AP list leaves out.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'The cell shows the 26 AP courses; the guide also lists 43 Honors and 18 Advanced courses, 87 advanced entries in total. AP is not open enrollment here — students submit an application for each AP course.',
      },
      cannon: {
        kind: 'scope',
        text: 'From the 2026–27 catalog. The 2026–27 School Profile gives the same total of 27 but splits it 15 AP + 12 AT. In the profile the business course is an AP, and AT: Design Thinking for Entrepreneurship takes the place of AT: English Seminar and Inquiry. AT: English Language and Composition appears there as “American Language and Composition”. The AT courses carry the same weight as an AP.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Offers both AP and the full IB Diploma. Beyond the 18 IB courses sit the IB core — Theory of Knowledge, the Extended Essay, and CAS. The 23 AP count is from the 2025–26 guide; the 2026–27 profile counts 26.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: '24 is the school’s figure in its 2026–27 profile; the course-offerings page lists 23 AP courses.',
      },
      'covenant-day': {
        kind: 'scope',
        text: '17 AP courses on the school’s own High School academics page, which lists AP Calculus BC and AP French that the 2026–27 Profile course matrix (15) omits. Both carry the school’s note that the offering may be impacted by student enrollment, so the catalog flexes year to year — earlier editions ran up to 18.',
      },
      'providence-day': {
        kind: 'scope',
        // VERIFY (dev note, 2026-12-03): the rebuilt site's own tiles disagree —
        // "30+" (/academics), "31" (/academics/upper-school), "29" (electives page);
        // the department tallies sum to 30, as does the Course of Study.
        text: '30 AP courses are described in the 2026–27 catalog. You may also see 29, 30+ or 31 on the school’s web pages.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The 17 courses named in the Advanced Placement section of the school’s 2026-2027 Course Selection Catalog, which includes the full AP Capstone track (AP Seminar and AP Research). All AP students are required to sit the exam, and AP Biology, Calculus and Chemistry additionally require an 80 or higher in the first-semester prerequisite. The 2026–27 school profile names 13 AP courses, so which ones run varies from year to year.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The Upper School page says the school offers 15 AP courses and names 14, the same 14 its 2025–26 profile lists. The 2026–27 course list shows 13, without AP Calculus AB.',
      },
    },
  },
  {
    topic: 'course-offerings',
    key: 'us-departments',
    label: 'Upper School departments',
    note: 'Academic departments in the Upper School catalog. Cannon has no standalone computer-science department — CS sits inside Innovation & Enterprise.',
    values: {
      cannon: '8', // English, Arts, Math, Science, Social Studies, World Languages, Innovation/Enterprise, PE
      'charlotte-christian': '11', // counting Fine Arts as one department with four sub-areas
      'charlotte-catholic': '11', // the guide's 12 TOC sections minus Dual Enrollment (3 CPCC courses, taken asynchronously for college credit). Site nav lists 10, folding Options/Pathways into student services
      'charlotte-country-day': '9', // 7 core academic plus Non-Departmental and Physical Education
      'charlotte-latin': '13', // department headings on the course-offerings page
      'covenant-day': '9', // the 9 department tiles on /academics/high-school, incl. Restoration & Sustainability and Other
      'carmel-christian': '9', // Bible, English, Math, Science, Social Studies, World Lang, Health & Fitness, Arts, Electives
      'davidson-day': '9', // per the catalog contents (pp. 4-6)
      'hickory-grove-christian': '12', // 2026-2027 catalog: Bible, English, Math, Science, Social Studies, Foreign Language, Visual Arts, Performing Arts, Student Media, Technology, PE, Electives. Was 8, derived from graduation-requirement subject areas before the catalog was located.
      'gaston-day': '8', // English, Math, Science, Social Studies, World Language, Fine Arts, PE/Health, General Electives
      'providence-day': '11', // catalog sections, incl. both IDEAS@PDS strands
      'southlake-christian': '12', // the 2026-27 sheet's own subject rows: Bible, English, Writing / Math Foundations, History, Math, Science, World Language, Health / PE, Electives, Performing Arts, Visual Arts, Arts Appreciation
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'The curriculum guide\'s table of contents lists 12 sections, but Dual Enrollment is three courses taken through Central Piedmont Community College for college credit rather than a CCHS teaching department. The school\'s own site navigation lists 10, folding Options/Pathways in with student services.',
      },
    },
  },
  // ============================ College Support ============================
  // Extracted from each school's College Support research note (verified against
  // the note text July 2026). null = the school does not publish that figure.
  // SAT / ACT rows: every figure is copied from the school's own card
  // (collegeSupportPrograms/<slug>.ts `scoreTables`), and `values` mirrors the
  // first published line of `scores`. Both are guarded by check:scores.
  {
    topic: 'college-support',
    key: 'sat-scores',
    label: 'SAT total',
    note: 'Each school’s published SAT total for the class named beneath: the median, the average and the middle 50%. A dash means the school does not publish that figure.',
    noLead: true,
    compareOnly: true,
    values: {
      'providence-day': '1288',
      'charlotte-latin': '1308.5',
      'covenant-day': '1263',
      'hickory-grove-christian': '1090',
      cannon: '1290–1410',
      'carmel-christian': '1050–1340',
      'charlotte-catholic': '1070–1320',
      'charlotte-christian': '1120–1320',
      'charlotte-country-day': '1170–1400',
      'gaston-day': '1190–1330',
      'davidson-day': '1179',
      'southlake-christian': '1030–1210', // middle 50%, Class of 2026 (2025-26 profile, which prints it high to low: "1210-1030")
    },
    subs: {
      'providence-day': '(Class of 2026)',
      'charlotte-latin': '(Class of 2026)',
      'covenant-day': '(Class of 2026)',
      'hickory-grove-christian': '(Class of 2026)',
      cannon: '(Class of 2026)',
      'carmel-christian': '(Class of 2026)',
      'charlotte-catholic': '(Class of 2027)',
      'charlotte-christian': '(Class of 2026)',
      'charlotte-country-day': '(Class of 2027)',
      'gaston-day': '(Class of 2025)',
      'davidson-day': '(Class of 2021)',
      'southlake-christian': '(Class of 2026)',
    },
    scores: {
      'providence-day': { median: null, mean: '1288', mid50: '1160–1420' },
      'charlotte-latin': { median: null, mean: '1308.5', mid50: null },
      'covenant-day': { median: null, mean: '1263', mid50: null },
      'hickory-grove-christian': { median: '1090', mean: '1066', mid50: null },
      cannon: { median: null, mean: null, mid50: '1290–1410' },
      'carmel-christian': { median: null, mean: null, mid50: '1050–1340' },
      'charlotte-catholic': { median: null, mean: null, mid50: '1070–1320' },
      'charlotte-christian': { median: null, mean: null, mid50: '1120–1320' },
      'charlotte-country-day': { median: null, mean: null, mid50: '1170–1400' },
      'gaston-day': { median: null, mean: null, mid50: '1190–1330' },
      'davidson-day': { median: null, mean: '1179', mid50: '1060–1230' },
      'southlake-christian': { median: null, mean: null, mid50: '1030–1210' },
    },
    quals: {
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The median was printed mid-year from 20 testers; the average is the school’s final figure for the class, from 45 testers.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Printed in the 2026–27 profile beneath the Class of 2027 GPA table; the school does not say which class this covers or how many students tested.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'From the school’s 2020–21 profile, the last to print test scores: only 12 of 53 seniors had taken the SAT, a sample the school attributes to COVID-19. None of the later profiles includes scores.',
      },
    },
  },
  {
    topic: 'college-support',
    key: 'act-scores',
    label: 'ACT composite',
    note: 'Each school’s published ACT composite for the class named beneath: the median, the average and the middle 50%. A dash means the school does not publish that figure.',
    noLead: true,
    compareOnly: true,
    values: {
      'providence-day': '25',
      'charlotte-latin': '27.2',
      'covenant-day': '26',
      'hickory-grove-christian': '20.5',
      cannon: '25–31',
      'carmel-christian': '18–27',
      'charlotte-catholic': '20–27',
      'charlotte-christian': '21–29',
      'charlotte-country-day': '26–31',
      'gaston-day': '22–28',
      'davidson-day': '23',
      'southlake-christian': '19–28', // middle 50%, Class of 2026 (2025-26 profile, which prints it high to low: "28-19")
    },
    subs: {
      'providence-day': '(Class of 2026)',
      'charlotte-latin': '(Class of 2026)',
      'covenant-day': '(Class of 2026)',
      'hickory-grove-christian': '(Class of 2026)',
      cannon: '(Class of 2026)',
      'carmel-christian': '(Class of 2026)',
      'charlotte-catholic': '(Class of 2027)',
      'charlotte-christian': '(Class of 2026)',
      'charlotte-country-day': '(Class of 2027)',
      'gaston-day': '(Class of 2025)',
      'davidson-day': '(Class of 2021)',
      'southlake-christian': '(Class of 2026)',
    },
    scores: {
      'providence-day': { median: null, mean: '25', mid50: '21–30' },
      'charlotte-latin': { median: null, mean: '27.2', mid50: null },
      'covenant-day': { median: null, mean: '26', mid50: null },
      'hickory-grove-christian': { median: null, mean: '20.5', mid50: null },
      cannon: { median: null, mean: null, mid50: '25–31' },
      'carmel-christian': { median: null, mean: null, mid50: '18–27' },
      'charlotte-catholic': { median: null, mean: null, mid50: '20–27' },
      'charlotte-christian': { median: null, mean: null, mid50: '21–29' },
      'charlotte-country-day': { median: null, mean: null, mid50: '26–31' },
      'gaston-day': { median: null, mean: null, mid50: '22–28' },
      'davidson-day': { median: null, mean: '23', mid50: '18–26' },
      'southlake-christian': { median: null, mean: null, mid50: '19–28' },
    },
    quals: {
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Printed in the 2026–27 profile beneath the Class of 2027 GPA table; the school does not say which class this covers or how many students tested.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'From the school’s 2020–21 profile, the last to print test scores: 43 of 53 seniors took the ACT. None of the later profiles includes scores.',
      },
    },
  },
  {
    topic: 'college-support',
    key: 'ap-performance',
    label: 'AP scoring 3+',
    note: 'Share of AP exams scoring 3 or higher, most recent reported year. Davidson Day does not publish a pass rate. Hickory Grove Christian gives its pass rate with no year or exam count. Gaston Day and Carmel Christian report a share of students, so those two do not compare directly with the per-exam figures. Cannon’s profile labels its figure a share of students but also gives an exam count, so its basis is not certain.',
    values: {
      cannon: '90%', // 90.16% labelled "Students with Scores 3+", May 2026 (446 exams, 195 students); whether it counts students or exams is not stated
      'charlotte-christian': '94%', // 2026: 94% of 435 exams (2026–27 profile; no pass count printed)
      'charlotte-catholic': '94%', // 2026: 94% of 1,184 exams, 22 subjects, 393 students — AP exams are MANDATORY in each AP course, so this is a whole-cohort figure
      'charlotte-country-day': '96%', // 2026 overall 96%, 589 exams (CCD - College Support - School Profile 2026-2027.md)
      'charlotte-latin': '92%', // 2026: 766 of 833 exams (91.96%), 308 students, mean 4.10
      'covenant-day': '96%', // 2026: 96% of 401 exams scored 3+; 5-yr series 84/93/92/96/96
      'carmel-christian': '96%', // May 2026: 96% of 143 AP students scored 3+ on at least one exam (2026-27 profile; plan carmelrefresh)
      'davidson-day': null, // pass rate not published
      'hickory-grove-christian': '84%', // "84% Advanced Placement exam pass rate across all subjects." — home page + /high-school-home, read 2026-12-23; no year, no exam count (College Support - School Profile 2026-2027.md, Re-verification 2026-12-23)
      'gaston-day': '95%', // % of AP students scoring 3+, 2025; all AP students are required to sit the exam. Five-year series: 72/76/86/89/95
      'providence-day': '93%', // May 2026: 93% of 1,282 exams scored 3+ (497 students); AP exams are mandatory (School Profile 2026-2027.md)
      'southlake-christian': '88%', // May 2025: 88% of 188 exams at 3+, 76 students, 14 subjects (2025-26 profile)
    },
    // The exam session each figure covers (a school year where the school
    // reports one), shown under the value.
    subs: {
      cannon: '(2026)',
      'charlotte-christian': '(2026)',
      'charlotte-catholic': '(2026)',
      'charlotte-country-day': '(2026)',
      'charlotte-latin': '(2026)',
      'covenant-day': '(2026)',
      'carmel-christian': '(2026)',
      'gaston-day': '(2025)',
      'providence-day': '(2026)',
      'southlake-christian': '(2025)',
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          '94% of 1,184 AP exams scored 3 or above in 2026 (22 subjects, 393 students); 76% scored 4 or 5. AP exams are mandatory in every AP course at CCHS, so this rate covers every AP student, not only those who choose to test.',
      },
      cannon: { kind: 'scope', text: 'Cannon reports 90.16% as the share of students with scores of 3+ for May 2026. It gives both 195 students and 446 exams, so the figure could be a share of either. A score of 3+ is the level most colleges treat as a passing result.' },
      'covenant-day': { kind: 'scope', text: '96% of AP exams scored 3 or higher in 2026 (179 students took 401 exams; every AP student must sit the exam). A score of 3+ is the level most colleges treat as a passing result.' },
      'charlotte-christian': { kind: 'scope', text: '94% of AP exams scored 3 or higher in 2026 (435 exams, 208 students; the profile gives no pass count). A score of 3+ is the level most colleges treat as a passing result.' },
      'charlotte-latin': { kind: 'scope', text: '92% of 833 AP exams scored 3 or higher in 2026 (308 students; mean score 4.10). Latin requires every AP student to sit the exam. A score of 3+ is the level most colleges treat as a passing result.' },
      'charlotte-country-day': { kind: 'scope', text: '96% of AP exams scored 3 or higher overall in 2026 (589 exams). A score of 3+ is the level most colleges treat as a passing result.' },
      'providence-day': { kind: 'scope', text: '93% of AP exams scored 3 or higher in May 2026, across 1,282 exams. A score of 3+ is the level most colleges treat as a passing result.' },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The school reports an 84% pass rate on AP exams across all subjects. It does not give a year or an exam count, or say which scores it counts as a pass. A score of 3+ is the level most colleges treat as a passing result.',
      },
      'carmel-christian': {
        kind: 'scope',
        text: 'Share of the 143 students who took AP exams in May 2026 who scored 3 or higher on at least one, from the school’s 2026–27 High School Profile. It counts students, not exams.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: '88% of 188 AP exams scored 3 or higher in May 2025 (76 students, 14 subjects). Students in an AP course are expected to take the exam. A score of 3+ is the level most colleges treat as a passing result.',
      },
    },
  },
  {
    topic: 'college-support',
    key: 'ap-top-scores',
    label: 'AP scoring 4 or 5',
    note: 'Share of AP exams scoring 4 or 5, most recent reported year. Only five schools publish it, or a per-subject table it can be counted from.',
    values: {
      cannon: null, // only "Students with Scores 3+" published (2026–27 profile)
      'charlotte-christian': null, // only the 3+ threshold reported, every year
      'charlotte-catholic': '76%', // 2026: "76% of scores were a 4 or 5", of 1,184 exams (School Profile 2026-2027.md)
      'charlotte-country-day': '87%', // 2026 overall 4-or-5, 589 exams (CCD - College Support - School Profile 2026-2027.md)
      'charlotte-latin': '75%', // COUNTED from the profile's per-subject table: (366+259)/833 = 75.03% (School Profile 2026-2027.md)
      'covenant-day': '78%', // 2026: "78% were a 4 or 5", 401 exams (Covenant Day School - College Support - Academic Case.md)
      'carmel-christian': null, // only the share of students with at least one 3+ is published
      'davidson-day': null, // "% of exams scoring 4 or 5: NOT PUBLISHED"
      'hickory-grove-christian': null, // only overlapping student counts (14 earned a 5, 38 a 4 on ≥1 exam) — no per-exam rate
      'gaston-day': null, // only "% of AP students scoring 3+"
      'providence-day': '76%', // May 2026: "76% were 4's or 5's", 1,282 exams (School Profile 2026-2027.md)
      'southlake-christian': null, // only the 3+ rate is published (2025-26 profile): confirmed absent, not a not-found
    },
    subs: {
      'charlotte-catholic': '(2026)',
      'charlotte-country-day': '(2026)',
      'charlotte-latin': '(2026)',
      'covenant-day': '(2026)',
      'providence-day': '(2026)',
    },
    quals: {
      'charlotte-catholic': { kind: 'scope', text: '76% of 1,184 AP exams scored 4 or 5 in 2026. AP exams are mandatory in every AP course at CCHS. A 4 or 5 is the level most selective colleges look for in credit and placement.' },
      'covenant-day': { kind: 'scope', text: '78% of AP exams scored 4 or 5 in 2026 (401 exams; every AP student must sit the exam). A 4 or 5 is the level most selective colleges look for in credit and placement.' },
      'charlotte-country-day': { kind: 'scope', text: '87% of AP exams scored 4 or 5 overall in 2026 (589 exams). A 4 or 5 is the level most selective colleges look for in credit and placement.' },
      'charlotte-latin': { kind: 'scope', text: '75% of 833 AP exams scored 4 or 5 in 2026 — 625 exams, counted from the per-subject results table in the school\'s profile, which prints no 4-or-5 share itself. A 4 or 5 is the level most selective colleges look for in credit and placement.' },
      'providence-day': { kind: 'scope', text: '76% of AP exams scored 4 or 5 in May 2026, across 1,282 exams; every AP student must sit the exam. A 4 or 5 is the level most selective colleges look for in credit and placement.' },
    },
  },
  {
    topic: 'college-support',
    key: 'bucket-ivy',
    label: 'Ivy League',
    note: 'Of the 8 Ivy League universities, how many appear on the school’s published acceptance list. Derived from that list against the 2027 U.S. News tables — not a school-reported figure.',
    // "43 / 68" is a real fraction and ranks as the quotient. The default
    // reading (4368) orders these rows correctly ONLY while every denominator
    // in the row is identical — true today, but luck rather than logic.
    compareAs: 'fraction',
    subs: ACCEPTANCE_WINDOWS,
    values: {
      cannon: '7 / 8', // buckets, collegeSupportPrograms/cannon.ts
      'charlotte-christian': '4 / 8', // buckets, collegeSupportPrograms/charlotte-christian.ts
      'charlotte-catholic': '7 / 8', // Columbia, Cornell, Dartmouth, Harvard, Penn, Princeton, Yale — no Brown. MATRICULATIONS, not acceptances, Classes 2023-2026 (two profile editions merged)
      'charlotte-country-day': '8 / 8', // buckets, collegeSupportPrograms/charlotte-country-day.ts
      'charlotte-latin': '7 / 8', // buckets, collegeSupportPrograms/charlotte-latin.ts
      'covenant-day': '2 / 8', // Dartmouth, Penn — both bold (matriculated) on the 2023-2026 list
      'carmel-christian': '6 / 8', // Brown, Cornell, Dartmouth, Penn, Princeton, Yale — acceptance page + 2026-27 profile, merged (plan carmelrefresh)
      'davidson-day': '3 / 8', // buckets, collegeSupportPrograms/davidson-day.ts
      'hickory-grove-christian': '0 / 8', // no Ivy on the 2023 + 2025–2026 lists
      'gaston-day': '2 / 8', // Yale, Dartmouth — 2019-2025 acceptance list
      'providence-day': '8 / 8', // buckets, collegeSupportPrograms/providence-day.ts
      'southlake-christian': '1 / 8', // Yale, on the undated college list
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          '7 of the 8 Ivy League universities appear on CCHS\'s MATRICULATION list for the Classes of 2023-2026 — where graduates actually enrolled, not where they were admitted. Brown is absent.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'Yale and Dartmouth, scored across the whole 2019–2025 acceptance window rather than a single class. The denominator is the eight Ivy League institutions.',
      },
      cannon: { kind: 'scope', text: '7 of the 8 Ivy League universities appear on Cannon’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-christian': { kind: 'scope', text: '4 of the 8 Ivy League universities appear on Charlotte Christian’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-country-day': { kind: 'scope', text: 'All 8 Ivy League universities appear on Charlotte Country Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-latin': { kind: 'scope', text: '7 of the 8 Ivy League universities appear on Charlotte Latin’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'covenant-day': { kind: 'scope', text: '2 of the 8 Ivy League universities appear on Covenant Day’s published 2023–2026 acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'davidson-day': { kind: 'scope', text: '3 of the 8 Ivy League universities appear on Davidson Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'providence-day': { kind: 'scope', text: '8 of the 8 Ivy League universities appear on Providence Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'carmel-christian': {
        kind: 'scope',
        text: 'Six of the eight Ivy League universities (Brown, Cornell, Dartmouth, Penn, Princeton and Yale) appear on the school’s acceptance lists: its College Acceptances page and its 2026–27 profile.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'None of the 8 Ivy League universities appears on Hickory Grove Christian’s published 2023, 2025 and 2026 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'One of the eight Ivy League universities, Yale, appears on SouthLake Christian’s college list. The list gives no years, so this is not one class’s result.',
      },
    },
  },
  {
    topic: 'college-support',
    key: 'bucket-ivyplus',
    label: '“Ivy Plus”',
    note: 'Of the 17 “Ivy Plus” institutions — the eight Ivies plus Stanford, MIT, Chicago, Duke, Caltech and peers — how many appear on the school’s acceptance list.',
    // "43 / 68" is a real fraction and ranks as the quotient. The default
    // reading (4368) orders these rows correctly ONLY while every denominator
    // in the row is identical — true today, but luck rather than logic.
    compareAs: 'fraction',
    subs: ACCEPTANCE_WINDOWS,
    values: {
      cannon: '16 / 17', // buckets, collegeSupportPrograms/cannon.ts
      'charlotte-christian': '7 / 17', // buckets, collegeSupportPrograms/charlotte-christian.ts
      'charlotte-catholic': '11 / 17', // the 7 Ivies + Duke, Georgetown, Johns Hopkins, Northwestern
      'charlotte-country-day': '17 / 17', // buckets, collegeSupportPrograms/charlotte-country-day.ts
      'charlotte-latin': '14 / 17', // buckets, collegeSupportPrograms/charlotte-latin.ts
      'covenant-day': '3 / 17', // Dartmouth, Penn + Duke, all bold (matriculated)
      'carmel-christian': '8 / 17', // the six Ivies plus Duke and Johns Hopkins
      'davidson-day': '8 / 17', // buckets, collegeSupportPrograms/davidson-day.ts
      'hickory-grove-christian': '0 / 17', // no Ivy Plus on the 2023 + 2025–2026 lists
      'gaston-day': '6 / 17', // adds Stanford, Duke, Johns Hopkins, Georgetown
      'providence-day': '17 / 17', // buckets, collegeSupportPrograms/providence-day.ts
      'southlake-christian': '6 / 17', // Yale + Chicago, Duke, Georgetown, Johns Hopkins, WashU
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'The 7 Ivies plus Duke, Georgetown, Johns Hopkins and Northwestern, from a matriculation list rather than an acceptance list. A matriculation list is structurally smaller, since a student enrolls at exactly one college.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'Six of the seventeen “Ivy Plus” institutions — Yale and Dartmouth plus Stanford, Duke, Johns Hopkins and Georgetown — appear across the 2019–2025 acceptance window rather than in any single class.',
      },
      cannon: { kind: 'scope', text: '16 of the 17 “Ivy Plus” institutions appear on Cannon’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-christian': { kind: 'scope', text: '7 of the 17 “Ivy Plus” institutions appear on Charlotte Christian’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-country-day': { kind: 'scope', text: 'All 17 “Ivy Plus” institutions appear on Charlotte Country Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-latin': { kind: 'scope', text: '14 of the 17 “Ivy Plus” institutions appear on Charlotte Latin’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'covenant-day': { kind: 'scope', text: '3 of the 17 “Ivy Plus” institutions appear on Covenant Day’s published 2023–2026 acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'davidson-day': { kind: 'scope', text: '8 of the 17 “Ivy Plus” institutions appear on Davidson Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'providence-day': { kind: 'scope', text: '17 of the 17 “Ivy Plus” institutions appear on Providence Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'carmel-christian': {
        kind: 'scope',
        text: 'Eight of the seventeen “Ivy Plus” schools (six Ivies, Duke and Johns Hopkins) appear on the acceptance lists.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'None of the 17 “Ivy Plus” institutions appears on Hickory Grove Christian’s published 2023, 2025 and 2026 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Six of the seventeen “Ivy Plus” institutions appear on the school’s college list: Yale, Chicago, Duke, Georgetown, Johns Hopkins and Washington University in St. Louis. The list gives no years.',
      },
    },
  },
  {
    topic: 'college-support',
    key: 'bucket-nu75',
    label: 'Top-75 National Universities',
    note: 'Of the top 75 National Universities in the 2027 U.S. News table, how many appear on the school’s acceptance list.',
    // "43 / 68" is a real fraction and ranks as the quotient. The default
    // reading (4368) orders these rows correctly ONLY while every denominator
    // in the row is identical — true today, but luck rather than logic.
    compareAs: 'fraction',
    subs: ACCEPTANCE_WINDOWS,
    values: {
      cannon: '75 / 75', // buckets, collegeSupportPrograms/cannon.ts
      'charlotte-christian': '49 / 75', // buckets, collegeSupportPrograms/charlotte-christian.ts
      'charlotte-catholic': '43 / 75', // scored against the 2027 US News National Universities table, Classes 2023-2026 matriculation list
      'charlotte-country-day': '75 / 75', // buckets, collegeSupportPrograms/charlotte-country-day.ts
      'charlotte-latin': '73 / 75', // buckets, collegeSupportPrograms/charlotte-latin.ts
      'covenant-day': '36 / 75', // worked classification in the Redesign Research 2026 dossier
      'carmel-christian': '39 / 75', // counted from the cats list in collegeSupportPrograms/carmel-christian.ts (acceptance page + 2026-27 profile, merged; plan carmelrefresh)
      'davidson-day': '53 / 75', // buckets, collegeSupportPrograms/davidson-day.ts
      'hickory-grove-christian': '27 / 75', // buckets, collegeSupportPrograms/hickory-grove-christian.ts (2023 + 2025–2026 lists)
      'gaston-day': '59 / 75', // scored against the 2027 US News National Universities table, 2019-2025 list
      'providence-day': '75 / 75', // buckets, collegeSupportPrograms/providence-day.ts
      'southlake-christian': '43 / 75', // institutions (44 list rows; William & Mary is listed twice)
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'Scored against the 2027 US News National Universities table over the Classes of 2023-2026 matriculation list. Not comparable like-for-like with schools on this table that publish acceptance lists.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'U.S. News Top-75 National Universities named on the 2019–2025 acceptance list, scored against the 2027 tables. A seven-year cumulative count, not one class.',
      },
      cannon: { kind: 'scope', text: '75 of the top 75 National Universities appear on Cannon’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-christian': { kind: 'scope', text: '49 of the top 75 National Universities appear on Charlotte Christian’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-country-day': { kind: 'scope', text: '75 of the top 75 National Universities appear on Charlotte Country Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-latin': { kind: 'scope', text: '73 of the top 75 National Universities appear on Charlotte Latin’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'covenant-day': { kind: 'scope', text: '36 of the top 75 National Universities appear on Covenant Day’s published 2023–2026 acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'davidson-day': { kind: 'scope', text: '53 of the top 75 National Universities appear on Davidson Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'providence-day': { kind: 'scope', text: '75 of the top 75 National Universities appear on Providence Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'carmel-christian': {
        kind: 'minimum',
        text: 'A count of US News Top-75 National Universities named on the school’s acceptance lists (its College Acceptances page and its 2026–27 profile), which do not say what years they cover. Several schools sit near the current-year ranking cut.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: '27 of the top 75 National Universities appear across Hickory Grove Christian’s published 2023, 2025 and 2026 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: '43 of the top 75 National Universities appear on SouthLake Christian’s college list, matched against the 2027 U.S. News tables. The list gives no years, and this is not a figure the school reports itself.',
      },
    },
  },
  {
    topic: 'college-support',
    key: 'bucket-lac75',
    label: 'Top-75 Liberal Arts',
    note: 'Of the top 75 Liberal Arts Colleges in the 2027 U.S. News table, how many appear on the school’s acceptance list.',
    // "43 / 68" is a real fraction and ranks as the quotient. The default
    // reading (4368) orders these rows correctly ONLY while every denominator
    // in the row is identical — true today, but luck rather than logic.
    compareAs: 'fraction',
    subs: ACCEPTANCE_WINDOWS,
    values: {
      cannon: '45 / 75', // buckets, collegeSupportPrograms/cannon.ts
      'charlotte-christian': '20 / 75', // buckets, collegeSupportPrograms/charlotte-christian.ts
      'charlotte-catholic': '21 / 75', // scored against the 2027 US News National Liberal Arts table; includes three of the five federal service academies — Naval #3, West Point #9, Air Force #11
      'charlotte-country-day': '50 / 75', // buckets, collegeSupportPrograms/charlotte-country-day.ts
      'charlotte-latin': '48 / 75', // buckets, collegeSupportPrograms/charlotte-latin.ts
      'covenant-day': '10 / 75', // USAFA #11 through Bard #72: also Davidson, Furman, Gettysburg, Macalester, Rhodes, Richmond, Sewanee, Wofford
      'carmel-christian': '12 / 75', // counted from the cats list; Spelman added from the 2026-27 profile (plan carmelrefresh)
      'davidson-day': '31 / 75', // buckets, collegeSupportPrograms/davidson-day.ts
      'hickory-grove-christian': '9 / 75', // buckets, collegeSupportPrograms/hickory-grove-christian.ts (2023 + 2025–2026 lists)
      'gaston-day': '24 / 75', // scored against the 2027 US News National Liberal Arts table, 2019-2025 list
      'providence-day': '51 / 75', // buckets, collegeSupportPrograms/providence-day.ts
      'southlake-christian': '21 / 75', // matched against the 2027 U.S. News Liberal Arts table
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'Scored against the 2027 US News National Liberal Arts table, and includes three of the five federal service academies — Naval #3, West Point #9 and Air Force #11. CCHS reported three Naval Academy appointments in 2025, and one Naval Academy and one West Point appointment in 2026.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'U.S. News Top-75 National Liberal Arts Colleges on the 2019–2025 list, scored against the 2027 tables. Includes Swarthmore, Middlebury, Davidson, Colby and Bryn Mawr.',
      },
      cannon: { kind: 'scope', text: '45 of the top 75 Liberal Arts Colleges appear on Cannon’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-christian': { kind: 'scope', text: '20 of the top 75 Liberal Arts Colleges appear on Charlotte Christian’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-country-day': { kind: 'scope', text: '50 of the top 75 Liberal Arts Colleges appear on Charlotte Country Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-latin': { kind: 'scope', text: '48 of the top 75 Liberal Arts Colleges appear on Charlotte Latin’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'covenant-day': { kind: 'scope', text: '10 of the top 75 Liberal Arts Colleges appear on Covenant Day’s published 2023–2026 acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'davidson-day': { kind: 'scope', text: '31 of the top 75 Liberal Arts Colleges appear on Davidson Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'providence-day': { kind: 'scope', text: '51 of the top 75 Liberal Arts Colleges appear on Providence Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'carmel-christian': {
        kind: 'minimum',
        text: 'US News Top-75 Liberal Arts Colleges named on the acceptance lists; a couple sit near the ranking cut.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: '9 of the top 75 Liberal Arts Colleges appear across Hickory Grove Christian’s published 2023, 2025 and 2026 acceptance lists (incl. Bowdoin, Pomona, Claremont McKenna, Grinnell, Colgate, Washington & Lee), matched against the 2027 U.S. News tables.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: '21 of the top 75 Liberal Arts Colleges appear on SouthLake Christian’s college list, matched against the 2027 U.S. News tables. They include the Naval Academy, West Point, the Air Force Academy, Washington & Lee and Davidson.',
      },
    },
  },
  {
    topic: 'college-support',
    key: 'bucket-p4',
    label: 'Power Four',
    note: 'Of the 68 Power Four athletic-conference universities (ACC, Big Ten, Big 12, SEC — including Notre Dame), how many appear on the school’s acceptance list.',
    // "43 / 68" is a real fraction and ranks as the quotient. The default
    // reading (4368) orders these rows correctly ONLY while every denominator
    // in the row is identical — true today, but luck rather than logic.
    compareAs: 'fraction',
    subs: ACCEPTANCE_WINDOWS,
    values: {
      cannon: '62 / 68', // buckets, collegeSupportPrograms/cannon.ts
      'charlotte-christian': '55 / 68', // buckets, collegeSupportPrograms/charlotte-christian.ts
      'charlotte-catholic': '43 / 68', // against the 68-member Power Four roster in _shared/; 44 list rows carry the tag but the two Arizona State campuses are one institution
      'charlotte-country-day': '64 / 68', // buckets, collegeSupportPrograms/charlotte-country-day.ts
      'charlotte-latin': '62 / 68', // buckets, collegeSupportPrograms/charlotte-latin.ts
      'covenant-day': '46 / 68', // ACC 14 · SEC 12 · Big Ten 11 · Big 12 9 (worked in the dossier)
      'carmel-christian': '45 / 68', // distinct Power Four members in the cats list (46 rows; UT Austin added from the 2026-27 profile; but Alabama appears twice — bare and as Tuscaloosa — and the list deliberately preserves the school's verbatim duplicates)
      'davidson-day': '47 / 68', // buckets, collegeSupportPrograms/davidson-day.ts
      'hickory-grove-christian': '28 / 68', // buckets, collegeSupportPrograms/hickory-grove-christian.ts (2023 + 2025–2026 lists; UConn excluded — Big East)
      'gaston-day': '43 / 68', // against the 68-member Power Four roster in _shared/
      'providence-day': '66 / 68', // buckets, collegeSupportPrograms/providence-day.ts
      'southlake-christian': '40 / 68', // the undated college list against the Power Four membership record
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          '43 distinct Power Four institutions, though 44 rows of the college list carry the tag: Arizona State appears twice (Downtown Phoenix and Tempe campuses) and is one university. Scored over the matriculation list.',
      },
      'gaston-day': {
        kind: 'scope',
        text: '43 of the 68 Power Four member institutions appear somewhere on the 2019–2025 acceptance list. Counted against the 68-member roster (which includes Notre Dame), not the 67 football-playing members.',
      },
      cannon: { kind: 'scope', text: '62 of the 68 Power Four universities appear on Cannon’s published acceptance list. The Power Four are the ACC, Big Ten, Big 12 and SEC, plus Notre Dame. Matched against the 2027 U.S. News tables; not a figure the school reports itself.' },
      'charlotte-christian': { kind: 'scope', text: '55 of the 68 Power Four universities appear on Charlotte Christian’s published 2023–25 and 2024–26 acceptance lists. The Power Four are the ACC, Big Ten, Big 12 and SEC, plus Notre Dame. Matched against the 2027 U.S. News tables; not a figure the school reports itself.' },
      'charlotte-country-day': { kind: 'scope', text: '64 of the 68 Power Four universities appear on Charlotte Country Day’s published acceptance list. The Power Four are the ACC, Big Ten, Big 12 and SEC, plus Notre Dame. Matched against the 2027 U.S. News tables; not a figure the school reports itself.' },
      'charlotte-latin': { kind: 'scope', text: '62 of the 68 Power Four universities appear on Charlotte Latin’s published 2023–25 and 2024–26 acceptance lists. The Power Four are the ACC, Big Ten, Big 12 and SEC, plus Notre Dame. Matched against the 2027 U.S. News tables; not a figure the school reports itself.' },
      'covenant-day': { kind: 'scope', text: '46 of the 68 Power Four universities (ACC, Big Ten, Big 12, SEC, plus Notre Dame) appear on Covenant Day’s published 2023–2026 acceptance list — 14 ACC, 12 SEC, 11 Big Ten, 9 Big 12. Not a figure the school reports itself.' },
      'davidson-day': { kind: 'scope', text: '47 of the 68 Power Four universities (ACC, Big Ten, Big 12, SEC, plus Notre Dame) appear on Davidson Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'providence-day': { kind: 'scope', text: '66 of the 68 Power Four universities appear on Providence Day’s published acceptance list. The Power Four are the ACC, Big Ten, Big 12 and SEC, plus Notre Dame. Matched against the 2027 U.S. News tables; not a figure the school reports itself.' },
      'carmel-christian': {
        kind: 'scope',
        text: 'Power Four members (of 68, including Notre Dame) named on the acceptance lists. Neither list says what years it covers or where students enrolled.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: '28 of the 68 Power Four universities appear across Hickory Grove Christian’s published 2023, 2025 and 2026 acceptance lists (UConn is Big East, not Power Four, so it is excluded). Not a figure the school reports itself.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: '40 of the 68 Power Four universities appear on SouthLake Christian’s college list. The Power Four are the ACC, Big Ten, Big 12 and SEC, plus Notre Dame. The list gives no years.',
      },
    },
  },
  {
    topic: 'college-support',
    key: 'bucket-hbcu',
    label: 'HBCUs',
    note: 'Of the 107 Historically Black Colleges & Universities, how many appear on the school’s acceptance list.',
    // "43 / 68" is a real fraction and ranks as the quotient. The default
    // reading (4368) orders these rows correctly ONLY while every denominator
    // in the row is identical — true today, but luck rather than logic.
    compareAs: 'fraction',
    subs: ACCEPTANCE_WINDOWS,
    values: {
      cannon: '11 / 107', // buckets, collegeSupportPrograms/cannon.ts
      'charlotte-christian': '11 / 107', // buckets, collegeSupportPrograms/charlotte-christian.ts
      'charlotte-catholic': '3 / 107', // Hampton University, Benedict College, West Virginia State University
      'charlotte-country-day': '20 / 107', // buckets, collegeSupportPrograms/charlotte-country-day.ts
      'charlotte-latin': '10 / 107', // buckets, collegeSupportPrograms/charlotte-latin.ts
      'covenant-day': '3 / 107', // Fayetteville State, Johnson C. Smith, NC A&T (NC A&T bold/matriculated)
      'carmel-christian': '9 / 107', // Hampton, Howard, NC A&T, NC Central, Norfolk State, SC State, WSSU, FAMU, Spelman (2026-27 profile)
      'davidson-day': '5 / 107', // buckets, collegeSupportPrograms/davidson-day.ts
      'hickory-grove-christian': '23 / 107', // buckets, collegeSupportPrograms/hickory-grove-christian.ts (2023 + 2025–2026 lists)
      'gaston-day': '5 / 107', // Hampton, NC A&T, NC Central, Winston-Salem State, Tougaloo
      'providence-day': '15 / 107', // buckets, collegeSupportPrograms/providence-day.ts
      'southlake-christian': '13 / 107', // incl. the list's "Winston-Salem University", read as Winston-Salem State
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'Hampton University, Benedict College and West Virginia State University, from the Classes of 2023-2026 matriculation list.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'Historically Black colleges and universities on the 2019–2025 acceptance list, against the federal roster of 107: Hampton, NC A&T, NC Central, Winston-Salem State and Tougaloo.',
      },
      cannon: { kind: 'scope', text: '11 of the 107 Historically Black Colleges & Universities appear on Cannon’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-christian': { kind: 'scope', text: '11 of the 107 Historically Black Colleges & Universities appear on Charlotte Christian’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-country-day': { kind: 'scope', text: '20 of the 107 Historically Black Colleges & Universities appear on Charlotte Country Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'charlotte-latin': { kind: 'scope', text: '10 of the 107 Historically Black Colleges & Universities appear on Charlotte Latin’s published 2023–25 and 2024–26 acceptance lists, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'covenant-day': { kind: 'scope', text: '3 of the 107 Historically Black Colleges & Universities appear on Covenant Day’s published 2023–2026 acceptance list — Fayetteville State, Johnson C. Smith, and NC A&T. Not a figure the school reports itself.' },
      'davidson-day': { kind: 'scope', text: '5 of the 107 Historically Black Colleges & Universities appear on Davidson Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'providence-day': { kind: 'scope', text: '15 of the 107 Historically Black Colleges & Universities appear on Providence Day’s published acceptance list, matched against the 2027 U.S. News tables — not a figure the school reports itself.' },
      'carmel-christian': {
        kind: 'scope',
        text: 'Historically Black colleges and universities named on the acceptance lists.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: '23 of the 107 Historically Black Colleges & Universities appear across Hickory Grove Christian’s published 2023, 2025 and 2026 acceptance lists (incl. Howard, Hampton, Morehouse, Tuskegee, NC A&T, Florida A&M) — a notably deep HBCU pipeline.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: '13 of the 107 Historically Black Colleges & Universities appear on SouthLake Christian’s college list, including Spelman, Morehouse, Hampton, NC A&T and NC Central. The list gives no years.',
      },
    },
  },
  // ==================== Top 6 NC public universities ======================
  // Government-published, not school-published: the latest fall term's Applied /
  // Admitted per NC high school × UNC campus, from the UNC System Insight
  // dashboard via the nc-admissions-data skill. Provenance per school in
  // source-material/college-support/<school>/<School> - College Support - UNC System Admissions.md.
  //
  // Each cell is Math.round(100 * accepted / applied) from that school's
  // ncAdmissions.universities[] (collegeSupportPrograms/<slug>.ts), and its
  // sub-line is `accepted / applied`. NEVER re-round the card's one-decimal
  // `rate` — that double-rounds (Covenant Day at UNC Charlotte). Rows follow
  // the card's US News order. `check:ncrows` re-derives every cell from the
  // card, and `check:ncsource` from the source-material records; after a
  // refresh, `npm run nc:write` rewrites the cells — never type them.
  //
  // compareOnly: the school page already shows these figures in the
  // ncAdmissions card, so the rows stay off its stat-tile strip.
  //
  // rowTip: no `note` — the explanation is a row-header tooltip whose year is
  // read from the cards' latestTerm at render (Compare.tsx), never typed here.
  // Compare also renders the row header from `compare.ncAdmitLabel`
  // ("Admit rate (Fall {{term}}) — {{university}}"), so `label` below is the
  // year-free source name: the schema doc and check:ncrows read it.
  {
    topic: 'college-support',
    key: 'nc-admit-unc-chapel-hill',
    label: 'Admit rate — UNC-Chapel Hill',
    compareOnly: true,
    rowTip: 'ncAdmit',
    values: {
      cannon: '30%',
      'charlotte-christian': '23%',
      'charlotte-catholic': '36%',
      'charlotte-country-day': '47%',
      'charlotte-latin': '43%',
      'covenant-day': '29%',
      'carmel-christian': '23%',
      'davidson-day': '63%',
      'hickory-grove-christian': '25%',
      'gaston-day': '80%',
      'providence-day': '47%',
      'southlake-christian': '28%',
    },
    subs: {
      cannon: '15 / 50',
      'charlotte-christian': '10 / 43',
      'charlotte-catholic': '36 / 101',
      'charlotte-country-day': '31 / 66',
      'charlotte-latin': '27 / 63',
      'covenant-day': '9 / 31',
      'carmel-christian': '7 / 30',
      'davidson-day': '12 / 19',
      'hickory-grove-christian': '4 / 16',
      'gaston-day': '8 / 10',
      'providence-day': '41 / 87',
      'southlake-christian': '5 / 18',
    },
  },
  {
    topic: 'college-support',
    key: 'nc-admit-nc-state-university',
    label: 'Admit rate — NC State University',
    compareOnly: true,
    rowTip: 'ncAdmit',
    values: {
      cannon: '57%',
      'charlotte-christian': '33%',
      'charlotte-catholic': '30%',
      'charlotte-country-day': '28%',
      'charlotte-latin': '32%',
      'covenant-day': '42%',
      'carmel-christian': '41%',
      'davidson-day': '50%',
      'hickory-grove-christian': '40%',
      'gaston-day': '55%',
      'providence-day': '32%',
      'southlake-christian': '43%',
    },
    subs: {
      cannon: '28 / 49',
      'charlotte-christian': '17 / 52',
      'charlotte-catholic': '42 / 139',
      'charlotte-country-day': '10 / 36',
      'charlotte-latin': '18 / 56',
      'covenant-day': '15 / 36',
      'carmel-christian': '15 / 37',
      'davidson-day': '9 / 18',
      'hickory-grove-christian': '8 / 20',
      'gaston-day': '6 / 11',
      'providence-day': '18 / 56',
      'southlake-christian': '6 / 14',
    },
  },
  {
    topic: 'college-support',
    key: 'nc-admit-unc-charlotte',
    label: 'Admit rate — UNC Charlotte',
    compareOnly: true,
    rowTip: 'ncAdmit',
    values: {
      cannon: '96%',
      'charlotte-christian': '96%',
      'charlotte-catholic': '87%',
      'charlotte-country-day': '100%',
      'charlotte-latin': '100%',
      'covenant-day': '83%', // 17/19 = 89.47% — the card shows 89.5%, which re-rounds to a wrong 90
      'carmel-christian': '83%',
      'davidson-day': '83%',
      'hickory-grove-christian': '93%',
      'gaston-day': '67%',
      'providence-day': '95%',
      'southlake-christian': '81%',
    },
    subs: {
      cannon: '24 / 25',
      'charlotte-christian': '22 / 23',
      'charlotte-catholic': '59 / 68',
      'charlotte-country-day': '9 / 9',
      'charlotte-latin': '21 / 21',
      'covenant-day': '20 / 24',
      'carmel-christian': '25 / 30',
      'davidson-day': '5 / 6',
      'hickory-grove-christian': '27 / 29',
      'gaston-day': '4 / 6',
      'providence-day': '20 / 21',
      'southlake-christian': '13 / 16',
    },
  },
  {
    topic: 'college-support',
    key: 'nc-admit-east-carolina-university',
    label: 'Admit rate — East Carolina University',
    compareOnly: true,
    rowTip: 'ncAdmit',
    values: {
      cannon: '100%',
      'charlotte-christian': '100%',
      'charlotte-catholic': '100%',
      'charlotte-country-day': '100%',
      'charlotte-latin': '100%',
      'covenant-day': '100%',
      'carmel-christian': '94%',
      'davidson-day': '100%',
      'hickory-grove-christian': '100%',
      'gaston-day': '100%',
      'providence-day': '100%',
      'southlake-christian': '100%',
    },
    subs: {
      cannon: '20 / 20',
      'charlotte-christian': '13 / 13',
      'charlotte-catholic': '44 / 44',
      'charlotte-country-day': '10 / 10',
      'charlotte-latin': '7 / 7',
      'covenant-day': '11 / 11',
      'carmel-christian': '17 / 18',
      'davidson-day': '1 / 1',
      'hickory-grove-christian': '14 / 14',
      'gaston-day': '7 / 7',
      'providence-day': '16 / 16',
      'southlake-christian': '7 / 7',
    },
  },
  {
    topic: 'college-support',
    key: 'nc-admit-unc-wilmington',
    label: 'Admit rate — UNC Wilmington',
    compareOnly: true,
    rowTip: 'ncAdmit',
    values: {
      cannon: '58%',
      'charlotte-christian': '74%',
      'charlotte-catholic': '75%',
      'charlotte-country-day': '55%',
      'charlotte-latin': '62%',
      'covenant-day': '84%',
      'carmel-christian': '68%',
      'davidson-day': '85%',
      'hickory-grove-christian': '83%',
      'gaston-day': '71%',
      'providence-day': '75%',
      'southlake-christian': '69%',
    },
    subs: {
      cannon: '14 / 24',
      'charlotte-christian': '25 / 34',
      'charlotte-catholic': '63 / 84',
      'charlotte-country-day': '12 / 22',
      'charlotte-latin': '8 / 13',
      'covenant-day': '26 / 31',
      'carmel-christian': '30 / 44',
      'davidson-day': '11 / 13',
      'hickory-grove-christian': '10 / 12',
      'gaston-day': '5 / 7',
      'providence-day': '21 / 28',
      'southlake-christian': '11 / 16',
    },
  },
  {
    topic: 'college-support',
    key: 'nc-admit-unc-greensboro',
    label: 'Admit rate — UNC Greensboro',
    compareOnly: true,
    rowTip: 'ncAdmit',
    values: {
      cannon: '100%',
      'charlotte-christian': '100%',
      'charlotte-catholic': '100%',
      'charlotte-country-day': '100%',
      'charlotte-latin': '100%',
      'covenant-day': '75%',
      'carmel-christian': '82%',
      'davidson-day': '100%',
      'hickory-grove-christian': '77%',
      'gaston-day': '100%',
      'providence-day': '80%',
      'southlake-christian': '100%',
    },
    subs: {
      cannon: '5 / 5',
      'charlotte-christian': '5 / 5',
      'charlotte-catholic': '29 / 29',
      'charlotte-country-day': '4 / 4',
      'charlotte-latin': '4 / 4',
      'covenant-day': '6 / 8',
      'carmel-christian': '9 / 11',
      'davidson-day': '2 / 2',
      'hickory-grove-christian': '10 / 13',
      'gaston-day': '3 / 3',
      'providence-day': '12 / 15',
      'southlake-christian': '1 / 1',
    },
  },
  {
    topic: 'college-support',
    key: 'counselor-caseload',
    label: 'Seniors per counselor',
    note: 'Approximate seniors per dedicated college counselor at peak application season, from each school’s note.',
    // The lightest caseload wins: a lower ratio means more counselor time per
    // student, as every one of this row's tooltips says.
    lowerIsBetter: true,
    values: {
      cannon: '~26:1', // 105 seniors (Class of 2026) ÷ 4 counselors
      'charlotte-christian': '~55:1', // effective caseload ~55 seniors/counselor (110 ÷ 2, Class of 2026)
      'charlotte-catholic': '~56:1', // COMPUTED, not published — 336 seniors in the Class of 2027 (2026-27 profile) over 6 counselors incl. the Director; ~222:1 across all four grades (1,330, NCES 2023-24)
      'charlotte-country-day': '~27:1', // COMPUTED — 137 Class of 2027 seniors (2026–27 profile) over 5 counselors
      'charlotte-latin': '~38:1', // COMPUTED — 151 seniors (2026–27 profile) ÷ 4 counselors = 37.75
      'covenant-day': '85:1', // 85 seniors ÷ 1 dedicated Guidance & College Counseling Director
      'carmel-christian': null, // seniors-per-counselor not published
      'davidson-day': '~25:1', // 50 seniors (Class of 2027) ÷ 2 counselors
      'hickory-grove-christian': '≈34:1', // computed: 67 Class of 2025 graduates ÷ 2 counseling staff (plan consistency HG-19); 67:1 against the Director alone
      'gaston-day': '~18:1', // COMPUTED, not published — 35 seniors over 2 counselors (Director + Assistant); 35:1 against the Director alone
      'providence-day': '~35:1', // SCHOOL-PUBLISHED — College Guidance page, 2026-12-03: "approximately 35 students per graduating class"; 179 seniors ÷ 5 computes to ~36
      'southlake-christian': '~26:1', // COMPUTED, not published: 51 seniors (Class of 2026, 2025-26 profile) over the 2 College and Career Counselors in the staff directory; 51:1 against the Quick Facts count of one
    },
    quals: {
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'This is our own math: 67 Class of 2025 graduates over 2 counseling staff. One of the two is not a college counselor, so against the Director alone it is 67:1.',
      },
      'charlotte-catholic': {
        kind: 'official',
        text:
          'This is our own math: 336 seniors in the Class of 2027 divided by the school’s six counselors, including the Director of Counseling Services. The counselor count is from the 2026-27 school profile. The five alphabet-band counselors carry about 67 seniors each. Across all four grades (1,330 students, 2023–24, NCES) it is roughly 222:1.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'This is our own math, since the school does not publish a caseload or a ratio. 35 seniors in the Class of 2026 over two college-counseling staff (Peter Gangemi, Director; Kristy Smith, Assistant) gives ~18:1; counted against the Director alone it would be 35:1.',
      },
      cannon: { kind: 'scope', text: 'About 26 seniors per dedicated college counselor at peak application season — 105 seniors across 4 counselors. A lower ratio means more counselor time per student.' },
      'charlotte-christian': { kind: 'scope', text: 'An effective caseload of about 55 seniors per college counselor at peak application season, counted on the 110 Class of 2026 graduates because the current senior class size is not published. A lower ratio means more counselor time per student.' },
      'charlotte-country-day': { kind: 'scope', text: 'About 27 seniors per college counselor: 137 seniors shared among five counselors, derived from the 2026–27 profile. A lower ratio means more counselor time per student.' },
      'charlotte-latin': { kind: 'scope', text: 'About 38 seniors per college counselor at peak application season — 151 seniors in the 2026–27 class across 4 counselors (computed; the school publishes no ratio). A lower ratio means more counselor time per student.' },
      'covenant-day': { kind: 'scope', text: '85 seniors against one dedicated Guidance & College Counseling Director — the heaviest caseload here, cushioned by a second guidance counselor and a guidance assistant who carry the non-college load. A lower ratio means more counselor time per student.' },
      'davidson-day': { kind: 'scope', text: 'About 25 seniors per college counselor at peak application season, in a senior class of 50 — the second-lightest caseload here, after Gaston Day. A lower ratio means more counselor time per student.' },
      'providence-day': { kind: 'scope', text: 'About 35 students per college counselor in each graduating class, the school’s own figure. Its 179 seniors over five counselors computes to about 36. A lower ratio means more counselor time per student.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'This is our own math, since the school does not publish a ratio. 51 seniors in the Class of 2026 over the two college and career counselors in the staff directory (Karen Woodruff, Director; Katherine Hiteshue) gives ~26:1. The school’s Upper School Quick Facts sheet counts one college and career counselor, which would be 51:1.',
      },
    },
  },

  // ============================ Financial Aid ============================
  // From each school's structured Financial-Aid Deep-Dive report / note (verified
  // July 2026). Many schools publish tuition but withhold aid detail — null there.
  //
  // The six tuition rows (plan `comparerows`, 2026-11-07) are typed here and
  // re-derived by check:tuition from the same report's `bands` on every build:
  // three per-division rows (the band that prices the division's last grade) and
  // three cumulative runs at current rates. A run is one pre-K year + K + grades
  // 1–12, each year at the band pricing that grade, tuition only, no projection —
  // the arithmetic the five reports' own "full run" stats already use. Every
  // sub-line carries the report's year. `noLead` on all six (prices);
  // `compareOnly` on all but tuition-upper, which keeps the one tile.
  {
    topic: 'financial-aid-tuition',
    key: 'tuition-lower',
    needsDivisions: ['lower'],
    label: 'Lower School tuition',
    note: 'Tuition for the last Lower School grade at each school, at the published band that prices it; the line beneath names the band and the school year. Younger grades are often cheaper — the tooltip lists them.',
    noLead: true,
    compareOnly: true,
    values: {
      cannon: '$26,080',
      'charlotte-christian': '$23,295',
      'charlotte-catholic': null,
      'charlotte-country-day': '$30,375',
      'charlotte-latin': '$32,600',
      'covenant-day': '$17,790',
      'carmel-christian': '$14,400',
      'davidson-day': '$25,010',
      'hickory-grove-christian': '$11,900',
      'gaston-day': '$20,300',
      'providence-day': '$32,960',
      'charlotte-prep': '$28,800', // Grades 1–4 band, 2026–27
      'trinity-episcopal': '$26,670', // Grades K–5 band, 2026–27
      'southlake-christian': '$15,000',
    },
    subs: {
      cannon: '(2026–27 · grades 1–4)',
      'charlotte-christian': '(2026–27 · grades 1–4)',
      'charlotte-country-day': '(2026–27 · grades 1–4)',
      'charlotte-latin': '(2026–27 · grades 1–5)',
      'covenant-day': '(2026–27 · grades 1–5)',
      'carmel-christian': '(2026–27 · grades 1–5)',
      'davidson-day': '(2026–27 · K–4)',
      'hickory-grove-christian': '(2026–27 · TK–5)',
      'gaston-day': '(2026–27 · K–4)',
      'providence-day': '(2026–27 · grades 1–5)',
      'charlotte-prep': '(2026–27 · grades 1–4)',
      'trinity-episcopal': '(2026–27 · grades K–5)',
      'southlake-christian': '(2026–27 · grades 1–4)',
    },
    quals: {
      cannon: { kind: 'scope', text: 'The Grades 1–4 band. Cannon prices its youngest years lower: Junior K $21,450 and Kindergarten $22,300.' },
      'charlotte-christian': { kind: 'scope', text: 'The Lower (1–4) band. The Early Ed band for JK and K is $21,300.' },
      'charlotte-country-day': { kind: 'scope', text: 'The Grades 1–4 band. Junior K is $24,515 and Kindergarten $25,725.' },
      'charlotte-latin': { kind: 'scope', text: 'The Grades 1–5 band, which prices grade 5, the last Lower School year at Latin. TK and Kindergarten are $27,600.' },
      'covenant-day': { kind: 'scope', text: 'The Grades 1–5 band. JK and K are $15,490.' },
      'carmel-christian': { kind: 'scope', text: 'The Grades 1–5 band. Kindergarten is $12,500; the school has no pre-K program.' },
      'davidson-day': { kind: 'scope', text: 'The Lower (K–4) band. The Early Childhood band, from two-year-olds through Junior Kindergarten, is $22,590.' },
      'hickory-grove-christian': { kind: 'scope', text: 'One Elementary band covers TK through grade 5 ($11,900), the school’s own 2026–27 yearly rate.' },
      'gaston-day': { kind: 'scope', text: 'The Kindergarten–4th all-in band (tuition plus fees, as the school’s own schedule totals it). Preschool/Pre-K is $11,340 full day or $9,145 half day.' },
      'providence-day': { kind: 'scope', text: 'The Grades 1–5 band, which prices grade 5, the last Lower School year at Providence Day. Transitional Kindergarten is $25,510 and Kindergarten $28,010.' },
      'charlotte-prep': { kind: 'scope', text: 'The Grades 1–4 band. Kindergarten and Montessori K are $25,800. In the Early School, Transitional K is $23,900, Primary $18,500 and Pre-Primary $17,700.' },
      'trinity-episcopal': { kind: 'scope', text: 'One Grades K–5 band prices every Lower School year, Kindergarten included.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'The Grades 1–4 band. SouthLake Christian prices its youngest years lower: Junior Kindergarten $11,900 and Kindergarten $13,800.',
      },
    },
  },
  {
    topic: 'financial-aid-tuition',
    key: 'tuition-middle',
    needsDivisions: ['middle'],
    label: 'Middle School tuition',
    note: 'Tuition for grade 8 at each school, at the published band that prices it. Middle School starts in grade 5 at seven of these schools and in grade 6 at the other six. The line beneath names the band and the school year.',
    noLead: true,
    compareOnly: true,
    values: {
      cannon: '$29,870',
      'charlotte-christian': '$24,575',
      'charlotte-catholic': null,
      'charlotte-country-day': '$32,700',
      'charlotte-latin': '$35,200',
      'covenant-day': '$20,490',
      'carmel-christian': '$17,100',
      'davidson-day': '$26,320',
      'hickory-grove-christian': '$12,900',
      'gaston-day': '$22,300',
      'providence-day': '$36,325',
      'charlotte-prep': '$30,200', // Grades 5–8 band, 2026–27
      'trinity-episcopal': '$28,690', // Grades 6–8 band, 2026–27
      'southlake-christian': '$16,500',
    },
    subs: {
      cannon: '(2026–27 · grades 5–8)',
      'charlotte-christian': '(2026–27 · grades 5–8)',
      'charlotte-country-day': '(2026–27 · grades 5–8)',
      'charlotte-latin': '(2026–27 · grades 6–8)',
      'covenant-day': '(2026–27 · grades 6–8)',
      'carmel-christian': '(2026–27 · grades 6–8)',
      'davidson-day': '(2026–27 · grades 5–8)',
      'hickory-grove-christian': '(2026–27 · grades 6–8)',
      'gaston-day': '(2026–27 · grades 5–8)',
      'providence-day': '(2026–27 · grades 6–12)',
      'charlotte-prep': '(2026–27 · grades 5–8)',
      'trinity-episcopal': '(2026–27 · grades 6–8)',
      'southlake-christian': '(2026–27 · grades 7–8)',
    },
    quals: {
      'charlotte-latin': { kind: 'scope', text: 'The Grades 6–8 band, which prices all three Middle School years (grades 6–8).' },
      'hickory-grove-christian': { kind: 'scope', text: 'The Grades 6–8 (Middle) band ($12,900), the school’s own 2026–27 yearly rate.' },
      'gaston-day': { kind: 'scope', text: 'The 5th–8th all-in band (tuition plus fees, as the school’s own schedule totals it).' },
      'providence-day': { kind: 'scope', text: 'Providence Day’s top band spans Grades 6–12, so grade 8 is priced at the same rate as the Upper School. Its Middle School runs grades 6–8.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'The Grades 7–8 band. The Middle School starts in grade 5, and grades 5–6 are $15,750.',
      },
    },
  },
  {
    topic: 'financial-aid-tuition',
    key: 'tuition-upper',
    needsDivisions: ['upper'],
    label: 'Upper School tuition',
    note: 'Tuition for grades 9–12, the highest published grade band at each school; the line beneath names the band and the school year.',
    // No leader tint: this is a price, so the highest value is the worst one.
    noLead: true,
    values: {
      cannon: '$32,070', // Grades 9–12, 2026–27
      'charlotte-christian': '$27,055', // Grades 9–12, 2026–27
      'charlotte-catholic': '$21,562', // MACS Community rate, grades 9-12, 2026-27 (the report's own comparison rate). High International $23,562; Participating Catholic $15,041; capital fee $1,995/family
      'charlotte-country-day': '$34,075', // Grades 9–12, 2026–27
      'charlotte-latin': '$36,500', // Grades 9–12, 2026–27
      'covenant-day': '$22,790', // Grades 9–12, 2026–27 (website table and 2026-27 terms PDF; the 2025-26 terms show $21,590)
      'carmel-christian': '$18,750', // Grades 9–12, 2026-27 (+$550 tech 9th, +$200 senior fee)
      'davidson-day': '$26,910', // Upper School 9–12, 2026–27
      'hickory-grove-christian': '$14,100', // Grades 9–12; the school's own 2026–27 Tuition and Fees page (re-checked 2026-11-10)
      'gaston-day': '$23,310', // Grades 9-12 all-in, 2026-27: tuition $21,025 + fees $2,285, as the school's own schedule totals it
      'providence-day': '$36,325', // Grades 6–12, 2026–27
      'charlotte-prep': null, // ends at grade 8: renders "Ends at grade 8" (needsDivisions)
      'trinity-episcopal': null, // ends at grade 8: renders "Ends at grade 8" (needsDivisions)
      'southlake-christian': '$17,900',
    },
    subs: {
      cannon: '(2026–27 · grades 9–12)',
      'charlotte-christian': '(2026–27 · grades 9–12)',
      'charlotte-catholic': '(2026–27 · grades 9–12)',
      'charlotte-country-day': '(2026–27 · grades 9–12)',
      'charlotte-latin': '(2026–27 · grades 9–12)',
      'covenant-day': '(2026–27 · grades 9–12)',
      'carmel-christian': '(2026–27 · grades 9–12)',
      'davidson-day': '(2026–27 · grades 9–12)',
      'hickory-grove-christian': '(2026–27 · grades 9–12)',
      'gaston-day': '(2026–27 · grades 9–12)',
      'providence-day': '(2026–27 · grades 6–12)',
      'southlake-christian': '(2026–27 · grades 9–12)',
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'MACS sets tuition centrally for all its schools; CCHS publishes none of its own. This is the Community rate for 2026-27, the price to a family with no parish affiliation. A participating Catholic family pays $15,041, a roughly 30% difference driven by parish participation rather than financial need. The International rate, for students who need an I-20, is $23,562.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'This is the Grades 6–12 tuition for 2026–27. Providence Day’s top band spans Grades 6–12, so it covers a wider grade range than the 9–12 figures beside it.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The Grades 9–12 band ($14,100), the school’s own 2026–27 yearly rate.',
      },
    },
  },
  {
    topic: 'financial-aid-tuition',
    key: 'run-prek12',
    needsDivisions: ['lower', 'middle', 'upper'],
    label: 'Pre-K through grade 12, at today’s rates',
    note: 'Our arithmetic: one pre-K year, kindergarten and grades 1–12, each at the band that prices that grade today. Tuition only, and not a projection — published tuition is re-set every year and has historically risen. The line beneath names the rates’ year and the span.',
    noLead: true,
    compareOnly: true,
    values: {
      cannon: '$395,830',
      'charlotte-christian': '$342,300',
      'charlotte-catholic': null,
      'charlotte-country-day': '$438,840',
      'charlotte-latin': '$469,800',
      'covenant-day': '$272,560',
      'carmel-christian': '$210,800',
      'davidson-day': '$360,560',
      'hickory-grove-christian': '$178,400',
      'gaston-day': '$295,280',
      'providence-day': '$472,595',
      'charlotte-prep': null, // ends at grade 8: renders "Ends at grade 8" (needsDivisions)
      'trinity-episcopal': null, // ends at grade 8: renders "Ends at grade 8" (needsDivisions)
      'southlake-christian': '$221,800',
    },
    subs: {
      cannon: '(2026–27 rates · JrK–12, 14 years)',
      'charlotte-christian': '(2026–27 rates · JK–12, 14 years)',
      'charlotte-country-day': '(2026–27 rates · JK–12, 14 years)',
      'charlotte-latin': '(2026–27 rates · TK–12, 14 years)',
      'covenant-day': '(2026–27 rates · JK–12, 14 years)',
      'carmel-christian': '(2026–27 rates · K–12, 13 years)',
      'davidson-day': '(2026–27 rates · JK–12, 14 years)',
      'hickory-grove-christian': '(2026–27 rates · TK–12, 14 years)',
      'gaston-day': '(2026–27 rates · PK–12, 14 years)',
      'providence-day': '(2026–27 rates · TK–12, 14 years)',
      'southlake-christian': '(2026–27 rates · JK–12, 14 years)',
    },
    quals: {
      cannon: { kind: 'scope', text: 'One year at Junior K, one at Kindergarten, four at Grades 1–4, four at Grades 5–8 and four at Grades 9–12, all at 2026–27 rates. The same figure the school’s Financial Aid report gives as its full run.' },
      'charlotte-christian': { kind: 'scope', text: 'Two years at the Early Ed (JK–K) band, four at Lower, four at Middle and four at Upper, all at 2026–27 rates. The same figure the school’s Financial Aid report gives as its full run.' },
      'charlotte-country-day': { kind: 'scope', text: 'One year at Junior K, one at Kindergarten, four at Grades 1–4, four at Grades 5–8 and four at Grades 9–12, all at 2026–27 rates. The same figure the school’s Financial Aid report gives as its full run.' },
      'charlotte-latin': { kind: 'scope', text: 'Two years at the TK & Kindergarten band, five at Grades 1–5, three at Grades 6–8 and four at Grades 9–12, all at 2026–27 rates. The same figure the school’s Financial Aid report gives as its full run.' },
      'covenant-day': { kind: 'scope', text: 'Two years at the JK & K band, five at Grades 1–5, three at Grades 6–8 and four at Grades 9–12, all at 2026–27 rates.' },
      'carmel-christian': { kind: 'scope', text: 'Thirteen years, not fourteen: Carmel Christian has no pre-K program, so this run starts at Kindergarten — one year at $12,500, five at Grades 1–5, three at Grades 6–8 and four at Grades 9–12, all at 2026–27 rates.' },
      'davidson-day': { kind: 'scope', text: 'One year at the Early Childhood band ($22,590), which is the school’s single published rate for two-year-olds through Junior Kindergarten, then five years at Lower (K–4), four at Middle and four at Upper, all at 2026–27 rates. The school’s Financial Aid report gives the K–12 run alone as $337,970.' },
      'hickory-grove-christian': { kind: 'scope', text: 'Seven years at the TK–5 Elementary band, three at Grades 6–8 and four at Grades 9–12, at the school’s own 2026–27 rates.' },
      'gaston-day': { kind: 'scope', text: 'One year at the full-day Preschool/Pre-K rate ($11,340; half day is $9,145), five at Kindergarten–4th, four at 5th–8th and four at 9th–12th. Each uses the school’s all-in 2026–27 band (tuition plus fees).' },
      'providence-day': { kind: 'scope', text: 'One year at Transitional Kindergarten, one at Kindergarten, five at Grades 1–5 and seven at Grades 6–12, all at 2026–27 rates. The same figure the school’s Financial Aid report gives as its full run.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'One year at Junior Kindergarten, one at Kindergarten, four at Grades 1–4, two at Grades 5–6, two at Grades 7–8 and four at Grades 9–12, all at 2026–27 rates.',
      },
    },
  },
  {
    topic: 'financial-aid-tuition',
    key: 'run-ms12',
    needsDivisions: ['middle', 'upper'],
    label: 'Middle School through grade 12, at today’s rates',
    note: 'Middle School starts in grade 5 at Cannon, Charlotte Christian, Country Day, Davidson Day, Gaston Day and SouthLake Christian, so a run from Middle School to graduation is eight years there. It starts in grade 6 at Covenant Day, Carmel Christian, Hickory Grove, Latin and Providence Day, so the run is seven years. The line beneath each figure says which. Each year is priced at the band for that grade today: tuition only, not a projection.',
    noLead: true,
    compareOnly: true,
    values: {
      cannon: '$247,760',
      'charlotte-christian': '$206,520',
      'charlotte-catholic': null,
      'charlotte-country-day': '$267,100',
      'charlotte-latin': '$251,600',
      'covenant-day': '$152,630',
      'carmel-christian': '$126,300',
      'davidson-day': '$212,920',
      'hickory-grove-christian': '$95,100',
      'gaston-day': '$182,440',
      'providence-day': '$254,275',
      'charlotte-prep': null, // ends at grade 8: renders "Ends at grade 8" (needsDivisions)
      'trinity-episcopal': null, // ends at grade 8: renders "Ends at grade 8" (needsDivisions)
      'southlake-christian': '$136,100',
    },
    subs: {
      cannon: '(2026–27 rates · grades 5–12)',
      'charlotte-christian': '(2026–27 rates · grades 5–12)',
      'charlotte-country-day': '(2026–27 rates · grades 5–12)',
      'charlotte-latin': '(2026–27 rates · grades 6–12)',
      'covenant-day': '(2026–27 rates · grades 6–12)',
      'carmel-christian': '(2026–27 rates · grades 6–12)',
      'davidson-day': '(2026–27 rates · grades 5–12)',
      'hickory-grove-christian': '(2026–27 rates · grades 6–12)',
      'gaston-day': '(2026–27 rates · grades 5–12)',
      'providence-day': '(2026–27 rates · grades 6–12)',
      'southlake-christian': '(2026–27 rates · grades 5–12)',
    },
    quals: {
      'charlotte-latin': { kind: 'scope', text: 'Seven years: three at the Grades 6–8 band and four at Grades 9–12, all at 2026–27 rates.' },
      'hickory-grove-christian': { kind: 'scope', text: 'Seven years: three at Grades 6–8 and four at Grades 9–12, at the school’s own 2026–27 rates.' },
      'gaston-day': { kind: 'scope', text: 'Eight years: four at 5th–8th and four at 9th–12th, using the school’s all-in bands (tuition plus fees) for 2026–27.' },
      'providence-day': { kind: 'scope', text: 'Seven years at the Grades 6–12 band, all at 2026–27 rates.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'Eight years: two at Grades 5–6, two at Grades 7–8 and four at Grades 9–12, at 2026–27 rates.',
      },
    },
  },
  {
    topic: 'financial-aid-tuition',
    key: 'run-912',
    needsDivisions: ['upper'],
    label: 'Grades 9–12, at today’s rates',
    note: 'Four years at the grades 9–12 band at today’s published rate; tuition only, not a projection.',
    noLead: true,
    compareOnly: true,
    values: {
      cannon: '$128,280',
      'charlotte-christian': '$108,220',
      'charlotte-catholic': '$86,248',
      'charlotte-country-day': '$136,300',
      'charlotte-latin': '$146,000',
      'covenant-day': '$91,160',
      'carmel-christian': '$75,000',
      'davidson-day': '$107,640',
      'hickory-grove-christian': '$56,400',
      'gaston-day': '$93,240',
      'providence-day': '$145,300',
      'charlotte-prep': null, // ends at grade 8: renders "Ends at grade 8" (needsDivisions)
      'trinity-episcopal': null, // ends at grade 8: renders "Ends at grade 8" (needsDivisions)
      'southlake-christian': '$71,600',
    },
    subs: {
      cannon: '(2026–27 rates · grades 9–12)',
      'charlotte-christian': '(2026–27 rates · grades 9–12)',
      'charlotte-catholic': '(2026–27 rates · grades 9–12)',
      'charlotte-country-day': '(2026–27 rates · grades 9–12)',
      'charlotte-latin': '(2026–27 rates · grades 9–12)',
      'covenant-day': '(2026–27 rates · grades 9–12)',
      'carmel-christian': '(2026–27 rates · grades 9–12)',
      'davidson-day': '(2026–27 rates · grades 9–12)',
      'hickory-grove-christian': '(2026–27 rates · grades 9–12)',
      'gaston-day': '(2026–27 rates · grades 9–12)',
      'providence-day': '(2026–27 rates · grades 9–12)',
      'southlake-christian': '(2026–27 rates · grades 9–12)',
    },
    quals: {
      'charlotte-catholic': { kind: 'scope', text: 'Four years at the Community rate ($21,562), the figure the Upper School row shows. A participating Catholic family would pay $60,164 over the same four years, and an international student $94,248.' },
      'hickory-grove-christian': { kind: 'scope', text: 'Four years at the Grades 9–12 band ($14,100), the school’s own 2026–27 rate.' },
      'gaston-day': { kind: 'scope', text: 'Four years at the 9th–12th all-in band (tuition plus fees, as the school’s own schedule totals it) for 2026–27.' },
      'providence-day': { kind: 'scope', text: 'Four years at the Grades 6–12 band ($36,325), the same figure the school’s Financial Aid report gives for a 9–12 run.' },
    },
  },
  {
    topic: 'financial-aid-tuition',
    key: 'pct-aid',
    label: '% receiving aid',
    note: 'Share of students/families receiving aid as the school states it. “~” where the school says “approximately”; year/denominator vary — see the school’s report. Charlotte Christian, Charlotte Catholic, Covenant Day, Carmel Christian, Davidson Day & Hickory Grove Christian do not publish this.',
    values: {
      cannon: '24%', // 24% of students, 2025–26 · restated, undated, in the 2026–27 profile
      'charlotte-christian': null, // share receiving aid not published
      'charlotte-catholic': null, // MACS publishes aid diocese-wide only, never per school. No Form 990 exists either — EIN 56-1779865 is IRS-exempt as a religious organization. Permanent
      'charlotte-country-day': '~20%', // 20% of students receiving aid ($9.4M) — 2026–27 School Profile, undated within it
      'charlotte-latin': '14%', // 14% of students (strategic plan)
      'covenant-day': null, // school publishes no share; a third-party ~20% was removed 2026-11-10 (official sources only)
      'carmel-christian': null, // school publishes no share; a third-party ~20% was removed 2026-11-10 (official sources only)
      'davidson-day': null, // share on aid not published
      'hickory-grove-christian': null, // church ministry (990-exempt) — no aid share published or derivable
      'gaston-day': '26%', // the school's own 2025-26 Academic Profile (need-based tuition assistance)
      'providence-day': '~21%', // ~21% of families (undated)
      'charlotte-prep': '10%', // 10% of FAMILIES, 2024–25, the school's own figure
      'trinity-episcopal': '31%', // 31% of students, 2026–27 School Profile (excludes Tuition Remission)
      'southlake-christian': '~10%', // "nearly 10%" of students receiving aid, 2025-26 profile; the Upper School Quick Facts sheet says 14% received assistance and the 2026-27 handbook says about 20% of families qualify
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'Share of students receiving aid in 2025–26.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Approximately 20% of the student body, per the 2026–27 School Profile and the tuition page. The tuition page says $9.4M to 341 students; Fast Facts says $10.1M to 347. The school does not date either figure.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: '14% of students, from the school’s strategic plan.',
      },
      'providence-day': {
        kind: 'scope',
        // VERIFY (dev note, 2026-12-03): gone from the rebuilt /admissions/tuition page.
        text: 'Approximately 21% of families, from the school’s tuition page as last published in Nov 2026. It is a share of families rather than of students, and the school did not date it.',
      },
      'charlotte-prep': { kind: 'scope', text: '10% of families received tuition assistance in 2024–25, the school’s own figure. It is a share of families, not of students.' },
      'trinity-episcopal': { kind: 'scope', text: '31% of students received financial support in 2026–27, per the school’s 2026–27 School Profile. The figure leaves out tuition remission, a tuition benefit for employees.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school’s 2025–26 profile says nearly 10% of students were receiving aid that year, and its Upper School Quick Facts sheet for the same year says 14%. Its 2026–27 handbook says about 20% of families qualify, on average.',
      },
    },
  },
  {
    topic: 'financial-aid-tuition',
    key: 'aid-awarded',
    label: 'Aid awarded / year',
    note: 'Total tuition assistance awarded, most recent year the school states a figure. Charlotte Christian, Charlotte Catholic, Covenant Day, Carmel Christian, Davidson Day, Gaston Day, Hickory Grove Christian & SouthLake Christian do not publish a total.',
    values: {
      cannon: '$3.0M', // $3,000,000 in 2025–26 · restated, undated, in the 2026–27 profile
      'charlotte-christian': null, // total awarded not published
      'charlotte-catholic': null, // diocese-wide only; see pct-aid — MACS is 990-exempt as a religious organization
      'charlotte-country-day': '$9.4M', // $9.4M to 20% of students — 2026–27 School Profile, undated within it
      'charlotte-latin': '$3.25M', // $3.25M, 2024–25
      'covenant-day': null, // structural dead end: a church ministry exempt from Form 990 — no filing exists to find
      'carmel-christian': null, // not published (school is church-exempt, files no 990)
      'davidson-day': null, // aid budget not published
      'hickory-grove-christian': null, // church ministry exempt from Form 990 — no filing exists to find
      'gaston-day': null, // no total aid budget published in dollars
      'providence-day': '$3.68M', // $3,683,971 (2017–18, most recent published)
      'charlotte-prep': '$477K', // $476,679, Form 990, fiscal year ending June 2025 (49 students)
      'trinity-episcopal': '$2.14M', // $2,139,114, 2026–27 School Profile (excludes Tuition Remission)
      'southlake-christian': null, // confirmed not published: no total on the tuition, aid or giving pages, in the handbook or the profile, and the school files no Form 990 (IRS: religious organization)
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: '$3,000,000 in tuition assistance awarded in 2025–26.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: '$9.4M in financial aid to about 20% of students, per the 2026–27 School Profile. The tuition page gives the same $9.4M, to 341 students, while Fast Facts says $10.1M to 347. The school does not say which year either figure covers.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: '$3.25M awarded in 2024–25.',
      },
      'providence-day': {
        kind: 'scope',
        text: '$3,683,971 — the most recent figure the school publishes, from 2017–18, so it is older than the others shown here.',
      },
      'charlotte-prep': { kind: 'scope', text: '$476,679 in tuition assistance to 49 students in the fiscal year ending June 2025. It comes from the school’s IRS Form 990, where it is listed as a reduction in tuition. The school’s own pages publish no total.' },
      'trinity-episcopal': { kind: 'scope', text: '$2,139,114 in financial support awarded in 2026–27, per the school’s 2026–27 School Profile. It leaves out tuition remission, a tuition benefit for employees.' },
    },
  },
  {
    topic: 'financial-aid-tuition',
    key: 'avg-award',
    label: 'Average award',
    note: 'Average aid grant where the school publishes one. Most schools publish neither an average nor a median.',
    values: {
      cannon: null, // average award not published
      'charlotte-christian': null, // average/median not published
      'charlotte-catholic': null, // diocese-wide only; see pct-aid
      'charlotte-country-day': null, // average/median not published
      'charlotte-latin': '$17,900', // average award, 2024–25
      'covenant-day': null, // not published, and no Form 990 exists to derive one from
      'carmel-christian': null, // not published
      'davidson-day': null, // average/median not published
      'hickory-grove-christian': null, // church ministry (990-exempt) — no average published or derivable
      'gaston-day': null, // no average award published
      'providence-day': '$13,695', // average grant (2017–18, most recent published)
      'charlotte-prep': null, // no average published; the 990 total is not divided by its student count
      'trinity-episcopal': null, // no average published
      'southlake-christian': null, // confirmed not published (same pages)
    },
    quals: {
      'charlotte-latin': {
        kind: 'scope',
        text: 'Average aid award in 2024–25.',
      },
      'providence-day': {
        kind: 'scope',
        text: '$13,695 average grant, from 2017–18 — the most recent year the school publishes an average, so it is older than the Charlotte Latin figure beside it.',
      },
    },
  },

  // ============================ The Arts ============================
  // From each school's The Arts research note (verified July 2026).
  {
    topic: 'the-arts',
    key: 'program-span',
    label: 'Program span',
    note: 'Grade span of the arts program as each school states it.',
    // Every school ends at 12, so the only real distinction is where the
    // program STARTS — earliest wins. The default reading found no distinction
    // at all (five schools tie at 12) except to tint Davidson Day for the
    // literal 2 in "Age 2–Gr 12", which was the right answer by accident.
    compareAs: 'range-start',
    values: {
      cannon: 'JrK–12',
      'charlotte-christian': 'JK–12',
      'charlotte-catholic': '9–12', // CCHS is a high school only — the sole 9-12 school on this roster, so its arts ladder starts where other schools' are already mature
      'charlotte-country-day': 'JK–12',
      'charlotte-latin': 'TK–12',
      'covenant-day': 'JK–12',
      'carmel-christian': 'K–12', // arts integrated in the early grades (the arts page says K-4, the elementary guide music through 5), electives from grade 5
      'davidson-day': 'Age 2–Gr 12',
      'hickory-grove-christian': 'TK–12',
      'gaston-day': 'PS–Grade 12', // drama from grade 2; integrated arts from preschool
      'providence-day': 'TK–12',
      'southlake-christian': 'JK–12',
    },
    quals: {
      'charlotte-catholic': {
        kind: 'range',
        text:
          'Charlotte Catholic is a high school only — the single 9-12 school on this roster. Every other school here spans PK or K through 12, so its arts ladder begins where theirs are already several years established.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'Arts run from preschool through grade 12: in the Early/Lower School music, art and drama are coordinated with classroom units of study, and drama classes begin as early as second grade.',
      },
      cannon: {
        kind: 'scope',
        text: 'Arts are offered from Junior Kindergarten (JrK) through grade 12, across all three divisions.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Arts are offered from Junior Kindergarten (JK) through grade 12.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Arts are offered from Junior Kindergarten (JK) through grade 12.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'Arts are offered from Transitional Kindergarten (TK) through grade 12.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'Arts are offered from Junior Kindergarten (JK) through grade 12 — art is integrated in JK–K and becomes sequential from grade 1.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Arts run from age 2 through grade 12, reaching down to the earliest early-childhood years.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Arts are offered from Transitional Kindergarten (TK) through grade 12.',
      },
      'carmel-christian': {
        kind: 'range',
        text: 'Arts run K–12. The school says every K–4 student takes music and art, with electives from grade 5 up. The 2026–27 elementary guide lists music for every grade through 5.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Arts are offered from Transitional Kindergarten (TK) through grade 12. Visual art and music class come first, widening into band, choir, theatre and a leveled studio track by high school.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Arts run from Junior Kindergarten (JK) through grade 12. Art and music are weekly classes in the Lower School, and the Upper School has ensembles and studio courses for credit.',
      },
    },
  },
  {
    topic: 'the-arts',
    key: 'signature-recognition',
    label: 'Signature recognition',
    note: 'The most notable arts recognition or distinction named in each school’s note (measured differently per school).',
    // Prose naming a different KIND of distinction per school — a festival, a
    // Blumey award, a participation rate. Three of the six parse to nothing at
    // all and so could never be tinted; the default reading handed the row to
    // Latin's "80%+ participation" purely for carrying a number.
    noLead: true,
    values: {
      cannon: '15 Blumey finalists', // the card's ledger: five finalist places in each of 2023, 2025 and 2026 (plan consistency5, CAN-U4). NCTC is participation only
      'charlotte-christian': 'Blumey Best Musical (2013)', // Wells Fargo Best Musical for Oklahoma! (2013), one of four awards that year; https://www.blumenthalarts.org/news/detail/announcing-2013-blumey-award-winners
      'charlotte-catholic': '15 Blumey finalists', // five finalist places in each of 2024, 2025 and 2026, no win in 2025 or 2026 (plan consistency5, the user's call 2026-11-23; the qual gives all fifteen)
      'charlotte-country-day': '2 Blumey wins (2022)', // Best Choreography + Best Direction 2022; replaces the school's 31+ nominations claim, which the lists do not rebuild (user ruling 2026-11-22)
      'charlotte-latin': '80%+ participation', // 80%+ of students participate in the arts
      'covenant-day': '2 Blumey wins', // Best Featured Performer 2013 + Student Critic Award 2016; 8 recognitions 2013-2019
      'carmel-christian': '2026 Blumey — Best Actress', // [name withheld], Footloose; advances to the Jimmy Awards
      'davidson-day': '5 Blumey finalists (2026)', // Big Fish, five finalists — the-arts/davidson-day Blumey Verification 2026 (plan consistency4, DD-T5)
      'hickory-grove-christian': '2025–26 Blumey finalists', // five finalists both years (Seussical, The Little Mermaid), one nominee in 2025; no win
      'gaston-day': '6-yr superior ratings', // chorus "superior" in regional adjudications over six years; plus UNCSA and Governor's School admissions
      'providence-day': 'Blumey recognition', // repeated Blumey Awards recognition
      'southlake-christian': '2 Blumey nominations (2014)', // Blumenthal Arts' own 2014 nominee list: The Wizard of Oz, Best Actor and Best Supporting Actress; names withheld
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'Fifteen Blumey finalist places across three years, five in each of 2024, 2025 and 2026. Two students placed in two of those years. The shows were Phantom of the Opera, Fiddler on the Roof and The Wizard of Oz. The 2026 five were finalists rather than top-six nominees, and there was no CCHS win in 2025 or 2026.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'The school says its chorus students earned superior ratings in regional adjudications across six years. It does not list them by year or say who the judges were. Students have also gained admission to the UNC School of the Arts and to Governor\'s School.',
      },
      cannon: {
        kind: 'scope',
        text: 'Cannon had fifteen Blumey finalist placements in 2023, 2025 and 2026. No win is listed. Cannon also enters the NCTC play festival each year.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Won the Wells Fargo Best Musical Award at the 2013 Blumeys for Oklahoma!, one of four awards that year. The Blumeys are the Charlotte region’s high-school musical-theatre awards.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Country Day won Best Choreography and Best Direction in 2022 at the Blumey Awards, the Charlotte region’s high-school musical-theater awards. The school also reports 31+ nominations across all years.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'The school says over 80% of students take part in the arts. It also has individual Blumey wins (Best Actress, 2022).',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'Two wins at the Blumey Awards — Best Featured Performer (2013) and the Student Critic Award (2016) — within eight recognitions from 2013–2019, plus a 2025 National Shakespeare Competition finalist. The Blumeys are the Charlotte region’s high-school musical-theatre awards.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Repeated recognition at the Blumey Awards, the Charlotte region’s high-school musical-theatre awards.',
      },
      'carmel-christian': {
        kind: 'scope',
        text: 'The 2026 Blumey Award for Best Actress — a student, for Footloose. The winner advances to the national Jimmy Awards.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Five Blumey Award finalists in 2026 for Big Fish: Best Actor, Best Actress, Best Supporting Actor, Best Supporting Actress and Best Featured Performer. No win is recorded. The Blumeys are the Charlotte region’s high-school musical-theater awards.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Five Blumey Award finalists in each of two seasons: Seussical (2025), with a top-six Best Featured Performer nominee, and Disney’s The Little Mermaid (2026). Three performers recur. No outright win is published. The Blumeys are the Charlotte region’s high-school musical-theatre awards.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Two acting nominations for The Wizard of Oz at the 2014 Blumey Awards, from Blumenthal Arts’ own nominee list. The school is not on the list of schools taking part in the 2026 awards, and its own pages name no arts award. The Blumeys are the Charlotte region’s high-school musical-theatre awards.',
      },
    },
  },
  {
    topic: 'the-arts',
    key: 'advanced-arts-coursework',
    label: 'Advanced coursework',
    note: 'Advanced (AP/IB) arts coursework offered, where the note names it.',
    values: {
      cannon: 'AP Studio Art',
      'charlotte-christian': '2 AP + 9 Honors', // 2026–27 profile, p.3 Fine Arts: AP Art History, AP Art & Design + 9 Honors (incl. Broadcasting). B (plan consistency3, CC-S3): the 2026–27 curriculum guide also lists AP Music Theory and two more Honors ensembles; both are named in the qual, no value picked.
      'charlotte-catholic': '1 AP + 12 Honors', // AP Studio Art is the only AP arts course — no AP Music Theory, no AP Art History, confirmed by sweeping all 199 courses. An AP-only count would misread a 39-course department
      'charlotte-country-day': 'AP + IB', // AP and IB arts pathways (rare dual offering)
      'charlotte-latin': '1 AP', // AP Music Theory ("Music Theory AP"), the one AP among the Upper School course page's arts courses; re-read 2026-11-22 (plan consistency4 LAT-T8)
      'covenant-day': 'AP Studio Art', // + Honors Studio Art and Honors Auditioned Theatre
      'carmel-christian': '1 AP + 3 Honors', // AP 2-D Art & Design, Honors Art III, Honors Art IV, Honors Acting Studio (course offerings; plan consistency CAR-22)
      'davidson-day': 'AP Studio Art', // the 2026-27 catalog; the 2026-27 profile does not print it — both named in the qual, no winner picked (plan consistency4, DD-T5)
      'hickory-grove-christian': 'AP 2D Studio Art', // atop the Art I–IV studio sequence; the school's own course name (live Visual Arts page + 2026–27 catalog, checked 2026-11-10)
      'gaston-day': 'Visual Art IV (H)', // the terminal visual-arts course — there is no AP Studio Art or AP Art History in the profile's table
      'providence-day': '3 AP arts', // AP Art and Design, AP Art History, AP Music Theory
      'southlake-christian': null, // no AP, IB or Honors arts course on the 2026-27 course sheet or in the 2025-26 profile (confirmed null)
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'AP Studio Art is the only AP arts course among the 199 courses in the curriculum guide. There is no AP Music Theory and no AP Art History. Still, the arts department is the largest in the school, with 39 courses.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'Visual Art IV (H) is the top arts course. The profile lists no AP Studio Art or AP Art History, so the highest level is an Honors course, which adds +0.50, rather than an AP, which adds +1.0.',
      },
      cannon: {
        kind: 'scope',
        text: 'AP Studio Art is the one AP arts course. Advanced Topics: Art History carries the same weight.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Offers both AP and IB arts pathways.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'AP Studio Art tops the visual path (Intro to Art → Art 2/3 → Honors Studio Art → AP Studio Art). On the performing side, the advanced courses are Choir Honors, Symphonic Band Honors and Honors Auditioned Theatre.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'AP Music Theory is the only AP arts course. The Upper School course list has no AP studio art.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Three AP arts courses: AP Art and Design, AP Art History, and AP Music Theory.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'The school’s 2026–27 profile lists two AP arts courses, AP Art History and AP Art & Design. It also lists nine Honors Fine Arts courses: Acting Studio, Art III, Broadcasting, Upper School Choir, Digital Design and Animation II, Digital Music II, Jazz Band, Orchestra and Wind Ensemble. The 2026–27 curriculum guide also lists AP Music Theory (no description) and two more Honors ensembles, Chamber Ensemble and UKnight Worship.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The 2026–27 course catalog lists one arts AP, AP Studio Art, which needs department approval. The 2026–27 School Profile’s course list does not print it.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The advanced arts course the school names is AP 2D Studio Art (AP 2-D Art & Design), atop the Art I–IV studio sequence. It is a 15-piece body of work; the school publishes no AP score results.',
      },
    },
  },
  {
    topic: 'the-arts',
    key: 'ensembles',
    label: 'Ensembles / offerings',
    note: 'Count or breadth of ensembles / arts offerings as each note describes them.',
    values: {
      cannon: '3 pillars', // Visual Arts, Music, Theater
      'charlotte-christian': '40+ electives', // 40+ arts electives across four areas
      'charlotte-catholic': '12 ensembles', // 12 named ensembles carrying course codes; Marching Band, Symphonic Band and Jazz Band also run without a code of their own
      'charlotte-country-day': '8 ensembles', // 8 vocal/instrumental groups
      'charlotte-latin': '3 ensembles', // Band, Orchestra, Concert Choir, each "Grades 5-12" on /the-arts/performing; re-read 2026-11-22 (plan consistency4 LAT-T8)
      'covenant-day': '9 ensembles', // Children's Choir, MS Band/Choir/Worship, Symphonic Band, HS Choir/Worship/A Cappella + gr.5 intro
      'carmel-christian': '3', // Symphonic Band, Choir, Ignite Band, per the arts page; the 2027-28 guide lists no HS choir (named in the qual)
      'davidson-day': '2 ensembles', // Contemporary Ensemble + the auditioned Theatre Performance Ensemble, 2026-27 catalog (plan consistency4, DD-T5)
      'hickory-grove-christian': '3 ensembles', // HS: Concert Band, Chapel Band, High School Choir (no orchestra); Jazz Band dropped 2026-11-10 — not on the live site or the 2026–27 catalog
      'gaston-day': '3 ensembles', // Upper School: Band, Concert Choir, Vocal Performance Ensemble (the high-school basis; the MS Instrumental Ensemble and Chorus are named in the qual)
      'providence-day': '6 ensembles', // 3 curricular (Band, Orchestra, Chorus) + 3 auditioned (Jazz Ensemble, A Cappella, The ChargHers), as the Arts tile counts them
      'southlake-christian': '3 ensembles', // Upper School: Chapel Band, Concert Choir, Symphonic Band (2026-27 sheet); MS Choir and Band named in the qual
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'Twelve named ensembles carry their own course codes across choral, band and percussion. Marching Band, Symphonic Band and Jazz Band also operate without a course code of their own, Jazz Band as an after-school group.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'Three Upper School ensembles: Band, Concert Choir and the Vocal Performance Ensemble. Band and Concert Choir also carry fine-arts credit. The Middle School has its own Instrumental Ensemble and Chorus.',
      },
      cannon: {
        kind: 'scope',
        text: 'The program is organized around three pillars — Visual Arts, Music, and Theater — rather than counted as a number of ensembles.',
      },
      'charlotte-christian': {
        kind: 'minimum',
        text: 'The school says it has 40+ arts electives across four areas. That is a minimum, not an exact count.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'Band, Orchestra and Concert Choir, each offered in grades 5–12. The Community Chorale and the Acapella Club are not counted.',
      },
      'carmel-christian': {
        kind: 'scope',
        text: 'The high school has three ensembles on its arts page: Symphonic Band, Choir and Ignite Band. The two bands are also courses in the 2027–28 Course Description Guide; the choir is not.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Eight vocal and instrumental groups across Middle and Upper School, spanning auditioned honors ensembles and entry-level groups.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'Nine named ensembles across the divisions. The CDS Children’s Choir is grades 3–5 on the music page and 4–5 on the Lower School page. Middle School has MS Band, MS Choir and MS Worship Band. High School has Symphonic Band, HS Choir, HS Worship Band and HS A Cappella. The grade-5 intro ensembles complete the nine. There is also a Tri-M Music Honor Society chapter. Worship bands at both MS and HS set the program apart.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Three curricular ensembles (Band, Orchestra, Chorus) and three auditioned groups (Jazz Ensemble, A Cappella, The ChargHers).',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Two Upper School ensembles that carry credit: Contemporary Ensemble, a rock band open to all, and the auditioned Theatre Performance Ensemble, a theater company.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Three named high-school ensembles — Concert Band, Chapel Band and High School Choir. The school does not list an orchestra at any level.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Three Upper School ensembles, each taught as a course for credit: Chapel Band, Concert Choir and Symphonic Band. The Middle School has its own Choir and Band.',
      },
    },
  },

  // ============================ Student Clubs ============================
  // From each school's Student Clubs note (verified July 2026). The total-club
  // count now SHIPS as the first row below: the per-cell provenance tooltip
  // (quals) resolves the objection that once dropped it — the counts are defined
  // inconsistently (exact vs range vs documented minimum), but each cell now
  // discloses exactly what it counts on hover/focus, and the ≥ prefix + verbatim
  // ~45–50 range make a floor or range visible without the tooltip. The
  // competitive-club count tile stays dropped: only one school publishes one, so
  // it still does not compare cleanly.
  {
    topic: 'student-clubs',
    key: 'us-organizations',
    label: 'Upper School student organizations',
    note: 'Clubs, honor societies, and student-led organizations in the Upper School. Each school counts differently — hover a figure for what it includes.',
    // Country Day publishes a RANGE ("~45–50"), which the default reading
    // concatenated into 4550 and tinted over Providence Day's 77. Rank the
    // range on its midpoint so it competes as the count it represents.
    compareAs: 'range-mid',
    values: {
      cannon: '≥21', // 9 named US orgs (Honor Council added 2026-11-22, plan consistency5) + 12 US honor societies (NHS chapter 2025); no chartered directory published
      'charlotte-christian': '23', // 23 named US orgs (part of 38 across JK–12)
      'charlotte-catholic': '61', // the 2026–27 clubs directory, read in Chrome 2026-12-06 (plan consistency7, CCHS-W1) — 6 categories: Education 16, Service 12, Community 7, Culture 5, Sports 13, General Interest 8. It was 76 in the 2025–26 directory. The school profile's 'over 50' is a round prose figure
      'charlotte-country-day': '~45–50', // school publishes a range; only 11 confirmed by name
      'charlotte-latin': '25', // 22 of the 27 listed US clubs (5 arts/writing clubs excluded, as at PD) + 3 groups listed separately
      'covenant-day': '≥10', // school-named Upper School groups only (user, 2026-11-10, plan plainclubs): 5 clubs/teams + 5 honor societies; the third-party roster was removed
      'carmel-christian': '~5', // standing HS bodies: NHS, Beta, Spanish Honor Society, Student Council, Timothy Project
      'davidson-day': '≥3', // school-named Upper School groups only (user, 2026-11-10, plan plainclubs); the 9 PrivateSchoolReview clubs were removed
      'hickory-grove-christian': '≥4', // school-named high school groups only (user, 2026-11-10, plan plainclubs); the 27-org PrivateSchoolReview roster was removed
      'gaston-day': '≥9', // school-named only (user ruling 2026-11-10, plan thespianname; iGEM dropped 2026-11-22, plan consistency4): 8 clubs/organizations + NHS named on gastonday.org and the Academic Profiles; the 20 third-party-only entries were removed. A floor — students may start clubs
      'providence-day': '79', // official 25–26 US list (77, 5 arts clubs excluded) + 2 clubs named on the Upper School IDEAS page, 2026-12-03
      'southlake-christian': '≥14', // school-named Upper School groups: 9 on the Co-curriculars page + Bible Study, Windy Gap Leadership Committee, Student Life (Upper School page) + Model UN, Student Ambassadors (2025-26 profile). A floor: the school says clubs vary year to year
    },
    quals: {
      'charlotte-catholic': {
        kind: 'official',
        text:
          'Counted from the 2026–27 clubs directory across its six categories: Education 16, Service 12, Community 7, Culture 5, Sports 13 and General Interest 8. The school profile gives a rounder number, over 50 club opportunities.',
      },
      cannon: {
        kind: 'minimum',
        text: 'Cannon does not publish a full club directory, so the real number may be higher. We counted 9 named Upper School organizations plus its 12 Upper School honor societies. The school has also announced a Science National Honor Society chapter, which is not counted here. Clubs change from year to year.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Counts the 23 named organizations in the Upper School across four categories. Across JK–12 the school names 38; only the Upper School band is used here for a like-for-like comparison.',
      },
      'charlotte-country-day': {
        kind: 'range',
        text: 'The school gives a range rather than a full list. It mentions nearly 50 clubs on its Upper School page, and 45 different clubs and activities in its 2025–26 profile. The club catalog names 11; the school also names nine affinity groups, one of them in both lists.',
      },
      'covenant-day': {
        kind: 'minimum',
        text: 'Covenant Day does not publish a club directory, so the real number may be higher. We counted the 10 Upper School groups the school names on its own pages: Mock Trial, Student Council, Covenant Crazies, the ContainIt team, High School A Cappella and five honor societies.',
      },
      'davidson-day': {
        kind: 'minimum',
        text: 'Davidson Day does not publish an Upper School club list, so the real number may be higher. We counted the Upper School groups the school names on its own pages: the Upper School Belonging Council, the Upper School Community Engagement Council and the National Honor Society.',
      },
      'providence-day': {
        kind: 'official',
        text: '77 clubs from the school’s official 2025–26 Upper School club list, with 5 arts clubs excluded for a clean count, plus two more its Upper School IDEAS page names (Dec 2026).',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: '22 of the 27 clubs on the school’s list, plus three groups it lists separately: the Service Council, Blessings in a Backpack and Student Council. The five arts and writing clubs are left out, as in Providence Day’s count.',
      },
      'carmel-christian': {
        kind: 'minimum',
        text: 'The high school’s standing student groups: National Honor Society, National Beta Club, Spanish Honor Society, Student Council and the Timothy Project. Other clubs are started by students, who apply to form them, so no fixed list is published.',
      },
      'hickory-grove-christian': {
        kind: 'minimum',
        text: 'Hickory Grove does not publish a club list, so the real number may be higher. We counted the 4 high school groups the school names on its own pages: the International Thespian Society, Chapel Band, discipleship groups and the yearbook and broadcast.',
      },
      // Added by plan plainclubs (2026-11-10): the ≥10 floor shipped in #478 without a tip.
      'gaston-day': {
        kind: 'minimum',
        text: 'Gaston Day does not publish a full club list, so the real number may be higher. We counted the 9 organizations it names on its website and Academic Profiles. They are VEX Robotics, 3-D Printing Club, Blutopia, Yearbook, Upper School Student Government, Peer Mentoring, Green Team, International Council and the National Honor Society.',
      },
      'southlake-christian': {
        kind: 'minimum',
        text: 'SouthLake Christian says its Upper School clubs are led by students and change from year to year, so the real number may differ. We counted the 14 groups it names on its own pages and in its 2025–26 profile, from Student Mission Fellowship and two honor societies to Speech & Debate and Chess Club. Its Quick Facts sheet says “over 10” clubs.',
      },
    },
  },
  {
    topic: 'student-clubs',
    key: 'flagship-result',
    label: 'Flagship result',
    note: 'The single most notable competitive club achievement we know of for each school.',
    // Prose, with no orderable quantity in it: "Battle of Books 1st" and
    // "DECA → ICDC ’26" are different competitions, not two scores on one
    // scale. The default reading ranked whichever achievement happened to
    // contain the largest number — "FLL Worlds top 100" won on the 100, and
    // "Debate top-20 US" scored NEGATIVE twenty off the hyphen.
    noLead: true,
    values: {
      cannon: 'FLL Worlds top 100', // FIRST Lego League World Championship, top 100 of 32,000+ (2024 & 2025)
      'charlotte-christian': 'Chess 2nd place', // MS Chess team 2nd at tournament
      'charlotte-catholic': '15 Blumey finalists', // 2024 to 2026, the same count as signature-recognition. The strongest recent result. The only competitive alternative found is Speech & Debate state runner-up from 2017 — nine years old, older than anything else shipped
      'charlotte-country-day': 'Model UN — 6 awards', // MUNCH 2025: 6 awards incl. 4 Outstanding Delegate
      'charlotte-latin': 'Debate top-20 US', // NSDA Schools of Excellence — top 20 nationally
      'covenant-day': 'Mock Trial art 2nd NC', // courtroom artist: regional champion, 2025 state runner-up
      'carmel-christian': '2022 NCISAA 4A basketball title', // def. Greensboro Day 71-66 (Cade Tyson 31 pts)
      'davidson-day': null, // no school-published competitive club result; the Battle of the Books regional first place appears on no davidsonday.org page (removed 2026-11-10, plan plainclubs)
      'hickory-grove-christian': null, // no competitive club result published in any source (confirmed null)
      'gaston-day': 'VEX Nationals qualifier (2023)', // 2025-26 profile; iGEM dropped 2026-11-22, no proof it is still active (plan consistency4)
      'providence-day': 'DECA → ICDC ’26', // DECA advanced to national ICDC 2026
      'southlake-christian': null, // no competitive club result published on any school page or document read (confirmed null)
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'Fifteen Blumey finalist places across three years, five in each of 2024, 2025 and 2026, with no win in 2025 or 2026. It is the strongest recent competitive result. The Speech & Debate team was also a state runner-up in 2017.',
      },
      'gaston-day': {
        kind: 'official',
        text: 'The school’s VEX Robotics club qualified for TSA VEX Nationals in 2023, its first year competing. It is the strongest result the school publishes for a current club.',
      },
      cannon: {
        kind: 'scope',
        text: 'The Brainy Yaks robotics team finished in the top 100 of more than 32,000 teams at the FIRST LEGO League World Championship, in back-to-back years (2024 and 2025).',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'The Middle School Chess team placed 2nd at a tournament, the most notable competitive club result published for the school.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'The Model UN team earned 6 awards at the MUNCH 2025 conference, including 4 Outstanding Delegate honors.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'The debate program was named to the NSDA Schools of Excellence — a top-20 ranking nationally.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'A courtroom artist on the Covenant Day Blue Mock Trial team won the NC Mock Trial courtroom-artist regional (Hickory). The same student was the 2025 State Champion Courtroom Artist runner-up, the program’s clearest statewide result.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'The DECA business team advanced to the national International Career Development Conference (ICDC) in 2026.',
      },
      'carmel-christian': {
        kind: 'scope',
        text: 'The 2022 NCISAA 4A boys basketball state title (def. Greensboro Day 71–66; Cade Tyson scored 31). The girls soccer team reached the 2026 4A final as runner-up.',
      },
    },
  },
  {
    topic: 'student-clubs',
    key: 'participation',
    label: 'Participation signal',
    note: 'A breadth-of-participation figure where the school publishes one (measured differently per school — see the school’s note). Charlotte Latin’s figure is sports participation.',
    values: {
      // Corrected Jul 2026: the ~15,000 figure came from the 2024-25 Student
      // Profile and is superseded. The live Upper School page says "almost
      // 10,000 service hours each year", and the 2025-26 Profile drops the stat
      // entirely — so this is scoped to the Upper School, the page carrying it.
      // See source-material/student-clubs/cannon/…Clubs Redesign Deep Research.md
      cannon: '~10k service hrs', // ~10,000 service hours/year (Upper School)
      'charlotte-christian': null, // no participation figure published
      'charlotte-catholic': '100% service', // structurally true rather than a survey result: 70 approved service hours over four years is a GRADUATION REQUIREMENT (10 hrs Fr, 20 So/Jr/Sr, >=5 parish hrs/yr, due March 1 on two school pages, April 1 in the 2026-27 Handbook)
      'covenant-day': null, // no club-participation figure published (the school's 82% figure is athletics)
      'carmel-christian': null, // no club-participation rate published
      'charlotte-country-day': '~50% mentor weekly', // ~half of juniors/seniors mentor weekly
      'charlotte-latin': '~90% play a sport', // ~90% in grades 7–12 play a sanctioned sport
      'davidson-day': null, // no participation figure published
      'hickory-grove-christian': null, // no club-participation rate published (PSR's "60% agree there are plenty of clubs" is a satisfaction survey, not participation)
      'gaston-day': null, // no club-participation rate published (the ~70% figure is SPORTS participation, grades 6-12)
      'providence-day': '~50% in service clubs', // service clubs engage ~half of Upper School
      'southlake-christian': null, // no club-participation figure published
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'The figure is 100% because every student must serve to graduate: 70 approved service hours over four years is a graduation requirement at CCHS. That is 10 hours in 9th grade and 20 in each of 10th-12th, with at least 5 parish hours a year. Hours are due March 1, or April 1 in the 2026–27 handbook.',
      },
      cannon: {
        kind: 'scope',
        text: 'About 10,000 service hours a year in the Upper School. You may have seen an older school-wide figure of ~15,000, which the school no longer uses on its site.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'About half of juniors and seniors mentor younger students weekly — a mentoring-participation figure rather than a club-membership one.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'About 90% of students in grades 7–12 play a sanctioned sport. This is a sports-participation figure, the breadth measure the school publishes.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Service clubs engage roughly half of the Upper School.',
      },
    },
  },

  {
    topic: 'after-school',
    key: 'latest-pickup',
    label: 'Latest pickup time',
    note: 'End of the Lower-School extended-care/aftercare day. Verify current hours with the school.',
    values: {
      // Sourced from each school’s after-school research note:
      'charlotte-country-day': '6:00 PM', // Extended Day, JK through grade 8, until 6 pm
      'charlotte-latin': '6:00 PM', // Hawks’ Club, 1:30–6:00 p.m.
      'covenant-day': '6:00 PM', // Extended Day, JK-8, last session 4:30–6:00 p.m.
      'carmel-christian': '6:00 PM', // After School / After YCC 3:00–6:00 PM
      'davidson-day': '6:00 PM', // Extended Care, 2:45–6:00 p.m.
      'hickory-grove-christian': '5:30 PM', // Afterschool (TK–5) & Study Hall (6–11), 2:30–5:30 p.m.
      'gaston-day': '5:30 PM', // the 2026-27 fee schedule (LS 3:00-5:30, MS 3:15-5:30) and the program page agree (re-read 2026-11-22)
      cannon: '6:00 PM', // After School Program, 3:00–6:00 p.m. on regular days
      'providence-day': '6:00 PM', // Extended Day (TK–5) and MS Clubhouse both close at 6:00
      // Charlotte Christian's divisions diverge: Lower School Extended Day runs
      // to 6:00 but Middle School stops at 5:00. This row asks for the
      // Lower-School hour (see `note`), so 6:00 is the answer to the question
      // posed — the Middle School caveat lives in the tooltip rather than
      // blanking the cell.
      'charlotte-christian': '6:00 PM', // LS Extended Day JK–4 to 6:00; MS grades 5–8 stop at 5:00
      'charlotte-catholic': null, // no referent — CCHS is a 9-12 school with no lower school. The MACS ASEP aftercare programme serves 'the K-8 children, full day preschoolers' and its roster names six K-8 schools with CCHS absent; the 90-page CCHS handbook has zero aftercare mentions
      'charlotte-prep': '5:30 PM', // K–8 After School Program and Early School Extended Day both end 5:30
      'trinity-episcopal': '6:00 PM', // Trinity Extended Day (TED), K–8, dismissal to 6:00
      'southlake-christian': '6:00 PM', // After School Care, JK–6, to 6:00 Mon–Thu and 5:30 on Friday (program page + 2026-27 New Family Guide)
    },
    quals: {
      'gaston-day': {
        kind: 'scope',
        text: 'The school’s 2026–27 fee schedule runs Lower School care 3:00–5:30 and Middle School care 3:15–5:30. Its After School Program page also says pickup is no later than 5:30 p.m.',
      },
      cannon: {
        kind: 'scope',
        text: 'The JrK–8 After School Program runs 3:00–6:00 p.m. on regular days. On early-dismissal days it runs 11:45 a.m.–4:00 p.m., ending two hours earlier than the 6:00 shown here.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: '6:00 p.m. is the Lower School figure. Extended Day (JK–4) runs until then, and the school says all of its care ends promptly at 6 p.m. Middle School (grades 5–8) is a separate program. It ends an hour earlier, at 5:00 p.m., with its own late fee from 5:01 p.m. Read this row as the Lower School hour, and confirm Middle School hours separately.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Extended Day serves JK through grade 8 until 6:00 p.m. Confirm current hours with the school.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Extended Day closes at 6:00 p.m. for every grade it serves — TK from 1:00, Kindergarten from 2:00, grades 1–5 from 3:00 — and the Middle School Clubhouse also runs to 6:00. Upper School has no published after-school program. Late pickup is billed at $1.00 per minute after 6:00 p.m.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'The Lower School’s Hawks’ Club aftercare runs 1:30–6:00 p.m. Confirm current hours with the school.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'The JK–8 Extended Day program’s last session runs 4:30–6:00 p.m., and free before-care starts at 7:30 a.m. Confirm current hours with the school.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'From the school’s archived 2020 Extended Care page (2:45–6:00 p.m., TT–8). The program pages have since been removed and K–4 now dismisses at 3:05, so confirm current hours.',
      },
      'carmel-christian': {
        kind: 'official',
        text: 'After School / After YCC care runs 3:00–6:00 PM; 6:00 PM is the latest published pickup.',
      },
      'hickory-grove-christian': {
        kind: 'official',
        text: 'The Afterschool program (TK–5) and Study Hall (grades 6–11) share one 2:30–5:30 p.m. window, so 5:30 p.m. is the latest pickup.',
      },
      'charlotte-prep': { kind: 'official', text: 'The K–8 After School Program runs from dismissal to 5:30 p.m., and the Early School’s Extended Day also ends at 5:30. There is no morning care.' },
      'trinity-episcopal': { kind: 'official', text: 'Trinity Extended Day runs from dismissal to 6:00 p.m. on regular school days, for every grade K–8. There is no morning care.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'After School Care for JK–6 runs until 6:00 p.m. Monday to Thursday and until 5:30 p.m. on Friday.',
      },
    },
  },

  // Cost of the most expensive published after-school arrangement at each school:
  // highest-priced grade band × latest pickup tier × five days a week. Rates come
  // from the July 2026 research pass in source-material/after-school/<school>/
  // ("Redesign Research 2026.md" — these SUPERSEDE the older Pricing.md files),
  // and every figure was re-verified against the school's live page on 2026-08-15.
  //
  // The schools bill in different units — annual, monthly, per semester — so each
  // headline is the school's OWN published figure in its OWN unit, never annualized
  // into a number no school publishes. Where a school bills monthly, the tooltip
  // carries a ×10-month estimate, worded as an estimate.
  //
  // "Most expensive" partly measures who dismisses earliest — a school whose TK
  // day ends at 1:00 p.m. sells five hours of care where a 3:00 p.m. dismissal
  // sells three — so every tooltip states the hours covered.
  {
    topic: 'after-school',
    key: 'aftercare-cost',
    label: 'Cost of after-school care',
    // No leader tint: this is a price, so the highest value is the worst one.
    noLead: true,
    note: 'The most expensive published arrangement: the highest-priced grade band, at the latest pickup tier, five days a week. Each cell shows a monthly cost with the year’s total beneath it, with two exceptions. Gaston Day’s is the weekly rate that school publishes, and SouthLake Christian’s is the daily rate that school publishes. The schools bill in different periods — monthly, per semester, annually — so a ≈ marks the figure we converted rather than the one that school publishes. Where a school bills monthly and publishes no month count, the year is 9 billing months. Where it publishes an annual or semester price, the monthly figure spreads it over 10 months. Read the per-cell notes before comparing. 2026–27 rates, except Cannon’s 2025–26.',
    values: {
      cannon: '≈$378/mo', // $3,784/yr ÷ 10 — Cannon publishes the ANNUAL figure only
      'charlotte-christian': '$325/mo', // JK–Grade 4 Extended Day to 6:00 p.m., 5 days/wk, 2026-27
      'charlotte-catholic': null, // no referent — this row measures the highest-priced grade band of a lower-school programme. See latest-pickup: CCHS is 9-12 and ASEP is K-8
      'charlotte-country-day': '$900/mo', // JK · 6:00 p.m. tier · 5 days/wk, 2026-27
      'charlotte-latin': '≈$930/mo', // $4,650/sem × 2 ÷ 10 — Latin publishes the SEMESTER figure only
      'covenant-day': '$744/mo', // JK/K to 6:00 p.m. = 3 stacked sessions × $248/mo, 5 days/wk
      'carmel-christian': '$245/mo', // After School / After YCC 5-day to 6:00 p.m., 2026-27
      'davidson-day': null, // publishes no extended-care pricing — its Extended Care page 404s
      'hickory-grove-christian': '≈$260/mo', // $2,600/yr ÷ 10 — the TK–5 annual price on the Tuition and Fees page (published since at least 2026-11-20, plan consistency HG-16); $35/day Adventure Days is a separate out-of-session program
      'gaston-day': '$100/wk', // Lower School weekly rate, 2026-27 fee schedule; MS $60/wk; drop-in $30/day LS and $15/day MS
      'providence-day': '$750/mo', // TK · 1–6 p.m. tier · 5 days/wk, 2026-27
      'charlotte-prep': '≈$590/mo', // $5,900/yr ÷ 10, Pre-Primary/Primary Extended Day 12:00–5:30, 2026–27
      'trinity-episcopal': '$380/mo', // TED monthly rate, every grade K–8, 2026–27
      'southlake-christian': '$20/day', // the daily rate in the 2026-27 New Family Guide (p. 37); $10 an hour; no weekly, monthly or yearly price published
    },
    tileBasis: {
      'charlotte-latin': 'TK/K · 5 days to 6:00 p.m. · $4,650 a semester',
      'charlotte-prep': 'Pre-Primary/Primary · 12:00–5:30 p.m. · $5,900 a year',
      'southlake-christian': 'JK–6 · a full afternoon, to 6:00 p.m. · or $10 an hour',
    },
    // The year's total under each monthly figure. Cannon's, Latin's and Hickory
    // Grove's are the schools' OWN published figures ($3,784/yr, $4,650/sem × 2,
    // $2,600/yr) and carry no ≈;
    // the others are estimates of a monthly rate (10 months, or 9 for Country Day
    // and Providence Day, matching their After School cards), so they do.
    subs: {
      cannon: '$3,784/yr', // published as an annual figure
      'charlotte-christian': '≈$2,925/yr', // $325 × 9 (X7 ruling: no month count published)
      'charlotte-country-day': '≈$8,100/yr', // $900 × 9, the months the school's own After School card assumes
      'charlotte-latin': '$9,300/yr', // $4,650 × 2 semesters, as published
      'covenant-day': '$6,696/yr', // the school's own "for 10 Months" annual table, 3 sessions × 5 days
      'carmel-christian': '≈$2,205/yr', // $245 × 9 published billing months
      'providence-day': '≈$6,750/yr', // $750 × 9, the months the school's own After School card assumes
      'hickory-grove-christian': '$2,600/yr', // published as an annual figure
      'charlotte-prep': '$5,900/yr',
      'trinity-episcopal': '≈$3,420/yr',
    },
    quals: {
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Hickory Grove publishes one annual price for TK–5, $2,600, billed annually in equal payments. The monthly figure above is that spread over 10 months, not a rate the school quotes. Grades 6–12 pay $1,300 a year. The single window runs 2:30–5:30 p.m.',
      },
      'gaston-day': {
        kind: 'scope',
        text: '$100/week is the Lower School (PS–4th) rate on the 2026–27 fee schedule, for care from 3:00 to 5:30. Middle School (5th–8th) is $60/week from 3:15. Drop-in is $30/day and $15/day. The school publishes no number of weeks, so the cell shows its weekly rate.',
      },
      cannon: {
        kind: 'scope',
        text: 'Cannon publishes one annual price, $3,784 — the monthly figure above is that spread over 10 months, not a rate the school quotes. It buys the JrK–8 After School Program, 3:00–6:00 p.m. (3 hours) five days a week, at 2025–26 rates.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'JK–Grade 4 Extended Day to 6:00 p.m., five days a week, billed monthly at $325 for 2026–27. The yearly total assumes 9 billing months, which the school does not publish. Rates rose 32–52% over 2024–25, and Middle School is not in this figure because it bills by the hour ($8/hr, ending at 5:00 p.m.).',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Junior Kindergarten at the 6:00 p.m. tier, five days a week, billed monthly at $900. The yearly total assumes 9 billing months, which the school does not publish. JK dismisses at 1:15 p.m., so this buys roughly 4.75 hours a day; Grades 1–4 at the same 6:00 p.m. tier is $610/mo.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'Latin bills per semester, $4,650 twice a year — the monthly figure above is that $9,300 spread over 10 months, not a rate the school quotes. It covers TK/K at the 1:30–6:00 p.m. tier five days a week; TK and Kindergarten dismiss at 1:30 p.m., so this buys 4.5 hours a day. Grades 1–5 at their 2:55–6:00 p.m. tier is $3,000 a semester.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'Covenant Day prices per 1.5-hour session ($248/month for five days a week): a JK/K child dismissed at 1:30 p.m. needs all three sessions to reach 6:00, i.e. $744/month. The yearly figure is the school’s own price for 10 months ($6,696), cheaper than 10× the monthly rate because August and December bill at half. Grades 1–8 dismiss around 3:00 and need only two sessions ($496/month); before-care from 7:30 a.m. is free.',
      },
      'carmel-christian': {
        kind: 'scope',
        text: 'Carmel Christian publishes one After School / After YCC rate — $245/month for five days a week, 3:00–6:00 p.m. — for grades 1–8 after the 3:00 dismissal. A kindergartner in Young Cougars Club from 1:15 adds $230/month ($475 to 6:00). The yearly total spreads the $245 over the nine billing months the handbook states; before-care from 7:30 a.m. is $110/month, and there is a $30/day drop-in.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Transitional Kindergarten at the 1–6 p.m. tier, five days a week, billed monthly at $750. The yearly total assumes 9 billing months, because the school does not publish the number. TK dismisses at 1:00 p.m., so this covers 5 hours a day; Grades 1–5 at 3–6 p.m. is $470/mo, and there is no drop-in option.',
      },
      'charlotte-prep': { kind: 'scope', text: 'Prep publishes annual prices. The highest is the Early School’s Pre-Primary/Primary Extended Day, 12:00–5:30 p.m., at $5,900 a year. The monthly figure above spreads that over 10 months, not a rate the school quotes. The K–8 After School Program, 3:00–5:30 p.m., is $4,500 a year, and drop-in care is $20 an hour.' },
      'trinity-episcopal': { kind: 'scope', text: 'Trinity Extended Day has one monthly rate for every grade K–8: $380, or $355 for each additional sibling. It runs from dismissal to 6:00 p.m., and the school publishes no days-a-week pricing. The yearly total assumes 9 billing months, which the school does not publish.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'SouthLake Christian’s 2026–27 New Family Guide gives two rates for JK–6 care: $20 a day or $10 an hour, with 10% off for siblings. The school publishes no weekly, monthly or yearly price, so the cell shows its daily rate. Care runs to 6:00 p.m., and to 5:30 p.m. on Friday.',
      },
    },
  },

  // =========================== Summer Programs =============================
  // Transcribed from each school's own 2026 summer publication — see
  // source-material/summer-programs/<school>/ for the per-camp detail and source
  // URLs behind every figure.
  //
  // DAVIDSON DAY IS null ON ALL FOUR ROWS, and that is a finding rather than a
  // hole in the research: it publishes no summer program at all (its summer page
  // renders a heading over an empty content block). See
  // .claude/docs/summer-programs-davidson-day-negative-finding.md. Its school
  // page shows no Summer Programs section for the same reason.
  //
  // The camp counts are NOT directly comparable school to school, because the
  // schools count differently — Latin and Cannon publish session-level rows (a
  // camp offered in three weeks counts three times), Country Day the same, while
  // Charlotte Christian's 144 is also session-level (camp-week offerings). Each cell therefore carries
  // a `quals` note saying which unit it is in; the Compare row is honest only
  // with those notes attached.
  {
    topic: 'summer-programs',
    key: 'summer-weeks',
    label: 'Weeks of summer camp',
    note: 'Number of camp weeks the school runs in summer 2026, counting shortened holiday weeks. A longer season is more weeks a family can cover. Hickory Grove’s figure is from summer 2023, the last schedule found. Providence Day’s, Charlotte Christian’s, Charlotte Latin’s, Charlotte Country Day’s and Charlotte Prep’s figures are from summer 2027.',
    values: {
      cannon: '7', // June 8 – July 31, closed Juneteenth + the week of June 29
      'charlotte-christian': '6', // June 7 – July 23, 2027; no camps July 5-9 (plan charlottechristianschedulebuilder)
      'charlotte-catholic': '4', // four distinct camp windows across June and July; every one is a half-day block, and the school runs no continuous multi-week season
      'charlotte-country-day': '11', // June 1 – August 13, 2027 at the Cannon Campus; S1, S3 and S6 are four-day weeks; the farm runs S1–S10 (plan ccdsummerrefresh)
      'charlotte-latin': '7', // June 7 – July 30, 2027; Session 3 four days; no camps July 5–9 (plan charlottelatinschedulebuilder)
      'covenant-day': '8', // June 1 – July 31, the week of June 29 off
      'carmel-christian': '6', // Jun 8–Jul 23 2026; weeks 2 & 3 are 3-day
      'davidson-day': null, // publishes no summer program — see the negative-finding note
      'hickory-grove-christian': '6', // six distinct weeks in the Summer 2023 catalog (May 30, Jun 5, 12, 19, 26, Jul 24); the live pages show no dates (2027 slate due spring 2027)
      'gaston-day': '8', // June 1 - July 31 2026; no camp the week of June 29 or on June 19, so 8 numbered weeks are not 8 consecutive ones
      'providence-day': '9', // June 1 – July 30, 2027 (the 2027 brochure); S1, S3 and S6 are four-day weeks
      'charlotte-prep': '7', // June 7 – July 30, 2027; closed June 18 and July 5–9; June 14–17 four days (plan prepsummerrefresh)
      'trinity-episcopal': '6', // June 15 – July 24 2026; June 15–18 and June 29–July 2 were four-day weeks
      'southlake-christian': '8', // June 1 – July 31, 2026, no camps the week before July 4; the All Day Kid's Camp added May 26–29 and August 3–7
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'Four distinct camp windows across June and July, every one a half-day block. CCHS does not run a continuous multi-week summer season or an academic summer school. A student who fails a course retakes it elsewhere, at their own expense.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Eleven weeks, June 1 to August 13, 2027, at the Cannon Campus. Three are four-day weeks: June 1–4, June 14–17 and July 6–9. Summer at Our Farm runs ten weeks, to August 6.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Six camp weeks in the Summer 2023 catalog, from late May to late July, not summer 2026. For now the school lists camp types only, and says the 2027 schedule arrives in spring 2027.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Six weeks, but not consecutive: there are no camps the week of July 5-9.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'Eight camp weeks between June 1 and July 31, not consecutive — the week of June 29 has no camps.',
      },
      'charlotte-prep': { kind: 'scope', text: 'Seven weeks, June 7 to July 30, 2027, with no camp the week of July 5. June 14–17 is a four-day week.' },
      'trinity-episcopal': { kind: 'scope', text: 'Six weeks, June 15 to July 24, 2026. Two were four-day weeks, with no camp on June 19 or July 3. The school says to check back in January 2027 for 2027 camp registration.' },
      'providence-day': { kind: 'scope', text: 'Nine weeks, June 1 to July 30, 2027: the 2027 season, from the school’s 2027 brochure. Three are four-day weeks, with no camp on May 31, June 18 or July 5.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school numbers eight camp weeks, from June 1 to July 31, 2026, with no camps the week before July 4. An All Day Kid’s Camp ran in two more weeks, May 26–29 and August 3–7.',
      },
    },
  },
  {
    topic: 'summer-programs',
    key: 'summer-camps',
    label: 'Camps published',
    note: 'Camp offerings in the school’s own 2026 catalog. Counting conventions differ — most schools count each week a camp runs as a separate row — so read the per-cell notes before comparing. Hickory Grove’s figure is from summer 2023, the last schedule found. Providence Day’s, Charlotte Christian’s, Charlotte Latin’s, Charlotte Country Day’s and Charlotte Prep’s figures are from summer 2027.',
    values: {
      cannon: '263', // camp-week offerings; 219 catalog rows; 184 camp names, one spelling per camp since plan othersessions (plan cannonschedulebuilder: Cannon's cell stays on its camp-week basis, like Latin, Christian, Country Day and Trinity)
      'charlotte-christian': '144', // camp-week offerings; 116 catalog rows; 110 camp names (2027 live page, plan charlottechristianschedulebuilder)
      'charlotte-catholic': '4', // Cougar Basketball, Eddie Hull Baseball, Cougar Football, Just4Kicks Soccer. Notre Dame Vision and the Mayor's Youth Employment Program are not CCHS-run and are excluded
      'charlotte-country-day': '170', // camp-week offerings: 157 at Cannon (75 camp names) + 10 Wild & Rooted + 3 Cast & Explore weeks at Our Farm; LIT publishes no weeks; 95 catalog rows, 78 names (plan ccdsummerrefresh)
      'charlotte-latin': '240', // session listings in the 2027 catalog, as 2026 counted offerings; 191 catalog rows, 163 titles (plan charlottelatinschedulebuilder)
      'covenant-day': '19', // distinct camps named on the public 2026 page (browser check 2026-11-22); school markets "29 camps"
      'carmel-christian': '36', // named camps across the 6 weeks
      'davidson-day': null,
      'hickory-grove-christian': '15', // Summer 2023 slate (representative): 15 camps in 17 sessions (Science and Fluency run twice) — 9 academic + Boot Camp + 5 athletic
      'gaston-day': '27', // the live 2026 catalog lists 27 entries (2 Camp Spartan + 11 enrichment + 10 partner + 3 Nike + tutoring); re-counted 2026-11-20
      'providence-day': '194', // priced rows in the 2027 brochure; 157 distinct names
      'charlotte-prep': '35', // camps on the school's 2027 page, each counted once; 45 catalog rows, Nike included (plan prepsummerrefresh)
      'trinity-episcopal': '83', // priced rows of the school's 2026 grid (sessions); 71 distinct camps on the card
      'southlake-christian': '60', // half-day camp sessions on the 2026 camp calendar: 29 morning + 31 afternoon, 50 camp names; 53 catalog rows
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'Cougar Basketball, Eddie Hull Baseball, Cougar Football and Just4Kicks Soccer. Notre Dame Vision and the Mayor\'s Youth Employment Program are hosted by others and are not counted as CCHS camps.',
      },
      cannon: {
        kind: 'scope',
        text: '263 camp-week offerings across seven weeks: 184 camp names in 219 listings, each one camp at one time of day, one age range and one price. Counted from the school’s own 80-page 2026 brochure.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: '15 named camps (17 sessions) in the Summer 2023 catalog: 9 academic, the College Admissions Boot Camp and 5 athletic. They come from the Internet Archive, because the live pages name only camp types and sports. A representative slate, not the current list.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: '240 session listings across seven sessions in the 2027 catalog, from 163 distinct camp titles. A camp running in three sessions is counted three times, and the two-week musical counts once per week.',
      },
      'providence-day': {
        kind: 'scope',
        text: '194 priced rows in the 2027 brochure, covering 157 distinct camp names and 245 camp-session offerings. A camp sold at a four-day and a five-day price, or offered both morning and afternoon in the same session, appears as more than one row.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: '170 camp-week offerings in 2027: 157 at the Cannon Campus from 75 camp names, plus 10 weeks of Wild & Rooted and 3 of Cast & Explore at Our Farm. Leaders in Training is not counted, because its weeks are not published.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: '144 weekly half-day camp offerings across six weeks in 2027, from 110 distinct camps. Every one is a three-hour half-day; the school publishes no full-day camp.',
      },
      'covenant-day': {
        kind: 'scope',
        text: '19 distinct camps named on the public 2026 page — a per-camp count, not the per-week session count most schools beside it publish. The school gives its total as 29 camps, which likely includes per-week versions and camps listed only in its sign-up portal.',
      },
      'charlotte-prep': { kind: 'scope', text: '35 camps on the school’s own 2027 summer page, each counted once however many weeks it runs. Nike Soccer Camp, run on campus by US Sports Camps, is included.' },
      'trinity-episcopal': { kind: 'scope', text: '83 camp sessions in the school’s own 2026 grid, from 71 distinct camps. A camp offered in two weeks counts twice.' },
      'southlake-christian': {
        kind: 'scope',
        text: '60 half-day camp sessions across eight weeks: 29 in the morning and 31 in the afternoon, with 50 different camp names. The All Day Kid’s Camp, in two more weeks, is not counted. The count is from the school’s own 2026 camp calendar, which gives no prices.',
      },
    },
  },
  {
    topic: 'summer-programs',
    key: 'summer-ages',
    label: 'Ages served',
    note: 'The span the school’s own summer catalog covers. Latin and Cannon index camps by age; the others publish grade bands, shown here as the school states them.',
    // Ranked on how WIDE the age band is — the row's question is which camp
    // takes the broadest range of children. The default reading concatenated
    // the ends ("4–18" -> 418) and, worse, could not compare the age-indexed
    // schools against the grade-indexed ones at all ("JK–Grade 12" -> 12).
    // Grade bands are mapped to ages by `agePointOf` so both kinds rank on one
    // scale; see Compare.tsx.
    compareAs: 'range-width',
    values: {
      cannon: '4–18', // "Open to all children ages 4 to 18" (brochure p. 3). The workbook's highest age label is 17, but its Rising 12th and Rising 9th-12th rows take students who may be 18, so the school's own statement stands (plan cannonschedulebuilder)
      'charlotte-christian': 'JK–Grade 11', // rising 2027-28; JK must turn 4 by Feb. 1, 2027 (highest grade on any 2027 camp is 11)
      'charlotte-catholic': 'rising 2–9', // community youth camps CCHS athletics HOSTS: baseball by age (6–13), basketball rising 2–8, football rising 3–9 (plan consistency5, CCHS-U3)
      'charlotte-country-day': 'Age 4–Grade 12', // 2027: most camps from age 4 to rising grade 8, Field Hockey Development Camp to grade 9, plus Writing College Application Essays for rising 12th graders; the farm takes rising grades 2–10 (plan ccdsummerrefresh)
      'charlotte-latin': '3.5–18', // "open to all campers ages 3.5 - 18 years old" (2027 FAQ); the 2027 catalog's camps run 3.5–16, the CIT program 14–15
      'covenant-day': 'JK–Grade 12', // rising grades, Little Lion/Cub Camp at the bottom to the HS College Admissions camp
      'carmel-christian': 'rising K–8', // Summer Adventures
      'davidson-day': null,
      'hickory-grove-christian': 'rising 1–8, plus 11th and 12th', // Summer 2023: camps rising 1st–8th + the HS College Admissions Boot Camp (11–12)
      'gaston-day': 'rising PK–Grade 12', // Camp Spartan Jr from rising PK; tutoring to rising 12th; Nike camps by age (8-17)
      'providence-day': '4–18', // four by January 1, 2027; About page says 4.5 to 18 (both read 2026-12-19)
      'charlotte-prep': 'rising Primary & TK–Grade 8', // Young Adventurers (rising Primary & TK) to 8th grade; summer 2027 (plan prepsummerrefresh)
      'trinity-episcopal': 'rising K–Grade 8', // Wildcat Summer Camp, rising K–8, summer 2026
      'southlake-christian': 'rising JK–Grade 12', // most camps JK–8; three reach the Upper School (2026 calendar)
    },
    quals: {
      'charlotte-catholic': {
        kind: 'scope',
        text:
          'These are community youth camps that CCHS athletics hosts, not summer programming for its own students. Baseball takes ages 6–13, basketball rising grades 2–8 and football rising grades 3–9. Only football reaches incoming high schoolers, its rising 9th graders.',
      },
      'gaston-day': {
        kind: 'scope',
        text: 'Camp Spartan Jr takes rising PK–K and Camp Spartan rising 1st–5th; half-day enrichment camps span rising PreK–8th; summer tutoring runs to rising 12th. Nike Sports Camps are advertised by age (8–17) rather than by grade.',
      },
      'charlotte-latin': {
        kind: 'official',
        text: 'Camps are open to all campers ages 3.5 to 18. Age is calculated as of August 1, 2027, and all Pre-K campers must be toilet trained.',
      },
      'providence-day': {
        kind: 'official',
        text: 'The brochure says campers must be at least four years old by January 1, 2027, while the About page gives ages 4.5 to 18.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Most camps run from age 4 to rising grade 8. One field hockey camp takes grades 1–9, and a college-essay program serves rising 12th graders. Summer at Our Farm takes rising grades 2–10. The school also describes its camps as serving ages 3–18.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Grades are rising 2027-28. JK campers must have turned 4 by February 1, 2027.',
      },
      cannon: {
        kind: 'official',
        text: 'Camp Cannon is open to all children ages 4 to 18. Campers must be fully potty trained, and only camps matching a child’s age appear during online registration.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'Grades are rising grades for the coming school year, from Little Lion/Cub Camp at the bottom through the high-school College Admissions camp. Camps are open to the community.',
      },
      'carmel-christian': {
        kind: 'range',
        text: 'Summer Adventures serves rising kindergarten through rising 8th grade; individual camps carry narrower bands.',
      },
      'hickory-grove-christian': {
        kind: 'range',
        text: 'From the Summer 2023 catalog: camps for rising 1st–8th graders, plus a College Admissions Boot Camp for rising 11th and 12th graders. The live page now advertises camps for rising kindergarten through middle school.',
      },
      'charlotte-prep': { kind: 'range', text: 'In summer 2027, the Early School camp, Young Adventurers, starts at age 3. Traditional and specialty camps start at age 5 and run through 8th grade.' },
      'trinity-episcopal': { kind: 'range', text: 'Wildcat Summer Camp served rising kindergarten through rising 8th grade in 2026. It is open to any child in the community.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'Grades are rising grades. Most camps serve JK through 8th grade; Chess and the OG’s, Eagle Chefs and Life Lessons reach the Upper School.',
      },
    },
  },
  {
    topic: 'summer-programs',
    key: 'summer-care-span',
    label: 'Wrap-around care',
    note: 'Earliest drop-off to latest pickup with the school’s paid before- and after-care options — the real outer limit of a camp day for a working family.',
    // Ranked on DURATION, not on either endpoint — the widest span wins, which
    // is the question a working parent is actually asking of this row.
    compareAs: 'span',
    values: {
      cannon: '7:30 AM–5:30 PM', // before care from 7:30, after care to 5:30
      'charlotte-christian': '8:00 AM–5:00 PM', // "arrive as early as 8 a.m. and stay as late as 5 p.m."
      'charlotte-catholic': null, // no wrap-around care — every camp is a half-day block of 3-4 hours. The MACS 8am-5pm camp serves age 5-rising 6th at St. Matthew and St. Patrick, not CCHS
      'charlotte-country-day': '7:30 AM–5:30 PM', // Morning Mateys from 7:30, Sunset Sailors to 5:30, 2027 (plan ccdsummerrefresh)
      'charlotte-latin': '7:30 AM–5:30 PM', // Before Care 7:30–8:30, After Care Option B to 5:30, 2027 catalog
      'covenant-day': '7:30 AM–5:30 PM', // Before Care 7:30–8:45, After Care 4:00–5:30
      // No referent — this row measures the outer limit of a camp DAY, and Carmel
      // publishes only a 12–1 PM After Camp Lunch Hour add-on: a one-hour bridge
      // between two half-day camps, not before- or after-camp care. Ranking a
      // 60-minute bridge against 540–660-minute wrap-around windows would compare
      // different things and print Carmel as the narrowest care in the table,
      // which is a worse claim than absence. Same reasoning as charlotte-catholic
      // above and hickory-grove-christian below. The lunch-hour detail is not
      // lost: it is stated in full in the carmel-christian qual below.
      'carmel-christian': null,
      'davidson-day': null,
      'hickory-grove-christian': null, // no summer wrap-around care — after-school program is closed in summer, camps are half-day only
      'gaston-day': '7:45 AM–5:00 PM', // before-camp care 7:45-8:30 ($25/wk) through after-camp care 3:30-5:00 ($35/wk)
      'providence-day': '7:00 AM–6:00 PM', // Before Care from 7, After Care to 6 — the widest span
      'charlotte-prep': '8:00 AM–5:00 PM', // Before Care 8–9, After Care 4–5, summer 2027 (plan prepsummerrefresh)
      'trinity-episcopal': '7:45 AM–5:30 PM', // before-camp 7:45–9:00, after-camp 4:00–5:30, summer 2026
      'southlake-christian': '8:00 AM–5:00 PM', // "happy hour" care 8–9 a.m. and 4–5 p.m. around the 9–12 and 1–4 camps (2026 calendar); no price given
    },
    quals: {
      'gaston-day': {
        kind: 'scope',
        text: 'Before Camp Care runs 7:45–8:30 AM at $25/week and After Camp Care 3:30–5:00 PM at $35/week, both registered separately from the camps. A Between Camp Lunch Care block (11:30 AM–12:30 PM, $40/week) is REQUIRED for campers staying on campus between a morning and an afternoon camp.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'An eleven-hour span — Before Care from 7am and After Care to 6pm, both $125/week, or $225/week bundled as Complete Care.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'A nine-hour span. Because every camp is a half-day, covering a full working day means registering a morning AND an afternoon camp; the noon–1 p.m. bridge care between them is free.',
      },
      cannon: {
        kind: 'scope',
        text: 'A ten-hour span: Before Care from 7:30 am at $50/week and After Care to 5:30 pm at $60/week, or $90/week for both. Camp itself runs 9:00–4:00.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'A ten-hour span. Before Care runs 7:30–8:30 am ($75.00/week), and After Care runs to 4:30 pm ($95.00/week) or 5:30 pm ($160.00/week); Before Care with After Care to 5:30 is the Super Care bundle, $210.00/week. Late pick-up is $25.00 every 15 minutes.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'A ten-hour span: Morning Mateys from 7:30 am ($80/week) and Sunset Sailors to 5:30 pm ($120/week), or $170 for both (Captain’s Crew). Four-day weeks are $65, $95 and $135. Care is at the Cannon Campus only.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'A ten-hour span for TK–8: Before Care 7:30–8:45 am at $50/week and After Care 4:00–5:30 pm at $50/week, with $30/week Lunch Care bridging noon–1 pm. Camp Lion (Full Day) and Cub Camp include all three at no extra cost.',
      },
      'carmel-christian': {
        kind: 'scope',
        text: 'Wrap-around care is limited to the 12–1 PM After Camp Lunch Hour add-on; no before-camp or full-day care is published.',
      },
      'charlotte-prep': { kind: 'scope', text: 'A nine-hour span in summer 2027. Before Care runs 8:00–9:00 a.m. and After Care 4:00–5:00 p.m., at $65 a week each or $110 a week for both.' },
      'trinity-episcopal': { kind: 'scope', text: 'A span of nine hours and 45 minutes in summer 2026. Before-camp care ran 7:45–9:00 a.m. at $85 a week, and after-camp care 4:00–5:30 p.m. at $90 a week, or $175 for both. Half-day morning campers could not buy after-care.' },
      'southlake-christian': {
        kind: 'scope',
        text: 'Camps run 9 a.m. to 12 p.m. and 1 to 4 p.m. The 2026 calendar adds two extra hours of care, from 8 to 9 a.m. and from 4 to 5 p.m., and gives no price for them.',
      },
    },
  },

  // --- Sports college commitments, cumulative over the Classes of 2024, 2025 & 2026.
  // Counts of DISTINCT athletes who committed to play college sports at each level;
  // NESTED (Power 4 ⊆ Division I). Power 4 = SEC / Big Ten / ACC / Big 12, plus
  // Notre Dame in every sport, football included (settled S8)
  // (Big East, AAC, A-10, Ivy, etc. are "other D1"; Cal/Berkeley counts P4 as an ACC
  // member).
  //
  // Compiled by hand from each school's published commitment rosters + Charlotte-area
  // signing-day coverage (see git history for per-athlete sourcing in this file's
  // review). These are DOCUMENTED MINIMUMS — coverage is uneven: Providence Day &
  // Country Day publish full by-class rosters; Charlotte Christian's public list runs
  // through 2025 (its 2026 class isn't compiled yet); Charlotte Latin publishes a
  // named post for each of its three yearly signing events and sends many to D3; Cannon's
  // best-known athletes (Richardson '21, Bradley '22, Nix '27) fall outside this window.
  // The rows nest P4 ⊆ D1 ⊆ all: `all-commits-2426` (below Division I) is the superset,
  // every 2024–26 roster row at any level (plan `allcommits`).
  {
    topic: 'sports',
    key: 'p4-commits-2426',
    label: 'Power 4 commits',
    note: 'Distinct athletes committed to an SEC / Big Ten / ACC / Big 12 program or to Notre Dame, Classes of 2024–2026. Not every school publishes a full signing list, so the real count may be higher.',
    values: {
      cannon: '4', // ’24 A.Swartz (Miami), Galloway (North Carolina), B.Wilson (North Carolina) · ’25 Kroll (Notre Dame)
      'charlotte-christian': '11', // ’24: Henley, Wilfong, Woody, Zinger, Gilbert + B.Young (Notre Dame football, P4 by settled S8) · ’25: E.Boykin, Hinde, Nicholson, Vance · ’26: Rule
      'charlotte-catholic': '15', // ’24: Larsen (Notre Dame), Hill (South Carolina), Leckner (West Virginia), MacIntyre (Indiana), Bernardo (LSU), Thomas (UNC), Daniels (Louisville), Hedrick (Duke) · ’25: Baumgratz (Va Tech), Guthrie (Georgia), Hartman (Vanderbilt), McKnight (UNC) · ’26: Q. O’Rourke (Arizona), Gornet (NC State), Hoffman (Va Tech) — see the CCHS College Commitments 2024-2026 source file
      'charlotte-country-day': '9', // ’24: Klein, Lewis, Stajos, McDonald · ’25: Scott, Pifer · ’26: T.Klein, Alzate-Celin, Mallard — on the school’s own lists, cross-referenced 2026-11-08
      'charlotte-latin': '8', // ’24 Salvage (South Carolina), Monk (North Carolina), Hill (Tennessee), Spinner (Northwestern), Henry (Cal), McMahan (Virginia) · ’25 Clontz (Cal) · ’26 Lee (NC State)
      'covenant-day': '1', // ’24 Eaton (Louisville, ACC — field hockey)
      'carmel-christian': '1', // ’24 Avram (South Carolina tennis, SEC) — see the Carmel College Commitments 2024-2026 source file
      'davidson-day': '5', // ’25 Denis (UNC), Gordon (Georgia) · ’26 Stevens (Clemson), Arnold (Duke, walk-on), Perry (NC State)
      'hickory-grove-christian': '0', // no Power 4 commit 2024–26; all four D1 commits are mid-major (Sun Belt, MEAC, CAA, Big South)
      'gaston-day': '1', // ’25 Bing (South Carolina volleyball, SEC) — see the Gaston Day College Commitments 2024-2026 source file; ’27 B.Smith (Stanford) is a verbal, not counted
      'providence-day': '16', // 2024–26, every row verified on the college’s page 2026-11-08: ’24 Barnhardt, Shipp, Goodwin, Davis, Poole · ’25 Sanders, Skanes, Winston, G.Bartee, Neace · ’26 Sellars, Lott, Delaney, Baggett, Goldean, Z.G.Bartee (Makemson: Tennessee verbal, enrolled App State — counted D1)
      'southlake-christian': '0', // no Power 4 commit 2024–26. ’24 Watson is on Wake Forest's 2026–27 roster but joined two seasons after graduating: held out, see the SouthLake College Commitments 2024-2026 source file
    },
    quals: {
      'charlotte-catholic': {
        kind: 'minimum',
        text:
          'Fifteen Power Four commitments across the Classes of 2024-2026, named in the school’s signing articles, newspaper signing lists and the colleges’ own rosters. CCHS publishes no combined signing list, so the real count may be higher.',
      },
      cannon: {
        kind: 'minimum',
        text: 'Cannon publishes no signing list, so the real count may be higher. Several of Cannon’s best-known athletes committed outside the Classes of 2024–2026 and are not counted here.',
      },
      'charlotte-christian': {
        kind: 'minimum',
        text: 'The school’s public commitment list runs through 2025, so its Class of 2026 comes from college rosters and the school’s own announcements. The eleven include two Notre Dame football signees. The real count may be higher.',
      },
      'charlotte-latin': {
        kind: 'minimum',
        text: 'Charlotte Latin names every signee from its three yearly signing events. Its academically strong classes send many athletes to Division III.',
      },
      'covenant-day': {
        kind: 'minimum',
        text: 'Emily Eaton (’24) signed with Louisville field hockey, an ACC program, and started every game as a freshman. She is the one Power Four commitment among the 35 that the school’s signing posts and alumni lists name for 2024–2026. The real count may be higher.',
      },
      'davidson-day': {
        kind: 'minimum',
        text: 'Davidson Day published no signing list for the Class of 2024, which comes from college rosters. The Class of 2025 comes from the school’s seven-athlete signing list and college rosters, and the Class of 2026 from the school’s recap. The real count may be higher.',
      },
      'gaston-day': {
        kind: 'minimum',
        text: 'Anne Bradley Bing (’25) signed with South Carolina volleyball, an SEC program. Gaston Day publishes no signing list, so the real count may be higher.',
      },
    },
  },
  {
    topic: 'sports',
    key: 'd1-commits-2426',
    label: 'Division I commits',
    note: 'Distinct athletes committed to any NCAA Division I program, Classes of 2024–2026 (includes the Power 4 count above). Not every school publishes a full signing list, so the real count may be higher.',
    values: {
      cannon: '12', // ’24: A.Swartz, Galloway, B.Wilson, Frood, Maynor, W.Swartz, Falasca, Morrow · ’25: Kroll, McCorkle, Nix, Baker (2026 class: two D3 only; ’27 verbals not counted)
      'charlotte-christian': '36', // ’24: 11 · ’25: 16 · ’26: 9 (Layton ’24 drafted, never enrolled — excluded)
      'charlotte-catholic': '39', // of 54 documented athletes; P4 is a subset. See the CCHS College Commitments 2024-2026 source file
      'charlotte-country-day': '28', // ’24: 10 · ’25: 12 · ’26: 6 — every row on the school’s own per-class list (17 / 18 / 13), cross-referenced 2026-11-08
      'charlotte-latin': '22', // ’24: Salvage, Monk, Hill, Spinner, Henry, McMahan, Coppage, Floyd, DiRoma, Rose (10) · ’25: Clontz, Booker, Connor, Milligan, Morgan (5) · ’26: Lee, Short, K.Smith, Holland, Gorelick, Cheatwood, Barber (7)
      'covenant-day': '10', // ’24: Eaton, Marcus (2) · ’25: Huitt, Dirks, Gardner (App State), Stanley, Rivens (Charlotte football) (5) · ’26: Neil, Welsh, Houseton (3)
      'carmel-christian': '6', // ’24: K.Taylor (UNCA), Avram (South Carolina tennis) · ’25: B.Slay (Marshall), Bowman (UNCG), Agafonov (Queens tennis) · ’26: Johnson (UNCA). Buzzard removed: graduated from East Mecklenburg
      'davidson-day': '13', // ’24: M.Smith (Furman), Neace (Wofford), Zulman (Villanova) · ’25: Denis, Doty, Glass, Gordon, Seifert, K.Smith · ’26: Stevens, Peck, Arnold, Perry (2024 from college rosters — no school list; 2025 from the seven-athlete list plus rosters; 2026 per the school’s recap)
      'hickory-grove-christian': '4', // ’24: Barozzino (App State baseball), Dukes (NC Central football) · ’25: Cabbage (UNCW), Green (UNC Asheville). Johnson is at Wingate (D2), not ETSU — see the HGCS College Commitments 2024-2026 source file
      'gaston-day': '2', // ’24 Brown (Wofford volleyball) · ’25 Bing (South Carolina volleyball); ’26 Todd is D3 (Johnson & Wales Charlotte, C2C), not D1
      'providence-day': '39', // 14 / 12 / 13 by class (’24 / ’25 / ’26), each confirmed on the college’s roster 2026-11-08 (see College Commitments 2024-2026.md)
      'southlake-christian': '2', // ’24 Coggins (UNC Wilmington baseball, CAA) · ’25 Ordoqui (VMI lacrosse, NEC)
    },
    quals: {
      'charlotte-catholic': {
        kind: 'minimum',
        text:
          'Thirty-nine of the 54 athletes named for 2024–2026 went to Division I programs, and the Power Four count is part of that. CCHS publishes no combined signing list, so the real count may be higher.',
      },
      cannon: {
        kind: 'minimum',
        text: 'Cannon publishes no signing list, so the real count may be higher. Several of Cannon’s best-known athletes committed outside the Classes of 2024–2026 and are not counted here.',
      },
      'charlotte-christian': {
        kind: 'minimum',
        text: 'The school’s public commitment list runs through 2025, so its Class of 2026 comes from college rosters and the school’s own announcements. The real count may be higher.',
      },
      'charlotte-latin': {
        kind: 'minimum',
        text: 'Charlotte Latin names every signee from its three yearly signing events. Its academically strong classes send many athletes to Division III.',
      },
      'covenant-day': {
        kind: 'minimum',
        text: 'The school’s own signing posts and alumni lists name all ten. They are Eaton and Marcus (’24); Huitt, Dirks, Gardner, Stanley and Rivens (’25); and Neil, Welsh and Houseton (’26). Gardner is at Appalachian State, and Rivens plays football at UNC Charlotte. The real count may be higher.',
      },
      'davidson-day': {
        kind: 'minimum',
        text: 'Davidson Day published no signing list for the Class of 2024, which comes from college rosters. The Class of 2025 comes from the school’s seven-athlete signing list and college rosters, and the Class of 2026 from the school’s recap. The real count may be higher.',
      },
      'hickory-grove-christian': {
        kind: 'minimum',
        text: 'Three baseball and one football. The Class of 2024 sent Conner Barozzino (Appalachian State) and Jahzir Dukes (North Carolina Central, football). The Class of 2025 sent Davis Cabbage (UNC Wilmington) and Ben Green (UNC Asheville). All four are mid-major Division I. The school publishes no all-sport signing list, so the real count may be higher.',
      },
      'gaston-day': {
        kind: 'minimum',
        text: 'Both volleyball: Megan Brown (’24) at Wofford and Anne Bradley Bing (’25) at South Carolina. Gaston Day publishes no signing list, so the real count may be higher.',
      },
      'southlake-christian': {
        kind: 'minimum',
        text: 'One in baseball and one in boys lacrosse. Nick Coggins (’24) went to UNC Wilmington, and Alex Ordoqui (’25) to VMI. SouthLake publishes no signing list, so the real count may be higher.',
      },
    },
  },
  // Sits directly under Division I by the user's request (2026-11-22, plan `allcommits`):
  // P4 ⊆ D1 ⊆ all. The value is pipelineCounts().all — every 2024–26 roster row at any level
  // (counted means listed: every athlete here is a name on the card) — so it equals each
  // card's funnel; check:consistency R1b gates it. Junior-college and dance/cheer
  // rows carry levels JUCO and Other. Inserting
  // mid-array shifts later overlay paths: re-splice in Phase 2.
  {
    topic: 'sports',
    key: 'all-commits-2426',
    label: 'College commits (all levels)',
    note: 'Distinct athletes committed to play a college sport at any level, Classes of 2024–2026. That includes NCAA Division I, II and III, the NAIA (a separate college sports association) and junior colleges. The Division I count above is part of this total. Names are on the school’s College Pipeline card, which also lists current seniors’ commitments that are not counted here. Not every school publishes a full signing list, so the real count may be higher.',
    values: {
      cannon: '23', // 12 D1 · 2 D2 · 8 D3 · 1 JUCO (Ingram)
      'charlotte-christian': '48', // 36 D1 · 6 D2 · 6 D3
      'charlotte-catholic': '54', // 39 D1 · 6 D2 · 9 D3
      'charlotte-country-day': '48', // 28 D1 · 5 D2 · 14 D3 · 1 Other (Blount, Louisville cheer)
      'charlotte-latin': '63', // 22 D1 · 4 D2 · 34 D3 · 3 Other (Belton, Kim: dance; Bradley: cheer)
      'covenant-day': '35', // 10 D1 · 4 D2 · 15 D3 · 3 NAIA (Dixon, Johnson, Jones) · 3 JUCO (Snapp, Boyd, Dorsey)
      'carmel-christian': '20', // 6 D1 · 8 D2 · 5 D3 · 1 NAIA (Wood)
      'davidson-day': '21', // 13 D1 · 3 D2 · 5 D3
      'hickory-grove-christian': '7', // 4 D1 · 2 D2 · 1 JUCO (Vanhook)
      'gaston-day': '3', // 2 D1 · 1 D3 (Todd, Johnson & Wales Charlotte, C2C)
      'providence-day': '86', // 39 D1 · 7 D2 · 40 D3
      'southlake-christian': '5', // 2 D1 · 3 D2 (Moon, Belmont Abbey; Brzovic, Southeastern Oklahoma State; Tedder, Catawba)
    },
  },
  // Sits directly under the Division I row by the user's request (2026-11-08), so the
  // three commitment rows read together. Placing it mid-array shifted every later row's
  // metric-values overlay path; the work files were re-spliced by stamp for all nine
  // locales in the same commit (memory: metric-values-midarray-insert-shifts-paths).
  // The key is class-agnostic; the class year lives in the label/note and rolls each June
  // with the Power 4 / Division I window (see the athlete-commits skill's window check).
  {
    topic: 'sports',
    key: 'seniors-committed',
    label: 'Current seniors committed',
    note: 'Class of 2027 athletes with a public college-athletics commitment at any level, verbal until signed. They join the rows above when the class graduates. Not every school publishes a full signing list, so the real count may be higher.',
    values: {
      cannon: '6', // Busby (Princeton), Drayton (Coastal Carolina), Sales (Ohio), K.Davis (Furman), Cooler (Villanova), Higbea (Brown) — all verbal, 2026-11-08
      'providence-day': '10', // Geathers (Florida), Galloway (Kentucky), Drummond (Nebraska), Cooper (Penn State), Poku-Kankam (Rutgers), Fletcher (Wake Forest), Boland (UNC swim), Dempsey (Charlotte), Hodson (Delaware), Abanquah (Elon); Howard (Dartmouth) and Hamid (Davidson) single-source leads · Thompson (CNU, LaxNumbers-only lead)
      'charlotte-catholic': '5', // Hedley (UNC lacrosse), Hucko (Auburn), McKain (Clemson), Hertzig (Yale), Drensek (Bucknell); Flynn, W.Johnson, Druhan, Leckner single-source leads
      'charlotte-christian': '1', // Parrish (NC State baseball); Struble, Covey Team 91-only leads
      'charlotte-latin': '1', // Greathouse (George Washington swim)
      'gaston-day': '1', // B.Smith (Stanford swim) — the AD confirmed it to the Observer; listed on the pipeline card as a verbal. Re-checked 2026-11-09; re-run after 2026-11-11
      'charlotte-country-day': '0', // none confirmed; leads: Blythe (Furman lacrosse), Hatcher (Saint Joseph’s lacrosse), both LaxNumbers-only; re-check after the 2026-11-11 signing period
      'covenant-day': '0', // none found (re-checked 2026-11-09 against all 2026-27 rosters); fall Lions News signing post not yet published — re-run after 2026-11-11
      'davidson-day': '0', // none found
      'carmel-christian': '0', // none found (re-checked 2026-11-09 against all 2026-27 rosters); no fall signing post yet — re-run after 2026-11-11
      'hickory-grove-christian': '0', // none found (re-checked 2026-11-09 against the 2026-27 rosters posted so far); re-run after 2026-11-11
      'charlotte-prep': null, // K-8
      'trinity-episcopal': null, // K-8
      'southlake-christian': '0', // none confirmed 2026-12-27; lead: C.Williams (Palm Beach Atlantic lacrosse, LaxNumbers only). Re-run after the February and April 2027 signing periods
    },
    quals: {
      cannon: { kind: 'minimum', text: SENIORS_QUAL },
      'providence-day': { kind: 'minimum', text: SENIORS_QUAL },
      'charlotte-catholic': { kind: 'minimum', text: SENIORS_QUAL },
      'charlotte-christian': { kind: 'minimum', text: SENIORS_QUAL },
      'charlotte-latin': { kind: 'minimum', text: SENIORS_QUAL },
      'gaston-day': { kind: 'minimum', text: SENIORS_QUAL },
      'charlotte-country-day': { kind: 'minimum', text: SENIORS_QUAL },
      'covenant-day': { kind: 'minimum', text: SENIORS_QUAL },
      'davidson-day': { kind: 'minimum', text: SENIORS_QUAL },
      'carmel-christian': { kind: 'minimum', text: SENIORS_QUAL },
      'hickory-grove-christian': { kind: 'minimum', text: SENIORS_QUAL },
      'southlake-christian': { kind: 'minimum', text: SENIORS_QUAL },
    },
  },

  /* ------------------------------------------------ Global Exposure -- */
  // Global Exposure rows, user-approved 2026-10-26 (plan `globalcompare`).
  // Every cell is DERIVED from that school's src/data/internationalTravel/<slug>.ts
  // trip ledger and re-derived by `npm run check:travelrows` (chained into the
  // build), so a ledger change fails the build until these cells — value, sub
  // and tooltip text — follow. Each trip is cited in
  // source-material/international-travel/<slug>/<School> - International Travel - Source URLs.md.
  // All five are `compareOnly`: the section's own stat strip is the program's
  // `stats`, never VALUE_METRICS. Counting rules: England, Scotland and the
  // United Kingdom are one country; domestic destinations (Latin's 2025–26 New
  // Mexico) are excluded from rows 2, 3 and 5. These rows are APPENDED LAST so
  // no overlay `[N]` path shifts; check:travelrows asserts they stay there.
  {
    topic: 'international-travel',
    key: 'travel-trips',
    label: 'Trips abroad, 2026–27',
    note: 'Each school’s trips and exchanges abroad listed for the 2026–27 school year. Beneath, how many are Upper School and how many Middle School.',
    compareOnly: true,
    values: {
      cannon: null, // latest ledger year is 2025–26; no 2026–27 trips published
      'charlotte-christian': '7',
      'charlotte-catholic': null,
      'charlotte-country-day': '10',
      'charlotte-latin': '8',
      'covenant-day': null,
      'carmel-christian': null,
      'davidson-day': '3',
      'hickory-grove-christian': null,
      'gaston-day': null,
      'providence-day': '4', // the four 2027 trip pages came down after registration closed (Nov 2, 2026); figures from the transcriptions
    },
    subs: {
      'charlotte-christian': '7 Upper School',
      'charlotte-country-day': '4 Upper School · 6 Middle School',
      'charlotte-latin': '6 Upper School · 2 Middle School',
      'davidson-day': '3 Upper School',
      'providence-day': '3 Upper School · 1 Middle School',
    },
    quals: {
      'charlotte-christian': {
        kind: 'scope',
        text: 'Trips offered in the Winterim 2027 packet: Brazil, Canada, Dominican Republic, Iceland, Italy, Mexico and Portugal. The school sets final trips by registration.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Middle School: Québec City, Arequipa (Peru), Southampton, Monteverde (Costa Rica), France and Italy. Upper School: Rwanda, Greece, China and Argentina.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'Upper School: Argentina, France, Italy, Spain and two South Africa programs. Middle School: Southern England and Montreal + Québec City. All in summer 2027.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'AFAR archaeology digs in Spain, Portugal and Belize, summer 2027.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Japan, Iceland and France (a Montpellier exchange week) for grades 9–11, and Switzerland for grades 6–8, all planned for summer 2027.',
      },
    },
  },
  {
    topic: 'international-travel',
    key: 'travel-youngest-division',
    label: 'Youngest division that travels abroad',
    note: 'The youngest school division with a trip abroad on the school’s trip record. Beneath, the grades where the school states them.',
    noLead: true,
    textValues: true,
    compareOnly: true,
    values: {
      cannon: 'Middle School',
      'charlotte-christian': 'Upper School',
      'charlotte-catholic': null,
      'charlotte-country-day': 'Middle School',
      'charlotte-latin': 'Middle School',
      'covenant-day': null,
      'carmel-christian': null,
      'davidson-day': 'Upper School',
      'hickory-grove-christian': null,
      'gaston-day': null,
      'providence-day': 'Middle School',
    },
    subs: {
      'charlotte-christian': 'from 9th grade',
      'charlotte-country-day': 'from 6th grade',
      'charlotte-latin': 'rising 7th–9th graders',
      'providence-day': 'grades 6–8',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'A Middle School trip to Costa Rica in summer 2026.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Every Winterim trip abroad is Upper School. Some are open from 9th grade.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Six Middle School experiences in 2026–27, starting with a 6th-grade sister-school exchange to Québec City.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'Two Middle School programs in summer 2027: Southern England and Montreal + Québec City.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Every trip on record is an AFAR archaeology dig listed under the Upper School. AFAR says its Spain dig is open to 8th–12th graders.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'A Middle School trip to Switzerland for grades 6–8 is planned for summer 2027. Middle School students also went to Greece in 2023–24 and to England and Ecuador in 2024–25.',
      },
    },
  },
  {
    topic: 'international-travel',
    key: 'travel-homestays',
    label: 'Trips with a host-family stay',
    note: 'How many of the trips abroad on each school’s trip record include living with a host family, usually on a sister-school exchange. Our count; beneath, the years each record covers, so a longer record can count more.',
    compareOnly: true,
    values: {
      cannon: '0',
      'charlotte-christian': '0',
      'charlotte-catholic': null,
      'charlotte-country-day': '5',
      'charlotte-latin': '7',
      'covenant-day': null,
      'carmel-christian': null,
      'davidson-day': '0',
      'hickory-grove-christian': null,
      'gaston-day': null,
      'providence-day': '4',
    },
    subs: {
      cannon: '2 school years, 2024–26',
      'charlotte-christian': '5 school years, 2022–27',
      'charlotte-country-day': '3 school years, 2022–27',
      'charlotte-latin': '4 school years, 2022–27',
      'davidson-day': '3 school years, 2023–27',
      'providence-day': '5 school years, 2022–27',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'None of the trips on record includes a host-family stay.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'None of the Winterim trips offered on record includes a host-family stay.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Host families in Québec City, Arequipa, Southampton and Monteverde (2026–27), and Seville (2023–24).',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'Host families in Buenos Aires (2022–23 and 2026–27), Bordeaux (2024–25 and 2026–27), and Guastalla, Pietermaritzburg and Cádiz (2026–27).',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'None of the trips on record includes a host-family stay.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Host families in Montpellier (2022–23 and 2026–27), Seville (2022–23) and Bogotá (2024–25).',
      },
    },
  },
  {
    topic: 'international-travel',
    key: 'travel-credential',
    label: 'Global diploma or certificate',
    note: 'A global-studies credential a student can earn by graduation, as the school names it.',
    noLead: true,
    textValues: true,
    compareOnly: true,
    values: {
      cannon: 'Global Studies Certificate',
      'charlotte-christian': null, // no global credential published
      'charlotte-catholic': null,
      'charlotte-country-day': null, // IB Diploma is not a global-studies credential
      'charlotte-latin': null, // no global credential published
      'covenant-day': null,
      'carmel-christian': null,
      'davidson-day': 'Global Studies Diploma Distinction',
      'hickory-grove-christian': null,
      'gaston-day': null,
      'providence-day': 'Global Studies Diploma',
    },
    subs: {
      'davidson-day': 'since 2021',
      'providence-day': 'since 2007',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'Awarded at Senior Night: a required senior course with a capstone, four Mastery Credit strands, and global experiences beyond the classroom.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'An Upper School distinction: Honors Anthropology, four global APs, a language, a 100-hour practicum and two years of original research.',
      },
      'providence-day': {
        kind: 'scope',
        // "travel or hosting" and "about 20" are from the GSD Google site, still live 2026-12-03.
        text: 'An optional second diploma, grades 9–12: global coursework, four years of one language, travel or hosting, and the Advanced Global Leadership Capstone. The course catalog lists the capstone as Global Leadership (Advanced). About 20 students earn it in a typical class.',
      },
    },
  },
  {
    topic: 'international-travel',
    key: 'travel-countries',
    label: 'Countries reached by trips',
    note: 'Our count of the different countries on each school’s trip record, with England and Scotland counted as the United Kingdom. The records cover different years at different schools (beneath), so a longer record can reach more countries.',
    compareOnly: true,
    values: {
      cannon: '4',
      'charlotte-christian': '17',
      'charlotte-catholic': null,
      'charlotte-country-day': '21',
      'charlotte-latin': '10',
      'covenant-day': null,
      'carmel-christian': null,
      'davidson-day': '3',
      'hickory-grove-christian': null,
      'gaston-day': null,
      'providence-day': '16',
    },
    subs: {
      cannon: '2 school years, 2024–26',
      'charlotte-christian': '5 school years, 2022–27',
      'charlotte-country-day': '3 school years, 2022–27',
      'charlotte-latin': '4 school years, 2022–27',
      'davidson-day': '3 school years, 2023–27',
      'providence-day': '5 school years, 2022–27',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'China, Costa Rica, the Dominican Republic and Germany.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'From Winterim trips offered: Austria, Brazil, Canada, Costa Rica, Cuba, the Dominican Republic, Ecuador, France, Germany, Greece, Iceland, Ireland, Italy, Mexico, Panama, Portugal and the United Kingdom.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Argentina, Canada, China, Costa Rica, Denmark, France, Germany, Greece, Iceland, Italy, Japan, Morocco, New Zealand, Oman, Peru, Poland, Rwanda, Spain, Sweden, the United Arab Emirates and the United Kingdom. The school’s own count is 27 countries since 2015.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'Argentina, Belgium, Canada, France, Germany, Italy, the Netherlands, South Africa, Spain and the United Kingdom.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Belize, Portugal and Spain.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Colombia, Denmark, Ecuador, France, Greece, Iceland, Japan, Kenya, South Africa, South Korea, Spain, Sweden, Switzerland, Thailand, the United Arab Emirates and the United Kingdom. Trips only: the school page’s ~19 also counts exchange countries.',
      },
    },
  },

  {
    topic: 'international-travel',
    key: 'travel-continents',
    label: 'Continents reached by trips',
    note: 'Our count over the same trip record as the countries row, on the seven-continent model, with Central America and the Caribbean under North America. The records cover different years at different schools (beneath).',
    compareOnly: true,
    values: {
      cannon: '3',
      'charlotte-christian': '3',
      'charlotte-catholic': null,
      'charlotte-country-day': '6',
      'charlotte-latin': '4',
      'covenant-day': null,
      'carmel-christian': null,
      'davidson-day': '2',
      'hickory-grove-christian': null,
      'gaston-day': null,
      'providence-day': '4',
    },
    subs: {
      cannon: '2 school years, 2024–26',
      'charlotte-christian': '5 school years, 2022–27',
      'charlotte-country-day': '3 school years, 2022–27',
      'charlotte-latin': '4 school years, 2022–27',
      'davidson-day': '3 school years, 2023–27',
      'providence-day': '5 school years, 2022–27',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'Asia (China), Europe (Germany) and North America (Costa Rica and the Dominican Republic).',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Europe (Austria, France, Germany, Greece, Iceland, Ireland, Italy, Portugal and the United Kingdom), North America (Canada, Costa Rica, Cuba, the Dominican Republic, Mexico and Panama) and South America (Brazil and Ecuador).',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Africa (Morocco and Rwanda), Asia (China, Japan, Oman and the United Arab Emirates), Europe (Denmark, France, Germany, Greece, Iceland, Italy, Poland, Spain, Sweden and the United Kingdom), North America (Canada and Costa Rica), Oceania (New Zealand) and South America (Argentina and Peru). The school itself says its trips span six continents.',
      },
      'charlotte-latin': {
        kind: 'scope',
        text: 'Africa (South Africa), Europe (Belgium, France, Germany, Italy, the Netherlands, Spain and the United Kingdom), North America (Canada) and South America (Argentina).',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Europe (Portugal and Spain) and North America (Belize).',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Africa (Kenya and South Africa), Asia (Japan, South Korea, Thailand and the United Arab Emirates), Europe (Denmark, France, Greece, Iceland, Spain, Sweden, Switzerland and the United Kingdom) and South America (Colombia and Ecuador).',
      },
    },
  },
  /* ------------------------------------------------- Wells Fargo Cup rows -- */

  // Rows user-approved 2026-11-01 (plan `cupcompare`); `cup-best` added on the
  // user’s request 2026-11-07. Every cell is typed and
  // re-derived by check:cup from src/data/wellsFargoCup.ts, so a new season or a
  // ledger correction fails the build until these move. `noLead` because places
  // and titles do not compare across divisions, and the default parser would
  // read `16th of 17` as 1617. Appended last because overlays are keyed by index.
  {
    topic: 'sports',
    key: 'cup-finish',
    label: 'Wells Fargo Cup finish, 2025–26',
    note: 'The all-sports standings each association publishes. The place is within the school’s own division, out of the schools listed in it; beneath, the association and division. Divisions differ in size and competition, so places do not compare across them.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    rowTip: 'cup',
    values: {
      cannon: '5th of 17',
      'charlotte-christian': '8th of 17',
      'charlotte-catholic': '1st',
      'charlotte-country-day': '3rd of 17',
      'charlotte-latin': '2nd of 17',
      'covenant-day': '15th of 17',
      'carmel-christian': '16th of 17',
      'davidson-day': '8th of 26',
      'hickory-grove-christian': '18th of 26',
      'gaston-day': '6th of 25',
      'providence-day': '1st of 17',
      'southlake-christian': '19th of 26',
    },
    subs: {
      cannon: 'NCISAA 4A',
      'charlotte-christian': 'NCISAA 4A',
      'charlotte-catholic': 'NCHSAA 6A',
      'charlotte-country-day': 'NCISAA 4A',
      'charlotte-latin': 'NCISAA 4A',
      'covenant-day': 'NCISAA 4A',
      'carmel-christian': 'NCISAA 4A',
      'davidson-day': 'NCISAA 3A',
      'hickory-grove-christian': 'NCISAA 3A',
      'gaston-day': 'NCISAA 2A',
      'providence-day': 'NCISAA 4A',
      'southlake-christian': 'NCISAA 3A',
    },
    quals: {
      cannon: { kind: 'scope', text: '407.5 points. Providence Day won 4A with 692.5.' },
      'charlotte-christian': { kind: 'scope', text: '347.5 points. Providence Day won 4A with 692.5.' },
      'charlotte-catholic': {
        kind: 'scope',
        text: '655 points, ahead of Watauga with 580 and East Chapel Hill with 515. The NCHSAA is a separate association, so its points do not compare with NCISAA points.',
      },
      'charlotte-country-day': { kind: 'scope', text: '602.5 points. Providence Day won 4A with 692.5.' },
      'charlotte-latin': { kind: 'scope', text: '690 points. Providence Day won 4A with 692.5.' },
      'covenant-day': { kind: 'scope', text: '185 points. Providence Day won 4A with 692.5.' },
      'carmel-christian': { kind: 'scope', text: '160 points. Providence Day won 4A with 692.5.' },
      'davidson-day': { kind: 'scope', text: '267.5 points. Cape Fear Academy won 3A with 450.' },
      'hickory-grove-christian': { kind: 'scope', text: '110 points. Cape Fear Academy won 3A with 450.' },
      'gaston-day': { kind: 'scope', text: '232.5 points. Caldwell Academy won 2A with 482.5.' },
      'providence-day': { kind: 'scope', text: '692.5 points. Charlotte Latin was second with 690.' },
      'southlake-christian': { kind: 'scope', text: '107.5 points. Cape Fear Academy won 3A with 450.' },
    },
  },
  {
    topic: 'sports',
    key: 'cup-titles',
    label: 'Wells Fargo Cup titles, 2020–21 to 2025–26',
    note: 'Division titles in these six seasons. Beneath, how many seasons the school finished in its division’s top 3. A title in one division does not compare with a title in another.',
    compareOnly: true,
    noLead: true,
    rowTip: 'cup',
    values: {
      cannon: '0',
      'charlotte-christian': '0',
      'charlotte-catholic': '1',
      'charlotte-country-day': '1',
      'charlotte-latin': '0',
      'covenant-day': '0',
      'carmel-christian': '0',
      'davidson-day': '1',
      'hickory-grove-christian': '0',
      'gaston-day': '1',
      'providence-day': '5',
      'southlake-christian': '0',
    },
    subs: {
      'charlotte-country-day': 'Top 3 in 6 of 6',
      'charlotte-latin': 'Top 3 in 6 of 6',
      'davidson-day': 'Top 3 in 4 of 6',
      'charlotte-catholic': 'Top 3 in 2 of 6',
      'gaston-day': 'Top 3 in 2 of 6',
      'providence-day': 'Top 3 in 6 of 6',
    },
    quals: {
      'charlotte-country-day': { kind: 'scope', text: 'Won in 2021–22, in NCISAA 4A.' },
      'charlotte-latin': {
        kind: 'scope',
        text: 'Second in 2021–22, 2022–23, 2024–25 and 2025–26, and third in 2020–21 and 2023–24, all in NCISAA 4A.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Won in 2023–24, in NCISAA 2A. The school moved up to NCISAA 3A in 2024–25.',
      },
      'charlotte-catholic': { kind: 'scope', text: 'Won in 2025–26, in NCHSAA 6A.' },
      'gaston-day': { kind: 'scope', text: 'Won in 2021–22, in NCISAA 2A.' },
      'providence-day': {
        kind: 'scope',
        text: 'Won in 2020–21, 2022–23, 2023–24, 2024–25 and 2025–26, all in NCISAA 4A.',
      },
    },
  },
  {
    topic: 'sports',
    key: 'cup-best',
    label: 'Best Wells Fargo Cup finish, 2020–21 to 2025–26',
    note: 'Each school’s highest place in its own division across these six seasons. Beneath, the season it came in; when a school reached that place more than once, the most recent. Divisions differ in size and competition, so places do not compare across them.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    rowTip: 'cup',
    values: {
      cannon: '4th',
      'charlotte-christian': '5th',
      'charlotte-catholic': '1st',
      'charlotte-country-day': '1st',
      'charlotte-latin': '2nd',
      'covenant-day': '8th',
      'carmel-christian': '14th',
      'davidson-day': '1st',
      'hickory-grove-christian': '8th',
      'gaston-day': '1st',
      'providence-day': '1st',
      'southlake-christian': '11th',
    },
    subs: {
      cannon: '2023–24',
      'charlotte-christian': '2023–24',
      'charlotte-catholic': '2025–26',
      'charlotte-country-day': '2021–22',
      'charlotte-latin': '2025–26',
      'covenant-day': '2022–23',
      'carmel-christian': '2022–23',
      'davidson-day': '2023–24',
      'hickory-grove-christian': '2022–23',
      'gaston-day': '2021–22',
      'providence-day': '2025–26',
      'southlake-christian': '2021–22',
    },
    quals: {
      cannon: { kind: 'scope', text: '370 points, in NCISAA 4A. Also 4th in 2020–21.' },
      'charlotte-christian': { kind: 'scope', text: '362.5 points, in NCISAA 4A.' },
      'charlotte-catholic': { kind: 'scope', text: '655 points, in NCHSAA 6A. The NCHSAA is a separate association, so its points do not compare with NCISAA points.' },
      'charlotte-country-day': { kind: 'scope', text: '682.5 points, in NCISAA 4A.' },
      'charlotte-latin': { kind: 'scope', text: '690 points, in NCISAA 4A. Also 2nd in 2021–22, 2022–23 and 2024–25.' },
      'covenant-day': { kind: 'scope', text: '322.5 points, in NCISAA 4A.' },
      'carmel-christian': { kind: 'scope', text: '142.5 points, in NCISAA 4A. Also tied for 14th in 2021–22.' },
      'davidson-day': { kind: 'scope', text: '497.5 points, in NCISAA 2A. The school moved to NCISAA 3A in 2024–25.' },
      'hickory-grove-christian': { kind: 'scope', text: '237.5 points, in NCISAA 3A.' },
      'gaston-day': { kind: 'scope', text: '395 points, in NCISAA 2A.' },
      'providence-day': { kind: 'scope', text: '692.5 points, in NCISAA 4A. Also won in 2020–21, 2022–23, 2023–24 and 2024–25.' },
      'southlake-christian': { kind: 'scope', text: '165 points, in NCISAA 3A.' },
    },
  },
  /* ---------------------------------------- Faith & Spiritual Life -- */
  // Faith & Spiritual Life rows, user-approved 2026-11-30 (plan `faithcompare`).
  // Every cell restates a fact on that school's src/data/faithLife/<slug>.ts
  // cards, each cited in source-material/faith-spiritual-life/<slug>/, and
  // `npm run check:faithrows` (chained into the build) holds the cells to the
  // cards. All eleven are `compareOnly`, because the section's stat strip is the
  // program's own `stats`; `noLead`, because no value is better than another
  // (a family that wants weekly chapel and one that wants none read the same
  // row); `textValues`, because the values are phrases. "Not stated" means the
  // school's public pages do not say, never "not required". No row ever
  // carries a count of statement-of-faith articles. `values` lists exactly the
  // schools that hold the area. These rows are APPENDED LAST so no overlay
  // `[N]` path shifts; check:faithrows asserts they stay there.
  {
    topic: 'faith-spiritual-life',
    key: 'faith-tradition',
    label: 'Church tradition',
    note: 'The Christian tradition each school belongs to. Beneath, the church or diocese that runs it, where the school names one.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': 'Baptist',
      'charlotte-catholic': 'Catholic',
      'charlotte-christian': 'Non-denominational',
      'covenant-day': 'Presbyterian (PCA)',
      'hickory-grove-christian': 'Baptist',
      'southlake-christian': 'Presbyterian',
      'trinity-episcopal': 'Episcopal',
    },
    subs: {
      'carmel-christian': 'a ministry of Carmel Baptist Church',
      'charlotte-catholic': 'Diocese of Charlotte',
      'charlotte-christian': 'independent of any church',
      'covenant-day': 'a ministry of Christ Covenant Church',
      'hickory-grove-christian': 'a ministry of Hickory Grove Baptist Church',
      'southlake-christian': 'affiliated with SouthLake Presbyterian Church',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'The school board is a committee of the church, made up of twelve church members.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'One of the diocese’s schools in the Mecklenburg Area Catholic Schools (MACS) system. MACS handles admissions.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'The school says it is not under the direction, influence or support of any particular church. Its trustees, teachers and students come from various denominations.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'The church is a congregation in the Presbyterian Church in America. Its elders appoint the school’s Board of Trustees.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The church started the school in 1995. Its pastors teach in chapel.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Members of the church founded the school. The school affirms the church’s doctrine, found in the Westminster Confession of Faith, the Larger Catechism and the Shorter Catechism.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'The school says its roots are in the Episcopal Church. It does not name a sponsoring parish or diocese.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-family-faith',
    label: 'A family’s faith at admission',
    note: 'What each school’s public pages say about a family’s own faith when it applies. “Not stated” means the pages do not say. It does not mean “not required”.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': 'Christ-following families',
      'charlotte-catholic': 'Catholic priority',
      'charlotte-christian': 'Not stated',
      'covenant-day': 'One Christian parent',
      'hickory-grove-christian': 'Not stated',
      'southlake-christian': 'Students of all faiths',
      'trinity-episcopal': 'Any faith or none',
    },
    subs: {
      'covenant-day': 'active in a local church',
      'southlake-christian': 'a parent’s own faith is not stated',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'The school says it serves families who are Christ-followers. Both parents are interviewed about their faith, and the school does not say whether one parent or both must be Christian.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'MACS, which handles admissions, puts participating Catholics ahead of non-participating Catholic and community families. The handbook also notes that not all of the school’s students are Catholic.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'The public pages do not say whether a parent must be a Christian or attend a church. Applicants to grades 5–12 answer written questions about their faith.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'The school partners with families where at least one parent is a Christ-follower and is actively involved in a local Christian church. Parents discuss their Christian testimony at the interview.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The public pages do not say whether a parent must be a Christian or belong to a church. The family interview covers the school’s mission and Statement of Faith.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school says its founders meant it to proclaim Christ while welcoming students of all faiths. The public pages do not say whether a parent must be a Christian.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'The school says it nurtures students’ spirituality whether they come from a certain faith tradition or no faith background. It says its mission is not to convert.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-pastor-reference',
    label: 'Pastor’s reference to apply',
    note: 'Whether the published application steps ask for a recommendation from the family’s pastor.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': 'Required',
      'charlotte-catholic': 'For Catholic priority',
      'charlotte-christian': 'Not stated',
      'covenant-day': 'Required',
      'hickory-grove-christian': 'Required',
      'southlake-christian': 'Not stated',
      'trinity-episcopal': 'Not stated',
    },
    subs: {
      'covenant-day': 'grades JK–11',
      'hickory-grove-christian': 'every grade',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'The school requires recommendations from your family’s pastor and the student’s teacher(s) as part of admissions.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'MACS, which handles admissions, asks Catholic families for a Parish Participation Voucher signed by their pastor, for priority placement and the Catholic tuition rate.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'None is listed in the published application steps or checklists.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'If you do not know your senior pastor, another pastor, an elder, a deacon or a ministry leader who knows your family may write it.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Every grade’s checklist lists a recommendation form from the family’s pastor.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The published application steps ask for a teacher survey or recommendation. They do not mention a pastor.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'The published application steps list no faith step. The online application is behind a login.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-staff-faith',
    label: 'Teachers must share the faith',
    note: 'Whether the school’s public pages require teachers to hold its faith.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': 'Required for teachers',
      'charlotte-catholic': 'Not stated',
      'charlotte-christian': 'Required',
      'covenant-day': 'Required',
      'hickory-grove-christian': 'Required',
      'southlake-christian': 'Sought in hiring',
      'trinity-episcopal': 'Not stated',
    },
    subs: {
      'carmel-christian': 'and many staff roles',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: '“All faculty positions and many staff positions at Carmel Christian School require applicants to be practicing Christians and have a personal relationship with Jesus Christ.”',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'The school tells job seekers it is an immersive, accessible and authentically Catholic environment. It does not state a faith requirement for staff.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: '“All individuals applying for employment must be willing to serve Christ in the daily performance of their duties and to fully support our statement of faith.”',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'All staff must subscribe to the Reformed faith and its doctrine as set forth in the Westminster Confession of Faith.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The job posting asks for a committed Christian who agrees with the school’s Statement of Faith and is active in a local Bible-believing church.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: '“SouthLake Christian seeks to hire professional, qualified individuals who love Jesus Christ and teach a Biblical worldview.”',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'Job postings ask for a commitment to the school’s three primary values: scholarship, diversity and spirituality. The school does not say whether staff must share a faith.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-worship-required',
    label: 'Is chapel or Mass required?',
    note: 'Whether each school’s public pages say a student must attend. “Not stated” means the pages do not say. It does not mean “not required”.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': 'Not stated',
      'charlotte-catholic': 'Required',
      'charlotte-christian': 'Not stated',
      'covenant-day': 'Not stated',
      'hickory-grove-christian': 'Not stated',
      'southlake-christian': 'Not stated',
      'trinity-episcopal': 'Not stated',
    },
    subs: {
      'charlotte-catholic': 'Catholic or not',
      'southlake-christian': 'all grades attend',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'The public pages do not say whether chapel is required.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'The handbook requires all students to attend Mass, with reverence and respect. Juniors and seniors who miss more than two in a semester lose their exam exemptions.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'The public pages do not say whether chapel is required.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'The public pages do not say whether chapel is required.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The public pages do not say whether chapel is required. Students in grades 6–12 wear Honor Dress to chapel.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school says all classes from junior kindergarten through grade 12 attend chapel. It does not say whether chapel is required, or whether a family may opt a child out.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'The school says its entire community gathers for Friday chapel. It does not say whether a family may opt a child out.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-worship',
    label: 'Chapel or Mass',
    note: 'How often students gather for worship, on each school’s 2026–27 calendar.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': 'Weekly',
      'charlotte-catholic': 'Weekly Mass',
      'charlotte-christian': 'Weekly',
      'covenant-day': 'Weekly',
      'hickory-grove-christian': '10 a year',
      'southlake-christian': 'Weekly',
      'trinity-episcopal': 'Weekly',
    },
    subs: {
      'carmel-christian': 'Wednesdays or Thursdays',
      'charlotte-catholic': 'Mass on campus 5 days a week',
      'charlotte-christian': 'each division has its own',
      'covenant-day': 'grouped by age',
      'hickory-grove-christian': 'mostly Thursday mornings',
      'southlake-christian': 'Wednesdays in Lower and Upper School',
      'trinity-episcopal': '3 times a week in Middle School',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'Elementary on Wednesdays, middle and high school on Thursdays. Student praise bands lead the worship.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'All-School Mass is on Wednesdays, and Mass is said on campus the other four days. Adoration is held every Friday, and Confession is offered four days a week.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Lower School on Thursdays, Middle School on Tuesdays and Upper School on Wednesdays. The whole school gathers for four more chapels a year.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'Chapels have praise songs, Scripture and a message. The whole school also gathers in the church’s Worship Center.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Eight split mornings and two all-school chapels. High schoolers also hear a devotion every Wednesday.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Lower School chapel meets on Wednesday mornings, with separate sessions by grade. The Upper School keeps Wednesdays for chapel.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'The whole school meets for K-8 Chapel on Fridays. The school says Lower School students also have chapel biweekly, grades K–2 on Tuesdays and grades 3–5 on Thursdays.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-classes',
    label: 'Bible or theology class',
    note: 'How often a student takes a faith class. Beneath, the credits a high schooler needs to graduate.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': 'Every year, K–12',
      'charlotte-catholic': 'Every semester, 9–12',
      'charlotte-christian': 'Every year, JK–12',
      'covenant-day': 'Every year, JK–12',
      'hickory-grove-christian': 'Every year, K–12',
      'southlake-christian': 'Every year, JK–12',
      'trinity-episcopal': 'Every week, K–8',
    },
    subs: {
      'carmel-christian': '4 credits to graduate',
      'charlotte-catholic': '4.0 credits to graduate',
      'charlotte-christian': '4 credits to graduate',
      'covenant-day': '3.5 units to graduate',
      'hickory-grove-christian': '4 credits to graduate',
      'southlake-christian': '2 credits to graduate',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'High schoolers must take a Bible course each year they are enrolled. Bible is 4 of the 27 credits needed to graduate.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'Eight theology courses, one each semester. Freshmen also take philosophy.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Students must complete a Bible class each year they are enrolled at Charlotte Christian.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'High schoolers must be enrolled in a Bible course each year. Bible is 3.5 of the 25 units needed to graduate.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Bible classes are mandatory in elementary, middle and high school. Bible is 4 of the 27 credits needed to graduate.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The handbook’s Upper School section says all students must take a Bible class each year. Younger grades have Bible classes too. Each Upper School Bible course is worth 0.5 credit, and every diploma needs 2 Bible credits.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'Faith Studies covers the Bible and world faiths. Each Middle School grade has its own course, ending with World Religions in 8th grade.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-retreats',
    label: 'Retreats',
    note: 'Which students go on a faith retreat, as each school publishes it.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': 'Middle and high school',
      'charlotte-catholic': 'Every grade, every year',
      'charlotte-christian': 'Every division',
      'covenant-day': 'Middle and high school',
      'hickory-grove-christian': 'None published',
      'southlake-christian': 'Grades 7–12',
      'trinity-episcopal': 'Middle School',
    },
    subs: {
      'carmel-christian': 'every student expected',
      'charlotte-catholic': 'required',
      'charlotte-christian': 'included in tuition',
      'covenant-day': 'included in tuition',
      'southlake-christian': 'Windy Gap, each fall',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'A fall retreat at Windy Gap, a Young Life camp in the North Carolina mountains. Elementary and middle school also have a spiritual emphasis week.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'At Camp Thunderbird. Grade-level retreats are mandatory and part of the CCHS curriculum.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Lower School has a full day of Camp S.L.A.M. (Spiritual Life and Meaning) activities. Middle School goes to Carolina Point and Upper School to Windy Gap, both in the North Carolina mountains.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'Both start each year with a retreat at Windy Gap.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The school’s pages describe no retreat.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Two days and nights at Windy Gap, a Young Life retreat center in the North Carolina mountains. Grade 6 has a one-day retreat, and grade 5 spends a school day at a local venue.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'A 6th-grade retreat to Camp Kanuga and a one-day Middle School retreat. The school does not say what happens on either.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-service-hours',
    label: 'Service hours required',
    note: 'The service hours a student must complete, where the school publishes a number.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': '20 a year',
      'charlotte-catholic': '70 to graduate',
      'charlotte-christian': 'Encouraged',
      'covenant-day': 'None published',
      'hickory-grove-christian': 'None published',
      'southlake-christian': 'None published',
      'trinity-episcopal': 'None published',
    },
    subs: {
      'carmel-christian': 'in high school',
      'charlotte-catholic': 'at least 5 a year at a parish',
      'charlotte-christian': 'no number published',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'High schoolers log their hours on a form for the Guidance Office. They also spend Impact Week each year on a mission, academic or internship project.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'Freshmen submit 10 hours, and sophomores, juniors and seniors 20 each year. The handbook requires them of all students, Catholic or not.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'Beginning in sixth grade, students are encouraged to earn service hours each year. The class of 2026 earned 12,556 hours in the Upper School.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'The school publishes no service-hour requirement. Middle schoolers spend two days a year serving local ministries and nonprofits.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The school’s pages give no service-hour requirement. Each quarter, the whole school gives to a local ministry or cause.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school publishes no service-hour rule that applies to every student. Student Mission Fellowship members each volunteer five hours a semester.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'The school publishes no service-hour requirement. Each grade from kindergarten to 7th works with a named community partner.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-mission-trips',
    label: 'Mission trips',
    note: 'Mission trips the school runs, and whether a student must take one.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': 'Required to graduate',
      'charlotte-catholic': 'Offered',
      'charlotte-christian': 'Offered',
      'covenant-day': 'Has run trips',
      'hickory-grove-christian': 'Seniors, every year',
      'southlake-christian': 'Seniors, every year',
      'trinity-episcopal': 'None published',
    },
    subs: {
      'carmel-christian': 'high school',
      'charlotte-catholic': 'two planned for 2027',
      'charlotte-christian': 'grades 9–12',
      'covenant-day': 'no 2026–27 trip listed',
      'hickory-grove-christian': 'Dominican Republic',
      'southlake-christian': 'Puerto Rico',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'To graduate, a high schooler takes a mission trip. Impact Week mission trips can be local, national or international.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'The Dominican Republic in spring 2027 and Kentucky in summer 2027.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'The Upper School offers various local, regional and international mission trips throughout the year, including during Winterim.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'Students have been on school-sponsored mission trips to Spain, Haiti, Belize and Pine Ridge Reservation in South Dakota. The school does not list the years.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Seniors serve together each year on a mission trip to the Dominican Republic. The rest of the high school serves locally that week.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Each year the school sends seniors on a mission trip to Puerto Rico. It does not say whether the trip is required. The 2025-26 school profile also lists a Sophomore Missions Trip to Appalachia.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'The school publishes no mission trip. 8th grade ends with an advocacy trip to Washington, D.C.',
      },
    },
  },
  {
    topic: 'faith-spiritual-life',
    key: 'faith-church-members',
    label: 'For members of the school’s church',
    note: 'A tuition discount or an earlier application date for members of the church or parishes tied to the school.',
    compareOnly: true,
    noLead: true,
    textValues: true,
    values: {
      'carmel-christian': '$600 off per child',
      'charlotte-catholic': 'Parish subsidy',
      'charlotte-christian': 'No sponsoring church',
      'covenant-day': '$400 off per student',
      'hickory-grove-christian': 'Apply two weeks earlier',
      'southlake-christian': 'None published',
      'trinity-episcopal': 'No church named',
    },
    subs: {
      'covenant-day': 'grades JK–12',
    },
    quals: {
      'carmel-christian': {
        kind: 'scope',
        text: 'For members of Carmel Baptist Church.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'The MACS Parish Subsidy Program gives assistance to qualified participating Catholic parishioners with children attending MACS.',
      },
      'charlotte-christian': {
        kind: 'scope',
        text: 'No one church runs the school.',
      },
      'covenant-day': {
        kind: 'scope',
        text: 'For students whose parents are members of Christ Covenant Church. The family affirms its membership during enrollment.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Applications opened on November 2, 2026, for church members, Early Education Center students and siblings, and on November 16 for all new families.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school’s pages describe no tuition discount or earlier application date for members of SouthLake Presbyterian Church.',
      },
      'trinity-episcopal': {
        kind: 'scope',
        text: 'The school does not name a sponsoring parish or diocese. Financial aid is based on demonstrated need.',
      },
    },
  },
  /*
   * Learning Support & Student Services (plan `lscompare`, approved 2026-12-07).
   * Every cell restates src/data/learningSupport/<slug>.ts and is held to it by
   * `check:lsrows`. No fee amount, ever: amounts stay on each school's own page.
   * The leader tint marks the highest count on the two count rows, and on the
   * service rows (`compareAs: 'included'`) the cells where a service comes with
   * tuition. Appended last so no metric-values overlay path shifts.
   */
  {
    topic: 'learning-support',
    key: 'ls-named-staff',
    label: 'Named staff',
    note: 'People the school’s pages name on its learning-support and student-services team. Counted from the Who You\'ll Work With card.',
    compareOnly: true,
    values: {
      cannon: '12',
      'charlotte-catholic': '21',
      'charlotte-country-day': '40',
      'davidson-day': '18',
      'hickory-grove-christian': '9',
      'providence-day': '15',
      'southlake-christian': '6',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'The team includes learning specialists, deans of academic support, Academic Resource Center faculty and five school counselors.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'The team includes Academic Achievement staff, the Options and Pathways staff, the counseling team and health staff.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'The team includes learning specialists, academic coaches, school counselors and school nurses.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The team includes learning specialists, a speech-language pathologist, an occupational therapist, two school counselors and a school nurse.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The team includes Student Services leaders, Educational Support Services teachers and assistants, and academic coaches.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'The team includes learning specialists, school counselors, a tutoring coordinator and nurses.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The team is the Academic Development Center’s director and three teachers, the school counselor and the school nurse.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-counselors',
    label: 'School counselors',
    note: 'School counselors the school lists. A wellness, chaplaincy or mental-health intervention role is not counted.',
    compareOnly: true,
    values: {
      cannon: '5',
      'charlotte-catholic': '6',
      'charlotte-country-day': '6',
      'davidson-day': '2',
      'hickory-grove-christian': 'Not stated',
      'providence-day': '6',
      'southlake-christian': '1',
    },
    subs: {
      'hickory-grove-christian': 'a separate wellness team; the high school has a Director of Counseling',
      'providence-day': 'two in each division',
      'southlake-christian': 'a licensed school counselor',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'Five school counselors on the Student Support Team, Junior Kindergarten through 12th grade.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'A Director of Counseling and five school counselors. The school also lists a Mental Health Intervention Counselor, a mental-health role this row does not count.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Two school counselors in each division, alongside a Director of Health and Wellness.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'A Lower School Counselor and a Middle and Upper School Counselor.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The school’s pages give no count of school counselors. Its wellness team is separate from ESS, and the high school has a Director of Counseling.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Two school counselors in each division.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school lists one licensed school counselor. School counseling covers junior kindergarten through grade 12.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-extra-fee',
    label: 'Any service billed beyond tuition',
    note: 'Whether any support service costs extra. Amounts are on each school’s page, never here.',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'None listed',
      'charlotte-catholic': 'Yes',
      'charlotte-country-day': 'Yes',
      'davidson-day': 'Yes',
      'hickory-grove-christian': 'Yes',
      'providence-day': 'Yes',
      'southlake-christian': 'Yes',
    },
    subs: {
      cannon: 'no service on its pages is billed beyond tuition',
      'charlotte-catholic': 'the Options Program',
      'charlotte-country-day': '1:1 sessions, coaching and therapy',
      'davidson-day': 'LEC sessions, coaching and therapy',
      'hickory-grove-christian': 'ESS services and accommodation plans',
      'providence-day': 'tutoring, speech and occupational therapy',
      'southlake-christian': 'center programs and therapy',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'No support service on the school’s pages is billed beyond tuition.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'The Options Program has its own tuition, in place of the standard rate. The amount is on the school’s Learning Support page.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'One-on-one sessions, Upper School academic coaching, and reading and math intervention are billed through the student’s account. On-campus speech and occupational therapy are paid to the provider. The rates are on the school’s Learning Support page.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Learning Enrichment Center tutoring, academic coaching, social skills groups, and speech and occupational therapy cost extra. So does summer tutoring.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Educational Support Services instruction, academic coaching, the HS Instructional Support Class, testing accommodations and the Accommodations Plan each carry a fee.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'The PD Tutoring Program and on-campus speech and occupational therapy are paid to the provider. No rates are published.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Academic Development Center programs are not covered by tuition. Their prices are on the school’s Learning Support page. No price is published for speech or occupational therapy.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-specialized-teachers',
    label: 'Specialized teachers',
    note: 'Learning specialists or support teachers on staff.',
    group: 'academicSupport',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Included',
      'charlotte-catholic': 'Included',
      'charlotte-country-day': 'Included',
      'davidson-day': 'Included',
      'hickory-grove-christian': 'Included',
      'providence-day': 'Included',
      'southlake-christian': 'Extra fee',
    },
    subs: {
      cannon: 'a learning specialist in each division',
      'charlotte-catholic': 'Academic Achievement Program teachers',
      'charlotte-country-day': 'learning specialists and academic coaches',
      'davidson-day': 'Learning Enrichment Center staff',
      'hickory-grove-christian': 'ESS teachers and academic coaches',
      'providence-day': 'four Learning Specialists',
      'southlake-christian': 'Academic Development Center teachers',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'A learning specialist for each division, with four named, plus a Lower School Reading Interventionist.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'Three Academic Achievement Program teachers, one each for 9th grade, 10th grade, and 11th and 12th grade. The Options/Pathways Program has its own staff.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Nineteen learning specialists and four Upper School academic coaches, led by a director in each division. The school says its Lower School specialists bring advanced training, including Orton-Gillingham.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Nine Learning Specialists, a Lower School Literacy Coach and a Director of Learning Services staff the Learning Enrichment Center.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The school says its ESS teachers and academic coaches/tutors have specialized training. Two ESS teachers and two teacher assistants are named.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Four Learning Specialists: one each in the Lower and Middle School and two in the Upper School.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'A director and three Academic Development Center teachers. The school says its learning specialists come at an additional cost.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-one-on-one',
    label: '1:1 or small-group help',
    note: 'One-on-one or small-group instruction with a specialist.',
    group: 'academicSupport',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Included',
      'charlotte-catholic': 'Included',
      'charlotte-country-day': 'Extra fee',
      'davidson-day': 'Extra fee',
      'hickory-grove-christian': 'Extra fee',
      'providence-day': 'Extra fee',
      'southlake-christian': 'Extra fee',
    },
    subs: {
      'hickory-grove-christian': 'grades K–8',
      'providence-day': 'PD Tutoring Program',
      'southlake-christian': 'center programs',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'Small-group reading in the Lower School, and one-on-one coaching with the Middle and Upper School learning specialists.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'Program teachers provide individual, small-group or push-in support, or a mix, for students who need the most help.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'One-on-one sessions in every division, billed beyond tuition. Small groups are for K–1 literacy only.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Instructors meet with students one-on-one for one or more sessions per week. The family pays for these sessions beyond tuition.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Pull-out or push-in sessions, 1 to 5 a week, for grades K–8. The fee covers case management and testing too.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'The PD Tutoring Program offers one-on-one tutoring in most subject areas and at all grade levels, before and after school. Parents pay the tutor, and no rate is published.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'On the Academic Development Center’s 2026–27 fee schedule, most programs are one-on-one, and three also have a group option. Tuition does not cover them.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-ef-coaching',
    label: 'Executive-function coaching',
    note: 'Coaching on planning, organization and study habits.',
    group: 'academicSupport',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Included',
      'charlotte-catholic': 'Included',
      'charlotte-country-day': 'Extra fee',
      'davidson-day': 'Extra fee',
      'hickory-grove-christian': 'Extra fee',
      'providence-day': 'Not stated',
      'southlake-christian': 'Extra fee',
    },
    subs: {
      'charlotte-catholic': 'taught in the Academic Skills course',
      'charlotte-country-day': 'Upper School academic coaching',
      'hickory-grove-christian': 'high school Academic Coaching',
      'southlake-christian': 'Tutorial Study Hall',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'One-on-one academic coaching in the Middle School, and Upper School Academic Coaches who build executive functioning (EF) skills.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'The Academic Skills course teaches executive function (planning, organizing and focus) strategies and self-advocacy.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Upper School academic coaching costs extra: one coach across core classes in 9th grade, then Humanities or STEM coaching. Middle School support covers organization, planning and study routines.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Academic coaching builds organizational and time management skills, learning techniques and self-advocacy. The family pays for it beyond tuition.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'High school Academic Coaching, up to 3 hours a week, carries a fee beyond tuition. ESS also builds executive functioning (planning, organizing and focus) skills.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'The school does not mention executive-function coaching.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Tutorial Study Hall teaches study skills, time management, test-taking strategies and organization to middle and upper school students. It costs extra.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-accommodations-plan',
    label: 'Accommodations plan',
    note: 'A written plan listing a student’s classroom and testing accommodations (such as extra time on tests).',
    group: 'academicSupport',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Included',
      'charlotte-catholic': 'Included',
      'charlotte-country-day': 'Included',
      'davidson-day': 'Not stated',
      'hickory-grove-christian': 'Extra fee',
      'providence-day': 'Included',
      'southlake-christian': 'Included',
    },
    subs: {
      cannon: 'Learning Plan',
      'charlotte-catholic': 'Student Accommodation Plan',
      'charlotte-country-day': 'Confidential Academic Plan',
      'hickory-grove-christian': 'HGCS Accommodations Plan',
      'providence-day': 'through the Learning Specialists',
      'southlake-christian': 'Educational Plan of Action',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'The Learning Specialist writes a Learning Plan listing classroom and testing accommodations, such as extended time for tests.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'Approved accommodations are recorded in a Student Accommodation Plan.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Accommodations come from the school’s approved list and are recorded in a Confidential Academic Plan (CAP) that every teacher can see.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The school’s pages do not describe an accommodations plan. Learning specialists do have direct contact with the classroom teacher.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'An HGCS Accommodations Plan is built from educational testing or a prior 504/IEP and reviewed each year. It carries a fee beyond tuition.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Families may ask the Learning Specialists for accommodations in the classroom and on standardized tests.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'With documentation, the school can write an Educational Plan of Action (EPA) for a student who qualifies for accommodations. No fee is listed for the plan.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-support-class',
    label: 'Support class in the schedule',
    note: 'A class or regular period in the student’s day set aside for learning support.',
    group: 'academicSupport',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Not stated',
      'charlotte-catholic': 'Included',
      'charlotte-country-day': 'Extra fee',
      'davidson-day': 'Included',
      'hickory-grove-christian': 'Extra fee',
      'providence-day': 'Not stated',
      'southlake-christian': 'Extra fee',
    },
    subs: {
      'charlotte-catholic': 'Academic Skills elective',
      'charlotte-country-day': 'sessions held as class periods',
      'davidson-day': 'Middle School study skills course',
      'hickory-grove-christian': 'HS Instructional Support Class',
      'southlake-christian': 'Tutorial Study Hall',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'No learning-support course appears in the 2026-2027 Upper School Course Catalog.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'Academic Skills is a one-semester elective for grades 9–12. Guided Academic Support follows in grades 10–12.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'There is no learning-support class, but paid sessions are a permanent part of student schedules and are treated as class periods.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'No learning-support class is described, but every Middle School student takes a study skills course each year.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The HS Instructional Support Class meets 5 class periods a week, scheduled by semester. It carries a fee beyond tuition.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'The school’s pages do not describe a learning-support class.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Tutorial Study Hall meets twice a week for 45 minutes with a trained educational coach. It costs extra.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-entrance-testing',
    label: 'Entrance testing',
    note: 'Tests the school asks applicants to take. This is about admission, not about finding a learning need.',
    group: 'testingEvaluation',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Part of admissions',
      'charlotte-catholic': 'Part of admissions',
      'charlotte-country-day': 'Part of admissions',
      'davidson-day': 'Part of admissions',
      'hickory-grove-christian': 'Part of admissions',
      'providence-day': 'Part of admissions',
      'southlake-christian': 'Part of admissions',
    },
    subs: {
      'charlotte-catholic': 'High School Placement Test',
      'charlotte-country-day': 'screening, ISEE',
      'davidson-day': 'Gesell, ISEE',
      'providence-day': 'WPPSI-IV, WISC-V, ISEE',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'The admissions checklist may include an Entrance Evaluation and a Readiness Evaluation.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'Course placement for 9th graders uses High School Placement Test results, with middle school grades and records.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'A psychologist’s standardized screening for younger applicants, the ISEE for grades 5–12, and the TOEFL for international applicants.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The Gesell Readiness Assessment for Junior Kindergarten–1st Grade, a reading assessment and the at-home ISEE for 2nd–4th Grade, and the ISEE for 5th–12th Grade.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Scheduled through the Student Services office once admissions has every required form.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'The WPPSI-IV for TK through rising 1st grade, the WISC-V for grades 2–4, and the ISEE from grade 5.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school says entrance testing may be required for any grade. It names no test.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-testing-accommodations',
    label: 'Testing accommodations',
    note: 'Extra time or other changes on school tests, and help asking College Board and ACT for them.',
    group: 'testingEvaluation',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Included',
      'charlotte-catholic': 'Included',
      'charlotte-country-day': 'Included',
      'davidson-day': 'Not stated',
      'hickory-grove-christian': 'Extra fee',
      'providence-day': 'Included',
      'southlake-christian': 'Included',
    },
    subs: {
      cannon: 'College Board and ACT help',
      'charlotte-catholic': 'SAT and ACT Special Testing',
      'charlotte-country-day': 'College Board, ACT and IB requests',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'Testing accommodations are part of each Learning Plan. After a plan has been in place for at least four months, the Learning Specialist may help request College Board and ACT accommodations.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'SAT and ACT Special Testing is run directly through Academic Achievement.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Approved accommodations include extended time (50% more) on Country Day tests. The school submits College Board, ACT and IB requests, but Country Day accommodations do not automatically transfer.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The school’s pages do not describe testing accommodations, for the ISEE or school exams.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Approved pull-out or push-in testing carries a fee beyond tuition, set by the number of subjects.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Requested through the Learning Specialists, for classroom and standardized tests. The school does not say who files College Board and ACT requests.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school gives reasonable accommodations in the classroom and during testing. It does not say who files College Board and ACT requests.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-psychoed',
    label: 'Psychoeducational evaluation',
    note: 'Who does the testing that shows how a child learns (a psychoeducational evaluation).',
    group: 'testingEvaluation',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Family provides',
      'charlotte-catholic': 'Referred out',
      'charlotte-country-day': 'Referred out',
      'davidson-day': 'Not stated',
      'hickory-grove-christian': 'Referred out',
      'providence-day': 'Not stated',
      'southlake-christian': 'Not stated',
    },
    subs: {
      cannon: 'from a licensed psychologist',
      'charlotte-catholic': 'a list of outside evaluators',
      'charlotte-country-day': 'a list of preferred providers',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'Families supply it, from a licensed clinical psychologist. The school does not say it tests in-house or name providers.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'Done outside the school. The school lists 12 evaluators for families but does not endorse them.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Done by outside providers at the family’s cost. The school publishes a list of preferred providers, some accepting insurance.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The school’s pages describe neither in-house testing nor a referral list.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The school helps families connect with educational testing providers, as needed.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'The school serves students going through psychoeducational evaluations, but it does not say who carries them out.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'Center programs use evaluation results, but the school does not say who does the testing.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-documents',
    label: 'Documents needed for support',
    note: 'What the family must hand in before the school provides support.',
    group: 'testingEvaluation',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Family provides',
      'charlotte-catholic': 'Family provides',
      'charlotte-country-day': 'Family provides',
      'davidson-day': 'Not stated',
      'hickory-grove-christian': 'Family provides',
      'providence-day': 'Not stated',
      'southlake-christian': 'Family provides',
    },
    subs: {
      cannon: 'an evaluation from the last 3 years',
      'charlotte-catholic': 'an evaluation from the last 3 years and a diagnosis',
      'charlotte-country-day': 'a full psychoeducational evaluation',
      'hickory-grove-christian': 'testing results or a current IEP/504',
      'southlake-christian': 'documentation for an accommodations plan',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'A complete psychoeducational evaluation from the last 3 years, with subtest scores and recommended accommodations.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'A Psychoeducational or Neurological Assessment dated within the last three years, and a DSM diagnosis from a psychologist.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Formal accommodations need a full psychoeducational evaluation, sent through a secure online form. Learning-support sessions need none.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The school’s pages ask for no documents. The learning center’s request form asks for grade, services, goals and frequency.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'Admissions checklists ask for educational or diagnostic testing results and a current IEP/504, if applicable.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Services are for students with a diagnosis or an evaluation under way, but the school does not say what to submit or when.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school asks for documentation before it writes an Educational Plan of Action, and does not say what kind. Center programs weigh evaluation results and teacher recommendations.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-speech',
    label: 'Speech-language therapy',
    note: 'Speech and language therapy for students who need it.',
    group: 'therapy',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Referred out',
      'charlotte-catholic': 'Not stated',
      'charlotte-country-day': 'Extra fee',
      'davidson-day': 'Extra fee',
      'hickory-grove-christian': 'Not stated',
      'providence-day': 'Extra fee',
      'southlake-christian': 'Extra fee',
    },
    subs: {
      'charlotte-country-day': 'contracted therapists on campus; family pays the provider',
      'davidson-day': 'on campus, through a contract',
      'providence-day': 'two contracted therapists; Lower School',
      'southlake-christian': 'a contracted pathologist; no price published',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'The Lower School Learning Specialist helps families find outside help, such as speech therapists.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'The school’s pages do not list speech-language therapy.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Contracted therapists can screen and provide therapy at school. The family pays the provider directly.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'Through a contract with Speech Techniques, one-on-one and on campus during the school day. The family pays beyond tuition.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The school’s pages do not list speech-language therapy.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Providence Day currently contracts with two speech and language therapists. Sessions are on campus for Lower School students, and parents pay the clinician directly.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school has a contracted speech-language pathologist. The center lists speech therapy among its services, and tuition does not cover its programs. No price is published.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-counseling',
    label: 'Counseling and emotional support',
    note: 'School counseling for personal, emotional or social concerns.',
    group: 'wellnessHealth',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Included',
      'charlotte-catholic': 'Included',
      'charlotte-country-day': 'Included',
      'davidson-day': 'Included',
      'hickory-grove-christian': 'Included',
      'providence-day': 'Included',
      'southlake-christian': 'Included',
    },
    subs: {
      cannon: 'short-term counseling and small groups',
      'charlotte-catholic': 'counselor kept for all four years',
      'charlotte-country-day': 'two counselors in each division',
      'hickory-grove-christian': 'faith-based wellness team',
      'providence-day': 'two counselors in each division',
      'southlake-christian': 'one licensed school counselor',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'Five school counselors offer wellness lessons, check-ins, short-term individual counseling sessions and small groups.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'Five school counselors, assigned by last name and kept for all four years, help with personal, emotional or social concerns.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Six school counselors, two in each division. Lower School counselors refer families to outside experts when appropriate.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The school has a Lower School Counselor and a Middle and Upper School Counselor.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The wellness team offers biblical counsel through mentorship and discipleship, and peer support groups. It is separate from ESS, and the school does not describe it as clinical.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Two school counselors in each division offer direct counseling services.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school lists one licensed school counselor. Lower School counseling is one-on-one, in small groups and in the classroom. The Academic Development Center also lists mental health counseling, but no provider or price.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-crisis',
    label: 'Crisis resources',
    note: 'Crisis lines or a crisis page the school publishes.',
    group: 'wellnessHealth',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Referred out',
      'charlotte-catholic': 'Referred out',
      'charlotte-country-day': 'Referred out',
      'davidson-day': 'Not stated',
      'hickory-grove-christian': 'Referred out',
      'providence-day': 'Not stated',
      'southlake-christian': 'Not stated',
    },
    subs: {
      cannon: 'a crisis resources page',
      'charlotte-catholic': 'a crisis page',
      'charlotte-country-day': 'crisis lines on the Health Services page',
      'hickory-grove-christian': 'a crisis resources page',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'A Mental Health and Crisis Resources page lists the 988 Suicide and Crisis Lifeline and the NC Peer Warmline.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'The school’s crisis page lists the 988 Suicide & Crisis Lifeline and the North Carolina Peer Warmline.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'The Health Services page links the 988 Suicide & Crisis Lifeline, the Crisis Text Line and the NC Peer Warmline.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The school’s pages publish no crisis resources.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'A Mental Health & Crisis Resources page lists the 988 Suicide & Crisis Lifeline and the NC Peer Warmline.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'The school’s pages list no crisis lines. School counselors are trained in crisis prevention and intervention.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The school’s counseling page lists books for parents and no crisis line.',
      },
    },
  },
  {
    topic: 'learning-support',
    key: 'ls-nurse',
    label: 'School nurse',
    note: 'A nurse on campus during the school day.',
    group: 'wellnessHealth',
    compareOnly: true,
    textValues: true,
    compareAs: 'included',
    values: {
      cannon: 'Included',
      'charlotte-catholic': 'Included',
      'charlotte-country-day': 'Included',
      'davidson-day': 'Included',
      'hickory-grove-christian': 'Not stated',
      'providence-day': 'Included',
      'southlake-christian': 'Included',
    },
    subs: {
      'charlotte-country-day': 'two full-time nurses on each campus',
      'southlake-christian': 'the Eagle Clinic, one nurse',
    },
    quals: {
      cannon: {
        kind: 'scope',
        text: 'The school has a Lead School Nurse and a School Nurse.',
      },
      'charlotte-catholic': {
        kind: 'scope',
        text: 'A lead nurse, who directs student health services for the MACS schools, and two health staff.',
      },
      'charlotte-country-day': {
        kind: 'scope',
        text: 'Two full-time nurses on each campus.',
      },
      'davidson-day': {
        kind: 'scope',
        text: 'The school has a School Nurse.',
      },
      'hickory-grove-christian': {
        kind: 'scope',
        text: 'The school’s pages name no school nurse.',
      },
      'providence-day': {
        kind: 'scope',
        text: 'Health Room nurses are on duty 7:45 a.m. to 3:45 p.m., Monday through Friday. Extended Day has its own nurse.',
      },
      'southlake-christian': {
        kind: 'scope',
        text: 'The Eagle Clinic has one nurse.',
      },
    },
  },
  // ---- Admissions (plan `admissionscompare`, design approved 2026-12-08) ----
  // Nineteen rows in five groups, every one for all 14 roster schools. Cells
  // restate src/data/admissionsPrograms/<slug>.ts for the thirteen guide schools and
  // source-material/admissions/_compare/ for the other one, and `check:admrows`
  // holds every date and fee to them. A null cell is structural: it renders from
  // `needsDivisions` + BRANDS ("Ends at grade 8", "Starts at grade 9", "No TK").
  // Every other cell carries a `school` qual. Roll the cycle with
  // ADMISSIONS_COMPARE_CYCLE and the cells together.
  {
    topic: 'admissions',
    key: 'adm-deadline-tk',
    label: 'TK or JK application deadline',
    note: 'The year before kindergarten. Schools call it TK, JK or Pre-K.',
    group: 'keyDates',
    needsDivisions: ['lower', 'tk'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Jan 15, 2027',
      'carmel-christian': null,
      'charlotte-catholic': null,
      'charlotte-christian': 'Jan 2, 2027',
      'charlotte-country-day': 'Jan 2, 2027',
      'charlotte-latin': 'Jan 2, 2027',
      'charlotte-prep': 'Jan 2, 2027',
      'covenant-day': 'Jan 2, 2027',
      'davidson-day': 'Not stated',
      'gaston-day': 'Rolling',
      'hickory-grove-christian': 'Rolling',
      'providence-day': 'Jan 2, 2027',
      'trinity-episcopal': null,
      'southlake-christian': 'Dec 31, 2026',
    },
    subs: {
      cannon: 'Junior Kindergarten; first round, rolling after',
      'charlotte-christian': 'JK; same date as K',
      'charlotte-country-day': 'JK; same date as K',
      'charlotte-latin': 'TK, for children newly five',
      'charlotte-prep': 'TK; priority deadline',
      'covenant-day': 'JK; priority deadline',
      'davidson-day': 'Junior Kindergarten',
      'gaston-day': 'Pre-K; recommended date Feb 15',
      'hickory-grove-christian': 'TK; opens to the public Nov 16, 2026',
      'providence-day': 'TK; same date as K',
      'southlake-christian': 'JK; priority deadline, rolling after',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'Cannon’s admission calendar gives January 15, 2027 as the first-round date for every grade, Junior Kindergarten included. Later applications are reviewed on a rolling basis from March 16, space permitting.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'This is a CAIS priority date for the JK application and its $100 fee. After it, the school keeps admitting on a rolling basis where grade-level space permits.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The application form and $100 fee are due by this date. The teacher recommendation follows by Jan 15, 2027, and the CAIS test and the child’s classroom visit by Feb 1, 2027.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'Only the application is due by this date; the CAIS brochure Latin links to says testing is due by Feb 1, 2027. No age or birthday cutoff is published, so families ask admissions where their child falls.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'TK applies on the Early School and Kindergarten track, through the FACTS portal with the $100 fee. TK applicants take no test, and the teacher recommendation is due February 1, 2027.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'Junior Kindergarten (JK) applies by this priority date, with the $100 fee; testing and documents are due February 1, 2027. A later application is considered if space allows.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Davidson Day’s admission pages do not give an application deadline for Junior Kindergarten. Its process page says first-round decisions come at the beginning of March.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Gaston Day reviews applications on a rolling basis, depending on available space. It suggests applying by February 15 each year, and Pre-K children should be 4 by August 15th.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'Church members, Early Education Center (EEC) students and current-student siblings can apply from November 2, 2026. There is no closing date; admission is rolling and depends on space in the grade.',
      },
      'providence-day': {
        kind: 'school',
        text: 'Applications in by this date get first-round review, and materials and all three TK assessments are due Feb 1, 2027. Later applications are reviewed on a rolling basis for any remaining seats.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'JK and Kindergarten share a priority application deadline of December 31, 2026. After the priority round, applications are taken on a rolling basis through August 31, 2027, as space allows.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-decision-tk',
    label: 'TK or JK decisions released',
    note: 'When families hear back, for applications made by the deadline.',
    group: 'keyDates',
    needsDivisions: ['lower', 'tk'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Mar 1',
      'carmel-christian': null,
      'charlotte-catholic': null,
      'charlotte-christian': 'Feb 26, 2027',
      'charlotte-country-day': 'Feb 26, 2027',
      'charlotte-latin': 'Feb 26, 2027',
      'charlotte-prep': 'Feb 26, 2027',
      'covenant-day': 'Feb 26, 2027',
      'davidson-day': 'Early March',
      'gaston-day': 'Not stated',
      'hickory-grove-christian': 'Rolling',
      'providence-day': 'Feb 26, 2027',
      'trinity-episcopal': null,
      'southlake-christian': 'Jan 31, 2027',
    },
    subs: {
      cannon: 'first-round decisions',
      'charlotte-prep': 'emailed',
      'davidson-day': 'first round',
      'gaston-day': 'decisions sent by mail',
      'hickory-grove-christian': 'no fixed date',
      'southlake-christian': 'priority decisions',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'The school mails first-round decision letters on March 1. Families who accept return the new-student enrollment contract online by March 15.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'Decisions post at 4 p.m. on the decision tab of myCCS, the school’s admissions portal. The signed enrollment contract is due by noon on Mar 5, 2027.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'Decisions come out on this date, and the family’s response and enrollment contract are due Mar 5, 2027. Any financial aid award is sent with the contract.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'This is the school’s notification day for TK and Kindergarten, and financial aid award decisions come the same day. The CAIS brochure Latin links to says the enrollment contract is due Mar 5, 2027.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Decisions are emailed at 4:00 p.m. The enrollment contract and the $2,000 down payment are due by noon on March 5, 2027.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'Priority decisions are emailed at 4:00 p.m., six weeks ahead of the grades 1–11 track. The signed enrollment contract is due by noon on March 5, 2027.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'The first round of admission decisions comes out at the beginning of March, for every grade. The school does not give an exact date or say how decisions are sent.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Gaston Day gives no decision date for Pre-K. After an on-campus readiness assessment and the Admissions Committee’s review, the school sends notification of admission by mail.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'The decision is sent in writing once testing and the family interview are done. If your child is accepted, a nonrefundable $500 deposit is due and applies toward tuition.',
      },
      'providence-day': {
        kind: 'school',
        text: 'First-round decisions release at 4:00 p.m. The signed contract and $2,500 deposit are due at noon on Mar 5, 2027.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The school’s calendar says priority decisions for JK and Kindergarten are made by January 31, 2027. The Admissions Office then emails families about enrolling.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-deadline-k',
    label: 'Kindergarten application deadline',
    note: 'The last day to apply for kindergarten.',
    group: 'keyDates',
    needsDivisions: ['lower'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Jan 15, 2027',
      'carmel-christian': 'Jan 6, 2027',
      'charlotte-catholic': null,
      'charlotte-christian': 'Jan 2, 2027',
      'charlotte-country-day': 'Jan 2, 2027',
      'charlotte-latin': 'Jan 2, 2027',
      'charlotte-prep': 'Jan 2, 2027',
      'covenant-day': 'Jan 2, 2027',
      'davidson-day': 'Not stated',
      'gaston-day': 'Rolling',
      'hickory-grove-christian': 'Rolling',
      'providence-day': 'Jan 2, 2027',
      'trinity-episcopal': 'Jan 2, 2027',
      'southlake-christian': 'Dec 31, 2026',
    },
    subs: {
      cannon: 'first round, every grade; rolling after',
      'carmel-christian': 'early deadline Dec 2, 2026, with $100 off the fee',
      'charlotte-prep': 'priority deadline; later applications still possible',
      'covenant-day': 'priority deadline',
      'gaston-day': 'recommended date Feb 15, every grade',
      'hickory-grove-christian': 'opens to the public Nov 16, 2026',
      'southlake-christian': 'priority deadline; rolling after',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'January 15, 2027 is the first-round date for every grade. Supplemental application materials are due February 15, and later applications roll from March 16.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Kindergarten applicants must be five by July 31st of the school year. After the deadline, the school still accepts applications on a continuing basis, as space allows.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'The application and $100 fee are due by this CAIS priority date, almost two weeks before grades 1–12. The teacher recommendation follows by Jan 15, 2027 and CAIS testing by Feb 1, 2027.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The application form and $100 fee are due by this date, almost two weeks ahead of grades 1–12. CAIS testing and the child’s classroom visit follow by Feb 1, 2027.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The application is due by this date, thirteen days ahead of Grades 1–11. The school publishes no date for the rest of the file, so the portal checklist shows what is still due.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Apply in the FACTS portal and pay the $100 fee by this date; testing and the teacher recommendation are due February 1, 2027. Later applicants will be scheduled for a visit as slots become available.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'The application and $100 fee are due by this priority date, almost two weeks ahead of grades 1–11. A child should be five by June 1, 2027 to apply for kindergarten.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Davidson Day’s admission pages do not give an application deadline for kindergarten. Its process page says first-round decisions come at the beginning of March.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Applications are reviewed as they arrive, while space lasts. The school recommends applying by February 15, the same date every year, and kindergarten applicants should be 5 by August 15th.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'Church members, Early Education Center (EEC) students and siblings can apply from November 2, 2026. A child turning five by October 16 is eligible for Kindergarten (K5); admission then rolls as space allows.',
      },
      'providence-day': {
        kind: 'school',
        text: 'Applications in by this date get first-round review. The WPPSI-IV, the School Readiness Screening and the Classroom Visit are all due by Feb 1, 2027.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'The application and $100 fee are due through the FACTS portal, almost two weeks ahead of every other grade. Recommendations and WPPSI-IV testing are due February 1, 2027.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'Kindergarten applies by the same December 31, 2026 priority date as JK. The $100 application fee is paid with the online application.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-decision-k',
    label: 'Kindergarten decisions released',
    note: 'When families hear back, for applications made by the deadline.',
    group: 'keyDates',
    needsDivisions: ['lower'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Mar 1',
      'carmel-christian': 'Feb 23, 2027',
      'charlotte-catholic': null,
      'charlotte-christian': 'Feb 26, 2027',
      'charlotte-country-day': 'Feb 26, 2027',
      'charlotte-latin': 'Feb 26, 2027',
      'charlotte-prep': 'Feb 26, 2027',
      'covenant-day': 'Feb 26, 2027',
      'davidson-day': 'Early March',
      'gaston-day': 'Not stated',
      'hickory-grove-christian': 'Rolling',
      'providence-day': 'Feb 26, 2027',
      'trinity-episcopal': 'Feb 26, 2027',
      'southlake-christian': 'Jan 31, 2027',
    },
    subs: {
      cannon: 'first-round decisions',
      'carmel-christian': 'for files complete by Feb 2',
      'charlotte-prep': 'emailed',
      'davidson-day': 'first round',
      'gaston-day': 'decisions sent by mail',
      'hickory-grove-christian': 'no fixed date',
      'trinity-episcopal': 'emailed',
      'southlake-christian': 'priority decisions',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'First-round decision letters are mailed on March 1. New-student enrollment contracts are then due online on March 15.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Decisions begin February 23, 2027 for files complete by February 2, 2027. The family is notified by email after the Admissions Committee’s final review.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'The decision appears on the myCCS decision tab at 4 p.m., six weeks ahead of the grades 1–12 track. Families return the enrollment contract by noon on Mar 5, 2027.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'Kindergarten hears back six weeks ahead of grades 1–12. The family’s response and the enrollment contract are due Mar 5, 2027.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'Admission and financial aid award decisions both come on this notification day. The CAIS brochure Latin links to says the enrollment contract is due Mar 5, 2027.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Decisions are emailed at 4:00 p.m., six weeks before Grades 1–8. The enrollment contract and the $2,000 down payment are due by noon on March 5, 2027.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'Priority decisions are emailed at 4:00 p.m. The signed enrollment contract and the $1,000 deposit are due by noon on March 5, 2027.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'The first round of admission decisions comes out at the beginning of March, for every grade. The school does not give an exact date.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'No decision date is published. Once the file is complete and the child has had an on-campus readiness assessment, the Admissions Committee reviews it and sends the decision by mail.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'The decision is sent in writing and weighs testing, recommendations, the interview and behavior reports. Suspensions, expulsions or failed courses on record mean an automatic denial.',
      },
      'providence-day': {
        kind: 'school',
        text: 'First-round decisions release at 4:00 p.m. Any financial aid decision arrives inside the Enrollment Agreement, which is due with the deposit at noon on Mar 5, 2027.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'Decisions are emailed on Friday, February 26, 2027, and no CAIS school requires a contract before March 5, 2027. Every family that finishes the process is invited to a Follow-Up Conference, whatever the outcome.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'Priority decisions for Kindergarten are made by January 31, 2027. Later applications are considered from February 20 to August 31, 2027, as space allows.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-deadline-6',
    label: '6th-grade application deadline',
    note: 'The last day to apply to start middle school here.',
    group: 'keyDates',
    needsDivisions: ['middle'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Jan 15, 2027',
      'carmel-christian': 'Feb 3, 2027',
      'charlotte-catholic': null,
      'charlotte-christian': 'Jan 15, 2027',
      'charlotte-country-day': 'Jan 15, 2027',
      'charlotte-latin': 'Jan 15, 2027',
      'charlotte-prep': 'Jan 15, 2027',
      'covenant-day': 'Jan 15, 2027',
      'davidson-day': 'Not stated',
      'gaston-day': 'Rolling',
      'hickory-grove-christian': 'Rolling',
      'providence-day': 'Jan 15, 2027',
      'trinity-episcopal': 'Jan 15, 2027',
      'southlake-christian': 'Jan 31, 2027',
    },
    subs: {
      cannon: 'first round; rolling after',
      'charlotte-prep': 'priority deadline',
      'covenant-day': 'priority deadline; rolling after',
      'gaston-day': 'recommended date Feb 15',
      'hickory-grove-christian': 'opens to the public Nov 16, 2026',
      'southlake-christian': 'priority deadline; rolling after',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'Applications received by January 15, 2027 are part of first-round decisions. Later ones are processed on a rolling basis beginning March 16.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'February 3, 2027 is the one deadline for grades 1–12. After it, the school accepts applications on a continuing basis, and acceptances depend on available space.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'This CAIS priority date covers the application and $100 fee; the questionnaire, recommendations, records and ISEE scores are due Feb 26, 2027. After that, admissions roll where the grade has space.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The application form and $100 fee are due by this date. The ISEE, the faculty meeting and supporting materials follow by Feb 26, 2027, and grade 6 attends the Bissell campus.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'This is the deadline for Grades 1–11. The ISEE and all file material are due Feb 26, 2027, and the school says sixth grade is a year when it naturally expands.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Apply in the FACTS portal and pay the $100 fee by this priority date. Recommendations, ISEE results and transcripts are due February 26, 2027.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'The application and $100 fee are due by this priority date, and ISEE scores must be submitted by February 26, 2027. A later application gets no shadow visit or interview until priority decisions finish April 9.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Davidson Day’s admission pages do not give an application deadline for 6th grade. Its process page says first-round decisions come at the beginning of March.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'The same rolling review and February 15 recommendation cover every division. The date stays the same from year to year.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'Church members, Early Education Center (EEC) students and siblings can apply from November 2, 2026. Testing is scheduled only after all four recommendations and the records arrive, so the forms set the pace.',
      },
      'providence-day': {
        kind: 'school',
        text: 'Applications in by this date get first-round review, with materials and the ISEE due Feb 26, 2027. Later applications are reviewed on a rolling basis for any remaining seats.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'The application and $100 fee are due through the FACTS portal. Two teacher recommendations (English and math), the transcript and ISEE scores are due February 26, 2027.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'January 31, 2027 is the priority date for Grades 1–12. Supporting documents and assessments are to be complete by February 1, 2027.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-decision-6',
    label: '6th-grade decisions released',
    note: 'When families hear back, for applications made by the deadline.',
    group: 'keyDates',
    needsDivisions: ['middle'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Mar 1',
      'carmel-christian': 'Mar 16, 2027',
      'charlotte-catholic': null,
      'charlotte-christian': 'Apr 9, 2027',
      'charlotte-country-day': 'Apr 9, 2027',
      'charlotte-latin': 'Apr 9, 2027',
      'charlotte-prep': 'Apr 9, 2027',
      'covenant-day': 'Apr 9, 2027',
      'davidson-day': 'Early March',
      'gaston-day': 'Not stated',
      'hickory-grove-christian': 'Rolling',
      'providence-day': 'Apr 9, 2027',
      'trinity-episcopal': 'Apr 9, 2027',
      'southlake-christian': 'Feb 19, 2027',
    },
    subs: {
      cannon: 'first-round decisions',
      'carmel-christian': 'for files complete by Mar 2',
      'davidson-day': 'first round',
      'gaston-day': 'decisions sent by mail',
      'hickory-grove-christian': 'no fixed date',
      'trinity-episcopal': 'emailed',
      'southlake-christian': 'priority decisions',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'Cannon mails its first round of decision letters on March 1. Families who accept submit the enrollment contract online by March 15.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Decisions begin on this date for files complete by March 2, 2027. The family is notified by email after the Admissions Committee’s final review.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'Decisions post to the myCCS decision tab at 4 p.m., and the enrollment contract is due by noon on Apr 16, 2027. A sibling of a JK or K applicant hears on Feb 26, 2027 instead.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'Decisions come out on this date, and the family’s response and enrollment contract are due Apr 16, 2027. Any financial aid award is sent with the contract.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'This is the school’s notification day for Grades 1-11, and financial aid award decisions come the same day. No enrollment contract due date is published, so families ask admissions.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Decisions are emailed at 4:00 p.m. The enrollment contract and the $2,000 down payment are due by noon on April 16, 2027.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'Priority decisions are emailed at 4:00 p.m. The signed enrollment contract and the $1,000 deposit are due by noon on April 16, 2027.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'First-round decisions for every grade are released at the beginning of March. Families who enroll then pay a deposit, which the school drafts from the bank account on file.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'No decision date is given for Middle School. Once the file is complete, the Admissions Committee reviews it, and the school sends notification of admission by mail.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'The decision is sent in writing after testing and the family interview. It weighs grades, recommendation letters, behavior and tests, and a suspension, expulsion or failed course means automatic denial.',
      },
      'providence-day': {
        kind: 'school',
        text: 'First-round decisions release at 4:00 p.m. The signed contract and $2,500 deposit are due at noon on Apr 16, 2027 to secure the seat.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'Decisions are emailed on Friday, April 9, 2027. Every family that finishes the process, admitted or not, is invited to a Follow-Up Conference with the admission team.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'Priority decisions for Grades 1–12 are made by February 19, 2027. After that, the school takes applications on a rolling basis, as space allows.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-deadline-9',
    label: '9th-grade application deadline',
    note: 'The last day to apply to start high school here.',
    group: 'keyDates',
    needsDivisions: ['upper'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Jan 15, 2027',
      'carmel-christian': 'Feb 3, 2027',
      'charlotte-catholic': 'End of Feb 2027',
      'charlotte-christian': 'Jan 15, 2027',
      'charlotte-country-day': 'Jan 15, 2027',
      'charlotte-latin': 'Jan 15, 2027',
      'charlotte-prep': null,
      'covenant-day': 'Jan 15, 2027',
      'davidson-day': 'Not stated',
      'gaston-day': 'Rolling',
      'hickory-grove-christian': 'Rolling',
      'providence-day': 'Jan 15, 2027',
      'trinity-episcopal': null,
      'southlake-christian': 'Jan 31, 2027',
    },
    subs: {
      cannon: 'first round; rolling after',
      'charlotte-catholic': 'priority round for all MACS schools; rolling after',
      'covenant-day': 'priority deadline; rolling after',
      'gaston-day': 'recommended date Feb 15',
      'hickory-grove-christian': 'opens to the public Nov 16, 2026',
      'southlake-christian': 'priority deadline; rolling after',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'January 15, 2027 is the first-round date for every grade. Applications after it are processed on a rolling basis beginning March 16, space permitting.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'February 3, 2027 is the one deadline for grades 1–12. Later applications are still taken on a continuing basis, and acceptances depend on available space.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'Mecklenburg Area Catholic Schools (MACS) runs admissions for the school. Files complete, checklist included, by the last day of February 2027 are in the priority round; later ones are reviewed on a rolling basis.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'The application and $100 fee are due by this CAIS priority date; the rest of the file is due Feb 26, 2027. Then the school keeps admitting on a rolling basis where grade-level space permits.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The application form and $100 fee are due by this date. The ISEE, the faculty meeting and supporting materials follow by Feb 26, 2027, and grade 9 attends the Cannon campus.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'This date covers Grades 9–11; the school’s dates list names no deadline for Grade 12. The ISEE and all file material are due Feb 26, 2027.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'The application and $100 fee are due by this priority date, and ISEE scores must be submitted by February 26, 2027. A later application gets no shadow visit or interview until priority decisions finish April 9.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Davidson Day’s admission pages do not give an application deadline for 9th grade. Its process page says first-round decisions come at the beginning of March.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Upper School applications are reviewed on a rolling basis, depending on available space. February 15 is a recommended date, the same every year, not a cutoff.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'Church members, Early Education Center (EEC) students and siblings can apply from November 2, 2026. High school adds a required shadow day and a placement test, both after the forms arrive.',
      },
      'providence-day': {
        kind: 'school',
        text: 'Applications in by this date get first-round review, with the ISEE, recommendations and interviews due Feb 26, 2027. Later applications are reviewed on a rolling basis for any remaining seats.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'Grades 1–12 share one priority date, January 31, 2027. Rolling admission then runs from February 20 to August 31, 2027, as space allows.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-decision-9',
    label: '9th-grade decisions released',
    note: 'When families hear back, for applications made by the deadline.',
    group: 'keyDates',
    needsDivisions: ['upper'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Mar 1',
      'carmel-christian': 'Mar 16, 2027',
      'charlotte-catholic': 'Mar 15',
      'charlotte-christian': 'Apr 9, 2027',
      'charlotte-country-day': 'Apr 9, 2027',
      'charlotte-latin': 'Apr 9, 2027',
      'charlotte-prep': null,
      'covenant-day': 'Apr 9, 2027',
      'davidson-day': 'Early March',
      'gaston-day': 'Not stated',
      'hickory-grove-christian': 'Rolling',
      'providence-day': 'Apr 9, 2027',
      'trinity-episcopal': null,
      'southlake-christian': 'Feb 19, 2027',
    },
    subs: {
      cannon: 'first-round decisions',
      'carmel-christian': 'for files complete by Mar 2',
      'charlotte-catholic': 'by email, 2027 priority round',
      'davidson-day': 'first round',
      'gaston-day': 'decisions sent by mail',
      'hickory-grove-christian': 'no fixed date',
      'southlake-christian': 'priority decisions',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'First-round decision letters are mailed on March 1. Accepted families then have until March 15 to submit the new-student enrollment contract online.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Decisions begin on this date for files complete by March 2, 2027. The family is notified by email after the Admissions Committee’s final review.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'MACS emails priority-round decisions on March 15. Families who accept then submit a non-refundable enrollment deposit to hold the seat.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'Decisions post to the myCCS decision tab at 4 p.m., and the enrollment contract is due by noon on Apr 16, 2027. A sibling of a JK or K applicant hears on Feb 26, 2027 instead.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'Families have one week to respond: the response and enrollment contract are due Apr 16, 2027. Any financial aid award arrives with the contract.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'This notification day covers Grades 9–11, and financial aid award decisions come the same day. No date is published for Grade 12, and no contract due date is published.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'Priority decisions are emailed at 4:00 p.m. The signed enrollment contract and the $1,000 deposit are due by noon on April 16, 2027.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'First-round decisions for every grade are released at the beginning of March. The school does not print an exact date or say whether later rounds follow.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Gaston Day gives no decision date for Upper School. After the Admissions Committee reviews a complete file, the school sends notification of admission by mail.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'The decision is sent in writing, with no fixed date. Any suspensions, expulsions or failed courses on record mean an automatic denial, which matters most with a long high school transcript.',
      },
      'providence-day': {
        kind: 'school',
        text: 'First-round decisions release at 4:00 p.m. The signed contract and $2,500 deposit are due at noon on Apr 16, 2027, and any aid decision arrives inside the Enrollment Agreement.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The school’s calendar says priority decisions for Grades 1–12 are made by February 19, 2027. The Admissions Office emails families with next steps.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-app-fee',
    label: 'Application fee',
    note: 'Paid when you apply.',
    group: 'applyCosts',
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: '$95',
      'carmel-christian': '$250',
      'charlotte-catholic': '$120',
      'charlotte-christian': '$100',
      'charlotte-country-day': '$100',
      'charlotte-latin': 'Not stated',
      'charlotte-prep': '$100',
      'covenant-day': '$100',
      'davidson-day': '$100',
      'gaston-day': '$75',
      'hickory-grove-christian': '$300',
      'providence-day': 'Not stated',
      'trinity-episcopal': '$100',
      'southlake-christian': '$100',
    },
    subs: {
      'carmel-christian': '$100 off for kindergarten by the early deadline',
      'charlotte-catholic': 'per student',
      'hickory-grove-christian': '$550 from Jun 1, 2027',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'The fee is nonrefundable and is sent with the online enrollment application. It is the same for every grade.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'The fee is non-refundable and paid when the online application is submitted. It covers on-campus admissions testing; the $100 early discount is for kindergarten applications by December 2, 2026.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'The $120 fee is paid when applying through MACS, the Charlotte diocese’s school system. It covers the cost of reviewing a new application.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'The fee is paid with the application, for each child, and is not refunded. It is separate from the $65 fee for the Clarity financial aid application.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'A $100 fee is required as part of your child’s application, so it is paid when applying. It is separate from the $300 CAIS testing fee for JK–Grade 4.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The school’s public admissions pages do not list an application fee. The application’s requirements appear in the Finalsite Enrollment portal once a family creates a profile.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Paid in the FACTS admissions portal when you start the application. It is non-refundable and the same for every grade.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'Paid through the FACTS/RenWeb portal with the online application, at every grade. It is non-refundable and charged per application.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'The fee is sent with the application, which comes after the family’s first meeting and tour with the admission team. The school does not say whether it is refunded.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'An application fee of $75 is required for every division. Applying for financial aid through Clarity has its own separate $65 fee.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'Paid when you apply in the FACTS portal for applications made from November 2, 2026 through May 31, 2027. It is non-refundable and is not applied toward tuition.',
      },
      'providence-day': {
        kind: 'school',
        text: 'The school’s admissions pages say a fee is paid with the application but do not list the amount. Families can confirm it with the admissions office at 704-887-6000.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'Instructions for paying the fee arrive after you click submit in your FACTS admission account. Families applying for financial support should contact the Admission Office before they submit.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The fee is due when the application is submitted, at every grade. It is not refundable.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-testing-fee',
    label: 'Testing fee',
    note: 'A separate fee for the admission test, often paid to an outside tester.',
    group: 'applyCosts',
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Not stated',
      'carmel-christian': 'None',
      'charlotte-catholic': 'Not stated',
      'charlotte-christian': 'Paid to the tester',
      'charlotte-country-day': '$300',
      'charlotte-latin': '$300',
      'charlotte-prep': '$300',
      'covenant-day': 'Paid to the tester',
      'davidson-day': 'Not stated',
      'gaston-day': 'Not stated',
      'hickory-grove-christian': 'Not stated',
      'providence-day': 'Not stated',
      'trinity-episcopal': '$300',
      'southlake-christian': 'Not stated',
    },
    subs: {
      'carmel-christian': 'included in the application fee',
      'charlotte-christian': 'JK–4, through CAIS',
      'charlotte-country-day': 'JK–4, through CAIS',
      'charlotte-latin': 'TK–4, through CAIS',
      'charlotte-prep': 'K–4, through CAIS',
      'covenant-day': 'JK–4, through CAIS',
      'trinity-episcopal': 'K–4, through CAIS',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'Cannon lists a $95 application fee and an entrance evaluation, but no separate testing fee.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'The $250 application fee includes on-campus admissions testing. Testing for kindergarten through 12th grade is scheduled through the Admissions Office.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'The MACS fee table lists no 9th-grade testing fee. The application fee covers ABC testing, which MACS lists only for applicants in Pre-K 4 through 8th grade.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'Families book and pay a psychologist from the list of CAIS, the local group of schools that shares one set of testing psychologists. The school does not arrange or collect payment for the test.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'Families pay the $300 directly to a CAIS psychologist, not the school, for the WPPSI-IV (JK–Grade 1) or WISC-V (Grades 2–4). CAIS is the local group of schools that shares one set of testing psychologists.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The CAIS brochure Latin links to gives a price of $300 for the WPPSI-IV or WISC-V, paid to the psychologist the family books. From Grade 5 the test is the ISEE, registered through the Educational Records Bureau instead.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Covers the WPPSI-IV (Montessori K, K and Grade 1) or WISC-V (Grades 2–4), booked with one psychologist from CAIS, the local group of schools sharing one testing setup. Grades 5–8 take the ISEE through ERB instead.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'JK through Grade 4 book the WPPSI or WISC V directly with a qualified psychologist and pay that psychologist, not the school. The school does not list the amount.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Davidson Day names the Gesell and the ISEE as its entrance tests, but its admission pages list no separate testing fee.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Gaston Day lists no testing fee on its admission page or its 2026–2027 fee schedule. Upper School applicants send scores from a test they have already taken.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'The school’s admissions pages do not list a fee for entrance testing. The Student Services office schedules the testing only after every required form has arrived.',
      },
      'providence-day': {
        kind: 'school',
        text: 'The school’s admissions pages do not list a testing fee. TK and K applicants take the WPPSI-IV and a School Readiness Screening, and families ask admissions how to schedule them.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'Kindergarten through Grade 4 pay $300 to a psychologist from CAIS, the seven-school group that shares one testing setup, not to Trinity. Payment is due within 24 hours of booking, and any cancellation costs a $100 nonrefundable fee.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The school says entrance testing may be required and lists a $100 application fee. It names no separate testing fee.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-deposit',
    label: 'Deposit to hold a seat',
    note: 'Paid when you accept an offer. Most schools apply it to tuition.',
    group: 'applyCosts',
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: '$2,000',
      'carmel-christian': '$500',
      'charlotte-catholic': '$150',
      'charlotte-christian': '$1,500',
      'charlotte-country-day': '10% of tuition',
      'charlotte-latin': '$2,500',
      'charlotte-prep': '$2,000',
      'covenant-day': '$1,000',
      'davidson-day': 'Not stated',
      'gaston-day': 'Not stated',
      'hickory-grove-christian': '$500',
      'providence-day': '$2,500',
      'trinity-episcopal': 'Not stated',
      'southlake-christian': '$500',
    },
    subs: {
      cannon: '$650 for aid applicants · 2026–27',
      'carmel-christian': 'enrollment fee · 2026–27',
      'charlotte-catholic': 'enrollment fee · 2026–27',
      'charlotte-christian': 'plus a $1,250 new-family fee',
      'charlotte-country-day': 'credited toward tuition',
      'charlotte-prep': 'down payment',
      'davidson-day': 'a deposit is required',
      'hickory-grove-christian': 'applied toward tuition',
      'providence-day': 'credited toward tuition',
      'southlake-christian': 'enrollment fee · 2026–27',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'On the school’s 2026–27 fee schedule, a non-refundable tuition deposit of $2,000 is required upon acceptance. Families applying for financial aid pay $650 instead.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'On the school’s 2026–27 fee schedule, the $500 fee is non-refundable and must be paid in full at enrollment. For grades 1–12 it is called a “Re-enrollment Fee,” at the same amount.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'On the school’s 2026–27 fee schedule, the $150 Continuous Enrollment Fee is required to reserve your student’s seat each year. MACS says the enrollment deposit is non-refundable.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'The $1,500 per-student enrollment fee comes with the signed contract, is non-refundable and is applied to the tuition balance. The $1,250 new-family fee is paid once, when a family first enrolls.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The deposit is paid with the enrollment contract and counts toward the year’s tuition. Families with a financial aid application in progress pay a reduced deposit, refundable if the award falls short.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The deposit is non-refundable and is deducted from the second tuition payment. It is required at first enrollment and at reenrollment, and no student can enroll without it.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Due with the signed enrollment contract, by noon on March 5, 2027 (Early School and Kindergarten) or April 16, 2027 (Grades 1–8). It is credited to tuition.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'Non-refundable, per student, due with the signed contract and applied toward the year’s tuition. A family that completes an aid application before enrolling can ask to pay half the deposit.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Once a family submits the signed enrollment contract, the school drafts the deposit immediately from the bank account on file. It does not publish the amount.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Gaston Day’s 2026–2027 fee schedule gives deposits only for re-enrolling students, such as $1,150 for kindergarten through fourth grade. No deposit for a newly admitted student is printed.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'Due only if your child is accepted, after the written decision. It is nonrefundable.',
      },
      'providence-day': {
        kind: 'school',
        text: 'The deposit is non-refundable and is paid with the signed contract, by noon on Mar 5, 2027 for TK/K or Apr 16, 2027 for grades 1–12.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'Trinity’s admission pages do not list a deposit amount. No CAIS school requires a contract before March 5, 2027 for Kindergarten or April 16, 2027 for Grades 1–4.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'On the school’s 2026–27 tuition schedule, the enrollment fee for a new student is $500 and is not refundable. It must be paid in full and cannot be added to a tuition payment plan.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-test-tk',
    label: 'TK or JK assessment',
    note: 'How the school checks readiness for the year before kindergarten.',
    group: 'admTesting',
    needsDivisions: ['lower', 'tk'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Not stated',
      'carmel-christian': null,
      'charlotte-catholic': null,
      'charlotte-christian': 'WPPSI-IV',
      'charlotte-country-day': 'WPPSI-IV',
      'charlotte-latin': 'WPPSI',
      'charlotte-prep': 'None',
      'covenant-day': 'WPPSI',
      'davidson-day': 'Gesell',
      'gaston-day': 'One-on-one screening',
      'hickory-grove-christian': 'Readiness skills check',
      'providence-day': 'WPPSI-IV',
      'trinity-episcopal': null,
      'southlake-christian': 'Not stated',
    },
    subs: {
      cannon: 'JrK, age 4 · readiness or entrance evaluation',
      'charlotte-christian': 'given by a CAIS psychologist',
      'charlotte-country-day': 'given by a CAIS psychologist',
      'charlotte-latin': 'given by a CAIS psychologist',
      'charlotte-prep': 'no test before Montessori K and K',
      'covenant-day': 'given by a CAIS psychologist',
      'davidson-day': 'readiness assessment, JK–1',
      'gaston-day': 'Pre-K, with a Lower School leader',
      'hickory-grove-christian': 'also decides TK or K placement',
      'providence-day': 'plus a readiness screening',
      'southlake-christian': 'JK · testing may be required',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'The applicant’s checklist may include a readiness evaluation or an entrance evaluation, and Cannon does not name the test. Junior Kindergarten applicants must be 4 years old by the first day of school.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'The WPPSI-IV is the Wechsler Preschool and Primary Scale of Intelligence. Families book a CAIS psychologist directly, ask that scores go to the school, and finish by Feb 1, 2027.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'Families book and pay a CAIS-designated psychologist directly, and appointments open the day after Labor Day. The test and the child’s classroom visit are both due Feb 1, 2027.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The family books a CAIS psychologist in advance and asks that scores go to the school. The CAIS brochure Latin links to says testing is due by Feb 1, 2027.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'External testing is not required before Montessori Kindergarten, so TK applicants do not take a test. Testing starts at Montessori K and Kindergarten, with the WPPSI-IV.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'JK applicants take the Wechsler Preschool and Primary Scale of Intelligence (WPPSI) by February 1, 2027. Families book it directly with the psychologist, and the child also joins the small-group Little Lions Assessment on campus.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Junior Kindergarten through 1st-grade applicants take the Gesell Readiness Assessment, a check of a young child’s readiness for school.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'A Lower School administrator meets the child for a 1-on-1, interactive evaluation of Pre-K readiness. The school contacts the family to schedule it on campus.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'A developmentally appropriate skills assessment, arranged by the Student Services office once every form is in. Qualifying depends on passing it, and the school does not publish which test it uses.',
      },
      'providence-day': {
        kind: 'school',
        text: 'TK uses three parts: the WPPSI-IV, a School Readiness Screening and a required Classroom Visit, all due Feb 1, 2027. A child must be at least 4 years old when the assessment is given.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The school says entrance testing may be required at any grade, scheduled through the Admissions Office. It does not name the test or give a birthday cutoff for JK.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-test-k',
    label: 'Kindergarten assessment',
    note: 'How the school checks readiness for kindergarten.',
    group: 'admTesting',
    needsDivisions: ['lower'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Not stated',
      'carmel-christian': 'School’s own test',
      'charlotte-catholic': null,
      'charlotte-christian': 'WPPSI-IV',
      'charlotte-country-day': 'WPPSI-IV',
      'charlotte-latin': 'WPPSI',
      'charlotte-prep': 'WPPSI-IV',
      'covenant-day': 'WPPSI',
      'davidson-day': 'Gesell',
      'gaston-day': 'One-on-one screening',
      'hickory-grove-christian': 'Readiness skills check',
      'providence-day': 'WPPSI-IV',
      'trinity-episcopal': 'WPPSI-IV',
      'southlake-christian': 'Not stated',
    },
    subs: {
      cannon: 'readiness or entrance evaluation',
      'carmel-christian': 'plus a Kindergarten Experience day',
      'charlotte-christian': 'given by a CAIS psychologist',
      'charlotte-country-day': 'given by a CAIS psychologist',
      'charlotte-latin': 'given by a CAIS psychologist',
      'charlotte-prep': 'given by a CAIS psychologist',
      'covenant-day': 'given by a CAIS psychologist',
      'davidson-day': 'readiness assessment, JK–1',
      'gaston-day': 'with a Lower School leader',
      'providence-day': 'plus a readiness screening',
      'trinity-episcopal': 'given by a CAIS psychologist',
      'southlake-christian': 'testing may be required',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'The applicant’s checklist may include a readiness evaluation or an entrance evaluation. Cannon does not name the test or say which grades take which.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Carmel gives its own on-campus test and does not name it. Kindergarten applicants also spend a Saturday morning on campus in January, called the Kindergarten Experience.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'The school does not arrange the test: families book a psychologist from the CAIS booklet and pay them directly. Scores go to the school by Feb 1, 2027.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The WPPSI-IV is the CAIS screening for kindergarten, booked with one CAIS-designated psychologist only. It is due Feb 1, 2027, together with the child’s classroom visit.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'A CAIS psychologist gives the test, and the family books the appointment directly. The admissions office separately schedules this band’s Visit Day, a few hours in a Latin classroom.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Booked with one CAIS psychologist only, for $300, with appointments open after Labor Day. Testing is due February 1, 2027, and CAIS also interviews each child, typically November–February.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'The school does not book the appointment itself: families schedule it with the psychologist, due February 1, 2027. The child also joins the small-group Little Lions Assessment on campus.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Kindergarten applicants take the Gesell Readiness Assessment, a check of a young child’s readiness for school. The school gives it to applicants from Junior Kindergarten through 1st grade.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Kindergarten applicants are contacted to schedule an on-campus assessment of kindergarten readiness. It is a one-on-one, interactive evaluation with a Lower School administrator.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'A developmentally appropriate skills assessment, arranged by Student Services after every form arrives. With the birthday cutoffs, it settles whether a child is placed in TK or K5.',
      },
      'providence-day': {
        kind: 'school',
        text: 'Kindergarten uses the same three parts as TK: the WPPSI-IV, a School Readiness Screening and a Classroom Visit. The visit mornings are Jan 23 and Jan 30, 2027, and everything is due Feb 1, 2027.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'Families book it with one CAIS psychologist only, from the day after Labor Day, by February 1, 2027. The child must be four or older, and coaching or re-testing invalidates the application at all seven CAIS schools.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'Entrance testing may be required, and the Admissions Office schedules it. The school does not name the test or give a birthday cutoff for Kindergarten.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-test-6',
    label: '6th-grade entrance test',
    note: 'The test a middle-school applicant takes or sends.',
    group: 'admTesting',
    needsDivisions: ['middle'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Not stated',
      'carmel-christian': 'School’s own test',
      'charlotte-catholic': null,
      'charlotte-christian': 'ISEE',
      'charlotte-country-day': 'ISEE',
      'charlotte-latin': 'ISEE',
      'charlotte-prep': 'ISEE',
      'covenant-day': 'ISEE',
      'davidson-day': 'ISEE',
      'gaston-day': 'None named',
      'hickory-grove-christian': 'Entrance test',
      'providence-day': 'ISEE',
      'trinity-episcopal': 'ISEE',
      'southlake-christian': 'Not stated',
    },
    subs: {
      cannon: 'readiness or entrance evaluation',
      'carmel-christian': 'taken on campus',
      'charlotte-country-day': 'the school hosts an ISEE day, Feb 6, 2027',
      'covenant-day': 'plus a math and English check at the shadow visit',
      'gaston-day': 'send records and test scores',
      'hickory-grove-christian': 'test not named',
      'southlake-christian': 'testing may be required',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'The applicant’s checklist may include a readiness evaluation or an entrance evaluation. Cannon does not name the test or say which grades take which.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Students take an educational assessment on campus at no extra charge, and the school does not name the test. Families also send report cards, transcripts and any earlier testing.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'Families register at iseetest.org and ask that scores go to the school. The school hosts its own testing day on Jan 23, 2027, and scores are due by Feb 26, 2027.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The ISEE covers verbal and math ability, math skills, reading and writing. Families may test on the school’s day or book another ISEE date, as long as scores arrive by Feb 26, 2027.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'Families register through the Educational Records Bureau, which gives the ISEE, not through the school. All Middle School testing is due by Feb 26, 2027, and the Visit Day adds an on-site assessment.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'Families register for the ISEE (Independent School Entrance Exam) themselves through ERB, outside CAIS. Results are due February 26, 2027, and an on-campus experience may follow, depending on the results of the academic assessments.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'The school offers the ISEE (Independent School Entrance Exam) on campus on December 12, 2026, or families register through the ISEE’s own site. Scores must be submitted by February 26, 2027.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Applicants for grades 5–12 take the Independent School Entrance Exam (ISEE), a standardized admission test. The school also requests current transcripts and teacher recommendations.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Gaston Day names no entrance test for Middle School. Applicants send school records and standardized test scores, and spend a partial day at school doing some grade-appropriate work.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'The Student Services office gives the entrance testing, scheduled only after all required forms arrive. The school does not name the test, and standardized test results from the current school also go in the file.',
      },
      'providence-day': {
        kind: 'school',
        text: 'The ISEE, the Independent School Entrance Exam, is required and due by Feb 26, 2027. The school does not publish which ISEE level a grade takes, so families confirm it with admissions.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'Grades 5–8 take the ISEE (Independent School Entrance Exam), registered by the family, outside the CAIS testing group. Scores are due with the other supporting materials by February 26, 2027.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The school says entrance testing may be required at any grade and does not name the test. Families also send last year’s standardized test results, if the child has any.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-test-9',
    label: '9th-grade entrance test',
    note: 'The test a high-school applicant takes or sends.',
    group: 'admTesting',
    needsDivisions: ['upper'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Not stated',
      'carmel-christian': 'School’s own test',
      'charlotte-catholic': 'None',
      'charlotte-christian': 'ISEE',
      'charlotte-country-day': 'ISEE',
      'charlotte-latin': 'ISEE',
      'charlotte-prep': null,
      'covenant-day': 'ISEE',
      'davidson-day': 'ISEE',
      'gaston-day': 'Your choice',
      'hickory-grove-christian': 'Entrance test',
      'providence-day': 'ISEE',
      'trinity-episcopal': null,
      'southlake-christian': 'Not stated',
    },
    subs: {
      cannon: 'readiness or entrance evaluation',
      'carmel-christian': 'taken on campus',
      'charlotte-catholic': 'send recent test scores',
      'gaston-day': 'ISEE, SSAT, PSAT, SAT, ACT or PACT',
      'hickory-grove-christian': 'also sets grade placement; test not named',
      'southlake-christian': 'testing may be required',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'Entrance testing results count alongside academic records, teacher recommendations, writing samples and a student interview. Cannon does not name the test or say which grades take which.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'The school gives its own test on campus, included in the application fee, and does not name it. Families also send transcripts, standardized test scores and any earlier testing.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'Charlotte Catholic lists no entrance test for admission. Families send current and prior-year standardized test scores; a placement test is used later only to place 9th graders in courses.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'Families register at iseetest.org; the school hosts a testing day on Jan 23, 2027, and scores are due by Feb 26, 2027. International applicants also take the TOEFL, an English test.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The school hosts an ISEE testing day on Feb 6, 2027, or families book another date through the ISEE website. International applicants also take the TOEFL, an English test.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The school names the ISEE for Grades 9–11, registered through the Educational Records Bureau and due by Feb 26, 2027. No entrance test is published for Grade 12.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'The ISEE (Independent School Entrance Exam) covers verbal and quantitative ability, math, reading and writing. The school hosts it on campus December 12, 2026, and scores must be submitted by February 26, 2027.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Applicants for 5th through 12th grade take the Independent School Entrance Exam (ISEE), a standardized admission test. Transcripts and teacher recommendations are also requested.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Upper School applicants send scores from one test of their choice. The school accepts the ISEE, PSAT, SAT, PACT, ACT or SSAT.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'Student Services schedules the entrance test once every form arrives, and for high school the test also sets grade placement. Applicants must score at or above their grade level to be admitted, according to the 2026–27 High School Profile.',
      },
      'providence-day': {
        kind: 'school',
        text: 'Scores are due by Feb 26, 2027, and families confirm the ISEE level with admissions. International applicants send ISEE scores plus the TOEFL if English is not their primary language.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'Entrance testing may be required, and the school does not name the test. Applicants also send a report card or transcript and last year’s standardized test results, if any.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-visit-9',
    label: 'Student visit or shadow day',
    note: 'A day for a 9th-grade applicant to attend classes.',
    group: 'visitReferences',
    needsDivisions: ['upper'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Visit Day',
      'carmel-christian': 'Required',
      'charlotte-catholic': 'Not stated',
      'charlotte-christian': 'By invitation',
      'charlotte-country-day': 'Not stated',
      'charlotte-latin': 'Required',
      'charlotte-prep': null,
      'covenant-day': 'Required',
      'davidson-day': 'Required',
      'gaston-day': 'Requested',
      'hickory-grove-christian': 'Required',
      'providence-day': 'Optional',
      'trinity-episcopal': null,
      'southlake-christian': 'Not stated',
    },
    subs: {
      cannon: 'may be on the applicant’s checklist',
      'carmel-christian': 'a day on campus',
      'charlotte-catholic': 'a family tour is suggested',
      'charlotte-latin': 'Visit Day with a shadow',
      'covenant-day': 'a shadow morning',
      'davidson-day': 'half or full shadow day',
      'gaston-day': 'a partial-day shadow visit',
      'hickory-grove-christian': 'shadow day',
      'providence-day': 'day visit',
      'southlake-christian': 'a campus tour is offered',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'Cannon says each applicant’s checklist may include a Visit Day, a Dean Meeting and a writing sample. The checklist is set per applicant, so a visit is not promised for every family.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Applicants for grades 6–12 spend a day on campus experiencing a taste of student life. The visit is required for all 6th-12th grade applicants.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'Neither the school’s nor MACS’s admissions pages describe a shadow day. The school recommends scheduling a tour of Charlotte Catholic with your family.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'Student visit days happen only when the school invites the applicant, not on request. Separately, the school schedules a family interview once the applicant’s file is complete.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The school’s admissions pages describe no shadow day for 9th grade. Each applicant meets a faculty member instead.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The family books the Visit Day. The student has an interview, meets a Latin Student Ambassador and experiences a day in the life of a Latin student.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'The applicant spends a morning shadowing a current student, has lunch with peers and meets an admissions staff member. It is scheduled after applying.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Scheduling the on-campus visit is step 3 of the school’s admission process. The applicant spends a half or full shadow day at school.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Applicants in grades 9–12 are asked to spend part of a day at the school. They attend class, spend time with students and talk with faculty.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'High school applicants must shadow a current Hickory Grove student for a day, requested through a shadow request form. Grades 6–8 have no shadow day.',
      },
      'providence-day': {
        kind: 'school',
        text: 'The school lists an “Optional Day Visit” among the grades 6–12 steps. Student and parent interviews are part of the same steps, tracked in the Charger Commons portal checklist.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The school offers a personal campus tour of about 30 to 45 minutes, booked through its inquiry form. Its pages do not mention a shadow day for applicants.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-interview-9',
    label: 'Interview',
    note: 'Who meets with the school for a 9th-grade application.',
    group: 'visitReferences',
    needsDivisions: ['upper'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Student',
      'carmel-christian': 'Student + both parents',
      'charlotte-catholic': 'Not stated',
      'charlotte-christian': 'Family',
      'charlotte-country-day': 'Student',
      'charlotte-latin': 'Student',
      'charlotte-prep': null,
      'covenant-day': 'Student + parents',
      'davidson-day': 'Family',
      'gaston-day': 'Not stated',
      'hickory-grove-christian': 'Family',
      'providence-day': 'Student + parents',
      'trinity-episcopal': null,
      'southlake-christian': 'May be required',
    },
    subs: {
      cannon: 'plus a meeting with the dean',
      'carmel-christian': 'with the principal',
      'charlotte-country-day': 'meets a faculty member',
      'charlotte-latin': 'at the Visit Day',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'A student interview is one of the five things the decision rests on. The applicant’s checklist may include a separate meeting with a dean as well.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Both parents have a formal interview, mainly for them to share their personal story of their faith in Jesus. The applicant also meets briefly with the principal.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'The MACS application steps and required items list no interview. They do require test scores and principal and teacher recommendations.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'The school schedules a family interview only once the applicant’s file materials are complete. Finishing the paperwork early moves the interview earlier.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'Each applicant meets with a grade-appropriate member of the faculty, step 4 of the school’s six steps. It is due by Feb 26, 2027, with testing and supporting materials.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The interview is part of the required Visit Day, which the family schedules. The same day pairs the student with a Latin Student Ambassador.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'Parents interview with the Admissions Director and are asked to discuss their Christian testimony; at least one parent must be a Christ-follower active in a local church. From Grade 6, the student is interviewed too.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'The first step is an initial interview and tour, when the family meets with the admission team. The school does not describe a separate student interview.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Gaston Day’s admission page describes no Upper School interview. During the partial-day visit, the applicant attends class and talks with faculty.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'The family interview comes after testing, once the earlier steps have gone well. It covers the school’s mission, vision and statement of faith, and whether the school fits your family.',
      },
      'providence-day': {
        kind: 'school',
        text: 'The school lists student and parent interviews for grades 6–12. They are due with the other materials by Feb 26, 2027 and are tracked in the portal checklist.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The school says interviews may be required and that the Admissions Office schedules them. It does not say whether the student, the parents or both are interviewed.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-recs-9',
    label: 'Recommendations',
    note: 'Who writes one for a 9th-grade applicant.',
    group: 'visitReferences',
    needsDivisions: ['upper'],
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Teachers',
      'carmel-christian': 'Teachers + pastor',
      'charlotte-catholic': 'Principal + teacher',
      'charlotte-christian': 'English + math + principal or counselor',
      'charlotte-country-day': 'Teachers',
      'charlotte-latin': 'Not stated',
      'charlotte-prep': null,
      'covenant-day': 'English + math + principal or counselor + pastor',
      'davidson-day': 'Teachers',
      'gaston-day': 'English + math teachers',
      'hickory-grove-christian': 'English + math + principal or counselor + pastor',
      'providence-day': 'English + math teachers',
      'trinity-episcopal': null,
      'southlake-christian': 'Teacher',
    },
    subs: {
      cannon: 'number not given',
      'charlotte-country-day': 'listed in the application portal',
      'davidson-day': 'number not given',
      'southlake-christian': 'survey or recommendation; number not given',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'Teacher recommendations are one of the five things the decision rests on, with records, testing, writing samples and the interview. The school does not say which subjects.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Recommendations from the family’s pastor and the student’s teacher(s) are required. The application system emails each one the request and collects the reply.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'MACS requires principal and teacher recommendations for all 6th–12th grade applicants. They are part of the checklist that must be complete by the priority deadline.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'Grades 7–12 need English, math and principal or school counselor recommendations, requested through the myCCS checklist. All are due by Feb 26, 2027, with current-year and two prior years of records.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The portal checklist lists which teacher recommendations and records your child’s grade needs. They are due with all materials by Feb 26, 2027.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The school’s public pages do not name recommendation forms for 9th grade. The Finalsite Enrollment portal lists each file item still due, and all file material is due Feb 26, 2027.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'Four forms: a math teacher, an English teacher, a principal or school counselor, and a pastor. All are filled in online and go to the email addresses you enter in the application.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'The school asks for current transcripts and teacher recommendations. It does not say how many teachers or which subjects.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Upper School applicants need recommendation forms from their current English and math teachers. The forms go into the file the Admissions Committee reviews.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'A math teacher, an English teacher, a principal or guidance counselor, and the family’s pastor, whose form every grade needs. Testing waits until all four have arrived.',
      },
      'providence-day': {
        kind: 'school',
        text: 'An English Recommendation Form and a Math Recommendation Form go out through the Charger Commons portal checklist. Both are due with a Transcript Release Form by Feb 26, 2027.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The school asks for a teacher survey or recommendation with the application. It does not say how many teachers must write, or in which subjects.',
      },
    },
  },
  {
    topic: 'admissions',
    key: 'adm-priority',
    label: 'Who gets priority',
    note: 'Families the school considers first or gives an earlier window.',
    group: 'priority',
    compareOnly: true,
    textValues: true,
    noLead: true,
    values: {
      cannon: 'Not stated',
      'carmel-christian': 'Not stated',
      'charlotte-catholic': 'Siblings, staff children, participating Catholics',
      'charlotte-christian': 'Siblings',
      'charlotte-country-day': 'Not stated',
      'charlotte-latin': 'Not stated',
      'charlotte-prep': 'Not stated',
      'covenant-day': 'Not stated',
      'davidson-day': 'Not stated',
      'gaston-day': 'Not stated',
      'hickory-grove-christian': 'Church members, EEC students, siblings',
      'providence-day': 'Not stated',
      'trinity-episcopal': 'Not stated',
      'southlake-christian': 'Not stated',
    },
    subs: {
      'charlotte-catholic': 'in that order',
      'charlotte-christian': 'a JK/K applicant’s sibling hears Feb 26',
      'hickory-grove-christian': 'window opens Nov 2, 2026',
    },
    quals: {
      cannon: {
        kind: 'school',
        text: 'Cannon’s admissions pages and FAQ name no admission priority for siblings, alumni families or staff children. All applications received by January 15 are part of the first round.',
      },
      'carmel-christian': {
        kind: 'school',
        text: 'Carmel’s admissions pages name no priority group. The school says acceptances for qualified applicants are based on available space, and for kindergarten the date an application is sent can affect admission.',
      },
      'charlotte-catholic': {
        kind: 'school',
        text: 'In the priority round, MACS considers siblings of current MACS students first, then children of MACS staff, then participating Catholics. Catholic priority needs a pastor-signed Parish Participation Voucher, uploaded by the deadline.',
      },
      'charlotte-christian': {
        kind: 'school',
        text: 'A sibling of a JK or K applicant is decided on the JK/K track, Feb 26, 2027, whatever grade they apply for. No legacy or faculty-child preference is published.',
      },
      'charlotte-country-day': {
        kind: 'school',
        text: 'The school’s admissions pages state no sibling, legacy or faculty-child preference. Decisions come on fixed dates: Feb 26, 2027 for JK/K and Apr 9, 2027 for grades 1–12.',
      },
      'charlotte-latin': {
        kind: 'school',
        text: 'The school’s calendar listed a separate deadline for K-12 sibling applications, Oct 15, 2026. The school publishes no sibling, legacy or faculty-child admission preference for TK–12.',
      },
      'charlotte-prep': {
        kind: 'school',
        text: 'The school’s admissions pages do not name any group of families that gets priority. Its January dates are priority deadlines, and later applicants are scheduled for a visit as slots become available.',
      },
      'covenant-day': {
        kind: 'school',
        text: 'The school’s admissions pages do not give siblings or any other group priority. Applying by the priority date secures a first-round decision; a later application is considered if space allows.',
      },
      'davidson-day': {
        kind: 'school',
        text: 'Davidson Day’s admission and enrollment pages name no admission priority for siblings, alumni or staff families.',
      },
      'gaston-day': {
        kind: 'school',
        text: 'Gaston Day’s admissions pages give no admission priority for any group of applicants. Current families keep their child’s place by re-enrolling by the school’s February date.',
      },
      'hickory-grove-christian': {
        kind: 'school',
        text: 'Members of Hickory Grove Baptist Church, Early Education Center (EEC) students and siblings of current students can apply two weeks before other families. It is an earlier place in the queue, not a discount.',
      },
      'providence-day': {
        kind: 'school',
        text: 'The school’s admissions pages state no sibling, legacy or waitlist policy. Applications by the deadline get first-round review, and later ones are reviewed for any remaining seats.',
      },
      'trinity-episcopal': {
        kind: 'school',
        text: 'Trinity’s admission pages do not name any group of families that gets priority. Kindergarten applies on an earlier calendar, by January 2, 2027, than every other grade.',
      },
      'southlake-christian': {
        kind: 'school',
        text: 'The school’s pages name no priority group among new applicants. Current families have a priority re-enrollment period from January 1 to 31, 2027.',
      },
    },
  },
]

/**
 * The entry year the Admissions Compare rows describe (plan `admissionscompare`).
 * The "Key dates · {{cycle}} entry" heading reads it, so rolling to the next
 * cycle is this constant plus the cells, never a catalog edit.
 */
export const ADMISSIONS_COMPARE_CYCLE = '2027–28'

/* ---------------------------------------------------------- translations -- */

/*
 * DEFERRED behind a function — `import.meta.glob` cannot be parsed by plain
 * Node, and the build-time checkers import this module directly. At module
 * scope it makes check_translations.mjs report an empty topic. See
 * courseOfferings.ts for the same treatment and the reasoning.
 */
function overlayFiles() {
  return import.meta.glob<OverlayFile>('./overlays/metric-values.*.json', {
    import: 'default',
  })
}

/** Warms the overlay for a locale; resolves once the index is ready. */
export async function loadMetricValuesOverlay(lang: string): Promise<void> {
  if (hasOverlay('metric-values', lang)) return
  const load = overlayFiles()?.[`./overlays/metric-values.${lang}.json`]
  if (!load) {
    setOverlayIndex('metric-values', lang, undefined)
    return
  }
  try {
    setOverlayIndex('metric-values', lang, indexOverlay(await load()))
  } catch {
    // A missing or malformed overlay must not break the page: English stands in.
    setOverlayIndex('metric-values', lang, undefined)
  }
}

/**
 * Stat-tile metrics for a topic, localized.
 *
 * Unlike the per-school topics, VALUE_METRICS is ONE array shared by every
 * school, so the overlay was extracted under the first slug and is resolved
 * with that same prefix here.
 *
 * With no overlay for `lang` this returns the English objects BY REFERENCE (see
 * the identity requirement in src/lib/localizeData.ts).
 */
export function valueMetricsForTopic(topicSlug: string, lang = 'en'): ValueMetric[] {
  const en = VALUE_METRICS.filter((m) => m.topic === topicSlug)
  if (lang === 'en') return en

  const index = overlayIndex('metric-values', lang)
  if (!index) return en
  // The extractor walks the WHOLE array, so overlay keys read
  // `providence-day:[17].label` — the array index is part of the path, not the
  // prefix. Localize the array itself so `walk` produces that index, then pick
  // the topic's rows back out. Filtering first and localizing each row would
  // renumber the indices and resolve nothing.
  // No display transform: Compare parses these strings to rank and tint cells.
  const all = localized(VALUE_METRICS, index, 'providence-day', false)
  return all.filter((m) => m.topic === topicSlug)
}

/**
 * The ENGLISH display value for a cell, whatever language the page is in.
 *
 * Ranking reads this rather than the rendered string, because a display value
 * is translated prose and its shape is not stable across locales. The
 * wrap-around-care row already ships three different spellings of the same
 * clock — `7:00 AM–6:00 PM` in seven locales, `7:00 a.m.–6:00 p.m.` in French,
 * and `7:00 صباحًا–6:00 مساءً` in Arabic, which is also RTL. A parser that read
 * the localized cell would need to know every one of those, and would silently
 * mis-rank the row the first time locale eleven spelled a meridiem a new way.
 *
 * The English is always available — VALUE_METRICS is the untranslated source
 * and `localized()` copies rather than mutates — so ranking on it costs nothing
 * and cannot drift. Returns null for an unknown key or an N/A cell.
 */
export function englishValueOf(metricKey: string, slug: string): string | null {
  return VALUE_METRICS.find((m) => m.key === metricKey)?.values[slug] ?? null
}

/**
 * Cell values that mark a GAP in what the school publishes rather than an
 * answer: a requirement its public pages do not state, or an offering they do
 * not publish (Faith & Spiritual Life rows, plan `faithcompare`). Compare draws
 * them as the dashed NOT STATED chip the school page's What It Asks of Families
 * card uses (user, 2026-11-30), so the published answers read first. Matched on
 * the ENGLISH value, like ranking, because the rendered string is translated.
 */
export const GAP_VALUES: ReadonlySet<string> = new Set(['Not stated', 'None published'])

/** Is this Compare cell a gap marker (see GAP_VALUES)? */
export function isGapCell(metricKey: string, slug: string): boolean {
  const v = englishValueOf(metricKey, slug)
  return v != null && GAP_VALUES.has(v)
}
