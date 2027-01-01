import { useEffect, useRef, useState } from 'react'
import {
  schoolBySlug,
  brandOf,
  researchAreaCount,
  topicsForSchool,
  researchDocCount,
} from '../lib/manifest.ts'
import {
  loadMetricGroups,
  peekMetricGroups,
  loadContentOverlay,
  type MetricGroup,
} from '../lib/content.ts'
import type { Topic } from '../lib/types.ts'
import { SchoolBadge } from '../components/SchoolBadge.tsx'
import { TopicGlyph } from '../components/TopicGlyph.tsx'
import { ProseContent } from '../components/ProseContent.tsx'
import { PodcastDeepDive } from '../components/PodcastDeepDive.tsx'
import { proseSummary, previewHasGapLanguage, proseIsEmpty, flattenMarkdown } from '../lib/prose.ts'
import { toCompare, toHome, toSchool, useNavigate } from '../lib/router.ts'
/* TWO school lists, deliberately, and they are not interchangeable:
   `allSchools` is the full roster and feeds the "More schools" navigation row,
   which a PreK-8 school MUST appear in — it is how a reader reaches that
   school's dossier. `comparableSchools` drops PreK-8 schools and feeds the
   per-topic Compare links only. Swapping either one silently breaks the other. */
import {
  schools as allSchools,
  comparableSchools,
  hasHighSchool,
  COMPARE_DEFERRED_TOPICS,
  hasTopicDefault,
  COMPARE_K8_TOPICS,
  compareSchoolsFor,
  compareDefaultSlugsFor,
} from '../lib/manifest.ts'
import { COMPARE_DEFAULT_SCHOOLS } from '../lib/metrics.ts'
import { valueMetricsForTopic, loadMetricValuesOverlay } from '../data/metricValues.ts'
import { financialAidReport, loadFinancialAidReportOverlay } from '../data/financialAidReports.ts'
import { FinancialAidReportCard } from '../components/FinancialAidReport.tsx'
import { clubClusters } from '../data/clubClusters.ts'
import { ClubClustersBody } from '../components/ClubClusters.tsx'
import { clubCatalog } from '../data/clubCatalog.ts'
import { ClubCatalogBody } from '../components/ClubCatalog.tsx'
import {
  clubsProgram,
  loadClubsOverlay,
  CLUBS_CARDS,
  clubsCardTitle,
  titleOverrideSlug as clubsOverrideSlug,
  type ClubsProgram,
} from '../data/clubsProgram.ts'
import {
  AffinityBody,
  ServiceBody,
  // Sports also exports a HonorsBody (athletic honors); alias to disambiguate.
  HonorsBody as ClubsHonorsBody,
} from '../components/ClubsProgram.tsx'
import { courseOfferings, loadCourseOfferingsOverlay } from '../data/courseOfferings.ts'
import { CourseOfferingsBody } from '../components/CourseOfferings.tsx'
import {
  sportsProgram,
  loadSportsOverlay,
  SPORTS_CARDS,
  type SportsProgram,
} from '../data/sportsProgram.ts'
import {
  SportsOfferedBody,
  WellsFargoCupBody,
  WinningRecordBody,
  wellsFargoCupHeadline,
  CollegePipelineBody,
  HonorsBody,
  CoachingBody,
  FacilitiesBody,
  NationalStageBody,
} from '../components/SportsProgram.tsx'
import {
  artsProgram,
  ARTS_CARDS,
  artsCardTitle,
  loadArtsOverlay,
  titleOverrideSlug as artsOverrideSlug,
  type ArtsProgram,
} from '../data/artsProgram.ts'
import {
  ArtsLadderBody,
  TheatreBody,
  MusicBody,
  VisualArtsBody,
  VerdictBody,
} from '../components/ArtsProgram.tsx'
import {
  collegeSupportProgram,
  loadCollegeSupportOverlay,
  COLLEGE_SUPPORT_CARDS,
  type CollegeSupportProgram,
} from '../data/collegeSupport.ts'
import {
  NcAdmissionsBody,
  TranscriptBody,
  CounselingBody,
  OutcomesBody,
  EdgeBody,
  WholeClassBody,
  // Arts also exports a VerdictBody; alias to disambiguate.
  VerdictBody as CsVerdictBody,
} from '../components/CollegeSupport.tsx'
import {
  highSchoolPlacementProgram,
  loadHighSchoolPlacementOverlay,
  HIGH_SCHOOL_PLACEMENT_CARDS,
  hspCardsFor,
  type HighSchoolPlacementProgram,
} from '../data/highSchoolPlacement.ts'
import {
  // College Support exports its own OutcomesBody and VerdictBody; alias both.
  // (High School Placement's verdict IS College Support's — it re-exports the
  // same component — but the alias keeps the dispatcher below readable.)
  OutcomesBody as HspOutcomesBody,
  PlacementBody,
  DestinationsBody,
  VerdictBody as HspVerdictBody,
} from '../components/HighSchoolPlacement.tsx'
import {
  afterSchoolProgram,
  loadAfterSchoolOverlay,
  AFTER_SCHOOL_CARDS,
} from '../data/afterSchool.ts'
import { AfterSchoolCardBody } from '../components/AfterSchool.tsx'
import {
  summerProgram,
  loadSummerOverlay,
  SUMMER_CARDS,
  WIDE_SUMMER_CARDS,
  hasScheduleBuilder,
} from '../data/summerPrograms.ts'
import {
  SummerProgramsCardBody,
  SummerPhotoBand,
} from '../components/SummerPrograms.tsx'
import {
  admissionsProgram,
  loadAdmissionsOverlay,
  ADMISSIONS_CARDS,
  admissionsCardTitleFor,
  titleOverrideSlug as admissionsOverrideSlug,
} from '../data/admissionsPrograms.ts'
import {
  AdmissionsCardBody,
  AdmissionsStatBand,
} from '../components/AdmissionsProgram.tsx'
import {
  internationalTravelProgram,
  loadInternationalTravelOverlay,
  INTERNATIONAL_TRAVEL_CARDS,
  WIDE_TRAVEL_CARDS,
  internationalTravelCardTitleFor,
  titleOverrideSlug as travelOverrideSlug,
} from '../data/internationalTravel.ts'
import {
  InternationalTravelCardBody,
  InternationalTravelLead,
  InternationalTravelStatBand,
} from '../components/InternationalTravel.tsx'
import {
  learningSupportProgram,
  loadLearningSupportOverlay,
  LEARNING_SUPPORT_CARDS,
  WIDE_LEARNING_CARDS,
} from '../data/learningSupport.ts'
import {
  LearningSupportCardBody,
  LearningSupportLead,
  LearningSupportStatBand,
} from '../components/LearningSupport.tsx'
import {
  faithLifeProgram,
  loadFaithLifeOverlay,
  FAITH_LIFE_CARDS,
  WIDE_FAITH_CARDS,
} from '../data/faithLife.ts'
import { FaithLifeCardBody, FaithLifeLead, FaithLifeStatBand } from '../components/FaithLife.tsx'
import {
  schoolGlanceProgram,
  loadSchoolGlanceOverlay,
  SCHOOL_GLANCE_CARDS,
  glanceCardIsWide,
} from '../data/schoolGlance.ts'
import { SchoolGlanceCardBody, SchoolGlanceStatBand } from '../components/SchoolGlance.tsx'
import {
  transportationProgram,
  loadTransportationOverlay,
  TRANSPORTATION_CARDS,
  WIDE_TRANSPORTATION_CARDS,
} from '../data/transportation.ts'
import {
  TransportationCardBody,
  TransportationLead,
  TransportationStatBand,
} from '../components/Transportation.tsx'
import { WelcomeVideo, ClassVideo, PlayIcon } from '../components/WelcomeVideo.tsx'
import { LatestNews, NewspaperIcon } from '../components/LatestNews.tsx'
import { newsSourceFor } from '../lib/news/sources.ts'
import { useTranslation } from 'react-i18next'
import { useScrollEdges } from '../lib/useScrollEdges.ts'
import { scrollToSection } from '../lib/scrollToSection.ts'
import { topicLabel, metricLabel, cardTitle } from '../lib/labels.ts'
import { areaOfCardId, cardLinkId, linkName, openFromHash, showLinkInUrl } from '../lib/cardLink.ts'
import { isolateFigures, localizeMoneyText } from '../lib/format.ts'
import { ReadReviews } from '../components/ReadReviews.tsx'
import { NewFlag } from '../components/NewFlag.tsx'
import { isAreaNew, isCardNew } from '../lib/newContent.ts'
import { reviewLinks } from '../data/reviewSites.ts'
import { pipelineCounts } from '../lib/pipeline.ts'

type Loaded = Record<string, MetricGroup[]>

/* Per-school card-order overrides, keyed slug → topic → metric-key order. Keys
   not listed keep their existing order after the listed ones. School-specific so
   no other school's ordering changes (the shared cross-school order lives in
   metrics.ts SECTION_ORDER). */
const SCHOOL_SECTION_ORDER: Record<string, Record<string, string[]>> = {
  cannon: {
    'the-arts': ['overview', 'visual-arts', 'music', 'theatre', 'courses', 'facilities', 'in-depth-report'],
  },
  // Charlotte Christian: The Arts has sub-sections (digital-arts, music, theatre)
  // outside the shared order, which pushed the report mid-list; list them all so
  // the In-Depth Report lands last.
  'charlotte-christian': {
    'the-arts': ['overview', 'awards', 'visual-arts', 'digital-arts', 'music', 'theatre', 'in-depth-report'],
  },
  // Charlotte Country Day: The Arts — Facilities second-to-last, In-Depth Report
  // last (music/theatre were falling past them under the shared order).
  'charlotte-country-day': {
    'the-arts': ['overview', 'awards', 'visual-arts', 'theatre', 'music', 'facilities', 'in-depth-report'],
  },
  // Providence Day: The Arts — In-Depth Report last (music/theatre were falling
  // past it under the shared order).
  'providence-day': {
    'the-arts': ['overview', 'awards', 'visual-arts', 'music', 'theatre', 'in-depth-report'],
  },
}

/* Maps a Sports card key to its body renderer. Each card has a purpose-built
   layout rather than a shared prose body, so the dispatch is explicit; the
   caller only renders keys the school's program actually has. */
function SportsCardBody({
  slug,
  program,
  cardKey,
}: {
  slug: string
  program: SportsProgram
  cardKey: (typeof SPORTS_CARDS)[number]['key']
}) {
  switch (cardKey) {
    case 'offered':
      return <SportsOfferedBody data={program.offered!} />
    case 'cup':
      return <WellsFargoCupBody slug={slug} data={program.cup!} />
    case 'record':
      return <WinningRecordBody data={program.record!} />
    case 'pipeline':
      // Counted from the English roster, which a locale overlay never changes.
      return (
        <CollegePipelineBody
          data={program.pipeline!}
          counts={pipelineCounts(sportsProgram(slug)!.pipeline!)}
        />
      )
    case 'honors':
      return <HonorsBody data={program.honors!} />
    case 'coaching':
      return <CoachingBody data={program.coaching!} />
    case 'facilities':
      return <FacilitiesBody data={program.facilities!} />
    case 'national':
      return <NationalStageBody data={program.national!} />
  }
}

/* Maps an Arts card key to its body renderer — same explicit dispatch as
   SportsCardBody, for the same reason: each card is a purpose-built layout
   rather than a shared prose body. */
function ArtsCardBody({
  program,
  cardKey,
}: {
  program: ArtsProgram
  cardKey: (typeof ARTS_CARDS)[number]['key']
}) {
  switch (cardKey) {
    case 'ladder':
      return <ArtsLadderBody data={program.ladder!} />
    case 'theatre':
      return <TheatreBody data={program.theatre!} />
    case 'music':
      return <MusicBody data={program.music!} />
    case 'visual':
      return <VisualArtsBody data={program.visual!} />
    case 'verdict':
      return <VerdictBody data={program.verdict!} />
  }
}

/* Maps a Clubs card key to its body renderer — same explicit dispatch as
   SportsCardBody and ArtsCardBody, for the same reason: each card is a
   purpose-built layout rather than a shared prose body. */
function ClubsCardBody({
  program,
  cardKey,
}: {
  program: ClubsProgram
  cardKey: (typeof CLUBS_CARDS)[number]['key']
}) {
  switch (cardKey) {
    case 'affinity':
      return <AffinityBody data={program.affinity!} />
    case 'service':
      return <ServiceBody data={program.service!} />
    case 'honors':
      return <ClubsHonorsBody data={program.honors!} />
  }
}

/* Maps a College Support card key to its body renderer — same explicit dispatch
   as SportsCardBody / ArtsCardBody / ClubsCardBody, for the same reason: each
   card is a purpose-built layout rather than a shared prose body. */
function CollegeSupportCardBody({
  program,
  cardKey,
  hasLearningSupport,
  schoolName,
}: {
  program: CollegeSupportProgram
  cardKey: (typeof COLLEGE_SUPPORT_CARDS)[number]['key']
  hasLearningSupport: boolean
  /** For the counseling roster's mailto subject ("<School name> Inquiry") and the NC admissions rate header. */
  schoolName: string
}) {
  switch (cardKey) {
    case 'ncAdmissions':
      return <NcAdmissionsBody data={program.ncAdmissions!} schoolName={schoolName} />
    case 'transcript':
      return <TranscriptBody data={program.transcript!} />
    case 'counseling':
      return <CounselingBody data={program.counseling!} schoolName={schoolName} />
    case 'outcomes':
      return <OutcomesBody data={program.outcomes!} />
    case 'edge':
      return <EdgeBody data={program.edge!} />
    case 'wholeClass':
      return <WholeClassBody data={program.wholeClass!} hasLearningSupport={hasLearningSupport} />
    case 'verdict':
      return <CsVerdictBody data={program.verdict!} />
  }
}

/** The four High School Placement cards — the PreK-8 analogue of the above. */
function HighSchoolPlacementCardBody({
  program,
  cardKey,
}: {
  program: HighSchoolPlacementProgram
  cardKey: (typeof HIGH_SCHOOL_PLACEMENT_CARDS)[number]['key']
}) {
  switch (cardKey) {
    case 'outcomes':
      /* A school with both cards gets the destination index inside this one —
         see hspCardsFor(). */
      return <HspOutcomesBody data={program.outcomes!} destinations={program.destinations} />
    case 'placement':
      return <PlacementBody data={program.placement!} />
    case 'destinations':
      return <DestinationsBody data={program.destinations!} />
    case 'verdict':
      return <HspVerdictBody data={program.verdict!} />
  }
}

function PlusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      className="rtl-flip"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

/* Double chevron — points down to "expand all", up to "collapse all". The `up`
   flag flips it so one icon serves both states of the print toolbar. */
function ExpandAllIcon({ up = false }: { up?: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={up ? { transform: 'rotate(180deg)' } : undefined}
    >
      <path d="M6 9l6 6 6-6M6 4l6 6 6-6" />
    </svg>
  )
}

/* The chips call preventDefault() so the browser does not make its own
   fragment jump (or add a history entry). These helpers only scroll; the chip
   handlers then show the link in the address bar through showLinkInUrl()
   (src/lib/cardLink.ts), which is replaceState-only and quiet to the
   Cloudflare beacon. The section ids stay `topic-<slug>` forever. An INBOUND
   hash — a shared `#topic-<slug>` link or a card link (`#<area>/<card>`) — is
   read by openFromHash. */
function scrollToTopic(e: React.MouseEvent, slug: string) {
  e.preventDefault()
  scrollToId(e, `topic-${slug}`)
}

/* Same as scrollToTopic: scroll only, no fragment jump. */
function scrollToId(e: React.MouseEvent, id: string) {
  e.preventDefault()
  scrollToSection(id)
}

export function SchoolDetail({ slug }: { slug: string }) {
  const { t: tr, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage ?? 'en'
  /* The English translator, for card link ids only. A card link is built from
     the English area and card names on EVERY locale (src/lib/cardLink.ts), so
     each id comes from the same label call that renders the title, with `enT`
     in place of `tr` — never from a second, hand-kept list of names. */
  const enT = i18n.getFixedT('en')
  const navigate = useNavigate()
  const school = schoolBySlug(slug)

  /* Hoisted above the hooks on purpose. All three are pure lookups on `slug`,
     and the table-of-contents seed below needs them inside a `useState`
     initializer — which must run before the `if (!school)` early return, so
     they cannot wait for their original positions further down the component. */
  const brand = brandOf(slug)
  /* Absent slug -> no chip, no rail item, no section (absence-of-data). */
  const newsSource = newsSourceFor(slug)
  const covered = school ? topicsForSchool(slug) : []
  /* School at a Glance is the one research area placed ABOVE Latest News, and it
     heads the top group of both tables of contents (Welcome Video → School at a
     Glance → Latest News) rather than sitting under the "Research areas" label
     (user, 2026-12-14, plan `addschoolglanceccd`). Every other area is
     `researchTopics`, except Read Reviews: it is links out, never counted as a
     research area, so both tables of contents list it last, with its icon, and
     the side rail puts it below a line that closes the research list (user,
     2026-12-31). `covered` still holds all of them, so card deep links and the
     research loader see every area. The header's count is `researchAreaCount()`,
     which equals `researchTopics.length`: it leaves out both (user, 2027-01-01). */
  const glanceTopic = covered.find((t) => t.slug === 'school-at-a-glance')
  const reviewsTopic = covered.find((t) => t.slug === 'read-reviews')
  const researchTopics = covered.filter((t) => t !== glanceTopic && t !== reviewsTopic)

  /* The page opens at the top, so the first table-of-contents entry that
     renders is the section the reader is already looking at — seed the
     selection to match it. The chain follows the render order in both tables of
     contents (Welcome Video, School at a Glance, Latest News, then the research
     areas), so the seeded key always names a section that actually exists on
     this page. */
  const initialKey = brand.welcomeVideoUrl
    ? 'welcome'
    : glanceTopic
      ? glanceTopic.slug
      : newsSource
        ? 'news'
        : (researchTopics[0]?.slug ?? null)

  /* Seed from the synchronous cache so RE-VISITING a school (back button,
     language switch, navigating away and back) renders complete on the first
     pass instead of flashing "Loading research…" again.

     NOTE this does not help the very first load — the cache is empty then, so
     the placeholder still renders once. That first paint is handled separately,
     by reserving the placeholder's height in CSS (see `.topic-section-pending`
     in index.css), because loading the research synchronously would mean
     bundling ~400-480 KB per school into the main chunk and trading a layout
     shift for a slower LCP.

     Computed lazily (useState with an initializer) so the cache is read once
     per mount rather than on every render. */
  const seed = (): { loaded: Loaded; ready: boolean } => {
    if (!school) return { loaded: {}, ready: false }
    const entries: Loaded = {}
    for (const t of topicsForSchool(slug)) {
      const hit = peekMetricGroups(t.slug, slug, lang)
      if (!hit) return { loaded: {}, ready: false } // any miss -> load normally
      entries[t.slug] = hit
    }
    return { loaded: entries, ready: true }
  }
  const [initial] = useState(seed)
  const [loaded, setLoaded] = useState<Loaded>(initial.loaded)
  const [ready, setReady] = useState(initial.ready)
  /* The selected table-of-contents entry — a research-area slug, or 'welcome' /
     'news' for the two entries that are not research areas. One variable, so
     selection is mutually exclusive for free: exactly one entry in each table of
     contents wears the active (foreground) treatment, and the reader can see
     which section they jumped to. Click-driven, plus the initial seed above;
     deliberately NOT a scroll-spy. */
  const [activeKey, setActiveKey] = useState<string | null>(initialKey)

  /* Every research card is an uncontrolled <details>, which is what lets a
     reader open just the ones they want. The print toolbar drives them all at
     once through the DOM rather than by lifting `open` into state on each card
     — the goal is a page ready to print, and this touches no card logic.
     `allOpen` only tracks which label/icon the button shows.

     It drives the CITATION ROWS too, not just the cards. Source rows collapse
     by default (SourceRow.tsx, 2026-09-15), and they are React `useState`
     rather than <details> — so without this the print-out pass CLAUDE.md
     requires for every locale would produce a page of "Show sources" buttons
     and no citations, reading as clean while showing none of the part that
     matters. Same technique as the cards: click the DOM, lift no state. */
  const mainRef = useRef<HTMLElement>(null)
  // Fades the edge of every sideways-scroll table that has more to show.
  useScrollEdges(mainRef)
  const [allOpen, setAllOpen] = useState(false)
  const setAllDetails = (open: boolean) => {
    /* Every <details> inside the report — the top-level cards and the nested
       club-cluster rows both hold content a printed page needs, so open them
       all, not just the cards. */
    mainRef.current
      ?.querySelectorAll<HTMLDetailsElement>('details')
      .forEach((d) => { d.open = open })
    /* Then the citation rows. Every toggle is reachable regardless of card
       state: a card is an UNCONTROLLED <details> whose body is rendered
       unconditionally and merely hidden when closed, so the buttons are in the
       DOM either way and no second pass is needed.

       `aria-pressed` IS the state (true = hidden), so click only the buttons
       that disagree with the target — clicking unconditionally would flip the
       correctly-set rows the wrong way, leaving the page in mixed states. */
    mainRef.current
      ?.querySelectorAll<HTMLButtonElement>('button.catalog-src-toggle')
      .forEach((b) => {
        const hidden = b.getAttribute('aria-pressed') === 'true'
        if (hidden === open) b.click()
      })
    setAllOpen(open)
  }

  useEffect(() => {
    let alive = true
    /* This component is reused across schools — client-side navigation between
       two school pages re-renders it rather than remounting it, so the
       `useState` seed above runs only once. Without this reset, navigating from
       a school with Sports selected to a different school would carry 'sports'
       over instead of landing on the new school's Welcome Video. */
    setActiveKey(initialKey)
    /* Only blank the page when the new school/language is NOT already cached.
       Unconditionally resetting would re-introduce the placeholder frame this
       fix removes — including on a plain re-render, since the effect re-runs
       whenever `slug` or `lang` changes. */
    const warm = school
      ? topicsForSchool(slug).every((t) => peekMetricGroups(t.slug, slug, lang))
      : false
    if (!warm) {
      setReady(false)
      setLoaded({})
    }
    Promise.all([
      /* Prose overlays load alongside the notes and behind the same `ready`
         gate: resolving them after first paint would render the English
         research for a frame and then swap it, which reads as a glitch. */
      loadClubsOverlay(lang),
      loadArtsOverlay(lang),
      loadSportsOverlay(lang),
      loadAfterSchoolOverlay(lang),
      loadSummerOverlay(lang),
      loadCollegeSupportOverlay(lang),
      loadHighSchoolPlacementOverlay(lang),
      loadCourseOfferingsOverlay(lang),
      loadMetricValuesOverlay(lang),
      loadFinancialAidReportOverlay(lang),
      loadAdmissionsOverlay(lang),
      loadInternationalTravelOverlay(lang),
      loadLearningSupportOverlay(lang),
      loadFaithLifeOverlay(lang),
      loadSchoolGlanceOverlay(lang),
      loadTransportationOverlay(lang),
      /* The content overlay must be warmed BEFORE loadMetricGroups reads it —
         it resolves blocks synchronously off the cached index, so racing them
         would render English on first paint. */
      ...covered.map(
        async (t) =>
          [
            t.slug,
            await loadContentOverlay(t.slug, lang).then(() =>
              loadMetricGroups(t.slug, slug, lang),
            ),
          ] as const,
      ),
      /* The leading holes below MUST match the number of overlay loaders above.
         Adding a loader without adding a hole silently feeds its `void` result
         into Object.fromEntries as if it were a [slug, groups] pair — which is
         what `tsc -b` caught when Summer Programs made it nine. Admissions
         made it ten. High School Placement made it eleven. International
         Travel made it twelve. Learning Support made it thirteen. Faith &
         Spiritual Life made it fourteen. School at a Glance made it fifteen.
         Transportation & Carpool made it sixteen. */
    ]).then(([, , , , , , , , , , , , , , , , ...entries]) => {
      if (!alive) return
      setLoaded(Object.fromEntries(entries))
      setReady(true)
    })
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, lang])

  /* Card deep links: `#<area name>/<card name>` opens that card and scrolls to
     it, once the research has rendered (the cards do not exist before `ready`).
     READ-ONLY on the URL: a load or a hashchange never writes it. `handled`
     keys on slug + hash, so a language switch (which toggles `ready`) does not
     pull a reader back to the card after they have scrolled away. Every click
     that writes the URL (cards and chips, below) updates `handledHash` too, so
     the written hash never reads as a new inbound link. */
  const handledHash = useRef<string | null>(null)
  /* An area's link form: `linkName()` of its ENGLISH name, never its slug. The
     table-of-contents chips use it as their href and write it to the URL. */
  const areaLink = (t: { slug: string; name: string }) =>
    linkName(topicLabel(enT, t.slug, t.name))
  /* NEW flags (plan `newflags`): decided in the browser at render time from
     src/data/newContent.ts, never baked into the pre-rendered page. `card` is
     the part after the colon in the card's `data-card`. */
  const cardNew = (area: string, card: string) => isCardNew(slug, area, card)
  const nfClass = (area: string, card: string) => (cardNew(area, card) ? ' nf-tabbed' : '')
  useEffect(() => {
    if (!ready) return
    const areas = covered.map((t) => ({ slug: t.slug, link: areaLink(t) }))
    const run = () => {
      const key = slug + location.hash
      if (handledHash.current === key) return
      handledHash.current = key
      /* Select the area the link landed in, in both tables of contents, just
         as clicking its chip would — otherwise the seeded Welcome Video entry
         stays highlighted while the reader looks at Sports. */
      const landed = openFromHash(location.hash, areas)
      if (landed) setActiveKey(landed)
    }
    const frame = requestAnimationFrame(run)
    window.addEventListener('hashchange', run)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', run)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, slug])

  /* The address bar follows the reader (user, 2026-11-14). Show `hash` in the
     URL and mark it handled, so the deep-link effect above does not treat our
     own write as an inbound link on its next run. */
  const showLink = (hash: string | null) => {
    showLinkInUrl(hash)
    handledHash.current = slug + location.hash
  }

  /* Opening a research card shows its deep link; closing it goes back to the
     area link, but only if the URL still points at that card. One delegated
     pair of listeners covers every card render site.

     CLICK MARKS INTENT, TOGGLE COMMITS. The click records which top-level
     card's <summary> the reader pressed (Enter/Space on a summary also fire
     `click`); the `toggle` that follows writes the URL once `open` has really
     changed. A toggle no click caused — openFromHash, the dev-only "Expand
     all" — writes nothing, and neither does a click that did not toggle.
     `toggle` does not bubble, so it is caught in the capture phase. Nested
     <details> (club-cluster rows) are not cards and are ignored. */
  const pendingCard = useRef<{ card: HTMLDetailsElement; at: number } | null>(null)
  useEffect(() => {
    const main = mainRef.current
    if (!main) return
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null
      const summary = target?.closest?.('summary')
      if (!summary || !main.contains(summary)) return
      const inner = target?.closest('a, button')
      if (inner && summary.contains(inner)) return
      const card = summary.parentElement
      if (
        !(card instanceof HTMLDetailsElement) ||
        !card.classList.contains('note-card') ||
        !card.id.includes('/') ||
        card.parentElement?.closest('.note-card')
      ) {
        return
      }
      pendingCard.current = { card, at: performance.now() }
    }
    const onToggle = (e: Event) => {
      const pending = pendingCard.current
      if (!pending || e.target !== pending.card) return
      pendingCard.current = null
      /* A click whose toggle was cancelled must not arm a later, unrelated
         toggle of the same card. */
      if (performance.now() - pending.at > 1000) return
      const card = pending.card
      if (card.open) {
        showLink(card.id)
        const section = card.closest('.topic-section')
        if (section?.id.startsWith('topic-')) setActiveKey(section.id.slice('topic-'.length))
      } else {
        let current = location.hash.slice(1)
        try {
          current = decodeURIComponent(current)
        } catch {
          /* A malformed escape: compare the raw text. */
        }
        if (current.toLowerCase() === card.id) showLink(areaOfCardId(card.id))
      }
    }
    main.addEventListener('click', onClick)
    main.addEventListener('toggle', onToggle, true)
    return () => {
      main.removeEventListener('click', onClick)
      main.removeEventListener('toggle', onToggle, true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  if (!school) {
    return (
      <div className="page">
        <p className="empty">
          {tr('school.unknown')} <a href={toHome()}>{tr('school.backHome')}</a>.
        </p>
      </div>
    )
  }

  const totalDocs = covered.reduce((sum, t) => sum + researchDocCount(t.slug, slug), 0)
  /* The per-topic "compare on this topic" links open on the school being read
     PLUS the standing default peer set, rather than all eleven columns — a
     reader arrives beside their own school and a consistent comparison group.
     Filtering through the manifest keeps column order stable and drops the
     duplicate when this school is already one of the six. */
  /* A PreK-8 school is excluded from Compare, so its dossier shows no per-topic
     Compare button (see `comparableSchools`) except on a COMPARE_K8_TOPICS
     topic it holds (Faith & Spiritual Life, plan `faithcompare`; Summer
     Programs, After School and Financial Aid & Tuition, plan `k8compare`).
     `comparable` gates the button below; the slug list also drops the
     `s === slug` self-injection for such a school on every other topic, so
     even a stale link cannot name it as a column. */
  const comparable = hasHighSchool(slug)
  const compareSlugs = comparableSchools
    .map((s) => s.slug)
    .filter((s) => (comparable && s === slug) || COMPARE_DEFAULT_SCHOOLS.includes(s))
  /* A holder-default topic (Faith & Spiritual Life, plan `faithcompare`) opens
     on the schools that hold it, this one among them, PreK-8 included. A
     PreK-8 school on any other COMPARE_K8_TOPICS topic opens on the six
     default schools plus itself, in the topic's picker order (plan
     `k8compare`): opening Compare without the school you came from would be a
     broken promise. */
  const compareSlugsFor = (topicSlug: string) => {
    // Holder-default topics open on their holders.
    if (hasTopicDefault(topicSlug)) return compareDefaultSlugsFor(topicSlug)
    if (comparable) return compareSlugs
    return compareSchoolsFor(topicSlug)
      .map((s) => s.slug)
      .filter((s) => s === slug || COMPARE_DEFAULT_SCHOOLS.includes(s))
  }

  /* One research area's <section>. Moved out of the JSX unchanged (plan
     `addschoolglanceccd`) so School at a Glance can render above Latest News
     while every other area keeps its place below it. */
  const renderTopic = (t: Topic) => {
    const allGroups = loaded[t.slug] ?? []
    /* Per-school overrides: some schools use a school-specific card
       order for a topic. Other schools use allGroups as-is.

       Cannon used to need an extra filter here, because its consolidated
       Club Catalog card absorbs the named orgs from the Affinity,
       Lower/Middle and Service sub-sections. The Student Clubs redesign
       subsumes it: the prose loop is now narrowed to Academic Clubs and
       the Catalog for EVERY school, which drops those keys anyway. */
    let groups = allGroups
    const schoolOrder = SCHOOL_SECTION_ORDER[slug]?.[t.slug]
    if (schoolOrder) {
      const rank = (k: string) => {
        const i = schoolOrder.indexOf(k)
        return i === -1 ? schoolOrder.length : i
      }
      groups = [...groups].sort(
        (a, b) => rank(a.metric.key) - rank(b.metric.key),
      )
    }
    const stats = valueMetricsForTopic(t.slug, lang).filter(
      (vm) => !vm.compareOnly && vm.values[slug] != null,
    )
    /* Course Offerings is rendered from the structured curriculum layer
       as one card per division, so its header count and card grid come
       from `offerings` rather than the ingested metric groups. */
    const offerings =
      t.slug === 'course-offerings' ? courseOfferings(slug, lang) : undefined
    /* English names behind the card link ids (`#<area>/<card>`). The
       overlay translates divisions in place, so index i is the same
       division in every locale. */
    const offeringsEn =
      t.slug === 'course-offerings' ? courseOfferings(slug, 'en') : undefined
    const areaEn = topicLabel(enT, t.slug, t.name)
    /* Sports is thirteen ingested sub-sections but eight consolidated
       cards on the page (see data/sportsProgram.ts), so — like Course
       Offerings — it replaces the metric-group loop rather than
       swapping one card's body. Cards absent from a school's entry
       (no pro alumni, no NIL posture) simply don't render. */
    const sports = t.slug === 'sports' ? sportsProgram(slug, lang) : undefined
    const sportsCards = sports
      ? SPORTS_CARDS.filter((c) => sports[c.key] != null)
      : []
    /* The Arts is six ingested sub-sections but five consolidated cards
       on the page (see data/artsProgram.ts) — same substitution as
       Sports. A school with no theatre season and no awards history
       simply omits 1b rather than rendering it empty.

       A school whose structured entry has no cards at all must keep
       rendering its ingested prose: an entry that is present but empty
       is still truthy, and would otherwise suppress the prose and leave
       the whole section blank. */
    const artsEntry = t.slug === 'the-arts' ? artsProgram(slug, lang) : undefined
    const artsCardList = artsEntry
      ? ARTS_CARDS.filter((c) => artsEntry[c.key] != null)
      : []
    const arts = artsCardList.length > 0 ? artsEntry : undefined
    const artsCards = artsCardList
    /* Student Clubs differs from Sports and The Arts: the redesign
       replaces only THREE of the five sub-sections (1a Affinity,
       1b Service, 1c Honor Societies) while Academic & Competitive
       Clubs and Club Catalog & Overview keep rendering from their own
       structured layers below. So this is a merge, not a substitution —
       the prose loop is filtered down to the two that remain, and the
       area renders the Club Catalog first, then the 1a–1c cards, then
       Academic & Competitive Clubs (user, 2026-11-07).

       A school with no data for a card omits it entirely rather than
       rendering it empty: Davidson Day publishes no affinity roster and
       no honor-society record, so it shows 1b alone. */
    const clubs = t.slug === 'student-clubs' ? clubsProgram(slug, lang) : undefined
    const clubsCards = clubs
      ? CLUBS_CARDS.filter((c) => clubs[c.key] != null)
      : []
    /* The two prose cards Student Clubs keeps: everything the redesign
       replaced (affinity, service, honor-societies) plus the legacy
       sub-sections it removed outright (Publications & Media, Signature
       Programs & Traditions, Lower/Middle School Activities) drop out of
       the prose loop. Only Academic & Competitive Clubs and the Club
       Catalog survive, each with its own structured body. */
    const clubsProseKeys = new Set(['academic-clubs', 'catalog'])
    if (clubs) {
      groups = groups.filter((g) => clubsProseKeys.has(g.metric.key))
    }
    /* College Support: a full substitution like Sports and The Arts —
       the six consolidated cards replace ALL eight ingested prose
       sub-sections (Academic Case, Application Support, Counseling
       Engine, Fit & Rank, Institutional Leverage, Placement Outcomes,
       Standing Out, In-Depth Report), which are the very topics the
       redesign merged.

       A school whose structured entry has no cards at all must keep
       rendering its ingested prose: an entry that is present but empty
       is still truthy, and would otherwise suppress the prose and leave
       the whole section blank. */
    const csEntry =
      t.slug === 'college-support' ? collegeSupportProgram(slug, lang) : undefined
    const csCardList = csEntry
      ? COLLEGE_SUPPORT_CARDS.filter((c) => csEntry[c.key] != null)
      : []
    const collegeSupport = csCardList.length > 0 ? csEntry : undefined
    const csCards = csCardList
    /* High School Placement: the PreK-8 analogue of College Support,
       and a full substitution in exactly the same way — the four
       consolidated cards replace the ingested prose for the topic.

       This branch is unreachable for every K-12 school, and by ABSENCE
       rather than by a conditional: a school with no
       source-material/high-school-placement/<slug>/ folder has no
       documents for the topic, so `topicsForSchool()` never yields it
       and `t.slug` is never this. That is the standing
       absence-not-emptiness rule, and it is why no component anywhere
       tests whether a school has a high school.

       Same empty-entry guard as the areas above — an entry that is
       present but empty is still truthy, and would otherwise suppress
       the prose and leave the whole section blank. */
    const hspEntry =
      t.slug === 'high-school-placement'
        ? highSchoolPlacementProgram(slug, lang)
        : undefined
    const hspCardList = hspEntry
      ? hspCardsFor(hspEntry)
      : []
    const highSchoolPlacement = hspCardList.length > 0 ? hspEntry : undefined
    const hspCards = hspCardList
    /* After School: a full substitution like Sports, The Arts and
       College Support — the four consolidated cards replace ALL five
       ingested prose sub-sections (Program Overview, Program Details,
       Enrichment & Activities, Extended Day / Aftercare, In-Depth
       Report), which are the very topics the redesign merged.

       Cards a school has no data for don't render: Davidson Day
       publishes no rate of any kind, so it shows three cards rather than
       an empty Cost Planner.

       Same guard as the areas above — an entry that is present but empty
       is still truthy, and would otherwise suppress the prose and leave
       the whole section blank. */
    const asEntry =
      t.slug === 'after-school' ? afterSchoolProgram(slug, lang) : undefined
    const asCardList = asEntry
      ? AFTER_SCHOOL_CARDS.filter((c) => asEntry[c.key] != null)
      : []
    const afterSchool = asCardList.length > 0 ? asEntry : undefined
    const asCards = asCardList
    /* Summer Programs: a full substitution like the areas above — the
       two cards replace the whole ingested prose for the topic, which
       is one long research document per school folded onto a single
       metric key by RULES['summer-programs'].

       A school that runs no summer program has no source files, so
       `topicsForSchool()` never yields the topic and this branch is
       never reached — the section is absent from the page entirely
       rather than rendering empty. A school that publishes camps but no
       rates keeps its catalog and drops the Cost Planner.

       Same guard as the areas above — an entry that is present but
       empty is still truthy, and would otherwise suppress the prose and
       leave the whole section blank. */
    const suEntry =
      t.slug === 'summer-programs' ? summerProgram(slug, lang) : undefined
    const suCardList = suEntry
      ? SUMMER_CARDS.filter(
          (c) => suEntry[c.key] != null && (c.key !== 'scheduleBuilder' || hasScheduleBuilder(suEntry)),
        )
      : []
    const summer = suCardList.length > 0 ? suEntry : undefined
    const suCards = suCardList
    /* Admissions: a full substitution like the areas above — the one
       Grade-by-Grade Application Guide card replaces the whole ingested
       prose for the topic, which is one long research document per
       school folded onto a single metric key by RULES['admissions'].

       Ten of the eleven schools have no admissions research at all, so
       `topicsForSchool()` never yields the topic for them and this
       branch is never reached — the section is absent from their pages
       entirely rather than rendering empty.

       Same guard as the areas above — an entry that is present but
       empty is still truthy, and would otherwise suppress the prose and
       leave the whole section blank. */
    const adEntry = t.slug === 'admissions' ? admissionsProgram(slug, lang) : undefined
    const adCardList = adEntry
      ? ADMISSIONS_CARDS.filter((c) => adEntry[c.key] != null)
      : []
    const admissions = adCardList.length > 0 ? adEntry : undefined
    const adCards = adCardList
    /* International Travel: a full substitution like Admissions and
       Summer Programs — the structured cards replace the whole ingested
       prose, folded onto a single metric key by
       RULES['international-travel']. Only Providence Day, Charlotte
       Country Day, Charlotte Latin, Cannon, Charlotte Christian and Davidson Day are researched; every other school has no source
       files, so the topic
       never reaches this branch for them. Same present-but-empty guard
       as the areas above. */
    const itEntry =
      t.slug === 'international-travel' ? internationalTravelProgram(slug, lang) : undefined
    const itCardList = itEntry
      ? INTERNATIONAL_TRAVEL_CARDS.filter((c) => itEntry[c.key] != null)
      : []
    const travel = itCardList.length > 0 ? itEntry : undefined
    const itCards = itCardList
    /* Learning Support & Student Services: a full substitution like
       International Travel — six structured cards replace the ingested
       prose, folded onto one metric key by RULES['learning-support'].
       Only Hickory Grove Christian is researched. Same present-but-empty
       guard as the areas above. */
    const lsEntry =
      t.slug === 'learning-support' ? learningSupportProgram(slug, lang) : undefined
    const lsCardList = lsEntry
      ? LEARNING_SUPPORT_CARDS.filter((c) => lsEntry[c.key] != null)
      : []
    const learning = lsCardList.length > 0 ? lsEntry : undefined
    const lsCards = lsCardList
    /* Faith & Spiritual Life: the same full substitution — ten
       structured cards replace the ingested prose, folded onto one
       metric key by RULES['faith-spiritual-life'] (plan `faithlife`).
       Only Charlotte Christian is researched. Same present-but-empty
       guard as the areas above. */
    const flEntry =
      t.slug === 'faith-spiritual-life' ? faithLifeProgram(slug, lang) : undefined
    const flCards = flEntry ? FAITH_LIFE_CARDS.filter((c) => flEntry[c.key] != null) : []
    const faith = flCards.length > 0 ? flEntry : undefined
    /* School at a Glance: the same full substitution — seven structured
       cards replace the ingested prose, folded onto one metric key by
       RULES['school-at-a-glance'] (plan `addschoolglanceccd`). Only Charlotte
       Country Day is researched. Same present-but-empty guard as the areas
       above. */
    const sgEntry =
      t.slug === 'school-at-a-glance' ? schoolGlanceProgram(slug, lang) : undefined
    const sgCards = sgEntry ? SCHOOL_GLANCE_CARDS.filter((c) => sgEntry[c.key] != null) : []
    const glance = sgCards.length > 0 ? sgEntry : undefined
    /* Transportation & Carpool: the same full substitution — six structured
       cards replace the ingested prose, folded onto one metric key by
       RULES.transportation (plan `transportccd`). Only Charlotte Country Day
       is researched. Same present-but-empty guard as the areas above. */
    const trEntry =
      t.slug === 'transportation' ? transportationProgram(slug, lang) : undefined
    const trCards = trEntry ? TRANSPORTATION_CARDS.filter((c) => trEntry[c.key] != null) : []
    const transport = trCards.length > 0 ? trEntry : undefined
    /* All four areas share the `ls-section` look and take the school's
       own two colors from their data file. */
    const sectionColors = (learning ?? faith ?? glance ?? transport)?.colors
    /* Read Reviews: link boxes to review sites replace the ingested
       link list, folded onto one metric key by RULES['read-reviews'].
       No cards (plan `readreviews`). */
    const reviews = t.slug === 'read-reviews' ? reviewLinks(slug) : []
    const hasReviews = reviews.length > 0
    const cardCount = offerings
      ? offerings.divisions.length
      : sports
        ? sportsCards.length
        : arts
          ? artsCards.length
          : collegeSupport
            ? csCards.length
            : highSchoolPlacement
              ? hspCards.length
              : afterSchool
                ? asCards.length
                : summer
                  ? suCards.length
                  : admissions
                    ? adCards.length
                    : travel
                      ? itCards.length
                      : learning
                      ? lsCards.length
                      : faith
                      ? flCards.length
                      : glance
                      ? sgCards.length
                      : transport
                      ? trCards.length
                      : clubs
                      ? clubsCards.length + groups.length
                      : groups.length
    /* The prose cards this section renders: none where a structured
       layer substitutes for the whole area, otherwise every group. */
    const proseGroups =
      (t.slug === 'course-offerings' && offerings) ||
      (t.slug === 'sports' && sports) ||
      (t.slug === 'the-arts' && arts) ||
      (t.slug === 'college-support' && collegeSupport) ||
      (t.slug === 'high-school-placement' && highSchoolPlacement) ||
      (t.slug === 'after-school' && afterSchool) ||
      (t.slug === 'summer-programs' && summer) ||
      (t.slug === 'admissions' && admissions) ||
      (t.slug === 'international-travel' && travel) ||
      (t.slug === 'learning-support' && learning) ||
      (t.slug === 'faith-spiritual-life' && faith) ||
      (t.slug === 'school-at-a-glance' && glance) ||
      (t.slug === 'transportation' && transport) ||
      (t.slug === 'read-reviews' && hasReviews)
        ? []
        : groups
    /* Student Clubs leads with the Club Catalog & Overview card, ahead
       of the 1a–1c structured cards; Academic & Competitive Clubs
       follows them. Every other area renders its groups in order. */
    const leadGroups = clubs ? proseGroups.filter((g) => g.metric.key === 'catalog') : []
    const tailGroups = clubs ? proseGroups.filter((g) => g.metric.key !== 'catalog') : proseGroups
    const renderGroup = (g: MetricGroup) => {
      /* The Financial Aid deep-dive has a hand-structured report
         behind it; it replaces the prose body and always claims
         the full grid row rather than reflowing into columns.
         It attaches to the deep-dive card only — the topic also
         carries plain notes (tuition history, provenance) that
         must keep rendering as prose. */
      const report =
        t.slug === 'financial-aid-tuition' &&
        g.metric.key === 'in-depth-report'
          ? financialAidReport(slug, lang)
          : undefined
      /* The Academic & Competitive Clubs card, where the school
         has a structured entry, swaps its prose body for the
         layered club-cluster rows and leads with the verdict as
         its collapsed teaser. */
      const clusters =
        t.slug === 'student-clubs' &&
        g.metric.key === 'academic-clubs'
          ? clubClusters(slug, lang)
          : undefined
      /* The Club Catalog & Overview card, where the school has a
         structured entry, swaps its prose body for the filterable
         interest index and leads with the catalog verdict as its
         collapsed teaser. */
      const catalog =
        t.slug === 'student-clubs' && g.metric.key === 'catalog'
          ? clubCatalog(slug, lang)
          : undefined
      return (
        <details
          key={g.metric.key}
          id={cardLinkId(areaEn, metricLabel(enT, g.metric.key, g.metric.label, t.slug))}
          data-card={`${t.slug}:${g.metric.key}`}
          className={`note-card${report || clusters || catalog ? ' note-card-report' : ''}${nfClass(t.slug, g.metric.key)}`}
        >
          <summary>
            {cardNew(t.slug, g.metric.key) && <NewFlag variant="card" />}
            <span className="note-card-head">
              <span className="topic-title">{metricLabel(tr, g.metric.key, g.metric.label, t.slug)}</span>
              <span className="topic-teaser">
                {/* The report replaces the prose BODY, so the teaser
                    must come from the report too — deriving it from
                    the prose would show English under a Spanish card. */}
                {localizeMoneyText(report
                  ? `${report.title} · ${report.meta}`
                  : clusters
                  ? clusters.verdict
                  : catalog
                    ? catalog.verdict
                    : proseSummary(
                        g.sections[0]?.text ?? '',
                        g.metric.label,
                        t.slug,
                        g.sections[0]?.subtopic,
                      ) ||
                      /* The stored preview is raw, unparsed text: it can carry both
                         the research-gap framing the parser strips AND markdown
                         syntax, which this plain-text span would render literally
                         ("| Band | 2021–22 | | --- |"). Gate on the first, flatten
                         the second. */
                      (previewHasGapLanguage(g.sections[0]?.preview ?? '', t.slug)
                        ? ''
                        : flattenMarkdown(g.sections[0]?.preview ?? '')))}
              </span>
            </span>
            <span className="plusmark"><PlusIcon /></span>
          </summary>
          <div className="note-card-body">
            {report ? (
              <FinancialAidReportCard report={report} />
            ) : clusters ? (
              <ClubClustersBody clusters={clusters} />
            ) : catalog ? (
              <ClubCatalogBody catalog={catalog} />
            ) : (
              /* A subtopic whose whole body is filtered out at parse
                 time (the tuition-history provenance sections) would
                 otherwise ship as a bare <h3> over empty space — the
                 shape the no-empty-cards rule forbids. The heading is
                 rendered here rather than inside ProseContent, so the
                 emptiness has to be tested here too. */
              g.sections
                .filter(
                  (s) =>
                    !proseIsEmpty(
                      s.text,
                      metricLabel(tr, g.metric.key, g.metric.label, t.slug),
                      t.slug,
                      s.subtopic,
                    ),
                )
                .map((s, i, kept) => (
                <article key={i} className="section-text">
                  {kept.length > 1 &&
                    s.subtopic !== g.metric.label &&
                    !/deep research/i.test(s.subtopic) && (
                      <h3 className="section-sub">{s.subtopic}</h3>
                    )}
                  <ProseContent
                    text={s.text}
                    title={metricLabel(tr, g.metric.key, g.metric.label, t.slug)}
                    topic={t.slug}
                    subtopic={s.subtopic}
                  />
                </article>
              ))
            )}
          </div>
        </details>
      )
    }
    return (
      <section
        key={t.slug}
        id={`topic-${t.slug}`}
        className={`topic-section${sectionColors ? ' ls-section' : ''}`}
        /* Learning Support takes the school's own colours (the handoff's
           navy + Vegas gold for Hickory Grove): --brand for ink and
           fills, --ls-gold for rules and badges only. Faith &
           Spiritual Life (plan `faithlife`), School at a Glance (plan
           `addschoolglanceccd`) and Transportation & Carpool (plan
           `transportccd`) share the look. */
        style={
          sectionColors
            ? ({ '--brand': sectionColors.brand, '--ls-gold': sectionColors.gold } as React.CSSProperties)
            : undefined
        }
      >
        <div className="topic-section-head">
          <span className="glyph"><TopicGlyph slug={t.slug} /></span>
          <h2>{topicLabel(tr, t.slug, t.name)}</h2>
          {/* Local-testing-only structure signal: how many cards this
              research area holds ("5 topics", or "3 divisions" for
              Course Offerings). It counts cards we built, not anything
              about the school — a reader learns nothing from it and is
              invited into the wrong comparison — so it NEVER ships to
              the production site. `import.meta.env.DEV` is true only
              under the `vite` dev server and false in every `vite
              build`, including the pre-render pass (which drives the
              built dist/). Do not remove the DEV guard, and do not
              delete the `.topic-count` CSS rule or the `school.topics`
              / `school.divisions` keys from the ten locale catalogs —
              all are still live in dev. The `'…'` placeholder is part
              of this affordance: it only reserves the count's slot
              while notes load, so it goes with it. */}
          {import.meta.env.DEV && !hasReviews && (
            <span className="topic-count">
              {!ready
                ? '…'
                : offerings
                  ? tr('school.divisions', { count: cardCount })
                  : tr('school.topics', { count: cardCount })}
            </span>
          )}
          {/* Omitted for a PreK-8 school — it has no Compare columns
              to open, so the button would lead to a page it is absent
              from. Absence, not a disabled control. The exception is a
              COMPARE_K8_TOPICS topic, where a PreK-8 school that holds
              the area IS a column (Faith & Spiritual Life, plan
              `faithcompare`; Summer Programs, After School and Financial
              Aid & Tuition, plan `k8compare`). */}
          {/* Also omitted for a topic deliberately kept off Compare
              (COMPARE_DEFERRED_TOPICS) — the button would open a
              Compare page that does not list it. */}
          {(comparable || COMPARE_K8_TOPICS.has(t.slug)) && !COMPARE_DEFERRED_TOPICS.has(t.slug) && (
            <a
              className="btn"
              href={toCompare(t.slug, compareSlugsFor(t.slug))}
              onClick={(e) => { e.preventDefault(); navigate(toCompare(t.slug, compareSlugsFor(t.slug))) }}
            >
              {tr('school.compareOn', { topic: topicLabel(tr, t.slug, t.name) })} <ArrowIcon />
            </a>
          )}
        </div>

        {/* Renders nothing when this school × topic has no episode, so a
            section without one keeps exactly the layout it had before
            (the header's own margin-bottom is only zeroed when a strip
            actually follows it — see .topic-section-head:has() in the CSS). */}
        <PodcastDeepDive
          variant="section"
          school={slug}
          schoolName={school.name}
          area={t.slug}
          topicLabel={topicLabel(tr, t.slug, t.name)}
        />

        {stats.length > 0 && (
          <div className="stat-strip">
            {stats.map((vm) => (
              <div key={vm.key} className="stat-tile">
                {/* localizeMoneyText, for the same reason the card bodies
                    use it: these values are authored US-style ("$36,325",
                    "$3.68M") and must render in the reader's convention.
                    Without it the topic-header tiles showed "$3.68M" while
                    the financial-aid report directly below them showed
                    "3 683 971 $US" — one figure, one page, two shapes.
                    This is the most visible element on every school page.
                    Caught by the Providence Day French print-out. */}
                <div className="stat-tile-val">{localizeMoneyText(String(vm.values[slug]))}</div>
                {/* College Support tiles repeat Compare's second line — the
                    acceptance window under a bucket fraction, the exam year
                    under the AP rate — so the figure carries its span here
                    too. Scoped to this area: other areas' `subs` (the
                    annualized aftercare cost) were not asked for on tiles. */}
                {t.slug === 'college-support' && vm.subs?.[slug] && (
                  <div className="stat-tile-sub">{localizeMoneyText(vm.subs[slug])}</div>
                )}
                {/* A per-school basis line, where the value alone cannot say
                    what it buys (Latin's after-school cost, plan consistency3
                    LAT-13). Same face as the College Support sub line, set in
                    Claude Design. Every tile without an entry is unchanged. */}
                {vm.tileBasis?.[slug] && (
                  <div className="stat-tile-sub">{localizeMoneyText(vm.tileBasis[slug])}</div>
                )}
                {/* Through isolateFigures() like every other data string, so a
                    quoted English label (“Ivy Plus” in fa/ar) keeps its marks
                    beside its text in RTL (plan rtlpunct). No-op elsewhere. */}
                <div className="stat-tile-label">{isolateFigures(vm.label)}</div>
              </div>
            ))}
          </div>
        )}

        {/* Admissions renders its 4-tile band from the topic's OWN data
            rather than from VALUE_METRICS. The strip above and the
            Compare table's Key Stats rows are the same array filtered by
            topic (minus `compareOnly` rows), so adding rows there would
            have shipped the Compare surface the user deferred for this
            area (2026-08-30). Same classes, same position — visually
            it is the band above. */}
        {ready && t.slug === 'admissions' && admissions && (
          <AdmissionsStatBand program={admissions} />
        )}

        {/* International Travel: the lead line, then its 4-tile band —
            from the topic's own data, for the same Compare reason as
            Admissions above. */}
        {ready && t.slug === 'international-travel' && travel && (
          <>
            <InternationalTravelLead program={travel} />
            <InternationalTravelStatBand program={travel} />
          </>
        )}

        {/* Learning Support: the lead line, then its stat band — the
            topic's own data, off Compare like the two areas above. */}
        {ready && t.slug === 'learning-support' && learning && (
          <>
            <LearningSupportLead program={learning} />
            <LearningSupportStatBand program={learning} />
          </>
        )}

        {/* Faith & Spiritual Life: the lead line, then its stat band —
            the topic's own data. The area is on Compare through its eleven
            Key-stats rows (plan faithcompare), but this band reads the faith
            module, not metricValues. */}
        {ready && t.slug === 'faith-spiritual-life' && faith && (
          <>
            <FaithLifeLead program={faith} />
            <FaithLifeStatBand program={faith} />
          </>
        )}

        {/* School at a Glance: its stat band, the topic's own data. No lead
            line (user, 2026-12-15): it restated the tiles and the cards. The
            area is off Compare (COMPARE_DEFERRED_TOPICS) until its rows get
            their own plan. */}
        {ready && t.slug === 'school-at-a-glance' && glance && (
          <SchoolGlanceStatBand program={glance} />
        )}

        {/* Transportation & Carpool: the lead line, then its stat band — the
            topic's own data. The area is off Compare (COMPARE_DEFERRED_TOPICS)
            until its rows get their own plan. */}
        {ready && t.slug === 'transportation' && transport && (
          <>
            <TransportationLead program={transport} />
            <TransportationStatBand program={transport} />
          </>
        )}

        {/* Read Reviews: the boxes and the map are the whole area. */}
        {ready && t.slug === 'read-reviews' && hasReviews && (
          <ReadReviews slug={slug} schoolName={school.name} />
        )}

        {!ready && <p className="loading">Loading research…</p>}
        {/* "No readable notes" means the ingest produced no prose for
            this area — NOT that the area is empty. A full-substitution
            area renders structured cards with `groups` legitimately
            empty, so the message must not fire there or it contradicts
            the four cards directly beneath it. The other substituted
            areas never hit this only because they also carry ingested
            prose; High School Placement is the first that need not. */}
        {ready && groups.length === 0 && !highSchoolPlacement && (
          <p className="empty">{tr('tables.noReadableNotes')}</p>
        )}

        {/* Course Offerings is one research file per school but three
            per-division cards on the page (Lower / Middle / Upper), so
            it replaces the metric-group loop entirely rather than
            swapping a single card's body. */}
        {ready && t.slug === 'course-offerings' && offerings && (
          <div className="note-cards">
            {offerings.divisions.map((d, i) => {
              const titleEn = offeringsEn?.divisions[i]?.title ?? d.title
              return (
              <details
                key={d.title}
                id={cardLinkId(areaEn, titleEn)}
                data-card={`course-offerings:${linkName(titleEn)}`}
                className={`note-card note-card-report${nfClass('course-offerings', linkName(titleEn))}`}
              >
                <summary>
                  {cardNew('course-offerings', linkName(titleEn)) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="course-kicker">{d.grades}</span>
                    <span className="topic-title">{d.title}</span>
                    <span className="topic-teaser">{localizeMoneyText(d.teaser)}</span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <CourseOfferingsBody division={d} />
                </div>
              </details>
              )
            })}
          </div>
        )}

        {/* Sports: eight consolidated cards built from the structured
            program layer, in the fixed 1a–1h order. A school missing a
            card's data (no verified pro alumni, no NIL story) omits
            that card rather than rendering it thin. */}
        {ready && t.slug === 'sports' && sports && (
          <div className="note-cards">
            {sportsCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'sports', card.key, card.title))}
                data-card={`sports:${card.key}`}
                className={`note-card note-card-report note-card-sports${nfClass('sports', card.key)}`}
              >
                <summary>
                  {cardNew('sports', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">{cardTitle(tr, 'sports', card.key, card.title)}</span>
                    <span className="topic-teaser">
                      {card.key === 'cup'
                        ? wellsFargoCupHeadline(slug, tr)
                        : localizeMoneyText(sports[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <SportsCardBody slug={slug} program={sports} cardKey={card.key} />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* The Arts: five consolidated cards built from the structured
            program layer, in the fixed 1a–1e order. Card titles adapt
            per school — a school outside the Blumey footprint gets
            "Theatre & External Recognition" rather than a card naming
            an award it does not compete for. */}
        {ready && t.slug === 'the-arts' && arts && (
          <div className="note-cards">
            {artsCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'the-arts', card.key, artsCardTitle(slug, card), artsOverrideSlug(slug, card.key)))}
                data-card={`the-arts:${card.key}`}
                className={`note-card note-card-report note-card-arts${nfClass('the-arts', card.key)}`}
              >
                <summary>
                  {cardNew('the-arts', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">
                      {cardTitle(tr, 'the-arts', card.key, artsCardTitle(slug, card), artsOverrideSlug(slug, card.key))}
                    </span>
                    <span className="topic-teaser">
                      {localizeMoneyText(arts[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <ArtsCardBody program={arts} cardKey={card.key} />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* College Support: six consolidated cards built from the
            structured program layer, in the fixed order set by
            COLLEGE_SUPPORT_CARDS. The design reference labels these
            1a–1f for review only — the shipped cards show the topic
            name alone, with no letter/number prefix.

            A school with no data for a card omits it entirely rather
            than rendering it with placeholder content. */}
        {ready && t.slug === 'college-support' && collegeSupport && (
          <div className="note-cards">
            {csCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'college-support', card.key, card.title))}
                data-card={`college-support:${card.key}`}
                className={`note-card note-card-report note-card-cs${nfClass('college-support', card.key)}`}
              >
                <summary>
                  {cardNew('college-support', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">{cardTitle(tr, 'college-support', card.key, card.title)}</span>
                    <span className="topic-teaser">
                      {localizeMoneyText(collegeSupport[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <CollegeSupportCardBody
                    program={collegeSupport}
                    cardKey={card.key}
                    hasLearningSupport={covered.some((c) => c.slug === 'learning-support')}
                    schoolName={school.name}
                  />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* High School Placement: four consolidated cards built from
            the structured program layer, in the fixed order set by
            HIGH_SCHOOL_PLACEMENT_CARDS. Card titles carry no kicker
            line, as everywhere in this app.

            Renders only for a PreK-8 school, and only because such a
            school is the only one with research for this topic — see
            the assembly above. A school with no data for a card omits
            it entirely rather than rendering it with placeholder
            content. */}
        {ready && t.slug === 'high-school-placement' && highSchoolPlacement && (
          <div className="note-cards">
            {hspCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'high-school-placement', card.key, card.title))}
                data-card={`high-school-placement:${card.key}`}
                className={`note-card note-card-report note-card-hsp${nfClass('high-school-placement', card.key)}`}
              >
                <summary>
                  {cardNew('high-school-placement', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">
                      {cardTitle(tr, 'high-school-placement', card.key, card.title)}
                    </span>
                    <span className="topic-teaser">
                      {localizeMoneyText(highSchoolPlacement[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <HighSchoolPlacementCardBody
                    program={highSchoolPlacement}
                    cardKey={card.key}
                  />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* The school's own video of where a graduating class is headed:
            a coda BELOW the four-card grid, never a grid item, so it
            takes no card's column width or collapse behaviour. Absent
            field, nothing renders: a school without one ends at the grid. */}
        {ready && t.slug === 'high-school-placement' && highSchoolPlacement?.classVideo && (
          <ClassVideo
            name={school.name}
            url={highSchoolPlacement.classVideo.url}
            classYear={highSchoolPlacement.classVideo.classYear}
          />
        )}

        {/* After School: four consolidated cards built from the
            structured program layer, in the fixed order set by
            AFTER_SCHOOL_CARDS. The design reference labels these 1a–1d
            for review only — the shipped cards show the topic name
            alone, with no letter/number prefix.

            A school with no data for a card omits it entirely rather
            than rendering it with placeholder content: Davidson Day
            publishes no rate of any kind, so its Cost Planner is absent
            rather than empty. */}
        {ready && t.slug === 'after-school' && afterSchool && (
          <div className="note-cards">
            {asCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'after-school', card.key, card.title))}
                data-card={`after-school:${card.key}`}
                className={`note-card note-card-report note-card-as${nfClass('after-school', card.key)}`}
              >
                <summary>
                  {cardNew('after-school', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">{cardTitle(tr, 'after-school', card.key, card.title)}</span>
                    <span className="topic-teaser">
                      {localizeMoneyText(afterSchool[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <AfterSchoolCardBody
                    program={afterSchool}
                    cardKey={card.key}
                    hasSummer={covered.some((c) => c.slug === 'summer-programs')}
                  />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* Summer Programs: the photo band, then the cards built
            from the structured program layer in the fixed order set by
            SUMMER_CARDS.

            The band renders only where real, sourced photographs of the
            school's summer exist, and nothing at all otherwise — see
            the SummerPhotoBand docstring. It sits above the cards
            because it is section-level context, not a card's content.

            A school with camps but no published rates omits the Cost
            Planner rather than rendering a planner that cannot total
            anything. The Schedule Builder needs both of the others
            (hasScheduleBuilder) and spans the row (WIDE_SUMMER_CARDS). */}
        {ready && t.slug === 'summer-programs' && summer && (
          <>
            {summer.photos && <SummerPhotoBand photos={summer.photos} />}
            <div className="note-cards">
              {suCards.map((card) => (
                <details
                  key={card.key}
                  id={cardLinkId(areaEn, cardTitle(enT, 'summer-programs', card.key, card.title))}
                  data-card={`summer-programs:${card.key}`}
                  className={`note-card note-card-report note-card-su${WIDE_SUMMER_CARDS.has(card.key) ? ' note-card-wide' : ''}${nfClass('summer-programs', card.key)}`}
                >
                  <summary>
                    {cardNew('summer-programs', card.key) && <NewFlag variant="card" />}
                    <span className="note-card-head">
                      <span className="topic-title">{cardTitle(tr, 'summer-programs', card.key, card.title)}</span>
                      <span className="topic-teaser">
                        {localizeMoneyText(summer[card.key]!.headline)}
                      </span>
                    </span>
                    <span className="plusmark"><PlusIcon /></span>
                  </summary>
                  <div className="note-card-body">
                    <SummerProgramsCardBody
                      program={summer}
                      cardKey={card.key}
                      slug={slug}
                      schoolName={school?.name}
                    />
                  </div>
                </details>
              ))}
            </div>
          </>
        )}

        {/* Admissions: one card, in its own grid like Summer Programs
            (Mechanism A). The substitution disjunction below empties
            `groups` for this topic, so the shared grid that follows
            renders nothing — the one-grid rule exists for Student Clubs,
            which MERGES structured and prose cards, and does not apply
            here. */}
        {ready && t.slug === 'admissions' && admissions && (
          <div className="note-cards">
            {adCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'admissions', card.key, admissionsCardTitleFor(slug, card), admissionsOverrideSlug(slug, card.key)))}
                data-card={`admissions:${card.key}`}
                className={`note-card note-card-report note-card-adm${nfClass('admissions', card.key)}`}
              >
                <summary>
                  {cardNew('admissions', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">
                      {cardTitle(tr, 'admissions', card.key, admissionsCardTitleFor(slug, card), admissionsOverrideSlug(slug, card.key))}
                    </span>
                    <span className="topic-teaser">
                      {localizeMoneyText(admissions[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <AdmissionsCardBody
                    program={admissions}
                    cardKey={card.key}
                    slug={slug}
                  />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* International Travel: seven cards in the fixed order set by
            INTERNATIONAL_TRAVEL_CARDS, in their own grid like Admissions.
            Where They Go and the Verdict span the full row even when
            closed, as in the design; the rest sit two-up. Credential and
            Network carry per-school titles (TITLE_OVERRIDES). */}
        {ready && t.slug === 'international-travel' && travel && (
          <div className="note-cards">
            {itCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'international-travel', card.key, internationalTravelCardTitleFor(slug, card), travelOverrideSlug(slug, card.key)))}
                data-card={`international-travel:${card.key}`}
                className={`note-card note-card-report note-card-it${WIDE_TRAVEL_CARDS.has(card.key) ? ' note-card-wide' : ''}${nfClass('international-travel', card.key)}`}
              >
                <summary>
                  {cardNew('international-travel', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">
                      {cardTitle(tr, 'international-travel', card.key, internationalTravelCardTitleFor(slug, card), travelOverrideSlug(slug, card.key))}
                    </span>
                    <span className="topic-teaser">
                      {localizeMoneyText(travel[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <InternationalTravelCardBody
                    program={travel}
                    cardKey={card.key}
                  />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* Learning Support: six cards in the fixed order set by
            LEARNING_SUPPORT_CARDS. Testing, Eligibility, Services and Ask
            span the full row even when closed; Therapy and Staff sit
            two-up. Titles are constant chrome. */}
        {ready && t.slug === 'learning-support' && learning && (
          <div className="note-cards">
            {lsCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'learning-support', card.key, card.title))}
                data-card={`learning-support:${card.key}`}
                className={`note-card note-card-report note-card-ls${WIDE_LEARNING_CARDS.has(card.key) ? ' note-card-wide' : ''}${nfClass('learning-support', card.key)}`}
              >
                <summary>
                  {cardNew('learning-support', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">
                      {cardTitle(tr, 'learning-support', card.key, card.title)}
                    </span>
                    <span className="topic-teaser">
                      {localizeMoneyText(learning[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <LearningSupportCardBody program={learning} cardKey={card.key} schoolName={school.name} />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* Faith & Spiritual Life: ten cards in the fixed order set by
            FAITH_LIFE_CARDS. Service and Staff sit two-up; the rest
            span the full row. Titles are constant chrome. */}
        {ready && t.slug === 'faith-spiritual-life' && faith && (
          <div className="note-cards">
            {flCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'faith-spiritual-life', card.key, card.title))}
                data-card={`faith-spiritual-life:${card.key}`}
                className={`note-card note-card-report note-card-ls${WIDE_FAITH_CARDS.has(card.key) ? ' note-card-wide' : ''}${nfClass('faith-spiritual-life', card.key)}`}
              >
                <summary>
                  {cardNew('faith-spiritual-life', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">
                      {cardTitle(tr, 'faith-spiritual-life', card.key, card.title)}
                    </span>
                    <span className="topic-teaser">
                      {localizeMoneyText(faith[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <FaithLifeCardBody program={faith} cardKey={card.key} schoolName={school.name} />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* School at a Glance: up to five cards in the fixed order set by
            SCHOOL_GLANCE_CARDS. Closed, they sit two to a row; when the count
            is odd the last card spans the row (glanceCardIsWide, user
            2026-12-15). Titles are constant chrome. */}
        {ready && t.slug === 'school-at-a-glance' && glance && (
          <div className="note-cards">
            {sgCards.map((card, i) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'school-at-a-glance', card.key, card.title))}
                data-card={`school-at-a-glance:${card.key}`}
                className={`note-card note-card-report note-card-ls${glanceCardIsWide(i, sgCards.length) ? ' note-card-wide' : ''}${nfClass('school-at-a-glance', card.key)}`}
              >
                <summary>
                  {cardNew('school-at-a-glance', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">
                      {cardTitle(tr, 'school-at-a-glance', card.key, card.title)}
                    </span>
                    <span className="topic-teaser">
                      {localizeMoneyText(glance[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <SchoolGlanceCardBody program={glance} cardKey={card.key} schoolName={school.name} />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* Transportation & Carpool: up to six cards in the fixed order set by
            TRANSPORTATION_CARDS. Bus Routes & Stops and Ask the School span the
            full row; the rest sit two-up. Titles are constant chrome. */}
        {ready && t.slug === 'transportation' && transport && (
          <div className="note-cards">
            {trCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'transportation', card.key, card.title))}
                data-card={`transportation:${card.key}`}
                className={`note-card note-card-report note-card-ls${WIDE_TRANSPORTATION_CARDS.has(card.key) ? ' note-card-wide' : ''}${nfClass('transportation', card.key)}`}
              >
                <summary>
                  {cardNew('transportation', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">
                      {cardTitle(tr, 'transportation', card.key, card.title)}
                    </span>
                    <span className="topic-teaser">
                      {localizeMoneyText(transport[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <TransportationCardBody program={transport} cardKey={card.key} />
                </div>
              </details>
            ))}
          </div>
        )}

        <div className="note-cards">
          {/* Student Clubs: the Club Catalog & Overview card first,
              then the three redesigned cards in the fixed 1a–1c order,
              then Academic & Competitive Clubs. Cards a school has no
              data for are absent from clubsCards and simply do not
              render.

              All of these render INSIDE the shared .note-cards grid
              rather than in a grid of their own: two adjacent grids each
              start their own rows, so the prose cards could not see the
              structured cards' row heights and collided with the tallest
              of them. One grid means all five cards flow as siblings. */}
          {leadGroups.map(renderGroup)}
          {ready &&
            t.slug === 'student-clubs' &&
            clubs &&
            clubsCards.map((card) => (
              <details
                key={card.key}
                id={cardLinkId(areaEn, cardTitle(enT, 'student-clubs', card.key, clubsCardTitle(slug, card), clubsOverrideSlug(slug, card.key)))}
                data-card={`student-clubs:${card.key}`}
                className={`note-card note-card-report note-card-clubs${nfClass('student-clubs', card.key)}`}
              >
                <summary>
                  {cardNew('student-clubs', card.key) && <NewFlag variant="card" />}
                  <span className="note-card-head">
                    <span className="topic-title">
                      {cardTitle(tr, 'student-clubs', card.key, clubsCardTitle(slug, card), clubsOverrideSlug(slug, card.key))}
                    </span>
                    <span className="topic-teaser">
                      {localizeMoneyText(clubs[card.key]!.headline)}
                    </span>
                  </span>
                  <span className="plusmark"><PlusIcon /></span>
                </summary>
                <div className="note-card-body">
                  <ClubsCardBody program={clubs} cardKey={card.key} />
                </div>
              </details>
            ))}
          {tailGroups.map(renderGroup)}
        </div>
      </section>
    )
  }

  return (
    <div className="page school-page" style={{ ['--brand' as string]: brand.color }}>
      <a className="back" href={toHome()} onClick={(e) => { e.preventDefault(); navigate(toHome()) }}>
        {tr('school.allSchools')}
      </a>

      <header className="dossier-header">
        <SchoolBadge slug={slug} name={school.name} size={84} />
        <div className="dossier-body">
          <p className="dossier-kicker">{tr('school.dossierKicker', { city: brand.city })}</p>
          {/* StickySchoolTitle observes this id to know when the school name has
              scrolled under the sticky nav — don't rename it without updating
              src/components/StickySchoolTitle.tsx.

              The outbound anchor goes INSIDE the <h1>, wrapping only the text, and
              the id stays on the <h1>. Wrapping the heading itself would move the
              observed id onto an element with different intersection geometry —
              silently breaking the sticky title, which nothing automated covers —
              and an <h1> nested in an <a> is a heading-semantics regression besides.
              A school with no homepageUrl renders plain text, not a dead link. */}
          <h1 id="school-title">
            {brand.homepageUrl ? (
              <a
                className="school-title-link"
                href={brand.homepageUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={tr('a11y.schoolSiteLink', { school: school.name })}
              >
                {school.name}
              </a>
            ) : (
              school.name
            )}
          </h1>
          <p className="school-sub">
            {tr('school.subAreas', { count: researchAreaCount(slug) })}
            {/* Local-testing-only corpus statistic, the same as the sidebar
                per-topic counts below: it describes our research, not the
                school, so it NEVER ships to production (or the pre-render
                pass). The ` · ` separator sits inside the guard so production
                renders no trailing dot. Do not remove the DEV guard or
                `totalDocs` — both are still live in dev. */}
            {import.meta.env.DEV && <> · {tr('school.subDocs', { count: totalDocs })}</>}
          </p>
          <div className="school-header-topics">
            {brand.welcomeVideoUrl && (
              <a
                className={activeKey === 'welcome' ? 'chip is-active' : 'chip'}
                href="#welcome"
                onClick={(e) => { setActiveKey('welcome'); scrollToId(e, 'welcome'); showLink(null) }}
              >
                <PlayIcon size={10} />
                {tr('school.welcomeVideo')}
              </a>
            )}
            {glanceTopic && (
              <a
                className={`${activeKey === glanceTopic.slug ? 'chip is-active' : 'chip'}${isAreaNew(slug, glanceTopic.slug) ? ' nf-tabbed' : ''}`}
                href={`#${areaLink(glanceTopic)}`}
                onClick={(e) => {
                  setActiveKey(glanceTopic.slug)
                  scrollToTopic(e, glanceTopic.slug)
                  showLink(areaLink(glanceTopic))
                }}
              >
                {isAreaNew(slug, glanceTopic.slug) && <NewFlag variant="chip" />}
                <TopicGlyph slug={glanceTopic.slug} size={10} />
                {topicLabel(tr, glanceTopic.slug, glanceTopic.name)}
              </a>
            )}
            {newsSource && (
              <a
                className={activeKey === 'news' ? 'chip is-active' : 'chip'}
                href="#news"
                onClick={(e) => { setActiveKey('news'); scrollToId(e, 'news'); showLink(null) }}
              >
                <NewspaperIcon size={10} />
                {tr('news.tocLabel')}
              </a>
            )}
            {researchTopics.map((t) => (
              <a
                key={t.slug}
                className={`${t.slug === activeKey ? 'chip is-active' : 'chip'}${isAreaNew(slug, t.slug) ? ' nf-tabbed' : ''}`}
                href={`#${areaLink(t)}`}
                onClick={(e) => {
                  setActiveKey(t.slug)
                  scrollToTopic(e, t.slug)
                  showLink(areaLink(t))
                }}
              >
                {isAreaNew(slug, t.slug) && <NewFlag variant="chip" />}
                {topicLabel(tr, t.slug, t.name)}
              </a>
            ))}
            {reviewsTopic && (
              <a
                className={`${activeKey === reviewsTopic.slug ? 'chip is-active' : 'chip'}${isAreaNew(slug, reviewsTopic.slug) ? ' nf-tabbed' : ''}`}
                href={`#${areaLink(reviewsTopic)}`}
                onClick={(e) => {
                  setActiveKey(reviewsTopic.slug)
                  scrollToTopic(e, reviewsTopic.slug)
                  showLink(areaLink(reviewsTopic))
                }}
              >
                {isAreaNew(slug, reviewsTopic.slug) && <NewFlag variant="chip" />}
                <TopicGlyph slug={reviewsTopic.slug} size={10} />
                {topicLabel(tr, reviewsTopic.slug, reviewsTopic.name)}
              </a>
            )}
          </div>
          {/* Episodes that feature this school but map to no research area
              (Summer Camp, the Season 1 finale). Returns null for a school with
              none, so the line omits itself. */}
          <PodcastDeepDive variant="page" school={slug} schoolName={school.name} />
        </div>
      </header>

      <div className="dossier-layout">
        <aside className="dossier-nav">
          {brand.welcomeVideoUrl && (
            <a
              className={
                activeKey === 'welcome'
                  ? 'dossier-nav-welcome is-active'
                  : 'dossier-nav-welcome'
              }
              href="#welcome"
              onClick={(e) => { setActiveKey('welcome'); scrollToId(e, 'welcome'); showLink(null) }}
            >
              <PlayIcon size={13} />
              {tr('school.welcomeVideo')}
            </a>
          )}
          {/* School at a Glance joins the top group, styled like Welcome Video
              and Latest News, with no DEV document count (those two carry none;
              the header total still counts its documents). */}
          {glanceTopic && (
            <a
              className={
                activeKey === glanceTopic.slug
                  ? 'dossier-nav-welcome is-active'
                  : 'dossier-nav-welcome'
              }
              href={`#${areaLink(glanceTopic)}`}
              onClick={(e) => {
                setActiveKey(glanceTopic.slug)
                scrollToTopic(e, glanceTopic.slug)
                showLink(areaLink(glanceTopic))
              }}
            >
              <TopicGlyph slug={glanceTopic.slug} size={13} />
              {topicLabel(tr, glanceTopic.slug, glanceTopic.name)}
              {isAreaNew(slug, glanceTopic.slug) && <NewFlag variant="tag" />}
            </a>
          )}
          {newsSource && (
            <a
              className={
                activeKey === 'news' ? 'dossier-nav-welcome is-active' : 'dossier-nav-welcome'
              }
              href="#news"
              onClick={(e) => { setActiveKey('news'); scrollToId(e, 'news'); showLink(null) }}
            >
              <NewspaperIcon size={13} />
              {tr('news.tocLabel')}
            </a>
          )}
          <div className="dossier-nav-label">{tr('school.researchAreas')}</div>
          {researchTopics.map((t) => (
            <a
              key={t.slug}
              className={t.slug === activeKey ? 'is-active' : undefined}
              href={`#${areaLink(t)}`}
              onClick={(e) => {
                setActiveKey(t.slug)
                scrollToTopic(e, t.slug)
                showLink(areaLink(t))
              }}
            >
              {topicLabel(tr, t.slug, t.name)}
              {isAreaNew(slug, t.slug) && <NewFlag variant="tag" />}
              {/* Local-testing-only research-coverage signal: how many source
                  documents were distilled into this area. It is an internal
                  corpus statistic, not information about the school — a reader
                  learns nothing from it and is invited into the wrong
                  comparison — so it NEVER ships to the production site.
                  `import.meta.env.DEV` is true only under the `vite` dev server
                  and false in every `vite build`, including the pre-render pass
                  (which drives the built dist/). Do not remove the DEV guard,
                  and do not delete the `.dossier-nav .count` CSS or the
                  `researchDocCount` import — both are still live in dev. It
                  skips Read Reviews' link file, so these counts add up to the
                  header's total; `docCount` (manifest.ts) still decides which
                  areas render at all. */}
              {import.meta.env.DEV && (
                <span className="count">{String(researchDocCount(t.slug, slug)).padStart(2, '0')}</span>
              )}
            </a>
          ))}
          {/* Below the line: listed, but not a research area (no DEV count either). */}
          {reviewsTopic && (
            <div className="dossier-nav-after">
              <a
                className={
                  activeKey === reviewsTopic.slug
                    ? 'dossier-nav-welcome is-active'
                    : 'dossier-nav-welcome'
                }
                href={`#${areaLink(reviewsTopic)}`}
                onClick={(e) => {
                  setActiveKey(reviewsTopic.slug)
                  scrollToTopic(e, reviewsTopic.slug)
                  showLink(areaLink(reviewsTopic))
                }}
              >
                <TopicGlyph slug={reviewsTopic.slug} size={13} />
                {topicLabel(tr, reviewsTopic.slug, reviewsTopic.name)}
                {isAreaNew(slug, reviewsTopic.slug) && <NewFlag variant="tag" />}
              </a>
            </div>
          )}
          <p className="dossier-nav-hint">
            {tr('school.navHint')}
          </p>
        </aside>

        <main className="dossier-main" ref={mainRef}>
          {/* Local-testing-only print affordance: open (or close) every research
              card in one click so the page is ready to print during a print-out
              pass on the dev server. `import.meta.env.DEV` is true only under the
              `vite` dev server and false in every `vite build`, so this button
              NEVER ships to the production site — it is a testing tool, not a
              reader feature. (It is also `no-print`, so it never appears in the
              printed output.) Do not remove the DEV guard. */}
          {import.meta.env.DEV && (
            <div className="expand-all-bar no-print">
              <button
                type="button"
                className="btn ghost small expand-all-btn"
                onClick={() => setAllDetails(!allOpen)}
              >
                <ExpandAllIcon up={allOpen} />
                {allOpen ? tr('school.collapseAll') : tr('school.expandAll')}
              </button>
            </div>
          )}
          {brand.welcomeVideoUrl && (
            <WelcomeVideo name={school.name} url={brand.welcomeVideoUrl} />
          )}
          {/* The one research area above the news (user, 2026-12-14). */}
          {glanceTopic && renderTopic(glanceTopic)}
          {newsSource && <LatestNews slug={slug} source={newsSource} />}
          {researchTopics.map(renderTopic)}
          {reviewsTopic && renderTopic(reviewsTopic)}
        </main>
      </div>

      {/* Lateral crawl paths. Before this, no school page linked to any other:
          all eleven sat at equal depth off the home page, so a crawler (and a
          reader) had no way to move sideways. Each entry is a REAL href, which
          is the part that matters for indexing — the onClick just keeps in-app
          navigation client-side, exactly as the Compare link above does.

          Rendered from the manifest and filtered to drop the current school, so
          adding a school extends every other school's row automatically.

          The badge carries the LINKED school's brand color (SchoolBadge reads
          brandOf(slug) itself), not this page's --brand.

          DELIBERATELY reads the FULL roster (`allSchools`), not
          `comparableSchools`. This row is navigation, not a Compare surface: a
          PreK-8 school is excluded from Compare but must still be reachable
          here, or its dossier would be unlinked from every other school's page.
          Do not "fix" this to match the Compare filtering above. */}
      <section className="more-schools" aria-labelledby="more-schools-heading">
        <h2 id="more-schools-heading" className="more-schools-heading">
          {tr('school.moreSchools')}
        </h2>
        <div className="more-schools-grid">
          {allSchools
            .filter((s) => s.slug !== slug)
            .map((s) => (
              <a
                key={s.slug}
                className="more-schools-card"
                // The card's own brand tint. Set here rather than inherited,
                // because the page root's --brand is the CURRENT school's
                // color — hovering a card would otherwise tint it with the
                // wrong school. SchoolBadge sets --brand on the badge itself.
                style={{ ['--sbrand' as string]: brandOf(s.slug).color }}
                href={toSchool(s.slug)}
                onClick={(e) => { e.preventDefault(); navigate(toSchool(s.slug)) }}
              >
                <SchoolBadge slug={s.slug} name={s.name} size={40} />
                <span className="more-schools-text">
                  <span className="more-schools-name">{s.name}</span>
                  <span className="more-schools-city">
                    {tr('school.cityState', { city: brandOf(s.slug).city })}
                  </span>
                </span>
              </a>
            ))}
        </div>
      </section>
    </div>
  )
}
