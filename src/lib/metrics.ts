// Metric normalization.
//
// The raw subtopic strings in schools.json drift across schools ("Theater" vs
// "Theatre", "Win-Loss Records" vs "WinLoss Records", "Coaches Pedigree and
// Continuity" vs "Coaches, Pedigree and Continuity", sport-specific "National
// Football/Basketball/Swimming Profile"). If we compared on the raw strings, schools
// would show false N/A gaps just from naming. So we canonicalize each subtopic to a
// stable metric { key, label } per topic before building any comparison.
//
// Rules are ordered — first match wins — so put specific patterns before generic ones.
// A subtopic that matches no rule becomes its own metric (slugified). Returning null
// hides a subtopic from the parent-facing UI (internal artifacts like NotebookLM
// prompts and the aggregate "Sources referenced" section).

export type Metric = { key: string; label: string }
type Rule = { match: RegExp; key: string; label: string }

// Hidden everywhere (both the metrics axis and the detail sections).
//
// The governance/student-leadership subtopics are dropped by request: the
// "Governance & Student Leadership" card is removed from every school's Student
// Clubs page. These anchored patterns match only the student-clubs subtopics that
// used to feed that card (verified not to collide with any other topic), including
// the ones that fuse governance with service or student media.
const HIDE = [
  /notebooklm/i,
  /^sources? referenced/i,
  /^governance\b/i,
  /^leadership,?\s+governance/i,
  /^service,?\s+leadership/i,
]

const RULES: Record<string, Rule[]> = {
  // Admissions renders as ONE structured card driven by
  // data/admissionsPrograms.ts (the Grade-by-Grade Application Guide), not by
  // the ingested prose — the same full substitution as Summer Programs. The
  // research file is one long document per school whose headings the content
  // builder slices into many subtopics ("Grade-by-Grade Application Plans",
  // "Key findings", "Cross-band comparison", …). This single catch-all folds
  // every one of those slices onto one key so none can slugify into an orphan
  // prose card; the whole topic is rendered by the structured card, so there is
  // nothing a second key could usefully separate.
  admissions: [
    {
      match: /.*/,
      key: 'redesign-research',
      label: 'Admissions Research Dossier (2026)',
    },
  ],
  // Course Offerings renders as per-division cards driven by
  // data/courseOfferings.ts, not by the ingested prose. Every research file for
  // the topic folds onto ONE key so SchoolDetail can swap in the division
  // cards; without a rules array the subtopic would slugify into an orphan
  // prose section. Most schools publish a single "… - Curriculum Guide.md";
  // Covenant Day publishes one file per division ("Lower School Curriculum",
  // "Middle School Curriculum", "High School Course and Elective Offerings"),
  // so the pattern matches a bare "curriculum" / "course…offerings" too.
  'course-offerings': [
    {
      // "Course Selection Catalog" / "Course Selection Guide" is Hickory Grove's
      // own name for its catalog; it must fold onto the same key as everyone
      // else's "Curriculum Guide" rather than slugifying into its own card.
      // Trinity Episcopal splits its research by division ("Middle School
      // Curriculum", "Lower School and Technology"). The first already matches
      // on "curriculum"; the second must fold onto the same key rather than
      // slugifying into a "Lower School And Technology" card this school alone
      // would have. Its technology material (1:1 iPads K-1, Chromebooks 2-8,
      // the IDEA STEM Lab) is course-offerings content, not a separate area.
      match: /curriculum|course.*offerings|course offerings|course selection|program of stud|lower school and technology|department course counts/i,
      key: 'curriculum',
      label: 'Course Offerings',
    },
  ],
  'after-school': [
    // After School renders as four consolidated cards driven by
    // data/afterSchool.ts, not by the ingested prose (same arrangement as
    // Sports, The Arts and College Support below). The 2026 redesign research
    // file is one long document per school whose headings the content builder
    // slices into many subtopics ("Card — The Coverage Map", "Card — The Cost
    // Planner", "Sources & Where to Verify", …). This leading rule folds every
    // one of those slices onto a single key so they cannot slugify into orphan
    // prose cards. It must stay FIRST: those headings also contain words like
    // "enrichment" and "cost" that the later rules would otherwise match.
    {
      match: /^card —|^card --|redesign research 2026|program hours and rates|enrichment classes fall|^provenance$|^sources( &| and)? where to verify$|^sources$/i,
      key: 'redesign-research',
      label: 'After School Research Dossier (2026)',
    },
    { match: /program overview/i, key: 'overview', label: 'Program Overview' },
    { match: /program details/i, key: 'details', label: 'Program Details' },
    { match: /enrichment|swim|youth athletics/i, key: 'enrichment', label: 'Enrichment & Activities' },
    { match: /extended (day|care)|clubhouse|hawks club|talons|after ?care/i, key: 'aftercare', label: 'Extended Day / Aftercare' },
    // Pricing notes fold into the same card as the deep-research report so the cost
    // matrix appears inside "In-Depth Report".
    { match: /pricing|cost/i, key: 'in-depth-report', label: 'In-Depth Report' },
    { match: /deep research/i, key: 'in-depth-report', label: 'In-Depth Report' },
  ],
  // International Travel renders as seven structured cards driven by
  // data/internationalTravel.ts, not by the ingested prose — the same full
  // substitution as Admissions and Summer Programs. Every slice of the research
  // folds onto one key so none can slugify into an orphan prose card.
  'international-travel': [
    {
      match: /.*/,
      key: 'redesign-research',
      label: 'Global Exposure Research Dossier (2026)',
    },
  ],
  // Learning Support renders as six structured cards driven by
  // data/learningSupport.ts — the same full substitution as International
  // Travel. Every slice of the research folds onto one key.
  'learning-support': [
    {
      match: /.*/,
      key: 'redesign-research',
      label: 'Learning Support Research (2026)',
    },
  ],
  // Faith & Spiritual Life renders as ten structured cards driven by
  // data/faithLife.ts (plan `faithlife`, 2026-11-26) — the same full
  // substitution as Learning Support. Every slice of the research folds onto
  // one key.
  'faith-spiritual-life': [
    {
      match: /.*/,
      key: 'redesign-research',
      label: 'Faith & Spiritual Life Research (2026)',
    },
  ],
  // School at a Glance renders as seven structured cards driven by
  // data/schoolGlance.ts (plan `addschoolglanceccd`, 2026-12-14) — the same full
  // substitution as Faith & Spiritual Life. Every slice of the research folds
  // onto one key.
  'school-at-a-glance': [
    {
      match: /.*/,
      key: 'redesign-research',
      label: 'School at a Glance Research (2026)',
    },
  ],
  // Transportation & Carpool renders as six structured cards driven by
  // data/transportation.ts (plan `transportccd`, 2026-12-23) — the same full
  // substitution as School at a Glance. Every slice of the research folds onto
  // one key.
  transportation: [
    {
      match: /.*/,
      key: 'redesign-research',
      label: 'Transportation & Carpool Research (2026)',
    },
  ],
  // Read Reviews renders as link boxes driven by data/reviewSites.ts, never as
  // prose cards (plan `readreviews`, 2026-11-25) — the same full substitution
  // as Learning Support. Every slice of the research folds onto one key.
  'read-reviews': [{ match: /.*/, key: 'review-sites', label: 'Review Sites' }],
  'summer-programs': [
    // Summer Programs renders as two consolidated cards driven by
    // data/summerPrograms.ts, not by the ingested prose (the same full
    // substitution as Sports, The Arts, College Support and After School). The
    // research file is one long document per school whose headings the content
    // builder slices into many subtopics ("Camp Catalog", "Rates & Add-ons",
    // "Season & Facilities", …). This single rule folds every one of those
    // slices onto one key so they cannot slugify into orphan prose cards — the
    // whole topic is rendered by the structured cards, so there is nothing a
    // second key could usefully separate.
    {
      match: /.*/,
      key: 'redesign-research',
      label: 'Summer Programs Research Dossier (2026)',
    },
  ],
  // The deep-dive report is rendered by a dedicated component keyed to
  // 'in-depth-report' (see pages/SchoolDetail.tsx), so it must land on that key.
  // The tuition-history provenance file arrives as one section per markdown
  // heading; those all fold into a single card rather than becoming seven.
  'financial-aid-tuition': [
    { match: /deep dive report|deep research|schedule and aid programs/i, key: 'in-depth-report', label: 'In-Depth Report' },
    // Trinity Episcopal's research is split across four files rather than one
    // deep-dive. They fold onto the two existing keys instead of standing up
    // four new cards: this area is meant to render the In-Depth Report plus at
    // most one or two genuinely additive cards (see the Financial Aid card-shape
    // rule in the ingest skill — Charlotte Catholic once shipped NINE here,
    // including a bare "Source URLs" ref-table).
    //
    // "Financial Support" is the aid engine and "School Profile" is the
    // first-party figure sheet behind it, so both belong to the report. "Tuition
    // and Fees" carries a four-year tuition history recovered from archived
    // snapshots, which is exactly what tuition-history already is. "Form 990"
    // rides with the report as sourcing rather than becoming a card of its own —
    // a 14-year IRS series is evidence for the aid numbers, not a parent-facing
    // headline.
    {
      match: /^financial support$|^form 990$|^school profile/i,
      key: 'in-depth-report',
      label: 'In-Depth Report',
    },
    { match: /^tuition and fees$/i, key: 'in-depth-report', label: 'In-Depth Report' },
    // Evidence records behind the hand-authored report, added by plan consistency3
    // (2026-11-22): Providence Day's 2026-27 bus fare table and Charlotte Latin's
    // two financial aid documents. They feed figures already on the report card,
    // so they fold onto its key rather than standing up cards of their own.
    {
      // Providence Day's "Tuition and Endowment Pages 2026-12" (plan pdrevamp) is the
      // same kind of evidence record: every section sits under ## Method.
      match: /^transportation \d{4}-\d{2}$|^scholarships and aid faq$|^tuition and endowment pages/i,
      key: 'in-depth-report',
      label: 'In-Depth Report',
    },
    // Trinity's four research files are committed MARKDOWN, not the gitignored
    // PDF every other school's deep-dive arrives as — so the content builder
    // slices them at every `## ` heading and each slice became its own card
    // (16 of them, including three "Source URLs" ref-tables and two "Verbatim
    // text" dumps). Charlotte Latin and Providence Day ship ONE section here
    // because their PDF cannot be sliced; this rule reproduces that shape for a
    // school whose research is committed as text.
    //
    // Every heading below is evidence BEHIND the report — the aid series, the
    // 990 filings, the profile figure sheets, the per-grade cost table — and the
    // report itself is hand-authored in data/financialAidReports.ts, so folding
    // them onto its key renders the designed card and nothing else. The research
    // stays committed and readable in source-material/ either way.
    //
    // Keep this LAST: it is deliberately broad, so a genuinely new card in this
    // area must be given its own rule above rather than silently folding in.
    {
      match:
        /^source urls$|^the headline figures|^a three-point aid series|^how to apply$|^a separate funding route|^⛔ confirmed absent$|^fourteen years of filings|^head of school compensation$|^how this corroborates|^⚠️|^verbatim text|^year-over-year comparison$|^school profile — per-grade/i,
      key: 'in-depth-report',
      label: 'In-Depth Report',
    },
    {
      match: /tuition history|provenance|source snapshots|tuition by (band|division)|year-over-year|reduced-day|captured in the same snapshots|published \d+(\.\d+)?% increase/i,
      key: 'tuition-history',
      label: 'Tuition History & Sources',
    },
  ],
  'college-support': [
    // College Support renders as six consolidated cards driven by
    // data/collegeSupport.ts, not by the ingested prose (same arrangement as
    // Sports above). The 2026 redesign research file is one long document per
    // school whose headings the content builder slices into many subtopics
    // ("Card — The Transcript Colleges See", "Card — Where Graduates Go", …).
    // This leading rule folds every one of those slices onto a single key so
    // they cannot slugify into orphan prose cards. It must stay FIRST: those
    // headings also contain words like "counseling engine" and "outcomes" that
    // the later rules would otherwise match.
    {
      // "College Decisions <year> and Guidance Page" (Providence Day, plan pdrevamp)
      // is research behind the structured cards, folded here like the dossier.
      match: /^card —|^card --|redesign research 2026|^provenance$|^sources$|^college decisions \d{4}/i,
      key: 'redesign-research',
      label: 'College Support Research Dossier (2026)',
    },
    { match: /academic case/i, key: 'academic-case', label: 'Academic Case' },
    { match: /application support/i, key: 'application-support', label: 'Application Support' },
    { match: /counseling engine/i, key: 'counseling-engine', label: 'Counseling Engine' },
    { match: /fit and/i, key: 'fit-rank', label: 'Fit & Rank' },
    { match: /institutional leverage/i, key: 'institutional-leverage', label: 'Institutional Leverage' },
    // The acceptance-window research (four schools, 2026-08-04) asked whether the
    // published acceptance list could be re-windowed to a 2023 floor. The answer
    // was NO for each — the schools do not publish a per-class breakdown — so the
    // files are a negative finding kept for provenance, not new card material.
    // They belong to the same question "Where Graduates Go" answers, hence
    // `outcomes`. Without this they slugify into an orphan metric per school.
    { match: /acceptances? window|acceptance-window/i, key: 'outcomes', label: 'Placement Outcomes' },
    // Hickory Grove's college research rides on the school-profile PDF (acceptance
    // list, SAT/ACT/AP, grading) — the "Where Graduates Go" material — so its
    // "… - College Support - School Profile" file folds onto `outcomes` rather
    // than slugifying into an orphan "School Profile" card.
    { match: /school profile/i, key: 'outcomes', label: 'Placement Outcomes' },
    // The UNC System admissions scrape (all 11 schools, 2026-08-19) is the
    // provenance record behind the `ncAdmissions` structured card — full
    // per-term Applied/Admitted/Enrolled counts per campus. The card renders
    // from data/collegeSupport.ts, so this prose must NOT become a card of its
    // own; it answers the same "where do graduates go" question, hence
    // `outcomes`. Without this it slugifies into an orphan metric per school.
    { match: /unc system admissions/i, key: 'outcomes', label: 'Placement Outcomes' },
    { match: /outcomes/i, key: 'outcomes', label: 'Placement Outcomes' },
    { match: /standing out/i, key: 'standing-out', label: 'Standing Out' },
    { match: /deep research/i, key: 'in-depth-report', label: 'In-Depth Report' },
  ],
  // High School Placement — the College Support analogue for a PreK-8 school,
  // whose graduates apply to HIGH SCHOOL rather than college. Renders as four
  // consolidated cards driven by data/highSchoolPlacement.ts, not by the
  // ingested prose, exactly as College Support above does.
  //
  // The keys here mirror the four structured card keys (outcomes, placement,
  // destinations, verdict) so a research heading folds onto the card that
  // already answers it rather than slugifying into an orphan prose card beside
  // it. The leading rule must stay FIRST for the same reason it does in
  // College Support: a "Card — …" slice heading also contains words like
  // "placement" and "destinations" that the later rules would match.
  'high-school-placement': [
    {
      match: /^card —|^card --|redesign research 2026|^provenance$|^sources$/i,
      key: 'redesign-research',
      label: 'High School Placement Research Dossier (2026)',
    },
    { match: /where graduates go|placement outcomes|acceptance rate/i, key: 'outcomes', label: 'Placement Outcomes' },
    { match: /placement program|high school fair|placement team|interview/i, key: 'placement', label: 'The Placement Program' },
    { match: /where they land|destinations|matriculation list|high schools attended/i, key: 'destinations', label: 'Destinations' },
    { match: /verdict|visit checklist/i, key: 'verdict', label: 'Verdict & Visit Checklist' },
    { match: /deep research/i, key: 'in-depth-report', label: 'In-Depth Report' },
  ],
  sports: [
    // Sports renders as eight consolidated cards driven by data/sportsProgram.ts,
    // not by the ingested prose (same arrangement as Course Offerings above). The
    // 2026 redesign research file is one long document per school, so the content
    // builder slices its markdown headings into many subtopics ("3. College
    // Pipeline — 48 commits…", "GAPS / UNCONFIRMED", …). This leading rule folds
    // every one of those slices onto a single key so they cannot slugify into
    // orphan prose cards. It must stay FIRST: the slice headings also contain
    // words like "coaching" and "facilities" that later rules would match.
    {
      match: /redesign research|wells fargo cup|program and championship ledger|^\d\.\s|^corrections to|^gaps ?\/|^sources$|^class(es)? of \d{4}|^division i total|^power 4 commitments/i,
      key: 'redesign-research',
      label: 'Sports Research Dossier (2026)',
    },
    // A "… - Sports - School Profile <years>" file transcribes the athletics block of
    // a school's own profile PDF (varsity team count, title list) and records its
    // check against the NCISAA archive. It is provenance for the Sports Offered and
    // record cards, not a card of its own, so it folds onto the research dossier.
    { match: /school profile/i, key: 'redesign-research', label: 'Sports Research Dossier (2026)' },
    // "… - Sports - Athletics Recap <years>" transcribes the school's own season-review
    // publication (collegiate athletes, all-state list, milestones). Provenance for the
    // pipeline card, not a card of its own.
    { match: /athletics recap/i, key: 'redesign-research', label: 'Sports Research Dossier (2026)' },
    // "… - Sports - Varsity Roster Cross-Reference <year>" records how a school's
    // pipeline roster was rebuilt from its varsity rosters and what was found empty.
    // Provenance for the pipeline card, not a card of its own.
    { match: /roster cross-reference/i, key: 'redesign-research', label: 'Sports Research Dossier (2026)' },
    { match: /awards and honors/i, key: 'awards', label: 'Awards & Honors' },
    { match: /championships/i, key: 'championships', label: 'Championships' },
    { match: /coach/i, key: 'coaches', label: 'Coaches: Pedigree & Continuity' },
    // "College Commitments <years>" is the same material as the D1 matriculation
    // note; without this it slugified into its own orphan section on every school.
    { match: /d1|matriculation|college commitments/i, key: 'matriculation', label: 'D1 / Top-College Matriculation' },
    { match: /facilities/i, key: 'facilities', label: 'Facilities & Infrastructure' },
    { match: /nil/i, key: 'nil', label: 'NIL Landscape' },
    { match: /national.*profile|^national profile/i, key: 'national-profile', label: 'National Profile' },
    { match: /power 4/i, key: 'power-4', label: 'Power 4 Offers' },
    { match: /professional athletes/i, key: 'pros', label: 'Professional Athletes' },
    { match: /sports medicine/i, key: 'sports-medicine', label: 'Sports Medicine & Performance' },
    // "Team Levels (V/JV/MS)" is the per-sport source note behind the Sports
    // Offered card's depth chips — provenance for that card, not a card of its
    // own, so it folds onto sports-offered rather than slugifying into an
    // orphan metric.
    { match: /team levels/i, key: 'sports-offered', label: 'Sports Offered' },
    { match: /sports offered/i, key: 'sports-offered', label: 'Sports Offered' },
    { match: /top 100|recruiting/i, key: 'recruiting', label: 'Top-100 Recruiting Rankings' },
    { match: /win.?loss/i, key: 'win-loss', label: 'Win–Loss Records' },
  ],
  'student-clubs': [
    // The Clubs Redesign deep-research notes are structured as "1a … 1c" sections,
    // so the ingest lifts each heading into its own subtopic. Fold them onto the
    // existing metric keys FIRST — an unmapped "1a. Affinity & Identity Groups"
    // would slugify into a metric of its own, i.e. a new card. These must stay
    // ahead of the generic patterns below, since the first match wins. (Same
    // arrangement, and the same reason, as the-arts' "1a … 1e" rules.)
    { match: /^\W*1a\b/i, key: 'affinity', label: 'Affinity & Identity Groups' },
    { match: /^\W*1b\b/i, key: 'service', label: 'Service & Civic Engagement' },
    { match: /^\W*1c\b/i, key: 'honor-societies', label: 'Honor Societies' },
    // The research notes' own provenance/confidence header and cross-cutting
    // context — sourcing metadata rather than a finding, so it rides along with
    // the catalog card instead of becoming one. The filename-derived subtopic
    // ("… - Clubs Redesign Deep Research") folds here too: the file's actual
    // findings are rendered by the structured 1a/1b/1c cards
    // (data/clubsProgram.ts), so letting it slugify would add a sixth card to
    // every school for material already on screen.
    { match: /^provenance$|confidence key|^cross-cutting|^technical notes|clubs redesign deep research|^deep research$|^ideas clubs and division pages/i, key: 'catalog', label: 'Club Catalog & Overview' },
    { match: /honor societ/i, key: 'honor-societies', label: 'Honor Societies' },
    { match: /affinity|identity|diversity|belonging|global awareness/i, key: 'affinity', label: 'Affinity & Identity Groups' },
    { match: /publication|student media|\bmedia\b/i, key: 'media', label: 'Publications & Media' },
    { match: /service|civic|outreach|community engagement/i, key: 'service', label: 'Service & Civic Engagement' },
    { match: /academic|competit/i, key: 'academic-clubs', label: 'Academic & Competitive Clubs' },
    { match: /lower (school|and middle)|middle school/i, key: 'lower-middle', label: 'Lower / Middle School Activities' },
    { match: /catalog|landscape|club.*overview|descriptions|clubs and activities/i, key: 'catalog', label: 'Club Catalog & Overview' },
    { match: /signature|tradition|thematic|participation|popularity|special interest|recreational|afar|archaeology/i, key: 'signature', label: 'Signature Programs & Traditions' },
  ],
  'the-arts': [
    // The Arts Redesign deep-research notes are structured as "1a … 1e" sections,
    // so the ingest lifts each heading into its own subtopic. Fold them onto the
    // existing metric keys FIRST — an unmapped "1a. Arts Ladder" would slugify
    // into a metric of its own, i.e. a new card. These must stay ahead of the
    // generic patterns below, since the first match wins.
    { match: /^\W*1a\b|arts ladder/i, key: 'overview', label: 'Program Overview' },
    { match: /^\W*1b\b/i, key: 'theatre', label: 'Theatre & Drama' },
    { match: /^\W*1c\b/i, key: 'music', label: 'Music' },
    { match: /^\W*1d\b|studio to gallery/i, key: 'visual-arts', label: 'Visual Arts' },
    { match: /^\W*1e\b|verdict/i, key: 'in-depth-report', label: 'In-Depth Report' },
    // The research notes' own provenance/confidence header — sourcing metadata,
    // not a research finding, so it rides along with the report rather than
    // becoming a card. A claim-verification record (Davidson Day's Blumey check)
    // is the same kind of sourcing apparatus.
    // Providence Day's "2026-27 Season and Awards Page" (plan pdrevamp) is a
    // page re-read behind the structured cards, the same kind of record.
    { match: /^provenance$|confidence key|blumey verification|season and awards page/i, key: 'in-depth-report', label: 'In-Depth Report' },
    { match: /awards and recognition|recognition and exhibitions/i, key: 'awards', label: 'Awards & Recognition' },
    { match: /program overview/i, key: 'overview', label: 'Program Overview' },
    { match: /visual arts/i, key: 'visual-arts', label: 'Visual Arts' },
    { match: /performing arts/i, key: 'performing-arts', label: 'Performing Arts' },
    { match: /music/i, key: 'music', label: 'Music' },
    { match: /theat|drama/i, key: 'theatre', label: 'Theatre & Drama' },
    { match: /digital arts/i, key: 'digital-arts', label: 'Digital Arts' },
    { match: /course offerings/i, key: 'courses', label: 'Course Offerings' },
    { match: /facilities/i, key: 'facilities', label: 'Facilities' },
    { match: /deep research/i, key: 'in-depth-report', label: 'In-Depth Report' },
  ],
}

// Explicit order for the topic section headers themselves (the "After School",
// "Sports"… bands on a school page and the topic list on Home). Topic slugs not
// listed fall to the end in manifest order (alphabetical). Edit this to reorder the
// top-level sections without touching source-material folder names.
const TOPIC_ORDER: string[] = [
  // First (plan `addschoolglanceccd`, user 2026-12-14): School at a Glance sits
  // after the Welcome Video and before Latest News, the one research area above
  // the news, and it heads the top group of both tables of contents. Putting it
  // first here keeps `covered` in page order.
  'school-at-a-glance',
  'admissions',
  'course-offerings',
  // Placed directly after Course Offerings at the user's request (2026-10-11).
  // Displayed as "Global Exposure" (renamed 2026-10-11); the slug is unchanged.
  'international-travel',
  // Added 2026-10-20 from the Learning Support design handoff. The handoff set
  // no position; it sits with the academic areas, after Global Exposure.
  'learning-support',
  // Added 2026-11-26 (plan `faithlife`): with the areas that describe daily
  // school life, after Learning Support. Only faith-based schools hold it.
  'faith-spiritual-life',
  'student-clubs',
  'the-arts',
  'sports',
  'college-support',
  // Immediately after College Support, because it IS College Support's slot for
  // a school that has no high school. The two are mutually exclusive in
  // practice — a PreK-8 school has no college-support research and a K-12
  // school has no high-school-placement research — so a reader of either
  // dossier sees one area in this position, and the reading order is the same
  // on every page: what happens after this school, then what happens after
  // hours, then what happens over the summer.
  'high-school-placement',
  'after-school',
  // Added 2026-12-23 (plan `transportccd`): directly after After School, which
  // answers the other half of the same question, how the school day ends.
  'transportation',
  'summer-programs'
]

// Topics that sort after EVERY other, including the unlisted ones that fall to
// the end above (Financial Aid & Tuition is one). Read Reviews is the last area
// on the page at the user's request (plan `readreviews`, 2026-11-25): links out
// to independent review sites, no research prose.
const TOPIC_LAST: string[] = ['read-reviews']

/**
 * The topic the Compare page opens on when the URL names none.
 *
 * Deliberately NOT `TOPIC_ORDER[0]`, which is where it used to come from. The
 * two orderings answer different questions: TOPIC_ORDER is the reading order of
 * a school dossier, where School at a Glance and then Admissions lead because
 * they are the first things a prospective parent needs; the Compare landing wants the topic with the most
 * to compare.
 *
 * Admissions used to have ONE research-coverage row and no Compare value rows
 * (the Compare deferral in .claude/plans/admissions.md), so opening there showed
 * a near-empty table and dropped the pre-rendered page under check:seo's byte
 * floor. Plan `admissionscompare` (2026-12-08) gave it nineteen rows, all
 * `compareOnly`, but this stays College Support: the default is the landing
 * table, and changing it would move the canonical `/compare/` URL. College Support
 * carries 8 value rows in src/data/metricValues.ts, more than any other topic
 * (Course Offerings, which this used to be, has 3), so it is the densest
 * landing table and clears that floor most comfortably.
 *
 * Compare.tsx ALSO leads its pill row with this slug, so the leftmost pill is
 * the one already active on arrival. That ordering is local to Compare.tsx and
 * deliberately not in TOPIC_ORDER above, which is the reading order of a school
 * dossier.
 *
 * Read by BOTH the app (Compare.tsx) and scripts/seo_routes.mjs, so the
 * canonical pre-rendered URL and the page a reader actually lands on cannot
 * drift apart — which is the whole reason seo_routes.mjs imports from here
 * rather than re-deriving the order.
 */
export const COMPARE_DEFAULT_TOPIC = 'college-support'

/**
 * The schools a Compare view opens on when the caller names none of its own.
 *
 * Two consumers, deliberately sharing one list so they cannot drift:
 *   - Compare.tsx, for a bare /compare/ with no ?schools= at all. Before this
 *     existed that URL rendered an empty table.
 *   - SchoolDetail.tsx, whose per-topic "compare on this topic" link opens with
 *     the school being read PLUS these six, so a reader lands on their own
 *     school beside a consistent peer set rather than all eleven columns.
 *
 * Applied by those components and deliberately NOT by the router: the canonical
 * URL in src/lib/head.ts is built from route.schools, and check:seo asserts it
 * matches what scripts/seo_routes.mjs pre-rendered — which pins the INDEXED
 * compare URL to all eleven schools. If the router injected these six into
 * route.schools, a bare /compare/ would declare a six-school canonical while the
 * sitemap advertised an eleven-school one, and the build would fail.
 *
 * An unknown slug here degrades to a missing column rather than a crash: both
 * consumers filter against the manifest.
 */
export const COMPARE_DEFAULT_SCHOOLS: string[] = [
  'cannon',
  'charlotte-christian',
  'charlotte-country-day',
  'charlotte-latin',
  'davidson-day',
  'providence-day'
]

/** Stable-sort topic slugs into the explicit TOPIC_ORDER; unlisted slugs keep order,
    and TOPIC_LAST slugs come after all of them. */
export function orderTopicSlugs(slugs: string[]): string[] {
  const rank = (s: string) => {
    const last = TOPIC_LAST.indexOf(s)
    if (last !== -1) return TOPIC_ORDER.length + 1 + last
    const i = TOPIC_ORDER.indexOf(s)
    return i === -1 ? TOPIC_ORDER.length : i
  }
  return slugs
    .map((s, i) => [s, i] as const)
    .sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1])
    .map(([s]) => s)
}

// Explicit page order for a topic's sub-sections. Keys not listed keep their document
// order after the listed ones; topics without an entry keep document order entirely.
const SECTION_ORDER: Record<string, string[]> = {
  'after-school': ['overview', 'details', 'enrichment', 'aftercare', 'in-depth-report'],
  // Student Clubs: the Club Catalog & Overview card leads the area — it is the
  // full index of every club, so a parent sees the whole roster before the
  // themed cards (user, 2026-11-07). On pages with a structured clubs entry,
  // SchoolDetail also renders it ahead of the 1a–1c cards.
  'student-clubs': [
    'catalog',
    'academic-clubs',
    'honor-societies',
    'signature',
    'media',
    'affinity',
    'service',
    'lower-middle',
  ],
  'the-arts': ['overview', 'awards', 'performing-arts', 'visual-arts', 'facilities', 'in-depth-report'],
}

/** Stable-sort metric keys into the topic's explicit page order, if it has one. */
export function orderMetricKeys(topicSlug: string, keys: string[]): string[] {
  const order = SECTION_ORDER[topicSlug]
  if (!order) return keys
  const rank = (k: string) => {
    const i = order.indexOf(k)
    return i === -1 ? order.length : i
  }
  return keys
    .map((k, i) => [k, i] as const)
    .sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1])
    .map(([k]) => k)
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Canonicalize a raw subtopic to a metric, or null if it should be hidden. */
export function normalizeMetric(topicSlug: string, subtopic: string): Metric | null {
  if (HIDE.some((re) => re.test(subtopic))) return null
  const rules = RULES[topicSlug] ?? []
  for (const rule of rules) {
    if (rule.match.test(subtopic)) return { key: rule.key, label: rule.label }
  }
  // Unknown topic or subtopic: stand up a metric from the raw label so new
  // source-material still renders (just without hand-tuned grouping).
  return { key: slugify(subtopic), label: subtopic }
}

/**
 * How a subtopic resolved — for tooling, not the UI.
 *
 * The fallthrough path in `normalizeMetric` is deliberately silent so new
 * source-material always renders, which also means an unmatched subtopic looks
 * identical to a matched one on screen. `scripts/check_metrics.mjs` uses this to
 * tell the two apart. It mirrors `normalizeMetric`'s branches exactly; keep the
 * two in step if that function's logic changes.
 */
export type MetricResolution =
  | { status: 'hidden' }
  | { status: 'matched'; metric: Metric }
  | { status: 'no-topic-rules'; metric: Metric }
  | { status: 'fellthrough'; metric: Metric }

export function resolveMetric(topicSlug: string, subtopic: string): MetricResolution {
  if (HIDE.some((re) => re.test(subtopic))) return { status: 'hidden' }
  const rules = RULES[topicSlug]
  for (const rule of rules ?? []) {
    if (rule.match.test(subtopic)) {
      return { status: 'matched', metric: { key: rule.key, label: rule.label } }
    }
  }
  const metric = { key: slugify(subtopic), label: subtopic }
  return { status: rules ? 'fellthrough' : 'no-topic-rules', metric }
}
