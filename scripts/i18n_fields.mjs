/**
 * Which fields in the structured research layer are translatable prose.
 *
 * Shared by i18n_extract.mjs and check_translations.mjs so the two can never
 * disagree about what "translatable" means — a field the extractor emits but
 * the checker ignores would drift silently, which is the exact failure mode
 * the hash stamping exists to prevent.
 *
 * The lists are keyed by LEAF KEY (the last path segment), not by full path.
 * `detail` means the same kind of thing in sportsPrograms and afterSchool, and
 * keying by leaf keeps this reviewable at ~40 lines instead of 365 full paths.
 * Where a leaf key is genuinely ambiguous it is resolved by full path in
 * PATH_OVERRIDES below.
 *
 * Classification rule: a field is PROSE if translating it helps a reader who
 * does not read English, and does not falsify the research. Proper nouns,
 * figures, codes and URLs are therefore NOT prose even though they are strings
 * — "Clemson" and "12–1" mean the same in every language, and re-typing them
 * per locale is how tuition and record data drifts between languages.
 */

/* --------------------------------------------------------------- prose -- */

/**
 * Translatable. Sentence- or phrase-level text written by the researcher.
 */
export const PROSE_KEYS = new Set([
  // Card lead text
  'headline', 'subhead', 'text', 'detail', 'footnote', 'note', 'caption',
  'desc', 'hint', 'summary', 'body',
  // Verdict cards — list-of-sentences shapes
  'checklist', 'ask', 'watchouts', 'strengths', 'holdsUp', 'items',
  // Named prose blocks (one per card, researcher-written analysis)
  'honestContext', 'whoRunsIt', 'wordsText', 'caveat', 'rankedRecruits',
  'boardNote', 'bucketsNote', 'worthKnowing', 'scholarshipsNote', 'funnelNote',
  'realityCheck', 'gpaNote', 'ladderNote', 'supportNote', 'basisNote',
  'rosterNote', 'meritNote', 'mechanicsNote', 'careNote', 'pathNote',
  // The NC admissions ledger's caveat: that a row is a JOINT figure of school ×
  // university, not either one's own admit rate, and that the dashboard covers
  // UNC-system campuses only. It is the sentence that stops the card being read
  // as a matriculation list, so it must reach a non-English reader.
  'methodNote',
  'venueNote', 'catalogIntro', 'leadership', 'broadcast', 'reach',
  'recognizes', 'feedsFrom', 'didNotWin',
  // Human-readable labels and captions
  'label', 'valueLabel', 'gradeLabel', 'panelLabel', 'flatLabel', 'title',
  // Course Offerings: the course one-liner, the collapsed-card teaser, and the
  // honest "school publishes subject areas, not named courses" note.
  'description', 'teaser', 'notPublished',
  // Financial Aid report. `questions` is the parent-facing checklist that is the
  // point of the last section; the note/caption/title fields carry every figure
  // caveat in the document.
  'questions', 'navTitle', 'bullets', 'figureCaption', 'figureNote', 'figureNote2',
  'componentsTitle', 'componentsAside', 'componentsNote', 'questionsNote',
  'questionsTitle',
  // Per-school transcript-card headings (collegeSupport) — set only where the
  // school's content diverges from the sections.* fallback (Covenant Day's
  // merit block is a five-year AP line, not a National Merit ledger), so they
  // are research findings that vary per school: prose.
  'meritTitle',
  // The state-title matrix heading, set where the columns are not the last N seasons.
  'matrixTitle',
  'depthTitle',
  'trustTitle',
  'kicker', 'verdict', 'result',
  // Tenure and record annotations read as phrases, not bare figures: "since 2002",
  // "long-tenured", "15+ years", "2 OF 3 YRS", "meet-scored", "stroke play",
  // "3rd at state". The numerals inside them are preserved by the translator; the
  // surrounding words are not English-invariant.
  'since', 'tag',
  // Venue metadata ("built 2012–13", "53,000 sq ft, 2001", "renamed 2025"),
  // timeline dates ("May 2023", "July 1, 2025") and season names are phrases with
  // figures embedded, not bare codes. The figures are preserved; the words move.
  'meta', 'date', 'season',
  // Found by scripts/i18n_audit_skips.mjs — each of these was skipped on the
  // strength of its field NAME while its values are phrases:
  //   dismissal    "dismissal 1:00"        (not a bare time)
  //   intensity    "Light touch", "Ramps up", "Senior-weighted"
  //   mechanics    "Applications", "Standardized testing", "Teacher recs"
  //   scholarships "$23M+ merit offers · Class of 2025", "West Point appointment"
  //   words        "catch up with friends", "safe & supervised"
  //   when         "Monthly", "Year-round", "Rotating"
  //   kind         "Play / One-Act", "Mainstage musicals"
  //                (in artsPrograms only — `*.flags[].kind` is an enum key and
  //                 is pinned false in PATH_OVERRIDES)
  'dismissal', 'intensity', 'mechanics', 'scholarships', 'words', 'when', 'kind',
  // Per-school section headings. CLAUDE.md's i18n standard splits headings by
  // the uniform test: one that is byte-identical across all six schools is
  // chrome and belongs in src/locales/*.json, while one that VARIES per school
  // ("Every acceptance, 2023–2026") is a research finding and stays here. These
  // are the varying kind, so they are prose and must be translated at this
  // layer — the standard explicitly warns against lifting them into a locale
  // file, which would pin the heading to English.
  'enrichmentTitle', 'seasonTitle', 'ledgerTitle', 'ladderTitle', 'mediaTitle',
  'footnoteTitle', 'timelineTitle', 'mechanicsTitle', 'collegesTitle',
  'wordsTitle', 'gpaTitle', 'rhythmTitle', 'catalogTitle', 'scheduleTitle',
  'scheduleNote', 'gpaHint', 'collegesTotal', 'periodsLabel',
  // Surfaced by Gaston Day (2026-08-18), the first school to override these
  // sub-headings. Each renders as `data.xTitle ?? t('sections.…')`, so the
  // uniform test above decides it: these NINE genuinely diverge from their
  // fallback and are research findings ("How the list scores against the
  // selectivity tiers" vs the generic "The selectivity buckets"), so they are
  // prose. Five siblings that were byte-identical to their fallback
  // (pathTitle, holdsUpTitle, adjacentTitle, and both checklistTitles) were
  // DELETED from the data rather than classified — a lifted heading pins that
  // heading to English in every locale.
  //
  // `askTitle` is BACK, and for the opposite reason to its 2026-08-18 deletion.
  // It was dropped then because the type declared it but no component read it.
  // It is now read by ArtsProgram's VerdictBody (2026-09-16) and Trinity gives
  // it a genuinely divergent value — "Visit Checklist" against the shared
  // "Ask on the tour" — so it passes the uniform test as a research finding and
  // belongs here. A school that does NOT override it must leave the field off,
  // exactly as before; a value byte-identical to the fallback is a lifted
  // heading and should be deleted rather than classified.
  'askTitle',
  // `adjacentTitle` is BACK on the same terms as `askTitle`, and it is the
  // second field to return after a 2026-08-18 deletion — so the test, not the
  // history, is what decides. Gaston Day's value was byte-identical to the
  // shared fallback, which makes it a LIFTED heading; Trinity Episcopal's is
  // "The Honor Code itself" against "Recognition that is not a society", which
  // is a different statement about a different thing and is a research finding.
  // `leadershipTitle` is new and diverges the same way: "Who runs it" against
  // "The leadership arm".
  //
  // The rule this pair illustrates: a field is not permanently disqualified by
  // one school having lifted it. Re-run the uniform test on the actual value —
  // identical to the fallback means delete it from the data, divergent means
  // classify it here.
  'adjacentTitle', 'leadershipTitle',
  'boardTitle', 'exhibitsTitle', 'strengthsTitle', 'watchoutsTitle',
  'reachTitle', 'bucketsTitle', 'scholarshipsTitle', 'supportTitle',
  'middleTitle',
  // Photo credits name a publisher and are half descriptive ("Photo: Providence
  // Day School athletics"); the leading noun reads as chrome in Spanish.
  'credit',
  // clubClusters.ts / clubCatalog.ts — the two Student Clubs cards that render
  // from their own hand-maintained modules rather than clubsPrograms/.
  'oneLiner', 'evidenceLabel', 'verdictHint', 'countNoun', 'short', 'full',
  // Summer Programs. `categoryLabel` is the visible chip beside a camp name
  // ("Traditional Day Camp", "STEM premium") — the DISPLAY half of the
  // token/label pair whose `category` token is skipped below. `intro` is the
  // sentence that says a catalog is a sample rather than the whole slate, which
  // is the one line a reader most needs in their own language.
  'categoryLabel', 'intro',
  // `dayLabel` and `weeks` are the "sentence wearing an identifier's clothes"
  // shape the rollout docs keep finding — a field that looks like a code because
  // MOST of its values are codes, holding a minority that are English phrases.
  //
  //   dayLabel  "Mon–Fri" and "M–F" are codes … but so are "4 days",
  //             "Two weeks" and "3-week run", which are not.
  //   weeks     "S1, S2, S6" is a code … but "Session 1", "Sessions 2, 5",
  //             "Weeks 1-6" and "June 8–26" carry English nouns and month names.
  //
  // Classifying either as a skip would ship those phrases as English into all
  // nine locales, inside a table cell — precisely where every previous leak of
  // this class hid. They are therefore prose, and the translator is instructed
  // to carry the session numerals and date figures through char-for-char.
  'dayLabel', 'weeks',
])

/**
 * `hours` is SKIPPED as a time literal, and that is right for 20 of the 24
 * values Summer Programs holds — `9am–4pm`, `8:30am - 3:30pm`. Four are not:
 *
 *   "9 a.m. - Noon"                      Charlotte Christian, ×many
 *   "9 a.m. - Noon & 1-4 p.m."
 *   "drop-off 8:45 am, pick-up 5:00 pm"  Country Day swim camp
 *   "drop-off 8:45 am, pick-up 12:45 pm"
 *
 * Those carry English WORDS — Noon, drop-off, pick-up — inside a field whose
 * name promises a bare clock reading, so they shipped English into every locale
 * from inside a table cell. Same shape as `ensembles`, `program` and `dismissal`
 * before them: a field correctly classified for the values it held when it was
 * classified, which later gained one that is prose.
 *
 * Rather than reclassify the whole field (which would send 20 pure clock
 * literals through translation and invite exactly the re-typing the figure rule
 * forbids), PATH_OVERRIDES below promotes only Summer's `hours` to prose, and
 * the translator is told to move the words while leaving every digit alone.
 */

/* ----------------------------------------------------------- not prose -- */

/**
 * Deliberately NOT translated, with the reason. Anything here is excluded from
 * extraction, so it never reaches model context and never appears in an
 * overlay. Keeping the reasons inline makes this list arguable in review rather
 * than mysterious.
 */
export const SKIP_KEYS = new Map([
  ['url', 'link target'],
  ['href', 'link target — an entry or grid-cell title links to the school own page'],
  ['sourceUrl', 'link target'],
  ['email', 'email address — a mailto target, copied char-for-char'],
  ['status', 'render code — priced / range / unpriced, mapped to a glyph'],
  ['icon', 'render code — info / clock / book, mapped to an SVG path'],
  ['topic', 'topic slug — routing key, never displayed'],
  ['delta', 'figure delta — "+$950", "+4.5%"'],
  ['src', 'asset path'],
  ['id', 'internal key'],
  ['name', 'proper noun — people, schools, colleges, sports, venues'],
  ['college', 'proper noun'],
  ['conf', 'athletic conference code (ACC, SEC)'],
  ['level', 'recruiting tier code (P4, D1); a non-acronym code renders through `cardLabels.level<Code>`'],
  ['levels', 'competition-level code (V, JV, MS)'],
  ['cls', 'class year — "\'26"'],
  ['cats', 'internal category code (lac75)'],
  ['sport', 'sport name — matched against English data elsewhere'],
  ['match', 'roster sport names a College Pipeline bar counts — matched against English data, never displayed'],
  ['derive', 'render code — all / d1 / p4, which roster count a funnel stage shows'],
  ['gender', 'render code — boys / girls / both, mapped to a locale key'],
  ['ratioOf', 'render code — faculty / instructor, who the Start Here wizard counts students per; mapped to a locale key'],
  ['serves', 'render code — tk, k, tk-k or grade5, the grades a tuition band covers — read by the Start Here wizard, never displayed'],
  ['onlyFor', 'render code — catholic-parish, whose price a tuition band is; read by the Start Here wizard, which words it from a locale key'],
  ['program', 'sport/program name'],
  ['record', 'win–loss figure — "12–1"'],
  ['value', 'numeric stat figure'],
  ['count', 'numeric figure'],
  ['fee', 'currency — localized at render by localizeMoneyText()'],
  ['price', 'currency — localized at render'],
  ['prices', 'currency — localized at render'],
  ['year', 'numeral'],
  ['grades', 'grade code (TK, K, 9–12)'],
  ['grade', 'grade code'],
  ['rankLabel', 'ranking code — "Liberal Rank #2"'],
  ['tier', 'proper noun — "Ivy League"'],
  ['show', 'proper noun — production title'],
  ['ensembles', 'proper noun — ensemble name'],
  ['role', 'job title — see PATH_OVERRIDES, translated where descriptive'],
  // A description mentioning "chrome" is a PROMISE that the UI translates this
  // field. check_chrome_keys.mjs verifies it — `day` was skipped on exactly this
  // claim for a whole stage while the key it named did not exist.
  ['day', 'weekday code (Mon) — rendered from a chrome key'],
  ['days', 'weekday codes (Mon, Tue) — a filter-match enum, each rendered from the same afterSchool.day_* chrome key as `day`'],
  ['time', 'time literal'],
  ['until', 'time literal'],
  ['hours', 'time literal'],
  ['dates', "ISO dates ('2027-06-01') — a Summer Schedule Builder session's camp days, formatted per locale at render (plan schedulebuilder)"],
  ['compactPrefixes', "proper-noun fragments of camp names ('IDEAS: ', \"CK's \") stripped for short labels — the names they match are never translated"],
  ['ageAsOf', "ISO date ('2027-08-01') — the date a school counts camper age on, formatted per locale at render (plan buildershape)"],
  ['included', "render code — 'fullDayOrHalves' / 'never' / 'bridgeCare' / 'onCampus', the Summer Schedule Builder's lunch rule (plans buildershape, charlottechristianschedulebuilder, charlottelatinschedulebuilder)"],
  // An After Care tier's `end` and a row's `priceAtVendor` are a number and a boolean, which the
  // extractor never takes; only this string id needs a skip (plan charlottelatinschedulebuilder).
  ['careBundleName', "proper noun — the school's own name for its combined care rate ('Super Care'), matched against its registration site; kept like a camp brand (plan charlottelatinschedulebuilder)"],
  ['completeCareWith', "render code — the After Care tier id ('after2') a Summer Schedule Builder combined care rate covers (plan charlottelatinschedulebuilder)"],
  ['registrationPer', "render code — 'family' / 'camper' / 'unstated', picks the print sheet's registration wording (plans buildershape, cannonschedulebuilder)"],
  ['afterDate', "ISO date ('2027-05-18') — the day a Summer Schedule Builder registration fee rises, formatted per locale at render (plan charlottechristianschedulebuilder)"],
  ['preKLabel', "render code — 'TK' / 'JK', picks the chrome key for grade -1 in the Summer Schedule Builder (plan charlottechristianschedulebuilder)"],
  ['division', 'division name — see PATH_OVERRIDES'],
  ['width', 'layout number'],
  ['shade', 'colour token'],
  ['startFrac', 'layout number'],
  ['endFrac', 'layout number'],
  ['flags', 'internal render flag'],
  ['show_', 'internal render flag'],
  ['source', 'citation label — see PATH_OVERRIDES'],
  ['sources', 'citation container'],
  ['path', 'career path — proper nouns joined by arrows'],
  ['sportBars', 'container'],
  ['honors', 'container'],
  ['values', 'score-table cell — figures and em-dashes'],
  ['gpa', 'numeral'],
  ['seasonLabels', "season code — \"'23–24\""],
  ['glyph', 'decorative character'],
  ['tagStyle', 'render style token'],
  ['gradeFilters', 'filter chip — chrome-owned, matched by value in the component'],
  ['dayFilters', 'filter chip — chrome-owned'],
  ['opponent', 'proper noun — school name'],
  ['basis', "billing-period code, mapped to a chrome key at render; also the Summer Schedule Builder's 'grade' / 'age' camper basis (plan buildershape)"],
  ['defaultRow', 'internal row id'],
  ['cat', 'internal category code (interest, comp, aff)'],
  ['key', 'internal object key'],
  ['evidence', 'internal evidence-tier code (verified, reported)'],
  // Summer Programs filter plumbing. `category` and `token` are MATCHED BY
  // VALUE in CampCatalogBody — a camp's `category` is compared against the
  // chip's `token`, and 'All' is the filter's sentinel. Translating either
  // breaks the comparison and the filter silently matches nothing, the same
  // failure `flags[].kind` had in Spanish. The visible half of each pair
  // (`categoryLabel`, and the chip's own `label`) IS translated.
  ['category', 'filter token — matched by value against categoryFilters[].token'],
  ['token', 'filter token — matched by value; "All" is the sentinel'],
  ['defaultTier', 'internal tier id — matched against tiers[].id'],
])

/**
 * Skips REVIEWED against their actual values (scripts/i18n_audit_skips.mjs) and
 * confirmed correct, even though the audit's heuristic flags them for containing
 * words. Listing them here is what lets the audit report clean, so a genuinely
 * new misclassification stands out instead of hiding in a wall of known noise.
 *
 *   basis, shade, tagStyle, defaultRow, cats  render tokens and internal ids
 *   src                                       asset paths
 *   fee, price                                currency — localizeMoneyText() owns
 *                                             these; re-typing is how amounts drift
 *   grades                                    "TK–4", "JK–6" — grade codes
 *   record                                    "12–1" — the figure the rule protects
 *   path                                      "PD → NC State → Panthers" — proper
 *                                             nouns joined by arrows
 *   show                                      production titles, kept English like
 *                                             every other work title in this corpus
 */
export const REVIEWED_SKIPS = new Set([
  'basis', 'cats', 'defaultRow', 'fee', 'gender', 'grades', 'path',
  'price', 'record', 'shade', 'show', 'src', 'tagStyle',
])

/**
 * Individual VALUES reviewed and confirmed correct, for fields that are mostly
 * proper nouns but hold a few entries the heuristic flags.
 *
 * Deliberately value-level, not field-level. Adding the whole field to
 * REVIEWED_SKIPS above would exempt it forever, including values added later —
 * which is exactly how "No jazz, a cappella, chamber or tiered band is
 * published" shipped as English inside `ensembles` to four locales. These two
 * are ensemble/course names carrying a lowercase descriptor, no different from
 * "AP Music Theory"; a real sentence appearing in this field must still fail.
 */
export const REVIEWED_SKIP_VALUES = new Set([
  'Grade 5 Music (choral)',
  'Piano class',
])

/**
 * Full-path decisions that override the leaf-key default, for keys whose
 * meaning genuinely differs by location.
 */
export const PATH_OVERRIDES = new Map([
  // `flags[].kind` is an ENUM KEY, not display text. The component looks it up
  // in a FLAG_LABEL map (`verify` → "TO VERIFY") whose wording is chrome and
  // lives in src/locales/*.json. Translating the key makes the lookup miss and
  // the chip render BLANK.
  //
  // The leaf `kind` is prose because artsPrograms uses it for season-slot
  // phrases ("Play / One-Act"). That reading is right for The Arts and wrong
  // here — the third instance of a leaf name that is correct for most of its
  // values and wrong for a few, after `value` and `tier`.
  //
  // Caught in Bangla, but it had already shipped in Spanish: 58 blank chips
  // across all six schools, on the one card where the qualifier IS the
  // parent-facing content. Coverage read 100% throughout — only a runtime
  // resolution test sees it.
  ['*.flags[].kind', false],

  // `pointSources[].season` is an enum (fall / winter / spring) that keys the
  // Cup card's outlines, while the leaf `season` is prose for season names.
  ['cup.pointSources[].season', false],

  // `cells[].result` on the state-title matrix is the same trap as `flags[].kind`:
  // an enum (STATE, RUNNER-UP, SEMIFINAL, NONE) that ResultCell compares by value,
  // then words from the `sports.*` catalog keys. The leaf `result` is prose for
  // The Arts' results column. Translated, every comparison missed, so all nine
  // locales drew each cell as a winner chip, a non-win included.
  ['record.rows[].cells[].result', false],
  // A win-% bar's period (plan consistency7): school-year season labels
  // ("2023–24") the component formats into a localized sentence through the
  // chrome keys sports.barPeriod*. They are figures, never translated text.
  ['record.bars[].period.from', false],
  ['record.bars[].period.to', false],
  ['record.bars[].period.skip[]', false],
  // Student Clubs `honors.firstColumn` is an enum ('program') the component
  // compares to pick a chrome key (tables.program); translated, the comparison
  // misses and the header falls back to "Society" (plan consistency7, TRI-W2).
  ['honors.firstColumn', false],

  // Citation labels are publisher + page name: "providenceday.org — Arts overview".
  // Half proper noun, half descriptive. Left English so a citation always matches
  // the page it points at — a translated citation label cannot be checked against
  // the source by a reader who follows the link.
  ['*.sources[].label', false],
  ['*.source.label', false],
  // Coaching roles ARE descriptive prose ("Cross Country / Track", "Director of
  // Athletics") and read as chrome to a Spanish parent.
  ['coaching.tenure[].role', true],
  ['counseling.roster[].role', true],
  // `value` is mixed by design: the stat strips carry bare figures ("27", "66")
  // that must never be re-typed, while the coaching and national cards use short
  // phrases ("24 yrs", "HOF", "5 straight", "#1 in NC"). Split by path rather
  // than blanket-classifying the leaf.
  ['coaching.featured[].stats[].value', true],
  ['national.stats[].value', true],
  // College Support splits the same way. `outcomes.stats[].value` is pure
  // figures ("249", "$14.7M", "8 of 8"), but the counseling and transcript
  // strips mix figures with phrases a Spanish parent must be able to read:
  // "No rank", "Not published", "Quintiles", "9th grade", "4 years",
  // "0.5 credit", "18+ yrs", "25 AP + IB". Marked prose so those translate;
  // the bare numerals beside them round-trip unchanged, and the translator
  // leaves them identical.
  ['counseling.stats[].value', true],
  ['transcript.stats[].value', true],
  // `outcomes.stats[].value` was left as a skip on the assumption it held only
  // bare figures. A print-out found "8 of 8" and "63 of 64" rendering English
  // inside Spanish cards — the "of" is a real word, not a separator. The
  // currency and percentage values beside them ("$14.7M", "99%") round-trip
  // unchanged, so marking the path prose costs nothing and fixes the ratios.
  ['outcomes.stats[].value', true],
  // Same mixed shape at `outcomes.buckets[].tier`. Three of its five values are
  // genuine proper nouns kept English ("Ivy League", "Power Four", "Ivy Plus"),
  // but two are descriptive phrases — "Top-75 National Universities" and
  // "Top-75 Liberal Arts". Marked prose so those translate; the translator
  // leaves the proper nouns identical and the overlay stores a no-op.
  ['outcomes.buckets[].tier', true],
  // Financial Aid report. Enumerated before classifying, per the Stage 6 method.
  //
  //   ladder[].gift   MIXED — four money rungs ($220K…$880K) and six named
  //                   scholarship/division labels (Early Ed, Lower, Middle,
  //                   Upper, Acclaim, Wolter). The money round-trips; the words
  //                   must translate, and localizeMoneyText() still renders the
  //                   currency at display time.
  //   plans[].figure  MIXED — mostly multipliers and money (10×, $1,500, 2.8%)
  //                   but also "2 wk" and an em-dash placeholder.
  //
  // `when`, `tag`, `label`, `meta` and `title` are already prose globally, which
  // matters here: `when` holds "Every year" / "Not published" / "With contracts"
  // beside real dates, and would have shipped English under a date-code reading.
  ['ladder[].gift', true],
  ['plans[].figure', true],

  // metricValues.ts — the stat-tile captions under every topic header
  // ("Participation signal", "Flagship result", "AP scope"). `label` and `note`
  // are already prose globally; the DISPLAY VALUES needed enumerating. They are
  // keyed by school slug, so each school is its own path, and they are mixed:
  // bare figures ("149", "~44:1") sit beside phrases a parent reads
  // ("~50% in service clubs", "Debate top-20 US", "Blumey Best Show", "TK–12").
  // Marked prose so the phrases translate; the figures round-trip unchanged.
  ['values.providence-day', true],
  ['values.charlotte-latin', true],
  ['values.charlotte-christian', true],
  ['values.charlotte-catholic', true],
  ['values.charlotte-country-day', true],
  ['values.cannon', true],
  ['values.covenant-day', true],
  ['values.davidson-day', true],
  ['values.carmel-christian', true],
  ['values.hickory-grove-christian', true],
  ['values.gaston-day', true],
  ['values.southlake-christian', true],
  ['values.trinity-episcopal', true],
  ['values.charlotte-prep', true],
  // The second display line under a value (metricValues.ts `subs`) — same money
  // in the other billing period, e.g. "≈$3,250/yr" under "$325/mo". Same shape and
  // same reason as `values` above: the digits round-trip untouched, but the `/yr`
  // and `/mo` suffixes are English abbreviations a reader reads, so they must move.
  // Keyed per slug because the path matcher only does suffix matching.
  ['subs.providence-day', true],
  ['subs.charlotte-latin', true],
  ['subs.charlotte-christian', true],
  ['subs.charlotte-catholic', true],
  ['subs.charlotte-country-day', true],
  ['subs.cannon', true],
  ['subs.covenant-day', true],
  ['subs.davidson-day', true],
  ['subs.carmel-christian', true],
  ['subs.hickory-grove-christian', true],
  ['subs.gaston-day', true],
  ['subs.southlake-christian', true],
  ['subs.trinity-episcopal', true],
  ['subs.charlotte-prep', true],
  // The school-page tile's basis line (metricValues.ts `tileBasis`, plan
  // consistency3 LAT-13): a phrase a parent reads ("TK/K · 5 days to 6:00 p.m. ·
  // $4,650 a semester"), keyed per slug for the same reason as `subs`.
  ['tileBasis.providence-day', true],
  ['tileBasis.charlotte-latin', true],
  ['tileBasis.charlotte-christian', true],
  ['tileBasis.charlotte-catholic', true],
  ['tileBasis.charlotte-country-day', true],
  ['tileBasis.cannon', true],
  ['tileBasis.covenant-day', true],
  ['tileBasis.davidson-day', true],
  ['tileBasis.carmel-christian', true],
  ['tileBasis.hickory-grove-christian', true],
  ['tileBasis.gaston-day', true],
  ['tileBasis.southlake-christian', true],
  ['tileBasis.charlotte-prep', true],
  // Per-cell provenance tooltips (metricValues.ts `quals`). The `.text` leaf is
  // prose (translated); the `.kind` leaf is an ENUM KEY resolved through the
  // locale catalogs (compare.qual.*), NOT display text — it must NOT be extracted.
  // The global PROSE_KEYS set marks `kind` prose for artsPrograms' season slots,
  // so each quals `kind` needs an explicit skip. Keyed per school slug because the
  // path matcher only does suffix matching, not a mid-path wildcard.
  ['quals.providence-day.kind', false],
  ['quals.charlotte-latin.kind', false],
  ['quals.charlotte-christian.kind', false],
  ['quals.charlotte-catholic.kind', false],
  ['quals.charlotte-country-day.kind', false],
  ['quals.cannon.kind', false],
  ['quals.covenant-day.kind', false],
  // Stacked test-score lines (metricValues.ts `scores`, the SAT / ACT rows). Every
  // leaf is a bare figure (`1334`, `1220–1460`) copied from the school's profile, and
  // its label (Median / Average / Middle 50%) is chrome (compare.score.*), so nothing
  // here is prose. `values[slug]` mirrors the first line and IS extracted, as a
  // figure-only unit. Keyed per slug because the matcher only does suffix matching.
  ['scores.providence-day.median', false],
  ['scores.providence-day.mean', false],
  ['scores.providence-day.mid50', false],
  ['scores.charlotte-latin.median', false],
  ['scores.charlotte-latin.mean', false],
  ['scores.charlotte-latin.mid50', false],
  ['scores.charlotte-christian.median', false],
  ['scores.charlotte-christian.mean', false],
  ['scores.charlotte-christian.mid50', false],
  ['scores.charlotte-catholic.median', false],
  ['scores.charlotte-catholic.mean', false],
  ['scores.charlotte-catholic.mid50', false],
  ['scores.charlotte-country-day.median', false],
  ['scores.charlotte-country-day.mean', false],
  ['scores.charlotte-country-day.mid50', false],
  ['scores.cannon.median', false],
  ['scores.cannon.mean', false],
  ['scores.cannon.mid50', false],
  ['scores.covenant-day.median', false],
  ['scores.covenant-day.mean', false],
  ['scores.covenant-day.mid50', false],
  ['scores.davidson-day.median', false],
  ['scores.davidson-day.mean', false],
  ['scores.davidson-day.mid50', false],
  ['scores.carmel-christian.median', false],
  ['scores.carmel-christian.mean', false],
  ['scores.carmel-christian.mid50', false],
  ['scores.hickory-grove-christian.median', false],
  ['scores.hickory-grove-christian.mean', false],
  ['scores.hickory-grove-christian.mid50', false],
  ['scores.gaston-day.median', false],
  ['scores.gaston-day.mean', false],
  ['scores.gaston-day.mid50', false],
  ['scores.southlake-christian.median', false],
  ['scores.southlake-christian.mean', false],
  ['scores.southlake-christian.mid50', false],
  // `compareAs` (metricValues.ts) — a ranking-strategy ENUM ('span' | 'sum' |
  // 'fraction' | …) consumed by Compare's leader logic, never display text.
  ['compareAs', false],
  // `rowTip` (metricValues.ts) — an ENUM ('ncAdmit' | 'cup') selecting which row-header
  // tooltip Compare composes from chrome keys (compare.ncAdmitTip*, compare.cupTipKind
  // and sports.cup.what*), never display text.
  ['rowTip', false],
  // `group` (metricValues.ts, plan `lscompare`) — an ENUM ('academicSupport' |
  // 'testingEvaluation' | 'therapy' | 'wellnessHealth') naming the Compare
  // sub-heading a row sits under; the label is chrome (compare.groups.*).
  // Anchored to the root array (`[].group`): a bare `group` would also pin
  // international-travel's `trips[].group`, which is prose.
  ['[].group', false],
  ['quals.davidson-day.kind', false],
  ['quals.carmel-christian.kind', false],
  ['quals.hickory-grove-christian.kind', false],
  ['quals.gaston-day.kind', false],
  ['quals.southlake-christian.kind', false],
  // The two K–8 schools are Compare columns on the five COMPARE_K8_TOPICS (Faith,
  // plans faithcompare and k8compare; Summer, After School and Financial Aid, plan
  // k8compare; Admissions, plan admissionscompare), so they carry values, subs and
  // quals, and Prep one tileBasis.
  ['quals.trinity-episcopal.kind', false],
  ['quals.charlotte-prep.kind', false],
  // `needsDivisions` (metricValues.ts, plan k8compare) — the school divisions a row
  // needs ('lower' | 'middle' | 'upper'), an ENUM read by Compare to draw "Ends at
  // grade 8" / "Starts at grade 9". Never display text.
  ['needsDivisions[]', false],
  // Course Offerings. Classified from an ENUMERATION of every distinct value in
  // the module, not from the leaf names — the lesson of the three College
  // Support splits.
  //
  //   departments[].name  52 values, all descriptive subject areas
  //                       ("Mathematics", "World Languages", "Core Academics").
  //                       The `name` leaf is otherwise a proper noun, so this
  //                       needs the path.
  //   divisions[].grades  7 values, all grade bands ("Grades 9 – 12",
  //                       "Age 2 – Grade 4"). "Grades"/"Age" ARE English words a
  //                       parent reads, so prose despite the leaf being a skip.
  //
  // `tag` and `title` are already prose globally. Worth recording why `tag`
  // matters here: 38 of its 70 values are real words — Required, Elective,
  // Semester, Fall, Audition, Pass/Fail, Weekly — and only 32 are grade codes.
  // Classifying it by the codes would have shipped all 38 in English.
  ['departments[].name', true],
  ['divisions[].grades', true],
  // `guideYear` is mostly year codes ('2026-27') but one school publishes
  // 'current listing' — a phrase. Prose; the codes round-trip unchanged.
  ['guideYear', true],
  // Season names are chrome — byte-identical for every school — but they live at
  // `offered.seasons[].name`, and `name` is otherwise a proper noun (sports,
  // people, venues). Resolved by path so the sport names beneath stay English.
  ['offered.seasons[].name', true],
  // `time` is mixed: the enrichment catalog uses clock literals ("2:40–3:00")
  // while the coverage table uses phrases ("Grades 1–2", "After class", "Then").
  ['coverage.rows[].tiers[].time', true],
  ['dayInside.rhythm[].time', true],
  // Cluster row names are mixed: single clubs are proper nouns kept English
  // ("DECA", "Brainy Yaks", "Chess Team") while grouped rows are descriptive
  // labels ("Civic clubs →", "US academic clubs →", "Middle School teams →").
  // Marked prose so the descriptive ones translate; the translator leaves the
  // proper nouns identical, which the overlay stores as a no-op.
  ['clusters.rows[].name', true],
  // The service card's tiles are mostly bare figures ("70", "~10,000",
  // "100%"), but nine carry English beside a translated `valueLabel`: a date
  // ("March 1") and unit words ("1 hr/wk", "20 hrs", "40 hrs", "25 hrs",
  // "req.", "Gr. 6", "Yr-long", "a mile"). Same path-scoped promotion as
  // `cost.fees[].value`; the figures round-trip identical.
  ['service.programs[].value', true],
  // After School — caught by the skip audit BEFORE translating, which is what
  // that script is for. `name` is a proper noun in the enrichment catalog
  // ("Art", "Chess", "YoLa — Yoga & Language") but a descriptive step in the
  // day-rhythm strip ("Collected at the door", "Snack → class → dismissal").
  ['dayInside.rhythm[].name', true],
  // `value` in the fee ledger carries phrases as often as figures:
  // "$80 / student", "$1.00 / min", "23 Sep & 20 Jan", "not published".
  // localizeMoneyText() still owns the pure-currency rows at render.
  ['cost.fees[].value', true],
  // `sport` is a proper noun in every row but the ones where the school never
  // said which sport the athlete signed for: 15 rows across Charlotte Latin and
  // Cannon read "Not published". SKIP_KEYS covers the field as a sport name, so
  // that hedge shipped as raw English inside the commitments table — 13 English
  // rows on one otherwise-Telugu page, in all four non-English locales. The
  // identical string is translated (ప్రచురించలేదు) where it lands in a prose
  // field, which is what makes the inconsistency visible to a reader. Real
  // sport names round-trip unchanged, exactly as course titles already do.
  ['pipeline.roster[].sport', true],
  // Summer Programs' `hours` — see the note above PATH_OVERRIDES' PROSE_KEYS
  // neighbour. Twenty of its 24 values are bare clock literals, four carry
  // English words ("9 a.m. - Noon", "drop-off 8:45 am, pick-up 5:00 pm") and
  // shipped untranslated inside a table cell. Promoted to prose HERE rather than
  // by leaf, so `hours` stays a skip everywhere else. Every digit still round-
  // trips char-for-char; only the words move.
  ['catalog.camps[].hours', true],

  // ------------------------------------------------ nc admissions ledger --
  //
  // The six-university ledger is a table of GOVERNMENT-PUBLISHED figures
  // (UNC system Insight dashboard, via the nc-admissions-data skill). Every
  // cell below is a figure a parent matches against the state's own table, so
  // each is copied char-for-char and none of them translate.
  //
  // `key` and `name` are already skipped by leaf — `key` as an internal key,
  // `name` as a proper noun. Both readings are correct here: `key` is a lookup
  // identifier (translating it is the failure `flags[].kind` caused), and the
  // university names are spelled exactly as the dashboard spells them, which
  // is what a reader matches against the source.
  ['ncAdmissions.universities[].applied', false],
  ['ncAdmissions.universities[].accepted', false],
  ['ncAdmissions.universities[].rate', false],
  ['ncAdmissions.universities[].fiveYearRate', false],
  // Formerly one string, `fiveYearCounts: '341 applied · 133 in'` — two English
  // words wrapped around two numerals, inside a table cell. That is the leak
  // shape this repo keeps rediscovering (`ensembles`, `sport`, `hours`), and
  // neither classification fixed it: prose would send 66 figure strings through
  // translation, skip would ship English to nine locales. The figures were split
  // into these two fields and the words moved to the `tables.ncFiveYearCounts`
  // chrome key, which interpolates them. So both stay figures.
  ['ncAdmissions.universities[].fiveYearApplied', false],
  ['ncAdmissions.universities[].fiveYearAccepted', false],
  // The Enrolled count (latest term, '—' when the dashboard shows none) and its
  // five-year pooled sum, plan `ncenrolled`. Figures, like the counts above; the
  // words around the pooled sum live in `tables.ncFiveYearCountsEnrolled`.
  ['ncAdmissions.universities[].enrolled', false],
  ['ncAdmissions.universities[].fiveYearEnrolled', false],
  // A bare term year ('2025'), interpolated into the `sections.ncLedgerTerm`
  // chrome key, which is what carries the translatable words around it. The
  // year itself is a figure and does not translate — same reading as the
  // applied/accepted counts above.
  ['ncAdmissions.latestTerm', false],

  // ------------------------------------------------------------ admissions --
  //
  // Classified from an ENUMERATION of every distinct value in
  // admissionsPrograms/providence-day.ts, not from the leaf names — the lesson
  // of the three College Support splits and of `hours` before it. Sixteen paths
  // in this topic hit no existing rule; fifteen are prose and one is not.
  //
  // `tagKind` is the ONE skip: a render enum ('accent' | 'outline') selecting
  // which chip style the deadline tag draws. It is exactly `flags[].kind` — an
  // enum key whose translation makes the lookup miss — and it is never
  // displayed. The leaf `kind` is prose globally (artsPrograms season slots),
  // so this needs the path.
  ['*.steps[].tagKind', false],
  // The paper checklist's action lines are full imperative sentences ("Submit
  // the Inquiry form and book a campus tour") — the single most important prose
  // on the printed sheet, since the sheet is what a parent works from offline.
  ['*.checklistRows[].action', true],
  // `due` looks like a bare date field and is one for 5 of its 7 values
  // ("Jan 2, 2027"). The other two are "Fall 2026" and "Spring 2027", which
  // carry English season nouns — the recurring "sentence wearing an
  // identifier's clothes" shape, here inside a right-aligned table cell, which
  // is precisely where every previous leak of this class hid. Prose; the
  // translator carries the dated values through char-for-char.
  ['*.checklistRows[].due', true],
  // The deadline strip under the band selector and the Admissions stat tiles
  // hold the SAME dates as `due` above ("Jan 15, 2027", "Nov 2, 2026",
  // "Fri Feb 26, 2027") plus fee figures ("$500", "10%"), and one phrase with
  // no date in it at all ("Before day one") — the identifier's-clothes shape
  // again. Skipped as `value` figures, they rendered English in every locale.
  // Prose by path so `value` stays a skip everywhere else; the figures
  // round-trip unchanged and localizeMoneyText() still formats them at render.
  ['guide.bands[].deadlines[].value', true],
  ['guide.stats[].value', true],
  // The band selector's sublabel is what tells a parent WHY the bands differ
  // ("Readiness model · earlier calendar", "Standardized testing (ISEE)").
  // `ISEE` is a searchable identifier and stays English inside it.
  ['*.bands[].sublabel', true],
  // The bolded lead-in of the checklist callout — "Apply early.",
  // "Portal is definitive.", "Testing note." Short, but three real sentences.
  ['guide.bands[].checklistCallout.lead', true],
  // Contact lines mix a proper noun with a descriptive job title and an
  // English preposition ("Lisa Knight, Asst. Head of School for Admissions —
  // 704-887-6002", "Admissions main — 704-887-6000", "En español: Claudia
  // Trower"). Same reading as `coaching.tenure[].role`: the title is chrome to
  // a non-English parent. Phone numbers and the street address round-trip.
  ['contactPanel.lines[]', true],
  // "2026–27 entry cycle" — the label stamped on every date on the page. The
  // year span round-trips; "entry cycle" is what a reader needs.
  ['guide.cycle', true],
  // The paragraph under the band selector, including a verbatim quoted list of
  // the school's own selection factors. Plain prose.
  ['guide.spineNote', true],
  // The button that jumps to the Financial Aid & Tuition topic. Its English is
  // the topic's own display name, which IS translated in the locale catalogs,
  // so leaving it English would render one English button on an otherwise
  // translated card.
  ['guide.aid.button', true],
  // The cross-band comparison cells are MIXED by design, and this is the
  // topic's leak-shape hot spot. Five of the six rows per band are figures or
  // identifiers that round-trip ("Jan 15, 2027", "WPPSI-IV + Readiness
  // Screening + Classroom Visit"), while the rest are sentences that must move
  // ("Required — instrument not published", "Via portal checklist — form not
  // published", "4:00 p.m. release — see live calendar"). Prose, per band key
  // plus the `all` spanning cell, because the path matcher does suffix matching
  // only and each band key is its own path.
  // Band keys are PER-SCHOOL, not a fixed vocabulary: Providence Day's bands
  // break at K->1 and 5->6, Country Day's at K->1 and 4->5. Adding a school to
  // this area therefore adds new cell paths, and an unregistered one is
  // EXCLUDED from extraction rather than flagged at render — it ships English
  // cells to every locale with coverage still reading 100%. The extractor
  // reports it as unclassified (exit 1); register the new keys here.
  ['comparison.rows[].cells.tkk', true],
  ['comparison.rows[].cells.g15', true],
  ['comparison.rows[].cells.g612', true],
  ['comparison.rows[].cells.jkk', true],
  ['comparison.rows[].cells.g14', true],
  ['comparison.rows[].cells.g512', true],
  // Charlotte Christian ships FOUR bands rather than three: its deadline
  // boundary (K->1) and its assessment boundary (Grade 1->2) fall in different
  // places, so `g1` and `g24` are its own two extra keys.
  ['comparison.rows[].cells.g1', true],
  ['comparison.rows[].cells.g24', true],
  // Charlotte Latin names its four bands after the DIVISIONS rather than the
  // grade numbers, so it contributes three more keys on top of the shared
  // `tkk`: `ls` (Grades 1-5), `ms` (6-8) and `us` (9-12).
  ['comparison.rows[].cells.ls', true],
  ['comparison.rows[].cells.ms', true],
  ['comparison.rows[].cells.us', true],
  // Covenant Day's third band spans Grades 6-11, not 6-12: the school is JK-12
  // but publishes no Grade 12 entry point. `jkk` and `g15` it shares with the
  // cards above; `g611` is its own key.
  ['comparison.rows[].cells.g611', true],
  // Hickory Grove Christian ships FIVE bands — the first card in the area to do
  // so — and four of its keys are its own. It names them after the school's own
  // divisions rather than grade numbers (`es` = Elementary 1-5, `hs` = High
  // 9-12), and `intl` is a genuinely separate F-1 process rather than an overlay
  // on a grade band, so its cells carry the most prose of any column. `tkk5`
  // pairs Transitional Kindergarten with K5, which no prior card splits that
  // way; `ms` and `all` it shares with the cards above.
  ['comparison.rows[].cells.tkk5', true],
  ['comparison.rows[].cells.es', true],
  ['comparison.rows[].cells.hs', true],
  ['comparison.rows[].cells.intl', true],
  ['comparison.rows[].cells.all', true],
  // "5800 Sardis Road, Charlotte, NC 28270 · main 704-887-6000" — the street
  // address round-trips char-for-char, but `main` is an English word labelling
  // the number. Same reading as the contact lines above.
  ['contacts.address', true],
  // "Portal: Charger Commons · providenceday.org" — `Charger Commons` is the
  // portal's proper name and the domain is a link target, but `Portal:` is a
  // label. Prose; the translator leaves both identifiers alone.
  ['checklist.portalNote', true],
  // The printed sheet's disclaimer — provenance, the retrieval date, the
  // "verify against the live calendar" instruction and the not-affiliated
  // statement. The one paragraph on the sheet that must reach every reader.
  ['checklist.disclaimer', true],
  // Trinity Episcopal's two bands, K and Grades 1-8. Its deadline boundary is
  // K->1 and nothing else, because it is a K-8 school with no later entry
  // point — the simplest split any card in this area ships. Registered here for
  // the reason the block above gives: an unregistered band key is excluded from
  // extraction rather than flagged, so the cells ship English at 100% coverage.
  ['comparison.rows[].cells.k', true],
  ['comparison.rows[].cells.g18', true],
  // Charlotte Prep's first band, Early School & K (`esk`); its second reuses
  // Trinity's `g18`. Same reason as above: unregistered means unextracted.
  ['comparison.rows[].cells.esk', true],
  // Cannon's second band, Grades 1-12 (`g112`); its first reuses `jkk`.
  ['comparison.rows[].cells.g112', true],
  // Gaston Day's first band, Early School (`pspk`: Preschool and Pre-K); its
  // other three reuse `ls`, `ms` and `us`. Unregistered means unextracted.
  ['comparison.rows[].cells.pspk', true],
  // Charlotte Catholic's first band, Grades 9-12 (`g912`); its second reuses `intl`.
  ['comparison.rows[].cells.g912', true],

  /* ------------------------------------------- high school placement -- */

  // K-8 only. The area shipped inert in PR #308 and Trinity Episcopal is its
  // first occupant, so every path below is classified here for the first time.

  // The destination's slug in THIS app, resolved against the roster to render
  // the cross-link. A machine identifier, never display text: translating it
  // makes schoolBySlug() miss and the link silently degrades to plain text,
  // with no error — the same reading as `flags[].kind` at the top of this map.
  ['destinations.categories[].schools[].slug', false],
  // Per-destination qualifiers, keyed by the destination's own NAME, so each
  // entry is its own path and the leaf is a proper noun. This is what the
  // prefix wildcard in pathOverride() exists for.
  //
  // They are prose, not codes. Most are places a reader should recognise in
  // their own language ("Virginia", "Costa Rica", "Washington DC"), and one is
  // a full hedge — 'published as "Lake Normal High School"' — flagging the
  // school's own misspelling. That last one is the recurring leak shape this
  // repo keeps finding: a sentence sitting in a field whose other 37 values
  // look like identifiers. Classified by the field's widest value, not its
  // typical one.
  ['destinations.categories[].notes.*', true],
  // The denominator beneath a placement stat tile. A phrase, not a figure:
  // "public + independent · boarding", "Kindergarten through 8th grade". The
  // figure lives in `value`, which stays skipped.
  ['placement.stats[].denominator', true],
  // Charlotte Prep (2026-10-19). The same denominator phrase under the
  // Where Graduates Go tiles ("39 graduates named on the class list").
  ['outcomes.stats[].denominator', true],
  // "What the school owns" column — full sentences describing the placement
  // program. Trinity shipped it empty, so the path first surfaced here.
  ['placement.owns[]', true],
  // The class picker's per-class rows: same cross-link slug as the
  // categories list above, and skipped for the same reason.
  ['destinations.classTallies[].schools[].slug', false],

  /* --------------------------------------------- international travel -- */

  // Providence Day only (2026-10-11). Every path is scoped to this topic's
  // shape rather than added as a bare leaf key, because several of these leaf
  // names (`strong`, `place`, `in`, `out`) are generic enough to collide later.
  //
  // Lead lines and section intros: bold sentence + muted follow-on.
  ['lead.strong', true],
  ['lead.muted', true],
  ['intro.strong', true],
  ['intro.muted', true],
  // The trip ledger. `dest` is a country ("Denmark & Sweden"), which a reader
  // should recognise in their own language — prose, by the same reading as the
  // High School Placement place notes. `place` mixes a city with a programme
  // description ("Round Square conference, …"); `group` is "6 students" — a
  // count WITH a noun, so it must move. `div` is a filter code (LS/MS/US),
  // mapped to chrome by the component: skipped, or the filter breaks.
  ['trips.years[].trips[].dest', true],
  ['trips.years[].trips[].place', true],
  ['trips.years[].trips[].theme', true],
  ['trips.years[].trips[].group', true],
  ['trips.years[].trips[].timing', true],
  ['trips.years[].trips[].homestay', true],
  ['trips.years[].trips[].div', false],
  ['trips.alsoOnRecord[].lead', true],
  ['photo.alt', true],
  ['start.divisions[].theme', true],
  // Exchange partners. `school` is the partner school's own name (kept, like
  // every school name in the app); `years` is a figure span ("2022–25").
  ['exchanges.partners[].country', true],
  ['exchanges.partners[].out', true],
  ['exchanges.partners[].in', true],
  ['exchanges.partners[].school', false],
  ['exchanges.partners[].years', false],
  ['exchanges.homestays[].place', true],
  ['exchanges.visitors[]', true],
  // Division / grade band on a Signing Up agenda row ("Upper School · GSD students,
  // grades 9–12") — a phrase, not a code.
  ['signup.groups[].events[].audience', true],
  // Agenda row titles. The first four were calendar titles and passed as proper
  // nouns; the 2027 registration deadlines (pdtrips2027) are descriptive phrases
  // ("First payment due") — the recurring leak shape, so the path is prose. The
  // named event series ("GSD Donuts and Discussions: Promote Diplomacy!") is
  // kept verbatim by the translator, like the area's other quoted titles.
  ['signup.groups[].events[].name', true],
  ['credential.required[]', true],
  ['credential.beyond[]', true],
  ['credential.quote.attribution', true],
  // `name` is skipped as a proper noun by default, which is right for the
  // Postcards / Big Builds programme names and wrong for "Speakers at home" —
  // the recurring leak shape (a phrase in a proper-noun field). Classified by
  // the widest value.
  ['network.cells[].name', true],
  // Same reason as network.cells: "Global clubs", "Visiting diplomats" are
  // phrases in a proper-noun field (Country Day, 2026-10-12).
  ['community.cells[].name', true],
  // Per-division year notes on the trips ledger ("winter and spring 2027") —
  // prose, keyed by the division code.
  ['trips.years[].noteByDiv.LS', true],
  ['trips.years[].noteByDiv.MS', true],
  ['trips.years[].noteByDiv.US', true],
  // A figure ("1992", "2020–22"), explicit so a leaf rule can never promote it.
  ['milestones.events[].year', false],
  ['verdict.standsOut.points[]', true],
  // `topic` is skipped repo-wide as a routing slug. Here it is the bold lead of
  // each tour question ("Starting grade.") — prose.
  ['verdict.ask[].topic', true],
  ['verdict.ask[].question', true],

  /* ------------------------------------------------ learning support -- */

  // Hickory Grove only (2026-10-20). Path-scoped like the travel block above.
  // The eligibility cells and the per-need verdicts are prose; the
  // `[[504|…]]` glossary markers inside them are kept verbatim by the
  // translator (only the text after the bar moves).
  ['eligibility.eligible', true],
  ['eligibility.plan', true],
  ['eligibility.scope', true],
  ['services.verdicts.read.head', true],
  ['services.verdicts.attn.head', true],
  ['services.verdicts.math.head', true],
  ['services.verdicts.speech.head', true],
  ['services.verdicts.motor.head', true],
  ['services.verdicts.social.head', true],
  ['services.verdicts.gifted.head', true],
  // Service names and group names are phrases ("Reading intervention",
  // "Wellness & health") — prose, though `name` is a proper-noun skip by
  // default. The same holds for the therapy strip's "Speech-language".
  ['services.groups[].name', true],
  ['services.groups[].rows[].service', true],
  ['therapy.items[].name', true],
  // Delivery codes and need ids are filter / chip values mapped to chrome
  // (learning.code.*, learning.need.*). Skipped, or the filter breaks.
  ['services.groups[].rows[].code', false],
  ['services.groups[].rows[].needs[]', false],
  ['therapy.items[].code', false],
  ['testing.entries[].code', false],
  ['testing.entries[].muted', true],
  ['staff.note.strong', true],
  ['staff.note.muted', true],
  // A staff member's own name is kept, like every person's name in the app;
  // the role is a job title phrase and moves.
  ['staff.people[].name', false],
  ['staff.people[].role', true],
  // Same rows on the Therapy card (`therapy.people`), same reading.
  ['therapy.people[].name', false],
  ['therapy.people[].role', true],
  // A date ("October 20, 2026") — extracted so it translates (check:dates).
  ['ask.asOf', true],
  // The section's colours — hex values.
  ['colors.brand', false],
  ['colors.gold', false],

  /* ------------------------------------------- faith & spiritual life -- */

  // Charlotte Christian first (2026-11-26, plan `faithlife`). Path-scoped like
  // the blocks above. Grade bands and credits are figures authored once
  // ('JK–4', '9', '.5'); word chips and the published / not-stated status are
  // enum keys mapped to chrome (faith.code.*). Skipped, or the chip breaks.
  ['chapel.entries[].chip.band', false],
  ['chapel.entries[].chip.word', false],
  ['groups.entries[].chip.band', false],
  ['groups.entries[].chip.word', false],
  ['service.entries[].chip.band', false],
  ['service.entries[].chip.word', false],
  ['parents.entries[].chip.band', false],
  ['parents.entries[].chip.word', false],
  ['classes.groups[].rows[].band', false],
  // `credit` is prose by default (a photo credit line). Here it is '1' / '.5'.
  ['classes.groups[].rows[].credit', false],
  ['families.groups[].rows[].status', false],
  // A Bible reference ('Matthew 22:37') stays as the school prints it.
  ['beliefs.values[].verse', false],
  // Division and group names are phrases ('Lower School', 'When you apply'),
  // and a core value is a phrase ('Love God') — prose, though `name` is a
  // proper-noun skip by default.
  ['classes.groups[].name', true],
  ['classes.groups[].tally', true],
  ['families.groups[].name', true],
  ['beliefs.values[].name', true],
  // The mission and each statement-of-faith article: whole verbatim quotes,
  // translated whole like every other quoted school text.
  ['beliefs.mission', true],
  ['beliefs.articles[]', true],
  // Beliefs a school lists and the outcomes it hopes for (plan hgfaithlife):
  // verbatim school phrases, translated whole. `outcomes[].name` is prose here,
  // as `values[].name` is, not a proper noun.
  ['beliefs.tenets[]', true],
  ['beliefs.outcomes[].name', true],
  ['beliefs.outcomes[].text', true],
  // Sponsoring Church (plan cmfaithlife): the church's name is a proper noun,
  // kept as the school prints it; the school's quoted sentence on the tie is
  // translated whole like every other quote.
  ['church.church', false],
  ['church.relationship', true],
  // Note paragraphs and muted follow-ons on every faith card.
  ['chapel.entries[].muted', true],
  ['groups.entries[].muted', true],
  ['service.entries[].muted', true],
  ['parents.entries[].muted', true],
  ['chapel.note.strong', true],
  ['chapel.note.muted', true],
  ['classes.intro.muted', true],
  ['classes.note.strong', true],
  ['classes.note.muted', true],
  ['groups.note.strong', true],
  ['groups.note.muted', true],
  ['retreats.note.strong', true],
  ['retreats.note.muted', true],
  ['beliefs.note.strong', true],
  ['beliefs.note.muted', true],
  ['church.note.strong', true],
  ['church.note.muted', true],
  ['families.note.strong', true],
  ['families.note.muted', true],
  ['service.note.strong', true],
  ['service.note.muted', true],
  ['parents.note.strong', true],
  ['parents.note.muted', true],
  // Research bookkeeping, rendered on the dev server only: never translated,
  // and outside the plain-language scope.
  ['chapel.verify[]', false],
  ['classes.verify[]', false],
  ['retreats.verify[]', false],
  ['groups.verify[]', false],
  ['beliefs.verify[]', false],
  ['church.verify[]', false],
  ['families.verify[]', false],
  ['service.verify[]', false],
  ['staff.verify[]', false],
  ['parents.verify[]', false],
  ['ask.verify[]', false],

  /* ---------------------------------------------- school at a glance -- */

  // Charlotte Country Day first (2026-12-14, plan `addschoolglanceccd`).
  // Path-scoped like the blocks above, and written for all seven cards so a
  // later school's data needs no new entry. Cell `icon` and `status` are render
  // codes (skipped by their leaf), and a cell `value` is a figure (skipped by
  // its leaf; a worded one is promoted by WORDED_VALUES below). Year chips are
  // figures authored once ('1941', '1941–45'); word chips are enum keys mapped
  // to chrome (glance.code.*). Skipped, or the chip breaks.
  ['governance.groups[].entries[].chip.year', false],
  ['governance.groups[].entries[].chip.word', false],
  ['history.groups[].entries[].chip.year', false],
  ['history.groups[].entries[].chip.word', false],
  // A group heading ('Heads of School') is per-school research prose, not
  // chrome: one school may group its history differently.
  ['governance.groups[].heading', true],
  ['history.groups[].heading', true],
  // Muted follow-ons and note paragraphs.
  ['governance.groups[].entries[].muted', true],
  ['history.groups[].entries[].muted', true],
  ['size.note.strong', true],
  ['size.note.muted', true],
  ['faculty.note.strong', true],
  ['faculty.note.muted', true],
  ['stay.note.strong', true],
  ['stay.note.muted', true],
  ['governance.note.strong', true],
  ['governance.note.muted', true],
  ['finances.note.strong', true],
  ['finances.note.muted', true],
  ['history.note.strong', true],
  ['history.note.muted', true],
  // Research bookkeeping, rendered on the dev server only (`ask.verify[]` is
  // above, shared with Faith & Spiritual Life).
  ['size.verify[]', false],
  ['faculty.verify[]', false],
  ['stay.verify[]', false],
  ['governance.verify[]', false],
  ['finances.verify[]', false],
  ['history.verify[]', false],

  /* ------------------------------------------ transportation & carpool -- */

  // Charlotte Country Day first (2026-12-23, plan `transportccd`), written for
  // all six cards so a later school's data needs no new entry. The four Compare
  // values are typed and unrendered, so they are never translated. A stop is a
  // proper noun; its `time` ('7:20 am') is prose, so each locale writes its own
  // am/pm and keeps the digits. `direction` is a render code (chrome:
  // transportation.code.*). Chips are the school's own terms, so they are data:
  // times and dates in `when`, words in `word`. A gap cell's `question` opens Ask
  // the School. (`ask.verify[]` is above, shared with Faith & Spiritual Life.)
  ['compare.*', false],
  ['routes.groups[].direction', false],
  ['routes.groups[].rows[].stops[].stop', false],
  // The routes graphic (plan `routelines`): stop ids, the picker's proper nouns and
  // the grid's column order never translate; a route with an untimed stop asks.
  ['routes.stops[].id', false],
  ['routes.stops[].name', false],
  ['routes.stops[].alsoWritten[]', false],
  ['routes.groups[].columns[]', false],
  ['routes.groups[].rows[].stops[].id', false],
  ['routes.groups[].rows[].question', true],
  ['routes.groups[].name', true],
  // The service-area map (plan `servicemap`, Cannon first): a place is a proper noun, like
  // a stop, and its position and that position's source never translate. `alt` is the map's
  // text alternative; the gap's question opens Ask the School.
  ['routes.places.name', true],
  ['routes.places.campus.*', false],
  ['routes.places.rows[].name', false],
  ['routes.places.rows[].note', true],
  ['routes.places.rows[].unplaced', false],
  ['routes.places.rows[].at.*', false],
  ['routes.places.alt', true],
  ['routes.places.more', true],
  ['routes.places.gap.status', false],
  ['routes.places.gap.name', true],
  ['routes.places.gap.text', true],
  ['routes.places.gap.question', true],
  // The Day chart (plan `daychart`, Providence Day first): an area and its stop are
  // proper nouns, `afternoon` is a render code (chrome: transportation.code.*), and
  // each time is prose, like a route's.
  ['routes.pickups.name', true],
  ['routes.pickups.rows[].area', false],
  ['routes.pickups.rows[].stop', false],
  ['routes.pickups.rows[].detail', true],
  ['routes.pickups.rows[].pickup', true],
  ['routes.pickups.rows[].dropoffs[]', true],
  ['routes.pickups.rows[].afternoon', false],
  ['routes.pickups.rows[].note', true],
  ['routes.pickups.schoolTimes.status', false],
  ['routes.pickups.schoolTimes.question', true],
  // The departure board (plan `transportlatin`, Charlotte Latin first): a route, a stop and
  // its address are the school's own, `grades` is a grade band, and the ids, `kind` and
  // `riders` are codes. Each time is prose, and `detail` is our own line under a stop.
  ['routes.departures.riders[].id', false],
  ['routes.departures.riders[].name', true],
  ['routes.departures.leavesSchool[].id', false],
  ['routes.departures.leavesSchool[].time', true],
  ['routes.departures.leavesSchool[].grades', false],
  ['routes.departures.leavesSchool[].kind', false],
  ['routes.departures.leavesSchool[].riders[]', false],
  ['routes.departures.groups[].name', true],
  ['routes.departures.groups[].note', true],
  ['routes.departures.groups[].rows[].route', false],
  ['routes.departures.groups[].rows[].stop', false],
  ['routes.departures.groups[].rows[].address', false],
  ['routes.departures.groups[].rows[].detail', true],
  ['routes.departures.groups[].rows[].afternoons[]', false],
  ['routes.departures.groups[].rows[].mornings[].time', true],
  ['routes.departures.groups[].rows[].mornings[].grades', false],
  ['routes.departures.groups[].rows[].mornings[].riders[]', false],
  ['routes.departures.starNote', true],
  ['routes.departures.arrivals.status', false],
  ['routes.departures.arrivals.question', true],
  ['routes.groups[].rows[].name', true],
  ['routes.groups[].rows[].stops[].time', true],
  ['late.entries[].chip.when', true],
  ['late.entries[].chip.word', true],
  ['signup.entries[].chip.when', true],
  ['signup.entries[].chip.word', true],
  ['cost.cells[].question', true],
  ['carpool.cells[].question', true],
  ['routes.verify[]', false],
  ['cost.verify[]', false],
  ['late.verify[]', false],
  ['signup.verify[]', false],
  ['carpool.verify[]', false],

  // College Support's "Where the Class of … enrolled" block (plan `pdrevamp`).
  // `classLabel` fills the {{classLabel}} slot of the translated chrome heading
  // `sections.whereClassEnrolled`, so it must translate with it; `region` is a
  // group heading ("North Carolina", "Southeast"). College `name`s stay skipped
  // as identifiers, like the acceptance list.
  ['outcomes.enrolled.classLabel', true],
  ['outcomes.enrolled.groups[].region', true],
])

/**
 * The ONE implementation of PATH_OVERRIDES matching.
 *
 * This logic used to be copy-pasted into four callers (i18n_extract.mjs,
 * check_translations.mjs, check_chrome_keys.mjs, i18n_audit_skips.mjs). They
 * agreed by luck rather than by construction, and a new pattern form had to be
 * added to all four or the checkers would classify a field differently from the
 * extractor — the same drift that left check:live comparing six topics against
 * the extractor's nine. Same remedy as scripts/i18n_topics.mjs: define it once,
 * import it everywhere, never re-declare it locally.
 *
 * Three pattern forms, matched in PATH_OVERRIDES insertion order:
 *
 *   'a.b.c'    exact, or a dot-suffix of the path  ('x.a.b.c' matches)
 *   '*.b.c'    suffix anywhere                     ('x.y.b.c' matches)
 *   'a.b.*'    PREFIX — every key under a.b        ('a.b.anything' matches)
 *
 * The prefix form exists for maps keyed by DATA rather than by schema: High
 * School Placement's `destinations.categories[].notes` is keyed by the
 * destination school's own name, so every entry is its own path and no finite
 * list of leaf keys can cover it. Without it, 38 per-school qualifiers were
 * unclassified — excluded from extraction, shipping English to nine locales
 * with coverage still reading 100%.
 *
 * @returns true (prose), false (skip), or undefined (no override applies)
 */
export function pathOverride(path) {
  for (const [pattern, isProse] of PATH_OVERRIDES) {
    if (pattern.startsWith('*.')) {
      if (path.endsWith(pattern.slice(1))) return isProse
    } else if (pattern.endsWith('.*')) {
      const prefix = pattern.slice(0, -1)          // keep the trailing dot
      if (path.startsWith(prefix) || path.includes('.' + prefix)) return isProse
    } else if (path === pattern || path.endsWith('.' + pattern)) {
      return isProse
    }
  }
  return undefined
}

/**
 * A worded value inside a field that is otherwise figures or proper nouns: promote the
 * value, not the field (plan consistency4, X1). Promoting `sections[].stats[].value`
 * would send every stat figure through translation, and promoting `ensembles` every
 * ensemble name, to translate a handful of phrases.
 *
 * Needs the value, so only a caller that passes one to classifyField() sees it.
 */
export const WORDED_VALUES = new Map([
  // 'Not published', 'No 990', '3 yrs', '990-exempt', 'up to 80%' — never '$3.25M' or '6%'
  ['sections[].stats[].value', /[A-Za-z]{2}/],
  // 'Choir (7th–8th, in the course catalog)' — a hedge inside a name
  ['music.tracks[].ensembles[]', /\bin the course catalog\b/],
  // 'Earlier (year not published)' in the Blumey ledger's year column — never '2026' or '~2015'
  ['theatre.ledger[].year', /[A-Za-z]{4}/],
  // 'Mean Girls: High School Version (listed by Blumenthal as …)' — an attribution beside a title
  ['theatre.ledger[].show', /\(listed by /],
  // 'Weekly' on a Faith & Spiritual Life stat tile (plan `faithlife`) — a whole
  // word, never '4', '130', '12,556', '$300+' or 'K5–12'. Also a clock time
  // ('5:15 pm') or a date ('June 5') on a Transportation & Carpool tile (plan
  // `transportccd`): each locale writes its own am/pm and month.
  [
    'stats[].value',
    /^[A-Za-z]{4,}$|^\d{1,2}(?::\d{2})? [ap]m$|^(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}$/,
  ],
  // A School at a Glance cell figure carrying a unit word ('117 acres',
  // '$86.8 million'), plan `addschoolglanceccd` — never '1,745', '8:1', '98%' or
  // '80–85%'. The translator moves the word and keeps the figure char-for-char.
  ['size.cells[].value', /[A-Za-z]{2}/],
  ['faculty.cells[].value', /[A-Za-z]{2}/],
  ['stay.cells[].value', /[A-Za-z]{2}/],
  ['finances.cells[].value', /[A-Za-z]{2}/],
  // A Transportation & Carpool cell value holding a clock time ('7:45–8:00 am'),
  // plan `transportccd` — never '$1,670' or '$10'
  ['cost.cells[].value', /[A-Za-z]{2}/],
  ['carpool.cells[].value', /[A-Za-z]{2}/],
])

/**
 * Is this field translatable prose? A worded value (above) wins, then full-path overrides, then the skip
 * list, then the prose list. Anything matching none of the three is
 * UNCLASSIFIED and reported rather than guessed at — a silently-dropped field
 * is an untranslated card with no signal, which is how coverage gaps hide.
 *
 * Shared by i18n_extract.mjs and check_plain_language.mjs, so "parent-facing
 * prose" means exactly one thing in this repo.
 *
 * @param {string} path generic path, array indices collapsed to `[]`
 * @param {string} leaf last path segment
 * @param {string} [value] the string itself, for WORDED_VALUES
 * @returns {'prose' | 'skip' | 'unclassified'}
 */
export function classifyField(path, leaf, value) {
  if (value !== undefined && WORDED_VALUES.get(path)?.test(value)) return 'prose'
  const override = pathOverride(path)
  if (override !== undefined) return override ? 'prose' : 'skip'
  if (SKIP_KEYS.has(leaf)) return 'skip'
  if (PROSE_KEYS.has(leaf)) return 'prose'
  return 'unclassified'
}
